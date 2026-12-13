# REVIEW-WRITING-THREE-BUGS 2026-12 — CURRENT STATE

> Single source of truth for the three-bug mission: (1) chapter-1-Plus writing
> renderer for Yōon compounds, (2) the Review writing stepper's last-character
> registration, (3) the unified Review (Review All / Vocabulary / Kana).
> Read this file first, then CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short)

Fix three production bugs at the root, with regression tests, then ship through
the SSH-free GitHub → GHCR → VPS pull pipeline. No broad educational redesign.

## Status

- CP-1 (2026-12-13) — bug 2 FIXED in the working tree: `VocabWritingPad` is an
  explicit state machine; commit runs in the canvas event (never inside a state
  updater), publishes results BEFORE reset, locks one commit per unit, and the
  canvas remounts per unit (epoch + index + char key). Regression suite:
  `apps/web/tests/unit/vocab-write-state-machine.test.tsx` (5 tests green).
- Bug 1 — root cause pinned: `scripts/build-kana-writing-data.mjs` concatenates
  the two vendored glyphs at FULL SIZE in the same 1024 box (no scale/offset),
  and `KanaCard` renders the compound on ONE canvas. Fix pending.
- Bug 3 — root cause pinned: Review All merges kana-srs + vocab-srs + legacy
  FSRS; `/review/vocab` and `/review/kana` read their OWN stores/sessions and
  ignore legacy `kn` (kana) / `kj-*`+`chrk` (kanji) / `gr` (grammar) cards.
  Production evidence for the owner's 8/14/0: 8 vocab-srs due cards + 6 legacy
  due cards (1 chrk + 1 gr + 2 kj-rec + 2 kj-wri) = 14; kana-srs has no cards
  for that learner (0 is honest). Fix pending.

## Next step

1. Bug 1: fix the writing-data builder (small-kana assets + correctly placed
   compounds), add a per-glyph composite `KanaWritingCanvas`, adapt `KanaCard`
   progress/stroke-info to per-glyph units, add tests for りゃ/ヒャ and all
   chapter-1-Plus writing stations.
2. Bug 3: one unified review queue/session/counters; `/review/vocab` and
   `/review/kana` become filters of the same session; legacy `kn` → kana,
   `kj-*`/`chrk` → kanji, `gr` → grammar; hub breakdown; regression tests.
3. QA: lint, typecheck, full test suite, build, browser QA (dev + production).
4. Deploy via GitHub Actions → GHCR → VPS pull (NO SSH), verify on hanaso.ir.

## Guardrails

- No SSH anywhere. The admin ttyd terminal (ops.hanaso.ir) is the only VPS
  execution channel; deploy is GitHub → GHCR → `apply-release.sh`.
- Never rewrite published work; branch from main `d665b89`.
- No force push; commit + push every small successful stage.
- FSRS scheduling stays untouched except a precise, tested fix.
