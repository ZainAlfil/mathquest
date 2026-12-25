/* Level 5 skills: angles, areas, circles, Pythagoras, similar shapes, volume, trigonometry, waves. */
(function (root) {
  "use strict";
  var MQ = root.MQ, big = MQ.big, gcd = MQ.gcd;
  function rd(v, p) { var k = Math.pow(10, p === undefined ? 2 : p); return Math.round(v * k) / k; }
  function red(a, b) { var g = gcd(a, b); return [a / g, b / g]; }
  var TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]];
  function triple(r, d) { var t = TR[r.int(0, Math.min(6, d + 1))].slice(), x; if (r.yes()) { x = t[0]; t[0] = t[1]; t[1] = x; } return t; }

  MQ.skill("angles", { name: "Missing angles", level: 5, gen: function (r, d) {
    var a = r.int(4, d < 3 ? 9 : 16) * (d < 3 ? 10 : 5) + (d > 3 ? r.int(1, 4) : 0), b = r.int(2, 8) * (d < 3 ? 10 : 5), s;
    if (d > 1 && r.yes()) { a = Math.min(a, 85); b = Math.max(b, 25); s = 180 - a - b; return { q: "How big is the third angle?", fig: ["tri", { a: a, b: b, labels: [a + "°", b + "°", "?"] }], answer: s, h: ["All three together make a straight line: 180°.", "$" + a + " + " + b + " = " + (a + b) + "$. What is missing to 180?"], worked: ["Three angles make 180°.", "$" + a + " + " + b + " = " + (a + b) + "$.", "$180 - " + (a + b) + " = " + s + "$."], wrong: [{ v: a + b, m: "Those are the two you know. What is left to 180?" }, { v: 360 - a - b, m: "A triangle has 180°, not 360°." }, { v: 90 - a, m: "A triangle has 180° in all." }] }; }
    s = 180 - a; return { q: "Two angles lie on a straight line. One is " + a + "°. The other?", answer: s, h: ["A straight line is half a turn.", "Half a turn is 180°."], worked: ["A straight line has 180°.", "$180 - " + a + " = " + s + "$.", "So it is " + s + "°."], wrong: [{ v: 360 - a, m: "360° is a full turn. A line is only half." }, { v: Math.abs(90 - a), m: "90° is a corner. A line has 180°." }] };
  } });

  MQ.skill("area", { name: "Area of rectangles and triangles", level: 5, gen: function (r, d) {
    var a = r.int(3, 6 + 2 * d), b = r.int(2, 5 + 2 * d), tri = d > 1 && r.yes(); if (tri && a * b % 2) a++; var s = tri ? a * b / 2 : a * b, per = d > 2 && !tri && r.yes(); if (a === b) a += 2; if (!tri) s = a * b; else s = a * b / 2;
    if (per) return { q: "A room is " + a + " m by " + b + " m. How long is the way around it?", answer: 2 * (a + b), h: ["Walk along all 4 walls.", "$" + a + " + " + b + " = " + (a + b) + "$. That is half the way."], worked: ["Two walls: $" + a + " + " + b + " = " + (a + b) + "$.", "All four: $2 × " + (a + b) + " = " + 2 * (a + b) + "$.", "The way around is " + 2 * (a + b) + " m."], wrong: [{ v: a * b, m: "That is the floor. You want the way **around**." }, { v: a + b, m: "That is only two walls." }] };
    return { q: tri ? "A triangle: " + a + " m wide, " + b + " m high. Its area?" : "A room is " + a + " m by " + b + " m. How big is the floor?", answer: s, h: [tri ? "Think of the full rectangle first." : "How many squares of 1 m fit in?", tri ? "The rectangle is $" + a + " × " + b + " = " + a * b + "$. Take half." : a + " in a row. " + b + " rows."],
      worked: tri ? ["The rectangle: $" + a + " × " + b + " = " + a * b + "$.", "The triangle is half of it.", "$" + a * b + " ÷ 2 = " + s + "$."] : [a + " squares in each row.", b + " rows.", "$" + a + " × " + b + " = " + s + "$ square metres."], wrong: tri ? [{ v: a * b, m: "That is the full rectangle. A triangle is half." }, { v: a + b, m: "Area is times, not plus." }] : [{ v: 2 * (a + b), m: "That is the way around. You want the floor." }, { v: a + b, m: "Area is times, not plus." }] };
  } });

  MQ.skill("circle-round", { name: "Around a circle", level: 5, gen: function (r, d) {
    var rad = d > 1 && r.yes(), n = r.int(1, 3 + 3 * d) * (d < 3 ? 1 : 2), D = rad ? 2 * n : n;
    return { q: "A wheel has a " + (rad ? "radius" : "diameter") + " of " + n + " m. How far around? Use 3.14.", type: "dec", tol: 0.0015 * D + 0.051, answer: rd(3.14 * D), h: [rad ? "The radius goes to the middle. Double it first." : "Around is π times the diameter.", "$3.14 × " + D + "$"], worked: (rad ? ["Diameter: $2 × " + n + " = " + D + "$."] : ["The diameter is " + D + "."]).concat("$3.14 × " + D + " = " + rd(3.14 * D) + "$.", "So about " + rd(3.14 * D) + " m."), wrong: [{ v: rd(3.14 * n), m: "That is with the radius. Double it first." }, { v: rd(3.14 * D * D / 4), m: "That is the area. You want the way around." }, { v: 3 * D, m: "Good estimate! Now use 3.14." }] };
  } });

  MQ.skill("circle-area", { name: "Area of a circle", level: 5, gen: function (r, d) {
    var dia = d > 2 && r.yes(), R = r.int(1, 3 + 2 * d), s = rd(3.14 * R * R);
    return { q: "A pizza has a " + (dia ? "diameter of " + 2 * R : "radius of " + R) + " dm. How big is its area? Use 3.14.", type: "dec", tol: 0.0006 * R * R + 0.051, answer: s, h: [dia ? "First find the radius: half of " + 2 * R + "." : "Area is π times radius squared.", "$" + R + "^2 = " + R * R + "$. Now times 3.14."], worked: ["Radius: " + R + ".", "$" + R + "^2 = " + R * R + "$.", "$3.14 × " + R * R + " = " + s + "$."], wrong: [{ v: rd(3.14 * 2 * R), m: "That is the way around. For area, square the radius." }, { v: rd(3.14 * 4 * R * R), m: "You used the diameter. Take the radius." }, { v: R * R, m: "Now times 3.14." }] };
  } });

  MQ.skill("pythagoras", { name: "Pythagoras", level: 5, gen: function (r, d) {
    var t = triple(r, d), a = t[0], b = t[1], c = t[2], leg = d > 2 && r.yes();
    if (leg) return { q: "How long is the side with the question mark?", fig: ["rtri", { w: a, h: b, lw: a, lh: "?", lc: c }], answer: b, h: ["The longest side is " + c + ". Its square is the biggest.", "$" + c + "^2 - " + a + "^2 = " + b * b + "$"], worked: ["$" + c + "^2 = " + c * c + "$ and $" + a + "^2 = " + a * a + "$.", "$" + c * c + " - " + a * a + " = " + b * b + "$.", "$sqrt(" + b * b + ") = " + b + "$."], wrong: [{ v: c - a, m: "Square them first. Then subtract." }, { v: b * b, m: "That is the square. Now take the root." }] };
    return { q: "How long is the longest side?", fig: ["rtri", { w: a, h: b, lw: a, lh: b, lc: "?" }], answer: c, h: ["Square both short sides. Add them.", "$" + a * a + " + " + b * b + " = " + c * c + "$. What is the root?"], worked: ["$" + a + "^2 = " + a * a + "$ and $" + b + "^2 = " + b * b + "$.", "$" + a * a + " + " + b * b + " = " + c * c + "$.", "$sqrt(" + c * c + ") = " + c + "$."], wrong: [{ v: a + b, m: "The straight way is shorter. Square them first." }, { v: c * c, m: "That is the big square. Now take the root." }] };
  } });

  MQ.skill("distance", { name: "Distance between points", level: 5, gen: function (r, d) {
    var t = triple(r, Math.min(d, 3) - 1), a = t[0], b = t[1], c = t[2], x = d < 2 ? 0 : r.int(-5, 5), y = d < 2 ? 0 : r.int(-5, 5), sx = d > 2 && r.yes() ? -1 : 1;
    return { q: "How far is it from $(" + x + ", " + y + ")$ to $(" + (x + sx * a) + ", " + (y + b) + ")$?", answer: c, h: ["How far left or right? How far up?", a + " to the side and " + b + " up. Now Pythagoras."], worked: ["To the side: " + a + ". Up: " + b + ".", "$" + a + "^2 + " + b + "^2 = " + c * c + "$.", "$sqrt(" + c * c + ") = " + c + "$."], wrong: [{ v: a + b, m: "That is walking around the corner. Fly straight!" }, { v: c * c, m: "Now take the root." }] };
  } });

  MQ.skill("similar", { name: "Same shape, new size", level: 5, gen: function (r, d) {
    var s = r.int(1, 2 + (d > 1)), k = r.int(3, 5 + 2 * d), h = d < 3 ? r.int(1, 3) : r.int(2, 9) / 2, S = s * k, H = h * k; if (h === s) h = h + 1, H = h * k;
    return { q: "A " + h + " m stick has a " + s + " m shadow. A tree has a " + S + " m shadow. How high?", type: "dec", answer: H, h: ["How many times longer is the big shadow?", "$" + S + " ÷ " + s + " = " + k + "$ times."], worked: ["The shadow is $" + S + " ÷ " + s + " = " + k + "$ times longer.", "So the tree is " + k + " times higher.", "$" + k + " × " + h + " = " + H + "$ m."], wrong: [{ v: h + S - s, m: "Shapes grow by times, not by plus." }, { v: S, m: "That is the shadow. The height is different." }, { v: k, m: "That is how many times. Now times the stick." }].filter(function (w) { return w.v !== H; }) };
  } });

  MQ.skill("volume", { name: "Volume", level: 5, gen: function (r, d) {
    var a = r.int(2, 4 + d), b = r.int(2, 4 + d), c = r.int(2, 3 + d), v = a * b * c;
    if (d > 2 && r.yes()) { a = r.int(1, 5); v = rd(3.14 * a * a * c); return { q: "A can: radius " + a + " cm, height " + c + " cm. How much fits in? Use 3.14.", type: "dec", tol: 0.0006 * a * a * c + 0.051, answer: v, h: ["First the floor: a circle.", "Floor: $3.14 × " + a * a + " = " + rd(3.14 * a * a) + "$. Now times the height."], worked: ["Floor: $3.14 × " + a + "^2 = " + rd(3.14 * a * a) + "$.", "Height: " + c + ".", "$" + rd(3.14 * a * a) + " × " + c + " = " + v + "$."], wrong: [{ v: rd(3.14 * a * a), m: "That is only the floor. Now times the height." }, { v: rd(3.14 * 2 * a * c), m: "Square the radius for the floor." }] }; }
    return { q: "A box: " + a + " by " + b + " by " + c + " cm. How many cubes of 1 cm?", answer: v, h: ["How many cubes cover the floor?", "Floor: $" + a + " × " + b + " = " + a * b + "$. There are " + c + " floors."], worked: ["One floor: $" + a + " × " + b + " = " + a * b + "$.", c + " floors: $" + c + " × " + a * b + " = " + v + "$.", v + " cubes."], wrong: [{ v: a * b, m: "That is only one floor." }, { v: a + b + c, m: "Volume is times, not plus." }] };
  } });

  MQ.skill("trig-ratio", { name: "Sine, cosine, tangent", level: 5, gen: function (r, d) {
    var t = triple(r, d), a = t[0], o = t[1], c = t[2], w = r.pick(d < 2 ? ["sin", "cos"] : ["sin", "cos", "tan"]), A = w === "sin" ? [o, c] : w === "cos" ? [a, c] : [o, a], N = { sin: "opposite over longest", cos: "next to it over longest", tan: "opposite over next to it" }[w], all = [[o, c], [a, c], [o, a], [c, o]];
    return { q: "How much is **" + w + "** of the purple angle? Write a fraction.", fig: ["rtri", { w: a, h: o, lw: a, lh: o, lc: c, ang: "α" }], type: "frac", answer: red(A[0], A[1]), h: ["Opposite is " + o + ". Next to it is " + a + ". Longest is " + c + ".", w + " is " + N + "."], worked: ["Opposite: " + o + ". Next to: " + a + ". Longest: " + c + ".", w + " is " + N + ".", "So $" + A[0] + "/" + A[1] + "$."], wrong: all.filter(function (q) { return q[0] !== A[0] || q[1] !== A[1]; }).map(function (q) { return { v: q, m: "Other sides. " + w + " is " + N + "." }; }) };
  } });

  MQ.skill("trig-side", { name: "Find a height with an angle", level: 5, gen: function (r, d) {
    var T = r.pick(d < 2 ? [["sin", 30, 0.5]] : [["sin", 30, 0.5], ["sin", 37, 0.6], ["sin", 53, 0.8], ["tan", 45, 1], ["tan", 27, 0.5], ["tan", 56, 1.5]]), L = r.int(2, 5 + 4 * d) * (d < 3 ? 2 : 1), s = rd(L * T[2]), sin = T[0] === "sin";
    return { q: sin ? "A ladder is " + L + " m long. It leans at " + T[1] + "°. How high does it reach?" : "You stand " + L + " m from a tree. You look up at " + T[1] + "°. How high is it above your eye?", f: T[0] + "(" + T[1] + "°) ≈ " + T[2], type: "dec", tol: 0.02 * L * T[2], answer: s, h: [sin ? "Height ÷ ladder is the sine." : "Height ÷ distance is the tangent.", "So height is $" + L + " × " + T[2] + "$."], worked: [sin ? "Sine is height over ladder." : "Tangent is height over distance.", "So height is " + L + " times " + T[2] + ".", "$" + L + " × " + T[2] + " = " + s + "$ m."], wrong: [{ v: rd(L / T[2]), m: "Multiply, do not divide." }, { v: L * T[1], m: "Use the " + (sin ? "sine" : "tangent") + " value, not the degrees." }] };
  } });

  MQ.skill("radians", { name: "Degrees and radians", level: 5, gen: function (r, d) {
    var L = d < 2 ? [180, 90, 360, 270] : d < 4 ? [180, 90, 45, 60, 30, 270, 360, 120] : [135, 150, 225, 240, 300, 315, 330, 210, 60, 45, 30], g = r.pick(L), A = red(g, 180), back = r.yes(), F = A[1] === 1 ? (A[0] === 1 ? "π" : A[0] + "π") : (A[0] === 1 ? "π" : A[0] + "π") + "/" + A[1];
    if (back) return { q: "How many degrees is $" + F + "$?", answer: g, h: ["π is half a turn: 180°.", "Put 180 in for π."], worked: ["π means 180°.", "$180 × " + A[0] + "/" + A[1] + " = " + g + "$.", "So " + g + "°."], wrong: [{ v: 2 * g, m: "π is half a turn, 180°. Not 360°." }, { v: g / 2, m: "π is 180°, not 90°." }] };
    return { q: g + "° is how many π?", f: g + "° = □ × π", type: "frac", answer: A, h: ["180° is one π.", "What part of 180 is " + g + "?"], worked: ["180° is 1 π.", "$" + g + "/180 = " + A[0] + "/" + A[1] + "$.", "So $" + g + "° = " + F + "$."], wrong: [{ v: [A[0], 2 * A[1]], m: "Compare with half a turn, 180°." }, { v: [A[1], A[0]], m: "Upside down. " + g + " goes on top." }] };
  } });

  MQ.skill("circle-point", { name: "Points on the unit circle", level: 5, gen: function (r, d) {
    var g = r.pick(d < 3 ? [0, 90, 180, 270] : [0, 90, 180, 270, 360, 450, -90]), sin = r.yes(), s = Math.round(sin ? Math.sin(g * Math.PI / 180) : Math.cos(g * Math.PI / 180)) || 0, o = Math.round(sin ? Math.cos(g * Math.PI / 180) : Math.sin(g * Math.PI / 180)) || 0, m = ((g % 360) + 360) % 360, W = { 0: "right", 90: "top", 180: "left", 270: "bottom" }[m];
    return { q: "Turn " + big(g) + "°. How much is the " + (sin ? "sine" : "cosine") + "?", f: (sin ? "sin" : "cos") + "(" + g + "°) = □", answer: s, h: ["Start on the right. Turn " + (g < 0 ? "the other way" : "to the left") + ".", "You are at the " + W + ". " + (sin ? "Sine is the height." : "Cosine is left or right.")], worked: ["After " + big(g) + "° you are at the " + W + ".", (sin ? "Sine is the height." : "Cosine is the left-right place."), "So it is " + big(s) + "."], wrong: [{ v: o, m: "That is the " + (sin ? "cosine" : "sine") + ". " + (sin ? "Sine is the height." : "Cosine is left or right.") }] };
  } });

  MQ.skill("wave-read", { name: "Read a wave", level: 5, gen: function (r, d) {
    var f = r.int(1, 3 + d), a = r.int(1, 4 + d);
    return { q: "The top is " + a + " units above the middle. How high is the wave, and how many full waves?", fig: ["wave", { list: [[a, f]], max: a }], type: "pair", labels: ["height", "waves"], answer: [a, f], h: ["Height goes from the middle to the top.", "Count the tops. Each full wave has one."], worked: ["From the middle to the top: " + a + ".", "Count the tops: " + f + ".", "Height " + a + ", " + f + " full waves."], wrong: [{ v: [2 * a, f], m: "Measure from the middle, not from the bottom." }, { v: [a, 2 * f], m: "One full wave is a hill **and** a valley." }] };
  } });

  MQ.skill("identity", { name: "Sine and cosine together", level: 5, gen: function (r, d) {
    var t = r.pick(d < 3 ? [[0.6, 0.8], [0.8, 0.6]] : [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28], [0, 1], [1, 0]]), sin = r.yes(), A = sin ? "sin" : "cos", O = sin ? "cos" : "sin", q = rd(t[0] * t[0], 4), sq = d > 1 && r.yes(), n = r.int(1, 9) / 10;
    if (sq) return { q: "$" + A + "(θ)^2 = " + n + "$. How much is $" + O + "(θ)^2$?", type: "dec", answer: rd(1 - n), h: ["The two squares always make 1.", "$1 - " + n + "$"], worked: ["$sin(θ)^2 + cos(θ)^2 = 1$.", "So $1 - " + n + " = " + rd(1 - n) + "$.", "Done. No angle needed!"], wrong: [{ v: n, m: "Together they make 1. What is missing?" }, { v: rd(1 - n * n, 4), m: "It is squared already. Just subtract." }] };
    return { q: "First quarter turn. $" + A + "(θ) = " + t[0] + "$. How much is $" + O + "(θ)$?", type: "dec", tol: 0.001, answer: t[1], h: ["$sin(θ)^2 + cos(θ)^2 = 1$", "$1 - " + q + " = " + rd(1 - q, 4) + "$. Now the root."], worked: ["$" + t[0] + "^2 = " + q + "$.", "$1 - " + q + " = " + rd(1 - q, 4) + "$.", "$sqrt(" + rd(1 - q, 4) + ") = " + t[1] + "$."], wrong: [{ v: rd(1 - t[0]), m: "The **squares** make 1, not the numbers." }, { v: rd(1 - q, 4), m: "That is the square. Now take the root." }].filter(function (w) { return w.v !== t[1]; }) };
  } });
})(typeof window !== "undefined" ? window : globalThis);
