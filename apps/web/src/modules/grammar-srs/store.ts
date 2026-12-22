/**
 * HANASO — GRAMMAR-SRS STORE (GRAMMAR-REVIEW mission 2026-12-16: «یک گرامر،
 * یک کارت اصلی، یک FSRS، سه وجه»).
 *
 * The grammar's ONE review item + its three assessment faces (recall /
 * translation / fill-blank) — persisted in `app.grammar_srs_cards` (one row
 * per (learner, grammar)) with the per-face bookkeeping in `mode_stats`
 * jsonb. The revlogs land in `app.grammar_srs_revlogs` (idempotent on
 * clientReviewId). NO face ever carries its own schedule: the faces are
 * SUB-INFORMATION of the one card.
 *
 * NO session machinery lives here: the ONE pinned review session
 * (`review_all_sessions`) owns every queue/pointer/reveal for every content
 * type — this store only reads/writes review items.
 *
 * The legacy carry (`migrateLegacyGrammarCards`) retires the old
 * single-method `gr` row: the legacy schedule becomes the grammar's single
 * FSRS card (progress preserved, never reset); the first canonical face's
 * performance row seeds from the legacy row's real reps (never a guessed
 * rating); the legacy row retires (kind → 'gr-migrated') so the old queue
 * stops serving it. ONLY grammars whose authored dossier exists migrate — a
 * grammar without engine content keeps its legacy card honestly. Idempotent
 * — retired rows never re-migrate.
 */
import { and, eq, sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import { runInTx, usingDbTransactions } from '@/db/transactions';
import { fsrsCards, grammarSrsCards, grammarSrsRevlogs } from '../../../db/schema';
import { createEmptyCard, type Card } from '@/modules/fsrs';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import type { FsrsRating } from '@/modules/fsrs/integration';
import { grammarEngineEligible, grammarIdOfLegacyItem, validGrammarModesForId } from './resolve';
import {
  applyGrammarSrsReview,
  buildGrammarSrsQueueWithCount,
  createGrammarSrsCard,
  ensureCoverageGrammarModes,
  type GrammarSrsCard,
  type GrammarSrsMode,
  type GrammarSrsQueueEntry,
} from './scheduler';

export interface GrammarSrsSubmitInput {
  grammarId: string;
  mode: GrammarSrsMode;
  rating: FsrsRating;
  /** Idempotency key — the same submission replays as a duplicate. */
  clientReviewId: string;
  recorded?: boolean;
}

export type GrammarSrsSubmitResult =
  | {
      grammarId: string;
      mode: GrammarSrsMode;
      clientReviewId: string;
      outcome: 'applied';
      dueAfter: string;
      stateAfter: number;
    }
  | {
      grammarId: string;
      mode: GrammarSrsMode;
      clientReviewId: string;
      outcome: 'duplicate';
      dueAfter: string;
      stateAfter: number;
    }
  | { grammarId: string; mode: GrammarSrsMode; clientReviewId: string; outcome: 'unknown_grammar' };

export interface GrammarSrsStore {
  listDueQueue(userId: string, now: Date, limit: number): Promise<GrammarSrsQueueEntry[]>;
  countDue(userId: string, now: Date): Promise<number>;
  listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: GrammarSrsQueueEntry[]; dueCount: number }>;
  enroll(
    userId: string,
    grammarIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }>;
  submit(
    userId: string,
    input: GrammarSrsSubmitInput,
    now: Date,
    profile?: FsrsProfile | null,
  ): Promise<GrammarSrsSubmitResult>;
  /** Carry legacy fsrs_cards gr rows into grammar_srs_cards (progress
   *  preserved, the legacy row retired — ONE schedule per grammar). */
  migrateLegacyGrammarCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }>;
  /** The incremental coverage migration (idempotent; never touches the FSRS
   *  card). */
  ensureCoverageGrammarModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ grammarId: string; modes: string[] }> }>;
  listCards(userId: string): Promise<GrammarSrsCard[]>;
  listCardHistory(
    userId: string,
    grammarId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>>;
}

/* ----------------------------------------------------------- row mapping */

interface GrammarRow {
  userId: string;
  grammarId: string;
  enrolledStation: string | null;
  card: Card | null;
  introducedAt: Record<string, string>;
  modeStats: Record<string, unknown>;
  phase: string;
  enrolledAt: Date;
  updatedAt: Date;
  lastReviewAt: Date | null;
}

