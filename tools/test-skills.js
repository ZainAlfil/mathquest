/* Runs every problem generator 500 times and checks it. Usage: node tools/test-skills.js [skill-id] */
"use strict";
const path = require("path"), fs = require("fs"), ROOT = path.join(__dirname, "..");
const MQ = require("../assets/core.js"); globalThis.MQ = MQ;
require("../assets/figs.js"); require("../assets/figs2.js");
for (const f of fs.readdirSync(path.join(ROOT, "content/skills")).sort()) require(path.join(ROOT, "content/skills", f));
const RUNS = 500, errors = [], warns = new Set();
const words = s => s.replace(/\$[^$]*\$/g, "F").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
// The text a learner would type for the right answer.
function typed(p) {
  switch (p.type) {
    case "mc": case "order": case "point": return p.answer;
    case "pair": return p.answer.join(";");
    case "frac": return p.answer.join("/");
    default: return String(p.answer);
  }
}
function wrongInput(p, v) {
  if (p.type === "pair") return v.join(";");
  if (p.type === "mc" || p.type === "order" || p.type === "point") return v;
  return Array.isArray(v) ? v.join("/") : String(v);
}
let count = 0;
for (const id of MQ.skillOrder) {
  if (process.argv[2] && process.argv[2] !== id) continue;
  const fail = (m, p) => { if (errors.filter(e => e.startsWith(id + ":")).length < 2) errors.push(id + ": " + m + "  " + JSON.stringify(p).slice(0, 260)); };
  let wrongSeen = 0; const seen = new Set();
  for (let i = 0; i < RUNS; i++) {
    const d = i % 5 + 1, r = MQ.rng(i * 7919 + 13);
    let p; try { p = MQ.make(id, d, r); } catch (e) { fail("crash " + e.message + e.stack.split("\n")[1], {}); break; }
    count++;
    const texts = [p.q, ...p.h, ...p.worked, ...p.wrong.map(w => w.m), ...(p.opts || []), ...(p.items || [])];
    const flat = JSON.stringify([texts, p.f, p.answer, p.wrong, p.est]);
    if (/undefined|NaN|Infinity|null,null|\[object/.test(flat)) fail("bad value", flat);
    if (/\+ -|- -|--/.test(texts.join("|") + (p.f || ""))) fail("ugly sign", [p.f, texts]);
    if (p.answer === undefined || Object.is(p.answer, -0) || (Array.isArray(p.answer) && p.answer.some(v => Object.is(v, -0)))) fail("bad answer", p);
    if (p.h.length !== 2 || p.worked.length < 2 || p.hints.length !== 3) fail("hints missing", p);
    const ok = p.check(typed(p)); if (!ok.ok) fail("right answer refused: " + ok.msg, p);
    wrongSeen += p.wrong.length; p.wrong.forEach(w => { const c = p.check(wrongInput(p, w.v)); if (c.ok) fail("wrong example accepted " + JSON.stringify(w.v), p); });
    if (!["mc", "order", "point", "str", "expr", "ineq"].includes(p.type)) { if (p.check(p.type === "pair" ? "9999;1" : "987654321.5").ok) fail("nonsense accepted", p); if (p.check("").ok) fail("empty accepted", p); }
    if (p.type === "mc" && (p.opts.length < 3 || new Set(p.opts).size !== p.opts.length)) fail("bad options", p);
    if (p.type === "order" && new Set(p.items).size !== p.items.length) fail("double items", p);
    if (p.est) { if (new Set(p.est).size !== 3) p.est = null; else if (p.type !== "pair" && !(Math.abs(p.est[1] - p.answer) <= Math.abs(p.est[0] - p.answer) && Math.abs(p.est[1] - p.answer) <= Math.abs(p.est[2] - p.answer))) fail("estimate: middle is not the closest", p); }
    texts.concat(p.f ? "$" + p.f + "$" : []).forEach(t => (t.match(/\$[^$]*\$/g) || []).forEach(f => { try { MQ.say(f.slice(1, -1)); } catch (e) { fail("formula " + f + " " + e.message, p); } }));
    texts.forEach(t => { if ((t.match(/\$/g) || []).length % 2) fail("odd $", t); });
    // every true "a = b" statement in the worked steps must really be true
    p.worked.concat(p.h).forEach(t => (t.match(/\$[^$]*\$/g) || []).forEach(f => {
      try { const a = MQ.parse(f.slice(1, -1)); if (a.t === "rel" && a.ops.every(o => o.v === "=") && !Object.keys(MQ.letters({ t: "bin", a: a.parts[0], b: a.parts[1] })).length) { const v = a.parts.map(x => MQ.calc(x)); if (Math.abs(v[0] - v[1]) > 1e-6 * Math.max(1, Math.abs(v[0]))) fail("false statement " + f, p); } } catch (e) { /* has a box or letters */ }
    }));
    if (/^(int|dec|frac)$/.test(p.type) && p.f && /□/.test(p.f)) { // put the answer into the box and check that it is true
      const full = p.f.replace("□", "(" + (p.type === "frac" ? p.answer.join("/") : p.answer) + ")"), a = MQ.parse(full); if (a.t === "rel") { const v = a.parts.map(x => MQ.calc(x)); if (Math.abs(v[0] - v[1]) > 1e-6 * Math.max(1, Math.abs(v[0]))) fail("answer does not fit formula " + full, p); } }
    if (/^eq-/.test(id)) { const a = MQ.parse(p.f), v = a.parts.map(x => MQ.calc(x, { x: p.answer })); if (Math.abs(v[0] - v[1]) > 1e-9) fail("x does not solve " + p.f, p); }
    if (p.zeros) p.answer.forEach(v => { if (Math.abs(MQ.calc(MQ.parse(p.zeros), { x: v })) > 1e-9) fail("not a zero: " + v, p); });
    if (p.fig) MQ.fig(p.fig[0], p.fig[1]);
    p.q.split(/(?<=[.?!])\s/).forEach(l => { if (words(l) > 12) warns.add(id + ": long line (" + words(l) + "): " + l.replace(/\d+/g, "#")); });
    [...p.h, ...p.worked, ...p.wrong.map(w => w.m)].forEach(l => l.split(/(?<=[.?!])\s/).forEach(s => { if (words(s) > 12) warns.add(id + ": long line (" + words(s) + "): " + s.replace(/\d+/g, "#")); }));
    const key = p.q + p.f + JSON.stringify(p.fig || "") + (p.opts || "") + (p.items || "");  seen.add(key);
  }
  if (!wrongSeen) errors.push(id + ": never explains a typical mistake");
  if (seen.size < 12) errors.push(id + ": only " + seen.size + " different problems");
}
warns.forEach(w => console.log("  ⚠ " + w));
errors.forEach(e => console.log("  ✗ " + e));
console.log(errors.length ? "FAILED: " + errors.length + " problems" : "OK: " + (process.argv[2] ? 1 : MQ.skillOrder.length) + " skills, " + count + " problems checked");
process.exitCode = errors.length ? 1 : 0;
