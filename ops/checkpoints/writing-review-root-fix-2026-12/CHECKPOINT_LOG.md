# CHECKPOINT LOG — WRITING-REVIEW-ROOT-FIX 2026-12

## CP-1 · 2026-12-14 — all six items implemented + dev-verified

Root causes found by reproduction in the dev browser (in-memory learner seeded
with 5 kana + 4 vocab cards by completing two stations):

1. §۱ — `WritingCanvas`'s hint effect fired on MOUNT with the parent's
   persistent `hintSignal`: after a «راهنمای ضربه» press on one character, the
   next character's canvas mounted with the same non-zero counter and flashed
   its FIRST-stroke guide with no new request. Fixed in the renderer
   (`consumedHintRef` — only a real increment observed by THIS canvas instance
   is a request; a character/mode/restart change re-consumes the counter), so
   every caller inherits the law. The stepper resets its counter per unit
   advance as the state-management brace.
2. §۲ — the `KanaCard` pair row rendered the reading and the romaji on one
   baseline outside any frame: overflow/collision on narrow cards. New shared
   `KanaPairCompare` (framed cells, separate Persian/Latin lines, responsive
   2-col → wrap). Hiragana and katakana ride the same path.
3. §۳ — the vocab back lacked POS/collocations/kanji-parts/similar-words and
   buried the kana reading. New shared `VocabBack` dossier + four OPTIONAL
   authored model fields (honest-absent rendering).
4. §۴ — the ±115% swap transform (and a live drag) widened the document → a
   scrollbar during the animation. The card stage's parent now clips the
   horizontal axis in all three runners.
5. §۵ — a skip only advanced the pointer; the session could end while the card
   was unanswered. Server `skipSession` + pure `skipQueueEntry` move the card
   to the END of the same session (never graded, served again before the end);
   the unified runner mirrors the move locally (indices shift, done waits);
   the skip note is the site-wide sonner toast (bottom, fixed, auto-dismiss,
   never inside the card).

Verification (this checkpoint): full suite 1647/1647; typecheck/eslint/
stylelint/prettier clean; real browser (Playwright, mobile/tablet/desktop):
toast bottom-fixed with the layout unmoved, document size sampled across the
exit/entry animation never exceeds the viewport, the skipped card is served
again at the END of the session, the vocab back hierarchy, the pair cells at
three widths, and the stroke guide no-spoiler (hint → switch character → no
guide).

Commits (staged, pushed immediately): `d53d4bf` (§۱), `ade3063` (§۲+§۳),
`3ae2b84` (§۴+§۵). CI run 49314422566 green.

## CP-2 · 2026-12-14 ~15:20 — RELEASED on production + full hanaso.ir QA

- CI green (format/lint/typecheck/test/integration PG18/build/audit/smoke +
  compose smoke + image → GHCR) for `3ae2b847…`.
- Deploy workflow dispatched for `3ae2b847a3b6f4be7b1b75764db96dac73c85309` @
  `1.1.0-hanaso38-r01`, apply_sql empty (no migrations in this mission): run
  49316249679 green; release `v1.1.0-hanaso38-r01` published with
  manifest.json (digest
  `sha256:0b031f0d30987ec13379ffdfa127dcf7dfb7a0936917263d440fa94ac1055740`).
- VPS prep (admin terminal, NO SSH): three stale images (764a0a9/53ee480/
  0d771dc) + builder cache pruned → 3.5G free; the applier worktree aligned to
  the pipeline commit `3ae2b84`.
- `apply-release.sh` (VPS log /tmp/hanaso-apply-h38-r01.log): manifest + digest
  verified → source aligned → .env snapshot + verified pg_dump backup →
  digest-gated pull → migrate → staged swap → tier-1 OK (`1.1.0-hanaso38-r01 @
  3ae2b847…`) → tier-2a OK (local ingress) → tier-2b DOWN (the shared front
  line 87.107.129.210 — independent incident, classified non-fatal) → APPLIED;
  the previous image (9a6375f…, hanaso37-r02) kept for rollback.
- Production QA (Playwright, https://hanaso.ir, mobile/tablet/desktop, a
  registered QA learner seeded by completing two stations):
  §۱ guide: hint → あ stroke 0, switch to い → NO guide, hint → い stroke 0;
  §۲ pairs: ざ/さ cells inside, no overflow at 390/768/1440;
  §۳ vocab back: だいがく primary, aux row, examples, note, no fabricated
  sections; §۴ overflow: sampled scrollWidth/Height never exceed the viewport;
  §۵ toast bottom-fixed (y=755/844) with the layout unmoved, re-queue verified
  (skipped card served AGAIN as the LAST card, 24 ratings, done only after).
- Health: https://hanaso.ir/api/health = 1.1.0-hanaso38-r01 @ 3ae2b847a3b6.
  Full suite 1647/1647; typecheck/eslint/stylelint/prettier clean.
