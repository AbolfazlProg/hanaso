/**
 * HANASO — the phase-2 specimen: ONE fully authored kanji station
 * (KANJI-TWO-PHASE §۴/§۸ — 2026-11-22).
 *
 * This is the «ایستگاه طراحی‌شده» the mission asked to pass BOTH gates: the
 * dedicated kanji station the kanji-pilot plan (plans/first-meeting-01-kanji-pilot.plan.yaml)
 * places for 人 + 国, AUTHORED as a real lesson deck — teaching cards, immediate
 * retrieval after the packet (the 2–3 card packet rule), the self-contained
 * hint ladder (W-E contract: inline feedback, every distractor reasoned),
 * and honest Persian copy.
 *
 * It is a SPECIMEN, not shipped chapter content: it joins no chapter list,
 * enrolls nothing, and publishes nothing by itself — the regression suite
 * (tests/unit/two-phase-gates.test.ts) wraps it with the real first-meeting-01
 * chapter data and proves it passes Gate P2 (and that tampered variants fail).
 *
 * Data sources (anti-invention):
 *  - kanji facts: the N5 reference (kj-4eba 人، kj-56fd 国) — KANJIDIC2/KanjiVG;
 *  - anchor words: the shipped chapter's own vocabulary (日本人・中国人・イラン人・韓国人);
 *  - exercise copy: authored per the W-E self-contained contract (distractor
 *    reasons for EVERY wrong option; hints carry content, never «think again»).
 */
import type { Exercise, KanjiItem, Station, TeachingBlock } from '@/modules/curriculum/types';

/** The chapter-level kanji declarations this station teaches (runtime KanjiItem). */
export const KANJI_PILOT_KANJI_ITEMS: KanjiItem[] = [
  {
    kanjiId: 'kj-4eba',
    fsrs: { rec: 'kj-rec-kj-4eba', wri: 'kj-wri-kj-4eba' },
    anchorWordIds: ['voc-nihonjin', 'voc-chuugokujin', 'voc-iranjin', 'voc-kankokujin'],
    conceptFa:
      'مفهوم 人 «انسان / شخص» است — تصویر ساده‌شدهٔ انسانی که ایستاده و راه می‌رود. در واژه‌های ملیت این فصل همیشه به‌صورت じん می‌آید و یعنی «اهلِ …».',
    components: [{ part: '人', roleFa: 'تصویر یک انسانِ ایستاده — دو پا؛ خودِ کانجی، رادیکال «انسان» است.' }],
    mnemonicFa: 'دو پای یک آدم را ببین که در حال قدم زدن است.',
    readingWordIds: ['voc-nihonjin', 'voc-iranjin', 'voc-chuugokujin', 'voc-kankokujin'],
    writingWordIds: ['voc-nihonjin', 'voc-iranjin', 'voc-chuugokujin', 'voc-kankokujin'],
    writingHintFa: 'کانجی مشترک واژه‌ها به معنی «انسان / شخص» است — همان کانجی مشترک را بنویس.',
  },
  {
    kanjiId: 'kj-56fd',
    fsrs: { rec: 'kj-rec-kj-56fd', wri: 'kj-wri-kj-56fd' },
    anchorWordIds: ['voc-chuugokujin', 'voc-kankokujin'],
    conceptFa:
      'مفهوم 国 «کشور / مملکت» است — قلمروی بسته با گوهر درون: در かんこく «こく» و در ちゅうごく «ごく» شنیده می‌شود.',
    components: [
      { part: '囗', roleFa: 'کادر دور تا دور = مرز و قلمرو.' },
      { part: '玉', roleFa: 'گوهر درون مرز = گنج کشور.' },
    ],
    mnemonicFa: 'خانه‌ای با حصار دورش که گوهری داخلش است.',
    readingWordIds: ['voc-chuugokujin', 'voc-kankokujin'],
    writingWordIds: ['voc-chuugokujin', 'voc-kankokujin'],
    writingHintFa: 'کانجی مشترک هر دو واژه به معنی «کشور / مملکت» است — کانجیِ مرز و گوهر درون آن را بنویس.',
  },
];

/**
 * KANJI-REVIEW 2026-12-18 §۱ (K12 — one kanji per station objective): the
 * packet is split into TWO dedicated stations — 人 first, 国 after it. Each
 * kanji carries its OWN teaching objective (objectiveCode = the kanji id);
 * merging independent kanji into one objective is the exact violation the
 * new law retires.
 */
