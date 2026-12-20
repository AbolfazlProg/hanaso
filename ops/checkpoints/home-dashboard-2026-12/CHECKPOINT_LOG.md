# HOME DASHBOARD COMPLETION 2026-12 — CHECKPOINT LOG

## CP-0 · 2026-12-20 — baseline investigation + execution plan

Read before building (nothing rewritten from scratch):

- **Home today** (`app/page.tsx`): greeting/date → RecoveryNudge → primary
  CTA (6 states) → next-lesson card → review-today card (real
  `resolveReviewStats` count) → path strip → one-line stats. Backfill runs
  on load. Continue-learning + review-today (the two P1 features the owner
  listed as DONE) are healthy — untouched.
- **The one stats source**: `modules/review/stats.ts` `resolveReviewStats`
  (7 categories, PRIMARY-item dueCards law, shared 04:00 Tehran boundary).
  All new dashboard numbers read from it or from the new shared activity
  law — no third counter family.
- **Real-activity law (streak/goal)**: revlog rows exist ONLY for actual
  Again/Hard/Good/Easy submissions (skip/refresh write nothing) across
  kana/vocab/kanji/grammar/idiom/legacy tables; real station completion =
  `station_progress.status='completed'` + `completed_at`.
- **Infra**: pg-boss worker with 4 crons (PgBouncer-safe pattern);
  drizzle store pattern (interface + InMemory twin + Pg impl behind
  `DATABASE_URL`); migrations next = 0021; settings page hosts per-learner
  prefs (`vocab_writing_prefs` upsert pattern); design tokens already match
  the owner's cream/navy/white/RTL visual law.
- **Missing** (to build, CP-1..CP-6): streak, progress summary card, daily
  goal, reminders/notifications (none exist — no web-push, no service
  worker), forecast, /stats page, per-user timezone.
- Plan + scope recorded in CURRENT_STATE.md (per-CP breakdown).

Pushed: `feat/home-dashboard` @ CP-0 docs commit.

## CP-1 · 2026-12-20 — Learning Streak + Progress Summary + the tz law

**Shipped** (branch `feat/home-dashboard`, commit pushed with this entry):
- `modules/dashboard/day-law.ts` — the pure timezone day law (Intl-rendered
  keys: midnight/DST correct by construction; shiftDayKey = pure date math
  after the DST unit test caught the ±24h draft; streakLaw non-punitive).
- `modules/dashboard/activity.ts` — the ONE real-activity law: 6 revlog
  tables + real completions via one UNION (Pg) / in-memory readers (dev);
  resolveLearnerActivity → streak, 14-day calendar, today's counts.
- Migration 0021 `learner_prefs` + prefs store (validated tz/goal/hour) +
  `GET/POST /api/settings/prefs` + the settings timezone section (select +
  device-zone button, explicit save).
- Home: `StreakCard` + `ProgressSummary` (real `n از m`, map door, stats
  door stub until CP-4). fa.ts labels. home-view test updated to the
  owner's CP-1 progress law.
- **Tests**: unit 1723 ✓ (35 new — DST spring-forward, midnight crossing,
  tz-change re-derivation, logins/views never count, gap law) · PG18
  integration 19 files / 111 ✓ (new dashboard-activity.spec: UNION read,
  in-progress-never-counts, isolation, prefs upsert+validation) · build ✓.
- **Browser QA (real app, PG-backed, account qa_dash_01)**: 2 real station
  completions + 1 real vocab rating through the real APIs (the
  `no_graded_answers` honesty gate verified in passing) + 1 seeded
  yesterday revlog → home renders «۲ روز پیوسته», the 7-day strip, «۰ از ۳۰
  ایستگاه اصلی», 3 real due cards, nav badge ۳. Settings tz round-trip
  (Tehran→Dubai→Tehran) persisted in the DB; banner shown. 1280×900 /
  390×844 / 390×640: zero horizontal scroll. Screenshots (5) under
  `download/qa-dashboard/cp1-*`.
