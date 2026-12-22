/**
 * HANASO — KANJI-SRS STORE (owner mission 2026-12-14 «یک کارت اصلی، یک FSRS»;
 * KANJI-REVIEW 2026-12-18: the three facets — meaning / reading / writing).
 *
 * The kanji's ONE review item + its three assessment facets — persisted in
 * `app.kanji_srs_cards` (one row per (learner, kanji)) with the per-facet
 * bookkeeping in `mode_stats` jsonb. The revlogs land in
 * `app.kanji_srs_revlogs` (idempotent on clientReviewId).
 *
 * The VALID facet set is content-derived (`validKanjiModesForId` — a facet
 * without its authored dossier content never serves; the grammar law). A
 * pre-2026-12-18 row's `recognition` performance carries onto the `meaning`
 * facet (the same glyph→concept direction) — never reset, never guessed.
 *
 * NO session machinery lives here: the ONE pinned review session
 * (`review_all_sessions`) owns every queue/pointer/reveal for every content
 * type — this store only reads/writes review items.
 */
import { and, eq, inArray, sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import { runInTx, usingDbTransactions } from '@/db/transactions';
import { fsrsCards, kanjiSrsCards, kanjiSrsRevlogs } from '../../../db/schema';
import { createEmptyCard, type Card } from '@/modules/fsrs';
import type { FsrsProfile } from '@/modules/kana-srs/engine';
import type { FsrsRating } from '@/modules/fsrs/integration';
import { validKanjiModesForId } from './resolve';
import {
  applyKanjiSrsReview,
  buildKanjiSrsQueueWithCount,
  createKanjiSrsCard,
  ensureCoverageKanjiModes,
  normalizeKanjiModeStats,
  type KanjiSrsCard,
  type KanjiSrsMode,
  type KanjiSrsQueueEntry,
} from './scheduler';

/** Date-shape safety (the h39-r02 lesson, grammar-srs verbatim): a card that
 * round-tripped PG jsonb carries its dates as ISO strings, not Date objects. */
function toDateOrNull(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  const asDate = value instanceof Date ? value : new Date(value);
  return Number.isNaN(asDate.getTime()) ? null : asDate.toISOString();
}

export interface KanjiSrsSubmitInput {
  kanjiId: string;
  mode: KanjiSrsMode;
  rating: FsrsRating;
  /** Idempotency key — the same submission replays as a duplicate. */
  clientReviewId: string;
  recorded?: boolean;
}

export type KanjiSrsSubmitResult =
  | {
      kanjiId: string;
      mode: KanjiSrsMode;
      clientReviewId: string;
      outcome: 'applied';
      dueAfter: string;
      stateAfter: number;
    }
  | {
      kanjiId: string;
      mode: KanjiSrsMode;
      clientReviewId: string;
      outcome: 'duplicate';
      dueAfter: string;
      stateAfter: number;
    }
  | { kanjiId: string; mode: KanjiSrsMode; clientReviewId: string; outcome: 'unknown_kanji' };

export interface KanjiSrsStore {
  listDueQueue(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueEntry[]>;
  countDue(userId: string, now: Date): Promise<number>;
  listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: KanjiSrsQueueEntry[]; dueCount: number }>;
  enroll(
    userId: string,
    kanjiIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }>;
  submit(
    userId: string,
    input: KanjiSrsSubmitInput,
    now: Date,
    profile?: FsrsProfile | null,
  ): Promise<KanjiSrsSubmitResult>;
  /** Carry legacy fsrs_cards kj rows into kanji_srs_cards (progress preserved,
   *  both rows of the pair retired — ONE schedule per kanji). */
  migrateLegacyKanjiCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }>;
  /** The incremental coverage migration (idempotent; never touches the FSRS
   *  card). */
  ensureCoverageKanjiModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanjiId: string; modes: string[] }> }>;
  listCards(userId: string): Promise<KanjiSrsCard[]>;
  listCardHistory(
    userId: string,
    kanjiId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>>;
}

/* ----------------------------------------------------------- row mapping */

