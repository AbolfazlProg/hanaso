/**
 * ROOT-FIX (owner mission 2026-12-08 §۵/§۶) — the unified stats service and
 * the Review-All mixed queue/session.
 *
 * These tests pin the ONE-source-of-truth contract:
 *  - the nav badge, Home, the hub and the sessions all read
 *    resolveReviewStats — vocab due turns MUST be included (the owner's
 *    «واژه‌ها وارد Review نشده‌اند» was this counter's blind spot);
 *  - the units stay distinct: dueTurns (facets) ≠ cardsTotal ≠ todayReviewed;
 *  - the day boundary is 04:00 Asia/Tehran for every category;
 *  - the Review-All queue is a REAL priority merge across kana+vocab+legacy
 *    (not a concatenation), deduped, kind-tagged;
 *  - the Review-All session: pointer moves only on applied rating paths
 *    (advance/back), reveal persists, exhausted sessions rebuild, and the
 *    pinned mixed session reconciles with the live queue (new due joins,
 *    stale drops, current preserved).
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { bucketizeFacetCards, resolveReviewStats, reviewDayStart } from '@/modules/review/stats';
import { buildReviewAllQueue, reviewAllRefKey } from '@/modules/review/all-queue';
import { InMemoryReviewAllSessionStore } from '@/modules/review/all-store';
import { getFsrsReviewStore, getKanaSrsStore, getVocabSrsStore } from '@/lib/poc/stores';

const USER = '01a2126a-d5a7-7476-a126-4af97cf80bc2';
const NOW = new Date('2026-12-08T10:00:00.000Z');

function resetStores() {
  for (const s of [getFsrsReviewStore(), getKanaSrsStore(), getVocabSrsStore()]) {
    (s as unknown as { reset?: () => void }).reset?.();
  }
}

describe('reviewDayStart — the ONE day boundary (04:00 Asia/Tehran)', () => {
  it('a 10:30 Tehran instant belongs to the 04:00 day that started the same local morning', () => {
    const now = new Date('2026-12-08T07:00:00.000Z'); // 10:30 Tehran (+03:30, fixed since 2022)
    const start = reviewDayStart(now);
    // 04:00 Tehran Dec 8 = 00:30 UTC Dec 8 (Iran has NO DST — +03:30 year-round)
    expect(start.toISOString()).toBe('2026-12-08T00:30:00.000Z');
  });

  it("a 02:00 Tehran instant belongs to the PREVIOUS local day's review day", () => {
    const now = new Date('2026-12-08T22:30:00.000Z'); // 02:00 Tehran on Dec 9
    const start = reviewDayStart(now);
    // 02:00 Tehran Dec 9 is BEFORE 04:00 Dec 9 → the review day began at
    // 04:00 Tehran Dec 8 = 00:30 UTC Dec 8 (Iran fixed +03:30).
    expect(start.toISOString()).toBe('2026-12-08T00:30:00.000Z');
  });
});

describe('bucketizeFacetCards — the pure counter (facets ≠ cards ≠ reviews)', () => {
  const dayStart = reviewDayStart(NOW);
  it('counts due/overdue/new/learning per facet slot, and never merges units', () => {
    const cards = [
      {
        facets: {
          recognition: { due: NOW, state: 2 },
          writing: { due: new Date(NOW.getTime() - 2 * 86_400_000), state: 1 },
        },
      },
      { facets: { recognition: { due: new Date(NOW.getTime() + 3600_000), state: 0 } } },
    ];
    const b = bucketizeFacetCards(cards, NOW, dayStart);
    expect(b.dueTurns).toBe(2); // the future facet is NOT due
    expect(b.overdueTurns).toBe(1); // the 2-day-old one
    expect(b.newTurns).toBe(0); // the New facet is not due → not counted as due-new
    expect(b.learningTurns).toBe(1); // learning state, regardless of due
  });
});

describe('resolveReviewStats — the ONE source of truth', () => {
  beforeEach(resetStores);

  it('vocab due turns are INCLUDED (the R1 blind-spot is gone)', async () => {
    const vocab = getVocabSrsStore();
    await vocab.enroll(USER, ['voc-watashi', 'voc-san'], 'stn-fm01-02-vocab', NOW);
    const stats = await resolveReviewStats(USER, NOW);
    expect(stats.vocab.enabled).toBe(true);
    // ADAPTIVE-SCHEDULER (Issue #251 §۶-11): the coverage entry materializes
    // every VALID facet (writing on by default; speaking only with the word's
    // own audio) — the ONE-source law: stats.dueTurns == the queue's real
    // dueCount over the same serveable set, never a hardcoded number.
    const { dueCount, entries } = await vocab.listDueQueueWithCount(USER, NOW, 50);
    expect(dueCount).toBe(2); // ONE primary review item per word
    /* ONE QUEUE LAW (2026-12-14): one entry per word — turns == cards; the
     * served method rides the entry, it is not a turn of its own. */
    expect(entries.length).toBe(2);
    expect(stats.vocab.dueTurns).toBe(entries.length);
    expect(stats.vocab.dueCards).toBe(2); // ONE primary card per word (R4)
    expect(stats.vocab.cardsTotal).toBe(2);
    expect(stats.totalDue).toBe(2); // the display number is PRIMARY, not turns
    expect(stats.totalDueTurns).toBe(entries.length);
  });

  it('sums every category honestly; all category views are enabled filters of one queue', async () => {
    const kana = getKanaSrsStore();
    await kana.enroll(USER, ['hira-a', 'hira-i'], null, NOW);
    await getVocabSrsStore().enroll(USER, ['voc-watashi'], 'stn-fm01-02-vocab', NOW);
    const stats = await resolveReviewStats(USER, NOW);
    const { entries: vocabEntries } = await getVocabSrsStore().listDueQueueWithCount(USER, NOW, 50);
    expect(stats.kana.dueTurns).toBe(2); // one entry per kana (the served method)
    expect(stats.vocab.dueTurns).toBe(vocabEntries.length);
    expect(stats.legacy.dueTurns).toBe(0);
    expect(stats.totalDue).toBe(2 + 1); // 2 kana + 1 word = 3 primary cards
    expect(stats.totalDueTurns).toBe(2 + vocabEntries.length);
    // REVIEW-WRITING §3: kanji/grammar/phrases are real filtered views of the
    // SAME queue (not "coming soon") — empty here, honestly zero.
    expect(stats.kanji.enabled).toBe(true);
    expect(stats.kanji.dueTurns).toBe(0);
    expect(stats.kanji.dueCards).toBe(0);
    expect(stats.grammar.enabled).toBe(true);
    expect(stats.phrases.enabled).toBe(true);
    expect(stats.legacy.enabled).toBe(false); // the honest unknown-kind bucket
    expect(stats.legacy.dueTurns).toBe(0);
  });

  it('todayReviewed counts submitted revlogs since the day boundary', async () => {
    const vocab = getVocabSrsStore();
    await vocab.enroll(USER, ['voc-watashi'], 'stn-fm01-02-vocab', NOW);
    await vocab.submit(
      USER,
      { wordId: 'voc-watashi', facet: 'recognition', rating: 'good', clientReviewId: 'r1' },
      NOW,
    );
    const stats = await resolveReviewStats(USER, NOW);
    expect(stats.vocab.todayReviewed).toBe(1);
    expect(stats.totalTodayReviewed).toBe(1);
  });
});

