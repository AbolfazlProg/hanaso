# AUTH (EMAIL OTP + GOOGLE SIGN-IN) — CURRENT STATE (2026-12-24)

> Single source of truth for the owner mission «احراز هویت: ورود ایمیلی +
> گوگل» — the AUTH half of the unified release. If a session is interrupted,
> read THIS file first, then CHECKPOINT_LOG.md, and resume from
> `## Next step`.

## Mission (short)

- **CP-10** Email OTP code audit: routes, adapters, env names, rate limits,
  expiry, one-time, session handling, duplicate-account prevention, no
  secrets in logs.
- **CP-11** The DURABLE runtime fix in source: the Nodemailer/Turbopack
  tracing gap fixed via `next.config.ts` `outputFileTracingIncludes` (never
  a VPS-side patch again) + the proof it rides the GHCR image.
- **CP-12** The real-flow tests: request → send → receive → verify + the
  error/rate-limit vocabulary (a local SMTP sink + the STANDALONE runtime).
- **CP-13** The OAuth config extraction: the exact production + local
  callback URIs, Authorized Origins, redirect URIs, env var names.
- **CP-14** The account-security audit: the Google↔Email merge, no duplicate
  accounts, PKCE/State/Nonce, session management.
- **CP-15** The login UI: the Google button + the honest unconfigured state
  + the error/loading states.
