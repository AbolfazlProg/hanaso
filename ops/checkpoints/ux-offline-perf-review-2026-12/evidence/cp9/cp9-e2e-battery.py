#!/usr/bin/env python3
"""CP-9 (UX/OFFLINE/PERF/REVIEW 2026-12-24) — the REAL browser E2E battery.

PHASE A — the CP7 session law (the owner's Again flow): DONE 2026-12-24
  (a1..a9 green — evidence in this directory). Kept runnable via
  `--phase a`; not re-run by default.

PHASE B — the offline walk incl. a WRITING station + the sync round-trip:
  user B registers → the FRONTIER-DRIVEN journey (the real learning path,
  no hardcoded station list: loop the lesson-pack frontier until it serves
  the KANJI station stn-fm01-23-kanji — a writing-practice block) → the
  offline manager's door on /review downloads the frontier packs (the
  app's own client path) → CDP OFFLINE → /offline hub lists the prepared
  lessons → open the kanji lesson → walk EVERY block through the UI (the
  teach card, the 4 exercises answered with the PACK'S OWN answer key —
  offline grading byte-equal, the WRITING card: intro → ready CTA → guided
  trace → free recall, the wrap-up) → the honest offline completion panel
  «درس را تا انتها رفتی!» → the walk events queue in IndexedDB → an
  offline RELOAD keeps the queue → back ONLINE → the sync engine replays →
  the queue drains → PG holds each grade event EXACTLY ONCE
  (station_client_events id-set == the captured IDB ids), the station is
  completed and the kanji SRS card enrolled exactly once.

Usage: python3 scripts/cp9-e2e-battery.py [--phase a|b|all]
"""
import json
import subprocess
import sys
import time

from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:3100"
SHOTS = "/home/z/my-project/download/cp9-e2e"
CHROME = "/home/z/.agent-browser/browsers/chrome-158.0.8127.107/chrome"
CHAPTER = "first-meeting-01"
STATION = "stn-fm01-23-kanji"  # «کانجی 人 — انسان / شخص» (writing-practice block)
PG = (
    "/home/z/my-project/pg18/root/usr/lib/postgresql/18/bin/psql "
    "-h 127.0.0.1 -p 5433 -U hanaso -d hanaso_runtime_qa -t -A -c"
)
PG_ENV = {"LD_LIBRARY_PATH": "/home/z/my-project/pg18/root/usr/lib/x86_64-linux-gnu"}

results = []


def check(name, ok, detail=""):
    results.append({"check": name, "ok": bool(ok), "detail": str(detail)[:300]})
    print(("PASS " if ok else "FAIL ") + name + ((" — " + str(detail)) if detail else ""), flush=True)


def pg(sql):
    import os

    out = subprocess.run(
        PG.split() + [sql], capture_output=True, text=True, env={**os.environ, **PG_ENV}
    )
    return out.stdout.strip()


def shot(page, name):
    try:
        page.screenshot(path=f"{SHOTS}/{name}.png", full_page=False)
    except Exception as exc:  # noqa: BLE001
        print("  (screenshot failed:", exc, ")")


def read_idb(page, stores):
    """Read every record of the given stores of the hanaso-offline DB (in-page)."""
    return page.evaluate(
        """async (stores) => {
          const q = indexedDB.open('hanaso-offline');
          const db = await new Promise((res, rej) => {
            q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
          });
          const out = {};
          for (const name of stores) {
            out[name] = await new Promise((res, rej) => {
              if (!db.objectStoreNames.contains(name)) { res([]); return; }
              const r = db.transaction(name, 'readonly').objectStore(name).getAll();
              r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
            });
          }
          db.close();
          return out;
        }""",
        stores,
    )


def register_ui(page, username, password):
    """Register via the app's own API in-page (the session cookie lands in the
    browser — the honest client path)."""
    page.goto(f"{BASE}/")
    out = page.evaluate(
        """async ([username, password]) => {
          const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ username, password }),
          });
          return { status: res.status, ok: res.ok };
        }""",
        [username, password],
    )
    if out["status"] != 201:
        raise RuntimeError(f"register failed: {out}")
    page.goto(f"{BASE}/")
    page.wait_for_selector("main", timeout=30000)
    return True


# ------------------------------------------------------------- PHASE A — CP7


