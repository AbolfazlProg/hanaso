/**
 * ROOT-FIX §7 (Issue #247) — THE COUNTERS' ROOT CAUSE, reproduced and closed.
 *
 * The owner's report: «Review All و Home تعداد ۲۴ نوبت نشان می‌دهند،
 * درحالی‌که کاربر فقط یک ایستگاه تکمیل کرده است. در صفحه‌ی واژگان نیز عدد
 * دیگری دیده می‌شود.» The reproduction, pinned here:
 *
 *  1. `listChapterCards` builds a legacy w + s PAIR for EVERY chapter word —
 *     completing stn-fm01-02-vocab (8 words) enrolled 8 vocab-srs cards AND
 *     16 legacy rows → totalDue = 24 (Home/Review All) while the vocab page
 *     showed 8. THE DOUBLE-ENROLLMENT.
 *  2. New station completions enroll NO legacy w/s anymore (the station
 *     route's filter — asserted here against the real chapter descriptors).
 *  3. The one-time migration carries existing legacy w/s rows into vocab-srs
 *     (progress preserved) and retires them ('w-migrated'/'s-migrated').
 *  4. Retired rows never count and never serve — listDue/countDue/listCards/
 *     listDueWithSchedule all exclude them (the pre-fix code counted retired
 *     rows FOREVER, including the kana migration's own output).
 *  5. After the migration: ONE number everywhere — totalDue == the vocab
 *     queue count == the Review All queue length.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { CHAPTER_FIRST_MEETING } from '@/modules/curriculum';
import { listChapterCards } from '@/modules/fsrs/integration';
import { isRetiredKind } from '@/modules/fsrs/review-store';
import { getFsrsReviewStore, getVocabSrsStore } from '@/lib/poc/stores';
import { resolveReviewStats } from '@/modules/review/stats';
import { buildVocabSrsQueue } from '@/modules/vocab-srs/scheduler';
import { buildReviewAllQueue } from '@/modules/review/all-queue';
import { resetLegacyWordIdMapForTests } from '@/modules/vocab-srs/store';

const USER = '01a2126a-d5a7-7476-a126-4af97cf80bc2';
const NOW = new Date('2026-12-10T10:00:00.000Z');

/** the 8 words stn-fm01-02-vocab teaches (the owner's completed station). */
const STATION = 'stn-fm01-02-vocab';
const WORD_IDS = [
  'voc-watashi',
  'voc-san',
  'voc-nihonjin',
  'voc-chuugokujin',
  'voc-daigaku',
  'voc-sensee',
  'voc-anokata',
  'voc-iranjin',
];
const STATION_WORD_ITEMS = WORD_IDS.flatMap((id) => [`w-fm01-${id.slice(4)}`, `s-fm01-${id.slice(4)}`]);

function resetStores() {
  for (const s of [getFsrsReviewStore(), getVocabSrsStore()]) {
    (s as unknown as { reset?: () => void }).reset?.();
  }
  resetLegacyWordIdMapForTests();
}

describe('§7-1 — the trap, documented: the legacy w/s pair per word', () => {
  it('stn-fm01-02-vocab carries 4 w + 4 s legacy descriptors (the pre-fix double-enrollment source)', () => {
    const stationCards = listChapterCards(CHAPTER_FIRST_MEETING).filter((c) => c.enrollStationSlug === STATION);
    const w = stationCards.filter((c) => c.kind === 'w');
    const s = stationCards.filter((c) => c.kind === 's');
    expect(w.length).toBe(4);
    expect(s.length).toBe(4);
    // 8 vocab-srs + 8 legacy = 16 due turns
    expect(WORD_IDS.length + w.length + s.length).toBe(16);
  });

  it("the station route's filter law — word w/s items never enroll into the legacy deck again", () => {
    const stationCards = listChapterCards(CHAPTER_FIRST_MEETING).filter(
      (c) => c.enrollStationSlug === STATION && c.kind !== 'w' && c.kind !== 's',
    );
    expect(stationCards).toEqual([]); // the vocab station's legacy word cards: ZERO
    // the law keeps everything with no vocab-srs twin (grammar station keeps its gr card)
    const grammarCards = listChapterCards(CHAPTER_FIRST_MEETING).filter(
      (c) => c.enrollStationSlug === 'stn-fm01-03-grammar-desu' && c.kind !== 'w' && c.kind !== 's',
    );
    expect(grammarCards.length).toBe(1); // gr-fm01-desu-identity stays
  });
});

