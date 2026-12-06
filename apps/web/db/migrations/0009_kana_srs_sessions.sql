CREATE TABLE "app"."kana_srs_sessions" (
	"user_id" text PRIMARY KEY,
	"queue" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"revealed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "kana_srs_sessions_updated_idx" ON "app"."kana_srs_sessions" USING btree ("updated_at");
