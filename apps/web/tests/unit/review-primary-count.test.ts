/**
 * R4 — PRIMARY REVIEW ITEM LAW (owner mission 2026-12-10, §۲ «قانون مدل داده
 * و شمارش»): «هر واژه یک Review Item اصلی است. روش‌های مرور زیرمجموعه‌ی آن
 * هستند، نه کارت مستقل ... در تمام صفحات ... شمارش باید براساس Review Item
 * اصلی باشد، نه تعداد روش‌ها یا تلاش‌های ثبت‌شده.»
 *
 * The owner's live evidence: one completed 8-word station showed «۴۸ از ۴۸» on
 * /review/vocab — 8 words × 6 methods. The queue legitimately serves 48 method
 * slots; every COUNTER must say 8 cards. These tests pin both units and the
 * scope/eligibility law that keeps chapter-01 and uncompleted-station words out
 * of every surface.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { bucketizeFacetCards, resolveReviewStats, reviewDayStart } from '@/modules/review/stats';
import { getVocabSrsStore } from '@/lib/poc/stores';
import { VOCAB_WORD_SOURCE, eligibleVocabCards, isVocabReviewChapter } from '@/modules/vocab-srs/eligibility';

const USER = '01a25f21-854f-7267-95c5-b74b3267a99a';
const NOW = new Date('2026-12-10T10:00:00.000Z');
const WORDS = [
  'voc-watashi',
  'voc-san',
  'voc-daigaku',
  'voc-sensee',
  'voc-anokata',
  'voc-nihonjin',
  'voc-chuugokujin',
  'voc-iranjin',
];

describe('R4 — the pure counter: methods are turns, words are cards', () => {
  it('one word with SIX due methods = 6 turns but exactly ONE card', () => {
    const facets = Object.fromEntries(
      ['recognition', 'listening', 'active-recall', 'contextual', 'writing', 'speaking'].map((f) => [
        f,
        { due: NOW, state: 2 },
      ]),
    );
    const b = bucketizeFacetCards([{ facets }], NOW, reviewDayStart(NOW));
    expect(b.dueTurns).toBe(6);
    expect(b.dueCards).toBe(1);
  });

  it('the owner’s «۴۸ از ۴۸»: 8 words × 6 methods = 48 turns, 8 primary cards', () => {
    const cards = WORDS.map(() => ({
      facets: Object.fromEntries(
        ['recognition', 'listening', 'active-recall', 'contextual', 'writing', 'speaking'].map((f) => [
          f,
          { due: NOW, state: 2 },
        ]),
      ),
    }));
    const b = bucketizeFacetCards(cards, NOW, reviewDayStart(NOW));
    expect(b.dueTurns).toBe(48);
    expect(b.dueCards).toBe(8);
  });

  it('a word whose only due slot is one method still counts as ONE due card', () => {
    const b = bucketizeFacetCards(
      [
        {
          facets: {
            recognition: { due: NOW, state: 2 },
            writing: { due: new Date(NOW.getTime() + 86_400_000), state: 2 },
          },
        },
      ],
      NOW,
      reviewDayStart(NOW),
    );
    expect(b.dueTurns).toBe(1);
    expect(b.dueCards).toBe(1);
  });
});

describe('R4 — resolveReviewStats exposes PRIMARY cards on every surface', () => {
  beforeEach(() => {
    (getVocabSrsStore() as unknown as { reset?: () => void }).reset?.();
  });

  it('an 8-word enrollment reports 8 cards while the queue may hold 48 method slots', async () => {
    const vocab = getVocabSrsStore();
    await vocab.enroll(USER, WORDS, 'stn-fm01-02-vocab', NOW);
    const { dueCount, entries } = await vocab.listDueQueueWithCount(USER, NOW, 50);
    const stats = await resolveReviewStats(USER, NOW);

    expect(dueCount).toBe(8); // ONE primary review item per word
    /* ONE QUEUE LAW (2026-12-14): one entry per word — the served method
     * rides the entry; it is not a turn of its own. */
    expect(entries.length).toBe(8);
    expect(stats.vocab.dueTurns).toBe(entries.length); // turns == cards now
    expect(stats.vocab.dueCards).toBe(8); // THE display unit
    expect(stats.vocab.cardsTotal).toBe(8);
    expect(stats.totalDue).toBe(8); // nav / Home / Hub / Review All
    expect(stats.totalDueTurns).toBe(entries.length); // the queue's unit, kept separate
  });

  it('two kana with four dimensions each = 8 turns but 2 primary cards', () => {
    const b = bucketizeFacetCards(
      [
        {
          dimensions: Object.fromEntries(
            ['recognition', 'listening', 'writing', 'speaking'].map((d) => [d, { due: NOW, state: 2 }]),
          ),
        },
        {
          dimensions: Object.fromEntries(
            ['recognition', 'listening', 'writing', 'speaking'].map((d) => [d, { due: NOW, state: 2 }]),
          ),
        },
      ],
      NOW,
      reviewDayStart(NOW),
    );
    expect(b.dueTurns).toBe(8);
    expect(b.dueCards).toBe(2);
  });
});

describe('R4 — the scope law: chapter 01 never enters the word engine', () => {
  it('the review scope starts exactly at first-meeting-01', () => {
    expect(isVocabReviewChapter('kana-foundation-01')).toBe(false);
    expect(isVocabReviewChapter('kana-expansion-01')).toBe(false);
    expect(isVocabReviewChapter('first-meeting-01')).toBe(true);
    expect(isVocabReviewChapter('unknown-chapter')).toBe(false);
  });

  it('VOCAB_WORD_SOURCE carries only review-scope chapters', () => {
    const chapters = new Set([...VOCAB_WORD_SOURCE.values()].map((s) => s.chapter));
    expect(chapters.has('kana-foundation-01')).toBe(false);
    expect(chapters.has('kana-expansion-01')).toBe(false);
    expect(chapters.has('first-meeting-01')).toBe(true);
  });
});

describe('R4 — the completion gate: uncompleted-station words are invisible', () => {
  it('a word is eligible only when a station that teaches it is COMPLETED', () => {
    const source = VOCAB_WORD_SOURCE.get('voc-watashi');
    expect(source).toBeTruthy();
    const cards = [{ wordId: 'voc-watashi', enrolledStation: source!.stations[0]! }];

    // no completed station → the word is not reviewable yet (history may exist)
    expect(eligibleVocabCards(cards, new Set())).toEqual([]);
    // merely visiting is not completion — the set contains only completed slugs
    expect(eligibleVocabCards(cards, new Set(['stn-fm01-02-vocab-in-progress']))).toEqual([]);
    // the real completion admits it
    expect(eligibleVocabCards(cards, new Set(source!.stations))).toHaveLength(1);
  });

  it('a word outside the review-scope content is never eligible', () => {
    expect(
      eligibleVocabCards(
        [
          { wordId: 'voc-not-in-content', enrolledStation: 'stn-fm01-02-vocab' },
          { wordId: 'voc-chapter01-word', enrolledStation: 'stn-kana-h1' },
        ],
        new Set(['stn-fm01-02-vocab', 'stn-kana-h1']),
      ),
    ).toEqual([]);
  });
});
