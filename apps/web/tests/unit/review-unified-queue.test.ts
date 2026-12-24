/**
 * REVIEW-WRITING §3 (2026-12-13) — THE UNIFIED REVIEW QUEUE.
 *
 * Pins the architectural law: Review All, Vocabulary and Kana are ONE queue
 * with three filters. No per-category scheduler, session or counter.
 *
 *  1. every legacy kind lands in its REAL category (kn → kana, w/s → vocab,
 *     kj-* → kanji, gr → grammar, chrk/s-line → phrases);
 *  2. cross-store duplicates are removed — a legacy `kn` whose kana already
 *     has a live kana-srs card is the SAME primary card; a legacy `w` whose
 *     word is in vocab-srs is the SAME word;
 *  3. countByCategory counts PRIMARY cards (one per kana/word/card) and turns
 *     from the same snapshot;
 *  4. the ONE session: a filtered view reads the same queue, skips
 *     other-category cards without consuming them, and `advanceTo` moves the
 *     master pointer past the rated card.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import {
  buildUnifiedReviewQueue,
  categoryOfLegacyKind,
  categoryOfRef,
  countByCategory,
  dedupeUnifiedEntries,
} from '@/modules/review/unified-queue';
import { InMemoryReviewAllSessionStore } from '@/modules/review/all-store';
import {
  getFsrsReviewStore,
  getIdiomSrsStore,
  getKanaSrsStore,
  getReviewAllSessionStore,
  getVocabSrsStore,
} from '@/lib/poc/stores';
import { loadReviewSessionView, type ReviewSessionView } from '@/app/review/session-view';

const USER = '01a2126a-d5a7-7476-a126-4af97cf80bc2';
const NOW = new Date('2026-12-13T10:00:00.000Z');

function resetStores() {
  for (const s of [
    getFsrsReviewStore(),
    getKanaSrsStore(),
    getVocabSrsStore(),
    getIdiomSrsStore(),
    getReviewAllSessionStore(),
  ]) {
    (s as unknown as { reset?: () => void }).reset?.();
  }
}

describe('categoryOfLegacyKind — the REAL category, not the store', () => {
  it('maps every shipped legacy kind to its category', () => {
    expect(categoryOfLegacyKind('kn')).toBe('kana');
    expect(categoryOfLegacyKind('kn-disc')).toBe('kana');
    expect(categoryOfLegacyKind('w')).toBe('vocab');
    expect(categoryOfLegacyKind('s')).toBe('vocab');
    expect(categoryOfLegacyKind('w-p')).toBe('vocab');
    expect(categoryOfLegacyKind('kj-rec')).toBe('kanji');
    expect(categoryOfLegacyKind('kj-wri')).toBe('kanji');
    expect(categoryOfLegacyKind('gr')).toBe('grammar');
    /* CP8 (2026-12-24) — the two-label law: chrk/s-line are ITEM-aware
     * (single-word chrk → واژه, multi-word → اصطلاح — see
     * review-taxonomy-two-labels.test.ts); the pure-kind function cannot
     * see the term, so it never classifies them on its own. */
    expect(categoryOfLegacyKind('chrk')).toBe('legacy');
    expect(categoryOfLegacyKind('s-line')).toBe('legacy');
    expect(categoryOfLegacyKind('something-else')).toBe('legacy');
  });
});

describe('dedupeUnifiedEntries — one primary card exactly once', () => {
  const base = {
    dueAt: NOW.toISOString(),
    isFocus: false,
    state: 0,
    schedule: undefined,
  };
  it('drops a legacy kn duplicate of a live kana-srs card, and a legacy w duplicate of a live vocab word', () => {
    const entries = [
      { ...base, kind: 'kana' as const, id: 'hira-a', slot: 'recognition' },
      { ...base, kind: 'vocab' as const, id: 'voc-watashi', slot: 'recognition' },
      { ...base, kind: 'legacy' as const, id: 'kn-rec-hira-a', slot: 'kn' },
      { ...base, kind: 'legacy' as const, id: 'w-fm01-watashi', slot: 'w' },
      { ...base, kind: 'legacy' as const, id: 'gr-desu-identity', slot: 'gr' },
    ];
    const out = dedupeUnifiedEntries(entries);
    expect(out.map((e) => e.id)).toEqual(['hira-a', 'voc-watashi', 'gr-desu-identity']);
    expect(out.some((e) => e.id === 'kn-rec-hira-a')).toBe(false);
    expect(out.some((e) => e.id === 'w-fm01-watashi')).toBe(false);
  });

  it('keeps a legacy kana card when there is NO live kana-srs card for it', () => {
    const entries = [{ ...base, kind: 'legacy' as const, id: 'kn-rec-hira-a', slot: 'kn' }];
    expect(dedupeUnifiedEntries(entries)).toHaveLength(1);
  });
});

