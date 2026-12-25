#!/usr/bin/env python3
"""Plays MathQuest in a real browser (Chromium through Playwright). Optional author tool.
Usage: python3 tools/smoke.py [--shots FOLDER] [--part NAME]
Without --part, all parts run at the same time (never more than three quarters of the processor cores)."""
import argparse, os, pathlib, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor

SIZES = {"desktop": {"width": 1200, "height": 900}, "phone": {"width": 390, "height": 800}}
PARTS = [f"{size}-{kind}" for size in SIZES for kind in ("cards0", "cards1", "cards2", "cards3", "skills0", "skills1", "skills2", "skills3", "screens")] + ["code", "toys", "flow"]
ap = argparse.ArgumentParser(); ap.add_argument("--shots"); ap.add_argument("--part", choices=PARTS); args = ap.parse_args()

def run_part(part):
    t = time.time(); cmd = [sys.executable, __file__, "--part", part] + (["--shots", args.shots] if args.shots else [])
    try: r = subprocess.run(cmd, capture_output=True, text=True, timeout=150)
    except subprocess.TimeoutExpired as e: return 1, f"[{part}] TIMEOUT\n{(e.stdout or b'').decode()}"
    return r.returncode, f"[{part}] {time.time() - t:.0f}s  {r.stdout.strip()}{r.stderr[-1500:]}"

