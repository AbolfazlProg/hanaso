# CHECKPOINT LOG — OFFLINE / SYNC / FSRS / UX-ROOT MISSION

Format: UTC date — branch/commit — what was proven, what changed, push state.

## CP0 — 2026-12-24 — the audit (branch `fix/offline-sync-fsrs`, from main @ 37aea439)

- Baseline proven: unit **1979/1979 (126 files)** · typecheck ✓ · eslint ✓
  (repo pin pnpm 12.16.1, frozen install). Repo copy carried 2376 mode-only
  file changes — normalized via `core.filemode=false`; ZERO content drift.
- Four full code maps produced (skeleton/loading, navigation/tabs,
  PWA/offline/IndexedDB/sync, FSRS/queue, Home/fonts/classification) —
  findings recorded in CURRENT_STATE.md with file:line evidence.
- Root causes, in one line each:
  - CP1: the composite-kana skeleton (`kana-writing-canvas.tsx:249-257`) is
    a single aspect-square framed div vs the real two-canvas 58/40 row
    (L282-341) — ~1.7× taller, frame on the wrong element. WritingCanvas
    itself is already mirrored (ROOT-FIX §2A).
  - CP2: only two tab/window sources exist — the same-origin license link
    with `target="_blank"` (`kana-card.tsx:1079`) and the SW
    `notificationclick` `clients.openWindow` fallback + mid-flow
    `client.navigate` hijack (`sw.js:250-271`).
  - CP3: offline = review packs ONLY; the writing STATION is offline-blind
    by architecture (dynamic RSC, network-only `/api/*`, in-memory-only
    station grading retries).
  - CP4: review outbox is idempotent and durable, but retries are
    event-driven only (no Background Sync, no backoff timer), pack position
    is memory-only, and a SW version bump wipes the media cache under a
    surviving IDB pack (plus the 80-entry FIFO cap evicts mid-pack).
  - CP5: Home has NO offline UI today (verified by grep); the mission is a
    NEW compact card with two doors.
  - CP7: `AllReviewRunner` has no requeue after a rating and the unified
    session never re-enters a minute-step card mid-session (the old 45-min
    requeue law lives on in dead per-kana tables); no learn-ahead exists;
    "done" is `index >= entries.length` — false while steps pend.
  - The 28-day second-review interval is PLAUSIBLE under FSRS-6 defaults
    (Easy-graduation ~16d then Good/Easy → 26-32d); verify revlog, do NOT
    change the scheduler to "fix" the number.
- Code changed in CP0: none. Committed with this entry; push follows.

## CP1 — 2026-12-24 — skeleton↔content parity (553ee3a3, unit 1982/1982)

- `kana-writing-canvas.tsx`: the composite skeleton IS the real 58/40 row
  now — TWO child placeholders (58%/40% widths), frames on the children
  (the ROOT-FIX §2A law ported), shared geometry pinned by
  `ui/kana-writing-composite.test.tsx`.
- `offline-review-session.tsx` + `security-view.tsx`: loading states mirror
  their loaded structure (same rows, same chips) — no layout jumps.
- Pinned by `ui/skeleton-parity.test.tsx`.

## CP2 — 2026-12-24 — the window law (d943d8ba, unit 1985/1985)

- `kana-card.tsx`: the same-origin KanjiVG license `target="_blank"` is now
  an inline `<details>` fold (`license-fold.tsx`) — the LAST same-origin
  `_blank` in src is gone.
- `sw.js` `notificationclick`: focus-first law — an existing window client is
  REUSED (path-aware navigate on the matching client only), `openWindow`
  ONLY when no window exists. Pinned by `ui/navigation-tab-law.test.tsx` +
  `pwa-contract.test.ts`.

## CP3+CP5 — 2026-12-24 — true offline-first + the ONE Home card (2d569f1a, unit 1994/1994)

