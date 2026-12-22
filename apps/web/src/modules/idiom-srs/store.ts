/**
 * HANASO — IDIOM-SRS STORE (IDIOM-REVIEW mission 2026-12-19: «یک اصطلاح، یک
 * Review Item، دو وجه، یک FSRS»).
 *
 * The idiom's ONE review item + its TWO assessment faces (ja-meaning /
 * meaning-ja) — persisted in `app.idiom_srs_cards` (one row per (learner,
 * idiom)) with the per-face bookkeeping in `mode_stats` jsonb. The revlogs
 * land in `app.idiom_srs_revlogs` (idempotent on clientReviewId). NO face ever
 * carries its own schedule: the faces are SUB-INFORMATION of the one card.
 *
 * NO session machinery lives here: the ONE pinned review session
 * (`review_all_sessions`) owns every queue/pointer/reveal for every content
 * type — this store only reads/writes review items.
 *
 * There is NO legacy carry: idioms are a NEW content type; no pre-existing
 * idiom rows exist anywhere. Enrollment is idempotent (onConflictDoNothing on
 * (user, idiom)) and re-completing a station never resets a schedule.
 */
import { and, eq, sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import { runInTx, usingDbTransactions } from '@/db/transactions';
import { idiomSrsCards, idiomSrsRevlogs } from '../../../db/schema';
import { createEmptyCard, type Card } from '@/modules/fsrs';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import type { FsrsRating } from '@/modules/fsrs/integration';
import { validIdiomModesForId } from './resolve';
import {
  applyIdiomSrsReview,
  buildIdiomSrsQueueWithCount,
  createIdiomSrsCard,
  ensureCoverageIdiomModes,
  type IdiomSrsCard,
  type IdiomSrsMode,
  type IdiomSrsQueueEntry,
} from './scheduler';

export interface IdiomSrsSubmitInput {
  idiomId: string;
  mode: IdiomSrsMode;
  rating: FsrsRating;
  /** Idempotency key — the same submission replays as a duplicate. */
  clientReviewId: string;
  recorded?: boolean;
}

export type IdiomSrsSubmitResult =
  | {
      idiomId: string;
      mode: IdiomSrsMode;
      clientReviewId: string;
      outcome: 'applied';
      dueAfter: string;
      stateAfter: number;
    }
  | {
      idiomId: string;
      mode: IdiomSrsMode;
      clientReviewId: string;
      outcome: 'duplicate';
      dueAfter: string;
      stateAfter: number;
    }
  | { idiomId: string; mode: IdiomSrsMode; clientReviewId: string; outcome: 'unknown_idiom' };

export interface IdiomSrsStore {
  listDueQueue(userId: string, now: Date, limit: number): Promise<IdiomSrsQueueEntry[]>;
  countDue(userId: string, now: Date): Promise<number>;
  listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: IdiomSrsQueueEntry[]; dueCount: number }>;
  enroll(
    userId: string,
    idiomIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }>;
  submit(
    userId: string,
    input: IdiomSrsSubmitInput,
    now: Date,
    profile?: FsrsProfile | null,
  ): Promise<IdiomSrsSubmitResult>;
  /** The incremental coverage migration (idempotent; never touches the FSRS
   *  card). */
  ensureCoverageIdiomModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ idiomId: string; modes: string[] }> }>;
  listCards(userId: string): Promise<IdiomSrsCard[]>;
  listCardHistory(
    userId: string,
    idiomId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>>;
}

/* ----------------------------------------------------------- row mapping */

