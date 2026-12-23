# OFFLINE-FIRST EXPERIENCE, MOBILE NAVIGATION & LOADING — CURRENT STATE (2026-12-23)

> Single source of truth for the offline-first mission (owner order
> 2026-12-23). If a session is interrupted, read THIS file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short) — checkpoint order

- CP0 — this audit (baseline, real gaps, honest plan)
- CP1 — the REAL offline app shell: open the installed PWA offline, header +
  nav usable, home from valid local data, prepared lessons openable
- CP2 — offline modes Auto / Manual / Off with REAL behavioral difference +
  storage management
- CP3 — real offline sync (reviews + lesson completion), idempotent,
  conflict law, real-disconnect e2e
- CP4 — the header connection dot (green/red/yellow) next to the wordmark
- CP5 — the mobile back-button law (internal back, double-back exit, never
  logout)
- CP6 — the offline review box redesign (compact, HANASO identity)
- CP7 — the daily-goal law refinements (queue-exhausted positive state)
- CP8 — the site-wide loading system (top progress bar + skeletons + offline
  messages)
- CP9 — the integrated audit + real browser QA + release

Every CP: tests → independent commit → CURRENT_STATE + CHECKPOINT_LOG
updated → push. GitHub is the checkpoint home.

## Baseline (CP-0 audit, 2026-12-23)

