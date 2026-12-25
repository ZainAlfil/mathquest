/* MathQuest engine. Plain JS, no frameworks, works on file://. Course text is never rendered as HTML. */
(function () {
  "use strict";
  var MQ = window.MQ, LV = MQ.levels, KEY = "mathquest.v1", GAPS = { 1: 1, 2: 3, 3: 7, 4: 21 }, PASS = 8;
  var XP = { words: 5, say: 5, toy: 15, predict: 10, try: 25, worked: 10, code: 15, decode: 15, quiz: 10, check: 40, test: 150, right: 5, second: 3, puzzle: 20 };
  var main, toastBox;

  /* ---------- state ---------- */
  function blank() { return { xp: 0, got: {}, pos: {}, done: {}, tests: {}, sk: {}, pred: {}, mist: [], notes: [], streak: { last: 0, count: 0, rest: 0 }, day: {}, puz: {}, place: null, font: 24, theme: "dark", rate: 1, all: false }; }
  function load(raw) { var s = blank(); try { var o = JSON.parse(raw || "null"); if (o && typeof o === "object") for (var k in s) if (o[k] !== undefined && (o[k] === null || s[k] === null || typeof o[k] === typeof s[k])) s[k] = o[k]; } catch (e) { /* broken save: start fresh */ } return s; }
  var S = load((function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } })());
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: play without saving */ } }
  function dayNo() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }

  /* ---------- course data ---------- */
  var M = {}; MQ.missions.forEach(function (m) { M[m.id] = m; });
  function built(m) { return !!(m && m.cards && m.cards.length); }
  function levelBuilt(L) { return L.missions.every(function (r) { return r.test || built(M[r.id]); }); }
  function levelOpen(L) { return L.n === 0 || S.all || !!S.tests[L.n] || !!S.tests[L.n - 1]; }
  function levelSkills(L) { return MQ.skillOrder.filter(function (s) { return MQ.skills[s].level === L.n; }); }
  function nextMission() { for (var i = 0; i < LV.length; i++) { var L = LV[i]; if (!levelBuilt(L) || S.tests[L.n] || !levelOpen(L)) continue; for (var j = 0; j < L.missions.length; j++) { var r = L.missions[j]; if (r.test) return { L: L, r: r, href: "#/test/" + L.n }; if (!S.done[r.id]) return { L: L, r: r, href: "#/m/" + r.id }; } } return null; }

  /* ---------- small DOM helpers ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; }
  function add(p) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) p.appendChild(arguments[i]); return p; }
  function btn(text, cls, fn) { var b = el("button", cls || "btn", text); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; }
  function link(text, cls, href) { var a = el("a", cls, text); a.href = href; return a; }
  function arr(x) { return x === undefined || x === null ? [] : [].concat(x); }
  var GL = {}, GRE; MQ.glossary.forEach(function (g) { [g.w].concat(g.forms || []).forEach(function (f) { GL[f.toLowerCase()] = g; }); });
  GRE = new RegExp("(^|[^A-Za-z])(" + Object.keys(GL).sort(function (a, b) { return b.length - a.length; }).join("|") + ")(?![A-Za-z])", "gi");
  function words(p, text, ctx) { // glossary words become tap-able, once per card
    if (!ctx) { p.appendChild(document.createTextNode(text)); return; }
    var last = 0, m; GRE.lastIndex = 0;
    while ((m = GRE.exec(text))) { var at = m.index + m[1].length, g = GL[m[2].toLowerCase()]; if (ctx.seen[g.w]) continue; ctx.seen[g.w] = 1; p.appendChild(document.createTextNode(text.slice(last, at))); var b = btn(m[2], "gw", ctx.show.bind(null, g)); b.setAttribute("aria-label", m[2] + ": show what it means"); p.appendChild(b); last = at + m[2].length; }
    p.appendChild(document.createTextNode(text.slice(last)));
  }
  function rich(tag, cls, text, ctx) { // $formula$, **bold**, `code`
    var e = el(tag, cls);
    String(text).split(/(\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`)/).forEach(function (t) { if (!t) return; if (t[0] === "$" && t.length > 2) e.appendChild(MQ.mathml(t.slice(1, -1))); else if (t.slice(0, 2) === "**") e.appendChild(el("strong", null, t.slice(2, -2))); else if (t[0] === "`" && t.length > 2) e.appendChild(el("code", "ic", t.slice(1, -1))); else words(e, t, ctx); });
    return e;
  }
  function figure(f) { var d = el("div", "figbox"); d.innerHTML = MQ.fig(f[0], f[1]).svg; return d; } // our own SVG text only
  function formula(src, cls) { return add(el("div", "formula " + (cls || "")), MQ.mathml(src)); }
  function plain(t) { return String(t).replace(/\$([^$]+)\$/g, function (_, f) { return MQ.say(f); }).replace(/\*\*|`/g, "").replace(/−/g, "minus ").replace(/\u202f/g, "").replace(/□/g, "what").replace(/→/g, " to ").replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, ""); }

  /* ---------- XP, ranks, streak ---------- */
  function rank(xp) { var r = MQ.ranks[0]; MQ.ranks.forEach(function (k) { if (xp >= k.xp) r = k; }); return r; }
  function streakNow() { var g = dayNo() - S.streak.last; return g <= 1 || (g === 2 && dayNo() - S.streak.rest >= 7) ? S.streak.count : 0; }
  function gain(n, why) {
    var before = rank(S.xp), t = dayNo(), g = t - S.streak.last; S.xp += n;
    if (g !== 0) { var restOk = g === 2 && t - S.streak.rest >= 7; S.streak.count = g === 1 || restOk ? S.streak.count + 1 : 1; if (restOk) { S.streak.rest = t; toast("🛌 Rest day used. Your streak is safe."); } S.streak.last = t; }
    if (why) toast("+" + n + " XP · " + why); var a = rank(S.xp); if (a !== before) toast("⬆️ New rank: " + a.icon + " " + a.name, "big"); save(); topbar();
  }
  function award(key, n, why) { if (S.got[key]) return false; S.got[key] = 1; gain(n, why); return true; }
  function toast(text, kind) { var t = el("div", "toast" + (kind ? " " + kind : ""), text); toastBox.appendChild(t); while (toastBox.children.length > 2) toastBox.firstChild.remove(); setTimeout(function () { t.classList.add("out"); }, 2600); setTimeout(function () { t.remove(); }, 3200); }
  function today(part) { var d = dayNo(); if (S.day.d !== d) S.day = { d: d }; if (part) { S.day[part] = 1; save(); } return S.day; }

  /* ---------- skills: difficulty, mastery, spaced review ---------- */
  function sk(id) { return S.sk[id] || (S.sk[id] = { d: 1, log: [], stage: 0, due: 0, m: 0 }); }
  function record(id, ok) {
    var k = sk(id), l; k.log.push([ok ? 1 : 0, dayNo()]); if (k.log.length > 12) k.log.shift(); k.d = Math.max(1, Math.min(5, k.d + (ok ? 0.5 : -1)));
    l = k.log.slice(-5); var good = l.filter(function (x) { return x[0]; }), days = {}; good.forEach(function (x) { days[x[1]] = 1; });
    if (!k.m && good.length >= 4 && Object.keys(days).length >= 2) { k.m = 1; toast("🏅 Mastered: " + MQ.skills[id].name, "big"); gain(20, "skill mastered"); }
    if (!k.due) k.due = dayNo() + 1; if (k.stage === 0 && good.length >= 4) { k.stage = 1; k.due = dayNo() + 1; } save();
  }
  function reviewed(id, allOk) { var k = sk(id); if (allOk) { k.stage = Math.min(4, k.stage + 1); k.due = dayNo() + GAPS[k.stage]; } else k.due = dayNo() + 1; save(); }
  function due() { return MQ.skillOrder.filter(function (id) { var k = S.sk[id]; return k && k.due && k.due <= dayNo(); }).sort(function (a, b) { return S.sk[a].due - S.sk[b].due; }); }
  function strength(id) { var k = S.sk[id]; if (!k || !k.log.length) return 0; if (k.m) return Math.min(100, 70 + k.stage * 7.5); return Math.min(60, k.log.slice(-5).filter(function (x) { return x[0]; }).length * 12); }
  function skillBar(id) { var r = el("a", "skillbar"), p = strength(id); r.href = "#/skill/" + id; add(r, el("span", "sb-n", (S.sk[id] && S.sk[id].m ? "🏅 " : "") + MQ.skills[id].name), add(el("span", "sb-b"), (function () { var f = el("span", "sb-f"); f.style.width = p + "%"; return f; })())); r.setAttribute("aria-label", "Practise " + MQ.skills[id].name + ", strength " + Math.round(p) + " percent"); return r; }

  /* ---------- read aloud ---------- */
  function stopTalk() { try { window.speechSynthesis.cancel(); } catch (e) { /* no speech */ } }
  function speaker(getLines) {
    var b = btn("🔊 Read aloud", "btn small speak", function () {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { toast("🔇 This browser cannot read aloud."); return; }
      var ss = window.speechSynthesis; if (ss.speaking) { ss.cancel(); b.textContent = "🔊 Read aloud"; return; }
      var u = new SpeechSynthesisUtterance(getLines().filter(Boolean).map(function (t) { return plain(t).replace(/[.:;,]\s*$/, ""); }).join(". ")); u.lang = "en-US"; u.rate = S.rate; var v = ss.getVoices().filter(function (x) { return /^en/i.test(x.lang); }); if (v.length) u.voice = v.filter(function (x) { return x.localService; })[0] || v[0];
      u.onend = u.onerror = function () { b.textContent = "🔊 Read aloud"; }; ss.speak(u); b.textContent = "⏹ Stop";
      setTimeout(function () { if (!ss.getVoices().length && !ss.speaking) { b.textContent = "🔊 Read aloud"; toast("🔇 No voice found. Install one in your system settings."); } }, 1200);
    }); return b;
  }
  function cardLines(c) {
    var o = [c.h, c.q]; if (c.fig) o.push("Picture: " + MQ.fig(c.fig[0], c.fig[1]).alt);
    if (c.t === "words") { arr(c.words).forEach(function (w) { o.push(w + ": " + GL[w.toLowerCase()].m); }); arr(c.syms).forEach(function (s) { var y = sym(s); o.push(y.say + ": " + y.m); }); }
    o = o.concat(arr(c.lines)); if (c.f) o.push("$" + c.f + "$"); if (c.start) o.push("$" + c.start + "$"); arr(c.opts).forEach(function (x, i) { o.push("ABCD"[i] + ": " + x); });
    if (c.t === "try") o = o.concat(["You need: " + c.mats.join(", ")], c.steps, ["You should see: " + c.expect]); return o;
  }

  /* ---------- top bar ---------- */
  var timer = { work: true, left: 1500, end: 0, iv: 0 };
  function topbar() { var r = rank(S.xp), q = function (i, t) { var e = document.getElementById(i); if (e) e.textContent = t; }; q("tb-rank", r.icon + " " + r.name); q("tb-xp", S.xp + " XP"); q("tb-streak", "🔥 " + streakNow()); q("tb-rev", "🔁 " + due().length); }
  function tdraw() { var l = Math.max(0, Math.round(timer.iv ? (timer.end - Date.now()) / 1000 : timer.left)); document.getElementById("tm-t").textContent = (timer.work ? "🎯 " : "☕ ") + ("0" + Math.floor(l / 60)).slice(-2) + ":" + ("0" + l % 60).slice(-2); document.getElementById("tm-go").textContent = timer.iv ? "⏸" : "▶"; if (timer.iv && l <= 0) { clearInterval(timer.iv); timer.iv = 0; timer.work = !timer.work; timer.left = timer.work ? 1500 : 300; toast(timer.work ? "🎯 Break over. Ready?" : "☕ 25 minutes! Take a 5 minute break.", "big"); tdraw(); } }
  function ttoggle() { if (timer.iv) { timer.left = (timer.end - Date.now()) / 1000; clearInterval(timer.iv); timer.iv = 0; } else { timer.end = Date.now() + timer.left * 1000; timer.iv = setInterval(tdraw, 500); } tdraw(); }
  function prefs() { document.documentElement.style.setProperty("--fs", S.font + "px"); document.documentElement.setAttribute("data-theme", S.theme); document.getElementById("tb-theme").textContent = S.theme === "dark" ? "☀️" : "🌙"; save(); }
  function buildTop() {
    var bar = document.getElementById("topbar"), st = el("div", "stats"), tl = el("div", "tools"), tm = el("div", "timer"); add(bar, link("🧮 MathQuest", "logo", "#/map"));
    ["rank", "xp", "streak"].forEach(function (i) { var s = el("span", "pill"); s.id = "tb-" + i; st.appendChild(s); }); var rv = link("", "pill", "#/review"); rv.id = "tb-rev"; rv.title = "Reviews due today"; st.appendChild(rv); add(bar, st);
    var tt = el("span", "tm-time"); tt.id = "tm-t"; var go = btn("▶", "btn small", ttoggle); go.id = "tm-go"; go.setAttribute("aria-label", "Start or pause the focus timer"); tm.setAttribute("role", "group"); tm.setAttribute("aria-label", "Focus timer: 25 minutes work, 5 minutes break"); add(tm, tt, go); add(tl, tm);
    [["A−", -2, "Smaller text"], ["A+", 2, "Bigger text"]].forEach(function (x) { var b = btn(x[0], "btn small", function () { S.font = Math.max(16, Math.min(38, S.font + x[1])); prefs(); }); b.setAttribute("aria-label", x[2]); tl.appendChild(b); });
    var th = btn("", "btn small", function () { S.theme = S.theme === "dark" ? "light" : "dark"; prefs(); }); th.id = "tb-theme"; th.setAttribute("aria-label", "Switch dark or light"); tl.appendChild(th); add(bar, tl); topbar(); tdraw(); prefs();
  }

  /* ---------- one problem: input, hint ladder, kind feedback ----------
     o: { help: true|false, single: one try only, dunno: true, onDone(ok, tries) } */
  var KEYS = { int: ["−"], dec: ["−", "."], frac: ["/", "−"], expr: ["x", "²", "+", "−", "(", ")"], ineq: ["x", "<", ">", "≤", "≥", "−"], pair: ["−"], str: [] };
  function problem(h, p, o) {
    var tries = 0, solved = false, level = 0, full = false, box = el("div", "problem"), fb = el("div", "feedback"), hints = el("div", "hints"), nav = el("div", "row pnav"), get, last = null, inputs = []; h.appendChild(box); fb.setAttribute("aria-live", "polite");
    var ctl = el("div", "row"), tag = el("span", "muted small", MQ.skills[p.skill].name + " · " + "★".repeat(p.difficulty) + "☆".repeat(5 - p.difficulty));
    add(ctl, tag, speaker(function () { return [p.q, p.f ? "$" + p.f + "$" : "", p.fig ? MQ.fig(p.fig[0], p.fig[1]).alt : ""].concat(p.opts || p.items || []); })); add(box, ctl, rich("p", "line q", p.q)); if (p.f) box.appendChild(formula(p.f)); if (p.fig) box.appendChild(figure(p.fig));
    if (p.toy && o.help) { var det = el("details", "alt"); add(det, el("summary", null, "⚖️ Try it on the scale")); var th = el("div", "toy"); det.appendChild(th); var ready = false; det.addEventListener("toggle", function () { if (!ready) { ready = true; var cfg = {}; for (var k in p.toy[1]) cfg[k] = p.toy[1][k]; cfg.quiet = true; MQ.toys[p.toy[0]](th, cfg, function () {}); } }); box.appendChild(det); }
    if (p.est && o.help) { var er = el("div", "est"), es = el("span", null, "First: about how big? "); add(er, es); p.est.forEach(function (v, i) { er.appendChild(btn(MQ.big(v), "btn small", function () { [].forEach.call(er.querySelectorAll("button"), function (b) { b.disabled = true; }); this.classList.add("picked"); es.textContent = i === 1 ? "👍 Good feeling! " : "Let's see… "; })); }); box.appendChild(er); }
    if (p.type === "mc") { var ops = el("div", "opts"); p.opts.forEach(function (t, i) { var b = btn("", "opt", function () { b.disabled = tries < 1 || o.single; submit(i, b); }); add(b, el("span", "optkey", "ABCD"[i]), rich("span", null, t)); ops.appendChild(b); inputs.push(b); }); box.appendChild(ops); }
    else if (p.type === "order") { var pick = [], line = el("div", "orderline"), its = el("div", "row"); p.items.forEach(function (t, i) { var b = btn(t, "btn big", function () { pick.push(i); b.disabled = true; show(); }); its.appendChild(b); inputs.push(b); }); add(box, el("p", "muted small", "Tap them in order."), its, line); var show = function () { line.textContent = pick.map(function (i) { return p.items[i]; }).join("  <  ") || "…"; }; show(); get = function () { return pick.slice(); }; add(box, btn("↺ Clear", "btn small", function () { pick = []; inputs.forEach(function (b) { b.disabled = false; }); show(); })); }
    else if (p.type === "point") { var pt = null; MQ.planeInput(box, function (x, y) { pt = [x, y]; if (!solved) submit(pt); }); }
    else {
      var form = el("form", "answer"), n = p.type === "pair" ? 2 : 1, foc; for (var i = 0; i < n; i++) (function (i) { var w = el("label", "ansl"), t = el("input"); if (n > 1) add(w, el("span", null, p.labels[i])); t.type = "text"; t.autocomplete = "off"; t.spellcheck = false; t.setAttribute("autocapitalize", "off"); t.setAttribute("aria-label", n > 1 ? p.labels[i] : "Your answer"); if (/^(int|dec|pair)$/.test(p.type)) t.inputMode = "decimal"; t.addEventListener("focus", function () { foc = t; }); add(w, t); form.appendChild(w); inputs.push(t); })(i); foc = inputs[0];
      (KEYS[p.type] || []).forEach(function (k) { var b = btn(k, "btn small key", function () { var a = foc.selectionStart, e = foc.selectionEnd; foc.value = foc.value.slice(0, a) + k + foc.value.slice(e); foc.focus(); foc.setSelectionRange(a + k.length, a + k.length); }); b.setAttribute("aria-label", "Type " + k); form.appendChild(b); });
      var okb = el("button", "btn primary", "✓ Check"); form.appendChild(okb); form.addEventListener("submit", function (e) { e.preventDefault(); if (!solved) submit(get()); }); get = function () { return inputs.map(function (t) { return t.value; }).join(";"); }; box.appendChild(form); if (p.type === "frac") box.appendChild(el("p", "muted small", "Write a fraction like 3/4.")); 
    }
    if (p.type === "order") box.appendChild(btn("✓ Check", "btn primary", function () { if (!solved) submit(get()); }));
    add(box, fb, hints, nav);
    var stuck = o.help ? btn("😕 I'm stuck", "btn", hint) : null; if (stuck) nav.appendChild(stuck); if (o.dunno) nav.appendChild(btn("🤷 I don't know yet", "btn", function () { if (!solved) finish(false); }));
    var skip = o.help ? btn("Skip →", "btn ghost", function () { if (!solved) { finish(false, true); } }) : null; if (skip) nav.appendChild(skip);
    if (inputs[0] && inputs[0].tagName === "INPUT" && window.matchMedia && matchMedia("(hover:hover)").matches) inputs[0].focus({ preventScroll: true }); // at once: a late focus could steal a key press
    function hint() { level++; if (level === 1) hints.appendChild(rich("p", "hint1", "💡 " + p.hints[0])); else if (level === 2) hints.appendChild(rich("p", "hint1", "💡💡 " + p.hints[1])); else if (level === 3) { full = true; steps(); } stuck.textContent = level < 3 ? "😕 Still stuck (" + level + " of 3)" : "📖 All help is open"; if (level >= 3) stuck.disabled = true; }
    function steps() { if (hints.querySelector(".steps")) return; var s = el("ol", "steps"); p.worked.forEach(function (w) { s.appendChild(rich("li", null, w)); }); hints.appendChild(s); }
    function submit(v, b) {
      var r = p.check(v); fb.textContent = ""; if (r.blank) { fb.appendChild(rich("p", "info", r.msg)); return; } tries++;
      if (r.ok) { if (b) b.classList.add("right"); finish(true); return; }
      last = p.type === "mc" ? p.opts[v] : p.type === "order" ? v.map(function (i) { return p.items[i]; }).join(", ") : Array.isArray(v) ? "(" + v.join(", ") + ")" : v.replace(";", ", "); if (b) b.classList.add("tried");
      if (o.single) { finish(false, false, r.msg); return; }
      add(fb, rich("p", "info", "🟡 Not yet. " + (r.msg || "Look again. A hint can help."))); if (tries === 1) mistake(r.msg); if (tries >= 2 && level < 1) hint();
      if (p.type === "order") { pick = []; inputs.forEach(function (x) { x.disabled = false; }); show(); }
    }
    function mistake(msg) { S.mist.unshift({ s: p.skill, q: p.q, f: p.f || "", y: last, a: MQ.showAnswer(p), w: msg || p.worked[p.worked.length - 1], d: dayNo() }); S.mist = S.mist.slice(0, 60); save(); }
    function finish(ok, skipped, msg) {
      solved = true; [].forEach.call(box.querySelectorAll("input,.opt,.key,.answer button"), function (x) { x.disabled = true; }); nav.textContent = ""; fb.textContent = "";
      var clean = ok && tries === 1 && !full; if (ok) { fb.appendChild(el("p", "good", tries === 1 ? ["👍 Yes!", "🎉 Right!", "✨ Exactly!", "💪 Strong!"][Math.floor(Math.random() * 4)] : "👍 Now you have it!")); if (p.type === "mc" || p.toy || tries > 1 || p.fig) steps(); }
      else { if (o.single && last) mistake(msg); add(fb, rich("p", "info", "🟡 Not yet. The answer is " + MQ.showAnswer(p) + ".")); if (msg) fb.appendChild(rich("p", null, msg)); steps(); }
      record(p.skill, clean); if (ok && !o.quiet) gain(tries === 1 ? XP.right : XP.second); var nx = btn(o.last ? "Finish ✓" : "Next →", "btn primary", function () { o.onDone(clean, ok); }); nav.appendChild(nx); nx.focus({ preventScroll: true });
    }
  }

  /* A row of problems. o: { list: fn(i)->skill, n, help, single, hearts, d, onEnd(good, results) } */
  function session(h, o) {
    var i = 0, good = 0, hearts = o.hearts || 0, res = [], head = el("div", "sess"), body = el("div"), prev = ""; add(h, head, body);
    function next() {
      if (i >= o.n || (o.hearts && !hearts)) { head.textContent = ""; body.textContent = ""; o.onEnd(good, res, i); return; }
      head.textContent = ""; var dots = el("span", "dots"); for (var k = 0; k < o.n; k++) dots.appendChild(el("span", "dot" + (k < i ? (res[k].ok ? " ok" : " try") : k === i ? " now" : ""))); add(head, dots, el("span", null, (i + 1) + " / " + o.n)); if (o.hearts) head.appendChild(el("span", "hearts", "💛".repeat(hearts) + "🤍".repeat(o.hearts - hearts)));
      body.textContent = ""; var id = o.list(i), p, g = 0, key; do { p = MQ.make(id, o.d || Math.round(sk(id).d)); key = p.q + p.f + JSON.stringify(p.fig || p.opts || p.items); } while (key === prev && ++g < 20); prev = key;
      problem(body, p, { help: o.help !== false, single: o.single, dunno: o.dunno, quiet: o.quiet, last: i === o.n - 1, onDone: function (clean) { res.push({ s: id, ok: clean }); if (clean) good++; else if (o.hearts) hearts--; i++; next(); if (h.getBoundingClientRect().top < 0) h.scrollIntoView(); } });
    } next();
  }
  function mix(ids, n) { var r = MQ.rng(), l = []; while (l.length < n) l = l.concat(r.shuffle(ids)); return l.slice(0, n); }

  /* ---------- cards ---------- */
  function sym(s) { return MQ.symbols.filter(function (y) { return y.s === s; })[0]; }
  function symCard(y, met) { var b = el("div", "word sym" + (met ? " met" : "")); add(b, el("span", "sym-s", y.s), add(el("div"), el("div", "word-w", y.n), el("div", "small muted", "🗣️ say: " + y.say), rich("div", "word-m", y.m), y.ex ? add(el("div", "word-ex"), MQ.mathml(y.ex)) : null, el("div", "small muted", (met ? "✅ You met it · " : "") + "Level " + y.lv))); return b; }
  function wordCard(g) { var b = el("div", "word"); b.id = "w-" + g.w.replace(/\s/g, "-"); add(b, el("div", "word-w", g.e + " " + g.w), rich("div", "word-m", g.m), g.ex ? rich("div", "word-ex", g.ex) : null); return b; }
  function options(h, c, onPick) { var o = el("div", "opts"), bs = c.opts.map(function (t, i) { var b = btn("", "opt", function () { onPick(i, bs); }); add(b, el("span", "optkey", "ABCD"[i]), rich("span", null, t)); o.appendChild(b); return b; }); h.appendChild(o); return bs; }
  var CARD = {
    words: function (h, c, m, k) { var b = el("div", "words"); arr(c.words).forEach(function (w) { b.appendChild(wordCard(GL[w.toLowerCase()])); }); arr(c.syms).forEach(function (s) { b.appendChild(symCard(sym(s))); }); h.appendChild(b); award(k, XP.words, "new words"); },
    say: function () { /* only text and picture */ },
    toy: function (h, c, m, k) { var t = el("div", "toy"); h.appendChild(t); var msg = el("p", "good"); msg.setAttribute("aria-live", "polite"); MQ.toys[c.toy](t, c.cfg || {}, function (s) { msg.textContent = "🎯 " + s; award(k, XP.toy, "toy"); }); h.appendChild(msg); if (S.got[k]) msg.textContent = "✅ Done before. Play as long as you like."; },
    predict: function (h, c, m, k) { var note = el("p", "good"); var bs = options(h, c, function (i) { S.pred[k] = i; bs.forEach(function (b, j) { b.classList.toggle("picked", j === i); }); note.textContent = "🔮 Good. Guess saved. Now test it!"; award(k, XP.predict, "you made a guess"); save(); }); if (S.pred[k] !== undefined && bs[S.pred[k]]) bs[S.pred[k]].classList.add("picked"); h.appendChild(note); },
    quiz: function (h, c, m, k) { var fb = el("div", "feedback"), n = 0, bs = options(h, c, function (i) { fb.textContent = ""; if (i === c.a) { bs.forEach(function (b) { b.disabled = true; }); bs[i].classList.add("right"); add(fb, el("p", "good", "👍 Yes!"), rich("p", null, c.why)); award(k, XP.quiz, "quiz"); } else { n++; bs[i].classList.add("tried"); bs[i].disabled = true; fb.appendChild(rich("p", "info", "🟡 Not yet. " + (n > 1 ? c.why : "Try another one."))); } }); h.appendChild(fb); },
    try: function (h, c, m, k) {
      add(h, el("div", "where", "🧺 You need: " + c.mats.join(" · "))); var ol = el("ol", "trysteps"); c.steps.forEach(function (s) { ol.appendChild(rich("li", null, s)); }); add(h, ol, rich("p", "expect", "👀 You should see: " + c.expect));
      var d = el("details", "fix"), l = el("ul"); add(d, el("summary", null, "😕 Did it not work?")); c.fix.forEach(function (f) { l.appendChild(rich("li", null, f)); }); add(d, l); h.appendChild(d); var ob = el("div", "think"); add(ob, el("div", "think-h", "👁️ What did you notice?"), rich("p", null, c.observe.q)); h.appendChild(ob);
      if (c.observe.opts) { var fb = el("div", "feedback"), bs = options(ob, c.observe, function (i) { fb.textContent = ""; var ok = c.observe.a === undefined || i === c.observe.a; bs[i].classList.add(ok ? "right" : "tried"); add(fb, rich("p", ok ? "good" : "info", ok ? "👍 " + c.observe.why : "🟡 Not yet. Look again.")); if (ok) award(k, XP.try, "experiment"); }); ob.appendChild(fb); }
      var f = el("form", "flagform"), t = el("input"); t.placeholder = "One sentence for your notebook"; t.setAttribute("aria-label", "What I noticed"); add(f, t, el("button", "btn", "📓 Save")); f.addEventListener("submit", function (e) { e.preventDefault(); if (!t.value.trim()) return; S.notes.unshift({ m: m.title, h: c.h, t: t.value.trim().slice(0, 300), d: dayNo() }); t.value = ""; save(); toast("📓 Saved in your notebook."); award(k, XP.try, "experiment"); }); ob.appendChild(f);
    },
    worked: function (h, c, m, k) { // one step per tap; a step with "ask" waits for his answer
      if (c.start) h.appendChild(formula(c.start)); var l = el("div", "wsteps"), i = 0, b = btn("Next step ↓", "btn primary", go); add(h, l, b);
      function go() { var s = c.steps[i++], w = el("div", "wstep"); l.appendChild(w); if (s.ask !== undefined) { b.classList.add("hidden"); var f = el("form", "answer"), t = el("input"), fb = el("span", "info"), tries = 0; t.type = "text"; t.autocomplete = "off"; t.setAttribute("aria-label", "Your answer for this step"); add(w, rich("p", null, "✋ Your turn: " + s.q)); add(f, t, el("button", "btn primary", "✓"), btn("Show me", "btn ghost", ok), fb); w.appendChild(f); if (document.activeElement === b || i > 1) t.focus({ preventScroll: true }); f.addEventListener("submit", function (e) { e.preventDefault(); var n = MQ.readNumber(t.value); if (n && Math.abs(n.v - s.ask) < 1e-9) ok(); else fb.textContent = ++tries > 1 ? " It is " + MQ.big(s.ask) + ". Type it in." : " Not yet. Try again."; }); }
        else show(); function ok() { w.textContent = ""; show(); b.classList.remove("hidden"); } function show() { if (s.f) w.appendChild(formula(s.f, "small")); w.appendChild(rich("p", "wwhy", s.why)); } if (i >= c.steps.length) { b.remove(); award(k, XP.worked, "worked example"); } } go();
    },
    decode: function (h, c, m, k) { decoder(h, c, function () { award(k, XP.decode, "formula decoded"); }); },
    code: function (h, c, m, k) { codeBox(h, c, function () { award(k, XP.code, "code"); }); },
    practice: function (h, c, m, k, redraw) {
      var ids = c.skills || [c.skill], start = el("div"); h.appendChild(start);
      if (c.check) add(start, rich("p", "line", "5 problems. 4 right = mission done."), el("p", "line", "Retry as often as you like."), S.done[m.id] ? el("p", "good", "✅ Mission done before. Play again?") : null); else start.appendChild(el("p", "line", c.n + " problems. Help is always there."));
      start.appendChild(btn("▶ Start", "btn primary big", function () { start.remove(); var box = el("div"); h.appendChild(box); var list = mix(ids, c.n); session(box, { n: c.n, list: function (i) { return list[i]; }, onEnd: function (good, res) {
        if (!c.check) { add(box, el("p", "score", good + " of " + c.n + " right at once"), rich("p", null, good >= c.n - 1 ? "👍 Ready for the next card." : "Good training. One more round?"), btn("🔁 One more round", "btn", redraw)); award(k, 10, "practice"); return; }
        if (good >= 4) { var first = !S.done[m.id]; S.done[m.id] = 1; today("new"); save(); award("check:" + m.id, XP.check, "mission done"); missionDone(box, m, good, first); } else add(box, el("p", "score", "🟡 " + good + " of 5"), rich("p", null, "Not yet. That is normal. You need 4."), rich("p", null, "Look at the steps again. Then retry."), btn("🔁 Try again", "btn primary", redraw)); } }); }));
    }
  };
  function missionDone(h, m, good) {
    var n = nextMission(), b = el("div", "captured"); add(b, el("div", "cap-badge", m.e), el("div", "cap-big", "Mission done! " + good + " of 5"), rich("p", null, m.recap), el("p", "muted small", "These skills come back tomorrow. Then you own them.")); var r = el("div", "row"); if (n) r.appendChild(link("▶ Next: " + (n.r.title), "btn primary", n.href)); r.appendChild(link("🗺️ Map", "btn", "#/map")); add(b, r); h.appendChild(b);
  }
  function decoder(h, c, all) {
    var keys = Object.keys(c.parts), seen = {}, f = formula(c.f, "decode"), chips = el("div", "chips"), info = el("div", "dinfo"), cols = ["#facc15", "#60a5fa", "#4ade80", "#c084fc", "#fb923c", "#2dd4bf", "#f472b6"]; info.setAttribute("aria-live", "polite"); info.textContent = "👆 Tap a coloured part.";
    function open(k) { var p = c.parts[k]; seen[k] = 1; [].forEach.call(h.querySelectorAll("[data-k]"), function (e) { e.classList.toggle("sel", e.dataset.k === k); }); [].forEach.call(f.querySelectorAll(".part"), function (e) { e.classList.toggle("sel", e.getAttribute("data-part") === k); }); info.textContent = ""; info.style.borderColor = cols[keys.indexOf(k) % 7]; add(info, el("div", "word-w", p.n), el("div", "small", "🗣️ say: " + p.say), rich("p", null, p.m), p.ex ? rich("p", "word-ex", p.ex) : null); if (Object.keys(seen).length === keys.length) all(); }
    [].forEach.call(f.querySelectorAll(".part"), function (e) { var k = e.getAttribute("data-part"), i = keys.indexOf(k); e.style.color = cols[i % 7]; e.addEventListener("click", function (ev) { ev.stopPropagation(); open(k); }); });
    keys.forEach(function (k, i) { var p = c.parts[k], b = btn("", "btn chip", function () { open(k); }); b.dataset.k = k; b.style.borderColor = cols[i % 7]; if (p.op) b.textContent = p.op; else b.appendChild(MQ.mathml(p.f || k)); b.setAttribute("aria-label", "Part: " + p.n); chips.appendChild(b); }); add(h, f, el("p", "muted small", "🗣️ " + MQ.say(c.f)), chips, info);
  }
  function codeBox(h, c, ran) { // his code runs in a sandboxed iframe, inside a worker that is stopped after 3 seconds
    var t = el("textarea", "codebox"), o = el("pre", "code"), fr = null; t.value = c.code; t.rows = Math.min(14, c.code.split("\n").length + 1); t.spellcheck = false; t.setAttribute("aria-label", "Code box"); o.textContent = "The result shows here."; o.setAttribute("aria-live", "polite");
    var src = "<!DOCTYPE html><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' blob:; worker-src blob:\"><script>onmessage=function(e){var out=[],P=parent;function end(x){clearTimeout(T);w&&w.terminate();P.postMessage({mq:1,out:out.concat(x||[])},'*')}var pre='onmessage=null;var console={log:function(){postMessage([].map.call(arguments,function(a){return typeof a===\"object\"?JSON.stringify(a):String(a)}).join(\" \"))}};\\n';var w,T=setTimeout(function(){end('⏱️ Stopped after 3 seconds. Is there an endless loop?')},3000);try{w=new Worker(URL.createObjectURL(new Blob([pre+e.data+'\\n;postMessage({end:1})'])));w.onmessage=function(m){if(m.data&&m.data.end)end();else if(out.length<200)out.push(m.data)};w.onerror=function(r){r.preventDefault&&r.preventDefault();end('😕 Line '+Math.max(1,(r.lineno||2)-1)+': '+(r.message||'error'))}}catch(x){end('This browser cannot run code here.')}}<\/script>";
    function msg(e) { if (!fr || e.source !== fr.contentWindow || !e.data || !e.data.mq) return; o.textContent = e.data.out.join("\n") || "(nothing printed)"; fr.remove(); fr = null; window.removeEventListener("message", msg); ran(); }
    var run = btn("▶ Run", "btn primary", function () { if (fr) return; o.textContent = "…"; fr = el("iframe", "hidden"); fr.setAttribute("sandbox", "allow-scripts"); fr.title = "Code runner"; fr.srcdoc = src; window.addEventListener("message", msg); fr.onload = function () { if (fr) fr.contentWindow.postMessage(t.value, "*"); }; h.appendChild(fr); });
    add(h, t, add(el("div", "row"), run, btn("↺ Reset", "btn", function () { t.value = c.code; o.textContent = "The result shows here."; })), o);
  }

  /* ---------- mission view ---------- */
  var ICON = { words: "🆕 New words", say: "💬 Idea", toy: "🧸 Toy", predict: "🔮 Guess first", quiz: "❓ Quick question", try: "🏠 Real experiment", worked: "📝 Step by step", decode: "🔍 Formula decoder", code: "💻 Code", practice: "🎯 Practice" };
  function showMission(m, i) {
    main.textContent = ""; document.title = m.title + " · MathQuest"; S.pos[m.id] = i; save(); var c = m.cards[i], k = m.id + ":" + i, prev = m.cards[i - 1], ctx = { seen: {}, show: function (g) { bub.textContent = ""; add(bub, wordCard(g), btn("Close", "btn small", function () { bub.classList.add("hidden"); })); bub.classList.remove("hidden"); bub.scrollIntoView({ block: "nearest" }); } }, bub = el("div", "gbubble hidden");
    var head = el("div", "mhead"); add(head, link("← Map", "btn small", "#/map"), el("span", "mtitle", m.e + " " + m.title), el("span", "muted", (i + 1) + " / " + m.cards.length)); var pr = el("div", "progress"), pf = el("div", "pfill"); pf.style.width = 100 * (i + 1) / m.cards.length + "%"; add(pr, pf); add(main, head, pr);
    var card = el("section", "card t-" + c.t + (c.tag ? " tag-" + c.tag : "")), top = el("div", "cardtop"); add(top, el("span", "cardtag", c.check ? "🏁 Mission check" : c.tag === "think" ? "🧠 Think of it like this" : c.tag === "why" ? "🧐 Why it works" : ICON[c.t]), speaker(function () { return cardLines(c); })); add(card, top); add(main, card);
    if (c.h) card.appendChild(rich("h1", "cardh", c.h)); if (c.fig) card.appendChild(figure(c.fig)); if (c.q && c.t !== "try") card.appendChild(rich("p", "line q", c.q)); arr(c.lines).forEach(function (l) { card.appendChild(rich("p", "line", l, ctx)); }); if (c.f && c.t !== "decode") card.appendChild(formula(c.f));
    CARD[c.t](card, c, m, k, function () { showMission(m, i); });
    if (c.alt) { var a = el("details", "alt"); add(a, el("summary", null, "🔄 Explain it another way")); arr(c.alt).forEach(function (l) { a.appendChild(rich("p", "line", l)); }); card.appendChild(a); }
    if (prev && prev.t === "predict") { var pk = m.id + ":" + (i - 1), rv = el("details", "reveal"); add(rv, el("summary", "reveal-h", "🔮 Was my guess right?")); rv.addEventListener("toggle", function () { if (!rv.open || rv.dataset.d) return; rv.dataset.d = 1; var g = S.pred[pk]; if (prev.a !== undefined) add(rv, rich("p", null, g === undefined ? "Answer: " + prev.opts[prev.a] : g === prev.a ? "👍 Yes, you guessed it: " + prev.opts[g] : "You said " + prev.opts[g] + ". It is " + prev.opts[prev.a] + ". Now you know something new!")); add(rv, rich("p", null, prev.why)); if (g !== undefined) award(pk + ":r", 5, "checked your guess"); }); card.appendChild(rv); }
    card.appendChild(bub); var nav = el("div", "cardnav"); if (i > 0) nav.appendChild(link("← Back", "btn", "#/m/" + m.id + "/" + (i - 1))); nav.appendChild(el("span", "navhint muted", "Saved. Stop any time.")); if (i < m.cards.length - 1) { var nx = link("Next →", "btn primary", "#/m/" + m.id + "/" + (i + 1)); nx.addEventListener("click", function () { if (c.t === "say") award(k, XP.say, "read"); }); nav.appendChild(nx); } add(main, nav);
  }

  /* ---------- map ---------- */
  function showMap() {
    main.textContent = ""; document.title = "MathQuest"; var r = rank(S.xp), nr = MQ.ranks[MQ.ranks.indexOf(r) + 1], hero = el("section", "hero"), nm = nextMission(), d = today(), dn = due().length;
    add(hero, el("h1", null, "Your MathQuest")); var rl = el("div", "rankline"), rt = el("div"); add(rt, el("div", "rank-name", r.name), el("div", "muted", S.xp + " XP" + (nr ? " · next: " + nr.icon + " " + nr.name + " at " + nr.xp : ""))); add(rl, el("span", "rank-icon", r.icon), rt); hero.appendChild(rl);
    var bar = el("div", "xpbar"), fl = el("div", "xpfill"); fl.style.width = (nr ? 100 * (S.xp - r.xp) / (nr.xp - r.xp) : 100) + "%"; add(bar, fl); add(hero, bar, el("p", "streak", "🔥 " + streakNow() + (streakNow() === 1 ? " day" : " days") + " · one rest day a week is free"));
    var plan = el("div", "plan"); add(plan, el("h2", null, "📅 Today: 20 minutes")); [["review", "🔁 5 min", dn ? dn + " skills to review" : "Nothing to review today", dn ? "#/review" : null], ["new", "✨ 10 min", nm ? nm.r.title : "All built missions are done", nm ? nm.href : null], ["game", "🎲 5 min", "Puzzle of the day", "#/puzzle"]].forEach(function (x) { var ok = d[x[0]] || (x[0] === "review" && !dn), t = el(x[3] ? "a" : "div", "planrow" + (ok ? " ok" : "")); if (x[3]) t.href = x[3]; add(t, el("span", "pl-i", ok ? "✅" : "⬜"), el("span", "pl-m", x[1]), el("span", null, x[2])); plan.appendChild(t); }); hero.appendChild(plan); if (nm) hero.appendChild(link("▶ Continue: " + nm.r.title, "btn primary big go", nm.href));
    var q = el("div", "quick"); [["🔣 Symbols", "symbols"], ["📖 Glossary", "glossary"], ["🔍 Decoder", "decoder"], ["🧸 Toys", "toys"], ["📓 Notebook", "notebook"], ["🧭 Placement", "placement"], ["🆘 Extra help", "help"]].forEach(function (x) { q.appendChild(link(x[0], "btn", "#/" + x[1])); }); hero.appendChild(q); main.appendChild(hero);
    if (!S.place && !S.xp) { var pc = el("section", "callout"); add(pc, el("h2", null, "🧭 Know some maths already?"), el("p", null, "Take the short placement check."), el("p", null, "It finds a good place to start. No stress."), link("🧭 Start the check", "btn primary", "#/placement")); main.appendChild(pc); }
    LV.forEach(function (L) {
      var ok = levelBuilt(L), open = ok && levelOpen(L), pass = !!S.tests[L.n], cur = nm && nm.L === L, dt = el("details", "level" + (pass ? " passed" : "") + (open ? "" : " locked")), sm = el("summary"), n = L.missions.filter(function (x) { return S.done[x.id]; }).length; if (cur) dt.open = true;
      add(sm, el("span", "lv-name", L.belt + " " + (L.n === 10 ? "★" : L.n)), el("span", "lv-title", L.title), el("span", "lv-meta", pass ? "✅ Belt earned" : !ok ? "🚧 Coming soon" : !open ? "🔒 Pass test " + (L.n - 1) + " first" : n + " / " + (L.missions.length - 1) + " done")); add(dt, sm, el("p", "muted", L.can), el("p", "muted small", (L.core ? "🎯 core" : "✨ extra") + " · about " + L.time + " at 1 hour a day"), L.mile ? el("p", "small", "🏔️ " + L.mile) : null);
      if (ok && !pass) add(dt, add(el("p", "small"), document.createTextNode("⏭️ Know this already? "), link("Take the level test", null, "#/test/" + L.n)));
      var g = el("div", "tiles"); L.missions.forEach(function (x, j) { var href = !ok || !open && !x.test ? null : x.test ? "#/test/" + L.n : "#/m/" + x.id, dn2 = x.test ? pass : S.done[x.id], t = el(href ? "a" : "div", "tile " + (!ok ? "soon" : dn2 ? "done" : href ? "open" : "locked") + (x.test ? " test" : "")); if (href) t.href = href; var mm = M[x.id]; add(t, el("div", "tile-emoji", !ok ? "🚧" : x.test ? "🏆" : mm ? mm.e : "📘"), el("div", "tile-title", (j + 1) + ". " + x.title), el("div", "tile-meta", dn2 ? "✅ Done" : !ok ? "Coming soon" : x.test ? "10 problems · 8 to pass" : "⏱️ " + mm.time + " min" + (S.pos[x.id] ? " · card " + (S.pos[x.id] + 1) : "") + (x.side ? " · 🔐" : ""))); g.appendChild(t); }); dt.appendChild(g);
      if (ok && (open || pass)) { var sd = el("details", "alt"); add(sd, el("summary", null, "💪 Skills of this level")); levelSkills(L).forEach(function (id) { sd.appendChild(skillBar(id)); }); dt.appendChild(sd); } main.appendChild(dt);
    });
    var st = el("details", "level"), sb = el("div", "settings"); add(st, el("summary", null, "⚙️ Settings and backup")); var cb = el("label", "check"), ci = el("input"); ci.type = "checkbox"; ci.checked = S.all; ci.addEventListener("change", function () { S.all = ci.checked; save(); showMap(); }); add(cb, ci, document.createTextNode("Open all finished levels"));
    var sp = el("div", "row"); add(sp, el("span", null, "Reading speed:")); [["🐢 slow", 0.75], ["🚶 normal", 1], ["🐇 fast", 1.25]].forEach(function (x) { sp.appendChild(btn(x[0], "btn small" + (S.rate === x[1] ? " picked" : ""), function () { S.rate = x[1]; save(); [].forEach.call(sp.querySelectorAll("button"), function (b) { b.classList.remove("picked"); }); this.classList.add("picked"); })); });
    var fi = el("input", "hidden"); fi.type = "file"; fi.accept = ".json"; fi.setAttribute("aria-label", "Backup file"); fi.addEventListener("change", function () { var f = fi.files[0]; if (!f) return; f.text().then(function (t) { var ok = false; try { ok = typeof JSON.parse(t).xp === "number"; } catch (e) { /* not JSON */ } if (!ok) { toast("That is not a MathQuest backup."); return; } if (confirm("Replace your progress with this backup?")) { S = load(t); save(); prefs(); topbar(); showMap(); } }); });
    add(sb, cb, sp, add(el("div", "row"), btn("💾 Save a backup", "btn", function () { download("mathquest-backup.json", JSON.stringify(S)); }), btn("📂 Load a backup", "btn", function () { fi.click(); }), fi), btn("🗑️ Delete all progress", "btn danger", function () { if (confirm("Really delete all progress? This cannot be undone.")) { S = blank(); save(); prefs(); topbar(); showMap(); } })); add(st, sb); main.appendChild(st);
  }
  function download(name, text) { var a = el("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); }

  /* ---------- other screens ---------- */
  function page(title, lines) { main.textContent = ""; document.title = title + " · MathQuest"; add(main, add(el("div", "mhead"), link("← Map", "btn small", "#/map")), el("h1", null, title)); arr(lines).forEach(function (l) { main.appendChild(rich("p", "line", l)); }); var c = el("section", "card"); return c; }
  function showTest(L) {
    var c = page("🏆 Level " + L.n + " test: " + L.title, ["10 mixed problems. 3 hearts.", "8 right = you earn the belt.", "Hearts refill. Retry as often as you like."]); main.appendChild(c); if (S.tests[L.n]) c.appendChild(el("p", "good", "✅ You have this belt already."));
    c.appendChild(btn("▶ Start", "btn primary big", function () { c.textContent = ""; var list = mix(levelSkills(L), 10); session(c, { n: 10, hearts: 3, help: false, single: true, d: 3, list: function (i) { return list[i]; }, onEnd: function (good, res, seen) { var b = el("div", "captured");
      if (good >= PASS) { S.tests[L.n] = 1; today("new"); levelSkills(L).forEach(function (id) { var k = sk(id); if (k.stage < 2) { k.stage = 2; k.due = dayNo() + 3; } }); save(); award("test:" + L.n, XP.test, "belt earned"); var nm = nextMission(); add(b, el("div", "cap-badge", L.belt), el("div", "cap-big", good + " of 10. Belt earned!"), rich("p", null, L.can), add(el("div", "row"), nm ? link("▶ Next: " + nm.r.title, "btn primary", nm.href) : null, link("🗺️ Map", "btn", "#/map"))); }
      else { add(b, el("div", "cap-badge", "💛"), el("div", "cap-big", good + " of " + seen + ". Not yet."), el("p", null, "Your hearts are full again."), el("p", null, "Practise these first:")); var ids = {}; res.forEach(function (x) { if (!x.ok) ids[x.s] = 1; }); Object.keys(ids).forEach(function (id) { b.appendChild(skillBar(id)); }); add(b, add(el("div", "row"), btn("🔁 Try again", "btn primary", function () { showTest(L); }), link("🗺️ Map", "btn", "#/map"))); } c.appendChild(b); } }); }));
  }
  function showReview() {
    var d = due().slice(0, 5), c = page("🔁 Review", d.length ? ["Old skills come back. So they stay.", d.length * 2 + " short problems, all mixed."] : ["Nothing to review today. 🎉", "Skills come back after 1, 3, 7 and 21 days."]); if (!d.length) { today("review"); main.appendChild(link("🎲 Play the puzzle", "btn primary", "#/puzzle")); return; } main.appendChild(c); var list = MQ.rng().shuffle(d.concat(d));
    session(c, { n: list.length, list: function (i) { return list[i]; }, onEnd: function (good, res) { d.forEach(function (id) { reviewed(id, res.filter(function (x) { return x.s === id; }).every(function (x) { return x.ok; })); }); today("review"); topbar(); add(c, el("p", "score", "🔁 " + good + " of " + list.length)); d.forEach(function (id) { c.appendChild(skillBar(id)); }); var left = due().length; add(c, el("p", "muted", "Right ones wait longer. Others come back tomorrow."), add(el("div", "row"), left ? btn("▶ More reviews (" + left + ")", "btn primary", showReview) : null, link("🗺️ Map", "btn", "#/map"))); } });
  }
  function showSkill(id) { var c = page("💪 " + MQ.skills[id].name, ["5 problems. They grow with you."]); main.appendChild(c); session(c, { n: 5, list: function () { return id; }, onEnd: function (good) { add(c, el("p", "score", good + " of 5"), skillBar(id), el("p", "muted small", "Mastered = 4 of 5 right, on two different days."), add(el("div", "row"), btn("🔁 5 more", "btn primary", function () { showSkill(id); }), link("🗺️ Map", "btn", "#/map"))); } }); }
  function showPlacement() {
    var c = page("🧭 Placement check", ["Up to " + 4 * LV.filter(levelBuilt).length + " questions. They get harder.", "Not sure? Tap “I don't know yet”. That is fine."]), Ls = LV.filter(levelBuilt), li = 0; main.appendChild(c); c.appendChild(btn("▶ Start", "btn primary big", function () { c.textContent = ""; round(); }));
    function round() { var L = Ls[li], list = mix(levelSkills(L), 4), b = el("div"); c.textContent = ""; add(c, el("p", "muted small", "Part " + (li + 1)), b); session(b, { n: 4, help: false, single: true, dunno: true, quiet: true, d: 2, list: function (i) { return list[i]; }, onEnd: function (good) { if (good >= 3 && li < Ls.length - 1) { li++; round(); } else end(good >= 3 ? li + 1 : li); } }); }
    function end(k) { var L = Ls[Math.min(k, Ls.length - 1)]; S.place = { lv: L.n, d: dayNo() }; save(); c.textContent = ""; add(c, el("div", "cap-badge", L.belt), el("h2", null, k >= Ls.length ? "Wow. You know all built levels!" : "Start at level " + L.n + ": " + L.title), el("p", "line", L.can)); if (L.n > 0 && !levelOpen(L)) add(c, el("p", "line", "To open it, pass the test before it."), link("🏆 Take the level " + (L.n - 1) + " test", "btn primary", "#/test/" + (L.n - 1))); else { var f = L.missions.filter(function (x) { return !S.done[x.id]; })[0]; if (f) c.appendChild(link("▶ Start: " + f.title, "btn primary", f.test ? "#/test/" + L.n : "#/m/" + f.id)); } c.appendChild(link("🗺️ Map", "btn", "#/map")); }
  }
  function puzzle(r) { // a small riddle; the same one all day
    var k = r.int(0, 3), a, b, x, l, s;
    if (k === 0) { a = r.int(2, 9); b = r.int(1, 9); s = r.yes() ? "grow" : "dbl"; l = [b]; while (l.length < 6) l.push(s === "grow" ? l[l.length - 1] + a + l.length - 1 : l[l.length - 1] * 2 + (a % 3)); x = l.pop(); return { q: "What comes next?  **" + l.join(",  ") + ",  …**", a: x, h: s === "grow" ? "Look at the steps between the numbers. They grow." : "Almost doubling each time.", w: "Next is " + x + "." }; }
    if (k === 1) { a = r.int(2, 9); b = r.int(1, 8); var c = r.int(1, 8); return { q: "🍎 + 🍎 = " + 2 * a + ".   🍎 + 🍌 = " + (a + b) + ".   🍌 + 🍇 = " + (b + c) + ".   How much is 🍇 + 🍎?", a: a + c, h: "Start with the apples. Two of them make " + 2 * a + ".", w: "🍎 = " + a + ", 🍌 = " + b + ", 🍇 = " + c + "." }; }
    if (k === 2) { x = r.int(3, 12); a = r.int(2, 5); b = r.int(1, 9); return { q: "I think of a number. Times " + a + ". Then plus " + b + ". I get **" + (a * x + b) + "**. My number?", a: x, h: "Walk back. First take away " + b + ".", w: "$" + (a * x + b) + " - " + b + " = " + a * x + "$. Then $" + a * x + " ÷ " + a + " = " + x + "$." }; }
    a = r.int(2, 6); b = r.int(2, 5); return { q: "⚖️ 1 cat weighs as much as " + a + " rabbits. 1 rabbit weighs as much as " + b + " mice. How many mice weigh as much as 1 cat and 1 rabbit?", a: a * b + b, h: "Change every rabbit into mice.", w: "Cat: $" + a + " × " + b + " = " + a * b + "$ mice. Rabbit: " + b + ". Together " + (a * b + b) + "." };
  }
  function showPuzzle(extra) {
    var c = page("🎲 Puzzle of the day", []), p = puzzle(extra ? MQ.rng() : MQ.rng(dayNo() * 2654435761)), f = el("form", "answer"), t = el("input"), fb = el("div", "feedback"), tries = 0; main.appendChild(c); t.type = "text"; t.inputMode = "numeric"; t.autocomplete = "off"; t.setAttribute("aria-label", "Your answer"); add(c, add(el("div", "cardtop"), speaker(function () { return [p.q]; })), rich("p", "line q", p.q)); add(f, t, el("button", "btn primary", "✓ Check"), btn("💡 Hint", "btn", function () { fb.textContent = ""; fb.appendChild(rich("p", "hint1", "💡 " + p.h)); })); add(c, f, fb);
    f.addEventListener("submit", function (e) { e.preventDefault(); var n = MQ.readNumber(t.value); if (!n) return; fb.textContent = ""; tries++; var ok = n.v === p.a; if (!ok && tries < 3) { fb.appendChild(rich("p", "info", "🟡 Not yet. " + (tries > 1 ? p.h : "Try again."))); return; } t.disabled = true; add(fb, rich("p", ok ? "good" : "info", ok ? "🎉 Solved!" : "🟡 It is " + p.a + "."), rich("p", null, p.w)); today("game"); if (!extra) award("puz:" + dayNo(), ok ? XP.puzzle : 5, "daily puzzle"); fb.appendChild(add(el("div", "row"), btn("🎲 One more", "btn", function () { showPuzzle(true); }), link("🗺️ Map", "btn", "#/map"))); });
  }
  function search(list, draw) { var i = el("input", "search"), b = el("div", "words"); i.type = "search"; i.placeholder = "🔎 Search"; i.setAttribute("aria-label", "Search"); function go() { var q = i.value.toLowerCase(); b.textContent = ""; list.forEach(function (x) { if (!q || JSON.stringify(x).toLowerCase().indexOf(q) >= 0) b.appendChild(draw(x)); }); if (!b.firstChild) b.appendChild(el("p", "muted", "Nothing found.")); } i.addEventListener("input", go); add(main, i, b); go(); }
  function showSymbols() { var met = {}; MQ.missions.forEach(function (m) { m.cards.forEach(function (c, i) { if (c.t === "words" && S.got[m.id + ":" + i]) arr(c.syms).forEach(function (s) { met[s] = 1; }); }); }); LV.forEach(function (L) { if (S.tests[L.n]) MQ.symbols.forEach(function (y) { if (y.lv <= L.n) met[y.s] = 1; }); }); page("🔣 Symbol dictionary", ["Every sign on the big board.", "You met **" + Object.keys(met).length + "** of " + MQ.symbols.length + " signs."]); search(MQ.symbols, function (y) { return symCard(y, met[y.s]); }); }
  function showGlossary() { page("📖 Glossary", ["Words in this course. Short and simple."]); search(MQ.glossary.slice().sort(function (a, b) { return a.w < b.w ? -1 : 1; }), wordCard); }
  function showDecoder() { page("🔍 Formula decoder", ["Tap a part. See what it means."]); MQ.missions.forEach(function (m) { m.cards.forEach(function (c, i) { if (c.t !== "decode") return; var b = el("section", "card"); add(b, el("h2", null, c.h)); decoder(b, c, function () { award(m.id + ":" + i, XP.decode, "formula decoded"); }); main.appendChild(b); }); }); }
  function showToys(n) { var all = []; MQ.missions.forEach(function (m) { m.cards.forEach(function (c, i) { if (c.t === "toy") all.push([m, c, i]); }); }); if (n && all[n - 1]) { var x = all[n - 1], c = page("🧸 " + x[1].h, arr(x[1].lines)); add(main, c); CARD.toy(c, x[1], x[0], x[0].id + ":" + x[2]); today("game"); c.appendChild(link("← All toys", "btn", "#/toys")); return; } page("🧸 Toy box", ["Just play. You cannot break anything."]); var g = el("div", "tiles"); all.forEach(function (x, i) { var t = el("a", "tile open"); t.href = "#/toys/" + (i + 1); add(t, el("div", "tile-emoji", x[0].e), el("div", "tile-title", plain(x[1].h)), el("div", "tile-meta", "Level " + x[0].id[1])); g.appendChild(t); }); main.appendChild(g); }
  function showNotebook() {
    page("📓 Notebooks", []); function date(d) { return new Date(d * 864e5).toISOString().slice(0, 10); }
    add(main, el("h2", null, "🔬 Lab notebook")); if (!S.notes.length) main.appendChild(el("p", "muted", "Your sentences after experiments land here.")); S.notes.forEach(function (n) { main.appendChild(add(el("div", "gentry"), el("div", "small muted", date(n.d) + " · " + n.m + " · " + plain(n.h)), el("div", null, n.t))); });
    add(main, el("h2", null, "🌱 Mistake notebook"), el("p", "muted", "Mistakes are how you learn. Here is each fix.")); if (!S.mist.length) main.appendChild(el("p", "muted", "Nothing here yet.")); S.mist.forEach(function (x) { if (!MQ.skills[x.s]) return; var g = el("div", "gentry"); add(g, el("div", "small muted", date(x.d) + " · " + MQ.skills[x.s].name), rich("div", null, x.q), x.f ? formula(x.f, "small") : null, rich("div", null, "You: " + x.y + "   →   right: " + x.a), rich("div", "good", "🌱 " + x.w), link("💪 Practise this", "small", "#/skill/" + x.s)); main.appendChild(g); });
    main.appendChild(btn("💾 Save both as a text file", "btn primary", function () { download("mathquest-notebook.txt", "LAB NOTEBOOK\n" + S.notes.map(function (n) { return date(n.d) + "  " + n.m + " / " + plain(n.h) + ": " + n.t; }).join("\n") + "\n\nMISTAKE NOTEBOOK\n" + S.mist.map(function (x) { return date(x.d) + "  " + plain(x.q) + " " + x.f + "\n   you: " + plain(x.y) + "   right: " + plain(x.a) + "\n   fix: " + plain(x.w); }).join("\n")); }));
  }
  function showHelp() { page("🆘 Extra help", ["You do not need these. They can help.", "They are free. They need internet."]); MQ.companions.forEach(function (c) { var a = link(c.n + " ↗", "word-w", c.u); a.target = "_blank"; a.rel = "noopener noreferrer"; main.appendChild(add(el("div", "gentry"), a, el("div", null, c.m))); }); }

  /* ---------- router and keys ---------- */
  function route() {
    stopTalk(); window.scrollTo(0, 0); var h = location.hash.replace(/^#\/?/, "").split("/"), m = M[h[1]], L = LV[+h[1]];
    if (h[0] === "m" && built(m)) { if (!levelOpen(LV[m.level])) { location.hash = "#/map"; return; } var i = h[2] === undefined ? S.pos[m.id] || 0 : parseInt(h[2], 10) || 0; showMission(m, Math.max(0, Math.min(m.cards.length - 1, i))); }
    else if (h[0] === "test" && L && levelBuilt(L)) showTest(L); else if (h[0] === "skill" && MQ.skills[h[1]]) showSkill(h[1]); else if (h[0] === "toys") showToys(+h[1]); else ({ review: showReview, placement: showPlacement, puzzle: function () { showPuzzle(false); }, symbols: showSymbols, glossary: showGlossary, decoder: showDecoder, notebook: showNotebook, help: showHelp }[h[0]] || showMap)();
    main.focus({ preventScroll: true });
  }
  document.addEventListener("keydown", function (e) { if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || (e.target.closest && e.target.closest(".toy,.tapplane"))) return; if (e.key === "ArrowRight" || e.key === "ArrowLeft") { var a = document.querySelector(e.key === "ArrowRight" ? ".cardnav a.primary" : ".cardnav a:not(.primary)"); if (a) a.click(); } });
  document.addEventListener("DOMContentLoaded", function () { main = document.getElementById("main"); toastBox = document.getElementById("toasts"); buildTop(); window.addEventListener("hashchange", route); route(); });
})();
