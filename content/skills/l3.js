/* Level 3 skills: letters, equations, inequalities, lines, systems. */
(function (root) {
  "use strict";
  var MQ = root.MQ, gcd = MQ.gcd, big = MQ.big;
  function sg(v) { return v < 0 ? " - " + -v : " + " + v; }
  function co(m, l) { return (m === 1 ? "" : m === -1 ? "-" : m) + (l || "x"); }
  function line(m, b) { return co(m) + (b ? sg(b) : ""); }
  function nz(r, a, b) { var x; do x = r.int(a, b); while (x === 0); return x; }

  MQ.skill("substitute", { name: "Put a number in the box", level: 3, gen: function (r, d) {
    var a = r.int(2, 4 + d), b = d < 2 ? r.int(1, 9) : nz(r, -9, 9), x = d < 3 ? r.int(2, 6 + d) : nz(r, -5, 9), sq = d > 3 && r.yes(), s = sq ? a * x * x + b : a * x + b, X = x < 0 ? "(" + x + ")" : x;
    return { q: "The letter is **x = " + big(x) + "**. How much is this?", f: co(a) + (sq ? "^2" : "") + sg(b), answer: s, h: ["$" + co(a) + "$ means " + a + " times x.", "Put " + big(x) + " where the x is."],
      worked: sq ? ["$" + X + "^2 = " + x * x + "$.", "$" + a + " × " + x * x + " = " + a * x * x + "$.", "$" + a * x * x + sg(b) + " = " + s + "$."] : ["$" + a + " × " + X + " = " + a * x + "$.", "$" + a * x + sg(b) + " = " + s + "$."],
      wrong: (!sq && x > 0 && x < 10 ? [{ v: +("" + a + x) + b, m: "$" + co(a) + "$ is not two digits. It means **times**." }] : []).concat([{ v: a + x + b, m: "You added. No sign between means **times**." }]).filter(function (w) { return w.v !== s; }) };
  } });

  MQ.skill("like-terms", { name: "Collect like terms", level: 3, gen: function (r, d) {
    var a = r.int(2, 5 + d), b = d < 3 ? r.int(1, 6) : nz(r, -6, 6), c = r.int(1, 9), e = d < 2 ? 0 : nz(r, -9, 9); if (a + b === 0) b++; if (c + e === 0) e++;
    var f = co(a) + " + " + c + (b < 0 ? " - " + co(-b) : " + " + co(b)) + (e ? sg(e) : ""), X = a + b, N = c + e, ans = co(X) + sg(N);
    return { q: "Make it shorter. Put the same things together.", f: f, type: "expr", answer: ans, h: ["Put x-boxes with x-boxes. Numbers with numbers.", "x-boxes: $" + a + sg(b) + " = " + X + "$."],
      worked: ["x-boxes: $" + a + sg(b) + " = " + X + "$.", "Numbers: $" + c + (e ? sg(e) + " = " + N : "") + "$.", "Together: $" + ans + "$."], wrong: [{ v: (X + N) + "x", m: "Numbers and x-boxes do not mix." }, { v: String(X + N), m: "The x cannot go away." }] };
  } });

  MQ.skill("distribute", { name: "Open the brackets", level: 3, gen: function (r, d) {
    var a = d > 3 && r.yes() ? -r.int(2, 6) : r.int(2, 5 + d), b = d < 3 ? 1 : r.int(1, 5), c = d < 2 ? r.int(1, 9) : nz(r, -9, 9), ans = co(a * b) + sg(a * c);
    return { q: "Write it without brackets.", f: a + "(" + line(b, c) + ")", type: "expr", noBrackets: true, answer: ans, h: ["Think of a rectangle with two parts.", "Multiply **both** parts by " + big(a) + "."],
      worked: ["$" + a + " × " + co(b) + " = " + co(a * b) + "$.", "$" + a + " × " + (c < 0 ? "(" + c + ")" : c) + " = " + a * c + "$.", "Together: $" + ans + "$."], wrong: [{ v: co(a * b) + sg(c), m: "The second part must be multiplied too." }, { v: a * b * c + "x", m: "Keep two parts. Do not melt them together." }] };
  } });

  MQ.skill("eq-one", { name: "One-step equations", level: 3, gen: function (r, d) {
    var x = d < 3 ? r.int(2, 6 + 3 * d) : nz(r, -9, 15), a = r.int(2, 5 + d), k = d < 2 ? r.pick([0, 0, 2]) : r.int(0, 3), f, un, w, bad;
    if (k === 0) { f = "x + " + a + " = " + (x + a); un = "Take away " + a + " on both sides."; w = "x = " + (x + a) + " - " + a; bad = x + 2 * a; }
    else if (k === 1) { f = "x - " + a + " = " + (x - a); un = "Add " + a + " on both sides."; w = "x = " + (x - a) + " + " + a; bad = x - 2 * a; }
    else if (k === 2) { f = co(a) + " = " + a * x; un = "Divide both sides by " + a + "."; w = "x = " + a * x + " ÷ " + a; bad = a * x - a; }
    else { f = "x/" + a + " = " + x; un = "Multiply both sides by " + a + "."; w = "x = " + x + " × " + a; bad = x; x = x * a; }
    return { q: "Find the secret number x.", f: f, answer: x, h: ["What was done to x? Undo it.", un], worked: [un, "$" + w + "$.", "So $x = " + x + "$."], wrong: bad !== x ? [{ v: bad, m: "Do the **opposite**. " + un }] : [] };
  } });

  MQ.skill("eq-two", { name: "Two-step equations", level: 3, gen: function (r, d) {
    var a = r.int(2, 4 + d), x = d < 3 ? r.int(1, 7 + d) : nz(r, -9, 12), b = d < 2 ? r.int(1, 9) : nz(r, -12, 12), c = a * x + b, un = b > 0 ? "Take away " + b + " on both sides." : "Add " + -b + " on both sides.";
    return { q: "Find the secret number x.", f: line(a, b) + " = " + c, answer: x, toy: d < 3 && b > 0 && a <= 5 && c <= 30 ? ["balance", { a: a, b: b, c: 0, d: c }] : null, h: ["Undo the last thing first.", un],
      worked: [un, "$" + co(a) + " = " + (c - b) + "$.", "Divide both sides by " + a + ".", "$x = " + x + "$."], wrong: [{ v: c - b, m: "That is " + a + " x-boxes. Now find **one**." }, { v: c - b - a, m: "Divide by " + a + ". Do not take it away." }].filter(function (w) { return w.v !== x; }) };
  } });

  MQ.skill("eq-both", { name: "x on both sides", level: 3, gen: function (r, d) {
    var c = r.int(1, 2 + d), a = c + r.int(1, 2 + d), x = d < 3 ? r.int(1, 6 + d) : nz(r, -8, 10), b = d < 2 ? r.int(1, 6) : nz(r, -9, 12), e = (a - c) * x + b, k = a - c; if (e === 0) { b += 1; e += 1; } if (b === 0) { b = 2; e = k * x + 2; }
    var un = b > 0 ? "Take away " + b + " on both sides." : "Add " + -b + " on both sides.";
    return { q: "Find x. It hides on both sides.", f: line(a, b) + " = " + line(c, e), answer: x, toy: d < 3 && b > 0 && e > 0 && a <= 5 && e <= 24 ? ["balance", { a: a, b: b, c: c, d: e }] : null, h: ["First remove the smaller pile of x.", "Take away $" + co(c) + "$ on both sides."],
      worked: ["Take away $" + co(c) + "$: $" + line(k, b) + " = " + e + "$.", un, "$" + co(k) + " = " + (e - b) + "$."].concat(k > 1 ? ["Divide by " + k + ": $x = " + x + "$."] : []), wrong: (k > 1 ? [{ v: e - b, m: "Nearly! That is " + k + " x-boxes. Find one." }] : []).filter(function (w) { return w.v !== x; }) };
  } });

  MQ.skill("inequality", { name: "Inequalities", level: 3, gen: function (r, d) {
    var x = r.int(d < 3 ? 1 : -6, 8), a = d < 2 ? 1 : r.int(2, 5), b = nz(r, d < 2 ? 1 : -9, 9), neg = d > 3 && r.yes(), op = r.pick(d < 2 ? ["<", ">"] : ["<", ">", "≤", "≥"]), FL = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" }, A = neg ? -a : a, fin = neg ? FL[op] : op, c = A * x + b;
    var w = [(b > 0 ? "Take away " + b : "Add " + -b) + ": $" + co(A) + " " + op + " " + (c - b) + "$."];
    if (A !== 1) w.push("Divide by " + big(A) + (neg ? ". Minus: turn the sign!" : "."));
    if (A === 1) w.unshift("Do the same on both sides."); else w.push("$x " + fin + " " + x + "$.");
    return { q: "Solve it. Write like this: x > 3", f: line(A, b) + " " + op + " " + c, type: "ineq", answer: "x " + fin + " " + x, h: ["Work like with an equation.", neg ? "Dividing by a negative turns the sign." : "The sign keeps its direction here."], worked: w,
      wrong: [{ v: "x " + FL[fin] + " " + x, m: neg ? "Divided by a negative? Then the sign turns." : "The sign turned. It should stay the same." }, { v: "x " + fin + " " + (c - b), m: "One more step: divide by " + big(A) + "." }].slice(0, A === 1 ? 1 : 2).filter(function (q) { return q.v !== "x " + fin + " " + x; }) };
  } });

  MQ.skill("word-eq", { name: "Stories into equations", level: 3, gen: function (r, d) {
    var a = r.int(2, 5 + d), x = r.int(3, 6 + 2 * d), b = r.int(2, 5 + 3 * d), c = a * x + b, S = r.pick([
      ["A phone plan costs **" + b + " €** plus **" + a + " €** per GB. You pay **" + c + " €**. How many GB?", "GB"],
      ["A guitar lesson costs **" + a + " €**. The book was **" + b + " €**. All together **" + c + " €**. How many lessons?", "lessons"],
      ["You save **" + a + " €** every week. You started with **" + b + " €**. Now you have **" + c + " €**. How many weeks?", "weeks"],
      ["A board weighs **" + b + " g**. Each part weighs **" + a + " g**. Total **" + c + " g**. How many parts?", "parts"]]);
    return { q: S[0], answer: x, h: ["Call the unknown number x.", "Equation: $" + line(a, b) + " = " + c + "$."], worked: ["x is the number of " + S[1] + ".", "$" + line(a, b) + " = " + c + "$.", "Take away " + b + ": $" + co(a) + " = " + a * x + "$.", "Divide by " + a + ": $x = " + x + "$."],
      wrong: [{ v: c - b, m: "Good first step. Now divide by " + a + "." }, { v: Math.floor(c / a), m: "First take away the fixed " + b + "." }].filter(function (w) { return w.v !== x; }) };
  } });

  MQ.skill("point-read", { name: "Read a point", level: 3, gen: function (r, d) {
    var k = d < 2 ? 0 : -6, x = r.int(k, 6), y = r.int(k, 6); if (x === y) x = x === 6 ? 2 : x + 1;
    return { q: "Where is the yellow point?", fig: ["plane", { pts: [[x, y]] }], type: "pair", labels: ["x", "y"], answer: [x, y], h: ["Start at the middle. Walk left or right first.", "x is " + big(x) + ". Now go up or down."], worked: ["Left or right: x is " + big(x) + ".", "Up or down: y is " + big(y) + ".", "The point is $(" + x + ", " + y + ")$."], wrong: [{ v: [y, x], m: "Swapped. **x** goes first: left or right." }, { v: [-x, y], m: "Check left and right. Left is minus." }, { v: [x, -y], m: "Check up and down. Down is minus." }].filter(function (w) { return w.v[0] !== x || w.v[1] !== y; }) };
  } });

  MQ.skill("point-put", { name: "Put a point on the graph", level: 3, gen: function (r, d) {
    var k = d < 2 ? 0 : -5, x = r.int(k, 5), y = r.int(k, 5); if (x === y) x = x === 5 ? 1 : x + 1;
    return { q: "Tap the point $(" + x + ", " + y + ")$.", type: "point", answer: [x, y], h: ["First number: left or right.", "Go " + Math.abs(x) + (x < 0 ? " left" : " right") + ". Then " + Math.abs(y) + (y < 0 ? " down" : " up") + "."], worked: ["Start in the middle.", "Go " + Math.abs(x) + (x < 0 ? " left." : " right."), "Go " + Math.abs(y) + (y < 0 ? " down." : " up.")], wrong: [{ v: [y, x], m: "Swapped. Walk left or right first." }] };
  } });

  MQ.skill("slope", { name: "Slope", level: 3, gen: function (r, d) {
    var run = r.int(1, d < 3 ? 2 : 4), rise = nz(r, d < 2 ? 1 : -4, 4) * (d < 3 ? run : 1), x1 = r.int(-4, 5 - run), lo = Math.max(-5, -5 - rise), y1 = r.int(lo, Math.min(5, 5 - rise)), g = gcd(rise, run), A = [rise / g, run / g], b = y1 - x1 * rise / run;
    return { q: "How steep is this line? Find the slope.", fig: ["plane", { lines: [[rise / run, b]], pts: [[x1, y1], [x1 + run, y1 + rise]], tri: [x1, y1, x1 + run, y1 + rise], quiet: true }], type: "frac", answer: A, h: ["Slope is **rise** divided by **run**.", "The run is " + run + ". The rise is " + big(rise) + "."],
      worked: ["Run: " + run + " to the right.", "Rise: " + big(rise) + (rise < 0 ? " (down)." : " up."), "Slope: $" + rise + "/" + run + "$" + (A[1] !== run ? ", so $" + (A[1] === 1 ? A[0] : A.join("/")) + "$" : "") + "."], wrong: [{ v: [run, rise], m: "Upside down. Rise goes on top." }, { v: [-rise, run], m: "Check the direction. Up is plus, down is minus." }].filter(function (w) { return w.v[0] / w.v[1] !== rise / run; }) };
  } });

  MQ.skill("line-eq", { name: "Read a line", level: 3, gen: function (r, d) {
    var m = nz(r, d < 2 ? 1 : -3, 3), b = nz(r, -4, 4), F = function (p, q) { return "$y = " + line(p, q) + "$"; }; if (m === b) b = b === 4 ? 1 : b + 1 || 1; if (m === b) b = -b;
    var q = MQ.mc(r, [[F(m, b)], [F(b, m), "Swapped. The number with x is the slope."], [F(-m, b), "Check the direction: up or down?"], [F(m, -b), "Look where it crosses the y line."]]);
    q.q = "Which equation makes this line?"; q.fig = ["plane", { lines: [[m, b]], pts: [[0, b]], quiet: true }]; q.h = ["Where does it cross the y line? That is b.", "b is " + big(b) + ". Now go 1 right: how far up?"]; q.worked = ["It crosses y at " + big(b) + ". So b = " + big(b) + ".", "1 step right: " + big(m) + ". So m = " + big(m) + ".", F(m, b) + "."]; return q;
  } });

  MQ.skill("systems", { name: "Two equations, two letters", level: 3, gen: function (r, d) {
    var x = r.int(d < 3 ? 1 : -4, 6), y = r.int(d < 3 ? 1 : -4, 6), a = r.int(2, 2 + d), e1, e2, w, h2;
    if (x === y) y = y === 6 ? 2 : y + 1;
    if (d < 3) { e1 = "x + y = " + (x + y); e2 = "x - y = " + (x - y); h2 = "Add both equations. The y goes away."; w = ["Add both: $2x = " + 2 * x + "$.", "So $x = " + x + "$.", "Put it in: $" + x + " + y = " + (x + y) + "$, so $y = " + y + "$."]; }
    else { var k = y - a * x; e1 = "y = " + line(a, k); e2 = "x + y = " + (x + y); h2 = "Put the first y into the second equation."; w = ["Put y in: $x + " + line(a, k) + " = " + (x + y) + "$.", "Collect: $" + line(a + 1, k) + " = " + (x + y) + "$.", "So $x = " + x + "$.", "Then $y = " + y + "$."]; }
    return { q: "Both must be true. $" + e1 + "$ and $" + e2 + "$", type: "pair", labels: ["x", "y"], answer: [x, y], h: ["Make one letter disappear.", h2], worked: w, wrong: [{ v: [y, x], m: "The letters are swapped. Check them." }] };
  } });
})(typeof window !== "undefined" ? window : globalThis);
