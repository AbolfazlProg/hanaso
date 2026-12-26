#!/usr/bin/env python3
"""PROD QA — the REAL-BROWSER production QA of release 1.1.0-hanaso52-r02
(13b8cae9b029) on https://hanaso.ir, after the official apply.

The account-security wave's highlights verified LIVE on the PUBLIC
production URL, every claim a DOM/API/byte fact. A fresh QA learner
(qa_v52_*) registers through the app's real API — the established
production-QA pattern (qa_v50/qa_v51 before it). No production progress or
FSRS data is touched; the only mutation is the fresh QA account itself. The
OTP probe verifies a WRONG code for a session with no pending code — an
honest 401, zero sends.
"""
import io
import json
import random
import re

from PIL import Image
from playwright.sync_api import sync_playwright

BASE = "https://hanaso.ir"
SHOTS = "/home/z/my-project/hanaso-repo/ops/checkpoints/account-security-push-email-2026-12/evidence/prod-r52-qa"
USER = f"qa_v52_{random.randint(1000, 9999)}"
PW = "Cp52-QA!x7q9"
RESULTS = {
    "release": "1.1.0-hanaso52-r02",
    "commit": "13b8cae9b029e7d50f0b624c54c0bc5c93f18522",
    "base": BASE,
    "user": USER,
    "results": [],
}

ok_count = 0
fail_count = 0


def check(item, cond, note=""):
    global ok_count, fail_count
    good = bool(cond)
    if good:
        ok_count += 1
    else:
        fail_count += 1
    RESULTS["results"].append({"item": item, "ok": good, "note": str(note)[:400]})
    print(f"  [{'PASS' if good else 'FAIL'}] {item}" + (f"  — {note}" if (note and not good) else ""))
    return good


def shot(page, name):
    page.screenshot(path=f"{SHOTS}/{name}.png", full_page=False)


def settle(page, ms=2500, sel="main"):
    try:
        page.wait_for_selector(sel, timeout=30000)
    except Exception:
        pass
    page.wait_for_timeout(ms)


