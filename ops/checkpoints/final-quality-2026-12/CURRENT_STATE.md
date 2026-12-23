# FINAL QUALITY MISSION — CURRENT STATE (2026-12-22)

> Single source of truth for the educational-quality / audio / auth / UX
> mission (owner order 2026-12-22). If a session is interrupted, read THIS
> file first, then CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short) — priority order

1. CP-1 The unwanted-logout illusion in the header (CRITICAL)
2. CP-2 Audio playback chain + the Sora voice
3. CP-3 RTL of mixed fa/ja/en text in the early lessons
4. CP-4 The Final Chapter Gate (concept-based + instant feedback)
5. CP-5 The daily-goal counting law
6. CP-6 The station-completion seal's dark backdrop
7. CP-7 Button & colour design-system quality
8. CP-8 Final audit + regression + PR + release

## Baseline (CP-0 audit, 2026-12-22)

- Branch: `fix/final-quality` from main @ 054151e5 (release
  `1.1.0-hanaso46-r01` — the FINAL UX PASS; production hanaso.ir healthy,
  verified live). Unit 1948 / integration 126 at that head.
- Fresh PG18 QA world rebuilt (migrate + seed + seed:curriculum), QA account
  `qa_mission3` registered through the real API, real UI login performed.

## Root causes found (each REPRODUCED live, not assumed)

### CP-1 — the "logged out" illusion: CONFIRMED, code truth found

