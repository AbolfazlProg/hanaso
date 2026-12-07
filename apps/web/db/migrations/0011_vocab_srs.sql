CREATE TABLE "app"."vocab_srs_cards" (
	"user_id" text NOT NULL,
	"word_id" text NOT NULL,
	"enrolled_station" text,
	"facets" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"introduced_at" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"focus_facet" text,
	"focus_streak" integer DEFAULT 0 NOT NULL,
	"enrolled_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_review_at" timestamp with time zone,
	CONSTRAINT "vocab_srs_cards_user_id_word_id_pk" PRIMARY KEY("user_id","word_id")
);
--> statement-breakpoint
CREATE TABLE "app"."vocab_srs_revlogs" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
	"user_id" text NOT NULL,
	"word_id" text NOT NULL,
	"facet" text NOT NULL,
	"client_review_id" uuid NOT NULL,
	"rating" text NOT NULL,
	"grade" integer NOT NULL,
	"card_before" jsonb NOT NULL,
	"card_after" jsonb NOT NULL,
	"due_after" timestamp with time zone NOT NULL,
	"writing_attempt" jsonb,
	"reviewed_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "vocab_srs_revlogs_client_review_id_key" UNIQUE("client_review_id")
);
--> statement-breakpoint
CREATE INDEX "vocab_srs_revlogs_user_idx" ON "app"."vocab_srs_revlogs" USING btree ("user_id","reviewed_at");
--> statement-breakpoint
CREATE INDEX "vocab_srs_revlogs_word_idx" ON "app"."vocab_srs_revlogs" USING btree ("user_id","word_id");
--> statement-breakpoint
CREATE TABLE "app"."vocab_srs_sessions" (
	"user_id" text PRIMARY KEY,
	"queue" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"revealed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "vocab_srs_sessions_updated_idx" ON "app"."vocab_srs_sessions" USING btree ("updated_at");
--> statement-breakpoint
CREATE TABLE "app"."vocab_writing_prefs" (
	"user_id" text PRIMARY KEY,
	"enabled" boolean DEFAULT true NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "vocab_writing_prefs_updated_idx" ON "app"."vocab_writing_prefs" USING btree ("updated_at");