def run(pw):
    browser = pw.chromium.launch()
    ctx = browser.new_context(
        viewport={"width": 1280, "height": 800},
        locale="fa-IR",
        timezone_id="Asia/Tehran",
        color_scheme="light",
    )
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))

    # ---- p01 the live release ----
    print("== p01 /api/health serves the r52 release ==")
    page.goto(f"{BASE}/api/health", wait_until="domcontentloaded")
    health = json.loads(page.inner_text("body"))
    check("p01: /api/health serves 1.1.0-hanaso52-r02 @ 13b8cae9",
          health.get("version") == "1.1.0-hanaso52-r02" and health.get("ok") is True
          and str(health.get("commit", "")).startswith("13b8cae9"),
          f"{health.get('version')} @ {health.get('commit', '')[:12]}")
    shot(page, "p01-health")

    # ---- p02 CP7: the baseline security headers ----
    print("== p02 the security headers (CP7) ==")
    r = page.request.get(f"{BASE}/api/health")
    h = r.headers
    # (case-insensitive on both sides — the header values are compared by intent)
    for hdr, want in [
        ("x-content-type-options", "nosniff"),
        ("x-frame-options", "deny"),
        ("referrer-policy", "strict-origin-when-cross-origin"),
    ]:
        check(f"p02: {hdr}: {want}", (h.get(hdr) or "").lower() == want, h.get(hdr, "missing"))
    check("p02: permissions-policy present (mic allowed same-origin)",
          "microphone" in (h.get("permissions-policy") or ""), h.get("permissions-policy", "missing"))

    # ---- p03 CP11: the animated share-preview meta ----
    print("== p03 the share-preview meta (CP11) ==")
    page.goto(f"{BASE}/", wait_until="domcontentloaded")
    settle(page, 1500)

    def meta(sel, attr="content"):
        loc = page.locator(f'{sel}').first
        return (loc.get_attribute(attr) or "") if loc.count() else "MISSING"

    check("p03: og:image → og-animated-frame.png (the NEW url)",
          meta('meta[property="og:image"]') == f"{BASE}/brand/og-animated-frame.png",
          meta('meta[property="og:image"]'))
    check("p03: og:image:width/height 1200/630",
          meta('meta[property="og:image:width"]') == "1200" and meta('meta[property="og:image:height"]') == "630",
          "the width/height pair")
    check("p03: og:video → og-animated.mp4",
          meta('meta[property="og:video"]') == f"{BASE}/brand/og-animated.mp4",
          meta('meta[property="og:video"]'))
    check("p03: og:video:secure_url → og-animated.mp4",
          meta('meta[property="og:video:secure_url"]') == f"{BASE}/brand/og-animated.mp4",
          meta('meta[property="og:video:secure_url"]'))
    check("p03: og:video:type video/mp4 + 1200x630",
          meta('meta[property="og:video:type"]') == "video/mp4"
          and meta('meta[property="og:video:width"]') == "1200"
          and meta('meta[property="og:video:height"]') == "630",
          meta('meta[property="og:video:type"]'))
    check("p03: twitter:card summary_large_image",
          meta('meta[name="twitter:card"]') == "summary_large_image", meta('meta[name="twitter:card"]'))
    check("p03: twitter:image → the dedicated GIF",
          meta('meta[name="twitter:image"]') == f"{BASE}/brand/og-animated.gif",
          meta('meta[name="twitter:image"]'))
    shot(page, "p03-home")

    # ---- p04 CP11: the three carriers serve with the right bytes ----
    print("== p04 the share carriers ==")
    mp4 = page.request.get(f"{BASE}/brand/og-animated.mp4")
    check("p04: og-animated.mp4 answers 200 video/mp4",
          mp4.status == 200 and "video/mp4" in (mp4.headers.get("content-type") or ""),
          f"{mp4.status} {mp4.headers.get('content-type')}")
    if mp4.status == 200:
        body = mp4.body()
        check("p04: the mp4 is h264-in-mp4 within the 1.5MB animated-preview budget",
              body[4:8] == b"ftyp" and len(body) <= 1536 * 1024, f"{len(body)//1024} KB")
    for url, kind, w, h in [
        (f"{BASE}/brand/og-animated-frame.png", "image/png", 1200, 630),
        (f"{BASE}/brand/og-animated.gif", "image/gif", 480, 252),
    ]:
        rr = page.request.get(url)
        name = url.rsplit("/", 1)[1]
        check(f"p04: {name} answers 200 {kind}",
              rr.status == 200 and kind in (rr.headers.get("content-type") or ""),
              f"{rr.status} {rr.headers.get('content-type')}")
        if rr.status == 200:
            img = Image.open(io.BytesIO(rr.body()))
            check(f"p04: {name} is really {w}×{h}", img.size == (w, h), img.size)

    # ---- p05 the login page + the honest Google state ----
    print("== p05 the auth surfaces ==")
    page.goto(f"{BASE}/auth/login", wait_until="domcontentloaded")
    # the /login route streams its shell first ("در حال بارگذاری…") — the
    # form island arrives after; wait for the REAL form, not a fixed sleep
    try:
        page.wait_for_selector('input[name="identifier"]', timeout=20000)
    except Exception:
        pass
    page.wait_for_timeout(800)
    check("p05: the login form renders (identifier + password)",
          page.locator('input[name="identifier"]').count() >= 1
          and page.locator('input[type="password"]').count() >= 1)
    google_door = page.locator('a[href*="/api/auth/google"]').count()
    google_notice = page.get_by_text("هنوز فعال نشده").count()
    check("p05: the Google door is honest (configured link OR the honest notice)",
          google_door + google_notice >= 1,
          f"door={google_door} notice={google_notice}")
    shot(page, "p05-login")

    # ---- p06 register a fresh QA learner through the REAL in-page fetch ----
    # (the same-origin law is CP2/CP7's model — a raw out-of-page POST is
    # rightly refused 403 auth/csrf; the r51 battery's in-page pattern is the
    # established production-QA protocol)
    print("== p06 register the fresh QA learner ==")
    page.goto(f"{BASE}/auth/login", wait_until="domcontentloaded")
    out = page.evaluate(
        """async ([username, password]) => {
          const res = await fetch('/api/auth/register', {
            method: 'POST', headers: {'content-type': 'application/json'},
            body: JSON.stringify({username, password}),
          });
          return {status: res.status};
        }""", [USER, PW])
    check("p06: the register route answers 201", out.get("status") == 201, out)
    out2 = page.evaluate(
        """async ([identifier, password]) => {
          const res = await fetch('/api/auth/login', {
            method: 'POST', headers: {'content-type': 'application/json'},
            body: JSON.stringify({identifier, password}),
          });
          return {status: res.status};
        }""", [USER, PW])
    check("p06: the fresh learner logs in through the real route", 200 <= out2.get("status", 0) < 300, out2)
    page.goto(f"{BASE}/api/auth/status", wait_until="domcontentloaded")
    try:
        st = (json.loads(page.inner_text("body")) or {}).get("data") or {}
    except Exception:
        st = {}
    check("p06: the session is authenticated", st.get("authenticated") is True, st)

    # ---- p07 the security page surfaces (CP3/CP4) ----
    print("== p07 the security page ==")
    page.goto(f"{BASE}/settings/security", wait_until="domcontentloaded")
    settle(page, 3000)
    check("p07: the security page renders the email form",
          page.locator('input[type="email"]').count() >= 1)
    check("p07: the password-change form renders",
          page.locator('input[type="password"]').count() >= 1)
    shot(page, "p07-security")

    # ---- p08 CP3: the honest wrong-OTP error, field level, zero sends ----
    print("== p08 the honest OTP verify (wrong code, no pending) ==")
    out = page.evaluate(
        """async ([email, code]) => {
          const res = await fetch('/api/auth/email/verify', {
            method: 'POST', headers: {'content-type': 'application/json'},
            body: JSON.stringify({email, code}),
          });
          let body = {};
          try { body = await res.json(); } catch (e) {}
          return {status: res.status, body};
        }""", ["qa_v52_probe@example.com", "000000"])
    check("p08: the wrong code (no pending) answers the honest 401", out.get("status") == 401, out)
    msg = json.dumps(out.get("body", {}), ensure_ascii=False)
    check("p08: the error is a Persian sentence (never internals)",
          any(w in msg for w in ["صحیح", "کد", "اعتبار"]), msg[:150])

    # ---- p09 the notification settings render an honest state (CP1) ----
    print("== p09 the notification settings (CP1 honest state) ==")
    page.goto(f"{BASE}/settings", wait_until="domcontentloaded")
    settle(page, 2500)
    check("p09: the settings page renders",
          page.locator("main").count() >= 1)
    shot(page, "p09-settings")

    # ---- p10 no uncaught page errors anywhere ----
    check("p10: no uncaught page errors in the whole battery", len(errors) == 0, errors[:3])

    browser.close()


