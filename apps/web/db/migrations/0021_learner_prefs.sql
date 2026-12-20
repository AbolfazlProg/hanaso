-- HOME-DASHBOARD CP-1 (2026-12-20): per-learner dashboard preferences.
-- The timezone column lands NOW (the streak/goal/forecast day law reads it);
-- the daily-goal + reminder columns are declared up-front with safe defaults
-- and are exercised from CP-2 (no later ALTER needed). Additive only: one new
-- table, no existing table or learner row is touched.
CREATE TABLE "app"."learner_prefs" (
        "user_id" text PRIMARY KEY,
        "timezone" text DEFAULT 'Asia/Tehran' NOT NULL,
        "daily_goal" integer,
        "reminder_enabled" boolean DEFAULT false NOT NULL,
        "reminder_hour" integer DEFAULT 20 NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "learner_prefs_updated_idx" ON "app"."learner_prefs" USING btree ("updated_at");
