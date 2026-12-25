/* MathQuest core: safe expression parser, MathML, spoken maths, answer checking, skill registry.
   Runs in the browser (window.MQ) and in Node (tools/). Never uses eval. */
(function (root) {
  "use strict";
  var MQ = root.MQ = root.MQ || {};

  /* ---------- 1. tokens ---------- */
  var FUNCS = { sqrt: 1, sin: 1, cos: 1, tan: 1, ln: 1, log: 1, abs: 1 };
  var GREEK = { pi: "π", theta: "θ" };
  var OPS = { "−": "-", "–": "-", "<=": "≤", ">=": "≥", "!=": "≠", "->": "→", "**": "^" };
  function tokens(s) {
    s = String(s);
    var out = [], i = 0, m;
    while (i < s.length) {
      var r = s.slice(i);
      if ((m = /^\s+/.exec(r))) { i += m[0].length; continue; }
      if ((m = /^\{([a-z0-9]+):/i.exec(r))) { out.push({ k: "{", v: m[1] }); i += m[0].length; continue; }
      if (r[0] === "}") { out.push({ k: "}" }); i++; continue; }
      if ((m = /^"([^"]*)"/.exec(r))) { out.push({ k: "text", v: m[1] }); i += m[0].length; continue; }
      if ((m = /^(\d+(\.\d+)?|\.\d+)/.exec(r))) { out.push({ k: "num", v: m[0] }); i += m[0].length; continue; }
      if ((m = /^log_(\d+)/.exec(r))) { out.push({ k: "fn", v: "log", base: +m[1] }); i += m[0].length; continue; }
      if (r[0] === "Σ") { out.push({ k: "sum" }); i++; continue; }
      if ((m = /^(sqrt|sin|cos|tan|ln|log|abs|pi|theta)/i.exec(r))) {
        var w = m[0].toLowerCase();
        out.push(FUNCS[w] ? { k: "fn", v: w } : { k: "var", v: GREEK[w] }); i += w.length; continue;
      }
      if (r[0] === "√") { out.push({ k: "fn", v: "sqrt" }); i++; continue; }
      if (/^[a-zπθμσαβΔ]/i.test(r)) { out.push({ k: "var", v: r[0] }); i++; continue; }
      if (r[0] === "□") { out.push({ k: "box" }); i++; continue; }
      if (r[0] === "²" || r[0] === "³") { out.push({ k: "op", v: "^" }, { k: "num", v: r[0] === "²" ? "2" : "3" }); i++; continue; }
      if ((m = /^(<=|>=|!=|->|\*\*)/.exec(r))) { out.push({ k: "op", v: OPS[m[0]] }); i += 2; continue; }
      if (/^[-−–+*×·\/÷^()=<>≤≥≠≈→±,;%!°]/.test(r)) { out.push({ k: "op", v: OPS[r[0]] || r[0] }); i++; continue; }
      throw new Error("I do not know this sign: " + r[0]);
    }
    return out;
  }

  /* ---------- 2. parser: text -> tree ---------- */
  function bare(n) { while (n.t === "lab" || n.t === "par") n = n.a; return n; }
  function parse(src) {
    var T = tokens(src), p = 0, depth = 0;
    function peek(o) { return T[p + (o || 0)]; }
    function isOp(set) { var t = peek(); return t && t.k === "op" && set.indexOf(t.v) >= 0; }
    // an operator, maybe wrapped in a label: + or {pm:±}
    function takeOp(set) {
      var t = peek();
      if (t && t.k === "{" && peek(1) && peek(1).k === "op" && set.indexOf(peek(1).v) >= 0 && peek(2) && peek(2).k === "}") {
        p += 3; return { v: T[p - 2].v, lab: t.v };
      }
      if (isOp(set)) { p++; return { v: t.v }; }
      return null;
    }
    function rel() {
      var parts = [sum()], ops = [], o;
      while ((o = takeOp("=<>≤≥≠≈→"))) { ops.push(o); parts.push(sum()); }
      return ops.length ? { t: "rel", parts: parts, ops: ops } : parts[0];
    }
    function sum() {
      var a = term(), o;
      while ((o = takeOp("+-±"))) a = { t: "bin", op: o.v, lab: o.lab, a: a, b: term() };
      return a;
    }
    function starts() {
      var t = peek();
      if (!t) return false;
      if (t.k === "{") return !(peek(1) && peek(1).k === "op" && peek(1).v !== "(" && peek(2) && peek(2).k === "}");
      return t.k === "var" || t.k === "fn" || t.k === "box" || t.k === "sum" || (t.k === "op" && t.v === "(");
    }
    // The fraction bar holds tighter than × and ÷: 3 ÷ 1/4 means 3 ÷ (1/4), just like it looks on paper.
    function frac() { var a = unary(), o; while ((o = takeOp("/"))) a = { t: "bin", op: "/", lab: o.lab, a: a, b: unary() }; return a; }
    function term() {
      var a = frac(), o;
      for (;;) {
        if ((o = takeOp("*×·÷"))) a = { t: "bin", op: o.v === "*" ? "×" : o.v, lab: o.lab, a: a, b: frac() };
        else if (starts()) a = { t: "bin", op: "", a: a, b: power() };
        else if ((o = takeOp("/"))) a = { t: "bin", op: "/", lab: o.lab, a: a, b: unary() }; // 2x/3
        else return a;
      }
    }
    function unary() {
      if (isOp("-")) { p++; return { t: "neg", a: unary() }; }
      if (isOp("+")) { p++; return unary(); }
      return power();
    }
    function power() {
      var a = atom();
      for (;;) {
        if (isOp("^")) { p++; a = { t: "pow", a: a, b: unary() }; }
        else if (isOp("%")) { p++; a = { t: "pct", a: a }; }
        else if (isOp("°")) { p++; a = { t: "deg", a: a }; }
        else if (isOp("!")) { p++; a = { t: "fact", a: a }; }
        else return a;
      }
    }
    function atom() {
      var t = peek(), a;
      if (++depth > 400) throw new Error("Too long");
      if (!t) throw new Error("Something is missing at the end");
      p++;
      if (t.k === "num") return { t: "n", v: parseFloat(t.v), raw: t.v };
      if (t.k === "var") return { t: "v", v: t.v };
      if (t.k === "text") return { t: "text", v: t.v };
      if (t.k === "box") return { t: "box" };
      if (t.k === "{") { a = rel(); if (!peek() || peek().k !== "}") throw new Error("Missing }"); p++; return { t: "lab", k: t.v, a: a }; }
      if (t.k === "fn") { a = isOp("(") ? atom() : power(); return { t: "call", f: t.v, base: t.base, a: a.t === "par" ? a.a : a }; }
      if (t.k === "sum") { // Σ(k=1, 5, 2k)
        a = atom(); if (a.t !== "par" || a.a.t !== "list" || a.a.l.length !== 3 || bare(a.a.l[0]).t !== "rel") throw new Error("Write Σ(k=1, 5, 2k)");
        return { t: "sum", from: a.a.l[0], to: a.a.l[1], a: a.a.l[2] };
      }
      if (t.k === "op" && t.v === "(") {
        a = rel();
        if (isOp(",;")) { var l = [a]; while (isOp(",;")) { p++; l.push(rel()); } a = { t: "list", l: l }; }
        if (!isOp(")")) throw new Error("A bracket is not closed");
        p++; return { t: "par", a: a };
      }
      throw new Error("I did not expect " + (t.v || t.k) + " here");
    }
    if (!T.length) throw new Error("Empty");
    var ast = rel();
    if (p < T.length) throw new Error("I did not expect " + (T[p].v || T[p].k) + " here");
    return ast;
  }

  /* ---------- 3. calculate ---------- */
  function calc(n, vars) {
    switch (n.t) {
      case "n": return n.v;
      case "v": if (n.v === "π") return Math.PI; if (vars && n.v in vars) return vars[n.v]; if (n.v === "e") return Math.E; throw new Error("Unknown letter " + n.v);
      case "neg": return -calc(n.a, vars);
      case "par": case "lab": return calc(n.a, vars);
      case "pct": return calc(n.a, vars) / 100;
      case "deg": return calc(n.a, vars) * Math.PI / 180;
      case "fact": var k = calc(n.a, vars), f = 1; if (k < 0 || k > 170 || k % 1) return NaN; while (k > 1) f *= k--; return f;
      case "pow": return Math.pow(calc(n.a, vars), calc(n.b, vars));
      case "call": var x = calc(n.a, vars); return n.base ? +(Math.log(x) / Math.log(n.base)).toFixed(12) : n.f === "ln" ? Math.log(x) : n.f === "log" ? Math.log10(x) : Math[n.f](x);
      case "sum": var fr = bare(n.from), nm = bare(fr.parts[0]).v, tot = 0, w = {}, key; for (key in vars || {}) w[key] = vars[key];
        for (var j = calc(fr.parts[1], vars), end = calc(n.to, vars), c = 0; j <= end && c < 1e5; j++, c++) { w[nm] = j; tot += calc(n.a, w); } return tot;
      case "bin": var a = calc(n.a, vars), b = calc(n.b, vars);
        switch (n.op) { case "+": return a + b; case "-": return a - b; case "/": case "÷": return a / b; case "±": throw new Error("± means two answers"); default: return a * b; }
    }
    throw new Error("Cannot calculate this");
  }
  function size(n) { // how many pieces an expression has; used to ask "is it simplified?"
    if (!n || typeof n !== "object") return 0;
    if (n.t === "par" || n.t === "lab") return size(n.a);
    if (n.t === "neg") return size(n.a);
    return 1 + size(n.a) + size(n.b);
  }
  function hasPar(n) { return !!n && typeof n === "object" && (n.t === "par" || hasPar(n.a) || hasPar(n.b)); }
  function letters(n, o) { o = o || {}; if (n && typeof n === "object") { if (n.t === "v" && n.v !== "π") o[n.v] = 1; letters(n.a, o); letters(n.b, o); } return o; }
  function sameExpr(a, b) {
    var L = Object.keys(letters(a, letters(b))), pts = [0.37, 1.91, -2.3, 3.7, -0.83, 5.21], good = 0;
    for (var i = 0; i < pts.length; i++) {
      var v = {}; L.forEach(function (l, j) { v[l] = pts[(i + j * 2) % 6] + j * 0.61; });
      var x = calc(a, v), y = calc(b, v);
      if (!isFinite(x) && !isFinite(y)) continue;
      if (Math.abs(x - y) > 1e-7 * Math.max(1, Math.abs(x), Math.abs(y)) || !isFinite(x) || !isFinite(y)) return false;
      good++;
    }
    return good >= 2;
  }

  /* ---------- 4. MathML ---------- */
  var NS = "http://www.w3.org/1998/Math/MathML";
  function big(n) { // 1234567 -> 1 234 567 (thin spaces)
    var s = String(n).split("."), sign = "";
    if (s[0][0] === "-") { sign = "−"; s[0] = s[0].slice(1); }
    if (s[0].length > 4) s[0] = s[0].replace(/\B(?=(\d{3})+$)/g, "\u202f");
    return sign + s.join(".");
  }
  // Colours are fixed: letter = yellow, number = blue, result = green, operation = white.
  function mathml(src) {
    var ast = typeof src === "string" ? parse(src) : src, doc = root.document;
    function e(tag, cls, kids) {
      var x = doc.createElementNS(NS, tag); if (cls) x.setAttribute("class", cls);
      if (typeof kids === "string") x.textContent = kids; else (kids || []).forEach(function (k) { x.appendChild(k); });
      return x;
    }
    function mo(v, lab) { var o = e("mo", "m-op", v === "-" ? "−" : v); return lab ? part(lab, o) : o; }
    function part(k, x) { var r = e("mrow", "part p-" + k, [x]); r.setAttribute("data-part", k); return r; }
    function un(n) { return n.t === "par" && n.a.t !== "list" ? n.a : n; }
    function row(kids) { return e("mrow", null, kids); }
    function go(n) {
      switch (n.t) {
        case "n": return e("mn", "m-num", big(n.raw));
        case "v": return e("mi", "m-var", n.v);
        case "box": return e("mi", "m-box", "□");
        case "text": return e("mtext", null, n.v);
        case "neg": return row([mo("-"), go(n.a)]);
        case "par": return row([mo("(")].concat(n.a.t === "list" ? commas(n.a.l) : [go(n.a)], [mo(")")]));
        case "lab": return part(n.k, go(n.a));
        case "pct": return row([go(n.a), mo("%")]);
        case "deg": return row([go(n.a), mo("°")]);
        case "fact": return row([go(n.a), mo("!")]);
        case "pow": return e("msup", null, [go(n.a), go(un(n.b))]);
        case "call": return n.f === "sqrt" ? e("msqrt", null, [go(n.a)]) : n.f === "abs" ? row([mo("|"), go(n.a), mo("|")]) : row([n.base ? e("msub", null, [e("mi", "m-fn", "log"), e("mn", "m-num", String(n.base))]) : e("mi", "m-fn", n.f), mo("("), go(n.a), mo(")")]);
        case "sum": return row([e("munderover", null, [mo("Σ"), go(n.from), go(n.to)]), go(n.a)]);
        case "bin":
          if (n.op === "/") return e("mfrac", null, [go(un(n.a)), go(un(n.b))]);
          return row(n.op === "" ? [go(n.a), go(n.b)] : [go(n.a), mo(n.op, n.lab), go(n.b)]);
        case "rel": var k = [go(n.parts[0])];
          n.ops.forEach(function (o, i) {
            var b = n.parts[i + 1], g = go(b), plain = b.t === "n" || (b.t === "neg" && b.a.t === "n");
            k.push(mo(o.v, o.lab)); k.push(plain && o.v === "=" && i === n.ops.length - 1 ? e("mrow", "m-res", [g]) : g);
          });
          return row(k);
      }
      throw new Error("Cannot draw " + n.t);
    }
    function commas(l) { var o = []; l.forEach(function (x, i) { if (i) o.push(mo(",")); o.push(go(x)); }); return o; }
    var m = e("math", "mq", [go(ast)]);
    m.setAttribute("displaystyle", "true"); /* big fractions, also inside a line */ m.setAttribute("aria-label", say(ast)); m.setAttribute("role", "math");
    return m;
  }

  /* ---------- 5. spoken maths ---------- */
  var SAY = { "+": "plus", "-": "minus", "×": "times", "·": "times", "÷": "divided by", "=": "equals", "<": "is less than", ">": "is greater than",
    "≤": "is less than or equal to", "≥": "is greater than or equal to", "≠": "is not equal to", "≈": "is about", "→": "becomes", "±": "plus or minus", "": "" };
  function say(src) {
    var ast = typeof src === "string" ? parse(src) : src;
    function un(n) { return n.t === "par" ? n.a : n; }
    function simple(n) { while (n.t === "par" || n.t === "lab") n = n.a; return n.t === "n" || n.t === "v" || n.t === "box" || n.t === "text" || (n.t === "bin" && n.op === ""); }
    function go(n) {
      switch (n.t) {
        case "n": return n.raw; case "v": return ({ "π": "pi", "θ": "theta", "μ": "mew", "σ": "sigma", "α": "alpha", "β": "beta", "Δ": "delta" })[n.v] || n.v; case "text": return n.v; case "box": return "what";
        case "neg": return "minus " + go(n.a); case "lab": return go(n.a);
        case "par": return n.a.t === "list" ? "the point " + n.a.l.map(go).join(", ") : "bracket " + go(n.a) + " close bracket";
        case "pct": return go(n.a) + " percent"; case "deg": return go(n.a) + " degrees"; case "fact": return go(n.a) + " factorial";
        case "pow": var b = un(n.b); return go(n.a) + (b.t === "n" && b.v === 2 ? " squared" : b.t === "n" && b.v === 3 ? " cubed" : " to the power of " + go(b));
        case "call": return (n.f === "sqrt" ? "the square root of " : n.f === "abs" ? "the absolute value of " : n.base ? "log base " + n.base + " of " : n.f + " of ") + go(n.a);
        case "sum": return "the sum from " + go(n.from) + " to " + go(n.to) + " of " + go(n.a);
        case "bin":
          if (n.op === "" && bare(n.a).t === "v" && /^[fgP]$/.test(bare(n.a).v) && n.b.t === "par") return go(n.a) + " of " + go(n.b.a);
          if (n.op === "/") return go(un(n.a)) + (simple(n.a) ? " over " : ", all over, ") + go(un(n.b));
          return go(n.a) + " " + (SAY[n.op] ? SAY[n.op] + " " : "") + go(n.b);
        case "rel": return n.parts.map(function (x, i) { return (i ? SAY[n.ops[i - 1].v] + " " : "") + go(x); }).join(" ");
      }
      return "";
    }
    return go(ast).replace(/\s+/g, " ").trim();
  }

  /* ---------- 6. reading what the learner typed ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function clean(s) {
    return String(s).trim().replace(/[€\s\u202f\u00a0]+/g, " ").trim().replace(/(\d) (?=\d{3}(\D|$))/g, "$1").replace(/(\d),(\d)/g, "$1.$2");
  }
  // number like 7, -2.5, 3/4, 1 1/2, 20% -> {v, n, d}; null when it is not one plain number
  function readNumber(s) {
    s = clean(s).replace(/[−–]/g, "-").replace(/^[a-z] ?= ?/i, "").replace(/ ?%$/, "").replace(/^\+/, "");
    var m;
    if ((m = /^(-?) ?(\d+) (\d+) ?\/ ?(\d+)$/.exec(s))) { if (+m[4] === 0) return null; var N = +m[2] * +m[4] + +m[3]; return { v: (m[1] ? -1 : 1) * N / +m[4], n: +m[3], d: +m[4], mixed: true }; }
    if ((m = /^(-?) ?(\d+) ?\/ ?(-?)(\d+)$/.exec(s))) { if (+m[4] === 0) return null; return { v: (!!m[1] !== !!m[3] ? -1 : 1) * +m[2] / +m[4], n: +m[2], d: +m[4] }; }
    if ((m = /^- ?(\d+\.?\d*|\.\d+)$|^(\d+\.?\d*|\.\d+)$/.exec(s))) { return { v: m[1] !== undefined ? -parseFloat(m[1]) : parseFloat(m[2]), d: 1 }; }
    return null;
  }
  function near(a, b, tol) { return Math.abs(a - b) <= (tol || 1e-9 * Math.max(1, Math.abs(b))); }
  function readIneq(s) {
    var FL = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
    try {
      var a = parse(clean(s)); if (a.t !== "rel" || a.ops.length !== 1 || !FL[a.ops[0].v]) return null;
      var l = a.parts[0], r = a.parts[1], o = a.ops[0].v;
      if (l.t !== "v" && r.t === "v") { var t = l; l = r; r = t; o = FL[o]; }
      return l.t === "v" ? { op: o, v: calc(r) } : null;
    } catch (e) { return null; }
  }

  /* Check an answer. Returns { ok, msg }. msg is kind and says what to look at. */
  function check(p, input) {
    var x, i, msg = "";
    function wrongFor(fn) { for (var j = 0; j < (p.wrong || []).length; j++) if (fn(p.wrong[j].v)) return p.wrong[j].m; return ""; }
    switch (p.type) {
      case "mc": case "point": case "order":
        if (p.type === "mc") return { ok: input === p.answer, msg: input === p.answer ? "" : wrongFor(function (v) { return v === input; }) };
        if (!input || input.length !== p.answer.length) return { ok: false, msg: "Not finished yet." };
        for (i = 0; i < p.answer.length; i++) if (input[i] !== p.answer[i]) return { ok: false, msg: wrongFor(function (v) { return v.join() === input.join(); }) };
        return { ok: true, msg: "" };
      case "pair":
        var u = String(input).split(";"), a = u.map(readNumber);
        if (u.length !== 2 || !a[0] || !a[1]) return { ok: false, blank: true, msg: "Fill both boxes with a number." };
        if (near(a[0].v, p.answer[0]) && near(a[1].v, p.answer[1])) return { ok: true, msg: "" };
        return { ok: false, msg: wrongFor(function (v) { return near(a[0].v, v[0]) && near(a[1].v, v[1]); }) };
      case "str":
        x = String(input).replace(/\s|^#|^0x|^0b/gi, "").toUpperCase().replace(/^0+(?=.)/, "");
        if (!x) return { ok: false, blank: true, msg: "Type your answer first." };
        return { ok: x === String(p.answer).toUpperCase().replace(/^0+(?=.)/, ""), msg: wrongFor(function (v) { return String(v).toUpperCase() === x; }) };
      case "ineq":
        x = readIneq(input);
        if (!x) return { ok: false, blank: true, msg: "Write it like this: x > 3" };
        var w = readIneq(p.answer);
        if (x.op === w.op && near(x.v, w.v)) return { ok: true, msg: "" };
        return { ok: false, msg: wrongFor(function (v) { var q = readIneq(v); return q && q.op === x.op && near(q.v, x.v); }) || (near(x.v, w.v) ? "The number is right. Look at the sign again." : "") };
      case "expr":
        var ast;
        try { ast = parse(clean(input)); if (ast.t === "rel") ast = ast.parts[ast.parts.length - 1]; calc(ast, { x: 1, y: 1, a: 1, b: 1, n: 1 }); }
        catch (e) { return { ok: false, blank: true, msg: e.message + "." }; }
        var ans = parse(p.answer);
        if (sameExpr(ast, ans)) {
          if (p.noBrackets && hasPar(ast)) return { ok: false, blank: true, msg: "Right value! Now write it without brackets." };
          if (size(ast) > size(ans) + 1) return { ok: false, blank: true, msg: "Right value! Now make it shorter." };
          return { ok: true, msg: "" };
        }
        return { ok: false, msg: wrongFor(function (v) { return sameExpr(ast, parse(v)); }) };
      default: // int, dec, frac
        x = readNumber(input);
        if (!x) return { ok: false, blank: true, msg: /\d/.test(input) ? "Write one number. For example: " + (p.type === "frac" ? "3/4" : "12") : "Type a number first." };
        var target = p.type === "frac" ? p.answer[0] / p.answer[1] : p.answer;
        if (near(x.v, target, p.tol)) {
          if (p.simplify && x.d > 1 && gcd(x.n, x.d) > 1) return { ok: false, blank: true, msg: "Right amount! Now make it simpler. Divide top and bottom." };
          return { ok: true, msg: "" };
        }
        msg = wrongFor(function (v) { return near(x.v, Array.isArray(v) ? v[0] / v[1] : v); });
        if (!msg && target !== 0 && near(x.v, -target)) msg = "So close! Check the sign: plus or minus?";
        return { ok: false, msg: msg };
    }
  }
  function showAnswer(p) {
    switch (p.type) {
      case "mc": return p.opts[p.answer];
      case "order": return p.answer.map(function (i) { return p.items[i]; }).join(",  ");
      case "point": return "$(" + p.answer.join(", ") + ")$";
      case "pair": return p.labels.map(function (l, i) { return l + " " + big(p.answer[i]); }).join(",  ");
      case "frac": return p.answer[1] === 1 ? "$" + p.answer[0] + "$" : "$" + p.answer.join("/") + "$";
      case "str": return String(p.answer);
      case "expr": case "ineq": return "$" + p.answer + "$";
      default: return big(p.answer);
    }
  }

  /* ---------- 7. random numbers and skills ---------- */
  function rng(seed) {
    var s = seed === undefined ? Math.floor(Math.random() * 4294967296) : seed >>> 0;
    function f() { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    var r = {
      f: f,
      int: function (a, b) { return a + Math.floor(f() * (b - a + 1)); },
      pick: function (l) { return l[Math.floor(f() * l.length)]; },
      yes: function () { return f() < 0.5; },
      shuffle: function (l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(f() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
    };
    return r;
  }
  var SK = MQ.skills = MQ.skills || {};
  MQ.skillOrder = MQ.skillOrder || [];
  /* MQ.skill(id, { name, level, gen(r, d) -> problem })
     problem: { q, f?, fig?, toy?, type, answer, opts?, items?, labels?, tol?, simplify?, h:[hint1,hint2], worked:[..], wrong:[{v,m}], est? } */
  MQ.skill = function (id, def) { def.id = id; SK[id] = def; MQ.skillOrder.push(id); };
  MQ.make = function (id, d, r) {
    d = Math.max(1, Math.min(5, Math.round(d || 1))); r = r || rng();
    var p = SK[id].gen(r, d);
    p.skill = id; p.difficulty = d; p.type = p.type || "int"; p.wrong = p.wrong || [];
    p.hints = [p.h[0], p.h[1], p.worked];
    p.check = function (x) { return check(p, x); };
    // A "typical mistake" can hit the right answer by luck (2 + 2 = 2 × 2). Then it is no mistake: drop it.
    p.wrong = p.wrong.filter(function (w) { return !check(p, p.type === "pair" ? w.v.join(";") : /^(mc|order|point)$/.test(p.type) ? w.v : Array.isArray(w.v) ? w.v.join("/") : String(w.v)).ok; });
    if (p.est && !(p.est[0] < p.est[1] && p.est[1] < p.est[2] && Math.abs(p.est[1] - p.answer) < Math.min(p.answer - p.est[0], p.est[2] - p.answer))) p.est = null;
    return p;
  };
  // Mix the options and keep track of the right one. list: [text, whyWrong?]; the first is right.
  MQ.mc = function (r, list) {
    var seen = {}; list = list.filter(function (o) { if (seen[o[0]]) return false; seen[o[0]] = 1; return true; });
    var o = r.shuffle(list.map(function (_, i) { return i; }));
    return { type: "mc", opts: o.map(function (i) { return list[i][0]; }), answer: o.indexOf(0),
      wrong: o.map(function (i, k) { return i && list[i][1] ? { v: k, m: list[i][1] } : null; }).filter(Boolean) };
  };

  MQ.parse = parse; MQ.calc = calc; MQ.mathml = mathml; MQ.say = say; MQ.big = big; MQ.gcd = gcd; MQ.sameExpr = sameExpr;
  MQ.check = check; MQ.showAnswer = showAnswer; MQ.rng = rng; MQ.readNumber = readNumber; MQ.letters = letters;
  if (typeof module !== "undefined") module.exports = MQ;
})(typeof window !== "undefined" ? window : globalThis);