- Branch: `feat/offline-first-experience` from main @ 37aea439 (release
  `1.1.0-hanaso47-r01` live on production, PR #315 merged; nothing pending).
- Environment rebuilt after a sandbox recycle: pnpm install (frozen
  lockfile), PG18 cluster re-inited (the recycled data dir was corrupt),
  `hanaso_qa` + `hanaso_test` re-created, migrate + seed + seed:curriculum
  applied.
- Gates at the baseline: unit **1979/1979** · integration PG18 **127 passed
  + 8 skipped** · typecheck ✓ eslint ✓ prettier ✓ (repo CI gates).

## The audit — what EXISTS (and is healthy — kept, not rebuilt)

| Area | State | Evidence (code truth) |
|---|---|---|
| Manifest + icons | DONE | `public/manifest.webmanifest` (fa, standalone, 192/512/maskable), generated icons |
| SW registration + update UX | DONE | `components/pwa/pwa-client.tsx` — update bar (SKIP_WAITING, never auto-reload), quiet install offer (7-day cooldown) |
| SW fetch policy | DONE | `public/sw.js` v5: precache `/offline` + `/review/offline` + icons + hashed chunks; navigations network-first w/ offline fallback; static cache-first; media SWR-80; ranged-media law (the v5 fix); `/api/*` never cached |
| Offline review pack | DONE | `modules/offline/` — pack = the SAME session view (`/api/review/offline-pack`), IndexedDB `hanaso-offline` (packs + pending), 7-day TTL, asset prefetch (writing data + card audio, skip-cached) |
| Offline review session | DONE | `/review/offline` static shell + the SAME `AllReviewRunner` in offline mode; ratings queue via `offlineFetch` (same clientReviewId) |
| Sync engine (reviews) | DONE | `syncPendingReviews` — replay verbatim, delete ONLY on 2xx+ok, keep on failure; auto-sync on mount + `online`; pack retired after a clean sync |
| Offline modes (UI) | DONE | auto/manual/off — `modules/offline/mode.ts` + `offline-auto.tsx` (auto prepares once per session) + learner_prefs.offline_mode (migration 0025) |
| Daily goal law | DONE (core) | `todayGoalItems` = unique primary items whose post-review due LEFT today's loop (FINAL-QUALITY CP-5) — the counting core of CP7 exists |
| Bidi/RTL engine | DONE | the one bidi engine on every authored mixed-text surface |
| Auth/session | DONE (online) | `hanaso_session` DB-verified cookie + signed `hanaso_lid` guest cookie |

## The REAL gaps (the mission's actual work — each verified in code)

1. **CP1 — offline app shell**: only 2 static shells are precached. The home,
   the journey map and station pages are `force-dynamic` RSC and have NO
   offline representation: with the network down, every one of them falls
   back to the generic `/offline` page. No lesson auto-preparation exists
   (only review-card packs). No offline account identity: a logged-in
   learner offline sees no local data at all (the shell is auth-less).
2. **CP3 — lesson completion offline**: `offlineFetch` queues ONLY
   `/api/review/*` POSTs. Station walk actions (`enter`/`progress`/`grade`/
   `complete` on `/api/curriculum/station`) are NOT queueable — an offline
   lesson completion is lost (honest failure today).
3. **CP4 — the header dot**: `site-nav.tsx:103` renders a decorative
   `bg-shu` dot next to «هاناسو» — no connection semantics, no health probe,
   no tooltip.
4. **CP5 — mobile back**: NO History-state management exists anywhere; the
   Android back button on the home page exits the site immediately; there
   is no double-back-to-exit, no per-surface back mapping. (The existing
   in-page back links are ordinary `<Link>`s.)
5. **CP6 — the offline box**: `OfflineReviewSetup` is a tall, border-heavy
   section glued near the review hub's top content; mode buttons wrap
   inconsistently; storage line is not a compact sub-row.
6. **CP7 — goal edge states**: the counting law exists, but the
   «queue exhausted below goal» case (8 done of 20, no more due today) shows
   the plain «ادامه بده» copy — NOT the required positive completion state
   «مرورهای آمادهٔ امروز را انجام دادی»; and the fresh/no-card user reads
   the same neutral goal copy everywhere.
7. **CP8 — loading**: there are ZERO `loading.tsx` files in the entire app;
   no route-transition indicator, no skeleton system (only the writing
   canvas has one), no slow-page treatment. A slow page = a frozen previous
   screen (reads as «broken»).

## Architecture decisions (recorded before coding)

### CP1 — offline app shell + lesson preparation

- **Lesson pack store**: extend IDB (version 2) with a `lessons` store:
  `{ chapterSlug, stationSlug, html?, data }`. The prepare door fetches the
  station page's own HTML (server-rendered, same RSC) while online and puts
  it into the SW's shell cache via `Cache.put` from the page context
  (same-origin, allowed), plus the assets its cards/exercises need (audio +
  writing data already covered by the existing asset law). Offline, the SW's
  navigation fallback already serves a cached page for ITSELF — so a cached
  station page + a cached journey page make the lesson path work offline
  with the CURRENT network-first policy (no new fetch handler needed).
- **Which lessons**: the learner's NEXT 2 accessible core stations (from the
  same journey resolver the map uses — real prerequisites, real completion
  state; completed stations never re-download; locked ones never offered).
- **Offline home**: the static `/offline` page grows a «بخش‌های آماده» list
  (prepared lessons + review pack state + pending sync count) — honest local
  data, clear «این بخش‌ها بدون اینترنت در دسترسند» framing, no live-server
  pretense.
- **Account identity offline**: store ONLY a non-sensitive local marker
  (`hanaso.offlineAccount` — display name + learner id + auth mode) in
  localStorage when logged in; NO tokens/secrets ever. Offline surfaces show
  the marker's name; they never claim a live session. Logout keeps the
  unsynced events (they are keyed to the learner id and replay to the same
  account; the marker is erased on explicit logout only after a clean sync
  or with a warning).
- **Cache invalidation**: SW version bump per release already retires stale
  caches; lesson HTML re-prepared on content change (pack carries the
  release version).

### CP2 — modes with real behavior

- auto (default): review pack once per session (existing) + the 2-lesson
  auto-prepare (new) + refresh on pack retirement + auto-sync.
- manual: no auto download at all; per-lesson download buttons on the
  journey map rows (visible when a lesson is preparable); review prepare
  stays the manual button; sync STILL automatic (unless the separate
  offlineManualSync setting is set).
