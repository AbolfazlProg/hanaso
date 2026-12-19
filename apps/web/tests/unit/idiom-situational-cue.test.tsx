// @vitest-environment jsdom
/**
 * IDIOM SITUATIONAL-CUE LAW (pre-release completion 2026-12-19).
 *
 * The Meaning → Japanese facet's prompt must be a real SITUATION the learner
 * is placed in (with a production question) — never a bare short translation.
 * Pinned at every layer:
 *  - the CONTENT (the three shipped idioms author situational cues);
 *  - the PUBLISHED validator (curriculum/validation.ts IDIOM-DOSSIER rejects
 *    short / question-less / bare-equivalent / leaking cues);
 *  - the DRAFT validator (lesson-engine L-DOMAIN — same law);
 *  - the CONTRACT (R18 in content-contract);
 *  - the BACK renders the category (Idiom / Proverb / Yojijukugo) + the
 *    essentials (expression+reading, meaning, literal, usage, one example)
 *    with NO inner scroll need.
 */
import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';

import { CHAPTER_FIRST_MEETING, type Chapter } from '@/modules/curriculum';
import { validateChapter } from '@/modules/curriculum/validation';
import { LEVELS_BY_CODE } from '@/modules/curriculum/content/levels';
import { IdiomBack } from '@/components/review-card/idiom-back';
import { resolveIdiomSrsCard } from '@/modules/idiom-srs/resolve';
import { IDIOM_SRS_MODE_LABELS_FA } from '@/modules/idiom-srs/scheduler';
import { fa } from '@/messages/fa';

const level = LEVELS_BY_CODE[CHAPTER_FIRST_MEETING.levelCode]!;

function chapterWithIdiomPrompt(promptFa: string): Chapter {
  const chapter: Chapter = structuredClone(CHAPTER_FIRST_MEETING);
  chapter.idioms![0]!.review!.meaningToJa.promptFa = promptFa;
  return chapter;
}

describe('the situational Meaning → Japanese cue (pre-release 2026-12-19)', () => {
  it('the three SHIPPED idioms author real situations with production questions', () => {
    for (const i of CHAPTER_FIRST_MEETING.idioms!) {
      const cue = i.review!.meaningToJa.promptFa;
      expect(cue.trim().length, `${i.id}: the cue must be a situation (≥40 chars)`).toBeGreaterThanOrEqual(40);
      expect(cue, `${i.id}: the cue must invite production`).toContain('؟');
      expect(cue.trim() === i.meaningFa.trim(), `${i.id}: not a bare translation`).toBe(false);
      expect(cue.trim() === (i.persianEquivalentFa ?? cue).trim(), `${i.id}: not the bare equivalent`).toBe(false);
    }
  });

  it('the PUBLISHED validator REJECTS a short ambiguous cue', () => {
    const v = validateChapter(chapterWithIdiomPrompt('با یک کار دو هدف؛ کدام اصطلاح؟'), level);
    expect(v.some((x) => x.rule.includes('IDIOM-DOSSIER') && x.message.includes('too short/ambiguous'))).toBe(true);
  });

  it('the PUBLISHED validator REJECTS a cue without a production question', () => {
    const v = validateChapter(
      chapterWithIdiomPrompt(
        'می‌خواهی بگویی با انجام یک کار به دو نتیجهٔ مثبت رسیده‌ای و عبارت ژاپنی مناسب را به کار ببری.',
      ),
      level,
    );
    expect(v.some((x) => x.rule.includes('IDIOM-DOSSIER') && x.message.includes('question (؟)'))).toBe(true);
  });

  it('the PUBLISHED validator REJECTS a bare-translation cue', () => {
    const i = CHAPTER_FIRST_MEETING.idioms![0]!;
    const v = validateChapter(chapterWithIdiomPrompt(i.meaningFa), level);
    expect(v.some((x) => x.rule.includes('IDIOM-DOSSIER') && x.message.includes('bare translation'))).toBe(true);
  });

  it('the PUBLISHED validator still ACCEPTS the shipped chapter (the real cues pass)', () => {
    expect(validateChapter(CHAPTER_FIRST_MEETING, level)).toEqual([]);
  });

  it('the BACK renders the category + the essentials for BOTH faces', () => {
    const card = resolveIdiomSrsCard('idi-isseki-nichou', 'ja-meaning', { now: new Date() });
    const html = renderToString(<IdiomBack card={card} faceLabel={IDIOM_SRS_MODE_LABELS_FA['ja-meaning']} />);
    expect(html).toContain(fa.idiomReview.categoryFa.yojijukugo); // the category chip
    expect(html).toContain('一石二鳥'); // the expression
    expect(html).toContain('いっせきにちょう'); // the full reading
    expect(html).toContain('با یک تیر دو نشان زدن'); // the Persian equivalent
    expect(html).toContain('یک سنگ، دو پرنده'); // the literal meaning
    expect(html).toContain('موقعیت کاربرد'); // the usage section
    expect(html).toContain('کافهٔ جدید'); // ONE natural example rides the reference block
  });
});
