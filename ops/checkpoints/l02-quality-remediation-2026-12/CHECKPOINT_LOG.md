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