- off: no new preparation anywhere; existing data + pending events NEVER
  deleted; a separate, explicit, confirm-gated «حذف محتوای دانلودشده»
  action manages storage.
- Storage management: the existing `storageEstimate()` line moves into a
  compact sub-row; quota errors surface honestly; no duplicate downloads
  (the skip-cached law is already there).

### CP3 — offline lesson completion

- Extend the queue: `offlineFetch` learns `/api/curriculum/station` walk
  actions (enter/progress/complete — grade stays online-only where the
  answer key round-trip is required; a graded exercise offline fails
  honestly with «برای تصحیح این تمرین اینترنت لازم است»). Completion
  events carry a unique `clientEventId` (uuid) so a replay is idempotent
  (the complete action is already state-idempotent server-side:
  `already: true`).
- Sync replays walk actions IN ORDER (enter → progress → complete per
  station, ordered by `at`), then reviews; the server remains the final
  truth; conflicts resolve server-side (a completion for an already-gated
  station fails with the existing 409 — the event is kept and surfaced,
  never silently dropped).

### CP4 — the status dot

- The wordmark dot becomes a live client component: browser online/offline
  events + a bounded health probe (`GET /api/health` with
  `cache: 'no-store'`, bounded frequency: on mount when online, on `online`
  events, at most every 30s while a page is open — NEVER a polling loop).
- green = server reachable; red/gray = offline or server unreachable;
  yellow = syncing pending events / reconnecting. Tooltip + aria-label +
  focusable on mobile (tap shows the status card). The sync state comes
  from the existing sync status store (never conflated with connectivity).

### CP5 — the back law

- A client `BackGuard` mounted app-wide: on the HOME route only, the FIRST
  back shows a toast «برای خروج دوباره بازگشت را بزنید» (2s window); a
  second back within the window lets the default browser history exit (or,
  in standalone display where there is no history, nothing is forced). On
  internal pages, back is the browser's own history (already correct — the
  SPA never pushes fake states); for pages reached directly (no history),
  the guard pushes a parent-route entry so back lands on the parent (card →
  hub, station → map, settings sub → settings). NO route ever calls logout
  on back; logout is only the explicit button.
- Verified in a real browser with history manipulation + a real 360×640
  viewport.

### CP6 — the offline box

- Redesign only — the mode behavior law (CP2) is untouched: compact height
  (≤ ~340px), standard spacing (mt-6), a segmented control for the 3 modes,
  the prepared/sync status as one line each, storage as a sub-row, primary
  (prepare) + secondary (sync) + quiet tertiary (open offline) actions,
  light + dark tokens, no horizontal scroll at 360px.

### CP7 — goal law refinements

- The counter stays `todayGoalItems`. NEW: the resolver also returns
  `todayDueExhausted` (no due item remains in today's loop) + `everEnrolled`
  (any card exists); the card then shows:
  - exhausted below goal → positive state «مرورهای آمادهٔ امروز را انجام
    دادی» (counter stays «۸ از ۲۰», bar stays 40%, NEVER 100%);
  - new cards entering the loop later the same day re-activate the goal;
  - never-enrolled user → «امروز کارت موعدداری برای مرور نداری…» (never a
    «goal failed» frame).
- Timezone: derived under the learner's tz (existing law), re-derived on
  local day change (the activity read is per-request).

### CP8 — the loading system

- A top progress bar component (`route-progress`): rides the app-router
  navigation events, indeterminate animation, ≥250ms threshold before
  showing (no flash on fast loads), fade-out on completion, accent color,
  reduced-motion aware, CSS-only animation.
- `loading.tsx` files for the real route groups (home, learn, journey,
  station, review hub, review runners, library, stats, settings, reader)
  with honest skeletons matching each page's real structure (card shapes,
  not spinners); no full-screen overlays for normal ops.
- Offline ≠ loading: when offline, the existing honest offline surfaces
  answer (never an infinite skeleton).

## Test data policy

