/**
 * HANASO — KANA-SRS store (2026-12-05): persistence + migration + idempotency.
 *
 * The persistence twin of ./scheduler.ts (pure math). Same architecture as the
 * live fsrs review store (modules/fsrs/review-store.ts): Postgres when
 * DATABASE_URL is set, honest in-memory DEV/TEST fallback otherwise; the
 * submit path is idempotent on clientReviewId and serialized per user with a
 * transaction-scoped advisory lock.
 *
 * THE MIGRATION (mission: «مسیر قدیمی مرور کانا را پس از مهاجرت امن به تجربه
 * جدید منتقل یا بازنشسته کن، بدون حذف پیشرفت و اطلاعات ارزشمند کاربران»):
 * `migrateLegacyKanaCards()` carries every legacy `fsrs_cards` row of kind
 * 'kn' into `kana_srs_cards` — the recognition schedule (Card jsonb) is copied
 * AS-IS (progress preserved, never reset), enrolledStation is kept, and the
 * legacy row is retired (kind flipped to 'kn-migrated') so the old queue stops
 * serving it while the historical row + revlogs stay untouched for audit.
 */
import { and, desc, eq, gte, sql } from 'drizzle-orm';
import type { Card } from 'ts-fsrs';

import { getDbClient } from '@/db/client';
import { runInTx, usingDbTransactions } from '@/db/transactions';
import { fsrsCards, kanaSrsCards, kanaSrsRevlogs, kanaSrsSessions } from '../../../db/schema';
import {
  createKanaSrsCard,
  applyKanaSrsReview,
  buildKanaSrsQueue,
  introducePendingDimensions,
  type KanaSrsCard,
  type KanaSrsDimension,
  type KanaSrsQueueEntry,
  type KanaSrsReviewOutcome,
} from './scheduler';
import type { FsrsRating } from '@/modules/fsrs/integration';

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
  focusAfter?: KanaSrsDimension | null;
  introduced?: KanaSrsDimension[];
  /** V9: the graded slice stays in the pinned session (intraday minute step). */
  requeued?: boolean;
}

/** REVIEW-STABILITY (2026-12-09): ONE scan → the queue AND the true due
 *  count (uncapped) — the page/route pattern that replaced the quadruple
 *  table sweep (queue + explicit second queue + capped countDue + listCards
 *  in stats read the SAME rows four times). `dueCount` counts every due
 *  dimension-slice in the user's table, never capped by `limit`. */
export interface KanaSrsQueueWithCount {
  entries: KanaSrsQueueEntry[];
  dueCount: number;
}

