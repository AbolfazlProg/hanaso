# CURRENT_STATE — prod-remaining-fixes (Wave CP21–CP27)

**Branch**: `fix/prod-remaining-fixes` (created from `main` @ `d5291c74`)
**Wave started**: 2026-12-26
**Mission**: Close the remaining gaps after production v1.1.0-hanaso50-r02 —
offline design fix (Review single compact box + Home DOM removal), 5-lesson
download capacity, independent Security loading, real browser/PWA notifications
+ OG preview, logo redesign, final QA + release.

## Production baseline (recorded at CP21 start)

- Live URL: https://hanaso.ir — HTTP 200, `/api/health` ok
- Version: `1.1.0-hanaso50-r02`
- Commit: `e7e86fc6f037531fc298adcf57c7a7e402df1201` (SMTP bridge fix, PR #320)
- Release record commit on main: `d5291c74`
- SMTP fix confirmed working by owner (real Gmail delivery OK)

## Git state at CP21 start

- `main` fast-forwarded to `origin/main` @ `d5291c74` (was 8 commits behind;
  ff-only merge, zero destructive commands, zero local changes lost)
- Previous commits preserved: `e7e86fc6`, `d5291c74` (fetched from origin)
- Working tree CLEAN (the 2376 "modified" files were file-mode noise only —
  `core.fileMode false` restored; zero content diffs)
- Tags present through `v1.1.0-hanaso50-r02`
- No `git reset --hard`, no `git clean`, no rebase — red lines respected

## Wave scope (from owner's message, binding)

- **CP21** — This checkpoint. DONE at branch creation; state recorded here.
- **CP22** — Offline design: `/review` merges «مرور آفلاین» + «مدیریت آفلاین»
  into ONE small compact shared container (both capabilities + Auto/Manual/Off
  + download status inside it; NOT two cards or two separate sections). Home:
  the ENTIRE offline box removed from DOM when genuinely online (not hidden,
  no empty card); offline UI appears only on real connectivity loss; nothing
  may fake an offline state on click.
- **CP23** — ≥5 future lessons offline-ready: Manual multi-select ≥5, Auto
  trigger on REAL lesson completion (not page entry), true learning-path
  order, no duplicate downloads, API `count=1..2` limit fixed, full lesson
  package (Writing, exercises, audio, images, fonts, evaluation data,
  required JS), quota-aware cache management, critical data + unsynced outbox
  never sacrificed.
- **CP24** — Security page: per-action independent loading (shared `busy`
  variable bug), no cross-locking, no duplicate submits, concurrent actions
  allowed, state restored only on the acting button. Auth-related form
  errors audited too (wrong email, expired OTP, wrong code, duplicate email,
  network error → clear messages).
- **CP25** — Real browser + PWA push/notification completion: icon, badge,
  image, actions, tag, renotify, requireInteraction, timestamp, data,
  vibrate — all with feature detection + fallback; final logo + per-category
  icons; real mobile test infrastructure (permission, SW, subscription, VAPID,
  foreground, background, installed PWA, click routing) + short manual test
  guide for the owner; OG title/description/image 1200×630 + Twitter Card
  validated.
- **CP26** — Logo redesign from scratch: 3 genuinely different concepts →
  pick best → Header/Favicon/PWA/Apple Touch/Email/OG. Minimal, geometric,
  modern, deep navy + warm cream + vermilion; no Torii/Fuji/sun/sakura/random
  kanji clichés. SVG + high-quality PNG; mobile + header size check.
- **CP27** — Final tests (unit + integration per CP, browser QA mobile +
  desktop, all CP-specific checks) then: independent commits → docs → PR →
  CI → Build → GHCR → Apply Release → Health Check + Browser QA on
  https://hanaso.ir. **Release pre-authorized by owner.**

## Hard constraints (unchanged)

- Keep HANASO's own SMTP (Postfix, OpenDKIM, DKIM private key, TLS, Certbot,
  DNS, PTR, credentials untouched); no third-party email service.
- Never delete user data, learning progress, FSRS, or sync outbox.
- Never manipulate production DB for QA.
- Messenger + both Minecraft/Horizon worlds untouched.
- Heavy work only in Sandbox or GitHub Actions.
- Release only via GitHub → CI → GHCR → Apply Release.

## Status log (updated per CP)

- **CP21** — DONE (this file + CHECKPOINT_LOG.md, initial commit pushed).
