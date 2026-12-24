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

## CP7 — the Anki-law review loop (2026-12-24) — DONE

- THE LEARN-AHEAD WINDOW: `LEARN_AHEAD_LIMIT_MS = 20 min` (Anki's default)
  in mode-engine — state 1/3 cards whose minute-step is due within the
  window ENTER the review session (the owner's bug: the old
  `if (dueMs > now) continue` gate dropped every future-step
  learning/relearning card, so an Again'd card vanished behind
  «مرور تمام شد»). Review-state (2) cards stay strictly due — the window
  is a learning-band law only, never an early-review law.
- `early` threads the whole chain: buildModeQueue → the five scheduler
  queue entries → buildReviewAllQueue → buildUnifiedReviewQueue → the
  session view (`AllRunnerEntry.early`) → the header badge
  «جلوتر از موعد» on the current card.
- THE HONEST DRAIN: new read-only `GET /api/review/all` →
  `summarizeEarlyQueue` (unified-queue) → the runner, when the deck
  drains, shows the WAITING STATE (count + a live 15s-ticking countdown
  to the next step + «الان جلو برو» = an explicit user reload → the
  finished pinned session REBUILDS from the live queue → the learning
  cards re-enter and are served early) INSTEAD of the done screen; the
  plain done screen appears only when nothing remains inside the session
  window. Offline/local sessions and a failed fetch fall back to the plain
  done screen — never a fake wait.
- SCHEDULER VALIDATION (`tests/unit/fsrs-parity-28day.test.ts`): 5 rating
  ladders (all-Good, Again-then-Good, Hard, Easy, lapse) driven through
  HANASO's applyModeReview AND raw ts-fsrs — byte-equal card snapshots
  (due/stability/difficulty/state/reps/lapses/last_review); the parameter
  set pinned as Anki's FSRS-6 defaults (request_retention 0.9, learning
  steps ["1m","10m"], relearning ["10m"], maximum_interval 36500, 21
  weights, fuzz OFF); the profile engine differs only by
  retention/weights (also byte-equal at 0.95).
- THE 28-DAY PROOF (computed, deterministic, pinned in tests): graduate
  (Good on the 10m step) → 2 days; 1st review-state Good → 11 days; 2nd
  review-state Good → 46 days; a Hard first review → 8 days then Good →
  26 days. The owner's observed ~4-week interval is the engine's own
  honest 3–5 week band for that history (retrievability at due ≈ 0.9 by
  construction) — the ENGINE IS RIGHT, nothing changed.
- THE FIVE-SCENARIO MATRIX (`tests/unit/review-learn-ahead.test.ts`, 14
  tests): (1) sub-day learning steps stay in-session; (2) daily-due
  serves at the instant, never early; (3) relearning re-enters the same
  law (state 3, 10m step, early inside the window, ONE lapse on the SAME
  card); (4) graduating → a day-scale interval (≥1 day, ≤36500); (5)
  only-future-due-left → the honest empty queue + summarizeEarlyQueue
  null vs the early entry + {count, nextDueAt}. Plus the window law
  (+5m in / +25m out / review-card-never / past-step-serve) and the
  architecture laws: skip moves the queue ONLY (no FSRS write), a page
  refresh reconciles idempotently with NO FSRS write, one item = one
  FSRS card, facets never schedule.
- Six old-law tests updated (they had pinned the BUG as behavior):
  kana-srs-scheduler (second round), review-mode-engine (§2 the
  not-due word → the REVIEW-state version), adaptive-scheduler ۳ and ۱۲,
  kana-srs-api ④, review-grammar-srs ⑦, review-idiom-srs ⑦.
- The runner's `goNow` is `window.location.reload()` (an EXPLICIT user
  action — the CP4 no-forced-reload law is about sync machinery, not
  user buttons).
- Evidence: unit **2060/2060** (187 files) · tsc 0 · eslint clean on
  every touched file.

## CP8 — kanji medium weight + the two-label taxonomy (2026-12-24) — DONE

- THE GLYPH-WEIGHT LAW: 23 Japanese glyph surfaces in the review cards
  moved font-black (900) → font-medium (500) — vocab-back term+kana
  reading, kanji-back reading/answer/back glyphs, grammar-back
  answer/fill-blank/pattern rows, idiom-back expression rows,
  writing-stepper trace-slot/reading/final-reveal, the vocab/kana/idiom
  runner fronts, the legacy glyph/term/kj-wri reveal fronts and backs.
  Persian text (meanings, prompts, buttons, titles) keeps font-black —
  size/leading unchanged everywhere. Applied via
  scripts/cp8-kanji-medium.py (deterministic file:line).
- THE TWO-LABEL LAW (واژه/اصطلاح): `categoryOfLegacyItem` (NEW,
  memoized) — a `chrk` whose authored term has NO space → واژه (vocab);
  multi-word (よろしく おねがいします) → اصطلاح (idiom); `s-line` →
  اصطلاح; unresolvable → the honest `legacy`. The authored spacing IS
  the authoring law. `categoryOfRef` is term-aware; internal kinds stay
  internal; engines/stores/persisted refs untouched.
- The hub's «مرور عبارت‌ها و اصطلاحات» door REMOVED (the breakdown now
  vocab/idiom/…); `/review/phrases` permanent-redirects to
  `/review/idiom`; the all-runner badge never shows «عبارت» (defensive
  phrases → اصطلاح); stats attribute legacy chrk rows to vocab/idiom
  totals (phrases.total = 0); the offline-pack FILTERS drop 'phrases'
  (a stale request gets the honest 400); the offline-setup dropdown
  drops the option.
