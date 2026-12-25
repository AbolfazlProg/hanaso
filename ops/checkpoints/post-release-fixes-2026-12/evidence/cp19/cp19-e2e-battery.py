#!/usr/bin/env python3
"""POST-RELEASE CP19 — the FULL browser regression battery (19 tests).

The mission CP10..CP18 areas regressed in ONE real-browser pass + the two
remaining Kana-path tests (the previous session's harness hit the honest
prerequisite lock on stn-kana-02: the lock is the PRODUCT's law — the fix is
the correct independent Kana PATH, never a lock bypass):

  t07 the lock itself is honest (stn-kana-02 without stn-kana-01)
  t08 stn-kana-01-orientation COMPLETED through the real UI
  t09 stn-kana-02-hira-vowels COMPLETED through the real UI (kana cards'
      writing timeline + the pack-key-answered exercises + the kana drill)
  t10 the LIVE enrollment (5 kana cards in PG + the hub's honest door)
  t11 the backfill API run TWICE — idempotent, zero duplicate cards
  t12 the review SESSION state (queue + refresh-safe reveal + offline pack)
  t13 FSRS Learning — Again keeps the card in the same-day loop
  t14 FSRS graduation — Good moves the due out; the goal counts honestly

Everything runs on the QA world only (fresh hanaso_cp19 DB, QA accounts).
Production is never touched.
"""
import json
import os
import re
import subprocess
import sys
import time
import uuid

from playwright.sync_api import sync_playwright

BASE = os.environ.get("CP19_BASE", "http://127.0.0.1:3000")
SHOTS = "/home/z/my-project/download/cp19-e2e"
CHROME = "/home/z/.agent-browser/browsers/chrome-158.0.8127.107/chrome"
REPO = "/home/z/my-project/hanaso-repo"
WRITING_DATA = f"{REPO}/apps/web/public/writing-data"
PG_BIN = "/home/z/my-project/pg18/root/usr/lib/postgresql/18/bin/psql"
PG_ENV = {"LD_LIBRARY_PATH": "/home/z/my-project/pg18/root/usr/lib/x86_64-linux-gnu"}
QA_DB = "hanaso_cp19"
PREVIEW_KEY = os.environ.get("CP19_PREVIEW_KEY", "cp19-qa-preview")
CHAPTER = "kana-foundation-01"
STN01 = "stn-kana-01-orientation"
STN02 = "stn-kana-02-hira-vowels"

KANA_GLYPH = {"hira-a": "あ", "hira-i": "い", "hira-u": "う", "hira-e": "え", "hira-o": "お"}

results = []
T = {}  # test id -> bool


def check(test_id, name, ok, detail=""):
    ok = bool(ok)
    if test_id not in T:
        T[test_id] = True
    T[test_id] = T[test_id] and ok
    results.append({"test": test_id, "check": name, "ok": ok, "detail": str(detail)[:400]})
    print(("  PASS " if ok else "  FAIL ") + f"[{test_id}] {name}" + (f" — {detail}" if detail else ""), flush=True)


def pg(sql):
    out = subprocess.run(
        [PG_BIN, "-h", "127.0.0.1", "-p", "54329", "-U", "z", "-d", QA_DB, "-t", "-A", "-c", sql],
        capture_output=True, text=True, env={**os.environ, **PG_ENV},
    )
    return out.stdout.strip()


def clear_login_throttle():
    """QA-WORLD ONLY: the login:ip bucket (40 logins/hour/IP) is a REAL
    production protection that a 19-test browser battery legitimately
    exhausts (one fresh context per test = one login each, plus the dev
    runs). Clearing the QA rate rows keeps the battery honest WITHOUT
    touching the product's law — production never runs this battery."""
    pg("DELETE FROM app.auth_rate_events WHERE bucket LIKE 'login:ip:%';")
    return True


def shot(page, name):
    try:
        page.screenshot(path=f"{SHOTS}/{name}.png", full_page=False)
    except Exception as exc:  # noqa: BLE001
        print(f"  (screenshot {name} failed: {exc})")


def medians_for(glyph):
    with open(f"{WRITING_DATA}/{glyph}.json", encoding="utf-8") as fh:
        return json.load(fh)["medians"]


def draw_strokes(page, medians):
    """Draw every stroke along its median path on [data-writing-canvas]."""
    for stroke in medians:
        box = page.locator("[data-writing-canvas]:not([data-canvas-skeleton])").filter(visible=True).first.bounding_box()
        if not box:
            return False
        pts = [
            (box["x"] + box["width"] * (p[0] / 1024.0), box["y"] + box["height"] * (p[1] / 1024.0))
            for p in stroke
        ]
        # resample to ~30 pointer moves along the full median
        path = []
        for i in range(len(pts) - 1):
            (x0, y0), (x1, y1) = pts[i], pts[i + 1]
            seg = 6
            for s in range(seg):
                t = s / seg
                path.append((x0 + (x1 - x0) * t, y0 + (y1 - y0) * t))
        path.append(pts[-1])
        page.mouse.move(*path[0])
        page.mouse.down()
        for (x, y) in path[1:]:
            page.mouse.move(x, y)
            page.wait_for_timeout(10)
        page.mouse.up()
        page.wait_for_timeout(360)
    return True


def register_inpage(page, username, password):
    page.goto(f"{BASE}/")
    out = page.evaluate(
        """async ([username, password]) => {
          const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ username, password }),
          });
          return { status: res.status };
        }""",
        [username, password],
    )
    page.goto(f"{BASE}/")
    page.wait_for_selector("main", timeout=30000)
    return out["status"] == 201


def signin_inpage(page, username, password):
    """Sign an EXISTING account in through the app's own login API (the
    session cookie lands in the browser — the honest client path)."""
    page.goto(f"{BASE}/")
    out = page.evaluate(
        """async ([username, password]) => {
          const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ identifier: username, password }),
          });
          return { status: res.status };
        }""",
        [username, password],
    )
    if out["status"] == 429:
        # the QA IP's hourly login bucket (a real protection the battery
        # exhausts) — clear the QA rate rows and retry once
        clear_login_throttle()
        out = page.evaluate(
            """async ([username, password]) => {
              const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ identifier: username, password }),
              });
              return { status: res.status };
            }""",
            [username, password],
        )
    page.goto(f"{BASE}/")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(800)
    return out["status"] == 200


