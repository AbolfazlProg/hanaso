-- WORD-LEVEL SRS (owner mission 2026-12-11): ONE FSRS card per word.
-- Additive only — no schedule, due date, revlog or history is touched here.
-- The per-row data migration (archive the old per-facet map, derive the word
-- card from the real review history) is the scripted, dry-runnable
-- `scripts/migrate-word-level-srs.ts` (backup table + transaction + summary).
ALTER TABLE "app"."vocab_srs_cards" ADD COLUMN "card" jsonb;
--> statement-breakpoint
ALTER TABLE "app"."vocab_srs_cards" ADD COLUMN "legacy_facets" jsonb;
