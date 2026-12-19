/**
 * ROOT-FIX (owner mission 2026-12-08 §۲) — the controlled, idempotent
 * enrollment backfill.
 *
 * The owner completed the vocab section of chapter 2 (first-meeting-01) —
 * the LIVE enrollment path works (8 words in vocab_srs_cards, event
 * `fsrs_cards_enrolled engine=VOCAB-SRS count=8`); the gap was completions
 * that predate the vocab-srs build. These tests pin:
 *  1. completing a vocab station (backfill path) enrolls EXACTLY the words
 *     its vocab-card blocks teach (chapter 2: stn-fm01-02-vocab = 8 words;
 *     stn-fm01-11-vocab2 = 3 words; 11 total per the Learning source);
 *  2. a station merely ENTERED (in progress) enrolls NOTHING — completed
 *     only;
 *  3. words seen in dialogue/examples without a vocab-card block never
 *     enroll;
 *  4. re-running (and the live completion re-firing) is idempotent — no
 *     duplicate cards, no schedule resets;
 *  5. stations the current content no longer knows are skipped honestly.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { backfillReviewEnrollments } from '@/modules/review/backfill';
import { CHAPTERS } from '@/modules/curriculum';
import { getStationProgressStore, getVocabSrsStore, getKanaSrsStore, getIdiomSrsStore } from '@/lib/poc/stores';

const USER = '01a2126a-d5a7-7476-a126-4af97cf80bc2';
const NOW = new Date('2026-12-08T10:00:00.000Z');

function resetStores() {
  for (const s of [getStationProgressStore(), getVocabSrsStore(), getKanaSrsStore(), getIdiomSrsStore()]) {
    (s as unknown as { reset?: () => void }).reset?.();
  }
}

/** The chapter-2 vocab inventory per station, from the REAL content. */
function fm01StationWords(slug: string): string[] {
  const chapter = CHAPTERS.find((c) => c.slug === 'first-meeting-01')!;
  const station = chapter.stations.find((s) => s.slug === slug) as
    { blocks: Array<{ kind: string; wordId?: string }> } | undefined;
  return (station?.blocks ?? []).flatMap((b) => (b.kind === 'vocab-card' && b.wordId ? [b.wordId] : []));
}

