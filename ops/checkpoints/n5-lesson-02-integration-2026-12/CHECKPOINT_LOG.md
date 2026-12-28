# N5-LESSON-02-INTEGRATION 2026-12 — CHECKPOINT LOG

## CP0 — baseline (2026-12-28)

- Mission branch `feat/n5-lesson-02-phase2-authoring` created from
  `origin/docs/n5-lesson-02-ai-handoff` (2bd8fb63 = main d94f3874 + phase-1 plan
  ae08d891 + protected extraction report 2ed38c7f + the AI-authoring brief).
  Local main fast-forwarded to d94f3874; `core.fileMode false` set (the sandbox
  had 2376 mode-only "modifications" — content-identical, no real diff).
- Recon complete: lesson-engine (types/validate/compile/seed-curriculum),
  runtime curriculum (content registry, validation, journey, knowledge
  registry), dialogue module (schema/loader/bundle/audio manifest), FSRS
  integration + item-registry, grammar/kanji/idiom review resolves, levels,
  fm01 published module + fm01 dialogue YAML + audio sidecar, character
  registry + voices.yaml, mastery gate path.
- Authored content parsed (30/30 stations) to `scripts/l02-authored.json`
  via `scripts/parse-l02-authored.py`; every station reviewed in detail.
- Key architecture decisions recorded (see CURRENT_STATE):
  grammar = 2 clusters + ね-as-deepening (no new identity, per the mission law);
  stations 7/19 = text/written-awareness (authored honesty); cast: あんどう →
  やまだ (the owner-reviewed fm01 law) + NEW chr-raji (Kim-precedent placeholder
  manifest, provisional voice slot for the future audio task — no audio files
  in this mission); exit check A+B (24 items) → the engine mastery bank with
  chapter-specific M1..M5 labels and the authored remediation map.
- No code changed yet. Nothing published.

## CP2-CP4 — authoring, validation, the published module, full-suite green (2026-12-29)

- Draft authored: 30 stations (27 core + 3 optional islands), 203 steps,
  134 interactions, 73 vocab identities, 2 grammar clusters + ね as gr-desune
  deepening (no new identity), 6 expressions, kanji 母/父 (kj-6bcd/kj-7236 —
  the REAL system ids, kj-rec/kj-wri facets on the same identities), the
  24-item exit-check bank (forms A+B) with the authored remediation map.
- EQA: PASS — 0 active errors (was 32 at session start); 1 documented waiver
  (kana-expansion かぞく hostword × lesson-02's 家族, issue #330, fix mission
  TASK-HANASO-KANAHOSTWORD330); review items are the pre-existing kana 行
  wrap-title warnings (EQA-9 human-review class).
- Content fixes during integration (all derived from the authored package or
  engine law, each documented in the builder): station 23's copy-paste bug
  (station 02's steps had replaced the family-size content), per-packet d1
  engagements (a1/a2, x6b, c2b, u2b/v2b), K6-compliant kanji options, kana-only
  feedback in vocab stations (the kanji glosses were never authored), the
  romaji standard fixes (11 words), keyless F1/F2 rewrites where the authored
  hint leaked the key.
- fm01: ONE word of the optional jobs recognition station (od28) swapped
  かいしゃいん → いしゃ (both owner-approved words of that station's authored
  set) — kills the EQA-8 by-reading collision with lesson-02's registered
  会社（かいしゃ）; the ch02 content pack + export payload regenerated through
  the official extract → generate pipeline (pack tests 18/18).
- Engine changes (all documented additive): feedbackWrong2Fa (the W-E5 second
  rung), focusLineRefs, surfaceInLine + noteFa on vocab items, grammar
  lineRefs, mastery targetConcept, the optional flag, expressionTargetIds,
  vocabTargetIds cap 8→14 (the number system + the family-tree reference
  packet), teachesConcepts; the S-3 packet interleaver; the transfer-domain
  rule-card lowering; the intro's law-slot body; sparse-surface guards in the
  knowledge registry.
- Tests: unit 223 files / 2442 tests GREEN; integration 27 files / 141+8 on
  PG18; tsc clean; eslint clean. The contract-count updates (course order,
  reveal, seed counts 5 chars / 46 lines / 122 lessons, h21 121 stations,
  kanji registry + kj-6bcd/kj-7236, R10 authoring-mirror exemption, R15
  keylessness, pronunciation report) are the authored reality pins.
