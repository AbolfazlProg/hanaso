/**
 * HANASO — KANA-SRS WORD-LEVEL STORE (owner mission 2026-12-11 «ادغام سیستم
 * جدید Review»: one card per content item, all review types on one law).
 *
 * ONE row per (userId, kanaId) in kana_srs_cards carries ONE ts-fsrs Card
 * (the kana's single schedule) plus the per-mode performance bookkeeping. The
 * four review methods are assessment modes of that one card — never
 * independent FSRS schedules. Idempotent submit on clientReviewId; a
 * server-pinned review session (kana_srs_sessions) so refresh resumes the
 * same card on the same face; per-kana history in kana_srs_revlogs.
 */
import { and, desc, eq, gte, sql } from 'drizzle-orm';
import type { Card } from 'ts-fsrs';

import { getDbClient } from '@/db/client';
import { runInTx, usingDbTransactions } from '@/db/transactions';
import { fsrsCards, kanaSrsCards, kanaSrsRevlogs, kanaSrsSessions } from '../../../db/schema';
import {
  applyKanaSrsReview,
  buildKanaSrsQueueWithCount,
  createKanaSrsCard,
  derivedPhase,
  ensureCoverageDimensions,
  normalizeDimensionPerf,
  kanaSrsPriority,
  KANA_SRS_DIMENSIONS,
  type KanaDimensionPerf,
  type KanaSrsCard,
  type KanaSrsDimension,
  type KanaSrsQueueEntry,
} from './scheduler';
import type { FsrsProfile } from './engine';
import type { FsrsRating } from '@/modules/fsrs/integration';
import { createEmptyCard } from '@/modules/fsrs';

/** Legacy itemId shape: 'kn-rec-<kanaId>' (DD-119 — the old kana card id). */
export function kanaIdFromLegacyItemId(itemId: string): string | null {
  return itemId.startsWith('kn-rec-') ? itemId.slice('kn-rec-'.length) : null;
}

/* ------------------------------------------------------------------ contracts */

export interface KanaSrsSubmitInput {
  kanaId: string;
  dimension: KanaSrsDimension;
  rating: FsrsRating;
  clientReviewId: string;
  /** Speaking only — the learner recorded + self-rated (analytics, no judging). */
  recorded?: boolean;
}

export type KanaSrsSubmitOutcome = 'applied' | 'duplicate' | 'unknown_kana';

export interface KanaSrsSubmitResult {
  kanaId: string;
  dimension: KanaSrsDimension;
  clientReviewId: string;
  outcome: KanaSrsSubmitOutcome;
  dueAfter?: string;
  stateAfter?: number;
  phaseAfter?: 'coverage' | 'adaptive';
  /** True when the kana's next FSRS due is within the intraday window. */
  requeued?: boolean;
}

/** REVIEW-STABILITY: ONE scan → the queue + the TRUE due count. The count is
 *  PRIMARY review items (distinct kana), never assessment turns. */
export interface KanaSrsQueueWithCount {
  entries: KanaSrsQueueEntry[];
  dueCount: number;
}

export interface KanaSrsStore {
  /** The full due queue (word-level bands: steps → coverage → adaptive). */
  listDueQueue(userId: string, now: Date, limit: number): Promise<KanaSrsQueueEntry[]>;
  /** Count of due kana review items. */
  countDue(userId: string, now: Date): Promise<number>;
  /** REVIEW-STABILITY: the queue + the REAL uncapped due count in ONE scan. */
  listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<KanaSrsQueueWithCount>;
  /** Station-completion enrollment (idempotent — existing cards untouched). */
  enroll(
    userId: string,
    kanaIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }>;
  /** One graded retrieval — idempotent on clientReviewId. */
  submit(
    userId: string,
    input: KanaSrsSubmitInput,
    now: Date,
    profile?: FsrsProfile | null,
  ): Promise<KanaSrsSubmitResult>;
  /** Carry legacy fsrs_cards kn rows into kana_srs_cards (progress preserved). */
  migrateLegacyKanaCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }>;
  /** The incremental coverage migration: ensure every valid mode has a
   *  performance row + first-served instant. Never touches the FSRS card. */
  ensureCoverageDimensions(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanaId: string; dimensions: string[] }> }>;
  /** All cards of a learner (tests/analytics only). */
  listCards(userId: string): Promise<KanaSrsCard[]>;
  /** The per-kana review history (read-only, newest first). */
  listCardHistory(
    userId: string,
    kanaId: string,
  ): Promise<Array<{ dimension: string; rating: string; reviewedAt: Date; dueAfter: Date }>>;
  /* ————— KANA-REVIEW-V6 §7: the server-side review session ————— */
  getSession(userId: string): Promise<KanaSrsSession | null>;
  ensureSession(userId: string, buildQueue: () => Promise<KanaSrsQueueEntry[]>, now: Date): Promise<KanaSrsSession>;
  advanceSession(userId: string, now: Date): Promise<KanaSrsSession>;
  backSession(userId: string, now: Date): Promise<KanaSrsSession | null>;
  markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void>;
  extendSession(userId: string, slice: Array<{ kanaId: string; dimension: string }>): Promise<KanaSrsSession | null>;
  clearSession(userId: string): Promise<void>;
  /* ————— ROOT-FIX (owner mission §۴, 2026-12-08) ————— */
  countReviewsSince(userId: string, since: Date): Promise<number>;
  reconcileSession(
    userId: string,
    buildQueue: () => Promise<KanaSrsQueueEntry[]>,
    now: Date,
    precomputed?: KanaSrsQueueEntry[],
  ): Promise<KanaSrsSession>;
}

