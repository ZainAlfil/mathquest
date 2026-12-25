/* Level 0: Number Power */
(function (root) {
  "use strict";
  var MQ = root.MQ, c = MQ.c;

  MQ.mission({ id: "n0-1", e: "🧱", time: 15, recap: "The place of a digit says how much it is worth.", skills: ["place-value", "compare-big"], cards: [
    c.words(["digit", "place value"], ["=", "<", ">"]),
    c.say("Numbers are like money", ["You have 2 hundreds, 4 tens, 3 ones.", "Together that is 243.", "Each **place** has its own coin."], { tag: "think", fig: ["blocks", { n: 243 }], alt: ["Think of a wallet.", "One note for 100. One for 10. One coin for 1.", "The place tells you which pocket."] }),
    c.guess("Which is worth more: the 2 in 25 or the 5?", ["The 2", "The 5", "Both the same"], 0, "The 2 stands for 20. That is more than 5."),
    c.toy("blocks", "Build a number", { goal: 134 }, ["Use + and − to add blocks.", "10 ones make 1 ten. Try it!"]),
    c.say("Every step left is 10 times more", ["Start at the right side.", "Ones, tens, hundreds, thousands.", "The same digit grows 10 times each step."], { tag: "why", fig: ["table", { head: ["thousands", "hundreds", "tens", "ones"], rows: [["3", "0", "5", "2"], ["3000", "0", "50", "2"]] }] }),
    c.quiz("What does the 0 in 305 do?", ["Nothing", "It keeps the tens place", "It makes it smaller"], 1, "Without the 0 you get 35. The 0 keeps the place."),
    c.steps("Read a big number", "3000 + 50 + 2 = 3052", [["3 × 1000 = 3000", "The 3 is in the thousands place."], ["0 × 100 = 0", "No hundreds here. The 0 keeps the place."], ["5 × 10 = 50", "The 5 is in the tens place."], ["3000 + 50 + 2 = 3052", "Add all parts."]]),
    c.steps("You help: 746", "746 = 700 + 40 + 6", [["7 × 100 = 700", "The 7 is in the hundreds place."], ["4 × 10 = 40", "4 tens make 40.", "The 4 is in the tens place. What is it worth?", 40], ["700 + 40 + 6 = 746", "Put the parts together."]]),
    c.train("place-value", 4),
    c.say("Which number is bigger?", ["First count the digits.", "More digits means bigger.", "Same count? Compare from the left."], { fig: ["table", { head: ["number", "digits", "result"], rows: [["987", "3", "smaller"], ["1002", "4", "bigger"]] }] }),
    { t: "try", h: "Number hunt at home", mats: ["3 things with a price or number", "paper", "pen"], steps: ["Find 3 numbers. A receipt, a box, a book.", "Write them down.", "Put them in order. Smallest first.", "Circle the digit that is worth most."], expect: "The first digit on the left is worth most.", fix: ["No receipt? Use page numbers or house numbers.", "Prices with cents? Use only the euros."], observe: { q: "Which digit was worth most in each number?", opts: ["The biggest digit", "The one most to the left", "The last one"], a: 1, why: "The left place wins, even with a small digit." } }
  ] });

  MQ.mission({ id: "n0-2", e: "🦘", time: 18, recap: "Jump in easy steps: first tens, then ones.", skills: ["add", "subtract"], cards: [
    c.words(["sum", "difference", "number line", "estimate"], ["+", "−", "□"]),
    c.say("Adding is jumping", ["Plus means: jump right.", "Minus means: jump left.", "Big jumps are allowed!"], { tag: "think", fig: ["line", { from: 0, to: 20, jumps: [[7, 12, "+5"]], dots: [[7, "start"]], every: 5 }] }),
    c.guess("What is the easiest way for $38 + 25$?", ["Count 25 single steps", "Jump 20, then 5", "Guess"], 1, "One jump of 20. One jump of 5. Only two steps!"),
    c.toy("jump", "Jump to 63", { from: 30, to: 70, step: 5, start: 38, goal: 63 }, ["Start at 38. Land on 63.", "How few jumps do you need?"]),
    c.say("Trick 1: make a ten", ["$8 + 5$ is a bit hard.", "Take 2 from the 5. Give it to the 8.", "Now it is $10 + 3$. Easy!"], { tag: "why", fig: ["line", { from: 5, to: 15, jumps: [[8, 10, "+2"], [10, 13, "+3"]] }] }),
    c.steps("Add with two jumps", "47 + 36 = □", [["36 = 30 + 6", "Split the second number."], ["47 + 30 = 77", "Big jump first."], ["77 + 6 = 83", "Then the small jump."]]),
    c.steps("You help", "58 + 27 = □", [["27 = 20 + 7", "Split into tens and ones."], ["58 + 20 = 78", "The big jump lands on 78.", "How much is $58 + 20$?", 78], ["78 + 7 = 85", "The small jump lands on 85.", "And $78 + 7$?", 85]]),
    c.train("add", 4),
    c.say("Trick 2: take a bit too much", ["$52 - 19$ looks hard.", "19 is nearly 20. So take away 20.", "You took 1 too much. Give 1 back.", "$52 - 20 = 32$. Then $32 + 1 = 33$."], { tag: "why", fig: ["line", { from: 30, to: 55, step: 5, jumps: [[52, 32, "-20"], [32, 33, "+1"]] }], alt: ["Think of paying with a 20 € note.", "The thing costs 19 €.", "You get 1 € back."] }),
    c.steps("Take away with two jumps", "83 - 47 = □", [["47 = 40 + 7", "Split it."], ["83 - 40 = 43", "Big jump left."], ["43 - 7 = 36", "Small jump left."], ["36 + 47 = 83", "Check: add it back. It fits!"]]),
    c.train("subtract", 4),
    c.toy("sprint", "Quick game", { skill: "add", d: 1 }, ["10 small ones. Just for fun.", "The clock is off. You can turn it on."])
  ] });

  MQ.mission({ id: "n0-3", e: "✖️", time: 18, recap: "Times means groups. Cut hard ones into easy parts.", skills: ["times", "times-big"], cards: [
    c.words(["product", "area"], ["×"]),
    c.say("Times means groups", ["3 bags. 4 apples in each bag.", "That is 3 groups of 4.", "We write $3 × 4 = 12$."], { tag: "think", fig: ["groups", { n: 12, per: 4 }] }),
    c.guess("Is $3 × 7$ the same as $7 × 3$?", ["Yes", "No", "Only sometimes"], 0, "Turn the rectangle. It has the same boxes."),
    c.toy("area", "Build a rectangle", { a: 3, b: 7, goal: 24 }, ["Rows times columns gives the boxes.", "Find a way to make 24."]),
    c.say("Cut it into easy parts", ["You forgot $6 × 7$? No problem.", "Cut the 7 into 5 and 2.", "$6 × 5 = 30$ and $6 × 2 = 12$.", "Together: 42."], { tag: "why", fig: ["area", { cols: [["5", 5], ["2", 2]], rows: [["6", 6]], cells: [["30", "12"]], grid: true, h: 240 }] }),
    c.say("Patterns save work", ["Times 2 is double.", "Times 4 is double, then double again.", "Times 9 is times 10, minus one group."], { fig: ["table", { head: ["×", "way", "result"], rows: [["7 × 2", "double 7", "14"], ["7 × 4", "double 14", "28"], ["7 × 9", "70 − 7", "63"]] }], alt: ["Look at the table of 9.", "9, 18, 27, 36, 45…", "The two digits always add up to 9."] }),
    c.steps("Use a trick", "8 × 9 = □", [["8 × 10 = 80", "Ten groups are easy."], ["80 - 8 = 72", "We have one group too many. Take it away."], ["8 × 9 = 72", "Done."]]),
    c.train("times", 5),
    c.steps("Bigger numbers: same idea", "6 × 23 = □", [["23 = 20 + 3", "Cut 23 into easy parts."], ["6 × 20 = 120", "First part.", "How much is $6 × 20$?", 120], ["6 × 3 = 18", "Second part.", "And $6 × 3$?", 18], ["120 + 18 = 138", "Add both parts."]], { fig: ["area", { cols: [["20", 20], ["3", 6]], rows: [["6", 6]], cells: [["?", "?"]] }] }),
    c.train("times-big", 3),
    { t: "try", h: "Skip counting on paper", mats: ["paper", "pen", "2 colours"], steps: ["Write the numbers 1 to 50 in rows of 10.", "Colour every 3rd number.", "Circle every 4th number.", "Look: which numbers have both?"], expect: "Both: 12, 24, 36, 48. A new pattern!", fix: ["Lost count? Write the table of 3 first.", "Your rows must have 10 numbers each."], observe: { q: "What do 12, 24, 36, 48 have in common?", opts: ["They are in the table of 12", "They are all odd", "Nothing"], a: 0, why: "$3 × 4 = 12$. So they are all multiples of 12." } }
  ] });

  MQ.mission({ id: "n0-4", e: "🍬", time: 20, recap: "Division asks: how many groups fit?", skills: ["divide", "remainder", "long-division"], cards: [
    c.words(["quotient", "remainder"], ["÷"]),
    c.say("Two ways to see it", ["**Share:** 12 sweets for 3 friends. 4 each.", "**Group:** 12 sweets in bags of 3. 4 bags.", "Same numbers. Same result."], { tag: "think", fig: ["groups", { n: 12, per: 3 }] }),
    c.guess("Share 17 sweets with 5 people. What happens?", ["It fits exactly", "Some are left", "Not possible"], 1, "Everyone gets 3. Then 2 are left."),
    c.toy("share", "Share fairly", { n: 17, k: 5 }, ["Give one to each. Again and again.", "Then try other numbers of plates."]),
    c.say("Division is times, backwards", ["$24 ÷ 6$ asks: 6 times what is 24?", "You know $6 × 4 = 24$.", "So $24 ÷ 6 = 4$."], { tag: "why", fig: ["flow", { items: [["4", "start"], ["24", "after × 6"], ["4", "after ÷ 6", "g"]] }] }),
    c.train("divide", 4),
    c.say("The rest", ["17 sweets, bags of 5.", "3 bags are full. That is 15.", "2 sweets are left. That is the remainder."], { fig: ["groups", { n: 17, per: 5 }] }),
    c.train("remainder", 3),
    c.steps("Long division: big piece first", "96 ÷ 4 = □", [["4 × 20 = 80", "Take out a big easy piece: 20 groups."], ["96 - 80 = 16", "16 are left."], ["16 ÷ 4 = 4", "4 more groups fit."], ["20 + 4 = 24", "Put the groups together."]], { fig: ["area", { cols: [["20", 20], ["4", 7]], rows: [["4", 4]], cells: [["80", "16"]] }] }),
    c.steps("You help", "91 ÷ 7 = □", [["7 × 10 = 70", "10 groups are a good start."], ["91 - 70 = 21", "Now see what is left.", "How much is $91 - 70$?", 21], ["21 ÷ 7 = 3", "3 more groups.", "How often does 7 fit into 21?", 3], ["10 + 3 = 13", "13 groups."]]),
    c.train("long-division", 3),
    { t: "try", h: "Share real snacks", mats: ["about 20 small snacks or coins", "4 cups or plates"], steps: ["Count your snacks.", "Guess: how many for each cup?", "Give one to each cup. Repeat.", "Stop when it is not fair any more."], expect: "Cups × number in each + rest = all snacks.", fix: ["No snacks? Use coins, screws or paper balls.", "Numbers do not fit? Count the rest again."], observe: { q: "Can the rest be bigger than the number of cups?", opts: ["Yes", "No"], a: 1, why: "Then you could give one more to each cup." } }
  ] });

  MQ.mission({ id: "n0-5", e: "🥶", time: 18, recap: "Left of zero live the negative numbers.", skills: ["neg-order", "neg-add"], cards: [
    c.words(["negative number", "number line"], ["−", "<"]),
    c.say("Below zero", ["Think of a cold day: −5 degrees.", "Or a lift that goes to the basement.", "Zero is the ground floor."], { tag: "think", fig: ["line", { from: -5, to: 5, dots: [[-3, "basement 3"], [2, "floor 2"]] }] }),
    c.guess("Which is colder: −8 or −3?", ["−8", "−3", "Same"], 0, "−8 is further left on the line. So it is colder."),
    c.toy("jump", "Ride below zero", { from: -10, to: 10, start: 4, goal: -6, by: [1, 3, 5], step: 1 }, ["You are on floor 4.", "Go down to −6."]),
    c.say("Left is smaller", ["$-8 < -3$. Read: minus 8 is less.", "8 € debt is worse than 3 € debt.", "Further left is always smaller."], { tag: "why", fig: ["line", { from: -10, to: 2, dots: [[-8, "−8"], [-3, "−3"]] }] }),
    c.train("neg-order", 3),
    c.say("Adding a debt", ["You have 5 €. You get a debt of 8 €.", "$5 + (-8) = -3$. Now you owe 3 €.", "Adding a negative is a jump left."], { fig: ["line", { from: -5, to: 7, jumps: [[5, -3, "-8"]] }] }),
    c.say("Taking away a debt", ["You owe 5 €. That is −5.", "A friend says: forget 3 € of it.", "$-5 - (-3) = -2$. You are richer!", "Minus a minus is a jump right."], { tag: "why", fig: ["line", { from: -7, to: 5, jumps: [[-5, -2, "+3"]] }], alt: ["Think of a balloon with sandbags.", "A sandbag is negative. It pulls down.", "Take a sandbag away. The balloon goes up!"] }),
    c.steps("Step by step", "-4 - 5 = □", [["-4", "Start at −4."], ["-4 - 5", "Minus 5 means: jump 5 left."], ["-4 - 5 = -9", "You land on −9."]]),
    c.steps("You help", "2 - (-6) = □", [["2", "Start at 2."], ["2 + 6", "Minus a minus turns into plus."], ["2 - (-6) = 8", "Jump 6 right.", "Where do you land?", 8]]),
    c.train("neg-add", 5),
    c.quiz("Your bank account shows −20 €. You get 50 €. Now?", ["70 €", "30 €", "−70 €"], 1, "$-20 + 50 = 30$. The first 20 € pay the debt.")
  ] });
})(typeof window !== "undefined" ? window : globalThis);
