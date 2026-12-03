// No network requests, analytics, or browsing-history collection.
importScripts("stroke.js", "i18n.js", "settings.js");

chrome.runtime.onInstalled.addListener(async details => {
  // Only migrate legacy installations; later updates preserve custom mappings.
  void refreshActionTitle();
  if (details.reason !== "update" || !["0.1.0", "0.1.1"].includes(details.previousVersion)) return;
  const { settings } = await chrome.storage.local.get("settings");
  if (!settings?.gestures) return;
  if (settings.gestures["D-R"] === "NEW_TAB") settings.gestures["D-R"] = "CLOSE_TAB";
  if (settings.gestures["U-L"] === "PREVIOUS_TAB") settings.gestures["U-L"] = "RESTORE_TAB";
  await chrome.storage.local.set({ settings });
});

chrome.action.onClicked.addListener(() => chrome.runtime.openOptionsPage());

async function refreshActionTitle() {
  try {
    const { settings } = await chrome.storage.local.get("settings");
    const title = OMG.getMessage("actionOpenSettings", settings?.language || "auto");
    await chrome.action.setTitle({ title });
  } catch {}
}

chrome.runtime.onStartup?.addListener?.(() => { void refreshActionTitle(); });
chrome.storage.onChanged?.addListener?.((changes, area) => { if (area === "local" && changes.settings) void refreshActionTitle(); });

const fullscreenRestoreKey = windowId => `fullscreenRestore:${windowId}`;
const fullscreenRestoreStates = new Map();

chrome.windows.onRemoved.addListener(windowId => {
  fullscreenRestoreStates.delete(windowId);
  chrome.storage.session.remove(fullscreenRestoreKey(windowId)).catch(() => {});
});

const fullscreenQueues = new Map();
function toggleFullscreen(windowId) {
  const previous = fullscreenQueues.get(windowId) || Promise.resolve();
  const task = previous.catch(() => {}).then(() => changeFullscreen(windowId));
  fullscreenQueues.set(windowId, task);
  return task.finally(() => { if (fullscreenQueues.get(windowId) === task) fullscreenQueues.delete(windowId); });
}
async function changeFullscreen(windowId) {
  const { state } = await chrome.windows.get(windowId);
  const key = fullscreenRestoreKey(windowId);
  if (state === "fullscreen") {
    const saved = await chrome.storage.session.get(key).catch(() => ({}));
    const previous = fullscreenRestoreStates.get(windowId) ?? saved[key];
    const restore = previous === "maximized" ? "maximized" : "normal";
    try {
      await chrome.windows.update(windowId, { state: restore });
    } catch (error) {
      if (restore !== "maximized") throw error;
      // Some window managers need to leave fullscreen before maximizing.
      await chrome.windows.update(windowId, { state: "normal" });
      await chrome.windows.update(windowId, { state: "maximized" });
    }
    fullscreenRestoreStates.delete(windowId);
    await chrome.storage.session.remove(key).catch(() => {});
  } else {
    const restore = state === "maximized" ? "maximized" : "normal";
    fullscreenRestoreStates.set(windowId, restore);
    await chrome.storage.session.set({ [key]: restore }).catch(() => {});
    await chrome.windows.update(windowId, { state: "fullscreen" });
  }
}

