# CHECKPOINT_LOG — مأموریت «UX / OFFLINE / PERFORMANCE / REVIEW» (CP0..CP9)

## CP0 — 2026-12-24 — the baseline audit + the root-cause map + the branch

- Read the project state FIRST: `HANASO-PEDAGOGICAL-STANDARD.md` (the SKL
  laws — answer keys server-side online, one item/one FSRS card), the
  offline/review/deployment docs, and the LIVE mission records
  (`ops/checkpoints/offline-first-2026-12/` — PR #316 is live as
  `1.1.0-hanaso48-r02`; its lesson-pack API, walk queue, connection dot,
  mobile back law and route skeletons are the FOUNDATION, not a rebuild
  target).
- Discovered the local clone was BEHIND origin (37aea439 vs b84d8ff4 —
  the OFFLINE-FIRST release landed from the previous session).
  Fast-forwarded with `core.fileMode false` (the recycled fs marks every
  file 0755 — noise, not change).
- Baseline regression re-run at b84d8ff4 in THIS sandbox: unit
  **2066/2066** · PG18 integration **127 passed + 8 skipped** · tsc 0.
- Environment notes for future sessions: PG18 via
  `bash /home/z/my-project/scripts/pg18-start.sh` (port 5433, data in
  /tmp — recreated automatically); pnpm via `npm i -g pnpm@12.16.1`
  (corepack symlink denied); the vitest integration run needs
  TEST_DATABASE_URL=postgresql://postgres@127.0.0.1:5433/postgres.
- Root-cause map with file:line evidence + per-CP fix plans:
  `docs/missions/UX-OFFLINE-PERF-REVIEW-ROOT-CAUSES.md`. Headline root
  causes: CP1 generic skeleton primitives (rounded-xl bars ≠ the real
  per-route geometry) + the composite-kana `aspect-square` skeleton
  mismatch; CP2 the ONLY `target="_blank"` is an INTERNAL link +
  `notificationclick`'s `client.navigate`/`openWindow` behavior; CP3 the
  v48 law deliberately skips offline grading → PART1-FIX-1 blocks the walk
  at the first exercise (the owner's acceptance test FAILS today); CP4 no
  Background Sync / no backoff / no visibilitychange retry; CP5 no
  offline surface on Home; CP6 the serial Home resolve chain + the
  3.9k-line station-runner island (numbers to be measured); CP7
  `buildModeQueue`'s due-gate drops future-step learning cards + the
  runner's done screen has no waiting/learn-ahead state (ts-fsrs 6.0.0 =
  FSRS-6 defaults = Anki defaults — the ENGINE is right, the SESSION LOOP
  is wrong); CP8 `font-black` (900) on every Japanese glyph surface +
  `chrk`→«عبارت» taxonomy (は = واژه by nature).
- Branch `fix/ux-offline-perf-review` created from main @ b84d8ff4;
  commit + push (this entry).

## CP1 — 2026-12-24 — the ROUTE-FIDELITY skeletons — DONE

- New module `src/components/loading/route-skeletons.tsx`: Home /
  Learn / Station / ReviewHub / Library / Stats / Settings skeletons, each
  a GHOST OF THE REAL PAGE (the pages' own main classes, card shells,
  radii, tab pills, search bar, walk progress, speaker rows, bottom-nav
  reserve + top bar). All 7 route loading.tsx boundaries switched to them.
- The composite-kana skeleton bug: `aspect-square` floating square → the
  REAL composite row with the 58%/40% part fractions
  (`components/writing/kana-writing-canvas.tsx`).
