# N5-LESSON-02-INTEGRATION 2026-12 — CURRENT STATE

> Single source of truth for the mission «یکپارچه‌سازی، اعتبارسنجی و انتشار کامل
> محتوای درس دوم N5 در HANASO». Read this file first, then CHECKPOINT_LOG.md.

## Mission (short)

Take the owner-authored content file `N5-LESSON-02-AUTHORED-CONTENT.fa-FINAL.md`
(30 stations / 73 vocab / 2 new grammar clusters + the ね deepening / 6 expressions /
kanji 母・父 / 24-item exit-check bank) and integrate it as the REAL chapter
`n5-lesson-02` in the product: Lesson-Engine draft → validator → compile →
published content module → seed → CI → release → production (hanaso.ir) with
post-deploy verification. Content-first mission: reuse the existing engine code;
only documented, minimal engine gaps are closed (each with a written reason).

## Non-negotiables (from the mission brief)

- 30 station ids/order exactly as authored (`stn-l02-01-anchor` … `stn-l02-opt-drill`);
  the last three stay OPTIONAL (never mandatory prerequisites of the core path).
- No fake audio, no placeholder sounds, no dead play buttons. Stations 7 & 19 stay
  text/written-awareness activities (authored decision); the dialogue renders in
  the engine's honest silent-reading mode until real audio exists.
- One review identity per concept: vocab w/s cards, 2 grammar clusters
  (gr-l02-kono-n, gr-l02-kore-sore-are), 6 expressions, kanji kj-rec/kj-wri pairs;
  ね deepens fm01's `gr-desune` — NO new independent FSRS identity for ね.
