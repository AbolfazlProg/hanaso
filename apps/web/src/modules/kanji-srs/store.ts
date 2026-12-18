/**
 * HANASO — KANJI-SRS WORD-LEVEL STORE (owner mission 2026-12-19
 * «سیستم تطبیقی آموزش و مرور کانجی»).
 *
 * ONE row per (userId, kanjiId) in kanji_srs_cards carries ONE ts-fsrs Card
 * (the kanji's single schedule) plus the per-facet performance bookkeeping.
 * The three facets are assessment modes of that one card — never independent
 * FSRS schedules. Idempotent submit on clientReviewId; a server-pinned review
 * session (kanji_srs_sessions) so refresh resumes the same card on the same
 * facet; per-kanji history in kanji_srs_revlogs.
 *
 * Differences from the vocab twin, on purpose:
 *  - no per-facet opt-outs (the brief defines all three facets as always-on);
 *  - SKIP re-queues: advanceSession + extendSession([{kanjiId, facet}]) in
 *    the skip ROUTE — the card moves to the session tail and reappears with
 *    the SAME facet, with no FSRS write and no facetStats write (§۶);
 *  - ensureSession writes the FULL queue on the conflict path (the corrected
 *    E3 pattern from review/all-store — never only updatedAt);
 *  - migrateLegacyKanjiCards merges the legacy kj-rec/kj-wri TWO-card rows
 *    into the ONE word-level card (the «one card per kanji» law) and retires
 *    the legacy pair.
 */
import { and, desc, eq, gte, inArray, sql } from 'drizzle-orm';
import type { Card } from 'ts-fsrs';

import { getDbClient } from '@/db/client';
import { runInTx, usingDbTransactions } from '@/db/transactions';
import { fsrsCards, kanjiSrsCards, kanjiSrsRevlogs, kanjiSrsSessions, lessons, stationProgress } from '../../../db/schema';
import {
  applyKanjiSrsReview,
  buildKanjiSrsQueueWithCount,
  createKanjiSrsCard,
  derivedKanjiPhase,
  ensureKanjiCoverageFacets,
  KANJI_SRS_FACETS,
  kanjiSrsPriority,
  normalizeKanjiFacetPerf,
  type KanjiFacetPerf,
  type KanjiSrsCard,
  type KanjiSrsFacet,
  type KanjiSrsQueueEntry,
} from './scheduler';
import type { FsrsProfile } from '../kana-srs/engine';
import { eligibleKanjiCards } from './eligibility';
import { createEmptyCard } from '@/modules/fsrs';

export type { KanjiSrsQueueEntry } from './scheduler';

/* ------------------------------------------------------------- the contract */

export interface KanjiSrsSubmitInput {
  kanjiId: string;
  facet: KanjiSrsFacet;
  rating: 'again' | 'hard' | 'good' | 'easy';
  clientReviewId: string;
  /** active-writing facet only: the kanji's structured stroke summary
   *  (DD-111's law — raw strokes never leave the browser). */
  writingAttempt?: {
    character: string;
    verdict: 'pass' | 'fail' | 'skipped';
    strokesTotal: number;
    strokesFirstTry: number;
    totalMistakes: number;
    durationMs: number;
  }[];
  /** vocabulary-reading facet only: the per-word self-verification the
   *  learner marked on the back (observation — never a grade, never FSRS). */
  readingCheck?: Array<{ wordId: string; recalled: boolean }>;
}

export type KanjiSrsSubmitOutcome = 'applied' | 'duplicate' | 'unknown_kanji';

export interface KanjiSrsSubmitResult {
  kanjiId: string;
  facet: KanjiSrsFacet;
  clientReviewId: string;
  outcome: KanjiSrsSubmitOutcome;
  dueAfter?: string;
  stateAfter?: number;
  phaseAfter?: 'coverage' | 'adaptive';
  /** True when the kanji's next FSRS due is within the intraday window —
   *  observability only; the session is never pre-served before its due. */
  requeued?: boolean;
}

export interface KanjiSrsSession {
  userId: string;
  queue: Array<{ kanjiId: string; facet: KanjiSrsFacet }>;
  position: number;
  revealed: boolean;
}

export interface KanjiSrsQueueWithCount {
  entries: KanjiSrsQueueEntry[];
  dueCount: number;
}

