# HOME DASHBOARD COMPLETION 2026-12 — CURRENT STATE

> Single source of truth for the home-dashboard completion mission (owner
> order 2026-12-20). If a session is interrupted, read THIS file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short)

Prepare HANASO for the public opening by completing the home dashboard's
remaining features — NOTHING rebuilt that already works:

1. Learning Streak + Progress Summary (CP-1)
2. Daily Goal + Reminders & Notifications (CP-2 — real web-push, pg-boss)
3. Upcoming Reviews Forecast — real FSRS dues (CP-3)
4. Detailed Statistics page /stats (CP-4)
5. Final home design — RTL, cream/navy, mobile+desktop (CP-5)
6. Integrated audit + browser QA matrix (CP-6)

Every CP: tests → independent commit → push (checkpoint law).

## Baseline (CP-0 investigation, 2026-12-20)

- Branch: `feat/home-dashboard` (from main @ 9b6c308 = release
  `1.1.0-hanaso43-r01`, PR #303 merged, production hanaso.ir healthy).
- Home (`app/page.tsx`, RSC force-dynamic): greeting + date line →
  RecoveryNudge → primary CTA card (6 states via `modules/home`) →
  optional next-lesson card → review-today card (REAL count from
  `resolveReviewStats`) → path strip (current chapter + core-completed) →
  one-line honest stats. `backfillReviewEnrollments` runs on load.
- `resolveReviewStats` (`modules/review/stats.ts`): THE one stats source —
  7 categories (kana/vocab/legacy/kanji/grammar/idiom/phrases) ×
  {dueCards (PRIMARY items), dueTurns (facet slots), overdueTurns, newTurns,
  learningTurns, cardsTotal, todayReviewed}, totalDue, sessionRemaining;
  shared day boundary 04:00 Asia/Tehran (`reviewDayStart`).
- FSRS engines: kana/vocab (facets+dimensions), kanji (3 modes), grammar,
  idiom (2 facets) + legacy fsrs — each with its own `*_srs_revlogs` table
  (`user_id`, `rating`, `reviewed_at`); `fsrs_revlogs` for legacy.
- Real-activity sources (streak/goal law): revlog rows are ONLY written on
  actual Again/Hard/Good/Easy submissions (skip/refresh never write);
  `station_progress` rows with `status='completed'` + `completed_at`.
- Worker: pg-boss (`worker/main.ts`), 4 crons (backup/db-verify/
  events-retention/auth-sweep), `useListenNotify:false` (PgBouncer), tz
  Asia/Tehran. Schedule constants in `worker/schedules.ts` (+ the
  integration test asserts them).
- Settings `/settings`: learner name (local), display prefs, vocab review
  opts — server-side per-learner prefs live in `vocab_writing_prefs`
  (drizzle upsert pattern to copy). No account page duplication
  (/profile redirects to /settings).
- Schema: drizzle `db/schema/app.ts`; migrations journal at
  `0020_idiom_srs.sql` → next is 0021. Store pattern: interface +
  InMemory twin + Pg impl, switched by `DATABASE_URL` via
  `lib/poc/stores.ts` getters.
- Design tokens (`styles/tokens.css`): paper `#faf7ef` (cream bg), indigo
  `#173049` (navy primary), card `#ffffff`, warm sand `#f0ebdf`, thin
  borders, offset CTA shadows — matches the owner's visual law. RTL fa.
- NO existing: streak code, goal code, forecast code, /stats route,
  notifications/web-push/service-worker, per-user timezone setting.

## Execution plan (recorded per CP-0)

- CP-1 — `modules/dashboard/`: `day-law.ts` (pure tz law: Intl-based
  local-day keys — DST-correct by construction, no fixed offsets), activity
  store (Pg: UNION ALL over the 6 revlog tables + completed stations;
  InMemory twin for tests), streak resolver (consecutive active days, ends
  today or yesterday; login/refresh/skip NEVER count), activity calendar
  chips. Migration 0021 `learner_prefs` (user_id PK, timezone default
  Asia/Tehran, updated_at) + GET/POST `/api/settings/prefs` + settings UI
  (tz select + browser-tz suggestion). Progress Summary card on home
  (current chapter, stations done/total, chapters completed, links).
- CP-2 — Migration 0022: learner_prefs += `daily_goal` (null=off),
  `reminder_enabled`, `reminder_hour`; `push_subscriptions` (endpoint
  UNIQUE, p256dh, auth); `reminder_log` (user_id+local_date PK — the
  no-duplicate-per-day law); `system_kv` (VAPID keypair generated once
  server-side — no VPS .env change needed). `web-push` dep +
  `public/sw.js` + `/api/push/vapid|subscribe` + settings sections (goal
  presets, reminder hour, permission-aware subscribe with explicit user
  action, denied/unsupported states). Worker job `ops.daily-reminder`
  (cron */15, sends only if local hour == reminder_hour AND not sent today
  AND the daily target isn't met). Goal progress counts VALID ratings only
  (revlog rows) — never skip/refresh; goal never touches FSRS.
- CP-3 — `modules/dashboard/forecast.ts`: item-level next-due (min over
  facets/dimensions/modes — one Review Item counted ONCE); overdue bucket
  separated from future days; 7 learner-local days; API
  `/api/dashboard/forecast`; computed live (updates after each review;
  never mutates FSRS).
- CP-4 — `/stats` page: 30-day activity history (reviews + stations/day),
  category performance (from resolveReviewStats), stations completed,
  streak (current + longest), due/overdue. Home shows summaries + link
  only. Shared sources for home/stats/hub numbers.
- CP-5 — Home final layout (desktop order: greeting → continue → review
  today → streak+goal row → progress summary → 7-day forecast → stats
  link; mobile vertical, no horizontal scroll, touch-sized buttons).
  Real browser tests at 390×844, short-height mobile, desktop widths.
- CP-6 — Audit: data-truth matrix (new/active/inactive/overdue learners;
  permission states; refresh/re-login persistence) + the CP-2 real-send
  evidence + final documented report.

## Test data policy

Test users for THESE features may be reset/re-seeded (e.g. `qa_dash_*`).
Unrelated tables/modules untouched. All builds/tests: sandbox + GitHub
Actions. No SSH to the VPS; official release path only
(GitHub Actions → GHCR → apply-release).

## Next step

Implement CP-1 (day-law + activity store + streak UI + progress summary +
tz pref). Working branch: `feat/home-dashboard`.
