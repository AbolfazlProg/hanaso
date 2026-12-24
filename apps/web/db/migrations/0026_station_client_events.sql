-- UX/OFFLINE/PERF/REVIEW CP-3 (2026-12-24): the offline grade dedupe table.
--   Every replayed offline walk grade/grade-block event carries a
--   client-generated id (clientWalkEventId); UNIQUE(learner_id,
--   client_event_id) makes a replay count its attempt EXACTLY ONCE — the
--   vocab/kana revlog idempotency law, verbatim, for station grades.
-- Additive only: no existing row or table is touched.
CREATE TABLE "app"."station_client_events" (
  "id" uuid PRIMARY KEY DEFAULT uuidv7() NOT NULL,
  "user_id" text NOT NULL,
  "client_event_id" text NOT NULL,
  "chapter_slug" text NOT NULL,
  "station_slug" text NOT NULL,
  "action" text NOT NULL,
  "created_at" timestamptz DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX "station_client_events_dedupe_idx"
  ON "app"."station_client_events" ("user_id", "client_event_id");
