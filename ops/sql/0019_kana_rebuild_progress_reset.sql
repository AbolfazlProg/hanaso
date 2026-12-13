-- HANASO — 0019 kana chapters rebuild progress reset (kana-foundation-01 +
-- kana-expansion-01 — the 2026-12 full rebuild, feat/kana-chapters-rebuild).
--
-- WHY: both kana chapters were completely rewritten under the boundary
-- contract: kana-foundation-01 is now 32 stations (base glyphs + ん + sokuon +
-- chōonpu ONLY) and kana-expansion-01 is 28 stations OWNING the
-- dakuten/handakuten/yōon/foreign-small rules. Every pre-rebuild station slug
-- (stn-kana-h*, stn-kana-k*, stn-kana-hd*/hp*/hy*/kd*/kp*/ky*/kx*, …) no
-- longer exists in the shipped content, and the whole kana bank was
-- re-sequenced. Any learner state pinned to the old design no longer maps to
-- real content → the two chapters' student state is RESET so the journey is
-- honestly walked again.
--
-- Pre-launch reality: the platform has no real learners yet — expected row
-- counts are ~0; this migration is the explicit, limited, recoverable safety
-- net (the run prints before/after counts).
--
-- SCOPE — strictly the two rebuilt chapters, old AND new ids together
-- (the unit ids are uuidv5 of the UNCHANGED chapter slugs, so unit-scoped
-- predicates cover pre-rebuild rows too):
--   app.station_progress          stations of the two units
--   app.chapter_progress          the two units
--   app.dialogue_mastery_attempts  the two chapter dialogues
--   app.lesson_progress           lessons of the two units + the two dialogues
--   app.practice_sessions         skill = 'kana' (kana practice = these chapters)
--   app.learning_object_states    skill = 'kana' (kn-* kana + word-* hostword objects)
--   app.kana_srs_cards/revlogs/sessions  the whole kana bank (it IS these chapters)
--   app.fsrs_cards/revlogs       item_id LIKE 'kn-%' (legacy kana cards +
--                                 kn-migrated tombstones) or enrolled from a
--                                 kana-chapter station
--   app.vocab_srs_cards/revlogs/sessions  cards enrolled from stn-kana-% /
--                                 stn-kxp-% stations (old + new slug families;
--                                 affects 0 rows today — kept for completeness)
--   app.review_all_sessions       pinned queues containing kana entries
--   + prune the stale pre-rebuild kana station lesson rows (content.lessons)
--     of the two units — dead content that no longer exists in the app.
--
-- NEVER touched: users/auth/sessions, chapter 02 (first-meeting-01 /
-- stn-fm01-%) rows and its vocab cards, learning_events (append-only
-- analytics), fsrs_cards of kinds w/s/gr/chrk/kj, and every table outside the
-- two unit ids.
--
-- Run AFTER a full DB backup (the updater snapshots first), inside a
-- transaction. Idempotent AND re-run safe: every audit table accumulates
-- (CREATE IF NOT EXISTS + INSERT ON CONFLICT DO NOTHING) so a later re-run
-- after new activity still snapshots those rows before deleting them.
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f 0019_kana_rebuild_progress_reset.sql
-- Rollback: 0019_kana_rebuild_progress_reset_rollback.sql (restores from the
-- app.kana_rebuild_0019_* audit tables created below).
--
-- Ids verified against the shipped code (db/ids.ts uuidv5 + listChapters()):
--   unit kana-foundation-01  9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7
--   unit kana-expansion-01   fe9251fb-7910-5c36-8c98-0d06d3a251c8
--   dlg  kana-welcome-01     7d2bd59d-d678-57de-8bc3-c4da4866db91
--   dlg  kana-expansion-01   e447489e-d2e1-5187-9952-9119055e6e66
-- New-station lesson ids (the 60 uuidv5 ids) appear verbatim in §2.

BEGIN;

