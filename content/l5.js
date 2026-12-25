/* Level 5: Shapes and Triangles */
(function (root) {
  "use strict";
  var MQ = root.MQ, c = MQ.c;

  MQ.mission({ id: "n5-1", e: "📐", time: 16, recap: "A line has 180°. A triangle has 180° too.", skills: ["angles"], cards: [
    c.words(["angle", "right angle"], ["°", "∠"]),
    c.say("An angle is a turn", ["Open a door. The gap is an angle.", "A full turn has 360 degrees.", "A book corner has 90 degrees."], { tag: "think", fig: ["angle", { a: 60 }] }),
    c.guess("How many degrees has half a turn?", ["90°", "180°", "360°"], 1, "A full turn is 360°. Half of it is 180°."),
    c.toy("angle", "Open the angle", { goal: 135 }, ["Stop at 90° and at 180° too."]),
    { t: "try", h: "Tear off the corners", mats: ["paper", "scissors"], steps: ["Cut out any big triangle.", "Tear off the three corners.", "Put the three tips together."], expect: "The corners make one straight line.", fix: ["Gaps? Tear bigger corners.", "Mark the tips with a pen first."], observe: { q: "So how many degrees are all three?", opts: ["90°", "180°", "360°"], a: 1, why: "A straight line is half a turn: 180°." } },
    c.toy("triangle", "Bend the triangle", {}, ["Change two angles.", "Watch the third one."]),
    c.say("Why always 180?", ["Walk around a triangle with a pencil.", "Turn it by each angle inside.", "At the end it points the other way: half a turn."], { tag: "why", fig: ["tri", { a: 50, b: 60 }] }),
    c.steps("The third angle", "50 + 60 + □ = 180", [["50 + 60 = 110", "Add the two you know."], ["180 - 110 = 70", "The rest is the third one."]]),
    c.steps("You help", "90 + 35 + □ = 180", [["90 + 35 = 125", "Add them.", "How much together?", 125], ["180 - 125 = 55", "Take it from 180.", "What is left?", 55]]),
    c.train("angles", 5)
  ] });

  MQ.mission({ id: "n5-2", e: "🏠", time: 16, recap: "Around is plus. Floor is times. Triangle is half.", skills: ["area"], cards: [
    c.words(["perimeter", "area"], ["²"]),
    c.say("Fence or grass?", ["The fence goes around. That is the perimeter.", "The grass is inside. That is the area.", "Fence in metres. Grass in square metres."], { tag: "think", fig: ["area", { cols: [["5 m", 5]], rows: [["3 m", 3]], cells: [["15 m²"]] }] }),
    { t: "try", h: "Measure your room", mats: ["tape measure, or your feet", "paper and pen"], steps: ["Measure the long wall.", "Measure the short wall.", "Multiply both: the floor.", "Add all four walls: the way around."], expect: "Many rooms have 10 to 25 square metres.", fix: ["No tape? One big step is about 80 cm.", "The room has a corner? Cut it into two rectangles."], observe: { q: "Which number do you need for a new carpet?", opts: ["The way around", "The floor"], a: 1, why: "The carpet covers the floor. That is the area." } },
    c.guess("A room is 6 by 4. Is the area 20 or 24?", ["20", "24"], 1, "4 rows of 6 squares. 20 is the way around."),
    c.toy("area", "Cover the floor", { goal: 24 }, ["Make a room with 24 squares."]),
    c.say("Why is a triangle half?", ["Cut a rectangle from corner to corner.", "You get two equal triangles.", "So one is half of width × height."], { tag: "why", fig: ["rtri", { w: 6, h: 4, lw: "6", lh: "4", lc: "the cut" }] }),
    c.steps("A triangle", "(6 × 4)/2", [["6 × 4 = 24", "The full rectangle."], ["24 ÷ 2 = 12", "Half of it."]]),
    c.steps("You help: a sail", "(8 × 5)/2", [["8 × 5 = 40", "First the rectangle.", "$8 × 5$ is…", 40], ["40 ÷ 2 = 20", "Then half.", "Half of 40?", 20]]),
    c.train("area", 5),
    c.quiz("You double both sides of a room. The floor gets…", ["2 times bigger", "4 times bigger"], 1, "Twice as wide and twice as long: 2 × 2.")
  ] });

  MQ.mission({ id: "n5-3", e: "🍕", time: 20, recap: "Around is π × d. Inside is π × r².", skills: ["circle-round", "circle-area"], cards: [
    c.words(["diameter", "radius", "circumference"], ["π", "≈"]),
    c.say("Parts of a circle", ["Across the middle: the diameter d.", "From the middle to the edge: the radius r.", "The diameter is two times the radius."], { tag: "think", fig: ["roll", { d: 1, p: 0 }] }),
    { t: "try", h: "Find π with a string", mats: ["a cup or a plate", "a string or a paper strip", "ruler"], steps: ["Lay the string once around the cup.", "Measure that string.", "Measure straight across the cup.", "Divide: around ÷ across."], expect: "A number near 3.1. Every circle!", fix: ["Far from 3? Measure over the exact middle.", "Use a bigger plate. Small errors matter less."], observe: { q: "Try a bigger circle. Is the number bigger?", opts: ["Yes", "No, about the same"], a: 1, why: "It is always π, about 3.14." } },
    c.guess("Roll a wheel once. How many diameters far?", ["2", "A bit more than 3", "4"], 1, "3 diameters and a small rest. Roll it!"),
    c.toy("roll", "Roll the wheel", {}, ["Change the size. Roll it all the way."]),
    c.train("circle-round", 4),
    c.say("Why π times r squared?", ["Cut a pizza into many thin slices.", "Lay them side by side, up and down.", "It becomes nearly a rectangle.", "Its sides: half the edge, and r."], { tag: "why", fig: ["area", { cols: [["π × r", 6]], rows: [["r", 2]], cells: [["π × r²"]] }] }),
    c.steps("A pizza with radius 4", "π × 4^2", [["4^2 = 16", "Square the radius first."], ["3.14 × 16 = 50.24", "Then times π."]]),
    c.steps("You help: radius 10", "π × 10^2", [["10^2 = 100", "Square the radius.", "$10 × 10$ is…", 100], ["3.14 × 100 = 314", "Times 3.14.", "And now?", 314]]),
    c.train("circle-area", 4),
    c.code("Find π with rain", ["Drops fall on a square. Some hit the circle part.", "Count the hits. Times 4 gives π."], ["let hits = 0, all = 1000000;", "for (let i = 0; i < all; i++) {", "  let x = Math.random(), y = Math.random();", "  if (x * x + y * y < 1) hits++;", "}", "console.log(4 * hits / all);"])
  ] });

  MQ.mission({ id: "n5-4", e: "🪢", time: 18, recap: "In a right triangle: a² + b² = c².", skills: ["pythagoras", "distance"], cards: [
    c.words(["hypotenuse", "right angle", "square root"], ["√"]),
    c.say("The shortcut over the grass", ["You can walk around the corner.", "Or straight over the grass.", "How long is the straight way?"], { tag: "think", fig: ["rtri", { w: 4, h: 3, lw: "4", lh: "3", lc: "?" }] }),
    c.guess("Sides 3 and 4. How long is the long side?", ["5", "7", "6"], 0, "Shorter than $3 + 4$. The squares show why it is 5."),
    c.toy("pyth", "Three squares", { goal: 5 }, ["Two small squares, one big one.", "Blue plus yellow is green."]),
    c.say("Why the squares fit", ["Left: a big square with four triangles.", "The rest is $c^2$.", "Right: the same square, the same triangles.", "Now the rest is $a^2$ and $b^2$. Same area!"], { tag: "why", fig: ["proof", { a: 4, b: 3 }] }),
    { t: "decode", h: "Decode Pythagoras", f: "{a:a^2} + {b:b^2} = {c:c^2}", parts: { a: { n: "Short side, squared", say: "a squared", f: "a^2", m: "The square on one short side." }, b: { n: "Other short side, squared", say: "b squared", f: "b^2", m: "The square on the other short side." }, c: { n: "Long side, squared", say: "c squared", f: "c^2", m: "The square on the longest side.", ex: "It lies across from the right angle." } } },
    c.steps("Find the long side", "6^2 + 8^2 = c^2", [["6^2 = 36", "Square one."], ["8^2 = 64", "Square two."], ["36 + 64 = 100", "Add them."], ["sqrt(100) = 10", "Take the root."]]),
    { t: "try", h: "The rope with 12 parts", mats: ["a string", "a pen or clips"], steps: ["Mark 12 equal parts on the string.", "Make a loop.", "Pull a triangle with sides 3, 4 and 5."], expect: "A perfect right angle, without a tool.", fix: ["Not square? Check that all parts are equal.", "Ask someone to hold one corner."], observe: { q: "Where is the right angle?", opts: ["Between 3 and 4", "Between 4 and 5"], a: 0, why: "It is always across from the longest side." } },
    c.steps("You help", "5^2 + 12^2 = c^2", [["25 + 144 = 169", "Square and add.", "$25 + 144$ is…", 169], ["sqrt(169) = 13", "Now the root.", "Which number times itself is 169?", 13]]),
    c.train("pythagoras", 5),
    c.say("Distance on a map", ["Go right, then up. That is a corner.", "The straight line is the long side.", "So distance is Pythagoras again."], { fig: ["plane", { tri: [1, 1, 5, 4], pts: [[1, 1], [5, 4]] }] }),
    c.train("distance", 3)
  ] });

  MQ.mission({ id: "n5-5", e: "🌳", time: 16, recap: "Same shape: all sides grow by the same number.", skills: ["similar"], cards: [
    c.words(["similar", "ratio"]),
    c.say("Zoom a photo", ["Make a photo bigger on your screen.", "All parts grow together.", "The angles stay the same. That is “similar”."], { tag: "think", fig: ["shadow", { h: 2, s: 3, S: 9, H: 6 }] }),
    c.guess("Stick 2 m, shadow 1 m. Tree shadow 5 m. How high is the tree?", ["5 m", "6 m", "10 m"], 2, "The tree is 5 times bigger. $5 × 2 = 10$."),
    c.toy("shadow", "Sun and shadows", {}, ["The sun shines the same way on both."]),
    c.say("Why does it work?", ["The sun is very far away.", "So all its rays have the same angle here.", "Same angles make the same shape."], { tag: "why", fig: ["shadow", { h: 1, s: 1.5, S: 6, H: 4 }] }),
    c.steps("Tree from a shadow", '"tree" / 12 = 2/3', [["12 ÷ 3 = 4", "The big shadow is 4 times longer."], ["4 × 2 = 8", "So the tree is 4 times higher: 8 m."]]),
    c.steps("You help", '"house" / 15 = 1/3', [["15 ÷ 3 = 5", "How many times longer?", "$15 ÷ 3$ is…", 5], ["5 × 1 = 5", "Times the stick.", "How high is the house?", 5]]),
    c.train("similar", 5),
    { t: "try", h: "Measure something tall", mats: ["sunshine", "a stick or a broom", "tape measure"], steps: ["Stand the stick up straight. Measure it.", "Measure its shadow.", "Measure the shadow of a tree or house.", "Tree = stick × tree shadow ÷ stick shadow."], expect: "A house floor is about 3 metres high.", fix: ["No sun? Use a lamp and small things.", "Measure both shadows quickly. The sun moves."], observe: { q: "When are shadows short?", opts: ["In the morning", "At midday"], a: 1, why: "The sun is high. The angle is big." } },
    c.quiz("A map says 1 : 1000. 4 cm on the map are…", ["4 m", "40 m", "400 m"], 1, "4 cm × 1000 is 4000 cm. That is 40 m.")
  ] });

  MQ.mission({ id: "n5-6", e: "📦", time: 16, recap: "Volume: one floor times how many floors.", skills: ["volume", "circle-area"], cards: [
    c.words(["volume", "surface", "cylinder"], ["xⁿ"]),
    c.say("Stack small cubes", ["Fill the floor with cubes.", "Put another floor on top.", "Floor × floors is the volume."], { tag: "think", fig: ["box", { l: 4, w: 3, h: 2 }] }),
    c.guess("Double all three sides of a box. How much more fits in?", ["2 times", "4 times", "8 times"], 2, "2 × 2 × 2 is 8. Try it with the cubes."),
    c.toy("cubes", "Build a box", { goal: 24 }, ["There is more than one way."]),
    c.say("Why length times width times height?", ["Length × width counts one floor.", "Height counts the floors.", "It works for a can too: circle × height."], { tag: "why", fig: ["box", { l: 3, w: 3, h: 3 }] }),
    c.steps("A can", "π × 3^2 × 10", [["3.14 × 9 = 28.26", "The floor: a circle with radius 3."], ["28.26 × 10 = 282.6", "Times the height. In cubic centimetres."]]),
    c.steps("You help: a box", "5 × 4 × 3", [["5 × 4 = 20", "One floor.", "How many on the floor?", 20], ["20 × 3 = 60", "Three floors.", "How many in all?", 60]]),
    c.train("volume", 5),
    { t: "try", h: "Check a bottle", mats: ["a straight glass", "ruler", "a measuring cup"], steps: ["Measure across the glass inside. Take half.", "Measure how high it is inside.", "Volume: 3.14 × radius × radius × height.", "Fill it. Pour it into the measuring cup."], expect: "Both numbers are close. 1 cubic cm is 1 ml.", fix: ["The glass is wider at the top? Measure in the middle.", "Measure inside, not outside."], observe: { q: "How many cubic centimetres are 1 litre?", opts: ["100", "1000"], a: 1, why: "10 × 10 × 10 centimetres is 1 litre." } },
    c.quiz("What does the surface tell you?", ["How much fits in", "How much paper to wrap it"], 1, "Surface is the skin. Volume is the inside."),
    c.train("circle-area", 2)
  ] });

  MQ.mission({ id: "n5-7", e: "🪜", time: 20, recap: "sin, cos and tan are just one side divided by another.", skills: ["trig-ratio", "trig-side"], cards: [
    c.words(["hypotenuse", "opposite side", "adjacent side", "sine", "cosine", "tangent"], ["tan", "α"]),
    c.say("Name the sides", ["Stand in the purple angle.", "Far wall: the **opposite** side.", "Floor next to you: the **adjacent** side.", "Longest side: the **hypotenuse**."], { tag: "think", fig: ["rtri", { w: 4, h: 3, lw: "adjacent", lh: "opposite", lc: "hypotenuse", ang: "α" }] }),
    c.guess("The triangle doubles in size. The angle stays. What about opposite ÷ hypotenuse?", ["It doubles", "It stays the same"], 1, "Both sides double. So the division gives the same."),
    c.toy("trig", "Triangle explorer", {}, ["Change the angle. Then change the size.", "Which numbers move?"]),
    c.say("Why it depends only on the angle", ["Same angle means same shape.", "Same shape means same ratio.", "So every angle has its own sine."], { tag: "why", fig: ["shadow", { h: 3, s: 4, S: 8, H: 6 }] }),
    c.say("SOH, CAH, TOA", ["**S**ine: **o**pposite over **h**ypotenuse.", "**C**osine: **a**djacent over **h**ypotenuse.", "**T**angent: **o**pposite over **a**djacent."], { fig: ["rtri", { w: 4, h: 3, lw: "4", lh: "3", lc: "5", ang: "α" }] }),
    c.steps("All three", "sin(α) = 3/5", [["3/5 = 0.6", "Sine: opposite over hypotenuse."], ["4/5 = 0.8", "Cosine: adjacent over hypotenuse."], ["3/4 = 0.75", "Tangent: opposite over adjacent."]]),
    c.train("trig-ratio", 4),
    c.steps("You help: a ladder", "sin(30°) = 0.5", [["6 × 0.5 = 3", "A 6 m ladder at 30°. Height is ladder × sine.", "$6 × 0.5$ is…", 3], ["3/6 = 0.5", "Check: height over ladder."]]),
    c.train("trig-side", 4),
    { t: "try", h: "Build an angle tool", mats: ["a protractor", "a straw, a string, a small weight", "tape measure"], steps: ["Tape the straw on the flat side.", "Hang the string and weight from the middle.", "Look at the tree top through the straw.", "Read the string. Angle = 90 − that number."], expect: "Tree = distance × tan(angle) + your eye height.", fix: ["No protractor? Print one, or use a phone app.", "Step back until the angle is 45°. Then tan is 1."], observe: { q: "At 45°, how high is the tree above your eye?", opts: ["As high as your distance", "Half your distance"], a: 0, why: "The tangent of 45° is 1." } }
  ] });

  MQ.mission({ id: "n5-8", e: "🎡", time: 18, recap: "On the unit circle: cosine is right, sine is up.", skills: ["radians", "circle-point"], cards: [
    c.words(["unit circle", "radian", "sine", "cosine"], ["π", "θ"]),
    c.say("A big wheel", ["A wheel with radius 1. You sit on it.", "How high are you? That is the **sine**.", "How far right? That is the **cosine**."], { tag: "think", fig: ["unit", { a: 40 }] }),
    c.guess("You start on the right. After half a turn, how high are you?", ["At the top", "In the middle", "At the bottom"], 1, "Now you are on the left. Height 0 again."),
    c.toy("unit", "Turn the wheel", { goal: 180 }, ["Watch the height draw a line."]),
    c.train("circle-point", 4),
    c.say("Why π for half a turn?", ["The radius is 1. So the diameter is 2.", "The full edge is $2π$ long.", "Half the edge is exactly π.", "Radians measure the way you walked."], { tag: "why", fig: ["unit", { a: 180 }] }),
    c.steps("Degrees to radians", "60° = □", [["60/180 = 1/3", "Which part of half a turn?"], ["60° = π/3", "So one third of π."]]),
    c.steps("You help: back to degrees", "π/4 = □", [["180 ÷ 4 = 45", "Put 180 in for π.", "$180 ÷ 4$ is…", 45], ["π/4 = 45°", "Done."]]),
    c.train("radians", 5),
    c.code("Computers use radians", ["Math.sin wants radians, not degrees!", "Many bugs come from this."], ["let deg = 30;", "console.log(Math.sin(deg));            // not what you want", "console.log(Math.sin(deg * Math.PI / 180)); // about 0.5"])
  ] });

  MQ.mission({ id: "n5-9", e: "🎸", time: 18, recap: "A wave is a turning wheel, drawn over time.", skills: ["wave-read", "circle-point"], cards: [
    c.words(["wave", "amplitude", "frequency", "sine"], ["sin", "cos"]),
    { t: "try", h: "See and hear a wave", mats: ["a guitar, or a ruler on a table edge", "a phone with a tuner app, if you like"], steps: ["Play an open string.", "Press it exactly in the middle. Play again.", "No guitar? Let a ruler swing over the edge.", "Make the free part shorter."], expect: "Half the string: the same note, one octave higher.", fix: ["Guitar middle: press at fret 12.", "Ruler: hold it down firmly."], observe: { q: "What happens to the number of swings?", opts: ["Half as many", "Twice as many"], a: 1, why: "Half the length swings twice as fast." } },
    c.say("Two numbers of a wave", ["How high: the **amplitude**. Loud or quiet.", "How many each second: the **frequency**.", "Many waves: a high tone."], { tag: "think", fig: ["wave", { list: [[1, 2], [0.5, 6]] }] }),
    c.guess("Which wave sounds higher?", ["The tall one", "The one with more waves"], 1, "Tall is loud. Many is high."),
    c.toy("waves", "Make a tone", {}, ["Height is loudness.", "Count is the tone."]),
    c.train("wave-read", 4),
    c.say("Why sine and cosine look the same", ["Both come from the same wheel.", "Cosine starts at 1. Sine starts at 0.", "Cosine is just a quarter turn ahead."], { tag: "why", fig: ["unit", { a: 90, cos: true }] }),
    c.steps("How long is one swing?", '1 / "frequency"', [["1/50 = 0.02", "Power in the wall in Europe: 50 waves a second."], ["0.02 × 1000 = 20", "One wave takes 20 milliseconds."]]),
    c.steps("You help: the note A", "440", [["440 × 2 = 880", "One octave higher is twice as many.", "$440 × 2$ is…", 880], ["440 ÷ 2 = 220", "One octave lower is half.", "Half of 440?", 220]]),
    c.toy("waves", "Add waves together", { square: true }, ["Many round waves. Look what they build."]),
    c.train("circle-point", 2),
    c.quiz("Wi-Fi has 2.4 GHz. What does that mean?", ["2.4 waves a second", "2.4 billion waves a second"], 1, "Giga means billion. The same maths as your guitar.")
  ] });

  MQ.mission({ id: "n5-10", e: "🧿", time: 15, recap: "Sine squared plus cosine squared is always 1.", skills: ["identity", "trig-ratio"], cards: [
    c.words(["identity", "unit circle", "hypotenuse"], ["θ", "="]),
    c.say("A triangle in the wheel", ["Look into the unit circle.", "Cosine goes right. Sine goes up.", "The radius is the long side: 1."], { tag: "think", fig: ["unit", { a: 50 }] }),
    c.guess("Turn the wheel. Does $sin(θ)^2 + cos(θ)^2$ change?", ["Yes", "No, never"], 1, "The long side is always 1. So the sum is always 1."),
    c.toy("unit", "Test some angles", { goal: 270, cos: true }, ["Square both numbers. Add them."]),
    c.say("Why? It is Pythagoras", ["Short sides: sine and cosine.", "Long side: 1. And $1^2 = 1$.", "So the two squares make 1."], { tag: "why", fig: ["rtri", { w: 4, h: 3, lw: "cos", lh: "sin", lc: "1", ang: "θ" }] }),
    { t: "decode", h: "Decode the identity", f: "{s:sin(θ)^2} + {c:cos(θ)^2} = {o:1}", parts: { s: { n: "Sine squared", say: "sine of theta, squared", f: "sin(θ)^2", m: "The height, times itself.", ex: "Boards often put the small 2 right after sin." }, c: { n: "Cosine squared", say: "cosine of theta, squared", f: "cos(θ)^2", m: "The way right, times itself." }, o: { n: "One", say: "one", f: "1", m: "The radius squared. Always 1." } } },
    c.steps("Find the cosine", "sin(θ) = 0.6", [["0.6^2 = 0.36", "Square the sine."], ["1 - 0.36 = 0.64", "The rest belongs to the cosine."], ["sqrt(0.64) = 0.8", "Take the root."]]),
    c.steps("You help", "cos(θ) = 0.6", [["1 - 0.36 = 0.64", "The rest.", "$1 - 0.36$ is…", 0.64], ["sqrt(0.64) = 0.8", "The root.", "The root of 0.64?", 0.8]]),
    c.train("identity", 5),
    c.train("trig-ratio", 2)
  ] });
})(typeof window !== "undefined" ? window : globalThis);