- No untaught vocabulary/grammar in any graded surface (L-PREREQ-SURF + authored
  DAG, refined per the authored content's correction log).
- fm01 content is never duplicated; previous chapters must stay green.

## Baseline (CP0)

- Branch: `feat/n5-lesson-02-phase2-authoring` (from `origin/docs/n5-lesson-02-ai-handoff`
  = main d94f3874 + phase-1 plan + handoff brief). Production: 1.1.0-hanaso55-r01
  (f67c24b1 family), panel live, stack healthy.
- Inputs: phase-1 CurriculumPlan `content/lesson-engine/plans/n5-lesson-02.plan.yaml`
  (Gate P1 PASS), handoff brief `ops/ai-handoff/N5-LESSON-02-AI-AUTHORING-BRIEF.fa.md`,
  authored content file in `/home/z/my-project/upload/` (parsed to
  `scripts/l02-authored.json` — 30/30 stations parsed).
- Existing draft skeleton `content/lesson-engine/n5-lesson-02.yaml` (5-station
  TODO placeholder) is REPLACED by the full 30-station authoring (this mission).

## Engine gaps identified for closing (each documented in the run report)

1. `compile.ts` core detection only matched the `stn-opt` prefix → authored ids
   `stn-l02-opt-*` would compile as CORE. Fix: honor an explicit authoring-layer
   `optional` flag + the `-opt-` id segment (matches fm01's published convention).
2. `validation.ts` required every word to carry a dialogue lineRef — false for the
   ~45 words taught outside the dialogue (numbers, family tree, drinks…). The
   vocab-srs consumers already treat missing host lines as honest-absent. Fix:
   allow the EMPTY lineRef (an invalid ref still fails).
3. `dialogue-scene.tsx` wired placeholder `/poc-audio/*.wav` URLs for lines with
   no real assets → a broken play button + error banner per line. Fix: only real
   `/audio/dialogues/*` assets get audio refs; the rest ride the engine's native
   silent-reading mode (reading-estimate timing) under the existing honest note.
4. `server.ts isDraftChapter` keyed on file existence only → a PUBLISHED chapter
   with a co-located draft YAML would stay locked for every learner. Fix: a
   chapter registered in CHAPTERS is never a draft.
5. `levels.ts` L2 caps describe the fm01-era chapter (11 words / 26 core stations /
  14 lines / 115'): lesson-02 is the fuller booklet lesson (73 words / 27 core
  stations / 17 turns). Honest recalibration per the TASK-HANASO-21 precedent
  ("the cap describes reality, it does not compress it"), final numbers measured
  from the compiled output.

## Status

- [x] CP0 — baseline recorded, mission branch created
- [x] CP1 — deep study: engine types/validator/compile/seed/dialogue/review
      systems, fm01 published module, authored content parsed & reviewed (30/30)
- [x] CP2 — the full 30-station draft YAML (build-n5l02-yaml.py — 203 steps,
      134 interactions), dialogue.n5-lesson-02.yaml (17 turns, cast やまだ +
      chr-raji), voices.yaml raji slot (135Hz, all 4 pairs ≥3st + ≥2 axes),
      chr-raji manifest, the 5 documented engine gap fixes + 2 more (transfer
      rule-card lowering for C-type-structure; the teachesConcepts passthrough
      for fm01's gr-desune deepening; the intro lowers to the law's slide-1 body)
- [x] CP3 — draft validator 0 HARD; compile 0 HARD; EQA gates PASS with ZERO
      active errors (1 documented waiver — kana かぞく hostword, issue #330)
- [x] CP4 — chapter-l02.ts generated + registered in CHAPTERS; unit suite
      223 files / 2442 tests GREEN; integration suite 27 files / 141 passed +
      8 skipped on PG18; tsc clean; eslint clean; content-pack 18/18 (fm01
      od28 hostword かいしゃいん→いしゃ swap — an owner-approved word of the
      same optional station — kills the by-reading collision with lesson-02's
      registered 会社; pack + payload regenerated via the official extract →
      generate pipeline)
- [x] CP5 — COMPLETE (replacement agent, 2026-12-29): PR #331 squash-merged
      (main 627616af) + release 1.1.0-hanaso56-r01 applied (tier-1/2a/2b green);
      the post-deploy QA caught the CONTENT-080 runtime 404 (see CP5b) → PR #332
      squash-merged (main 86bcf1e7) + release 1.1.0-hanaso57-r01 applied and
      VERIFIED: journey 200 with all 30 stations in order, /learn index + the
      chapter page render, production-verify.yml PUBLIC OK.

## CP2-CP4 integration notes (the honest record)

- The authored station 23 was found REPLACED by a copy of station 02's
  visit-expression steps (the interrupted session's copy-paste bug); rewritten
  verbatim from the authored package (ごかぞくは なんにんですか — 1 expression
  target, 3 authored exercises).
- The authored card walls ride the compile's S-3 packet interleaver; the
  authored per-station exercise sets gained the per-packet d1 engagements the
  engine law requires (a1/a2 grid checks, x6b/c2b number checks, u2b/v2b
  polite-pair clozes — all derived from the authored tables/examples, each
  documented in the builder header).
- Kanji stations 26/27 exercises follow fm01's kj25 K6-compliant pattern (the
  target kanji rides the prompt; options are kana words / Persian meanings —
  the authored 父/母/人 distractor KANJI cannot legally appear).
- The number words' romaji follows the translit standard (おう→ou, えい→ee,
  ん→n); pronunciation-inventory.json regenerated (committed report in sync).
- Stations 7/19 (reading domain) + the dialogue ride the honest silent-reading
  mode; no fake audio anywhere; kj-wri rides the real KanjiVG-backed writing
  review (母.svg/父.svg vendored), the in-station stroke cards stay
  non-graded visual practice.

## Final state (2026-12-29 — mission complete)

- Production: **1.1.0-hanaso57-r01** @ 86bcf1e7 (digest sha256:8a87df4d…) —
  hanaso.ir serves it; n5-lesson-02 is LIVE: 30/30 stations on the journey
  endpoint (anchor available, the rest behind the authored prerequisite chain),
  the /learn index + the chapter page render, production-verify PUBLIC OK.
- Rollback anchor kept on the VPS: 627616af (r56).
- The one open content waiver (kana かぞく hostword, issue #330) is documented
  with its fix mission (TASK-HANASO-KANAHOSTWORD330) — out of scope here.
- Honest limitations: stations 7/19 are text/written-awareness activities (no
  audio assets — the dialogue rides silent-reading mode); kj-wri rides the
  existing KanjiVG-backed review; no real-device mobile/desktop visual pass
  was possible from the sandbox — verification was via the public HTTP
  surface + the CI compose smoke.
