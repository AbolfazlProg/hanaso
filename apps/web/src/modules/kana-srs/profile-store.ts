/**
 * HANASO — FSRS profile store (KANA-REVIEW-V9, 2026-12-06).
 *
 * Persistence for the per-user personalization row (fsrs_profiles). Same
 * family as the kana-srs store: Postgres when DATABASE_URL is set, an
 * in-memory twin for DEV/TEST. Read paths NEVER throw on a missing row —
 * null means "defaults in use" and the engine is built without a profile.
 *
 * The 20-day optimization gate (mission §2: «هر ۲۰ روز … اگر داده کافی
 * وجود دارد») is evaluated HERE: the sufficiency counters are recomputed
 * from the kana revlogs (the truth), and the profile row is only written
 * when BOTH gates pass — otherwise the previous parameters are kept.
 */
import { eq } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import { usingDbTransactions } from '@/db/transactions';
import { fsrsProfiles, kanaSrsRevlogs } from '../../../db/schema';
import { clampRetention, type FsrsProfile } from './engine';

/* ------------------------------------------------------------- contracts */

export interface FsrsProfileStore {
  /** The learner's profile, or null when none exists (defaults in use). */
  get(userId: string): Promise<FsrsProfile | null>;
  /** Create-or-update the desired retention (0.80..0.98 — clamped). */
  setDesiredRetention(userId: string, retention: number, now: Date): Promise<FsrsProfile>;
  /** The 20-day gate (mission §2): persist optimized weights ONLY with
   * sufficient history — returns the decision, honest about every reason. */
  applyOptimization(
    userId: string,
    fitted: number[],
    stats: { reviewCount: number; dayCount: number },
    now: Date,
  ): Promise<
    | { applied: true; profile: FsrsProfile }
    | { applied: false; reason: 'insufficient_history' | 'invalid_weights'; kept: FsrsProfile | null }
  >;
  /** The truth-side sufficiency stats, computed from the kana revlogs
   * (row count + distinct review days) — the gate's input. */
  historyStats(userId: string): Promise<{ reviewCount: number; dayCount: number }>;
}

/** The py-fsrs optimizer's honest sufficiency heuristic (mission §2). */
export const FSRS_OPTIMIZER_MIN_REVIEWS = 400;
export const FSRS_OPTIMIZER_MIN_DAYS = 10;

export function sufficientHistory(stats: { reviewCount: number; dayCount: number }): boolean {
  return stats.reviewCount >= FSRS_OPTIMIZER_MIN_REVIEWS && stats.dayCount >= FSRS_OPTIMIZER_MIN_DAYS;
}

/* --------------------------------------------------- in-memory (DEV/TEST) */

export class InMemoryFsrsProfileStore implements FsrsProfileStore {
  private readonly rows = new Map<string, FsrsProfile>();
  /** Test seam: synthetic revlog history (reviewCount, dayCount). */
  history: { reviewCount: number; dayCount: number } = { reviewCount: 0, dayCount: 0 };

  async get(userId: string): Promise<FsrsProfile | null> {
    return this.rows.get(userId) ?? null;
  }

  async setDesiredRetention(userId: string, retention: number, now: Date): Promise<FsrsProfile> {
    const existing = this.rows.get(userId);
    const profile: FsrsProfile = {
      userId,
      desiredRetention: clampRetention(retention),
      w: existing?.w ?? null,
      reviewCount: existing?.reviewCount ?? 0,
      dayCount: existing?.dayCount ?? 0,
      optimizedAt: existing?.optimizedAt ?? null,
    };
    void now;
    this.rows.set(userId, profile);
    return profile;
  }

  async applyOptimization(
    userId: string,
    fitted: number[],
    stats: { reviewCount: number; dayCount: number },
    now: Date,
  ): Promise<
    | { applied: true; profile: FsrsProfile }
    | { applied: false; reason: 'insufficient_history' | 'invalid_weights'; kept: FsrsProfile | null }
  > {
    if (!sufficientHistory(stats)) {
      return { applied: false, reason: 'insufficient_history', kept: this.rows.get(userId) ?? null };
    }
    if (fitted.length !== 21 || fitted.some((w) => !Number.isFinite(w))) {
      return { applied: false, reason: 'invalid_weights', kept: this.rows.get(userId) ?? null };
    }
    const existing = this.rows.get(userId);
    const profile: FsrsProfile = {
      userId,
      desiredRetention: existing?.desiredRetention ?? 0.9,
      w: fitted,
      reviewCount: stats.reviewCount,
      dayCount: stats.dayCount,
      optimizedAt: now,
    };
    this.rows.set(userId, profile);
    return { applied: true, profile };
  }

