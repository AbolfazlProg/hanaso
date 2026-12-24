/**
 * CP6 (2026-12-24) — the Home loader's MEASURED query fan-out on real PG18.
 *
 * The owner's performance law: no guessed numbers — the Home data path is
 * measured (query count, wall time, max query concurrency) against the same
 * PostgreSQL 18 the integration suite pins, with a realistic learner
 * (completed stations, enrolled due cards, prefs, activity).
 *
 * The measured composition is loadHomeData — THE production path
 * src/app/page.tsx runs (backfill → home ∥ stats ∥ accountDoor → forecast
 * chained off home's timezone; resolveHome fans internally). The pre-CP6
 * serial composition's numbers (60 queries / 75.8 ms warm, the writing-prefs
 * row read 10×) are recorded in the checkpoint evidence; this spec pins the
 * AFTER state and guards the regression ceiling.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import pg from 'pg';

import { ensureTestDatabase } from './helpers';
import { getDbClient, schema } from '@/db/client';
import { lessons } from '../../db/schema';
import { getVocabSrsStore, getKanaSrsStore, getFsrsReviewStore, getLearnerPrefsStore } from '@/lib/poc/stores';
import { loadHomeData } from '@/modules/home/server';

beforeAll(async () => {
  await ensureTestDatabase();
});

/* ——— the instrument: every pg query routed through the Pool prototype ——— */
interface Q {
  sql: string;
  ms: number;
}

function instrument() {
  const queries: Q[] = [];
  let active = 0;
  let maxActive = 0;
  const wrap = (orig: (...a: unknown[]) => Promise<unknown>) => {
    return async function patched(this: unknown, ...args: unknown[]) {
      const cfg = args[0] as { text?: string } | string;
      const sql = typeof cfg === 'string' ? cfg : (cfg?.text ?? '');
      active += 1;
      maxActive = Math.max(maxActive, active);
      const t0 = performance.now();
      try {
        return await orig.apply(this, args);
      } finally {
        active -= 1;
        queries.push({ sql, ms: performance.now() - t0 });
      }
    };
  };
  const pool = new pg.Pool({ connectionString: 'postgresql://127.0.0.1:5/nope' });
  const proto = Object.getPrototypeOf(pool);
  const savedQuery = proto.query;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  proto.query = wrap(savedQuery as any) as any;
  return {
    queries,
    maxConcurrent: () => maxActive,
    restore: () => {
      proto.query = savedQuery;
    },
  };
}

/** A realistic learner: completed stations in ch01, 10 due vocab cards, 10
 * due kana cards, 3 due legacy cards, prefs (timezone + daily goal). */
