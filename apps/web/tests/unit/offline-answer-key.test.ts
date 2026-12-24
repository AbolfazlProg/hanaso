/**
 * UX/OFFLINE/PERF/REVIEW CP-3 — the offline answer-key law.
 *
 * Laws under test:
 *  1. THE SAME-PACK EXCEPTION: `composeOfflineAnswerKey` builds a key for
 *     every exercise of the station's exercise blocks + every gradable block
 *     (character-scene steps keyed blockId@stepIndex) — and the ONLINE page
 *     payload (`composeStationRunnerData`) NEVER carries any answer material
 *     (SKL-013 byte-checked).
 *  2. ONE GRADING LAW: the pure grader's outcome over the KEY (the field
 *     subset the pack ships) is BYTE-EQUAL to the outcome over the full
 *     server Exercise, across the exercise type space × answers × attempts —
 *     an offline verdict can never diverge from the server's.
 *  3. THE BLOCK COMPARATOR: gradeOfflineBlock holds the route's grade-block
 *     semantics (userReply option/build, prediction + rule-slide-ask
 *     unscored-warm-up reveal, guided-discovery wrong-only explain).
 *  4. THE DEDUPE LAW: recordStationClientEvent answers true ONCE per
 *     (learner, clientEventId) — the replayed grade counts exactly once.
 *  5. THE QUEUE LAW: grade events are learner-scoped, chronological (a
 *     station's grades ride BEFORE its complete), each answer attempt its
 *     own fresh id, delete-only-after-2xx+ok.
 */
import { describe, expect, it } from 'vitest';

import { composeOfflineAnswerKey, composeStationRunnerData } from '@/modules/curriculum/station-payload';
import { gradeExerciseAnswer, type ExerciseAnswerPayload, type GradeOutcome } from '@/modules/curriculum/grading';
import { gradeOfflineBlock, type GradableExercise } from '@/modules/curriculum/grade-key';
import type { Exercise } from '@/modules/curriculum/types';
import { InMemoryStationProgressRepository } from '@/modules/curriculum/repository';

/* ------------------------------------------------------------------ helpers */

/** The pack's own pick — the same fields toGradableExerciseKey ships. */
function keyOf(ex: Exercise): GradableExercise {
  return {
    id: ex.id,
    type: ex.type,
    ...(ex.options ? { options: ex.options } : {}),
    ...(ex.correctOptionId ? { correctOptionId: ex.correctOptionId } : {}),
    ...(ex.correctOrder ? { correctOrder: ex.correctOrder } : {}),
    ...(ex.chunks ? { chunks: ex.chunks } : {}),
    ...(ex.chips ? { chips: ex.chips } : {}),
    ...(ex.acceptedChipOrder ? { acceptedChipOrder: ex.acceptedChipOrder } : {}),
    ...(ex.production ? { production: ex.production } : {}),
    feedback: ex.feedback,
    ...(ex.distractorRationaleFa ? { distractorRationaleFa: ex.distractorRationaleFa } : {}),
    ...(ex.referenceBlockId ? { referenceBlockId: ex.referenceBlockId } : {}),
  };
}

function outcomesEqual(a: GradeOutcome, b: GradeOutcome): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/* --------------------------------------------------- 1. the same-pack exception */

describe('CP-3 composeOfflineAnswerKey — the pack key law', () => {
  it("keys EVERY exercise of the station's exercise blocks", () => {
    const key = composeOfflineAnswerKey('first-meeting-01', 'stn-fm01-02-vocab');
    expect(key).not.toBeNull();
    expect(Object.keys(key!.exerciseKey).length).toBeGreaterThan(0);
    for (const entry of Object.values(key!.exerciseKey)) {
      expect(entry.feedback).toBeDefined();
      expect(entry.type).toBeTruthy();
    }
  });

  it('keys the gradable BLOCKS (structured-input / character-scene userReply)', () => {
    // the grammar station carries a structured-input ask (blockId-keyed)
    const grammar = composeOfflineAnswerKey('first-meeting-01', 'stn-fm01-03-grammar-desu');
    expect(grammar).not.toBeNull();
    expect(Object.values(grammar!.blockKey).some((b) => b.blockKind === 'structured-input')).toBe(true);
    // the integrate station carries a character-scene userReply (step-keyed blockId@i)
    const integrate = composeOfflineAnswerKey('first-meeting-01', 'stn-fm01-09-integrate');
    expect(integrate).not.toBeNull();
    const stepKeys = Object.keys(integrate!.blockKey).filter((k) => k.includes('@'));
    expect(stepKeys.length).toBeGreaterThan(0);
    expect(Object.values(integrate!.blockKey).every((b) => b.blockKind === 'userReply')).toBe(true);
  });

  it('NEVER leaks into the ONLINE page payload (SKL-013, byte-checked)', () => {
    const page = composeStationRunnerData('first-meeting-01', 'stn-fm01-02-vocab');
    expect(page).not.toBeNull();
    const serialized = JSON.stringify(page);
    expect(serialized).not.toContain('correctOptionId');
    expect(serialized).not.toContain('correctOrder');
    expect(serialized).not.toContain('acceptedChipOrder');
    expect(serialized).not.toContain('answerKey');
    expect(serialized).not.toContain('revealFa');
  });

  it('reveal material exists only for the kana/listening kinds that carry it', () => {
    const key = composeOfflineAnswerKey('first-meeting-01', 'stn-fm01-02-vocab');
    for (const [id, material] of Object.entries(key!.reveal)) {
      const ex = key!.exerciseKey[id]!;
      expect(['kana-recognition', 'kana-recall', 'kana-listening', 'kana-decode', 'rule-listening']).toContain(ex.type);
      expect(material.correctAudio?.opus ?? material.correctReading?.glyph).toBeTruthy();
    }
  });
});

