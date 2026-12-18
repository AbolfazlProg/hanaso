#!/usr/bin/env python3
"""
KANJI-ADAPTIVE-SRS e2e browser walk (§۸ items ۲۱ + ۱۲) — the three facets
in a REAL browser against the production build on the e2e database.

Walks /review/kanji with a learner who honestly completed both kanji
stations (the unlock script did the real station API path):
  1. the first rotation round serves all three facets per kanji (canonical
     order) — verify each facet's front renders correctly:
     - meaning-recognition: the big glyph, no answer text;
     - vocabulary-reading: ≥2 word rows, NO reading text on the front;
     - active-writing: the cue (kana + meaning + hint), the free-mode
       canvas, NO glyph text anywhere on the front;
  2. flip each card: the shared §۳ back renders (glyph → meaning +
     explanation → components/radical → words → strokes) + the facet's
     answer, and the BACK NEEDS NO SCROLL (scrollHeight ≤ clientHeight) at
     BOTH 390px mobile and 1440px desktop viewports;
  3. rate Good on each card; the session advances;
  4. the queue API's dueCount is PRIMARY kanji (2), never per-facet turns.
"""
import json
import re
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://localhost:3100"
COOKIE = sys.argv[1] if len(sys.argv) > 1 else None
if not COOKIE:
    print("usage: kanji-e2e-walk.py <hanaso_session-cookie>")
    sys.exit(1)

OUT = Path("/home/z/my-project/hanaso-repo/ops/checkpoints/KANJI-ADAPTIVE-SRS/evidence")
OUT.mkdir(parents=True, exist_ok=True)
REPORT = {"checks": [], "shots": [], "failures": []}
WS = re.compile(r"\s+")


def norm(s):
    return WS.sub(" ", (s or "").strip())


def check(label, ok, detail=""):
    REPORT["checks"].append({"label": label, "ok": bool(ok), "detail": detail[:200]})
    print(("PASS  " if ok else "FAIL  ") + label + (f"  ({detail[:120]})" if detail and not ok else ""))


