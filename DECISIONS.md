# DECISIONS

## Scope (2026-12-25)
- **Levels 0-6 are built** (54 missions, 7 level tests, 93 generators). Levels 7-9 and the capstone show as "Coming soon".
  Their missions and lab ideas are in `content/levels.js` (`plan`). A level opens on the map when all its missions are written.
- Toys that only later levels need (tangent line, Riemann rectangles, matrices…) are not built yet.

- **Public on GitHub Pages** from branch `main`. The page is the same `index.html`; every push to `main` updates it.

## Levels 4-6
- Factoring asks for the two numbers in the brackets, not for a typed product. So no "is it factored?" check is needed.
- The quadratic formula practice always has whole answers. Harder roots appear only in pictures and in the code card.
- Ball toy: height = v·t − 5t² (gravity rounded to 10). Trigonometry uses rounded values that are shown in the problem.
- Standard deviation divides by n, not n − 1. The difference is not explained yet.
- Angles in formulas need the ° sign: `sin(30°)`. Without it the number is in radians, as in code.

## Engine
- **Own project.** Only the look (`assets/style.css`) and engine ideas come from HackQuest. HackQuest was not changed, so links go one way for now.
  Save key: `mathquest.v1`.
- **Formulas: native MathML, no KaTeX.** One small language (`x = (-b ± sqrt(b^2-4a c))/(2a)`) and one parser in `assets/core.js`.
  The same tree is drawn, spoken, calculated and used to check answers. So a formula can never be read aloud differently from how it looks.
  The fraction bar holds tighter than × and ÷: `3 ÷ 1/4` is 12, as on paper. `{name:part}` marks a part for the decoder.
- **No eval.** Learner answers go through the parser. Code cards run in a sandboxed iframe + worker, without network, stopped after 3 seconds.
- **Diagrams are drawn from numbers** (`assets/figs.js`) instead of single SVG files. The alt text comes from the same numbers.
- **Colours:** unknown = yellow, number = blue, result = green, operation = white. In the decoder each part gets its own colour.

## Learning rules
- **Right at once** = first try, without opening hint 3. Only that counts for mastery. Hints never cost XP.
- **Mastered** = 4 of the last 5 right, with right answers on 2 different days.
- **Review:** 2 problems per due skill, mixed. Both right: next step (1, 3, 7, 21 days). Otherwise: tomorrow again.
- **Missions in an open level are not locked in order.** Only levels are locked. Any level test can be taken at any time;
  passing test N opens level N+1. Its skills then enter the review plan.
- **Placement** only suggests. It asks 4 questions per level and stops when fewer than 3 are right.
- **Level test:** a wrong answer costs a heart. 3 misses end the run (8 of 10 is then impossible). Hearts are full again at once.
- **Decimal comma works too:** `2,5` is read as 2.5. Big numbers use thin spaces (12 345), so comma and point cannot be mixed up.

## Not tested
- 🔊 Read aloud with a real voice (the test browser has none). Firefox and Safari. A real phone (only a phone-size window).
- The home experiments were not carried out. The numbers in "You should see" are typical values.
- The maths level and English were checked by rules (line length, words), not by a real learner yet.

## Links on the "Extra help" page
Khan Academy, 3Blue1Brown, Desmos, GeoGebra and HackQuest answered on 2026-12-25.
