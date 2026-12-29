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

## CP5 — the replacement-agent recovery + the release unblock (2026-12-29)

- The authoring session was interrupted right after PR #331 opened; the
  replacement agent recovered the full state (this file + CURRENT_STATE +
  the branch) and found the ONLY blocker: CI's `pnpm format:check` step
  failed on 7 files (run 52347369855, step 8) — the authored work itself was
  never red.
- Format fix (formatting-only, zero semantic change): prettier --write on
  the 7 files — check-l02-romaji.ts, publish-n5l02.ts,
  chapter-fm01.v3.stations.ts, chapter-l02.ts (the generated module's JSON
  blob re-serialized as a TS object literal — same object), compile.ts,
  the ai-handoff brief md (table padding), pronunciation-inventory.json.
  This matches the repo's existing convention (main's inventory file is
  prettier-formatted while its generator emits indent-1 — format-after-
  generate is the established step).
- Independent QA re-run by the replacement agent (not trusting the previous
  session's records): validator --product PASS (0 HARD / 3 calibrated SOFT);
  compile-check COMPILED (30 stations / 158 exercises / 73 words / grammar 2 /
  units 6); new scripts/lesson-engine/qa-n5l02-matrix.ts — 30/30 station
  slugs in the authored order, 27 core + 3 islands (islands never a
  prerequisite of any core station), 365 blocks / 134 exercise blocks, all
  slugs unique, kanji kj-6bcd/kj-7236, grammar exactly gr-l02-kono-n +
  gr-l02-kore-sore-are with ね as gr-desune deepening (teachesConcepts),
  146 word fsrs w/s ids all unique, dialogue slug wired, no fake audio
  refs (the dialogue YAML's honest AUDIO header + silent-reading mode).
  The two booklet sentences そのひとは わたしの ちちです / あの かばんは
  きれいです appear ONLY in non-graded scene cards — the station-13 card
  explicitly defers their analysis to after stations 16/17 (where ちち and
  きれい are taught); no graded surface uses an untaught word (scan of
  stations 1–10 found zero pointing-word usage in exercises).
- Local suite re-verified on the formatted tree: format:check PASS · tsc
  clean · eslint clean · unit 223 files / 2442 tests PASS · EQA gates PASS.
  Integration (PG18) re-rides CI (no docker in this sandbox).

## CP5b — the production incident + the runtime-gate fix (2026-12-29)

- r56 (1.1.0-hanaso56-r01 @ 627616af) applied clean (tier-1/2a/2b all green,
  rollback anchor kept) — but the post-deploy production QA found the real
  gap: /api/curriculum/journey?chapter=n5-lesson-02 404'd with
  «chapter n5-lesson-02 failed content validation (2 violations)» — CONTENT-080
  (knowledge stations anchor to dialogue lines) flagged stn-l02-02-visit-expr
  (vocab) and stn-l02-15-grammar-ne (grammar): BOTH compiled with lineRefs: [].
- Root cause chain: the builder never anchored those two stations' display
  cards (station lineRefs derive ONLY from step-card lineRefs — compile.ts:222);
  the draft validator, compile-check, EQA, unit and integration suites were
  all green because NONE of them walks the runtime gate
  (loadChapterBundle → validateChapter + validateChapterAgainstDialogue) for
  the n5-lesson-02 chapter — the per-chapter validation tests existed for
  kana-foundation/kana-expansion/fm01 only. A test gap, not an engine bug.
- Fix (content + test, no engine change): three honest anchors in
  build-n5l02-yaml.py — the visit-chain card → L(1) (ごめんください، the chain
  opening), the e5 exit card → L(9) (おじゃまします، the entry moment), the
  ね pattern card → L(13) (きれいですね، the dialogue's ね anchor); draft +
  published module regenerated through the official builder → publisher
  pipeline (the net module diff = 8 lines); the runtime-gate regression test
  added (every PUBLISHED chapter must pass the full loadChapterBundle
  validation — the exact path the journey page walks) + the missing
  n5-lesson-02 per-chapter contract block (validation + the authored shape:
  27 core + 3 islands, 73 words, 2 clusters, 6 expressions, 17 turns, ね =
  gr-desune deepening, the two stations' lineRefs pinned).
- Local re-verification: format:check PASS · tsc clean · eslint clean · unit
  223 files / 2445 tests PASS (2442 + the 3 new) · EQA 57/57 PASS · validator
  0 HARD · compile-check COMPILED ✓ · loadChapterBundle green for ALL 4
  published chapters (the qa loop run before the test landed it).
- Next: PR → CI → release v1.1.0-hanaso57-r01 → VPS apply → production
  verify (journey endpoint + the station walk).

## CP5c — MISSION COMPLETE (2026-12-29)

- PR #332 (CP5b) CI green (pull_request run 52488787818: verify + compose-smoke
  both success after the add/add fallout from the #331 squash was resolved by
  rebasing the fix branch onto main 627616af), squash-merged → main 86bcf1e7.
- Release v1.1.0-hanaso57-r01 (run 52490307613, digest sha256:8a87df4d…) +
  VPS apply (worktree /tmp/hanaso-apply @ 86bcf1e7): tier-1 OK, tier-2a OK,
  tier-2b OK — https://hanaso.ir serves 86bcf1e7.
- PRODUCTION VERIFIED (the mission's final QA):
  · /api/curriculum/journey?chapter=n5-lesson-02 → HTTP 200 with ALL 30
    stations in the authored order (stn-l02-01-anchor available, the rest
    locked behind the authored chain — the honest fresh-learner state);
  · /learn + /learn/n5-lesson-02 → HTTP 200, chapter renders
    (この人は誰ですか);
  · production-verify.yml run 52491279081 → PUBLIC OK;
  · the r56 404 is closed.
