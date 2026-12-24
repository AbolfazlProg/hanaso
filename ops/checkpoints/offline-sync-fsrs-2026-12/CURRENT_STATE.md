# OFFLINE / SYNC / FSRS / UX-ROOT MISSION — CURRENT STATE (2026-12-24)

> Single source of truth for the offline-first + sync-reliability + FSRS/Anki
> audit + UX root-fix mission (owner order 2026-12-24). If a session is
> interrupted, read THIS file first, then CHECKPOINT_LOG.md, and resume from
> `## Next step`.

## Mission (short) — checkpoint order

- CP0 audit: reproduce + root-cause every reported problem; record git/test
  status; commit the checkpoint. **DONE** (d5321c60).
- CP1 skeleton↔content parity (no layout jump, shared structure).
  **DONE** (553ee3a3).
- CP2 in-site navigation never spawns tabs/windows (only external links may).
  **DONE** (d943d8ba).
- CP3 true offline-first for every station type — Writing included.
  **DONE** (2d569f1a, together with CP5).
- CP4 reliable sync (IndexedDB outbox, idempotent replay, 5-state UI, backoff).
  **DONE** (0079de1e).
- CP5 Home: ONE compact offline card (manage + review doors). **DONE** (2d569f1a).
- CP6 measured performance (before/after numbers, no fire-and-forget saves).
  **PENDING — the next step.**
- CP7 FSRS/Anki audit (Learning/Relearning queue loop, learn-ahead, honest
  "session complete") — PRESERVE the architecture law: one Main Review Item +
  one FSRS schedule per concept; facets never independent cards; only
  Again/Hard/Good/Easy touch FSRS; Skip/Refresh never do. **DONE** (d4775128).
- CP8 kanji weight → Regular/Medium; learner-visible category only
  «واژه»/«اصطلاح»; はい misclassification; romaji never replaces kana/kanji.
  **DONE** (687b1143).
- CP9 full regression + the 9-part final report. **No release apply before the
  report is confirmed.**

## Baseline (CP0 audit, 2026-12-24)

- Branch `fix/offline-sync-fsrs` from main @ 37aea439 (production
  `1.1.0-hanaso47-r01` healthy — the FINAL-QUALITY mission, all live).
