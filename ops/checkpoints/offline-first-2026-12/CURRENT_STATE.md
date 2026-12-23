# OFFLINE-FIRST MISSION — CURRENT STATE (2026-12-23)

> Single source of truth for the "Offline-First Experience, Mobile
> Navigation & Loading System" mission (owner order 2026-12-23). If a
> session is interrupted, read THIS file first, then CHECKPOINT_LOG.md,
> and resume from `## Next step`.

## Mission (short) — checkpoint order

- CP0 THIS FILE — the baseline audit (nothing rebuilt before it is read)
- CP1 Real whole-site offline: offline App Shell, account state kept,
  automatic future-lesson pre-download, coexistence with the EXISTING
  offline review engine (no rebuild of Review Queue / FSRS / Facet
  Selector / Sync).
- CP2 The three modes with real behavioral differences + storage
  management (usage / quota / no duplicate downloads / safe cleanup).
- CP3 Real offline sync (the sensitive checkpoint): locally persisted
  ratings, unique idempotency key per event, replay never double-applies,
  per-item ordering, PG the final authority, FORCED real-device-style
  offline tests in all three modes.
- CP4 The header status dot: green = reachable, red/grey = unreachable,
  amber = reconnecting / pending sync — online/offline events + a light
  health probe (never navigator.onLine alone, never over-polling),
  tooltip + accessible text, sync state never confused with connection.
- CP5 The mobile back fix: internal back steps inward, the home page's
  first back shows «برای خروج دوباره بازگشت را بزنید», the second back
  inside ~2s exits the installed app, NEVER a logout, history API
  controlled (no loops).
- CP6 The offline review box redesign — UI ONLY, the three-mode behavior
  untouched.
- CP7 The daily-goal precision pass — the counting LAW is already live
  (FINAL-QUALITY CP-5, v47); this checkpoint covers the message laws
  (queue exhausted, new user with no due cards, same-day reactivation).
- CP8 The professional loading system: top progress bar + structural
  skeletons + offline honesty + reduced motion, no new libraries.
- CP9 The final audit with real-browser evidence per area.

## Baseline (CP0 audit, 2026-12-23)

