'use client';
/**
 * HANASO — AskFlow (POST-RELEASE CP17, 2026-12-25).
 *
 * The ONE shared interaction law for every graded BLOCK ask OUTSIDE the
 * ExerciseSession (the character-scene replies + the discovery/
 * structured-input blocks) — pinned to chapter-1's WORKING exercise law,
 * per the owner's order:
 *
 *   - selecting an option NEVER submits (select first, confirm second);
 *   - «بررسی پاسخ» confirms;
 *   - CORRECT = honest feedback + AUTO-ADVANCE on the SAME experience
 *     constants ExerciseSession uses (1500ms first try / 2200ms after a
 *     retry, capped at 4000ms — one config, not per-component tuning);
 *   - WRONG = honest feedback (NEVER «درست» for a wrong answer) + retry —
 *     the ask stays open, the selection may change; after the 3rd wrong
 *     attempt the «ادامه» escape appears (the server saw every attempt —
 *     SKL-013 keeps the answer key server-side, so the escape never fakes
 *     a reveal it cannot show).
 *
 * ONE module reused by both block hosts — not a second system.
 */
import { useCallback, useEffect, useRef } from 'react';
import { EXPERIENCE } from '@/config/experience';
import { fa } from '@/messages/fa';

/** Ch1's ladder bound: after the 3rd wrong attempt the escape replaces the retry. */
export const ASK_MAX_ATTEMPTS = 3;

/** The honest wrong-answer copy (the block comparator has no F-ladder copy). */
export function askWrongCopy(attempt: number): string {
  return attempt >= ASK_MAX_ATTEMPTS ? fa.curriculum.askWrongExhausted : fa.curriculum.askWrongRetry;
}

/**
 * Ch1's auto-advance law, verbatim: the EXPERIENCE delay (first-try vs
 * after-retry), the upper-bound safety cap, a LATE-BOUND advance (never the
 * captured closure — a stale timer may not fire a frozen advance), and the
 * unmount cleanup.
 */
export function useAskAutoAdvance(onAdvance: () => void) {
  const advanceRef = useRef(onAdvance);
  advanceRef.current = onAdvance;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const arm = useCallback((wasFirstTry: boolean) => {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    const delay = wasFirstTry
      ? EXPERIENCE.autoNextDelayMsCorrect
      : EXPERIENCE.autoNextDelayMsCorrectAfterRetry;
    timerRef.current = setTimeout(
      () => {
        timerRef.current = null;
        advanceRef.current();
      },
      Math.min(delay, EXPERIENCE.autoNextMaxDelayMs),
    );
  }, []);

  const cancel = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  /* unmount / block-switch: a scheduled advance from the PREVIOUS ask may
   * never fire into the next one (rapid navigation). */
  useEffect(() => cancel, [cancel]);

  return { arm, cancel };
}
