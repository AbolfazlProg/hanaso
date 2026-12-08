CREATE TABLE "app"."review_all_sessions" (
	"user_id" text PRIMARY KEY,
	"queue" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"revealed" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "review_all_sessions_updated_idx" ON "app"."review_all_sessions" USING btree ("updated_at");
