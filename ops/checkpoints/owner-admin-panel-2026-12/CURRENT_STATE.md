# OWNER ADMIN PANEL — CURRENT STATE (2026-12-27)

> Owner order (2026-12-27): «یک پنل مدیریتی اختصاصی برای مالک HANASO بساز که
> مرکز کنترل و نظارت بر کل پلتفرم باشد» — the full mission: dashboard,
> users, learning management, learning-quality analytics, FSRS/review center,
> offline/sync center, email/notification/auth center, announcements/support,
> system health/security, owner-only backend-enforced access with MFA-style
> step-up + audit log, Aizen-consistent professional design (dark/light, RTL,
> responsive, skeletons), honest stats only (no fabricated/estimated numbers),
> no user-progress manipulation, no payments, no dangerous bulk ops, SMTP/VPS
> infra untouched. Delivery: MVP → tests (access security, stats accuracy,
> APIs, mobile+desktop) → PR + test report + release-ready; independent
> commit+push after every section.

## Baseline (CP0 audit, read-only)

- Local repo: `main` @ 421516a6 (clean tree, synced with origin/main).
- Production: 1.1.0-hanaso54-r01 LIVE (per the og-reachability APPLY RECORD —
  PR #327 applied; the previous wave closed OG payload + Horizon view-12).
- App: single deployable `apps/web` (Next.js 16.4.5 App Router, React 19,
  Tailwind 4 @theme tokens — Aizen DD-084, drizzle-orm + node-postgres,
  pg-boss 12 worker in a separate compose service, web-push + VAPID in
  system_kv, ts-fsrs 6, zod 4).
- Auth (M1/M2, `src/modules/auth`): one account = `app.users`; login methods
  on `app.auth_identities` (password/mnemonic/google/email-OTP); sessions are
  server-side rows (`app.sessions`, tokenHash = sha256, rolling 30d, revocable);
  `resolveAccountFromRequest` / `resolveAccount` seams; CSRF `sameOriginOk`;
  DB-backed rate-limit ledger `app.auth_rate_events`.
- Learner identity precedence: preview cookie → account session → signed guest
  → guest (middleware.ts + lib/auth/server.ts).
- Data layer: `db/schema/{app,auth,content}.ts` + `db/migrations/0000..0026`
  (drizzle SQL + journal; runner = src/db/migrate.ts, direct connection).
  27 migrations applied on production. NO admin tables exist yet.
- Push: `src/modules/dashboard/push.ts` — VAPID from `app.system_kv`,
  SSRF endpoint allowlist, per-host circuit breaker, `sendPushToUser`
  (bounded concurrency 5, prunes 404/410) — REUSED for announcements.
- Worker (`src/worker`): 5 crons (backup, db-verify, events-retention,
  auth-sweep, daily-reminder */15m) — queue set DERIVED from WORKER_SCHEDULES
  (the CP6 law; adding a job to the table is safe).
- Existing surface relevant to the panel (no duplication): /api/health
  (liveness + buildInfo), /api/ready, support_reports table + POST
  /api/support/report, push subscribe/test/vapid APIs, /api/me/learning-summary
  (per-learner), learning_events (append-only behavior events),
  station_client_events (offline grade dedupe), reminder_log, push_subscriptions.
- Design tokens: `src/styles/tokens.css` — Aizen palette incl. the chart ramp
  `--color-chart-1..5` («نمودارهای admin» — already reserved for admin charts),
  dark/light via html[data-theme], appearance prefs (theme/fontScale/reducedMotion).
- Tests: vitest unit (160 files) + integration (real PG); `pnpm verify` gates
  (lint/typecheck/unit…) at repo root.

## Mission-to-architecture mapping (what this wave will build)

NEW `src/modules/admin/` (all owner-gated, all backend-enforced):
- access.ts — master switch `HANASO_ADMIN_KEY` (unset ⇒ entire panel 404s —
  the PREVIEW_MODE_KEY law), owner allowlist `HANASO_OWNER_USER_IDS`,
  extensible role model (owner active today; admin/support/editor/analyst
  reserved), step-up GATE: re-verify password or mnemonic → short-lived
  httpOnly HMAC cookie (2h) bound to (sessionId,userId); sensitive mutations
  additionally require an action-specific typed confirmation word + fresh
  gate; CSRF same-origin on every mutating admin route.
- audit.ts + `app.admin_audit_log` — actor/action/target/details/ip/device,
  written by EVERY admin mutation + gate events + denied attempts.
- services/*.ts — honest read models (SQL counts, no estimates; explicit
  «داده‌ای ثبت نشده» states where no data exists): dashboard, users,
  learning, quality, fsrs, offline, notify-auth, system, announcements,
  support.
- API: /api/admin/* (gate, dashboard, users, learning, quality, fsrs,
  offline, notify-auth, system, announcements, support, audit) — no-store
  envelopes, requestId-stamped; RSC pages render initial data server-side.
- UI: /admin layout (sidebar, RTL Persian, Aizen tokens, dark/light,
  responsive, skeleton loading.tsx) + section pages.

MIGRATION 0027 (additive only): `app.admin_audit_log`, `app.announcements`,
`app.announcement_deliveries`, `app.support_reports` + status/resolution
columns, `app.users` + suspended_at/suspension_reason (suspension = login &
session block + audit; progress rows NEVER touched).

Worker: + JOB_ANNOUNCEMENT_DISPATCH (*/5 min) — sends scheduled announcements
(via sendPushToUser) when their time arrives; queue set derived per the CP6 law.

SUSPENSION enforcement point: `resolveSession` joins users.suspended_at in
the SAME query (one round-trip) + login routes check before session mint.

## Rules carried from the mission (checked at every CP)

1. Backend access checks only — UI hiding is never the gate.
2. No secrets/OTP/passwords/private keys ever rendered (only booleans +
   missing-var NAMES for SMTP, masked contacts).
3. No fabricated stats — every number is a live SQL count; absent data gets an
   explicit empty state.
4. No user-progress manipulation/reset; no payments; no bulk delete; no
   deploy button; SMTP/VPS untouched.
5. Independent commit+push after each section; CURRENT_STATE/CHECKPOINT_LOG
   updated at every CP.