export interface KanjiSrsStore {
  listDueQueue(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueEntry[]>;
  countDue(userId: string, now: Date): Promise<number>;
  /** The queue + the true due count in ONE scan (REVIEW-STABILITY's law). */
  listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueWithCount>;
  enroll(
    userId: string,
    kanjiIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }>;
  /** The one-time legacy kj-rec/kj-wri carry: every legacy TWO-card pair
   *  migrates into ONE kanji_srs card (the more-reviewed schedule survives,
   *  facet history seeded from each card's reps) and BOTH legacy rows retire
   *  (kind → 'kj-rec-migrated'/'kj-wri-migrated') so the old queue stops
   *  double-serving the kanji. Idempotent — retired rows never re-migrate. */
  migrateLegacyKanjiCards(
    userId: string,
    now: Date,
  ): Promise<{ migrated: string[]; retiredOnly: string[]; skipped: string[] }>;
  /** The incremental coverage migration: ensure every facet has a
   *  performance row + first-served instant. Never touches the FSRS card,
   *  never resets a due date; idempotent. */
  ensureCoverageFacets(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanjiId: string; facets: string[] }> }>;
  submit(
    userId: string,
    input: KanjiSrsSubmitInput,
    now: Date,
    profile?: FsrsProfile | null,
  ): Promise<KanjiSrsSubmitResult>;
  listCards(userId: string): Promise<KanjiSrsCard[]>;
  listCardHistory(
    userId: string,
    kanjiId: string,
  ): Promise<Array<{ facet: string; rating: string; reviewedAt: Date; dueAfter: Date }>>;
  /* the pinned session (the vocab contract verbatim, + skip re-queue) */
  getSession(userId: string): Promise<KanjiSrsSession | null>;
  ensureSession(userId: string, buildQueue: () => Promise<KanjiSrsQueueEntry[]>, now: Date): Promise<KanjiSrsSession>;
  advanceSession(userId: string, now: Date): Promise<KanjiSrsSession>;
  backSession(userId: string, now: Date): Promise<KanjiSrsSession | null>;
  markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void>;
  /** SKIP's tail: append the skipped entry (same kanji, same facet) to the
   *  session queue's END — the §۶ law «کارت به انتهای صف همین session
   *  منتقل و با همان face دوباره ظاهر می‌شود». */
  extendSession(userId: string, slice: Array<{ kanjiId: string; facet: string }>): Promise<KanjiSrsSession | null>;
  clearSession(userId: string): Promise<void>;
  countReviewsSince(userId: string, since: Date): Promise<number>;
  /** Merge the pinned session with the scheduler's LIVE due queue (the vocab
   *  reconcile contract verbatim — refresh/exit/filter changes never advance
   *  the selection; only an applied rating moves the pointer). */
  reconcileSession(
    userId: string,
    buildQueue: () => Promise<KanjiSrsQueueEntry[]>,
    now: Date,
    precomputed?: KanjiSrsQueueEntry[],
  ): Promise<KanjiSrsSession>;
}

const GRADE_NUM: Record<'again' | 'hard' | 'good' | 'easy', 1 | 2 | 3 | 4> = {
  again: 1,
  hard: 2,
  good: 3,
  easy: 4,
};

/** legacy kj itemId ('kj-rec-kj-4eba' / 'kj-wri-kj-4eba') → the kanjiId. */
function kanjiIdFromLegacyItemId(itemId: string, kind: 'kj-rec' | 'kj-wri'): string | null {
  const prefix = `${kind}-`;
  if (!itemId.startsWith(prefix)) return null;
  return itemId.slice(prefix.length) || null;
}

