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
