/* Level 1: Parts of Things */
(function (root) {
  "use strict";
  var MQ = root.MQ, c = MQ.c;

  MQ.mission({ id: "n1-1", e: "🍕", time: 16, recap: "Bottom: all equal pieces. Top: your pieces.", skills: ["frac-name"], cards: [
    c.words(["fraction", "numerator", "denominator"], ["/"]),
    { t: "try", h: "Cut a real thing", mats: ["3 strips of paper, same length", "scissors or your hands", "pen"], steps: ["Fold strip 1 into 2 equal parts.", "Fold strip 2 into 4 equal parts.", "Fold strip 3 into 3 equal parts.", "Write $1/2$, $1/4$, $1/3$ on the parts."], expect: "More parts means smaller parts.", fix: ["Thirds are hard. Roll the paper like a letter.", "Parts not equal? Fold again. Equal is important.", "You can also cut an apple or a pizza."], observe: { q: "Which piece is the biggest?", opts: ["$1/2$", "$1/3$", "$1/4$"], a: 0, why: "Fewer cuts make bigger pieces." } },
    c.say("How to read a fraction", ["The pizza has 4 equal pieces. Bottom number.", "You take 3. Top number.", "Say: three quarters."], { tag: "think", fig: ["pizza", { list: [[3, 4]] }] }),
    c.guess("Which is bigger: $1/3$ or $1/8$?", ["$1/3$", "$1/8$", "Same"], 0, "8 people share a pizza? Tiny pieces. 3 people? Big pieces."),
    c.toy("fracs", "Play with bars", { a: [1, 3], b: [1, 8], mode: "sum" }, ["Change the numbers. Watch the bars.", "Then cut them into the same pieces."]),
    c.say("The pieces must be equal", ["One big and one small piece?", "That is not a half.", "Fractions only work with **equal** pieces."], { tag: "why", fig: ["barq", { n: 1, d: 2 }] }),
    c.steps("From picture to fraction", "5/8", [["8", "Count all pieces. That is the bottom."], ["5", "Count the coloured ones. That is the top."], ["5/8", "Write top over bottom."]], { fig: ["pizzaq", { n: 5, d: 8 }] }),
    c.steps("You help", "□/6", [["6", "All pieces: 6. That is the bottom."], ["2/6", "The coloured pieces go on top.", "How many are coloured?", 2]], { fig: ["barq", { n: 2, d: 6 }] }),
    c.train("frac-name", 4),
    c.quiz("What is $4/4$ of a pizza?", ["4 pizzas", "1 whole pizza", "A quarter"], 1, "All 4 of 4 pieces. That is everything: 1."),
    { t: "decode", h: "Decode a fraction", f: "{top:3}/{bot:4}", parts: { top: { n: "Numerator", say: "three", f: "3", m: "How many pieces you have.", ex: "3 pieces of pizza." }, bot: { n: "Denominator", say: "quarters", f: "4", m: "How many equal pieces make one whole.", ex: "The pizza was cut into 4." } } }
  ] });

  MQ.mission({ id: "n1-2", e: "👯", time: 16, recap: "Times the same on top and bottom: same amount.", skills: ["frac-equiv", "frac-simplify", "frac-compare"], cards: [
    c.words(["equivalent", "simplify"], ["=", "≠"]),
    c.say("Same pizza, more cuts", ["Half a pizza. Cut it once more.", "Now you have 2 of 4 pieces.", "Did you get more pizza? No!"], { tag: "think", fig: ["pizza", { list: [[1, 2], [2, 4], [4, 8]], ops: ["=", "="] }] }),
    c.guess("Which one is the same as $2/3$?", ["$3/4$", "$4/6$", "$2/6$"], 1, "Cut each third into 2. You get 4 of 6."),
    c.toy("fracs", "Find a second name for 1/2", { a: [1, 2], b: [1, 3], mode: "equal" }, ["Change the green bar.", "Make it as long as the blue one."]),
    c.say("Why times works", ["Cut every piece into 3.", "All pieces: 3 times more. Your pieces too.", "So multiply top **and** bottom."], { tag: "why", fig: ["bars", { list: [[2, 3], [6, 9]] }] }),
    c.steps("Find the new top", "3/5 = □/20", [["5 × 4 = 20", "The bottom was multiplied by 4."], ["3 × 4 = 12", "Do the same with the top."], ["3/5 = 12/20", "Same amount, new name."]]),
    c.train("frac-equiv", 3),
    c.say("Backwards: make it simple", ["$6/8$ has big numbers.", "Both can be divided by 2.", "$6/8 = 3/4$. Easier to see!"], { fig: ["bars", { list: [[6, 8], [3, 4]] }] }),
    c.steps("You help", "10/15 = □", [["10 ÷ 5 = 2", "5 divides both. Start on top.", "How much is $10 ÷ 5$?", 2], ["15 ÷ 5 = 3", "Now the bottom.", "How much is $15 ÷ 5$?", 3], ["10/15 = 2/3", "It cannot get simpler."]]),
    c.train("frac-simplify", 3),
    c.train("frac-compare", 3)
  ] });

  MQ.mission({ id: "n1-3", e: "➕", time: 18, recap: "First make equal pieces. Then count the tops.", skills: ["frac-add"], cards: [
    c.words(["common denominator", "sum"], ["+"]),
    c.say("Same pieces? Just count", ["1 piece and 2 pieces are 3 pieces.", "The size does not change.", "So the bottom stays the same."], { tag: "think", fig: ["pizza", { list: [[1, 5], [2, 5], [3, 5]], ops: ["+", "="] }] }),
    c.guess("$1/2 + 1/3$. Is it $2/5$?", ["Yes", "No, it is more", "No, it is less"], 1, "$2/5$ is less than a half. But you started with a half! It is $5/6$."),
    c.toy("fracs", "Make the same pieces", { a: [1, 2], b: [1, 3], mode: "sum" }, ["Look: the pieces have different sizes.", "Press the scissors."]),
    c.say("Why the bottoms do not add", ["Two halves make one whole pizza.", "Adding the bottoms gives $2/4$. That is half a pizza.", "That cannot be right!", "The bottom is only the **size** of a piece."], { tag: "why", fig: ["pizza", { list: [[1, 2], [1, 2], [2, 2]], ops: ["+", "="] }] }),
    c.steps("Different pieces", "1/2 + 1/3 = □", [["1/2 = 3/6", "6 works for 2 and for 3."], ["1/3 = 2/6", "Now both have sixths."], ["3/6 + 2/6 = 5/6", "Count the tops: 3 + 2."]]),
    c.steps("You help", "3/4 - 1/8 = □", [["3/4 = 6/8", "Cut the quarters into eighths.", "$3/4$ is how many eighths?", 6], ["6/8 - 1/8 = 5/8", "Take away one piece.", "How many eighths are left?", 5]]),
    c.train("frac-add", 5),
    c.quiz("You drink $1/4$ litre, then $1/2$ litre. Together?", ["$2/6$ litre", "$3/4$ litre", "1 litre"], 1, "$1/2 = 2/4$. So $1/4 + 2/4 = 3/4$.")
  ] });

  MQ.mission({ id: "n1-4", e: "🟩", time: 20, recap: "“Of” means times. Dividing asks: how often does it fit?", skills: ["frac-mul", "frac-div"], cards: [
    c.words(["product", "reciprocal"], ["×", "÷"]),
    c.say("Half of a half", ["Half a pizza is left.", "You eat half **of** it.", "That is a quarter of the whole pizza.", "$1/2 × 1/2 = 1/4$"], { tag: "think", fig: ["pizza", { list: [[1, 2], [1, 4]], ops: ["→"] }] }),
    c.guess("$1/2 × 10$ is…", ["More than 10", "Less than 10", "Exactly 10"], 1, "Times does not always make it bigger! Half of 10 is 5."),
    c.toy("fracarea", "A part of a part", { goal: [1, 6] }, ["Blue cuts go down. Yellow cuts go across.", "Green is where both meet."]),
    c.say("Why top × top and bottom × bottom", ["Cut 3 ways down and 4 ways across.", "All boxes: $3 × 4 = 12$.", "Green boxes: $2 × 3 = 6$.", "So $2/3 × 3/4 = 6/12$."], { tag: "why", fig: ["area", { cols: [["2", 2], ["1", 1]], rows: [["3", 3], ["1", 1]], cells: [["6 of 12", ""], ["", ""]], grid: true }] }),
    c.steps("Multiply", "2/3 × 4/5 = □", [["2 × 4 = 8", "Top times top."], ["3 × 5 = 15", "Bottom times bottom."], ["2/3 × 4/5 = 8/15", "Done."]]),
    c.train("frac-mul", 3),
    c.say("Dividing: how often does it fit?", ["You have 3 litres of juice.", "Each glass takes $1/4$ litre.", "1 litre fills 4 glasses. 3 litres fill 12."], { tag: "think", fig: ["bars", { list: [[4, 4], [4, 4], [4, 4]] }] }),
    c.say("Why we flip", ["Dividing by $1/4$ means times 4.", "4 glasses fit into each litre.", "So flip the second one, then multiply."], { tag: "why", f: "3 ÷ 1/4 = 3 × 4/1 = 12", alt: ["Flip only the **second** fraction.", "It is the size of the glass.", "The first one is your juice. Leave it."] }),
    c.steps("You help", "2/3 ÷ 4/5 = □", [["2/3 × 5/4", "Flip the second one."], ["2 × 5 = 10", "Top times top.", "How much is $2 × 5$?", 10], ["3 × 4 = 12", "Bottom times bottom.", "And $3 × 4$?", 12], ["10/12 = 5/6", "Make it simple."]]),
    c.train("frac-div", 3)
  ] });

  MQ.mission({ id: "n1-5", e: "🪙", time: 18, recap: "After the point: tenths, then hundredths.", skills: ["dec-order", "dec-add", "dec-shift"], cards: [
    c.words(["decimal", "tenth", "hundredth"], ["."]),
    c.say("You know decimals: money", ["2.35 € is 2 euros and 35 cents.", "The 3 is worth 30 cents. A tenth each.", "The 5 is worth 5 cents. A hundredth each."], { tag: "think", fig: ["table", { head: ["euros", "tenths", "hundredths"], rows: [["2", "3", "5"], ["2 €", "30 cents", "5 cents"]] }] }),
    c.guess("Which is bigger: 0.5 or 0.35?", ["0.5", "0.35"], 0, "0.5 is 50 cents. 0.35 is 35 cents."),
    { t: "try", h: "Measure like a pro", mats: ["ruler or tape measure", "3 small things", "paper and pen"], steps: ["Measure 3 things in centimetres.", "Count the small lines too: millimetres.", "4 cm and 7 mm is 4.7 cm.", "Put them in order. Shortest first."], expect: "Three numbers with one digit after the point.", fix: ["No ruler? A bank card is 8.6 cm long.", "Start measuring at the 0 line, not at the edge."], observe: { q: "One millimetre is which part of a centimetre?", opts: ["$1/10$", "$1/100$", "$1/2$"], a: 0, why: "10 millimetres make 1 centimetre." } },
    c.say("Longer is not bigger", ["Fill the gap with a zero.", "0.5 is the same as 0.50.", "50 is more than 35. So 0.5 wins."], { tag: "why", fig: ["line", { from: 0, to: 1, step: 0.1, dots: [[0.35, "0.35"], [0.5, "0.5"]] }] }),
    c.train("dec-order", 3),
    c.steps("Add money", "4.80 + 2.45 = □", [["4 + 2 = 6", "Euros first."], ["80 + 45 = 125", "Cents: that is more than 1 euro."], ["6 + 1.25 = 7.25", "125 cents are 1.25 €. Add it."]]),
    c.train("dec-add", 3),
    c.guess("$3.5 × 10$ is…", ["3.50", "35", "30.5"], 1, "Every digit gets worth 10 times more. 3 ones become 3 tens."),
    c.toy("shift", "Move the digits", { start: 4.25, goal: 425 }, ["Press × 10 and ÷ 10.", "Watch which way the digits go."]),
    c.steps("You help", "0.72 × 100 = □", [["0.72 × 10 = 7.2", "One zero: move one place."], ["7.2 × 10 = 72", "Second zero: move again.", "Where are we now?", 72]]),
    c.train("dec-shift", 3)
  ] });

  MQ.mission({ id: "n1-6", e: "🏷️", time: 20, recap: "Percent means out of 100. Find 10% first.", skills: ["pct-of", "discount"], cards: [
    c.words(["percent", "discount"], ["%"]),
    c.say("Percent is a bar with 100 steps", ["The full bar is 100%.", "Half the bar is 50%.", "25% is a quarter."], { tag: "think", fig: ["pct", { p: 25, whole: 80, unit: " €" }] }),
    c.guess("50% off. Then again 50% off. Is it free?", ["Yes, 0 €", "No", "It depends"], 1, "Second time you take half of the **new** price. A quarter is left."),
    c.toy("percent", "Discount machine", { whole: 80, off: true, goal: 60 }, ["The price is 80 €.", "Which discount makes it 60 €?"]),
    c.say("The 10% trick", ["10% is one tenth. Divide by 10.", "10% of 80 € is 8 €.", "20% is two times that. 5% is half."], { tag: "why", fig: ["table", { head: ["percent", "how", "of 80 €"], rows: [["10%", "÷ 10", "8 €"], ["20%", "2 × 8", "16 €"], ["5%", "half of 8", "4 €"]] }] }),
    c.steps("Find 30% of 60", "30% × 60 = □", [["60 ÷ 10 = 6", "10% of 60 is 6."], ["3 × 6 = 18", "30% is three times that."], ["30% × 60 = 18", "Done."]]),
    c.train("pct-of", 4),
    c.steps("You help: 20% off 45 €", "45 - 20% × 45 = □", [["45 ÷ 10 = 4.5", "10% is 4.50 €."], ["2 × 4.5 = 9", "20% is double.", "How much do you save?", 9], ["45 - 9 = 36", "Take it off the price.", "What do you pay?", 36]]),
    c.train("discount", 3),
    { t: "try", h: "Be a price detective", mats: ["an ad, a shop page or a receipt", "pen", "paper"], steps: ["Find something with a discount.", "Write the old price and the new price.", "Old minus new = you save.", "Divide: saved ÷ old. Then times 100."], expect: "About the percent number on the sign.", fix: ["No ad? Use: old 40 €, new 30 €.", "Shops round the number. 1 or 2 off is fine.", "Use a calculator for the last step."], observe: { q: "Was the percent on the sign true?", opts: ["Yes, or nearly", "No, not at all", "I used the example"], why: "Now you can check every sign yourself." } }
  ] });

  MQ.mission({ id: "n1-7", e: "🥞", time: 18, recap: "Find the amount for one. Then multiply.", skills: ["ratio", "unit-price"], cards: [
    c.words(["ratio", "rate", "unit price"], ["÷"]),
    c.say("Recipes are ratios", ["2 people need 4 eggs. 4 people need 8.", "Both numbers double.", "The taste stays the same."], { tag: "think", fig: ["table", { head: ["people", "eggs", "each"], rows: [["2", "4", "2"], ["4", "8", "2"], ["6", "12", "2"]] }] }),
    c.guess("Rice for 2 people: 150 g. For 3 people?", ["151 g", "225 g", "300 g"], 1, "One person needs 75 g. Three need $3 × 75 = 225$ g."),
    c.toy("recipe", "Pancakes for all", { goal: 5 }, ["Move the slider.", "Every amount grows together."]),
    c.say("The trick: go to one", ["First find the amount for **one**.", "Then multiply to any number.", "It works for food, prices and speed."], { tag: "why", fig: ["flow", { items: [["4 people", "600 g", "b"], ["1 person", "150 g", "y"], ["7 people", "1050 g", "g"]] }] }),
    c.steps("Go to one", "600 ÷ 4 × 7 = □", [["600 ÷ 4 = 150", "Amount for one person."], ["7 × 150 = 1050", "Amount for seven people."]]),
    c.steps("You help: 3 kg cost 7.50 €", "7.50 ÷ 3 × 5 = □", [["7.50 ÷ 3 = 2.5", "The price for 1 kg.", "How much is 1 kg?", 2.5], ["5 × 2.5 = 12.5", "The price for 5 kg.", "And 5 kg?", 12.5]]),
    c.train("ratio", 4), c.train("unit-price", 4),
    { t: "try", h: "Which pack is cheaper?", mats: ["2 packs of the same food, 2 sizes", "phone calculator"], steps: ["Write price and weight of each pack.", "Divide: price ÷ weight in kg.", "That is the unit price.", "Compare both."], expect: "Two prices for 1 kg. One is lower.", fix: ["500 g is 0.5 kg. 250 g is 0.25 kg.", "No packs? Look at the small print on shop shelves.", "Or use: 500 g for 2 €, 800 g for 2.80 €."], observe: { q: "Is the big pack always cheaper per kilo?", opts: ["Yes, always", "Often, but not always"], a: 1, why: "Always check the unit price." } }
  ] });
})(typeof window !== "undefined" ? window : globalThis);
