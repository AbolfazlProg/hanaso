# UX / OFFLINE / PERFORMANCE / REVIEW — CURRENT STATE (2026-12-24)

> Single source of truth for the owner mission «مأموریت جامع اصلاح UX،
> Offline-First، Performance و Review Engine» (CP0..CP9). If a session is
> interrupted, read THIS file first, then CHECKPOINT_LOG.md, and resume
> from `## Next step`.

## Mission (short) — checkpoint order

- **CP0** THIS FILE + the root-cause doc
  (`docs/missions/UX-OFFLINE-PERF-REVIEW-ROOT-CAUSES.md`) + the baseline
  regression + the branch + the first commit/push.
- **CP1** Skeletons that MIRROR the real content (per-route geometry, the
  composite-kana skeleton fix, the shared-shell law).
- **CP2** No extra tabs: the notificationclick law, the internal license
  link, the E2E tab monitor.
- **CP3** TRUE offline lesson completion for EVERY station type incl.
  Writing: the pack gains the answer key, offline grading runs the same
  pure functions, grade events replay idempotently (additive dedupe
  table), hints stay honest.
- **CP4** Sync hardening: Background Sync (guarded) + foreground
  exponential backoff + visibilitychange retry + the honest status
  vocabulary; nothing ever force-reloads.
- **CP5** ONE compact offline box on Home (management + review doors +
  status).
- **CP6** MEASURED performance: before/after numbers per route (TTFB,
  LCP, JS transferred, API calls), the parallel Home resolve, lazy heavy
  islands, the prefetch re-qualification.
- **CP7** The Anki-law review loop: learning/relearning cards stay in the
  session (learn-ahead window), the honest waiting state, the honest done
  message, scheduler validation vs raw ts-fsrs + the 28-day proof, the
  five-scenario test matrix. Architecture untouched (one item = one FSRS
  card; facets never schedule; Skip/Refresh never write).
- **CP8** Kanji glyph weight → medium; the visible taxonomy collapses to
  واژه/اصطلاح (はい = واژه); internal kinds stay internal; content audit.
- **CP9** Full regression + E2E + the real offline/sync browser tests +
  the final report (root causes, files, before/after, numbers, scheduler
  comparison, commits) + the release candidate — NOT deployed until the
  owner accepts the report.

## Baseline (CP0, 2026-12-24)

- Branch `fix/ux-offline-perf-review` from main @ `b84d8ff4` (= origin/main;
  production runs `1.1.0-hanaso48-r02`, the OFFLINE-FIRST release — that
  mission's lesson-pack/walk-queue/dot/back/skeleton work is LIVE and is
  the FOUNDATION this mission builds on, never a rebuild).
- Sandbox re-verified at this head: unit **2066/2066** · PG18 integration
  **127 passed + 8 skipped** (port 5433, portable PG18) · tsc **0 errors**.
- `git config core.fileMode false` (the recycled fs marks every file 0755 —
  mode noise is not a change).
- pnpm 12.16.1 installed via npm (corepack's global symlink is denied in
  this sandbox); `pnpm install --frozen-lockfile` OK; PG18 started with
  `scripts/pg18-start.sh`.

## CP0 status (2026-12-24) — DONE

- The full root-cause map (every problem, file:line, owner's criterion,
  the fix plan) is
  `docs/missions/UX-OFFLINE-PERF-REVIEW-ROOT-CAUSES.md`.
- Existing capabilities were AUDITED BEFORE planning (no re-implementation):
  lesson pack API + `/learn/offline` + walk queue + SW v11 + connection
  dot + mobile back law + 7 route skeletons are LIVE from PR #316 — this
  mission closes THEIR gaps against THIS order's acceptance criteria
  (offline grading/completion for exercise stations, sync backoff +
  background sync, skeleton fidelity) and owns the four untouched areas
  (tabs, performance, review loop, font/taxonomy).
- Baseline tests recorded above; the branch created; this checkpoint
  committed + pushed.

## CP1 status (2026-12-24) — DONE

- **THE ROUTE-FIDELITY SKELETONS** (`components/loading/route-skeletons.tsx`):
  one skeleton per key route, each derived from its page's REAL class
  strings (the same main containers, card shells, radii, borders, grids,
  tab pills, search bar, progress segments, speaker rows, bottom-nav
  reserve). All 7 route `loading.tsx` files now render their FIDELITY
  skeleton instead of the generic `SkeletonPage` (which stays exported for
  the old API but is no longer used by any route).
- The COMPOSITE-KANA skeleton geometry bug killed: the old
  `aspect-square` big-square placeholder is now the REAL composite row
  (`flex w-full max-w-[26rem] flex-nowrap items-end justify-center
  gap-[2%]` + the 58%/40% part fractions) — no layout jump, no floating
  box (`components/writing/kana-writing-canvas.tsx`).