- The library: the «عبارت‌ها» tab is GONE — the legacy rows split by
  their own law: multi-word + dialogue lines join the اصطلاحات tab's
  rows; single-word lesson words (はい، いいえ…) browse under the
  واژگان tab as their own honest section («واژه‌های کاربردی درس» —
  generic rows, the same read-only list; the tab count carries both).
- Tests: `review-taxonomy-two-labels.test.ts` (11 NEW) — the space law
  on the owner's own examples, s-line → اصطلاح, the CONTENT AUDIT
  (every authored expression classifies واژه/اصطلاح — none
  unclassified, none «عبارت»), the romaji law (the word-form resolver
  never returns a Latin form; the registry term is はい never "hai"),
  the glyph-weight static laws (font-medium present; NO JaBlock carries
  font-black; the kana big glyphs + the trace slot medium).
  Updated old-law tests: review-unified-queue (kind map + the chrk-hai
  category/count), ja-typography (the hero glyph font-medium).
- Evidence: unit **2071/2071** (188 files) · tsc 0 · eslint clean.

## CP9 — the full regression + the REAL-browser offline walk + the sync round-trip (2026-12-24) — DONE

- **THE REGRESSION at this head**: unit **2146/2146** (199 files, incl. the
  NEW offline-latch law below) · PG18 integration **132 passed + 8 skipped**
  (port-5433 portable PG18, `hanaso_runtime_qa`) · tsc **0 errors** · eslint
  clean on every touched file.
- **THE E2E BATTERY** (`scripts/cp9-e2e-battery.py`, evidence
  `evidence/cp9/cp9-e2e.json` + screenshots `download/cp9-e2e/`), a real
  390×844 headless-Chrome journey on the production build (PORT 3100):
  - **PHASE A — the CP7/CP8 session laws (9/9)**: register → the vocab
    station walked via the real station API → the hub backfill enrolls →
    no «عبارت» label anywhere → /review/phrases 301s to /review/idiom →
    the all-runner session: first card دوباره, the rest خوب → the honest
    WAITING STATE (countdown + «الان جلو برو», never «مرور تمام شد») →
    «الان جلو برو» reload rebuilds the session → the Again'd card SERVES
    AGAIN with the «جلوتر از موعد» badge.
  - **PHASE B — the offline walk + the sync round-trip (22/22)**:
    1. **The FRONTIER-DRIVEN journey** (no hardcoded station list): loop
       `GET /api/curriculum/lesson-pack?count=1` and walk every returned
       station via the real station API (the pack's own answer key grades
       each exercise, `complete` with taskCompleted) — when a chapter
       drains, pass its MASTERY GATE the way a learner does (the
       per-question grade action's post-answer feedback reveals the key —
       CP-4's own law — then the full submission). **80 stations walked,
       both kana gates passed** (kana-foundation-01 + kana-expansion-01)
       → the frontier serves `stn-fm01-23-kanji`.
    2. **The download via the app's own door**: /review → the offline
       manager's door (`data-offline-door-open`) → the frontier list
       (incl. کانجی 人) → the download button → the pack lands in
       IndexedDB **with its CP-3 answer key** (4 entries) + assets.
    3. **CDP OFFLINE** → `/offline` hub renders «درس‌های آماده» (SW-served)
       → the kanji lesson opens → the SAME StationRunner renders.
    4. **The FULL UI walk** (every block, real clicks): the kanji-card →
       the 4 exercises answered with the PACK'S OWN KEY (radio +
       «بررسی پاسخ», offline-graded byte-equal, provisional) → the
       example-set → **the WRITING card**: intro pass → «شروع تمرین
       نوشتن» → GUIDED trace (both 人 strokes drawn + accepted) → FREE
       recall (drawn again) → auto-advance → the wrap-up → **the honest
       offline completion panel «درس را تا انتها رفتی!»** (nothing
       faked as completed — the queue holds it).
    5. **The queue in IndexedDB**: progress anchors + 4 grade events +
       the one completion — captured by reading the `walks` store
       in-page.
    6. **The OFFLINE reload keeps everything** (nothing lost; the
       re-entered walk honestly appends a fresh progress anchor) + the
       hub still lists the lesson.
    7. **Back ONLINE → the sync engine replays**: the queue drains to 0.
    8. **The exactly-once PG proof**: `app.station_client_events` gained
       EXACTLY the captured IDB grade ids (byte-for-byte set match,
       zero duplicates, zero missing) · `app.station_progress` = the
       kanji station **completed** · `app.kanji_srs_cards` = exactly ONE
       kj-4eba card enrolled at this station.
- **A REAL PRODUCT BUG found by the browser (fixed + law-pinned)**: the
  CP-3 offline-with-key grade path returned WITHOUT releasing the
  busy/gradingRef latches the online path releases in its `finally` —
  the FIRST offline exercise graded fine, then every exercise after it
  kept «بررسی پاسخ» permanently disabled (busy=true) and the grade
  handler no-oped (gradingRef) — a multi-exercise offline block died
  mid-block. Fix: release both latches exactly like the online finally
  (`exercise-session.tsx`); regression law:
  `tests/unit/ui/exercise-offline-latch.test.tsx` (the next question
  stays answerable + the second grade event really fires).
- Harness notes (the honest record): the writing surface is an **SVG**
  (`[data-writing-canvas]`, pointer events — NOT a `<canvas>` tag); a
  rebuilt server does NOT invalidate a persistent profile's SW cache
  (unregister + caches.delete, then an online reload re-scrapes the new
  shell — `scripts/cp9-sw-reset.py`); a resumed walk starts mid-station,
  so the battery matches questions by their VISIBLE OPTION SET, never by
  position.
