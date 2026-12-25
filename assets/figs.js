/* MathQuest diagrams: every picture is drawn from numbers, so it always matches the lesson.
   MQ.fig(name, cfg) -> { svg, alt }. Style: dark navy panel, big text, thick lines, max 4 colours.
   Fixed colours: unknown = yellow, known number = blue, result = green, operation = white. */
(function (root) {
  "use strict";
  var MQ = root.MQ = root.MQ || {};
  var Y = "#facc15", B = "#60a5fa", G = "#4ade80", W = "#f5f7ff", P = "#c084fc", DIM = "#5b6894", NAVY = "#151a30";
  var COL = { y: Y, b: B, g: G, w: W, p: P, d: DIM };
  function x(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function wrap(h, body, alt) {
    return { alt: alt, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 ' + h + '" class="fig" role="img" aria-label="' + x(alt) + '" font-family="system-ui, Segoe UI, Arial, sans-serif">' +
      '<rect width="800" height="' + h + '" rx="24" fill="' + NAVY + '"/>' + body + "</svg>" };
  }
  function T(px, py, s, c, sz, anchor) { return '<text x="' + px + '" y="' + py + '" fill="' + (c || W) + '" font-size="' + (sz || 28) + '" font-weight="700" text-anchor="' + (anchor || "middle") + '">' + x(s) + "</text>"; }
  function R(a, b, w, h, fill, stroke, sw, extra) { return '<rect x="' + a + '" y="' + b + '" width="' + w + '" height="' + h + '" fill="' + (fill || "none") + '" stroke="' + (stroke || "none") + '" stroke-width="' + (sw || 3) + '" ' + (extra || "") + "/>"; }
  function L(a, b, c, d, col, w, extra) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + (col || W) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" ' + (extra || "") + "/>"; }
  function C(a, b, r, fill, stroke, w) { return '<circle cx="' + a + '" cy="' + b + '" r="' + r + '" fill="' + (fill || "none") + '" stroke="' + (stroke || "none") + '" stroke-width="' + (w || 4) + '"/>'; }
  function arrow(a, b, c, d, col) { var t = Math.atan2(d - b, c - a), k = 14; return L(a, b, c, d, col, 5) + '<path d="M' + c + " " + d + "L" + (c - k * Math.cos(t - 0.5)) + " " + (d - k * Math.sin(t - 0.5)) + "L" + (c - k * Math.cos(t + 0.5)) + " " + (d - k * Math.sin(t + 0.5)) + 'z" fill="' + (col || W) + '"/>'; }
  function neg(s) { return String(s).replace(/-/g, "−"); }
  function frac(px, py, n, d, col) { return T(px, py - 8, n, col, 32) + L(px - 24, py, px + 24, py, col, 4) + T(px, py + 32, d, col, 32); }
  var F = {};

  // place value blocks: { n: 243 }
  F.blocks = function (c) {
    var free = c.n === undefined, h = free ? c.h : Math.floor(c.n / 100), t = free ? c.t : Math.floor(c.n / 10) % 10, o = free ? c.o : c.n % 10, s = "", i, j, k;
    for (i = 0; i < h; i++) { var hx = 30 + (i % 3) * 112, hy = 30 + Math.floor(i / 3) * 112; s += R(hx, hy, 100, 100, "#1d3a66", B, 3); for (j = 1; j < 10; j++) s += L(hx + j * 10, hy, hx + j * 10, hy + 100, B, 1) + L(hx, hy + j * 10, hx + 100, hy + j * 10, B, 1); }
    for (i = 0; i < t; i++) { s += R(390 + i * 22, 30, 14, 140, "#14361f", G, 3); for (k = 1; k < 10; k++) s += L(390 + i * 22, 30 + k * 14, 404 + i * 22, 30 + k * 14, G, 1); }
    for (i = 0; i < o; i++) s += R(630 + (i % 3) * 36, 30 + Math.floor(i / 3) * 36, 24, 24, "#3d3510", Y, 3);
    var H = h > 6 ? 440 : h > 3 || o > 12 ? 330 : 260;
    s += T(200, H - 36, h + " hundreds", B, 28) + T(490, H - 36, t + " tens", G, 28) + T(690, H - 36, o + " ones", Y, 28);
    return wrap(H, s, "Blocks for " + (h * 100 + t * 10 + o) + ": " + h + " hundreds, " + t + " tens, " + o + " ones.");
  };
  // number line: { from, to, step, jumps:[[a,b,"+3"]], dots:[[x,"label",open?]], ray:[x,dir,open], names:{x:"1/2"}, dec }
  F.line = function (c) {
    var y = 170, k = function (v) { return 50 + 700 * (v - c.from) / (c.to - c.from); }, st = c.step || 1, s = "", n = Math.round((c.to - c.from) / st), says = [];
    if (c.ray) { var rx = k(c.ray[0]), ex = c.ray[1] > 0 ? 780 : 20; s += L(rx, y, ex, y, G, 14) + '<path d="M' + ex + " " + y + "l" + (-22 * c.ray[1]) + ' -18v36z" fill="' + G + '"/>'; says.push("Shaded to the " + (c.ray[1] > 0 ? "right" : "left") + " of " + c.ray[0] + (c.ray[2] ? ", open circle" : ", filled circle")); }
    s += L(24, y, 776, y, W, 4);
    for (var i = 0; i <= n; i++) { var v = +(c.from + i * st).toFixed(6), m = c.every && i % c.every; s += L(k(v), y - (m ? 7 : 12), k(v), y + (m ? 7 : 12), W, 3); if (!m) s += T(k(v), y + 46, c.names && c.names[v] !== undefined ? c.names[v] : neg(v), v === 0 ? Y : W, n > 12 && !c.every ? 20 : 25); }
    (c.jumps || []).forEach(function (j) { var a = k(j[0]), b = k(j[1]), mid = (a + b) / 2, h = Math.min(105, 34 + Math.abs(b - a) * 0.28), col = b > a ? G : B;
      s += '<path d="M' + a + " " + (y - 12) + "Q" + mid + " " + (y - 12 - 2 * h * 0.8) + " " + b + " " + (y - 14) + '" fill="none" stroke="' + col + '" stroke-width="5"/><path d="M' + b + " " + (y - 8) + 'l-9 -17h18z" fill="' + col + '"/>' + T(mid, y - 22 - h * 0.8, neg(j[2]), col, 26); says.push("Jump from " + j[0] + " to " + j[1]); });
    (c.dots || []).forEach(function (d) { s += C(k(d[0]), y, 13, d[2] ? NAVY : Y, Y, 5); if (d[1]) s += (c.jumps || []).length ? T(k(d[0]) - 18, y - 24, d[1], Y, 26, "end") : T(k(d[0]), y - 28, d[1], Y, 26); says.push((d[1] || "Dot") + " at " + d[0]); });
    return wrap(236, s, "Number line from " + c.from + " to " + c.to + ". " + says.join(". ") + ".");
  };
  // rectangle cut into parts: { cols:[["20",20],["3",3]], rows:[["4",4]], cells:[["80","12"]], grid:true }
  F.area = function (c) {
    var tw = 0, th = 0, s = "", ox = 130, oy = 80, WW = 560, HH = c.h || (c.rows.length > 1 ? 260 : 150);
    c.cols.forEach(function (q) { tw += q[1]; }); c.rows.forEach(function (q) { th += q[1]; });
    var fills = ["#1d3a66", "#14361f", "#3d3510", "#3b2257"], str = [B, G, Y, P], yy = oy;
    c.rows.forEach(function (rw, i) { var hh = HH * rw[1] / th, xx = ox;
      c.cols.forEach(function (cl, j) { var ww = WW * cl[1] / tw, q = (i * c.cols.length + j) % 4; s += R(xx, yy, ww, hh, fills[q], str[q], 4);
        if (c.grid) { for (var a = 1; a < cl[1]; a++) s += L(xx + ww * a / cl[1], yy, xx + ww * a / cl[1], yy + hh, str[q], 1); for (var b = 1; b < rw[1]; b++) s += L(xx, yy + hh * b / rw[1], xx + ww, yy + hh * b / rw[1], str[q], 1); }
        if (c.cells) { var tx = c.cells[i][j], tz = Math.min(40, Math.max(22, ww / Math.max(2, tx.length) * 1.4)); s += (c.grid ? R(xx + ww / 2 - tx.length * tz * 0.34, yy + hh / 2 - tz * 0.7, tx.length * tz * 0.68, tz * 1.3, NAVY, "none", 0, 'rx="8"') : "") + T(xx + ww / 2, yy + hh / 2 + tz * 0.32, tx, W, tz); }
        if (i === 0) s += T(xx + ww / 2, oy - 22, cl[0], /[a-z]/i.test(cl[0]) ? Y : B, 32); xx += ww; });
      s += T(ox - 40, yy + hh / 2 + 10, rw[0], /[a-z]/i.test(rw[0]) ? Y : B, 32); yy += hh; });
    return wrap(oy + HH + 40, s, "A rectangle. Width: " + c.cols.map(function (q) { return q[0]; }).join(" plus ") + ". Height: " + c.rows.map(function (q) { return q[0]; }).join(" plus ") + "." + (c.cells ? " The parts are " + c.cells.map(function (q) { return q.join(" and "); }).join(" and ") + "." : ""));
  };
  function slice(cx, cy, r, i, d, on) { var a = -Math.PI / 2 + 2 * Math.PI * i / d, b = -Math.PI / 2 + 2 * Math.PI * (i + 1) / d; if (d === 1) return C(cx, cy, r, on ? "#a16207" : "#1e2542", Y, 4);
    return '<path d="M' + cx + " " + cy + "L" + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1) + "A" + r + " " + r + " 0 " + (d === 1 ? 1 : 0) + " 1 " + (cx + r * Math.cos(b)).toFixed(1) + " " + (cy + r * Math.sin(b)).toFixed(1) + 'z" fill="' + (on ? "#a16207" : "#1e2542") + '" stroke="' + Y + '" stroke-width="4"/>'; }
  // pizzas: { list:[[3,4],[1,2]], ops:["+","="] }
  F.pizza = function (c) {
    var n = c.list.length, w = 800 / n, r = Math.min(92, w / 2 - 36), s = "";
    c.list.forEach(function (f, k) { var cx = w * (k + 0.5); for (var i = 0; i < f[1]; i++) s += slice(cx, 118, r, i, f[1], i < f[0]); s += frac(cx, 262, f[0], f[1], W); if (c.ops && c.ops[k]) s += T(w * (k + 1), 130, c.ops[k], W, 48); });
    return wrap(320, s, "Pizzas: " + c.list.map(function (f) { return f[0] + " of " + f[1] + " slices"; }).join(", then ") + ".");
  };
  // question versions: the answer is not written on the picture
  F.pizzaq = function (c) { var s = ""; for (var i = 0; i < c.d; i++) s += slice(400, 130, 104, i, c.d, i < c.n); return wrap(260, s, "A pizza cut into equal slices. " + c.d + " slices in all, " + c.n + " coloured."); };
  F.barq = function (c) { var s = "", w = 700 / c.d; for (var i = 0; i < c.d; i++) s += R(50 + i * w, 40, w, 80, i < c.n ? G : "#1e2542", i < c.n ? NAVY : G, 4); return wrap(160, s, "A bar cut into " + c.d + " equal parts, " + c.n + " coloured."); };
  // fraction bars: { list:[[1,2],[2,4]] }
  F.bars = function (c) {
    var s = "", cols = [["#1d3a66", B], ["#14361f", G], ["#3d3510", Y], ["#3b2257", P]];
    c.list.forEach(function (f, k) { var y = 26 + k * 74, w = 600 / f[1], q = cols[k % 4]; for (var i = 0; i < f[1]; i++) s += R(40 + i * w, y, w, 54, i < f[0] ? q[1] : "#1e2542", i < f[0] ? NAVY : q[1], 3); s += T(715, y + 38, f[0] + "/" + f[1], q[1], 34); });
    return wrap(30 + c.list.length * 74 + 12, s, "Fraction bars of the same length: " + c.list.map(function (f) { return f[0] + " of " + f[1] + " parts"; }).join(", then ") + ".");
  };
  // boxes with arrows: { items:[["📥","in","y"],...], op:"→" , note }
  F.flow = function (c) {
    var n = c.items.length, gap = 56, w = (760 - gap * (n - 1)) / n, s = "";
    c.items.forEach(function (q, i) { var a = 20 + i * (w + gap), col = COL[q[2] || "b"]; s += R(a, 34, w, 150, "#1e2542", col, 5, 'rx="18"') + T(a + w / 2, 104, q[0], W, 46 - Math.max(0, String(q[0]).length - 5) * 2.6) + T(a + w / 2, 156, q[1], col, Math.min(26, w / Math.max(4, q[1].length) * 1.75)); if (i < n - 1) s += c.op ? T(a + w + gap / 2, 122, Array.isArray(c.op) ? c.op[i] : c.op, W, 42) : arrow(a + w + 9, 109, a + w + gap - 9, 109, W); });
    if (c.note) s += T(400, 232, c.note, G, 26);
    return wrap(c.note ? 262 : 218, s, c.items.map(function (q) { return q[0] + " " + q[1]; }).join(", then ") + "." + (c.note ? " " + c.note : ""));
  };
  // balance scale: { l:"x + 3", r:"7", tilt:-1|0|1 }   tilt 1 = right side is heavier
  F.scale = function (c) {
    var t = (c.tilt || 0) * 26, s = L(400, 80, 400, 250, W, 10) + '<path d="M340 262h120l-22 -20h-76z" fill="' + W + '"/>' + L(180, 80 - t, 620, 80 + t, W, 10) + C(400, 80, 12, Y);
    [[180, -t, c.l, Y], [620, t, c.r, B]].forEach(function (q) { var y = 80 + q[1]; s += L(q[0], y, q[0] - 80, y + 100, DIM, 4) + L(q[0], y, q[0] + 80, y + 100, DIM, 4) + '<path d="M' + (q[0] - 120) + " " + (y + 100) + "h240q-20 34 -120 34t-120 -34z" + '" fill="#1e2542" stroke="' + W + '" stroke-width="4"/>' + T(q[0], y + 176, neg(q[2]), /[a-z]/i.test(q[2]) ? Y : B, Math.min(40, 300 / q[2].length)); });
    return wrap(300, s, "A balance scale. Left: " + c.l + ". Right: " + c.r + ". " + (t ? "The " + (t > 0 ? "right" : "left") + " side is heavier." : "Both sides weigh the same."));
  };
  // percent bar: { p:25, whole:80, unit:"€" }
  F.pct = function (c) {
    var u = c.unit || "", s = "", v = function (p) { var q = Math.round(c.whole * p) / 100; return q + u; }, i;
    s += R(50, 80, 700, 70, "#1e2542", W, 4) + R(50, 80, 7 * c.p, 70, G, W, 0);
    for (i = 0; i <= 10; i++) s += L(50 + i * 70, 80, 50 + i * 70, 150, DIM, 2);
    s += R(50, 80, 700, 70, "none", W, 4);
    var px = 50 + 7 * c.p, near0 = c.p < 14, near1 = c.p > 84;
    if (!near0) s += T(50, 62, "0%", W, 26); if (!near1) s += T(750, 62, "100%", W, 26, "end"); s += T(px, 62, c.p + "%", G, 32);
    if (!near0) s += T(50, 194, "0" + u, W, 26); if (!near1) s += T(750, 194, v(100), B, 30, "end"); s += T(px, 196, v(c.p), G, 32);
    return wrap(220, s, "A bar for 100 percent = " + c.whole + u + ". " + c.p + " percent is coloured. That is " + v(c.p) + ".");
  };
  // coordinate plane: { lines:[[m,b,"label"]], pts:[[x,y,"A"]], tri:[x1,y1,x2,y2], n:6, h }
  F.plane = function (c) {
    var n = c.n || 6, H = 520, u = 230 / n, X = function (a) { return 400 + a * u; }, Yy = function (b) { return 260 - b * u; }, s = "", i, cols = [G, P, B], says = [];
    for (i = -n; i <= n; i++) s += L(X(i), 30, X(i), 490, "#2b3560", 1.5) + L(170, Yy(i), 630, Yy(i), "#2b3560", 1.5);
    s += L(160, 260, 640, 260, W, 3) + L(400, 20, 400, 500, W, 3) + T(664, 268, "x", W, 28) + T(424, 36, "y", W, 28);
    for (i = -n; i <= n; i++) if (i && (n <= 6 || i % 2 === 0)) s += T(X(i), 284, neg(i), "#b6bfdc", 18) + T(388, Yy(i) + 6, neg(i), "#b6bfdc", 18, "end");
    (c.lines || []).forEach(function (q, k) { var pts = [], a, m = q[0], b = q[1]; [-n, n].forEach(function (xv) { a = m * xv + b; if (Math.abs(a) <= n) pts.push([xv, a]); }); if (m) [-n, n].forEach(function (yv) { a = (yv - b) / m; if (Math.abs(a) < n) pts.push([a, yv]); });
      if (pts.length > 1) s += L(X(pts[0][0]), Yy(pts[0][1]), X(pts[1][0]), Yy(pts[1][1]), cols[k % 3], 6); if (q[2]) s += T(20, 60 + k * 40, neg(q[2]), cols[k % 3], 26, "start"); says.push("A line" + (q[2] ? ": " + q[2] : "") + " with slope " + m + ", crossing the y axis at " + b); });
    (c.curves || []).forEach(function (q, k) { var a = MQ.parse(q[0]), d = "", pen = false, xv, yv; for (i = -n * 20; i <= n * 20; i++) { xv = i / 20; yv = MQ.calc(a, { x: xv }); if (Math.abs(yv) <= n * 1.02) { d += (pen ? "L" : "M") + X(xv).toFixed(1) + " " + Yy(yv).toFixed(1); pen = true; } else pen = false; } s += '<path d="' + d + '" fill="none" stroke="' + cols[k % 3] + '" stroke-width="6" stroke-linecap="round"/>'; if (q[1]) s += T(20, 60 + k * 40, neg(q[1]), cols[k % 3], 26, "start"); says.push("A curve" + (q[1] ? ": " + q[1] : "")); });
    if (c.tri) { var t = c.tri; s += L(X(t[0]), Yy(t[1]), X(t[2]), Yy(t[1]), B, 5, 'stroke-dasharray="4 9"') + L(X(t[2]), Yy(t[1]), X(t[2]), Yy(t[3]), Y, 5, 'stroke-dasharray="4 9"') + T((X(t[0]) + X(t[2])) / 2, Yy(t[1]) + (t[3] > t[1] ? (t[1] === 0 ? 52 : 30) : -14), "run " + (t[2] - t[0]), B, 24) + T(X(t[2]) + 12, (Yy(t[1]) + Yy(t[3])) / 2 + 8, "rise " + neg(t[3] - t[1]), Y, 24, "start"); }
    (c.pts || []).forEach(function (q) { s += C(X(q[0]), Yy(q[1]), 11, Y, NAVY, 3); if (q[2]) s += T(X(q[0]) + (q[0] < 0 ? -16 : 16), Yy(q[1]) - 14 + (q[3] || 0), neg(q[2]), Y, 26, q[0] < 0 ? "end" : "start"); if (!c.quiet) says.push("Point " + (q[2] || "") + " at " + q[0] + ", " + q[1]); });
    return wrap(H, s, "Graph with x and y axis from -" + n + " to " + n + ". " + says.join(". ") + ".");
  };
  // table: { head:["a","b"], rows:[["1","2"]] }
  F.table = function (c) {
    var rows = [c.head].concat(c.rows), n = c.head.length, w = 740 / n, s = "", H = rows.length * 56 + 40;
    rows.forEach(function (r, i) { r.forEach(function (q, j) { s += R(30 + j * w, 20 + i * 56, w, 56, i ? "#1e2542" : "#1d3a66", DIM, 2) + T(30 + (j + 0.5) * w, 58 + i * 56, neg(q), i ? (j === n - 1 ? G : W) : B, Math.min(28, w / Math.max(3, String(q).length) * 1.7)); }); });
    return wrap(H, s, "Table. " + rows.map(function (r) { return r.join(", "); }).join(". ") + ".");
  };
  // eight coins: { n: 13 }
  F.bits = function (c) {
    var s = "", v = 128, parts = [];
    for (var i = 0; i < 8; i++, v /= 2) { var on = !!(c.n & v); if (on) parts.push(v); s += T(60 + i * 97, 52, v, on ? Y : "#b6bfdc", 28) + C(60 + i * 97, 112, 38, on ? Y : "#1e2542", on ? Y : DIM, 5) + T(60 + i * 97, 124, on ? 1 : 0, on ? NAVY : W, 36); }
    s += T(400, 208, (parts.join(" + ") || "0") + " = " + c.n, G, 34);
    return wrap(236, s, "Eight lights with values 128, 64, 32, 16, 8, 4, 2, 1. On: " + parts.join(", ") + ". Together " + c.n + ".");
  };
  // dots in groups: { n:13, per:4 }
  F.groups = function (c) {
    var g = Math.floor(c.n / c.per), rest = c.n % c.per, all = g + (rest ? 1 : 0), w = Math.min(190, 760 / all), s = "", cols = c.per > 4 ? 3 : 2;
    for (var i = 0; i < all; i++) { var k = i < g ? c.per : rest, a = 400 - all * w / 2 + i * w; s += R(a + 6, 24, w - 12, 140, i < g ? "#1d3a66" : "none", i < g ? B : Y, 4, 'rx="18"' + (i < g ? "" : ' stroke-dasharray="8 8"')); for (var j = 0; j < k; j++) s += C(a + w / 2 + (j % cols - (Math.min(cols, k) - 1) / 2) * Math.min(36, w / cols * 0.8), 58 + Math.floor(j / cols) * 36, 12, i < g ? B : Y); }
    s += T(400, 212, g + " groups of " + c.per + (rest ? ", " + rest + " left over" : ""), G, 30);
    return wrap(236, s, c.n + " dots make " + g + " groups of " + c.per + (rest ? " with " + rest + " left over." : "."));
  };
  // factor tree: { n:60 }
  F.tree = function (c) {
    var s = "", n = c.n, px = 330, y = 44, primes = [];
    s += T(px, y + 8, n, B, 36);
    for (var p = 2; n > 1;) { if (n % p) { p++; continue; } if (n === p) { primes.push(p); s += C(px, y, 30, "none", G, 4); break; } primes.push(p); n /= p;
      s += L(px - 14, y + 18, px - 66, y + 56, DIM, 4) + L(px + 14, y + 18, px + 66, y + 56, DIM, 4); y += 82; s += C(px - 80, y, 30, "none", G, 4) + T(px - 80, y + 12, p, G, 34) + T(px + 80, y + 12, n, n === p ? G : B, 34); px += 80; }
    s += T(400, y + 84, c.n + " = " + primes.join(" × "), G, 32);
    return wrap(y + 112, s, "Factor tree: " + c.n + " equals " + primes.join(" times ") + ".");
  };
  // squares that grow: { list:[1,2,3,4] }
  F.squares = function (c) {
    var s = "", a = 40, u = Math.min(38, 640 / c.list.reduce(function (p, q) { return p + q + 1; }, 0)), H = Math.max.apply(null, c.list) * u;
    c.list.forEach(function (n) { for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) s += R(a + i * u, 30 + H - (j + 1) * u, u - 3, u - 3, "#1d3a66", B, 2); s += T(a + n * u / 2, H + 68, n + "²", Y, 28) + T(a + n * u / 2, H + 104, n * n, G, 28); a += (n + 1) * u + 14; });
    return wrap(H + 130, s, "Squares: " + c.list.map(function (n) { return n + " by " + n + " has " + n * n + " tiles"; }).join(", ") + ".");
  };
  // boxes and blocks: { list:["x","x","1","1","1"], note }
  F.tiles = function (c) {
    var s = "", a = 40, y = 30, w; c.list.forEach(function (q) { var col = q === "x" ? Y : q === "y" ? G : B; w = q === "1" ? 46 : 96; if (a + w > 770) { a = 40; y += 74; } s += R(a, y, w, 56, "#1e2542", col, 5, 'rx="10"') + T(a + w / 2, y + 40, q, col, 32); a += w + 14; });
    if (c.note) s += T(400, y + 112, c.note, G, 32);
    return wrap(y + (c.note ? 140 : 86), s, "Blocks: " + c.list.join(", ") + "." + (c.note ? " " + c.note : ""));
  };

  // columns: { vals:[1,2,4,8], names:["day 1",...], also:[...] } a second row of values is drawn beside it
  F.columns = function (c) {
    var m = Math.max.apply(null, c.vals.concat(c.also || [])) || 1, n = c.vals.length, w = 740 / n, s = "", two = !!c.also, fs = Math.min(24, w * 0.36);
    c.vals.forEach(function (v, i) { var a = 30 + i * w + (two ? 0 : w * 0.07), bw = two ? w * 0.4 : w * 0.7, h = 190 * v / m; s += R(a + w * 0.08, 240 - h, bw, h, G); s += T(a + w * 0.08 + bw / 2, 230 - h, c.tops ? c.tops[i] : v, G, two ? fs * 0.8 : fs); if (two) { h = 190 * c.also[i] / m; s += R(a + w * 0.52, 240 - h, bw, h, B) + T(a + w * 0.52 + bw / 2, 230 - h, c.also[i], B, fs * 0.8); } s += T(30 + (i + 0.5) * w, 272, c.names ? c.names[i] : i + 1, W, fs); });
    return wrap(292, s + L(30, 240, 770, 240, W, 4), (c.tops ? "Cut-off columns for " + c.tops.join(" and ") + ". Heights in the picture: " : "Columns: ") + c.vals.join(", ") + (two ? ". Beside them: " + c.also.join(", ") : "") + ".");
  };
  // algebra tiles: (x + a)(x + b)
  F.qtiles = function (c) {
    var u = 34, X = 116, ox = 270, oy = 60, s = "", i, j, a = c.a, b = c.b;
    s += R(ox, oy, X, X, "#3d3510", Y, 4) + T(ox + X / 2, oy + X / 2 + 12, "x²", Y, 34);
    for (i = 0; i < a; i++) s += R(ox + X + i * u, oy, u, X, "#14361f", G, 3) + T(ox + X + i * u + u / 2, oy + X / 2 + 8, "x", G, 24);
    for (j = 0; j < b; j++) { s += R(ox, oy + X + j * u, X, u, "#14361f", G, 3) + T(ox + X / 2, oy + X + j * u + 25, "x", G, 24); for (i = 0; i < a; i++) s += R(ox + X + i * u, oy + X + j * u, u, u, "#1d3a66", B, 3) + T(ox + X + i * u + u / 2, oy + X + j * u + 24, "1", B, 20); }
    s += T(ox + X / 2, 44, "x", Y, 28) + T(ox - 26, oy + X / 2 + 8, "x", Y, 28); if (a) s += T(ox + X + a * u / 2, 44, "+ " + a, B, 28); if (b) s += T(ox - 36, oy + X + b * u / 2 + 10, "+ " + b, B, 28);
    return wrap(oy + X + b * u + 30, s, "Tiles for x plus " + a + " times x plus " + b + ": one x squared, " + (a + b) + " x strips and " + a * b + " ones.");
  };

  MQ.figKit = { T: T, R: R, L: L, C: C, arrow: arrow, wrap: wrap, frac: frac, neg: neg, slice: slice, Y: Y, B: B, G: G, W: W, P: P, DIM: DIM, NAVY: NAVY };
  MQ.figs = F;
  MQ.fig = function (name, cfg) { if (!F[name]) throw new Error("No diagram called " + name); return F[name](cfg || {}); };
  if (typeof module !== "undefined") module.exports = MQ;
})(typeof window !== "undefined" ? window : globalThis);
