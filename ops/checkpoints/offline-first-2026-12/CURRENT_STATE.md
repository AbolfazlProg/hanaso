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

## Next step

CP2 — the three modes with real behavioral differences + the storage
management surfaces (per-lesson download button + size display for the
manual door, storage usage/quota/limits honesty, safe cleanup with
confirmation), building on the CP1 preloader + lessons store.
