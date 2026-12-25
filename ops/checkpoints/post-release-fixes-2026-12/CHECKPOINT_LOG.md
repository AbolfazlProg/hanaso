# POST-RELEASE UX/SECURITY FIXES — CHECKPOINT LOG (2026-12-25)

> One entry per CP, appended in order. Every entry = a pushed commit.
> Resume rule: read CURRENT_STATE.md first, then the last entry here.

---

## CP20 — 2026-12-25 — The production release + the REAL SMTP production bug (root-caused, fixed, r02 LIVE)

- **What**: the mission's release gate — in TWO waves, because the first
  production QA exposed a REAL production bug that had to be fixed in
  source and re-released (the honest path, never a VPS-side patch).
- **r01 — `1.1.0-hanaso50-r01 @ d15b8b7a`** (PR #319, main CI run
  51796712607): deploy run 51796736405 published the image
  `ghcr.io/abolfazlprog/hanaso:d15b8b7a…` + the manifest
  (v1.1.0-hanaso50-r01); applied through the owner terminal (manifest
  verify → backup → digest-gated pull → migrate → staged swap → tier-1/2a
  OK); production-verify run 51813546091 PUBLIC OK. The real-browser
  production QA (p01–p10) then hit the bug at p09 (the OTP send).
- **THE REAL SMTP PRODUCTION BUG** (a product bug, NOT a harness artifact —
  proven live from inside the `hanaso-web` container, 2026-12-25):
  nodemailer ≥ 10 resolves the SMTP hostname with `dns.resolve4/6` FIRST
  — public DNS — and only falls back to `dns.lookup` (/etc/hosts, Docker
  `extra_hosts`) when DNS itself fails (read straight from the installed
  10.6.1 source, `dist/esm/shared/index.js`). The production bridge route
  (`extra_hosts mail.hanaso.ir:172.18.0.1` → the host's self-hosted
  Postfix — which never listens on the public interface) therefore NEVER
  applies to the app's send path: `dns.resolve4("mail.hanaso.ir")` →
  `45.135.242.140` → **ECONNREFUSED**; `172.18.0.1:587` answers
  `220 mail.hanaso.ir ESMTP HANASO`; implicit TLS on `172.18.0.1:465`
  with `servername=mail.hanaso.ir` verifies STRICT (CN `mail.hanaso.ir`,
  TLSv1.3, authorized:true). Postfix/OpenDKIM/DNS/PTR/TLS/credentials were
  never the problem and stay untouched.