describe('§7-2 — migrateLegacyWordCards (the one-time carry + retirement)', () => {
  beforeEach(resetStores);

  it('the unified queue closes the 24; migration retires the legacy rows', async () => {
    const legacy = getFsrsReviewStore();
    const vocab = getVocabSrsStore();

    // the pre-fix state: the completion enrolled 8 vocab cards AND 16 legacy rows
    await vocab.enroll(USER, WORD_IDS, STATION, NOW);
    await legacy.enroll(
      USER,
      STATION_WORD_ITEMS.map((itemId) => ({
        itemId,
        kind: itemId.startsWith('w-') ? 'w' : 's',
        wave: 1 as const,
        enrollStationSlug: STATION,
      })),
      NOW,
    );

    const before = await resolveReviewStats(USER, NOW);
    /* ADAPTIVE-SCHEDULER (Issue #251): the coverage entry materializes every
     * VALID facet per word — the real number is read from the cards, never
     * hardcoded: the ROOT-FIX invariant under test is the LEGACY
     * DOUBLE-COUNT (16 phantom rows on top of the real due set), not a
     * pinned facet count. */
    const vocabCards = await vocab.listCards(USER);
    /* ONE QUEUE LAW (2026-12-14): one entry per word — 8 due words = 8
     * queue entries (the method is not a turn). */
    const realVocabDue = vocabCards.reduce((a, c) => a + buildVocabSrsQueue([c], NOW, 50).length, 0);
    expect(realVocabDue).toBe(8);
    expect(before.vocab.dueTurns).toBe(realVocabDue);
    /* REVIEW-WRITING §3 (2026-12-13): the ONE unified queue de-dupes the
     * legacy w/s rows against the live vocab-srs words — the phantom 16 never
     * reach any counter, even before the migration retires them. The owner's
     * «۲۴» is gone by construction; the primary count is the 8 words. */
    expect(before.legacy.dueTurns).toBe(0);
    expect(before.totalDue).toBe(WORD_IDS.length); // ← 8 primary words, not 24
    expect(before.totalDueTurns).toBe(realVocabDue);

    // the fix runs (backfillReviewEnrollments does exactly this call)
    const outcome = await vocab.migrateLegacyWordCards(USER, NOW);
    expect(outcome.migrated).toEqual([]); // vocab cards already served the words
    expect(outcome.retiredOnly.length).toBe(16); // all 16 legacy rows retired
    expect(outcome.skipped).toEqual([]);

    const after = await resolveReviewStats(USER, NOW);
    expect(after.legacy.dueTurns).toBe(0);
    expect(after.totalDue).toBe(WORD_IDS.length); // ← ONE number: 8 primary words
    expect(after.totalDueTurns).toBe(realVocabDue); // the method slots remain the queue's unit

    // the Review All queue serves the method slots (its own contract); the
    // stats counter stays PRIMARY — the two numbers are different units.
    const queue = await buildReviewAllQueue(USER, NOW);
    expect(queue.length).toBe(realVocabDue);
    expect(queue.every((e) => e.kind === 'vocab')).toBe(true);

    // the legacy queue no longer serves the retired rows
    const legacyDue = await legacy.listDue(USER, NOW, 50);
    expect(legacyDue).toEqual([]);
    const legacyCount = await legacy.countDue(USER, NOW);
    expect(legacyCount).toBe(0);
  });

  it('a legacy row for a word with NO vocab card carries its progress into vocab-srs', async () => {
    const legacy = getFsrsReviewStore();
    const vocab = getVocabSrsStore();
    const due = new Date(NOW.getTime() - 3600_000); // one hour overdue
    await legacy.enroll(
      USER,
      [
        { itemId: 'w-fm01-watashi', kind: 'w', wave: 1 as const, enrollStationSlug: STATION },
        { itemId: 's-fm01-watashi', kind: 's', wave: 1 as const, enrollStationSlug: STATION },
      ],
      due,
    );

    const outcome = await vocab.migrateLegacyWordCards(USER, NOW);
    expect(outcome.migrated).toEqual(['voc-watashi']); // the w row carried the schedule
    expect(outcome.retiredOnly).toEqual(['voc-watashi']); // the s row retired only

    const cards = await vocab.listCards(USER);
    expect(cards.length).toBe(1);
    expect(cards[0]!.wordId).toBe('voc-watashi');
    // progress preserved, never reset — the carried recognition due is the legacy one
    expect(cards[0]!.card.due.getTime()).toBe(due.getTime());

    // idempotent: a second run is a full no-op (retired rows never re-migrate)
    const again = await vocab.migrateLegacyWordCards(USER, NOW);
    expect(again.migrated).toEqual([]);
    expect(again.retiredOnly).toEqual([]);
    expect((await vocab.listCards(USER)).length).toBe(1);
  });
});

describe('§7-3 — retired rows never count, never serve (the store-level law)', () => {
  beforeEach(resetStores);

  it('listDue / countDue / listCards / listDueWithSchedule all exclude retired kinds', async () => {
    expect(isRetiredKind('kn-migrated')).toBe(true);
    expect(isRetiredKind('w-migrated')).toBe(true);
    expect(isRetiredKind('s-migrated')).toBe(true);
    expect(isRetiredKind('w')).toBe(false);
    expect(isRetiredKind('gr')).toBe(false);

    const legacy = getFsrsReviewStore();
    await legacy.enroll(
      USER,
      [
        { itemId: 'w-fm01-watashi', kind: 'w', wave: 1 as const, enrollStationSlug: STATION },
        { itemId: 'gr-fm01-desu-identity', kind: 'gr', wave: 1 as const, enrollStationSlug: STATION },
      ],
      NOW,
    );
    await getVocabSrsStore().migrateLegacyWordCards(USER, NOW); // retires the w row

    expect((await legacy.listDue(USER, NOW, 50)).map((d) => d.itemId)).toEqual(['gr-fm01-desu-identity']);
    expect(await legacy.countDue(USER, NOW)).toBe(1);
    expect((await legacy.listCards(USER)).map((c) => c.itemId)).toEqual(['gr-fm01-desu-identity']);
    expect((await legacy.listDueWithSchedule(USER, NOW, 50)).map((d) => d.itemId)).toEqual(['gr-fm01-desu-identity']);
  });
});
