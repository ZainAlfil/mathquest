/* MathQuest toys: small things to play with. No libraries. Mouse, touch and keyboard.
   MQ.toys[name] = function (holder, cfg, goal). goal(msg) is called once when the goal is reached. */
(function () {
  "use strict";
  var MQ = window.MQ, TOY = MQ.toys = {}, SVG = "http://www.w3.org/2000/svg";
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; }
  function btn(text, fn, cls, label) { var b = el("button", cls || "btn small", text); b.type = "button"; if (label) b.setAttribute("aria-label", label); b.addEventListener("click", fn); return b; }
  function row(h, kids) { var r = el("div", "row"); kids.forEach(function (k) { r.appendChild(k); }); h.appendChild(r); return r; }
  function out(h, cls) { var o = el("div", cls || "toy-out"); o.setAttribute("aria-live", "polite"); h.appendChild(o); return o; }
  function math(o, src) { o.appendChild(MQ.mathml(src)); }
  function pic(h) { var d = el("div", "figbox"); h.appendChild(d); return function (name, cfg) { var f = MQ.fig(name, cfg); d.innerHTML = f.svg; }; } // our own SVG text only
  function slide(h, label, min, max, step, val, fn) {
    var w = el("label", "slide"), t = el("span", "slide-l"), i = el("input"), v = val; i.type = "range"; i.min = min; i.max = max; i.step = step; i.value = val; i.setAttribute("aria-label", label);
    function show() { t.textContent = label + ": " + MQ.big(v); } i.addEventListener("input", function () { v = parseFloat(i.value); show(); fn(v); });
    show(); w.appendChild(t); w.appendChild(i); h.appendChild(w); return { get: function () { return v; }, set: function (x) { v = x; i.value = x; show(); } };
  }
  function goalLine(h, text) { if (text) h.appendChild(el("p", "toy-goal", "🎯 " + text)); }
  function s(tag, a, text) { var e = document.createElementNS(SVG, tag); for (var k in a) e.setAttribute(k, a[k]); if (text !== undefined) e.textContent = text; return e; }

  MQ.toyKit = { el: el, btn: btn, row: row, out: out, math: math, pic: pic, slide: slide, goalLine: goalLine };

  /* 1. number line jumps: { from, to, start, goal, by:[1,10] } */
  TOY.jump = function (h, c, goal) {
    var p = c.start, jumps = [], by = c.by || [1, 10], draw = pic(h), o = out(h); goalLine(h, c.goal !== undefined ? "Goal: land on " + MQ.big(c.goal) : "");
    function go(k) { var q = p + k; if (q < c.from || q > c.to) { o.textContent = "That jump leaves the line."; return; } jumps.push([p, q, (k > 0 ? "+" : "-") + Math.abs(k)]); if (jumps.length > 5) jumps.shift(); p = q; show(); if (p === c.goal) goal("You landed on " + MQ.big(p) + "!"); }
    row(h, by.slice().reverse().map(function (k) { return btn("− " + k, function () { go(-k); }, "btn", "Jump " + k + " left"); }).concat(by.map(function (k) { return btn("+ " + k, function () { go(k); }, "btn", "Jump " + k + " right"); }), [btn("↺", function () { p = c.start; jumps = []; show(); }, "btn small", "Start again")]));
    function show() { draw("line", { from: c.from, to: c.to, step: c.step || 1, jumps: jumps, dots: [[p, MQ.big(p)]].map(function (d) { return jumps.length ? [d[0]] : d; }) }); o.textContent = "You are at " + MQ.big(p); }
    show();
  };

  /* 2. place value blocks: { goal } */
  TOY.blocks = function (h, c, goal) {
    var v = { h: 0, t: 0, o: 0 }, draw = pic(h), o = out(h), trade; goalLine(h, "Goal: build " + c.goal);
    [["hundreds", "h", 9], ["tens", "t", 9], ["ones", "o", 15]].forEach(function (q) { row(h, [btn("−", function () { if (v[q[1]] > 0) v[q[1]]--; show(); }, "btn small", "One less in " + q[0]), btn("+", function () { if (v[q[1]] < q[2]) v[q[1]]++; show(); }, "btn small", "One more in " + q[0]), el("span", null, q[0])]); });
    trade = btn("🔁 Trade 10 ones for 1 ten", function () { v.o -= 10; v.t = Math.min(9, v.t + 1); show(); }, "btn"); h.appendChild(trade);
    function show() { draw("blocks", v); var n = v.h * 100 + v.t * 10 + v.o; trade.classList.toggle("hidden", v.o < 10 || v.t > 8); o.textContent = v.h * 100 + " + " + v.t * 10 + " + " + v.o + " = " + n; if (n === c.goal) goal("You built " + n + "!"); } show();
  };

  /* 3. multiplication rectangle with a cut: { a, b, goal } */
  TOY.area = function (h, c, goal) {
    var draw = pic(h), o = out(h), a = c.a || 4, b = c.b || 7, cut = 0; goalLine(h, c.goal ? "Goal: make a rectangle with " + c.goal + " boxes" : "");
    slide(h, "Rows", 1, 12, 1, a, function (v) { a = v; show(); }); slide(h, "Columns", 1, 12, 1, b, function (v) { b = v; cut = Math.min(cut, b - 1); show(); }); slide(h, "Cut after column", 0, 11, 1, cut, function (v) { cut = Math.min(v, b - 1); show(); });
    function show() { var cols = cut > 0 ? [[String(cut), cut], [String(b - cut), b - cut]] : [[String(b), b]]; draw("area", { cols: cols, rows: [[String(a), a]], cells: [cols.map(function (q) { return String(a * q[1]); })], grid: true, h: 260 });
      o.textContent = ""; math(o, cut > 0 ? a + " × " + cut + " + " + a + " × " + (b - cut) + " = " + a * b : a + " × " + b + " = " + a * b); if (a * b === c.goal) goal(a + " times " + b + " makes " + c.goal + "!"); } show();
  };

  /* 4. share sweets on plates: { n, k } */
  TOY.share = function (h, c, goal) {
    var n = c.n, k = c.k, per = 0, bag = el("div", "sweets"), plates = el("div", "plates"), o; goalLine(h, "Goal: share fairly until it stops");
    h.appendChild(bag); h.appendChild(plates); o = out(h);
    var give = btn("🍬 Give one to each plate", function () { if (n - per * k >= k) per++; show(); }, "btn primary");
    row(h, [give, btn("− plate", function () { if (k > 2) { k--; per = 0; show(); } }), btn("+ plate", function () { if (k < 8) { k++; per = 0; show(); } }), btn("↺", function () { per = 0; show(); }, "btn small", "Start again")]);
    function show() { var left = n - per * k, i; bag.textContent = "Bag: " + "🍬".repeat(left); plates.textContent = ""; for (i = 0; i < k; i++) { var p = el("div", "plate"); p.textContent = "🍬".repeat(per); plates.appendChild(p); } give.disabled = left < k;
      o.textContent = ""; if (left < k) { math(o, n + " ÷ " + k + " = " + per); o.appendChild(document.createTextNode(left ? "  rest " + left : "  no rest")); goal("Fair! " + per + " on each plate, " + left + " left."); } else o.textContent = left + " still in the bag"; } show();
  };

  /* 5. compare and add two fractions: { a:[1,2], b:[2,4], mode:"equal"|"sum"|"free", lock } */
  TOY.fracs = function (h, c, goal) {
    var A = (c.a || [1, 2]).slice(), B = (c.b || [1, 3]).slice(), same = false, draw = pic(h), o = out(h);
    goalLine(h, c.mode === "equal" ? "Goal: same length as " + A.join("/") + ", new name" : c.mode === "sum" ? "Goal: cut both into the same pieces" : "");
    function step(F, i, k) { return btn(k > 0 ? "+" : "−", function () { var n = F.slice(); n[i] += k; if (n[1] < 1 || n[1] > 12 || n[0] < 0 || n[0] > n[1]) { if (n[1] >= 1 && n[1] <= 12 && n[0] > n[1]) n[0] = n[1]; else return; } F[0] = n[0]; F[1] = n[1]; same = false; show(); }, "btn small", (k > 0 ? "More " : "Less ") + (i ? "bottom" : "top")); }
    function ctl(F, name) { row(h, [el("strong", "c-" + name.toLowerCase(), name), el("span", null, "top"), step(F, 0, -1), step(F, 0, 1), el("span", null, "bottom"), step(F, 1, -1), step(F, 1, 1)]); }
    if (c.mode !== "equal") ctl(A, "Blue"); ctl(B, "Green");
    if (c.mode === "sum") h.appendChild(btn("✂️ Cut into the same pieces", function () { same = true; show(); goal("Same pieces! Now you can add them."); }, "btn primary"));
    function show() { var L = A[1] * B[1] / MQ.gcd(A[1], B[1]), a = A[0] * L / A[1], b = B[0] * L / B[1]; draw("bars", { list: same ? [[a, L], [b, L]] : [A, B] }); o.textContent = "";
      if (same) math(o, a + "/" + L + " + " + b + "/" + L + " = " + (a + b) + "/" + L); else math(o, A.join("/") + (a === b ? " = " : a > b ? " > " : " < ") + B.join("/"));
      if (c.mode === "equal" && a === b && B[1] !== A[1]) goal(B.join("/") + " is the same amount!"); } show();
  };

  /* 6. fraction of a fraction: { goal:[1,6] } */
  TOY.fracarea = function (h, c, goal) {
    var v = { a: 1, b: 2, c: 1, d: 2 }, box = el("div", "figbox"), o; goalLine(h, "Goal: make the green part " + c.goal.join("/")); h.appendChild(box); o = out(h);
    [["Blue top", "a", 1, 5], ["Blue bottom", "b", 2, 6], ["Yellow top", "c", 1, 5], ["Yellow bottom", "d", 2, 6]].forEach(function (q) { slide(h, q[0], q[2], q[3], 1, v[q[1]], function (x) { v[q[1]] = x; show(); }); });
    function show() { var a = Math.min(v.a, v.b), e = Math.min(v.c, v.d), g = s("svg", { viewBox: "0 0 800 300", "class": "fig", role: "img", "aria-label": "Square cut " + v.b + " by " + v.d + ". " + a * e + " of " + v.b * v.d + " boxes are green." }), i, j; g.appendChild(s("rect", { width: 800, height: 300, rx: 24, fill: "#151a30" }));
      for (i = 0; i < v.d; i++) for (j = 0; j < v.b; j++) g.appendChild(s("rect", { x: 200 + j * 400 / v.b, y: 25 + i * 250 / v.d, width: 400 / v.b, height: 250 / v.d, fill: j < a && i < e ? "#4ade80" : j < a ? "#1d3a66" : i < e ? "#3d3510" : "#1e2542", stroke: "#f5f7ff", "stroke-width": 3 }));
      box.textContent = ""; box.appendChild(g); o.textContent = ""; math(o, a + "/" + v.b + " × " + e + "/" + v.d + " = " + a * e + "/" + v.b * v.d); if (a * e * c.goal[1] === c.goal[0] * v.b * v.d) goal("The green part is " + c.goal.join("/") + "!"); } show();
  };

  /* 7. move digits: { start, goal } */
  TOY.shift = function (h, c, goal) {
    var p = 0, digits = String(c.start).replace(".", "").replace(/^0+/, ""), first = c.start >= 1 ? String(Math.floor(c.start)).length - 1 : -1, t = el("table", "places"), o; goalLine(h, "Goal: make " + c.goal); h.appendChild(t); o = out(h);
    row(h, [btn("÷ 10", function () { if (first + p > 0 - 1) p--; show(); }, "btn"), btn("× 10", function () { if (first + p < 4) p++; show(); }, "btn")]);
    function show() { t.textContent = ""; var a = el("tr"), b = el("tr"), names = ["10 000", "1000", "100", "10", "1", "●", "1/10", "1/100", "1/1000", "1/10 000"], n = Math.round(c.start * Math.pow(10, p) * 1e6) / 1e6;
      names.forEach(function (nm, i) { a.appendChild(el("th", nm === "●" ? "pt" : null, nm)); if (i === 5) { b.appendChild(el("td", "pt", "●")); return; } var pow = i < 5 ? 4 - i : 5 - i, k = first + p - pow, dg = digits[k]; b.appendChild(el("td", dg ? "on" : null, dg || ((pow === 0 && n < 1) || (pow < 0 && k < 0) || (k >= 0 && pow >= 0) ? "0" : ""))); }); t.appendChild(a); t.appendChild(b); o.textContent = "Number: " + MQ.big(n); if (n === c.goal) goal("The digits moved. You made " + c.goal + "!"); } show();
  };

  /* 8. percent bar and discount: { whole, off:true, goal } */
  TOY.percent = function (h, c, goal) {
    var draw = pic(h), o = out(h), p = 50, w = c.whole; goalLine(h, c.off ? "Goal: pay only " + c.goal + " €" : "Goal: colour " + c.goal + " €");
    slide(h, c.off ? "Percent off" : "Percent", 0, 100, 5, p, function (v) { p = v; show(); }); slide(h, "Price", 10, 200, 10, w, function (v) { w = v; show(); });
    function show() { var part = Math.round(w * p) / 100; draw("pct", { p: p, whole: w, unit: " €" }); o.textContent = c.off ? "You save " + part + " €. You pay " + Math.round((w - part) * 100) / 100 + " €." : p + "% of " + w + " € is " + part + " €."; if ((c.off ? w - part : part) === c.goal && w === c.whole) goal(c.off ? "Good deal! " + p + "% off." : p + "% of " + w + " is " + part + "."); } show();
  };

  /* 9. recipe scaler: { goal } */
  TOY.recipe = function (h, c, goal) {
    var items = [["🥛 milk", 125, "ml"], ["🌾 flour", 60, "g"], ["🥚 eggs", 0.5, ""], ["🧈 butter", 10, "g"]], t = el("div", "recipe"); goalLine(h, "Goal: pancakes for " + c.goal + " people"); h.appendChild(t);
    slide(h, "People", 1, 12, 1, 2, show); show(2);
    function show(p) { t.textContent = ""; items.forEach(function (i) { var r = el("div", "kv"); r.appendChild(el("span", "k", i[0])); r.appendChild(el("span", null, i[1] + " × " + p + " = ")); r.appendChild(el("strong", null, i[1] * p + " " + i[2])); t.appendChild(r); }); if (p === c.goal) goal("Same taste, for " + p + " people!"); }
  };

  /* 10. powers grow: { base, goal } with paper folding */
  TOY.powers = function (h, c, goal) {
    var o = out(h, "bignum"), l = el("p", "toy-line"), f = el("p", "toy-line"), b = c.base || 2, e = 1; goalLine(h, "Goal: get past " + MQ.big(c.goal)); h.insertBefore(l, null); h.appendChild(f);
    slide(h, "How often", 0, 30, 1, e, function (v) { e = v; show(); }); row(h, [2, 3, 10].map(function (k) { return btn("Base " + k, function () { b = k; show(); }); }));
    function show() { var n = Math.pow(b, e), mm = 0.1 * n; o.textContent = ""; math(o, b + "^" + e + " = " + n); l.textContent = e > 0 && e < 9 ? Array(e + 1).join(b + " × ").slice(0, -3) : ""; f.textContent = b === 2 ? "📄 Paper folded " + e + " times: " + (mm < 10 ? mm.toFixed(1) + " mm" : mm < 1000 ? (mm / 10).toFixed(0) + " cm" : mm < 1e6 ? (mm / 1000).toFixed(0) + " m" : (mm / 1e6).toFixed(1) + " km") + " thick" : ""; if (n > c.goal) goal("Only " + e + " steps to " + MQ.big(n) + "!"); } show();
  };

  /* 11. square and its side: { goal } */
  TOY.square = function (h, c, goal) {
    var draw = pic(h), o = out(h); goalLine(h, "Goal: a square with " + c.goal + " boxes"); slide(h, "Side", 1, 12, 1, 2, show); show(2);
    function show(n) { draw("area", { cols: [[String(n), n]], rows: [[String(n), n]], grid: true, h: 300 }); o.textContent = ""; math(o, n + "^2 = " + n * n); o.appendChild(document.createTextNode("   and   ")); math(o, "sqrt(" + n * n + ") = " + n); if (n * n === c.goal) goal("Side " + n + ". So the root of " + c.goal + " is " + n + "."); }
  };

  /* 12. prime sieve 1-60 */
  TOY.sieve = function (h, c, goal) {
    var N = c.n || 60, st = {}, g = el("div", "sieve"), o, cells = {}, i; goalLine(h, "Tap 2, 3, 5, 7. Their multiples go out."); h.appendChild(g); o = out(h); st[1] = "out";
    for (i = 1; i <= N; i++) (function (n) { cells[n] = btn(String(n), function () { if (st[n]) { o.textContent = n === 1 ? "1 is not a prime. It has one divisor." : st[n] === "out" ? n + " is already out. Tap a bright number." : n + " stays. It is prime."; return; } st[n] = "prime"; var k, q = 0; for (k = 2 * n; k <= N; k += n) if (st[k] !== "out") { st[k] = "out"; q++; } o.textContent = n + " stays. " + q + " new numbers go out."; show(); }, "sv"); g.appendChild(cells[n]); })(i);
    function show() { var left = 0; for (var n = 1; n <= N; n++) { cells[n].className = "sv " + (st[n] || ""); if (st[n] !== "out" && !prime(n)) left++; } if (!left) { for (n = 2; n <= N; n++) if (st[n] !== "out") cells[n].className = "sv prime"; goal("All that is left is prime!"); } }
    function prime(n) { if (n < 2) return false; for (var k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; } show();
  };

  /* 13. binary lights: { goal, hex } */
  TOY.binary = function (h, c, goal) {
    var on = [0, 0, 0, 0, 0, 0, 0, 0], g = el("div", "bits"), o; goalLine(h, "Goal: make the number " + c.goal);
    var bs = on.map(function (_, i) { var v = 128 >> i, cell = el("div", "bitcell"), b = btn("0", function () { on[i] ^= 1; show(); }, "bit", "Light worth " + v); cell.appendChild(el("div", "bitval", String(v))); cell.appendChild(b); g.appendChild(cell); return b; });
    h.appendChild(g); o = out(h); row(h, [btn("All off", function () { on = on.map(function () { return 0; }); show(); }), btn("All on", function () { on = on.map(function () { return 1; }); show(); })]);
    function show() { var p = [], n = 0; bs.forEach(function (b, i) { b.textContent = on[i]; b.classList.toggle("on", !!on[i]); b.setAttribute("aria-pressed", !!on[i]); if (on[i]) { p.push(128 >> i); n += 128 >> i; } }); o.textContent = (p.join(" + ") || "0") + (p.length > 1 ? " = " + n : "") + (c.hex ? "   ·   hex " + ("0" + n.toString(16)).slice(-2).toUpperCase() : ""); if (n === c.goal) goal("You made " + n + " with lights!"); } show();
  };

  /* 14. tap the next step: { list:[["2","+","3","×","4"],...] } */
  TOY.order = function (h, c, goal) {
    var i = 0, tk, line = el("div", "opline"), o, PR = { "^": 3, "×": 2, "÷": 2, "+": 1, "−": 1 }; goalLine(h, "Tap the sign that comes first"); h.appendChild(line); o = out(h);
    row(h, [btn("↺ Again", load), btn("Next one →", function () { i = (i + 1) % c.list.length; load(); })]);
    function load() { tk = c.list[i].map(function (t) { return /\d/.test(t) ? +t : t; }); o.textContent = "What comes first?"; show(); }
    function tap(k) { var a = tk[k - 1], b = tk[k + 1], p = PR[tk[k]]; if (typeof a !== "number" || typeof b !== "number") { o.textContent = "Not yet. The bracket comes first."; return; } if (PR[tk[k - 2]] >= p || PR[tk[k + 2]] > p) { o.textContent = PR[tk[k - 2]] === p ? "Same rank. Go from left to right." : "Not yet. There is a stronger sign."; return; }
      var r = tk[k] === "^" ? Math.pow(a, b) : tk[k] === "×" ? a * b : tk[k] === "÷" ? a / b : tk[k] === "+" ? a + b : a - b; o.textContent = "Yes! " + a + " " + tk[k] + " " + b + " = " + MQ.big(r); tk.splice(k - 1, 3, r); if (tk[k - 2] === "(" && tk[k] === ")") tk.splice(k - 2, 3, r); show(); if (tk.length === 1) { o.textContent = "Done! The result is " + MQ.big(r) + "."; if (++won >= Math.min(2, c.list.length)) goal("You know the order!"); } }
    var won = 0; function show() { line.textContent = ""; tk.forEach(function (t, k) { line.appendChild(PR[t] ? btn(t, function () { tap(k); }, "opsign", "Do this step: " + t) : el("span", typeof t === "number" ? "opnum" : "oppar", typeof t === "number" ? MQ.big(t) : t)); }); } load();
  };

  /* 15. mystery box: { a, b, target } find x so that a·x + b = target */
  TOY.box = function (h, c, goal) {
    var draw = pic(h), o = out(h), f = (c.a > 1 ? c.a : "") + "x" + (c.b ? " + " + c.b : ""); goalLine(h, "Find the number in the box"); slide(h, "x", 0, 12, 1, 0, show); show(0);
    function show(x) { var v = c.a * x + c.b; draw("flow", { items: [["x = " + x, "the box", "y"]].concat(c.a > 1 ? [["× " + c.a, "times", "w"]] : [], c.b ? [["+ " + c.b, "plus", "w"]] : [], [[String(v), "result", "g"]]) }); o.textContent = ""; math(o, f + " = " + v); o.appendChild(document.createTextNode(v === c.target ? "  ✅" : "   We want " + c.target)); if (v === c.target) goal("The secret number is " + x + "!"); }
  };

  /* 16. sort like terms: { x:[2,3], n:[4,1] } groups shown mixed */
  TOY.terms = function (h, c, goal) {
    var list = c.list.slice(), i = 0, X = 0, N = 0, now = el("div", "opline"), draw, o; goalLine(h, "Put each block on the right pile"); h.appendChild(now); o = el("div"); h.appendChild(o); draw = pic(h); var res = out(h);
    row(h, [btn("📦 x pile", function () { put(true); }, "btn"), btn("🔢 number pile", function () { put(false); }, "btn"), btn("↺", function () { i = X = N = 0; show(); }, "btn small", "Start again")]);
    function put(isX) { if (i >= list.length) return; var t = list[i], hasX = /x/.test(t); if (hasX !== isX) { res.textContent = hasX ? "This one has an x. It is a box." : "No x here. It is only a number."; return; } if (hasX) X += parseInt(t, 10) || 1; else N += +t; i++; show(); }
    function show() { now.textContent = ""; list.forEach(function (t, k) { now.appendChild(el("span", "term" + (k < i ? " gone" : k === i ? " now" : ""), t)); }); var b = []; for (var k = 0; k < X; k++) b.push("x"); for (k = 0; k < N; k++) b.push("1"); draw("tiles", { list: b.length ? b : [" "], note: b.length ? X + "x + " + N : "" }); res.textContent = i < list.length ? "Where does " + list[i] + " go?" : list.join(" + ") + " = " + X + "x + " + N; if (i === list.length) goal("Sorted! " + X + "x + " + N); } show();
  };

  /* 17. balance scale: a·x + b = c·x + d. Tap or drag a weight off the scale. */
  TOY.balance = function (h, c, goal) {
    var X = (c.d - c.b) / (c.a - c.c), L, R, box = el("div", "figbox"), o, eq = out(h, "eqline"); goalLine(h, c.quiet ? "" : "Goal: one x alone. Keep it balanced!"); h.appendChild(box); o = out(h);
    var one = btn("−1 on both sides", function () { both("n"); }, "btn"), bx = btn("−x on both sides", function () { both("x"); }, "btn"), sp = btn("÷ Share", split, "btn primary"); row(h, [one, bx, sp, btn("↺ Again", start)]);
    function start() { L = { x: c.a, n: c.b }; R = { x: c.c, n: c.d }; o.textContent = "Tap a weight to take it off."; show(); }
    function both(k) { if (L[k] > 0 && R[k] > 0) { L[k]--; R[k]--; o.textContent = "Same on both sides. Still balanced."; show(); } }
    function share() { var a = L.x && !L.n && !R.x ? [L, R] : R.x && !R.n && !L.x ? [R, L] : null; return a && a[0].x > 1 && a[1].n % a[0].x === 0 && !tilt() ? a : null; }
    function split() { var a = share(); if (!a) return; var k = a[0].x; a[1].n /= k; a[0].x = 1; o.textContent = "Shared into " + k + " equal groups. Keep one."; show(); }
    function tilt() { var d = R.x * X + R.n - L.x * X - L.n; return Math.abs(d) < 1e-9 ? 0 : d > 0 ? 1 : -1; }
    function side(q) { return q.x ? (q.x > 1 ? q.x : "") + "x" + (q.n ? " + " + q.n : "") : String(q.n); }
    function show() {
      var t = tilt(), g = s("svg", { viewBox: "0 0 800 380", "class": "fig", role: "group", "aria-label": "Balance scale. Left " + side(L) + ". Right " + side(R) + "." }); g.appendChild(s("rect", { width: 800, height: 380, rx: 24, fill: "#151a30" }));
      g.appendChild(s("path", { d: "M400 292l46 66h-92z", fill: "#f5f7ff" })); g.appendChild(s("line", { x1: 60, x2: 740, y1: 288 - t * 24, y2: 288 + t * 24, stroke: "#f5f7ff", "stroke-width": 12, "stroke-linecap": "round" }));
      [[L, 60, -t], [R, 440, t]].forEach(function (q) { var base = 280 + q[2] * 18, k, i, x = q[1], cols = 6; g.appendChild(s("rect", { x: x, y: base - 6, width: 300, height: 10, rx: 5, fill: "#b6bfdc" }));
        for (k = 0; k < q[0].x; k++) weight(q[0], "x", x + 4 + k * 59, base - 62, 54); var up = q[0].x ? 104 : 46; for (i = 0; i < q[0].n; i++) weight(q[0], "n", x + 6 + (i % cols) * 49, base - up - Math.floor(i / cols) * 41, 38); });
      function weight(S, k, x, y, z) { var w = s("g", { "class": "weight", tabindex: 0, role: "button", "aria-label": k === "x" ? "Box x. Take it off." : "Weight 1. Take it off." }), sx, sy, d = false; w.appendChild(s("rect", { x: x, y: y, width: z, height: z, rx: 9, fill: k === "x" ? "#3d3510" : "#1d3a66", stroke: k === "x" ? "#facc15" : "#60a5fa", "stroke-width": 4 })); w.appendChild(s("text", { x: x + z / 2, y: y + z * 0.7, "text-anchor": "middle", "font-size": z * 0.6, "font-weight": 800, fill: k === "x" ? "#facc15" : "#60a5fa" }, k === "x" ? "x" : "1"));
        function off() { S[k]--; o.textContent = tilt() ? "It tips! Do the same on the other side." : "Balanced again. 👍"; show(); }
        w.addEventListener("pointerdown", function (e) { d = true; sx = e.clientX; sy = e.clientY; try { w.setPointerCapture(e.pointerId); } catch (x) { /* ok */ } e.preventDefault(); });
        w.addEventListener("pointermove", function (e) { if (d) { var r = 800 / g.getBoundingClientRect().width; w.setAttribute("transform", "translate(" + (e.clientX - sx) * r + "," + (e.clientY - sy) * r + ")"); } });
        w.addEventListener("pointerup", function () { if (d) { d = false; off(); } }); w.addEventListener("pointercancel", function () { d = false; w.removeAttribute("transform"); });
        w.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); off(); } }); g.appendChild(w); }
      box.textContent = ""; box.appendChild(g); eq.textContent = ""; math(eq, side(L) + (t ? (t > 0 ? " < " : " > ") : " = ") + side(R));
      one.disabled = !(L.n && R.n); bx.disabled = !(L.x && R.x); sp.disabled = !share();
      if (!t && ((L.x === 1 && !L.n && !R.x) || (R.x === 1 && !R.n && !L.x))) { if (c.quiet) o.textContent = "One x alone. What does it weigh?"; else goal("x is alone! x = " + X); }
    } start();
  };

  /* 18. inequality on the line: { op:">", v:2 } */
  TOY.ineq = function (h, c, goal) {
    var draw = pic(h), o = out(h), v = 0, op = "<"; goalLine(h, "Goal: show x " + c.op + " " + MQ.big(c.v)); slide(h, "Border", -5, 5, 1, 0, function (x) { v = x; show(); }); row(h, ["<", "≤", ">", "≥"].map(function (k) { return btn(k, function () { op = k; show(); }, "btn", MQ.say("x " + k + " 0").slice(2, -2)); }));
    function show() { draw("line", { from: -5, to: 5, ray: [v, /[>≥]/.test(op) ? 1 : -1, /[<>]/.test(op)], dots: [[v, "", /[<>]/.test(op)]] }); o.textContent = ""; math(o, "x " + op + " " + v); o.appendChild(document.createTextNode(/[<>]/.test(op) ? "   ○ the border is not in" : "   ● the border is in")); if (op === c.op && v === c.v) goal("That is the right part of the line!"); } show();
  };

  /* Clickable coordinate plane. Used by the treasure toy and by "tap the point" problems. */
  MQ.planeInput = function (h, cb, n) {
    n = n || 6; var box = el("div", "figbox tapplane"), cur = [0, 0], g; h.appendChild(box); box.tabIndex = 0; box.setAttribute("role", "application"); box.setAttribute("aria-label", "Graph. Use arrow keys to move, Enter to choose.");
    var say = out(h, "toy-line"); function draw(pts) { box.innerHTML = MQ.fig("plane", { n: n, pts: pts || [] }).svg; g = box.firstChild; } draw();
    function set(x, y, final) { cur = [x, y]; draw([[x, y, "(" + x + ", " + y + ")"]]); say.textContent = "x = " + MQ.big(x) + ", y = " + MQ.big(y); if (final) cb(x, y); }
    box.addEventListener("click", function (e) { var r = g.getBoundingClientRect(), k = 800 / r.width, u = 230 / n, x = Math.round(((e.clientX - r.left) * k - 400) / u), y = Math.round((260 - (e.clientY - r.top) * k) / u); if (Math.abs(x) <= n && Math.abs(y) <= n) set(x || 0, y || 0, true); });
    box.addEventListener("keydown", function (e) { var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (m) { set(Math.max(-n, Math.min(n, cur[0] + m[0])), Math.max(-n, Math.min(n, cur[1] + m[1])), false); } else if (e.key === "Enter") cb(cur[0], cur[1]); else return; e.preventDefault(); e.stopPropagation(); });
  };
  /* 19. treasure hunt: { targets:[[3,2],...] } */
  TOY.treasure = function (h, c, goal) {
    var i = 0, g = el("p", "toy-goal"), o; h.appendChild(g); function ask() { g.textContent = i < c.targets.length ? "🎯 Dig at (" + c.targets[i].map(MQ.big).join(", ") + ")" : "💎 All treasures found!"; }
    MQ.planeInput(h, function (x, y) { if (i >= c.targets.length) return; var t = c.targets[i]; if (x === t[0] && y === t[1]) { i++; o.textContent = "💎 Found it!"; ask(); if (i === c.targets.length) goal("You found every treasure!"); } else o.textContent = x === t[1] && y === t[0] ? "Swapped. Left or right comes first." : "Only sand here. Check left, right, up, down."; }); o = out(h); ask();
  };

  /* 20. line plotter: { target:[m,b], fixed:[m,b], cross:[x,y] } */
  TOY.plotter = function (h, c, goal) {
    var draw = pic(h), o = out(h), m = c.m || 1, b = c.b || 0, T = c.target, F = c.fixed; goalLine(h, T ? "Goal: lay the green line on the purple one" : c.cross ? "Goal: let the lines cross at (" + c.cross.join(", ") + ")" : "Goal: try a steep, a flat and a falling line");
    var seen = {}; slide(h, "m (steepness)", -4, 4, 0.5, m, function (v) { m = v; seen[v > 1 ? "s" : v < 0 ? "f" : "l"] = 1; show(); }); slide(h, "b (start height)", -5, 5, 1, b, function (v) { b = v; show(); });
    function eq(p, q) { return "y = " + (p === 1 ? "" : p === -1 ? "-" : p) + "x" + (q ? (q < 0 ? " - " : " + ") + Math.abs(q) : ""); }
    function show() { var ls = [[m, b, eq(m, b)]], pts = [[0, b]]; if (T) ls.push([T[0], T[1]]); if (F) ls.push([F[0], F[1], eq(F[0], F[1])]); if (F && m !== F[0]) { var x = (F[1] - b) / (m - F[0]); if (Math.abs(x) < 6 && Math.abs(m * x + b) < 6) pts = [[+x.toFixed(2), +(m * x + b).toFixed(2), "(" + +x.toFixed(1) + ", " + +(m * x + b).toFixed(1) + ")"]]; }
      draw("plane", { lines: ls, pts: pts }); o.textContent = ""; math(o, eq(m, b)); if (T ? m === T[0] && b === T[1] : c.cross ? m !== F[0] && Math.abs(m * c.cross[0] + b - c.cross[1]) < 1e-9 : seen.s && seen.f && seen.l) goal(T ? "Same line! " + eq(m, b) : c.cross ? "They cross there. Both equations are true!" : "You control the line now!"); } show();
  };

  /* 21. sprint: 10 quick problems, no clock unless he wants one: { skill, d } */
  TOY.sprint = function (h, c, goal) {
    var n = 0, good = 0, p, t0 = 0, q = el("div", "bignum"), f = el("form", "flagform"), i = el("input"), o, clock = false; goalLine(h, "10 quick ones. No rush."); h.appendChild(q); i.type = "text"; i.inputMode = "numeric"; i.autocomplete = "off"; i.setAttribute("aria-label", "Your answer"); f.appendChild(i); var ok = el("button", "btn primary", "OK"); f.appendChild(ok); h.appendChild(f); o = out(h);
    var cb = btn("⏱️ Clock: off", function () { clock = !clock; cb.textContent = "⏱️ Clock: " + (clock ? "on" : "off"); }); row(h, [cb]);
    function next() { var last = p && p.f; do p = MQ.make(c.skill, c.d || 1); while (p.f === last); q.textContent = ""; math(q, p.f); i.value = ""; }
    f.addEventListener("submit", function (e) { e.preventDefault(); if (n >= 10) return; var r = p.check(i.value); if (r.blank) { o.textContent = r.msg; return; } if (!t0) t0 = Date.now(); n++; if (r.ok) good++; o.textContent = (r.ok ? "👍 " : "Not yet. It is " + MQ.showAnswer(p) + ". ") + n + " of 10"; if (n < 10) next(); else { q.textContent = "🏁 " + good + " of 10"; o.textContent = clock ? "Time: " + Math.round((Date.now() - t0) / 1000) + " seconds" : "Nice training!"; goal("Sprint done: " + good + " of 10!"); } }); next();
  };

  /* 22. hex colours: { goal:"FF8000" } */
  TOY.color = function (h, c, goal) {
    var v = [96, 165, 250], sw = el("div", "swatch"), o; goalLine(h, "Goal: make #" + c.goal); h.appendChild(sw); o = out(h); ["Red", "Green", "Blue"].forEach(function (n, i) { slide(h, n, 0, 255, 1, v[i], function (x) { v[i] = x; show(); }); });
    row(h, [btn("Hint", function () { o.textContent = "FF = 255, 80 = 128, 00 = 0"; })]);
    function show() { var x = v.map(function (n) { return ("0" + n.toString(16)).slice(-2).toUpperCase(); }).join(""); sw.style.background = "#" + x; o.textContent = "#" + x + "   =   " + v.join(", "); if (x === c.goal) goal("You mixed #" + x + "!"); } show();
  };

  /* 23. sizes from atom to galaxy: powers of ten */
  TOY.zoom = function (h, c, goal) {
    var A = [[-10, "⚛️ an atom"], [-9, "🧬 the width of DNA (about 2)"], [-7, "🦠 a virus"], [-6, "🧫 a small bacterium"], [-5, "🩸 a blood cell"], [-4, "💇 a thick hair"], [-3, "🏖️ a grain of sand"], [-2, "🐜 an ant"], [-1, "✋ a hand"], [0, "🧒 a big step"], [1, "🚌 a bus"], [2, "⚽ a football field"], [3, "🚶 a 12 minute walk"], [4, "🏔️ a high mountain"], [5, "🚆 a train trip"], [6, "🗺️ a big country"], [7, "🌍 the Earth (about 1.3)"], [9, "☀️ the Sun (about 1.4)"], [11, "🛰️ way to the Sun (about 1.5)"], [16, "✨ one light year (about 0.9)"], [21, "🌌 our galaxy"]], o = out(h, "bignum"), t = el("p", "toy-line big"); goalLine(h, "Goal: find the Earth"); h.appendChild(t);
    slide(h, "Zoom", 0, A.length - 1, 1, 9, show); show(9); function show(i) { var a = A[i]; o.textContent = ""; math(o, "10^" + a[0]); o.appendChild(document.createTextNode(" m")); t.textContent = a[1] + (Math.abs(a[0]) < 8 ? "  ·  " + (a[0] < 0 ? Math.pow(10, a[0]).toFixed(-a[0]) : MQ.big(Math.pow(10, a[0]))) + " m" : ""); if (a[0] === 7) goal("There is the Earth: about 10 000 km."); }
  };
})();
