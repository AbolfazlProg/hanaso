/**
 * GRAMMAR-SRS — real PostgreSQL integration (GRAMMAR-REVIEW mission 2026-12-16:
 * «یک گرامر، یک کارت اصلی، یک FSRS، سه وجه» — the adaptive grammar review).
 *
 * Runs only in the integration suite (CI's PostgreSQL 18 service). It pins
 * the mission's ⑫ — the API/PostgreSQL storage works end-to-end:
 *  - one row per (learner, grammar) carries ONE word-level `card` and the
 *    per-face bookkeeping in `mode_stats` jsonb — NO per-face rows anywhere;
 *  - a graded face advances the grammar's SINGLE card exactly once and
 *    records the served face's revlog row (before/after + mode);
 *  - submit is idempotent on clientReviewId; an unknown grammar is honest;
 *  - the coverage rows materialize WITHOUT touching the schedule;
 *  - the legacy `gr` carry retires the legacy row and preserves the schedule
 *    on the real fsrs_cards table.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { fsrsCards, grammarSrsCards, grammarSrsRevlogs } from '../../db/schema';
import { PgGrammarSrsStore } from '@/modules/grammar-srs/store';
import { GRAMMAR_SRS_MODES } from '@/modules/grammar-srs/scheduler';

beforeAll(async () => {
  await ensureTestDatabase();
});

const GRAMMAR_ID = 'gr-desu-identity';
const LEGACY_GRAMMAR_ITEM = 'gr-fm01-desu-identity';

describe('Pg grammar SRS (real PostgreSQL)', () => {
  it('one grammar = one card; a graded face advances the single schedule once and keeps the face history', async () => {
    const userId = `it-grammar-srs-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgGrammarSrsStore();
    const { db } = getDbClient();
    const now = new Date();
    await store.enroll(userId, [GRAMMAR_ID, 'gr-mo'], 'stn-fm01-03-grammar-desu', now);

    /* ONE QUEUE LAW: ONE entry per grammar per due occasion — the served
     * face rides the entry (recall first, the canonical order); the three
     * faces live on the grammar's ONE card, never in the queue. */
    const { entries, dueCount } = await store.listDueQueueWithCount(userId, now, 50);
    expect(entries).toHaveLength(2);
    expect(entries.every((e) => e.mode === 'recall')).toBe(true);
    expect(dueCount).toBe(2); // TWO primary review items
    expect(new Set(entries.map((e) => e.grammarId))).toEqual(new Set([GRAMMAR_ID, 'gr-mo']));

    const out = await store.submit(
      userId,
      { grammarId: GRAMMAR_ID, mode: 'recall', rating: 'good', clientReviewId: crypto.randomUUID() },
      now,
    );
    expect(out.outcome).toBe('applied');

    const cards = await store.listCards(userId);
    const served = cards.find((c) => c.grammarId === GRAMMAR_ID)!;
    expect(served.card.reps).toBe(1); // the ONE schedule advanced exactly once
    expect(served.modeStats.recall!.timesSeen).toBe(1); // the face history
    expect(served.modeStats.translation).toBeUndefined(); // never a per-face row

    /* the persisted row: ONE (user, grammar) row; card jsonb + mode_stats
     * jsonb + the content-validity gate resolved at READ time (the faces the
     * authored dossier carries). */
    const rows = await db.select().from(grammarSrsCards).where(eq(grammarSrsCards.userId, userId));
    expect(rows).toHaveLength(2);
    const row = rows.find((r) => r.grammarId === GRAMMAR_ID)!;
    expect(row.card).not.toBeNull();
    expect([...served.validModes!].sort()).toEqual(['fill-blank', 'recall', 'translation']);
    expect(GRAMMAR_SRS_MODES.length).toBe(3);

    /* the revlog: one row, the served face recorded, cardBefore/After real */
    const revlogs = await db
      .select()
      .from(grammarSrsRevlogs)
      .where(eq(grammarSrsRevlogs.userId, userId));
    expect(revlogs).toHaveLength(1);
    expect(revlogs[0]!.mode).toBe('recall');
    expect((revlogs[0]!.cardBefore as { reps?: number }).reps).toBe(0);
    expect((revlogs[0]!.cardAfter as { reps?: number }).reps).toBe(1);
  });

  it('submit is idempotent on clientReviewId and an unknown grammar is honest', async () => {
    const userId = `it-grammar-idem-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgGrammarSrsStore();
    const { db } = getDbClient();
    const now = new Date();
    await store.enroll(userId, [GRAMMAR_ID], null, now);
    const clientReviewId = crypto.randomUUID();
    const first = await store.submit(
      userId,
      { grammarId: GRAMMAR_ID, mode: 'recall', rating: 'good', clientReviewId },
      now,
    );
    expect(first.outcome).toBe('applied');
    // the replayed submit returns the ORIGINAL outcome as a duplicate — the
    // schedule advanced exactly once
    const dup = await store.submit(
      userId,
      { grammarId: GRAMMAR_ID, mode: 'recall', rating: 'easy', clientReviewId },
      now,
    );
    expect(dup.outcome).toBe('duplicate');
    const cards = await store.listCards(userId);
    expect(cards[0]!.card.reps).toBe(1);
    const revlogs = await db
      .select()
      .from(grammarSrsRevlogs)
      .where(eq(grammarSrsRevlogs.userId, userId));
    expect(revlogs).toHaveLength(1);

    const unknown = await store.submit(
      userId,
      { grammarId: 'gr-no-such', mode: 'recall', rating: 'good', clientReviewId: crypto.randomUUID() },
      now,
    );
    expect(unknown.outcome).toBe('unknown_grammar');
  });

  it('the coverage rows materialize WITHOUT touching the schedule', async () => {
    const userId = `it-grammar-cov-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgGrammarSrsStore();
    const { db } = getDbClient();
    const now = new Date();
    await store.enroll(userId, [GRAMMAR_ID], null, now);
    const before = (await store.listCards(userId))[0]!;
    const dueBefore = before.card.due.getTime();
    const { materialized } = await store.ensureCoverageGrammarModes(userId, now);
    expect(materialized).toHaveLength(1);
    expect(materialized[0]!.modes.sort()).toEqual(['fill-blank', 'recall', 'translation']);
    const after = (await store.listCards(userId))[0]!;
    expect(after.card.due.getTime()).toBe(dueBefore); // the FSRS card never moved
    expect(after.card.reps).toBe(0);
    const [row] = await db.select().from(grammarSrsCards).where(eq(grammarSrsCards.userId, userId));
    expect(Object.keys(row!.modeStats).sort()).toEqual(['fill-blank', 'recall', 'translation']);
  });

  it('the legacy gr carry retires the real fsrs_cards row and preserves the schedule', async () => {
    const userId = `it-grammar-mig-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const { db } = getDbClient();
    const now = new Date();
    // a real legacy row with real progress (1 rep, reviewed an hour ago)
    const legacyCard = {
      state: 2 as const,
      stability: 3.2,
      difficulty: 5.1,
      due: new Date(now.getTime() + 86_400_000),
      last_review: new Date(now.getTime() - 3_600_000),
      reps: 4,
      lapses: 1,
      elapsed_days: 1,
      scheduled_days: 3,
      learning_steps: 0,
    };
    await db.insert(fsrsCards).values({
      userId,
      itemId: LEGACY_GRAMMAR_ITEM,
      kind: 'gr',
      wave: 1,
      enrolledStation: 'stn-fm01-03-grammar-desu',
      card: legacyCard,
      due: legacyCard.due,
      enrolledAt: now,
      updatedAt: now,
    });
    const store = new PgGrammarSrsStore();
    const { migrated, skipped } = await store.migrateLegacyGrammarCards(userId, now);
    expect(migrated).toEqual([GRAMMAR_ID]);
    expect(skipped).toEqual([]);

    // the ONE engine card carries the legacy schedule (progress preserved)
    const cards = await store.listCards(userId);
    expect(cards).toHaveLength(1);
    expect(cards[0]!.grammarId).toBe(GRAMMAR_ID);
    expect(cards[0]!.card.reps).toBe(4);
    expect(cards[0]!.card.state).toBe(2);
    expect(cards[0]!.modeStats.recall!.timesSeen).toBe(4); // seeded from real reps

    // the legacy row retired — never serves again
    const [legacyRow] = await db
      .select()
      .from(fsrsCards)
      .where(eq(fsrsCards.userId, userId));
    expect(legacyRow!.kind).toBe('gr-migrated');

    // idempotent: a second run changes nothing
    const again = await store.migrateLegacyGrammarCards(userId, now);
    expect(again.migrated).toEqual([]);
    expect((await store.listCards(userId)).length).toBe(1);
  });
});
