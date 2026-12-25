/* Level 0 skills: whole numbers and negative numbers. */
(function (root) {
  "use strict";
  var MQ = root.MQ, big = MQ.big;
  function n(v) { return v < 0 ? "(" + v + ")" : String(v); }

  MQ.skill("place-value", { name: "Place value", level: 0, gen: function (r, d) {
    var len = Math.min(6, d + 2), dig = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, len), num = +dig.join(""), i = r.int(0, len - 2);
    var names = ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands"], place = len - 1 - i, val = dig[i] * Math.pow(10, place);
    return { q: "What is the **" + dig[i] + "** worth in **" + big(num) + "**?", answer: val,
      h: ["Count the places after the " + dig[i] + ".", "The " + dig[i] + " sits in the " + names[place] + " place."],
      worked: ["Start at the right: ones, tens, hundreds…", "The " + dig[i] + " is in the " + names[place] + " place.", "So it is worth $" + dig[i] + " × " + Math.pow(10, place) + " = " + val + "$."],
      wrong: [{ v: dig[i], m: "That is the digit. Its **place** makes it worth more." }, { v: val * 10, m: "One place too far. Count again from the right." }, { v: val / 10, m: "One place too few. Count again from the right." }] };
  } });

  MQ.skill("compare-big", { name: "Order big numbers", level: 0, gen: function (r, d) {
    var base = Math.pow(10, Math.min(6, d + 1)), a = [], x;
    while (a.length < 3) { x = r.int(base, base * (d > 2 ? 12 : 9)); if (a.indexOf(x) < 0) a.push(x); }
    var s = a.slice().sort(function (p, q) { return p - q; });
    return { q: "Put them in order. **Smallest first.**", type: "order", items: a.map(big), answer: s.map(function (v) { return a.indexOf(v); }),
      h: ["Fewer digits means a smaller number.", "Same length? Compare the first digit on the left."],
      worked: ["Count the digits first.", "Then compare from the left.", "Order: " + s.map(big).join(", ") + "."],
      wrong: [{ v: s.slice().reverse().map(function (v) { return a.indexOf(v); }), m: "Right order, wrong way round. Smallest goes first." }] };
  } });

  MQ.skill("add", { name: "Add in your head", level: 0, gen: function (r, d) {
    var hi = [20, 60, 99, 400, 900][d - 1], lo = [5, 12, 25, 60, 150][d - 1], a = r.int(lo, hi), b = r.int(lo, hi); if (b % 10 === 0) b += r.int(1, 9); var t = Math.floor(b / 10) * 10, o = b - t, s = a + b;
    return { q: "Add in your head.", f: a + " + " + b + " = □", answer: s, est: d > 2 ? [Math.round(s / 20) * 10, Math.round(s / 10) * 10, Math.round(s / 5) * 10] : null,
      h: ["Split the second number: " + (t ? t + " and " + o : "into two parts") + ".", t ? "First $" + a + " + " + t + " = " + (a + t) + "$." : "Jump to the next ten first."],
      worked: t ? ["Split $" + b + " = " + t + " + " + o + "$.", "Big jump: $" + a + " + " + t + " = " + (a + t) + "$.", "Small jump: $" + (a + t) + " + " + o + " = " + s + "$."] : ["Start at " + a + ".", "Jump " + b + " to the right.", "$" + a + " + " + b + " = " + s + "$."],
      wrong: [{ v: s - 10, m: "You are 10 too low. Did you forget to carry a ten?" }, { v: s + 10, m: "You are 10 too high. Check the tens." }] };
  } });

  MQ.skill("subtract", { name: "Subtract in your head", level: 0, gen: function (r, d) {
    var hi = [20, 60, 99, 400, 900][d - 1], a = r.int(Math.ceil(hi * 0.5), hi), b = r.int(Math.ceil(a * 0.15), a - 2); if (b % 10 === 0) b -= r.int(1, 8); var s = a - b, t = Math.floor(b / 10) * 10, o = b - t;
    var swap = Math.abs(a % 10 - b % 10) + Math.abs(Math.floor(a / 10) - Math.floor(b / 10)) * 10;
    return { q: "Subtract in your head.", f: a + " - " + b + " = □", answer: s, est: d > 2 && s > 20 ? [Math.round(s / 20) * 10, Math.round(s / 10) * 10, Math.round(s / 5) * 10] : null,
      h: ["How far is it from " + b + " up to " + a + "?", t ? "First take away " + t + ": $" + a + " - " + t + " = " + (a - t) + "$." : "Go back to the ten first."],
      worked: t ? ["Split $" + b + " = " + t + " + " + o + "$.", "$" + a + " - " + t + " = " + (a - t) + "$.", "$" + (a - t) + " - " + o + " = " + s + "$."] : ["Start at " + a + ".", "Jump " + b + " to the left.", "$" + a + " - " + b + " = " + s + "$."],
      wrong: (swap !== s ? [{ v: swap, m: "You turned the ones around. Try jumping on the line." }] : []).concat([{ v: s + 10, m: "10 too high. Did you borrow a ten?" }, { v: a + b, m: "You added. The sign is minus." }]) };
  } });

  MQ.skill("times", { name: "Times tables", level: 0, gen: function (r, d) {
    var sets = [[2, 5, 10], [3, 4, 5], [6, 9, 4], [7, 8, 6], [7, 8, 9, 12]], a = r.pick(sets[d - 1]), b = r.int(2, d > 3 ? 12 : 10), s = a * b;
    var easy = b > 5 ? 5 : 2, rest = b - easy, w = rest ? ["Split " + b + " into " + easy + " and " + rest + ".", "$" + a + " × " + easy + " = " + a * easy + "$ and $" + a + " × " + rest + " = " + a * rest + "$.", "Together: $" + a * easy + " + " + a * rest + " = " + s + "$."] : ["Double " + a + ".", "$" + a + " + " + a + " = " + s + "$."];
    return { q: "How many?", f: a + " × " + b + " = □", fig: a <= 10 && b <= 10 ? ["area", { cols: [[String(b), b]], rows: [[String(a), a]], grid: true, h: 200 }] : null, answer: s,
      h: ["Use a fact you know. Then add the rest.", rest ? "$" + a + " × " + easy + " = " + a * easy + "$. Now add " + rest + " more " + a + "s." : "Two times means double."],
      worked: w, wrong: [{ v: a + b, m: "You added. Times means **groups of**." }, { v: s - a, m: "One group too few." }, { v: s + a, m: "One group too many." }] };
  } });

  MQ.skill("times-big", { name: "Multiply bigger numbers", level: 0, gen: function (r, d) {
    var a = d < 3 ? r.int(2, 9) : r.int(12, d === 3 ? 19 : 39), b = r.int(12, [29, 59, 29, 49, 89][d - 1]), t = Math.floor(b / 10) * 10, o = b % 10, s = a * b;
    if (o === 0) { b += 3; o = 3; s = a * b; }
    return { q: "Cut the rectangle into easy parts.", f: a + " × " + b + " = □", fig: ["area", { cols: [[String(t), Math.max(t, o * 2)], [String(o), Math.max(o, t * 0.4)]], rows: [[String(a), 1]] }], answer: s, est: [Math.round(s / 30) * 10 || 5, Math.round(s / 10) * 10, Math.round(s / 3 / 10) * 100],
      h: ["Split " + b + " into " + t + " and " + o + ".", "First part: $" + a + " × " + t + " = " + a * t + "$."],
      worked: ["$" + a + " × " + t + " = " + a * t + "$.", "$" + a + " × " + o + " = " + a * o + "$.", "Add: $" + a * t + " + " + a * o + " = " + s + "$."],
      wrong: [{ v: a * t, m: "That is the first part. Now add the small part." }, { v: a * t + o, m: "The " + o + " must be multiplied too." }] };
  } });

  MQ.skill("divide", { name: "Share and group", level: 0, gen: function (r, d) {
    var b = r.pick([[2, 5, 10], [3, 4, 5], [4, 6, 8], [6, 7, 8, 9], [7, 8, 9, 12]][d - 1]), q = r.int(2, d > 3 ? 12 : 10), a = b * q;
    return { q: "Share " + a + " into groups of " + b + ".", f: a + " ÷ " + b + " = □", answer: q,
      h: ["Turn it around: " + b + " times what is " + a + "?", "Count in steps of " + b + " until you reach " + a + "."],
      worked: ["Ask: $" + b + " × □ = " + a + "$.", "$" + b + " × " + q + " = " + a + "$.", "So $" + a + " ÷ " + b + " = " + q + "$."],
      wrong: [{ v: a - b, m: "You subtracted. Ask how many groups fit." }, { v: a * b, m: "You multiplied. Sharing makes it smaller." }, { v: q - 1, m: "One more group fits." }, { v: q + 1, m: "That is one group too many." }] };
  } });

  MQ.skill("remainder", { name: "Division with a rest", level: 0, gen: function (r, d) {
    var b = r.int(2 + Math.min(d, 3), 4 + d), q = r.int(2, 5 + d), m = r.int(1, b - 1), a = b * q + m;
    return { q: a + " sweets. Bags of " + b + ". How many full bags? How many left?", type: "pair", labels: ["full bags", "left over"], answer: [q, m],
      h: ["Find the biggest number of full bags.", "$" + b + " × " + q + " = " + b * q + "$ fits. The next one does not."],
      worked: ["$" + q + " × " + b + " = " + b * q + "$. That fits.", "$" + (q + 1) + " × " + b + " = " + b * (q + 1) + "$. Too much.", "Left over: $" + a + " - " + b * q + " = " + m + "$."],
      wrong: [{ v: [q - 1, m + b], m: "You still have enough for one more bag." }, { v: [m, q], m: "The boxes are swapped. Full bags first." }, { v: [q + 1, m], m: "The last bag is not full. Do not count it." }] };
  } });

  MQ.skill("long-division", { name: "Long division", level: 0, gen: function (r, d) {
    var b = r.int(2, 4 + d), q = r.int([11, 14, 23, 101, 121][d - 1], [29, 49, 99, 199, 499][d - 1]), a = b * q, big1 = Math.floor(q / 10) * 10, rest = a - big1 * b;
    if (big1 === q) { q += 1; a = b * q; rest = b; }
    return { q: "Divide step by step.", f: a + " ÷ " + b + " = □", answer: q, est: [Math.round(q / 3), big1 || 10, q * 4],
      h: ["Take out a big easy piece first.", "$" + b + " × " + big1 + " = " + b * big1 + "$. What is left?"],
      worked: ["Big piece: $" + b + " × " + big1 + " = " + b * big1 + "$.", "Left: $" + a + " - " + b * big1 + " = " + rest + "$.", "$" + rest + " ÷ " + b + " = " + rest / b + "$.", "Together: $" + big1 + " + " + rest / b + " = " + q + "$."],
      wrong: [{ v: big1, m: "Good start! There is still " + rest + " left to share." }, { v: q + 10, m: "10 too many. Check the first piece." }] };
  } });

  MQ.skill("neg-order", { name: "Negative numbers on the line", level: 0, gen: function (r, d) {
    var k = [5, 10, 15, 30, 60][d - 1], a = -r.int(1, k), b = r.yes() ? -r.int(1, k) : r.int(0, 3); if (a === b) b = a - 2;
    var cold = Math.min(a, b);
    return { q: "Two temperatures: **" + big(a) + "** and **" + big(b) + "** degrees. Which is **colder**?", answer: cold,
      h: ["Colder means further left on the line.", "Left of zero, a bigger digit is colder."],
      worked: ["Put both on a number line.", big(cold) + " is further left.", "So " + big(cold) + " is colder: $" + cold + " < " + Math.max(a, b) + "$."],
      wrong: [{ v: Math.max(a, b), m: "That one is warmer. It is further right." }] };
  } });

  MQ.skill("neg-add", { name: "Add and subtract negatives", level: 0, gen: function (r, d) {
    var k = [6, 10, 15, 25, 60][d - 1], a = r.int(-k, k), b = r.int(2, k), form = d < 2 ? 0 : r.int(0, d < 3 ? 1 : 2), f, s, dir;
    if (a === 0) a = -3;
    if (form === 0) { if (a > 0 && b <= a) b = a + r.int(1, k); f = a + " - " + b; s = a - b; dir = "left"; } else if (form === 1) { f = a + " + (-" + b + ")"; s = a - b; dir = "left"; } else { f = a + " - (-" + b + ")"; s = a + b; dir = "right"; }
    var why = form === 0 ? "Minus " + b + " means jump " + b + " left." : form === 1 ? "Adding a debt is a jump left." : "Taking away a debt is a jump right.";
    return { q: "Jump on the number line.", f: f + " = □", answer: s,
      h: ["Start at " + big(a) + ". Which way do you jump?", why],
      worked: ["Start at " + big(a) + ".", why, "You land on " + big(s) + "."],
      wrong: [{ v: dir === "left" ? a + b : a - b, m: "You jumped the wrong way. " + why }, { v: -s, m: "Right size. Check the sign." }] };
  } });
})(typeof window !== "undefined" ? window : globalThis);
