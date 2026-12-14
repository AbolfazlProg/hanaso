/**
 * HANASO — REVIEW ALL SESSION STORE (owner mission §۶, 2026-12-08): the
 * pinned mixed-review session (`app.review_all_sessions`, migration 0012).
 *
 * Same contract as the kana/vocab pinned sessions, plus the reconcile
 * contract from the root fix (§۴): the pinned queue MERGES with the live
 * mixed queue on every resume — current card preserved when valid, stale
 * entries dropped, newly-due entries join in REAL scheduler order, the
 * pointer never advances without an applied grade, and reveal survives a
 * refresh only while the current card survived the merge.
 */
import { eq, sql } from 'drizzle-orm';

import { getDbClient } from '@/db/client';
import { runInTx, usingDbTransactions } from '@/db/transactions';
import { reviewAllSessions } from '../../../db/schema';
import { buildUnifiedReviewQueue, categoryOfRef, type ReviewCategory, type UnifiedReviewEntry } from './unified-queue';
import { reviewAllRefKey, type ReviewAllQueueRef } from './all-queue';
import { assertReconcileInvariants, reconcileQueue } from './session-reconcile';

export interface ReviewAllSession {
  userId: string;
  queue: ReviewAllQueueRef[];
  position: number;
  revealed: boolean;
}

export interface ReviewAllSessionStore {
  getSession(userId: string): Promise<ReviewAllSession | null>;
  /** Build when absent; RECONCILE when present (the §۴ live-merge). */
  ensureSession(userId: string, now: Date): Promise<ReviewAllSession>;
  /** Advance ONE slot (the Review All view). */
  advanceSession(userId: string, now: Date): Promise<ReviewAllSession>;
  /** REVIEW-WRITING §3: advance PAST an absolute queue index — a filtered
   *  view (Vocabulary/Kana) rates an entry that may sit several slots ahead of
   *  the master pointer; the non-matching cards in between stay due and are
   *  served later by Review All. */
  advanceToSession(userId: string, index: number, now: Date): Promise<ReviewAllSession>;
  /** Step back to the previous card; with `filter`, to the previous card OF
   *  THAT CATEGORY (a filtered view must never land on another category). */
  backSession(userId: string, now: Date, filter?: ReviewCategory | 'all'): Promise<ReviewAllSession | null>;
  /** SKIP (owner mission §5, 2026-12-14): the entry at `index` moves to the
   *  END of the SAME session's queue and the pointer lands on the NEXT slot —
   *  the card is never graded and never leaves the session, so it MUST be
   *  served again before the session can end (exit and re-entry keep it). */
  skipSession(userId: string, index: number, now: Date): Promise<ReviewAllSession>;
  markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void>;
  clearSession(userId: string): Promise<void>;
}

function rowToSession(r: {
  userId: string;
  queue: ReviewAllQueueRef[];
  position: number;
  revealed: boolean;
}): ReviewAllSession {
  return { userId: r.userId, queue: r.queue, position: r.position, revealed: r.revealed };
}

/**
 * SKIP (owner mission §5, 2026-12-14) — the pure queue law shared by both
 * stores: the entry at `index` moves to the END of the SAME session's queue;
 * the pointer lands on the slot the NEXT card now occupies, so the skipped
 * card is served again before the session can end (a repeated skip re-queues
 * it again — it is never graded and never dropped). A finished session
 * (position at the end) is left untouched.
 */
export function skipQueueEntry(
  queue: ReviewAllQueueRef[],
  position: number,
  index: number,
): { queue: ReviewAllQueueRef[]; position: number } {
  if (queue.length === 0 || position >= queue.length) return { queue, position };
  const idx = Math.min(Math.max(index, position), queue.length - 1);
  const next = [...queue];
  const [moved] = next.splice(idx, 1);
  if (!moved) return { queue: next, position };
  next.push(moved);
  // after the splice the following card sits AT idx; skipping the LAST card
  // leaves the same card active (it must be served again before the end).
  return { queue: next, position: Math.min(idx, next.length - 1) };
}

/* --------------------------------------------------- in-memory (DEV/TEST) */

export class InMemoryReviewAllSessionStore implements ReviewAllSessionStore {
  private readonly sessions = new Map<string, ReviewAllSession>();

  async getSession(userId: string): Promise<ReviewAllSession | null> {
    return this.sessions.get(userId) ?? null;
  }

