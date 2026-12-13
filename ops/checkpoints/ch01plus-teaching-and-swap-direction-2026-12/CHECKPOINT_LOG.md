# CHECKPOINT LOG — CH01+ FINAL-TEACHING + SWAP DIRECTION 2026-12

## CP-1 · 2026-12-14 ~20:30 — all three parts implemented + unit-green

1. §۱ CONTENT — the official Content Studio pipeline now supports the kana
   expansion chapter: extract-chapter/generate-pack take
   `--chapter kana-expansion-01` (studio dir ops/content-studio/ch01plus, pack
   HANASO-CHAPTER-01-PLUS-CONTENT-PACK.md); validate-pack selects its baseline
   from the pack's own chapter binding; the kana-type renderer field contracts
   (kana-listening/rule-listening audio, kana-decode promptJa) match the
   shipped app behavior.
   - The teaching-text review: the FULL Persian prose of all 28 stations +
     chapter meta + dialogue was extracted and read line-by-line; every
     suspect claim was then verified against the source files and the exercise
     bank (a dedicated verification pass). 24 genuine errors fixed
     conservatively — vocabulary, Japanese examples and readings preserved:
     the corrupted mixed-script かぞکُ (Persian ک inside a Japanese word, ×2),
     the katakana-row objective showing hiragana ぎ, wrong counts (چهار→پنج
     کارت with the missing ガ; ۴۶+ん double count; بستهٔ پنجم→چهارم), false
     chōonpu claims (ドア has no ー), ミュージック's «دو سوکوئون» (it has one
     ッ), the nonexistent word てんぽう «آب‌وهوا» replaced with real しんぽ
     «پیشرفت» (options/feedback rebuilt consistently), the garbled
     «テと テسوتو» option, ァ mislabeled «آی»→«آ کوچک», the unexercised キ/シ
     objective claim, broken Persian («هر روزِ ژاپنِ زندگی می‌کند»,
     «نقطهٔ خط خواندن»), ヴァ «وا»→«وَ», and Japanese 、 / （ normalization in
     Persian prose. Full table:
     ops/content-studio/ch01plus/pack/REVISIONS-FINAL-TEACHING.md.
   - Registry + prerequisites unchanged by design; digests rebuilt and
     re-bound: sourceDigest 8aac91c1…, registryDigest dc0b2658, payloadDigest
     ab0d09ad…. validate-pack: IMPORT-READY, payloadEqual=true, 0 errors /
     0 warnings (ch02 regression identical). The applied pack ships as
     HANASO-CHAPTER-01-PLUS-CONTENT-PACK-FINAL-TEACHING.md.
2. §۲ DIRECTION — the swap motion is now unmistakable and standard: 'out'
   slides the card fully OPAQUE to the thrown edge (LEFT throw → exit LEFT;
   RIGHT throw → exit RIGHT — the exit follows the finger); the 'in' phase
   PARKS the next card instantly OFF-SCREEN at the opposite entry edge
   (transition: none); 'idle' plays the entry slide (next enters from the
   RIGHT, previous re-enters from the LEFT). The opacity crossfade is GONE;
   durations/easing/rhythm unchanged (240/200/240, cubic-bezier(.2,.7,.3,1));
   prefers-reduced-motion honored (the swap jumps).
3. §۳ FIXED CONTROLS — the unified runner's motion is scoped to the embedded
   shell's CARD STAGE only ([data-all-swap] → [data-review-stage] via the
   REVIEW SWAP stylesheet block in globals.css); the outer wrapper
   (data-all-swap-stage) is a static container, so the rating buttons
   (دوباره/سخت/خوب/آسان) and every control stay put. The card engine shell
   gets the same choreography so every surface moves identically.
- Unit: writing-ux-restore.test.tsx 19 tests (engine mirror, static wrapper,
  stylesheet direction contract); full suite 1633/1633; typecheck/lint clean.

## CP-2 · 2026-12-14 ~21:00 — real-browser QA matrix + the skip-note fix

Dev-browser matrix (agent-browser, seeded 35-card session):
- Direction traces (rAF sampling of the computed stage transform): LEFT
  throw = exit 0→−736 (LEFT), park +736, entry +736→0 (from the RIGHT),
  opacity '1' in EVERY frame; RIGHT throw = the exact mirror; the wrapper
  transform 'none' in all 608 samples; rating button x constant 806.
- 3 LEFT + 2 RIGHT swipes on desktop/tablet/mobile — content/counter move
  forward and back exactly; four ratings POST + advance with the animation;
  refresh resumes the same card.
- FOUND + FIXED: the unanswered-skip toast mounted IN-FLOW and pushed the
  rating row +36px during a left-swipe skip. SkipNote is now a click-through
  absolute overlay (runner roots got `relative`); re-measured: the rating
  row's y stays exactly constant across all 275 sampled frames (15 note
  frames included). +3 regression tests (22 total in the file).
- Content QA on the dev server: all 24 fixes verified live on the station
  pages (12/12 stations PASS, old strings absent), the しんぽ exercise
  grades + its feedback ladder names the fixed word.

## CP-3 · 2026-12-14 ~22:25 — CI green, merged, deployed, production-verified

- CI failed once on prettier (the content-studio scripts) — fixed, then CI
  fully green on 554571c (format/lint/typecheck/tests/integration PG18/
  build/audit/smoke + compose smoke).
- PR #297 squash-merged → main 9a6375f. production-deploy run #13 published
  v1.1.0-hanaso37-r01; the VPS apply ABORTED AT THE DIGEST GATE (the racy
  CI image had overwritten the tag with a "main"-versioned build) — nothing
  changed, production stayed on hanaso36. Root-caused, racy image removed
  (disk 919M→2.0G), deploy re-dispatched race-free as r02 (run #14): new
  digest sha256:61f506b5…, smoke green, release v1.1.0-hanaso37-r02.
- VPS apply (admin terminal, no SSH): backups .env 20261213-221956.env +
  pg_dump hanaso-2026-12-13-22-20-00.dump (verified); migrate idempotent
  (102 stations seeded); staged swap; tier-1 OK (health =
  1.1.0-hanaso37-r02 @ 9a6375f); tier-2a OK (local ingress serves the
  commit). Rollback image hanaso36 kept.
- Production verification on https://hanaso.ir: health matches; a fresh QA
  user seeded; ALL fixed content strings live on stations 7/14/24/25 (old
  strings absent); the しんぽ round-trip + feedback ladder correct; the
  animation traces confirm the direction standard + fixed buttons on
  production (button x constant 806; wrapper never moves; opaque both ways).
  Screenshots: download/prod37-qa/ + download/anim-check/ + download/kxp-content-qa/.