/** The pinned review session (V6 §7): queue snapshot + pointer + reveal flag. */
export interface KanaSrsSession {
  userId: string;
  queue: Array<{ kanaId: string; dimension: KanaSrsDimension }>;
  position: number;
  revealed: boolean;
}

const GRADE_NUM: Record<FsrsRating, 1 | 2 | 3 | 4> = { again: 1, hard: 2, good: 3, easy: 4 };

/* --------------------------------------------------------- in-memory (DEV/TEST) */

interface MemCardRow extends KanaSrsCard {
  lastReviewAt?: Date;
  kanaMigratedAt?: string;
}

export class InMemoryKanaSrsStore implements KanaSrsStore {
  private readonly cards = new Map<string, MemCardRow>();
  private readonly seenReviewIds = new Set<string>();
  private readonly revlogs: Array<{
    userId: string;
    kanaId: string;
    dimension: string;
    rating: string;
    reviewedAt: Date;
    dueAfter: Date;
    recorded?: boolean;
  }> = [];
  private readonly sessions = new Map<string, KanaSrsSession>();

  private key(userId: string, kanaId: string): string {
    return `${userId}\u0000${kanaId}`;
  }

  /** DASHBOARD ACTIVITY (home-dashboard CP-1 + the final-quality CP-5 goal
   *  law): read-only revlog rows — the activity/streak AND daily-goal laws'
   *  in-memory source (never a second bookkeeping). Each row carries the
   *  PRIMARY-item identity (the `kana\u0000{itemId}` key the review
   *  queues dedupe on — the method/facet is NOT identity) and the item's
   *  post-rating due. */
  reviewLogForUser(userId: string, since: Date): Array<{ at: Date; itemKey: string; dueAfter: Date }> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.reviewedAt.getTime() >= since.getTime())
      .map((r) => ({ at: r.reviewedAt, itemKey: `kana\u0000${r.kanaId}`, dueAfter: r.dueAfter }));
  }

  async listDueQueue(userId: string, now: Date, limit: number): Promise<KanaSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<KanaSrsQueueWithCount> {
    const serveable: KanaSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      serveable.push({
        ...row,
        validDimensions: KANA_SRS_DIMENSIONS,
        phase: derivedPhase(row, KANA_SRS_DIMENSIONS),
      });
    }
    const { entries, dueCount } = buildKanaSrsQueueWithCount(serveable, now, limit);
    return { entries, dueCount };
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async enroll(
    userId: string,
    kanaIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    const enrolled: string[] = [];
    const already: string[] = [];
    for (const kanaId of kanaIds) {
      const key = this.key(userId, kanaId);
      if (this.cards.has(key)) {
        already.push(kanaId);
        continue;
      }
      this.cards.set(key, createKanaSrsCard(kanaId, station, now));
      enrolled.push(kanaId);
    }
    return { enrolled, already };
  }

  async ensureCoverageDimensions(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanaId: string; dimensions: string[] }> }> {
    const materialized: Array<{ kanaId: string; dimensions: string[] }> = [];
    for (const [key, row] of this.cards) {
      if (!key.startsWith(`${userId}\u0000`)) continue;
      const { card, added } = ensureCoverageDimensions(row, now, KANA_SRS_DIMENSIONS);
      if (added.length > 0) {
        Object.assign(row, card);
        materialized.push({ kanaId: row.kanaId, dimensions: added });
      }
    }
    return { materialized };
  }

  async migrateLegacyKanaCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }> {
    const migrated: string[] = [];
    const skipped: string[] = [];
    const { getFsrsReviewStore } = await import('@/lib/poc/stores');
    const { InMemoryFsrsReviewStore } = await import('@/modules/fsrs/review-store');
    const legacyStore = getFsrsReviewStore();
    const legacyRows =
      legacyStore instanceof InMemoryFsrsReviewStore
        ? (
            legacyStore as unknown as {
              cards: Map<string, { kind: string; card: Card; enrollStationSlug: string }>;
            }
          ).cards
        : null;
    if (!legacyRows) return { migrated, skipped };
    for (const [key, row] of legacyRows) {
      if (!key.startsWith(`${userId}\u0000`)) continue;
      if (row.kind !== 'kn') continue;
      const itemId = key.slice(userId.length + 1);
      const kanaId = kanaIdFromLegacyItemId(itemId);
      if (!kanaId) {
        skipped.push(itemId);
        continue;
      }
      const k = this.key(userId, kanaId);
      if (this.cards.has(k)) {
        skipped.push(kanaId);
      } else {
        // The legacy recognition schedule becomes the KANA's single FSRS card
        // — progress preserved, never reset. The remaining modes enter
        // coverage through ensureCoverageDimensions.
        this.cards.set(k, {
          kanaId,
          enrolledStation: row.enrollStationSlug,
          card: row.card,
          dimensionStats: {
            recognition: {
              covered: true,
              coverageShown: Math.min(2, row.card.reps),
              timesSeen: row.card.reps,
              againCount: 0,
              hardCount: 0,
              hardStreak: 0,
              lastRating: null,
              lastReviewedAt: row.card.last_review ? row.card.last_review.toISOString() : null,
              lastRatings: [],
            },
          },
          introducedAt: { recognition: now.toISOString() },
          phase: 'coverage',
          enrolledAt: now.toISOString(),
          updatedAt: now.toISOString(),
        });
        migrated.push(kanaId);
      }
      row.kind = 'kn-migrated';
    }
    return { migrated, skipped };
  }

  async submit(
    userId: string,
    input: KanaSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<KanaSrsSubmitResult> {
    if (this.seenReviewIds.has(input.clientReviewId)) {
      return {
        kanaId: input.kanaId,
        dimension: input.dimension,
        clientReviewId: input.clientReviewId,
        outcome: 'duplicate',
      };
    }
    const row = this.cards.get(this.key(userId, input.kanaId));
    if (!row) {
      return {
        kanaId: input.kanaId,
        dimension: input.dimension,
        clientReviewId: input.clientReviewId,
        outcome: 'unknown_kana',
      };
    }
    const outcome = applyKanaSrsReview(
      row,
      { kanaId: input.kanaId, dimension: input.dimension, rating: input.rating, validDimensions: KANA_SRS_DIMENSIONS },
      now,
      profile,
    );
    const finalCard = outcome.card;
    const finalSchedule = finalCard.card;
    Object.assign(row, finalCard, { lastReviewAt: now });
    this.seenReviewIds.add(input.clientReviewId);
    this.revlogs.push({
      userId,
      kanaId: input.kanaId,
      dimension: input.dimension,
      rating: input.rating,
      reviewedAt: now,
      dueAfter: finalSchedule.due,
      recorded: input.recorded,
    });
    const requeued = finalSchedule.due.getTime() - now.getTime() <= 45 * 60 * 1000;
    if (requeued) await this.extendSession(userId, [{ kanaId: input.kanaId, dimension: input.dimension }]);
    return {
      kanaId: input.kanaId,
      dimension: input.dimension,
      clientReviewId: input.clientReviewId,
      outcome: 'applied',
      dueAfter: outcome.dueAfter,
      stateAfter: outcome.stateAfter,
      phaseAfter: finalCard.phase,
      requeued,
    };
  }

  async listCards(userId: string): Promise<KanaSrsCard[]> {
    const out: KanaSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      out.push({
        ...row,
        validDimensions: KANA_SRS_DIMENSIONS,
        phase: derivedPhase(row, KANA_SRS_DIMENSIONS),
      });
    }
    return out;
  }

  async listCardHistory(
    userId: string,
    kanaId: string,
  ): Promise<Array<{ dimension: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.kanaId === kanaId)
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }

  async getSession(userId: string): Promise<KanaSrsSession | null> {
    return this.sessions.get(userId) ?? null;
  }

  async ensureSession(
    userId: string,
    buildQueue: () => Promise<KanaSrsQueueEntry[]>,
    now: Date,
  ): Promise<KanaSrsSession> {
    void now;
    const existing = this.sessions.get(userId);
    if (existing && existing.position < existing.queue.length) return existing;
    const entries = await buildQueue();
    const session: KanaSrsSession = {
      userId,
      queue: entries.map((e) => ({ kanaId: e.kanaId, dimension: e.dimension })),
      position: 0,
      revealed: false,
    };
    this.sessions.set(userId, session);
    return session;
  }

  async extendSession(
    userId: string,
    slice: Array<{ kanaId: string; dimension: string }>,
  ): Promise<KanaSrsSession | null> {
    const session = this.sessions.get(userId);
    if (!session || slice.length === 0) return session ?? null;
    const ahead = new Set(session.queue.slice(session.position + 1).map((e) => `${e.kanaId}\u0000${e.dimension}`));
    for (const e of slice) {
      if (ahead.has(`${e.kanaId}\u0000${e.dimension}`)) continue;
      session.queue.push({ kanaId: e.kanaId, dimension: e.dimension as KanaSrsDimension });
      ahead.add(`${e.kanaId}\u0000${e.dimension}`);
    }
    return session;
  }

  async advanceSession(userId: string, now: Date): Promise<KanaSrsSession> {
    void now;
    const session = this.sessions.get(userId);
    if (!session) throw new Error('kana-srs: advance on a session that does not exist');
    session.position = Math.min(session.position + 1, session.queue.length);
    session.revealed = false;
    return session;
  }

  async backSession(userId: string, now: Date): Promise<KanaSrsSession | null> {
    void now;
    const session = this.sessions.get(userId);
    if (!session) return null;
    session.position = Math.max(session.position - 1, 0);
    session.revealed = false;
    return session;
  }

  async markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void> {
    void now;
    const session = this.sessions.get(userId);
    if (session) session.revealed = revealed;
  }

  async clearSession(userId: string): Promise<void> {
    this.sessions.delete(userId);
  }

  async countReviewsSince(userId: string, since: Date): Promise<number> {
    return this.revlogs.filter((r) => r.userId === userId && r.reviewedAt.getTime() >= since.getTime()).length;
  }

  async reconcileSession(
    userId: string,
    buildQueue: () => Promise<KanaSrsQueueEntry[]>,
    now: Date,
    precomputed?: KanaSrsQueueEntry[],
  ): Promise<KanaSrsSession> {
    const existing = this.sessions.get(userId);
    if (!existing || existing.position >= existing.queue.length) {
      return this.ensureSession(userId, buildQueue, now);
    }
    const fresh = precomputed ?? (await buildQueue());
    const { reconcileQueue, assertReconcileInvariants, schedulerPriority } =
      await import('@/modules/review/session-reconcile');
    const result = reconcileQueue(
      {
        queue: existing.queue.map((e) => `${e.kanaId}\u0000${e.dimension}`),
        position: existing.position,
        revealed: existing.revealed,
      },
      fresh.map((e) => ({
        key: `${e.kanaId}\u0000${e.dimension}`,
        dueAt: e.dueAt,
        isFocus: e.isFocus,
        state: e.state,
        order: kanaSrsPriority(e),
      })),
      (en) => en.order ?? schedulerPriority(en),
    );
    assertReconcileInvariants(result);
    const byKey = new Map<string, { kanaId: string; dimension: KanaSrsDimension }>(
      existing.queue.map((e) => [`${e.kanaId}\u0000${e.dimension}`, e] as const),
    );
    for (const e of fresh) byKey.set(`${e.kanaId}\u0000${e.dimension}`, { kanaId: e.kanaId, dimension: e.dimension });
    const merged = result.queue.map((k) => byKey.get(k)!);
    existing.queue = merged;
    existing.position = result.position;
    if (!result.currentPreserved) existing.revealed = false;
    return existing;
  }

  reset(): void {
    this.cards.clear();
    this.seenReviewIds.clear();
    this.revlogs.length = 0;
    this.sessions.clear();
  }
}

