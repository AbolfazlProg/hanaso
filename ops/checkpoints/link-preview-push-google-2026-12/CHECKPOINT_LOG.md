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
