/**
 * REVIEW-STABILITY (owner mission 2026-12-09 §3) — THE CENTRAL WORD-FORM
 * RESOLVER (modules/vocab-srs/word-form.ts).
 *
 * The product's kanji law, pinned:
 *  - a kanji renders in a word ONLY when the learner REALLY completed the
 *    kanji station teaching it (registry learner view — presence in content
 *    is never teaching, opening a station is never completing it);
 *  - the judgment is per kanji inside NATURAL units (runs) — a mixed solid
 *    compound falls back to its kana AS A WHOLE, never an illegal hybrid
 *    («قانونی بودن» — ちゅうごくじん, never ちゅう国人);
 *  - the day-chain: a word learned on day 1 (kana form) shows its kanji on
 *    day 3 WITHOUT any new review item, facet or FSRS change — the resolve
 *    is fresh per request from the SAME item;
 *  - untaught readings ride FURIGANA; taught shape + taught reading renders
 *    clean;
 *  - NO GUESSING: composite readings the model never taught (にほん for
 *    日本), reading drift, or a missing reading fall back to the SAFE kana
 *    form (or the plain term) and REPORT the gap for the content audit.
 */
import { beforeEach, describe, expect, it } from 'vitest';

import { CHAPTER_FIRST_MEETING } from '@/modules/curriculum';
import { resolveVocabSrsCardWithContext } from '@/modules/vocab-srs/resolve';
import { loadVocabLearnerKanji } from '@/modules/vocab-srs/learner-view';
import { resolveWordDisplayForm, wordReadingOf } from '@/modules/vocab-srs/word-form';
import { getStationProgressStore } from '@/lib/poc/stores';

const USER = '01a257ab-1d4e-4a2a-8c1b-000000000001';
const NOW = new Date('2026-12-09T10:00:00.000Z');

/** A synthetic learner view: only the literals in `taught` are completed. */
const taught = (literals: string[]) => ({
  get: (literal: string) => (literals.includes(literal) ? { taught: true, readings: [] as string[] } : undefined),
});

function resetStores() {
  (getStationProgressStore() as unknown as { reset?: () => void }).reset?.();
}

