# REVIEW-WRITING-UX-RESTORE 2026-12 — CURRENT STATE

> Single source of truth for the four-bug /review/all mission: (1) the writing
> exercise layout, (2) unwanted scroll while writing, (3) the lost swipe/card
> animation, (4) the leaking stroke guide. Read this file first, then
> CHECKPOINT_LOG.md, and resume from `## Next step`.

## Mission (short)

Fix the four issues at the root, prove each one in a real browser (mobile /
tablet / desktop), then ship through the SSH-free GitHub → GHCR → VPS pull
pipeline. Production domain: hanaso.ir. No other review redesign.

## Status

- CP-1 (2026-12-13) — ALL FOUR FIXES IMPLEMENTED and dev-browser-verified:
  1. §1 layout: `expandWritingUnits` splits a yōon unit (りゃ/きゃ) into one
     unit per code point — every character gets its own square canvas, its own
     slot and its own commit (never two glyphs on one canvas). The writing
     canvas box is now a measured SQUARE (`SquareCanvasBox`, ResizeObserver,
     min(w,h)) — the old height-driven SVG in a non-square wrapper letterboxed
     the glyph and desynced the pointer→1024 mapping from the guide.
  2. §2 scroll: the feedback row and the control row RESERVE their height, so
     a judged stroke can never reflow the layout under the pen (the canvas
     used to resize mid-attempt when feedback text appeared). touch-action:
     none + pointer capture stay scoped to the canvas itself.
  3. §3 swipe: the owner's carousel contract is implemented in the shared
     card engine — thrown LEFT = the NEXT card (exits LEFT, enters from the
     RIGHT); thrown RIGHT = the PREVIOUS card (exits RIGHT, re-enters from the
     LEFT); the exit always follows the finger. `AllReviewRunner` now plays
     the SAME exit/enter animation (SWAP_MS 240 out / SWAP_IN_MS 200 in,
     translateX ±115%, the stage fade) around the embedded card — the
     blink-swap is gone. kana/vocab/legacy runners gained `onBack` so a RIGHT
     throw rewinds the ONE session. Drawing on the canvas never starts a
     swipe (data-no-flip owns the gesture — verified in DOM and unit test).
  4. §4 guide: the automatic hint escalation after 2 misses is REMOVED — the
     dashed guide appears only on an explicit «راهنمای ضربه» press.
- Dev-browser evidence (see CHECKPOINT_LOG CP-1): the りゃ card renders TWO
  slots (り then ゃ, each on its own canvas); the mobile vocab canvas is a true
  306×306 square (was 316×336); a bad stroke no longer resizes the canvas;
  LEFT drag → next card (out −115% → in +115%), RIGHT drag → previous card
  (back-out +115% → back-in −115%), the rated advance animates after the
  submit; drawing a wide horizontal stroke never drags/flips/swipes the card
  and the page never scrolls.
- Tests: `tests/unit/writing-ux-restore.test.tsx` (15 tests — expansion, square
  box, reserved feedback, no auto-escalation, engine directions, drawing never
  swipes, the unified swap animation + POST bodies, remount on card change,
  flip/rating intact). Full suite 1629/1629 green; tsc + eslint clean.

## Next step

1. Commit + push CP-1.
2. Full browser QA matrix (desktop 1280×900, tablet 820×1180, mobile 390×844):
   the 11 required scenarios + screenshots into download/.
3. tsc/eslint/vitest/build → PR → CI → GHCR SHA image → VPS pull-apply via the
   admin terminal (NO SSH) → re-verify all four on https://hanaso.ir/review/all.

## Guardrails

- No SSH anywhere; the admin ttyd terminal (ops.hanaso.ir) is the only VPS
  execution channel; deploy is GitHub → GHCR → apply-release.sh.
- Never rewrite published work; no force push; commit to branches + PR only.
- FSRS scheduling untouched; flip/rating/submit contracts unchanged.
