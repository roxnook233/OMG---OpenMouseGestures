const { MAX_CUSTOM_GESTURES, actionsFor, normalize, shortcutFromEvent, shortcutLabel, getActions, getMessage, getLanguageOptions, resolveLanguage } = OMG;
const { describe, icon, recognizeBuiltIn, template } = OMGGestures;
const { describeStroke } = OMGStrokes;
const form = document.getElementById("settingsForm");
const controls = document.getElementById("controls");
const gestureList = document.getElementById("gestureList");
const threshold = document.getElementById("threshold");
const thresholdValue = document.getElementById("thresholdValue");
const enabled = document.getElementById("enabled");
const showTrail = document.getElementById("showTrail");
const showHint = document.getElementById("showHint");
const language = document.getElementById("language");
const status = document.getElementById("status");
const retry = document.getElementById("save");
const reset = document.getElementById("reset");
const customList = document.getElementById("customList");
const customEditor = document.getElementById("customEditor");
const customFields = document.getElementById("customFields");
const addCustom = document.getElementById("addCustom");
const saveCustom = document.getElementById("saveCustom");
const editBuiltin = document.getElementById("editBuiltin");
const customName = document.getElementById("customName");
const customAction = document.getElementById("customAction");
const drawArea = document.getElementById("drawArea");
const drawPrompt = document.getElementById("drawPrompt");
const drawStatus = document.getElementById("drawStatus");
const drawStroke = document.getElementById("drawStroke");
const drawLine = drawStroke.querySelector("polyline");
const recordedShape = document.getElementById("recordedShape");
const recordedDirections = document.getElementById("recordedDirections");
const clearDrawing = document.getElementById("clearCustom");
const shortcutActionFields = document.getElementById("shortcutActionFields");
const recordOutputShortcut = document.getElementById("recordOutputShortcut");
const outputShortcutValue = document.getElementById("outputShortcutValue");
let customGestures = [];
let builtinShortcuts = {};
let editingId = null;
let recordedPoints = null;
let recordedBuiltin = null;
let outputShortcut = null;
let recordingKey = false;
let drawing = null;
let loaded = false;
let baseline = null;
let pendingPatches = [];
let saving = false;
let externalSettings = null;
let externalRevision = 0;
let failed = false;
let backupBusy = false;
let backupNotice = null;
const backupFile = document.getElementById("backupFile");
const backupStatus = document.getElementById("backupStatus");
let currentLanguage = resolveLanguage("auto");

const text = (key, vars) => getMessage(key, currentLanguage, vars);
const actionLabels = () => getActions(currentLanguage);

function applyStaticText() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.title = text("optionsTitle");
  const ids = {
    brandName: "extensionName", heroTitle: "heroTitle", heroSubtitle: "heroSubtitle", privacyNote: "privacyNote",
    basicTitle: "basicTitle", enabledLabel: "enabledLabel", enabledHelp: "enabledHelp", thresholdLabel: "thresholdLabel",
    thresholdShort: "thresholdShort", thresholdLong: "thresholdLong", thresholdHelp: "thresholdHelp", showTrailLabel: "showTrail",
    showHintLabel: "showHint", languageLabel: "languageLabel", languageHelp: "languageHelp", tipsTitle: "tipsTitle",
    contactTitle: "contactTitle", repositoryLabel: "repositoryLabel", emailLabel: "emailLabel",
    supportTitle: "supportTitle", supportHelp: "supportHelp", supportPending: "supportPending", supportPrivacy: "supportPrivacy",
    tips2: "tips2", backupTitle: "backupTitle", backupHelp: "backupHelp", backupExport: "backupExport", backupImport: "backupImport",
    customTitle: "customTitle", addCustom: "addCustom", customIntro: "customIntro", drawInstructions: "drawInstructions",
    drawPrompt: "drawPrompt", customNameLabel: "customName", customActionLabel: "customAction", recordOutputShortcut: "recordOutputShortcut",
    outputShortcutHelp: "outputShortcutHelp", saveCustom: "saveGesture", clearCustom: "clearDrawing", cancelCustom: "cancel",
    gesturesTitle: "gestureActionsTitle", gesturesIntro: "gestureActionsIntro", save: "saveRetry", reset: "reset", limitation: "limitation"
  };
  for (const [id, key] of Object.entries(ids)) {
    const node = document.getElementById(id);
    if (node) node.textContent = text(key);
  }
  const tips = document.getElementById("tips1");
  tips.replaceChildren(...text("tips1").split(/(Esc|Shift|Maj)/g).filter(Boolean).map(part => {
    if (!/^(Esc|Shift|Maj)$/.test(part)) return document.createTextNode(part);
    const key = document.createElement("kbd"); key.textContent = part; return key;
  }));
  renderSupport();
  if (backupNotice) backupStatus.textContent = text(backupNotice.key, backupNotice.vars);
  drawArea.setAttribute("aria-label", text("drawAreaLabel"));
  customName.placeholder = text("customNamePlaceholder");
  if (editingId || recordedBuiltin || matchingCustoms().length || recordedPoints) showRecorded();
}

