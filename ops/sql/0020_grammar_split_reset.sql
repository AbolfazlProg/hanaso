-- HANASO — 0020 grammar split reset (ですか / ですね — the merged review card).
--
-- WHY (GRAMMAR-SPLIT 2026-12-18): the shipped chapter first-meeting-01 carried
-- ONE merged grammar cluster `gr-desu-qa` with pattern «ですか / ですね» — two
-- independent grammar targets sharing ONE review card. The fix splits it into
-- `gr-desu-qa` (AはBですか, teaching home stn-fm01-05-grammar-qa) and the NEW
-- `gr-desune` (Aですね, teaching home stn-fm01-desune) — each with its own
-- three-face review item and its own FSRS card. Every learner row pinned to
-- the OLD merged card is RESET here so both independent cards enroll fresh
-- from the real station-completion / backfill path (never duplicated: the
-- engine enrolls with ON CONFLICT DO NOTHING on (user_id, grammar_id)).
--
-- Pre-launch reality (owner directive 2026-12-18): the platform has no real
-- learners — the affected rows are QA accounts. This reset is the explicit,
-- limited, recoverable safety net (audit tables below; before/after counts
-- are printed by the run).
--
-- SCOPE — strictly the merged grammar card, both engines:
--   app.grammar_srs_cards       grammar_id = 'gr-desu-qa' (the merged engine card)
--   app.fsrs_cards             item_id = 'gr-fm01-desu-qa' (the legacy merged row,
--                              kind 'gr' + its retired 'gr-migrated' tombstone)
--   app.review_all_sessions    pinned queues containing either the engine ref
--                              {kind:'grammar', id:'gr-desu-qa'} or the legacy
--                              ref {kind:'legacy', id:'gr-fm01-desu-qa'} — the
--                              pinned position is a cache; it rebuilds from the
--                              live queue on the learner's next visit.
--
-- NEVER touched: every other grammar cluster's cards (gr-desu-identity, gr-mo,
-- gr-dewa-arimasen, gr-kara-kimashita), vocab/kana/kanji cards, users/auth,
-- learning_events, and BOTH revlog tables (grammar_srs_revlogs + fsrs_revlogs
-- stay as the append-only audit trail — the queue reads cards only, so the old
-- reviews remain honest history without affecting any schedule).
--
-- Run inside a transaction, AFTER the apply-release .env/pg_dump backup:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 0020_grammar_split_reset.sql
-- Rollback: 0020_grammar_split_reset_rollback.sql (restores from the
-- app.grammar_split_0020_* audit tables created below).
--
-- Idempotent AND re-run safe: the audit tables accumulate
-- (CREATE IF NOT EXISTS + INSERT ON CONFLICT DO NOTHING).

BEGIN;

-- ————— 0) audit backups (rollback source; never read by the app) —————
CREATE TABLE IF NOT EXISTS app.grammar_split_0020_engine_cards (LIKE app.grammar_srs_cards INCLUDING ALL);
INSERT INTO app.grammar_split_0020_engine_cards
SELECT * FROM app.grammar_srs_cards
WHERE grammar_id = 'gr-desu-qa'
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.grammar_split_0020_legacy_cards (LIKE app.fsrs_cards INCLUDING ALL);
INSERT INTO app.grammar_split_0020_legacy_cards
SELECT * FROM app.fsrs_cards
WHERE item_id = 'gr-fm01-desu-qa'
ON CONFLICT DO NOTHING;

-- NOTE: jsonb containment — NEVER a text LIKE (jsonb renders "kind": "grammar"
-- with spaces; a LIKE on '"kind":"grammar"' would silently match nothing).
CREATE TABLE IF NOT EXISTS app.grammar_split_0020_review_sessions (LIKE app.review_all_sessions INCLUDING ALL);
INSERT INTO app.grammar_split_0020_review_sessions
SELECT * FROM app.review_all_sessions
WHERE queue @> '[{"kind":"grammar","id":"gr-desu-qa"}]'::jsonb
   OR queue @> '[{"kind":"legacy","id":"gr-fm01-desu-qa"}]'::jsonb
ON CONFLICT DO NOTHING;

-- ————— 1) the reset itself —————
-- before counts (the apply log prints them)
DO $$
DECLARE
  engine_count  integer;
  legacy_count  integer;
  session_count integer;
BEGIN
  SELECT count(*) INTO engine_count  FROM app.grammar_srs_cards WHERE grammar_id = 'gr-desu-qa';
  SELECT count(*) INTO legacy_count  FROM app.fsrs_cards          WHERE item_id   = 'gr-fm01-desu-qa';
  SELECT count(*) INTO session_count FROM app.review_all_sessions
   WHERE queue @> '[{"kind":"grammar","id":"gr-desu-qa"}]'::jsonb
      OR queue @> '[{"kind":"legacy","id":"gr-fm01-desu-qa"}]'::jsonb;
  RAISE NOTICE 'grammar-split 0020 BEFORE: engine_cards=%, legacy_cards=%, pinned_sessions=%',
    engine_count, legacy_count, session_count;
END $$;

DELETE FROM app.grammar_srs_cards
WHERE grammar_id = 'gr-desu-qa';

DELETE FROM app.fsrs_cards
WHERE item_id = 'gr-fm01-desu-qa';

DELETE FROM app.review_all_sessions
WHERE queue @> '[{"kind":"grammar","id":"gr-desu-qa"}]'::jsonb
   OR queue @> '[{"kind":"legacy","id":"gr-fm01-desu-qa"}]'::jsonb;

DO $$
DECLARE
  engine_count  integer;
  legacy_count  integer;
  session_count integer;
BEGIN
  SELECT count(*) INTO engine_count  FROM app.grammar_srs_cards WHERE grammar_id = 'gr-desu-qa';
  SELECT count(*) INTO legacy_count  FROM app.fsrs_cards          WHERE item_id   = 'gr-fm01-desu-qa';
  SELECT count(*) INTO session_count FROM app.review_all_sessions
   WHERE queue @> '[{"kind":"grammar","id":"gr-desu-qa"}]'::jsonb
      OR queue @> '[{"kind":"legacy","id":"gr-fm01-desu-qa"}]'::jsonb;
  RAISE NOTICE 'grammar-split 0020 AFTER: engine_cards=%, legacy_cards=%, pinned_sessions=%',
    engine_count, legacy_count, session_count;
  IF engine_count <> 0 OR legacy_count <> 0 THEN
    RAISE EXCEPTION 'grammar-split 0020: the reset left rows behind — rolling back';
  END IF;
END $$;

COMMIT;
