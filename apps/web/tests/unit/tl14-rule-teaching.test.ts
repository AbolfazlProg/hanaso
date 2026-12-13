/**
 * HANASO — TASK-LEARNING-14 rule-teaching content gates.
 *
 * The golden rule made mechanical: «no question or example may depend on
 * untaught knowledge». These tests prove the six TL-14 gates CATCH violations
 * (mutation fixtures over the real chapters — each mutation is a bug that
 * shipped in TL-13 and must never ship again) and that the rewritten slide
 * decks satisfy the structural contracts on the real data.
 *
 * 2026-12 rebuild: the rule decks were re-homed per the boundary contract —
 * long-vowel/sokuon/chōonpu/ん stay in kana-foundation-01 (15/16/28/08), the
 * dakuten/handakuten/yōon/foreign RULES now open kana-expansion-01
 * (kxp-02/07/09/24). The fixtures follow the rules to their new homes.
 */
import { describe, expect, it } from 'vitest';
import { getChapter } from '@/modules/curriculum/content';
import { LEVELS_BY_CODE } from '@/modules/curriculum/content/levels';
import { validateChapter } from '@/modules/curriculum/validation';
import { toClientStation } from '@/modules/curriculum/client-transport';
import type { Chapter, Station } from '@/modules/curriculum/types';

const chapter = getChapter('kana-foundation-01')!;
const level = LEVELS_BY_CODE[chapter.levelCode]!;
const kxp = getChapter('kana-expansion-01')!;

function stationBySlug(slug: string): Station {
  const s = chapter.stations.find((x) => x.slug === slug) ?? kxp.stations.find((x) => x.slug === slug);
  if (!s) throw new Error(`station ${slug} missing`);
  return s;
}

/** Deep-mutated copy of the real chapter (the real one stays untouched). */
function mutatedChapter(fn: (ch: Chapter) => void): Chapter {
  const copy = structuredClone(chapter);
  fn(copy);
  return copy;
}

function mutatedKxp(fn: (ch: Chapter) => void): Chapter {
  const copy = structuredClone(kxp);
  fn(copy);
  return copy;
}

function violationsOf(ch: Chapter): string[] {
  return validateChapter(ch, level).map((v) => `${v.rule} :: ${v.message}`);
}

