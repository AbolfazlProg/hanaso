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

- Background Sync registration (`sync` tag `hanaso-outbox`) + SW-side
  replay for closed pages; foreground backoff ladder (5s/15s/60s/5min,
  jitter) for when BG Sync is unavailable.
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
