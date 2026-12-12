/**
 * HANASO — Chapter 01 (kana foundation) exercise bank — THE 2026-12 REBUILD.
 *
 * Generated from the final authoring pack via scripts/generate_chapters.py.
 * The 71 future-form questions (dakuten/handakuten/yōon in prompt/options) moved
 * to kana-expansion-01 per review/future-form-question-routing.md; reading vessels
 * that leaked plus forms were replaced with base-only words (machine-validated).
 * Audio: kana-listening resolves the per-glyph kn-* asset at runtime; word-option
 * listening uses the hostword registry (honest absence when missing).
 */
import type { Exercise } from '../types';

export const KANA_EXERCISES: Exercise[] = [
  {
    id: 'ex-kana-h1-rec-hira-a',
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
      f1Fa: 'این «あ» است — A لاتین با یک قلاب؛ عضو ردیف آ.',
      f2HintFa: 'به شکل دقت کن: فقط یک پیچ/دایره دارد — گزینهٔ درست همین است.',
      f3ExplainFa: 'کانای あ در هیراگانا/کاتاکانا با خوانش «آ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-a',
  },
  {
    id: 'ex-kana-h1-rec-hira-i',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-i',
    assessesConcepts: ['hira-i'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'い',
    options: [
      {
        id: 'a',
        label: '«ای»',
      },
      {
        id: 'b',
        label: '«ری»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ری» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «い» است — دو «۱»، یکی خمیده؛ عضو ردیف آ. قاطی‌پذیرهایش را بعداً در مسیر می‌بینی — فعلاً همین شکل را در حافظه تازه کن.',
      f2HintFa: 'شکل را با یادسپارش بسنج: دو «۱»، یکی خمیده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای い در هیراگانا/کاتاکانا با خوانش «ای» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-i',
  },
  {
    id: 'ex-kana-h1-rec-hira-u',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-u',
    assessesConcepts: ['hira-u'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'う',
    options: [
      {
        id: 'a',
        label: '«را»',
      },
      {
        id: 'b',
        label: '«او»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «را» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «う» است — دهانِ بازِ تعجب؛ عضو ردیف آ. قاطی‌پذیرهایش را بعداً در مسیر می‌بینی — فعلاً همین شکل را در حافظه تازه کن.',
      f2HintFa: 'شکل را با یادسپارش بسنج: دهانِ بازِ تعجب — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای う در هیراگانا/کاتاکانا با خوانش «او» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-u',
  },
  {
    id: 'ex-kana-h1-rec-hira-e',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-e',
    assessesConcepts: ['hira-e'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'え',
    options: [
      {
        id: 'a',
        label: '«ای»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«اِ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «ای» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «え» است — عدد ۳ + خطِ تعجب؛ عضو ردیف آ.',
      f2HintFa: 'شکل را با یادسپارش بسنج: عدد ۳ + خطِ تعجب — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای え در هیراگانا/کاتاکانا با خوانش «اِ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-e',
  },
  {
    id: 'ex-kana-h1-rec-hira-o',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-o',
    assessesConcepts: ['hira-o'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'お',
    options: [
      {
        id: 'a',
        label: '«ای»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«اُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «ای» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «お» است — مثل あ، ولی دو گردی؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «あ» است.',
      f2HintFa: 'あ یک پیچ دارد، お دو گردی — شمارش کن و اشتباه نمی‌کنی. همین نشانه، «お» را از «あ» جدا می‌کند.',
      f3ExplainFa: 'کانای お در هیراگانا/کاتاکانا با خوانش «اُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-o',
  },
  {
    id: 'ex-kana-h1-rcl-hira-a',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-a',
    assessesConcepts: ['hira-a'],
    difficulty: 2,
    promptFa: 'کانای «آ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'お',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «آ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «お» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«آ» = あ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-a',
  },
  {
    id: 'ex-kana-h1-rcl-hira-i',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-i',
    assessesConcepts: ['hira-i'],
    difficulty: 2,
    promptFa: 'کانای «ای» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'え',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ای» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'دو خطِ موازیِ مورب، هر دو از راست‌بالا به چپِ پایین — شمارشِ خط‌ها را با هر گزینه چک کن.',
      f3ExplainFa: '«ای» = い.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-i',
  },
  {
    id: 'ex-kana-h1-rcl-hira-u',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-u',
    assessesConcepts: ['hira-u'],
    difficulty: 2,
    promptFa: 'کانای «او» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'お',
      },
      {
        id: 'b',
        label: 'う',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «او» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'دُمِ کوتاه و رو به راست دارد و کل شکل مثل «اُ» جمع می‌شود — به جهتِ دُم دقت کن.',
      f3ExplainFa: '«او» = う.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-u',
  },
  {
    id: 'ex-kana-h1-rcl-hira-e',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-e',
    assessesConcepts: ['hira-e'],
    difficulty: 2,
    promptFa: 'کانای «اِ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'え',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «اِ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «あ» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«اِ» = え.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-e',
  },
  {
    id: 'ex-kana-h1-rcl-hira-o',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-o',
    assessesConcepts: ['hira-o'],
    difficulty: 2,
    promptFa: 'کانای «اُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'お',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «اُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«اُ» = お.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-o',
  },
  {
    id: 'ex-kana-h1-lis-hira-a',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-a',
    assessesConcepts: ['hira-a'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'お',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«お» صدای «اُ» است — شنیده‌شده «آ» بود.',
      c: '«い» صدای «ای» است — شنیده‌شده «آ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «آ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «آ» را جست‌وجو کن.',
      f3ExplainFa: '«あ» با خوانش «آ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-a',
  },
  {
    id: 'ex-kana-h1-lis-hira-i',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-i',
    assessesConcepts: ['hira-i'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'え',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«え» صدای «اِ» است — شنیده‌شده «ای» بود.',
      c: '«あ» صدای «آ» است — شنیده‌شده «ای» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ای» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ای» را جست‌وجو کن.',
      f3ExplainFa: '«い» با خوانش «ای» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-i',
  },
  {
    id: 'ex-kana-h1-lis-hira-u',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-u',
    assessesConcepts: ['hira-u'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'お',
      },
      {
        id: 'b',
        label: 'う',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«お» صدای «اُ» است — شنیده‌شده «او» بود.',
      c: '«あ» صدای «آ» است — شنیده‌شده «او» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «او» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «او» را جست‌وجو کن.',
      f3ExplainFa: '«う» با خوانش «او» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-u',
  },
  {
    id: 'ex-kana-h1-lis-hira-e',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-e',
    assessesConcepts: ['hira-e'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'え',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«い» صدای «ای» است — شنیده‌شده «اِ» بود.',
      b: '«あ» صدای «آ» است — شنیده‌شده «اِ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اِ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اِ» را جست‌وجو کن.',
      f3ExplainFa: '«え» با خوانش «اِ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-e',
  },
  {
    id: 'ex-kana-h1-lis-hira-o',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-o',
    assessesConcepts: ['hira-o'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'お',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«い» صدای «ای» است — شنیده‌شده «اُ» بود.',
      b: '«あ» صدای «آ» است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.',
      f3ExplainFa: '«お» با خوانش «اُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-o',
  },
  {
    id: 'ex-kana-h2-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-a',
    assessesConcepts: ['hira-a'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'お',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«お» صدای «اُ» است — شنیده‌شده «آ» بود.',
      c: '«い» صدای «ای» است — شنیده‌شده «آ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «آ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «آ» را جست‌وجو کن.',
      f3ExplainFa: '«あ» با خوانش «آ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h2-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-i',
    assessesConcepts: ['hira-i'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'え',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«え» صدای «اِ» است — شنیده‌شده «ای» بود.',
      c: '«あ» صدای «آ» است — شنیده‌شده «ای» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ای» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ای» را جست‌وجو کن.',
      f3ExplainFa: '«い» با خوانش «ای» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h2-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-u',
    assessesConcepts: ['hira-u'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'う',
      },
      {
        id: 'b',
        label: 'お',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«お» صدای «اُ» است — شنیده‌شده «او» بود.',
      c: '«あ» صدای «آ» است — شنیده‌شده «او» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «او» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «او» را جست‌وجو کن.',
      f3ExplainFa: '«う» با خوانش «او» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h2-rec-hira-ka',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'か',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«کا»',
      },
      {
        id: 'c',
        label: '«کو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «کی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«کو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «か» است — K لاتین + یک ضربه؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: K لاتین + یک ضربه — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای か در هیراگانا/کاتاکانا با خوانش «کا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ka',
  },
  {
    id: 'ex-kana-h2-rec-hira-ki',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'き',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«کی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «کا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«سا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «き» است — شکلِ کلید؛ عضو ردیف کا. قاطی‌پذیرِ رایجش را بعداً در مسیر می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa:
        'نشانهٔ نوشتاری: چهار ضربه؛ دو خطِ افقی اول، بعد عمودی، بعد ضربهٔ خمیده — از چپ به راست، بالا به پایین. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای き در هیراگانا/کاتاکانا با خوانش «کی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ki',
  },
  {
    id: 'ex-kana-h2-rec-hira-ku',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ku',
    assessesConcepts: ['hira-ku'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'く',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«هه»',
      },
      {
        id: 'c',
        label: '«کو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «کا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«هه» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «く» است — منقارِ بازِ پرنده؛ عضو ردیف کا. قاطی‌پذیرهایش را بعداً در مسیر می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa: 'شکل را با یادسپارش بسنج: منقارِ بازِ پرنده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای く در هیراگانا/کاتاکانا با خوانش «کو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ku',
  },
  {
    id: 'ex-kana-h2-rec-hira-ke',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ke',
    assessesConcepts: ['hira-ke'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'け',
    options: [
      {
        id: 'a',
        label: '«که»',
      },
      {
        id: 'b',
        label: '«کا»',
      },
      {
        id: 'c',
        label: '«کی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کا» صدای کانای دیگری است.',
      c: '«کی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «け» است — K + قلاب = که؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: K + قلاب = که — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای け در هیراگانا/کاتاکانا با خوانش «که» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ke',
  },
  {
    id: 'ex-kana-h2-rec-hira-ko',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ko',
    assessesConcepts: ['hira-ko'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'こ',
    options: [
      {
        id: 'a',
        label: '«کُ»',
      },
      {
        id: 'b',
        label: '«کا»',
      },
      {
        id: 'c',
        label: '«کی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کا» صدای کانای دیگری است.',
      c: '«کی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «こ» است — ۲ خوابیدهٔ کوچک؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ۲ خوابیدهٔ کوچک — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای こ در هیراگانا/کاتاکانا با خوانش «کُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ko',
  },
  {
    id: 'ex-kana-h2-rcl-hira-ka',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 2,
    promptFa: 'کانای «کا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'く',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «کا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'خطِ افقیِ دوم با خطِ عمودی قطع می‌شود — به نقطهٔ برخوردشان نگاه کن.',
      f3ExplainFa: '«کا» = か.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ka',
  },
  {
    id: 'ex-kana-h2-rcl-hira-ki',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 2,
    promptFa: 'کانای «کی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'き',
      },
      {
        id: 'c',
        label: 'か',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «کی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«کی» = き.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ki',
  },
  {
    id: 'ex-kana-h2-rcl-hira-ku',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ku',
    assessesConcepts: ['hira-ku'],
    difficulty: 2,
    promptFa: 'کانای «کو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'か',
      },
      {
        id: 'b',
        label: 'こ',
      },
      {
        id: 'c',
        label: 'く',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «کو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'یک قوسِ تنها و رو به پایین است — گزینه‌های چندضربه‌ای را حذف کن.',
      f3ExplainFa: '«کو» = く.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ku',
  },
  {
    id: 'ex-kana-h2-rcl-hira-ke',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ke',
    assessesConcepts: ['hira-ke'],
    difficulty: 2,
    promptFa: 'کانای «که» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'け',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «که» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «き» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«که» = け.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ke',
  },
  {
    id: 'ex-kana-h2-rcl-hira-ko',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ko',
    assessesConcepts: ['hira-ko'],
    difficulty: 2,
    promptFa: 'کانای «کُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'こ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «کُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«کُ» = こ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ko',
  },
  {
    id: 'ex-kana-h2-lis-hira-ka',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'く',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«き» صدای «کی» است — شنیده‌شده «کا» بود.',
      c: '«く» صدای «کو» است — شنیده‌شده «کا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کا» را جست‌وجو کن.',
      f3ExplainFa: '«か» با خوانش «کا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ka',
  },
  {
    id: 'ex-kana-h2-lis-hira-ki',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'き',
      },
      {
        id: 'c',
        label: 'か',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«い» صدای «ای» است — شنیده‌شده «کی» بود.',
      c: '«か» صدای «کا» است — شنیده‌شده «کی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کی» را جست‌وجو کن.',
      f3ExplainFa: '«き» با خوانش «کی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ki',
  },
  {
    id: 'ex-kana-h2-lis-hira-ku',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ku',
    assessesConcepts: ['hira-ku'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'か',
      },
      {
        id: 'b',
        label: 'こ',
      },
      {
        id: 'c',
        label: 'く',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«か» صدای «کا» است — شنیده‌شده «کو» بود.',
      b: '«こ» صدای «کُ» است — شنیده‌شده «کو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کو» را جست‌وجو کن.',
      f3ExplainFa: '«く» با خوانش «کو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ku',
  },
  {
    id: 'ex-kana-h2-lis-hira-ke',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ke',
    assessesConcepts: ['hira-ke'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'け',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«き» صدای «کی» است — شنیده‌شده «که» بود.',
      b: '«か» صدای «کا» است — شنیده‌شده «که» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «که» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «که» را جست‌وجو کن.',
      f3ExplainFa: '«け» با خوانش «که» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ke',
  },
  {
    id: 'ex-kana-h2-lis-hira-ko',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ko',
    assessesConcepts: ['hira-ko'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'こ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«き» صدای «کی» است — شنیده‌شده «کُ» بود.',
      b: '«か» صدای «کا» است — شنیده‌شده «کُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کُ» را جست‌وجو کن.',
      f3ExplainFa: '«こ» با خوانش «کُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ko',
  },
  {
    id: 'ex-kana-h3-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'く',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«き» صدای «کی» است — شنیده‌شده «کا» بود.',
      c: '«く» صدای «کو» است — شنیده‌شده «کا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کا» را جست‌وجو کن.',
      f3ExplainFa: '«か» با خوانش «کا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h3-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'け',
      },
      {
        id: 'c',
        label: 'か',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کِ» صدای کانای دیگری است — شنیده‌شده «کی» بود.',
      c: '«か» صدای «کا» است — شنیده‌شده «کی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کی» را جست‌وجو کن.',
      f3ExplainFa: '«き» با خوانش «کی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h3-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ku',
    assessesConcepts: ['hira-ku'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'か',
      },
      {
        id: 'b',
        label: 'こ',
      },
      {
        id: 'c',
        label: 'く',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«か» صدای «کا» است — شنیده‌شده «کو» بود.',
      b: '«こ» صدای «کُ» است — شنیده‌شده «کو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کو» را جست‌وجو کن.',
      f3ExplainFa: '«く» با خوانش «کو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h3-rec-hira-su',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'す',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«سو»',
      },
      {
        id: 'c',
        label: '«شی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «سا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«شی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «す» است — گردابِ سوپ؛ عضو ردیف سا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: گردابِ سوپ — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای す در هیراگانا/کاتاکانا با خوانش «سو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-su',
  },
  {
    id: 'ex-kana-h3-rec-hira-sa',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'さ',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«چی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «کی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«چی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «さ» است — چاکِ «س» روی کیک؛ عضو ردیف سا. قاطی‌پذیرِ رایجش «き» است.',
      f2HintFa:
        'نشانهٔ نوشتاری: سه ضربه: اول خطِ افقیِ جدا، بعد عمودی، آخر ضربهٔ ۴مانند — از بالا شروع کن. همین فرق را با «き» پیدا می‌کند.',
      f3ExplainFa: 'کانای さ در هیراگانا/کاتاکانا با خوانش «سا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-sa',
  },
  {
    id: 'ex-kana-h3-rec-hira-shi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-shi',
    assessesConcepts: ['hira-shi'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'し',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«تسو»',
      },
      {
        id: 'c',
        label: '«شی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «سا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«تسو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «し» است — قلابِ ماهیگیری به یک سمت؛ عضو ردیف سا. قاطی‌پذیرش را در ایستگاهِ بعدی می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa:
        'نشانهٔ نوشتاری: دو ضربه: اول خطِ عمودیِ صاف (از بالا به پایین)، بعد ضربهٔ خمیده. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای し در هیراگانا/کاتاکانا با خوانش «شی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-shi',
  },
  {
    id: 'ex-kana-h3-rec-hira-se',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-se',
    assessesConcepts: ['hira-se'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'せ',
    options: [
      {
        id: 'a',
        label: '«سِ»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«شی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«سا» صدای کانای دیگری است.',
      c: '«شی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «せ» است — پرده‌ای که باد بلند کرده؛ عضو ردیف سا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: پرده‌ای که باد بلند کرده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای せ در هیراگانا/کاتاکانا با خوانش «سِ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-se',
  },
  {
    id: 'ex-kana-h3-rec-hira-so',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-so',
    assessesConcepts: ['hira-so'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'そ',
    options: [
      {
        id: 'a',
        label: '«شی»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«سُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «شی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«سا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «そ» است — سوزن‌دوزی (زیگزاگ)؛ عضو ردیف سا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: سوزن‌دوزی (زیگزاگ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای そ در هیراگانا/کاتاکانا با خوانش «سُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-so',
  },
  {
    id: 'ex-kana-h3-rcl-hira-sa',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'کانای «سا» کدام است؟',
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
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «سا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«سا» = さ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-sa',
  },
  {
    id: 'ex-kana-h3-rcl-hira-shi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-shi',
    assessesConcepts: ['hira-shi'],
    difficulty: 2,
    promptFa: 'کانای «شی» کدام است؟',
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
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «شی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'یک خطِ تقریباً عمودی + یک قوسِ کوتاه — دو ضربه است، نه سه.',
      f3ExplainFa: '«شی» = し.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-shi',
  },
  {
    id: 'ex-kana-h3-rcl-hira-su',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su'],
    difficulty: 2,
    promptFa: 'کانای «سو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'し',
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
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «سو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «さ» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«سو» = す.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-su',
  },
  {
    id: 'ex-kana-h3-rcl-hira-se',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-se',
    assessesConcepts: ['hira-se'],
    difficulty: 2,
    promptFa: 'کانای «سه» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'せ',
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
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «سِ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«سِ» = せ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-se',
  },
  {
    id: 'ex-kana-h3-rcl-hira-so',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-so',
    assessesConcepts: ['hira-so'],
    difficulty: 2,
    promptFa: 'کانای «سُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'そ',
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
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «سُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«سُ» = そ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-so',
  },
  {
    id: 'ex-kana-h3-lis-hira-sa',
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
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-sa',
  },
  {
    id: 'ex-kana-h3-lis-hira-shi',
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
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-shi',
  },
  {
    id: 'ex-kana-h3-lis-hira-su',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'し',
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
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«し» صدای «شی» است — شنیده‌شده «سو» بود.',
      b: '«さ» صدای «سا» است — شنیده‌شده «سو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.',
      f3ExplainFa: '«す» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-su',
  },
  {
    id: 'ex-kana-h3-lis-hira-se',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-se',
    assessesConcepts: ['hira-se'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'せ',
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
      b: '«さ» صدای «سا» است — شنیده‌شده «سه» بود.',
      c: '«し» صدای «شی» است — شنیده‌شده «سه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سِ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سِ» را جست‌وجو کن.',
      f3ExplainFa: '«せ» با خوانش «سه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-se',
  },
  {
    id: 'ex-kana-h3-lis-hira-so',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-so',
    assessesConcepts: ['hira-so'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'そ',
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
      b: '«さ» صدای «سا» است — شنیده‌شده «سُ» بود.',
      c: '«し» صدای «شی» است — شنیده‌شده «سُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سُ» را جست‌وجو کن.',
      f3ExplainFa: '«そ» با خوانش «سُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-so',
  },
  {
    id: 'ex-kana-p1-rec-sa',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'さ',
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
        label: '«سُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کی» صدای き است — き دو خط افقی دارد، さ فقط یکی.',
      c: '«سُ» صدای そ است — خواهرِ さ در انتهای ردیف.',
    },
    feedback: {
      f1Fa: 'این «さ» است — چاکِ «س» روی کیک؛ عضو ردیف سا. قاطی‌پذیرِ رایجش «き» است.',
      f2HintFa:
        'نشانهٔ نوشتاری: سه ضربه: اول خطِ افقیِ جدا، بعد عمودی، آخر ضربهٔ ۴مانند — از بالا شروع کن. همین فرق را با «き» پیدا می‌کند.',
      f3ExplainFa: 'کانای さ با خوانش «سا» خوانده می‌شود — تیغهٔ خمیده با یک خطِ تیغه‌گیر.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-sa',
  },
  {
    id: 'ex-kana-p1-rec-o',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-o',
    assessesConcepts: ['hira-o'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'お',
    options: [
      {
        id: 'a',
        label: '«اُ»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«او»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«آ» صدای あ است — جفت شبیه お؛ あ پیچِ باز دارد، お دو گردی.',
      c: '«او» صدای う است — خواهرِ お در همان ردیف.',
    },
    feedback: {
      f1Fa: 'این «お» است — مثل あ، ولی دو گردی؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «あ» است.',
      f2HintFa: 'あ یک پیچ دارد، お دو گردی — شمارش کن و اشتباه نمی‌کنی. همین نشانه، «お» را از «あ» جدا می‌کند.',
      f3ExplainFa: 'کانای お با خوانش «اُ» خوانده می‌شود — دو گردیِ متفاوت‌اندازه.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-o',
  },
  {
    id: 'ex-kana-p1-rec-ki',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'き',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«که»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«سا» صدای さ است — き دو خط افقی دارد، さ یکی.',
      c: '«که» صدای け است — خواهرِ き در انتهای ردیف.',
    },
    feedback: {
      f1Fa: 'این «き» است — شکلِ کلید؛ عضو ردیف کا. قاطی‌پذیرِ رایجش «さ» است.',
      f2HintFa: 'き بالاهاش به هم وصل‌اند؛ さ یک سرِ جدا و خمیده دارد. همین نشانه، «き» را از «さ» جدا می‌کند.',
      f3ExplainFa: 'کانای き با خوانش «کی» خوانده می‌شود — کلیدِ دوطبقه با پایهٔ مورب.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ki',
  },
  {
    id: 'ex-kana-p1-lis-ko',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ko',
    assessesConcepts: ['hira-ko'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'こ',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'そ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「か」 صدای «کا» است — شنیده‌شده «کُ» بود.',
      c: '「そ» صدای «سُ» است — شنیده‌شده «کُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کُ» بود — دوباره پخش کن و روی مصوتش تمرکز کن.',
      f2HintFa: 'صدا از ردیف «ک» بود — گزینهٔ «そ» را حذف کن؛ آن از ردیف «س» است.',
      f3ExplainFa: '«こ» با خوانش «کُ» خوانده می‌شود — دو قلابِ روبه‌رو؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ko',
  },
  {
    id: 'ex-kana-p1-lis-shi',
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
        label: 'さ',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「さ」 صدای «سا» است — شنیده‌شده «شی» بود.',
      c: '「き» صدای «کی» است — شنیده‌شده «شی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا با «ش» شروع می‌شود — گزینهٔ 「さ» را حذف کن؛ آن با «س» شروع می‌شود.',
      f3ExplainFa: '«し» با خوانش «شی» خوانده می‌شود — قلابِ رو به چپ؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-shi',
  },
  {
    id: 'ex-kana-p1-rcl-a',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-a',
    assessesConcepts: ['hira-a'],
    difficulty: 2,
    promptFa: 'کانای «آ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'お',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「お» صدای «اُ» است — دو گردی دارد؛ あ تک‌پیچِ باز است.',
      c: '「い» صدای «ای» است — دو خطِ جدا.',
    },
    feedback: {
      f1Fa: 'به دو گزینهٔ اول دقت کن — این دو فقط در ساختارِ پیچ‌شان فرق دارند.',
      f2HintFa: 'کانای «آ» یک پیچِ باز دارد — گزینهٔ «い» را حذف کن؛ آن اصلاً پیچ ندارد.',
      f3ExplainFa: 'این 「あ» است — پیچِ بازِ رو به بالا؛ جفتش 「お» دو گردی کنار هم دارد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-a',
  },
  {
    id: 'ex-kana-p1-rcl-shi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-shi',
    assessesConcepts: ['hira-shi'],
    difficulty: 2,
    promptFa: 'کانای «شی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'さ',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「さ» صدای «سا» است — تیغهٔ سه‌تکه؛ し قلابِ یک‌خطی دارد.',
      c: '「き» صدای «کی» است — کلیدِ دوطبقه؛ し نه خط افقی دارد و نه تیغه.',
    },
    feedback: {
      f1Fa: 'به شکل کلی گزینه‌ها دقت کن — کدام قلابِ رو به چپ دارد؟',
      f2HintFa: 'کانای «شی» قلابی رو به چپ دارد — گزینهٔ 「き」 را حذف کن؛ آن کلیدِ دوطبقه است.',
      f3ExplainFa: 'این 「し」 است — قلابِ پایینِ رو به چپ؛ 「さ» تیغهٔ سه‌تکه دارد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-shi',
  },
  {
    id: 'ex-kana-p1-dec-asa',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-a', 'hira-sa'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: صبح',
    promptJa: 'あさ',
    promptJaReading: 'اَسا',
    options: [
      {
        id: 'a',
        label: '«اَسا»',
      },
      {
        id: 'b',
        label: '«آسا»',
      },
      {
        id: 'c',
        label: '«اُسا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کشش ندارد — «آسا» یعنی ああ+さ؛ اینجا あ کوتاه است.',
      c: 'کانای اول あ («آ») است، نه お («اُ»).',
    },
    feedback: {
      f1Fa: 'کانا به کانا بخوان — هر کانا یک ضربه.',
      f2HintFa: 'با کانای اول شروع کن: «اَ»… — گزینه‌ای که با «اُ» شروع می‌شود را حذف کن.',
      f3ExplainFa: 'あ+さ = «اَسا» (صبح) — دو ضربهٔ کوتاه، بدون کشش.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-a',
  },
  {
    id: 'ex-kana-p1-dec-sushi',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-su', 'hira-shi'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: غذای معروف ژاپنی',
    promptJa: 'すし',
    promptJaReading: 'سوشی',
    options: [
      {
        id: 'a',
        label: '«سوشی»',
      },
      {
        id: 'b',
        label: '«شوسو»',
      },
      {
        id: 'c',
        label: '«سوسو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ترتیب وارونه است — از چپ به راست بخوان: す بعد し.',
      c: '「し» «شی» است، نه «سو» — خوانش そ نیست.',
    },
    feedback: {
      f1Fa: 'کانا به کانا بخوان: «سُ»+«شی».',
      f2HintFa: 'با «سُ» شروع کن — گزینه‌ای که با «شو» شروع می‌شود را حذف کن.',
      f3ExplainFa: 'すし = «سوشی» — همان غذای معروف؛ す «سُ» و し «شی».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-su',
  },
  {
    id: 'ex-kana-p1-lis-so',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-so',
    assessesConcepts: ['hira-so'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'そ',
      },
      {
        id: 'b',
        label: 'こ',
      },
      {
        id: 'c',
        label: 'せ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「こ» صدای «کُ» است — شنیده‌شده «سُ» بود.',
      c: '「せ» صدای «سه» است — شنیده‌شده «سُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سُ» بود — دوباره پخش کن.',
      f2HintFa: 'صدا از ردیف «س» با مصوت «اُ» بود — گزینهٔ «こ» را حذف کن؛ آن از ردیف «ک» است.',
      f3ExplainFa: '「そ» با خوانش «سُ» خوانده می‌شود — زیگزاگِ پیوسته؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-so',
  },
  {
    id: 'ex-kana-p1-dec-kasa',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ka', 'hira-sa'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: چتر',
    promptJa: 'かさ',
    promptJaReading: 'کاسا',
    options: [
      {
        id: 'a',
        label: '«کاسا»',
      },
      {
        id: 'b',
        label: '«کازا»',
      },
      {
        id: 'c',
        label: '«ساکا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'بی‌علامت است — «سا»، نه «زا».',
      c: 'ترتیب وارونه است — از چپ: か بعد さ.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان.',
      f2HintFa: 'با «کا» شروع کن — گزینه‌ای که با «سا» شروع می‌شود را حذف کن.',
      f3ExplainFa: 'かさ = «کاسا» (چتر) — بی هیچ داکوتنی.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ka',
  },
  {
    id: 'ex-kana-h4-warm-1',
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
    id: 'ex-kana-h4-warm-2',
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
    id: 'ex-kana-h4-warm-3',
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
    id: 'ex-kana-h9-rec-hira-ta',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ta',
    assessesConcepts: ['hira-ta'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'た',
    options: [
      {
        id: 'a',
        label: '«تسو»',
      },
      {
        id: 'b',
        label: '«چی»',
      },
      {
        id: 'c',
        label: '«تا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «تسو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«چی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «た» است — ت + ای روی خط؛ عضو ردیف تا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ت + ای روی خط — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای た در هیراگانا/کاتاکانا با خوانش «تا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-ta',
  },
  {
    id: 'ex-kana-h9-rec-hira-chi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-chi',
    assessesConcepts: ['hira-chi'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ち',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«چی»',
      },
      {
        id: 'c',
        label: '«تا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «سا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«تا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ち» است — چالهٔ چایی ریخته؛ عضو ردیف تا. قاطی‌پذیرِ رایجش «さ» است.',
      f2HintFa:
        'ち پایینش مثل ۵ انگلیسی است؛ さ پایینش مثل ۴. سرِ جدای さ را ち ندارد. همین نشانه، «ち» را از «さ» جدا می‌کند.',
      f3ExplainFa: 'کانای ち در هیراگانا/کاتاکانا با خوانش «چی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-chi',
  },
  {
    id: 'ex-kana-h9-rec-hira-tsu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'つ',
    options: [
      {
        id: 'a',
        label: '«تا»',
      },
      {
        id: 'b',
        label: '«شی»',
      },
      {
        id: 'c',
        label: '«تسو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «تا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«شی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «つ» است — موجی که رو به بالا؛ عضو ردیف تا. قاطی‌پذیرِ رایجش «し» است.',
      f2HintFa:
        'つ فقط یک ضربهٔ موجیِ رو به بالا دارد؛ し یک خطِ صاف + قلاب است. همین نشانه، «つ» را از «し» جدا می‌کند.',
      f3ExplainFa: 'کانای つ در هیراگانا/کاتاکانا با خوانش «تسو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-tsu',
  },
  {
    id: 'ex-kana-h9-rec-hira-te',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-te',
    assessesConcepts: ['hira-te'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'て',
    options: [
      {
        id: 'a',
        label: '«چی»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«ته»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «چی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«تا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «て» است — حرف E لاتینی چرخیده؛ عضو ردیف تا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: حرف E لاتینی چرخیده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای て در هیراگانا/کاتاکانا با خوانش «ته» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-te',
  },
  {
    id: 'ex-kana-h9-rec-hira-to',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-to',
    assessesConcepts: ['hira-to'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'と',
    options: [
      {
        id: 'a',
        label: '«تُ»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«چی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«تا» صدای کانای دیگری است.',
      c: '«چی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «と» است — سنجاقِ سر + تارِ مو؛ عضو ردیف تا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: سنجاقِ سر + تارِ مو — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای と در هیراگانا/کاتاکانا با خوانش «تُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-to',
  },
  {
    id: 'ex-kana-h9-rcl-hira-ta',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ta',
    assessesConcepts: ['hira-ta'],
    difficulty: 2,
    promptFa: 'کانای «تا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'つ',
      },
      {
        id: 'b',
        label: 'ち',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «تا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«تا» = た.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-ta',
  },
  {
    id: 'ex-kana-h9-rcl-hira-chi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-chi',
    assessesConcepts: ['hira-chi'],
    difficulty: 2,
    promptFa: 'کانای «چی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ち',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «چی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«چی» = ち.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-chi',
  },
  {
    id: 'ex-kana-h9-rcl-hira-tsu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'کانای «تسو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'つ',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «تسو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «し» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«تسو» = つ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-tsu',
  },
  {
    id: 'ex-kana-h9-rcl-hira-te',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-te',
    assessesConcepts: ['hira-te'],
    difficulty: 2,
    promptFa: 'کانای «ته» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'た',
      },
      {
        id: 'b',
        label: 'て',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ته» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'خطِ افقیِ کوتاه از چپِ خطِ عمودی بیرون زده — جای آن خطِ افقی را با گزینه‌ها مقایسه کن.',
      f3ExplainFa: '«ته» = て.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-te',
  },
  {
    id: 'ex-kana-h9-rcl-hira-to',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-to',
    assessesConcepts: ['hira-to'],
    difficulty: 2,
    promptFa: 'کانای «تُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'と',
      },
      {
        id: 'b',
        label: 'た',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «تُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«تُ» = と.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-to',
  },
  {
    id: 'ex-kana-h9-lis-hira-ta',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ta',
    assessesConcepts: ['hira-ta'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'つ',
      },
      {
        id: 'b',
        label: 'ち',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«つ» صدای «تسو» است — شنیده‌شده «تا» بود.',
      b: '«ち» صدای «چی» است — شنیده‌شده «تا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تا» را جست‌وجو کن.',
      f3ExplainFa: '«た» با خوانش «تا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-ta',
  },
  {
    id: 'ex-kana-h9-lis-hira-chi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-chi',
    assessesConcepts: ['hira-chi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ち',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«さ» صدای «سا» است — شنیده‌شده «چی» بود.',
      c: '«た» صدای «تا» است — شنیده‌شده «چی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «چی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «چی» را جست‌وجو کن.',
      f3ExplainFa: '«ち» با خوانش «چی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-chi',
  },
  {
    id: 'ex-kana-h9-lis-hira-tsu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'つ',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«し» صدای «شی» است — شنیده‌شده «تسو» بود.',
      c: '«た» صدای «تا» است — شنیده‌شده «تسو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تسو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تسو» را جست‌وجو کن.',
      f3ExplainFa: '«つ» با خوانش «تسو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-tsu',
  },
  {
    id: 'ex-kana-h9-lis-hira-te',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-te',
    assessesConcepts: ['hira-te'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'た',
      },
      {
        id: 'b',
        label: 'て',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«た» صدای «تا» است — شنیده‌شده «ته» بود.',
      c: '«ち» صدای «چی» است — شنیده‌شده «ته» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ته» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ته» را جست‌وجو کن.',
      f3ExplainFa: '«て» با خوانش «ته» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-te',
  },
  {
    id: 'ex-kana-h9-lis-hira-to',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-to',
    assessesConcepts: ['hira-to'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'と',
      },
      {
        id: 'b',
        label: 'た',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«た» صدای «تا» است — شنیده‌شده «تُ» بود.',
      c: '«ち» صدای «چی» است — شنیده‌شده «تُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تُ» را جست‌وجو کن.',
      f3ExplainFa: '«と» با خوانش «تُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-to',
  },
  {
    id: 'ex-kana-h10-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ta',
    assessesConcepts: ['hira-ta'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'つ',
      },
      {
        id: 'b',
        label: 'ち',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«つ» صدای «تسو» است — شنیده‌شده «تا» بود.',
      b: '«ち» صدای «چی» است — شنیده‌شده «تا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تا» را جست‌وجو کن.',
      f3ExplainFa: '«た» با خوانش «تا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h10-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-chi',
    assessesConcepts: ['hira-chi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ち',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«さ» صدای «سا» است — شنیده‌شده «چی» بود.',
      c: '«た» صدای «تا» است — شنیده‌شده «چی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «چی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «چی» را جست‌وجو کن.',
      f3ExplainFa: '«ち» با خوانش «چی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h10-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'つ',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«し» صدای «شی» است — شنیده‌شده «تسو» بود.',
      c: '«た» صدای «تا» است — شنیده‌شده «تسو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تسو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تسو» را جست‌وجو کن.',
      f3ExplainFa: '«つ» با خوانش «تسو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h8-rec-hira-na',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-na',
    assessesConcepts: ['hira-na'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'な',
    options: [
      {
        id: 'a',
        label: '«نی»',
      },
      {
        id: 'b',
        label: '«نا»',
      },
      {
        id: 'c',
        label: '«نو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «نی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«نو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «な» است — نانِ داغ روی تخته؛ عضو ردیف نا.',
      f2HintFa:
        'نشانهٔ نوشتاری: چهار ضربه: خط، پیچ، حلقه — دقت کن حلقه آخر بیاید. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای な در هیراگانا/کاتاکانا با خوانش «نا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-na',
  },
  {
    id: 'ex-kana-h8-rec-hira-ni',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ni',
    assessesConcepts: ['hira-ni'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'に',
    options: [
      {
        id: 'a',
        label: '«نی»',
      },
      {
        id: 'b',
        label: '«نا»',
      },
      {
        id: 'c',
        label: '«نو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«نا» صدای کانای دیگری است.',
      c: '«نو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «に» است — نی که کج شد؛ عضو ردیف نا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: نی که کج شد — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای に در هیراگانا/کاتاکانا با خوانش «نی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ni',
  },
  {
    id: 'ex-kana-h8-rec-hira-nu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-nu',
    assessesConcepts: ['hira-nu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぬ',
    options: [
      {
        id: 'a',
        label: '«نا»',
      },
      {
        id: 'b',
        label: '«مه»',
      },
      {
        id: 'c',
        label: '«نو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «نا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«مه» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ぬ» است — نودلِ پیچیده؛ عضو ردیف نا. قاطی‌پذیرش را بعداً در مسیر می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa: 'شکل را با یادسپارش بسنج: نودلِ پیچیده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ぬ در هیراگانا/کاتاکانا با خوانش «نو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-nu',
  },
  {
    id: 'ex-kana-h8-rec-hira-no',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-no',
    assessesConcepts: ['hira-no'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'の',
    options: [
      {
        id: 'a',
        label: '«نی»',
      },
      {
        id: 'b',
        label: '«نا»',
      },
      {
        id: 'c',
        label: '«نُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «نی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«نا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «の» است — نه؟ فقط یک خط!؛ عضو ردیف نا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: نه؟ فقط یک خط! — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای の در هیراگانا/کاتاکانا با خوانش «نُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-no',
  },
  {
    id: 'ex-kana-h8-rec-hira-ne',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ne',
    assessesConcepts: ['hira-ne'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ね',
    options: [
      {
        id: 'a',
        label: '«ره»',
      },
      {
        id: 'b',
        label: '«نه»',
      },
      {
        id: 'c',
        label: '«وا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «ره» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«وا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ね» است — گربه‌ای که دمش حلقه زده؛ عضو ردیف نا. قاطی‌پذیرهایش را بعداً در ردیف‌های بعد می‌بینی.',
      f2HintFa:
        'نشانهٔ نوشتاری: قلم را از خطِ عمودی شروع کن و دُم را کامل حلقه بزن — دُمِ گربه! همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای ね در هیراگانا/کاتاکانا با خوانش «نه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ne',
  },
  {
    id: 'ex-kana-h8-rcl-hira-na',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-na',
    assessesConcepts: ['hira-na'],
    difficulty: 2,
    promptFa: 'کانای «نا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'ぬ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «نا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«نا» = な.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-na',
  },
  {
    id: 'ex-kana-h8-rcl-hira-ni',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ni',
    assessesConcepts: ['hira-ni'],
    difficulty: 2,
    promptFa: 'کانای «نی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ぬ',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «نی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«نی» = に.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ni',
  },
  {
    id: 'ex-kana-h8-rcl-hira-nu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-nu',
    assessesConcepts: ['hira-nu'],
    difficulty: 2,
    promptFa: 'کانای «نو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'ぬ',
      },
      {
        id: 'c',
        label: 'な',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «نو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«نو» = ぬ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-nu',
  },
  {
    id: 'ex-kana-h8-rcl-hira-ne',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ne',
    assessesConcepts: ['hira-ne'],
    difficulty: 2,
    promptFa: 'کانای «نه» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ね',
      },
      {
        id: 'b',
        label: 'の',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «نه» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'حلقهٔ کوچک در بالا + دُمِ بلندِ رو به پایین — به محلِ حلقه دقت کن.',
      f3ExplainFa: '«نه» = ね.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ne',
  },
  {
    id: 'ex-kana-h8-rcl-hira-no',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-no',
    assessesConcepts: ['hira-no'],
    difficulty: 2,
    promptFa: 'کانای «نُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'の',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «نُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'خطِ عمودیِ ساده + قوسِ کوچک روی آن — سه ضربه نیست، دو ضربه است.',
      f3ExplainFa: '«نُ» = の.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-no',
  },
  {
    id: 'ex-kana-h8-lis-hira-na',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-na',
    assessesConcepts: ['hira-na'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'ぬ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«に» صدای «نی» است — شنیده‌شده «نا» بود.',
      c: '«ぬ» صدای «نو» است — شنیده‌شده «نا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نا» را جست‌وجو کن.',
      f3ExplainFa: '«な» با خوانش «نا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-na',
  },
  {
    id: 'ex-kana-h8-lis-hira-ni',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ni',
    assessesConcepts: ['hira-ni'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ぬ',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ぬ» صدای «نو» است — شنیده‌شده «نی» بود.',
      b: '«な» صدای «نا» است — شنیده‌شده «نی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نی» را جست‌وجو کن.',
      f3ExplainFa: '«に» با خوانش «نی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ni',
  },
  {
    id: 'ex-kana-h8-lis-hira-nu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-nu',
    assessesConcepts: ['hira-nu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'ぬ',
      },
      {
        id: 'c',
        label: 'な',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«に» صدای «نی» است — شنیده‌شده «نو» بود.',
      c: '«な» صدای «نا» است — شنیده‌شده «نو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نو» را جست‌وجو کن.',
      f3ExplainFa: '«ぬ» با خوانش «نو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-nu',
  },
  {
    id: 'ex-kana-h8-lis-hira-ne',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ne',
    assessesConcepts: ['hira-ne'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ね',
      },
      {
        id: 'b',
        label: 'の',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«の» صدای «نُ» است — شنیده‌شده «نه» بود.',
      c: '«に» صدای «نی» است — شنیده‌شده «نه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نه» را جست‌وجو کن.',
      f3ExplainFa: '«ね» با خوانش «نه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ne',
  },
  {
    id: 'ex-kana-h8-lis-hira-no',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-no',
    assessesConcepts: ['hira-no'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'の',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«に» صدای «نی» است — شنیده‌شده «نُ» بود.',
      b: '«な» صدای «نا» است — شنیده‌شده «نُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نُ» را جست‌وجو کن.',
      f3ExplainFa: '«の» با خوانش «نُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-no',
  },
  {
    id: 'ex-kana-h7-rec-hira-n',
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
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ن»',
      },
      {
        id: 'c',
        label: '«ای»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «آ» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ん» است — نُ خمیده؛ عضو ردیف تنهای ن.',
      f2HintFa: 'شکل را با یادسپارش بسنج: نُ خمیده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ん در هیراگانا/کاتاکانا با خوانش «ن» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-08-hira-n-card-hira-n',
  },
  {
    id: 'ex-kana-h7-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'き',
      },
      {
        id: 'c',
        label: 'す',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«き» صدای «کی» است — شنیده‌شده «سا» بود.',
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
    id: 'ex-kana-h7-warm-2',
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
    id: 'ex-kana-h7-warm-3',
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
    id: 'ex-kana-h7-nas-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: عدد ۳',
    promptJa: 'さん',
    promptJaReading: 'سان',
    options: [
      {
        id: 'a',
        label: '«سام»',
      },
      {
        id: 'b',
        label: '«سان»',
      },
      {
        id: 'c',
        label: '«سِن»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「ん» اینجا «ن» بینی است، نه «م» — صدای پایانی بینی است، مثل «ان» در پایانِ «سام».',
      c: 'مصوت ردیف «ا» است نه «اِ».',
    },
    feedback: {
      f1Fa: '「ん» خودش یک ضربهٔ کامل است.',
      f2HintFa: 'واکه‌ها را جدا بشمار: سا + ن — دومی فقط «ن» بینی است.',
      f3ExplainFa: '「さん」 = «سان» (۳) — さ+ん = ۲ مورا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h7-nas-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: عدد ۱۰۰۰',
    promptJa: 'せん',
    promptJaReading: 'سِن',
    options: [
      {
        id: 'a',
        label: '«سِ»',
      },
      {
        id: 'b',
        label: '«سِن»',
      },
      {
        id: 'c',
        label: '«سِنِن»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「ん» یک موراست — حذفش نکن.',
      c: 'دو تا ん ندارد.',
    },
    feedback: {
      f1Fa: 'چند مورا؟ سِ + ن.',
      f2HintFa: 'دو مورا.',
      f3ExplainFa: '「せん」 = «سِن» (۱۰۰۰) — ۲ مورا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h7-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'せんせい',
    promptJaReading: 'سِنسِی (معلم)',
    options: [
      {
        id: 'a',
        label: 'せんせ',
      },
      {
        id: 'b',
        label: 'せんせい',
      },
      {
        id: 'c',
        label: 'せんせえ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'یک مورای آخر کم دارد — «سِنسِ» واژهٔ ژاپنی نیست.',
      c: 'کشش با «اِ» نوشته شد؛ در این واژه کشش با «ی» نوشته می‌شود (え+い).',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h7-asm-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: ریاضی (درس مدرسه)',
    promptJa: 'さんすう',
    promptJaReading: 'سانسوو',
    options: [
      {
        id: 'a',
        label: '«زانسوو»',
      },
      {
        id: 'b',
        label: '«سانسوو»',
      },
      {
        id: 'c',
        label: '«ساسوو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'واکهٔ پایانی (う) کشیده است.',
      c: '「ん» را جا انداخته‌ای.',
    },
    feedback: {
      f1Fa: 'سا-ن-سو-و: چهار ضربه.',
      f2HintFa: '「ん» و کششِ «او» هر دو هستند.',
      f3ExplainFa: '「さんすう」 = «سانسوو» (ریاضی) — ４ مورا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h7-rcl-hira-n',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 2,
    promptFa: 'کانای «ن» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ん',
      },
      {
        id: 'b',
        label: 'お',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ن» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'تنها کانایی است که هجا نیست — «ن» بینیِ بدون واکه؛ گزینه‌ای که با واکه می‌آید (مثل «نـا») درست نیست.',
      f3ExplainFa: '«ن» = ん.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-08-hira-n-card-hira-n',
  },
  {
    id: 'ex-kana-h7-lis-hira-n',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ん',
      },
      {
        id: 'b',
        label: 'お',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«お» صدای «اُ» است — شنیده‌شده «ن» بود.',
      c: '«あ» صدای «آ» است — شنیده‌شده «ن» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ن» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ن» را جست‌وجو کن.',
      f3ExplainFa: '«ん» با خوانش «ن» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-08-hira-n-card-hira-n',
  },
  {
    id: 'ex-kana-p2-rec-na',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-na',
    assessesConcepts: ['hira-na'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'な',
    options: [
      {
        id: 'a',
        label: '«نا»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«نی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«تا» صدای た است — جفت شبیه な؛ た دُمِ رو به بالا دارد، な حلقهٔ باز.',
      c: '«نی» صدای に است — خواهرِ な در همان ردیف.',
    },
    feedback: {
      f1Fa: 'این «な» است — نانِ داغ روی تخته؛ عضو ردیف نا.',
      f2HintFa:
        'نشانهٔ نوشتاری: چهار ضربه: خط، پیچ، حلقه — دقت کن حلقه آخر بیاید. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای な با خوانش «نا» خوانده می‌شود — صلیبِ کوچک + حلقهٔ باز.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-na',
  },
  {
    id: 'ex-kana-p2-rec-nu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-nu',
    assessesConcepts: ['hira-nu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ぬ',
    options: [
      {
        id: 'a',
        label: '«نو»',
      },
      {
        id: 'b',
        label: '«ته»',
      },
      {
        id: 'c',
        label: '«نه»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ته» صدای て است — از ردیف «ت»؛ ぬ حلقه دارد.',
      c: '«نه» صدای ね است — خواهرِ ぬ؛ حلقهٔ ね پیچِ اضافه دارد.',
    },
    feedback: {
      f1Fa: 'به حلقه دقت کن — کدام سمتِ دُم است؟',
      f2HintFa: 'این کانا حلقه و دُمِ نمادین دارد — گزینهٔ «ته» را حذف کن؛ آن فقط خط است.',
      f3ExplainFa: 'کانای ぬ با خوانش «نو» خوانده می‌شود — حلقه در چپِ دُم (نودول!).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-nu',
  },
  {
    id: 'ex-kana-p2-rec-chi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-chi',
    assessesConcepts: ['hira-chi'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ち',
    options: [
      {
        id: 'a',
        label: '«چی»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«شی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«سا» صدای さ است — さ دسته و تیغهٔ دندانه‌دار دارد؛ ち مثل ۵ فارسی است.',
      c: '«شی» صدای し است — قلابِ رو به چپ، بدون دُمِ بالا.',
    },
    feedback: {
      f1Fa: 'به شکل کلی نگاه کن — مثل عددی می‌ماند؟',
      f2HintFa: 'این کانا شبیه ۵ فارسی است — گزینهٔ «سا» را حذف کن؛ آن تیغهٔ سه‌تکه دارد.',
      f3ExplainFa: 'کانای ち با خوانش «چی» خوانده می‌شود — مانند ۵ با دُمی به بیرون.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-chi',
  },
  {
    id: 'ex-kana-p2-rec-to',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-to',
    assessesConcepts: ['hira-to'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'と',
    options: [
      {
        id: 'a',
        label: '«تُ»',
      },
      {
        id: 'b',
        label: '«کُ»',
      },
      {
        id: 'c',
        label: '«ته»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کُ» صدای こ است — دو قلاب؛ と قلاب + خطِ مورب.',
      c: '«ته» صدای て است — خواهرِ と؛ て خطِ افقی دارد.',
    },
    feedback: {
      f1Fa: 'به قطعه‌های کانا نگاه کن — قلاب به کدام سمت باز می‌شود؟',
      f2HintFa: 'قلابِ این کانا به راست باز می‌شود و خطی دارد — گزینهٔ «کُ» را حذف کن.',
      f3ExplainFa: 'کانای と با خوانش «تُ» خوانده می‌شود — قلابِ راست با نقطه‌گذاری مورب.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-to',
  },
  {
    id: 'ex-kana-p2-lis-ni',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ni',
    assessesConcepts: ['hira-ni'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'ぬ',
      },
      {
        id: 'c',
        label: 'な',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぬ» صدای «نو» است — شنیده‌شده «نی» بود.',
      c: '「な» صدای «نا» است — شنیده‌شده «نی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نی» بود — دوباره پخش کن.',
      f2HintFa: 'مصوت «ای» بود — گزینهٔ 「ぬ» را حذف کن؛ آن «نو» است.',
      f3ExplainFa: '「に» با خوانش «نی» خوانده می‌شود — خطِ با دُمِ کوچک؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ni',
  },
  {
    id: 'ex-kana-p2-lis-tsu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'つ',
      },
      {
        id: 'b',
        label: 'し',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「し» صدای «شی» است — شنیده‌شده «تسو» بود.',
      c: '「ち» صدای «چی» است — شنیده‌شده «تسو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تسو» بود — دوباره پخش کن.',
      f2HintFa: 'صدا با «ت» شروع می‌شود — گزینهٔ 「し» را حذف کن؛ آن با «ش» شروع می‌شود.',
      f3ExplainFa: '「つ» با خوانش «تسو» خوانده می‌شود — کلاهِ رو به بیرون؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-tsu',
  },
  {
    id: 'ex-kana-p2-rcl-tsu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'کانای «تسو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'つ',
      },
      {
        id: 'b',
        label: 'し',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「し» قلابش پایین و رو به چپ است؛ つ کلاه دارد و به بیرون نگاه می‌کند.',
      c: '「き» کلیدِ دوطبقه است — نه کلاهِ رو به بیرون.',
    },
    feedback: {
      f1Fa: 'به جهتِ کلاه/قلاب دو گزینهٔ اول دقت کن.',
      f2HintFa: 'کانای «تسو» کلاهی رو به بیرون دارد — گزینهٔ 「き」 را حذف کن.',
      f3ExplainFa: 'این 「つ» است — کلاهِ رو به بیرون؛ 「し» قلابش پایین و رو به چپ است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-tsu',
  },
  {
    id: 'ex-kana-p2-rec-ta',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ta',
    assessesConcepts: ['hira-ta'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'た',
    options: [
      {
        id: 'a',
        label: '«تا»',
      },
      {
        id: 'b',
        label: '«نا»',
      },
      {
        id: 'c',
        label: '«تُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「な» حلقهٔ باز دارد؛ هر دو یک تکهٔ مشترک چپ دارند اما た دُمِ رو به بالا و بسته دارد.',
      c: '「と» صدای «تُ» است — قلابِ راست؛ た خطِ افقی + صلیب دارد.',
    },
    feedback: {
      f1Fa: 'به تکهٔ مشترکِ چپ این جفت نگاه کن — فرقشان در دُم است.',
      f2HintFa: 'این کانا دُمِ بستهٔ رو به بالا دارد و حلقهٔ باز ندارد — گزینهٔ «نا» را حذف کن.',
      f3ExplainFa: 'این 「た» است — دُمِ بسته؛ 「な» همان تکه را دارد اما با حلقهٔ باز.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-ta',
  },
  {
    id: 'ex-kana-p2-rec-n',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ん',
    options: [
      {
        id: 'a',
        label: '«ن»',
      },
      {
        id: 'b',
        label: '«سُ»',
      },
      {
        id: 'c',
        label: '«نو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「そ» مسیر باز و خمیدهٔ زیگزاگ است؛ ん حلقهٔ کوچک یک‌ضربی با دُم.',
      c: '「ぬ» حلقهٔ کامل با دُم دارد؛ ん تکهٔ کوچک‌تر و فشرده است.',
    },
    feedback: {
      f1Fa: 'به اندازه و شکل مسیر دقت کن — باز است یا فشرده؟',
      f2HintFa: 'این کانا فشرده و یک‌ضربی است — گزینهٔ «سُ» را حذف کن؛ آن مسیرِ باز زیگزاگ دارد.',
      f3ExplainFa: 'این 「ん」 است — تنها کانای تک‌صدا؛ با そ اشتباه نشود که باز و خمیده است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-08-hira-n-card-hira-n',
  },
  {
    id: 'ex-kana-p2-dec-kuni',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ku', 'hira-ni'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کشور',
    promptJa: 'くに',
    promptJaReading: 'کوونی',
    options: [
      {
        id: 'a',
        label: '«کوونی»',
      },
      {
        id: 'b',
        label: '«گونی»',
      },
      {
        id: 'c',
        label: '«کُنی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کُ» بی‌نقطه است — «گُ» نیست؛ داکوتن را بعداً می‌آموزی.',
      c: 'واکهٔ کشیده را جا انداخته‌ای — «کوو» دو و دارد.',
    },
    feedback: {
      f1Fa: 'دوباره بخوان — کدام مورا را اشتباه گرفتی؟',
      f2HintFa: 'く با «و» کشیده می‌آید؛ に کوتاه است.',
      f3ExplainFa: 'くに یعنی «کشور» و خوانش درستش «کوونی» است — با دو و.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ni',
  },
  {
    id: 'ex-kana-p2-dec-sono',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-so', 'hira-no'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: آن',
    promptJa: 'その',
    promptJaReading: 'سُنو',
    options: [
      {
        id: 'a',
        label: '«سُنو»',
      },
      {
        id: 'b',
        label: '«سُنِ»',
      },
      {
        id: 'c',
        label: '«زُنُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「の» «نُ» است، نه «نِ» — هر دو مصوت «اُ»‌اند.',
      c: 'بی‌علامت است — «سُ».',
    },
    feedback: {
      f1Fa: 'به مصوت‌ها دقت کن — هر دو کانا هم‌خانوادهٔ «اُ» نیستند.',
      f2HintFa: 'با «سُ» شروع کن — گزینهٔ «زُنُو» را حذف کن؛ داکوتنی در کار نیست.',
      f3ExplainFa: 'その = «سُنو» (آن) — そ «سُ» و の «نُ».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-no',
  },
  {
    id: 'ex-kana-p2-dec-ashita',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-a', 'hira-shi', 'hira-ta'],
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: فردا',
    promptJa: 'あした',
    promptJaReading: 'آشیتا',
    options: [
      {
        id: 'a',
        label: '«آشیتا»',
      },
      {
        id: 'b',
        label: '«آچیتا»',
      },
      {
        id: 'c',
        label: '«آتسایتا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای سوم し («شی») است، نه ち («چی»).',
      c: 'つ نیست که «تسا» بخوانیم — سومین کانا し است.',
    },
    feedback: {
      f1Fa: 'کانا به کانا: あ+し+た.',
      f2HintFa: 'کانای وسط し است — گزینهٔ «آچیتا» را حذف کن؛ آن ち می‌خواهد.',
      f3ExplainFa: 'あした = «آشیتا» (فردا) — し «شی» است، نه «چی».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-ta',
  },
  {
    id: 'ex-kana-p2-dec-sensei',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-se', 'hira-n'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: معلم',
    promptJa: 'せんせい',
    promptJaReading: 'سِنسِی',
    options: [
      {
        id: 'a',
        label: '«سِنسِی»',
      },
      {
        id: 'b',
        label: '«زِنزِی»',
      },
      {
        id: 'c',
        label: '«سِنسِیی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'هر دو بی‌علامت‌اند — «س» می‌ماند، «ز» نمی‌شود.',
      c: 'کشش اضافه ندارد — い پایانی یکی است.',
    },
    feedback: {
      f1Fa: '「ん» را جا نینداز — وسط واژه یک ضربهٔ کامل است.',
      f2HintFa: 'با «سِ» شروع کن و ん را بشمار — گزینهٔ «زِنزِی» را حذف کن؛ داکوتنی ندارد.',
      f3ExplainFa: 'せんせい = «سِنسِی» (معلم) — せ+ん+せ+い.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-08-hira-n-card-hira-n',
  },
  {
    id: 'ex-kana-p2-dec-san',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-sa', 'hira-n'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: عدد سه',
    promptJa: 'さん',
    promptJaReading: 'سان',
    options: [
      {
        id: 'a',
        label: '«سان»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«تسان»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ん» یک ضربهٔ کامل است — حذفش واژه را نابود می‌کند.',
      c: 'کانای اول さ است — «سا»، نه «تسا».',
    },
    feedback: {
      f1Fa: 'دو کانا بشمار — ん را دیدی؟',
      f2HintFa: '「ん» آخر واژه را حفظ کن — گزینهٔ «سا» را حذف کن؛ آن ん ندارد.',
      f3ExplainFa: 'さん = «سان» (سه) — さ+ん.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-08-hira-n-card-hira-n',
  },
  {
    id: 'ex-kana-p2-lis-to',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-to',
    assessesConcepts: ['hira-to'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'と',
      },
      {
        id: 'b',
        label: 'こ',
      },
      {
        id: 'c',
        label: 'そ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「こ» صدای «کُ» است — شنیده‌شده «تُ» بود.',
      c: '「そ» صدای «سُ» است — شنیده‌شده «تُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تُ» بود — دوباره پخش کن.',
      f2HintFa: 'صدا از ردیف «ت» بود — گزینهٔ 「こ」 را حذف کن؛ آن از ردیف «ک» است.',
      f3ExplainFa: '「と» با خوانش «تُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-to',
  },
  {
    id: 'ex-kana-p2-dec-atsui',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-a', 'hira-tsu'],
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: گرم',
    promptJa: 'あつい',
    promptJaReading: 'آتسویی',
    options: [
      {
        id: 'a',
        label: '«آتسویی»',
      },
      {
        id: 'b',
        label: '«آتشویی»',
      },
      {
        id: 'c',
        label: '«آسویی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دوم つ («تسو») است، نه し («شی»).',
      c: '「つ» را جا نینداز — کانای دوم است.',
    },
    feedback: {
      f1Fa: 'کانا به کانا: あ+つ+い.',
      f2HintFa: 'کانای وسط つ است — گزینهٔ «آتشویی» را حذف کن؛ آن し می‌خواهد.',
      f3ExplainFa: 'あつい = «آتسویی» (گرم) — つ «تسو» است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-tsu',
  },
  {
    id: 'ex-stn-kana-10-hira-ha-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-na',
    assessesConcepts: ['hira-na'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-a',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'hira-i',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«hira-a» صدای کانای دیگری است — شنیده‌شده «نا» بود.',
      c: '«hira-i» صدای کانای دیگری است — شنیده‌شده «نا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نا» را جست‌وجو کن.',
      f3ExplainFa: '«な» با خوانش «نا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-stn-kana-10-hira-ha-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ni',
    assessesConcepts: ['hira-ni'],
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
        label: 'に',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«hira-a» صدای کانای دیگری است — شنیده‌شده «نی» بود.',
      b: '«hira-i» صدای کانای دیگری است — شنیده‌شده «نی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نی» را جست‌وجو کن.',
      f3ExplainFa: '«に» با خوانش «نی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-stn-kana-10-hira-ha-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ん',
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
      b: '«hira-a» صدای کانای دیگری است — شنیده‌شده «ن» بود.',
      c: '«hira-i» صدای کانای دیگری است — شنیده‌شده «ن» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ن» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ن» را جست‌وجو کن.',
      f3ExplainFa: '«ん» با خوانش «ن» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h12-rec-hira-hi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ひ',
    options: [
      {
        id: 'a',
        label: '«فو»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «فو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ها» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ひ» است — شکمِ خنده؛ عضو ردیف ها.',
      f2HintFa: 'شکل را با یادسپارش بسنج: شکمِ خنده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ひ در هیراگانا/کاتاکانا با خوانش «هی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-hi',
  },
  {
    id: 'ex-kana-h12-rec-hira-fu',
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
        label: '«فو»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ها» صدای کانای دیگری است.',
      c: '«هی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ふ» است — کوهِ فوجی با ابر؛ عضو ردیف ها.',
      f2HintFa:
        'نشانهٔ نوشتاری: سه ضربه: دو خطِ عمودیِ کنار هم، بعد خطِ افقیِ پایین — مثل کوه با دو دامنه. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای ふ در هیراگانا/کاتاکانا با خوانش «فو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-fu',
  },
  {
    id: 'ex-kana-h12-rec-hira-ha',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'は',
    options: [
      {
        id: 'a',
        label: '«ها»',
      },
      {
        id: 'b',
        label: '«هُ»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«هُ» صدای کانای دیگری است.',
      c: '«هی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «は» است — هـ + تیرکِ دو خط؛ عضو ردیف ها.',
      f2HintFa: 'به شکل دقت کن: فقط یک خطِ افقی وسط دارد — گزینهٔ درست همین است.',
      f3ExplainFa: 'کانای は در هیراگانا/کاتاکانا با خوانش «ها» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ha',
  },
  {
    id: 'ex-kana-h12-rec-hira-he',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-he',
    assessesConcepts: ['hira-he'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'へ',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«هه»',
      },
      {
        id: 'c',
        label: '«ها»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «کو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«ها» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «へ» است — تیرِ خمیدهٔ کمان؛ عضو ردیف ها. قاطی‌پذیرِ رایجش «く» است.',
      f2HintFa:
        'へ یک ضربهٔ رو به پایین با شکمِ تخت است؛ く منقارِ رو به بالا. همین نشانه، «へ» را از «く» جدا می‌کند.',
      f3ExplainFa: 'کانای へ در هیراگانا/کاتاکانا با خوانش «هه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-he',
  },
  {
    id: 'ex-kana-h12-rec-hira-ho',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ho',
    assessesConcepts: ['hira-ho'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ほ',
    options: [
      {
        id: 'a',
        label: '«ها»',
      },
      {
        id: 'b',
        label: '«هُ»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «ها» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«هی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ほ» است — مثل は، با دو خط؛ عضو ردیف ها. قاطی‌پذیرِ رایجش «は» است.',
      f2HintFa: 'ほ دوتا خطِ افقی دارد؛ は یکی. بشمار! همین نشانه، «ほ» را از «は» جدا می‌کند.',
      f3ExplainFa: 'کانای ほ در هیراگانا/کاتاکانا با خوانش «هُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ho',
  },
  {
    id: 'ex-kana-h12-rcl-hira-ha',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 2,
    promptFa: 'کانای «ها» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ほ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ها» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«ها» = は.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ha',
  },
  {
    id: 'ex-kana-h12-rcl-hira-hi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 2,
    promptFa: 'کانای «هی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ひ',
      },
      {
        id: 'c',
        label: 'ふ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «هی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «く» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«هی» = ひ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-hi',
  },
  {
    id: 'ex-kana-h12-rcl-hira-fu',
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
        label: 'は',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «فو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«فو» = ふ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-fu',
  },
  {
    id: 'ex-kana-h12-rcl-hira-he',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-he',
    assessesConcepts: ['hira-he'],
    difficulty: 2,
    promptFa: 'کانای «هه» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'く',
      },
      {
        id: 'c',
        label: 'へ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «هه» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«هه» = へ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-he',
  },
  {
    id: 'ex-kana-h12-rcl-hira-ho',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ho',
    assessesConcepts: ['hira-ho'],
    difficulty: 2,
    promptFa: 'کانای «هُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ほ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «هُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «は» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«هُ» = ほ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ho',
  },
  {
    id: 'ex-kana-h12-lis-hira-ha',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ほ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ほ» صدای «هُ» است — شنیده‌شده «ها» بود.',
      c: '«ひ» صدای «هی» است — شنیده‌شده «ها» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ها» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ها» را جست‌وجو کن.',
      f3ExplainFa: '«は» با خوانش «ها» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ha',
  },
  {
    id: 'ex-kana-h12-lis-hira-hi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ひ',
      },
      {
        id: 'c',
        label: 'ふ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«は» صدای «ها» است — شنیده‌شده «هی» بود.',
      c: '«ふ» صدای «فو» است — شنیده‌شده «هی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هی» را جست‌وجو کن.',
      f3ExplainFa: '«ひ» با خوانش «هی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-hi',
  },
  {
    id: 'ex-kana-h12-lis-hira-fu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-fu',
    assessesConcepts: ['hira-fu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ふ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«は» صدای «ها» است — شنیده‌شده «فو» بود.',
      c: '«ひ» صدای «هی» است — شنیده‌شده «فو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «فو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «فو» را جست‌وجو کن.',
      f3ExplainFa: '«ふ» با خوانش «فو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-fu',
  },
  {
    id: 'ex-kana-h12-lis-hira-he',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-he',
    assessesConcepts: ['hira-he'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'く',
      },
      {
        id: 'c',
        label: 'へ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«は» صدای «ها» است — شنیده‌شده «هه» بود.',
      b: '«く» صدای «کو» است — شنیده‌شده «هه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هه» را جست‌وجو کن.',
      f3ExplainFa: '«へ» با خوانش «هه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-he',
  },
  {
    id: 'ex-kana-h12-lis-hira-ho',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ho',
    assessesConcepts: ['hira-ho'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ほ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ひ» صدای «هی» است — شنیده‌شده «هُ» بود.',
      b: '«は» صدای «ها» است — شنیده‌شده «هُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هُ» را جست‌وجو کن.',
      f3ExplainFa: '«ほ» با خوانش «هُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ho',
  },
  {
    id: 'ex-kana-h14-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ほ',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ほ» صدای «هُ» است — شنیده‌شده «ها» بود.',
      c: '«ひ» صدای «هی» است — شنیده‌شده «ها» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ها» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ها» را جست‌وجو کن.',
      f3ExplainFa: '«は» با خوانش «ها» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h14-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ふ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«は» صدای «ها» است — شنیده‌شده «هی» بود.',
      c: '«ふ» صدای «فو» است — شنیده‌شده «هی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هی» را جست‌وجو کن.',
      f3ExplainFa: '«ひ» با خوانش «هی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h14-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-fu',
    assessesConcepts: ['hira-fu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ふ',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«は» صدای «ها» است — شنیده‌شده «فو» بود.',
      c: '«ひ» صدای «هی» است — شنیده‌شده «فو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «فو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «فو» را جست‌وجو کن.',
      f3ExplainFa: '«ふ» با خوانش «فو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h10-rec-hira-ma',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ma',
    assessesConcepts: ['hira-ma'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ま',
    options: [
      {
        id: 'a',
        label: '«می»',
      },
      {
        id: 'b',
        label: '«ما»',
      },
      {
        id: 'c',
        label: '«مو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «می» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«مو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ま» است — دست‌های مادر؛ عضو ردیف ما.',
      f2HintFa:
        'نشانهٔ نوشتاری: سه ضربه: دو خطِ موازی از بالا، بعد خطِ افقیِ پایین. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای ま در هیراگانا/کاتاکانا با خوانش «ما» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-ma',
  },
  {
    id: 'ex-kana-h10-rec-hira-mi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-mi',
    assessesConcepts: ['hira-mi'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'み',
    options: [
      {
        id: 'a',
        label: '«می»',
      },
      {
        id: 'b',
        label: '«ما»',
      },
      {
        id: 'c',
        label: '«مو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ما» صدای کانای دیگری است.',
      c: '«مو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «み» است — ۲۱ = ۳ = می؛ عضو ردیف ما.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ۲۱ = ۳ = می — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای み در هیراگانا/کاتاکانا با خوانش «می» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mi',
  },
  {
    id: 'ex-kana-h10-rec-hira-mu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-mu',
    assessesConcepts: ['hira-mu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'む',
    options: [
      {
        id: 'a',
        label: '«می»',
      },
      {
        id: 'b',
        label: '«ما»',
      },
      {
        id: 'c',
        label: '«مو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «می» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ما» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «む» است — گاوِ «مووو»؛ عضو ردیف ما.',
      f2HintFa: 'شکل را با یادسپارش بسنج: گاوِ «مووو» — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای む در هیراگانا/کاتاکانا با خوانش «مو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mu',
  },
  {
    id: 'ex-kana-h10-rec-hira-mo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-mo',
    assessesConcepts: ['hira-mo'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'も',
    options: [
      {
        id: 'a',
        label: '«می»',
      },
      {
        id: 'b',
        label: '«ما»',
      },
      {
        id: 'c',
        label: '«مُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «می» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ما» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «も» است — ماهیِ دُم‌دار؛ عضو ردیف ما.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ماهیِ دُم‌دار — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای も در هیراگانا/کاتاکانا با خوانش «مُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mo',
  },
  {
    id: 'ex-kana-h10-rec-hira-me',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-me',
    assessesConcepts: ['hira-me'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'め',
    options: [
      {
        id: 'a',
        label: '«مه»',
      },
      {
        id: 'b',
        label: '«نو»',
      },
      {
        id: 'c',
        label: '«ما»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«نو» صدای کانای دیگری است.',
      c: '«ما» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «め» است — چشمِ در حال پلک‌زدن؛ عضو ردیف ما. قاطی‌پذیرِ رایجش «ぬ» است.',
      f2HintFa: 'め آخرش باز است (پلکِ چشم)؛ ぬ آخرش حلقه می‌زند (نودل). همین نشانه، «め» را از «ぬ» جدا می‌کند.',
      f3ExplainFa: 'کانای め در هیراگانا/کاتاکانا با خوانش «مه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-me',
  },
  {
    id: 'ex-kana-h10-rcl-hira-ma',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ma',
    assessesConcepts: ['hira-ma'],
    difficulty: 2,
    promptFa: 'کانای «ما» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'む',
      },
      {
        id: 'b',
        label: 'み',
      },
      {
        id: 'c',
        label: 'ま',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ما» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «ぬ» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«ما» = ま.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-ma',
  },
  {
    id: 'ex-kana-h10-rcl-hira-mi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-mi',
    assessesConcepts: ['hira-mi'],
    difficulty: 2,
    promptFa: 'کانای «می» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'む',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «می» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«می» = み.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mi',
  },
  {
    id: 'ex-kana-h10-rcl-hira-mu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-mu',
    assessesConcepts: ['hira-mu'],
    difficulty: 2,
    promptFa: 'کانای «مو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'む',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «مو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«مو» = む.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mu',
  },
  {
    id: 'ex-kana-h10-rcl-hira-me',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-me',
    assessesConcepts: ['hira-me'],
    difficulty: 2,
    promptFa: 'کانای «مه» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'ぬ',
      },
      {
        id: 'c',
        label: 'め',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «مه» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«مه» = め.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-me',
  },
  {
    id: 'ex-kana-h10-rcl-hira-mo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-mo',
    assessesConcepts: ['hira-mo'],
    difficulty: 2,
    promptFa: 'کانای «مُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'も',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «مُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «う» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«مُ» = も.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mo',
  },
  {
    id: 'ex-kana-h10-lis-hira-ma',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ma',
    assessesConcepts: ['hira-ma'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'む',
      },
      {
        id: 'b',
        label: 'み',
      },
      {
        id: 'c',
        label: 'ま',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«む» صدای «مو» است — شنیده‌شده «ما» بود.',
      b: '«み» صدای «می» است — شنیده‌شده «ما» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ما» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ما» را جست‌وجو کن.',
      f3ExplainFa: '«ま» با خوانش «ما» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-ma',
  },
  {
    id: 'ex-kana-h10-lis-hira-mi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-mi',
    assessesConcepts: ['hira-mi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'む',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«む» صدای «مو» است — شنیده‌شده «می» بود.',
      b: '«ま» صدای «ما» است — شنیده‌شده «می» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «می» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «می» را جست‌وجو کن.',
      f3ExplainFa: '«み» با خوانش «می» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mi',
  },
  {
    id: 'ex-kana-h10-lis-hira-mu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-mu',
    assessesConcepts: ['hira-mu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'む',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ま» صدای «ما» است — شنیده‌شده «مو» بود.',
      c: '«み» صدای «می» است — شنیده‌شده «مو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «مو» را جست‌وجو کن.',
      f3ExplainFa: '«む» با خوانش «مو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mu',
  },
  {
    id: 'ex-kana-h10-lis-hira-me',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-me',
    assessesConcepts: ['hira-me'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'ぬ',
      },
      {
        id: 'c',
        label: 'め',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ま» صدای «ما» است — شنیده‌شده «مه» بود.',
      b: '«ぬ» صدای «نو» است — شنیده‌شده «مه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «مه» را جست‌وجو کن.',
      f3ExplainFa: '«め» با خوانش «مه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-me',
  },
  {
    id: 'ex-kana-h10-lis-hira-mo',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-mo',
    assessesConcepts: ['hira-mo'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'も',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ま» صدای «ما» است — شنیده‌شده «مُ» بود.',
      c: '«み» صدای «می» است — شنیده‌شده «مُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «مُ» را جست‌وجو کن.',
      f3ExplainFa: '«も» با خوانش «مُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mo',
  },
  {
    id: 'ex-kana-h11-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ma',
    assessesConcepts: ['hira-ma'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'み',
      },
      {
        id: 'c',
        label: 'む',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«み» صدای «می» است — شنیده‌شده «ما» بود.',
      c: '«む» صدای «مو» است — شنیده‌شده «ما» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ما» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ما» را جست‌وجو کن.',
      f3ExplainFa: '«ま» با خوانش «ما» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h11-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-mi',
    assessesConcepts: ['hira-mi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'む',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«む» صدای «مو» است — شنیده‌شده «می» بود.',
      b: '«ま» صدای «ما» است — شنیده‌شده «می» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «می» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «می» را جست‌وجو کن.',
      f3ExplainFa: '«み» با خوانش «می» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h11-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-mu',
    assessesConcepts: ['hira-mu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'む',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ま» صدای «ما» است — شنیده‌شده «مو» بود.',
      c: '«み» صدای «می» است — شنیده‌شده «مو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «مو» را جست‌وجو کن.',
      f3ExplainFa: '«む» با خوانش «مو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h14-rec-hira-ya',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ya',
    assessesConcepts: ['hira-ya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'や',
    options: [
      {
        id: 'a',
        label: '«یا»',
      },
      {
        id: 'b',
        label: '«یو»',
      },
      {
        id: 'c',
        label: '«یُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«یو» صدای کانای دیگری است.',
      c: '«یُ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «や» است — دست‌ها بالا — یا هورا!؛ عضو ردیف یا.',
      f2HintFa:
        'نشانهٔ نوشتاری: سه ضربه: قلابِ بالا، خطِ عمودی، آخر ضربهٔ کوتاهِ مورب. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای や در هیراگانا/کاتاکانا با خوانش «یا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-ya',
  },
  {
    id: 'ex-kana-h14-rec-hira-yu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-yu',
    assessesConcepts: ['hira-yu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ゆ',
    options: [
      {
        id: 'a',
        label: '«یو»',
      },
      {
        id: 'b',
        label: '«یا»',
      },
      {
        id: 'c',
        label: '«یُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«یا» صدای کانای دیگری است.',
      c: '«یُ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ゆ» است — ماهیِ غوطه‌ور؛ عضو ردیف یا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ماهیِ غوطه‌ور — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ゆ در هیراگانا/کاتاکانا با خوانش «یو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yu',
  },
  {
    id: 'ex-kana-h14-rec-hira-yo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-yo',
    assessesConcepts: ['hira-yo'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'よ',
    options: [
      {
        id: 'a',
        label: '«یُ»',
      },
      {
        id: 'b',
        label: '«یا»',
      },
      {
        id: 'c',
        label: '«یو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«یا» صدای کانای دیگری است.',
      c: '«یو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «よ» است — یویو با نخ؛ عضو ردیف یا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: یویو با نخ — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای よ در هیراگانا/کاتاکانا با خوانش «یُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yo',
  },
  {
    id: 'ex-kana-h14-rcl-hira-ya',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ya',
    assessesConcepts: ['hira-ya'],
    difficulty: 2,
    promptFa: 'کانای «یا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ゆ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'よ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «یا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«یا» = や.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-ya',
  },
  {
    id: 'ex-kana-h14-rcl-hira-yu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-yu',
    assessesConcepts: ['hira-yu'],
    difficulty: 2,
    promptFa: 'کانای «یو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'や',
      },
      {
        id: 'b',
        label: 'ゆ',
      },
      {
        id: 'c',
        label: 'よ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «یو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«یو» = ゆ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yu',
  },
  {
    id: 'ex-kana-h14-rcl-hira-yo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-yo',
    assessesConcepts: ['hira-yo'],
    difficulty: 2,
    promptFa: 'کانای «یُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'よ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'ゆ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «یُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«یُ» = よ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yo',
  },
  {
    id: 'ex-kana-h14-lis-hira-ya',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ya',
    assessesConcepts: ['hira-ya'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ゆ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'よ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ゆ» صدای «یو» است — شنیده‌شده «یا» بود.',
      c: '«よ» صدای «یُ» است — شنیده‌شده «یا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یا» را جست‌وجو کن.',
      f3ExplainFa: '«や» با خوانش «یا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-ya',
  },
  {
    id: 'ex-kana-h14-lis-hira-yu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-yu',
    assessesConcepts: ['hira-yu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'や',
      },
      {
        id: 'b',
        label: 'ゆ',
      },
      {
        id: 'c',
        label: 'よ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«や» صدای «یا» است — شنیده‌شده «یو» بود.',
      c: '«よ» صدای «یُ» است — شنیده‌شده «یو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یو» را جست‌وجو کن.',
      f3ExplainFa: '«ゆ» با خوانش «یو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yu',
  },
  {
    id: 'ex-kana-h14-lis-hira-yo',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-yo',
    assessesConcepts: ['hira-yo'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'よ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'ゆ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«や» صدای «یا» است — شنیده‌شده «یُ» بود.',
      c: '«ゆ» صدای «یو» است — شنیده‌شده «یُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یُ» را جست‌وجو کن.',
      f3ExplainFa: '«よ» با خوانش «یُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yo',
  },
  {
    id: 'ex-kana-h15-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ya',
    assessesConcepts: ['hira-ya'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'や',
      },
      {
        id: 'b',
        label: 'ゆ',
      },
      {
        id: 'c',
        label: 'よ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ゆ» صدای «یو» است — شنیده‌شده «یا» بود.',
      c: '«よ» صدای «یُ» است — شنیده‌شده «یا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یا» را جست‌وجو کن.',
      f3ExplainFa: '«や» با خوانش «یا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h15-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-yu',
    assessesConcepts: ['hira-yu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'よ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'ゆ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«よ» صدای «یُ» است — شنیده‌شده «یو» بود.',
      b: '«や» صدای «یا» است — شنیده‌شده «یو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یو» را جست‌وجو کن.',
      f3ExplainFa: '«ゆ» با خوانش «یو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h15-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-yo',
    assessesConcepts: ['hira-yo'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'や',
      },
      {
        id: 'b',
        label: 'よ',
      },
      {
        id: 'c',
        label: 'ゆ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«や» صدای «یا» است — شنیده‌شده «یُ» بود.',
      c: '«ゆ» صدای «یو» است — شنیده‌شده «یُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یُ» را جست‌وجو کن.',
      f3ExplainFa: '«よ» با خوانش «یُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h11-rec-hira-ra',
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
        label: '«را»',
      },
      {
        id: 'c',
        label: '«ری»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «او» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«ری» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ら» است — رام‌شده با لگد؛ عضو ردیف را. قاطی‌پذیرِ رایجش «う» است.',
      f2HintFa: 'ら کاملاً پیوسته است؛ う یک تکهٔ جدا دارد. همین نشانه، «ら» را از «う» جدا می‌کند.',
      f3ExplainFa: 'کانای ら در هیراگانا/کاتاکانا با خوانش «را» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ra',
  },
  {
    id: 'ex-kana-h11-rec-hira-ri',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ri',
    assessesConcepts: ['hira-ri'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'り',
    options: [
      {
        id: 'a',
        label: '«را»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«ری»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «را» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «り» است — ریتمِ دو چوب؛ عضو ردیف را. قاطی‌پذیرِ رایجش «い» است.',
      f2HintFa: 'り یک‌تکه و پیوسته است؛ い دو خطِ جدا. همین نشانه، «り» را از «い» جدا می‌کند.',
      f3ExplainFa: 'کانای り در هیراگانا/کاتاکانا با خوانش «ری» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ri',
  },
  {
    id: 'ex-kana-h11-rec-hira-ru',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ru',
    assessesConcepts: ['hira-ru'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'る',
    options: [
      {
        id: 'a',
        label: '«رُ»',
      },
      {
        id: 'b',
        label: '«رو»',
      },
      {
        id: 'c',
        label: '«را»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «رُ» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«را» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «る» است — حلقه‌ای که دنبال دُم است؛ عضو ردیف را.',
      f2HintFa: 'به شکل دقت کن: آخرش حلقهٔ کامل دارد — گزینهٔ درست همین است.',
      f3ExplainFa: 'کانای る در هیراگانا/کاتاکانا با خوانش «رو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ru',
  },
  {
    id: 'ex-kana-h11-rec-hira-re',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-re',
    assessesConcepts: ['hira-re'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'れ',
    options: [
      {
        id: 'a',
        label: '«نه»',
      },
      {
        id: 'b',
        label: '«ره»',
      },
      {
        id: 'c',
        label: '«وا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «نه» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«وا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «れ» است — ردیف‌کنندهٔ شکسته؛ عضو ردیف را. قاطی‌پذیرِ رایجش «ね» است.',
      f2HintFa: 'به بخشی از «れ» نگاه که «ね» ندارد — همان فرقِ پاسخ درست است.',
      f3ExplainFa: 'کانای れ در هیراگانا/کاتاکانا با خوانش «ره» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-re',
  },
  {
    id: 'ex-kana-h11-rec-hira-ro',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ro',
    assessesConcepts: ['hira-ro'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ろ',
    options: [
      {
        id: 'a',
        label: '«رُ»',
      },
      {
        id: 'b',
        label: '«رو»',
      },
      {
        id: 'c',
        label: '«را»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«رو» صدای کانای دیگری است.',
      c: '«را» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ろ» است — رُمب بدون حلقه؛ عضو ردیف را. قاطی‌پذیرِ رایجش «る» است.',
      f2HintFa: 'ろ آخرش باز است؛ る حلقه می‌زند. همین نشانه، «ろ» را از «る» جدا می‌کند.',
      f3ExplainFa: 'کانای ろ در هیراگانا/کاتاکانا با خوانش «رُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ro',
  },
  {
    id: 'ex-kana-h11-rcl-hira-ra',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 2,
    promptFa: 'کانای «را» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'り',
      },
      {
        id: 'b',
        label: 'う',
      },
      {
        id: 'c',
        label: 'ら',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «را» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط هیراگانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«را» = ら.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ra',
  },
  {
    id: 'ex-kana-h11-rcl-hira-ri',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ri',
    assessesConcepts: ['hira-ri'],
    difficulty: 2,
    promptFa: 'کانای «ری» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'り',
      },
      {
        id: 'c',
        label: 'ら',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ری» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «い» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«ری» = り.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ri',
  },
  {
    id: 'ex-kana-h11-rcl-hira-ru',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ru',
    assessesConcepts: ['hira-ru'],
    difficulty: 2,
    promptFa: 'کانای «رو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'ろ',
      },
      {
        id: 'c',
        label: 'る',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «رو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «ろ» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«رو» = る.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ru',
  },
  {
    id: 'ex-kana-h11-rcl-hira-re',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-re',
    assessesConcepts: ['hira-re'],
    difficulty: 2,
    promptFa: 'کانای «ره» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ね',
      },
      {
        id: 'b',
        label: 'れ',
      },
      {
        id: 'c',
        label: 'る',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «ره» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «ね» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«ره» = れ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-re',
  },
  {
    id: 'ex-kana-h11-rcl-hira-ro',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ro',
    assessesConcepts: ['hira-ro'],
    difficulty: 2,
    promptFa: 'کانای «رُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'る',
      },
      {
        id: 'b',
        label: 'ろ',
      },
      {
        id: 'c',
        label: 'ら',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «رُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «る» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«رُ» = ろ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ro',
  },
  {
    id: 'ex-kana-h11-lis-hira-ra',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'り',
      },
      {
        id: 'b',
        label: 'う',
      },
      {
        id: 'c',
        label: 'ら',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«り» صدای «ری» است — شنیده‌شده «را» بود.',
      b: '«う» صدای «او» است — شنیده‌شده «را» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «را» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «را» را جست‌وجو کن.',
      f3ExplainFa: '«ら» با خوانش «را» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ra',
  },
  {
    id: 'ex-kana-h11-lis-hira-ri',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ri',
    assessesConcepts: ['hira-ri'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'り',
      },
      {
        id: 'c',
        label: 'ら',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«い» صدای «ای» است — شنیده‌شده «ری» بود.',
      c: '«ら» صدای «را» است — شنیده‌شده «ری» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ری» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ری» را جست‌وجو کن.',
      f3ExplainFa: '«り» با خوانش «ری» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ri',
  },
  {
    id: 'ex-kana-h11-lis-hira-ru',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ru',
    assessesConcepts: ['hira-ru'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'ろ',
      },
      {
        id: 'c',
        label: 'る',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ら» صدای «را» است — شنیده‌شده «رو» بود.',
      b: '«ろ» صدای «رُ» است — شنیده‌شده «رو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «رو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «رو» را جست‌وجو کن.',
      f3ExplainFa: '«る» با خوانش «رو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ru',
  },
  {
    id: 'ex-kana-h11-lis-hira-re',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-re',
    assessesConcepts: ['hira-re'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ね',
      },
      {
        id: 'b',
        label: 'れ',
      },
      {
        id: 'c',
        label: 'る',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ね» صدای «نه» است — شنیده‌شده «ره» بود.',
      c: '«る» صدای «رو» است — شنیده‌شده «ره» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ره» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ره» را جست‌وجو کن.',
      f3ExplainFa: '«れ» با خوانش «ره» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-re',
  },
  {
    id: 'ex-kana-h11-lis-hira-ro',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ro',
    assessesConcepts: ['hira-ro'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'る',
      },
      {
        id: 'b',
        label: 'ろ',
      },
      {
        id: 'c',
        label: 'ら',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«る» صدای «رو» است — شنیده‌شده «رُ» بود.',
      c: '«ら» صدای «را» است — شنیده‌شده «رُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «رُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «رُ» را جست‌وجو کن.',
      f3ExplainFa: '«ろ» با خوانش «رُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ro',
  },
  {
    id: 'ex-kana-h12-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'う',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«う» صدای «او» است — شنیده‌شده «را» بود.',
      c: '«り» صدای «ری» است — شنیده‌شده «را» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «را» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «را» را جست‌وجو کن.',
      f3ExplainFa: '«ら» با خوانش «را» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h12-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ri',
    assessesConcepts: ['hira-ri'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ら» صدای «را» است — شنیده‌شده «ری» بود.',
      b: '«い» صدای «ای» است — شنیده‌شده «ری» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ری» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ری» را جست‌وجو کن.',
      f3ExplainFa: '«り» با خوانش «ری» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h12-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ru',
    assessesConcepts: ['hira-ru'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ろ',
      },
      {
        id: 'b',
        label: 'る',
      },
      {
        id: 'c',
        label: 'ら',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ろ» صدای «رُ» است — شنیده‌شده «رو» بود.',
      c: '«ら» صدای «را» است — شنیده‌شده «رو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «رو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «رو» را جست‌وجو کن.',
      f3ExplainFa: '«る» با خوانش «رو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h15-rec-hira-wo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-wo',
    assessesConcepts: ['hira-wo'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'を',
    options: [
      {
        id: 'a',
        label: '«اُ»',
      },
      {
        id: 'b',
        label: '«وا»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«وا» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «を» است — ذرهٔ مفعولِ جمله؛ عضو ردیف وا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ذرهٔ مفعولِ جمله — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای を در هیراگانا/کاتاکانا با خوانش «اُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wo',
  },
  {
    id: 'ex-kana-h15-rec-hira-wa',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'わ',
    options: [
      {
        id: 'a',
        label: '«نه»',
      },
      {
        id: 'b',
        label: '«وا»',
      },
      {
        id: 'c',
        label: '«ره»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «نه» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«ره» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «わ» است — وا... حلقهٔ بسته!؛ عضو ردیف وا. قاطی‌پذیرِ رایجش «ね» و «れ» است.',
      f2HintFa:
        'わ سرش گرد و بسته است؛ ね دُمِ حلقه دارد و れ دُمش آزاد است. همین نشانه، «わ» را از «ね» و «れ» جدا می‌کند.',
      f3ExplainFa: 'کانای わ در هیراگانا/کاتاکانا با خوانش «وا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wa',
  },
  {
    id: 'ex-kana-h15-rcl-hira-wa',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 2,
    promptFa: 'کانای «وا» کدام است؟',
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
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «وا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «ね» قاطی نکن — کانای درست به خط هیراگانا است.',
      f3ExplainFa: '«وا» = わ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wa',
  },
  {
    id: 'ex-kana-h15-rcl-hira-wo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-wo',
    assessesConcepts: ['hira-wo'],
    difficulty: 2,
    promptFa: 'کانای «اُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'わ',
      },
      {
        id: 'b',
        label: 'を',
      },
      {
        id: 'c',
        label: 'ね',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «اُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'دو خطِ موربِ کوتاهِ روی هم + یک حلقهٔ کشیده — کانای هدف هیراگاناست؛ گزینهٔ کاتاکانا را حذف کن.',
      f3ExplainFa: '«اُ» = を.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wo',
  },
  {
    id: 'ex-kana-h15-lis-hira-wa',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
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
      b: '«ね» صدای «نه» است — شنیده‌شده «وا» بود.',
      c: '«れ» صدای «ره» است — شنیده‌شده «وا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «وا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «وا» را جست‌وجو کن.',
      f3ExplainFa: '«わ» با خوانش «وا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wa',
  },
  {
    id: 'ex-kana-h15-lis-hira-wo',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wo',
    assessesConcepts: ['hira-wo'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'わ',
      },
      {
        id: 'b',
        label: 'を',
      },
      {
        id: 'c',
        label: 'ね',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«わ» صدای «وا» است — شنیده‌شده «اُ» بود.',
      c: '«ね» صدای «نه» است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.',
      f3ExplainFa: '«を» با خوانش «اُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wo',
  },
  {
    id: 'ex-stn-kana-15-long-vowel-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-u',
      },
      {
        id: 'b',
        label: 'hira-a',
      },
      {
        id: 'c',
        label: 'ら',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«hira-u» صدای کانای دیگری است — شنیده‌شده «را» بود.',
      b: '«hira-a» صدای کانای دیگری است — شنیده‌شده «را» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «را» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «را» را جست‌وجو کن.',
      f3ExplainFa: '«ら» با خوانش «را» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-stn-kana-15-long-vowel-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'わ',
      },
      {
        id: 'b',
        label: 'hira-ne',
      },
      {
        id: 'c',
        label: 'hira-re',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«hira-ne» صدای کانای دیگری است — شنیده‌شده «وا» بود.',
      c: '«hira-re» صدای کانای دیگری است — شنیده‌شده «وا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «وا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «وا» را جست‌وجو کن.',
      f3ExplainFa: '«わ» با خوانش «وا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-stn-kana-15-long-vowel-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-a',
      },
      {
        id: 'b',
        label: 'ん',
      },
      {
        id: 'c',
        label: 'hira-i',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«hira-a» صدای کانای دیگری است — شنیده‌شده «ن» بود.',
      c: '«hira-i» صدای کانای دیگری است — شنیده‌شده «ن» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ن» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ن» را جست‌وجو کن.',
      f3ExplainFa: '«ん» با خوانش «ن» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-clo-1',
    type: 'cloze',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ «اوساکا» را کامل کن — کشش با کدام کانا نوشته می‌شود؟',
    options: [
      {
        id: 'a',
        label: 'お',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'う',
      },
    ],
    correctOptionId: 'a',
    clozeTokens: ['お', null, 'さ', 'か'],
    distractorRationaleFa: {
      b: 'مصوت واژه «اُ» است — کششش هم با همان کانا نوشته می‌شود (お+お).',
      c: '「う» کششِ مصوتِ «اُ» در الگوی «اُ + اُی کشیده» است، نه الگوی همان‌مصوت.',
    },
    feedback: {
      f1Fa: 'الگوی همین درس: تکرارِ همان مصوت.',
      f2HintFa: 'مصوتِ قبل از جای خالی «اُ» است — همانش را تکرار کن.',
      f3ExplainFa: '「おおさか」 = お+お+さ+か — الگوی همان‌مصوت (お+お).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دبیرستان',
    promptJa: 'こうこう',
    promptJaReading: 'کووکوو',
    options: [
      {
        id: 'a',
        label: '«گووکوو»',
      },
      {
        id: 'b',
        label: '«کوکو»',
      },
      {
        id: 'c',
        label: '«کووکوو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '「こ» بی‌علامت است — «ک»، نه «گ».',
      b: 'یک کشش را انداختی — «کوو» دوبار می‌آید.',
    },
    feedback: {
      f1Fa: 'دو کشش را بشمار — هر こ یک «او»ی بلند می‌سازد؛ چهار مورا را کامل بگو.',
      f2HintFa: 'کانا به کانا بخوان: «ک»…',
      f3ExplainFa: '«こうこう» = «کووکوو» (دبیرستان) — دو اُوی کشیده.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: بزرگ',
    promptJa: 'おおきい',
    promptJaReading: 'اووکیی',
    options: [
      {
        id: 'a',
        label: '«اوکیی»',
      },
      {
        id: 'b',
        label: '«اووکیی»',
      },
      {
        id: 'c',
        label: '«اوکیین»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'یک «او» جا افتاده — お+お = «اوو».',
      c: '«ن» آخر وجود ندارد؛ き+い با «یی» تمام می‌شود.',
    },
    feedback: {
      f1Fa: '«او»ی اول دوبار تکرار شده — دو کانای お پشت‌سرهم.',
      f2HintFa: 'کانا به کانا بخوان: «اُ»…',
      f3ExplainFa: '«おおきい» = «اووکیی» (بزرگ) — اُوی اول کشیده.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: نه',
    promptJa: 'いいえ',
    promptJaReading: 'اییه',
    options: [
      {
        id: 'a',
        label: '«اییه»',
      },
      {
        id: 'b',
        label: '«اییا»',
      },
      {
        id: 'c',
        label: '«اییه‌ن»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「え」 = «اِه» — «یا» صدای کانای دیگری است.',
      c: 'آخرین صدا فقط «اِ» است — صدای «ن» در این واژه نیست.',
    },
    feedback: {
      f1Fa: 'کانای آخر 「え」 است — «اِه»، نه «یا».',
      f2HintFa: 'کانا به کانا بخوان: «ای»…',
      f3ExplainFa: '«いいえ» = «اییه» (نه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-dec-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: اوساکا (شهر)',
    promptJa: 'おおさか',
    promptJaReading: 'اووساکا',
    options: [
      {
        id: 'a',
        label: '«اووساکا»',
      },
      {
        id: 'b',
        label: '«اووزاکا»',
      },
      {
        id: 'c',
        label: '«اوساکان»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「さ» بی‌علامت است — «س»، نه «ز».',
      c: '«ن» آخر ندارد و کششِ «اوو» جا افتاده.',
    },
    feedback: {
      f1Fa: '「お+お」 یعنی «اوو» — کشش اول را نگه دار.',
      f2HintFa: 'کانا به کانا بخوان: «اُ»…',
      f3ExplainFa: '«おおさか» = «اووساکا» (اوساکا — شهر).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'いいえ',
    promptJaReading: 'اییه (نه)',
    options: [
      {
        id: 'a',
        label: 'いえ',
      },
      {
        id: 'b',
        label: 'いいえ',
      },
      {
        id: 'c',
        label: 'いえい',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ایه» بود — دو مورا بدون کشش؛ واژهٔ شنیده‌شده سه موراست.',
      c: '«ای-اِ-ی» بود — سه مورا اما با چیدمان دیگر؛ واژهٔ شنیده‌شده «ای-ای-اِ» است.',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-lis-2',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'いえ',
    promptJaReading: 'ایه (خانه)',
    options: [
      {
        id: 'a',
        label: 'いえ',
      },
      {
        id: 'b',
        label: 'いいえ',
      },
      {
        id: 'c',
        label: 'いえい',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این کشیده بود؛ واژهٔ شنیده‌شده کوتاه است.',
      c: 'سه مورا بود؛ واژهٔ شنیده‌شده دو موراست: «ای-اِ».',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-ind-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: ایستگاه راه‌آهن',
    promptJa: 'えき',
    promptJaReading: 'اِکی',
    options: [
      {
        id: 'a',
        label: '«اکیی»',
      },
      {
        id: 'b',
        label: '«اِکی»',
      },
      {
        id: 'c',
        label: '«آکی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کشش اضافه نکن — این واژه کوتاه است.',
      c: '「あ」 کوتاه است، «آ» کشیده نه.',
    },
    feedback: {
      f1Fa: 'همهٔ واکه‌های این واژه کوتاه‌اند.',
      f2HintFa: 'کانا به کانا: اِ-کی.',
      f3ExplainFa: '「えき」 = «اِکی» (ایستگاه) — ۲ مورای کوتاه.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-asm-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: صبح',
    promptJa: 'あさ',
    promptJaReading: 'اَسا',
    options: [
      {
        id: 'a',
        label: '«آسا»',
      },
      {
        id: 'b',
        label: '«اَسا»',
      },
      {
        id: 'c',
        label: '«اُسا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「あ」 اینجا کوتاه است.',
      c: 'کانای اول あ («آ») است، نه お («اُ») — مصوت را جابه‌جا کردی.',
    },
    feedback: {
      f1Fa: 'این واژه کوتاه است یا بلند؟',
      f2HintFa: 'اَ-سا.',
      f3ExplainFa: '「あさ」 = «اَسا» (صبح) — ۲ مورای کوتاه.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-asm-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: هوا',
    promptJa: 'くうき',
    promptJaReading: 'کووکی',
    options: [
      {
        id: 'a',
        label: '«کوکی»',
      },
      {
        id: 'b',
        label: '«کووکی»',
      },
      {
        id: 'c',
        label: '«کوکیی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'واکهٔ «او» کشیده است: く+う.',
      c: 'یک کشش، نه دو تا.',
    },
    feedback: {
      f1Fa: 'کدام کانا کشش را می‌سازد؟',
      f2HintFa: 'کو-و-کی.',
      f3ExplainFa: '「くうき」 = «کووکی» (هوا) — ۳ مورا.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-asm-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: خانه',
    promptJa: 'いえ',
    promptJaReading: 'ایه',
    options: [
      {
        id: 'a',
        label: '«اییه»',
      },
      {
        id: 'b',
        label: '«ایه»',
      },
      {
        id: 'c',
        label: '«ای»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「いいえ» یعنی "نه" — سه موراست.',
      c: 'یک مورا کم داری.',
    },
    feedback: {
      f1Fa: 'این واژه «خانه» است، نه «نه».',
      f2HintFa: 'ای-هِ؟ نه: ایه.',
      f3ExplainFa: '「いえ」 = «ایه» (خانه) — در برابر 「いいえ» (نه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h4-asm-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'کدام واژه یعنی «نه»؟',
    options: [
      {
        id: 'a',
        label: 'いえ',
      },
      {
        id: 'b',
        label: 'いいえ',
      },
      {
        id: 'c',
        label: 'ええ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این «خانه» است (۲ مورا).',
      c: 'این «بله» است (ええ).',
    },
    feedback: {
      f1Fa: 'سه واژهٔ واقعی، سه معنا: خانه / نه / بله.',
      f2HintFa: 'کدام کشیده است؟',
      f3ExplainFa: '「いいえ» = نه؛ 「いえ」 = خانه؛ 「ええ」 = بله.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p1-dec-iie',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-i', 'hira-e'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: نه (جواب منفی)',
    promptJa: 'いいえ',
    promptJaReading: 'اییه',
    options: [
      {
        id: 'a',
        label: '«اییه»',
      },
      {
        id: 'b',
        label: '«ایه»',
      },
      {
        id: 'c',
        label: '«اِیی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کششِ い جا افتاده — «ایه» یعنی خانه (いえ)؛ معنا عوض می‌شود.',
      c: 'ترتیب مصوت‌ها را چک کن: ای+ای+اِ، نه اِ+ای+ای.',
    },
    feedback: {
      f1Fa: 'کشش را بشمار — چند تا い می‌بینی؟',
      f2HintFa: 'دو い اول می‌آید و え آخر — گزینهٔ «ایه» را حذف کن؛ آن فقط یک い دارد.',
      f3ExplainFa: 'いいえ = «اییه» (نه) — با یک い کمتر می‌شد «ایه» یعنی خانه.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-15-long-vowel-contrast-ie',
  },
  {
    id: 'ex-kana-p1-dec-ookii',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-o', 'hira-ki'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: بزرگ',
    promptJa: 'おおきい',
    promptJaReading: 'اووکیی',
    options: [
      {
        id: 'a',
        label: '«اووکیی»',
      },
      {
        id: 'b',
        label: '«اوکیی»',
      },
      {
        id: 'c',
        label: '«اووکین»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کششِ お جا افتاده — دو お پشت سر هم است.',
      c: 'واژه با کانای «ای» تمام می‌شود — سه ضربه است، نه کمتر.',
    },
    feedback: {
      f1Fa: 'کشش را بشمار: お+お — دو اُی کشیده.',
      f2HintFa: 'با «اوو» شروع کن — گزینهٔ «اوکیی» را حذف کن؛ کشش ندارد.',
      f3ExplainFa: 'おおきい = «اووکیی» (بزرگ) — کششِ مصوت + دو い پایانی.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-15-long-vowel-predict-ookii',
  },
  {
    id: 'ex-stn-kana-16-sokuon-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'わ',
      },
      {
        id: 'b',
        label: 'hira-ne',
      },
      {
        id: 'c',
        label: 'hira-re',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«hira-ne» صدای کانای دیگری است — شنیده‌شده «وا» بود.',
      c: '«hira-re» صدای کانای دیگری است — شنیده‌شده «وا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «وا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «وا» را جست‌وجو کن.',
      f3ExplainFa: '«わ» با خوانش «وا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-stn-kana-16-sokuon-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'hira-u',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'hira-a',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«hira-u» صدای کانای دیگری است — شنیده‌شده «را» بود.',
      c: '«hira-a» صدای کانای دیگری است — شنیده‌شده «را» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «را» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «را» را جست‌وجو کن.',
      f3ExplainFa: '«ら» با خوانش «را» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-stn-kana-16-sokuon-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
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
        label: 'ん',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«hira-a» صدای کانای دیگری است — شنیده‌شده «ن» بود.',
      b: '«hira-i» صدای کانای دیگری است — شنیده‌شده «ن» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ن» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ن» را جست‌وجو کن.',
      f3ExplainFa: '«ん» با خوانش «ن» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-clo-1',
    type: 'cloze',
    targetSkill: 'vocab',
    targetConcept: 'kana-sokuon',
    difficulty: 2,
    promptFa: 'واژهٔ «きって» به معنی «تمبر» را کامل کن. نشانهٔ کوچک را با نشانهٔ کامل اشتباه نگیر.',
    options: [
      {
        id: 'a',
        label: 'ん',
      },
      {
        id: 'b',
        label: 'っ',
      },
      {
        id: 'c',
        label: 'と',
      },
    ],
    correctOptionId: 'b',
    clozeTokens: ['き', null, 'て'],
    distractorRationaleFa: {
      a: '«ن» مورای بینی‌دار است؛ در این واژه ایستِ کوتاه لازم است.',
      c: '«と» صدای «تو» دارد و با الگوی واژه سازگار نیست.',
    },
    feedback: {
      f1Fa: 'اینجا نشانهٔ کوچک لازم است، نه つ بزرگ.',
      f2HintFa: 'شکل کوچکِ つ کدام است؟',
      f3ExplainFa: 'きって یعنی «تمبر»: き + っ + て. っ صدای مستقل ندارد؛ یک مورا می‌سازد و t بعدی را مشدد می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-prd-1',
    type: 'produce-template',
    targetSkill: 'production',
    targetConcept: 'kana-orientation',
    difficulty: 3,
    promptFa: 'قطعه‌ها را به ترتیب درست بچین تا واژهٔ «きって» به معنی «تمبر» ساخته شود. جای っ کوچک را پیدا کن.',
    chips: [
      {
        id: 'c1',
        ja: 'き',
      },
      {
        id: 'c2',
        ja: 'っ',
      },
      {
        id: 'c3',
        ja: 'て',
      },
    ],
    acceptedChipOrder: ['c1', 'c2', 'c3'],
    feedback: {
      f1Fa: 'به ترتیب قطعه‌ها توجه کن؛ っ باید بعد از き و پیش از て قرار بگیرد.',
      f2HintFa: 'واژه سه مورا دارد: き + っ + て.',
      f3ExplainFa: 'きって یعنی «تمبر». این فعالیت چیدن قطعه‌های آماده است، نه تولید آزاد.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ ژاپنی را بخوان و تلفظ درست آن را انتخاب کن. معنی: «تمبر».',
    promptJa: 'きって',
    promptJaReading: 'کیتّه',
    options: [
      {
        id: 'a',
        label: 'کیته',
      },
      {
        id: 'b',
        label: 'کیتّه',
      },
      {
        id: 'c',
        label: 'کیتسوتِه',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'っ کوچک حذف شده و تشدید t از بین رفته است.',
      c: 'つ بزرگ به‌اشتباه به‌جای っ کوچک خوانده شده است.',
    },
    feedback: {
      f1Fa: 'به نشانهٔ کوچک بین き و て توجه کن.',
      f2HintFa: 'سه مورا را جدا بشمار: き — っ — て.',
      f3ExplainFa: 'きって (kitte) یعنی «تمبر». っ یک مورا است و باعث می‌شود t در て مشدد ادا شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ ژاپنی را بخوان و تلفظ درست آن را انتخاب کن. معنی: «همین چند لحظه پیش».',
    promptJa: 'さっき',
    promptJaReading: 'سَکّی',
    options: [
      {
        id: 'a',
        label: 'ساکی',
      },
      {
        id: 'b',
        label: 'سَکّی',
      },
      {
        id: 'c',
        label: 'ساتسوکی',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'っ کوچک حذف شده و صدای k مشدد نیست.',
      c: 'つ بزرگ و واکهٔ اضافی به‌اشتباه وارد خوانش شده‌اند.',
    },
    feedback: {
      f1Fa: 'درست است که واژه با さ شروع می‌شود؛ به っ کوچک وسط آن دقت کن.',
      f2HintFa: 'واژه سه مورا دارد: さ — っ — き.',
      f3ExplainFa: 'さっき (sakki) یعنی «همین چند لحظه پیش». っ پیش از き صدای k را مشدد می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ ژاپنی را بخوان و تلفظ درست آن را انتخاب کن. معنی: «نتیجه».',
    promptJa: 'けっか',
    promptJaReading: 'کِکّا',
    options: [
      {
        id: 'a',
        label: 'کِکّا',
      },
      {
        id: 'b',
        label: 'کِکا',
      },
      {
        id: 'c',
        label: 'کِکّو',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'っ کوچک حذف شده و k مشدد نیست.',
      c: 'واکهٔ پایانی به‌اشتباه «اُ» خوانده شده است.',
    },
    feedback: {
      f1Fa: 'به نشانهٔ کوچک میان け و か توجه کن.',
      f2HintFa: 'خوانش را این‌طور بخش‌بندی کن: け — っ — か.',
      f3ExplainFa: 'けっか (kekka) یعنی «نتیجه». واژه سه مورا دارد و っ صدای k را مشدد می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-dec-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ ژاپنی را بخوان و تلفظ درست آن را انتخاب کن. معنی: «قهوه‌خانه».',
    promptJa: 'きっさてん',
    promptJaReading: 'کیسّاتِن',
    options: [
      {
        id: 'a',
        label: 'کیساتِن',
      },
      {
        id: 'b',
        label: 'کیسّاتِن',
      },
      {
        id: 'c',
        label: 'کیتسوتاتِن',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'っ کوچک حذف شده و صدای s مشدد نیست.',
      c: 'つ بزرگ به‌جای っ کوچک آمده است.',
    },
    feedback: {
      f1Fa: 'در این واژه، っ پیش از さ آمده است.',
      f2HintFa: 'پنج مورا را بشمار: き — っ — さ — て — ん.',
      f3ExplainFa: 'きっさてん (kissaten) یعنی «قهوه‌خانه». っ پیش از さ صدای s را مشدد می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'けっか',
    options: [
      {
        id: 'a',
        label: 'けか',
      },
      {
        id: 'b',
        label: 'けっか',
      },
      {
        id: 'c',
        label: 'けかっ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'ایستِ کوتاه (っ) را نشنیدی — واژهٔ شنیده‌شده وسطش می‌ایستد.',
      c: 'جای ایست کوتاه نادرست است — به مورای دوم دقت کن.',
    },
    feedback: {
      f1Fa: 'در این واژه باید نشانهٔ کوچک را ببینی.',
      f2HintFa: 'واژه به صورت き + っ + て نوشته می‌شود.',
      f3ExplainFa: 'نگارش درست きって است. っ یک مورا دارد؛ つ بزرگ خودش یک کانای کامل با خوانش «تسو» است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-lis-2',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'さっき',
    options: [
      {
        id: 'a',
        label: 'さき',
      },
      {
        id: 'b',
        label: 'さっき',
      },
      {
        id: 'c',
        label: 'さきっ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'ایستِ کوتاه (っ) را نشنیدی — واژهٔ شنیده‌شده وسطش می‌ایستد.',
      c: 'جای ایست کوتاه نادرست است — به مورای دوم دقت کن.',
    },
    feedback: {
      f1Fa: 'به نشانهٔ کوچک میان さ و き دقت کن.',
      f2HintFa: 'این واژه سه مورا دارد: さ + っ + き.',
      f3ExplainFa: 'نگارش درست さっき است؛ さき واژه‌ای دیگر با معنی «پیش/نوک» است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-asm-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'بخش‌بندی و خوانش درست این واژه را انتخاب کن. معنی: «نتیجه».',
    promptJa: 'けっか',
    promptJaReading: 'کِکّا',
    options: [
      {
        id: 'a',
        label: 'کِکّا',
      },
      {
        id: 'b',
        label: 'کِکا',
      },
      {
        id: 'c',
        label: 'کِکّو',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'نشانهٔ っ حذف شده است.',
      c: 'واکهٔ پایانی به‌اشتباه «اُ» خوانده شده است.',
    },
    feedback: {
      f1Fa: 'نقطهٔ مهم واژه، っ کوچک میان け و か است.',
      f2HintFa: 'سه مورا را بشمار: け — っ — か.',
      f3ExplainFa: 'けっか (kekka) به معنی «نتیجه» است؛ っ صدای k را مشدد می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-asm-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'خوانش درست این واژه را انتخاب کن. معنی: «همین چند لحظه پیش».',
    promptJa: 'さっき',
    promptJaReading: 'سَکّی',
    options: [
      {
        id: 'a',
        label: 'ساکی',
      },
      {
        id: 'b',
        label: 'سَکّی',
      },
      {
        id: 'c',
        label: 'ساتسوکی',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'っ کوچک حذف شده است.',
      c: 'つ بزرگ به‌جای っ کوچک آمده است.',
    },
    feedback: {
      f1Fa: 'به نشانهٔ کوچک بین さ و き توجه کن.',
      f2HintFa: 'سا — بست کوتاه — کی.',
      f3ExplainFa: 'さっき سه مورا دارد؛ っ پیش از き صدای k را مشدد می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-asm-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ «تمبر» را از میان گزینه‌ها پیدا کن.',
    options: [
      {
        id: 'a',
        label: 'きて',
      },
      {
        id: 'b',
        label: 'きって',
      },
      {
        id: 'c',
        label: 'きいて',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'نشانهٔ っ حذف شده است — ایست کوتاه ندارد.',
      c: 'به‌جای ایست کوتاه، واکهٔ بلند «ای» آمده است.',
    },
    feedback: {
      f1Fa: 'به اندازهٔ نشانهٔ دوم توجه کن.',
      f2HintFa: 'این واژه سه مورا دارد: き + っ + て.',
      f3ExplainFa: 'きって یعنی «تمبر» و با っ کوچک نوشته می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-h13-asm-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ «قهوه‌خانه» را از میان گزینه‌ها پیدا کن.',
    options: [
      {
        id: 'a',
        label: 'さっき',
      },
      {
        id: 'b',
        label: 'けっか',
      },
      {
        id: 'c',
        label: 'きっさてん',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«سَکّی» همین چند لحظه پیش است — ایستِ کوتاهش بعد از «سا».',
      b: '«کِکّا» یعنی نتیجه — ایستش بعد از «کِ»؛ واژهٔ درست پنج مورا دارد.',
    },
    feedback: {
      f1Fa: 'به نشانهٔ کوچک پس از き توجه کن.',
      f2HintFa: 'واژه پنج مورا دارد: き — っ — さ — て — ん.',
      f3ExplainFa: 'きっさてん یعنی «قهوه‌خانه». っ پیش از さ صدای s را مشدد می‌کند.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-m1-word-sushi',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['hira-su', 'hira-shi'],
    difficulty: 1,
    promptFa: 'این واژهٔ واقعی چه معنایی دارد؟',
    promptJa: 'すし',
    options: [
      {
        id: 'a',
        label: 'گربه',
      },
      {
        id: 'b',
        label: 'سوشی',
      },
      {
        id: 'c',
        label: 'ایستگاه',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'گربه = ねこ — واژهٔ دیگری از همین درس‌هاست؛ す شروعِ «سوشی» است.',
      c: 'ایستگاه = えき — با え شروع می‌شود، نه す.',
    },
    feedback: {
      f1Fa: 'کانا به کانا بخوان: す+し — «سوشی».',
      f2HintFa: 'غذای معروف ژاپنی که با برنج و ماهی درست می‌شود.',
      f3ExplainFa: 'すし = سوشی — واژهٔ میزبانِ کانای す.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-17-hira-reading-postcard',
  },
  {
    id: 'ex-kana-m1-word-eki',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['hira-e', 'hira-ki'],
    difficulty: 1,
    promptFa: 'این واژهٔ واقعی چه معنایی دارد؟',
    promptJa: 'えき',
    options: [
      {
        id: 'a',
        label: 'ایستگاه',
      },
      {
        id: 'b',
        label: 'شب',
      },
      {
        id: 'c',
        label: 'نام',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'شب = よる — با よ شروع می‌شود.',
      c: 'نام = なまえ — سه کاناست.',
    },
    feedback: {
      f1Fa: 'え+き — «اِکی».',
      f2HintFa: 'جایی که قطار می‌ایستد؛ واژهٔ میزبانِ کانای き.',
      f3ExplainFa: 'えき = ایستگاه.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-17-hira-reading-postcard',
  },
  {
    id: 'ex-kana-p3-rec-me',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-me',
    assessesConcepts: ['hira-me'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'め',
    options: [
      {
        id: 'a',
        label: '«مه»',
      },
      {
        id: 'b',
        label: '«نو»',
      },
      {
        id: 'c',
        label: '«مُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ぬ» حلقه در چپِ دُم دارد؛ め حلقه‌اش در راست است.',
      c: '「も» صدای «مُ» است — سه خطِ موازی؛ め حلقه دارد.',
    },
    feedback: {
      f1Fa: 'به جهت حلقه دقت کن — چپ است یا راست؟',
      f2HintFa: 'حلقهٔ این کانا در راستِ دُم است — گزینهٔ «نو» را حذف کن؛ حلقه‌اش چپ است.',
      f3ExplainFa: 'این 「め» است — حلقه در راست؛ 「ぬ» حلقه در چپِ دُم دارد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-me',
  },
  {
    id: 'ex-kana-p3-rec-ho',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ho',
    assessesConcepts: ['hira-ho'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ほ',
    options: [
      {
        id: 'a',
        label: '«هُ»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«فو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「は» چهار خط دارد؛ ほ همان は با یک خط اضافه است.',
      c: '「ふ» صدای «فو» است — شکل ابرمانند؛ ほ خطی است.',
    },
    feedback: {
      f1Fa: 'خط‌های افقی این کانا را بشمار.',
      f2HintFa: 'چهار خطِ (سه افقی + عمود) دارد — گزینهٔ «ها» را حذف کن؛ آن یک خط کمتر دارد.',
      f3ExplainFa: 'این 「ほ» است — は با یک خط اضافه؛ «هُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ho',
  },
  {
    id: 'ex-kana-p3-rec-ru',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ru',
    assessesConcepts: ['hira-ru'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'る',
    options: [
      {
        id: 'a',
        label: '«رو»',
      },
      {
        id: 'b',
        label: '«رُ»',
      },
      {
        id: 'c',
        label: '«او»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ろ» دُمِ صاف دارد؛ る دُمِ حلقه‌دار.',
      c: '「う» صدای «او» است — بی‌حلقه؛ る حلقهٔ پایین دارد.',
    },
    feedback: {
      f1Fa: 'به انتهای دُم نگاه کن — حلقه دارد یا صاف تمام می‌شود؟',
      f2HintFa: 'این کانا انتهایش حلقه دارد — گزینهٔ «رُ» را حذف کن؛ آن صاف تمام می‌شود.',
      f3ExplainFa: 'این 「る」 است — دُمِ حلقه‌دار؛ 「ろ» همان شکل بدون حلقهٔ پایانی است.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ru',
  },
  {
    id: 'ex-kana-p3-rec-he',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-he',
    assessesConcepts: ['hira-he'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'へ',
    options: [
      {
        id: 'a',
        label: '«هه»',
      },
      {
        id: 'b',
        label: '«کو»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「く» منقارش به راست باز می‌شود؛ へ به چپِ پایین.',
      c: '「ひ» صدای «هی» است — حلقه‌دار؛ へ تک‌خطِ مورب.',
    },
    feedback: {
      f1Fa: 'به جهتِ بازشدن منقار نگاه کن.',
      f2HintFa: 'منقارِ این کانا به چپِ پایین باز است — گزینهٔ «کو» را حذف کن؛ منقارش راست است.',
      f3ExplainFa: 'この 「へ» است — تک‌خطِ مورب با بازشدن به چپ؛ خوانش «هه».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-he',
  },
  {
    id: 'ex-kana-p3-lis-ne',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ne',
    assessesConcepts: ['hira-ne'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ね',
      },
      {
        id: 'b',
        label: 'れ',
      },
      {
        id: 'c',
        label: 'ぬ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「れ» صدای «ره» است — شنیده‌شده «نه» بود.',
      c: '「ぬ» صدای «نو» است — شنیده‌شده «نه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نه» بود — دوباره پخش کن.',
      f2HintFa: 'مصوت «اِ» بود — گزینهٔ 「ぬ」 را حذف کن؛ آن «نو» است.',
      f3ExplainFa: '「ね» با خوانش «نه» خوانده می‌شود — حلقه با پیچِ اضافه؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ne',
  },
  {
    id: 'ex-kana-p3-lis-mi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-mi',
    assessesConcepts: ['hira-mi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'み',
      },
      {
        id: 'b',
        label: 'め',
      },
      {
        id: 'c',
        label: 'し',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「め» صدای «مه» است — شنیده‌شده «می» بود.',
      c: '「し» صدای «شی» است — شنیده‌شده «می» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «می» بود — دوباره پخش کن.',
      f2HintFa: 'مصوت «ای» بود — گزینهٔ 「め」 را حذف کن؛ آن «مه» است.',
      f3ExplainFa: '「み» با خوانش «می» خوانده می‌شود — مانند ۲۱ فارسی؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mi',
  },
  {
    id: 'ex-kana-p3-rec-re',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-re',
    assessesConcepts: ['hira-re'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'れ',
    options: [
      {
        id: 'a',
        label: '«ره»',
      },
      {
        id: 'b',
        label: '«نه»',
      },
      {
        id: 'c',
        label: '«رو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ね» دُمش کوتاه و پیچ‌دار است؛ れ بلند و باز.',
      c: '「る» دُمِ حلقه‌دار دارد؛ れ بی‌حلقه تمام می‌شود.',
    },
    feedback: {
      f1Fa: 'به دُم این جفت نگاه کن — کوتاهِ پیچ یا بلندِ باز؟',
      f2HintFa: 'دُمِ این کانا بلند و باز است — گزینهٔ «نه» را حذف کن؛ دُمش کوتاه و پیچ‌دار است.',
      f3ExplainFa: 'この 「れ」 است — دُمِ بلندِ باز؛ 「ね» دُمش کوتاه و پیچ دارد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-re',
  },
  {
    id: 'ex-kana-p3-rcl-ro',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ro',
    assessesConcepts: ['hira-ro'],
    difficulty: 3,
    promptFa: 'کانای «رُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ろ',
      },
      {
        id: 'b',
        label: 'る',
      },
      {
        id: 'c',
        label: 'そ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「る» دُمِ حلقه‌دار دارد؛ ろ صاف تمام می‌شود.',
      c: '「そ» مسیر باز و خمیدهٔ زیگزاگ است؛ ろ حلقهٔ بسته دارد.',
    },
    feedback: {
      f1Fa: 'به انتهای دُم دو گزینهٔ اول دقت کن — حلقه یا صاف؟',
      f2HintFa: 'کانای «رُ» صاف تمام می‌شود — گزینهٔ 「そ」 را حذف کن؛ آن زیگزاگ است.',
      f3ExplainFa: 'この 「ろ» است — دُمِ صاف؛ 「る» همان است با حلقهٔ پایانی.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ro',
  },
  {
    id: 'ex-kana-p3-rec-ha',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'は',
    options: [
      {
        id: 'a',
        label: '«ها»',
      },
      {
        id: 'b',
        label: '«هُ»',
      },
      {
        id: 'c',
        label: '«ما»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ほ» یک خط اضافه دارد؛ は چهار ضربه و خطِ بالاییِ جداست.',
      c: '「ま» حلقهٔ بسته زیر خط دارد؛ ها دو خطِ سادهٔ متقاطع.',
    },
    feedback: {
      f1Fa: 'سه‌گانهٔ مشهور: は/ほ/ま — به شمار خط و حلقه نگاه کن.',
      f2HintFa: 'این کانا حلقه ندارد و چهار ضربه — گزینهٔ «ما» را حذف کن؛ آن حلقهٔ بسته دارد.',
      f3ExplainFa: 'は چهار ضربه و خطِ بالاییِ جداست؛ ほ همان は با یک خط اضافه؛ ま حلقهٔ بسته زیر خط دارد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ha',
  },
  {
    id: 'ex-kana-p3-dec-neko',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ne', 'hira-ko'],
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: گربه',
    promptJa: 'ねこ',
    promptJaReading: 'نِکو',
    options: [
      {
        id: 'a',
        label: '«نِکو»',
      },
      {
        id: 'b',
        label: '«کِنُو»',
      },
      {
        id: 'c',
        label: '«رِکُو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ترتیب وارونه است — از چپ: ね بعد こ.',
      c: '「れ» خوانش «ره» دارد؛ اینجا ね («نه») است — به حلقه و پیچِ آن دقت کن.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان.',
      f2HintFa: 'با «نِ» شروع کن — گزینه‌ای که با «کِ» یا «رِ» شروع می‌شود را حذف کن.',
      f3ExplainFa: 'ねこ = «نِکو» (گربه) — ね «نه» است، نه «ره»؛ به پیچِ آن دقت کن.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ne',
  },
  {
    id: 'ex-kana-p3-dec-kuruma',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ku', 'hira-ru', 'hira-ma'],
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: ماشین',
    promptJa: 'くるま',
    promptJaReading: 'کوروما',
    options: [
      {
        id: 'a',
        label: '«کوروما»',
      },
      {
        id: 'b',
        label: '«گوروما»',
      },
      {
        id: 'c',
        label: '«کُرومِ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'بی‌علامت است — «کُ»، نه «گُ».',
      c: '「ま» «ما» است، نه «مِ» — مصوت آخر را جابه‌جا نکن.',
    },
    feedback: {
      f1Fa: 'کانا به کانا: く+る+ま.',
      f2HintFa: 'با «کُ» شروع کن — گزینهٔ «گوروما» را حذف کن؛ داکوتنی ندارد.',
      f3ExplainFa: 'くるま = «کوروما» (ماشین) — سه ضربهٔ ساده.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-ma',
  },
  {
    id: 'ex-kana-p3-dec-hon',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-ho', 'hira-n'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کتاب',
    promptJa: 'ほん',
    promptJaReading: 'هُن',
    options: [
      {
        id: 'a',
        label: '«هُن»',
      },
      {
        id: 'b',
        label: '«هُون»',
      },
      {
        id: 'c',
        label: '«مُن»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کشش ندارد — ほ کوتاه است؛ «هُون» یعنی ほう+ن.',
      c: '「ま» «ما» است؛ ほ خطی است بدون حلقه.',
    },
    feedback: {
      f1Fa: 'کانا به کانا: ほ+ん.',
      f2HintFa: 'با «هُ» شروع کن — گزینهٔ «مُن» را حذف کن؛ کانای اول حلقهٔ بسته ندارد.',
      f3ExplainFa: 'ほん = «هُن» (کتاب) — ほ «هُ» + ん «ن».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ho',
  },
  {
    id: 'ex-kana-p3-rec-fu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-fu',
    assessesConcepts: ['hira-fu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ふ',
    options: [
      {
        id: 'a',
        label: '«فو»',
      },
      {
        id: 'b',
        label: '«هُ»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ほ» چهار خط دارد؛ ふ شکل ابرمانند است.',
      c: '「ひ» حلقهٔ باز دارد؛ へ و ほ با آن اشتباه می‌شوند، نه ふ.',
    },
    feedback: {
      f1Fa: 'به شکل کلی نگاه کن — خطی است یا منحنی؟',
      f2HintFa: 'این کانا ابرمانند است — گزینهٔ «هُ» را حذف کن؛ آن چهار خط دارد.',
      f3ExplainFa: 'この 「ふ」 است — ابرِ دوکوچه؛ خوانش «فو».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-fu',
  },
  {
    id: 'ex-kana-p4-rec-wo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-wo',
    assessesConcepts: ['hira-wo'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'を',
    options: [
      {
        id: 'a',
        label: '«اُ»',
      },
      {
        id: 'b',
        label: '«وا»',
      },
      {
        id: 'c',
        label: '«او»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「わ» خوانش «وا» دارد — خانوادهٔ «و» اما تخت.',
      c: '「う» صدای «او» است — بی‌حلقه.',
    },
    feedback: {
      f1Fa: 'این کانا در خانوادهٔ «و» است اما خوانش ویژه دارد.',
      f2HintFa: 'این کانا ذرهٔ مفعول ژاپنی است و خوانشش با お فرق دارد — گزینهٔ «او» را حذف کن؛ آن う است.',
      f3ExplainFa: 'この 「を» است — خوانش «اُ»؛ فقط به‌عنوان ذرهٔ مفعول به کار می‌رود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wo',
  },
  {
    id: 'ex-kana-p4-rec-wa',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'わ',
    options: [
      {
        id: 'a',
        label: '«وا»',
      },
      {
        id: 'b',
        label: '«ره»',
      },
      {
        id: 'c',
        label: '«نه»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「れ» دُمِ بلندِ باز دارد؛ わ تخت با دُمِ گردِ پایین است.',
      c: '「ね» دُمِ کوتاهِ پیچ‌دار دارد؛ わ بی‌پیچ است.',
    },
    feedback: {
      f1Fa: 'سه‌گانهٔ مشهور れ/わ/ね — به دُم‌شان نگاه کن.',
      f2HintFa: 'این کانا تخت با دُمِ گردِ پایین است — گزینهٔ «نه» را حذف کن؛ آن پیچِ اضافه دارد.',
      f3ExplainFa: 'ね دُمِ کوتاهِ پیچ‌دار؛ れ بلند و باز؛ わ تخت با دُمِ گردِ پایین.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wa',
  },
  {
    id: 'ex-kana-p4-lis-yu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-yu',
    assessesConcepts: ['hira-yu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ゆ',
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
    distractorRationaleFa: {
      b: '「よ» صدای «یُ» است — شنیده‌شده «یو» بود.',
      c: '「や» صدای «یا» است — شنیده‌شده «یو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یو» بود — دوباره پخش کن.',
      f2HintFa: 'مصوت «او» بود — گزینهٔ 「や」 را حذف کن؛ آن «یا» است.',
      f3ExplainFa: '「ゆ» با خوانش «یو» خوانده می‌شود — ماهیMANند با دُم؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yu',
  },
  {
    id: 'ex-kana-p4-lis-wa',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 3,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'わ',
      },
      {
        id: 'b',
        label: 'れ',
      },
      {
        id: 'c',
        label: 'ね',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「れ» صدای «ره» است — شنیده‌شده «وا» بود.',
      c: '「ね» صدای «نه» است — شنیده‌شده «وا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «وا» بود — دوباره پخش کن.',
      f2HintFa: 'صدا با «و» شروع می‌شود — گزینهٔ 「ね」 را حذف کن؛ آن با «ن» شروع می‌شود.',
      f3ExplainFa: '「わ» با خوانش «وا» خوانده می‌شود — تخت با دُمِ گرد؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wa',
  },
  {
    id: 'ex-kana-p4-rec-ne',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ne',
    assessesConcepts: ['hira-ne'],
    difficulty: 3,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ね',
    options: [
      {
        id: 'a',
        label: '«نه»',
      },
      {
        id: 'b',
        label: '«وا»',
      },
      {
        id: 'c',
        label: '«ره»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「わ» تخت با دُمِ گردِ پایین است؛ ね پیچِ کامل دارد.',
      c: '「れ» دُمِ بلندِ باز دارد؛ ね کوتاه و پیچ‌دار.',
    },
    feedback: {
      f1Fa: 'سه‌گانهٔ れ/わ/ね — دُم‌ها را مقایسه کن.',
      f2HintFa: 'دُمِ این کانا کوتاه و پیچ‌دار است — گزینهٔ «ره» را حذف کن؛ آن بلند و باز است.',
      f3ExplainFa: 'ね دُمِ کوتاهِ پیچ‌دار؛ れ بلند و باز؛ わ تخت با دُمِ گردِ پایین.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ne',
  },
  {
    id: 'ex-kana-p4-rcl-ho',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ho',
    assessesConcepts: ['hira-ho'],
    difficulty: 3,
    promptFa: 'کانای «هُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ほ',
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
      b: '「は» یک خط کمتر دارد — چهار ضربه.',
      c: '「ま» حلقهٔ بسته زیر خط دارد.',
    },
    feedback: {
      f1Fa: 'سه‌گانهٔ は/ほ/ま — شمار خط و حلقه را مقایسه کن.',
      f2HintFa: 'کانای «هُ» پنج تکه دارد (چهار خط + عمود) — گزینهٔ 「ま」 را حذف کن؛ آن حلقهٔ بسته دارد.',
      f3ExplainFa: 'この 「ほ» است — は با یک خط اضافه؛ 「ま» حلقهٔ بسته زیر خط دارد.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ho',
  },
  {
    id: 'ex-kana-p4-dec-watashi',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    assessesConcepts: ['hira-wa', 'hira-ta', 'hira-shi'],
    difficulty: 3,
    promptFa: 'این واژه را بخوان — راهنمایی: من',
    promptJa: 'わたし',
    promptJaReading: 'واتاشی',
    options: [
      {
        id: 'a',
        label: '«واتاشی»',
      },
      {
        id: 'b',
        label: '«راتاشی»',
      },
      {
        id: 'c',
        label: '«واتاسی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ら» «را» است؛ わ تخت با دُمِ گرد است.',
      c: '「し» خوانش «شی» دارد — با س تمام نمی‌شود.',
    },
    feedback: {
      f1Fa: 'کانای اول را با دقت ببین — わ یا ら؟',
      f2HintFa: 'کانای اول わ است — گزینهٔ «راتاشی» را حذف کن.',
      f3ExplainFa: 'わたし = «واتاشی» (من) — わ «وا» + た + し.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wa',
  },
  {
    id: 'ex-kana-p3-rec2-a',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-a',
    assessesConcepts: ['hira-a'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'あ',
    options: [
      {
        id: 'a',
        label: '«اُ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«اُ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «あ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «あ» با خوانش «آ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-a',
  },
  {
    id: 'ex-kana-p3-rec2-i',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-i',
    assessesConcepts: ['hira-i'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'い',
    options: [
      {
        id: 'a',
        label: '«ری»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ری» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «い» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «い» با خوانش «ای» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-i',
  },
  {
    id: 'ex-kana-p3-rcl2-i',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-i',
    assessesConcepts: ['hira-i'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «ای» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'り',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «ری» است — «ای» را جست‌وجو کن.',
      b: 'این شکل «آ» است — «ای» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «ای» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «ای» در نوشتار شبیه «い» است.',
      f3ExplainFa: 'کانای «い» با خوانش «ای» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-i',
  },
  {
    id: 'ex-kana-p3-rec2-u',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-u',
    assessesConcepts: ['hira-u'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'う',
    options: [
      {
        id: 'a',
        label: '«را»',
      },
      {
        id: 'b',
        label: '«او»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«را» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «う» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «う» با خوانش «او» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-u',
  },
  {
    id: 'ex-kana-p3-rcl2-u',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-u',
    assessesConcepts: ['hira-u'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «او» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'う',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «را» است — «او» را جست‌وجو کن.',
      b: 'این شکل «آ» است — «او» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «او» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «او» در نوشتار شبیه «う» است.',
      f3ExplainFa: 'کانای «う» با خوانش «او» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-u',
  },
  {
    id: 'ex-kana-p3-rec2-e',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-e',
    assessesConcepts: ['hira-e'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'え',
    options: [
      {
        id: 'a',
        label: '«اِ»',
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
      f1Fa: 'به شکل دقت کن — این «え» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «え» با خوانش «اِ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-e',
  },
  {
    id: 'ex-kana-p3-rcl2-e',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-e',
    assessesConcepts: ['hira-e'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «اِ» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'え',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «اِ» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «اِ» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «اِ» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «اِ» در نوشتار شبیه «え» است.',
      f3ExplainFa: 'کانای «え» با خوانش «اِ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-e',
  },
  {
    id: 'ex-kana-p3-rcl2-o',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-o',
    assessesConcepts: ['hira-o'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «اُ» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'お',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «اُ» را جست‌وجو کن.',
      b: 'این شکل «ای» است — «اُ» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «اُ» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «اُ» در نوشتار شبیه «お» است.',
      f3ExplainFa: 'کانای «お» با خوانش «اُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-02-hira-vowels-card-hira-o',
  },
  {
    id: 'ex-kana-p3-rec2-ka',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'か',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«کا»',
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
      f1Fa: 'به شکل دقت کن — این «か» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «か» با خوانش «کا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ka',
  },
  {
    id: 'ex-kana-p3-rcl2-ka',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «کا» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'か',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «کا» را جست‌وجو کن.',
      b: 'این شکل «ای» است — «کا» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «کا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «کا» در نوشتار شبیه «か» است.',
      f3ExplainFa: 'کانای «か» با خوانش «کا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ka',
  },
  {
    id: 'ex-kana-p3-rcl2-ki',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «کی» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'き',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «سا» است — «کی» را جست‌وجو کن.',
      c: 'این شکل «آ» است — «کی» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «کی» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «کی» در نوشتار شبیه «き» است.',
      f3ExplainFa: 'کانای «き» با خوانش «کی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ki',
  },
  {
    id: 'ex-kana-p3-rec2-ku',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ku',
    assessesConcepts: ['hira-ku'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'く',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«هه»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«هه» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «く» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «く» با خوانش «کو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ku',
  },
  {
    id: 'ex-kana-p3-rcl2-ku',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ku',
    assessesConcepts: ['hira-ku'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «کو» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'へ',
      },
      {
        id: 'b',
        label: 'く',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «هه» است — «کو» را جست‌وجو کن.',
      c: 'این شکل «آ» است — «کو» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «کو» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «کو» در نوشتار شبیه «く» است.',
      f3ExplainFa: 'کانای «く» با خوانش «کو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ku',
  },
  {
    id: 'ex-kana-p3-rec2-ke',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ke',
    assessesConcepts: ['hira-ke'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'け',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«که»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «け» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «け» با خوانش «که» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ke',
  },
  {
    id: 'ex-kana-p3-rcl2-ke',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ke',
    assessesConcepts: ['hira-ke'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «که» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'け',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این شکل «آ» است — «که» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «که» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «که» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «که» در نوشتار شبیه «け» است.',
      f3ExplainFa: 'کانای «け» با خوانش «که» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ke',
  },
  {
    id: 'ex-kana-p3-rec2-ko',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ko',
    assessesConcepts: ['hira-ko'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'こ',
    options: [
      {
        id: 'a',
        label: '«کُ»',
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
      f1Fa: 'به شکل دقت کن — این «こ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «こ» با خوانش «کُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ko',
  },
  {
    id: 'ex-kana-p3-rcl2-sa',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «سا» را دارد؟',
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
        label: 'ち',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «کی» است — «سا» را جست‌وجو کن.',
      c: 'این شکل «چی» است — «سا» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «سا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «سا» در نوشتار شبیه «さ» است.',
      f3ExplainFa: 'کانای «さ» با خوانش «سا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-sa',
  },
  {
    id: 'ex-kana-p3-rec2-su',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'す',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«سو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «す» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «す» با خوانش «سو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-su',
  },
  {
    id: 'ex-kana-p3-rcl2-su',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «سو» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'す',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این شکل «آ» است — «سو» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «سو» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «سو» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «سو» در نوشتار شبیه «す» است.',
      f3ExplainFa: 'کانای «す» با خوانش «سو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-su',
  },
  {
    id: 'ex-kana-p3-rec2-se',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-se',
    assessesConcepts: ['hira-se'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'せ',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«سه»',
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
      f1Fa: 'به شکل دقت کن — این «せ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «せ» با خوانش «سه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-se',
  },
  {
    id: 'ex-kana-p3-rcl2-se',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-se',
    assessesConcepts: ['hira-se'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «سه» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'せ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «سه» را جست‌وجو کن.',
      b: 'این شکل «ای» است — «سه» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «سه» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «سه» در نوشتار شبیه «せ» است.',
      f3ExplainFa: 'کانای «せ» با خوانش «سه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-se',
  },
  {
    id: 'ex-kana-p3-rec2-so',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-so',
    assessesConcepts: ['hira-so'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'そ',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«سُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «そ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «そ» با خوانش «سُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-so',
  },
  {
    id: 'ex-kana-p3-rcl2-ta',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ta',
    assessesConcepts: ['hira-ta'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «تا» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «تا» را جست‌وجو کن.',
      b: 'این شکل «ای» است — «تا» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «تا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «تا» در نوشتار شبیه «た» است.',
      f3ExplainFa: 'کانای «た» با خوانش «تا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-ta',
  },
  {
    id: 'ex-kana-p3-rcl2-chi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-chi',
    assessesConcepts: ['hira-chi'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «چی» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ち',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «سا» است — «چی» را جست‌وجو کن.',
      c: 'این شکل «آ» است — «چی» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «چی» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «چی» در نوشتار شبیه «ち» است.',
      f3ExplainFa: 'کانای «ち» با خوانش «چی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-chi',
  },
  {
    id: 'ex-kana-p3-rec2-te',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-te',
    assessesConcepts: ['hira-te'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'て',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«ته»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «て» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «て» با خوانش «ته» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-te',
  },
  {
    id: 'ex-kana-p3-rcl2-te',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-te',
    assessesConcepts: ['hira-te'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «ته» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'て',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این شکل «آ» است — «ته» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «ته» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «ته» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «ته» در نوشتار شبیه «て» است.',
      f3ExplainFa: 'کانای «て» با خوانش «ته» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-te',
  },
  {
    id: 'ex-kana-p3-rcl2-na',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-na',
    assessesConcepts: ['hira-na'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «نا» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'な',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «نا» را جست‌وجو کن.',
      b: 'این شکل «ای» است — «نا» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «نا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «نا» در نوشتار شبیه «な» است.',
      f3ExplainFa: 'کانای «な» با خوانش «نا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-na',
  },
  {
    id: 'ex-kana-p3-rec2-ni',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ni',
    assessesConcepts: ['hira-ni'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'に',
    options: [
      {
        id: 'a',
        label: '«نی»',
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
      f1Fa: 'به شکل دقت کن — این «に» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «に» با خوانش «نی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-ni',
  },
  {
    id: 'ex-kana-p3-rec2-no',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-no',
    assessesConcepts: ['hira-no'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'の',
    options: [
      {
        id: 'a',
        label: '«نُ»',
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
      f1Fa: 'به شکل دقت کن — این «の» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «の» با خوانش «نُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-no',
  },
  {
    id: 'ex-kana-p3-rcl2-no',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-no',
    assessesConcepts: ['hira-no'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «نُ» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'の',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «نُ» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «نُ» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «نُ» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «نُ» در نوشتار شبیه «の» است.',
      f3ExplainFa: 'کانای «の» با خوانش «نُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-no',
  },
  {
    id: 'ex-kana-p3-rcl2-n',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «ن» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'ん',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «ن» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «ن» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «ن» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: '«ん» به‌تنهایی هجا نیست — فقط با واکه‌ای که پیشش می‌آید تمام می‌شود (مورای بینی‌دار).',
      f3ExplainFa: 'کانای «ん» با خوانش «ن» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-08-hira-n-card-hira-n',
  },
  {
    id: 'ex-kana-p3-rcl2-ha',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «ها» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'ほ',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'は',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «بُ» است — «ها» را جست‌وجو کن.',
      b: 'این شکل «آ» است — «ها» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «ها» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «ها» در نوشتار شبیه «は» است.',
      f3ExplainFa: 'کانای «は» با خوانش «ها» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-ha',
  },
  {
    id: 'ex-kana-p3-rec2-hi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'ひ',
    options: [
      {
        id: 'a',
        label: '«هی»',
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
      f1Fa: 'به شکل دقت کن — این «ひ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ひ» با خوانش «هی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-hi',
  },
  {
    id: 'ex-kana-p3-rcl2-hi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «هی» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'ひ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «هی» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «هی» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «هی» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «هی» در نوشتار شبیه «ひ» است.',
      f3ExplainFa: 'کانای «ひ» با خوانش «هی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-hi',
  },
  {
    id: 'ex-kana-p3-rcl2-fu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-fu',
    assessesConcepts: ['hira-fu'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «فو» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'ふ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «فو» را جست‌وجو کن.',
      b: 'این شکل «ای» است — «فو» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «فو» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «فو» در نوشتار شبیه «ふ» است.',
      f3ExplainFa: 'کانای «ふ» با خوانش «فو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-fu',
  },
  {
    id: 'ex-kana-p3-rec2-ma',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ma',
    assessesConcepts: ['hira-ma'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'ま',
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
      f1Fa: 'به شکل دقت کن — این «ま» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ま» با خوانش «ما» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-ma',
  },
  {
    id: 'ex-kana-p3-rcl2-ma',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ma',
    assessesConcepts: ['hira-ma'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «ما» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «ما» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «ما» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «ما» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «ما» در نوشتار شبیه «ま» است.',
      f3ExplainFa: 'کانای «ま» با خوانش «ما» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-ma',
  },
  {
    id: 'ex-kana-p3-rec2-mi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-mi',
    assessesConcepts: ['hira-mi'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'み',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«می»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «み» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «み» با خوانش «می» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mi',
  },
  {
    id: 'ex-kana-p3-rec2-mu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-mu',
    assessesConcepts: ['hira-mu'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'む',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«مو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «む» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «む» با خوانش «مو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mu',
  },
  {
    id: 'ex-kana-p3-rcl2-mu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-mu',
    assessesConcepts: ['hira-mu'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «مو» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'む',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این شکل «آ» است — «مو» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «مو» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «مو» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «مو» در نوشتار شبیه «む» است.',
      f3ExplainFa: 'کانای «む» با خوانش «مو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mu',
  },
  {
    id: 'ex-kana-p3-rcl2-me',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-me',
    assessesConcepts: ['hira-me'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «مه» را دارد؟',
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
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-me',
  },
  {
    id: 'ex-kana-p3-rec2-mo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-mo',
    assessesConcepts: ['hira-mo'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'も',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«مُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «も» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «も» با خوانش «مُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mo',
  },
  {
    id: 'ex-kana-p3-rcl2-mo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-mo',
    assessesConcepts: ['hira-mo'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «مُ» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'も',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این شکل «آ» است — «مُ» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «مُ» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «مُ» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «مُ» در نوشتار شبیه «も» است.',
      f3ExplainFa: 'کانای «も» با خوانش «مُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mo',
  },
  {
    id: 'ex-kana-p3-rec2-ya',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ya',
    assessesConcepts: ['hira-ya'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'や',
    options: [
      {
        id: 'a',
        label: '«یا»',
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
      f1Fa: 'به شکل دقت کن — این «や» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «や» با خوانش «یا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-ya',
  },
  {
    id: 'ex-kana-p3-rcl2-ya',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ya',
    assessesConcepts: ['hira-ya'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «یا» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «یا» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «یا» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «یا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «یا» در نوشتار شبیه «や» است.',
      f3ExplainFa: 'کانای «や» با خوانش «یا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-ya',
  },
  {
    id: 'ex-kana-p3-rec2-yu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-yu',
    assessesConcepts: ['hira-yu'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'ゆ',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«یو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ゆ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ゆ» با خوانش «یو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yu',
  },
  {
    id: 'ex-kana-p3-rec2-yo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-yo',
    assessesConcepts: ['hira-yo'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'よ',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«یُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«آ» صدای کانای دیگری است.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «よ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «よ» با خوانش «یُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yo',
  },
  {
    id: 'ex-kana-p3-rcl2-yo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-yo',
    assessesConcepts: ['hira-yo'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «یُ» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'よ',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این شکل «آ» است — «یُ» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «یُ» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «یُ» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «یُ» در نوشتار شبیه «よ» است.',
      f3ExplainFa: 'کانای «よ» با خوانش «یُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yo',
  },
  {
    id: 'ex-kana-p3-rec2-ra',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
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
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ra',
  },
  {
    id: 'ex-kana-p3-rcl2-ra',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «را» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'う',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'این شکل «او» است — «را» را جست‌وجو کن.',
      c: 'این شکل «آ» است — «را» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «را» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «را» در نوشتار شبیه «ら» است.',
      f3ExplainFa: 'کانای «ら» با خوانش «را» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ra',
  },
  {
    id: 'ex-kana-p3-rec2-ri',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ri',
    assessesConcepts: ['hira-ri'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'り',
    options: [
      {
        id: 'a',
        label: '«ای»',
      },
      {
        id: 'b',
        label: '«ری»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ای» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «り» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «り» با خوانش «ری» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ri',
  },
  {
    id: 'ex-kana-p3-rcl2-ri',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ri',
    assessesConcepts: ['hira-ri'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «ری» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «ای» است — «ری» را جست‌وجو کن.',
      b: 'این شکل «آ» است — «ری» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «ری» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «ری» در نوشتار شبیه «り» است.',
      f3ExplainFa: 'کانای «り» با خوانش «ری» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ri',
  },
  {
    id: 'ex-kana-p3-rcl2-ru',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ru',
    assessesConcepts: ['hira-ru'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «رو» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'ろ',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'る',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'این شکل «رُ» است — «رو» را جست‌وجو کن.',
      b: 'این شکل «آ» است — «رو» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «رو» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «رو» در نوشتار شبیه «る» است.',
      f3ExplainFa: 'کانای «る» با خوانش «رو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ru',
  },
  {
    id: 'ex-kana-p3-rcl2-re',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-re',
    assessesConcepts: ['hira-re'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «ره» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'ね',
      },
      {
        id: 'b',
        label: 'れ',
      },
      {
        id: 'c',
        label: 'わ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «نه» است — «ره» را جست‌وجو کن.',
      c: 'این شکل «وا» است — «ره» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «ره» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «ره» در نوشتار شبیه «れ» است.',
      f3ExplainFa: 'کانای «れ» با خوانش «ره» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-re',
  },
  {
    id: 'ex-kana-p3-rec2-ro',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ro',
    assessesConcepts: ['hira-ro'],
    difficulty: 1,
    promptFa: 'به این نشانهٔ ژاپنی نگاه کن: کدام خوانش فارسی درست است؟',
    promptJa: 'ろ',
    options: [
      {
        id: 'a',
        label: '«رو»',
      },
      {
        id: 'b',
        label: '«رُ»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«رو» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'به شکل دقت کن — این «ろ» است.',
      f2HintFa: 'به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.',
      f3ExplainFa: 'کانای «ろ» با خوانش «رُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ro',
  },
  {
    id: 'ex-kana-p3-rcl2-wo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-wo',
    assessesConcepts: ['hira-wo'],
    difficulty: 2,
    promptFa: 'کدام کانا این صدای «اُ» را دارد؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'を',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'این شکل «آ» است — «اُ» را جست‌وجو کن.',
      c: 'این شکل «ای» است — «اُ» را جست‌وجو کن.',
    },
    feedback: {
      f1Fa: 'شکل کانای «اُ» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.',
      f2HintFa: 'کانای «اُ» در نوشتار شبیه «を» است.',
      f3ExplainFa: 'کانای «を» با خوانش «اُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wo',
  },
  {
    id: 'ex-kana-k1-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wa',
    assessesConcepts: ['hira-wa'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'れ',
      },
      {
        id: 'b',
        label: 'ね',
      },
      {
        id: 'c',
        label: 'わ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«れ» صدای «ره» است — شنیده‌شده «وا» بود.',
      b: '«ね» صدای «نه» است — شنیده‌شده «وا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «وا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «وا» را جست‌وجو کن.',
      f3ExplainFa: '«わ» با خوانش «وا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k1-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wo',
    assessesConcepts: ['hira-wo'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'を',
      },
      {
        id: 'b',
        label: 'わ',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«わ» صدای «وا» است — شنیده‌شده «اُ» بود.',
      c: '«あ» صدای «آ» است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.',
      f3ExplainFa: '«を» با خوانش «اُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k1-rec-kata-a',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-a',
    assessesConcepts: ['kata-a'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ア',
    options: [
      {
        id: 'a',
        label: '«او»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «او» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ア» است — خانهٔ واکِ اول؛ عضو ردیف آ.',
      f2HintFa: 'شکل را با یادسپارش بسنج: خانهٔ واکِ اول — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ア در هیراگانا/کاتاکانا با خوانش «آ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-a',
  },
  {
    id: 'ex-kana-k1-rec-kata-i',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-i',
    assessesConcepts: ['kata-i'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'イ',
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
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «او» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «イ» است — دو تا ۱ مستقیم؛ عضو ردیف آ.',
      f2HintFa: 'شکل را با یادسپارش بسنج: دو تا ۱ مستقیم — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای イ در هیراگانا/کاتاکانا با خوانش «ای» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-i',
  },
  {
    id: 'ex-kana-k1-rec-kata-u',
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
      f1Fa: 'این «ウ» است — سقفِ یک‌شیب؛ عضو ردیف آ.',
      f2HintFa: 'شکل را با یادسپارش بسنج: سقفِ یک‌شیب — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ウ در هیراگانا/کاتاکانا با خوانش «او» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-u',
  },
  {
    id: 'ex-kana-k1-rec-kata-o',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-o',
    assessesConcepts: ['kata-o'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'オ',
    options: [
      {
        id: 'a',
        label: '«ای»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«اُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «ای» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «オ» است — صندلیِ راحت؛ عضو ردیف آ.',
      f2HintFa: 'شکل را با یادسپارش بسنج: صندلیِ راحت — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای オ در هیراگانا/کاتاکانا با خوانش «اُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-o',
  },
  {
    id: 'ex-kana-k1-rec-kata-e',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-e',
    assessesConcepts: ['kata-e'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'エ',
    options: [
      {
        id: 'a',
        label: '«اِ»',
      },
      {
        id: 'b',
        label: '«یو»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«یو» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «エ» است — پلهٔ صنعتی؛ عضو ردیف آ. قاطی‌پذیرهایش را بعداً در مسیر می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa: 'شکل را با یادسپارش بسنج: پلهٔ صنعتی — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای エ در هیراگانا/کاتاکانا با خوانش «اِ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-e',
  },
  {
    id: 'ex-kana-k1-rcl-kata-a',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-a',
    assessesConcepts: ['kata-a'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «آ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'ア',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«あ» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «آ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«آ» = ア.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-a',
  },
  {
    id: 'ex-kana-k1-rcl-kata-i',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-i',
    assessesConcepts: ['kata-i'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «ای» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'イ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: '«い» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «ای» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«ای» = イ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-i',
  },
  {
    id: 'ex-kana-k1-rcl-kata-u',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-u',
    assessesConcepts: ['kata-u'],
    difficulty: 2,
    promptFa: 'کانای «او» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'ウ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «او» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«او» = ウ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-u',
  },
  {
    id: 'ex-kana-k1-rcl-kata-e',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-e',
    assessesConcepts: ['kata-e'],
    difficulty: 2,
    promptFa: 'کانای «اِ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'ウ',
      },
      {
        id: 'c',
        label: 'エ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «اِ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«اِ» = エ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-e',
  },
  {
    id: 'ex-kana-k1-rcl-kata-o',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-o',
    assessesConcepts: ['kata-o'],
    difficulty: 2,
    promptFa: 'کانای «اُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'オ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «اُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'خطِ افقیِ کوتاه روی یک نیم‌قوس — کانای هدف کاتاکاناست؛ شکل هیراگانای مشابه را حذف کن.',
      f3ExplainFa: '«اُ» = オ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-o',
  },
  {
    id: 'ex-kana-k1-lis-kata-a',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-a',
    assessesConcepts: ['kata-a'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'ア',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«あ» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«い» صدای «ای» است — شنیده‌شده «آ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «آ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «آ» را جست‌وجو کن.',
      f3ExplainFa: '«ア» با خوانش «آ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-a',
  },
  {
    id: 'ex-kana-k1-lis-kata-i',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-i',
    assessesConcepts: ['kata-i'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'イ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«あ» صدای «آ» است — شنیده‌شده «ای» بود.',
      c: '«い» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ای» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ای» را جست‌وجو کن.',
      f3ExplainFa: '«イ» با خوانش «ای» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-i',
  },
  {
    id: 'ex-kana-k1-lis-kata-u',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-u',
    assessesConcepts: ['kata-u'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'ウ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«い» صدای «ای» است — شنیده‌شده «او» بود.',
      b: '«あ» صدای «آ» است — شنیده‌شده «او» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «او» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «او» را جست‌وجو کن.',
      f3ExplainFa: '«ウ» با خوانش «او» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-u',
  },
  {
    id: 'ex-kana-k1-lis-kata-e',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-e',
    assessesConcepts: ['kata-e'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'ウ',
      },
      {
        id: 'c',
        label: 'エ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«あ» صدای «آ» است — شنیده‌شده «اِ» بود.',
      b: '«ウ» صدای «او» است — شنیده‌شده «اِ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اِ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اِ» را جست‌وجو کن.',
      f3ExplainFa: '«エ» با خوانش «اِ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-e',
  },
  {
    id: 'ex-kana-k1-lis-kata-o',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-o',
    assessesConcepts: ['kata-o'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'あ',
      },
      {
        id: 'b',
        label: 'オ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«あ» صدای «آ» است — شنیده‌شده «اُ» بود.',
      c: '«い» صدای «ای» است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.',
      f3ExplainFa: '«オ» با خوانش «اُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-18-kata-vowels-card-kata-o',
  },
  {
    id: 'ex-kana-k2-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-a',
    assessesConcepts: ['kata-a'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ア',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'い',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«あ» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«い» صدای «ای» است — شنیده‌شده «آ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «آ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «آ» را جست‌وجو کن.',
      f3ExplainFa: '«ア» با خوانش «آ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k2-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-i',
    assessesConcepts: ['kata-i'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'イ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«い» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      b: '«あ» صدای «آ» است — شنیده‌شده «ای» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ای» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ای» را جست‌وجو کن.',
      f3ExplainFa: '«イ» با خوانش «ای» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k2-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-u',
    assessesConcepts: ['kata-u'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'い',
      },
      {
        id: 'b',
        label: 'あ',
      },
      {
        id: 'c',
        label: 'ウ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«い» صدای «ای» است — شنیده‌شده «او» بود.',
      b: '«あ» صدای «آ» است — شنیده‌شده «او» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «او» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «او» را جست‌وجو کن.',
      f3ExplainFa: '«ウ» با خوانش «او» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k7-rec-kata-ka',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ka',
    assessesConcepts: ['kata-ka'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'カ',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«کی»',
      },
      {
        id: 'c',
        label: '«کو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کی» صدای کانای دیگری است.',
      c: '«کو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «カ» است — کاِ آجری (カ)؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: کاِ آجری (カ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای カ در هیراگانا/کاتاکانا با خوانش «کا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ka',
  },
  {
    id: 'ex-kana-k7-rec-kata-ki',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ki',
    assessesConcepts: ['kata-ki'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'キ',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«کا»',
      },
      {
        id: 'c',
        label: '«کو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«کا» صدای کانای دیگری است.',
      c: '«کو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «キ» است — کلیدِ صنعتی (キ)؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: کلیدِ صنعتی (キ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای キ در هیراگانا/کاتاکانا با خوانش «کی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ki',
  },
  {
    id: 'ex-kana-k7-rec-kata-ku',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ku',
    assessesConcepts: ['kata-ku'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ク',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«که»',
      },
      {
        id: 'c',
        label: '«کا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«که» صدای کانای دیگری است.',
      c: '«کا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ク» است — کو از پهلو؛ عضو ردیف کا.',
      f2HintFa: 'به شکل دقت کن: دو ضربه و پایینش کوتاه — گزینهٔ درست همین است.',
      f3ExplainFa: 'کانای ク در هیراگانا/کاتاکانا با خوانش «کو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ku',
  },
  {
    id: 'ex-kana-k7-rec-kata-ko',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ko',
    assessesConcepts: ['kata-ko'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'コ',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«کا»',
      },
      {
        id: 'c',
        label: '«کُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «کی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«کا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «コ» است — کو دو خط (コ)؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: کو دو خط (コ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای コ در هیراگانا/کاتاکانا با خوانش «کُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ko',
  },
  {
    id: 'ex-kana-k7-rec-kata-ke',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ke',
    assessesConcepts: ['kata-ke'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ケ',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«که»',
      },
      {
        id: 'c',
        label: '«کا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «کو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«کا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ケ» است — تک‌شاخِ که؛ عضو ردیف کا. قاطی‌پذیرِ رایجش «ク» است.',
      f2HintFa: 'ケ یک‌ضربه است؛ ク دوتکه. همین نشانه، «ケ» را از «ク» جدا می‌کند.',
      f3ExplainFa: 'کانای ケ در هیراگانا/کاتاکانا با خوانش «که» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ke',
  },
  {
    id: 'ex-kana-k7-rcl-kata-ka',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ka',
    assessesConcepts: ['kata-ka'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «کا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'か',
      },
      {
        id: 'b',
        label: 'カ',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«か» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «کا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«کا» = カ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ka',
  },
  {
    id: 'ex-kana-k7-rcl-kata-ki',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ki',
    assessesConcepts: ['kata-ki'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «کی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'キ',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: '«き» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «کی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«کی» = キ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ki',
  },
  {
    id: 'ex-kana-k7-rcl-kata-ku',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ku',
    assessesConcepts: ['kata-ku'],
    difficulty: 2,
    promptFa: 'کانای «کو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ケ',
      },
      {
        id: 'b',
        label: 'ク',
      },
      {
        id: 'c',
        label: 'か',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «کو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«کو» = ク.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ku',
  },
  {
    id: 'ex-kana-k7-rcl-kata-ke',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ke',
    assessesConcepts: ['kata-ke'],
    difficulty: 2,
    promptFa: 'کانای «که» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ク',
      },
      {
        id: 'b',
        label: 'ケ',
      },
      {
        id: 'c',
        label: 'か',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «که» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «ク» قاطی نکن — کانای درست به خط کاتاکانا است.',
      f3ExplainFa: '«که» = ケ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ke',
  },
  {
    id: 'ex-kana-k7-rcl-kata-ko',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ko',
    assessesConcepts: ['kata-ko'],
    difficulty: 2,
    promptFa: 'کانای «کُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'か',
      },
      {
        id: 'b',
        label: 'コ',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «کُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa:
        'به شکل جفت اشتباه‌پذیرش دقت کن: با جفت‌های اشتباه‌پذیر آینده قاطی نکن — کانای درست به خط کاتاکانا است.',
      f3ExplainFa: '«کُ» = コ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ko',
  },
  {
    id: 'ex-kana-k7-lis-kata-ka',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ka',
    assessesConcepts: ['kata-ka'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'か',
      },
      {
        id: 'b',
        label: 'カ',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«か» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«き» صدای «کی» است — شنیده‌شده «کا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کا» را جست‌وجو کن.',
      f3ExplainFa: '«カ» با خوانش «کا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ka',
  },
  {
    id: 'ex-kana-k7-lis-kata-ki',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ki',
    assessesConcepts: ['kata-ki'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'キ',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«か» صدای «کا» است — شنیده‌شده «کی» بود.',
      c: '«き» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کی» را جست‌وجو کن.',
      f3ExplainFa: '«キ» با خوانش «کی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ki',
  },
  {
    id: 'ex-kana-k7-lis-kata-ku',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ku',
    assessesConcepts: ['kata-ku'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ケ',
      },
      {
        id: 'b',
        label: 'ク',
      },
      {
        id: 'c',
        label: 'か',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ケ» صدای «که» است — شنیده‌شده «کو» بود.',
      c: '«か» صدای «کا» است — شنیده‌شده «کو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کو» را جست‌وجو کن.',
      f3ExplainFa: '«ク» با خوانش «کو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ku',
  },
  {
    id: 'ex-kana-k7-lis-kata-ke',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ke',
    assessesConcepts: ['kata-ke'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ク',
      },
      {
        id: 'b',
        label: 'ケ',
      },
      {
        id: 'c',
        label: 'か',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ク» صدای «کو» است — شنیده‌شده «که» بود.',
      c: '«か» صدای «کا» است — شنیده‌شده «که» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «که» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «که» را جست‌وجو کن.',
      f3ExplainFa: '«ケ» با خوانش «که» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ke',
  },
  {
    id: 'ex-kana-k7-lis-kata-ko',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ko',
    assessesConcepts: ['kata-ko'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'か',
      },
      {
        id: 'b',
        label: 'コ',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«か» صدای «کا» است — شنیده‌شده «کُ» بود.',
      c: '«き» صدای «کی» است — شنیده‌شده «کُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کُ» را جست‌وجو کن.',
      f3ExplainFa: '«コ» با خوانش «کُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-19-kata-ka-card-kata-ko',
  },
  {
    id: 'ex-kana-k8-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ka',
    assessesConcepts: ['kata-ka'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'カ',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«か» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«き» صدای «کی» است — شنیده‌شده «کا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کا» را جست‌وجو کن.',
      f3ExplainFa: '«カ» با خوانش «کا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ki',
    assessesConcepts: ['kata-ki'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'キ',
      },
      {
        id: 'b',
        label: 'か',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«か» صدای «کا» است — شنیده‌شده «کی» بود.',
      c: '«き» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کی» را جست‌وجو کن.',
      f3ExplainFa: '«キ» با خوانش «کی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ku',
    assessesConcepts: ['kata-ku'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'か',
      },
      {
        id: 'b',
        label: 'ケ',
      },
      {
        id: 'c',
        label: 'ク',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«か» صدای «کا» است — شنیده‌شده «کو» بود.',
      b: '«ケ» صدای «که» است — شنیده‌شده «کو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کو» را جست‌وجو کن.',
      f3ExplainFa: '«ク» با خوانش «کو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k4-rec-kata-sa',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-sa',
    assessesConcepts: ['kata-sa'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'サ',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«شی»',
      },
      {
        id: 'c',
        label: '«سو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«شی» صدای کانای دیگری است.',
      c: '«سو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «サ» است — ساِ صاف (サ)؛ عضو ردیف سا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ساِ صاف (サ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای サ در هیراگانا/کاتاکانا با خوانش «سا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-sa',
  },
  {
    id: 'ex-kana-k4-rec-kata-su',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-su',
    assessesConcepts: ['kata-su'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ス',
    options: [
      {
        id: 'a',
        label: '«سو»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«شی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«سا» صدای کانای دیگری است.',
      c: '«شی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ス» است — سوسیس روی سیخ (ス)؛ عضو ردیف سا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: سوسیس روی سیخ (ス) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ス در هیراگانا/کاتاکانا با خوانش «سو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-su',
  },
  {
    id: 'ex-kana-k4-rec-kata-shi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-shi',
    assessesConcepts: ['kata-shi'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'シ',
    options: [
      {
        id: 'a',
        label: '«شی»',
      },
      {
        id: 'b',
        label: '«تسو»',
      },
      {
        id: 'c',
        label: '«سا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«تسو» صدای کانای دیگری است.',
      c: '«سا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «シ» است — شی که خندید (シ)؛ عضو ردیف سا. قاطی‌پذیرش را در ایستگاهِ بعدی می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa: 'نقطه‌های «シ» بالای هم‌اند (مثل چشم‌ها) و موجش به سمت راست — همین نشانه، «シ» را از جفتش جدا می‌کند.',
      f3ExplainFa: 'کانای シ در هیراگانا/کاتاکانا با خوانش «شی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-shi',
  },
  {
    id: 'ex-kana-k4-rec-kata-se',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-se',
    assessesConcepts: ['kata-se'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'セ',
    options: [
      {
        id: 'a',
        label: '«شی»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«سه»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «شی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«سا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «セ» است — سه‌ضلعیِ باز (セ)؛ عضو ردیف سا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: سه‌ضلعیِ باز (セ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای セ در هیراگانا/کاتاکانا با خوانش «سه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-se',
  },
  {
    id: 'ex-kana-k4-rec-kata-so',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-so',
    assessesConcepts: ['kata-so'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ソ',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«ن»',
      },
      {
        id: 'c',
        label: '«سُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «سا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ن» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ソ» است — سُمحِ ساده (ソ)؛ عضو ردیف سا. قاطی‌پذیرش را بعداً در مسیر می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa:
        'نشانهٔ نوشتاری: دو ضربه: اول موج، بعد نقطه — موج از بالا-راست به پایین-چپ. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای ソ در هیراگانا/کاتاکانا با خوانش «سُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-so',
  },
  {
    id: 'ex-kana-k4-rcl-kata-sa',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-sa',
    assessesConcepts: ['kata-sa'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «سا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'サ',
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
      b: '«さ» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «سا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«سا» = サ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-sa',
  },
  {
    id: 'ex-kana-k4-rcl-kata-shi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-shi',
    assessesConcepts: ['kata-shi'],
    difficulty: 2,
    promptFa: 'کانای «شی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ス',
      },
      {
        id: 'c',
        label: 'シ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «شی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«شی» = シ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-shi',
  },
  {
    id: 'ex-kana-k4-rcl-kata-su',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-su',
    assessesConcepts: ['kata-su'],
    difficulty: 2,
    promptFa: 'کانای «سو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'さ',
      },
      {
        id: 'c',
        label: 'ス',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «سو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'یک خطِ موربِ بلند + یک نقطه در کنارش — نقطه را جا نینداز.',
      f3ExplainFa: '«سو» = ス.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-su',
  },
  {
    id: 'ex-kana-k4-rcl-kata-se',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-se',
    assessesConcepts: ['kata-se'],
    difficulty: 2,
    promptFa: 'کانای «سه» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'セ',
      },
      {
        id: 'c',
        label: 'し',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «سه» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«سه» = セ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-se',
  },
  {
    id: 'ex-kana-k4-rcl-kata-so',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-so',
    assessesConcepts: ['kata-so'],
    difficulty: 2,
    promptFa: 'کانای «سُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ス',
      },
      {
        id: 'c',
        label: 'ソ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «سُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«سُ» = ソ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-so',
  },
  {
    id: 'ex-kana-k4-lis-kata-sa',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-sa',
    assessesConcepts: ['kata-sa'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'サ',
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
      b: '«さ» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«し» صدای «شی» است — شنیده‌شده «سا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.',
      f3ExplainFa: '«サ» با خوانش «سا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-sa',
  },
  {
    id: 'ex-kana-k4-lis-kata-shi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-shi',
    assessesConcepts: ['kata-shi'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ス',
      },
      {
        id: 'c',
        label: 'シ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«さ» صدای «سا» است — شنیده‌شده «شی» بود.',
      b: '«سُ» صدای کانای دیگری است — شنیده‌شده «شی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.',
      f3ExplainFa: '«シ» با خوانش «شی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-shi',
  },
  {
    id: 'ex-kana-k4-lis-kata-su',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-su',
    assessesConcepts: ['kata-su'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'さ',
      },
      {
        id: 'c',
        label: 'ス',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«し» صدای «شی» است — شنیده‌شده «سو» بود.',
      b: '«さ» صدای «سا» است — شنیده‌شده «سو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.',
      f3ExplainFa: '«ス» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-su',
  },
  {
    id: 'ex-kana-k4-lis-kata-se',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-se',
    assessesConcepts: ['kata-se'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'セ',
      },
      {
        id: 'c',
        label: 'し',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«さ» صدای «سا» است — شنیده‌شده «سه» بود.',
      c: '«し» صدای «شی» است — شنیده‌شده «سه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سه» را جست‌وجو کن.',
      f3ExplainFa: '«セ» با خوانش «سه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-se',
  },
  {
    id: 'ex-kana-k4-lis-kata-so',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-so',
    assessesConcepts: ['kata-so'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'さ',
      },
      {
        id: 'b',
        label: 'ス',
      },
      {
        id: 'c',
        label: 'ソ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«さ» صدای «سا» است — شنیده‌شده «سُ» بود.',
      b: '«ス» صدای «سو» است — شنیده‌شده «سُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سُ» را جست‌وجو کن.',
      f3ExplainFa: '«ソ» با خوانش «سُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-20-kata-sa-card-kata-so',
  },
  {
    id: 'ex-kana-k5-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-sa',
    assessesConcepts: ['kata-sa'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'さ',
      },
      {
        id: 'c',
        label: 'サ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«し» صدای «شی» است — شنیده‌شده «سا» بود.',
      b: '«さ» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.',
      f3ExplainFa: '«サ» با خوانش «سا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k5-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-shi',
    assessesConcepts: ['kata-shi'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'シ',
      },
      {
        id: 'b',
        label: 'ス',
      },
      {
        id: 'c',
        label: 'さ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ス» صدای «سُ» است — شنیده‌شده «شی» بود.',
      c: '«さ» صدای «سا» است — شنیده‌شده «شی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.',
      f3ExplainFa: '«シ» با خوانش «شی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k5-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-su',
    assessesConcepts: ['kata-su'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'し',
      },
      {
        id: 'b',
        label: 'さ',
      },
      {
        id: 'c',
        label: 'ス',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«し» صدای «شی» است — شنیده‌شده «سو» بود.',
      b: '«さ» صدای «سا» است — شنیده‌شده «سو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.',
      f3ExplainFa: '«ス» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k2-rec-kata-chi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-chi',
    assessesConcepts: ['kata-chi'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'チ',
    options: [
      {
        id: 'a',
        label: '«چی»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«تسو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«تا» صدای کانای دیگری است.',
      c: '«تسو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «チ» است — چی با دُم (チ)؛ عضو ردیف تا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: چی با دُم (チ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای チ در هیراگانا/کاتاکانا با خوانش «چی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-chi',
  },
  {
    id: 'ex-kana-k2-rec-kata-ta',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ta',
    assessesConcepts: ['kata-ta'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'タ',
    options: [
      {
        id: 'a',
        label: '«تا»',
      },
      {
        id: 'b',
        label: '«نا»',
      },
      {
        id: 'c',
        label: '«چی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«نا» صدای کانای دیگری است.',
      c: '«چی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «タ» است — تا با سقف (タ)؛ عضو ردیف تا. قاطی‌پذیرش را در ایستگاهِ بعدی می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa: 'شکل را با یادسپارش بسنج: تا با سقف (タ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای タ در هیراگانا/کاتاکانا با خوانش «تا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-ta',
  },
  {
    id: 'ex-kana-k2-rec-kata-tsu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-tsu',
    assessesConcepts: ['kata-tsu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ツ',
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
        label: '«تا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«شی» صدای کانای دیگری است.',
      c: '«تا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ツ» است — تسوِ سه‌ضرب (ツ)؛ عضو ردیف تا. قاطی‌پذیرِ رایجش «シ» است — بعداً در مسیر می‌بینی‌اش.',
      f2HintFa: 'نشانهٔ نوشتاری: سه ضربه: نقطه، نقطه، موج — از چپ به راست. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای ツ در هیراگانا/کاتاکانا با خوانش «تسو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-tsu',
  },
  {
    id: 'ex-kana-k2-rec-kata-te',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-te',
    assessesConcepts: ['kata-te'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'テ',
    options: [
      {
        id: 'a',
        label: '«چی»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«ته»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «چی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«تا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «テ» است — تهِ فولادی (テ)؛ عضو ردیف تا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: تهِ فولادی (テ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای テ در هیراگانا/کاتاکانا با خوانش «ته» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-te',
  },
  {
    id: 'ex-kana-k2-rec-kata-to',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-to',
    assessesConcepts: ['kata-to'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ト',
    options: [
      {
        id: 'a',
        label: '«تُ»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«چی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«تا» صدای کانای دیگری است.',
      c: '«چی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ト» است — تیرکِ تاب؛ عضو ردیف تا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: تیرکِ تاب — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ト در هیراگانا/کاتاکانا با خوانش «تُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-to',
  },
  {
    id: 'ex-kana-k2-rcl-kata-ta',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ta',
    assessesConcepts: ['kata-ta'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «تا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'た',
      },
      {
        id: 'b',
        label: 'ト',
      },
      {
        id: 'c',
        label: 'タ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«た» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «تا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'خطِ موربِ بلند + خطِ افقیِ کوتاهِ روی آن — دو ضربه است؛ گزینه‌های سه‌ضربه‌ای را حذف کن.',
      f3ExplainFa: '«تا» = タ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-ta',
  },
  {
    id: 'ex-kana-k2-rcl-kata-chi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-chi',
    assessesConcepts: ['kata-chi'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «چی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ち',
      },
      {
        id: 'b',
        label: 'た',
      },
      {
        id: 'c',
        label: 'チ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ち» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «چی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'سه ضربه از چپ‌بالا به راستِ پایین — جهتِ ضربه‌ها را با گزینهٔ قرینه مقایسه کن.',
      f3ExplainFa: '«چی» = チ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-chi',
  },
  {
    id: 'ex-kana-k2-rcl-kata-tsu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-tsu',
    assessesConcepts: ['kata-tsu'],
    difficulty: 2,
    promptFa: 'کانای «تسو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ツ',
      },
      {
        id: 'b',
        label: 'テ',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «تسو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«تسو» = ツ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-tsu',
  },
  {
    id: 'ex-kana-k2-rcl-kata-te',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-te',
    assessesConcepts: ['kata-te'],
    difficulty: 2,
    promptFa: 'کانای «ته» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'テ',
      },
      {
        id: 'b',
        label: 'た',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ته» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «タ» قاطی نکن — کانای درست به خط کاتاکانا است.',
      f3ExplainFa: '«ته» = テ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-te',
  },
  {
    id: 'ex-kana-k2-rcl-kata-to',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-to',
    assessesConcepts: ['kata-to'],
    difficulty: 2,
    promptFa: 'کانای «تُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'た',
      },
      {
        id: 'b',
        label: 'ト',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «تُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«تُ» = ト.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-to',
  },
  {
    id: 'ex-kana-k2-lis-kata-ta',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ta',
    assessesConcepts: ['kata-ta'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'た',
      },
      {
        id: 'b',
        label: 'ト',
      },
      {
        id: 'c',
        label: 'タ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«た» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      b: '«ト» صدای «تُ» است — شنیده‌شده «تا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تا» را جست‌وجو کن.',
      f3ExplainFa: '«タ» با خوانش «تا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-ta',
  },
  {
    id: 'ex-kana-k2-lis-kata-chi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-chi',
    assessesConcepts: ['kata-chi'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ち',
      },
      {
        id: 'b',
        label: 'た',
      },
      {
        id: 'c',
        label: 'チ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ち» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      b: '«た» صدای «تا» است — شنیده‌شده «چی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «چی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «چی» را جست‌وجو کن.',
      f3ExplainFa: '«チ» با خوانش «چی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-chi',
  },
  {
    id: 'ex-kana-k2-lis-kata-tsu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-tsu',
    assessesConcepts: ['kata-tsu'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ツ',
      },
      {
        id: 'b',
        label: 'テ',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«テ» صدای «ته» است — شنیده‌شده «تسو» بود.',
      c: '«た» صدای «تا» است — شنیده‌شده «تسو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تسو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تسو» را جست‌وجو کن.',
      f3ExplainFa: '«ツ» با خوانش «تسو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-tsu',
  },
  {
    id: 'ex-kana-k2-lis-kata-te',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-te',
    assessesConcepts: ['kata-te'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'テ',
      },
      {
        id: 'b',
        label: 'た',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«た» صدای «تا» است — شنیده‌شده «ته» بود.',
      c: '«ち» صدای «چی» است — شنیده‌شده «ته» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ته» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ته» را جست‌وجو کن.',
      f3ExplainFa: '«テ» با خوانش «ته» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-te',
  },
  {
    id: 'ex-kana-k2-lis-kata-to',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-to',
    assessesConcepts: ['kata-to'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'た',
      },
      {
        id: 'b',
        label: 'ト',
      },
      {
        id: 'c',
        label: 'ち',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«た» صدای «تا» است — شنیده‌شده «تُ» بود.',
      c: '«ち» صدای «چی» است — شنیده‌شده «تُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تُ» را جست‌وجو کن.',
      f3ExplainFa: '«ト» با خوانش «تُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-21-kata-ta-card-kata-to',
  },
  {
    id: 'ex-stn-kana-22-kata-na-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ta',
    assessesConcepts: ['kata-ta'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'kata-na',
      },
      {
        id: 'b',
        label: 'タ',
      },
      {
        id: 'c',
        label: 'kata-a',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«kata-na» صدای کانای دیگری است — شنیده‌شده «تا» بود.',
      c: '«kata-a» صدای کانای دیگری است — شنیده‌شده «تا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تا» را جست‌وجو کن.',
      f3ExplainFa: '«タ» با خوانش «تا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-stn-kana-22-kata-na-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-chi',
    assessesConcepts: ['kata-chi'],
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
        label: 'チ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«kata-a» صدای کانای دیگری است — شنیده‌شده «چی» بود.',
      b: '«kata-i» صدای کانای دیگری است — شنیده‌شده «چی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «چی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «چی» را جست‌وجو کن.',
      f3ExplainFa: '«チ» با خوانش «چی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-stn-kana-22-kata-na-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-tsu',
    assessesConcepts: ['kata-tsu'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ツ',
      },
      {
        id: 'b',
        label: 'kata-shi',
      },
      {
        id: 'c',
        label: 'kata-a',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«kata-shi» صدای کانای دیگری است — شنیده‌شده «تسو» بود.',
      c: '«kata-a» صدای کانای دیگری است — شنیده‌شده «تسو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «تسو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «تسو» را جست‌وجو کن.',
      f3ExplainFa: '«ツ» با خوانش «تسو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k11-rec-kata-ni',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ni',
    assessesConcepts: ['kata-ni'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ニ',
    options: [
      {
        id: 'a',
        label: '«نو»',
      },
      {
        id: 'b',
        label: '«نا»',
      },
      {
        id: 'c',
        label: '«نی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «نو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«نا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ニ» است — دو خط = ۲ = نی؛ عضو ردیف نا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: دو خط = ۲ = نی — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ニ در هیراگانا/کاتاکانا با خوانش «نی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-ni',
  },
  {
    id: 'ex-kana-k11-rec-kata-na',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-na',
    assessesConcepts: ['kata-na'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ナ',
    options: [
      {
        id: 'a',
        label: '«تا»',
      },
      {
        id: 'b',
        label: '«نا»',
      },
      {
        id: 'c',
        label: '«نی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «تا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«نی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ナ» است — نا بدون سقف (ナ)؛ عضو ردیف نا. قاطی‌پذیرِ رایجش «タ» است.',
      f2HintFa: 'ナ سقف ندارد؛ タ سقف و قلاب دارد. همین نشانه، «ナ» را از «タ» جدا می‌کند.',
      f3ExplainFa: 'کانای ナ در هیراگانا/کاتاکانا با خوانش «نا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-na',
  },
  {
    id: 'ex-kana-k11-rec-kata-nu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-nu',
    assessesConcepts: ['kata-nu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ヌ',
    options: [
      {
        id: 'a',
        label: '«نو»',
      },
      {
        id: 'b',
        label: '«مه»',
      },
      {
        id: 'c',
        label: '«نا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«مه» صدای کانای دیگری است.',
      c: '«نا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ヌ» است — نودلِ دو سیخ؛ عضو ردیف نا. قاطی‌پذیرش را بعداً در مسیر می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa: 'به شکل دقت کن و سیخ‌هایش را بشمار — همان فرقِ پاسخ درست است.',
      f3ExplainFa: 'کانای ヌ در هیراگانا/کاتاکانا با خوانش «نو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-nu',
  },
  {
    id: 'ex-kana-k11-rec-kata-ne',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ne',
    assessesConcepts: ['kata-ne'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ネ',
    options: [
      {
        id: 'a',
        label: '«نا»',
      },
      {
        id: 'b',
        label: '«نه»',
      },
      {
        id: 'c',
        label: '«نی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «نا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«نی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ネ» است — نِئونِ تابلو (ネ)؛ عضو ردیف نا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: نِئونِ تابلو (ネ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ネ در هیراگانا/کاتاکانا با خوانش «نه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-ne',
  },
  {
    id: 'ex-kana-k11-rec-kata-no',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-no',
    assessesConcepts: ['kata-no'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ノ',
    options: [
      {
        id: 'a',
        label: '«نُ»',
      },
      {
        id: 'b',
        label: '«نا»',
      },
      {
        id: 'c',
        label: '«نی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«نا» صدای کانای دیگری است.',
      c: '«نی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ノ» است — نُی ساده (ノ)؛ عضو ردیف نا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: نُی ساده (ノ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ノ در هیراگانا/کاتاکانا با خوانش «نُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-no',
  },
  {
    id: 'ex-kana-k6-rec-kata-n',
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
        label: '«ن»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «سُ» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ン» است — نِ نقطه‌دار (ン)؛ عضو ردیف تنهای ن. قاطی‌پذیرِ رایجش «ソ» است.',
      f2HintFa: 'ン موج کوچک بالا + خط پایین دارد؛ ソ موج بزرگ پایین + نقطه. همین نشانه، «ン» را از «ソ» جدا می‌کند.',
      f3ExplainFa: 'کانای ン در هیراگانا/کاتاکانا با خوانش «ن» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-n',
  },
  {
    id: 'ex-kana-k11-rcl-kata-na',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-na',
    assessesConcepts: ['kata-na'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «نا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'タ',
      },
      {
        id: 'b',
        label: 'ナ',
      },
      {
        id: 'c',
        label: 'な',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: '«な» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «نا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«نا» = ナ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-na',
  },
  {
    id: 'ex-kana-k11-rcl-kata-ni',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ni',
    assessesConcepts: ['kata-ni'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «نی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'な',
      },
      {
        id: 'b',
        label: 'ニ',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: '«に» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «نی» این نیست — به شکل درست نگاه کن.',
      f2HintFa:
        'به شکل جفت اشتباه‌پذیرش دقت کن: با جفت‌های اشتباه‌پذیر آینده قاطی نکن — کانای درست به خط کاتاکانا است.',
      f3ExplainFa: '«نی» = ニ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-ni',
  },
  {
    id: 'ex-kana-k11-rcl-kata-nu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-nu',
    assessesConcepts: ['kata-nu'],
    difficulty: 2,
    promptFa: 'کانای «نو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'タ',
      },
      {
        id: 'b',
        label: 'ヌ',
      },
      {
        id: 'c',
        label: 'な',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «نو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«نو» = ヌ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-nu',
  },
  {
    id: 'ex-kana-k11-rcl-kata-ne',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ne',
    assessesConcepts: ['kata-ne'],
    difficulty: 2,
    promptFa: 'کانای «نه» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ネ',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «نه» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'دو خطِ مورب موازی + یک نقطه — کانای هدف کاتاکاناست؛ شکل هیراگانای مشابه را حذف کن.',
      f3ExplainFa: '«نه» = ネ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-ne',
  },
  {
    id: 'ex-kana-k11-rcl-kata-no',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-no',
    assessesConcepts: ['kata-no'],
    difficulty: 2,
    promptFa: 'کانای «نُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'ノ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «نُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«نُ» = ノ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-no',
  },
  {
    id: 'ex-kana-k11-lis-kata-na',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-na',
    assessesConcepts: ['kata-na'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'タ',
      },
      {
        id: 'b',
        label: 'ナ',
      },
      {
        id: 'c',
        label: 'な',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«タ» صدای «تا» است — شنیده‌شده «نا» بود.',
      c: '«な» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نا» را جست‌وجو کن.',
      f3ExplainFa: '«ナ» با خوانش «نا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-na',
  },
  {
    id: 'ex-kana-k11-lis-kata-ni',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ni',
    assessesConcepts: ['kata-ni'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'な',
      },
      {
        id: 'b',
        label: 'ニ',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«な» صدای «نا» است — شنیده‌شده «نی» بود.',
      c: '«に» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نی» را جست‌وجو کن.',
      f3ExplainFa: '«ニ» با خوانش «نی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-ni',
  },
  {
    id: 'ex-kana-k11-lis-kata-nu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-nu',
    assessesConcepts: ['kata-nu'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ス',
      },
      {
        id: 'b',
        label: 'ヌ',
      },
      {
        id: 'c',
        label: 'な',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«سُ» صدای کانای دیگری است — شنیده‌شده «نو» بود.',
      c: '«な» صدای «نا» است — شنیده‌شده «نو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نو» را جست‌وجو کن.',
      f3ExplainFa: '«ヌ» با خوانش «نو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-nu',
  },
  {
    id: 'ex-kana-k11-lis-kata-ne',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ne',
    assessesConcepts: ['kata-ne'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ネ',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«な» صدای «نا» است — شنیده‌شده «نه» بود.',
      c: '«に» صدای «نی» است — شنیده‌شده «نه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نه» را جست‌وجو کن.',
      f3ExplainFa: '«ネ» با خوانش «نه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-ne',
  },
  {
    id: 'ex-kana-k11-lis-kata-no',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-no',
    assessesConcepts: ['kata-no'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'に',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'ノ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«に» صدای «نی» است — شنیده‌شده «نُ» بود.',
      b: '«な» صدای «نا» است — شنیده‌شده «نُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نُ» را جست‌وجو کن.',
      f3ExplainFa: '«ノ» با خوانش «نُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-no',
  },
  {
    id: 'ex-kana-k6-rcl-kata-n',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-n',
    assessesConcepts: ['kata-n'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «ن» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ソ',
      },
      {
        id: 'b',
        label: 'ン',
      },
      {
        id: 'c',
        label: 'ん',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: '«ん» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «ن» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'تنها کانایی است که هجا نیست — «ن» بینیِ بدون واکه؛ گزینه‌ای که با واکه می‌آید (مثل «نـا») درست نیست.',
      f3ExplainFa: '«ن» = ン.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-n',
  },
  {
    id: 'ex-kana-k6-lis-kata-n',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-n',
    assessesConcepts: ['kata-n'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ソ',
      },
      {
        id: 'b',
        label: 'ン',
      },
      {
        id: 'c',
        label: 'ん',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ソ» صدای «سُ» است — شنیده‌شده «ن» بود.',
      c: '«ん» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ن» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ن» را جست‌وجو کن.',
      f3ExplainFa: '«ン» با خوانش «ن» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-22-kata-na-card-kata-n',
  },
  {
    id: 'ex-kana-k7-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-n',
    assessesConcepts: ['kata-n'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ん',
      },
      {
        id: 'b',
        label: 'ソ',
      },
      {
        id: 'c',
        label: 'ン',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ん» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      b: '«ソ» صدای «سُ» است — شنیده‌شده «ن» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ن» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ن» را جست‌وجو کن.',
      f3ExplainFa: '«ン» با خوانش «ن» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k5-rec-kata-ha',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ha',
    assessesConcepts: ['kata-ha'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ハ',
    options: [
      {
        id: 'a',
        label: '«فو»',
      },
      {
        id: 'b',
        label: '«هی»',
      },
      {
        id: 'c',
        label: '«ها»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «فو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«هی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ハ» است — دهانِ بازِ خنده؛ عضو ردیف ها.',
      f2HintFa: 'شکل را با یادسپارش بسنج: دهانِ بازِ خنده — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ハ در هیراگانا/کاتاکانا با خوانش «ها» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-ha',
  },
  {
    id: 'ex-kana-k5-rec-kata-hi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-hi',
    assessesConcepts: ['kata-hi'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ヒ',
    options: [
      {
        id: 'a',
        label: '«فو»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «فو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ها» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ヒ» است — هیِ دوتکه (ヒ)؛ عضو ردیف ها.',
      f2HintFa: 'شکل را با یادسپارش بسنج: هیِ دوتکه (ヒ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ヒ در هیراگانا/کاتاکانا با خوانش «هی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-hi',
  },
  {
    id: 'ex-kana-k5-rec-kata-fu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-fu',
    assessesConcepts: ['kata-fu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'フ',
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
        label: '«ها»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «وا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«ها» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «フ» است — فوِ باد (フ)؛ عضو ردیف ها. قاطی‌پذیرش را بعداً در مسیر می‌بینی — فعلاً همین شکل را تازه کن.',
      f2HintFa: 'شکل را با یادسپارش بسنج: فوِ باد (フ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای フ در هیراگانا/کاتاکانا با خوانش «فو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-fu',
  },
  {
    id: 'ex-kana-k5-rec-kata-he',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-he',
    assessesConcepts: ['kata-he'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ヘ',
    options: [
      {
        id: 'a',
        label: '«هی»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«هه»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «هی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ها» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ヘ» است — ههِ یک‌خط (ヘ)؛ عضو ردیف ها.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ههِ یک‌خط (ヘ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ヘ در هیراگانا/کاتاکانا با خوانش «هه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-he',
  },
  {
    id: 'ex-kana-k5-rec-kata-ho',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ho',
    assessesConcepts: ['kata-ho'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ホ',
    options: [
      {
        id: 'a',
        label: '«هُ»',
      },
      {
        id: 'b',
        label: '«ها»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ها» صدای کانای دیگری است.',
      c: '«هی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ホ» است — هُ با صلیب (ホ)؛ عضو ردیف ها.',
      f2HintFa: 'شکل را با یادسپارش بسنج: هُ با صلیب (ホ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ホ در هیراگانا/کاتاکانا با خوانش «هُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-ho',
  },
  {
    id: 'ex-kana-k5-rcl-kata-ha',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ha',
    assessesConcepts: ['kata-ha'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «ها» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ハ',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«は» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ها» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«ها» = ハ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-ha',
  },
  {
    id: 'ex-kana-k5-rcl-kata-hi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-hi',
    assessesConcepts: ['kata-hi'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «هی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ヒ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ひ» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «هی» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«هی» = ヒ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-hi',
  },
  {
    id: 'ex-kana-k5-rcl-kata-fu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-fu',
    assessesConcepts: ['kata-fu'],
    difficulty: 2,
    promptFa: 'کانای «فو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ヘ',
      },
      {
        id: 'c',
        label: 'フ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «فو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«فو» = フ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-fu',
  },
  {
    id: 'ex-kana-k5-rcl-kata-he',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-he',
    assessesConcepts: ['kata-he'],
    difficulty: 2,
    promptFa: 'کانای «هه» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ヘ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «هه» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'دو خطِ موربِ رو به پایین + یک خطِ افقیِ کوتاه — سه ضربه است.',
      f3ExplainFa: '«هه» = ヘ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-he',
  },
  {
    id: 'ex-kana-k5-rcl-kata-ho',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ho',
    assessesConcepts: ['kata-ho'],
    difficulty: 2,
    promptFa: 'کانای «هُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ホ',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «هُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«هُ» = ホ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-ho',
  },
  {
    id: 'ex-kana-k5-lis-kata-ha',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ha',
    assessesConcepts: ['kata-ha'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ハ',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«は» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«ひ» صدای «هی» است — شنیده‌شده «ها» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ها» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ها» را جست‌وجو کن.',
      f3ExplainFa: '«ハ» با خوانش «ها» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-ha',
  },
  {
    id: 'ex-kana-k5-lis-kata-hi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-hi',
    assessesConcepts: ['kata-hi'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ヒ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ひ» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      b: '«は» صدای «ها» است — شنیده‌شده «هی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هی» را جست‌وجو کن.',
      f3ExplainFa: '«ヒ» با خوانش «هی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-hi',
  },
  {
    id: 'ex-kana-k5-lis-kata-fu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-fu',
    assessesConcepts: ['kata-fu'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ヘ',
      },
      {
        id: 'c',
        label: 'フ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«は» صدای «ها» است — شنیده‌شده «فو» بود.',
      b: '«ヘ» صدای «هه» است — شنیده‌شده «فو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «فو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «فو» را جست‌وجو کن.',
      f3ExplainFa: '«フ» با خوانش «فو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-fu',
  },
  {
    id: 'ex-kana-k5-lis-kata-he',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-he',
    assessesConcepts: ['kata-he'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ヘ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ひ» صدای «هی» است — شنیده‌شده «هه» بود.',
      b: '«は» صدای «ها» است — شنیده‌شده «هه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هه» را جست‌وجو کن.',
      f3ExplainFa: '«ヘ» با خوانش «هه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-he',
  },
  {
    id: 'ex-kana-k5-lis-kata-ho',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ho',
    assessesConcepts: ['kata-ho'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ホ',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«は» صدای «ها» است — شنیده‌شده «هُ» بود.',
      c: '«ひ» صدای «هی» است — شنیده‌شده «هُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هُ» را جست‌وجو کن.',
      f3ExplainFa: '«ホ» با خوانش «هُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-23-kata-ha-card-kata-ho',
  },
  {
    id: 'ex-kana-k6-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ha',
    assessesConcepts: ['kata-ha'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'は',
      },
      {
        id: 'b',
        label: 'ハ',
      },
      {
        id: 'c',
        label: 'ひ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«は» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«ひ» صدای «هی» است — شنیده‌شده «ها» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ها» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ها» را جست‌وجو کن.',
      f3ExplainFa: '«ハ» با خوانش «ها» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k6-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-hi',
    assessesConcepts: ['kata-hi'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'は',
      },
      {
        id: 'c',
        label: 'ヒ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ひ» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      b: '«は» صدای «ها» است — شنیده‌شده «هی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هی» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هی» را جست‌وجو کن.',
      f3ExplainFa: '«ヒ» با خوانش «هی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k6-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-fu',
    assessesConcepts: ['kata-fu'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'フ',
      },
      {
        id: 'b',
        label: 'ホ',
      },
      {
        id: 'c',
        label: 'は',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ホ» صدای «هُ» است — شنیده‌شده «فو» بود.',
      c: '«は» صدای «ها» است — شنیده‌شده «فو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «فو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «فو» را جست‌وجو کن.',
      f3ExplainFa: '«フ» با خوانش «فو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k9-rec-kata-ma',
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
        label: '«مو»',
      },
      {
        id: 'b',
        label: '«می»',
      },
      {
        id: 'c',
        label: '«ما»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «مو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«می» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «マ» است — صندلیِ راحتی؛ عضو ردیف ما.',
      f2HintFa: 'شکل را با یادسپارش بسنج: صندلیِ راحتی — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای マ در هیراگانا/کاتاکانا با خوانش «ما» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-ma',
  },
  {
    id: 'ex-kana-k9-rec-kata-mi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-mi',
    assessesConcepts: ['kata-mi'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ミ',
    options: [
      {
        id: 'a',
        label: '«مو»',
      },
      {
        id: 'b',
        label: '«ما»',
      },
      {
        id: 'c',
        label: '«می»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «مو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ما» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ミ» است — سه خط = ۳ = می؛ عضو ردیف ما.',
      f2HintFa: 'شکل را با یادسپارش بسنج: سه خط = ۳ = می — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ミ در هیراگانا/کاتاکانا با خوانش «می» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mi',
  },
  {
    id: 'ex-kana-k9-rec-kata-mu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-mu',
    assessesConcepts: ['kata-mu'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ム',
    options: [
      {
        id: 'a',
        label: '«ما»',
      },
      {
        id: 'b',
        label: '«مو»',
      },
      {
        id: 'c',
        label: '«می»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «ما» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«می» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ム» است — مو با دُم (ム)؛ عضو ردیف ما.',
      f2HintFa: 'شکل را با یادسپارش بسنج: مو با دُم (ム) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ム در هیراگانا/کاتاکانا با خوانش «مو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mu',
  },
  {
    id: 'ex-kana-k9-rec-kata-mo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-mo',
    assessesConcepts: ['kata-mo'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'モ',
    options: [
      {
        id: 'a',
        label: '«ما»',
      },
      {
        id: 'b',
        label: '«مُ»',
      },
      {
        id: 'c',
        label: '«می»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «ما» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«می» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «モ» است — مُ با دو خط (モ)؛ عضو ردیف ما.',
      f2HintFa: 'شکل را با یادسپارش بسنج: مُ با دو خط (モ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای モ در هیراگانا/کاتاکانا با خوانش «مُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mo',
  },
  {
    id: 'ex-kana-k9-rec-kata-me',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-me',
    assessesConcepts: ['kata-me'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'メ',
    options: [
      {
        id: 'a',
        label: '«نو»',
      },
      {
        id: 'b',
        label: '«مه»',
      },
      {
        id: 'c',
        label: '«ما»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «نو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«ما» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «メ» است — مهِ کاتاکانایی (メ)؛ عضو ردیف ما. قاطی‌پذیرِ رایجش «ヌ» است — بعداً در مسیر می‌بینی‌اش.',
      f2HintFa: 'شکل را با یادسپارش بسنج: مهِ کاتاکانایی (メ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای メ در هیراگانا/کاتاکانا با خوانش «مه» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-me',
  },
  {
    id: 'ex-kana-k9-rcl-kata-ma',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ma',
    assessesConcepts: ['kata-ma'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «ما» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'マ',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ま» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ما» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«ما» = マ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-ma',
  },
  {
    id: 'ex-kana-k9-rcl-kata-mi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-mi',
    assessesConcepts: ['kata-mi'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «می» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'み',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'ミ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«み» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «می» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«می» = ミ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mi',
  },
  {
    id: 'ex-kana-k9-rcl-kata-mu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-mu',
    assessesConcepts: ['kata-mu'],
    difficulty: 2,
    promptFa: 'کانای «مو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ム',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «مو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«مو» = ム.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mu',
  },
  {
    id: 'ex-kana-k9-rcl-kata-me',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-me',
    assessesConcepts: ['kata-me'],
    difficulty: 2,
    promptFa: 'کانای «مه» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'モ',
      },
      {
        id: 'c',
        label: 'メ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
    },
    feedback: {
      f1Fa: 'کانای «مه» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«مه» = メ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-me',
  },
  {
    id: 'ex-kana-k9-rcl-kata-mo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-mo',
    assessesConcepts: ['kata-mo'],
    difficulty: 2,
    promptFa: 'کانای «مُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'み',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'モ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «مُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «エ» قاطی نکن — کانای درست به خط کاتاکانا است.',
      f3ExplainFa: '«مُ» = モ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mo',
  },
  {
    id: 'ex-kana-k9-lis-kata-ma',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ma',
    assessesConcepts: ['kata-ma'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'マ',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ま» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«み» صدای «می» است — شنیده‌شده «ما» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ما» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ما» را جست‌وجو کن.',
      f3ExplainFa: '«マ» با خوانش «ما» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-ma',
  },
  {
    id: 'ex-kana-k9-lis-kata-mi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-mi',
    assessesConcepts: ['kata-mi'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'み',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'ミ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«み» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      b: '«ま» صدای «ما» است — شنیده‌شده «می» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «می» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «می» را جست‌وجو کن.',
      f3ExplainFa: '«ミ» با خوانش «می» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mi',
  },
  {
    id: 'ex-kana-k9-lis-kata-mu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-mu',
    assessesConcepts: ['kata-mu'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ム',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ま» صدای «ما» است — شنیده‌شده «مو» بود.',
      c: '«み» صدای «می» است — شنیده‌شده «مو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «مو» را جست‌وجو کن.',
      f3ExplainFa: '«ム» با خوانش «مو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mu',
  },
  {
    id: 'ex-kana-k9-lis-kata-me',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-me',
    assessesConcepts: ['kata-me'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'モ',
      },
      {
        id: 'c',
        label: 'メ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ま» صدای «ما» است — شنیده‌شده «مه» بود.',
      b: '«モ» صدای «مُ» است — شنیده‌شده «مه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «مه» را جست‌وجو کن.',
      f3ExplainFa: '«メ» با خوانش «مه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-me',
  },
  {
    id: 'ex-kana-k9-lis-kata-mo',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-mo',
    assessesConcepts: ['kata-mo'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'み',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'モ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«み» صدای «می» است — شنیده‌شده «مُ» بود.',
      b: '«ま» صدای «ما» است — شنیده‌شده «مُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «مُ» را جست‌وجو کن.',
      f3ExplainFa: '«モ» با خوانش «مُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-24-kata-ma-card-kata-mo',
  },
  {
    id: 'ex-kana-k10-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ma',
    assessesConcepts: ['kata-ma'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'マ',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ま» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«み» صدای «می» است — شنیده‌شده «ما» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ما» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ما» را جست‌وجو کن.',
      f3ExplainFa: '«マ» با خوانش «ما» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k10-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-mi',
    assessesConcepts: ['kata-mi'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ま',
      },
      {
        id: 'b',
        label: 'ミ',
      },
      {
        id: 'c',
        label: 'み',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ま» صدای «ما» است — شنیده‌شده «می» بود.',
      c: '«み» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «می» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «می» را جست‌وجو کن.',
      f3ExplainFa: '«ミ» با خوانش «می» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k10-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-mu',
    assessesConcepts: ['kata-mu'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'み',
      },
      {
        id: 'b',
        label: 'ま',
      },
      {
        id: 'c',
        label: 'ム',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«み» صدای «می» است — شنیده‌شده «مو» بود.',
      b: '«ま» صدای «ما» است — شنیده‌شده «مو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «مو» را جست‌وجو کن.',
      f3ExplainFa: '«ム» با خوانش «مو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k10-rec-kata-ya',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ya',
    assessesConcepts: ['kata-ya'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ヤ',
    options: [
      {
        id: 'a',
        label: '«یو»',
      },
      {
        id: 'b',
        label: '«یا»',
      },
      {
        id: 'c',
        label: '«یُ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «یو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«یُ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ヤ» است — یاِ نصف (ヤ)؛ عضو ردیف یا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: یاِ نصف (ヤ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ヤ در هیراگانا/کاتاکانا با خوانش «یا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-ya',
  },
  {
    id: 'ex-kana-k10-rec-kata-yo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-yo',
    assessesConcepts: ['kata-yo'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ヨ',
    options: [
      {
        id: 'a',
        label: '«یا»',
      },
      {
        id: 'b',
        label: '«یُ»',
      },
      {
        id: 'c',
        label: '«یو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «یا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«یو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ヨ» است — یُ با سقف (ヨ)؛ عضو ردیف یا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: یُ با سقف (ヨ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ヨ در هیراگانا/کاتاکانا با خوانش «یُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-yo',
  },
  {
    id: 'ex-kana-k10-rec-kata-yu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-yu',
    assessesConcepts: ['kata-yu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ユ',
    options: [
      {
        id: 'a',
        label: '«یو»',
      },
      {
        id: 'b',
        label: '«اِ»',
      },
      {
        id: 'c',
        label: '«یا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«اِ» صدای کانای دیگری است.',
      c: '«یا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ユ» است — یو با تیر (ユ)؛ عضو ردیف یا. قاطی‌پذیرِ رایجش «エ» است.',
      f2HintFa: 'ユ پایین چپش به خطِ عمودی وصل است؛ エ ته‌اش جدا و صاف است. همین نشانه، «ユ» را از «エ» جدا می‌کند.',
      f3ExplainFa: 'کانای ユ در هیراگانا/کاتاکانا با خوانش «یو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-yu',
  },
  {
    id: 'ex-kana-k10-rcl-kata-ya',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ya',
    assessesConcepts: ['kata-ya'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «یا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ゆ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'ヤ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: '«や» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «یا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«یا» = ヤ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-ya',
  },
  {
    id: 'ex-kana-k10-rcl-kata-yu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-yu',
    assessesConcepts: ['kata-yu'],
    difficulty: 2,
    promptFa: 'کانای «یو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ユ',
      },
      {
        id: 'b',
        label: 'エ',
      },
      {
        id: 'c',
        label: 'や',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «یو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«یو» = ユ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-yu',
  },
  {
    id: 'ex-kana-k10-rcl-kata-yo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-yo',
    assessesConcepts: ['kata-yo'],
    difficulty: 2,
    promptFa: 'کانای «یُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'や',
      },
      {
        id: 'b',
        label: 'ヨ',
      },
      {
        id: 'c',
        label: 'ゆ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «یُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «フ» قاطی نکن — کانای درست به خط کاتاکانا است.',
      f3ExplainFa: '«یُ» = ヨ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-yo',
  },
  {
    id: 'ex-kana-k10-lis-kata-ya',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ya',
    assessesConcepts: ['kata-ya'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ゆ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'ヤ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ゆ» صدای «یو» است — شنیده‌شده «یا» بود.',
      b: '«や» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یا» را جست‌وجو کن.',
      f3ExplainFa: '«ヤ» با خوانش «یا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-ya',
  },
  {
    id: 'ex-kana-k10-lis-kata-yu',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-yu',
    assessesConcepts: ['kata-yu'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ユ',
      },
      {
        id: 'b',
        label: 'エ',
      },
      {
        id: 'c',
        label: 'や',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«エ» صدای «اِ» است — شنیده‌شده «یو» بود.',
      c: '«や» صدای «یا» است — شنیده‌شده «یو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یو» را جست‌وجو کن.',
      f3ExplainFa: '«ユ» با خوانش «یو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-yu',
  },
  {
    id: 'ex-kana-k10-lis-kata-yo',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-yo',
    assessesConcepts: ['kata-yo'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'や',
      },
      {
        id: 'b',
        label: 'ヨ',
      },
      {
        id: 'c',
        label: 'ゆ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«や» صدای «یا» است — شنیده‌شده «یُ» بود.',
      c: '«ゆ» صدای «یو» است — شنیده‌شده «یُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یُ» را جست‌وجو کن.',
      f3ExplainFa: '«ヨ» با خوانش «یُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-25-kata-ya-card-kata-yo',
  },
  {
    id: 'ex-kana-k11-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ya',
    assessesConcepts: ['kata-ya'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'や',
      },
      {
        id: 'b',
        label: 'ヤ',
      },
      {
        id: 'c',
        label: 'ゆ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«や» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«ゆ» صدای «یو» است — شنیده‌شده «یا» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یا» را جست‌وجو کن.',
      f3ExplainFa: '«ヤ» با خوانش «یا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k11-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-yu',
    assessesConcepts: ['kata-yu'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'や',
      },
      {
        id: 'b',
        label: 'エ',
      },
      {
        id: 'c',
        label: 'ユ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«や» صدای «یا» است — شنیده‌شده «یو» بود.',
      b: '«エ» صدای «اِ» است — شنیده‌شده «یو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یو» را جست‌وجو کن.',
      f3ExplainFa: '«ユ» با خوانش «یو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k11-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-yo',
    assessesConcepts: ['kata-yo'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ゆ',
      },
      {
        id: 'b',
        label: 'や',
      },
      {
        id: 'c',
        label: 'ヨ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ゆ» صدای «یو» است — شنیده‌شده «یُ» بود.',
      b: '«や» صدای «یا» است — شنیده‌شده «یُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «یُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «یُ» را جست‌وجو کن.',
      f3ExplainFa: '«ヨ» با خوانش «یُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k3-rec-kata-ra',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ra',
    assessesConcepts: ['kata-ra'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ラ',
    options: [
      {
        id: 'a',
        label: '«ری»',
      },
      {
        id: 'b',
        label: '«را»',
      },
      {
        id: 'c',
        label: '«رو»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «ری» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«رو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ラ» است — را کاتاکانایی (ラ)؛ عضو ردیف را.',
      f2HintFa: 'شکل را با یادسپارش بسنج: را کاتاکانایی (ラ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ラ در هیراگانا/کاتاکانا با خوانش «را» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ra',
  },
  {
    id: 'ex-kana-k3-rec-kata-ri',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ri',
    assessesConcepts: ['kata-ri'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'リ',
    options: [
      {
        id: 'a',
        label: '«ری»',
      },
      {
        id: 'b',
        label: '«را»',
      },
      {
        id: 'c',
        label: '«رو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«را» صدای کانای دیگری است.',
      c: '«رو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «リ» است — ریِ دوتکه (リ)؛ عضو ردیف را.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ریِ دوتکه (リ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای リ در هیراگانا/کاتاکانا با خوانش «ری» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ri',
  },
  {
    id: 'ex-kana-k3-rec-kata-ru',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ru',
    assessesConcepts: ['kata-ru'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ル',
    options: [
      {
        id: 'a',
        label: '«ری»',
      },
      {
        id: 'b',
        label: '«را»',
      },
      {
        id: 'c',
        label: '«رو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «ری» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«را» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ル» است — رو با پا (ル)؛ عضو ردیف را.',
      f2HintFa: 'شکل را با یادسپارش بسنج: رو با پا (ル) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ル در هیراگانا/کاتاکانا با خوانش «رو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ru',
  },
  {
    id: 'ex-kana-k3-rec-kata-re',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-re',
    assessesConcepts: ['kata-re'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'レ',
    options: [
      {
        id: 'a',
        label: '«ری»',
      },
      {
        id: 'b',
        label: '«را»',
      },
      {
        id: 'c',
        label: '«ره»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «ری» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«را» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «レ» است — رِ یک‌خط (レ)؛ عضو ردیف را.',
      f2HintFa: 'شکل را با یادسپارش بسنج: رِ یک‌خط (レ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای レ در هیراگانا/کاتاکانا با خوانش «ره» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-re',
  },
  {
    id: 'ex-kana-k3-rec-kata-ro',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ro',
    assessesConcepts: ['kata-ro'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ロ',
    options: [
      {
        id: 'a',
        label: '«رُ»',
      },
      {
        id: 'b',
        label: '«را»',
      },
      {
        id: 'c',
        label: '«ری»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«را» صدای کانای دیگری است.',
      c: '«ری» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ロ» است — جعبهٔ بسته؛ عضو ردیف را.',
      f2HintFa: 'شکل را با یادسپارش بسنج: جعبهٔ بسته — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ロ در هیراگانا/کاتاکانا با خوانش «رُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ro',
  },
  {
    id: 'ex-kana-k3-rcl-kata-ra',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ra',
    assessesConcepts: ['kata-ra'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «را» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'り',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'ラ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      b: '«ら» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «را» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«را» = ラ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ra',
  },
  {
    id: 'ex-kana-k3-rcl-kata-ri',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ri',
    assessesConcepts: ['kata-ri'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «ری» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'リ',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: '«り» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «ری» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«ری» = リ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ri',
  },
  {
    id: 'ex-kana-k3-rcl-kata-ru',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ru',
    assessesConcepts: ['kata-ru'],
    difficulty: 2,
    promptFa: 'کانای «رو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ル',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «رو» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«رو» = ル.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ru',
  },
  {
    id: 'ex-kana-k3-rcl-kata-re',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-re',
    assessesConcepts: ['kata-re'],
    difficulty: 2,
    promptFa: 'کانای «ره» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'レ',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «ره» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«ره» = レ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-re',
  },
  {
    id: 'ex-kana-k3-rcl-kata-ro',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-ro',
    assessesConcepts: ['kata-ro'],
    difficulty: 2,
    promptFa: 'کانای «رُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'ロ',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کانای دیگری با همین ردیف.',
      c: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «رُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«رُ» = ロ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ro',
  },
  {
    id: 'ex-kana-k3-lis-kata-ra',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ra',
    assessesConcepts: ['kata-ra'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'り',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'ラ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«り» صدای «ری» است — شنیده‌شده «را» بود.',
      b: '«ら» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «را» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «را» را جست‌وجو کن.',
      f3ExplainFa: '«ラ» با خوانش «را» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ra',
  },
  {
    id: 'ex-kana-k3-lis-kata-ri',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ri',
    assessesConcepts: ['kata-ri'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'リ',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ら» صدای «را» است — شنیده‌شده «ری» بود.',
      c: '«り» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ری» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ری» را جست‌وجو کن.',
      f3ExplainFa: '«リ» با خوانش «ری» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ri',
  },
  {
    id: 'ex-kana-k3-lis-kata-ru',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ru',
    assessesConcepts: ['kata-ru'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ル',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ら» صدای «را» است — شنیده‌شده «رو» بود.',
      c: '«り» صدای «ری» است — شنیده‌شده «رو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «رو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «رو» را جست‌وجو کن.',
      f3ExplainFa: '«ル» با خوانش «رو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ru',
  },
  {
    id: 'ex-kana-k3-lis-kata-re',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-re',
    assessesConcepts: ['kata-re'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'レ',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ら» صدای «را» است — شنیده‌شده «ره» بود.',
      c: '«り» صدای «ری» است — شنیده‌شده «ره» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ره» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ره» را جست‌وجو کن.',
      f3ExplainFa: '«レ» با خوانش «ره» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-re',
  },
  {
    id: 'ex-kana-k3-lis-kata-ro',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ro',
    assessesConcepts: ['kata-ro'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'ロ',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ら» صدای «را» است — شنیده‌شده «رُ» بود.',
      c: '«り» صدای «ری» است — شنیده‌شده «رُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «رُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «رُ» را جست‌وجو کن.',
      f3ExplainFa: '«ロ» با خوانش «رُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-26-kata-ra-card-kata-ro',
  },
  {
    id: 'ex-kana-k4-warm-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ra',
    assessesConcepts: ['kata-ra'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ラ',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ら» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      c: '«り» صدای «ری» است — شنیده‌شده «را» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «را» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «را» را جست‌وجو کن.',
      f3ExplainFa: '«ラ» با خوانش «را» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k4-warm-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ri',
    assessesConcepts: ['kata-ri'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'リ',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'り',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ら» صدای «را» است — شنیده‌شده «ری» بود.',
      c: '«り» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ری» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ری» را جست‌وجو کن.',
      f3ExplainFa: '«リ» با خوانش «ری» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k4-warm-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ru',
    assessesConcepts: ['kata-ru'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'り',
      },
      {
        id: 'b',
        label: 'ら',
      },
      {
        id: 'c',
        label: 'ル',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«り» صدای «ری» است — شنیده‌شده «رو» بود.',
      b: '«ら» صدای «را» است — شنیده‌شده «رو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «رو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «رو» را جست‌وجو کن.',
      f3ExplainFa: '«ル» با خوانش «رو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k12-rec-kata-wo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-wo',
    assessesConcepts: ['kata-wo'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ヲ',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«وا»',
      },
      {
        id: 'c',
        label: '«اُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «آ» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«وا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ヲ» است — ذرهٔ مفعولِ جمله؛ عضو ردیف وا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ذرهٔ مفعولِ جمله — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ヲ در هیراگانا/کاتاکانا با خوانش «اُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-27-kata-wa-card-kata-wo',
  },
  {
    id: 'ex-kana-k12-rec-kata-wa',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-wa',
    assessesConcepts: ['kata-wa'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ワ',
    options: [
      {
        id: 'a',
        label: '«فو»',
      },
      {
        id: 'b',
        label: '«وا»',
      },
      {
        id: 'c',
        label: '«اُ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «فو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«اُ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ワ» است — وا با پا (ワ)؛ عضو ردیف وا. قاطی‌پذیرِ رایجش «フ» است.',
      f2HintFa: 'ワ تا پایین ادامه دارد؛ フ نیمه‌کاره می‌ماند. همین نشانه، «ワ» را از «フ» جدا می‌کند.',
      f3ExplainFa: 'کانای ワ در هیراگانا/کاتاکانا با خوانش «وا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-27-kata-wa-card-kata-wa',
  },
  {
    id: 'ex-kana-k12-rcl-kata-wa',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-wa',
    assessesConcepts: ['kata-wa'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «وا» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ワ',
      },
      {
        id: 'b',
        label: 'フ',
      },
      {
        id: 'c',
        label: 'わ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'جفت اشتباه‌پذیر — به تفاوت شکل دقت کن.',
      c: '«わ» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
    },
    feedback: {
      f1Fa: 'کانای «وا» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'کانای درست به خط کاتاکانا است — شکلش را با یادسپارش مقایسه کن.',
      f3ExplainFa: '«وا» = ワ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-27-kata-wa-card-kata-wa',
  },
  {
    id: 'ex-kana-k12-rcl-kata-wo',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'kata-wo',
    assessesConcepts: ['kata-wo'],
    difficulty: 2,
    promptFa: 'کانای کاتاکانا برای خوانش «اُ» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'を',
      },
      {
        id: 'b',
        label: 'わ',
      },
      {
        id: 'c',
        label: 'ヲ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«を» همان خوانش است اما به خط هیراگانا — خواستهٔ سؤال کاتاکاناست.',
      b: 'کانای دیگری با همین ردیف.',
    },
    feedback: {
      f1Fa: 'کانای «اُ» این نیست — به شکل درست نگاه کن.',
      f2HintFa: 'به شکل جفت اشتباه‌پذیرش دقت کن: با «ソ» قاطی نکن — کانای درست به خط کاتاکانا است.',
      f3ExplainFa: '«اُ» = ヲ.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-27-kata-wa-card-kata-wo',
  },
  {
    id: 'ex-kana-k12-lis-kata-wa',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-wa',
    assessesConcepts: ['kata-wa'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ワ',
      },
      {
        id: 'b',
        label: 'フ',
      },
      {
        id: 'c',
        label: 'わ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«フ» صدای «فو» است — شنیده‌شده «وا» بود.',
      c: '«わ» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «وا» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «وا» را جست‌وجو کن.',
      f3ExplainFa: '«ワ» با خوانش «وا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-27-kata-wa-card-kata-wa',
  },
  {
    id: 'ex-kana-k12-lis-kata-wo',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-wo',
    assessesConcepts: ['kata-wo'],
    difficulty: 2,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط کاتاکانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'を',
      },
      {
        id: 'b',
        label: 'わ',
      },
      {
        id: 'c',
        label: 'ヲ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«を» همان صدا را دارد اما به خط هیراگانا است — پاسخ باید کاتاکانا باشد.',
      b: '«わ» صدای «وا» است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.',
      f3ExplainFa: '«ヲ» با خوانش «اُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-27-kata-wa-card-kata-wo',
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
    id: 'ex-kana-k8-clo-1',
    type: 'cloze',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'واژهٔ «قهوه» را کامل کن — کشش کجا می‌آید؟',
    options: [
      {
        id: 'a',
        label: 'ー',
      },
      {
        id: 'b',
        label: 'ン',
      },
      {
        id: 'c',
        label: 'イ',
      },
    ],
    correctOptionId: 'a',
    clozeTokens: ['コ', null, 'ヒ', 'ー'],
    distractorRationaleFa: {
      b: '「ン» یک کاناست، علامت کشش نیست.',
      c: 'در کاتاکانا کشش با ー نوشته می‌شود نه い.',
    },
    feedback: {
      f1Fa: 'کشش با خط افقی نوشته می‌شود.',
      f2HintFa: 'خط افقی = ー.',
      f3ExplainFa: '「コーヒー」 = コ+ー+ヒ+ー — دو کشش.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: قهوه',
    promptJa: 'コーヒー',
    promptJaReading: 'کووهیی',
    options: [
      {
        id: 'a',
        label: '«کوهی»',
      },
      {
        id: 'b',
        label: '«گووهی»',
      },
      {
        id: 'c',
        label: '«کووهیی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'کششِ بعد از 「コ» جا افتاده.',
      b: '「コ» بی‌علامت است — «ک»، نه «گ».',
    },
    feedback: {
      f1Fa: 'دو «ー» در واژه است — «کوو+هیی».',
      f2HintFa: 'کانا به کانا بخوان: «ک»…',
      f3ExplainFa: '«コーヒー» = «کووهیی» (قهوه) — コ+ー+ヒ+ー، دو کشش.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-lis-1',
    type: 'rule-listening',
    targetSkill: 'listening',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'به صدا گوش بده — کدام واژه را شنیدی؟',
    promptJa: 'コーヒー',
    promptJaReading: 'کووهیی (قهوه)',
    options: [
      {
        id: 'a',
        label: 'コヒー',
      },
      {
        id: 'b',
        label: 'コーヒー',
      },
      {
        id: 'c',
        label: 'コーヒ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کشش اول جا افتاده — «کوهی» نادرست است.',
      c: 'کشش آخر جا افتاده؛ واژهٔ شنیده‌شده دو کشش دارد: «کوو-هیی».',
    },
    feedback: {
      f1Fa: 'این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.',
      f2HintFa: 'واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.',
      f3ExplainFa: 'پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-asm-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان',
    promptJa: 'ケーキ',
    promptJaReading: 'کِیکی',
    options: [
      {
        id: 'a',
        label: '«کِکی»',
      },
      {
        id: 'b',
        label: '«کِیکی»',
      },
      {
        id: 'c',
        label: '«گِیکی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'کشش «ای» (ー بعد از ケ) جا افتاده.',
      c: '「ケ» بی‌علامت است — «ک»، نه «گ».',
    },
    feedback: {
      f1Fa: 'یک ー بعد از ケ.',
      f2HintFa: 'کِی-کی.',
      f3ExplainFa: '「ケーキ」 = «کِیکی» (کیک) — ケ+ー+キ.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k8-asm-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: کولا (نوشیدنی)',
    promptJa: 'コーラ',
    promptJaReading: 'کوورا',
    options: [
      {
        id: 'a',
        label: '«کورا»',
      },
      {
        id: 'b',
        label: '«کوورا»',
      },
      {
        id: 'c',
        label: '«کووررا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「ー» را جا انداخته‌ای: «کو-و-را».',
      c: 'یک کشش، نه دو تا.',
    },
    feedback: {
      f1Fa: 'کششِ «او» بعد از コ.',
      f2HintFa: 'کوو-را.',
      f3ExplainFa: '「コーラ」 = «کوورا» (کولا) — コ+ー+ラ (۳ مورا).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k13-disc-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 3,
    promptFa: 'این نشانه به کدام خط نوشتاری ژاپنی تعلق دارد؟',
    promptJa: 'ひ',
    options: [
      {
        id: 'a',
        label: 'هیراگانا',
      },
      {
        id: 'b',
        label: 'کاتاکانا',
      },
      {
        id: 'c',
        label: 'کانجی',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کاتاکانا گوشه‌دار و صاف است؛ ひ پیچ‌های نرم و پیوسته دارد.',
      c: 'کانجی نمادهایی پیچیده با خط‌های جدا است؛ ひ فقط دو پیچِ نرم و پیوسته است.',
    },
    feedback: {
      f1Fa: '«ひ» را با شکل قرینه‌اش اشتباه گرفتی.',
      f2HintFa: 'خط کاتاکانا گوشه‌دار و صاف است؛ هیراگانا پیچ‌دار و نرم.',
      f3ExplainFa: '«ひ» عضو خط هیراگانا است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k13-disc-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-shi',
    assessesConcepts: ['kata-shi'],
    difficulty: 3,
    promptFa: 'این نشانه به کدام خط نوشتاری ژاپنی تعلق دارد؟',
    promptJa: 'シ',
    options: [
      {
        id: 'a',
        label: 'هیراگانا',
      },
      {
        id: 'b',
        label: 'کاتاکانا',
      },
      {
        id: 'c',
        label: 'کانجی',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'هیراگانا نرم و پیوسته است؛ シ سه خطِ صافِ گوشه‌دار دارد.',
      c: 'کانجی پیچیدگی و خط‌های جدا دارد؛ シ فقط سه خطِ ساده است.',
    },
    feedback: {
      f1Fa: '«シ» را با شکل قرینه‌اش اشتباه گرفتی.',
      f2HintFa: 'خط کاتاکانا گوشه‌دار و صاف است؛ هیراگانا پیچ‌دار و نرم.',
      f3ExplainFa: '«シ» عضو خط کاتاکانا است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k13-disc-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-so',
    assessesConcepts: ['hira-so'],
    difficulty: 3,
    promptFa: 'این نشانه به کدام خط نوشتاری ژاپنی تعلق دارد؟',
    promptJa: 'そ',
    options: [
      {
        id: 'a',
        label: 'هیراگانا',
      },
      {
        id: 'b',
        label: 'کاتاکانا',
      },
      {
        id: 'c',
        label: 'کانجی',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کاتاکانا گوشه‌های صاف دارد؛ そ مسیرِ پیوستهٔ نرم و زیگزاگ است.',
      c: 'کانجی باکس و خط‌های جدا دارد؛ そ یک مسیرِ پیوستهٔ نرم است.',
    },
    feedback: {
      f1Fa: '«そ» را با شکل قرینه‌اش اشتباه گرفتی.',
      f2HintFa: 'خط کاتاکانا گوشه‌دار و صاف است؛ هیراگانا پیچ‌دار و نرم.',
      f3ExplainFa: '«そ» عضو خط هیراگانا است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k13-disc-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-ne',
    assessesConcepts: ['kata-ne'],
    difficulty: 3,
    promptFa: 'این نشانه به کدام خط نوشتاری ژاپنی تعلق دارد؟',
    promptJa: 'ネ',
    options: [
      {
        id: 'a',
        label: 'هیراگانا',
      },
      {
        id: 'b',
        label: 'کاتاکانا',
      },
      {
        id: 'c',
        label: 'کانجی',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'هیراگانا نرم و پیوسته است؛ ネ خط‌های صاف و گوشه‌های تیز دارد.',
      c: 'کانجی پیچیدگیِ بیشتری دارد؛ ネ فقط سه خطِ ساده است.',
    },
    feedback: {
      f1Fa: '«ネ» را با شکل قرینه‌اش اشتباه گرفتی.',
      f2HintFa: 'خط کاتاکانا گوشه‌دار و صاف است؛ هیراگانا پیچ‌دار و نرم.',
      f3ExplainFa: '«ネ» عضو خط کاتاکانا است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k13-disc-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-nu',
    assessesConcepts: ['kata-nu'],
    difficulty: 3,
    promptFa: 'این نشانه به کدام خط نوشتاری ژاپنی تعلق دارد؟',
    promptJa: 'ヌ',
    options: [
      {
        id: 'a',
        label: 'هیراگانا',
      },
      {
        id: 'b',
        label: 'کاتاکانا',
      },
      {
        id: 'c',
        label: 'کانجی',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'هیراگانا پیچِ نرم دارد؛ ヌ مثلثِ صافِ رو به پایین است.',
      c: 'کانجی باکس‌دار است؛ ヌ فقط دو خط دارد.',
    },
    feedback: {
      f1Fa: '«ヌ» را با شکل قرینه‌اش اشتباه گرفتی.',
      f2HintFa: 'خط کاتاکانا گوشه‌دار و صاف است؛ هیراگانا پیچ‌دار و نرم.',
      f3ExplainFa: '«ヌ» عضو خط کاتاکانا است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-k13-disc-6',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ha',
    assessesConcepts: ['hira-ha'],
    difficulty: 3,
    promptFa: 'این نشانه به کدام خط نوشتاری ژاپنی تعلق دارد؟',
    promptJa: 'は',
    options: [
      {
        id: 'a',
        label: 'هیراگانا',
      },
      {
        id: 'b',
        label: 'کاتاکانا',
      },
      {
        id: 'c',
        label: 'کانجی',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'کاتاکانا گوشه‌دار است؛ は یک خط و یک قوسِ نرم دارد.',
      c: 'کانجی خط‌های جدا و باکس دارد؛ は یک مسیرِ پیوستهٔ نرم است.',
    },
    feedback: {
      f1Fa: '«は» را با شکل قرینه‌اش اشتباه گرفتی.',
      f2HintFa: 'خط کاتاکانا گوشه‌دار و صاف است؛ هیراگانا پیچ‌دار و نرم.',
      f3ExplainFa: '«は» عضو خط هیراگانا است.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-29-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دوربین',
    promptJa: 'カメラ',
    promptJaReading: 'کامِرا',
    options: [
      {
        id: 'a',
        label: '««کامورا»»',
      },
      {
        id: 'b',
        label: '««کامِرو»»',
      },
      {
        id: 'c',
        label: '«کامِرا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'م را دوبار نخوان — مِ، نه مُو.',
      b: 'م را دوبار نخوان — مِ، نه مُو.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «カメラ» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «کام…» شروع می‌شود.',
      f3ExplainFa: '«カメラ» = «کامِرا» (دوربین).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-29-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دستشویی',
    promptJa: 'トイレ',
    promptJaReading: 'تُایرِه',
    options: [
      {
        id: 'a',
        label: '«تُایرِه»',
      },
      {
        id: 'b',
        label: '««تُورِه»»',
      },
      {
        id: 'c',
        label: '««تُایرِن»»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'イ این‌جا «ای» کوتاه است.',
      c: 'イ این‌جا «ای» کوتاه است.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «トイレ» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «تُا…» شروع می‌شود.',
      f3ExplainFa: '«トイレ» = «تُایرِه» (دستشویی).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-29-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: تاکسی',
    promptJa: 'タクシー',
    promptJaReading: 'تاکوشیی',
    options: [
      {
        id: 'a',
        label: '««تاکوشی»»',
      },
      {
        id: 'b',
        label: '«تاکوشیی»',
      },
      {
        id: 'c',
        label: '««تاکوسِی»»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'خط کشیدهٔ آخر را جا نینداز — شیی کشیده.',
      c: 'خط کشیدهٔ آخر را جا نینداز — شیی کشیده.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «タクシー» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «تاک…» شروع می‌شود.',
      f3ExplainFa: '«タクシー» = «تاکوشیی» (تاکسی).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-29-dec-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دفترچه',
    promptJa: 'ノート',
    promptJaReading: 'نووتو',
    options: [
      {
        id: 'a',
        label: '««نوتو»»',
      },
      {
        id: 'b',
        label: '««نوتِه»»',
      },
      {
        id: 'c',
        label: '«نووتو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'ー یعنی اُوی کشیده — دو بار او: نوو.',
      b: 'ー یعنی اُوی کشیده — دو بار او: نوو.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «ノート» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «نوو…» شروع می‌شود.',
      f3ExplainFa: '«ノート» = «نووتو» (دفترچه).',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-30-dec-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: قهوه (آیتم منو)',
    promptJa: 'コーヒー',
    promptJaReading: 'کووهیی',
    options: [
      {
        id: 'a',
        label: '«کووهیی»',
      },
      {
        id: 'b',
        label: '««کوهی»»',
      },
      {
        id: 'c',
        label: '««کووکی»»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'هر دو واکهٔ کشیده را بخوان.',
      c: 'هر دو واکهٔ کشیده را بخوان.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «コーヒー» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «کوو…» شروع می‌شود.',
      f3ExplainFa: '«コーヒー» = «کووهیی» (قهوه (آیتم منو)).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-30-reading-board',
  },
  {
    id: 'ex-kana-30-dec-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دستگاه آوازخوانی',
    promptJa: 'カラオケ',
    promptJaReading: 'کارائوکه',
    options: [
      {
        id: 'a',
        label: '««کارااُکه»»',
      },
      {
        id: 'b',
        label: '«کارائوکه»',
      },
      {
        id: 'c',
        label: '««کاراتوکه»»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'را — او — که؛ چهار مورا، بی‌کشش.',
      c: 'را — او — که؛ چهار مورا، بی‌کشش.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «カラオケ» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «کار…» شروع می‌شود.',
      f3ExplainFa: '«カラオケ» = «کارائوکه» (دستگاه آوازخوانی).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-30-reading-board',
  },
  {
    id: 'ex-kana-30-dec-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'kana-orientation',
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: دفترچه (برچسب کالا)',
    promptJa: 'ノート',
    promptJaReading: 'نووتو',
    options: [
      {
        id: 'a',
        label: '««نوتو»»',
      },
      {
        id: 'b',
        label: '««نوته»»',
      },
      {
        id: 'c',
        label: '«نووتو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'ー کشش است: نوو، نه نو.',
      b: 'ー کشش است: نوو، نه نو.',
    },
    feedback: {
      f1Fa: 'کانا به کانا از چپ بخوان — «ノート» چند مورا دارد؛ کامل بخوانش.',
      f2HintFa: 'خوانش درست با «نوو…» شروع می‌شود.',
      f3ExplainFa: '«ノート» = «نووتو» (دفترچه (برچسب کالا)).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-30-reading-board',
  },
  {
    id: 'ex-kana-m2-menu-coffee',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['kata-ko', 'kata-hi', 'kata-i'],
    difficulty: 2,
    promptFa: 'در منوی کافه، کدام آیتم «قهوه» است؟',
    options: [
      {
        id: 'a',
        label: 'コーヒー',
      },
      {
        id: 'b',
        label: 'ケーキ',
      },
      {
        id: 'c',
        label: 'ミルク',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ケーキ = کیک — آیتم غذا، نه نوشیدنی.',
      c: 'ミルک = شیر — با مِی شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'コ+ー+ヒ+ー — «کووهیی».',
      f2HintFa: 'کشش ー در هر دو بخش — همان خط اول منو.',
      f3ExplainFa: 'コーヒー = قهوه — آیتم منوی کافه.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-30-reading-board',
  },
  {
    id: 'ex-kana-m2-menu-pc',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['kata-ka', 'kata-me', 'kata-ra'],
    difficulty: 2,
    promptFa: 'در تابلوی فروشگاه، کدام آیتم «دوربین» است؟',
    options: [
      {
        id: 'a',
        label: 'カメラ',
      },
      {
        id: 'b',
        label: 'エアコン',
      },
      {
        id: 'c',
        label: 'ハンカチ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'エアコン = کولر — با エ شروع می‌شود.',
      c: 'ハンカチ = رقبتن — با ハ شروع می‌شود.',
    },
    feedback: {
      f1Fa: 'کا — مِ — را؛ سه مورا.',
      f2HintFa: 'کوتاه‌شدهٔ camera — همان آیتمی که زیرش «دوربین» نوشته بود.',
      f3ExplainFa: '「カメラ」 = «کامِرا» (دوربین).',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-30-reading-board',
  },
  {
    id: 'ex-kana-m2-menu-sand',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kana-realworld-reading',
    assessesConcepts: ['kata-ke', 'kata-ki'],
    difficulty: 2,
    promptFa: 'کدام آیتم منو «کیک» است؟',
    options: [
      {
        id: 'a',
        label: 'ミルク',
      },
      {
        id: 'b',
        label: 'ケーキ',
      },
      {
        id: 'c',
        label: 'コーヒー',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'ミルک = شیر — نوشیدنی منوست، نه غذای شیرین.',
      c: 'コーヒー = قهوه — نوشیدنی است؛ با کششِ ー.',
    },
    feedback: {
      f1Fa: 'کِ + ی + کی — «کِیکی»؛ کششِ エ بعد از ケ.',
      f2HintFa: 'آیتم شیرینِ منوست و با کِی شروع می‌شود.',
      f3ExplainFa: 'ケーキ = کیک — از خط دومِ منوی کافه.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-30-reading-board',
  },
  {
    id: 'ex-kana-optrev-rec-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-e',
    assessesConcepts: ['hira-e'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'え',
    options: [
      {
        id: 'a',
        label: '«ای»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«اِ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «ای» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «え» است — عدد ۳ + خطِ تعجب؛ عضو ردیف آ.',
      f2HintFa: 'شکل را با یادسپارش بسنج: عدد ۳ + خطِ تعجب — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای え در هیراگانا/کاتاکانا با خوانش «اِ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-6',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'か',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«کی»',
      },
      {
        id: 'c',
        label: '«کا»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «کو» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«کی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «か» است — K لاتین + یک ضربه؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: K لاتین + یک ضربه — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای か در هیراگانا/کاتاکانا با خوانش «کا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-9',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ke',
    assessesConcepts: ['hira-ke'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'け',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«که»',
      },
      {
        id: 'c',
        label: '«کی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «کا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«کی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «け» است — K + قلاب = که؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: K + قلاب = که — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای け در هیراگانا/کاتاکانا با خوانش «که» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-10',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ko',
    assessesConcepts: ['hira-ko'],
    difficulty: 1,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'こ',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«کا»',
      },
      {
        id: 'c',
        label: '«کُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «کی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«کا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «こ» است — ۲ خوابیدهٔ کوچک؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: ۲ خوابیدهٔ کوچک — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای こ در هیراگانا/کاتاکانا با خوانش «کُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-a',
    assessesConcepts: ['hira-a'],
    difficulty: 2,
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
      f1Fa: 'این «あ» است — A لاتین با یک قلاب؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «お» است.',
      f2HintFa: 'あ فقط یک پیچ/دایره دارد؛ お دو تا گردیِ روبه‌رو دارد. همین نشانه، «あ» را از «お» جدا می‌کند.',
      f3ExplainFa: 'کانای あ در هیراگانا/کاتاکانا با خوانش «آ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-i',
    assessesConcepts: ['hira-i'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'い',
    options: [
      {
        id: 'a',
        label: '«ای»',
      },
      {
        id: 'b',
        label: '«ری»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ری» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «い» است — دو «۱»، یکی خمیده؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «り» است.',
      f2HintFa: 'い دو خطِ جدا دارد؛ り یک‌تکه و پیوسته است. همین نشانه، «い» را از «り» جدا می‌کند.',
      f3ExplainFa: 'کانای い در هیراگانا/کاتاکانا با خوانش «ای» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-u',
    assessesConcepts: ['hira-u'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'う',
    options: [
      {
        id: 'a',
        label: '«را»',
      },
      {
        id: 'b',
        label: '«او»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «را» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «う» است — دهانِ بازِ تعجب؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «ら» است.',
      f2HintFa: 'う یک تکهٔ جدا بالای سر دارد؛ ら کاملاً پیوسته است. همین نشانه، «う» را از «ら» جدا می‌کند.',
      f3ExplainFa: 'کانای う در هیراگانا/کاتاکانا با خوانش «او» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-o',
    assessesConcepts: ['hira-o'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'お',
    options: [
      {
        id: 'a',
        label: '«ای»',
      },
      {
        id: 'b',
        label: '«آ»',
      },
      {
        id: 'c',
        label: '«اُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «ای» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «お» است — مثل あ، ولی دو گردی؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «あ» است.',
      f2HintFa: 'あ یک پیچ دارد، お دو گردی — شمارش کن و اشتباه نمی‌کنی. همین نشانه، «お» را از «あ» جدا می‌کند.',
      f3ExplainFa: 'کانای お در هیراگانا/کاتاکانا با خوانش «اُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-7',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'き',
    options: [
      {
        id: 'a',
        label: '«کا»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«کی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «کا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«سا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «き» است — شکلِ کلید؛ عضو ردیف کا. قاطی‌پذیرِ رایجش «さ» است.',
      f2HintFa: 'き بالاهاش به هم وصل‌اند؛ さ یک سرِ جدا و خمیده دارد. همین نشانه، «き» را از «さ» جدا می‌کند.',
      f3ExplainFa: 'کانای き در هیراگانا/کاتاکانا با خوانش «کی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-8',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ku',
    assessesConcepts: ['hira-ku'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'く',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«هه»',
      },
      {
        id: 'c',
        label: '«کا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«هه» صدای کانای دیگری است.',
      c: '«کا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «く» است — منقارِ بازِ پرنده؛ عضو ردیف کا. قاطی‌پذیرِ رایجش «へ» است.',
      f2HintFa: 'く منقارِ تیزِ یک‌ضربه است؛ へ تیرِ خمیدهٔ دو ضربه. همین نشانه، «く» را از «へ» جدا می‌کند.',
      f3ExplainFa: 'کانای く در هیراگانا/کاتاکانا با خوانش «کو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-11',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'さ',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«چی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «کی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«چی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «さ» است — چاکِ «س» روی کیک؛ عضو ردیف سا. قاطی‌پذیرِ رایجش «き» و «ち» است.',
      f2HintFa:
        'さ سرِ جدای خمیده دارد و پایینش مثل ۴ است؛ き کلیدِ یک‌تکه است و ち مثل た بدون خط بالا. همین نشانه، «さ» را از «き» و «ち» جدا می‌کند.',
      f3ExplainFa: 'کانای さ در هیراگانا/کاتاکانا با خوانش «سا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optrev-rec-12',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-shi',
    assessesConcepts: ['hira-shi'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'し',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«تسو»',
      },
      {
        id: 'c',
        label: '«شی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «سا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«تسو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «し» است — قلابِ ماهیگیری به یک سمت؛ عضو ردیف سا. قاطی‌پذیرِ رایجش «つ» است.',
      f2HintFa:
        'し از بالا به پایین سر می‌خورد و یک ضربه‌اش صاف است؛ つ مثل موجی است که رو به بالا. همین نشانه، «し» را از «つ» جدا می‌کند.',
      f3ExplainFa: 'کانای し در هیراگانا/کاتاکانا با خوانش «شی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-a',
    assessesConcepts: ['hira-a'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'あ',
    options: [
      {
        id: 'a',
        label: '«اُ»',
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
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «اُ» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «あ» است — A لاتین با یک قلاب؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «お» است.',
      f2HintFa: 'あ فقط یک پیچ/دایره دارد؛ お دو تا گردیِ روبه‌رو دارد. همین نشانه، «あ» را از «お» جدا می‌کند.',
      f3ExplainFa: 'کانای あ در هیراگانا/کاتاکانا با خوانش «آ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-i',
    assessesConcepts: ['hira-i'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'い',
    options: [
      {
        id: 'a',
        label: '«آ»',
      },
      {
        id: 'b',
        label: '«ری»',
      },
      {
        id: 'c',
        label: '«ای»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «آ» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ری» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «い» است — دو «۱»، یکی خمیده؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «り» است.',
      f2HintFa: 'い دو خطِ جدا دارد؛ り یک‌تکه و پیوسته است. همین نشانه، «い» را از «り» جدا می‌کند.',
      f3ExplainFa: 'کانای い در هیراگانا/کاتاکانا با خوانش «ای» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-u',
    assessesConcepts: ['hira-u'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'う',
    options: [
      {
        id: 'a',
        label: '«او»',
      },
      {
        id: 'b',
        label: '«را»',
      },
      {
        id: 'c',
        label: '«آ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«را» صدای کانای دیگری است.',
      c: '«آ» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «う» است — دهانِ بازِ تعجب؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «ら» است.',
      f2HintFa: 'う یک تکهٔ جدا بالای سر دارد؛ ら کاملاً پیوسته است. همین نشانه، «う» را از «ら» جدا می‌کند.',
      f3ExplainFa: 'کانای う در هیراگانا/کاتاکانا با خوانش «او» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-o',
    assessesConcepts: ['hira-o'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'お',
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
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «آ» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«ای» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «お» است — مثل あ، ولی دو گردی؛ عضو ردیف آ. قاطی‌پذیرِ رایجش «あ» است.',
      f2HintFa: 'あ یک پیچ دارد، お دو گردی — شمارش کن و اشتباه نمی‌کنی. همین نشانه، «お» را از «あ» جدا می‌کند.',
      f3ExplainFa: 'کانای お در هیراگانا/کاتاکانا با خوانش «اُ» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ki',
    assessesConcepts: ['hira-ki'],
    difficulty: 2,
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
        label: '«کا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «سا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«کا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «き» است — شکلِ کلید؛ عضو ردیف کا. قاطی‌پذیرِ رایجش «さ» است.',
      f2HintFa: 'き بالاهاش به هم وصل‌اند؛ さ یک سرِ جدا و خمیده دارد. همین نشانه، «き» را از «さ» جدا می‌کند.',
      f3ExplainFa: 'کانای き در هیراگانا/کاتاکانا با خوانش «کی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-6',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ku',
    assessesConcepts: ['hira-ku'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'く',
    options: [
      {
        id: 'a',
        label: '«کو»',
      },
      {
        id: 'b',
        label: '«هه»',
      },
      {
        id: 'c',
        label: '«کا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«هه» صدای کانای دیگری است.',
      c: '«کا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «く» است — منقارِ بازِ پرنده؛ عضو ردیف کا. قاطی‌پذیرِ رایجش «へ» است.',
      f2HintFa: 'く منقارِ تیزِ یک‌ضربه است؛ へ تیرِ خمیدهٔ دو ضربه. همین نشانه، «く» را از «へ» جدا می‌کند.',
      f3ExplainFa: 'کانای く در هیراگانا/کاتاکانا با خوانش «کو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-7',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'さ',
    options: [
      {
        id: 'a',
        label: '«کی»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«چی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «کی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«چی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «さ» است — چاکِ «س» روی کیک؛ عضو ردیف سا. قاطی‌پذیرِ رایجش «き» و «ち» است.',
      f2HintFa:
        'さ سرِ جدای خمیده دارد و پایینش مثل ۴ است؛ き کلیدِ یک‌تکه است و ち مثل た بدون خط بالا. همین نشانه، «さ» را از «き» و «ち» جدا می‌کند.',
      f3ExplainFa: 'کانای さ در هیراگانا/کاتاکانا با خوانش «سا» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-8',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-shi',
    assessesConcepts: ['hira-shi'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'し',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«تسو»',
      },
      {
        id: 'c',
        label: '«شی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «سا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«تسو» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «し» است — قلابِ ماهیگیری به یک سمت؛ عضو ردیف سا. قاطی‌پذیرِ رایجش «つ» است.',
      f2HintFa:
        'し از بالا به پایین سر می‌خورد و یک ضربه‌اش صاف است؛ つ مثل موجی است که رو به بالا. همین نشانه، «し» را از «つ» جدا می‌کند.',
      f3ExplainFa: 'کانای し در هیراگانا/کاتاکانا با خوانش «شی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-9',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-chi',
    assessesConcepts: ['hira-chi'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ち',
    options: [
      {
        id: 'a',
        label: '«تا»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«چی»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «تا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«سا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ち» است — چالهٔ چایی ریخته؛ عضو ردیف تا. قاطی‌پذیرِ رایجش «さ» است.',
      f2HintFa:
        'ち پایینش مثل ۵ انگلیسی است؛ さ پایینش مثل ۴. سرِ جدای さ را ち ندارد. همین نشانه، «ち» را از «さ» جدا می‌کند.',
      f3ExplainFa: 'کانای ち در هیراگانا/کاتاکانا با خوانش «چی» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-optdrill-rec-10',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'つ',
    options: [
      {
        id: 'a',
        label: '«شی»',
      },
      {
        id: 'b',
        label: '«تسو»',
      },
      {
        id: 'c',
        label: '«تا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: 'شکلِ «شی» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      c: '«تا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «つ» است — موجی که رو به بالا؛ عضو ردیف تا. قاطی‌پذیرِ رایجش «し» است.',
      f2HintFa:
        'つ فقط یک ضربهٔ موجیِ رو به بالا دارد؛ し یک خطِ صاف + قلاب است. همین نشانه، «つ» را از «し» جدا می‌کند.',
      f3ExplainFa: 'کانای つ در هیراگانا/کاتاکانا با خوانش «تسو» خوانده می‌شود.',
    },
    assessmentRole: 'practice',
  },
  {
    id: 'ex-kana-p4-rec-tsu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'つ',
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
        label: '«چی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「し» قلابش پایین و رو به چپ است؛ つ کلاه دارد.',
      c: '「ち» مثل ۵ فارسی است؛ つ کلاهِ رو به بیرون دارد.',
    },
    feedback: {
      f1Fa: 'به جهت کلاپ/قلاب نگاه کن.',
      f2HintFa: 'کلاهِ رو به بیرون — گزینهٔ «شی» را حذف کن؛ قلابش رو به چپ و پایین است.',
      f3ExplainFa: 'この 「つ」 است — کلاهِ رو به بیرون؛ خوانش «تسو».',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-tsu',
  },
  {
    id: 'ex-kana-p4-lis-chi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-chi',
    assessesConcepts: ['hira-chi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ち',
      },
      {
        id: 'b',
        label: 'さ',
      },
      {
        id: 'c',
        label: 'き',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「さ» صدای «سا» است — شنیده‌شده «چی» بود.',
      c: '「き» صدای «کی» است — شنیده‌شده «چی» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «چی» بود — دوباره پخش کن.',
      f2HintFa: 'صدا با «چ» شروع می‌شود — گزینهٔ 「さ」 را حذف کن؛ آن با «س» شروع می‌شود.',
      f3ExplainFa: '「ち» با خوانش «چی» خوانده می‌شود — ۵-مانند؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-chi',
  },
  {
    id: 'ex-kana-p4-dec-sushi',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su', 'hira-shi'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    promptJaReading: 'سوشی',
    options: [
      {
        id: 'a',
        label: 'すし',
      },
      {
        id: 'b',
        label: 'しそ',
      },
      {
        id: 'c',
        label: 'そこ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ترتیب وارونه است — صدای شنیده‌شده با «سُ» شروع می‌شد؛ این با «شی» شروع می‌شود.',
      c: '「こ» صدای «کُ» است — صدای شنیده‌شده «شی» بود، نه «کُ».',
    },
    feedback: {
      f1Fa: 'صدا را دوباره پخش کن — با کدام صدا شروع شد؟',
      f2HintFa: 'با «سُ» شروع می‌شود — گزینهٔ 「そこ」 را حذف کن.',
      f3ExplainFa: '「すし» با خوانش «سوشی» خوانده می‌شود — از همان روزهای اول مسیر؛ حالا با گوش هم پیدایش می‌کنی.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-04-hira-sa-card-hira-su',
  },
  {
    id: 'ex-kana-p4-rec-n',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ん',
    options: [
      {
        id: 'a',
        label: '«ن»',
      },
      {
        id: 'b',
        label: '«سُ»',
      },
      {
        id: 'c',
        label: '«نو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「そ» مسیر باز و خمیده است؛ ん فشرده و یک‌ضربی.',
      c: '「ぬ» حلقهٔ کامل دارد؛ ゠ تکهٔ کوچک فشرده است.',
    },
    feedback: {
      f1Fa: 'به اندازه و شکل مسیر دقت کن.',
      f2HintFa: 'فشرده و یک‌ضربی — گزینهٔ «سُ» را حذف کن؛ آن مسیر باز زیگزاگ دارد.',
      f3ExplainFa: 'この 「ん」 است — تنها کانای تک‌صدای هیراگانا.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-08-hira-n-card-hira-n',
  },
  {
    id: 'ex-kana-p4-rec-ke',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ke',
    assessesConcepts: ['hira-ke'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'け',
    options: [
      {
        id: 'a',
        label: '«که»',
      },
      {
        id: 'b',
        label: '«کی»',
      },
      {
        id: 'c',
        label: '«هه»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「き» «کی» است — کلیدِ دوطبقه؛ け حلقه‌دار است.',
      c: '「へ» «هه» است — تک‌خطِ مورب.',
    },
    feedback: {
      f1Fa: 'این «け» است — K + قلاب = که؛ عضو ردیف کا.',
      f2HintFa: 'شکل را با یادسپارش بسنج: K + قلاب = که — گزینهٔ درست همین شکل است.',
      f3ExplainFa: '「け» با خوانش «که» خوانده می‌شود — حلقه با دُمِ بلند.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ke',
  },
  {
    id: 'ex-kana-p4-lis-ke',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ke',
    assessesConcepts: ['hira-ke'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'け',
      },
      {
        id: 'b',
        label: 'き',
      },
      {
        id: 'c',
        label: 'せ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「き» صدای «کی» است — شنیده‌شده «که» بود.',
      c: '「せ» صدای «سه» است — شنیده‌شده «که» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «که» بود — دوباره پخش کن.',
      f2HintFa: 'مصوت «اِ» بود — گزینهٔ 「せ」 را حذف کن.',
      f3ExplainFa: '「け» با خوانش «که» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-03-hira-ka-card-hira-ke',
  },
  {
    id: 'ex-kana-p4-rec-no',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-no',
    assessesConcepts: ['hira-no'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'の',
    options: [
      {
        id: 'a',
        label: '«نُ»',
      },
      {
        id: 'b',
        label: '«ره»',
      },
      {
        id: 'c',
        label: '«ته»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「れ» «ره» است — دُمِ بلندِ باز؛ の حلقه با دُمِ کوتاه.',
      c: '「て» «ته» است — خطِ افقی + عمود.',
    },
    feedback: {
      f1Fa: 'به حلقه و دُم نگاه کن.',
      f2HintFa: 'حلقهٔ این کانا بالا و دُمش کوتاه است — گزینهٔ «ته» را حذف کن؛ آن حلقه ندارد.',
      f3ExplainFa: '「の» با خوانش «نُ» خوانده می‌شود — حلقهٔ کامل با دُم.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-no',
  },
  {
    id: 'ex-kana-p4-lis-no',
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
        label: 'と',
      },
      {
        id: 'c',
        label: 'ろ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「と» صدای «تُ» است — شنیده‌شده «نُ» بود.',
      c: '「ろ» صدای «رُ» است — شنیده‌شده «نُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «نُ» بود — دوباره پخش کن.',
      f2HintFa: 'صدا با «ن» شروع می‌شود — گزینهٔ 「ろ」 را حذف کن.',
      f3ExplainFa: '「の» با خوانش «نُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-07-hira-na-card-hira-no',
  },
  {
    id: 'ex-kana-p4-rec-te',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-te',
    assessesConcepts: ['hira-te'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'て',
    options: [
      {
        id: 'a',
        label: '«ته»',
      },
      {
        id: 'b',
        label: '«تُ»',
      },
      {
        id: 'c',
        label: '«نا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「と» «تُ» است — قلاب دارد؛ て خطِ افقی دارد.',
      c: '「な» «نا» است — حلقهٔ باز.',
    },
    feedback: {
      f1Fa: 'به خط‌های کانا نگاه کن.',
      f2HintFa: 'این کانا قلاب ندارد و افقی است — گزینهٔ «تُ» را حذف کن.',
      f3ExplainFa: '「て» با خوانش «ته» خوانده می‌شود — خطِ افقی + قلابِ پایین.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-te',
  },
  {
    id: 'ex-kana-p4-rec-mu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-mu',
    assessesConcepts: ['hira-mu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'む',
    options: [
      {
        id: 'a',
        label: '«مو»',
      },
      {
        id: 'b',
        label: '«هُ»',
      },
      {
        id: 'c',
        label: '«نو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ほ» «هُ» است — چهار خط؛ む دُمِ گاوی دارد.',
      c: '「ぬ» «نو» است — حلقه در چپِ دُم.',
    },
    feedback: {
      f1Fa: 'به شکل کلی نگاه کن — دُم دارد؟',
      f2HintFa: 'این کانا دُمِ پیچ‌دار پایین دارد — گزینهٔ «هُ» را حذف کن؛ آن خطی است.',
      f3ExplainFa: '「む» با خوانش «مو» خوانده می‌شود — صورتِ کوچک با دُم.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mu',
  },
  {
    id: 'ex-kana-p4-rec-mo',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-mo',
    assessesConcepts: ['hira-mo'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'も',
    options: [
      {
        id: 'a',
        label: '«مُ»',
      },
      {
        id: 'b',
        label: '«مو»',
      },
      {
        id: 'c',
        label: '«هی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「む» «مو» است — دُمِ پیچ‌دار؛ も سه خطِ صاف.',
      c: '「ひ» «هی» است — حلقهٔ باز.',
    },
    feedback: {
      f1Fa: 'شمار خط‌های افقی را بشمار.',
      f2HintFa: 'سه خطِ تقریباً موازی — گزینهٔ «هی» را حذف کن؛ آن حلقه دارد.',
      f3ExplainFa: '「も» با خوانش «مُ» خوانده می‌شود — سه خطِ موازی با دُمِ کوتاه.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mo',
  },
  {
    id: 'ex-kana-p4-lis-ra',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'な',
      },
      {
        id: 'c',
        label: 'ま',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「な» صدای «نا» است — شنیده‌شده «را» بود.',
      c: '「ま» صدای «ما» است — شنیده‌شده «را» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «را» بود — دوباره پخش کن.',
      f2HintFa: 'صدا با «ر» شروع می‌شود — گزینهٔ 「ま」 را حذف کن.',
      f3ExplainFa: '「ら» با خوانش «را» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ra',
  },
  {
    id: 'ex-kana-p4-rec-ri',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ri',
    assessesConcepts: ['hira-ri'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'り',
    options: [
      {
        id: 'a',
        label: '«ری»',
      },
      {
        id: 'b',
        label: '«ای»',
      },
      {
        id: 'c',
        label: '«نی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「い» «ای» است — دو خطِ جدا؛ り قلاب دوتایی.',
      c: '「に» «نی» است — خط با دُمِ کوچک.',
    },
    feedback: {
      f1Fa: 'به شمار قطعه‌ها نگاه کن.',
      f2HintFa: 'این کانا دو قلابِ جدا دارد — گزینهٔ «نی» را حذف کن؛ آن یک خط + دُم است.',
      f3ExplainFa: '「り» با خوانش «ری» خوانده می‌شود — دو قلابِ موازی.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ri',
  },
  {
    id: 'ex-kana-p4-rec-ro2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ro',
    assessesConcepts: ['hira-ro'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ろ',
    options: [
      {
        id: 'a',
        label: '«رُ»',
      },
      {
        id: 'b',
        label: '«رو»',
      },
      {
        id: 'c',
        label: '«نُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「る» «رو» است — دُمِ حلقه‌دار؛ ろ صاف تمام می‌شود.',
      c: '「の» «نُ» است — حلقهٔ کامل.',
    },
    feedback: {
      f1Fa: 'به انتهای دُم نگاه کن — حلقه یا صاف؟',
      f2HintFa: 'دُم بدون حلقه تمام می‌شود — گزینهٔ «نُ» را حذف کن؛ آن حلقهٔ کامل دارد.',
      f3ExplainFa: '「ろ» با خوانش «رُ» خوانده می‌شود — حلقه با دُمِ صاف.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ro',
  },
  {
    id: 'ex-kana-p4-rec-hi',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ひ',
    options: [
      {
        id: 'a',
        label: '«هی»',
      },
      {
        id: 'b',
        label: '«هه»',
      },
      {
        id: 'c',
        label: '«مُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「へ» «هه» است — تک‌خط؛ ひ حلقهٔ باز دارد.',
      c: '「も» «مُ» است — سه خط.',
    },
    feedback: {
      f1Fa: 'به حلقهٔ باز نگاه کن.',
      f2HintFa: 'این کانا حلقهٔ باز دارد — گزینهٔ «هه» را حذف کن؛ آن تک‌خط است.',
      f3ExplainFa: '「ひ» با خوانش «هی» خوانده می‌شود — حلقهٔ باز با دُم.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-hi',
  },
  {
    id: 'ex-kana-p4-rec-ya',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ya',
    assessesConcepts: ['hira-ya'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'や',
    options: [
      {
        id: 'a',
        label: '«یا»',
      },
      {
        id: 'b',
        label: '«یُ»',
      },
      {
        id: 'c',
        label: '«ما»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「よ» «یُ» است — دُمِ کوتاه؛ や سه‌خطی.',
      c: '「ま» «ما» است — حلقهٔ بسته زیر خط.',
    },
    feedback: {
      f1Fa: 'به شمار خط‌ها نگاه کن.',
      f2HintFa: 'سه خط دارد — گزینهٔ «یُ» را حذف کن؛ آن دو خط دارد.',
      f3ExplainFa: '「や» با خوانش «یا» خوانده می‌شود — سه خط با قلاب.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-ya',
  },
  {
    id: 'ex-kana-p4-rec-yu',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-yu',
    assessesConcepts: ['hira-yu'],
    difficulty: 2,
    promptFa: 'این نشانهٔ ژاپنی چه صدایی دارد؟',
    promptJa: 'ゆ',
    options: [
      {
        id: 'a',
        label: '«یو»',
      },
      {
        id: 'b',
        label: '«یا»',
      },
      {
        id: 'c',
        label: '«یُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「や» «یا» است — سه خط؛ ゆ ماهی‌مانند با دُم.',
      c: '「よ» «یُ» است — دُمِ کوتاه.',
    },
    feedback: {
      f1Fa: 'به شکل کلی نگاه کن.',
      f2HintFa: 'ماهی‌مانند با دُم — گزینهٔ «یُ» را حذف کن؛ آن دُمِ کوتاه دارد.',
      f3ExplainFa: '「ゆ» با خوانش «یو» خوانده می‌شود — ماهی با دُم.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-12-hira-ya-card-hira-yu',
  },
  {
    id: 'ex-kana-p4-lis-wo2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wo',
    assessesConcepts: ['hira-wo'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.',
    options: [
      {
        id: 'a',
        label: 'を',
      },
      {
        id: 'b',
        label: 'お',
      },
      {
        id: 'c',
        label: 'わ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「お» صدای «اُ» است — شکل‌ها شبیه‌اند اما を خطِ اضافه دارد.',
      c: '「わ» صدای «وا» است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود — دوباره پخش کن.',
      f2HintFa: 'گزینهٔ 「わ」 را حذف کن؛ آن «وا» است.',
      f3ExplainFa: '「を» با خوانش «اُ» خوانده می‌شود — ذرهٔ مفعول؛ پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-14-hira-wa-card-hira-wo',
  },
  {
    id: 'ex-kana-p4-rcl-te',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-te',
    assessesConcepts: ['hira-te'],
    difficulty: 2,
    promptFa: 'کانای «ته» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'て',
      },
      {
        id: 'b',
        label: 'と',
      },
      {
        id: 'c',
        label: 'た',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「と» «تُ» است — قلاب دارد؛ て افقی است.',
      c: '「た» «تا» است — دُمِ بسته دارد.',
    },
    feedback: {
      f1Fa: 'به خط‌های کانا نگاه کن.',
      f2HintFa: 'کانای «ته» قلابِ پایینی دارد و افقی شروع می‌شود — گزینهٔ 「た」 را حذف کن.',
      f3ExplainFa: 'この 「て» است — خطِ افقی + قلابِ پایین.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-06-hira-ta-card-hira-te',
  },
  {
    id: 'ex-kana-p4-rcl-mu',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-mu',
    assessesConcepts: ['hira-mu'],
    difficulty: 2,
    promptFa: 'کانای «مو» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'む',
      },
      {
        id: 'b',
        label: 'め',
      },
      {
        id: 'c',
        label: 'も',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「め» «مه» است — حلقه در راست؛ む دُمِ گاوی.',
      c: '「も» «مُ» است — سه خط.',
    },
    feedback: {
      f1Fa: 'به دُم این خانواده نگاه کن.',
      f2HintFa: 'کانای «مو» دُمِ پیچ‌دار پایین دارد — گزینهٔ 「も」 را حذف کن؛ آن سه خط است.',
      f3ExplainFa: 'この 「む» است — صورتِ کوچک با دُمِ پیچ‌دار.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-11-hira-ma-card-hira-mu',
  },
  {
    id: 'ex-kana-p4-rcl-ra',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra'],
    difficulty: 2,
    promptFa: 'کانای «را» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ら',
      },
      {
        id: 'b',
        label: 'ろ',
      },
      {
        id: 'c',
        label: 'さ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「ろ» «رُ» است — دُم صاف؛ ら حلقه دارد.',
      c: '「さ» «سا» است — تیغهٔ سه‌تکه.',
    },
    feedback: {
      f1Fa: 'به حلقه و دُم نگاه کن.',
      f2HintFa: 'کانای «را» حلقهٔ کوچک دارد — گزینهٔ 「さ」 را حذف کن؛ آن تیغه است.',
      f3ExplainFa: 'この 「ら» است — حلقهٔ کوچک با دُم.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ra',
  },
  {
    id: 'ex-kana-p4-rcl-ri',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-ri',
    assessesConcepts: ['hira-ri'],
    difficulty: 2,
    promptFa: 'کانای «ری» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'り',
      },
      {
        id: 'b',
        label: 'い',
      },
      {
        id: 'c',
        label: 'に',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「い» «ای» است — دو خطِ جدا.',
      c: '「に» «نی» است — خط + دُمِ کوچک.',
    },
    feedback: {
      f1Fa: 'به شکل دو قلاب نگاه کن.',
      f2HintFa: 'کانای «ری» دو قلابِ موازی دارد — گزینهٔ 「い」 را حذف کن.',
      f3ExplainFa: 'この 「り» است — دو قلابِ موازی.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-13-hira-ra-card-hira-ri',
  },
  {
    id: 'ex-kana-p4-rcl-hi',
    type: 'kana-recall',
    targetSkill: 'vocab',
    targetConcept: 'hira-hi',
    assessesConcepts: ['hira-hi'],
    difficulty: 2,
    promptFa: 'کانای «هی» کدام است؟',
    options: [
      {
        id: 'a',
        label: 'ひ',
      },
      {
        id: 'b',
        label: 'へ',
      },
      {
        id: 'c',
        label: 'ふ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「へ» «هه» است — تک‌خط؛ ひ حلقه دارد.',
      c: '「ふ» «فو» است — ابرمانند.',
    },
    feedback: {
      f1Fa: 'به حلقه نگاه کن.',
      f2HintFa: 'کانای «هی» حلقهٔ باز دارد — گزینهٔ 「ふ」 را حذف کن؛ آن ابرمانند است.',
      f3ExplainFa: 'この 「ひ» است — حلقهٔ باز با دُم.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'blk-stn-kana-10-hira-ha-card-hira-hi',
  },
  {
    id: 'ex-kana-gate-m1-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ko',
    assessesConcepts: ['hira-ko'],
    difficulty: 2,
    promptFa: 'این کانا چه صدایی دارد؟',
    promptJa: 'こ',
    options: [
      {
        id: 'a',
        label: '«کُ»',
      },
      {
        id: 'b',
        label: '«تُ»',
      },
      {
        id: 'c',
        label: '«اُ»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '「て» صدای «تُ» است — اینجا こ را می‌بینی (دو قوسِ نابرابر)، نه て.',
      c: '「お» صدای «اُ» است — دومی دم دارد؛ این こ است.',
    },
    feedback: {
      f1Fa: 'این «こ» است — ۲ خوابیدهٔ کوچک؛ عضو ردیف کا.',
      f2HintFa:
        'شکل را با یادسپارش بسنج: ۲ خوابیدهٔ کوچک — گزینهٔ درست همین شکل است. جفت‌های نامبرده را بعداً در مسیر می‌بینی.',
      f3ExplainFa: 'کانای こ در هیراگانا/کاتاکانا با خوانش «کُ» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-kana-gate-m1-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 2,
    promptFa: 'این کانا چه صدایی دارد؟',
    promptJa: 'つ',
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
        label: '«تا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«شی» صدای کانای دیگری است.',
      c: '«تا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «つ» است — موجی که رو به بالا؛ عضو ردیف تا. قاطی‌پذیرِ رایجش «し» است — بعداً در مسیر می‌بینی‌اش.',
      f2HintFa: 'نشانهٔ نوشتاری: یک ضربه: از چپِ پایین شروع کن و به بالا خم کن. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای つ در هیراگانا/کاتاکانا با خوانش «تسو» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-kana-gate-m1-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-na',
    assessesConcepts: ['kata-na'],
    difficulty: 2,
    promptFa: 'این کانا چه صدایی دارد؟',
    promptJa: 'ナ',
    options: [
      {
        id: 'a',
        label: '«نا»',
      },
      {
        id: 'b',
        label: '«تا»',
      },
      {
        id: 'c',
        label: '«نی»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«تا» صدای کانای دیگری است.',
      c: '«نی» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ナ» است — نا بدون سقف (ナ)؛ عضو ردیف نا. قاطی‌پذیرِ رایجش «タ» است — بعداً در مسیر می‌بینی‌اش.',
      f2HintFa: 'شکل را با یادسپارش بسنج: نا بدون سقف (ナ) — گزینهٔ درست همین شکل است.',
      f3ExplainFa: 'کانای ナ در هیراگانا/کاتاکانا با خوانش «نا» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-kana-gate-m1-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-sa',
    assessesConcepts: ['hira-sa'],
    difficulty: 1,
    promptFa: 'این کانا چه صدایی دارد؟',
    promptJa: 'さ',
    options: [
      {
        id: 'a',
        label: '«سِ»',
      },
      {
        id: 'b',
        label: '«سا»',
      },
      {
        id: 'c',
        label: '«سُ»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«سه» صدای کانای せ است — این شکل さ است.',
      c: '«سُ» صدای کانای そ است — این شکل さ است.',
    },
    feedback: {
      f1Fa: 'یک بار دیگر به شکل さ نگاه کن — ردیف «س» است.',
      f2HintFa:
        'شکل را همین‌جا ببین: یک خطِ جدا بالای سر و زیرش ضربهٔ ۴مانند — یادسپارِ «چاقو روی کیک»؛ نه پردهٔ بادِ せ و نه زیگزاگِ そ.',
      f3ExplainFa: 'کانای さ با خوانش «سا» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-kana-gate-m1-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-mi',
    assessesConcepts: ['kata-mi'],
    difficulty: 2,
    promptFa: 'این کانای کاتاکانا چه صدایی دارد؟',
    promptJa: 'ミ',
    options: [
      {
        id: 'a',
        label: '«مُ»',
      },
      {
        id: 'b',
        label: '«مو»',
      },
      {
        id: 'c',
        label: '«می»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«مُ» صدای کانای モ است — این شکل ミ است.',
      b: '«مو» صدای کانای ム است — این شکل ミ است.',
    },
    feedback: {
      f1Fa: 'یک بار دیگر به شکل ミ نگاه کن — ردیف «م» است.',
      f2HintFa:
        'شکل را همین‌جا ببین: سه خطِ خوابیده (مثل عدد ۳) — یادسپارِ «سه خط = ۳»؛ ム مثلثِ دُمدار است و モ دو خطِ عرضی دارد.',
      f3ExplainFa: 'کانای ミ (کاتاکانا) با خوانش «می» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M1',
  },
  {
    id: 'ex-kana-gate-m3-1',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hira-se',
    assessesConcepts: ['hira-se', 'hira-n', 'hira-se', 'hira-i'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: معلم / استاد',
    promptJa: 'せんせい',
    promptJaReading: 'سِنسِی',
    options: [
      {
        id: 'a',
        label: '«سِنسِ»',
      },
      {
        id: 'b',
        label: '«سِنسِی»',
      },
      {
        id: 'c',
        label: '«زِنسِی»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '「い» آخر جا افتاده.',
      c: '「せ» بی‌علامت است — «س»، نه «ز».',
    },
    feedback: {
      f1Fa: '「せ+い» آخر = «سِی» — کاملش کن.',
      f2HintFa: 'کانا به کانا بخوان: «س»…',
      f3ExplainFa: '«せんせい» = «سِنسِی» (معلم / استاد).',
    },
    assessmentRole: 'mastery_M3',
  },
  {
    id: 'ex-kana-gate-m3-2',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hira-to',
    assessesConcepts: ['hira-to', 'hira-ka', 'hira-a', 'hira-sa', 'hira-n'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان',
    promptJa: 'おかあさん',
    promptJaReading: 'اوکاسان',
    options: [
      {
        id: 'a',
        label: '«اوکاسان»',
      },
      {
        id: 'b',
        label: '«اوکان»',
      },
      {
        id: 'c',
        label: '«اوگاسان»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'مورای «سا» افتاده — ん هم یک مورا است؛ همهٔ پنج مورا را بخوان.',
      c: '「か」 بی‌علامت است — «ک»، نه «گ».',
    },
    feedback: {
      f1Fa: 'موراها را بشمار: اُ — کا — آ — سا — ن؛ پنج مورا.',
      f2HintFa: 'کانا به کانا بخوان: «اُ»…',
      f3ExplainFa: '「おかあさん」 = «اوکاسان» (مادر).',
    },
    assessmentRole: 'mastery_M3',
  },
  {
    id: 'ex-kana-gate-m3-3',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hira-ra',
    assessesConcepts: ['hira-ra', 'hira-me', 'hira-n'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: رامن (نودل)',
    promptJa: 'らーめん',
    promptJaReading: 'راامِن',
    options: [
      {
        id: 'a',
        label: '«راامِه»',
      },
      {
        id: 'b',
        label: '«رامِآ»',
      },
      {
        id: 'c',
        label: '«راامِن»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '「ん» پایانی را جا انداخته‌ای — «راامِن» با «ن» بینی تمام می‌شود.',
      b: '「ん» = «ن» بینی — «آ» نیست.',
    },
    feedback: {
      f1Fa: '「ー» = «آ»ی کشیده و 「ん» = «ن» بینی.',
      f2HintFa: 'کانا به کانا بخوان: «ر»…',
      f3ExplainFa: '«らーめん» = «راامن» (رامن (نودل)).',
    },
    assessmentRole: 'mastery_M3',
  },
  {
    id: 'ex-kana-gate-m3-4',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hira-ne',
    assessesConcepts: ['hira-ne', 'hira-ko'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: گربه',
    promptJa: 'ねこ',
    promptJaReading: 'نِکو',
    options: [
      {
        id: 'a',
        label: '«نِکو»',
      },
      {
        id: 'b',
        label: '«کُنِ»',
      },
      {
        id: 'c',
        label: '«مِکو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ترتیب برعکس است — 「ね」 اول می‌آید، 「こ» دوم.',
      c: '「ね» «نِ» است، نه «مِ» — به پیچِ آن دقت کن.',
    },
    feedback: {
      f1Fa: '「ね» = «نِ» و 「こ» = «کُ» — به ترتیب بخوان.',
      f2HintFa: 'کانا به کانا بخوان: «ن»…',
      f3ExplainFa: '「ねこ» = «نِکو» (گربه).',
    },
    assessmentRole: 'mastery_M3',
  },
  {
    id: 'ex-kana-gate-m3-5',
    type: 'kana-decode',
    targetSkill: 'vocab',
    targetConcept: 'hira-ka',
    assessesConcepts: ['hira-ka', 'hira-sa'],
    difficulty: 2,
    promptFa: 'این واژه را بخوان — راهنمایی: چتر',
    promptJa: 'かさ',
    promptJaReading: 'کاسا',
    options: [
      {
        id: 'a',
        label: '«کاسا»',
      },
      {
        id: 'b',
        label: '«ساکا»',
      },
      {
        id: 'c',
        label: '«کاشا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: 'ترتیب برعکس است — «か» اول می‌آید، «さ» دوم.',
      c: '「さ» = «سا» است — «شا» نیست.',
    },
    feedback: {
      f1Fa: '「か» = «کا» و 「さ» = «سا» — به ترتیب بخوان.',
      f2HintFa: 'کانا به کانا بخوان: «ک»…',
      f3ExplainFa: '«かさ» = «کاسا» (چتر).',
    },
    assessmentRole: 'mastery_M3',
  },
  {
    id: 'ex-kana-gate-m4-1',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-shi',
    assessesConcepts: ['hira-shi'],
    difficulty: 3,
    promptFa: 'این کانا چه صدایی دارد؟',
    promptJa: 'し',
    options: [
      {
        id: 'a',
        label: '«شی»',
      },
      {
        id: 'b',
        label: '«تسو»',
      },
      {
        id: 'c',
        label: '«سا»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«تسو» صدای کانای دیگری است.',
      c: '«سا» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «し» است — قلابِ ماهیگیری به یک سمت؛ عضو ردیف سا. قاطی‌پذیرِ رایجش «つ» است — بعداً در مسیر می‌بینی‌اش.',
      f2HintFa:
        'نشانهٔ نوشتاری: دو ضربه: اول خطِ عمودیِ صاف (از بالا به پایین)، بعد ضربهٔ خمیده. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa: 'کانای し در هیراگانا/کاتاکانا با خوانش «شی» خوانده می‌شود.',
    },
    assessmentRole: 'mastery_M4',
  },
  {
    id: 'ex-kana-gate-m4-2',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kana-two-script-use',
    assessesConcepts: ['kata-so'],
    difficulty: 3,
    promptFa: 'این کانای کاتاکانا چه صدایی دارد؟ با جفت قرینه‌اش در هیراگانا اشتباه نشود.',
    promptJa: 'ソ',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«ن»',
      },
      {
        id: 'c',
        label: '«سُ»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: 'شکلِ «سا» است — به یادسپار و جفت اشتباه‌پذیر دقت کن.',
      b: '«ن» صدای کانای دیگری است.',
    },
    feedback: {
      f1Fa: 'این «ソ» است — سُمحِ ساده (ソ)؛ عضو ردیف سا. قاطی‌پذیرِ رایجش «ン» است — بعداً در مسیر می‌بینی‌اش.',
      f2HintFa:
        'نشانهٔ نوشتاری: دو ضربه: اول موج، بعد نقطه — موج از بالا-راست به پایین-چپ. همین فرق را میان گزینه‌ها پیدا می‌کند.',
      f3ExplainFa:
        'ソ (کاتاکانا) با خوانش «سُ» خوانده می‌شود؛ جفت اشتباه‌پذیرش ン (n) است و قرینهٔ هیراگانایی‌اش そ — جهت ضربه را ببین.',
    },
    assessmentRole: 'mastery_M4',
  },
  {
    id: 'ex-kana-gate-m4-3',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-tsu',
    assessesConcepts: ['hira-tsu'],
    difficulty: 3,
    promptFa: 'این کانا چه صدایی دارد؟ با جفت‌های شبیه‌اش اشتباه نشود.',
    promptJa: 'つ',
    options: [
      {
        id: 'a',
        label: '«سا»',
      },
      {
        id: 'b',
        label: '«شی»',
      },
      {
        id: 'c',
        label: '«تسو»',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«سا» صدای کانای さ است — つ سه ضربهٔ افقی ندارد.',
      b: '«شی» صدای کانای し است — قوس つ برعکس جهت し است.',
    },
    feedback: {
      f1Fa: 'یک بار دیگر به شکل つ نگاه کن — قوسش به سمت چپ باز می‌شود.',
      f2HintFa:
        'شکل را دقیق‌تر ببین: یک موجِ تنها رو به بالا — فقط یک ضربه؛ さ سه ضربهٔ جدا دارد و し دو ضربه با قلاب.',
      f3ExplainFa: 'کانای つ با خوانش «تسو» خوانده می‌شود؛ جفت‌های شبیه さ و し اند — جهت قوس را ببین.',
    },
    assessmentRole: 'mastery_M4',
  },
  {
    id: 'ex-kana-gate-m4-4',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'kata-nu',
    assessesConcepts: ['kata-nu'],
    difficulty: 3,
    promptFa: 'این کانای کاتاکانا چه صدایی دارد؟ با جفت قرینه‌اش در هیراگانا اشتباه نشود.',
    promptJa: 'ヌ',
    options: [
      {
        id: 'a',
        label: '«نو»',
      },
      {
        id: 'b',
        label: '«مه»',
      },
      {
        id: 'c',
        label: '«مو»',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«مه» صدای کانای メ است — ヌ دُم‌کوتاهش رو به بالا است.',
      c: '«مُ» صدای کانای モ است — モ دو خط موازی افقی دارد، ヌ ندارد.',
    },
    feedback: {
      f1Fa: 'یک بار دیگر به شکل ヌ نگاه کن — ردیف «ن» کاتاکانا.',
      f2HintFa:
        'شکل را دقیق‌تر ببین: مثل ス با یک خطِ اضافه — دو سیخِ نودل؛ メ ضربدرِ کشیده است و モ دو خطِ عرضی دارد.',
      f3ExplainFa: 'کانای ヌ (کاتاکانا) با خوانش «نو» خوانده می‌شود؛ جفت اشتباه‌پذیرش メ (مه) است.',
    },
    assessmentRole: 'mastery_M4',
  },
  {
    id: 'ex-kana-gate-m4-5',
    type: 'kana-recognition',
    targetSkill: 'vocab',
    targetConcept: 'hira-ne',
    assessesConcepts: ['hira-ne'],
    difficulty: 3,
    promptFa: 'این کانا چه صدایی دارد؟ با جفت‌های شبیه‌اش اشتباه نشود.',
    promptJa: 'ね',
    options: [
      {
        id: 'a',
        label: '«ره»',
      },
      {
        id: 'b',
        label: '«نه»',
      },
      {
        id: 'c',
        label: '«وا»',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ره» صدای کانای れ است — حلقهٔ ね کوچک‌تر و بسته‌تر است.',
      c: '«وا» صدای کانای わ است — ね دُم پیچ‌دار دارد.',
    },
    feedback: {
      f1Fa: 'یک بار دیگر به شکل ね نگاه کن — حلقهٔ کوچک با دُم پیچ‌دار.',
      f2HintFa:
        'شکل را دقیق‌تر ببین: خطِ عمودی با دُمِ حلقه‌زده — یادسپارِ گربه؛ れ دُمش می‌لنگد و わ سرِ جدا و حلقهٔ بسته دارد.',
      f3ExplainFa: 'کانای ね با خوانش «نه» خوانده می‌شود؛ جفت‌های شبیه れ و わ اند.',
    },
    assessmentRole: 'mastery_M4',
  },
  {
    id: 'ex-kana-gate-m2-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-e',
    assessesConcepts: ['hira-e'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'き',
      },
      {
        id: 'b',
        label: 'せ',
      },
      {
        id: 'c',
        label: 'え',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«き» صدای «کی» است — شنیده‌شده «اِ» بود.',
      b: '«せ» صدای «سه» است — شنیده‌شده «اِ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اِ» بود — دوباره پخش کن.',
      f2HintFa: 'به واکه دقت کن: «اِ» است یا «ای» یا «آ»؟',
      f3ExplainFa: '«え» با خوانش «اِ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'mastery_M2',
  },
  {
    id: 'ex-kana-gate-m2-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-he',
    assessesConcepts: ['hira-he'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'ほ',
      },
      {
        id: 'b',
        label: 'ぬ',
      },
      {
        id: 'c',
        label: 'へ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ほ» صدای «هُ» است — شنیده‌شده «هه» بود.',
      b: '«ぬ» صدای «نو» است — شنیده‌شده «هه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'به واکه دقت کن: «هه» است یا «ها» یا «کو»؟',
      f3ExplainFa: '«へ» با خوانش «هه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'mastery_M2',
  },
  {
    id: 'ex-kana-gate-m2-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-me',
    assessesConcepts: ['kata-me'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانای کاتاکانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'マ',
      },
      {
        id: 'b',
        label: 'ヌ',
      },
      {
        id: 'c',
        label: 'メ',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«マ» صدای «ما» است — شنیده‌شده «مه» بود.',
      b: '«ヌ» صدای «نو» است — شنیده‌شده «مه» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «مه» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'به واکه دقت کن: «مِ» است یا «ما» یا «نو»؟',
      f3ExplainFa: '«メ» (کاتاکانا) با خوانش «مه» خوانده می‌شود — پخشش کن.',
    },
    assessmentRole: 'mastery_M2',
  },
  {
    id: 'ex-kana-gate-m2-4',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-su',
    assessesConcepts: ['hira-su'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'せ',
      },
      {
        id: 'b',
        label: 'す',
      },
      {
        id: 'c',
        label: 'そ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«せ» صدای «سه» است — شنیده‌شده «سو» بود.',
      c: '«そ» صدای «سُ» است — شنیده‌شده «سو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'صدا را دوباره پخش کن: «سو» — بین す و そ دقت کن.',
      f3ExplainFa: '«す» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'mastery_M2',
  },
  {
    id: 'ex-kana-gate-m2-5',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-ho',
    assessesConcepts: ['hira-ho'],
    difficulty: 2,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'へ',
      },
      {
        id: 'b',
        label: 'ほ',
      },
      {
        id: 'c',
        label: 'は',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«へ» صدای «هه» است — شنیده‌شده «هُ» بود.',
      c: '«は» صدای «ها» است — شنیده‌شده «هُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «هُ» بود — دوباره پخش کن.',
      f2HintFa: 'به واکه دقت کن: «هُ» است یا «هِ» یا «ها»؟',
      f3ExplainFa: '«ほ» با خوانش «هُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.',
    },
    assessmentRole: 'mastery_M2',
  },
  {
    id: 'ex-kana-gate-m5-1',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-n',
    assessesConcepts: ['hira-n'],
    difficulty: 3,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'ぬ',
      },
      {
        id: 'b',
        label: 'ん',
      },
      {
        id: 'c',
        label: 'あ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ぬ» صدای «نو» است — شنیده‌شده «ن» بود.',
      c: '«あ» صدای «آ» است — شنیده‌شده «ن» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده فقط «ن» بینیِ بدون واکه بود — دوباره پخش کن.',
      f2HintFa: 'آیا بعد از «ن» واکه‌ای می‌شنوی؟ اگر نه، کانای «ن» تنها است.',
      f3ExplainFa: '「ん» = «ن» بینیِ بدون واکه — تنها کانایی است که هجا کامل نیست.',
    },
    assessmentRole: 'mastery_M5',
  },
  {
    id: 'ex-kana-gate-m5-2',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'hira-wo',
    assessesConcepts: ['hira-wo'],
    difficulty: 3,
    promptFa: 'به صدا گوش بده و نشانهٔ درست را در خط هیراگانا انتخاب کن.',
    options: [
      {
        id: 'a',
        label: 'ワ',
      },
      {
        id: 'b',
        label: 'わ',
      },
      {
        id: 'c',
        label: 'を',
      },
    ],
    correctOptionId: 'c',
    distractorRationaleFa: {
      a: '«ワ» صدای «وا» است — شنیده‌شده «اُ» بود.',
      b: '«わ» صدای «وا» است — شنیده‌شده «اُ» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «اُ» بود، نه «وا» — دوباره پخش کن.',
      f2HintFa: 'به بخش دوم صدا دقت کن: «اُ» است یا «اَ»؟',
      f3ExplainFa: '«を» با خوانش «اُ» خوانده می‌شود (رومی‌جی: wo) — ذره‌ای متفاوت از «وا».',
    },
    assessmentRole: 'mastery_M5',
  },
  {
    id: 'ex-kana-gate-m5-3',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-i',
    assessesConcepts: ['kata-i'],
    difficulty: 3,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانای کاتاکانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'イ',
      },
      {
        id: 'b',
        label: 'ウ',
      },
      {
        id: 'c',
        label: 'エ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ウ» صدای «او» است — شنیده‌شده «ای» بود.',
      c: '«エ» صدای «اِ» است — شنیده‌شده «ای» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ای» بود — دوباره پخش کن.',
      f2HintFa: 'به واکه دقت کن: «ای» است یا «اُ» یا «اِ»؟',
      f3ExplainFa: '«イ» (کاتاکانا) با خوانش «ای» خوانده می‌شود — پخشش کن.',
    },
    assessmentRole: 'mastery_M5',
  },
  {
    id: 'ex-kana-gate-m5-4',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ku',
    assessesConcepts: ['kata-ku'],
    difficulty: 3,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانای کاتاکانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'ケ',
      },
      {
        id: 'b',
        label: 'ク',
      },
      {
        id: 'c',
        label: 'コ',
      },
    ],
    correctOptionId: 'b',
    distractorRationaleFa: {
      a: '«ケ» صدای «که» است — شنیده‌شده «کو» بود.',
      c: '«コ» صدای «کُ» است — شنیده‌شده «کو» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «کو» بود — دوباره پخش کن و به آوا دقت کن.',
      f2HintFa: 'به واکه دقت کن: «کُ»، «کِ» یا «کو»؟',
      f3ExplainFa: '«ク» (کاتاکانا) با خوانش «کو» خوانده می‌شود — پخشش کن.',
    },
    assessmentRole: 'mastery_M5',
  },
  {
    id: 'ex-kana-gate-m5-5',
    type: 'kana-listening',
    targetSkill: 'vocab',
    targetConcept: 'kata-ri',
    assessesConcepts: ['kata-ri'],
    difficulty: 3,
    promptFa: 'به صدای پخش‌شده گوش کن — کدام کانای کاتاکانا این صدا را دارد؟',
    options: [
      {
        id: 'a',
        label: 'リ',
      },
      {
        id: 'b',
        label: 'ル',
      },
      {
        id: 'c',
        label: 'レ',
      },
    ],
    correctOptionId: 'a',
    distractorRationaleFa: {
      b: '«ル» صدای «رو» است — شنیده‌شده «ری» بود.',
      c: '«レ» صدای «ره» است — شنیده‌شده «ری» بود.',
    },
    feedback: {
      f1Fa: 'صدای شنیده‌شده «ری» بود — دوباره پخش کن.',
      f2HintFa: 'به واکه دقت کن: «ری»، «رُ» یا «رِ»؟',
      f3ExplainFa: '«リ» (کاتاکانا) با خوانش «ری» خوانده می‌شود — پخشش کن.',
    },
    assessmentRole: 'mastery_M5',
  },
];
