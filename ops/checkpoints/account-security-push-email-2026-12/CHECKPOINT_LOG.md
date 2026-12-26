# CHECKPOINT LOG — account-security-push-email wave (CP0–CP11)

One independent commit+push per CP. State files updated after every commit.
No destructive git commands. Never redo completed work.

---

## CP0 — 2026-12-26 — the wave checkpoint (STARTING)

**Branch opened**: `fix/account-security-push-email` from `main` @ `5bedd6a8`.

**Production truth recorded before any code change**:

- Health API (11:02Z): `ok` · `v1.1.0-hanaso51-r01` · commit `eb13ee2cc67b…`
  · env `production` · uptime 6280s.
- The previous wave's release (r51, PR #321/#323) is applied and verified
  (production-verify run 51927170520 PUBLIC OK; prod browser QA 38/38).
  Nothing from that wave is repeated in this wave.

**Git truth**: working tree clean (after `core.fileMode false` resolved the
sandbox-recycle file-mode noise — 2,376 files, all pure mode 644→755, zero
content changes discarded). All prior commits preserved. No reset/clean.

**Mission scope**: CP1 push-activation root fix · CP2 notification security
· CP3 email error handling · CP4 independent loading · CP5 OTP email
template + logo clipping + copy-OTP · CP6 logo themes · CP7 security audit
· CP8 Google Sign-In · CP9 regression/security tests (QA env) · CP10
release · CP11 animated share preview.

**Overlap check recorded (honesty rule)**: CP24 of the previous wave already
shipped per-action loading on the Security page and network-error
vocabulary on auth forms; CP25 shipped the rich notification design +
feature detection. This wave's CP1/CP4/CP5/CP6 start from that baseline and
target what is STILL broken in real production use (mobile PWA activation
failure, remaining shared-busy forms, the clipped email logo, dark-mode
logo legibility) — verified against the code, not assumed.

---

## CP1 — 2026-12-26 — the mobile PWA push-activation root fix

**The production bug**: on the installed mobile PWA, «فعال‌سازی اعلان‌ها»
always ended in the ONE generic «فعال‌سازی ناموفق بود».

**Root causes found (the full-chain audit)**:

1. **THE iOS GESTURE KILLER (the real mobile failure)** — the old flow ran
   `await fetch('/api/push/vapid')` BETWEEN the tap and
   `pushManager.subscribe()`. On iOS the transient activation dies during
   that network await → subscribe rejects (NotAllowedError) → the generic
   error. Desktop tolerated the round-trip (why desktop "worked").
2. **ONE generic catch** for every failure (unsupported, uninstalled iOS,
   rejected, blocked, offline, server 5xx, expired session, refused
   subscribe) — the user could never know WHY.
3. **iOS Safari non-installed misdiagnosis** — `Notification` missing →
   shown as «denied» instead of the honest install-required state.
4. **No `pushsubscriptionchange` handler** — an expired subscription
   silently went unnotified forever (server kept POSTing to a dead endpoint
   until the 404-prune).
5. **No subscription-ownership check** — any logged-in user could rebind
   ANOTHER user's endpoint to their own account (subscription theft).

**The fix**:

- `src/modules/push/activation.ts` (NEW) — the ordered, injected,
  unit-tested activation engine: support → iOS install-gate → offline →
  permission (pre-denied = settings-blocked, never re-prompted) → SW →
  subscribe (THE PRELOADED KEY — zero network inside the gesture window) →
  server save verified → ok. THE HONEST-STATE LAW: a granted permission
  without a SAVED subscription never shows enabled.
- `notification-setting.tsx` — rewritten on the engine: VAPID key
  **preloaded on mount**; per-kind Persian messages (8 distinct honest
  sentences — never internals); the iOS install-required gate BEFORE any
  prompt; CP4-early: enable/test/disable own independent busy flags.
- `fa.ts` — the new message family (notifInstallRequired, notifPermRejected,
  notifPermBlocked, notifOffline, notifTemporary, notifSubscribeRefused,
  notifAccount, notifEnabledOk, notifTesting, notifDisabling).
- `public/sw.js` v13→**v14** — `pushsubscriptionchange`: read key →
  resubscribe → re-POST with `replacesEndpoint` (the dead row dies in the
  same write; best-effort, never crashes the worker).