- **Visual proof (the owner's criterion)**: `scripts/cp1-skeleton-fidelity.py`
  — a REAL slow-server simulation (CDP download throttling; the browser
  paints the flushed skeleton while the content bytes crawl — byte-faithful
  to the 1-core VPS mid-load). Pairs under `download/cp1-skeletons/`
  (390×844 mobile): VLM geometry verdicts — home **8/10 MIRROR**, learn
  **8/10 MIRROR** (chapter card + tabs + station panel rows), review hub
  **9/10 MIRROR**, station **8/10 MIRROR** (walk header + progress
  segments + dialogue speaker rows + controls), stats **7/10** structural
  mirror, library — the skeleton mirrors the POPULATED repository (rows +
  search + chips); the QA account's EMPTY state differs by data, not by
  design (honest note, not a design claim).
- Unit laws: `tests/unit/loading-system.test.tsx` +4 tests — every route
  renders its FIDELITY skeleton (never the generic frame), each skeleton
  carries the REAL page's main classes, the composite-kana skeleton is the
  row (never the aspect-square container).
- Regression at this head: unit **2070/2070** (191 files) · tsc 0 · eslint
  clean on every touched file.
- A dev-only hydration warning was found while QA-ing (the appearance
  pre-paint script resolving `system→dark` under a dark-scheme headless
  browser vs the server's static `data-theme="light"` — attribute-level,
  self-corrected by the appearance sync; production impact = a possible
  one-frame theme flash + console warning). Recorded as a backlog item —
  NOT silently ignored, out of this mission's CP scope.

## CP2 status (2026-12-24) — DONE

- **Root-cause verified by exhaustive scan**: the app source has ZERO
  `window.open` and (after this fix) ZERO `target="_blank"`. The ONLY
  real new-tab paths were (a) the SW's `notificationclick` —
  `client.navigate()` force-navigated the learner's OPEN page (any
  lesson/writing) to `/review` on a notification tap, and `openWindow()`
  as the fallback; (b) the ONE `target="_blank"` in
  `kana-card.tsx` — an INTERNAL same-origin license link opening a tab.
- **THE TAB LAW (sw.js v12)**: notificationclick only FOCUSES an existing
  HANASO window — never navigates it, never opens a second one;
  `openWindow` remains only the cold-start fallback (no window at all).
  SW version bumped v11→v12 (the shell re-scrape law rides the release
  path as before).
- The internal license link is a normal in-window link now.
- **Static laws pinned**: `tests/unit/tab-law.test.ts` (4 tests) — no
  `window.open` in any source file, no `target="_blank"` anywhere, the SW
  handler contains no `client.navigate` (comments stripped — code only),
  `openWindow` appears exactly once, focus-before-openWindow ordering.
- **The E2E monitor** (`scripts/cp2-tab-monitor.py`): the owner's exact
  scenario — register, walk Home ↔ learn ↔ station ↔ review ↔ stats ↔
  settings ↔ library (goto AND real link clicks), 20s idle with the app
  open (the suspected delayed machinery: health probe, sync engine, PWA),
  a `window.open` in-page trap, and a context page-creation listener.
  Result (`download/cp2-tab-monitor.json`): **popups 0 · pages_created 0 ·
  window.open calls 0 · final page count 1 — PASS** (13 journey steps).
- Unit: 2074/2074 (192 files) · tsc 0.

## Next step

