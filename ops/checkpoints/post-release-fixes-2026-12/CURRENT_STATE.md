# POST-RELEASE UX/SECURITY FIXES — CURRENT STATE (2026-12-25)

> Single source of truth for the owner mission «مأموریت اصلاحات پس از انتشار
> Production» (CP0 + CP10..CP20). If a session is interrupted, read THIS file
> first, then CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short) — checkpoint order

- **CP0** THIS FILE + the start-state record + the mission branch + the first
  commit/push. Baseline facts pinned below. NOTHING from the old missions is
  re-run.
- **CP10** A real, custom HANASO logo + visual identity (symbol + wordmark),
  shipped as SVG/PNG/favicon/PWA/header/email assets, used consistently.
- **CP11** Review UI on mobile: shorter answer buttons, the card gets the
  freed vertical space, honest touch targets, radius unified with the main
  design system (including the loading skeleton — Loading and Loaded must not
  differ geometrically).
- **CP12** Account/Settings/Security skeletons that MIRROR the real page
  (same cards, same count, same geometry; no floating unrelated cards; no
  layout jump; responsive).
- **CP13** A professional, unified notification system (brand icon, RTL,
  dark/light, entry/exit animation, per-category visual distinction,
  product-wired events: review reminder, streak risk/record, daily goal,
  lesson/station events, sync/offline errors, security + recovery events;
  dedupe; per-category opt-out; local-time reminders; permission only on
  user action; in-app notifications keep working without push permission).
- **CP14** Professional HANASO emails (new logo, Persian RTL, readable
  typography, prominent copyable OTP with validity window, short security
  note, responsive, Gmail/Outlook-compatible, plain-text alternative) — sent
  via the SAME self-hosted SMTP. A real Gmail send + inbox check is the
  acceptance gate.
- **CP15** Daily-goal root fix: honest math on UNIQUE main review items that
  EXIT the same-day loop (Again-then-Good = one; Hard alone ≠ exit; Skip/
  Refresh never count; FSRS untouched; no fake cards). Zero-cards / fewer-
  than-goal (message «مرورهای در دسترس امروز تکمیل شده‌اند», honest goal
  status, same-day new-dues supported) / equal / more — all tested incl.
  timezone day-rollover.
- **CP16** Lesson conversation explanation: short summary first + explicit
  «نمایش بیشتر» toggle (expand/collapse), RTL right-aligned Persian,
  readable font/line-height, proper padding — for every lesson using the
  component.
- **CP17** Chapter-2 exercise flow unified with chapter-1's WORKING flow:
  select → confirm button → check → feedback → auto-advance (reuse the same
  component/logic, not a new system). Wrong-answer/retry matches ch1.
- **CP18** Account & Security: (a) method cards act or honestly show status
  (clickable → navigate/scroll to the form; informational → no button look);
  (b) FULL recovery-email path (front→back→DB; validate → OTP to that email
  → confirm → persist; refresh-safe; change/remove; duplicate-ownership
  handling; rate limit; login email and recovery email keep separate roles);
  (c) «خروج از تمام دستگاه‌های دیگر» — revoke all OTHER sessions server-side
  (current device survives), confirm-first, tokens unusable after refresh —
  proven with two browsers.
- **CP19** Regression + Browser QA (unit, integration, typecheck, eslint,
  browser E2E, mobile+desktop, RTL, dark/light, loading/loaded, real email,
  real notifications, all daily-goal scenarios, ch2 flow, recovery email,
  other-device logout, regression for Review/FSRS/Offline/Sync/Login). Old
  CP0–CP9 tests are NOT redeveloped — only run for regression.
- **CP20** Release: all CPs committed+pushed → PR → full CI → final build →
  GHCR → Apply Release → https://hanaso.ir health + browser QA. Messenger /
  Minecraft / Horizon untouched.

## START STATE (pinned 2026-12-25, CP0)

- **Production reference**: https://hanaso.ir runs **`1.1.0-hanaso49-r02` @
  `08d151de25c3fc8f9f6a082f33c4de74d10c4d8a`** — the unified release (old
  mission CP0–CP9 + AUTH mission: Email OTP + Google) via PR #318
  (squash-merge), CI green (run 51629998737), applied by run 51635475610
  (apply_sql: none; migrate drizzle 0026 + seeds idempotent), tier-1/2a/2b
  OK, production-verify run 51638091384 PUBLIC OK, real-browser QA done
  (health `ok:true · 1.1.0-hanaso49-r02 @ 08d151de25c3`, SW `hanaso-pwa-v13`
  activated). See `ops/checkpoints/ux-offline-perf-review-2026-12/CURRENT_STATE.md`
  (§RELEASED) for the full release record.
