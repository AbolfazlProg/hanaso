/**
 * HANASO — Chapter 01+ (kana expansion) exercise bank — THE 2026-12 REBUILD.
 *
 * Generated from the final authoring pack via scripts/generate_chapters.py.
 * Contains the expansion packets (hd/hp/hy/kd/kp/ky/kx) + the 71 rehomed
 * future-form questions from chapter 01 (per the routing map) + the new
 * readiness/voiced-review/yōon-review/reading/final-task station items.
 */
import type { Exercise } from '../types';

export const KXP_EXERCISES: Exercise[] = [
  {
    id: 'ex-kxp-01-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-a',
    assessesConcepts: ['hira-a'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'あ',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«اُ»',
      },
      {
        id: 'c',
        label: '«ای»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«اُ» صدای کانای دیگری است.',
      c: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «あ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «あ» با خوانش «آ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'き',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«کی»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«سا» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «き» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «き» با خوانش «کی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'つ',
    options: [
      {
        id: 'a',
        label: '«شی»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«تسو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«شی» صدای کانای دیگری است.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «つ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «つ» با خوانش «تسو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ん',
    options: [
      {
        id: 'a',
        label: '«ن»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«ای»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«آ» صدای کانای دیگری است.',
      c: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ん» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ん» با خوانش «ن» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-fu',
    assessesConcepts: ['hira-fu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ふ',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«فو»',
      },
      {
        id: 'c',
        label: '«ای»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      c: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ふ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ふ» با خوانش «فو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-6',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ら',
    options: [
      {
        id: 'a',
        label: '«او»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«را»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«او» صدای کانای دیگری است.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ら» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ら» با خوانش «را» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-7',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-u',
    assessesConcepts: ['kata-u'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ウ',
    options: [
      {
        id: 'a',
        label: '«او»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«ای»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«آ» صدای کانای دیگری است.',
      c: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ウ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ウ» با خوانش «او» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-8',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-shi',
    assessesConcepts: ['kata-shi'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'シ',
    options: [
      {
        id: 'a',
        label: '«تسو»',
      },
      {
        id: 'b',
        label: '«شی»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«تسو» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «シ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «シ» با خوانش «شی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-9',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-n',
    assessesConcepts: ['kata-n'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ン',
    options: [
      {
        id: 'a',
        label: '«سُ»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«ن»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«سُ» صدای کانای دیگری است.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ン» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ン» با خوانش «ن» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rec-10',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ma',
    assessesConcepts: ['kata-ma'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'マ',
    options: [
      {
        id: 'a',
        label: '«ما»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«ای»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«آ» صدای کانای دیگری است.',
      c: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «マ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «マ» با خوانش «ما» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 2,
    promptFa: 'کدام کانا صدای «کا» را نشان می‌دهد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «کا» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «کا» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «کا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «کا» در نوشتار شبیه «か» است.',
      f3ExplainFa: 'کانای «か» با خوانش «کا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-me',
    assessesConcepts: ['hira-me'],
    difficulty: 2,
    promptFa: 'کدام کانا صدای «مه» را نشان می‌دهد؟',
    options: [
      {
        id: 'a',
        label: 'ぬ',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'め',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «نو» است — «مه» را جست‌وجو کن.',
      b: 'این شکل «آ» است — «مه» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «مه» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «مه» در نوشتار شبیه «め» است.',
      f3ExplainFa: 'کانای «め» با خوانش «مه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rcl-3',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 2,
    promptFa: 'کدام کانا صدای «وا» را نشان می‌دهد؟',
    options: [
      {
        id: 'a',
        label: 'わ',
      },
      {
        id: 'b',
        label: 'ね',
      },
      {
        id: 'c',
        label: 'れ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این شکل «نه» است — «وا» را جست‌وجو کن.',
      c: 'این شکل «ره» است — «وا» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «وا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «وا» در نوشتار شبیه «わ» است.',
      f3ExplainFa: 'کانای «わ» با خوانش «وا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rcl-4',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ki',
    assessesConcepts: ['kata-ki'],
    difficulty: 2,
    promptFa: 'کدام کانا صدای «کی» را نشان می‌دهد؟',
    options: [
      {
        id: 'a',
        label: 'ア',
      },
      {
        id: 'b',
        label: 'キ',
      },
      {
        id: 'c',
        label: 'イ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «کی» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «کی» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «کی» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «کی» در نوشتار شبیه «キ» است.',
      f3ExplainFa: 'کانای «キ» با خوانش «کی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-rcl-5',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ru',
    assessesConcepts: ['kata-ru'],
    difficulty: 2,
    promptFa: 'کدام کانا صدای «رو» را نشان می‌دهد؟',
    options: [
      {
        id: 'a',
        label: 'ア',
      },
      {
        id: 'b',
        label: 'イ',
      },
      {
        id: 'c',
        label: 'ル',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «رو» را جست‌وجو کن.',
      b: 'این شکل «ای» است — «رو» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «رو» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «رو» در نوشتار شبیه «ル» است.',
      f3ExplainFa: 'کانای «ル» با خوانش «رو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-lis-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-so',
    assessesConcepts: ['hira-so'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-a',
      },
      {
        id: 'b',
        label: 'hira-i',
      },
      {
        id: 'c',
        label: 'そ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«hira-a» صدای کانای دیگری است — شنیده‌شده «سُ» بود.',
      b: '«hira-i» صدای کانای دیگری است — شنیده‌شده «سُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سُ» را جست‌وجو کن.',
      f3ExplainFa: '«そ» با خوانش «سُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-lis-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-no',
    assessesConcepts: ['hira-no'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'の',
      },
      {
        id: 'b',
        label: 'hira-a',
      },
      {
        id: 'c',
        label: 'hira-i',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«hira-a» صدای کانای دیگری است — شنیده‌شده «نُ» بود.',
      c: '«hira-i» صدای کانای دیگری است — شنیده‌شده «نُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نُ» را جست‌وجو کن.',
      f3ExplainFa: '«の» با خوانش «نُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-lis-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-se',
    assessesConcepts: ['kata-se'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'kata-a',
      },
      {
        id: 'b',
        label: 'セ',
      },
      {
        id: 'c',
        label: 'kata-i',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«kata-a» صدای کانای دیگری است — شنیده‌شده «سه» بود.',
      c: '«kata-i» صدای کانای دیگری است — شنیده‌شده «سه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سه» را جست‌وجو کن.',
      f3ExplainFa: '«セ» با خوانش «سه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-01-lis-4',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-o',
    assessesConcepts: ['kata-o'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'kata-a',
      },
      {
        id: 'b',
        label: 'kata-i',
      },
      {
        id: 'c',
        label: 'オ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«kata-a» صدای کانای دیگری است — شنیده‌شده «اُ» بود.',
      b: '«kata-i» صدای کانای دیگری است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.',
      f3ExplainFa: '«オ» با خوانش «اُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'す',
      },
      {
        id: 'b',
        label: 'き',
      },
      {
        id: 'c',
        label: 'さ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«す» صدای «سو» است — شنیده‌شده «سا» بود.',
      b: '«き» صدای «کی» است — شنیده‌شده «سا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.',
      f3ExplainFa: '«さ» با خوانش «سا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-shi',
    assessesConcepts: ['hira-shi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'せ',
      },
      {
        id: 'c',
        label: 'さ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«せ» صدای «سه» است — شنیده‌شده «شی» بود.',
      c: '«さ» صدای «سا» است — شنیده‌شده «شی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.',
      f3ExplainFa: '«し» با خوانش «شی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'す',
      },
      {
        id: 'c',
        label: 'し',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«さ» صدای «سا» است — شنیده‌شده «سو» بود.',
      c: '«し» صدای «شی» است — شنیده‌شده «سو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.',
      f3ExplainFa: '«す» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-02-disc-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kana-dakuten',
    assessesConcepts: ['kana-dakuten'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'が',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«گا»',
      },
      {
        id: 'c',
        label: '«نا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«کا» صدای کانای دیگری است.',
      c: '«نا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «が» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «が» با خوانش «گا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-02-disc-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kana-dakuten',
    assessesConcepts: ['kana-dakuten'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ざ',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«زا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«سا» صدای کانای دیگری است.',
      b: '«تا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ざ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ざ» با خوانش «زا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'ごご',
    promptJaReading: 'گوگو',
    options: [
      {
        id: 'a',
        label: 'ここ',
      },
      {
        id: 'b',
        label: 'ごご',
      },
      {
        id: 'c',
        label: 'こご',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این «کوکو» بود — بی‌واک. واژهٔ شنیده‌شده واک‌دار است.',
      c: 'فقط «گو» اول واک‌دار بود؛ واژهٔ شنیده‌شده هر دو واک‌دار است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hd1-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ga',
    assessesConcepts: ['hira-ga'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'が',
    options: [
      {
        id: 'a',
        label: '«گا»',
      },
      {
        id: 'b',
        label: '«کا»',
      },
      {
        id: 'c',
        label: '«گی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ か است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ぎ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این が است — か با دو خطِ راست‌بالا. خوانشش «گا» است.',
      f2HintFa: 'فقط ゛ فرق دارد: か «کا» (گلو بی‌لرزش) — が «گا» (گلو لرزان).',
      f3ExplainFa: 'が = «گا» — همان か با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-ga',
  },
  {
    id: 'ex-kxp-hd1-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-gi',
    assessesConcepts: ['hira-gi'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぎ',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«گی»',
      },
      {
        id: 'c',
        label: '«گو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این خوانشِ き است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ぐ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ぎ است — き با دو خطِ راست‌بالا. خوانشش «گی» است.',
      f2HintFa: 'فقط ゛ فرق دارد: き «کی» — ぎ «گی».',
      f3ExplainFa: 'ぎ = «گی» — همان き با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-gi',
  },
  {
    id: 'ex-kxp-hd1-rec-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-gu',
    assessesConcepts: ['hira-gu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぐ',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«گا»',
      },
      {
        id: 'c',
        label: '«گو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این خوانشِ く است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.',
      b: 'این خوانشِ が است — کانای دیگری از همین بسته (مورای آ).',
    },
    feedback: {
      f1Fa: 'این ぐ است — く با دو خطِ راست‌بالا. خوانشش «گو» است.',
      f2HintFa: 'فقط ゛ فرق دارد: く «کو» — ぐ «گو».',
      f3ExplainFa: 'ぐ = «گو» — همان く با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-gu',
  },
  {
    id: 'ex-kxp-hd1-rec-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ge',
    assessesConcepts: ['hira-ge'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'げ',
    options: [
      {
        id: 'a',
        label: '«گِ»',
      },
      {
        id: 'b',
        label: '«کِ»',
      },
      {
        id: 'c',
        label: '«گو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ け است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ぐ است — کانای دیگری از همین بسته (مورای او).',
    },
    feedback: {
      f1Fa: 'این げ است — け با دو خطِ راست‌بالا. خوانشش «گِ» است.',
      f2HintFa: 'فقط ゛ فرق دارد: け «کِ» — げ «گِ».',
      f3ExplainFa: 'げ = «گِ» — همان け با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-ge',
  },
  {
    id: 'ex-kxp-hd1-rec-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-go',
    assessesConcepts: ['hira-go'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ご',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«گو»',
      },
      {
        id: 'c',
        label: '«گا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این خوانشِ こ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ が است — کانای دیگری از همین بسته (مورای آ).',
    },
    feedback: {
      f1Fa: 'این ご است — こ با دو خطِ راست‌بالا. خوانشش «گو» است.',
      f2HintFa: 'فقط ゛ فرق دارد: こ «کو» — ご «گو».',
      f3ExplainFa: 'ご = «گو» — همان こ با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-go',
  },
  {
    id: 'ex-kxp-hd1-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-gi',
    assessesConcepts: ['hira-gi'],
    difficulty: 2,
    promptFa: 'کانای «گی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ぎ',
      },
      {
        id: 'b',
        label: 'き',
      },
      {
        id: 'c',
        label: 'が',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این き است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این が است — کانای دیگری از همین بسته با خوانشِ «گا».',
    },
    feedback: {
      f1Fa: 'کانای «گی» این نیست — き با دو خطِ راست‌بالا.',
      f2HintFa: 'き «کی» بدون علامت — ぎ «گی» با دو خطِ بالای راست.',
      f3ExplainFa: '«گی» = ぎ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-gi',
  },
  {
    id: 'ex-kxp-hd1-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-gu',
    assessesConcepts: ['hira-gu'],
    difficulty: 2,
    promptFa: 'کانای «گو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ぐ',
      },
      {
        id: 'b',
        label: 'く',
      },
      {
        id: 'c',
        label: 'が',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این く است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این が است — کانای دیگری از همین بسته با خوانشِ «گا».',
    },
    feedback: {
      f1Fa: 'کانای «گو» این نیست — く با دو خطِ راست‌بالا.',
      f2HintFa: 'く «کو» — ぐ «گو»؛ فقط دو خطِ کوچک بالای راست.',
      f3ExplainFa: '«گو» = ぐ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-gu',
  },
  {
    id: 'ex-kxp-hd1-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hd1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: جلسه',
    promptJa: 'かいぎ',
    promptJaReading: 'کایگی',
    options: [
      {
        id: 'a',
        label: '«کایگی»',
      },
      {
        id: 'b',
        label: '«کایکی»',
      },
      {
        id: 'c',
        label: '«کاایگی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぎ」 واک‌دار است («گی»)، نه «کی».',
      c: 'い دوم جدا نیست — ぎ فشردهٔ همان کانای پیشین است.',
    },
    feedback: {
      f1Fa: '«کایگی» — واژه‌ی جلسه — همان نمونهٔ بالای ایستگاه.',
      f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: か+い+ぎ — «کا・ای・گی» سه ضربه.',
      f3ExplainFa: 'かいぎ = «کایگی» (جلسه).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-apply',
  },
  {
    id: 'ex-kxp-hd1-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'hd1-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'がくせい',
    promptJaReading: 'گاکوسِی',
    options: [
      {
        id: 'a',
        label: 'がくせい',
      },
      {
        id: 'b',
        label: 'かかせい',
      },
      {
        id: 'c',
        label: 'がくせ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«かかせい» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده がくせい است.',
      c: '«がくせ» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده がくせい است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hd1-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hd1-row',
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: صبحانه',
    promptJa: 'あさごはん',
    promptJaReading: 'آساگوهان',
    options: [
      {
        id: 'a',
        label: '«آساکوهان»',
      },
      {
        id: 'b',
        label: '«آساگوهان»',
      },
      {
        id: 'c',
        label: '«آساگوهانا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「ご」 واک‌دار است («گو») — ゛ را ببین، نه «کو».',
      c: 'پایان واژه ん است — «ن» بسته، نه «نا».',
    },
    feedback: {
      f1Fa: '«آساگوهان» — واژه‌ی صبحانه.',
      f2HintFa: 'مورا به مورا: あ・さ・ご・は・ん — پنج ضربه؛ ゛ روی ご را ببین.',
      f3ExplainFa: 'あさごはん = «آساگوهان» (صبحانه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-asm-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کلید',
    promptJa: 'かぎ',
    promptJaReading: 'کاگی',
    options: [
      {
        id: 'a',
        label: '«کاکی»',
      },
      {
        id: 'b',
        label: '«کاگی»',
      },
      {
        id: 'c',
        label: '«گاکی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「ぎ» را جا انداخته‌ای — ゛ را ببین.',
      c: '「か» بی‌واک است؛ واک‌دار فقط آخری است.',
    },
    feedback: {
      f1Fa: 'فقط صامت آخر واک‌دار است.',
      f2HintFa: 'کا-گی.',
      f3ExplainFa: '「かぎ」 = «کاگی» (کلید) — ぎ = き+゛.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-asm-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: بعدازظهر',
    promptJa: 'ごご',
    promptJaReading: 'گوگو',
    options: [
      {
        id: 'a',
        label: '«کوکو»',
      },
      {
        id: 'b',
        label: '«گوگو»',
      },
      {
        id: 'c',
        label: '«گوکو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'دو ゛ روی واژه هست — دوباره نگاه کن.',
      c: 'فقط ゛ اول را دیدی؛ دومی هم هست.',
    },
    feedback: {
      f1Fa: 'چند ゛ روی این واژه است؟',
      f2HintFa: 'به راست‌بالای هر دو کانا نگاه کن.',
      f3ExplainFa: '「ごご」 = «گوگو» — هر دو か با ゛.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-asm-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'کدام واژه یعنی «کلید»؟',
    options: [
      {
        id: 'a',
        label: 'かき',
      },
      {
        id: 'b',
        label: 'かぎ',
      },
      {
        id: 'c',
        label: 'かく',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「かき» یعنی خرمالو — بدون ゛.',
      c: '「かく» یعنی نوشتن — بدون ゛.',
    },
    feedback: {
      f1Fa: 'تفاوت فقط دو خطِ راست‌بالاست.',
      f2HintFa: 'کدام ゛ دارد؟',
      f3ExplainFa: '「かぎ» = کلید؛ 「かき» = خرمالو؛ 「かく» = نوشتن.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دانشجو',
    promptJa: 'がくせい',
    promptJaReading: 'گاکوسِی',
    options: [
      {
        id: 'a',
        label: '«گاکوسِی»',
      },
      {
        id: 'b',
        label: '«گاکوسِیی»',
      },
      {
        id: 'c',
        label: '«کَکسِی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'い پایانی کشیده نمی‌شود — せ+い = «سِی»، نه «سِیی».',
      c: '「が» واک‌دار است («گ»)، نه بی‌واک («ک»).',
    },
    feedback: {
      f1Fa: '「が» را با ゛ ببین — «گا»، و «سِی» آخر کامل است.',
      f2HintFa: 'کانا به کانا بخوان: «گ»…',
      f3ExplainFa: '«がくせい» = «گاکوسِی» (دانشجو).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: جلسه',
    promptJa: 'かいぎ',
    promptJaReading: 'کایگی',
    options: [
      {
        id: 'a',
        label: '«کایگا»',
      },
      {
        id: 'b',
        label: '«کایگی»',
      },
      {
        id: 'c',
        label: '«گایگی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'پایان «گی» است، نه «گا».',
      c: '「か」 بی‌علامت است — «کا».',
    },
    feedback: {
      f1Fa: '「ぎ」 = «گی» — ゛ روی き.',
      f2HintFa: 'کانا به کانا بخوان: «ک»…',
      f3ExplainFa: '«かいぎ» = «کایگی» (جلسه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-dec-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: بعدازظهر',
    promptJa: 'ごご',
    promptJaReading: 'گوگو',
    options: [
      {
        id: 'a',
        label: '«گوگو»',
      },
      {
        id: 'b',
        label: '«گوگا»',
      },
      {
        id: 'c',
        label: '«کوگو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ご」 = «گُ»، نه «گا».',
      c: '「ご» واک‌دار است — «گ»، نه «ک».',
    },
    feedback: {
      f1Fa: 'هر دو کانا 「ご」 هستند — ゛ روی هر دو.',
      f2HintFa: 'کانا به کانا بخوان: «گ»…',
      f3ExplainFa: '«ごご» = «گوگو» (بعدازظهر).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-lis-2',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'ここ',
    promptJaReading: 'کوکو',
    options: [
      {
        id: 'a',
        label: 'ここ',
      },
      {
        id: 'b',
        label: 'ごご',
      },
      {
        id: 'c',
        label: 'ごこ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این واک‌دار بود؛ واژهٔ شنیده‌شده بی‌واک است.',
      c: '«گو-کو» بود — فقط اولش واک‌دار؛ واژهٔ شنیده‌شده هر دو بی‌واک است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p1-dec-koko',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ko'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: اینجا',
    promptJa: 'ここ',
    promptJaReading: 'کوکو',
    options: [
      {
        id: 'a',
        label: '«کوکو»',
      },
      {
        id: 'b',
        label: '«گوگو»',
      },
      {
        id: 'c',
        label: '«کاکا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ごご» داکوتن دارد — جفت کمینه‌ای همین واژه؛ اینجا هیچ ゛ نیست.',
      c: 'مصوت هر دو کانا «اُ» است، نه «آ».',
    },
    feedback: {
      f1Fa: 'به نشان ゛ نگاه کن — هست یا نیست؟',
      f2HintFa: 'هر دو کانا こ بی‌علامت‌اند — گزینهٔ «گوگو» را حذف کن.',
      f3ExplainFa: 'ここ = «کوکو» (اینجا) — با ゛ می‌شد 「ごご» یعنی بعدازظهر؛ اینجا بی‌علامت است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-02-dakuten-rule-contrast-koko',
  },
  {
    id: 'ex-kana-p1-msg-gogo',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ko'],
    difficulty: 2,
    promptFa: 'این واژه چه معنایی دارد؟',
    promptJa: 'ごご',
    promptJaReading: 'گوگو',
    options: [
      {
        id: 'a',
        label: 'بعدازظهر',
      },
      {
        id: 'b',
        label: 'اینجا',
      },
      {
        id: 'c',
        label: 'خانه',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'اینجا = ここ — بی‌علامت؛ こ با ゛ می‌شود ご.',
      c: 'خانه = いえ — با い شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'کانا به کانا بخوان: ご+ご — با ゛.',
      f2HintFa: 'این واژه با «گ» شروع می‌شود — گزینهٔ «اینجا» را حذف کن؛ آن «کوکو» است.',
      f3ExplainFa: 'ごご = «گوگو» (بعدازظهر) — همان جفت کمینه‌ایِ ここ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-02-dakuten-rule-contrast-koko',
  },
  {
    id: 'ex-kana-p1-rcl-ga',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 2,
    promptFa: 'کانای «گا» (か با ゛) کدام است؟',
    options: [
      {
        id: 'a',
        label: 'が',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'さ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「か» بی‌علامت است — «کا».',
      c: '「さ» از ردیف «س» است — با ゛ «زا» می‌شود.',
    },
    feedback: {
      f1Fa: 'دنبال دو چیز باش: شکل か و دو خطِ کوچک ゛.',
      f2HintFa: 'گزینهٔ بی‌علامت «か» را حذف کن — «گا» ゛ لازم دارد.',
      f3ExplainFa: 'این 「が» است — か + ゛؛ دو خطِ راست‌بالاش آن را واک‌دار می‌کند.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-02-dakuten-rule-step-gakusei',
  },
  {
    id: 'ex-kana-p4-rl-gogo',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-dakuten',
    assessesConcepts: ['hira-ko'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'ごご',
    promptJaReading: 'گوگو',
    options: [
      {
        id: 'a',
        label: 'ごご',
      },
      {
        id: 'b',
        label: 'ここ',
      },
      {
        id: 'c',
        label: 'ご',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'بی‌داکوتن «کوکو» است — شنیدی واک‌دار را.',
      c: 'دو ضربه شنیدی، نه یکی.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-02-dakuten-rule-contrast-koko',
  },
  {
    id: 'ex-kana-p4-dec-gakkou',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-sokuon',
    assessesConcepts: ['hira-ku', 'hira-tsu'],
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: مدرسه',
    promptJa: 'がっこう',
    promptJaReading: 'گَکّوو',
    options: [
      {
        id: 'a',
        label: '«گَکّوو»',
      },
      {
        id: 'b',
        label: '«کَکّوو»',
      },
      {
        id: 'c',
        label: '«گاکوو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「が» واک‌دار است — دو خطِ راست‌بالای آن را ببین («گ»، نه «ک»).',
      c: 'مکثِ っ را جا انداختی — فشردگی وسط را حس کن.',
    },
    feedback: {
      f1Fa: 'چهار ضربه را بشمار: が+っ+こ+う.',
      f2HintFa: 'مکثِ っ را نگه دار — گزینهٔ «گاکوو» را حذف کن؛ آن っ ندارد.',
      f3ExplainFa: 'がっこう = «گَکّوو» (مدرسه) — っ مکث + う کشش.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-ga',
  },
  {
    id: 'ex-kana-p4-rl-gakkou',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-sokuon',
    assessesConcepts: ['hira-ku', 'hira-tsu'],
    difficulty: 3,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'がっこう',
    promptJaReading: 'گَکّوو',
    options: [
      {
        id: 'a',
        label: 'がっこう',
      },
      {
        id: 'b',
        label: 'がこう',
      },
      {
        id: 'c',
        label: 'がごう',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'مکثِ っ را جا انداختی — چهار ضربه شنیدی، نه سه.',
      c: 'こ بی‌علامت «کُ» است — «گو» نشد.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-03-hira-ga-card-hira-ga',
  },
  {
    id: 'ex-kxp-hd2-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-za',
    assessesConcepts: ['hira-za'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ざ',
    options: [
      {
        id: 'a',
        label: '«زا»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«جی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ さ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ じ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ざ است — さ با دو خطِ راست‌بالا. خوانشش «زا» است.',
      f2HintFa: 'فقط ゛ فرق دارد: さ «سا» (گلو بی‌لرزش) — ざ «زا» (گلو لرزان).',
      f3ExplainFa: 'ざ = «زا» — همان さ با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-04-hira-za-card-hira-za',
  },
  {
    id: 'ex-kxp-hd2-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ze',
    assessesConcepts: ['hira-ze'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぜ',
    options: [
      {
        id: 'a',
        label: '«زه»',
      },
      {
        id: 'b',
        label: '«سِ»',
      },
      {
        id: 'c',
        label: '«زو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ せ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ず است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ぜ است — せ با دو خطِ راست‌بالا. خوانشش «زه» است.',
      f2HintFa: 'فقط ゛ فرق دارد: せ «سِ» — ぜ «زه».',
      f3ExplainFa: 'ぜ = «زه» — همان せ با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-04-hira-za-card-hira-ze',
  },
  {
    id: 'ex-kxp-hd2-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ji',
    assessesConcepts: ['hira-ji'],
    difficulty: 2,
    promptFa: 'کانای «جی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'じ',
      },
      {
        id: 'b',
        label: 'し',
      },
      {
        id: 'c',
        label: 'ざ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این し است — بی‌نشانه. نشانهٔ درست را ببین.',
      c: 'این ざ است — کانای دیگری از همین بسته با خوانشِ «زا».',
    },
    feedback: {
      f1Fa: 'کانای «جی» این نیست — し با دو خطِ راست‌بالا.',
      f2HintFa: 'し «شی» بدون علامت — じ «جی» با دو خطِ بالای راست.',
      f3ExplainFa: '«جی» = じ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-04-hira-za-card-hira-ji',
  },
  {
    id: 'ex-kxp-hd2-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-zu',
    assessesConcepts: ['hira-zu'],
    difficulty: 2,
    promptFa: 'کانای «زو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ず',
      },
      {
        id: 'b',
        label: 'す',
      },
      {
        id: 'c',
        label: 'ざ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این す است — بی‌نشانه. نشانهٔ درست را ببین.',
      c: 'این ざ است — کانای دیگری از همین بسته با خوانشِ «زا».',
    },
    feedback: {
      f1Fa: 'کانای «زو» این نیست — す با دو خطِ راست‌بالا.',
      f2HintFa: 'す «سو» — ず «زو»؛ فقط دو خطِ کوچک بالای راست.',
      f3ExplainFa: '«زو» = ず.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-04-hira-za-card-hira-zu',
  },
  {
    id: 'ex-kxp-hd2-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hd2-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: مجله',
    promptJa: 'ざっし',
    promptJaReading: 'زَشّی',
    options: [
      {
        id: 'a',
        label: '«زَشّی»',
      },
      {
        id: 'b',
        label: '«سش‌شی»',
      },
      {
        id: 'c',
        label: '«زاشی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ざ」 واک‌دار است («زا»)، نه «سا».',
      c: '「っ」 ضربهٔ قطع‌شده را حذف نکن — «زاشی» دو ضربه است، واژه سه ضربه دارد.',
    },
    feedback: {
      f1Fa: '«زَش‌شی» — واژهٔ مجله — همان نمونهٔ بالای ایستگاه.',
      f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ざ+っ+し — «زا・(توقف)・شی» سه ضربه.',
      f3ExplainFa: 'ざっし = «زَش‌شی» (مجله).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-04-hira-za-apply',
  },
  {
    id: 'ex-kxp-hd2-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'hd2-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'かぞく',
    promptJaReading: 'کازوکُ',
    options: [
      {
        id: 'a',
        label: 'かぞく',
      },
      {
        id: 'b',
        label: 'かこく',
      },
      {
        id: 'c',
        label: 'かぞか',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「かこく» ゛ را جا انداخته — واژهٔ شنیده‌شده かぞく بود.',
      c: '「かぞか» ضربه‌های پایانی را عوض کرده — واژهٔ شنیده‌شده かぞکُ بود.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hd2-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hd2-row',
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: ساکت',
    promptJa: 'しずか',
    promptJaReading: 'شیزوکا',
    options: [
      {
        id: 'a',
        label: '«شیزوکا»',
      },
      {
        id: 'b',
        label: '«شیسوکا»',
      },
      {
        id: 'c',
        label: '«شیزوها»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ず」 واک‌دار است («زو»)، نه «سو» — ゛ را ببین.',
      c: 'پایان واژه «か» است، نه «ها» — «شیزوکا» سه ضربه.',
    },
    feedback: {
      f1Fa: '«شیزوکا» — واژهٔ ساکت.',
      f2HintFa: 'مورا به مورا: し・ず・か — سه ضربه؛ ゛ روی ず را ببین.',
      f3ExplainFa: 'しずか = «شیزوکا» (ساکت).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-asm-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: صندلی (جای نشستن)',
    promptJa: 'ざせき',
    promptJaReading: 'زاسِکی',
    options: [
      {
        id: 'a',
        label: '«سازِکی»',
      },
      {
        id: 'b',
        label: '«زاسِکی»',
      },
      {
        id: 'c',
        label: '«زاسِکیی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'ترتیب صامت‌ها را ببین: اول «ز» بعد «س».',
      c: 'واکهٔ پایانی کوتاه است.',
    },
    feedback: {
      f1Fa: 'اولین صامت واک‌دار است.',
      f2HintFa: 'زا-سِ-کی.',
      f3ExplainFa: '「ざせき」 = «زاسِکی» (صندلی) — ざ = さ+゛.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-clo-1',
    type: 'cloze',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ «خانواده» را کامل کن: کدام کانا جای خالی است؟',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ぞ',
      },
      {
        id: 'c',
        label: 'そ',
      },
    ],
    correctOptionId: 'b',
    clozeTokens: ['か', null, 'く'],
    distractorRationaleFa: {
      a: 'این ردیف さ است — ردیف اشتباه.',
      c: '「そ」 بی‌واک است؛ اینجا واک‌دار لازم است.',
    },
    feedback: {
      f1Fa: 'معنا «خانواده» است: کازوکو.',
      f2HintFa: 'واک‌دارِ «سُ» چه هست؟',
      f3ExplainFa: '「かぞく」 = ک+ぞ+ک — 「ぞ」 = さ+゛.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: خانواده',
    promptJa: 'かぞく',
    promptJaReading: 'کازوکُ',
    options: [
      {
        id: 'a',
        label: '«کازوکُ»',
      },
      {
        id: 'b',
        label: '«کازوکا»',
      },
      {
        id: 'c',
        label: '«گازوکو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「く」 = «کُ»، نه «کا».',
      c: 'اولین کانا 「か」 بی‌علامت است — «کا»، نه «گا».',
    },
    feedback: {
      f1Fa: '「ぞ」 = «زُ» — ゛ را ببین.',
      f2HintFa: 'کانا به کانا بخوان: «ک»…',
      f3ExplainFa: '«かぞく» = «کازوکو» (خانواده).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h5-ind-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: باد',
    promptJa: 'かぜ',
    promptJaReading: 'کازه',
    options: [
      {
        id: 'a',
        label: '«کازه»',
      },
      {
        id: 'b',
        label: '«کاسه»',
      },
      {
        id: 'c',
        label: '«گازه»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぜ」 = せ+゛ است نه «س» ساده.',
      c: '「か» بی‌واک ماند؛ فقط «ز» واک‌دار است.',
    },
    feedback: {
      f1Fa: 'کدام صامت واک‌دار شد؟ فقط دومی.',
      f2HintFa: 'کا-زِ.',
      f3ExplainFa: '「かぜ」 = «کازه» (باد) — か بدون ゛، ぜ با ゛.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m1-word-mizu',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['hira-mi', 'hira-su'],
    difficulty: 2,
    promptFa: 'این واژهٔ واقعی چه معنایی دارد؟',
    promptJa: 'みず',
    options: [
      {
        id: 'a',
        label: 'دفترچه جیبی',
      },
      {
        id: 'b',
        label: 'آب',
      },
      {
        id: 'c',
        label: 'بالا / رو',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'گزینهٔ دفترچه با «ت» شروع می‌شود، نه «م».',
      c: 'بالا / رو = うえ — با う شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'み+ず — «میزو».',
      f2HintFa: 'همان چیزی که در چای می‌ریزی؛ واژهٔ میزبانِ کانای み.',
      f3ExplainFa: 'みず = آب.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m1-word-neko',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['hira-ne', 'hira-ko'],
    difficulty: 1,
    promptFa: 'این واژهٔ واقعی چه معنایی دارد؟',
    promptJa: 'ねこ',
    options: [
      {
        id: 'a',
        label: 'سگ',
      },
      {
        id: 'b',
        label: 'آب',
      },
      {
        id: 'c',
        label: 'گربه',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'سگ = いぬ — با い شروع می‌شود.',
      b: 'آب = みず — با み شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'ね+こ را بلند بخوان: «نِکو».',
      f2HintFa: 'حیوان خانگی معروف ژاپنی‌ها که در くに هم دیده می‌شود.',
      f3ExplainFa: 'ねこ = گربه — واژهٔ میزبانِ کانای ね.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p1-rec-se',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-se',
    assessesConcepts: ['hira-se'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'せ',
    options: [
      {
        id: 'a',
        label: '«سه»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«زه»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«سا» صدای さ است — خواهرِ せ در سرِ ردیف.',
      c: '«زه» صدای せ + ゛ (ぜ) است — این کانا نشان ندارد.',
    },
    feedback: {
      f1Fa: 'این «せ» است — پرده‌ای که باد بلند کرده؛ عضو ردیف سا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: پرده‌ای که باد بلند کرده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای せ با خوانش «سه» خوانده می‌شود — سه خطِ تقریباً موازی.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-04-hira-za-card-hira-za',
  },
  {
    id: 'ex-kana-p3-dec-mizu',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-mi', 'hira-su'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: آب',
    promptJa: 'みず',
    promptJaReading: 'میزو',
    options: [
      {
        id: 'a',
        label: '«میزو»',
      },
      {
        id: 'b',
        label: '«مِزو»',
      },
      {
        id: 'c',
        label: '«میزوو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「み» «می» است، نه «مِ» — مصوت «ای».',
      c: 'کشش ندارد — ず یکی است.',
    },
    feedback: {
      f1Fa: 'کانا به کانا: み+ず.',
      f2HintFa: 'با «می» شروع کن — گزینهٔ «مِزو» را حذف کن؛ مصوتِ み «ای» است.',
      f3ExplainFa: 'みず = «میزو» (آب) — دو ضربهٔ ساده.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-04-hira-za-card-hira-za',
  },
  {
    id: 'ex-kana-p4-msg-neko',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ne', 'hira-ko'],
    difficulty: 2,
    promptFa: 'این واژه چه معنایی دارد؟',
    promptJa: 'ねこ',
    options: [
      {
        id: 'a',
        label: 'گربه',
      },
      {
        id: 'b',
        label: 'سگ',
      },
      {
        id: 'c',
        label: 'آب',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'سگ = いぬ — با い شروع می‌شود.',
      c: 'آب = みず — با み شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'کانا به کانا بخوان: ね+こ.',
      f2HintFa: 'با «نِ» شروع می‌شود — گزینهٔ «آب» را حذف کن؛ آن با «مِ» شروع می‌شود.',
      f3ExplainFa: 'ねこ = گربه — واژهٔ میزبانِ کانای ね.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-04-hira-za-card-hira-za',
  },
  {
    id: 'ex-kxp-hd3-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-da',
    assessesConcepts: ['hira-da'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'だ',
    options: [
      {
        id: 'a',
        label: '«دا»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«جی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ た است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ぢ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این だ است — た با دو خطِ راست‌بالا. خوانشش «دا» است.',
      f2HintFa: 'た «تا» — だ «دا»؛ فرق ت/د همان ゛ است.',
      f3ExplainFa: 'だ = «دا» — همان た با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-05-hira-da-card-hira-da',
  },
  {
    id: 'ex-kxp-hd3-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-di',
    assessesConcepts: ['hira-di'],
    difficulty: 1,
    promptFa: 'کانای «جی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ぢ',
      },
      {
        id: 'b',
        label: 'ち',
      },
      {
        id: 'c',
        label: 'だ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ち است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این だ است — کانای دیگری از همین بسته با خوانشِ «دا».',
    },
    feedback: {
      f1Fa: 'کانای «جی» این نیست — ち با دو خطِ راست‌بالا.',
      f2HintFa: 'ち «چی» — ぢ «جی»؛ ゛ چ را واک‌دار می‌کند.',
      f3ExplainFa: '«جی» = ぢ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-05-hira-da-card-hira-di',
  },
  {
    id: 'ex-kxp-hd3-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-du',
    assessesConcepts: ['hira-du'],
    difficulty: 2,
    promptFa: 'کانای «زو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'づ',
      },
      {
        id: 'b',
        label: 'つ',
      },
      {
        id: 'c',
        label: 'だ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این つ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این だ است — کانای دیگری از همین بسته با خوانشِ «دا».',
    },
    feedback: {
      f1Fa: 'کانای «زو» این نیست — つ با دو خطِ راست‌بالا.',
      f2HintFa: 'つ «تسو» — づ «زو»؛ ゛ ت را واک‌دار می‌کند.',
      f3ExplainFa: '«زو» = づ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-05-hira-da-card-hira-du',
  },
  {
    id: 'ex-kxp-hd3-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hd3-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دانشگاه',
    promptJa: 'だいがく',
    promptJaReading: 'دایگاکو',
    options: [
      {
        id: 'a',
        label: '«دایگاکو»',
      },
      {
        id: 'b',
        label: '«تایگاکو»',
      },
      {
        id: 'c',
        label: '«دایگاکُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「だ」 واک‌دار است («دا»)، نه «تا».',
      c: '「く」 = «کو» کوتاه — کشش ندارد.',
    },
    feedback: {
      f1Fa: '«دایگاکو» — واژه‌ی دانشگاه.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'だいがく = «دایگاکو» (دانشگاه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hd3-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hd3-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: تلفن',
    promptJa: 'でんわ',
    promptJaReading: 'دنوا',
    options: [
      {
        id: 'a',
        label: '«دنوا»',
      },
      {
        id: 'b',
        label: '«تنوا»',
      },
      {
        id: 'c',
        label: '«دنووا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「で」 واک‌دار است («ده»)، نه «ته».',
      c: 'وا یکی است — کشش ندارد.',
    },
    feedback: {
      f1Fa: '«دنوا» — واژه‌ی تلفن.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'でんわ = «دنوا» (تلفن).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hd3-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'hd3-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'だいがく',
    promptJaReading: 'دایگاکو',
    options: [
      {
        id: 'a',
        label: 'だいがく',
      },
      {
        id: 'b',
        label: 'たいがく',
      },
      {
        id: 'c',
        label: 'だいかく',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«たいがく» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده だいがく است.',
      c: '«だいかく» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده だいがく است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m1-word-inu',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['hira-i', 'hira-nu'],
    difficulty: 1,
    promptFa: 'این واژهٔ واقعی چه معنایی دارد؟',
    promptJa: 'いぬ',
    options: [
      {
        id: 'a',
        label: 'خانه',
      },
      {
        id: 'b',
        label: 'سگ',
      },
      {
        id: 'c',
        label: 'دوست',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'خانه = いえ — い مشترک است اما ادامه فرق دارد: い+え.',
      c: 'دوست = ともだち — واژهٔ بلندتری است.',
    },
    feedback: {
      f1Fa: 'い+ぬ — «اینو».',
      f2HintFa: 'حیوان وفاداری که در こいぬ (توله‌سگ) هم می‌آید.',
      f3ExplainFa: 'いぬ = سگ — واژهٔ میزبانِ کانای ぬ.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m1-word-tomodachi',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['hira-to', 'hira-mo', 'hira-ta', 'hira-chi'],
    difficulty: 2,
    promptFa: 'این واژهٔ واقعی چه معنایی دارد؟',
    promptJa: 'ともだち',
    options: [
      {
        id: 'a',
        label: 'دوست',
      },
      {
        id: 'b',
        label: 'ملاقات کردن',
      },
      {
        id: 'c',
        label: 'کشور',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ملاقات کردن = あう — دو کاناست، این یکی چهار کانا دارد.',
      c: 'کشور = くに — دو کاناست.',
    },
    feedback: {
      f1Fa: 'چهار کانا را پشت‌سرهم بخوان: と+も+だ+ち.',
      f2HintFa: 'کسی که とも (همراه) توست.',
      f3ExplainFa: 'ともだち = دوست — واژهٔ میزبانِ کانای も.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p2-dec-anata',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-a', 'hira-na', 'hira-ta'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: تو',
    promptJa: 'あなた',
    promptJaReading: 'اناتا',
    options: [
      {
        id: 'a',
        label: '«اناتا»',
      },
      {
        id: 'b',
        label: '«آنتا»',
      },
      {
        id: 'c',
        label: '«انادا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کشش ندارد — あ کوتاه است.',
      c: 'کانای آخر た («تا») است، نه だ («دا»).',
    },
    feedback: {
      f1Fa: 'کانا به کانا: あ+な+た.',
      f2HintFa: 'با «اَ» کوتاه شروع کن — گزینهٔ «آنتا» را حذف کن؛ کشش ندارد.',
      f3ExplainFa: 'あなた = «اناتا» (تو) — سه ضربهٔ ساده بی قاعده.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-05-hira-da-card-hira-da',
  },
  {
    id: 'ex-kana-p3-dec-tomodachi',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-to', 'hira-mo', 'hira-da', 'hira-chi'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دوست',
    promptJa: 'ともだち',
    promptJaReading: 'تُمُداتی',
    options: [
      {
        id: 'a',
        label: 'تُمُداتی',
      },
      {
        id: 'b',
        label: 'توموداکی',
      },
      {
        id: 'c',
        label: 'توموداشی',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「だ» = た + ゛ «دا» است؛ と «تُ» — جابه‌جا نشود.',
      c: 'کانای سوم だ («دا») است — ゛ را جا نینداز.',
    },
    feedback: {
      f1Fa: 'به کانای ち در پایان واژه توجه کن.',
      f2HintFa: 'ともだち را بخش‌بندی کن: と・も・だ・ち.',
      f3ExplainFa: 'ともだち (tomodachi) یعنی «دوست». ち در این واژه «چی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-05-hira-da-card-hira-da',
  },
  {
    id: 'ex-kxp-hd4-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ba',
    assessesConcepts: ['hira-ba'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ば',
    options: [
      {
        id: 'a',
        label: '«با»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«بی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ は است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ び است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ば است — は با دو خطِ راست‌بالا. خوانشش «با» است.',
      f2HintFa: 'は «وا/ها» — ば «با»؛ ゛ ه را واک‌دار می‌کند.',
      f3ExplainFa: 'ば = «با» — همان は با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-06-hira-ba-card-hira-ba',
  },
  {
    id: 'ex-kxp-hd4-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-bi',
    assessesConcepts: ['hira-bi'],
    difficulty: 1,
    promptFa: 'کانای «بی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'び',
      },
      {
        id: 'b',
        label: 'ひ',
      },
      {
        id: 'c',
        label: 'ば',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ひ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این ば است — کانای دیگری از همین بسته با خوانشِ «با».',
    },
    feedback: {
      f1Fa: 'کانای «بی» این نیست — ひ با دو خطِ راست‌بالا.',
      f2HintFa: 'ひ «هی» — び «بی»؛ ゛.',
      f3ExplainFa: '«بی» = び.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-06-hira-ba-card-hira-bi',
  },
  {
    id: 'ex-kxp-hd4-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-bu',
    assessesConcepts: ['hira-bu'],
    difficulty: 2,
    promptFa: 'کانای «بو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ぶ',
      },
      {
        id: 'b',
        label: 'ふ',
      },
      {
        id: 'c',
        label: 'ば',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ふ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این ば است — کانای دیگری از همین بسته با خوانشِ «با».',
    },
    feedback: {
      f1Fa: 'کانای «بو» این نیست — ふ با دو خطِ راست‌بالا.',
      f2HintFa: 'ふ «فو» — ぶ «بو»؛ ゛.',
      f3ExplainFa: '«بو» = ぶ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-06-hira-ba-card-hira-bu',
  },
  {
    id: 'ex-kxp-hd4-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hd4-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کیف',
    promptJa: 'かばん',
    promptJaReading: 'کابان',
    options: [
      {
        id: 'a',
        label: '«کابان»',
      },
      {
        id: 'b',
        label: '«کاهان»',
      },
      {
        id: 'c',
        label: '«کاپان»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ば」 واک‌دار است («با»)، نه «ها».',
      c: 'دو خطِ ゛ «ب» می‌سازد، نه «پا» — به شکل علامت دقت کن.',
    },
    feedback: {
      f1Fa: '«کابان» — واژه‌ی کیف.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'かばん = «کابان» (کیف).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hd4-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hd4-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: روزنامه',
    promptJa: 'しんぶん',
    promptJaReading: 'شیمبون',
    options: [
      {
        id: 'a',
        label: '«شیمبون»',
      },
      {
        id: 'b',
        label: '«شین‌فون»',
      },
      {
        id: 'c',
        label: '«شیم‌بُون»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぶ」 واک‌دار است («بو»)، نه «فو».',
      c: '「ん」 پیش از ぶ «م» می‌شود؛ کششِ «بو» ندارد.',
    },
    feedback: {
      f1Fa: '«شیم‌بون» — واژه‌ی روزنامه.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'しんぶん = «شیم‌بون» (روزنامه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hd4-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'hd4-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'かばん',
    promptJaReading: 'کابان',
    options: [
      {
        id: 'a',
        label: 'かばん',
      },
      {
        id: 'b',
        label: 'かはん',
      },
      {
        id: 'c',
        label: 'かまん',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«かはん» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده かばん است.',
      c: '「かまん» م را با ば اشتباه گرفته — واژهٔ شنیده‌شده かばん است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p4-rec-fu2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-fu',
    assessesConcepts: ['hira-fu'],
    difficulty: 2,
    promptFa: 'کانای «فو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ふ',
      },
      {
        id: 'b',
        label: 'ほ',
      },
      {
        id: 'c',
        label: 'ぶ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ほ» «هُ» است — چهار خط؛ ふ ابرمانند.',
      c: '「ぶ» «بو» است — ふ با ゛؛ این بی‌علامت است.',
    },
    feedback: {
      f1Fa: 'به شکل کلی نگاه کن — ابرمانند است؟',
      f2HintFa: 'کانای «فو» ابرِ دوکوچه است — گزینهٔ 「ほ」 را حذف کن؛ آن خطی است.',
      f3ExplainFa: 'この 「ふ」 است — ابرِ دوکوچه با خوانش «فو».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-06-hira-ba-card-hira-ba',
  },
  {
    id: 'ex-kana-p3-dec-kaban',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ha', 'hira-ba'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کیف',
    promptJa: 'かばん',
    promptJaReading: 'کابان',
    options: [
      {
        id: 'a',
        label: '«کابان»',
      },
      {
        id: 'b',
        label: '«کاهان»',
      },
      {
        id: 'c',
        label: '«کامان»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ば» با ゛ «با» است — は بی‌علامت «ها» می‌شد.',
      c: '「ば» خوانش «با» دارد؛ ま «ما» است — به حلقهٔ ま دقت کن.',
    },
    feedback: {
      f1Fa: 'به نشان ゛ روی کانای وسط نگاه کن.',
      f2HintFa: 'کانای وسط ば («با») است — گزینهٔ «کاهان» را حذف کن؛ آن は بی‌علامت می‌خواهد.',
      f3ExplainFa: 'かばん = «کابان» (کیف) — は + ゛ = ば «با».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-06-hira-ba-step-dakuten-ha',
  },
  {
    id: 'ex-kana-p3-dec-shinbun',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-shi', 'hira-n', 'hira-bu'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: روزنامه',
    promptJa: 'しんぶん',
    promptJaReading: 'شیمبون',
    options: [
      {
        id: 'a',
        label: '«شیمبون»',
      },
      {
        id: 'b',
        label: '«شینفون»',
      },
      {
        id: 'c',
        label: '«شینمون»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぶ» = ふ + ゛ «بو» است؛ ふ بی‌علامت «فو» می‌شد.',
      c: '「ぶ» از ردیف «ه» است؛ む «مو» — به شکل این دو دقت کن.',
    },
    feedback: {
      f1Fa: 'به نشان ゛ روی کانای سوم نگاه کن.',
      f2HintFa: 'کانای سوم ぶ («بو») است — گزینهٔ «شینفون» را حذف کن؛ آن ふ بی‌علامت می‌خواهد.',
      f3ExplainFa: 'しんぶん = «شیمبون» (روزنامه) — ふ + ゛ = ぶ «بو»؛ 「ん» قبل از «ب» مثل «م» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-06-hira-ba-step-dakuten-ask',
  },
  {
    id: 'ex-kana-p3-lis-ba',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ば',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ま',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「は» بی‌علامت «ها» است — شنیده‌شده «با» بود.',
      c: '「ま» صدای «ما» است — شنیده‌شده «با» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «با» بود — دوباره پخش کن.',
      f2HintFa: 'صدا واک‌دار («ب») بود — گزینهٔ 「ま」 را حذف کن.',
      f3ExplainFa: '「ば」 = は + ゛ با خوانش «با» — پخشش کن و نشان ゛ را ببین.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-06-hira-ba-step-dakuten-ha',
  },
  {
    id: 'ex-kana-p4-rec-bo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ho',
    assessesConcepts: ['hira-ho'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぼ',
    options: [
      {
        id: 'a',
        label: '«بُ»',
      },
      {
        id: 'b',
        label: '«پُ»',
      },
      {
        id: 'c',
        label: '«هُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'گزینهٔ «پ» علامت دیگری می‌خواهد؛ اینجا دو خطِ ゛ است = «ب».',
      c: '「ほ» بی‌علامت «هُ» است؛ نشانِ ゛ آن را واک‌دار می‌کند.',
    },
    feedback: {
      f1Fa: 'به نشان بالای کانا نگاه کن — دو خط یا دایره؟',
      f2HintFa: 'دو خطِ ゛ «ب» می‌سازد — گزینهٔ «پُ» را حذف کن؛ آن یک علامت دیگر می‌خواهد.',
      f3ExplainFa: 'ぼ = ほ + ゛ = «بُ» — دو خطِ ゛ یعنی «ب».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-06-hira-ba-card-hira-ba',
  },
  {
    id: 'ex-kxp-hp1-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-pa',
    assessesConcepts: ['hira-pa'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぱ',
    options: [
      {
        id: 'a',
        label: '«پا»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«پی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ は است — بدون دایره. ゜ را روی کانای «پ» ببین.',
      c: 'این خوانشِ ぴ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ぱ است — は با دایرهٔ ゜. خوانشش «پا» است.',
      f2HintFa: 'فقط ゜ فرق دارد: は «ها» — ぱ «پا»؛ دایره، نه دو خط.',
      f3ExplainFa: 'ぱ = «پا» — همان は با ゜.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-07-hira-pa-card-hira-pa',
  },
  {
    id: 'ex-kxp-hp1-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-pe',
    assessesConcepts: ['hira-pe'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぺ',
    options: [
      {
        id: 'a',
        label: '«پِ»',
      },
      {
        id: 'b',
        label: '«هِ»',
      },
      {
        id: 'c',
        label: '«پو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این へ است — بدون دایره. ゜ را روی کانای «پ» ببین.',
      c: 'این ぷ است — کانای دیگری از همین بسته (مورای او).',
    },
    feedback: {
      f1Fa: 'این ぺ است — へ با دایرهٔ ゜. خوانشش «پِ» است.',
      f2HintFa: 'فقط ゜ فرق دارد: へ «هِ» — ぺ «پِ».',
      f3ExplainFa: 'ぺ = «پِ» — همان へ با ゜.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-07-hira-pa-card-hira-pe',
  },
  {
    id: 'ex-kxp-hp1-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-pi',
    assessesConcepts: ['hira-pi'],
    difficulty: 2,
    promptFa: 'کانای «پی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ぴ',
      },
      {
        id: 'b',
        label: 'ひ',
      },
      {
        id: 'c',
        label: 'ぱ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ひ است — بدون دایره. دایرهٔ ゜ را ببین.',
      c: 'این ぱ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'کانای «پی» این نیست — ひ بدون دایره.',
      f2HintFa: 'ひ «هی» — ぴ «پی»؛ فقط دایرهٔ کوچک ゜.',
      f3ExplainFa: '«پی» = ぴ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-07-hira-pa-card-hira-pi',
  },
  {
    id: 'ex-kxp-hp1-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-pu',
    assessesConcepts: ['hira-pu'],
    difficulty: 2,
    promptFa: 'کانای «پو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ぷ',
      },
      {
        id: 'b',
        label: 'ふ',
      },
      {
        id: 'c',
        label: 'ぱ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ふ است — بدون دایره. دایرهٔ ゜ را ببین.',
      c: 'این ぱ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'کانای «پو» این نیست — ふ بدون دایره.',
      f2HintFa: 'ふ «فو» — ぷ «پو»؛ دایرهٔ کوچک ゜.',
      f3ExplainFa: '«پو» = ぷ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-07-hira-pa-card-hira-pu',
  },
  {
    id: 'ex-kxp-hp1-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hp1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: نان',
    promptJa: 'ぱん',
    promptJaReading: 'پان',
    options: [
      {
        id: 'a',
        label: '«پان»',
      },
      {
        id: 'b',
        label: '«هان»',
      },
      {
        id: 'c',
        label: '«بان»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぱ」 دایرهٔ ゜ دارد («پا»)، نه «ها».',
      c: 'دو خطِ ゛ «ب» می‌سازد (ردیف ば) — اینجا دایره است: «پ».',
    },
    feedback: {
      f1Fa: '«پان» — واژهٔ نان — همان نمونهٔ بالای ایستگاه.',
      f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ぱ+ん — «پا・ن» دو ضربه.',
      f3ExplainFa: 'ぱん = «پان» (نان).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-07-hira-pa-apply',
  },
  {
    id: 'ex-kxp-hp1-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'hp1-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'ぱんだ',
    promptJaReading: 'پاندا',
    options: [
      {
        id: 'a',
        label: 'ぱんだ',
      },
      {
        id: 'b',
        label: 'はんだ',
      },
      {
        id: 'c',
        label: 'ばんだ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「はんだ» دایره ندارد — «هاندا» بود، نه «پاندا».',
      c: '「ばんだ» دو خطِ ゛ دارد — «باندا» بود، نه «پاندا»؛ واژهٔ شنیده‌شده با دایره بود.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hp1-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hp1-row',
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: آب‌وهوا',
    promptJa: 'てんぽう',
    promptJaReading: 'تِن‌پوو',
    options: [
      {
        id: 'a',
        label: '«تِن‌پوو»',
      },
      {
        id: 'b',
        label: '«تِن‌هوو»',
      },
      {
        id: 'c',
        label: '«تِن‌بوو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぽ» دایرهٔ ゜ دارد («پو»)، نه «هو».',
      c: 'دو خطِ ゛ «ب» می‌داد — اینجا دایره است؛ «تِن‌پوو».',
    },
    feedback: {
      f1Fa: '«تِن‌پوو» — واژهٔ آب‌وهوا.',
      f2HintFa: 'مورا به مورا: て・ん・ぽ・う — چهار ضربه؛ ゜ روی ぽ را ببین.',
      f3ExplainFa: 'てんぽう = «تِن‌پوو» (آب‌وهوا).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h15-asm-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: نان',
    promptJa: 'ぱん',
    promptJaReading: 'پان',
    options: [
      {
        id: 'a',
        label: '«بان»',
      },
      {
        id: 'b',
        label: '«پان»',
      },
      {
        id: 'c',
        label: '«هان»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '゜ (دایره) = پ، نه ب.',
      c: '「は» بدون علامت = «هـ» است.',
    },
    feedback: {
      f1Fa: 'علامت دایره‌ای چیست: ゛ یا ゜؟',
      f2HintFa: 'دایره = پ.',
      f3ExplainFa: '「ぱん」 = «پان» (نان) — ぱ = は+゜.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p4-dec-enpitsu',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-handakuten',
    assessesConcepts: ['hira-n', 'hira-hi', 'hira-tsu'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: مداد',
    promptJa: 'えんぴつ',
    promptJaReading: 'اِمپیتسو',
    options: [
      {
        id: 'a',
        label: '«اِمپیتسو»',
      },
      {
        id: 'b',
        label: '«اِن‌پیتسو»',
      },
      {
        id: 'c',
        label: '«اِمپیتسُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'دایره ゜ = «پ»؛ دو خط ゛ = «ب» — نشان را اشتباه گرفتی.',
      c: '「つ» آخر «تسو» است — جا نینداز.',
    },
    feedback: {
      f1Fa: 'به نشان ぴ نگاه کن — دایره ゜ یا دو خط ゛؟',
      f2HintFa: 'دایره ゜ «پ» می‌سازد — گزینهٔ «اِنبیتسو» را حذف کن؛ آن ゛ می‌خواهد.',
      f3ExplainFa: 'えんぴつ = «اِمپیتسو» (مداد) — ひ + ゜ = ぴ «پی».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-07-hira-pa-step-sanpo',
  },
  {
    id: 'ex-kana-p4-rec-po',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ho',
    assessesConcepts: ['hira-ho'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぽ',
    options: [
      {
        id: 'a',
        label: '«پُ»',
      },
      {
        id: 'b',
        label: '«بُ»',
      },
      {
        id: 'c',
        label: '«هُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'دو خط ゛ = «ب»؛ اینجا دایره ゜ است = «پ».',
      c: '「ほ» بی‌علامت «هُ» است؛ نشان کوچک آن را عوض می‌کند.',
    },
    feedback: {
      f1Fa: 'به نشان بالای کانا نگاه کن — دو خط است یا دایره؟',
      f2HintFa: 'دایره ゜ «پ» می‌سازد — گزینهٔ «هُ» را حذف کن؛ آن بی‌علامت است.',
      f3ExplainFa: 'ぽ = ほ + ゜ = «پُ» — دایره ゜ = پ؛ دو خط ゛ = ب.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-07-hira-pa-step-sanpo',
  },
  {
    id: 'ex-kxp-08-disc-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ga',
    assessesConcepts: ['hira-ga'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'が',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«گا»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«کا» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «が» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «が» با خوانش «گا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-08-disc-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-za',
    assessesConcepts: ['hira-za'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ざ',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«کی»',
      },
      {
        id: 'c',
        label: '«زا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«سا» صدای کانای دیگری است.',
      b: '«کی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ざ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ざ» با خوانش «زا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-08-disc-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-da',
    assessesConcepts: ['hira-da'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'だ',
    options: [
      {
        id: 'a',
        label: '«دا»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«تا» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «だ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «だ» با خوانش «دا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-08-disc-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ba',
    assessesConcepts: ['hira-ba'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ば',
    options: [
      {
        id: 'a',
        label: '«ها»',
      },
      {
        id: 'b',
        label: '«با»',
      },
      {
        id: 'c',
        label: '«بُ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ها» صدای کانای دیگری است.',
      c: '«بُ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ば» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ば» با خوانش «با» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-08-disc-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-pa',
    assessesConcepts: ['hira-pa'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぱ',
    options: [
      {
        id: 'a',
        label: '«ها»',
      },
      {
        id: 'b',
        label: '«بُ»',
      },
      {
        id: 'c',
        label: '«پا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ها» صدای کانای دیگری است.',
      b: '«بُ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ぱ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ぱ» با خوانش «پا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h15-asm-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'کدام واژه یعنی «مداد»؟',
    options: [
      {
        id: 'a',
        label: 'えんびつ',
      },
      {
        id: 'b',
        label: 'えんぴつ',
      },
      {
        id: 'c',
        label: 'えんひつ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「び» با ゛ (ب) — مداد با ゜ نوشته می‌شود.',
      c: '「ひ» بدون علامت = «هِ» — واژه نیست.',
    },
    feedback: {
      f1Fa: 'سه حالتِ ردیف は: هـ / ب / پ.',
      f2HintFa: 'علامتِ «پ» کدام است؟',
      f3ExplainFa: '「えんぴつ» = مداد — ぴ = ひ+゜.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h15-clo-1',
    type: 'cloze',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ «پیاده‌روی» را کامل کن — کدام گلیف جای خالی است؟',
    options: [
      {
        id: 'a',
        label: 'ぽ',
      },
      {
        id: 'b',
        label: 'ぼ',
      },
      {
        id: 'c',
        label: 'ほ',
      },
    ],
    correctOptionId: 'a',
    clozeTokens: ['さ', 'ん', null],
    distractorRationaleFa: {
      b: '「ぼ» با ゛ (دو خط) = «ب» — این واژه «پ» می‌خواهد.',
      c: '「ほ» بی‌علامت = «هـ» — دایره ゜ لازم است.',
    },
    feedback: {
      f1Fa: 'صدای آخر این واژه «پ» است.',
      f2HintFa: 'دایره ゜ = پ.',
      f3ExplainFa: '「さんぽ」 = さ+ん+ぽ — ぽ = ほ+゜ (دایره).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h15-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'さんぽ',
    promptJaReading: 'سامپو',
    options: [
      {
        id: 'a',
        label: 'さんぼ',
      },
      {
        id: 'b',
        label: 'さんぽ',
      },
      {
        id: 'c',
        label: 'さんほ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این «ب» بود (゛). واژهٔ شنیده‌شده «پ» است (゜).',
      c: 'بدون ゜: «سان-هُ»؛ واژهٔ شنیده‌شده «پ» است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h15-lis-2',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'えんぴつ',
    promptJaReading: 'اِمپیتسو',
    options: [
      {
        id: 'a',
        label: 'えんびつ',
      },
      {
        id: 'b',
        label: 'えんぴつ',
      },
      {
        id: 'c',
        label: 'えんひつ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「び» با ゛ است؛ واژهٔ شنیده‌شده ゜ دارد.',
      c: 'بدون ゜: «اِن-هی»؛ واژهٔ شنیده‌شده «پی» است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p1-lis-ga',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'が',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'ざ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「か」 بی‌علامت است و «کا» خوانده می‌شود — شنیده‌شده «گا» بود.',
      c: '「ざ» داکوتنِ ردیف «س» است («زا») — شنیده‌شده «گا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «گا» بود — دوباره پخش کن؛ واک‌دار است یا بی‌واک؟',
      f2HintFa: 'صدا واک‌دار («گ») بود و از ردیف «ک» — گزینهٔ «ざ» را حذف کن.',
      f3ExplainFa: '「が」 = か + ゛ با خوانش «گا» — پخشش کن و نشانِ ゛ را ببین.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-02-dakuten-rule-step-gakusei',
  },
  {
    id: 'ex-kana-p1-rec-go',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ko'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ご',
    options: [
      {
        id: 'a',
        label: '«گو»',
      },
      {
        id: 'b',
        label: '«کو»',
      },
      {
        id: 'c',
        label: '«زو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「こ» بی‌علامت «کُ» است — ゛ آن را «گو» کرده.',
      c: '「ぞ» داکوتنِ ردیف «س» است؛ こ از ردیف «ک».',
    },
    feedback: {
      f1Fa: 'نشان ゛ را ببین — واک‌دار می‌کند یا چیز دیگری؟',
      f2HintFa: 'این こ با ゛ است — گزینهٔ «کو» را حذف کن؛ آن بی‌علامت است.',
      f3ExplainFa: 'ご = こ + ゛ = «گو» — واک‌دارشدهٔ «کُ».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-02-dakuten-rule-step-gakusei',
  },
  {
    id: 'ex-kana-p2-lis-da',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ta',
    assessesConcepts: ['hira-ta'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'だ',
      },
      {
        id: 'b',
        label: 'た',
      },
      {
        id: 'c',
        label: 'ざ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「た» بی‌علامت است و «تا» خوانده می‌شود — شنیده‌شده «دا» بود.',
      c: '「ざ» داکوتنِ ردیف «س» است — شنیده‌شده «دا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «دا» بود — واک‌دار است یا بی‌واک؟',
      f2HintFa: 'صدا واک‌دار و از ردیف «ت» بود — گزینهٔ 「ざ」 را حذف کن.',
      f3ExplainFa: '「だ» = た + ゛ با خوانش «دا» — پخشش کن و نشان ゛ را ببین.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p4-lis-pa',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 3,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ぱ',
      },
      {
        id: 'b',
        label: 'ば',
      },
      {
        id: 'c',
        label: 'は',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ば» با ゛ «با» است — شنیده‌شده «پا» بود.',
      c: '「は» بی‌علامت «ها» است — شنیده‌شده «پا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «پا» بود — دوباره پخش کن.',
      f2HintFa: 'صدا با «پ» شروع می‌شود — گزینهٔ 「は」 را حذف کن؛ آن «ها» است.',
      f3ExplainFa: '「ぱ」 = は + ゜ با خوانش «پا» — دایره ゜ = پ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-07-hira-pa-step-sanpo',
  },
  {
    id: 'ex-kana-h6-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'さ',
      },
      {
        id: 'c',
        label: 'す',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«き» صدای «کی» است — شنیده‌شده «سا» بود.',
      c: '«す» صدای «سو» است — شنیده‌شده «سا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.',
      f3ExplainFa: '«さ» با خوانش «سا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-shi',
    assessesConcepts: ['hira-shi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'せ',
      },
      {
        id: 'c',
        label: 'し',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«さ» صدای «سا» است — شنیده‌شده «شی» بود.',
      b: '«せ» صدای «سه» است — شنیده‌شده «شی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.',
      f3ExplainFa: '«し» با خوانش «شی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'す',
      },
      {
        id: 'b',
        label: 'さ',
      },
      {
        id: 'c',
        label: 'し',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«さ» صدای «سا» است — شنیده‌شده «سو» بود.',
      c: '«し» صدای «شی» است — شنیده‌شده «سو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.',
      f3ExplainFa: '«す» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hy1-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-kya',
    assessesConcepts: ['hira-kya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'きゃ',
    options: [
      {
        id: 'a',
        label: '«کیا»',
      },
      {
        id: 'b',
        label: '«کییا»',
      },
      {
        id: 'c',
        label: '«کیو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ جدا (۲ مورا) است — きや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.',
      c: 'این خوانشِ きゅ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این きゃ است — き با ゃ کوچکِ چسبیده. خوانشش «کیا» است.',
      f2HintFa: 'ゃ کوچک فشرده (کیا) — や بزرگ جدا (کی‌یا). اندازه معنا دارد.',
      f3ExplainFa: 'きゃ = «کیا» — き + ゃ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-09-yoon-ks-card-hira-kya',
  },
  {
    id: 'ex-kxp-hy1-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-sha',
    assessesConcepts: ['hira-sha'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'しゃ',
    options: [
      {
        id: 'a',
        label: '«شی»',
      },
      {
        id: 'b',
        label: '«کو»',
      },
      {
        id: 'c',
        label: '«شا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«شی» خوانشِ し بزرگ است — ゃ کوچک فشرده‌اش را ببین.',
      b: '«کو» ربطی به しゃ ندارد — ردیف か را با فشرده اشتباه گرفتی.',
    },
    feedback: {
      f1Fa: 'این しゃ است — し با ゃ کوچک. خوانشش «شا» در یک ضربه است.',
      f2HintFa: 'ゃ کوچک فشرده می‌کند: し «شی» + ゃ = «شا» — یک مورا.',
      f3ExplainFa: 'しゃ = «شا» — し + ゃ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-09-yoon-ks-card-hira-sha',
  },
  {
    id: 'ex-kana-h6-asm-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: عدد ۹',
    promptJa: 'きゅう',
    promptJaReading: 'کیوو', // Part-2 الف
    options: [
      {
        id: 'a',
        label: '«کیو»',
      },
      {
        id: 'b',
        label: '«کیوو»',
      },
      {
        id: 'c',
        label: '«کی‌یوو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'واکهٔ پایانی (う) کشیده است — جا نینداز.',
      c: 'یک فشردگی و یک کشش؛ «کی‌یُوو» سه مورای جدا نه.',
    },
    feedback: {
      f1Fa: '「きゅ» فشرده + 「う» کشش.',
      f2HintFa: 'کیُ-و.',
      f3ExplainFa: '「きゅう」 = «کیوو» (۹) — きゅ یک مورا + う.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-asm-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: مهمان',
    promptJa: 'きゃく',
    promptJaReading: 'کیاکو',
    options: [
      {
        id: 'a',
        label: '«کی‌یاکو»',
      },
      {
        id: 'b',
        label: '«کیاکو»',
      },
      {
        id: 'c',
        label: '«کیوکو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「きゃ» فشرده است نه «کی‌یا».',
      c: '「きょ» نیست — مصوت «ا» است.',
    },
    feedback: {
      f1Fa: 'کوچک یا بزرگ؟ یک ضربه یا دو؟',
      f2HintFa: 'کیا-کو.',
      f3ExplainFa: '「きゃく」 = «کیاکو» (مهمان) — きゃ یک مورا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-asm-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'کدام واژه یعنی «امروز»؟',
    options: [
      {
        id: 'a',
        label: 'かいしゃ',
      },
      {
        id: 'b',
        label: 'きょう',
      },
      {
        id: 'c',
        label: 'きょ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«کای‌شا» = شرکت — واژهٔ دیگری از همین درس.',
      c: 'این فقط «کیو» است — 「う» آخر جا افتاده.',
    },
    feedback: {
      f1Fa: 'به اندازهٔ «یو» نگاه کن: کوچک یا بزرگ؟',
      f2HintFa: 'کوچک = فشرده.',
      f3ExplainFa: '「きょう» = امروز (۲ مورا).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-asm-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'کدام واژه یعنی «پزشک»؟',
    options: [
      {
        id: 'a',
        label: 'しゃしん',
      },
      {
        id: 'b',
        label: 'いしゃ',
      },
      {
        id: 'c',
        label: 'しゃい',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«شاشِن» = عکس — واژهٔ دیگری از همین درس.',
      c: 'ترتیب واج‌ها را ببین.',
    },
    feedback: {
      f1Fa: 'فشرده یا جدا؟',
      f2HintFa: 'ای-شا.',
      f3ExplainFa: '「いしゃ» = پزشک — しゃ یک مورا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-clo-1',
    type: 'cloze',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ «امروز» را کامل کن — به اندازهٔ کانا دقت کن',
    options: [
      {
        id: 'a',
        label: 'ょ',
      },
      {
        id: 'b',
        label: 'よ',
      },
      {
        id: 'c',
        label: 'や',
      },
    ],
    correctOptionId: 'a',
    clozeTokens: ['き', null, 'う'],
    distractorRationaleFa: {
      b: '「よ» بزرگ است = دو مورا (کی‌یُو). واژهٔ «امروز» فشرده است — ゃゅょ کوچک لازم است.',
      c: '「や» ردیف دیگری است.',
    },
    feedback: {
      f1Fa: '«کیُو» با ょ کوچک نوشته می‌شود — «کیُ» بخشِ اولش یک ضربه است.',
      f2HintFa: 'شکل کوچکِ «یو» کدام است؟',
      f3ExplainFa: '「きょう」 = きょ+う — ゃゅょ کوچک = یک مورا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-yoon',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: پزشک',
    promptJa: 'いしゃ',
    promptJaReading: 'ایشا',
    options: [
      {
        id: 'a',
        label: '«ایشی»',
      },
      {
        id: 'b',
        label: '«ایشا»',
      },
      {
        id: 'c',
        label: '«ایشان»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「しゃ» = «شا» — «شی» نیست.',
      c: '«ن» در واژه نیست.',
    },
    feedback: {
      f1Fa: '「しゃ» فشرده است — «شا» را یک‌تکه بخوان.',
      f2HintFa: 'کانا به کانا بخوان: «ای»…',
      f3ExplainFa: '«いしゃ» = «ایشا» (پزشک).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: شرکت',
    promptJa: 'かいしゃ',
    promptJaReading: 'کایشا',
    options: [
      {
        id: 'a',
        label: '«گایشا»',
      },
      {
        id: 'b',
        label: '«کایشی»',
      },
      {
        id: 'c',
        label: '«کایشا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '「か» = «کا»، نه «گا».',
      b: '「しゃ» = «شا» — «شی» نه.',
    },
    feedback: {
      f1Fa: '「か» بی‌علامت می‌ماند و 「しゃ» فشرده است — دو صدا را با هم ادا کن.',
      f2HintFa: 'کانا به کانا بخوان: «ک»…',
      f3ExplainFa: '«かいしゃ» = «کایشا» (شرکت).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: امروز',
    promptJa: 'きょう',
    promptJaReading: 'کیُو', // Part-2 الف
    options: [
      {
        id: 'a',
        label: '«کیُون»',
      },
      {
        id: 'b',
        label: '«کیُ»',
      },
      {
        id: 'c',
        label: '«کیُو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ن» ندارد.',
      b: '「う» آخر کشش می‌سازد — بدون آن فقط صدای فشرده می‌ماند.',
    },
    feedback: {
      f1Fa: 'きょ یک صدای فشرده است و う کششِ همان واکه را می‌سازد — دو مورا، در یک ضرب.',
      f2HintFa: 'کانا به کانا بخوان: «ک»…',
      f3ExplainFa: '«きょう» = «کیُو» (امروز).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-dec-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: ده / ده‌تا',
    promptJa: 'じゅう',
    promptJaReading: 'جوو',
    options: [
      {
        id: 'a',
        label: '«جو»',
      },
      {
        id: 'b',
        label: '«جوون»',
      },
      {
        id: 'c',
        label: '«جوو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کششِ پایانی «و» جا افتاده — じゅ+う یعنی «جوو».',
      b: '«ن» اضافه ندارد.',
    },
    feedback: {
      f1Fa: '「じゅ» فشرده + 「う» کشش = «جوو».',
      f2HintFa: 'کانا به کانا بخوان: «ج»…',
      f3ExplainFa: '«じゅう» = «جوو» (ده / ده‌تا).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'きょう',
    promptJaReading: 'کیُو',
    options: [
      {
        id: 'a',
        label: 'きよう',
      },
      {
        id: 'b',
        label: 'きょう',
      },
      {
        id: 'c',
        label: 'きょ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این دوتکه است: کی-یو. واژهٔ شنیده‌شده یک‌تکه است.',
      c: 'کوتاه بود — فقط «کیو»؛ واژهٔ شنیده‌شده کشیده است: «کیو-اُو».',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-lis-2',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'いしゃ',
    promptJaReading: 'ایشا',
    options: [
      {
        id: 'a',
        label: 'いしや',
      },
      {
        id: 'b',
        label: 'いしゃ',
      },
      {
        id: 'c',
        label: 'しゃい',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'سه‌تکه است: ای-شی-یا. واژهٔ شنیده‌شده دو موراست.',
      c: 'چیدمان برعکس بود: «شا-ای»؛ واژهٔ شنیده‌شده «ای-شا» است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h6-prd-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'kana-orientation',
    difficulty: 3,
    promptFa: 'واژهٔ «امروز» را از قطعه‌ها بساز (ترتیب را رعایت کن)',
    chips: [
      {
        id: 'c2',
        ja: 'ょ',
      },
      {
        id: 'c1',
        ja: 'き',
      },
      {
        id: 'c3',
        ja: 'う',
      },
    ],
    acceptedChipOrder: ['c1', 'c2', 'c3'],
    feedback: {
      f1Fa: 'ترتیب را بررسی کن: اول き، بعد ょ کوچک، آخر う.',
      f2HintFa: 'اول き، بعد ょ کوچک، آخر う.',
      f3ExplainFa: '「きょう」 = きょ+う (۲ مورا).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p4-dec-shashin',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-yoon',
    assessesConcepts: ['hira-shi', 'hira-n'],
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: عکس',
    promptJa: 'しゃしん',
    promptJaReading: 'شاشین',
    options: [
      {
        id: 'a',
        label: '«شاشین»',
      },
      {
        id: 'b',
        label: '«شی‌یاشین»',
      },
      {
        id: 'c',
        label: '«ساشین»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ゃ کوچک با し فشرده می‌شود — «شا»، نه «شی‌یا».',
      c: '「し» خوانش «شی» دارد؛ با ゃ «شا» می‌شود، نه «سا».',
    },
    feedback: {
      f1Fa: 'به اندازهٔ ゃ نگاه کن — کوچک است؟',
      f2HintFa: 'し+ゃ = «شا» یک ضربه — گزینهٔ «شی‌یاشین» را حذف کن؛ آن ゃ بزرگ می‌خواهد.',
      f3ExplainFa: 'しゃしん = «شاشین» (عکس) — しゃ فشرده + し + ん.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-09-yoon-ks-step-shashin',
  },
  {
    id: 'ex-kana-p4-rec-yo-small',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kana-yoon',
    assessesConcepts: ['hira-yo'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'きょ',
    options: [
      {
        id: 'a',
        label: '«کیُ (یک ضربه)»',
      },
      {
        id: 'b',
        label: '«کی‌یُ (دو ضربه)»',
      },
      {
        id: 'c',
        label: '«کی‌یُوو (سه ضربه)»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'اگر ょ بزرگ بود «کی‌یُ» می‌شد — اندازه در ژاپنی معنا دارد.',
      c: 'کشش اضافه ندارد — ょ کوچک است، جدا خوانده نمی‌شود.',
    },
    feedback: {
      f1Fa: 'به اندازهٔ ょ نگاه کن — کوچک است یا بزرگ؟',
      f2HintFa: 'ょ کوچک با کانای قبلش یک ضربه می‌سازد — گزینهٔ «دو ضربه» را حذف کن.',
      f3ExplainFa: 'きょ = «کیُ» — یک ضربه؛ ょ بزرگ (よ) جدا خوانده می‌شد و دو ضربه می‌شد. اندازه در ژاپنی معنا دارد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-09-yoon-ks-step-kyou',
  },
  {
    id: 'ex-kana-p4-rl-kyou',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-yoon',
    assessesConcepts: ['hira-ki', 'hira-yo'],
    difficulty: 3,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'きょう',
    promptJaReading: 'کیُو',
    options: [
      {
        id: 'a',
        label: 'きょう',
      },
      {
        id: 'b',
        label: 'きよう',
      },
      {
        id: 'c',
        label: 'きゅう',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کی‌یُو» سه ضربه است — شنیدی «کیُو» دو ضربه را.',
      c: '「きゅ» «کیو» است — شنیده‌شده «کیُو» با ょ بود.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-09-yoon-ks-step-kyou',
  },
  {
    id: 'ex-kxp-hy2-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-cha',
    assessesConcepts: ['hira-cha'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ちゃ',
    options: [
      {
        id: 'a',
        label: '«چا»',
      },
      {
        id: 'b',
        label: '«چییا»',
      },
      {
        id: 'c',
        label: '«چو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ جدا (۲ مورا) است — ちや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.',
      c: 'این خوانشِ ちゅ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ちゃ است — ち با ゃ کوچکِ چسبیده. خوانشش «چا» است.',
      f2HintFa: 'ちゃ فشرده — ちや «چی‌یا» جدا.',
      f3ExplainFa: 'ちゃ = «چا» — ち + ゃ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-10-yoon-tn-card-hira-cha',
  },
  {
    id: 'ex-kxp-hy2-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-chu',
    assessesConcepts: ['hira-chu'],
    difficulty: 1,
    promptFa: 'کانای «چو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ちゅ',
      },
      {
        id: 'b',
        label: 'ちゆ',
      },
      {
        id: 'c',
        label: 'ちゃ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ちゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این ちゃ است — کانای دیگری از همین بسته با خوانشِ «چا».',
    },
    feedback: {
      f1Fa: 'کانای «چو» این نیست — ち با ゅ کوچکِ چسبیده.',
      f2HintFa: 'ちゅ فشرده — ちゆ «چی‌یو» جدا.',
      f3ExplainFa: '«چو» = ちゅ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-10-yoon-tn-card-hira-chu',
  },
  {
    id: 'ex-kxp-hy2-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-cho',
    assessesConcepts: ['hira-cho'],
    difficulty: 2,
    promptFa: 'کانای «چُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ちょ',
      },
      {
        id: 'b',
        label: 'ちよ',
      },
      {
        id: 'c',
        label: 'ちゃ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ちよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این ちゃ است — کانای دیگری از همین بسته با خوانشِ «چا».',
    },
    feedback: {
      f1Fa: 'کانای «چُ» این نیست — ち با ょ کوچکِ چسبیده.',
      f2HintFa: 'ちょ فشرده — ちよ «چی‌یُ» جدا.',
      f3ExplainFa: '«چُ» = ちょ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-10-yoon-tn-card-hira-cho',
  },
  {
    id: 'ex-kxp-hy2-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hy2-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دفترچه',
    promptJa: 'てちょう',
    promptJaReading: 'تِچُو',
    options: [
      {
        id: 'a',
        label: '«تِچُو»',
      },
      {
        id: 'b',
        label: '«تِ‌چی‌یُو»',
      },
      {
        id: 'c',
        label: '«تِ‌چوو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ょ کوچک فشرده است — «چُ»، نه «چی‌یُ».',
      c: 'ゃ نه ゅ — «چُو»، نه «چوو».',
    },
    feedback: {
      f1Fa: '«تِ‌چُو» — واژه‌ی دفترچه.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'てちょう = «تِ‌چُو» (دفترچه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hy2-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hy2-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کمی',
    promptJa: 'ちょっと',
    promptJaReading: 'چُت‌تُ',
    options: [
      {
        id: 'a',
        label: '«چُت‌تُ»',
      },
      {
        id: 'b',
        label: '«چُتُ»',
      },
      {
        id: 'c',
        label: '«چوت‌تُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'سوکوئون っ ضربهٔ «چُ» را دوبرابر می‌کند — «چُت‌تُ».',
      c: 'واکهٔ پایانی کشیده نمی‌شود — همان یک «تُ» است.',
    },
    feedback: {
      f1Fa: '«چُت‌تُ» — واژه‌ی کمی.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ちょっと = «چُت‌تُ» (کمی).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hy2-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'hy2-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'てちょう',
    promptJaReading: 'تِچُو',
    options: [
      {
        id: 'a',
        label: 'てちょう',
      },
      {
        id: 'b',
        label: 'てちよ',
      },
      {
        id: 'c',
        label: 'てちゅう',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«てちよ» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده てちょう است.',
      c: '«てちゅう» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده てちょう است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hy3-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-hya',
    assessesConcepts: ['hira-hya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ひゃ',
    options: [
      {
        id: 'a',
        label: '«هیا»',
      },
      {
        id: 'b',
        label: '«هییا»',
      },
      {
        id: 'c',
        label: '«هیو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ جدا (۲ مورا) است — ひや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.',
      c: 'این خوانشِ ひゅ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ひゃ است — ひ با ゃ کوچکِ چسبیده. خوانشش «هیا» است.',
      f2HintFa: 'ひゃ فشرده — ひや «هی‌یا» جدا.',
      f3ExplainFa: 'ひゃ = «هیا» — ひ + ゃ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-11-yoon-hm-card-hira-hya',
  },
  {
    id: 'ex-kxp-hy3-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-hyu',
    assessesConcepts: ['hira-hyu'],
    difficulty: 1,
    promptFa: 'کانای «هیو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ひゅ',
      },
      {
        id: 'b',
        label: 'ひゆ',
      },
      {
        id: 'c',
        label: 'ひゃ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ひゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این ひゃ است — کانای دیگری از همین بسته با خوانشِ «هیا».',
    },
    feedback: {
      f1Fa: 'کانای «هیو» این نیست — ひ با ゅ کوچکِ چسبیده.',
      f2HintFa: 'ひゅ فشرده — ひゆ «هی‌یو» جدا.',
      f3ExplainFa: '«هیو» = ひゅ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-11-yoon-hm-card-hira-hyu',
  },
  {
    id: 'ex-kxp-hy3-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-hyo',
    assessesConcepts: ['hira-hyo'],
    difficulty: 2,
    promptFa: 'کانای «هیُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ひょ',
      },
      {
        id: 'b',
        label: 'ひよ',
      },
      {
        id: 'c',
        label: 'ひゃ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ひよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این ひゃ است — کانای دیگری از همین بسته با خوانشِ «هیا».',
    },
    feedback: {
      f1Fa: 'کانای «هیُ» این نیست — ひ با ょ کوچکِ چسبیده.',
      f2HintFa: 'ひょ فشرده — ひよ «هی‌یُ» جدا.',
      f3ExplainFa: '«هیُ» = ひょ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-11-yoon-hm-card-hira-hyo',
  },
  {
    id: 'ex-kxp-hy3-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hy3-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: صد',
    promptJa: 'ひゃく',
    promptJaReading: 'هیاَکو',
    options: [
      {
        id: 'a',
        label: '«هیاَکو»',
      },
      {
        id: 'b',
        label: '«هی‌یاَکو»',
      },
      {
        id: 'c',
        label: '«هیاَکُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ゃ کوچک فشرده است — «هیا»، نه «هی‌یا».',
      c: '「く」 = «کو» کوتاه، نه «کُو».',
    },
    feedback: {
      f1Fa: '«هیاَکو» — واژه‌ی صد.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ひゃく = «هیاَکو» (صد).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hy3-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hy3-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: بیمارستان',
    promptJa: 'びょういん',
    promptJaReading: 'بیُوین',
    options: [
      {
        id: 'a',
        label: '«بیُوین»',
      },
      {
        id: 'b',
        label: '«بی‌یُوین»',
      },
      {
        id: 'c',
        label: '«بیوین»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ょ کوچک فشرده است — «بیُ»؛ با よ بزرگ «آرایشگاه» می‌شود!',
      c: 'ょ کششِ یُو دارد — «بیُوین»، نه «بیوین».',
    },
    feedback: {
      f1Fa: '«بیُوین» — واژه‌ی بیمارستان.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'びょういん = «بیُوین» (بیمارستان).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hy4-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-rya',
    assessesConcepts: ['hira-rya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'りゃ',
    options: [
      {
        id: 'a',
        label: '«ریا»',
      },
      {
        id: 'b',
        label: '«رییا»',
      },
      {
        id: 'c',
        label: '«ریو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ جدا (۲ مورا) است — りや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.',
      c: 'این خوانشِ りゅ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این りゃ است — り با ゃ کوچکِ چسبیده. خوانشش «ریا» است.',
      f2HintFa: 'りゃ فشرده — りや «ری‌یا» جدا.',
      f3ExplainFa: 'りゃ = «ریا» — り + ゃ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-12-yoon-r-card-hira-rya',
  },
  {
    id: 'ex-kxp-hy4-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ryu',
    assessesConcepts: ['hira-ryu'],
    difficulty: 1,
    promptFa: 'کانای «ریو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'りゅ',
      },
      {
        id: 'b',
        label: 'りゆ',
      },
      {
        id: 'c',
        label: 'りゃ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این りゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این りゃ است — کانای دیگری از همین بسته با خوانشِ «ریا».',
    },
    feedback: {
      f1Fa: 'کانای «ریو» این نیست — り با ゅ کوچکِ چسبیده.',
      f2HintFa: 'りゅ فشرده — りゆ «ری‌یو» جدا.',
      f3ExplainFa: '«ریو» = りゅ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-12-yoon-r-card-hira-ryu',
  },
  {
    id: 'ex-kxp-hy4-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ryo',
    assessesConcepts: ['hira-ryo'],
    difficulty: 2,
    promptFa: 'کانای «ریُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'りょ',
      },
      {
        id: 'b',
        label: 'りよ',
      },
      {
        id: 'c',
        label: 'りゃ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این りよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این りゃ است — کانای دیگری از همین بسته با خوانشِ «ریا».',
    },
    feedback: {
      f1Fa: 'کانای «ریُ» این نیست — り با ょ کوچکِ چسبیده.',
      f2HintFa: 'りょ فشرده — りよ «ری‌یُ» جدا.',
      f3ExplainFa: '«ریُ» = りょ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-12-yoon-r-card-hira-ryo',
  },
  {
    id: 'ex-kxp-hy4-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hy4-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: اژدها',
    promptJa: 'りゅう',
    promptJaReading: 'ریوو',
    options: [
      {
        id: 'a',
        label: '«ریوو»',
      },
      {
        id: 'b',
        label: '«ری‌یوو»',
      },
      {
        id: 'c',
        label: '«ریو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ゅ کوچک فشرده است — «ریو»، نه «ری‌یو».',
      c: 'ゅう کشیده است — «ریوو»، نه «ریو».',
    },
    feedback: {
      f1Fa: '«ریوو» — واژه‌ی اژدها.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'りゅう = «ریوو» (اژدها).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-hy4-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hy4-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: هتل سنتی',
    promptJa: 'りょかん',
    promptJaReading: 'ریُوکان',
    options: [
      {
        id: 'a',
        label: '«ریُوکان»',
      },
      {
        id: 'b',
        label: '«ری‌یُوکان»',
      },
      {
        id: 'c',
        label: '«ریوکان»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ょ کوچک فشرده است — «ریُ»، نه «ری‌یُ».',
      c: 'ょ نه ゅ — «ریُ»، نه «ریو».',
    },
    feedback: {
      f1Fa: '«ریُوکان» — واژه‌ی هتل سنتی.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'りょかん = «ریُوکان» (هتل سنتی).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-12-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: «کِی‌یا» — دو مورا (سُفته)',
    promptJa: 'きや',
    promptJaReading: 'کی‌یا',
    options: [
      {
        id: 'a',
        label: '«کی‌یا»',
      },
      {
        id: 'b',
        label: '««کیا»»',
      },
      {
        id: 'c',
        label: '««کِیا»»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'や بزرگ است — دو مورا جدا.',
      c: 'や بزرگ است — دو مورا جدا.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «きや» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «کی‌…» شروع می‌شود.',
      f3ExplainFa: '«きや» = «کی‌یا» («کِی‌یا» — دو مورا (سُفته)).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-12-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: یک مورا (فشرده) — ャ خانوادهٔ یا',
    promptJa: 'きゃ',
    promptJaReading: 'کیا',
    options: [
      {
        id: 'a',
        label: '««کی‌یا»»',
      },
      {
        id: 'b',
        label: '«کیا»',
      },
      {
        id: 'c',
        label: '««کی‌او»»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'ゃ کوچک است — یک مورا پیوسته.',
      c: 'ゃ کوچک است — یک مورا پیوسته.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «きゃ» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «کیا…» شروع می‌شود.',
      f3ExplainFa: '«きゃ» = «کیا» («کیا» — یک مورا (فشرده)).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-12-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: یک مورا فشرده — به کانای کوچک دقت کن',
    promptJa: 'しゃ',
    promptJaReading: 'شا',
    options: [
      {
        id: 'a',
        label: '««شی‌یا»»',
      },
      {
        id: 'b',
        label: '««سا»»',
      },
      {
        id: 'c',
        label: '«شا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'ゃ کوچک به し می‌چسبد.',
      b: 'ゃ کوچک به し می‌چسبد.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «しゃ» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «شا…» شروع می‌شود.',
      f3ExplainFa: '«しゃ» = «شا» («شا» — یک مورا).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-12-lis-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-kyo',
    assessesConcepts: ['hira-kyo'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-ki',
      },
      {
        id: 'b',
        label: 'きょ',
      },
      {
        id: 'c',
        label: 'hira-a',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«hira-ki» صدای کانای دیگری است — شنیده‌شده «کیُ» بود.',
      c: '«hira-a» صدای کانای دیگری است — شنیده‌شده «کیُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کیُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کیُ» را جست‌وجو کن.',
      f3ExplainFa: '«きょ» با خوانش «کیُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-12-lis-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-shu',
    assessesConcepts: ['hira-shu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-shi',
      },
      {
        id: 'b',
        label: 'hira-a',
      },
      {
        id: 'c',
        label: 'しゅ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«hira-shi» صدای کانای دیگری است — شنیده‌شده «شو» بود.',
      b: '«hira-a» صدای کانای دیگری است — شنیده‌شده «شو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «شو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شو» را جست‌وجو کن.',
      f3ExplainFa: '«しゅ» با خوانش «شو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd1-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ga',
    assessesConcepts: ['kata-ga'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ガ',
    options: [
      {
        id: 'a',
        label: '«گا»',
      },
      {
        id: 'b',
        label: '«کا»',
      },
      {
        id: 'c',
        label: '«گو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ カ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ グ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ガ است — カ با دو خطِ راست‌بالا. خوانشش «گا» است.',
      f2HintFa: 'فقط ゛ فرق دارد: カ «کا» (گلو بی‌لرزش) — ガ «گا» (گلو لرزان).',
      f3ExplainFa: 'ガ = «گا» — همان カ با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-14-kata-ga-card-kata-ga',
  },
  {
    id: 'ex-kxp-kd1-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ge',
    assessesConcepts: ['kata-ge'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ゲ',
    options: [
      {
        id: 'a',
        label: '«گِ»',
      },
      {
        id: 'b',
        label: '«کِ»',
      },
      {
        id: 'c',
        label: '«گو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ケ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.',
      c: 'این グ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ゲ است — ケ با دو خطِ راست‌بالا. خوانشش «گِ» است.',
      f2HintFa: 'فقط ゛ فرق دارد: ケ «کِ» — ゲ «گِ».',
      f3ExplainFa: 'ゲ = «گِ» — همان ケ با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-14-kata-ga-card-kata-ge',
  },
  {
    id: 'ex-kxp-kd1-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-gi',
    assessesConcepts: ['kata-gi'],
    difficulty: 2,
    promptFa: 'کانای «گی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ギ',
      },
      {
        id: 'b',
        label: 'キ',
      },
      {
        id: 'c',
        label: 'ガ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این キ است — بی‌نشانه. نشانهٔ درست را ببین.',
      c: 'این ガ است — کانای دیگری از همین بسته با خوانشِ «گا».',
    },
    feedback: {
      f1Fa: 'کانای «گی» این نیست — キ با دو خطِ راست‌بالا.',
      f2HintFa: 'キ «کی» بدون علامت — ギ «گی» با دو خطِ بالای راست.',
      f3ExplainFa: '«گی» = ギ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-14-kata-ga-card-kata-gi',
  },
  {
    id: 'ex-kxp-kd1-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-gu',
    assessesConcepts: ['kata-gu'],
    difficulty: 2,
    promptFa: 'کانای «گو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'グ',
      },
      {
        id: 'b',
        label: 'ク',
      },
      {
        id: 'c',
        label: 'ガ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ク است — بی‌نشانه. نشانهٔ درست را ببین.',
      c: 'این ガ است — کانای دیگری از همین بسته با خوانشِ «گا».',
    },
    feedback: {
      f1Fa: 'کانای «گو» این نیست — ク با دو خطِ راست‌بالا.',
      f2HintFa: 'ク «کو» — グ «گو»؛ فقط دو خطِ کوچک بالای راست.',
      f3ExplainFa: '«گو» = グ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-14-kata-ga-card-kata-gu',
  },
  {
    id: 'ex-kxp-kd1-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kd1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: لیوان',
    promptJa: 'グラス',
    promptJaReading: 'گوراسُ',
    options: [
      {
        id: 'a',
        label: '«گوراسُ»',
      },
      {
        id: 'b',
        label: '«کوراسُ»',
      },
      {
        id: 'c',
        label: '«گوراسُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「グ」 واک‌دار است («گو»)، نه «کو».',
      c: 'پایان واژه «سُ» کوتاه است — کششِ اضافه ندارد.',
    },
    feedback: {
      f1Fa: '«گوراسُ» — واژهٔ لیوان — همان نمونهٔ بالای ایستگاه.',
      f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: グ+ラ+ス — «گو・را・سُ» سه ضربه.',
      f3ExplainFa: 'グラス = «گوراسُ» (لیوان).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-14-kata-ga-apply',
  },
  {
    id: 'ex-kxp-kd1-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kd1-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'ゴルフ',
    promptJaReading: 'گوروفو',
    options: [
      {
        id: 'a',
        label: 'ゴルフ',
      },
      {
        id: 'b',
        label: 'コルフ',
      },
      {
        id: 'c',
        label: 'ゴフ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「コルフ» ゛ را جا انداخته — واژهٔ شنیده‌شده ゴルフ بود.',
      c: '「ゴフ» یک ضربه را حذف کرده — واژهٔ شنیده‌شده ゴルフ بود.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd1-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kd1-row',
    difficulty: 3,
    promptFa: 'واژهٔ کاتاکانا را بخوان و معنی درستش را انتخاب کن.',
    promptJa: 'グラス',
    promptJaReading: 'گوراسُ',
    options: [
      {
        id: 'a',
        label: '«گوراسُ»',
      },
      {
        id: 'b',
        label: '«کورووپو»',
      },
      {
        id: 'c',
        label: '«گوروپو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「グ」 واک‌دار است («گو»)، نه «کو».',
      c: '「ー」 کشش را حذف نکن — واژه چهار ضربه دارد، نه سه.',
    },
    feedback: {
      f1Fa: 'به ترتیب کاناها و واکهٔ کوتاه پس از す توجه کن.',
      f2HintFa: 'واژه به معنی یک ظرف نوشیدنی است.',
      f3ExplainFa: 'グラス (gurasu) یعنی «لیوان» یا «جام».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd2-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-za',
    assessesConcepts: ['kata-za'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ザ',
    options: [
      {
        id: 'a',
        label: '«زا»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«جی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ サ است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ジ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ザ است — サ با دو خطِ راست‌بالا. خوانشش «زا» است.',
      f2HintFa: 'サ «سا» — ザ «زا»؛ ゛.',
      f3ExplainFa: 'ザ = «زا» — همان サ با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-15-kata-za-card-kata-za',
  },
  {
    id: 'ex-kxp-kd2-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ji',
    assessesConcepts: ['kata-ji'],
    difficulty: 1,
    promptFa: 'کانای «جی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ジ',
      },
      {
        id: 'b',
        label: 'シ',
      },
      {
        id: 'c',
        label: 'ザ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این シ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این ザ است — کانای دیگری از همین بسته با خوانشِ «زا».',
    },
    feedback: {
      f1Fa: 'کانای «جی» این نیست — シ با دو خطِ راست‌بالا.',
      f2HintFa: 'シ «شی» (خط‌ها از راست می‌آیند) — ジ «جی» (゛)؛ ツ «تسو» از بالا می‌آید.',
      f3ExplainFa: '«جی» = ジ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-15-kata-za-card-kata-ji',
  },
  {
    id: 'ex-kxp-kd2-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-zu',
    assessesConcepts: ['kata-zu'],
    difficulty: 2,
    promptFa: 'کانای «زو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ズ',
      },
      {
        id: 'b',
        label: 'ス',
      },
      {
        id: 'c',
        label: 'ザ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ス است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این ザ است — کانای دیگری از همین بسته با خوانشِ «زا».',
    },
    feedback: {
      f1Fa: 'کانای «زو» این نیست — ス با دو خطِ راست‌بالا.',
      f2HintFa: 'ス «سو» — ズ «زو»؛ ゛.',
      f3ExplainFa: '«زو» = ズ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-15-kata-za-card-kata-zu',
  },
  {
    id: 'ex-kxp-kd2-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kd2-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: باشگاه',
    promptJa: 'ジム',
    promptJaReading: 'جیمُ',
    options: [
      {
        id: 'a',
        label: '«جیمُ»',
      },
      {
        id: 'b',
        label: '«شیمُ»',
      },
      {
        id: 'c',
        label: '«جی‌یمُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ジ」 واک‌دار است («جی»)، نه «شی».',
      c: '「ム」 = «مُ» کوتاه — جدا نیست.',
    },
    feedback: {
      f1Fa: '«جیمُ» — واژه‌ی باشگاه.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ジム = «جیمُ» (باشگاه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd2-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kd2-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: صفر',
    promptJa: 'ゼロ',
    promptJaReading: 'زه‌رو',
    options: [
      {
        id: 'a',
        label: '«زه‌رو»',
      },
      {
        id: 'b',
        label: '«سه‌رو»',
      },
      {
        id: 'c',
        label: '«زه‌روو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ゼ」 واک‌دار است («زه»)، نه «سه».',
      c: '「ロ」 = «رو» کوتاه — کشش ندارد.',
    },
    feedback: {
      f1Fa: '«زه‌رو» — واژه‌ی صفر.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ゼロ = «زه‌رو» (صفر).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd3-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-da',
    assessesConcepts: ['kata-da'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ダ',
    options: [
      {
        id: 'a',
        label: '«دا»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«جی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ タ است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ヂ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ダ است — タ با دو خطِ راست‌بالا. خوانشش «دا» است.',
      f2HintFa: 'タ «تا» — ダ «دا»؛ ゛.',
      f3ExplainFa: 'ダ = «دا» — همان タ با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-16-kata-da-card-kata-da',
  },
  {
    id: 'ex-kxp-kd3-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-di',
    assessesConcepts: ['kata-di'],
    difficulty: 1,
    promptFa: 'کانای «جی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ヂ',
      },
      {
        id: 'b',
        label: 'チ',
      },
      {
        id: 'c',
        label: 'ダ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این チ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این ダ است — کانای دیگری از همین بسته با خوانشِ «دا».',
    },
    feedback: {
      f1Fa: 'کانای «جی» این نیست — チ با دو خطِ راست‌بالا.',
      f2HintFa: 'チ «چی» — ヂ «جی»؛ ゛ چ را واک‌دار می‌کند.',
      f3ExplainFa: '«جی» = ヂ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-16-kata-da-card-kata-di',
  },
  {
    id: 'ex-kxp-kd3-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-du',
    assessesConcepts: ['kata-du'],
    difficulty: 2,
    promptFa: 'کانای «زو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ヅ',
      },
      {
        id: 'b',
        label: 'ツ',
      },
      {
        id: 'c',
        label: 'ダ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ツ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این ダ است — کانای دیگری از همین بسته با خوانشِ «دا».',
    },
    feedback: {
      f1Fa: 'کانای «زو» این نیست — ツ با دو خطِ راست‌بالا.',
      f2HintFa: 'ツ «تسو» — ヅ «زو»؛ ゛ ت را واک‌دار می‌کند.',
      f3ExplainFa: '«زو» = ヅ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-16-kata-da-card-kata-du',
  },
  {
    id: 'ex-kxp-kd3-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kd3-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: رقص',
    promptJa: 'ダンス',
    promptJaReading: 'دانسُ',
    options: [
      {
        id: 'a',
        label: '«دانسُ»',
      },
      {
        id: 'b',
        label: '«تانسُ»',
      },
      {
        id: 'c',
        label: '«داندانسُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ダ」 واک‌دار است («دا»)، نه «تا».',
      c: 'ソکوئون نیست — «ن» تک‌ضربه است.',
    },
    feedback: {
      f1Fa: '«دانسُ» — واژه‌ی رقص.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ダンス = «دانسُ» (رقص).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd3-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kd3-row',
    difficulty: 2,
    promptFa: 'واژهٔ کاتاکانا را بخوان و معنی درستش را انتخاب کن.',
    promptJa: 'デザイン',
    promptJaReading: 'دِزاین',
    options: [
      {
        id: 'a',
        label: '«دِزاین»',
      },
      {
        id: 'b',
        label: '«ته‌پا‌تُو»',
      },
      {
        id: 'c',
        label: '«ده‌پا‌تُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「デ」 واک‌دار است («ده»)، نه «ته».',
      c: 'ー واکهٔ پیشین را کش می‌دهد — «تُو»، نه «تُ».',
    },
    feedback: {
      f1Fa: 'واژه را به ترتیب نشانه‌ها بخوان.',
      f2HintFa: 'این واژه از زبان انگلیسی آمده و به طرح یا ظاهر یک چیز اشاره می‌کند.',
      f3ExplainFa: 'デザイン (dezain) یعنی «طراحی».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd3-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kd3-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'ドア',
    promptJaReading: 'دُوا',
    options: [
      {
        id: 'a',
        label: 'ドア',
      },
      {
        id: 'b',
        label: 'トア',
      },
      {
        id: 'c',
        label: 'ドワ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«トア» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده ドア است.',
      c: '«ドワ» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده ドア است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd4-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ba',
    assessesConcepts: ['kata-ba'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'バ',
    options: [
      {
        id: 'a',
        label: '«با»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«بی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ ハ است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ビ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این バ است — ハ با دو خطِ راست‌بالا. خوانشش «با» است.',
      f2HintFa: 'ハ «ها» — バ «با»؛ ゛.',
      f3ExplainFa: 'バ = «با» — همان ハ با ゛.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-17-kata-ba-card-kata-ba',
  },
  {
    id: 'ex-kxp-kd4-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-bi',
    assessesConcepts: ['kata-bi'],
    difficulty: 1,
    promptFa: 'کانای «بی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ビ',
      },
      {
        id: 'b',
        label: 'ヒ',
      },
      {
        id: 'c',
        label: 'バ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ヒ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این バ است — کانای دیگری از همین بسته با خوانشِ «با».',
    },
    feedback: {
      f1Fa: 'کانای «بی» این نیست — ヒ با دو خطِ راست‌بالا.',
      f2HintFa: 'ヒ «هی» — ビ «بی»؛ ゛.',
      f3ExplainFa: '«بی» = ビ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-17-kata-ba-card-kata-bi',
  },
  {
    id: 'ex-kxp-kd4-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-bu',
    assessesConcepts: ['kata-bu'],
    difficulty: 2,
    promptFa: 'کانای «بو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ブ',
      },
      {
        id: 'b',
        label: 'フ',
      },
      {
        id: 'c',
        label: 'バ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این フ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این バ است — کانای دیگری از همین بسته با خوانشِ «با».',
    },
    feedback: {
      f1Fa: 'کانای «بو» این نیست — フ با دو خطِ راست‌بالا.',
      f2HintFa: 'フ «فو» — ブ «بو»؛ ゛.',
      f3ExplainFa: '«بو» = ブ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-17-kata-ba-card-kata-bu',
  },
  {
    id: 'ex-kxp-kd4-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kd4-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: اتوبوس',
    promptJa: 'バス',
    promptJaReading: 'باسُ',
    options: [
      {
        id: 'a',
        label: '«باسُ»',
      },
      {
        id: 'b',
        label: '«هاسُ»',
      },
      {
        id: 'c',
        label: '«پاسُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「バ」 واک‌دار است («با»)، نه «ها».',
      c: '゛ دو خط است، ゜ دایره — «با» نه «پا».',
    },
    feedback: {
      f1Fa: '«باسُ» — واژه‌ی اتوبوس.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'バス = «باسُ» (اتوبوس).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd4-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kd4-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: انگور',
    promptJa: 'ブドウ',
    promptJaReading: 'بودُو',
    options: [
      {
        id: 'a',
        label: '«بودُو»',
      },
      {
        id: 'b',
        label: '«فودُو»',
      },
      {
        id: 'c',
        label: '«بودُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ブ」 واک‌دار است («بو»)، نه «فو».',
      c: '「ウ」 کشیده است — «دُو»، نه «دُ».',
    },
    feedback: {
      f1Fa: '«بودُو» — واژه‌ی انگور.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ブドウ = «بودُو» (انگور).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kd4-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kd4-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'バス',
    promptJaReading: 'باسُ',
    options: [
      {
        id: 'a',
        label: 'バス',
      },
      {
        id: 'b',
        label: 'ハス',
      },
      {
        id: 'c',
        label: 'マス',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ハ با /h/ آغاز می‌شود، نه /b/.',
      c: 'マ با /m/ آغاز می‌شود، نه /b/.',
    },
    feedback: {
      f1Fa: 'صدای آغازین واژه /b/ است.',
      f2HintFa: 'به داکوتنِ روی ハ نگاه کن؛ با داکوتن به バ تبدیل می‌شود.',
      f3ExplainFa: 'バス (basu) یعنی «اتوبوس». این واژه با /b/ آغاز می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kp1-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-pa',
    assessesConcepts: ['kata-pa'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'パ',
    options: [
      {
        id: 'a',
        label: '«پا»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«پی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ ハ است — بی‌نشانه. نشانه‌ی ゜ را روی کانای واک‌دار ببین.',
      c: 'این خوانشِ ピ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این パ است — ハ با یک دایرهٔ کوچکِ راست‌بالا. خوانشش «پا» است.',
      f2HintFa: 'سه‌گانه: ハ «ها» · バ «با» (゛) · パ «پا» (゜).',
      f3ExplainFa: 'パ = «پا» — همان ハ با ゜.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-18-kata-pa-card-kata-pa',
  },
  {
    id: 'ex-kxp-kp1-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-pi',
    assessesConcepts: ['kata-pi'],
    difficulty: 1,
    promptFa: 'کانای «پی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ピ',
      },
      {
        id: 'b',
        label: 'ヒ',
      },
      {
        id: 'c',
        label: 'パ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ヒ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این パ است — کانای دیگری از همین بسته با خوانشِ «پا».',
    },
    feedback: {
      f1Fa: 'کانای «پی» این نیست — ヒ با یک دایرهٔ کوچکِ راست‌بالا.',
      f2HintFa: 'ヒ «هی» · ビ «بی» (゛) · ピ «پی» (゜).',
      f3ExplainFa: '«پی» = ピ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-18-kata-pa-card-kata-pi',
  },
  {
    id: 'ex-kxp-kp1-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-pu',
    assessesConcepts: ['kata-pu'],
    difficulty: 2,
    promptFa: 'کانای «پو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'プ',
      },
      {
        id: 'b',
        label: 'フ',
      },
      {
        id: 'c',
        label: 'パ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این フ است — بی‌نشانه. نشانه‌ی درست را ببین.',
      c: 'این パ است — کانای دیگری از همین بسته با خوانشِ «پا».',
    },
    feedback: {
      f1Fa: 'کانای «پو» این نیست — フ با یک دایرهٔ کوچکِ راست‌بالا.',
      f2HintFa: 'フ «فو» · ブ «بو» (゛) · プ «پو» (゜).',
      f3ExplainFa: '«پو» = プ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-18-kata-pa-card-kata-pu',
  },
  {
    id: 'ex-kxp-kp1-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kp1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: نان',
    promptJa: 'パン',
    promptJaReading: 'پان',
    options: [
      {
        id: 'a',
        label: '«پان»',
      },
      {
        id: 'b',
        label: '«هان»',
      },
      {
        id: 'c',
        label: '«بان»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「パ」 دایرهٔ ゜ دارد («پا»)، نه «ها».',
      c: '「パ」 دایرهٔ ゜ دارد («پا»)، نه «با».',
    },
    feedback: {
      f1Fa: '«پان» — واژه‌ی نان.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'パン = «پان» (نان).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kp1-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kp1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: استخر',
    promptJa: 'プール',
    promptJaReading: 'پو‌رو',
    options: [
      {
        id: 'a',
        label: '«پو‌رو»',
      },
      {
        id: 'b',
        label: '«فو‌رو»',
      },
      {
        id: 'c',
        label: '«بو‌رو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「プ」 دایرهٔ ゜ دارد («پو»)، نه «فو».',
      c: '「プ」 دایرهٔ ゜ دارد («پو»)، نه «بو».',
    },
    feedback: {
      f1Fa: '«پو‌رو» — واژه‌ی استخر.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'プール = «پو‌رو» (استخر).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky1-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-kya',
    assessesConcepts: ['kata-kya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'キャ',
    options: [
      {
        id: 'a',
        label: '«کیا»',
      },
      {
        id: 'b',
        label: '«کییا»',
      },
      {
        id: 'c',
        label: '«کیو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'دو کانای بزرگ キ+ヤ دو ضربه است — キャ فشرده یک ضربه است.',
      c: 'این キュ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این キャ است — キ با ャ کوچک. خوانشش «کیا» است — یک مورا.',
      f2HintFa: 'ャ کوچک فشرده می‌کند: キ+ヤ «کی‌یا» (۲ ضربه) — キャ «کیا» (۱ ضربه).',
      f3ExplainFa: 'キャ = «کیا» — キ + ャ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-19-yoon-kya-sha-card-kata-kya',
  },
  {
    id: 'ex-kxp-ky1-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-sha',
    assessesConcepts: ['kata-sha'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'シャ',
    options: [
      {
        id: 'a',
        label: '«شا»',
      },
      {
        id: 'b',
        label: '«شی»',
      },
      {
        id: 'c',
        label: '«کیا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«شی» خوانشِ シ بزرگ است — ャ کوچک فشرده‌اش را ببین.',
      c: '«کیا» خوانشِ キャ است — ردیف کا را با ردیف سا اشتباه گرفتی.',
    },
    feedback: {
      f1Fa: 'این シャ است — シ با ャ کوچک. خوانشش «شا» در یک ضربه است.',
      f2HintFa: 'ャ کوچک فشرده می‌کند: シ «شی» + ャ = «شا» — یک مورا.',
      f3ExplainFa: 'シャ = «شا» — シ + ャ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-19-yoon-kya-sha-card-kata-sha',
  },
  {
    id: 'ex-kxp-ky1-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-kyu',
    assessesConcepts: ['kata-kyu'],
    difficulty: 2,
    promptFa: 'کانای «کیو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'キュ',
      },
      {
        id: 'b',
        label: 'キユ',
      },
      {
        id: 'c',
        label: 'キャ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'キ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.',
      c: 'این キャ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'کانای «کیو» این نیست — ユ بزرگ جدا آمده.',
      f2HintFa: 'キ+ユ «کی‌یو» دو ضربه — キュ «کیو» یک ضربه.',
      f3ExplainFa: '«کیو» = キュ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu',
  },
  {
    id: 'ex-kxp-ky1-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-kyo',
    assessesConcepts: ['kata-kyo'],
    difficulty: 2,
    promptFa: 'کانای «کیُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'キョ',
      },
      {
        id: 'b',
        label: 'キヨ',
      },
      {
        id: 'c',
        label: 'キャ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'キ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.',
      c: 'این キャ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'کانای «کیُ» این نیست — ヨ بزرگ جدا آمده.',
      f2HintFa: 'キ+ヨ «کی‌یُ» دو ضربه — キョ «کیُ» یک ضربه.',
      f3ExplainFa: '«کیُ» = キョ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo',
  },
  {
    id: 'ex-kxp-ky1-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: کمپ',
    promptJa: 'キャンプ',
    promptJaReading: 'کیان‌پُ',
    options: [
      {
        id: 'a',
        label: '«کیان‌پُ»',
      },
      {
        id: 'b',
        label: '«کی‌یان‌پُ»',
      },
      {
        id: 'c',
        label: '«کیان‌هُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「キャ» فشرده است («کیا») — «کی‌یان» دو ضربه دارد، واژه سه ضربه.',
      c: '「プ» با ゛ واک‌دار نیست — ル و ー هم در واژه نیست؛ «پُ» کوتاه است.',
    },
    feedback: {
      f1Fa: '«کیان‌پُ» — واژهٔ کمپ — همان نمونهٔ بالای ایستگاه.',
      f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: キ+ャ+ン+プ — «کیا・ن・پُ» سه ضربه.',
      f3ExplainFa: 'キャンプ = «کیان‌پُ» (کمپ).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-19-yoon-kya-sha-apply',
  },
  {
    id: 'ex-kxp-ky1-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'ky1-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'シャワー',
    promptJaReading: 'شاوا',
    options: [
      {
        id: 'a',
        label: 'シャワー',
      },
      {
        id: 'b',
        label: 'シヤワー',
      },
      {
        id: 'c',
        label: 'シャワ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「シヤワー» ヤ بزرگ جدا آمده — دو ضربه بیشتر دارد؛ شنیده‌شده فشرده بود.',
      c: '「シャワ» کششِ پایانی را حذف کرده — شنیده‌شده シャワー بود.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky1-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky1-row',
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: لغو (دکمهٔ انصراف)',
    promptJa: 'キャンセル',
    promptJaReading: 'کیان‌سِرو',
    options: [
      {
        id: 'a',
        label: '«کیان‌سِرو»',
      },
      {
        id: 'b',
        label: '«کی‌یان‌سِرو»',
      },
      {
        id: 'c',
        label: '«کیان‌سِ‌رُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「キャ» فشرده است — «کی‌یان» دو ضربه، نه یک.',
      c: 'پایان واژه ル «رو» است — «رُو» نیست؛ «کیان‌سِرو».',
    },
    feedback: {
      f1Fa: '«کیان‌سِرو» — واژهٔ لغو.',
      f2HintFa: 'مورا به مورا: キ・ャ・ン・セ・ル — «کیا・ن・سِ・رو» چهار ضربه.',
      f3ExplainFa: 'キャンセル = «کیان‌سِرو» (لغو).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky2-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-shu',
    assessesConcepts: ['kata-shu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'シュ',
    options: [
      {
        id: 'a',
        label: '«شو»',
      },
      {
        id: 'b',
        label: '«شییو»',
      },
      {
        id: 'c',
        label: '«شُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ جدا (۲ مورا) است — シユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.',
      c: 'این خوانشِ ショ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این シュ است — シ با ュ کوچک. خوانشش «شو» است.',
      f2HintFa: 'シュ فشرده — シユ «شی‌یو» جدا.',
      f3ExplainFa: 'シュ = «شو» — シ + ュ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-20-yoon-shu-cho-card-kata-shu',
  },
  {
    id: 'ex-kxp-ky2-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-sho',
    assessesConcepts: ['kata-sho'],
    difficulty: 1,
    promptFa: 'کانای «شُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ショ',
      },
      {
        id: 'b',
        label: 'シヨ',
      },
      {
        id: 'c',
        label: 'シュ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این シヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این シュ است — کانای دیگری از همین بسته با خوانشِ «شو».',
    },
    feedback: {
      f1Fa: 'کانای «شُ» این نیست — シ با ョ کوچک.',
      f2HintFa: 'ショ فشرده — シヨ «شی‌یُ» جدا.',
      f3ExplainFa: '«شُ» = ショ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-20-yoon-shu-cho-card-kata-sho',
  },
  {
    id: 'ex-kxp-ky2-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-cha',
    assessesConcepts: ['kata-cha'],
    difficulty: 2,
    promptFa: 'کانای «چا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'チャ',
      },
      {
        id: 'b',
        label: 'チヤ',
      },
      {
        id: 'c',
        label: 'シュ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این チヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این シュ است — کانای دیگری از همین بسته با خوانشِ «شو».',
    },
    feedback: {
      f1Fa: 'کانای «چا» این نیست — チ با ャ کوچک.',
      f2HintFa: 'チャ فشرده — チヤ «چی‌یا» جدا.',
      f3ExplainFa: '«چا» = チャ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-20-yoon-shu-cho-card-kata-cha',
  },
  {
    id: 'ex-kxp-ky2-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky2-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: شکلات',
    promptJa: 'チョコ',
    promptJaReading: 'چُوکُ',
    options: [
      {
        id: 'a',
        label: '«چُوکُ»',
      },
      {
        id: 'b',
        label: '«چی‌یُوکُ»',
      },
      {
        id: 'c',
        label: '«چُوکُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ョ کوچک فشرده است — «چُ»، نه «چی‌یُ».',
      c: '「コ」 = «کُ» کوتاه — کشش ندارد.',
    },
    feedback: {
      f1Fa: '«چُوکُ» — واژه‌ی شکلات.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'チョコ = «چُوکُ» (شکلات).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky2-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky2-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: نوشیدنی داغ',
    promptJa: 'チャイ',
    promptJaReading: 'چای',
    options: [
      {
        id: 'a',
        label: '«چای»',
      },
      {
        id: 'b',
        label: '«چی‌ای»',
      },
      {
        id: 'c',
        label: '«چاا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ャ کوچک فشرده است — «چا»، نه «چی‌ا».',
      c: '「イ」 یکی است — کشش ندارد.',
    },
    feedback: {
      f1Fa: '«چای» — واژه‌ی چای.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'チャイ = «چای» (چای).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky3-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-chu',
    assessesConcepts: ['kata-chu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'チュ',
    options: [
      {
        id: 'a',
        label: '«چو»',
      },
      {
        id: 'b',
        label: '«چییو»',
      },
      {
        id: 'c',
        label: '«چُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ جدا (۲ مورا) است — チユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.',
      c: 'این خوانشِ チョ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این チュ است — チ با ュ کوچک. خوانشش «چو» است.',
      f2HintFa: 'チュ فشرده — チユ «چی‌یو» جدا.',
      f3ExplainFa: 'チュ = «چو» — チ + ュ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-21-yoon-nya-card-kata-chu',
  },
  {
    id: 'ex-kxp-ky3-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-cho',
    assessesConcepts: ['kata-cho'],
    difficulty: 1,
    promptFa: 'کانای «چُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'チョ',
      },
      {
        id: 'b',
        label: 'チヨ',
      },
      {
        id: 'c',
        label: 'チュ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این チヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این チュ است — کانای دیگری از همین بسته با خوانشِ «چو».',
    },
    feedback: {
      f1Fa: 'کانای «چُ» این نیست — チ با ョ کوچک.',
      f2HintFa: 'チョ فشرده — チヨ «چی‌یُ» جدا.',
      f3ExplainFa: '«چُ» = チョ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-21-yoon-nya-card-kata-cho',
  },
  {
    id: 'ex-kxp-ky3-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-nya',
    assessesConcepts: ['kata-nya'],
    difficulty: 2,
    promptFa: 'کانای «نیا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ニャ',
      },
      {
        id: 'b',
        label: 'ニヤ',
      },
      {
        id: 'c',
        label: 'チュ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ニヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این チュ است — کانای دیگری از همین بسته با خوانشِ «چو».',
    },
    feedback: {
      f1Fa: 'کانای «نیا» این نیست — ニ با ャ کوچک.',
      f2HintFa: 'ニャ فشرده — ニヤ «نی‌یا» جدا.',
      f3ExplainFa: '«نیا» = ニャ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-21-yoon-nya-card-kata-nya',
  },
  {
    id: 'ex-kxp-ky3-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky3-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: لاله',
    promptJa: 'チューリップ',
    promptJaReading: 'چُوو‌روو‌ری‌پ‌پُ',
    options: [
      {
        id: 'a',
        label: '«چُوو‌روو‌ری‌پ‌پُ»',
      },
      {
        id: 'b',
        label: '«چی‌یُوو‌روو‌ری‌پ‌پُ»',
      },
      {
        id: 'c',
        label: '«چُوو‌روو‌ری‌پ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ュ کوچک فشرده است — «چُو»، نه «چی‌یو».',
      c: 'تلفظِ حقیقی با پیچِ «ر» دوم است — «ری» هم شنیده می‌شود.',
    },
    feedback: {
      f1Fa: '«چُوو‌روو‌ری‌پ‌پُ» — واژه‌ی لاله.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'チューリップ = «چُوو‌روو‌ری‌پ‌پُ» (لاله).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky3-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky3-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: خبر',
    promptJa: 'ニュース',
    promptJaReading: 'نیوسُ',
    options: [
      {
        id: 'a',
        label: '«نیوسُ»',
      },
      {
        id: 'b',
        label: '«نی‌یوسُ»',
      },
      {
        id: 'c',
        label: '«نیوسُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ュ کوچک فشرده است — «نیو»، نه «نی‌یو».',
      c: '「ス」 = «سو» کوتاه — کشش ندارد.',
    },
    feedback: {
      f1Fa: '«نیوسُ» — واژه‌ی خبر.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ニュース = «نیوسُ» (خبر).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky4-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-nyu',
    assessesConcepts: ['kata-nyu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ニュ',
    options: [
      {
        id: 'a',
        label: '«نیو»',
      },
      {
        id: 'b',
        label: '«نییو»',
      },
      {
        id: 'c',
        label: '«نیُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این خوانشِ جدا (۲ مورا) است — ニユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.',
      c: 'این خوانشِ ニョ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ニュ است — ニ با ュ کوچک. خوانشش «نیو» است.',
      f2HintFa: 'ニュ فشرده — ニユ «نی‌یو» جدا.',
      f3ExplainFa: 'ニュ = «نیو» — ニ + ュ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-22-yoon-hya-card-kata-nyu',
  },
  {
    id: 'ex-kxp-ky4-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-nyo',
    assessesConcepts: ['kata-nyo'],
    difficulty: 1,
    promptFa: 'کانای «نیُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ニョ',
      },
      {
        id: 'b',
        label: 'ニヨ',
      },
      {
        id: 'c',
        label: 'ニュ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ニヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این ニュ است — کانای دیگری از همین بسته با خوانشِ «نیو».',
    },
    feedback: {
      f1Fa: 'کانای «نیُ» این نیست — ニ با ョ کوچک.',
      f2HintFa: 'ニョ فشرده — ニヨ «نی‌یُ» جدا.',
      f3ExplainFa: '«نیُ» = ニョ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-22-yoon-hya-card-kata-nyo',
  },
  {
    id: 'ex-kxp-ky4-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-hya',
    assessesConcepts: ['kata-hya'],
    difficulty: 2,
    promptFa: 'کانای «هیا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ヒャ',
      },
      {
        id: 'b',
        label: 'ヒヤ',
      },
      {
        id: 'c',
        label: 'ニュ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این ヒヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.',
      c: 'این ニュ است — کانای دیگری از همین بسته با خوانشِ «نیو».',
    },
    feedback: {
      f1Fa: 'کانای «هیا» این نیست — ヒ با ャ کوچک.',
      f2HintFa: 'ヒャ فشرده — ヒヤ «هی‌یا» جدا.',
      f3ExplainFa: '«هیا» = ヒャ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-22-yoon-hya-card-kata-hya',
  },
  {
    id: 'ex-kxp-ky4-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky4-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: پلنگ',
    promptJa: 'ヒョウ',
    promptJaReading: 'هیُو',
    options: [
      {
        id: 'a',
        label: '«هیُو»',
      },
      {
        id: 'b',
        label: '«هی‌یُو»',
      },
      {
        id: 'c',
        label: '«هیوو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ョ کوچک فشرده است — «هیُ»، نه «هی‌یُ».',
      c: 'ョ نه ユ — «هیُو»، نه «هیوو».',
    },
    feedback: {
      f1Fa: '«هیُو» — واژه‌ی پلنگ.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ヒョウ = «هیُو» (پلنگ).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky4-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky4-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کوله‌پشتی',
    promptJa: 'リュック',
    promptJaReading: 'ریووک‌کُ',
    options: [
      {
        id: 'a',
        label: '«ریووک‌کُ»',
      },
      {
        id: 'b',
        label: '«ری‌یووک‌کُ»',
      },
      {
        id: 'c',
        label: '«ریووکُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ュ کوچک فشرده است — «ریو»، نه «ری‌یو».',
      c: '「ク」 = «کُ» کوتاه — کشش ندارد.',
    },
    feedback: {
      f1Fa: '«ریووک‌کُ» — واژه‌ی کوله‌پشتی.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'リュック = «ریووک‌کُ» (کوله‌پشتی).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky5-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-mya',
    assessesConcepts: ['kata-mya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ミャ',
    options: [
      {
        id: 'a',
        label: '«میا»',
      },
      {
        id: 'b',
        label: '«مییا»',
      },
      {
        id: 'c',
        label: '«میو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'دو کانای بزرگ ミ+ヤ دو ضربه است — ミャ فشرده یک ضربه است.',
      c: 'این ミュ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این ミャ است — ミ با ャ کوچک. خوانشش «میا» است — یک مورا.',
      f2HintFa: 'ャ کوچک فشرده می‌کند: ミ+ヤ «می‌یا» (۲ ضربه) — ミャ «میا» (۱ ضربه).',
      f3ExplainFa: 'ミャ = «میا» — ミ + ャ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-23-yoon-mya-rya-card-kata-mya',
  },
  {
    id: 'ex-kxp-ky5-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-rya',
    assessesConcepts: ['kata-rya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'リャ',
    options: [
      {
        id: 'a',
        label: '«ریا»',
      },
      {
        id: 'b',
        label: '«رییا»',
      },
      {
        id: 'c',
        label: '«ریو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'リ+ヤ بزرگ دو ضربه است — リャ فشرده یک ضربه است.',
      c: 'این リュ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'این リャ است — リ با ャ کوچک. خوانشش «ریا» است — یک مورا.',
      f2HintFa: 'ャ کوچک فشرده می‌کند: リ+ヤ «ری‌یا» — リャ «ریا».',
      f3ExplainFa: 'リャ = «ریا» — リ + ャ کوچک (یک مورا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-23-yoon-mya-rya-card-kata-rya',
  },
  {
    id: 'ex-kxp-ky5-rcl-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-myu',
    assessesConcepts: ['kata-myu'],
    difficulty: 2,
    promptFa: 'کانای «میو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ミュ',
      },
      {
        id: 'b',
        label: 'ミユ',
      },
      {
        id: 'c',
        label: 'ミャ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ミ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.',
      c: 'این ミャ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'کانای «میو» این نیست — ユ بزرگ جدا آمده.',
      f2HintFa: 'ミ+ュ «می‌یو» دو ضربه — ミュ «میو» یک ضربه.',
      f3ExplainFa: '«میو» = ミュ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-23-yoon-mya-rya-card-kata-myu',
  },
  {
    id: 'ex-kxp-ky5-rcl-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-myo',
    assessesConcepts: ['kata-myo'],
    difficulty: 2,
    promptFa: 'کانای «میُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ミョ',
      },
      {
        id: 'b',
        label: 'ミヨ',
      },
      {
        id: 'c',
        label: 'ミュ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ミ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.',
      c: 'این ミュ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'کانای «میُ» این نیست — ヨ بزرگ جدا آمده.',
      f2HintFa: 'ミ+ョ «می‌یُ» دو ضربه — ミョ «میُ» یک ضربه.',
      f3ExplainFa: '«میُ» = ミョ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-23-yoon-mya-rya-card-kata-myo',
  },
  {
    id: 'ex-kxp-ky5-rcl-3',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ryu',
    assessesConcepts: ['kata-ryu'],
    difficulty: 2,
    promptFa: 'کانای «ریو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'リュ',
      },
      {
        id: 'b',
        label: 'リユ',
      },
      {
        id: 'c',
        label: 'リャ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'リ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.',
      c: 'این リャ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'کانای «ریو» این نیست — ユ بزرگ جدا آمده.',
      f2HintFa: 'リ+ュ «ری‌یو» دو ضربه — リュ «ریو» یک ضربه.',
      f3ExplainFa: '«ریو» = リュ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu',
  },
  {
    id: 'ex-kxp-ky5-rcl-4',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ryo',
    assessesConcepts: ['kata-ryo'],
    difficulty: 2,
    promptFa: 'کانای «ریُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'リョ',
      },
      {
        id: 'b',
        label: 'リヨ',
      },
      {
        id: 'c',
        label: 'リュ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'リ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.',
      c: 'این リュ است — کانای دیگری از همین بسته.',
    },
    feedback: {
      f1Fa: 'کانای «ریُ» این نیست — ヨ بزرگ جدا آمده.',
      f2HintFa: 'リ+ョ «ری‌یُ» دو ضربه — リョ «ریُ» یک ضربه.',
      f3ExplainFa: '«ریُ» = リョ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo',
  },
  {
    id: 'ex-kxp-ky5-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky5-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: میانمار',
    promptJa: 'ミャンマー',
    promptJaReading: 'میان‌ما',
    options: [
      {
        id: 'a',
        label: '«میان‌ما»',
      },
      {
        id: 'b',
        label: '«می‌یان‌ما»',
      },
      {
        id: 'c',
        label: '«میان‌مَ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ミャ» فشرده است («میا») — «می‌یان» دو ضربه دارد؛ واژه سه ضربه.',
      c: 'کششِ پایانی «ما» دراز است — ミャンマー با ー تمام می‌شود.',
    },
    feedback: {
      f1Fa: '«میان‌ما» — واژهٔ میانمار — همان نمونهٔ بالای ایستگاه.',
      f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ミ+ャ+ン+マ+ー — «میا・ن・ما(کشش)» سه ضربه.',
      f3ExplainFa: 'ミャンマー = «میان‌ما» (میانمار).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-23-yoon-mya-rya-apply',
  },
  {
    id: 'ex-kxp-ky5-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'ky5-row',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'リャド',
    promptJaReading: 'ریادُ',
    options: [
      {
        id: 'a',
        label: 'リャド',
      },
      {
        id: 'b',
        label: 'リヤド',
      },
      {
        id: 'c',
        label: 'リョド',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「リヤド» ヤ بزرگ جدا آمده — دو ضربه؛ شنیده‌شده فشرده بود.',
      c: '「リョド» ョ است، نه ャ — «ریُ»، نه «ریا»؛ شنیده‌شده リャド بود.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-ky5-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'ky5-row',
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: موزه',
    promptJa: 'ミュージアム',
    promptJaReading: 'میوو‌جی‌آمو',
    options: [
      {
        id: 'a',
        label: '«میوو‌جی‌آمو»',
      },
      {
        id: 'b',
        label: '«می‌یو‌جی‌آمو»',
      },
      {
        id: 'c',
        label: '«میوو‌جی‌آمُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ミュ」 فشرده است («میو») — «می‌یو» دو ضربه، نه یک.',
      c: 'پایان واژه ム «مو» کوتاه است — «آمُو» نیست؛ «میوو‌جی‌آمو».',
    },
    feedback: {
      f1Fa: '«میوو‌جی‌آمو» — واژهٔ موزه.',
      f2HintFa: 'مورا به مورا: ミ・ュ・ー・ジ・ア・ム — «میو(کشش)・جی・آ・مو» پنج ضربه.',
      f3ExplainFa: 'ミュージアム = «میوو‌جی‌آمو» (موزه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-kf-warm-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-wa',
    assessesConcepts: ['kata-wa'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ワ',
    options: [
      {
        id: 'a',
        label: '«وا»',
      },
      {
        id: 'b',
        label: '«فو»',
      },
      {
        id: 'c',
        label: '«کو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「フ» است — با «ワ» اشتباه‌پذیر است؛ درستش «فو».',
      c: '「ク» صدای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ワ» است — وا با پا (ワ)؛ عضو ردیف وا. قاطی‌پذیرِ رایجش «フ» است.',
      f2HintFa: 'ワ تا پایین ادامه دارد؛ フ نیمه‌کاره می‌ماند. همین نشانه، «ワ» را از «フ» جدا می‌کند.',
      f3ExplainFa: '「ワ」 = «وا» — عضو ردیفِ わ در کاتاکانا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-kf-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-wo',
    assessesConcepts: ['kata-wo'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ラ',
      },
      {
        id: 'b',
        label: 'ン',
      },
      {
        id: 'c',
        label: 'ヲ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ラ» صدای «را» است — شنیده‌شده «اُ» بود.',
      b: '«ン» صدای «ن» است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.',
      f3ExplainFa: '「ヲ」 با خوانش «اُ» خوانده می‌شود (رومی‌جی: wo) — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-kf-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان',
    promptJa: 'ファイル',
    promptJaReading: 'فایل',
    options: [
      {
        id: 'a',
        label: '«فایری»',
      },
      {
        id: 'b',
        label: '«فایل»',
      },
      {
        id: 'c',
        label: '«هایرو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「ル» را با 「リ» اشتباه گرفتی — آخرِ واژه «ru» است: فایل.',
      c: 'شکل 「フ» است نه 「ヘ» — «فـ» بخوان، نه «هـ».',
    },
    feedback: {
      f1Fa: '「ファ» را یک ضربه بخوان: «فا» — بعد 「イ» و 「ル».',
      f2HintFa: 'کانا به کانا بخوان: «فا»…',
      f3ExplainFa: '「ファイル» = «فایل» — ファ یک ضربه است (ترکیب خارجی).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-kf-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'ファイル',
    promptJaReading: 'فایل (فایل)',
    options: [
      {
        id: 'a',
        label: 'フアイル',
      },
      {
        id: 'b',
        label: 'ファイル',
      },
      {
        id: 'c',
        label: 'ヴァイル',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「ア» بزرگ یعنی جدا — فُو/آ/ی/رُ (۴ ضربه). شنیده‌شده فشرده بود: ファ یک ضربه.',
      c: 'با «وُ» شروع شد (ヴァ — همان درس)؛ واژهٔ شنیده‌شده با «فُ» است (ファ).',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kx1-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kx1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — از تابلوی کافه: امروز',
    promptJa: 'きょう',
    promptJaReading: 'کیُو',
    options: [
      {
        id: 'a',
        label: '«کیُو»',
      },
      {
        id: 'b',
        label: '«کی‌یُو»',
      },
      {
        id: 'c',
        label: '«کیوو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ょ کوچک فشرده است — «کیُ».',
      c: 'ょ نه ゅ — «کیُو»، نه «کیوو».',
    },
    feedback: {
      f1Fa: '«کیُو» — واژه‌ی امروز.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'きょう = «کیُو» (امروز).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-25-reading-board',
  },
  {
    id: 'ex-kxp-kx1-dec-5',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kx1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — از تابلوی کافه: پاندا',
    promptJa: 'ぱんだ',
    promptJaReading: 'پاندا',
    options: [
      {
        id: 'a',
        label: '«پاندا»',
      },
      {
        id: 'b',
        label: '«هاندا»',
      },
      {
        id: 'c',
        label: '«باندا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぱ」 دایرهٔ ゜ دارد («پا»)، نه «ها».',
      c: '「ぱ」 دایرهٔ ゜ دارد («پا»)، نه «با».',
    },
    feedback: {
      f1Fa: '«پاندا» — واژه‌ی پاندا.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'ぱんだ = «پاندا» (پاندا).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-25-reading-board',
  },
  {
    id: 'ex-kxp-kx1-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kx1-row',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — از تابلوی خیابان: دوچرخه',
    promptJa: 'じてんしゃ',
    promptJaReading: 'جیتن‌شا',
    options: [
      {
        id: 'a',
        label: '«جیتن‌شا»',
      },
      {
        id: 'b',
        label: '«جیتن‌شی‌یا»',
      },
      {
        id: 'c',
        label: '«دِنشا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「しゃ» فشرده است — جدا کردن آن («شی‌یا») غلط املایی این واژه است.',
      c: '«دِنشا» یعنی قطار — واژهٔ دیگری از تابلوهای ایستگاه.',
    },
    feedback: {
      f1Fa: 'به ゃ کوچک دقت کن — به て می‌چسبد و یک مورا می‌سازد.',
      f2HintFa: 'چهار مورا: جی — تِن — شا.',
      f3ExplainFa: 'じてんしゃ = «جیتن‌شا» (دوچرخه).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kxp-25-reading-board',
  },
  {
    id: 'ex-kxp-kx1-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kx1-row',
    difficulty: 3,
    promptFa: 'این واژه را بخوان — از تابلوی آموزش: دانشگاه',
    promptJa: 'だいがく',
    promptJaReading: 'دایگاکو',
    options: [
      {
        id: 'a',
        label: '«دایگاکو»',
      },
      {
        id: 'b',
        label: '«たいがく»',
      },
      {
        id: 'c',
        label: '«だいかく»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「だ」 واک‌دار است («دا»)، نه «تا».',
      c: '「か」 = «کا»، نه «کاا».',
    },
    feedback: {
      f1Fa: '«دایگاکو» — واژه‌ی دانشگاه.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'だいがく = «دایگاکو» (دانشگاه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kx1-dec-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kx1-row',
    difficulty: 3,
    promptFa: 'این واژهٔ کاتاکانا را بخوان و معنی درستش را انتخاب کن.',
    promptJa: 'シュークリーム',
    promptJaReading: 'شووکورییمو',
    options: [
      {
        id: 'a',
        label: '«شووکورییمو»',
      },
      {
        id: 'b',
        label: '«シユークリーム»',
      },
      {
        id: 'c',
        label: '«シュークリム»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ュ کوچک فشرده است — «شوو».',
      c: '「ム」 = «مُ» — کشش ندارد.',
    },
    feedback: {
      f1Fa: 'به کشیده‌بودن واکه‌ها و ترتیب کاناها دقت کن.',
      f2HintFa: 'این واژه نام یک شیرینی خامه‌ای است؛ ー کشش واکه را نشان می‌دهد.',
      f3ExplainFa: 'シュークリーム (shuukurīmu) نام شیرینی خامه‌ای ژاپنی است؛ «نان خامه‌ای» یا کرم‌پف.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-kx1-dec-6',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kx1-row',
    difficulty: 3,
    promptFa: 'این واژه را بخوان — از تابلوی آموزش: درسِ زبان ژاپنی',
    promptJa: 'にほんごの べんきょう',
    promptJaReading: 'نی‌هون‌گو نو بِن‌کیُو',
    options: [
      {
        id: 'a',
        label: '«نی‌هون‌گو نو بِن‌کیُو»',
      },
      {
        id: 'b',
        label: '«にほんごの べんきよう»',
      },
      {
        id: 'c',
        label: '«にほんごの べんきよ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ょ کوچک فشرده است — «بِن‌کیُ»، نه «بِن‌کی‌یُ».',
      c: 'ょう کشیده است — «بِن‌کیُو» کامل، نه «بِن‌کی‌یُ».',
    },
    feedback: {
      f1Fa: '«نی‌هون‌گو نو بِن‌کیُو» — واژه‌ی درسِ زبان ژاپنی.',
      f2HintFa: 'کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.',
      f3ExplainFa: 'にほんごの べんきょう = «نی‌هون‌گو نو بِن‌کیُو» (درسِ زبان ژاپنی).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-19-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: در (برچسب «درِ خودکار»)',
    promptJa: 'ドア',
    promptJaReading: 'دُوا',
    options: [
      {
        id: 'a',
        label: '««تُوا»»',
      },
      {
        id: 'b',
        label: '«دُوا»',
      },
      {
        id: 'c',
        label: '««دُه‌آ»»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'ド = ト+゛.',
      c: 'ド = ト+゛.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «ドア» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «دُو…» شروع می‌شود.',
      f3ExplainFa: '«ドア» = «دُوا» (در (برچسب «درِ خودکار»)).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-19-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: آبمیوه',
    promptJa: 'ジュース',
    promptJaReading: 'جووس',
    options: [
      {
        id: 'a',
        label: '««جووسه»»',
      },
      {
        id: 'b',
        label: '««یووسِه»»',
      },
      {
        id: 'c',
        label: '«جووس»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'ジュ = ج + ゥ کوچک.',
      b: 'ジュ = ج + ゥ کوچک.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «ジュース» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «جوو…» شروع می‌شود.',
      f3ExplainFa: '«ジュース» = «جووس» (آبمیوه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-19-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: ساندویچ',
    promptJa: 'サンドイッチ',
    promptJaReading: 'سان‌دُیچّی',
    options: [
      {
        id: 'a',
        label: '«سان‌دُیچّی»',
      },
      {
        id: 'b',
        label: '««سان‌دوایچی»»',
      },
      {
        id: 'c',
        label: '««سان‌جیچی»»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ッ بست می‌سازد و チ «چی» است.',
      c: 'ッ بست می‌سازد و チ «چی» است.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «サンドイッチ» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «سان…» شروع می‌شود.',
      f3ExplainFa: '«サンドイッチ» = «سان‌دُیچّی» (ساندویچ).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-asm-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'کدام واژه یعنی «خودکار»؟',
    options: [
      {
        id: 'a',
        label: 'ボルペン',
      },
      {
        id: 'b',
        label: 'ボールペン',
      },
      {
        id: 'c',
        label: 'ボールペーン',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کشش «او» (ー) جا افتاده.',
      c: 'پایان «ن» است، کشش ندارد.',
    },
    feedback: {
      f1Fa: 'کشش اول را ببین.',
      f2HintFa: 'بوو-رِن؟ نه: بوو-لو-پِ-ن.',
      f3ExplainFa: '「ボールペン» = خودکار — یک ー فقط بعد از ボー.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: آبمیوه',
    promptJa: 'ジュース',
    promptJaReading: 'جووس',
    options: [
      {
        id: 'a',
        label: '«جوس»',
      },
      {
        id: 'b',
        label: '«جووسو»',
      },
      {
        id: 'c',
        label: '«جووس»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کششِ «اُو» جا افتاده.',
      b: '«و»ی اضافه ندارد — «جووس».',
    },
    feedback: {
      f1Fa: '「ー» = کششِ «اُو» — «جووس».',
      f2HintFa: 'کانا به کانا بخوان: «ج»…',
      f3ExplainFa: '«ジュース» = «جووس» (آب‌میوه) — سه مورا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: خودکار',
    promptJa: 'ボールペン',
    promptJaReading: 'بوولپِن',
    options: [
      {
        id: 'a',
        label: '«بوولپِن»',
      },
      {
        id: 'b',
        label: '«بوروپِن»',
      },
      {
        id: 'c',
        label: '«پوروپِن»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ー» کشش است، نه «رو».',
      c: '「ボ» = «بُ» — ゛ را ببین.',
    },
    feedback: {
      f1Fa: '「ボ» = «بُ» و 「ー» فقط در «بوو» است.',
      f2HintFa: 'کانا به کانا بخوان: «ب»…',
      f3ExplainFa: '«ボールペン» = «بوولپِن» (خودکار) — کشش فقط در «بوو».',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-dec-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: رایانه',
    promptJa: 'コンピューター',
    promptJaReading: 'کُمپیووتاا',
    options: [
      {
        id: 'a',
        label: '«کُمپیوتاا»',
      },
      {
        id: 'b',
        label: '«کُمپیووتاا»',
      },
      {
        id: 'c',
        label: '«گُمپیووتاا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「ュ» کوچک جا افتاده — «کُمپیووتاا».',
      c: '「コ» = «ک»، نه «گ».',
    },
    feedback: {
      f1Fa: '「ュ» کوچک در «پیوو» است — کُم+پیوو+تاا؛ 「ン» قبل از «پ» مثل «م» خوانده می‌شود.',
      f2HintFa: 'کانا به کانا بخوان: «ک»…',
      f3ExplainFa: '«コンピューター» = «کُمپیووتاا» (رایانه) — 「ン» قبل از «پ» مثل «م» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-lis-2',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'ジュース',
    promptJaReading: 'جووس (آب‌میوه)',
    options: [
      {
        id: 'a',
        label: 'ジュス',
      },
      {
        id: 'b',
        label: 'ジュース',
      },
      {
        id: 'c',
        label: 'ジュー',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'بدون کشش بود؛ واژهٔ شنیده‌شده کشیده است.',
      c: 'مورای آخر («سو») جا افتاده؛ واژهٔ شنیده‌شده سه موراست.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m2-word-door',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['kata-to', 'kata-a'],
    difficulty: 1,
    promptFa: 'این واژهٔ واقعی (وام‌واژه) چه معنایی دارد؟',
    promptJa: 'ドア',
    options: [
      {
        id: 'a',
        label: 'در',
      },
      {
        id: 'b',
        label: 'رادیو',
      },
      {
        id: 'c',
        label: 'صورتی',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'رادیو = ラジオ — با ラ شروع می‌شود.',
      c: 'صورتی = ピンク — با ピ شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'ド+ア — «دُوا».',
      f2HintFa: 'همان واژهٔ انگلیسی door که ژاپنی شده.',
      f3ExplainFa: 'ドア = در — واژهٔ میزبانِ کانای ド.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m2-word-radio',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['kata-ra', 'kata-shi', 'kata-o'],
    difficulty: 2,
    promptFa: 'این واژهٔ واقعی (وام‌واژه) چه معنایی دارد؟',
    promptJa: 'ラジオ',
    options: [
      {
        id: 'a',
        label: 'در',
      },
      {
        id: 'b',
        label: 'کارائوکه',
      },
      {
        id: 'c',
        label: 'رادیو',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'در = ドア — با ド شروع می‌شود.',
      b: 'کارائوکه = カラオケ — چهار کاناست.',
    },
    feedback: {
      f1Fa: 'ラ+ジ+オ — «راجیو».',
      f2HintFa: 'صدای موسیقی از دستگاهی که در ماشین است.',
      f3ExplainFa: 'ラジオ = رادیو — واژهٔ میزبانِ ジ.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m2-word-test',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['kata-te', 'kata-su', 'kata-to'],
    difficulty: 2,
    promptFa: 'این واژهٔ واقعی (وام‌واژه) چه معنایی دارد؟',
    promptJa: 'テスト',
    options: [
      {
        id: 'a',
        label: 'رادیو',
      },
      {
        id: 'b',
        label: 'آزمون',
      },
      {
        id: 'c',
        label: 'مغازهٔ اجاره',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'رادیو = ラジオ — با ラ شروع می‌شود.',
      c: 'مغازهٔ اجاره = レンタルショップ — با レ شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'テ+ス+ト — «تِسوتو».',
      f2HintFa: 'همان test انگلیسی — داخل کلاس‌های ژاپن.',
      f3ExplainFa: 'テスト = آزمون — واژهٔ میزبانِ ト.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m2-word-pasokon',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['kata-ha', 'kata-so', 'kata-ko', 'kata-n'],
    difficulty: 3,
    promptFa: 'این واژهٔ واقعی (وام‌واژه) چه معنایی دارد؟',
    promptJa: 'パソコン',
    options: [
      {
        id: 'a',
        label: 'رایانهٔ شخصی',
      },
      {
        id: 'b',
        label: 'گارسون (زن)',
      },
      {
        id: 'c',
        label: 'اندازه',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'گارسون (زن) = ウェイトレス — با ウ شروع می‌شود.',
      c: 'اندازه = サイズ — با サ شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'パ+ソ+コ+ン — «پاسُکُن».',
      f2HintFa: 'کوتاه‌شدهٔ personal computer.',
      f3ExplainFa: 'パソコン = رایانهٔ شخصی — واژهٔ میزبانِ ソ.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-20-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: شیر',
    promptJa: 'ぎゅうにゅう',
    promptJaReading: 'گیونیوو',
    options: [
      {
        id: 'a',
        label: '««گیونیو»»',
      },
      {
        id: 'b',
        label: '««کیونیوو»»',
      },
      {
        id: 'c',
        label: '«گیونیوو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'ぎ و ゅ و ー — فشرده و کشیده با هم.',
      b: 'ぎ و ゅ و ー — فشرده و کشیده با هم.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «ぎゅうにゅう» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «گیو…» شروع می‌شود.',
      f3ExplainFa: '«ぎゅうにゅう» = «گیونیوو» (شیر).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-20-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: رادیو-نوار',
    promptJa: 'ラジオカセット',
    promptJaReading: 'راجیو کاسِتّو',
    options: [
      {
        id: 'a',
        label: '«راجیو کاسِتّو»',
      },
      {
        id: 'b',
        label: '««راجو کاسِتّو»»',
      },
      {
        id: 'c',
        label: '««رادیو کاسه»»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'دو واژهٔ چسبیده را جدا نخوان.',
      c: 'دو واژهٔ چسبیده را جدا نخوان.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «ラジオカセット» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «راج…» شروع می‌شود.',
      f3ExplainFa: '«ラジオカセット» = «راجیو کاسِتّو» (رادیو-نوار).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-20-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: قطار',
    promptJa: 'でんしゃ',
    promptJaReading: 'دِنشا',
    options: [
      {
        id: 'a',
        label: '««تِنشا»»',
      },
      {
        id: 'b',
        label: '«دِنشا»',
      },
      {
        id: 'c',
        label: '«「دِنشما」»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'で = て+゛.',
      c: 'で = て+゛.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «でんしゃ» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «دِن…» شروع می‌شود.',
      f3ExplainFa: '«でんしゃ» = «دِنشا» (قطار).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-21-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-di',
    assessesConcepts: ['hira-di'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぢ',
    options: [
      {
        id: 'a',
        label: 'ニャ',
      },
      {
        id: 'b',
        label: '«شی»',
      },
      {
        id: 'c',
        label: '«جی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«جی» صدای کانای دیگری است.',
      b: '«شی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ぢ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ぢ» با خوانش «جی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-21-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-du',
    assessesConcepts: ['hira-du'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'づ',
    options: [
      {
        id: 'a',
        label: '«زو»',
      },
      {
        id: 'b',
        label: 'つ',
      },
      {
        id: 'c',
        label: '«تسو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«زو» صدای کانای دیگری است.',
      c: '«تسو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «づ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «づ» با خوانش «زو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ga',
    assessesConcepts: ['hira-ga'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'が',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«گا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«کا» صدای کانای دیگری است.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «が» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «が» با خوانش «گا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-za',
    assessesConcepts: ['hira-za'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ざ',
    options: [
      {
        id: 'a',
        label: '«زا»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«سا» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ざ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ざ» با خوانش «زا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-da',
    assessesConcepts: ['hira-da'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'だ',
    options: [
      {
        id: 'a',
        label: '«تا»',
      },
      {
        id: 'b',
        label: '«دا»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«تا» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «だ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «だ» با خوانش «دا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ba',
    assessesConcepts: ['hira-ba'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ば',
    options: [
      {
        id: 'a',
        label: '«ها»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«با»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ها» صدای کانای دیگری است.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ば» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ば» با خوانش «با» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-pa',
    assessesConcepts: ['hira-pa'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぱ',
    options: [
      {
        id: 'a',
        label: '«پا»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ها» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ぱ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ぱ» با خوانش «پا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-6',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ga',
    assessesConcepts: ['kata-ga'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ガ',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«گا»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«کا» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ガ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ガ» با خوانش «گا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-7',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-za',
    assessesConcepts: ['kata-za'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ザ',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«زا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«سا» صدای کانای دیگری است.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ザ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ザ» با خوانش «زا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-8',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ba',
    assessesConcepts: ['kata-ba'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'バ',
    options: [
      {
        id: 'a',
        label: '«با»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ها» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «バ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «バ» با خوانش «با» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-9',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-pa',
    assessesConcepts: ['kata-pa'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'パ',
    options: [
      {
        id: 'a',
        label: '«ها»',
      },
      {
        id: 'b',
        label: '«پا»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ها» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «パ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «パ» با خوانش «پا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-10',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-kya',
    assessesConcepts: ['hira-kya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'きゃ',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«کیا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«کی» صدای کانای دیگری است.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «きゃ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «きゃ» با خوانش «کیا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-11',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-sha',
    assessesConcepts: ['hira-sha'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'しゃ',
    options: [
      {
        id: 'a',
        label: '«شا»',
      },
      {
        id: 'b',
        label: '«شی»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«شی» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «しゃ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «しゃ» با خوانش «شا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-rec-12',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-cha',
    assessesConcepts: ['hira-cha'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ちゃ',
    options: [
      {
        id: 'a',
        label: '«چی»',
      },
      {
        id: 'b',
        label: '«چا»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«چی» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ちゃ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ちゃ» با خوانش «چا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-lis-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-nya',
    assessesConcepts: ['hira-nya'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-ni',
      },
      {
        id: 'b',
        label: 'にゃ',
      },
      {
        id: 'c',
        label: 'hira-a',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«hira-ni» صدای کانای دیگری است — شنیده‌شده «نیا» بود.',
      c: '«hira-a» صدای کانای دیگری است — شنیده‌شده «نیا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نیا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نیا» را جست‌وجو کن.',
      f3ExplainFa: '«にゃ» با خوانش «نیا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-lis-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-hya',
    assessesConcepts: ['hira-hya'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-hi',
      },
      {
        id: 'b',
        label: 'hira-a',
      },
      {
        id: 'c',
        label: 'ひゃ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«hira-hi» صدای کانای دیگری است — شنیده‌شده «هیا» بود.',
      b: '«hira-a» صدای کانای دیگری است — شنیده‌شده «هیا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هیا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هیا» را جست‌وجو کن.',
      f3ExplainFa: '«ひゃ» با خوانش «هیا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-lis-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-mya',
    assessesConcepts: ['hira-mya'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'みゃ',
      },
      {
        id: 'b',
        label: 'hira-mi',
      },
      {
        id: 'c',
        label: 'hira-a',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«hira-mi» صدای کانای دیگری است — شنیده‌شده «میا» بود.',
      c: '«hira-a» صدای کانای دیگری است — شنیده‌شده «میا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «میا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «میا» را جست‌وجو کن.',
      f3ExplainFa: '«みゃ» با خوانش «میا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-lis-4',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-rya',
    assessesConcepts: ['hira-rya'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-ri',
      },
      {
        id: 'b',
        label: 'りゃ',
      },
      {
        id: 'c',
        label: 'hira-a',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«hira-ri» صدای کانای دیگری است — شنیده‌شده «ریا» بود.',
      c: '«hira-a» صدای کانای دیگری است — شنیده‌شده «ریا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ریا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ریا» را جست‌وجو کن.',
      f3ExplainFa: '«りゃ» با خوانش «ریا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-lis-5',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-kya',
    assessesConcepts: ['kata-kya'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'kata-a',
      },
      {
        id: 'b',
        label: 'kata-i',
      },
      {
        id: 'c',
        label: 'キャ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«kata-a» صدای کانای دیگری است — شنیده‌شده «کیا» بود.',
      b: '«kata-i» صدای کانای دیگری است — شنیده‌شده «کیا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کیا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کیا» را جست‌وجو کن.',
      f3ExplainFa: '«キャ» با خوانش «کیا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kxp-27-lis-6',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-sha',
    assessesConcepts: ['kata-sha'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'シャ',
      },
      {
        id: 'b',
        label: 'kata-a',
      },
      {
        id: 'c',
        label: 'kata-i',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«kata-a» صدای کانای دیگری است — شنیده‌شده «شا» بود.',
      c: '«kata-i» صدای کانای دیگری است — شنیده‌شده «شا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «شا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شا» را جست‌وجو کن.',
      f3ExplainFa: '«シャ» با خوانش «شا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
];

export const KXP_MASTERY_EXERCISES: Exercise[] = [
  {
    id: 'ex-kxp-m1-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ji',
    assessesConcepts: ['kata-ji'],
    difficulty: 2,
    promptFa: 'این کانا چه صدایی دارد؟',
    promptJa: 'ジ',
    options: [
      {
        id: 'a',
        label: '«جی»',
      },
      {
        id: 'b',
        label: '«شی»',
      },
      {
        id: 'c',
        label: '«زو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「シ」 بی‌نشانه است و «شی» می‌دهد — شنیده‌شده واک‌دار بود.',
      c: '「ズ» = «زو» است — خوانشِ شنیده‌شده «جی» بود.',
    },
    feedback: {
      f1Fa: 'این ジ است — シ با دو خطِ راست‌بالا.',
      f2HintFa: 'シ «شی» (خط‌ها از راست می‌آیند) — ジ «جی» (゛)؛ ツ «تسو» از بالا می‌آید.',
      f3ExplainFa: 'ジ با خوانش «جی» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-kxp-m1-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-da',
    assessesConcepts: ['hira-da'],
    difficulty: 2,
    promptFa: 'این کانا چه صدایی دارد؟',
    promptJa: 'だ',
    options: [
      {
        id: 'a',
        label: '«دا»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«زا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「た」 بی‌نشانه است و «تا» می‌دهد — شنیده‌شده واک‌دار بود.',
      c: '「ざ」 = «زا» است — خوانشِ شنیده‌شده «دا» بود.',
    },
    feedback: {
      f1Fa: 'این だ است — た با دو خطِ راست‌بالا.',
      f2HintFa: 'た «تا» — だ «دا»؛ فرق ت/د همان ゛ است.',
      f3ExplainFa: 'だ با خوانش «دا» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-kxp-m2-1',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-pa',
    assessesConcepts: ['hira-pa'],
    difficulty: 2,
    promptFa: 'کانای «پا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ぱ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ば',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این は است — بی‌نشانه یا جدا؛ نشانه/اندازه را ببین.',
      c: 'این ば است — کانای دیگری با خوانشِ دیگر.',
    },
    feedback: {
      f1Fa: 'کانای «پا» این نیست — は با یک دایرهٔ کوچکِ راست‌بالا.',
      f2HintFa: 'سه‌گانه: は «وا/ها» · ば «با» (゛ دو خط) · ぱ «پا» (゜ دایره).',
      f3ExplainFa: '«پا» = ぱ.',
    },
    assessmentRole: 'mastery_M2',
  },
  {
    id: 'ex-kxp-m2-2',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-sho',
    assessesConcepts: ['kata-sho'],
    difficulty: 2,
    promptFa: 'کانای «شُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ショ',
      },
      {
        id: 'b',
        label: 'シヨ',
      },
      {
        id: 'c',
        label: 'チョ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این シヨ است — بی‌نشانه یا جدا؛ نشانه/اندازه را ببین.',
      c: 'این チョ است — کانای دیگری با خوانشِ دیگر.',
    },
    feedback: {
      f1Fa: 'کانای «شُ» این نیست — シ با ョ کوچک.',
      f2HintFa: 'ショ فشرده — シヨ «شی‌یُ» جدا.',
      f3ExplainFa: '«شُ» = ショ.',
    },
    assessmentRole: 'mastery_M2',
  },
  {
    id: 'ex-kxp-m3-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-full-system',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دانشجو',
    promptJa: 'がくせい',
    promptJaReading: 'گاکوسِی',
    options: [
      {
        id: 'a',
        label: '«گاکوسِی»',
      },
      {
        id: 'b',
        label: '«کاکوسِی»',
      },
      {
        id: 'c',
        label: '«گاکوسِیی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「が」 واک‌دار است («گا») — ゛ را ببین، نه «ک».',
      c: 'い پایانی کشیده نمی‌شود — せ+い = «سِی» کامل.',
    },
    feedback: {
      f1Fa: '«گاکوسِی» — واژه‌ی دانشجو.',
      f2HintFa: 'کانا به کانا بخوان.',
      f3ExplainFa: 'がくせい = «گاکوسِی» (دانشجو).',
    },
    assessmentRole: 'mastery_M3',
  },
  {
    id: 'ex-kxp-m3-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-full-system',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کمپ',
    promptJa: 'キャンプ',
    promptJaReading: 'کیان‌پُ',
    options: [
      {
        id: 'a',
        label: '«کیان‌پُ»',
      },
      {
        id: 'b',
        label: '«کی‌یان‌پُ»',
      },
      {
        id: 'c',
        label: '«کیان‌هُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「キャ» فشرده است — جدا کردن آن (کی‌یان) غلط املایی این واژه است.',
      c: '「パ」 دایرهٔ ゜ دارد («پُ»)، نه «هُ».',
    },
    feedback: {
      f1Fa: '«کیان‌پُ» — واژه‌ی کمپ.',
      f2HintFa: 'کانا به کانا بخوان.',
      f3ExplainFa: 'キャンプ = «کیان‌پُ» (کمپ).',
    },
    assessmentRole: 'mastery_M3',
  },
  {
    id: 'ex-kxp-m4-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-hyo',
    assessesConcepts: ['hira-hyo', 'hira-bi'],
    difficulty: 2,
    promptFa: 'این واژه را با دقت در اندازه‌ها بخوان — کدام خوانش درست است؟',
    promptJa: 'びょういん',
    options: [
      {
        id: 'a',
        label: '«بیُوین»',
      },
      {
        id: 'b',
        label: '«بی‌یُوین»',
      },
      {
        id: 'c',
        label: '«بیوین»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'よ بزرگ جدا است — «بی‌یُوین» آرایشگاه می‌شود، نه بیمارستان.',
      c: 'ょ کششِ یُو دارد — «بیُوین»، نه «بیوین».',
    },
    feedback: {
      f1Fa: '「びょういん» با ょ کوچک — «بیُوین» (بیمارستان).',
      f2HintFa: 'اندازه در ژاپنی معنا دارد — کانای کوچک را جدی بگیر.',
      f3ExplainFa: 'びょういん = «بیُوین» (بیمارستان)؛ びよういین = «بی‌یُوین» (آرایشگاه).',
    },
    assessmentRole: 'mastery_M4',
  },
  {
    id: 'ex-kxp-m4-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-pa',
    assessesConcepts: ['hira-pa'],
    difficulty: 2,
    promptFa: 'این کانا چه صدایی دارد؟ (به دایره و دو خط دقت کن)',
    promptJa: 'ぱ',
    options: [
      {
        id: 'a',
        label: '«پا»',
      },
      {
        id: 'b',
        label: '«با»',
      },
      {
        id: 'c',
        label: '«ها»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '゛ دو خط است — «با»؛ این دایرهٔ ゜ است.',
      c: 'بی‌نشانه «ها» می‌دهد — این ゜ دارد.',
    },
    feedback: {
      f1Fa: '「ぱ» دایرهٔ ゜ دارد — «پا».',
      f2HintFa: 'سه‌گانه: は «ها» · ば «با» · ぱ «پا».',
      f3ExplainFa: 'ぱ با خوانش «پا» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M4',
  },
  {
    id: 'ex-kxp-m5-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-full-system',
    difficulty: 2,
    promptFa: 'این واژه را بخوان؛ به نشانهٔ کوچک っ دقت کن.',
    promptJa: 'ざっし',
    promptJaReading: 'زَشّی',
    options: [
      {
        id: 'a',
        label: '«زَشّی»',
      },
      {
        id: 'b',
        label: '«زَش‌شی»',
      },
      {
        id: 'c',
        label: '«زَشّو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'در «زاشی» اثرِ っ حذف شده و همخوانِ し تشدید نمی‌شود.',
      c: 'آغاز واژه ざ با صدای «زَ» است، نه «دَ».',
    },
    feedback: {
      f1Fa: 'به نشانهٔ کوچک っ نگاه کن؛ آن را مثل یک کانای کامل با واکه نخوان.',
      f2HintFa: 'っ باعث می‌شود همخوانِ آغازِ کانای بعدی دوبرابر/مشدّد شنیده شود.',
      f3ExplainFa: 'ざっし = zasshi، یعنی «مجله». っ یک مورا می‌سازد و همخوانِ آغازِ し را تشدید می‌کند.',
    },
    assessmentRole: 'mastery_M5',
  },
  {
    id: 'ex-kxp-m5-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-full-system',
    difficulty: 2,
    promptFa: 'این واژه را بخوان؛ به کشیده‌شدن واکه در پایان دقت کن.',
    promptJa: 'きょう',
    promptJaReading: 'کیُو',
    options: [
      {
        id: 'a',
        label: '«کیُو»',
      },
      {
        id: 'b',
        label: '«کی‌یُو»',
      },
      {
        id: 'c',
        label: '«کیوو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「よ» را جدا خواندی — ょ کوچک به کی می‌چسبد؛ یک مورا است.',
      c: '«کیوو» خوانش きゅう است — ゅ کوچک است، نه よ.',
    },
    feedback: {
      f1Fa: 'به کانای کوچک بعد از کی نگاه کن: ょ یا ゆ؟',
      f2HintFa: 'واکهٔ پایانی با «یُ» کشیده می‌شود — کیُ + و.',
      f3ExplainFa: 'きょう = «کیُو» (امروز) — ょ کوچک + う کشیده.',
    },
    assessmentRole: 'mastery_M5',
  },
];