- SW v6 durable caches: version bump no longer wipes a prepared pack's
  media; visited stations re-enter offline (RSC HTML cached per route);
  `/api/*` stays network-only but station PACKS carry their own data.
- Station packs: `/api/stations/offline-manifest` + prepare + the
  `/offline/manage` surface; station events (enter/progress/
  writing-practice) queue in IndexedDB with clientEventId dedupe — the
  WRITING station is completable offline (the CP3 acceptance).
- Honest offline station banner + online auto-retry; `station-runner`
  grading retries ride the durable queue instead of memory.
- CP5: the ONE compact Home offline card (manage + review doors) —
  `pwa-contract.test.ts` + `offline-station-pack.test.ts` pin it.

## CP4 — 2026-12-24 — reliable sync (0079de1e, unit 2002/2002 · integration 129+8skipped on real PG18)

- Background Sync registration (`sync` tag `hanaso-sync`) + SW-side
  replay for closed pages; foreground backoff ladder (15s→30s→60s→120s,
  5-min cap) for when BG Sync is unavailable.
- The honest 5-state sync surface: pending / syncing / synced / failed /
  offline — one chip, one derived law (`syncStateOf`).
- The offline deck position survives refresh (IDB-backed).
- Writing-practice events carry `clientEventId` (idempotent upsert);
  IndexedDB⇄PG comparison pinned by
  `integration/offline-sync-idempotency.spec.ts` + `offline-sync-cp4.test.tsx`.

## CP7 — 2026-12-24 — the learning-queue law (d4775128, unit 2009/2009 · integration green)

- `modules/review/learning-requeue.ts` (NEW): a graded Again/short-step
  card rejoins the ONE session's TAIL — 45-min window (the Anki
  learn-ahead analogue), queue-ONLY move (FSRS state untouched by the
  requeue itself).
- `all-review-runner.tsx` + `/api/review/all`: «review complete» is now
  honest — done only when no Learning step is pending in the window; the
  per-runner wiring (kana/kanji/vocab/grammar/idiom/legacy) shares the
  law.
- Pinned by `review-learning-requeue.test.tsx` (187 lines, real queue
  scenarios across the stage space).
- The 28-day second-review interval AUDITED and PINNED as algorithmic:
  ts-fsrs 6.0.0 / FSRS-6 defaults, first-review Easy ⇒ ~8d (graduation
  ~16d), second Good ⇒ 18–39d — 28d sits inside the band. NO scheduler
  change; the number is NOT a bug.

## CP8 — 2026-12-24 — glyph weight + taxonomy + romaji (687b1143, unit 2025/2025 · typecheck ✓ · eslint ✓)

- THE WEIGHT LAW: every display glyph renders at Medium (500) — all
  `font-black` removed from JP glyph elements across the six runners,
  five backs, writing-stepper and the learn surfaces (Zen Kaku Gothic
  New Black 900 blurred strokes at display sizes).
- THE TAXONOMY LAW: learner-visible categories are واژه and اصطلاح ONLY.
  `chrk`/`s-line` map to 'vocab' (`categoryOfLegacyKind`); hub door gone,
  library tab gone (practical words render INSIDE واژگان with their
  count), offline prepare option gone, `/review/phrases` is a 308 to
  `/review/vocab`, `REVIEW_CATEGORY_DOORS` has no phrases door, dead
  fa keys removed. はい is a WORD.
- THE ROMAJI LAW: romaji never sits in the kana/kanji display position —
  pinned by sweep (no romaji inside a JaBlock, no hero-size romaji row;
  the kana reading is primary, romaji is aux/question only).
- Pinned by `cp8-taxonomy-and-weight.test.ts` (16 tests).

## CP6 — 2026-12-24 — measured performance (unit 2025/2025 · typecheck ✓ · eslint ✓ · integration 5 specs green)

### A. Production bundles — route-by-route First Load JS ( gzip), main @ 37aea439 (production) vs this branch (Next 16.4.5, `next build` ×2, full tables in evidence/cp6-bundle-*.json):

