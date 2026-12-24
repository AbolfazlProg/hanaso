// @vitest-environment jsdom
/**
 * CP8 (2026-12-24) — THE TWO-LABEL LAW (واژه/اصطلاح) + the medium-glyph law.
 *
 * The owner's law: the learner sees ONLY واژه / اصطلاح for the word-like
 * legacy cards — «はی یک واژه است، نه عبارت». The authored spacing IS the
 * authoring law: a multi-word expression carries a space
 * (よろしく おねがいします), a single word does not (はい).
 *
 * Also pins the CP8 glyph-weight law statically: every JAPANESE glyph surface
 * in the review cards runs font-medium (500) — font-black (900) survives
 * only on Persian text (meanings, prompts, buttons).
 */
import { describe, expect, it } from 'vitest';

import { CHAPTERS } from '@/modules/curriculum';
import { resolveReviewCard } from '@/modules/fsrs/item-registry';
import {
  categoryOfLegacyItem,
  categoryOfLegacyKind,
  categoryOfRef,
  type ReviewCategory,
} from '@/modules/review/unified-queue';
import { resolveWordDisplayForm } from '@/modules/vocab-srs/word-form';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/* ─────────────────────── §1 — the classification law ─────────────────────── */

describe('the two-label law — every authored expression classifies honestly', () => {
  it('a single-word chrk is a واژه (vocab) — はい is the owner\'s own example', () => {
    expect(categoryOfLegacyItem('chrk-fm01-hai', 'chrk')).toBe('vocab');
    expect(categoryOfLegacyItem('chrk-fm01-iie', 'chrk')).toBe('vocab');
  });

  it('a multi-word chrk is an اصطلاح (idiom)', () => {
    expect(categoryOfLegacyItem('chrk-fm01-yoroshiku', 'chrk')).toBe('idiom');
    expect(categoryOfLegacyItem('chrk-fm01-anokata-donata', 'chrk')).toBe('idiom');
  });

  it('a dialogue line (s-line) browses under اصطلاح — never a third label', () => {
    expect(categoryOfLegacyItem('s-cafe-morning-01-l8', 's-line')).toBe('idiom');
  });

  it('the internal kinds stay internal; unknown kinds stay legacy', () => {
    expect(categoryOfLegacyKind('kn')).toBe('kana');
    expect(categoryOfLegacyKind('w')).toBe('vocab');
    expect(categoryOfLegacyKind('kj-rec')).toBe('kanji');
    expect(categoryOfLegacyKind('gr')).toBe('grammar');
    expect(categoryOfLegacyKind('chrk')).toBe('legacy'); // item-aware ONLY
    expect(categoryOfLegacyItem('chrk-nonexistent-xyz', 'chrk')).toBe('legacy'); // honest fallback
    expect(categoryOfLegacyItem('whatever', 'strange-kind')).toBe('legacy');
  });

  it('categoryOfRef is term-aware for legacy refs', () => {
    expect(categoryOfRef({ kind: 'legacy', id: 'chrk-fm01-hai', slot: 'chrk' })).toBe('vocab');
    expect(categoryOfRef({ kind: 'legacy', id: 'chrk-fm01-yoroshiku', slot: 'chrk' })).toBe('idiom');
    expect(categoryOfRef({ kind: 'legacy', id: 'w-fm01-anokata', slot: 'w' })).toBe('vocab');
  });

  it('the CONTENT AUDIT: every authored expression classifies as واژه or اصطلاح — none unclassified, none «عبارت»', () => {
    let total = 0;
    const seen = new Map<string, ReviewCategory>();
    for (const chapter of CHAPTERS) {
      for (const expression of chapter.expressions ?? []) {
        const itemId = expression.fsrs.chrk;
        const category = categoryOfLegacyItem(itemId, 'chrk');
        expect(['vocab', 'idiom']).toContain(category); // never legacy, never phrases
        // the space law is consistent with the authored term itself
        expect(category).toBe(/\s/.test(expression.ja) ? 'idiom' : 'vocab');
        seen.set(itemId, category);
        total += 1;
      }
    }
    expect(total).toBeGreaterThanOrEqual(7); // the FM01 seven are all classified
    expect(seen.get('chrk-fm01-hai')).toBe('vocab');
    expect(seen.get('chrk-fm01-yoroshiku')).toBe('idiom');
  });
});

/* ───────────────────── §2 — the romaji law (never a substitute) ───────────── */

describe('the romaji law — the Japanese term never renders romaji', () => {
  it('the word-form resolver never returns a Latin form for authored expressions', () => {
    for (const chapter of CHAPTERS) {
      for (const expression of chapter.expressions ?? []) {
        const form = resolveWordDisplayForm(expression.ja, expression.reading, undefined);
        expect(/[A-Za-z]/.test(form.form)).toBe(false); // kana/kanji only
      }
    }
  });

  it('the registry resolves the real Japanese term for a chrk card — not its romaji', () => {
    const card = resolveReviewCard('chrk-fm01-hai', 'chrk');
    expect(card?.term).toBe('はい'); // the term, never "hai"
    expect(/[A-Za-z]/.test(card?.term ?? '')).toBe(false);
  });
});

/* ───────────────────── §3 — the medium-glyph weight law ──────────────────── */

describe('the glyph-weight law — font-medium (500) on every Japanese glyph surface', () => {
  const GLYPH_FILES = [
    'src/components/review-card/vocab-back.tsx',
    'src/components/review-card/kanji-back.tsx',
    'src/components/review-card/grammar-back.tsx',
    'src/components/review-card/idiom-back.tsx',
    'src/components/review-card/writing-stepper.tsx',
    'src/app/review/vocab/vocab-review-runner.tsx',
    'src/app/review/kana/kana-review-runner.tsx',
    'src/app/review/review-runner.tsx',
    'src/app/review/idiom/idiom-review-runner.tsx',
  ];

  it('every glyph file carries font-medium (500) surfaces', () => {
    for (const f of GLYPH_FILES) {
      const content = readFileSync(resolve(process.cwd(), f), 'utf8');
      expect(content, f).toContain('font-medium');
    }
  });

  it('no JaBlock glyph surface keeps font-black (900) in the review cards', () => {
    for (const f of GLYPH_FILES) {
      const content = readFileSync(resolve(process.cwd(), f), 'utf8');
      const jaBlocks = content.match(/<JaBlock[^>]*>/g) ?? [];
      for (const block of jaBlocks) {
        expect(block, f).not.toContain('font-black');
      }
    }
  });

  it('the kana front/back big glyphs and the writing-trace slot run medium', () => {
    const kana = readFileSync(resolve(process.cwd(), 'src/app/review/kana/kana-review-runner.tsx'), 'utf8');
    const bigGlyphs = kana.match(/text-\[\d+px\] font-[a-z]+/g) ?? [];
    expect(bigGlyphs.length).toBeGreaterThanOrEqual(3);
    for (const g of bigGlyphs) expect(g).toBe(g.replace('font-black', 'font-medium')); // all medium
    expect(bigGlyphs.every((g) => g.includes('font-medium'))).toBe(true);
    const stepper = readFileSync(
      resolve(process.cwd(), 'src/components/review-card/writing-stepper.tsx'),
      'utf8',
    );
    expect(stepper).toContain('text-h3 font-medium'); // the trace slot itself
  });
});
