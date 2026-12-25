/* Level 6: Chance and Data */
(function (root) {
  "use strict";
  var MQ = root.MQ, c = MQ.c;

  MQ.mission({ id: "n6-1", e: "⚖️", time: 18, recap: "Mean shares equally. Median stands in the middle.", skills: ["mean", "median"], cards: [
    c.words(["mean", "median", "mode"], ["x̄"]),
    c.say("Three kinds of “average”", ["**Mean**: put all in a pot, share equally.", "**Median**: stand in a row, take the middle.", "**Mode**: the one you see most often."], { tag: "think", fig: ["columns", { vals: [2, 4, 4, 5, 10] }] }),
    c.guess("Five friends earn about the same. A millionaire joins. What jumps?", ["The mean", "The median", "Both"], 0, "One huge number pulls the mean. The median hardly moves."),
    c.toy("data", "Pull the mean", {}, ["Leave the median at 5.", "Change only the big numbers."]),
    c.say("Why does the mean jump?", ["The mean feels every number.", "The median only counts places.", "So for wages and rents, ask for the median."], { tag: "why", fig: ["columns", { vals: [3, 4, 5, 8, 20] }] }),
    c.steps("The mean", '"4, 7, 10"', [["4 + 7 + 10 = 21", "All in the pot."], ["21 ÷ 3 = 7", "Shared by 3."]]),
    c.train("mean", 4),
    c.steps("You help: the median", '"9, 2, 7, 4, 30"', [["2 < 4 < 7 < 9 < 30", "First in order."], ["7", "The middle one.", "Which one is in the middle?", 7]]),
    c.train("median", 4),
    { t: "try", h: "Collect 20 real numbers", mats: ["paper and pen", "20 numbers from your day"], steps: ["Choose one thing. Prices, songs, steps, bus delays.", "Write down 20 numbers.", "Find mean and median.", "Compare them."], expect: "Often close. A few big numbers push the mean up.", fix: ["No idea? Take 20 prices from one shopping bill.", "Two in the middle? Go halfway between them."], observe: { q: "Which was bigger?", opts: ["Mean", "Median", "Same"], why: "Mean much bigger? Then some numbers are huge." } }
  ] });

  MQ.mission({ id: "n6-2", e: "🎯", time: 18, recap: "Spread says how far things are from the middle.", skills: ["range", "sd"], cards: [
    c.words(["range", "standard deviation", "mean"], ["σ", "|x|"]),
    c.say("Two buses", ["Bus A comes after 9, 10 or 11 minutes.", "Bus B comes after 1, 10 or 19 minutes.", "Same mean. Which one do you trust?"], { tag: "think", fig: ["columns", { vals: [9, 10, 11], also: [1, 10, 19], names: ["1", "2", "3"] }] }),
    c.guess("All five numbers are the same. How big is the spread?", ["0", "1", "5"], 0, "Nothing is away from the middle."),
    c.toy("data", "Kill the spread", { spread: true }, ["Watch the standard deviation."]),
    c.train("range", 3),
    c.say("Why do we square?", ["Distances: −3 and +3. Added: 0.", "That would hide the spread!", "Squares are never negative.", "At the end the root brings the size back."], { tag: "why", fig: ["line", { from: 0, to: 10, dots: [[2, "2"], [5, "mean"], [8, "8"]] }] }),
    c.steps("Standard deviation", '"2, 2, 8, 8"', [["(2 + 2 + 8 + 8)/4 = 5", "The mean."], ["5 - 2 = 3", "Each number is 3 away."], ["(9 + 9 + 9 + 9)/4 = 9", "The mean of the squares."], ["sqrt(9) = 3", "The root. So σ is 3."]]),
    c.steps("You help", '"6, 6, 14, 14"', [["(6 + 6 + 14 + 14)/4 = 10", "The mean.", "$40 ÷ 4$ is…", 10], ["14 - 10 = 4", "The distance.", "How far is 14 from the mean?", 4], ["sqrt((16 + 16 + 16 + 16)/4) = 4", "Square, share, root."]]),
    c.train("sd", 4),
    c.code("Let the loop work", ["Same steps. More numbers."], ["let list = [9, 10, 11, 1, 10, 19];", "let sum = 0;", "for (let x of list) sum += x;", "let mean = sum / list.length;", "let sq = 0;", "for (let x of list) sq += (x - mean) ** 2;", "console.log('mean', mean);", "console.log('spread', Math.sqrt(sq / list.length));"])
  ] });

  MQ.mission({ id: "n6-3", e: "🕵️", time: 15, recap: "Look at where the chart starts. Then use the numbers.", skills: ["chart-lie", "mean"], cards: [
    c.words(["axis", "percent"], ["%"]),
    c.say("The same two numbers", ["A is 100. B is 104.", "This chart starts at 95.", "B looks nearly twice as high!"], { tag: "think", fig: ["columns", { vals: [5, 9], names: ["A", "B"], tops: [100, 104] }] }),
    c.guess("Can a chart lie with true numbers?", ["No", "Yes"], 1, "The numbers are true. The picture cheats. Do it yourself:"),
    c.toy("liar", "Be the liar", {}, ["Move the start of the chart up."]),
    c.say("Why do we fall for it?", ["Our eyes compare the heights.", "But a piece at the bottom is cut off.", "So the heights are not the real sizes."], { tag: "why", fig: ["columns", { vals: [100, 104], names: ["A", "B"] }] }),
    c.steps("The real difference", '"from 50 to 55"', [["55 - 50 = 5", "How much more?"], ["5/50 = 0.1", "Compare with the start."], ["0.1 × 100 = 10", "10 percent. Not double."]]),
    c.steps("You help", '"from 200 to 210"', [["210 - 200 = 10", "How much more?", "$210 - 200$ is…", 10], ["10/200 × 100 = 5", "In percent of 200.", "How many percent?", 5]]),
    c.train("chart-lie", 4),
    c.say("Four questions for every chart", ["Where does the axis start?", "How many people were asked?", "Which years were left out?", "Who paid for it?"]),
    { t: "try", h: "Catch a chart", mats: ["news, ads or social media"], steps: ["Find one chart.", "Look at the number at the bottom.", "Work out the real percent.", "Would you draw it differently?"], expect: "Many bar charts do not start at 0.", fix: ["Nothing found? Look at phone or energy ads.", "Line charts may start higher. Bars should not."], observe: { q: "Did the chart cheat?", opts: ["Yes", "A bit", "No"], why: "Now you always look at the start first." } },
    c.train("mean", 2)
  ] });

  MQ.mission({ id: "n6-4", e: "🎲", time: 18, recap: "Chance: good cases divided by all cases.", skills: ["prob", "expect"], cards: [
    c.words(["probability", "outcome"], ["P(A)", "/"]),
    c.say("From never to always", ["0 means: never.", "1 means: always.", "A coin shows heads with $1/2$."], { tag: "think", fig: ["line", { from: 0, to: 1, step: 0.25, dots: [[0, "never"], [0.5, "coin"], [1, "always"]] }] }),
    { t: "try", h: "50 coin tosses", mats: ["a coin", "paper and pen"], steps: ["Guess: how many heads in 50?", "Toss the coin 50 times.", "Make a line for each head.", "Count them."], expect: "Usually 18 to 32 heads. Rarely exactly 25.", fix: ["Too slow? Shake 10 coins, 5 times.", "Let the coin spin. Do not just drop it."], observe: { q: "Four heads in a row. What comes next?", opts: ["Tails, surely", "Nobody knows: 50 to 50"], a: 1, why: "The coin has no memory." } },
    c.guess("Toss 10 times or 1000 times. When are you closer to 50%?", ["With 10", "With 1000"], 1, "Many tries smooth out the luck."),
    c.toy("dice", "The coin machine", { mode: "coin" }, ["Start slowly. Then go fast."]),
    c.say("Why divide?", ["A die has 6 equal sides.", "2 of them are good for you.", "So 2 out of 6: a fraction!"], { tag: "why", fig: ["barq", { n: 2, d: 6 }] }),
    c.steps("A bag of sweets", '"3 red, 5 blue"', [["3 + 5 = 8", "All cases."], ["3/8 = 0.375", "Red over all. About 38%."]]),
    c.steps("You help", '"4 red, 6 blue"', [["4 + 6 = 10", "Count all.", "How many in all?", 10], ["4/10 = 0.4", "Good over all.", "How much is $4/10$ as a decimal?", 0.4]]),
    c.train("prob", 4),
    c.toy("dice", "Two dice", { mode: "two" }, ["Roll two dice and add them.", "Which sum comes most?"]),
    c.quiz("Why does 7 come so often?", ["7 is lucky", "There are most ways to make 7"], 1, "1 and 6, 2 and 5, 3 and 4. And turned around."),
    c.train("expect", 3)
  ] });

  MQ.mission({ id: "n6-5", e: "🔢", time: 16, recap: "Every new choice multiplies.", skills: ["choices", "arrange"], cards: [
    c.words(["factorial", "factor"], ["n!", "×"]),
    c.say("What do I wear?", ["3 shirts. 2 trousers.", "Each shirt goes with both trousers.", "So $3 × 2 = 6$ outfits."], { tag: "think", fig: ["area", { cols: [["shirts: 3", 3]], rows: [["2", 2]], cells: [["6"]] }] }),
    c.guess("10 shirts, 5 trousers, 4 shoes. More than 100 outfits?", ["Yes", "No"], 0, "$10 × 5 × 4 = 200$. From only 19 things!"),
    c.toy("choices", "Fill the wardrobe", {}, ["Which slider helps most?"]),
    c.say("Why times, not plus?", ["Shirt 1 has its own row of trousers.", "Shirt 2 has a full row again.", "Rows of the same length: times."], { tag: "why" }),
    c.steps("A 4-digit PIN", "10^4", [["10 × 10 = 100", "Two places."], ["100 × 10 × 10 = 10000", "Four places. A computer tries them fast."]]),
    c.train("choices", 4),
    c.steps("You help: order 4 songs", "4!", [["4 × 3 = 12", "First 4 choices. Then only 3.", "$4 × 3$ is…", 12], ["12 × 2 × 1 = 24", "Then 2. Then 1.", "And now?", 24]]),
    c.train("arrange", 4),
    c.quiz("Anna shakes Ben's hand. Ben shakes Anna's. How many handshakes?", ["1", "2"], 0, "Order does not matter here. So divide by 2."),
    c.code("How big is 52! ?", ["So many ways to mix 52 cards.", "Probably no mix ever came twice."], ["let f = 1;", "for (let i = 1; i <= 52; i++) f = f * i;", "console.log(f);   // e+67 means 67 more digits"])
  ] });

  MQ.mission({ id: "n6-6", e: "🌿", time: 16, recap: "Along the branches: times. Different ends: plus.", skills: ["prob-and", "prob"], cards: [
    c.words(["probability", "independent", "tree diagram"], ["P(A)"]),
    c.say("Two coins, one tree", ["First coin: two branches.", "Second coin: two branches again.", "Each end has $1/4$."], { tag: "think", fig: ["ptree", { p: ["1/2", "1/2"], q: [["1/2", "1/2"], ["1/2", "1/2"]], a: ["heads", "tails"], b: ["heads", "tails"], end: ["1/4", "1/4", "1/4", "1/4"] }] }),
    c.guess("Rain today: 50%. Late bus: 10%. Both, if they do not touch each other?", ["60%", "5%", "10%"], 1, "Half of 10 percent. Both together is rarer."),
    c.toy("chance", "Move the branches", {}, ["Watch the four ends. Together they make 1."]),
    c.say("Why times?", ["Take 100 days. On 50 it rains.", "The bus is late on 10% of those.", "That is 5 days: half of a tenth.", "“ok” means: the bus is on time."], { tag: "why", fig: ["area", { cols: [["rain", 5], ["dry", 5]], rows: [["late", 1], ["ok", 4]], cells: [["5", "5"], ["45", "45"]] }] }),
    c.steps("Six and six", "1/6 × 1/6", [["1/6 × 1/6 = 1/36", "Two dice. Both must fit."]].concat([["1/36 < 1/6", "Rarer than one six."]])),
    c.say("When the first one changes the second", ["A bag: 3 red, 2 blue. You eat one red.", "Now it is 2 red, 2 blue.", "Always count again after step 1."], { fig: ["ptree", { p: ["3/5", "2/5"], q: [["2/4", "2/4"], ["3/4", "1/4"]], a: ["red", "blue"], b: ["red", "blue"], end: ["6/20", "6/20", "6/20", "2/20"] }] }),
    c.steps("You help: two red sweets", "3/5 × 2/4", [["3 × 2 = 6", "The tops.", "$3 × 2$ is…", 6], ["5 × 4 = 20", "The bottoms.", "$5 × 4$ is…", 20], ["6/20 = 3/10", "Make it simple."]]),
    c.train("prob-and", 5),
    c.quiz("“At least one head” with two coins?", ["$1/2$", "$3/4$", "$1$"], 1, "Three of the four ends have a head. Add them."),
    c.train("prob", 2)
  ] });

  MQ.mission({ id: "n6-7", e: "🚨", time: 16, recap: "Compare the real alarms with all alarms.", skills: ["bayes"], cards: [
    c.words(["false alarm", "probability"], ["P(A|B)"]),
    c.say("The alarm rings", ["1000 log-ins. 10 are attacks.", "The alarm catches all 10.", "But 5% of the harmless 990 ring too."], { tag: "think", fig: ["flow", { items: [["10", "real", "g"], ["about 50", "false"], ["about 60", "ring", "y"]], op: ["+", "="] }] }),
    c.guess("It rings. How likely is a real attack?", ["About 95%", "About 50%", "About 17%"], 2, "10 real ones of about 60 that ring. Surprising!"),
    c.toy("bayes", "The alarm explorer", {}, ["Green: real. Blue: false alarm.", "What helps you trust it?"]),
    c.say("Why is it so low?", ["There are very many harmless events.", "A small part of very many is still a lot.", "They bury the few real ones."], { tag: "why", fig: ["crowd", { hit: 2, miss: 0, fa: 10 }] }),
    c.steps("Count, do not guess", '"8 real, 32 false"', [["8 + 32 = 40", "All that ring."], ["8/40 = 0.2", "Real over all that ring: 20%."]]),
    c.steps("You help", '"5 real, 45 false"', [["5 + 45 = 50", "All alarms.", "How many ring?", 50], ["5/50 × 100 = 10", "In percent.", "How many percent are real?", 10]]),
    c.train("bayes", 5),
    c.say("How to read the sign", ["$P$ means chance.", "The line | means “if we know that”.", "P(attack | rings): attack, if it rings."]),
    c.quiz("Is P(attack | rings) the same as P(rings | attack)?", ["Yes", "No"], 1, "Every attack rings: 100%. But few that ring are attacks."),
    c.quiz("A second, different alarm rings too. Now?", ["More likely real", "No change"], 0, "Two false alarms at once are rare.")
  ] });

  MQ.mission({ id: "n6-8", e: "🔔", time: 20, recap: "1 step holds 68%. 2 steps hold 95%.", skills: ["bell", "expect"], cards: [
    c.words(["normal curve", "standard deviation", "simulation"], ["μ", "σ"]),
    c.say("Most are in the middle", ["Measure many people.", "Most are near the middle.", "Very tall and very small are rare.", "The columns make a bell."], { tag: "think", fig: ["bell", { mu: 175, sd: 7 }] }),
    c.guess("How many lie within 1 standard deviation?", ["About 50%", "About 68%", "About 95%"], 1, "About two of three. It is the same for every bell."),
    c.toy("bell", "Colour the bell", {}, ["Take steps from the middle."]),
    c.say("Why a bell?", ["Many small things push up or down.", "Often they cancel out: middle.", "All up at once is rare: the edge.", "Think of the sum of two dice."], { tag: "why", fig: ["columns", { vals: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1], names: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }] }),
    c.steps("The middle 95%", "μ ± 2σ", [["2 × 7 = 14", "Two steps of 7."], ["175 - 14 = 161", "Down."], ["175 + 14 = 189", "Up. So 161 to 189 cm."]]),
    c.steps("You help", "100 ± 15", [["100 - 15 = 85", "One step down.", "$100 - 15$ is…", 85], ["100 + 15 = 115", "One step up. 68% lie here.", "$100 + 15$ is…", 115]]),
    c.train("bell", 4),
    c.guess("23 people in a room. Do two share a birthday?", ["Almost never", "About 50%", "Always"], 1, "It feels wrong. But count the pairs!"),
    c.toy("birthday", "The birthday surprise", {}, ["Find the first number over 50%."]),
    c.code("Do not know? Simulate!", ["Too hard to calculate? Try it 10 000 times.", "This is called Monte Carlo."], ["let hits = 0, tries = 10000;", "for (let t = 0; t < tries; t++) {", "  let seen = {}, same = false;", "  for (let i = 0; i < 23; i++) {", "    let day = Math.floor(Math.random() * 365);", "    if (seen[day]) same = true;", "    seen[day] = true;", "  }", "  if (same) hits++;", "}", "console.log(hits / tries);"]),
    c.train("expect", 2)
  ] });
})(typeof window !== "undefined" ? window : globalThis);
