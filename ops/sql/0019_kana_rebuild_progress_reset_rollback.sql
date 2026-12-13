-- HANASO — 0019 ROLLBACK (kana chapters rebuild progress reset).
--
-- Restores the rows archived by 0019_kana_rebuild_progress_reset.sql from
-- the app.kana_rebuild_0019_* audit tables. Run inside a transaction:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 0019_kana_rebuild_progress_reset_rollback.sql
--
-- HONEST LIMITS (read before running):
--   - ON CONFLICT DO NOTHING: rows that exist again since the reset (a
--     learner re-walked a station) are NOT overwritten — the reset's own
--     re-runs are also snapshot-accumulating, so the archive is the union.
--   - The stale pre-rebuild content.lessons rows are restored verbatim; if
--     the curriculum seed re-ran meanwhile, the fresh rows win (conflict).
--   - After rolling back, drop the audit tables only when the restore is
--     verified — they are the ONLY other copy.

BEGIN;

-- FK order: the stale content lessons FIRST (station_progress and
-- lesson_progress reference them), then the app rows.
INSERT INTO content.lessons
SELECT * FROM app.kana_rebuild_0019_stale_lessons ON CONFLICT DO NOTHING;

INSERT INTO app.station_progress
SELECT * FROM app.kana_rebuild_0019_station_progress ON CONFLICT DO NOTHING;

INSERT INTO app.chapter_progress
SELECT * FROM app.kana_rebuild_0019_chapter_progress ON CONFLICT DO NOTHING;

INSERT INTO app.dialogue_mastery_attempts
SELECT * FROM app.kana_rebuild_0019_mastery_attempts ON CONFLICT DO NOTHING;

INSERT INTO app.lesson_progress
SELECT * FROM app.kana_rebuild_0019_lesson_progress ON CONFLICT DO NOTHING;

INSERT INTO app.practice_sessions
SELECT * FROM app.kana_rebuild_0019_practice_sessions ON CONFLICT DO NOTHING;

INSERT INTO app.learning_object_states
SELECT * FROM app.kana_rebuild_0019_learning_objects ON CONFLICT DO NOTHING;

INSERT INTO app.kana_srs_cards
SELECT * FROM app.kana_rebuild_0019_kana_cards ON CONFLICT DO NOTHING;

INSERT INTO app.kana_srs_revlogs
SELECT * FROM app.kana_rebuild_0019_kana_revlogs ON CONFLICT DO NOTHING;

INSERT INTO app.kana_srs_sessions
SELECT * FROM app.kana_rebuild_0019_kana_sessions ON CONFLICT DO NOTHING;

INSERT INTO app.fsrs_cards
SELECT * FROM app.kana_rebuild_0019_fsrs_cards ON CONFLICT DO NOTHING;

INSERT INTO app.fsrs_revlogs
SELECT * FROM app.kana_rebuild_0019_fsrs_revlogs ON CONFLICT DO NOTHING;

INSERT INTO app.vocab_srs_cards
SELECT * FROM app.kana_rebuild_0019_vocab_cards ON CONFLICT DO NOTHING;

INSERT INTO app.vocab_srs_revlogs
SELECT * FROM app.kana_rebuild_0019_vocab_revlogs ON CONFLICT DO NOTHING;

INSERT INTO app.vocab_srs_sessions
SELECT * FROM app.kana_rebuild_0019_vocab_sessions ON CONFLICT DO NOTHING;

INSERT INTO app.review_all_sessions
SELECT * FROM app.kana_rebuild_0019_review_all_sessions ON CONFLICT DO NOTHING;

-- restore report
SELECT 'station_progress' AS restored, count(*) FROM app.kana_rebuild_0019_station_progress
UNION ALL SELECT 'chapter_progress', count(*) FROM app.kana_rebuild_0019_chapter_progress
UNION ALL SELECT 'mastery_attempts', count(*) FROM app.kana_rebuild_0019_mastery_attempts
UNION ALL SELECT 'lesson_progress', count(*) FROM app.kana_rebuild_0019_lesson_progress
UNION ALL SELECT 'practice_sessions', count(*) FROM app.kana_rebuild_0019_practice_sessions
UNION ALL SELECT 'learning_objects', count(*) FROM app.kana_rebuild_0019_learning_objects
UNION ALL SELECT 'kana_srs_cards', count(*) FROM app.kana_rebuild_0019_kana_cards
UNION ALL SELECT 'kana_srs_revlogs', count(*) FROM app.kana_rebuild_0019_kana_revlogs
UNION ALL SELECT 'kana_srs_sessions', count(*) FROM app.kana_rebuild_0019_kana_sessions
UNION ALL SELECT 'fsrs_cards', count(*) FROM app.kana_rebuild_0019_fsrs_cards
UNION ALL SELECT 'fsrs_revlogs', count(*) FROM app.kana_rebuild_0019_fsrs_revlogs
UNION ALL SELECT 'vocab_srs_cards', count(*) FROM app.kana_rebuild_0019_vocab_cards
UNION ALL SELECT 'vocab_srs_revlogs', count(*) FROM app.kana_rebuild_0019_vocab_revlogs
UNION ALL SELECT 'vocab_srs_sessions', count(*) FROM app.kana_rebuild_0019_vocab_sessions
UNION ALL SELECT 'review_all_sessions', count(*) FROM app.kana_rebuild_0019_review_all_sessions
UNION ALL SELECT 'stale_lessons', count(*) FROM app.kana_rebuild_0019_stale_lessons;

COMMIT;