describe('word-form — the kanji law (mission §3)', () => {
  beforeEach(resetStores);

  it('§1 — a purely kana word has exactly one legal form (nothing to resolve)', () => {
    const r = resolveWordDisplayForm('わたし', 'わたし', undefined);
    expect(r.form).toBe('わたし');
    expect(r.kanaOnly).toBe(false); // it IS kana but nothing was substituted
    expect(r.partial).toBe(false);
    expect(r.unresolved).toEqual([]);
  });

  it('§2 — no kanji station completed → the word stays on its own kana form (day 1)', () => {
    const r = resolveWordDisplayForm('イラン人', 'イランじん', undefined);
    expect(r.form).toBe('イランじん');
    expect(r.partial).toBe(true);
    expect(r.kanaOnly).toBe(true);
  });

  it('§3 — THE DAY-CHAIN: the kanji station completed → イランじん becomes イラン人 in the SAME item', () => {
    const r = resolveWordDisplayForm('イラン人', 'イランじん', taught(['人']));
    expect(r.form).toBe('イラン人');
    expect(r.partial).toBe(false);
    // the shape is taught but the WORD reading is not in the taught list yet
    // → the kanji segment rides its furigana (the ruby surfaces render it)
    const kanji = r.segments.find((s) => s.kind === 'kanji');
    expect(kanji?.text).toBe('人');
    expect(kanji?.furigana).toBe('じん');
  });

  it('§4 — taught shape AND taught reading render clean (no furigana)', () => {
    const view = { get: (l: string) => (l === '人' ? { taught: true, readings: ['じん'] } : undefined) };
    const r = resolveWordDisplayForm('イラン人', 'イランじん', view);
    expect(r.form).toBe('イラン人');
    const kanji = r.segments.find((s) => s.kind === 'kanji');
    expect(kanji?.furigana).toBeUndefined();
  });

  it('§5 — a MIXED solid compound never produces an illegal hybrid (国/人 taught, 中 not → whole-run kana)', () => {
    const r = resolveWordDisplayForm('中国人', 'ちゅうごくじん', taught(['国', '人']));
    expect(r.form).toBe('ちゅうごくじん'); // never «ちゅう国人»
    expect(r.partial).toBe(true);
    expect(r.form).not.toContain('国'); // the run fell back AS A WHOLE
  });

  it('§6 — the whole compound taught → the full kanji form', () => {
    const r = resolveWordDisplayForm('中国人', 'ちゅうごくじん', taught(['中', '国', '人']));
    expect(r.form).toBe('中国人');
    expect(r.partial).toBe(false);
  });

  it('§7 — NO GUESSING: the composite reading にほん (日本人) is not in the model → safe kana + reported gap', () => {
    // even a fully-taught 日/本 cannot split にほん — the model never taught it
    const r = resolveWordDisplayForm('日本人', 'にほんじん', taught(['日', '本']));
    expect(r.form).toBe('にほんじん');
    expect(r.kanaOnly).toBe(true);
    expect(r.unresolved.some((g) => g.reason === 'unsegmentable-reading')).toBe(true);
  });

  it('§8 — single kanji words substitute exactly (私 → わたし; あの方 → あのかた)', () => {
    expect(resolveWordDisplayForm('私', 'わたし', undefined).form).toBe('わたし');
    expect(resolveWordDisplayForm('あの方', 'あのかた', undefined).form).toBe('あのかた');
    expect(resolveWordDisplayForm('先生', 'せんせい', taught(['先', '生'])).form).toBe('先生');
  });

  it('§9 — content audit honesty: gaps are reported, never swallowed or guessed around', () => {
    const noReading = resolveWordDisplayForm('靭', '', undefined);
    expect(noReading.form).toBe('靭'); // the only legal form — no fabricated kana
    expect(noReading.unresolved.some((g) => g.reason === 'no-reading')).toBe(true);
  });

  it('§10 — the reading builder honors the furigana DSL (one source with the ruby law)', () => {
    expect(wordReadingOf('中国人', '中国人[ちゅうごくじん]', 'ちゅうごくじん')).toBe('ちゅうごくじん');
    expect(wordReadingOf('イラン人', undefined, 'イランじん')).toBe('イランじん');
  });

  it('§11 — THE REAL CHAIN: completing stn-fm01-23-kanji flips the OLD word card — no new item, no FSRS touch', async () => {
    const progress = getStationProgressStore();
    // day 1: the word entered review as kana (no kanji station yet)
    const before = resolveVocabSrsCardWithContext(
      { wordId: 'voc-iranjin', facet: 'recognition', dueAt: NOW.toISOString(), isFocus: false },
      { learnerKanji: await loadVocabLearnerKanji(USER), now: NOW },
    ).card;
    expect(before.displayTerm).toBe('イランじん');

    // day 2: the learner completes the REAL kanji station (registry truth:
    // 人 and 国 are taught there — stn-fm01-23-kanji)
    const chapter = CHAPTER_FIRST_MEETING;
    expect(chapter.stations.some((s) => s.slug === 'stn-fm01-23-kanji')).toBe(true);
    await progress.upsert(USER, 'stn-fm01-23-kanji', {
      stationSlug: 'stn-fm01-23-kanji',
      status: 'completed',
      bestScore: 1,
      attemptCount: 1,
      currentBlock: null,
      lastActivityAt: NOW.toISOString(),
    });

    // day 3: the SAME review item resolves fresh — the kanji now shows
    const after = resolveVocabSrsCardWithContext(
      { wordId: 'voc-iranjin', facet: 'recognition', dueAt: NOW.toISOString(), isFocus: false },
      { learnerKanji: await loadVocabLearnerKanji(USER), now: NOW },
    ).card;
    expect(after.displayTerm).toBe('イラン人');
    // the canonical term (the content's own shape) is untouched
    expect(after.term).toBe('イラン人');
  });
});
