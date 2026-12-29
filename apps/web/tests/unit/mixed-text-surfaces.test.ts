/**
 * FINAL-QUALITY CP-3 — the mixed-direction surfaces law (structural).
 *
 * The owner's early-lesson complaint: lines that mix Persian with Japanese or
 * Latin scramble («این کانا چه صدایی دارد؟» next to AはBです prompts, wrap-up
 * lines, drill notes). The product already HAS one engine for this
 * (lib/bidi-runs.ts rendered by MixedFaJaText / SmartMixedFaJaText) — the bug
 * was the surfaces that still rendered authored mixed strings RAW. This spec
 * pins every one of those surfaces to the engine so a regression cannot
 * silently reintroduce raw mixed text.
 */
import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { segmentForDisplay } from '@/lib/bidi-runs';

function src(relative: string): string {
  return readFileSync(`src/${relative}`, 'utf8');
}

describe('CP-3 — the early-lesson mixed-text surfaces render through the engine', () => {
  it('the exercise PROMPT (authored Persian with Japanese fragments) is never raw', () => {
    const s = src('components/curriculum/exercise-session.tsx');
    // a RAW JSX child (>{ex.promptFa}<) is forbidden — the engine form
    // (text={ex.promptFa}) is the only legal occurrence
    expect(s).not.toMatch(/>\s*\{ex\.promptFa\}\s*</);
    // LEARNER-QA L3-0041: the prompt still goes through the engine — now with
    // the authored blank normalised to the one blank glyph.
    expect(s).toContain('<SmartMixedFaJaText text={displayBlank(ex.promptFa)} />');
    expect(s).toContain('<SmartMixedFaJaText text={feedback.reveal} />');
  });

  it("the station walk's authored titles/bodies/notes render through MixedFaJaText", () => {
    const s = src('components/curriculum/station-runner.tsx');
    for (const field of [
      'text={block.titleFa}',
      'text={block.bodyFa}',
      'text={block.instructionsFa}',
      'text={block.honestyLabelFa}',
      'text={item}',
    ]) {
      expect(s, field).toContain(`<MixedFaJaText ${field} />`);
    }
    // the listening-task body too (station copy first, global fallback second)
    expect(s).toContain('text={block.bodyFa ?? fa.curriculum.listeningTaskBody}');
  });

  it("the cards' authored Persian notes render through MixedFaJaText", () => {
    expect(src('components/curriculum/kana-card.tsx')).toContain('<MixedFaJaText text={confusableNoteFa} />');
    expect(src('components/curriculum/idiom-card.tsx')).toContain('<MixedFaJaText text={noteFa} />');
    expect(src('components/curriculum/kanji-card.tsx')).toContain('<SmartMixedFaJaText text={noteFa} />');
  });

  it('the engine itself still isolates a real lesson line (the run law)', () => {
    // the real fm01 v3 prompt: Persian framing around a Japanese fragment
    const parts = segmentForDisplay('この جمله چه می‌گوید؟');
    const ltr = parts.filter((p) => p.dir === 'ltr');
    expect(ltr.length).toBeGreaterThan(0);
    expect(ltr.every((p) => p.lang === 'ja')).toBe(true);
  });
});
