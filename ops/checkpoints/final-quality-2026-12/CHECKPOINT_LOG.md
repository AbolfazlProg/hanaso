# CHECKPOINT LOG — FINAL QUALITY MISSION

Format: UTC date — branch/commit — what was proven, what changed, push state.

## CP-0 — 2026-12-22 — the audit (branch `fix/final-quality`, from main @ 054151e5)

- Baseline: production healthy on `1.1.0-hanaso46-r01` (FINAL UX PASS);
  a fresh PG18 QA world + `qa_mission3` account rebuilt; real UI login.
- **CP-1 root cause REPRODUCED**: walk `stn-kana-01-orientation` to completion
  via the real UI → the app's own «پایان درس و بازگشت به مسیر» → the journey
  header shows «ورود» while `/api/auth/status` says authenticated. Code:
  `journey/page.tsx:96` omits the resolved account door (the locked branch
  passes it). Also: no mobile settings door; not-found renders the guest door.
- **CP-2 root cause REPRODUCED**: cold-cache RANGED media requests through the
  service worker fail (`TypeError: Failed to fetch`; the player's `play()`
  promise never settles). Code: `sw.js` staleWhileRevalidate `cache.put`s a
  206 (Cache.put rejects partial responses) → the catch nukes the network
  branch → `Response.error()`. Production assets verified present (200/206,
  correct MIME) — files are NOT missing. Sora's voice = a VOICEVOX
  speaker/quality issue to fix in CP-2.
- **CP-4 confirmed**: the active fm01 v3 gate bank carries the forbidden
  memorization patterns (speaker-identify «گوینده کیست؟», listen-who-asked,
  recall-the-reaction) while the kana-chapter bank is concept-based; the
  gate UI gives feedback only after all answers and blocks the next chapter.
- **CP-5 confirmed**: the goal counts all review events today
  (`activity.todayReviews`), not unique items leaving the local day loop.
- **CP-6/CP-7**: the seal's dark rectangle (dark-mode card behind the round
  stamp) and the button-state quality pass scoped for their CPs.
- Code changed in CP-0: none. Pushed with this entry.

## CP-1 — 2026-12-22 — the logout illusion fixed (branch `fix/final-quality`)

- **The root fix (site-nav.tsx)**: `SiteNav` is now an async server component
  that resolves the account door ITSELF whenever the page didn't pass one —
  a page can never again render the guest login icon for a signed-in learner
  (the journey map did exactly that at line 96). The icon law: the LogIn icon
  only when the RESOLVED door actually is /auth/login; every authenticated
  door gets the person icon.
- **The mobile settings door**: the header gear is visible at EVERY size
  (previously `hidden md:flex` — phones had no settings door at all). The
  account icon still opens the account/security surface; logout stays only
  behind an explicit action there.
- **Tests**: new `account-door.test.tsx` (4: the self-resolution, the
  authenticated person icon, the mobile gear law, the structural guard);
  the 404 test updated for the async nav (mocked — the copy is the unit).
  Unit **1952/1952 (180 files)** · typecheck ✓ · eslint ✓ · prettier ✓.
- **Real Chromium QA** (fresh build, real login, 390×844):
  - The owner's exact scenario: station completed → the app's own
    «پایان درس و بازگشت به مسیر» → the journey header now shows **«حساب»**
    (was «ورود») while `/api/auth/status` stays authenticated ✓.
  - The header at 390px shows BOTH «حساب» and «تنظیمات» ✓.
  - Guest journey → the login door ✓; the authenticated 404 now resolves
    «حساب» (was the guest door) ✓.

## CP-2 — 2026-12-22 — the audio chain fixed + the Sora re-cast (branch `fix/final-quality`)

- **The service-worker root fix (sw.js v5)**: ranged media requests are NEVER
  cached and a cache failure can never break a good response —
  `staleWhileRevalidate` now (1) answers a warm FULL entry even for a ranged
  read (that is what keeps prepared offline review audio playable), and
  (2) on a cold cache passes the request through untouched: only a plain
  200 is cached, asynchronously. The outage: media elements issue
  `Range: bytes=0-…`, the server answers 206, `Cache.put` REJECTS partial
  responses, and the old catch collapsed the whole network branch into
  `Response.error()` — every first-listen `play()` promise never settled
  (reproduced live before the fix: `TypeError: Failed to fetch`).
  `cacheFirst` got the same never-lose-a-good-response guard.