describe('vocab backfill (mission §۲ — ورود خودکار و Backfill)', () => {
  beforeEach(resetStores);

  it('chapter-2 content reality: 02-vocab teaches 4 words, 11-vocab2 teaches 1 (11 across all vocab stations)', () => {
    const v1 = fm01StationWords('stn-fm01-02-vocab');
    const v2 = fm01StationWords('stn-fm01-11-vocab2');
    const all = [
      ...fm01StationWords('stn-fm01-02-vocab'),
      ...fm01StationWords('stn-fm01-nationality'),
      ...fm01StationWords('stn-fm01-11-vocab2'),
      ...fm01StationWords('stn-fm01-asking-person'),
      ...fm01StationWords('stn-fm01-origin-words'),
    ];
    expect(v1).toHaveLength(4);
    expect(v2).toHaveLength(1);
    expect(new Set(all).size).toBe(11);
    expect(v1).toContain('voc-watashi');
    expect(v2).toContain('voc-kankokujin');
  });

  it('a COMPLETED vocab station backfills exactly its taught words', async () => {
    const progress = getStationProgressStore();
    await progress.upsert(USER, 'stn-fm01-02-vocab', {
      stationSlug: 'stn-fm01-02-vocab',
      status: 'completed',
      bestScore: null,
      attemptCount: 1,
    });
    const outcome = await backfillReviewEnrollments(USER, NOW);
    const store = getVocabSrsStore();
    const cards = await store.listCards(USER);
    expect(cards.map((c) => c.wordId).sort()).toEqual(fm01StationWords('stn-fm01-02-vocab').sort());
    expect(outcome.vocabEnrolled).toHaveLength(4);
    expect(outcome.completedWithCards).toBe(1);
  });

  it('an in-progress station teaches nothing yet — no enrollment', async () => {
    const progress = getStationProgressStore();
    await progress.upsert(USER, 'stn-fm01-11-vocab2', {
      stationSlug: 'stn-fm01-11-vocab2',
      status: 'in_progress',
      bestScore: null,
      attemptCount: 1,
    });
    const outcome = await backfillReviewEnrollments(USER, NOW);
    expect(outcome.vocabEnrolled).toEqual([]);
    expect((await getVocabSrsStore().listCards(USER)).length).toBe(0);
  });

  it('double-run is idempotent — no duplicate cards, existing schedules untouched', async () => {
    const progress = getStationProgressStore();
    await progress.upsert(USER, 'stn-fm01-02-vocab', {
      stationSlug: 'stn-fm01-02-vocab',
      status: 'completed',
      bestScore: null,
      attemptCount: 1,
    });
    const first = await backfillReviewEnrollments(USER, NOW);
    expect(first.vocabEnrolled).toHaveLength(4);

    // the learner then grades a facet (a real schedule exists)
    const store = getVocabSrsStore();
    await store.submit(
      USER,
      { wordId: 'voc-watashi', facet: 'recognition', rating: 'good', clientReviewId: 'r1' },
      NOW,
    );

    const second = await backfillReviewEnrollments(USER, NOW);
    expect(second.vocabEnrolled).toEqual([]);
    expect(second.vocabAlready).toBe(4);
    const cards = await store.listCards(USER);
    expect(cards).toHaveLength(4);
    // the graded facet's schedule SURVIVED the backfill (never reset)
    const watashi = cards.find((c) => c.wordId === 'voc-watashi')!;
    expect(watashi.card.reps).toBe(1);
    expect(watashi.card.state).toBeGreaterThanOrEqual(1);
    expect(watashi.facetStats.recognition!.timesSeen).toBe(1);
  });

  it('the live completion and the backfill agree — enroll is the same idempotent path', async () => {
    const store = getVocabSrsStore();
    // the station IS completed in this scenario (isolated per test — the row
    // must be seeded here, nothing leaks from the previous test anymore)
    await getStationProgressStore().upsert(USER, 'stn-fm01-02-vocab', {
      stationSlug: 'stn-fm01-02-vocab',
      status: 'completed',
      bestScore: null,
      attemptCount: 1,
    });
    // the live path enrolls at completion…
    await store.enroll(USER, fm01StationWords('stn-fm01-02-vocab'), 'stn-fm01-02-vocab', NOW);
    // …then the backfill runs (e.g. first hub visit after deploy)
    const outcome = await backfillReviewEnrollments(USER, NOW);
    expect(outcome.vocabEnrolled).toEqual([]);
    expect(outcome.vocabAlready).toBe(4);
    expect((await store.listCards(USER)).length).toBe(4);
  });

  it('stations the current content no longer knows are skipped, honestly', async () => {
    const progress = getStationProgressStore();
    await progress.upsert(USER, 'stn-gone-99-ghost', {
      stationSlug: 'stn-gone-99-ghost',
      status: 'completed',
      bestScore: null,
      attemptCount: 1,
    });
    const outcome = await backfillReviewEnrollments(USER, NOW);
    expect(outcome.skippedUnknownStations).toContain('stn-gone-99-ghost');
  });

  it('the kana twin backfills too (station kana-card blocks)', async () => {
    const progress = getStationProgressStore();
    await progress.upsert(USER, 'stn-fm01-02-vocab', {
      stationSlug: 'stn-fm01-02-vocab',
      status: 'completed',
      bestScore: null,
      attemptCount: 1,
    });
    await backfillReviewEnrollments(USER, NOW);
    // a vocab station carries no kana-card blocks — the kana store stays
    // untouched (honesty: nothing invented, nothing guessed).
    expect((await getKanaSrsStore().listCards(USER)).length).toBe(0);
  });
});

describe('idiom backfill (IDIOM-REVIEW 2026-12-19 — a completed idiom station enrolls its three targets)', () => {
  beforeEach(resetStores);

  it('a COMPLETED idiom station backfills exactly its idiom targets, idempotently', async () => {
    const progress = getStationProgressStore();
    await progress.upsert(USER, 'stn-fm01-opt-idioms', {
      stationSlug: 'stn-fm01-opt-idioms',
      status: 'completed',
      bestScore: null,
      attemptCount: 1,
    });
    const first = await backfillReviewEnrollments(USER, NOW);
    const store = getIdiomSrsStore();
    const cards = await store.listCards(USER);
    expect(cards.map((c) => c.idiomId).sort()).toEqual(['idi-isseki-nichou', 'idi-nanakorobi-yaoki', 'idi-neko-no-te']);
    expect(first.idiomEnrolled).toHaveLength(3);
    expect(first.idiomAlready).toBe(0);
    // idempotent — a second run reports everything as already, no duplicates
    const second = await backfillReviewEnrollments(USER, NOW);
    expect(second.idiomEnrolled).toEqual([]);
    expect(second.idiomAlready).toBe(3);
    expect((await store.listCards(USER)).map((c) => c.idiomId).sort()).toEqual(cards.map((c) => c.idiomId).sort());
  });
});