export interface KanaSrsStore {
  /** The full due queue (focus cards first within their due instant). */
  listDueQueue(userId: string, now: Date, limit: number): Promise<KanaSrsQueueEntry[]>;
  /** Count of due dimension-slices (badge). */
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
    profile?: import('./engine').FsrsProfile | null,
  ): Promise<KanaSrsSubmitResult>;
  /** Carry legacy fsrs_cards kn rows into kana_srs_cards (progress preserved). */
  migrateLegacyKanaCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }>;
  /** All cards of a learner (tests/analytics only). */
  listCards(userId: string): Promise<KanaSrsCard[]>;
  /** V9 (library §5): the per-kana review history (read-only, newest first). */
  listCardHistory(
    userId: string,
    kanaId: string,
  ): Promise<Array<{ dimension: string; rating: string; reviewedAt: Date; dueAfter: Date }>>;
  /* ————— KANA-REVIEW-V6 §7: the server-side review session ————— */
  /** The user's pinned session, or null when none exists yet. */
  getSession(userId: string): Promise<KanaSrsSession | null>;
  /** Build (only when absent) the session: queue snapshot + position 0. An
   *  existing session is returned untouched — refresh NEVER reshuffles. */
  ensureSession(userId: string, buildQueue: () => Promise<KanaSrsQueueEntry[]>, now: Date): Promise<KanaSrsSession>;
  /** The pointer moves ONLY on an applied rating — duplicates advance nothing. */
  advanceSession(userId: string, now: Date): Promise<KanaSrsSession>;
  /** V8: the LEFT pull — rewind one card (0 stays 0; reveal resets). */
  backSession(userId: string, now: Date): Promise<KanaSrsSession | null>;
  /** Persist the reveal flag (survives refresh; reset on advance). */
  markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void>;
  /** V9: append re-queued intraday slices to the pinned session's tail. */
  extendSession(userId: string, slice: Array<{ kanaId: string; dimension: string }>): Promise<KanaSrsSession | null>;
  /** Drop the session (queue exhausted → next visit builds a fresh one). */
  clearSession(userId: string): Promise<void>;
  /* ————— ROOT-FIX (owner mission §۴, 2026-12-08) ————— */
  /** Count revlog rows since `since` (todayReviewed for the unified stats). */
  countReviewsSince(userId: string, since: Date): Promise<number>;
  /** Merge the pinned session with the scheduler's LIVE due queue: the
   *  current card survives when still valid, stale entries drop, newly-due
   *  entries join in REAL scheduler order (never trapped behind a snapshot).
   *  No session yet ⇒ builds one (ensureSession semantics).
   *  REVIEW-STABILITY: `precomputed` feeds the merge with entries the caller
   *  ALREADY scanned (the page's one-scan pattern) — a pure merge over the
   *  same entries, identical meaning, one table sweep saved. */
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
  // DEV/TEST ONLY — production is fail-closed to Postgres.
  private readonly cards = new Map<string, MemCardRow>();
  private readonly seenReviewIds = new Set<string>();
  /** Legacy rows (kind 'kn') keyed by itemId — the migration source of truth. */
  legacyKnRows: { itemId: string; card: Card; enrolledStation: string | null }[] = [];
  /** V9: in-memory revlog rows (the Pg twin reads the kana_srs_revlogs table). */
  private readonly revlogs: Array<{
    userId: string;
    kanaId: string;
    dimension: string;
    rating: string;
    reviewedAt: Date;
    dueAfter: Date;
  }> = [];

  private key(userId: string, kanaId: string): string {
    return `${userId}\u0000${kanaId}`;
  }

  async listDueQueue(userId: string, now: Date, limit: number): Promise<KanaSrsQueueEntry[]> {
    const cards: KanaSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (k.startsWith(`${userId}\u0000`)) cards.push(row);
    }
    return buildKanaSrsQueue(cards, now, limit);
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  /** REVIEW-STABILITY: one pass over the user's rows feeds BOTH the queue
   *  (buildKanaSrsQueue, capped) and the UNCAPPED due count — the exact same
   *  filter (`due <= now`), so queue and count can never disagree. */
  async listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<KanaSrsQueueWithCount> {
    const cards = await this.listCards(userId);
    let dueCount = 0;
    for (const row of cards) {
      for (const dim of ['recognition', 'listening', 'writing', 'speaking'] as const) {
        const schedule = row.dimensions[dim];
        if (schedule && schedule.due.getTime() <= now.getTime()) dueCount += 1;
      }
    }
    return { entries: buildKanaSrsQueue(cards, now, limit), dueCount };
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
      this.cards.set(key, { ...createKanaSrsCard(kanaId, station, now) });
      enrolled.push(kanaId);
    }
    return { enrolled, already };
  }

  async submit(
    userId: string,
    input: KanaSrsSubmitInput,
    now: Date,
    profile: import('./engine').FsrsProfile | null = null,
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
    if (!row || !row.dimensions[input.dimension]) {
      return {
        kanaId: input.kanaId,
        dimension: input.dimension,
        clientReviewId: input.clientReviewId,
        outcome: 'unknown_kana',
      };
    }
    const outcome = applyKanaSrsReview(
      row,
      { kanaId: input.kanaId, dimension: input.dimension, rating: input.rating },
      now,
      profile,
    );
    // gradual entry: after a strong recognition the next dimensions may join
    const introduced = introducePendingDimensions(outcome.card, now);
    const finalCard = introduced.card;
    const finalSchedule = finalCard.dimensions[input.dimension]!;
    Object.assign(row, finalCard, { lastReviewAt: now });
    this.seenReviewIds.add(input.clientReviewId);
    this.revlogs.push({
      userId,
      kanaId: input.kanaId,
      dimension: input.dimension,
      rating: input.rating,
      reviewedAt: now,
      dueAfter: finalSchedule.due,
    });
    // V9 (mission §1): a minute-step outcome re-enters the pinned session's
    // tail — the twin of the Pg store's requeue path.
    const requeued = finalSchedule.due.getTime() - now.getTime() <= 45 * 60 * 1000;
    if (requeued) await this.extendSession(userId, [{ kanaId: input.kanaId, dimension: input.dimension }]);
    return {
      kanaId: input.kanaId,
      dimension: input.dimension,
      clientReviewId: input.clientReviewId,
      outcome: 'applied',
      dueAfter: outcome.dueAfter,
      stateAfter: outcome.stateAfter,
      focusAfter: outcome.focusAfter,
      introduced: introduced.introduced,
      requeued,
    };
  }

  async migrateLegacyKanaCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }> {
    const migrated: string[] = [];
    const skipped: string[] = [];
    // pull the legacy rows from the shared in-memory FSRS store (same singleton
    // family as the Pg twin reading app.fsrs_cards)
    const { getFsrsReviewStore } = await import('@/lib/poc/stores');
    const { InMemoryFsrsReviewStore } = await import('@/modules/fsrs/review-store');
    const legacyStore = getFsrsReviewStore();
    const legacyRows =
      legacyStore instanceof InMemoryFsrsReviewStore
        ? (legacyStore as unknown as { cards: Map<string, { kind: string; card: Card; enrollStationSlug: string }> })
            .cards
        : null;
    if (legacyRows) {
      for (const [key, row] of legacyRows) {
        if (!key.startsWith(`${userId}\u0000`)) continue;
        if (row.kind !== 'kn') continue; // retired rows are 'kn-migrated'
        const itemId = key.slice(userId.length + 1);
        this.legacyKnRows.push({ itemId, card: row.card, enrolledStation: row.enrollStationSlug });
      }
    }
    for (const legacy of this.legacyKnRows) {
      const kanaId = kanaIdFromLegacyItemId(legacy.itemId);
      if (!kanaId) continue;
      const key = this.key(userId, kanaId);
      if (this.cards.has(key)) {
        skipped.push(kanaId);
        continue;
      }
      this.cards.set(key, {
        kanaId,
        enrolledStation: legacy.enrolledStation,
        dimensions: { recognition: legacy.card },
        introducedAt: { recognition: now.toISOString() },
        focusDimension: null,
        focusStreak: 0,
        enrolledAt: now.toISOString(),
        updatedAt: now.toISOString(),
        kanaMigratedAt: now.toISOString(),
      });
      migrated.push(kanaId);
      // retire the legacy row (history stays; the old queue stops serving it)
      if (legacyRows) {
        const row = legacyRows.get(`${userId}\u0000${legacy.itemId}`);
        if (row) row.kind = 'kn-migrated';
      }
    }
    this.legacyKnRows = this.legacyKnRows.filter((l) => migrated.includes(kanaIdFromLegacyItemId(l.itemId) ?? ''));
    return { migrated, skipped };
  }

  async listCards(userId: string): Promise<KanaSrsCard[]> {
    const out: KanaSrsCard[] = [];
    for (const [k, row] of this.cards) {
      if (k.startsWith(`${userId}\u0000`)) out.push(row);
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

  private readonly sessions = new Map<string, KanaSrsSession>();

  async getSession(userId: string): Promise<KanaSrsSession | null> {
    return this.sessions.get(userId) ?? null;
  }

  async ensureSession(
    userId: string,
    buildQueue: () => Promise<KanaSrsQueueEntry[]>,
    _now: Date,
  ): Promise<KanaSrsSession> {
    void _now; // InMemory twin keeps no clock — param kept for interface parity
    const existing = this.sessions.get(userId);
    /* V10: an exhausted/EMPTY pinned session is not a session — the learner
     * opened review before any card was due. Rebuild from the live queue so
     * newly-due cards surface (the stuck-empty-session bug, live 2026-12-07). */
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

  /** V9 (mission §1 — the intraday learning cycle): append the re-queued
   *  slice to the PINNED session's remaining tail. A Learning/Relearning
   *  card whose new due is minutes away re-enters the SAME session once
   *  its clock crosses — never left for tomorrow, never a second session.
   *  Idempotent per (kanaId, dimension) — a slice already ahead of the
   *  pointer is not duplicated. */
  async extendSession(
    userId: string,
    slice: Array<{ kanaId: string; dimension: string }>,
  ): Promise<KanaSrsSession | null> {
    const session = this.sessions.get(userId);
    if (!session || slice.length === 0) return session ?? null;
    // V9 fix: dedupe against the slice AFTER the active card (position+1) —
    // the graded card itself sits AT the pointer and MUST be able to re-enter
    // the tail (the Anki back-of-queue rule). Without this, a requeue of the
    // active card is silently swallowed (found live: requeued=true, queue
    // unchanged).
    const ahead = new Set(session.queue.slice(session.position + 1).map((e) => `${e.kanaId}\u0000${e.dimension}`));
    for (const e of slice) {
      if (ahead.has(`${e.kanaId}\u0000${e.dimension}`)) continue;
      session.queue.push({ kanaId: e.kanaId, dimension: e.dimension as KanaSrsDimension });
      ahead.add(`${e.kanaId}\u0000${e.dimension}`);
    }
    return session;
  }

  async advanceSession(
    userId: string,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- signature parity with the Pg twin
    _now: Date,
  ): Promise<KanaSrsSession> {
    const session = this.sessions.get(userId);
    if (!session) throw new Error('kana-srs: advance on a session that does not exist');
    session.position = Math.min(session.position + 1, session.queue.length);
    session.revealed = false;
    return session;
  }

  async backSession(
    userId: string,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- signature parity with the Pg twin
    _now: Date,
  ): Promise<KanaSrsSession | null> {
    const session = this.sessions.get(userId);
    if (!session) return null;
    session.position = Math.max(session.position - 1, 0);
    session.revealed = false;
    return session;
  }

  async markSessionRevealed(
    userId: string,
    revealed: boolean,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- signature parity with the Pg twin
    _now: Date,
  ): Promise<void> {
    const session = this.sessions.get(userId);
    if (session) session.revealed = revealed;
  }

  async clearSession(userId: string): Promise<void> {
    this.sessions.delete(userId);
  }

  /* ROOT-FIX (owner mission §۴): the unified counter + the live-merge. */

  async countReviewsSince(userId: string, since: Date): Promise<number> {
    return this.revlogs.filter((r) => r.userId === userId && r.reviewedAt.getTime() >= since.getTime()).length;
  }

  async reconcileSession(
    userId: string,
    buildQueue: () => Promise<KanaSrsQueueEntry[]>,
    _now: Date,
    precomputed?: KanaSrsQueueEntry[],
  ): Promise<KanaSrsSession> {
    void _now; // InMemory twin keeps no clock — param kept for interface parity
    const existing = this.sessions.get(userId);
    if (!existing || existing.position >= existing.queue.length) {
      return this.ensureSession(userId, buildQueue, _now);
    }
    const fresh = precomputed ?? (await buildQueue());
    const { reconcileQueue, assertReconcileInvariants } = await import('@/modules/review/session-reconcile');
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
      })),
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
    this.legacyKnRows = [];
    this.revlogs.length = 0;
    this.sessions.clear();
  }
}

