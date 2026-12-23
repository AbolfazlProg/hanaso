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
