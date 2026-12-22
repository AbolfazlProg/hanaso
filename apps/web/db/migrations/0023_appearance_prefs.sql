-- PHASE-3 CP-3 (2026-12-21): appearance & accessibility preferences.
--   theme          system | light | dark
--   font_scale     sm | md | lg
--   reduced_motion system | reduce
-- Additive only — every column has a safe default; existing rows keep the
-- product's light defaults. The store validates the values server-side.
ALTER TABLE "app"."learner_prefs" ADD COLUMN "theme" text NOT NULL DEFAULT 'system';
ALTER TABLE "app"."learner_prefs" ADD COLUMN "font_scale" text NOT NULL DEFAULT 'md';
ALTER TABLE "app"."learner_prefs" ADD COLUMN "reduced_motion" text NOT NULL DEFAULT 'system';