/* ------------------------------------------------------------------ Postgres */

function advisoryKey(userId: string): string {
  return `126301:${userId}`;
}

/** Deserialize a persisted ts-fsrs Card (jsonb dates are strings). */
function deserializeCard(raw: Card): Card {
  return {
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

/** Pre-migration safety net: a row that still carries the old per-dimension
 *  schedules but no word-level card gets ONE card from its most mature
 *  dimension (highest reps, then stability, then earliest due). */
function deriveKanaCardFromLegacyDimensions(dimensions: Partial<Record<KanaSrsDimension, Card>>, now: Date): Card {
  const present = KANA_SRS_DIMENSIONS.map((dimension) => ({ dimension, card: dimensions[dimension] })).filter(
    (entry): entry is { dimension: KanaSrsDimension; card: Card } => Boolean(entry.card),
  );
  if (present.length === 0) return createEmptyCard(now);
  present.sort((a, b) => {
    const ac = deserializeCard(a.card);
    const bc = deserializeCard(b.card);
    if (ac.reps !== bc.reps) return bc.reps - ac.reps;
    if (ac.stability !== bc.stability) return bc.stability - ac.stability;
    return ac.due.getTime() - bc.due.getTime();
  });
  return deserializeCard(present[0]!.card);
}

function rowToCard(
  r: {
    kanaId: string;
    enrolledStation: string | null;
    card: Card | null;
    dimensions: Partial<Record<KanaSrsDimension, Card>> | null;
    introducedAt: Record<string, string>;
    dimensionStats: Partial<Record<string, KanaDimensionPerf>> | null;
    phase: string | null;
    enrolledAt: Date;
    updatedAt: Date;
  },
  now: Date = new Date(),
): KanaSrsCard {
  const legacy = (r.dimensions ?? {}) as Partial<Record<KanaSrsDimension, Card>>;
  const kanaCard = r.card ? deserializeCard(r.card) : deriveKanaCardFromLegacyDimensions(legacy, now);
  const dimensionStats: KanaSrsCard['dimensionStats'] = {};
  for (const dimension of KANA_SRS_DIMENSIONS) {
    const perf = r.dimensionStats?.[dimension];
    if (perf) {
      dimensionStats[dimension] = normalizeDimensionPerf(perf);
      continue;
    }
    const legacyCard = legacy[dimension];
    if (legacyCard) {
      dimensionStats[dimension] = normalizeDimensionPerf({
        covered: legacyCard.reps >= 1,
        coverageShown: Math.min(2, legacyCard.reps),
        timesSeen: legacyCard.reps,
        lastRating: null,
      });
    }
  }
  return {
    kanaId: r.kanaId,
    enrolledStation: r.enrolledStation,
    card: kanaCard,
    dimensionStats,
    introducedAt: { ...r.introducedAt },
    phase: derivedPhase({ dimensionStats }, KANA_SRS_DIMENSIONS),
    enrolledAt: r.enrolledAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
    validDimensions: KANA_SRS_DIMENSIONS,
  };
}

export class PgKanaSrsStore implements KanaSrsStore {
  async listDueQueue(userId: string, now: Date, limit: number): Promise<KanaSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<KanaSrsQueueWithCount> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanaSrsCards).where(eq(kanaSrsCards.userId, userId));
    const cards = rows.map((row) => rowToCard(row, now));
    const { entries, dueCount } = buildKanaSrsQueueWithCount(cards, now, limit);
    return { entries, dueCount };
  }

  async enroll(
    userId: string,
    kanaIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    if (kanaIds.length === 0) return { enrolled: [], already: [] };
    return runInTx(async (tx) => {
      const rows = kanaIds.map((kanaId) => {
        const fresh = createKanaSrsCard(kanaId, station, now);
        return {
          userId,
          kanaId,
          enrolledStation: station,
          card: fresh.card,
          dimensions: {},
          legacyDimensions: null,
          introducedAt: fresh.introducedAt,
          dimensionStats: fresh.dimensionStats,
          phase: fresh.phase,
          enrolledAt: now,
          updatedAt: now,
        };
      });
      const inserted = await tx.db
        .insert(kanaSrsCards)
        .values(rows)
        .onConflictDoNothing()
        .returning({ kanaId: kanaSrsCards.kanaId });
      const insertedSet = new Set(inserted.map((r) => r.kanaId));
      return {
        enrolled: kanaIds.filter((id) => insertedSet.has(id)),
        already: kanaIds.filter((id) => !insertedSet.has(id)),
      };
    });
  }

  async ensureCoverageDimensions(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanaId: string; dimensions: string[] }> }> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanaSrsCards).where(eq(kanaSrsCards.userId, userId));
    if (rows.length === 0) return { materialized: [] };
    const materialized: Array<{ kanaId: string; dimensions: string[] }> = [];
    const updates: Array<{
      kanaId: string;
      dimensionStats: KanaSrsCard['dimensionStats'];
      introducedAt: Record<string, string>;
      phase: string;
    }> = [];
    for (const row of rows) {
      const card = rowToCard(row, now);
      const { card: ensured, added } = ensureCoverageDimensions(card, now, KANA_SRS_DIMENSIONS);
      if (added.length > 0) {
        updates.push({
          kanaId: card.kanaId,
          dimensionStats: ensured.dimensionStats,
          introducedAt: ensured.introducedAt,
          phase: ensured.phase,
        });
        materialized.push({ kanaId: card.kanaId, dimensions: added });
      }
    }
    if (updates.length === 0) return { materialized };
    await runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      for (const u of updates) {
        await tx.db
          .update(kanaSrsCards)
          .set({ dimensionStats: u.dimensionStats, introducedAt: u.introducedAt, phase: u.phase, updatedAt: now })
          .where(and(eq(kanaSrsCards.userId, userId), eq(kanaSrsCards.kanaId, u.kanaId)));
      }
    });
    return { materialized };
  }

  async migrateLegacyKanaCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }> {
    /* The cheap probe OUTSIDE the tx: in the steady state (no legacy rows
     * left) this is ONE select. */
    const { db } = getDbClient();
    const [probe] = await db
      .select({ itemId: fsrsCards.itemId })
      .from(fsrsCards)
      .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.kind, 'kn')))
      .limit(1);
    if (!probe) return { migrated: [], skipped: [] };
    return runInTx(async (tx) => {
      const legacy = await tx.db
        .select({
          itemId: fsrsCards.itemId,
          kind: fsrsCards.kind,
          enrolledStation: fsrsCards.enrolledStation,
          card: fsrsCards.card,
        })
        .from(fsrsCards)
        .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.kind, 'kn')));
      const migrated: string[] = [];
      const skipped: string[] = [];
      for (const leg of legacy) {
        const kanaId = kanaIdFromLegacyItemId(leg.itemId);
        if (!kanaId) {
          skipped.push(leg.itemId);
          continue;
        }
        const [existing] = await tx.db
          .select({ kanaId: kanaSrsCards.kanaId })
          .from(kanaSrsCards)
          .where(and(eq(kanaSrsCards.userId, userId), eq(kanaSrsCards.kanaId, kanaId)))
          .limit(1);
        if (existing) {
          skipped.push(kanaId);
        } else {
          await tx.db
            .insert(kanaSrsCards)
            .values({
              userId,
              kanaId,
              enrolledStation: leg.enrolledStation,
              card: leg.card,
              dimensions: {},
              legacyDimensions: null,
              introducedAt: { recognition: now.toISOString() },
              dimensionStats: {
                recognition: {
                  covered: true,
                  coverageShown: Math.min(2, leg.card.reps),
                  timesSeen: leg.card.reps,
                  againCount: 0,
                  hardCount: 0,
                  hardStreak: 0,
                  lastRating: null,
                  lastReviewedAt: leg.card.last_review ? leg.card.last_review.toISOString() : null,
                  lastRatings: [],
                },
              },
              phase: 'coverage',
              kanaMigratedAt: now,
              enrolledAt: now,
              updatedAt: now,
            })
            .onConflictDoNothing();
          migrated.push(kanaId);
        }
        // retire the legacy row (history + revlogs stay; queue stops serving)
        await tx.db
          .update(fsrsCards)
          .set({ kind: 'kn-migrated', updatedAt: now })
          .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.itemId, leg.itemId)));
      }
      return { migrated, skipped };
    });
  }

  async submit(
    userId: string,
    input: KanaSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<KanaSrsSubmitResult> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);

      // Idempotency FIRST — same clientReviewId replays as duplicate.
      const [prior] = await tx.db
        .select({
          kanaId: kanaSrsRevlogs.kanaId,
          dimension: kanaSrsRevlogs.dimension,
          dueAfter: kanaSrsRevlogs.dueAfter,
          cardAfter: kanaSrsRevlogs.cardAfter,
        })
        .from(kanaSrsRevlogs)
        .where(eq(kanaSrsRevlogs.clientReviewId, input.clientReviewId))
        .limit(1);
      if (prior) {
        return {
          kanaId: prior.kanaId,
          dimension: prior.dimension as KanaSrsDimension,
          clientReviewId: input.clientReviewId,
          outcome: 'duplicate' as const,
          dueAfter: prior.dueAfter.toISOString(),
          stateAfter: Number((prior.cardAfter as { state?: number }).state ?? 2),
        };
      }

      const [row] = await tx.db
        .select()
        .from(kanaSrsCards)
        .where(and(eq(kanaSrsCards.userId, userId), eq(kanaSrsCards.kanaId, input.kanaId)))
        .limit(1);
      if (!row) {
        return {
          kanaId: input.kanaId,
          dimension: input.dimension,
          clientReviewId: input.clientReviewId,
          outcome: 'unknown_kana' as const,
        };
      }
      const card = rowToCard(row, now);
      const cardBefore = card.card;

      const outcome = applyKanaSrsReview(
        card,
        {
          kanaId: input.kanaId,
          dimension: input.dimension,
          rating: input.rating,
          validDimensions: KANA_SRS_DIMENSIONS,
        },
        now,
        profile,
      );
      const finalCard = outcome.card;
      const finalSchedule = finalCard.card;

      await tx.db.insert(kanaSrsRevlogs).values({
        userId,
        kanaId: input.kanaId,
        dimension: input.dimension,
        clientReviewId: input.clientReviewId,
        rating: input.rating,
        grade: GRADE_NUM[input.rating],
        cardBefore,
        cardAfter: finalSchedule,
        dueAfter: finalSchedule.due,
        recorded: input.recorded ?? false,
        reviewedAt: now,
      });

      await tx.db
        .update(kanaSrsCards)
        .set({
          card: finalSchedule,
          dimensionStats: finalCard.dimensionStats,
          introducedAt: finalCard.introducedAt,
          phase: finalCard.phase,
          updatedAt: now,
          lastReviewAt: now,
        })
        .where(and(eq(kanaSrsCards.userId, userId), eq(kanaSrsCards.kanaId, input.kanaId)));

      const requeued = finalSchedule.due.getTime() - now.getTime() <= 45 * 60 * 1000;
      if (requeued) {
        const [sess] = await tx.db.select().from(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId)).limit(1);
        if (sess) {
          const queue = [...(sess.queue as Array<{ kanaId: string; dimension: string }>)];
          const ahead = new Set(queue.slice(sess.position).map((e) => `${e.kanaId}\u0000${e.dimension}`));
          if (!ahead.has(`${input.kanaId}\u0000${input.dimension}`)) {
            queue.push({ kanaId: input.kanaId, dimension: input.dimension });
            await tx.db
              .update(kanaSrsSessions)
              .set({ queue, updatedAt: now })
              .where(eq(kanaSrsSessions.userId, userId));
          }
        }
      }

      return {
        kanaId: input.kanaId,
        dimension: input.dimension,
        clientReviewId: input.clientReviewId,
        outcome: 'applied' as const,
        dueAfter: outcome.dueAfter,
        stateAfter: outcome.stateAfter,
        phaseAfter: finalCard.phase,
        requeued,
      };
    });
  }

  async listCards(userId: string): Promise<KanaSrsCard[]> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanaSrsCards).where(eq(kanaSrsCards.userId, userId));
    return rows.map((row) => rowToCard(row));
  }

  async listCardHistory(
    userId: string,
    kanaId: string,
  ): Promise<Array<{ dimension: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    const { db } = getDbClient();
    const rows = await db
      .select({
        dimension: kanaSrsRevlogs.dimension,
        rating: kanaSrsRevlogs.rating,
        reviewedAt: kanaSrsRevlogs.reviewedAt,
        dueAfter: kanaSrsRevlogs.dueAfter,
      })
      .from(kanaSrsRevlogs)
      .where(and(eq(kanaSrsRevlogs.userId, userId), eq(kanaSrsRevlogs.kanaId, kanaId)))
      .orderBy(desc(kanaSrsRevlogs.reviewedAt))
      .limit(100);
    return rows;
  }

  /* ————— the pinned session (Pg — the kana contract verbatim) ————— */

  private rowToSession(r: {
    userId: string;
    queue: Array<{ kanaId: string; dimension: string }>;
    position: number;
    revealed: boolean;
  }): KanaSrsSession {
    return {
      userId: r.userId,
      queue: r.queue.map((e) => ({ kanaId: e.kanaId, dimension: e.dimension as KanaSrsDimension })),
      position: r.position,
      revealed: r.revealed,
    };
  }

  async getSession(userId: string): Promise<KanaSrsSession | null> {
    const { db } = getDbClient();
    const [row] = await db.select().from(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId)).limit(1);
    return row ? this.rowToSession(row) : null;
  }

  async ensureSession(
    userId: string,
    buildQueue: () => Promise<KanaSrsQueueEntry[]>,
    now: Date,
  ): Promise<KanaSrsSession> {
    const existing = await this.getSession(userId);
    if (existing && existing.position < existing.queue.length) return existing;
    const entries = await buildQueue();
    const snapshot = entries.map((e) => ({ kanaId: e.kanaId, dimension: e.dimension }));
    const { db } = getDbClient();
    const [row] = await db
      .insert(kanaSrsSessions)
      .values({ userId, queue: snapshot, position: 0, revealed: false, createdAt: now, updatedAt: now })
      .onConflictDoUpdate({ target: kanaSrsSessions.userId, set: { updatedAt: now } })
      .returning();
    return this.rowToSession(row!);
  }

  async advanceSession(userId: string, now: Date): Promise<KanaSrsSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId)).limit(1);
      if (!row) throw new Error('kana-srs: advance on a session that does not exist');
      const nextPosition = Math.min(row.position + 1, row.queue.length);
      const [updated] = await tx.db
        .update(kanaSrsSessions)
        .set({ position: nextPosition, revealed: false, updatedAt: now })
        .where(eq(kanaSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async backSession(userId: string, now: Date): Promise<KanaSrsSession | null> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId)).limit(1);
      if (!row) return null;
      if (row.position === 0) return this.rowToSession(row);
      const [updated] = await tx.db
        .update(kanaSrsSessions)
        .set({ position: row.position - 1, revealed: false, updatedAt: now })
        .where(eq(kanaSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void> {
    const { db } = getDbClient();
    await db.update(kanaSrsSessions).set({ revealed, updatedAt: now }).where(eq(kanaSrsSessions.userId, userId));
  }

  async extendSession(
    userId: string,
    slice: Array<{ kanaId: string; dimension: string }>,
  ): Promise<KanaSrsSession | null> {
    if (slice.length === 0) return this.getSession(userId);
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId)).limit(1);
      if (!row) return null;
      const ahead = new Set(
        (row.queue as Array<{ kanaId: string; dimension: string }>)
          .slice(row.position + 1)
          .map((e) => `${e.kanaId}\u0000${e.dimension}`),
      );
      const queue = [...(row.queue as Array<{ kanaId: string; dimension: string }>)];
      for (const e of slice) {
        if (ahead.has(`${e.kanaId}\u0000${e.dimension}`)) continue;
        queue.push({ kanaId: e.kanaId, dimension: e.dimension });
        ahead.add(`${e.kanaId}\u0000${e.dimension}`);
      }
      const [updated] = await tx.db
        .update(kanaSrsSessions)
        .set({ queue, updatedAt: new Date() })
        .where(eq(kanaSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async clearSession(userId: string): Promise<void> {
    const { db } = getDbClient();
    await db.delete(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId));
  }

  /* ROOT-FIX (owner mission §۴): the unified counter + the live-merge (Pg). */

  async countReviewsSince(userId: string, since: Date): Promise<number> {
    const { db } = getDbClient();
    const rows = await db
      .select({ one: sql<number>`1` })
      .from(kanaSrsRevlogs)
      .where(and(eq(kanaSrsRevlogs.userId, userId), gte(kanaSrsRevlogs.reviewedAt, since)));
    return rows.length;
  }

  async reconcileSession(
    userId: string,
    buildQueue: () => Promise<KanaSrsQueueEntry[]>,
    now: Date,
    precomputed?: KanaSrsQueueEntry[],
  ): Promise<KanaSrsSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId)).limit(1);
      if (!row || row.position >= row.queue.length) {
        const entries = precomputed ?? (await buildQueue());
        const snapshot = entries.map((e) => ({ kanaId: e.kanaId, dimension: e.dimension }));
        const [inserted] = await tx.db
          .insert(kanaSrsSessions)
          .values({ userId, queue: snapshot, position: 0, revealed: false, createdAt: now, updatedAt: now })
          .onConflictDoUpdate({
            target: kanaSrsSessions.userId,
            set: { queue: snapshot, position: 0, revealed: false, updatedAt: now },
          })
          .returning();
        return this.rowToSession(inserted!);
      }
      const fresh = precomputed ?? (await buildQueue());
      const { reconcileQueue, assertReconcileInvariants, schedulerPriority } =
        await import('@/modules/review/session-reconcile');
      const pinnedQueue = row.queue as Array<{ kanaId: string; dimension: string }>;
      const result = reconcileQueue(
        {
          queue: pinnedQueue.map((e) => `${e.kanaId}\u0000${e.dimension}`),
          position: row.position,
          revealed: row.revealed,
        },
        fresh.map((e) => ({
          key: `${e.kanaId}\u0000${e.dimension}`,
          dueAt: e.dueAt,
          isFocus: e.isFocus,
          state: e.state,
          order: kanaSrsPriority(e),
        })),
        (en) => en.order ?? schedulerPriority(en),
      );
      assertReconcileInvariants(result);
      const byKey = new Map<string, { kanaId: string; dimension: string }>(
        pinnedQueue.map((e) => [`${e.kanaId}\u0000${e.dimension}`, e] as const),
      );
      for (const e of fresh) byKey.set(`${e.kanaId}\u0000${e.dimension}`, { kanaId: e.kanaId, dimension: e.dimension });
      const merged = result.queue.map((k) => byKey.get(k)!);
      const [updated] = await tx.db
        .update(kanaSrsSessions)
        .set({
          queue: merged,
          position: result.position,
          revealed: result.currentPreserved ? row.revealed : false,
          updatedAt: now,
        })
        .where(eq(kanaSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }
}

/** The active store (DATABASE_URL switch — mirrors lib/poc/stores.ts). */
export function createKanaSrsStore(): KanaSrsStore {
  return usingDbTransactions() ? new PgKanaSrsStore() : new InMemoryKanaSrsStore();
}
