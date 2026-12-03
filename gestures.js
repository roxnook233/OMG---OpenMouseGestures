(() => {
  const vectors = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] };
  const names = {
    ko: { L: "왼쪽", R: "오른쪽", U: "위", D: "아래" },
    en: { L: "Left", R: "Right", U: "Up", D: "Down" },
    hi: { L: "बायाँ", R: "दायाँ", U: "ऊपर", D: "नीचे" },
    es: { L: "Izquierda", R: "Derecha", U: "Arriba", D: "Abajo" },
    ar: { L: "يسار", R: "يمين", U: "أعلى", D: "أسفل" },
    fr: { L: "Gauche", R: "Droite", U: "Haut", D: "Bas" },
    ja: { L: "左", R: "右", U: "上", D: "下" },
    zh: { L: "左", R: "右", U: "上", D: "下" }
  };
  const phrases = {
    ko: { CIRCLE: "시계 방향 원 그리기", CIRCLE_CCW: "반시계 방향 원 그리기", N_UP: "위 → 대각선 아래 → 위", N_DOWN: "아래 → 대각선 위 → 아래" },
    en: { CIRCLE: "Draw a clockwise circle", CIRCLE_CCW: "Draw a counterclockwise circle", N_UP: "Up → diagonal down → up", N_DOWN: "Down → diagonal up → down" },
    hi: { CIRCLE: "घड़ी की दिशा में वृत्त बनाएँ", CIRCLE_CCW: "घड़ी की विपरीत दिशा में वृत्त बनाएँ", N_UP: "ऊपर → तिरछा नीचे → ऊपर", N_DOWN: "नीचे → तिरछा ऊपर → नीचे" },
    es: { CIRCLE: "Dibujar un círculo en sentido horario", CIRCLE_CCW: "Dibujar un círculo en sentido antihorario", N_UP: "Arriba → diagonal abajo → arriba", N_DOWN: "Abajo → diagonal arriba → abajo" },
    ar: { CIRCLE: "ارسم دائرة باتجاه عقارب الساعة", CIRCLE_CCW: "ارسم دائرة عكس اتجاه عقارب الساعة", N_UP: "أعلى ← قطري إلى أسفل ← أعلى", N_DOWN: "أسفل ← قطري إلى أعلى ← أسفل" },
    fr: { CIRCLE: "Tracer un cercle dans le sens horaire", CIRCLE_CCW: "Tracer un cercle dans le sens antihoraire", N_UP: "Haut → diagonale vers le bas → haut", N_DOWN: "Bas → diagonale vers le haut → bas" },
    ja: { CIRCLE: "時計回りの円を描く", CIRCLE_CCW: "反時計回りの円を描く", N_UP: "上 → 斜め下 → 上", N_DOWN: "下 → 斜め上 → 下" },
    zh: { CIRCLE: "画顺时针圆", CIRCLE_CCW: "画逆时针圆", N_UP: "上 → 斜向下 → 上", N_DOWN: "下 → 斜向上 → 下" }
  };
  const svgNS = "http://www.w3.org/2000/svg";
  const distance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
  const { CUSTOM_POINT_COUNT } = OMG;
  const { describeStroke, overlap } = OMGStrokes;

  function isCircle(points, threshold) {
    if (points.length < 8) return false;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const { x, y } of points) {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
    const width = maxX - minX, height = maxY - minY;
    const diameter = Math.max(width, height);
    if (Math.min(width, height) < Math.max(22, threshold, diameter * 0.50) ||
        distance(points[0], points.at(-1)) > diameter * 0.29) return false;

    // Measure the turn around the center in ellipse-normalized coordinates.
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    let previousAngle, turn = 0, totalTurn = 0, area = 0;
    for (let index = 0; index < points.length; index++) {
      const { x, y } = points[index];
      const next = points[(index + 1) % points.length];
      area += (x - cx) * (next.y - cy) - (next.x - cx) * (y - cy);
      const dx = (x - cx) / (width / 2), dy = (y - cy) / (height / 2);
      if (Math.hypot(dx, dy) < 0.48) return false;
      const angle = Math.atan2(dy, dx);
      if (previousAngle !== undefined) {
        let delta = angle - previousAngle;
        if (delta > Math.PI) delta -= 2 * Math.PI;
        if (delta < -Math.PI) delta += 2 * Math.PI;
        if (Math.abs(delta) > Math.PI / 2) return false;
        turn += delta;
        totalTurn += Math.abs(delta);
      }
      previousAngle = angle;
    }
    // Angular progress rejects retracing. The area test rejects triangles and boxes.
    const fill = Math.abs(area) / (2 * width * height);
    return (Math.abs(turn) >= Math.PI * 1.65 && Math.abs(turn) <= Math.PI * 2.35 &&
      totalTurn - Math.abs(turn) <= Math.PI * 0.45 && fill >= 0.53 && fill <= 0.93) ? (turn > 0 ? "CIRCLE" : "CIRCLE_CCW") : false;
  }

  function legDirection(points, from, to, threshold) {
    const start = points[from], end = points[to];
    const dx = end.x - start.x, dy = end.y - start.y;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    const major = horizontal ? dx : dy, minor = horizontal ? dy : dx;
    if (Math.abs(major) < threshold || Math.abs(minor) > Math.abs(major) * 0.5) return null;
    if (!followsLine(points, from, to, threshold)) return null;
    if (horizontal) return dx > 0 ? "R" : "L";
    return dy > 0 ? "D" : "U";
  }

  function followsLine(points, from, to, threshold) {
    const start = points[from], end = points[to];
    const dx = end.x - start.x, dy = end.y - start.y, length = Math.hypot(dx, dy);
    if (!length) return false;
    const tolerance = Math.max(4, Math.min(threshold * 0.65, length * 0.2));
    let traveled = 0;
    for (let i = from + 1; i <= to; i++) {
      const p = points[i];
      const deviation = Math.abs(dx * (p.y - start.y) - dy * (p.x - start.x)) / length;
      if (deviation > tolerance) return false;
      traveled += distance(points[i - 1], p);
    }
    return traveled <= length * 1.24;
  }

  function followsRoundedDiagonal(points, from, to, horizontal, vertical) {
    const spanX = (points[to].x - points[from].x) * horizontal;
    const spanY = (points[to].y - points[from].y) * vertical;
    let backX = 0, backY = 0, diagonalTravel = 0;
    for (let i = from + 1; i <= to; i++) {
      const dx = (points[i].x - points[i - 1].x) * horizontal;
      const dy = (points[i].y - points[i - 1].y) * vertical;
      if (dx < 0) backX -= dx;
      if (dy < 0) backY -= dy;
      diagonalTravel += Math.max(0, Math.min(dx, dy));
    }
    // A curve can change slope, but it should progress along both axes without doubling back.
    return backX <= spanX * 0.12 && backY <= spanY * 0.12 &&
      diagonalTravel >= Math.min(spanX, spanY) * 0.55;
  }

  function nOuterDirection(points, from, to, minLeg, threshold) {
    const dx = points[to].x - points[from].x, dy = points[to].y - points[from].y;
    const height = Math.abs(dy);
    if (height < minLeg || Math.abs(dx) > height * 0.96) return null;
    // Longer strokes can drift sideways and still form a clear rising or falling leg.
    if (!followsLine(points, from, to, Math.max(threshold, height * 0.15))) return null;
    return dy < 0 ? "U" : "D";
  }

  function recognizeN(samples, threshold) {
    const last = samples.length - 1;
    if (last < 3) return null;
    const deltaX = samples[last].x - samples[0].x;
    const horizontal = Math.sign(deltaX), across = Math.abs(deltaX);
    const minLeg = threshold * 0.8;
    if (across < minLeg) return null;

    const finalLegs = samples.map((_, i) => nOuterDirection(samples, i, last, minLeg, threshold));
    let best = null, bestTravel = 0;
    for (let i = 1; i < last - 1; i++) {
      const first = nOuterDirection(samples, 0, i, minLeg, threshold);
      if (!first) continue;
      const opposite = first === "U" ? 1 : -1;
      for (let j = i + 1; j < last; j++) {
        if (finalLegs[j] !== first) continue;
        const dx = (samples[j].x - samples[i].x) * horizontal;
        const dy = (samples[j].y - samples[i].y) * opposite;
        if (dy < Math.max(minLeg, dx * 0.35)) continue;
        const firstAcross = (samples[i].x - samples[0].x) * horizontal;
        const lastAcross = (samples[last].x - samples[j].x) * horizontal;
        const diagonal = dx >= Math.max(minLeg, across * 0.23, dy * 0.35);
        const steepReturn = dx >= Math.max(minLeg * 0.45, across * 0.10, dy * 0.14) &&
          firstAcross >= Math.abs(samples[i].y - samples[0].y) * 0.20 &&
          lastAcross >= Math.abs(samples[last].y - samples[j].y) * 0.20;
        if (!diagonal && !steepReturn) continue;
        // A leaning N covers horizontal distance on all three legs. Require that
        // they lean in the same direction when the middle is no longer the widest.
        if (dx < across * 0.6 && (firstAcross < -across * 0.10 || lastAcross < -across * 0.10)) continue;
        if (!followsLine(samples, i, j, threshold) &&
            !followsRoundedDiagonal(samples, i, j, horizontal, opposite)) continue;
        const travel = dx + dy;
        if (travel > bestTravel) {
          bestTravel = travel;
          best = first === "U" ? "N_UP" : "N_DOWN";
        }
      }
    }
    return best;
  }

  function isUpRightRise(points, threshold) {
    const start = points[0], end = points.at(-1), last = points.length - 1;
    if (!end || end.x - start.x < threshold * 2 || start.y - end.y < threshold * 2) return false;
    const minFinish = Math.max(threshold, (end.x - start.x) * 0.15);
    const finishes = points.map((point, index) => {
      const dx = end.x - point.x, dy = point.y - end.y;
      return Math.min(dx, dy) >= minFinish && Math.min(dx, dy) >= Math.max(dx, dy) * 0.55 &&
        followsLine(points, index, last, threshold);
    });
    for (let i = 1; i < last - 1; i++) {
      if (legDirection(points, 0, i, threshold) !== "U") continue;
      for (let j = i + 1; j < last; j++) {
        if (!finishes[j]) continue;
        const dx = points[j].x - points[i].x, dy = points[j].y - points[i].y;
        if (dx >= threshold && Math.abs(dy) <= dx * 0.25 && followsLine(points, i, j, threshold)) return true;
      }
    }
    return false;
  }

  function recognizeCorner(points, threshold) {
    if (points.length < 3) return null;

    // The bend of an L is the point farthest from the start-to-end chord.
    const start = points[0], end = points.at(-1);
    const dx = end.x - start.x, dy = end.y - start.y;
    if (Math.abs(dx) < threshold * 0.5 || Math.abs(dy) < threshold * 0.5) return null;
    let corner = 0, farthest = 0;
    for (let i = 1; i < points.length - 1; i++) {
      const deviation = Math.abs(dx * (points[i].y - start.y) - dy * (points[i].x - start.x));
      if (deviation > farthest) {
        corner = i;
        farthest = deviation;
      }
    }
    if (!corner) return null;
    const first = legDirection(points, 0, corner, threshold);
    const second = legDirection(points, corner, points.length - 1, threshold);
    if (!first || !second) return null;
    const [ax, ay] = vectors[first], [bx, by] = vectors[second];
    return ax * bx + ay * by === 0 ? `${first}-${second}` : null;
  }

  function resampleStroke(points) {
    if (points.length < 2) return [];
    const lengths = [0];
    for (let i = 1; i < points.length; i++) {
      lengths.push(lengths[i - 1] + distance(points[i - 1], points[i]));
    }
    const total = lengths.at(-1);
    if (!total) return [];
    const samples = [points[0]];
    let segment = 1;
    // Equal spacing gives the same weight to a movement regardless of mouse speed.
    for (let i = 1; i < CUSTOM_POINT_COUNT - 1; i++) {
      const length = total * i / (CUSTOM_POINT_COUNT - 1);
      while (lengths[segment] < length) segment++;
      const fraction = (length - lengths[segment - 1]) / (lengths[segment] - lengths[segment - 1]);
      const start = points[segment - 1], end = points[segment];
      samples.push({ x: start.x + (end.x - start.x) * fraction, y: start.y + (end.y - start.y) * fraction });
    }
    samples.push(points.at(-1));
    return samples;
  }

  function heading(start, end, maxSlope) {
    const dx = end.x - start.x, dy = end.y - start.y;
    if (dx && Math.abs(dy) <= Math.abs(dx) * maxSlope) return dx > 0 ? "R" : "L";
    if (dy && Math.abs(dx) <= Math.abs(dy) * maxSlope) return dy > 0 ? "D" : "U";
    return null;
  }

  function verifyCorner(samples, threshold, fittedCorner) {
    if (!samples.length) return null;
    const start = samples[0], end = samples.at(-1);
    const dx = end.x - start.x, dy = end.y - start.y;
    if (!fittedCorner && Math.min(Math.abs(dx), Math.abs(dy)) < threshold) return null;

    // The ends establish which axis comes first. The middle can curve between them.
    const [first, second] = fittedCorner ? fittedCorner.split("-") : [
      heading(start, samples[5], 0.5), heading(samples.at(-6), end, 0.5)
    ];
    const horizontal = dx > 0 ? "R" : "L";
    const vertical = dy > 0 ? "D" : "U";
    if (!((first === horizontal && second === vertical) ||
          (first === vertical && second === horizontal))) return null;

    let total = 0, secondTravel = 0, against = 0;
    const segments = [];
    for (let i = 1; i < samples.length; i++) {
      const a = samples[i - 1], b = samples[i];
      const direction = heading(a, b, 0.42);
      const length = distance(a, b);
      total += length;
      if (direction === second) secondTravel += length;
      else if (direction && direction !== first) against += length;
      segments.push({ direction, length });
    }

    // A valid split keeps most of the stroke on the two axes in the right order.
    // A quarter arc has too much diagonal travel. A hook has too much reverse travel.
    const allSecondTravel = secondTravel;
    // A fitted corner already checked leg length. Allow for intervals crossing the bend.
    const minTravel = fittedCorner ? threshold * 0.7 : threshold;
    let firstTravel = 0, best = 0;
    for (const { direction, length } of segments) {
      if (direction === first) firstTravel += length;
      if (direction === second) secondTravel -= length;
      if (firstTravel >= minTravel && secondTravel >= minTravel) {
        best = Math.max(best, firstTravel + secondTravel);
      }
    }
    const wrongOrder = firstTravel + allSecondTravel - best;
    if (best < total * 0.68 || against + wrongOrder > total * 0.10) return null;
    return `${first}-${second}`;
  }

  function template(points, minSize, samples = resampleStroke(points)) {
    if (!samples.length) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const { x, y } of points) {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
    const size = Math.max(maxX - minX, maxY - minY);
    if (size < minSize) return null;
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    return samples.map(({ x, y }) => ({ x: (x - cx) / size, y: (y - cy) / size }));
  }

  function recognizeCustom(samples, customGestures) {
    // Registration and execution must use the same equivalence rule.
    // A matching direction sequence OR a sufficiently similar template qualifies.
    // Never choose arbitrarily when a stroke matches more than one saved gesture.
    let match = null;
    for (const gesture of customGestures) {
      if (!gesture.points || !overlap(samples, gesture.points)) continue;
      if (match !== null) return false;
      match = gesture.id;
    }
    return match;
  }

  function recognizeBuiltIn(points, threshold) {
    if (points.length < 2) return null;
    const circle = isCircle(points, threshold);
    if (circle) return circle;
    const fittedCorner = recognizeCorner(points, threshold);
    const samples = resampleStroke(points);
    const corner = verifyCorner(samples, threshold, fittedCorner);
    if (fittedCorner && corner) return corner === "U-R" && isUpRightRise(samples, threshold) ? "N_UP" : corner;
    const straight = legDirection(points, 0, points.length - 1, threshold);
    if (straight === "L" || straight === "R") return straight;
    return recognizeN(samples, threshold) || (isUpRightRise(samples, threshold) ? "N_UP" : corner || straight);
  }

  function recognize(points, threshold, customGestures = []) {
    const builtIn = recognizeBuiltIn(points, threshold);
    if (!customGestures.length || points.length < 2) return builtIn;
    const normalized = template(points, threshold);
    const custom = normalized && recognizeCustom(normalized, customGestures);
    // Never execute either action if two recognizers disagree.
    return custom === false || (builtIn && custom) ? null : custom || builtIn;
  }

  function describe(gesture, locale) {
    const lang = globalThis.OMG?.resolveLanguage?.(locale) || "ko";
    if (phrases[lang]?.[gesture]) return phrases[lang][gesture];
    return gesture.split("-").map(dir => (names[lang] || names.ko)[dir]).join(" → ");
  }

  function icon(gesture, points) {
    const svg = document.createElementNS(svgNS, "svg");
    const path = document.createElementNS(svgNS, "path");
    svg.setAttribute("class", "gesture-icon");
    svg.setAttribute("viewBox", "0 0 48 48");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "3");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    if (points) {
      const coordinates = points.map(({ x, y }) => `${24 + 34 * x},${24 + 34 * y}`);
      const last = points.at(-1), previous = points.at(-3);
      const angle = Math.atan2(last.y - previous.y, last.x - previous.x);
      const x = 24 + 34 * last.x, y = 24 + 34 * last.y;
      const wing = offset => `${x - 7 * Math.cos(angle + offset)},${y - 7 * Math.sin(angle + offset)}`;
      path.setAttribute("d", `M ${coordinates.join(" L ")} M ${wing(0.56)} L ${x},${y} L ${wing(-0.56)}`);
    } else if (gesture === "CIRCLE" || gesture === "CIRCLE_CCW") {
      path.setAttribute("d", "M 37 16 A 15 15 0 1 0 38 30 M 38 8 L 37 16 L 29 15");
      if (gesture === "CIRCLE") path.setAttribute("transform", "translate(48 0) scale(-1 1)");
    } else if (gesture === "N_UP" || gesture === "N_DOWN") {
      const [start, end] = gesture === "N_UP" ? [35, 13] : [13, 35];
      path.setAttribute("d", `M 12 ${start} V ${end} L 36 ${start} V ${end} M 30 ${end + (start - end) / 3} L 36 ${end} L 42 ${end + (start - end) / 3}`);
    } else if (Object.hasOwn(vectors, gesture)) {
      const [dx, dy] = vectors[gesture];
      const x = 24 + dx * 13, y = 24 + dy * 13;
      const baseX = x - dx * 8, baseY = y - dy * 8;
      path.setAttribute("d", `M ${24 - dx * 13} ${24 - dy * 13} L ${x} ${y} M ${baseX - dy * 7} ${baseY + dx * 7} L ${x} ${y} L ${baseX + dy * 7} ${baseY - dx * 7}`);
    } else {
      const [first, second] = gesture.split("-");
      const [ax, ay] = vectors[first], [bx, by] = vectors[second];
      const x = 24 + (ax + bx) * 12, y = 24 + (ay + by) * 12;
      const baseX = x - bx * 7, baseY = y - by * 7;
      path.setAttribute("d", `M ${x - (ax + bx) * 24} ${y - (ay + by) * 24} l ${ax * 24} ${ay * 24} l ${bx * 24} ${by * 24} M ${baseX - by * 6} ${baseY + bx * 6} L ${x} ${y} L ${baseX + by * 6} ${baseY - bx * 6}`);
    }
    svg.appendChild(path);
    return svg;
  }

  globalThis.OMGGestures = Object.freeze({ recognize, recognizeBuiltIn, describe, describeStroke, icon, template });
})();