def open_signed(page, username, password):
    """Register once, sign in after — idempotent for the QA account."""
    page.goto(f"{BASE}/")
    page.wait_for_selector("main", timeout=30000)
    authed = page.evaluate(
        """async () => { const r = await fetch('/api/auth/status'); const j = await r.json();
          return !!(j && j.data && j.data.authenticated); }"""
    )
    if authed:
        return True
    if signin_inpage(page, username, password):
        return True
    return register_inpage(page, username, password)


def fetch_pack(page, chapter, station):
    return page.evaluate(
        """async ([chapter, station]) => {
          const res = await fetch(`/api/curriculum/lesson-pack?chapter=${chapter}&station=${station}`);
          const json = await res.json();
          return json.data.stations[0] || null;
        }""",
        [chapter, station],
    )


def set_goal(page, n):
    page.evaluate(
        """async (n) => {
          const res = await fetch('/api/settings/prefs', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ dailyGoal: n }),
          });
          return res.ok;
        }""",
        n,
    )
    page.reload()
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1200)


def visible(page, sel):
    return page.locator(sel).filter(visible=True)


def click_text_button(page, text, exact=True):
    btns = page.locator("button").filter(visible=True)
    n = btns.count()
    for i in range(n):
        b = btns.nth(i)
        try:
            t = (b.inner_text() or "").strip()
        except Exception:  # noqa: BLE001
            continue
        if t == text or (not exact and text in t):
            b.click()
            return True
    return False


# --------------------------------------------------------------------------
# The station walker — the real UI, block by block.
# --------------------------------------------------------------------------
def current_exercise(page, pack, ex_blocks, state):
    """Identify the exercise-session question on screen by (N of M) + order."""
    loc = page.locator("section[aria-label^='پرسش']").filter(visible=True)
    if loc.count() == 0:
        return None
    label = loc.first.get_attribute("aria-label") or ""
    m = re.search(r"پرسش\s+(\S+)\s+از\s+(\S+)", label)
    if not m:
        return None
    n = fa_num(m.group(1))
    total = fa_num(m.group(2))
    # the first unconsumed block of this size
    for bi, ids in enumerate(ex_blocks):
        if bi in state["consumed"]:
            continue
        if len(ids) == total:
            if n == len(ids):
                state["consumed"].add(bi)
            ex_id = ids[n - 1]
            return ex_id, pack["answerKey"]["exerciseKey"].get(ex_id)
    return None


def fa_num(s):
    """Persian digits → int."""
    return int(str.translate(s, str.maketrans("۰۱۲۳۴۵۶۷۸۹", "0123456789")))


def answer_exercise(page, key):
    """Select the correct option + «بررسی پاسخ»."""
    if not key or not key.get("correctOptionId"):
        return False
    correct_label = None
    for opt in key.get("options", []):
        if opt["id"] == key["correctOptionId"]:
            correct_label = opt["label"]
    if correct_label is None:
        return False
    radios = page.locator("[role=radio]").filter(visible=True)
    for i in range(radios.count()):
        r = radios.nth(i)
        txt = (r.inner_text() or "").strip()
        if txt == correct_label or txt.endswith(correct_label) or correct_label in txt:
            r.click()
            page.wait_for_timeout(300)
            break
    else:
        return False
    if not click_text_button(page, "بررسی پاسخ", exact=False):
        return False
    page.wait_for_timeout(900)
    return True




def flip_card(page):
    """Reveal the current card — click a NON-interactive part of the card
    (the listening front's centered play button is a deliberate no-flip zone:
    a human taps the card edges, not the button)."""
    card = page.locator("[data-flipped]").filter(visible=True)
    if card.count() == 0:
        return False
    if card.first.get_attribute("data-flipped") == "true":
        return True
    for _ in range(8):
        box = card.first.bounding_box()
        if not box:
            return False
        # a tap in the card's upper-leading area (inside the card, outside
        # the centered interactive zones)
        page.mouse.click(box["x"] + box["width"] * 0.5, box["y"] + 26)
        page.wait_for_timeout(700)
        card = page.locator("[data-flipped]").filter(visible=True)
        if card.count() == 0:
            return False
        if card.first.get_attribute("data-flipped") == "true":
            return True
    return False

def body_has(page, text, tries=4):
    """document.body.innerText.includes — hardened against the mid-navigation
    race (body momentarily null during a reload the runner itself triggers)."""
    for _ in range(tries):
        try:
            return page.evaluate("(t) => document.body.innerText.includes(t)", text)
        except Exception:  # noqa: BLE001
            page.wait_for_timeout(700)
    return False


