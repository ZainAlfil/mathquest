/* Level 3: Algebra, the Secret Number */
(function (root) {
  "use strict";
  var MQ = root.MQ, c = MQ.c;

  MQ.mission({ id: "n3-1", e: "📦", time: 15, recap: "A letter is a box with a number inside.", skills: ["substitute"], cards: [
    c.words(["variable", "coefficient"], ["x", "2x"]),
    c.say("A box with a secret", ["There is a number in the box.", "We do not know it yet.", "So we give it a name: $x$."], { tag: "think", fig: ["tiles", { list: ["x", "1", "1", "1"], note: "x + 3" }] }),
    c.guess("Think of a number. Plus 4 makes 11. What was it?", ["15", "7", "4"], 1, "You just solved $x + 4 = 11$. That is algebra!"),
    c.toy("box", "Guess my number", { a: 3, b: 4, target: 19 }, ["Move x. Watch the machine.", "Which x gives 19?"]),
    c.say("No sign means times", ["$3x$ means $3 × x$. Three boxes.", "We leave out the × sign.", "It looks too much like the letter x."], { tag: "why", fig: ["tiles", { list: ["x", "x", "x"], note: "3x" }] }),
    c.steps("Put a number in", "3x + 4", [["x = 5", "The box holds 5."], ["3 × 5 = 15", "Three boxes make 15."], ["15 + 4 = 19", "Plus 4."]]),
    c.steps("You help", "2x + 7", [["x = 6", "The box holds 6."], ["2 × 6 = 12", "Two boxes.", "How much are two boxes?", 12], ["12 + 7 = 19", "Plus 7.", "And plus 7?", 19]]),
    c.train("substitute", 5),
    c.code("Letters in code", ["You know this from JavaScript.", "A variable is a box with a name.", "Change x. Run it again."], ["let x = 5;", "console.log(3 * x + 4);", "", "// Try it: which x gives 100?", "x = 10;", "console.log(3 * x + 4);"]),
    c.quiz("In code you must write 3 * x. In maths?", ["$3x$", "x3", "3 and x"], 0, "Number first, then the letter. No sign needed.")
  ] });

  MQ.mission({ id: "n3-2", e: "🧱", time: 18, recap: "Same things go together. Brackets multiply everything inside.", skills: ["like-terms", "distribute"], cards: [
    c.words(["expression", "term", "like terms"]),
    c.say("Sort your shopping", ["2 apples, 3 pears, 1 apple.", "Together: 3 apples and 3 pears.", "You cannot melt them into 6 “applepears”."], { tag: "think", fig: ["tiles", { list: ["x", "x", "1", "1", "1", "x"], note: "3x + 3" }] }),
    c.guess("$2x + 3$. Is it $5x$?", ["Yes", "No"], 1, "Test it with x = 10. $2x + 3$ is 23. $5x$ is 50."),
    c.toy("terms", "Sort the blocks", { list: ["2x", "4", "3x", "1", "x", "2"] }, ["Boxes go to boxes.", "Numbers go to numbers."]),
    c.steps("Make it shorter", "5x + 2 + 3x + 4", [["5x + 3x = 8x", "The x-boxes together."], ["2 + 4 = 6", "The numbers together."], ["5x + 2 + 3x + 4 = 8x + 6", "Done."]]),
    c.train("like-terms", 4),
    c.say("Brackets are a rectangle", ["$3(x + 2)$ means: 3 rows of $x + 2$.", "Cut the rectangle in two parts.", "$3 × x$ and $3 × 2$. So $3x + 6$."], { tag: "why", fig: ["area", { cols: [["x", 5], ["2", 2]], rows: [["3", 3]], cells: [["3x", "6"]] }] }),
    c.steps("You help", "4(x + 5) = □", [["4 × x = 4x", "The first part."], ["4 × 5 = 20", "The second part. Do not forget it!", "How much is $4 × 5$?", 20], ["4(x + 5) = 4x + 20", "Both parts together."]]),
    c.train("distribute", 4),
    { t: "decode", h: "Decode an expression", f: "{a:4}{x:x} + {b:20}", parts: { a: { n: "Coefficient", say: "four", f: "4", m: "How many boxes there are." }, x: { n: "Variable", say: "x", f: "x", m: "The box with the secret number." }, b: { n: "Constant", say: "twenty", f: "20", m: "A plain number. It never changes." } } }
  ] });

  MQ.mission({ id: "n3-3", e: "⚖️", time: 16, recap: "Do the same on both sides. Then it stays balanced.", skills: ["eq-one"], cards: [
    c.words(["equation", "solution"], ["=", "x"]),
    c.say("An equation is a scale", ["The = sign is the middle of the scale.", "Left and right weigh the same.", "What does the box x weigh?"], { tag: "think", fig: ["scale", { l: "x + 3", r: "7" }] }),
    c.guess("Take 3 away on the left only. What happens?", ["Nothing", "The scale tips", "x changes"], 1, "Now the right side is heavier. You must take 3 there too."),
    c.toy("balance", "Free the x", { a: 1, b: 3, c: 0, d: 7 }, ["Tap a weight, or pull it off.", "Do the same on both sides."]),
    c.say("The one big rule", ["You may do almost anything.", "But do it on **both** sides.", "Then it is still true."], { tag: "why", fig: ["scale", { l: "x", r: "4" }], alt: ["Why not divide by zero?", "Nobody can share with 0 people.", "That is the only forbidden step."] }),
    c.steps("From scale to symbols", "x + 3 = 7", [["x + 3 - 3 = 7 - 3", "Take 3 away on both sides."], ["x = 4", "The box is alone."], ["4 + 3 = 7", "Check: put 4 back in. True!"]]),
    c.toy("balance", "Two boxes", { a: 2, b: 0, c: 0, d: 10 }, ["Two equal boxes weigh 10.", "Use ÷ Share to find one."]),
    c.steps("You help", "5x = 35", [["5x ÷ 5 = 35 ÷ 5", "5 boxes weigh 35. Share by 5."], ["x = 7", "One box is left.", "How much does one box weigh?", 7], ["5 × 7 = 35", "Check: true!"]]),
    c.train("eq-one", 5),
    c.quiz("Is x = 6 the solution of $2x + 1 = 15$?", ["Yes", "No"], 1, "$2 × 6 + 1 = 13$. Not 15. Always check like this!")
  ] });

  MQ.mission({ id: "n3-4", e: "🔑", time: 18, recap: "Undo the last thing first.", skills: ["eq-one", "eq-two"], cards: [
    c.words(["opposite operation", "equation"]),
    c.say("Socks and shoes", ["Morning: socks on, then shoes on.", "Evening: shoes off first. Then socks.", "You undo things in reverse order."], { tag: "think", fig: ["flow", { items: [["x", "box", "y"], ["× 2", "first"], ["+ 3", "last"], ["11", "result", "g"]] }] }),
    c.guess("$2x + 3 = 11$. What do you undo first?", ["The × 2", "The + 3", "It does not matter"], 1, "Plus 3 came last. So it goes first."),
    c.toy("balance", "Two steps", { a: 2, b: 3, c: 0, d: 11 }, ["First take away the single weights.", "Then share."]),
    c.say("Every step has an opposite", ["Plus is undone by minus.", "Times is undone by divide.", "And the other way round."], { fig: ["table", { head: ["you see", "you do"], rows: [["+ 3", "− 3"], ["− 5", "+ 5"], ["× 4", "÷ 4"], ["÷ 2", "× 2"]] }] }),
    c.say("Why backwards?", ["The box is wrapped like a present.", "× 2 is the inner paper. + 3 is the outer.", "You can only reach the outer paper first."], { tag: "why", fig: ["scale", { l: "2x + 3", r: "11" }] }),
    c.steps("Two steps", "2x + 3 = 11", [["2x = 8", "Take away 3 on both sides."], ["x = 4", "Divide both sides by 2."], ["2 × 4 + 3 = 11", "Check: true!"]]),
    c.train("eq-one", 2),
    c.steps("You help", "3x - 4 = 17", [["3x = 21", "Add 4 on both sides.", "$17 + 4$ is…", 21], ["x = 7", "Divide both sides by 3.", "$21 ÷ 3$ is…", 7], ["3 × 7 - 4 = 17", "Check: true!"]]),
    c.train("eq-two", 5),
    { t: "decode", h: "Decode an equation", f: "{a:3}{x:x} {m:-} {b:4} {e:=} {c:17}", parts: { a: { n: "Coefficient", say: "three", f: "3", m: "Three boxes." }, x: { n: "Unknown", say: "x", f: "x", m: "The number you look for." }, m: { n: "Minus", say: "minus", op: "−", m: "It came last. So undo it first." }, b: { n: "Constant", say: "four", f: "4", m: "A plain number." }, e: { n: "Equals sign", say: "equals", op: "=", m: "The middle of the scale. Both sides weigh the same." }, c: { n: "Result", say: "seventeen", f: "17", m: "The other side of the scale." } } }
  ] });

  MQ.mission({ id: "n3-5", e: "🪞", time: 16, recap: "Take the small pile of x away on both sides.", skills: ["eq-both", "eq-two"], cards: [
    c.words(["equation", "term"]),
    c.say("Boxes on both pans", ["Left: 3 boxes and 1. Right: 1 box and 9.", "All boxes weigh the same.", "So you may take one from each side."], { tag: "think", fig: ["scale", { l: "3x + 1", r: "x + 9" }] }),
    c.guess("Can we take a box away without knowing its weight?", ["Yes, on both sides", "No, never"], 0, "Same box left and right. The scale stays balanced."),
    c.toy("balance", "x on both sides", { a: 3, b: 1, c: 1, d: 9 }, ["Take x away on both sides.", "Then go on like before."]),
    c.steps("In symbols", "3x + 1 = x + 9", [["2x + 1 = 9", "Take away x on both sides."], ["2x = 8", "Take away 1."], ["x = 4", "Divide by 2."], ["3 × 4 + 1 = 4 + 9", "Check: 13 and 13. True!"]]),
    c.say("Why the smaller pile?", ["Take away the smaller pile of x.", "Then no negative boxes appear.", "The other way works too. It is just harder."], { tag: "why" }),
    c.steps("You help", "5x + 2 = 3x + 12", [["2x + 2 = 12", "Take away $3x$ on both sides.", "How many x-boxes stay on the left?", 2], ["2x = 10", "Take away 2.", "What is on the right now?", 10], ["x = 5", "Divide by 2."]]),
    c.toy("balance", "One more", { a: 4, b: 2, c: 2, d: 8 }, ["Same idea, new weights."]),
    c.train("eq-both", 5)
  ] });

  MQ.mission({ id: "n3-6", e: "📐", time: 16, recap: "Times or divided by a negative: turn the sign.", skills: ["inequality"], cards: [
    c.words(["inequality", "number line"], ["≤", "≥", "<", ">"]),
    c.say("Rules from real life", ["“You must be 16 or older.”", "That is $x ≥ 16$. Many numbers fit!", "“Under 30 €” is $x < 30$. 30 itself is out."], { tag: "think", fig: ["line", { from: 10, to: 22, ray: [16, 1, false], dots: [[16]] }] }),
    c.guess("How many numbers are bigger than 3?", ["One", "Seven", "They never end"], 2, "An inequality has endless solutions. So we colour the line."),
    c.toy("ineq", "Colour the line", { op: "≥", v: -2 }, ["Move the border. Choose the sign.", "Open circle: border is out."]),
    c.steps("Solve it like an equation", "2x + 1 < 9", [["2x < 8", "Take away 1 on both sides."], ["x < 4", "Divide by 2."]]),
    c.train("inequality", 3),
    c.say("Why the sign turns", ["$2 < 5$ is true.", "Now both times −1: −2 and −5.", "−5 is further left. So $-2 > -5$.", "A minus is a mirror. Left and right swap."], { tag: "why", fig: ["line", { from: -6, to: 6, dots: [[-5, "−5"], [-2, "−2"], [2, "2"], [5, "5"]] }] }),
    c.steps("You help", "-3x < 12", [["x > -4", "Divide by −3 and turn the sign.", "$12 ÷ (-3)$ is…", -4], ["-3 × 0 = 0", "Check with 0. It is bigger than −4."], ["0 < 12", "True! So it works."]]),
    c.train("inequality", 3),
    c.quiz("Your bag may weigh **at most** 8 kg. Which one fits?", ["$x < 8$", "$x ≤ 8$", "$x ≥ 8$"], 1, "At most 8: exactly 8 is allowed too.")
  ] });

  MQ.mission({ id: "n3-7", e: "📱", time: 18, recap: "Name it, write it, solve it, check it.", skills: ["word-eq", "eq-two"], cards: [
    c.words(["variable", "equation", "solution"]),
    c.say("4 steps for every story", ["1. **Name it:** what is x?", "2. **Write it:** turn the story into signs.", "3. **Solve it.**", "4. **Check it** in the story."], { tag: "think", fig: ["flow", { items: [["📝", "name", "y"], ["✍️", "write"], ["🔑", "solve", "p"], ["✅", "check", "g"]] }] }),
    c.say("Words that hide signs", ["Look for these words.", "They tell you which sign to use."], { fig: ["table", { head: ["words", "sign"], rows: [["together, more, plus", "+"], ["less, left, away", "−"], ["each, per, every", "×"], ["is, costs, makes", "="]] }] }),
    c.guess("“5 € per month plus 20 € once.” Which one?", ["$5x + 20$", "$20x + 5$", "$25x$"], 0, "Per month means times. Once means one time."),
    c.toy("box", "Phone plan machine", { a: 4, b: 10, target: 42 }, ["10 € fixed. 4 € for each GB.", "You paid 42 €. How many GB?"]),
    c.say("Why x is so useful", ["You do not know the answer yet.", "But you can already write the story with x.", "Then the scale rule does the work."], { tag: "why" }),
    c.steps("The phone plan", "4x + 10 = 42", [["4x + 10 = 42", "x is the number of GB. Write the story."], ["4x = 32", "Take away the fixed 10 €."], ["x = 8", "Divide by 4. You used 8 GB."], ["4 × 8 + 10 = 42", "Check: true!"]]),
    c.steps("You help: strings and a guitar case", "6x + 25 = 61", [["6x + 25 = 61", "A case for 25 €. String sets for 6 € each."], ["6x = 36", "Take away the case.", "$61 - 25$ is…", 36], ["x = 6", "Divide by 6.", "How many sets?", 6]]),
    c.train("word-eq", 5),
    { t: "try", h: "Write your own story", mats: ["paper", "pen", "one real bill or price"], steps: ["Find a price with a fixed part. Phone, taxi, gym.", "Write: fixed + each × x.", "Choose a total. Solve for x.", "Check it with your story."], expect: "One equation like $3x + 12 = 45$. One answer.", fix: ["No idea? Taxi: 4 € start, 2 € per km.", "x is not whole? Choose another total."], observe: { q: "Which part was the hardest?", opts: ["Name it", "Write it", "Solve it", "Check it"], why: "For most people it is “write it”. It gets easier." } }
  ] });

  MQ.mission({ id: "n3-8", e: "🗺️", time: 16, recap: "First left or right. Then up or down.", skills: ["point-read", "point-put"], cards: [
    c.words(["coordinates", "x-axis", "y-axis"], ["(x, y)"]),
    c.say("A map with two numbers", ["Start in the middle: $(0, 0)$.", "First number: walk left or right.", "Second number: go up or down."], { tag: "think", fig: ["plane", { pts: [[3, 2, "(3, 2)"]], tri: [0, 0, 3, 2] }] }),
    c.guess("Are $(2, 5)$ and $(5, 2)$ the same place?", ["Yes", "No"], 1, "The order matters. First x, then y."),
    c.toy("treasure", "Treasure hunt", { targets: [[4, 1], [-3, 2], [2, -4], [-5, -3]] }, ["Tap the right spot.", "Keyboard: arrow keys, then Enter."]),
    c.say("Four corners", ["Left is minus for x.", "Down is minus for y.", "So $(-3, -2)$ is left and down."], { fig: ["plane", { pts: [[3, 2, "(3, 2)"], [-3, 2, "(-3, 2)"], [-3, -2, "(-3, -2)"], [3, -2, "(3, -2)"]] }] }),
    c.steps("Read a point", "(-4, 3)", [["x = -4", "The point is 4 to the left."], ["y = 3", "It is 3 up."], ["(-4, 3)", "x first, then y."]], { fig: ["plane", { pts: [[-4, 3]] }] }),
    c.say("Why two numbers?", ["One number finds a place on a line.", "A flat map needs two.", "A room needs three: also the height."], { tag: "why", alt: ["Think of a cinema.", "Row 5 alone is not enough.", "Row 5, seat 12: now you find it."] }),
    c.steps("You help", "(□, □)", [["x = 2", "Walk from the middle to the point.", "How far right do you walk?", 2], ["y = -5", "Now go down. Down is minus.", "Which y do you reach?", -5], ["(2, -5)", "x first, then y."]], { fig: ["plane", { pts: [[2, -5]] }] }),
    c.train("point-read", 4), c.train("point-put", 4),
    { t: "try", h: "Draw a treasure map", mats: ["squared paper", "pen"], steps: ["Draw a cross with x and y.", "Number the lines from −5 to 5.", "Put in 5 things: tree, house, treasure…", "Write the coordinates of each one."], expect: "Five pairs like $(2, -3)$.", fix: ["No squared paper? Draw lines with a ruler.", "Mixed up? Say: walk first, then climb."], observe: { q: "On a computer screen, where is $(0, 0)$?", opts: ["In the middle", "Top left", "Bottom left"], a: 1, why: "On screens y grows **down**. In maths it grows up." } }
  ] });

  MQ.mission({ id: "n3-9", e: "⛰️", time: 20, recap: "m says how steep. b says where it starts.", skills: ["slope", "line-eq"], cards: [
    c.words(["slope", "intercept"], ["m", "b"]),
    c.say("Slope is steepness", ["Walk 1 step right.", "How far do you go up? That is the slope.", "Flat road: 0. Down the hill: minus."], { tag: "think", fig: ["plane", { lines: [[2, 0]], tri: [0, 0, 1, 2], n: 4 }] }),
    { t: "try", h: "Measure real stairs", mats: ["stairs, a ramp or a book on a table", "ruler or tape measure"], steps: ["Measure how high one step is.", "Measure how deep one step is.", "Divide: height ÷ depth.", "That is the slope."], expect: "Stairs: about 0.6. For example 17 ÷ 28.", fix: ["No stairs? Lean a book on another book.", "Use the same unit for both. Only cm."], observe: { q: "What slope has a flat floor?", opts: ["0", "1", "100"], a: 0, why: "No height. 0 divided by anything is 0." } },
    c.guess("$y = 3x$ and $y = x$. Which is steeper?", ["$y = 3x$", "$y = x$", "Same"], 0, "For each step right it climbs 3."),
    c.toy("plotter", "Match the line", { target: [2, -1], m: 1, b: 0 }, ["m turns the line. b moves it up and down.", "Cover the purple line."]),
    c.say("Rise over run", ["Pick two points on the line.", "Run: how far right. Rise: how far up.", "Slope is rise divided by run."], { tag: "why", fig: ["plane", { lines: [[0.5, 1]], tri: [0, 1, 4, 3], pts: [[0, 1], [4, 3]] }] }),
    c.steps("Find a slope", '"rise" / "run"', [["7 - 1 = 6", "From (1, 1) to (4, 7): 6 up."], ["4 - 1 = 3", "And 3 to the right."], ["6/3 = 2", "The slope is 2."]]),
    c.train("slope", 4),
    { t: "decode", h: "Decode the line formula", f: "{y:y} = {m:m}{x:x} + {b:b}", parts: { y: { n: "Height", say: "y", f: "y", m: "How high the point is." }, m: { n: "Slope", say: "m", f: "m", m: "How much it climbs for 1 step right.", ex: "In $y = 2x + 1$ it is 2." }, x: { n: "Steps to the right", say: "x", f: "x", m: "How far you walked." }, b: { n: "Start height", say: "b", f: "b", m: "Where the line crosses the y-axis.", ex: "In $y = 2x + 1$ it is 1." } } },
    c.steps("You help: read a line", "y = □x + □", [["b = -2", "Look at the y-axis first.", "Where does the line cross it?", -2], ["m = 1", "Go 1 right. You climb 1."], ["y = x - 2", "Put both in."]], { fig: ["plane", { lines: [[1, -2]], pts: [[0, -2]] }] }),
    c.train("line-eq", 4)
  ] });

  MQ.mission({ id: "n3-10", e: "❌", time: 20, recap: "Two lines cross at the point where both are true.", skills: ["systems", "line-eq"], cards: [
    c.words(["system of equations", "solution"]),
    c.say("Two clues, two secrets", ["Two numbers make 10 together.", "Their difference is 4.", "One clue is not enough. Two are!"], { tag: "think", fig: ["plane", { lines: [[-1, 5, "y = -x + 5"], [1, -1, "y = x - 1"]], pts: [[3, 2, "(3, 2)"]] }] }),
    c.guess("Can two straight lines cross two times?", ["Yes", "No, only once or never"], 1, "Straight lines cross once. Or they run side by side."),
    c.toy("plotter", "Let them cross", { fixed: [-1, 5], cross: [2, 3], m: 0.5, b: 0 }, ["The purple line stays.", "Move yours. They must cross at $(2, 3)$."]),
    c.say("The cross is the answer", ["Every point on line 1 fits equation 1.", "Every point on line 2 fits equation 2.", "Where they cross, **both** are true."], { tag: "why" }),
    c.steps("Way 1: add them", "x + y = 10", [["x - y = 4", "This is the second clue."], ["2x = 14", "Add both. $+y$ and $-y$ cancel."], ["x = 7", "Divide by 2."], ["7 + y = 10", "Put 7 into the first clue."], ["y = 3", "Done: 7 and 3."]]),
    c.train("systems", 3),
    c.steps("Way 2: put one into the other", "x + y = 9", [["y = 2x", "Second clue: y is double x."], ["x + 2x = 9", "Put $2x$ where the y is."], ["3x = 9", "Collect the x-boxes.", "How many x-boxes together?", 3], ["x = 3", "Divide by 3.", "So x is…", 3], ["y = 6", "Double it."]]),
    c.train("systems", 3),
    c.quiz("2 coffees and 1 cake: 9 €. 1 coffee and 1 cake: 6 €. One coffee?", ["2 €", "3 €", "4 €"], 1, "The difference is exactly one coffee: $9 - 6 = 3$.")
  ] });
})(typeof window !== "undefined" ? window : globalThis);