function renderSupport() {
  const container = document.getElementById("supportLinks");
  const links = OMGSupport.links();
  container.replaceChildren(...links.map(({name, url}) => {
    const link = document.createElement("a");
    link.className = name === "GitHub Sponsors" ? "support-button sponsors" : name === "Buy Me a Coffee" ? "support-button coffee" : "support-button";
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    for (const [key, value] of Object.entries({viewBox: "0 0 24 24", "aria-hidden": "true", fill: "none", stroke: "currentColor", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round"})) svg.setAttribute(key, value);
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", name === "GitHub Sponsors" ? "M20.8 8.6c0 4.1-8.8 9.9-8.8 9.9S3.2 12.7 3.2 8.6a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" : "M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Zm13 1h2a3 3 0 1 1 0 6h-2M3 21h17M8 3v2m4-2v2");
    svg.appendChild(path);
    const label = document.createElement("span");
    label.textContent = name;
    link.append(svg, label);
    link.title = name;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }));
  container.hidden = links.length === 0;
  document.getElementById("supportPending").hidden = links.length !== 0;
  document.getElementById("supportPrivacy").hidden = links.length === 0;
}

function refreshLanguageChoices(selected) {
  const labels = getLanguageOptions(currentLanguage);
  language.replaceChildren();
  for (const [value, label] of Object.entries(labels)) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    option.selected = value === selected;
    language.appendChild(option);
  }
}

function setStatus(message, error = false) {
  status.textContent = message;
  status.className = error ? "error" : "";
  retry.hidden = !error;
}

function updateLabels() {
  thresholdValue.value = threshold.value;
  const badge = document.getElementById("enabledBadge");
  badge.textContent = enabled.checked ? text("enabledOn") : text("enabledOff");
  badge.classList.toggle("off", !enabled.checked);
}

function fillActions(select, actions, selected, placeholder = null) {
  if (placeholder != null) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = placeholder;
    option.selected = !selected;
    select.appendChild(option);
  }
  for (const [value] of Object.entries(actions)) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = actionLabels()[value];
    option.selected = value === selected;
    select.appendChild(option);
  }
}

function render(settings) {
  currentLanguage = resolveLanguage(settings.language);
  applyStaticText();
  refreshLanguageChoices(settings.language);
  refillCustomActions(customAction.value);
  threshold.value = settings.threshold;
  enabled.checked = settings.enabled;
  showTrail.checked = settings.showTrail;
  showHint.checked = settings.showHint;
  customGestures = settings.customGestures;
  builtinShortcuts = { ...settings.builtinShortcuts };
  renderCustomList();
  updateLabels();
  gestureList.replaceChildren();
  for (const [gesture, selected] of Object.entries(settings.gestures)) {
    const row = document.createElement("div");
    row.className = "gesture-row";
    const label = document.createElement("span");
    label.className = "gesture-label";
    const description = document.createElement("small");
    description.textContent = describe(gesture, currentLanguage);
    label.append(icon(gesture), description);
    const select = document.createElement("select");
    select.dataset.gesture = gesture;
    select.setAttribute("aria-label", `${describe(gesture, currentLanguage)} ${text("gestureActionsTitle")}`);
    fillActions(select, actionsFor(gesture), selected);
    const fields = document.createElement("div");
    const capture = document.createElement("button"); capture.type = "button"; capture.className = "secondary";
    let committed = selected;
    const refresh = () => {
      capture.hidden = select.value !== "KEYBOARD_SHORTCUT";
      capture.textContent = builtinShortcuts[gesture] ? shortcutLabel(builtinShortcuts[gesture]) : text("shortcutRecord");
    };
    capture.addEventListener("click", () => { capture.dataset.recording = "1"; capture.textContent = text("pressAnyKey"); capture.focus(); });
    capture.addEventListener("blur", () => {
      delete capture.dataset.recording;
      if (select.value === "KEYBOARD_SHORTCUT" && !builtinShortcuts[gesture]) select.value = committed;
      refresh();
      if (externalSettings && !saving && !failed) queueMicrotask(syncExternal);
    });
    capture.addEventListener("keydown", event => {
      if (!capture.dataset.recording) return;
      event.preventDefault(); event.stopPropagation();
      const key = shortcutFromEvent(event);
      if (!key || event.repeat) { capture.textContent = text("pressSupportedKey"); return; }
      builtinShortcuts[gesture] = key; committed = select.value; delete capture.dataset.recording; refresh(); save();
    });
    select.addEventListener("change", () => {
      refresh();
      if (select.value === "KEYBOARD_SHORTCUT" && !builtinShortcuts[gesture]) { capture.click(); return; }
      committed = select.value;
      if (committed !== "KEYBOARD_SHORTCUT") delete builtinShortcuts[gesture];
    });
    refresh(); fields.append(select, capture); row.append(label, fields);
    gestureList.appendChild(row);
  }
  if (recordedBuiltin) showRecorded();
}