- **The Sora re-cast (猫使アル, style 55)**: the measured comparison
  (`scripts/sora-cast-compare.mjs`, voicevox_engine 0.26.2 CPU on an
  isolated offline sandbox) over 8 never-rejected young-female candidates:
  猫使アル is the most fluent (7.76 chars/sec at speedScale 1.0 vs きりたん
  7.00, ずんだもん 6.15, 中国うさぎ 5.55) with F0 252.6 Hz (−6.6 st vs
  miki's measured 369 Hz). All 9 Sora dialogue lines regenerated
  (`scripts/sora-recast-aru-audio.mjs`) at NATURAL pacing — speedScale 1.0,
  pre 0.03s / post 0.1s, NO tail breath (the old +0.12s pause was the
  «مکث‌های طولانی»). Same mastering chain + −23.5 dB RMS. Durations:
  l4 4017→3388ms, l10 5063→4188ms, l2 1809→1511ms (−16% with a NEW voice,
  not an artificial speed-up). voices.yaml + manifest + AUDIO_CREDITS.md +
  the dialogue YAML comments updated (the placeholder-scale f0Hz law kept —
  the schema spec pins it).
- **Tests**: the SW contract extended (ranged requests never cached, only
  200s, no awaited put on the response path) — unit **1953/1953 (180
  files)** · integration PG18 **126 passed + 8 skipped** · typecheck ✓ ·
  eslint ✓ · prettier ✓ · build ✓.
- **Real Chromium QA (cold service worker)**: SW unregistered + caches
  cleared → the orientation station replay → the dialogue player's
  `play()` promises RESOLVE and the lines advance l1→l2 (Sora's NEW
  voice)→l3; the network panel shows native `206` partial media responses
  (was: no-status failures). Screenshot: download/m3-cp2-audio-playing.png.
- Honest note: the VOICEVOX engine ran on the isolated sandbox CPU (never
  the VPS); the owner's ear makes the final voice call — 猫使アル was chosen
  by measurement (fluency + register + never-rejected status).

## CP-3 — 2026-12-22 — the mixed-direction text law closed (branch `fix/final-quality`)

- The product already HAS one engine for mixed Persian/Japanese/Latin text
  (`lib/bidi-runs.ts` rendered by MixedFaJaText / SmartMixedFaJaText) — the
  owner's early-lesson complaint was the surfaces that still rendered authored
  mixed strings RAW. Fixed, all through the SAME engine (no per-page CSS):
  - **The mastery gate's prompt** (`mastery-gate.tsx`) — the «この جمله چه
    می‌گوید؟» family, the single most visible mixed line of the early lessons.
  - **The exercise prompt + reveal** (`exercise-session.tsx`) — station prompts
    and post-answer reveals that embed Japanese fragments.
  - **The station walk's authored copy** (`station-runner.tsx`): drill-menu
    title/body, wrap-up title, listening-task body, writing instructionsFa,
    honestyLabelFa, rule-contrast titles.
  - **The cards' Persian notes**: kana confusableNoteFa, idiom noteFa.
- **Tests**: new `mixed-text-surfaces.test.ts` (5: the prompt/reveal law, the
  station-walk fields, the gate prompt, the card notes, and the engine's run
  isolation on a real lesson line). Unit **1957/1957 (181 files)** ·
  typecheck ✓ · eslint ✓ · prettier ✓.
- **Real Chromium QA** (390×844, chapter 02 unlocked for the QA learner by
  seeding the prerequisite chain): the grammar station's mixed H1
  «جملهٔ خبری — AはBです» renders with the Japanese fragment as ONE isolated
  `bdi dir=ltr lang=ja` island (verified in the DOM); an eliminated exercise
  option (せんせい + the Persian note) renders in separate isolated spans.
  A VLM pass over the screenshot confirms: RTL order natural, no mirrored
  punctuation, Japanese chips clean — «Layout is correct; no bidi fixes
  needed». Screenshots: download/m3-cp3-grammar-mixed.png,
  m3-cp3-cloze-mixed.png.

## CP-4 — 2026-12-22 — the Final Chapter Gate becomes a diagnostic (branch `fix/final-quality`)

- **The forbidden content replaced** (fm01 v3 gate bank, 2 items):
  - `ex-fm01-v3-m5-1` was `speaker-identify` («این ردّ مؤدبانه را چه کسی
    می‌گوید؟» — pure who-said-what recall) → now a polite-denial TRANSFER:
    «رفیقت فکر می‌کند تو ژاپنی هستی — مؤدبانه ردش کن» (gr-dewa-arimasen, a
    situation the learner never saw).
  - `ex-fm01-v3-m5-2` was recall of Yamada's exact reaction → now a
    わかりました transfer: «همکلاسی‌ات تو را از تغییر ساعت کلاس باخیر می‌کند —
    چه می‌گویی؟» (chrk-wakarimashita).
  - The kana-chapter gate bank was already concept-based (25 items) — audited,
    untouched.
- **The GATE-NO-TRIVIA validator rule** (`validation.ts`): speaker-identify
  and dialogue-order items can never ship in a mastery bank again — content
  validation fails loudly (pinned by a new test that plants a forbidden item
  and expects the violation).
- **Instant per-question feedback** (`mastery-gate.tsx` + the mastery route's
  new `action:'grade'`): answer → «بررسی پاسخ» → the correct/incorrect
  verdict + THE CORRECT ANSWER + the explanation, immediately (the key never
  ships pre-answer; post-answer it IS the feedback). The options lock, the
  correct one is highlighted; order questions show the correct order as
  readable Japanese (never internal chunk ids — a QA-caught bug, fixed). The
  last question's button becomes «دیدن نتیجهٔ آزمون» → the verdict screen
  with the per-station remediation suggestions.
- **The gate no longer blocks the path** (`chapterAccessStatus`): the
  prerequisite chapter also opens when every CORE station is completed —
  the verdict stays recorded (understood/catalog/mastery display) but a low
  score never walls the learner; the gate is diagnostic. An incomplete core
  path still locks honestly.
- **The content pack regenerated** (extract-chapter + generate-pack): the
  ch02 authoring pack round-trips to the new chapter payload again.
- **Tests**: 3 new gate-law tests (forbidden-types rejection, the replaced
  items are anchored transfers, the real banks are clean) + the unlock-law
  tests rewritten for the new law. Unit **1961/1961 (181 files)** ·
  integration PG18 **126 passed + 8 skipped** · EQA 57/57 · typecheck ✓ ·
  eslint ✓ · prettier ✓ · build ✓.
- **Real Chromium QA** (390×844, fm01 core seeded): the gate flows
  question-by-question — wrong pick → «نادرست / پاسخ درست: کیم هم چینی است؟ /
  キムさんも ちゅうごくじんですか…»; the order question shows «پاسخ درست:
  かんこく から きました»; the final screen shows «هنوز کامل نشده» with 11
  per-station remediation links; the NEW transfer M5 item served live
  (すみません/わかりました/はじめまして). The unlock law live: with the
  prerequisite's core path completed but NO passed gate, the next chapter
  opens (verified on /learn/kana-expansion-01 — no lock notice).
  Screenshots: m3-cp4-gate-feedback.png, m3-cp4-gate-result.png.

## CP-5 — 2026-12-23 — the daily-goal counting law fixed (branch `fix/final-quality`)

- **The law (owner)**: the goal counter is TODAY's UNIQUE primary items whose
  post-review due LEFT the local day's review loop — not the count of all
  rating events. The audit (CP-0) confirmed `goal-card` rode
  `activity.todayReviews` = every Again/Hard/Good/Easy press, so a learner
  mashing Again on one card could «reach» the goal and a reminder would stay
  silent while nothing was actually cleared.
- **The two-counters law**: `todayReviews` stays the RAW press count — the
  no-goal reminder's quiet-day evidence (a day of pure Again loops is real
  work, never «quiet»); the NEW `todayGoalItems` is the goal counter. The
  reminder's goal-met check rides the new counter; its quiet-day check keeps
  the raw one. The goal card displays only the law.
