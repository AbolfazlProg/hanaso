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