function readSettings() {
  const gestures = {};
  gestureList.querySelectorAll("select").forEach(select => {
    const id = select.dataset.gesture;
    gestures[id] = select.value === "KEYBOARD_SHORTCUT" && !builtinShortcuts[id] ? baseline?.gestures[id] ?? OMG.DEFAULTS.gestures[id] : select.value;
  });
  return normalize({
    enabled: enabled.checked, threshold: Number(threshold.value), showTrail: showTrail.checked, showHint: showHint.checked,
    language: language.value, gestures, customGestures, builtinShortcuts, schemaVersion: OMG.DEFAULTS.schemaVersion
  });
}

function syncExternal() {
  if (!loaded || backupBusy || saving || failed || pendingPatches.length || gestureList.querySelector('[data-recording="1"]') || !externalSettings) return;
  const next = normalize(externalSettings);
  externalSettings = null;
  if (editingId && !next.customGestures.some(item => item.id === editingId)) closeEditor();
  if (JSON.stringify(next) !== JSON.stringify(baseline)) { baseline = next; render(next); }
}

function save() {
  if (!loaded) return;
  const settings = readSettings();
  currentLanguage = resolveLanguage(settings.language);
  applyStaticText();
  const patch = OMG.diffSettings(baseline, settings);
  baseline = settings;
  if (Object.values(patch).some(group => Object.keys(group).length)) pendingPatches.push(patch);
  if ((!pendingPatches.length && !failed) || saving) return;
  void flushSaves();
}

async function flushSaves() {
  saving = true; failed = false; setStatus(text("statusSaving"));
  try {
    while (pendingPatches.length) {
      const count = pendingPatches.length;
      const patch = { fields: {}, gestures: {}, custom: {} };
      for (const entry of pendingPatches.slice(0, count)) for (const key of Object.keys(patch)) Object.assign(patch[key], entry[key]);
      const result = await chrome.runtime.sendMessage({ type: "OMG_SETTINGS_PATCH", patch });
      if (!result?.ok) throw new Error(result?.error || "Save failed");
      pendingPatches.splice(0, count);
    }
    const readRevision = externalRevision;
    const latest = (await chrome.storage.local.get("settings")).settings || normalize();
    if (readRevision === externalRevision) externalSettings = latest;
    setStatus(text("statusSaved"));
  } catch (error) {
    failed = true; setStatus(text("statusSaveFailed", { message: error.message }), true);
  } finally {
    saving = false;
    if (!failed && pendingPatches.length) void flushSaves();
    else syncExternal();
  }
}

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.settings) return;
  externalRevision++;
  externalSettings = changes.settings.newValue || normalize();
  syncExternal();
});

async function load() {
  setStatus(text("statusLoading"));
  try {
    const { settings } = await chrome.storage.local.get("settings");
    baseline = normalize(settings);
    render(baseline);
    loaded = true;
    syncExternal();
    controls.disabled = false;
    reset.disabled = false;
    setStatus(text("statusAutosave"));
  } catch {
    setStatus(text("statusLoadFailed"), true);
  }
}

function drawMessage(message, error = false) {
  drawStatus.textContent = message;
  drawStatus.classList.toggle("error", error);
}

function keyHint(shortcut) {
  const key = document.createElement("kbd");
  key.textContent = shortcutLabel(shortcut);
  return key;
}

