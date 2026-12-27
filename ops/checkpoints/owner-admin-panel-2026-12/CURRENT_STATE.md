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

## STATUS — THE MVP IS COMPLETE (all five waves pushed, PR open)

Branch: `feat/owner-admin-panel-2026-12` — 5 commits, one per wave:
- CP0 `26576047` — audit + branch + checkpoint docs
- W1  `ba3e571d` — security core (migration 0027, access, guard, audit, suspension)
- W2+W3 `43ea90e9` — read services + admin APIs + announcements/support + worker cron
- W4  `7d953293` — the full UI (gate, shell, 12 pages, charts, tables)
- W5  (this commit) — the real-PG security battery + the verify alignment + this record

## What shipped (mission §۲ coverage)

| Mission section | Delivered |
| --- | --- |
| داشبورد اصلی | /admin — total/new/suspended users, DAU/WAU/MAU, signups-vs-returning, 30d growth chart (SVG, Aizen chart ramp), learning walk facts, service health strip + version — all LIVE SQL counts |
| مدیریت کاربران | /admin/users (search: username/email/name/uuid + status filter + pagination) + /admin/users/[id] (identities, live sessions, progress, review census, recent events) + suspension with MANDATORY reason + typed word — progress NEVER touched |
| مدیریت آموزش | /admin/learning — chapters inventory (station counts, est. load), station difficulty/drop-off (retry-rate ranking), content gaps (lessons without items, dialogue lines without audio), chapter funnel |
| تحلیل کیفیت یادگیری | /admin/quality — per-deck recall shares 7/30d, the most-forgotten items (min-5-review law), FSRS profile adoption |
| مرکز FSRS و Review | /admin/fsrs — card census per state per deck, due-now, 14d volume chart, the READ-ONLY card inspector (card + revlog timeline + profile — no mutation path exists) |
| مرکز Offline و Sync | /admin/offline — the dedupe-ledger census (14d), honest «no stored evidence» markers where no ledger exists |
| مرکز ایمیل/اعلان/احراز هویت | /admin/notify — SMTP transport state (missing VAR NAMES only), Google OAuth state, OTP issued/consumed/exhausted, push subscriptions + per-service distribution + reminder sends, security signals (rate-limit ledger) |
| مدیریت اعلان‌ها و پشتیبانی | /admin/announcements (composer + preview + schedule + immediate send with typed word; Web-Push delivery via the CP2-verified transport; worker cron `ops.announcement-dispatch` */5m) + /admin/support (inbox + close-with-note) |
| سلامت سیستم و امنیت | /admin/system — web (version/commit/uptime/RSS), postgres (latency/size/conns), pg-boss queues (last run/state/30d failures), backup status + /admin/audit — the full admin ledger |

## Security architecture (mission §۳ — verified by tests)

1. **Master switch**: `HANASO_ADMIN_KEY` (≥16 chars) unset ⇒ every /admin page
   AND every /api/admin/* route answers 404 — the panel does not exist.
2. **Owner allowlist**: `HANASO_OWNER_USER_IDS` (comma-separated uuids);
   role model extensible (admin/support/content_editor/analyst reserved).
3. **Step-up gate** (MFA-style): the owner re-verifies password or recovery
   phrase → 2h httpOnly HMAC cookie bound to (sessionId, userId); sensitive
   mutations additionally require a FRESH gate (≤30 min) + the typed Persian
   confirmation word («تعلیق» / «رفع تعلیق» / «ارسال» / «بستن»).
4. **Backend-only enforcement**: RSC layout guard + `requireOwner` API guard;
   rate-limited gate failures (5/15min) + every denial audited.
5. **CSRF**: same-origin on every mutating admin route.
6. **Secrets**: structurally absent from every read model — no hashes, no
   tokens, no OTP bodies, no VAPID keys, no SMTP values (names only).
7. **Audit ledger**: app.admin_audit_log — every mutation + gate event +
   denial, written in the SAME transaction as the mutation where applicable.
8. **Suspension**: users.suspended_at/reason; blocks login (403 honest
   message) + kills live sessions (resolveSession joins the stamp in the
   SAME query); progress/FSRS/events rows never touched (test-pinned).

## Verification evidence (mission §۶)

- **Unit**: 34 admin tests (access matrix, gate binding/TTL/replay, typed
  words, suspension early-exits, announcement validation) — full suite
  **2414 green**.
- **Integration (REAL PostgreSQL 18)**: tests/integration-pg/owner-admin.spec.ts
  — 8/8: master-switch 404 · 401/403 matrix + audited denials · gate wrong/right
  · forged cross-session gate → 403 · CSRF 403 · suspend (no word → 403;
  with word → sessions die + login 403 + PROGRESS INTACT + audit) · unsuspend
  restore · exact stats counts · scheduled-announcement dispatch with
  delivery evidence. The full integration suite: **141 passed, 0 regressions**.
- **Browser (agent-browser, real running app on the migrated+seeded DB)**:
  login → /admin → gate redirect → step-up → all 12 pages render Persian
  correctly; search + suspended filter; unsuspend end-to-end; audit rows
  visible; support close-with-note; announcement draft creation; FSRS card
  inspection; mobile drawer; dark/light pixel-verified (92.5% dark pixels).
- **VLM design review**: light + dark dashboards — chart labels + bidi
  version label fixed after review.
- **Repo battery**: `pnpm verify` — ALL 9 GATES GREEN (format/lint/typecheck/
  unit/build/fonts/smoke/secret-scan; integration via TEST_DATABASE_URL).
- **Pre-existing local-script drift fixed**: scripts/verify-foundation.sh
  step [8/9] asserted the WITH-DB smoke contract against the no-DB
  standalone server — red on main since the HANASO-PRODUCTION-REMEDIATION
  CI change. Now aligned with the CI's honest no-DB contract (verified
  failing identically on main 421516a6 before the fix; green after).

## Production activation (OWNER-ONLY steps — before enabling on hanaso.ir)

1. Deploy this release (PR merge → CI → image) — the panel stays OFF by
   default (no env keys set ⇒ 404 everywhere; zero user-facing impact).
2. On the VPS (compose env or equivalent):
   - `HANASO_ADMIN_KEY=<generated 32+ char secret>` (openssl rand -hex 32)
   - `HANASO_OWNER_USER_IDS=<the owner's user id>` — find the id from the
     users table (e.g. `select id, username from app.users;` via psql) or
     from the profile URL of the owner's account.
3. Migration 0027 runs with the standard release path (migrate on deploy).
4. Sign in with the OWNER account → visit /admin → pass the step-up gate
   (account password or recovery phrase).
5. Rotate keys any time by changing the env + restarting — every existing
   gate cookie becomes invalid instantly.

## Rules honored (mission §۳–§۵)

- Backend access checks everywhere (UI hiding is never the gate).
- No secrets/OTP/passwords/private keys ever rendered.
- No fabricated stats — every number is a live SQL count; absent data
  renders an explicit «داده‌ای ثبت نشده» state.
- No user-progress manipulation or reset (pinned by integration test).
- No payments; no bulk delete; no deploy button; SMTP/VPS infra untouched.

## Explicitly deferred (architecture-ready, not in MVP)

- Role accounts beyond owner (the model + audit column exist).
- In-app announcement inbox (delivery is Web-Push today).
- Scheduler/sync/download error LEDGERS (the panel honestly reports their
  absence; adding the emitters later plugs straight into the same sections).
- Payment/subscription surfaces (owner order: later).