QA users may be reset/re-seeded; production data untouched; official
release path only (GitHub Actions → GHCR → HTTPS apply); no SSH.

## CP0 status (2026-12-23) — DONE

This audit. Unit 1979/1979 · integration 127+8 skipped at the baseline.

## CP1 status (2026-12-23) — DONE

The REAL offline app shell. All verified with the QA server STOPPED (the
honest offline simulation — the production VPS was never touched):

- **Service worker v7**: the fixed-name `hanaso-lessons` cache rides in the
  activate keep-list (survives worker updates — verified live: the v6→v7
  update kept the 3 prepared pages), navigations network-first with the
  THREE-step offline fallback: exact cache hit → query-variant hit (the
  map's `?s=` deep-links resolve to the cached plain page — verified: the
  back-to-map link renders the full journey offline) → the `/offline`
  shell (uncached pages like /settings and /stats show the honest offline
  state, never a blank page or a raw browser error).
- **The plan endpoint** (`/api/offline/lessons/plan`): account-gated (the
  study-gate law — a guest gets an honest empty plan), resolves the
  frontier + the next core station (the same `nextStation` selector home +
  the map use; the «next» only when completing the frontier satisfies its
  real prerequisites) + the chapter map; carries the release id.
- **The lesson prepare door** (`modules/offline/lessons.ts`): fetches each
  station page's own HTML (auth included) into `hanaso-lessons`, walks the
  HTML for hashed chunks + the inline flight data's media URLs (both plain
  and `\/`-escaped forms — 30 URLs found on the vowels station), prefetches
  them skip-cached, records the metadata (release, bytes, asset count) in
  IDB. RESILIENCE: an already-fresh lesson re-runs the asset pass over its
  CACHED HTML — a browser-evicted media cache is re-populated (verified:
  after deleting the media cache, the next online load restored all 27
  assets).
- **The offline home**: the precached `/offline` shell renders the prepared
  LESSONS (title + minutes + size + «باز کردن درس»), the review-pack state,
  the pending-sync count, the account marker's name («داده‌های محلی حساب
  «qa_of_cp1» …»), and the honest server-dependent note.
- **The account identity law** (`modules/offline/account.ts`): the MINIMAL
  non-sensitive marker (userId + names + the browser-local id — no token,
  no secret, pinned by test); `learnerKey` scopes every pack/op/lesson row
  (two accounts on one browser never mix — the stranger-ops surface in
  CP2); the shared single-flight marker check (bounded 3s) resolves BEFORE
  the engine stamps (the login race — lesson rows now carry `user:` keys,
  verified); the guest→account upgrade path reads the pre-signup local
  key.
- **IDB v2**: `lessons` store + packs re-keyed `${learnerKey}:${filter}` +
  pending rows stamped (v1 rows migrate under `__legacy__` — never
  auto-replayed).
- **The engines re-run on route change** (login/logout are soft
  navigations): the auto engine + the marker sync ride `usePathname`.
- **REAL browser QA (offline, 390×844 + 1280×800)**: login → auto-prepare
  (3 pages + 27 assets, `user:` keys) → server stopped → `/` opens the
  offline home with the two lessons listed → lesson 1 opens, the dialogue
  audio PLAYS (6 media requests answered 200 from the SW cache) → lesson 2
  opens → back-to-map `?s=` renders the full journey → /settings + /stats
  show the honest offline state. Screenshots:
  `download/of-cp1-offline-home-mobile.png`, `of-cp1-offline-lesson1-mobile.png`,
  `of-cp1-offline-audio-playing.png`, `of-cp1-offline-map-mobile.png`,
  `of-cp1-offline-lesson2-desktop.png`.
- Gates: unit **1992/1992** · typecheck ✓ eslint ✓ prettier ✓ · build ✓ ·
  integration plan spec 3/3 (the full PG18 suite re-runs at CP3/CP9).