- QA-infra fix recorded: standalone server doesn't serve `/_next/static`
  (client JS 404 → no hydration); local QA uses `next start`. Production
  (nginx-served image assets) unaffected.

**Next**: CP-2 — daily goal + reminders/notifications (web-push + VAPID in
`system_kv`, `push_subscriptions`, `reminder_log`, pg-boss
`ops.daily-reminder` cron, permission-aware settings UI, goal card).

## CP-2 · 2026-12-20 — Daily Goal + Reminders & Notifications (REAL web-push)

**Shipped** (branch `feat/home-dashboard`, commit pushed with this entry):
- The goal law: progress = today's VALID ratings (revlog rows — skip/
  refresh can never count, same source as the streak); NEVER touches
  FSRS; framed as هدف (a separate card), never as استمرار.
- Migration 0022: `push_subscriptions` (endpoint UNIQUE — re-subscribe
  upserts), `reminder_log` ((user, local_date) PK — the duplicate-guard
  survives restarts), `system_kv` (VAPID keypair generated once
  server-side — no VPS env change, the standard release path suffices).
- `modules/dashboard/push.ts` + `public/sw.js` + 3 APIs (vapid /
  subscribe POST+DELETE / test POST — the same transport the job uses).
- `modules/dashboard/reminder.ts` + worker `ops.daily-reminder` (*/15):
  local-hour law, one-send-per-local-day law, target-not-met law, no
  subscription → skip, best-effort (per-learner errors reported).
- Settings: goal presets + custom, notifications lifecycle (explicit
  permission click, honest denied/unsupported, test send, off), reminder
  enable + hour — the reminder unlocks LIVE via the `hanaso:push-state`
  window event (QA caught the original mount-only probe needing a
  reload — root-fixed, not test-patched).
- Home: `GoalCard` beside `StreakCard` (grid sm:2 — side by side desktop,
  stacked mobile). fa.ts copy. prefs API extended.
- **Tests**: unit 1813 ✓ (16 new) · PG18 integration 20 files / 117 ✓
  (new dashboard-reminder.spec — a REAL local HTTPS push receiver
  asserts VAPID Authorization + TTL + the encrypted body; each of the 6
  tests on its own learner after the shared-id state leak was diagnosed
  and fixed in the spec) · build ✓.
- **Browser QA**: the full REAL chain in official Chrome (OSS Chromium
  ships no FCM keys → "push service not available"; Playwright incognito
  contexts block the Push API — persistent profile used): permission
  grant → /sw.js registration → real FCM subscription in DB → «ارسال
  اعلان آزمایشی» real web-push POST «(۱/1)» → reminder on @۲۱ →
  «خاموش‌کردن اعلان‌ها» → 0 rows left. Denied state + reminder-locked
  state verified in plain contexts. Goal set via UI persists across
  refresh + re-login (DB truth). 390×844 / 390×640: zero horizontal
  scroll. 9 screenshots: download/qa-dashboard/cp2-*. QA scripts:
  scripts/cp2-push-flow.py, scripts/cp2-mobile-persistence.py.

**Next**: CP-3 — upcoming-reviews forecast (real FSRS dues, item-level
count-once, overdue separated, learner-local days).

## CP-3 · 2026-12-20 — Upcoming-Reviews Forecast (real FSRS dues)

**Shipped** (branch `feat/home-dashboard`, commit pushed with this entry):
- `modules/dashboard/forecast.ts` — one Review Item = one `card.due`
  (the mode-engine law) → counted exactly once; the unified queue's own
  cross-store dedupe reused over the forecast items (legacy twins of
  modern-engine cards never double-count); buckets dueNow / overdue /
  dueLaterToday (tonight — a gap the tests caught and the law now owns)
  / 7 learner-local future days with tomorrow/3-day/7-day totals from
  the same buckets; learner's own tz (a tz change re-derives instantly);
  READ-ONLY (pinned by the spec: zero writes, zero revlog rows); live
  per read (a real review instantly moves the bucket); degraded hides
  rather than undercounts.
