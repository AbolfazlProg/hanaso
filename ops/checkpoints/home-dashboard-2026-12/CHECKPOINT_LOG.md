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

## CP-1 · 2026-12-20 — Learning Streak + Progress Summary + the tz law

**Shipped** (branch `feat/home-dashboard`, commit pushed with this entry):
- `modules/dashboard/day-law.ts` — the pure timezone day law (Intl-rendered
  keys: midnight/DST correct by construction; shiftDayKey = pure date math
  after the DST unit test caught the ±24h draft; streakLaw non-punitive).
- `modules/dashboard/activity.ts` — the ONE real-activity law: 6 revlog
  tables + real completions via one UNION (Pg) / in-memory readers (dev);
  resolveLearnerActivity → streak, 14-day calendar, today's counts.
- Migration 0021 `learner_prefs` + prefs store (validated tz/goal/hour) +
  `GET/POST /api/settings/prefs` + the settings timezone section (select +
  device-zone button, explicit save).
- Home: `StreakCard` + `ProgressSummary` (real `n از m`, map door, stats
  door stub until CP-4). fa.ts labels. home-view test updated to the
  owner's CP-1 progress law.
- **Tests**: unit 1723 ✓ (35 new — DST spring-forward, midnight crossing,
  tz-change re-derivation, logins/views never count, gap law) · PG18
  integration 19 files / 111 ✓ (new dashboard-activity.spec: UNION read,
  in-progress-never-counts, isolation, prefs upsert+validation) · build ✓.
- **Browser QA (real app, PG-backed, account qa_dash_01)**: 2 real station
  completions + 1 real vocab rating through the real APIs (the
  `no_graded_answers` honesty gate verified in passing) + 1 seeded
  yesterday revlog → home renders «۲ روز پیوسته», the 7-day strip, «۰ از ۳۰
  ایستگاه اصلی», 3 real due cards, nav badge ۳. Settings tz round-trip
  (Tehran→Dubai→Tehran) persisted in the DB; banner shown. 1280×900 /
  390×844 / 390×640: zero horizontal scroll. Screenshots (5) under
  `download/qa-dashboard/cp1-*`.
- QA-infra fix recorded: standalone server doesn't serve `/_next/static`
  (client JS 404 → no hydration); local QA uses `next start`. Production
  (nginx-served image assets) unaffected.

**Next**: CP-2 — daily goal + reminders/notifications (web-push + VAPID in
`system_kv`, `push_subscriptions`, `reminder_log`, pg-boss
`ops.daily-reminder` cron, permission-aware settings UI, goal card).