- **The fix — PR #320 (branch `87a3407c` → squash `e7e86fc6`)**:
  `smtpTransportOptions()` in `apps/web/src/modules/auth/email.ts` — a
  pure, unit-pinned law that splits the two roles:
  `SMTP_CONNECT_HOST` (deployment-only) pins the TCP target (an IP
  short-circuits nodemailer's DNS entirely — the `net.isIP` fast path);
  `tls.servername` stays `SMTP_HOST` on BOTH TLS legs (implicit 465 —
  production's port — and STARTTLS 587); **TLS validation is NEVER
  weakened** — no `rejectUnauthorized`, the pinned shape carries ONLY the
  servername (unit-asserted); unset → the previous behavior exactly.
  Documented in `apps/web/.env.example` + the compose `extra_hosts`
  notes. Tests: UNIT +6 (the bridge-law shapes + the never-weaken-TLS
  assertion); INTEGRATION +3 (`tests/integration/smtp-bridge-tls.spec.ts`)
  — a REAL local SMTP+STARTTLS sink with a per-run CA chain, the REAL
  `sendEmail()` → nodemailer path in a CHILD process (the trust anchor
  rides `NODE_EXTRA_CA_CERTS` at startup — Node ignores it at runtime):
  (1) the bridge shape DELIVERS (TCP to the connect host, SNI == SMTP_HOST
  — never the IP — strict TLS accepted, AUTH + envelope + body on the
  wire); (2) a name NOT on the certificate FAILS the send (identity
  validated, never bypassed); (3) unset → zero hidden routing, honest
  `send_failed`. Gates: tsc 0 · eslint clean · unit **2231/2231** (207
  files) · PG18 integration **133+8** · CI run 51824101031 green on the
  first run (main CI 51825007740).
- **r02 — `1.1.0-hanaso50-r02 @ e7e86fc6`** — deploy run 51825036457
  (image digest `sha256:a3206c32…`, apply_sql: none) → applied through
  the owner terminal (worktree `/tmp/hanaso-apply` @ e7e86fc6; log
  `/root/apply-r02.log`): manifest verify → `.env` + database backup →
  digest-gated pull → migrate (idempotent) → staged swap web+worker →
  **tier-1 OK** (`1.1.0-hanaso50-r02 @ e7e86fc6` on :3100) → **tier-2a
  OK** (local SNI) → **tier-2b OK** (https://hanaso.ir serves e7e86fc6);
  the r01 image kept for rollback.
- **The deployment registration (the ONLY new environment variable)**:
  `SMTP_CONNECT_HOST=172.18.0.1` in the VPS deploy `.env`
  (`/opt/hanaso-src/infra/deploy/learn-kotodama/.env`); the compose
  `env_file` passes it to BOTH web and worker — **verified live**
  (`docker exec hanaso-web printenv SMTP_CONNECT_HOST` →
  `172.18.0.1`, same for the worker).
- **THE REAL PRODUCTION EMAIL (the CP14 release-gate leg, the
  owner-authorized single send to the owner's Gmail)**: the app's real
  route `POST /api/auth/email/request` → **202 ok:true** (`sentTo:
  aboliam47@gmail.com`) → the Postfix wire: `to=<aboliam47@gmail.com>,
  relay=gmail-smtp-in.l.google.com[74.125.131.27], delay=2.4, dsn=2.0.0,
  status=sent (250 2.0.0 OK … - gsmtp)` — **Google ACCEPTED the mail**
  (queue empty). The email originates from HANASO's own Postfix + OpenDKIM
  (DKIM-signed, self-hosted — no third-party service). Outlook: the CP14
  template is Gmail/Outlook-compatible (multipart/alternative, both parts,
  table-based — wire-proven 35/35 in CP14); a REAL Outlook delivery check
  needs an owner-controlled Outlook address (left to the owner).
- **production-verify run 51826910347 → PUBLIC OK.**
- **The real-browser production QA (r02)**: **13/13 tests, 42/42 checks
  PASS** — the full record `evidence/cp20/cp20-prod-qa.json` + 10
  screenshots (mobile 390px, fa-IR, Asia/Tehran): health/version · the
  CP10 brand + favicon 200 · a fresh QA learner through the real
  register/session · the CP15 zero-card completion framing («تکمیل»,
  honest ۰ از ۷, the bar never fakes 100%) · the goal editor + the
  unified save toast · the CP16 fold («نمایش بیشتر/کمتر», full text on
  expand) · the CP17 ask flow (options render, select ≠ submit,
  «بررسی پاسخ» — via the preview deep-link) · the CP18 acting security
  cards + «خروج از تمام دستگاه‌های دیگر» · **the CP14 REAL OTP send (202
  + the Gmail delivery above)** · the CP11 mobile geometry (no horizontal
  overflow) · the CP12/CP13 settings shell + the 8 per-category toggles
  with reload persistence · dark mode re-ink · the honest logout.
- **Harness honesty notes (QA-world fixes; ZERO product-code changes were
  needed for the QA itself)**: the battery's own wrong assumptions were
  fixed IN THE HARNESS — the OTP success status is 202 (not 200); the
  orientation station has NO ask exercise (its blocks are scene/dialogue/
  scene/wrap-up — the ask law is verified via the owner's preview
  deep-link, the CP17/CP19 way); the settings notifications card sits
  behind its category door (open `[data-settings-nav-item=notifications]`
  first — also after a reload, the door resets); the goal-SAVE feedback is
  the unified TOAST (the CP13 in-app track fires on goal-REACHED /
  streak-risk / the chosen-hour reminder — never on a mere save, the
  no-misleading law); the status shape is `data.user`; a fresh account
  renders the SET-GOAL door (`data-home-goal`), the `data-goal-message`
  line appears once a goal exists.
- **Evidence**: `evidence/cp20/` — cp20-prod-qa.json (13/13, 42/42) + the
  battery (`prod-qa.py`) + the live SMTP probes (`smtp-recheck.sh`,
  `smtp-recheck2.sh` — the resolve4-vs-bridge proof from inside the
  production container) + the maillog check + 10 screenshots.
- **Commit / push**: PR #319 (r01, `d15b8b7a`) + PR #320 (the SMTP fix,
  `e7e86fc6`) — both squash-merged to main and pushed; this docs commit
  records the release.

---

## CP19 — 2026-12-25 — The full regression + browser QA sweep: 19/19 green

- **What**: the mission's regression gate — every NEW CP (CP10–CP18)
  re-verified in ONE real-browser battery + the four static gates, plus the
  two remaining Kana-path tests the previous session left open. The
  battery is `evidence/cp19/cp19-e2e-battery.py` (runner: `cp19-run.sh`);
  the per-check record is `evidence/cp19/cp19-results.json`.
- **Static gates at this head**: tsc **0 errors** · eslint clean · unit
  **2222/2222** (206 files) · PG18 integration **133 passed + 8 skipped**
  (26 files, the portable PG18 on :54329, fresh `hanaso_cp19` world created
  through the same migrate+curriculum-seed code paths production uses).
- **THE KANA PATH (the previously-open pair — closed with the REAL product
  path, never a lock bypass)**: the previous session's harness hit
  stn-kana-02's honest prerequisite lock. The lock IS the product's law
  (t07 pins BOTH faces: the notice deep-links the prerequisite, and the walk
  API refuses entry 409). The correct independent path walked the real UI:
  - **t08**: `stn-kana-01-orientation` COMPLETED through the real UI
    (narration/dialogue/wrap-up «ادامه» walk → the completion CTA) —
    PG `station_progress = completed`.
  - **t09**: `stn-kana-02-hira-vowels` COMPLETED through the real UI in
    ~293s — the five kana-card writing timelines (intro → «شروع تمرین
    نوشتن» → guided strokes → free strokes → auto-advance; the strokes
    drawn along the app's own KanjiVG medians), the retrieval/recall/
    listening exercises answered with the PACK'S OWN answer key
    (select → «بررسی پاسخ» → verdict → auto-advance), the kana drill
    deck, the reading examples, the wrap-up → PG `completed`.
- **The live enrollment + the backfill (t10/t11)**: exactly 5 kana cards
  (あ-row) enrolled LIVE at completion; the review hub shows the Kana door
  with «۵ کارت سرِ قرار». `POST /api/review/backfill` run TWICE + the
  hub's own best-effort pass: **zero new enrollments, zero duplicate
  cards every time (PG still 5)**. Honest finding recorded: the backfill's
  R4 scope law keeps the kana chapter out of its kana sweep (the live
  completion owns it) and `skippedUnknownStations` also lists the card-less
  orientation station — a diagnostic-accuracy nit in a non-user-facing
  field, deliberately NOT "fixed" (the owner's rule: no product behavior
  change without a reason).
- **Review/FSRS/Learning/Relearning (t12–t14)**: the offline review pack
  serves the real queue (5 entries); the pinned session survives refresh
  (the same card returns still revealed); **Again** → PG revlog
  `rating=again, state=1 (Learning), due +1min` (the card stays in the
  day's loop — never a second card); **Good** drained the deck through
  the honest WAITING state («کارت در حلقهٔ یادگیری است» + «الان جلو برو»
  = the learn-ahead law) to graduation (`state=2 Review`); the home goal
  counted UNIQUE items honestly («۵ از ۵» after the graduation — not the
  raw press count).
- **The other 15 regression tests**: t01 the real signup/logout/login
  form; t02 the brand mark in the header (desktop+mobile); t03 the
  zero-card goal law («مرورهای در دسترس امروز تکمیل شده‌اند», bar 0%);
  t04 the in-app notification preview (light + dark re-ink); t05 the 8
  per-category toggles + persistence across reload; t06 the settings
  pages' loaded content (3 method cards); t15 the mobile review geometry
  (rating row 48px ≤64, card 604px ≥560 — CP11's law); t16 the lesson
  explanation fold («نمایش بیشتر/کمثر», 134→237 chars, folded back);
  t17 the ch2 ask flow (select NEVER submits → «بررسی پاسخ» → the honest
  verdict — CP17's law, replayed through the preview key); t18 the
  recovery-email chain against the real SMTP sink (202 → the OTP on the
  wire → extracted from the real MIME → verified → persisted in
  `auth_identities`); t19 «خروج از تمام دستگاه‌های دیگر» through the
  REAL UI button (confirm-first, the security notification, the current
  device survives, the other browser's token dies).
- **Harness honesty notes** (QA-world artifacts, NOT product bugs): the
  battery's ~20 logins exhausted the real `login:ip` 40/hour protection —
  the QA run clears that bucket (`auth_rate_events`, QA DB only) and the
  product law is untouched; the listening card's centered play button is
  a deliberate `data-no-flip` zone (the battery taps the card edges like
  a human); the settings notifications card sits behind its category tab.
  Zero product-code changes were needed for CP19 — the branch rode
  CP10–CP18 as-is.
- **Evidence**: `evidence/cp19/` (the battery + the runner +
  cp19-results.json: 19/19, 80/80 checks) + 22 screenshots under
  `download/cp19-e2e/` (the per-test story, incl. the lock notice, the
  walk completions, the hub's honest door, the waiting state, the
  two-logout browsers).
- **Commit / push**: see below.


## CP18 — 2026-12-25 — Account & Security: acting cards, the recovery-email chain, «خروج از تمام دستگاه‌های دیگر»

- **What**: the owner's three orders — (a) the security method cards ACT
  (no click-dead rows), (b) the FULL recovery-email path really works
  front→back→DB→mailbox, (c) «خروج از تمام دستگاه‌های دیگر» keeps THIS
  device signed in and kills every OTHER session.
- **(a) The acting cards** (`security-view.tsx`): every INACTIVE method
  row (password/mnemonic/google/email) now carries its own action —
  «تعیین رمز عبور» / «ساخت عبارت بازیابی» / «اتصال» — that scrolls to the
  method's own form section (the new `data-security-section` anchors);
  active rows keep their hint/remove links, sms stays honestly «به‌زودی».
- **(b) The recovery-email chain**: browser-QA'd END-TO-END against a real
  local SMTP sink (the CP14 pattern): request → the OTP really leaves on
  the wire → the code extracted from the real MIME body → «تأیید و
  اتصال» → persisted, refresh-safe; the 1/min per-destination rate limit
  fires; DUPLICATE-OWNERSHIP rejected honestly («این ایمیل به حساب دیگری
  متصل است.»); the CHANGE path (unlink → link a new address) — **the QA
  found a real 500**: `attachEmailIdentity` INSERTed a second email row
  and died on the `(user_id, provider)` unique key. **Fix** (`identities.ts`):
  the account's ONE email identity row MOVES to the newly verified address
  in place (the old address is freed); pinned by a new integration test
  (39/39 in auth-accounts).
- **(c) «خروج از تمام دستگاه‌های دیگر»** (`end-all/route.ts`): the route
  now uses `revokeOtherSessions(userId, currentSessionId)` — the OTHER
  devices' tokens die, THIS browser's cookie/session STAYS (it used to kill
  every session incl. the caller's). The honest copy in the owner's exact
  wording (button, confirm, success). Pinned by the updated integration
  test (3 tokens: the caller survives + still authenticated, the other
  two 401).
- **Browser QA (real Chromium × TWO sessions — evidence/cp18, 21/21 OK)**:
  signup → the 3 acting cards → the «اتصال» click scrolls to the section;
  the full email chain through the real sink; the rate limit; the
  duplicate rejection; unlink + the new address (the change path, now
  green); the two-browser proof: both sessions listed, the dismissed
  confirm does NOTHING (confirm-first), the accepted action → the honest
  banner + only the current device listed + dev1 still signed in while
  dev2's token is dead (redirected). VLM verdict **ACCEPT**
  (vlm-cp18-accept.json — the banner + cards states verified; the noted
  PWA install banner is the pre-existing dismissible pattern, out of
  scope).
- **Tests**: unit 2222 green + integration 132 green (1 new: the change
  path; 1 updated: end-all) + tsc + eslint clean.
- **QA tooling**: `evidence/cp18/cp18-browser-qa.sh` (the two-session
  battery) + `cp18-otp-extract.py` (the real-MIME OTP extractor) +
  `cp18-reshoot.sh` (the banner-focused captures).
- **Commit / push**: see below.

---

## CP17 — 2026-12-25 — Chapter-2 asks unified with chapter-1's working flow

- **What**: the owner's order — ch2's exercise interactions must follow
  ch1's WORKING select→confirm→feedback→auto-advance law (the same
  component/logic, not a new system). Root findings on the real tree:
  1. **DiscoveryBlock** (guided-discovery/structured-input): clicking an
     option GRADED IMMEDIATELY (selection = submission, no confirm), then
     locked the options after any outcome (no retry).
  2. **CharacterSceneBlock** (the integrate scenes, both chapters): had the
     confirm step, but the feedback rendered «درست!» for EVERY registered
     outcome — a WRONG answer wore the success line (the honest-feedback
     root bug), closed the ask (no retry), and never auto-advanced.
- **The shared law** (`components/curriculum/ask-flow.ts` — ONE module, both
  hosts): selecting NEVER submits; «بررسی پاسخ» confirms (the exact ch1
  button treatment); CORRECT = honest «درست!» + AUTO-ADVANCE on the same
  EXPERIENCE constants ch1 uses (1500ms first try / 2200ms after retry,
  capped 4000ms — one config, not per-component tuning), no manual «ادامه»
  next to the automatic advance; WRONG = the honest «نادرست» + retry (the
  ask re-opens, the pick may change); after the 3rd graded wrong the
  «ادامه» escape unlocks (SKL-013 keeps the key server-side — the escape
  never fakes a reveal it cannot show). `ASK_MAX_ATTEMPTS` = ch1's bound.
- **The walk**: the structured-input/guided-discovery blocks join the
  exercise/scene exceptions — the walk's own «ادامه» no longer renders for
  them (the block owns its forward motion via `onBlockAdvance` → the same
  `next()` routing); a narration-only scene step keeps its manual «ادامه»
  (ISSUE #147's law intact); the position-sync effect rides every step
  change, auto-advance included.
- **Escaped steps keep their honest wrong marker** (never «درست» in the
  scene history); the offline provisional verdict still carries its note.
- **Unit**: new `tests/unit/ui/cp17-ask-flow.test.tsx` (5 tests — the pick
  never grades; wrong = نادرست + explain + retry re-opens; the 3-wrong
  escape; correct auto-advances; the scene's wrong NEVER «درست») + the
  pure `askWrongCopy`/`ASK_MAX_ATTEMPTS` law; the 3 existing
  character-scene walk tests UPDATED to the new law (they pinned the old
  manual-forward + the removed finished branch).
- **Browser QA (real Chromium, PG-backed — evidence/cp17, 33/33 OK)**:
  stn-fm01-03 (blk-g4-structured): pick → NO verdict (the root pin),
  «بررسی» disabled→enabled, wrong → «نادرست» + the authored explain +
  retry → panel clears → correct → «درست!» + the walk auto-advanced on
  its own; no walk «ادامه» for the block. stn-fm01-09 (blk-i11-greeting):
  wrong → «نادرست» NEVER «درست» (the root-bug pin) → retry → correct →
  auto-advance. stn-fm01-18 (blk-i24-correction): 3 graded wrongs → the
  exhausted copy + the «ادامه» escape unlocked → advances. VLM verdict
  **ACCEPT** (vlm-cp17-accept.json — the noted "stray red stripe" is the
  brand's intentional vermilion-underside letterpress on primary buttons;
  the generic scene retry copy is the comparator's honest fallback —
  scene replies carry no authored per-step explain).
- **Tests**: full suite 2222 green (5 new + 3 updated) + tsc + eslint clean.
- **QA tooling**: `scripts/cp17-pg-setup.ts` (the FULL curriculum seed —
  91 station lesson rows; the station_progress FK needs them — the CP13
  base seed carried only the PoC unit); `evidence/cp17/cp17-browser-qa.sh`
  + `cp17-reshoot.sh` (the scrolled-into-view VLM captures).
- **Commit / push**: see below.

---

## CP16 — 2026-12-25 — The lesson conversation explanation (summary-first + «نمایش بیشتر»)

- **What**: the owner's defect list for the lesson-start conversation
  explanation («متن زیاد و شلوغ»، «فونت ریز حتی با Medium»، «ارتفاع خط
  نامناسب»، «پدینگ کم»، «راست‌چینی غلط») — fixed by ONE shared component,
  every chapter, both render paths.
- **The component** (`components/curriculum/scene-intro.tsx`): the card
  renders a SHORT SUMMARY first (the last complete sentence boundary inside
  the ~160-char window — never a mid-word cut) + an explicit «نمایش بیشتر»
  toggle; «نمایش کمتر» folds back; text-body (16px — never text-small),
  the fa leading (1.8 → 28.8px), p-5 breathing padding, RTL right-aligned
  (the JP runs ride MixedFaJaText's own direction islands), `ja-instruct`
  keeps embedded kana pairs at the 17px JP floor, aria-expanded honest,
  min-h-11 touch target. The fold law is a PURE exported function
  (`sceneIntroSummary`) — unit-tested.
- **Both paths wired**: the GROUPED pair (the anchor scene inside
  InlineDialoguePlayer — every chapter-1-style lesson start) and the
  STANDALONE scene block (the walk's own section — title once in the
  section heading, the card carries NO duplicate title). Educational
  content is NEVER deleted — the full text is one tap away.
- **Unit** (`tests/unit/scene-intro-fold.test.ts` — 6 tests): short renders
  whole (no button, no ellipsis) · exactly-at-threshold renders whole ·
  folds at the LAST sentence end inside the window (complete sentence +
  honest «…», strict prefix, ≤ threshold+1) · no sentence end → last SPACE
  (never mid-word) · the fold NEVER deletes (the original is the expand
  target) · whitespace trimmed.
- **Browser QA (real Chromium, PG-backed — evidence/cp16, 35/35 OK)**:
  fresh signup → the FIRST lesson (stn-kana-01): card renders, folded =
  complete first sentence + «…» (122 chars), «نمایش بیشتر» → the WHOLE
  227/227-char body with the ending intact, «نمایش کمتر» folds back,
  aria-expanded honest both ways; the type law measured (16px / 28.8px /
  p-5=20px / rtl / start-aligned); mobile 390px fits + 44px touch target;
  preview → stn-kana-05 (standalone, 291 chars): folds, expands 291/291,
  title renders ONCE (1 <p> in the card); dark re-inks the card surface
  (rgb(28,39,51) ≠ page rgb(15,21,29)) + the fold survives reload;
  stn-kana-29 (126 chars): NO fold button, the whole text as-is. VLM
  verdict **ACCEPT** (`vlm-cp16-accept.json`; the two cosmetic dark notes
  — nested-box consistency = the standalone path's designed section-in-
  section, identical in both themes — recorded, non-blocking).
- **Tests**: full suite 2217 green (6 new) + tsc + eslint clean.
- **QA tooling**: `scripts/cp16-scene-map.ts` (the scene inventory:
  grouped/standalone + fold lengths across all chapters);
  `evidence/cp16/cp16-browser-qa.sh` (the PG-backed QA battery).
- **Commit / push**: see below.

---

## CP15 — 2026-12-25 — The daily-goal root fix (the completion framing + the full matrix)

- **Root causes (three, all measured on the real app)**:
  1. /settings/security had NO loading.tsx at all — the parent /settings
     skeleton (three generic floating cards) showed during the route phase;
  2. SecurityView's client phase (`!data`) rendered a single floating text
     line «در حال بارگذاری…» — NOTHING like the loaded page, a full layout
     jump on load;
  3. the /settings skeleton itself was three generic cards — not the
     categorized shell the real page renders (chips nav + account panel).
  BONUS BUG found while testing: when /api/auth/methods FAILED, `!data`
  rendered the ghost FOREVER — a vanished-API user stared at shimmer with
  no way out (no error, no retry).
- **Fixes**:
  - NEW `app/settings/security/security-ghost.tsx` — the ONE shared ghost
    (section-for-section mirror of the loaded SecurityView: password →
    username → the 5 method rows → the mnemonic/email/google panels →
    devices; real section titles from the same fa.auth strings — drift is
    impossible). Used by BOTH the route phase AND the client phase.
  - NEW `app/settings/security/loading.tsx` — the route skeleton (page
    frame + the back-link + h1 + lead + the shared ghost).
  - SecurityView: `!data` → the ghost; `error` → the honest retry state
    (new fa.auth.retryLoad «تلاش دوباره»).
  - `SettingsRouteSkeleton` REWRITTEN — the real categorized shell: the
    five REAL category chips (fa.settingsCategories — shared source), the
    account panel h2 + the THREE real cards (profile form with input+save,
    learner id, security door), the version section, the CTA — same main
    geometry (max-w-4xl, gap-6, pt-10, pb-nav-safe).
  - PageFrame (all route skeletons): the brand slot now mirrors the CP10
    header (mark box + wordmark + pip).
- **Tests**: NEW tests/unit/settings-skeleton-fidelity.test.tsx — 8/8: the
  chips are the real fa titles, the 3 cards carry the real Card classes,
  the ghost's section order = the loaded view's, the shells byte-match the
  real classes (rounded-md border-2 …), shimmer density floors. Real
  browser QA (`scripts/cp12-skeleton-qa.py`): the client ghost verified
  live (7 sections/4 h2/46 shimmer ≅ loaded 8/5 — the delta is the
  CONDITIONAL recovery-warning), the failed-API retry state, the loaded
  pages (5 chips + 3 visible account cards). tsc 0 · eslint 0.
  (The route phase is sub-second on a warm server — the durable proof is
  the structural test + the shared-source ghosts.)
- **Product behavior changed**: the failed-API state is now honest (was an
  eternal ghost). No data flows changed.
- **Commit / push**: see below.

---

## CP11 — 2026-12-25 — Review mobile UI + radius unification

- **Root cause (the tall buttons — measured, not guessed)**: in embedded
  mode EVERY /review/* session page wraps a surface runner inside
  AllReviewRunner, and the runner's `SessionHeader hidden` rendered
  `display:none` — a display:none element is NOT a grid item, so the
  section's `grid-rows-[auto_1fr_auto]` (header / card stage / rating)
  re-assigned rows: the CARD STAGE fell into the `auto` row and THE RATING
  ROW inherited `1fr`, stretching the four buttons to swallow every spare
  pixel (84px vs their 52px content on a 390×844 phone — clone-in-isolation
  proved 52px). The card could never grow into the free space. SECOND bug of
  the same class: the all-runner's transient sync-notice `<p>` was a
  conditional sibling that became its own grid row mid-session.
- **Fixes**:
  - `session-frame.tsx` SessionHeader: when hidden, keep a zero-height SLOT
    (h-0) instead of display:none — the row mapping stays [header auto 0 /
    stage 1fr / rating auto] in every state.
  - `rating-buttons.tsx`: the buttons row + next-due line wrapped as ONE
    grid item (no implicit 4th row); buttons compacted (py-1.5→py-1,
    sm:min-h-12→min-h-11) — 44px touch floor kept (WCAG 2.2); radius
    rounded-lg→rounded-md (3px — the button token).
  - `all-review-runner.tsx`: header + sync-notice in ONE row-1 block.
  - Radius unification to the design system (cards/panels → rounded-lg 4px,
    buttons → rounded-md, icon tiles → rounded-md, the skip pill → md):
    card-engine.tsx (THE card), session-frame.tsx, review hub page.tsx,
    all-runner, vocab-runner, offline-review-session, offline-setup,
    offline-manager.tsx (the hub's offline box — found by the QA probe),
    route-skeletons.tsx (hub + library skeletons — Loading/Loaded parity),
    plus the doc comments.
- **Measured (real browser, 390×844, QA script
  `scripts/cp11-mobile-qa.py`)**: buttons 84→**48px** (−43%), rating row
  84→**48px**, card 576→**612px** (+36px to the card), card radius
  16→**4px**, hub door radius 16→**4px**. VLM before/after side-by-side:
  **ACCEPT** (buttons visibly shorter, card taller with breathing room,
  corners sharper, no defects).
- **Tests**: review unit suites 113/113 (geometry, shared-engine, kana/
  grammar/idiom SRS, vocab library preview) · tsc clean · eslint clean.
- **Product behavior changed**: layout only — no scheduler, no rating flow,
  no data writes touched (the CP7 architecture laws are intact).
- **Commit / push**: see below.

---

## CP15 — 2026-12-25 — The daily-goal root fix (the completion framing + the full matrix)

- **What**: The owner's three scenarios pinned to the letter. The COUNTING
  law was already correct and heavily tested (CP-5: unique MAIN items whose
  post-review due LEFT the local day's loop — Again in-loop never counts,
  Again-then-Good counts once, two dimensions are one item, skip writes
  nothing, FSRS untouched, no fake cards). CP15's real work: the MESSAGE
  framing for the two honest non-goal states.
- **The framing change** (`goal-message.ts` doc + `fa.ts` copy): the
  zero-card day (`quiet`) is now COMPLETION-framed exactly as ordered —
  «مرورهای در دسترس امروز تکمیل شده‌اند — کارتی برای مرور امروز در صف
  نبود. با رسیدن کارت‌های جدید، هدف همین‌جا فعال می‌شود.» (never a
  failure state); the fewer-than-goal day (`exhausted`) — «مرورهای در دسترس
  امروز تکمیل شد — همهٔ کارت‌های آماده را انجام دادی. کارت بیشتری برای
  امروز نیست؛ با رسیدن کارت‌های تازه، هدف دوباره فعال می‌شود.» (no blame
  for the absent cards, the bar never fakes 100%).
- **The matrix (new `tests/unit/goal-law-matrix.test.ts` — 17 tests)**:
  every scenario chains the REAL laws (the counting law → the message
  law): zero cards → completion framing + 0% honest bar · 7 of 20 done →
  «تکمیل» + 35% (never 100%) · = goal → «کامل شد» + 100% · > goal →
  capped · Again-then-Good same day → ONE item · Hard in-loop → not a
  completion (a Hard whose due really exits DOES count) · skip → nothing
  (no event at all) · same-day new dues → reactivation with the count
  carried + the new review counted (8 unique) · the tz rollover
  (yesterday's exit never counts today; the 23:50 Tehran near-midnight
  law; one history, two honest tz readings) · the read-only law (the
  store's surface is exactly the reader) · no fake cards (count ≤ real
  items). Plus the 7 goal-message tests updated to the new copy and the
  existing 35 counting tests untouched and green.
- **Browser (PG-backed, real Chromium)**: goal set to 20 on a zero-card
  account → the home card renders the exact completion framing + an
  honest «۰ از ۲۰ پاسخ» + a 0% bar (screenshot:
  `evidence/cp15/goal-zero-cards.png`).
- **Tests**: 194 files / 2137 tests green (17 new) + tsc + eslint clean.
- **Product behavior changed**: ONLY the two message texts (the quiet and
  exhausted framings) — the counting law, the FSRS architecture, the bar
  law and every other surface untouched.
- **Commit / push**: see below.

---

## CP14 — 2026-12-25 — Professional HANASO emails (the branded template + the wire battery)

- **What**: ONE professional email identity for every HANASO email — the
  CP10 brand (the bilingual lockup image header, absolute URL) + the Aizen
  palette (paper bg, white card, indigo headings, vermilion OTP digits) +
  Persian RTL + Gmail/Outlook-safe engineering (table-based, inline styles,
  role=presentation, NO web fonts, the only `<style>` block is the mobile
  media query) + the plain-text twin for every kind.
- **The kinds**: the three OTP purposes (login / email link / password
  recovery — honest leads, the code as REAL selectable text in a bordered
  indigo card, the Persian TTL + the one-time law, the short security note)
  + a NEW security-change notice (password set/changed → the account's
  VERIFIED email, best-effort, never blocking; wired into
  `/api/auth/password/change`).
- **Files**: NEW `src/modules/auth/email-template.ts` (the frame +
  `otpEmailBody` + `securityChangeEmailBody`) · `email.ts` re-exports
  (the callers' surface unchanged) · `api/auth/password/change/route.ts`
  (the notice send) · `scripts/cp14-render-emails.ts` (the visual renders)
  · `scripts/cp14-smtp-sink-battery.ts` (the wire battery) ·
  `tests/unit/email-template.test.ts` (15 tests).
- **Browser-engineering notes (both caught by review, fixed at source)**:
  r1 — the 560px fixed-width table overflowed at 375px (a `width:560px`
  + max-width:100% inside an auto table never shrinks); the canonical
  responsive-email pattern (fluid `width:100%` + `max-width:560px`) fixed
  it — measured scrollWidth 375 = viewport 375, VLM then ACCEPT. r2 — the
  battery's MIME decoder: RFC 2047 words carry per-word base64 padding
  (never concatenatable — decode each word, join the decoded strings) and
  nodemailer's boundary is random per message (parse it, don't guess).
- **Tests**: UNIT 15 new (RTL/logo/tables/code-selectable/TTL/security
  note/plain-twin/frame contract) + the full unit suite 193 files / 2120
  tests green + tsc + eslint clean. WIRE: the SMTP sink battery **35/35**
  — the REAL `sendEmail()` path (EMAIL_TRANSPORT=smtp → nodemailer → the
  AUTH mission's local sink) sending all four kinds; the decoded wire
  proves from/to/subject, multipart/alternative with BOTH parts, the code
  as real text, the logo URL, the RTL markers. VISUAL: browser renders at
  375px + 800px — VLM **ACCEPT** (evidence: `evidence/cp14/` — the four
  HTML+TXT renders, visual-*.png, vlm-email-accept.json).
- **The REAL Gmail send — honest sequencing**: the sandbox's outbound SMTP
  ports (25/465/587/2525 to mail.hanaso.ir) are network-blocked (probed;
  the AUTH mission shipped the same way). The wire battery + visual QA
  prove the template; the REAL production send (the owner's Gmail inbox
  check) runs at the RELEASE gate right after Apply Release — the same
  post-deploy bridge verification the AUTH mission recorded
  («mail.hanaso.ir:587 REACHABLE» from the production container). The
  protected self-hosted SMTP infra is untouched: no Postfix/OpenDKIM/
  TLS/DNS/PTR change, no third-party service.
- **Commit / push**: see below.

---

## CP13 — 2026-12-25 — The professional unified notification system (the in-app track)

- **What**: The branded, product-wired IN-APP notification track — a NEW
  `src/modules/notifications/` module + ONE layout-mounted host + real event
  wiring + per-category settings. Deliberately DISTINCT from the existing
  Web-Push track (VAPID/reminder_log — untouched; the in-app track needs
  zero browser permission and claims nothing it did not exercise).
- **The module**: `types.ts` (8 categories) · `dedup.ts` (persistent
  dedupe — localStorage DAY scope surviving refresh/restart, sessionStorage
  SESSION scope surviving reload, in-memory twin for blocked storage,
  cross-tab Web-Locks `withClaimLock` + the peer 'shown' ack + storage
  events) · `settings.ts` (per-category opt-out, defaults ON, unknown/new
  categories never muted, 3-transport change ping) · `emit.ts` (the ONE
  `notify()` door: settings → claim → bus → ack) · `home-law.ts` (the pure
  decision matrix: goal 0/<goal/=/>goal, streak risk evening/quiet/chain,
  the no-misleading-reminder law — reminder ONLY at the chosen local hour
  with real due cards and the goal pending; outage = silence) ·
  `local-time.ts` · `bus.ts`.
- **The UI**: `components/notifications/notification-host.tsx` — the HANASO
  seal leads every card, a category icon in a tone-tinted square (4 tones:
  color + icon + text), Persian RTL, all design tokens (dark palette
  re-inks), `--dur-fast` entry/exit (reduced-motion-safe), auto-dismiss by
  tone (6–12s) with pause-on-hover/focus, ONE honest action, explicit
  close, max 3 visible, `aria-live` + `role=alert` for errors.
- **The wiring (REAL product events)**: home goal/streak/reminder
  (`home-notifications.tsx` + `home/server.ts` now exposes
  reminderEnabled/reminderHour) · sync fail/recovery (`offline-auto.tsx`)
  · station fresh completion (`station-runner.tsx`) · password change +
  logout-all + recovery-phrase enroll (`security-view.tsx`) · the new
  settings card «اعلان‌های درون‌برنامه‌ای» (`inapp-notification-settings.tsx`).
- **Browser-engineering note (the VLM-caught bug)**: the host's first
  position sat exactly on the back-to-top button's corner (`end-4
  bottom-6`) — the VLM review r1 REJECTED the overlap. Fixed at the
  source: the stack now sits ABOVE the back-to-top footprint (measured:
  mobile card-bottom 118px vs nav top 58px; desktop 76px vs button top
  68px) — no occlusion of any interactive element.
- **Tests**: UNIT 33 new tests green (dedupe survival/multi-mount/day-rollover/
  peer-ack/blocked-storage, emit door, settings laws, the full home-law
  matrix) + the FULL suite 202 files / 2179 tests passed + tsc + eslint
  clean. BROWSER (real Chromium + the dev server): the 23 checks in
  `evidence/cp13/cp13-results.json` — all OK, including a REAL signup →
  password change → the security notification, a REAL logout-all → its
  notification, the no-misleading-reminder law with a REAL prefs POST
  (reminder ON at the current hour, zero due cards → honest silence), the
  toggle persistence across reload, dark re-inking, mobile geometry, and
  the multi-tab silence. VLM final verdict **ACCEPT** (evidence:
  `vlm-final-accept.json`).
- **Product behavior changed**: the home page, settings page, security
  page, station runner and the offline engine gained the notification
  wiring (additive; every path is deduped and category-opt-out-able). No
  existing behavior removed; the Web-Push track and its settings untouched.
- **Commit / push**: see below.

---

## CP10 — 2026-12-25 — The real logo + visual identity

- **Root cause**: the product never had a designed mark — the header brand
  was plain text + a dot, the favicons/PWA icons were placeholder-quality,
  emails had no logo at all. The identity lacked anything ownable.
- **What was designed** (via image-gen exploration → VLM critique → a
  hand-built master SVG): the HANASO seal — a vermilion hanko-style stamp
  (sharp geometry, rx≈4%) carrying 話 ("to speak") in paper negative space
  with a speech-bubble tail. The product name IS the invitation (話そう =
  "let's speak"), so the mark fuses the stamp (Japan/craft) and the spoken
  word (the product's promise) in one silhouette. Concept exploration:
  3 generated candidates, VLM-ranked (hanko-seal concept #1 won; the
  speech-tail insight of #2 merged in; the book concept discarded).
- **Craft details**: glyph outlines EXTRACTED from the product's own brand
  fonts (Noto Serif JP 900 / Vazirmatn 900 / Zen Kaku Black) via
  HarfBuzz+fontTools → fully self-contained SVGs, pixel-identical
  everywhere. Two review rounds caught a real geometry bug: the tail
  subpath had opposite winding → nonzero fill punched a HOLE where it
  overlapped the seal (the "dark wedge" r1). Fixed by winding-matching —
  verified at pixel level (0 stray transparent pixels in the union).
  はなそう centered under the wordmark (r2). Lockup: mark right (RTL
  lead), هاناسو indigo, はなそう vermilion accent; reversed + mono-ink
  variants.
- **Files**: `apps/web/public/brand/` (logo-mark/lockup SVG masters +
  PNG renders incl. the 560px email header) · `apps/web/public/icons/*`
  REPLACED in place (favicon-16/32, apple-180, icon-192/512, maskable —
  same filenames, zero reference churn) · NEW
  `apps/web/src/components/brand/hanaso-mark.tsx` (inline self-contained
  SVG, token-aware) · `site-nav.tsx` (header: mark + هاناسو + connection
  pip) · `auth-shell.tsx` (AuthBrand: mark + هاناسو on indigo/paper).
- **Tests**: tsc clean · eslint clean · REAL-BROWSER verification at
  real sizes (56px header, 16/20/24/32/48 ladder, indigo+navy bands, all
  PWA icons, both lockups) — VLM verdict **ACCEPT** (evidence:
  `evidence/cp10/logo-browser-real-size.png`, `vlm-*-accept.json`).
  Browser-engineering notes: SVGs verified pixel-level too (the union has
  zero holes; favicon renders from the same master).
- **Product behavior changed**: NONE (visual identity only; the
  ConnectionStatusDot law and all a11y labels preserved).
- **Commit / push**: see below.

---

## CP0 — 2026-12-25 — Start state pinned

- **What**: Mission start state recorded before any code change.
  - Production reference extracted: `1.1.0-hanaso49-r02 @ 08d151de25c3`
    (PR #318, applied 2026-12-24, PUBLIC OK). `origin/main` HEAD =
    `2d3b77f7`.
  - Branch state verified: working tree CLEAN (no unstaged/staged changes,
    no stashes; `core.fileMode false` pinned). Local `main` fast-forwarded
    to `origin/main` (ff-only, no rewrite).
  - CP0–CP9 + AUTH presence in the tree confirmed (modules/offline,
    modules/auth, sw.js v13, offline pack APIs, manifest).
  - Mission branch created: **`fix/post-release-ux-2026-12`** (from
    `origin/main` @ `2d3b77f7`).
  - This checkpoint dir created: `ops/checkpoints/post-release-fixes-2026-12/`
    with CURRENT_STATE.md (mission order, start state, standing laws) and
    this log.
- **Files**: `ops/checkpoints/post-release-fixes-2026-12/CURRENT_STATE.md`,
  `ops/checkpoints/post-release-fixes-2026-12/CHECKPOINT_LOG.md`.
- **Product code changed**: NONE.
- **Commit / push**: see below after this commit lands.
- **Next**: CP10 (real logo + identity assets).

---