interface KanjiRow {
  userId: string;
  kanjiId: string;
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
 *  (the kana/vocab pg stores' contract verbatim). */
function deserializeCard(raw: Card): Card {
  return {
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

function rowToCard(row: KanjiRow, now: Date): KanjiSrsCard {
  const card: KanjiSrsCard = {
    kanjiId: row.kanjiId,
    enrolledStation: row.enrolledStation,
    // a pre-mode row without the single card: an honest empty New card (never
    // a guessed schedule — the migration seeds real ones)
    card: row.card ? deserializeCard(row.card) : createEmptyCard(now),
    // the pre-2026-12-18 recognition facet carries onto meaning (honest
    // carry — never reset); unknown keys drop out (honest-absent)
    modeStats: normalizeKanjiModeStats(row.modeStats as Record<string, never>),
    introducedAt: row.introducedAt as KanjiSrsCard['introducedAt'],
    phase: 'coverage',
    enrolledAt: row.enrolledAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
  // the kanji-specific phase law (§۶) — re-derived from the FSRS reps
  card.phase = card.card.reps < 2 ? 'coverage' : 'adaptive';
  card.validModes = validKanjiModesForId(row.kanjiId);
  return card;
}

/* --------------------------------------------------- in-memory (DEV/TEST) */

export class InMemoryKanjiSrsStore implements KanjiSrsStore {
  private readonly cards = new Map<string, KanjiSrsCard & { lastReviewAt?: Date }>();
  private readonly seenReviewIds = new Set<string>();
  private readonly revlogs: Array<{
    userId: string;
    kanjiId: string;
    mode: string;
    rating: string;
    reviewedAt: Date;
    dueAfter: Date;
  }> = [];

  private key(userId: string, kanjiId: string): string {
    return `${userId}\u0000${kanjiId}`;
  }

  /** DASHBOARD ACTIVITY (home-dashboard CP-1 + the final-quality CP-5 goal
   *  law): read-only revlog rows — the activity/streak AND daily-goal laws'
   *  in-memory source (never a second bookkeeping). Each row carries the
   *  PRIMARY-item identity (the `kanji\u0000{itemId}` key the review
   *  queues dedupe on — the method/facet is NOT identity) and the item's
   *  post-rating due. */
  reviewLogForUser(userId: string, since: Date): Array<{ at: Date; itemKey: string; dueAfter: Date }> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.reviewedAt.getTime() >= since.getTime())
      .map((r) => ({ at: r.reviewedAt, itemKey: `kanji\u0000${r.kanjiId}`, dueAfter: r.dueAfter }));
  }

  async listDueQueue(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: KanjiSrsQueueEntry[]; dueCount: number }> {
    const cards: KanjiSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const { lastReviewAt: _lastReviewAt, ...rest } = row;
      void _lastReviewAt;
      cards.push({ ...rest, validModes: validKanjiModesForId(row.kanjiId) });
    }
    return buildKanjiSrsQueueWithCount(cards, now, limit);
  }

  async enroll(
    userId: string,
    kanjiIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    const enrolled: string[] = [];
    const already: string[] = [];
    for (const kanjiId of kanjiIds) {
      const k = this.key(userId, kanjiId);
      if (this.cards.has(k)) {
        already.push(kanjiId);
        continue;
      }
      const fresh = createKanjiSrsCard(kanjiId, station, now, validKanjiModesForId(kanjiId));
      this.cards.set(k, fresh);
      enrolled.push(kanjiId);
    }
    return { enrolled, already };
  }

  async ensureCoverageKanjiModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanjiId: string; modes: string[] }> }> {
    const materialized: Array<{ kanjiId: string; modes: string[] }> = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const valid = validKanjiModesForId(row.kanjiId);
      const { card, added } = ensureCoverageKanjiModes(row, now, valid);
      if (added.length > 0) {
        Object.assign(row, card);
        materialized.push({ kanjiId: row.kanjiId, modes: added });
      }
    }
    return { materialized };
  }

  async migrateLegacyKanjiCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }> {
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
    /* pair the kj rows by kanji: kj-rec-<id> carries the schedule, kj-wri-<id>
     * seeds the writing mode's perf; both retire. */
    const byKanji = new Map<string, Array<{ itemId: string; kind: string; card: Card; enrolledStation: string }>>();
    for (const [key, row] of legacyRows) {
      if (!key.startsWith(`${userId}\u0000`)) continue;
      if (row.kind !== 'kj-rec' && row.kind !== 'kj-wri') continue;
      const itemId = key.slice(userId.length + 1);
      const kanjiId = itemId.replace(/^kj-(?:rec|wri)-/, '');
      const bucket = byKanji.get(kanjiId) ?? [];
      bucket.push({ itemId, kind: row.kind, card: row.card, enrolledStation: row.enrollStationSlug });
      byKanji.set(kanjiId, bucket);
    }
    for (const [kanjiId, pair] of byKanji) {
      const rec = pair.find((p) => p.kind === 'kj-rec');
      const wri = pair.find((p) => p.kind === 'kj-wri');
      if (!rec) {
        skipped.push(kanjiId);
      } else {
        const k = this.key(userId, kanjiId);
        if (this.cards.has(k)) {
          skipped.push(kanjiId);
        } else {
          // The legacy recognition schedule becomes the kanji's single FSRS
          // card — progress preserved, never reset. The writing mode seeds
          // from the wri row's real reps (never a guessed rating).
          this.cards.set(k, {
            ...createKanjiSrsCard(kanjiId, rec.enrolledStation, now, validKanjiModesForId(kanjiId)),
            card: rec.card,
            // KANJI-REVIEW 2026-12-18: the legacy recognition direction IS the
            // meaning facet — its real reps carry over (never a guessed rating).
            modeStats: {
              meaning: {
                covered: true,
                coverageShown: Math.min(2, rec.card.reps),
                timesSeen: rec.card.reps,
                againCount: 0,
                hardCount: 0,
                hardStreak: 0,
                lastRating: null,
                lastReviewedAt: rec.card.last_review ? rec.card.last_review.toISOString() : null,
                lastRatings: [],
              },
              ...(wri && wri.card.reps > 0
                ? {
                    writing: {
                      covered: true,
                      coverageShown: Math.min(2, wri.card.reps),
                      timesSeen: wri.card.reps,
                      againCount: 0,
                      hardCount: 0,
                      hardStreak: 0,
                      lastRating: null,
                      lastReviewedAt: wri.card.last_review ? wri.card.last_review.toISOString() : null,
                      lastRatings: [],
                    },
                  }
                : {}),
            },
            updatedAt: now.toISOString(),
          });
          migrated.push(kanjiId);
        }
      }
      for (const p of pair) {
        const row = legacyRows.get(`${userId}\u0000${p.itemId}`);
        if (row) row.kind = `${p.kind}-migrated`;
      }
    }
    return { migrated, skipped };
  }

  async submit(
    userId: string,
    input: KanjiSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<KanjiSrsSubmitResult> {
    if (this.seenReviewIds.has(input.clientReviewId)) {
      return { ...input, outcome: 'duplicate', dueAfter: '', stateAfter: 2 };
    }
    const row = this.cards.get(this.key(userId, input.kanjiId));
    if (!row) {
      return { ...input, outcome: 'unknown_kanji' };
    }
    const outcome = applyKanjiSrsReview(
      row,
      {
        kanjiId: input.kanjiId,
        mode: input.mode,
        rating: input.rating,
        validModes: validKanjiModesForId(input.kanjiId),
      },
      now,
      profile,
    );
    const finalCard = outcome.card;
    Object.assign(row, finalCard, { lastReviewAt: now });
    this.seenReviewIds.add(input.clientReviewId);
    this.revlogs.push({
      userId,
      kanjiId: input.kanjiId,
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

  async listCards(userId: string): Promise<KanjiSrsCard[]> {
    const out: KanjiSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      const { lastReviewAt: _lastReviewAt, ...rest } = row;
      void _lastReviewAt;
      out.push({ ...rest, validModes: validKanjiModesForId(row.kanjiId) });
    }
    return out;
  }

  async listCardHistory(
    userId: string,
    kanjiId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.kanjiId === kanjiId)
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }
}

/* ---------------------------------------------------------------- Postgres */

function advisoryKey(userId: string): string {
  return `126500:${userId}`;
}

export class PgKanjiSrsStore implements KanjiSrsStore {
  async listDueQueue(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  async listDueQueueWithCount(
    userId: string,
    now: Date,
    limit: number,
  ): Promise<{ entries: KanjiSrsQueueEntry[]; dueCount: number }> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanjiSrsCards).where(eq(kanjiSrsCards.userId, userId));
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
    return buildKanjiSrsQueueWithCount(cards, now, limit);
  }

  async enroll(
    userId: string,
    kanjiIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    if (kanjiIds.length === 0) return { enrolled: [], already: [] };
    return runInTx(async (tx) => {
      const rows = kanjiIds.map((kanjiId) => {
        const fresh = createKanjiSrsCard(kanjiId, station, now, validKanjiModesForId(kanjiId));
        return {
          userId,
          kanjiId,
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
        .insert(kanjiSrsCards)
        .values(rows)
        .onConflictDoNothing()
        .returning({ kanjiId: kanjiSrsCards.kanjiId });
      const insertedSet = new Set(inserted.map((r) => r.kanjiId));
      return {
        enrolled: kanjiIds.filter((id) => insertedSet.has(id)),
        already: kanjiIds.filter((id) => !insertedSet.has(id)),
      };
    });
  }

  async ensureCoverageKanjiModes(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanjiId: string; modes: string[] }> }> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanjiSrsCards).where(eq(kanjiSrsCards.userId, userId));
    if (rows.length === 0) return { materialized: [] };
    const materialized: Array<{ kanjiId: string; modes: string[] }> = [];
    const updates: Array<{
      kanjiId: string;
      modeStats: KanjiSrsCard['modeStats'];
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
      const valid = validKanjiModesForId(row.kanjiId);
      const { card: next, added } = ensureCoverageKanjiModes(card, now, valid);
      if (added.length > 0) {
        updates.push({ kanjiId: row.kanjiId, modeStats: next.modeStats, introducedAt: next.introducedAt });
        materialized.push({ kanjiId: row.kanjiId, modes: added });
      }
    }
    for (const u of updates) {
      await db
        .update(kanjiSrsCards)
        .set({ modeStats: u.modeStats, introducedAt: u.introducedAt, updatedAt: now })
        .where(and(eq(kanjiSrsCards.userId, userId), eq(kanjiSrsCards.kanjiId, u.kanjiId)));
    }
    return { materialized };
  }

  async migrateLegacyKanjiCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }> {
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
        .where(and(eq(fsrsCards.userId, userId), inArray(fsrsCards.kind, ['kj-rec', 'kj-wri'])));
      const pair = legacy;
      const byKanji = new Map<string, typeof pair>();
      for (const row of pair) {
        const kanjiId = row.itemId.replace(/^kj-(?:rec|wri)-/, '');
        const bucket = byKanji.get(kanjiId) ?? [];
        bucket.push(row);
        byKanji.set(kanjiId, bucket);
      }
      for (const [kanjiId, rows] of byKanji) {
        const rec = rows.find((r) => r.kind === 'kj-rec');
        const wri = rows.find((r) => r.kind === 'kj-wri');
        if (!rec) {
          skipped.push(kanjiId);
        } else {
          const [existing] = await tx.db
            .select({ kanjiId: kanjiSrsCards.kanjiId })
            .from(kanjiSrsCards)
            .where(and(eq(kanjiSrsCards.userId, userId), eq(kanjiSrsCards.kanjiId, kanjiId)))
            .limit(1);
          if (existing) {
            skipped.push(kanjiId);
          } else {
            const recCard = rec.card as Card;
            // date-shape safe (the h39-r02 lesson, grammar-srs verbatim): a card
            // that round-tripped PG jsonb carries its dates as ISO strings.
            const recLastReview = toDateOrNull(recCard.last_review);
            const wriCard = wri ? (wri.card as Card) : null;
            const wriLastReview = wriCard ? toDateOrNull(wriCard.last_review) : null;
            await tx.db
              .insert(kanjiSrsCards)
              .values({
                userId,
                kanjiId,
                enrolledStation: rec.enrolledStation,
                card: recCard,
                // the legacy recognition direction IS the meaning facet (§ KANJI-REVIEW)
                introducedAt: { meaning: now.toISOString() },
                modeStats: {
                  meaning: {
                    covered: true,
                    coverageShown: Math.min(2, recCard.reps),
                    timesSeen: recCard.reps,
                    againCount: 0,
                    hardCount: 0,
                    hardStreak: 0,
                    lastRating: null,
                    lastReviewedAt: recLastReview,
                    lastRatings: [],
                  },
                  ...(wriCard && (wriCard.reps ?? 0) > 0
                    ? {
                        writing: {
                          covered: true,
                          coverageShown: Math.min(2, wriCard.reps),
                          timesSeen: wriCard.reps,
                          againCount: 0,
                          hardCount: 0,
                          hardStreak: 0,
                          lastRating: null,
                          lastReviewedAt: wriLastReview,
                          lastRatings: [],
                        },
                      }
                    : {}),
                },
                phase: 'coverage',
                enrolledAt: now,
                updatedAt: now,
              })
              .onConflictDoNothing();
            migrated.push(kanjiId);
          }
        }
        for (const row of rows) {
          await tx.db
            .update(fsrsCards)
            .set({ kind: `${row.kind}-migrated`, updatedAt: now })
            .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.itemId, row.itemId)));
        }
      }
      return { migrated, skipped };
    });
  }

  async submit(
    userId: string,
    input: KanjiSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<KanjiSrsSubmitResult> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);

      // Idempotency FIRST — the same clientReviewId replays as duplicate.
      const [prior] = await tx.db
        .select({
          kanjiId: kanjiSrsRevlogs.kanjiId,
          mode: kanjiSrsRevlogs.mode,
          dueAfter: kanjiSrsRevlogs.dueAfter,
          cardAfter: kanjiSrsRevlogs.cardAfter,
        })
        .from(kanjiSrsRevlogs)
        .where(eq(kanjiSrsRevlogs.clientReviewId, input.clientReviewId))
        .limit(1);
      if (prior) {
        return {
          kanjiId: prior.kanjiId,
          mode: prior.mode as KanjiSrsMode,
          clientReviewId: input.clientReviewId,
          outcome: 'duplicate' as const,
          dueAfter: prior.dueAfter.toISOString(),
          stateAfter: Number((prior.cardAfter as { state?: number }).state ?? 2),
        };
      }

      const [row] = await tx.db
        .select()
        .from(kanjiSrsCards)
        .where(and(eq(kanjiSrsCards.userId, userId), eq(kanjiSrsCards.kanjiId, input.kanjiId)))
        .limit(1);
      if (!row) {
        return { ...input, outcome: 'unknown_kanji' as const };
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
      const outcome = applyKanjiSrsReview(
        card,
        {
          kanjiId: input.kanjiId,
          mode: input.mode,
          rating: input.rating,
          validModes: validKanjiModesForId(input.kanjiId),
        },
        now,
        profile,
      );
      const finalCard = outcome.card;
      await tx.db
        .update(kanjiSrsCards)
        .set({
          card: finalCard.card,
          modeStats: finalCard.modeStats,
          introducedAt: finalCard.introducedAt,
          phase: finalCard.phase,
          lastReviewAt: now,
          updatedAt: now,
        })
        .where(and(eq(kanjiSrsCards.userId, userId), eq(kanjiSrsCards.kanjiId, input.kanjiId)));
      await tx.db.insert(kanjiSrsRevlogs).values({
        userId,
        kanjiId: input.kanjiId,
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

  async listCards(userId: string): Promise<KanjiSrsCard[]> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanjiSrsCards).where(eq(kanjiSrsCards.userId, userId));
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
    kanjiId: string,
  ): Promise<Array<{ mode: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    const { db } = getDbClient();
    const rows = await db
      .select()
      .from(kanjiSrsRevlogs)
      .where(and(eq(kanjiSrsRevlogs.userId, userId), eq(kanjiSrsRevlogs.kanjiId, kanjiId)));
    return rows
      .map((r) => ({ mode: r.mode, rating: r.rating, reviewedAt: r.reviewedAt, dueAfter: r.dueAfter }))
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }
}

/** The active store (DATABASE_URL switch — mirrors lib/poc/stores.ts). */
export function createKanjiSrsStore(): KanjiSrsStore {
  return usingDbTransactions() ? new PgKanjiSrsStore() : new InMemoryKanjiSrsStore();
}
