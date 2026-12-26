# CHECKPOINT_LOG — link preview · mobile push · Google Sign-In (2026-12 wave)

Every CP ends with an independent commit + push. No destructive Git commands.
Production is never used for attack/abuse testing.

---

## CP0 — immediate checkpoint — 2026-12-27

**Actions:**

1. Health API: `v1.1.0-hanaso52-r02` @ `13b8cae9`, status ok (recorded above).
2. Git: `origin/main` fetched → `eed0791c`. Local stale `main` fast-forwarded
   (0 unique commits). Phantom file-mode noise (2,376 files, 0 content diffs —
   verified by numstat) neutralized with `core.fileMode=false`. Nothing discarded.
3. Branch `fix/link-preview-push-google` opened from `origin/main`.
4. Live re-diagnosis of the three production bugs (results in CURRENT_STATE):
   - Link preview: OG meta present server-side, assets healthy (200/MIME/size),
     TelegramBot UA served correctly; gaps = no per-messenger strategy (static
     PNG for Telegram), missing `og:image:secure_url`/`og:image:type`/canonical,
     no cache versioning, Telegram's own stale cache path unaddressed.
   - Push: VAPID endpoint + sw.js + all PRECACHE URLs verified healthy; real
     defects = `catch { reject(e) }` with undefined `e` (3×), all-or-nothing
     `cache.addAll`, no `getSubscription()` reuse/rotation before `subscribe()`
     (InvalidStateError → «موقتاً با مشکل مواجه شد»), no push-service-unreachable
     branch, no Error ID.
   - Google: start/callback routes verified in source; redirect URI =
     `https://hanaso.ir/api/auth/google/callback`; scopes `openid email profile`;
     PKCE+state+nonce+JWKS+email_verified all present; env = GOOGLE_CLIENT_ID/
     SECRET via the VPS compose `.env` (never in git/chat).
5. `CURRENT_STATE.md` + this log written; committed and pushed (SHA below).

**Result:** CP0 complete.

---

## CP1 — the per-messenger link-preview law — commit `4e8ed82b`

**Root cause:** the deployed metadata was a STATIC one-size set — `og:image`
was the static PNG for EVERY crawler, so Telegram never animated (it animates
only when the image meta itself points at a GIF; the previous wave's
`og:video` mp4 bet did not animate in the real client).

