-- 0018_kanji_srs — KANJI-ADAPTIVE-SRS (owner mission 2026-12-19, §۶).
--
-- Hand-scoped from the drizzle-kit diff (the 0007..0017 precedent: entries
-- 7..17 were hand-written SQL + manually-journaled; the snapshot chain is
-- 0006 → 0018, so this file carries ONLY the three new kanji tables —
-- production already applied 0000..0017).
--
-- The word-level law, for kanji: ONE row per (user_id, kanji_id) carries ONE
-- ts-fsrs Card (the kanji's single schedule). The three facets
-- (meaning-recognition / vocabulary-reading / active-writing) are assessment
-- modes of that one card — never independent schedules.
CREATE TABLE "app"."kanji_srs_cards" (
	"user_id" text NOT NULL,
	"kanji_id" text NOT NULL,
	"enrolled_station" text,
	"card" jsonb,
	"introduced_at" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"facet_stats" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"phase" text DEFAULT 'coverage' NOT NULL,
	"kanji_migrated_at" timestamp with time zone,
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
	"facet" text NOT NULL,
	"client_review_id" uuid NOT NULL,
	"rating" text NOT NULL,
	"grade" integer NOT NULL,
	"card_before" jsonb NOT NULL,
	"card_after" jsonb NOT NULL,
	"due_after" timestamp with time zone NOT NULL,
	"writing_attempt" jsonb,
	"reading_check" jsonb,
	"reviewed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "app"."kanji_srs_sessions" (
	"user_id" text PRIMARY KEY NOT NULL,
	"queue" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"revealed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "kanji_srs_revlogs_client_review_id_key" ON "app"."kanji_srs_revlogs" USING btree ("client_review_id");
--> statement-breakpoint
CREATE INDEX "kanji_srs_revlogs_user_idx" ON "app"."kanji_srs_revlogs" USING btree ("user_id","reviewed_at");
--> statement-breakpoint
CREATE INDEX "kanji_srs_revlogs_kanji_idx" ON "app"."kanji_srs_revlogs" USING btree ("user_id","kanji_id");
--> statement-breakpoint
CREATE INDEX "kanji_srs_sessions_updated_idx" ON "app"."kanji_srs_sessions" USING btree ("updated_at");