/** Postgres jsonb stores the ts-fsrs Card's dates as strings — deserialize
 * (the kana/vocab/kanji pg stores' contract verbatim). */
function deserializeCard(raw: Card): Card {
  return {
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

function rowToCard(row: GrammarRow, now: Date): GrammarSrsCard {
  const card: GrammarSrsCard = {
    grammarId: row.grammarId,
    enrolledStation: row.enrolledStation,
    // a pre-mode row without the single card: an honest empty New card (never
    // a guessed schedule — the migration seeds real ones)
    card: row.card ? deserializeCard(row.card) : createEmptyCard(now),
    modeStats: row.modeStats as GrammarSrsCard['modeStats'],
    introducedAt: row.introducedAt as GrammarSrsCard['introducedAt'],
    phase: row.phase === 'adaptive' ? 'adaptive' : 'coverage',
    enrolledAt: row.enrolledAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
  /* THE CONTENT-VALIDITY GATE — resolved at read time from the authored
   * dossier (a face without its exercise content is never valid), never
   * persisted, never guessed. */
  card.validModes = validGrammarModesForId(row.grammarId);
  return card;
}

/** The legacy `gr` face's carry: the first canonical face's performance row
 * seeds from the legacy row's real reps — never a guessed rating (the kanji
 * recognition carry's law verbatim). Date-shape safe: a card that round
 * tripped PG jsonb carries its dates as ISO strings. */
function legacyCarryModeStats(legacyCard: Card): GrammarSrsCard['modeStats'] {
  const lastReview = legacyCard.last_review ? new Date(legacyCard.last_review as unknown as string | Date) : null;
  return {
    recall: {
      covered: true,
      coverageShown: Math.min(2, legacyCard.reps),
      timesSeen: legacyCard.reps,
      againCount: 0,
      hardCount: 0,
      hardStreak: 0,
      lastRating: null,
      lastReviewedAt: lastReview && !Number.isNaN(lastReview.getTime()) ? lastReview.toISOString() : null,
      lastRatings: [],
    },
  };
}

/* --------------------------------------------------- in-memory (DEV/TEST) */

export class InMemoryGrammarSrsStore implements GrammarSrsStore {
  private readonly cards = new Map<string, GrammarSrsCard & { lastReviewAt?: Date }>();
  private readonly seenReviewIds = new Set<string>();
  private readonly revlogs: Array<{
    userId: string;
    grammarId: string;
    mode: string;
    rating: string;
    reviewedAt: Date;
    dueAfter: Date;
  }> = [];

  private key(userId: string, grammarId: string): string {
    return `${userId}\u0000${grammarId}`;
  }

  /** DASHBOARD ACTIVITY (home-dashboard CP-1 + the final-quality CP-5 goal
   *  law): read-only revlog rows — the activity/streak AND daily-goal laws'
   *  in-memory source (never a second bookkeeping). Each row carries the
   *  PRIMARY-item identity (the `grammar\u0000{itemId}` key the review
   *  queues dedupe on — the method/facet is NOT identity) and the item's
   *  post-rating due. */
  reviewLogForUser(userId: string, since: Date): Array<{ at: Date; itemKey: string; dueAfter: Date }> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.reviewedAt.getTime() >= since.getTime())
      .map((r) => ({ at: r.reviewedAt, itemKey: `grammar\u0000${r.grammarId}`, dueAfter: r.dueAfter }));
  }

  async listDueQueue(userId: string, now: Date, limit: number): Promise<GrammarSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: GrammarSrsQueueEntry[]; dueCount: number }> {
    const cards: GrammarSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const { lastReviewAt: _lastReviewAt, ...rest } = row;
      void _lastReviewAt;
      cards.push({ ...rest, validModes: validGrammarModesForId(row.grammarId) });
    }
    return buildGrammarSrsQueueWithCount(cards, now, limit);
  }

  async enroll(
    userId: string,
    grammarIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    const enrolled: string[] = [];
    const already: string[] = [];
    for (const grammarId of grammarIds) {
      const k = this.key(userId, grammarId);
      if (this.cards.has(k)) {
        already.push(grammarId);
        continue;
      }
      const fresh = createGrammarSrsCard(grammarId, station, now, validGrammarModesForId(grammarId));
      this.cards.set(k, fresh);
      enrolled.push(grammarId);
    }
    return { enrolled, already };
  }

  async ensureCoverageGrammarModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ grammarId: string; modes: string[] }> }> {
    const materialized: Array<{ grammarId: string; modes: string[] }> = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const valid = validGrammarModesForId(row.grammarId);
      const { card, added } = ensureCoverageGrammarModes(row, now, valid);
      if (added.length > 0) {
        Object.assign(row, card);
        materialized.push({ grammarId: row.grammarId, modes: added });
      }
    }
    return { materialized };
  }

  async migrateLegacyGrammarCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }> {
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
      if (row.kind !== 'gr') continue;
      const itemId = key.slice(userId.length + 1);
      const grammarId = grammarIdOfLegacyItem(itemId);
      /* only a grammar whose authored dossier exists migrates — a grammar
       * without engine content keeps its legacy card honestly (it would have
       * NO valid face on the engine and would never be served again). */
      if (!grammarId || !grammarEngineEligible(grammarId)) {
        skipped.push(itemId);
        continue;
      }
      const k = this.key(userId, grammarId);
      if (this.cards.has(k)) {
        skipped.push(grammarId);
      } else {
        // The legacy schedule becomes the grammar's single FSRS card —
        // progress preserved, never reset. The first canonical face's perf
        // seeds from the legacy row's real reps (never a guessed rating).
        this.cards.set(k, {
          ...createGrammarSrsCard(grammarId, row.enrollStationSlug, now, validGrammarModesForId(grammarId)),
          card: row.card,
          modeStats: legacyCarryModeStats(row.card),
          updatedAt: now.toISOString(),
        });
        migrated.push(grammarId);
      }
      row.kind = 'gr-migrated';
    }
    return { migrated, skipped };
  }

  async submit(
    userId: string,
    input: GrammarSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<GrammarSrsSubmitResult> {
    if (this.seenReviewIds.has(input.clientReviewId)) {
      return { ...input, outcome: 'duplicate', dueAfter: '', stateAfter: 2 };
    }
    const row = this.cards.get(this.key(userId, input.grammarId));
    if (!row) {
      return { ...input, outcome: 'unknown_grammar' };
    }
    const outcome = applyGrammarSrsReview(
      row,
      {
        grammarId: input.grammarId,
        mode: input.mode,
        rating: input.rating,
        validModes: validGrammarModesForId(input.grammarId),
      },
      now,
      profile,
    );
    const finalCard = outcome.card;
    Object.assign(row, finalCard, { lastReviewAt: now });
    this.seenReviewIds.add(input.clientReviewId);
    this.revlogs.push({
      userId,
      grammarId: input.grammarId,
      mode: input.mode,
      rating: input.rating,
      reviewedAt: now,
      dueAfter: finalCard.card.due,
    });
    return {
      ...input,
      outcome: 'applied',
      dueAfter: outcome.dueAfter,
      stateAfter: outcome.stateAfter,
    };
  }

  async listCards(userId: string): Promise<GrammarSrsCard[]> {
    const out: GrammarSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const { lastReviewAt: _lastReviewAt, ...rest } = row;
      void _lastReviewAt;
      out.push({ ...rest, validModes: validGrammarModesForId(row.grammarId) });
    }
    return out;
  }

  async listCardHistory(
    userId: string,
    grammarId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.grammarId === grammarId)
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }
}

