/* Level 6 skills: averages, spread, charts, probability, counting, Bayes, the bell curve. */
(function (root) {
  "use strict";
  var MQ = root.MQ, gcd = MQ.gcd, big = MQ.big;
  function red(a, b) { var g = gcd(a, b); return [a / g, b / g]; }
  function sum(l) { return l.reduce(function (p, q) { return p + q; }, 0); }
  function sorted(l) { return l.slice().sort(function (p, q) { return p - q; }); }
  function other(ok) { return function (w) { return w.v !== ok; }; }

  MQ.skill("mean", { name: "The mean", level: 6, gen: function (r, d) {
    var n = r.int(3, 3 + Math.min(d, 2)), m = r.int(4, 6 + 4 * d), l = [], x; for (var i = 0; i < n - 1; i++) l.push(m + r.int(-3, 3)); x = m * n - sum(l); if (x < 0) { l[0] += x; x = 0; } l.push(x); l = r.shuffle(l); var t = sum(l);
    return { q: "What is the mean of **" + l.join(", ") + "**?", answer: m, h: ["Put all in one pot. Then share equally.", "The pot: " + t + ". There are " + n + " numbers."], worked: ["Add: $" + l.join(" + ") + " = " + t + "$.", "There are " + n + " numbers.", "$" + t + " ÷ " + n + " = " + m + "$."], wrong: [{ v: t, m: "That is the pot. Now share it." }, { v: sorted(l)[Math.floor(n / 2)], m: "That is the middle one, the median. Here you share." }].filter(other(m)) };
  } });

  MQ.skill("median", { name: "The median", level: 6, gen: function (r, d) {
    var n = d < 3 ? 5 : r.pick([5, 6, 7]), l = [], x; while (l.length < n) { x = r.int(1, 12 + 5 * d); if (l.indexOf(x) < 0) l.push(x); } if (r.yes()) l[r.int(0, n - 1)] += 50; var s = sorted(l), k = Math.floor(n / 2), m = n % 2 ? s[k] : (s[k - 1] + s[k]) / 2, un = l[k];
    return { q: "What is the median of **" + l.join(", ") + "**?", type: "dec", answer: m, h: ["First put them in order.", "In order: " + s.join(", ") + ". Now the middle."], worked: ["In order: " + s.join(", ") + ".", n % 2 ? "The middle one is " + m + "." : "Two are in the middle: " + s[k - 1] + " and " + s[k] + ".", n % 2 ? "Half are below. Half are above." : "Halfway between them: " + m + "."], wrong: [{ v: un, m: "Put them in order first." }].filter(other(m)) };
  } });

  MQ.skill("range", { name: "The range", level: 6, gen: function (r, d) {
    var n = 4 + Math.min(d, 2), l = [], x; while (l.length < n) { x = r.int(d > 3 ? -10 : 1, 15 + 8 * d); if (l.indexOf(x) < 0) l.push(x); } var s = sorted(l), a = s[0], b = s[n - 1];
    return { q: "How big is the range of **" + l.map(big).join(", ") + "**?", answer: b - a, h: ["Find the biggest and the smallest.", "Biggest: " + big(b) + ". Smallest: " + big(a) + "."], worked: ["Biggest: " + big(b) + ".", "Smallest: " + big(a) + ".", "$" + b + " - " + (a < 0 ? "(" + a + ")" : a) + " = " + (b - a) + "$."], wrong: [{ v: b, m: "That is the biggest. Take the smallest away." }, { v: Math.abs(l[n - 1] - l[0]), m: "Not first and last. Biggest minus smallest." }].filter(other(b - a)) };
  } });

  MQ.skill("sd", { name: "Standard deviation", level: 6, gen: function (r, d) {
    var P = r.pick(d < 3 ? [[1, 1, 1], [2, 2, 2], [3, 3, 3], [4, 4, 4], [5, 5, 5]] : [[7, 1, 5], [3, 3, 3], [14, 2, 10], [6, 6, 6]]), m = P[0] + r.int(2, 5 + 4 * d), l = r.shuffle([m - P[0], m - P[1], m + P[1], m + P[0]]), S = 2 * P[0] * P[0] + 2 * P[1] * P[1];
    return { q: "The mean of **" + l.join(", ") + "** is " + m + ". How big is the standard deviation?", answer: P[2], h: ["How far is each number from " + m + "?", "Square these distances. Their mean is " + S / 4 + ". Now the root."], worked: ["Distances: " + P[0] + ", " + P[1] + ", " + P[1] + ", " + P[0] + ".", "Squares together: " + S + ". Shared by 4: " + S / 4 + ".", "$sqrt(" + S / 4 + ") = " + P[2] + "$."], wrong: [{ v: S / 4, m: "That is the square. Now take the root." }, { v: 2 * P[0], m: "That is the range. You want the usual distance." }, { v: m, m: "That is the mean. You want the distance from it." }].filter(other(P[2])) };
  } });

  MQ.skill("chart-lie", { name: "See through a chart", level: 6, gen: function (r, d) {
    var a = r.pick(d < 3 ? [50, 100, 200] : [80, 120, 250, 400]), p = r.pick(d < 3 ? [2, 4, 10] : [5, 10, 15, 20]), b = Math.round(a * (100 + p)) / 100; if (b % 1) { p = 10; b = a * 1.1; }
    b = Math.round(b); var s = a - r.pick([5, 10]); if (s < 0) s = 0;
    return { q: "The chart starts at " + s + ". A is " + a + ". B is " + b + ". How many percent more is B?", type: "dec", answer: p, h: ["Forget the picture. Use the numbers.", "B is " + (b - a) + " more. Compare that with " + a + "."], worked: ["More: $" + b + " - " + a + " = " + (b - a) + "$.", "$" + (b - a) + " ÷ " + a + " = " + p / 100 + "$.", "That is only " + p + "%."], wrong: [{ v: b - a, m: "That is the difference. Compare it with " + a + "." }, { v: Math.round((b - a) / (a - s) * 100), m: "That is how it **looks**. Use the real numbers." }].filter(other(p)) };
  } });

  MQ.skill("prob", { name: "Simple chance", level: 6, gen: function (r, d) {
    var a = r.int(1, 3 + d), b = r.int(1, 3 + d), c = d > 1 ? r.int(1, 4) : 0, n = a + b + c, not = d > 2 && r.yes(), k = not ? n - a : a;
    return { q: "A bag: " + a + " red, " + b + " blue" + (c ? ", " + c + " green" : "") + ". Chance for " + (not ? "**not** red" : "red") + "?", type: "frac", answer: red(k, n), h: ["Count all balls first.", "All: " + n + ". " + (not ? "Not red: " : "Red: ") + k + "."], worked: ["All balls: " + n + ".", (not ? "Not red: " : "Red: ") + k + ".", "The chance is $" + k + "/" + n + "$."], wrong: [{ v: [k, n - k || 1], m: "Compare with **all** balls, not only the others." }, { v: [n - k, n], m: "That is the other colour." }].filter(function (w) { return w.v[0] / w.v[1] !== k / n; }) };
  } });

  MQ.skill("expect", { name: "How often do you expect it?", level: 6, gen: function (r, d) {
    var Q = r.pick(d < 2 ? [["You toss a coin", 2, "heads"]] : [["You toss a coin", 2, "heads"], ["You roll a die", 6, "a six"], ["You roll a die", 3, "a 1 or a 2"], ["You draw a card", 4, "a heart"]]), n = Q[1] * r.int(3, 6 + 5 * d);
    return { q: Q[0] + " " + n + " times. How often do you expect " + Q[2] + "?", answer: n / Q[1], h: ["What is the chance in one try?", "It is $1/" + Q[1] + "$. Now of " + n + "."], worked: ["Chance each time: $1/" + Q[1] + "$.", "$" + n + " ÷ " + Q[1] + " = " + n / Q[1] + "$.", "In real life it will be **near** that."], wrong: [{ v: n / 6, m: "Count again how many ways are good." }, { v: n / 2, m: "Not every chance is one half." }].filter(other(n / Q[1])) };
  } });

  MQ.skill("choices", { name: "Count the choices", level: 6, gen: function (r, d) {
    if (d > 1 && r.yes()) { var A = r.pick([[10, "digits"], [2, "bits"], [26, "small letters"]]), n = A[0] === 26 ? r.int(2, 3) : A[0] === 2 ? r.int(3, 5 + d) : r.int(2, 3 + (d > 2)), v = Math.pow(A[0], n); return { q: "A code has " + n + " places. Each one: " + A[0] + " " + A[1] + ". How many codes?", answer: v, h: ["Each new place multiplies the choices.", "$" + A[0] + "^" + n + "$"], worked: ["Place 1: " + A[0] + " choices.", "Each place: times " + A[0] + " again.", "$" + A[0] + "^" + n + " = " + v + "$."], wrong: [{ v: A[0] * n, m: "Choices multiply. They do not add." }, { v: Math.pow(n, A[0]), m: "Turned around. Choices to the power of places." }].filter(function (w) { return w.v !== v && w.v < 1e12; }) }; }
    var a = r.int(2, 4 + d), b = r.int(2, 4 + d), c = d < 2 ? 1 : r.int(2, 4); return { q: a + " shirts, " + b + " trousers" + (c > 1 ? ", " + c + " caps" : "") + ". How many outfits?", answer: a * b * c, h: ["Take one shirt. How many trousers fit?", "Each shirt goes with " + b + " trousers. So $" + a + " × " + b + "$."], worked: ["Every shirt fits every pair of trousers.", "$" + a + " × " + b + " = " + a * b + "$.", c > 1 ? "Times caps: $" + a * b + " × " + c + " = " + a * b * c + "$." : "So " + a * b + " outfits."], wrong: [{ v: a + b + (c > 1 ? c : 0), m: "Choices multiply. They do not add." }].filter(other(a * b * c)) };
  } });

  MQ.skill("arrange", { name: "Order and teams", level: 6, gen: function (r, d) {
    if (d > 2 && r.yes()) { var m = r.int(4, 5 + 2 * d), v = m * (m - 1) / 2; return { q: m + " people. Everyone shakes hands with everyone. How many handshakes?", answer: v, h: ["Each person shakes " + (m - 1) + " hands.", "$" + m + " × " + (m - 1) + " = " + m * (m - 1) + "$ counts each one twice."], worked: ["$" + m + " × " + (m - 1) + " = " + m * (m - 1) + "$.", "Anna with Ben is the same as Ben with Anna.", "So half: " + v + "."], wrong: [{ v: m * (m - 1), m: "You counted each handshake twice." }, { v: m * m, m: "Nobody shakes their own hand." }] }; }
    var n = r.int(3, Math.min(7, 3 + d)), f = 1, l = []; for (var i = n; i >= 1; i--) { f *= i; l.push(i); }
    return { q: n + " songs. In how many orders can you play them?", f: n + "! = □", answer: f, h: ["First song: " + n + " choices. Then one less.", "$" + l.join(" × ") + "$"], worked: ["First: " + n + ". Next: " + (n - 1) + ". And so on.", "$" + l.join(" × ") + " = " + f + "$.", "We write $" + n + "!$."], wrong: [{ v: Math.pow(n, n), m: "A song is used up after you play it." }, { v: n * (n - 1), m: "Go on until 1." }].filter(other(f)) };
  } });

  MQ.skill("prob-and", { name: "Chance for both", level: 6, gen: function (r, d) {
    if (d > 2 && r.yes()) { var a = r.int(2, 5), n = a + r.int(2, 5), A = red(a * (a - 1), n * (n - 1)); return { q: n + " sweets, " + a + " are red. You eat 2. Chance that both are red?", type: "frac", answer: A, h: ["After the first red one, fewer are left.", "Second: " + (a - 1) + " red of " + (n - 1) + "."], worked: ["First: $" + a + "/" + n + "$.", "Then: $" + (a - 1) + "/" + (n - 1) + "$.", "Times: $" + a * (a - 1) + "/" + n * (n - 1) + "$."], wrong: [{ v: [a * a, n * n], m: "The first sweet is gone. Count again." }, { v: [2 * a, n], m: "Both means times, not plus." }].filter(function (w) { return Math.abs(w.v[0] / w.v[1] - A[0] / A[1]) > 1e-9; }) }; }
    var E = [["heads", 1, 2], ["a six", 1, 6], ["a 1 or 2", 1, 3], ["an even number", 1, 2], ["not a six", 5, 6]], x = r.pick(d < 2 ? E.slice(0, 2) : E), y = r.pick(d < 2 ? E.slice(1, 4) : E), B = red(x[1] * y[1], x[2] * y[2]);
    return { q: "First " + x[0] + ", then " + y[0] + ". How likely are both?", type: "frac", answer: B, h: ["The chances are $" + x[1] + "/" + x[2] + "$ and $" + y[1] + "/" + y[2] + "$.", "Both must happen. So multiply."], worked: ["First: $" + x[1] + "/" + x[2] + "$. Second: $" + y[1] + "/" + y[2] + "$.", "Both means times.", "$" + x[1] + "/" + x[2] + " × " + y[1] + "/" + y[2] + " = " + B[0] + "/" + B[1] + "$."], wrong: [{ v: [x[1] * y[2] + y[1] * x[2], x[2] * y[2]], m: "You added. Both together is **less** likely." }].filter(function (w) { return Math.abs(w.v[0] / w.v[1] - B[0] / B[1]) > 1e-9; }) };
  } });

  MQ.skill("bayes", { name: "How much to trust an alarm", level: 6, gen: function (r, d) {
    var hit = r.int(1, 3 + 2 * d), fa = r.int(d < 3 ? 2 : 10, 8 + 12 * d), A = red(hit, hit + fa), all = 1000;
    return { q: big(all) + " events. " + hit + " are attacks, and all ring. " + fa + " harmless ones ring too. It rings. Chance of an attack?", type: "frac", answer: A, h: ["Look only at the ones that ring.", hit + " real and " + fa + " false. Together " + (hit + fa) + "."], worked: ["All that ring: $" + hit + " + " + fa + " = " + (hit + fa) + "$.", "Real ones: " + hit + ".", "Chance: $" + hit + "/" + (hit + fa) + "$."], wrong: [{ v: [hit, all], m: "It **rings** already. Forget the quiet ones." }, { v: [hit, fa], m: "Compare with all that ring, not only the false ones." }, { v: [1, 1], m: "False alarms ring too." }] };
  } });

  MQ.skill("bell", { name: "The bell curve rule", level: 6, gen: function (r, d) {
    var s = r.int(1, 3 + d) * (d < 3 ? 1 : 2), m = s * 4 + r.int(1, 20) * 5, k = d < 2 ? 1 : r.int(1, 2);
    if (r.yes()) return { q: "Mean " + m + ", standard deviation " + s + ". Where are the middle " + (k === 1 ? 68 : 95) + "%?", type: "pair", labels: ["from", "to"], answer: [m - k * s, m + k * s], h: [(k === 1 ? "68% is 1 step" : "95% is 2 steps") + " to each side.", "One step is " + s + "."], worked: [(k === 1 ? "68%: 1 step" : "95%: 2 steps") + " to each side.", "$" + m + " - " + k * s + " = " + (m - k * s) + "$.", "$" + m + " + " + k * s + " = " + (m + k * s) + "$."], wrong: [{ v: [m - (3 - k) * s, m + (3 - k) * s], m: "68% is 1 step. 95% is 2 steps." }, { v: [m, m + k * s], m: "Go to **both** sides." }] };
    return { q: "Mean " + m + ", standard deviation " + s + ". How many percent lie between " + (m - k * s) + " and " + (m + k * s) + "?", answer: k === 1 ? 68 : 95, h: ["How many steps of " + s + " is that?", k + " step" + (k > 1 ? "s" : "") + " to each side."], worked: ["The distance is " + k * s + " to each side.", "That is " + k + " standard deviation" + (k > 1 ? "s" : "") + ".", "The rule: 1 step 68%, 2 steps 95%."], wrong: [{ v: k === 1 ? 95 : 68, m: "1 step is 68%. 2 steps are 95%." }, { v: 50, m: "More than half lies in there." }] };
  } });
})(typeof window !== "undefined" ? window : globalThis);
