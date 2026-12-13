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

## CP-2 · 2026-12-13 ~17:05 — full browser QA matrix green + verification

All 11 required scenarios verified in the dev browser (real pointer events,
real writing-data medians drawn on the real canvas):

1. Writing one character — さ (3 strokes) drawn and accepted.
2. Writing a multi-character word — だいがく drawn character by character
   (だ 6 → い 2 → が 5 → く 1), the slots filling one by one.
3. The last character registered — the Good rating POST carried
   `writingAttempt` = [だ, い, が, く] (4 rows, く exactly once).
4. Canvas clearing without losing the record — every unit got a brand-new
   canvas (key `${epoch}-${index}-${char}`) while the slots/results stayed.
5. Several consecutive writing cards — the だいがく word card, the さん card,
   and the kana りゃ card (see 5b).
5b. The yōon split, live: the りゃ kana card now reads «حرف ۱ از ۲», renders
   り (2 strokes) first, then ゃ (3 strokes) on its own fresh canvas, and
   completes with the final word りゃ — the compound-on-one-canvas bug is gone.
6. Swipe LEFT and RIGHT with the animation — DOM probes captured mid-flight:
   out `translateX(-115%)` → in `translateX(115%)`; back-out
   `translateX(115%)` → back-in `translateX(-115%)`; the rated advance
   animates right after the submit POST. A held-drag screenshot shows the
   card displaced ~40% left with the background exposed beside it.
7. No swipe/drawing interference — drawing だ's first stroke with a wide
   horizontal sweep: data-dragging false, card transform 0, no flip, no
   session advance, page scrollY 0.
8. No unwanted scroll while writing — the canvas box measured 306×306 square
   before/mid/after a deliberately wrong stroke (feedback row reserved); the
   page and the face never scrolled.
9. The guide is hidden until requested — 0 dashed guides before any request,
   STILL 0 after two deliberate misses, 1 after the explicit «راهنمای ضربه»
   press, 0 again after the 1400ms window, 0 after flip + tap-back.
10. Flip + all four ratings — again/hard/good/easy each POSTed and advanced
    with the swap animation (the rated sequence observed in the fetch log).
11. Refresh + session continuation — reload resumed the same listening card,
    no duplicate, no lost card.

Viewports: desktop 1280×900, tablet 820×1180, mobile 390×844 — the writing
card screenshot at each (VLM-verified: a perfect SQUARE canvas, centered, no
overlap/clipping; slots above, hint below, comfortable spacing).

Verification: tsc clean, eslint clean, 1629/1629 unit tests green
(15 new in writing-ux-restore.test.tsx; the test-file typing fixed for CI's
stricter tsc), production build green (NODE_OPTIONS bounded heap).

- NEXT: PR → CI → GHCR SHA image → VPS pull-apply via the admin terminal
  (NO SSH) → re-verify all four on https://hanaso.ir/review/all.
