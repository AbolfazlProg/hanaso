CREATE TABLE "app"."kana_srs_cards" (
	"user_id" text NOT NULL,
	"kana_id" text NOT NULL,
	"enrolled_station" text,
	"dimensions" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"introduced_at" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"focus_dimension" text,
	"focus_streak" integer DEFAULT 0 NOT NULL,
	"kana_migrated_at" timestamp with time zone,
	"enrolled_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_review_at" timestamp with time zone,
	CONSTRAINT "kana_srs_cards_user_id_kana_id_pk" PRIMARY KEY("user_id","kana_id")
);
--> statement-breakpoint
CREATE TABLE "app"."kana_srs_revlogs" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
	"user_id" text NOT NULL,
	"kana_id" text NOT NULL,
	"dimension" text NOT NULL,
	"client_review_id" uuid NOT NULL,
	"rating" text NOT NULL,
	"grade" integer NOT NULL,
	"card_before" jsonb NOT NULL,
	"card_after" jsonb NOT NULL,
	"due_after" timestamp with time zone NOT NULL,
	"recorded" boolean DEFAULT false NOT NULL,
	"reviewed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "app"."kana_srs_revlogs" ADD CONSTRAINT "kana_srs_revlogs_client_review_id_unique" UNIQUE("client_review_id");
--> statement-breakpoint
CREATE INDEX "kana_srs_revlogs_user_idx" ON "app"."kana_srs_revlogs" USING btree ("user_id","reviewed_at");
--> statement-breakpoint
CREATE INDEX "kana_srs_revlogs_kana_idx" ON "app"."kana_srs_revlogs" USING btree ("user_id","kana_id");
