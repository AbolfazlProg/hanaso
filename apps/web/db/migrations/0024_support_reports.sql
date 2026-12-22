-- PHASE-3 CP-5 (2026-12-22): learner bug reports.
--   A SIMPLE, consent-scoped report: the page, the description, and only when
--   the learner checked the box, non-sensitive technical context (app
--   version, browser, viewport, theme). No personal data, no private content.
CREATE TABLE "app"."support_reports" (
        "id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
        "user_id" text NOT NULL,
        "page" text NOT NULL,
        "description" text NOT NULL,
        "tech" jsonb,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE INDEX "support_reports_created_idx" ON "app"."support_reports" (created_at);
CREATE INDEX "support_reports_user_idx" ON "app"."support_reports" (user_id);
