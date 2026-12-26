# CURRENT_STATE — prod-remaining-fixes (Wave CP21–CP27)

**Branch**: `fix/prod-remaining-fixes` (squash-merged to `main` as **PR #321 → `eb13ee2c`**)
**Release**: **`v1.1.0-hanaso51-r01`** — **LIVE on production** (applied
2026-12-26, see THE RELEASE below)

## THE WAVE — what shipped (all in `eb13ee2c`)

- **CP21** `4567d185` — the wave checkpoint: prod baseline recorded
  (v1.1.0-hanaso50-r02 @ e7e86fc6 live), main ff'd to d5291c74, the named
  commits preserved, the branch opened, state files written.
- **CP22** `ec15cd4f` — the ONE compact offline box on /review (both
  capabilities + the mode + the storage inside ONE container;
  offline-setup.tsx + offline-manager.tsx merged away) + the Home offline
  lifeline: REMOVED from the DOM while genuinely online (the health-probe
  truth — offline/unreachable only; unknown/reconnecting render nothing; a
  server outage is never dressed up as «no internet»).
- **CP23** `bba365b8` — the ≥5-lesson offline budget: the pack API's
  frontier = the next `count` core stations in walk order INCLUDING locked
  ones (count 1..10, default 5); the lesson-auto engine (one engine, four
  triggers) with the REAL completion triggers (station-runner's fresh
  success + the walk-queue's server-confirmed complete); the completion
  family bypasses the session flag (60s throttle); no duplicate downloads
  (fresh+recent dedupe, per-asset cache checks); quota priority (the path
  order IS the priority — a refusal stops the pass); the seal SFX pair in
  every pack.
- **CP24** `67fa87c9` — per-action independent security loading (a Set of
  action keys + the REF guard that survives rapid double-clicks before any
  re-render) + the honest network vocabulary (fa.auth.networkError) on
  every action catch — the login/recover/signup forms too.
- **CP26** `ae81eef9` (executed before CP25 — the notification icons + the
  OG image derive from the final brand) — the full logo redesign: THE
  ASCENDING H. Three genuinely different concepts (A مسیر / B دو کلام /
  C هٔ رشد) rendered at 512/128/48/32/16 and design-reviewed; C won; two
  refinement passes (even dot margins, the wordmark's optical weight, a
  pixel-aligned 16px glyph); every surface regenerated (favicons,
  apple-touch, PWA any+maskable, badge, email, mono variants, the auth
  band's reversed mark).
- **CP25** `d612475d` — the rich notification system: feature detection for
  icon/badge/image/actions/tag/renotify/requireInteraction/timestamp/
  data/vibrate with honest fallbacks; the 4-icon category family + the
  per-category replacement tag; the ACTION quick-door («شروع مرور»)
  routing by key (postMessage to the focused app — the TAB LAW stands);
  the test payload = the final production design; OG + Twitter Card with
  the 1200×630 image; the owner's 12-item mobile checklist
  (evidence/cp25/mobile-manual-test.md).
- **CP27** `42e0322a` + `2c42338a` + `8ada1ee8` — the real-browser QA over
  the production build (local QA server + the PG18 QA database):
  **26/26** — desktop + mobile. Evidence: evidence/cp27/ (the JSON
  verdict + six VLM-verified visual captures). The full suite 2269 green,
  tsc + eslint + prettier clean.

## THE RELEASE — `1.1.0-hanaso51-r01` — **APPLIED · PUBLIC OK · PROD QA 38/38**

- PR #321 (squash) → **`eb13ee2cc67bc2fcc95cc660b39c1a48add747a8`**.
- Branch CI run 51862989422 **GREEN** · main CI run 51863789680 **GREEN**.
- Production Deploy run **51864855284 success**: image
  `ghcr.io/abolfazlprog/hanaso:eb13ee2c…` (digest
  `sha256:35a639201553db43be984ac0ec7298cdb4d4606012b421181219a88b41c7eceb`),
  GHCR-pull smoke OK, the verified release manifest published:
  https://github.com/AbolfazlProg/hanaso/releases/tag/v1.1.0-hanaso51-r01
  (apply_sql: **none** — this wave has no ops/sql; drizzle migrations +
  seeds are idempotent and unchanged).
- **THE APPLY — EXECUTED 2026-12-26 09:16Z** (the owner restarted ttyd; the
  terminal then answered). The ttyd restart brought a NEWER ttyd protocol —
  the old probe (raw ws, `'1'`-prefixed input, no init frame) silently
  receives ZERO frames against it; the CURRENT protocol (verified from the
  live UI bundle) needs `GET /token`, the `tty` subprotocol, the init JSON
  `{AuthToken,columns,rows}` as the first frame, and `'0'`-prefixed stdin.
  `ttyd-probe.yml` was fixed to speak it (the "zero frames" of the past is
  never again misread as "ttyd down"). Through the working terminal:
  `fetch` + worktree `/tmp/hanaso-apply @ eb13ee2c` (the r02 leftover
  worktree removed first) + the official
  `HANASO_TARGET_SHA=eb13ee2c… HANASO_TARGET_VERSION=1.1.0-hanaso51-r01
  bash /tmp/hanaso-apply/infra/deploy/apply-release.sh` (log
  `/root/apply-r51.log`, detached PID 2072667). All stages green: applier
  integrity → manifest verify (digest match) → source pinned → .env +
  database backup → digest-verified pull → migrate (idempotent) → staged
  swap web+worker → **tier-1 OK** (r51 on :3100) → **tier-2a OK** (local
  SNI) → **tier-2b OK** (`https://hanaso.ir` serves `eb13ee2cc67b`);
  `REPORT: APPLIED 1.1.0-hanaso51-r01 @ eb13ee2cc67b`; the r02 image kept
  for rollback; disk 2.2G free after.
- **production-verify run 51927170520 — PUBLIC OK after 10s**:
  `https://hanaso.ir/api/health` →
  `{"ok":true,"version":"1.1.0-hanaso51-r01","commit":"eb13ee2cc67bc2fcc95cc660b39c1a48add747a8","env":"production"}`.
- **The real-browser production QA (`evidence/prod-r51-qa/`) — 38/38 PASS**
  (fresh `qa_v51_*` learners through the real register route; mobile
  390px fa-IR + desktop; DOM facts + VLM-verified captures): health r51 ·
  the new Ascending-H logo in the header + every brand asset 200 (OG
  1200×630, favicon-16, icon-192, maskable-512, notify-192, badge-72,
  apple-180) · OG + Twitter card meta exact · **CP22: Home has ZERO
  offline boxes in the DOM while genuinely online (desktop + mobile)** ·
  **CP22: /review exactly ONE compact offline box** with the review
  capability, the lessons capability and the خودکار/دستی/غیرفعال mode
  control all INSIDE it · **CP23: the manual door lists the 5-lesson
  frontier** (VLM: 5 rows, fresh/download states) · **CP24: per-action
  security loading** (the password button `aria-busy` in flight, the other
  buttons enabled, only the password button restores, honest wrong-password
  error) · CP24: the login form's honest wrong-credentials error · CP25:
  the notification settings surface · no uncaught page errors anywhere ·
  mobile: ONE box, no horizontal overflow.

## The owner's remaining manual checks

1. **The mobile/PWA notification checklist** (CP25):
   evidence/cp25/mobile-manual-test.md — 12 items (permission, SW,
   subscription, foreground, background, vibration, tap routing, action
   routing, tag replacement, badge, installed-PWA receive + open).
2. A fresh look at the new brand on production (header, favicon, login
   band, share preview) — the QA verified them live; the owner's eye is the
   final word.

## Red lines honored

SMTP (Postfix/OpenDKIM/DKIM/TLS/Certbot/DNS/PTR/credentials) untouched ·
no third-party email service · no user/FSRS/outbox data deleted ·
production DB never manipulated for QA · Messenger + both Minecraft/Horizon
worlds untouched · heavy work only in sandbox/GitHub Actions · the release
went only through GitHub → CI → GHCR → the release manifest.
