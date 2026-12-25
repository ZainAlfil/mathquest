/* Level 2: Powers and Patterns */
(function (root) {
  "use strict";
  var MQ = root.MQ, c = MQ.c;

  MQ.mission({ id: "n2-1", e: "🚦", time: 16, recap: "Brackets, powers, times and divide, plus and minus.", skills: ["order-ops"], cards: [
    c.words(["operation", "expression"], ["( )"]),
    c.say("Shopping shows the order", ["1 bread for 3 €. And 4 milks for 2 € each.", "$3 + 4 × 2$. You pay 11 €, not 14 €.", "The milks belong together. Times goes first."], { tag: "think", fig: ["flow", { items: [["3 €", "bread"], ["4 × 2 €", "milk", "y"], ["11 €", "pay", "g"]], op: ["+", "="] }] }),
    c.guess("$10 - 2 × 3$ is…", ["24", "4", "14"], 1, "Times first: 6. Then $10 - 6 = 4$."),
    c.toy("order", "Tap the next step", { list: [["2", "+", "3", "×", "4"], ["(", "2", "+", "3", ")", "×", "4"], ["10", "−", "2", "^", "3", "+", "1"], ["20", "÷", "(", "7", "−", "2", ")", "×", "3"]] }, ["Tap the sign that comes first.", "Go on until one number is left."]),
    c.say("The strong ones go first", ["1. Brackets.", "2. Powers.", "3. Times and divide, left to right.", "4. Plus and minus, left to right."], { fig: ["flow", { items: [["( )", "first", "y"], ["2³", "second", "p"], ["× ÷", "third", "b"], ["+ −", "last", "g"]] }] }),
    c.say("Why times beats plus", ["$4 × 2$ is short for $2 + 2 + 2 + 2$.", "So $3 + 4 × 2$ means $3 + 2 + 2 + 2 + 2$.", "Write it long and you see: 11."], { tag: "why" }),
    c.steps("Step by step", "2 × (5 + 3) - 4 = □", [["5 + 3 = 8", "The bracket first."], ["2 × 8 = 16", "Then times."], ["16 - 4 = 12", "Minus is last."]]),
    c.steps("You help", "20 - 3 × (1 + 4) = □", [["1 + 4 = 5", "The bracket.", "What is in the bracket?", 5], ["3 × 5 = 15", "Now times.", "How much is $3 × 5$?", 15], ["20 - 15 = 5", "Minus is last."]]),
    c.train("order-ops", 5),
    c.code("Ask the computer", ["Code follows the same order.", "In code, times is `*` and power is `**`.", "Guess each line. Then press Run."], ["console.log(2 + 3 * 4);", "console.log((2 + 3) * 4);", "console.log(10 - 2 ** 3 + 1);", "// now write your own line:"])
  ] });

  MQ.mission({ id: "n2-2", e: "🔋", time: 18, recap: "The small number says how often you multiply.", skills: ["powers", "power-rules"], cards: [
    c.words(["power", "exponent", "base"], ["²", "xⁿ"]),
    { t: "try", h: "Fold paper", mats: ["1 sheet of paper"], steps: ["Fold the paper in half. 2 layers.", "Fold again. Count the layers.", "Go on as long as you can.", "Write the layers: 2, 4, 8…"], expect: "2, 4, 8, 16, 32, 64. After 6 or 7 folds: stop!", fix: ["Too thick? Use thin or bigger paper.", "Cannot count layers? Just double each time."], observe: { q: "How many folds could you do?", opts: ["3 to 5", "6 or 7", "10 or more"], why: "Most people stop at 6 or 7. Doubling is strong!" } },
    c.say("Powers are short writing", ["$2 × 2 × 2 × 2 × 2$ is long.", "Write $2^5$ instead.", "Big number: what. Small number: how often."], { tag: "think", f: "2^5 = 2 × 2 × 2 × 2 × 2 = 32" }),
    c.guess("Fold paper 42 times. How thick is it?", ["As high as a house", "As high as a mountain", "Further than the Moon"], 2, "About 440 000 km. The Moon is 384 000 km away!"),
    c.toy("powers", "Growing fast", { base: 2, goal: 1000000 }, ["How often must 2 double?", "Find the first step past one million."]),
    c.say("Squared and cubed", ["$3^2$ is the area of a square. Say: 3 squared.", "$3^3$ is a cube of blocks. Say: 3 cubed."], { fig: ["squares", { list: [1, 2, 3, 4, 5] }] }),
    c.train("powers", 4),
    c.say("Why the small numbers add", ["$2^3 × 2^2$ written long:", "$(2 × 2 × 2) × (2 × 2)$. Count the 2s: five.", "So $2^3 × 2^2 = 2^5$."], { tag: "why" }),
    c.say("Why anything to the 0 is 1", ["Go down the stairs: 8, 4, 2, …", "Each step divides by 2.", "After 2 comes 1. So $2^0 = 1$."], { tag: "why", fig: ["table", { head: ["power", "result"], rows: [["2³", "8"], ["2²", "4"], ["2¹", "2"], ["2⁰", "1"]] }] }),
    c.steps("You help", "5^6 / 5^2 = 5^□", [["5^6", "6 fives on top. 2 fives below."], ["6 - 2 = 4", "2 of them cancel.", "How many fives stay on top?", 4], ["5^6 / 5^2 = 5^4", "Done."]]),
    c.train("power-rules", 4),
    { t: "decode", h: "Decode a power", f: "{b:2}^{n:10} = {r:1024}", parts: { b: { n: "Base", say: "two", f: "2", m: "The number that gets multiplied." }, n: { n: "Exponent", say: "to the power of ten", f: "10", m: "How often it is multiplied.", ex: "Ten 2s in a row." }, r: { n: "Result", say: "one thousand twenty-four", f: "1024", m: "What you get.", ex: "10 bits can make 1024 patterns." } } }
  ] });

  MQ.mission({ id: "n2-3", e: "🌱", time: 15, recap: "A root asks: how long is the side of the square?", skills: ["roots", "root-between"], cards: [
    c.words(["square root", "square number", "area"], ["√", "≈"]),
    c.say("From area back to side", ["A square room has 25 tiles.", "How long is one side? 5 tiles.", "The root of 25 is 5."], { tag: "think", fig: ["area", { cols: [["5", 5]], rows: [["5", 5]], grid: true, cells: [["25"]], h: 280 }] }),
    c.guess("Is the root of 50 a whole number?", ["Yes, 25", "Yes, 7", "No, a bit more than 7"], 2, "$7 × 7 = 49$. So the root of 50 is just over 7."),
    c.toy("square", "Square and root", { goal: 81 }, ["Move the side. Watch the area.", "Which side gives 81?"]),
    c.say("They undo each other", ["Square: side → area.", "Root: area → side.", "One goes forward. One goes back."], { tag: "why", fig: ["flow", { items: [["6", "side", "y"], ["36", "area"], ["6", "side again", "g"]], note: "6² = 36   and   √36 = 6" }] }),
    c.steps("Find a root", "sqrt(64) = □", [["7 × 7 = 49", "Try 7. Too small."], ["8 × 8 = 64", "Try 8. It fits!"], ["sqrt(64) = 8", "Done."]]),
    c.train("roots", 4),
    c.say("Roots that are not nice", ["$sqrt(30)$ is no whole number.", "$5^2 = 25$ and $6^2 = 36$.", "So it lies between 5 and 6."], { fig: ["line", { from: 4, to: 7, step: 0.5, dots: [[5.477, "√30"]] }] }),
    c.steps("You help", "sqrt(70) ≈ □", [["8^2 = 64", "Try 8. Too small.", "How much is $8 × 8$?", 64], ["9^2 = 81", "Try 9. Too big.", "How much is $9 × 9$?", 81], ["sqrt(70) ≈ 8.4", "So between 8 and 9. Nearer to 8."]]),
    c.train("root-between", 3),
    { t: "decode", h: "Decode a root", f: "{s:sqrt({a:49})} = {r:7}", parts: { s: { n: "Root sign", say: "the square root of", op: "√", m: "It asks: which number times itself?" }, a: { n: "The area", say: "forty-nine", f: "49", m: "The number under the roof." }, r: { n: "The side", say: "seven", f: "7", m: "The answer. $7 × 7 = 49$." } } }
  ] });

  MQ.mission({ id: "n2-4", e: "💎", time: 18, recap: "Primes are the atoms of numbers.", skills: ["prime", "gcd", "lcm"], cards: [
    c.words(["factor", "multiple", "prime number"]),
    c.say("Which rectangles are possible?", ["12 tiles: you can lay 2 by 6. Or 3 by 4.", "So 2, 3, 4 and 6 are factors of 12.", "7 tiles: only one long row. 7 is prime."], { tag: "think", fig: ["area", { cols: [["4", 4]], rows: [["3", 3]], grid: true, cells: [["12"]] }] }),
    c.guess("Is 1 a prime number?", ["Yes", "No"], 1, "A prime has exactly **two** factors. 1 has only one."),
    c.toy("sieve", "The prime sieve", { n: 60 }, ["Tap 2. All its multiples go out.", "Then 3, 5 and 7. What stays?"]),
    c.say("Every number is built from primes", ["Split a number again and again.", "At the end only primes are left.", "Every number has its own set. Like DNA."], { tag: "why", fig: ["tree", { n: 60 }] }),
    c.train("prime", 3),
    c.steps("The biggest shared factor", "12 → 18", [["12 = 2 × 2 × 3", "Split 12 into primes."], ["18 = 2 × 3 × 3", "Split 18 into primes."], ["2 × 3 = 6", "Both have a 2 and a 3. So 6."]]),
    c.train("gcd", 3),
    c.say("When do two buses meet?", ["Bus A: every 4 minutes. Bus B: every 6.", "4, 8, **12**, 16 and 6, **12**, 18.", "They meet after 12 minutes."], { fig: ["line", { from: 0, to: 14, step: 2, jumps: [[0, 6, "B"], [6, 12, "B"]], dots: [[4], [8], [12, ""]] }] }),
    c.steps("You help: 8 and 6", "6 → 8", [["8 × 2 = 16", "16 does not fit into the table of 6."], ["8 × 3 = 24", "Next step of 8.", "How much is $8 × 3$?", 24], ["24 ÷ 6 = 4", "24 fits both. It is the first one."]]),
    c.train("lcm", 3)
  ] });

  MQ.mission({ id: "n2-5", e: "🔭", time: 16, recap: "The power of 10 says how far the point moves.", skills: ["sci-write", "sci-read"], cards: [
    c.words(["scientific notation", "power"], ["xⁿ"]),
    c.say("Too many zeros", ["Light runs 300 000 000 metres each second.", "Nobody likes counting zeros.", "$3 × 10^8$ is much shorter."], { tag: "think" }),
    c.guess("How often is the Earth wider than you are tall?", ["7000 times", "700 000 times", "7 000 000 times"], 2, "The Earth is about 13 000 000 metres wide. You are about 1.8."),
    c.toy("zoom", "From atom to galaxy", {}, ["One step is about 10 times more.", "Find the Earth."]),
    c.say("The point moves", ["$10^3$ means: three times 10.", "So the point moves 3 places right.", "Minus means left: $10^-3$ is 0.001."], { tag: "why", fig: ["table", { head: ["power", "number"], rows: [["10³", "1000"], ["10²", "100"], ["10¹", "10"], ["10⁰", "1"], ["10⁻¹", "0.1"], ["10⁻²", "0.01"]] }] }),
    c.steps("Big number, short name", "52000 = 5.2 × 10^□", [["5.2", "Put the point after the first digit."], ["52000 = 5.2 × 10000", "How much is missing? 10 000."], ["10^4 = 10000", "That is 4 places."], ["52000 = 5.2 × 10^4", "Done."]]),
    c.train("sci-write", 4),
    c.steps("You help", "3.4 × 10^5 = □", [["3.4 × 10 = 34", "First step to the right."], ["34 × 10^4 = 340000", "4 more steps to the right.", "Which number is it?", 340000]]),
    c.train("sci-read", 4),
    { t: "try", h: "How many grains of rice?", mats: ["rice, sugar or lentils", "a teaspoon", "a cup"], steps: ["Count 20 grains. See how much that is.", "Guess the grains in one teaspoon.", "Count the teaspoons in a cup.", "Multiply. Write it with a power of 10."], expect: "Some thousands. About $5 × 10^3$ for rice.", fix: ["No rice? Use screws, beans or small stones.", "The number can be far off. It is an estimate."], observe: { q: "How big is your estimate?", opts: ["Hundreds", "Thousands", "Millions"], why: "Good. An estimate only needs the right number of zeros." } }
  ] });

  MQ.mission({ id: "n2-6", e: "💡", time: 20, recap: "Binary places double. Hex places are worth 16.", skills: ["bin-read", "bin-write", "hex"], cards: [
    c.words(["binary", "hex", "place value"]),
    c.say("Counting with light switches", ["A computer has only ON and OFF.", "ON is 1. OFF is 0.", "Each place is worth **double** the one before."], { tag: "think", fig: ["bits", { n: 13 }] }),
    { t: "try", h: "Binary with coins", mats: ["8 coins", "paper", "pen"], steps: ["Write 128, 64, 32, 16, 8, 4, 2, 1.", "Put one coin under each number. All tails.", "Turn 8, 4 and 1 to heads.", "Add the numbers with heads."], expect: "$8 + 4 + 1 = 13$. In binary: 1101.", fix: ["No coins? Use cards. Face up is 1.", "Is your row mirrored? The 1 goes on the right."], observe: { q: "All 8 coins show heads. Which number?", opts: ["8", "255", "256"], a: 1, why: "$128+64+32+16+8+4+2+1 = 255$." } },
    c.guess("What is 10 in binary?", ["Ten", "Two", "One"], 1, "A 1 in the 2-place and a 0 in the 1-place. Two!"),
    c.toy("binary", "Make 42", { goal: 42 }, ["Switch the lights.", "Start with the biggest one that fits."]),
    c.say("Why it works", ["Our numbers: 1, 10, 100. Times 10 each step.", "Binary: 1, 2, 4, 8. Times 2 each step.", "Same idea. Only the step is different."], { tag: "why", fig: ["table", { head: ["16", "8", "4", "2", "1"], rows: [["1", "0", "1", "1", "0"], ["16", "0", "4", "2", "0"]] }] }),
    c.train("bin-read", 3),
    c.steps("Write 37 in binary", "37 = 32 + 4 + 1", [["37 - 32 = 5", "32 fits. Light on."], ["5 - 4 = 1", "16 and 8 do not fit. 4 fits.", "How much is left after 4?", 1], ["1 - 1 = 0", "The 1 fits too."], ["37 = 32 + 4 + 1", "So: 1 0 0 1 0 1."]]),
    c.train("bin-write", 3),
    c.say("Hex: 16 digits", ["After 9 come A, B, C, D, E, F.", "A is 10. F is 15.", "2A means 2 times 16, plus 10. That is 42.", "Two hex digits are exactly 8 lights."], { fig: ["flow", { items: [["2A", "hex", "p"], ["2 × 16", "left", "b"], ["10", "right", "b"], ["42", "result", "g"]], op: ["=", "+", "="] }] }),
    c.toy("color", "Mix a CSS colour", { goal: "FF8000" }, ["CSS colours are three hex numbers.", "Red, green, blue. Make this orange!"]),
    c.train("hex", 3),
    c.say("🔐 Where you meet this again", ["IP addresses are 4 numbers of 8 bits.", "So each number goes from 0 to 255.", "See HackQuest: bits, bytes and subnets."], { tag: "think", alt: ["Open HackQuest from the 🆘 Extra help page.", "Mission A1-2 there is about bits and bytes."] })
  ] });
})(typeof window !== "undefined" ? window : globalThis);
