(() => {
  if (window.__omgLoaded) return;
  window.__omgLoaded = true;

  const { normalize, actionFor, shortcutAction, shortcutLabel, getActions, getMessage, resolveLanguage } = OMG;
  const { recognize, icon } = OMGGestures;
  let settings = normalize();
  const currentLanguage = () => resolveLanguage(settings.language);
  const text = (key, vars) => getMessage(key, currentLanguage(), vars);
  const actions = () => getActions(currentLanguage());
  let ready = false;
  let tracking = false;
  let moved = false;
  let points = [];
  let gestureTargets = [];
  let overlay = null, polyline = null, hintIcon = null, hintLabel = null;
  let lastPreview;
  let frame = 0;
  let suppressMenuUntil = 0;
  let shortcutError = null;

  let storageRevision = 0;
  function loadSettings() {
    const revision = storageRevision;
    chrome.storage.local.get("settings").then(({ settings: saved }) => {
      if (revision !== storageRevision) return;
      settings = normalize(saved); ready = true;
    }).catch(() => { if (revision === storageRevision) { ready = false; showShortcutError(null, "NONE", text("statusLoadFailed")); } });
  }
  loadSettings();

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes.settings) return;
    storageRevision++; cancel();
    settings = normalize(changes.settings.newValue); ready = true;
  });

  function makeOverlay() {
    if (overlay || (!settings.showTrail && !settings.showHint)) return;
    overlay = document.createElement("div");
    // Shadow DOM prevents page styles from changing the trail or hint.
    overlay.style.cssText = "all:initial!important;position:fixed!important;inset:0!important;z-index:2147483647!important;pointer-events:none!important;";
    overlay.setAttribute("aria-hidden", "true");
    const root = overlay.attachShadow({ mode: "closed" });
    const style = document.createElement("style");
    style.textContent = `
      .trail { position:absolute; inset:0; width:100%; height:100%; overflow:hidden; }
      .hint { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
        display:grid; justify-items:center; gap:4px;
        width:max-content; max-width:calc(100% - 32px); box-sizing:border-box; padding:14px 20px;
        border:1px solid #ffffff30; border-radius:14px; background:#172033ef;
        color:white; font:600 14px/1.5 system-ui,sans-serif; text-align:center;
        box-shadow:0 6px 24px #0003; }
      .gesture-icon { display:block; width:48px; height:48px; color:#a9ceff; }
      .hint span:empty { display:none; }
    `;
    root.appendChild(style);
    if (settings.showTrail) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "trail");
      polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      for (const [key, value] of Object.entries({
        fill: "none", stroke: "#2684ff", "stroke-width": "4",
        "stroke-linecap": "round", "stroke-linejoin": "round"
      })) polyline.setAttribute(key, value);
      svg.appendChild(polyline);
      root.appendChild(svg);
    }
    if (settings.showHint) {
      const hint = document.createElement("div");
      hint.className = "hint";
      hintIcon = document.createElement("span");
      hintLabel = document.createElement("span");
      hint.appendChild(hintIcon);
      hint.appendChild(hintLabel);
      root.appendChild(hint);
    }
    (document.fullscreenElement || document.documentElement).appendChild(overlay);
  }

  function paint() {
    frame = 0;
    if (!tracking || !moved) return;
    makeOverlay();
    if (polyline) polyline.setAttribute("points", points.map(p => `${p.x},${p.y}`).join(" "));
    if (hintLabel) {
      const gesture = recognize(points, settings.threshold, settings.customGestures);
      if (gesture === lastPreview) return;
      lastPreview = gesture;
      const custom = settings.customGestures.find(item => item.id === gesture);
      const action = actions()[actionFor(gesture, settings)];
      hintIcon.replaceChildren(...(action ? [icon(gesture, custom?.points)] : []));
      hintLabel.textContent = custom ? `${custom.name} · ${custom.outputShortcut ? shortcutLabel(custom.outputShortcut) : action}` :
        (OMG.outputFor(gesture, settings) ? shortcutLabel(OMG.outputFor(gesture, settings)) : action) || text("gesturePreviewPrompt");
    }
  }

  function clear() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    overlay?.remove();
    overlay = polyline = hintIcon = hintLabel = null;
    lastPreview = undefined;
    tracking = false;
    points = [];
    gestureTargets = [];
  }

  function cancel() {
    if (tracking && moved && executable(recognize(points, settings.threshold, settings.customGestures))) suppressMenuUntil = Date.now() + 1500;
    clear();
  }

  function sample(event) {
    const x = event.clientX, y = event.clientY;
    const start = points[0];
    moved ||= Math.hypot(x - start.x, y - start.y) >= settings.threshold;
    const previous = points.at(-1);
    const delta = Math.hypot(x - previous.x, y - previous.y);
    if (delta >= 2 || (event.type === "mouseup" && delta > 0)) points.push({ x, y });
    // Bound redraw cost for long drags while retaining the whole stroke.
    if (points.length > 1024) points = points.filter((_, index) => index % 2 === 0 || index === points.length - 1);
    if (moved && !frame) frame = requestAnimationFrame(paint);
  }

  function scrollPage(action, targets) {
    const edge = action === "SCROLL_TOP" || action === "SCROLL_BOTTOM";
    const direction = action === "SCROLL_UP" || action === "SCROLL_TOP" ? -1 : 1;
    const behavior = edge || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    for (const target of targets) {
      if (target === document.scrollingElement || target.scrollHeight <= target.clientHeight || !target.clientHeight) continue;
      const available = direction < 0 ? target.scrollTop : target.scrollHeight - target.clientHeight - target.scrollTop;
      if (available <= 1 || !/^(auto|scroll|overlay)$/.test(window.getComputedStyle(target).overflowY)) continue;
      if (edge) target.scrollTo({ top: direction < 0 ? 0 : target.scrollHeight, behavior });
      else target.scrollBy({ top: direction * target.clientHeight * 0.85, behavior });
      return;
    }
    if (edge) {
      window.scrollTo({ top: direction < 0 ? 0 : document.scrollingElement?.scrollHeight ?? 0, behavior });
    } else {
      window.scrollBy({ top: direction * window.innerHeight * 0.85, behavior });
    }
  }

  function inputTarget(node) {
    return node.isContentEditable || node.closest("input, textarea, select, [role='textbox']");
  }

  // Dispatch ordinary page shortcuts without a debugger or extra permissions.
  const punctuation = {Backquote:"`~", Minus:"-_", Equal:"=+", BracketLeft:"[{", BracketRight:"]}", Backslash:"\\|", Semicolon:";:", Quote:"'\"", Comma:",<", Period:".>", Slash:"/?"};
  const vk = {Backspace:8, Tab:9, Enter:13, Escape:27, Space:32, PageUp:33, PageDown:34, End:35, Home:36, ArrowLeft:37, ArrowUp:38, ArrowRight:39, ArrowDown:40, Insert:45, Delete:46, Semicolon:186, Equal:187, Comma:188, Minus:189, Period:190, Slash:191, Backquote:192, BracketLeft:219, Backslash:220, BracketRight:221, Quote:222};
  function keySpec(shortcut) {
    const parts = shortcut.split("+"), code = parts.pop(), shift = parts.includes("Shift");
    const modifiers = (parts.includes("Alt")?1:0)|(parts.includes("Ctrl")?2:0)|(parts.includes("Meta")?4:0)|(shift?8:0);
    let key = code, v = vk[code];
    if (/^Key[A-Z]$/.test(code)) { key = shift ? code.slice(3) : code.slice(3).toLowerCase(); v = code.charCodeAt(3); }
    else if (/^Digit[0-9]$/.test(code)) { key = shift ? ")!@#$%^&*("[Number(code.at(-1))] : code.at(-1); v = code.charCodeAt(5); }
    else if (/^F[0-9]+$/.test(code)) v = 111 + Number(code.slice(1));
    else if (code === "Space") key = " ";
    else if (punctuation[code]) key = punctuation[code][Number(shift)];
    else if (code.startsWith("Numpad")) {
      const n = code.slice(6), table = {Add:["+",107],Subtract:["-",109],Multiply:["*",106],Divide:["/",111],Decimal:[".",110],Enter:["Enter",13]};
      [key,v] = table[n] || [n,96+Number(n)];
    }
    return { key, code, ctrlKey: Boolean(modifiers & 2), altKey: Boolean(modifiers & 1),
      shiftKey: Boolean(modifiers & 8), metaKey: Boolean(modifiers & 4),
      keyCode: v, which: v, location: code.startsWith("Numpad") ? 3 : 0 };
  }

  let fullscreenPending = false;
  function youtubeFullscreen(shortcut, targets) {
    if (shortcut !== "KeyF" || !/(^|\.)youtube(?:-nocookie)?\.com$/i.test(window.location?.hostname || "")) return false;
    const selector = "#movie_player, .html5-video-player";
    const player = document.fullscreenElement?.closest?.(selector) || targets?.map(target => target.closest?.(selector)).find(target => target?.querySelector?.("video")) || document.querySelector(selector);
    if (!player || !player.querySelector("video")) return false;
    if (fullscreenPending) return true;
    const expected = !document.fullscreenElement;
    const matches = () => Boolean(document.fullscreenElement) === expected;
    fullscreenPending = true;
    let settled = false;
    const onChange = () => { if (matches()) finish(); };
    const onError = () => failure(text("fullscreenRejected"));
    const finish = () => {
      settled = true; fullscreenPending = false;
      document.removeEventListener?.("fullscreenchange", onChange);
      document.removeEventListener?.("fullscreenerror", onError);
    };
    const failure = error => { if (settled) return; finish(); showShortcutError(shortcut, "KEYBOARD_SHORTCUT", String(error)); };
    const verify = () => {
      if (settled) return;
      if (matches()) finish();
      else window.setTimeout(() => { if (settled) return; if (matches()) finish(); else failure(text("fullscreenUnchanged")); }, 800);
    };
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("fullscreenerror", onError);
    const button = player.querySelector(".ytp-fullscreen-button");
    try {
      if (button && !button.disabled && button.getAttribute("aria-disabled") !== "true") {
        button.click(); verify();
      } else {
        const operation = expected ? player.requestFullscreen() : document.exitFullscreen();
        if (matches()) finish(); else Promise.resolve(operation).then(verify, failure);
      }
    } catch (error) { failure(error); }
    return true;
  }

  function runPageShortcut(shortcut, targets) {
    try {
      if (youtubeFullscreen(shortcut, targets)) return;
      if (OMG.unsupportedBrowserShortcut(shortcut)) { showShortcutError(shortcut, "KEYBOARD_SHORTCUT", text("shortcutUnsupported")); return; }
      const spec = keySpec(shortcut);
      // Start at the focused element and bubble once through document/window.
      let target = document.activeElement || document.body || document.documentElement;
      while (target.shadowRoot?.activeElement) target = target.shadowRoot.activeElement;
      const fire = (type, charCode = 0) => target.dispatchEvent(new KeyboardEvent(type, {
        ...spec, bubbles: true, cancelable: true, composed: true, charCode,
        ...(type === "keypress" ? { keyCode: charCode, which: charCode } : {})
      }));
      const allowed = fire("keydown");
      if (allowed && spec.key.length === 1 && !spec.ctrlKey && !spec.altKey && !spec.metaKey) {
        fire("keypress", spec.key.charCodeAt(0));
      }
      fire("keyup");
    } catch (error) { showShortcutError(shortcut, "KEYBOARD_SHORTCUT", String(error)); }
  }

  async function runBrowserShortcut(gesture, action, shortcut) {
    let reason = "";
    try {
      const result = await chrome.runtime.sendMessage({ type: "OMG_GESTURE", gesture, action, shortcut });
      if (result?.ok) return;
      reason = result?.error || "";
    } catch (error) { reason = String(error); }
    showShortcutError(shortcut, action, reason);
  }

  function showShortcutError(shortcut, action, reason) {
    const label = shortcut ? shortcutLabel(shortcut) : action === "NONE" ? text("extensionName") : actions()[action];
    if (!label) return;
    shortcutError?.remove();
    const notice = document.createElement("div");
    shortcutError = notice;
    notice.setAttribute("role", "status");
    if (!reason || /context invalidated|receiving end|message (port|channel)|no longer matches/i.test(reason)) {
      reason = text("pageRefreshHint");
    }
    notice.textContent = text("actionFailed", { label, reason });
    notice.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:2147483647;" +
      "pointer-events:none;max-width:calc(100% - 32px);padding:10px 14px;border-radius:8px;background:#172033;" +
      "color:#fff;font:14px/1.5 system-ui,sans-serif;text-align:center";
    (document.fullscreenElement || document.documentElement).appendChild(notice);
    window.setTimeout(() => {
      notice.remove();
      if (shortcutError === notice) shortcutError = null;
    }, 4000);
  }

  function executable(gesture) {
    const action = actionFor(gesture, settings);
    return Boolean(action && action !== "NONE" && (action !== "KEYBOARD_SHORTCUT" || OMG.outputFor(gesture, settings)));
  }
  function runGesture(gesture, targets) {
    const action = actionFor(gesture, settings);
    if (!action || action === "NONE") return;
    if (action === "KEYBOARD_SHORTCUT") {
      const shortcut = OMG.outputFor(gesture, settings);
      if (!shortcut) return;
      const equivalent = shortcutAction(shortcut);
      if (equivalent?.startsWith("SCROLL_")) scrollPage(equivalent, targets);
      else if (equivalent) void runBrowserShortcut(gesture, action, shortcut);
      else runPageShortcut(shortcut, targets);
      return;
    }
    if (action.startsWith("SCROLL_")) scrollPage(action, targets);
    else void runBrowserShortcut(gesture, action);
  }

  window.addEventListener("mousedown", event => {
    if (!event.isTrusted) return;
    if (event.button !== 2) { if (tracking) cancel(); return; }
    cancel();
    suppressMenuUntil = 0;
    // Shift + right-click always keeps the site's normal menu available.
    if (!ready || !settings.enabled || event.shiftKey || (event.buttons & 1)) return;
    const targets = event.composedPath().filter(node => node instanceof Element);
    if (targets.some(inputTarget)) return;
    tracking = true;
    moved = false;
    points = [{ x: event.clientX, y: event.clientY }];
    gestureTargets = targets;
  }, true);

  window.addEventListener("mousemove", event => {
    if (!event.isTrusted || !tracking) return;
    if (!(event.buttons & 2)) { cancel(); return; }
    sample(event);
  }, true);

  window.addEventListener("contextmenu", event => {
    if (!event.isTrusted) return;
    if (event.shiftKey) { cancel(); suppressMenuUntil = 0; return; }
    if ((tracking && moved && executable(recognize(points, settings.threshold, settings.customGestures))) || Date.now() < suppressMenuUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  window.addEventListener("mouseup", event => {
    if (!event.isTrusted || event.button !== 2 || !tracking) return;
    sample(event);
    const gesture = moved ? recognize(points, settings.threshold, settings.customGestures) : null;
    const targets = gestureTargets;
    if (executable(gesture)) suppressMenuUntil = Date.now() + 1500;
    clear();
    try { runGesture(gesture, targets); } catch (error) { showShortcutError(OMG.outputFor(gesture, settings), actionFor(gesture, settings), String(error)); }
  }, true);

  window.addEventListener("keydown", event => {
    if (!event.isTrusted || !tracking || event.key !== "Escape") return;
    cancel();
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  // A stroke belongs to the frame in which it started. Crossing a frame cancels it.
  window.addEventListener("mouseout", event => {
    if (event.isTrusted && tracking && (!event.relatedTarget || /^(IFRAME|FRAME)$/.test(event.relatedTarget.tagName || ""))) cancel();
  }, true);
  window.addEventListener("blur", cancel);
  window.addEventListener("pagehide", cancel);
  window.addEventListener("resize", cancel);
  document.addEventListener("visibilitychange", () => { if (document.hidden) cancel(); });
})();