- Real UI flow (login → walk `stn-kana-01-orientation` to completion → the
  app's own «پایان درس و بازگشت به مسیر» → journey): the header shows
  **«ورود» (the guest login door)** while `/api/auth/status` answers
  `authenticated: true` — the session is intact. Reproduced and re-verified
  after a full reload.
- ROOT CAUSE: `app/learn/[chapter]/journey/page.tsx:96` renders
  `<SiteNav active="learn" reviewDueCount={…} />` **without** the resolved
  `accountHref/accountLabel` (the locked branch at line 62 DOES pass them) —
  so `AuthNavLink` falls back to the guest LogIn icon on the page every
  learner lands on after finishing a lesson.
- Secondary gaps: no settings door in the mobile header (the gear is
  md+ only); `not-found.tsx` also renders the guest door unconditionally.

### CP-2 — audio: CONFIRMED, a service-worker root cause + a voice issue

- Production audio assets verified present with correct MIME (m4a 200
  `audio/mp4`, opus 200 `audio/ogg`, HEAD+Range 206) — the files are NOT
  missing.
- REPRODUCED on the live app (fresh browser): the dialogue player's
  `play()` promise NEVER settles; a cold-cache **ranged** media request
  (`Range: bytes=0-`) through the service worker fails with
  `TypeError: Failed to fetch`.
- ROOT CAUSE (sw.js `staleWhileRevalidate`): `fetch(req)` on a range request
  answers **206**; `fresh.ok` is true for 2xx so the handler calls
  `cache.put(req, fresh.clone())` — **`Cache.put` rejects 206 partial
  responses** → the catch turns the whole network branch into `null` → the
  handler returns `Response.error()` → the media element sees a network
  error. A warm plain fetch (200) masks the bug, which is why the prepare
  flow QA passed while real players (always ranged) fail.
- Sora's voice: the character's lines are VOICEVOX-generated; the audit of
  the voice assignment (speaker id / speed / pauses) is part of CP-2 — the
  files exist, so this is a regeneration task with a different speaker, not
  a player bug.

### CP-4 — Final Gate: content + UX confirmed

- The ACTIVE kana-chapter gate bank (25 items M1..M5) is concept-based
  (recognition / decode / listening) — compliant.
- The ACTIVE fm01 v3 gate bank contains the forbidden patterns:
  `ex-fm01-v3-m5-1` (type `speaker-identify` — «گوینده کیست؟ سورا/یامادا/
  میکی»), `ex-fm01-v3-m4-2` (listen-who-asked), `ex-fm01-v3-m5-2`
  (recall Yamada's exact reaction) — memorization of the dialogue.
- The gate UI (`components/curriculum/mastery-gate.tsx`) shows feedback ONLY
  after submitting ALL answers; the pass verdict gates the next chapter
  (`chapterAccessStatus` requires the prerequisite chapter `understood`).

### CP-5 — daily goal: CONFIRMED logic bug

- `components/dashboard/goal-card.tsx` reads `activity.todayReviews` — the
  count of ALL review events today (every Again/Hard/Good/Easy button
  press), not the owner's law (unique primary items whose post-review due
  leaves the local day's review loop).

### CP-6 — seal: the dark rectangle behind the stamp

- The seal SVG itself has no rectangle; the celebration card is
  `bg-card` (dark in dark mode) and the seal's square frame shows it as a
  dark rectangle behind the round vermilion stamp. To be verified visually
  (VLM on QA screenshots) and fixed at the design-system level.

### CP-7 — buttons: flat/low-affordance states

- Primary/secondary/ghost/disabled states need a design-system pass
  (shared button module + tokens), plus the accent liveliness the owner
  asked for (harmonized with the seal's vermilion).

## Test data policy

QA users may be reset/re-seeded; production data untouched; official release
path only (GitHub Actions → GHCR → HTTPS apply); no SSH; VOICEVOX generation
only in the sandbox/CI.

## CP-1 status (2026-12-22) — DONE

- SiteNav resolves the account door itself (async server component); the
  mobile header gained the settings gear; the icon law is honest. The
  owner's scenario re-run live: the journey header shows «حساب» after a
  station completes. Unit 1952/1952 · typecheck/eslint/prettier green.

## CP-2 status (2026-12-22) — DONE

- sw.js v5: ranged media never cached, cold cache passes through (206
  native), warm full entries answer ranged reads; the Sora re-cast with
  猫使アル at natural pacing (9 lines regenerated, measured selection).
- Cold-SW Chromium QA: play() resolves, lines advance, native 206s.

## CP-3 status (2026-12-22) — DONE

- Every authored mixed-text surface (gate prompt, exercise prompt/reveal,
  station copy, card notes) renders through the one bidi engine; structural
  tests pin the law; live DOM + VLM verification passed.

## CP-4 status (2026-12-22) — DONE

- The gate: concept-transfer items (speaker-identify/reaction-recall
  replaced), GATE-NO-TRIVIA validator, instant per-question feedback (the
  grade action + the feedback panel), and the core-complete unlock law. The
  ch02 pack regenerated.

## CP-5 status (2026-12-23) — DONE

- THE DAILY-GOAL COUNTING LAW: the counter is TODAY's UNIQUE primary items
  whose post-review due LEFT the local day's review loop — a rating that
  keeps the item inside today's loop (Again, a short Hard step) never
  advances the goal, and one item counts once however often it was rated
  today (dedupe on the queue identity: the kana dimension and the vocab
  facet are NOT identity). Derived on read under the learner's tz; the raw
  press count stays a separate honest number (`todayReviews` — the
  no-goal reminder's quiet-day law, so a day of pure Again loops is real
  work, never «quiet»).
- Implementation: the activity store's union read now carries each revlog
  row's primary-item identity + `due_after`; the resolver derives
  `todayGoalItems`; the goal card and the reminder both ride the law.
- In-memory twins: every engine store's activity reader now reports
  `{at, itemKey, dueAfter}` rows (the same two facts the Pg read carries).
- Tests: unit 1972/1972 · PG18 integration 127 passed (the new CP-5 spec
  pins the law against the real union read: dedupe + in-loop Again never
  counts) · typecheck/eslint/prettier green.
- REAL browser e2e (`qa_cp5`, 390×844): goal 5 set through the in-home
  editor; 5 real engine presses seeded (two words graduated out of today +
  one Again that stayed in the loop — 5 revlog rows in the DB) → the card
  shows **«۲ از ۵ پاسخ»** with the bar at 40% — NOT the raw 5 the old
  counter would have shown («۵ از ۵» — a false «goal reached»).

## CP-6 status (2026-12-23) — DONE

- THE DARK RECTANGLE, root-caused and killed: it was NOT the card — it was
  the seal's own paper-fiber GRAIN layer. `feTurbulence` paints its whole
  filter region (a SQUARE, ~167px, unclipped by the source circle), and its
  feColorMatrix emits warm paper at up to 35% alpha — invisible on the
  light card (paper on paper), but on the dark card a lighter navy square
  behind the round stamp (reproduced: pixels (44,53,63) vs card (23,33,44)
  at the art corners; VLM: «a dark gray square behind the stamp», 4/10).
  Fix: the grain circle is now `clip-path`ed to the seal disc.
- The seal's carved face is now THEME-STABLE ART: the glyphs/rings/chips/
  shimmer rode `var(--color-paper)`, which the dark palette re-inks to
  #0f151d — navy strokes on vermilion (the muddy carving VLM noted). New
  `--color-seal-paper: #faf7ef` (tokens.css, runtime palette) — the dark
  palette deliberately does NOT override it (documented in appearance.css).
- Laws pinned by tests (S7: the grain always carries the clip; S8: the seal
  art uses --color-seal-paper, never --color-paper, and the dark block has
  no --color-seal-paper declaration). Unit **1974/1974** · typecheck/eslint/
  prettier ✓ · build ✓.
- Re-verified live (server restarted on the new build): pixels outside the
  disc are exactly the card color in dark; VLM dark **8/10** (was 4/10,
  «no square/rectangle», cream 藍染 carving); light mode unchanged (8/10).
  Screenshots: m3-cp6-seal-before.png, m3-cp6-seal-after-dark.png,
  m3-cp6-seal-after-light.png.

## CP-7 status (2026-12-23) — DONE

- THE BUTTONS-STATES DESIGN-SYSTEM PASS (module + tokens, the audit's ask):
  - **primary**: the letterpress offset now rides a VERMILION UNDERSIDE
    (`--shadow-primary-rest/hover/active` = hard offset + a 3px `--color-shu`
    inset edge — the brand band's shu-edge motif, the accent liveliness the
    owner asked for, harmonized with the seal's vermilion) + full
    hover/press motion (lift on hover, press-in on active).
  - **secondary**: the line button gets the SAME offset affordance (the
    quieter `--shadow-line-*` letterpress), no longer a flat outline.
  - **ghost**: a visible-but-quiet hover wash (`ai/12`, was the invisible
    `ai/8`) + a press beat.
  - **disabled fills**: read «unavailable» — the token file's own
    disabled-chip surface (`surface-sunken` + faint ink), never a faded
    still-clickable look.
  - **the dark letterpress**: a new `--color-letterpress` ink token — the
    light navy-grey offset was INVISIBLE on ink-navy (the reason dark
    buttons read flat); the dark palette re-inks it black
    (`rgba(0,0,0,0.5)`), so the letterpress survives both themes.
- ADOPTION on the owner's daily path: the station-runner's ten hand-rolled
  primaries (continue, both completion CTAs, the replay/recovery links, the
  reply/scene/exercise actions), the settings save buttons and the home
  hero + review CTAs now ride the shared module (the module's letterpress
  was previously used by only 6 files while ~60 hand-rolled flat primaries
  shipped).
- Tests: 5 new state-law tests (primary states ride the tokens, secondary
  affordance, ghost wash, the disabled sunken surface, the structural
  token + dark re-ink pins). Unit **1979/1979** · typecheck/eslint/prettier
  ✓ · build ✓.
- Live verification: the hero renders the shu edge EXACTLY 3px (pixels
  rgb(194,64,28)) + the 4px letterpress; dark mode shows the BLACK re-inked
  letterpress (computed `rgba(0,0,0,.5)`); the migrated completion CTA is
  48px/extrabold with both cues. VLM: «a distinctive, tactile affordance
  that clearly signals pressable» — 8/10. Screenshots:
  m3-cp7-primary-light.png, m3-cp7-primary-dark.png, m3-cp7-completion-cta.png.

## CP-8 status (2026-12-23) — DONE (the mission complete)

- The full regression set GREEN at the final head: unit 1979/1979 · PG18
  integration 127 passed + 8 skipped · typecheck/eslint/prettier ✓ · build ✓
  · no migrations shipped.
- The integrated live audit **22/22** (light + dark, real app, the
  logged-in QA learner): CP-1 «حساب»+«تنظیمات» doors · CP-2 the station
  surface + the live `hanaso-pwa-v5` worker · CP-3 the bidi law · CP-4 the
  gate surface · CP-5 «۲ از ۵» (the law, 5 raw presses in the DB) · CP-6
  the clipped grain · CP-7 the letterpress + shu underside on the hero and
  the migrated settings save. Evidence: `download/m3-cp8-audit.json`.
- The mission's eight commits (CP-0 audit + one per fix CP + this final
  gate) ride `fix/final-quality`; the PR → main, then the official release
  path only (GHA → GHCR → verified manifest → VPS apply → verify).

## Mission summary (owner order 2026-12-22 → delivered 2026-12-23)

1. **CP-1** the unwanted-logout illusion — the header resolves the account
   door itself; the mobile settings gear at every size.
2. **CP-2** the audio chain — the ranged-media service-worker root cause
   fixed (v5) + the Sora voice re-cast at natural pacing.
3. **CP-3** RTL — every authored mixed-text surface rides the one bidi
   engine.
4. **CP-4** the Final Chapter Gate — concept-transfer items (no dialogue
   memorization), the GATE-NO-TRIVIA validator, instant per-question
   feedback, the core-complete unlock law.
5. **CP-5** the daily-goal counting law — unique primary items whose
   post-review due LEFT the local day's loop (the raw press count stays
   the quiet-day evidence).
6. **CP-6** the seal's dark rectangle — the unclipped feTurbulence grain
   (reproduced, pixel-measured, killed) + the theme-stable carving token.
7. **CP-7** the buttons — the states pass on the shared module + tokens
   (the vermilion underside, the line affordance, the disabled surface,
   the dark letterpress re-ink) + adoption on the owner's daily path.
8. **CP-8** this final audit + regression + PR.

## APPLIED — 2026-12-23 — production runs 1.1.0-hanaso47-r01 @ 5db05bc9

- https://hanaso.ir/api/health: `1.1.0-hanaso47-r01` @ `5db05bc9…`,
  ok:true — applied through the official No-SSH channel (ttyd owner
  terminal), digest gate VERIFIED (`sha256:643431b7…16f5b`), migrate
  ok (no SQL in r01), production-verify run 51203067462 **PUBLIC OK
  after 10s**.
- The registry race (ci.yml's docker job re-pushing the release SHA tag
  ~6 min after publish) was found BEFORE the apply, repaired by
  re-pointing the tag to the attested digest, and root-caused away by
  **PR #315** (CI now tags ci-<sha>).
- The real-browser QA on hanaso.ir (learner qa_v47) verified every
  mission surface: CP-1 the account door after a completed station,
  CP-2 play() + SW v5 + ranged 206 on the re-cast Sora file, CP-3 the
  bidi bdi/ltr/ja isolation, CP-4 the live grade action on the replaced
  gate item + zero forbidden items in the production DB, CP-5 «۰ از ۵
  پاسخ» (press-cycle proof lives on the QA world, noted honestly),
  CP-6 the pixel-exact seal in dark, CP-7 the letterpress + shu
  underside in both themes. Screenshots: download/p47-*.png.
- The mission is COMPLETE and LIVE. Nothing pending.
