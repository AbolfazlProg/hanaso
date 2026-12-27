# CURRENT STATE — N5 Lesson 02 Extraction & Station Architecture (2026-12-28)

> Single source of truth for the owner mission «استخراج درس بعدی و طراحی معماری
> ایستگاه‌های آموزشی». If a session is interrupted, read THIS file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short) — checkpoint order

- **CP0** THIS FILE + branch `feat/n5-lesson-02-curriculum-plan` from main @
  `d94f3874` + first commit/push. (No existing content is rewritten or deleted.)
- **CP1** Identify the next lesson from repo evidence: which booklet lesson is
  NOT yet built; find its source in the owner's uploaded booklet; use
  `HANASO-PEDAGOGICAL-STANDARD.md` + Teaching Framework.
- **CP2** Complete extraction of the lesson from the booklet (every concept,
  vocab item, grammar pattern, expression, dialogue line, appendix table,
  counting rules, images-as-content) — with per-item source location.
- **CP3** Professional station design: number of stations decided by real
  content volume; each station = title + objective + contents + prerequisites
  + assigned items + exercise needs (type/count/NOT invented content).
- **CP4** Full prerequisite/dependency graph; nothing used before its
  prerequisite is taught; no cycles; check against prior chapters (fm01).
- **CP5** Mission boundary: NO phase-2 authoring (no teaching prose, no
  examples authored, no exercises authored) — only structure + type/count/goal
  of the exercises that phase 2 must produce.
- **CP6** Three independent reviews: (۱) extraction fidelity vs the booklet,
  (۲) pedagogical design soundness, (۳) final independent audit
  (missing prereqs, duplicates, unbalanced division, untaught-concept usage,
  HANASO-standard compliance).
- **CP7** Final delivery: extraction list + proposed Lesson structure + final
  station count + per-station spec + prerequisites + dependency graph +
  booklet-to-station distribution map + exercise map + three review reports +
  ambiguities list. Saved per the repo schema (CurriculumPlan YAML in
  `apps/web/content/lesson-engine/plans/`), Gate P1 run, final commit/push,
  SHA announced. **Nothing published to production; no existing content
  changed.**

## Facts established at CP0 (evidence)

- Repo main @ `d94f3874` (mc-optimize mission complete). Working tree was
  clean after `core.fileMode false` (only mode-bit noise from the sandbox —
  no content changes were pending).
- Lesson engine content: `n5-lesson-01.yaml` (booklet lesson 1 — the REBUILD
  of published chapter `first-meeting-01`, complete), `n5-lesson-02.yaml`
  (booklet lesson 2 — an auto-generated SKELETON with `TODO:` objectives,
  `TODO` meanings, `needs_review` flags — never planned, never authored).
- Plans (phase 1): ONLY `first-meeting-01.plan.yaml` (P1 green) +
  `first-meeting-01-kanji-pilot.plan.yaml`. **No plan exists for booklet
  lesson 2.**
- Runtime curriculum content (`apps/web/src/modules/curriculum/content/`):
  kana-foundation-01 + kana-expansion + fm01 — the only N5 dialogue chapter
  is `first-meeting-01` (= booklet lesson 1). No chapter for booklet lesson 2.
- `docs/lesson-engine/GAP-ANALYSIS.md` §۳.5 is EXPLICIT: «فصل ۰۲ در محصول
  موجود است؛ «فصل دوم مأموریت» = **درس بعدی جزوهٔ N5 (درس ۲ «この人は誰ですか» → فصل ۰۳
  draft)** که فقط اسکلت است و منتشر نمی‌شود.»
- Owner booklet uploaded: `HANASO-OWNER-EDUCATIONAL-NOTES-COMPLETE.fa.md`
  (15 lessons; lesson 2 spans lines 702–1341; source: N5-02.pdf).

## Next step

MISSION COMPLETE — phase 1 delivered. Phase 2 (station authoring) starts only
with the owner's go, on THIS plan (Gate P2 checks fidelity to it).

## Status

**COMPLETE (2026-12-28)** — deliverables:
- `apps/web/content/lesson-engine/plans/n5-lesson-02.plan.yaml` — the
  CurriculumPlan (17 dialogue turns, 73 vocab, 3 grammar, 6 expressions, 2 kanji,
  30 stations) — **GATE P1 PASS** (HARD 0; SOFT 2 both justified in notes).
- `ops/checkpoints/n5-lesson-02-extraction-2026-12/FINAL-REPORT.md` — the full
  mission report (10 required sections).
- `evidence/` — review-1 fidelity (130 checks PASS), review-2+3 design+audit
  (PASS), gate-P1 report.
- Nothing published; no existing content changed; branch only.
