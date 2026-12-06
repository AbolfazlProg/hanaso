/**
 * HANASO — KANA-SRS per-user FSRS engine (KANA-REVIEW-V9, 2026-12-06).
 *
 * Mission §2: «تنظیم Desired Retention و پارامترهای شخصی Scheduler» — the
 * engine instance is built FROM THE LEARNER'S PROFILE ROW (fsrs_profiles)
 * instead of the global defaults:
 *   request_retention = profile.desiredRetention (0.80..0.98, default 0.9)
 *   w                 = profile.w ?? default 21 weights
 * No profile row → the exact same default engine as before (fail-open; the
 * scheduling math NEVER changes just because 20 days passed — mission §2).
 *
 * The store's submit path and the resolver's button previews both build
 * their engine through here, so a graded card and its preview always agree.
 */
import { fsrs, generatorParameters, type FSRS } from 'ts-fsrs';

/** The personalization profile (fsrs_profiles row shape, relaxed for DEV). */
export interface FsrsProfile {
  userId: string;
  desiredRetention: number;
  /** null = the default weights are in use (never optimized yet). */
  w: number[] | null;
  reviewCount: number;
  dayCount: number;
  optimizedAt: Date | null;
}

/** The engine for a profile — defaults when the profile is absent/null. */
export function engineFor(profile: FsrsProfile | null): FSRS {
  const params = generatorParameters({
    enable_fuzz: false,
    request_retention: clampRetention(profile?.desiredRetention ?? 0.9),
    ...(profile?.w && profile.w.length === 21 ? { w: profile.w } : {}),
  });
  return fsrs(params);
}

export function clampRetention(value: number): number {
  if (!Number.isFinite(value)) return 0.9;
  return Math.min(0.98, Math.max(0.8, value));
}
