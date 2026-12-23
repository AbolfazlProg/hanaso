-- OFFLINE-FIRST CP-2 (2026-12-23): the SEPARATE manual-sync setting.
--   offline_manual_sync  false (default) | true
-- The law (owner order): in MANUAL download mode, review-event SYNC stays
-- AUTOMATIC unless the learner explicitly opts into manual sync. Turning
-- preparation off never deletes local data or unsynced events (the sync
-- engine stays alive either way — this flag only gates the AUTOMATIC send).
ALTER TABLE "app"."learner_prefs" ADD COLUMN "offline_manual_sync" boolean NOT NULL DEFAULT false;