- The visual proof harness `scripts/cp1-skeleton-fidelity.py`: CDP
  download throttling (~2KB/s) reproduces the slow-server mid-load
  byte-faithfully (the skeleton is the FIRST flush — verified at byte
  ~4.1KB of a 171KB document); CDP Page.captureScreenshot avoids the
  fonts-wait hang. Pairs in `download/cp1-skeletons/*-{skeleton,loaded}.png`.
  VLM verdicts: home 8/10, learn 8/10, review 9/10, station 8/10, stats
  7/10 (all MIRROR); library mirrors the populated repository (the QA
  account's empty state is a data difference, noted honestly).
- 4 new unit laws (route fidelity skeleton per route; real main classes;
  the composite row law; no SkeletonPage in any route boundary).
  Unit 2070/2070 (191 files) · tsc 0 · eslint clean.
- Backlog found (NOT this mission's scope, recorded): dev-only hydration
  attribute warning from the appearance pre-paint script when the OS
  scheme is dark (self-corrected by the appearance sync; possible 1-frame
  theme flash in production dark-mode users).
- Commit + push (this entry).

## CP2 — 2026-12-24 — the TAB LAW — DONE

- Exhaustive scan: zero `window.open`, and after the fix zero
  `target="_blank"` in the app source. The two real new-window paths were
  the SW notificationclick's `client.navigate`/`openWindow` and the ONE
  internal license link (`kana-card.tsx`) that opened a same-origin file
  in a new tab.
- sw.js v12: notificationclick = focus-only (never navigate a live
  client; openWindow only when NO window exists — the cold start). The
  internal license link is a plain in-window link.
- `tests/unit/tab-law.test.ts` (4 static laws, comment-stripped code
  checks) + the pwa-contract version pin updated to v12.
- `scripts/cp2-tab-monitor.py` — the E2E proof of the owner's scenario
  (goto + link-click journeys + 20s idle + window.open trap +
  context.on('page')): 0 popups, 0 new pages, 0 open calls, 1 final page.
  Evidence: `download/cp2-tab-monitor.json`.
- Unit 2074/2074 (192 files) · tsc 0.
- Commit + push (this entry).

## CP3 — offline answer registration (2026-12-24) — DONE

- `composeOfflineAnswerKey` + `collectAnswerKeyAssetUrls` (station-payload):
  the pack's own answer key (exercise key fields + block keys + reveal
  material); the ONLINE page payload never carries it (SKL-013 byte-checked).
- `grade-key.ts`: GradableExercise (the pure grader's field subset) +
  OfflineBlockKey + gradeOfflineBlock (the route's comparator, moved verbatim
  — one home). `gradeExerciseAnswer` widened to the subset: offline verdicts
  are byte-equal to the server's (test-pinned across the type space).
- lesson-pack route attaches `answerKey`; LessonPackRecord/lesson-download/
  lesson-preloader carry it; offline-lesson-session threads it into the
  runner; exercise-session grades offline with the SAME post-grade flow
  (score/elimination/reveal-audio/auto-next) + provisional badge;
  station-runner's gradeBlock grades offline + queues grade-block events.
- Walk queue: `grade`/`grade-block` kinds (fresh id per attempt, chronological
  — grades ride before the station's complete).
- Migration 0026 `app.station_client_events` (UNIQUE(user_id, client_event_id),
  additive) + repository `recordStationClientEvent` (InMemory + Pg,
  INSERT..ON CONFLICT DO NOTHING) + the route's dedupe: first replay applies,
  duplicates answer `already: true` without side effects.
- Evidence: unit 2087/2087 (+13 new) · integration-pg 3/3 NEW on real PG18 ·
  tsc 0 · eslint clean.

## CP4 — sync hardening (2026-12-24) — DONE

- `sync-scheduler.ts` (NEW): SYNC_BACKOFF_STEPS_S 15→900s ladder (reset on
  full success), registerBackgroundSync/notifySyncEnqueued (guarded tag
  registration), wireVisibilityRetry (throttled ≥30s), syncStateOf (the one
  status-derivation law: offline/syncing/error/pending/synced).
- SW v12→v13: the `sync` handler + the worker-side replay (pending reviews +
  walks; same idempotent keys; delete only after 2xx+ok; the learner law via
  the meta current-learner + legacy; the `hanaso:pending-synced` page beat).
- idb v3→v4 (additive `meta` store + metaPut/metaGet; the pwa-contract v-bump
  law updated); learner-scope mirrors the scope into the meta store.
- offline-auto.tsx restructured: the ONE sync pass (reviews → walks → health
  → beat) driven by mount/online/visibility/backoff, one pass at a time, no
  forced reload; enqueues in reviews.ts + walk-queue.ts register the tag.
- Evidence: unit 2102/2102 (+15 NEW) · tsc 0 · eslint clean.

## CP5 — the ONE offline Home box (2026-12-24) — DONE

- components/dashboard/offline-home-box.tsx: the two direct doors
  (/offline + /review/offline) + the honest status line (the CP-4
  syncStateOf law over the real IDB facts; five states + the
  nothing-prepared state); the sync-beat re-reads.
- Mounted on Home after the streak/goal grid (page.tsx); fa.offlineHome.
- Evidence: unit 2108/2108 (+6 NEW) · tsc 0 · eslint clean.

## CP6 — measured performance (2026-12-24) — DONE

- loadHomeData (modules/home/server.ts): the parallel composition (backfill
  first → home ∥ stats ∥ accountDoor → forecast chained off home.timezone);
  resolveHome's internal fan (journey ∥ per-chapter states ∥ countDue ∥
  prefs); page.tsx runs the ONE composition.
- The vocab writing-prefs 3-in-1 read + the 2 s write-through memo (the
  setters invalidate) — the 11× duplicate row reads die.
- scripts/cp6-route-bundles.py + evidence/cp6-bundle-main-baseline.json +
  cp6-bundle-branch.json + cp6-home-fanout.json (the measured table).
- tests/integration-pg/home-perf.spec.ts: the permanent measured ceilings
  (≤55 queries, overlap ≥3, pref reads ≤2) on real PG18.
- Measured: Home 55q/36.0ms/11×prefs/24-conc → 49q/35.9ms/0 prefs/28-conc;
  route bundles gzip: home +2.3, station +3.3, others ≤ +1.0 kB.
- Evidence: unit 2108/2108 · home-perf 2/2 NEW · tsc 0 · eslint clean.