- `GET /api/dashboard/forecast` + the home `ForecastCard` (quiet
  cream/navy card, 7-bar mini chart, honest forecast-not-promise copy).
- **Tests**: unit 1827 ✓ (14 new) · integration 21 files / 120 ✓ (3
  new — real tables, the R4 vocab eligibility walked via real completed
  stations, dedupe over real rows, read-only + live-re-read + tz laws) ·
  build ✓.
- **Browser QA**: real-dues render (4 due-now = the nav badge), seeded
  future/overdue dues → every bucket + bar verified through the API AND
  the card; 1280×900 + 390×844 + 390×640 zero horizontal scroll; 4
  screenshots (download/qa-dashboard/cp3-*).

**Next**: CP-4 — the /stats page (30-day activity, hour-of-day, category
performance, stations, streak trend, due/overdue; home = summary + link).

## CP-4 · 2026-12-20 — the Detailed Statistics page (/stats)

**Shipped** (branch `feat/home-dashboard`, commit pushed with this entry):
- `modules/dashboard/stats.ts`: the page's ONE source — the SAME data
  Home reads (the activity law 30-day history + streak/longest, the one
  review-stats source, the forecast) + a NEW per-category ratings UNION
  (reviews + the honest Again/Hard share — never a fake mastery %) +
  completed-stations count. Learner-local hour buckets. Read-only.
- The `/stats` RSC page: streak + longest + 30-day strip, 30-day
  activity bars (reviews/stations), hour-of-day chart (the real range
  only), 6-category performance rows, overview (stations/due/overdue) —
  honest per-section empty states; fa copy. Home's stats door turned
  real («آمار کامل» → /stats); home keeps the summary only.
- **Tests**: unit 1834 ✓ (7 new) · integration 22 files / 122 ✓ (the
  real UNION over real tables, local-day/hour laws, read-only, fresh
  zeros) · build ✓.
- **Browser QA**: the home door → /stats; every section renders real
  numbers consistent with the home/nav numbers (vocab ۲ پاسخ / ۱
  آمادهٔ مرور / ۴ کارت); zero horizontal scroll at 1280×900, 390×844,
  390×640; 3 screenshots (download/qa-dashboard/cp4-*).

**Next**: CP-5 — the final home layout (the owner's desktop order,
mobile vertical law, multi-size QA).

## CP-5 · 2026-12-20 — the final home design

**Shipped** (branch `feat/home-dashboard`, commit pushed with this entry):
- The owner's exact desktop order landed: greeting+date → recovery nudge
  → continue-learning → review-today → streak+goal side-by-side →
  progress summary → compact 7-day forecast → the full-stats closing
  link. The redundant one-line stats row removed (no-crowding); the
  stats door moved from the progress card to the page's quiet closing
  row (a plain link, not a card). Existing cream/navy/white visual
  language untouched.
- Multi-size browser matrix (desktop 1280×900, tablet 768×1024, mobile
  390×844, short 390×640, small-Android 360×780): the order verified by
  DOM y-positions per size; streak+goal side-by-side ≥640px, stacked
  below; zero horizontal scroll; no nav overlap; stats link last.
  PASS on all 5. Screenshots cp5-home-*.png (5).
- QA-infra lesson: the login rate limit (40/hour/IP) made 429 logins
  drop the session cookie → guest-scope empty reads that mimic a data
  bug. Cleared in the QA DB; all QA scripts now use ONE login per run
  (viewport resize). Recorded for the CP-6 audit matrix.

**Next**: CP-6 — the integrated audit + the ≥10-condition browser QA
matrix + the final report.

## CP-6 · 2026-12-20 — the integrated audit + the final report