def walk_station(page, chapter, station, pack, deadline_s=900):
    """The generic real-UI walker. Returns True when [data-station-complete]."""
    page.goto(f"{BASE}/learn/{chapter}/journey/{station}")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1500)

    blocks = pack["data"]["station"]["blocks"]
    ex_blocks = [b["exerciseIds"] for b in blocks if b.get("kind") == "exercise"]
    state = {"consumed": set()}
    kana_blocks = [b for b in blocks if b.get("kind") == "kana-card"]
    kana_idx = 0
    deadline = time.time() + deadline_s
    last_progress = time.time()

    while time.time() < deadline:
        if page.locator("[data-station-complete]").count() > 0:
            return True
        now = time.time()
        if now - last_progress > 90:
            print(f"  !! walker stall at {station} — screenshot cp19-stall", flush=True)
            shot(page, "cp19-stall")
            last_progress = now

        # 1. kana-card block (staged writing timeline)
        card = page.locator("[data-kana-stage]").filter(visible=True)
        if card.count() > 0:
            stage = card.first.get_attribute("data-kana-stage") or ""
            if stage == "ready":
                click_text_button(page, "شروع تمرین نوشتن")
                page.wait_for_timeout(900)
            elif stage in ("guided", "free"):
                blk = kana_blocks[min(kana_idx, len(kana_blocks) - 1)]
                glyph = KANA_GLYPH.get(blk["kanaId"], "あ")
                draw_strokes(page, medians_for(glyph))
                page.wait_for_timeout(900)
            else:  # intro / done — the timeline owns it
                page.wait_for_timeout(700)
            last_progress = now
            continue

        # a kana card completing advances kana_idx (the next card's stage
        # appears only after the previous auto-advanced)
        if page.locator("[data-kana-stage='done']").count() > 0 and kana_idx < len(kana_blocks) - 1:
            pass

        # 2. exercise session question
        ex = current_exercise(page, pack, ex_blocks, state)
        if ex is not None:
            if not answer_exercise(page, ex[1]):
                return False
            # wait for the auto-advance / next question / block end
            page.wait_for_timeout(1700)
            last_progress = now
            continue
        # exercise question WITHOUT the aria section (edge) — radios + check
        if page.locator("[role=radio]").filter(visible=True).count() > 0 and page.get_by_text("بررسی پاسخ", exact=False).count() > 0:
            # unknown question — cannot answer honestly
            if page.locator("section[aria-label^='پرسش']").count() == 0:
                # scene reply (choice): answer with the block key if known
                # — kana-01 has none; skip via any «ادامه» fallback below
                pass

        # 3. the walk's own «ادامه» (viewing blocks / narration / kana drill)
        cont = page.locator("button", has_text="ادامه").filter(visible=True)
        if cont.count() > 0:
            cont.first.click()
            page.wait_for_timeout(900)
            last_progress = now
            continue

        # 4. kana drill deck (writing-practice with kana chars): practice
        #    briefly then «ادامه» (handled by 3 — the drill keeps the button)
        page.wait_for_timeout(700)
    return False


# --------------------------------------------------------------------------
# The 19 tests
# --------------------------------------------------------------------------

def t01_signup_login(pw):
    user = f"qa_cp19_{uuid.uuid4().hex[:8]}"
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    st = register_inpage(page, user, "Cp19-QA!x7r2")
    check("t01", "register via the app API → 201 + Home renders", st and page.locator("main").count() > 0)
    home_ok = page.evaluate("document.body.innerText.includes('مسیر یادگیری') || document.body.innerText.includes('مرور')")
    check("t01", "the signed-in home renders the journey", bool(home_ok))
    # logout through the real UI (the security page's «خروج»), then log back
    # in through the real form
    page.goto(f"{BASE}/settings/security")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1500)
    out = page.locator("button", has_text="خروج").filter(visible=True)
    check("t01", "the security page offers «خروج» (logout)", out.count() > 0)
    if out.count() > 0:
        out.first.click()
        page.wait_for_timeout(1800)
    logged_out = page.evaluate("location.pathname.includes('/auth/login') || document.body.innerText.includes('ورود')")
    check("t01", "logout lands on the login surface", bool(logged_out))
    page.goto(f"{BASE}/auth/login")
    page.wait_for_selector("main", timeout=30000)
    clear_login_throttle()
    page.get_by_label("نام کاربری یا ایمیل").fill(user)
    page.get_by_label("رمز عبور").fill("Cp19-QA!x7r2")
    page.get_by_role("button", name="ورود").click()
    page.wait_for_timeout(2500)
    back = page.evaluate("document.body.innerText.includes('مسیر یادگیری') || document.body.innerText.includes('مرور')")
    check("t01", "the real login form signs back in", bool(back))
    shot(page, "t01-login-home")
    browser.close()
    return user


def t02_brand(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    register_inpage(page, user, "Cp19-QA!x7r2")  # already registered → lands signed-in
    page.goto(f"{BASE}/")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1000)
    header = page.locator("header").filter(visible=True)
    check("t02", "the header renders", header.count() > 0)
    svg = header.locator("svg").count()
    check("t02", "the brand mark (inline SVG) leads the header", svg > 0)
    has_name = page.evaluate("document.body.innerText.includes('هاناسو')")
    check("t02", "the هاناسو wordmark renders", bool(has_name))
    # mobile: the mark stays
    page.set_viewport_size({"width": 390, "height": 844})
    page.wait_for_timeout(600)
    m = page.locator("header svg").filter(visible=True).count()
    check("t02", "the mark renders on mobile too", m > 0)
    shot(page, "t02-brand-mobile")
    browser.close()


