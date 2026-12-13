# CHECKPOINT LOG — REVIEW-WRITING-THREE-BUGS 2026-12

## CP-1 · 2026-12-13 ~12:00 — bug 2 root-caused and fixed (not yet committed)

- Symptom: the Review writing stepper's last character was not registered;
  React logged «Cannot update a component (`VocabReviewRunner`) while rendering
  a different component (`VocabWritingPad`)».
- Root cause: `recordUnit` called `onDone` INSIDE the `setResults` functional
  updater. React may run/defer that updater during render and drops the parent
  setState (or double-runs it under StrictMode), so the last unit's results
  never reached the parent — and the per-index lock then blocked any retry.
- Fix: rewrote `VocabWritingPad` as an explicit state machine
  (`idle → writing → validating → accepted → advancing → reset → done`).
  `commitUnit` runs synchronously in the canvas's `onAttemptComplete` event:
  takes the per-index lock, appends to a results REF, publishes the immutable
  results to the parent BEFORE any reset, then schedules the confirm beat and
  the canvas remount. The canvas key is `${epoch}-${index}-${char}` so every
  unit gets a brand-new canvas (even for repeated characters). Per-card reset
  on `units` change keeps exercises isolated. Flipping/rating mid-writing stays
  optional and carries the already-committed rows.
- Regression: `apps/web/tests/unit/vocab-write-state-machine.test.tsx` — 5
  tests: every unit once + last char, double-commit no-op, Yōon pair り+ゃ,
  brand-new canvas for repeated chars, flip+rate mid-writing with the committed
  row in the POST body. All green. Existing `vocab-write-face.test.tsx` green.
- NEXT: commit CP-1, then bug 1 (compound writing renderer).

## CP-2 · 2026-12-13 ~12:10 — bug 1 fixed: compound kana render as independent glyphs

- Root cause: `scripts/build-kana-writing-data.mjs` built a compound (りゃ・ヒャ…)
  by concatenating the two vendored glyphs at FULL SIZE in the same 1024 box
  (no scale, no offset) — both landed on the same coordinates. `KanaCard`
  then rendered that compound on ONE canvas, so the strokes sat on top of each
  other (the screenshots).
- Fix (data): the builder now emits each code point separately (including the
  small kana ゃ・ゅ・ょ・ャ・ュ・ョ, which had never been shipped) and builds a
  compound with the base kana in place and the small kana scaled to 0.40 and
  moved to the lower right — the real compound layout.
- Fix (renderer): new `components/writing/kana-writing-canvas.tsx` renders one
  `WritingCanvas` per code point in an LTR island (`dir="ltr"` + bidi isolate —
  the Persian RTL page never reverses り+ゃ), base 58% / small 42%, each part
  with its own renderer, bounds and attempt state. The base is written first;
  the small kana is an EMPTY slot until its turn (no answer leak), then gets a
  brand-new canvas; the parent receives ONE global state (strokes 0..4, summed
  metrics) and the narration numbers the small kana's strokes globally
  (`strokeInfoFaAt`, «ضربهٔ ۳ از ۵»). Single-code-point glyphs keep the direct
  WritingCanvas path (byte-identical to before).
- `KanaCard` now loads per-part data, computes offsets/total, renders the
  ready-stage order list per part with global numbers and the part glyph, and
  widens the canvas column for compound cards (44rem + 26rem info).
- Regression: `tests/unit/ui/kana-writing-composite.test.tsx` (6 tests: LTR
  layout/sizing, base-first sequencing + one global state, intro sequencing,
  fresh canvas per part) and a compound-layout test in
  `tests/unit/writing/writing-data.test.ts` (small kana lower-right, smaller).
- Full unit suite: 1606/1606 green.
- NEXT: commit CP-2, then bug 3 (unified review).
