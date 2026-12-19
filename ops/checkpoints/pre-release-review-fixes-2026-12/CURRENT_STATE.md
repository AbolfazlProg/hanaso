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

## Out of scope / guardrails

- The sentence-level ruby law (SmartJaText: ruby open while a kanji is
  untaught, tap-to-inspect after) is INTENTIONALLY unchanged — it is the
  old system's own law for full sentences; the restored substitution law
  applies to WORD displays.
- Do not merge/deploy without the owner's explicit approval.