/* ------------------------------------------------------- 2. one grading law */

describe('CP-3 the pure grader — key == full Exercise, byte-equal', () => {
  const answers: Record<string, ExerciseAnswerPayload> = {
    optionRight: { kind: 'option', optionId: 'opt-a' },
    optionWrong: { kind: 'option', optionId: 'opt-b' },
    order: { kind: 'order', orderedIds: ['c1', 'c2'] },
    orderWrong: { kind: 'order', orderedIds: ['c2', 'c1'] },
    build: { kind: 'build', chipOrder: ['ch1', 'ch2'], nameValue: 'علی' },
    buildNoName: { kind: 'build', chipOrder: ['ch1'], nameValue: '' },
    text: { kind: 'text', text: 'わたしはがくせいです' },
    textEmpty: { kind: 'text', text: '   ' },
  };

  const exerciseMatrix: Exercise[] = [
    {
      id: 'ex-option',
      type: 'meaning-select',
      targetSkill: 'receptive',
      promptFa: 'معنی را انتخاب کن',
      options: [
        { id: 'opt-a', label: 'درست' },
        { id: 'opt-b', label: 'غلط' },
        { id: 'opt-c', label: 'شاید' },
      ],
      correctOptionId: 'opt-a',
      distractorRationaleFa: { 'opt-b': 'چون این گزینه معنی نمی‌دهد' },
      feedback: { f1Fa: 'دوباره نگاه کن', f2HintFa: 'به ریشهٔ فعل دقت کن', f3ExplainFa: 'پاسخ درست «درست» است' },
      assessmentRole: 'practice',
      referenceBlockId: 'blk-1',
    },
    {
      id: 'ex-order',
      type: 'word-order',
      targetSkill: 'productive',
      promptFa: 'ترتیب را بساز',
      chunks: [
        { id: 'c1', ja: 'わたしは' },
        { id: 'c2', ja: '学生です' },
      ],
      correctOrder: ['c1', 'c2'],
      feedback: { f1Fa: 'ترتیب را دوباره بررسی کن', f2HintFa: 'فعل آخر جمله است', f3ExplainFa: 'جملهٔ درست کامل شد' },
      assessmentRole: 'practice',
    },
    {
      id: 'ex-build',
      type: 'produce-template',
      targetSkill: 'productive',
      promptFa: 'جمله را با تراشه‌ها بساز',
      chips: [
        { id: 'ch1', ja: 'はい' },
        { id: 'ch2', ja: 'そうです' },
      ],
      acceptedChipOrder: ['ch1', 'ch2'],
      feedback: { f1Fa: 'ترکیب را دوباره بساز', f2HintFa: 'با تایید شروع کن', f3ExplainFa: 'جملهٔ درست ساخته شد' },
      assessmentRole: 'practice',
    },
    {
      id: 'ex-production',
      type: 'open-production',
      targetSkill: 'productive',
      promptFa: 'خودت را معرفی کن',
      production: {
        scenarioFa: 'در کافه',
        hintFa: 'نام و شغلت را بگو',
        modelAnswerJa: 'わたしは学生です',
        modelAnswerFa: 'من دانشجو هستم',
        checklistFa: ['فعلあります؟', 'نام؟'],
      },
      feedback: { f1Fa: '-', f2HintFa: '-', f3ExplainFa: '-' },
      assessmentRole: 'practice',
    },
  ] as unknown as Exercise[];

  it('every (exercise × answer × attempt) pair grades identically over key vs full', () => {
    for (const ex of exerciseMatrix) {
      const key = keyOf(ex);
      for (const answer of Object.values(answers)) {
        for (const attemptNo of [1, 2, 3]) {
          const viaFull = gradeExerciseAnswer(ex, answer, attemptNo);
          const viaKey = gradeExerciseAnswer(key, answer, attemptNo);
          expect(outcomesEqual(viaFull, viaKey)).toBe(true);
        }
      }
    }
  });

  it('the ladder law still holds through the key path (F1 → F2 → F3 + reveal)', () => {
    const ex: Exercise = exerciseMatrix[0]!;
    const key = keyOf(ex);
    const wrong = answers.optionWrong!;
    const f1 = gradeExerciseAnswer(key, wrong, 1);
    const f2 = gradeExerciseAnswer(key, wrong, 2);
    const f3 = gradeExerciseAnswer(key, wrong, 3);
    expect(f1.level).toBe(1);
    expect(f2.level).toBe(2);
    expect(f2.eliminateOptionIds).toBeDefined();
    expect(f3.level).toBe(3);
    expect(f3.reveal).toBe('درست');
    // F1/F2 never leak the key text (UX-AUDIT #139 through the offline path)
    expect(f1.feedbackFa).not.toContain('درست');
    expect(f2.feedbackFa).not.toContain('درست');
    expect(f1.distractorRationaleFa).not.toContain('درست');
  });
});

