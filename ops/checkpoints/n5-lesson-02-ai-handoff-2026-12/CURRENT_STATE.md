# CURRENT STATE — N5 Lesson 02 AI-Authoring Handoff Brief (2026-12-28)

> Single source of truth for the owner mission «تهیه سند تخصصی تحویل درس ۲ به
> هوش مصنوعی دوم». If a session is interrupted, read THIS file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short) — checkpoint order

- **CP0** THIS FILE + branch `docs/n5-lesson-02-ai-handoff` (from
  `2ed38c7f` on `feat/n5-lesson-02-curriculum-plan` — PROTECTED, untouched) +
  first commit/push BEFORE any change.
- **CP1** Extract everything about booklet lesson 2 「この人は誰ですか」 from
  the REAL project sources: `plans/n5-lesson-02.plan.yaml` (30-station plan,
  Gate P1 PASS), the extraction mission's `FINAL-REPORT.md`, the owner booklet
  (lines 702–1341, N5-02.pdf pp. 1–17), `HANASO-PEDAGOGICAL-STANDARD.md`,
  the Teaching-Framework contracts (instructional design contract + lesson
  engine requirements + two-phase pipeline + agent production guide),
  CurriculumPlan schema (`plan-types.ts`), level policy, and the fm01
  prior-knowledge baseline.
- **CP2** Author ONE fully self-contained Persian Markdown brief at
  `ops/ai-handoff/N5-LESSON-02-AI-AUTHORING-BRIEF.fa.md` containing all 14
  mandatory sections (lesson intro/goal, full booklet extraction with page
  refs, 17-turn dialogue, all 73 vocab with source info, 3 grammar patterns,
  kanji 母/父 + teaching conditions, full specs of all 30 stations, behavioral
  objectives, dependency graph + prerequisites, booklet→station distribution,
  existing + needed exercises, real booklet ambiguities, HANASO standard rules,
  acceptance criteria + QC). No reliance on links/paths as content substitute.
- **CP3** The brief grants AI #2 professional authoring freedom WITH the
  owner's explicit constraints (no deleting/distorting booklet content,
  booklet-vs-supplementary separation, natural N5 Japanese, no hidden
  prerequisites, no station without objective, no exercise without purpose,
  station-count/DAG change only with documented educational reason + revised
  DAG, HANASO standard compliance, no rote memorization).
- **CP4** The brief pins AI #2's output contract (per-station complete content,
  explanations, Japanese examples + Persian translation, guided + independent
  exercises, correct answers + reasons, wrong-answer feedback, prerequisites +
  inter-station links, FSRS review content, change report vs initial plan,
  final QC report) in a form mappable to the real CurriculumPlan/EngineChapter
  schema — but WITHOUT registering anything in the product engine or publishing.
- **CP5** Three independent reviews BEFORE delivery: (۱) source fidelity,
  (۲) instruction sufficiency for AI #2, (۳) architectural coherence with the
  accepted plan. Deficiencies recorded explicitly, no guessing.
- **FINAL** Commit + push (independent), report SHA, give the owner the file.

## Hard boundaries (owner's emphasis)

- The phase-2 station teaching content is NOT authored in this mission.
- No changes to Production, main, or the teaching engine — additive docs only.
- The single deliverable = the standalone Markdown brief, committed and pushed.

## Facts established at CP0 (evidence)

- Branch base `2ed38c7f` = head of `feat/n5-lesson-02-curriculum-plan`
  (extraction mission COMPLETE: plan Gate P1 PASS HARD 0 / SOFT 2 justified;
  3 reviews PASS). Remote in sync; working tree clean.
- Plan contents verified mechanically: 73 vocab · 3 grammar · 6 expressions ·
  17 dialogue turns · 2 kanji (母/父) · 30 stations · 15 notes.
- Owner booklet located at `upload/HANASO-OWNER-EDUCATIONAL-NOTES-COMPLETE.fa.md`
  (lesson 2 = lines 702–1341; source N5-02.pdf, 17 booklet pages).
- fm01 baseline (prior knowledge) verified from `chapter-fm01.items.ts`:
  11 vocab + 6 grammar + 8 expressions + 2 kanji (人/国) + 3 idioms.

## Next step

MISSION COMPLETE — the deliverable is ready for the owner to hand to AI #2.

## Status

**COMPLETE (2026-12-28)** — deliverables:

- `ops/ai-handoff/N5-LESSON-02-AI-AUTHORING-BRIEF.fa.md` — the fully
  self-contained Persian AI-authoring brief: 17 sections + 2 appendices
  (all 14 mandatory items + CP3 freedoms/constraints + CP4 output contract),
  covering the complete 17-turn dialogue, all 73 vocab with source info, the
  3 grammar patterns with the booklet's full rule text and examples, kanji
  母/父 + teaching conditions, full specs of all 30 stations, behavioral
  objectives, the dependency graph + fm01 baseline, the booklet→station
  distribution map, the exercise map (the one booklet exercise + per-station
  type/count/goal), 10 documented ambiguities, the HANASO standard rules in
  full, and acceptance/QC checklists.
- `evidence/review1-fidelity.md` — mechanical review: **458 checks PASS / 0
  FAIL** (2 real gaps found & fixed before pass: chrk-* IDs, verbatim
  patternJa).
- `evidence/review2-sufficiency.md` — 14 mandatory items → all sections
  complete; CP3/CP4 present; self-containment verified. **PASS**
- `evidence/review3-architecture.md` — 30/30 stations, orders 1..30, DAG
  acyclic, no duplicate ids; 2 minor source-doc inconsistencies honestly
  recorded (FINAL-REPORT count-table misses the ね row; plan header comment
  arithmetic) — no effect on the brief. **PASS**
- Nothing published; no engine/production change; branch only. The 30-station
  plan and commit 2ed38c7f untouched.