let settingsQueue = Promise.resolve();
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (["OMG_SETTINGS_PATCH", "OMG_IMPORT_BACKUP"].includes(message?.type)) {
    const optionsURL = `chrome-extension://${chrome.runtime.id}/options.html`;
    if (sender.id !== chrome.runtime.id || sender.url?.split(/[?#]/)[0] !== optionsURL) { sendResponse({ok:false,error:"잘못된 설정 요청입니다."}); return; }
    settingsQueue = settingsQueue.catch(() => {}).then(async () => {
      const { settings } = await chrome.storage.local.get("settings");
      const next = message.type === "OMG_IMPORT_BACKUP"
        ? OMG.restoreBackup(settings, message.backup, message.expectedCustom)
        : OMG.applyPatch(settings, message.patch);
      await chrome.storage.local.set({settings:next});
      sendResponse({ok:true,settings:next});
    }).catch(error => sendResponse({ok:false,error:String(error), code:error.message}));
    return true;
  }
  if (message?.type !== "OMG_GESTURE") return;
  (async () => {
    const tabId = sender.tab?.id;
    const windowId = sender.tab?.windowId;
    if (sender.id !== chrome.runtime.id || tabId == null || windowId == null || sender.tab?.active === false) throw new Error("Invalid sender");
    const { settings: saved } = await chrome.storage.local.get("settings");
    const settings = OMG.normalize(saved);
    if (!settings.enabled) { sendResponse({ ok: false }); return; }
    const configuredAction = OMG.actionFor(message.gesture, settings);
    const output = configuredAction === "KEYBOARD_SHORTCUT"
      ? OMG.outputFor(message.gesture, settings) : null;
    const legacyFullscreen = message.action === "TOGGLE_FULLSCREEN" && output === "F11";
    // A settings change between preview and release must not trigger a different action.
    if (!configuredAction || (configuredAction !== message.action && !legacyFullscreen)) {
      throw new Error("Gesture action no longer matches settings");
    }
    let action = configuredAction;
    if (configuredAction === "KEYBOARD_SHORTCUT") {
      action = OMG.shortcutAction(output);
      if (output !== message.shortcut && !legacyFullscreen) throw new Error("Shortcut no longer matches settings");
      if (!action) throw new Error("웹페이지 단축키는 콘텐츠 스크립트에서 실행합니다.");
    }
    switch (action) {
      case "NONE": break;
      case "BACK": await chrome.tabs.goBack(tabId); break;
      case "FORWARD": await chrome.tabs.goForward(tabId); break;
      case "NEW_TAB": await chrome.tabs.create({ active: true, windowId }); break;
      case "CLOSE_TAB": await chrome.tabs.remove(tabId); break;
      case "RELOAD": await chrome.tabs.reload(tabId); break;
      case "HARD_RELOAD": await chrome.tabs.reload(tabId, { bypassCache: true }); break;
      case "TOGGLE_FULLSCREEN": await toggleFullscreen(windowId); break;
      case "DUPLICATE_TAB": await chrome.tabs.duplicate(tabId); break;
      case "NEXT_TAB":
      case "PREVIOUS_TAB": {
        const tabs = (await chrome.tabs.query({ windowId })).sort((a, b) => a.index - b.index);
        const currentIndex = tabs.findIndex(tab => tab.id === tabId);
        if (tabs.length < 2 || currentIndex < 0) break;
        const delta = action === "NEXT_TAB" ? 1 : -1;
        const nextIndex = (currentIndex + delta + tabs.length) % tabs.length;
        await chrome.tabs.update(tabs[nextIndex].id, { active: true });
        break;
      }
      case "RESTORE_TAB": {
        const recentlyClosed = await chrome.sessions.getRecentlyClosed({ maxResults: 1 });
        const sessionId = recentlyClosed[0]?.tab?.sessionId || recentlyClosed[0]?.window?.sessionId;
        if (sessionId) await chrome.sessions.restore(sessionId);
        break;
      }
      default: {
        if (!/^TAB_INDEX_[1-9]$/.test(action)) throw new Error("지원하지 않는 실행 동작: " + action);
        const tabs = (await chrome.tabs.query({windowId})).sort((a,b) => a.index-b.index);
        const index = Number(action.at(-1));
        const target = index === 9 ? tabs.at(-1) : tabs[index-1];
        if (target) await chrome.tabs.update(target.id, {active:true});
      }
    }
    sendResponse({ ok: true });
  })().catch(error => sendResponse({ ok: false, error: String(error) }));
  return true;
});
