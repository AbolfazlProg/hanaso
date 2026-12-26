# CURRENT_STATE — account security, mobile push, email fixes, Google Sign-In (Wave CP0–CP11)

**Branch**: `fix/account-security-push-email` (opened from `main` @ `5bedd6a8`)
**Started**: 2026-12-26 · **Wave owner**: the HANASO owner's mission brief
("مأموریت امنیت حساب، Push Notification موبایل، اصلاح ایمیل و تکمیل Google Sign-In")

## STARTING STATE — recorded BEFORE any code change (CP0)

### Real production (Health API, verified 2026-12-26 11:02Z)

```
GET https://hanaso.ir/api/health →
{"ok":true,"status":"ok","service":"hanaso-web","version":"1.1.0-hanaso51-r01",
 "commit":"eb13ee2cc67bc2fcc95cc660b39c1a48add747a8","env":"production",
 "uptimeSec":6280,"timestamp":"2026-12-26T11:02:04.511Z"}
```

- **Release Tag live**: `v1.1.0-hanaso51-r01`
- **Live commit**: `eb13ee2cc67bc2fcc95cc660b39c1a48add747a8` (= `eb13ee2c`)
- Previous wave (CP21–CP27 → PR #321 + #323) is **applied and closed**:
  apply log `/root/apply-r51.log`, production-verify run 51927170520 PUBLIC
  OK, real-browser prod QA 38/38 (evidence in
  `ops/checkpoints/prod-remaining-fixes-2026-12/evidence/prod-r51-qa/`).
  **No step of that wave is to be repeated.**

### Git baseline

- `main` @ `5bedd6a8` (docs-only commits after the release; the branch tip of
  the previous wave's merge `eb13ee2c` is two commits below, all history
  intact).
- Working tree CLEAN before this wave's first commit. (The sandbox was
  recycled; the fresh clone showed 2,376 phantom "modified" files — all pure
  file-mode noise 100644→100755 — resolved with `git config core.fileMode
  false`, exactly as recorded for the previous wave. **Zero content
  changes were discarded.**)
- All prior commits preserved: `eb13ee2c`, `d5291c74`, `e7e86fc6`, `86c30267`,
  `800d1065`, `4709f7f6`, `76f92cd7`, `4567d185`, … `37aea439` and below.
- No `git reset --hard` / `git clean` / history rewrite at any point.

## THE MISSION — CP0–CP11 scope (from the owner's brief)

- **CP0** — this checkpoint: baseline recorded, branch opened, state files
  written, committed and pushed.
- **CP1** — root-fix the PWA-installed-mobile push activation failure
  («فعال‌سازی ناموفق بود»): audit the entire push chain (HTTPS/manifest/
  SW registration+scope/permission/Push API/VAPID pair/subscription storage/
  user binding/SW push handler/notification/click routing/stale subs), the
  correct activation-button order, honest Persian error messages per failure
  mode, and a precise manual mobile test checklist. No success claims
  without real-device confirmation.
- **CP2** — notification system security: auth-gated test send, per-user
  quota, rate limit (user+IP), CSRF, idempotency/dedup, payload schema
  validation, VAPID private key server-only, subscription ownership (no
  IDOR), queue caps + concurrency, circuit breaker/backoff, controlled
  purging of dead subs, SSRF-safe endpoint handling, abuse metrics. Real
  abuse/rate-limit tests.
- **CP3** — email registration/auth error handling: every scenario
  (bad format, already-on-this-account, belongs-to-other-account, verified,
  wrong OTP, expired OTP, reused OTP, too many requests, send failure,
  offline, session expired, conflicting state, unexpected response, DB
  error) with Persian user-friendly messages; field-level errors, no data
  loss on retry, RTL-fa; account-enumeration-safe on PUBLIC forms, precise
  conflict message only on the authenticated account page.
- **CP4** — independent per-button loading on ALL auth/security/email forms
  (email verify, add/remove recovery email, request OTP, verify OTP,
  password change, Google login, logout other devices): no shared `busy`
  locking the page; concurrent independent ops allowed; double-submit of
  the same op blocked; independent success/error resolution. NOTE: CP24 of
  the previous wave already did per-action loading on the Security page +
  network-error vocabulary on auth forms — verify what remains, don't redo.
- **CP5** — OTP email template: logo clipped at top in some clients → fix
  real dimensions/box match/padding across Gmail/Outlook/mobile; OTP block
  fully selectable, digits never glued; a NO-fake-copy-button rule (email
  clients block JS/Clipboard) with short copy guidance text instead; a REAL
  Copy button (Clipboard API + fallback) on the HANASO email-verify page;
  verify rendering in real Gmail.
- **CP6** — logo light/dark adaptation on every surface (header, auth,
  account, favicon, PWA, touch icons, notification icon+badge, email, OG,
  splash): light+dark variants, sufficient contrast, tile when needed,
  consistent padding/sizes, maskable PWA check, favicon legibility; theme
  driven by HANASO's own settings (+ `prefers-color-scheme` as
  appropriate), independent of the browser UI theme.
