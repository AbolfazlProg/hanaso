/**
 * L02-QUALITY-REMEDIATION 2026-12 — the Review hub's vocab coverage line.
 *
 * Reported as «review cards not created after completing station 02»: the
 * cards WERE created (4 words of stn-fm01-02-vocab, verified live on
 * production), but the hub told the learner «۴ واژه از ۸۴ واژهٔ فصل‌های
 * تمام‌شده‌ات در مرور است» — 84 being every word of every chapter in review
 * scope, none of them a «completed chapter». The denominator is now the words
 * the learner's COMPLETED stations teach, so the line is an integrity check
 * (enrolled == taught) and never a false promise of 80 missing cards.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { countChapterVocabCoverage } from '@/modules/review/coverage';
import { CHAPTERS } from '@/modules/curriculum';
import { getStationProgressStore, getVocabSrsStore } from '@/lib/poc/stores';
import { fa } from '@/messages/fa';

const USER = '01a2c1ad-7547-7758-9f0c-4d1b7a3d228d';
const NOW = new Date('2026-12-29T12:05:03.000Z');

function resetStores() {
  for (const s of [getStationProgressStore(), getVocabSrsStore()]) (s as unknown as { reset?: () => void }).reset?.();
}
const stationWords = (slug: string, chapter = 'first-meeting-01') =>
  (
    (
      CHAPTERS.find((c) => c.slug === chapter)!.stations as unknown as Array<{
        slug: string;
        blocks: Array<{ kind: string; wordId?: string }>;
      }>
    ).find((s) => s.slug === slug)?.blocks ?? []
  ).flatMap((b) => (b.kind === 'vocab-card' && b.wordId ? [b.wordId] : []));

describe('Review hub vocab coverage — the honest denominator', () => {
  beforeEach(resetStores);

  // MISSION-5 2026-12-31 — chapter 2A: the lesson ships 18 words (not the old draft's 73), so the false
  // denominator of this scenario is now 11 + 18 = 29 — the law is unchanged: never the sum of
  // every chapter's words, only the words the learner's COMPLETED stations teach.
  it('after Lesson-01 station 02: 4 taught, 4 enrolled — never «4 of 29»', async () => {
    const progress = getStationProgressStore();
    for (const slug of ['stn-fm01-01-anchor', 'stn-fm01-02-vocab'])
      await progress.upsert(USER, slug, { stationSlug: slug, status: 'completed', bestScore: 1, attemptCount: 2 });
    await getVocabSrsStore().enroll(USER, stationWords('stn-fm01-02-vocab'), 'stn-fm01-02-vocab', NOW);

    const coverage = await countChapterVocabCoverage(USER);
    expect(coverage.taught).toBe(4);
    expect(coverage.enrolled).toBe(4);
    expect(coverage.chapters.find((c) => c.slug === 'first-meeting-01')).toMatchObject({
      total: 11,
      taught: 4,
      enrolled: 4,
    });
    // Lesson 02's 18 words are NOT «taught» by a learner who never opened it
    expect(coverage.chapters.find((c) => c.slug === 'n5-lesson-02')).toMatchObject({
      total: 18,
      taught: 0,
      enrolled: 0,
    });
    expect(coverage.taught + coverage.chapters.find((c) => c.slug === 'n5-lesson-02')!.taught).not.toBe(29);
  });

  it('an in-progress station teaches nothing (completion is the gate)', async () => {
    await getStationProgressStore().upsert(USER, 'stn-fm01-02-vocab', {
      stationSlug: 'stn-fm01-02-vocab',
      status: 'in_progress',
      bestScore: null,
      attemptCount: 1,
    });
    const coverage = await countChapterVocabCoverage(USER);
    expect(coverage).toMatchObject({ taught: 0, enrolled: 0 });
  });

  it('a missing card is reported as a gap, not hidden (enrolled < taught)', async () => {
    await getStationProgressStore().upsert(USER, 'stn-fm01-02-vocab', {
      stationSlug: 'stn-fm01-02-vocab',
      status: 'completed',
      bestScore: 1,
      attemptCount: 5,
    });
    await getVocabSrsStore().enroll(USER, stationWords('stn-fm01-02-vocab').slice(0, 3), 'stn-fm01-02-vocab', NOW);
    const coverage = await countChapterVocabCoverage(USER);
    expect(coverage).toMatchObject({ taught: 4, enrolled: 3 });
    expect(fa.reviewHub.vocabCoverage(coverage.enrolled, coverage.taught)).toContain(
      '۳ واژه از ۴ واژهٔ درس‌داده‌شده‌ات',
    );
  });

  it('the copy never claims «completed chapters» again', () => {
    for (const [a, b] of [
      [4, 4],
      [3, 4],
      [0, 0],
    ] as const)
      expect(fa.reviewHub.vocabCoverage(a, b)).not.toContain('فصل‌های تمام‌شده');
    expect(fa.reviewHub.vocabCoverage(4, 4)).toContain('۴ واژهٔ درس‌داده‌شده‌ات در مرور است');
    expect(fa.reviewHub.vocabCoverageNone).not.toContain('فصل‌های تمام‌شده');
  });
});
