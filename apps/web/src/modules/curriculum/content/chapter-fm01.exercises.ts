/**
 * HANASO — Chapter 1 (first conversation) exercise bank — TASK-LEARNING-06 05B rebuild.
 *
 * PROVENANCE: exercises are HANASO-original compositions (OQ-029/030/033 — no Attain
 * exercise prose is reproduced; the source PDF exercise sections were empty anyway).
 * Station mapping + item mix per KB section 19 LESSON_ACTIVITY_MAP §۲/§۳ (19-station
 * two-unit map) + LEARNING_SEQUENCE_POLICY (recall-first ≥60%, Q1 ≤30%, packets with
 * in-flow retrieval). Non-overlapping mastery pool (QUESTION §۵-۱): the gate items
 * (M1..M5) are NEVER referenced by station blocks.
 *
 * Feedback ladder: F1 statement → F2 hint (+ server-side option elimination — #106)
 * → F3 explanation + reveal; referenceBlockId powers the F4 return link (#106).
 */
import type { Exercise } from '../types';

const L = (n: number) => `s-first-meeting-01-l${n}`;

/** helper: 3 options with the correct one placed by index (varied per item — EQA-4). */
const o3 = (
  id: string,
  correct: string,
  wrong1: string,
  wrong2: string,
  correctAt: 0 | 1 | 2,
): { options: { id: string; label: string }[]; correctOptionId: string } => {
  const labels = [wrong1, wrong2];
  labels.splice(correctAt, 0, correct);
  const ids = ['a', 'b', 'c'];
  const correctId = ids[correctAt]!;
  return {
    options: labels.map((label, i) => ({ id: ids[i]!, label })),
    correctOptionId: correctId,
  };
};

