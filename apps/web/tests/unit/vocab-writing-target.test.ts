/**
 * WRITING-UX (owner mission 2026-12-09 §2ج + §۳) — THE WRITING TARGET.
 *
 * Pinned here:
 *  1. the write target comes from the LEARNER'S LEGAL FORM (the central
 *     word-form resolver), never from the raw reading — a completed kanji
 *     station automatically turns the writing units kanji (same item, no
 *     re-enrollment, no FSRS change);
 *  2. the run law holds for WRITING too — a partially-taught solid compound
 *     falls back to its kana AS A WHOLE (never an illegal hybrid to write);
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

  it('the completed station day → the SAME item writes kanji (no FSRS change anywhere)', () => {
    const card = resolveWriting('voc-chuugokujin', taught(['中', '国', '人']));
    expect(card.writingUnits?.map((u) => u.char)).toEqual(['中', '国', '人']);
    expect(card.writingUnits?.every((u) => u.kind === 'kanji')).toBe(true);
    // displayTerm follows the same law — write-what-you-see consistency
    expect(card.displayTerm).toBe('中国人');
  });

  it('a MIXED solid compound never asks for an illegal hybrid to write', () => {
    const card = resolveWriting('voc-chuugokujin', taught(['国', '人']));
    expect(card.writingUnits?.map((u) => u.char)).toEqual(['ちゅ', 'う', 'ご', 'く', 'じ', 'ん']);
    expect(card.writingUnits?.every((u) => u.kind === 'kana')).toBe(true);
    expect(card.writingUnits?.some((u) => u.char === '国')).toBe(false);
  });

  it('kanji separated by literal kana judge independently (イラン人)', () => {
    const card = resolveWriting('voc-iranjin', taught(['人']));
    const units = card.writingUnits?.map((u) => u.char) ?? [];
    expect(units).toEqual(['イ', 'ラ', 'ン', '人']);
    expect(card.writingUnits?.at(-1)?.kind).toBe('kanji');
    expect(card.writingUnits?.at(0)?.kind).toBe('kana');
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
    expect(taughtAll.displayTerm).toBe('中国人');
    expect(taughtAll.kanaForm).toBe('ちゅうごくじん'); // the OFF-state shape
  });

  it('recognition cards carry the same forms (the §7 runner choice is honest)', () => {
    const card = resolveVocabSrsCardWithContext(
      { wordId: 'voc-chuugokujin', facet: 'recognition', dueAt: NOW.toISOString(), isFocus: false },
      { now: NOW },
    ).card;
    expect(card.kanaForm).toBe('ちゅうごくじん');
    expect(card.displayTerm).toBe('ちゅうごくじん'); // untaught → kana everywhere
  });
});