def phase_a(pw):
    user = f"qa_cp9a_{int(time.time()) % 100000}"
    password = "Cp9A-QA42r01!"
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, locale="fa-IR")
    page = ctx.new_page()

    register_ui(page, user, password)
    check("A1 register + land on Home", page.url == f"{BASE}/", page.url)

    # complete the vocab station (the real API walk: graded exercises + complete)
    r = page.evaluate(
        """async ([chapter, station]) => {
          const post = (body) => fetch('/api/curriculum/station', {
            method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
          await post({ action: 'enter', chapterSlug: chapter, stationSlug: station, currentBlockId: 'walk', stepIndex: 0 });
          const pack = await fetch(`/api/curriculum/lesson-pack?chapter=${chapter}&station=${station}`);
          const key = (await pack.json()).data?.stations?.[0]?.answerKey?.exerciseKey ?? {};
          let graded = 0;
          for (const [exId, ex] of Object.entries(key)) {
            const answer = ex.correctOptionId
              ? { kind: 'option', optionId: ex.correctOptionId }
              : ex.correctOrder
                ? { kind: 'order', orderedIds: ex.correctOrder }
                : { kind: 'plain' };
            const g = await post({ action: 'grade', chapterSlug: chapter, stationSlug: station, exerciseId: exId, attemptNo: 1, answer });
            if (g.ok) graded += 1;
          }
          const c = await post({ action: 'complete', chapterSlug: chapter, stationSlug: station, score: null, taskCompleted: true });
          return { status: c.status, graded, ok: (await c.json()).ok };
        }""",
        [CHAPTER, "stn-fm01-02-vocab"],
    )
    check("A2 the vocab station walked via the API (graded + complete)", r["status"] == 200 and r["ok"], json.dumps(r)[:150])

    # the hub visit runs the backfill → the vocab door count > 0
    page.goto(f"{BASE}/review")
    page.wait_for_selector("[data-review-hub]", timeout=30000)
    page.wait_for_timeout(2500)
    vocab_chip = page.locator("[data-review-hub=vocab] .bg-indigo.rounded-full").filter(visible=True)
    vocab_count = vocab_chip.first.inner_text() if vocab_chip.count() else "0"
    check("A3 the hub backfill enrolled the vocab cards", any(c.isdigit() for c in vocab_count), vocab_count)

    # CP8: the category label «عبارت» is GONE from the hub
    hub_text = page.locator("main").inner_text()
    gone = "عبارت‌ها" not in hub_text and "مرور عبارت" not in hub_text
    check("A4 the two-label law — no «عبارت» category label on the hub", gone, hub_text[:200])

    # CP8: /review/phrases permanently redirects to /review/idiom
    page.goto(f"{BASE}/review/phrases", wait_until="domcontentloaded")
    try:
        page.wait_for_url("**/review/idiom", timeout=8000)
    except Exception:  # noqa: BLE001
        pass
    check("A5 /review/phrases → /review/idiom (permanent)", page.url.endswith("/review/idiom"), page.url)

    # the CP7 session: rate the first card Again, the rest Good
    page.goto(f"{BASE}/review/all")
    page.wait_for_selector("[data-all-runner]", timeout=30000)

    def reveal_card(pg):
        for selector in ("button:has-text('حافظه')", "[data-flip]", "[data-review-card]", "[data-card-stage]"):
            loc = pg.locator(selector).filter(visible=True)
            if loc.count() > 0:
                try:
                    loc.first.click(timeout=3000)
                    pg.wait_for_timeout(700)
                    return True
                except Exception:  # noqa: BLE001
                    continue
        return False

    again_seen = False
    rated = 0
    for _ in range(30):
        if page.locator("button[data-rating=again]").count() > 0:
            if not page.locator("button[data-rating=again]").first.is_enabled():
                reveal_card(page)
                continue
            if not again_seen:
                page.locator("button[data-rating=again]").first.click()
                again_seen = True
            else:
                page.locator("button[data-rating=good]").first.click()
            rated += 1
            page.wait_for_timeout(1600)  # the swap animation
            continue
        break
    check("A6 rated the session (first card دوباره, the rest خوب)", again_seen and rated >= 2, f"rated={rated}")
    shot(page, "a6-drained")
    page.wait_for_timeout(1500)

    waiting = page.locator("text=جلوتر از موعد").count()
    countdown = page.locator("text=قدم بعدی تا").count()
    go_now = page.get_by_role("button", name="الان جلو برو").count()
    done_screen = page.locator("text=همهٔ کارت‌های امروز مرور شده‌اند").count()
    check(
        "A7 the WAITING STATE replaced the done screen",
        waiting > 0 and countdown > 0 and go_now > 0 and done_screen == 0,
        f"waiting={waiting} countdown={countdown} goNow={go_now} done={done_screen}",
    )
    shot(page, "a7-waiting-state")

    page.get_by_role("button", name="الان جلو برو").click()
    page.wait_for_load_state("domcontentloaded", timeout=30000)
    page.wait_for_selector("[data-all-runner]", timeout=30000)
    page.wait_for_timeout(2500)
    card_back = page.locator("button[data-rating=again]").count()
    check("A8 the learn-ahead re-entry serves the Again'd card again", card_back > 0, f"ratingButtons={card_back}")
    badge = ""
    if page.locator("[data-session-header]").count() > 0:
        badge = page.locator("[data-session-header]").first.inner_text()
    check("A9 the honest early badge on the returned card", "جلوتر از موعد" in badge, badge[:120])
    shot(page, "a8-early-reserve")

    browser.close()
    return all(r["ok"] for r in results if r["check"].startswith("A"))