export const FM01_EXERCISES: Exercise[] = [
  /* ════════════════════════ UNIT 02-1 · VOCAB-1 (stn-fm01-02-vocab) ════════════════════════ */
  // packet 1 retrieval (watashi / san / nihonjin)
  {
    id: 'ex-fm01-v1-p1-aud-1',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-watashi',
    /* AUDIO-UNIT 2026-11-23: the question asks ONE word's meaning — the sound
     * is the WORD's own standalone asset (wa-fm01-watashi), never line 3's
     * full three-sentence introduction (cognitive load + measurement
     * validity; EQA-13 AU-1). */
    audio: { unit: 'word', wordId: 'voc-watashi' },
    difficulty: 1,
    promptFa: 'به این واژه گوش بده. معنی آن چیست؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'من', 'شما / تو', 'آن شخص (با احترام)', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'این معنی برای «من» نیست؛ «わたし» دربارهٔ خودِ گوینده است.',
      b: '«آن شخص (با احترام)» در این فصل با «あのかた» می‌آید، نه با این واژه.',
    },
    feedback: {
      f1Fa: 'این واژه را وقتی می‌شنوی که کسی دربارهٔ خودش حرف می‌زند.',
      f2HintFa: 'ضمیری است که گوینده برای اشاره به خودش به کار می‌برد.',
      f3ExplainFa: '«わたし» یعنی «من».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-v1-card-watashi',
  },
  {
    id: 'ex-fm01-v1-p1-aud-2',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-nihonjin',
    /* AUDIO-UNIT: word-level question → the word's standalone asset. */
    audio: { unit: 'word', wordId: 'voc-nihonjin' },
    difficulty: 1,
    promptFa: 'به این واژه گوش بده. نام کدام ملیت را می‌شنوی؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'ژاپنی', 'چینی', 'اهل کرهٔ جنوبی', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«چینی» می‌شود «ちゅうごくじん» و با صدای «چو» شروع می‌شود.',
      c: '«اهل کرهٔ جنوبی» می‌شود «かんこくじん» و با صدای «کان» شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'به بخش اول واژه گوش کن: «نی‌هون...» را شنیدی.',
      f2HintFa: 'این واژه ملیت کسی است که اهل «نیهون» (ژاپن) است.',
      f3ExplainFa: '«にほんじん» یعنی «ژاپنی (اهل ژاپن)».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-v1-card-nihonjin',
  },
  // packet 2 retrieval (chuugokujin / daigaku / sensee)
  {
    id: 'ex-fm01-v1-p2-aud-1',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-chuugokujin',
    /* AUDIO-UNIT: word-level question → the word's standalone asset. */
    audio: { unit: 'word', wordId: 'voc-chuugokujin' },
    difficulty: 2,
    promptFa: 'به این واژه گوش بده. نام کدام ملیت را می‌شنوی؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'چینی', 'ژاپنی', 'ایرانی', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«ژاپنی» را با «にほんじん» می‌گویند.',
      b: '«ایرانی» را با «イランじん» می‌گویند.',
    },
    feedback: {
      f1Fa: 'به ابتدای واژه گوش کن: بخش «ちゅう» را با واکهٔ کشیده می‌شنوی.',
      f2HintFa: 'این واژه شش مورا دارد: ちゅ・う・ご・く・じ・ん.',
      f3ExplainFa: '«ちゅうごくじん» یعنی «چینی؛ اهل چین».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-v1-card-chuugokujin',
  },
  {
    id: 'ex-fm01-v1-p2-txt-1',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'voc-daigaku',
    lineRef: L(8),
    difficulty: 1,
    promptFa: 'معنی واژهٔ «だいがく» کدام است؟',
    promptJa: 'だいがく',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'دانشگاه', 'مدرسه', 'معلم', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«مدرسه» در ژاپنی واژهٔ دیگری است و در این فصل آموزش داده نشده.',
      c: '«معلم یا استاد» در این فصل با «せんせい» می‌آید.',
    },
    feedback: {
      f1Fa: 'این واژه نام جایی است که در آن آموزش عالی ارائه می‌شود.',
      f2HintFa: 'به معنای خود واژه توجه کن؛ «だいがく» نام یک نهاد آموزشی است.',
      f3ExplainFa: '«だいがく» یعنی «دانشگاه».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-v1-card-daigaku',
  },
  // packet 3 retrieval (anokata / iranjin)
  {
    id: 'ex-fm01-v1-p3-match-1',
    type: 'match-in-line',
    targetSkill: 'vocab',
    targetConcept: 'voc-iranjin',
    lineRef: L(8),
    difficulty: 1,
    promptFa: 'در خط ۸، یامادا ملیت علی را با کدام واژه می‌گوید؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'イランじん', 'かんこくじん', 'ちゅうごくじん', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«かんこくじん» یعنی «اهل کرهٔ جنوبی» و در بخش دوم مکالمه دربارهٔ کیم می‌آید.',
      b: '«ちゅうごくじん» یعنی چینی و دربارهٔ سورا استفاده شده است.',
    },
    feedback: {
      f1Fa: 'دربارهٔ علی است؛ دنبال ملیتی باش که به ایران مربوط می‌شود.',
      f2HintFa: 'نام کشور «ایران» را در یکی از گزینه‌ها می‌بینی.',
      f3ExplainFa: 'می‌شنویم: «アリさんです。イランじんです». پس واژهٔ درست «イランじん» است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-v1-card-iranjin',
  },
  // base diagnostic (station-end mix)

  /* ════════════════════════ GRAMMAR-1 (stn-fm01-03-grammar-desu) ════════════════════════ */
  {
    id: 'ex-fm01-g1-order-1',
    type: 'word-order',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-identity',
    lineRef: L(6),
    difficulty: 1,
    promptFa: 'جملهٔ «من چینی هستم» را مرتب کن.',
    chunks: [
      { id: 'c1', ja: 'わたしは' },
      { id: 'c2', ja: 'ちゅうごくじん' },
      { id: 'c3', ja: 'です' },
    ],
    correctOrder: ['c1', 'c2', 'c3'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'اول بگو دربارهٔ چه کسی حرف می‌زنی، بعد هویت را بگو؛ پایان‌بندی مؤدبانه همیشه آخر جمله می‌آید.',
      f2HintFa: 'ضمیرِ «من» اول می‌آید و پایان‌بندی مؤدبانه همیشه آخر این جمله می‌نشیند.',
      f3ExplainFa: 'جملهٔ درست: «わたしは ちゅうごくじんです» یعنی «من چینی هستم».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g1-rule',
  },
  {
    id: 'ex-fm01-g1-cloze-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-identity',
    lineRef: L(8),
    difficulty: 1,
    promptFa: 'جای خالی را کامل کن: «علی-سان ایرانی است.»',
    promptJa: 'アリさんは イランじん ___。',
    clozeTokens: ['アリさんは', 'イランじん', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'です', 'ですか', 'ですね', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«ですか» جمله را به سؤال تبدیل می‌کند، اما اینجا جمله خبری است.',
      c: '«ですね» برای تأیید یا بازگوییِ چیزی است که گوینده آن را فهمیده؛ اینجا فقط هویت علی را بیان می‌کنیم.',
    },
    feedback: {
      f1Fa: 'این جمله خبری است؛ نه سؤال است و نه تأیید.',
      f2HintFa: 'برای گفتن «A، B است»، پایان‌بندی مؤدبانهٔ جملهٔ خبری در جای خالی می‌نشیند.',
      f3ExplainFa: 'جملهٔ درست: «アリさんは イランじんです»؛ یعنی «علی-سان ایرانی است».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g1-rule',
  },
  {
    id: 'ex-fm01-g1-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-desu-identity',
    lineRef: L(3),
    difficulty: 2,
    promptFa: 'جملهٔ «من ایرانی هستم» را بساز.',
    chips: [
      { id: 'p1', ja: 'わたしは' },
      { id: 'p2', ja: 'イランじん' },
      { id: 'p3', ja: 'です' },
    ],
    acceptedChipOrder: ['p1', 'p2', 'p3'],
    feedback: {
      f1Fa: 'ترتیب جمله از الگو: موضوع، بعد هویت، بعد پایان جمله.',
      f2HintFa: 'اول ضمیر «من»، بعد «ایرانی»؛ پایان‌بندی مؤدبانه هم در آخر می‌آید.',
      f3ExplainFa: 'جملهٔ درست: «わたしは イランじんです».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g1-rule',
    distractorRationaleFa: {},
  },
  {
    id: 'ex-fm01-g1-prod-2',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-desu-identity',
    lineRef: L(8),
    difficulty: 2,
    promptFa: 'بساز: «[نام تو] دانشجو است» — جای نام، چیپ نام را بگذار',
    chips: [
      { id: 'n1', ja: '___NAME___' },
      { id: 'n2', ja: 'は' },
      { id: 'n3', ja: 'がくせい' },
      { id: 'n4', ja: 'です' },
    ],
    acceptedChipOrder: ['n1', 'n2', 'n3', 'n4'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'قطعه‌ها را به ترتیب جملهٔ ژاپنی بچین.',
      f2HintFa: 'اول چیپِ نام، بعد نشانهٔ موضوع، سپس «دانشجو» و در پایان، پایان‌بندی مؤدبانه.',
      f3ExplainFa: 'جملهٔ درست: «アリさんは せんせいです»؛ یعنی «علی-سان استاد است».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g1-rule',
  },

  /* ════════════════════════ STRUCTURE (stn-fm01-04-structure) ════════════════════════ */
  {
    id: 'ex-fm01-st-order-1',
    type: 'word-order',
    targetSkill: 'structure',
    targetConcept: 'sov-bridge-persian',
    lineRef: L(3),
    difficulty: 1,
    promptFa: 'جملهٔ «یامادا ژاپنی است» را با ترتیب درست ژاپنی بچین.',
    chunks: [
      { id: 's1', ja: 'やまだは' },
      { id: 's2', ja: 'にほんじん' },
      { id: 's3', ja: 'です' },
    ],
    correctOrder: ['s1', 's2', 's3'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'اول موضوع می‌آید، بعد هویت؛ پایان‌بندی مؤدبانه همیشه آخر جمله است.',
      f2HintFa: 'نام «یامادا» با نشانهٔ موضوع اول می‌آید؛ پایان‌بندی مؤدبانه آخر می‌نشیند.',
      f3ExplainFa: 'جملهٔ درست: «やまだは にほんじんです».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-st-rule',
  },

  /* ════════════════════════ GRAMMAR-2 (stn-fm01-05-grammar-qa) ════════════════════════ */
  /* ENGINE-REFORM 2026-11-22 §۲ — the immediate SIMPLE engagement after the
   * rule packet (difficulty 1: one blank, the answer is the rule table's own
   * ですね row). */
  {
    id: 'ex-fm01-g2-engage-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-qa',
    lineRef: L(5),
    difficulty: 1,
    promptFa: 'جای خالی را کامل کن: «پس شما سورا-سان هستید.»',
    promptJa: 'ソラさん___。',
    clozeTokens: ['ソラさん', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'ですね', 'です', 'ですか', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«です» فقط خبر ساده می‌دهد؛ اینجا گوینده دارد چیزی را تأیید می‌کند.',
      b: '«ですか» سؤال مستقیم می‌سازد، اما این جمله تأییدی است.',
    },
    feedback: {
      f1Fa: 'وقتی چیزی را شنیده‌ای و می‌خواهی برداشتت را مودبانه تأیید کنی، پایان‌بندیِ تأیید در جای خالی می‌نشیند.',
      f2HintFa: 'معنی جمله «پس شما سورا-سان هستید» است؛ گوینده برداشت خود را تأیید می‌کند.',
      f3ExplainFa: '«ソラさんですね» یعنی «پس شما سورا-سان هستید». در اینجا ですね نقش تأییدی دارد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g2-rule',
  },
  {
    id: 'ex-fm01-g2-cloze-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-qa',
    lineRef: L(5),
    difficulty: 2,
    promptFa: 'جای خالی را کامل کن: «پس شما سورا-سان هستید. آیا چینی هستید؟»',
    promptJa: 'ソラさんですね。ちゅうごくじん___。',
    clozeTokens: ['ソラさんですね。', 'ちゅうごくじん', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'ですか', 'です', 'ですね', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«です» فقط جملهٔ خبری می‌سازد و در اینجا نشانهٔ سؤال را ندارد.',
      c: '«ですね» برداشت یا گفته‌ای را تأیید می‌کند؛ اینجا سؤال مستقیم می‌پرسیم.',
    },
    feedback: {
      f1Fa: 'جملهٔ اول برداشت گوینده را تأیید می‌کند؛ جملهٔ دوم یک سؤال است.',
      f2HintFa: 'برای ساخت سؤال بله/خیر، ذرهٔ پرسش را در پایان جملهٔ دوم بیاور.',
      f3ExplainFa: 'جملهٔ درست: «ソラさんですね。ちゅうごくじんですか»؛ یعنی «پس شما سورا-سان هستید. آیا چینی هستید؟».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g2-rule',
  },
  {
    id: 'ex-fm01-g2-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-desu-qa',
    lineRef: L(7),
    difficulty: 2,
    promptFa: 'با توجه به موضوعی که از قبل معلوم است، سؤال «استاد است؟» را بساز.',
    chips: [
      { id: 'q1', ja: 'せんせい' },
      { id: 'q2', ja: 'です' },
      { id: 'q3', ja: 'か' },
    ],
    acceptedChipOrder: ['q1', 'q2', 'q3'],
    feedback: {
      f1Fa: 'برای پرسیدن سؤال بله/خیر، か را در پایان جمله می‌آوریم.',
      f2HintFa: 'ابتدا «استاد»، سپس پایان‌بندی مؤدبانه و در آخر ذرهٔ پرسش.',
      f3ExplainFa: '«せんせいですか» یعنی «استاد است؟»؛ موضوع جمله از بافت گفتگو معلوم است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g2-rule',
    distractorRationaleFa: {},
  },
  {
    id: 'ex-fm01-g2-prod-2',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-desu-qa',
    lineRef: L(5),
    difficulty: 2,
    promptFa: 'بساز: «آیا کیم هم چینی است؟» (پرسش دربارهٔ کیم — با も)',
    chips: [
      { id: 'm1', ja: 'キムさんも' },
      { id: 'm2', ja: 'ちゅうごくじん' },
      { id: 'm3', ja: 'です' },
      { id: 'm4', ja: 'か' },
    ],
    acceptedChipOrder: ['m1', 'm2', 'm3', 'm4'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'ترتیب: موضوع + «هم» → هویت → پایان‌بندی مودبانه → ذرهٔ پرسش.',
      f2HintFa: '«も» روی موضوع می‌نشیند — بعد هویت و پرسش.',
      f3ExplainFa: '«キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟» — پرسش با «も».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g2-rule',
  },
  {
    id: 'ex-fm01-g2-aud-1',
    type: 'audio-meaning',
    targetSkill: 'listening',
    targetConcept: 'gr-desu-qa',
    assessesConcepts: ['gr-desu-qa', 'listen-final-intonation'],
    audioLineRef: L(7),
    lineRef: L(7),
    difficulty: 2,
    promptFa: 'خط ۷ را گوش بده. این جمله سؤال است، خبر است یا تأیید؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'سؤال (ですか)', 'تأیید (ですね)', 'خبر ساده (です)', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'تأیید با ですね می‌آید و معمولاً آهنگ آخرش مثل سؤال بالا نمی‌رود.',
      b: 'خبر ساده با です می‌آید و پایانش پایین‌تر است.',
    },
    feedback: {
      f1Fa: 'به آخر جمله گوش کن: اگر か بشنوی و آهنگ بالا برود، سؤال است.',
      f2HintFa: 'این جمله دربارهٔ «چه کسی بودن» یک نفر می‌پرسد.',
      f3ExplainFa: 'پرسشِ «あのかたは どなたですか» شنیده می‌شود — پس سؤال است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g2-rule',
  },

  /* ════════════════════════ EXPRESSION-1 (stn-fm01-06-expression) ════════════════════════ */
  /* ENGINE-REFORM 2026-11-22 §۲ — the immediate SIMPLE engagement after each
   * card packet (difficulty 1, answerable straight off the card just seen). */
  {
    id: 'ex-fm01-e1-engage-yoroshiku',
    type: 'response-select',
    targetSkill: 'expression',
    targetConcept: 'chrk-yoroshiku',
    lineRef: L(13),
    difficulty: 1,
    promptFa: 'معرفی تمام شده است. در پایان آشنایی معمولاً چه می‌گویید؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'よろしく おねがいします', 'はじめまして', 'こんにちは', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«はじめまして» برای شروع آشنایی است، نه پایان آن.',
      c: '«こんにちは» فقط سلام روزمره است.',
    },
    feedback: {
      f1Fa: 'این جمله برای بستنِ مودبانهٔ آشنایی استفاده می‌شود.',
      f2HintFa: 'همان جمله‌ای که دو نفر در پایان مکالمه با هم گفتند.',
      f3ExplainFa: 'در پایان آشنایی می‌گوییم «よろしく おねがいします».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e1-card-yoroshiku',
  },
  {
    id: 'ex-fm01-e1-engage-anokata',
    type: 'response-select',
    targetSkill: 'expression',
    targetConcept: 'chrk-anokata-donata',
    lineRef: L(7),
    difficulty: 1,
    promptFa: 'می‌خواهی با احترام دربارهٔ شخص دیگری بپرسی «ایشان چه کسی هستند؟». کدام جمله مناسب است؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'あのかたは どなたですか', 'せんせいですか', 'わたしです', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'این جمله یعنی «استاد است؟» و فقط دربارهٔ شغل می‌پرسد.',
      c: 'این یعنی «من هستم» و جواب است، نه سؤال.',
    },
    feedback: {
      f1Fa: 'برای پرسش محترمانه دربارهٔ شخصی دیگر، از عبارت آموخته‌شده استفاده کن.',
      f2HintFa: 'جمله با «あのかたは» شروع می‌شود.',
      f3ExplainFa: '«あのかたは どなたですか» یعنی «ایشان چه کسی هستند؟».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e1-card-anokata',
  },
  {
    id: 'ex-fm01-e1-resp-1',
    type: 'response-select',
    targetSkill: 'expression',
    targetConcept: 'chrk-hajimemashite',
    lineRef: L(3),
    difficulty: 1,
    promptFa: 'اولین بار است کسی را می‌بینی و می‌خواهی خودت را معرفی کنی. با کدام عبارت شروع می‌کنی؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'はじめまして', 'こんにちは', 'よろしく おねがいします', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«こんにちは» سلام روزمره است، اما جملهٔ ویژهٔ شروع آشنایی نیست.',
      c: '«よろしく おねがいします» معمولاً در پایان معرفی گفته می‌شود.',
    },
    feedback: {
      f1Fa: 'برای شروع آشناییِ اولین دیدار، یک عبارت ویژه داریم.',
      f2HintFa: 'ترتیب رایج این است: اول عبارتِ آغازینِ آشنایی، بعد معرفی، بعد فرمول پایانی.',
      f3ExplainFa: '«はじめまして» یعنی «از آشنایی‌تان خوشبختم» و برای شروع اولین دیدار استفاده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e1-card-hajimemashite',
  },
  {
    id: 'ex-fm01-e1-resp-2',
    type: 'response-select',
    targetSkill: 'expression',
    targetConcept: 'chrk-yoroshiku',
    lineRef: L(3),
    difficulty: 2,
    promptFa: 'بعد از گفتن اسم و چند جمله دربارهٔ خودت، با کدام عبارت معرفی‌ات را جمع می‌بندی؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'よろしく おねがいします', 'はじめまして', 'そうですか', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«はじめまして» را اول آشنایی می‌گوییم.',
      c: '«そうですか» واکنش به خبر تازه است، نه جملهٔ پایان معرفی.',
    },
    feedback: {
      f1Fa: 'این عبارت پایان طبیعیِ یک معرفی کوتاه است.',
      f2HintFa: 'بعد از معرفی، معمولاً همین جمله را می‌گویند.',
      f3ExplainFa: 'جملهٔ درست «よろしく おねがいします» است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e1-card-yoroshiku',
  },
  {
    id: 'ex-fm01-e1-order-1',
    type: 'dialogue-order',
    targetSkill: 'expression',
    targetConcept: 'chrk-hajimemashite',
    lineRef: L(3),
    difficulty: 2,
    promptFa: 'سه بخش یک معرفی ساده را به ترتیب درست بچین.',
    chunks: [
      { id: 'd1', ja: 'はじめまして' },
      { id: 'd2', ja: '[نام]です' },
      { id: 'd3', ja: 'よろしく おねがいします' },
    ],
    correctOrder: ['d1', 'd2', 'd3'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'اول شروع آشنایی، بعد معرفی خودت، بعد پایان مودبانه.',
      f2HintFa: 'عبارتِ آغازینِ آشنایی همیشه اول می‌آید و فرمولِ پایانیِ معرفی آخر.',
      f3ExplainFa: 'ترتیب درست: はじめまして → [نام]です → よろしく おねがいします.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e1-card-hajimemashite',
  },

  /* ════════════════════════ LISTEN-1 (stn-fm01-07-listen) ════════════════════════ */
  /* ENGINE-REFORM 2026-11-22 §۲ — the immediate SIMPLE engagement after the
   * vowel-length rule (difficulty 1: the two contrast forms were just modeled
   * by blk-l1-vl-rule; recognizing the taught long form is answerable
   * straight off that teaching). */
  {
    id: 'ex-fm01-l1-engage-1',
    type: 'listen-minimal-pair',
    targetSkill: 'listening',
    targetConcept: 'voc-sensee',
    assessesConcepts: ['listen-vowel-length'],
    /* AUDIO-UNIT: a minimal pair about ONE word's vowel length — the sound
     * is the word's standalone asset (せんせい), not line 8's three
     * sentences. */
    audio: { unit: 'word', wordId: 'voc-sensee' },
    lineRef: L(8),
    difficulty: 1,
    promptFa: 'به واژه گوش بده و شکل درستِ آن را انتخاب کن.',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'せんせい', 'せんせ', 'せんせえ', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'صدای آخر کوتاه شده — «せんせ» ناقص است؛ آخرین واکه جا افتاده.',
      c: '«せんせえ» کشش پایانی را با «え+え» نوشته — در این واژه کشش با «え+い» نوشته می‌شود: せんせい.',
    },
    feedback: {
      f1Fa: 'به آخر واژه دقت کن؛ یک صدای کشیده می‌شنوی.',
      f2HintFa: 'این واژه ۴ مورا دارد: せ・ん・せ・い.',
      f3ExplainFa: 'شکل درست «せんせい» است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-l1-vl-rule',
  },
  {
    id: 'ex-fm01-l1-gist-1',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'identity-vocab-core',
    assessesConcepts: ['gr-desu-identity', 'voc-nihonjin', 'voc-chuugokujin'],
    audioLineRef: L(3),
    lineRef: L(3),
    difficulty: 2,
    promptFa: 'خط ۳ را گوش بده (یا در مکالمه مرور کن). یامادا در این بخش چه کار می‌کند؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'خودش را معرفی می‌کند',
        'سفارش غذا می‌دهد',
        'دربارهٔ علی سؤال می‌پرسد',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'در این بخش خبری از سفارش دادن نیست.',
      c: 'پرسش دربارهٔ علی بعداً در مکالمه می‌آید.',
    },
    feedback: {
      f1Fa: 'در این خط، یامادا نام و ملیتش را می‌گوید.',
      f2HintFa: 'عبارت «はじめまして» نشانهٔ شروع معرفی است.',
      f3ExplainFa: 'یامادا خودش را معرفی می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-l1-who-1',
    type: 'speaker-identify',
    targetSkill: 'listening',
    targetConcept: 'identity-vocab-core',
    assessesConcepts: ['voc-chuugokujin'],
    audioLineRef: L(6),
    lineRef: L(6),
    difficulty: 1,
    promptFa: 'خط ۶ را گوش بده (یا در مکالمه ببین). این جمله را چه کسی می‌گوید؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'سورا', 'یامادا', 'میکی', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'یامادا در مکالمه خودش را ژاپنی معرفی کرده است.',
      b: 'میکی سؤال می‌پرسد، اما این جمله یک جواب دربارهٔ خودِ گوینده است.',
    },
    feedback: {
      f1Fa: 'این جمله یک جواب «بله» است و گوینده دربارهٔ ملیت خودش حرف می‌زند.',
      f2HintFa: 'جویندهٔ این رد دربارهٔ ملیت خودش حرف می‌زند و چینی بودنش را تأیید می‌کند.',
      f3ExplainFa: 'گویندهٔ این رد سوراست: «はい、わたしは ちゅうごくじんです».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-l1-mp-1',
    type: 'listen-minimal-pair',
    targetSkill: 'listening',
    targetConcept: 'voc-daigaku',
    assessesConcepts: ['listen-vowel-length'],
    /* B2 §D2 — the SECOND independent pair is the lesson's own THIRD long-
     * vowel word (だいがく — the university of line 8): the batch's audio
     * discrimination now spans three different words (せんせい guided →
     * だいがく independent → ちゅうごく independent) instead of playing the
     * せんせい asset a third near-identical time. AUDIO-UNIT: the word's
     * standalone asset (wa-fm01-daigaku), never line 8's three sentences. */
    audio: { unit: 'word', wordId: 'voc-daigaku' },
    lineRef: L(8),
    difficulty: 3,
    promptFa: 'به واژه گوش بده و شکل درستِ آن را انتخاب کن.',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'だいがく (دانشگاه)', 'だがく', 'だいが', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'در این گزینه کشیدگی اول واژه حذف شده است.',
      c: 'در این گزینه بخش پایانی واژه جا افتاده است.',
    },
    feedback: {
      f1Fa: 'به بخش اول واژه گوش کن: «دا-ای...» را می‌شنوی.',
      f2HintFa: 'این واژه ۴ مورا دارد: だ・い・が・く.',
      f3ExplainFa: 'شکل درست «だいがく» است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-l1-vl-rule',
  },
  {
    id: 'ex-fm01-l1-mp-2',
    type: 'listen-minimal-pair',
    targetSkill: 'listening',
    targetConcept: 'voc-chuugokujin',
    assessesConcepts: ['listen-vowel-length'],
    /* AUDIO-UNIT: the tested surface is the COUNTRY form ちゅうごく (the
     * options are ちゅうごく/ちゅごく/ちゅうご) — a standalone word-form
     * asset of the ちゅうごくじん family, never the whole line. */
    audio: { unit: 'word-form', text: 'ちゅうごく', wordId: 'voc-chuugokujin' },
    lineRef: L(5),
    difficulty: 3,
    promptFa: 'به این بخش از واژه گوش بده. کدام شکل درست را می‌شنوی؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'ちゅうごく (چین)', 'ちゅごく', 'ちゅうご', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'در این گزینه، واکهٔ کشیدهٔ «う» پس از ちゅ حذف شده است.',
      c: 'در این گزینه، بخش «く» حذف شده است.',
    },
    feedback: {
      f1Fa: 'به بخش آغازین واژه گوش کن: ちゅう از ちゅ و یک う کشیده ساخته می‌شود.',
      f2HintFa: 'این بخش ۴ مورا دارد: ちゅ・う・ご・く.',
      f3ExplainFa: 'شکل درست «ちゅうごく» است؛ بخش «う» پس از ちゅ باعث کشیده‌شدن واکه می‌شود.',
    },
    assessmentRole: 'practice',
  },

  /* ════════════════════════ PRACTICE-1 (stn-fm01-08-practice) ════════════════════════ */
  // C1 — warm-up recycling (2)
  {
    id: 'ex-fm01-p1-c1-aud-1',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-watashi',
    /* AUDIO-UNIT: warm-up word recall — the standalone word, not line 6. */
    audio: { unit: 'word', wordId: 'voc-watashi' },
    difficulty: 1,
    promptFa: 'گرم‌کردن: این واژه را بشنو. معنی‌اش چیست؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'من', 'شما / تو', 'دوست', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'این واژه دربارهٔ خودِ گوینده است، نه مخاطب.',
      c: '«دوست» در این فصل نیامده و معنی این واژه هم نیست.',
    },
    feedback: {
      f1Fa: 'این واژه ضمیر اول‌شخص است.',
      f2HintFa: 'وقتی کسی می‌خواهد دربارهٔ خودش جمله بسازد، از این واژه استفاده می‌کند.',
      f3ExplainFa: '«わたし» یعنی «من».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p1-c1-aud-2',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-iranjin',
    /* AUDIO-UNIT: word-level question → the word's standalone asset. */
    audio: { unit: 'word', wordId: 'voc-iranjin' },
    difficulty: 1,
    promptFa: 'گرم‌کردن: این واژه را بشنو. کدام ملیت است؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'ایرانی', 'چینی', 'ژاپنی', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«چینی» را با «ちゅうごくじん» می‌شنوی.',
      c: '«ژاپنی» را با «にほんじん» می‌شنوی.',
    },
    feedback: {
      f1Fa: 'اول واژه نام یک کشور آشنا را می‌شنوی.',
      f2HintFa: 'این واژه همان الگوی «نام کشور + じん» است.',
      f3ExplainFa: '«イランじん» یعنی «ایرانی».',
    },
    assessmentRole: 'practice',
  },
  // C2 — mixed consolidation (5)
  {
    id: 'ex-fm01-p1-c2-order-1',
    type: 'word-order',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-identity',
    lineRef: L(3),
    difficulty: 2,
    promptFa: 'جملهٔ «یامادا ژاپنی است» را بساز.',
    chunks: [
      { id: 'w1', ja: 'やまだは' },
      { id: 'w2', ja: 'にほんじん' },
      { id: 'w3', ja: 'です' },
    ],
    correctOrder: ['w1', 'w2', 'w3'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'ترتیب جملهٔ خبری ساده را یادآوری کن.',
      f2HintFa: 'اول موضوع، بعد هویت، بعد پایان‌بندی مؤدبانه.',
      f3ExplainFa: 'جملهٔ درست: «やまだは にほんじんです».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p1-c2-cloze-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-qa',
    lineRef: L(7),
    difficulty: 2,
    promptFa: 'جای خالی را کامل کن: «ایشان چه کسی هستند؟»',
    promptJa: 'あのかたは どなた___。',
    clozeTokens: ['あのかたは', 'どなた', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'ですか', 'です', 'ですね', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«です» جمله را خبری می‌کند، اما این جمله سؤال است.',
      b: '«ですね» برای تأیید است، نه برای پرسیدن مستقیم.',
    },
    feedback: {
      f1Fa: 'این جمله یک سؤال مستقیم است.',
      f2HintFa: 'برای ساخت سؤال مستقیم، ذرهٔ پرسش را در پایان جمله بیاور.',
      f3ExplainFa: 'جملهٔ درست: «あのかたは どなたですか».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p1-c2-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-desu-identity',
    lineRef: L(6),
    difficulty: 2,
    promptFa: 'جملهٔ «من چینی هستم» را بساز.',
    chips: [
      { id: 'r1', ja: 'わたしは' },
      { id: 'r2', ja: 'ちゅうごくじん' },
      { id: 'r3', ja: 'です' },
    ],
    acceptedChipOrder: ['r1', 'r2', 'r3'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'این جمله همان الگوی سادهٔ معرفی است.',
      f2HintFa: 'اول «من»، بعد ملیت، بعد پایان‌بندی مؤدبانه.',
      f3ExplainFa: 'جملهٔ درست: «わたしは ちゅうごくじんです».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p1-c2-gist-1',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'identity-vocab-core',
    assessesConcepts: ['gr-desu-identity', 'voc-daigaku', 'voc-sensee'],
    audioLineRef: L(8),
    lineRef: L(8),
    difficulty: 2,
    promptFa: 'خط ۸ را گوش بده (یا در مکالمه مرور کن). یامادا دربارهٔ علی چه چیزهایی می‌گوید؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'نام، ملیت و شغلش را می‌گوید',
        'فقط نامش را می‌گوید',
        'نام و سنش را می‌گوید',
        1,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'در این خط فقط نام گفته نمی‌شود؛ دو جملهٔ دیگر هم بعدش می‌آید.',
      c: 'دربارهٔ سن حرفی زده نمی‌شود.',
    },
    feedback: {
      f1Fa: 'یامادا سه جملهٔ کوتاه پشت سر هم می‌گوید.',
      f2HintFa: 'یکی از جمله‌ها دربارهٔ ملیت است و یکی دربارهٔ شغل.',
      f3ExplainFa: 'یامادا می‌گوید علی است، ایرانی است و استاد دانشگاه است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p1-c2-mp-1',
    type: 'listen-minimal-pair',
    targetSkill: 'listening',
    targetConcept: 'voc-sensee',
    assessesConcepts: ['listen-vowel-length'],
    /* AUDIO-UNIT: minimal pair → the word's standalone asset. */
    audio: { unit: 'word', wordId: 'voc-sensee' },
    lineRef: L(8),
    difficulty: 3,
    promptFa: 'به واژه گوش بده و شکل درستِ آن را انتخاب کن.',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'せんせい', 'せんせ', 'せいせん', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«せんせ» کوتاه است — صدای آخر جا افتاده.',
      c: 'ترتیب موراها جابه‌جا شده — شنیده‌شده せ+ん+せ+い بود.',
    },
    feedback: {
      f1Fa: 'به تعداد موراها و کشیدگی آخر توجه کن.',
      f2HintFa: 'واژهٔ درست ۴ مورا دارد و با «せ» شروع می‌شود.',
      f3ExplainFa: 'شکل درست «せんせい» است.',
    },
    assessmentRole: 'practice',
  },
  // C3 — kana × chapter-word mix (2) — the Ch01 bridge (05B PRACTICE-1 C3)
  {
    id: 'ex-fm01-p1-c3-decode-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'voc-sensee',
    assessesConcepts: ['voc-sensee'],
    difficulty: 2,
    promptFa: 'با کاناهایی که در فصل ۰۱ آموختی بخوان: این واژهٔ همین فصل چیست؟',
    promptJa: 'せんせい',
    promptJaReading: 'sensee',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'sensee', 'sensei', 'sensen', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: { a: 'i کوتاه — استاندارد HANASO دوبل‌واکه است.', b: 'آخرین واکه n نیست.' },
    feedback: {
      f1Fa: 'واکهٔ پایانی بلند است — دوبل بنویس.',
      f2HintFa: 'せ+ん+せ+い.',
      f3ExplainFa: 'せんせい = sensee = استاد.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p1-c3-decode-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'voc-chuugokujin',
    assessesConcepts: ['voc-chuugokujin'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان. کدام خوانش درست است؟',
    promptJa: 'ちゅうごくじん',
    promptJaReading: 'chuugokujin',
    ...(() => {
      /* B2 §D3 — the joke «؟»-suffixed distractor (mixed Arabic mark on a
       * Latin word — the B1 §۴ corruption class) is replaced by a REAL
       * learner error: the dropped u of the «ku» mora. */
      const { options, correctOptionId } = o3('x', 'chuugokujin', 'chugokujin', 'chuugokjin', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«う» کشیده حذف شده و واژه کوتاه شده است.',
      c: 'در بخش «ごく» یک صدای «u» جا افتاده است.',
    },
    feedback: {
      f1Fa: 'به بخش کشیدهٔ اول واژه توجه کن.',
      f2HintFa: 'آن را تکه‌تکه بخوان: ちゅう + ごく + じん.',
      f3ExplainFa: 'خوانش درست «chuugokujin» است.',
    },
    assessmentRole: 'practice',
  },

  /* ════════════════════════ UNIT 02-2 · VOCAB-2 (stn-fm01-11-vocab2) ════════════════════════ */
  // recycling via READING (the Ch01 bridge — 05B C1 spirit; FSRS queue = not integrated)
  {
    id: 'ex-fm01-v2-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'voc-chuugokujin',
    assessesConcepts: ['voc-chuugokujin'],
    difficulty: 1,
    promptFa: 'برای مرور، واژه را بخوان و خوانش درستش را انتخاب کن.',
    promptJa: 'ちゅうごくじん',
    promptJaReading: 'chuugokujin',
    ...(() => {
      /* B2 §D6 — real learner-error distractors (the «؟»-suffixed joke
       * option was the B1 §۴ mixed-script corruption class). */
      const { options, correctOptionId } = o3('x', 'chuugokujin', 'chugokujin', 'chuugokjin', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'صدای کشیدهٔ «う» حذف شده است.',
      c: 'در بخش «ごく» یک «u» جا افتاده است.',
    },
    feedback: {
      f1Fa: 'به کشیدگی اول واژه دقت کن.',
      f2HintFa: 'تکه‌ها: ちゅう + ごく + じん.',
      f3ExplainFa: 'خوانش درست «chuugokujin» است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-v2-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'voc-nihonjin',
    assessesConcepts: ['voc-nihonjin'],
    difficulty: 1,
    promptFa: 'برای مرور، واژه را بخوان و خوانش درستش را انتخاب کن.',
    promptJa: 'にほんじん',
    promptJaReading: 'nihonjin',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'nihonjin', 'nihonjen', 'ninhonjin', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'یک «n» اضافه در وسط واژه آمده است.',
      a: 'حرف «i» میان «n» و «j» جا افتاده است — «にほんじん» با i نوشته می‌شود.',
    },
    feedback: {
      f1Fa: 'این واژه را مورا‌به‌مورا بخوان.',
      f2HintFa: 'تکه‌ها: に + ほ + ん + じ + ん.',
      f3ExplainFa: 'خوانش درست «nihonjin» است.',
    },
    assessmentRole: 'practice',
  },
  // new words (3)
  {
    id: 'ex-fm01-v2-aud-1',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-kankokujin',
    /* AUDIO-UNIT: word-level question → the word's standalone asset. */
    audio: { unit: 'word', wordId: 'voc-kankokujin' },
    difficulty: 2,
    promptFa: 'این واژه را بشنو. کدام ملیت است؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'اهل کرهٔ جنوبی', 'اهل چین', 'اهل ژاپن', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«اهل چین» می‌شود ちゅうごくじん.',
      c: '«اهل ژاپن» می‌شود にほんじん.',
    },
    feedback: {
      f1Fa: 'به بخش آغازین واژه گوش بده.',
      f2HintFa: 'واژه با «かんこく» آغاز می‌شود.',
      f3ExplainFa: '«かんこくじん» یعنی «اهل کرهٔ جنوبی».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-v2-card-kankokujin',
  },
  {
    id: 'ex-fm01-v2-aud-2',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-kara',
    /* AUDIO-UNIT: a grammar-particle FUNCTION question — grammar taught in
     * sentence form plays the SENTENCE carrying that grammar (かんこくから
     * きました), not Kim's whole 3-sentence line 12. */
    audio: { unit: 'sentence', text: 'かんこくから きました。' },
    difficulty: 1,
    promptFa: 'این جمله را بشنو. «から» در این جمله چه نقشی دارد؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'مبدأ/خاستگاه را نشان می‌دهد («از …»)',
        'مقصد را نشان می‌دهد («به …»)',
        'مکانِ بودن را نشان می‌دهد («در …»)',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«به» معنی から نیست؛ اینجا داریم مبدأ را می‌گوییم.',
      c: 'から برای مکانِ بودن «در» استفاده نمی‌شود.',
    },
    feedback: {
      f1Fa: '«から» بعد از نام مکان می‌آید و مبدأ یا خاستگاه را نشان می‌دهد.',
      f2HintFa: 'جمله یعنی «از کرهٔ جنوبی آمده‌ام».',
      f3ExplainFa: 'در «かんこくから きました»، واژهٔ «から» یعنی «از» و پس از نام مکان قرار می‌گیرد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-v2-card-kara',
  },
  {
    id: 'ex-fm01-v2-txt-1',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'voc-kimashita',
    lineRef: L(12),
    difficulty: 2,
    promptFa: 'معنی «きました» چیست؟',
    promptJa: 'きました',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'آمد / آمده‌ام', 'می‌آید (الان/معمولاً)', 'خواهد آمد', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'این معنی حال/عادت نیست؛ شکل جمله دربارهٔ آمدنِ انجام‌شده است.',
      b: 'این معنی آینده نیست.',
    },
    feedback: {
      f1Fa: 'این واژه شکل گذشتهٔ مودبانهٔ «آمدن» است.',
      f2HintFa: 'در جملهٔ کیم یعنی «از کرهٔ جنوبی آمده‌ام».',
      f3ExplainFa: '«きました» یعنی «آمد / آمده‌ام».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-v2-card-kimashita',
  },

  /* ════════════════════════ GRAMMAR-3 も (stn-fm01-12-grammar-mo) ════════════════════════ */
  {
    id: 'ex-fm01-g3-cloze-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-mo',
    lineRef: L(9),
    difficulty: 2,
    promptFa: 'جای خالی را کامل کن: «کیم هم چینی است؟»',
    promptJa: 'キムさん___ ちゅうごくじんですか。',
    clozeTokens: ['キムさん', null, 'ちゅうごくじんですか', '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'も', 'は', 'か', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«は» فقط موضوع را نشان می‌دهد و معنی «هم» نمی‌دهد.',
      c: '«か» در پایان جملهٔ سؤال می‌آید، نه در جای خالی وسط جمله.',
    },
    feedback: {
      f1Fa: 'وقتی می‌خواهی بگویی «هم مثل قبلی»، از も استفاده می‌کنیم.',
      f2HintFa: 'یامادا می‌خواهد بداند کیم هم مثل سورا چینی است یا نه.',
      f3ExplainFa: 'جملهٔ درست: «キムさんも ちゅうごくじんですか».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g3-rule',
  },
  {
    id: 'ex-fm01-g3-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-mo',
    lineRef: L(9),
    difficulty: 2,
    promptFa: 'اگر پیش‌تر دربارهٔ استاد بودنِ شخص دیگری صحبت کرده‌ایم، جملهٔ «من هم استاد هستم» را بساز.',
    chips: [
      { id: 'g1', ja: 'わたしも' },
      { id: 'g2', ja: 'せんせい' },
      { id: 'g3', ja: 'です。' },
    ],
    acceptedChipOrder: ['g1', 'g2', 'g3'],
    feedback: {
      f1Fa: 'اینجا می‌خواهی خودت را به همان گروه اضافه کنی.',
      f2HintFa: 'برای رساندن معنی «من هم»، ضمیر را همراه ذرهٔ «هم» در ابتدای جمله بیاور.',
      f3ExplainFa: '«わたしも せんせいです» یعنی «من هم استاد هستم».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g3-rule',
    distractorRationaleFa: {},
  },

  /* ════════════════════════ GRAMMAR-4 ではありません (stn-fm01-13-grammar-dewa) ════════════════════════ */
  {
    id: 'ex-fm01-g4-cloze-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-dewa-arimasen',
    lineRef: L(10),
    difficulty: 2,
    promptFa: 'جای خالی را کامل کن: «کیم چینی نیست؛ اهل کرهٔ جنوبی است.»',
    promptJa: 'キムさんは ちゅうごくじん___。かんこくじんです。',
    clozeTokens: ['キムさんは', 'ちゅうごくじん', null, '。', 'かんこくじんです', '。'],
    ...(() => {
      /* B3 §D — でした was never taught in this chapter (the unlearned-surface
       * law): the distractors are now both real, learned endings. */
      const { options, correctOptionId } = o3('x', 'では ありません', 'です', 'ですか', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«です» جمله را مثبت می‌کند، اما جمله باید منفی باشد.',
      b: '«ですか» سؤال می‌سازد، نه جملهٔ خبری منفی.',
    },
    feedback: {
      f1Fa: 'جملهٔ اول باید بگوید «چینی نیست».',
      f2HintFa: 'برای نفی مودبانه، شکل منفیِ پایان‌بندی را به‌جای شکل مثبت در جای خالی بگذار.',
      f3ExplainFa: 'جملهٔ درست: «キムさんは ちゅうごくじんでは ありません。かんこくじんです».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g4-rule',
  },
  {
    id: 'ex-fm01-g4-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-dewa-arimasen',
    lineRef: L(10),
    difficulty: 3,
    promptFa: 'جملهٔ «ژاپنی نیستم؛ ایرانی هستم» را بساز.',
    chips: [
      { id: 'n1', ja: 'にほんじん' },
      { id: 'n2', ja: 'では' },
      { id: 'n3', ja: 'ありません。' },
      { id: 'n4', ja: 'イランじんです。' },
    ],
    acceptedChipOrder: ['n1', 'n2', 'n3', 'n4'],
    feedback: {
      f1Fa: 'ابتدا بگو ژاپنی نیستی و بعد ملیت درست را بیان کن.',
      f2HintFa: 'برای نفی مودبانه از شکل منفیِ پایان‌بندی و برای جملهٔ مثبت از شکل مثبتش استفاده کن.',
      f3ExplainFa: '«にほんじんでは ありません。イランじんです» یعنی «ژاپنی نیستم؛ ایرانی هستم».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g4-rule',
    distractorRationaleFa: {},
  },

  /* ════════════════════════ EXPRESSION-2 (stn-fm01-14-expression) ════════════════════════ */
  /* B4-REBUILD §D3 — the packet engages (C-first-engage): one d1
   * recognition right after each card, answerable from the card itself. */
  {
    id: 'ex-fm01-e2-engage-1',
    type: 'cloze',
    targetSkill: 'expression',
    targetConcept: 'chrk-iie',
    lineRef: L(10),
    difficulty: 1,
    promptFa: 'سورا می‌خواهد حدس یامادا را رد کند. جمله را با واژهٔ درست شروع کن.',
    promptJa: '___、キムさんは ちゅうごくじんでは ありません。',
    clozeTokens: [null, '、キムさんは ちゅうごくじんでは ありません。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'いいえ', 'はい', 'そうですか', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«はい» یعنی تأیید می‌کنی، اما اینجا باید رد کنی.',
      c: '«そうですか» واکنش به شنیدن خبر تازه است، نه رد کردن یک حدس.',
    },
    feedback: {
      f1Fa: 'برای رد مودبانهٔ یک حدس نادرست، اول «نه» می‌گویی.',
      f2HintFa: 'بعد از این واژه، جواب درست هم گفته می‌شود.',
      f3ExplainFa: 'جواب درست «いいえ» است: «いいえ、キムさんは ちゅうごくじんでは ありません».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-e2-resp-1',
    type: 'response-select',
    targetSkill: 'expression',
    targetConcept: 'chrk-iie',
    lineRef: L(10),
    difficulty: 2,
    promptFa: 'کسی دربارهٔ ملیت تو یک حدس اشتباه زده است. اول چه می‌گویی؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'いいえ', 'はい', 'そうですか', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'اگر «はい» بگویی، یعنی همان حدس اشتباه را تأیید کرده‌ای.',
      c: '«そうですか» برای وقتی است که خبر تازه می‌شنوی، نه وقتی می‌خواهی اصلاح کنی.',
    },
    feedback: {
      f1Fa: 'اول باید نشان بدهی حدس درست نبوده است.',
      f2HintFa: 'بعد از این واژه، معمولاً توضیح درست را هم می‌گویی.',
      f3ExplainFa: 'پاسخ درست «いいえ» است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e2-card-iie',
  },
  {
    id: 'ex-fm01-e2-engage-2',
    type: 'cloze',
    targetSkill: 'expression',
    targetConcept: 'chrk-soodesuka',
    lineRef: L(11),
    difficulty: 1,
    promptFa: 'یامادا یک خبر تازه شنیده است. واکنش طبیعی او چیست؟',
    promptJa: 'キムさんは かんこくじんです。___。',
    clozeTokens: ['キムさんは かんこくじんです。', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'そうですか', 'いいえ', 'はじめまして', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«いいえ» برای رد کردن است، اما اینجا خبری رد نشده.',
      b: '«はじめまして» برای شروع آشنایی است.',
    },
    feedback: {
      f1Fa: 'وقتی خبر تازه‌ای می‌شنوی، این واکنش طبیعی است.',
      f2HintFa: 'معنی‌اش نزدیک به «آها، این‌طور است» است.',
      f3ExplainFa: 'جواب درست «そうですか» است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-e2-resp-2',
    type: 'response-select',
    targetSkill: 'expression',
    targetConcept: 'chrk-soodesuka',
    lineRef: L(11),
    difficulty: 2,
    promptFa: 'دوستت اطلاعات تازه‌ای به تو می‌گوید. کدام واکنش مناسب‌تر است؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'そうですか', 'はじめまして', 'よろしく おねがいします', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'این برای اولین دیدار است.',
      c: 'این جملهٔ پایان معرفی است.',
    },
    feedback: {
      f1Fa: 'اینجا نه معرفی می‌کنی و نه رد؛ فقط به خبر تازه واکنش می‌دهی.',
      f2HintFa: 'این عبارت نشان می‌دهد خبر را شنیده‌ای و فهمیده‌ای.',
      f3ExplainFa: 'پاسخ درست «そうですか» است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e2-card-soodesuka',
  },
  {
    id: 'ex-fm01-e2-engage-3',
    type: 'cloze',
    targetSkill: 'expression',
    targetConcept: 'chrk-wakarimashita',
    lineRef: L(11),
    difficulty: 1,
    promptFa: 'یامادا بعد از شنیدن توضیح، می‌گوید فهمیده است. جمله را کامل کن.',
    promptJa: 'そうですか。___。',
    clozeTokens: ['そうですか。', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'わかりました', 'いいえ', 'はじめまして', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«いいえ» رد کردن است، نه نشان دادن فهمیدن.',
      c: '«はじめまして» ربطی به فهمیدن خبر ندارد.',
    },
    feedback: {
      f1Fa: 'این واژه یعنی «فهمیدم / متوجه شدم».',
      f2HintFa: 'بعد از واکنش به خبر تازه، این جمله می‌آید.',
      f3ExplainFa: 'جملهٔ درست: «そうですか。わかりました».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-e2-order-1',
    type: 'dialogue-order',
    targetSkill: 'expression',
    targetConcept: 'chrk-wakarimashita',
    lineRef: L(11),
    difficulty: 2,
    promptFa: 'دو واکنش یامادا در خط ۱۱ را به ترتیب درست بچین.',
    chunks: [
      { id: 'z1', ja: 'そうですか。' },
      { id: 'z2', ja: 'わかりました。' },
    ],
    correctOrder: ['z1', 'z2'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'اول واکنش به خبر، بعد اعلام فهمیدن.',
      f2HintFa: 'اول «آها، این‌طور» بعد «فهمیدم».',
      f3ExplainFa: 'ترتیب درست: «そうですか。わかりました».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e2-card-soodesuka',
  },

  {
    id: 'ex-fm01-e2-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'chrk-iie',
    lineRef: L(10),
    difficulty: 3,
    promptFa: 'جملهٔ کاملِ اصلاح را بساز: «نه، کیم چینی نیست؛ اهل کرهٔ جنوبی است.»',
    chips: [
      { id: 'ii1', ja: 'いいえ、' },
      { id: 'ii2', ja: 'キムさんは' },
      { id: 'ii3', ja: 'ちゅうごくじんでは' },
      { id: 'ii4', ja: 'ありません。' },
      { id: 'ii5', ja: 'かんこくじんです。' },
    ],
    acceptedChipOrder: ['ii1', 'ii2', 'ii3', 'ii4', 'ii5'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'یک اصلاح مودبانه معمولاً سه بخش دارد: نه + جملهٔ منفی + جواب درست.',
      f2HintFa: 'با «いいえ» شروع کن و با «かんこくじんです» تمام کن.',
      f3ExplainFa: 'جملهٔ درست: «いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-e2-card-iie',
  },

  /* ════════════════════════ LISTEN-2 (stn-fm01-15-listen) ════════════════════════ */
  {
    id: 'ex-fm01-l2-engage-1',
    type: 'listen-minimal-pair',
    targetSkill: 'listening',
    targetConcept: 'voc-kankokujin',
    assessesConcepts: ['listen-nasal-mora'],
    /* B3 §D (the B2 §۲ pattern): the station's NEW concept (the nasal
     * mora) is TAUGHT by blk-l2-nm-rule BEFORE it is tested — this d1
     * engagement recognizes the modeled form right off the rule card.
     * AUDIO-UNIT: the tested surface is the country form かんこく — its
     * standalone word-form asset (the same form the rule card models). */
    audio: { unit: 'word-form', text: 'かんこく', wordId: 'voc-kankokujin' },
    lineRef: L(10),
    difficulty: 1,
    promptFa: 'به این بخش از واژه گوش بده. کدام شکل درست را می‌شنوی؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'かんこく', 'かこく', 'かんこ', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'در این گزینه صدای بینی‌دارِ «ん» حذف شده است.',
      c: 'در این گزینه بخش پایانیِ «く» حذف شده است.',
    },
    feedback: {
      f1Fa: 'پس از か، یک صدای بینی‌دارِ مستقل می‌آید؛ آن را حذف نکن.',
      f2HintFa: 'این بخش ۴ مورا دارد: か・ん・こ・く.',
      f3ExplainFa: 'شکل درست «かんこく» است؛ «ん» یک مورا و بخش مستقلی از تلفظ واژه است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-l2-nm-rule',
  },
  {
    id: 'ex-fm01-l2-gist-1',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'identity-vocab-core',
    assessesConcepts: ['gr-kara-kimashita', 'chrk-hajimemashite'],
    audioLineRef: L(12),
    lineRef: L(12),
    difficulty: 2,
    /* AUDIO-UNIT: line-level comprehension — the correct unit; the label
     * was renumbered to the REAL line (L12 = Kim's introduction — the old
     * «خط ۱۳» text was off by one). */
    promptFa: 'خط ۱۲ را گوش بده (یا در مکالمه مرور کن). کیم در این خط چه می‌کند؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'خودش را معرفی می‌کند و می‌گوید از کرهٔ جنوبی آمده است',
        'سفارش می‌دهد',
        'دربارهٔ علی سؤال می‌پرسد',
        1,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'در این خط سفارشی داده نمی‌شود.',
      c: 'سؤال دربارهٔ علی مربوط به بخش قبلی مکالمه است.',
    },
    feedback: {
      f1Fa: 'این خط یک معرفی کوتاه کامل است.',
      f2HintFa: 'در این خط هم «はじめまして» هست و هم «から きました».',
      f3ExplainFa: 'کیم خودش را معرفی می‌کند و می‌گوید از کرهٔ جنوبی آمده است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-l2-mp-1',
    type: 'listen-minimal-pair',
    targetSkill: 'listening',
    targetConcept: 'voc-kankokujin',
    assessesConcepts: ['listen-nasal-mora'],
    /* B3 §D — AUDIO-UNIT: the independent item discriminates the FULL
     * nationality word (かんこくじん — the word's own standalone asset), a
     * different surface from the rule card / engagement's country form;
     * the distractors are real learner errors (dropped ん / dropped く). */
    audio: { unit: 'word', wordId: 'voc-kankokujin' },
    lineRef: L(10),
    difficulty: 3,
    promptFa: 'به واژه گوش بده و شکل درستِ آن را انتخاب کن.',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'かんこくじん (اهل کرهٔ جنوبی)', 'かこくじん', 'かんこじん', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'در این گزینه، مورای ん حذف شده است.',
      c: 'در این گزینه، علاوه بر ん، مورای く هم حذف شده است.',
    },
    feedback: {
      f1Fa: 'به «ん» و «く» در میانهٔ واژه دقت کن.',
      f2HintFa: '«かんこくじん» شش مورا دارد: か・ん・こ・く・じ・ん.',
      f3ExplainFa: 'شکل درست «かんこくじん» است؛ یعنی «اهل کرهٔ جنوبی».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-l2-who-1',
    type: 'speaker-identify',
    targetSkill: 'listening',
    targetConcept: 'identity-vocab-core',
    assessesConcepts: ['voc-kankokujin', 'gr-dewa-arimasen'],
    audioLineRef: L(10),
    lineRef: L(10),
    difficulty: 2,
    promptFa: 'خط ۱۰ را گوش بده (یا در مکالمه مرور کن). این ردّ مودبانه را چه کسی می‌گوید؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'سورا', 'یامادا', 'کیم', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'یامادا حدس را زده بود، نه کسی که آن را اصلاح کند.',
      c: 'کیم موضوع این جمله است، اما گویندهٔ آن نیست.',
    },
    feedback: {
      f1Fa: 'این جمله یک اصلاح مودبانه دربارهٔ کیم است.',
      f2HintFa: 'این رد دربارهٔ کیم است — کیم خودش تازه رسیده است؛ جواب درست را کسی دیگر می‌دهد.',
      f3ExplainFa: 'گوینده سوراست: او می‌گوید کیم چینی نیست و اهل کرهٔ جنوبی است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-l2-aud-1',
    type: 'audio-meaning',
    targetSkill: 'listening',
    targetConcept: 'listen-final-intonation',
    assessesConcepts: ['gr-mo'],
    audioLineRef: L(9),
    lineRef: L(9),
    difficulty: 2,
    /* AUDIO-UNIT: sentence-TYPE question (question vs statement) — the
     * line unit is the correct unit here; the label was renumbered to the
     * REAL line (L9 = キムさんも ちゅうごくじんですか — the old «خط ۱۰» text
     * pointed at the wrong line). */
    promptFa: 'خط ۹ را گوش بده. یامادا چه نوع جمله‌ای گفت؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'پرسش بله/خیر (آهنگ پایانی بالا)',
        'خبر ساده (آهنگ پایانی پایین)',
        'جملهٔ منفی',
        1,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'خبر ساده با آهنگ پایانی پایین گفته می‌شود؛ این جمله بالا تمام شد و «か» داشت.',
      c: 'جملهٔ منفی در این فصل با «では ありません» ساخته می‌شود؛ این جمله پرسشی بود و «か» داشت.',
    },
    feedback: {
      f1Fa: 'آهنگ پایانی بالا + «ですか» = پرسش.',
      f2HintFa: 'دربارهٔ کیم و شبیه‌بودن به سورا — با «も».',
      f3ExplainFa: '«キムさんも ちゅうごくじんですか» = پرسش با «も».',
    },
    assessmentRole: 'practice',
  },

  /* ════════════════════════ GRAMMAR-5 〜から きました (stn-fm01-16-grammar-kara) ════════════════════════ */
  {
    id: 'ex-fm01-g5-order-1',
    type: 'word-order',
    targetSkill: 'grammar',
    targetConcept: 'gr-kara-kimashita',
    lineRef: L(12),
    difficulty: 2,
    promptFa: 'جملهٔ «از کرهٔ جنوبی آمده‌ام» را بساز.',
    chunks: [
      { id: 'k1', ja: 'かんこくから' },
      { id: 'k2', ja: 'きました' },
    ],
    correctOrder: ['k1', 'k2'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'اول نام مکان و から را بیاور؛ بعد فعل را قرار بده.',
      f2HintFa: 'در این ساخت، から پس از نام مکان می‌آید.',
      f3ExplainFa: '«かんこくから きました» یعنی «از کرهٔ جنوبی آمده‌ام».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g5-rule',
  },
  {
    id: 'ex-fm01-g5-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-kara-kimashita',
    lineRef: L(12),
    difficulty: 2,
    promptFa: 'جملهٔ «از ایران آمده‌ام» را بساز.',
    chips: [
      { id: 'i1', ja: 'イランから' },
      { id: 'i2', ja: 'きました。' },
    ],
    acceptedChipOrder: ['i1', 'i2'],
    feedback: {
      f1Fa: 'فقط دو تکه لازم داری: مکان + از، و فعل.',
      f2HintFa: 'اول نام کشور همراه ذرهٔ «از»، بعد فعلِ آمدن.',
      f3ExplainFa: 'جملهٔ درست: «イランから きました».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-g5-rule',
    distractorRationaleFa: {},
  },

  /* ════════════════════════ PRACTICE-2 (stn-fm01-17-practice) ════════════════════════ */
  // C2 mixed (3)
  {
    id: 'ex-fm01-p2-c2-cloze-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-mo',
    lineRef: L(9),
    difficulty: 2,
    promptFa: 'اگر پیش‌تر گفته شده باشد که شخص دیگری ایرانی است، جملهٔ «من هم ایرانی هستم» را کامل کن.',
    promptJa: 'わたし___ イランじんです。',
    clozeTokens: ['わたし', null, 'イランじんです', '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'も', 'は', 'ね', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«は» معنی «هم» نمی‌دهد.',
      c: '«ね» در این جای جمله قرار نمی‌گیرد.',
    },
    feedback: {
      f1Fa: 'در این جمله می‌خواهی خودت را به گروه قبلی اضافه کنی.',
      f2HintFa: 'برای رساندن معنی «هم»، در این الگو از も استفاده می‌شود.',
      f3ExplainFa: '«わたしも イランじんです» یعنی «من هم ایرانی هستم».',
    },
    assessmentRole: 'practice',
  },
  /* B4-REBUILD §D5 — the guided self-intro step (C-guided-first): a d2
   * assembly of the familiar frame BEFORE the independent d3 builds. */
  {
    id: 'ex-fm01-p2-c2-guide-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'self-intro-production',
    assessesConcepts: ['gr-desu-identity'],
    difficulty: 2,
    promptFa: 'جملهٔ «از آشنایی خوشبختم؛ من استاد هستم» را بساز.',
    chips: [
      { id: 'gs1', ja: 'はじめまして、' },
      { id: 'gs2', ja: 'わたしは' },
      { id: 'gs3', ja: 'せんせいです。' },
    ],
    acceptedChipOrder: ['gs1', 'gs2', 'gs3'],
    feedback: {
      f1Fa: 'این یک معرفی کوتاه دو‌بخشی است.',
      f2HintFa: 'اول عبارت شروع آشنایی می‌آید، بعد جملهٔ معرفی.',
      f3ExplainFa: 'جملهٔ درست: «はじめまして、わたしは せんせいです».',
    },
    assessmentRole: 'practice',
    distractorRationaleFa: {},
  },
  {
    id: 'ex-fm01-p2-c2-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'gr-dewa-arimasen',
    lineRef: L(10),
    difficulty: 3,
    promptFa: 'جملهٔ «کیم چینی نیست؛ اهل کرهٔ جنوبی است» را بساز.',
    chips: [
      { id: 'x1', ja: 'キムさんは' },
      { id: 'x2', ja: 'ちゅうごくじんでは' },
      { id: 'x3', ja: 'ありません。' },
      { id: 'x4', ja: 'かんこくじんです。' },
    ],
    acceptedChipOrder: ['x1', 'x2', 'x3', 'x4'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'اول جملهٔ منفی را کامل کن؛ سپس اطلاعات درست را بگو.',
      f2HintFa: 'پس از ちゅうごくじん، عبارت では ありません می‌آید.',
      f3ExplainFa:
        '«キムさんは ちゅうごくじんでは ありません。かんこくじんです» یعنی «کیم چینی نیست؛ اهل کرهٔ جنوبی است».',
    },
    assessmentRole: 'practice',
  },
  // C2 mixed (4)
  {
    id: 'ex-fm01-p2-c2-prod-2',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'self-intro-production',
    assessesConcepts: ['gr-desu-identity', 'gr-kara-kimashita'],
    lineRef: L(12),
    difficulty: 3,
    promptFa: 'برای تمرین، این دو جملهٔ نمونه را بساز: «من ایرانی هستم. از ایران آمده‌ام.»',
    chips: [
      { id: 'si1', ja: 'わたしは' },
      { id: 'si2', ja: 'イランじんです。' },
      { id: 'si3', ja: 'イランから' },
      { id: 'si4', ja: 'きました。' },
    ],
    acceptedChipOrder: ['si1', 'si2', 'si3', 'si4'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'در جملهٔ اول هویت را می‌گویی و در جملهٔ دوم خاستگاه را.',
      f2HintFa: 'جملهٔ اول با です و جملهٔ دوم با きました تمام می‌شود.',
      f3ExplainFa: '«わたしは イランじんです。イランから きました» یعنی «من ایرانی هستم. از ایران آمده‌ام».',
    },
    assessmentRole: 'practice',
  },
  // C1 — warm-up recycling via reading (2)
  {
    id: 'ex-fm01-p2-c1-decode-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'voc-daigaku',
    assessesConcepts: ['voc-daigaku'],
    difficulty: 1,
    promptFa: 'برای شروع، واژه را بخوان و خوانش درستش را انتخاب کن.',
    promptJa: 'だいがく',
    promptJaReading: 'daigaku',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'daigaku', 'daigaki', 'digaku', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'پایان واژه «く» است، نه «ki».',
      b: 'بخش «だい» کشیده است و نباید کوتاه خوانده شود.',
    },
    feedback: {
      f1Fa: 'به کشیدگی و موراهای واژه دقت کن.',
      f2HintFa: 'تکه‌ها: だ + い + が + く.',
      f3ExplainFa: 'خوانش درست «daigaku» است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p2-c1-decode-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'voc-kankokujin',
    assessesConcepts: ['voc-kankokujin'],
    difficulty: 2,
    promptFa: 'برای شروع، واژه را بخوان و خوانش درستش را انتخاب کن.',
    promptJa: 'かんこくじん',
    promptJaReading: 'kankokujin',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'kankokujin', 'kakokujin', 'kankojin', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«ん» را حذف نکن.',
      c: '«く» را حذف نکن.',
    },
    feedback: {
      f1Fa: 'این واژه چند مورا دارد و «ん» هم در آن هست.',
      f2HintFa: 'تکه‌ها: か + ん + こ + く + じ + ん.',
      f3ExplainFa: 'خوانش درست «kankokujin» است.',
    },
    assessmentRole: 'practice',
  },
  // C3 — real interleaving of both units (3)
  {
    id: 'ex-fm01-p2-c3-cloze-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-qa',
    assessesConcepts: ['gr-desu-qa', 'gr-mo'],
    lineRef: L(9),
    difficulty: 3,
    promptFa: 'جای خالی‌ها را کامل کن: «آیا کیم هم چینی است؟»',
    promptJa: 'キムさん___ ちゅうごくじんです___。',
    clozeTokens: ['キムさん', null, 'ちゅうごくじんです', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'も + か', 'は + ね', 'は + か', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'این گزینه هم «هم» را نمی‌رساند و هم سؤال بله/خیر نمی‌سازد.',
      c: 'این گزینه سؤال می‌سازد، اما معنی «هم» را ندارد.',
    },
    feedback: {
      f1Fa: 'این جمله هم معنی «هم» دارد و هم یک سؤال بله/خیر است.',
      f2HintFa: 'برای «هم» از も و برای سؤال از か استفاده کن.',
      f3ExplainFa: '«キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p2-c3-cloze-2',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-dewa-arimasen',
    assessesConcepts: ['gr-desu-identity', 'gr-dewa-arimasen'],
    lineRef: L(10),
    difficulty: 3,
    promptFa: 'تأیید یا نفی؟ «علی ایرانی است» / «علی ژاپنی نیست»',
    promptJa: 'アリさんは イランじん___。にほんじん___。',
    clozeTokens: ['アリさんは', 'イランじん', null, '。', 'にほんじん', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'です + では ありません',
        'では ありません + です',
        'です + です',
        2,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: { a: 'برعکس شد!', b: 'جملهٔ دوم نفی لازم دارد.' },
    feedback: {
      f1Fa: 'اولی خبر مثبت، دومی نفی.',
      f2HintFa: 'ایرانی است / ژاپنی نیست.',
      f3ExplainFa: 'イランじんです。にほんじんでは ありません。',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-p2-c3-order-1',
    type: 'dialogue-order',
    targetSkill: 'expression',
    targetConcept: 'gr-kara-kimashita',
    assessesConcepts: ['gr-kara-kimashita', 'chrk-hajimemashite'],
    lineRef: L(12),
    difficulty: 3,
    promptFa: 'جمله‌های معرفی کیم (خط ۱۲) را به ترتیب درست بچین.',
    chunks: [
      { id: 'y1', ja: 'はじめまして、キムです。' },
      { id: 'y2', ja: 'かんこくから きました。' },
      { id: 'y3', ja: 'よろしく おねがいします。' },
    ],
    correctOrder: ['y1', 'y2', 'y3'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'معرفی کوتاه با سلام شروع می‌شود و به فرمول پایانی می‌رسد.',
      f2HintFa: 'اول شروع آشنایی و نام، بعد خاستگاه، بعد جملهٔ پایان معرفی.',
      f3ExplainFa:
        'ترتیب درست همان معرفی کیم است: «はじめまして、キムです。かんこくから きました。よろしく おねがいします».',
    },
    assessmentRole: 'practice',
  },

  /* ════════════════════════ OPTIONAL BRANCHES ════════════════════════ */
  // OPT-DEEPDIVE-1 «کشورها و زبان‌ها» — recognition layer (no cards — DD-093)
  {
    id: 'ex-fm01-od1-resp-1',
    type: 'response-select',
    targetSkill: 'vocab',
    targetConcept: 'country-pattern',
    lineRef: L(10),
    difficulty: 1,
    promptFa: 'اگر بخواهی با همان الگوی این فصل بگویی «آمریکایی»، کدام شکل درست است؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'アメリカじん', 'アメリカご', 'アメリカさん', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«ご» برای «زبان» می‌آید، نه برای «اهل کشور».',
      c: '«さん» برای اسم افراد است، نه برای ملیت.',
    },
    feedback: {
      f1Fa: 'الگوی ملیت در این فصل «نام کشور + じん» بود.',
      f2HintFa: 'همان کاری را بکن که با にほん و かんこく دیدی.',
      f3ExplainFa: 'شکل درست «アメリカじん» است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-od1-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'country-pattern',
    lineRef: L(8),
    difficulty: 2,
    promptFa: 'جملهٔ «من ایرانی هستم» را بساز.',
    chips: [
      { id: 'cp1', ja: 'わたしは' },
      { id: 'cp2', ja: 'イランじん' },
      { id: 'cp3', ja: 'です' },
    ],
    acceptedChipOrder: ['cp1', 'cp2', 'cp3'],
    feedback: {
      f1Fa: 'این همان الگوی آشنای معرفی است.',
      f2HintFa: 'موضوع + ملیت + پایان‌بندی مؤدبانه.',
      f3ExplainFa: 'جملهٔ درست: «わたしは イランじんです».',
    },
    assessmentRole: 'practice',
    distractorRationaleFa: {},
  },
  // OPT-DEEPDIVE-2 «شغل‌ها» — supplementary words (opt-in only — DD-093)
  {
    id: 'ex-fm01-od2-resp-1',
    type: 'response-select',
    targetSkill: 'vocab',
    targetConcept: 'jobs-recognition',
    lineRef: L(8),
    difficulty: 1,
    promptFa: '«エンジニア» یعنی چه؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'مهندس', 'پزشک', 'کارمند شرکت', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«پزشک» در این ایستگاه با «いしゃ» آمده است.',
      c: '«کارمند شرکت» با «かいしゃいん» آمده است.',
    },
    feedback: {
      f1Fa: 'این واژه شبیه تلفظ انگلیسیِ همان شغل است.',
      f2HintFa: 'به صدای «اِن‌جینیا» فکر کن.',
      f3ExplainFa: '«エンジニア» یعنی «مهندس».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-od2-resp-2',
    type: 'response-select',
    targetSkill: 'vocab',
    targetConcept: 'jobs-recognition',
    lineRef: L(8),
    difficulty: 1,
    promptFa: '«かいしゃいん» یعنی چه؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'کارمند شرکت', 'پزشک', 'استاد دانشگاه', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«پزشک» با «いしゃ» آمده است.',
      c: '«استاد دانشگاه» را در این فصل با «だいがくの せんせい» دیدی.',
    },
    feedback: {
      f1Fa: 'این واژه از دو بخش ساخته شده: «かいしゃ» (شرکت) و «いん» (عضو/کارمند).',
      f2HintFa: 'به معنی بخش اول واژه فکر کن: شرکت.',
      f3ExplainFa: '«かいしゃいん» یعنی «کارمند شرکت».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-od2-prod-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'jobs-recognition',
    lineRef: L(8),
    difficulty: 2,
    promptFa: 'جملهٔ «من مهندس هستم» را بساز.',
    chips: [
      { id: 'jb1', ja: 'わたしは' },
      { id: 'jb2', ja: 'エンジニア' },
      { id: 'jb3', ja: 'です' },
    ],
    acceptedChipOrder: ['jb1', 'jb2', 'jb3'],
    feedback: {
      f1Fa: 'این همان الگوی آشنای معرفی هویت/شغل است.',
      f2HintFa: 'موضوع + شغل + پایان‌بندی مؤدبانه.',
      f3ExplainFa: 'جملهٔ درست: «わたしは エンジニアです».',
    },
    assessmentRole: 'practice',
    distractorRationaleFa: {},
  },
  // OPT-REVIEW-2 «دریل تمایزی»
  {
    id: 'ex-fm01-or2-mp-1',
    type: 'listen-minimal-pair',
    targetSkill: 'listening',
    targetConcept: 'voc-sensee',
    assessesConcepts: ['listen-vowel-length'],
    /* AUDIO-UNIT: minimal pair → the word's standalone asset. */
    audio: { unit: 'word', wordId: 'voc-sensee' },
    lineRef: L(8),
    difficulty: 3,
    promptFa: 'به واژه گوش بده و شکل درستِ آن را انتخاب کن.',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'せんせい', 'せんせ', 'せんせえ', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      c: '«せんせえ» کششِ پایانی را با «え+え» می‌نویسد؛ املای درستِ این واژه «え+い» است — همان せんせい.',
      a: 'صدای آخر کوتاه است — «せんせ» ناقص است؛ آخرین واکه جا افتاده.',
    },
    feedback: {
      f1Fa: 'به کشیدگی آخر واژه توجه کن.',
      f2HintFa: 'واژهٔ درست ۴ مورا دارد: せ・ん・せ・い.',
      f3ExplainFa: 'شکل درست «せんせい» است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-or2-cloze-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-qa',
    assessesConcepts: ['gr-desu-qa', 'gr-desu-identity'],
    lineRef: L(5),
    difficulty: 2,
    promptFa: 'کدام پایان برای جملهٔ «پس شما سورا-سان هستید» مناسب است؟',
    promptJa: 'ソラさん___。',
    clozeTokens: ['ソラさん', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'ですね', 'ですか', 'です', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«ですか» سؤال مستقیم می‌سازد.',
      b: '«です» خبر ساده است؛ اینجا تأیید می‌خواهیم.',
    },
    feedback: {
      f1Fa: 'گوینده برداشت خود را از نامی که شنیده، مودبانه تأیید می‌کند.',
      f2HintFa: 'در اینجا سؤال مستقیم پرسیده نمی‌شود؛ برداشت گوینده تأیید می‌شود.',
      f3ExplainFa: '«ソラさんですね» یعنی «پس شما سورا-سان هستید».',
    },
    assessmentRole: 'practice',
  },

  /* ════════════════════════ MASTERY GATE BANK (M1..M5 — non-overlapping pool) ════════════════════════ */
  // M1 — معنای کلیدی مکالمه (30%)
  {
    id: 'ex-fm01-gate-m1-1',
    type: 'meaning-select',
    targetSkill: 'grammar',
    targetConcept: 'gr-mo',
    lineRef: L(9),
    difficulty: 2,
    promptFa: 'در خط ۹، «も» چه معنایی به جمله می‌دهد؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'نشان می‌دهد کیم هم مثل سورا چینی است',
        'جمله را به سؤال تبدیل می‌کند',
        'جمله را منفی می‌کند',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'سؤال بودن جمله را か نشان می‌دهد؛ も معنی «هم» دارد.',
      c: 'برای منفی‌کردن جمله در این فصل از では ありません استفاده می‌کنیم.',
    },
    feedback: {
      f1Fa: 'به معنی «هم» توجه کن.',
      f2HintFa: 'یامادا می‌خواهد بداند آیا کیم هم مثل سورا چینی است یا نه.',
      f3ExplainFa: 'در «キムさんも ちゅうごくじんですか»، واژهٔ «も» معنی «هم» می‌دهد.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-fm01-gate-m1-2',
    type: 'dialogue-order',
    targetSkill: 'listening',
    targetConcept: 'greet-first-meeting',
    assessesConcepts: ['chrk-hajimemashite', 'gr-desu-identity'],
    lineRef: L(3),
    difficulty: 2,
    promptFa: 'اتفاق‌های مکالمه را به ترتیب درست بچین.',
    chunks: [
      { id: 'e1', ja: 'سلام و شروع گفتگو' },
      { id: 'e2', ja: 'معرفی نام و ملیت' },
      { id: 'e3', ja: 'پرسیدن دربارهٔ یک نفر دیگر' },
      { id: 'e4', ja: 'اصلاح یک حدس نادرست دربارهٔ کیم' },
      { id: 'e5', ja: 'معرفیِ خودِ کیم' },
    ],
    correctOrder: ['e1', 'e2', 'e3', 'e4', 'e5'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'داستان از سلام شروع می‌شود و با معرفی کیم تمام می‌شود.',
      f2HintFa: 'اول سلام می‌شنویم، وسط مکالمه دربارهٔ یک نفر دیگر پرسش می‌شود و در پایان کیم خودش معرفی می‌کند.',
      f3ExplainFa:
        'ترتیب درست این است: سلام و شروع گفتگو → معرفی نام و ملیت → پرسیدن دربارهٔ یک نفر دیگر → اصلاح حدس نادرست دربارهٔ کیم → معرفی خودِ کیم.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-fm01-gate-m1-3',
    type: 'meaning-select',
    targetSkill: 'grammar',
    targetConcept: 'gr-kara-kimashita',
    lineRef: L(12),
    difficulty: 2,
    promptFa: 'در خط ۱۲، عبارت «かんこくから きました» چه معنایی دارد؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'از کرهٔ جنوبی آمده‌ام.',
        'اهل کرهٔ جنوبی هستم.',
        'به کرهٔ جنوبی می‌روم.',
        1,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'این عبارت به‌تنهایی از خاستگاه و آمدن می‌گوید، نه صرفاً ملیت.',
      c: 'در جملهٔ ژاپنی から مبدأ را نشان می‌دهد؛ معنی «به» نمی‌دهد.',
    },
    feedback: {
      f1Fa: 'به から دقت کن؛ این ذره مبدأ حرکت را نشان می‌دهد.',
      f2HintFa: 'معنی جمله با «از ... آمدن» ارتباط دارد.',
      f3ExplainFa: '«かんこくから きました» یعنی «از کرهٔ جنوبی آمده‌ام».',
    },
    assessmentRole: 'mastery_M1',
    promptJa: 'かんこくから きました。',
  },
  // M2 — واژگان کلیدی در جملهٔ نو (20%)
  {
    id: 'ex-fm01-gate-m2-1',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'voc-daigaku',
    lineRef: L(8),
    difficulty: 2,
    promptFa: 'واژهٔ «だいがく» چه معنایی دارد؟',
    promptJa: 'だいがく',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'دانشگاه', 'کلاس', 'کتاب', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«کلاس» در این فصل آموزش داده نشده و در این جمله هم به کار نرفته است.',
      b: '«کتاب» معنای «だいがく» نیست.',
    },
    feedback: {
      f1Fa: 'این واژه نام یک نوع مکان آموزشی است.',
      f2HintFa: 'جایی است برای آموزش در سطح عالی.',
      f3ExplainFa: '«だいがく» یعنی «دانشگاه».',
    },
    assessmentRole: 'mastery_M2',
  },
  {
    id: 'ex-fm01-gate-m2-2',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-kankokujin',
    /* AUDIO-UNIT: word-level mastery item → the word's standalone asset
     * (the old binding played Sora's whole two-sentence correction line). */
    audio: { unit: 'word', wordId: 'voc-kankokujin' },
    lineRef: L(10),
    difficulty: 2,
    promptFa: 'این واژه را بشنو. معنی درست کدام است؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'اهل کرهٔ جنوبی', 'اهل چین', 'اهل ژاپن', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«اهل چین» می‌شود ちゅうごくじん.',
      c: '«اهل ژاپن» می‌شود にほんじん.',
    },
    feedback: {
      f1Fa: 'به بخش آغازین واژه گوش بده.',
      f2HintFa: 'واژه با «かんこく» آغاز می‌شود.',
      f3ExplainFa: '«かんこくじん» یعنی «اهل کرهٔ جنوبی».',
    },
    assessmentRole: 'mastery_M2',
  },
  // M3 — ساختارها (20%)
  {
    id: 'ex-fm01-gate-m3-1',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-desu-qa',
    lineRef: L(5),
    difficulty: 2,
    promptFa: 'در خط ۵، جای خالی را کدام پایان‌بندی پر می‌کند؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'ね', 'か', 'も', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'با «か» جمله سؤال مستقیم می‌شود؛ این‌جا یامادا در حال تأیید است، نه پرسیدن.',
      c: '«も» معنی «هم» می‌دهد و جای موضوع جمله را می‌گیرد؛ این‌جا دنبال تأیید هستیم.',
    },
    feedback: {
      f1Fa: '«ですね» برداشت گوینده را مودبانه تأیید می‌کند.',
      f2HintFa: 'یامادا نام سورا را شنیده و آن را به شکل مودبانه تأیید می‌کند.',
      f3ExplainFa:
        'جملهٔ تأیید «ソラさんですね» یعنی «پس شما سورا-سان هستید» — «ね» تأیید مودبانه است؛ سؤال مستقیم با «ですか» ساخته می‌شود.',
    },
    assessmentRole: 'mastery_M3',
    clozeTokens: ['ソラさん', 'です', null, '。'],
    promptJa: 'ソラさんです___。',
  },
  {
    id: 'ex-fm01-gate-m3-2',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-dewa-arimasen',
    lineRef: L(10),
    difficulty: 2,
    promptFa: 'در خط ۱۰، کدام عبارت می‌گوید کیم چینی نیست؟',
    promptJa: 'キムさんは ちゅうごくじん___。',
    clozeTokens: ['キムさんは', 'ちゅうごくじん', null, '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'では ありません', 'です', 'ですか', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«です» جمله را مثبت می‌کند («کیم چینی است»)، اما جملهٔ موردنظر منفی است.',
      c: '«ですか» جمله را به سؤال تبدیل می‌کند، اما اینجا به یک جملهٔ خبریِ منفی نیاز داریم.',
    },
    feedback: {
      f1Fa: 'در این جمله، سورا حدس یامادا را به شکل مودبانه رد می‌کند.',
      f2HintFa: 'به دنبال شکل منفیِ مودبانه‌ای بگرد که بعد از نام ملیت می‌آید.',
      f3ExplainFa: '«キムさんは ちゅうごくじんでは ありません» یعنی «کیم چینی نیست».',
    },
    assessmentRole: 'mastery_M3',
  },
  {
    id: 'ex-fm01-gate-m3-3',
    type: 'word-order',
    targetSkill: 'structure',
    targetConcept: 'sov-bridge-persian',
    lineRef: L(12),
    difficulty: 2,
    promptFa: 'جملهٔ «از کرهٔ جنوبی آمده‌ام» را بساز.',
    chunks: [
      { id: 'go1', ja: 'かんこくから' },
      { id: 'go2', ja: 'きました' },
    ],
    correctOrder: ['go1', 'go2'],
    distractorRationaleFa: {},
    feedback: {
      f1Fa: 'اول مبدأ را با から مشخص کن و سپس فعل را بیاور.',
      f2HintFa: 'ذرهٔ «از» بعد از نام مکان می‌آید و فعلِ آمدن در پایان قرار می‌گیرد.',
      f3ExplainFa: 'ترتیب درست: «かんこくから きました»؛ یعنی «از کرهٔ جنوبی آمده‌ام».',
    },
    assessmentRole: 'mastery_M3',
  },
  // M4 — شنیداری (20%)
  {
    id: 'ex-fm01-gate-m4-1',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'identity-vocab-core',
    assessesConcepts: ['gr-desu-qa', 'voc-anokata'],
    audioLineRef: L(7),
    lineRef: L(7),
    difficulty: 2,
    promptFa: 'اگر خط ۷ را گوش بدهی (یا در مکالمه مرور کنی)، این پرسش دربارهٔ چه کسی است؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'دربارهٔ یک نفر دیگر که آنجا حضور دارد',
        'دربارهٔ خودِ گوینده',
        'دربارهٔ صاحب کافه',
        1,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«あのかた» برای اشاره به خودِ گوینده استفاده نمی‌شود.',
      c: 'صاحب کافه همان یامادا است؛ این پرسش دربارهٔ یک نفر دیگر مطرح می‌شود.',
    },
    feedback: {
      f1Fa: 'واژهٔ «あのかた» برای اشارهٔ محترمانه به یک نفر دیگر استفاده می‌شود.',
      f2HintFa: 'میکی می‌خواهد بداند آن شخص سوم کیست.',
      f3ExplainFa: 'میکی دربارهٔ یک نفر دیگر (علی) می‌پرسد: «あのかたは どなたですか».',
    },
    assessmentRole: 'mastery_M4',
  },
  {
    id: 'ex-fm01-gate-m4-2',
    type: 'listen-who-asked',
    targetSkill: 'listening',
    targetConcept: 'identity-question',
    assessesConcepts: ['gr-mo', 'voc-chuugokujin'],
    audioLineRef: L(9),
    lineRef: L(9),
    difficulty: 3,
    /* AUDIO-UNIT: line-level «what was asked» — correct unit; label
     * renumbered to the REAL line (L9 — the も question; «خط ۱۰» was wrong). */
    promptFa: 'اگر خط ۹ را گوش بدهی (یا در مکالمه مرور کنی)، یامادا چه چیزی می‌پرسد؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'آیا کیم هم چینی است؟',
        'آیا کیم استاد است؟',
        'کیم از کجا آمده است؟',
        2,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'در این خط دربارهٔ شغل کیم پرسیده نمی‌شود.',
      b: 'خاستگاه کیم را خودش در معرفی‌اش می‌گوید؛ این پرسش دربارهٔ ملیت کیم بود.',
    },
    feedback: {
      f1Fa: 'در این خط، یامادا یک حدس می‌زند و دربارهٔ ملیت کیم سؤال می‌پرسد.',
      f2HintFa: 'به ساخت «キムさんも ...ですか» توجه کن.',
      f3ExplainFa: 'شنیده‌شده این پرسش است: «キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟».',
    },
    assessmentRole: 'mastery_M4',
  },
  // M5 — گوینده و نیت (10%)
  {
    id: 'ex-fm01-gate-m5-1',
    type: 'speaker-identify',
    targetSkill: 'listening',
    targetConcept: 'identity-vocab-core',
    assessesConcepts: ['chrk-iie', 'gr-dewa-arimasen'],
    audioLineRef: L(10),
    lineRef: L(10),
    difficulty: 2,
    promptFa: 'در خط ۱۰، چه کسی جمله را با «いいえ» شروع می‌کند و چرا؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'سورا — چون می‌خواهد حدس نادرست دربارهٔ کیم را مودبانه اصلاح کند',
        'یامادا — چون از جواب ناراحت شده است',
        'کیم — چون می‌خواهد خودش را معرفی کند',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'در این جمله نشانه‌ای از ناراحتی یا دعوا نیست؛ فقط یک اصلاح مودبانه است.',
      c: 'موضوع جمله کیم است، اما گویندهٔ این جمله سوراست.',
    },
    feedback: {
      f1Fa: '«いいえ» اینجا برای ردّ مودبانهٔ یک حدس نادرست آمده است.',
      f2HintFa: 'بعد از «いいえ»، گوینده توضیح می‌دهد که کیم چینی نیست و اهل کرهٔ جنوبی است.',
      f3ExplainFa:
        'گوینده سوراست. او می‌گوید: «いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです» یعنی حدس را رد می‌کند و اطلاعات درست را می‌گوید.',
    },
    assessmentRole: 'mastery_M5',
  },
  {
    id: 'ex-fm01-gate-m5-2',
    type: 'response-select',
    targetSkill: 'expression',
    targetConcept: 'chrk-wakarimashita',
    lineRef: L(11),
    difficulty: 2,
    promptFa: 'در خط ۱۱، یامادا بعد از شنیدن اطلاعات درست دربارهٔ کیم چه واکنشی نشان می‌دهد؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'そうですか。わかりました。',
        'はじめまして。キムです。',
        'わたしは にほんじんです。',
        1,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: 'این جمله معرفی خودِ کیم است، نه واکنش یامادا.',
      c: 'این جمله معرفی یامادا در آغاز مکالمه است و به خبر تازه مربوط نیست.',
    },
    feedback: {
      f1Fa: 'وقتی خبر تازه‌ای می‌شنوی، می‌توانی اول واکنش نشان بدهی و بعد بگویی فهمیده‌ای.',
      f2HintFa: 'واکنش یامادا دو جملهٔ کوتاه پشت سر هم است.',
      f3ExplainFa: 'پاسخ درست «そうですか。わかりました» است؛ یعنی «آه، این‌طور است. فهمیدم.»',
    },
    assessmentRole: 'mastery_M5',
  },
  /* ════════════════════════ OPT-REVIEW-2 «دریل تمایزی» (2nd item) ════════════════════════ */
  {
    id: 'ex-fm01-or2-cloze-2',
    type: 'cloze',
    targetSkill: 'grammar',
    targetConcept: 'gr-mo',
    assessesConcepts: ['gr-mo', 'gr-desu-identity'],
    lineRef: L(9),
    difficulty: 2,
    promptFa: 'جای خالی را کامل کن: «کیم هم چینی است؟»',
    promptJa: 'キムさん___ ちゅうごくじんですか。',
    clozeTokens: ['キムさん', null, 'ちゅうごくじんですか', '。'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'も', 'は', 'ね', 1);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      c: '«ね» نشانهٔ تأیید/هم‌دلی است و بعد از «です» می‌آید، نه به‌جای «は/も» در جایگاه موضوع جمله.',
      a: 'با «は» فقط دربارهٔ کیم به‌تنهایی پرسیده می‌شد؛ معنی «هم» را «も» می‌رساند.',
    },
    feedback: {
      f1Fa: 'این سؤال معنی «هم» دارد.',
      f2HintFa: 'یامادا دارد ملیت کیم را با ملیت سورا مقایسه می‌کند.',
      f3ExplainFa: 'پاسخ درست «も» است.',
    },
    assessmentRole: 'practice',
  },
  /* ════════════════════════ TASK-HANASO-21 (OBS-001) — anchor comprehension checks ════════════════════════
     No CORE station completes by viewing alone (audit P1-5, owner-decided).
     Each anchor closes with a 3-question SCENE-comprehension check — the
     questions are answerable from the viewing itself (the Persian glosses +
     the prediction reveals the learner just saw), never from language items
     that the chapter has not taught yet (EQA-1 S-1: no assessment before
     teaching — the gate stays intact, no line-level linguistic checks). */
  {
    id: 'ex-fm01-a1-gist-1',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'greet-first-meeting',
    assessesConcepts: ['greet-first-meeting'],
    difficulty: 1,
    promptFa: 'این گفتگو در مجموع دربارهٔ چیست؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'آشنایی و معرفی چند نفر به یکدیگر',
        'سفارش غذا در کافه',
        'پرسیدن مسیر رفت‌وآمد',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'با اینکه صحنه در کافه می‌گذرد، موضوع گفتگو سفارش غذا نیست.',
      c: 'در گفتگو کسی دربارهٔ مسیر یا آدرس سؤال نمی‌کند.',
    },
    feedback: {
      f1Fa: 'به گفت‌وگوی آغازین و معرفی افراد توجه کن.',
      f2HintFa: 'چند نفر به هم سلام می‌کنند و خودشان را معرفی می‌کنند.',
      f3ExplainFa: 'محور این مکالمه آشنایی و معرفی افراد است. لازم نیست در این مرحله همهٔ واژه‌ها را بفهمی.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-a1-gist-2',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'greet-first-meeting',
    assessesConcepts: ['greet-first-meeting'],
    difficulty: 1,
    promptFa: 'در بخش نخست مکالمه، شخصیت‌ها بیشتر چه کاری انجام می‌دهند؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'به هم سلام می‌کنند و خودشان را معرفی می‌کنند',
        'برای سفر برنامه‌ریزی می‌کنند',
        'دربارهٔ تکلیف کلاس صحبت می‌کنند',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'در این بخش صحبتی از برنامه‌ریزی سفر نیست.',
      c: 'موضوع گفتگو تکلیف یا درس نیست؛ افراد در حال آشنایی‌اند.',
    },
    feedback: {
      f1Fa: 'به عبارت‌های آغازین گفتگو و معرفی‌های کوتاه توجه کن.',
      f2HintFa: 'در این بخش چند نفر نام یا اطلاعاتی دربارهٔ خودشان می‌گویند.',
      f3ExplainFa: 'بخش نخست مکالمه دربارهٔ سلام و احوال‌پرسی و معرفی اولیهٔ افراد است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-a1-gist-3',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'greet-first-meeting',
    assessesConcepts: ['greet-first-meeting'],
    difficulty: 1,
    promptFa: 'نزدیک پایان مکالمه چه اتفاقی می‌افتد؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'یک نفر تازه وارد می‌شود و خودش را معرفی می‌کند',
        'همه خداحافظی می‌کنند و کافه تعطیل می‌شود',
        'یامادا از میکی عذرخواهی می‌کند',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'در پایان مکالمه نشانه‌ای از تعطیل شدن کافه یا خداحافظی همه نیست.',
      c: 'در مکالمه عذرخواهی نمی‌شنویم.',
    },
    feedback: {
      f1Fa: 'به بخش پایانی مکالمه گوش بده؛ یک نفر تازه وارد گفتگو می‌شود.',
      f2HintFa: 'بعد از صحبت‌های سورا و یامادا، صدای معرفی تازه‌ای را می‌شنوی.',
      f3ExplainFa: 'نزدیک پایان، کیم به گفتگو می‌پیوندد و خودش را معرفی می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-a2-gist-1',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'greet-first-meeting',
    assessesConcepts: ['greet-first-meeting'],
    difficulty: 1,
    promptFa: 'در نیمهٔ دوم مکالمه، چه کسی به جمع اضافه می‌شود؟',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'کیم', 'علی', 'یامادا', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'علی از قبل در کافه حضور دارد؛ در این بخش شخص تازه‌ای وارد می‌شود.',
      c: 'یامادا صاحب کافه است و از آغاز مکالمه حضور دارد.',
    },
    feedback: {
      f1Fa: 'به آغاز نیمهٔ دوم مکالمه توجه کن.',
      f2HintFa: 'شخص تازه‌ای می‌آید و بعد خودش را معرفی می‌کند.',
      f3ExplainFa: 'کیم به جمع اضافه می‌شود و در ادامه خودش را معرفی می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-a2-gist-2',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'greet-first-meeting',
    assessesConcepts: ['greet-first-meeting'],
    difficulty: 1,
    promptFa: 'یامادا اول دربارهٔ کیم چه حدسی می‌زند؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'فکر می‌کند کیم هم چینی است',
        'فکر می‌کند کیم اهل کرهٔ جنوبی است',
        'فکر می‌کند کیم ژاپنی است',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'کیم واقعاً اهل کرهٔ جنوبی است، اما حدسِ اولِ یامادا این نبود.',
      c: 'یامادا دربارهٔ ژاپنی‌بودن کیم حدسی نمی‌زند؛ پرسشِ او دربارهٔ چینی‌بودن بود.',
    },
    feedback: {
      f1Fa: 'یامادا ملیت کیم را با ملیت سورا مقایسه می‌کند و یک حدس می‌زند.',
      f2HintFa: 'بعداً می‌فهمیم این حدس درست نبوده است.',
      f3ExplainFa: 'یامادا اول فکر می‌کند کیم هم چینی است، اما سورا این حدس را اصلاح می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-fm01-a2-gist-3',
    type: 'gist-select',
    targetSkill: 'listening',
    targetConcept: 'greet-first-meeting',
    assessesConcepts: ['greet-first-meeting'],
    difficulty: 1,
    promptFa: 'وقتی حدس یامادا اشتباه است، سورا چه می‌کند؟',
    ...(() => {
      const { options, correctOptionId } = o3(
        'x',
        'مودبانه می‌گوید «نه» و جواب درست را می‌گوید',
        'چیزی نمی‌گوید و موضوع را عوض می‌کند',
        'تأیید می‌کند که حدس درست بوده است',
        0,
      );
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'سورا سکوت نمی‌کند و جواب را روشن می‌کند.',
      c: 'او حدس یامادا را تأیید نمی‌کند.',
    },
    feedback: {
      f1Fa: 'در جواب سورا، هم «نه» هست و هم اطلاعات درست.',
      f2HintFa: 'این یک اصلاح مودبانه است: ردِ حدس + گفتن جواب درست.',
      f3ExplainFa: 'سورا مودبانه می‌گوید «نه» و توضیح می‌دهد که کیم اهل کرهٔ جنوبی است.',
    },
    assessmentRole: 'practice',
  },

  /* ════════════════════════ KANJI STATION (stn-fm01-23-kanji) — AUDIO-UNIT/KANJI + SMART-RUBY §۳ ════════════════════════
   * The DEDICATED kanji station of chapter 02 (the kanji-pilot plan's station —
   * P1-green: 人 ۴ anchor / 国 ۲ anchor, readings ride inside the anchor words
   * D-0006). Every kanji-target item sits AFTER its kanji-card in the same
   * station deck (EQA-1/EQA-8 R5 — teach before assess); the audio-meaning
   * items play the ANCHOR WORD's standalone asset (EQA-13 word-anchor binding).
   *
   * KANJI-SCOPE (mission §۳, EQA-12 K6 — 2026-11-23): every question of this
   * station teaches/assesses ONLY the station's own target kanji (人, 国). No
   * other kanji — taught or not — appears in any prompt, option, distractor,
   * cloze context, hint, feedback or rationale: answering never presupposes
   * knowledge of another kanji (the previous 入/八/大/中/日/學 distractor set
   * is retired). The full written nationality forms (韓国人…) stay on the
   * TEACHING card (kanji-card anchors — carriers taught before, K3) and in
   * the smart-ruby rendering; the QUESTIONS work with the target kanji, kana
   * and Persian only. Deck: shape→meaning / reading-in-anchor (audio) /
   * kanji-tail cloze / 国 reading (audio) / sound→ending-kanji exit. */
  {
    id: 'ex-fm01-kj-jin-shape',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kj-4eba',
    assessesConcepts: ['kj-4eba'],
    lineRef: L(3),
    difficulty: 1,
    promptFa: 'معنی این کانجی چیست؟',
    /* The glyph is the question vessel (meaning→recognition direction): the
     * learner RETRIEVES the meaning 人's kanji-card taught. Options are
     * PERSIAN meanings — no other kanji shape is on screen (K6). */
    promptJa: '人',
    ...(() => {
      const { options, correctOptionId } = o3('x', 'انسان / شخص', 'کشور', 'درس', 2);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      a: '«کشور» معنی کانجی 国 است.',
      b: 'این معنی به این کانجی مربوط نیست.',
    },
    feedback: {
      f1Fa: 'این کانجی در آخر واژه‌های ملیت می‌آید.',
      f2HintFa: 'به شکلش نگاه کن؛ شبیه یک آدم ساده است.',
      f3ExplainFa: '«人» یعنی «انسان/شخص».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'kcard-jin',
  },
  {
    id: 'ex-fm01-kj-jin-reading',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'kj-4eba',
    assessesConcepts: ['kj-4eba', 'voc-nihonjin'],
    lineRef: L(3),
    difficulty: 2,
    promptFa: 'این واژه را بشنو. کانجی «人» در این واژه چه خوانده می‌شود؟',
    /* AUDIO-UNIT (word-anchor): the sound is the anchor word's standalone
     * asset (にほんじん) — the learner maps the kanji's reading INSIDE the
     * heard word (D-0006 — readings ride inside anchor words). Options are
     * KANA readings (K6: no other kanji shape on screen). */
    audio: { unit: 'word', wordId: 'voc-nihonjin' },
    ...(() => {
      const { options, correctOptionId } = o3('x', 'じん', 'にん', 'ひと', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '«にん» خوانش دیگری از همین کانجی است، اما در واژه‌های ملیت این فصل این‌طور خوانده نمی‌شود.',
      c: '«ひと» خوانش دیگری است که اینجا استفاده نشده.',
    },
    feedback: {
      f1Fa: 'آخر واژهٔ شنیده‌شده را دقت کن.',
      f2HintFa: 'پایان واژه «...جین» است.',
      f3ExplainFa: 'در «にほんじん»، کانجی 人 به صورت «じん» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'kcard-jin',
  },
  {
    id: 'ex-fm01-kj-kuni-cloze',
    type: 'cloze',
    targetSkill: 'vocab',
    targetConcept: 'voc-kankokujin',
    assessesConcepts: ['kj-4eba', 'kj-56fd', 'voc-kankokujin'],
    lineRef: L(12),
    difficulty: 1,
    promptFa: 'عبارت کیم را با کانجی درست کامل کن (خط ۱۲): «از کره آمدم»',
    promptJa: 'かんこく___ きました。',
    clozeTokens: ['かんこく', null, ' きました。'],
    /* AUDIO-UNIT/KANJI + K6: the blank is a SINGLE KANJI shape — the tail of
     * the taught word かんこくじん; the distractors are the station's own
     * OTHER target kanji (国) and the kana standalone reading (ひと) —
     * no untaught kanji anywhere. */
    ...(() => {
      const { options, correctOptionId } = o3('x', '人', '国', 'ひと', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '国 سرِ واژه‌های سرزمین می‌نشیند (かんこく، ちゅうごく) — دنبالهٔ واژه «اهلِ آن سرزمین» یعنی 人 است؛ 国 دوباره آخرِ واژه نمی‌نشیند.',
      c: 'ひと خوانشِ تنها-خواندنِ این کانجی است — در واژه‌های ملیت، دنباله با じん خوانده می‌شود و شکل نوشتاری‌اش 人 است.',
    },
    feedback: {
      f1Fa: 'かんこく = کره؛ آخرش «انسانِ آن سرزمین» می‌نشیند — 人.',
      f2HintFa: 'واژهٔ شنیده‌شدهٔ مکالمه: かんこくじん.',
      f3ExplainFa: 'かんこくじん (کره‌ای) = かんこく + 人 — دنبالهٔ هر ملیت همین کانجی است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'kcard-kuni',
  },
  {
    id: 'ex-fm01-kj-kuni-reading',
    type: 'cloze',
    targetSkill: 'vocab',
    targetConcept: 'kj-56fd',
    assessesConcepts: ['kj-56fd', 'voc-kankokujin'],
    lineRef: L(10),
    difficulty: 2,
    promptFa: 'خوانش کانجی 国 را در این واژه کامل کن (خط ۱۰): «کره‌ای»',
    /* The learner RECONSTRUCTS the taught word's reading structure:
     * かんこくじん = かん + [こく = 国] + じん — producing 国's reading
     * inside its anchor word (D-0006). KANA-only stem and options (K6: no
     * kanji but the station's own target on screen). */
    promptJa: 'かん___じん',
    clozeTokens: ['かん', null, 'じん'],
    ...(() => {
      const { options, correctOptionId } = o3('x', 'こく', 'くに', 'ごく', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: 'くに خوانشِ تنها-خواندنِ 国 است — وقتی کانجی بی‌هیچ واژه‌ای تنها می‌آید؛ داخل واژه‌های سرزمین با «کُوک» می‌آید.',
      c: 'ごく همان خوانشِ وسطِ ちゅうごくじん (چینی) است — در かんこくじん سرِ واژه بدون تغییر می‌آید: かん-こく-じん.',
    },
    feedback: {
      f1Fa: 'واژهٔ شنیده‌شده سه بخش دارد: かん + خوانشِ درون‌واژه‌ایِ 国 + じん.',
      f2HintFa: 'وسط واژه را بشنو: …کُوک…',
      f3ExplainFa:
        'かんこくじん = かん + こく + じん — 国 در سرِ واژه‌های سرزمین با こく می‌آید؛ در ちゅうごく خوانش به ごく تغییر می‌کند.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'kcard-kuni',
  },
  {
    id: 'ex-fm01-kj-exit',
    type: 'audio-meaning',
    targetSkill: 'vocab',
    targetConcept: 'voc-chuugokujin',
    assessesConcepts: ['kj-4eba', 'voc-chuugokujin'],
    lineRef: L(6),
    difficulty: 2,
    promptFa: 'گوش بده — این واژه با کدام کانجی تمام می‌شود؟',
    /* AUDIO-UNIT: sound→ending-kanji exit — the WORD's standalone asset (the
     * learner maps the heard word's TAIL to its kanji shape; options are the
     * station's own targets + the kana standalone reading — K6 clean). */
    audio: { unit: 'word', wordId: 'voc-chuugokujin' },
    ...(() => {
      const { options, correctOptionId } = o3('x', '人', '国', 'ひと', 0);
      return { options, correctOptionId };
    })(),
    distractorRationaleFa: {
      b: '国 سرِ واژه‌های سرزمین می‌نشیند (かんこく، ちゅうごく) — دنبالهٔ واژه‌های ملیت نیست.',
      c: 'ひと خوانشِ تنها-خواندن است، نه شکلِ نوشتاری — دنبالهٔ ملیت‌ها کانجی 人 است.',
    },
    feedback: {
      f1Fa: 'شنیده‌شده ちゅうごくじん (چینی) بود — همهٔ ملیت‌ها با 人 تمام می‌شوند.',
      f2HintFa: 'آخرِ واژه را بشنو: …جین.',
      f3ExplainFa:
        'ちゅうごくじん = سرزمینِ چین + 人 (انسانِ آن سرزمین) — دنبالهٔ همهٔ ملیت‌های این فصل همین کانجی است.',
    },
    assessmentRole: 'practice',
  },
];