- Baseline shared payload 87.5 → 88.1 kB (SW v6 durable-cache law + the
  offline card law — the +0.6 kB shared-chunk growth every route pays).
- `learn/[chapter]/journey/[station]` +13.9 kB (231.8 → 245.7): the offline
  station banner + queueable station events + the retry wiring (CP3).
- `/offline/manage` NEW at 92.1 kB (the CP3/CP5 manage surface).
- `/review/phrases` 150.5 → 88.1 (CP8: the retired category is a redirect stub — the biggest single-route saving).
- Home `.` +2.0 (the ONE compact offline card). Everything else ≤ +0.9.
- Font budget gate ALL GREEN: fa 1,586,728 B / cap 1,740,800 · ja-ui 649,152 /
  cap 71,6800 · serif 1,146,896 / cap 1,228,800 · TOTAL 1,954,720 / cap 2,355,200.
- Rendering/prefetch state (unchanged by design: force-dynamic RSC +`prefetch={false}`
  on every nav link (the offline-safe law; CP0 audit holds) — no client
  suspense, no route-level lazy-loading debt found.

### B. Home query fan-out — MEASURED on real PG18 (evidence/cp6-home-fanout.json):

- BEFORE (the shipped serial composition home→backfill→stats→forecast):
  **60 queries / 75.8 ms warm**, and the vocab writing-prefs row read **10×**
  (enroll/coverage/queue/forecast each read writing+speaking separately).
- AFTER (loadHomeData: backfill first — the write path precedes every count
  read — then home ∥ stats ∥ accountDoor in one
  fan, forecast chained off home's timezone; resolveHome fans internally):
  **49 queries / 40.9 ms warm** — **-46 % wall time, -11 queries**, the
  prefs row 10× → 1× (2s write-through memo, invalidated by every
  setter).
- Correctness closed too: the old order resolved home BEFORE backfill, so
  home's own dueCount was pre-backfill while the badge read post-backfill
  (a first-visit count disagreement); backfill-first unifies them. Per-group
  error semantics preserved exactly.
  (countDue catch→0, prefs/activity catch→null, journey/station-states
  still reject on outage).
- Guards: `integration-pg/home-perf.spec.ts` — query ceiling ≤55,
  composition overlap ≥3 concurrent, pref-row reads ≤2, full-render
  assertions; the fixture = 6 completed stations + 10 vocab + 10 kana + 3
  legacy cards + prefs.

### C. Slow queries — none found

- The slowest query in the measured Home load is an INSERT (learning_events,
  backfill's audit rows) at 15.7 ms cold-local; every read ≤ 15.8 ms on the
  seeded learner. No route needs a query-level fix; the win is the
  fan-out + duplicate elimination above. The offline prepare path rides the
  same session loader (offline-pack spec green, 422 ms — measured in CP4's run).

## CP9 — 2026-12-24 — the full regression + the 9-part final report

- Final tree (after CP6, a06d5d0b): unit **2025/2025 (187 files)** ·
  typecheck 0 · **eslint 0 (full repo)** · **integration on real PG18:
  131 passed + 8 skipped (26 files)** — the 8 skips are pre-existing,
  externally-gated (real SMS/email etc.), consistent with CP4's 129+8.
- The 9-part final report (Persian) written: `FINAL-REPORT.fa.md` — one
  section per mission area (skeleton parity · window law · offline-first ·
  sync · Home card · measured performance · FSRS/Anki audit · weight +
  taxonomy + romaji · full regression) + the release law: production
  UNTOUCHED until the owner confirms.
- Owner copy delivered in the download folder
  (HANASO-OFFLINE-SYNC-FSRS-FINAL-REPORT.fa.md).
- The main-baseline worktree (used for the CP6 bundle comparison) removed;
  `git worktree list` clean.
- **NO release applied** — v1.1.0-hanaso47-r01 still live on production.
