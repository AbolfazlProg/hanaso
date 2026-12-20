# HOME DASHBOARD COMPLETION 2026-12 — CHECKPOINT LOG

## CP-0 · 2026-12-20 — baseline investigation + execution plan

Read before building (nothing rewritten from scratch):

- **Home today** (`app/page.tsx`): greeting/date → RecoveryNudge → primary
  CTA (6 states) → next-lesson card → review-today card (real
  `resolveReviewStats` count) → path strip → one-line stats. Backfill runs
  on load. Continue-learning + review-today (the two P1 features the owner
  listed as DONE) are healthy — untouched.
- **The one stats source**: `modules/review/stats.ts` `resolveReviewStats`
  (7 categories, PRIMARY-item dueCards law, shared 04:00 Tehran boundary).
  All new dashboard numbers read from it or from the new shared activity
  law — no third counter family.
- **Real-activity law (streak/goal)**: revlog rows exist ONLY for actual
  Again/Hard/Good/Easy submissions (skip/refresh write nothing) across
  kana/vocab/kanji/grammar/idiom/legacy tables; real station completion =
  `station_progress.status='completed'` + `completed_at`.
- **Infra**: pg-boss worker with 4 crons (PgBouncer-safe pattern);
  drizzle store pattern (interface + InMemory twin + Pg impl behind
  `DATABASE_URL`); migrations next = 0021; settings page hosts per-learner
  prefs (`vocab_writing_prefs` upsert pattern); design tokens already match
  the owner's cream/navy/white/RTL visual law.
- **Missing** (to build, CP-1..CP-6): streak, progress summary card, daily
  goal, reminders/notifications (none exist — no web-push, no service
  worker), forecast, /stats page, per-user timezone.
- Plan + scope recorded in CURRENT_STATE.md (per-CP breakdown).

Pushed: `feat/home-dashboard` @ CP-0 docs commit.