function builtinSelect() { return recordedBuiltin ? gestureList.querySelector(`select[data-gesture="${recordedBuiltin}"]`) : null; }

function showBuiltinStatus() {
  const action = builtinSelect()?.value;
  if (!action) drawMessage(text("noBuiltinAssigned"));
  else if (action === "NONE") drawMessage(text("builtinNone"));
  else drawMessage(text("builtinRegistered", { action: actionLabels()[action] }));
}

function matchingCustoms() {
  if (!recordedPoints) return [];
  return customGestures.filter(gesture => gesture.id !== editingId && OMGStrokes.overlap(recordedPoints, gesture.points));
}

function showShortcut(output, shortcut) {
  output.replaceChildren(...(shortcut ? [keyHint(shortcut)] : []));
  output.hidden = !shortcut;
}

function displayedAction(gesture) { return gesture?.action; }

function renderCustomList() {
  customList.replaceChildren();
  for (const gesture of customGestures) {
    const row = document.createElement("li");
    const details = document.createElement("div"); details.className = "custom-details";
    const name = document.createElement("strong"); name.textContent = gesture.name;
    const action = document.createElement("small");
    const actionId = displayedAction(gesture);
    action.textContent = actionId === "KEYBOARD_SHORTCUT" ? text("shortcutAction", { shortcut: shortcutLabel(gesture.outputShortcut) }) : actionLabels()[actionId];
    details.append(name, action);
    const directions = document.createElement("small"); directions.textContent = describeStroke(gesture.points, currentLanguage);
    details.appendChild(directions);
    const buttons = document.createElement("div"); buttons.className = "buttons";
    for (const [label, handler] of [
      [text("edit"), () => openEditor(gesture)],
      [text("remove"), () => {
        customGestures = customGestures.filter(item => item.id !== gesture.id);
        if (editingId === gesture.id) closeEditor();
        renderCustomList(); addCustom.focus(); save();
      }]
    ]) {
      const button = document.createElement("button"); button.type = "button"; button.className = "secondary"; button.textContent = label;
      button.setAttribute("aria-label", `${gesture.name} ${label}`); button.addEventListener("click", handler); buttons.appendChild(button);
    }
    row.append(icon(gesture.id, gesture.points), details, buttons);
    customList.appendChild(row);
  }
  addCustom.disabled = customGestures.length >= MAX_CUSTOM_GESTURES;
}

function showRecorded(message = "") {
  drawStroke.setAttribute("hidden", "");
  drawPrompt.hidden = Boolean(recordedPoints);
  recordedShape.hidden = !recordedPoints;
  recordedShape.replaceChildren(...(recordedPoints ? [icon(editingId, recordedPoints)] : []));
  const directions = recordedBuiltin && recordedBuiltin !== "N_UP" ? describe(recordedBuiltin, currentLanguage) : recordedPoints ? describeStroke(recordedPoints, currentLanguage) : "";
  recordedDirections.textContent = directions;
  recordedDirections.hidden = !directions;
  showShortcut(outputShortcutValue, outputShortcut);
  clearDrawing.hidden = !recordedPoints;
  const matches = recordedBuiltin ? [] : matchingCustoms();
  const duplicate = matches.length === 1 ? matches[0] : null;
  const existing = Boolean(recordedBuiltin || matches.length);
  customFields.hidden = saveCustom.hidden = existing;
  shortcutActionFields.hidden = existing || customAction.value !== "KEYBOARD_SHORTCUT";
  editBuiltin.hidden = !builtinSelect() && !duplicate;
  editBuiltin.textContent = duplicate ? text("editExistingGesture") : text("goToActionSettings");
  if (recordedBuiltin) showBuiltinStatus();
  else if (matches.length > 1) drawMessage(text("duplicateCustoms"), true);
  else if (duplicate) drawMessage(text("customRegistered", { name: duplicate.name }), true);
  else drawMessage(message);
}

function setKeyRecording(active) {
  recordingKey = active;
  recordOutputShortcut.setAttribute("aria-pressed", String(active));
}

function openEditor(gesture) {
  editingId = gesture?.id ?? null;
  recordedPoints = gesture?.points ?? null;
  recordedBuiltin = null;
  outputShortcut = gesture?.outputShortcut ?? null;
  setKeyRecording(false);
  drawing = null;
  customName.value = gesture?.name ?? "";
  customAction.value = displayedAction(gesture) ?? "";
  showRecorded();
  customEditor.hidden = false;
  addCustom.setAttribute("aria-expanded", "true");
  customName.focus();
}