/** Deserialize a persisted ts-fsrs Card (jsonb dates are strings). */
function deserializeCard(raw: Card): Card {
  return {
    ...raw,
    due: new Date(raw.due),
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

function rowToCard(
  r: {
    kanjiId: string;
    enrolledStation: string | null;
    card: Card | null;
    introducedAt: Record<string, string>;
    facetStats: Partial<Record<string, KanjiFacetPerf>> | null;
    phase: string | null;
    enrolledAt: Date;
    updatedAt: Date;
  },
  now: Date = new Date(),
): KanjiSrsCard {
  const kanjiCard = r.card ? deserializeCard(r.card) : createEmptyCard(now);
  const facetStats: KanjiSrsCard['facetStats'] = {};
  for (const facet of KANJI_SRS_FACETS) {
    const perf = r.facetStats?.[facet];
    if (perf) facetStats[facet] = normalizeKanjiFacetPerf(perf);
  }
  return {
    kanjiId: r.kanjiId,
    enrolledStation: r.enrolledStation,
    card: kanjiCard,
    facetStats,
    introducedAt: { ...r.introducedAt },
    phase: derivedKanjiPhase({ facetStats }, KANJI_SRS_FACETS),
    enrolledAt: r.enrolledAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  };
}

/* ------------------------------------------------- in-memory (DEV/TEST) */

interface MemCardRow extends KanjiSrsCard {
  lastReviewAt?: Date;
}

export class InMemoryKanjiSrsStore implements KanjiSrsStore {
  private readonly cards = new Map<string, MemCardRow>();
  private readonly seenReviewIds = new Set<string>();
  private readonly revlogs: Array<{
    userId: string;
    kanjiId: string;
    facet: string;
    rating: string;
    reviewedAt: Date;
    dueAfter: Date;
    writingAttempt?: KanjiSrsSubmitInput['writingAttempt'];
    readingCheck?: KanjiSrsSubmitInput['readingCheck'];
  }> = [];
  private readonly sessions = new Map<string, KanjiSrsSession>();

  private key(userId: string, kanjiId: string): string {
    return `${userId}\u0000${kanjiId}`;
  }

  async listDueQueue(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueWithCount> {
    const serveable: KanjiSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      serveable.push({ ...row, validFacets: [...KANJI_SRS_FACETS], phase: derivedKanjiPhase(row, KANJI_SRS_FACETS) });
    }
    return { ...buildKanjiSrsQueueWithCount(serveable, now, limit) };
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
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
      const key = this.key(userId, kanjiId);
      if (this.cards.has(key)) {
        already.push(kanjiId);
        continue;
      }
      this.cards.set(key, createKanjiSrsCard(kanjiId, station, now, KANJI_SRS_FACETS));
      enrolled.push(kanjiId);
    }
    return { enrolled, already };
  }

  async migrateLegacyKanjiCards(
    userId: string,
    now: Date,
  ): Promise<{ migrated: string[]; retiredOnly: string[]; skipped: string[] }> {
    const migrated: string[] = [];
    const retiredOnly: string[] = [];
    const skipped: string[] = [];
    const { getFsrsReviewStore } = await import('@/lib/poc/stores');
    const { InMemoryFsrsReviewStore } = await import('@/modules/fsrs/review-store');
    const legacyStore = getFsrsReviewStore();
    const legacyRows =
      legacyStore instanceof InMemoryFsrsReviewStore
        ? (legacyStore as unknown as {
            cards: Map<string, { kind: string; card: Card; enrollStationSlug: string }>;
          }).cards
        : null;
    if (!legacyRows) return { migrated, retiredOnly, skipped };
    const byKanji = new Map<string, Array<{ kind: 'kj-rec' | 'kj-wri'; card: Card; enrollStationSlug: string; itemId: string }>>();
    for (const [key, row] of legacyRows) {
      if (!key.startsWith(`${userId}\u0000`)) continue;
      if (row.kind !== 'kj-rec' && row.kind !== 'kj-wri') continue;
      const kanjiId = kanjiIdFromLegacyItemId(key.slice(userId.length + 1), row.kind);
      if (!kanjiId) {
        skipped.push(key.slice(userId.length + 1));
        continue;
      }
      const list = byKanji.get(kanjiId) ?? [];
      list.push({ kind: row.kind, card: row.card, enrollStationSlug: row.enrollStationSlug, itemId: key.slice(userId.length + 1) });
      byKanji.set(kanjiId, list);
    }
    for (const [kanjiId, legacyList] of byKanji) {
      const k = this.key(userId, kanjiId);
      if (this.cards.has(k)) {
        retiredOnly.push(kanjiId);
      } else {
        // the MORE-REVIEWED legacy schedule becomes the kanji's single card
        // (progress preserved, never reset); facet history seeds from each
        // card's reps (rec → meaning-recognition, wri → active-writing).
        const winner = [...legacyList].sort((a, b) => b.card.reps - a.card.reps)[0]!;
        const facetStats: KanjiSrsCard['facetStats'] = {};
        for (const leg of legacyList) {
          const facet: KanjiSrsFacet = leg.kind === 'kj-rec' ? 'meaning-recognition' : 'active-writing';
          facetStats[facet] = normalizeKanjiFacetPerf({
            covered: leg.card.reps >= 1,
            coverageShown: Math.min(2, leg.card.reps),
            timesSeen: leg.card.reps,
            lastRating: null,
            lastReviewedAt: leg.card.last_review ? new Date(leg.card.last_review).toISOString() : null,
          });
        }
        this.cards.set(k, {
          kanjiId,
          enrolledStation: winner.enrollStationSlug,
          card: deserializeCard(winner.card),
          facetStats,
          introducedAt: Object.fromEntries(
            Object.keys(facetStats).map((f) => [f, now.toISOString()]),
          ) as KanjiSrsCard['introducedAt'],
          phase: derivedKanjiPhase({ facetStats }, KANJI_SRS_FACETS),
          enrolledAt: now.toISOString(),
          updatedAt: now.toISOString(),
        });
        migrated.push(kanjiId);
      }
      for (const leg of legacyList) {
        const row = legacyRows.get(`${userId}\u0000${leg.itemId}`);
        if (row) row.kind = `${leg.kind}-migrated`;
      }
    }
    return { migrated, retiredOnly, skipped };
  }

  async ensureCoverageFacets(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanjiId: string; facets: string[] }> }> {
    const materialized: Array<{ kanjiId: string; facets: string[] }> = [];
    const keys = [...this.cards.keys()].filter((k) => k.startsWith(`${userId}\u0000`));
    for (const key of keys) {
      const row = this.cards.get(key)!;
      const { card, added } = ensureKanjiCoverageFacets(row, now, KANJI_SRS_FACETS);
      if (added.length > 0) {
        Object.assign(row, card);
        materialized.push({ kanjiId: row.kanjiId, facets: added });
      }
    }
    return { materialized };
  }

  async submit(
    userId: string,
    input: KanjiSrsSubmitInput,
    now: Date,
    profile?: FsrsProfile | null,
  ): Promise<KanjiSrsSubmitResult> {
    if (this.seenReviewIds.has(input.clientReviewId)) {
      const prior = this.revlogs.find(
        (r) => r.userId === userId && r.kanjiId === input.kanjiId && r.facet === input.facet,
      );
      return {
        kanjiId: input.kanjiId,
        facet: input.facet,
        clientReviewId: input.clientReviewId,
        outcome: 'duplicate',
        dueAfter: prior?.dueAfter.toISOString(),
        stateAfter: prior ? Number((this.cards.get(this.key(userId, input.kanjiId))?.card.state ?? 2)) : undefined,
      };
    }
    this.seenReviewIds.add(input.clientReviewId);
    const key = this.key(userId, input.kanjiId);
    const row = this.cards.get(key);
    if (!row) {
      return {
        kanjiId: input.kanjiId,
        facet: input.facet,
        clientReviewId: input.clientReviewId,
        outcome: 'unknown_kanji',
      };
    }
    const outcome = applyKanjiSrsReview(
      row,
      { kanjiId: input.kanjiId, facet: input.facet, rating: input.rating, validFacets: KANJI_SRS_FACETS },
      now,
      profile ?? null,
    );
    const finalCard = outcome.card;
    Object.assign(row, finalCard, { lastReviewAt: now });
    this.revlogs.push({
      userId,
      kanjiId: input.kanjiId,
      facet: input.facet,
      rating: input.rating,
      reviewedAt: now,
      dueAfter: new Date(outcome.dueAfter),
      ...(input.writingAttempt ? { writingAttempt: input.writingAttempt } : {}),
      ...(input.readingCheck ? { readingCheck: input.readingCheck } : {}),
    });
    const requeued = new Date(outcome.dueAfter).getTime() - now.getTime() <= 45 * 60 * 1000;
    return {
      kanjiId: input.kanjiId,
      facet: input.facet,
      clientReviewId: input.clientReviewId,
      outcome: 'applied',
      dueAfter: outcome.dueAfter,
      stateAfter: outcome.stateAfter,
      phaseAfter: finalCard.phase,
      requeued,
    };
  }

  async listCards(userId: string): Promise<KanjiSrsCard[]> {
    const out: KanjiSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (!k.startsWith(`${userId}\u0000`)) continue;
      out.push({ ...row, validFacets: [...KANJI_SRS_FACETS] });
    }
    return out;
  }

  async listCardHistory(
    userId: string,
    kanjiId: string,
  ): Promise<Array<{ facet: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    return this.revlogs
      .filter((r) => r.userId === userId && r.kanjiId === kanjiId)
      .map((r) => ({ facet: r.facet, rating: r.rating, reviewedAt: r.reviewedAt, dueAfter: r.dueAfter }))
      .sort((a, b) => b.reviewedAt.getTime() - a.reviewedAt.getTime());
  }

  async getSession(userId: string): Promise<KanjiSrsSession | null> {
    return this.sessions.get(userId) ?? null;
  }

  async ensureSession(
    userId: string,
    buildQueue: () => Promise<KanjiSrsQueueEntry[]>,
    now: Date,
  ): Promise<KanjiSrsSession> {
    void now;
    const existing = this.sessions.get(userId);
    if (existing && existing.position < existing.queue.length) return existing;
    const entries = await buildQueue();
    const snapshot = entries.map((e) => ({ kanjiId: e.kanjiId, facet: e.facet }));
    const session: KanjiSrsSession = { userId, queue: snapshot, position: 0, revealed: false };
    this.sessions.set(userId, session);
    return session;
  }

  async advanceSession(userId: string, now: Date): Promise<KanjiSrsSession> {
    void now;
    const session = this.sessions.get(userId);
    if (!session) throw new Error('kanji-srs: advance on a session that does not exist');
    session.position = Math.min(session.position + 1, session.queue.length);
    session.revealed = false;
    return session;
  }

  async backSession(userId: string, now: Date): Promise<KanjiSrsSession | null> {
    void now;
    const session = this.sessions.get(userId);
    if (!session) return null;
    if (session.position > 0) {
      session.position -= 1;
      session.revealed = false;
    }
    return session;
  }

  async markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void> {
    void now;
    const session = this.sessions.get(userId);
    if (session) session.revealed = revealed;
  }

  async extendSession(
    userId: string,
    slice: Array<{ kanjiId: string; facet: string }>,
  ): Promise<KanjiSrsSession | null> {
    const session = this.sessions.get(userId);
    if (!session) return null;
    const ahead = new Set(session.queue.slice(session.position + 1).map((e) => `${e.kanjiId}\u0000${e.facet}`));
    for (const e of slice) {
      if (ahead.has(`${e.kanjiId}\u0000${e.facet}`)) continue;
      session.queue.push({ kanjiId: e.kanjiId, facet: e.facet as KanjiSrsFacet });
      ahead.add(`${e.kanjiId}\u0000${e.facet}`);
    }
    return session;
  }

  async clearSession(userId: string): Promise<void> {
    this.sessions.delete(userId);
  }

  async countReviewsSince(userId: string, since: Date): Promise<number> {
    return this.revlogs.filter((r) => r.userId === userId && r.reviewedAt >= since).length;
  }

  async reconcileSession(
    userId: string,
    buildQueue: () => Promise<KanjiSrsQueueEntry[]>,
    now: Date,
    precomputed?: KanjiSrsQueueEntry[],
  ): Promise<KanjiSrsSession> {
    void now;
    let session = this.sessions.get(userId);
    const fresh = precomputed ?? (await buildQueue());
    if (!session || session.position >= session.queue.length) {
      session = { userId, queue: fresh.map((e) => ({ kanjiId: e.kanjiId, facet: e.facet })), position: 0, revealed: false };
      this.sessions.set(userId, session);
      return session;
    }
    const { reconcileQueue, assertReconcileInvariants, schedulerPriority } =
      await import('@/modules/review/session-reconcile');
    const result = reconcileQueue(
      {
        queue: session.queue.map((e) => `${e.kanjiId}\u0000${e.facet}`),
        position: session.position,
        revealed: session.revealed,
      },
      fresh.map((e) => ({
        key: `${e.kanjiId}\u0000${e.facet}`,
        dueAt: e.dueAt,
        isFocus: e.isFocus,
        state: e.state,
        order: kanjiSrsPriority(e),
      })),
      (en) => en.order ?? schedulerPriority(en),
    );
    assertReconcileInvariants(result);
    const byKey = new Map<string, { kanjiId: string; facet: KanjiSrsFacet }>(
      session.queue.map((e) => [`${e.kanjiId}\u0000${e.facet}`, e] as const),
    );
    for (const e of fresh) byKey.set(`${e.kanjiId}\u0000${e.facet}`, { kanjiId: e.kanjiId, facet: e.facet });
    session.queue = result.queue.map((k) => byKey.get(k)!);
    session.position = result.position;
    session.revealed = result.currentPreserved ? session.revealed : false;
    return session;
  }
}

