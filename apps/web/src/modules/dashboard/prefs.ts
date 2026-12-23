/**
 * HANASO — LEARNER PREFS (HOME-DASHBOARD CP-1, 2026-12-20) — server.
 *
 * The one per-learner dashboard-preference store (timezone today; the daily
 * goal + reminder fields arrive with CP-2). Same store-switch pattern as the
 * SRS stores: a Pg twin (upsert — the vocab_writing_prefs pattern) and an
 * in-memory twin for dev/test. Validation lives HERE (single choke point):
 * the timezone must be a real IANA zone; the goal, if set, must be 1..500.
 */
import { eq } from 'drizzle-orm';
import { getDbClient } from '@/db/client';
import { learnerPrefs } from '../../../db/schema';
import { DEFAULT_LEARNER_TZ, isValidTimeZone } from './day-law';
import type { FontScaleChoice, ReducedMotionChoice, ThemeChoice } from '@/modules/appearance/types';
import type { OfflineModeChoice } from '@/modules/offline/mode';

export interface LearnerPrefs {
  timezone: string;
  dailyGoal: number | null;
  reminderEnabled: boolean;
  reminderHour: number;
  /** PHASE-3 CP-3 — appearance & accessibility. */
  theme: ThemeChoice;
  fontScale: FontScaleChoice;
  reducedMotion: ReducedMotionChoice;
  /** FINAL-UX CP-6 — offline review: auto | manual | off. */
  offlineMode: OfflineModeChoice;
  /** OFFLINE-FIRST CP-2 — the SEPARATE manual-sync opt-in (download mode
   * «manual» still syncs automatically unless this is true). */
  offlineManualSync: boolean;
}

export interface LearnerPrefsStore {
  /** The learner's prefs (never null — honest defaults when no row exists). */
  get(userId: string): Promise<LearnerPrefs>;
  /** Persist the given fields (only non-undefined ones are written). */
  save(userId: string, patch: Partial<LearnerPrefs>, now: Date): Promise<LearnerPrefs>;
}

export const DEFAULT_LEARNER_PREFS: LearnerPrefs = {
  timezone: DEFAULT_LEARNER_TZ,
  dailyGoal: null,
  reminderEnabled: false,
  reminderHour: 20,
  theme: 'system',
  fontScale: 'md',
  reducedMotion: 'system',
  offlineMode: 'auto',
  offlineManualSync: false,
};

/** Validate + normalize a prefs patch; returns an error string for bad input. */
export function validatePrefsPatch(patch: Partial<LearnerPrefs>): string | null {
  if (patch.timezone !== undefined && !isValidTimeZone(patch.timezone)) {
    return 'invalid timezone';
  }
  if (patch.dailyGoal !== undefined && patch.dailyGoal !== null) {
    if (!Number.isInteger(patch.dailyGoal) || patch.dailyGoal < 1 || patch.dailyGoal > 500) {
      return 'dailyGoal must be an integer 1..500 or null';
    }
  }
  if (patch.reminderHour !== undefined) {
    if (!Number.isInteger(patch.reminderHour) || patch.reminderHour < 0 || patch.reminderHour > 23) {
      return 'reminderHour must be an integer 0..23';
    }
  }
  if (patch.reminderEnabled !== undefined && typeof patch.reminderEnabled !== 'boolean') {
    return 'reminderEnabled must be boolean';
  }
  if (patch.theme !== undefined && !['system', 'light', 'dark'].includes(patch.theme)) {
    return 'theme must be system, light or dark';
  }
  if (patch.fontScale !== undefined && !['sm', 'md', 'lg'].includes(patch.fontScale)) {
    return 'fontScale must be sm, md or lg';
  }
  if (patch.reducedMotion !== undefined && !['system', 'reduce'].includes(patch.reducedMotion)) {
    return 'reducedMotion must be system or reduce';
  }
  if (patch.offlineMode !== undefined && !['auto', 'manual', 'off'].includes(patch.offlineMode)) {
    return 'offlineMode must be auto, manual or off';
  }
  if (patch.offlineManualSync !== undefined && typeof patch.offlineManualSync !== 'boolean') {
    return 'offlineManualSync must be boolean';
  }
  return null;
}

