# CHECKPOINT LOG — FINAL QUALITY MISSION

Format: UTC date — branch/commit — what was proven, what changed, push state.

## CP-0 — 2026-12-22 — the audit (branch `fix/final-quality`, from main @ 054151e5)

- Baseline: production healthy on `1.1.0-hanaso46-r01` (FINAL UX PASS);
  a fresh PG18 QA world + `qa_mission3` account rebuilt; real UI login.
- **CP-1 root cause REPRODUCED**: walk `stn-kana-01-orientation` to completion
  via the real UI → the app's own «پایان درس و بازگشت به مسیر» → the journey
  header shows «ورود» while `/api/auth/status` says authenticated. Code:
  `journey/page.tsx:96` omits the resolved account door (the locked branch
  passes it). Also: no mobile settings door; not-found renders the guest door.
- **CP-2 root cause REPRODUCED**: cold-cache RANGED media requests through the
  service worker fail (`TypeError: Failed to fetch`; the player's `play()`
  promise never settles). Code: `sw.js` staleWhileRevalidate `cache.put`s a
  206 (Cache.put rejects partial responses) → the catch nukes the network
  branch → `Response.error()`. Production assets verified present (200/206,
  correct MIME) — files are NOT missing. Sora's voice = a VOICEVOX
  speaker/quality issue to fix in CP-2.
- **CP-4 confirmed**: the active fm01 v3 gate bank carries the forbidden
  memorization patterns (speaker-identify «گوینده کیست؟», listen-who-asked,
  recall-the-reaction) while the kana-chapter bank is concept-based; the
  gate UI gives feedback only after all answers and blocks the next chapter.
- **CP-5 confirmed**: the goal counts all review events today
  (`activity.todayReviews`), not unique items leaving the local day loop.
- **CP-6/CP-7**: the seal's dark rectangle (dark-mode card behind the round
  stamp) and the button-state quality pass scoped for their CPs.
- Code changed in CP-0: none. Pushed with this entry.

## CP-1 — 2026-12-22 — the logout illusion fixed (branch `fix/final-quality`)

- **The root fix (site-nav.tsx)**: `SiteNav` is now an async server component
  that resolves the account door ITSELF whenever the page didn't pass one —
  a page can never again render the guest login icon for a signed-in learner
  (the journey map did exactly that at line 96). The icon law: the LogIn icon
  only when the RESOLVED door actually is /auth/login; every authenticated
  door gets the person icon.
- **The mobile settings door**: the header gear is visible at EVERY size
  (previously `hidden md:flex` — phones had no settings door at all). The
  account icon still opens the account/security surface; logout stays only
  behind an explicit action there.
- **Tests**: new `account-door.test.tsx` (4: the self-resolution, the
  authenticated person icon, the mobile gear law, the structural guard);
  the 404 test updated for the async nav (mocked — the copy is the unit).
  Unit **1952/1952 (180 files)** · typecheck ✓ · eslint ✓ · prettier ✓.
- **Real Chromium QA** (fresh build, real login, 390×844):
  - The owner's exact scenario: station completed → the app's own
    «پایان درس و بازگشت به مسیر» → the journey header now shows **«حساب»**
    (was «ورود») while `/api/auth/status` stays authenticated ✓.
  - The header at 390px shows BOTH «حساب» and «تنظیمات» ✓.
  - Guest journey → the login door ✓; the authenticated 404 now resolves
    «حساب» (was the guest door) ✓.
