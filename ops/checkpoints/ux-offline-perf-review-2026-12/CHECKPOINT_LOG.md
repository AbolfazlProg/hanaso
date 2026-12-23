# CHECKPOINT_LOG — مأموریت «UX / OFFLINE / PERFORMANCE / REVIEW» (CP0..CP9)

## CP0 — 2026-12-24 — the baseline audit + the root-cause map + the branch

- Read the project state FIRST: `HANASO-PEDAGOGICAL-STANDARD.md` (the SKL
  laws — answer keys server-side online, one item/one FSRS card), the
  offline/review/deployment docs, and the LIVE mission records
  (`ops/checkpoints/offline-first-2026-12/` — PR #316 is live as
  `1.1.0-hanaso48-r02`; its lesson-pack API, walk queue, connection dot,
  mobile back law and route skeletons are the FOUNDATION, not a rebuild
  target).
- Discovered the local clone was BEHIND origin (37aea439 vs b84d8ff4 —
  the OFFLINE-FIRST release landed from the previous session).
  Fast-forwarded with `core.fileMode false` (the recycled fs marks every
  file 0755 — noise, not change).
- Baseline regression re-run at b84d8ff4 in THIS sandbox: unit
  **2066/2066** · PG18 integration **127 passed + 8 skipped** · tsc 0.
- Environment notes for future sessions: PG18 via
  `bash /home/z/my-project/scripts/pg18-start.sh` (port 5433, data in
  /tmp — recreated automatically); pnpm via `npm i -g pnpm@12.16.1`
  (corepack symlink denied); the vitest integration run needs
  TEST_DATABASE_URL=postgresql://postgres@127.0.0.1:5433/postgres.
- Root-cause map with file:line evidence + per-CP fix plans:
  `docs/missions/UX-OFFLINE-PERF-REVIEW-ROOT-CAUSES.md`. Headline root
  causes: CP1 generic skeleton primitives (rounded-xl bars ≠ the real
  per-route geometry) + the composite-kana `aspect-square` skeleton
  mismatch; CP2 the ONLY `target="_blank"` is an INTERNAL link +
  `notificationclick`'s `client.navigate`/`openWindow` behavior; CP3 the
  v48 law deliberately skips offline grading → PART1-FIX-1 blocks the walk
  at the first exercise (the owner's acceptance test FAILS today); CP4 no
  Background Sync / no backoff / no visibilitychange retry; CP5 no
  offline surface on Home; CP6 the serial Home resolve chain + the
  3.9k-line station-runner island (numbers to be measured); CP7
  `buildModeQueue`'s due-gate drops future-step learning cards + the
  runner's done screen has no waiting/learn-ahead state (ts-fsrs 6.0.0 =
  FSRS-6 defaults = Anki defaults — the ENGINE is right, the SESSION LOOP
  is wrong); CP8 `font-black` (900) on every Japanese glyph surface +
  `chrk`→«عبارت» taxonomy (は = واژه by nature).
- Branch `fix/ux-offline-perf-review` created from main @ b84d8ff4;
  commit + push (this entry).