describe('buildUnifiedReviewQueue — the ONE queue across the stores', () => {
  beforeEach(resetStores);

  it('classifies and dedupes kana-srs + vocab-srs + legacy into one ordered queue', async () => {
    await getKanaSrsStore().enroll(USER, ['hira-a'], null, NOW);
    await getVocabSrsStore().enroll(USER, ['voc-watashi'], 'stn-fm01-02-vocab', NOW);
    await getFsrsReviewStore().enroll(
      USER,
      [
        { itemId: 'kn-rec-hira-a', kind: 'kn', wave: 1, enrollStationSlug: 'stn-kana-02-hira-vowels' },
        { itemId: 'w-fm01-watashi', kind: 'w', wave: 1, enrollStationSlug: 'stn-fm01-02-vocab' },
        { itemId: 'gr-desu-identity', kind: 'gr', wave: 1, enrollStationSlug: 'stn-fm01-01' },
        { itemId: 'kj-rec-kj-4eba', kind: 'kj-rec', wave: 1, enrollStationSlug: 'stn-kanji-hito' },
        { itemId: 'chrk-fm01-hai', kind: 'chrk', wave: 1, enrollStationSlug: 'stn-fm01-01' },
      ],
      NOW,
    );

    const queue = await buildUnifiedReviewQueue(USER, NOW, 200);
    const ids = queue.map((e) => e.id);
    // cross-store duplicates gone
    expect(ids).not.toContain('kn-rec-hira-a');
    expect(ids).not.toContain('w-fm01-watashi');
    // real categories present
    expect(queue.filter((e) => e.category === 'kana').length).toBeGreaterThan(0);
    expect(queue.filter((e) => e.category === 'vocab').length).toBeGreaterThan(0);
    expect(queue.some((e) => e.id === 'gr-desu-identity' && e.category === 'grammar')).toBe(true);
    expect(queue.some((e) => e.id === 'kj-rec-kj-4eba' && e.category === 'kanji')).toBe(true);
    expect(queue.some((e) => e.id === 'chrk-fm01-hai' && e.category === 'vocab')).toBe(true);

    const counts = countByCategory(queue, NOW, NOW);
    expect(counts.kana.dueCards).toBe(1); // ONE primary kana
    expect(counts.vocab.dueCards).toBe(2); // the vocab-srs word + the lesson word はい (CP8: واژه)
    expect(counts.kanji.dueCards).toBe(1);
    expect(counts.grammar.dueCards).toBe(1);
    expect(counts.phrases.dueCards).toBe(0); // the two-label law — no «عبارت» cards
    expect(counts.total.dueCards).toBe(5);
    /* ONE QUEUE LAW (2026-12-14): ONE entry per primary item — turns ==
     * cards; the served method rides the entry, it is not a turn of its own. */
    expect(counts.kana.dueTurns).toBe(1);
    expect(counts.total.dueTurns).toBe(queue.length);
  });

  it('an idiom card rides the SAME queue under the idiom category — one primary item, one served face', async () => {
    await getIdiomSrsStore().enroll(USER, ['idi-neko-no-te'], 'stn-fm01-opt-idioms', NOW);
    const queue = await buildUnifiedReviewQueue(USER, NOW, 200);
    const idiomEntries = queue.filter((e) => e.category === 'idiom');
    expect(idiomEntries).toHaveLength(1);
    expect(idiomEntries[0]!.id).toBe('idi-neko-no-te');
    expect(idiomEntries[0]!.kind).toBe('idiom');
    expect(idiomEntries[0]!.mode).toBe('ja-meaning'); // the first coverage face
    const counts = countByCategory(queue, NOW, NOW);
    expect(counts.idiom.dueCards).toBe(1);
    expect(counts.idiom.dueTurns).toBe(1);
  });
});

