-- HANASO — Chapter 02 v3 station-progress migration (additive, idempotent).
--
-- WHY: the professional redesign splits/creates stations. A learner who already
-- completed an old station whose concept genuinely moved to a new station keeps
-- that completion; a genuinely NEW concept (nationality-vs-origin) is NOT
-- auto-completed. FSRS/review history is never touched.
--
-- Run AFTER a full DB backup, inside a transaction:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 0018_ch02_v3_progress_migration.sql
--
-- Station ids are the project's deterministic uuidv5 ids (db/ids.ts lessonContentId).

BEGIN;

-- 0) evidence snapshot (kept for audit/rollback; never used by the app)
CREATE TABLE IF NOT EXISTS app.station_progress_ch02_v3_backup AS
SELECT *
FROM app.station_progress
WHERE station_id IN (
  'bfc1a064-f26f-5062-89cf-9fb7085dbcc7', -- old stn-fm01-02-vocab
  'e6308135-0529-560a-a142-4c40415d1a4d', -- old stn-fm01-05-grammar-qa
  '98eebb60-3612-5581-9e6d-7285300793e6', -- old stn-fm01-06-expression
  '8d1fa812-a002-5ef1-b6ff-26457d01566b', -- old stn-fm01-14-expression
  'eb150aff-d666-54c7-8752-37ffdab3b19b', -- old stn-fm01-11-vocab2
  '2a739f69-85ec-5a99-aa8a-61df8faef127'  -- old stn-fm01-23-kanji
);

-- 1) old 02-vocab → new nationality (the three nationality words moved there)
INSERT INTO app.station_progress
  (user_id, station_id, status, best_score, attempt_count, current_block,
   started_at, completed_at, last_activity_at, updated_at)
SELECT user_id,
       'f012ed9f-1728-512e-a044-f7302c569a51',
       status, best_score, attempt_count, NULL,
       now(), completed_at, last_activity_at, now()
FROM app.station_progress
WHERE station_id = 'bfc1a064-f26f-5062-89cf-9fb7085dbcc7'
  AND status IN ('completed', 'skipped')
ON CONFLICT (user_id, station_id) DO NOTHING;

-- 2) old 05-grammar-qa → new desune (the ですね half moved there)
INSERT INTO app.station_progress
  (user_id, station_id, status, best_score, attempt_count, current_block,
   started_at, completed_at, last_activity_at, updated_at)
SELECT user_id,
       'e2303491-1666-518b-9d01-5c54a1fc002f',
       status, best_score, attempt_count, NULL,
       now(), completed_at, last_activity_at, now()
FROM app.station_progress
WHERE station_id = 'e6308135-0529-560a-a142-4c40415d1a4d'
  AND status IN ('completed', 'skipped')
ON CONFLICT (user_id, station_id) DO NOTHING;

-- 3) old 06-expression → new asking-person (あの方/どなた moved there)
INSERT INTO app.station_progress
  (user_id, station_id, status, best_score, attempt_count, current_block,
   started_at, completed_at, last_activity_at, updated_at)
SELECT user_id,
       '2190b4ba-9147-5327-9ef0-1f81320b0520',
       status, best_score, attempt_count, NULL,
       now(), completed_at, last_activity_at, now()
FROM app.station_progress
WHERE station_id = '98eebb60-3612-5581-9e6d-7285300793e6'
  AND status IN ('completed', 'skipped')
ON CONFLICT (user_id, station_id) DO NOTHING;

-- 4) old 14-expression → new reactions (そうですか/わかりました moved there)
INSERT INTO app.station_progress
  (user_id, station_id, status, best_score, attempt_count, current_block,
   started_at, completed_at, last_activity_at, updated_at)
SELECT user_id,
       'dc0a0464-9af9-53bd-87ec-244102579c73',
       status, best_score, attempt_count, NULL,
       now(), completed_at, last_activity_at, now()
FROM app.station_progress
WHERE station_id = '8d1fa812-a002-5ef1-b6ff-26457d01566b'
  AND status IN ('completed', 'skipped')
ON CONFLICT (user_id, station_id) DO NOTHING;

-- 5) old 11-vocab2 → new origin-words (から/きました moved there)
INSERT INTO app.station_progress
  (user_id, station_id, status, best_score, attempt_count, current_block,
   started_at, completed_at, last_activity_at, updated_at)
SELECT user_id,
       '59e5f87f-36b6-55e5-93dc-e15c371dc5fd',
       status, best_score, attempt_count, NULL,
       now(), completed_at, last_activity_at, now()
FROM app.station_progress
WHERE station_id = 'eb150aff-d666-54c7-8752-37ffdab3b19b'
  AND status IN ('completed', 'skipped')
ON CONFLICT (user_id, station_id) DO NOTHING;

-- 6) old 23-kanji → new kanji-kuni (国 moved to its own station)
INSERT INTO app.station_progress
  (user_id, station_id, status, best_score, attempt_count, current_block,
   started_at, completed_at, last_activity_at, updated_at)
SELECT user_id,
       'b640848a-9049-5d63-826b-8f5c3d2a3ac0',
       status, best_score, attempt_count, NULL,
       now(), completed_at, last_activity_at, now()
FROM app.station_progress
WHERE station_id = '2a739f69-85ec-5a99-aa8a-61df8faef127'
  AND status IN ('completed', 'skipped')
ON CONFLICT (user_id, station_id) DO NOTHING;

-- 7) intentionally NOT migrated: stn-fm01-nationality-vs-origin
--    (a genuinely new distinction; no old completion ever covered it).

-- 8) verification (expected: no row for nationality-vs-origin from this migration)
SELECT 'old_completed' AS what, count(*) FROM app.station_progress
WHERE station_id IN (
  'bfc1a064-f26f-5062-89cf-9fb7085dbcc7',
  'e6308135-0529-560a-a142-4c40415d1a4d',
  '98eebb60-3612-5581-9e6d-7285300793e6',
  '8d1fa812-a002-5ef1-b6ff-26457d01566b',
  'eb150aff-d666-54c7-8752-37ffdab3b19b',
  '2a739f69-85ec-5a99-aa8a-61df8faef127')
  AND status IN ('completed', 'skipped')
UNION ALL
SELECT 'new_migrated', count(*) FROM app.station_progress
WHERE station_id IN (
  'f012ed9f-1728-512e-a044-f7302c569a51',
  'e2303491-1666-518b-9d01-5c54a1fc002f',
  '2190b4ba-9147-5327-9ef0-1f81320b0520',
  'dc0a0464-9af9-53bd-87ec-244102579c73',
  '59e5f87f-36b6-55e5-93dc-e15c371dc5fd',
  'b640848a-9049-5d63-826b-8f5c3d2a3ac0');

COMMIT;
