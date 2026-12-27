# CHECKPOINT LOG — owner-admin-panel-2026-12

## CP0 (2026-12-27) — read-only audit + branch — DONE

- Baseline verified: `main` @ 421516a6 clean and synced; production wave
  (1.1.0-hanaso54-r01) previously applied via PR #327. No admin surface exists
  today (no /admin routes, no /api/admin/*, no admin tables, no audit log).
- Architecture + DB surveyed with NO duplication: reuse `resolveSession`
  (session seam), `sameOriginOk` (CSRF), `sendPushToUser` + VAPID infra,
  `emailTransportInfo` (SMTP status — names only), `buildInfo`/health,
  support_reports, learning_events, all five SRS card/revlog tables, the
  Aizen token system incl. the admin chart ramp.
- Security design (owner mandate §۳): env master switch `HANASO_ADMIN_KEY`
  (unset ⇒ panel fully 404s — the PREVIEW_MODE_KEY precedent), owner
  allowlist `HANASO_OWNER_USER_IDS`, backend-only enforcement, step-up gate
  (password/mnemonic re-verify → 2h HMAC cookie bound to session+user),
  typed-confirmation words for sensitive ops, audit log on every mutation,
  secrets never rendered. Role model extensible (Admin/Support/Editor/Analyst
  reserved; only owner active).
- Honesty design (owner mandate §۵): every stat is a live SQL count; absent
  data renders an explicit «داده‌ای ثبت نشده» state; no progress manipulation;
  no payments; no bulk-danger ops; SMTP/VPS untouched.
- Branch created: `feat/owner-admin-panel-2026-12` from main@421516a6.
- This checkpoint committed + pushed immediately (the mission's CP0 law).

## The wave plan (each wave = independent commit + push — all DONE)

- W1 security core · W2 read services + APIs · W3 announcements/support +
  worker cron · W4 the UI · W5 the real-PG battery + verify + report.

## W1 (2026-12-27) — security core — DONE (ba3e571d)

- Migration 0027 (additive only): admin_audit_log, announcements,
  announcement_deliveries, support_reports triage columns, users
  suspended_at/suspension_reason. 30 unit tests green (access matrix,
  gate HMAC binding/TTL/cross-session replay, typed words, suspension
  guards).
- Suspension enforcement: resolveSession joins the suspension stamp (same
  query) + establishSession blocks every login path (6 routes updated with
  the honest 403 Persian message; google callback redirects with the
  suspended marker).

## W2+W3 (2026-12-27) — read services + APIs + announcements/support — DONE (43ea90e9)

- 10 honest read models (dashboard/users/learning/quality/fsrs/offline/
  notify-auth/system/announcements/support) — live SQL counts, explicit
  hasData:false markers where no evidence exists.
- 14 /api/admin/* routes behind requireOwner (gate/confirm/CSRF chains).
- Announcements: create/schedule/send + per-user delivery rows; worker cron
  ops.announcement-dispatch (*/5m) shares the SAME deliverAnnouncement
  core as the API (queue set derived per the CP6 law).
- 4 announcement-validation unit tests.

## W4 (2026-12-27) — the UI — DONE (7d953293)

- /admin/gate (step-up form) + the (panel) route group: layout guard,
  grouped RTL sidebar shell (mobile drawer + panel lock), loading skeleton.
- 12 pages: dashboard (stat tiles + 30d SVG growth chart), users (search/
  filter/pagination + profile + typed-word suspend box), learning, quality,
  fsrs (+ read-only inspector), offline, notify, announcements (composer +
  preview + history), support (inbox + close), system, audit (paginated).
- Aizen tokens only; dark/light via the app-wide data-theme; real-content
  skeletons; no-arrow-gate compliant.
- VLM design review: chart x-label clipping + the bidi version label fixed.
- Full unit suite 2414 green.

## W5 (2026-12-27) — the real-PG battery + verify alignment — DONE (this commit)

- tests/integration-pg/owner-admin.spec.ts — 8/8 GREEN against real
  PostgreSQL 18 (migrated + seeded through the production code paths):
  master-switch 404 · 401/403 + audited denials · the gate (wrong → 403
  +audited, right → API answers) · forged cross-session gate cookie → 403 ·
  CSRF cross-origin → 403 · suspension end-to-end (typed word mandatory;
  sessions die; login 403; PROGRESS ROWS UNTOUCHED — the anti-law pinned;
  audit rows; unsuspend restores) · stats accuracy (exact counts; the
  signup+returning split covers every active) · scheduled-announcement
  dispatch with per-user delivery evidence.
- Full integration suite: 141 passed, 0 regressions (auth-accounts,
  learner-isolation, worker, mastery-api, … all green on this branch).
- Browser evidence (agent-browser against the real running app): login →
  gate → all 12 pages render; search + suspended filter; unsuspend flow;
  audit ledger rows; support close; announcement draft; FSRS inspection;
  mobile drawer; dark/light pixel-verified (92.5% dark pixels in dark).
- pnpm verify — ALL 9 GATES GREEN after fixing a PRE-EXISTING local-script
  drift: scripts/verify-foundation.sh step [8/9] asserted the WITH-DB smoke
  contract (scripts/smoke.sh: /api/ready ok:true) against the no-DB
  standalone server — verified failing identically on main 421516a6 — while
  CI (HANASO-PRODUCTION-REMEDIATION) expects the honest 503. The local step
  now asserts the SAME honest contract as CI (health ok · ready 503 ok:false ·
  CP-8 home skeleton) + the ephemeral CP-07a session secret.
- The final record + the owner's production-activation runbook live in
  CURRENT_STATE.md.

## FINAL — PR #328 OPEN, CI GREEN (2026-12-27)

- PR: https://github.com/AbolfazlProg/hanaso/pull/328 (head e97f8ab8).
- CI on the PR head: `format / lint / typecheck / test / integration(PG18) /
  build / audit / smoke` → **completed/success**; `compose smoke (real image ·
  pgbouncer path · backup drill)` → **completed/success**. The new
  owner-admin integration spec ran inside the CI PostgreSQL 18 service.
- Release-ready: merge → standard apply path (migrate on deploy) → the
  owner activates via the two env keys (runbook in CURRENT_STATE.md).
