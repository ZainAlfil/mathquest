/* Level 4 skills: functions, polynomials, quadratics, growth, logarithms, sequences. */
(function (root) {
  "use strict";
  var MQ = root.MQ, big = MQ.big;
  function sg(v) { return v < 0 ? " - " + -v : " + " + v; }
  function co(m, l) { return (m === 1 ? "" : m === -1 ? "-" : m) + l; }
  function poly(a, b, c) { return co(a, "x^2") + (b ? (b < 0 ? " - " : " + ") + co(Math.abs(b), "x") : "") + (c ? sg(c) : ""); }
  function br(v) { return "(x" + sg(v) + ")"; }
  function par(v) { return v < 0 ? "(" + v + ")" : String(v); }
  function nz(r, a, b) { var x; do x = r.int(a, b); while (!x); return x; }
  function two(r, k) { var p = nz(r, -k, k), q; do q = nz(r, -k, k); while (q === p || q === -p); return p < q ? [p, q] : [q, p]; }
  function no(ok) { return function (w) { return JSON.stringify(w.v) !== JSON.stringify(ok); }; }

  MQ.skill("fn-eval", { name: "Use a function", level: 4, gen: function (r, d) {
    var a = r.int(2, 4 + d), b = nz(r, d < 2 ? 1 : -9, 9), x = d < 3 ? r.int(1, 6) : nz(r, -5, 7), sq = d > 2 && r.yes(), s, f; if (sq) a = 1; s = sq ? x * x + b : a * x + b; f = sq ? "x^2" + sg(b) : co(a, "x") + sg(b);
    return { q: "The machine: $f(x) = " + f + "$. How much is $f(" + x + ")$?", answer: s, h: ["Put " + big(x) + " in for every x.", sq ? "First $" + par(x) + "^2 = " + x * x + "$." : "First $" + a + " × " + par(x) + " = " + a * x + "$."],
      worked: ["In goes " + big(x) + ".", sq ? "$" + par(x) + "^2 = " + x * x + "$." : "$" + a + " × " + par(x) + " = " + a * x + "$.", "$" + (sq ? x * x : a * x) + sg(b) + " = " + s + "$."], wrong: [{ v: sq ? 2 * x + b : a + x + b, m: sq ? "Squared means times itself. Not times 2." : "No sign between means times." }, { v: s - b, m: "Good start. The last step of the machine is missing." }] };
  } });

  MQ.skill("fn-rule", { name: "Find the rule", level: 4, gen: function (r, d) {
    var a = r.int(d < 2 ? 1 : 2, 3 + d), b = nz(r, d < 2 ? 1 : -6, 9), sq = d > 3 && r.yes(), F = function (x) { return sq ? x * x + b : a * x + b; }, ans = sq ? "x^2" + sg(b) : co(a, "x") + sg(b), rows = [0, 1, 2, 3].map(function (x) { return [String(x), String(F(x))]; });
    return { q: "What does the machine do with x?", fig: ["table", { head: ["in: x", "out"], rows: rows }], type: "expr", answer: ans, h: ["Look at x = 0 first. That is the plain number.", sq ? "The steps grow: 1, 3, 5. That smells like $x^2$." : "Each step adds " + a + ". So it is times " + a + "."],
      worked: ["For x = 0 you get " + big(b) + ".", sq ? "The steps are 1, 3, 5. So it is $x^2$." : "Each step adds " + a + ". So $" + co(a, "x") + "$.", "The rule is $" + ans + "$."], wrong: [{ v: sq ? "x^2" : co(a, "x"), m: "Test it with x = 0. Something is missing." }, { v: co(b, "x") + sg(sq ? 1 : a), m: "Swapped. The step goes with x." }] };
  } });

  MQ.skill("expand", { name: "Multiply two brackets", level: 4, gen: function (r, d) {
    var k = 3 + d, a = d < 3 ? r.int(1, k) : nz(r, -k, k), b = d < 3 ? r.int(1, k) : nz(r, -k, k), ans = poly(1, a + b, a * b);
    return { q: "Write it without brackets.", f: br(a) + br(b), fig: d < 3 ? ["area", { cols: [["x", 5], [String(a), 3]], rows: [["x", 3], [String(b), 2]] }] : null, type: "expr", noBrackets: true, answer: ans, h: ["Draw a rectangle. It has 4 parts.", "The parts: $x^2$, $" + co(a, "x") + "$, $" + co(b, "x") + "$ and $" + a * b + "$."],
      worked: ["x times x is $x^2$.", "The strips: $" + co(a, "x") + "$ and $" + co(b, "x") + "$.", "The corner: $" + par(a) + " × " + par(b) + " = " + a * b + "$.", "Together: $" + ans + "$."], wrong: [{ v: "x^2" + sg(a * b), m: "Two parts are missing: the x strips in the middle." }, { v: poly(1, a * b, a + b), m: "Swapped. Add for the middle, multiply for the end." }] };
  } });

  MQ.skill("degree", { name: "Degree of a polynomial", level: 4, gen: function (r, d) {
    var n = r.int(2, 3 + d), e = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7].filter(function (k) { return k < n; })).slice(0, r.int(1, 2)).concat(n); e = r.shuffle(e);
    var f = e.map(function (k, i) { var c = r.int(2, 9); return (i ? r.pick([" + ", " - "]) : "") + (k === 0 ? c : k === 1 ? c + "x" : c + "x^" + k); }).join("");
    return { q: "What is the degree?", f: f, answer: n, h: ["Look only at the small numbers up high.", "The biggest one wins. The order does not matter."], worked: ["Look at every power of x.", "The highest power is $x^" + n + "$.", "So the degree is " + n + "."], wrong: [{ v: e[0], m: "That is only the first one. Look at all of them." }, { v: n + 1, m: "Look at the powers. Do not count the terms." }, { v: e.length, m: "Do not count the terms. Find the highest power." }] };
  } });

  MQ.skill("factor", { name: "Factoring", level: 4, gen: function (r, d) {
    var k = 3 + d, a = d < 3 ? r.int(1, k) : nz(r, -k, k), b = d < 3 ? r.int(1, k) : nz(r, -k, k), t; if (a > b) { t = a; a = b; b = t; } if (a === -b) b++;
    var s = a + b, p = a * b;
    return { q: "$" + poly(1, s, p) + "$ is $(x + □)(x + □)$. Which two numbers?", type: "pair", labels: ["smaller", "bigger"], answer: [a, b], h: ["Times they make " + big(p) + ". Plus they make " + big(s) + ".", "List pairs that multiply to " + big(p) + "."],
      worked: ["We need: times " + big(p) + ", plus " + big(s) + ".", "$" + par(a) + " × " + par(b) + " = " + p + "$. Good.", "$" + par(a) + " + " + par(b) + " = " + s + "$. Good.", "So $" + br(a) + br(b) + "$."], wrong: [{ v: [-b, -a], m: "Times fits. But the sum has the wrong sign." }, { v: [b, a], m: "Right numbers. Smaller one first." }].concat(p > 0 ? [{ v: [1, p], m: "Times fits. Now check plus." }] : []) };
  } });

  MQ.skill("quad-zeros", { name: "Zeros of a parabola", level: 4, gen: function (r, d) {
    var z = two(r, d < 2 ? 4 : 3 + d), f = br(-z[0]) + br(-z[1]);
    return { q: "Where does this curve cross the x-axis?", f: "y = " + f, fig: d < 2 ? ["plane", { curves: [[f]] }] : null, type: "pair", labels: ["smaller x", "bigger x"], answer: z, zeros: f, h: ["On the x-axis y is 0. When is a product 0?", "One bracket must be 0. Start with $x" + sg(-z[0]) + " = 0$."],
      worked: ["A product is 0 when one part is 0.", "$x" + sg(-z[0]) + " = 0$ gives $x = " + z[0] + "$.", "$x" + sg(-z[1]) + " = 0$ gives $x = " + z[1] + "$."], wrong: [{ v: [-z[1], -z[0]], m: "Turn the signs. The bracket must become 0." }, { v: [z[1], z[0]], m: "Right numbers. Smaller one first." }] };
  } });

  MQ.skill("vertex", { name: "Turning point", level: 4, gen: function (r, d) {
    var h = nz(r, d < 2 ? 1 : -5, 5), k = nz(r, d < 2 ? 1 : -6, 6), m = d > 2 && r.yes(), f = (m ? "-" : "") + "(x" + sg(-h) + ")^2" + sg(k); if (h === k) { k = k === 6 ? 2 : k + 1 || 1; f = (m ? "-" : "") + "(x" + sg(-h) + ")^2" + sg(k); }
    return { q: "Where does the parabola turn?", f: "y = " + f, type: "pair", labels: ["x", "y"], answer: [h, k], h: ["A square is never below 0. When is it exactly 0?", "The bracket is 0 for x = " + big(h) + "."], worked: ["The bracket is 0 when x = " + big(h) + ".", "Then only " + big(k) + " is left. So y = " + big(k) + ".", "It turns at $(" + h + ", " + k + ")$." + (m ? " That is the top." : " That is the bottom.")],
      wrong: [{ v: [-h, k], m: "Turn the sign of x. The bracket must become 0." }, { v: [k, h], m: "Swapped. x comes from the bracket." }].filter(no([h, k])) };
  } });

  MQ.skill("discriminant", { name: "How many answers?", level: 4, gen: function (r, d) {
    var a = d < 3 ? 1 : r.int(1, 3), b = nz(r, d < 2 ? 1 : -6, 6), c = nz(r, d < 2 ? 1 : -5, 6), D, p; if (r.f() < 0.3) { a = 1; b = 2 * nz(r, -4, 4); c = b * b / 4; } D = b * b - 4 * a * c;
    var F = poly(a, b, c) + " = 0", w = ["$a = " + a + "$, $b = " + b + "$, $c = " + c + "$.", "$" + par(b) + "^2 - 4 × " + a + " × " + par(c) + " = " + D + "$.", D > 0 ? "Above 0: two answers." : D ? "Below 0: no answer." : "Exactly 0: one answer."];
    if (d % 2) return { q: "How big is $b^2 - 4a c$?", f: F, answer: D, h: ["First read a, b and c.", "$b^2 = " + b * b + "$ and $4a c = " + par(4 * a * c) + "$."], worked: w, wrong: [{ v: b * b + 4 * a * c, m: "Careful with the sign before $4a c$." }, { v: 2 * b - 4 * a * c, m: "$b^2$ means b times b." }, { v: b * b - a * c, m: "The 4 is missing." }] };
    p = MQ.mc(r, [[D > 0 ? "2" : D ? "0" : "1"], [D > 0 ? "1" : "2", "$b^2 - 4a c$ is " + big(D) + ". Look at its sign."], [D < 0 ? "1" : "0", "$b^2 - 4a c$ is " + big(D) + ". Look at its sign."]]); p.q = "How many answers does it have?"; p.f = F; p.h = ["Work out $b^2 - 4a c$.", "Above 0: two. Exactly 0: one. Below 0: none."]; p.worked = w; return p;
  } });

  MQ.skill("quad-solve", { name: "The quadratic formula", level: 4, gen: function (r, d) {
    var z = d < 2 ? [-r.int(4, 6), -r.int(1, 3)] : two(r, 2 + d), a = d > 3 ? 2 : 1, b = -a * (z[0] + z[1]), c = a * z[0] * z[1], D = b * b - 4 * a * c, q = Math.sqrt(D), F = poly(a, b, c);
    return { q: "Find both answers for x.", f: F + " = 0", type: "pair", labels: ["smaller x", "bigger x"], answer: z, zeros: F, h: ["$a = " + a + "$, $b = " + b + "$, $c = " + c + "$. Use the formula.", "Under the root: $" + par(b) + "^2 - 4 × " + a + " × " + par(c) + " = " + D + "$."],
      worked: ["Under the root: " + D + ". The root is " + q + ".", "$x = (" + -b + " ± " + q + ")/" + 2 * a + "$.", "Minus: $(" + -b + " - " + q + ")/" + 2 * a + " = " + z[0] + "$.", "Plus: $(" + -b + " + " + q + ")/" + 2 * a + " = " + z[1] + "$."], wrong: [{ v: [-z[1], -z[0]], m: "The formula starts with **minus** b. Check that sign." }, { v: [z[1], z[0]], m: "Right numbers. Smaller one first." }, { v: [z[0] * 2 * a, z[1] * 2 * a], m: "Now divide by $2a$." }] };
  } });

  MQ.skill("growth", { name: "Exponential growth", level: 4, gen: function (r, d) {
    if (d > 3) { var K = r.pick([100, 200, 400, 500, 1000]), p = r.pick([10, 20, 50]), g = 1 + p / 100, e = Math.round(K * g * g * 100) / 100;
      return { q: "You have " + K + " €. It grows by " + p + "% each year. After 2 years?", type: "dec", answer: e, h: ["Plus " + p + "% means times " + g + ".", "After year 1: $" + K + " × " + g + " = " + Math.round(K * g) + "$."], worked: ["Year 1: $" + K + " × " + g + " = " + Math.round(K * g) + "$.", "Year 2: $" + Math.round(K * g) + " × " + g + " = " + e + "$.", "Year 2 grows more. The interest earns interest."], wrong: [{ v: K + 2 * K * p / 100, m: "In year 2 you grow from the **new** amount." }, { v: Math.round(K * g), m: "That is after 1 year. One more!" }] }; }
    var s = r.pick(d < 2 ? [1, 2, 3, 5] : [3, 4, 5, 10, 20]), k = d < 2 ? 2 : r.pick([2, 3, 10]), n = r.int(2, k === 2 ? 4 + d : 3), v = s * Math.pow(k, n);
    return { q: "Start with " + s + ". Every day it is times " + k + ". After " + n + " days?", f: s + " × " + k + "^" + n + " = □", answer: v, h: ["Multiply by " + k + " again and again. " + n + " times.", "$" + k + "^" + n + " = " + Math.pow(k, n) + "$. Now times " + s + "."], worked: [n + " times the factor " + k + ".", "$" + k + "^" + n + " = " + Math.pow(k, n) + "$.", "$" + s + " × " + Math.pow(k, n) + " = " + v + "$."], wrong: [{ v: s * k * n, m: "It multiplies **every** day. Use a power." }, { v: v / k, m: "One day too few." }, { v: v * k, m: "One day too many." }] };
  } });

  MQ.skill("half-life", { name: "Half-life", level: 4, gen: function (r, d) {
    var n = r.int(1 + (d > 1), 1 + d), h = r.pick([2, 3, 5, 10]), e = r.int(1, 9) * (d < 3 ? 5 : 3), s = e * Math.pow(2, n), l = [s]; while (l.length <= n) l.push(l[l.length - 1] / 2);
    return { q: "Now: " + s + " mg. Every " + h + " hours half is gone. After " + n * h + " hours?", answer: e, h: ["How often does it halve? $" + n * h + " ÷ " + h + "$.", "It halves " + n + " times. Start with $" + s + " ÷ 2$."], worked: ["$" + n * h + " ÷ " + h + " = " + n + "$. So halve " + n + " times.", l.join(", ") + ".", big(e) + " mg are left."], wrong: [{ v: s / 2, m: "That is only the first half-life." }, { v: s - e, m: "That is what is gone. What is left?" }, { v: 0, m: "Half of the rest always stays." }].filter(no(e)) };
  } });

  MQ.skill("log", { name: "Logarithms", level: 4, gen: function (r, d) {
    var b = r.pick(d < 2 ? [2, 10] : d < 4 ? [2, 3, 10] : [2, 3, 4, 5, 10]), n = r.int(d > 2 ? 2 : 1, b === 2 ? 5 + d : b === 10 ? 3 + Math.min(d, 3) : 4), v = Math.pow(b, n), l = []; for (var i = 0; i < n; i++) l.push(b);
    return { q: "How often do you multiply " + b + " to get " + big(v) + "?", f: "log_" + b + "(" + v + ") = □", answer: n, h: ["Ask: $" + b + "^□ = " + v + "$.", b === 10 ? "Count the zeros." : "Start with " + b + ". Multiply and count."], worked: ["$" + l.join(" × ") + " = " + v + "$.", "That is " + n + " times the number " + b + ".", "So $log_" + b + "(" + v + ") = " + n + "$."], wrong: [{ v: v / b, m: "You divided. Count how **often** you multiply." }, { v: n + 1, m: "One too many. Count again." }, { v: n - 1, m: "One too few. Count again." }] };
  } });

  MQ.skill("bits", { name: "How many bits?", level: 4, gen: function (r, d) {
    var n = r.int(2 + (d > 2), 4 + d), N = d < 3 ? Math.pow(2, n) : r.int(Math.pow(2, n - 1) + 1, Math.pow(2, n)), lo = Math.pow(2, n - 1);
    return { q: "You need codes for " + N + " things. How many bits at least?", answer: n, h: ["1 bit: 2 codes. 2 bits: 4 codes. Go on.", "$2^" + (n - 1) + " = " + lo + "$ is too small."], worked: ["$2^" + (n - 1) + " = " + lo + "$. Not enough.", "$2^" + n + " = " + 2 * lo + "$. That is enough for " + N + ".", "So you need " + n + " bits."], wrong: [{ v: n - 1, m: "Not enough codes. One more bit." }, { v: n + 1, m: "It works. But fewer bits are enough." }, { v: N, m: "Each bit **doubles** the codes. You need far fewer." }] };
  } });

  MQ.skill("seq-add", { name: "Sequences that add", level: 4, gen: function (r, d) {
    var a = r.int(1, 5 + d), s = d > 3 && r.yes() ? -r.int(2, 5) : r.int(2, 3 + d), n = d < 2 ? 6 : r.int(8, 10 + 5 * d), v = a + (n - 1) * s, l = [0, 1, 2, 3].map(function (i) { return big(a + i * s); });
    return { q: "**" + l.join(", ") + ", …** What is number " + n + " in this row?", answer: v, h: ["What happens at each step?", "From number 1 to number " + n + " are " + (n - 1) + " steps of " + big(s) + "."], worked: ["Each step: " + (s > 0 ? "plus " + s : "minus " + -s) + ".", (n - 1) + " steps: $" + (n - 1) + " × " + par(s) + " = " + (n - 1) * s + "$.", "$" + a + (s < 0 ? " - " : " + ") + Math.abs((n - 1) * s) + " = " + v + "$."], wrong: [{ v: a + n * s, m: "One step too many. The first number needs no step." }, { v: n * s, m: "Do not forget the start number." }] };
  } });

  MQ.skill("seq-times", { name: "Sequences that multiply", level: 4, gen: function (r, d) {
    var a = r.int(1, 3 + d), k = r.pick(d < 3 ? [2, 10] : [2, 3, 4]), n = r.int(5, d < 3 ? 6 : 7), v = a * Math.pow(k, n - 1), l = [0, 1, 2].map(function (i) { return a * Math.pow(k, i); });
    return { q: "**" + l.map(big).join(", ") + ", …** What is number " + n + " in this row?", answer: v, h: ["Divide a number by the one before it.", "Each step is times " + k + ". There are " + (n - 1) + " steps."], worked: ["Each step: times " + k + ".", (n - 1) + " steps: $" + k + "^" + (n - 1) + " = " + Math.pow(k, n - 1) + "$.", "$" + a + " × " + Math.pow(k, n - 1) + " = " + v + "$."], wrong: [{ v: a + (n - 1) * (l[1] - l[0]), m: "The steps grow. It is times, not plus." }, { v: v * k, m: "One step too many." }, { v: v / k, m: "One step too few." }] };
  } });

  MQ.skill("sum", { name: "Add up a series", level: 4, gen: function (r, d) {
    var k = d < 4 ? 1 : r.int(2, 4), n = d < 2 ? r.pick([4, 6, 8]) : 2 * r.int(4, 5 * d), s = k * n * (n + 1) / 2, e = co(k, "k");
    return { q: d < 3 ? "Add all whole numbers from 1 to " + n + "." : "How much is this sum?", f: d < 3 ? null : "Σ(k=1, " + n + ", " + e + ") = □", answer: s, h: ["Pair the first with the last. Then go inward.", "Each pair makes " + k * (n + 1) + ". There are " + n / 2 + " pairs."], worked: ["First plus last: $" + k + " + " + k * n + " = " + k * (n + 1) + "$.", n + " numbers make " + n / 2 + " pairs.", "$" + n / 2 + " × " + k * (n + 1) + " = " + s + "$."], wrong: [{ v: k * n * (n + 1), m: "Twice too much. There are only " + n / 2 + " pairs." }, { v: k * n, m: "That is only the last number." }] };
  } });
})(typeof window !== "undefined" ? window : globalThis);
