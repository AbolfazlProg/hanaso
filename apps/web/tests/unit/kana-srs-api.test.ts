/**
 * KANA-SRS API contract tests (word-level redesign 2026-12-11) — the mission
 * criteria driven through the REAL product path (route handlers + the real
 * station completion flow):
 *
 *   ۱. auto-enrollment — completing a kana station enrolls ONLY its own kana
 *   ۲. the four buttons — every rating applies, reschedules, is idempotent
 *   ۳. ONE card per kana — a dimension grade advances the kana's single FSRS
 *      card and records that mode's history (never a second schedule)
 *   ۴. targeted return — Again on a mode makes that mode's learning step the
 *      next queue turn for the kana (Relearning exception)
 *   ۵. coverage entry — all four valid modes are available from the start
 *   ۶. back-of-card info — the resolver carries glyph+romaji+audio+hostword+…
 *   ۷. optional record/replay — the speaking submission carries `recorded`
 *   ۸. persistence across sessions + the legacy kn-rec carry (progress kept)
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { POST as kanaReviewPost } from '@/app/api/review/kana/route';
import { POST as stationPost } from '@/app/api/curriculum/station/route';
import { getKanaSrsStore, getFsrsReviewStore, resetStoresForTests } from '@/lib/poc/stores';
import { getChapter } from '@/modules/curriculum/content';
import { LEARNER_COOKIE_NAME } from '@/lib/learner/server';
import { signSessionTokenSync } from '@/lib/learner/session-node';
import { InMemoryKanaSrsStore } from '@/modules/kana-srs/store';
import { resolveKanaSrsCard } from '@/modules/kana-srs/resolve';
import type { Station } from '@/modules/curriculum/types';

const chapter = getChapter('kana-foundation-01')!;
const UUID_A = 'aaaa1111-2222-4333-8444-555555555555';
const UUID_B = 'bbbb1111-2222-4333-8444-555555555555';
const cookieFor = (id: string) => `${LEARNER_COOKIE_NAME}=${signSessionTokenSync(id)}`;
const BASE = 'http://localhost/api';

function stationReq(id: string, body: unknown): Request {
  return new Request(BASE + '/curriculum/station', {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: cookieFor(id) },
    body: JSON.stringify(body),
  });
}
function kanaReviewReq(id: string, body: unknown): Request {
  return new Request(BASE + '/review/kana', {
    method: 'POST',
    headers: { 'content-type': 'application/json', cookie: cookieFor(id) },
    body: JSON.stringify(body),
  });
}
const asJson = async (res: Response): Promise<Record<string, unknown>> => (await res.json()) as Record<string, unknown>;

const h1 = chapter.stations.find((s) => s.slug === 'stn-kana-02-hira-vowels')!;
const h2 = chapter.stations.find((s) => s.slug === 'stn-kana-03-hira-ka')!;

/** Complete the prerequisite + the station itself (one server-graded answer). */
async function completeStation(id: string, station: Station, prereq = 'stn-kana-01-orientation'): Promise<void> {
  await stationPost(
    stationReq(id, { action: 'complete', chapterSlug: chapter.slug, stationSlug: prereq, score: null }),
  );
  const exBlock = station.blocks.find((b) => b.kind === 'exercise') as { exerciseIds: string[] } | undefined;
  if (exBlock) {
    const ex = chapter.exercises[exBlock.exerciseIds[0]!]!;
    const res = await stationPost(
      stationReq(id, {
        action: 'grade',
        chapterSlug: chapter.slug,
        stationSlug: station.slug,
        exerciseId: ex.id,
        attemptNo: 1,
        answer: { kind: 'option', optionId: ex.correctOptionId },
      }),
    );
    const json = (await asJson(res)) as { ok?: boolean };
    expect(json.ok).toBe(true);
  }
  const done = await stationPost(
    stationReq(id, {
      action: 'complete',
      chapterSlug: chapter.slug,
      stationSlug: station.slug,
      score: null,
      taskCompleted: true,
    }),
  );
  const doneJson = (await asJson(done)) as { ok?: boolean };
  expect(doneJson.ok).toBe(true);
}