- **CP7** — comprehensive login/account security audit: a real threat model
  (login, OTP, session, recovery, email change, Google OAuth) against OWASP
  ASVS / AuthN & Session cheat sheets / API Top 10 / Google OIDC docs /
  OSV, versions+dates recorded (or honestly declared offline); the 30
  listed attack vectors each audited with severity/scenario/impact/fix/
  proof-test; OTP crypto-random + hash-only storage + real expiry +
  attempt cap + single-use + no race + never in logs/URLs + timing-safe
  responses; rate limiting (IP+normalized email+user+behavior, separate
  request/verify limits, resend cooldown, step-up only on suspicion, no
  lockout DoS); session security (HttpOnly/Secure/SameSite, rotation on
  login/privilege change, real revoke, no revive-after-refresh, own-sessions
  only); email-change/recovery ownership proofs, no blind merges; no
  secrets in source, no sensitive errors, no extra scopes. Transparent
  report of scope + remaining risks — no "closed everything" promises.
- **CP8** — Google Sign-In completion: extract the REAL callback URIs from
  the actual auth architecture (no guessing), the exact table (origins,
  redirect URIs, env var names, secret locations, scopes) for the owner's
  Google Cloud console (project `hanaso-518616`), OIDC `openid email
  profile` with state+nonce validation, ID-token signature/iss/aud/exp/
  email_verified checks, safe account linking (no blind merge of
  unverified/conflicting identities), cancel/error handling; ask the owner
  ONLY for Client ID/Secret when needed.
- **CP9** — regression + security testing in an ISOLATED QA environment
  (never production): all CP1–CP8 behaviors, abuse/rate-limit, OTP wrong/
  expired/reused, duplicate email, email change+recovery, session
  revocation, CSRF/XSS/IDOR/OAuth state, duplicate login, independent
  loading, Persian errors, logo themes, Gmail template, web copy-OTP,
  Google sign-in; unit + integration + typecheck + ESLint + browser E2E.
- **CP10** — final release: per-CP commits pushed → state docs → PR → CI →
  build → GHCR → official Apply Release to https://hanaso.ir → health
  check + real-browser QA. (Pre-authorized by the owner once technical
  gates pass.)
- **CP11** — animated share preview: a dedicated quality GIF of HANASO's
  visual identity, OG/Twitter metadata tuned for messengers, Telegram
  real-link verification (+ at least one other messenger), GIF-compatible
  method if Telegram previews reject animated GIF, quality static
  fallback, stale-preview cache diagnosis.

## Preservation commitments (red lines)

SMTP stack (Postfix/OpenDKIM/DKIM keys/TLS/Certbot/SPF/DMARC/PTR/SMTP
credentials) untouched · no third-party email service · no user data,
review history, FSRS state or sync outbox deleted · production DB never
manipulated for testing · Messenger + both Minecraft/Horizon worlds
untouched · heavy builds/tests only in sandbox/GitHub Actions · deploy only
via GitHub → CI → GHCR → Apply Release.

## Progress

- [x] CP0 — baseline + branch + state files (this commit)
- [x] CP1 — the mobile PWA push-activation root fix (the iOS gesture law,
      the ordered activation engine, 8 honest Persian messages, SW renewal,
      ownership + the SSRF allowlist)
- [x] CP2 — the notification-abuse laws (the quota ladder, the circuit
      breaker, bounded concurrency, server-authored payloads)
- [x] CP3 — the email error-handling wave (the atomic OTP consume, the
      field-level Persian errors, anti-enumeration)
- [x] CP4 — independent per-button loading everywhere
- [x] CP5 — the clipped logo root-fixed + the honest copy story + the real
      web Copy button
- [x] CP6 — the theme-adaptive logo (THE BAND LAW, all surfaces measured)
- [x] CP7 — the comprehensive security audit (+ the timing oracle closed,
      + the security headers)
- [x] CP8 — Google Sign-In complete + the exact console table
- [x] CP9 — the full isolated battery (unit 2351 + PG 133 + SMTP 35 +
      browser 14/14 + API security 7/7)
- [x] CP11 — the animated share preview (the Ascending-H loop: mp4 76KB +
      the 480px GIF + the composed frame; og:video wired; asset laws +
      VLM 8/10; the owner's messenger checklist written)
- [x] CP10 — **THE FINAL RELEASE — `1.1.0-hanaso52-r02` @ `13b8cae9`
      LIVE on https://hanaso.ir** (PR #324 + the PR #325 release-tag-check
      fix · CI green at every stage · the owner-terminal apply: tier-1/2a/2b
      OK, production-verify PUBLIC OK · **the real-browser prod QA 31/31
      PASS** + VLM 9/10 · the r51 image kept for rollback).

**The wave is COMPLETE and LIVE.** The four owner manual checklists remain
the final word where a real device/inbox/messenger is the only honest
proof: CP1 mobile push (`evidence/cp1/mobile-manual-test.md`) · CP5 the
real Gmail check (`evidence/cp5/owner-email-check.md`) · CP8 Google
(`evidence/cp8/google-integration.md` — the Client ID/Secret ask) · CP11
messengers (`evidence/cp11/share-manual-test.md`).
