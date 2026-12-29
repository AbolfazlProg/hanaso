/**
 * HANASO — Chapter registry & assembly (TASK-LEARNING-01).
 *
 * Pure module: bundled chapters are the content source of truth (ADR-008
 * content-as-code pattern — same as the dialogue YAML). The DB stores the
 * FK-critical rows (units/stations) via the seed; the runtime reads content here.
 */
import type { Chapter } from '../types';
import { FM01_EXPRESSIONS, FM01_GRAMMAR, FM01_IDIOMS, FM01_WORDS } from './chapter-fm01.items';
import { FM01_V3_EXERCISES as FM01_EXERCISES } from './chapter-fm01.v3.exercises';
import { FM01_V3_STATIONS as FM01_STATIONS } from './chapter-fm01.v3.stations';
import { CHAPTER_KANA_FOUNDATION } from './chapter-kana01';
import { CHAPTER_KANA_EXPANSION } from './chapter-kana-expansion';
/* N5-LESSON-02-INTEGRATION 2026-12 — the lesson-2 chapter: a GENERATED module
 * (chapter-l02.ts, from the validated engine draft via publish-n5l02.ts).
 * Registered LAST — course order: kana foundation → kana expansion → first-meeting-01
 * → n5-lesson-02 (prerequisite chain: first-meeting-01). */
import { CHAPTER_N5_LESSON_02 } from './chapter-l02';
import type { KanjiItem } from '../types';

/*
 * AUDIO-UNIT/KANJI 2026-11-23 §۲ — the chapter's DEDICATED kanji teaching
 * targets (the kanji-pilot plan's declarations, now in the REAL chapter):
 * 人 (kj-4eba) rides inside four already-taught nationality words; 国
 * (kj-56fd) inside two of them. Facts live in the N5 reference; the
 * declaration is what makes the kanji «taught» in the course (the registry
 * reads the kanji-card of stn-fm01-23-kanji — EQA-12 K2 both directions).
 *
 * KANJI-REVIEW 2026-12-18 (§۱/§۲/§۷): each target now carries its
 * THREE-FACET DOSSIER — the concept the station really TEACHES (K8), the
 * visual components/mnemonic, and the word pools the reading/writing facets
 * serve from (K9/K10: every one a registered TAUGHT-BEFORE vessel word).
 * Readings ride inside words only (D-0006) — the concept, never the bare
 * on/kun lists, is the teaching payload.
 */
const FM01_KANJI: KanjiItem[] = [
  {
    kanjiId: 'kj-4eba',
    fsrs: { rec: 'kj-rec-kj-4eba', wri: 'kj-wri-kj-4eba' },
    anchorWordIds: ['voc-nihonjin', 'voc-chuugokujin', 'voc-iranjin', 'voc-kankokujin'],
    conceptFa:
      'مفهوم 人 «انسان / شخص» است — تصویر ساده‌شدهٔ انسانی که ایستاده و راه می‌رود. این کانجی به‌تنهایی «هی토» (ひと) خوانده می‌شود، اما در واژه‌های ملیت این فصل همیشه به‌صورت «جین» (じん) می‌آید و یعنی «اهلِ …»: 日本人 = اهل ژاپن، イラン人 = اهل ایران.',
    components: [
      {
        part: '人',
        roleFa: 'تصویر یک انسانِ ایستاده — خط چپ پای اول و خط راست پای دوم؛ خودِ کانجی، رادیکال «انسان» است.',
      },
    ],
    mnemonicFa: 'دو پای یک آدم را ببین که در حال قدم زدن است — هر جا پای آدم کنار هم رفت، آنجا «انسان» است.',
    readingWordIds: ['voc-nihonjin', 'voc-iranjin', 'voc-chuugokujin', 'voc-kankokujin'],
    writingWordIds: ['voc-nihonjin', 'voc-iranjin', 'voc-chuugokujin', 'voc-kankokujin'],
    writingHintFa: 'کانجی مشترک هر چهار واژه به معنی «انسان / شخص» است — همان کانجی مشترک را بنویس.',
  },
  {
    kanjiId: 'kj-56fd',
    fsrs: { rec: 'kj-rec-kj-56fd', wri: 'kj-wri-kj-56fd' },
    anchorWordIds: ['voc-chuugokujin', 'voc-kankokujin'],
    conceptFa:
      'مفهوم 国 «کشور / مملکت» است — یک قلمرو بسته که مرزش با خط دورش کشیده شده و گنج (玉) درون آن است. در واژه‌های این فصل خوانش آن تغییر می‌کند: در かんこく «کوکُ» (こく) و در ちゅうごく «گوکُ» (ごく) شنیده می‌شود.',
    components: [
      { part: '囗', roleFa: 'کادر دور تا دور = مرز و قلمروی کشور.' },
      { part: '玉', roleFa: 'گوهری که درون مرز نشسته = پادشاه با گنج‌اش؛ کشور یعنی همین قلمروی گنج‌دار.' },
    ],
    mnemonicFa: 'خانه‌ای با حصار دورش که گوهری داخلش است — «سرزمینِ گنج‌دار» یعنی کشور.',
    readingWordIds: ['voc-chuugokujin', 'voc-kankokujin'],
    writingWordIds: ['voc-chuugokujin', 'voc-kankokujin'],
    writingHintFa: 'کانجی مشترک هر دو واژه به معنی «کشور / مملکت» است — کانجیِ مرز و گوهر درون آن را بنویس.',
  },
];

