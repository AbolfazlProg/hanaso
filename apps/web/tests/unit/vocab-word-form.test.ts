/**
 * THE WORD-DISPLAY LAW (pre-release fix 2026-12-19 — the RESTORED original
 * contract, owner order): modules/vocab-srs/word-form.ts (server) +
 * modules/curriculum/knowledge/word-display.ts (the pure law) +
 * components/patterns/word-form-text.tsx (the shared renderer).
 *
 * The law, pinned:
 *  - a word whose kanji are not ALL taught renders on its FULL KANA reading
 *    (the whole word — 中国人 with 中 untaught renders ちゅうごくじん, never a
 *    kanji/kana hybrid);
 *  - the day the LAST required kanji's station completes, the word flips to
 *    its STANDARD kanji form — the same review item, no FSRS touch;
 *  - the furigana is HIDDEN BY DEFAULT; one tap on the word toggles the ruby
 *    (per-kanji readings) on and off;
 *  - the criterion is the per-learner TEACHING view (completed kanji
 *    stations only) — never the word's own FSRS mastery;
 *  - the stricter `kanjiReady` gate (every kanji + the exhibited reading
 *    taught) stays the WRITING target's own decision;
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

function resetStores() {
  (getStationProgressStore() as unknown as { reset?: () => void }).reset?.();
}

describe('word-form — the RESTORED display law (owner order 2026-12-19)', () => {
  beforeEach(resetStores);

  it('§1 — a purely kana word has exactly one legal form (nothing to resolve)', () => {
    const r = resolveWordDisplayForm('わたし', 'わたし', undefined);
    expect(r.form).toBe('わたし');
    expect(r.kanaOnly).toBe(false); // it IS kana but nothing was substituted
    expect(r.partial).toBe(false);
    expect(r.unresolved).toEqual([]);
  });

  it('§2 — no station completed → the WHOLE word renders on its KANA reading (day 1)', () => {
    const r = resolveWordDisplayForm('イラン人', 'イランじん', undefined);
    expect(r.form).toBe('イランじん'); // the kana form — the untaught kanji never displays
    expect(r.kanaOnly).toBe(true);
    expect(r.partial).toBe(true);
    expect(r.kanjiReady).toBe(false); // the writing target stays kana too
    expect(r.segments).toEqual([{ text: 'イランじん', kind: 'kana' }]); // one whole-word kana run
  });

  it('§3 — ANY untaught kanji keeps the WHOLE word on kana (中 untaught, 国+人 taught)', () => {
    const r = resolveWordDisplayForm('中国人', 'ちゅうごくじん', taught(['国', '人']));
    expect(r.form).toBe('ちゅうごくじん'); // never a kanji/kana hybrid
    expect(r.kanaOnly).toBe(true);
    expect(r.partial).toBe(true);
    expect(r.kanjiReady).toBe(false);
  });

  it('§4 — EVERY kanji taught → the STANDARD kanji form returns (the flip day)', () => {
    const r = resolveWordDisplayForm('イラン人', 'イランじん', taught(['人']));
    expect(r.form).toBe('イラン人'); // the display gate is the TEACHING state
    expect(r.kanaOnly).toBe(false);
    expect(r.partial).toBe(true); // the reading is not exhibited yet…
    expect(r.kanjiReady).toBe(false); // …so the WRITING target stays kana
    const kanji = r.segments.find((s) => s.kind === 'kanji');
    expect(kanji?.text).toBe('人');
    expect(kanji?.reading).toBe('じん'); // the tap-to-show ruby payload
  });

  it('§5 — every kanji AND every exhibited reading taught → kanjiReady (the writing flip)', () => {
    const view = { get: (l: string) => (l === '人' ? { taught: true, readings: ['じん'] } : undefined) };
    const r = resolveWordDisplayForm('イラン人', 'イランじん', view);
    expect(r.form).toBe('イラン人');
    expect(r.kanjiReady).toBe(true); // the writing target switches to kanji
    expect(r.partial).toBe(false);
  });

  it('§6 — the whole compound taught (shape only) → the kanji form; readings still gate the writing', () => {
    const r = resolveWordDisplayForm('中国人', 'ちゅうごくじん', taught(['中', '国', '人']));
    expect(r.form).toBe('中国人');
    expect(r.kanaOnly).toBe(false);
    expect(r.partial).toBe(true); // no readings taught
    expect(r.kanjiReady).toBe(false);
  });

  it('§7 — NO GUESSING: the composite reading にほん (日本人) is not in the model → safe kana + reported gap', () => {
    // even a fully-taught 日/本 cannot split にほん — the model never taught it
    const r = resolveWordDisplayForm('日本人', 'にほんじん', taught(['日', '本']));
    expect(r.form).toBe('にほんじん'); // the SAFE kana fallback
    expect(r.kanaOnly).toBe(true);
    expect(r.kanjiReady).toBe(false);
    expect(r.unresolved.some((g) => g.reason === 'unsegmentable-reading')).toBe(true);
  });

  it('§8 — single-kanji words stay kana until their kanji is taught, kanji after', () => {
    expect(resolveWordDisplayForm('私', 'わたし', undefined).form).toBe('わたし'); // kana day 1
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
    // day 1: the word entered review — the KANA form shows (人 not taught yet)
    const before = resolveVocabSrsCardWithContext(
      { wordId: 'voc-iranjin', facet: 'recognition', dueAt: NOW.toISOString(), isFocus: false },
      { learnerKanji: await loadVocabLearnerKanji(USER), now: NOW },
    ).card;
    expect(before.displayTerm).toBe('イランじん'); // the restored kana display
    expect(before.wordForm.kanjiReady).toBe(false);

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

    // day 3: the SAME review item resolves fresh — the kanji form now shows
    const after = resolveVocabSrsCardWithContext(
      { wordId: 'voc-iranjin', facet: 'recognition', dueAt: NOW.toISOString(), isFocus: false },
      { learnerKanji: await loadVocabLearnerKanji(USER), now: NOW },
    ).card;
    expect(after.displayTerm).toBe('イラン人'); // the flip — same item, no FSRS touch
    // the canonical term (the content's own shape) is untouched
    expect(after.term).toBe('イラン人');
  });
});