interface QueueEntry {
  kanaId: string;
  dimension: 'recognition' | 'listening' | 'writing' | 'speaking';
  dueAt: string;
  isFocus: boolean;
}

async function queueOf(id: string): Promise<QueueEntry[]> {
  // ONE QUEUE SOURCE (2026-12-14): the per-category queue route is gone —
  // the store's queue (the same listDueQueue the unified Review All reads).
  return getKanaSrsStore().listDueQueue(id, new Date(), 50);
}

async function submitOne(
  id: string,
  kanaId: string,
  dimension: QueueEntry['dimension'],
  rating: 'again' | 'hard' | 'good' | 'easy',
  clientReviewId: string,
  recorded = false,
): Promise<Record<string, unknown>> {
  const json = (await asJson(
    await kanaReviewPost(kanaReviewReq(id, { reviews: [{ kanaId, dimension, rating, clientReviewId, recorded }] })),
  )) as Record<string, unknown>;
  return (json.data as Record<string, unknown>) ?? {};
}

beforeEach(() => {
  resetStoresForTests();
});
afterEach(() => {
  resetStoresForTests();
});

describe('KANA-SRS — the mission criteria through the real API', () => {
  it('① auto-enrollment — completing the vowels station enrolls ONLY its five kana (untaught never enter)', async () => {
    await completeStation(UUID_A, h1);
    const queue = await queueOf(UUID_A);
    const ids = new Set(queue.map((e) => e.kanaId));
    expect(ids).toEqual(new Set(['hira-a', 'hira-i', 'hira-u', 'hira-e', 'hira-o']));
    /* ONE QUEUE LAW (2026-12-14): ONE entry per kana per due occasion —
     * five kana = five queue entries, each carrying the Mode Selector's
     * single method (the canonical first: recognition). The four modes live
     * on the kana's ONE card, not in the queue. */
    expect(queue.length).toBe(5);
    for (const kanaId of ids) {
      const served = queue.filter((e) => e.kanaId === kanaId);
      expect(served).toHaveLength(1);
      expect(served[0]!.dimension).toBe('recognition');
    }
    // untaught characters never appear
    expect(ids.has('hira-ka')).toBe(false);
  });

  it('② the four buttons — each applies, reschedules differently, and is idempotent', async () => {
    await completeStation(UUID_A, h1);
    const dues: number[] = [];
    for (const [i, rating] of ['again', 'hard', 'good', 'easy'].entries()) {
      const r = await submitOne(
        UUID_A,
        'hira-a',
        'recognition',
        rating as 'again',
        `c100000${i}-0000-4000-8000-000000000000`,
      );
      expect(r.applied).toBe(1);
      const results = r.results as { dueAfter?: string }[];
      const due = results[0]!.dueAfter;
      expect(due).toBeTruthy();
      dues.push(new Date(due!).getTime());
    }
    expect(dues[3]!).toBeGreaterThan(dues[2]!);
    expect(dues[2]!).toBeGreaterThan(dues[1]!);
    expect(dues[1]!).toBeGreaterThan(dues[0]!);
    // idempotency: first application then the SAME clientReviewId replays
    const first = await submitOne(UUID_A, 'hira-e', 'recognition', 'good', 'c2000000-0000-4000-8000-000000000000');
    expect(first.applied).toBe(1);
    const replay = await submitOne(UUID_A, 'hira-e', 'recognition', 'easy', 'c2000000-0000-4000-8000-000000000000');
    expect(replay.duplicate).toBe(1);
    expect(replay.applied).toBe(0);
  });

  it('③ ONE card per kana — a grade advances the kana card and records that mode', async () => {
    await completeStation(UUID_A, h1);
    const store = getKanaSrsStore() as InMemoryKanaSrsStore;
    const before = (await store.listCards(UUID_A)).find((c) => c.kanaId === 'hira-a')!;
    const dueBefore = before.card.due.getTime();
    await submitOne(UUID_A, 'hira-a', 'recognition', 'good', 'c3000000-0000-4000-8000-000000000000');
    const after = (await store.listCards(UUID_A)).find((c) => c.kanaId === 'hira-a')!;
    expect(after.card.reps).toBe(1);
    expect(after.card.due.getTime()).toBeGreaterThan(dueBefore);
    expect(after.dimensionStats.recognition!.lastRating).toBe('good');
    expect(after.dimensionStats.listening).toBeUndefined();
    expect(after.dimensionStats.recognition).not.toHaveProperty('due');
    expect(after).not.toHaveProperty('dimensions');
  });

  it('④ targeted return — Again on a mode makes its learning step the next turn', async () => {
    await completeStation(UUID_A, h1);
    const r = await submitOne(UUID_A, 'hira-a', 'listening', 'again', 'c4100000-0000-4000-8000-000000000000');
    expect(r.applied).toBe(1);
    const store = getKanaSrsStore() as InMemoryKanaSrsStore;
    const card = (await store.listCards(UUID_A)).find((c) => c.kanaId === 'hira-a')!;
    expect(card.dimensionStats.listening!.lastRating).toBe('again');
    expect(card.card.state).toBe(1); // the KANA card is in Learning
    /* CP7 (2026-12-24) — the learn-ahead law (Anki): the minute step is still
     * in the future, but inside the 20-minute window the card STAYS in the
     * session, served EARLY and marked honestly — never hidden (the owner's
     * vanished-cards bug was exactly this gate). */
    const nowQueue = await store.listDueQueue(UUID_A, new Date(), 50);
    const early = nowQueue.find((e) => e.kanaId === 'hira-a' && e.dimension === 'listening');
    expect(early).toBeDefined();
    expect(early!.band).toBe('steps');
    expect(early!.early).toBe(true);
    // at the due instant, the listening learning step is an honest due serve
    const later = new Date(Date.now() + 2 * 60_000);
    const laterQueue = await store.listDueQueue(UUID_A, later, 50);
    const step = laterQueue.find((e) => e.kanaId === 'hira-a' && e.dimension === 'listening');
    expect(step).toBeDefined();
    expect(step!.band).toBe('steps');
    expect(step!.early).toBeUndefined();
  });

  it('⑤ coverage entry — all four modes are available from the start', async () => {
    await completeStation(UUID_A, h1);
    const store = getKanaSrsStore() as InMemoryKanaSrsStore;
    const card = (await store.listCards(UUID_A)).find((c) => c.kanaId === 'hira-a')!;
    expect(card.validDimensions).toEqual(['recognition', 'listening', 'writing', 'speaking']);
    expect(card.phase).toBe('coverage');
    expect(card.card.reps).toBe(0);
  });

  it('⑥ back-of-card — the resolver carries glyph+romaji+audio+hostword+confusables+mnemonic', async () => {
    const card = resolveKanaSrsCard({
      kanaId: 'hira-a',
      dimension: 'recognition',
      isFocus: false,
      dueAt: new Date().toISOString(),
    });
    expect(card).not.toBeNull();
    expect(card!.glyph).toBe('あ');
    expect(card!.romaji).toBe('a');
    expect(card!.audio).toEqual({ opus: '/audio/kana/kn-hira-a.opus', m4a: '/audio/kana/kn-hira-a.m4a' });
    expect(card!.hostWords[0]).toEqual({
      word: 'あう',
      meaningFa: 'ملاقات کردن',
      audio: { opus: '/audio/hostwords/w-f59fa14c0c97bd00.opus', m4a: '/audio/hostwords/w-f59fa14c0c97bd00.m4a' },
    });
    expect(card!.pronunciationFa).toBe('«آ» کوتاه');
    expect(card!.hostWords.length).toBeGreaterThanOrEqual(1);
    expect(card!.confusableWith).toEqual(['お']);
    expect(card!.mnemonic?.storyFa).toContain('A');
    for (const dim of ['recognition', 'listening', 'writing', 'speaking'] as const) {
      const c = resolveKanaSrsCard({
        kanaId: 'hira-a',
        dimension: dim,
        isFocus: false,
        dueAt: new Date().toISOString(),
      });
      expect(c!.taskFa.length).toBeGreaterThan(10);
    }
  });

  it('⑦ optional record/replay — the speaking submission carries `recorded`', async () => {
    await completeStation(UUID_A, h1);
    const r = await submitOne(UUID_A, 'hira-i', 'speaking', 'good', 'c6000000-0000-4000-8000-000000000000', true);
    expect(r.applied).toBe(1);
    const store = getKanaSrsStore() as InMemoryKanaSrsStore;
    const card = (await store.listCards(UUID_A)).find((c) => c.kanaId === 'hira-i')!;
    expect(card.dimensionStats.speaking!.lastRating).toBe('good');
    // unknown_kana honest refusal for a kana never enrolled
    const bad = await submitOne(UUID_A, 'hira-zzz', 'speaking', 'good', 'c6000001-0000-4000-8000-000000000000');
    expect(bad.unknown_kana).toBe(1);
  });

  it('⑧ persistence + per-user — B never sees A; the legacy kn-rec carry keeps progress', async () => {
    await completeStation(UUID_A, h1);
    await completeStation(UUID_B, h1);
    await completeStation(UUID_B, h2, 'stn-kana-02-hira-vowels');
    const qa = await queueOf(UUID_A);
    const qb = await queueOf(UUID_B);
    expect(qa.every((e) => ['hira-a', 'hira-i', 'hira-u', 'hira-e', 'hira-o'].includes(e.kanaId))).toBe(true);
    expect(
      qb.every((e) =>
        [
          'hira-a',
          'hira-i',
          'hira-u',
          'hira-e',
          'hira-o',
          'hira-ka',
          'hira-ki',
          'hira-ku',
          'hira-ke',
          'hira-ko',
        ].includes(e.kanaId),
      ),
    ).toBe(true);
    expect(qa.some((e) => e.kanaId === 'hira-ka')).toBe(false);
    const stillThere = (await getKanaSrsStore().listCards(UUID_A)).length;
    expect(stillThere).toBe(5);
  });

  it('⑧-b legacy migration — fsrs_cards kn rows carry over with progress preserved', async () => {
    const legacy = getFsrsReviewStore();
    await legacy.enroll(
      UUID_A,
      [{ itemId: 'kn-rec-hira-a', kind: 'kn', wave: 1, enrollStationSlug: 'stn-kana-02-hira-vowels' }],
      new Date(),
    );
    await legacy.submit(
      UUID_A,
      { itemId: 'kn-rec-hira-a', rating: 'good', clientReviewId: 'c7000000-0000-4000-8000-000000000000' },
      new Date(),
    );
    // the migration now runs in the unified backfill path (the queue route is
    // gone) — call the store's carry directly (the same call backfill makes)
    const migration = await getKanaSrsStore().migrateLegacyKanaCards(UUID_A, new Date());
    expect(migration.migrated.length).toBe(1);
    const store = getKanaSrsStore() as InMemoryKanaSrsStore;
    const cards = await store.listCards(UUID_A);
    const hiraA = cards.find((c) => c.kanaId === 'hira-a')!;
    expect(hiraA.card.reps).toBe(1); // the legacy progress, carried into the ONE card
    expect(hiraA.card.due.getTime()).toBeGreaterThan(new Date().getTime() - 60_000);
    // re-migration is idempotent — nothing duplicates
    const migration2 = await getKanaSrsStore().migrateLegacyKanaCards(UUID_A, new Date());
    expect(migration2.migrated.length).toBe(0);
    const countAfter = (await store.listCards(UUID_A)).length;
    expect(countAfter).toBe(1);
  });
});
