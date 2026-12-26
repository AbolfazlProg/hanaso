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