  async ensureSession(userId: string, now: Date): Promise<ReviewAllSession> {
    const existing = this.sessions.get(userId);
    const fresh = await buildUnifiedReviewQueue(userId, now, 200);
    if (!existing || existing.position >= existing.queue.length) {
      const session: ReviewAllSession = { userId, queue: fresh.map(toRef), position: 0, revealed: false };
      this.sessions.set(userId, session);
      return session;
    }
    const result = reconcileQueue(
      { queue: existing.queue.map(reviewAllRefKey), position: existing.position, revealed: existing.revealed },
      fresh.map((e, i) => ({
        key: reviewAllRefKey(e),
        dueAt: e.dueAt,
        isFocus: e.isFocus,
        state: e.state,
        // the merged queue's own order IS the scheduler's order (vocab
        // sequence + time-woven others) — reconcile in THAT order.
        order: [i],
      })),
      (en) => en.order ?? [0],
    );
    assertReconcileInvariants(result);
    const byKey = new Map<string, ReviewAllQueueRef>(existing.queue.map((e) => [reviewAllRefKey(e), e] as const));
    for (const e of fresh) byKey.set(reviewAllRefKey(e), toRef(e));
    existing.queue = result.queue.map((k) => byKey.get(k)!);
    existing.position = result.position;
    if (!result.currentPreserved) existing.revealed = false;
    return existing;
  }

  async advanceSession(userId: string, _now?: Date): Promise<ReviewAllSession> {
    void _now;
    const session = this.sessions.get(userId);
    if (!session) throw new Error('review-all: advance on a session that does not exist');
    session.position = Math.min(session.position + 1, session.queue.length);
    session.revealed = false;
    return session;
  }

  async advanceToSession(userId: string, index: number, _now?: Date): Promise<ReviewAllSession> {
    void _now;
    const session = this.sessions.get(userId);
    if (!session) throw new Error('review-all: advanceTo on a session that does not exist');
    session.position = Math.min(Math.max(index + 1, 0), session.queue.length);
    session.revealed = false;
    return session;
  }

  async backSession(
    userId: string,
    _now?: Date,
    filter: ReviewCategory | 'all' = 'all',
  ): Promise<ReviewAllSession | null> {
    const session = this.sessions.get(userId);
    if (!session) return null;
    let next = session.position - 1;
    while (next >= 0 && filter !== 'all' && categoryOfRef(session.queue[next]!) !== filter) next -= 1;
    session.position = Math.max(next, 0);
    session.revealed = false;
    return session;
  }

  async skipSession(userId: string, index: number, _now?: Date): Promise<ReviewAllSession> {
    void _now;
    const session = this.sessions.get(userId);
    if (!session) throw new Error('review-all: skip on a session that does not exist');
    const skipped = skipQueueEntry(session.queue, session.position, index);
    session.queue = skipped.queue;
    session.position = skipped.position;
    session.revealed = false;
    return session;
  }

  async markSessionRevealed(userId: string, revealed: boolean): Promise<void> {
    const session = this.sessions.get(userId);
    if (session) session.revealed = revealed;
  }

  async clearSession(userId: string): Promise<void> {
    this.sessions.delete(userId);
  }

  reset(): void {
    this.sessions.clear();
  }
}

function toRef(e: UnifiedReviewEntry): ReviewAllQueueRef {
  return { kind: e.kind, id: e.id, slot: e.slot };
}

/* ------------------------------------------------------------ Postgres */

function advisoryKey(userId: string): string {
  return `126400:${userId}`;
}

export class PgReviewAllSessionStore implements ReviewAllSessionStore {
  async getSession(userId: string): Promise<ReviewAllSession | null> {
    const { db } = getDbClient();
    const [row] = await db.select().from(reviewAllSessions).where(eq(reviewAllSessions.userId, userId)).limit(1);
    return row ? rowToSession(row) : null;
  }