def run_viewport(browser, name, vw, vh, max_cards):
    ctx = browser.new_context(viewport={"width": vw, "height": vh})
    ctx.add_cookies([{"name": "hanaso_session", "value": COOKIE.replace("hanaso_session=", ""), "url": BASE}])
    page = ctx.new_page()
    page.goto(f"{BASE}/review/kanji", wait_until="networkidle", timeout=60_000)
    time.sleep(1.2)

    facets_seen = []
    for i in range(max_cards):
        # the front
        front = page.locator("[data-review-card] [data-kanji-front]").first
        if front.count() == 0:
            break  # no more cards
        facet_marker = page.locator("[data-kanji-front='meaning'], [data-kanji-front='reading'], [data-kanji-front='writing']").first
        kind = facet_marker.get_attribute("data-kanji-front")
        facets_seen.append(kind)
        shot = f"{name}-{i:02d}-{kind}-front"
        page.screenshot(path=str(OUT / f"{shot}.png"))
        REPORT["shots"].append(shot)

        if kind == "meaning":
            text = norm(front.inner_text())
            check(f"[{name}] card {i}: the glyph front renders the kanji", "人" in text or "国" in text, text)
            check(f"[{name}] card {i}: no meaning/answer text on the glyph front",
                  ("انسان" not in text) and ("کشور" not in text), text)
        elif kind == "reading":
            text = norm(front.inner_text())
            rows = front.locator("[data-kanji-reading-word]").count()
            check(f"[{name}] card {i}: multiple words on the reading front", rows >= 2, f"rows={rows}")
            check(f"[{name}] card {i}: NO reading text on the reading front",
                  ("かんこくじん" not in text) and ("ちゅうごくじん" not in text) and ("にほんじん" not in text), text)
            check(f"[{name}] card {i}: no furigana markup on the front",
                  front.locator("ruby").count() == 0)
        elif kind == "writing":
            text = norm(front.inner_text())
            check(f"[{name}] card {i}: the cue renders (kana + meaning + hint)",
                  front.locator("[data-kanji-cue-reading]").count() == 1 and len(text) > 30, text)
            check(f"[{name}] card {i}: ZERO kanji glyph on the writing front",
                  "人" not in text and "国" not in text, text)
            canvas = page.locator("[data-kanji-write-canvas] svg").count()
            check(f"[{name}] card {i}: the writing canvas renders", canvas >= 1, f"svg={canvas}")

        # flip → the back
        page.locator("[data-reveal-button]").first.click()
        time.sleep(0.9)
        back = page.locator("[data-review-card] .back, [data-review-card] [data-kanji-shared-back]").first
        shared = page.locator("[data-kanji-shared-back]").first
        check(f"[{name}] card {i}: the shared §۳ back renders", shared.count() == 1)
        # the §۳ fixed-order content
        ok_sections = (
            page.locator("[data-kanji-back-glyph]").count() == 1
            and page.locator("[data-kanji-back-meaning]").count() == 1
            and page.locator("[data-kanji-back-explanation]").count() == 1
            and page.locator("[data-kanji-back-components]").count() == 1
            and page.locator("[data-kanji-back-words]").count() == 1
            and page.locator("[data-kanji-back-strokes]").count() == 1
        )
        check(f"[{name}] card {i}: the back carries all five §۳ sections", ok_sections)
        # THE NO-SCROLL LAW (§۳/§۸-۱۲): the card face never needs a scroll
        metrics = page.evaluate(
            """() => {
              const card = document.querySelector('[data-review-card]');
              if (!card) return null;
              const faces = [...card.querySelectorAll('div')].filter((d) =>
                getComputedStyle(d).overflowY === 'auto' || getComputedStyle(d).overflowY === 'scroll');
              const face = faces[faces.length - 1] || card;
              return { faceSh: face.scrollHeight, faceCh: face.clientHeight,
                       cardSh: card.scrollHeight, cardCh: card.clientHeight };
            }"""
        )
        if metrics:
            fits = metrics["faceSh"] <= metrics["faceCh"] + 2 and metrics["cardSh"] <= metrics["cardCh"] + 2
            check(
                f"[{name}] card {i}: the back needs NO scroll",
                fits,
                json.dumps(metrics),
            )
        shot = f"{name}-{i:02d}-{kind}-back"
        page.screenshot(path=str(OUT / f"{shot}.png"))
        REPORT["shots"].append(shot)

        # rate Good (button 3) and advance
        page.keyboard.press("3")
        time.sleep(1.4)

    ctx.close()
    return facets_seen


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # the queue API first: dueCount is PRIMARY kanji (2), not facet turns
        ctx = browser.new_context()
        ctx.add_cookies([{"name": "hanaso_session", "value": COOKIE.replace("hanaso_session=", ""), "url": BASE}])
        page = ctx.new_page()
        res = page.request.get(f"{BASE}/api/review/kanji/queue?limit=50")
        body = res.json()
        data = body.get("data", body)
        check("the queue API is green", res.ok, str(res.status))
        check("the queue counts PRIMARY kanji (2), never per-facet turns", data.get("dueCount") == 2,
              f"dueCount={data.get('dueCount')} entries={len(data.get('queue', []))}")
        facets = [e.get("facet") for e in data.get("queue", [])]
        check("the first rotation round serves all three facets per kanji",
              sorted(set(facets)) == sorted(set(["meaning-recognition", "vocabulary-reading", "active-writing"])),
              str(facets))
        ctx.close()

        # the browser walks: mobile 390 + desktop 1440 (the SAME session —
        # the rotation interleaves the two kanji: both meaning turns first,
        # then both readings, then both writings — the scheduler's real order)
        mob = run_viewport(browser, "mob-390", 390, 844, max_cards=3)
        desk = run_viewport(browser, "desk-1440", 1440, 900, max_cards=3)
        union = sorted(mob + desk)
        check(
            "the first rotation round serves every facet exactly TWICE (once per kanji)",
            union == sorted(["meaning", "meaning", "reading", "reading", "writing", "writing"]),
            str(union),
        )
        check("the mobile walk rendered cards", len(mob) > 0, str(mob))
        check("the desktop walk rendered cards", len(desk) > 0, str(desk))

        browser.close()

    REPORT["failures"] = [c for c in REPORT["checks"] if not c["ok"]]
    (OUT / "browser-walk.json").write_text(json.dumps(REPORT, ensure_ascii=False, indent=1))
    print()
    print(f"checks: {len(REPORT['checks'])} | failed: {len(REPORT['failures'])}")
    for f in REPORT["failures"]:
        print("  FAILED:", f["label"], f["detail"])
    sys.exit(1 if REPORT["failures"] else 0)


main()