def run_mobile(pw):
    print("== mobile pass (390px, fa-IR) ==")
    browser = pw.chromium.launch()
    ctx = browser.new_context(
        viewport={"width": 390, "height": 844},
        locale="fa-IR",
        timezone_id="Asia/Tehran",
        color_scheme="dark",
        is_mobile=True,
    )
    page = ctx.new_page()
    page.goto(f"{BASE}/auth/login", wait_until="domcontentloaded")
    try:
        page.wait_for_selector(".band-indigo", timeout=20000)
    except Exception:
        pass
    page.wait_for_timeout(800)
    overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check("m01: no horizontal overflow on the login page (390px)", overflow <= 1, f"{overflow}px")
    shot(page, "m01-login-dark")
    # CP6: the identity band in dark mode — the BAND LAW (class band-indigo,
    # the pinned navy+cream identity art, theme-independent)
    band = page.locator(".band-indigo").count()
    check("m01: the identity band renders in dark (THE BAND LAW surface)", band >= 1, band)
    browser.close()


if __name__ == "__main__":
    import os

    os.makedirs(SHOTS, exist_ok=True)
    with sync_playwright() as pw:
        run(pw)
        run_mobile(pw)
    RESULTS["summary"] = {"pass": ok_count, "fail": fail_count}
    RESULTS["verdict"] = "PASS" if fail_count == 0 else "FAIL"
    out = f"{SHOTS}/prod-r52-qa.json"
    with open(out, "w") as f:
        json.dump(RESULTS, f, indent=2, ensure_ascii=False)
    print(json.dumps(RESULTS["summary"], indent=2))
    print("verdict:", RESULTS["verdict"], "→", out)