- **CP-16** Merge-readiness (both missions' commits in one release).
- **CP-17** The unified release via the official path (pre-authorized).
- **CP-18** The final QA + report.

## The product's auth law (verified, not assumed)

- **Login** = username (or email) + **password**; the mnemonic anchor +
  phrase backup stay; the email OTP serves **verification (linking)** and
  **password recovery** — the M2 law (the M1 email-OTP-login purpose was
  retired). The user-facing doors are honest about this.
- **Google** = Authorization Code + PKCE (S256) + one-time state (5 min) +
  nonce + live-JWKS id_token verification + `email_verified` before any
  linking decision. Minimal scope `openid email profile` exactly.
- **Sessions/accounts are PRESERVED**: every auth change is additive (new
  env-driven activation, no schema/data migration on existing rows).

## Status (2026-12-24) — CP-10..CP-15 DONE (code + tests)

- **CP-10/CP-12** the runtime battery `evidence/cp-auth/cp-auth-battery.py`
  — **17/17 green** against the STANDALONE server (the exact deployment
  shape) with a local SMTP sink as the transport:
  - Email OTP: the honest no-session 401 · register + session · invalid
    email 400 · request 202 **+ the mail really left via SMTP through the
    standalone runtime** (the nodemailer proof) · the mail carries the
    6-digit code + the honest Persian lead + the right envelope (MIME
    decoded) · wrong code 401 otp_wrong_code · the right code 200 linked +
    `/api/auth/status` lists the email method · the ONE-TIME law (the
    consumed code never works again) · the 1/minute destination rate limit
    429 · the anti-takeover 409 email_owned_by_other for a second account.
  - Google: `/start` → 307 to accounts.google.com with the FULL defense set
    (client_id, the server-side redirect_uri, scope=openid email profile,
    state ≥32, nonce ≥24, code_challenge S256 ≥40, prompt=select_account) ·
    the `oauth_states` row (purpose=login, nonce, the verifier's sha256,
    single-use) · the signed httpOnly path-scoped `hanaso_oauth_tx` cookie ·
    the callback without the pairing cookie → invalid_state · a forged
    state → invalid_state.
- **CP-11** the DURABLE fix: `next.config.ts` `outputFileTracingIncludes`
  `{'/api/auth/email/**': ['./node_modules/nodemailer/**']}` — verified on a
  real build: `.next/standalone` now carries `nodemailer@10.6.1` (before:
  pg was traced, nodemailer was NOT — every SMTP send died with
  ERR_MODULE_NOT_FOUND; the previous mission's VPS-side compiled-function
  patch is retired). The Docker image builds from this source, so the fix
  rides GHCR automatically.
- **CP-13** the owner's Google Cloud Console checklist (exact values):
  - OAuth client type: **Web application**
  - **Authorized JavaScript Origins**: `https://hanaso.ir` (production) +
    `http://localhost:3100` (local dev, optional)
  - **Authorized Redirect URIs** (the app builds it server-side — no client
    control): `https://hanaso.ir/api/auth/google/callback` (production) +
    `http://localhost:3100/api/auth/google/callback` (local dev, optional)
  - Env vars on the production deployment: `GOOGLE_CLIENT_ID` +
    `GOOGLE_CLIENT_SECRET` (empty/absent = the honest «فعال نشده» state;
    set = the button goes live — no code change, no rebuild needed beyond
    the release)
  - Google Cloud project `hanaso-518616` is currently in **Testing** status —
    add the real test users OR publish the OAuth consent screen when ready.
- **CP-14** the merge audit (code + tests): `resolveGoogleLogin` is a
  three-way decision — a known google sub logs IN; a verified email on an
  existing account attaches the google identity to THAT account
  (`attach_and_login` — **no duplicate account, the old Email-OTP account
  is kept**); only a brand-new identity creates an account. Takeover guards
  on both attach paths (sub/email on another account → refuse). The guest
  learner's progress merges into the account on session establishment
  (`mergedGuest`). Unit coverage: `tests/unit/auth-google.test.ts` +
  `tests/unit/auth-email-sms.test.ts` (the JWKS ladder, PKCE, the cookie
  signature, the resolution table).
- **CP-15** the login UI: `/auth/login` renders the Google button
  («ورود با حساب گوگل — بدون رمز، فقط یک کلیک») when configured, and the
  honest notice («ورود با گوگل هنوز فعال نشده است — تنظیماتش در راه است.»)
  when not — both states browser-verified (evidence
  `cp-auth-login-{configured,unconfigured}.png`). The redirect markers
  (google=cancelled/provider_error/invalid_state/…) render the matching
  Persian messages on the login page.
- Regression at this head: unit **2146/2146** · PG18 integration
  **132 passed + 8 skipped** · tsc 0 · eslint clean.

## Next step

CP-16..CP-18 — the unified release (pre-authorized by the owner):
1. both missions on `fix/ux-offline-perf-review` (CP0–CP9 + the auth
   commits) in ONE release;
2. the final regression + the final build;
3. PR → merge → CI green → GHCR image → **Apply Release on
   https://hanaso.ir**;
4. the post-release QA on production (the login page states, the email
   code flow against the real mail.hanaso.ir SMTP from inside the VPS
   network — unreachable from the sandbox by design, the owner's Postfix
   binds the docker bridge);
5. the final report (the 15 items) + the owner's Google Cloud actions.

## RELEASED — 2026-12-24 — LIVE on production

- `1.1.0-hanaso49-r02 @ 08d151de25c3` on https://hanaso.ir (PR #318, the
  unified release with the UX/OFFLINE/PERF/REVIEW mission — the full
  record is in that mission's CURRENT_STATE).
- **The auth state on production** (verified live):
  - `/api/auth/status` → `featureState: { email: true, google: false,
    sms: false }` — **the Email OTP transport is LIVE** on the real
    SMTP (EMAIL_TRANSPORT/SMTP_HOST/SMTP_PORT/EMAIL_FROM all set in the
    image's runtime; `mail.hanaso.ir:587` reachable from the
    `hanaso-web` container through the docker bridge — the exact path
    `sendViaSmtp` uses; the durable `outputFileTracingIncludes` fix
    rides this image, no VPS patch).
  - Google is **honestly unconfigured** until the owner sets the real
    credentials — the login page renders the honest notice (browser-
    verified on production); setting `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`
    in the deployment env flips the button live with NO code change.
- **THE OWNER'S REMAINING ACTIONS (Google Sign-In activation)**:
  1. Google Cloud Console → project `hanaso-518616` → APIs & Services →
     Credentials → **Create OAuth client ID** (type: **Web application**).
  2. **Authorized JavaScript Origins**: `https://hanaso.ir` (add
     `http://localhost:3100` only if you want local-dev testing).
  3. **Authorized Redirect URIs**:
     `https://hanaso.ir/api/auth/google/callback` (add
     `http://localhost:3100/api/auth/google/callback` for local dev).
  4. Set the deployment env `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`
     (the .env on the VPS / compose env — then restart the web
     container or let the next apply pick it up). Scope is pinned to
     `openid email profile` in the code.
  5. While the OAuth consent screen stays in **Testing**, add the real
     test users; publish it when ready.
- Until those are done, nothing on the site claims Google login works —
  the honest-state law.

**The mission is COMPLETE and LIVE. Nothing pending on my side.**