if not args.part:
    bad = 0
    with ThreadPoolExecutor(max(1, min(len(PARTS), (os.cpu_count() or 2) * 3 // 4))) as ex:
        for code, out in ex.map(run_part, PARTS): print(out, flush=True); bad |= code
    print("FAILED" if bad else "OK: every card, skill and screen works on desktop and phone"); sys.exit(bad)

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = ROOT.joinpath("index.html").as_uri()
SHOTS = pathlib.Path(args.shots) if args.shots else None
if SHOTS: SHOTS.mkdir(parents=True, exist_ok=True)
problems = []

# Remember the last generated problem, so that the test can type the right answer.
SPY = "(()=>{const o=MQ.make;MQ.make=function(){return window.__p=o.apply(this,arguments)}})()"

def solve(page, wrong=False):
    """Answer the problem on the screen, then press Next."""
    p = page.evaluate("({type:__p.type,answer:__p.answer,dbl:__p.type==='frac'?__p.answer.join('/'):String(__p.answer)})")
    box = page.locator(".problem")
    if p["type"] == "mc":
        i = p["answer"]
        box.locator(".opt").nth((i + 1) % 3 if wrong else i).click()
    elif p["type"] == "order":
        for i in (reversed(p["answer"]) if wrong else p["answer"]):
            box.locator(".btn.big").nth(i).click()
        box.get_by_text("✓ Check").click()
    elif p["type"] == "point":
        x, y = p["answer"]
        svg = box.locator(".tapplane svg")
        r = svg.bounding_box(); k = r["width"] / 800
        svg.click(position={"x": (400 + ((x - 1 if x > 0 else x + 1) if wrong else x) * 230 / 6) * k, "y": (260 - y * 230 / 6) * k})
    else:
        inputs = box.locator(".answer input")
        vals = p["answer"] if p["type"] == "pair" else [p["dbl"]]
        for i, v in enumerate(vals):
            inputs.nth(i).fill({"ineq": "x > 777", "expr": "777x"}.get(p["type"], "777") if wrong else str(v))
        box.get_by_text("✓ Check").click()

def finish(page):
    page.locator(".pnav .btn.primary").click()

def overflow(page, where):
    w = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    if w > 2: problems.append(f"{where}: page is {w}px too wide")

with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path="/usr/bin/chromium")
    name, _, kind = args.part.partition("-")
    if args.part == "toys": # reach the goal of every toy, the way a learner would
        page = br.new_page(viewport=SIZES["desktop"]); page.set_default_timeout(4000)
        page.on("pageerror", lambda e: problems.append(f"toy: {e}")); page.goto(URL); page.evaluate(SPY)
        page.evaluate("localStorage.setItem('mathquest.v1', JSON.stringify({xp:1,all:true}))"); page.reload(); page.evaluate(SPY)
        def tap(name, n=1):
            for _ in range(n): page.locator(".toy").get_by_role("button", name=name, exact=True).first.click()
        def slide(i, v): page.locator(".toy input[type=range]").nth(i).fill(str(v))
        def dig(x, y):
            r = page.locator(".tapplane svg").bounding_box(); k = r["width"] / 800
            page.locator(".tapplane svg").click(position={"x": (400 + x * 230 / 6) * k, "y": (260 - y * 230 / 6) * k})
        def balance(c):
            if c["b"]:  # take the ones off by hand: the scale must tip, then balance again
                page.locator(".weight[aria-label^=Weight]").first.click(); assert "tips" in page.locator(".toy").inner_text()
                page.locator(".weight[aria-label^=Weight]").last.click(); assert "Balanced again" in page.locator(".toy").inner_text()
                tap("−1 on both sides", c["b"] - 1)
            tap("−x on both sides", c["c"])
            if c["a"] - c["c"] > 1: tap("÷ Share")
        def order(c):
            for _ in range(2):
                while page.locator(".opsign").count():
                    n = page.locator(".opsign").count()
                    for i in range(n):
                        page.locator(".opsign").nth(i).click()
                        if page.locator(".opsign").count() < n: break
                    else: raise AssertionError("no sign can be tapped")
                tap("Next one →")
        def terms(c):
            for t in c["list"]: page.locator(".toy .btn", has_text="x pile" if "x" in t else "number pile").click()
        def sprint(c):
            for _ in range(10):
                page.locator(".toy input").fill(str(page.evaluate("__p.answer"))); page.locator(".toy .primary").click()
        def jump(c):
            d, by = c["goal"] - c["start"], sorted(c.get("by", [1, 10]), reverse=True)
            for b in by:
                while abs(d) >= b: tap(f"Jump {b} " + ("right" if d > 0 else "left")); d -= b if d > 0 else -b
        def binary(c): [tap(f"Light worth {v}") for v in (128, 64, 32, 16, 8, 4, 2, 1) if c["goal"] & v]
        def blocks(c): tap("One more in hundreds"); tap("One more in tens", 2); tap("One more in ones", 14); tap("🔁 Trade 10 ones for 1 ten")
        def fracs(c):
            if c["mode"] == "sum": tap("✂️ Cut into the same pieces")
            else: tap("More bottom"); tap("More top")
        def machine(c): slide(0, 1); tap("⚙️ Put it in"); page.locator(".toy input[type=text]").fill("x"); tap("Check rule"); assert "Not yet" in page.locator(".toy").inner_text(); page.locator(".toy input[type=text]").fill(c["f"]); tap("Check rule")
        def plotter(c): slide(0, c["target"][0] if "target" in c else 1); slide(1, c["target"][1] if "target" in c else 1)
        DO = {"blocks": blocks, "jump": jump, "sprint": sprint, "area": lambda c: (slide(0, 4), slide(1, 6)), "share": lambda c: tap("🍬 Give one to each plate", 3), "fracs": fracs,
              "fracarea": lambda c: slide(1, 3), "shift": lambda c: tap("× 10", 2), "percent": lambda c: slide(0, 25), "recipe": lambda c: slide(0, c["goal"]), "powers": lambda c: slide(0, 20),
              "square": lambda c: slide(0, 9), "sieve": lambda c: [tap(str(n)) for n in (2, 3, 5, 7)], "binary": binary, "order": order, "box": lambda c: slide(0, (c["target"] - c["b"]) // c["a"]),
              "terms": terms, "balance": balance, "ineq": lambda c: (slide(0, c["v"]), page.locator(".toy .btn", has_text=c["op"]).click()), "treasure": lambda c: [dig(*t) for t in c["targets"]],
              "plotter": plotter, "color": lambda c: (slide(0, 255), slide(1, 128), slide(2, 0)), "zoom": lambda c: slide(0, 16),
              "machine": machine, "qtiles": lambda c: [(slide(0, a), slide(1, c["s"] - a)) for a in range(1, 7) if a * (c["s"] - a) == c["p"]][:1], "ball": lambda c: (slide(0, 5 * c["land"]), slide(1, c["land"])),
              "parab": lambda c: (slide(0, c["a"]), slide(1, c["h"]), slide(2, c["k"])), "disc": lambda c: (slide(0, 4), slide(1, 4)), "grow": lambda c: (slide(0, 20), slide(1, 8)), "logs": lambda c: slide(0, c["goal"]),
              "password": lambda c: (tap("a-z A-Z 0-9"), slide(0, 12)), "stairs": lambda c: (slide(0, c["goal"]), tap("🔁 Add a second staircase")), "angle": lambda c: slide(0, c["goal"]), "triangle": lambda c: (slide(0, 60), slide(1, 60)),
              "roll": lambda c: slide(1, 100), "pyth": lambda c: (slide(0, 4), slide(1, 3)), "shadow": lambda c: slide(1, 5), "cubes": lambda c: (slide(0, 4), slide(1, 3), slide(2, 2)), "trig": lambda c: slide(0, 30), "unit": lambda c: slide(0, c["goal"]),
              "waves": lambda c: slide(0, 4) if c.get("square") else (slide(0, 2), slide(1, 6)), "data": lambda c: [slide(i, v) for i, v in enumerate([5] * 5 if c.get("spread") else [3, 4, 5, 8, 20])], "liar": lambda c: slide(0, 95),
              "dice": lambda c: tap(("Toss" if c["mode"] == "coin" else "Roll") + " 1000 times"), "choices": lambda c: (slide(0, 20), slide(1, 10), slide(2, 10)), "chance": lambda c: (slide(0, 10), slide(1, 10)), "bayes": lambda c: slide(0, 20), "bell": lambda c: slide(0, 2), "birthday": lambda c: slide(0, 23)}
        for mid, i, toy, cfg in page.evaluate("MQ.missions.flatMap(m=>m.cards.map((c,i)=>[m.id,i,c.toy,c.cfg])).filter(x=>x[2])"):
            page.evaluate(f"location.hash='#/m/{mid}/{i}'"); page.wait_for_timeout(30)
            try:
                if page.locator(".toy + .good").inner_text(): problems.append(f"{mid}/{i + 1} {toy}: done before he plays")
                DO[toy](cfg or {})
                if "🎯" not in page.locator(".toy + .good").inner_text(): problems.append(f"{mid}/{i + 1} {toy}: goal not reached")
            except Exception as e: problems.append(f"{mid}/{i + 1} {toy}: {str(e)[:200]}")
    if args.part == "code": # every code card: right output, an error message, and an endless loop is stopped. 3 cards at a time
        pages = [br.new_page(viewport=SIZES["desktop"]) for _ in range(3)]
        for q in pages: q.on("pageerror", lambda e: problems.append(f"code: {e}")); q.goto(URL); q.evaluate("localStorage.setItem('mathquest.v1', JSON.stringify({xp:1,all:true}))"); q.reload()
        todo = pages[0].evaluate("""MQ.missions.flatMap(m=>m.cards.map((c,i)=>{ if (c.t!=='code') return 0; const o=[]; new Function('console', c.code)({log:(...a)=>o.push(a.join(' '))}); return [m.id,i,o.join('\\n'),/random/.test(c.code)] })).filter(Boolean)""")
        for k in range(0, len(todo), 3):
            batch = list(zip(pages, todo[k:k + 3])); out = lambda q: q.locator("pre.code").inner_text().strip()
            for q, (mid, i, want, rnd) in batch: q.evaluate(f"location.hash='#/m/{mid}/{i}'"); q.locator(".codebox").wait_for(); q.get_by_text("▶ Run").click()
            for q, (mid, i, want, rnd) in batch:
                try: q.wait_for_function("([w,r])=>{const t=document.querySelector('pre.code').textContent.trim();return r?Math.abs(parseFloat(t)-parseFloat(w))<0.05:t===w}", arg=[want, rnd], timeout=5000)
                except Exception: problems.append(f"{mid}/{i + 1} code: expected {want!r}, got {out(q)!r}")
            for q, _ in batch: q.locator(".codebox").fill("let a = ;"); q.get_by_text("▶ Run").click()
            for q, c in batch:
                try: q.wait_for_function("document.querySelector('pre.code').textContent.includes('SyntaxError')", timeout=5000)
                except Exception: problems.append(f"{c[0]}/{c[1] + 1} code: no error message: {out(q)!r}")
            for q, _ in batch: q.locator(".codebox").fill("while(true){}"); q.get_by_text("▶ Run").click()
            for q, c in batch:
                try: q.wait_for_function("document.querySelector('pre.code').textContent.includes('3 seconds')", timeout=8000)
                except Exception: problems.append(f"{c[0]}/{c[1] + 1} code: endless loop is not stopped: {out(q)!r}")
        print(len(todo), "code cards run")
    if kind:
        size = SIZES[name]
        ctx = br.new_context(viewport=size); page = ctx.new_page(); at = {"w": "start"}
        page.on("console", lambda m: problems.append(f"{at['w']}: console {m.type}: {m.text}") if m.type in ("error", "warning") else None)
        page.on("pageerror", lambda e: problems.append(f"{at['w']}: {e}"))
        page.on("request", lambda r: problems.append(f"{at['w']}: network request {r.url}") if r.url.startswith("http") else None)
        page.goto(URL); page.evaluate(SPY); page.evaluate("document.querySelectorAll('details').forEach(d=>d.open=true)")
        overflow(page, name + " map")
        if SHOTS: page.screenshot(path=SHOTS / f"{name}-map.png")
        page.evaluate("localStorage.setItem('mathquest.v1', JSON.stringify({xp:1,all:true}))"); page.reload(); page.evaluate(SPY)
        cards = page.evaluate("MQ.missions.flatMap(m=>m.cards.map((c,i)=>[m.id,i,c.t]))")
        half = [c for n, c in enumerate(cards) if kind == f"cards{n % 4}"]
        for mid, i, t in half:
            at["w"] = f"{name} {mid}/{i + 1} {t}"
            page.evaluate(f"location.hash='#/m/{mid}/{i}'"); page.wait_for_timeout(15)
            if page.locator(f".card.t-{t}").count() != 1: problems.append(at["w"] + ": card not shown"); continue
            if t == "worked":
                for _ in range(12):
                    if page.locator(".wstep .answer input").count():
                        page.get_by_text("Show me").click()
                    elif page.get_by_text("Next step ↓").count(): page.get_by_text("Next step ↓").click()
                    else: break
                else: problems.append(at["w"] + ": worked example does not end")
            if t == "decode":
                for b in page.locator(".chip").all(): b.click()
                page.locator(".decode .part").first.click()
            if t == "practice": page.get_by_text("▶ Start").click()
            overflow(page, at["w"])
            if SHOTS and (t in ("toy", "decode", "practice") or i % 4 == 1): page.locator(".card").screenshot(path=SHOTS / f"{name}-{mid}-{i + 1}-{t}.png")
        # every skill: one wrong answer, then the right one
        for s in page.evaluate("MQ.skillOrder")[int(kind[-1])::4] if kind.startswith("skills") else []:
            at["w"] = f"{name} skill {s}"; page.evaluate(f"location.hash='#/skill/{s}'"); page.wait_for_timeout(15)
            for n in range(5):
                if n == 0: 
                    solve(page, wrong=True)
                    if page.locator(".problem .info").count() == 0: problems.append(at["w"] + ": no feedback after a wrong answer")
                if n == 1:
                    for _ in range(3): page.locator(".pnav .btn").first.click()
                    if page.locator(".steps li").count() < 2: problems.append(at["w"] + ": hint 3 shows no solution")
                solve(page)
                if page.locator(".problem .good").count() == 0: problems.append(at["w"] + ": right answer not accepted"); break
                finish(page)
            if page.locator(".score").count() == 0: problems.append(at["w"] + ": set does not end")
            overflow(page, at["w"])
        for scr in ("symbols", "glossary", "decoder", "toys", "notebook", "help", "puzzle", "review", "placement") if kind == "screens" else ():
            at["w"] = f"{name} {scr}"; page.evaluate(f"location.hash='#/{scr}'"); page.wait_for_timeout(40); overflow(page, at["w"])
            if SHOTS: page.screenshot(path=SHOTS / f"{name}-{scr}.png")
        ctx.close()

    if args.part == "flow":
        # A new learner: placement, then level test 0 lost and won, then a mission check, then the review next day.
        ctx = br.new_context(viewport={"width": 1100, "height": 900}); page = ctx.new_page(); page.on("pageerror", lambda e: problems.append("flow: " + str(e)))
        page.clock.install(time="2027-03-01T12:00:00"); page.goto(URL + "#/placement"); page.evaluate(SPY); page.get_by_text("▶ Start").click()
        for n in range(6):
            solve(page, wrong=n >= 4); finish(page)
        for n in range(2):
            page.get_by_role("button", name="I don't know yet").click(); finish(page)
        assert "Start at level 1" in page.locator(".card").inner_text(), page.locator(".card").inner_text()
        page.evaluate("location.hash='#/m/n1-1'"); page.wait_for_timeout(50); assert page.locator(".hero").count() == 1, "level 1 should be locked"
        page.evaluate("location.hash='#/test/0'"); page.get_by_text("▶ Start").click()
        for n in range(3): solve(page, wrong=True); finish(page)
        assert "Not yet" in page.locator(".captured").inner_text(); page.get_by_text("Try again").click(); page.get_by_text("▶ Start").click()
        for n in range(10): solve(page, wrong=n in (2, 5)); finish(page)
        assert "Belt earned" in page.locator(".captured").inner_text()
        page.evaluate("location.hash='#/m/n1-1/99'"); page.get_by_text("▶ Start").click()
        for n in range(5): solve(page); finish(page)
        assert "Mission done" in page.locator(".captured").inner_text()
        st = page.evaluate("JSON.parse(localStorage.getItem('mathquest.v1'))"); assert st["tests"].get("0") and st["done"].get("n1-1") and st["sk"]["frac-name"]["stage"] == 1 and st["streak"]["count"] == 1, st
        assert len(st["mist"]) >= 7
        page.clock.fast_forward(25 * 3600 * 1000); page.goto(URL + "#/review"); page.reload(); page.evaluate(SPY); page.evaluate("location.hash='#/map'"); page.wait_for_timeout(50); page.evaluate("location.hash='#/review'"); page.wait_for_timeout(50)
        while page.locator(".problem").count(): solve(page); finish(page)
        st = page.evaluate("JSON.parse(localStorage.getItem('mathquest.v1'))"); assert st["sk"]["frac-name"]["stage"] == 2 and st["sk"]["frac-name"]["m"] == 1 and st["streak"]["count"] == 2, (st["sk"], st["streak"])
        page.clock.fast_forward(48 * 3600 * 1000); page.goto(URL + "#/puzzle"); page.reload(); page.locator(".answer input").fill("1"); 
        for _ in range(3): page.get_by_text("✓ Check").click()
        st = page.evaluate("JSON.parse(localStorage.getItem('mathquest.v1'))"); assert st["streak"]["count"] == 3 and st["streak"]["rest"] > 0, ("rest day", st["streak"])
        page.evaluate("location.hash='#/notebook'"); page.wait_for_timeout(50)
        if SHOTS: page.screenshot(path=SHOTS / "flow-notebook.png")
    br.close()

for p in dict.fromkeys(problems): print("  ✗", p)
print("FAILED" if problems else "ok")
sys.exit(1 if problems else 0)
