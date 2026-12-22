/**
 * HANASO — keyboard shortcut laws (Phase-3 CP-4; FINAL-UX CP-2 — the
 * physical-key law) — PURE, testable.
 *
 * THE PERSIAN LAYOUT LAW (owner order 2026-12-22): a shortcut must fire for
 * the PHYSICAL key, whatever layout the learner's OS is in. On a Persian
 * layout the same physical `KeyG` reports `event.key === 'ل'`, `KeyH` → 'ا',
 * the digit row reports ۱..۴ — so `event.key` alone silently killed every
 * shortcut. `event.code` (physical, layout-independent) is therefore the
 * PRIMARY matcher; `event.key` stays as a fallback for engines without code.
 *
 * The guards are the whole point:
 *  - a shortcut NEVER fires while the learner is typing (input/textarea/
 *    select/contentEditable), drawing on the Writing Canvas, or composing
 *    with an IME (`isComposing` — Persian/Japanese input);
 *  - holding a key never repeats the shortcut (`event.repeat`);
 *  - the goto prefix is a plain `g` (no modifier held — Ctrl+G etc. belong to
 *    the browser);
 *  - the palette opens with Ctrl (Win/Linux) or Cmd (macOS) + physical K;
 *  - `?` help = Shift + the physical Slash key (US: '?'; Persian: '؟' — the
 *    same physical key, the same muscle memory);
 *  - the review rating keys (Space/Enter reveal, 1..4 rate) live in the review
 *    runners' own contract and resolve through the same helpers here.
 */

export const GOTO_PREFIX = 'g';
export const GOTO_TIMEOUT_MS = 1400;

/* ------------------------------------------------------------ physical keys */

/** The layout-independent physical key (`KeyG`, `Digit1`, `Slash`, …). */
export function physicalCode(event: KeyboardEvent): string {
  return event.code ?? '';
}

/** The latin letter the event represents: physical code first, key fallback. */
export function latinLetter(event: KeyboardEvent): string {
  const fromCode = /^Key([A-Z])$/.exec(physicalCode(event))?.[1];
  if (fromCode) return fromCode.toLowerCase();
  if (event.key && event.key.length === 1) {
    // layout characters (ل, ا, …) have no latin meaning — only a..z counts
    return /[a-z]/i.test(event.key) ? event.key.toLowerCase() : '';
  }
  return '';
}

/** `g` then h/r/l/s — the destination for the second key (null = not a goto). */
export function resolveGoto(letter: string): string | null {
  switch (letter) {
    case 'h':
      return '/';
    case 'r':
      return '/review';
    case 'l':
      return '/learn';
    case 's':
      return '/settings';
    default:
      return null;
  }
}

/** The review rating for 1..4 — the PHYSICAL digit row (Persian ۱..۴ included). */
export function ratingFromKey(event: KeyboardEvent): 'again' | 'hard' | 'good' | 'easy' | null {
  const fromCode = /^Digit([1-4])$/.exec(physicalCode(event))?.[1];
  if (fromCode) {
    const byDigit: Record<string, 'again' | 'hard' | 'good' | 'easy'> = {
      '1': 'again',
      '2': 'hard',
      '3': 'good',
      '4': 'easy',
    };
    return byDigit[fromCode] ?? null;
  }
  switch (event.key) {
    case '1':
      return 'again';
    case '2':
      return 'hard';
    case '3':
      return 'good';
    case '4':
      return 'easy';
    default:
      return null;
  }
}

/** Space / Enter — the card reveal (layout-safe keys, code first). */
export function isRevealKey(event: KeyboardEvent): boolean {
  const code = physicalCode(event);
  if (code === 'Space' || code === 'Enter' || code === 'NumpadEnter') return true;
  return event.key === ' ' || event.key === 'Enter';
}

/* ---------------------------------------------------------------- the guards */

/** True when the event is text input the shortcut system must NOT touch. */
export function shouldIgnoreHotkey(event: KeyboardEvent): boolean {
  if (event.isComposing) return true; // IME (Persian/Japanese) composition
  const target = event.target as HTMLElement | null;
  if (!target || typeof target.closest !== 'function') return false;
  if (target.isContentEditable || target.hasAttribute?.('contenteditable')) return true;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  /* the Writing Canvas: SVG, no tabIndex law — the drawing surface itself and
   * the card's canvas controls are both marked. */
  if (target.closest('[data-writing-canvas]')) return true;
  return false;
}

/** True when the event must not run a shortcut because it is a held repeat. */
export function isRepeat(event: KeyboardEvent): boolean {
  return event.repeat === true;
}

/** A goto second-key candidate: a plain key, no modifiers held, not a repeat. */
export function isGotoTrigger(event: KeyboardEvent): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey) return false;
  if (isRepeat(event)) return false;
  if (event.isComposing) return false;
  const code = physicalCode(event);
  if (code) return /^Key[A-Z]$/.test(code);
  return event.key.length === 1;
}

/** Ctrl (Win/Linux) or Cmd (macOS) + the PHYSICAL K — the palette. */
export function isPaletteOpenEvent(event: KeyboardEvent): boolean {
  if (!(event.ctrlKey || event.metaKey) || event.altKey) return false;
  if (isRepeat(event)) return false;
  if (event.isComposing) return false;
  if (physicalCode(event) === 'KeyK') return true;
  return event.key.toLowerCase() === 'k';
}

/** Shift + the PHYSICAL Slash key — `?` on US, `؟` on Persian: same muscle. */
export function isHelpTrigger(event: KeyboardEvent): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey) return false;
  if (isRepeat(event)) return false;
  if (event.isComposing) return false;
  if (physicalCode(event) === 'Slash' && event.shiftKey) return true;
  return event.key === '?';
}

/** The shortcut list the palette rows carry (physical, layout-independent). */
export const SHORTCUT_HELP: ReadonlyArray<{ keys: string; label: string; scope: string }> = [
  { keys: 'Ctrl + K', label: 'باز کردن پنل فرمان', scope: 'همه‌جا' },
  { keys: 'G سپس H', label: 'رفتن به خانه', scope: 'همه‌جا' },
  { keys: 'G سپس R', label: 'رفتن به مرور', scope: 'همه‌جا' },
  { keys: 'G سپس L', label: 'رفتن به مسیر یادگیری', scope: 'همه‌جا' },
  { keys: 'G سپس S', label: 'رفتن به تنظیمات', scope: 'همه‌جا' },
  { keys: 'Space', label: 'نشان‌دادن پاسخ کارت', scope: 'مرور' },
  { keys: '1 / 2 / 3 / 4', label: 'ارزیابی دوباره / سخت / خوب / آسان', scope: 'مرور' },
];
