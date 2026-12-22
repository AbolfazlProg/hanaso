# CHECKPOINT LOG — FINAL UX PASS (owner order 2026-12-22)

Format: UTC date — branch/commit — what was proven, what changed, push state.

## CP-0 — 2026-12-22 — Audit + plan (branch `fix/final-ux-pass`, from main @ de5ed6ae)

- Repo verified: main = deploy-fix #312 (Phase-3 PR #308 `ea560429` merged;
  releases v1.1.0-hanaso45-r01/r02 shipped). Sandbox recycled → node_modules
  reinstalled, PG18 re-initialized (the recycled data dir lost pg_notify),
  hanaso_qa migrated (0024 head) + seeded (91 stations). Local main reset to
  origin/main (mode-only noise neutralized).
- Feature audit against CODE (table in CURRENT_STATE.md): dark palette exists
  but low-contrast (selected/active ~2.2:1 on card, disabled ≈ enabled);
  shortcuts match `event.key` → dead on a Persian layout; the palette carries
  a SECOND disabled help list; the goal card redirects to /settings; Home
  renders the duplicated ProgressSummary; offline review is real but
  MANUAL-prepare only; Settings is one ~10-section list; no scrollbar
  styling anywhere.
- Release law unchanged (Actions → GHCR → manifest → applier → hanaso.ir).
- Code changed in CP-0: none. Pushed with this entry.
