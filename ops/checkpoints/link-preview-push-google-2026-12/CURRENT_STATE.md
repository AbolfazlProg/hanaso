# CURRENT_STATE — link preview, mobile push, Google Sign-In (Wave: prod-bugs-preview-push-google)

**Branch**: `fix/link-preview-push-google` (opened from `origin/main` @ `eed0791c`)
**Started**: 2026-12-27 · **Owner brief**: «رفع باگ‌های حل‌نشده Production — Link Preview، Push موبایل و Google OAuth»
**Rule of the wave**: no capability is declared Complete until it works in the REAL
environment (real messenger preview, real installed-PWA push, real Google login).

## STARTING STATE — recorded BEFORE any code change (CP0)

### Real production (Health API, verified 2026-12-27 ~00:10 Tehran)

```
GET https://hanaso.ir/api/health →
{"ok":true,"status":"ok","service":"hanaso-web","version":"1.1.0-hanaso52-r02",
 "commit":"13b8cae9b029e7d50f0b624c54c0bc5c93f18522","env":"production",
 "uptimeSec":20489,"timestamp":"2026-12-26T20:30:44.551Z"}
```

- **Release Tag live**: `v1.1.0-hanaso52-r02` · **Live commit**: `13b8cae9` (PR #324).
- The whole previous wave (account-security CP0–CP11) is **deployed and live**.
  Per the owner: its completion reports are **not accepted** — three bugs persist
  in real usage. Nothing of that wave is repeated blindly; each bug is re-diagnosed
  from zero below.

### Git baseline

- `origin/main` @ `eed0791c` (14 commits ahead of the stale local clone; all
  previous work preserved — `13b8cae9`, PR #324/#315 history intact).
- Local `main` fast-forwarded to `eed0791c` (0 unique commits lost — strict
  fast-forward, no destructive command used at any point).
- The sandbox-recycled clone again showed 2,376 phantom "modified" files — all
  pure file-mode noise 100644→100755, zero content changes (verified with
  `--numstat` before anything else); resolved with `core.fileMode=false`,
  exactly as recorded by the two previous waves.
- Working branch: `fix/link-preview-push-google`, clean tree.

## THE MISSION — the three unsolved production bugs + regression + release

## CP1 — link preview in messengers (root-cause re-diagnosis, done BEFORE writing this file)

Probed the LIVE production from outside Iran (sandbox AS45102):

| Check | Result |
| --- | --- |
| Raw HTML (normal UA) | `og:title/description/url/site_name/locale/type/image(+w/h/alt)`, `og:video(+secure_url/type/w/h)`, `twitter:card/title/description/image` ALL present server-side (SSR, no JS needed) — verified |
| TelegramBot UA on `/` | HTTP 200, full OG set in the HTML body |
| `og:image` asset `/brand/og-animated-frame.png` | 200, `image/png`, 370 KB, real 1200×630 |
| GIF `/brand/og-animated.gif` | 200, `image/gif`, 274 KB, real 480×252 |
| MP4 `/brand/og-animated.mp4` | 200, `video/mp4`, 78 KB, Range → 206 OK |
| robots.txt | only `Disallow: /api/` — crawlers fine |
| Server | nginx/1.24 direct (no Cloudflare challenge in the path), TLS Let's Encrypt valid to 2027-02-17, chain OK |
| Hosting | **IRAN — AS206596 (CRF Isfahan), 45.135.242.140** — reachable from outside IR (HK sandbox: full HTML in 1.8 s) |

**Gaps found (the fix set for this wave):**

1. **No per-messenger strategy**: `og:image` is a STATIC PNG for every crawler —
   Telegram (and X) only animate when the image meta itself points at a GIF.
   `og:video` mp4 is NOT reliably rendered by Telegram for arbitrary sites —
   the previous wave's bet did not pay off in the real client.
2. **Missing tags the owner explicitly listed**: `og:image:secure_url`,
   `og:image:type`, and a `<link rel="canonical">` — none present.
3. **No cache-versioning** on the preview assets (a `?v=` bump is needed so any
   messenger that already fetched them re-fetches).
4. **Telegram's own preview cache** for `https://hanaso.ir` is likely stale
   (the URL predates all OG work). Server-side we cannot flush it — the owner
   must send the link to **@WebpageBot → Update** once (exact instructions
   prepared in CP1's evidence). A fresh share does NOT always re-fetch.
5. `twitter:image` (GIF) without `twitter:image:alt`.

**The CP1 plan**: UA-aware OG metadata (server-side, `generateMetadata` +
`headers()`): TelegramBot/Telegram (and X) → animated GIF as `og:image`;
facebookexternalhit/WhatsApp/Discord/default → static PNG; add the missing
tags + canonical + `?v=` cache-busting; then re-verify with real crawler UAs
and hand the owner the exact @WebpageBot + fresh-chat Telegram test.

## CP2 — mobile PWA push (root-cause re-diagnosis, done BEFORE writing this file)

The live error «فعال‌سازی موقتاً با مشکل مواجه شد» = the `temporary` family in
`modules/push/activation.ts` (also `save-failed`/`vapid-unavailable` render the
same text). What was probed on production:

| Check | Result |
| --- | --- |
| `GET /api/push/vapid` | 200, valid P-256 public key (`BE…`, 87 chars) — VAPID configured server-side |
| `sw.js` live vs repo | byte-identical, `node --check` SYNTAX OK |
| All 10 PRECACHE URLs | HTTP 200 (no `cache.addAll` 404 killer TODAY) |
| `subscribe` route | auth-gated (learner cookie), zod-validated, SSRF allowlist, rate-limited — code-verified |

**Real defects found in the deployed code (the fix set for this wave):**

1. **`sw.js` — three `catch { reject(e) }` blocks where `e` is UNDEFINED**
   (lines ~573/608/630, the IDB helpers): a bare `catch {}` binds nothing, so
   `reject(e)` throws `ReferenceError` inside the Promise executor. The
   background-sync replay path can mis-settle. Real bug, must be fixed.
2. **`cache.addAll(PRECACHE)` is all-or-nothing**: one missing/quota-failed URL
   → the whole SW install fails → `serviceWorker.ready` never settles → the
   enable button hangs or, on some browsers, register() rejects → `temporary`.
   Today all 10 URLs are 200, but the install must be fault-tolerant
   (cache-each-in-try/catch like `precacheShellAssets` already does).
3. **`activatePush` never checks `getSubscription()` before `subscribe()`**: a
   browser that EVER subscribed (e.g. bound to a previous VAPID key, or a
   subscription the push service rotated) gets `InvalidStateError`/opaque
   rejection → classified `temporary` → **exactly the owner's live symptom**.
   The fix: reuse the existing subscription when present; on
   InvalidStateError, unsubscribe once and re-subscribe with the live key.
4. **No actionable branch for "push service unreachable"**: on Iranian
   networks without a VPN, `subscribe()` often cannot reach the push service
   (FCM) — the honest Persian message must tell the user to check their
   connection/VPN instead of a generic "try again later".
5. **No Error ID**: the owner explicitly asked for a safe per-error ID the
   logs can correlate. The activation failure path will mint a short ID shown
   to the user and logged server-side via the existing requestId envelope.
6. The 15-step chain in the brief maps to `detectPushPlatform` → permission →
   register → vapid → subscribe → save → SW push → click → renewal — all
   present; the fixes above land inside that chain, plus a per-step
   instrumentation battery (unit) and a real-device checklist.

## CP3 — Google Sign-In completion (source-verified, not guessed)

Extracted from the REAL code (branch tip = live release):

- Routes exist: `GET /api/auth/google/start` + `GET /api/auth/google/callback`
  (`apps/web/src/app/api/auth/google/{start,callback}/route.ts`).
- Redirect URI is **server-derived from the request origin**:
  `${origin}/api/auth/google/callback` → production
  `https://hanaso.ir/api/auth/google/callback` (behind nginx the
  `x-forwarded-proto`/`host` headers are honored — matches the owner's table).
- Scopes: exactly `openid email profile`. PKCE S256 + one-time 5-min `state`
  (DB row, consumed on use) + `nonce` + full id_token verification against
  Google's live JWKS (signature/iss/aud/exp/iat/nonce) + `email_verified`
  gate + anti-duplicate account resolution. Security page link-flow guarded.
- Env pair: `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` — production reads them
  from the compose `env_file: .env` on the VPS (never in git/chat).
- The owner registers the OAuth client in project `hanaso-518616`; the exact
  console values (origins/redirects) ship in CP3's evidence; completion is
  declared ONLY after the owner sets the credentials and a real login passes.

## CP4 — email/auth regression (scope)

The 8 scenarios (wrong email, duplicate email, other-account email, wrong/
expired OTP, SMTP error, offline, expired session, rate limit) re-run in an
isolated QA battery + independent per-button loading verified. The dedicated
SMTP stack (Postfix/OpenDKIM/DKIM keys/TLS/PTR) is untouched — red line.

## CP5 — final tests + release

Unit + integration + typecheck + ESLint + browser QA + crawler/OG battery +
real Telegram test (owner) + real mobile push test (owner) + Google login
(after credentials) → PR → CI → build → GHCR → official Apply Release to
https://hanaso.ir (pre-authorized) → production QA.

## Preservation commitments (red lines — unchanged)

SMTP stack untouched · no third-party email service · no user data / review
history / FSRS state / sync outbox deleted · production DB never used for
tests · Messenger + Minecraft/Horizon worlds untouched · no destructive Git
commands (fast-forward + branches only).

## Progress

- [x] CP0 — this checkpoint: baseline re-probed, branch opened, state files
      written, committed and pushed (`17aeacb4`).
- [x] CP1 — link preview: UA-aware animated GIF for Telegram/X + static PNG
      fallback + missing tags + canonical + cache-bust (`4e8ed82b`);
      production proof below.
- [x] CP2 — push: sw.js IDB catch fixes + tolerant install + the
      existing-subscription reuse/rotation law + push-service-unreachable
      message + Error IDs (`248e1cd6`).
- [x] CP3 — Google: source-verified + the exact console walkthrough
      (`7eb46162`, CP3-GOOGLE-OAUTH-SETUP.md); completion awaits the
      owner's credentials + a real login.
- [x] CP4 — email/auth runtime battery 11/11 (`e588da70`).
- [x] CP5 — released: PR #326 → main `8033242b` (CI 52012630018 green) →
      `v1.1.0-hanaso53-r01` (deploy run 52014143169) → APPLIED on
      production via the owner terminal (tier 1/2a/2b OK) →
      production-verify 52015010261 PUBLIC OK → the live crawler battery
      (Telegram/X → GIF; Facebook/WhatsApp/browser → static card) + the
      live sw.js v15/VAPID/messages proof. **`1.1.0-hanaso53-r01` is LIVE
      on https://hanaso.ir.**

## RELEASE STATE — 2026-12-26 22:00Z

- **Production**: `1.1.0-hanaso53-r01` @ `8033242b45a85455665e6c8575a80d0fc136c285`
  (image digest `sha256:74bcb94cb525…7456973`; the r52 image kept for
  rollback on the VPS).
- **Owner-only steps that remain** (cannot be done from here):
  1. **Telegram**: send `https://hanaso.ir` to @WebpageBot → Update (one
     time — flushes Telegram's per-URL preview cache), then share the link
     in a fresh chat → the preview must be the ANIMATED GIF.
  2. **Push**: the real installed-PWA test on the phone — Settings →
     Notifications → activate → test notification; any failure now names
     its exact cause + an `HP-XXXXXX` error id for the logs.
  3. **Google**: register the OAuth client per
     `CP3-GOOGLE-OAUTH-SETUP.md` (project `hanaso-518616`, redirect
     `https://hanaso.ir/api/auth/google/callback`) and put
     `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` in the VPS `.env` → the
     real login test. Until then the login page honestly shows
     «ورود با گوگل هنوز فعال نشده است».
