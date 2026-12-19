-- IDIOM-SRS (IDIOM-REVIEW mission 2026-12-19: the adaptive idiom review —
-- «یک اصطلاح، یک Review Item، دو وجه، یک FSRS»): ONE review item per idiom
-- target with EXACTLY TWO assessment faces (Japanese → Meaning and
-- Meaning → Japanese) on ONE FSRS card. The faces' performance history is
-- SUB-INFORMATION of the one card (mode_stats jsonb) — never an independent
-- schedule. Additive only: no existing table or learner row is touched.
CREATE TABLE "app"."idiom_srs_cards" (
        "user_id" text NOT NULL,
        "idiom_id" text NOT NULL,
        "enrolled_station" text,
        "card" jsonb,
        "introduced_at" jsonb DEFAULT '{}'::jsonb NOT NULL,
        "mode_stats" jsonb DEFAULT '{}'::jsonb NOT NULL,
        "phase" text DEFAULT 'coverage' NOT NULL,
        "enrolled_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
        "last_review_at" timestamp with time zone,
        CONSTRAINT "idiom_srs_cards_user_id_idiom_id_pk" PRIMARY KEY("user_id","idiom_id")
);
--> statement-breakpoint
CREATE TABLE "app"."idiom_srs_revlogs" (
        "id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
        "user_id" text NOT NULL,
        "idiom_id" text NOT NULL,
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
ALTER TABLE "app"."idiom_srs_revlogs" ADD CONSTRAINT "idiom_srs_revlogs_client_review_id_key" UNIQUE("client_review_id");
--> statement-breakpoint
CREATE INDEX "idiom_srs_revlogs_user_idx" ON "app"."idiom_srs_revlogs" USING btree ("user_id","reviewed_at");
--> statement-breakpoint
CREATE INDEX "idiom_srs_revlogs_idiom_idx" ON "app"."idiom_srs_revlogs" USING btree ("user_id","idiom_id");
