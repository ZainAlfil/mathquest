/* Level 1 skills: fractions, decimals, percent, ratio. */
(function (root) {
  "use strict";
  var MQ = root.MQ, gcd = MQ.gcd;
  function lcm(a, b) { return a * b / gcd(a, b); }
  function eur(v) { return (Math.round(v * 100) / 100).toFixed(2) + " €"; }
  function rd(v, p) { var k = Math.pow(10, p); return Math.round(v * k) / k; }
  function red(a, b) { var g = gcd(a, b); return [a / g, b / g]; }

  MQ.skill("frac-name", { name: "Read a fraction", level: 1, gen: function (r, d) {
    var b = r.int(2, 4 + d), a = r.int(1, b - 1);
    return { q: "Which part is coloured? Write a fraction.", fig: [r.yes() ? "pizzaq" : "barq", { n: a, d: b }], type: "frac", answer: [a, b],
      h: ["Count all the equal pieces first.", "There are " + b + " pieces in all. That goes at the bottom."],
      worked: ["All pieces: " + b + ". That is the bottom.", "Coloured pieces: " + a + ". That is the top.", "The fraction is $" + a + "/" + b + "$."],
      wrong: [{ v: [b, a], m: "Upside down! All pieces go at the bottom." }, { v: [a, b - a === 0 ? 1 : b - a], m: "Count **all** pieces for the bottom, not only the empty ones." }, { v: [b - a, b], m: "Those are the empty pieces. Count the coloured ones." }].filter(function (w) { return Math.abs(w.v[0] / w.v[1] - a / b) > 1e-9; }) };
  } });

  MQ.skill("frac-equiv", { name: "Same amount, new name", level: 1, gen: function (r, d) {
    var b = r.int(2, 4 + d), a = r.int(1, b - 1), k = r.int(2, 2 + d);
    return { q: "Fill the box. Same amount!", f: a + "/" + b + " = □/" + b * k, answer: a * k,
      h: ["What happened to the bottom? $" + b + " → " + b * k + "$", "The bottom was multiplied by " + k + ". Do the same on top."],
      worked: ["$" + b + " × " + k + " = " + b * k + "$.", "Each piece was cut into " + k + ".", "Top: $" + a + " × " + k + " = " + a * k + "$."],
      wrong: [{ v: a + b * k - b, m: "You added the same number. Fractions need **times**." }, { v: a, m: "The pieces got smaller. So you need more of them." }] };
  } });

  MQ.skill("frac-simplify", { name: "Simplify fractions", level: 1, gen: function (r, d) {
    var b = r.int(2, 5 + d), a = r.int(1, b - 1), q = red(a, b), k = r.int(2, 2 + d), A = q[0] * k, D = q[1] * k;
    return { q: "Make it as simple as you can.", f: A + "/" + D, type: "frac", simplify: true, answer: q,
      h: ["Which number divides both " + A + " and " + D + "?", "Both can be divided by " + k + "."],
      worked: ["Divide the top: $" + A + " ÷ " + k + " = " + q[0] + "$.", "Divide the bottom: $" + D + " ÷ " + k + " = " + q[1] + "$.", "So $" + A + "/" + D + " = " + q[0] + "/" + q[1] + "$."],
      wrong: [{ v: [A, q[1]], m: "Divide the top **and** the bottom." }, { v: [q[0], D], m: "Divide the top **and** the bottom." }] };
  } });

  MQ.skill("frac-compare", { name: "Which fraction is bigger?", level: 1, gen: function (r, d) {
    var a, b, c, e, t = 0; do { b = r.int(2, 4 + d); e = d < 2 ? b : r.int(2, 5 + d); a = r.int(1, b - 1 || 1); c = r.int(1, e - 1 || 1); } while (Math.abs(a / b - c / e) < 0.03 && ++t < 200);
    if (a / b === c / e) { a = 1; b = 2; c = 2; e = 3; }
    var F1 = "$" + a + "/" + b + "$", F2 = "$" + c + "/" + e + "$", L = lcm(b, e), big = a / b > c / e ? F1 : F2, sm = big === F1 ? F2 : F1;
    var p = MQ.mc(r, [[big], [sm, "Draw two bars. This one is shorter."], ["They are the same", "Close, but not equal. Draw two bars."]]);
    p.q = "Which one is **bigger**: " + F1 + " or " + F2 + "?"; p.h = ["Draw both as bars of the same length.", "Make the bottoms equal: use " + L + "."];
    p.worked = b === e ? ["The pieces have the same size.", "So compare the tops: " + a + " and " + c + ".", big + " has more."] : ["$" + a + "/" + b + " = " + a * L / b + "/" + L + "$.", "$" + c + "/" + e + " = " + c * L / e + "/" + L + "$.", "Same pieces now. " + big + " has more."];
    return p;
  } });

  MQ.skill("frac-add", { name: "Add and subtract fractions", level: 1, gen: function (r, d) {
    var b, e, a, c, sub;
    if (d === 1) { b = e = r.int(3, 9); a = r.int(1, b - 2); c = r.int(1, b - a); sub = false; }
    else { b = r.int(2, 3 + d); e = d === 2 ? b * r.int(2, 3) : r.int(2, 4 + d); if (b === e) e = b + 1; a = r.int(1, b - 1 || 1); c = r.int(1, e - 1 || 1); sub = d > 2 && r.yes() && a / b > c / e; }
    var L = lcm(b, e), A = a * L / b, D = c * L / e, s = sub ? A - D : A + D, op = sub ? "-" : "+", ans = red(s, L), bad = sub ? null : [a + c, b + e];
    return { q: sub ? "Subtract the fractions." : "Add the fractions.", f: a + "/" + b + " " + op + " " + c + "/" + e + " = □", type: "frac", answer: ans,
      h: [b === e ? "The pieces have the same size. Count them." : "The pieces must have the same size first.", b === e ? "The bottom stays " + b + "." : "Cut both into pieces of size $1/" + L + "$."],
      worked: (b === e ? [] : ["$" + a + "/" + b + " = " + A + "/" + L + "$ and $" + c + "/" + e + " = " + D + "/" + L + "$."]).concat(["Now the tops: $" + A + " " + op + " " + D + " = " + s + "$.", "Bottoms stay the same: $" + s + "/" + L + "$."], ans[1] !== L ? ["Simpler: $" + ans[0] + "/" + ans[1] + "$."] : []),
      wrong: (bad ? [{ v: bad, m: "You added the bottoms too. Bottoms stay the same. Look at the pizza." }] : []).concat(b !== e ? [{ v: [sub ? Math.abs(a - c) : a + c, L], m: "Good bottom! The tops must change too." }] : []).filter(function (w) { return Math.abs(w.v[0] / w.v[1] - s / L) > 1e-9; }) };
  } });

  MQ.skill("frac-mul", { name: "Multiply fractions", level: 1, gen: function (r, d) {
    var b = r.int(2, 3 + d), e = r.int(2, 3 + d), a = r.int(1, d < 3 ? 1 : b - 1), c = r.int(1, e - 1), s = red(a * c, b * e);
    return { q: "Find $" + a + "/" + b + "$ **of** $" + c + "/" + e + "$.", f: a + "/" + b + " × " + c + "/" + e + " = □", type: "frac", answer: s,
      h: ["Draw a square. Cut it both ways.", "All little boxes: $" + b + " × " + e + " = " + b * e + "$."],
      worked: ["Tops: $" + a + " × " + c + " = " + a * c + "$.", "Bottoms: $" + b + " × " + e + " = " + b * e + "$.", "Result: $" + a * c + "/" + b * e + "$" + (s[1] !== b * e ? ", or $" + s.join("/") + "$" : "") + "."],
      wrong: [{ v: [a + c, b + e], m: "You added. **Of** means times." }, { v: [a * c, b + e], m: "Multiply the bottoms too." }].filter(function (w) { return Math.abs(w.v[0] / w.v[1] - s[0] / s[1]) > 1e-9; }) };
  } });

  MQ.skill("frac-div", { name: "Divide fractions", level: 1, gen: function (r, d) {
    var e = r.int(2, 3 + d), c = d < 3 ? 1 : r.int(1, e - 1), b = d < 2 ? 1 : r.int(2, 3 + d), a = d < 2 ? r.int(2, 6) : r.int(1, b - 1 || 1), s = red(a * e, b * c), A = b === 1 ? String(a) : a + "/" + b;
    return { q: "How many times does $" + c + "/" + e + "$ fit into $" + A + "$?", f: A + " ÷ " + c + "/" + e + " = □", type: "frac", answer: s,
      h: ["How many $1/" + e + "$ pieces are in 1 whole?", "Flip the second one: $" + e + "/" + c + "$. Then multiply."],
      worked: ["1 whole holds " + e + " pieces of $1/" + e + "$.", "So flip: $" + A + " × " + e + "/" + c + "$.", "Tops and bottoms: $" + a * e + "/" + b * c + "$" + (s[1] === 1 ? ", so " + s[0] : s[1] !== b * c ? ", or $" + s.join("/") + "$" : "") + "."],
      wrong: [{ v: [a * c, b * e], m: "You multiplied. Flip the second fraction first." }, { v: [b * c, a * e], m: "You flipped the first one. Flip the **second**." }].filter(function (w) { return Math.abs(w.v[0] / w.v[1] - s[0] / s[1]) > 1e-9; }) };
  } });

  MQ.skill("dec-order", { name: "Compare decimals", level: 1, gen: function (r, d) {
    var w = d > 2 ? r.int(0, 9) : 0, a = [], t; // mix one-place and two-place decimals: 0.5 vs 0.35
    while (a.length < 3) { t = a.length % 2 === 0 ? w + r.int(1, 9) / 10 : w + r.int(11, 99) / 100; t = rd(t, 2); if (a.indexOf(t) < 0) a.push(t); }
    if (d > 3) a[2] = rd(a[2] + r.int(1, 9) / 1000, 3);
    var s = a.slice().sort(function (p, q) { return p - q; }), ix = function (l) { return l.map(function (v) { return a.indexOf(v); }); };
    return { q: "Put them in order. **Smallest first.**", type: "order", items: a.map(String), answer: ix(s),
      h: ["Longer does not mean bigger here.", "Look at the first place after the point."],
      worked: ["Compare place by place, from the left.", "Fill gaps with zeros: 0.5 is 0.50.", "Order: " + s.join(", ") + "."], wrong: [{ v: ix(s.slice().reverse()), m: "Right order, wrong way round. Smallest goes first." }] };
  } });

  MQ.skill("dec-add", { name: "Money maths", level: 1, gen: function (r, d) {
    var a = r.int(d > 2 ? 200 : 50, [300, 500, 999, 2500, 5000][d - 1]) / 100, b = r.int(20, Math.floor(a * 100) - 10) / 100; if (d < 2) { a = rd(Math.round(a * 10) / 10, 1); b = rd(Math.max(0.1, Math.round(b * 10) / 10), 1); }
    var sub = r.yes(), s = rd(sub ? a - b : a + b, 2); if (sub && s <= 0) { sub = false; s = rd(a + b, 2); }
    return { q: sub ? "You have **" + eur(a) + "**. You pay **" + eur(b) + "**. What is left?" : "Milk **" + eur(a) + "** and bread **" + eur(b) + "**. Together?", type: "dec", answer: s, est: [Math.round(s / 3), Math.round(s) || 1, Math.round(s * 3) + 2],
      h: ["Put the points under each other.", "Whole euros first. Then the cents."],
      worked: ["Euros: " + Math.floor(a) + " and " + Math.floor(b) + ".", "Cents: " + Math.round(a * 100 % 100) + " and " + Math.round(b * 100 % 100) + ".", "$" + a + (sub ? " - " : " + ") + b + " = " + s + "$."],
      wrong: [{ v: rd(s + 1, 2), m: "1 € too much. Check the cents again." }, { v: rd(s - 1, 2), m: "1 € too little. 100 cents make 1 €." }] };
  } });

  MQ.skill("dec-shift", { name: "Times 10, divide by 10", level: 1, gen: function (r, d) {
    var k = r.pick(d < 2 ? [10] : d < 4 ? [10, 100] : [10, 100, 1000]), mul = r.yes(), a = d < 3 ? r.int(11, 99) / 10 : r.int(101, 999) / 100, p = Math.log10(k), s = rd(mul ? a * k : a / k, 6);
    return { q: "Move the digits.", f: a + (mul ? " × " : " ÷ ") + k + " = □", type: "dec", answer: s,
      h: [mul ? "Times makes it bigger." : "Divide makes it smaller.", k + " has " + p + " zero" + (p > 1 ? "s" : "") + ". Move " + p + " place" + (p > 1 ? "s" : "") + "."],
      worked: ["$" + k + "$ has " + p + " zero" + (p > 1 ? "s" : "") + ".", "Each digit moves " + p + " to the " + (mul ? "left" : "right") + ".", "$" + a + (mul ? " × " : " ÷ ") + k + " = " + s + "$."],
      wrong: [{ v: rd(mul ? a / k : a * k, 6), m: "Wrong direction. " + (mul ? "Times 10 gets bigger." : "Divided by 10 gets smaller.") }, { v: rd(s * 10, 6), m: "One place off. Count the zeros." }, { v: rd(s / 10, 6), m: "One place off. Count the zeros." }] };
  } });

  MQ.skill("pct-of", { name: "Percent of a number", level: 1, gen: function (r, d) {
    var p = r.pick([[10, 50], [10, 25, 50, 20], [5, 15, 30, 75], [12, 35, 45, 60, 80], [3, 7, 19, 65]][d - 1]), w = d < 5 ? r.int(1, 10 * d) * 20 : r.int(1, 9) * 100, s = rd(w * p / 100, 2), ten = rd(w / 10, 2);
    return { q: "Find the part.", f: p + "% × " + w + " = □", type: "dec", answer: s, est: [rd(s / 4, 0), Math.round(s) || 1, rd(s * 3 + 2, 0)],
      h: ["Percent means **out of 100**. Find 10% first.", "10% of " + w + " is " + ten + "."],
      worked: ["100% is " + w + ".", "1% is $" + w + " ÷ 100 = " + w / 100 + "$.", p + "% is $" + p + " × " + w / 100 + " = " + s + "$."],
      wrong: [{ v: rd(w - s, 2), m: "That is what is left. The question asks for the part." }, { v: p, m: "That works only when the whole is 100." }, { v: rd(s * 10, 2), m: "10 times too big. Find 10% first." }] };
  } });

  MQ.skill("discount", { name: "Discounts", level: 1, gen: function (r, d) {
    var p = r.pick([[50, 10], [10, 20, 50], [20, 25, 30], [15, 35, 40], [5, 15, 45, 70]][d - 1]), w = r.int(1, 6 + 4 * d) * (d < 3 ? 10 : 4), off = rd(w * p / 100, 2), s = rd(w - off, 2);
    return { q: "A jacket costs **" + eur(w) + "**. Today: **" + p + "% off**. What do you pay?", type: "dec", answer: s, fig: null,
      h: ["Find how much they take off first.", p + "% of " + w + " is " + off + "."],
      worked: ["Off: $" + p + "% × " + w + " = " + off + "$.", "Pay: $" + w + " - " + off + " = " + s + "$.", "Check: you pay " + (100 - p) + "% of the price."],
      wrong: [{ v: off, m: "That is what you **save**. What do you pay?" }, { v: w - p, m: "You took off euros. Percent depends on the price." }].filter(function (z) { return Math.abs(z.v - s) > 1e-9; }) };
  } });

  MQ.skill("ratio", { name: "Scale a recipe", level: 1, gen: function (r, d) {
    var one = r.pick([20, 25, 30, 50, 60, 75, 100]), a = r.pick(d < 3 ? [2, 4] : [2, 3, 4, 6]), b = d < 2 ? a * r.int(2, 3) : r.int(3, 12); if (b === a) b++;
    var A = one * a, s = one * b, what = r.pick(["flour", "rice", "pasta", "cheese"]);
    return { q: "**" + a + " people** need **" + A + " g** of " + what + ". How much for **" + b + " people**?", answer: s,
      h: ["First find how much **one** person needs.", "$" + A + " ÷ " + a + " = " + one + "$ g for one person."],
      worked: ["One person: $" + A + " ÷ " + a + " = " + one + "$ g.", b + " people: $" + b + " × " + one + " = " + s + "$ g.", "Same taste, new amount."],
      wrong: [{ v: A + b - a, m: "You added people to grams. Find one person first." }, { v: one, m: "That is for one person. Now times " + b + "." }, { v: A * b, m: "You used the amount for " + a + " people. Find one first." }] };
  } });

  MQ.skill("unit-price", { name: "Unit price", level: 1, gen: function (r, d) {
    var g = r.pick(d < 3 ? [2, 4, 5] : [2, 3, 4, 5, 6, 8]), u = r.int(d < 2 ? 1 : 5, 6 + 6 * d) / (d < 2 ? 1 : 10), t = rd(g * u, 2), speed = d > 2 && r.yes(), k = r.int(3, 12) * 5;
    if (speed) return { q: "You ride **" + k * g + " km** in **" + g + " hours**. How far in **one** hour?", answer: k,
      h: ["Share the way over the hours.", "$" + k * g + " ÷ " + g + " = □$"], worked: ["Per hour means: for 1 hour.", "$" + k * g + " ÷ " + g + " = " + k + "$.", "Speed: " + k + " km per hour."], wrong: [{ v: k * g * g, m: "You multiplied. One hour must be less." }, { v: k * g - g, m: "You subtracted. Share it equally." }] };
    return { q: "**" + g + " kg** of apples cost **" + eur(t) + "**. What does **1 kg** cost?", type: "dec", answer: u,
      h: ["Share the price over the kilos.", "$" + t + " ÷ " + g + " = □$"], worked: ["Per kilo means: for 1 kg.", "$" + t + " ÷ " + g + " = " + u + "$.", "1 kg costs " + eur(u) + "."], wrong: [{ v: rd(t * g, 2), m: "You multiplied. One kilo must be cheaper." }, { v: rd(t - g, 2), m: "You subtracted. Share the price equally." }] };
  } });
})(typeof window !== "undefined" ? window : globalThis);