- Unit **1979/1979 (126 files)** · typecheck ✓ · eslint ✓ (pnpm 12.16.1,
  frozen lockfile — the repo's own `packageManager` pin).
- Repo hygiene: the sandbox copy showed 2376 mode-only changes (644→755);
  `core.filemode=false` — status clean, zero content drift vs main.

## Root causes found (each traced in code, not assumed)

### CP-1 — Skeleton vs real layout: ONE mismatch remains

- `WritingCanvas` (single glyph) ALREADY mirrors (ROOT-FIX §2A, Issue #247:
  same `<svg>`, same classes, same fit-aware style law — zero shift).
- **`KanaWritingCanvas` composite does NOT** (`kana-writing-canvas.tsx`):
  skeleton (L249–257) is ONE `aspect-square` framed div (height = width) while
  the real row (L282–341) is TWO canvases at 58%+40% widths (height ≈ 58% of
  width) → skeleton ~1.7× taller → visible jump when stroke data lands; the
  frame styling sits on the wrong element (container vs children). This is
  exactly the "old width-driven div" pattern ROOT-FIX §2A deleted from
  `writing-canvas.tsx` — the composite never got the port.
- Everything else on Home/Lesson/Station/Review/Stats/Settings is either a
  mirrored svg skeleton or a deliberate anti-flash text state; there are no
  `loading.tsx` routes and no Suspense by design (force-dynamic RSC + honest
  states).

### CP-2 — Extra tabs/windows: exactly TWO sources (exhaustive grep)

1. `kana-card.tsx:1076–1083` — the KanjiVG license link is the ONLY
   `target="_blank"` in src — and it points to a SAME-ORIGIN path
   (`/writing-data/licenses/README-KanjiVG.md`), so it violates the law
   "in-site stays in this window". In the installed standalone PWA it rips
   open an external browser window.
2. `sw.js:250–271` (`notificationclick`) — when no window client matches the
   origin, `clients.openWindow(url)` spawns a new window; AND when a client
   DOES match, `client.url !== origin + url` is an exact-string compare that
   is almost always true (query strings) → `client.navigate(url)` hijacks the
   learner's current page mid-flow.
- Everything else is same-tab (all `site-nav` links are `prefetch={false}`
  Links with no target; router.push everywhere; zero `window.open` in src).

### CP-3 — Writing offline: an architectural blind spot, not a bug

- The offline module (`src/modules/offline/*`) manages REVIEW PACKS ONLY
  (`/api/review/offline-pack` snapshot + asset prefetch into the SW media
  cache). Writing REVIEW cards (kana glyph, kanji/vocab writing facets) ARE
  covered — stroke JSONs prefetched.
- The writing STATION (curriculum `/learn/.../journey/[station]` with
  WritingCanvas practice) is offline-blind by architecture: station pages are
  `force-dynamic` RSCs never precached; `/api/*` is network-only by SW law;
  `gradeBlock`/`complete` retry is in-memory only (`station-runner.tsx`
  L977–1006) and dies on refresh; `recordWritingPractice` is silently
  dropped offline. Station walk position lives in localStorage snapshots —
  refresh-safe, restart-safe — but the station page itself won't load
  offline, so it's moot.

### CP-4 — Sync: reviews are safe; stations aren't; retries are event-driven only

- Reviews offline → IndexedDB `pending` (keyed by idempotent
  `clientReviewId`), replayed verbatim, deleted ONLY on 2xx+ok — the replay
  converges to `duplicate` on the server. This part is sound.
- Gaps: (1) no Background Sync registration and NO retry timer/backoff —
  sync fires only on engine mount / `online` event / manual button; a failed
  replay sets `lastError` and waits for the next event; (2) concurrent
  invocations possible (offline-auto + session page + manual) — server
  idempotency is the only guard; (3) pack position is in-memory only — a
  refresh restarts the offline deck from card 0; (4) SW `VERSION` bump wipes
  the media cache while the IDB pack survives → a "prepared" pack silently
  loses its audio/stroke assets after every deploy until re-prepared;
  (5) 80-entry FIFO media cap — one 50-card pack can exceed it (m4a+opus =
  2 entries per audio) → silent eviction mid-pack.
- 5-state sync surface does not exist yet (pending/syncing/synced/failed/
  offline is only implied by `lastError` + count).

### CP-5 — Home offline card: NOTHING exists on Home today

- Verified: `src/app/page.tsx` renders zero offline UI (grep: no match).
  The offline surfaces are the `/review` hub's big `OfflineReviewSetup`
  (~320–420px: mode radios + status rows + filter + buttons) and the
  settings' `OfflineModeSettings`. The mission = ONE compact Home card with
  two doors («مدیریت محتوای آفلاین» / «مرور آفلاین»).

### CP-6 — Performance: no measured numbers exist yet

- No baseline artifact; `prefetch={false}` on ALL nav links (safe offline,
  but zero prefetch); fonts budget-gated (2.3MB total law). Bundle sizes,
  API fan-out on Home, and save-path blocking need measuring (CP6 will
  produce before/after numbers).

### CP-7 — Again → card vanishes; "complete" is a lie; 28 days is PLAUSIBLE

- The queue engine law is sound (one entry per primary item; due gate
  `buildModeQueue` L519 `dueMs > now → continue`; only `applyModeReview`
  writes FSRS; skip = queue-only splice — the architecture constraint HOLDS
  today).
- **The bug**: after a rating, `AllReviewRunner.advance()` (L186–213) only
  index++es; the unified session (`review_all_sessions`) has NO requeue —
  the old per-kana sessions HAD one (`kana-srs/store.ts` L825–839:
  `due - now <= 45min → requeue`, pinned by `kana-review-v9.test.ts` §A)
  but since the ONE-session reform those writes go to dead tables. When the
  local slice runs out, `done` (L331) shows «همهٔ کارت‌های امروز مرور
  شده‌اند» while a Learning card's +1..10 min step is still pending —
  false completion. On refresh the strict due gate hides the card until its
  step instant passes AND a rebuild happens.
- **No learn-ahead exists** (grep: 0) — Anki serves Learning cards up to
  20 min early; ours never does, so nothing re-enters mid-session.
- **ts-fsrs 6.0.0, FSRS-6 defaults** (w = 21 default weights, retention
  0.9, fuzz off, steps 1m/10m, relearning 10m; profiles clamp 0.80–0.98).
  **The 28-day second-review interval is ALGORITHMICALLY PLAUSIBLE** — first
  review Easy ⇒ ~16d graduation; second review Good/Easy ⇒ 26–32d interval.
  Verdict: verify the learner's revlog rating sequence, but NO scheduler
  bug is required to explain it. DO NOT "fix" the number.

### CP-8 — Kanji weight + classification

- Review cards render glyphs at Zen Kaku Gothic New **Black 900**
  (`font-black` in vocab/kanji/kana/idiom/grammar runners + backs — the
  DD-084 poster law); learn cards render the same glyphs at Bold 700.
  Files/weights shipped: Zen Kaku 400/500/700/900. Mission: Regular/Medium
  for the big glyphs.
- はい: authored as an **ExpressionItem** (`chapter-fm01.items.ts:453–463`,
  `chrk-hai`, kind `chrk`) → learner-visible «عبارت کاربردی» / «عبارت‌ها».
  The label follows the FSRS KIND, not linguistics. Mission: learner-visible
  taxonomy = «واژه» / «اصطلاح» only (internal kinds stay internal).
- Romaji: not shown in place of kana/kanji on review cards (translit lives
  in its own surface); CP8 will sweep all glyph positions to prove it.

## Test data policy

QA users may be reset/re-seeded; production data untouched; official release
path only (GitHub Actions → GHCR → HTTPS apply); no SSH.

## Progress after CP8 (all committed + pushed to origin/fix/offline-sync-fsrs)

- CP0 d5321c60 · CP1 553ee3a3 · CP2 d943d8ba · CP3+CP5 2d569f1a ·
  CP4 0079de1e · CP7 d4775128 · CP8 687b1143.
- Full unit suite after CP8: **2025/2025 (187 files)** · typecheck ✓ ·
  eslint ✓ (the CP8 law suite: `cp8-taxonomy-and-weight.test.ts`, 16 tests).
- The CP6 baseline numbers are still UNMEASURED (bundle sizes, Home API
  fan-out, save-path timing, prefetch state, font budget check).

## Next step

CP6 — produce the measured performance numbers:
1. Production bundle measurement (`next build` → route-by-route First Load
   JS vs the baseline; `check:fonts` budget gate).
2. Home API fan-out audit (parallel vs serial awaits in `page.tsx` +
   `resolveReviewStats`; fix any serial waterfall that shows in numbers).
3. The offline prepare path timing (50-card pack) and the SW cache sizes.
4. Slow-query check on the review session loader (pinned PG18, if the
   integration harness is available).
Then CP9: full regression (unit + integration + typecheck + lint) and the
9-part final report (Persian, in ops/checkpoints/…/FINAL-REPORT.fa.md + the
owner's download copy). NO release apply before the report is confirmed.
