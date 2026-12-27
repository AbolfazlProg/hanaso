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

## Planned section waves (each = independent commit + push)

- W1 DB + security core: migration 0027 (audit log, announcements +
  deliveries, support resolution columns, users suspension columns), schema
  exports, suspension enforcement in session + login, admin access module
  (switch/allowlist/roles/gate/confirm), audit service. Unit tests: access
  matrix (401/403/404/gate), suspension, audit writes, CSRF.
- W2 read services + admin APIs: dashboard/users/learning/quality/fsrs/
  offline/notify-auth/system — honest SQL read models + /api/admin/* routes
  + tests for stats accuracy against seeded fixtures.
- W3 announcements + support: create/preview/schedule/send (worker cron
  JOB_ANNOUNCEMENT_DISPATCH */5m), delivery rows, support reports list +
  resolve + audit. Tests.
- W4 UI: /admin layout + gate page + all section pages (RTL, Aizen, dark/
  light, responsive, skeletons, searchable tables, readable SVG charts).
- W5 verify + report: full test suite, typecheck, lint, access-security
  battery, PR + final report (production activation steps for the owner:
  env keys, owner user id, migrate on deploy).