/* ------------------------------------------------------------------ Postgres */

function advisoryKey(userId: string): string {
  return `126200:${userId}`;
}

function rowToCard(r: {
  kanaId: string;
  enrolledStation: string | null;
  dimensions: KanaSrsCard['dimensions'];
  introducedAt: Record<string, string>;
  focusDimension: string | null;
  focusStreak: number;
  kanaMigratedAt: Date | null;
  enrolledAt: Date;
  updatedAt: Date;
}): KanaSrsCard {
  const dims: KanaSrsCard['dimensions'] = {};
  for (const dim of ['recognition', 'listening', 'writing', 'speaking'] as const) {
    const c = r.dimensions[dim];
    if (c) dims[dim] = { ...c, due: new Date(c.due), last_review: c.last_review ? new Date(c.last_review) : undefined };
  }
  return {
    kanaId: r.kanaId,
    enrolledStation: r.enrolledStation,
    dimensions: dims,
    introducedAt: { ...r.introducedAt },
    focusDimension: (r.focusDimension as KanaSrsDimension | null) ?? null,
    focusStreak: r.focusStreak,
    enrolledAt: r.enrolledAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
    ...(r.kanaMigratedAt ? { kanaMigratedAt: r.kanaMigratedAt.toISOString() } : {}),
  };
}