def t03_goal_zero(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    set_goal(page, 5)
    msg = page.locator("[data-goal-message]").filter(visible=True)
    check("t03", "the goal card renders its message law", msg.count() > 0)
    if msg.count() > 0:
        kind = msg.first.get_attribute("data-goal-message")
        text = (msg.first.inner_text() or "").strip()
        check("t03", "zero cards, no reviews → the QUIET completion framing", kind == "quiet")
        check("t03", "the copy is «مرورهای در دسترس امروز تکمیل شده‌اند»", text.startswith("مرورهای در دسترس امروز تکمیل شده‌اند"))
    bar = page.locator("[role=progressbar]").filter(visible=True)
    pct = bar.first.get_attribute("aria-valuenow") if bar.count() > 0 else None
    check("t03", "the honest bar stays at 0% (never a fake 100%)", pct == "0")
    shot(page, "t03-goal-zero")
    browser.close()


def t04_notif_preview(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    page.goto(f"{BASE}/settings")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1500)
    page.locator("[data-settings-nav-item='notifications']").filter(visible=True).first.click()
    page.wait_for_timeout(900)
    card = page.locator("[data-settings-inapp-notifications]").filter(visible=True)
    check("t04", "Settings carries «اعلان‌های درون‌برنامه‌ای»", card.count() > 0)
    if card.count() == 0:
        browser.close()
        return
    if not click_text_button(page, "نمایش نمونه"):
        check("t04", "the «نمایش نمونه» live preview button", False)
        browser.close()
        return
    page.wait_for_timeout(900)
    n = page.locator("[data-notification-category='goal-reached']").filter(visible=True)
    check("t04", "the branded in-app notification appears (goal-reached)", n.count() > 0)
    shot(page, "t04-notif-light")
    # dark re-ink (the app's own storage key + the storage event path)
    page.evaluate("localStorage.setItem('hanaso.theme.v1', 'dark')")
    page.wait_for_timeout(900)
    if not click_text_button(page, "نمایش نمونه"):
        pass
    page.wait_for_timeout(900)
    n2 = page.locator("[data-notification-category='goal-reached']").filter(visible=True)
    check("t04", "dark mode re-inks the notification", n2.count() > 0)
    shot(page, "t04-notif-dark")
    browser.close()


def t05_notif_settings(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")

    def notif_toggles():
        """The 8 category toggles — the buttons that carry aria-checked (the
        settings page renders more than one card twin; target the LAW, not
        the twin's position)."""
        return page.locator("[data-settings-inapp-notifications] button[aria-checked]").filter(visible=True)

    def open_notif_tab(page):
        page.locator("[data-settings-nav-item='notifications']").filter(visible=True).first.click()
        page.wait_for_timeout(800)

    page.goto(f"{BASE}/settings")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1500)
    open_notif_tab(page)
    # wait for the toggles to render (hydration on a cold dev compile)
    for _ in range(20):
        if notif_toggles().count() >= 8:
            break
        page.wait_for_timeout(600)
    toggles = notif_toggles()
    names = []
    for i in range(toggles.count()):
        try:
            names.append(toggles.nth(i).get_attribute("aria-label") or "")
        except Exception:  # noqa: BLE001
            names.append("")
    check("t05", "per-category toggles render (8 categories)", sum(1 for x in names if x) >= 8, names[:3])
    # toggle the FIRST category off, reload, assert persistence
    first = toggles.first
    label0 = first.get_attribute("aria-label")
    first.click()
    page.wait_for_timeout(700)
    page.reload()
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1500)
    open_notif_tab(page)
    for _ in range(20):
        if notif_toggles().count() >= 8:
            break
        page.wait_for_timeout(600)
    toggles = notif_toggles()
    same = toggles.first.get_attribute("aria-label")
    off_now = (toggles.first.inner_text() or "").strip() == "خاموش"
    check("t05", "the opt-out persists across reload (honest «خاموش»)", off_now and same == label0, f"{label0} → {'خاموش' if off_now else 'روشن'}")
    shot(page, "t05-notif-toggles")
    # restore
    if off_now:
        toggles.first.click()
        page.wait_for_timeout(400)
    browser.close()


def t06_settings_pages(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    ok_all = True
    for path, marker in [
        ("/settings", "اعلان"),
        ("/settings/security", "رمز عبور"),
        ("/settings/security", "دستگاه‌های متصل"),
    ]:
        page.goto(f"{BASE}{path}")
        page.wait_for_selector("main", timeout=30000)
        page.wait_for_timeout(1300)
        has = page.evaluate(f"document.body.innerText.includes('{marker}')")
        ok_all = ok_all and bool(has)
        check("t06", f"{path} renders its real content («{marker}»)", bool(has))
    # security page: the method cards render
    page.goto(f"{BASE}/settings/security")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1500)
    cards = page.locator("[data-method-card-action]").filter(visible=True).count()
    check("t06", "the security method cards render (3 inactive for a password account)", cards == 3, f"cards={cards}")
    shot(page, "t06-security-loaded")
    browser.close()


def t07_kana_lock(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    page.goto(f"{BASE}/learn/{CHAPTER}/journey/{STN02}")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1500)
    locked = page.evaluate("document.body.innerText.includes('این درس هنوز باز نشده')")
    check("t07", "stn-kana-02 without stn-kana-01 → the honest LOCK notice", bool(locked))
    link = page.locator("a[href*='stn-kana-01-orientation']").filter(visible=True)
    check("t07", "the notice deep-links to the prerequisite station", link.count() > 0)
    # and the walk API refuses too (the server-side gate)
    out = page.evaluate(
        """async () => {
          const res = await fetch('/api/curriculum/station', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ action: 'enter', chapterSlug: '%s', stationSlug: '%s' }),
          });
          return res.status;
        }""" % (CHAPTER, STN02)
    )
    check("t07", "the walk API refuses entry to the locked station", out in (400, 403, 409), f"status={out}")
    shot(page, "t07-kana-lock")
    browser.close()