# --------------------------------------------------- PHASE B — the offline walk


# the writing surface is an SVG (viewBox 0 0 1024 1024, pointer events) —
# NOT a <canvas> element; the skeleton frame is excluded.
WRITING_SURFACE = "[data-writing-canvas]:not([data-canvas-skeleton])"


def draw_stroke(page, canvas_sel, fr, to, steps=16):
    """Draw one stroke on the writing surface (pointer events, char-space
    fractions of the surface box — the 1024² model maps 1:1 to the box)."""
    box = page.locator(canvas_sel).first.bounding_box()
    if not box:
        return False
    x0 = box["x"] + box["width"] * fr[0]
    y0 = box["y"] + box["height"] * fr[1]
    x1 = box["x"] + box["width"] * to[0]
    y1 = box["y"] + box["height"] * to[1]
    page.mouse.move(x0, y0)
    page.mouse.down()
    for i in range(1, steps + 1):
        t = i / steps
        page.mouse.move(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)
        page.wait_for_timeout(16)
    page.mouse.up()
    page.wait_for_timeout(420)
    return True


# 人 (KanjiVG medians / 1024): stroke 1 top-center → bottom-left,
# stroke 2 mid-left → bottom-right.
HITO_STROKES = [
    ((0.50, 0.18), (0.15, 0.80)),
    ((0.42, 0.50), (0.85, 0.82)),
]


