-- GRAMMAR-SRS (GRAMMAR-REVIEW mission 2026-12-16: the adaptive grammar
-- review — «یک گرامر، یک کارت اصلی، یک FSRS، سه وجه»): ONE review item per
-- grammar cluster with the three assessment faces (recall / translation /
-- fill-blank) on ONE FSRS card. The faces' performance history is
-- SUB-INFORMATION of the one card (mode_stats jsonb) — never an independent
-- schedule. This retires the legacy single-method `gr` row: the schedule
-- carries into the engine's ONE card (progress preserved) and the legacy row
-- retires by `migrateLegacyGrammarCards` (kind → 'gr-migrated').
CREATE TABLE "app"."grammar_srs_cards" (
        "user_id" text NOT NULL,
        "grammar_id" text NOT NULL,
        "enrolled_station" text,
        "card" jsonb,
        "introduced_at" jsonb DEFAULT '{}'::jsonb NOT NULL,
        "mode_stats" jsonb DEFAULT '{}'::jsonb NOT NULL,
        "phase" text DEFAULT 'coverage' NOT NULL,
        "enrolled_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
        "last_review_at" timestamp with time zone,
        CONSTRAINT "grammar_srs_cards_user_id_grammar_id_pk" PRIMARY KEY("user_id","grammar_id")
);
--> statement-breakpoint
CREATE TABLE "app"."grammar_srs_revlogs" (
        "id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
        "user_id" text NOT NULL,
        "grammar_id" text NOT NULL,
        "mode" text NOT NULL,
        "client_review_id" uuid NOT NULL,
        "rating" text NOT NULL,
        "grade" integer NOT NULL,
        "card_before" jsonb NOT NULL,
        "card_after" jsonb NOT NULL,
        "due_after" timestamp with time zone NOT NULL,
        "reviewed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "app"."grammar_srs_revlogs" ADD CONSTRAINT "grammar_srs_revlogs_client_review_id_key" UNIQUE("client_review_id");
--> statement-breakpoint
CREATE INDEX "grammar_srs_revlogs_user_idx" ON "app"."grammar_srs_revlogs" USING btree ("user_id","reviewed_at");
--> statement-breakpoint
CREATE INDEX "grammar_srs_revlogs_grammar_idx" ON "app"."grammar_srs_revlogs" USING btree ("user_id","grammar_id");