function closeEditor() {
  customEditor.hidden = true;
  addCustom.setAttribute("aria-expanded", "false");
  editingId = null;
  recordedPoints = null;
  recordedBuiltin = null;
  outputShortcut = null;
  setKeyRecording(false);
  drawing = null;
}

function sampleDrawing(event) {
  const { rect, points } = drawing;
  const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
  const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
  const previous = points.at(-1);
  if (!previous || Math.hypot(x - previous.x, y - previous.y) >= 2) points.push({ x, y });
  if (points.length > 1024) drawing.points = points.filter((_, i) => i % 2 === 0);
  drawLine.setAttribute("points", drawing.points.map(point => `${point.x},${point.y}`).join(" "));
}

drawArea.addEventListener("contextmenu", event => event.preventDefault());
drawArea.addEventListener("pointerdown", event => {
  if (event.button !== 2 || drawing) return;
  event.preventDefault();
  setKeyRecording(false);
  const rect = drawArea.getBoundingClientRect();
  drawing = { pointerId: event.pointerId, rect, points: [] };
  drawArea.setPointerCapture(event.pointerId);
  drawStroke.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);
  drawStroke.removeAttribute("hidden");
  drawPrompt.hidden = recordedShape.hidden = true;
  recordedDirections.hidden = true;
  drawMessage("");
  sampleDrawing(event);
});

drawArea.addEventListener("pointermove", event => { if (drawing?.pointerId === event.pointerId) sampleDrawing(event); });
drawArea.addEventListener("pointerup", event => {
  if (drawing?.pointerId !== event.pointerId) return;
  sampleDrawing(event);
  const samples = template(drawing.points, 24);
  drawing = null;
  if (!samples) {
    showRecorded(); drawMessage(text("drawBigger"), true);
  } else {
    const scaled = samples.map(({ x, y }) => ({ x: x * 160, y: y * 160 }));
    recordedPoints = samples; recordedBuiltin = recognizeBuiltIn(scaled, 24); showRecorded(text("shapeRecorded"));
  }
});
for (const type of ["pointercancel", "lostpointercapture"]) {
  drawArea.addEventListener(type, event => { if (drawing?.pointerId !== event.pointerId) return; drawing = null; showRecorded(); });
}

recordOutputShortcut.addEventListener("click", () => { recordOutputShortcut.focus(); setKeyRecording(true); drawMessage(text("enterOutputShortcut")); });
recordOutputShortcut.addEventListener("blur", () => { if (!recordingKey) return; setKeyRecording(false); showRecorded(); });
recordOutputShortcut.addEventListener("keydown", event => {
  if (!recordingKey) return;
  event.preventDefault(); event.stopPropagation();
  const shortcut = shortcutFromEvent(event);
  if (event.repeat || !shortcut) { drawMessage(text("pressSupportedKey"), true); return; }
  outputShortcut = shortcut; setKeyRecording(false); showRecorded(text("shortcutChosen", { shortcut: shortcutLabel(shortcut) }));
});

function refillCustomActions(selected = customAction.value) {
  customAction.replaceChildren();
  fillActions(customAction, OMG.CUSTOM_ACTIONS, selected, text("actionPlaceholder"));
}

refillCustomActions("");
customAction.addEventListener("change", () => showRecorded());
language.addEventListener("change", () => { currentLanguage = resolveLanguage(language.value); render(readSettings()); save(); });
addCustom.addEventListener("click", () => openEditor());
clearDrawing.addEventListener("click", () => { recordedPoints = null; recordedBuiltin = null; showRecorded(); customName.focus(); });
document.getElementById("cancelCustom").addEventListener("click", () => { closeEditor(); addCustom.focus(); });
editBuiltin.addEventListener("click", () => {
  const matches = recordedBuiltin ? [] : matchingCustoms();
  if (matches.length > 1) return;
  if (matches.length === 1) { openEditor(matches[0]); return; }
  const select = builtinSelect();
  if (!select) return;
  select.scrollIntoView({ block: "center" }); select.focus({ preventScroll: true });
});
saveCustom.addEventListener("click", () => {
  if (recordedBuiltin || matchingCustoms().length) return;
  if (!editingId && customGestures.length >= MAX_CUSTOM_GESTURES) { drawMessage(text("maxCustomReached"), true); return; }
  const name = customName.value.trim();
  if (!name) { drawMessage(text("enterGestureName"), true); customName.focus(); return; }
  if (!recordedPoints || drawing) { drawMessage(text("drawGestureFirst"), true); return; }
  const action = customAction.value;
  if (!action) { drawMessage(text("chooseAction"), true); customAction.focus(); return; }
  if (action === "KEYBOARD_SHORTCUT" && !outputShortcut) { drawMessage(text("recordShortcutFirst"), true); recordOutputShortcut.focus(); return; }
  const gesture = { id: editingId ?? `custom:${crypto.randomUUID()}`, name, action, points: recordedPoints };
  if (action === "KEYBOARD_SHORTCUT") gesture.outputShortcut = outputShortcut;
  customGestures = editingId ? customGestures.map(item => item.id === editingId ? gesture : item) : [...customGestures, gesture];
  closeEditor(); renderCustomList(); addCustom.focus(); save();
});