- **Identity**: the counter dedupes on the review queue's own primary-item
  identity (`domain\0id`) — the kana DIMENSION and the vocab FACET are not
  identity (two dimensions of one kana = one item), and an item that left
  the loop cannot be served again today, so «any leaving rating» == «the
  leaving rating».
- **Leaving the loop**: `localDayKey(due_after, tz) > todayKey` — the
  engine-persisted post-rating due is the evidence; derived on every read,
  so a later re-review that finally graduates the item counts on the next
  render, and a timezone change re-derives the same history honestly.
- **Implementation**: the Pg activity store's UNION read now carries each
  revlog row's domain/item/due_after (the legacy fsrs and station rows
  included); the resolver derives the counter in one pass; every in-memory
  engine store's activity reader (`reviewLogForUser`) reports the same two
  facts (their revlogs already kept them — no second bookkeeping).
- **Tests**: +9 goal-law unit tests (leaving counts, in-loop never counts,
  same-item dedupe, dimension dedupe, yesterday's leaving never counts, the
  near-midnight tz boundary, the derived-on-read law, the tz-change
  re-derivation, fact-less rows never crash) + the reminder's
  two-counter laws (raw presses never satisfy a set goal; Again-loops are
  never «quiet») + a NEW PG18 integration spec pinning the law against the
  real union read (kana dedupe across dimensions + in-loop Again + a legacy
  row). Unit **1972/1972 (181 files)** · integration **127 passed + 8
  skipped (24 files)** · typecheck ✓ · eslint ✓ · prettier ✓.
  (One pre-existing flake observed twice under `pnpm -r`: react-dom's
  scheduler firing after jsdom teardown — «window is not defined» —
  unrelated to this diff; clean on re-run.)