interface IdiomRow {
  userId: string;
  idiomId: string;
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
 *  (the kana/vocab/kanji/grammar pg stores' contract verbatim). */
function deserializeCard(raw: Card): Card {
  return {
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

function rowToCard(row: IdiomRow, now: Date): IdiomSrsCard {
  const card: IdiomSrsCard = {
    idiomId: row.idiomId,
    enrolledStation: row.enrolledStation,
    // a pre-mode row without the single card: an honest empty New card (never
    // a guessed schedule)
    card: row.card ? deserializeCard(row.card) : createEmptyCard(now),
    modeStats: row.modeStats as IdiomSrsCard['modeStats'],
    introducedAt: row.introducedAt as IdiomSrsCard['introducedAt'],
    phase: row.phase === 'adaptive' ? 'adaptive' : 'coverage',
    enrolledAt: row.enrolledAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
  /* THE CONTENT-VALIDITY GATE — resolved at read time from the authored
   * dossier (a face without its content is never valid), never persisted. */
  card.validModes = validIdiomModesForId(row.idiomId);
  return card;
}

/* --------------------------------------------------- in-memory (DEV/TEST) */

export class InMemoryIdiomSrsStore implements IdiomSrsStore {
  private readonly cards = new Map<string, IdiomSrsCard & { lastReviewAt?: Date }>();
  private readonly seenReviewIds = new Set<string>();
  private readonly revlogs: Array<{
    userId: string;
    idiomId: string;
    mode: string;
    rating: string;
    reviewedAt: Date;
    dueAfter: Date;
  }> = [];

  private key(userId: string, idiomId: string): string {
    return `${userId}\u0000${idiomId}`;
  }

  /** DASHBOARD ACTIVITY (home-dashboard CP-1 + the final-quality CP-5 goal
   *  law): read-only revlog rows — the activity/streak AND daily-goal laws'
   *  in-memory source (never a second bookkeeping). Each row carries the
   *  PRIMARY-item identity (the `idiom\u0000{itemId}` key the review
   *  queues dedupe on — the method/facet is NOT identity) and the item's
   *  post-rating due. */
  reviewLogForUser(userId: string, since: Date): Array<{ at: Date; itemKey: string; dueAfter: Date }> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.reviewedAt.getTime() >= since.getTime())
      .map((r) => ({ at: r.reviewedAt, itemKey: `idiom\u0000${r.idiomId}`, dueAfter: r.dueAfter }));
  }

  async listDueQueue(userId: string, now: Date, limit: number): Promise<IdiomSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: IdiomSrsQueueEntry[]; dueCount: number }> {
    const cards: IdiomSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const { lastReviewAt: _lastReviewAt, ...rest } = row;
      void _lastReviewAt;
      cards.push({ ...rest, validModes: validIdiomModesForId(row.idiomId) });
    }
    return buildIdiomSrsQueueWithCount(cards, now, limit);
  }

  async enroll(
    userId: string,
    idiomIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    const enrolled: string[] = [];
    const already: string[] = [];
    for (const idiomId of idiomIds) {
      const k = this.key(userId, idiomId);
      if (this.cards.has(k)) {
        already.push(idiomId);
        continue;
      }
      const fresh = createIdiomSrsCard(idiomId, station, now, validIdiomModesForId(idiomId));
      this.cards.set(k, fresh);
      enrolled.push(idiomId);
    }
    return { enrolled, already };
  }

  async ensureCoverageIdiomModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ idiomId: string; modes: string[] }> }> {
    const materialized: Array<{ idiomId: string; modes: string[] }> = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const valid = validIdiomModesForId(row.idiomId);
      const { card, added } = ensureCoverageIdiomModes(row, now, valid);
      if (added.length > 0) {
        Object.assign(row, card);
        materialized.push({ idiomId: row.idiomId, modes: added });
      }
    }
    return { materialized };
  }

  async submit(
    userId: string,
    input: IdiomSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<IdiomSrsSubmitResult> {
    if (this.seenReviewIds.has(input.clientReviewId)) {
      return { ...input, outcome: 'duplicate', dueAfter: '', stateAfter: 2 };
    }
    const row = this.cards.get(this.key(userId, input.idiomId));
    if (!row) {
      return { ...input, outcome: 'unknown_idiom' };
    }
    const outcome = applyIdiomSrsReview(
      row,
      {
        idiomId: input.idiomId,
        mode: input.mode,
        rating: input.rating,
        validModes: validIdiomModesForId(input.idiomId),
      },
      now,
      profile,
    );
    const finalCard = outcome.card;
    Object.assign(row, finalCard, { lastReviewAt: now });
    this.seenReviewIds.add(input.clientReviewId);
    this.revlogs.push({
      userId,
      idiomId: input.idiomId,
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

  async listCards(userId: string): Promise<IdiomSrsCard[]> {
    const out: IdiomSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const { lastReviewAt: _lastReviewAt, ...rest } = row;
      void _lastReviewAt;
      out.push({ ...rest, validModes: validIdiomModesForId(row.idiomId) });
    }
    return out;
  }

  async listCardHistory(
    userId: string,
    idiomId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.idiomId === idiomId)
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }
}

/* ---------------------------------------------------------------- Postgres */

function advisoryKey(userId: string): string {
  return `127700:${userId}`;
}

export class PgIdiomSrsStore implements IdiomSrsStore {
  async listDueQueue(userId: string, now: Date, limit: number): Promise<IdiomSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: IdiomSrsQueueEntry[]; dueCount: number }> {
    const { db } = getDbClient();
    const rows = await db.select().from(idiomSrsCards).where(eq(idiomSrsCards.userId, userId));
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
    return buildIdiomSrsQueueWithCount(cards, now, limit);
  }

  async enroll(
    userId: string,
    idiomIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    if (idiomIds.length === 0) return { enrolled: [], already: [] };
    return runInTx(async (tx) => {
      const rows = idiomIds.map((idiomId) => {
        const fresh = createIdiomSrsCard(idiomId, station, now, validIdiomModesForId(idiomId));
        return {
          userId,
          idiomId,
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
        .insert(idiomSrsCards)
        .values(rows)
        .onConflictDoNothing()
        .returning({ idiomId: idiomSrsCards.idiomId });
      const insertedSet = new Set(inserted.map((r) => r.idiomId));
      return {
        enrolled: idiomIds.filter((id) => insertedSet.has(id)),
        already: idiomIds.filter((id) => !insertedSet.has(id)),
      };
    });
  }

  async ensureCoverageIdiomModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ idiomId: string; modes: string[] }> }> {
    const { db } = getDbClient();
    const rows = await db.select().from(idiomSrsCards).where(eq(idiomSrsCards.userId, userId));
    if (rows.length === 0) return { materialized: [] };
    const materialized: Array<{ idiomId: string; modes: string[] }> = [];
    const updates: Array<{
      idiomId: string;
      modeStats: IdiomSrsCard['modeStats'];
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
      const valid = validIdiomModesForId(row.idiomId);
      const { card: next, added } = ensureCoverageIdiomModes(card, now, valid);
      if (added.length > 0) {
        updates.push({ idiomId: row.idiomId, modeStats: next.modeStats, introducedAt: next.introducedAt });
        materialized.push({ idiomId: row.idiomId, modes: added });
      }
    }
    for (const u of updates) {
      await db
        .update(idiomSrsCards)
        .set({ modeStats: u.modeStats, introducedAt: u.introducedAt, updatedAt: now })
        .where(and(eq(idiomSrsCards.userId, userId), eq(idiomSrsCards.idiomId, u.idiomId)));
    }
    return { materialized };
  }

  async submit(
    userId: string,
    input: IdiomSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<IdiomSrsSubmitResult> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);

      // Idempotency FIRST — the same clientReviewId replays as duplicate.
      const [prior] = await tx.db
        .select({
          idiomId: idiomSrsRevlogs.idiomId,
          mode: idiomSrsRevlogs.mode,
          dueAfter: idiomSrsRevlogs.dueAfter,
          cardAfter: idiomSrsRevlogs.cardAfter,
        })
        .from(idiomSrsRevlogs)
        .where(eq(idiomSrsRevlogs.clientReviewId, input.clientReviewId))
        .limit(1);
      if (prior) {
        return {
          idiomId: prior.idiomId,
          mode: prior.mode as IdiomSrsMode,
          clientReviewId: input.clientReviewId,
          outcome: 'duplicate' as const,
          dueAfter: prior.dueAfter.toISOString(),
          stateAfter: Number((prior.cardAfter as { state?: number }).state ?? 2),
        };
      }

      const [row] = await tx.db
        .select()
        .from(idiomSrsCards)
        .where(and(eq(idiomSrsCards.userId, userId), eq(idiomSrsCards.idiomId, input.idiomId)))
        .limit(1);
      if (!row) {
        return { ...input, outcome: 'unknown_idiom' as const };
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
      const outcome = applyIdiomSrsReview(
        card,
        {
          idiomId: input.idiomId,
          mode: input.mode,
          rating: input.rating,
          validModes: validIdiomModesForId(input.idiomId),
        },
        now,
        profile,
      );
      const finalCard = outcome.card;
      await tx.db
        .update(idiomSrsCards)
        .set({
          card: finalCard.card,
          modeStats: finalCard.modeStats,
          introducedAt: finalCard.introducedAt,
          phase: finalCard.phase,
          lastReviewAt: now,
          updatedAt: now,
        })
        .where(and(eq(idiomSrsCards.userId, userId), eq(idiomSrsCards.idiomId, input.idiomId)));
      await tx.db.insert(idiomSrsRevlogs).values({
        userId,
        idiomId: input.idiomId,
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

  async listCards(userId: string): Promise<IdiomSrsCard[]> {
    const { db } = getDbClient();
    const rows = await db.select().from(idiomSrsCards).where(eq(idiomSrsCards.userId, userId));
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
    idiomId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    const { db } = getDbClient();
    const rows = await db
      .select()
      .from(idiomSrsRevlogs)
      .where(and(eq(idiomSrsRevlogs.userId, userId), eq(idiomSrsRevlogs.idiomId, idiomId)));
    return rows
      .map((r) => ({ mode: r.mode, rating: r.rating, reviewedAt: r.reviewedAt, dueAfter: r.dueAfter }))
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }
}

/** The active store (DATABASE_URL switch — mirrors lib/poc/stores.ts). */
export function createIdiomSrsStore(): IdiomSrsStore {
  return usingDbTransactions() ? new PgIdiomSrsStore() : new InMemoryIdiomSrsStore();
}
