# L02-QUALITY-REMEDIATION 2026-12 — CHECKPOINT LOG

## CP0 — recon (2026-12-29)

- Sandbox had been recycled: credentials re-stored under ~/.secrets (never in
  the repo), repo re-cloned at main 29a30006, deps installed.
- The mission's attached screenshot is NOT in this session's uploads; the
  reported page (/learn/n5-lesson-02/journey/stn-l02-02-visit-expr) was
  reproduced live on production with a dedicated QA account registered via the
  public signup API (`qa_l02_review`).
- Read: HANASO-PEDAGOGICAL-STANDARD v1.0.0, CONTENT-AUTHORING-WORKFLOW, the
  lesson-engine compile/validate path, fsrs/integration.ts (the enrollment
  law), vocab-srs eligibility/store, the review queue APIs.
- fm01 benchmark shape captured (31 stations: vocab-card → exercise → … →
  wrap-up; every word carries a dialogue lineRef + standalone audio; notes
  explain usage with a concrete example).
- Bidi: harness `scripts/lesson-engine/bidi-harness.ts` renders real chapter
  strings raw vs engine; a Range-based visual-order probe proved raw slots
  detach 。/neutrals from Japanese runs while engine output is correct.
- Review: production DB (read-only psql via the admin terminal) — 27/27
  lesson-01 station-02 completers hold vocab cards; lesson-02 station 02
  enrolled 5 chrk + 1 vocab for both the owner and the QA account; queue API
  + Review All + vocab/idiom surfaces render them.

## CP3 — content depth at the fm01 benchmark (branch fix/l02-quality-bidi-content)

- 0a0a6f02 content: 73/73 vocabulary notes deepened (avg 27.5 words; fm01 21.5); 47 authored
  examples with translations for the words taught outside the dialogue; taught-only law pinned.
  Corrections: おとうと/あに dialogue direction; にひゃく/にせん no longer presented as taught.
- 376d879b engine (additive): draft card titleFa/structure/examples/wrapUp → rule-card
  structureTable / example-set / wrap-up; titled scenes put the text in the body.
- 2dc3557c content: grammar stations 13–15 re-authored in the fm01 shape; 86 slides shortened
  (52 over 45 words, 34 paragraph-headings); 6 wrap-ups; meta notes removed; cluster host l5→l4.
- 624b2497 content: all 159 exercises read; 10 learner-facing defects fixed; copy laws pinned.
- 92982a13 content: the two booklet sentences exercised where their words are taught (160 exercises).
- Gates: draft validator HARD 0 · compile-check ✓ · unit 214 files / 2424 tests green · EQA 0 errors.

## CP2 — review cards, live on production (test identity qa_l02_cp2)

- d86f12d9 fix(review): hub coverage denominator = words taught by completed stations;
  copy no longer says «فصل‌های تمام‌شده». Pinned by tests/unit/review-vocab-coverage.test.ts.
- Live: lesson-01 st02 → 4 vocab cards; lesson-02 st02 → 5 chrk + 1 vocab; no duplicates;
  Review All serves them; one «خوب» review moved the FSRS card (reps 1, Learning, +10 min).
- Script: scripts/cp2-live-review-test.mjs (workspace) — CHAPTER=<slug> node … login <user>.

## CP5 — release + production QA (2026-12-29)

- PR #334 → main b512ddc2 → 1.1.0-hanaso58-r01; PR #335 → main a577dfc8 → 1.1.0-hanaso58-r02.
  Production serves a577dfc8; production-verify green for both.
- Production QA (test identity, real browser, desktop + mobile): grammar station 14 walked
  end-to-end; bidi geometric probe 0 raw / 0 detached on l02 st15 and fm01 st03; Review hub
  shows the honest coverage line and the re-anchored grammar card.
- Mission complete; final report delivered to the operator (L02-QUALITY-REMEDIATION-REPORT).