export class PgKanaSrsStore implements KanaSrsStore {
  async listDueQueue(userId: string, now: Date, limit: number): Promise<KanaSrsQueueEntry[]> {
    const cards = await this.listCards(userId);
    return buildKanaSrsQueue(cards, now, limit);
  }

  async countDue(userId: string, now: Date): Promise<number> {
    return (await this.listDueQueueWithCount(userId, now, 50)).dueCount;
  }

  /** REVIEW-STABILITY: ONE table read feeds the queue AND the true (uncapped)
   *  due count — the page/route quadruple sweep collapses to this single scan. */
  async listDueQueueWithCount(userId: string, now: Date, limit: number): Promise<KanaSrsQueueWithCount> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanaSrsCards).where(eq(kanaSrsCards.userId, userId));
    const cards = rows.map(rowToCard);
    let dueCount = 0;
    for (const card of cards) {
      for (const dim of ['recognition', 'listening', 'writing', 'speaking'] as const) {
        const c = card.dimensions[dim];
        if (c && c.due.getTime() <= now.getTime()) dueCount += 1;
      }
    }
    return { entries: buildKanaSrsQueue(cards, now, limit), dueCount };
  }

  async enroll(
    userId: string,
    kanaIds: string[],
    station: string | null,
    now: Date,
  ): Promise<{ enrolled: string[]; already: string[] }> {
    if (kanaIds.length === 0) return { enrolled: [], already: [] };
    return runInTx(async (tx) => {
      const fresh = createKanaSrsCard('__fresh__', station, now);
      const freshDims = fresh.dimensions;
      const rows = kanaIds.map((kanaId) => ({
        userId,
        kanaId,
        enrolledStation: station,
        dimensions: freshDims,
        introducedAt: fresh.introducedAt,
        focusDimension: null,
        focusStreak: 0,
        enrolledAt: now,
        updatedAt: now,
      }));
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

  async submit(
    userId: string,
    input: KanaSrsSubmitInput,
    now: Date,
    profile: import('./engine').FsrsProfile | null = null,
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
      if (!row || !row.dimensions[input.dimension]) {
        return {
          kanaId: input.kanaId,
          dimension: input.dimension,
          clientReviewId: input.clientReviewId,
          outcome: 'unknown_kana' as const,
        };
      }
      const card = rowToCard(row);
      const cardBefore = card.dimensions[input.dimension]!;

      const outcome: KanaSrsReviewOutcome = applyKanaSrsReview(
        card,
        { kanaId: input.kanaId, dimension: input.dimension, rating: input.rating },
        now,
        profile,
      );
      const introduced = introducePendingDimensions(outcome.card, now);
      const finalCard = introduced.card;
      const finalSchedule = finalCard.dimensions[input.dimension]!;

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
        recorded: input.recorded === true,
        reviewedAt: now,
      });

      await tx.db
        .update(kanaSrsCards)
        .set({
          dimensions: finalCard.dimensions,
          introducedAt: finalCard.introducedAt,
          focusDimension: finalCard.focusDimension,
          focusStreak: finalCard.focusStreak,
          updatedAt: now,
          lastReviewAt: now,
        })
        .where(and(eq(kanaSrsCards.userId, userId), eq(kanaSrsCards.kanaId, input.kanaId)));

      /* V9 (mission §1 — the intraday learning cycle): the graded slice's
       * new due decides whether it re-enters THIS session. A Learning/
       * Relearning outcome (again / the 1m-10m steps) lands minutes away —
       * the slice is appended to the pinned session's tail, so the learner
       * meets it again AFTER the other remaining cards («Again بدون تکرار
       * آزاردهندهٔ فوری»). A day-scale due (Review state) leaves the queue —
       * graduation is FSRS's own, never "come back tomorrow". */
      const finalDue = finalSchedule.due.getTime();
      const intradayMs = 45 * 60 * 1000; // minute-steps live here; a day-scale due is ≥ hours away
      const requeued = finalDue - now.getTime() <= intradayMs;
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
        focusAfter: outcome.focusAfter,
        introduced: introduced.introduced,
        /** V9: the slice stays in the live session (the UI's counter keeps
         *  counting it — «کارت‌های دقیقه‌ای تا رسیدن به مرحله روزانه در چرخه
         *  باقی می‌مانند»). */
        requeued,
      };
    });
  }

  async migrateLegacyKanaCards(userId: string, now: Date): Promise<{ migrated: string[]; skipped: string[] }> {
    /* REVIEW-STABILITY (R4): the migration was an UNCONDITIONAL tx + advisory
     * lock on EVERY kana queue/page read — in the steady state (no legacy rows
     * left) it opened BEGIN/COMMIT for nothing on every visit. A cheap probe
     * OUTSIDE the tx answers «is there anything to carry?»; only a real carry
     * pays for the transaction. Idempotency and semantics unchanged. */
    const { db } = getDbClient();
    const [probe] = await db
      .select({ itemId: fsrsCards.itemId })
      .from(fsrsCards)
      .where(and(eq(fsrsCards.userId, userId), eq(fsrsCards.kind, 'kn')))
      .limit(1);
    if (!probe) return { migrated: [], skipped: [] };
    return runInTx(async (tx) => {
      // legacy kn-rec rows not yet carried over (retired rows are kind 'kn-migrated')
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
        if (!kanaId) continue;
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
              dimensions: { recognition: leg.card },
              introducedAt: { recognition: now.toISOString() },
              focusDimension: null,
              focusStreak: 0,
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

  async listCards(userId: string): Promise<KanaSrsCard[]> {
    const { db } = getDbClient();
    const rows = await db.select().from(kanaSrsCards).where(eq(kanaSrsCards.userId, userId));
    return rows.map(rowToCard);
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

  /* ————— KANA-REVIEW-V6 §7: the server-side review session (Pg) ————— */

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
    /* V10: a pinned session with no live entries left is rebuilt — the
     * stuck-empty-session bug (pinned while nothing was due → «no reviews»
     * forever even as the badge counts the newly-due cards). */
    if (existing && existing.position < existing.queue.length) return existing;
    const entries = await buildQueue();
    const snapshot = entries.map((e) => ({ kanaId: e.kanaId, dimension: e.dimension }));
    const { db } = getDbClient();
    const [row] = await db
      .insert(kanaSrsSessions)
      .values({ userId, queue: snapshot, position: 0, revealed: false, createdAt: now, updatedAt: now })
      .onConflictDoUpdate({ target: kanaSrsSessions.userId, set: { updatedAt: now } }) // a concurrent builder lost the race — its row stands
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

  /** V8 (owner report #3): the LEFT pull — pulling the card back to the
   *  PREVIOUS question rewinds the pointer. position 0 stays 0 (no rewind
   *  before the first card). Revealed resets — the back card lands on its
   *  question face (its answer was already seen). */
  async backSession(userId: string, now: Date): Promise<KanaSrsSession | null> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId)).limit(1);
      if (!row) return null;
      if (row.position === 0) return this.rowToSession(row); // nothing to rewind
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

  /** V9 (mission §1): append the re-queued intraday slice to the pinned
   *  session's tail (the Pg twin of the mem store's extendSession). The
   *  update is a single jsonb write under the user's advisory lock. */
  async extendSession(
    userId: string,
    slice: Array<{ kanaId: string; dimension: string }>,
  ): Promise<KanaSrsSession | null> {
    if (slice.length === 0) return this.getSession(userId);
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(kanaSrsSessions).where(eq(kanaSrsSessions.userId, userId)).limit(1);
      if (!row) return null;
      // V9 fix: dedupe against the slice AFTER the active card (position+1)
      // — the graded card at the pointer must be able to re-enter the tail.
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
        // no live session ⇒ build fresh inside this tx (ensureSession semantics)
        const entries = precomputed ?? (await buildQueue());
        const snapshot = entries.map((e) => ({ kanaId: e.kanaId, dimension: e.dimension }));
        /* E3 (mission §۶ / #262): same re-pin law as the vocab store — the
         * conflict path writes the fresh queue, never just updatedAt. */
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
      const { reconcileQueue, assertReconcileInvariants } = await import('@/modules/review/session-reconcile');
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
        })),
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