describe('the ONE session — filters share it; advanceTo moves the master pointer', () => {
  beforeEach(resetStores);

  it('Vocabulary and Kana views read the same queue; other-category cards are skipped, not consumed', async () => {
    await getKanaSrsStore().enroll(USER, ['hira-a', 'hira-i'], null, NOW);
    await getVocabSrsStore().enroll(USER, ['voc-watashi', 'voc-san'], 'stn-fm01-02-vocab', NOW);
    await getFsrsReviewStore().enroll(
      USER,
      [{ itemId: 'gr-desu-identity', kind: 'gr', wave: 1, enrollStationSlug: 'stn-fm01-01' }],
      NOW,
    );

    const store = getReviewAllSessionStore() as InMemoryReviewAllSessionStore;
    const session = await store.ensureSession(USER, NOW);
    expect(session.queue.length).toBeGreaterThan(0);

    const all = await loadReviewSessionView(USER, 'all');
    const vocab = await loadReviewSessionView(USER, 'vocab');
    const kana = await loadReviewSessionView(USER, 'kana');

    expect(all.loadFailed).toBe(false);
    expect(vocab.loadFailed).toBe(false);
    expect(kana.loadFailed).toBe(false);
    // each view carries ONLY its category
    expect(vocab.entries.every((e) => e.kind === 'vocab')).toBe(true);
    expect(kana.entries.every((e) => e.kind === 'kana')).toBe(true);
    expect(all.entries.length).toBeGreaterThanOrEqual(vocab.entries.length);
    expect(all.entries.length).toBeGreaterThanOrEqual(kana.entries.length);
    // the counter is the SAME primary-item definition in every view
    const primaryOf = (e: { refKey: string }) => e.refKey.split('\u0000').slice(0, 2).join('\u0000');
    expect(vocab.primaryTotal).toBe(new Set(vocab.entries.map(primaryOf)).size);
    expect(kana.primaryTotal).toBe(new Set(kana.entries.map(primaryOf)).size);
    // a filtered view starts at/after the master pointer
    const position = (await store.ensureSession(USER, NOW)).position;
    expect(vocab.absoluteIndices.every((i) => i >= position)).toBe(true);
    expect(kana.absoluteIndices.every((i) => i >= position)).toBe(true);

    // advanceTo jumps the master pointer PAST an absolute index; the cards
    // before it stay behind, the cards after it stay due (never consumed).
    const target = vocab.absoluteIndices[0]!;
    const after = await store.advanceToSession(USER, target, NOW);
    expect(after.position).toBe(target + 1);
    // a filtered back finds the previous card OF THAT CATEGORY
    const back = await store.backSession(USER, NOW, 'vocab');
    expect(back).not.toBeNull();
    expect(back!.position).toBeLessThanOrEqual(target);
  });

  it('a category with NO cards returns an empty view honestly (kana 0 is not a hidden count)', async () => {
    await getVocabSrsStore().enroll(USER, ['voc-watashi'], 'stn-fm01-02-vocab', NOW);
    const kana = await loadReviewSessionView(USER, 'kana');
    expect(kana.loadFailed).toBe(false);
    expect(kana.entries).toHaveLength(0);
    expect(kana.primaryTotal).toBe(0);
  });

  it('attributes the pinned reveal to the MASTER current card only — a view that starts past it can neither persist nor apply it', async () => {
    await getKanaSrsStore().enroll(USER, ['hira-a'], null, NOW);
    await getVocabSrsStore().enroll(USER, ['voc-watashi', 'voc-san'], 'stn-fm01-02-vocab', NOW);
    await getFsrsReviewStore().enroll(
      USER,
      [{ itemId: 'gr-desu-identity', kind: 'gr', wave: 1, enrollStationSlug: 'stn-fm01-01' }],
      NOW,
    );

    const store = getReviewAllSessionStore() as InMemoryReviewAllSessionStore;
    await store.ensureSession(USER, NOW);
    // the master pointer, read ONCE before the loop: every load reconciles the
    // same unchanged queue, and a per-view read would only invite drift.
    const position = (await store.ensureSession(USER, NOW)).position;

    // the law: a view may persist/apply the reveal ONLY when its first entry IS
    // the master current card — whatever the queue's real order is.
    const expectAttributedTo = (view: ReviewSessionView, masterPosition: number) => {
      expect(view.loadFailed).toBe(false);
      if (view.absoluteIndices.length === 0) {
        expect(view.canReveal).toBe(false);
        return;
      }
      expect(view.canReveal).toBe(view.absoluteIndices[0] === masterPosition);
    };

    for (const filter of ['all', 'vocab', 'kana'] as const) {
      expectAttributedTo(await loadReviewSessionView(USER, filter), position);
    }
    // at rest the unfiltered view starts exactly ON the master pointer
    expect((await loadReviewSessionView(USER, 'all')).canReveal).toBe(true);

    // Rating a vocab card jumps the master pointer PAST it. Pick a vocab card
    // that is IMMEDIATELY followed by another vocab card in the one queue (read
    // from the real absolute indices — never hardcoded): the master current is
    // then the NEXT vocab card, so /vocab starts on it (→ may reveal) while the
    // kana view starts AHEAD of the pointer on a different card (→ must not:
    // its heartbeat used to flag the master card, which came back pre-flipped).
    const vocabIndices = (await loadReviewSessionView(USER, 'vocab')).absoluteIndices;
    const target = vocabIndices.find((i, n) => vocabIndices[n + 1] === i + 1);
    expect(target, 'two vocab cards enrolled together sit adjacent in the one queue').toBeDefined();
    await store.advanceToSession(USER, target!, NOW);
    // the next ensureSession RECONCILES (the master current card is hoisted to
    // the front of the merged queue) — the pointer is read back, never assumed.
    const after = await store.ensureSession(USER, NOW);
    const positionAfter = after.position;
    expect(categoryOfRef(after.queue[positionAfter]!)).toBe('vocab');

    const vocabAfter = await loadReviewSessionView(USER, 'vocab');
    // its first absolute index IS the master position → this view may reveal
    expect(vocabAfter.absoluteIndices[0]).toBe(positionAfter);
    expectAttributedTo(vocabAfter, positionAfter);
    expect(vocabAfter.canReveal).toBe(true);

    const kanaAfter = await loadReviewSessionView(USER, 'kana');
    // its first absolute index is AHEAD of the master position (or none) → it must not
    expect(kanaAfter.absoluteIndices[0] === undefined || kanaAfter.absoluteIndices[0] > positionAfter).toBe(true);
    expectAttributedTo(kanaAfter, positionAfter);
    expect(kanaAfter.canReveal).toBe(false);

    // the loads reconciled the same queue — the master pointer never drifted
    expect((await store.ensureSession(USER, NOW)).position).toBe(positionAfter);
  });
});