The mission's engineering checkpoints (CP0–CP9) are ALL DONE — see
CHECKPOINT_LOG.md for CP1–CP9. The release candidate stands on branch
`fix/ux-offline-perf-review` (never deployed — the owner's gate).

**The NEXT mission** (per the owner's final order): the AUTH work —
Email OTP (production SMTP hardening, the Nodemailer/turbopack
runtime fix made permanent in source) + Google Sign-In (PKCE/JWKS,
the account merge audit, the login UI) — then the ONE unified release
(PR → CI → GHCR → Apply Release for BOTH missions on hanaso.ir).

## CP9 status (2026-12-24) — DONE (the mission's own CP0..CP9 is COMPLETE)

- The full regression at this head: unit **2146/2146** (199 files) ·
  PG18 integration **132 passed + 8 skipped** · tsc 0 · eslint clean.
- The REAL-browser E2E battery: Phase A **9/9** (the CP7 Again-flow +
  waiting state + the CP8 label/redirect laws) · Phase B **22/22** (the
  frontier-driven journey with mastery gates → the offline download
  door → CDP offline → the FULL UI walk incl. the WRITING card → the
  honest offline completion → the offline reload keeps the queue → back
  online the sync drains → the exactly-once PG proof: station_client_events
  == the captured IDB ids byte-for-byte, the station completed, the kanji
  SRS card enrolled once).
- A REAL product bug found by the walk — the offline grade latch leak —
  FIXED + law-pinned (`exercise-offline-latch.test.tsx`).
- Evidence: `evidence/cp9/cp9-e2e.json` + screenshots under
  `download/cp9-e2e/` (the battery itself: `evidence/cp9/cp9-e2e-battery.py`).

## Post-log note (2026-12-24, CP3–CP7 landed — see CHECKPOINT_LOG.md)

CP3 (offline answer registration + idempotent grade replay), CP4 (the
three-trigger sync + the one status law), CP5 (the ONE offline Home box)
and CP6 (the measured Home performance) are DONE — their evidence lives in
CHECKPOINT_LOG.md; this file's per-CP sections below were not re-extended
at those commits (the log is the record). CP7's summary:

**CP7 — the Anki-law review loop — DONE (2026-12-24)**
- `LEARN_AHEAD_LIMIT_MS` (20 min — Anki's default) in mode-engine: state
  1/3 cards whose step is due within the window ENTER the session (the
  owner's «چند کارت را Again زدم… دیگر نشان داده نشدند» bug — the old
  `dueMs > now → skip` gate dropped every future-step learning card);
  review-state cards stay strictly due — the window is a learning-band
  law, never an early-review law.
- The `early` flag threads mode-engine → the five schedulers →
  `buildReviewAllQueue` → `buildUnifiedReviewQueue` → the session view →
  `AllRunnerEntry` (the header badge «جلوتر از موعد»).
- The honest drain: `GET /api/review/all` (new, read-only) →
  `summarizeEarlyQueue` → the runner's WAITING STATE (count + live
  countdown + «الان جلو برو» = reload → the finished session rebuilds and
  serves the learning cards early) replaces the done screen when
  learning-loop cards remain; the plain done screen appears only when
  nothing remains in the session window. Offline/local sessions and a
  failed fetch fall back to the plain done screen — never a fake wait.
- Scheduler validation: `fsrs-parity-28day.test.ts` — 5 rating ladders
  byte-equal HANASO's `applyModeReview` vs raw ts-fsrs; the parameter set
  pinned as Anki's FSRS-6 defaults (retention 0.9, steps 1m/10m,
  relearning 10m, max interval 36500, 21 weights, fuzz off); the profile
  engine differs only by retention/weights.
- The 28-day proof (computed + pinned): graduate → 2d; 1st review Good →
  11d; 2nd review Good → 46d; a Hard then Good → 8d/26d — the owner's
  observed ~4 weeks is the engine's own honest band, R(due) ≈ 0.9 by
  construction. NOT changed — the engine is right.
- The five-scenario matrix + the window law + the architecture laws (skip
  never writes; refresh never writes; one item = one FSRS card; facets
  never schedule) pinned in `review-learn-ahead.test.ts` (14 tests).
- Six old-law tests updated to the new law (kana-srs-scheduler,
  review-mode-engine, adaptive-scheduler ۳/۱۲, kana-srs-api ④,
  grammar/idiom ⑦) — they pinned the bug as behavior.
- Evidence: unit **2060/2060** (187 files) · tsc 0 · eslint clean.

## RELEASED — 2026-12-24 — LIVE on production (nothing pending)

- **`1.1.0-hanaso49-r02` @ `08d151de25c3…`** on https://hanaso.ir — the
  unified release (this mission CP0–CP9 + the AUTH mission) through the
  standing SSH-free path:
  - **PR #318** — CI **green on the first run** (run 51629998737: format,
    lint, typecheck, unit 2146/2146, EQA, PG18 integration 132+8, build,
    audit, the DB-less smoke, the docker image, the compose smoke) after
    the pre-pushed release-gate commits (`c59bb030` the sw.js
    unused-catch lint fix, `f6a23e9e` the prettier pass with the
    hygiene-waiver).
  - Squash-merge → `08d151de25c3`.
  - **r01** (run 51632280754): image + manifest published, the applier
    FAILED CLOSED before any swap — my `apply_sql` input wrongly listed
    `0026_station_client_events.sql` (a DRIZZLE migration, auto-applied by
    the migrate step, not an ops/sql data file). Zero impact (the abort
    is the applier's own integrity law working).
  - **r02** (run 51635475610, `apply_sql: none`): applied cleanly —
    manifest verify → backup (`.env` + `hanaso-2026-12-24-17-24-24.dump`)
    → digest-gated pull → migrate (drizzle 0026 + seeds, idempotent) →
    staged swap web+worker → tier-1 OK (`1.1.0-hanaso49-r02 @
    08d151de`) → tier-2a OK (local ingress) → tier-2b OK
    (https://hanaso.ir serves `08d151de25c3`). The previous image kept
    for rollback.
  - **production-verify run 51638091384 → PUBLIC OK.**
- **The real-browser QA on hanaso.ir**: health `ok:true ·
  1.1.0-hanaso49-r02 @ 08d151de25c3` · the login page renders the
  password form + the honest «ورود با گوگل هنوز فعال نشده است» notice ·
  the live service worker is **`hanaso-pwa-v13`** (activated) · `/offline`
  renders «درس‌های آماده». Evidence: `download/v49-{home,login,offline}-prod.png`
  + `download/v49-prod-qa.json`.
- The production SMTP bridge verified from the new container:
  `mail.hanaso.ir:587 REACHABLE` + `EMAIL_TRANSPORT/SMTP_HOST/SMTP_PORT/
  EMAIL_FROM` set (see the AUTH mission's record for the full email
  state).

**The mission is COMPLETE and LIVE. Nothing pending.**
