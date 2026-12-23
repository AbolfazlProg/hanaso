# OFFLINE-FIRST — CHECKPOINT LOG (2026-12-23)

> Append-only. One entry per checkpoint: what was done, the gates, the
> commit SHA. GitHub is the primary home.

## CP0 — the audit (2026-12-23)

- Branch `feat/offline-first-experience` created from main @ 37aea439.
- Environment rebuilt after a sandbox recycle: pnpm install (frozen), PG18
  re-inited (`data` dir was corrupt post-recycle; QA worlds re-created +
  migrate + seed + seed:curriculum).
- Baseline gates: unit **1979/1979** · integration **127 passed + 8
  skipped** · typecheck ✓ eslint ✓ prettier ✓.
- Audit verdict recorded in CURRENT_STATE.md: the PWA/SW/offline-review
  stack is REAL and healthy (kept); the true gaps are the offline app shell
  (dynamic pages + identity), lesson completion queueing, the header status
  dot, the mobile back law, the offline box design, the goal edge states,
  and the missing loading system.
- Commit: (this commit)

## CP1 — the real offline app shell (2026-12-23)

- SW v7: `hanaso-lessons` fixed-name cache (survives worker updates —
  verified v6→v7), 3-step navigation fallback (exact → query-variant →
  shell).
- `/api/offline/lessons/plan`: account-gated, frontier + next core station
  (real prerequisites) + map, release id.
- `modules/offline/lessons.ts`: HTML caching + chunk/media extraction from
  the inline flight data + metadata + media-eviction resilience pass.
- `modules/offline/account.ts`: the non-sensitive marker + learnerKey
  scoping + the bounded single-flight check (login race fixed).
- IDB v2: `lessons` store, packs re-keyed per learner, pending stamped.
- The offline home (`/offline` + `offline-home-sections.tsx`): lessons,
  review pack, pending count, account name, honest server note.
- Engines re-run on route changes (`usePathname`).
- Tests: 13 new (account 6, lessons 5, sync stranger-ops 1, contract 1);
  unit **1992/1992**; integration plan spec 3/3; gates green.
- REAL browser QA with the QA server STOPPED (production untouched):
  offline home lists both lessons; lesson 1 opens + dialogue audio plays
  from cache; lesson 2 opens; back-to-map `?s=` renders the journey;
  /settings + /stats honestly offline. 5 screenshots in download/.
- Commit: (this commit)

## CP2 — modes with real behavior + storage management (2026-12-23)

- Migration 0026: offline_manual_sync (the SEPARATE manual-sync opt-in,
  default false) + prefs schema/API/localStorage mirror.
- prepareSingleLesson + fetchLessonPlan: the per-lesson download door
  (plan-gated — locked/completed stations refuse honestly).
- modules/offline/management.ts + offline-lessons-manager.tsx (Settings):
  the storage panel + the confirm-gated explicit removal (pending ops
  NEVER touched).
- The auto engine's sync gate: manualSync on → only the button sends.
- Browser-verified: manual reload prepares nothing; per-lesson remove +
  download round-trip; off keeps everything; delete clears lessons/media
  with the pending op surviving; mode + manualSync persisted to PG.
- Gates: unit 1997/1997 · integration 130+8 skipped · all green.
- Commit: (this commit)

## CP3 — the real offline sync (2026-12-23)

- modules/offline/walk.ts: the queue-aware station door (enter/progress/
  complete queue; exercise completions refused honestly; graded actions
  never queued).
- The conflict law: 409/400/404 → kept + flagged + surfaced + explicit
  discard; 5xx/network retry.
- IDB v3: the durable account marker + self-heal (hard-kill safe); the
  default-param key-resolution fix; SW v8 shell write-through.
- The REAL e2e (hard browser kill, real disconnect): lesson completion
  queued + 4 review ratings offline → auto-sync → PG: exactly-once events,
  idempotent completion, server-computed dues.
- Gates: unit 2004/2004, all green.
- Commit: (this commit)

## CP4 — the header connection dot (2026-12-23)

- modules/connection/status.ts: 3-state law (online/offline/syncing, the
  bounded 30s health probe, instant offline events, sync never conflated).
- connection-dot.tsx in the SiteNav wordmark: tap/hover tooltip, aria-label
  words, never color alone.
- SW write-through extended to prepared lesson pages (stale-release guard).
- Browser QA: green / server-down (device online) / device-offline /
  reconnect — all four transitions live + 4 screenshots.
- Gates: unit 2009/2009.
- Commit: (this commit)

## CP5 — the mobile back law (2026-12-23)

- back-guard.tsx: parent-route fallbacks for direct entries, the home
  double-back-to-exit toast, never-logout (pure navigation).
- Fixed live: the SWC minifier's folded null-assignment miscompile
  (takeSentinel boundary) + the popstate push race (deferred redirect).
- The app's notify() door for the toast (a direct sonner import rides a
  duplicated module store).
- Browser QA (360x640): exit toast, allowed exit, runner→hub, station→map.
- Gates: unit 2015/2015.
- Commit: (this commit)

## CP6 — the offline box redesign (2026-12-23)

- offline-setup.tsx: the compact card (mt-6 spacing, 360px height at
  360x640, no horizontal scroll), the segmented mode control, one-line
  status, storage sub-row, the 3-level action hierarchy, light+dark.
- Behavior unchanged (CP2 laws); unit 2015/2015.
- Commit: (this commit)
