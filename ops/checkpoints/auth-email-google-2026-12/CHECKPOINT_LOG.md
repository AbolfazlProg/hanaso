# CHECKPOINT_LOG — مأموریت «احراز هویت: Email OTP + Google Sign-In» (CP-10..CP-15)

## CP-10 + CP-12 — the audit + the REAL runtime battery (2026-12-24) — DONE

- **AUDIT (the code is complete — verified, not rebuilt)**: the email OTP
  service (scrypt-hashed 10-min codes, one live code per destination,
  5-attempt cap, honest `transport_not_configured` 503), the link/verify
  routes (session-gated, CSRF-origin-checked, per-destination +
  per-IP rate buckets, the anti-takeover `email_owned_by_other`), the
  password-recovery routes sharing the same OTP machinery, the honest
  activation law (`EMAIL_TRANSPORT=none` → 503, never a fake login).
- **The battery** (`evidence/cp-auth/cp-auth-battery.py` + the SMTP sink
  `evidence/cp-auth/auth-smtp-sink.py`): **17/17 green** against the
  STANDALONE node server (the exact production shape — the proof that the
  whole SMTP chain works in the deployment runtime):
  - E1 the no-session honest 401 · E2 register+session · E3 invalid email
    400 · **E4 request 202 + the mail really left via SMTP** · E5 the mail
    content (the 6-digit code + «کد تأیید اتصال ایمیل» + the envelope —
    MIME/base64 decoded by the harness) · E6 wrong code 401 · E7 the right
    code 200 linked + the status route lists `email` · E8 the ONE-TIME law
    · E9 the 1/min destination rate limit 429 · E10 the anti-takeover 409.
  - G1 the start redirect's FULL defense set · G2 the oauth_states row ·
    G3 the signed httpOnly path-scoped oauth cookie · G4 the callback
    without the pairing cookie → invalid_state · G5 a forged state →
    invalid_state.
- Harness notes: the mail's Persian content rides base64 MIME — the harness
  decodes it (`decode_mail_text`); each client mints its own SIGNED
  `hanaso_lid` (uuid.hmac, `hanaso_lid:v1:` domain) so the per-browser
  signup bucket stays isolated (a cookieless shared bucket 429s the second
  register — the shared-cookieless-bucket shape, not a product bug).
- Evidence: `evidence/cp-auth/cp-auth-e2e.json` (17/17).

## CP-11 — the DURABLE Nodemailer/Turbopack fix in source (2026-12-24) — DONE

- **Root cause (verified on a real build)**: the ONLY server reference to
  nodemailer is the dynamic `await import('nodemailer')` in
  `sendViaSmtp`; Turbopack's output-file tracer does NOT follow it into
  the standalone bundle — `.next/standalone` carried `pg@8.23.1` but NO
  nodemailer, so every SMTP send in the deployment runtime died with
  ERR_MODULE_NOT_FOUND (why the previous mission needed a VPS-side
  compiled-function patch, outside git).
- **The fix (source, permanent)**: `next.config.ts` gains
  `outputFileTracingIncludes: { '/api/auth/email/**':
  ['./node_modules/nodemailer/**'] }` — the email auth routes force-include
  nodemailer in the standalone trace. Verified: the rebuilt
  `.next/standalone/node_modules/.pnpm/` now carries `nodemailer@10.6.1`,
  and the runtime battery (E4/E5) sent + received real mail through the
  standalone server. The Docker image + Apply Release need NO hand
  patching.
- The production SMTP (mail.hanaso.ir via the docker bridge) stays EXACTLY
  as the owner built it — Postfix/OpenDKIM/DKIM key/TLS/SPF/DKIM/DMARC/
  PTR/credentials untouched; only the app-side transport (the module +
  env `EMAIL_TRANSPORT=smtp`, `SMTP_HOST/PORT/USER/PASS`, `EMAIL_FROM`)
  connects to it.

## CP-13 — the OAuth config extraction (2026-12-24) — DONE

- The callback URI is built SERVER-SIDE from the request origin
  (`requestOrigin(req)` + `/api/auth/google/callback`) — no client control
  (the callback-abuse guard).
- Production: origin `https://hanaso.ir` → redirect URI
  `https://hanaso.ir/api/auth/google/callback`; the Authorized JavaScript
  Origin `https://hanaso.ir`.
- Local dev: `http://localhost:3100/api/auth/google/callback` (optional).
- Env var names: `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (absent = the
  honest «فعال نشده» state; set = live, no code change).
- Scope: `openid email profile` — exactly the minimal set, pinned in
  `buildGoogleAuthUrl` + asserted by the battery (G1).

## CP-14 — the account-security audit (2026-12-24) — DONE

- `resolveGoogleLogin`: google sub known → login; verified email on an
  existing account → `attach_and_login` (the OLD Email-OTP account is
  kept — no duplicate); else create. Both attach paths refuse a sub/email
  owned by another account (anti-takeover). Guest progress merges on
  session establishment (`mergedGuest`).
- The callback ladder (verified G2–G5 + the unit suites): single-use state
  row (5-min TTL), the cookie↔row PKCE pair proof, the code exchange,
  the live-JWKS id_token verification (signature/issuer/audience/expiry/
  iat/nonce), `email_verified` before any linking decision, the internal
  redirectTo (no open redirect).
- Unit coverage: `auth-google.test.ts`, `auth-oauth-cookie.test.ts`,
  `auth-email-sms.test.ts`, `auth-session.test.ts` — all green in the
  2146/2146 suite.

## CP-15 — the login UI (2026-12-24) — DONE

- `/auth/login`: the Google button (with the hint «بدون رمز، فقط یک کلیک»)
  when configured; the honest notice when not — both states
  browser-verified (`cp-auth-login-{configured,unconfigured}.png`).
- The recovery page + the settings/security link page carry the same door
  (`purpose=link`).
- The redirect markers (cancelled / provider_error / invalid_state /
  expired / exchange_failed / token_invalid / already_other_account /
  email_other_account / login_ok / linked) render as the page's Persian
  messages — never internals.
