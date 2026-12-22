// @vitest-environment jsdom
/**
 * FINAL-UX CP-2 — THE PHYSICAL-KEY LAW (the Persian layout).
 *
 * On a Persian OS keyboard the SAME physical keys report layout characters:
 *   KeyG→'ل'  KeyH→'ا'  KeyR→'ق'  KeyL→'م'  KeyS→'س'  KeyK→'ن'
 * and the digit row reports ۱..۴. `event.key` alone killed every shortcut;
 * `event.code` is the layout-independent truth, with key as the fallback.
 * These tests use the REAL payloads a Persian layout produces.
 */
import { describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';

const push = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, refresh: vi.fn(), back: vi.fn(), forward: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
  usePathname: () => '/',
}));

import { KeyboardGoto } from '@/components/shortcuts/keyboard-goto';
import {
  isGotoTrigger,
  isHelpTrigger,
  isPaletteOpenEvent,
  latinLetter,
  ratingFromKey,
  resolveGoto,
} from '@/modules/shortcuts/hotkeys';

/** A REAL Persian-layout payload: the layout char + the physical code. */
function fa(overrides: Partial<KeyboardEventInit> = {}): KeyboardEvent {
  return new KeyboardEvent('keydown', { bubbles: true, ...overrides });
}

const FA = { KeyG: 'ل', KeyH: 'ا', KeyR: 'ق', KeyL: 'م', KeyS: 'س', KeyK: 'ن' } as const;

describe('the physical-key law — pure helpers', () => {
  it('goto works with the SAME physical keys on Persian and English layouts', () => {
    for (const code of ['KeyG', 'KeyH', 'KeyR', 'KeyL', 'KeyS']) {
      const persian = fa({ code, key: (FA as Record<string, string>)[code] });
      const english = fa({ code, key: code.replace('Key', '').toLowerCase() });
      expect(isGotoTrigger(persian), code).toBe(true);
      expect(isGotoTrigger(english), code).toBe(true);
      expect(latinLetter(persian), code).toBe(latinLetter(english));
    }
    expect(resolveGoto(latinLetter(fa({ code: 'KeyH', key: 'ا' })))).toBe('/');
    expect(resolveGoto(latinLetter(fa({ code: 'KeyR', key: 'ق' })))).toBe('/review');
    expect(resolveGoto(latinLetter(fa({ code: 'KeyL', key: 'م' })))).toBe('/learn');
    expect(resolveGoto(latinLetter(fa({ code: 'KeyS', key: 'س' })))).toBe('/settings');
  });

  it('a layout character alone (no code) is never a goto letter', () => {
    expect(latinLetter(fa({ key: 'ل' }))).toBe('');
    expect(latinLetter(fa({ key: 'g' }))).toBe('g');
    expect(latinLetter(fa({ code: 'KeyG', key: 'ل' }))).toBe('g');
  });

  it('Ctrl/Cmd + the physical K opens the palette on BOTH layouts', () => {
    expect(isPaletteOpenEvent(fa({ code: 'KeyK', key: 'ن', ctrlKey: true }))).toBe(true);
    expect(isPaletteOpenEvent(fa({ code: 'KeyK', key: 'k', metaKey: true }))).toBe(true); // macOS Cmd
    expect(isPaletteOpenEvent(fa({ code: 'KeyK', key: 'ن' }))).toBe(false); // no modifier
    expect(isPaletteOpenEvent(fa({ code: 'KeyJ', key: 'إ', ctrlKey: true }))).toBe(false); // wrong key
    expect(isPaletteOpenEvent(fa({ code: 'KeyK', key: 'ن', ctrlKey: true, repeat: true }))).toBe(false); // held key
    // engines without code still work on the latin key
    expect(isPaletteOpenEvent(fa({ key: 'k', ctrlKey: true }))).toBe(true);
  });

  it('help = Shift + the physical Slash — «؟» on Persian, «?» on English', () => {
    expect(isHelpTrigger(fa({ code: 'Slash', key: '؟', shiftKey: true }))).toBe(true);
    expect(isHelpTrigger(fa({ code: 'Slash', key: '?', shiftKey: true }))).toBe(true);
    expect(isHelpTrigger(fa({ key: '?', shiftKey: true }))).toBe(true); // no code fallback
    expect(isHelpTrigger(fa({ code: 'Slash', key: '/', shiftKey: true, ctrlKey: true }))).toBe(false);
  });

  it('the review ratings accept the Persian digit row (۱..۴) and repeats are refused', () => {
    expect(ratingFromKey(fa({ code: 'Digit1', key: '۱' }))).toBe('again');
    expect(ratingFromKey(fa({ code: 'Digit2', key: '۲' }))).toBe('hard');
    expect(ratingFromKey(fa({ code: 'Digit3', key: '۳' }))).toBe('good');
    expect(ratingFromKey(fa({ code: 'Digit4', key: '۴' }))).toBe('easy');
    expect(ratingFromKey(fa({ key: '3' }))).toBe('good'); // latin fallback
    expect(ratingFromKey(fa({ code: 'Digit5', key: '۵' }))).toBeNull();
    expect(isGotoTrigger(fa({ code: 'KeyH', key: 'ا', repeat: true }))).toBe(false);
  });

  it('IME composition never triggers a shortcut', () => {
    expect(isGotoTrigger(fa({ code: 'KeyH', key: 'ا', isComposing: true }))).toBe(false);
    expect(isPaletteOpenEvent(fa({ code: 'KeyK', key: 'ن', ctrlKey: true, isComposing: true }))).toBe(false);
  });
});

describe('KeyboardGoto — the Persian layout, end to end', () => {
  it('physical g then physical h navigates home with Persian characters', () => {
    render(<KeyboardGoto />);
    fireEvent(window, fa({ code: 'KeyG', key: FA.KeyG }));
    fireEvent(window, fa({ code: 'KeyH', key: FA.KeyH }));
    expect(push).toHaveBeenCalledWith('/');
    cleanup();
  });

  it('the English layout still works exactly the same', () => {
    render(<KeyboardGoto />);
    fireEvent(window, fa({ code: 'KeyG', key: 'g' }));
    fireEvent(window, fa({ code: 'KeyS', key: 's' }));
    expect(push).toHaveBeenCalledWith('/settings');
    cleanup();
  });
});
