-- KANJI-SRS (owner mission 2026-12-14 «یک کارت اصلی، یک FSRS» for every
-- content type): ONE review item per kanji with the two assessment modes
-- (recognition / writing) on ONE FSRS card. This replaces the legacy
-- kj-rec-*/kj-wri-* PAIR — two independent FSRS schedules for one kanji —
-- with the kanji engine; the legacy rows are migrated and retired by
-- `migrateLegacyKanjiCards` (progress carried, history stays, the old queue
-- stops serving them).
CREATE TABLE "app"."kanji_srs_cards" (
	"user_id" text NOT NULL,
	"kanji_id" text NOT NULL,
	"enrolled_station" text,
	"card" jsonb,
	"introduced_at" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"mode_stats" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"phase" text DEFAULT 'coverage' NOT NULL,
	"enrolled_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_review_at" timestamp with time zone,
	CONSTRAINT "kanji_srs_cards_user_id_kanji_id_pk" PRIMARY KEY("user_id","kanji_id")
);
--> statement-breakpoint
CREATE TABLE "app"."kanji_srs_revlogs" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
	"user_id" text NOT NULL,
	"kanji_id" text NOT NULL,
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
ALTER TABLE "app"."kanji_srs_revlogs" ADD CONSTRAINT "kanji_srs_revlogs_client_review_id_key" UNIQUE("client_review_id");
--> statement-breakpoint
CREATE INDEX "kanji_srs_revlogs_user_idx" ON "app"."kanji_srs_revlogs" USING btree ("user_id","reviewed_at");
--> statement-breakpoint
CREATE INDEX "kanji_srs_revlogs_kanji_idx" ON "app"."kanji_srs_revlogs" USING btree ("user_id","kanji_id");
