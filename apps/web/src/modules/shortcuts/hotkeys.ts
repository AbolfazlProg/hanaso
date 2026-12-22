/**
 * HANASO — keyboard shortcut laws (Phase-3 CP-4) — PURE, testable.
 *
 * The guards are the whole point:
 *  - a shortcut NEVER fires while the learner is typing (input/textarea/
 *    select/contentEditable) or drawing on the Writing Canvas;
 *  - the goto prefix is a plain `g` (no modifier held — Ctrl+G etc. belong to
 *    the browser);
 *  - the palette opens with Ctrl/Cmd+K or a plain `?`;
 *  - the review rating keys (Space/Enter reveal, 1..4 rate) live in the review
 *    runners' own contract and are listed here for the help surface only.
 */

export const GOTO_PREFIX = 'g';
export const GOTO_TIMEOUT_MS = 1400;

/** `g` then h/r/l/s — the destination for the second key (null = not a goto). */
export function resolveGoto(key: string): string | null {
  switch (key) {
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

/** True when the event's target is a typing/drawing surface — hotkeys must not fire. */
export function shouldIgnoreHotkey(event: KeyboardEvent): boolean {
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

/** A goto second-key candidate: a plain key, no modifiers held. */
export function isGotoTrigger(event: KeyboardEvent): boolean {
  if (event.ctrlKey || event.metaKey || event.altKey) return false;
  if (event.key.length !== 1) return false;
  return true;
}

/** Ctrl/Cmd+K — the palette. */
export function isPaletteOpenEvent(event: KeyboardEvent): boolean {
  return (event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k';
}

/** A plain `?` (Shift+/) also opens the palette — never while typing. */
export function isHelpTrigger(event: KeyboardEvent): boolean {
  return !event.ctrlKey && !event.metaKey && !event.altKey && event.key === '?';
}

/** The shortcut list the help surface shows (keys → what happens). */
export const SHORTCUT_HELP: ReadonlyArray<{ keys: string; label: string; scope: string }> = [
  { keys: 'Ctrl + K / Cmd + K', label: 'باز کردن پنل فرمان', scope: 'همه‌جا' },
  { keys: '?', label: 'پنل فرمان و راهنمای میانبرها', scope: 'همه‌جا' },
  { keys: 'g سپس h', label: 'رفتن به خانه', scope: 'همه‌جا' },
  { keys: 'g سپس r', label: 'رفتن به مرور', scope: 'همه‌جا' },
  { keys: 'g سپس l', label: 'رفتن به مسیر یادگیری', scope: 'همه‌جا' },
  { keys: 'g سپس s', label: 'رفتن به تنظیمات', scope: 'همه‌جا' },
  { keys: 'Space / Enter', label: 'نشان‌دادن پاسخ کارت', scope: 'مرور' },
  { keys: '1 / 2 / 3 / 4', label: 'ارزیابی دوباره / سخت / خوب / آسان', scope: 'مرور' },
];
