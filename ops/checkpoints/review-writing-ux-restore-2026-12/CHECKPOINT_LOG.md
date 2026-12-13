# CHECKPOINT LOG — REVIEW-WRITING-UX-RESTORE 2026-12

## CP-1 · 2026-12-13 ~16:40 — all four fixes implemented + dev-verified

Root causes found by reproduction in the dev browser (in-memory store, seeded
5 kana + 4 vocab + 3 yōon kana via the station API):

1. §1 — `splitWritingUnits` keeps a yōon digraph (りゃ・きゃ) as ONE writing
   unit, so the review stepper handed `character="りゃ"` to a single
   `WritingCanvas`: the compound writing-data draws the base at 58% and the
   small kana at 40% INSIDE one 1024 box. The owner's screenshot (guide
   cramped top-left, bounds wrong) is exactly the compound layout — the kana
   review cards for the completed yōon stations (stn-kxp-12-yoon-r etc.)
   enroll hira-rya/ryu/ryo, so /review/all serves these cards.
   ALSO: on mobile the stepper's canvas wrapper (316×336) is not square, so the
   height-driven SVG letterboxed the glyph and `toCharSpace` mapped the
   pointer over the full non-square rect — the visible guide and the judged
   writing area disagreed.
2. §2 — the stepper's feedback `<p>` mounted only when a stroke was judged;
   with the face's flex column the canvas (flex-3) RESIZED on every judged
   stroke — mid-attempt layout shift (page/face jump).
3. §3 — the unified runner advanced with a bare `setIndex` and the embedded
   runners return early in embedded mode (deck length 1, index 0), so no
   swap animation ever played; a RIGHT throw did nothing, a LEFT throw
   skipped without any transition.
4. §4 — the stepper auto-bumped `hintSignal` after 2 total misses: the dashed
   guide appeared without an explicit request.

Fixes (this checkpoint):

- `writing-stepper.tsx`: `expandWritingUnits` (exported; combining marks stay
  with their base); `SquareCanvasBox` (ResizeObserver min(w,h) square, CSS
  fallback for jsdom); the feedback row and control row reserve their height;
  the auto hint escalation removed.
- `card-engine.tsx`: the owner's carousel contract — dx<0 → forward (next),
  dx>0 → backward (previous); 'out' = −115% (exit LEFT), 'in' = +115% (enter
  from RIGHT), 'back-out' = +115%, 'back-in' = −115%. Timings/easing unchanged.
- `all-review-runner.tsx`: the unified swap animation (out → content swap →
  in, SWAP_MS/SWAP_IN_MS, the stage fade, `data-all-swap` for tests), a REF
  guard against double transitions (never a side effect inside a state
  updater), `goBack` posting `{action:'back', filter}` and clamping at the
  view's first card; `onBack` wired to all three embedded runners.
- kana/vocab/legacy runners: `onBack` prop; embedded `back` hands the rewind
  to the unified runner; gesture comments updated.

Dev-browser verification (agent-browser, session `qa`):

- The りゃ writing card: aria-label was `محل نوشتن りゃ — 5 ضربه` (the compound
  on one canvas) BEFORE; after the fix the stepper renders り first and, after
  the confirm beat, ゃ on a brand-new canvas (unit test pins it).
- Mobile 390×844 vocab writing card: canvas 306×306 square (was 316×336);
  slots 4; the feedback row present and reserved.
- A deliberately wrong stroke: canvas box 306×306 before/mid/after — no
  reflow, no scroll (scrollY 0, faceScroll 0).
- LEFT throw: `data-all-swap` out (−115%) → in (+115%) → idle; the card
  advanced. RIGHT throw: back-out (+115%) → back-in (−115%) → idle; the
  previous card returned (counter ۲ → ۱). Rated advance: the swap animation
  plays right after the submit POST resolves.
- Drawing the first stroke of だ with a wide horizontal sweep: the card's
  `data-dragging` stayed false, transform stayed 0, no flip, no scroll, the
  stroke morphed into the standard form (accepted) — writing never swipes.

- NEXT: commit + push CP-1; the full QA matrix (desktop/tablet/mobile, all 11
  scenarios, screenshots); then CI → GHCR → VPS pull-apply → hanaso.ir verify.
