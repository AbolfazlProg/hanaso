-- OWNER ADMIN PANEL W1 (2026-12-27): the owner's control-center tables.
-- Mission law: additive only — no existing row is rewritten, no user data
-- (progress/FSRS/events) is ever touched by the panel layer.
--
-- 1) users — suspension columns (login + session blocking; progress intact):
--    suspended_at NULL = active; set by the owner from the admin panel with
--    a mandatory Persian reason. Suspension NEVER deletes or resets anything.
ALTER TABLE "app"."users"
  ADD COLUMN "suspended_at" timestamptz,
  ADD COLUMN "suspension_reason" text;

-- 2) admin_audit_log — EVERY owner mutation + gate event + denied attempt.
--    Append-only (the panel never updates/deletes rows).
CREATE TABLE "app"."admin_audit_log" (
  "id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
  "actor_user_id" uuid NOT NULL,
  "actor_role" text NOT NULL DEFAULT 'owner',
  "action" text NOT NULL,
  "target_type" text,
  "target_id" text,
  "details" jsonb,
  "ip_prefix" text,
  "device_label" text,
  "created_at" timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX "admin_audit_log_created_idx" ON "app"."admin_audit_log" ("created_at");
CREATE INDEX "admin_audit_log_actor_idx" ON "app"."admin_audit_log" ("actor_user_id", "created_at");
CREATE INDEX "admin_audit_log_action_idx" ON "app"."admin_audit_log" ("action", "created_at");

-- 3) announcements — owner-authored platform notices (title/body/audience,
--    draft → scheduled → sending → sent/failed). Sent over Web-Push only
--    (the honest, working transport — CP2 of the previous wave).
CREATE TABLE "app"."announcements" (
  "id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
  "created_by" uuid NOT NULL,
  "title" text NOT NULL,
  "body" text NOT NULL,
  -- 'all' | 'active' | 'inactive' | 'selected'
  "audience" text NOT NULL DEFAULT 'all',
  -- audience='selected' → jsonb array of user ids (bounded, validated upstream)
  "audience_user_ids" jsonb,
  -- 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed'
  "status" text NOT NULL DEFAULT 'draft',
  "scheduled_at" timestamptz,
  "sent_at" timestamptz,
  "sent_count" integer,
  "delivered_count" integer,
  "failed_count" integer,
  "created_at" timestamptz DEFAULT now() NOT NULL,
  "updated_at" timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX "announcements_status_idx" ON "app"."announcements" ("status", "scheduled_at");
CREATE INDEX "announcements_created_idx" ON "app"."announcements" ("created_at");

-- 4) announcement_deliveries — the per-user outcome of one send (evidence
--    for «اعلان‌های موفق و ناموفق»): attempted endpoints vs delivered.
CREATE TABLE "app"."announcement_deliveries" (
  "id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
  "announcement_id" uuid NOT NULL,
  "user_id" text NOT NULL,
  "attempted" integer NOT NULL DEFAULT 0,
  "delivered" integer NOT NULL DEFAULT 0,
  "error" text,
  "created_at" timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX "announcement_deliveries_announcement_idx"
  ON "app"."announcement_deliveries" ("announcement_id", "created_at");

-- 5) support_reports — triage columns (open → resolved with an owner note).
--    The learner's report text is NEVER edited — only statused.
ALTER TABLE "app"."support_reports"
  ADD COLUMN "status" text NOT NULL DEFAULT 'open',
  ADD COLUMN "resolved_at" timestamptz,
  ADD COLUMN "resolution_note" text,
  ADD COLUMN "resolved_by" uuid;
