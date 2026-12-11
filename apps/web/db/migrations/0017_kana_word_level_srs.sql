-- WORD-LEVEL KANA SRS (owner mission 2026-12-11): ONE FSRS card per kana.
-- Additive only — no schedule, due date, revlog or history is touched here.
-- The per-row data migration (archive the old per-dimension map, derive the
-- single kana card from the real review history) is the scripted, dry-runnable
-- `scripts/migrate-kana-word-level-srs.ts` (backup table + transaction).
ALTER TABLE "app"."kana_srs_cards" ADD COLUMN "card" jsonb;
--> statement-breakpoint
ALTER TABLE "app"."kana_srs_cards" ADD COLUMN "legacy_dimensions" jsonb;
--> statement-breakpoint
ALTER TABLE "app"."kana_srs_cards" ADD COLUMN "dimension_stats" jsonb DEFAULT '{}'::jsonb NOT NULL;
--> statement-breakpoint
ALTER TABLE "app"."kana_srs_cards" ADD COLUMN "phase" text DEFAULT 'coverage' NOT NULL;