function showBackupStatus(key, vars = {}, error = false) {
  backupNotice = { key, vars };
  backupStatus.textContent = text(key, vars);
  backupStatus.hidden = false;
  backupStatus.classList.toggle("error", error);
}
function canBackup() {
  if (!loaded || backupBusy || saving || failed || pendingPatches.length) {
    showBackupStatus("backupBusy", {}, true); return false;
  }
  if (!customEditor.hidden || gestureList.querySelector('[data-recording="1"]')) {
    showBackupStatus("backupDraft", {}, true); return false;
  }
  return true;
}
function lockBackup(active) {
  backupBusy = active;
  controls.disabled = reset.disabled = active;
  if (!active) syncExternal();
}
document.getElementById("backupExport").addEventListener("click", async () => {
  if (!canBackup()) return;
  lockBackup(true);
  try {
    const {settings} = await chrome.storage.local.get("settings");
    const backup = OMG.createBackup(settings);
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], {type:"application/json"}));
    const link = document.createElement("a");
    link.href = url; link.download = `OMG-gestures-${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(link);
    try { link.click(); } finally { link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
    showBackupStatus("backupExported");
  } catch { showBackupStatus("backupError", {}, true); }
  finally { lockBackup(false); }
});
document.getElementById("backupImport").addEventListener("click", () => {
  if (canBackup()) backupFile.click();
});
backupFile.addEventListener("change", async () => {
  const file = backupFile.files?.[0];
  backupFile.value = "";
  if (!file || !canBackup()) return;
  if (file.size > OMG.MAX_BACKUP_BYTES) { showBackupStatus("backupTooLarge", {}, true); return; }
  lockBackup(true);
  try {
    let backup, items;
    try { backup = JSON.parse(await file.text()); items = OMG.validateBackup(backup); }
    catch { showBackupStatus("backupInvalid", {}, true); return; }
    // Use the snapshot currently shown, so another settings window cannot be silently overwritten.
    const expectedCustom = baseline.customGestures;
    if (!window.confirm(text("backupConfirm", {old:expectedCustom.length, count:items.length}))) return;
    const result = await chrome.runtime.sendMessage({type:"OMG_IMPORT_BACKUP", backup, expectedCustom});
    if (!result?.ok) {
      showBackupStatus(["backupInvalid","backupConflict"].includes(result?.code) ? result.code : "backupError", {}, true);
      return;
    }
    // Re-read latest storage so concurrent changes to unrelated settings are retained.
    const revision = externalRevision;
    let latest = result.settings;
    try { latest = (await chrome.storage.local.get("settings")).settings || latest; } catch {}
    if (revision === externalRevision) externalSettings = latest;
    showBackupStatus("backupImported", {count:items.length});
  } catch { showBackupStatus("backupError", {}, true); }
  finally { lockBackup(false); }
});

threshold.addEventListener("input", updateLabels);
form.addEventListener("change", event => {
  if (customEditor.contains(event.target) || event.target === backupFile) return;
  if (event.target.dataset?.gesture && event.target.value === "KEYBOARD_SHORTCUT" && !builtinShortcuts[event.target.dataset.gesture]) return;
  if (recordedBuiltin && event.target === builtinSelect()) showBuiltinStatus();
  updateLabels();
  save();
});
form.addEventListener("submit", event => { event.preventDefault(); save(); });
retry.addEventListener("click", () => { if (loaded) save(); else load(); });
reset.addEventListener("click", () => { render(normalize({ customGestures, language: language.value })); save(); });
load();