- **Real browser e2e** (`qa_cp5`, 390×844, goal 5 set through the in-home
  editor): 5 REAL engine presses seeded (two words graduated out of today by
  their own learning steps — dues Dec 24; one word's single Again stays
  inside today's loop — 5 revlog rows in the DB) → the card shows
  **«۲ از ۵ پاسخ»**, bar 40% (`aria-valuenow=40`). The OLD counter would
  have shown «۵ از ۵» + «هدف امروز کامل شد» — a false completion. Screenshot:
  m3-cp5-goal-card.png.

## CP-6 — 2026-12-23 — the seal's dark backdrop root-caused + fixed (branch `fix/final-quality`)

- **Reproduced + root-caused (not assumed)**: the audit guessed the dark
  card showed as a rectangle behind the round stamp. The live reproduction
  (dark, 390×844, a seeded completed station) + pixel math + VLM found the
  real culprit INSIDE the seal: the paper-fiber grain layer
  (`filter=url(#aizen-seal-grain)` on a circle) — `feTurbulence` paints its
  whole filter region, a ~167px SQUARE that the source circle never clips,
  and its `feColorMatrix` emits warm paper at up to 35% alpha. On the light
  card that square is invisible (paper on paper — why every light-mode QA
  passed); on the dark card it read as a lighter navy square behind the
  round vermilion stamp (corners measured (44,53,63) vs card (23,33,44);
  VLM: «a misplaced dark tile», quality 4/10).
- **The fix (the bug)**: the grain circle now carries
  `clip-path="url(#aizen-seal-clip)"` — the paper fibers can only paint on
  the impression, where they belong.
- **The fix (the art token)**: the carving (藍染 glyphs, carved rings,
  ink-skip chips, shimmer stops) rode `var(--color-paper)` — re-inked to
  #0f151d by the dark palette (navy strokes on vermilion — the muddy
  carving the VLM flagged). New THEME-STABLE art token
  `--color-seal-paper: #faf7ef` in tokens.css (runtime palette, next to
  --color-shu); appearance.css deliberately does not override it, with a
  note documenting the exemption (an impression is always
  vermilion-on-paper — the dark theme must never re-ink the carving).
- **Laws pinned**: S7 (the grain ALWAYS carries the clip — structural) and
  S8 (the seal art uses --color-seal-paper, never --color-paper; the dark
  block has no --color-seal-paper declaration) + the updated S5 vocabulary
  assertions. Unit **1974/1974** · typecheck ✓ · eslint ✓ · prettier ✓ ·
  build ✓.
- **Live re-verification (server restarted on the new build)**: pixels
  outside the disc are EXACTLY the card color in dark (the old square's
  marks at diag r=73 read (23,33,44) now — card — vs (45,54,64) before);
  VLM dark: «no square/rectangle», cream 藍染 carving, **8/10** (was 4/10);
  light mode unchanged (8/10). Screenshots: m3-cp6-seal-before.png,
  m3-cp6-seal-after-dark.png, m3-cp6-seal-after-light.png.