**Shipped** (branch `feat/home-dashboard`, pushed with this entry):
- The QA world REBUILT from zero (sandbox recycle had wiped the PG18
  data dir in /tmp): PG18 up → hanaso_qa recreated → migrate +
  seed:curriculum → qa_dash_01 re-registered through the real API →
  TWO real graded station completions + ONE real vocab rating today →
  yesterday's evidence + the four exact forecast dues + prefs (goal 5,
  reminder @21, Tehran). cp6-data-truth.py now resolves the user id
  LIVE by username (no hardcoded uuidv7).
- **CP-6a DATA-TRUTH: PASS 7/7** — T1 streak == DB chain («۲ روز
  پیوسته»), T2 goal «۱ از ۵» == today's 1 revlog, T3 FSRS byte-identical
  after reading every surface, T4 forecast buckets == DB dues (1/1/1/3),
  T5 count-once (4 == 4 distinct), T6 one number across home + nav +
  /stats + API, T7 prefs survive refresh + re-login.
- **CP-6b BROWSER-MATRIX: PASS 17/17 over the 10 conditions** — C1
  desktop full dashboard · C2 390×844 order · C3 390×640 reachable · C4
  new-account honest empties · C5 streak · C6 due + overdue split · C7
  no-due light week · C8 denied + locked reminder · C9 ACTIVE reminder
  (official Chrome, REAL push subscription) · C10 refresh + re-login
  persistence. Screenshots cp6-*.png (9, content-verified).
- Local gates on the final head: typecheck ✓ · eslint ✓ · unit 161
  files / 1834 ✓ · integration 22 files / 122 (+8 skipped) ✓ ·
  next build ✓.