describe('TL-14 gates — the golden rule is mechanical (mutation fixtures)', () => {
  it('GLYPH-BUDGET: an untaught glyph in a slide word is rejected', () => {
    const v = violationsOf(
      mutatedChapter((ch) => {
        const lv = ch.stations.find((s) => s.slug === 'stn-kana-15-long-vowel')!;
        const step = lv.blocks.find((b) => b.id === 'blk-stn-kana-15-long-vowel-step-ie');
        if (step?.kind !== 'rule-step' || !step.word) throw new Error('fixture block missing');
        step.word.ja = 'いぬ'; // ぬ is taught at 08-hira-n — but いぬ needs no mark; use a katakana probe
        step.word.ja = 'アサ'; // ア is taught at 18-kata-vowels — AFTER the long-vowel station
      }),
    );
    expect(v.some((x) => x.includes('GLYPH-BUDGET') && x.includes('ア'))).toBe(true);
  });

  it('GLYPH-BUDGET: an untaught glyph in an exercise OPTION is rejected (audit U1)', () => {
    const v = violationsOf(
      mutatedChapter((ch) => {
        const ex = ch.exercises['ex-kana-h4-warm-1']!;
        if (!ex.options) throw new Error('no options');
        ex.options[2]!.label = 'ア'; // katakana is taught at 18 — untaught at the long-vowel station
      }),
    );
    expect(v.some((x) => x.includes('GLYPH-BUDGET') && x.includes('opt'))).toBe(true);
  });

  it('GLYPH-BUDGET: a rule mark before its teaching unit is rejected (chōonpu at the sokuon station)', () => {
    const v = violationsOf(
      mutatedChapter((ch) => {
        const so = ch.stations.find((s) => s.slug === 'stn-kana-16-sokuon')!;
        const step = so.blocks.find((b) => b.id === 'blk-stn-kana-16-sokuon-step-zasshi');
        if (step?.kind !== 'rule-step' || !step.word) throw new Error('fixture block missing');
        step.word.ja = 'ざっしー'; // ー belongs to 28-choonpu — the sokuon station is order 16
      }),
    );
    expect(v.some((x) => x.includes('GLYPH-BUDGET') && x.includes('choonpu'))).toBe(true);
  });

  it('GLYPH-BUDGET: a plus-chapter mark in the foundation chapter is rejected (the boundary contract)', () => {
    const v = violationsOf(
      mutatedChapter((ch) => {
        const ha = ch.stations.find((s) => s.slug === 'stn-kana-10-hira-ha')!;
        const reading = ha.blocks.find((b) => b.id === 'blk-stn-kana-10-hira-ha-reading');
        if (reading?.kind !== 'example-set') throw new Error('fixture block missing');
        reading.examples.push({
          id: 'rd-stn-kana-10-hira-ha-boundary-mut',
          role: 'reading',
          ja: 'かばん',
          reading: 'کابان',
          fa: 'کیف',
          whyFa: 'mutation fixture — ば is an expansion-chapter form',
        });
      }),
    );
    expect(v.some((x) => x.includes('GLYPH-BUDGET') && x.includes('dakuten') && x.includes('boundary-mut'))).toBe(true);
  });

  it('GLYPH-BUDGET: the REAL chapter is clean (every kana surface legal)', () => {
    const v = violationsOf(chapter);
    expect(v.filter((x) => x.includes('GLYPH-BUDGET'))).toEqual([]);
  });

  it('TRANSCRIPT-CONSISTENT: two readings of one word are rejected (audit Q1)', () => {
    const v = violationsOf(
      mutatedChapter((ch) => {
        const lv = ch.stations.find((s) => s.slug === 'stn-kana-15-long-vowel')!;
        const contrast = lv.blocks.find((b) => b.id === 'blk-stn-kana-15-long-vowel-contrast-ie');
        if (contrast?.kind !== 'rule-contrast') throw new Error('fixture block missing');
        contrast.a.readingFa = 'خوانش دیگر'; // いえ already reads «ایه» in the step slide
      }),
    );
    expect(v.some((x) => x.includes('TRANSCRIPT-CONSISTENT') && x.includes('いえ'))).toBe(true);
  });

  /*
   * TASK-HANASO-20 (BUG-003): the shipped きょう contradiction — three teaching
   * blocks + promptJaReading said «کیو» while the ONLY accepted decode answer
   * was «کیوو» (answer-as-taught = wrong). The gate now compares the correct
   * OPTION LABEL with every taught reading, so this class can never ship again.
   * The yōon compound lives in the expansion chapter now (kxp-09).
   */
  it('TRANSCRIPT-CONSISTENT: a decode option label disagreeing with the taught reading is rejected (BUG-003)', () => {
    const v = violationsOf(
      mutatedKxp((ch) => {
        const ex = ch.exercises['ex-kana-h6-dec-3']!;
        // flip the taught reading to the OLD contradictory value
        if (ex.promptJaReading === undefined) throw new Error('fixture exercise missing');
        ex.promptJaReading = 'کیو'; // taught/canonical now says کیوو elsewhere + option says کیوو
      }),
    );
    expect(
      v.some((x) => x.includes('TRANSCRIPT-CONSISTENT') && x.includes('きょう') && x.includes('ex-kana-h6-dec-3')),
    ).toBe(true);
  });

  it('TRANSCRIPT-CONSISTENT: the correct-option label of a decode is itself a compared reading (BUG-003, direct)', () => {
    const v = violationsOf(
      mutatedKxp((ch) => {
        const ex = ch.exercises['ex-kana-h6-dec-3']!;
        if (!ex.options) throw new Error('no options');
        // swap the correct option label to a DIFFERENT reading — the exercise
        // key now disagrees with the taught reading of きょう (کیوو)
        const correct = ex.options.find((o) => o.id === ex.correctOptionId);
        if (!correct) throw new Error('no correct option');
        correct.label = '«کیو»';
      }),
    );
    expect(v.some((x) => x.includes('TRANSCRIPT-CONSISTENT') && x.includes('きょう'))).toBe(true);
  });

  /*
   * TASK-HANASO-21 (BUG-009): the two-alternative (2AFC) shape is RETIRED —
   * every rule-listening pair now carries a THIRD option from its documented
   * error family (chance guess 50% → 33%). The conversion test flips: a
   * 3-option pair is the SHIPPED shape; a 4-option pair (and a 1-option one)
   * stays rejected — the gate still bounds the shape.
   */
  it('RULE-LISTENING-SHAPE: a 4-option rule-listening pair is rejected (HANASO-21/BUG-009 bounds)', () => {
    const v = violationsOf(
      mutatedChapter((ch) => {
        const ex = ch.exercises['ex-kana-h4-lis-1']!;
        if (!ex.options) throw new Error('no options');
        ex.options.push({ id: 'd', label: 'いいええ' });
      }),
    );
    expect(v.some((x) => x.includes('MCQ-THREE') && x.includes('ex-kana-h4-lis-1'))).toBe(true);
  });

  it('RULE-LISTENING-SHAPE: the shipped 3-option pairs validate (the third is from the documented error family)', () => {
    const v = violationsOf(mutatedChapter(() => {}));
    expect(v.some((x) => x.includes('MCQ-THREE') && x.includes('lis'))).toBe(false);
  });

  /*
   * TASK-HANASO-20 (PHASE 3.6) — DERIVED-GLYPH-SHOWN mutation fixtures: the
   * audit's untaught-form findings must be mechanically reproducible. Each
   * mutation re-creates a PRE-fix content shape by deleting the introduction
   * block/cards this branch relies on; the gate must then flag the exact
   * findings. (The derived banks live in kana-expansion-01 now — boundary
   * contract — so the fixtures mutate THAT chapter.)
   */
  it('DERIVED-GLYPH-SHOWN: deleting the katakana-derived cards flags their word uses (audit items 10/11)', () => {
    const v = violationsOf(
      mutatedKxp((ch) => {
        const za = ch.stations.find((s) => s.slug === 'stn-kxp-15-kata-za')!;
        za.blocks = za.blocks.filter(
          (b) =>
            !(('kanaId' in b && String(b.kanaId).startsWith('kata-z')) || ('kanaId' in b && b.kanaId === 'kata-ji')),
        );
      }),
    );
    // the ザ-row derived forms used later (options/prompts/examples) must be flagged
    expect(v.some((x) => x.includes('DERIVED-GLYPH-SHOWN') && x.includes('derived form ジ'))).toBe(true);
    expect(v.some((x) => x.includes('DERIVED-GLYPH-SHOWN') && x.includes('derived form ゼ'))).toBe(true);
  });

  it('DERIVED-GLYPH-SHOWN: deleting the バ-derived cards flags ビ/ブ uses (audit items 7-9)', () => {
    const v = violationsOf(
      mutatedKxp((ch) => {
        const ba = ch.stations.find((s) => s.slug === 'stn-kxp-17-kata-ba')!;
        ba.blocks = ba.blocks.filter((b) => !('kanaId' in b && String(b.kanaId).startsWith('kata-b')));
      }),
    );
    expect(v.some((x) => x.includes('DERIVED-GLYPH-SHOWN') && x.includes('derived form ビ'))).toBe(true);
    expect(v.some((x) => x.includes('DERIVED-GLYPH-SHOWN') && x.includes('derived form ブ'))).toBe(true);
    expect(v.some((x) => x.includes('DERIVED-GLYPH-SHOWN') && x.includes('derived form ボ'))).toBe(true);
  });

  it('DERIVED-GLYPH-SHOWN: deleting the ぱ cards flags ぴ/ぷ/ぺ uses (audit items 4/5)', () => {
    const v = violationsOf(
      mutatedKxp((ch) => {
        const pa = ch.stations.find((s) => s.slug === 'stn-kxp-07-hira-pa')!;
        pa.blocks = pa.blocks.filter((b) => !('kanaId' in b && String(b.kanaId).startsWith('hira-p')));
      }),
    );
    expect(v.some((x) => x.includes('DERIVED-GLYPH-SHOWN') && x.includes('derived form ぴ'))).toBe(true);
    expect(v.some((x) => x.includes('DERIVED-GLYPH-SHOWN') && x.includes('derived form ぷ'))).toBe(true);
  });

  it('DERIVED-GLYPH-SHOWN: a foreign-small use before the foreign station is flagged (BUG-005 regression)', () => {
    const v = violationsOf(
      mutatedKxp((ch) => {
        // simulate the pre-fix shape: a foreign-combo example BEFORE the
        // kxp-24 foreign station's own introduction blocks
        const ga = ch.stations.find((s) => s.slug === 'stn-kxp-03-hira-ga')!;
        const reading = ga.blocks.find((b) => b.id === 'blk-stn-kana-k6-reading');
        const vessel = reading ?? ga.blocks.find((b) => b.kind === 'example-set');
        if (vessel?.kind !== 'example-set') throw new Error('fixture example-set missing');
        vessel.examples.push({
          id: 'rd-stn-kxp-foreign-mut',
          role: 'reading',
          ja: 'ファイル',
          reading: 'فایل',
          fa: 'فایل',
          whyFa: 'mutation fixture',
        });
      }),
    );
    expect(
      v.some((x) => x.includes('DERIVED-GLYPH-SHOWN') && x.includes('derived form ァ') && x.includes('foreign-mut')),
    ).toBe(true);
  });

  it('DERIVED-GLYPH-SHOWN: the REAL chapters are clean (positive fixture — all audit findings fixed)', () => {
    expect(violationsOf(chapter).filter((x) => x.includes('DERIVED-GLYPH-SHOWN'))).toEqual([]);
    expect(violationsOf(kxp).filter((x) => x.includes('DERIVED-GLYPH-SHOWN'))).toEqual([]);
  });

  it('PASSIVE-RUN: three consecutive receptive slides are rejected (audit S1/S4)', () => {
    const v = violationsOf(
      mutatedChapter((ch) => {
        const lv = ch.stations.find((s) => s.slug === 'stn-kana-15-long-vowel')!;
        // replace the interactive contrast with a passive explain slide →
        // prereq, step, passive, step = 4 receptive blocks in a row
        const idx = lv.blocks.findIndex((b) => b.id === 'blk-stn-kana-15-long-vowel-contrast-ie');
        lv.blocks[idx] = {
          kind: 'rule-step',
          id: 'blk-stn-kana-15-long-vowel-fixture-passive',
          role: 'explain',
          bodyFa: 'متن خواندنی بدون تعامل — سه‌تای پیاپی ممنوع.',
        };
      }),
    );
    expect(v.some((x) => x.includes('PASSIVE-RUN') && x.includes('stn-kana-15-long-vowel'))).toBe(true);
  });

  it('PREREQ-DATA: a rule-deck station without introducesGlyphs is rejected', () => {
    const v = violationsOf(
      mutatedChapter((ch) => {
        const lv = ch.stations.find((s) => s.slug === 'stn-kana-15-long-vowel')!;
        delete lv.introducesGlyphs;
      }),
    );
    expect(v.some((x) => x.includes('PREREQ-DATA') && x.includes('stn-kana-15-long-vowel'))).toBe(true);
  });

  it('SKL-013: rule-slide ask answers never cross the client boundary', () => {
    const lv = stationBySlug('stn-kana-15-long-vowel');
    const client = toClientStation(lv);
    const json = JSON.stringify(client);
    expect(json).not.toContain('correctOptionId');
    expect(json).not.toContain('revealFa');
    // the ask itself survives (question + options render; the answer does not)
    const contrast = client.blocks.find((b) => b.id === 'blk-stn-kana-15-long-vowel-contrast-ie');
    expect(contrast && 'ask' in contrast && contrast.ask).toBeDefined();
  });
});

