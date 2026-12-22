/**
 * HANASO — appearance preference types (Phase-3 CP-3).
 *
 * Shared by the server prefs store and the client application layer. The
 * choices are intentionally small and honest:
 *  - theme: system | light | dark (the system option follows the OS);
 *  - fontScale: sm | md | lg (a root rem scale — every rem token scales, so
 *    cards/buttons keep their proportions);
 *  - reducedMotion: system | reduce (the app never FORCES motion against the
 *    OS accessibility setting — forcing it is not offered).
 */
export const THEME_CHOICES = ['system', 'light', 'dark'] as const;
export const FONT_SCALE_CHOICES = ['sm', 'md', 'lg'] as const;
export const REDUCED_MOTION_CHOICES = ['system', 'reduce'] as const;

export type ThemeChoice = (typeof THEME_CHOICES)[number];
export type FontScaleChoice = (typeof FONT_SCALE_CHOICES)[number];
export type ReducedMotionChoice = (typeof REDUCED_MOTION_CHOICES)[number];

export interface AppearancePrefs {
  theme: ThemeChoice;
  fontScale: FontScaleChoice;
  reducedMotion: ReducedMotionChoice;
}

export const DEFAULT_APPEARANCE: AppearancePrefs = {
  theme: 'system',
  fontScale: 'md',
  reducedMotion: 'system',
};

function oneOf<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

/** Validate any stored/wire appearance object into safe values. */
export function normalizeAppearance(raw: unknown): AppearancePrefs {
  const record = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  return {
    theme: oneOf(record.theme, THEME_CHOICES, 'system'),
    fontScale: oneOf(record.fontScale, FONT_SCALE_CHOICES, 'md'),
    reducedMotion: oneOf(record.reducedMotion, REDUCED_MOTION_CHOICES, 'system'),
  };
}

/** The effective visual theme for a choice + the OS preference. */
export function resolveTheme(choice: ThemeChoice, systemDark: boolean): 'light' | 'dark' {
  if (choice === 'light') return 'light';
  if (choice === 'dark') return 'dark';
  return systemDark ? 'dark' : 'light';
}