## CP-7 — 2026-12-23 — the button & colour design-system pass (branch `fix/final-quality`)

- **The evidence**: a live survey of the app's real buttons — almost every
  primary action rendered FLAT (no shadow, no motion): ~60 files hand-roll
  `bg-indigo px-5 text-paper hover:bg-indigo-deep` while the shared Button
  module (the Aizen letterpress) was used by only 6. The audit's scope:
  the states pass on the module + tokens, plus the accent liveliness
  harmonized with the seal's vermilion.
- **The states pass** (`button-variants.ts` + tokens): primary = the
  letterpress + the VERMILION UNDERSIDE (`--shadow-primary-*`: hard offset
  + a 3px `--color-shu` inset edge — the brand band's shu-edge motif
  carried onto the primary fill) with full hover-lift/press-in motion;
  secondary = the same offset affordance, quieter (`--shadow-line-*`);
  ghost = a visible `ai/12` wash + a press beat; disabled fills = the
  sunken disabled-chip surface + faint ink (never a faded clickable).
- **The dark flatness root cause**: the light offset ink
  `rgba(18,37,58,.25)` is INVISIBLE on the dark surfaces — dark buttons
  could never read letterpressed. New `--color-letterpress` ink token,
  re-inked black by the dark palette; every new shadow rides it.
- **Adoption (the owner's daily path)**: the station-runner's ten
  primaries (continue / both completion CTAs / the replay + prerequisite
  recovery links / the reply-submit / scene-advance / exercise actions),
  both settings save buttons, and the home hero + review CTAs now ride
  the module or its server-safe `buttonVariants`.
- **Tests**: +5 state-law tests (the primary states ride the tokens +
  motion; the secondary affordance; the ghost wash; the disabled sunken
  surface; the structural token/dark-re-ink pins). Unit **1979/1979 (181
  files)** · typecheck ✓ · eslint ✓ · prettier ✓ · build ✓.
- **Live verification**: the hero's computed shadow = the shu inset + the
  4px letterpress; the pixels show EXACTLY 3 rows of rgb(194,64,28) under
  the fill; dark mode's computed offset = rgba(0,0,0,0.5) (the re-ink
  flows); the migrated completion CTA renders 48px/extrabold with both
  cues. VLM: «a distinctive, tactile affordance that clearly signals
  pressable» — 8/10. (Hover/active states are @media(hover)-gated by
  Tailwind — verified in the compiled CSS + pinned by unit tests; the
  headless browser cannot emulate hover media.) Screenshots:
  m3-cp7-primary-light.png, m3-cp7-primary-dark.png,
  m3-cp7-completion-cta.png.

## CP-8 — 2026-12-23 — the final audit + regression + PR (branch `fix/final-quality`)

- **The full regression gate set, all green at the final head (a01890bf)**:
  unit **1979/1979 (181 files)** (one re-run clean after the known
  pre-existing react-dom/jsdom teardown flake); PG18 integration **127
  passed + 8 skipped (24 files)**; typecheck ✓; eslint ✓; prettier ✓;
  production build ✓. No migrations this mission (0025 remains the last) —
  the release ships no SQL.
