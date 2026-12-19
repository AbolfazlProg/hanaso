/**
 * IDIOM-SRS — real PostgreSQL integration (IDIOM-REVIEW mission 2026-12-19:
 * «یک اصطلاح، یک Review Item، دو وجه، یک FSRS» — the adaptive idiom review).
 *
 * Runs only in the integration suite (CI's PostgreSQL 18 service). It pins
 * the mission's DB contract:
 *  - one row per (learner, idiom) carries ONE ts-fsrs `card` and the per-face
 *    bookkeeping in `mode_stats` jsonb — NO per-face rows anywhere;
 *  - a graded face advances the idiom's SINGLE card exactly once and records
 *    the served face's revlog row (before/after + mode);
 *  - submit is idempotent on clientReviewId; an unknown idiom is honest;
 *  - the coverage rows materialize WITHOUT touching the schedule;
 *  - the API route and the PostgreSQL store see the SAME card (one engine).
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { eq } from 'drizzle-orm';

import { ensureTestDatabase } from './helpers';
import { getDbClient } from '@/db/client';
import { idiomSrsCards, idiomSrsRevlogs } from '../../db/schema';
import { PgIdiomSrsStore } from '@/modules/idiom-srs/store';
import { IDIOM_SRS_MODES } from '@/modules/idiom-srs/scheduler';
import { resetStoresForTests } from '@/lib/poc/stores';
import { getIdiomSrsStore } from '@/lib/poc/stores';
import { POST as idiomPost } from '@/app/api/review/idiom/route';
import { LEARNER_COOKIE_NAME } from '@/lib/learner/server';
import { signSessionTokenSync } from '@/lib/learner/session-node';

beforeAll(async () => {
  await ensureTestDatabase();
});

const IDIOM_ID = 'idi-neko-no-te';
const IDIOM_2 = 'idi-isseki-nichou';

describe('Pg idiom SRS (real PostgreSQL)', () => {
  it('one idiom = one card; a graded face advances the single schedule once and keeps the face history', async () => {
    const userId = `it-idiom-srs-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgIdiomSrsStore();
    const { db } = getDbClient();
    const now = new Date();
    await store.enroll(userId, [IDIOM_ID, IDIOM_2], 'stn-fm01-opt-idioms', now);

    /* ONE QUEUE LAW: ONE entry per idiom per due occasion — the served face
     * rides the entry (ja-meaning first, the canonical order); the two faces
     * live on the idiom's ONE card, never in the queue. */
    const { entries, dueCount } = await store.listDueQueueWithCount(userId, now, 50);
    expect(entries).toHaveLength(2);
    expect(entries.every((e) => e.mode === 'ja-meaning')).toBe(true);
    expect(dueCount).toBe(2);
    expect(new Set(entries.map((e) => e.idiomId))).toEqual(new Set([IDIOM_ID, IDIOM_2]));

    const out = await store.submit(
      userId,
      { idiomId: IDIOM_ID, mode: 'ja-meaning', rating: 'good', clientReviewId: crypto.randomUUID() },
      now,
    );
    expect(out.outcome).toBe('applied');

    const cards = await store.listCards(userId);
    const served = cards.find((c) => c.idiomId === IDIOM_ID)!;
    expect(served.card.reps).toBe(1); // the ONE schedule advanced exactly once
    expect(served.modeStats['ja-meaning']!.timesSeen).toBe(1);
    expect(served.modeStats['meaning-ja']).toBeUndefined(); // never a per-face row

    /* the persisted row: ONE (user, idiom) row; card jsonb + mode_stats
     * jsonb + the content-validity gate resolved at READ time. */
    const rows = await db.select().from(idiomSrsCards).where(eq(idiomSrsCards.userId, userId));
    expect(rows).toHaveLength(2);
    const row = rows.find((r) => r.idiomId === IDIOM_ID)!;
    expect(row.card).not.toBeNull();
    expect([...served.validModes!].sort()).toEqual(['ja-meaning', 'meaning-ja']);
    expect(IDIOM_SRS_MODES.length).toBe(2);

    /* the revlog: one row, the served face recorded, cardBefore/After real */
    const revlogs = await db.select().from(idiomSrsRevlogs).where(eq(idiomSrsRevlogs.userId, userId));
    expect(revlogs).toHaveLength(1);
    expect(revlogs[0]!.mode).toBe('ja-meaning');
    expect((revlogs[0]!.cardBefore as { reps?: number }).reps).toBe(0);
    expect((revlogs[0]!.cardAfter as { reps?: number }).reps).toBe(1);
  });

  it('submit is idempotent on clientReviewId and an unknown idiom is honest', async () => {
    const userId = `it-idiom-idem-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgIdiomSrsStore();
    const now = new Date();
    await store.enroll(userId, [IDIOM_ID], null, now);
    const clientReviewId = crypto.randomUUID();
    const first = await store.submit(
      userId,
      { idiomId: IDIOM_ID, mode: 'ja-meaning', rating: 'good', clientReviewId },
      now,
    );
    expect(first.outcome).toBe('applied');
    const dup = await store.submit(
      userId,
      { idiomId: IDIOM_ID, mode: 'ja-meaning', rating: 'easy', clientReviewId },
      now,
    );
    expect(dup.outcome).toBe('duplicate');
    const cards = await store.listCards(userId);
    expect(cards[0]!.card.reps).toBe(1);

    const unknown = await store.submit(
      userId,
      { idiomId: 'idi-no-such', mode: 'ja-meaning', rating: 'good', clientReviewId: crypto.randomUUID() },
      now,
    );
    expect(unknown.outcome).toBe('unknown_idiom');
  });

  it('the coverage rows materialize WITHOUT touching the schedule', async () => {
    const userId = `it-idiom-cov-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const store = new PgIdiomSrsStore();
    const now = new Date();
    await store.enroll(userId, [IDIOM_ID], null, now);
    const before = (await store.listCards(userId))[0]!;
    const { materialized } = await store.ensureCoverageIdiomModes(userId, now);
    expect(materialized).toHaveLength(1);
    expect(materialized[0]!.modes.sort()).toEqual(['ja-meaning', 'meaning-ja']);
    const after = (await store.listCards(userId))[0]!;
    expect(after.card.reps).toBe(0);
    expect(after.card.due.getTime()).toBe(before.card.due.getTime());
    // idempotent — a second run materializes nothing
    expect((await store.ensureCoverageIdiomModes(userId, now)).materialized).toHaveLength(0);
  });

  it('the API route and the PostgreSQL store see the SAME card (one engine)', async () => {
    resetStoresForTests();
    // the API route's learner identity must be a UUID (the signed-cookie law)
    const userId = crypto.randomUUID();
    const now = new Date();
    await getIdiomSrsStore().enroll(userId, [IDIOM_ID], 'stn-fm01-opt-idioms', now);
    const cookie = `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(userId)}`;
    const res = await idiomPost(
      new Request('http://localhost/api/review/idiom', {
        method: 'POST',
        headers: { 'content-type': 'application/json', cookie },
        body: JSON.stringify({
          idiomId: IDIOM_ID,
          mode: 'ja-meaning',
          rating: 'good',
          clientReviewId: crypto.randomUUID(),
        }),
      }),
    );
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean; data: { applied: number } };
    expect(json.ok).toBe(true);
    expect(json.data.applied).toBe(1);
    const cards = await getIdiomSrsStore().listCards(userId);
    expect(cards[0]!.card.reps).toBe(1);
    const { db } = getDbClient();
    const revlogs = await db.select().from(idiomSrsRevlogs).where(eq(idiomSrsRevlogs.userId, userId));
    expect(revlogs).toHaveLength(1);
  });
});