/* ------------------------------------------------------- Postgres (live) */

function advisoryKey(userId: string): string {
  return `126100:kanji:${userId}`;
}

/** The learner's COMPLETED station slugs in one indexed read (the vocab
 *  twin's own gate). A failed read degrades to an empty set: an unverifiable
 *  card is NOT eligible (honest exclusion, never a guess). */
async function completedStationSlugsPg(userId: string): Promise<Set<string>> {
  const { db } = getDbClient();
  const rows = await db
    .select({ slug: lessons.slug })
    .from(stationProgress)
    .innerJoin(lessons, eq(lessons.id, stationProgress.stationId))
    .where(and(eq(stationProgress.userId, userId), eq(stationProgress.status, 'completed')));
  return new Set(rows.map((r) => r.slug));
}

export class PgKanjiSrsStore implements KanjiSrsStore {
  async listDueQueue(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueEntry[]> {
    return (await this.listDueQueueWithCount(userId, now, limit)).entries;
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  /** ONE cards scan + the eligibility gate → queue + PRIMARY due count
   *  (distinct kanji). */
  async listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<KanjiSrsQueueWithCount> {
    const [rows, completed] = await Promise.all([
      getDbClient()
        .db.select().from(kanjiSrsCards)
        .where(eq(kanjiSrsCards.userId, userId)),
      completedStationSlugsPg(userId).catch(() => new Set<string>()),
    ]);
    const cards = rows
      .map((row) => rowToCard(row, now))
      .map((card) => ({ ...card, validFacets: [...KANJI_SRS_FACETS], phase: derivedKanjiPhase(card, KANJI_SRS_FACETS) }));
    const eligible = eligibleKanjiCards(cards, completed);
    return buildKanjiSrsQueueWithCount(eligible, now, limit);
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
        const fresh = createKanjiSrsCard(kanjiId, station, now, KANJI_SRS_FACETS);
        return {
          userId,
          kanjiId,
          enrolledStation: station,
          card: fresh.card,
          introducedAt: fresh.introducedAt,
          facetStats: fresh.facetStats,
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

  async migrateLegacyKanjiCards(
    userId: string,
    now: Date,
  ): Promise<{ migrated: string[]; retiredOnly: string[]; skipped: string[] }> {
    /* the cheap probe OUTSIDE the tx: in the steady state (no legacy kj rows
     * left) this is ONE select. */
    const { db } = getDbClient();
    const [probe] = await db
      .select({ itemId: fsrsCards.itemId })
      .from(fsrsCards)
      .where(and(eq(fsrsCards.userId, userId), inArray(fsrsCards.kind, ['kj-rec', 'kj-wri'])))
      .limit(1);
    if (!probe) return { migrated: [], retiredOnly: [], skipped: [] };
    return runInTx(async (tx) => {
      const legacy = await tx.db
        .select({
          itemId: fsrsCards.itemId,
          kind: fsrsCards.kind,
          enrolledStation: fsrsCards.enrolledStation,
          card: fsrsCards.card,
        })
        .from(fsrsCards)
        .where(and(eq(fsrsCards.userId, userId), inArray(fsrsCards.kind, ['kj-rec', 'kj-wri'])));
      const byKanji = new Map<
        string,
        Array<{ kind: 'kj-rec' | 'kj-wri'; itemId: string; enrolledStation: string | null; card: Card }>
      >();
      const skipped: string[] = [];
      for (const leg of legacy) {
        const kanjiId = kanjiIdFromLegacyItemId(leg.itemId, leg.kind as 'kj-rec' | 'kj-wri');
        if (!kanjiId) {
          skipped.push(leg.itemId);
          continue;
        }
        const list = byKanji.get(kanjiId) ?? [];
        list.push({ kind: leg.kind as 'kj-rec' | 'kj-wri', itemId: leg.itemId, enrolledStation: leg.enrolledStation, card: leg.card });
        byKanji.set(kanjiId, list);
      }
      const migrated: string[] = [];
      const retiredOnly: string[] = [];
      for (const [kanjiId, legacyList] of byKanji) {
        const [existing] = await tx.db
          .select({ kanjiId: kanjiSrsCards.kanjiId })
          .from(kanjiSrsCards)
          .where(and(eq(kanjiSrsCards.userId, userId), eq(kanjiSrsCards.kanjiId, kanjiId)))
          .limit(1);
        if (existing) {
          retiredOnly.push(kanjiId); // the kanji card already serves this kanji
        } else {
          /* the MORE-REVIEWED legacy schedule becomes the kanji's single
           * FSRS card — progress preserved, never reset. Facet history seeds
           * from each legacy card's reps (rec → meaning-recognition, wri →
           * active-writing); the third facet (vocabulary-reading) enters
           * through coverage — no rating is ever invented. */
          const winner = [...legacyList].sort((a, b) => b.card.reps - a.card.reps)[0]!;
          const facetStats: KanjiSrsCard['facetStats'] = {};
          const introducedAt: Record<string, string> = {};
          for (const leg of legacyList) {
            const facet: KanjiSrsFacet = leg.kind === 'kj-rec' ? 'meaning-recognition' : 'active-writing';
            facetStats[facet] = normalizeKanjiFacetPerf({
              covered: leg.card.reps >= 1,
              coverageShown: Math.min(2, leg.card.reps),
              timesSeen: leg.card.reps,
              lastRating: null,
              lastReviewedAt: leg.card.last_review ? new Date(leg.card.last_review).toISOString() : null,
            });
            introducedAt[facet] = now.toISOString();
          }
          await tx.db
            .insert(kanjiSrsCards)
            .values({
              userId,
              kanjiId,
              enrolledStation: winner.enrolledStation,
              card: deserializeCard(winner.card),
              introducedAt,
              facetStats,
              phase: derivedKanjiPhase({ facetStats }, KANJI_SRS_FACETS),
              kanjiMigratedAt: now,
              enrolledAt: now,
              updatedAt: now,
            })
            .onConflictDoNothing();
          migrated.push(kanjiId);
        }
        // retire BOTH legacy rows (history + revlogs stay; queue stops serving)
        for (const leg of legacyList) {
          await tx.db
            .update(fsrsCards)
            .set({ kind: `${leg.kind}-migrated`, updatedAt: now })
            .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.itemId, leg.itemId)));
        }
      }
      return { migrated, retiredOnly, skipped };
    });
  }

  async ensureCoverageFacets(
    userId: string,
    now: Date,
  ): Promise<{ materialized: Array<{ kanjiId: string; facets: string[] }> }> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanjiSrsCards).where(eq(kanjiSrsCards.userId, userId));
    if (rows.length === 0) return { materialized: [] };
    const materialized: Array<{ kanjiId: string; facets: string[] }> = [];
    const updates: Array<{
      kanjiId: string;
      facetStats: KanjiSrsCard['facetStats'];
      introducedAt: Record<string, string>;
      phase: string;
    }> = [];
    for (const row of rows) {
      const card = rowToCard(row, now);
      const { card: ensured, added } = ensureKanjiCoverageFacets(card, now, KANJI_SRS_FACETS);
      if (added.length > 0) {
        updates.push({
          kanjiId: card.kanjiId,
          facetStats: ensured.facetStats,
          introducedAt: ensured.introducedAt,
          phase: ensured.phase,
        });
        materialized.push({ kanjiId: card.kanjiId, facets: added });
      }
    }
    if (updates.length === 0) return { materialized };
    await runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      for (const u of updates) {
        await tx.db
          .update(kanjiSrsCards)
          .set({ facetStats: u.facetStats, introducedAt: u.introducedAt, phase: u.phase, updatedAt: now })
          .where(and(eq(kanjiSrsCards.userId, userId), eq(kanjiSrsCards.kanjiId, u.kanjiId)));
      }
    });
    return { materialized };
  }

  async submit(
    userId: string,
    input: KanjiSrsSubmitInput,
    now: Date,
    profile: FsrsProfile | null = null,
  ): Promise<KanjiSrsSubmitResult> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);

      // Idempotency FIRST — same clientReviewId replays as duplicate.
      const [prior] = await tx.db
        .select({
          kanjiId: kanjiSrsRevlogs.kanjiId,
          facet: kanjiSrsRevlogs.facet,
          dueAfter: kanjiSrsRevlogs.dueAfter,
          cardAfter: kanjiSrsRevlogs.cardAfter,
        })
        .from(kanjiSrsRevlogs)
        .where(eq(kanjiSrsRevlogs.clientReviewId, input.clientReviewId))
        .limit(1);
      if (prior) {
        return {
          kanjiId: prior.kanjiId,
          facet: prior.facet as KanjiSrsFacet,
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
        return {
          kanjiId: input.kanjiId,
          facet: input.facet,
          clientReviewId: input.clientReviewId,
          outcome: 'unknown_kanji' as const,
        };
      }
      const card = rowToCard(row, now);
      const cardBefore = card.card;

      const outcome = applyKanjiSrsReview(
        card,
        { kanjiId: input.kanjiId, facet: input.facet, rating: input.rating, validFacets: KANJI_SRS_FACETS },
        now,
        profile,
      );
      const finalCard = outcome.card;
      const finalSchedule = finalCard.card;

      await tx.db.insert(kanjiSrsRevlogs).values({
        userId,
        kanjiId: input.kanjiId,
        facet: input.facet,
        clientReviewId: input.clientReviewId,
        rating: input.rating,
        grade: GRADE_NUM[input.rating],
        cardBefore,
        cardAfter: finalSchedule,
        dueAfter: finalSchedule.due,
        writingAttempt: input.writingAttempt ?? null,
        readingCheck: input.readingCheck ?? null,
        reviewedAt: now,
      });

      await tx.db
        .update(kanjiSrsCards)
        .set({
          card: finalSchedule,
          facetStats: finalCard.facetStats,
          introducedAt: finalCard.introducedAt,
          phase: finalCard.phase,
          updatedAt: now,
          lastReviewAt: now,
        })
        .where(and(eq(kanjiSrsCards.userId, userId), eq(kanjiSrsCards.kanjiId, input.kanjiId)));

      const requeued = finalSchedule.due.getTime() - now.getTime() <= 45 * 60 * 1000;
      return {
        kanjiId: input.kanjiId,
        facet: input.facet,
        clientReviewId: input.clientReviewId,
        outcome: 'applied' as const,
        dueAfter: outcome.dueAfter,
        stateAfter: outcome.stateAfter,
        phaseAfter: finalCard.phase,
        requeued,
      };
    });
  }

  async listCards(userId: string): Promise<KanjiSrsCard[]> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanjiSrsCards).where(eq(kanjiSrsCards.userId, userId));
    const [completed] = await Promise.all([completedStationSlugsPg(userId).catch(() => new Set<string>())]);
    const cards = rows
      .map((row) => rowToCard(row))
      .map((card) => ({ ...card, validFacets: [...KANJI_SRS_FACETS], phase: derivedKanjiPhase(card, KANJI_SRS_FACETS) }));
    return eligibleKanjiCards(cards, completed);
  }

  async listCardHistory(
    userId: string,
    kanjiId: string,
  ): Promise<Array<{ facet: string; rating: string; reviewedAt: Date; dueAfter: Date }>> {
    const { db } = getDbClient();
    const rows = await db
      .select({
        facet: kanjiSrsRevlogs.facet,
        rating: kanjiSrsRevlogs.rating,
        reviewedAt: kanjiSrsRevlogs.reviewedAt,
        dueAfter: kanjiSrsRevlogs.dueAfter,
      })
      .from(kanjiSrsRevlogs)
      .where(and(eq(kanjiSrsRevlogs.userId, userId), eq(kanjiSrsRevlogs.kanjiId, kanjiId)))
      .orderBy(desc(kanjiSrsRevlogs.reviewedAt))
      .limit(100);
    return rows;
  }

  /* ————— the pinned session (Pg — the vocab contract + the corrected E3) ————— */

  private rowToSession(r: {
    userId: string;
    queue: Array<{ kanjiId: string; facet: string }>;
    position: number;
    revealed: boolean;
  }): KanjiSrsSession {
    return {
      userId: r.userId,
      queue: r.queue.map((e) => ({ kanjiId: e.kanjiId, facet: e.facet as KanjiSrsFacet })),
      position: r.position,
      revealed: r.revealed,
    };
  }

  async getSession(userId: string): Promise<KanjiSrsSession | null> {
    const { db } = getDbClient();
    const [row] = await db.select().from(kanjiSrsSessions).where(eq(kanjiSrsSessions.userId, userId)).limit(1);
    return row ? this.rowToSession(row) : null;
  }

  async ensureSession(
    userId: string,
    buildQueue: () => Promise<KanjiSrsQueueEntry[]>,
    now: Date,
  ): Promise<KanjiSrsSession> {
    const existing = await this.getSession(userId);
    if (existing && existing.position < existing.queue.length) return existing;
    const entries = await buildQueue();
    const snapshot = entries.map((e) => ({ kanjiId: e.kanjiId, facet: e.facet }));
    const { db } = getDbClient();
    const [row] = await db
      .insert(kanjiSrsSessions)
      .values({ userId, queue: snapshot, position: 0, revealed: false, createdAt: now, updatedAt: now })
      /* E3-corrected (the review/all-store pattern): the conflict path
       * RE-PINS the full queue — a session row left stale (built while
       * nothing was due) must never survive while the queue serves turns. */
      .onConflictDoUpdate({
        target: kanjiSrsSessions.userId,
        set: { queue: snapshot, position: 0, revealed: false, updatedAt: now },
      })
      .returning();
    return this.rowToSession(row!);
  }

  async advanceSession(userId: string, now: Date): Promise<KanjiSrsSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanjiSrsSessions).where(eq(kanjiSrsSessions.userId, userId)).limit(1);
      if (!row) throw new Error('kanji-srs: advance on a session that does not exist');
      const nextPosition = Math.min(row.position + 1, row.queue.length);
      const [updated] = await tx.db
        .update(kanjiSrsSessions)
        .set({ position: nextPosition, revealed: false, updatedAt: now })
        .where(eq(kanjiSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async backSession(userId: string, now: Date): Promise<KanjiSrsSession | null> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanjiSrsSessions).where(eq(kanjiSrsSessions.userId, userId)).limit(1);
      if (!row) return null;
      if (row.position === 0) return this.rowToSession(row);
      const [updated] = await tx.db
        .update(kanjiSrsSessions)
        .set({ position: row.position - 1, revealed: false, updatedAt: now })
        .where(eq(kanjiSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void> {
    const { db } = getDbClient();
    await db.update(kanjiSrsSessions).set({ revealed, updatedAt: now }).where(eq(kanjiSrsSessions.userId, userId));
  }

  async extendSession(
    userId: string,
    slice: Array<{ kanjiId: string; facet: string }>,
  ): Promise<KanjiSrsSession | null> {
    if (slice.length === 0) return this.getSession(userId);
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanjiSrsSessions).where(eq(kanjiSrsSessions.userId, userId)).limit(1);
      if (!row) return null;
      const ahead = new Set(
        (row.queue as Array<{ kanjiId: string; facet: string }>)
          .slice(row.position + 1)
          .map((e) => `${e.kanjiId}\u0000${e.facet}`),
      );
      const queue = [...(row.queue as Array<{ kanjiId: string; facet: string }>)];
      for (const e of slice) {
        if (ahead.has(`${e.kanjiId}\u0000${e.facet}`)) continue;
        queue.push({ kanjiId: e.kanjiId, facet: e.facet });
        ahead.add(`${e.kanjiId}\u0000${e.facet}`);
      }
      const [updated] = await tx.db
        .update(kanjiSrsSessions)
        .set({ queue, updatedAt: new Date() })
        .where(eq(kanjiSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }

  async clearSession(userId: string): Promise<void> {
    const { db } = getDbClient();
    await db.delete(kanjiSrsSessions).where(eq(kanjiSrsSessions.userId, userId));
  }

  async countReviewsSince(userId: string, since: Date): Promise<number> {
    const { db } = getDbClient();
    const rows = await db
      .select({ one: sql<number>`1` })
      .from(kanjiSrsRevlogs)
      .where(and(eq(kanjiSrsRevlogs.userId, userId), gte(kanjiSrsRevlogs.reviewedAt, since)));
    return rows.length;
  }

  async reconcileSession(
    userId: string,
    buildQueue: () => Promise<KanjiSrsQueueEntry[]>,
    now: Date,
    precomputed?: KanjiSrsQueueEntry[],
  ): Promise<KanjiSrsSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanjiSrsSessions).where(eq(kanjiSrsSessions.userId, userId)).limit(1);
      if (!row || row.position >= row.queue.length) {
        const entries = precomputed ?? (await buildQueue());
        const snapshot = entries.map((e) => ({ kanjiId: e.kanjiId, facet: e.facet }));
        /* E3 (mission §۶): the conflict path MUST re-pin the queue. */
        const [inserted] = await tx.db
          .insert(kanjiSrsSessions)
          .values({ userId, queue: snapshot, position: 0, revealed: false, createdAt: now, updatedAt: now })
          .onConflictDoUpdate({
            target: kanjiSrsSessions.userId,
            set: { queue: snapshot, position: 0, revealed: false, updatedAt: now },
          })
          .returning();
        return this.rowToSession(inserted!);
      }
      const fresh = precomputed ?? (await buildQueue());
      const { reconcileQueue, assertReconcileInvariants, schedulerPriority } =
        await import('@/modules/review/session-reconcile');
      const pinnedQueue = row.queue as Array<{ kanjiId: string; facet: string }>;
      const result = reconcileQueue(
        {
          queue: pinnedQueue.map((e) => `${e.kanjiId}\u0000${e.facet}`),
          position: row.position,
          revealed: row.revealed,
        },
        fresh.map((e) => ({
          key: `${e.kanjiId}\u0000${e.facet}`,
          dueAt: e.dueAt,
          isFocus: e.isFocus,
          state: e.state,
          order: kanjiSrsPriority(e),
        })),
        (en) => en.order ?? schedulerPriority(en),
      );
      assertReconcileInvariants(result);
      const byKey = new Map<string, { kanjiId: string; facet: KanjiSrsFacet }>(
        pinnedQueue.map((e) => [`${e.kanjiId}\u0000${e.facet}`, e as { kanjiId: string; facet: KanjiSrsFacet }] as const),
      );
      for (const e of fresh) byKey.set(`${e.kanjiId}\u0000${e.facet}`, { kanjiId: e.kanjiId, facet: e.facet });
      const merged = result.queue.map((k) => byKey.get(k)!);
      const [updated] = await tx.db
        .update(kanjiSrsSessions)
        .set({
          queue: merged,
          position: result.position,
          revealed: result.currentPreserved ? row.revealed : false,
          updatedAt: now,
        })
        .where(eq(kanjiSrsSessions.userId, userId))
        .returning();
      return this.rowToSession(updated!);
    });
  }
}

/** The active store (DATABASE_URL switch — mirrors lib/poc/stores.ts). */
export function createKanjiSrsStore(): KanjiSrsStore {
  return usingDbTransactions() ? new PgKanjiSrsStore() : new InMemoryKanjiSrsStore();
}
