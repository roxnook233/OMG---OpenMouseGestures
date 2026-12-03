// Shared settings. All data stays in this browser's local storage.
(() => {
  const { SUPPORTED_LANGUAGES, ACTION_LABELS, browserLanguage, resolveLanguage, getMessage, getActions, getLanguageOptions } = OMG_I18N;
  const BUILTIN_ACTIONS = Object.freeze({ ...ACTION_LABELS.ko });
  const CUSTOM_ACTIONS = BUILTIN_ACTIONS;
  const retiredActions = new Set(["HARD_RELOAD", "FIRST_TAB", "LAST_TAB", "PIN_TAB", "MUTE_TAB", "ZOOM_IN", "ZOOM_OUT", "ZOOM_RESET", "NEW_WINDOW", "INCOGNITO", "HISTORY", "DOWNLOADS", "BOOKMARKS", "STOP", "PRINT", "VIDEO_FULLSCREEN", "VIDEO_PLAY", "VIDEO_MUTE", "VIDEO_BACK", "VIDEO_FORWARD", "VIDEO_CAPTIONS", "VIDEO_VOLUME_UP", "VIDEO_VOLUME_DOWN", "VIDEO_SPEED_UP", "VIDEO_SPEED_DOWN"]);
  const shortcutActions = Object.freeze({ Home: "SCROLL_TOP", "Ctrl+Home": "SCROLL_TOP", End: "SCROLL_BOTTOM", "Ctrl+End": "SCROLL_BOTTOM", PageUp: "SCROLL_UP", PageDown: "SCROLL_DOWN", "Alt+ArrowLeft": "BACK", "Alt+ArrowRight": "FORWARD", F5: "RELOAD", "Ctrl+KeyR": "RELOAD", "Meta+KeyR": "RELOAD", "Ctrl+KeyT": "NEW_TAB", "Ctrl+KeyW": "CLOSE_TAB", "Ctrl+Shift+KeyT": "RESTORE_TAB", "Ctrl+Tab": "NEXT_TAB", "Ctrl+Shift+Tab": "PREVIOUS_TAB", F11: "TOGGLE_FULLSCREEN", "Ctrl+Shift+KeyR": "HARD_RELOAD", "Ctrl+F5": "HARD_RELOAD", "Shift+F5": "HARD_RELOAD", "Meta+Shift+KeyR": "HARD_RELOAD", "Ctrl+PageDown": "NEXT_TAB", "Ctrl+PageUp": "PREVIOUS_TAB", ...Object.fromEntries(Array.from({length:9}, (_, i) => [`Ctrl+Digit${i+1}`, `TAB_INDEX_${i+1}`])) });
  const unsupportedBrowserShortcuts = new Set(["Ctrl+KeyF", "Ctrl+KeyL", "Alt+KeyD", "Ctrl+KeyD", "Ctrl+Shift+KeyD", "Ctrl+KeyH", "Ctrl+KeyJ", "Ctrl+KeyP", "Ctrl+KeyS", "Ctrl+KeyN", "Ctrl+Shift+KeyN", "Ctrl+Shift+KeyW", "Alt+F4", "Ctrl+Shift+KeyI", "Ctrl+Shift+KeyJ", "Ctrl+Shift+KeyC", "F12", "F6", "Ctrl+Equal", "Ctrl+Shift+Equal", "Ctrl+Minus", "Ctrl+Digit0"]);
  const MAX_CUSTOM_GESTURES = 16;
  const CUSTOM_POINT_COUNT = 32;
  const DEFAULTS = Object.freeze({
    schemaVersion: 7,
    enabled: true, threshold: 24, showTrail: true, showHint: true, language: "auto",
    gestures: Object.freeze({ CIRCLE: "RELOAD", CIRCLE_CCW: "RELOAD", L: "BACK", R: "FORWARD", U: "SCROLL_UP", D: "SCROLL_DOWN", N_UP: "SCROLL_TOP", N_DOWN: "SCROLL_BOTTOM", "D-R": "CLOSE_TAB", "L-U": "RESTORE_TAB", "U-R": "NEXT_TAB", "U-L": "PREVIOUS_TAB", "L-D": "DUPLICATE_TAB", "D-L": "NONE", "R-U": "NONE", "R-D": "NONE" }),
    builtinShortcuts: Object.freeze({}), customGestures: Object.freeze([])
  });

  function actionsFor() { return BUILTIN_ACTIONS; }

  const keyCode = /^(?:Key[A-Z]|Digit[0-9]|F(?:[1-9]|1[0-9]|2[0-4])|Numpad(?:[0-9]|Add|Subtract|Multiply|Divide|Decimal|Enter)|Tab|Escape|Arrow(?:Up|Down|Left|Right)|Home|End|PageUp|PageDown|Insert|Delete|Backspace|Enter|Space|Backquote|Minus|Equal|BracketLeft|BracketRight|Backslash|Semicolon|Quote|Comma|Period|Slash)$/;
  function shortcutFromEvent(event) {
    const code = /^F(?:[1-9]|1[0-9]|2[0-4])$/.test(event.key) ? event.key : event.code;
    if (event.isComposing || event.getModifierState?.("AltGraph") || !keyCode.test(code)) return null;
    return [ event.ctrlKey && "Ctrl", event.altKey && "Alt", event.shiftKey && "Shift", event.metaKey && "Meta", code ].filter(Boolean).join("+");
  }
  function shortcutLabel(shortcut) { return shortcut.split("+").map(key => key.replace(/^(Key|Digit)/, "").replace(/^Arrow/, "")).join(" + "); }
  function validShortcut(shortcut) {
    if (typeof shortcut !== "string") return false;
    const parts = shortcut.split("+");
    const code = parts.pop();
    return shortcutFromEvent({ code, ctrlKey: parts.includes("Ctrl"), altKey: parts.includes("Alt"), shiftKey: parts.includes("Shift"), metaKey: parts.includes("Meta") }) === shortcut;
  }
  function validPoints(points) {
    return Array.isArray(points) && points.length === CUSTOM_POINT_COUNT && points.every(point => point && Number.isFinite(point.x) && Number.isFinite(point.y) && Math.abs(point.x) <= 0.51 && Math.abs(point.y) <= 0.51);
  }
  function validCustom(gesture, action, outputShortcut) {
    return gesture && typeof gesture.id === "string" && /^custom:[a-f0-9-]{36}$/.test(gesture.id) && typeof gesture.name === "string" && gesture.name.trim().length > 0 && typeof action === "string" && Object.hasOwn(CUSTOM_ACTIONS, action) && (action !== "KEYBOARD_SHORTCUT" || validShortcut(outputShortcut)) && validPoints(gesture.points);
  }
  function normalize(saved) {
    saved = saved && typeof saved === "object" ? saved : {};
    const settings = { ...DEFAULTS, gestures: { ...DEFAULTS.gestures }, customGestures: [], builtinShortcuts: {} };
    for (const key of ["enabled", "showTrail", "showHint"]) if (typeof saved[key] === "boolean") settings[key] = saved[key];
    settings.language = ["auto", ...SUPPORTED_LANGUAGES].includes(saved.language) ? saved.language : "auto";
    if (typeof saved.threshold === "number" && Number.isFinite(saved.threshold)) settings.threshold = Math.max(10, Math.min(80, Math.round(saved.threshold)));
    for (const gesture of Object.keys(DEFAULTS.gestures)) {
      let action = saved.gestures?.[gesture];
      if (retiredActions.has(action)) action = "NONE";
      if (!saved.schemaVersion && ((gesture === "D-L" && action === "CLOSE_TAB") || (gesture === "U-L" && action === "RESTORE_TAB"))) continue;
      if (action === "NONE" && gesture === "U-L" && !(saved.schemaVersion >= 3)) continue;
      if (typeof action === "string" && Object.hasOwn(actionsFor(gesture), action)) {
        if (action === "KEYBOARD_SHORTCUT") {
          if (!validShortcut(saved.builtinShortcuts?.[gesture])) continue;
          settings.builtinShortcuts[gesture] = saved.builtinShortcuts[gesture];
        }
        settings.gestures[gesture] = action;
      }
    }
    if (Array.isArray(saved.customGestures)) {
      const ids = new Set();
      for (const gesture of saved.customGestures.slice(0, MAX_CUSTOM_GESTURES)) {
        let action = gesture?.action, outputShortcut = gesture?.outputShortcut;
        if (action === "HARD_RELOAD" && !(saved.schemaVersion >= 4)) action = "RELOAD";
        else if (retiredActions.has(action)) action = "NONE";
        if (!validCustom(gesture, action, outputShortcut) || ids.has(gesture.id)) continue;
        if (settings.customGestures.some(existing => OMGStrokes.overlap(existing.points, gesture.points))) continue;
        ids.add(gesture.id);
        const entry = { id: gesture.id, name: gesture.name.trim().slice(0, 40), action, points: gesture.points.map(({ x, y }) => ({ x, y })) };
        if (action === "KEYBOARD_SHORTCUT") entry.outputShortcut = outputShortcut;
        settings.customGestures.push(entry);
      }
    }
    return settings;
  }
  const settingFields = ["enabled", "threshold", "showTrail", "showHint", "language"];
  const equal = (a,b) => JSON.stringify(a) === JSON.stringify(b);
  function diffSettings(before, after) {
    const patch = { fields: {}, gestures: {}, custom: {} };
    for (const key of settingFields) if (!equal(before[key], after[key])) patch.fields[key] = after[key];
    for (const id of Object.keys(DEFAULTS.gestures)) {
      const old = { action: before.gestures[id], shortcut: before.builtinShortcuts[id] || null };
      const next = { action: after.gestures[id], shortcut: after.builtinShortcuts[id] || null };
      if (!equal(old, next)) patch.gestures[id] = next;
    }
    const old = new Map(before.customGestures.map(item => [item.id, item]));
    const next = new Map(after.customGestures.map(item => [item.id, item]));
    for (const id of new Set([...old.keys(), ...next.keys()])) if (!equal(old.get(id), next.get(id))) patch.custom[id] = next.get(id) || null;
    return patch;
  }
  function applyPatch(saved, patch) {
    const settings = normalize(saved);
    if (!patch || typeof patch !== "object") throw new Error("Invalid settings patch");
    for (const key of settingFields) if (Object.hasOwn(patch.fields || {}, key)) {
      const value = patch.fields[key];
      if (key === "threshold" ? !Number.isInteger(value) || value < 10 || value > 80 : key === "language" ? !["auto", ...SUPPORTED_LANGUAGES].includes(value) : typeof value !== "boolean") throw new Error("Invalid settings value");
      settings[key] = value;
    }
    for (const [id, entry] of Object.entries(patch.gestures || {})) {
      if (!Object.hasOwn(DEFAULTS.gestures, id) || !entry || !Object.hasOwn(BUILTIN_ACTIONS, entry.action) || (entry.action === "KEYBOARD_SHORTCUT" && !validShortcut(entry.shortcut))) throw new Error("Invalid gesture setting");
      settings.gestures[id] = entry.action;
      if (entry.action === "KEYBOARD_SHORTCUT") settings.builtinShortcuts[id] = entry.shortcut;
      else delete settings.builtinShortcuts[id];
    }
    for (const [id, entry] of Object.entries(patch.custom || {})) {
      if (!/^custom:[a-f0-9-]{36}$/.test(id) || (entry !== null && (entry.id !== id || !validCustom(entry, entry.action, entry.outputShortcut)))) throw new Error("Invalid custom gesture");
      const index = settings.customGestures.findIndex(item => item.id === id);
      if (entry === null) { if (index >= 0) settings.customGestures.splice(index, 1); }
      else if (index >= 0) settings.customGestures[index] = entry;
      else settings.customGestures.push(entry);
    }
    const result = normalize(settings);
    if (result.customGestures.length !== settings.customGestures.length) throw new Error("Duplicate or excessive custom gestures");
    return result;
  }

  const BACKUP_FORMAT = "OpenMouseGestures.customGestures";
  const MAX_BACKUP_BYTES = 128 * 1024;
  function validateBackup(backup) {
    const items = backup?.customGestures;
    if (![BACKUP_FORMAT, "OpenMouse.customGestures"].includes(backup?.format) || backup.version !== 1 || !Array.isArray(items) || items.length > MAX_CUSTOM_GESTURES) throw new Error("backupInvalid");
    const ids = new Set();
    for (const item of items) {
      if (!validCustom(item, item?.action, item?.outputShortcut) || item.name.length > 40 || ids.has(item.id)) throw new Error("backupInvalid");
      ids.add(item.id);
    }
    const validated = normalize({schemaVersion: DEFAULTS.schemaVersion, customGestures: items}).customGestures;
    if (validated.length !== items.length) throw new Error("backupInvalid");
    return validated;
  }
  function createBackup(saved) {
    return {format: BACKUP_FORMAT, version: 1, customGestures: normalize(saved).customGestures};
  }
  function restoreBackup(saved, backup, expectedCustom) {
    const settings = normalize(saved);
    const items = validateBackup(backup);
    if (!Array.isArray(expectedCustom) || !equal(settings.customGestures, expectedCustom)) throw new Error("backupConflict");
    return {...settings, customGestures: items};
  }

  globalThis.OMG = Object.freeze({
    createBackup, validateBackup, restoreBackup, MAX_BACKUP_BYTES, diffSettings, applyPatch, unsupportedBrowserShortcut: shortcut => unsupportedBrowserShortcuts.has(shortcut),
    DEFAULTS, CUSTOM_ACTIONS, MAX_CUSTOM_GESTURES, CUSTOM_POINT_COUNT, actionsFor, normalize, shortcutFromEvent, shortcutLabel,
    shortcutAction: shortcut => Object.hasOwn(shortcutActions, shortcut) ? shortcutActions[shortcut] : null,
    ACTIONS: BUILTIN_ACTIONS, getActions, getMessage, getLanguageOptions, resolveLanguage, browserLanguage,
    outputFor(gesture, settings) { return settings.builtinShortcuts?.[gesture] || settings.customGestures.find(item => item.id === gesture)?.outputShortcut; },
    actionFor(gesture, settings) { if (typeof gesture === "string" && Object.hasOwn(settings.gestures, gesture)) return settings.gestures[gesture]; return settings.customGestures.find(custom => custom.id === gesture)?.action; }
  });
})();