  async historyStats(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- signature parity with the Pg twin
    _userId: string,
  ): Promise<{ reviewCount: number; dayCount: number }> {
    return this.history;
  }

  reset(): void {
    this.rows.clear();
    this.history = { reviewCount: 0, dayCount: 0 };
  }
}

/* ------------------------------------------------------------------ Postgres */

export class PgFsrsProfileStore implements FsrsProfileStore {
  async get(userId: string): Promise<FsrsProfile | null> {
    try {
      const { db } = getDbClient();
      const [row] = await db.select().from(fsrsProfiles).where(eq(fsrsProfiles.userId, userId)).limit(1);
      if (!row) return null;
      return {
        userId: row.userId,
        desiredRetention: clampRetention(Number(row.desiredRetention)),
        w: (row.w as number[] | null) ?? null,
        reviewCount: row.reviewCount,
        dayCount: row.dayCount,
        optimizedAt: row.optimizedAt ?? null,
      };
    } catch {
      return null; // fail-open: defaults in use
    }
  }

  async setDesiredRetention(userId: string, retention: number, now: Date): Promise<FsrsProfile> {
    const { db } = getDbClient();
    const [row] = await db
      .insert(fsrsProfiles)
      .values({ userId, desiredRetention: String(clampRetention(retention)), updatedAt: now })
      .onConflictDoUpdate({
        target: fsrsProfiles.userId,
        set: { desiredRetention: String(clampRetention(retention)), updatedAt: now },
      })
      .returning();
    return this.rowToProfile(row!);
  }

  async applyOptimization(
    userId: string,
    fitted: number[],
    stats: { reviewCount: number; dayCount: number },
    now: Date,
  ): Promise<
    | { applied: true; profile: FsrsProfile }
    | { applied: false; reason: 'insufficient_history' | 'invalid_weights'; kept: FsrsProfile | null }
  > {
    if (!sufficientHistory(stats)) {
      return { applied: false, reason: 'insufficient_history', kept: await this.get(userId) };
    }
    if (fitted.length !== 21 || fitted.some((w) => !Number.isFinite(w))) {
      return { applied: false, reason: 'invalid_weights', kept: await this.get(userId) };
    }
    const { db } = getDbClient();
    const [row] = await db
      .insert(fsrsProfiles)
      .values({
        userId,
        w: fitted,
        reviewCount: stats.reviewCount,
        dayCount: stats.dayCount,
        optimizedAt: now,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: fsrsProfiles.userId,
        set: {
          w: fitted,
          reviewCount: stats.reviewCount,
          dayCount: stats.dayCount,
          optimizedAt: now,
          updatedAt: now,
        },
      })
      .returning();
    return { applied: true, profile: this.rowToProfile(row!) };
  }

  async historyStats(userId: string): Promise<{ reviewCount: number; dayCount: number }> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanaSrsRevlogs).where(eq(kanaSrsRevlogs.userId, userId));
    // distinct review DAYS is the honest span metric — a single cram day is
    // 1 day no matter how many reviews landed on it.
    const days = new Set<string>();
    for (const r of rows) days.add(r.reviewedAt.toISOString().slice(0, 10));
    return { reviewCount: rows.length, dayCount: days.size };
  }

  private rowToProfile(r: {
    userId: string;
    desiredRetention: string;
    w: number[] | null;
    reviewCount: number;
    dayCount: number;
    optimizedAt: Date | null;
  }): FsrsProfile {
    return {
      userId: r.userId,
      desiredRetention: clampRetention(Number(r.desiredRetention)),
      w: r.w ?? null,
      reviewCount: r.reviewCount,
      dayCount: r.dayCount,
      optimizedAt: r.optimizedAt ?? null,
    };
  }
}

/** The active profile store (DATABASE_URL switch). */
export function createFsrsProfileStore(): FsrsProfileStore {
  return usingDbTransactions() ? new PgFsrsProfileStore() : new InMemoryFsrsProfileStore();
}
