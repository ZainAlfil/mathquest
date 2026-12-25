# CLAUDE.md: rules for extending MathQuest

Static, offline maths course. Vanilla JS, no libraries, opens by double-click. Learner: Jan. Starts from + − × ÷, learns best from pictures.

## Content rules
1. Age-9 English. Lines of 4-8 words, max 12. Max 5 lines per card. One idea per card. No idioms.
2. New words → `content/glossary.js`. New signs → `content/symbols.js`. Show them on the mission's words card first.
3. Real thing or toy → picture → symbols. Always the reason (`tag: "why"`) before the trick.
4. Say "Not yet", never "wrong". No red crosses, no shame, no forced clock.
5. Original problems only.

## Files
- `assets/core.js` parser, MathML, speech, answer check, `MQ.skill`, `MQ.make` · `assets/figs.js` + `figs2.js` diagrams · `assets/toys.js` + `toys2.js` toys (`explore()` = sliders + picture + goal) · `assets/app.js` screens
- `content/levels.js` the whole path (rows of later levels have a `plan`), ranks, card helpers `MQ.c`
- `content/skills/lN.js` generators · `content/lN.js` missions

## A mission
`MQ.mission({ id, e, time, recap, skills, cards })`. The title comes from `levels.js`. The final 4-of-5 check is added automatically.
Needs: words card first, a toy or `try`, `predict` directly before a toy or `try`, a `why` card, a worked example, one with `ask` steps, practice.
Text format: `$formula$`, `**bold**`, `` `code` ``. Card types: words, say, toy, predict, quiz, try, worked, practice, decode, code.

## A skill
`gen(r, d)` returns `{ q, f, type, answer, h:[hint1, hint2], worked:[…], wrong:[{v, m}], est, fig, toy }`. `d` is 1-5. Use only `r` for chance.
Types: int, dec, frac, expr, ineq, pair, str, mc (`MQ.mc`), order, point.

## New level checklist
1. Skills, missions, new toys. Add both files to `index.html`. New toy → add its solution to `DO` in `tools/smoke.py`.
2. `node tools/build.js` → OK. `python3 tools/smoke.py` → OK. Look at each new diagram and toy, also phone width.
3. Update README map and DECISIONS. Commit.
