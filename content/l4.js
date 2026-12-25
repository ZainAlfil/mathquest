/* Level 4: Curves and Growth */
(function (root) {
  "use strict";
  var MQ = root.MQ, c = MQ.c;

  MQ.mission({ id: "n4-1", e: "🏭", time: 18, recap: "One number in, exactly one number out.", skills: ["fn-eval", "fn-rule"], cards: [
    c.words(["function", "domain", "range"], ["f(x)"]),
    c.say("A vending machine", ["You press B4. Out comes a cola.", "Press B4 again. Cola again.", "Same button, same thing. That is a function."], { tag: "think", fig: ["flow", { items: [["3", "in", "y"], ["× 2 + 1", "machine f"], ["7", "out", "g"]] }] }),
    c.say("How to read it", ["$f(x)$ says: “f of x”.", "f is the name of the machine.", "x is what you put in.", "It does **not** mean f times x."]),
    c.guess("A machine turns 0 into 1. And 1 into 3. What about 2?", ["4", "5", "6"], 1, "Each step adds 2. So 1, 3, 5. Now test it!"),
    c.toy("machine", "The secret machine", { f: "2x + 1" }, ["Put in some numbers.", "Find the rule."]),
    c.steps("Use a machine", "f(x) = 3x + 2", [["f(4)", "4 goes in. Put 4 in for x."], ["3 × 4 = 12", "First times 3."], ["12 + 2 = 14", "Then plus 2. Out comes 14."]]),
    c.train("fn-eval", 4),
    c.say("Why start with 0?", ["Put 0 in. The x-part disappears.", "Only the plain number is left.", "Then look at the steps. That is the number at x."], { tag: "why", fig: ["table", { head: ["in: x", "out"], rows: [["0", "4"], ["1", "7"], ["2", "10"], ["3", "13"]] }] }),
    c.steps("You help: find the rule", "f(x) = □x + □", [["f(0) = 4", "0 goes in. 4 comes out."], ["7 - 4 = 3", "How big is each step?", "The outputs are 4, 7, 10. How big is each step?", 3], ["f(x) = 3x + 4", "Step 3, start 4."]]),
    c.train("fn-rule", 4),
    c.say("What may go in? What can come out?", ["You cannot buy −2 apples.", "So the **domain** starts at 0.", "The price is never negative.", "So the **range** starts at 0 too."], { fig: ["plane", { curves: [["x^2", "y = x²"]], pts: [[0, 0]] }] }),
    c.code("A function in JavaScript", ["You know these already!", "The machine has a name and an input."], ["function f(x) {", "  return 3 * x + 2;", "}", "console.log(f(4));", "", "// Try it: a machine for a taxi price", "// 4 € to start, 2 € for each km", "function taxi(km) { return 4 + 2 * km; }", "console.log(taxi(10));"])
  ] });

  MQ.mission({ id: "n4-2", e: "🚂", time: 18, recap: "Every part times every part. The rectangle shows it.", skills: ["expand", "degree"], cards: [
    c.words(["polynomial", "degree", "term"], ["²"]),
    c.say("A train of powers", ["A polynomial is like a train.", "Each wagon is a power of x.", "$x^2 + 5x + 6$ has three wagons."], { tag: "think", fig: ["qtiles", { a: 3, b: 2 }] }),
    c.guess("$(x + 3)(x + 2)$. How many parts has the rectangle?", ["2", "3", "4"], 2, "2 parts across, 2 parts down. That makes 4."),
    c.toy("qtiles", "Build a rectangle", { s: 5, p: 6 }, ["Yellow is $x^2$. Green strips are x.", "Blue ones are 1."]),
    c.say("Why four parts?", ["The sides are $x + 3$ and $x + 2$.", "The lines cut it into four fields.", "Forget no field!"], { tag: "why", fig: ["area", { cols: [["x", 5], ["3", 3]], rows: [["x", 5], ["2", 2]], cells: [["x²", "3x"], ["2x", "6"]] }] }),
    c.steps("Without brackets", "(x + 3)(x + 2)", [["x × x = x^2", "Field 1."], ["3x + 2x = 5x", "Fields 2 and 3: the strips."], ["3 × 2 = 6", "Field 4: the corner."], ["(x + 3)(x + 2) = x^2 + 5x + 6", "All together."]]),
    c.steps("You help", "(x + 4)(x + 5)", [["x × x = x^2", "Field 1."], ["4x + 5x = 9x", "The strips.", "How many x-strips?", 9], ["4 × 5 = 20", "The corner.", "How big is the corner?", 20], ["(x + 4)(x + 5) = x^2 + 9x + 20", "Done."]]),
    c.train("expand", 4),
    c.say("The biggest power wins", ["Degree 1: a straight line.", "Degree 2: one bend.", "Degree 3: often two bends."], { fig: ["plane", { curves: [["x", "degree 1"], ["x^2 - 3", "degree 2"], ["0.3x^3 - 2x", "degree 3"]] }] }),
    c.train("degree", 3),
    c.quiz("Is $(x + 3)^2$ the same as $x^2 + 9$?", ["Yes", "No"], 1, "The strips are missing! It is $x^2 + 6x + 9$.")
  ] });

  MQ.mission({ id: "n4-3", e: "🧱", time: 16, recap: "Find two numbers: times makes the end, plus makes the middle.", skills: ["factor", "expand"], cards: [
    c.words(["factoring", "factor"]),
    c.say("Go back the other way", ["You have the tiles.", "Can you lay a full rectangle?", "Then its sides are the brackets."], { tag: "think", fig: ["qtiles", { a: 4, b: 2 }] }),
    c.guess("You have 7 strips and 12 ones. Which sides fit?", ["$x + 3$ and $x + 4$", "$x + 6$ and $x + 2$", "$x + 7$ and $x + 5$"], 0, "$3 + 4 = 7$ strips. $3 × 4 = 12$ ones."),
    c.toy("qtiles", "Fill the rectangle", { s: 7, p: 12 }, ["Watch the strips and the ones."]),
    c.say("Why plus and times?", ["The strips lie on two sides. You add them.", "The ones fill the corner. You multiply.", "So look for two numbers that do both."], { tag: "why", fig: ["area", { cols: [["x", 5], ["3", 3]], rows: [["x", 5], ["4", 4]], cells: [["x²", "3x"], ["4x", "12"]] }] }),
    c.steps("Find the brackets", "x^2 + 8x + 15", [["1 × 15 = 15", "Times fits. But $1 + 15$ is 16. No."], ["3 × 5 = 15", "Times fits."], ["3 + 5 = 8", "Plus fits too!"], ["(x + 3)(x + 5) = x^2 + 8x + 15", "Those are the brackets."]]),
    c.steps("You help", "x^2 + 9x + 14", [["2 × 7 = 14", "Which number goes with 2?", "2 times what makes 14?", 7], ["2 + 7 = 9", "Check plus.", "And $2 + 7$ is…", 9], ["(x + 2)(x + 7) = x^2 + 9x + 14", "Done."]]),
    c.train("factor", 5),
    c.say("With minus signs", ["End is minus? One number is minus.", "End is plus, middle is minus? Both are minus."], { fig: ["table", { head: ["times", "plus", "numbers"], rows: [["−6", "1", "−2 and 3"], ["−6", "−1", "−3 and 2"], ["6", "−5", "−3 and −2"]] }] }),
    c.quiz("Times −10, plus 3. Which two numbers?", ["−2 and 5", "2 and −5", "−2 and −5"], 0, "$-2 × 5 = -10$ and $-2 + 5 = 3$.")
  ] });

  MQ.mission({ id: "n4-4", e: "🏀", time: 20, recap: "A thrown ball draws a parabola. It has one turning point.", skills: ["quad-zeros", "vertex"], cards: [
    c.words(["quadratic", "parabola", "vertex", "zeros"]),
    { t: "try", h: "Throw a ball", mats: ["a soft ball or a sock ball", "a phone with a camera"], steps: ["Lay the phone on its side. Film from the side.", "Throw the ball softly up and forward.", "Watch it in slow motion.", "Follow the ball with your finger."], expect: "A smooth hill. Left and right look the same.", fix: ["No phone? Watch water from a bottle or hose.", "Too fast? Throw higher and softer."], observe: { q: "Where is the ball slowest?", opts: ["At the start", "At the top", "At the end"], a: 1, why: "At the top it stops climbing. Then it falls." } },
    c.guess("Throw a ball up with 20 metres per second. How long does it fly?", ["2 seconds", "4 seconds", "20 seconds"], 1, "2 seconds up and 2 seconds down. Try it!"),
    c.toy("ball", "The ball toy", { land: 4 }, ["Set the speed. Move the time.", "When does it touch the ground?"]),
    c.say("The formula of the ball", ["Speed pulls it up: $20t$.", "The earth pulls it down: $5t^2$.", "Height is $20t - 5t^2$."], { tag: "think", fig: ["ball", { v: 20, t: 2 }] }),
    c.say("Three special places", ["Two places at height 0: the **zeros**.", "One turning point: the **vertex**.", "It lies in the middle of the zeros."], { fig: ["plane", { curves: [["(x - 1)(x - 5)"]], pts: [[1, 0, "zero"], [5, 0, "zero"], [3, -4, "vertex", 44]] }] }),
    c.say("Why does a product help?", ["When is $a × b$ equal to 0?", "Only when a is 0 or b is 0.", "So each bracket gives one zero."], { tag: "why" }),
    c.steps("Find the zeros", "(x - 2)(x + 3) = 0", [["x - 2 = 0", "Bracket 1 can be 0."], ["x = 2", "First zero."], ["x + 3 = 0", "Bracket 2 can be 0."], ["x = -3", "Second zero."]]),
    c.train("quad-zeros", 4),
    c.toy("parab", "Move the parabola", { a: -1, h: 2, k: 3 }, ["a opens or turns it. h and k move it."]),
    c.steps("You help: turning point", "y = (x - 4)^2 + 1", [["x - 4 = 0", "A square is smallest at 0."], ["x = 4", "Solve it.", "Which x makes the bracket 0?", 4], ["y = 1", "The square is 0 now.", "What is left for y?", 1]]),
    c.train("vertex", 4)
  ] });

  MQ.mission({ id: "n4-5", e: "🔦", time: 20, recap: "Read a, b, c. Put them in. Work slowly from inside out.", skills: ["discriminant", "quad-solve"], cards: [
    c.words(["discriminant", "square root", "coefficient"], ["±", "√"]),
    c.say("A formula that always works", ["Some quadratics do not factor nicely.", "This formula solves all of them.", "It looks scary. It is only small parts."], { tag: "think", fig: ["plane", { curves: [["x^2 - 2x - 2"]], pts: [[2.732, 0], [-0.732, 0]] }] }),
    { t: "decode", h: "Decode the whole formula", f: "{x:x} = ({nb:-b} {pm:±} {r:sqrt({b2:b^2} - {ac:4a c})})/{d:(2a)}", parts: { x: { n: "The answers", say: "x", f: "x", m: "Where the curve crosses the x-axis." }, nb: { n: "Minus b", say: "minus b", f: "-b", m: "Turn the sign of b.", ex: "b is 6? Then −6." }, pm: { n: "Plus or minus", say: "plus or minus", op: "±", m: "Do it twice. Once plus, once minus." }, r: { n: "The root", say: "the square root of", op: "√", m: "How far left and right from the middle." }, b2: { n: "b squared", say: "b squared", f: "b^2", m: "b times itself. Never negative." }, ac: { n: "Four a c", say: "four a c", f: "4a c", m: "4 times a times c." }, d: { n: "Two a", say: "two a", f: "2a", m: "Divide everything on top by this." } } },
    c.steps("Read a, b and c", "x^2 + 6x + 5 = 0", [["a = 1", "The number at $x^2$. No number means 1."], ["b = 6", "The number at x."], ["c = 5", "The plain number."]]),
    c.guess("How many zeros can a parabola have?", ["Always 2", "0, 1 or 2", "As many as you like"], 1, "It can cross twice, just touch, or miss."),
    c.toy("disc", "Hunt for the one answer", {}, ["Move b and c.", "Watch $b^2 - 4a c$."]),
    c.say("Why the root decides", ["Above 0: plus and minus give two answers.", "Exactly 0: plus 0 and minus 0 are the same.", "Below 0: no real root. No crossing."], { tag: "why", fig: ["plane", { curves: [["(x + 3)^2 - 3", "two"], ["x^2", "one"], ["(x - 3)^2 + 2", "none"]] }] }),
    c.train("discriminant", 4),
    c.steps("The full formula", "x^2 + 6x + 5 = 0", [["6^2 - 4 × 1 × 5 = 16", "First the part under the root."], ["sqrt(16) = 4", "Take the root."], ["(-6 + 4)/2 = -1", "Once with plus."], ["(-6 - 4)/2 = -5", "Once with minus."]]),
    c.steps("You help", "x^2 - 7x + 10 = 0", [["(-7)^2 - 4 × 1 × 10 = 9", "Under the root.", "$49 - 40$ is…", 9], ["sqrt(9) = 3", "The root.", "The root of 9?", 3], ["(7 + 3)/2 = 5", "Plus. Minus b is +7 here."], ["(7 - 3)/2 = 2", "And minus.", "$4 ÷ 2$ is…", 2]]),
    c.train("quad-solve", 5),
    c.code("Let the computer do it", ["The same formula in code.", "Change a, b and c."], ["let a = 1, b = -7, c = 10;", "let D = b * b - 4 * a * c;", "if (D < 0) console.log('no answer');", "else {", "  let r = Math.sqrt(D);", "  console.log((-b + r) / (2 * a));", "  console.log((-b - r) / (2 * a));", "}"])
  ] });

  MQ.mission({ id: "n4-6", e: "🦠", time: 20, recap: "Growth by percent is times, again and again.", skills: ["growth", "half-life"], cards: [
    c.words(["exponential growth", "growth factor", "half-life", "interest"], ["e"]),
    { t: "try", h: "Fold a paper", mats: ["one big sheet of paper"], steps: ["Fold it in half. 2 layers.", "Fold it again. Count the layers.", "Write down: 2, 4, 8…", "Go on until you cannot."], expect: "Most people stop at 6 or 7 folds.", fix: ["Too hard at 5? Use thinner paper.", "Lost count? Double the last number."], observe: { q: "How many layers after 7 folds?", opts: ["14", "49", "128"], a: 2, why: "$2^7 = 128$. That is a thick book!" } },
    c.say("Rice on a chessboard", ["1 grain on field 1. Then 2, 4, 8…", "Field 8 has 128 grains.", "Field 64 has more than all the rice on earth."], { tag: "think", fig: ["columns", { vals: [1, 2, 4, 8, 16, 32, 64, 128] }] }),
    c.guess("100 € grow by 10% each year. After 10 years?", ["200 €", "About 260 €", "1000 €"], 1, "The interest earns interest too. So more than 200."),
    c.toy("grow", "The money machine", {}, ["Green: with interest on interest.", "Blue: without."]),
    c.say("Why times?", ["You keep all: 100%.", "You get 10% more. Together 110%.", "110% is 1.1. So each year: times 1.1."], { tag: "why", fig: ["pct", { p: 100, whole: 100, unit: "€" }] }),
    c.steps("Two years", "200 × 1.1^2", [["200 × 1.1 = 220", "Year 1: plus 20 €."], ["220 × 1.1 = 242", "Year 2: plus 22 €. More than before!"]]),
    c.steps("You help", "5 × 2^4", [["2^4 = 16", "Double it 4 times.", "$2 × 2 × 2 × 2$ is…", 16], ["5 × 16 = 80", "Times the start.", "$5 × 16$ is…", 80]]),
    c.train("growth", 4),
    c.say("Down works too", ["Coffee at 16:00: 80 mg caffeine.", "After about 5 hours: 40 mg.", "After 10 hours: 20 mg. Half each time."], { fig: ["columns", { vals: [80, 40, 20, 10], names: ["0 h", "5 h", "10 h", "15 h"] }] }),
    c.train("half-life", 4),
    c.code("Meet the number e", ["1 € with 100% interest in a year.", "Paid once: 2 €. Paid in small parts: more.", "It comes near 2.718. That is e."], ["for (let n of [1, 2, 12, 365, 1000000]) {", "  console.log(n + ' parts: ' + (1 + 1 / n) ** n);", "}"])
  ] });

  MQ.mission({ id: "n4-7", e: "🔐", time: 18, recap: "A logarithm counts: how often do I multiply?", skills: ["log", "bits"], cards: [
    c.words(["logarithm", "bit", "exponent"], ["log"]),
    c.say("Three questions, one family", ["$2^3 = □$ asks for the result.", "$□^3 = 8$ asks for the base.", "$2^□ = 8$ asks: how often? That is the log."], { tag: "think", fig: ["flow", { items: [["2", "base"], ["3", "how often", "y"], ["8", "result", "g"]] }] }),
    c.guess("How often times 10 to get one million?", ["6", "10", "100 000"], 0, "One million has 6 zeros. Each × 10 adds one."),
    c.toy("logs", "The log slider", { goal: 6 }, ["Each step is × 10.", "The numbers run. The log walks."]),
    c.say("Why is it useful?", ["Some numbers are tiny, others are huge.", "The log makes them easy to compare.", "Times 10 becomes just plus 1."], { tag: "why", fig: ["table", { head: ["number", "log"], rows: [["10", "1"], ["1 000", "3"], ["1 000 000", "6"]] }] }),
    c.steps("Find a log", "log_2(32) = □", [["2 × 2 × 2 = 8", "Three times. Too small."], ["2 × 2 × 2 × 2 × 2 = 32", "Five times. That is it."], ["log_2(32) = 5", "Count: 5."]]),
    c.steps("You help", "log_3(81) = □", [["3 × 3 = 9", "Two times."], ["9 × 9 = 81", "Two times and two times."], ["log_3(81) = 4", "Count them all.", "How many threes?", 4]]),
    c.train("log", 5),
    c.say("Sound uses logs", ["10 decibel more: 10 times the power.", "20 decibel more: 100 times.", "So 90 is much louder than 60."], { fig: ["table", { head: ["decibel", "power"], rows: [["+10", "× 10"], ["+20", "× 100"], ["+30", "× 1 000"]] }] }),
    c.toy("password", "How strong is a password?", {}, ["Choose the signs. Choose the length.", "Only for random passwords!"]),
    c.train("bits", 3),
    c.quiz("What helps a password most?", ["One strange sign", "More length", "Your birthday"], 1, "Each new place multiplies all the choices again.")
  ] });

  MQ.mission({ id: "n4-8", e: "🪜", time: 20, recap: "Find the step. Is it plus or times?", skills: ["seq-add", "seq-times", "sum"], cards: [
    c.words(["sequence", "series"], ["Σ", "…"]),
    c.say("Two kinds of steps", ["3, 7, 11, 15: always plus 4.", "3, 6, 12, 24: always times 2.", "Plus is a staircase. Times is a rocket."], { tag: "think", fig: ["columns", { vals: [3, 7, 11, 15, 19], also: [3, 6, 12, 24, 48] }] }),
    c.say("Why one step less?", ["The first number needs no step.", "To number 5 you take 4 steps.", "Like floors: from 1 to 5 are 4 stairs."], { tag: "why", fig: ["line", { from: 0, to: 24, step: 4, jumps: [[4, 8, "+4"], [8, 12, "+4"], [12, 16, "+4"], [16, 20, "+4"]], dots: [[4], [20]] }] }),
    c.steps("Number 20 in a row", '"5, 8, 11, 14, …"', [["8 - 5 = 3", "Each step is plus 3."], ["19 × 3 = 57", "19 steps to number 20."], ["5 + 57 = 62", "Add the start."]]),
    c.train("seq-add", 4),
    c.train("seq-times", 3),
    c.guess("How much is 1 + 2 + 3 + … + 10?", ["55", "100", "45"], 0, "There is a trick without counting. See it next."),
    c.toy("stairs", "Two staircases", { goal: 10 }, ["Set 10 steps.", "Then add the second staircase."]),
    { t: "decode", h: "Decode the sum sign", f: "{s:Σ({k:k=1}, {n:4}, {r:2k})} = {t:20}", parts: { s: { n: "Sigma", say: "the sum", op: "Σ", m: "Add up everything. Like a loop." }, k: { n: "Start", say: "from k equals 1", f: "k = 1", m: "Below: where counting starts." }, n: { n: "End", say: "to four", f: "4", m: "Above: where counting stops." }, r: { n: "The rule", say: "two k", f: "2k", m: "What you add each time.", ex: "2, 4, 6, 8" }, t: { n: "Result", say: "twenty", f: "20", m: "$2 + 4 + 6 + 8 = 20$" } } },
    c.steps("You help: 1 to 20", "Σ(k=1, 20, k)", [["1 + 20 = 21", "First plus last.", "How much is the first pair?", 21], ["20 ÷ 2 = 10", "So many pairs.", "How many pairs?", 10], ["10 × 21 = 210", "Pairs times pair."]]),
    c.train("sum", 4),
    c.code("Sigma is a loop", ["Start, end, rule. All are there."], ["let sum = 0;", "for (let k = 1; k <= 4; k++) {", "  sum = sum + 2 * k;", "}", "console.log(sum);", "", "// Try it: add 1 to 100"])
  ] });
})(typeof window !== "undefined" ? window : globalThis);
