-- FINAL-UX CP-6 (2026-12-22): the offline review mode.
--   offline_mode  auto (default) | manual | off
-- Additive only; existing rows keep the auto default. The client mirrors the
-- choice in localStorage for instant behavior; the server copy is the
-- cross-device truth. Turning the mode OFF never deletes local data or
-- unsynced review events (the sync engine stays alive either way).
ALTER TABLE "app"."learner_prefs" ADD COLUMN "offline_mode" text NOT NULL DEFAULT 'auto';
