/* Diagrams for levels 4-6: thrown ball, angles, triangles, circles, waves, chance. Same style and rules as figs.js. */
(function (root) {
  "use strict";
  var MQ = root.MQ, F = MQ.figs, k = MQ.figKit, T = k.T, R = k.R, L = k.L, C = k.C, wrap = k.wrap, Y = k.Y, B = k.B, G = k.G, W = k.W, P = k.P, DIM = k.DIM, rad = Math.PI / 180;
  function path(pts, col, w, fill) { return '<path d="M' + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("L") + (fill ? "z" : "") + '" fill="' + (fill || "none") + '" stroke="' + (col || "none") + '" stroke-width="' + (w || 5) + '" stroke-linejoin="round"/>'; }
  function arc(x, y, r, a, b, col, w) { var pts = [], i; for (i = 0; i <= 40; i++) { var t = (a + (b - a) * i / 40) * rad; pts.push([x + r * Math.cos(t), y - r * Math.sin(t)]); } return path(pts, col, w || 5); }
  function r1(v) { return Math.round(v * 10) / 10; }

  // thrown ball: { v: speed, t: time now } height = v·t - 5t²
  F.ball = function (c) {
    var X = function (t) { return 60 + t * 110; }, H = function (h) { return 280 - h * 5; }, pts = [], t, s = L(40, 280, 780, 280, W, 4), h = Math.max(0, c.v * c.t - 5 * c.t * c.t);
    for (t = 0; t <= c.v / 5 + 0.001; t += c.v / 100) pts.push([X(t), H(c.v * t - 5 * t * t)]); s += path(pts, DIM, 4);
    for (t = 0; t <= 6; t++) s += L(X(t), 274, X(t), 288, W, 3) + T(X(t), 316, t + " s", W, 22);
    return wrap(334, s + L(X(c.t), 280, X(c.t), H(h), Y, 3, 'stroke-dasharray="5 8"') + C(X(c.t), H(h) - 12, 13, Y) + T(780, 40, "height " + r1(h) + " m", G, 26, "end"), "A thrown ball. After " + c.t + " seconds it is " + r1(h) + " metres high.");
  };
  // one angle: { a: 60, hide }
  F.angle = function (c) {
    var a = c.a * rad, ox = c.a > 90 ? 400 : 300, s = L(ox, 240, ox + 260, 240, W, 7) + L(ox, 240, ox + 260 * Math.cos(a), 240 - 210 * Math.sin(a), W, 7);
    s += c.a === 90 ? path([[ox + 40, 240], [ox + 40, 200], [ox, 200]], Y, 5) : arc(ox, 240, 60, 0, c.a, Y, 6);
    return wrap(280, s + T(ox + (c.a < 45 ? 130 : 96) * Math.cos(a / 2), 250 - (c.a < 45 ? 130 : 96) * Math.sin(a / 2), c.hide ? "?" : c.a + "°", Y, 32), "An angle" + (c.hide ? "." : " of " + c.a + " degrees."));
  };
  // triangle from two angles at the bottom: { a, b, labels:[A,B,C] }
  F.tri = function (c) {
    var ta = Math.tan(c.a * rad), tb = Math.tan(c.b * rad), w = 480, h = w / (1 / ta + 1 / tb); if (h > 220) { w *= 220 / h; h = 220; }
    var x0 = 400 - w / 2, tx = x0 + h / ta, y = 280, l = c.labels || [c.a + "°", c.b + "°", 180 - c.a - c.b + "°"];
    return wrap(330, path([[x0, y], [x0 + w, y], [tx, y - h]], W, 6, "#1e2542") + T(x0 - 14, y + 34, l[0], Y, 30) + T(x0 + w + 14, y + 34, l[1], B, 30) + T(tx, y - h - 14, l[2], G, 30), "A triangle. Its angles: " + l.join(", ") + ".");
  };
  // right triangle: { w, h, lw, lh, lc, ang } labels on the sides
  F.rtri = function (c) {
    var u = Math.min(440 / c.w, 210 / c.h), w = c.w * u, h = c.h * u, x = 400 - w / 2, y = 262, a = Math.atan2(h, w) / rad, s = path([[x, y], [x + w, y], [x + w, y - h]], W, 6, "#1e2542") + path([[x + w - 24, y], [x + w - 24, y - 24], [x + w, y - 24]], DIM, 4);
    s += T(x + w / 2, y + 38, c.lw, B, 28) + T(x + w + 16, y - h / 2 + 8, c.lh, Y, 28, "start") + T(x + w / 2 - 18, y - h / 2 - 14, c.lc, G, 28, "end"); if (c.ang) s += arc(x, y, 58, 0, a, P, 6) + T(x + 70, y - 10, c.ang, P, 24, "start");
    return wrap(318, s, "A right triangle. Bottom: " + c.lw + ". Side going up: " + c.lh + ". Longest side: " + c.lc + "." + (c.ang ? " Angle: " + c.ang + "." : ""));
  };
  // circle with its edge rolled out: { d, p } p = part rolled out, 0..1
  F.roll = function (c) {
    var u = 170 / Math.PI * 1.3, r = u / 2, x0 = 60, len = Math.PI * u * c.p, y = 200, s = "", i, cx = x0 + r + len;
    for (i = 0; i < 4; i++) { var wd = Math.min(u, Math.PI * u - i * u); if (wd > 0 && c.p * Math.PI > i) s += R(x0 + r + i * u, y + 14, Math.min(wd, len - i * u), 24, i < 3 ? "#1d3a66" : "#3d3510", i < 3 ? B : Y, 3) + (len >= (i + 1) * u || (i === 3 && c.p > 0.995) ? T(x0 + r + i * u + wd / 2, y + 66, i < 3 ? "1 d" : "0.14", i < 3 ? B : Y, 22) : ""); }
    s += L(30, y, 770, y, DIM, 3) + L(x0 + r, y, cx, y, G, 9) + C(cx, y - r, r, "#1e2542", W, 6); var a = -90 - c.p * 360; s += L(cx, y - r, cx + r * Math.cos(a * rad), y - r - r * Math.sin(a * rad), Y, 5);
    return wrap(290, s + T(770, 50, "d = " + c.d + ", around = " + r1(c.d * Math.PI), W, 26, "end"), "A circle rolls. Its edge is 3 diameters and a bit long. Diameter " + c.d + ", around " + r1(c.d * Math.PI) + ".");
  };
  // Pythagoras squares: { a, b }
  F.pyth = function (c) {
    var a = c.a, b = c.b, u = Math.min(420 / (2 * a + b), 700 / (a + 2 * b)), x = 400 - (a + 2 * b) * u / 2 + b * u, y = 24 + (a + b) * u, q = Math.sqrt(a * a + b * b), s = "";
    s += path([[x, y], [x + a * u, y], [x + a * u, y + a * u], [x, y + a * u]], B, 4, "#1d3a66") + path([[x, y], [x - b * u, y], [x - b * u, y - b * u], [x, y - b * u]], Y, 4, "#3d3510") + path([[x + a * u, y], [x, y - b * u], [x + b * u, y - (a + b) * u], [x + (a + b) * u, y - a * u]], G, 4, "#14361f") + path([[x, y], [x + a * u, y], [x, y - b * u]], W, 6, "#1e2542");
    s += T(x + a * u / 2, y + a * u / 2 + 11, a * a, B, 32) + T(x - b * u / 2, y - b * u / 2 + 11, b * b, Y, 32) + T(x + (a + b) * u / 2, y - (a + b) * u / 2 + 11, a * a + b * b, G, 34);
    return wrap((2 * a + b) * u + 48, s, "Squares on a right triangle. Small squares: " + a * a + " and " + b * b + ". Big square: " + (a * a + b * b) + ". Its side is " + r1(q) + ".");
  };
  // proof of Pythagoras: the same big square twice, with four equal triangles
  F.proof = function (c) {
    var a = c.a, b = c.b, u = 250 / (a + b), m = (a + b) * u, s = "", y = 24; a *= u; b *= u;
    function tr(p) { s += path(p, W, 3, "#2a3358"); }
    var x = 90; s += path([[x + a, y], [x + m, y + a], [x + b, y + m], [x, y + b]], G, 4, "#14361f"); tr([[x, y], [x + a, y], [x, y + b]]); tr([[x + a, y], [x + m, y], [x + m, y + a]]); tr([[x + m, y + a], [x + m, y + m], [x + b, y + m]]); tr([[x, y + b], [x, y + m], [x + b, y + m]]);
    s += T(x + m / 2, y + m / 2 + 12, "c²", G, 36) + T(400, y + m / 2 + 12, "=", W, 40);
    x = 460; s += path([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], B, 4, "#1d3a66") + path([[x + a, y + a], [x + m, y + a], [x + m, y + m], [x + a, y + m]], Y, 4, "#3d3510"); tr([[x + a, y], [x + m, y], [x + m, y + a]]); tr([[x + a, y], [x + a, y + a], [x + m, y + a]]); tr([[x, y + a], [x + a, y + a], [x, y + m]]); tr([[x + a, y + a], [x + a, y + m], [x, y + m]]);
    s += T(x + a / 2, y + a / 2 + 12, "a²", B, 36) + T(x + a + b / 2, y + a + b / 2 + 12, "b²", Y, 32);
    return wrap(300, s, "The same big square twice, each with four equal triangles. Left the rest is c squared. Right the rest is a squared and b squared.");
  };
  // stick and tree with shadows: { h, s, S, H }
  F.shadow = function (c) {
    var u = Math.min(560 / (c.s + c.S), 220 / (c.S * c.h / c.s)), hh = c.h * u, HH = c.S * c.h / c.s * u, x1 = 60, x2 = 180 + c.s * u, y = 270, s = L(20, y, 780, y, DIM, 4);
    [[x1, hh, c.s * u, c.h, c.s, Y], [x2, HH, c.S * u, c.H, c.S, G]].forEach(function (q) { s += L(q[0], y, q[0], y - q[1], q[5], 9) + L(q[0], y, q[0] + q[2], y, B, 9) + L(q[0], y - q[1], q[0] + q[2], y, DIM, 3, 'stroke-dasharray="6 8"') + T(q[0] + 14, y - q[1] / 2 + 6, q[3], q[5], 26, "start") + T(q[0] + q[2] / 2, y + 36, q[4], B, 26); });
    return wrap(326, s, "Two things and their shadows. Small: height " + c.h + ", shadow " + c.s + ". Big: height " + c.H + ", shadow " + c.S + ".");
  };
  // box of cubes: { l, w, h }
  F.box = function (c) {
    var u = Math.min(46, 560 / (c.l + c.w * 0.6), 230 / (c.h + c.w * 0.45)), dx = u * 0.6, dy = u * 0.45, x = 400 - (c.l * u + c.w * dx) / 2, y = 40 + c.h * u + c.w * dy, s = "", i, j; function q(p, f, e) { s += path(p, e, 2.5, f); }
    for (i = 0; i < c.l; i++) for (j = 0; j < c.h; j++) q([[x + i * u, y - j * u], [x + i * u + u, y - j * u], [x + i * u + u, y - j * u - u], [x + i * u, y - j * u - u]], "#1d3a66", B);
    for (i = 0; i < c.l; i++) for (j = 0; j < c.w; j++) { var a = x + i * u + j * dx, b = y - c.h * u - j * dy; q([[a, b], [a + u, b], [a + u + dx, b - dy], [a + dx, b - dy]], "#14361f", G); }
    for (i = 0; i < c.w; i++) for (j = 0; j < c.h; j++) { a = x + c.l * u + i * dx; b = y - j * u - i * dy; q([[a, b], [a + dx, b - dy], [a + dx, b - dy - u], [a, b - u]], "#3d3510", Y); }
    return wrap(y + 56, s + T(400, y + 38, c.l + " × " + c.w + " × " + c.h + " = " + c.l * c.w * c.h, W, 28), "A box of cubes: " + c.l + " long, " + c.w + " deep, " + c.h + " high. " + c.l * c.w * c.h + " cubes.");
  };
  // unit circle with the sine wave beside it: { a: degrees, cos: true }
  F.unit = function (c) {
    var a = c.a * rad, r = 120, ox = 160, oy = 160, px = ox + r * Math.cos(a), py = oy - r * Math.sin(a), X = function (d) { return 340 + d * 430 / 360; }, pts = [], i, s = C(ox, oy, r, "none", DIM, 4) + L(20, oy, 780, oy, DIM, 2) + L(ox, 20, ox, 300, DIM, 2);
    for (i = 0; i <= c.a; i += 3) pts.push([X(i), oy - r * Math.sin(i * rad)]); pts.push([X(c.a), py]); if (pts.length > 1) s += path(pts, Y, 6);
    if (c.cos) { pts = []; for (i = 0; i <= 360; i += 5) pts.push([X(i), oy - r * Math.cos(i * rad)]); s += path(pts, B, 3); }
    s += L(ox, oy, px, py, W, 5) + L(px, oy, px, py, Y, 6) + L(ox, oy, px, oy, B, 6) + L(px, py, X(c.a), py, Y, 2, 'stroke-dasharray="5 7"') + C(px, py, 10, Y); if (c.a > 8) s += arc(ox, oy, 34, 0, c.a, P, 5);
    [0, 90, 180, 270, 360].forEach(function (d) { s += L(X(d), oy - 6, X(d), oy + 6, W, 3) + T(X(d), 318, d + "°", W, 20); });
    return wrap(334, s, "Unit circle at " + c.a + " degrees. Height, the sine: " + Math.sin(a).toFixed(2) + ". Left-right, the cosine: " + Math.cos(a).toFixed(2) + ". The height draws a wave.");
  };
  // waves: { list:[[height, howMany],...], sum:true, square:true }
  F.wave = function (c) {
    var s = L(30, 150, 770, 150, DIM, 3), cols = [B, Y, P, W], m = 0, y = [], i, pts; c.list.forEach(function (q) { m += Math.abs(q[0]); }); m = Math.max(m, c.max || 1); function f(q, i) { return q[0] * Math.sin(q[1] * i / 370 * Math.PI); }
    if (c.square) s += path([[30, 150 - 60], [400, 90], [400, 210], [770, 210]], DIM, 4);
    var scale = c.square ? 60 / 0.785 : 115 / m;
    c.list.forEach(function (q, n) { if (!q[0]) return; pts = []; for (i = 0; i <= 740; i += 4) pts.push([30 + i, 150 - scale * f(q, i)]); s += path(pts, cols[n % 4], c.sum ? 2.5 : 6); });
    if (c.sum) { pts = []; for (i = 0; i <= 740; i += 4) pts.push([30 + i, 150 - scale * c.list.reduce(function (p, q) { return p + f(q, i); }, 0)]); s += path(pts, G, 7); }
    return wrap(300, s, (c.sum ? "Waves and their sum: " : "Waves: ") + c.list.map(function (q) { return "height " + r1(q[0]) + " with " + q[1] + " full waves"; }).join(", ") + ".");
  };
  // probability tree with two steps: { p:["1/2","1/2"], q:[["1/2","1/2"],["1/2","1/2"]], a:["heads","tails"], b:["heads","tails"], end:["1/4",...] }
  F.ptree = function (c) {
    var s = C(60, 170, 9, W), says = []; [0, 1].forEach(function (i) { var y = 92 + i * 156, col = i ? Y : B; s += L(68, 170, 270, y, col, 5) + T(160, i ? y - 6 + 22 : y + 14, c.p[i], col, 26) + T(330, y + 9, c.a[i], col, 28);
      [0, 1].forEach(function (j) { var z = y - 38 + j * 76; s += L(395, y, 540, z, DIM, 4) + T(470, j ? z + 8 : z - 2, c.q[i][j], W, 24) + T(550, z + 9, c.b[j], W, 26, "start") + T(780, z + 9, c.end[i * 2 + j], G, 28, "end"); says.push(c.a[i] + " then " + c.b[j] + ": " + c.end[i * 2 + j]); }); });
    return wrap(340, s, "Tree. " + says.join(". ") + ".");
  };
  // bell curve: { mu, sd, from, to, label }
  F.bell = function (c) {
    var X = function (v) { return 400 + (v - c.mu) / c.sd * 95; }, H = function (z) { return 230 - 180 * Math.exp(-z * z / 2); }, pts = [], z, s = "", f = [], a = c.from === undefined ? 0 : (c.from - c.mu) / c.sd, b = c.to === undefined ? 0 : (c.to - c.mu) / c.sd;
    a = Math.max(-3.8, a); b = Math.min(3.8, b); if (b > a) { f.push([400 + a * 95, 230]); for (z = a; z <= b + 1e-9; z += (b - a) / 40) f.push([400 + z * 95, H(z)]); f.push([400 + b * 95, 230]); s += path(f, "none", 1, "#1f7a43"); }
    for (z = -3.8; z <= 3.81; z += 0.1) pts.push([400 + z * 95, H(z)]); s += path(pts, W, 6) + L(30, 230, 770, 230, W, 4); for (z = -3; z <= 3; z++) { var v = r1(c.mu + z * c.sd); s += L(X(v), 224, X(v), 238, W, 3) + T(400 + z * 95, 266, k.neg(v), z ? W : Y, 24); } if (c.label) s += T(400, 190, c.label, W, 32);
    return wrap(286, s, "Bell curve. Middle " + c.mu + ", spread " + c.sd + "." + (b > a ? " Coloured from " + c.from + " to " + c.to + "." : ""));
  };
  // crowd of 200 squares: { hit, miss, fa } real+alarm, real without alarm, false alarm
  F.crowd = function (c) {
    var s = "", i; for (i = 0; i < 200; i++) { var t = i < c.hit ? 0 : i < c.hit + c.miss ? 1 : i < c.hit + c.miss + c.fa ? 2 : 3; s += R(26 + (i % 25) * 30, 20 + Math.floor(i / 25) * 26, 24, 20, [G, "#1e2542", B, "#1e2542"][t], [G, G, B, DIM][t], t === 1 ? 4 : 2); }
    return wrap(276, s + T(26, 258, c.hit + " real alarms", G, 26, "start") + T(420, 258, c.fa + " false alarms", B, 26, "start"), "200 events. " + (c.hit + c.miss) + " are real attacks, " + c.hit + " of them ring. " + c.fa + " harmless events ring too.");
  };
})(typeof window !== "undefined" ? window : globalThis);