async function seedLearner(): Promise<string> {
  const userId = `it-cp6-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const now = new Date();
  const { db } = getDbClient();

  const wanted = [
    'stn-fm01-01-anchor',
    'stn-fm01-02-vocab',
    'stn-fm01-03-grammar-desu',
    'stn-fm01-06-expression',
    'stn-fm01-11-vocab2',
    'stn-fm01-12-grammar-mo',
  ];
  const all = await db.select().from(lessons);
  const bySlug = new Map(all.map((l) => [l.slug, l]));
  const targets = wanted.filter((s) => bySlug.has(s));
  expect(targets.length).toBeGreaterThanOrEqual(3);

  for (const slug of targets) {
    await db
      .insert(schema.stationProgress)
      .values({
        userId,
        stationId: bySlug.get(slug)!.id,
        status: 'completed',
        attemptCount: 1,
        completedAt: now,
        lastActivityAt: now,
      })
      .onConflictDoNothing();
  }

  /* enrolled due cards in the three engines */
  const vocabWords = [
    'voc-watashi', 'voc-san', 'voc-nihonjin', 'voc-chuugokujin', 'voc-daigaku',
    'voc-sensei', 'voc-gakusei', 'voc-kaishain', 'voc-ryuugakusei', 'voc-hito',
  ];
  await getVocabSrsStore().enroll(userId, vocabWords, 'stn-fm01-02-vocab', now);
  await getKanaSrsStore().enroll(
    userId,
    ['ka-a', 'ka-i', 'ka-u', 'ka-e', 'ka-o', 'ka-ka', 'ka-ki', 'ka-ku', 'ka-ke', 'ka-ko'],
    'stn-fm01-01-anchor',
    now,
  );
  const fsrsEntries = ['chrk-hai', 'gr-desu-identity', 'kj-rec-kj-4eba'].map((itemId) => {
    const kind = itemId.startsWith('chrk') ? 'chrk' : itemId.startsWith('gr') ? 'gr' : 'kj-rec';
    return { itemId, kind, wave: 1 as const, enrollStationSlug: 'stn-fm01-01-anchor' };
  });
  await getFsrsReviewStore().enroll(userId, fsrsEntries, now);

  /* prefs (timezone + goal) — the save() path is the same the settings use */
  await getLearnerPrefsStore().save(userId, { timezone: 'Asia/Tehran', dailyGoal: 20 }, now);

  return userId;
}

describe('CP6 — Home loader measured fan-out (real PostgreSQL)', () => {
  it('loadHomeData: the parallel composition runs with a bounded query count', async () => {
    const userId = await seedLearner();
    // one full warm run (module caches, connection pool, backfill writes)
    await loadHomeData(userId);

    const inst = instrument();
    const t0 = performance.now();
    const data = await loadHomeData(userId);
    const totalMs = performance.now() - t0;
    const queries = [...inst.queries];
    const maxConcurrent = inst.maxConcurrent();
    inst.restore();

    const perShape: Record<string, number> = {};
    for (const q of queries) {
      const head = q.sql.slice(0, 60).replace(/\s+/g, ' ');
      perShape[head] = (perShape[head] ?? 0) + 1;
    }

    console.log(
      'CP6_EVIDENCE_JSON ' +
        JSON.stringify({
          composition: 'loadHomeData(parallel)',
          totalMs: Math.round(totalMs * 10) / 10,
          queryCount: queries.length,
          maxConcurrent,
          slowest: [...queries]
            .sort((a, b) => b.ms - a.ms)
            .slice(0, 5)
            .map((q) => ({ ms: Math.round(q.ms * 10) / 10, sql: q.sql.slice(0, 80) })),
          perQueryShape: perShape,
        }),
    );

    /* the production composition must actually produce the full render */
    expect(data.home.view).toBeDefined();
    expect(data.home.activity).not.toBeNull();
    expect(data.stats.totalDue).not.toBeNull();
    expect(data.forecast).not.toBeNull();
    expect(data.accountDoor.href).toBeTruthy();

    /* CP6 regression ceilings (measured: 51 queries warm on the seeded
     * learner; the pre-fix serial composition measured 60 — see the CP6
     * checkpoint entry). The ceiling leaves room for curriculum growth. */
    expect(queries.length).toBeLessThanOrEqual(55);
    /* the parallel fan actually overlaps (the serial composition measured
     * max-concurrent only inside stats' internal fan; the composition-level
     * overlap is the CP6 win) */
    expect(maxConcurrent).toBeGreaterThanOrEqual(3);
  });

  it('the vocab writing-prefs row is read ONCE per composition (was 10×)', async () => {
    const userId = await seedLearner();
    await loadHomeData(userId); // warm (also seeds the 2s pref memo)

    const inst = instrument();
    await loadHomeData(userId);
    const queries = [...inst.queries];
    inst.restore();

    const prefReads = queries.filter((q) => q.sql.includes('from "app"."vocab_writing_prefs"')).length;
    /* the memo collapses the per-engine pref reads to ONE row read inside
     * the TTL window (a fresh learner's first read may be 1; the ceiling is
     * the regression guard: 10 was the pre-CP6 count) */
    expect(prefReads).toBeLessThanOrEqual(2);
  });
});
