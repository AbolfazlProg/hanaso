'use client';

/**
 * HANASO — the global goto shortcuts (Phase-3 CP-4).
 *
 * `g` then h/r/l/s navigates home / review / learn / settings. The prefix
 * expires (1.4s) so a stray `g` never waits forever. Never fires while
 * typing in an input/textarea/select/contentEditable or drawing on the
 * Writing Canvas (`shouldIgnoreHotkey`), and never with a modifier held
 * (Ctrl+G etc. belong to the browser).
 */
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

import {
  GOTO_PREFIX,
  GOTO_TIMEOUT_MS,
  isGotoTrigger,
  latinLetter,
  resolveGoto,
  shouldIgnoreHotkey,
} from '@/modules/shortcuts/hotkeys';

export function KeyboardGoto() {
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const armedRef = useRef(false);

  useEffect(() => {
    const clear = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = null;
      armedRef.current = false;
    };

    const onKey = (event: KeyboardEvent) => {
      if (shouldIgnoreHotkey(event)) return;
      if (!isGotoTrigger(event)) return; // modifiers / repeats / long keys: the browser's
      /* FINAL-UX CP-2 — the PHYSICAL key, so the shortcut survives a Persian
       * (or any) OS layout: physical KeyG reports 'ل' on Persian layouts. */
      const key = latinLetter(event);
      if (!key) return;

      if (!armedRef.current) {
        if (key !== GOTO_PREFIX) return;
        armedRef.current = true;
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(clear, GOTO_TIMEOUT_MS);
        return;
      }
      /* armed: the next plain key either resolves the goto or disarms */
      clear();
      const destination = resolveGoto(key);
      if (destination) {
        event.preventDefault();
        router.push(destination);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      clear();
    };
  }, [router]);

  return null;
}