- **The integrated browser audit (22/22, light + dark, the REAL app as the
  logged-in qa_cp5 learner)** — every mission surface verified as DOM /
  computed-style facts, never eyeballs:
  - CP-1: the journey header shows «حساب» + «تنظیمات», never the guest
    «ورود» door (both themes);
  - CP-2: the station walk surface renders + the LIVE service worker is
    `hanaso-pwa-v5` (the ranged-media fix is what's serving);
  - CP-3: Japanese text carries its own dir (the one bidi engine);
  - CP-4: the assessment/gate surface renders;
  - CP-5: the goal card reads **«۲ از ۵»** (the cleared-items law, with 5
    raw presses in the DB);
  - CP-6: the seal grain is clipped to the disc (no square, either theme);
  - CP-7: the hero carries the shu underside + the offset letterpress and
    the migrated settings save renders with the affordance (its dark fill
    flips to the dark palette's indigo — the re-inked letterpress flows).
  Evidence: `download/m3-cp8-audit.json` + the per-CP screenshots.
- **The PR**: `fix/final-quality` → `main` (the eight-commit chain, one per
  checkpoint + this audit) — then the official release path only
  (GHA build → GHCR → verified manifest → VPS apply → production verify).

## CP-8 (continued) — 2026-12-23 — the PR + the release record

- **The flake that blocked CI, fixed honestly**: the run failed twice on
  `Vitest caught 3 unhandled errors — ReferenceError: window is not defined`
  while every test passed — the pre-existing react-dom scheduler ×
  environment-teardown race (observed locally ~half the runs BEFORE this
  mission's diff). Fix: `tests/setup/scheduler-drain.ts` (setupFiles) drains
  the macrotask queues (setImmediate + setTimeout rounds) after each file
  while the environment still lives. Three consecutive full-suite runs
  clean; CI green on the final head.
- **PR #314** (`fix/final-quality` → `main`): CI green (run 51189886254) →
  squash-merged as `5db05bc9` — «fix: FINAL QUALITY — header door, audio
  chain, RTL, the diagnostic gate, the goal law, the seal, the buttons».
- **The release**: `production-deploy.yml` dispatched (target 5db05bc9,
  `1.1.0-hanaso47-r01`, no SQL) — the pipeline SUCCEEDED (run 51191256270):
  image → GHCR (single-manifest digest), the verified release manifest
  published, tag `v1.1.0-hanaso47-r01` created at 5db05bc9.
- **The verify**: `production-verify.yml` dispatched (target 5db05bc9,
  window 25m) polling https://hanaso.ir — the VPS applier (the admin
  channel, per the release law) lands the release; at dispatch time
  production still served the previous `1.1.0-hanaso46-r01` healthy
  (uptime ~9.4h, no downtime). The domain law holds: verify ONLY
  https://hanaso.ir.
- **The verify's honest close**: the 25-minute poll window ended with the
  applier not yet run — the run closed `failure` (PUBLIC DOWN for the
  TARGET release) while production stayed HEALTHY on `1.1.0-hanaso46-r01`
  the whole time (uptime monotonic ~9.7h, zero disruption). The release
  `v1.1.0-hanaso47-r01` is PUBLISHED and WAITING for the owner's admin
  apply (`infra/deploy/apply-release.sh`, the digest-verified pull); a
  re-dispatch of `production-verify.yml` (target 5db05bc9 /
  1.1.0-hanaso47-r01) confirms the landing whenever the applier runs.

## The APPLY — 2026-12-23 — v1.1.0-hanaso47-r01 landed on production (the owner-ordered deploy)

**Pre-apply audit (all eight fixes verified IN the release):** the tag
`v1.1.0-hanaso47-r01` → `5db05bc9` (the PR #314 squash — all eight CP
commits); the manifest.json asset (commit 5db05bc9, version r01, image
`ghcr.io/abolfazlprog/hanaso:5db05bc9…`, digest
`sha256:643431b7…16f5b`, apply_sql none); the eight fixes verified at the
commit itself (SiteNav self-resolving door, sw.js v5 range guard + 19
re-cast Sora audio files inside the same commit, bidi-runs engine, the
replaced M5 gate items + the grade action, the todayGoalItems law, the
clipped seal grain + --color-seal-paper, the button tokens + adoption).

**THE REGISTRY RACE (found and repaired BEFORE the apply).** The tag
`:5db05bc9` resolved to digest `sha256:b48ba13c…` — NOT the manifest's
`643431b7…`. Timeline (all from the GHA API): ci.yml run 51191236445
started 22:52:54 (the merge push), the deploy pipeline pushed
`643431b7` + published the release at 22:56:10, then **ci.yml's `docker`
job — which pushes the SAME bare-SHA tag with different build args
(APP_VERSION=main) — finished at 23:02:47 and silently re-pointed the
release tag**. The applier's digest gate would have failed closed (this
is exactly the #309–#312 era hazard). Repair: the r01 manifest still
existed in GHCR (content-addressed); the tag was re-pointed to the
attested digest through the OCI registry API (GET by digest — body
sha256 == 643431b7… byte-verified — then PUT at the tag, HTTP 201),
verified independently from the sandbox and from the VPS
(`docker manifest inspect` → 643431b7…). Root cause removed: **PR #315**
— the CI job now pushes `ci-<sha>` and never the release tag.

**The apply (the official No-SSH owner channel — the ttyd web terminal
at ops.hanaso.ir, the same one the browser uses):** worktree at 5db05bc9
→ `apply-release.sh`: manifest verify ✓ → backup (.env snapshot +
pg_dump -Fc 490788 bytes, verified) → image pull with **digest VERIFIED
sha256:643431b7…** (367 MB amd64) → env switch → migrate on the new
image (`ok:true` applied + seeds idempotent — **r01 ships no SQL**;
last migration remains 0025) → staged swap web+worker → **tier-1 OK
after ~20s** (`1.1.0-hanaso47-r01 @ 5db05bc9 ok:true`) → tier-2a OK
(local ingress, real SNI) → tier-2b OK (public self-probe) →
`REPORT: APPLIED 1.1.0-hanaso47-r01 @ 5db05bc9` (23:57:06 UTC, zero
downtime — the previous image kept for rollback). Pre/post data counts
identical (lessons=104, station_progress=337, kana_srs_cards=86).

**production-verify** run 51203067462 → **PUBLIC OK after 10s**
(`https://hanaso.ir/api/health` = 1.1.0-hanaso47-r01 @ 5db05bc9, ok:true).

**The real-browser QA on https://hanaso.ir** (Chromium 390×844, learner
`qa_v47` registered through the real UI — every claim a DOM/API fact):

- **CP-1 (Session)** — the owner's exact scenario re-run: station walked
  to completion → «پایان درس و بازگشت به مسیر» → journey header shows
  «حساب» + «تنظیمات» (never the guest «ورود») while
  `/api/auth/status` = authenticated:true, activeSessions:1.
  (p47-cp1-journey-header.png)
- **CP-2 (sound)** — the dialogue player's play() resolves (button →
  «توقف موقت», zero page errors); the live service worker is
  `hanaso-pwa-v5` with the range guard; a cold **ranged** media request
  through the page answers **HTTP 206 `bytes 0-20244/20245`** — on the
  re-cast Sora line itself (20245 bytes = the regenerated file). The
  old failure (`TypeError: Failed to fetch` on ranged reads) is gone.
