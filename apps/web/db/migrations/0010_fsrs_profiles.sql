-- fsrs_profiles (KANA-REVIEW-V9): per-user FSRS personalization —
-- desired retention + optimized 21 weights + the optimizer's sufficiency
-- bookkeeping. DEFAULTS ONLY — existing scheduling math is untouched until
-- a learner explicitly optimizes (mission §2: «صرفاً گذشت ۲۰ روز نباید باعث
-- تغییر بی‌منطق زمان‌بندی شود»).
CREATE TABLE "app"."fsrs_profiles" (
	"user_id" text PRIMARY KEY,
	"desired_retention" numeric DEFAULT 0.9 NOT NULL,
	"w" jsonb,
	"review_count" integer DEFAULT 0 NOT NULL,
	"day_count" integer DEFAULT 0 NOT NULL,
	"optimized_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
