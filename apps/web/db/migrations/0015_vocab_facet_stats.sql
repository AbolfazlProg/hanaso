ALTER TABLE "app"."vocab_srs_cards" ADD COLUMN "facet_stats" jsonb DEFAULT '{}'::jsonb NOT NULL;
--> statement-breakpoint
ALTER TABLE "app"."vocab_srs_cards" ADD COLUMN "phase" text DEFAULT 'coverage' NOT NULL;