- Branch: `fix/offline-first` from main @ 37aea439 (= origin/main; PR
  #315, the CI registry-race fix). Production runs
  `1.1.0-hanaso47-r01 @ 5db05bc9` (FINAL QUALITY live, nothing pending —
  verified from `ops/checkpoints/final-quality-2026-12/CURRENT_STATE.md`
  + tag `v1.1.0-hanaso47-r01`).
- Fresh regression at this head, re-run in THIS sandbox session:
  unit **1979/1979** · PG18 integration **127 passed + 8 skipped**.
- Environment repaired after the sandbox recycle (recorded so the next
  session does not re-diagnose): PG18 data directory had lost its empty
  sub-directories (`pg_notify`, `pg_logical/snapshots|mappings`,
  `pg_stat*`, `pg_tblspc`, …) — recreated, server started on 5433;
  `node_modules` re-linked via `pnpm install --frozen-lockfile` (6.8s,
  store intact); pnpm via `corepack` (repo pins 12.16.1).
- `git config core.fileMode false` — the recycled filesystem marks every
  file 0755; the mode noise is not a real change and is ignored locally.

## What is ALREADY REAL and must be KEPT (never rebuilt)

1. **Service worker `public/sw.js` v5** — precaches `/offline`,
   `/review/offline`, manifest, icons + the hashed chunks those two
   shells reference (scraped at install); same-origin GET navigation is
   network-first with per-URL cache fallback then the offline shell;
   `/_next/static` + `/icons` cache-first; `/audio/*` + `/writing-data/*`
   stale-while-revalidate bounded at 80 entries with the v5 range guard
   (ranged media passes through cold, warm full entries answer ranges);
   **`/api/*` is NEVER cached** (user data + auth network-only);
   `SKIP_WAITING` only through the explicit update bar; the activate
   step rebuilds the shell if the browser evicted it.
2. **PWA install runtime** (`src/components/pwa/pwa-client.tsx`): SW
   registration (production), `beforeinstallprompt` capture, the QUIET
   install offer policy (`src/modules/pwa/policy.ts` — online, not
   standalone, 7-day dismissal cooldown, never over a review/auth
   surface), and the explicit-tap update bar. Manifest is fa/RTL
   standalone with `/review` + `/learn` shortcuts.
3. **The offline review ENGINE** (`src/modules/offline/**`, Phase-3
   CP-2 + FINAL-UX CP-6): three real modes (`auto` default / `manual` /
   `off` — `mode.ts`, persisted in `app.learner_prefs.offline_mode`
   migration 0025 + localStorage mirror), IndexedDB `hanaso-offline`
   (`packs` + `pending`), the prepare door (`prepare.ts`: fetch the SAME
   session view via `GET /api/review/offline-pack`, save, prefetch ONLY
   missing card assets, quota/network/unknown honest classification),
   the sync engine (`reviews.ts`: replay verbatim, an op is deleted ONLY
   after 2xx+ok, sync alive in every mode), `offlineFetch` (queue on
   network-failure with the SAME `clientReviewId` idempotency key,
   synthetic 200 + ts-fsrs local PREVIEW that is never persisted/sent),
   and the asset list helper (`assets.ts`). Auto engine mounted in the
   root layout (`components/offline/offline-auto.tsx`: prepare when
   auto+online+not-yet-this-session; sync on mount+online in every
   mode).
4. **The daily-goal counting LAW** (FINAL-QUALITY CP-5, live on v47):
   `activity.todayGoalItems` — TODAY's UNIQUE primary items whose
   post-review due LEFT the learner's local day, deduped on primary-item
   identity (kana dimension / vocab facet are NOT identity), derived on
   read under the learner's tz; the raw press count stays the separate
   honest `todayReviews`.
5. **Walk persistence** (`src/modules/curriculum/walk-persistence.ts`):
   granular localStorage snapshots + the server resume anchor — the
   station walk survives reload/exit at every step.
6. **Reduced-motion infrastructure** (mature): `data-reduced-motion`
   pre-paint script, token zeroing, global kill switch, per-component
   blocks — any new loading UI plugs straight in.
7. **Session safety already law**: sessions are revoked only by explicit
   POST; the SW never touches `/api/*`; no secret ever enters a public
   cache (verified: the only SW-cached surfaces are static shells/assets
   and `no-store` API data never passes through `caches`).

## Real problems found (CP0 evidence, file:line) → the CP that owns each

- **G1 [CP1] No offline LESSON access.** Every learn page is a server
  component (RSC) reading static content + DB progress
  (`src/app/learn/[chapter]/journey/[station]/page.tsx:50`), the SW
  precaches only the two offline shells (`public/sw.js:24-35`), so an
  offline navigation to a lesson URL falls through to the GENERIC
  offline page (`sw.js:141-153`). There is no lesson-pack API; the
  answer-stripped client payload exists only inside the RSC props.
- **G2 [CP1] No local valid data on the home/learn surfaces.** They are
  `force-dynamic` RSC; offline the learner gets the generic shell, not
  "the last good local data with an honest offline state".
- **G3 [CP1/CP3 — cross-user, sensitive] IndexedDB is browser-scoped,
  NOT learner-scoped.** `packs`/`pending` carry no userId
  (`src/modules/offline/types.ts:19-43`), logout clears nothing
  (`src/app/settings/security/security-view.tsx:202-213`), and a queued
  op replays under whatever session is current (`reviews.ts:118-124`).
  The task law: no user-data mixing, and an explicit logout must NOT
  drop unsynced events — so the fix is user-keying + keeping pending
  alive across logout, never a blind wipe.
- **G4 [CP2] Manual mode has no per-lesson download surface** (the
  offline box is review-only: filter select + prepare; no lesson
  download button, no size display, no storage manager view —
  `src/app/review/offline-setup.tsx:213-261`).
- **G5 [CP4] The header dot is a decorative brand mark** —
  `src/components/site-nav.tsx:103` (`aria-hidden`, `bg-shu`, no state,
  no tooltip, no accessible text; the mobile bottom bar has no dot at
  all). Connection truth exists only as scattered `navigator.onLine`
  reads; no client health probe anywhere.
- **G6 [CP5] ZERO back/history handling.** No `popstate`/`beforeunload`
  listeners, no history seeding, no double-back exit, no exit toast
  anywhere in `src/**`; `router.back()` is never called; the ONLY
  History API use is a cosmetic `replaceState` in
  `src/components/curriculum/section-journey.tsx:362`. On the first
  history entry the Android back gesture exits the PWA silently.
  (Back does NOT logout today — the logout illusion was the v47 fix.)
- **G7 [CP6] The offline box UI needs the redesign** (spacing, height,
  control hierarchy, storage compactness, sync clarity) across
  `offline-setup.tsx`, `offline-mode-settings.tsx`,
  `offline-review-session.tsx` — behavior and every `data-*` hook +
  radiogroup semantics must stay intact.
- **G8 [CP7] Daily-goal MESSAGE gaps** (the law itself is done): no
  queue-exhausted positive message («مرورهای آماده امروز را انجام
  دادی» — grep zero hits), no new-user-no-due-cards neutral message
  law, no same-day reactivation copy; the bar already stays honest
  (<100% when the queue is exhausted).
- **G9 [CP8] The loading system is route-level-empty.** Zero
  `loading.tsx` files in the whole app, no top progress bar, no route
  skeletons (only the two writing-canvas shimmers), and the nav links
  set `prefetch={false}` (`site-nav.tsx:118,139,178,232`), which makes
  the missing feedback visible. Note: the task names `/cards` and
  `/reader` — the real routes are `/library` and (no reader route
  exists); CP8 covers the REAL main routes.
- **G10 [CP2] No storage manager** (usage/quota exists via
  `prepare.ts:98` `storageEstimate()` but is shown only as one status
  line; no browser-limit honesty, no safe-cleanup-with-confirmation
  surface).
- **G11 [CP2, minor] The offline mode's server copy is write-only**
  (the settings box hydrates from localStorage; the server-persisted
  pref is never read back on a fresh device).

## Design law carried into every CP

- PG is the final authority; the server FSRS is the single scheduler;
  local FSRS is preview-only. Offline lesson grading queues answers
  and replays them through the SAME endpoints with idempotency keys
  (the answer keys never ship to the client — SKL-013 stays law).
- Lesson content for offline packs must come from a pack API that
  mirrors the study gate (`requireLearner`-style 401, like
  `/api/review/offline-pack`), answer-stripped exactly like the RSC
  payload. Draft chapters (YAML previews) are never packable.
- Next-lesson resolution rides `nextStationSlug` /
  `resolveLearnerJourney()` — the pre-download order comes from the
  real learning path, never a guess.
- No new runtime libraries (no React Query / NProgress / idb-keyval):
  the dependency-free modules + SW pattern continues.
- Every checkpoint: changes + that stage's tests + its own commit +
  these two docs updated + immediate push + SHA recorded here. Push
  unavailable → timestamped backup inside the project, pushed on
  restore. No secrets in checkpoints. Production only via GitHub
  Actions + GHCR + HTTPS artifact; NO direct SSH.

## Test data policy

QA users may be reset/re-seeded; production data untouched; builds run
in the sandbox / GitHub Actions.

## CP1 status (2026-12-23) — DONE

**What shipped (the real whole-site offline foundation):**

1. **ONE shared composer** — `src/modules/curriculum/station-payload.ts`:
   `composeStationRunnerData()` extracted verbatim from the station page; the
   online page and the pack API now compose the SAME answer-stripped payload
   (SKL-013 pinned by a JSON-parity unit test). `collectStationAssetUrls()`
   lists exactly the lesson's real static assets.
2. **`GET /api/curriculum/lesson-pack`** — the study-gate law enforced
   (account or owner-preview; a signed GUEST identity is 401
   `lesson-pack/no_account` — pre-download happens after an online LOGIN);
   the frontier comes from `resolveLearnerJourney` + `resolveJourney` (the
   SAME resolver the home/map use — completed/locked/optional stations are
   never packed; draft chapters never packable); `?count` bounded 1..2;
   `no-store`.
3. **IndexedDB v2 — learner scoping (G3 closed)**: `hanaso-offline` v2 adds
   the `lessons` store and rekeys `packs`/`pending` under
   `${learnerId}:…` keys. The v1→v2 migration PRESERVES every record under
   the `legacy` scope (verified live in the browser: a legacy pending op
   survived with its clientReviewId intact). Pending ops replay ONLY under
   their own learner's session; legacy ops keep today's semantics (replay
   under the current session — never dropped). Replay is now chronological
   (`at`-sorted — CP-3's per-item ordering foundation). Explicit logout
   still deletes NOTHING (the task law).
4. **The lesson pre-download engine** — `components/offline/lesson-preloader.tsx`
   (root layout, beside the review engine): auto mode + online + once per
   browser session; skips fresh (<24h) packs (no duplicate downloads);
   prefetches EXACTLY `assetUrls` skipping what the SW cache already holds;
   the learner scope mirror (`hanaso.learnerId.v1`) rides the pack envelope.
   Honest frontier note: with the linear kana prerequisite chain the
   actionable set is ONE station at a time (locked = never pre-downloaded —
   the task law); branching chapters can pack two.
5. **`/learn/offline`** — a force-static shell (SW-precached, `○` in the
   build output) that reads `?c=&s=` packs from IndexedDB and renders the
   SAME StationRunner with the new `offline` prop.
6. **The honest offline degrade** (PART1-FIX-1's law stands — nothing is
   faked as graded/completed): no server-resume fetch, no enter/progress
   POSTs (the LOCAL walk snapshot owns the position — it survives reload
   offline and resumes online); grade/grade-block/hint/completion never
   attempt the dead network (no 3×backoff/12s-abort hangs — the
   no-infinite-loading law) and show the connection-specific copy
   («بررسی پاسخ به اینترنت نیاز دارد…»); the walk-end panel is the honest
   pending state («پیشرفتت روی همین دستگاه ذخیره شده…»).
7. **The offline hub** — `/offline` upgraded from a bare message to the
   local-truth home: pre-downloaded lessons (deep links), the review deck +
   pending sync count, honest needs-connection notes.
8. **SW v6** — `/learn/offline` precached; navigations match precached
   pages with `ignoreSearch` (the ?c=&s= coordinates — found and fixed by
   the REAL offline test); MEDIA_CACHE_MAX 80→200 (lesson audio shares the
   cache with the review deck).

**CP1 stage tests:** 11 lesson-pack route laws (auth/count/frontier/
path-movement/SKL-013/assets/draft/no-store/parity), 5 lesson-store laws
(scoping/TTL/delete), 3 new sync-engine laws (G3 isolation, legacy
preservation, chronological order), 1 SW-contract law (v6 precache +
ignoreSearch navigation) — unit **1998/1998** · typecheck/eslint ✓ ·
production build ✓ (`○ /learn/offline` static).

**Real-browser QA (server KILLED — real offline, not emulation):**
- register/login a fresh learner through the real API/UI → the preloader
  saved the frontier pack under the ACCOUNT scope + 7 assets in the media
  cache;
- server killed (port verified closed) → `/` answers the offline HUB with
  the lesson listed → opening it renders the full StationRunner (dialogue
  player, walk) → the dialogue AUDIO PLAYS from the pre-downloaded cache
  («خط 2 از 3 · در حال پخش») → the walk advances block-by-block → the
  walk-end shows the honest offline completion panel → offline RELOAD
  still works;
- `/review/offline` still opens offline (coexistence intact);
- `/learn` (un-cached dynamic) falls to the hub — no white screen;
- the v1→v2 IDB migration run live: the legacy pending op preserved and
  rekeyed (`legacy:…`, clientReviewId intact).
Evidence: `download/cp1-offline-hub.png`,
`download/cp1-offline-lesson-playing.png`,
`download/cp1-offline-completion-panel.png`.

## CP2 status (2026-12-23) — DONE

**What shipped (the three modes with REAL behavioral differences + the
storage management):**

1. **The ONE mode door + the reconcile law** (`modules/offline/mode.ts`):
   `applyOfflineMode()` — every surface (review box, settings, the offline
   hub) changes the mode through ONE function: the localStorage truth lands
   INSTANTLY (offline included), the server copy posts best-effort, and a
   FAILED post (the offline case) records a PENDING FLUSH
   (`hanaso.offlineMode.pendingServerSync.v1`) the auto engine replays on
   the next online moment. `reconcileOfflineMode()` rides the engine's
   mount/online moments: a pending flush is replayed (cleared on success,
   kept on failure); a FRESH device (no localStorage copy) ADOPTS the
   server-persisted mode (G11 closed — the server copy finally reads back).
   Open surfaces re-render through the `hanaso:offline-mode` event.
2. **The manual lesson download door** (G4 — `modules/offline/lesson-download.ts`
   + `components/offline/offline-manager.tsx`): `listDownloadableLessons()`
   merges the server frontier (the SAME pack API) with the LOCAL state
   (fresh/stale/none) — the duplicate-download prevention starts at the
   LIST; `downloadLessonPack(chapter, station)` uses the CP-1 explicit
   single-station pack contract, refuses OFF before ANY network call (off
   stops new downloads cold — not a hidden button), dedupes a fresh pack
   (no fetch, no re-save), classifies quota/network honestly, and VERIFIES
   every asset actually landed in the cache (a quota-refused SW write is
   counted as `assetsMissing`, never silently half-saved).
3. **The storage manager** (G10 — `modules/offline/storage.ts` +
   the OfflineManager surface on /review): the honest measurement (lesson
   packs + their size estimates, the review deck + measured payload bytes,
   the PENDING count shown as protected, every Cache Storage cache with
   measured bytes, the browser usage/quota bar) and the SAFE CLEANUP behind
   an explicit two-step confirmation: stale lesson packs (expired TTL,
   re-downloadable) + media-cache entries no kept pack references are the
   ONLY removal material. NEVER touched: pending events (the store is never
   opened for writing), fresh packs, the review deck, non-media caches (the
   app shell).
4. **The offline hub mode door**: `/offline` (the one mode surface
   guaranteed reachable with no network — settings/review are dynamic RSC)
   gained the mode radios; SW v7 (version bump — the install re-scrapes the
   shell; v6 caches retired per the release law).
5. **Manual-mode review sync stays automatic** (the task law): the sync half
   of the auto engine was already mode-independent — CP-2 proved it LIVE in
   manual AND off (below).

**CP2 stage tests:** +18 unit laws — 8 mode-door/reconcile laws (instant
local truth, offline flush record/replay/keep-on-failure, fresh-device
adopt, already-chose-zero-network, never-chose-default), 6 download-door
laws (off-refusal with ZERO fetch calls, fresh dedupe, explicit-station
save + asset verify, quota classification, frontier state merge, network
honesty), 4 storage laws (measurement math, the protected set, pending
NEVER opened for deletion, honest zero-result) — unit **2016/2016** ·
typecheck/eslint ✓ · production build ✓ · PG18 integration 127+8sk (the
baseline, unchanged).

**Real-browser QA (the server KILLED for every offline step — port
verified closed; only the local test server, no shared service touched):**
- **Auto (A-side proofs):** cleared session flags + reload online → the
  lesson pack saved itself (station 1, 7 assets, 207KB) AND the review deck
  prepared itself (8 cards, `preparedAt` T1) with zero user action.
- **Manual (B-side proofs):** same setup (pack deleted, flags cleared) +
  reload + 10s online → ZERO downloads (lessons empty, media unchanged,
  no fetch) — then the door: «نمایش درس‌های بعدی» listed the frontier
  (title + ۲۰۷ کیلوبایت size), the دانلود button saved the pack + status
  «ذخیره شد: ۷ فایل (۲۰۷ کیلوبایت)» with the button becoming «ذخیره شد»;
  a SECOND download of the fresh pack deduped (no network call). The review
  deck was NOT re-prepared in manual (preparedAt stayed EXACTLY T1 after
  reload+9s). **Sync in manual:** an offline rating queued
  (learner-scoped `7221bf52…`) → after the server restart + online reload
  it drained to 0 and registered EXACTLY ONCE in PG (clientReviewId intact,
  due 2026-12-25).
- **Off (C-side proofs):** same actionable setup + reload online → NO
  download; the manager shows the off-note and the download door is
  client-refused; **the counterfactual** — switching the SAME setup to auto
  downloaded the pack (A/B/C complete). **Sync in off:** an offline rating
  (`d1a87b48…`) queued while mode=off → after reconnect it drained and
  registered EXACTLY ONCE in PG. **Nothing deleted:** switching modes never
  touched the saved lessons/pending events (verified after every switch).
- **Mode change while OFFLINE:** with the server dead, the hub's mode door
  switched manual→off — localStorage instant, flush marker recorded, data
  intact — after reconnect the flush LANDED on the server (GET prefs = off,
  marker cleared).
- **Persistence:** refresh (dozens of reloads) ✓ · logout → re-login ✓
  (local + server copies agree) · full browser close → reopen with state
  restore ✓ (session + mode survive; the harness's close wipes the profile —
  IndexedDB durability across a REAL browser restart is covered by spec +
  the unit laws + the live reload/server-restart survival) · fresh device
  (localStorage mode key removed) → the reconcile ADOPTED the server's mode
  (G11 live).
- **Storage manager live:** the measurement rows (۱ درس · ۲۰۷ کیلوبایت /
  بستهٔ مرور / ۶۷ فایل · ۷۳۱ کیلوبایت / the device quota bar), the cleanup
  with confirm freed ۱ درس قدیمی + ۲۲ فایل (۴۳۳ کیلوبایت) — a stale pack
  (aged live) + an orphan cache entry (planted live) — the kept set intact.
- **Duplicate-download prevention live:** re-downloading a lesson whose 7
  assets were already cached fetched 0 files (all skipped).
Evidence: `download/cp2-manager-auto.png`,
`download/cp2-manual-download-door.png`,
`download/cp2-offline-mode-change.png`, `download/cp2-storage-manager.png`.

**Honest limits recorded:** quota-error classification is unit-proven (a
real quota exhaustion cannot be forced in the QA browser —
`navigator.storage.estimate` reports 10GB free); the browser-restart IDB
survival rides spec durability + the harness's state-restore for
cookies/localStorage (noted above).

## CP3 status (2026-12-23) — DONE

**What shipped (the real offline sync — the sensitive checkpoint):**

1. **The walk-event queue** (`modules/offline/walk-queue.ts` + IndexedDB v3's
   `walks` store): the review pending queue's TWIN, on the same rails —
   learner-scoped, chronological replay, delete-only-after-2xx+ok, unique
   `clientWalkEventId` per event (a re-enqueue overwrites). What queues:
   the offline walk's `enter`/`progress` anchors (server-side IDEMPOTENT
   UPSERTS — a replay converges to the last position, exactly once) and the
   walk `complete` (the server's `already: true` — a replay can never
   double-register). What does NOT queue (the CP-1 law stands): exercise
   `grade`/`grade-block` submissions — SKL-013 keeps the answer keys
   server-side, so offline the question stays with the learner; nothing is
   faked as graded. Skip records nothing (FSRS untouched by construction).
2. **The COMPLETE dedup law** (found live in the forced test): the walk-end
   panel's «ادامه» can re-fire `finishSession` — every re-fire would have
   queued ANOTHER complete event. The queue holds ONE pending complete per
   station (a new complete reuses the existing event's id — upsert, never
   duplicate); different stations keep their own rows.
3. **The seven-step walk sync** (`syncWalkEvents`, wired into the auto
   engine after the review half — ONE engine, every mode): connection check
   → IDB read (chronological) → in-order send → the server's own
   idempotency answers → response read (2xx+ok = applied or duplicate) →
   reconciliation (a registered `complete` clears that station's walk
   snapshot) → ONLY THEN delete. A STRUCTURED 409/4xx (prerequisites /
   criterion — PG's final answer) marks the event REFUSED: kept for the
   record (never silently deleted), never re-fired, surfaced in the counts.
   A 5xx/transport failure keeps the event for the next sync.
4. **The runner's offline wiring**: `syncWalkPosition` queues offline
   (instead of skipping); the walk end queues the complete (instead of
   telling the learner to re-enter online). The offline completion panel
   copy upgraded to the CP-3 truth: «پایان درس در صف ثبت است و با اتصال
   به اینترنت، خودکار برایت ثبت می‌شود».
5. **IndexedDB v3 + the shell/schema match law**: v3 adds `walks`
   additively; the v1→v2 rekey is now GATED on `event.oldVersion < 2` (the
   ungated version would have re-keyed an already-scoped v2 store to
   `legacy` on every future upgrade — found while writing v3). LAW: every
   DB_VERSION bump rides with a SW version bump (v8) — a precached shell
   still carrying the OLD idb module fails to open the upgraded DB
   (VersionError) and honestly-degrades to «not prepared». Found live in
   the forced test; pinned by a contract test.
6. **Surfaces**: the offline hub + the storage manager show the walk-event
   pending count as PROTECTED data (never cleanup material); the storage
   measurement counts it.

**CP3 stage tests:** +10 unit laws — the walk queue (same-id overwrite,
the COMPLETE dedup law, chronological order, G3 isolation), the sync
(2xx+ok delete + snapshot clear, 409→refused kept-and-never-refired, 5xx
keep, offline zero-send, mid-sync network failure keeps events), the
refused-record law, the v3 contract (walks store + the oldVersion gate +
the DB/SW bump-pair law). Unit **2028/2028** · typecheck/eslint ✓ ·
production build ✓ · PG18 integration 127+8sk (the baseline, unchanged).

**THE FORCED REAL TEST (the task's exact scenario, server KILLED — only
the local QA server; no shared VPS service touched):**
- online login → the lesson pre-downloaded (manual door; the auto engine
  was proven in CP-2) + the review deck prepared (8 cards);
- **real disconnect** (server killed, port verified closed) → the
  pre-downloaded lesson OPENS → walked to the END (dialogue blocks,
  kana cards, wrap-up) → the honest pending-registration panel
  («درس را تا انتها رفتی! … پایان درس در صف ثبت است») → walk events
  queued (enter/progress anchors + the complete);
- **multi-card multi-rating offline**: سخت/آسان/خوب/دوباره on 4 cards →
  4 pending events with unique ids (`f3ec5cac…` hard, `65aec741…` easy,
  `bbdc66fa…` good, `42ccb113…` again);
- **offline reload**: the page re-opens, 4 pending + 4 walk events
  persist;
- **reconnect → auto sync** (zero user action): both queues drained, the
  walk snapshot cleared;
- **PG verified — every event EXACTLY ONCE**: the 4 reviews with their
  idempotency keys and honest due dates (hard→same day, easy→+8d,
  good→same day, again→same day); the station completion registered ONCE
  (score honestly null — no invented verdicts) + `station_entered` +
  `unit_checkpoint_completed` cascaded;
- **the three modes**: manual (the full forced test above) · off (CP-2's
  `d1a87b48…` proof) · auto (a fresh offline rating `8ae68484…` registered
  exactly once; the SECOND offline completion of the same station
  replayed to the server's `already: true` — `station_completed` stayed
  at 1, the strongest exactly-once evidence);
- **bugs found by the forced test (both fixed + unit-pinned)**: (1) the
  stale-shell/VersionError (the DB/SW bump-pair law); (2) the duplicate
  complete events (the dedup law — re-walked live: exactly ONE complete
  queued after the fix).
Evidence: `download/cp3-offline-walk-end-panel.png`.

**The honest limits:** exercise answers never queue (SKL-013 — the
question stays with the learner offline; grading catches up on the online
re-entry, the pre-CP-3 law). Multi-device conflicts resolve server-side
(PG the final authority) — the single-device queue can never double-apply
thanks to the idempotency laws above.

## CP4 status (2026-12-23) — DONE

**What shipped (the header status dot — G5 closed):**

1. **The connection truth** (`modules/connection/health.ts`): ONE store
   behind the dot. The law (never navigator.onLine alone): the browser's
   online/offline events set the floor (no network → grey, no probe); a
   LIGHT health probe (`GET /api/health`, no-store, 6s abort) confirms
   real reachability (the classic «online» lie with a dead server → RED
   unreachable); `reconnecting` is the transitional truth (amber) between
   the online event and the probe's answer; the ENGINE's own results are
   free evidence (a delivered sync → reachable, a fully-failed one →
   unreachable — zero extra probes). NEVER over-poll: the ADAPTIVE next
   check is a 30s slow retry while unreachable, a 5-MINUTE heartbeat while
   online (12 req/h — a long-lived PWA tab stays honest), nothing while
   offline/transitional; the lazy-mount law means zero network before the
   first subscriber.
2. **The dot** (`components/connection/status-dot.tsx`): replaces the
   decorative brand mark beside «هاناسو» on the top bar + a pip on the
   mobile bottom bar + THE OFFLINE HUB's heading (the offline home is
   where the truth matters most). Green = reachable, grey = browser
   offline, red = server unreachable, amber = reconnecting OR pending
   sync. NEVER color alone: `role="status"` + `aria-live="polite"` + the
   Persian label + the hover tooltip all name the exact condition.
3. **The two-axis law**: the connection state and the sync-pending count
   are never confused — online + pending → amber with the label «اتصال
   برقرار است · N رویداد در انتظار همگام‌سازی» (the connection still
   stated as UP); offline + pending stays grey (the offline surfaces own
   the pending story); unreachable is never softened to amber.
4. **The sync-done ping** (`hanaso:offline-sync`, dispatched by the engine
   after each sync pass): the dot's pending count refreshes the moment a
   sync drains — found live (the walk half's drain left the count stale
   for 8+ seconds before the fix).

**CP4 stage tests:** +8 unit laws (the state machine: probe ok/fail, the
ONE slow retry that fires only while unreachable and cancels on recovery,
NO polling once online, the engine evidence with zero probes, subscriber
lifecycle, lazy-mount zero network; the LABEL law: every state's exact
text, the amber-with-count naming, grey-with-pending, red never softened).
Unit **2036/2036** · typecheck/eslint ✓ · production build ✓.

**Real-browser QA (the server killed for the red/amber states):**
- GREEN: «online | اتصال به هاناسو برقرار است» (the dot beside the brand,
  the accessible label + tooltip);
- RED (online-but-server-dead — the task's «有网但服务器不可达»):
  «unreachable | سرور هاناسو در دسترس نیست», the error-red dot on the
  offline hub;
- CHECKING: «unknown | در حال بررسی اتصال…» during the probe;
- AMBER (pending sync): «pending-sync | اتصال برقرار است · ۴ رویداد در
  انتظار همگام‌سازی» while 4 offline walk events awaited sync — then the
  sync drained and the dot turned GREEN (the sync-done ping's live fix).
Evidence: `download/cp4-dot-green.png`, `download/cp4-dot-amber.png`,
`download/cp4-dot-unreachable.png`.

**Honest limit:** the GREY browser-offline state is unit-proven (the
sandbox's network interface never goes down — only the server dies); the
mobile pip is placed but a real-device visual pass rides CP9's matrix.

## CP5 status (2026-12-23) — DONE

**What shipped (the mobile back law — G6 closed, built from zero):**

1. **The always-on-top boundary guard** (`modules/nav/back-coordinator.ts`
   + `components/nav/back-navigator.tsx`, mounted in the root layout):
   a guard entry (a copy of the current Next history state + the
   `__hanasoGuard` marker, SAME URL) is seeded on every pathname change —
   exactly one on top at any moment. Every back press pops the guard and
   lands on the SAME page (a same-URL no-op for Next — the page and its
   forms never unmount), then the coordinator applies THE BACK LAW.
2. **The back law** (the task's table — the back IS the inward step):
   /review/&lt;category&gt; → /review (review card ← the review page);
   /learn/&lt;chapter&gt;/journey/&lt;station&gt; → /learn (station ← the
   learning path); /settings/&lt;inner&gt; → /settings; any other
   non-home surface → / (the never-exit fallback); HOME runs the
   double-back exit: the first back shows «برای خروج دوباره بازگشت را
   بزنید» (~2s window), the second inside the window jumps to the
   history's first entry and steps out (the installed-PWA close — the
   environment-conditional exit).
3. **The dirty-form guard**: a half-filled password/textarea is asked
   FIRST (window.confirm); declining keeps the page AND the typed values
   intact (the same-URL pop never unmounted the form — verified live:
   the typed password survived the declined back).
4. **NEVER a logout** (structural + live): the coordinator makes zero
   session/API calls — the session survived every back dance.
5. **No loops**: one guard per press, the inward target always differs
   from the current path, the exit sequence only inside the window. The
   deferred `router.push` (a synchronous push inside a popstate handler
   is swallowed by Next's in-flight transition — found live, fixed).

**CP5 stage tests:** +14 unit laws (the routing table, the decision law:
hint/exit/inward/blocked-form/no-self-target, the dirty detector, the
never-logout structural law). Unit **2050/2050** · typecheck/eslint ✓ ·
production build ✓.

**Real-browser QA (live back presses):** deep-linked /review/vocab →
back → /review ✓ · the station page → back → /learn ✓ ·
/settings/security → back → /settings ✓ · home: the first back → the
toast (screenshot `cp5-back-exit-toast.png`) · the second inside 2s →
the exit sequence (the jump + the step-out; the real PWA close is the
real-device behavior — this tab's history has non-app entries) · the
dirty form → the confirm BLOCKED the back, the typed password survived
the dismissal ✓ · the session (qa_phase3) survived everything ✓.

## CP6 status (2026-12-23) — DONE

**What shipped (the offline box redesign — UI ONLY, G7):**

1. **The shared segmented mode control**
   (`components/offline/mode-segmented.tsx`): ONE compact three-segment
   radiogroup used by the review box, the settings category, and the
   offline hub — one row, a lighter visual weight (border-1, the filled
   selected segment), the same 44px touch targets. EVERY semantic hook is
   byte-identical: `role=radiogroup` / `role=radio` / `aria-checked` /
   `data-offline-mode={choice}` / the labels / the hints / the same
   changeMode contract.
2. **The review box** (`offline-setup.tsx`): standard spacing (gap-3,
   p-4, rounded-xl, border-1), the caption lead, the compact honest
   status rows (the pending count in warning weight, the storage line
   folded to a truncated caption), and the primary/secondary hierarchy
   (the prepare door = the ONE filled action; sync = the quiet outline;
   the offline start = a plain link with a lucide arrow).
3. **The settings mode box** (`offline-mode-settings.tsx`): the shared
   control (the title + the control, nothing else).
4. **The offline review session surface**: audited against the CP-6 bars
   (spacing/hierarchy/sync clarity/no-h-scroll) — it already meets them
   (the compact header + the pending chip + the outline sync door); left
   as-is to keep the change risk minimal.
5. The three-mode BEHAVIOR: untouched (the CP-2 laws — verified live by
   switching modes through the redesigned control: local + server copies
   moved correctly).

**CP6 stage tests:** the existing suite IS the behavior gate —
**2050/2050** (including the no-emoji gate, which caught the one arrow
glyph in the redesign — fixed to a lucide icon) · typecheck/eslint ✓ ·
production build ✓.

**Real-browser QA (360×640 mobile + 390×844 + 1280×800 desktop):** no
horizontal scroll (scrollWidth == clientWidth) · the box height 343px on
mobile (was ~500+) · all three radios with the intact semantics · the
mode switch through the new control updated local + server · light + dark
screenshots. Evidence: `download/cp6-box-mobile-light.png`,
`download/cp6-box-mobile-dark.png`, `download/cp6-box-final.png`,
`download/cp6-settings-desktop.png`.

## CP7/CP8/CP9 status (2026-12-23) — DONE (records in CHECKPOINT_LOG.md)

- **CP7** `b36bb173` — the daily-goal message laws: the four-state law
  (reached / go / exhausted-positive «مرورهای آماده امروز را انجام
  دادی» / quiet) + the same-day reactivation copy; the counting LAW
  (v47) untouched; the bar stays honest.
- **CP8** `2bc94452` — the professional loading system: the anti-flash
  top progress bar (visible→fading→gone, 12s cap) + 7 structural route
  skeletons + the offline honest state + reduced-motion, zero new
  libraries.
- **CP9** `6e9fcd47` — the final audit + `RELEASE-READINESS.md` (the
  16-area evidence matrix) + SW v11 (the final shell re-scrape).

## RELEASED — 2026-12-23 — LIVE on production (nothing pending)

- **`1.1.0-hanaso48-r02` @ `5bfb1f18a802…`** on https://hanaso.ir
  (health ok:true) — the owner-ordered merge + deploy through the
  standing SSH-free path: PR #316 squash-merged (`5ff1a630`), the
  production-deploy pipeline (GHCR image + GitHub Release manifest),
  the ttyd owner-terminal apply (manifest verify → backup →
  digest-gated pull → staged swap → tier gates), production-verify
  PUBLIC OK (run 51408682040).
- The full release record — including the three CI gate fixes
  (`258214d0` prettier, `ca81e9a6` unused imports, `b14cc70d` the
  DB-less smoke contract on the CP-8 streaming-shell law) and the
  live-only SMTP `extra_hosts` patch carried into git (`5bfb1f18`,
  which made r02 after r01's fail-closed abort) — is the last section
  of CHECKPOINT_LOG.md.
- The real-browser QA on hanaso.ir verified: the home surfaces, the
  goal card, the PWA install offer, the live `hanaso-pwa-v11` service
  worker, and the `/offline` hub with the three-mode control.
  Screenshots: `download/v48-home-prod.png`,
  `download/v48-offline-hub-prod.png`.

## Next step

NONE — the mission is complete, merged, and live on production. The
next owner order starts a new checkpoint file.