- `FINAL-REPORT.fa.md` written (the mission's final documented report).

**Next**: open the PR → CI green → owner merge → standard release
(no SSH). Recommended after release: re-run the same browser matrix
against hanaso.ir (production DB).

## CP-6 addendum · 2026-12-20 — the CI format gate root-fix

- The first CI run on CP-5's head (run 50628578753) FAILED at the
  **Format check** step: CP-2..CP-5 commits had stopped running prettier
  (CP-1 was the last green format gate). 20 files affected.
- Root-fixed: `pnpm format` (+ a second pass on dashboard-stats.spec —
  a known prettier multi-pass quirk) → `pnpm format:check` green.
- Full gates RE-RUN after the (whitespace-only) changes: typecheck ✓ ·
  eslint ✓ · unit 161/1834 ✓ · integration 22/122(+8) ✓.
- Commit: `style: prettier — the 20 files CP-2..CP-6 missed` + this
  entry, pushed together — CI restarts on this head.

## CP-6 addendum 2 · 2026-12-20 — the compose-smoke crash-loop root-fix

- The second CI run (50634797452): the verify job GREEN, but the compose
  smoke FAILED — the worker container crash-looped after registering only
  4 schedules. Root cause: CP-2 added `ops.daily-reminder` to
  WORKER_SCHEDULES but `worker/main.ts` never called
  `createQueue(JOB_DAILY_REMINDER)` (pg-boss 12: queues must exist
  before work/schedule). The integration spec had re-implemented the
  registration inline — passing while the real worker threw.
- Root-fix (`fix(worker)` commit): the queue + schedule registration is
  DERIVED from the WORKER_SCHEDULES table via shared
  `ensureWorkerQueues`/`ensureWorkerSchedules` (schedules.ts) — both the
  worker boot and the integration spec call the SAME functions; a new
  integration test asserts the pgboss.queue set == WORKER_SCHEDULES set
  (the crash-loop guard; integration now 123 passed).
- Real-worker proof: the bundled worker booted clean against hanaso_qa
  (no crash, clean SIGTERM) and `db-cli jobs` lists ALL FIVE schedules.
- Gates re-run: typecheck ✓ · eslint ✓ · prettier ✓ · unit 161/1834 ✓ ·
  integration 22/123(+8) ✓.

## CP-6 closing · 2026-12-20 — CI GREEN on PR #305

- **PR #305 open** (feat/home-dashboard → main). After the two root-fixes
  (format gate + worker crash-loop), CI run **50636784236** on head
  `7b53960` is **fully green**: the verify job (format/lint/typecheck/
  unit/integration PG18/build/audit/smoke) AND the compose smoke (real
  image · pgbouncer path · backup drill). Image→GHCR skips on PRs by
  design.
- FINAL-REPORT.fa.md updated with the CI evidence + the crash-loop
  root-fix story. Mission COMPLETE on the branch; merge is the
  owner's call (the standing pattern), release only via the standard
  path after merge.

## CP-U0 · 2026-12-20 — the owner UI/UX pass: investigation + plan

Owner order (same day, after CP-6/PR #305): fix the mobile home's
visual/functional issues from the owner's screenshot, test fully, then
merge + release to production (no second approval gate). Nothing
healthy gets rewritten.

**Verified in code (all seven owner items located):**
1. Bottom-nav overlap — every bottom-nav page GUESSES its bottom
   padding (pb-24/pb-28 Tailwind constants) instead of reserving the
   bar's real height (min-h-14 + border-t-2 + safe-area inset). Fix
   law: one token pair driving both the bar and a `pb-nav-safe`
   mobile-only utility; page's md:pb-* untouched (desktop identical).
2. Forecast headline «n کارت برای فردا» wraps into stacked words on
   narrow phones; zero renders as a meaningless headline. Fix:
   number-first layout + compact 3d/7d chips + the natural zero
   sentence.
3. Streak strip = rolling 7-day window (unreadable which-day-is-which;
   Persian week order not shown). Fix: the current Persian week
   شنبه→جمعه with explicit today/active/quiet/future states + new pure
   day-law helpers (unit-tested).
4. Recovery nudge eats the first screen. Fix: compact two-line
   structure, tempered shu, same honest security message + buttons.
5. Copy table (owner's exact replacements) + home copy sweep.
6. Density: mobile card padding/gaps compacted; desktop unchanged.
7. Fresh-account empty states re-audited in CP-U3 (zero ≠ error).

**Release path verified alive this session**: GitHub API (PR #305 open,
mergeable, head 233ce51, CI green) · admin ttyd channel probe ✓ ·
hanaso.ir healthy @ 1.1.0-hanaso43-r01. Next release label:
`1.1.0-hanaso44-r01` (follows the public 43; tag verified unused).

Plan recorded in CURRENT_STATE.md. Pushed with this entry (CP-U0).

**Next**: CP-U1 — the nav-reservation law + forecast/streak redesigns
+ the density pass (all bottom-nav surfaces), gates, independent
commit + push.

## CP-U1 · 2026-12-20 — the nav-reservation law + the streak week + the number-first forecast + density

**Shipped** (commit `feat(home): CP-U1 …`, pushed with this entry):
- THE BOTTOM-NAV LAW: `--bottom-nav-row/border/h` + `--safe-area-bottom`
  tokens (tokens.css) now own BOTH the fixed mobile bar's geometry
  (`[data-site-nav-bottom]` rules in globals.css — row min-height, top
  border, safe-area padding; the JSX classes removed) AND every page's
  bottom reserve (`@utility pb-nav-safe`, mobile-only media query; the
  page's own md:pb-* stands at md+ → desktop pixel-identical). All 13
  mains across home/learn(+journey)/library×2/review(+legacy×2, session
  loading)/settings(+security×2)/stats/not-found migrated off the
  pb-24/pb-28/pb-16/pb-10 guesses (stats' pb-10 and library/legacy's
  pb-16 were REAL overlap bugs found by the audit). The review session
  shell already reserved safe-area + 4rem ≥ bar height — verified,
  untouched.
- STREAK: the strip = the CURRENT Persian week شنبه→جمعه (RTL, شنبه
  rightmost; new pure helpers persianWeekKeys/faWeekdayLetter/
  faWeekdayName/isFutureDayKey in day-law.ts + 7 unit tests incl.
  year-boundary weeks). Self-explanatory states: filled navy=active ·
  ringed=today (dashed ring when still quiet — never a failure look) ·
  sand=past quiet · bare outline=future. Tooltips carry full fa weekday
  names + honest state.
- FORECAST: number-first single-line layout (big fa-IR count + short
  label), 3d/7d compact comparable chips, tomorrow=0 renders the natural
  sentence «فردا کارت موعدداری نداری» — data source untouched (real
  FSRS dues, read-only; the module's own test batteries unchanged and
  green).
- DENSITY: home gap-6→gap-4 mobile (sm:gap-6), dashboard cards p-5→p-4
  (sm:p-6), pt-8→pt-6; the primary CTA card keeps its visual lead.
- Gates: typecheck ✓ eslint ✓ prettier ✓ unit 1841 ✓. Browser QA
  (scripts/cpu1-nav-law.py): the nav law PASS at all four mobile sizes +
  desktop, with AND without a simulated 47px inset (bar 58→105px, reserve
  74→121px — grows WITH the device inset, full-scroll gap ≥15.8px
  everywhere, zero horizontal scroll); the streak week + forecast (number
  AND zero states) + fresh-account empties PASS; all 6 bottom-nav
  surfaces verified at 360×640.

## CP-U2 · 2026-12-20 — the owner's copy table + the compact recovery nudge

**Shipped** (commit `feat(home): CP-U2 …`, pushed with this entry):
- The four verbatim replacements live (+ old strings gone): «بعداً یادآوری
  کن» · the goal CTA «تنظیم هدف» · «امروز کارت موعدداری نداری؛ می‌توانی
  درس بعدی را شروع کنی.» · «با انجام اولین درس یا مرور امروز، زنجیره
  استمرار تو آغاز می‌شود.»
- The compact nudge: one short title row + one body line + the CTA row —
  measured 149px @360px (~⅓ the primary card; the old block was a
  multi-line ~190px+). The dismissal is the honest «بعداً یادآوری کن»: a
  TEMPORARY 7-day deferral (timestamp in localStorage v2, re-checked on
  tab focus); deferral never marks recovery active (server-side
  hasRecoveryMethod alone decides); the real security state re-resolves
  per render (refresh/re-login honest).
- Tests: 7 new (recovery-nudge-deferral.test.tsx — timestamp-not-flag,
  remount persistence, 7-day expiry, v1-forever-flag retired by design,
  storage-denied still shows, client-only writes). Browser: all
  replacements verified on a fresh account; deferral persists across
  refresh; prefs/goal survive refresh (qa account «۴ از ۵ پاسخ» stable).

## CP-U3 · 2026-12-20 — the final gates + the full browser matrix + audit

- **Gates on the final head (3517bab)**: typecheck ✓ · eslint ✓ ·
  prettier --check ✓ · unit **162 files / 1848 passed** (CP-6 baseline
  161/1834 + the deferral suite + the week-law tests) · PG18 integration
  **22 files / 123 passed (+8 skipped)** — the CP-6 numbers unchanged ·
  `next build` ✓.
- **BROWSER MATRIX (scripts/cpu3-browser-matrix.py): PASS 11/11** —
  360×640 · 360×568 · 390×844 · 412×915 (+47px-inset simulations on
  both 360s) · desktop 1280×900: full-scroll gap ≥15.8px above the bar
  everywhere, zero horizontal scroll, the forecast number row one line
  at every size, the streak week شنبه→جمعه with today ringed, the
  desktop order + side-by-side streak/goal + no bottom bar (no
  regression), the fresh account's honest empties (zero sentence, ۰-day
  streak + the new start-today copy, «تنظیم هدف», no error styling on
  zeros), and the nudge's active + deferred states.
- **Before/after evidence**: cp6-02-mobile.png (before) vs
  cpu3-after-fullpage-390.png (after) — VLM comparison confirms: the
  forecast card un-stacked (number + label one row), the week strip
  clearer, the nudge ~half height, the rhythm tighter. Screenshots:
  download/qa-dashboard/cpu3-* (8 files) + cpu1-* (10).
- QA-world note (recorded for the next session): the sandbox recycle
  left a zombie app instance + PG; after the PG restart the data reads
  are consistent. All QA logins use the ONE-login-per-run pattern with a
  session assertion (the guest-race guard in the matrix script).

**Next**: merge PR #305 → dispatch production-deploy.yml
(1.1.0-hanaso44-r01) → the no-SSH apply → verify https://hanaso.ir → the
same browser matrix against production.

## CP-U4 · 2026-12-20 — RELEASE `1.1.0-hanaso44-r01` (merge + production deploy, per the owner's no-second-approval order)

1. **CI green on the final branch head** `546c6b1` (run 50645445822:
   format/lint/typecheck/unit 1848/PG18 integration 123/build/audit/smoke —
   success).
2. **PR #305 squash-merged** → main `08a2f94ce993d7c2c8ad982f2ba6d53d403a4102`
   («feat(dashboard): the complete home dashboard + the owner UI/UX mobile
   pass (#305)»).
3. **production-deploy.yml dispatched** (run **50646140839**, job success):
   image `ghcr.io/abolfazlprog/hanaso:08a2f94ce993d7c2c8ad982f2ba6d53d403a4102`
   (digest `sha256:be104c8268de106410e27532020b0dafe3ca57edd8fbf96eb2af96632f609586`)
   pushed to GHCR, pull-back smoke green, the release manifest published:
   https://github.com/AbolfazlProg/hanaso/releases/tag/v1.1.0-hanaso44-r01
   (apply_sql: none — migrations 0021/0022 carried by the Drizzle step).
4. **VPS apply — the no-SSH owner channel** (the ttyd admin terminal at
   ops.hanaso.ir, the sandbox `scripts/vps.mjs` driver): preflight (disk
   7.7G free) → the pinned worktree `/tmp/hanaso-apply` @ 08a2f94 →
   apply-release.sh (detached, `/root/apply-08a2f94.log`): manifest verify
   (digest + commit + version) → .env + pg_dump backup → digest-gated image
   pull → **migrate applied 0021_learner_prefs + 0022_daily_reminder** →
   seeds (103 stations) → staged web+worker swap → tier-1 OK (local health
   = exact commit+version) → tier-2a OK (local SNI) → tier-2b OK
   (https://hanaso.ir serves 08a2f94ce993). Rollback image (e6347c93,
   hanaso43) retained.
5. **production-verify.yml dispatched** (run **50646944629**) — «public health
   must serve the target commit» → **success**. Worker healthy with ALL FIVE
   schedules (ops.daily-reminder */15 registered — the CP-6 root-fix carried).
6. **PRODUCTION BROWSER QA** (scripts/prod44_qa.py — the fresh QA learner
   `qa_release_44` through the real API: two REAL station completions with
   graded answers + goal 5 + one real vocab rating; only the QA account's
   own rows): **PASS 8/8** — the nav-reservation law at 360×640, 360×568,
   390×844, 412×915 (full-scroll gap 16px, zero horizontal scroll), the
   streak week (شیدسچپج, شنبه rightmost, today ringed, «۱ روز پیوسته»),
   the goal («۱ از ۵ پاسخ» — the real rating), the forecast zero sentence,
   the desktop order + side-by-side streak/goal + no bottom bar, and the
   nudge's active + deferred states. Screenshots:
   download/prod44-qa/prod44-* (7 files).

Mission COMPLETE: the UI/UX pass is live on https://hanaso.ir.