describe('TL-14 slide decks — structural contracts on the shipped data', () => {
  const ruleStations = [
    'stn-kana-08-hira-n',
    'stn-kana-15-long-vowel',
    'stn-kana-16-sokuon',
    'stn-kana-28-choonpu',
    'stn-kxp-02-dakuten-rule',
    'stn-kxp-07-hira-pa',
    'stn-kxp-09-yoon-ks',
    'stn-kxp-24-foreign',
  ] as const;

  it.each(ruleStations)('%s is a slide deck: prereq first, no dense rule-card before the examples', (slug) => {
    const s = stationBySlug(slug);
    const kinds = s.blocks.map((b) => b.kind);
    // the rule teaching is decomposed: at least 4 slides between warmup and wrap-up
    const slideCount = kinds.filter((k) => k === 'rule-step' || k === 'rule-contrast' || k === 'rule-prereq').length;
    expect(slideCount, `${slug} slide count`).toBeGreaterThanOrEqual(4);
    // the reference rule-card (if present) comes AFTER the interactive slides —
    // the table is a summary of EXPERIENCED examples, not a wall of text first.
    const firstInteractive = kinds.findIndex((k) => k === 'rule-contrast' || k === 'rule-step');
    const ruleCardAt = kinds.indexOf('rule-card');
    if (ruleCardAt >= 0) {
      expect(ruleCardAt).toBeGreaterThan(firstInteractive);
    }
    // every deck opens its rule teaching with a prerequisites slide
    expect(kinds).toContain('rule-prereq');
  });

  it('TASK-26R: the yōon rule lives in the EXPANSION chapter — after the whole foundation walk (boundary contract)', () => {
    // the yōon rule deck is kxp-09, inside kana-expansion-01…
    const kxp9 = stationBySlug('stn-kxp-09-yoon-ks');
    expect(kxp9.slug).toBe('stn-kxp-09-yoon-ks');
    expect(kxp9.blocks.some((b) => b.kind === 'rule-prereq')).toBe(true);
    // …which chains AFTER the foundation chapter (the や row lives there)
    expect(kxp.prerequisiteChapterSlug).toBe('kana-foundation-01');
    expect(getChapter('kana-foundation-01')!.stations.some((s) => s.slug === 'stn-kana-12-hira-ya')).toBe(true);
    // and within its own chapter the yōon rule comes after the dakuten rule
    const order = new Map(kxp.stations.map((s) => [s.slug, s.order]));
    expect(order.get('stn-kxp-09-yoon-ks')!).toBeGreaterThan(order.get('stn-kxp-02-dakuten-rule')!);
    // the foundation chapter itself stays yōon-free (the mark is never taught there)
    expect(getChapter('kana-foundation-01')!.stations.some((s) => s.slug === 'stn-kxp-09-yoon-ks')).toBe(false);
  });

  it('long-vowel assessment stays fresh: the control words never appear in a teaching slide', () => {
    const lv = stationBySlug('stn-kana-15-long-vowel');
    const teachingWords = lv.blocks
      .filter((b) => b.kind !== 'exercise')
      .flatMap((b) => {
        if (b.kind === 'rule-contrast') return [b.a.ja, b.b.ja];
        if (b.kind === 'rule-step' && b.word) return [b.word.ja];
        if (b.kind === 'example-set') return b.examples.map((e) => e.ja);
        if (b.kind === 'rule-prereq') return b.items.flatMap((i) => (i.word ? [i.word] : []));
        return [];
      });
    expect(teachingWords).not.toContain('あさ'); // asm-1's control word
    expect(teachingWords).not.toContain('くうき'); // asm-2's fresh word stays fresh
  });

  it('exercise blocks are small (≤5 items) across the rewritten decks — no test walls', () => {
    for (const slug of ruleStations) {
      for (const b of stationBySlug(slug).blocks) {
        if (b.kind === 'exercise') {
          expect(b.exerciseIds.length, `${slug}/${b.id}`).toBeLessThanOrEqual(5);
        }
      }
    }
  });

  it('every rule deck keeps a listening/retrieval exercise with real-audio pairs (S9-S13)', () => {
    for (const slug of ruleStations) {
      const s = stationBySlug(slug);
      const ch = slug.startsWith('stn-kxp-') ? kxp : chapter;
      const hasListening = s.blocks.some(
        (b) => b.kind === 'exercise' && b.exerciseIds.some((id) => ch.exercises[id]?.type === 'rule-listening'),
      );
      expect(hasListening, `${slug} has a rule-listening exercise`).toBe(true);
    }
  });
});
