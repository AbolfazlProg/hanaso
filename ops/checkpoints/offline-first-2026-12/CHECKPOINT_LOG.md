# OFFLINE-FIRST MISSION — CHECKPOINT LOG

One entry per checkpoint: what changed, what was tested, the commit
SHA. Every entry is pushed the moment it is committed.

---

## CP0 — the baseline audit (2026-12-23)

**Scope**: the mission's ordered pre-work — read the latest Repository /
Release / Branch / Checkpoint / CURRENT_STATE / CHECKPOINT_LOG, then
audit PWA install, SW/App Shell, cache, IndexedDB, the three offline
modes, PG sync, auth/session, navigation/history, the header status
dot, loading, and the daily-goal law — recording the REAL problems and
dependencies. No product code changed.

**State verified before anything else:**

- `main` @ 37aea439 == `origin/main`, working tree clean (the recycled
  filesystem's 0755 mode noise is ignored via local `core.fileMode
  false` — zero content diff, 2376 files, 0 insertions/deletions).
- **v47 release status VERIFIED**: `v1.1.0-hanaso47-r01` (tag exists,
  PRs #314/#315 merged) is APPLIED and live on production
  (`https://hanaso.ir/api/health` per the FINAL-QUALITY record; that
  mission's CURRENT_STATE says "live on production, nothing pending").
  No release action was pending for this mission — none taken.
- FINAL QUALITY docs located at
  `ops/checkpoints/final-quality-2026-12/` (CP-1..CP-8 all DONE);
  Phase-3 PWA docs at `ops/checkpoints/phase3-general-features-2026-12/`.

**Baseline health re-proven in this session** (environment first had to
be repaired after the sandbox recycle — PG18's data directory had lost
its empty sub-directories to the snapshot mechanism and was rebuilt
with the standard empty set; `node_modules` re-linked with
`pnpm install --frozen-lockfile`):

- Unit: **1979/1979 passed** (143.7s).
- PG18 integration (TEST_DATABASE_URL=…/postgres): **24 files, 127
  passed + 8 skipped** (34.7s).

**Audit verdict — the KEEP list and the GAP list** live in
`CURRENT_STATE.md` (sections "What is ALREADY REAL and must be KEPT"
and "Real problems found", G1..G11, each mapped to its owning CP).
Headlines: the offline review engine, SW v5 policy set, install/update
runtime, goal counting law, walk persistence, and reduced-motion infra
are REAL and stay; the real gaps are offline lesson access (G1/G2),
learner-scoping of IndexedDB (G3), the manual-mode per-lesson download
+ storage manager (G4/G10), the header dot being decorative (G5), zero
back/history handling (G6), the offline box UI pass (G7), the daily
goal message laws (G8), and the route-level-empty loading system (G9).

**Mission law reaffirmed**: nothing is rebuilt from scratch; every CP
ships changes + that stage's tests + its own commit + docs + push.

**Commit**: `7aa0b5a` (pushed to `origin/fix/offline-first` immediately).

---

## CP1 — the real whole-site offline foundation (2026-12-23)

**Scope**: offline App Shell + account state kept + the automatic
future-lesson pre-download + coexistence with the existing offline review
engine — the four sub-goals of the checkpoint, with the KEEP list untouched
(Review Queue / FSRS / Facet Selector / review sync NOT rebuilt).

**Shipped (full detail in CURRENT_STATE.md §CP1):**

- `composeStationRunnerData()` — ONE shared, answer-stripped composer for
  the online station page + the new `GET /api/curriculum/lesson-pack`
  (study-gate enforced: accounts + owner preview only; guest → 401
  `lesson-pack/no_account`; the frontier from the REAL journey resolvers;
  completed/locked/optional/draft never packed; `?count` 1..2; no-store).
- IndexedDB v2: `lessons` store + learner-scoped rekeying of
  `packs`/`pending` (G3 closed). The v1→v2 migration preserves every
  record under `legacy` — no unsynced event is ever dropped by the schema
  change; pending replay is learner-isolated + chronological.
- `components/offline/lesson-preloader.tsx` — the auto pre-download engine
  (once/session, fresh-skip dedupe, EXACT asset prefetch, scope mirror).
- `/learn/offline` — the force-static lesson shell rendering the SAME
  StationRunner with the honest offline degrade (`offline` prop): local
  snapshots own the walk, no dead-network POST attempts, grading/hints/
  completion degrade with connection-specific copy, the honest
  offline-completion panel (nothing faked as registered — PART1-FIX-1
  stands; the real queue-and-replay completion is CP-3's).
- The `/offline` HUB (local truth: lessons + review deck + pending count).
- SW v6: `/learn/offline` precached + `ignoreSearch` navigation matching
  + MEDIA_CACHE_MAX 200.

**Bugs found by the REAL tests (fixed in this checkpoint):** (1) a strict
cache match dead-ended `/learn/offline?c=&s=` into the generic offline
page — fixed with ignoreSearch navigation matching; (2) the standalone
QA-server run lacked the static assets (the Docker copy steps replicated
locally; `next start` is the sandbox QA path); (3) the guest pre-download
leak — a signed guest cookie passed `requireLearner` and pre-downloaded a
pack nobody owns — closed with the study-gate law on the route.

**Tests (this stage):** +19 unit laws (11 lesson-pack route, 5
lesson-store, 3 sync-engine, 1 SW-contract) — unit **1998/1998** ·
typecheck/eslint ✓ · production build ✓ (`○ /learn/offline`).

**Real-browser QA (the server KILLED — port verified closed):** the
preloader saved the account-scoped pack + 7 cached assets while online;
offline: `/` → the hub lists the lesson → the lesson OPENS (full runner,
dialogue audio PLAYS from cache, walk advances, honest offline completion
panel, offline reload works) → `/review/offline` intact → un-cached
dynamic pages fall to the hub (no white screen) → the v1→v2 migration run
live preserved the legacy pending op. Evidence:
`download/cp1-offline-hub.png`, `download/cp1-offline-lesson-playing.png`,
`download/cp1-offline-completion-panel.png`.

**Commit**: `9fb6eee` (pushed to `origin/fix/offline-first` immediately).

---

## CP2 — the three modes + the storage management (2026-12-23)

**Scope**: real behavioral differences for auto/manual/off, the per-lesson
download door with size display (G4), the storage manager (G10), mode
persistence across refresh/re-login/offline changes (G11) — building on the
CP-1 rails (pack API, lessons store, preloader), zero parallel systems.

**Shipped (full detail in CURRENT_STATE.md §CP2):**
- The ONE mode door `applyOfflineMode()` + `reconcileOfflineMode()` (the
  auto engine's mount/online moments): instant local truth, pending server
  flush for offline changes, fresh-device server adopt (G11), the
  `hanaso:offline-mode` event for open surfaces.
- `modules/offline/lesson-download.ts` — the manual door: frontier list
  with local state merge (dedupe at the LIST), explicit-station download,
  OFF refused before ANY network call, asset landing verification, honest
  quota/network classification.
- `modules/offline/storage.ts` + `components/offline/offline-manager.tsx`
  (mounted on /review): the measurement (packs, deck, protected pending,
  per-cache bytes, device quota bar) + the SAFE CLEANUP (stale packs +
  unreferenced media only; pending/fresh/shell never touched) behind a
  two-step confirmation.
- The `/offline` hub mode door (the only offline-reachable mode surface) +
  SW v7 (version bump; v6 caches retired per the release law).

**Tests (this stage):** +18 unit laws (8 mode, 6 download, 4 storage) —
unit **2016/2016** · typecheck/eslint ✓ · production build ✓ · PG18
integration **127 passed + 8 skipped** (the CP0 baseline, unchanged).

**Real-browser QA (server KILLED for every offline step — only the local
test server; no shared VPS service touched):** the A/B/C mode proof — the
SAME actionable setup (empty lessons store, cleared session flags, online
reload): auto downloaded (7 assets), manual downloaded NOTHING (0 fetches,
review deck preparedAt unchanged), off downloaded NOTHING with the door
client-refused; the sync law — an offline rating queued in manual
(`7221bf52…`) and another in off (`d1a87b48…`) each registered EXACTLY
ONCE in PG after reconnect (clientReviewId intact); the offline mode
change (hub door, server dead) flushed to the server on reconnect;
persistence across refresh / logout-relogin / browser close-reopen (state
restore) / fresh-device adopt; the storage manager cleanup freed a live-aged
stale pack + a planted orphan (۴۳۳ کیلوبایت) with the kept set intact.
Evidence: `download/cp2-manager-auto.png`,
`download/cp2-manual-download-door.png`,
`download/cp2-offline-mode-change.png`, `download/cp2-storage-manager.png`.

**Commit**: `084b4fd1` (pushed to `origin/fix/offline-first` immediately).

---

## CP3 — the real offline sync (2026-12-23)

**Scope**: the sensitive checkpoint — the offline lesson events queue +
replay with the review queue's exact laws (idempotency, ordering,
delete-only-after-2xx, PG the final authority), the seven-step sync
contract, and the FORCED real-device-style offline test in all three
modes. Zero parallel systems: the walk queue rides the same IDB, the same
engine moments, the same sync vocabulary.

**Shipped (full detail in CURRENT_STATE.md §CP3):**
- `modules/offline/walk-queue.ts` + IDB v3 `walks`: the walk-event queue
  (enter/progress anchors + the complete; the exercise-answer law stays
  — SKL-013, the question never leaves the learner offline);
- the COMPLETE dedup law (ONE pending complete per station);
- `syncWalkEvents()` — the seven-step walk sync in the ONE auto engine
  (every mode): 2xx+ok → delete + snapshot reconciliation; a structured
  409 → REFUSED (kept, never re-fired); outage → keep;
- the runner's offline wiring (position anchors + completion queue; the
  upgraded pending-registration panel copy);
- IDB v3 upgrade safety (the oldVersion-gated rekey) + the DB/SW
  bump-pair law (SW v8) — both found live in the forced test;
- the hub + storage manager count the walk events as protected.

**Tests (this stage):** +10 unit laws (queue + dedup + sync + the v3
contract) — unit **2028/2028** · typecheck/eslint ✓ · production build ✓ ·
PG18 integration **127+8sk** (the baseline).

**THE FORCED REAL TEST (server killed; only the local QA server):**
login → pre-download → real disconnect → the lesson opens → walked to
the end (the pending-registration panel) → multi-card multi-rating
offline (سخت/آسان/خوب/دوباره) → offline reload (all queues persist) →
reconnect → auto sync drains everything → **PG: every event exactly
once** (the 4 reviews with idempotency keys + honest due dates; the
completion once + the unit checkpoint cascade; the second completion
replayed to `already: true`). Three modes: manual (the full flow), off
(CP-2's proof), auto (a fresh offline rating once + the already:true
re-completion). Two live bugs found and fixed: the stale-shell
VersionError (the DB/SW bump-pair law) and the duplicate completes (the
dedup law — re-walked live). Evidence:
`download/cp3-offline-walk-end-panel.png`.

**Commit**: `96e17739` (pushed to `origin/fix/offline-first` immediately).

---

## CP4 — the header status dot (2026-12-23)

**Scope**: G5 — the decorative brand mark becomes the honest connection
dot; the connection truth module; the two-axis law (connection never
confused with pending sync); never navigator.onLine alone; never
over-polling.

**Shipped (full detail in CURRENT_STATE.md §CP4):**
- `modules/connection/health.ts` — the ONE connection store: browser
  events + a light health probe + the engine's free evidence + the
  adaptive next-check (30s while unreachable, 5min heartbeat while
  online, zero network before the first subscriber);
- `components/connection/status-dot.tsx` — the dot (green/grey/red/amber,
  never color alone: role=status + aria-live + the Persian label +
  tooltip) in the top bar's brand mark, the mobile bottom bar's pip, and
  the offline hub's heading; SW v9;
- the `hanaso:offline-sync` ping (the dot's pending count refreshes the
  moment a sync drains — the live-found staleness fix).

**Tests (this stage):** +8 unit laws — **2036/2036** · typecheck/eslint ✓ ·
production build ✓.

**Real-browser QA (server killed for the red/amber states):** GREEN
«اتصال به هاناسو برقرار است» · RED unreachable (online-but-server-dead)
· CHECKING during the probe · AMBER pending-sync «اتصال برقرار است · ۴
رویداد در انتظار همگام‌سازی» → drained → GREEN. Evidence:
`download/cp4-dot-green.png`, `download/cp4-dot-amber.png`,
`download/cp4-dot-unreachable.png`.

**Commit**: `0890c171` (pushed to `origin/fix/offline-first` immediately).


---

## CP5 — the mobile back law (2026-12-23)

**Scope**: G6 (zero back handling) closed from the ground up — the
internal-back routing, the home double-back exit, the dirty-form guard,
never a logout, no loops.

**Shipped (full detail in CURRENT_STATE.md §CP5):** the always-on-top
boundary guard (`__hanasoGuard`, a copied Next state + the same URL —
every back lands on the SAME page so forms never unmount) + the back-law
table (review card → /review, station → /learn, inner settings →
/settings, anything else → /, home → the double-back exit) + the
dirty-form confirm + the deferred router.push (the swallowed-push fix)
+ the exit toast. SW v10 (the shells carry the navigator).

**Tests (this stage):** +14 unit laws — **2050/2050** · typecheck/eslint
✓ · production build ✓.

**Real-browser QA:** all three routing laws ✓ (live back presses), the
home toast + the exit sequence ✓, the dirty form blocked with the typed
password SURVIVING the declined back ✓, the session survived every
dance ✓. Evidence: `download/cp5-back-exit-toast.png`.

**Commit**: `8de30753` (pushed to `origin/fix/offline-first` immediately).


---

## CP6 — the offline box redesign (2026-12-23)

**Scope**: G7 — UI ONLY (spacing, height, control hierarchy, storage
compactness, sync clarity); every data-* hook, the radiogroup semantics,
and the three-mode behavior stay byte-identical.

**Shipped (full detail in CURRENT_STATE.md §CP6):** the shared segmented
mode control (three surfaces, one component, the semantics preserved),
the compact review box with the primary/secondary hierarchy, the settings
mode box; the session surface audited as already meeting the bars. The
no-emoji gate caught one arrow glyph (fixed to a lucide icon).

**Tests (this stage):** the suite is the behavior gate — **2050/2050** ·
typecheck/eslint ✓ · production build ✓.

**Real-browser QA:** 360×640 (no h-scroll, box 343px, hooks intact), dark
mode, the mode switch live (local + server), 1280×800 desktop. Evidence:
`download/cp6-box-mobile-light.png`, `download/cp6-box-mobile-dark.png`,
`download/cp6-box-final.png`, `download/cp6-settings-desktop.png`.

**Commit**: `7fcc1b55` (pushed to `origin/fix/offline-first` immediately).


---

## CP7 — the daily-goal message laws (2026-12-23)

**Scope**: G8 — the queue-exhausted positive message, the new-user
neutral message, the same-day reactivation; the counting law (v47)
untouched; the bar stays honest.

**Shipped:** `modules/dashboard/goal-message.ts` (the pure four-state
law: reached / go / exhausted / quiet + the reactivation + the outage
degrade) + the GoalCard wiring (dueNow from the forecast,
data-goal-message for the audit) + the two new fa messages.

**Tests (this stage):** +7 unit laws — **2057/2057** · typecheck/eslint ✓
· production build ✓.

**Real-browser QA (live):** the queue drained through the online runner
→ `exhausted` with the positive message + the bar at 80% (honest);
`go` and `reached` verified live; `quiet` unit-proven on the same wiring.
Evidence: `download/cp7-goal-exhausted.png`.

**Commit**: `b36bb173` (pushed to `origin/fix/offline-first` immediately).


---

## CP8 — the professional loading system (2026-12-23)

**Scope**: G9 — the top progress bar + the structural skeletons + the
loading honesty, zero new libraries, the REAL main routes.

**Shipped (full detail in CURRENT_STATE.md §CP8):** the link-armed
indeterminate top bar (anti-flash ~150ms, the 300ms soft fade, the 12s
cap, reduced-motion static) + the 7 structural loading boundaries over
the shared skeleton component set (ink-shimmer, the honest aria label).
A live-found bug (the bar rendered during `pending` — a flash) was
caught by the unit law and fixed.

**Tests (this stage):** +9 laws — **2066/2066** · typecheck/eslint ✓ ·
production build ✓.

**Real-browser QA:** the bar's visible→fading→gone lifecycle on a real
nav click (phases captured); the skeletons' boundaries verified
structurally (the local server + prefetch hide the natural window —
noted honestly). Evidence: `download/cp8-progress-bar.png`.

**Commit**: `2bc94452` (pushed to `origin/fix/offline-first` immediately).


---

## CP9 — the final audit + the release-readiness report (2026-12-23)

**Scope**: the consolidated real-browser audit per area + SW v11 (the
final shell re-scrape) + the release-readiness report (NO merge, NO
deploy — the owner's order).

**The audit verdicts (the full matrix with citations lives in
RELEASE-READINESS.md):** the responsive matrix 20/20 (5 viewports × 4
routes, zero h-scroll) · the consolidated offline pass on the final
build (auto pre-download of the next 2 stations → the server killed →
the lesson opens/walks/queues → the reconnect sync drains → PG holds
the station-2 anchor + the session alive) · the PWA installability
contract (the manifest + the SW v11) · the cross-account isolation (a
single learner's ids across all four IDB stores) · every other area
carried from the CP1..CP8 live proofs.

**Commit**: `6e9fcd47` (pushed to `origin/fix/offline-first` immediately).

**THE MISSION IS COMPLETE — READY FOR THE OWNER'S MERGE REVIEW.**

---

## THE RELEASE — 2026-12-23 — v1.1.0-hanaso48-r02 LIVE on https://hanaso.ir (the owner-ordered merge + deploy, the usual SSH-free path)

**The owner's order**: merge and deploy via the standing path — GitHub
Actions, NO SSH. Every step below is the same channel v47 used.

- **PR #316** (`fix/offline-first` → `main`): CI green after three
  release-gate fixes (the checkpoints' local gates ran typecheck/eslint,
  CI runs the full ladder — found honestly, fixed honestly, each with its
  own commit on the branch):
  1. `258214d0` — the prettier pass over the 24 mission files (the format
     gate was the first red);
  2. `ca81e9a6` — two unused imports in the CP-8 loading test (the lint
     gate);
  3. `b14cc70d` — the DB-less smoke contract rides the CP-8
     streaming-shell law: the root `app/loading.tsx` boundary flushes the
     shell (HTTP 200 + the structural skeleton) and the
     assertProductionDatabase error aborts the stream — the gate now
     requires the skeleton marker «در حال بارگذاری…» present AND the
     home-data marker «قدم بعدیِ امروز آماده است» absent (the DEV-STORE
     regression the gate exists for), with `/api/ready` 503 staying THE
     refusal. Verified against the real DB-less body first.
- **Squash-merge**: `5ff1a630` («feat: OFFLINE-FIRST — whole-site
  offline, the three modes, the real sync, the status dot, the back law,
  the loading system (#316)»).
- **r01** (run 51403697545): image pushed, digest
  `sha256:883722bdc01b…def976`, release `v1.1.0-hanaso48-r01` published,
  apply **FAILED CLOSED** (nothing changed): `/opt/hanaso-src` carried a
  LIVE-ONLY tracked patch — `extra_hosts: "mail.hanaso.ir:172.18.0.1"`
  on web+worker (SMTP TLS through the postfix submission listener on the
  docker bridge, patched on the VPS 2026-12-23 15:22 UTC, never
  committed). The applier's own law decides the fix: every applied file
  (compose included) comes from a git commit — so the patch was committed
  (`5bfb1f18`), not stashed.
- **r02** (run 51405404456): image
  `ghcr.io/abolfazlprog/hanaso:5bfb1f18…`, digest
  `sha256:d4badd15a59b…460e0`, release `v1.1.0-hanaso48-r02`
  (`apply_sql: none` — the mission ships no PG migration; the client
  bumps SW v11 + IDB v3 ride the release). The r01 tag stays published as
  immutable evidence.
- **The apply (the official No-SSH owner channel — the ttyd web terminal
  at ops.hanaso.ir, driven by the sandbox `scripts/vps.mjs`)**: the
  registry tag verified at the manifest digest BEFORE the run
  (`docker manifest inspect -v` → `sha256:883722bd…`/r01 then the r02
  tag → `sha256:d4badd15…`); the clone aligned to `5bfb1f18` (the live
  patch discarded and re-materialized FROM git — tracked-clean); the
  applier ran manifest verify → backup → digest-gated pull → migrate
  (no SQL; last migration stays 0025) → staged swap web+worker → tier
  gates. Zero downtime; postgres + pgbouncer + the shared msg-* stack
  never touched; the previous image kept for rollback.
- **production-verify** run 51408682040 → **PUBLIC OK**
  (`https://hanaso.ir/api/health` = `1.1.0-hanaso48-r02` @ `5bfb1f18…`,
  ok:true).
- **The real-browser QA on hanaso.ir** (Chromium 390×844): the health
  JSON `1.1.0-hanaso48-r02 @ 5bfb1f18a802…`; the home renders the
  greeting + the goal card + the forecast + the quiet PWA install offer;
  the live service worker is **`hanaso-pwa-v11`** (cache
  `hanaso-pwa-v11-shell`) — the CP-9 version on production; `/offline`
  is the real hub: the connection status dot label, the lesson/review
  sections, the three-mode radiogroup («خودکار» checked default), the
  retry door. Evidence: `download/v48-home-prod.png`,
  `download/v48-offline-hub-prod.png`.

**The OFFLINE-FIRST mission is COMPLETE and LIVE on
https://hanaso.ir. Nothing pending.**
