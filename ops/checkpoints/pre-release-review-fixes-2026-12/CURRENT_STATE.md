# PRE-RELEASE REVIEW FIXES 2026-12 — CURRENT STATE

> Single source of truth for the pre-release review-engine & UX fixes mission
> (owner order 2026-12-19). If a session is interrupted, read THIS file first,
> then CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short)

Five pre-release fixes on top of PR #303's idiom system — WITHOUT rewriting
anything that works:
1. Restore the ORIGINAL kanji/kana word-display law (kana form until every
   kanji of the word is taught; kanji form after; furigana hidden by
   default, one tap toggles) — ONE shared law + ONE shared renderer on every
   word surface.
2. Complete the idiom engine: visible teaching categories (Idiom / Proverb /
   Yojijukugo), SITUATIONAL Meaning → Japanese cues, the full back
   essentials without scroll, honest audio.
3. Fix the mobile review layout at the SHARED level (rating buttons near the
   bottom, card fills the viewport, no dead band, no nav overlap, safe-area).
4. Make the Card Repository (/library) registry-driven: all implemented
   categories with real counts and a shared generic browse list.
5. Replace the scheduling explainer with the owner-approved Persian text
   (verified against the real engine behavior).

## Branch / status

- Branch: `feat/idiom-review-system` (continues PR #303 — no parallel branch,
  no rework of prior work).
- All local gates green: typecheck · eslint · prettier · unit 156 files /
  1775 tests · EQA 57 · PG18 integration 18 files / 105 · `next build`.
- Real browser QA (Chromium, PG-backed app): DONE — see CHECKPOINT_LOG.md
  CP-3 and the screenshots under the sandbox `download/qa-release/`
  (before/ = 5, after/ = 11).
- **CI green on the pushed head `4021487`** (run 50490501253: verify +
  compose smoke success); PR #303 `mergeable: clean`.
- **NOT merged, NOT deployed** (owner order: no merge/deploy without the
  final approval). PR #303 carries the whole work.

## What landed (the file map)

- Word-display law: `curriculum/knowledge/word-display.ts` (the pure law —
  server AND client), `vocab-srs/word-form.ts` (server entry, same API),
  `components/patterns/word-form-text.tsx` (the ONE shared renderer with
  the tap-to-toggle ruby), applied to the vocab review front/back
  (`vocab-review-runner.tsx`, `vocab-back.tsx`) and the station vocab-card
  (`station-runner.tsx`).
- Idioms: situational cues in `content/chapter-fm01.items.ts`; validator
  laws (≥ 40 chars, ؟, not a bare translation, leak-free) in
  `curriculum/validation.ts` + `lesson-engine/validate.ts`; the completed
  back (`components/review-card/idiom-back.tsx`) with the category chip,
  the essentials visible and the long detail in one disclosure; shared
  category labels in `messages/fa.ts`.
- Layout: `all-review-runner.tsx` (the swap stage is a grid → the embedded
  runner stretches), `review-page-shell.tsx` (mobile pb = tab bar + safe
  area).
- Library: `modules/review/library-categories.ts` (THE registry + loaders),
  `app/library/generic-library-list.tsx` (the shared browse list),
  `app/library/page.tsx` (registry-driven tabs + counts).
- Explainer: `messages/fa.ts` (reviewHub.explain*) + `app/review/page.tsx`
  (structured, mobile-readable).

## Next step

1. Owner reviews PR #303 (CI green on the pushed head).
2. On approval: merge → standard release path only
   (GitHub Actions → GHCR → apply-release). NO direct SSH.
3. Optional later: standalone audio assets for the three sample idioms (the
   resolver/back pick them up automatically — no engine change).

## QA-2 addendum (2026-12-19, later the same day — the owner's two pre-merge audit items)

The owner's final pre-merge directive: audit the word law EVERYWHERE
(especially the Reader, grammar examples, idioms) + verify the ですか/ですね
split end-to-end, then — WITHOUT waiting for another approval — merge PR #303
and release to production through the standard No-SSH path.

What QA-2 changed (commit `feat(review): the word law on every section …`):

- **The audit** found the remaining off-law surfaces: the idiom expression
  surfaces (static always-on ruby), the Reader's board/wall words (raw +
  a nested-interactive hazard), the grammar card's Japanese runs (raw), the
  vocab card's dossier sentences (raw), the mastery-gate prompts (raw), the
  Library generic row titles.
- **The law is now universal**: WORD displays → `WordFormText` (idioms
  everywhere, Reader board/side/wall words, the station rule-card pattern,
  Library idiom/grammar/phrase row titles — server law-resolved); SENTENCE
  displays → `SmartJaText` (grammar translation/fill-blank/pattern/examples,
  vocab cloze/situational/examples, mastery-gate prompts, board leads).
  Full evidence: `QA-2-AUDIT-EVIDENCE.md` (+ the 9 live-browser rows and the
  screenshots under the sandbox `download/qa-final/`).
- **The ですか/ですね split verified end-to-end**: both targets, both
  teaching stations, 2 independent grammar_srs_cards rows, both served by
  `/review/grammar`, both listed in the Card Repository, the grammar chip
  reads ۲ (the CP-3 «grammar ۱» was the QA learner's own state, not a bug).
- Gates: typecheck ✓ eslint ✓ prettier ✓ unit 157/1779 ✓ EQA 57 ✓
  PG18 integration 18 files/112 ✓ build ✓.
- **MERGE + PRODUCTION RELEASE AUTHORIZED by the owner (no further
  approval gate this time)** — execute: final CI check → merge PR #303 →
  GitHub Actions build → GHCR push → No-SSH apply-release → migrations/seeds →
  https://hanaso.ir verification.

## FINAL STATUS — RELEASED `1.1.0-hanaso43-r01` (2026-12-19)

- QA-2 commit `9bcb5fe` (CI run 50508767638 green) → PR #303 squash-merged →
  main `e6347c9358ff9db04d678cab001a04f755f79e2f`.
- production-deploy run 50510533430 (success) → GHCR image + digest
  `sha256:a4aa8d57…217` → public manifest `v1.1.0-hanaso43-r01`.
- VPS apply via the no-SSH owner terminal: migrate applied
  `0020_idiom_srs.sql`, staged swap, tier-1/tier-2a green.
- https://hanaso.ir/api/health serves `1.1.0-hanaso43-r01 @ e6347c9358ff…`.
- Production QA (learner `qa_release_43`): both grammar cards + 3 idiom
  cards in the DB; the Library grammar chip = ۲; the word law + the live
  furigana toggle verified in the browser on every surface — see CP-6 in
  CHECKPOINT_LOG.md + `download/qa-final/prod-01…07`.

## Out of scope / guardrails

- The sentence-level ruby law (SmartJaText: ruby open while a kanji is
  untaught, tap-to-inspect after) is INTENTIONALLY unchanged — it is the
  old system's own law for full sentences; the restored substitution law
  applies to WORD displays.
- Do not merge/deploy without the owner's explicit approval.
