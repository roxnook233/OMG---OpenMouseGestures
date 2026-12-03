// Shared comparison for normalized custom strokes, used by settings and recognition.
(() => {
  const directionNames = {
    ko: ["오른쪽", "오른쪽 아래", "아래", "왼쪽 아래", "왼쪽", "왼쪽 위", "위", "오른쪽 위"],
    en: ["Right", "Down-right", "Down", "Down-left", "Left", "Up-left", "Up", "Up-right"],
    hi: ["दायाँ", "दायाँ-नीचे", "नीचे", "बायाँ-नीचे", "बायाँ", "बायाँ-ऊपर", "ऊपर", "दायाँ-ऊपर"],
    es: ["Derecha", "Abajo-derecha", "Abajo", "Abajo-izquierda", "Izquierda", "Arriba-izquierda", "Arriba", "Arriba-derecha"],
    ar: ["يمين", "أسفل اليمين", "أسفل", "أسفل اليسار", "يسار", "أعلى اليسار", "أعلى", "أعلى اليمين"],
    fr: ["Droite", "Bas-droite", "Bas", "Bas-gauche", "Gauche", "Haut-gauche", "Haut", "Haut-droite"],
    ja: ["右", "右下", "下", "左下", "左", "左上", "上", "右上"],
    zh: ["右", "右下", "下", "左下", "左", "左上", "上", "右上"]
  };
  const headings = new WeakMap();
  const distance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
  const resolve = locale => globalThis.OMG?.resolveLanguage?.(locale) || "ko";

  function segments(points) {
    if (headings.has(points)) return headings.get(points);
    const steps = [];
    function splitAtTurns(from, to) {
      const start = points[from], end = points[to];
      const dx = end.x - start.x, dy = end.y - start.y;
      const length = Math.hypot(dx, dy);
      let split = -1, farthest = 0.08;
      for (let i = from + 1; i < to; i++) {
        const x = points[i].x - start.x, y = points[i].y - start.y;
        const projection = length ? Math.max(0, Math.min(1, (dx * x + dy * y) / (length * length))) : 0;
        const deviation = Math.hypot(x - dx * projection, y - dy * projection);
        if (deviation > farthest) { farthest = deviation; split = i; }
      }
      if (split >= 0) { splitAtTurns(from, split); splitAtTurns(split, to); }
      else if (length >= 0.08) {
        const step = (Math.round(Math.atan2(dy, dx) * 4 / Math.PI) + 8) % 8;
        if (steps.at(-1) !== step) steps.push(step);
      }
    }
    splitAtTurns(0, points.length - 1);
    headings.set(points, steps);
    return steps;
  }

  function sameDirections(a, b) {
    const first = segments(a), second = segments(b);
    return first.length > 0 && first.length === second.length && first.every((step, i) => step === second[i]);
  }
  function templateDistance(a, b) {
    if (distance(a[0], b[0]) > 0.24 || distance(a.at(-1), b.at(-1)) > 0.24) return Infinity;
    return a.reduce((sum, point, index) => sum + distance(point, b[index]), 0) / a.length;
  }

  globalThis.OMGStrokes = Object.freeze({
    describeStroke: (points, locale) => segments(points).map(step => (directionNames[resolve(locale)] || directionNames.ko)[step]).join(" → "),
    sameDirections, templateDistance,
    overlap: (a, b) => sameDirections(a, b) || templateDistance(a, b) <= 0.13
  });
})();
