/**
 * HANASO — haptic feedback (Phase-3 CP-5).
 *
 * A SUBTLE vibration for meaningful moments only (card flip, a rating sent,
 * an undoable change) — never on every click. Rules:
 *  - one opt-out switch in Settings (default ON);
 *  - `navigator.vibrate` only when it exists AND is enabled — otherwise a
 *    silent no-op (graceful on every unsupported device/desktop);
 *  - tiny patterns (≤30ms total) — feedback, not a shake.
 */
export type HapticKind = 'light' | 'medium' | 'success' | 'warning';

const PATTERNS: Record<HapticKind, number | number[]> = {
  light: 8,
  medium: 16,
  success: [12, 60, 12],
  warning: [30, 70, 30],
};

export const HAPTICS_KEY = 'hanaso.haptics.v1';

export function hapticsEnabled(store: Pick<Storage, 'getItem'> | null = safeStorage()): boolean {
  if (!store) return true;
  try {
    return store.getItem(HAPTICS_KEY) !== 'off';
  } catch {
    return true;
  }
}

export function setHapticsEnabled(on: boolean, store: Pick<Storage, 'setItem'> | null = safeStorage()): void {
  if (!store) return;
  try {
    store.setItem(HAPTICS_KEY, on ? 'on' : 'off');
  } catch {
    /* blocked storage — the choice lives for this session only */
  }
}

function safeStorage(): Storage | null {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Fire the pattern (a no-op when unsupported or turned off). */
export function hapticFeedback(kind: HapticKind): void {
  if (!hapticsEnabled()) return;
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return; // graceful fallback
  try {
    navigator.vibrate(PATTERNS[kind]);
  } catch {
    /* some engines reject patterns — feedback is never essential */
  }
}
