/**
 * HANASO — the FUTURE-CHAPTER kanji specimen (KANJI-REVIEW 2026-12-18 §۷/§۸
 * test #20): one fully authored EngineChapter kanji target that goes through
 * the REAL content engine — zod parse → compileEngineChapter → the runtime
 * Chapter → the EQA-12 gates → the three-facet content resolve — proving
 * «تولید فصل جدید نباید نیازمند اصلاح دستی کد موتور برای هر کانجی باشد»:
 * a future chapter authors the draft dossier and every facet/teaching
 * surface lights up with NO engine change.
 *
 * It is a SPECIMEN, not shipped chapter content: it joins no CHAPTERS list,
 * enrolls nothing, and publishes nothing by itself — the test battery
 * (tests/unit/kanji-review-future-chapter.test.ts) wraps it and proves the
 * gates. The target is 学 (kj-5b66 — N5 reference) riding inside two
 * draft-declared vocabulary words (学生・学校), the natural next chapter
 * after first-meeting-01.
 */
import { engineChapterSchema } from '@/modules/lesson-engine/types';

/** The future chapter's draft — schema-valid, dossier-complete. */
export const FUTURE_KANJI_DRAFT = engineChapterSchema.parse({
  engineVersion: 1,
  published: false,
  id: 'school-01',
  bookletLesson: 3,
  bookletSourceFile: 'minna-no-nihongo-1.pdf',
  titleJa: 'がっこう',
  titleFa: 'فصل نمونهٔ آینده — مدرسه',
  canDoFa: 'دربارهٔ مدرسه و دانشگاه حرف بزن',
  level: 'H1',
  archetype: 'C-Kanji',
  characters: [
    { name: 'ソラ', roleFa: 'زبان‌آموز' },
    { name: 'やまだ', roleFa: 'معلم' },
  ],
  dialogue: [
    {
      speaker: 'chr-yamada',
      textJa: 'がっこう の がくせい ですか。',
      romaji: 'gakkou no gakusei desu ka.',
      fa: 'دانش‌آموز مدرسه هستی؟',
      origin: 'prior',
      sourceRef: { artifact: 'booklet', lesson: 3, page: 30, section: 'kaiwa' },
    },
    {
      speaker: 'chr-sora',
      textJa: 'はい、だいがく の がくせい です。',
      romaji: 'hai, daigaku no gakusei desu.',
      fa: 'بله، دانشجو هستم.',
      origin: 'target',
      sourceRef: { artifact: 'booklet', lesson: 3, page: 30, section: 'kaiwa' },
    },
  ],
  vocabulary: [
    {
      id: 'voc-gakusei',
      surface: '学生',
      reading: 'がくせい',
      romaji: 'gakusei',
      meaningFa: 'دانش‌آموز / دانشجو',
      tier: 'T1',
      collocations: [],
      sourceRef: { artifact: 'booklet', lesson: 3, page: 31, section: 'goi' },
    },
    {
      id: 'voc-gakkou',
      surface: '学校',
      reading: 'がっこう',
      romaji: 'gakkou',
      meaningFa: 'مدرسه',
      tier: 'T1',
      collocations: [],
      sourceRef: { artifact: 'booklet', lesson: 3, page: 31, section: 'goi' },
    },
  ],
  grammar: [],
  /* §۷: the kanji target carries its THREE-FACET DOSSIER — the engine
   * lowers it onto the runtime KanjiItem; nothing is hand-built downstream. */
  kanji: [
    {
      id: 'k-manabu',
      character: '学',
      meaningFa: 'آموزش / مطالعه',
      anchorWords: [
        { word: '学生', reading: 'がくせい', meaningFa: 'دانش‌آموز / دانشجو' },
        { word: '学校', reading: 'がっこう', meaningFa: 'مدرسه' },
      ],
      sourceRef: { artifact: 'booklet', lesson: 3, page: 34, section: 'renshuu' },
      flags: [],
      review: {
        conceptFa:
          'مفهوم 学 «آموزش / مطالعه» است — تصویر کودکی زیر سایه‌بان در حال یادگیری. در 学生 (دانش‌آموز) و 学校 (مدرسه) دیده می‌شود و がく خوانده می‌شود.',
        components: [
          { part: '⺍', roleFa: 'تاج بالا — سه نقطهٔ کوچک مثل چراغ‌های آموختن.' },
          { part: '冖', roleFa: 'سایه‌بان روی سر.' },
          { part: '子', roleFa: 'کودک — یادگیرنده زیر سایه‌بان.' },
        ],
        mnemonicFa: 'کودکی زیر سایه‌بان نشسته و می‌آموزد.',
        writingHintFa: 'کانجی مشترک هر دو واژه به معنی «آموزش / مطالعه» است — کانجیِ کودک زیر سایه‌بان را بنویس.',
      },
    },
  ],
  lessons: [
    {
      id: 'les-school-01-1',
      microObjectiveFa: 'کانجی 学 را در واژه‌های همین فصل بشناسی و بنویسی',
      stages: [7, 8, 9, 10],
      newKnowledgeRefs: [],
      stationIds: ['stn-school-vocab', 'stn-school-kanji'],
      sourceRef: { artifact: 'booklet', lesson: 3, section: 'goals' },
    },
  ],
  stations: [
    {
      id: 'stn-school-vocab',
      domain: 'vocab',
      type: 'teaching',
      objectiveFa: 'واژه‌های 学生 و 学校 را به‌خوانش و معنی یاد بگیری',
      prerequisites: [],
      intro: { textFa: 'واژه‌های مدرسه' },
      steps: [
        {
          id: 'st-1',
          goal: 'card',
          card: {
            textFa: '学生 یعنی دانش‌آموز',
            textJa: '学生',
            reading: 'がくせい',
          },
        },
        {
          id: 'st-2',
          goal: 'card',
          card: {
            textFa: '学校 یعنی مدرسه',
            textJa: '学校',
            reading: 'がっこう',
          },
        },
      ],
      guidedStepIds: [],
      completion: { kind: 'viewed' },
      connections: { practiceStationIds: [] },
      fsrsItems: [],
      kanjiTargetIds: [],
      /* §٧: the station's declared vocabulary — the compile lowers these
       * into the vocab-card blocks (the registry's teaching truth). */
      vocabTargetIds: ['voc-gakusei', 'voc-gakkou'],
      sourceRef: { artifact: 'booklet', lesson: 3, page: 31, section: 'goi' },
      flags: [],
    },
    {
      id: 'stn-school-kanji',
      domain: 'kanji',
      type: 'teaching',
      objectiveFa: 'کانجی 学 را در واژه‌های آموزش‌داده‌شده بشناسی و از حافظه بنویسی',
      prerequisites: ['stn-school-vocab'],
      intro: { textFa: 'کانجی مشترک واژه‌ها' },
      steps: [
        {
          id: 'st-k1',
          goal: 'recognize',
          interaction: {
            type: 'select',
            promptFa: 'این کانجی چه معنایی دارد؟',
            options: [
              { id: 'o1', label: 'آموزش / مطالعه' },
              { id: 'o2', label: 'کشور' },
              { id: 'o3', label: 'انسان' },
            ],
            correct: 'o1',
            feedbackWrongFa: 'به واژه‌های がくせい و がっこう برگرد — مشترکِ هر دو همین مفهوم است.',
          },
          card: { textFa: 'کانجی مشترک واژه‌ها را ببین', textJa: '学', reading: 'がく' },
        },
      ],
      guidedStepIds: ['st-k1'],
      completion: { kind: 'exercise_threshold', threshold: 0.7 },
      connections: { practiceStationIds: [] },
      fsrsItems: [],
      kanjiTargetIds: ['k-manabu'],
      sourceRef: { artifact: 'booklet', lesson: 3, page: 34, section: 'renshuu' },
      flags: [],
    },
  ],
  finalTask: { descriptionFa: 'واژه‌های این فصل را با کانجی بنویس', sourceRef: { artifact: 'booklet', lesson: 3 } },
  culturalNote: [],
  masteryBank: [],
  expressions: [],
  runtimeDialogueSlug: 'first-meeting-01',
  prerequisiteChapterSlug: 'first-meeting-01',
});