- **CP-3 (RTL)** — the transcript's Japanese carries its own isolation:
  `こんにちは` renders inside `<bdi dir="ltr" lang="ja">` (the one bidi
  engine), mixed fa/ja lines render correctly on the dialogue + teaching
  surfaces.
- **CP-4 (Final Gate)** — the instant-feedback door live: the grade
  action on the REPLACED item `ex-fm01-v3-m5-1` (the polite-denial
  transfer) answers `{correct:true|false, correctLabel:"わたしは
  にほんじんでは ありません。", explainFa}`; the production content DB
  carries ZERO speaker-identify / listen-who-asked / reaction-recall
  items (count=0 across every content jsonb); the replacements are
  concept-transfer (response-select) items.
- **CP-5 (goal law)** — the goal set through the in-home editor (5);
  the card reads **«۰ از ۵ پاسخ»** (the cleared-items format, not the
  raw press count). Honest scope note: the full press-cycle e2e
  (dedupe + in-loop Again never counts — «۲ از ۵» with 5 raw presses)
  was executed and DB-verified on the QA world at mission time
  (qa_cp5); on production it was not re-run — review cards require
  walking the full 12-step writing station (from-memory strokes).
- **CP-6 (seal)** — dark-mode pixel check on the live completion card:
  every sampled point OUTSIDE the seal disc (all four corners + edge
  midpoints + far outside) reads EXACTLY the card color rgb(23,33,44) —
  diff 0, no dark rectangle behind the stamp; light mode unchanged.
  (p47-cp6-seal-dark.png / p47-cp6-seal-light.png)
- **CP-7 (buttons)** — the hero CTA live in BOTH themes: light carries
  the shu inset edge `rgb(194,64,28) 0 -3px inset` + the 4px letterpress
  `rgba(18,37,58,.25)`; dark carries the RE-INKED black offset
  `rgba(0,0,0,.5)` (the reason dark buttons previously read flat).
  (p47-cp7-hero-light.png / p47-cp7-hero-dark.png)

Production serves `1.1.0-hanaso47-r01` — the FINAL QUALITY mission is
live on https://hanaso.ir.