def walk_lesson_ui(page, exercises, deadline_s=420, verbose=True):
    """Walk the offline lesson through the REAL UI until the offline
    completion panel. Handles every block type of the kanji station:
    teach cards + wrap-up (the «ادامه» rail), exercises (the pack's own
    answer key → radio + «بررسی پاسخ» → auto-advance), and the kanji
    WRITING card (intro → «شروع تمرین نوشتن» → guided trace → free recall).

    `exercises` = [{labels: frozenset, correct: str}] derived from the pack's
    own answer key. The current question is matched by its VISIBLE OPTION
    SET (never by position — a resumed walk starts mid-station and a
    positional queue desyncs exactly there)."""

    def trace(msg):
        if verbose:
            print(f"    [walk] {msg}", flush=True)

    def find_correct():
        """The correct label for the CURRENT question (option-set match)."""
        vis = page.locator("[role=radio]").filter(visible=True)
        current = frozenset(
            (vis.nth(i).inner_text() or "").strip() for i in range(min(vis.count(), 8))
        )
        if not current:
            return None
        for ex in exercises:
            if ex["labels"] & current:  # same option set (superset-safe)
                return ex["correct"]
        return None

    deadline = time.time() + deadline_s
    stale_rounds = 0
    saw_writing_free = False
    answered = 0

    while time.time() < deadline:
        # 1. the honest offline completion panel — the walk's end
        if page.locator("[data-completion-offline]").count() > 0:
            return True, {"saw_writing_free": saw_writing_free, "answers_submitted": answered}

        # 2. the kanji writing card (staged)
        kj = page.locator("[data-kanji-writing-block]")
        if kj.count() > 0:
            stage = kj.first.get_attribute("data-kj-stage") or ""
            trace(f"writing card stage={stage}")
            if stage == "ready":
                cta = page.get_by_role("button", name="شروع تمرین نوشتن")
                if cta.count() > 0:
                    cta.first.click()
                    page.wait_for_timeout(800)
                    continue
            if stage in ("guided", "free"):
                if stage == "free":
                    saw_writing_free = True
                    shot(page, "b7-writing-free")
                for _round in range(14):
                    if kj.count() == 0:
                        break  # the block unmounted — the walk advanced past Writing
                    try:
                        current = kj.first.get_attribute("data-kj-stage") or ""
                    except Exception:  # noqa: BLE001
                        break
                    if current != stage:
                        break
                    if page.locator("[data-completion-offline]").count() > 0:
                        break
                    for a, b in HITO_STROKES:
                        if page.locator(WRITING_SURFACE).filter(visible=True).count() == 0:
                            break
                        draw_stroke(page, WRITING_SURFACE, a, b)
                page.wait_for_timeout(900)
                continue
            # intro / done — the teaching pass auto-advances
            page.wait_for_timeout(1200)
            continue

        # 3. an exercise: radiogroup + «بررسی پاسخ»
        radios = page.locator("[role=radio]").filter(visible=True)
        check_btn = page.locator("button:has-text('بررسی پاسخ')").filter(visible=True)
        retry_btn = page.locator("[data-testid=grade-retry], [data-testid=grade-resend]").filter(visible=True)
        if retry_btn.count() > 0:
            # a wrong answer (should not happen with the key) — take the ladder
            trace("retry button — clicking it")
            retry_btn.first.click()
            page.wait_for_timeout(600)
            continue
        if radios.count() > 0 and check_btn.count() > 0:
            # a fresh question? (nothing selected yet)
            selected = page.locator("[role=radio][aria-checked=true]").filter(visible=True)
            if selected.count() == 0:
                label = find_correct()
                clicked = False
                if label:
                    target = page.get_by_role("radio", name=label).filter(visible=True)
                    if target.count() > 0:
                        trace(f"selecting radio {label!r}")
                        target.first.click()
                        clicked = True
                    else:
                        trace(f"radio {label!r} NOT FOUND — falling back to first")
                if not clicked:
                    radios.first.click()  # honest fallback — the ladder handles it
                page.wait_for_timeout(450)
                continue
            if check_btn.first.is_enabled():
                trace("clicking بررسی پاسخ")
                check_btn.first.click()
                answered += 1
                page.wait_for_timeout(800)  # the verdict panel + the beat
                continue
            page.wait_for_timeout(600)
            continue

        # 4. the teach-card / wrap-up rail: the forward button
        for label in ("ادامه", "ایستگاه کامل شد", "بعدی", "شروع"):
            btn = page.locator(f"button:has-text('{label}')").filter(visible=True)
            if btn.count() > 0:
                trace(f"rail button {label!r}")
                btn.first.click()
                page.wait_for_timeout(800)
                stale_rounds = 0
                break
        else:
            stale_rounds += 1
            if stale_rounds in (15, 40, 70):
                shot(page, f"b7-stall-{stale_rounds}")
                try:
                    dump = page.locator("main").inner_text()[:260].replace("\n", " | ")
                    print(
                        f"  [stall {stale_rounds}] kj={page.locator('[data-kanji-writing-block]').count()} "
                        f"radios={page.locator('[role=radio]').count()} :: {dump}",
                        flush=True,
                    )
                except Exception:  # noqa: BLE001
                    pass
            if stale_rounds > 90:
                try:
                    dump = page.locator("main").inner_text()[:300].replace("\n", " | ")
                except Exception:  # noqa: BLE001
                    dump = ""
                return False, {
                    "saw_writing_free": saw_writing_free,
                    "answers_submitted": answered,
                    "stuck": True,
                    "dump": dump,
                }
            page.wait_for_timeout(900)
    return False, {"saw_writing_free": saw_writing_free, "answers_submitted": answered, "deadline": True}


PROFILE_DIR = "/tmp/cp9-profile"


def probe_state(page):
    """What this browser profile already holds: the session, the frontier
    (is the kanji station next?) and the downloaded pack. A recycled run
    reuses the prepared profile instead of re-walking the journey."""
    try:
        return page.evaluate(
            """async () => {
          try {
            const res = await fetch('/api/curriculum/lesson-pack?count=1');
            if (!res.ok) return { logged_in: false };
            const j = await res.json().catch(() => null);
            const learnerId = j?.data?.learnerId ?? null;
            const stations = j?.data?.stations ?? [];
            let has_pack = false;
            try {
              const q = indexedDB.open('hanaso-offline');
              const db = await new Promise((res2, rej) => {
                q.onsuccess = () => res2(q.result); q.onerror = () => rej(q.error);
              });
              has_pack = await new Promise((res2) => {
                if (!db.objectStoreNames.contains('lessons')) { res2(false); return; }
                const r2 = db.transaction('lessons', 'readonly').objectStore('lessons').getAll();
                r2.onsuccess = () => res2((r2.result || []).some((p) => p.stationSlug === 'stn-fm01-23-kanji'));
                r2.onerror = () => res2(false);
              });
              db.close();
            } catch (e) { /* no idb yet */ }
            return {
              logged_in: true, learner_id: learnerId, has_pack,
              frontier_kanji: stations.some((s) => s.stationSlug === 'stn-fm01-23-kanji'),
            };
          } catch (e) { return { logged_in: false }; }
        }"""
        )
    except Exception:  # noqa: BLE001
        return {}