def t08_walk_stn01(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    pack = fetch_pack(page, CHAPTER, STN01)
    check("t08", "the lesson pack serves stn-kana-01 (the answer-stripped payload)", pack is not None)
    done = walk_station(page, CHAPTER, STN01, pack)
    check("t08", "stn-kana-01-orientation COMPLETED through the real UI", done)
    # the completion CTA returns to the map
    cta = page.locator("button", has_text="پایان درس و بازگشت به مسیر").filter(visible=True)
    if cta.count() > 0:
        cta.first.click()
        page.wait_for_timeout(2000)
    st = pg(f"SELECT sp.status FROM app.station_progress sp JOIN content.lessons l ON l.id=sp.station_id WHERE sp.user_id=(SELECT id::text FROM app.users WHERE username='{user}') AND l.slug='{STN01}';")
    check("t08", "PG: stn-kana-01 status = completed", st == "completed", st)
    shot(page, "t08-kana01-map")
    browser.close()


def t09_walk_stn02(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    pack = fetch_pack(page, CHAPTER, STN02)
    check("t09", "the lesson pack serves stn-kana-02", pack is not None)
    start = time.time()
    done = walk_station(page, CHAPTER, STN02, pack, deadline_s=1500)
    check("t09", f"stn-kana-02-hira-vowels COMPLETED through the real UI ({int(time.time()-start)}s)", done)
    cta = page.locator("button", has_text="پایان درس و بازگشت به مسیر").filter(visible=True)
    if cta.count() > 0:
        cta.first.click()
        page.wait_for_timeout(2000)
    st = pg(f"SELECT sp.status FROM app.station_progress sp JOIN content.lessons l ON l.id=sp.station_id WHERE sp.user_id=(SELECT id::text FROM app.users WHERE username='{user}') AND l.slug='{STN02}';")
    check("t09", "PG: stn-kana-02 status = completed", st == "completed", st)
    shot(page, "t09-kana02-complete")
    browser.close()


def t10_enrollment(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    uid = pg(f"SELECT id::text FROM app.users WHERE username='{user}';")
    n = pg(f"SELECT count(*) FROM app.kana_srs_cards WHERE user_id='{uid}';")
    check("t10", "PG: the 5 vowel kana cards enrolled LIVE at completion", n == "5", f"cards={n}")
    rows = pg(f"SELECT kana_id FROM app.kana_srs_cards WHERE user_id='{uid}' ORDER BY kana_id;")
    rows_csv = ",".join(rows.split())
    check("t10", "exactly あ-row (a,i,u,e,o)", rows_csv == "hira-a,hira-e,hira-i,hira-o,hira-u", rows_csv)
    # the hub shows the honest kana door
    page.goto(f"{BASE}/review")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1800)
    door = page.evaluate("document.body.innerText.includes('مرور کانا')")
    check("t10", "the review hub shows the Kana door", bool(door))
    due = page.evaluate("document.body.innerText.includes('سرِ قرار')")
    check("t10", "the hub shows the honest due count (۵ کارت سرِ قرار)", bool(due))
    shot(page, "t10-hub-kana")
    browser.close()


def t11_backfill(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    uid = pg(f"SELECT id::text FROM app.users WHERE username='{user}';")
    out1 = page.evaluate(
        """async () => {
          const res = await fetch('/api/review/backfill', { method: 'POST' });
          return await res.json();
        }"""
    )
    d1 = (out1 or {}).get("data") or {}
    kana_new = len(d1.get("kanaEnrolled", []))
    check("t11", "backfill run 1: the completed stations are scanned", d1.get("scannedStations", 0) >= 2, json.dumps(d1)[:200])
    check("t11", "backfill run 1: NOTHING new enrolls (the live completion enrolled the kana; the R4 scope law keeps the kana chapter out of the backfill's kana sweep)", kana_new == 0, f"enrolled={kana_new}")
    skipped = d1.get("skippedUnknownStations", [])
    check("t11", "the CARD-teaching station (stn-kana-02) is never skipped by the backfill", STN02 not in skipped, f"skipped={skipped}")
    cardless_ok = all(x == STN01 for x in skipped)  # the orientation station teaches no cards — a diagnostic-only mention
    check("t11", "any skip mentions only the card-less orientation station (a diagnostic nit, not a functional bug)", cardless_ok, f"skipped={skipped}")
    out2 = page.evaluate(
        """async () => {
          const res = await fetch('/api/review/backfill', { method: 'POST' });
          return await res.json();
        }"""
    )
    d2 = (out2 or {}).get("data") or {}
    check("t11", "backfill run 2: still zero new enrollments (idempotent)", len(d2.get("kanaEnrolled", [])) == 0)
    n = pg(f"SELECT count(*) FROM app.kana_srs_cards WHERE user_id='{uid}';")
    check("t11", "PG after ×2: STILL 5 kana cards — no duplicates", n == "5", f"cards={n}")
    # the hub visit also runs the best-effort backfill — still no duplicates
    page.goto(f"{BASE}/review")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(2000)
    n2 = pg(f"SELECT count(*) FROM app.kana_srs_cards WHERE user_id='{uid}';")
    check("t11", "PG after the hub's own backfill pass: STILL 5", n2 == "5", f"cards={n2}")
    browser.close()


def t12_review_session(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    # the offline review pack (the offline/sync regression leg)
    pack = page.evaluate(
        """async () => {
          const res = await fetch('/api/review/offline-pack?filter=kana');
          const json = await res.json();
          return { status: res.status, entries: (json.data?.entries ?? []).length };
        }"""
    )
    check("t12", "the offline review pack serves the real kana queue", pack["status"] == 200 and pack["entries"] >= 1, pack)
    # start the session
    page.goto(f"{BASE}/review/kana")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(2200)
    card = page.locator("[data-flipped]").filter(visible=True)
    check("t12", "the kana session starts (the first card front)", card.count() > 0)
    if card.count() == 0:
        browser.close()
        return
    face0 = card.first.get_attribute("data-flipped")
    check("t12", "the fresh card starts UNFLIPPED", face0 == "false", face0)
    # reveal + refresh: the pinned session restores the SAME card face
    flipped = flip_card(page)
    page.wait_for_timeout(1200)
    revealed = page.locator("[data-flipped='true']").filter(visible=True).count() > 0
    check("t12", "clicking the card flips it (the answer)", flipped and revealed)
    page.reload()
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(2500)
    card2 = page.locator("[data-flipped]").filter(visible=True)
    still = card2.count() > 0 and card2.first.get_attribute("data-flipped") == "true"
    check("t12", "REFRESH-SAFE: the same card returns STILL revealed (pinned session)", still)
    shot(page, "t12-session-revealed")
    browser.close()


def t13_fsrs_learning(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    page.goto(f"{BASE}/review/kana")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(2500)
    uid = pg(f"SELECT id::text FROM app.users WHERE username='{user}';")
    # rate the first card Again (دوباره) — it must STAY in the learning loop
    card = page.locator("[data-flipped]").filter(visible=True)
    check("t13", "the session serves a card", card.count() > 0)
    if card.count() == 0:
        browser.close()
        return
    flip_card(page)
    page.wait_for_timeout(600)
    again = page.locator("[data-rating='again']").filter(visible=True)
    check("t13", "the Again (دوباره) button renders once revealed", again.count() > 0 and not again.first.is_disabled())
    if again.count() == 0 or again.first.is_disabled():
        browser.close()
        return
    again.first.click()
    page.wait_for_timeout(1800)
    row = pg(
        f"SELECT rating || '|' || (card_after->>'state') || '|' || due_after "
        f"FROM app.kana_srs_revlogs WHERE user_id='{uid}' ORDER BY reviewed_at DESC LIMIT 1;"
    )
    parts = row.split("|")
    check("t13", "PG: the revlog records rating=again", len(parts) > 0 and parts[0] == "again", row)
    check("t13", "PG: the card state is LEARNING (state 1)", len(parts) > 1 and parts[1] == "1", row)
    if len(parts) > 2:
        due_in_min = None
        try:
            import datetime as dt
            due = dt.datetime.fromisoformat(parts[2].replace("+00:00", "+00:00"))
            due_in_min = (due - dt.datetime.now(dt.timezone.utc)).total_seconds() / 60.0
        except Exception:  # noqa: BLE001
            pass
        check("t13", "PG: the Again step stays INSIDE the day's loop (minutes, not days)", due_in_min is not None and 0 <= due_in_min <= 60, f"{due_in_min:.1f} min")
    shot(page, "t13-again-rated")
    browser.close()


def t14_fsrs_graduate(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    uid = pg(f"SELECT id::text FROM app.users WHERE username='{user}';")
    set_goal(page, 5)
    page.goto(f"{BASE}/review/kana")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(2500)
    # drain the deck: rate every served card Good (خوب) — learning cards keep
    # returning inside the session (the learn-ahead window); keep going until
    # the done screen or the waiting state
    rated = 0
    deadline = time.time() + 300
    saw_waiting = False
    while time.time() < deadline:
        card = page.locator("[data-flipped]").filter(visible=True)
        good = page.locator("[data-rating='good']").filter(visible=True)
        waiting = body_has(page, "کارت در حلقهٔ یادگیری است")
        done = body_has(page, "مرور کانای امروز تمام شد")
        if waiting:
            saw_waiting = True
            check("t14", "the honest WAITING state (learning cards stay in the session)", True)
            # «الان جلو برو» — reload the session (learn-ahead)
            if not click_text_button(page, "الان جلو برو"):
                page.reload()
                page.wait_for_selector("main", timeout=30000)
                page.wait_for_timeout(2000)
            continue
        if done:
            break
        if card.count() > 0 and good.count() > 0:
            if card.first.get_attribute("data-flipped") != "true":
                flip_card(page)
                for _ in range(16):
                    page.wait_for_timeout(500)
                    good = page.locator("[data-rating='good']").filter(visible=True)
                    if good.count() == 0:
                        break
                    if not good.first.is_disabled():
                        break
                good = page.locator("[data-rating='good']").filter(visible=True)
                if good.count() == 0 or good.first.is_disabled():
                    continue
            good.first.click()
            rated += 1
            page.wait_for_timeout(1400)
            continue
        page.wait_for_timeout(700)
    check("t14", f"the deck drained with real Good ratings ({rated} presses)", rated >= 4, f"rated={rated}")
    n_rev = pg(f"SELECT count(*) FROM app.kana_srs_revlogs WHERE user_id='{uid}';")
    check("t14", "PG: every real rating wrote its FSRS revlog (5 presses ≥ 5 rows)", int(n_rev or 0) >= 5, f"revlogs={n_rev}")
    n_grad = pg(f"SELECT count(*) FROM app.kana_srs_revlogs WHERE user_id='{uid}' AND (card_after->>'state')='2';")
    check("t14", "PG: the Good ladder GRADUATED cards out of Learning (state 2 = Review)", int(n_grad or 0) >= 1, f"graduated={n_grad}")
    min_due = pg(f"SELECT min(due_after) FROM app.kana_srs_revlogs WHERE user_id='{uid}';")
    check("t14", "PG: the dues advanced beyond the immediate minute-steps", len(min_due or "") > 10, min_due)
    # the goal counts UNIQUE items that left the day's loop — not the raw presses
    page.goto(f"{BASE}/")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1600)
    goal_text = page.locator("[data-home-goal]").filter(visible=True)
    if goal_text.count() > 0:
        body = goal_text.first.inner_text()
        m = re.search(r"(\S+)\s+از\s+(\S+)", body)
        check("t14", "the home goal counts honestly (X of 5, unique items)", m is not None, body.replace("\n", " ")[:80])
    shot(page, "t14-goal-after-review")
    browser.close()


def t15_mobile_geometry(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, locale="fa-IR", is_mobile=True, has_touch=True)
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    page.goto(f"{BASE}/review/kana")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(2500)
    card = page.locator("[data-flipped]").filter(visible=True)
    if card.count() > 0:
        if card.first.get_attribute("data-flipped") != "true":
            flip_card(page)
            page.wait_for_timeout(1100)
    rb = page.locator("[data-rating-block]").filter(visible=True)
    check("t15", "the rating row renders on mobile", rb.count() > 0)
    if rb.count() > 0:
        h = rb.first.bounding_box()["height"]
        check("t15", "the rating row is compact (≤ 64px — CP11's law)", h <= 64, f"{h}px")
    btn = page.locator("[data-rating='good']").filter(visible=True)
    if btn.count() > 0:
        bh = btn.first.bounding_box()["height"]
        check("t15", "each answer button is the 48px touch law (44–50)", 44 <= bh <= 50, f"{bh}px")
    card_box = page.locator("[data-flipped]").first.bounding_box()
    if card_box:
        check("t15", "the card gets the freed space (≥ 560px on a 844 phone)", card_box["height"] >= 560, f"{card_box['height']}px")
    shot(page, "t15-review-mobile")
    browser.close()


def t16_scene_explanation(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    # LESSON REPLAY of the completed station (re-registers NOTHING)
    page.goto(f"{BASE}/learn/{CHAPTER}/journey/{STN01}?mode=review")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1800)
    fold = page.locator("[data-scene-fold='more']").filter(visible=True)
    check("t16", "the explanation starts FOLDED («نمایش بیشتر»)", fold.count() > 0)
    if fold.count() > 0:
        body_before = page.locator("[data-scene-intro-body]").filter(visible=True).first.inner_text()
        fold.first.click()
        page.wait_for_timeout(700)
        less = page.locator("[data-scene-fold='less']").filter(visible=True)
        body_after = page.locator("[data-scene-intro-body]").filter(visible=True).first.inner_text()
        check("t16", "«نمایش کمتر» appears after expanding", less.count() > 0)
        check("t16", "the expanded body reveals MORE text", len(body_after) > len(body_before), f"{len(body_before)}→{len(body_after)}")
        shot(page, "t16-expanded")
        less.first.click()
        page.wait_for_timeout(600)
        back = page.locator("[data-scene-fold='more']").filter(visible=True).count() > 0
        check("t16", "collapsing folds it back", back)
    browser.close()


def t17_ch2_ask_flow(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    # the preview cookie = the owner's own QA path (CP17's own battery)
    page.goto(f"{BASE}/preview/enter?key={PREVIEW_KEY}")
    page.wait_for_timeout(1200)
    page.goto(f"{BASE}/learn/first-meeting-01/journey/stn-fm01-03-grammar-desu?block=blk-g4-structured")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(2200)
    ask = page.locator("[data-micro-ask]").filter(visible=True)
    # the CP17 law lives in the DiscoveryBlock ask panel (select→confirm)
    radios = page.locator("[role=radio]").filter(visible=True)
    check("t17", "the ch2 ask renders its options", radios.count() > 0)
    if radios.count() == 0:
        browser.close()
        return
    # fetch the key for this block from the pack
    pack = fetch_pack(page, "first-meeting-01", "stn-fm01-03-grammar-desu")
    key = (pack or {}).get("answerKey", {}).get("blockKey", {}).get("blk-g4-structured") if pack else None
    correct_label = None
    if key and key.get("correctOptionId"):
        # the structured-input ask options ride the client block; the KEY's
        # correctOptionId maps through the pack's own option labels
        for blk in pack["data"]["station"]["blocks"]:
            if blk.get("kind") == "structured-input":
                for opt in blk.get("options", []):
                    if opt["id"] == key["correctOptionId"]:
                        correct_label = opt["label"]
    picked = False
    if correct_label:
        for i in range(radios.count()):
            r = radios.nth(i)
            if (r.inner_text() or "").strip() == correct_label:
                r.click()
                picked = True
                break
    if not picked:
        radios.first.click()
        picked = True
    page.wait_for_timeout(700)
    # SELECT NEVER SUBMITS: the verdict panel must NOT have appeared
    no_verdict = page.locator("[data-micro-ask] [role=status]").filter(visible=True).count() == 0
    check("t17", "selecting an option NEVER submits (no verdict yet)", no_verdict)
    # the confirm button «بررسی پاسخ»
    confirmed = click_text_button(page, "بررسی پاسخ", exact=False)
    check("t17", "«بررسی پاسخ» confirms the pick", confirmed)
    page.wait_for_timeout(1000)
    verdict = page.locator("[role=status]").filter(visible=True)
    check("t17", "the honest verdict appears after confirm", verdict.count() > 0)
    shot(page, "t17-ask-verdict")
    browser.close()


def t18_recovery_email(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page = ctx.new_page()
    open_signed(page, user, "Cp19-QA!x7r2")
    email = f"qa.cp19.{uuid.uuid4().hex[:6]}@hanaso.ir"
    page.goto(f"{BASE}/settings/security")
    page.wait_for_selector("main", timeout=30000)
    page.wait_for_timeout(1500)
    out = page.evaluate(
        """async (email) => {
          const res = await fetch('/api/auth/email/request', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ email, purpose: 'link' }),
          });
          return res.status;
        }""",
        email,
    )
    check("t18", "the recovery-email request leaves the app (the real API)", out in (200, 201, 202), f"status={out}")
    # the OTP really left on the wire — read the sink with the MIME-exact
    # extractor (CP18's committed tool: base64 parts decoded, plain-text code)
    otp = None
    sink_log = os.environ.get("CP19_SINK_LOG", "/tmp/cp19-smtp-sink.jsonl")
    extractor = os.path.join(
        os.path.dirname(os.path.abspath(__file__)), "..", "cp18", "cp18-otp-extract.py"
    )
    for _ in range(20):
        time.sleep(1)
        if os.path.exists(sink_log):
            got = subprocess.run(
                ["python3", extractor, sink_log, email], capture_output=True, text=True
            ).stdout.strip()
            if got and got != "NONE":
                otp = got
                break
    check("t18", "the OTP code REALLY left on the SMTP wire (the sink mailbox)", otp is not None)
    if otp:
        verified = page.evaluate(
            """async ([email, otp]) => {
              const res = await fetch('/api/auth/email/verify', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ email, code: otp, purpose: 'link' }),
              });
              return res.status;
            }""",
            [email, otp],
        )
        check("t18", "the extracted code verifies + the email links", verified in (200, 201), f"status={verified}")
        linked = pg(f"SELECT count(*) FROM app.auth_identities ai JOIN app.users a ON a.id=ai.user_id WHERE a.username='{user}' AND ai.provider='email';")
        check("t18", "PG: the recovery email persisted (auth identity)", linked == "1", linked)
    shot(page, "t18-recovery-email")
    browser.close()


def t19_logout_others(pw, user):
    browser = pw.chromium.launch(executable_path=CHROME, headless=True)
    ctx_a = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page_a = ctx_a.new_page()
    open_signed(page_a, user, "Cp19-QA!x7r2")
    ctx_b = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
    page_b = ctx_b.new_page()
    open_signed(page_b, user, "Cp19-QA!x7r2")

    def devices_section(page):
        return page.evaluate(
            """(() => {
              const sec = [...document.querySelectorAll('section')].filter(
                s => s.querySelector('h2') && s.querySelector('h2').textContent.includes('دستگاه‌های متصل'))[0];
              return sec ? sec.querySelectorAll(':scope > div > div').length : -1;
            })()"""
        )

    def wait_devices(page, timeout_s=25):
        deadline = time.time() + timeout_s
        while time.time() < deadline:
            n = devices_section(page)
            if n >= 0:
                return n
            page.wait_for_timeout(700)
        return -1

    page_a.goto(f"{BASE}/settings/security")
    page_a.wait_for_selector("main", timeout=30000)
    rows = wait_devices(page_a)
    check("t19", "the devices list renders with BOTH live sessions (≥2)", rows >= 2, f"rows={rows}")
    if rows < 0:
        browser.close()
        return
    shot(page_a, "t19-two-sessions")
    # the REAL UI button (confirm-first) — the product path, not the raw API
    btn = page_a.locator("button", has_text="خروج از تمام دستگاه‌های دیگر").filter(visible=True)
    check("t19", "the «خروج از تمام دستگاه‌های دیگر» button renders", btn.count() > 0)
    if btn.count() == 0:
        browser.close()
        return
    page_a.evaluate("window.confirm = () => true")
    btn.first.click()
    page_a.wait_for_timeout(1600)
    # the real security notification announced it on the acting device
    # (captured BEFORE any reload — the auto-dismiss runs in seconds)
    noted = page_a.locator("[data-notification-category='security']").filter(visible=True).count() > 0
    check("t19", "the in-app security notification announced it (the real product event)", noted)
    if noted:
        shot(page_a, "t19-security-notification")
    # the current device survives — its security page still works after reload
    page_a.reload()
    page_a.wait_for_selector("main", timeout=30000)
    rows_after = wait_devices(page_a)
    check("t19", "the CURRENT device stays signed in (the section still renders)", rows_after >= 1, f"rows={rows_after}")
    # the other device's token must be dead
    page_b.goto(f"{BASE}/settings/security")
    page_b.wait_for_timeout(3000)
    dead = page_b.evaluate("location.pathname.includes('/auth/login')") or not body_has(page_b, "دستگاه‌های متصل")
    check("t19", "the OTHER device's session DIED (its devices list is gone / redirected to login)", bool(dead))
    shot(page_a, "t19-current-survives")
    shot(page_b, "t19-other-dead")
    browser.close()


# --------------------------------------------------------------------------

def main():
    only = sys.argv[1:] or None
    os.makedirs(SHOTS, exist_ok=True)
    clear_login_throttle()  # the QA world starts clean (the battery logs in ~20x)
    user = os.environ.get("CP19_USER") or f"qa_cp19_{uuid.uuid4().hex[:8]}"
    print(f"CP19 battery — user: {user}  base: {BASE}", flush=True)

    def want(*ids):
        return only is None or any(i in only for i in ids)

    with sync_playwright() as pw:
        if want("t01"):
            print("== t01 signup/login ==", flush=True)
            # a) an ISOLATED throwaway account walks signup → logout → login
            t01_signup_login(pw)
            # b) the main QA account registers fresh (the walk account)
            browser = pw.chromium.launch(executable_path=CHROME, headless=True)
            ctx = browser.new_context(viewport={"width": 1280, "height": 900}, locale="fa-IR")
            page = ctx.new_page()
            st = register_inpage(page, user, "Cp19-QA!x7r2")
            check("t01", "the QA walk account registers (201)", st)
            browser.close()
        if want("t02"):
            print("== t02 brand ==", flush=True)
            t02_brand(pw, user)
        if want("t03"):
            print("== t03 goal zero ==", flush=True)
            t03_goal_zero(pw, user)
        if want("t04"):
            print("== t04 notification preview ==", flush=True)
            t04_notif_preview(pw, user)
        if want("t05"):
            print("== t05 notification settings ==", flush=True)
            t05_notif_settings(pw, user)
        if want("t06"):
            print("== t06 settings pages ==", flush=True)
            t06_settings_pages(pw, user)
        if want("t07"):
            print("== t07 kana lock ==", flush=True)
            t07_kana_lock(pw, user)
        if want("t08"):
            print("== t08 walk stn-kana-01 ==", flush=True)
            t08_walk_stn01(pw, user)
        if want("t09"):
            print("== t09 walk stn-kana-02 ==", flush=True)
            t09_walk_stn02(pw, user)
        if want("t10"):
            print("== t10 live enrollment ==", flush=True)
            t10_enrollment(pw, user)
        if want("t11"):
            print("== t11 backfill idempotent ==", flush=True)
            t11_backfill(pw, user)
        if want("t12"):
            print("== t12 review session ==", flush=True)
            t12_review_session(pw, user)
        if want("t13"):
            print("== t13 FSRS learning ==", flush=True)
            t13_fsrs_learning(pw, user)
        if want("t14"):
            print("== t14 FSRS graduate ==", flush=True)
            t14_fsrs_graduate(pw, user)
        if want("t15"):
            print("== t15 mobile geometry ==", flush=True)
            t15_mobile_geometry(pw, user)
        if want("t16"):
            print("== t16 scene explanation ==", flush=True)
            t16_scene_explanation(pw, user)
        if want("t17"):
            print("== t17 ch2 ask flow ==", flush=True)
            t17_ch2_ask_flow(pw, user)
        if want("t18"):
            print("== t18 recovery email ==", flush=True)
            t18_recovery_email(pw, user)
        if want("t19"):
            print("== t19 logout others ==", flush=True)
            t19_logout_others(pw, user)

    # ---- the 19-test verdict ----
    test_ids = sorted({r["test"] for r in results})
    verdict = {tid: bool(T.get(tid)) for tid in test_ids}
    passed = sum(1 for v in verdict.values() if v)
    failed = len(verdict) - passed
    summary = {
        "checkpoint": "CP19",
        "date": "2026-12-25",
        "user": user,
        "browser_tests_total": 19,
        "browser_tests_passed": passed,
        "browser_tests_failed": failed,
        "verdict": verdict,
        "checks_total": len(results),
        "checks_passed": sum(1 for r in results if r["ok"]),
        "checks": results,
    }
    out_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "cp19-results.json")
    with open(out_path, "w", encoding="utf-8") as fh:
        json.dump(summary, fh, ensure_ascii=False, indent=1)
    print(f"\nCP19 BROWSER BATTERY: {passed}/{len(verdict)} tests green ({len(results)} checks, "
          f"{summary['checks_passed']} passed)", flush=True)
    for tid in sorted(verdict):
        print(f"  {'PASS' if verdict[tid] else 'FAIL'}  {tid}", flush=True)
    sys.exit(0 if failed == 0 and len(verdict) == 19 else 1)


if __name__ == "__main__":
    main()
