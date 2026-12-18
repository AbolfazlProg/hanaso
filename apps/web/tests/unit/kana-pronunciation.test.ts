/**
 * WRITING-UX §5 — the Persian pronunciation AID (kana → Persian reading).
 *
 * The scheme is deterministic and documented in the module — pinned here so
 * the aid can never silently change on the card: long-vowel absorption (the
 * Persian convention), the っ gemination beat, the 〜/punctuation skip, and
 * the per-syllable o-damma distinction (کو = ku vs کُو = ko).
 */
import { describe, expect, it } from 'vitest';

import { kanaPersianPronunciation } from '@/modules/vocab-srs/pronunciation';

describe('kanaPersianPronunciation — the back card reading aid', () => {
  it('わたし → واتاشی', () => {
    expect(kanaPersianPronunciation('わたし')).toBe('واتاشی');
  });

  it('にほんじん → نیهونژین', () => {
    expect(kanaPersianPronunciation('にほんじん')).toBe('نیهونژین');
  });

  it('long う absorbs into a و tail (Persian convention): ちゅうごくじん → چوگوکوژین', () => {
    expect(kanaPersianPronunciation('ちゅうごくじん')).toBe('چوگوکوژین');
  });

  it('とうきょう → توکیو (both う absorb)', () => {
    expect(kanaPersianPronunciation('とうきょう')).toBe('توکیو');
  });

  it('だいがく → دایگاکو (the い diphthong keeps ای)', () => {
    expect(kanaPersianPronunciation('だいがく')).toBe('دایگاکو');
  });

  it('せんせい → سِنسِی', () => {
    expect(kanaPersianPronunciation('せんせい')).toBe('سِنسِی');
  });

  it('katakana イラン → ایران', () => {
    expect(kanaPersianPronunciation('イラン')).toBe('ایران');
  });

  it('〜さん → سان (the tilde is not a sound)', () => {
    expect(kanaPersianPronunciation('〜さん')).toBe('سان');
  });

  it('っ is the gemination beat: きって → کیت‌تِ', () => {
    expect(kanaPersianPronunciation('きって')).toBe('کیت\u200cتِ');
  });

  it('unknown glyphs skip silently — never a fabricated sound', () => {
    expect(kanaPersianPronunciation('xyzあ')).toBe('آ');
  });

  it('empty reading → empty aid', () => {
    expect(kanaPersianPronunciation('')).toBe('');
  });
});
