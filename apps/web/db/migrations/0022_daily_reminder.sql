-- HOME-DASHBOARD CP-2 (2026-12-20): the daily reminder infrastructure.
--   push_subscriptions — the learner's Web-Push endpoints (one row per
--     browser/device); endpoint UNIQUE so re-subscribing is an upsert.
--   reminder_log — the no-duplicate-per-day law: one row per (learner,
--     LOCAL date); the daily-reminder job inserts it in the same
--     transaction as the send decision.
--   system_kv — small server-side key/value store (VAPID keypair generated
--     once on first use; never baked into the image or the client).
-- learner_prefs' daily_goal / reminder_enabled / reminder_hour columns were
-- declared in 0021 — no ALTER needed. Additive only.
CREATE TABLE "app"."push_subscriptions" (
        "id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
        "user_id" text NOT NULL,
        "endpoint" text NOT NULL,
        "p256dh" text NOT NULL,
        "auth" text NOT NULL,
        "user_agent" text,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "push_subscriptions_endpoint_key" ON "app"."push_subscriptions" USING btree ("endpoint");
--> statement-breakpoint
CREATE INDEX "push_subscriptions_user_idx" ON "app"."push_subscriptions" USING btree ("user_id");
--> statement-breakpoint
CREATE TABLE "app"."reminder_log" (
        "user_id" text NOT NULL,
        "local_date" text NOT NULL,
        "sent_at" timestamp with time zone DEFAULT now() NOT NULL,
        CONSTRAINT "reminder_log_user_id_local_date_pk" PRIMARY KEY("user_id","local_date")
);
--> statement-breakpoint
CREATE TABLE "app"."system_kv" (
        "key" text PRIMARY KEY,
        "value" jsonb DEFAULT '{}'::jsonb NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