export const KANJI_PILOT_BLOCKS_HITO: TeachingBlock[] = [
  {
    kind: 'scene',
    id: 'sc-kanji-intro',
    titleFa: 'کانجی‌ای که در واژه‌های ملیت پنهان بود',
    bodyFa:
      'در واژه‌های ژاپنی، چینی، ایرانی و کره‌ای که یاد گرفتی، یک کانجی همیشه آخرِ واژه نشسته: 人 (انسان). حالا وقت جدا کردنش است.',
  },
  {
    kind: 'kanji-card',
    id: 'kcard-jin',
    kanjiId: 'kj-4eba',
    anchorWordIds: ['voc-nihonjin', 'voc-chuugokujin', 'voc-iranjin', 'voc-kankokujin'],
    noteFa:
      'کانجی 人 یعنی «انسان/شخص». دو ضربه دارد: یک خط مورب که به پایین می‌رود و دومی که از آن جدا باز می‌شود — مثل دو پای آدمی که راه می‌رود. این کانجی آخر هر ملیت نشسته: 日本人 (nihonjin)、中国人 (chuugokujin)、イラン人 (iranjin)、韓国人 (kankokujin) — همه «انسانِ آن کشور».',
  },
  {
    kind: 'exercise',
    id: 'blk-ex-kanji-jin-recall',
    exerciseIds: ['ex-kanji-jin-recall'],
  },
  {
    kind: 'wrap-up',
    id: 'wrapup-kanji-hito',
    titleFa: 'جمع‌بندی کانجی 人',
    itemsFa: [
      '人 = انسان/شخص — آخر همهٔ ملیت‌ها (日本人、中国人、イラン人、韓国人)',
      'این کانجی حالا وارد مرور روزانهٔ حافظه‌ات می‌شود — هم به شکل تشخیص، هم خواندن در واژه‌ها، هم نوشتن از حافظه.',
    ],
  },
];

export const KANJI_PILOT_BLOCKS_KUNI: TeachingBlock[] = [
  {
    kind: 'scene',
    id: 'sc-kanji-kuni-intro',
    titleFa: 'کانجی دوم: کشور',
    bodyFa:
      'دو واژهٔ ちゅうごく (چین) و かんこく (کره) را که یاد گرفتی دوباره ببین — هر دو یک کانجی مشترک دارند: 国 (کشور).',
  },
  {
    kind: 'kanji-card',
    id: 'kcard-kuni',
    kanjiId: 'kj-56fd',
    anchorWordIds: ['voc-chuugokujin', 'voc-kankokujin'],
    noteFa:
      'کانجی 国 یعنی «کشور». دور آن یک قاب چهارگوش کشیده شده (مثل مرز یک سرزمین) و 玉 (گنج/گوهر) داخلش نشسته — «سرزمینی که چیزهای گران‌بها دارد». 中国 (chuugoku) یعنی چین و 韓国 (kankoku) یعنی کره — کشورِ هر کدام.',
  },
  {
    kind: 'exercise',
    id: 'blk-ex-kanji-kuni-recall',
    exerciseIds: ['ex-kanji-kuni-recall'],
  },
  {
    kind: 'wrap-up',
    id: 'wrapup-kanji-kuni',
    titleFa: 'جمع‌بندی کانجی 国',
    itemsFa: [
      '国 = کشور — 中国 چین، 韓国 کره',
      'خوانش آن در ترکیب‌ها یکی نیست: ちゅうごく → ごく، かんこく → こく — به همهٔ ترکیب‌ها تعمیمش نده.',
    ],
  },
];

