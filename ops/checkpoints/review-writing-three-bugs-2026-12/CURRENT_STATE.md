# REVIEW-WRITING-THREE-BUGS 2026-12 — CURRENT STATE

> Single source of truth for the three-bug mission: (1) chapter-1-Plus writing
> renderer for Yōon compounds, (2) the Review writing stepper's last-character
> registration, (3) the unified Review (Review All / Vocabulary / Kana).
> Read this file first, then CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short)

Fix three production bugs at the root, with regression tests, then ship through
the SSH-free GitHub → GHCR → VPS pull pipeline. No broad educational redesign.

## Status — all three FIXED in the working tree (CP-3)

- CP-1 (2026-12-13) — bug 2 FIXED: `WritingReviewStepper` is an explicit state
  machine; commit runs in the canvas event (never inside a state updater),
  publishes results BEFORE reset, locks one commit per unit, remounts the canvas
  per unit. Regression: `vocab-write-state-machine.test.tsx` (5 tests).
- CP-2 (2026-12-13) — bug 1 FIXED: the writing-data builder ships every code
  point (small kana included) and composes compounds with the base in place and
  the small kana scaled to 0.40 at the lower right; `KanaWritingCanvas` renders
  one canvas per code point in an LTR island (base standard, small kana
  smaller, separate boxes, base first, no small-kana preview, one global attempt
  state, per-part narration with global stroke numbers). Regression:
  `kana-writing-composite.test.tsx` (6) + compound-layout data test.
- CP-3 (2026-12-13) — bug 3 FIXED: `buildUnifiedReviewQueue` is the ONE queue
  (kana-srs + vocab-srs + legacy, de-duplicated: legacy `kn` whose kana already
  has a kana-srs card is dropped; legacy `w`/`s` whose word is in vocab-srs is
  dropped); every entry carries its canonical category
  (kn→kana, w/s→vocab, kj-*→kanji, gr→grammar, chrk/s-line→phrases).
  `/review/all`, `/review/vocab`, `/review/kana`, `/review/kanji`,
  `/review/grammar`, `/review/phrases` all render the SAME `ReviewSessionPage`
  with a pure category filter over the SAME `review_all_sessions` session;
  `advanceTo` moves the master pointer past a filtered card without consuming
  the other-category cards; `resolveReviewStats` counts from the same unified
  snapshot; the hub shows the real per-category breakdown (8 vocab + 4 kanji +
  1 grammar + 1 phrase = 14 for the owner; kana 0 honest) and all category doors
  are live. The kana writing front now uses the SAME `WritingReviewStepper` as
  vocab (one writing behavior; only the prompt content differs).
- Verification: tsc clean, eslint clean, 1613/1613 unit tests green,
  production build green (NODE_OPTIONS=--max-old-space-size=3072; the sandbox
  OOMed at 3.9 GB without the bound). Production breakdown confirmed from the
  DB: vocab_due=8, kana_due=0, legacy due = chrk 1 + gr 1 + kj-rec 2 + kj-wri 2
  = 6 → 14 total. User 01a26f06: 5 kana-srs + 6 legacy `kn` → 5 after dedupe.

## Next step

1. Commit + push CP-3; open a PR to main.
2. Browser QA on the dev server (desktop/tablet/mobile) for りゃ/ヒャ and the
   three review views; then CI → GHCR → VPS pull-apply (NO SSH) → public QA on
   hanaso.ir (front line permitting).
3. Update this file / CHECKPOINT_LOG after deploy and production QA.

## Guardrails

- No SSH anywhere. The admin ttyd terminal (ops.hanaso.ir) is the only VPS
  execution channel; deploy is GitHub → GHCR → `apply-release.sh`.
- Never rewrite published work; branch from main `d665b89`.
- No force push; commit + push every small successful stage.
- FSRS scheduling stays untouched except a precise, tested fix.
