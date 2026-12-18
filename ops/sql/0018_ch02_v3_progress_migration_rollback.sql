-- HANASO — ROLLBACK for 0018_ch02_v3_progress_migration.sql
--
-- Use ONLY immediately after the migration, BEFORE learners start completing the
-- new stations. The old station rows were never modified by the migration, so a
-- rollback is: remove the newly-inserted rows for the six mapped stations.
-- If learners have already made progress on the new stations, DO NOT run this;
-- restore selectively from app.station_progress_ch02_v3_backup instead.
--
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 0018_ch02_v3_progress_migration_rollback.sql

BEGIN;

DELETE FROM app.station_progress
WHERE station_id IN (
  'f012ed9f-1728-512e-a044-f7302c569a51', -- nationality
  'e2303491-1666-518b-9d01-5c54a1fc002f', -- desune
  '2190b4ba-9147-5327-9ef0-1f81320b0520', -- asking-person
  'dc0a0464-9af9-53bd-87ec-244102579c73', -- reactions
  '59e5f87f-36b6-55e5-93dc-e15c371dc5fd', -- origin-words
  'b640848a-9049-5d63-826b-8f5c3d2a3ac0'  -- kanji-kuni
)
  AND user_id IN (SELECT user_id FROM app.station_progress_ch02_v3_backup);

-- Keep the evidence table until the release is signed off; drop it manually later.
-- DROP TABLE IF EXISTS app.station_progress_ch02_v3_backup;

COMMIT;