/** The retrieval exercises — the W-E self-contained contract. */
export const KANJI_PILOT_EXERCISES: Exercise[] = [
  {
    id: 'ex-kanji-jin-recall',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kj-4eba',
    assessesConcepts: ['kj-4eba'],
    lineRef: 's-first-meeting-01-l3',
    difficulty: 1,
    promptFa: 'کانجی 人 چه چیزی را نشان می‌دهد؟',
    promptJa: '人',
    audioLineRef: 's-first-meeting-01-l3',
    options: [
      { id: 'o1', label: 'انسان / شخص' },
      { id: 'o2', label: 'کشور' },
      { id: 'o3', label: 'دانشگاه' },
    ],
    correctOptionId: 'o1',
    distractorRationaleFa: {
      o2: '«کشور» مفهوم کانجی دیگری است که بعداً در ایستگاه خودش می‌آموزی؛ 人 نشانهٔ «انسانِ» یک سرزمین است.',
      o3: '«دانشگاه» معنی واژهٔ だいがく است — کانجی دیگری سرش می‌زند، نه 人.',
    },
    feedback: {
      f1Fa: 'به واژه‌های ملیتی که این کانجی درشان بود نگاه کن — در همهٔ آن‌ها آخرِ واژه است و «بودنِ آدمِ یک سرزمین» را می‌سازد.',
      f2HintFa: 'کانجی 人 دو ضربه دارد و شبیه آدمی است که راه می‌رود — «انسان».',
      f3ExplainFa:
        '人 یعنی انسان/شخص و «じん (jin)» خوانده می‌شود؛ آخرِ هر واژهٔ ملیت می‌نشیند: にほんじん = ژاپنی، ちゅうごくじん = چینی، かんこくじん = کره‌ای.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'kcard-jin',
  },
  {
    id: 'ex-kanji-kuni-recall',
    type: 'meaning-select',
    targetSkill: 'vocab',
    targetConcept: 'kj-56fd',
    assessesConcepts: ['kj-56fd'],
    lineRef: 's-first-meeting-01-l5',
    difficulty: 1,
    promptFa: 'کانجی 国 چه چیزی را نشان می‌دهد؟',
    promptJa: '国',
    audioLineRef: 's-first-meeting-01-l5',
    options: [
      { id: 'o1', label: 'کشور' },
      { id: 'o2', label: 'انسان / شخص' },
      { id: 'o3', label: 'استاد / معلم' },
    ],
    correctOptionId: 'o1',
    distractorRationaleFa: {
      o2: '«انسان» مفهوم کانجی دیگری است که در ایستگاه قبل یاد گرفتی؛ 国 «کشور» را می‌سازد، نه «انسان» را.',
      o3: '«استاد» معنی واژهٔ せんせい است — هیچ ربطی به 国 ندارد.',
    },
    feedback: {
      f1Fa: 'به دو واژه‌ای که این کانجی درشان بود برگرد: ちゅうごく (چین) و かんこく (کره) — 国 در هر دو «کشور» را می‌سازد.',
      f2HintFa: 'کانجی 国 یک قاب دارد مثل مرزِ یک سرزمین — «کشور».',
      f3ExplainFa: '国 یعنی کشور و «こく (koku)» خوانده می‌شود؛ ちゅうごく = چین (سرزمین میانه)، かんこく = کره.',
    },
    assessmentRole: 'practice',
    referenceBlockId: 'kcard-kuni',
  },
];

/** The two assembled DEDICATED stations (K12: one kanji — one objective). */
export const KANJI_PILOT_STATION: Station = {
  slug: 'stn-fm01-23-kanji',
  type: 'kanji',
  titleFa: 'کانجی 人 — انسان / شخص',
  objectiveFa: 'کانجی 人 را در واژه‌های ملیت که آموخته‌ای بشناسد و معنی و کاربردش را جدا کند',
  core: true,
  order: 23,
  prerequisites: ['stn-fm01-02-vocab', 'stn-fm01-11-vocab2'],
  lineRefs: ['s-first-meeting-01-l3', 's-first-meeting-01-l5', 's-first-meeting-01-l9'],
  objectiveCode: 'kj-4eba',
  teachesConcepts: ['kanji-jin-in-nationalities'],
  estMinutes: 3,
  estLoad: 'light',
  completion: { kind: 'exercise_threshold', threshold: 0.7 },
  mastery: { threshold: 0.7 },
  blocks: KANJI_PILOT_BLOCKS_HITO,
  fsrsItems: ['kj-rec-kj-4eba', 'kj-wri-kj-4eba'],
};

export const KANJI_PILOT_STATION_KUNI: Station = {
  slug: 'stn-fm01-kanji-kuni',
  type: 'kanji',
  titleFa: 'کانجی 国 — کشور',
  objectiveFa: 'کانجی 国 را در واژه‌های همین فصل بشناسد و خوانش‌های متفاوتش را در ترکیب‌ها تشخیص دهد',
  core: true,
  order: 26,
  prerequisites: ['stn-fm01-23-kanji'],
  lineRefs: ['s-first-meeting-01-l5', 's-first-meeting-01-l10'],
  objectiveCode: 'kj-56fd',
  teachesConcepts: ['kanji-kuni-in-countries'],
  estMinutes: 3,
  estLoad: 'light',
  completion: { kind: 'exercise_threshold', threshold: 0.7 },
  mastery: { threshold: 0.7 },
  blocks: KANJI_PILOT_BLOCKS_KUNI,
  fsrsItems: ['kj-rec-kj-56fd', 'kj-wri-kj-56fd'],
};