**Fix (all server-side, decided from the crawler's own User-Agent):**

- `modules/share/preview.ts` — the whole law in one pure typed module:
  TelegramBot/Telegram → the ANIMATED GIF as og:image (`image/gif` 480×252 +
  secure_url/type/width/height/alt, NO og:video — a video meta can demote the
  card to a play-button player); Twitterbot/X → the same GIF as
  og:image + twitter:image; everyone else (facebookexternalhit/WhatsApp/
  Discord/browsers/unknown) → the static 1200×630 card + the mp4 as og:video.
- `app/layout.tsx` — static `metadata` → async `generateMetadata()` reading
  `headers()`; the two force-static offline shells keep their shells
  (headers() = empty → the safe static family).
- NEW tags: `og:image:secure_url`, `og:image:type`, `twitter:image:alt`,
  `<link rel=canonical>` — 18 tags for the animated families, 23 for the
  static family (17 og + 5 twitter + canonical).
- THE CACHE LAW: every asset URL carries `?v=r53` (busts every cached preview).
- 17 unit tests pin every family's exact fragment, the
  no-video-for-telegram regression, and the `?v=` law; the old
  rich-notifications contract block updated to pin the new wiring.

**Proof on the local production build** (next start, real head per UA):
TelegramBot/Twitterbot → GIF meta set, no og:video; facebookexternalhit /
WhatsApp / browser UAs → static PNG + mp4 og:video; offline shells static.

**Result:** CP1 code complete; production proof lands in CP5 (below).

---

## CP2 — the mobile PWA push root-fixes — commit `248e1cd6`

The four real defects found in the deployed code, all fixed:

1. **sw.js IDB helpers** — three bare `catch { reject(e) }` blocks where `e`
   was UNBOUND (ReferenceError inside the Promise executor; the background-sync
   replay path could mis-settle). Now `catch (err)` delivers the real error.
   SW VERSION v14 → v15 (cache rotation).
2. **All-or-nothing install** — `cache.addAll(PRECACHE)` replaced by
   `precacheEach()` (every URL in its own try/catch, `cache: 'reload'`);
   one missing/quota-failed URL can no longer kill the install and hang
   `serviceWorker.ready` into «موقتاً با مشکل مواجه شد».
3. **THE EXISTING-SUBSCRIPTION LAW** (the probable live root cause on the
   owner's phone): `activatePush` never called `getSubscription()` before
   `subscribe()`. Now: bound to the live key → REUSE as-is (zero FCM
   round-trip); bound to another key / unreadable → unsubscribe ONCE + fresh
   subscribe; subscribe InvalidStateError → unsubscribe + exactly ONE retry.
4. **The honest Iranian-network branch + Error IDs** — `TypeError` while
   online = `push-service-unreachable` with its own Persian sentence naming
   the connection/VPN («…یک بار با فیلترشکن دوباره تلاش کن»); every failure
   mints a safe random `HP-XXXXXX` correlation id rendered next to the
   Persian message.

**Quality:** 33-test push battery (reuse/rotate/unreadable/retry/unreachable/
error-id + the sw.js install-safety pins + sw version pins updated);
full suite 2380/2380; tsc=0; eslint clean; `node --check` sw.js OK.

---

## CP3 — Google Sign-In: source-verified + the owner walkthrough — commit `7eb46162`

- Live smoke (local production build + real PG18): unconfigured → 307
  `/auth/login?google=unconfigured` + the honest Persian banner, button
  hidden; configured-with-dummy → 307 `accounts.google.com` with scope
  EXACTLY `openid email profile`, S256 challenge, state+nonce, httpOnly
  path-scoped cookie; garbage-state/no-param/access_denied callbacks → the
  honest marker ladder (no internals).
- The owner's exact Google Cloud console walkthrough (project `hanaso-518616`,
  Web app, JS origin `https://hanaso.ir`, redirect URI
  `https://hanaso.ir/api/auth/google/callback`, credentials on the VPS
  `.env`) shipped as `CP3-GOOGLE-OAUTH-SETUP.md` (Persian, 4 sections).
- Per the wave's rule: NOT declared complete until the owner sets the
  credentials and a real login passes on hanaso.ir.

---

## CP4 — the email/auth 8-scenario RUNTIME battery — commit `e588da70`

`scripts/cp4-email-auth-battery.ts` — every step a true HTTP round-trip
against the REAL production build (two instances: sink-SMTP + dead-SMTP) +
a REAL PostgreSQL 18 (same migrations, dedicated QA database — production
DB never touched) + a REAL SMTP wire sink + true registered accounts and
live sessions. **11/11 green**:

| # | scenario | verdict |
| --- | --- | --- |
| 1 | wrong email (invalid format) | 400 `auth/validation_failed` «نشانی ایمیل معتبر نیست.» |
| 2 | expired/absent session | 401 `auth/no_session` «کد ایمیل فقط برای تأیید اتصال صادر می‌شود …» |
| 3 | SMTP failure (dead transport) | 502 `auth/email_send_failed` «ارسال ایمیل موفق نشد …» |
| 4 | wrong OTP code | 401 `auth/otp_wrong_code` «کد واردشده صحیح نیست. دوباره بررسی کن.» |
| 5 | expired OTP | 401 `auth/otp_expired` «مهلت اعتبار کد تمام شده است — کد جدید درخواست کن.» |
| 6 | race — same code, two CONCURRENT verifies | exactly ONE 200 + 401 `auth/otp_already_used` |
| 7 | duplicate email (owned by the other account) | 409 `auth/email_owned_by_other` «این ایمیل به حساب دیگری متصل است …» |
| 8 | rate limit (burst) | 429 `auth/rate_limited` «درخواست کد بیش از حد مجاز است …» |
| + | control happy path | 202 → the 6-digit code captured on the wire → 200 linked |
| + | no code at all / cross-origin | 401 `auth/otp_no_active_code` / 403 `auth/csrf` |

Independent per-action loading states remain unit-pinned
(security-loading.test.tsx). Report: `CP4-EMAIL-AUTH-BATTERY-REPORT.json`.

---

## CP5 — the release — `1.1.0-hanaso53-r01` LIVE on production

1. **Local gates** at `5c17172d`: unit **219 files / 2380 ALL PASS** ·
   `tsc` 0 · ESLint clean · prettier clean · production build green
   (offline shells still static).
2. **PR #326** (squash) → **main `8033242b`** — branch CI run 52012630018
   GREEN on the first run.
3. **`v1.1.0-hanaso53-r01`** (production-deploy run 52014143169 success):
   image `ghcr.io/abolfazlprog/hanaso:8033242b…` digest
   `sha256:74bcb94cb525…7456973`, manifest published.
4. **THE APPLY — 2026-12-26 21:58–22:00Z** through the owner terminal
   (ops.hanaso.ir ttyd; the r52 protocol held — the stale worktree entry
   removed + pruned first): applier integrity → manifest verify (digest
   match) → source pinned → backup → digest-verified pull → migrate
   (idempotent) → staged swap web+worker (postgres + pgbouncer never
   stopped) → tier-1 OK · tier-2a OK · tier-2b OK
   (`https://hanaso.ir` serves `8033242b`) →
   `REPORT: APPLIED 1.1.0-hanaso53-r01 @ 8033242b45a8`; r52 image kept
   for rollback.
5. **production-verify run 52015010261 — PUBLIC OK.**
6. **The CP1 production proof (the crawler battery against the LIVE site):**
   - TelegramBot UA → og:image = `og-animated.gif?v=r53` (`image/gif`),
     + secure_url/type/width/height/alt — NO og:video; **18 head tags**
     (12 og + 5 twitter + canonical).
   - Twitterbot UA → the same GIF set.
   - facebookexternalhit / WhatsApp / browser UAs → the static PNG
     (`image/png` 1200×630) + og:video mp4; **23 head tags**.
   - Assets: GIF 200 `image/gif` 273,787 B · PNG 200 `image/png` ·
     MP4 206 with Range — all with `?v=r53`.
7. **The CP2 production proof:** `sw.js` serves **v15** live (3 ×
   `catch (err)`, 3 × `precacheEach`); `/api/push/vapid` 200 with the valid
   P-256 key; the new honest Persian messages ARE in the deployed bundle
   («اتصال به سرویس اعلان‌های مرورگر برقرار نشد … فیلترشکن …» +
   «شناسهٔ خطا»).

**Still owner-only (honest, per the wave's rule):**
- the real Telegram test: send `https://hanaso.ir` to **@WebpageBot →
  Update** once (flushes Telegram's own per-URL cache), then share the link
  in a FRESH chat — the preview must be the animated GIF.
- the real installed-PWA push test on the phone (Settings → Notifications →
  activate; if anything fails, the message now names the exact cause and a
  `HP-XXXXXX` id to match the logs).
- Google Sign-In: create the OAuth client per `CP3-GOOGLE-OAUTH-SETUP.md`
  and put the credentials in the VPS `.env` — then the real login test.