/** Chapter 2 — «اولین مکالمه» (unit-first-meeting-01) — the 05B two-unit rebuild (TASK-LEARNING-06). */
export const CHAPTER_FIRST_MEETING: Chapter = {
  slug: 'first-meeting-01',
  levelCode: 'L2',
  titleFa: 'فصل ۰۲ — اولین آشنایی و معرفی خود',
  canDoFa:
    'در پایان این فصل می‌توانی خودت را معرفی کنی، دربارهٔ ملیت بپرسی، یک حدس اشتباه را مؤدبانه رد کنی، از خاستگاهت بگویی و به اطلاعات تازه واکنش طبیعی نشان دهی — بدون اینکه لازم باشد مکالمهٔ اصلی را از حفظ بخوانی.',
  summaryFa:
    'میکی دوستش سورا را به کافهٔ یامادا می‌آورد؛ کنار پنجره علی کتاب می‌خواند و کمی بعد کیم — همکلاسی کره‌ای سورا — وارد می‌شود. یک مکالمه، دو بخش داستانی، و در پایان مأموریت گفت‌وگوی تازه.',
  dialogueSlug: 'first-meeting-01',
  orderInLevel: 1,
  /* JOURNEY-FIX 2026-11-23 §۵ (honest station timing): the per-station
   * estMinutes were recalibrated to the per-block model (card ≈45″, exercise ≈
   * 30″, full listen = 13 lines × 8″ + gist checks, rule/DIA block ≈1.5′) — the
   * old flat «4′ for everything» lied about the real beginner pace. The sum
   * 91′ (= 80′ core + 11′ optional) updates chapter.estMinutes; the L2 window
   * is raised with the same honest-budget justification (TASK-HANASO-21
   * precedent: the time budget no longer lies to keep the old cap).
   *
   * AUDIO-UNIT/KANJI 2026-11-23 §۲: the dedicated kanji station (+7′ — two
   * kanji-cards with retrieval, the writing practice, the exit) makes the
   * honest sum 98′ (= 87′ core + 11′ optional); the window moves to [40,105]
   * on the same honest-budget rule. */
  estMinutes: 115,
  estLoad: 'medium',
  bandArc: 'cafe-intro',
  sceneFa:
    'کافه‌ای کوچک نزدیک دانشگاه در توکیو، بعدازظهر. میکی (مشتری ثابت) دوستش سورا (دانشجوی چینی) را برای اولین بار به کافه می‌آورد. یامادا، صاحب ژاپنی کافه، پشت پیشخوان است؛ کنار پنجره علی — استاد ایرانی — کتاب ژاپنی می‌خواند؛ و کمی بعد، کیم (دانشجوی کره‌ای و همکلاسی سورا) وارد می‌شود.',
  words: FM01_WORDS,
  grammar: FM01_GRAMMAR,
  expressions: FM01_EXPRESSIONS,
  /* IDIOM-REVIEW (2026-12-19): the chapter's three idiom targets — each one
   * review item with exactly two facets sharing ONE FSRS card. */
  idioms: FM01_IDIOMS,
  stations: FM01_STATIONS,
  kanji: FM01_KANJI,
  exercises: Object.fromEntries(FM01_EXERCISES.map((e) => [e.id, e])),
  mastery: {
    weights: { M1: 0.3, M2: 0.2, M3: 0.2, M4: 0.2, M5: 0.1 },
    weakPointMap: {
      M1: ['stn-fm01-06-expression', 'stn-fm01-reactions'],
      M2: ['stn-fm01-02-vocab', 'stn-fm01-11-vocab2'],
      M3: [
        'stn-fm01-03-grammar-desu',
        'stn-fm01-05-grammar-qa',
        'stn-fm01-13-grammar-dewa',
        'stn-fm01-16-grammar-kara',
      ],
      M4: ['stn-fm01-07-listen', 'stn-fm01-15-listen'],
      M5: ['stn-fm01-14-expression'],
    },
  },
  /* HANASO-PEDAGOGICAL-STANDARD v1.0.0 §4.3 / redesign v3 §12 — the 30-station
   * map is grouped into four learner-facing missions plus a separate optional
   * group. A learner only ever sees the current mission and the next station;
   * the 30 stations never render as 30 equal cards. */
  units: [
    {
      slug: 'mission-1-first-meeting',
      titleFa: 'مأموریت ۱ — اولین آشنایی',
      summaryFa: 'سلام، واژگان پایه، معرفی خود، جملهٔ خبری و سؤال — ایستگاه‌های ۱ تا ۱۱',
      stationSlugs: [
        'stn-fm01-01-anchor',
        'stn-fm01-02-vocab',
        'stn-fm01-nationality',
        'stn-fm01-03-grammar-desu',
        'stn-fm01-04-structure',
        'stn-fm01-06-expression',
        'stn-fm01-05-grammar-qa',
        'stn-fm01-desune',
        'stn-fm01-07-listen',
        'stn-fm01-08-practice',
        'stn-fm01-09-integrate',
      ],
    },
    {
      slug: 'mission-2-know-and-correct',
      titleFa: 'مأموریت ۲ — شناخت و اصلاح',
      summaryFa: 'فهم نیمهٔ دوم مکالمه، پرسیدن دربارهٔ افراد، «هم»، نفی و واکنش طبیعی — ایستگاه‌های ۱۲ تا ۱۸',
      stationSlugs: [
        'stn-fm01-10-reconnect',
        'stn-fm01-asking-person',
        'stn-fm01-12-grammar-mo',
        'stn-fm01-11-vocab2',
        'stn-fm01-13-grammar-dewa',
        'stn-fm01-14-expression',
        'stn-fm01-reactions',
      ],
    },
    {
      slug: 'mission-3-nationality-origin',
      titleFa: 'مأموریت ۳ — ملیت و خاستگاه',
      summaryFa: 'شنیدن ん، گفتن مبدأ، تفکیک ملیت/خاستگاه و کاربرد مستقل — ایستگاه‌های ۱۹ تا ۲۴',
      stationSlugs: [
        'stn-fm01-15-listen',
        'stn-fm01-origin-words',
        'stn-fm01-16-grammar-kara',
        'stn-fm01-nationality-vs-origin',
        'stn-fm01-17-practice',
        'stn-fm01-18-integrate',
      ],
    },
    {
      slug: 'mission-4-kanji',
      titleFa: 'مأموریت ۴ — خواندن کانجی',
      summaryFa: 'شناخت و نوشتن 人 و 国 — ایستگاه‌های ۲۵ و ۲۶',
      stationSlugs: ['stn-fm01-23-kanji', 'stn-fm01-kanji-kuni'],
    },
    {
      slug: 'optional-practice',
      titleFa: 'تمرین بیشتر (اختیاری)',
      summaryFa: 'گسترش کشور و ملیت، شغل‌ها، مرور は/です و تمرین تمایزها — ایستگاه‌های ۲۷ تا ۳۰',
      stationSlugs: [
        'stn-fm01-opt-countries',
        'stn-fm01-opt-jobs',
        'stn-fm01-opt-review-desu',
        'stn-fm01-opt-drill',
        'stn-fm01-opt-idioms',
      ],
    },
  ],
  pedagogicalStandard: { id: 'HANASO-PEDAGOGICAL-STANDARD', version: '1.0.0' },
  // DD-117/120 (OQ-053): the kana gate G1 unlocks this chapter — a first conversation
  // is undecodable without the writing foundation the kana chapter builds.
  prerequisiteChapterSlug: 'kana-foundation-01',
};

/** All bundled chapters, ordered by level/position. */
export const CHAPTERS: Chapter[] = [
  CHAPTER_KANA_FOUNDATION,
  CHAPTER_KANA_EXPANSION,
  CHAPTER_FIRST_MEETING,
  CHAPTER_N5_LESSON_02,
];

const CHAPTERS_BY_SLUG: Record<string, Chapter> = Object.fromEntries(CHAPTERS.map((c) => [c.slug, c]));

export function listChapters(): Chapter[] {
  return CHAPTERS;
}

export function getChapter(slug: string): Chapter | null {
  return CHAPTERS_BY_SLUG[slug] ?? null;
}

export function getChapterByDialogueSlug(dialogueSlug: string): Chapter | null {
  return CHAPTERS.find((c) => c.dialogueSlug === dialogueSlug) ?? null;
}

export { LEVEL_POLICIES, LEVELS_BY_CODE } from './levels';