- Honest limits (documented): the station WALK's graded exercises need the
  server (the answer key never crosses to the client — the honest
  «برای تصحیح این تمرین اینترنت لازم است»); completion sync is CP3;
  the review-pack half for a fresh QA user is empty (honest).

## CP2 status (2026-12-23) — DONE

The offline modes with REAL behavioral difference + storage management
(all verified live in the real browser):

- **خودکار (auto, default)**: the review pack + the next TWO lessons + the
  map auto-prepare once per online session (CP1's engine); refresh on pack
  retirement; auto-sync on reconnect. Verified: after the explicit delete,
  restoring auto mode re-prepared everything (3 pages + 27 media) on the
  next page load.
- **دستی (manual)**: NO auto downloads (verified: reload with the session
  flag cleared → zero prepare calls, cached count unchanged); the
  PER-LESSSON download door — every preparable station in the plan carries
  its own «دانلود» button with the prepared state + size (verified: removed
  the vowels lesson → its page left the cache → pressed «دانلود» → the
  page + assets returned); per-lesson removal; sync STAYS automatic.
- **غیرفعال (off)**: no new preparation (no download buttons render);
  normal online features work; NOTHING is deleted — verified: switching to
  off kept all 3 prepared lessons + media, the honest note renders.
- **The SEPARATE manual-sync opt-in** (`offlineManualSync`, migration
  0026 + learner_prefs + the prefs API + localStorage mirror): default
  FALSE — sync stays automatic in every mode; opted-in → the auto engine's
  send never fires (verified in test: syncPendingReviews never called, no
  pack retirement) — the events stay queued and safe; the learner's sync
  button sends. Persisted: localStorage + the PG row (verified
  `offline_mode=manual, offline_manual_sync=t` in hanaso_runtime_qa).
- **Storage management** (`modules/offline/management.ts` +
  `components/offline/offline-lessons-manager.tsx`, mounted on Settings):
  the honest per-cache rows («صفحات درس: ۳ صفحه، ۳۱۴ کیلوبایت» /
  «صداها و داده‌های نوشتار: ۲۹ فایل، ۲۱۶ کیلوبایت»), the pending count,
  the browser estimate; the EXPLICIT confirm-gated «حذف محتوای
  دانلودشده» — verified live: lessons 3→0, media caches cleared, and the
  seeded PENDING OP SURVIVED (the law: unsynced events are never
  collateral damage); quota errors classified by the prepare flow.
- Stranger-ops surfacing: ops from another account on this browser show an
  honest warning row (never auto-replayed).
- Gates: unit **1997/1997** · integration **130 passed + 8 skipped** ·
  typecheck ✓ eslint ✓ prettier ✓ · build ✓.
- Screenshots: `download/of-cp2-manual-perlesson-download.png`,
  `of-cp2-off-mode.png`, `of-cp2-delete-confirmed.png`.

## CP3 status (2026-12-23) — DONE (the real offline sync)

The walk queue + the conflict law + the durable identity — everything
verified in the MANDATORY REAL e2e (the QA server process only stopped;
the production VPS never touched):

- **`modules/offline/walk.ts`** — the queue-aware station door: offline
  `enter`/`progress` QUEUE verbatim (the walk position syncs; idempotent
  server upserts); offline `complete` queues ONLY for teaching-only
  stations (a synthetic 200 carries `offlineQueued: true` — the completion
  screen renders + the honest note «پایان این درس روی دستگاه ثبت شد — با
  اتصال اینترنت… ثبت می‌شود»); an EXERCISE station's offline completion
  is refused honestly (the server's integrity law needs server-graded
  answers — the answer key never crosses, SKL-013) → the runner's existing
  offline completion panel; `grade`/`grade-block`/`hint`/`writing-practice`
  NEVER queue (the server's verdict is the truth).
- **The conflict law** (`reviews.ts`): a definitive server refusal
  (409/400/404) marks the op `conflicted` with the server's own Persian
  message — never silently dropped, never retried forever; surfaced in the
  manager (`data-offline-conflicts`) with an explicit discard; 5xx +
  network failures stay retryable (never data loss on a transient outage).
- **IDB v3**: the DURABLE account-marker home (`meta` store) + the
  self-heal (`restoreAccountMarkerIfNeeded`) — a hard browser kill (which
  loses the un-flushed localStorage but NOT IndexedDB commits) can no
  longer orphan the account's offline rows; every async read path restores
  first, and the default-parameter key resolution moved INSIDE the bodies
  (the call-time resolution bug — found live in the e2e).
- **SW v8 + the shell write-through**: a successful online navigation to a
  precached shell page refreshes the shell cache — a release that does not
  change sw.js's bytes can no longer serve a stale offline shell with dead
  chunk names (found live: the frozen v7 shell served DB_VERSION-2 code →
  VersionError → empty lists).
- **THE REAL E2E (all steps of the owner's mandatory scenario)**: login
  online → auto-prepare (2 lessons + map + 8 review cards) → **Chrome
  HARD-KILLED** → QA server stopped → Chrome relaunched (the same
  persistent profile) → the PWA opens offline: the offline home shows the
  account line (self-healed marker), both lessons and the review pack →
  the orientation lesson opened, WALKED and COMPLETED offline (the queue
  holds progress → progress → complete, account-stamped, unique ids) →
  the offline review rated 4 cards with the FULL rating set
  (again/hard/good/easy) → refresh + reopen offline (state persisted) →
  internet restored → the auto-sync fired → pending 0.
  **PostgreSQL verification**: exactly ONE station row (the replay hit the
  idempotent `already: true` — no double completion); exactly ONE revlog
  event per clientReviewId (the duplicate check returns empty); the
  server-computed FSRS dues match the rating law (again → +1min, good →
  +10min, hard → +6min, easy → +8 days). Screenshots:
  `download/of-cp3-offline-lesson-open.png`, `of-cp3-offline-review-open.png`,
  `of-cp3-offline-review-rated.png`, `of-cp3-after-sync-manager.png`.
- Gates: unit **2004/2004** · typecheck ✓ eslint ✓ prettier ✓ · build ✓.
- Honest limits (documented): an exercise station's offline completion is
  refused by the server's own integrity law (surfaced honestly — the task's
  «درس‌های وابسته به محتوای دانلودنشده قابل تکمیل آفلاین معرفی نشوند» in
  the answer-key direction); the graded exercises need the server.

## CP4 status (2026-12-23) — DONE

The wordmark dot IS the connection indicator (no new chrome, no new big
text — the same dot, now honest):

- **`modules/connection/status.ts`**: the three-state law — 'online' (the
  SERVER answered /api/health, a bounded no-store probe with a 4s abort),
  'offline' (the browser offline event OR a failed probe — deviceOffline
  tells the tooltip WHICH: «اینترنت قطع است» vs «سرور هاناسو در دسترس
  نیست»), 'syncing' (yellow — the sync engine's ACTIVITY: syncing or
  queued events waiting; NEVER conflated with connectivity — pinned by
  tests). The probe bound: mount + 'online' events (forced) + route
  changes + at most every 30s while a page is VISIBLE — never a loop;
  calls inside the window reuse the fresh-enough truth (pinned).
- **`components/connection/connection-dot.tsx`**: the dot replaces the
  decorative shu point in SiteNav's wordmark (renders on EVERY size — the
  top bar exists on mobile too); hover (title) AND tap open the same short
  explanation; aria-label always states the status in words (never color
  alone); aria-expanded button + a pointer-dismiss popover.
- **The SW write-through extended**: a successful ONLINE navigation to a
  prepared lesson page refreshes the lessons cache entry — prepared pages
  never serve a stale release's HTML offline (found live: the cached map
  still rendered the pre-dot build until its first online visit).
