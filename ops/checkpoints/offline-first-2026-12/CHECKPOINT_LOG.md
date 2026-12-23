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