-- ————— 0) audit backups (rollback source; never read by the app) —————
-- Accumulating snapshot: every predicate mirrors its delete below, so a
-- re-run snapshots whatever NEW rows appeared since (then deletes them to 0).

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_station_progress (LIKE app.station_progress INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_station_progress
SELECT sp.* FROM app.station_progress sp
JOIN content.lessons l ON l.id = sp.station_id
WHERE l.unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_chapter_progress (LIKE app.chapter_progress INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_chapter_progress
SELECT * FROM app.chapter_progress
WHERE unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_mastery_attempts (LIKE app.dialogue_mastery_attempts INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_mastery_attempts
SELECT * FROM app.dialogue_mastery_attempts
WHERE dialogue_id IN ('7d2bd59d-d678-57de-8bc3-c4da4866db91', 'e447489e-d2e1-5187-9952-9119055e6e66')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_lesson_progress (LIKE app.lesson_progress INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_lesson_progress
SELECT lp.* FROM app.lesson_progress lp
WHERE lp.dialogue_id IN ('7d2bd59d-d678-57de-8bc3-c4da4866db91', 'e447489e-d2e1-5187-9952-9119055e6e66')
   OR EXISTS (SELECT 1 FROM content.lessons l
              WHERE l.id = lp.lesson_id
                AND l.unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8'))
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_practice_sessions (LIKE app.practice_sessions INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_practice_sessions
SELECT * FROM app.practice_sessions WHERE skill = 'kana'
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_learning_objects (LIKE app.learning_object_states INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_learning_objects
SELECT * FROM app.learning_object_states WHERE skill = 'kana'
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_kana_cards (LIKE app.kana_srs_cards INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_kana_cards SELECT * FROM app.kana_srs_cards ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_kana_revlogs (LIKE app.kana_srs_revlogs INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_kana_revlogs SELECT * FROM app.kana_srs_revlogs ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_kana_sessions (LIKE app.kana_srs_sessions INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_kana_sessions SELECT * FROM app.kana_srs_sessions ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_fsrs_cards (LIKE app.fsrs_cards INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_fsrs_cards
SELECT * FROM app.fsrs_cards
WHERE item_id LIKE 'kn-%'
   OR enrolled_station LIKE 'stn-kana-%' OR enrolled_station LIKE 'stn-kxp-%'
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_fsrs_revlogs (LIKE app.fsrs_revlogs INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_fsrs_revlogs
SELECT * FROM app.fsrs_revlogs WHERE item_id LIKE 'kn-%'
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_vocab_cards (LIKE app.vocab_srs_cards INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_vocab_cards
SELECT * FROM app.vocab_srs_cards
WHERE enrolled_station LIKE 'stn-kana-%' OR enrolled_station LIKE 'stn-kxp-%'
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_vocab_revlogs (LIKE app.vocab_srs_revlogs INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_vocab_revlogs
SELECT r.* FROM app.vocab_srs_revlogs r
JOIN app.vocab_srs_cards c ON c.user_id = r.user_id AND c.word_id = r.word_id
WHERE c.enrolled_station LIKE 'stn-kana-%' OR c.enrolled_station LIKE 'stn-kxp-%'
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_vocab_sessions (LIKE app.vocab_srs_sessions INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_vocab_sessions
SELECT s.* FROM app.vocab_srs_sessions s
WHERE EXISTS (SELECT 1 FROM app.vocab_srs_cards c
              WHERE c.user_id = s.user_id
                AND (c.enrolled_station LIKE 'stn-kana-%' OR c.enrolled_station LIKE 'stn-kxp-%'))
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_review_all_sessions (LIKE app.review_all_sessions INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_review_all_sessions
SELECT * FROM app.review_all_sessions
WHERE queue @> '[{"kind":"kana"}]'::jsonb
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS app.kana_rebuild_0019_stale_lessons (LIKE content.lessons INCLUDING ALL);
INSERT INTO app.kana_rebuild_0019_stale_lessons
SELECT * FROM content.lessons
WHERE unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8')
  AND id NOT IN (
    -- the 60 NEW station lesson ids (32 + 28) — the shipped content truth
    'a2320a84-a06e-5cd1-8383-5e32b30ec36a', -- stn-kana-01-orientation
    '113dac66-e567-5bfc-a02f-d69ddfca0d2c', -- stn-kana-02-hira-vowels
    '0c676793-3f57-5da8-83a3-ebefba87dd18', -- stn-kana-03-hira-ka
    '8e30a629-3f2e-529c-a2d3-a29c10201bfd', -- stn-kana-04-hira-sa
    '584b4575-c004-50a1-9531-6bc5fc5b312a', -- stn-kana-05-review-aks
    '7210ae4b-2726-5935-9a68-09bc29ebad72', -- stn-kana-06-hira-ta
    'd7da4e8d-c9ea-58bc-bed2-9acbf1246ba7', -- stn-kana-07-hira-na
    'ff1e503d-3f59-54c6-aa89-ea1abe4f3301', -- stn-kana-08-hira-n
    '4b1531e5-3206-5990-bdee-73ce395c12b3', -- stn-kana-09-review-tn
    '668735df-79c4-5c7e-ac80-41e216e8e395', -- stn-kana-10-hira-ha
    '60107dfc-3e35-58ea-ab2e-efac8eb6865a', -- stn-kana-11-hira-ma
    'f3177be1-0f1e-591b-92a3-25669657a0d0', -- stn-kana-12-hira-ya
    'eb341c60-5c03-546f-90c4-bb5323a2eff1', -- stn-kana-13-hira-ra
    '592d9ec1-e928-5565-8461-b1a9c402749c', -- stn-kana-14-hira-wa
    '10a6886e-3c2b-5011-a2a8-079e714a2300', -- stn-kana-15-long-vowel
    '07bd18b3-c55a-5d9f-a2fb-4a60a3bab6ea', -- stn-kana-16-sokuon
    '504fbe54-a72b-5492-a616-fb6a4b89e6da', -- stn-kana-17-hira-reading
    '83155db5-be24-58d7-8843-ca86f92ee834', -- stn-kana-18-kata-vowels
    'ef63c896-a8c6-5dbb-9b93-09626913799c', -- stn-kana-19-kata-ka
    '0cdcf9b1-fb8a-5222-afe1-1591701a19a1', -- stn-kana-20-kata-sa
    'cce36cb7-ab3e-5eb1-bbb1-a5649adb4ed1', -- stn-kana-21-kata-ta
    '5edbb884-3699-588c-a9a4-41acbab814bb', -- stn-kana-22-kata-na
    '28643ffc-66f6-5d0b-960a-258e44020fe3', -- stn-kana-23-kata-ha
    '4dd83469-1689-5fa5-a2ea-aa3d783a4e4a', -- stn-kana-24-kata-ma
    'ce3ba0ab-5ff6-5ad0-b6ab-971c6eda748e', -- stn-kana-25-kata-ya
    '6e041157-56a3-52d7-82c4-100384d0abad', -- stn-kana-26-kata-ra
    'be22bf65-0e76-533b-afd1-d49d4cc2e3c2', -- stn-kana-27-kata-wa
    '45a8f7ae-f1a9-5b98-b656-a9716f92d789', -- stn-kana-28-choonpu
    'c7c1ea73-c612-5e3c-a3e2-8e4f1eb8a147', -- stn-kana-29-loanwords
    'cdda6243-dcba-502b-88cf-7cd67d988725', -- stn-kana-30-reading
    'a860c1cb-e5f0-574f-b90e-3878c05d0ecd', -- stn-kana-31-pairs
    'c4909a1c-0925-5992-a02c-a82eabc26467', -- stn-kana-32-drill
    '2456332f-d42d-54c8-b077-b6edfc69a07d', -- stn-kxp-01-readiness
    'e6c158ad-c599-5880-a837-710f5ecfccec', -- stn-kxp-02-dakuten-rule
    '5f5e4287-9f89-5ff8-a858-ca433aa76569', -- stn-kxp-03-hira-ga
    '50766661-d593-5dda-a378-9a509fc37b59', -- stn-kxp-04-hira-za
    'f6b562b8-fb08-5f01-b4ec-f5806b7b4e63', -- stn-kxp-05-hira-da
    '2d046d46-0a1f-54a8-b0f4-b8bd6b1074ae', -- stn-kxp-06-hira-ba
    '723c3163-3ac9-5ed4-9829-2958a2829433', -- stn-kxp-07-hira-pa
    '8a98cf56-cfb6-5955-8924-3b1eabd81a09', -- stn-kxp-08-review-voiced
    '75400768-3ad9-5a3e-85db-6c3b42960894', -- stn-kxp-09-yoon-ks
    '4da54f99-33b5-53cf-be98-2fa58af6b47a', -- stn-kxp-10-yoon-tn
    'f3195c34-2844-5ba1-83cb-95116f45800b', -- stn-kxp-11-yoon-hm
    'e97dc6d4-3fcc-53c6-8ef7-482f7a7123bb', -- stn-kxp-12-yoon-r
    '4ae13387-9742-5d83-a611-bba18a7a58da', -- stn-kxp-13-review-yoon
    '2a0f23e1-e0a6-53e1-9423-14ca9c93099b', -- stn-kxp-14-kata-ga
    '9143f081-9b3b-5c91-95ff-9611a9aec4cc', -- stn-kxp-15-kata-za
    '7dc9f471-1b25-5772-b8eb-4f5c4a1a5de2', -- stn-kxp-16-kata-da
    'f17b07b3-6c51-5938-afef-cc21019fc12c', -- stn-kxp-17-kata-ba
    '044c7c2d-1ded-5114-a65e-707d39b549ae', -- stn-kxp-18-kata-pa
    '881e4bec-c797-538a-a19b-f5a568eaa245', -- stn-kxp-19-yoon-kya-sha
    '5ac9b7a7-a627-5bae-ac36-2a40900b911a', -- stn-kxp-20-yoon-shu-cho
    'c8249180-c659-57c1-9681-650a94ffe359', -- stn-kxp-21-yoon-nya
    'df2df868-b44c-50b2-a3fe-c3781773c00d', -- stn-kxp-22-yoon-hya
    'b140bc81-c536-5332-b4a7-53e27875287f', -- stn-kxp-23-yoon-mya-rya
    '4ba0c573-35f9-575e-b4c7-792b56fd4a66', -- stn-kxp-24-foreign
    '85ef6ee5-7c2c-5652-966b-12a2040cea28', -- stn-kxp-25-reading
    'e06e8bdb-6e84-5955-b5f4-dda036ebf1e5', -- stn-kxp-26-final-task
    'f6046c9d-9d90-5500-a72d-afaca65d2179', -- stn-kxp-27-rare
    'aaf7e03b-3ac1-52e5-b49c-f2d9e2f6d248'  -- stn-kxp-28-drill
  )
ON CONFLICT DO NOTHING;

-- ————— 1) student-state resets (app schema) —————

DELETE FROM app.station_progress sp
USING content.lessons l
WHERE l.id = sp.station_id
  AND l.unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8');

DELETE FROM app.chapter_progress
WHERE unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8');

DELETE FROM app.dialogue_mastery_attempts
WHERE dialogue_id IN ('7d2bd59d-d678-57de-8bc3-c4da4866db91', 'e447489e-d2e1-5187-9952-9119055e6e66');

DELETE FROM app.lesson_progress lp
WHERE lp.dialogue_id IN ('7d2bd59d-d678-57de-8bc3-c4da4866db91', 'e447489e-d2e1-5187-9952-9119055e6e66')
   OR EXISTS (SELECT 1 FROM content.lessons l
              WHERE l.id = lp.lesson_id
                AND l.unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8'));

DELETE FROM app.practice_sessions WHERE skill = 'kana';

DELETE FROM app.learning_object_states WHERE skill = 'kana';

-- the kana SRS bank belongs ENTIRELY to the two rebuilt chapters (every
-- kana is taught and enrolled there — there is no other kana source)
DELETE FROM app.kana_srs_revlogs;
DELETE FROM app.kana_srs_cards;
DELETE FROM app.kana_srs_sessions;

DELETE FROM app.fsrs_revlogs WHERE item_id LIKE 'kn-%';
DELETE FROM app.fsrs_cards
WHERE item_id LIKE 'kn-%'
   OR enrolled_station LIKE 'stn-kana-%' OR enrolled_station LIKE 'stn-kxp-%';

-- vocab revlogs/sessions BEFORE their cards — the live join needs the cards
DELETE FROM app.vocab_srs_revlogs r
USING app.vocab_srs_cards c
WHERE c.user_id = r.user_id AND c.word_id = r.word_id
  AND (c.enrolled_station LIKE 'stn-kana-%' OR c.enrolled_station LIKE 'stn-kxp-%');

DELETE FROM app.vocab_srs_sessions s
WHERE EXISTS (SELECT 1 FROM app.vocab_srs_cards c
              WHERE c.user_id = s.user_id
                AND (c.enrolled_station LIKE 'stn-kana-%' OR c.enrolled_station LIKE 'stn-kxp-%'));

DELETE FROM app.vocab_srs_cards
WHERE enrolled_station LIKE 'stn-kana-%' OR enrolled_station LIKE 'stn-kxp-%';

-- pinned Review-All queues holding kana entries (kana cards only come from
-- the two chapters; the queue rebuilds from the live due lists on next visit).
-- jsonb containment — NEVER a text LIKE (jsonb renders `"kind": "kana"` with
-- spaces, a LIKE on '"kind":"kana"' would silently match nothing).
DELETE FROM app.review_all_sessions
WHERE queue @> '[{"kind":"kana"}]'::jsonb;

-- ————— 2) stale content prune (the two units' dead pre-rebuild lessons) —————

DELETE FROM content.lessons l
WHERE l.unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8')
  AND l.id NOT IN (
    'a2320a84-a06e-5cd1-8383-5e32b30ec36a', '113dac66-e567-5bfc-a02f-d69ddfca0d2c',
    '0c676793-3f57-5da8-83a3-ebefba87dd18', '8e30a629-3f2e-529c-a2d3-a29c10201bfd',
    '584b4575-c004-50a1-9531-6bc5fc5b312a', '7210ae4b-2726-5935-9a68-09bc29ebad72',
    'd7da4e8d-c9ea-58bc-bed2-9acbf1246ba7', 'ff1e503d-3f59-54c6-aa89-ea1abe4f3301',
    '4b1531e5-3206-5990-bdee-73ce395c12b3', '668735df-79c4-5c7e-ac80-41e216e8e395',
    '60107dfc-3e35-58ea-ab2e-efac8eb6865a', 'f3177be1-0f1e-591b-92a3-25669657a0d0',
    'eb341c60-5c03-546f-90c4-bb5323a2eff1', '592d9ec1-e928-5565-8461-b1a9c402749c',
    '10a6886e-3c2b-5011-a2a8-079e714a2300', '07bd18b3-c55a-5d9f-a2fb-4a60a3bab6ea',
    '504fbe54-a72b-5492-a616-fb6a4b89e6da', '83155db5-be24-58d7-8843-ca86f92ee834',
    'ef63c896-a8c6-5dbb-9b93-09626913799c', '0cdcf9b1-fb8a-5222-afe1-1591701a19a1',
    'cce36cb7-ab3e-5eb1-bbb1-a5649adb4ed1', '5edbb884-3699-588c-a9a4-41acbab814bb',
    '28643ffc-66f6-5d0b-960a-258e44020fe3', '4dd83469-1689-5fa5-a2ea-aa3d783a4e4a',
    'ce3ba0ab-5ff6-5ad0-b6ab-971c6eda748e', '6e041157-56a3-52d7-82c4-100384d0abad',
    'be22bf65-0e76-533b-afd1-d49d4cc2e3c2', '45a8f7ae-f1a9-5b98-b656-a9716f92d789',
    'c7c1ea73-c612-5e3c-a3e2-8e4f1eb8a147', 'cdda6243-dcba-502b-88cf-7cd67d988725',
    'a860c1cb-e5f0-574f-b90e-3878c05d0ecd', 'c4909a1c-0925-5992-a02c-a82eabc26467',
    '2456332f-d42d-54c8-b077-b6edfc69a07d', 'e6c158ad-c599-5880-a837-710f5ecfccec',
    '5f5e4287-9f89-5ff8-a858-ca433aa76569', '50766661-d593-5dda-a378-9a509fc37b59',
    'f6b562b8-fb08-5f01-b4ec-f5806b7b4e63', '2d046d46-0a1f-54a8-b0f4-b8bd6b1074ae',
    '723c3163-3ac9-5ed4-9829-2958a2829433', '8a98cf56-cfb6-5955-8924-3b1eabd81a09',
    '75400768-3ad9-5a3e-85db-6c3b42960894', '4da54f99-33b5-53cf-be98-2fa58af6b47a',
    'f3195c34-2844-5ba1-83cb-95116f45800b', 'e97dc6d4-3fcc-53c6-8ef7-482f7a7123bb',
    '4ae13387-9742-5d83-a611-bba18a7a58da', '2a0f23e1-e0a6-53e1-9423-14ca9c93099b',
    '9143f081-9b3b-5c91-95ff-9611a9aec4cc', '7dc9f471-1b25-5772-b8eb-4f5c4a1a5de2',
    'f17b07b3-6c51-5938-afef-cc21019fc12c', '044c7c2d-1ded-5114-a65e-707d39b549ae',
    '881e4bec-c797-538a-a19b-f5a568eaa245', '5ac9b7a7-a627-5bae-ac36-2a40900b911a',
    'c8249180-c659-57c1-9681-650a94ffe359', 'df2df868-b44c-50b2-a3fe-c3781773c00d',
    'b140bc81-c536-5332-b4a7-53e27875287f', '4ba0c573-35f9-575e-b4c7-792b56fd4a66',
    '85ef6ee5-7c2c-5652-966b-12a2040cea28', 'e06e8bdb-6e84-5955-b5f4-dda036ebf1e5',
    'f6046c9d-9d90-5500-a72d-afaca65d2179', 'aaf7e03b-3ac1-52e5-b49c-f2d9e2f6d248'
  );

-- ————— 3) verification (visible in psql output; CI can diff these) —————
SELECT 'station_progress(kana)' AS what, count(*) FROM app.station_progress sp
  JOIN content.lessons l ON l.id = sp.station_id
  WHERE l.unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8')
UNION ALL
SELECT 'chapter_progress(kana)', count(*) FROM app.chapter_progress
  WHERE unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8')
UNION ALL
SELECT 'kana_srs_cards', count(*) FROM app.kana_srs_cards
UNION ALL
SELECT 'fsrs_cards(kn-)', count(*) FROM app.fsrs_cards WHERE item_id LIKE 'kn-%'
UNION ALL
SELECT 'practice_sessions(kana)', count(*) FROM app.practice_sessions WHERE skill = 'kana'
UNION ALL
SELECT 'learning_objects(kana)', count(*) FROM app.learning_object_states WHERE skill = 'kana'
UNION ALL
SELECT 'lessons(kana units)', count(*) FROM content.lessons
  WHERE unit_id IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8')
UNION ALL
SELECT 'lessons(fm01 unit — untouched)', count(*) FROM content.lessons
  WHERE unit_id NOT IN ('9cc1cfe8-abd9-5c7f-aad2-46fc821ab5d7', 'fe9251fb-7910-5c36-8c98-0d06d3a251c8');

COMMIT;