- **REAL browser QA (all four transitions)**: green online + the tooltip;
  server STOPPED + reload → red with «سرور هاناسو در دسترس نیست» while
  navigator.onLine=true (the probe's distinction, live); CDP device
  offline → INSTANT red «اینترنت قطع است»; reconnect → green again (the
  forced re-probe). Screenshots: `download/of-cp4-dot-green-online.png`,
  `of-cp4-dot-green-tooltip.png`, `of-cp4-dot-offline-device.png`,
  `of-cp4-dot-offline-server.png`.
- Gates: unit **2009/2009** (5 new connection laws) · typecheck ✓ eslint ✓
  prettier ✓ · build ✓.

## CP5 status (2026-12-23) — DONE

The Android back-button law (`components/navigation/back-guard.tsx`,
mounted in the root layout):

- **Direct-entry internal pages → the PARENT route** (never an unexplained
  exit): a fresh document load of /review/all, a station, /settings/security
  … arms ONE sentinel history entry; the hardware back consumes it → the
  guard soft-navigates to the parent (the task's mapping — card → hub,
  station → map, settings sub → settings main, lesson → its map; UNKNOWN
  surfaces fall back to the browser default). In-app soft navigations
  carry real history — the default back just works (no re-arm, no traps:
  pinned by tests).
- **Home double-back-to-exit**: the first back toasts «برای خروج، دوباره
  بازگشت را بزن» (the app's ONE toast door — `notify`; a direct sonner
  import rides a duplicated module store and never renders — found live)
  + re-arms; a second back within ~2s ALLOWS the exit (the standalone app
  closes / the tab's own default — never force-closed); a later press
  starts the prompt over.
- **Back NEVER logs out**: the guard is pure navigation — no cookie, no
  session, no account API anywhere in it (pinned by the code law + tests).
- Two REAL compilation/runtime bugs found live and fixed: (1) the SWC
  minifier folds `sentinel = null` INTO the adjacent property read
  (`(l=null).kind` → TypeError) — the takeSentinel() function boundary
  stops it; (2) a synchronous `router.push` inside popstate is overridden
  by Next's own popstate re-sync — the redirect is deferred 120ms.
- **REAL browser QA (360×640, the mobile viewport)**: home first back →
  the toast renders + re-armed (no console errors); second back → the
  exit allowed; a DIRECT /review/all load → back → /review (the hub); a
  DIRECT station load → back → its map. Screenshots:
  `download/of-cp5-exit-toast.png`, `of-cp5-parent-redirect.png`.
- Gates: unit **2015/2015** (6 new back-guard laws) · typecheck ✓ eslint ✓
  prettier ✓ · build ✓.

## CP6 status (2026-12-23) — DONE

The offline review box redesign (VISUAL ONLY — the CP2 behavior laws
untouched):

- One compact card: `rounded-2xl border p-4` + the standard `mt-6` spacing
  from its neighbors (no gluing); measured height 360px at 360×640 (the
  old tall box shrank) with ZERO horizontal scroll.
- The mode control is a proper SEGMENTED control (one row, three equal
  segments — خودکار/دستی/غیرفعال — never wraps; the active segment rides
  the indigo fill).
- The prepared status is ONE line («۳ کارت برای مرور آفلاین آماده است
  (تازه)»); the pending-sync badge rides the header row; the storage
  estimate is a quiet sub-row under a hairline divider.
- The action hierarchy is honest: the primary prepare/refresh (the shared
  button module's letterpress tokens), the secondary sync (the line
  affordance), the tertiary «شروع مرور آفلاین» as a quiet link.
- Token-driven light + dark (no hardcoded colors); the manual filter is a
  compact inline select (manual mode only).
- Screenshots: `download/of-cp6-box-360-light.png`, `of-cp6-box-360-dark.png`,
  `of-cp6-box-desktop.png` (all non-blank, verified).
- Gates: unit 2015/2015 · typecheck ✓ eslint ✓ prettier ✓ · build ✓.

## Next step

CP7 — the daily-goal law refinements.