  async ensureSession(userId: string, now: Date): Promise<ReviewAllSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(reviewAllSessions).where(eq(reviewAllSessions.userId, userId)).limit(1);
      const fresh = await buildUnifiedReviewQueue(userId, now, 200);
      if (!row || row.position >= row.queue.length) {
        const [inserted] = await tx.db
          .insert(reviewAllSessions)
          .values({ userId, queue: fresh.map(toRef), position: 0, revealed: false, createdAt: now, updatedAt: now })
          .onConflictDoUpdate({
            target: reviewAllSessions.userId,
            set: { queue: fresh.map(toRef), position: 0, revealed: false, updatedAt: now },
          })
          .returning();
        return rowToSession(inserted!);
      }
      const result = reconcileQueue(
        { queue: row.queue.map(reviewAllRefKey), position: row.position, revealed: row.revealed },
        fresh.map((e, i) => ({
          key: reviewAllRefKey(e),
          dueAt: e.dueAt,
          isFocus: e.isFocus,
          state: e.state,
          // the merged queue's own order IS the scheduler's order (vocab
          // sequence + time-woven others) — reconcile in THAT order.
          order: [i],
        })),
        (en) => en.order ?? [0],
      );
      assertReconcileInvariants(result);
      const byKey = new Map<string, ReviewAllQueueRef>(row.queue.map((e) => [reviewAllRefKey(e), e] as const));
      for (const e of fresh) byKey.set(reviewAllRefKey(e), toRef(e));
      const merged = result.queue.map((k) => byKey.get(k)!);
      const [updated] = await tx.db
        .update(reviewAllSessions)
        .set({
          queue: merged,
          position: result.position,
          revealed: result.currentPreserved ? row.revealed : false,
          updatedAt: now,
        })
        .where(eq(reviewAllSessions.userId, userId))
        .returning();
      return rowToSession(updated!);
    });
  }

  async advanceSession(userId: string, now: Date): Promise<ReviewAllSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(reviewAllSessions).where(eq(reviewAllSessions.userId, userId)).limit(1);
      if (!row) throw new Error('review-all: advance on a session that does not exist');
      const nextPosition = Math.min(row.position + 1, row.queue.length);
      const [updated] = await tx.db
        .update(reviewAllSessions)
        .set({ position: nextPosition, revealed: false, updatedAt: now })
        .where(eq(reviewAllSessions.userId, userId))
        .returning();
      return rowToSession(updated!);
    });
  }

  async advanceToSession(userId: string, index: number, now: Date): Promise<ReviewAllSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(reviewAllSessions).where(eq(reviewAllSessions.userId, userId)).limit(1);
      if (!row) throw new Error('review-all: advanceTo on a session that does not exist');
      const nextPosition = Math.min(Math.max(index + 1, 0), row.queue.length);
      const [updated] = await tx.db
        .update(reviewAllSessions)
        .set({ position: nextPosition, revealed: false, updatedAt: now })
        .where(eq(reviewAllSessions.userId, userId))
        .returning();
      return rowToSession(updated!);
    });
  }

  async backSession(
    userId: string,
    now: Date,
    filter: ReviewCategory | 'all' = 'all',
  ): Promise<ReviewAllSession | null> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(reviewAllSessions).where(eq(reviewAllSessions.userId, userId)).limit(1);
      if (!row) return null;
      let next = row.position - 1;
      while (next >= 0 && filter !== 'all' && categoryOfRef(row.queue[next]!) !== filter) next -= 1;
      if (next < 0) return rowToSession(row);
      const [updated] = await tx.db
        .update(reviewAllSessions)
        .set({ position: next, revealed: false, updatedAt: now })
        .where(eq(reviewAllSessions.userId, userId))
        .returning();
      return rowToSession(updated!);
    });
  }

  async skipSession(userId: string, index: number, now: Date): Promise<ReviewAllSession> {
    return runInTx(async (tx) => {
      await tx.db.execute(sql`select pg_advisory_xact_lock(hashtext(${advisoryKey(userId)}))`);
      const [row] = await tx.db.select().from(reviewAllSessions).where(eq(reviewAllSessions.userId, userId)).limit(1);
      if (!row) throw new Error('review-all: skip on a session that does not exist');
      const skipped = skipQueueEntry(row.queue, row.position, index);
      const [updated] = await tx.db
        .update(reviewAllSessions)
        .set({ queue: skipped.queue, position: skipped.position, revealed: false, updatedAt: now })
        .where(eq(reviewAllSessions.userId, userId))
        .returning();
      return rowToSession(updated!);
    });
  }

  async markSessionRevealed(userId: string, revealed: boolean, now: Date): Promise<void> {
    const { db } = getDbClient();
    await db.update(reviewAllSessions).set({ revealed, updatedAt: now }).where(eq(reviewAllSessions.userId, userId));
  }

  async clearSession(userId: string): Promise<void> {
    const { db } = getDbClient();
    await db.delete(reviewAllSessions).where(eq(reviewAllSessions.userId, userId));
  }
}

/** The active store (DATABASE_URL switch — mirrors lib/poc/stores.ts). */
export function createReviewAllSessionStore(): ReviewAllSessionStore {
  return usingDbTransactions() ? new PgReviewAllSessionStore() : new InMemoryReviewAllSessionStore();
}
