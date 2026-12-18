-- HANASO — 0020 ROLLBACK (the ですか / ですね grammar split reset).
--
-- Restores the rows archived by 0020_grammar_split_reset.sql from the
-- app.grammar_split_0020_* audit tables. Run inside a transaction:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 0020_grammar_split_reset_rollback.sql
--
-- HONEST LIMITS (read before running):
--   - ON CONFLICT DO NOTHING: rows that exist again since the reset (a learner
--     re-completed a grammar station and the fresh card enrolled) are NOT
--     overwritten — the archive is the union of every reset run.
--   - The restored `gr-desu-qa` row is the MERGED card's schedule; it is only
--     coherent together with an APP rollback to the pre-split image (the
--     split content treats gr-desu-qa as the ですか-only card).
--
BEGIN;

INSERT INTO app.grammar_srs_cards
SELECT * FROM app.grammar_split_0020_engine_cards ON CONFLICT DO NOTHING;

INSERT INTO app.fsrs_cards
SELECT * FROM app.grammar_split_0020_legacy_cards ON CONFLICT DO NOTHING;

INSERT INTO app.review_all_sessions
SELECT * FROM app.grammar_split_0020_review_sessions ON CONFLICT DO NOTHING;

COMMIT;
