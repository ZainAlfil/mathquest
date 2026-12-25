/* Checks the whole course: content rules, diagrams, formulas, words, symbols, then all generators.
   Usage: node tools/build.js   Must print OK. */
"use strict";
const fs = require("fs"), path = require("path"), { spawnSync } = require("child_process"), ROOT = path.join(__dirname, "..");
const err = [], warn = [];
// Load exactly the files that index.html loads (without the browser-only ones).
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8"), files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
if (/(src|href)="https?:/.test(html)) err.push("index.html loads something from the internet");
globalThis.MQ = require("../assets/core.js");
for (const f of files) { const p = path.join(ROOT, f); if (!fs.existsSync(p)) { err.push("missing file " + f); continue; } if (!/assets\/(app|toys\d?)\.js/.test(f)) require(p); }
for (const f of files) { const t = fs.readFileSync(path.join(ROOT, f), "utf8"); if (/\beval\s*\(|new Function\b/.test(t.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ""))) err.push(f + ": uses eval"); }
const toySrc = ["toys", "toys2"].map(f => fs.readFileSync(path.join(ROOT, "assets/" + f + ".js"), "utf8")).join("\n"), TOYS = new Set([...toySrc.matchAll(/TOY\.(\w+) = /g)].map(m => m[1]));
const GL = {}; MQ.glossary.forEach(g => { [g.w, ...g.forms].forEach(f => { GL[f.toLowerCase()] = g; }); });
const SY = new Set(MQ.symbols.map(s => s.s));
const words = s => s.replace(/\$[^$]*\$/g, "F").replace(/\*\*|`/g, "").split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
const letters = {}; // glossary words must be shown on a words card before they count as known
function text(where, t, max) {
  if (typeof t !== "string" || !t) { err.push(where + ": empty text"); return; }
  if ((t.match(/\$/g) || []).length % 2) err.push(where + ": odd number of $ in: " + t);
  if (/undefined|<\w/.test(t)) err.push(where + ": strange text: " + t);
  (t.match(/\$[^$]+\$/g) || []).forEach(f => formula(where, f.slice(1, -1)));
  t.split(/(?<=[.?!])\s+/).forEach(s => { if (words(s) > (max || 12)) warn.push(where + ": " + words(s) + " words: " + s); });
}
function formula(where, f) {
  let a; try { a = MQ.parse(f); MQ.say(a); } catch (e) { err.push(where + ": formula " + f + ": " + e.message); return; }
  if (a.t === "rel" && a.ops.every(o => o.v === "=")) try { const v = a.parts.map(x => MQ.calc(x)); v.forEach(x => { if (Math.abs(x - v[0]) > 1e-9 * Math.max(1, Math.abs(x))) err.push(where + ": FALSE formula " + f); }); } catch (e) { /* letters or a box: cannot be calculated */ }
}
let cards = 0, doing = 0;
for (const m of MQ.missions) {
  const has = t => m.cards.some(c => c.t === t), W = m.id;
  if (m.cards[0].t !== "words") err.push(W + ": must start with a words card");
  if (!has("toy") && !has("try")) err.push(W + ": needs a toy or an experiment");
  for (const t of ["predict", "worked", "practice"]) if (!has(t)) err.push(W + ": needs a card of type " + t);
  if (!m.cards.some(c => c.t === "worked" && c.steps.some(s => s.ask !== undefined))) err.push(W + ": needs a half-worked example");
  if (!m.cards.some(c => c.tag === "why")) err.push(W + ": needs a 'why it works' card");
  if (!m.recap || !m.e || !(m.time >= 10 && m.time <= 20)) err.push(W + ": recap, emoji or time (10-20) wrong");
  text(W + " recap", m.recap);
  m.skills.forEach(s => { if (!MQ.skills[s]) err.push(W + ": no skill " + s); else if (MQ.skills[s].level !== m.level) err.push(W + ": skill of another level " + s); });
  m.cards.forEach((c, i) => {
    const w = W + "/" + (i + 1) + " " + c.t; cards++; if (!["words", "say"].includes(c.t)) doing++;
    if (c.h) text(w, c.h); if (c.q) text(w, c.q, 14); if (c.f) formula(w, c.f); if (c.start) formula(w, c.start);
    (c.lines || []).forEach(l => text(w, l)); if ((c.lines || []).length > 5) err.push(w + ": more than 5 lines"); (c.alt || []).forEach(l => text(w, l));
    if (c.why) text(w, c.why); (c.opts || []).forEach(o => text(w, o));
    if (c.a !== undefined && !(c.opts && c.opts[c.a] !== undefined)) err.push(w + ": right answer not in the list");
    if (c.fig) try { const f = MQ.fig(c.fig[0], c.fig[1]); if (!f.alt || f.alt.length < 10 || /undefined|NaN/.test(f.svg + f.alt)) err.push(w + ": diagram broken"); } catch (e) { err.push(w + ": diagram " + e.message); }
    if (c.t === "words") { (c.words || []).forEach(x => { if (!GL[x.toLowerCase()]) err.push(w + ": not in glossary: " + x); }); c.syms.forEach(s => { if (!SY.has(s)) err.push(w + ": not in symbols: " + s); }); if (c.words.length + c.syms.length > 8) warn.push(w + ": many new words"); }
    if (c.t === "toy" && !TOYS.has(c.toy)) err.push(w + ": no toy " + c.toy);
    if (c.t === "predict") { const n = m.cards[i + 1]; if (!n || !["toy", "try"].includes(n.t)) err.push(w + ": a guess must be followed by a toy or experiment"); }
    if (c.t === "practice" && !(c.skills || [c.skill]).every(s => MQ.skills[s])) err.push(w + ": unknown skill");
    if (c.t === "worked") { if (c.steps.length < 2) err.push(w + ": too few steps"); c.steps.forEach(s => { formula(w, s.f); text(w, s.why); if (s.q) text(w, s.q); if (s.ask !== undefined && typeof s.ask !== "number") err.push(w + ": ask must be a number"); }); }
    if (c.t === "decode") { const ks = [...c.f.matchAll(/\{(\w+):/g)].map(x => x[1]); Object.entries(c.parts).forEach(([k, p]) => { if (!ks.includes(k)) err.push(w + ": part not in formula " + k); text(w, p.m); if (!p.n || !p.say || !(p.f || p.op)) err.push(w + ": part incomplete " + k); if (p.f) formula(w, p.f); if (p.ex) text(w, p.ex); }); if (ks.some(k => !c.parts[k])) err.push(w + ": label without meaning"); }
    if (c.t === "try") { if (!(c.mats || []).length || !(c.steps || []).length || !c.expect || !(c.fix || []).length || !c.observe) err.push(w + ": experiment needs mats, steps, expect, fix, observe"); else { c.steps.forEach(s => text(w, s)); c.fix.forEach(s => text(w, s)); text(w, c.expect); text(w, c.observe.q); text(w, c.observe.why); c.observe.opts.forEach(o => text(w, o)); if (c.steps.length > 5) err.push(w + ": more than 5 steps"); } }
  });
}
MQ.levels.forEach(L => { const n = L.missions.filter(r => !r.test && MQ.missions.some(m => m.id === r.id)).length, all = L.missions.filter(r => !r.test).length; if (n && n < all) warn.push("Level " + L.n + ": " + n + " of " + all + " missions written. It stays 'Coming soon'."); });
MQ.symbols.forEach(s => { if (s.ex) formula("symbol " + s.s, s.ex); if (!s.n || !s.say || !s.m) err.push("symbol incomplete " + s.s); }); if (SY.size !== MQ.symbols.length) err.push("double symbol");
MQ.glossary.forEach(g => { text("glossary " + g.w, g.m); if (g.ex) text("glossary " + g.w, g.ex); });
const taught = new Set(MQ.missions.flatMap(m => m.skills)); MQ.skillOrder.forEach(s => { if (!taught.has(s)) err.push("skill never taught: " + s); });
warn.forEach(w => console.log("  ⚠ " + w)); err.forEach(e => console.log("  ✗ " + e));
const t = spawnSync(process.execPath, [path.join(__dirname, "test-skills.js")], { encoding: "utf8" }); process.stdout.write(t.stdout + t.stderr);
if (err.length || t.status) { console.log("FAILED: " + err.length + " content errors"); process.exitCode = 1; }
else console.log("OK: " + MQ.missions.length + " missions, " + cards + " cards (" + Math.round(100 * doing / cards) + "% doing), " + MQ.symbols.length + " symbols, " + MQ.glossary.length + " words, " + warn.length + " warnings");
