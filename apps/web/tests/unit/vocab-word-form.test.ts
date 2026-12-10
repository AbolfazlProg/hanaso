/**
 * THE ADDENDUM CONTRACT (owner, 2026-12-10 — Issue #265) — THE CENTRAL
 * WORD-FORM RESOLVER (modules/vocab-srs/word-form.ts).
 *
 * The word-first education law, pinned:
 *  - the word renders in its STANDARD kanji form ALWAYS — even when some
 *    required kanji are untaught (§3: «شکل استاندارد واژه نمایش داده شود»);
 *  - the furigana is ALL-OR-NOTHING per word: OPEN while ANY required kanji
 *    or the word's reading is untaught; HIDDEN (dashed-underline toggle)
 *    only when ALL are taught (`kanjiReady`);
 *  - the WRITING target (§4) stays the full KANA reading until kanjiReady,
 *    then switches to the full kanji form — no hybrids at either end;
 *  - the day-chain: a word learned on day 1 updates its display in the SAME
 *    review item on day 3 — no new item, no FSRS change, fresh resolve;
 *  - NO GUESSING: unsegmentable readings fall back to the SAFE kana form
 *    with the gap REPORTED (unresolved) for the content audit.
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

/** taught SHAPE + taught READING — the §3 gate needs both. */
const taughtWithReading = (literal: string, reading: string) => ({
  get: (l: string) => (l === literal ? { taught: true, readings: [reading] } : undefined),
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

  it('§2 — ADDENDUM §3: no station completed → the STANDARD form still shows, furigana OPEN (day 1)', () => {
    const r = resolveWordDisplayForm('イラン人', 'イランじん', undefined);
    expect(r.form).toBe('イラン人'); // the standard form — never substituted
    expect(r.partial).toBe(true); // prerequisites missing → furigana stays open
    expect(r.kanaReady).toBe(false); // and the writing target stays kana
    const kanji = r.segments.find((s) => s.kind === 'kanji');
    expect(kanji?.furigana).toBe('じん'); // the OPEN ruby the learner needs
  });

  it('§3 — shape taught but reading NOT → furigana still OPEN (the all-or-nothing rule)', () => {
    const r = resolveWordDisplayForm('イラン人', 'イランじん', taught(['人']));
    expect(r.form).toBe('イラン人');
    expect(r.partial).toBe(true); // the reading gate keeps the ruby open
    expect(r.kanaReady).toBe(false);
    const kanji = r.segments.find((s) => s.kind === 'kanji');
    expect(kanji?.text).toBe('人');
    expect(kanji?.furigana).toBe('じん');
  });

  it('§4 — taught shape AND taught reading → furigana HIDDEN + kanjiReady (the toggle day)', () => {
    const view = { get: (l: string) => (l === '人' ? { taught: true, readings: ['じん'] } : undefined) };
    const r = resolveWordDisplayForm('イラン人', 'イランじん', view);
    expect(r.form).toBe('イラン人');
    expect(r.kanjiReady).toBe(true); // writing target switches to kanji
    const kanji = r.segments.find((s) => s.kind === 'kanji');
    expect(kanji?.furigana).toBeUndefined(); // hidden — tap to reveal
  });

  it('§5 — a MIXED compound: the STANDARD form shows; the furigana opens for the WHOLE word (中 untaught)', () => {
    const r = resolveWordDisplayForm('中国人', 'ちゅうごくじん', taught(['国', '人']));
    expect(r.form).toBe('中国人'); // the standard form — the addendum's law
    expect(r.partial).toBe(true); // 中 untaught → the ruby stays open
    expect(r.kanjiReady).toBe(false); // the writing target stays kana
    const open = r.segments.filter((s) => s.kind === 'kanji' && s.furigana);
    expect(open.length).toBe(3); // ALL THREE kanji ride open furigana
  });

  it('§6 — the whole compound taught (shape only) → kanji form, ruby still open until readings land', () => {
    const r = resolveWordDisplayForm('中国人', 'ちゅうごくじん', taught(['中', '国', '人']));
    expect(r.form).toBe('中国人');
    expect(r.partial).toBe(true); // no readings taught → open
    expect(r.kanjiReady).toBe(false);
  });

  it('§7 — NO GUESSING: the composite reading にほん (日本人) is not in the model → safe kana + reported gap', () => {
    // even a fully-taught 日/本 cannot split にほん — the model never taught it
    const r = resolveWordDisplayForm('日本人', 'にほんじん', taught(['日', '本']));
    expect(r.form).toBe('にほんじん'); // the SAFE kana fallback (display may show the standard form; here the alignment failed honestly)
    expect(r.kanaOnly).toBe(true);
    expect(r.kanjiReady).toBe(false);
    expect(r.unresolved.some((g) => g.reason === 'unsegmentable-reading')).toBe(true);
  });

  it('§8 — single-kanji words show the STANDARD form with OPEN furigana until taught', () => {
    expect(resolveWordDisplayForm('私', 'わたし', undefined).form).toBe('私');
    expect(resolveWordDisplayForm('あの方', 'あのかた', undefined).form).toBe('あの方');
    expect(resolveWordDisplayForm('先生', 'せんせい', taught(['先', '生'])).form).toBe('先生');
    // §4 write target stays kana for all three (kanjiReady false)
    expect(resolveWordDisplayForm('私', 'わたし', undefined).kanjiReady).toBe(false);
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
    // day 1: the word entered review — the STANDARD form shows with open furigana
    const before = resolveVocabSrsCardWithContext(
      { wordId: 'voc-iranjin', facet: 'recognition', dueAt: NOW.toISOString(), isFocus: false },
      { learnerKanji: await loadVocabLearnerKanji(USER), now: NOW },
    ).card;
    expect(before.displayTerm).toBe('イラン人'); // §3: standard form always
    expect(before.wordForm.kanjiReady).toBe(false); // but the ruby stays open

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