- `push.ts` — `getSubscriptionByEndpoint` (both stores) + the CP2-early
  **endpoint allowlist** `isAllowedPushEndpoint` (https + known push
  services only — FCM/Mozilla/Apple/Samsung; `PUSH_EXTRA_ENDPOINT_HOSTS`
  extends without a release) — the SSRF law.
- `subscribe/route.ts` — ownership before rebind (a foreign endpoint
  without its keys → 403 refused; the same physical browser re-logging-in
  rebinds honestly) + `replacesEndpoint` (user-scoped removal).

**Tests**: `tests/unit/push-activation.test.ts` (NEW, 21 laws: platform
detection incl. the iPadOS masquerade, classification, the ORDER + GESTURE
laws, honest-state, the message law, SW renewal, ownership, allowlist) —
green; the two SW-version contract pins updated v13→v14; full unit suite
**2290 pass / 0 fail**; `tsc --noEmit` clean; ESLint clean on all changed
files.

**NOT claimed**: real-device success — the owner's checklist
(`evidence/cp1/mobile-manual-test.md`, sections A–F: Android browser+PWA,
iOS Safari gate, iOS installed PWA, desktop, honest failure paths) is the
final word; no success is declared before it.

---

## CP2 — 2026-12-26 — the notification-abuse protections (server-side)

**The threat**: the «ارسال اعلان آزمایشی» endpoint, subscribable from any
session, could be hammered by a user or a robot (server resources, push-service
abuse, DB-write spam). The protection must live in the BACKEND, never in a
disabled button.