/* ------------------------------------------------------------------ Pg twin */

export class PgLearnerPrefsStore implements LearnerPrefsStore {
  async get(userId: string): Promise<LearnerPrefs> {
    const { db } = getDbClient();
    const [row] = await db.select().from(learnerPrefs).where(eq(learnerPrefs.userId, userId)).limit(1);
    if (!row) return { ...DEFAULT_LEARNER_PREFS };
    return rowToPrefs(row);
  }

  async save(userId: string, patch: Partial<LearnerPrefs>, now: Date): Promise<LearnerPrefs> {
    const { db } = getDbClient();
    const current = await this.get(userId);
    const merged: LearnerPrefs = { ...current, ...stripUndefined(patch) };
    await db
      .insert(learnerPrefs)
      .values({
        userId,
        timezone: merged.timezone,
        dailyGoal: merged.dailyGoal,
        reminderEnabled: merged.reminderEnabled,
        reminderHour: merged.reminderHour,
        theme: merged.theme,
        fontScale: merged.fontScale,
        reducedMotion: merged.reducedMotion,
        offlineMode: merged.offlineMode,
        offlineManualSync: merged.offlineManualSync,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: learnerPrefs.userId,
        set: {
          timezone: merged.timezone,
          dailyGoal: merged.dailyGoal,
          reminderEnabled: merged.reminderEnabled,
          reminderHour: merged.reminderHour,
          theme: merged.theme,
          fontScale: merged.fontScale,
          reducedMotion: merged.reducedMotion,
          offlineMode: merged.offlineMode,
          offlineManualSync: merged.offlineManualSync,
          updatedAt: now,
        },
      });
    return merged;
  }
}

function rowToPrefs(row: {
  timezone: string;
  dailyGoal: number | null;
  reminderEnabled: boolean;
  reminderHour: number;
  theme: string;
  fontScale: string;
  reducedMotion: string;
  offlineMode: string;
  offlineManualSync: boolean;
}): LearnerPrefs {
  return {
    timezone: row.timezone,
    dailyGoal: row.dailyGoal,
    reminderEnabled: row.reminderEnabled,
    reminderHour: row.reminderHour,
    theme: normalizeChoice<ThemeChoice>(row.theme, ['system', 'light', 'dark'], 'system'),
    fontScale: normalizeChoice<FontScaleChoice>(row.fontScale, ['sm', 'md', 'lg'], 'md'),
    reducedMotion: normalizeChoice<ReducedMotionChoice>(row.reducedMotion, ['system', 'reduce'], 'system'),
    offlineMode: normalizeChoice<OfflineModeChoice>(row.offlineMode, ['auto', 'manual', 'off'], 'auto'),
    offlineManualSync: row.offlineManualSync === true,
  };
}

function normalizeChoice<T extends string>(value: string, allowed: readonly T[], fallback: T): T {
  return (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

/* ------------------------------------------------- in-memory twin (dev/test) */

export class InMemoryLearnerPrefsStore implements LearnerPrefsStore {
  private readonly rows = new Map<string, LearnerPrefs>();

  async get(userId: string): Promise<LearnerPrefs> {
    return this.rows.get(userId) ? { ...this.rows.get(userId)! } : { ...DEFAULT_LEARNER_PREFS };
  }

  async save(userId: string, patch: Partial<LearnerPrefs>, now: Date): Promise<LearnerPrefs> {
    void now;
    const current = await this.get(userId);
    const merged = { ...current, ...stripUndefined(patch) };
    this.rows.set(userId, merged);
    return { ...merged };
  }
}

function stripUndefined<T extends object>(obj: T): Partial<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) out[k] = v;
  }
  return out as Partial<T>;
}