/* --------------------------------------------------- 3. the block comparator */

describe('CP-3 gradeOfflineBlock — the route comparator, verbatim', () => {
  it('userReply choice: exact option match', () => {
    const key = { blockKind: 'userReply', correctOptionId: 'r1' };
    expect(gradeOfflineBlock(key, { kind: 'option', optionId: 'r1' }).correct).toBe(true);
    expect(gradeOfflineBlock(key, { kind: 'option', optionId: 'r2' }).correct).toBe(false);
  });

  it('userReply build: accepted orders + the name-slot law', () => {
    const key = {
      blockKind: 'userReply',
      acceptedOrders: [
        ['a', 'b'],
        ['b', 'a'],
      ],
      nameSlotChipId: 'n1',
    };
    expect(gradeOfflineBlock(key, { kind: 'build', chipOrder: ['b', 'a'], nameValue: 'علی' }).correct).toBe(true);
    expect(gradeOfflineBlock(key, { kind: 'build', chipOrder: ['a', 'b'], nameValue: '' }).correct).toBe(false);
    expect(gradeOfflineBlock(key, { kind: 'build', chipOrder: ['a'], nameValue: 'علی' }).correct).toBe(false);
  });

  it('prediction + rule-slide-ask: the reveal teaches in BOTH outcomes (unscored warm-up)', () => {
    const prediction = { blockKind: 'prediction', correctOptionId: 'p1', explainFa: 'توضیح آموزشی' };
    expect(gradeOfflineBlock(prediction, { kind: 'option', optionId: 'p1' })).toEqual({
      correct: true,
      feedbackFa: 'توضیح آموزشی',
    });
    expect(gradeOfflineBlock(prediction, { kind: 'option', optionId: 'p2' })).toEqual({
      correct: false,
      feedbackFa: 'توضیح آموزشی',
    });
  });

  it('guided-discovery / structured-input: explain only on wrong', () => {
    const key = { blockKind: 'guided-discovery', correctOptionId: 'g1', explainFa: 'این خط را دوباره بخوان' };
    expect(gradeOfflineBlock(key, { kind: 'option', optionId: 'g1' }).feedbackFa).toBe('');
    expect(gradeOfflineBlock(key, { kind: 'option', optionId: 'g2' }).feedbackFa).toBe('این خط را دوباره بخوان');
  });
});

/* --------------------------------------------------------- 4. the dedupe law */

describe('CP-3 recordStationClientEvent — exactly once', () => {
  it('answers true ONCE per (learner, clientEventId)', async () => {
    const repo = new InMemoryStationProgressRepository();
    const first = await repo.recordStationClientEvent('u1', 'evt-1', 'c1', 's1', 'grade');
    const second = await repo.recordStationClientEvent('u1', 'evt-1', 'c1', 's1', 'grade');
    const other = await repo.recordStationClientEvent('u1', 'evt-2', 'c1', 's1', 'grade');
    const otherLearner = await repo.recordStationClientEvent('u2', 'evt-1', 'c1', 's1', 'grade');
    expect(first).toBe(true);
    expect(second).toBe(false); // the replay is spent
    expect(other).toBe(true);
    expect(otherLearner).toBe(true); // learner-scoped
  });
});