**The 14-point coverage** (the owner's list, each closed):

1. Test send is authenticated (`requireLearner`) — robots get the canonical 401.
2. Per-user quota: **1/10s (dedup) + 3/hour + 10/day** on `/api/push/test`.
3. Rate limit per user AND per IP (10/hour per IP — shared-IP farming closed).
4. CSRF: SameSite=Lax cookie + JSON-only mutating APIs (the middleware's model —
   a cross-site form can never carry the cookie; full audit in CP7).
5. Idempotency/dedup: the 10s window + the client's per-action busy flag.
6. Payload validation: the payload is SERVER-AUTHORED (fa copy + the fixed
   category design) — no user input can reach any payload.
7. A regular user can never text arbitrary/unlimited content to other users:
   the test route sends only to the user's OWN subscriptions; the only
   broadcast surface is the server-initiated reminder scan.
8. VAPID private key stays server-side (system_kv / env — audited in CP1).
9. Subscription ownership (CP1's rebinding protection — `push/subscription_conflict`).
10. Cross-user view/manage is impossible (every store query is user-scoped).
11. Queue cap + concurrency: `sendPushToUser` is capped at 5 in-flight POSTs.
12. **THE CIRCUIT BREAKER**: ≥3 non-prunable failures to one push-service host
    → 60s process-wide cooldown → remaining sends SKIP (no infinite retries,
    a failing service never eats the queue); 404/410 prunes never trip it.
13. Dead subscriptions are purged on the push service's REAL 404/410 answers.
14. No arbitrary admin/broadcast route exists; abuse is observable through
    the structured per-run `[dashboard/push] send report` metric line (no user
    content, hosts only) + the DB rate ledger.

**Step-up policy**: per the owner's rule, NO captcha for normal users — the
quota ladder is designed so an honest learner never hits it; the 429 answers
with the calm Persian sentence «به دلیل درخواست‌های زیاد، کمی صبر کن و دوباره
تلاش کن.». A step-up challenge is deliberately reserved for observed farming
(metrics exist now to detect it).

**Files**: `rate-limit.ts` (+3 DB-ledger buckets with the ADR note), `push.ts`
(breaker + bounded concurrency + the report line + `skippedByBreaker` +
test-reset), `push/test/route.ts` (the ladder), `push/subscribe/route.ts`
(30/hour per user — DB-write abuse).

**Tests**: `tests/unit/push-abuse.test.ts` (NEW, 10 laws — behavioral with
web-push mocked: breaker trip/cooldown/prune-neutrality/host-isolation, the
≤5 in-flight concurrency law, the ladder + payload-law structural pins) +
`dashboard-reminder.test.ts` mocks updated for the report shape. Full related
runs green, `tsc` clean, ESLint clean. The PG-backed ladder numbers execute in
the CP9 QA battery (tests/integration-pg).

---

## CP3 — 2026-12-26 — email/auth error handling: the scenario matrix + the race laws

**The owner's report**: on a wrong email or an already-taken one, the user
could not understand what happened or why the operation failed.

**The audit**: the API's Persian envelope was already strong (format → 400
«نشانی ایمیل معتبر نیست.»; conflict → 409 «این ایمیل به حساب دیگری متصل
است…» honest on the AUTHENTICATED account page; wrong/expired/capped OTP
each distinct; send-failure → 502 with the code row retired; transport
unconfigured → the honest 503). THREE real gaps were found and fixed:

1. **THE OTP REUSE RACE (also CP7 #18 Concurrent OTP Verification)** — the
   consume was read-then-write: two parallel verifications of the SAME
   code could BOTH succeed (TOCTOU). Now `UPDATE … WHERE consumed_at IS
   NULL RETURNING` — the loser gets the honest `already_used`, never a
   second session. The attempt bump is likewise capped in the WHERE
   clause (parallel wrong guesses cannot outrun the 5-attempt cap).
2. **«کد قبلاً استفاده شده» was indistinguishable from «no code issued»**
   — a consumed row now answers its own outcome + its own Persian
   sentence on BOTH verify surfaces (link + recover).
3. **The email-link errors landed in a distant top banner** — now
   field-level: the OTP family beside the CODE field, the conflict beside
   the EMAIL field, transport/rate/session stay form-level; client-side
   fail-fast (bad format / non-6-digit never pay a round-trip); the
   entered values are NEVER wiped by an error path (only success clears).

**The full scenario coverage verified** (the owner's 13): bad format ✓
(client+server), already-on-this-account ✓ (re-verify path, verifiedAt
refresh), belongs-to-another ✓ (409, account-page-only honesty — the PUBLIC
forms stay enumeration-neutral: login keeps the identical 'invalid'
answer; the email request/verify never confirm account existence),
previously-verified ✓, wrong OTP ✓, expired OTP ✓ («مهلت اعتبار کد تمام
شده است — کد جدید درخواست کن.»), reused OTP ✓ (NEW), rate-limited ✓
(request 1/min+5/h destination, 10/h IP; verify 10/h), send failure ✓,
offline ✓ (`fa.auth.networkError` — the client never shows a fake success),
session expired ✓ (401 with routing sentences), unexpected response ✓
(genericError fallback), DB error ✓ (500 envelope, no internals).

**Files**: `email-otp.ts` (atomic consume + capped bump + already_used),
`email/verify/route.ts` + `recover/email/verify/route.ts` (the new
sentences), `security-view.tsx` (field-level wiring + fail-fast).

**Tests**: `tests/unit/auth-email-errors.test.ts` (NEW, 14 laws — the
scenario matrix, the no-internals scan over every user-facing message, the
race laws, the field law, anti-enumeration) + `auth-email-sms.test.ts`
(20) + `account-door.test.tsx` (4) all green; `tsc` clean; ESLint clean.

---

## CP4 — 2026-12-26 — independent per-button loading, everywhere

**The owner's report**: pressing «تأیید ایمیل» put OTHER buttons into
Loading/Disabled.

**The audit of ALL auth/security forms**:

- ✅ Security page — already per-action (CP24's Set-of-keys + ref-guard,
  10 actions) — baseline intact.
- ❌ **The push settings** — enable/test/disable shared ONE `busy`
  (pressing «ارسال اعلان آزمایشی» disabled «خاموش‌کردن») — fixed in CP1's
  rewrite; verified here.
- ❌ **The signup wizard** — `refetchPhrase` shared `busy` with `verify`
  («نمایش دوبارهٔ عبارت» spun the quiz's «تأیید» button — the EXACT
  reported pattern) → split into `'register' | 'enroll' | 'refetch' |
  'verify'`.
- ❌ **The recover view** — one shared `busy` across the three network
  operations, bleeding state across door switches → split into
  `'phrase-recover' | 'email-request' | 'email-verify'`.
- ✅ Login — a single submit owns its flag; Google is a plain link (no
  flag to share); the password/username/logout family — already per-action.

**The pattern law (every surface)**: the REF owns the synchronous truth (a
rapid double-click before any re-render can never fire twice), the state
mirrors it for rendering, DIFFERENT actions run concurrently, a finish
restores ONLY its own button.

**Files**: `signup-wizard.tsx`, `recover-view.tsx` (the splits);
`notification-setting.tsx` shipped with CP1.

**Tests**: `tests/unit/independent-loading.test.ts` (NEW, 7 laws — every
surface's registry, the no-shared-busy scan, the ref-guard pattern, the
no-cross-disable scan) green; `tsc` clean; ESLint clean.

---

## CP5 — 2026-12-26 — the OTP email: the clipped logo root-fixed + the honest copy story

**The owner's report**: the email template is beautiful BUT the logo is cut
from the top (the attached screenshot).

**THE ROOT CAUSE (measured, not guessed)** — the wordmark glyph paths live
in NEGATIVE y (baseline 0, cap top −208), and the lockup generator centered
them with `WORD_Y = 256 − CAP/2 = 152` — a SIGN FLIP. The glyphs rendered at
y −56..155: **the cap top sat 56 units ABOVE the viewBox**, clipped in every
derived asset. Pixel audit of the shipped `logo-email-560.png`: light
strokes started at **row 0 of 137** (top margin 0px vs 28px bottom) — the
exact «بریده از بالا».

**The fix**:

- `logo-final2.py` — THE SIGN LAW: `WORD_Y = 256 + CAP/2 = 360` (glyphs
  y 152..361, even ~150-unit margins), the standalone wordmark twins
  regenerated with the same centering, ALL brand SVGs re-written + the
  rasters re-rendered (favicons/PWA icons unaffected — mark-only assets;
  re-rendered identically).
- **Verified by measurement**: `logo-email-560.png` now 28px/28px even
  margins (was 0/28); lockup-1370 68/68; a REAL Chromium render of the
  exact template at the email's 220px display size shows 11px/11px
  clearance — the clip is gone (evidence/cp5/: renders + the element
  audit + desktop/mobile screenshots).
- `email-template.ts` — the header image carries BOTH `width="220"` and
  `height="54"` (Outlook's Word engine resamples without them), the
  header cell breathes 20px above/24px below, and `color-scheme: light`
  hints forced-dark clients to keep the card colors.
- **THE COPY LAW**: no fake copy button in the email (clients block
  JS/Clipboard — the guidance line «روی کد بزن و نگه‌دار تا انتخاب شود…»
  is the honest substitute). The digits stay RAW text with pure
  letter-spacing — deliberately NO separator characters (a thin-space
  between digits would ride along on copy and break the 6-digit paste —
  caught during implementation and reverted).
- The REAL copy button on the WEB verify page: `lib/clipboard.ts` (the
  Clipboard API → legacy execCommand → honest-false ladder) wired beside
  the OTP field in the security email form («کپی کد» → «کپی شد.» /
  the manual hint), with the new fa.settings copy family.

**Tests**: `tests/unit/email-template.test.ts` extended — 22 laws green
(the SIGN LAW pinned on the SVG sources so the clip can NEVER regress, the
width+height law, the no-button-in-email law, the raw-digits law, the
light-scheme hint, the real-copy ladder); `tsc` clean; ESLint clean.

**NOT claimed**: the real Gmail/Outlook inbox check — the owner's checklist
(evidence/cp5/owner-email-check.md) is the final word after the release.

---

## CP6 — 2026-12-26 — the logo on light + dark, every surface

**The owner's ask**: the logo must fit BOTH themes everywhere — the dark
mark never unprotected on dark; consistent padding; maskable PWA; favicon
legibility; the site's own theme drives the app.

**The audit (measured — evidence/cp6/contrast-audit.json)** found TWO real
defects:

1. **THE AUTH BAND IN DARK MODE** — the band rode the theme tokens: in dark
   it became a mid-blue band (#4d7399) with DARK cream-turned-navy brand
   text (the old combination measured 3.69:1 and broke the brand: a washed
   band drowned in the dark page). **THE BAND LAW**: the identity band is
   theme-independent brand ART (the seal's precedent) — the navy gradient +
   the cream + the band edge are PINNED literals; the text utilities inside
   the band are pinned cream/mist; the reversed mark is the pinned cream +
   the BRIGHT dot.
2. **THE DOT ON NAVY** — the vermilion point #c2401c on the navy
   band/tiles measured **2.60:1** (below the 3:1 graphics bar). Fixed with
   the brighter tint of the same hue (#e06a45 → 4.06:1 on the band,
   4.67:1 on the deep end): the auth band, the PWA tiles (192/512/
   maskable/notify), and the email band logo all regenerated; the mark
   component gained `--color-brand-point` (light #c2401c 4.85:1 / dark
   #e06a45 5.52:1).

**The full surface map** (header/auth/account ✓ via the new
`--color-brand-mark` token: navy 12.61:1 on light paper, mist 11.04:1 on
dark paper; favicon ✓ the ADAPTIVE SVG favicon — `prefers-color-scheme`
inside the SVG asks the BROWSER's theme, the only honest signal for the
tab strip, which page code cannot detect; the PNG fallbacks stay; PWA ✓
navy tiles with cream marks + the bright dot; maskable ✓ the glyph's
farthest point 161px vs the 205px safe circle; apple-touch ✓ cream tile;
notification icon+badge ✓ white-on-navy reads on both trays; email ✓ the
CP5 fixed band; OG ✓ static, bounded navy; splash ✓ background_color
#faf7ef + theme_color #173049; the browser-UI note honored: the app follows
ITS OWN data-theme, the favicon follows the browser's scheme).

**Verification**: the measured audit — 14 pairs ALL PASS (the report JSON
carries every ratio); a REAL Chromium harness render of the true
stylesheets screenshot in BOTH themes — the band renders identically
(cream strokes + bright dot at the same rows) in light and dark.

**Files**: `tokens.css` + `appearance.css` (the brand-mark/brand-point
tokens), `globals.css` (THE BAND LAW pins + a pre-existing stylelint
use-logical fix), `hanaso-mark.tsx` (the tokens), `auth-shell.tsx` (the
pinned band mark), `layout.tsx` + `public/icons/favicon-adaptive.svg` (NEW),
the regenerated rasters (logo-rasters.py + logo-final2.py in the sandbox
tooling).

**Tests**: `tests/unit/brand-theme.test.ts` (NEW, 10 laws) green; full
related runs green; `tsc`, ESLint, stylelint all clean.

---

## CP7 — 2026-12-26 — the comprehensive login/account security audit

**The deliverable**: the threat model (6 surfaces), the 30-vector table with
severity/scenario/impact/fix/proof, the sources WITH versions+dates, and the
honest residual list — `evidence/cp7/security-audit.md`.

**The research (live, versions+dates recorded)**: OWASP AuthN + Session
Management + Password Storage + CSRF cheat sheets (retrieved 2026-12-26);
OSV queried for next@16.4.5, zod@4.6.7, nodemailer@10.6.1, web-push@4.0.0,
drizzle-orm@0.45.4 — **all clean**; the 2026 Next.js advisory timeline
confirmed **16.4.5 = the November 2026 security release carrying every 2026
fix** (React2Shell included); the Node base is `node:24-alpine` — the
Brotli2Shell note (≥24.22.1) is a build-time property verified at apply.

**The code audit** (line-by-line: session/google/merge/recover/password/
credentials/login/middleware/preview/push/email): the architecture is
strong — scrypt (N=2^15) with fresh salts + constant-time verify, 256-bit
opaque session tokens stored only as SHA-256, real revocable rows, PKCE+
state+nonce+live-JWKS OAuth, the verified-email linking gate, sanitized
redirects, same-origin guards, the inert-SMS honesty, the namespaced
env-keyed preview.

**TWO real findings, both fixed in this commit**:

1. **THE LOGIN TIMING ORACLE (medium → fixed)** — an unknown identifier
   rejected in ~1ms while a wrong password cost ~40ms of scrypt: a remote
   attacker could enumerate valid identifiers by response time. The
   unknown-identifier path now burns the SAME scrypt against a fixed dummy
   hash before the identical generic 401.
2. **NO SECURITY HEADERS (low → fixed)** — X-Content-Type-Options,
   X-Frame-Options, Referrer-Policy, Permissions-Policy (mic stays allowed
   same-origin — the speech recording uses it) now ride every response.

**The honest residuals** (documented, not promised away): no CSP yet (the
nonce pipeline is the recorded follow-up), no HSTS at the app layer (the
proxy's job — ops note), no breached-password screening / step-up challenge
(deliberate per the owner's «فقط در شرایط مشکوک» rule; the CP2 metrics now
make abuse observable), the per-identifier lockout as a bounded DoS vector
(accepted with rationale), SMS inert. **No claim that everything is closed.**

**Tests**: `tests/unit/security-audit-laws.test.ts` (NEW, 7 laws — the
timing equalizer measured + pinned, the headers, the session/OAuth/redirect
proof pins) green; `tsc` + ESLint clean.

---

## CP8 — 2026-12-26 — Google Sign-In: complete + the exact console table

**The code was already complete** (the M1 mandate: Authorization Code +
PKCE S256 + one-time state + nonce + live-JWKS id_token verification + the
email_verified gate + the linking guards). This CP's job: extract the REAL
values from the code (no guessing), QA the whole flow in a real browser,
and hand the owner the exact table.

**The extracted truth** (evidence/cp8/google-integration.md):

- Production callback: `https://hanaso.ir/api/auth/google/callback` (server-
  fixed from the request origin — the client can never steer it); local:
  `http://localhost:3000/api/auth/google/callback`.
- Origins: `https://hanaso.ir` (+ localhost:3000 for dev).
- Env: `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`.
- Production secret location: the VPS deploy-dir `.env` (the file carrying
  `HANASO_WEB_IMAGE`, wired via `env_file: .env`) — never git.
- Scopes: `openid email profile` — the floor, nothing extra.
- Test-user + publish steps (Testing → add aboliam47@gmail.com; PUBLISH
  APP — our scopes need no Google verification).

**The QA battery** (real Chromium + curl, the local PG18 QA database with
migrations + the auth tables): A1/A2 the honest-unconfigured path (the
notice renders, no dead button); B1 the configured start → the REAL
authorization URL with every defense parameter (curl-verified param by
param; the browser confirmed the actual hop to accounts.google.com — the
"client not found" error for the fake id is the expected stop);
B2 a fabricated code + the real state + the signed cookie → the honest
`google=exchange_failed`, the row consumed; B3 the replay →
`google=invalid_state` (single-use proven).

**The one honest gap**: the real Google round-trip needs the owner's
Client ID/Secret — the ONLY ask (evidence/cp8 lists it).

**Tests**: `tests/unit/google-signin-contract.test.ts` (NEW, 6 contract
pins — the exact callbacks, the env names, the scope floor, the PKCE
shape, the start honesty + rate limit, the callback ladder) +
`auth-google.test.ts` (16) all green; `tsc` + ESLint clean.

---

## CP9 — 2026-12-26 — the full regression + security battery (ISOLATED QA)

**The environment** (never production — the owner's law): a fresh local
PG18 QA database (initdb + every committed migration + seed), the
PRODUCTION BUILD (`next build` + `next start`) wired to it, and a local
SMTP sink for the real email path.

**The gates**:

| Gate | Result |
|------|--------|
| `pnpm` full unit suite | **218 files / 2351 tests — ALL PASS** |
| PG integration suite (`TEST_DATABASE_URL` → the local PG18) | **26 files / 133 pass** (8 conditional skips) |
| The SMTP sink battery (the REAL sendEmail wire bytes) | **35/35 PASS** |
| The production build | **PASS** (twice — also proved the `HANASO_SESSION_SECRET` boot guard honestly refuses to start without it) |
| `tsc --noEmit` / ESLint | clean |

**THE BROWSER BATTERY — 14/14 PASS** (real Chromium, mobile 390px, the
production build): a fresh learner registers through the REAL route →
logs in → the security page: the wrong email format → the FIELD-level
Persian error; the code request → the code field; **the REAL email lands
in the sink with the CP5 logo + the guidance line (the full MIME decoder)**;
the wrong code → the field-level «کد واردشده صحیح نیست»; the REAL copy
button copies («کپی شد.»); **the real code LINKS the email (the method
card flips active)**; per-action loading (the password button `aria-busy`
in flight while the other buttons stay enabled, only itself restores —
proven with a held request); the identity band stays cream-on-navy in dark
mode; the notification settings render an honest state (never a fake
subscribed).

**THE API SECURITY BATTERY — 7/7 PASS** (the isolated server): cross-origin
auth POST → 403; the 6th failed login → the lockout 429; the second code
request inside the cooldown → 429; a wrong OTP → the honest 401; the push
test endpoint authenticated-only (401); the baseline security headers on
every response.

**TWO app fixes surfaced by the battery (both shipped)**:

1. **The browser's built-in email bubble pre-empted OUR Persian
   field errors** — the `type="email"` inputs made the browser block the
   submit with its own UI-language bubble before our validation ran. The
   email forms now carry `noValidate` and OUR Persian format check is the
   only gate (the security email form + the signup's optional email, with
   the new field-level error rendering).
2. The dev-mode hydration noise was ruled out as a dev-only artifact —
   the production build showed NO reload loop (a long-window measurement:
   all navigations inside second 0, then 20s of complete stability).

**Evidence**: `evidence/cp9/` (the browser battery JSON + the light/dark
band renders) + `evidence/cp9-smtp-wire.jsonl` (the raw wire) + the
scripts (`cp9-browser-battery.js`, `cp9-api-battery.js` in the sandbox
tooling).

---

## CP11 — 2026-12-26 — the animated share preview (engineered + gated)

**The owner's ask**: sharing `https://hanaso.ir` in Telegram etc. must show
a professional ANIMATED preview of HANASO's identity — not just meta tags
that claim it, and a quality static fallback for every consumer that never
renders animation.

**THE ANIMATION — «the Ascending H is born center-stage, then takes its
place»** (`evidence/cp11/brand-loop.html`, the deterministic timeline —
`window.__render(t)`, frame-exact, no wall-clock CSS): the grid breathes
in and drifts home → the mark builds CENTER STAGE at 2.2× (stem1 rises →
stem2 rises → the bar extends right-to-left — the RTL stroke → the growth
dot pops with a pulse ring) → the mark FLIES HOME into its lockup
(easeInOutCubic) → هاناسو/HANASO settle beside it → the headline reveals
with an RTL wipe → the tagline → hanaso.ir. **The END STATE is EXACTLY
the shipped static OG composition** (og-image.js, the live r51 card) — the
animated preview settles onto the og:image card; pixel-proven (mean
per-pixel diff 6.59/255 vs the shipped og-1200x630.png, the only changed
block being the dot's CP6 band-law bright tint #e06a45, 4.67% of pixels).

**The three carriers** (captured at a real Chromium, 30fps master,
`evidence/cp11/capture-loop.js`):

1. `og-animated.mp4` — h264 Main/yuv420p, 1200×630, 5.0s, NO audio,
   faststart, **76 KB** (the og:video carrier — Telegram/Discord render it
   as a looping silent preview; budget ≤1.5MB, ours is 20× under).
2. `og-animated.gif` — 480×252, 60 frames, infinite loop, 267 KB (the
   dedicated GIF the owner asked for; X renders twitter:image GIFs as
   animated cards).
3. `og-animated-frame.png` — the composed 1200×630 end state (the NEW
   og:image url — the rename itself busts the messengers' stale cached
   previews; the old og-1200x630.png stays on disk as the fallback asset).

**The metadata contract** (`layout.tsx`): `openGraph.images` → the new
frame; `openGraph.videos` → the mp4 with `secureUrl`/`type: video/mp4`/
1200×630 (verified against Next 16.4.5's own emitter — all five
`og:video*` tags); `twitter.images` → the GIF. Every consumer without
og:video support falls back to og:image — the same composed card.

**Verification**: `evidence/cp11/asset-verify.json` — **15/15 PASS**
(codec/pix_fmt/dimensions/no-audio/budget/loop/animated/fidelity/dot-laws);
VLM visual gates: the storyboard story «birth → completion → placement →
message» confirmed clear, no clipping/overlap/artifacts; the composed card
**8/10** with product context (the prior sessions' visual bar). The
owner's messenger checklist: `evidence/cp11/share-manual-test.md` — the
real Telegram/WhatsApp/Discord/X verification is the final word, never
claimed from the sandbox.

**Tests**: `tests/unit/share-preview.test.ts` (NEW, 5 binary-level asset
laws — PNG IHDR dims, GIF LSD dims + the animated multi-frame decode, MP4
ftyp + the 1.5MB Telegram budget, the meta-url↔file map) + the CP25 OG
pins updated to the new contract in `rich-notifications.test.ts`. Full
suite **219 files / 2356 tests — ALL PASS** · `tsc --noEmit` clean ·
ESLint clean · prettier clean.

---

## CP10 — 2026-12-26 — the final release — `1.1.0-hanaso52-r02` LIVE on production

**The gates, in order, all real**:

1. **The wave's last local gates** at `6c8236e6`: unit **219 files / 2356
   ALL PASS** · `tsc` 0 · ESLint clean · **prettier: the 15-file sweep**
   (the CP1–CP9 heads shipped tsc+eslint+vitest clean; the formatter was
   the missing gate — found before CI could catch it) · production `build`
   PASS.
2. **PR #324** (squash) → **main `13b8cae9`** — branch CI run 51956984677
   **GREEN on the first run** · main CI run 51957822323 **GREEN**.
3. **The r52-r01 dispatch failed HONESTLY before any apply**: the release
   workflow's tag check queried api.github.com ANONYMOUSLY and the shared
   runner-IP quota answered HTTP 403 → the check's own could-not-check
   branch failed the run (a FALSE refusal — the tag was free). **PR #325**
   (CI run 51959633312 green → squash → main `ed38b390`) made the check
   ride `GITHUB_TOKEN` like the publish step already does. The
   2026-12-26 dispatch died on that same class of quota once before (the
   r52 timeline is the record).
4. **r01's apply ALSO failed-closed BEFORE the swap** — my own dispatch
   error: `apply_sql: 'none'` (the string) instead of the empty list; the
   applier correctly refused `ops/sql/none not found` — zero impact
   (production kept running r51; the migrate+seeds that DID run were
   idempotent no-ops — this wave has no new migrations). Re-dispatched
   correctly as **r02**.
5. **`v1.1.0-hanaso52-r02`** (run 51962618678 success): image
   `ghcr.io/abolfazlprog/hanaso:13b8cae9…` digest
   `sha256:e7af76fa90ff…df580`, manifest published, GHCR smoke OK.
6. **THE APPLY — 2026-12-26 14:47–14:52Z** through the owner terminal
   (ops.hanaso.ir, the CURRENT ttyd protocol; the r51 record's protocol
   decode held — one worktree hiccup resolved: the stale `/tmp/hanaso-apply`
   entry needed `worktree remove --force` + `prune` before the re-add):
   applier integrity (pipeline `ed38b390` / target `13b8cae9`) → manifest
   verify (digest match) → source pinned → **backup (.env + database)** →
   digest-verified pull → migrate (idempotent) → **staged swap web+worker
   (postgres + pgbouncer NEVER stopped)** → **tier-1 OK** (r52 on :3100) →
   **tier-2a OK** (local SNI) → **tier-2b OK** (`https://hanaso.ir` serves
   `13b8cae9`) → `REPORT: APPLIED 1.1.0-hanaso52-r02 @ 13b8cae9b029`; the
   r51 image kept for rollback.
7. **production-verify run 51963695583 — PUBLIC OK after 10s**:
   `https://hanaso.ir/api/health` → `{"ok":true,"version":
   "1.1.0-hanaso52-r02","commit":"13b8cae9b029…"}` (also verified directly
   from outside the VPS).
8. **THE REAL-BROWSER PRODUCTION QA — 31/31 PASS**
   (`evidence/prod-r52-qa/`, fresh `qa_v52_*` learners, desktop + mobile
   390px fa-IR, DOM/API/byte facts + VLM): health r52 · the CP7 security
   headers on every response · **CP11: the full animated-preview contract
   live** (og:image → og-animated-frame.png, og:video + og:video:secure_url
   + og:video:type video/mp4 + 1200×630, twitter:image → the GIF) · **the
   three carriers served with real bytes** (mp4 200 video/mp4 within the
   1.5MB budget, the frame really 1200×630, the GIF really 480×252) · the
   login form + the honest Google door · register 201 through the REAL
   in-page route + login + the authenticated session · the security page's
   email + password forms · **CP3's honest wrong-OTP 401 with the Persian
   sentence** (zero sends — a code that was never issued to the probe
   address) · the settings page · no uncaught page errors · mobile: no
   horizontal overflow + **CP6's band-indigo identity band in dark** —
   VLM 9/10 («the navy band with cream in both themes; the orange dot
   visible; RTL typography healthy»).
   The battery's own three iterations are part of the record — each FAIL
   it surfaced was the HARNESS's wrong pattern (a raw out-of-page POST
   rightly refused 403 auth/csrf by CP2/CP7's same-origin law; a wrong
   field name; a wrong route; a fixed sleep where the streaming login
   island needed a selector wait), each verified against the real code
   before fixing. No app defect was found on r52.

**The owner's four manual checklists remain the final word**: CP1 the
mobile push checklist (`evidence/cp1/mobile-manual-test.md`) · CP5 the
real Gmail inbox check (`evidence/cp5/owner-email-check.md`) · CP8 the
Google console table + the Client ID/Secret ask
(`evidence/cp8/google-integration.md`) · CP11 the messenger verification
(`evidence/cp11/share-manual-test.md`).

**Red lines held through the whole release**: SMTP/Postfix/OpenDKIM/
DKIM/TLS/Certbot untouched · no third-party email service · no user/
FSRS/outbox data touched (the QA battery's only mutation: its own fresh
qa_v52_* accounts) · production DB never manipulated (the applier's
backup + pre/post counts are the record) · Messenger + both Minecraft
worlds untouched · the release went only through GitHub → CI → GHCR →
the verified manifest → the owner-terminal apply.