/* ---------------------------------------------------------------- Postgres */

function advisoryKey(userId: string): string {
  return `126600:${userId}`;
}

export class PgGrammarSrsStore implements GrammarSrsStore {
  async listDueQueue(userId: string, now: Date, limit: number): Promise<GrammarSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: GrammarSrsQueueEntry[]; dueCount: number }> {
    const { db } = getDbClient();
    const rows = await db.select().from(grammarSrsCards).where(eq(grammarSrsCards.userId, userId));
    const cards = rows.map((row) =>
      rowToCard(
        {
          ...row,
          modeStats: row.modeStats ?? {},
          introducedAt: row.introducedAt ?? {},
          phase: row.phase ?? 'coverage',
          enrolledAt: row.enrolledAt ?? now,
          updatedAt: row.updatedAt ?? now,
          lastReviewAt: row.lastReviewAt ?? null,
        },
        now,
      ),
    );
    return buildGrammarSrsQueueWithCount(cards, now, limit);
  }

  async enroll(
    userId: string,
    grammarIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    if (grammarIds.length === 0) return { enrolled: [], already: [] };
    return runInTx(async (tx) => {
      const rows = grammarIds.map((grammarId) => {
        const fresh = createGrammarSrsCard(grammarId, station, now, validGrammarModesForId(grammarId));
        return {
          userId,
          grammarId,
          enrolledStation: station,
          card: fresh.card,
          introducedAt: fresh.introducedAt,
          modeStats: fresh.modeStats,
          phase: fresh.phase,
          enrolledAt: now,
          updatedAt: now,
        };
      });
      const inserted = await tx.db
        .insert(grammarSrsCards)
        .values(rows)
        .onConflictDoNothing()
        .returning({ grammarId: grammarSrsCards.grammarId });
      const insertedSet = new Set(inserted.map((r) => r.grammarId));
      return {
        enrolled: grammarIds.filter((id) => insertedSet.has(id)),
        already: grammarIds.filter((id) => !insertedSet.has(id)),
      };
    });
  }

  async ensureCoverageGrammarModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ grammarId: string; modes: string[] }> }> {
    const { db } = getDbClient();
    const rows = await db.select().from(grammarSrsCards).where(eq(grammarSrsCards.userId, userId));
    if (rows.length === 0) return { materialized: [] };
    const materialized: Array<{ grammarId: string; modes: string[] }> = [];
    const updates: Array<{
      grammarId: string;
      modeStats: GrammarSrsCard['modeStats'];
      introducedAt: Record<string, string>;
    }> = [];
    for (const row of rows) {
      const card = rowToCard(
        {
          ...row,
          modeStats: row.modeStats ?? {},
          introducedAt: row.introducedAt ?? {},
          phase: row.phase ?? 'coverage',
        },
        now,
      );
      const valid = validGrammarModesForId(row.grammarId);
      const { card: next, added } = ensureCoverageGrammarModes(card, now, valid);
      if (added.length > 0) {
        updates.push({ grammarId: row.grammarId, modeStats: next.modeStats, introducedAt: next.introducedAt });
        materialized.push({ grammarId: row.grammarId, modes: added });
      }
    }
    for (const u of updates) {
      await db
        .update(grammarSrsCards)
        .set({ modeStats: u.modeStats, introducedAt: u.introducedAt, updatedAt: now })
        .where(and(eq(grammarSrsCards.userId, userId), eq(grammarSrsCards.grammarId, u.grammarId)));
    }
    return { materialized };
  }

  async migrateLegacyGrammarCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const migrated: string[] = [];
      const skipped: string[] = [];
      const legacy = await tx.db
        .select({
          itemId: fsrsCards.itemId,
          kind: fsrsCards.kind,
          enrolledStation: fsrsCards.enrolledStation,
          card: fsrsCards.card,
        })
        .from(fsrsCards)
        .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.kind, 'gr')));
      for (const row of legacy) {
        const grammarId = grammarIdOfLegacyItem(row.itemId);
        /* only a grammar whose authored dossier exists migrates — a grammar
         * without engine content keeps its legacy card honestly. */
        if (!grammarId || !grammarEngineEligible(grammarId)) {
          skipped.push(row.itemId);
          continue;
        }
        const [existing] = await tx.db
          .select({ grammarId: grammarSrsCards.grammarId })
          .from(grammarSrsCards)
          .where(and(eq(grammarSrsCards.userId, userId), eq(grammarSrsCards.grammarId, grammarId)))
          .limit(1);
        if (existing) {
          skipped.push(grammarId);
        } else {
          const legacyCard = row.card as Card;
          await tx.db
            .insert(grammarSrsCards)
            .values({
              userId,
              grammarId,
              enrolledStation: row.enrolledStation,
              card: legacyCard,
              introducedAt: { recall: now.toISOString() },
              modeStats: legacyCarryModeStats(legacyCard),
              phase: 'coverage',
              enrolledAt: now,
              updatedAt: now,
            })
            .onConflictDoNothing();
          migrated.push(grammarId);
        }
        await tx.db
          .update(fsrsCards)
          .set({ kind: 'gr-migrated', updatedAt: now })
          .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.itemId, row.itemId)));
      }
      return { migrated, skipped };
    });
  }

  async submit(
    userId: string,
    input: GrammarSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<GrammarSrsSubmitResult> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);

      // Idempotency FIRST — the same clientReviewId replays as duplicate.
      const [prior] = await tx.db
        .select({
          grammarId: grammarSrsRevlogs.grammarId,
          mode: grammarSrsRevlogs.mode,
          dueAfter: grammarSrsRevlogs.dueAfter,
          cardAfter: grammarSrsRevlogs.cardAfter,
        })
        .from(grammarSrsRevlogs)
        .where(eq(grammarSrsRevlogs.clientReviewId, input.clientReviewId))
        .limit(1);
      if (prior) {
        return {
          grammarId: prior.grammarId,
          mode: prior.mode as GrammarSrsMode,
          clientReviewId: input.clientReviewId,
          outcome: 'duplicate' as const,
          dueAfter: prior.dueAfter.toISOString(),
          stateAfter: Number((prior.cardAfter as { state?: number }).state ?? 2),
        };
      }

      const [row] = await tx.db
        .select()
        .from(grammarSrsCards)
        .where(and(eq(grammarSrsCards.userId, userId), eq(grammarSrsCards.grammarId, input.grammarId)))
        .limit(1);
      if (!row) {
        return { ...input, outcome: 'unknown_grammar' as const };
      }
      const card = rowToCard(
        {
          ...row,
          modeStats: row.modeStats ?? {},
          introducedAt: row.introducedAt ?? {},
          phase: row.phase ?? 'coverage',
        },
        now,
      );
      const outcome = applyGrammarSrsReview(
        card,
        {
          grammarId: input.grammarId,
          mode: input.mode,
          rating: input.rating,
          validModes: validGrammarModesForId(input.grammarId),
        },
        now,
        profile,
      );
      const finalCard = outcome.card;
      await tx.db
        .update(grammarSrsCards)
        .set({
          card: finalCard.card,
          modeStats: finalCard.modeStats,
          introducedAt: finalCard.introducedAt,
          phase: finalCard.phase,
          lastReviewAt: now,
          updatedAt: now,
        })
        .where(and(eq(grammarSrsCards.userId, userId), eq(grammarSrsCards.grammarId, input.grammarId)));
      await tx.db.insert(grammarSrsRevlogs).values({
        userId,
        grammarId: input.grammarId,
        mode: input.mode,
        clientReviewId: input.clientReviewId,
        rating: input.rating,
        grade: { again: 1, hard: 2, good: 3, easy: 4 }[input.rating],
        cardBefore: card.card,
        cardAfter: finalCard.card,
        dueAfter: finalCard.card.due,
        reviewedAt: now,
      });
      return {
        ...input,
        outcome: 'applied' as const,
        dueAfter: outcome.dueAfter,
        stateAfter: outcome.stateAfter,
      };
    });
  }

  async listCards(userId: string): Promise<GrammarSrsCard[]> {
    const { db } = getDbClient();
    const rows = await db.select().from(grammarSrsCards).where(eq(grammarSrsCards.userId, userId));
    const now = new Date();
    return rows.map((row) =>
      rowToCard(
        {
          ...row,
          modeStats: row.modeStats ?? {},
          introducedAt: row.introducedAt ?? {},
          phase: row.phase ?? 'coverage',
        },
        now,
      ),
    );
  }

  async listCardHistory(
    userId: string,
    grammarId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    const { db } = getDbClient();
    const rows = await db
      .select()
      .from(grammarSrsRevlogs)
      .where(and(eq(grammarSrsRevlogs.userId, userId), eq(grammarSrsRevlogs.grammarId, grammarId)));
    return rows
      .map((r) => ({ mode: r.mode, rating: r.rating, reviewedAt: r.reviewedAt, dueAfter: r.dueAfter }))
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }
}

/** The active store (DATABASE_URL switch — mirrors lib/poc/stores.ts). */
export function createGrammarSrsStore(): GrammarSrsStore {
  return usingDbTransactions() ? new PgGrammarSrsStore() : new InMemoryGrammarSrsStore();
}
