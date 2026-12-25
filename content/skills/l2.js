/* Level 2 skills: order of operations, powers, roots, primes, scientific notation, binary, hex. */
(function (root) {
  "use strict";
  var MQ = root.MQ, gcd = MQ.gcd, big = MQ.big;
  function factors(n) { var o = [], p = 2; while (n > 1) { if (n % p) p++; else { o.push(p); n /= p; } } return o; }

  MQ.skill("order-ops", { name: "Order of operations", level: 2, gen: function (r, d) {
    var a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 6), k = d < 2 ? 0 : r.int(0, Math.min(4, d)), f, s, first, w, bad;
    if (k === 0) { f = a + " + " + b + " × " + c; s = a + b * c; first = "Times comes before plus."; w = ["$" + b + " × " + c + " = " + b * c + "$ first.", "Then $" + a + " + " + b * c + " = " + s + "$."]; bad = (a + b) * c; }
    else if (k === 1) { f = "(" + a + " + " + b + ") × " + c; s = (a + b) * c; first = "Brackets come first."; w = ["Bracket: $" + a + " + " + b + " = " + (a + b) + "$.", "Then $" + (a + b) + " × " + c + " = " + s + "$."]; bad = a + b * c; }
    else if (k === 2) { f = a + " + " + b + "^2"; s = a + b * b; first = "Powers come before plus."; w = ["Power: $" + b + "^2 = " + b * b + "$.", "Then $" + a + " + " + b * b + " = " + s + "$."]; bad = (a + b) * (a + b); }
    else if (k === 3) { f = a * c + " - " + b + " + " + c; s = a * c - b + c; first = "Plus and minus: go from left to right."; w = ["$" + a * c + " - " + b + " = " + (a * c - b) + "$ first.", "Then $" + (a * c - b) + " + " + c + " = " + s + "$."]; bad = a * c - (b + c); }
    else { f = c + " × (" + a + " + " + b + ") - " + b; s = c * (a + b) - b; first = "Brackets, then times, then minus."; w = ["Bracket: $" + a + " + " + b + " = " + (a + b) + "$.", "Times: $" + c + " × " + (a + b) + " = " + c * (a + b) + "$.", "Minus: $" + c * (a + b) + " - " + b + " = " + s + "$."]; bad = c * a + b - b; }
    return { q: "Which step comes first? Then solve it.", f: f + " = □", answer: s, h: ["Brackets, powers, times and divide, plus and minus.", first], worked: w.length < 2 ? w.concat("Done.") : w, wrong: bad !== s ? [{ v: bad, m: "Careful with the order. " + first }] : [] };
  } });

  MQ.skill("powers", { name: "Powers", level: 2, gen: function (r, d) {
    var b = d < 2 ? r.int(2, 6) : r.pick([2, 3, 4, 5, 10]), e = d < 2 ? 2 : b === 2 ? r.int(3, 4 + d) : b === 10 ? r.int(2, 5) : r.int(2, d > 3 && b < 5 ? 4 : 3), s = Math.pow(b, e), l = []; for (var i = 0; i < e; i++) l.push(b);
    return { q: "How big is this power?", f: b + "^" + e + " = □", answer: s, h: ["The small number says how often.", "Write it long: $" + l.join(" × ") + "$."],
      worked: ["Write it long: $" + l.join(" × ") + "$.", "First $" + b + " × " + b + " = " + b * b + "$" + (e > 2 ? ". Then go on" : "") + ".", "Result: " + big(s) + "."],
      wrong: (b * e !== s ? [{ v: b * e, m: "You did times. The small number says **how often**." }] : []).concat([{ v: s * b, m: "One " + b + " too many." }, { v: s / b, m: "One " + b + " too few." }]) };
  } });

  MQ.skill("power-rules", { name: "Power rules", level: 2, gen: function (r, d) {
    var b = r.pick([2, 3, 5, 7, 10]), m = r.int(2, 4 + d), n = r.int(2, 3 + d), k = d < 2 ? 0 : r.int(0, d < 4 ? 1 : 2), f, s, why, w, bad;
    if (k === 0) { f = b + "^" + m + " × " + b + "^" + n; s = m + n; why = "Count all the " + b + "s together."; w = [m + " times and " + n + " times the " + b + ".", "$" + m + " + " + n + " = " + s + "$."]; bad = m * n; }
    else if (k === 1) { m += n; f = b + "^" + m + " / " + b + "^" + n; s = m - n; why = "Bottom " + b + "s cancel top " + b + "s."; w = [m + " on top. " + n + " cancel.", "$" + m + " - " + n + " = " + s + "$."]; bad = m + n; }
    else { f = "(" + b + "^" + m + ")^" + n; s = m * n; why = n + " groups of " + m + " each."; w = [n + " groups with " + m + " each.", "$" + n + " × " + m + " = " + s + "$."]; bad = m + n; }
    return { q: "Write it as one power. What goes in the box?", f: f + " = " + b + "^□", answer: s, h: ["Write a small one long and count.", why], worked: w.concat("So it is $" + b + "^" + s + "$."), wrong: bad !== s ? [{ v: bad, m: "Not this rule here. " + why }] : [] };
  } });

  MQ.skill("roots", { name: "Square roots", level: 2, gen: function (r, d) {
    var a = r.int(2, 4 + 2 * d), n = a * a;
    return { q: "Which number, times itself, makes " + n + "?", f: "sqrt(" + n + ") = □", answer: a, h: ["A square has an area of " + n + ". How long is a side?", "Try $" + (a - 1) + " × " + (a - 1) + " = " + (a - 1) * (a - 1) + "$. Too small."],
      worked: ["Ask: $□ × □ = " + n + "$.", "$" + a + " × " + a + " = " + n + "$.", "So $sqrt(" + n + ") = " + a + "$."], wrong: n / 2 !== a ? [{ v: n / 2, m: "You took half. Look for a number **times itself**." }] : [] };
  } });

  MQ.skill("root-between", { name: "Estimate a root", level: 2, gen: function (r, d) {
    var a = r.int(2, 4 + 2 * d), n = a * a + r.int(1, 2 * a);
    return { q: "$sqrt(" + n + ")$ lies between which two whole numbers?", type: "pair", labels: ["low", "high"], answer: [a, a + 1], h: ["Which square numbers are near " + n + "?", "$" + a + "^2 = " + a * a + "$. What is the next square?"],
      worked: ["$" + a + "^2 = " + a * a + "$. A bit too small.", "$" + (a + 1) + "^2 = " + (a + 1) * (a + 1) + "$. Too big.", "So the root is between " + a + " and " + (a + 1) + "."], wrong: [{ v: [a * a, (a + 1) * (a + 1)], m: "Those are the squares. Now take their roots." }, { v: [a + 1, a], m: "Right numbers. Smaller one first." }] };
  } });

  MQ.skill("prime", { name: "Spot primes", level: 2, gen: function (r, d) {
    var pr = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], cap = [20, 30, 50, 80, 100][d - 1], P = pr.filter(function (p) { return p < cap && p > cap / 5; }), p = r.pick(P), c = [], x;
    while (c.length < 3) { x = r.int(4, cap); if (pr.indexOf(x) < 0 && c.indexOf(x) < 0 && (d < 2 || x % 2 || r.f() < 0.2)) c.push(x); }
    var q = MQ.mc(r, [[String(p)]].concat(c.map(function (n) { var f = factors(n)[0]; return [String(n), n + " is $" + f + " × " + n / f + "$. So it is not prime."]; })));
    q.q = "Which number is **prime**?"; q.h = ["A prime has only two divisors: 1 and itself.", "Test each one with 2, 3, 5 and 7."];
    q.worked = c.map(function (n) { var f = factors(n)[0]; return "$" + n + " = " + f + " × " + n / f + "$. Not prime."; }).concat(p + " has no small divisor. It is prime."); return q;
  } });

  MQ.skill("gcd", { name: "Biggest shared divisor", level: 2, gen: function (r, d) {
    var g = r.int(2, 3 + 2 * d), a = r.int(1, 2 + d), b = r.int(a + 1, a + 2 + d); while (gcd(a, b) > 1) b++;
    if (r.yes()) { var t = a; a = b; b = t; }
    return { q: "What is the **biggest** number that divides both **" + a * g + "** and **" + b * g + "**?", answer: g, h: ["List the divisors of the smaller number.", "Try from big to small: does it divide both?"],
      worked: ["$" + a * g + " = " + g + " × " + a + "$.", "$" + b * g + " = " + g + " × " + b + "$.", a + " and " + b + " share nothing more. So " + g + "."], wrong: [{ v: 1, m: "1 always works. Find a bigger one." }, { v: a * b * g, m: "That is the smallest shared **multiple**." }].concat(g % 2 === 0 && g > 2 ? [{ v: g / 2, m: "It divides both. But a bigger one works too." }] : []) };
  } });

  MQ.skill("lcm", { name: "First shared multiple", level: 2, gen: function (r, d) {
    var a = r.int(2, 4 + d), b = r.int(2, 6 + d); if (a === b) b++; var s = a * b / gcd(a, b), L = Math.max(a, b), l = []; for (var i = 1; i * L <= s; i++) l.push(i * L);
    return { q: "One bus comes every **" + a + "** minutes. One every **" + b + "**. Both are here now. Next time together?", answer: s, h: ["Count in steps of " + L + ".", "Stop when the number also fits " + Math.min(a, b) + "."],
      worked: ["Steps of " + L + ": " + l.slice(0, 8).join(", ") + ".", s + " also divides by " + Math.min(a, b) + ".", "So they meet after " + s + " minutes."], wrong: (a * b !== s ? [{ v: a * b, m: "They meet then too. But they meet earlier!" }] : []).concat({ v: a + b, m: "You added. Look for a number in both lists." }) };
  } });

  MQ.skill("sci-write", { name: "Write scientific notation", level: 2, gen: function (r, d) {
    var m = d < 2 ? r.int(2, 9) : r.int(11, 99) / 10, small = d > 2 && r.yes(), e = small ? -r.int(2, 1 + d) : r.int(3, 4 + d), v = small ? (m / Math.pow(10, -e)).toFixed(-e + 1).replace(/0+$/, "") : big(Math.round(m * Math.pow(10, e)));
    if (m % 1 === 0 && d > 1) m = m + 0.5, v = small ? (m / Math.pow(10, -e)).toFixed(-e + 1) : big(Math.round(m * Math.pow(10, e)));
    return { q: "**" + v + "** = $" + m + " × 10^□$. What is in the box?", answer: e, h: ["How many steps does the point move?", small ? "The number is small. So the power is negative." : "Move from " + m + " until you reach the big number."],
      worked: ["Start at " + m + ".", "Move the point " + Math.abs(e) + " places " + (small ? "left" : "right") + ".", "So the power is " + big(e) + "."], wrong: [{ v: -e, m: small ? "A small number needs a negative power." : "A big number needs a positive power." }, { v: e + 1, m: "One step too many." }, { v: e - 1, m: "One step too few." }] };
  } });

  MQ.skill("sci-read", { name: "Read scientific notation", level: 2, gen: function (r, d) {
    var m = d < 2 ? r.int(2, 9) : r.int(11, 99) / 10, small = d > 3 && r.yes(), e = small ? -r.int(1, 3) : r.int(2, 3 + d), s = +(m * Math.pow(10, e)).toFixed(6);
    return { q: "Write it as a normal number.", f: m + " × 10^" + e + " = □", type: "dec", answer: s, h: ["The power says how many places to move.", "Move " + Math.abs(e) + " places to the " + (small ? "left" : "right") + "."],
      worked: ["Start at " + m + ".", "Move the point " + Math.abs(e) + " places " + (small ? "left" : "right") + ".", "You get " + big(s) + "."], wrong: [{ v: m * 10 * e, m: "10 to the power is not times 10. Move the point." }, { v: +(s * 10).toFixed(7), m: "One zero too many." }, { v: +(s / 10).toFixed(7), m: "One zero too few." }] };
  } });

  function places(n) { var o = [], v = 128; for (; v >= 1; v /= 2) if (n & v) o.push(v); return o; }
  MQ.skill("bin-read", { name: "Read binary", level: 2, gen: function (r, d) {
    var n = r.int([2, 5, 17, 40, 100][d - 1], [7, 15, 31, 127, 255][d - 1]), b = n.toString(2), l = places(n);
    return { q: "Which number is **" + b + "** in binary?", answer: n, h: ["From the right: 1, 2, 4, 8, 16…", "Add the values where you see a 1."],
      worked: ["Values from the right: 1, 2, 4, 8…", "The 1s are worth: " + l.join(", ") + ".", "$" + l.join(" + ") + " = " + n + "$."].slice(l.length > 1 ? 0 : 0), wrong: (+b !== n ? [{ v: +b, m: "That is the normal reading. Here each place **doubles**." }] : []).concat(parseInt(b.split("").reverse().join(""), 2) !== n ? [{ v: parseInt(b.split("").reverse().join(""), 2), m: "You started on the wrong side. The right one is 1." }] : []) };
  } });

  MQ.skill("bin-write", { name: "Write binary", level: 2, gen: function (r, d) {
    var n = r.int([2, 5, 17, 40, 100][d - 1], [7, 15, 31, 127, 255][d - 1]), b = n.toString(2), l = places(n), rv = b.split("").reverse().join("").replace(/^0+/, "");
    return { q: "Write **" + n + "** in binary.", type: "str", answer: b, h: ["Find the biggest value that fits: 1, 2, 4, 8…", l[0] + " fits. Then " + (n - l[0]) + " is left."],
      worked: ["$" + n + " = " + l.join(" + ") + "$.", "Write 1 for each value you use. 0 for the others.", n + " is " + b + "."], wrong: rv !== b ? [{ v: rv, m: "Turned around. The biggest value goes left." }] : [] };
  } });

  MQ.skill("hex", { name: "Hex numbers", level: 2, gen: function (r, d) {
    var n = d < 2 ? r.int(10, 15) : r.int(16, d < 4 ? 99 : 255), h = n.toString(16).toUpperCase(), toHex = r.yes(), hi = n >> 4, lo = n & 15, key = "A=10, B=11, C=12, D=13, E=14, F=15";
    if (toHex) return { q: "Write **" + n + "** as hex.", type: "str", answer: h, h: [key + ".", "How many 16s fit into " + n + "?"], worked: ["$" + n + " = " + hi + " × 16 + " + lo + "$.", (hi ? hi + " is " + hi.toString(16).toUpperCase() + ". " : "") + lo + " is " + lo.toString(16).toUpperCase() + ".", n + " is " + h + " in hex."], wrong: hi && String(hi) + lo !== h ? [{ v: String(hi) + lo, m: "Right idea! Now use letters from 10 on." }] : [] };
    return { q: "Which number is hex **" + h + "**?", answer: n, h: [key + ".", "Left place is worth 16. Right place is 1."], worked: ["Left: " + hi + ". Right: " + lo + ".", "$" + hi + " × 16 + " + lo + " = " + n + "$.", "Hex " + h + " is " + n + "."], wrong: [{ v: hi + lo, m: "The left place is worth 16." }, { v: hi * 10 + lo, m: "The left place is worth 16, not 10." }].filter(function (w) { return w.v !== n; }) };
  } });
})(typeof window !== "undefined" ? window : globalThis);
