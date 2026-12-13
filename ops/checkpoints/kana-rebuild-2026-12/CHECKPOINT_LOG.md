# KANA REBUILD 2026-12 — CHECKPOINT LOG

Running log; newest at the bottom. Every stage: commit, push, test result,
decision, incident. After any session interruption, resume from the last entry.

---

## CP-1 · 2026-12-12 22:38 — content rebuild landed (commit 67c9974)

- Both chapters fully regenerated from the authoring pack via the sandbox
  pipeline; boundary contract applied; batch-3 audio (15 hostwords m4a+opus);
  legacy practice banks deleted; eqa-waivers updated; levels/glyph-budget
  re-pinned. Committed and pushed as `feat(content): kana ch01/01+ rebuild —
  boundary contract + batch-3 audio (CP-1)`.

## CP-2 · 2026-12-12 23:42 — test-suite migration (commit 25261b2)

- Full test suite migrated to the new chapters (unit files re-pinned to the new
  station/exercise ids; old-slug references remapped per MIGRATION-GUIDE).
- `ops/checkpoints/kana-rebuild-2026-12/MIGRATION-GUIDE.md` written (slug map,
  structure facts, rules of engagement).
- Known remaining at that moment: 2 integration-pg failures (below) — CI
  correctly red on them.

## 2026-12-12 23:43 — knowledge-registry release snapshot regenerated (787b6a9)

## 2026-12-12 23:48 — ops(sql) 0019 placeholder (a9ad177)

- `ops/sql/0019_kana_rebuild_progress_reset.sql` committed EMPTY as a
  placeholder — real SQL still owed (see CURRENT_STATE Next step 2).
- CI on a9ad177: unit 145/145 files green; integration-pg RED on exactly two
  tests:
  1. migrate-seed: lessons count expected 89, actual 91 (rebuild changed
     38+20 → 32+28 stations; 1+32+28+30 = 91).
  2. transaction-concurrency: FK violation on old station slug
     stn-kana-h1 (removed by the rebuild).

## CP-3 · 2026-12-13 ~08:00 — integration suite re-pinned + local PG staged

- Session recovered from GitHub (branch tip a9ad177) — NO work lost.
- Staged a portable PostgreSQL 18.7 in the sandbox (PGDG debs extracted
  user-space: postgresql-18 + client-18 + libpq5 + liburing2; pg_ctl on
  127.0.0.1:5433, trust auth, data dir /tmp/pg18data, socket /tmp/pg18sock).
- Test fixes (tests only — content frozen):
  - migrate-seed.spec.ts: lessons 89 → 91, comment documents the rebuild
    truth (1 anchor + 90 stations = 32+28+30).
  - transaction-concurrency.spec.ts: stn-kana-h1 → stn-kana-02-hira-vowels
    (same semantic station — the hiragana vowels station — new deterministic
    content id).
- Local verification, ALL GREEN on real PG 18.7:
  - integration-pg: 15 files, 99 passed + 1 conditional skip
  - unit: 145 files, 1594 tests passed
  - prettier --check / tsc --noEmit / eslint: clean
- CURRENT_STATE.md written; committing + pushing this checkpoint now.

## CP-4 · 2026-12-13 ~08:30 — 0019 progress-reset SQL written + proven

- CP-3 verified on GitHub Actions: ALL THREE CHECKS GREEN (compose smoke incl.
  pgbouncer + backup drill; format/lint/typecheck/test/integration-PG18/
  build/audit/smoke; GHCR image skipped as designed on branch builds).
- `ops/sql/0019_kana_rebuild_progress_reset.sql` — the REAL reset (was an empty
  placeholder since a9ad177). Scope = strictly the two rebuilt chapters, old
  AND new ids (unit ids are uuidv5 of the unchanged chapter slugs):
  station_progress (unit-join), chapter_progress (2 units),
  dialogue_mastery_attempts (kana-welcome-01 + kana-expansion-01 dialogues),
  lesson_progress, practice_sessions skill='kana', learning_object_states
  skill='kana', the whole kana SRS bank (cards/revlogs/sessions — the kana
  bank IS these chapters), fsrs kn-% cards + revlogs, vocab_srs rows
  enrolled from stn-kana-%/stn-kxp-%, review_all sessions with kana queue
  entries, + prune of the stale pre-rebuild content.lessons of the two
  units. Accumulating audit backups (CREATE IF NOT EXISTS + INSERT ON
  CONFLICT DO NOTHING) → re-run-safe; verification SELECT at the end.
  Found + fixed during testing: jsonb containment (`queue @> '[{"kind":
  "kana"}]'`) instead of a text LIKE — jsonb renders `"kind": "kana"` with
  spaces, a LIKE would silently match NOTHING.
- `ops/sql/0019_kana_rebuild_progress_reset_rollback.sql` — restores from the
  audit tables in FK order (lessons first).
- Derivation + proof scripts (committed for re-verification):
  - `apps/web/scripts/kana-rebuild-derive-ids.ts` — the 60 station/unit/
    dialogue uuidv5 ids straight from db/ids.ts + listChapters().
  - `apps/web/scripts/kana-rebuild-0019-itest.ts` — the honest integration
    test: fresh DB (91 lessons) + synthetic PRE-REBUILD state (old-slug
    lessons, old station_progress, kana SRS, kn- fsrs, kana-enrolled vocab,
    review_all queue with kana entries) + CONTROLS that must survive
    (fm01 station/chapter progress, vocab practice, w- fsrs card, fm01 vocab
    card). Result on real PG 18.7: **35/35 PASS** — reset works, controls
    untouched, re-run idempotent, rollback restores (95 lessons back).
- NEXT (CP-5): UNLOCK_ALL_MODE check + the two-chapter access QA on a real
  built app, then merge PR #286 → production pipeline.
