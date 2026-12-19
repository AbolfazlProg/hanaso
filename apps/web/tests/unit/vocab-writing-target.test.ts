/**
 * THE WRITING TARGET under the ADDENDUM CONTRACT (2026-12-10 — Issue #265 §4).
 *
 * Pinned here:
 *  1. the target is the full KANA reading until EVERY required kanji AND the
 *     word's reading are taught (kanjiReady) — then the full standard KANJI
 *     form, in the SAME review item (no re-enrollment, no FSRS change);
 *  2. no hybrids at either end — the target is always a WHOLE word form;
 *  3. every kanji unit is flagged kind:'kanji' so no surface ever displays
 *     its glyph on the front;
 *  4. non-writable symbols (〜 and friends) never become writing units;
 *  5. §7 — kanaForm is the safe kana display form the recognition/speaking
 *     fronts fall back to when the learner turns kanji display off.
 */
import { describe, expect, it } from 'vitest';

import { resolveVocabSrsCardWithContext } from '@/modules/vocab-srs/resolve';
import { splitWritingUnits } from '@/modules/vocab-srs/resolve';

const NOW = new Date('2026-12-09T10:00:00.000Z');

/** A minimal learner view: only these literals count as really-taught. */
function taught(literals: string[], readings: string[] = []) {
  return {
    get: (l: string) => (literals.includes(l) ? { taught: true, readings } : undefined),
  };
}

const resolveWriting = (wordId: string, learner?: unknown) =>
  resolveVocabSrsCardWithContext(
    { wordId, facet: 'writing', dueAt: NOW.toISOString(), isFocus: false },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    { learnerKanji: learner as any, now: NOW },
  ).card;

describe('splitWritingUnits — Japanese-correct units (existing contract, unchanged)', () => {
  it('yōon and dakuten behave', () => {
    expect(splitWritingUnits('きゃ')).toEqual(['きゃ']);
    expect(splitWritingUnits('だいがく')).toEqual(['だ', 'い', 'が', 'く']);
  });
  it('kanji are per-character units', () => {
    expect(splitWritingUnits('中国人')).toEqual(['中', '国', '人']);
  });
});

describe('the WRITING target — systemic kanji by real station completion (§۳)', () => {
  it('an untaught compound writes its kana reading (with yōon as ONE unit)', () => {
    const card = resolveWriting('voc-chuugokujin');
    expect(card.writingUnits?.map((u) => u.char)).toEqual(['ちゅ', 'う', 'ご', 'く', 'じ', 'ん']);
    expect(card.writingUnits?.every((u) => u.kind === 'kana')).toBe(true);
  });

  it('the completed station day (shapes AND readings) → the SAME item writes kanji', () => {
    // all three kanji taught AND each one's word reading taught → kanjiReady
    const view = {
      get: (l: string) =>
        l === '中'
          ? { taught: true, readings: ['ちゅう'] }
          : l === '国'
            ? { taught: true, readings: ['こく', 'ごく'] } // base + the rendaku form the alignment picks
            : l === '人'
              ? { taught: true, readings: ['じん'] }
              : undefined,
    };
    const card = resolveWriting('voc-chuugokujin', view);
    expect(card.writingUnits?.map((u) => u.char)).toEqual(['中', '国', '人']);
    expect(card.writingUnits?.every((u) => u.kind === 'kanji')).toBe(true);
    expect(card.displayTerm).toBe('中国人');
  });

  it('§4 — a partially-taught compound writes its KANA target (no hybrid, no kanji)', () => {
    const card = resolveWriting('voc-chuugokujin', taught(['国', '人']));
    expect(card.writingUnits?.map((u) => u.char)).toEqual(['ちゅ', 'う', 'ご', 'く', 'じ', 'ん']);
    expect(card.writingUnits?.every((u) => u.kind === 'kana')).toBe(true);
    expect(card.writingUnits?.some((u) => u.char === '国')).toBe(false);
    // the DISPLAY follows the SAME law (restored 2026-12-19): 中 untaught →
    // the whole word stays on its kana form (display ≠ writing target only
    // when a reading is still unexhibited)
    expect(card.displayTerm).toBe('ちゅうごくじん');
  });

  it('§4 — shape taught but reading NOT → the target STAYS kana (イラン人)', () => {
    const card = resolveWriting('voc-iranjin', taught(['人']));
    const units = card.writingUnits?.map((u) => u.char) ?? [];
    expect(units).toEqual(['イ', 'ラ', 'ン', 'じ', 'ん']); // kana target
    expect(card.writingUnits?.every((u) => u.kind === 'kana')).toBe(true);
  });

  it('§4 — a kana-only word NEVER enters the kanji path (kanjiReady trivially true)', () => {
    const card = resolveWriting('voc-san');
    expect(card.writingUnits?.every((u) => u.kind === 'kana')).toBe(true);
    expect(card.displayTerm).toBe('〜さん');
  });

  it('non-writable symbols never become writing units (〜さん)', () => {
    const card = resolveWriting('voc-san');
    const units = card.writingUnits?.map((u) => u.char) ?? [];
    expect(units).not.toContain('〜');
    expect(units).toEqual(['さ', 'ん']);
  });

  it('kanaForm is the safe kana form for the §7 fallback (never an untaught kanji)', () => {
    const untaught = resolveWriting('voc-chuugokujin');
    expect(untaught.kanaForm).toBe('ちゅうごくじん');
    const taughtAll = resolveWriting('voc-chuugokujin', taught(['中', '国', '人']));
    expect(taughtAll.displayTerm).toBe('中国人'); // §3: the standard form
    expect(taughtAll.kanaForm).toBe('ちゅうごくじん'); // the OFF-state shape
  });

  it('recognition cards: displayTerm follows the restored law (kana until every kanji is taught)', () => {
    const card = resolveVocabSrsCardWithContext(
      { wordId: 'voc-chuugokujin', facet: 'recognition', dueAt: NOW.toISOString(), isFocus: false },
      { now: NOW },
    ).card;
    expect(card.kanaForm).toBe('ちゅうごくじん');
    expect(card.displayTerm).toBe('ちゅうごくじん'); // no kanji taught → the kana form
    const taughtAll = resolveVocabSrsCardWithContext(
      { wordId: 'voc-chuugokujin', facet: 'recognition', dueAt: NOW.toISOString(), isFocus: false },
      {
        now: NOW,
        learnerKanji: {
          get: (l: string) => (['中', '国', '人'].includes(l) ? { taught: true, readings: [] } : undefined),
        },
      },
    ).card;
    expect(taughtAll.displayTerm).toBe('中国人'); // every kanji taught → the standard form
  });
});
