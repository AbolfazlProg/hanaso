# IDIOM-REVIEW 2026-12 — CURRENT STATE

> Single source of truth for the Japanese idiom learning & review system
> mission (IDIOM-REVIEW). If a session is interrupted, read THIS file first,
> then CHECKPOINT_LOG.md, and resume from `## Next step`. Never restart from
> scratch.

## Mission (short)

Implement the complete Japanese idiom (慣用句 / ことわざ / 四字熟語)
learning + review system inside HANASO's existing content and review
architecture: an Idiom Target, exactly ONE Review Item with exactly TWO
facets (Japanese → Meaning, Meaning → Japanese) sharing ONE FSRS card,
auto-generated from the Content Studio / Lesson Engine pipeline, with
adaptive facet selection, no-leak fronts, a shared compact back, and real
PostgreSQL + browser QA.

## Branch / status

- Branch: `feat/idiom-review-system` (from `origin/main` @ `b32eeb0`).
- Work complete; all local gates green (see CHECKPOINT_LOG.md).
- **PR #303 open:** https://github.com/AbolfazlProg/hanaso/pull/303
  (head `ea16322`). **CI green** on the PR head: verify job (format/lint/
  typecheck/unit/PG18 integration/build/audit/smoke) + compose smoke success;
  image→GHCR skipped on PR as designed.
  https://github.com/AbolfazlProg/hanaso/actions/runs/50473009194
- **Not merged / not deployed.** Production release only through the
  standard `GitHub → Actions → GHCR → apply-release` path (owner decision).

## What landed

- `IdiomItem` content model + `Chapter.idioms` + `idiom-card` block.
- Lesson-engine draft schema (`engineIdiomSchema`), compile lowering,
  validators (`L-DOMAIN`, `L-PREREQ-SURF`, `IDIOM-DOSSIER`,
  `IDIOM-STATION`), plan schema (`plannedIdiomSchema`), P1/P2 gates.
- `idiom-srs` engine (scheduler/resolve/store) on the generic
  `mode-engine`; 2 facets, ONE card, ONE FSRS.
- `app.idiom_srs_cards` + `app.idiom_srs_revlogs` + migration `0020`.
- `/api/review/idiom`, `/review/idiom`, unified queue/session/stats/
  backfill, `IdiomReviewRunner` + `IdiomBack`, `IdiomCard` teaching card.
- Sample real content: 3 idioms in `first-meeting-01` (猫の手も借りたい /
  一石二鳥 / 七転び八起き) in the optional `stn-fm01-opt-idioms` station.
- Content Studio snapshot/digest + `reference/idioms.md`; ch02 pack
  regenerated and `IMPORT-READY` (31 stations / 135 exercises).
- Docs: `docs/lesson-engine/IDIOM-REVIEW.md`.

## Next step

1. Owner review/merge of PR #303 (CI is green); then the standard release
   path only.
3. If audio assets for the three sample idioms are generated later, add the
   `wordAudio` ids to the content and the resolver/back picks them up
   automatically (no engine change).

## Out of scope / guardrails

- Do NOT invent audio: the sample idioms have no standalone assets; the UI
  shows the honest absence (never line-audio substitution).
- Do NOT edit `src/modules/curriculum/content/**` by hand outside this
  feature's authored idiom content.
- No force push; commit to branches + PR only.