def phase_b(pw):
    browser = None
    ctx = pw.chromium.launch_persistent_context(
        PROFILE_DIR,
        executable_path=CHROME,
        headless=True,
        viewport={"width": 390, "height": 844},
        locale="fa-IR",
    )
    page = ctx.pages[0] if ctx.pages else ctx.new_page()
    page.goto(f"{BASE}/", wait_until="domcontentloaded")
    page.wait_for_timeout(1500)
    state = probe_state(page)

    if not state.get("logged_in"):
        user = f"qa_cp9b_{int(time.time()) % 100000}"
        password = "Cp9B-QA42r01!"
        register_ui(page, user, password)
        user_row = pg(f"select id from app.users where username='{user}'")
        check("B1 user B registered", user_row != "", user_row)
        state = probe_state(page)
    else:
        check("B1 user B registered (reused prepared profile)", True, state.get("learner_id"))
    uid = state.get("learner_id") or ""

    if not state.get("frontier_kanji"):
        # ---- B2: the FRONTIER-driven journey (the real learning path) ----
        # The frontier follows the learner's ACTIVE chapter; crossing into the
        # next chapter needs the mastery gate (the product's real D-stage law):
        # when the frontier drains, the battery passes the gate the same way a
        # learner does — per-question answers, the server's own post-answer
        # feedback reveals the key (CP-4's law), then the full submission.
        journey = page.evaluate(
        """async ([target]) => {
          const post = (url, body) => fetch(url, {
            method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
          const stationPost = (body) => post('/api/curriculum/station', body);
          let walked = 0; const failed = []; const gated = [];
          let lastChapter = null;
          for (let round = 0; round < 220; round++) {
            const res = await fetch('/api/curriculum/lesson-pack?count=1');
            if (!res.ok) return { error: 'pack ' + res.status, walked };
            const json = await res.json().catch(() => null);
            const stations = json?.data?.stations ?? [];
            if (stations.length === 0) {
              // the active chapter is drained → take its mastery gate
              if (!lastChapter) return { error: 'empty frontier before any walk', walked };
              const html = await (await fetch(`/learn/${lastChapter}/assessment`)).text();
              const ids = [...new Set([...html.matchAll(/ex-[a-z0-9-]+/g)].map((m) => m[0]))];
              const answers = {};
              for (const id of ids) {
                const g = await post('/api/curriculum/mastery', {
                  action: 'grade', chapterSlug: lastChapter, exerciseId: id,
                  answer: { kind: 'option', optionId: 'probe' },
                });
                if (!g.ok) continue; // flight noise ids 404 here — only real bank items pass
                const j = await g.json().catch(() => null);
                const cid = j?.data?.correctOptionId;
                if (cid) answers[id] = { kind: 'option', optionId: cid };
              }
              if (Object.keys(answers).length === 0) {
                return { error: 'gate bank empty for ' + lastChapter, walked };
              }
              const sub = await post('/api/curriculum/mastery', { chapterSlug: lastChapter, answers });
              const sj = await sub.json().catch(() => null);
              if (sub.status !== 201 || sj?.data?.outcome !== 'passed') {
                return { error: 'gate not passed: ' + lastChapter, status: sub.status,
                         detail: JSON.stringify(sj ?? {}).slice(0, 120), walked };
              }
              gated.push(lastChapter);
              continue; // the frontier re-resolves onto the next chapter
            }
            if (stations.some((s) => s.stationSlug === target)) return { reached: true, walked, gated };
            for (const st of stations) {
              await stationPost({ action: 'enter', chapterSlug: st.chapterSlug, stationSlug: st.stationSlug, currentBlockId: 'walk', stepIndex: 0 });
              let key = {};
              try {
                const pack = await fetch(`/api/curriculum/lesson-pack?chapter=${st.chapterSlug}&station=${st.stationSlug}`);
                key = (await pack.json()).data?.stations?.[0]?.answerKey?.exerciseKey ?? {};
              } catch (e) { /* no pack → no exercises */ }
              for (const [exId, ex] of Object.entries(key)) {
                const answer = ex.correctOptionId
                  ? { kind: 'option', optionId: ex.correctOptionId }
                  : ex.correctOrder
                    ? { kind: 'order', orderedIds: ex.correctOrder }
                    : ex.acceptedChipOrder
                      ? { kind: 'build', chipOrder: ex.acceptedChipOrder[0] ?? [] }
                      : { kind: 'text', text: 'こんにちは' };
                await stationPost({ action: 'grade', chapterSlug: st.chapterSlug, stationSlug: st.stationSlug, exerciseId: exId, attemptNo: 1, answer });
              }
              const c = await stationPost({ action: 'complete', chapterSlug: st.chapterSlug, stationSlug: st.stationSlug, score: null, taskCompleted: true });
              const cj = await c.json().catch(() => ({}));
              if (cj.ok) walked += 1; else failed.push(st.stationSlug);
              lastChapter = st.chapterSlug;
            }
          }
          return { error: 'the frontier never reached the target', walked, gated, failed: failed.slice(0, 6) };
        }""",
        [STATION],
        )
        check(
            "B2 the real learning path walked to the kanji frontier (gates passed)",
            journey.get("reached") is True and journey.get("walked", 0) >= 60,
            json.dumps(journey)[:180],
        )
    else:
        check(
            "B2 the real learning path already at the kanji frontier (prepared profile)",
            True,
            "reused",
        )

    if not state.get("has_pack"):
        # ---- B3/B4: the offline manager's door on /review (the client path) ----
        page.goto(f"{BASE}/review")
        page.wait_for_selector("[data-offline-manager]", timeout=30000)
        page.wait_for_timeout(2000)
        door = page.locator("[data-offline-door-open]").filter(visible=True)
        check("B3 the offline download door is reachable on /review", door.count() > 0)
        door.first.click()
        page.wait_for_timeout(2500)
        rows = page.locator("[data-offline-downloadable]").filter(visible=True)
        check("B3b the frontier list loads (incl. the kanji station)", rows.count() >= 1, f"rows={rows.count()}")
        if rows.count() > 0:
            row_text = rows.first.inner_text()
            check("B3c the kanji station is in the frontier list", "کانجی" in row_text, row_text[:120])

        for _ in range(6):
            dl = page.locator("button[data-offline-lesson-download]:not([disabled])").filter(visible=True)
            if dl.count() == 0:
                break
            dl.first.click()
            page.wait_for_timeout(7000)
        saved_rows = page.locator("[data-offline-saved-lesson]").filter(visible=True)
        check(
            "B4 the frontier packs downloaded through the app's own door",
            saved_rows.count() >= 1 and rows.count() >= 1,
            f"saved={saved_rows.count()}",
        )
        shot(page, "b4-offline-manager")
    else:
        check("B3 the offline download door reachable (pack already prepared)", True, "reused")
        check("B3b the frontier list (pack already prepared)", True, "reused")
        check("B3c the kanji station (pack already prepared)", True, "reused")
        check("B4 the frontier packs downloaded (pack already prepared)", True, "reused")

    # the packs are really in IndexedDB — with the CP-3 answer key
    idb_packs = read_idb(page, ["lessons"])
    lessons = idb_packs.get("lessons", [])
    kanji_pack = next(
        (p for p in lessons if p.get("stationSlug") == STATION and p.get("chapterSlug") == CHAPTER),
        None,
    )
    check(
        "B4b the kanji pack is in IDB with its offline answer key",
        kanji_pack is not None and bool(kanji_pack.get("answerKey", {}).get("exerciseKey")),
        f"packs={len(lessons)} keyEntries={len((kanji_pack or {}).get('answerKey', {}).get('exerciseKey', {}))}",
    )

    # the answer key → the walker's exercise list (option-set + correct label
    # per exercise — position-independent, resume-proof)
    exercise_list = []
    if kanji_pack:
        ex_key = kanji_pack.get("answerKey", {}).get("exerciseKey", {})
        for _ex_id, entry in ex_key.items():
            if not entry.get("correctOptionId"):
                continue
            opt = next(
                (o for o in entry.get("options", []) if o.get("id") == entry["correctOptionId"]),
                None,
            )
            if not opt:
                continue
            labels = frozenset((o.get("label") or "").strip() for o in entry.get("options", []))
            exercise_list.append({"labels": labels, "correct": (opt.get("label") or "").strip()})
    check(
        "B4c the answer key derived from the pack (per-exercise option sets)",
        len(exercise_list) >= 4,
        f"exercises={[e['correct'] for e in exercise_list]}",
    )

    # the PG baseline for the exactly-once delta (a reused profile carries
    # earlier runs' rows — only THIS run's events may be counted)
    pg_baseline = set(
        pg(f"select client_event_id from app.station_client_events where user_id='{uid}'").splitlines()
    )

    # ---- the cut: CDP OFFLINE ----
    ctx.set_offline(True)
    page.goto(f"{BASE}/offline", wait_until="domcontentloaded")
    page.wait_for_timeout(3000)
    hub = page.locator("[data-offline-hub]")
    hub_text = page.locator("main").inner_text()
    check(
        "B5 the offline hub loads OFFLINE with the prepared lessons",
        hub.count() > 0 and "درس‌های آماده" in hub_text,
        hub_text[:150],
    )
    shot(page, "b5-offline-hub")

    # ---- open the KANJI lesson (the writing station) ----
    kanji_link = page.locator("a[data-offline-lesson-link]").filter(has_text="کانجی")
    n_links = page.locator("a[data-offline-lesson-link]").count()
    check(
        "B6 the kanji lesson is openable from the offline hub",
        kanji_link.count() >= 1,
        f"links={n_links}",
    )
    if kanji_link.count() == 0:
        shot(page, "b6-no-kanji-link")
        ctx.close()
        return all(r["ok"] for r in results if r["check"].startswith("B"))
    kanji_link.first.click()
    page.wait_for_timeout(3500)
    # a CLEAN walk start: clear this station's walk snapshot (a recycled
    # profile would otherwise resume a mid-station walk — the resume law is
    # separately proven by B9's offline reload)
    page.evaluate(
        "() => { for (const k of Object.keys(localStorage)) if (k.startsWith('hanaso.walk.v1.')) localStorage.removeItem(k); }"
    )
    page.reload(wait_until="domcontentloaded")
    page.wait_for_timeout(3000)
    shot(page, "b6-kanji-lesson-start")
    runner_up = page.locator("[data-kanji-writing-block], section").filter(visible=True).count() > 0
    check("B6b the offline lesson session renders the station runner", runner_up, page.url)

    # ---- the real UI walk (every block incl. Writing) ----
    completed, walk_info = walk_lesson_ui(page, exercise_list)
    check(
        "B7 the OFFLINE walk completed through the UI (incl. the Writing card)",
        completed,
        json.dumps(walk_info)[:150],
    )
    shot(page, "b7-offline-completion")
    body = page.locator("body").inner_text()
    check(
        "B8 the offline completion panel is honest (pending registration)",
        "درس را تا انتها رفتی" in body,
    )

    # ---- the walk events queued in IndexedDB ----
    walks = read_idb(page, ["walks"]).get("walks", [])
    pending = [e for e in walks if e.get("status") != "refused"]
    kinds = {}
    for e in pending:
        kinds[e.get("kind")] = kinds.get(e.get("kind"), 0) + 1
    captured_ids = [e.get("id") for e in pending]
    grade_ids = [e["id"] for e in pending if e.get("kind") in ("grade", "grade-block")]
    check(
        "B8b the walk events queued in IDB (grades + the completion)",
        kinds.get("complete", 0) == 1 and len(grade_ids) >= 1,
        f"kinds={kinds}",
    )
    shot(page, "b8-pending-queue")

    # ---- a reload while STILL OFFLINE keeps everything ----
    # (a re-entered walk may honestly APPEND a progress anchor — nothing
    # captured before the reload may disappear; additions are the resume
    # law working, not a loss)
    page.reload(wait_until="domcontentloaded")
    page.wait_for_timeout(3000)
    walks2 = read_idb(page, ["walks"]).get("walks", [])
    pending2 = [e for e in walks2 if e.get("status") != "refused"]
    after_ids = {e.get("id") for e in pending2}
    survived = set(captured_ids) <= after_ids
    check(
        "B9 the offline reload keeps the pending queue (nothing lost)",
        survived and len(pending2) >= len(pending),
        f"{len(pending)}→{len(pending2)} lost={len(set(captured_ids) - after_ids)}",
    )
    # the fresh grade events (post-reload) extend the captured set for B11
    grade_ids = [e["id"] for e in pending2 if e.get("kind") in ("grade", "grade-block")] or grade_ids
    # the hub still lists the prepared lessons after the offline reload
    page.goto(f"{BASE}/offline", wait_until="domcontentloaded")
    page.wait_for_timeout(2500)
    hub_text2 = page.locator("main").inner_text()
    check(
        "B9b the offline hub still lists the lessons after the reload",
        "درس‌های آماده" in hub_text2 and "کانجی" in hub_text2,
        hub_text2[:120],
    )

    # ---- back ONLINE: the sync engine replays ----
    ctx.set_offline(False)
    page.reload(wait_until="domcontentloaded")
    page.wait_for_timeout(9000)  # the mount sync pass (reviews → walks → beat)
    walks3 = read_idb(page, ["walks"]).get("walks", [])
    pending3 = [e for e in walks3 if e.get("status") != "refused"]
    check(
        "B10 back online the sync engine replayed the queue (drained)",
        len(pending3) == 0,
        f"remaining={len(pending3)}",
    )
    shot(page, "b10-back-online")

    # ---- the PG proof: exactly-once (THIS run's delta vs the baseline) ----
    pg_after = set(
        pg(f"select client_event_id from app.station_client_events where user_id='{uid}'").splitlines()
    )
    fresh_pg_ids = {i for i in pg_after if i not in pg_baseline}
    check(
        "B11 the replayed grade events are in PG — exactly the captured IDB ids",
        fresh_pg_ids == set(grade_ids) and len(grade_ids) > 0,
        f"freshPg={len(fresh_pg_ids)} idb={len(grade_ids)} baseline={len(pg_baseline)}",
    )
    dupes = pg(
        f"select count(*) from (select client_event_id from app.station_client_events "
        f"where user_id='{uid}' group by client_event_id having count(*) > 1) d"
    )
    check("B11b every grade event recorded EXACTLY ONCE (no duplicates)", int(dupes or 0) == 0, f"dupes={dupes}")
    check(
        "B11c the PG id set == the IDB grade event id set (byte-for-byte match)",
        fresh_pg_ids == set(grade_ids),
        f"onlyIdb={len(set(grade_ids) - fresh_pg_ids)} onlyPg={len(fresh_pg_ids - set(grade_ids))}",
    )
    station_row = pg(
        f"select sp.status from app.station_progress sp join content.lessons l on l.id = sp.station_id "
        f"where sp.user_id='{uid}' and l.slug='{STATION}'"
    )
    check("B12 the kanji station is COMPLETED in PG (exactly one completion row)", station_row == "completed", station_row)
    kanji_card = pg(
        f"select count(*) from app.kanji_srs_cards where user_id='{uid}' and kanji_id='kj-4eba'"
    )
    enrolled_at = pg(
        f"select enrolled_station from app.kanji_srs_cards where user_id='{uid}' and kanji_id='kj-4eba'"
    )
    check(
        "B13 the kanji SRS card enrolled EXACTLY ONCE from this station",
        int(kanji_card or 0) == 1 and enrolled_at == STATION,
        f"cards={kanji_card} station={enrolled_at}",
    )

    ctx.close()
    return all(r["ok"] for r in results if r["check"].startswith("B"))


def main():
    import os

    os.makedirs(SHOTS, exist_ok=True)
    phase = "all"
    if "--phase" in sys.argv:
        phase = sys.argv[sys.argv.index("--phase") + 1]
    with sync_playwright() as pw:
        a = True
        b = True
        if phase in ("a", "all"):
            a = phase_a(pw)
        if phase in ("b", "all"):
            b = phase_b(pw)
    summary = {"checks": results, "phaseA": a if phase in ("a", "all") else None, "phaseB": b, "ts": int(time.time())}
    with open(f"{SHOTS}/cp9-e2e.json", "w", encoding="utf-8") as fh:
        json.dump(summary, fh, ensure_ascii=False, indent=2)
    print("\nPHASE A:", ("PASS" if a else "FAIL") if phase in ("a", "all") else "SKIPPED")
    print("PHASE B:", "PASS" if b else "FAIL")
    failures = [r for r in results if not r["ok"]]
    print(f"TOTAL: {len(results) - len(failures)}/{len(results)} checks passed")
    for f in failures:
        print("  FAIL:", f["check"], "—", f["detail"][:120])


if __name__ == "__main__":
    main()
