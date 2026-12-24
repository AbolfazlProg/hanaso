/**
 * CP8 (READABILITY + TAXONOMY, 2026-12-24):
 *
 *  1. THE GLYPH WEIGHT LAW: the big Japanese glyph/term elements render at
 *     MEDIUM (500) — the DD-084 Black (900) poster weight blurred strokes
 *     together at display sizes (the owner's report). Persian typography
 *     keeps its own laws; this spec pins that no Black(900) remains on the
 *     glyph fronts/backs of every review surface and the learn glyphs.
 *  2. THE LEARNER-VISIBLE TAXONOMY: واژه and اصطلاح ONLY — the internal
 *     kinds (chrk / s-line) never surface as a third «عبارت» category:
 *     they map to vocab everywhere (queue, stats), the hub has no phrases
 *     door, the library has no phrases tab, and はい lands in واژگان.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { categoryOfLegacyKind, REVIEW_CATEGORY_DOORS } from '@/modules/review/unified-queue';
import { LIBRARY_TABS } from '@/modules/review/library-categories';
import { REVIEW_TEMPLATES } from '@/modules/fsrs/review-contract';

function walkGlyphSurfaces(): Array<[string, string]> {
  const files = [
    'src/app/review/vocab/vocab-review-runner.tsx',
    'src/app/review/kana/kana-review-runner.tsx',
    'src/app/review/kanji/kanji-review-runner.tsx',
    'src/app/review/idiom/idiom-review-runner.tsx',
    'src/app/review/grammar/grammar-review-runner.tsx',
    'src/app/review/review-runner.tsx',
    'src/components/review-card/vocab-back.tsx',
    'src/components/review-card/kanji-back.tsx',
    'src/components/review-card/grammar-back.tsx',
    'src/components/review-card/idiom-back.tsx',
    'src/components/review-card/writing-stepper.tsx',
    'src/components/curriculum/kanji-card.tsx',
    'src/components/curriculum/name-katakana.tsx',
  ];
  return files.map((f) => [f, readFileSync(f, 'utf8')] as [string, string]);
}

describe('CP8 — the glyph weight law (Medium, never Black)', () => {
  it('no font-black remains on any JAPANESE glyph element (Persian keeps its own laws)', () => {
    /* the Persian headings/meanings may stay Black (Vazirmatn 900 — not the
     * report); only the JP glyph elements (JaBlock / lang="ja" rows) must be
     * Medium. A line carrying font-black AND a JP element marker is the bug. */
    const offenders: string[] = [];
    for (const [file, src] of walkGlyphSurfaces()) {
      for (const line of src.split('\n')) {
        if (/font-black/.test(line) && (/<JaBlock/.test(line) || /lang="ja"/.test(line))) {
          offenders.push(`${file}: ${line.trim().slice(0, 60)}`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it('the big glyph elements carry font-medium', () => {
    /* spot-proof the three surfaces the owner named: the vocab term front,
     * the kanji glyph back, and the kana glyph front */
    const vocab = readFileSync('src/app/review/vocab/vocab-review-runner.tsx', 'utf8');
    expect(vocab).toMatch(/font-medium leading-tight/);
    const kanjiBack = readFileSync('src/components/review-card/kanji-back.tsx', 'utf8');
    expect(kanjiBack).toMatch(/text-h1 font-medium/);
    const kanaFront = readFileSync('src/app/review/kana/kana-review-runner.tsx', 'utf8');
    expect(kanaFront).toMatch(/font-medium leading-none/);
  });
});

describe('CP8 — the learner-visible taxonomy (واژه and اصطلاح only)', () => {
  it('the internal practical-word kinds map to vocab — はい is a WORD', () => {
    expect(categoryOfLegacyKind('chrk')).toBe('vocab');
    expect(categoryOfLegacyKind('s-line')).toBe('vocab');
    /* the kinds stay internal — the taxonomy the learner sees is the
     * category, and it has no third word family */
    expect(['vocab', 'idiom']).toContain(categoryOfLegacyKind('chrk'));
  });

  it('the library has NO phrases tab — the practical words live in واژگان', () => {
    expect(LIBRARY_TABS.map((t) => t.key)).not.toContain('phrases');
    expect(LIBRARY_TABS.map((t) => t.key)).toEqual(['kana', 'vocab', 'kanji', 'grammar', 'idiom']);
  });

  it('the chrk review template never labels itself «عبارت» to the learner', () => {
    expect(REVIEW_TEMPLATES.chrk.typeFa).not.toContain('عبارت');
    expect(REVIEW_TEMPLATES.chrk.typeFa).toContain('واژه');
  });

  it('the hub copy carries no «عبارت» learner category', () => {
    const hub = readFileSync('src/app/review/page.tsx', 'utf8');
    expect(hub).not.toContain('مرور عبارت');
    expect(hub).not.toContain('phrasesLead');
  });

  it('the offline prepare UI offers no «عبارت‌ها» filter (chrk rides واژگان)', () => {
    const setup = readFileSync('src/app/review/offline-setup.tsx', 'utf8');
    expect(setup).not.toContain("{ value: 'phrases'");
    /* the five honest doors + all — and nothing else */
    const optionValues = [...setup.matchAll(/\{ value: '([a-z-]+)', label:/g)].map((m) => m[1]);
    expect(optionValues).toEqual(['all', 'kana', 'vocab', 'kanji', 'grammar', 'idiom']);
  });

  it('the retired /review/phrases route is a 308 to /review/vocab', () => {
    const page = readFileSync('src/app/review/phrases/page.tsx', 'utf8');
    expect(page).toMatch(/permanentRedirect/);
    expect(page).toMatch(/\/review\/vocab/);
    expect(page).not.toMatch(/filter="phrases"/);
  });

  it('the all-runner badge knows no «عبارت» branch', () => {
    const runner = readFileSync('src/app/review/all/all-review-runner.tsx', 'utf8');
    expect(runner).not.toMatch(/c === 'phrases'/);
    expect(runner).not.toContain("'عبارت'");
  });

  it('the doors list has no phrases door (REVIEW_CATEGORY_DOORS)', () => {
    expect(REVIEW_CATEGORY_DOORS).not.toContain('phrases');
    expect(REVIEW_CATEGORY_DOORS).toEqual(['kana', 'vocab', 'kanji', 'grammar', 'idiom']);
  });

  it('the message catalog carries no dead «عبارت‌ها» keys', () => {
    const fa = readFileSync('src/messages/fa.ts', 'utf8');
    expect(fa).not.toContain('phrasesLead:');
    expect(fa).not.toContain('tabPhrases:');
  });
});

describe('CP8 — the romaji law (never in the kana/kanji display position)', () => {
  /* The Japanese glyph/term/reading position is ALWAYS Japanese. Romaji is
   * (a) an AUXILIARY row (micro/caption/small/body/lead — never a hero
   * size, never inside a JaBlock), (b) a QUESTION for production/writing
   * dimensions (the sound to produce), or (c) the ANSWER of a
   * sound-recognition card (the romaji IS the sound being asked for).
   * It NEVER replaces a kana/kanji display. */
  const ROMAJI_SURFACES = [
    'src/app/review/review-runner.tsx',
    'src/app/review/kana/kana-review-runner.tsx',
    'src/app/review/vocab/vocab-review-runner.tsx',
    'src/app/review/kanji/kanji-review-runner.tsx',
    'src/app/review/grammar/grammar-review-runner.tsx',
    'src/app/review/idiom/idiom-review-runner.tsx',
    'src/components/review-card/vocab-back.tsx',
    'src/components/review-card/kanji-back.tsx',
    'src/components/review-card/writing-stepper.tsx',
    'src/components/curriculum/word-pronunciation.tsx',
  ];

  it('no surface renders a romaji value inside a JaBlock (the JP display element)', () => {
    const offenders: string[] = [];
    for (const file of ROMAJI_SURFACES) {
      const src = readFileSync(file, 'utf8');
      for (const line of src.split('\n')) {
        if (/JaBlock/.test(line) && /romaji/i.test(line)) offenders.push(`${file}: ${line.trim().slice(0, 60)}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('no romaji row carries a display glyph size (hero/h1/h2/h3/word-hero/glyph tokens)', () => {
    const forbidden =
      /text-hero-ja|text-h1|text-h2|text-h3|text-word-hero|text-glyph-(hero|display)|text-\[\d+px\]/;
    const offenders: string[] = [];
    for (const file of ROMAJI_SURFACES) {
      const lines = readFileSync(file, 'utf8').split('\n');
      lines.forEach((line, i) => {
        /* only lines that RENDER a romaji value — not comments, props
         * names, type refs (a type string like promptFa={card.romaji}
         * is a question surface, still checked below). */
        if (!/\{(?:card\.)?romaji\}|promptFa=\{card\.romaji\}/.test(line)) return;
        const window = lines.slice(Math.max(0, i - 2), i + 3).join('\n');
        if (forbidden.test(window)) offenders.push(`${file}:${i + 1}: ${line.trim().slice(0, 60)}`);
      });
    }
    expect(offenders).toEqual([]);
  });

  it('the shared pronunciation component renders the KANA reading first — romaji is the companion', () => {
    const src = readFileSync('src/components/curriculum/word-pronunciation.tsx', 'utf8');
    expect(src).toMatch(/\{readingKana\} · \{romaji\}/);
    /* aux size, never the display size */
    expect(src).toMatch(/text-body text-ink-soft/);
  });

  it('the kana answer row keeps the GLYPH primary — romaji is the helper column', () => {
    const src = readFileSync('src/app/review/kana/kana-review-runner.tsx', 'utf8');
    /* the glyph rides the JaBlock at 40/48px; romaji sits beside it in the
     * small helper column (text-lead, a body size) */
    expect(src).toMatch(/JaBlock className="text-\[40px\] font-medium leading-none sm:text-\[48px\]"\>\{card\.glyph\}/);
    expect(src).toMatch(/text-lead font-bold text-ink" dir="ltr">\s*\{card\.romaji\}/);
  });

  it('the vocab back renders romaji as the micro auxiliary row (text-micro, font-mono)', () => {
    const src = readFileSync('src/components/review-card/vocab-back.tsx', 'utf8');
    expect(src).toMatch(/font-mono text-micro text-ink-faint" data-vocab-back="romaji"/);
    /* and the READING stays Japanese: the kana reading is the primary row */
    expect(src).toMatch(/data-vocab-back="kana-reading"/);
  });
});
