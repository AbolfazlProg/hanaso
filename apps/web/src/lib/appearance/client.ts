/**
 * HANASO — the client appearance application layer (Phase-3 CP-3).
 *
 * The choice is applied through THREE data attributes on <html>:
 *  - data-theme         light | dark (resolved; system follows the OS live)
 *  - data-font-scale    sm | md | lg (a root rem scale — proportions survive)
 *  - data-reduced-motion system | reduce (reduce collapses CSS durations but
 *                      keeps every functional JS feedback — state changes,
 *                      toasts, aria live regions, canvas results)
 * The inline pre-paint script in the root layout applies the same keys before
 * hydration (no flash), then this module keeps them in sync.
 */
import {
  DEFAULT_APPEARANCE,
  normalizeAppearance,
  resolveTheme,
  type AppearancePrefs,
} from '@/modules/appearance/types';

export const THEME_KEY = 'hanaso.theme.v1';
export const FONT_SCALE_KEY = 'hanaso.fontScale.v1';
export const MOTION_KEY = 'hanaso.reducedMotion.v1';

export const APPEARANCE_STORAGE_KEYS = [THEME_KEY, FONT_SCALE_KEY, MOTION_KEY] as const;

function storage(): Storage | null {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage;
  } catch {
    return null; // blocked storage — the defaults still render
  }
}

export function readAppearance(store: Storage | null = storage()): AppearancePrefs {
  if (!store) return { ...DEFAULT_APPEARANCE };
  try {
    return normalizeAppearance({
      theme: store.getItem(THEME_KEY),
      fontScale: store.getItem(FONT_SCALE_KEY),
      reducedMotion: store.getItem(MOTION_KEY),
    });
  } catch {
    return { ...DEFAULT_APPEARANCE };
  }
}

export function writeAppearance(prefs: AppearancePrefs, store: Storage | null = storage()): void {
  if (!store) return;
  try {
    store.setItem(THEME_KEY, prefs.theme);
    store.setItem(FONT_SCALE_KEY, prefs.fontScale);
    store.setItem(MOTION_KEY, prefs.reducedMotion);
  } catch {
    /* blocked storage — the choice still applies for this session */
  }
}

/** Resolve + apply to the document element (safe on the server: no-op). */
export function applyAppearance(
  prefs: AppearancePrefs,
  root: HTMLElement | null = typeof document === 'undefined' ? null : document.documentElement,
  systemDark: boolean = typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
    : false,
): void {
  if (!root) return;
  root.dataset.theme = resolveTheme(prefs.theme, systemDark);
  root.dataset.fontScale = prefs.fontScale;
  root.dataset.reducedMotion = prefs.reducedMotion;
}

/** Read + apply in one step (mount, storage events, settings changes). */
export function applyStoredAppearance(): AppearancePrefs {
  const prefs = readAppearance();
  applyAppearance(prefs);
  return prefs;
}

/** Re-apply when the OS theme flips while the choice is «system». */
export function watchSystemTheme(): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return () => undefined;
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  const onChange = () => applyStoredAppearance();
  query.addEventListener?.('change', onChange);
  return () => query.removeEventListener?.('change', onChange);
}

/** Cross-tab sync (another tab changed the choice). */
export function watchAppearanceStorage(): () => void {
  if (typeof window === 'undefined') return () => undefined;
  const onStorage = (event: StorageEvent) => {
    if (event.key && (APPEARANCE_STORAGE_KEYS as readonly string[]).includes(event.key)) applyStoredAppearance();
  };
  window.addEventListener('storage', onStorage);
  return () => window.removeEventListener('storage', onStorage);
}