- **Git at CP0**: `origin/main` HEAD = `2d3b77f7` (release-record docs commit
  on top of the release). Local `main` fast-forwarded to it — the working
  tree is CLEAN (no unstaged/staged changes, no stashes; `core.fileMode
  false` pinned). Previous local mission branches left untouched.
- **Mission branch**: `fix/post-release-ux-2026-12` created from `origin/main`
  (`2d3b77f7`). This branch is the base for CP10..CP20.
- **CP0–CP9 + AUTH presence confirmed in this tree**: `apps/web/src/modules/
  offline/*` (idb/sync/lesson-download/local-fsrs/prepare/walk-queue…),
  `apps/web/src/modules/auth/*` (email-otp, google, merge, session, rate-limit,
  recover…), `apps/web/public/sw.js` = `hanaso-pwa-v13`, offline pack APIs
  (`/api/review/offline-pack`, `/api/curriculum/lesson-pack`,
  `/api/curriculum/station`), PWA manifest. No regression observed at CP0 —
  this mission only fixes the NEW issues listed below.
- **New issues this mission fixes** (from the owner's real production use):
  logo is not a real custom mark (CP10); review answer buttons too tall on
  mobile + review radius inconsistent with the site's sharper geometry
  (CP11); account/settings/security skeletons don't match the loaded pages
  (CP12); notifications lack brand identity and product wiring (CP13);
  emails are plain system templates (CP14); daily goal shows failure /
  "must review" when zero or fewer-than-goal cards exist (CP15); lesson
  conversation explanations too long/dense/small-font (CP16); chapter-2
  exercise doesn't follow the working chapter-1 select→confirm flow (CP17);
  security method cards click-dead + recovery email incomplete + no
  "logout other devices" (CP18).

## Standing laws (carried over — still binding)

- Release pipeline: GitHub → Actions CI → GHCR → Apply Release. NO direct
  SSH/VPS edits. Heavy work in Actions/sandbox only.
- Email infra is PROTECTED: Postfix, OpenDKIM + key
  `/etc/opendkim/keys/hanaso.ir/hanaso.private`, TLS/Certbot, SPF/DKIM/
  DMARC, PTR, SMTP credentials, `mail.hanaso.ir` @ `45.135.242.140` — none
  removed/reset/uninstalled/replaced. No third-party email service.
- No user data, progress, review history, or FSRS state is ever deleted or
  reset. QA and production stay isolated.
- Messenger / Minecraft / Horizon untouched.
- Per-CP independent commit + push + this file updated. No uncommitted
  work left behind. Real regressions in old areas get minimal fixes only.

## Progress

- [x] CP0 — start state pinned, branch created, committed + pushed (see
      CHECKPOINT_LOG.md for SHA).
- [x] CP10 — logo + visual identity — **DONE 2026-12-25** (see log entry).
- [x] CP11 — review mobile UI + radius unification — **DONE 2026-12-25** (see log entry).
- [x] CP12 — account/settings/security skeletons — **DONE 2026-12-25** (see log entry).
- [x] CP13 — notification system — **DONE 2026-12-25** (see log entry + evidence/cp13).
- [x] CP14 — email design + real Gmail send — **DONE 2026-12-25** (the template +
      wire battery complete; the REAL production Gmail send is the release
      gate's first check — the sandbox cannot reach SMTP, see the log entry).
- [x] CP15 — daily-goal root fix — **DONE 2026-12-25** (the completion
      framing pinned to the owner's exact order; the full scenario matrix
      unit-tested; the zero-card state browser-verified — evidence/cp15).
- [x] CP16 — conversation explanation — **DONE 2026-12-25** (the ONE shared
      SceneIntro card, both render paths, the pure fold law; 6 unit +
      35/35 browser checks + VLM ACCEPT — evidence/cp16).
- [x] CP17 — ch2 exercise flow = ch1 — **DONE 2026-12-25** (the shared
      ask-flow law: select never submits → «بررسی» → honest verdicts →
      auto-advance; the honest-wrong root fix; 5 new unit + 33/33 browser
      + VLM ACCEPT — evidence/cp17).
- [x] CP18 — account & security — **DONE 2026-12-25** (the acting method
      cards, the full recovery-email chain against a real SMTP sink
      incl. the change-path 500 fix, and «خروج از تمام دستگاه‌های دیگر»
      with the current device surviving — two real browsers; 21/21 browser
      checks + VLM ACCEPT — evidence/cp18).
- [x] CP19 — regression + browser QA — **DONE 2026-12-25** (static gates
      green: tsc 0 · eslint · unit 2222/2222 · PG18 integration 133+8; the
      real-browser battery **19/19 tests, 80/80 checks** — the Kana path
      closed through the REAL product flow: stn-kana-01 + stn-kana-02
      walked in the real UI, 5 kana cards enrolled LIVE at completion, the
      backfill run ×2 + the hub pass prove ZERO duplicate cards, Again →
      Learning (state 1, due +1min, in the day's loop) → Good → graduation
      (state 2), the honest waiting state, the goal counting law «۵ از ۵»;
      evidence/cp19).
- [x] CP20 — production release — **DONE 2026-12-25** (two waves — see the
      log entry + `## THE RELEASE` below): **r01 `1.1.0-hanaso50-r01` @
      `d15b8b7a`** (PR #319 — CP10–CP19 unified) applied cleanly; the
      post-apply production QA then found the REAL SMTP production bug
      (nodemailer ≥10 bypasses /etc/hosts — ECONNREFUSED on the OTP send)
      and was interrupted honestly; **r02 `1.1.0-hanaso50-r02` @ `e7e86fc6`**
      (PR #320 — the SMTP bridge fix) applied cleanly with the deployment
      registration `SMTP_CONNECT_HOST=172.18.0.1`; the REAL Gmail OTP
      send delivered (`250 2.0.0 OK` from gsmtp, status=sent, queue empty);
      production-verify PUBLIC OK; the real-browser production QA
      **13/13 tests, 42/42 checks PASS** — evidence/cp20).

## THE RELEASE (CP20 — LIVE on production, 2026-12-25)

- **r01** `1.1.0-hanaso50-r01 @ d15b8b7a` — PR #319 (the mission CP10–CP19
  unified release; main CI run 51796712607 green), deploy run 51796736405,
  applied 2026-12-25 (before the 16:20 UTC production-verify run
  51813546091 PUBLIC OK). The real-browser production QA started (p01–p10
  walked) and at p09 surfaced the REAL SMTP production bug below — the
  QA record honestly incomplete, superseded by r02.
- **THE SMTP PRODUCTION BUG (root-caused live, from inside `hanaso-web`)**:
  nodemailer **≥ 10 resolves the SMTP hostname with `dns.resolve4/6` FIRST
  — public DNS — and only falls back to `dns.lookup` (/etc/hosts, Docker
  `extra_hosts`) when DNS itself fails** (verified in the installed
  10.6.1 source). The production bridge route
  (`extra_hosts mail.hanaso.ir:172.18.0.1` → the host's self-hosted
  Postfix, which never listens on the public interface) therefore never
  applies to the app's send path: `dns.resolve4` → `45.135.242.140` →
  **ECONNREFUSED** (probed live), while `172.18.0.1:587/465` answers
  `220 mail.hanaso.ir ESMTP HANASO` and implicit-TLS/STARTTLS on the
  bridge **verifies strict** (`servername=mail.hanaso.ir`, CN
  `mail.hanaso.ir`, TLSv1.3, authorized:true).
- **The fix — PR #320 (squash `e7e86fc6`)**: `smtpTransportOptions()` — a
  pure unit-pinned law. `SMTP_CONNECT_HOST` (deployment-only) pins the TCP
  target (an IP short-circuits nodemailer's DNS entirely); `tls.servername`
  stays `SMTP_HOST` on BOTH TLS legs (implicit 465 — production's port —
  and STARTTLS 587); **TLS validation is NEVER weakened** (no
  `rejectUnauthorized` — the pinned shape carries ONLY the servername,
  unit-asserted); unset → the previous behavior exactly. UNIT +6 ·
  INTEGRATION +3 (a REAL local SMTP+STARTTLS sink with a per-run CA chain;
  the REAL `sendEmail()` → nodemailer path in a child process —
  deliver/validate/never-bypass) · gates: tsc 0 · eslint clean · unit
  **2231/2231** (207 files) · PG18 integration **133+8** · CI run
  51824101031 green on the first run (the PR branch; main CI 51825007740
  green).
- **r02** `1.1.0-hanaso50-r02 @ e7e86fc6` — deploy run 51825036457 (image
  digest `sha256:a3206c32…`, apply_sql: none), applied through the owner
  terminal: `.env` + database backup → digest-gated pull → migrate → staged
  swap web+worker → **tier-1 OK · tier-2a OK · tier-2b OK** (rollback image
  r01 retained). The ONLY new environment variable
  **`SMTP_CONNECT_HOST=172.18.0.1`** registered in the VPS deploy `.env`
  (`/opt/hanaso-src/infra/deploy/learn-kotodama/.env`); the compose
  `env_file` passes it to BOTH containers — verified live
  (`docker exec hanaso-web|hanaso-worker printenv`). Postfix, OpenDKIM,
  the DKIM key, DNS/PTR/TLS/Certbot and the SMTP credentials untouched.
- **THE REAL PRODUCTION EMAIL (the CP14 release-gate leg, owner-authorized)**:
  the app's real route `POST /api/auth/email/request` → **202 ok:true**
  (`sentTo: aboliam47@gmail.com`) → the Postfix wire:
  `to=<aboliam47@gmail.com>, relay=gmail-smtp-in.l.google.com[74.125.131.27],
  delay=2.4, dsn=2.0.0, status=sent (250 2.0.0 OK … - gsmtp)` — **Gmail
  ACCEPTED the mail** (Google's own 250 OK; queue empty). Outlook: the
  CP14 template is Gmail/Outlook-compatible (multipart/alternative, both
  parts, table-based — wire-proven 35/35); a REAL Outlook delivery check
  needs an owner-controlled Outlook address (left to the owner).
- **production-verify run 51826910347 → PUBLIC OK.**
- **The real-browser production QA (r02)**: **13/13 tests, 42/42 checks
  PASS** — health/version · the CP10 brand + favicon · a fresh QA learner
  through the real register/session · the CP15 zero-card completion
  framing («تکمیل», honest ۰ از ۷) · the goal editor + the unified save
  toast · the CP16 fold («نمایش بیشتر/کمتر») · the CP17 ask flow
  (select ≠ submit, «بررسی پاسخ», preview deep-link) · the CP18 acting
  security cards + «خروج از تمام دستگاه‌های دیگر» · **the CP14 REAL OTP
  send (202 + the Gmail delivery above)** · the CP11 mobile geometry (no
  horizontal overflow at 390px) · the CP12/CP13 settings shell + the 8
  per-category toggles with persistence · dark mode · the honest logout.
  Evidence: `evidence/cp20/` (cp20-prod-qa.json + 10 screenshots + the
  battery + the SMTP probes). Harness honesty (QA-world fixes, ZERO
  product-code changes): the OTP success status is 202; the orientation
  station has NO ask exercise (its blocks are scene/dialogue/scene/
  wrap-up) — the ask law is verified via the preview deep-link; the
  settings notifications card sits behind its category door (open it);
  the goal-SAVE feedback is the unified toast (the in-app track fires on
  goal-REACHED/streak/reminder — the no-misleading law); the status shape
  is `data.user`; a fresh account renders the SET-GOAL door.

## The brand (CP10 result — the reference for every later CP)

- **The mark**: a vermilion (`#C2401C` shu) hanko-style seal (sharp geometry,
  rx ≈ 4%) carrying 話 (hanasu — "to speak") in paper (`#FAF7EF`) negative
  space, with a speech-bubble tail — the stamp and the spoken word fused in
  ONE solid silhouette (the tail subpath is winding-matched to the seal:
  nonzero fill-rule keeps the union solid — an opposite winding punches a
  hole where they overlap; that bug was caught and fixed at the source).
- **Bilingual lockup**: the mark + هاناسو (Vazirmatn Black, indigo #173049)
  + はなそう (Zen Kaku Gothic New Black, vermilion) centered under the
  wordmark. Reversed variant for indigo bands. Mono-ink variant for print.
- **Assets**: `apps/web/public/brand/` (SVG masters + hi-res PNGs + the
  560px email header) · `apps/web/public/icons/*` REPLACED in place
  (favicon-16/32, apple-180, icon-192/512, maskable-512 — same filenames,
  zero reference churn) · `apps/web/src/components/brand/hanaso-mark.tsx`
  (the self-contained inline SVG React component — tokens-aware colors).
- **Integrated**: site header (`site-nav.tsx`: mark + هاناسو + the honest
  connection pip), auth shell brand (`auth-shell.tsx` AuthBrand). Emails
  adopt the 560px header in CP14.
- **Glyph sources**: the kanji/wordmark/accent outlines are EXTRACTED from
  the product's own brand fonts (Noto Serif JP 900 / Vazirmatn 900 /
  Zen Kaku Gothic New Black) via HarfBuzz + fontTools — the logo is
  pixel-identical everywhere and needs no fonts to render.

## The CP13 result (the notification architecture — the reference for later CPs)

- **Two DISTINCT tracks, never blurred**: (1) **Web-Push** (server → browser,
  closed-page, VAPID + reminder_log + push_subscriptions — HOME-DASHBOARD
  CP-2's infrastructure, untouched, its own settings section); (2) **IN-APP**
  (`src/modules/notifications/` — zero permission, inside the open tab, the
  branded product voice). Nothing in CP13 claims push delivery or asks for a
  browser permission.
- **The module** (`apps/web/src/modules/notifications/`): `types.ts` (the 8
  categories) · `dedup.ts` (persistent dedupe: localStorage day-scope +
  sessionStorage session-scope + memory twin for blocked storage; cross-tab
  Web-Locks `withClaimLock`; peer 'shown' ack) · `settings.ts` (per-category
  on/off, defaults-ON, 3-transport change ping) · `emit.ts` (the ONE
  `notify()` door: settings → claim → bus → ack) · `home-law.ts` (the pure
  decision matrix) · `local-time.ts` · `bus.ts`.
- **The UI** (`components/notifications/notification-host.tsx`, layout-mounted
  once): the HANASO seal leads every card + a category icon in a tone-tinted
  square (info/success/warning/error — color + icon + text, never color
  alone), RTL, all-token colors (dark auto-re-inks), `--dur-fast`
  entry/exit (auto-zero under reduced motion), auto-dismiss by tone with
  pause-on-hover/focus, ONE honest action, max 3, sits ABOVE the back-to-top
  footprint (mobile 118px / desktop 76px — the VLM-caught corner collision
  fixed at the source).
- **The wiring (all REAL product events)**: home (goal reached / streak
  risk / the chosen-hour review reminder — `home-notifications.tsx`, the
  same server facts the cards render; outage = silence) · sync fail/recover
  (`offline-auto.tsx` — once per local day, recovery closes the loop) ·
  station fresh completion (`station-runner.tsx` — revisit never re-announces)
  · password change + logout-all (`security-view.tsx`) · recovery-phrase
  enroll (`security-view.tsx`). The reminder NEVER fires with dueNow=0 or
  outage (the no-misleading law, home-law.ts).
- **Settings**: the new «اعلان‌های درون‌برنامه‌ای» card in Settings → اعلان‌ها
  (8 toggles + a live preview button), separate from the Web-Push section.
- **Home server** now also exposes reminderEnabled/reminderHour
  (`home/server.ts` HomeRender).
- **Evidence**: `evidence/cp13/` — cp13-results.json (23 checks all OK),
  the QA script, light/dark/mobile/security screenshots, vlm-final-accept
  (ACCEPT; the r1 REJECT caught the real back-to-top collision → fixed →
  re-verified). UNIT: 33 new tests + the full 2179 suite green.
- **Local PG18 for QA**: the portable install at `/home/z/my-project/pg18`
  (Zonky debs; `LD_LIBRARY_PATH` needs
  `root/usr/lib/x86_64-linux-gnu`), data at `data-cp13`, port 54329;
  `apps/web/scripts/cp13-pg-setup.ts` re-creates a fresh migrated+seeded QA
  database (the same migrate/seed code paths production uses). The
  PG-backed dev server is how the REAL security events were tested.

## Next step

**NOTHING — the mission is COMPLETE and LIVE.** CP0 + CP10..CP20 all done;
production https://hanaso.ir serves `1.1.0-hanaso50-r02 @ e7e86fc6`
(PR #319 + PR #320, production-verify PUBLIC OK, the REAL Gmail OTP send
delivered — Google's own `250 2.0.0 OK`). The only optional follow-up left
to the owner: a REAL Outlook delivery check needs an owner-controlled
Outlook address (the CP14 template's Outlook compatibility is already
wire-proven 35/35).