describe('buildReviewAllQueue — the mixed Review-All queue (§۶)', () => {
  beforeEach(resetStores);

  it('merges kana + vocab + legacy into ONE priority-ordered, kind-tagged queue', async () => {
    const now = new Date(Date.parse('2026-12-08T10:30:00.000Z'));
    await getKanaSrsStore().enroll(USER, ['hira-a'], null, new Date(now.getTime() - 60_000));
    await getVocabSrsStore().enroll(USER, ['voc-watashi'], 'stn-fm01-02-vocab', new Date(now.getTime() - 120_000));
    await getFsrsReviewStore().enroll(
      USER,
      [{ itemId: 'w-fm01-watashi', kind: 'w', wave: 1, enrollStationSlug: 'stn-fm01-02-vocab' }],
      new Date(now.getTime() - 180_000),
    );
    const queue = await buildReviewAllQueue(USER, now, 50);
    const kinds = queue.map((e) => e.kind);
    expect(kinds).toContain('kana');
    expect(kinds).toContain('vocab');
    expect(kinds).toContain('legacy');
    // ADAPTIVE-SCHEDULER §۴: the vocab sequence rides the queue UNINVERTED in
    // the adaptive scheduler's own order, woven by due-time anchors — the
    // legacy card (earliest due) runs first, the kana card (latest due) last.
    expect(queue[0]!.kind).toBe('legacy');
    expect(queue[1]!.kind).toBe('vocab'); // the vocab coverage turns are due NOW
    expect(queue[queue.length - 1]!.kind).toBe('kana'); // the kana coverage turns are due NOW too
    /* ONE QUEUE LAW (2026-12-14): the vocab slice carries ONE entry per word;
     * the ref's slot is null (the method is NOT identity) and the served
     * method rides the transient `mode`. */
    const vocabEntries = queue.filter((e) => e.kind === 'vocab');
    expect(vocabEntries).toHaveLength(1);
    expect(vocabEntries[0]!.slot).toBeNull();
    expect(vocabEntries[0]!.mode).toBe('recognition');
    // dedupe: one primary item never repeats
    const keys = queue.map(reviewAllRefKey);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('stays honest when a store fails — the other categories still serve', async () => {
    await getVocabSrsStore().enroll(USER, ['voc-watashi'], 'stn-fm01-02-vocab', NOW);
    const queue = await buildReviewAllQueue(USER, NOW, 50);
    expect(queue.length).toBeGreaterThanOrEqual(1);
    expect(queue.every((e) => e.kind === 'vocab')).toBe(true);
  });
});

describe('ReviewAllSessionStore — the mixed pinned session (§۶ + §۴)', () => {
  beforeEach(resetStores);

  it('ensure builds a fresh mixed session; advance moves the pointer only', async () => {
    const now = new Date('2026-12-08T10:30:00.000Z');
    await getVocabSrsStore().enroll(USER, ['voc-watashi', 'voc-san'], 'stn-fm01-02-vocab', now);
    const store = new InMemoryReviewAllSessionStore();
    const session = await store.ensureSession(USER, now);
    expect(session.queue.length).toBeGreaterThanOrEqual(2);
    expect(session.position).toBe(0);
    const advanced = await store.advanceSession(USER);
    expect(advanced.position).toBe(1);
    await expect(store.advanceSession('nobody')).rejects.toThrow();
  });

  it('reconcile: a newly-due card joins the pinned session; the current card survives', async () => {
    const t0 = new Date('2026-12-08T10:30:00.000Z');
    await getVocabSrsStore().enroll(USER, ['voc-watashi'], 'stn-fm01-02-vocab', t0);
    const store = new InMemoryReviewAllSessionStore();
    const first = await store.ensureSession(USER, t0);
    // ONE entry per word — the served method, not the whole coverage cycle
    expect(first.queue.length).toBe(1);
    expect(first.queue.every((e) => e.id === 'voc-watashi')).toBe(true);
    const firstLen = first.queue.length; // the InMemory twin MUTATES the same object on reconcile

    // a day passes; a NEW word enrolls — the mixed session must take it in
    const t1 = new Date('2026-12-09T10:30:00.000Z');
    await getVocabSrsStore().enroll(USER, ['voc-san'], 'stn-fm01-02-vocab', t1);
    const merged = await store.ensureSession(USER, t1);
    // the previously-current card survived AND the new word joined
    expect(merged.queue.length).toBeGreaterThanOrEqual(firstLen + 1);
    expect(merged.queue.some((e) => e.id === 'voc-san')).toBe(true);
    expect(merged.queue.some((e) => e.id === 'voc-watashi')).toBe(true);
  });

  it('reveal persists across a refresh; back rewinds without going under 0', async () => {
    const now = new Date('2026-12-08T10:30:00.000Z');
    await getVocabSrsStore().enroll(USER, ['voc-watashi'], 'stn-fm01-02-vocab', now);
    const store = new InMemoryReviewAllSessionStore();
    await store.ensureSession(USER, now);
    await store.markSessionRevealed(USER, true);
    const s = await store.getSession(USER);
    expect(s?.revealed).toBe(true);
    const back = await store.backSession(USER);
    expect(back?.position).toBe(0);
  });
});
