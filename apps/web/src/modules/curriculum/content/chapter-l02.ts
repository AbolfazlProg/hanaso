/**
 * HANASO — Chapter: n5-lesson-02 «このひとは だれですか» — chapter 2A «پیش در خانهٔ یامادا: اشاره‌گرها»
 * (MISSION-5 real production, 2026-12-31).
 *
 * GENERATED MODULE — do not hand-edit: the source of truth is
 * content/lesson-engine/n5-lesson-02.yaml (authored with the hanaso-chapter-authoring Skill from
 * the owner's booklet lesson 2, turns 1–11 + the title question) compiled through
 * compileEngineChapter, with the documented publish-time post-processing recorded in
 * scripts/lesson-engine/publish-n5l02.ts (pedagogicalStandard, scene copy, mastery
 * weights). Regenerate with: pnpm --filter web exec tsx scripts/lesson-engine/publish-n5l02.ts
 *
 * The chapter: 17 stations (anchor, 12 teaching, practice, transfer, 1 optional review),
 * 12-line booklet-verbatim dialogue with real VOICEVOX audio, 18 vocab identities,
 * 2 grammar clusters (gr-kono-sono-ano, gr-kore-sore-are), 6 expressions, the 14-item
 * mastery bank (M1 2 · M2 3 · M3 4 · M4 2 · M5 3; M4 = real listening) under waiver W-01 (l02a/WAIVERS.md),
 * prerequisite first-meeting-01.
 * It REPLACES the failed 30-station lesson-2 draft; the family/counting half of the booklet
 * lesson is chapter 2B (next).
 */
import type { Chapter } from '../types';

export const CHAPTER_N5_LESSON_02: Chapter = {
  slug: 'n5-lesson-02',
  levelCode: 'L2',
  titleFa: 'فصل ۰۳ — پیش در خانهٔ یامادا: اشاره‌گرها',
  canDoFa:
    'در پایان این فصل می‌توانی هنگام بازدید از خانهٔ کسی در را درست بزنی و وارد شوی، از تعارف میزبان سپاسگزاری کنی، به چیزها و اشخاص با «این/آن/آنِ دور و نام» و با «این/آن/آنِ دور» تنها بر اساس فاصله اشاره کنی و بپرسی «کدام …؟»',
  summaryFa:
    'راج — همکارِ یامادا — با مدارکِ کارِ فردا به خانهٔ او می‌آید: در می‌زند، خودش را معرفی می‌کند، دعوت به داخل می‌شود و چای تعارف می‌شود؛ و در پایان، کنار عکسی روی میز، می‌پرسد «این شخص کیست؟» در این فصل عبارت‌های مؤدبانهٔ بازدید، واژه‌های صحنه و اشاره‌گرهای این/آن/کدام را یاد می‌گیری.',
  dialogueSlug: 'n5-lesson-02',
  orderInLevel: 2,
  estMinutes: 106,
  estLoad: 'heavy',
  sceneFa:
    'خانهٔ یامادا، شب — راج (همکارِ یامادا از همان شرکت) با مدارکِ کارِ فردا به دیدنش آمده؛ یامادا در را باز می‌کند، او را به داخل دعوت می‌کند و چای تعارف می‌کند. روی میز عکسی دیده می‌شود و راج می‌پرسد آن شخص کیست.',
  words: [
    {
      id: 'voc-onaji',
      term: '同じ',
      readingKana: 'おなじ',
      romaji: 'onaji',
      meaningFa: 'همان، یکسان، مثل هم',
      surfaceInLine: '同じ',
      termFurigana: '同じ[おなじ]',
      noteFa:
        'پیش از اسم می‌آید و می‌گوید آن اسم با چیز دیگری یکی است. راج در مکالمه می‌گوید «おなじ かいしゃの ラジ»، یعنی «راجِ همان شرکتِ شما»؛ او و یامادا در یک شرکت کار می‌کنند.',
      exampleJa: 'おなじ かいしゃです。',
      exampleFa: 'همان شرکت است.',
      lineRef: 's-n5-lesson-02-l3',
      fsrs: {
        w: 'w-voc-onaji',
        s: 's-voc-onaji',
      },
    },
    {
      id: 'voc-kaisha',
      term: '会社',
      readingKana: 'かいしゃ',
      romaji: 'kaisha',
      meaningFa: 'شرکت',
      surfaceInLine: '会社',
      termFurigana: '会社[かいしゃ]',
      noteFa:
        'جایی که مردم کار می‌کنند؛ راج و یامادا همکارند چون شرکتشان یکی است. حرف اول «か» را کوتاه بگو؛ «しゃ» یک صدای ترکیبی است و جدا از «し» تلفظ می‌شود.',
      exampleJa: 'ラジさんは かいしゃの ひとです。',
      exampleFa: 'راج کارمندِ شرکت است.',
      lineRef: 's-n5-lesson-02-l3',
      fsrs: {
        w: 'w-voc-kaisha',
        s: 's-voc-kaisha',
      },
    },
    {
      id: 'voc-no',
      term: 'の',
      readingKana: 'の',
      romaji: 'no',
      meaningFa: 'نشانِ پیوند دو اسم؛ معادل «ِ» یا «از» («شرکتِ راج»، «کارِ فردا»)',
      surfaceInLine: 'の',
      noteFa:
        'بین دو اسم می‌نشیند و اسم اول را به دومی وصل می‌کند: «おなじ かいしゃの ラジ» یعنی «راجِ همان شرکت». در فارسی ترتیب برعکس می‌شود؛ در ژاپنی اول «شرکت»، بعد «راج». این واژهٔ کوچک را از همین فصل به‌کار می‌گیری و در فصل‌های بعدی هم زیاد می‌بینی.',
      exampleJa: 'かいしゃの ひとです。',
      exampleFa: 'کارمندِ شرکت',
      lineRef: 's-n5-lesson-02-l3',
      fsrs: {
        w: 'w-voc-no',
        s: 's-voc-no',
      },
    },
    {
      id: 'voc-aa',
      term: 'ああ',
      readingKana: 'ああ',
      romaji: 'aa',
      meaningFa: 'آه! (نشانِ فهمیدن یا شناختن کسی یا چیزی)',
      surfaceInLine: 'ああ',
      noteFa:
        'وقتی چیزی را می‌فهمی یا کسی را می‌شناسی، با «آه» نشان می‌دهی؛ هر دو «あ» با هم یک هجای کشیده است. یامادا وقتی نام راج را شنید، همین را گفت.',
      exampleJa: 'ああ、そうですか。',
      exampleFa: 'آه، این‌طور است؟',
      lineRef: 's-n5-lesson-02-l4',
      fsrs: {
        w: 'w-voc-aa',
        s: 's-voc-aa',
      },
    },
    {
      id: 'voc-ashita',
      term: '明日',
      readingKana: 'あした',
      romaji: 'ashita',
      meaningFa: 'فردا',
      surfaceInLine: '明日',
      termFurigana: '明日[あした]',
      noteFa:
        'زمانِ «فردا». وقتی «فردا» موضوع جمله است، با «は» می‌آید: «あしたは かいしゃです。» وقتی اسمی را توصیف می‌کند، با «の» به آن وصل می‌شود: «あしたの しごと» (کارِ فردا). راج مدارک را برای کارِ فردا آورده است.',
      exampleJa: 'あしたは かいしゃです。',
      exampleFa: 'فردا در شرکت هستم.',
      lineRef: 's-n5-lesson-02-l5',
      fsrs: {
        w: 'w-voc-ashita',
        s: 's-voc-ashita',
      },
    },
    {
      id: 'voc-shigoto',
      term: '仕事',
      readingKana: 'しごと',
      romaji: 'shigoto',
      meaningFa: 'کار، شغل',
      surfaceInLine: '仕事',
      termFurigana: '仕事[しごと]',
      noteFa:
        'هم «کار» به‌معنای وظیفه و هم «شغل»؛ راج مدارکِ «کارِ فردا» را آورده است. این واژه با «かいしゃ» (شرکت، جایی که در آن کار می‌کنی) فرق دارد: «کار» آن‌چه انجام می‌دهی است و «شرکت» جایی که در آن هستی.',
      exampleJa: 'あしたの しごとです。',
      exampleFa: 'کارِ فرداست.',
      lineRef: 's-n5-lesson-02-l5',
      fsrs: {
        w: 'w-voc-shigoto',
        s: 's-voc-shigoto',
      },
    },
    {
      id: 'voc-shiryoo',
      term: '資料',
      readingKana: 'しりょう',
      romaji: 'shiryou',
      meaningFa: 'مدارک، برگه‌ها و اطلاعاتی برای کار',
      surfaceInLine: '資料',
      termFurigana: '資料[しりょう]',
      noteFa:
        'کاغذها و فایل‌هایی که برای یک کار لازم است؛ راج آن‌ها را برای کارِ فردا آورده. «りょう» را یک‌جا و کشیده بخوان: «شیریُو».',
      exampleJa: 'しごとの しりょうです。',
      exampleFa: 'مدارکِ کار است.',
      lineRef: 's-n5-lesson-02-l5',
      fsrs: {
        w: 'w-voc-shiryoo',
        s: 's-voc-shiryoo',
      },
    },
    {
      id: 'voc-hairu',
      term: '入る',
      readingKana: 'はいる',
      romaji: 'hairu',
      meaningFa: 'وارد شدن',
      surfaceInLine: 'はいって',
      termFurigana: '入る[はいる]',
      noteFa:
        'یعنی وارد جایی شدن؛ در مکالمه به شکل «はいって» آمده چون یامادا دعوت می‌کند: «بفرمایید داخل». این شکل را بعداً دقیق‌تر می‌آموزی؛ فعلاً «はいる» را به‌صورت «وارد شدن» بشناس.',
      exampleJa: 'どうぞ はいってください。',
      exampleFa: 'بفرمایید داخل.',
      lineRef: 's-n5-lesson-02-l8',
      fsrs: {
        w: 'w-voc-hairu',
        s: 's-voc-hairu',
      },
    },
    {
      id: 'voc-ocha',
      term: 'お茶',
      readingKana: 'おちゃ',
      romaji: 'ocha',
      meaningFa: 'چای',
      surfaceInLine: 'お茶',
      termFurigana: 'お茶[おちゃ]',
      noteFa:
        'نوشیدنیِ چای؛ «お» اولش نشانِ ادب است. یامادا موقع تعارف فقط گفت «چای است، بفرمایید». از چای سیاه جداست؛ واژهٔ چای سیاه را کمی بعدتر یاد می‌گیری.',
      exampleJa: 'おちゃです。',
      exampleFa: 'چای است.',
      lineRef: 's-n5-lesson-02-l10',
      fsrs: {
        w: 'w-voc-ocha',
        s: 's-voc-ocha',
      },
    },
    {
      id: 'voc-dare',
      term: '誰',
      readingKana: 'だれ',
      romaji: 'dare',
      meaningFa: 'چه کسی',
      surfaceInLine: '誰',
      termFurigana: '誰[だれ]',
      noteFa:
        'برای پرسیدن «چه کسی؟»؛ با «ですか» می‌آید: «このひとは だれですか。» راج با آن دربارهٔ شخصی در عکس می‌پرسد. مؤدبانه‌تر آن «どなた» است که در فصل قبل دیدی؛ «だれ» میان همکاران و دوستان طبیعی است.',
      exampleJa: 'しゃしんの ひとは だれですか。',
      exampleFa: 'شخصِ داخل عکس کیست؟',
      lineRef: 's-n5-lesson-02-l12',
      fsrs: {
        w: 'w-voc-dare',
        s: 's-voc-dare',
      },
    },
    {
      id: 'voc-shashin',
      term: '写真',
      readingKana: 'しゃしん',
      romaji: 'shashin',
      meaningFa: 'عکس، تصویر',
      surfaceInLine: '写真',
      termFurigana: '写真[しゃしん]',
      noteFa:
        'عکسی که با دوربین گرفته می‌شود؛ راج عکسِ خانوادهٔ یامادا را روی میز می‌بیند و دربارهٔ شخصِ درونِ عکس می‌پرسد. دو هجای «しゃ» و «し» را واضح بگو.',
      exampleJa: 'やまださんの しゃしんです。',
      exampleFa: 'عکسِ یامادا است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-shashin',
        s: 's-voc-shashin',
      },
    },
    {
      id: 'voc-kasa',
      term: '傘',
      readingKana: 'かさ',
      romaji: 'kasa',
      meaningFa: 'چتر',
      surfaceInLine: '傘',
      termFurigana: '傘[かさ]',
      noteFa:
        'چتری که زیر آن از باران پناه می‌گیری؛ هجای «さ» را واضح بگو. در خانهٔ یامادا چترِ یامادا کنار در ایستاده است و راج می‌پرسد مالِ یامادا است یا نه.',
      exampleJa: 'わたしの かさです。',
      exampleFa: 'چترِ من است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-kasa',
        s: 's-voc-kasa',
      },
    },
    {
      id: 'voc-kaban',
      term: '鞄',
      readingKana: 'かばん',
      romaji: 'kaban',
      meaningFa: 'کیف',
      surfaceInLine: '鞄',
      termFurigana: '鞄[かばん]',
      noteFa: 'کیفی که کاغذها و وسایل را در آن می‌گذاری (کیف دستی یا کیف کار)؛ راج مدارک را در کیفش آورده است.',
      exampleJa: 'ラジさんの かばんです。',
      exampleFa: 'کیفِ راج است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-kaban',
        s: 's-voc-kaban',
      },
    },
    {
      id: 'voc-zasshi',
      term: '雑誌',
      readingKana: 'ざっし',
      romaji: 'zasshi',
      meaningFa: 'مجله',
      surfaceInLine: '雑誌',
      termFurigana: '雑誌[ざっし]',
      noteFa:
        'نشریه‌ای با تصویر که هفته‌ای یا ماهی یک‌بار چاپ می‌شود؛ صدای «っ» کوچک یک مکث کوتاه پیش از «し» می‌سازد. با روزنامه فرق دارد: مجله معمولاً رنگی‌تر و ماهانه است.',
      exampleJa: 'ラジさんの ざっしです。',
      exampleFa: 'مجلهٔ راج است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-zasshi',
        s: 's-voc-zasshi',
      },
    },
    {
      id: 'voc-shimbun',
      term: '新聞',
      readingKana: 'しんぶん',
      romaji: 'shinbun',
      meaningFa: 'روزنامه',
      surfaceInLine: '新聞',
      termFurigana: '新聞[しんぶん]',
      noteFa:
        'کاغذِ خبری که هر روز چاپ می‌شود و خبرهای تازه دارد؛ با مجله فرق دارد که معمولاً هفتگی یا ماهانه است. «ん» پایان هجای اول را با صدای بینی بگو.',
      exampleJa: 'わたしの しんぶんです。',
      exampleFa: 'روزنامهٔ من است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-shimbun',
        s: 's-voc-shimbun',
      },
    },
    {
      id: 'voc-mizu',
      term: '水',
      readingKana: 'みず',
      romaji: 'mizu',
      meaningFa: 'آب',
      surfaceInLine: '水',
      termFurigana: '水[みず]',
      noteFa:
        'آبِ ساده، در برابر چای و آب‌میوه. در خانهٔ یامادا کنار چای و آب‌میوه روی میز است. با «です» می‌آید: «みずです。» یعنی «آب است»، و با نشانِ پیوند: «わたしの みず» یعنی «آبِ من».',
      exampleJa: 'わたしの みずです。',
      exampleFa: 'آبِ من است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-mizu',
        s: 's-voc-mizu',
      },
    },
    {
      id: 'voc-koocha',
      term: '紅茶',
      readingKana: 'こうちゃ',
      romaji: 'koucha',
      meaningFa: 'چای سیاه',
      surfaceInLine: '紅茶',
      termFurigana: '紅茶[こうちゃ]',
      noteFa:
        'چایِ سیاه (با برگ‌های تخمیرشده)؛ در برابر «おちゃ» (چای سبز ژاپنی) می‌آید. صدای «こ» را کشیده بگو: «کووچا».',
      exampleJa: 'わたしの こうちゃです。',
      exampleFa: 'چای سیاهِ من است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-koocha',
        s: 's-voc-koocha',
      },
    },
    {
      id: 'voc-juusu',
      term: 'ジュース',
      readingKana: 'ジュース',
      romaji: 'juusu',
      meaningFa: 'آب‌میوه',
      surfaceInLine: 'ジュース',
      noteFa:
        'نوشیدنی از آب میوه؛ واژه‌ای وام‌گرفته از انگلیسی. با کاتاکانا نوشته می‌شود و صدای بلند پایانش را کشیده بگو.',
      exampleJa: 'ラジさんの ジュースです。',
      exampleFa: 'آب‌میوهٔ راج است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-juusu',
        s: 's-voc-juusu',
      },
    },
  ],
  grammar: [
    {
      id: 'gr-kono-sono-ano',
      pattern: 'この／その／あの＋N ・ どの＋N',
      titleFa:
        'برای اشاره به چیز یا شخص با نامش، پیش از اسم یکی از این سه را می‌گذاری: «この» نزدیک گوینده، «その» نزدیک شنونده، «あの» دور از هر دو؛ با «どの» و همان اسم می‌پرسی «کدام …؟»',
      lineRefs: ['s-n5-lesson-02-l12'],
      fsrs: {
        gr: 'gr-kono-sono-ano',
      },
      conceptFa: 'اشاره‌گرهایی که با اسم می‌آیند؛ انتخاب هر کدام بر اساس فاصلهٔ چیز از گوینده و شنونده است.',
      usageFa:
        'وقتی نام چیز را می‌دانی و می‌خواهی بگویی «این / آن …»؛ برای پرسیدن «کدام …؟» از «どの» با همان اسم استفاده کن.',
      structureParts: [
        {
          marker: 'この／その／あの',
          roleFa: 'اشاره‌گر پیش از اسم؛ نزدیک گوینده، نزدیک شنونده یا دور از هر دو',
        },
        {
          marker: 'N',
          roleFa: 'اسمی که به آن اشاره می‌کنیم',
        },
      ],
      keyElements: ['この', 'その', 'あの', 'どの'],
      examples: [
        {
          ja: 'このひとは だれですか。',
          fa: 'این شخص کیست؟',
        },
        {
          ja: 'このひとは ラジさんです。',
          fa: 'این شخص راج است.',
        },
        {
          ja: 'そのひとは ラジさんです。',
          fa: 'آن شخصِ نزدیک تو، راج است.',
        },
      ],
      recall: {
        promptFa: 'سه اشاره‌گرِ «این/آن/آنِ دور» را پیش از اسم و پرسشِ «کدام» را همراهِ اسم به ژاپنی بگو.',
      },
      translation: [
        {
          fa: 'این شخص کیست؟',
          ja: 'このひとは だれですか。',
        },
        {
          fa: 'آن شخصِ نزدیک تو راج است.',
          ja: 'そのひとは ラジさんです。',
        },
      ],
      fillBlank: [
        {
          template: '＿＿＿かさは ラジさんの かさです。',
          answer: 'この',
          noteFa: 'چتر در دست گوینده است.',
        },
        {
          template: '＿＿＿かばんは わたしの かばんです。',
          answer: 'あの',
          noteFa: 'کیف آن‌طرف اتاق و دور از هر دو است.',
        },
      ],
    },
    {
      id: 'gr-kore-sore-are',
      pattern: 'これ／それ／あれ ・ どれ',
      titleFa:
        'برای اشاره به چیز بدون نامش: «これ» نزدیک گوینده، «それ» نزدیک شنونده، «あれ» دور از هر دو؛ با «どれ» می‌پرسی «کدام‌یک؟»',
      lineRefs: ['s-n5-lesson-02-l5'],
      fsrs: {
        gr: 'gr-kore-sore-are',
      },
      conceptFa: 'اشاره‌گرهای تنها (بدون اسم) برای اشاره به چیز؛ انتخاب بر اساس فاصله از گوینده و شنونده.',
      usageFa:
        'وقتی می‌خواهی بگویی «این / آن … است» و نام چیز را در ادامهٔ جمله نمی‌آوری، شکل تنها را به‌کار ببر؛ برای پرسش «کدام‌یک؟» وقتی چند چیز دیده می‌شود، «どれ» می‌پرسی.',
      structureParts: [
        {
          marker: 'これ／それ／あれ',
          roleFa: 'اشاره‌گر تنها؛ نزدیک گوینده، نزدیک شنونده یا دور از هر دو',
        },
        {
          marker: 'どれ',
          roleFa: 'پرسش «کدام‌یک؟»',
        },
      ],
      keyElements: ['これ', 'それ', 'あれ', 'どれ'],
      examples: [
        {
          ja: 'これ、あしたの しごとの しりょうです。',
          fa: 'این، مدارکِ کارِ فرداست.',
        },
        {
          ja: 'これ、しごとの しりょうです。',
          fa: 'این، مدارکِ کار است.',
        },
        {
          ja: 'それ、しごとの しりょうです。',
          fa: 'آنِ نزدیک تو، مدارکِ کار است.',
        },
      ],
      recall: {
        promptFa: 'سه اشاره‌گرِ تنها «این/آن/آنِ دور» و پرسشِ «کدام‌یک؟» را به ژاپنی بگو.',
      },
      translation: [
        {
          fa: 'این، مدارکِ کار است.',
          ja: 'これ、しごとの しりょうです。',
        },
        {
          fa: 'آنِ نزدیک تو، مدارکِ کار است.',
          ja: 'それ、しごとの しりょうです。',
        },
      ],
      fillBlank: [
        {
          template: '＿＿＿は ジュースです。',
          answer: 'これ',
          noteFa: 'لیوان در دست گوینده است.',
        },
        {
          template: '＿＿＿は みずですか。',
          answer: 'それ',
          noteFa: 'لیوان نزدیک شنونده است.',
        },
      ],
    },
  ],
  expressions: [
    {
      id: 'chrk-gomen-kudasai',
      ja: 'ごめんください。',
      reading: 'ごめんください',
      functionFa: 'وقتی به در می‌زنی یا می‌خواهی وارد اتاقی شوی؛ مانند «ببخشید، ممکن است وارد شوم؟»',
      formalityFa: 'مؤدبانه و رایج',
      replyFa: '«はい。どなたですか。» یعنی «بله، شما کیستید؟»',
      lineRef: 's-n5-lesson-02-l1',
      fsrs: {
        chrk: 'chrk-chrk-gomen-kudasai',
      },
    },
    {
      id: 'chrk-ojamashimasu',
      ja: 'おじゃまします。',
      reading: 'おじゃまします',
      functionFa: 'هنگام وارد شدن به خانه یا اتاق کسی؛ یعنی «ببخشید که مزاحم می‌شوم»',
      formalityFa: 'مؤدبانه و رایج',
      replyFa: 'پاسخ میزبان به این عبارت: «بفرمایید» (شکل ژاپنی‌اش را کمی بعدتر می‌آموزی).',
      lineRef: 's-n5-lesson-02-l9',
      fsrs: {
        chrk: 'chrk-chrk-ojamashimasu',
      },
    },
    {
      id: 'chrk-doozo-haitte',
      ja: 'どうぞ はいってください。',
      reading: 'どうぞ はいってください',
      functionFa: 'دعوت مؤدبانه برای وارد شدن؛ یعنی «بفرمایید داخل»',
      formalityFa: 'مؤدبانه',
      replyFa: '«おじゃまします» یعنی «ببخشید که مزاحم می‌شوم».',
      lineRef: 's-n5-lesson-02-l8',
      fsrs: {
        chrk: 'chrk-chrk-doozo-haitte',
      },
    },
    {
      id: 'chrk-doozo',
      ja: 'どうぞ。',
      reading: 'どうぞ',
      functionFa: 'تعارف کردن چیزی یا جایی به مهمان؛ یعنی «بفرمایید»',
      formalityFa: 'مؤدبانه و کوتاه',
      replyFa: 'مهمان در پاسخ سپاسگزاری می‌کند؛ این عبارت را کمی بعدتر می‌آموزی.',
      lineRef: 's-n5-lesson-02-l10',
      fsrs: {
        chrk: 'chrk-chrk-doozo',
      },
    },
    {
      id: 'chrk-arigatou-gozaimasu',
      ja: 'ありがとうございます。',
      reading: 'ありがとうございます',
      functionFa: 'سپاسگزاری مؤدبانه وقتی چیزی به تو می‌دهند یا برایت کاری می‌کنند',
      formalityFa: 'مؤدبانه',
      replyFa: '«いいえ» یعنی «خواهش می‌کنم».',
      lineRef: 's-n5-lesson-02-l6',
      fsrs: {
        chrk: 'chrk-chrk-arigatou-gozaimasu',
      },
    },
    {
      id: 'chrk-itadakimasu',
      ja: 'いただきます。',
      reading: 'いただきます',
      functionFa: 'عبارتی که درست پیش از خوردن یا نوشیدن گفته می‌شود؛ سپاس از آنکه غذا را آماده کرده است.',
      formalityFa: 'رایج و مؤدبانه',
      replyFa: 'پاسخ لازم ندارد؛ گاهی میزبان «どうぞ» تکرار می‌کند.',
      lineRef: 's-n5-lesson-02-l11',
      fsrs: {
        chrk: 'chrk-chrk-itadakimasu',
      },
    },
  ],
  stations: [
    {
      slug: 'stn-l02a-01-anchor',
      type: 'anchor',
      titleFa: 'پیش در خانهٔ یامادا',
      objectiveFa: 'چکیدهٔ مکالمهٔ بازدید را می‌فهمد و می‌گوید راج چرا آمده و چه چیزی آورده است.',
      core: true,
      order: 1,
      prerequisites: [],
      lineRefs: ['s-n5-lesson-02-l1', 's-n5-lesson-02-l5', 's-n5-lesson-02-l9'],
      objectiveCode: 'OBJ-N5-LESSON-02-1',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-01-anchor:verify',
        'n5-lesson-02:stn-l02a-01-anchor:gist',
        'n5-lesson-02:stn-l02a-01-anchor:gist',
        'n5-lesson-02:stn-l02a-01-anchor:targeted',
        'n5-lesson-02:stn-l02a-01-anchor:verify',
        'n5-lesson-02:stn-l02a-01-anchor:exit',
      ],
      estMinutes: 5,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-intro-stn-l02a-01-anchor',
          titleFa: '',
          bodyFa:
            'شب است. راج، همکارِ یامادا، با چند برگه جلوی درِ خانهٔ یامادا ایستاده است. کاملاً طبیعی است که این مکالمه را الان نفهمی؛ فعلاً فقط ببین چه می‌گذرد. تا پایان این فصل همه‌اش را می‌فهمی.',
          conversationRef: 's-n5-lesson-02-l1',
        },
        {
          kind: 'dialogue-player',
          id: 'dp-a0',
          focusLineRefs: [
            's-n5-lesson-02-l1',
            's-n5-lesson-02-l2',
            's-n5-lesson-02-l3',
            's-n5-lesson-02-l4',
            's-n5-lesson-02-l5',
            's-n5-lesson-02-l6',
            's-n5-lesson-02-l7',
            's-n5-lesson-02-l8',
            's-n5-lesson-02-l9',
            's-n5-lesson-02-l10',
            's-n5-lesson-02-l11',
            's-n5-lesson-02-l12',
          ],
          lineTeaching: true,
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a1',
          exerciseIds: ['ex-stn-l02a-01-anchor-a1'],
        },
        {
          kind: 'scene',
          id: 'sc-a1',
          titleFa: 'موضوع مکالمه',
          bodyFa:
            'مکالمه را یک بار کامل دنبال کردی و سپس پاسخ دادی؛ حدس‌زدن اشکالی ندارد. از این به بعد همهٔ جمله‌های این مکالمه را یکی‌یکی می‌آموزی.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a2',
          exerciseIds: ['ex-stn-l02a-01-anchor-a2'],
        },
        {
          kind: 'scene',
          id: 'sc-a2',
          titleFa: 'مکالمهٔ بازدید',
          bodyFa:
            'تا اینجا فهمیدی راج چرا آمده و چه چیزی آورده است. جمله‌های این مکالمه را از این پس یکی‌یکی می‌آموزی؛ فعلاً کافی است بدانی چه می‌گذرد.',
        },
        {
          kind: 'scene',
          id: 'sc-a3',
          titleFa: 'چیزی که راج آورده',
          bodyFa:
            'راج برگه‌ها را به یامادا می‌دهد و می‌گوید این چیست. دو واژهٔ رنگی را فعلاً فقط ببین.\nこれ、あしたの しごとの しりょうです。\nعبارت کلیدی: あしたの しごと',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a4',
          exerciseIds: ['ex-stn-l02a-01-anchor-a4'],
        },
        {
          kind: 'scene',
          id: 'sc-a4',
          titleFa: 'ورودِ مهمان',
          bodyFa:
            'راج از کنار یامادا رد می‌شود و وارد خانه می‌شود و در همین لحظه یک جملهٔ کوتاه می‌گوید. معنای دقیق این جمله را در بخش بعد یاد می‌گیری.\nおじゃまします。\nعبارت کلیدی: おじゃまします',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a6',
          exerciseIds: ['ex-stn-l02a-01-anchor-a6'],
        },
        {
          kind: 'scene',
          id: 'sc-a6',
          titleFa: 'جمع‌بندی',
          bodyFa: 'این مکالمه را الان لازم نیست بتوانی بازسازی کنی؛ ولی می‌دانی چه می‌گذرد.',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-a6',
          titleFa: 'آنچه در این صحنه دیدی',
          itemsFa: [
            'راج با یک عبارت مؤدبانه در را می‌زند و یامادا دعوتش می‌کند.',
            'راج چیزی برای کارِ فردا آورده و یامادا برای آن سپاسگزاری می‌کند.',
            'در پایان، راج به یک شخص در عکس اشاره می‌کند و می‌پرسد کیست.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-02-door',
      type: 'expression',
      titleFa: 'دو عبارتِ مهمان',
      objectiveFa:
        'دو عبارت «پشت در» و «هنگام ورود» را در موقعیت درست به‌کار می‌برد و کارکرد هر کدام را از دیگری جدا می‌کند.',
      core: true,
      order: 2,
      prerequisites: ['stn-l02a-01-anchor'],
      lineRefs: ['s-n5-lesson-02-l1', 's-n5-lesson-02-l9'],
      objectiveCode: 'OBJ-N5-LESSON-02-2',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-02-door:encounter',
        'n5-lesson-02:stn-l02a-02-door:encounter',
        'n5-lesson-02:stn-l02a-02-door:form',
        'n5-lesson-02:stn-l02a-02-door:meaning',
        'n5-lesson-02:stn-l02a-02-door:situation',
        'n5-lesson-02:stn-l02a-02-door:register',
        'n5-lesson-02:stn-l02a-02-door:build',
        'n5-lesson-02:stn-l02a-02-door:exit',
      ],
      estMinutes: 6,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'پشت درِ بسته',
          bodyFa:
            'راج شب به خانهٔ یامادا آمده و در بسته است. جملهٔ اولش کوتاه است و در فصل قبل ندیده‌ای. این جمله را فعلاً فقط ببین؛ کارکردش را همین‌جا با هم بررسی می‌کنیم.\nごめんください。\nعبارت کلیدی: ごめんください',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-gomen-kudasai',
          expressionId: 'chrk-gomen-kudasai',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e1',
          exerciseIds: ['ex-stn-l02a-02-door-e1'],
        },
        {
          kind: 'scene',
          id: 'sc-f0',
          titleFa: 'شکل دو عبارت',
          bodyFa:
            'هر دو عبارت با کانا نوشته می‌شوند و کانجی ندارند. هر کدام را یک‌جا و بدون مکث بخوان و مثل یک واژهٔ بلند به‌خاطر بسپار.\nごめんください。 おじゃまします。',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-ojamashimasu',
          expressionId: 'chrk-ojamashimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1a',
          exerciseIds: ['ex-stn-l02a-02-door-m1a'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'هنگام ورود',
          bodyFa:
            'یامادا در را باز می‌کند و راج را به داخل دعوت می‌کند. راج هنگام وارد شدن به خانه این عبارت را می‌گوید؛ یعنی «ببخشید که مزاحم می‌شوم» و ادبِ مهمان است.\nおじゃまします。\nعبارت کلیدی: おじゃまします',
        },
        {
          kind: 'scene',
          id: 'sc-r1',
          titleFa: 'ادب و پاسخ میزبان',
          bodyFa:
            'هر دو عبارت مؤدبانه‌اند و برای همکار، استاد و همسایه هم مناسب‌اند. در مکالمه، میزبان پشت در پرسید چه کسی آمده و بعد مهمان را به داخل دعوت کرد؛ آن دعوت را بعدتر یاد می‌گیری.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-02-door-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'やまださん： ＿＿ ラジさん： はい。どなたですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-02-door-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'آنچه در این بخش دیدی',
          itemsFa: [
            'پشت درِ بسته و پیش از ورود: «ごめんください。»',
            'هنگام وارد شدن به خانه یا اتاق کسی: «おじゃまします。»',
            'هر دو مؤدبانه‌اند؛ میزبان به «ごめんください。» با پرسشِ «شما کیستید؟» جواب می‌دهد و بعد مهمان را به داخل دعوت می‌کند.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-03-vocab-onaji',
      type: 'vocab',
      titleFa: 'راج از همان شرکت',
      objectiveFa:
        'در جمله‌های کوتاه واژه‌های «همان»، «شرکت» و نشانِ پیوند دو اسم را به‌کار می‌برد و عبارت «کارمندِ همان شرکت» را به ژاپنی می‌سازد.',
      core: true,
      order: 3,
      prerequisites: ['stn-l02a-01-anchor', 'stn-l02a-02-door'],
      lineRefs: ['s-n5-lesson-02-l3'],
      objectiveCode: 'OBJ-N5-LESSON-02-3',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-03-vocab-onaji:encounter',
        'n5-lesson-02:stn-l02a-03-vocab-onaji:meaning',
        'n5-lesson-02:stn-l02a-03-vocab-onaji:situation',
        'n5-lesson-02:stn-l02a-03-vocab-onaji:collocation',
        'n5-lesson-02:stn-l02a-03-vocab-onaji:build',
        'n5-lesson-02:stn-l02a-03-vocab-onaji:exit',
      ],
      estMinutes: 5,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'معرفیِ راج پشت در',
          bodyFa:
            'یامادا پرسیده است چه کسی پشت در ایستاده. راج با یک جملهٔ کوتاه خودش را معرفی می‌کند و می‌گوید از همان‌جایی کار می‌کند که یامادا. سه واژهٔ تازهٔ این جمله را در ادامه ببین.\nこんにちは、おなじ かいしゃの ラジです。\nعبارت کلیدی: おなじ かいしゃの',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-onaji',
          wordId: 'voc-onaji',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kaisha',
          wordId: 'voc-kaisha',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-no',
          wordId: 'voc-no',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-03-vocab-onaji-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'やまださんは ＿＿ の ひとです。',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'دو اسم، یک نشان',
          bodyFa:
            'در این فصل «の» بین دو اسم می‌نشیند و اسم اول را به دومی وصل می‌کند: «かいしゃの ひと» یعنی «کارمندِ شرکت». در ژاپنی اول «شرکت» می‌آید و بعد «کارمند»، ولی در فارسی برعکس است.\n会社の ひとです。\nかいしゃの ひとです。\nعبارت کلیدی: の',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02a-03-vocab-onaji-c1'],
        },
        {
          kind: 'scene',
          id: 'sc-c1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'ラジさん ＿＿ かいしゃです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-03-vocab-onaji-b1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-03-vocab-onaji-x1'],
        },
        {
          kind: 'scene',
          id: 'sc-x1',
          titleFa: 'جمع‌بندی',
          bodyFa:
            'حالا هر سه واژهٔ این بخش را با هم به‌کار می‌بری. به ترتیب اسم‌ها دقت کن: در ژاپنی اسمی که دربارهٔ آن حرف می‌زنیم آخر می‌آید و در فارسی اول.',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'آنچه در این بخش دیدی',
          itemsFa: [
            '«おなじ» یعنی «همان» و در این فصل پیش از اسم می‌آید: «おなじ かいしゃ» یعنی «همان شرکت».',
            '«かいしゃ» یعنی «شرکت»؛ راج و یامادا در یک شرکت کار می‌کنند.',
            '«の» دو اسم را به هم وصل می‌کند و ترتیب با فارسی برعکس است: «かいしゃの ひと» یعنی «کارمندِ شرکت».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-04-vocab-aa',
      type: 'vocab',
      titleFa: 'واکنشِ یامادا، واژهٔ فردا',
      objectiveFa:
        'در جمله‌های کوتاه واژهٔ «آه» را با «ああ» و «فردا» را با «あした» و «は» به‌کار می‌برد و «ああ» را از «はい» و از واکنشِ پرسشیِ فصل قبل جدا می‌کند.',
      core: true,
      order: 4,
      prerequisites: ['stn-l02a-03-vocab-onaji'],
      lineRefs: ['s-n5-lesson-02-l4', 's-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-4',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-04-vocab-aa:encounter',
        'n5-lesson-02:stn-l02a-04-vocab-aa:meaning',
        'n5-lesson-02:stn-l02a-04-vocab-aa:situation',
        'n5-lesson-02:stn-l02a-04-vocab-aa:collocation',
        'n5-lesson-02:stn-l02a-04-vocab-aa:build',
        'n5-lesson-02:stn-l02a-04-vocab-aa:exit',
      ],
      estMinutes: 5,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'یامادا راج را شناخت',
          bodyFa:
            'یامادا نام راج را شنیده و او را می‌شناسد. پیش از سلام‌کردن یک واژهٔ کوتاه می‌گوید که نشان می‌دهد راج را شناخته است. این واژه را در جمله پیدا کن.\nああ、ラジさん、こんにちは。\nعبارت کلیدی: ああ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-aa',
          wordId: 'voc-aa',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ashita',
          wordId: 'voc-ashita',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-04-vocab-aa-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ わかりました。',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'برگه‌های راج برای فردا',
          bodyFa:
            'راج می‌گوید این برگه‌ها برای کارِ فردا هستند. وقتی «فردا» موضوعِ جمله است با «は» می‌آید: «あしたは かいしゃです。» یعنی «فردا در شرکت هستم». وقتی اسمی را توصیف می‌کند با «の» می‌آید؛ مانند جملهٔ راج.\nこれ、あしたの しごとの しりょうです。\nعبارت کلیدی: あした',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02a-04-vocab-aa-c1'],
        },
        {
          kind: 'scene',
          id: 'sc-c1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ は だいがくですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-04-vocab-aa-b1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-04-vocab-aa-x1'],
        },
        {
          kind: 'scene',
          id: 'sc-x1',
          titleFa: 'جمع‌بندی',
          bodyFa:
            'در این بخش دو واژه را دیدی: واژهٔ واکنشِ یامادا و واژهٔ «فردا». به جای «あした» در جمله و به نشانه‌ای که پس از آن می‌آید دقت کن.',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'آنچه در این بخش دیدی',
          itemsFa: [
            'واژهٔ واکنش: وقتی کسی را می‌شناسی یا چیزی را می‌فهمی، با «ああ» نشان می‌دهی؛ مثل «ああ、ラジさん、こんにちは。»',
            '«あした» یعنی «فردا». وقتی موضوعِ جمله است با «は» می‌آید: «あしたは かいしゃです。» یعنی «فردا در شرکت هستم».',
            'وقتی «あした» اسمی را توصیف می‌کند با «の» می‌آید؛ مثل جملهٔ راج.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-05-vocab-shigoto',
      type: 'vocab',
      titleFa: 'کارِ فردا و مدارکش',
      objectiveFa:
        'واژه‌های «کار» و «مدارک» را از هم و از «شرکت» تشخیص می‌دهد و با نشانِ پیوند عبارت «مدارکِ کار» را به ژاپنی می‌سازد.',
      core: true,
      order: 5,
      prerequisites: ['stn-l02a-04-vocab-aa'],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-5',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-05-vocab-shigoto:encounter',
        'n5-lesson-02:stn-l02a-05-vocab-shigoto:meaning',
        'n5-lesson-02:stn-l02a-05-vocab-shigoto:situation',
        'n5-lesson-02:stn-l02a-05-vocab-shigoto:situation',
        'n5-lesson-02:stn-l02a-05-vocab-shigoto:collocation',
        'n5-lesson-02:stn-l02a-05-vocab-shigoto:build',
        'n5-lesson-02:stn-l02a-05-vocab-shigoto:exit',
      ],
      estMinutes: 5,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'برگه‌هایی برای کارِ فردا',
          bodyFa:
            'راج چیزی را به یامادا می‌دهد و در همان جمله می‌گوید آن چیست و برای چه روزی است. دو واژهٔ این جمله را ببین: چیزی که آورده و کاری که برای آن آورده است.\nこれ、あしたの しごとの しりょうです。\nعبارت کلیدی: しごとの しりょう',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-shigoto',
          wordId: 'voc-shigoto',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-shiryoo',
          wordId: 'voc-shiryoo',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-05-vocab-shigoto-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'کار و جایی که در آن کار می‌کنی',
          bodyFa:
            '«しごと» کاری است که انجام می‌دهی و «かいしゃ» جایی است که در آن کار می‌کنی. راج و یامادا همکارند؛ یعنی در یک شرکت کار می‌کنند.\n会社の 仕事です。\nかいしゃの しごとです。\nعبارت کلیدی: 仕事',
        },
        {
          kind: 'scene',
          id: 'sc-s2',
          titleFa: 'برگه‌ها و فایل‌های کار',
          bodyFa:
            '«しりょう» برگه‌ها و فایل‌هایی است که برای یک کار لازم است. راج آن‌ها را برای کارِ فردا آورده است؛ «しごと» کاری است که انجام می‌دهی و «しりょう» چیزی است که برای آن کار لازم داری.\nやまださんの 仕事の 資料です。\nやまださんの しごとの しりょうです。\nعبارت کلیدی: 資料',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02a-05-vocab-shigoto-c1'],
        },
        {
          kind: 'scene',
          id: 'sc-c1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'あしたの ＿＿ です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-05-vocab-shigoto-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'かいしゃの ＿＿',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-05-vocab-shigoto-x1'],
        },
        {
          kind: 'scene',
          id: 'sc-x1',
          titleFa: 'جمع‌بندی',
          bodyFa:
            'در این جمله «しごと» با «かいしゃ» زنجیر شده و «あした» هم به کار رفته. جمله را بخش‌به‌بخش به فارسی ترجمه کن و به ترتیب اسم‌ها دقت کن.',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'آنچه در این بخش دیدی',
          itemsFa: [
            '«しごと» کاری است که انجام می‌دهی؛ «かいしゃ» جایی است که در آن کار می‌کنی.',
            '«しりょう» برگه‌ها و اطلاعاتِ لازم برای کار است: «しごとの しりょう» یعنی «مدارکِ کار».',
            'چند اسم را می‌توان با «の» زنجیر کرد: «かいしゃの しごとの しりょう» یعنی «مدارکِ کارِ شرکت».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-06-vocab-hairu',
      type: 'vocab',
      titleFa: 'دعوت به داخل و چای مهمان',
      objectiveFa:
        'در جمله‌های کوتاهِ خانهٔ یامادا، «はいる» را با معنای «وارد شدن» بازمی‌شناسد و واژهٔ «おちゃ» را در جمله‌های «…です» به‌کار می‌برد.',
      core: true,
      order: 6,
      prerequisites: ['stn-l02a-05-vocab-shigoto'],
      lineRefs: ['s-n5-lesson-02-l8', 's-n5-lesson-02-l10'],
      objectiveCode: 'OBJ-N5-LESSON-02-6',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-06-vocab-hairu:encounter',
        'n5-lesson-02:stn-l02a-06-vocab-hairu:form',
        'n5-lesson-02:stn-l02a-06-vocab-hairu:meaning',
        'n5-lesson-02:stn-l02a-06-vocab-hairu:meaning',
        'n5-lesson-02:stn-l02a-06-vocab-hairu:situation',
        'n5-lesson-02:stn-l02a-06-vocab-hairu:collocation',
        'n5-lesson-02:stn-l02a-06-vocab-hairu:build',
        'n5-lesson-02:stn-l02a-06-vocab-hairu:build',
        'n5-lesson-02:stn-l02a-06-vocab-hairu:exit',
      ],
      estMinutes: 7,
      estLoad: 'medium',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'دعوت یامادا',
          bodyFa:
            'یامادا در را باز نگه داشته است و به راج اشاره می‌کند که بیاید داخل. واژهٔ کلیدی این دعوت، فعل تازه‌ای است که در همین بخش می‌بینی و معنایش را می‌آموزی.\nどうぞ はいってください。\nعبارت کلیدی: はいって',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'شکل اصلی واژه',
          bodyFa:
            'این واژه یک فعل است و شکل اصلی‌اش «はいる» است. یامادا در دعوتش شکل دیگری از همین فعل را به‌کار می‌برد که بعداً می‌آموزی؛ فعلاً آن را با «はい» (بله) اشتباه نگیر.\nはいる\nعبارت کلیدی: はいる',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-hairu',
          wordId: 'voc-hairu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ocha',
          wordId: 'voc-ocha',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-06-vocab-hairu-m1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02a-06-vocab-hairu-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'تعارف چای',
          bodyFa:
            'راج داخل خانه شده و کنار میز نشسته است. یامادا چای را جلوی او می‌گذارد و با یک جملهٔ کوتاه تعارف می‌کند. واژهٔ کلیدی همان نوشیدنی است که در این بخش دیدی.\nおちゃです。どうぞ。\nعبارت کلیدی: おちゃ',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02a-06-vocab-hairu-c1'],
        },
        {
          kind: 'scene',
          id: 'sc-c1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ おちゃです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-06-vocab-hairu-b1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02a-06-vocab-hairu-b2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-06-vocab-hairu-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: دعوت به داخل و چای',
          itemsFa: [
            '«はいる» فعل «وارد شدن» است؛ فعلاً آن را در شکل «はいる» می‌شناسی و در دعوتِ یامادا در شکل «はいって» می‌بینی.',
            '«おちゃ» یعنی چای؛ یامادا هنگام تعارف می‌گوید «おちゃです。» یعنی «چای است».',
            'برای گفتن «چایِ راج» صاحب اول می‌آید: «ラジさんの おちゃ».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-07-vocab-dare',
      type: 'vocab',
      titleFa: 'پرسش دربارهٔ شخصِ عکس',
      objectiveFa:
        'با واژهٔ «だれ» دربارهٔ شخصِ یک عکس می‌پرسد و در جملهٔ کوتاه با نشانِ پیوند، واژهٔ «しゃしん» را به‌کار می‌برد.',
      core: true,
      order: 7,
      prerequisites: ['stn-l02a-06-vocab-hairu'],
      lineRefs: ['s-n5-lesson-02-l12'],
      objectiveCode: 'OBJ-N5-LESSON-02-7',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-07-vocab-dare:encounter',
        'n5-lesson-02:stn-l02a-07-vocab-dare:meaning',
        'n5-lesson-02:stn-l02a-07-vocab-dare:meaning',
        'n5-lesson-02:stn-l02a-07-vocab-dare:situation',
        'n5-lesson-02:stn-l02a-07-vocab-dare:register',
        'n5-lesson-02:stn-l02a-07-vocab-dare:build',
        'n5-lesson-02:stn-l02a-07-vocab-dare:build',
        'n5-lesson-02:stn-l02a-07-vocab-dare:exit',
      ],
      estMinutes: 6,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'پرسش آخرِ راج',
          bodyFa:
            'راج چای را گرفته و به عکسِ قدیمیِ خانوادهٔ یامادا روی میز نگاه می‌کند. او در عکس یک نفر را نمی‌شناسد و به همان نفر اشاره می‌کند؛ می‌خواهد بپرسد آن شخص کیست.\nこのひとは だれですか。\nعبارت کلیدی: だれ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-dare',
          wordId: 'voc-dare',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-shashin',
          wordId: 'voc-shashin',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-07-vocab-dare-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'やまださんは ＿＿ ですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02a-07-vocab-dare-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'عکس روی میز',
          bodyFa:
            'روی میز خانهٔ یامادا، جلوی راج، عکسِ قدیمیِ خانوادهٔ یامادا است. در ژاپنی اول صاحبِ عکس می‌آید و بعد واژهٔ «عکس»؛ این جمله یعنی «این عکسِ یامادا است».\nやまださんの しゃしんです。\nعبارت کلیدی: しゃしん',
        },
        {
          kind: 'scene',
          id: 'sc-r1',
          titleFa: 'پرسش مؤدبانه از شخص',
          bodyFa:
            'بین همکاران و دوستان از «だれ» استفاده می‌شود. در فصل قبل «あのかたは どなたですか。» را دیدی که مؤدبانه‌تر است؛ برای کسی که با او رسمی حرف می‌زنی «どなたですか。» مناسب‌تر است.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-07-vocab-dare-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'ラジさんの ＿＿ です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02a-07-vocab-dare-b2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-07-vocab-dare-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: پرسش «چه کسی» و عکس',
          itemsFa: [
            '«だれ» واژهٔ پرسش «چه کسی» است و پیش از «ですか» می‌آید: «ラジさんは だれですか。» یعنی «کدام‌یک راج است؟»',
            '«しゃしん» یعنی عکس؛ برای گفتن «عکسِ راج» اول صاحب می‌آید: «ラジさんの しゃしん».',
            'بین همکاران و دوستان «だれ» طبیعی است؛ برای مؤدبانه‌تر بودن «どなたですか。» را به‌کار ببر.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-08-vocab-kasa',
      type: 'vocab',
      titleFa: 'چترِ خانه و کیفِ مهمان',
      objectiveFa:
        'در جملهٔ کوتاهِ مالکیت، «かさ» و «かばん» را به‌کار می‌برد و این دو واژهٔ هم‌آغاز را از هم جدا می‌کند.',
      core: true,
      order: 8,
      prerequisites: ['stn-l02a-07-vocab-dare'],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-8',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-08-vocab-kasa:encounter',
        'n5-lesson-02:stn-l02a-08-vocab-kasa:meaning',
        'n5-lesson-02:stn-l02a-08-vocab-kasa:meaning',
        'n5-lesson-02:stn-l02a-08-vocab-kasa:situation',
        'n5-lesson-02:stn-l02a-08-vocab-kasa:collocation',
        'n5-lesson-02:stn-l02a-08-vocab-kasa:build',
        'n5-lesson-02:stn-l02a-08-vocab-kasa:build',
        'n5-lesson-02:stn-l02a-08-vocab-kasa:exit',
      ],
      estMinutes: 6,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'کیفِ مهمان',
          bodyFa:
            'راج مدارک را در کیفش آورده بود. حالا مدارک روی میز است و کیفِ راج روی صندلیِ کنارِ اوست. یامادا به کیف اشاره می‌کند و می‌پرسد آیا آن کیف مالِ راج است.\nラジさんの かばんですか。\nعبارت کلیدی: かばん',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kasa',
          wordId: 'voc-kasa',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kaban',
          wordId: 'voc-kaban',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-08-vocab-kasa-m1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02a-08-vocab-kasa-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'わたしの ＿＿ です。',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'مدارک روی میز، کیف و چتر',
          bodyFa:
            'یامادا مدارکِ کارِ فردا را روی میز می‌گذارد. کنار آن‌ها کیف و چتر دیده می‌شود. راج به مدارک اشاره می‌کند.\nこれ、あしたの しごとの しりょうです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02a-08-vocab-kasa-c1'],
        },
        {
          kind: 'scene',
          id: 'sc-c1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'やまださんの ＿＿ ですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-08-vocab-kasa-b1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02a-08-vocab-kasa-b2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-08-vocab-kasa-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: چتر و کیف با نشانِ پیوند',
          itemsFa: [
            '«かさ» یعنی چتر و «かばん» یعنی کیف؛ خوانش‌شان را جدا یاد بگیر.',
            'برای گفتن «چترِ یامادا» صاحب اول می‌آید: «やまださんの かさ»؛ برای «کیفِ من» می‌گویی «わたしの かばん».',
            'با «では ありません» رد می‌کنی: «わたしの かばんでは ありません。» یعنی «کیفِ من نیست».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-09-vocab-zasshi',
      type: 'vocab',
      titleFa: 'مجله و روزنامه',
      objectiveFa:
        'در جملهٔ کوتاه، «ざっし» و «しんぶん» را به‌کار می‌برد و مجله را از روزنامه و مدارکِ کار جدا می‌کند.',
      core: true,
      order: 9,
      prerequisites: ['stn-l02a-08-vocab-kasa'],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-9',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-09-vocab-zasshi:encounter',
        'n5-lesson-02:stn-l02a-09-vocab-zasshi:meaning',
        'n5-lesson-02:stn-l02a-09-vocab-zasshi:meaning',
        'n5-lesson-02:stn-l02a-09-vocab-zasshi:situation',
        'n5-lesson-02:stn-l02a-09-vocab-zasshi:build',
        'n5-lesson-02:stn-l02a-09-vocab-zasshi:build',
        'n5-lesson-02:stn-l02a-09-vocab-zasshi:exit',
      ],
      estMinutes: 5,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'چیزهای روی میز',
          bodyFa:
            'مدارکِ کار، که راج در کیفش آورده بود، حالا روی میزِ یامادا است. کنار مدارک یک مجلهٔ رنگی و روزنامهٔ امروز دیده می‌شود. نامِ ژاپنی این دو چیزِ چاپی، موضوع این بخش است.\nこれ、あしたの しごとの しりょうです。',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-zasshi',
          wordId: 'voc-zasshi',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-shimbun',
          wordId: 'voc-shimbun',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-09-vocab-zasshi-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02a-09-vocab-zasshi-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'نشریهٔ روزانه و ماهانه',
          bodyFa:
            'روزنامه معمولاً هر روز چاپ می‌شود و خبرهای تازه دارد. مجله معمولاً هفتگی یا ماهانه است و تصویرهای رنگی بیشتری دارد. هر دو را روی میز خانه، در کیوسک و در قطار می‌بینی.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-09-vocab-zasshi-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'わたしの ＿＿ です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02a-09-vocab-zasshi-b2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-09-vocab-zasshi-x1'],
        },
        {
          kind: 'scene',
          id: 'sc-x1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'やまださん： ＿＿ では ありません。 しんぶんです。',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: مجله و روزنامه',
          itemsFa: [
            '«ざっし» یعنی مجله؛ نشریه‌ای رنگی که معمولاً هفتگی یا ماهانه چاپ می‌شود.',
            '«しんぶん» یعنی روزنامه؛ هر روز چاپ می‌شود و خبرهای تازه دارد.',
            'هر دو اسم‌اند و مثل بقیهٔ اسم‌ها با «です» می‌آیند: «わたしの ざっしです。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-10-vocab-drinks',
      type: 'vocab',
      titleFa: 'آب، چای سیاه و آب‌میوه',
      objectiveFa:
        'در جملهٔ کوتاه، نوشیدنی‌های «みず»، «こうちゃ» و «ジュース» را نام می‌برد و چای سیاه را از چایِ سبز جدا می‌کند.',
      core: true,
      order: 10,
      prerequisites: ['stn-l02a-09-vocab-zasshi'],
      lineRefs: ['s-n5-lesson-02-l10'],
      objectiveCode: 'OBJ-N5-LESSON-02-10',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-10-vocab-drinks:encounter',
        'n5-lesson-02:stn-l02a-10-vocab-drinks:meaning',
        'n5-lesson-02:stn-l02a-10-vocab-drinks:meaning',
        'n5-lesson-02:stn-l02a-10-vocab-drinks:situation',
        'n5-lesson-02:stn-l02a-10-vocab-drinks:build',
        'n5-lesson-02:stn-l02a-10-vocab-drinks:build',
        'n5-lesson-02:stn-l02a-10-vocab-drinks:exit',
      ],
      estMinutes: 5,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'نوشیدنی‌های روی میز',
          bodyFa:
            'یامادا چای را تعارف می‌کند. روی میزِ او نوشیدنی‌های دیگری هم دیده می‌شود: آب، چای سیاه و آب‌میوه. نام ژاپنی این سه را یاد می‌گیری و «چای سیاه» را از «چای» جدا می‌کنی.\nおちゃです。どうぞ。\nعبارت کلیدی: おちゃ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-mizu',
          wordId: 'voc-mizu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-koocha',
          wordId: 'voc-koocha',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-juusu',
          wordId: 'voc-juusu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-10-vocab-drinks-m1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02a-10-vocab-drinks-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ です。',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'چایِ سبز، چایِ سیاه و دو نوشیدنیِ دیگر',
          bodyFa:
            '«おちゃ» که یامادا تعارف کرد، معمولاً چایِ سبز ژاپنی است و حرفِ نخستش نشانهٔ ادب است. «こうちゃ» چای سیاه است و با برگ‌های تخمیرشده دم می‌شود. «みず» آب است و «ジュース» با کاتاکانا نوشته می‌شود.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-10-vocab-drinks-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'ラジさんの ＿＿ ですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02a-10-vocab-drinks-b2'],
        },
        {
          kind: 'scene',
          id: 'sc-b2',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'ラジさん： ジュースですか。 やまださん： いいえ、 ＿＿ です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-10-vocab-drinks-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: سه نوشیدنی',
          itemsFa: [
            '«みず» یعنی آب؛ مایعِ بی‌رنگ و بی‌مزه.',
            '«こうちゃ» یعنی چای سیاه و با «おちゃ» که معمولاً چای سبز است فرق دارد.',
            '«ジュース» یعنی آب‌میوه؛ وام‌واژه‌ای که با کاتاکانا نوشته می‌شود.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-11-grammar-kono',
      type: 'grammar',
      titleFa: 'اشاره با نامِ چیز',
      objectiveFa:
        'با یکی از سه اشاره‌گر پیش از نام چیز، بر اساس فاصلهٔ آن چیز از او اشاره می‌کند و با اشاره‌گرِ پرسش می‌پرسد کدام است.',
      core: true,
      order: 11,
      prerequisites: ['stn-l02a-10-vocab-drinks', 'stn-l02a-07-vocab-dare'],
      lineRefs: ['s-n5-lesson-02-l12'],
      objectiveCode: 'OBJ-N5-LESSON-02-11',
      teachesConcepts: [
        'gr-kono-sono-ano',
        'n5-lesson-02:stn-l02a-11-grammar-kono:notice',
        'n5-lesson-02:stn-l02a-11-grammar-kono:function',
        'n5-lesson-02:stn-l02a-11-grammar-kono:function',
        'n5-lesson-02:stn-l02a-11-grammar-kono:form',
        'n5-lesson-02:stn-l02a-11-grammar-kono:examples',
        'n5-lesson-02:stn-l02a-11-grammar-kono:contrast',
        'n5-lesson-02:stn-l02a-11-grammar-kono:build',
        'n5-lesson-02:stn-l02a-11-grammar-kono:build',
        'n5-lesson-02:stn-l02a-11-grammar-kono:exit',
      ],
      estMinutes: 7,
      estLoad: 'medium',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'rule-card',
          id: 'rc-k0',
          patternJa: 'このひとは だれですか。',
          titleFa: 'آخرین پرسش راج',
          bodyFa:
            'راج به عکسی روی میز نگاه می‌کند، به یکی از افرادش اشاره می‌کند و می‌پرسد چه کسی است. به بخش رنگی توجه کن.\nこのひとは だれですか。',
        },
        {
          kind: 'rule-card',
          id: 'rc-k1',
          patternJa: 'このひと ・ そのひと ・ あのひと ・ どのひと',
          titleFa: 'پیش از نام، یک اشاره‌گر',
          bodyFa:
            'وقتی نام چیزی یا کسی را می‌دانی و می‌خواهی بگویی «این …» یا «آن …»، پیش از نامش یک اشاره‌گر می‌گذاری. کدام اشاره‌گر؟ به فاصلهٔ آن چیز از تو و از شنونده بستگی دارد.\nこのひと ・ そのひと ・ あのひと ・ どのひと',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k2',
          exerciseIds: ['ex-stn-l02a-11-grammar-kono-k2'],
        },
        {
          kind: 'rule-card',
          id: 'rc-k3',
          patternJa: 'このひと ・ そのひと ・ あのひと ・ どのひと',
          titleFa: 'اشاره‌گرها و فاصله‌ها',
          bodyFa:
            'به جدول نگاه کن: هر اشاره‌گر پیش از نام یک چیز یا شخص می‌نشیند. انتخابت با فاصلهٔ آن چیز از گوینده و شنونده تعیین می‌شود؛ برای «کدام …؟» هم نام چیز را می‌آوری.',
          structureTable: {
            headers: ['اشاره‌گر', 'فاصله', 'مثال'],
            rows: [
              ['この', 'نزدیک گوینده', 'このかさ'],
              ['その', 'نزدیک شنونده', 'そのかさ'],
              ['あの', 'دور از گوینده و شنونده', 'あのかさ'],
              ['どの', 'پرسشِ «کدام …؟»', 'どのしんぶんですか。'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'example-set',
          id: 'ex-k4',
          examples: [
            {
              id: 'k4-e0',
              role: 'anchor',
              ja: 'このひとは だれですか。',
              reading: 'このひとは だれですか。',
              fa: 'این شخص کیست؟',
            },
            {
              id: 'k4-e1',
              role: 'near',
              ja: 'このひとは ラジさんです。',
              reading: 'このひとは ラジさんです。',
              fa: 'این شخص راج است.',
            },
            {
              id: 'k4-e2',
              role: 'varied',
              ja: 'そのひとは ラジさんです。',
              reading: 'そのひとは ラジさんです。',
              fa: 'آن شخصِ نزدیک تو، راج است.',
            },
            {
              id: 'k4-e3',
              role: 'faded',
              ja: '＿＿ ひとは ラジさんです。',
              reading: '＿＿ ひとは ラジさんです。',
              fa: 'آن شخصِ نزدیک تو، راج است.',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k5',
          exerciseIds: ['ex-stn-l02a-11-grammar-kono-k5'],
        },
        {
          kind: 'scene',
          id: 'sc-k5',
          titleFa: 'دو خطای رایج',
          bodyFa:
            '«どの» تنها نمی‌ماند و پیش از اسم می‌آید: «どの ですか。» نادرست است؛ «どのしんぶんですか。» درست است. فاصله را بسنج: عکس در دست خودت است، پس «このしゃしん» درست است؛ اگر عکس نزدیک شنونده باشد، «そのしゃしん» درست می‌شود.\n＿＿ わたしの かばんです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-11-grammar-kono-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ ですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02a-11-grammar-kono-b2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-11-grammar-kono-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: اشاره با نام چیز',
          itemsFa: [
            '«この» برای چیزی نزدیک خودت، «その» برای چیزی نزدیک شنونده و «あの» برای چیزی دور از هر دو.',
            'این اشاره‌گرها پیش از نام چیز یا شخص می‌آیند و در این فصل با نام می‌مانند.',
            'برای پرسیدن «کدام …؟»، «どの» را با همان نام بیاور: «どのしんぶんですか。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-12-invite',
      type: 'expression',
      titleFa: 'بفرمایید داخل، بفرمایید',
      objectiveFa: 'دو عبارت «بفرمایید داخل» و «بفرمایید» را هنگام فراخواندن مهمان به ورود و تعارف چیزی به‌کار می‌برد.',
      core: true,
      order: 12,
      prerequisites: ['stn-l02a-11-grammar-kono', 'stn-l02a-06-vocab-hairu'],
      lineRefs: ['s-n5-lesson-02-l8', 's-n5-lesson-02-l10'],
      objectiveCode: 'OBJ-N5-LESSON-02-12',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-12-invite:encounter',
        'n5-lesson-02:stn-l02a-12-invite:encounter',
        'n5-lesson-02:stn-l02a-12-invite:meaning',
        'n5-lesson-02:stn-l02a-12-invite:situation',
        'n5-lesson-02:stn-l02a-12-invite:register',
        'n5-lesson-02:stn-l02a-12-invite:build',
        'n5-lesson-02:stn-l02a-12-invite:exit',
      ],
      estMinutes: 5,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'یامادا در را باز نگه داشته',
          bodyFa:
            'به آغاز مکالمه نگاه کن: راج هنوز پشت در است و یامادا در را برایش باز نگه داشته است. این جمله را برای فراخواندن او به داخل می‌گوید. کل جمله را یک‌جا به یاد بسپار.\nどうぞ はいってください。\nعبارت کلیدی: どうぞ はいってください',
        },
        {
          kind: 'scene',
          id: 'sc-e1',
          titleFa: 'چای تعارف می‌شود',
          bodyFa:
            'راج داخل خانه است و یامادا چای را جلویش می‌گذارد. این بار فقط «どうぞ。» را می‌گوید: کوتاه و مؤدبانه، یعنی «بفرمایید». همان واژهٔ آغازِ جملهٔ دعوت است.\nおちゃです。どうぞ。\nعبارت کلیدی: どうぞ',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-12-invite-m1'],
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-doozo-haitte',
          expressionId: 'chrk-doozo-haitte',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-doozo',
          expressionId: 'chrk-doozo',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-s1',
          exerciseIds: ['ex-stn-l02a-12-invite-s1'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'みずです。 ＿＿',
        },
        {
          kind: 'scene',
          id: 'sc-r1',
          titleFa: 'مؤدبانه، از سوی میزبان',
          bodyFa:
            'هر دو جمله مؤدبانه‌اند، اما گوینده‌هایشان فرق دارند: «どうぞ はいってください。» را میزبان می‌گوید و مهمان در پاسخ «おじゃまします。» را می‌گوید. در پاسخ به تعارف چیزی هم مهمان سپاس می‌گوید؛ آن عبارت را بعدتر یاد می‌گیری.\nどうぞ はいってください。 → おじゃまします。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-12-invite-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'キムさん： ＿＿ ラジさん： おじゃまします。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-12-invite-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: دعوت و تعارف',
          itemsFa: [
            'میزبان پشت در «どうぞ はいってください。» را می‌گوید و یعنی «بفرمایید داخل».',
            '«どうぞ。» کوتاه است و میزبان هنگام تعارف چیزی آن را می‌گوید: «بفرمایید».',
            'مهمان در پاسخ به دعوت به داخل «おじゃまします。» را می‌گوید.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-13-grammar-kore',
      type: 'grammar',
      titleFa: 'سه اشاره‌گرِ تنها',
      objectiveFa:
        'با یکی از سه اشاره‌گرِ تنها بر اساس فاصله به چیزی اشاره می‌کند و با اشاره‌گرِ پرسشی می‌پرسد کدام‌یک است.',
      core: true,
      order: 13,
      prerequisites: ['stn-l02a-12-invite'],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-13',
      teachesConcepts: [
        'gr-kore-sore-are',
        'n5-lesson-02:stn-l02a-13-grammar-kore:notice',
        'n5-lesson-02:stn-l02a-13-grammar-kore:function',
        'n5-lesson-02:stn-l02a-13-grammar-kore:function',
        'n5-lesson-02:stn-l02a-13-grammar-kore:form',
        'n5-lesson-02:stn-l02a-13-grammar-kore:examples',
        'n5-lesson-02:stn-l02a-13-grammar-kore:contrast',
        'n5-lesson-02:stn-l02a-13-grammar-kore:build',
        'n5-lesson-02:stn-l02a-13-grammar-kore:build',
        'n5-lesson-02:stn-l02a-13-grammar-kore:exit',
      ],
      estMinutes: 7,
      estLoad: 'medium',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'rule-card',
          id: 'rc-k0',
          patternJa: 'これ、あしたの しごとの しりょうです。',
          titleFa: 'برگه‌هایی در دست راج',
          bodyFa:
            'راج برگه‌ها را به یامادا می‌دهد و پیش از آنکه بگوید آن‌ها چیست، با یک واژه به آن‌ها اشاره می‌کند. به بخش رنگی توجه کن.\nこれ、あしたの しごとの しりょうです。',
        },
        {
          kind: 'rule-card',
          id: 'rc-k1',
          patternJa: 'これ／それ／あれ ・ どれ',
          titleFa: 'اشاره بدون نام',
          bodyFa:
            'وقتی می‌خواهی به چیزی اشاره کنی و نامش را همان لحظه نمی‌گویی، از یکی از سه اشاره‌گرِ تنها استفاده می‌کنی. انتخاب آن، مثل پیش، به فاصلهٔ چیز از تو و شنونده بستگی دارد.\nこれ／それ／あれ ・ どれ',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k2',
          exerciseIds: ['ex-stn-l02a-13-grammar-kore-k2'],
        },
        {
          kind: 'rule-card',
          id: 'rc-k3',
          patternJa: 'これ／それ／あれ ・ どれ',
          titleFa: 'اشاره‌گرهای تنها و فاصله‌ها',
          bodyFa:
            'این سه اشاره‌گر تنها می‌آیند و پس از آن‌ها نام چیز نمی‌آید. برای پرسیدن «کدام‌یک؟»، نام چیز را با «は» اول می‌آوری و در پایان «どれ» را می‌پرسی.',
          structureTable: {
            headers: ['اشاره‌گر', 'فاصله', 'مثال'],
            rows: [
              ['これ', 'نزدیک گوینده', 'これは しんぶんです。'],
              ['それ', 'نزدیک شنونده', 'それは ざっしです。'],
              ['あれ', 'دور از گوینده و شنونده', 'あれは こうちゃです。'],
              ['どれ', 'پرسشِ «کدام‌یک؟»', 'みずは どれですか。'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'example-set',
          id: 'ex-k4',
          examples: [
            {
              id: 'k4-e0',
              role: 'anchor',
              ja: 'これ、あしたの しごとの しりょうです。',
              reading: 'これ、あしたの しごとの しりょうです。',
              fa: 'این، مدارکِ کارِ فرداست.',
            },
            {
              id: 'k4-e1',
              role: 'near',
              ja: 'これ、しごとの しりょうです。',
              reading: 'これ、しごとの しりょうです。',
              fa: 'این، مدارکِ کار است.',
            },
            {
              id: 'k4-e2',
              role: 'varied',
              ja: 'それ、しごとの しりょうです。',
              reading: 'それ、しごとの しりょうです。',
              fa: 'آنِ نزدیک تو، مدارکِ کار است.',
            },
            {
              id: 'k4-e3',
              role: 'faded',
              ja: '＿＿、しごとの しりょうです。',
              reading: '＿＿、しごとの しりょうです。',
              fa: 'آنِ نزدیک تو، مدارکِ کار است.',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k5',
          exerciseIds: ['ex-stn-l02a-13-grammar-kore-k5'],
        },
        {
          kind: 'scene',
          id: 'sc-k5',
          titleFa: 'دو خطای رایج',
          bodyFa:
            '«これ» تنها می‌آید و پیش از اسم نمی‌نشیند: «これみずは わたしの みずです。» نادرست است. با اسم می‌گویی «このみずは わたしの みずです。» و بدون اسم «これは わたしの みずです。» «あれ» مالِ چیزی دور از هر دو نفر است.\n＿＿ は ラジさんの しゃしんですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-13-grammar-kore-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ は かばんですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02a-13-grammar-kore-b2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-13-grammar-kore-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: اشاره‌گرهای تنها',
          itemsFa: [
            '«これ» نزدیک خودت، «それ» نزدیک شنونده، «あれ» دور از هر دو؛ هر سه تنها می‌آیند.',
            'اگر نام چیز را بگویی، از «この／その／あの» پیش از نام استفاده کن: «このかさ»، نه «これかさ».',
            'برای «کدام‌یک؟» نام چیز را با «は» اول بیاور و «どれ» را در پایان بپرس.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-14-thanks',
      type: 'expression',
      titleFa: 'سپاسگزاری و پیش از خوردن',
      objectiveFa:
        'دو عبارت سپاسگزاری و سپاسِ پیش از خوردن را در جای درست، پس از گرفتن چیزی و پیش از خوردن یا نوشیدن، به‌کار می‌برد.',
      core: true,
      order: 14,
      prerequisites: ['stn-l02a-13-grammar-kore'],
      lineRefs: ['s-n5-lesson-02-l6', 's-n5-lesson-02-l11'],
      objectiveCode: 'OBJ-N5-LESSON-02-14',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-14-thanks:encounter',
        'n5-lesson-02:stn-l02a-14-thanks:encounter',
        'n5-lesson-02:stn-l02a-14-thanks:meaning',
        'n5-lesson-02:stn-l02a-14-thanks:situation',
        'n5-lesson-02:stn-l02a-14-thanks:register',
        'n5-lesson-02:stn-l02a-14-thanks:register',
        'n5-lesson-02:stn-l02a-14-thanks:build',
        'n5-lesson-02:stn-l02a-14-thanks:exit',
      ],
      estMinutes: 6,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-e0',
          titleFa: 'یامادا مدارک را می‌گیرد',
          bodyFa:
            'راج مدارک را به یامادا می‌دهد و یامادا همان لحظه، پیش از هر چیز دیگری، از او سپاسگزاری می‌کند. این عبارت را یک‌جا به یاد بسپار.\nああ、ありがとうございます。\nعبارت کلیدی: ありがとうございます',
        },
        {
          kind: 'scene',
          id: 'sc-e1',
          titleFa: 'پیش از نوشیدن چای',
          bodyFa:
            'راج چای را گرفته و لیوان را به سمت لب می‌برد. در همین لحظه، پیش از نخستین جرعه، این عبارت را می‌گوید؛ می‌توان آن را «با اجازه» دانست.\nいただきます。\nعبارت کلیدی: いただきます',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02a-14-thanks-m1'],
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-arigatou-gozaimasu',
          expressionId: 'chrk-arigatou-gozaimasu',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-itadakimasu',
          expressionId: 'chrk-itadakimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-s1',
          exerciseIds: ['ex-stn-l02a-14-thanks-s1'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'ラジさん： ＿＿ キムさん： いいえ。',
        },
        {
          kind: 'scene',
          id: 'sc-r1',
          titleFa: 'سپاس و پاسخ آن',
          bodyFa:
            'هر دو عبارت مؤدبانه‌اند. در پاسخ به «ありがとうございます。» شنونده «いいえ。» می‌گوید، یعنی «خواهش می‌کنم»؛ «いただきます。» پاسخ نمی‌خواهد و گاهی میزبان «どうぞ。» را تکرار می‌کند.\nありがとうございます。 → いいえ。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-r2',
          exerciseIds: ['ex-stn-l02a-14-thanks-r2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-14-thanks-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'キムさん： ジュースです。どうぞ。 ラジさん： ありがとうございます。 ＿＿',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-14-thanks-x1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: سپاس و پیش از خوردن',
          itemsFa: [
            '«ありがとうございます。» را وقتی چیزی به تو می‌دهند یا برایت کاری می‌کنند می‌گویی.',
            '«いただきます。» را درست پیش از خوردن یا نوشیدن می‌گویی.',
            'در این فصل، در پاسخ به سپاسگزاری «いいえ。» می‌گویی؛ «いただきます。» پاسخ نمی‌خواهد.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-15-practice',
      type: 'practice',
      titleFa: 'تمرین: اشاره‌گرها و عبارت‌های مؤدبانه',
      objectiveFa:
        'با اشاره‌گرها، نامِ چیزها و عبارت‌های مؤدبانه در جمله‌های تازه جمله می‌سازد و گزینهٔ درست را انتخاب می‌کند.',
      core: true,
      order: 15,
      prerequisites: ['stn-l02a-14-thanks'],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-15',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-15-practice:scene',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:item',
        'n5-lesson-02:stn-l02a-15-practice:wrap',
      ],
      estMinutes: 11,
      estLoad: 'heavy',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-p0',
          titleFa: 'در خانهٔ یامادا، با اشاره‌گرها',
          bodyFa:
            'امشب مهمانِ خانهٔ یامادا هستی و مدارکِ کارِ فردا را آورده‌ای. روی میزش کیف، چتر، مجله، روزنامه، آب، چای و عکسی است. سپس دربارهٔ شخصِ عکس می‌پرسی. گاهی نقش مهمان را داری و گاهی میزبان.\nこれ、あしたの しごとの しりょうです。\nعبارت کلیدی: この',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p1',
          exerciseIds: ['ex-stn-l02a-15-practice-p1'],
        },
        {
          kind: 'scene',
          id: 'sc-p1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ かさは わたしの かさです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p2',
          exerciseIds: ['ex-stn-l02a-15-practice-p2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p3',
          exerciseIds: ['ex-stn-l02a-15-practice-p3'],
        },
        {
          kind: 'scene',
          id: 'sc-p3',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'あれは ＿＿ です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p4',
          exerciseIds: ['ex-stn-l02a-15-practice-p4'],
        },
        {
          kind: 'scene',
          id: 'sc-p4',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'おちゃは ＿＿ ですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p5',
          exerciseIds: ['ex-stn-l02a-15-practice-p5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p6',
          exerciseIds: ['ex-stn-l02a-15-practice-p6'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p7',
          exerciseIds: ['ex-stn-l02a-15-practice-p7'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p8',
          exerciseIds: ['ex-stn-l02a-15-practice-p8'],
        },
        {
          kind: 'scene',
          id: 'sc-p8',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'どうぞ ＿＿',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p9',
          exerciseIds: ['ex-stn-l02a-15-practice-p9'],
        },
        {
          kind: 'scene',
          id: 'sc-p9',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ は わたしの みずです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p10',
          exerciseIds: ['ex-stn-l02a-15-practice-p10'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p11',
          exerciseIds: ['ex-stn-l02a-15-practice-p11'],
        },
        {
          kind: 'scene',
          id: 'sc-p11',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ せんせいは どなたですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p12',
          exerciseIds: ['ex-stn-l02a-15-practice-p12'],
        },
        {
          kind: 'scene',
          id: 'sc-p12',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ は やまださんの しゃしんですか。',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-p13',
          titleFa: 'جمع‌بندی',
          itemsFa: [
            'نزدیک خودت: «この» پیش از اسم یا «これ» تنها؛ نزدیک شنونده: «その» یا «それ»؛ دور از هر دو: «あの» یا «あれ».',
            'پرسش «کدام …؟» با اسم «どの» و «کدام‌یک؟» بدون اسم «どれ»؛ «چه کسی» با «だれ».',
            'پشت درِ بسته: «ごめんください。» هنگام وارد شدن: «おじゃまします。» هنگام گرفتن چیز: «ありがとうございます。» پیش از خوردن: «いただきます。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-16-transfer',
      type: 'structure',
      titleFa: 'روز بعد در دفتر کار',
      objectiveFa:
        'روز بعد در دفتر کار، با کیم‌سان، با اشاره‌گرهای سه‌گانه و یک عبارت مؤدبانه جمله می‌سازد و گزینهٔ درست را انتخاب می‌کند.',
      core: true,
      order: 16,
      prerequisites: ['stn-l02a-15-practice'],
      lineRefs: ['s-n5-lesson-02-l3'],
      objectiveCode: 'OBJ-N5-LESSON-02-16',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-16-transfer:scene',
        'n5-lesson-02:stn-l02a-16-transfer:pattern',
        'n5-lesson-02:stn-l02a-16-transfer:build',
        'n5-lesson-02:stn-l02a-16-transfer:item',
        'n5-lesson-02:stn-l02a-16-transfer:item',
        'n5-lesson-02:stn-l02a-16-transfer:exit',
      ],
      estMinutes: 5,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'rule-card',
          id: 'rc-r0',
          patternJa: 'こんにちは、おなじ かいしゃの ラジです。',
          titleFa: 'روز بعد در دفتر کار',
          bodyFa:
            'روز بعد، در دفتر کار. راج دیروز، پیش از درِ خانهٔ یامادا، همین جمله را گفت. کیم‌سان، مثل راج، از همان شرکت است و کنار میزت ایستاده. روی میز کیف، چتر، مجله و مدارک است.\nこんにちは、おなじ かいしゃの ラジです。',
        },
        {
          kind: 'rule-card',
          id: 'rc-r1',
          patternJa: 'このかさ / これ',
          titleFa: 'جدول اشاره‌گرها',
          bodyFa:
            'جدول اشاره‌گرها را یک بار مرور کن؛ چیز تازه‌ای در آن نیست. برای پرسش «کدام …؟» پیش از اسم «どの» می‌آید و برای «کدام‌یک؟» تنها «どれ».',
          structureTable: {
            headers: ['فاصله', 'همراهِ اسم', 'تنها'],
            rows: [
              ['نزدیک گوینده', 'この', 'これ'],
              ['نزدیک شنونده', 'その', 'それ'],
              ['دور از هر دو', 'あの', 'あれ'],
              ['پرسش «کدام …؟» و «کدام‌یک؟»', 'どの', 'どれ'],
            ],
          },
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02a-16-transfer-b1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02a-16-transfer-b2'],
        },
        {
          kind: 'scene',
          id: 'sc-b2',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ は わたしの かばんです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b3',
          exerciseIds: ['ex-stn-l02a-16-transfer-b3'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-16-transfer-x1'],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02a-17-opt-review',
      type: 'review',
      titleFa: 'مرور اختیاری: یک بار دیگر',
      objectiveFa: 'اشاره‌گرها، نامِ چیزها و عبارت‌های مؤدبانه را در جمله‌های تازه یک بار دیگر به‌کار می‌برد.',
      core: false,
      order: 17,
      prerequisites: ['stn-l02a-16-transfer'],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-17',
      teachesConcepts: [
        'n5-lesson-02:stn-l02a-17-opt-review:scene',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:item',
        'n5-lesson-02:stn-l02a-17-opt-review:exit',
      ],
      estMinutes: 10,
      estLoad: 'medium',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-v0',
          titleFa: 'مرور اختیاری: یک بار دیگر',
          bodyFa:
            'یک بار دیگر، در دفتر کار با کیم‌سان: چند جمله دربارهٔ چیزهای میز و چند عبارت مؤدبانه. این بخش اختیاری است؛ اگر می‌خواهی، همراهش قدم بزن.\nキムさんは おなじ かいしゃの ひとです。\nعبارت کلیدی: おなじ かいしゃの',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v1',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v1'],
        },
        {
          kind: 'scene',
          id: 'sc-v1',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'キムさんの おちゃは ＿＿ です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v2',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v3',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v3'],
        },
        {
          kind: 'scene',
          id: 'sc-v3',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ かさですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v4',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v4'],
        },
        {
          kind: 'scene',
          id: 'sc-v4',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'これは ＿＿ です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v5',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v6',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v6'],
        },
        {
          kind: 'scene',
          id: 'sc-v6',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: '＿＿ 、これ、わたしの かばんです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v7',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v7'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v8',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v8'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v9',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v9'],
        },
        {
          kind: 'scene',
          id: 'sc-v9',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'キムさんも ＿＿ かいしゃの ひとです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v10',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v10'],
        },
        {
          kind: 'scene',
          id: 'sc-v10',
          titleFa: 'جملهٔ ناتمام',
          bodyFa: 'わたしの ＿＿ は これです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v11',
          exerciseIds: ['ex-stn-l02a-17-opt-review-v11'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x1',
          exerciseIds: ['ex-stn-l02a-17-opt-review-x1'],
        },
      ],
      fsrsItems: [],
    },
  ],
  exercises: {
    'ex-stn-l02a-01-anchor-a1': {
      id: 'ex-stn-l02a-01-anchor-a1',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-01-anchor:gist',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l1',
      difficulty: 1,
      promptFa: 'این گفت‌وگو دربارهٔ چیست؟',
      audioLineRef: 's-n5-lesson-02-l1',
      options: [
        {
          id: 'o1',
          label: 'یک همکار شب‌هنگام به خانهٔ همکارش می‌آید',
        },
        {
          id: 'o2',
          label: 'دو دانشجو در دانشگاه دربارهٔ درس حرف می‌زنند',
        },
        {
          id: 'o3',
          label: 'یک فروشنده در فروشگاه به مشتری جواب می‌دهد',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'چون راج و یامادا با هم مؤدبانه حرف می‌زنند، ممکن است دانشجو به نظر برسند؛ اما صحنه درِ یک خانه است و راج برگه‌های کار در دست دارد، نه کتاب.',
        o3: 'چون کسی پشت در ایستاده ممکن است فروشنده به ذهن بیاید؛ اما اینجا راج مهمان است و چیزی برای فروش ندارد.',
      },
      feedback: {
        f1Fa: 'صحنه را ببین: چه کسی پشت در ایستاده و در دستش چیست؟',
        f2HintFa: 'جملهٔ معرفی راج را پیدا کن: او خودش را نسبت به یامادا چگونه معرفی می‌کند؟',
        f3ExplainFa:
          'پاسخ: «یک همکار شب‌هنگام به خانهٔ همکارش می‌آید». راج شب با برگه‌های کار پشت در ایستاده و خودش را معرفی می‌کند. مثال: یامادا از پشت در می‌پرسد «はい。どなたですか。» یعنی «بله، شما کیستید؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-01-anchor-a2': {
      id: 'ex-stn-l02a-01-anchor-a2',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-01-anchor:gist',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'مکالمه را که دنبال کردی از نظر بگذران: راج چرا به خانهٔ یامادا آمده است؟',
      options: [
        {
          id: 'o1',
          label: 'برای رساندن مدارکِ کارِ فردا',
        },
        {
          id: 'o2',
          label: 'برای خوردن چای و گپ زدن',
        },
        {
          id: 'o3',
          label: 'برای دیدن عکسِ خانوادهٔ یامادا',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'چون یامادا چای تعارف می‌کند ممکن است به نظر برسد هدفِ آمدن همان بوده؛ اما راج اول می‌گوید چیزی برای کارِ فردا آورده و چای بعد از آن تعارف می‌شود.',
        o3: 'چون راج در پایان از یک عکس می‌پرسد ممکن است این به ذهن بیاید؛ اما پرسش دربارهٔ عکس پس از دادن مدارک و پس از تعارف چای می‌آید و دلیل آمدن نیست.',
      },
      feedback: {
        f1Fa: 'جملهٔ راج را پیدا کن: هنگام دادن چیزی به یامادا چه می‌گوید؟',
        f2HintFa: 'یامادا بلافاصله پس از گرفتن آن چیز چه واژه‌ای می‌گوید؟',
        f3ExplainFa:
          'پاسخ: «برای رساندن مدارکِ کارِ فردا». راج همان اول می‌گوید چیزی برای کارِ فردا آورده و پیش از چای آن را می‌دهد. مثال: یامادا سپاس می‌گوید و راج در پاسخ «いいえ。» می‌گوید، یعنی «خواهش می‌کنم».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-01-anchor-a4': {
      id: 'ex-stn-l02a-01-anchor-a4',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-01-anchor:verify',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l9',
      difficulty: 1,
      promptFa:
        'یامادا راج را به داخل دعوت کرده است. راج از کنار یامادا رد می‌شود و وارد خانه می‌شود. او در این لحظه چه می‌گوید؟',
      promptJa: 'おじゃまします。',
      audioLineRef: 's-n5-lesson-02-l9',
      options: [
        {
          id: 'o1',
          label: 'ببخشید که مزاحم می‌شوم',
        },
        {
          id: 'o2',
          label: 'بله، بفرمایید داخل',
        },
        {
          id: 'o3',
          label: 'خیلی ممنونم، لطف می‌کنید',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را میزبان می‌گوید، نه مهمان. راج مهمان است و تازه وارد خانه می‌شود؛ دعوت‌کردن کارِ یامادا بود.',
        o3: 'مهمان هنگام گرفتن چیزی از میزبان سپاس می‌گوید؛ اما راج هنوز چیزی نگرفته است و فقط وارد می‌شود.',
      },
      feedback: {
        f1Fa: 'به جای دو نفر نگاه کن: این جمله را چه کسی می‌گوید، مهمان یا میزبان؟',
        f2HintFa: 'وقتی وارد خانهٔ کسی می‌شوی، پیش از هر چیز دربارهٔ خودت چه می‌گویی؟',
        f3ExplainFa:
          'پاسخ: «ببخشید که مزاحم می‌شوم». راج مهمان است و هنگام وارد شدن از مزاحمت‌کردن عذرخواهی می‌کند. مثال: وقتی استادت در را باز کرده و تو را به اتاقش فرا می‌خواند، همین را در لحظهٔ ورود می‌گویی.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-01-anchor-a6': {
      id: 'ex-stn-l02a-01-anchor-a6',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-01-anchor:exit',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'ترتیب کارهایی که در این مکالمه می‌افتد کدام است؟',
      options: [
        {
          id: 'o1',
          label: 'زدن به در، دادن مدارک، دعوت به ورود، تعارف چای، پرسش دربارهٔ عکس',
        },
        {
          id: 'o2',
          label: 'زدن به در، تعارف چای، دادن مدارک، دعوت به ورود، پرسش دربارهٔ عکس',
        },
        {
          id: 'o3',
          label: 'زدن به در، دعوت به ورود، تعارف چای، دادن مدارک، پرسش دربارهٔ عکس',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'چون چای در خانه تعارف می‌شود، ممکن است به نظر برسد چای اول تعارف می‌شود؛ اما راج هنوز پشت در است و یامادا فقط پس از گرفتن مدارک او را به داخل دعوت می‌کند.',
        o3: 'ممکن است به نظر برسد یامادا اول مهمان را به داخل می‌برد و چای می‌دهد و بعد مدارک را می‌گیرد؛ اما راج همان اول، هنگام معرفی خودش، می‌گوید مدارک را آورده و پیش از چای آن‌ها را می‌دهد.',
      },
      feedback: {
        f1Fa: 'مکالمه را از اول مرور کن: هر کار در کدام جمله رخ می‌دهد؟',
        f2HintFa: 'کدام کارها فقط پشت در ممکن است و کدام کارها فقط کنار میز؟',
        f3ExplainFa:
          'پاسخ: «زدن به در، دادن مدارک، دعوت به ورود، تعارف چای، پرسش دربارهٔ عکس». مکالمه از پشت در آغاز می‌شود و پرسش دربارهٔ عکس در پایان است. مثال: «はい。どなたですか。» را یامادا هنوز پشت در می‌گوید.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-02-door-e1': {
      id: 'ex-stn-l02a-02-door-e1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-02-door:encounter',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'مهمان هنوز پشت درِ بسته ایستاده و می‌گوید «ごめんください。» او با این جمله چه می‌کند؟',
      options: [
        {
          id: 'o1',
          label: 'اجازهٔ ورود می‌خواهد',
        },
        {
          id: 'o2',
          label: 'به میزبان سلام می‌کند',
        },
        {
          id: 'o3',
          label: 'از مزاحمتش عذرخواهی می‌کند',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'سلام را مهمان بعد از باز شدن در و دیدن میزبان می‌گوید، نه وقتی در بسته است و کسی او را ندیده است؛ کسی که عادت دارد دیدار را با سلام آغاز کند این گزینه را برمی‌دارد.',
        o3: 'معادل فارسیِ این عبارت با «ببخشید» آغاز می‌شود و به همین دلیل ممکن است با عذرخواهیِ هنگام ورود اشتباه شود؛ اما کارِ اصلی این جمله پیش از ورود، اعلام حضور و خواستنِ پاسخ است. عذرخواهیِ هنگام ورود با عبارت دیگری گفته می‌شود که کمی بعد می‌بینی.',
      },
      feedback: {
        f1Fa: 'به جای هر دو نفر در این لحظه نگاه کن: مهمان کجاست و در چه وضعی است؟',
        f2HintFa:
          'جملهٔ اول مهمان را دوباره بخوان و هر گزینه را جداگانه با آن بسنج: کدام گزینه فقط با خودِ همین جمله می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «اجازهٔ ورود می‌خواهد». «ごめんください。» را پشت درِ بسته می‌گویند تا میزبان خبر شود و در را باز کند. مثال: راج پشت در «ごめんください。» را می‌گوید و یامادا از داخل با «はい。どなたですか。» جواب می‌دهد.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-02-door-m1a': {
      id: 'ex-stn-l02a-02-door-m1a',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-02-door:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'تو پشت درِ خانهٔ همکارِ تو ایستاده‌ای و در بسته است. می‌خواهی او را خبر کنی. چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'こんにちは。',
        },
        {
          id: 'o2',
          label: 'ごめんください。',
        },
        {
          id: 'o3',
          label: 'はじめまして。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'ممکن است فکر کنی نخستین حرفِ هر دیدار سلام است؛ اما سلام را وقتی می‌گویی که میزبان تو را دیده است. پشت درِ بسته باید میزبان را خبر کرد و اجازه گرفت.',
        o3: '«はじめまして。» را در فصل قبل به‌عنوان نخستین حرفِ آشنایی دیدی و ممکن است دیدار را با آن آغاز کنی؛ اما معرفی خودت پس از باز شدن در و دیدن میزبان می‌آید. اینجا در بسته است و کسی تو را ندیده است.',
      },
      feedback: {
        f1Fa: 'به وضعیت در فکر کن: هنوز بسته است یا باز شده؟ تو بیرون ایستاده‌ای یا قدم به داخل گذاشته‌ای؟',
        f2HintFa:
          'هر گزینه را جداگانه در دهانِ مهمان بگذار و بلند بخوان؛ سپس به وضعیت در و جای مهمان در همین پرسش نگاه کن و ببین کدام گزینه با همان وضعیت می‌خواند.',
        f3ExplainFa:
          'پاسخ: «ごめんください。» پشت درِ بسته این را می‌گویی تا میزبان خبر شود و در را باز کند. مثال: هر مهمانی که پشت درِ خانهٔ تو می‌ایستد اول همین را می‌گوید و تو از داخل می‌پرسی «はい。どなたですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-02-door-b1': {
      id: 'ex-stn-l02a-02-door-b1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-02-door:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'جای دو نفر عوض شده است: یامادا شب مهمانِ راج است و پشت درِ بسته ایستاده؛ راج داخل خانه است. جملهٔ اولِ یامادا را کامل کن.',
      promptJa: 'やまださん： ＿＿ ラジさん： はい。どなたですか。',
      options: [
        {
          id: 'o1',
          label: 'おじゃまします。',
        },
        {
          id: 'o2',
          label: 'ごめんください。',
        },
        {
          id: 'o3',
          label: 'こんにちは。',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['やまださん：', null, 'ラジさん：', 'はい。どなたですか。'],
      distractorRationaleFa: {
        o1: 'کسی که دو عبارتِ مؤدبانهٔ این دیدار را جابه‌جا می‌کند این را برمی‌گزیند؛ اما «おじゃまします。» را مهمان هنگام وارد شدن به خانه می‌گوید، آن هم پس از باز شدن در و دعوتِ میزبان. اینجا در هنوز بسته است، راج فقط از داخل جواب می‌دهد و یامادا هنوز پا به داخل نگذاشته است.',
        o3: 'سلام را مهمان پس از باز شدن در می‌گوید، وقتی میزبان او را دیده است؛ اینجا در هنوز بسته است، راج از داخل خانه جواب می‌دهد و هنوز یامادا را ندیده است. یامادا با حرفِ اولش باید راج را خبر کند تا در را باز کند؛ سلام این کار را نمی‌کند.',
      },
      feedback: {
        f1Fa: 'به جای خالی نگاه کن: این بار یامادا مهمان است و نوبتِ حرفِ اولِ اوست. در این لحظه در چه وضعی است و راج کجا ایستاده است؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و گفت‌وگو را بلند بخوان: با کدام گزینه حرفِ یامادا با وضعیتِ در و با پاسخی که راج بعد از آن می‌دهد می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «ごめんください。» مهمانِ پشت درِ بسته این را می‌گوید تا میزبان خبر شود و در را باز کند. مثال: در مکالمهٔ فصل راج همین را می‌گوید و پس از باز شدن در با «こんにちは。» سلام می‌کند.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-02-door-x1': {
      id: 'ex-stn-l02a-02-door-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-02-door:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'استادت در را باز کرده و گفته بیا داخل. در لحظه‌ای که قدم به اتاقش می‌گذاری چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'はじめまして。',
        },
        {
          id: 'o2',
          label: 'おじゃまします。',
        },
        {
          id: 'o3',
          label: 'ごめんください。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'ممکن است فکر کنی نخستین حرف در اتاقِ استاد معرفی است؛ اما استاد تو را دعوت کرده و تو در لحظهٔ ورود هستی. معرفی خودت را پس از وارد شدن می‌گویی.',
        o3: 'کسی که ترتیب دو عبارت را به‌خاطر ندارد این را می‌گوید؛ اما درخواستِ پشت در وقتی است که در بسته باشد. اینجا در باز شده و استاد تو را دعوت کرده است.',
      },
      feedback: {
        f1Fa: 'استاد تو را دیده و دعوتت کرده است. تو الان در کدام لحظه هستی؟',
        f2HintFa: 'تو هنوز پشت در ایستاده‌ای یا قدم به داخل گذاشته‌ای؟ هر گزینه را با همین لحظه بسنج.',
        f3ExplainFa:
          'پاسخ: «おじゃまします。» این را در لحظهٔ ورود به خانه یا اتاق کسی می‌گویی و یعنی «ببخشید که مزاحم می‌شوم». مثال: «せんせい、おじゃまします。» یعنی «استاد، ببخشید که مزاحم می‌شوم».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-03-vocab-onaji-m1': {
      id: 'ex-stn-l02a-03-vocab-onaji-m1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-03-vocab-onaji:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'جملهٔ «یامادا کارمندِ شرکت است» را کامل کن: کدام واژه در جای خالی می‌نشیند؟',
      promptJa: 'やまださんは ＿＿ の ひとです。',
      options: [
        {
          id: 'o1',
          label: 'おなじ',
        },
        {
          id: 'o2',
          label: 'かいしゃ',
        },
        {
          id: 'o3',
          label: 'ひと',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['やまださんは', null, 'の', 'ひとです。'],
      distractorRationaleFa: {
        o1: '«おなじ» تازه است و در جملهٔ معرفیِ راج درست کنار نامِ شرکت آمده است؛ به همین دلیل ممکن است معنای «شرکت» را به آن نسبت دهی. اما «おなじ» یعنی «همان» و پیش از اسمی می‌نشیند که آن را توصیف می‌کند؛ در جای خالی معنای «کارمندِ شرکت» ساخته نمی‌شود.',
        o3: '«ひと» را از فصل قبل می‌شناسی و پیش‌تر هم ساختاری دیده‌ای که در آن یک اسم با «の» به «ひと» وصل می‌شود؛ زبان‌آموزی که نقش واژه‌ها را جابه‌جا می‌کند آن را در جای خالی می‌گذارد. اما «やまださんは ひとの ひとです。» معنا نمی‌دهد؛ «ひと» یعنی «آدم» و جای خالی واژه‌ای می‌خواهد که به «ひと» وصل شود.',
      },
      feedback: {
        f1Fa: 'به جای خالی نگاه کن: پیش از آن نامِ یامادا آمده و بعد از آن «の» و یک اسم. معنای فارسیِ درخواست را دوباره بخوان و ببین هر بخش در فارسی کجا نشسته است.',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ سپس آن را به فارسی ترجمه کن و با جملهٔ درخواست مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «かいしゃ». «かいしゃ» یعنی «شرکت» و در این جمله با «の» به «ひと» وصل شده است: «やまださんは かいしゃの ひとです。» یعنی «یامادا کارمندِ شرکت است». مثال: «だいがくの せんせいです。» یعنی «استادِ دانشگاه است». «おなじ» یعنی «همان».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-03-vocab-onaji-c1': {
      id: 'ex-stn-l02a-03-vocab-onaji-c1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-03-vocab-onaji:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'جملهٔ «شرکتِ راج است» را کامل کن: کدام گزینه در جای خالی می‌نشیند؟',
      promptJa: 'ラジさん ＿＿ かいしゃです。',
      options: [
        {
          id: 'o1',
          label: 'は',
        },
        {
          id: 'o2',
          label: 'の',
        },
        {
          id: 'o3',
          label: 'も',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['ラジさん', null, 'かいしゃです。'],
      distractorRationaleFa: {
        o1: 'زبان‌آموزی که در فصل قبل با «は» جمله ساخته، اینجا هم «ラジさん» را موضوع جمله می‌گیرد و «は» را می‌گذارد؛ اما در این صورت جمله یعنی «راج، شرکت است» و معنای «شرکتِ راج» ساخته نمی‌شود.',
        o3: 'زبان‌آموزی که «も» را به‌عنوان «هم» از فصل قبل به یاد دارد، ممکن است آن را به‌جای نشانِ پیوند بگذارد؛ اما در این صورت جمله یعنی «راج هم شرکت است» و معنای «شرکتِ راج» را نمی‌دهد.',
      },
      feedback: {
        f1Fa: 'به جای خالی نگاه کن: پیش از آن «ラジさん» آمده و بعد از آن «かいしゃ» و «です». حالا پرسش فارسی را بخوان: این دو اسم در فارسی چه نسبتی با هم دارند؟',
        f2HintFa:
          'هر گزینه را جداگانه در جای خالی بگذار و جمله را بلند بخوان؛ هر بار معنای جمله را با جملهٔ درخواست‌شده مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «の». «の» دو اسم را به هم وصل می‌کند و ترتیب با فارسی برعکس است: «ラジさんの かいしゃです。» یعنی «شرکتِ راج است». مثال: در معرفیِ راج هم «かいしゃの» پیش از «ラジ» آمده و یعنی «راجِ همان شرکت».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-03-vocab-onaji-b1': {
      id: 'ex-stn-l02a-03-vocab-onaji-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-03-vocab-onaji:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'این جمله را به ژاپنی بچین: «کارمندِ همان شرکت است».',
      chunks: [
        {
          id: 't0',
          ja: 'おなじ',
        },
        {
          id: 't1',
          ja: 'かいしゃの',
        },
        {
          id: 't2',
          ja: 'ひとです',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'به معنای فارسی نگاه کن: این جمله دو اسم دارد. آن‌ها را پیدا کن و ببین کاشی‌ها چه چیزی از این جمله را نشان می‌دهند.',
        f2HintFa:
          'هر کاشی را با واژه‌های فارسی بسنج؛ سپس ترتیب ژاپنی را با ترتیب فارسی مقایسه کن: آیا اسمی که در فارسی اول آمده در ژاپنی هم اول است؟',
        f3ExplainFa:
          'ترتیب درست: «おなじ かいしゃの ひとです。» یعنی «کارمندِ همان شرکت است». «おなじ» پیش از اسمی می‌آید که توصیف می‌کند و «かいしゃの» پیش از «ひと». مثال: «おなじ かいしゃの ラジです。» یعنی «راجِ همان شرکت هستم».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-03-vocab-onaji-x1': {
      id: 'ex-stn-l02a-03-vocab-onaji-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-03-vocab-onaji:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کدام جمله درست می‌گوید «استادِ همان دانشگاه است»؟',
      options: [
        {
          id: 'o1',
          label: 'おなじ だいがくの せんせいです。',
        },
        {
          id: 'o2',
          label: 'だいがくの おなじ せんせいです。',
        },
        {
          id: 'o3',
          label: 'せんせいの おなじ だいがくです。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'کسی که «おなじ» را به آخرین اسم (استاد) می‌رساند این را برمی‌دارد؛ اما «だいがくの おなじ せんせい» یعنی «همان استادِ دانشگاه» و «همان» به دانشگاه نمی‌رسد، در حالی که معنای درخواست «استادِ همان دانشگاه» است.',
        o3: 'زبان‌آموزی که ترتیب فارسی («استادِ دانشگاه») را عیناً به ژاپنی می‌برد، استاد را اول می‌گذارد؛ اما در ژاپنی اسمی که در فارسی آخر است اول می‌آید و «せんせいの おなじ だいがく» یعنی «همان دانشگاهِ استاد».',
      },
      feedback: {
        f1Fa: 'به معنای فارسی نگاه کن: «همان» به کدام اسم نگاه می‌کند؟ در هر گزینه «おなじ» کنار کدام اسم آمده است؟',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی ترجمه کن؛ در هر کدام «همان» به چه چیزی می‌رسد و «استاد» آخر آمده یا نه؟ بعد با معنای درخواست بسنج.',
        f3ExplainFa:
          'پاسخ: «おなじ だいがくの せんせいです。» «おなじ» پیش از دانشگاه می‌آید و «の» آن را به «せんせい» وصل می‌کند؛ یعنی «استادِ همان دانشگاه است». مثال: «おなじ かいしゃの ひとです。» یعنی «کارمندِ همان شرکت است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-04-vocab-aa-m1': {
      id: 'ex-stn-l02a-04-vocab-aa-m1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-04-vocab-aa:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'یامادا حرف راج را شنیده و فهمیده است. می‌گوید: «آه، فهمیدم». کدام واژه در جای خالی می‌آید؟',
      promptJa: '＿＿ わかりました。',
      options: [
        {
          id: 'o1',
          label: 'はい',
        },
        {
          id: 'o2',
          label: 'ああ',
        },
        {
          id: 'o3',
          label: 'そうですか',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: [null, 'わかりました。'],
      distractorRationaleFa: {
        o1: '«はい» پاسخِ پرسشِ بله‌وخیر است؛ اینجا یامادا به پرسشی جواب نمی‌دهد و چیزی را تأیید نمی‌کند، بلکه نشان می‌دهد چیزی را فهمیده است. برای نشان دادنِ فهمیدن، واژهٔ دیگری درست پیش از «わかりました» می‌آید و آن واژه با «はい» هیچ ربطی ندارد.',
        o3: '«そうですか。» واکنشِ آشنای فصل قبل به خبر تازه است و اینجا ممکن است آن را به‌جای واژهٔ واکنشِ یامادا بگذاری؛ اما معنای آن «این‌طور است؟» است و جملهٔ درخواستی با «آه» آغاز می‌شود، نه با این پرسش.',
      },
      feedback: {
        f1Fa: 'یامادا در این لحظه چیزی را فهمیده است. به معنای فارسیِ درخواست نگاه کن و سه گزینه را جداگانه بلند بخوان؛ سپس هر کدام را با آن معنا بسنج.',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ سپس آن را با معنای فارسیِ درخواست مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «ああ». «ああ» یعنی «آه» و نشان می‌دهد چیزی را فهمیده‌ای یا کسی را شناسته‌ای؛ یامادا گفت «ああ、ラジさん、こんにちは。» مثال: «ああ、そうですか。» یعنی «آه، این‌طور است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-04-vocab-aa-c1': {
      id: 'ex-stn-l02a-04-vocab-aa-c1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-04-vocab-aa:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'از استادت می‌پرسی: «فردا در دانشگاه هستید؟» کدام واژه در جای خالی می‌آید؟',
      promptJa: '＿＿ は だいがくですか。',
      options: [
        {
          id: 'o1',
          label: 'わたし',
        },
        {
          id: 'o2',
          label: 'あした',
        },
        {
          id: 'o3',
          label: 'ああ',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: [null, 'は', 'だいがくですか。'],
      distractorRationaleFa: {
        o1: 'جمله‌های فصل قبل با «わたしは» آغاز می‌شدند و ممکن است همین‌جا هم «わたし» را اول بگذاری؛ اما «わたしは だいがくですか。» یعنی «آیا من دانشگاه هستم؟» و پرسش دربارهٔ زمانِ «فردا» است.',
        o3: '«ああ» واژهٔ واکنش است و در این بخش پیش از «わかりました» دیدی؛ چون تازه است، ممکن است آن را در هر جای خالی بگذاری. اما «ああ» پیش از «は» نمی‌نشیند و معنای زمان نمی‌دهد؛ پرسش دربارهٔ «فردا» است.',
      },
      feedback: {
        f1Fa: 'پرسش فارسی را دوباره بخوان: دربارهٔ چه زمانی پرسیده می‌شود؟ آن زمان در جملهٔ ژاپنی کجاست؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ فقط گزینه‌ای درست است که با معنای فارسیِ درخواست یکی باشد.',
        f3ExplainFa:
          'پاسخ: «あした». «あした» یعنی «فردا» و وقتی موضوعِ جمله است با «は» می‌آید: «あしたは だいがくですか。» یعنی «فردا در دانشگاه هستید؟» مثال: «あしたは かいしゃです。» یعنی «فردا در شرکت هستم». «ああ» واژهٔ واکنش است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-04-vocab-aa-b1': {
      id: 'ex-stn-l02a-04-vocab-aa-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-04-vocab-aa:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'یامادا راج را می‌بیند، «آه» می‌گوید و ادامه می‌دهد: «فردا در شرکت هستی، راج‌سان؟» جملهٔ یامادا را با کاشی‌ها بچین.',
      chunks: [
        {
          id: 't0',
          ja: 'ああ、',
        },
        {
          id: 't1',
          ja: 'ラジさん、',
        },
        {
          id: 't2',
          ja: 'あしたは',
        },
        {
          id: 't3',
          ja: 'かいしゃですか。',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'پرسش فارسی را با کاشی‌ها بسنج: کدام کاشی «راج‌سان» است و کدام کاشی نشان می‌دهد که جمله پرسش است؟',
        f2HintFa:
          'هر کاشی را با واژه‌های پرسش فارسی یک‌به‌یک بسنج و ترتیب فارسی را با ترتیب ژاپنی مقایسه کن؛ نامِ راج در ژاپنی کجای جمله می‌نشیند؟',
        f3ExplainFa:
          'ترتیب درست: «ああ、ラジさん、あしたは かいしゃですか。» یعنی: «فردا در شرکت هستی، راج‌سان؟» واژهٔ واکنش اول می‌آید، بعد نامِ راج، بعد «فردا» با «は» و در پایان پرسش. مثال: «ああ、ラジさん、こんにちは。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-04-vocab-aa-x1': {
      id: 'ex-stn-l02a-04-vocab-aa-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-04-vocab-aa:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'راج از یامادا می‌پرسد: «یامادا‌سان، فردا در شرکت هستی؟» کدام جملهٔ ژاپنی همین پرسش را درست می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'やまださん、あしたは かいしゃですか。',
        },
        {
          id: 'o2',
          label: 'やまださん、あしたの かいしゃですか。',
        },
        {
          id: 'o3',
          label: 'やまださん、かいしゃは あしたですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'زبان‌آموزی که در مکالمه «فردا» را با «の» دیده است، ممکن است «の» را از عادت پس از «あした» بیاورد؛ اما «あしたの かいしゃ» یعنی «شرکتِ فردا» و پرسش راج دربارهٔ روزی است که یامادا در شرکت است، نه دربارهٔ شرکتی که مالِ فردا باشد.',
        o3: 'کسی که ترتیب فارسی را عیناً به ژاپنی می‌برد ممکن است «فردا» را در پایان جمله بگذارد؛ اما «かいしゃは あしたですか。» یعنی «آیا شرکت، فرداست؟» و پرسش راج دربارهٔ زمانِ بودنِ یامادا در شرکت است. در ژاپنی «あした» با «は» پیش از «かいしゃですか» می‌آید.',
      },
      feedback: {
        f1Fa: 'به پرسش فارسی نگاه کن: دربارهٔ چه کسی و چه روزی پرسیده می‌شود؟ بعد همین دو را در گزینه‌ها پیدا کن.',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی ترجمه کن: در هر کدام «فردا» به چه چیزی وصل می‌شود؟ بعد با پرسش راج بسنج.',
        f3ExplainFa:
          'پاسخ: «やまださん、あしたは かいしゃですか。» «あしたは» یعنی «فردا» و موضوعِ پرسش می‌شود؛ یعنی «یامادا‌سان، فردا در شرکت هستی؟» با «の» جمله یعنی «شرکتِ فردا». مثال: «あしたは だいがくですか。» یعنی «فردا در دانشگاه هستید؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-05-vocab-shigoto-m1': {
      id: 'ex-stn-l02a-05-vocab-shigoto-m1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-05-vocab-shigoto:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«しごと» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'جایی که آدم‌ها در آن کار می‌کنند',
        },
        {
          id: 'o2',
          label: 'کاری که آدم انجام می‌دهد',
        },
        {
          id: 'o3',
          label: 'برگه‌ها و اطلاعاتی برای کار',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«かいしゃ» را از بخش قبل می‌شناسی و می‌دانی به کار مربوط است؛ به همین دلیل ممکن است «کار» را با «جای کار» اشتباه بگیری؛ اما «かいしゃ» جایی است که آدم در آن کار می‌کند و «しごと» خودِ کاری است که انجام می‌دهد.',
        o3: 'در جملهٔ راج «しごと» و «しりょう» پشت‌سرهم آمده‌اند و هر دو دربارهٔ کارند؛ اگر مرز دو واژه را نبینی ممکن است «مدارک» را «کار» بگیری؛ اما «しりょう» برگه‌ها و اطلاعاتِ کار است، نه خودِ کار.',
      },
      feedback: {
        f1Fa: 'پرسش دربارهٔ خودِ «しごと» است. سه تعریف را با هم بخوان و به تفاوتشان دقت کن: هر تعریف چه چیزی را توصیف می‌کند؟',
        f2HintFa:
          'هر تعریف را جداگانه به «しごと» نسبت بده و با واژهٔ «かいしゃ» که در بخش پیش آموختی مقایسه کن؛ سپس هر سه را با هم بسنج و نزدیک‌ترین تعریف را برگزین.',
        f3ExplainFa:
          'پاسخ: «کاری که آدم انجام می‌دهد». «しごと» یعنی «کار»؛ «かいしゃ» جایی است که در آن کار می‌کنی و «しりょう» اطلاعاتِ کار است. مثال: «かいしゃの しごとです。» یعنی «کارِ شرکت است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-05-vocab-shigoto-c1': {
      id: 'ex-stn-l02a-05-vocab-shigoto-c1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-05-vocab-shigoto:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'جملهٔ «کارِ فرداست» را کامل کن: کدام واژه در جای خالی می‌آید؟',
      promptJa: 'あしたの ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'しりょう',
        },
        {
          id: 'o2',
          label: 'しごと',
        },
        {
          id: 'o3',
          label: 'かいしゃ',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['あしたの', null, 'です。'],
      distractorRationaleFa: {
        o1: '«しりょう» یعنی «مدارک» و «あしたの しりょう» یعنی «مدارکِ فردا» که ترکیب درستی است، اما جملهٔ درخواستی «کارِ فردا» را می‌خواهد. دو واژهٔ تازهٔ همین بخش را با هم قاطی نکن.',
        o3: '«かいしゃ» را از بخش قبل می‌شناسی و به کار مربوط است؛ به همین دلیل ممکن است آن را در جای خالی بگذاری. اما «あしたの かいしゃ» یعنی «شرکتِ فردا» و معنا نمی‌دهد؛ جملهٔ درخواستی «کارِ فردا» است و «کار» با واژهٔ دیگری گفته می‌شود که در این بخش آموخته‌ای.',
      },
      feedback: {
        f1Fa: 'به معنای فارسیِ درخواست نگاه کن: در این جمله «فردا» چه چیزی را توصیف می‌کند؟ بعد همان را در جملهٔ ژاپنی پیدا کن.',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جملهٔ کامل‌شده را به فارسی ترجمه کن؛ کدام ترجمه با جملهٔ درخواست یکی است؟',
        f3ExplainFa:
          'پاسخ: «しごと». «しごと» یعنی «کار»؛ «あしたの しごとです。» یعنی «کارِ فرداست». مثال: «かいしゃの しごとです。» یعنی «کارِ شرکت است». «しりょう» اطلاعاتِ کار است و «かいしゃ» جایی است که در آن کار می‌کنی.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-05-vocab-shigoto-b1': {
      id: 'ex-stn-l02a-05-vocab-shigoto-b1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-05-vocab-shigoto:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جملهٔ «مدارکِ کارِ شرکت است» را کامل کن: کدام عبارت در جای خالی می‌نشیند؟',
      promptJa: 'かいしゃの ＿＿',
      options: [
        {
          id: 'o1',
          label: 'あしたの しりょうです。',
        },
        {
          id: 'o2',
          label: 'しごとの しりょうです。',
        },
        {
          id: 'o3',
          label: 'ひとの しりょうです。',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['かいしゃの', null],
      distractorRationaleFa: {
        o1: 'در مکالمه ترکیبِ «فردا» با «の» را شنیده‌ای و ممکن است همین ترکیب را اینجا هم بازسازی کنی؛ اما «かいしゃの あしたの しりょう» یعنی «مدارکِ فردایِ شرکت» و درخواست دربارهٔ کارِ شرکت است.',
        o3: '«かいしゃの ひと» را از بخش قبل به یاد داری و ممکن است آن را در این زنجیره هم به‌کار ببری؛ اما «かいしゃの ひとの しりょう» یعنی «مدارکِ کارمندِ شرکت»، نه «مدارکِ کارِ شرکت».',
      },
      feedback: {
        f1Fa: 'معنای فارسی را از آخر بخوان: «مدارک» آخرین اسم است. در فارسی پیش از آن چه آمده و در ژاپنی کدام باید اول بیاید؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و زنجیرهٔ اسم‌ها را از آخر به فارسی ترجمه کن؛ کدام گزینه معنای درخواست را می‌دهد؟',
        f3ExplainFa:
          'پاسخ: «しごとの しりょうです。» در زنجیرهٔ «かいしゃの しごとの しりょう» هر اسم با «の» به اسمِ بعدی وصل می‌شود و در فارسی ترتیب برعکس می‌شود: «مدارکِ کارِ شرکت». مثال: «あしたの しごとです。» یعنی «کارِ فرداست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-05-vocab-shigoto-x1': {
      id: 'ex-stn-l02a-05-vocab-shigoto-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-05-vocab-shigoto:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جملهٔ «かいしゃの しごとは あしたです。» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'شرکتِ کار فرداست',
        },
        {
          id: 'o2',
          label: 'کارِ شرکت فرداست',
        },
        {
          id: 'o3',
          label: 'مدارکِ شرکت فرداست',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'اگر ترتیب فارسی را عیناً به ژاپنی ببری، «شرکت» را به‌جای «کار» به «の» وصل می‌کنی؛ اما در «かいしゃの しごと» اسمِ اولِ ژاپنی («かいしゃ») در فارسی دوم می‌آید: «کارِ شرکت».',
        o3: '«しごと» و «しりょう» هر دو تازه‌اند و هر دو دربارهٔ کارند؛ اگر آن‌ها را با هم قاطی کنی، «しごと» را «مدارک» می‌خوانی؛ اما «مدارک» با «しりょう» گفته می‌شود و در این جمله نیامده است.',
      },
      feedback: {
        f1Fa: 'جمله را از آخر بخوان: واژهٔ پایانی زمان را نشان می‌دهد. حالا به بخش پیش از «は» نگاه کن؛ آن از چه اسم‌هایی ساخته شده است؟',
        f2HintFa:
          'دو اسمِ بخش نخست را در جمله پیدا کن و جای هر کدام را در فارسی با جای آن در ژاپنی مقایسه کن؛ کدام گزینه با همین ترتیب می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «کارِ شرکت فرداست». در «かいしゃの しごと» اسمِ اولِ ژاپنی در فارسی دوم می‌آید: «کارِ شرکت». «あしたです。» یعنی «فرداست»؛ «مدارک» با «しりょう» گفته می‌شود. مثال: «かいしゃの ひと» یعنی «کارمندِ شرکت».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-06-vocab-hairu-m1': {
      id: 'ex-stn-l02a-06-vocab-hairu-m1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-06-vocab-hairu:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«はいる» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'بیرون رفتن',
        },
        {
          id: 'o2',
          label: 'وارد شدن',
        },
        {
          id: 'o3',
          label: 'رسیدن به در',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'زبان‌آموزی که فقط یادش مانده این فعل دربارهٔ داخل و بیرون است، جهت آن را برعکس می‌گیرد؛ اما «はいる» رفتن به داخل است، نه بیرون رفتن.',
        o3: 'زبان‌آموزی که «きました» (آمد) را از فصل قبل می‌شناسد، رسیدنِ راج به درِ خانه را با این فعل یکی می‌گیرد؛ اما «はいる» وارد جایی شدن است و به رسیدن به در کاری ندارد.',
      },
      feedback: {
        f1Fa: 'یامادا این فعل را وقتی می‌گوید که راج هنوز پشت در ایستاده است. یامادا از راج می‌خواهد چه کار کند؟ اول به وضعیت نگاه کن و بعد گزینه‌ها را با پاسخِ خودت بسنج.',
        f2HintFa:
          'هر گزینه را جداگانه به‌عنوان کارِ درخواستیِ یامادا بخوان و با وضعیتِ پشت در مقایسه کن: کدام گزینه با آن لحظه می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «وارد شدن». قاعده: «はいる» فعل «وارد شدن» است و با «はい» (بله) هیچ ربطی ندارد. مثال: در دعوتِ یامادا این فعل در شکل «はいって» شنیده می‌شود و یعنی «بفرمایید داخل».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-06-vocab-hairu-m2': {
      id: 'ex-stn-l02a-06-vocab-hairu-m2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-06-vocab-hairu:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'یامادا لیوانی را جلوی راج می‌گذارد و می‌گوید «ラジさん、おちゃです。» با این جمله چه چیزی را به راج می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'این لیوان، چای است',
        },
        {
          id: 'o2',
          label: 'این لیوان، آب است',
        },
        {
          id: 'o3',
          label: 'این لیوان، آب‌میوه است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'زبان‌آموزی که «おちゃ» را با نامِ نوشیدنی‌های دیگر اشتباه می‌گیرد ممکن است آن را «آب» بخواند؛ اما «おちゃ» از برگِ چای ساخته می‌شود و نامِ ژاپنیِ آب واژهٔ دیگری است.',
        o3: 'در فارسی «آب‌میوه» هم با «آب» شروع می‌شود و این گزینه به‌عنوان یک نوشیدنیِ دیگر به ذهن می‌آید؛ اما «おちゃ» نامِ چای است و با میوه ساخته نمی‌شود.',
      },
      feedback: {
        f1Fa: 'یامادا این جمله را هنگام گذاشتنِ لیوان جلوی راج می‌گوید. جمله دربارهٔ خودِ راج است یا دربارهٔ چیزی که در لیوان است؟',
        f2HintFa:
          'واژهٔ پیش از «です» نامِ چیزی است که یامادا جلوی راج گذاشته است. آن را جداگانه بلند بخوان: آن را پیش‌تر به کدام معنا خوانده‌ای؟',
        f3ExplainFa:
          'پاسخ: «این لیوان، چای است». «おちゃ» یعنی چای و در جملهٔ تعارف با «です» می‌آید: «おちゃです。» یعنی «چای است». مثال: «わたしの おちゃです。» یعنی «چایِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-06-vocab-hairu-c1': {
      id: 'ex-stn-l02a-06-vocab-hairu-c1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-06-vocab-hairu:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'روی میز دو لیوان چای است. یکی از آن‌ها چایِ یامادا است و راج به آن اشاره می‌کند. جملهٔ ناتمام را کامل کن.',
      promptJa: '＿＿ おちゃです。',
      options: [
        {
          id: 'o1',
          label: 'やまださん',
        },
        {
          id: 'o2',
          label: 'やまださんは',
        },
        {
          id: 'o3',
          label: 'やまださんの',
        },
      ],
      correctOptionId: 'o3',
      clozeTokens: [null, 'おちゃです。'],
      distractorRationaleFa: {
        o1: 'زبان‌آموزی که نشانِ پیوند را جا می‌اندازد نامِ صاحب را بدون هیچ نشانِ دیگری می‌گذارد؛ اما «やまださん おちゃ» پیوندِ «چایِ یامادا» را نمی‌سازد و شنونده نمی‌فهمد چای مالِ کیست.',
        o2: 'زبان‌آموزی که نشانِ موضوع «は» را در جمله‌های «…は …です» زیاد دیده، نام یامادا را موضوع جمله می‌گیرد؛ اما آن‌گاه جمله یعنی «یامادا چای است» و معنی «چایِ یامادا» از بین می‌رود.',
      },
      feedback: {
        f1Fa: 'این جمله دربارهٔ خودِ یامادا است یا دربارهٔ چایِ او؟ به جای خالی و سه گزینه نگاه کن.',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ کدام‌یک با این معنا می‌خواند که چای مالِ یامادا است؟',
        f3ExplainFa:
          'پاسخ: «やまださんの». «やまださんの おちゃ» یعنی «چایِ یامادا»؛ «の» بین دو اسم می‌نشیند و اسم اول را به دومی وصل می‌کند. مثال: «わたしの おちゃです。» یعنی «این چایِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-06-vocab-hairu-b1': {
      id: 'ex-stn-l02a-06-vocab-hairu-b1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-06-vocab-hairu:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'راج نمی‌داند در لیوانِ روی میز چیست و می‌خواهد از یامادا بپرسد آیا آن چای است. کدام جمله را می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'おちゃですね。',
        },
        {
          id: 'o2',
          label: 'はい、おちゃです。',
        },
        {
          id: 'o3',
          label: 'おちゃですか。',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: 'زبان‌آموزی که «ですか» و «ですね» را با هم آموخته آن‌ها را با هم اشتباه می‌گیرد؛ اما «おちゃですね。» درخواستِ تأیید است («چای است، نه؟») و راج در این موقعیت چیزی نمی‌داند و می‌پرسد؛ پرسش با «ですか» ساخته می‌شود.',
        o2: 'این جمله پاسخِ میزبان است و یامادا با آن به پرسش جواب می‌دهد؛ راج می‌خواهد بپرسد، نه جواب بدهد، و پرسش با «ですか» ساخته می‌شود نه با «はい».',
      },
      feedback: {
        f1Fa: 'به وضعیت نگاه کن: راج دربارهٔ لیوان چه می‌داند و چه چیزی می‌خواهد از یامادا بپرسد؟',
        f2HintFa:
          'پایانِ هر گزینه را جداگانه بلند بخوان و با جمله‌های پرسشی و تأییدیِ پیش‌تر آموخته مقایسه کن؛ کدام‌یک با وضعیتِ راج می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «おちゃですか。» پرسش با «ですか» ساخته می‌شود: «おちゃですか。» یعنی «چای است؟» مثال: «おちゃですね。» یعنی «چای است، نه؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-06-vocab-hairu-b2': {
      id: 'ex-stn-l02a-06-vocab-hairu-b2',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-06-vocab-hairu:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'یامادا چای را جلوی راج می‌گذارد و به او می‌گوید «چایِ توست». در ژاپنی به‌جای «تو» نام راج را می‌آورد و می‌گوید «چایِ راج است». جملهٔ یامادا را با کاشی‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'ラジさんの',
        },
        {
          id: 't1',
          ja: 'おちゃ',
        },
        {
          id: 't2',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'اول از خودت بپرس: این چای مالِ کیست؟ کدام کاشی صاحبِ چای را نشان می‌دهد و کدام کاشی خودِ چای را؟',
        f2HintFa:
          'هر کاشی را جداگانه بخوان و ببین چه چیزی را نشان می‌دهد: خودِ چای، بخشی که جمله را کامل می‌کند یا صاحبِ چای. سپس هر ترتیب را از زبان یامادا بلند بخوان.',
        f3ExplainFa:
          'پاسخ: «ラジさんの おちゃです。» در ژاپنی صاحب اول می‌آید و بعد چیز: «ラジさんの»، سپس «おちゃ» و در پایان «です». مثال: «やまださんの おちゃです。» یعنی «چایِ یامادا است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-06-vocab-hairu-x1': {
      id: 'ex-stn-l02a-06-vocab-hairu-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-06-vocab-hairu:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'تو میزبان هستی. مهمانت رسیده است و در طول پذیرایی دو جمله می‌گویی: در جملهٔ اول «はいって» آمده و جملهٔ دوم «おちゃです。» است. مهمان این دو جمله را به ترتیب چه می‌فهمد؟',
      options: [
        {
          id: 'o1',
          label: 'اول پاسخِ بله، بعد تعارفِ چای',
        },
        {
          id: 'o2',
          label: 'اول دعوت به داخل، بعد تعارفِ چای',
        },
        {
          id: 'o3',
          label: 'اول دعوت به داخل، بعد پرسش دربارهٔ چای',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'کسی که «はいって» را با «はい» (بله) اشتباه می‌گیرد این را برمی‌دارد؛ هر دو با «はい» آغاز می‌شوند. اما «はいって» از فعل «はいる» است و یعنی «وارد شو»؛ تو میزبان هستی و مهمان را به داخل فرا می‌خوانی، نه اینکه به پرسشی «بله» بگویی.',
        o3: 'کسی که «です» را با «ですか» اشتباه می‌گیرد جملهٔ دوم را پرسش می‌فهمد؛ اما «おちゃです。» جملهٔ خبری است و میزبان با آن چیزی را تعارف می‌کند. پرسش با «ですか» ساخته می‌شود و در این جمله نیامده است.',
      },
      feedback: {
        f1Fa: 'تو میزبان هستی و مهمانت تازه رسیده است. دو جمله‌ات را جداگانه بلند بخوان؛ گوینده در هر کدام چه کاری انجام می‌دهد؟',
        f2HintFa:
          'پایانِ هر جمله را جداگانه بلند بخوان و با جمله‌های خبری و پرسشیِ پیش‌تر آموخته مقایسه کن؛ سپس هر گزینه را با هر دو جمله بسنج.',
        f3ExplainFa:
          'پاسخ: «اول دعوت به داخل، بعد تعارفِ چای». «はいって» شکلِ فعل «はいる» (وارد شدن) در دعوت است و با «はい» (بله) ربطی ندارد؛ «おちゃです。» جملهٔ خبری است. مثال: «おちゃですか。» یعنی «چای است؟» و پرسش است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-07-vocab-dare-m1': {
      id: 'ex-stn-l02a-07-vocab-dare-m1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-07-vocab-dare:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'عکسِ خانوادهٔ یامادا روی میز است؛ عکس قدیمی است و راج نمی‌داند کدام‌یک خودِ یامادا است. راج می‌خواهد بپرسد «کدام‌یک یامادا است؟» پرسشِ راج را کامل کن.',
      promptJa: 'やまださんは ＿＿ ですか。',
      options: [
        {
          id: 'o1',
          label: 'ひと',
        },
        {
          id: 'o2',
          label: 'だれ',
        },
        {
          id: 'o3',
          label: 'あのかた',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['やまださんは', null, 'ですか。'],
      distractorRationaleFa: {
        o1: 'در پرسشِ راج در مکالمه هم «ひと» آمده و هم واژهٔ پرسشی؛ زبان‌آموزی که نقش این دو را جابه‌جا می‌کند «ひと» (شخص) را واژهٔ پرسشی می‌گیرد. اما «やまださんは ひとですか。» یعنی «آیا یامادا یک شخص است؟» و پرسش «چه کسی» را نمی‌سازد.',
        o3: '«あのかた» را در فصل قبل در جملهٔ مؤدبانه‌ای دربارهٔ یک شخص دیدی؛ زبان‌آموزی که آن عبارت هنوز برایش آشنا است ممکن است آن را با واژهٔ پرسشی اشتباه بگیرد. اما «あのかた» یعنی «آن شخصِ محترم» و دربارهٔ شخصِ سوم است، نه پرسش «چه کسی».',
      },
      feedback: {
        f1Fa: 'به وضعیتِ عکس نگاه کن: راج دربارهٔ یک شخص می‌پرسد، نه دربارهٔ یک چیز. او در این لحظه چه چیزی را می‌خواهد بداند؟',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ کدام‌یک با معنای فارسیِ درخواست می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «だれ». «だれ» واژهٔ پرسش «چه کسی» است و پیش از «ですか» می‌آید: «やまださんは だれですか。» یعنی «کدام‌یک یامادا است؟» مثال: «しゃしんの ひとは だれですか。» یعنی «شخصِ داخل عکس کیست؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-07-vocab-dare-m2': {
      id: 'ex-stn-l02a-07-vocab-dare-m2',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-07-vocab-dare:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«しゃしん» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'مدارکِ کار',
        },
        {
          id: 'o2',
          label: 'کار و شغل',
        },
        {
          id: 'o3',
          label: 'عکس، تصویر',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«しりょう» (مدارکِ کار) را در بخش پیش دیدی و چون آغازش با «しゃしん» شبیه است، زبان‌آموزی که شکل واژه‌های تازه را با هم می‌آمیزد ممکن است این معنا را انتخاب کند.',
        o2: '«しごと» (کار) هم با «しゃしん» در صدای اول شبیه است و در مکالمه در الگوی «…です» آمده است؛ زبان‌آموزی که آخرین واژه‌های تازه را با هم می‌آمیزد ممکن است آن را انتخاب کند. اما «しゃしん» به کار مربوط نیست.',
      },
      feedback: {
        f1Fa: 'این واژه را یک بار دیگر بلند بخوان و به شکلش نگاه کن؛ آن را پیش‌تر در همین بخش دیده‌ای. کدام معنا با شکلش می‌خواند؟',
        f2HintFa:
          'هر گزینه را جداگانه به خودت بگو و از خودت بپرس: این معنا مالِ کدام واژهٔ ژاپنی است؟ سپس آن واژه را با واژه‌ای که معنایش را پرسیده‌ای مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «عکس، تصویر». «しゃしん» یعنی عکس و با نشانِ پیوند به صاحبش وصل می‌شود: «ラジさんの しゃしん» یعنی «عکسِ راج». مثال: «やまださんの しゃしんです。» یعنی «این عکسِ یامادا است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-07-vocab-dare-b1': {
      id: 'ex-stn-l02a-07-vocab-dare-b1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-07-vocab-dare:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'راج عکسِ گروهیِ همکارانش را از کیفش بیرون می‌آورد و روی میز می‌گذارد. این عکس مالِ خودِ راج است. جملهٔ ناتمام را کامل کن.',
      promptJa: 'ラジさんの ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'しゃしん',
        },
        {
          id: 'o2',
          label: 'しりょう',
        },
        {
          id: 'o3',
          label: 'おちゃ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['ラジさんの', null, 'です。'],
      distractorRationaleFa: {
        o2: '«しりょう» چیزی است که راج به خانهٔ یامادا آورده است؛ زبان‌آموزی که چیزهای راج را با هم می‌آمیزد ممکن است آن را جای عکس بگذارد. اما در این موقعیت راج عکس را روی میز می‌گذارد، نه مدارک را.',
        o3: 'زبان‌آموزی که واژه‌های تازهٔ این بخش‌ها را با هم می‌آمیزد ممکن است نامِ چایِ تعارف‌شده در مکالمه را انتخاب کند؛ اما راج در این موقعیت چیزی را روی میز می‌گذارد که عکس است، نه نوشیدنی.',
      },
      feedback: {
        f1Fa: 'از خودت بپرس: چیزی که راج روی میز می‌گذارد به کدام‌یک از چیزهای این بخش می‌ماند؟ سپس نامِ ژاپنی آن را در گزینه‌ها پیدا کن.',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ کدام‌یک با چیزی که راج روی میز گذاشته می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «しゃしん». «しゃしん» یعنی عکس و با نشانِ پیوند به صاحبش وصل می‌شود: «ラジさんの しゃしんです。» یعنی «این عکسِ راج است». مثال: «やまださんの しゃしんです。» یعنی «این عکسِ یامادا است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-07-vocab-dare-b2': {
      id: 'ex-stn-l02a-07-vocab-dare-b2',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-07-vocab-dare:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'یامادا به عکسِ گروهیِ همکارانِ راج نگاه می‌کند و نمی‌داند کدام‌یک خودِ راج است. می‌خواهد بپرسد «کدام‌یک راج است؟» پرسشِ یامادا را با کاشی‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'ラジさんは',
        },
        {
          id: 't1',
          ja: 'だれ',
        },
        {
          id: 't2',
          ja: 'ですか',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'اول مشخص کن پرسش دربارهٔ کدام شخص است؛ بعد ببین کدام کاشی نام او را با نشانِ موضوع نشان می‌دهد.',
        f2HintFa:
          'کاشیِ پرسشی را جدا کن؛ بعد هر ترتیب را بلند بخوان و با جمله‌های پرسشی‌ای که در مکالمه دیدی مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «ラジさんは だれですか。» یعنی «کدام‌یک راج است؟» نام شخص با «は» اول می‌آید، بعد «だれ» و در پایان «ですか». مثال: «やまださんは だれですか。» یعنی «کدام‌یک یامادا است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-07-vocab-dare-x1': {
      id: 'ex-stn-l02a-07-vocab-dare-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-07-vocab-dare:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'یامادا به عکسِ قدیمیِ خانواده‌اش روی میز اشاره می‌کند و می‌گوید «わたしの しゃしんです。» منظورش چیست؟',
      options: [
        {
          id: 'o1',
          label: 'این عکس، عکسِ راج است',
        },
        {
          id: 'o2',
          label: 'این عکس، عکسِ خودِ گوینده است',
        },
        {
          id: 'o3',
          label: 'این عکس، خودِ گوینده است',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'چون در همین بخش از عکسِ همکارانِ راج هم حرف زده شد، زبان‌آموز ممکن است عکس روی میز را با آن عکس اشتباه بگیرد؛ اما یامادا می‌گوید «わたし»، یعنی عکسِ خودش.',
        o3: 'زبان‌آموزی که «の» را نشانِ یکی‌بودن دو چیز می‌گیرد این را برمی‌دارد؛ اما «わたしの しゃしん» یعنی «عکسِ من» و «の» مالکیت را می‌سازد: عکس مالِ گوینده است، نه خودِ او. اگر به‌جای «の» نشان «は» می‌آمد، جمله «わたしは しゃしんです。» می‌شد و یعنی «من عکس هستم»؛ این هم معنای این گزینه نیست.',
      },
      feedback: {
        f1Fa: 'هر سه گزینه دربارهٔ یک عکس حرف می‌زنند و فقط در یک نقطه با هم فرق دارند. بخشِ پیش از «しゃしん» در جملهٔ یامادا را پیدا کن: آن بخش کدام واژه است؟',
        f2HintFa:
          'بخشِ پیش از «しゃしん» را جداگانه بخوان: یامادا در آنجا از خودش حرف می‌زند یا از راج؟ سپس سه گزینه را با آن بسنج.',
        f3ExplainFa:
          'پاسخ: «این عکس، عکسِ خودِ گوینده است». «わたしの しゃしんです。» یعنی «عکسِ من است»؛ یامادا «わたし» (من) را با «の» به واژهٔ «عکس» وصل می‌کند. مثال: «ラジさんの しゃしんです。» یعنی «این عکسِ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-08-vocab-kasa-m1': {
      id: 'ex-stn-l02a-08-vocab-kasa-m1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-08-vocab-kasa:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«かさ» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'کیف',
        },
        {
          id: 'o2',
          label: 'شرکت',
        },
        {
          id: 'o3',
          label: 'چتر',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«かばん» (کیف) واژهٔ تازهٔ دیگر همین بخش است و با «かさ» هم شروع می‌شود؛ زبان‌آموزی که دو واژهٔ تازه را با هم می‌آمیزد ممکن است جایش را عوض کند.',
        o2: '«かいしゃ» (شرکت) هم با «かさ» در حرف اول شبیه است و در همین فصل آمده است؛ زبان‌آموزی که فقط حرف اولِ «かさ» را به یاد دارد ممکن است آن را با شرکت اشتباه بگیرد.',
      },
      feedback: {
        f1Fa: 'این واژه با «かばん»، واژهٔ دیگر این بخش، در حرف اول شبیه است. هر گزینه را با شکلِ «かさ» بسنج: کدام گزینه با این واژه می‌خواند؟',
        f2HintFa:
          'هر گزینه را جداگانه به خودت بگو و از خودت بپرس: این معنا به کدام واژهٔ ژاپنی تعلق دارد؟ سپس آن واژه را با «かさ» مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «چتر». «かさ» یعنی چتر و با نشانِ پیوند به صاحبش وصل می‌شود: «わたしの かさ» یعنی «چترِ من». مثال: «ラジさんの かさ» یعنی «چترِ راج». «かばん» یعنی کیف.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-08-vocab-kasa-m2': {
      id: 'ex-stn-l02a-08-vocab-kasa-m2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-08-vocab-kasa:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'یامادا به کیفِ روی صندلی اشاره می‌کند و می‌پرسد آیا این کیفِ راج است. راج پاسخ می‌دهد و می‌گوید این کیفِ خودش است. جملهٔ راج را کامل کن.',
      promptJa: 'わたしの ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'しりょう',
        },
        {
          id: 'o2',
          label: 'かばん',
        },
        {
          id: 'o3',
          label: 'かさ',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['わたしの', null, 'です。'],
      distractorRationaleFa: {
        o1: 'مدارکِ کار در کیفِ راج بود و زبان‌آموزی که چیزِ داخلِ کیف را با خودِ کیف یکی می‌گیرد این واژه را برمی‌گزیند؛ اما «しりょう» مدارک است، نه کیفی که آن‌ها را در خود جای می‌دهد.',
        o3: '«かさ» با واژهٔ تازهٔ دیگر همین بخش در حرف اول شبیه است؛ زبان‌آموزی که آن‌ها را با هم می‌آمیزد ممکن است جایشان را عوض کند. اما «かさ» چتر است و چیزی که راج دربارهٔ آن پاسخ می‌دهد کیفِ روی صندلی است، نه چترِ کنار در.',
      },
      feedback: {
        f1Fa: 'یامادا به چه چیزی اشاره می‌کند و دربارهٔ مالکِ چه چیزی می‌پرسد؟ پاسخِ راج دربارهٔ همان چیز است.',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جملهٔ راج را بلند بخوان؛ کدام‌یک چیزی است که یامادا به آن اشاره کرده و راج آن را مالِ خودش می‌داند؟',
        f3ExplainFa:
          'پاسخ: «かばん». «わたしの かばんです。» یعنی «این کیفِ من است»؛ «かばん» کیفی است که کاغذها و وسایل را در آن می‌گذاری و با نشانِ پیوند به صاحبش وصل می‌شود. مثال: «ラジさんの かばんです。» یعنی «کیفِ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-08-vocab-kasa-c1': {
      id: 'ex-stn-l02a-08-vocab-kasa-c1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-08-vocab-kasa:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'راج از جای خود به جای چترِ کنار در نگاه می‌کند و چیزی را می‌بیند که آنجا ایستاده است. می‌خواهد بپرسد آیا آن چیز مالِ یامادا است. پرسشِ راج را کامل کن.',
      promptJa: 'やまださんの ＿＿ ですか。',
      options: [
        {
          id: 'o1',
          label: 'かばん',
        },
        {
          id: 'o2',
          label: 'かさ',
        },
        {
          id: 'o3',
          label: 'かいしゃ',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['やまださんの', null, 'ですか。'],
      distractorRationaleFa: {
        o1: '«かばん» واژهٔ تازهٔ دیگر همین بخش است و با واژهٔ چتر در حرف اول شبیه است؛ زبان‌آموزی که دو واژه را با هم می‌آمیزد ممکن است جایش را عوض کند. اما «かばん» یعنی کیف و کیفِ راج روی صندلیِ کنار اوست؛ چیزی که راج به آن اشاره می‌کند در جای چتر ایستاده است.',
        o3: '«かいしゃ» (شرکت) با واژهٔ چتر در حرف اول شبیه است و پیش‌تر در همین فصل آمده؛ زبان‌آموزی که فقط حرف اولِ آن واژه به یاد دارد ممکن است این را انتخاب کند. اما «かいしゃ» شرکت است و در جای چتر نمی‌ایستد.',
      },
      feedback: {
        f1Fa: 'راج به چیزی که در جای چتر ایستاده اشاره می‌کند، نه به کیفِ خودش. آن چیز در این بخش واژهٔ ژاپنی خودش را دارد؛ نامش را در گزینه‌ها پیدا کن.',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ کدام‌یک با چیزی که راج به آن اشاره کرده می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «かさ». «やまださんの かさですか。» یعنی «آیا این چترِ یامادا است؟»؛ «かさ» یعنی چتر و با نشانِ پیوند به صاحبش وصل می‌شود. مثال: «ラジさんの かさですか。» یعنی «آیا این چترِ راج است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-08-vocab-kasa-b1': {
      id: 'ex-stn-l02a-08-vocab-kasa-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-08-vocab-kasa:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'یامادا پاسخ می‌دهد و می‌گوید آن چتر مالِ خودش است. جملهٔ یامادا را با کاشی‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'はい',
        },
        {
          id: 't1',
          ja: 'わたしの',
        },
        {
          id: 't2',
          ja: 'かさ',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'گوینده کیست و دربارهٔ مالکِ چه چیزی حرف می‌زند؟ کاشی‌ها را با همین دو نکته بسنج.',
        f2HintFa:
          'کاشیِ پاسخِ کوتاه را جدا کن؛ بقیهٔ کاشی‌ها را در هر ترتیبی که به ذهنت می‌رسد بلند بخوان و با جمله‌های مالکیتِ همین فصل مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «はい、わたしの かさです。» یعنی «بله، این چترِ من است». صاحب اول می‌آید، بعد چیز و در پایان «です». مثال: «ラジさんの かばんです。» یعنی «کیفِ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-08-vocab-kasa-b2': {
      id: 'ex-stn-l02a-08-vocab-kasa-b2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-08-vocab-kasa:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'نزدیک جای چترِ کنار در، کیفی دیگری ایستاده است. راج به آن اشاره می‌کند و می‌پرسد آیا مالِ یامادا است. یامادا پاسخ می‌دهد: «わたしの かばんでは ありません。» منظورش چیست؟',
      options: [
        {
          id: 'o1',
          label: 'این کیف مالِ یامادا نیست',
        },
        {
          id: 'o2',
          label: 'این کیف مالِ یامادا است',
        },
        {
          id: 'o3',
          label: 'این چتر مالِ یامادا نیست',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'زبان‌آموزی که «では ありません» را از فصل قبل به یاد ندارد یا آن را نادیده می‌گیرد، جمله را مثبت می‌خواند؛ اما «では ありません» جمله را منفی می‌کند و یعنی «مالِ یامادا نیست».',
        o3: 'چون در همین بخش از چترِ یامادا هم حرف زده شد، زبان‌آموز ممکن است چیزهایی را که مالِ یامادا هستند با هم اشتباه بگیرد؛ اما یامادا دربارهٔ کیفی حرف می‌زند که راج به آن اشاره کرده است.',
      },
      feedback: {
        f1Fa: 'راج دربارهٔ چه چیزی می‌پرسد؟ پاسخِ یامادا دربارهٔ مالکِ چه چیزی است؟',
        f2HintFa:
          'هر گزینه را جداگانه کنار جملهٔ پاسخ بخوان؛ کدام‌یک با همهٔ بخش‌های آن جمله، از جمله پایانش، می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «این کیف مالِ یامادا نیست». «では ありません» جمله را منفی می‌کند: «わたしの かばんでは ありません。» یعنی «این کیفِ من نیست». مثال: «わたしの かさでは ありません。» یعنی «این چترِ من نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-08-vocab-kasa-x1': {
      id: 'ex-stn-l02a-08-vocab-kasa-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-08-vocab-kasa:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'راج می‌گوید کیفِ روی صندلی مالِ خودش است؛ سپس چترِ یامادا را نشان می‌دهد و می‌پرسد مالِ یامادا است یا نه. این دو جمله به ترتیب کدام‌اند؟',
      options: [
        {
          id: 'o1',
          label: 'わたしの かばんです。 やまださんの かさですか。',
        },
        {
          id: 'o2',
          label: 'わたしの かさです。 やまださんの かばんですか。',
        },
        {
          id: 'o3',
          label: 'やまださんの かばんです。 わたしの かさですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'زبان‌آموزی که «かさ» و «かばん» را با هم می‌آمیزد نامِ دو چیز را جابه‌جا می‌گذارد؛ اما چیزی که روی صندلی است کیف است و چیزی که در جای چتر ایستاده چتر.',
        o3: 'زبان‌آموزی که گویندهٔ هر جمله را درست نسنجیده باشد صاحب‌ها را جابه‌جا می‌کند؛ اما راج دربارهٔ کیفِ خودش با «わたしの» حرف می‌زند و دربارهٔ چترِ یامادا با «やまださんの» می‌پرسد.',
      },
      feedback: {
        f1Fa: 'برای هر جمله از خودت بپرس: گوینده کیست و دربارهٔ مالکِ چه چیزی حرف می‌زند؟',
        f2HintFa:
          'نامِ هر چیز را در هر گزینه جداگانه پیدا کن و با چیزی که راج به آن اشاره می‌کند مقایسه کن؛ سپس صاحبِ هر چیز را بسنج.',
        f3ExplainFa:
          'پاسخ: «わたしの かばんです。 やまださんの かさですか。» قاعده: صاحب اول می‌آید و بعد نامِ چیز. مثال: «ラジさんの かばんです。» یعنی «کیفِ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-09-vocab-zasshi-m1': {
      id: 'ex-stn-l02a-09-vocab-zasshi-m1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-09-vocab-zasshi:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'یامادا به نشریهٔ رنگی‌ای روی میز اشاره می‌کند که هر ماه چاپ می‌شود و نامش را می‌گوید. جملهٔ یامادا را کامل کن.',
      promptJa: '＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'しんぶん',
        },
        {
          id: 'o2',
          label: 'ざっし',
        },
        {
          id: 'o3',
          label: 'しりょう',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: [null, 'です。'],
      distractorRationaleFa: {
        o1: 'هر دو واژه به چیزهای چاپیِ روی میز اشاره دارند و زبان‌آموز آن‌ها را با هم جابه‌جا می‌کند؛ اما «しんぶん» روزنامه است که هر روز چاپ می‌شود، نه نشریهٔ ماهانهٔ رنگی.',
        o3: 'راج مدارکِ کار را به خانهٔ یامادا آورده و چون مجله هم از کاغذ است، این واژه به ذهن می‌آید؛ اما «しりょう» به برگه‌های لازم برای کار گفته می‌شود، نه به نشریهٔ رنگی.',
      },
      feedback: {
        f1Fa: 'به دو ویژگیِ چیزی که توصیف شده نگاه کن: چند وقت یک‌بار چاپ می‌شود و چه شکلی است؟',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و جملهٔ یامادا را بلند بخوان؛ سپس آن را با آن دو ویژگی بسنج.',
        f3ExplainFa:
          'پاسخ: «ざっし». «ざっし» یعنی مجله؛ نشریه‌ای رنگی که معمولاً هفتگی یا ماهانه چاپ می‌شود: «ラジさんの ざっし» یعنی «مجلهٔ راج». مثال: «わたしの ざっしです。» یعنی «مجلهٔ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-09-vocab-zasshi-m2': {
      id: 'ex-stn-l02a-09-vocab-zasshi-m2',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-09-vocab-zasshi:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«しんぶん» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'برگه‌های خبریِ روزانه',
        },
        {
          id: 'o2',
          label: 'نشریهٔ رنگیِ ماهانه',
        },
        {
          id: 'o3',
          label: 'برگه‌های لازم برای کار',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'هر دو واژه نشریهٔ چاپی‌اند و روی میزِ یامادا کنار هم دیده می‌شوند؛ اما این توصیف به «ざっし» می‌خواند که معمولاً ماهانه یا هفتگی است.',
        o3: 'راج مدارکِ کار را به خانهٔ یامادا آورده و چون هر دو از کاغذند، این گزینه به ذهن می‌آید؛ اما این توصیف به «しりょう» می‌خواند، نه به این واژه.',
      },
      feedback: {
        f1Fa: 'هر دو چیزِ چاپیِ روی میز را در نظر بگیر: یکی هر روز و دیگری هر ماه چاپ می‌شود. نامِ ژاپنیِ کدام‌یک از آن دو را پرسیده‌ای؟',
        f2HintFa:
          'هر گزینه را جداگانه به خودت بگو و از خودت بپرس: این توصیف مالِ کدام واژهٔ ژاپنی است؟ سپس آن واژه را با واژه‌ای که معنایش را پرسیده‌ای مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «برگه‌های خبریِ روزانه». «しんぶん» یعنی روزنامه؛ کاغذِ خبری‌ای که هر روز چاپ می‌شود. مثال: «やまださんの しんぶんです。» یعنی «روزنامهٔ یامادا است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-09-vocab-zasshi-b1': {
      id: 'ex-stn-l02a-09-vocab-zasshi-b1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-09-vocab-zasshi:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'یامادا روزنامهٔ امروزِ روی میز را نشان می‌دهد و می‌گوید این روزنامه مالِ خودش است. جملهٔ یامادا را کامل کن.',
      promptJa: 'わたしの ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'しんぶん',
        },
        {
          id: 'o2',
          label: 'ざっし',
        },
        {
          id: 'o3',
          label: 'しりょう',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['わたしの', null, 'です。'],
      distractorRationaleFa: {
        o2: 'هر دو واژه نشریهٔ چاپی‌اند و روی همین میز کنار هم دیده می‌شوند؛ زبان‌آموزی که دو واژهٔ تازهٔ این بخش را با هم می‌آمیزد ممکن است جایش را عوض کند. اما «ざっし» مجله است، نه روزنامهٔ هر روز.',
        o3: 'راج مدارکِ کار را به خانهٔ یامادا آورده و این واژه را پیش‌تر با مدارکِ راج دیدی؛ اما مدارک برگه‌های لازم برای کارند و روزنامه نیستند.',
      },
      feedback: {
        f1Fa: 'به چیزی که یامادا نشان می‌دهد نگاه کن: چند وقت یک‌بار چاپ می‌شود و چه ظاهری دارد؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جملهٔ یامادا را بلند بخوان؛ با کدام واژه، حرفِ یامادا دربارهٔ یک چیزِ چاپیِ روزانه است؟',
        f3ExplainFa:
          'پاسخ: «しんぶん». «しんぶん» یعنی روزنامه و با نشانِ پیوند به صاحبش وصل می‌شود: «わたしの しんぶんです。» یعنی «روزنامهٔ من است». مثال: «ラジさんの しんぶんです。» یعنی «روزنامهٔ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-09-vocab-zasshi-b2': {
      id: 'ex-stn-l02a-09-vocab-zasshi-b2',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-09-vocab-zasshi:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'راج مجلهٔ رنگیِ روی میز را نشان می‌دهد و می‌پرسد آیا مالِ یامادا است. یامادا پاسخ می‌دهد که آن مجله مالِ او نیست. جملهٔ یامادا را با کاشی‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'わたしの',
        },
        {
          id: 't1',
          ja: 'ざっしでは',
        },
        {
          id: 't2',
          ja: 'ありません',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'اول از خودت بپرس: دربارهٔ چه چیزی و چه کسی حرف می‌زنیم؟ کاشیِ صاحب و کاشیِ نامِ مجله را جدا کن.',
        f2HintFa:
          'هر کاشی را جداگانه بلند بخوان و از خودت بپرس: کدام‌یک صاحب را می‌گوید، کدام‌یک چیز را و کدام‌یک رد کردن را؟ سپس ترتیب را با جمله‌های مالکیتِ همین فصل مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «わたしの ざっしでは ありません。» یعنی «این مجلهٔ من نیست». صاحب اول می‌آید، بعد نامِ چیز و در پایان «では ありません». مثال: «わたしの かばんでは ありません。» یعنی «این کیفِ من نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-09-vocab-zasshi-x1': {
      id: 'ex-stn-l02a-09-vocab-zasshi-x1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-09-vocab-zasshi:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'راج به چیزی چاپی روی میز اشاره می‌کند و می‌پرسد آیا مجله است. یامادا پاسخ می‌دهد که آن چیز مجله نیست و روزنامه است. جملهٔ یامادا را کامل کن.',
      promptJa: 'やまださん： ＿＿ では ありません。 しんぶんです。',
      options: [
        {
          id: 'o1',
          label: 'しゃしん',
        },
        {
          id: 'o2',
          label: 'ざっし',
        },
        {
          id: 'o3',
          label: 'しんぶん',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['やまださん：', null, 'では', 'ありません。', 'しんぶんです。'],
      distractorRationaleFa: {
        o1: '«しゃしん» یعنی «عکس»؛ این واژه از نظر شکل و صدا شبیهِ واژه‌ای است که راج دربارهٔ آن می‌پرسد، ولی راج دربارهٔ مجله پرسیده است، نه دربارهٔ عکسی که با دوربین گرفته شده.',
        o3: 'کسی که فقط واژهٔ «روزنامه» را در خودِ پرسش می‌بیند این را برمی‌دارد؛ اما با این انتخاب جملهٔ یامادا می‌شود «روزنامه نیست، روزنامه است» که با خودش نمی‌خواند. واژهٔ نیمهٔ دومِ جمله را بخوان؛ روزنامه همان‌جاست و جای خالی چیزِ دیگری می‌خواهد.',
      },
      feedback: {
        f1Fa: 'جملهٔ یامادا دو بخش دارد. نیمهٔ دوم را جداگانه بلند بخوان و ببین دربارهٔ چه چیزی است؛ بعد به جای خالی در نیمهٔ اول نگاه کن.',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و دو بخشِ جمله را پشت‌سرهم بلند بخوان؛ با کدام گزینه دو بخش با هم و با پاسخی که یامادا می‌دهد می‌خوانند؟',
        f3ExplainFa:
          'پاسخ: «ざっし». «ざっしでは ありません。 しんぶんです。» یعنی «مجله نیست؛ روزنامه است». «では ありません» جمله را منفی می‌کند و اسمِ پیش از آن همان چیزی است که رد می‌شود. مثال: «おちゃでは ありません。» یعنی «چای نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-10-vocab-drinks-m1': {
      id: 'ex-stn-l02a-10-vocab-drinks-m1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-10-vocab-drinks:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«みず» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'نوشیدنیِ شیرینِ میوه‌ای',
        },
        {
          id: 'o2',
          label: 'چایِ دم‌شده با رنگ تیره',
        },
        {
          id: 'o3',
          label: 'مایعِ بی‌رنگ و بی‌مزه',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: 'در فارسی «آب‌میوه» هم با «آب» شروع می‌شود و ممکن است این گزینه به ذهن بیاید؛ اما این توصیف به «ジュース» می‌خواند و «みず» نوشیدنیِ ساده و بی‌رنگ است.',
        o2: 'در مکالمه تنها نوشیدنیِ معرفی‌شده چای بود و ممکن است هر نوشیدنی را با آن یکی بگیریم؛ اما این توصیف به «こうちゃ» می‌خواند و «みず» نه رنگ دارد و نه مزه.',
      },
      feedback: {
        f1Fa: 'این واژه را برای خودت بلند بخوان؛ کدام نوشیدنیِ این فصل با این نام خوانده می‌شود؟',
        f2HintFa:
          'هر گزینه را جداگانه بخوان و از خودت بپرس: این توصیف با کدام نامِ ژاپنیِ نوشیدنی می‌خواند؟ سپس همان را با واژه‌ای که معنایش را پرسیده‌ای بسنج.',
        f3ExplainFa:
          'پاسخ: «مایعِ بی‌رنگ و بی‌مزه». «みず» یعنی آب و با نشانِ پیوند به صاحبش وصل می‌شود: «わたしの みず» یعنی «آبِ من». مثال: «ラジさんの みずです。» یعنی «این آبِ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-10-vocab-drinks-m2': {
      id: 'ex-stn-l02a-10-vocab-drinks-m2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-10-vocab-drinks:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'یامادا چایِ سیاهی دم کرده است؛ رنگش تیره است و با برگ‌های تخمیرشده درست می‌شود. او به لیوان آن اشاره می‌کند و نامش را می‌گوید. جملهٔ یامادا را کامل کن.',
      promptJa: '＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'おちゃ',
        },
        {
          id: 'o2',
          label: 'ジュース',
        },
        {
          id: 'o3',
          label: 'こうちゃ',
        },
      ],
      correctOptionId: 'o3',
      clozeTokens: [null, 'です。'],
      distractorRationaleFa: {
        o1: 'چایِ تعارف‌شده در مکالمه با این واژه نام‌گذاری شده و زبان‌آموز ممکن است هر چای را با آن یکی بگیرد؛ اما «おちゃ» معمولاً چایِ سبز ژاپنی است و چای سیاه واژهٔ خودش را دارد.',
        o2: '«ジュース» تازه آمده و کنار دو نوشیدنیِ دیگر روی میزِ یامادا دیده شده است؛ اما نوشیدنیِ میوه است، نه چایِ دم‌شده با رنگ تیره.',
      },
      feedback: {
        f1Fa: 'به نوشیدنی‌ای که یامادا دم کرده نگاه کن: از چه چیزی درست شده و چه رنگی دارد؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جملهٔ یامادا را بلند بخوان؛ کدام‌یک با چیزی که یامادا دم کرده و در لیوان ریخته می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «こうちゃ». «こうちゃ» یعنی چای سیاه؛ چای با برگ‌های تخمیرشده و رنگ تیره: «わたしの こうちゃです。» یعنی «این چایِ سیاهِ من است». مثال: «やまださんの こうちゃです。» یعنی «این چایِ سیاهِ یامادا است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-10-vocab-drinks-b1': {
      id: 'ex-stn-l02a-10-vocab-drinks-b1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-10-vocab-drinks:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'یامادا به لیوانِ زردرنگی که پیشِ راج است نگاه می‌کند و می‌خواهد بپرسد آیا آن آب‌میوه است. پرسشِ یامادا را کامل کن.',
      promptJa: 'ラジさんの ＿＿ ですか。',
      options: [
        {
          id: 'o1',
          label: 'みず',
        },
        {
          id: 'o2',
          label: 'ジュース',
        },
        {
          id: 'o3',
          label: 'おちゃ',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['ラジさんの', null, 'ですか。'],
      distractorRationaleFa: {
        o1: 'در فارسی «آب‌میوه» با «آب» شروع می‌شود و این واژه برای نوشیدنیِ میوه‌ای به ذهن می‌آید؛ اما «みず» فقط آبِ ساده است و رنگ و مزهٔ میوه ندارد.',
        o3: 'چایِ تعارف‌شده در مکالمه با این واژه نام‌گذاری شده و زبان‌آموز ممکن است هر لیوانِ روی میز را با آن یکی بگیرد؛ اما «おちゃ» چای است و از برگ دم می‌شود، نه از میوه.',
      },
      feedback: {
        f1Fa: 'به رنگ و جنسِ نوشیدنی در پرسش نگاه کن: از چه چیزی گرفته شده است؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ با کدام واژه، پرسشِ یامادا دربارهٔ یک نوشیدنیِ میوه‌ای است؟',
        f3ExplainFa:
          'پاسخ: «ジュース». «ジュース» یعنی آب‌میوه و با نشانِ پیوند به صاحبش وصل می‌شود: «ラジさんの ジュースですか。» یعنی «آیا این آب‌میوهٔ راج است؟» مثال: «わたしの ジュースです。» یعنی «این آب‌میوهٔ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-10-vocab-drinks-b2': {
      id: 'ex-stn-l02a-10-vocab-drinks-b2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-10-vocab-drinks:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'راج به لیوانی اشاره می‌کند و می‌پرسد آیا آب‌میوه است. یامادا می‌گوید نه، این آب است. کدام واژه در جای خالی می‌نشیند؟',
      promptJa: 'ラジさん： ジュースですか。 やまださん： いいえ、 ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'みず',
        },
        {
          id: 'o2',
          label: 'おちゃ',
        },
        {
          id: 'o3',
          label: 'こうちゃ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['ラジさん：', 'ジュースですか。', 'やまださん：', 'いいえ、', null, 'です。'],
      distractorRationaleFa: {
        o2: 'چایِ تعارف‌شده در مکالمه با این واژه نام‌گذاری شده و زبان‌آموز ممکن است هر لیوانِ روی میز را چای بداند؛ اما یامادا پاسخِ راج را رد می‌کند و می‌گوید این آب است؛ چای نوشیدنیِ دیگری بود.',
        o3: 'این نوشیدنی هم تازه آمده و رنگ تیره‌ای دارد؛ اما یامادا می‌گوید این آب است و آب نه از برگ دم می‌شود و نه رنگ تیره دارد.',
      },
      feedback: {
        f1Fa: 'به جوابِ میزبان نگاه کن: او چه چیزی را رد می‌کند و در پاسخ چه می‌گوید؟',
        f2HintFa:
          'واژه‌ای که دربارهٔ آن پرسیده شده را دوباره بخوان؛ میزبان با «いいえ» جواب می‌دهد. حالا هر گزینه را در جای خالی بگذار و با جملهٔ پرسش مقایسه کن: کدام واژه با این جواب می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «みず». «いいえ、みずです。» یعنی «نه، آب است»؛ «みず» نوشیدنیِ بی‌رنگ و بی‌مزه است و با دو نوع چای فرق دارد. مثال: «やまださんの みずです。» یعنی «این آبِ یامادا است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-10-vocab-drinks-x1': {
      id: 'ex-stn-l02a-10-vocab-drinks-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-10-vocab-drinks:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'یامادا چای سیاه را کنار خودش می‌گذارد و آب‌میوه را جلوی راج می‌گذارد. به لیوانِ راج اشاره می‌کند و می‌خواهد بگوید این آب‌میوه مالِ راج است. یامادا چه می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'ラジさんの ジュースです。',
        },
        {
          id: 'o2',
          label: 'ラジさんの こうちゃです。',
        },
        {
          id: 'o3',
          label: 'やまださんの ジュースです。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'چای سیاه را یامادا کنار خودش گذاشته است؛ این گزینه نامِ نوشیدنی را با لیوانِ دیگر جابه‌جا می‌کند؛ اما نوشیدنیِ جلوی راج آب‌میوه است و نامش چای نیست.',
        o3: 'آب‌میوه را یامادا جلوی راج گذاشته است؛ این گزینه صاحبِ نوشیدنی را اشتباه می‌گیرد و آب‌میوه را به یامادا می‌دهد، نه به راج.',
      },
      feedback: {
        f1Fa: 'به دو چیز در صحنه نگاه کن: یامادا چه نوشیدنی‌ای را جلوی راج گذاشته و چه نوشیدنی‌ای را کنار خودش گذاشته است؟',
        f2HintFa:
          'هر گزینه را از زبان یامادا بخوان و دو چیز را جدا کن: مالکِ نوشیدنی و نامِ نوشیدنی. هر گزینه را با صحنه بسنج؛ کدام‌یک هر دو را درست می‌گوید؟',
        f3ExplainFa:
          'پاسخ: «ラジさんの ジュースです。» یعنی «این آب‌میوهٔ راج است». «ジュース» با نشانِ پیوند به صاحبش وصل می‌شود. مثال: «ラジさんの みずです。» یعنی «این آبِ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-11-grammar-kono-k2': {
      id: 'ex-stn-l02a-11-grammar-kono-k2',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-11-grammar-kono:function',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'راج می‌گوید «このひとは だれですか。» او با این جمله چه می‌کند؟',
      options: [
        {
          id: 'o1',
          label: 'به یکی از افرادِ عکس اشاره می‌کند و می‌پرسد که او کیست',
        },
        {
          id: 'o2',
          label: 'یکی از افرادِ عکس را به یامادا معرفی می‌کند و می‌گوید او کیست',
        },
        {
          id: 'o3',
          label: 'می‌پرسد آیا آن شخصِ داخل عکس یامادا است یا یک نفر دیگر',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'زبان‌آموزی که «だれ» را در جمله نمی‌بیند جمله را خبری می‌خواند و آن را معرفی می‌پندارد؛ اما «だれですか。» پرسش است و گوینده هویت شخص را نمی‌داند.',
        o3: 'زبان‌آموزی که فقط به پایان جمله نگاه می‌کند آن را پرسش بله‌وخیر می‌گیرد؛ اما «だれ» پرسش «چه کسی» است و پاسخش یک نام است، نه انتخاب بین دو نفر.',
      },
      feedback: {
        f1Fa: 'جملهٔ داخل نقل‌قول را یک بار آهسته دوباره بخوان؛ بعد صحنه را تصور کن: راج، میز و عکس.',
        f2HintFa:
          'هر گزینه را کنار همان جمله بگذار؛ واژه‌های جمله با کدام گزینه جور درمی‌آیند؟ راج در پایان جمله از یامادا چه چیزی را می‌خواهد بداند؟',
        f3ExplainFa:
          'پاسخ: به یکی از افرادِ عکس اشاره می‌کند و می‌پرسد که او کیست. «この» پیش از نام می‌آید و به چیزی نزدیک گوینده اشاره می‌کند: «このひとは だれですか。» مثال: «このひとは やまださんですか。» یعنی «این شخص یامادا است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-11-grammar-kono-k5': {
      id: 'ex-stn-l02a-11-grammar-kono-k5',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-11-grammar-kono:contrast',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'راج کیف یامادا را از روی زمین برداشته و در دست دارد. یامادا به آن اشاره می‌کند و می‌گوید: «آن کیف، کیفِ من است». کدام گزینه در جای خالی می‌نشیند؟',
      promptJa: '＿＿ わたしの かばんです。',
      options: [
        {
          id: 'o1',
          label: 'このかばんは',
        },
        {
          id: 'o2',
          label: 'そのかばんは',
        },
        {
          id: 'o3',
          label: 'あのかばんは',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: [null, 'わたしの', 'かばんです。'],
      distractorRationaleFa: {
        o1: 'این گزینه به چیزی نزدیک گوینده اشاره می‌کند؛ زبان‌آموزی که فاصله را فقط از دید خودش می‌سنجد آن را برمی‌گزیند، اما کیف در دست راج است، یعنی نزدیک شنونده.',
        o3: 'این گزینه به چیزی دور از گوینده و شنونده اشاره می‌کند؛ زبان‌آموزی که هر چیزی را که «آن» است با اشاره‌گرِ دور نشان می‌دهد آن را برمی‌گزیند، اما کیف نزدیک شنونده است و دور نیست.',
      },
      feedback: {
        f1Fa: 'به وضعیتِ پرسش نگاه کن: کیف در دست چه کسی است و چه کسی دارد حرف می‌زند؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جمله را از زبان یامادا بخوان؛ کیف نسبت به یامادا و نسبت به راج در چه فاصله‌ای است؟',
        f3ExplainFa:
          'پاسخ: «そのかばんは». چیزی که نزدیک شنونده است با «その» و نامش نشان داده می‌شود: «そのかばんは わたしの かばんです。»؛ مثال: «そのおちゃは やまださんの おちゃです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-11-grammar-kono-b1': {
      id: 'ex-stn-l02a-11-grammar-kono-b1',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-11-grammar-kono:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'روی میز چند لیوان چای است. میزبان می‌گوید چای تو هم روی میز است، اما نمی‌گوید کدام‌یک. تو می‌پرسی: «کدام چای؟» کدام گزینه در جای خالی می‌نشیند؟',
      promptJa: '＿＿ ですか。',
      options: [
        {
          id: 'o1',
          label: 'このおちゃ',
        },
        {
          id: 'o2',
          label: 'そのおちゃ',
        },
        {
          id: 'o3',
          label: 'どのおちゃ',
        },
      ],
      correctOptionId: 'o3',
      clozeTokens: [null, 'ですか。'],
      distractorRationaleFa: {
        o1: 'این گزینه به یک لیوان مشخص نزدیک گوینده اشاره می‌کند، یعنی «این چای؟»؛ اما تو هیچ لیوانی را نشان نمی‌دهی و می‌خواهی میزبان خودش بگوید کدام‌یک چای توست.',
        o2: 'این گزینه به یک لیوان مشخص نزدیک شنونده اشاره می‌کند، یعنی «آن چای؟»؛ اما پرسش تو دربارهٔ یک لیوان مشخص نیست و میزبان باید خودش یکی را معرفی کند.',
      },
      feedback: {
        f1Fa: 'به وضعیتِ پرسش نگاه کن: تو هیچ لیوانی را نشان نمی‌دهی و هنوز نمی‌دانی کدام‌یک چای توست؛ میزبان باید آن را مشخص کند.',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جمله را از زبان خودت بخوان. با کدام گزینه جمله دربارهٔ یک لیوانِ معین است و با کدام دربارهٔ انتخابِ یکی از چند لیوان؟ آن را با صحنه بسنج.',
        f3ExplainFa:
          'پاسخ: «どのおちゃ». برای پرسیدن «کدام …؟»، «どの» با نام چیز می‌آید و تنها نمی‌ماند: «どのおちゃですか。»؛ مثال: «どのかばんですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-11-grammar-kono-b2': {
      id: 'ex-stn-l02a-11-grammar-kono-b2',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-11-grammar-kono:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'یامادا چتر را در دست دارد و به راج می‌گوید: «این چتر، چترِ توست». کاشی‌ها را به ترتیب درست بچین.',
      chunks: [
        {
          id: 't0',
          ja: 'このかさ',
        },
        {
          id: 't1',
          ja: 'は',
        },
        {
          id: 't2',
          ja: 'ラジさんの',
        },
        {
          id: 't3',
          ja: 'かさです',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'اول مشخص کن گوینده به چه چیزی اشاره می‌کند و دربارهٔ آن چه می‌گوید؛ سپس ببین هر کاشی در این جمله چه نقشی دارد.',
        f2HintFa:
          'هر کاشی را جداگانه بخوان و ببین چه چیزی را نشان می‌دهد: صاحبِ چتر، خبرِ جمله، چیزی نزدیک گوینده یا نشانِ موضوع. سپس جمله را با هر ترتیب از زبان یامادا بخوان و طبیعی‌ترین را برگزین.',
        f3ExplainFa:
          'پاسخ: «このかさは ラジさんの かさです。» اشاره‌گر و نامِ چیز در آغاز جمله می‌آیند و نشانِ موضوع «は» پس از آن می‌نشیند؛ خبرِ جمله پیش از «です» می‌آید. مثال: «あのかさは わたしの かさです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-11-grammar-kono-x1': {
      id: 'ex-stn-l02a-11-grammar-kono-x1',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-11-grammar-kono:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کنار در ایستاده‌ای و روزنامه‌ای در دست داری. یامادا کنار میز است؛ یک روزنامه روی میزِ اوست و یکی روی صندلیِ کنار پنجره. یامادا می‌گوید: «あのしんぶんは わたしの しんぶんです。» منظورش کدام روزنامه است؟',
      options: [
        {
          id: 'o1',
          label: 'روزنامه‌ای که تو در دست داری',
        },
        {
          id: 'o2',
          label: 'روزنامه‌ای که روی میز یامادا است',
        },
        {
          id: 'o3',
          label: 'روزنامه‌ای که کنار پنجره است',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: 'زبان‌آموزی که «あの» را با اشاره‌گرِ نزدیک شنونده اشتباه می‌گیرد این را برمی‌گزیند؛ اما روزنامهٔ در دست تو نزدیک شنونده است و «あの» برای چیزی است که از گوینده و شنونده دور است.',
        o2: 'زبان‌آموزی که «あの» را با اشاره‌گرِ نزدیک گوینده اشتباه می‌گیرد این را برمی‌گزیند؛ اما روزنامهٔ روی میز یامادا نزدیک گوینده است و دور نیست.',
      },
      feedback: {
        f1Fa: 'سه روزنامه را در صحنه پیدا کن: یکی در دست تو، یکی روی میز یامادا و یکی کنار پنجره. یامادا با جمله‌اش کدام‌یک را نشان می‌دهد؟',
        f2HintFa:
          'به اشاره‌گرِ آغازِ جملهٔ یامادا نگاه کن: آن اشاره‌گر برای چیزی است که از گوینده و شنونده چه فاصله‌ای دارد؟ سپس همان فاصله را بین سه روزنامه پیدا کن.',
        f3ExplainFa:
          'پاسخ: روزنامه‌ای که کنار پنجره است. «あの» به چیزی اشاره می‌کند که از گوینده و شنونده دور است؛ آن روزنامه نه در دست توست و نه روی میز یامادا. مثال: «あのかさは ラジさんの かさです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-12-invite-m1': {
      id: 'ex-stn-l02a-12-invite-m1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-12-invite:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'مهمان هنوز پشت در ایستاده و تو در را باز نگه داشته‌ای. چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'どうぞ はいってください。',
        },
        {
          id: 'o2',
          label: 'はい。どなたですか。',
        },
        {
          id: 'o3',
          label: 'ごめんください。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را میزبان پشت درِ بسته می‌گوید، پیش از آنکه بداند مهمان کیست؛ اینجا در باز است و مهمان را می‌شناسی، پس او را به داخل فرا می‌خوانی.',
        o3: 'این را کسی می‌گوید که پشت در ایستاده و می‌خواهد وارد شود؛ میزبانِ پشتِ درِ باز این را نمی‌گوید.',
      },
      feedback: {
        f1Fa: 'به وضعیتِ پرسش نگاه کن: مهمان هنوز پشت در است و تو در را نگه داشته‌ای. تو چه نقشی داری؟',
        f2HintFa: 'نقش گوینده را مشخص کن: تو میزبانی یا کسی که تازه رسیده‌ای؟ سپس هر گزینه را با وضعیتِ پرسش بسنج.',
        f3ExplainFa:
          'پاسخ: «どうぞ はいってください。» میزبان با آن مهمان را به داخل فرا می‌خواند و مهمان در پاسخ «おじゃまします。» را می‌گوید. مثال: «やまださん： ラジさん、どうぞ はいってください。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-12-invite-s1': {
      id: 'ex-stn-l02a-12-invite-s1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-12-invite:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در خانهٔ یامادا، میزبان لیوان آب را جلوی راج می‌گذارد. جملهٔ او را کامل کن.',
      promptJa: 'みずです。 ＿＿',
      options: [
        {
          id: 'o1',
          label: 'どうぞ はいってください。',
        },
        {
          id: 'o2',
          label: 'どうぞ。',
        },
        {
          id: 'o3',
          label: 'おじゃまします。',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['みずです。', null],
      distractorRationaleFa: {
        o1: 'این جملهٔ بلندترِ میزبان برای لحظهٔ ورود است؛ زبان‌آموزی که هنوز دو جملهٔ میزبان را با هم اشتباه می‌گیرد آن را برای تعارف هم به‌کار می‌برد، اما مهمان پشت در نیست و میزبان چیزی را جلوی او می‌گذارد.',
        o3: 'این جملهٔ مهمان هنگام ورود است، نه میزبانی که چیزی تعارف می‌کند؛ زبان‌آموزی که نقش‌ها را جابه‌جا می‌کند آن را برمی‌گزیند.',
      },
      feedback: {
        f1Fa: 'به جای خالی نگاه کن: یامادا چه چیزی را جلوی راج گذاشته و پیش از جای خالی چه گفته است؟',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و بلند بخوان؛ راج در این لحظه هنوز پشت در است یا کنار میز نشسته است؟',
        f3ExplainFa:
          'پاسخ: «どうぞ。» میزبان هنگام تعارف چیزی آن را می‌گوید و یعنی «بفرمایید»؛ دعوت به داخل جملهٔ بلندتری دارد: «どうぞ はいってください。» مثال: «おちゃです。どうぞ。» یعنی «چای است، بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-12-invite-b1': {
      id: 'ex-stn-l02a-12-invite-b1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-12-invite:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'شب، راج به خانهٔ کیم‌سان آمده است و مدارکی برای کارِ فردا آورده است. راج پشت در ایستاده و کیم‌سان در را برایش باز نگه داشته است. گفت‌وگوی کوتاه را کامل کن.',
      promptJa: 'キムさん： ＿＿ ラジさん： おじゃまします。',
      options: [
        {
          id: 'o1',
          label: 'おじゃまします。',
        },
        {
          id: 'o2',
          label: 'はい。どなたですか。',
        },
        {
          id: 'o3',
          label: 'どうぞ はいってください。',
        },
      ],
      correctOptionId: 'o3',
      clozeTokens: ['キムさん：', null, 'ラジさん：', 'おじゃまします。'],
      distractorRationaleFa: {
        o1: 'این جملهٔ مهمان است و در دهان میزبان جا نمی‌گیرد؛ زبان‌آموزی که نقش گوینده‌ها را جابه‌جا می‌کند و به جملهٔ بعدی نگاه نمی‌کند آن را انتخاب می‌کند.',
        o2: 'این را میزبان پشت درِ بسته می‌گوید، پیش از آنکه مهمان را بشناسد؛ در این صحنه در باز است و کیم‌سان راج را دیده است، پس او را به داخل فرا می‌خواند.',
      },
      feedback: {
        f1Fa: 'به وضعیتِ پرسش نگاه کن: کیم‌سان در را باز نگه داشته و راج هنوز بیرون ایستاده است. کیم‌سان از او چه می‌خواهد؟',
        f2HintFa:
          'به جملهٔ راج بعد از جای خالی نگاه کن؛ او در پاسخ به چه جمله‌ای این را می‌گوید؟ هر گزینه را کنار آن بگذار و گفت‌وگو را بلند بخوان.',
        f3ExplainFa:
          'پاسخ: «どうぞ はいってください。» میزبان با آن مهمان را به داخل فرا می‌خواند و مهمان در پاسخ «おじゃまします。» را می‌گوید. مثال: «キムさん： ラジさん、どうぞ はいってください。 ラジさん： おじゃまします。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-12-invite-x1': {
      id: 'ex-stn-l02a-12-invite-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-12-invite:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'شب، راج مهمانِ خانهٔ کیم‌سان است. کیم‌سان در را برای راج باز نگه می‌دارد و راج وارد می‌شود؛ کمی بعد کیم‌سان چای را جلوی راج می‌گذارد. کیم‌سان به ترتیب چه می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'どうぞ はいってください。 おじゃまします。',
        },
        {
          id: 'o2',
          label: 'どうぞ はいってください。 どうぞ。',
        },
        {
          id: 'o3',
          label: 'どうぞ。 どうぞ はいってください。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'جملهٔ دوم را در این حالت مهمان می‌گوید، نه میزبان؛ «おじゃまします。» عذرخواهیِ مهمان هنگام وارد شدن است و کیم‌سان در این لحظه چیزی را تعارف می‌کند.',
        o3: 'ترتیب برعکس شده است: واژهٔ کوتاهِ تعارف را میزبان وقتی می‌گوید که چیزی جلوی مهمان می‌گذارد، نه پشت در؛ پشت در از جملهٔ بلندترِ دعوت استفاده می‌کند.',
      },
      feedback: {
        f1Fa: 'کیم‌سان در این صحنه دو کار می‌کند: یکی پشت در و یکی کنار میز. هر گزینه دو جمله دارد؛ جملهٔ اول به کدام کار و جملهٔ دوم به کدام کار مربوط است؟',
        f2HintFa:
          'هر گزینه را از زبان کیم‌سان بخوان و با دو لحظهٔ این صحنه بسنج: جملهٔ اول به لحظهٔ ورود می‌خواند و جملهٔ دوم به لحظهٔ تعارف؟ دقت کن جملهٔ دوم را در هر گزینه چه کسی می‌تواند بگوید.',
        f3ExplainFa:
          'پاسخ: «どうぞ はいってください。 どうぞ。» میزبان هنگام فراخواندن مهمان جملهٔ بلندتر را می‌گوید و هنگام تعارفِ چیزی تنها «どうぞ。» را. مثال: «みずです。どうぞ。» یعنی «آب است، بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-13-grammar-kore-k2': {
      id: 'ex-stn-l02a-13-grammar-kore-k2',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-13-grammar-kore:function',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'راج می‌گوید «これ、あしたの しごとの しりょうです。» او با «これ» چه می‌کند؟',
      options: [
        {
          id: 'o1',
          label: 'به چیزی که در دست دارد اشاره می‌کند و بعد می‌گوید آن چیست',
        },
        {
          id: 'o2',
          label: 'می‌پرسد آن چیزی که در دست دارد مدارکِ کار است یا نه',
        },
        {
          id: 'o3',
          label: 'چیزی را که در دست دارد به یامادا تعارف می‌کند و می‌گوید بفرمایید',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'زبان‌آموزی که پایان جمله را درست نمی‌خواند آن را پرسش می‌پندارد؛ اما جمله با «です» بسته شده و خبری است: راج می‌گوید آن چیزی که در دست دارد چیست.',
        o3: 'برای تعارفِ چیزی از «بفرمایید» استفاده می‌شود که پیش‌تر دیدی؛ اما «これ» تعارف نیست و جمله مشخص می‌کند این چیز چیست.',
      },
      feedback: {
        f1Fa: 'جملهٔ داخل نقل‌قول را آهسته دوباره بخوان؛ به پایان جمله و به واژه‌های بعد از ویرگول دقت کن.',
        f2HintFa: 'آنچه پس از واژهٔ نخست آمده را با هر گزینه بسنج: از این جمله دربارهٔ آن چیز چه چیزی فهمیده می‌شود؟',
        f3ExplainFa:
          'پاسخ: به چیزی که در دست دارد اشاره می‌کند و بعد می‌گوید آن چیست. «これ» به چیزی نزدیک گوینده اشاره می‌کند و تنها می‌آید: «これ、あしたの しごとの しりょうです。» مثال: «これ、わたしの しりょうです。» یعنی «این، مدارکِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-13-grammar-kore-k5': {
      id: 'ex-stn-l02a-13-grammar-kore-k5',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-13-grammar-kore:contrast',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'عکس در دست راج است. یامادا به آن اشاره می‌کند و می‌پرسد: «آن عکس، عکسِ توست؟» کدام گزینه در جای خالی می‌نشیند؟',
      promptJa: '＿＿ は ラジさんの しゃしんですか。',
      options: [
        {
          id: 'o1',
          label: 'これ',
        },
        {
          id: 'o2',
          label: 'あれ',
        },
        {
          id: 'o3',
          label: 'それ',
        },
      ],
      correctOptionId: 'o3',
      clozeTokens: [null, 'は', 'ラジさんの', 'しゃしんですか。'],
      distractorRationaleFa: {
        o1: 'عکس در دست گوینده نیست؛ زبان‌آموزی که فاصله را فقط از دید خودش می‌سنجد اشاره‌گرِ نزدیک گوینده را برمی‌گزیند، اما عکس نزدیک شنونده است.',
        o2: 'عکس از گوینده و شنونده دور نیست؛ زبان‌آموزی که هر چیزی را که «آن» است با اشاره‌گرِ دور نشان می‌دهد این را برمی‌گزیند، اما عکس در دست شنونده است.',
      },
      feedback: {
        f1Fa: 'به وضعیتِ پرسش نگاه کن: عکس در دست کیست و چه کسی جملهٔ پرسش را می‌گوید؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و پرسش را از زبان یامادا بخوان: یامادا با این واژه به عکسی اشاره می‌کند که از او و از راج چه فاصله‌ای دارد؟',
        f3ExplainFa:
          'پاسخ: «それ». چیزی که نزدیک شنونده است با «それ» نشان داده می‌شود و این اشاره‌گر تنها می‌آید: «それは ラジさんの しゃしんですか。»؛ مثال: «それは やまださんの ざっしです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-13-grammar-kore-b1': {
      id: 'ex-stn-l02a-13-grammar-kore-b1',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-13-grammar-kore:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کنار یامادا، وسط اتاق ایستاده‌ای. روی صندلیِ کنار پنجره چیزی هست که از این‌جا خوب دیده نمی‌شود. به آن اشاره می‌کنی و می‌پرسی آیا کیف است. کدام گزینه در جای خالی می‌نشیند؟',
      promptJa: '＿＿ は かばんですか。',
      options: [
        {
          id: 'o1',
          label: 'あれ',
        },
        {
          id: 'o2',
          label: 'それ',
        },
        {
          id: 'o3',
          label: 'これ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'は', 'かばんですか。'],
      distractorRationaleFa: {
        o2: 'کیف نزدیک یامادا نیست؛ زبان‌آموزی که فقط «دور از خودش» را می‌سنجد اشاره‌گرِ نزدیک شنونده را برمی‌گزیند.',
        o3: 'کیف در دست تو نیست؛ زبان‌آموزی که فاصله را نادیده می‌گیرد اشاره‌گرِ نزدیک گوینده را برمی‌گزیند.',
      },
      feedback: {
        f1Fa: 'از خودت بپرس: از دید تو، کیف نزدیک توست، نزدیک یامادا یا از هر دو دور؟ بعد همین را از دید یامادا بررسی کن.',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و جمله را بخوان؛ کیف نسبت به تو و نسبت به یامادا در چه فاصله‌ای است؟',
        f3ExplainFa:
          'پاسخ: «あれ». برای چیزی که از گوینده و شنونده دور است می‌آید و تنها می‌ماند: «あれは かばんですか。»؛ مثال: «あれは こうちゃです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-13-grammar-kore-b2': {
      id: 'ex-stn-l02a-13-grammar-kore-b2',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-13-grammar-kore:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'میزبان لیوانی را در دست دارد و می‌گوید این، چای است. کاشی‌ها را به ترتیب درست بچین.',
      chunks: [
        {
          id: 't0',
          ja: 'これ',
        },
        {
          id: 't1',
          ja: 'は',
        },
        {
          id: 't2',
          ja: 'おちゃ',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'میزبان به چیزی نزدیک خودش اشاره می‌کند و نامش را می‌گوید. کاشی‌ها را با همین نگاه مرور کن و ببین هر کاشی چه نقشی دارد.',
        f2HintFa:
          'هر کاشی را جداگانه بخوان و ببین چه چیزی را نشان می‌دهد: نامِ چیزِ در دستِ میزبان، اشاره به آن چیز، نشانِ موضوع یا واژه‌ای که جمله را کامل می‌کند. سپس هر ترتیب را بلند بخوان.',
        f3ExplainFa:
          'پاسخ: «これは おちゃです。» اشاره‌گرِ تنها در آغاز جمله می‌آید و نشانِ موضوع «は» پس از آن می‌نشیند؛ بعد نامِ چیز و «です» می‌آید. مثال: «これは わたしの みずです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-13-grammar-kore-x1': {
      id: 'ex-stn-l02a-13-grammar-kore-x1',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02a-13-grammar-kore:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'روی میز سه نوشیدنی مختلف است: آب‌میوه، آب و چای سیاه. می‌خواهی بپرسی کدام‌یک آب‌میوه است. کدام جمله همین پرسش را می‌سازد؟',
      options: [
        {
          id: 'o1',
          label: 'どのジュースですか。',
        },
        {
          id: 'o2',
          label: 'ジュースは どれですか。',
        },
        {
          id: 'o3',
          label: 'どれは ジュースですか。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'این جمله پرسش «کدام آب‌میوه؟» را می‌سازد؛ یعنی وقتی چند آب‌میوه روی میز است و تو یکی از آن‌ها را می‌خواهی. زبان‌آموزی که «どの» را با «どれ» جابه‌جا می‌کند آن را برمی‌گزیند، اما در این صحنه فقط یک آب‌میوه بین نوشیدنی‌های مختلف است و پرسش تو «کدام‌یک آب‌میوه است؟» است.',
        o3: 'زبان‌آموزی که «どれ» را با «は» به آغاز جمله می‌برد این را برمی‌گزیند؛ اما «どれ» پرسشِ «کدام‌یک» است و در جای پاسخ می‌نشیند، نه در جای موضوع، پس با «は» آغاز نمی‌شود.',
      },
      feedback: {
        f1Fa: 'به وضعیتِ پرسش نگاه کن: روی میز چند لیوان نوشیدنی مختلف است و فقط یکی از آن‌ها آب‌میوه است. تو چه چیزی را می‌خواهی بدانی؟',
        f2HintFa:
          'هر گزینه را بلند بخوان: در هر جمله چه چیزی موضوع است و چه چیزی پرسیده می‌شود؟ آن را با پرسشی که تو در این صحنه داری بسنج.',
        f3ExplainFa:
          'پاسخ: «ジュースは どれですか。» نام چیز با «は» اول می‌آید و «どれ» پرسشِ «کدام‌یک» است و در جای پاسخ می‌نشیند؛ مثال: «みずは どれですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-14-thanks-m1': {
      id: 'ex-stn-l02a-14-thanks-m1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-14-thanks:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'همکارِ تو مدارکی را به تو داده و تو آن را گرفته‌ای. چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'ありがとうございます。',
        },
        {
          id: 'o2',
          label: 'いただきます。',
        },
        {
          id: 'o3',
          label: 'これ、しごとの しりょうです。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'هر دو عبارت را کسی که چیزی گرفته است می‌گوید و در مکالمه پشت‌سرهم آمده‌اند؛ زبان‌آموزی که جای آن‌ها را جابه‌جا می‌کند این را برمی‌گزیند، اما «いただきます。» درست پیش از خوردن یا نوشیدن است و مدارک خوراکی نیست.',
        o3: 'این را کسی می‌گوید که مدارک را می‌دهد؛ تو مدارک را گرفته‌ای و در این لحظه جای تو سپاسگزاری است، نه معرفیِ مدارک.',
      },
      feedback: {
        f1Fa: 'به وضعیتِ پرسش نگاه کن: تو چیزی را تازه گرفته‌ای و هنوز چیزی نخورده‌ای.',
        f2HintFa:
          'نقش خودت را در صحنه مشخص کن: تو چیز را گرفته‌ای یا آن را به دیگری داده‌ای؟ هر گزینه را با پاسخ این پرسش بسنج.',
        f3ExplainFa:
          'پاسخ: «ありがとうございます。» وقتی چیزی به تو می‌دهند یا برایت کاری می‌کنند، می‌گویی و شنونده در پاسخ «いいえ。» می‌گوید. مثال: میزبان می‌گوید «どうぞ。» و مهمان در پاسخ «ありがとうございます。» را می‌گوید.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-14-thanks-s1': {
      id: 'ex-stn-l02a-14-thanks-s1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-14-thanks:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'شب، راج مهمانِ خانهٔ کیم‌سان است. کیم‌سان عکسِ چاپ‌شده‌ای را که راج از کیم‌سان خواسته بود به راج می‌دهد. گفت‌وگوی کوتاه را کامل کن.',
      promptJa: 'ラジさん： ＿＿ キムさん： いいえ。',
      options: [
        {
          id: 'o1',
          label: 'いただきます。',
        },
        {
          id: 'o2',
          label: 'ありがとうございます。',
        },
        {
          id: 'o3',
          label: 'おじゃまします。',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['ラジさん：', null, 'キムさん：', 'いいえ。'],
      distractorRationaleFa: {
        o1: 'هر دو عبارت را کسی که چیزی گرفته است می‌گوید و زبان‌آموزی که جای آن‌ها را جابه‌جا می‌کند این را برمی‌گزیند؛ اما «いただきます。» درست پیش از خوردن یا نوشیدن است و عکسِ چاپ‌شده خوراکی نیست. پاسخ میزبان به آن «خواهش می‌کنم» هم نیست.',
        o3: 'این را مهمان هنگام ورود به خانه یا اتاق کسی می‌گوید، نه هنگام گرفتن چیزی؛ راج عکس را گرفته است و تازه وارد نشده است.',
      },
      feedback: {
        f1Fa: 'به جملهٔ کیم‌سان بعد از جای خالی نگاه کن؛ او در پاسخ به چه چیزی چنین جوابی می‌دهد؟',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و گفت‌وگو را بلند بخوان؛ کدام گزینه با جواب کیم‌سان جور درمی‌آید؟',
        f3ExplainFa:
          'پاسخ: «ありがとうございます。» وقتی چیزی به تو می‌دهند سپاس می‌گویی و شنونده در پاسخ «いいえ。» می‌گوید. مثال: در مکالمه یامادا مدارک را می‌گیرد و می‌گوید «ありがとうございます。» و راج پاسخ می‌دهد «いいえ。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-14-thanks-r2': {
      id: 'ex-stn-l02a-14-thanks-r2',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-14-thanks:register',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'تو مدارک را داده‌ای و همکارِ تو می‌گوید «ありがとうございます。» تو در پاسخ چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'いいえ。',
        },
        {
          id: 'o2',
          label: 'はい。',
        },
        {
          id: 'o3',
          label: 'いただきます。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'زبان‌آموزی که سپاسگزاری را مثل یک پرسش می‌شنود با «بله» جواب می‌دهد؛ اما «ありがとうございます。» پرسش نیست و با «بله» پاسخ نمی‌گیرد؛ پاسخ مؤدبانهٔ آن واژهٔ دیگری است.',
        o3: 'این عبارت را کسی می‌گوید که چیزی گرفته است و می‌خواهد آن را بخورد یا بنوشد؛ کسی که چیزی داده، آن را در پاسخ به سپاسگزاری نمی‌گوید.',
      },
      feedback: {
        f1Fa: 'به نقش خودت نگاه کن: در این لحظه تو چیزی را داده‌ای یا چیزی را تازه گرفته‌ای؟',
        f2HintFa: 'هر گزینه را در جای پاسخ بگذار و گفت‌وگو را تصور کن؛ کدام جواب طبیعی به نظر می‌رسد؟',
        f3ExplainFa:
          'پاسخ: «いいえ。» در پاسخ به سپاسگزاری همین را می‌گویی و یعنی «خواهش می‌کنم». مثال: یامادا می‌گوید «ありがとうございます。» و راج در پاسخ «いいえ。» را می‌گوید.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-14-thanks-b1': {
      id: 'ex-stn-l02a-14-thanks-b1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-14-thanks:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'شب، در خانهٔ کیم‌سان، کیم‌سان آب‌میوه را به راج تعارف می‌کند و راج لیوان را می‌گیرد تا بنوشد. جملهٔ آخر راج را کامل کن.',
      promptJa: 'キムさん： ジュースです。どうぞ。 ラジさん： ありがとうございます。 ＿＿',
      options: [
        {
          id: 'o1',
          label: 'おじゃまします。',
        },
        {
          id: 'o2',
          label: 'はじめまして。',
        },
        {
          id: 'o3',
          label: 'いただきます。',
        },
      ],
      correctOptionId: 'o3',
      clozeTokens: ['キムさん：', 'ジュースです。どうぞ。', 'ラジさん：', 'ありがとうございます。', null],
      distractorRationaleFa: {
        o1: 'این را مهمان هنگام ورود به خانه یا اتاق کسی می‌گوید؛ راج کنار میز نشسته و لیوان در دست اوست. زبان‌آموزی که عبارت‌های مهمان را با هم اشتباه می‌گیرد آن را برمی‌گزیند.',
        o2: '«はじめまして。» را در نخستین لحظهٔ آشنایی می‌گویند؛ راج مدتی است مهمان کیم‌سان است و اکنون لیوانی در دست دارد و می‌خواهد بنوشد. زبان‌آموزی که عبارت‌های مؤدبانهٔ مهمان را با هم مخلوط می‌کند آن را برمی‌گزیند.',
      },
      feedback: {
        f1Fa: 'به کارِ راج بلافاصله بعد از جای خالی نگاه کن: او لیوان را گرفته و با آن چه می‌کند؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و بلند بخوان؛ کدام با کاری که راج بلافاصله پس از آن انجام می‌دهد می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «いただきます。» درست پیش از خوردن یا نوشیدن گفته می‌شود. مثال: در مکالمه راج چای را می‌گیرد، سپاس می‌گوید «ありがとうございます。» و بلافاصله پیش از نوشیدن همین عبارت را می‌گوید.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-14-thanks-x1': {
      id: 'ex-stn-l02a-14-thanks-x1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02a-14-thanks:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'شب، راج مهمانِ خانهٔ کیم‌سان است. کیم‌سان آب‌میوه‌ای را به راج تعارف می‌کند و راج «いただきます。» را می‌گوید. او این عبارت را در چه لحظه‌ای می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'هنگامی که لیوان آب‌میوه را از کیم‌سان می‌گیرد',
        },
        {
          id: 'o2',
          label: 'هنگامی که از در وارد خانهٔ کیم‌سان می‌شود',
        },
        {
          id: 'o3',
          label: 'درست پیش از آنکه لیوان را به لب ببرد',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: 'در آن لحظه راج لیوان را تازه گرفته و از کیم‌سان سپاس می‌گوید؛ زبان‌آموزی که دو عبارت را جابه‌جا می‌کند این را برمی‌گزیند، اما «いただきます。» درست پیش از خوردن یا نوشیدن است.',
        o2: 'آن لحظه زمان ورود است و عبارتِ دیگری دارد؛ زبان‌آموزی که «با اجازه» را با اجازهٔ ورود اشتباه می‌گیرد این را برمی‌گزیند، اما «いただきます。» به خوردن و نوشیدن مربوط است.',
      },
      feedback: {
        f1Fa: 'سه لحظه را از نظر کارِ راج با هم مقایسه کن؛ او در هر لحظه چه کاری انجام می‌دهد؟',
        f2HintFa: 'این عبارت را از زبان خودت در هر سه لحظه بگو؛ در کدام لحظه طبیعی به نظر می‌رسد؟',
        f3ExplainFa:
          'پاسخ: درست پیش از آنکه لیوان را به لب ببرد. «いただきます。» را درست پیش از خوردن یا نوشیدن می‌گویی؛ هنگام گرفتن چیز «ありがとうございます。» می‌گویی. مثال: پیش از خوردنِ هر غذای دیگری هم «いただきます。» را می‌گویی.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p1': {
      id: 'ex-stn-l02a-15-practice-p1',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'چتر نزدیک همکارِ توست و در دست او. کدام اشاره‌گر در جای خالی می‌نشیند؟',
      promptJa: '＿＿ かさは わたしの かさです。',
      options: [
        {
          id: 'o1',
          label: 'その',
        },
        {
          id: 'o2',
          label: 'この',
        },
        {
          id: 'o3',
          label: 'あの',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'かさは', 'わたしの', 'かさです。'],
      distractorRationaleFa: {
        o2: 'چتر نزدیک گوینده نیست؛ «この» برای چیزی نزدیک خودِ گوینده است.',
        o3: 'چتر دور نیست؛ «あの» برای چیزی دور از گوینده و شنونده است.',
      },
      feedback: {
        f1Fa: 'به دو طرف جمله نگاه کن: چه کسی جمله را می‌گوید و چه کسی آن را می‌شنود؟',
        f2HintFa:
          'هر گزینه را پیش از «かさ» بگذار و جمله را از زبان خودت بخوان؛ با کدام‌یک جای چتر درست نشان داده می‌شود؟',
        f3ExplainFa:
          'پاسخ «その» است. قاعده: چیزی نزدیک شنونده با «その» پیش از اسم نشان داده می‌شود. مثال: «そのざっしは やまださんの ざっしです。» یعنی «مجلهٔ نزدیک تو، مجلهٔ یامادا است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p2': {
      id: 'ex-stn-l02a-15-practice-p2',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'یامادا به صندلیِ کنار میز اشاره می‌کند و می‌خواهد تو روی آن بنشینی. چه می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'どうぞ。',
        },
        {
          id: 'o2',
          label: 'いただきます。',
        },
        {
          id: 'o3',
          label: 'おじゃまします。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را کسی می‌گوید که می‌خواهد چیزی بخورد یا بنوشد؛ یامادا در این لحظه چیزی برای خوردن یا نوشیدن تعارف نمی‌کند.',
        o3: 'این را مهمان هنگام وارد شدن می‌گوید؛ یامادا میزبان است و تو مهمان.',
      },
      feedback: {
        f1Fa: 'یامادا در این لحظه چه نقشی دارد و چه کاری انجام می‌دهد؟',
        f2HintFa: 'هر گزینه را در دهان یامادا بگذار و بلند بخوان؛ با کدام‌یک جمله با کاری که او انجام می‌دهد می‌خواند؟',
        f3ExplainFa:
          'پاسخ «どうぞ。» است. قاعده: میزبان با این واژه چیزی یا جایی را به مهمان تعارف می‌کند. مثال: «みずです。どうぞ。» یعنی «آب است، بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p3': {
      id: 'ex-stn-l02a-15-practice-p3',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'آب‌میوه روی میزی آن‌طرف اتاق است. با نام ژاپنی‌اش به آن اشاره می‌کنی و می‌گویی «آن، آب‌میوه است». جمله را کامل کن.',
      promptJa: 'あれは ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'ジュース',
        },
        {
          id: 'o2',
          label: 'みず',
        },
        {
          id: 'o3',
          label: 'こうちゃ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['あれは', null, 'です。'],
      distractorRationaleFa: {
        o2: 'این نوشیدنی از میوه گرفته شده است؛ «みず» یعنی آب.',
        o3: 'این نوشیدنی از میوه گرفته شده است؛ «こうちゃ» نوشیدنیِ دیگری با رنگ تیره است.',
      },
      feedback: {
        f1Fa: 'به چیزِ آن‌طرف اتاق نگاه کن و نام ژاپنی‌اش را میان واژه‌های نوشیدنیِ این فصل پیدا کن.',
        f2HintFa:
          'سه نام را یکی‌یکی در جای خالی بگذار و جمله را بلند بخوان؛ سپس معنای هر نام را جدا بگو و با چیزی که به آن اشاره می‌کنی بسنج.',
        f3ExplainFa:
          'پاسخ «ジュース» است. قاعده: «ジュース» نوشیدنیِ گرفته‌شده از میوه است و چون از تو و شنونده دور است، با «あれ» به آن اشاره می‌شود. مثال: «ラジさんの ジュースです。» یعنی «آب‌میوهٔ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p4': {
      id: 'ex-stn-l02a-15-practice-p4',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'چند لیوان نوشیدنی روی میز است. می‌خواهی بپرسی کدام‌یک چای است.',
      promptJa: 'おちゃは ＿＿ ですか。',
      options: [
        {
          id: 'o1',
          label: 'どれ',
        },
        {
          id: 'o2',
          label: 'どの',
        },
        {
          id: 'o3',
          label: 'だれ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['おちゃは', null, 'ですか。'],
      distractorRationaleFa: {
        o2: 'بعد از جای خالی اسمی نمی‌آید؛ «どの» باید پیش از اسم بیاید.',
        o3: 'پرسش دربارهٔ لیوان است، نه آدم؛ «だれ» برای آدم است.',
      },
      feedback: {
        f1Fa: 'به بعد از جای خالی نگاه کن: اسمی آمده یا جمله تمام شده؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ کدام‌یک جمله را پرسشی می‌کند که با اشاره به یکی از لیوان‌ها پاسخ می‌گیرد؟',
        f3ExplainFa:
          'پاسخ «どれ» است. قاعده: پرسش «کدام‌یک» دربارهٔ چیز، بدون اسم، با «どれ» ساخته می‌شود. مثال: «ラジさんの かばんは どれですか。» یعنی «کیفِ راج کدام‌یک است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p5': {
      id: 'ex-stn-l02a-15-practice-p5',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'مدارک در دست خودِ توست. بگو: «این، مدارکِ من است.»',
      chunks: [
        {
          id: 't0',
          ja: 'これは',
        },
        {
          id: 't1',
          ja: 'わたしの',
        },
        {
          id: 't2',
          ja: 'しりょう',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'اول مشخص کن این جمله دربارهٔ چیست و چه چیزی دربارهٔ آن گفته می‌شود.',
        f2HintFa:
          'هر کاشی را جدا بخوان و نقشش را پیدا کن: نامِ چیز، مالک، اشاره به چیزی نزدیک خودت یا واژه‌ای که جمله را خبری می‌کند. سپس هر ترتیب را بلند بخوان و با یک جملهٔ آشنا از همین الگو مقایسه کن.',
        f3ExplainFa:
          'ترتیب درست: «これは わたしの しりょうです。» قاعده: جمله با «これ» آغاز می‌شود و «です» پایان می‌گیرد. مثال: «これは やまださんの しゃしんです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p6': {
      id: 'ex-stn-l02a-15-practice-p6',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'لیوان چای را گرفته‌ای و می‌خواهی بنوشی. بلافاصله پیش از نوشیدن چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'いただきます。',
        },
        {
          id: 'o2',
          label: 'ありがとうございます。',
        },
        {
          id: 'o3',
          label: 'おじゃまします。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را در لحظه‌ای می‌گویند که لیوان را به تو می‌دهند؛ تو لیوان را گرفته‌ای و می‌خواهی بنوشی.',
        o3: 'این را هنگام وارد شدن گفتی؛ تو اکنون کنار میز نشسته‌ای.',
      },
      feedback: {
        f1Fa: 'در این لحظه با لیوانت چه می‌کنی؟',
        f2HintFa:
          'به آنچه همین حالا با لیوان انجام می‌دهی نگاه کن؛ هر عبارت را در دهان خودت بگذار و ببین کدام با این کار می‌خواند.',
        f3ExplainFa:
          'پاسخ «いただきます。» است. قاعده: بلافاصله پیش از خوردن یا نوشیدن «いただきます» می‌گویی. مثال: «ジュースです。どうぞ。» «いただきます。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p7': {
      id: 'ex-stn-l02a-15-practice-p7',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'مهمانِ دیگری آن‌طرف اتاق ایستاده است و می‌خواهی بدانی او کیست. جملهٔ پرسش را بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'あのひとは',
        },
        {
          id: 't1',
          ja: 'だれ',
        },
        {
          id: 't2',
          ja: 'ですか',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'این جمله پرسش است یا خبر؟ کاشی‌ها را بخوان و به نقش هر کدام فکر کن.',
        f2HintFa:
          'یکی از کاشی‌ها نشانِ موضوع را دارد و دیگری پرسش «چه کسی» را می‌سازد. هر ترتیب را بلند بخوان؛ کدام با پرسش‌های آشنا می‌خواند؟',
        f3ExplainFa:
          'ترتیب درست: «あのひとは だれですか。» قاعده: برای کسی دور از هر دو، «あの» پیش از «ひと» می‌آید و پرسش «چه کسی» با «だれ» ساخته می‌شود. مثال: «あのひとは せんせいです。» یعنی «آن شخصِ دور، معلم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p8': {
      id: 'ex-stn-l02a-15-practice-p8',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'مهمان پشت در ایستاده و تو در را باز کرده‌ای. جملهٔ دعوت به داخل را کامل کن.',
      promptJa: 'どうぞ ＿＿',
      options: [
        {
          id: 'o1',
          label: 'はいってください',
        },
        {
          id: 'o2',
          label: 'いただきます',
        },
        {
          id: 'o3',
          label: 'おじゃまします',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['どうぞ', null],
      distractorRationaleFa: {
        o2: 'این را مهمان پیش از خوردن می‌گوید؛ تو میزبانی و هنوز چیزی تعارف نکرده‌ای.',
        o3: 'این را مهمان هنگام وارد شدن می‌گوید؛ تو از او می‌خواهی وارد شود.',
      },
      feedback: {
        f1Fa: 'به جملهٔ ناتمام نگاه کن: واژهٔ مؤدبانهٔ دعوت آمده است و جای خالی پس از آن است. این جمله از زبان میزبان است.',
        f2HintFa:
          'عبارت دعوت دو تکه دارد و تکهٔ اول را در جمله می‌بینی. هر گزینه را در جای خالی بگذار و بلند بخوان؛ کدام‌یک این دعوت را طبیعی تمام می‌کند؟',
        f3ExplainFa:
          'پاسخ «はいってください» است. قاعده: «はいって» شکلِ درخواستیِ «はいる» است و با «どうぞ» دعوت مؤدبانه می‌سازد. مثال: «やまださん： どうぞ はいってください。 ラジさん： おじゃまします。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p9': {
      id: 'ex-stn-l02a-15-practice-p9',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'لیوانی نزدیک همکارِ توست. تو به آن اشاره می‌کنی و می‌گویی آن لیوان مالِ خودت است. جمله را کامل کن.',
      promptJa: '＿＿ は わたしの みずです。',
      options: [
        {
          id: 'o1',
          label: 'それ',
        },
        {
          id: 'o2',
          label: 'これ',
        },
        {
          id: 'o3',
          label: 'どれ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'は', 'わたしの', 'みずです。'],
      distractorRationaleFa: {
        o2: 'لیوان نزدیک گوینده نیست؛ «これ» برای چیزی نزدیک خودِ گوینده است.',
        o3: '«どれ» پرسش «کدام‌یک» را می‌سازد و در جملهٔ خبریِ «آن، آبِ من است» نمی‌نشیند.',
      },
      feedback: {
        f1Fa: 'به جایگاه لیوان نسبت به گوینده و شنونده نگاه کن.',
        f2HintFa:
          'هر گزینه را در آغاز جمله بگذار و آن را از زبان خودت بلند بخوان؛ با کدام‌یک جای لیوان درست نشان داده می‌شود؟',
        f3ExplainFa:
          'پاسخ «それ» است. قاعده: چیزی نزدیک شنونده با «それ» تنها نشان داده می‌شود. مثال: «それは やまださんの かばんです。» یعنی «آن، کیفِ یامادا است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p10': {
      id: 'ex-stn-l02a-15-practice-p10',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'پشت درِ خانهٔ یامادا ایستاده‌ای و در بسته است. چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'ごめんください。',
        },
        {
          id: 'o2',
          label: 'おじゃまします。',
        },
        {
          id: 'o3',
          label: 'どうぞ はいってください。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را مهمان پس از باز شدن در و هنگام وارد شدن می‌گوید؛ تو هنوز بیرون ایستاده‌ای.',
        o3: 'این جمله را میزبان می‌گوید، نه مهمان.',
      },
      feedback: {
        f1Fa: 'تو کدام طرف در ایستاده‌ای؟ در باز شده یا بسته؟',
        f2HintFa:
          'هر عبارت را از زبان خودت بخوان و با وضعیت در بسنج: تو بیرون ایستاده‌ای و در بسته است. کدام عبارت به این وضعیت می‌خواند؟',
        f3ExplainFa:
          'پاسخ «ごめんください。» است. قاعده: مهمان پشت درِ بسته با آن حضور خود را اعلام می‌کند. مثال: «ごめんください。» «はい。どなたですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p11': {
      id: 'ex-stn-l02a-15-practice-p11',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'معلمی آن‌طرف اتاق ایستاده است و می‌خواهی مؤدبانه بپرسی او کیست.',
      promptJa: '＿＿ せんせいは どなたですか。',
      options: [
        {
          id: 'o1',
          label: 'あの',
        },
        {
          id: 'o2',
          label: 'あれ',
        },
        {
          id: 'o3',
          label: 'その',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'せんせいは', 'どなたですか。'],
      distractorRationaleFa: {
        o2: 'بعد از جای خالی اسم آمده؛ «あれ» تنها می‌آید و با اسم نمی‌نشیند.',
        o3: 'معلم دور از هر دو است؛ «その» برای چیزی نزدیک شنونده است.',
      },
      feedback: {
        f1Fa: 'به فاصلهٔ معلم از خودت و از کسی که با او حرف می‌زنی نگاه کن.',
        f2HintFa:
          'واژهٔ پس از جای خالی را بخوان: آنجا اسمی آمده یا جمله پیش از آن تمام شده؟ سپس هر گزینه را در جای خالی بگذار و با فاصلهٔ معلم بسنج.',
        f3ExplainFa:
          'پاسخ «あの» است. قاعده: با اسم و برای چیزی دور از هر دو «あの» می‌آید. مثال: «あのしゃしんは ラジさんの しゃしんです。» یعنی «آن عکسِ دور، عکسِ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-15-practice-p12': {
      id: 'ex-stn-l02a-15-practice-p12',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-15-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa:
        'عکسی در دست خودِ توست و به آن اشاره می‌کنی و می‌پرسی آیا عکسِ یامادا است. کدام اشاره‌گر در جای خالی می‌نشیند؟',
      promptJa: '＿＿ は やまださんの しゃしんですか。',
      options: [
        {
          id: 'o1',
          label: 'これ',
        },
        {
          id: 'o2',
          label: 'この',
        },
        {
          id: 'o3',
          label: 'あれ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'は', 'やまださんの', 'しゃしんですか。'],
      distractorRationaleFa: {
        o2: '«この» باید پیش از اسم بیاید؛ در این جمله پس از جای خالی «は» آمده و اسمی نیست.',
        o3: 'عکس در دست خودِ گوینده است؛ «あれ» برای چیزی دور از گوینده و شنونده است.',
      },
      feedback: {
        f1Fa: 'عکس کجاست: در دست خودت یا جای دیگر؟',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جمله را بلند بخوان: با کدام‌یک هم ساختار جمله درست می‌ماند و هم فاصلهٔ عکس درست نشان داده می‌شود؟',
        f3ExplainFa:
          'پاسخ «これ» است. قاعده: چیزی نزدیک گوینده، بدون اسم، با «これ» نشان داده می‌شود. مثال: «これは やまださんの かばんです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-16-transfer-b1': {
      id: 'ex-stn-l02a-16-transfer-b1',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-16-transfer:build',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کیف در دست خودِ توست و از کیم‌سان می‌پرسی آیا کیفِ اوست. جملهٔ پرسش را بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'これは',
        },
        {
          id: 't1',
          ja: 'キムさんの',
        },
        {
          id: 't2',
          ja: 'かばん',
        },
        {
          id: 't3',
          ja: 'ですか',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'به چیزی که در دست داری نگاه کن: دربارهٔ مالکِ آن می‌پرسی. در این جمله چه چیزی موضوع است و چه چیزی دربارهٔ آن پرسیده می‌شود؟',
        f2HintFa:
          'هر کاشی را جدا بخوان و نقشش را مشخص کن: نامِ چیز، مالک، اشاره به چیزی نزدیک خودت یا ساختِ پرسش. سپس هر ترتیب را بلند بخوان و با جمله‌های مالکیتِ این فصل مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «これは キムさんの かばんですか。» قاعده: مالک با «の» پیش از اسم می‌آید و «ですか» پرسش را می‌سازد. مثال: «あれは キムさんの かさですか。» یعنی «آن چترِ دور، چترِ کیم‌سان است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-16-transfer-b2': {
      id: 'ex-stn-l02a-16-transfer-b2',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-16-transfer:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کیفی آن‌طرف دفتر، روی میزِ دور است و می‌خواهی بگویی مالِ توست. کدام اشاره‌گر در جای خالی می‌نشیند؟',
      promptJa: '＿＿ は わたしの かばんです。',
      options: [
        {
          id: 'o1',
          label: 'あれ',
        },
        {
          id: 'o2',
          label: 'それ',
        },
        {
          id: 'o3',
          label: 'この',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'は', 'わたしの', 'かばんです。'],
      distractorRationaleFa: {
        o2: 'کیف نزدیک شنونده نیست؛ «それ» برای چیزی نزدیک کیم‌سان است.',
        o3: '«この» باید پیش از اسم بیاید؛ پس از جای خالی «は» آمده و اسمی نیست.',
      },
      feedback: {
        f1Fa: 'به میزِ دور نگاه کن و از خودت بپرس چیزی که روی آن است از تو و از کیم‌سان چه فاصله‌ای دارد.',
        f2HintFa:
          'به واژهٔ پس از جای خالی نگاه کن: اگر «は» باشد، اسمی در کار نیست. سپس هر گزینه را در جای خالی بگذار و با فاصلهٔ کیف بسنج.',
        f3ExplainFa:
          'پاسخ «あれ» است. قاعده: چیزی دور از هر دو، بدون اسم، با «あれ» نشان داده می‌شود. مثال: «あれは わたしの しんぶんです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-16-transfer-b3': {
      id: 'ex-stn-l02a-16-transfer-b3',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-16-transfer:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کیم‌سان لیوان آب را به تو می‌دهد. تو لیوان را می‌گیری. در همان لحظه چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'ありがとうございます。',
        },
        {
          id: 'o2',
          label: 'いただきます。',
        },
        {
          id: 'o3',
          label: 'どうぞ はいってください。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را درست پیش از نوشیدن می‌گویند؛ تو لیوان را تازه گرفته‌ای و هنوز به لب نبرده‌ای.',
        o3: 'این را میزبان می‌گوید که کسی را به داخل جایی دعوت می‌کند؛ تو چیزی دریافت کرده‌ای و از کیم‌سان سپاس می‌گویی.',
      },
      feedback: {
        f1Fa: 'در این لحظه لیوان در دست کیست و تو همین حالا با آن چه می‌کنی؟',
        f2HintFa:
          'هر عبارت را جدا از زبان خودت بگو و آن را با لحظه‌ای که در آن هستی بسنج: لیوان همین حالا به دستت رسیده است.',
        f3ExplainFa:
          'پاسخ «ありがとうございます。» است. قاعده: وقتی چیزی به تو می‌دهند، در همان لحظه «ありがとうございます» می‌گویی. مثال: «ジュースです。どうぞ。» «ありがとうございます。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-16-transfer-x1': {
      id: 'ex-stn-l02a-16-transfer-x1',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-16-transfer:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'چند مجله روی میز است. کیم‌سان می‌گوید یکی از آن‌ها مجلهٔ اوست و تو می‌خواهی بدانی کدام‌یک. کدام جمله درست است؟',
      options: [
        {
          id: 'o1',
          label: 'キムさんの ざっしは どれですか。',
        },
        {
          id: 'o2',
          label: 'キムさんの ざっしは どれです。',
        },
        {
          id: 'o3',
          label: 'どれは キムさんの ざっしですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'جمله با «です» تمام شده و نشانهٔ پرسش را در پایان ندارد؛ با این شکل، جمله پرسش نیست.',
        o3: '«どれ» در جای موضوع نشسته است؛ پرسش «کدام‌یک» دربارهٔ مجله با «どれ» در جای خبر ساخته می‌شود، نه در آغاز جمله.',
      },
      feedback: {
        f1Fa: 'سه جمله را بخوان و اول مشخص کن هر کدام واقعاً پرسش است یا نه؛ سپس به جایگاه واژهٔ پرسشی در هر جمله نگاه کن.',
        f2HintFa:
          'همان جمله‌هایی را که پرسش‌اند با هم بسنج: کدام‌یک طبیعی است و به‌درستی می‌پرسد کدام مجله مالِ کیم‌سان است؟',
        f3ExplainFa:
          'پاسخ «キムさんの ざっしは どれですか。» است. قاعده: «どれ» بدون اسم می‌آید و پرسشِ «کدام‌یک» را در جای خبر می‌سازد. مثال: «みずは どれですか。» یعنی «آب کدام‌یک است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v1': {
      id: 'ex-stn-l02a-17-opt-review-v1',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'چای نزدیک کیم‌سان است و او می‌پرسد کدام لیوان چایِ اوست. تو به لیوان نزدیک او اشاره می‌کنی. کدام اشاره‌گر در جای خالی می‌نشیند؟',
      promptJa: 'キムさんの おちゃは ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'それ',
        },
        {
          id: 'o2',
          label: 'これ',
        },
        {
          id: 'o3',
          label: 'その',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['キムさんの', 'おちゃは', null, 'です。'],
      distractorRationaleFa: {
        o2: 'چای نزدیک گوینده نیست؛ «これ» برای چیزی نزدیک خودِ گوینده است.',
        o3: '«その» باید پیش از اسم بیاید؛ در این جمله پس از جای خالی چیزی جز «です» نمی‌آید و «その» تنها نمی‌نشیند.',
      },
      feedback: {
        f1Fa: 'قبل از انتخاب، به این فکر کن که جمله را چه کسی می‌گوید و چه کسی آن را می‌شنود.',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ هم ساختار جمله را بسنج و هم فاصلهٔ چای را.',
        f3ExplainFa:
          'پاسخ «それ» است. قاعده: چیزی نزدیک شنونده، بدون اسم، با «それ» نشان داده می‌شود. مثال: «ラジさんの みずは それです。» یعنی «آبِ راج آن است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v2': {
      id: 'ex-stn-l02a-17-opt-review-v2',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'روزنامه‌ای آن‌طرف دفتر است و کیم‌سان می‌پرسد آیا آن روزنامه مالِ توست. آن روزنامه مالِ تو نیست. جملهٔ تو را بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'あれは',
        },
        {
          id: 't1',
          ja: 'わたしの',
        },
        {
          id: 't2',
          ja: 'しんぶんでは',
        },
        {
          id: 't3',
          ja: 'ありません',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'این جمله خبری و منفی است. اول مشخص کن به چه چیزی اشاره می‌کنی و دربارهٔ چه چیزی حرف می‌زنی.',
        f2HintFa:
          'هر کاشی را جدا بخوان و نقشش را پیدا کن: بخشِ منفی‌کردن، مالک، اشاره یا نامِ چیز. سپس هر ترتیب را بلند بخوان و با جملهٔ منفیِ این فصل مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «あれは わたしの しんぶんでは ありません。» قاعده: برای منفی‌کردن، در پایان جمله و پس از اسمِ خبر «では ありません» می‌آید. مثال: «わたしの ざっしでは ありません。» یعنی «مجلهٔ من نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v3': {
      id: 'ex-stn-l02a-17-opt-review-v3',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'چند چتر جلوی درِ دفتر است و کیم‌سان می‌گوید یکی از آن‌ها چترِ اوست. تو می‌پرسی کدام چتر. جمله را کامل کن.',
      promptJa: '＿＿ かさですか。',
      options: [
        {
          id: 'o1',
          label: 'どの',
        },
        {
          id: 'o2',
          label: 'これ',
        },
        {
          id: 'o3',
          label: 'それ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'かさですか。'],
      distractorRationaleFa: {
        o2: '«これ» تنها می‌آید و پرسش نمی‌سازد؛ پس از جای خالی اسم «かさ» آمده است.',
        o3: '«それ» اشاره است، نه پرسش؛ اینجا می‌خواهی بپرسی کدام چتر.',
      },
      feedback: {
        f1Fa: 'در پرسش اسم آمده یا نه؟',
        f2HintFa:
          'هر گزینه را پیش از «かさ» بگذار و پرسش را بلند بخوان؛ کدام‌یک جمله را پرسشی دربارهٔ یکی از چترها می‌کند؟',
        f3ExplainFa:
          'پاسخ «どの» است. قاعده: «どの» پیش از اسم می‌آید و پرسش «کدام …؟» را می‌سازد. مثال: «どのしんぶんですか。» یعنی «کدام روزنامه؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v4': {
      id: 'ex-stn-l02a-17-opt-review-v4',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیم‌سان به عکسی روی میز تو اشاره می‌کند و می‌پرسد آن چیست. تو پاسخ می‌دهی و می‌گویی عکس است. جمله را کامل کن.',
      promptJa: 'これは ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'しゃしん',
        },
        {
          id: 'o2',
          label: 'しりょう',
        },
        {
          id: 'o3',
          label: 'しんぶん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['これは', null, 'です。'],
      distractorRationaleFa: {
        o2: '«しりょう» یعنی مدارک؛ این چیز تصویری است که با دوربین گرفته شده، نه برگه‌های لازم برای کار.',
        o3: '«しんぶん» یعنی روزنامه؛ این چیز تصویری است که با دوربین گرفته شده و هر روز چاپ نمی‌شود.',
      },
      feedback: {
        f1Fa: 'به چیزی که کیم‌سان به آن اشاره کرده نگاه کن؛ در جمله می‌خواهی بگویی این چیز چیست.',
        f2HintFa:
          'سه نامِ چیزِ کاغذی را یکی‌یکی در جای خالی بگذار و معنای هر یک را جدا بگو؛ کدام‌یک چیزی است که با دوربین گرفته شده؟',
        f3ExplainFa:
          'پاسخ «しゃしん» است. قاعده: «しゃしん» یعنی عکس و چیزی نزدیک گوینده را با «これ» نشان می‌دهی. مثال: «ラジさんの しゃしんです。» یعنی «عکسِ راج است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v5': {
      id: 'ex-stn-l02a-17-opt-review-v5',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیم‌سان می‌پرسد کدام‌یک چترِ اوست. چترِ او روی میز خودِ توست و به آن اشاره می‌کنی. جملهٔ پاسخِ تو را بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'キムさんの',
        },
        {
          id: 't1',
          ja: 'かさは',
        },
        {
          id: 't2',
          ja: 'これ',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'کیم‌سان دربارهٔ چه چیزی می‌پرسد و تو به کدام چیز اشاره می‌کنی؟ هر کاشی را جدا بخوان و ببین چه چیزی را نشان می‌دهد.',
        f2HintFa:
          'یکی از کاشی‌ها مالکِ چیز را می‌گوید و یکی از کاشی‌ها به چیزی نزدیک کیم‌سان اشاره می‌کند. سپس هر ترتیب را بلند بخوان و با جمله‌های مالکیتِ این فصل مقایسه کن.',
        f3ExplainFa:
          'پاسخ: «キムさんの かさは これです。» قاعده: مالک با «の» پیش از اسم می‌آید و «は» نشانِ موضوع است؛ چیزی نزدیک شنونده با «それ» تنها نشان داده می‌شود. مثال: «あれは キムさんの かさです。» یعنی «آن چترِ دور، چترِ کیم‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v6': {
      id: 'ex-stn-l02a-17-opt-review-v6',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیم‌سان کیفِ گم‌شده‌اش را روی میز تو می‌بیند و آن را می‌شناسد. جمله‌اش را با یک واژهٔ کوتاه شروع می‌کند. جمله را کامل کن.',
      promptJa: '＿＿ 、これ、わたしの かばんです。',
      options: [
        {
          id: 'o1',
          label: 'ああ',
        },
        {
          id: 'o2',
          label: 'はい',
        },
        {
          id: 'o3',
          label: 'そうですか',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, '、これ、わたしの', 'かばんです。'],
      distractorRationaleFa: {
        o2: '«はい» یعنی «بله» و پاسخ یک پرسش است؛ کیم‌سان به پرسشی پاسخ نمی‌دهد.',
        o3: '«そうですか» یعنی «این‌طور است؟» و واکنش به خبری تازه است؛ کیم‌سان چیزی را پیدا کرده و می‌شناسد، نه اینکه خبری شنیده باشد.',
      },
      feedback: {
        f1Fa: 'کیم‌سان در این جمله چیزی را رد می‌کند، به خبری واکنش می‌دهد یا چیزی را می‌شناسد؟',
        f2HintFa:
          'هر گزینه را در آغاز جمله بگذار و بلند بخوان؛ کدام‌یک با لحظه‌ای که کیم‌سان چیزی را پیدا می‌کند و می‌شناسد می‌خواند؟',
        f3ExplainFa:
          'پاسخ «ああ» است. قاعده: «ああ» واژهٔ شناختن و فهمیدن است و در آغاز جمله می‌آید تا نشان دهد چیزی را شناخته‌ای. مثال: «ああ、ラジさん、こんにちは。» یعنی «آه، راج‌سان، سلام».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v7': {
      id: 'ex-stn-l02a-17-opt-review-v7',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کیم‌سان در را باز نگه می‌دارد و می‌گوید: «どうぞ はいってください。» تو در پاسخ چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'おじゃまします。',
        },
        {
          id: 'o2',
          label: 'どうぞ。',
        },
        {
          id: 'o3',
          label: 'こんにちは。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را میزبان هنگام تعارف چیزی می‌گوید؛ کیم‌سان تو را دعوت کرده است و اکنون پاسخ از سوی مهمان می‌آید.',
        o3: 'این را هنگام دیدار و سلام کردن می‌گویند؛ تو در پاسخ به یک دعوت، جملهٔ ویژهٔ وارد شدن را می‌گویی.',
      },
      feedback: {
        f1Fa: 'کیم‌سان با این جمله از تو چه می‌خواهد؟ تو هنوز پشت در ایستاده‌ای یا داخل هستی؟',
        f2HintFa:
          'هر عبارت را از زبان خودت بخوان و با وضعیت در بسنج: کیم‌سان در را باز نگه داشته و منتظر توست. کدام عبارت با این لحظه می‌خواند؟',
        f3ExplainFa:
          'پاسخ «おじゃまします。» است. قاعده: مهمان هنگام وارد شدن به خانه یا اتاق کسی «おじゃまします» می‌گوید. مثال: «どうぞ はいってください。» «おじゃまします。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v8': {
      id: 'ex-stn-l02a-17-opt-review-v8',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'می‌خواهی بگویی «دانشگاهِ من». کدام جمله درست است؟',
      options: [
        {
          id: 'o1',
          label: 'わたしの だいがくです。',
        },
        {
          id: 'o2',
          label: 'だいがくの わたしです。',
        },
        {
          id: 'o3',
          label: 'わたしは だいがくです。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'در ژاپنی اول مالک («わたしの») و بعد اسم («だいがく») می‌آید؛ این جمله می‌گوید «منِ دانشگاه».',
        o3: 'در این جمله به‌جای نشانِ پیوند «の»، نشانِ موضوع «は» آمده و جمله می‌گوید «من دانشگاه هستم».',
      },
      feedback: {
        f1Fa: 'هر گزینه را جدا بخوان و دو اسمِ آن را پیدا کن: کدام مالک است و کدام چیزِ متعلق به او؟',
        f2HintFa:
          'به نقش هر واژه در هر گزینه نگاه کن و هر ساختار را با آنچه در فارسی برای «دانشگاهِ من» به کار می‌بری مقایسه کن؛ جمله‌ای را انتخاب کن که «دانشگاهِ من» را درست برساند.',
        f3ExplainFa:
          'پاسخ «わたしの だいがくです。» است. قاعده: مالک، سپس «の»، سپس اسم. مثال: «ラジさんの かさです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v9': {
      id: 'ex-stn-l02a-17-opt-review-v9',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کیم‌سان هم از همان شرکت کار می‌کند. جمله را کامل کن.',
      promptJa: 'キムさんも ＿＿ かいしゃの ひとです。',
      options: [
        {
          id: 'o1',
          label: 'おなじ',
        },
        {
          id: 'o2',
          label: 'あの',
        },
        {
          id: 'o3',
          label: 'どの',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['キムさんも', null, 'かいしゃの', 'ひとです。'],
      distractorRationaleFa: {
        o2: 'کسی که به‌جای «برابر بودن» فقط اشاره کند این را انتخاب می‌کند؛ «あの» یعنی «آن» و «برابر بودن» را نمی‌رساند.',
        o3: 'کسی که جملهٔ خبری را با پرسش اشتباه بگیرد این را انتخاب می‌کند؛ «どの» پرسش می‌سازد.',
      },
      feedback: {
        f1Fa: 'کیم‌سان و یامادا از یک شرکت‌اند؛ جمله چه چیزی را دربارهٔ کیم‌سان می‌گوید؟',
        f2HintFa: 'هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ کدام‌یک با معنای فارسیِ جمله می‌خواند؟',
        f3ExplainFa:
          'پاسخ «おなじ» است. قاعده: «おなじ» پیش از اسم می‌آید و می‌گوید آن چیز با چیز دیگری یکسان است. مثال: «おなじ しごとです。» یعنی «کارِ یکسان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v10': {
      id: 'ex-stn-l02a-17-opt-review-v10',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'روزنامه‌ای در دست خودِ توست و به آن اشاره می‌کنی و می‌گویی روزنامهٔ تو همین است. جمله را کامل کن.',
      promptJa: 'わたしの ＿＿ は これです。',
      options: [
        {
          id: 'o1',
          label: 'しんぶん',
        },
        {
          id: 'o2',
          label: 'ざっし',
        },
        {
          id: 'o3',
          label: 'しゃしん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['わたしの', null, 'は', 'これです。'],
      distractorRationaleFa: {
        o2: '«ざっし» یعنی مجله و نشریهٔ دیگری است؛ این چیز هر روز چاپ می‌شود و اخبار دارد.',
        o3: '«しゃしん» یعنی عکس؛ این چیز خبر دارد و هر روز چاپ می‌شود، تصویر نیست.',
      },
      feedback: {
        f1Fa: 'در این جمله جای خالی نام یک چیز است. آن چیز در دست توست؛ نام ژاپنی‌اش کدام است؟',
        f2HintFa:
          'سه نامِ چیزِ کاغذی را در ذهن مرور کن: کدام‌یک هر روز چاپ می‌شود و کدام هر ماه یا هر هفته؟ نامِ همان چیزی را انتخاب کن که در دست داری.',
        f3ExplainFa:
          'پاسخ «しんぶん» است. قاعده: «しんぶん» یعنی روزنامه و «ざっし» یعنی مجله. مثال: «わたしの しんぶんは あれです。» یعنی «روزنامهٔ من آن است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-v11': {
      id: 'ex-stn-l02a-17-opt-review-v11',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیم‌سان چتری را که جا گذاشته بودی به تو می‌دهد. تو سپاس می‌گویی و او مؤدبانه پاسخ می‌دهد. او کدام واژه را می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'いいえ。',
        },
        {
          id: 'o2',
          label: 'はい。',
        },
        {
          id: 'o3',
          label: 'そうですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را برای تأیید حرفِ کسی یا پاسخ «بله» دادن به یک پرسش می‌گویند؛ تو چیزی نپرسیده‌ای، سپاس گفته‌ای و کیم‌سان چیزی را تأیید نمی‌کند.',
        o3: 'این را وقتی می‌گویند که خبری تازه می‌شنوند و به آن واکنش نشان می‌دهند؛ کیم‌سان خبری نشنیده است، سپاسی شنیده و پاسخ مؤدبانهٔ آن را می‌دهد.',
      },
      feedback: {
        f1Fa: 'به حرفِ خودت نگاه کن: پیش از این لحظه تو به کیم‌سان چه گفتی و او اکنون در پاسخ به چه چیزی حرف می‌زند؟',
        f2HintFa: 'هر گزینه را در دهان کیم‌سان بگذار و بلند بخوان؛ کدام‌یک پاسخ مؤدبانهٔ درستی به حرفِ توست؟',
        f3ExplainFa:
          'پاسخ «いいえ。» است. قاعده: در پاسخ به سپاسگزاری همین واژه را به‌عنوان «خواهش می‌کنم» می‌گویی. مثال: «ラジさん： ありがとうございます。 キムさん： いいえ。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02a-17-opt-review-x1': {
      id: 'ex-stn-l02a-17-opt-review-x1',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02a-17-opt-review:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'روزنامه‌ای نزدیک کیم‌سان است و او می‌پرسد آیا این روزنامه مالِ توست. تو تأیید می‌کنی که روزنامه مالِ توست. کدام جمله درست است؟',
      options: [
        {
          id: 'o1',
          label: 'そのしんぶんは わたしの しんぶんです。',
        },
        {
          id: 'o2',
          label: 'このしんぶんは わたしの しんぶんです。',
        },
        {
          id: 'o3',
          label: 'あれしんぶんは わたしの しんぶんです。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'روزنامه نزدیک گوینده نیست؛ «この» برای چیزی نزدیک خودِ گوینده است.',
        o3: '«あれ» تنها می‌آید و به اسم نمی‌چسبد؛ برای چیزی دور با اسم «あの» می‌آید.',
      },
      feedback: {
        f1Fa: 'روزنامه نسبت به تو و کیم‌سان کجاست: نزدیک تو، نزدیک او، یا دور از هر دو؟',
        f2HintFa:
          'هر جمله را از زبان خودت بخوان و با فاصلهٔ روزنامه بسنج؛ به شکلِ اشاره‌گرِ همراهِ اسم هم توجه کن: تنها می‌آید یا به اسم می‌چسبد؟',
        f3ExplainFa:
          'پاسخ «そのしんぶんは わたしの しんぶんです。» است. قاعده: «その» پیش از اسم می‌نشیند. مثال: «そのかさは キムさんの かさです。» یعنی «آن چترِ نزدیک تو، چترِ کیم‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-l02a-exit-01': {
      id: 'ex-l02a-exit-01',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-shiryoo',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'به مدارکِ کاری که در دست داری اشاره می‌کنی. جمله را کامل کن: «これは しごとの ＿＿ です。»',
      clozeTokens: ['これは しごとの', null, 'です。'],
      options: [
        {
          id: 'o1',
          label: 'しりょう',
        },
        {
          id: 'o2',
          label: 'しごと',
        },
        {
          id: 'o3',
          label: 'かばん',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«しごと» یعنی «کار»؛ همان واژه پیش از جای خالی آمده و تکرارش معنا نمی‌دهد.',
        o3: '«かばん» یعنی «کیف»؛ کیف چیزی است که مدارک را در آن می‌گذارند، نه خودِ مدارک.',
      },
      feedback: {
        f1Fa: 'در این جمله دو اسم با «の» به هم وصل شده‌اند و جای خالی اسمِ آخر است؛ به چیزی که در دست داری نگاه کن.',
        f2HintFa: 'به معنای فارسیِ جمله نگاه کن: اسمِ آخر همان چیزی است که برای کار لازم داری.',
        f3ExplainFa:
          'پاسخ «しりょう» است. قاعده: «しりょう» یعنی مدارک. مثال: «これは しりょうです。» یعنی «این مدارک است».',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02a-exit-19': {
      id: 'ex-l02a-exit-19',
      type: 'meaning-select',
      targetSkill: 'expression',
      targetConcept: 'chrk-itadakimasu',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l11',
      difficulty: 2,
      promptFa: 'جملهٔ «ありがとうございます。いただきます。» یعنی چه؟',
      promptJa: 'ありがとうございます。いただきます。',
      audioLineRef: 's-n5-lesson-02-l11',
      options: [
        {
          id: 'o1',
          label: 'ممنونم؛ با اجازه، می‌نوشم',
        },
        {
          id: 'o2',
          label: 'ممنونم؛ با اجازه، وارد می‌شوم',
        },
        {
          id: 'o3',
          label: 'خواهش می‌کنم؛ چای تعارف می‌کنم',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«いただきます» دربارهٔ خوردن و نوشیدن است؛ عبارتِ وارد شدن «おじゃまします» است و در این جمله نیامده.',
        o3: 'این معنای گفتارِ میزبان است؛ گویندهٔ این جمله مهمان است که لیوان را گرفته و سپاس می‌گوید.',
      },
      feedback: {
        f1Fa: 'گویندهٔ این جمله چه نقشی دارد: میزبان یا مهمان؟ و در همین لحظه چه چیزی به او داده شده است؟',
        f2HintFa:
          'جمله دو بخش دارد. معنای هر بخش را جدا بگو و بعد هر گزینه را بخوان؛ کدام گزینه هر دو بخش را با هم دارد؟',
        f3ExplainFa:
          'پاسخ «ممنونم؛ با اجازه، می‌نوشم» است. قاعده: «ありがとうございます» سپاسِ هنگامِ گرفتن چیزی است و «いただきます» را درست پیش از خوردن یا نوشیدن می‌گویند. مثال: «やまださん： おちゃです。どうぞ。 ラジさん： ありがとうございます。 いただきます。»',
      },
      assessmentRole: 'mastery_M1',
    },
    'ex-l02a-exit-20': {
      id: 'ex-l02a-exit-20',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-dare',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l12',
      difficulty: 2,
      promptFa: 'جملهٔ «このひとは だれですか。» یعنی چه؟',
      promptJa: 'このひとは だれですか。',
      audioLineRef: 's-n5-lesson-02-l12',
      options: [
        {
          id: 'o1',
          label: 'این شخص کیست؟',
        },
        {
          id: 'o2',
          label: 'آن شخصِ دور کیست؟',
        },
        {
          id: 'o3',
          label: 'این شخص از کجاست؟',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«この» به کسی نزدیک گوینده اشاره می‌کند؛ گوینده به شخصِ کنار خودش اشاره می‌کند، نه به کسی آن‌طرف.',
        o3: '«だれ» دربارهٔ هویتِ شخص می‌پرسد؛ در این جمله خبری از کشور یا شهر نیست.',
      },
      feedback: {
        f1Fa: 'گوینده به چه کسی اشاره می‌کند: کسی نزدیک خودش یا کسی آن‌طرف‌تر؟ و دربارهٔ آن شخص چه می‌پرسد؟',
        f2HintFa: 'دو بخشِ پرسش را جدا بخوان: بخشِ اشاره و بخشِ پرسش. معنای هر بخش را جدا بگو و با گزینه‌ها بسنج.',
        f3ExplainFa:
          'پاسخ «این شخص کیست؟» است. قاعده: «この» پیش از اسم برای کسی یا چیزی نزدیک گوینده می‌آید و «だれ» یعنی «چه کسی». مثال: «このひとは キムさんです。» یعنی «این شخص کیم‌سان است».',
      },
      assessmentRole: 'mastery_M1',
    },
    'ex-l02a-exit-03': {
      id: 'ex-l02a-exit-03',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-kaisha',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیم‌سان به مدارکی که در دست دارد اشاره می‌کند و می‌گوید این مدارکِ شرکت است. جمله را کامل کن: «これは ＿＿ の しりょうです。»',
      clozeTokens: ['これは', null, 'の しりょうです。'],
      options: [
        {
          id: 'o1',
          label: 'かいしゃ',
        },
        {
          id: 'o2',
          label: 'しごと',
        },
        {
          id: 'o3',
          label: 'あした',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«しごと» یعنی کار؛ جملهٔ کیم‌سان دربارهٔ مدارکِ شرکت بود، نه مدارکِ کار.',
        o3: '«あした» یعنی فردا و زمان را می‌گوید؛ این واژه شرکت نیست.',
      },
      feedback: {
        f1Fa: 'در این جمله دو اسم با «の» به هم وصل شده‌اند؛ جای خالی اسمِ اولی است.',
        f2HintFa:
          'به آنچه کیم‌سان گفته نگاه کن و ببین این چیزها را به چه چیزی نسبت داد؛ نام ژاپنیِ آن را میان گزینه‌ها پیدا کن.',
        f3ExplainFa:
          'پاسخ «かいしゃ» است. قاعده: «かいしゃ» یعنی شرکت و با «の» به اسم پس از خود وصل می‌شود. مثال: «おなじ かいしゃの ひとです。» یعنی «کارمندِ همان شرکت است».',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02a-exit-13': {
      id: 'ex-l02a-exit-13',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-kaban',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'به کیفِ کیم‌سان که آن‌طرف دفتر است اشاره می‌کنی و می‌گویی آن کیف مالِ کیم‌سان است. جمله را کامل کن: «キムさんの ＿＿ は あれです。»',
      clozeTokens: ['キムさんの', null, 'は あれです。'],
      options: [
        {
          id: 'o1',
          label: 'かばん',
        },
        {
          id: 'o2',
          label: 'かさ',
        },
        {
          id: 'o3',
          label: 'ざっし',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«かさ» یعنی چتر؛ چیزی که مدارک را در آن می‌گذارند چتر نیست.',
        o3: '«ざっし» یعنی مجله و چیزی برای خواندن است، نه چیزی که در دست می‌گیرند و مدارک را در آن می‌گذارند.',
      },
      feedback: {
        f1Fa: 'جای خالی نامِ یک چیز است و آن چیز را با «あれ» نشان می‌دهی؛ به معنای هر گزینه نگاه کن.',
        f2HintFa:
          'هر گزینه را در جای خالی بگذار و جمله را بخوان؛ سپس معنای هر نام را جدا بگو و با چیزی که نشان می‌دهی بسنج.',
        f3ExplainFa:
          'پاسخ «かばん» است. قاعده: «かばん» کیفی است که کاغذها و وسایل را در آن می‌گذاری و «かさ» یعنی چتر. مثال: «ラジさんの かばんです。» یعنی «کیفِ راج است».',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02a-exit-05': {
      id: 'ex-l02a-exit-05',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-kono-sono-ano',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیم‌سان کنار میز تو ایستاده است و شخصِ دیگری کنار اوست. از کیم‌سان می‌پرسی آن شخصِ کنار او کیست. جمله را کامل کن: «＿＿ ひとは だれですか。»',
      clozeTokens: [null, 'ひとは だれですか。'],
      options: [
        {
          id: 'o1',
          label: 'その',
        },
        {
          id: 'o2',
          label: 'これ',
        },
        {
          id: 'o3',
          label: 'この',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«これ» تنها می‌آید و پیش از اسم نمی‌نشیند؛ اینجا «ひと» بلافاصله پس از جای خالی آمده است.',
        o3: 'آن شخص نزدیک گوینده نیست؛ «この» برای کسی یا چیزی نزدیک خودِ گوینده است.',
      },
      feedback: {
        f1Fa: 'شخصِ موردِ پرسش کنار کیست: تو یا کیم‌سان؟',
        f2HintFa:
          'واژهٔ پس از جای خالی را بخوان: نامِ شخص است. هر گزینه را پیش از آن بگذار و جمله را بلند بخوان؛ ساختار و فاصله را با هم بسنج.',
        f3ExplainFa:
          'پاسخ «その» است. قاعده: با اسم، برای کسی یا چیزی نزدیک شنونده «その» می‌آید. مثال: «そのジュースは わたしの ジュースです。» یعنی «آب‌میوهٔ نزدیک تو، آب‌میوهٔ من است».',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02a-exit-06': {
      id: 'ex-l02a-exit-06',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-kono-sono-ano',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'لیوان آب‌میوه‌ای آن‌طرف دفتر است و از کیم‌سان می‌پرسی آیا آب‌میوه مالِ اوست. جمله را کامل کن: «＿＿ ジュースは キムさんの ジュースですか。»',
      clozeTokens: [null, 'ジュースは キムさんの ジュースですか。'],
      options: [
        {
          id: 'o1',
          label: 'あの',
        },
        {
          id: 'o2',
          label: 'あれ',
        },
        {
          id: 'o3',
          label: 'この',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«あれ» تنها می‌آید و به اسم نمی‌چسبد؛ در این جمله بلافاصله پس از جای خالی اسم «ジュース» آمده است.',
        o3: 'آب‌میوه دور از تو و کیم‌سان است؛ «この» برای چیزی نزدیک خودِ گوینده است.',
      },
      feedback: {
        f1Fa: 'آب‌میوه نسبت به تو و کیم‌سان کجاست: کنار تو، کنار او یا دور از هر دو؟',
        f2HintFa:
          'به واژهٔ بلافاصله پس از جای خالی نگاه کن و ببین واژه‌ای که می‌آید باید همراهِ اسم باشد یا تنها؛ سپس هر گزینه را در جمله بگذار.',
        f3ExplainFa:
          'پاسخ «あの» است. قاعده: با اسم و برای چیزی دور از هر دو «あの» می‌آید. مثال: «あのこうちゃは わたしの こうちゃです。» یعنی «آن چایِ سیاهِ دور، چایِ سیاهِ من است».',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02a-exit-07': {
      id: 'ex-l02a-exit-07',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-kono-sono-ano',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیم‌سان می‌گوید دوستش هم در همین ساختمان کار می‌کند و تو می‌پرسی او کارمندِ کدام شرکت است. جمله را کامل کن: «＿＿ かいしゃの ひとですか。»',
      clozeTokens: [null, 'かいしゃの ひとですか。'],
      options: [
        {
          id: 'o1',
          label: 'どの',
        },
        {
          id: 'o2',
          label: 'どれ',
        },
        {
          id: 'o3',
          label: 'この',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«どれ» تنها می‌ماند و پیش از اسم «かいしゃ» نمی‌نشیند.',
        o3: '«この» پرسش نمی‌سازد؛ این جمله می‌خواهد بپرسد «کدام»، نه «این».',
      },
      feedback: {
        f1Fa: 'در همین ساختمان چند شرکت است؛ به جای خالی و واژهٔ بلافاصله پس از آن نگاه کن.',
        f2HintFa:
          'برای پرسش دربارهٔ یک اسم، پیش از آن اسم چه شکلی می‌نشیند؟ هر گزینه را پیش از «かいしゃ» بگذار و پرسش را بلند بخوان.',
        f3ExplainFa:
          'پاسخ «どの» است. قاعده: «どの» پیش از اسم می‌آید و پرسش «کدام …؟» را می‌سازد. مثال: «どのおちゃですか。» یعنی «کدام چای؟»',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02a-exit-08': {
      id: 'ex-l02a-exit-08',
      type: 'meaning-select',
      targetSkill: 'expression',
      targetConcept: 'chrk-arigatou-gozaimasu',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'یامادا مدارکِ کار را به تو می‌دهد. در همان لحظه چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'ありがとうございます。',
        },
        {
          id: 'o2',
          label: 'いただきます。',
        },
        {
          id: 'o3',
          label: 'ごめんください。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این را درست پیش از خوردن یا نوشیدن می‌گویند؛ اینجا چیزی برای خوردن یا نوشیدن در کار نیست.',
        o3: 'این را پشت درِ بسته می‌گویند تا حضور را اعلام کنند؛ تو همین حالا از یامادا چیزی گرفته‌ای.',
      },
      feedback: {
        f1Fa: 'یامادا چیزی را به تو داده است؛ در پاسخ به این لطف چه می‌گویی؟',
        f2HintFa:
          'هر گزینه را از زبان خودت بگو و با همین لحظه بسنج: مدارک همین حالا به دستت رسیده است. کدام عبارت به این لحظه می‌خواند؟',
        f3ExplainFa:
          'پاسخ «ありがとうございます。» است. قاعده: وقتی چیزی به تو می‌دهند یا برایت کاری می‌کنند، با «ありがとうございます» سپاس می‌گویی. مثال: وقتی کیم‌سان می‌گوید «これ、どうぞ。»، در پاسخ «ありがとうございます。» می‌گویی.',
      },
      assessmentRole: 'mastery_M5',
    },
    'ex-l02a-exit-14': {
      id: 'ex-l02a-exit-14',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-kore-sore-are',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیف نزدیک کیم‌سان است و چتری آن‌طرف دفتر. هر دو را معرفی می‌کنی: کیف مالِ توست و چتر مالِ کیم‌سان. کدام جمله درست است؟',
      options: [
        {
          id: 'o1',
          label: 'それは わたしの かばんです。あれは キムさんの かさです。',
        },
        {
          id: 'o2',
          label: 'あれは わたしの かばんです。それは キムさんの かさです。',
        },
        {
          id: 'o3',
          label: 'これは わたしの かばんです。あれは キムさんの かさです。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'فاصله‌ها جابه‌جا شده‌اند؛ کیف نزدیک کیم‌سان است و چتر دور از هر دو، ولی در این جمله برعکس نشان داده شده‌اند.',
        o3: 'کیف نزدیک گوینده نیست؛ «これは» را برای چیزی می‌گویی که نزدیک خودت باشد.',
      },
      feedback: {
        f1Fa: 'به دو چیز نگاه کن: یکی کنار کیم‌سان است و یکی دور از هر دو.',
        f2HintFa:
          'هر گزینه را بخوان و فاصلهٔ هر دو چیز را جدا بسنج؛ گزینه‌ای را انتخاب کن که هر دو فاصله را درست نشان دهد.',
        f3ExplainFa:
          'پاسخ «それは わたしの かばんです。あれは キムさんの かさです。» است. قاعده: چیزی نزدیک شنونده با «それ» و چیزی دور از هر دو با «あれ» نشان داده می‌شود. مثال: «それは キムさんの しんぶんです。»',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02a-exit-11': {
      id: 'ex-l02a-exit-11',
      type: 'audio-meaning',
      targetSkill: 'listening',
      targetConcept: 'chrk-doozo-haitte',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l8',
      difficulty: 2,
      promptFa: 'به جمله گوش بده. گوینده از شنونده چه می‌خواهد؟',
      audioLineRef: 's-n5-lesson-02-l8',
      options: [
        {
          id: 'o1',
          label: 'به داخل خانه بیاید',
        },
        {
          id: 'o2',
          label: 'چایِ تعارف‌شده را بنوشد',
        },
        {
          id: 'o3',
          label: 'چیزی را به او بدهد',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'در این جمله خبری از چای نیست؛ گوینده دربارهٔ نوشیدن حرف نمی‌زند.',
        o3: 'گوینده چیزی نمی‌خواهد بگیرد؛ از شنونده می‌خواهد کاری کند.',
      },
      feedback: {
        f1Fa: 'این جمله را پشت درِ بسته می‌گویند یا وقتی در باز است؟',
        f2HintFa: 'به دو واژهٔ پایانی جمله توجه کن؛ گوینده از شنونده می‌خواهد کاری بکند یا چیزی را تعارف می‌کند؟',
        f3ExplainFa:
          'پاسخ «به داخل خانه بیاید» است. قاعده: «どうぞ はいってください。» دعوت مؤدبانه به وارد شدن است؛ «どうぞ» تعارف است و «はいってください» از شنونده می‌خواهد وارد شود. مثال: در پاسخ، مهمان «おじゃまします。» را می‌گوید.',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02a-exit-12': {
      id: 'ex-l02a-exit-12',
      type: 'audio-meaning',
      targetSkill: 'expression',
      targetConcept: 'chrk-ojamashimasu',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l9',
      difficulty: 2,
      promptFa: 'به جمله گوش بده. گوینده چه می‌کند؟',
      audioLineRef: 's-n5-lesson-02-l9',
      options: [
        {
          id: 'o1',
          label: 'عذرخواهی می‌کند که مزاحم شده',
        },
        {
          id: 'o2',
          label: 'از میزبان اجازهٔ ورود می‌خواهد',
        },
        {
          id: 'o3',
          label: 'برای چیزی سپاسگزاری می‌کند',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این جمله را کسی می‌گوید که تازه وارد شده است، نه کسی که پشت در ایستاده و اجازه می‌خواهد.',
        o3: 'در این جمله خبری از گرفتن چیزی نیست.',
      },
      feedback: {
        f1Fa: 'این جمله را چه کسی گفت: کسی که در را باز کرد یا کسی که وارد شد؟',
        f2HintFa: 'واژه‌های جمله را جدا کن؛ این جمله با کدام عبارتِ این فصل هم‌نوا است؟',
        f3ExplainFa:
          'پاسخ «عذرخواهی می‌کند که مزاحم شده» است. قاعده: «おじゃまします» را مهمان هنگام وارد شدن به خانه یا اتاق کسی می‌گوید. مثال: «ラジさん： キムさん、おじゃまします。»',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02a-exit-10': {
      id: 'ex-l02a-exit-10',
      type: 'meaning-select',
      targetSkill: 'expression',
      targetConcept: 'chrk-doozo',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l10',
      difficulty: 2,
      promptFa: 'یامادا می‌گوید «おちゃです。どうぞ。» با این جمله چه می‌خواهد؟',
      promptJa: 'おちゃです。どうぞ。',
      audioLineRef: 's-n5-lesson-02-l10',
      options: [
        {
          id: 'o1',
          label: 'چای را به مهمان تعارف کند',
        },
        {
          id: 'o2',
          label: 'بپرسد مهمان چای می‌خواهد یا نه',
        },
        {
          id: 'o3',
          label: 'مهمان را به داخل دعوت کند',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«どうぞ» تعارف است، نه پرسش؛ در این جمله هیچ پرسشی نیست.',
        o3: 'دعوت به داخل «どうぞ はいってください。» است؛ این جمله دربارهٔ چای است.',
      },
      feedback: {
        f1Fa: 'گوینده این جمله میزبان است یا کسی که به خانهٔ او آمده است؟ و در آن لحظه چه کاری انجام می‌دهد؟',
        f2HintFa:
          'به شکل جمله نگاه کن: پایان آن پرسش است یا خبر؟ سپس واژهٔ کوتاهِ پایانی را جدا بخوان و ببین در این فصل آن را در چه موقعیتی به کار می‌برند.',
        f3ExplainFa:
          'پاسخ «چای را به مهمان تعارف کند» است. قاعده: «どうぞ» یعنی «بفرمایید» و میزبان با آن چیزی را به مهمان تعارف می‌کند. مثال: «みずです。どうぞ。» یعنی «آب است، بفرمایید».',
      },
      assessmentRole: 'mastery_M5',
    },
    'ex-l02a-exit-18': {
      id: 'ex-l02a-exit-18',
      type: 'meaning-select',
      targetSkill: 'expression',
      targetConcept: 'chrk-gomen-kudasai',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l1',
      difficulty: 2,
      promptFa: 'چه کسی «ごめんください。» می‌گوید و چه زمانی؟',
      promptJa: 'ごめんください。',
      audioLineRef: 's-n5-lesson-02-l1',
      options: [
        {
          id: 'o1',
          label: 'مهمان، پشت درِ بسته، پیش از باز شدن در',
        },
        {
          id: 'o2',
          label: 'مهمان، بلافاصله پس از باز شدن در',
        },
        {
          id: 'o3',
          label: 'میزبان، هنگام باز کردن در برای مهمان',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این عبارت پیش از باز شدن در گفته می‌شود؛ پس از باز شدن در، مهمان جملهٔ دیگری می‌گوید.',
        o3: 'میزبان در را باز می‌کند و حضور خود را اعلام نمی‌کند؛ این عبارت از زبان کسی است که بیرون ایستاده است.',
      },
      feedback: {
        f1Fa: 'این عبارت را مهمان می‌گوید یا میزبان؟ در همان لحظه در باز است یا بسته؟',
        f2HintFa:
          'هر گزینه را جدا تصویر کن: گوینده کجای در ایستاده و در چه وضعی است؟ گویندهٔ این عبارت در کدام تصویر جا می‌گیرد؟',
        f3ExplainFa:
          'پاسخ «مهمان، پشت درِ بسته، پیش از باز شدن در» است. قاعده: مهمان با «ごめんください» پشت درِ بسته حضور خود را اعلام می‌کند. مثال: «ごめんください。» «はい。どなたですか。»',
      },
      assessmentRole: 'mastery_M5',
    },
  },
  mastery: {
    weights: {
      M1: 0.15,
      M2: 0.25,
      M3: 0.3,
      M4: 0.1,
      M5: 0.2,
    },
    weakPointMap: {
      M2: ['stn-l02a-05-vocab-shigoto', 'stn-l02a-03-vocab-onaji', 'stn-l02a-08-vocab-kasa'],
      M1: ['stn-l02a-14-thanks', 'stn-l02a-07-vocab-dare'],
      M3: ['stn-l02a-11-grammar-kono', 'stn-l02a-13-grammar-kore'],
      M5: ['stn-l02a-14-thanks', 'stn-l02a-12-invite', 'stn-l02a-02-door'],
      M4: ['stn-l02a-12-invite', 'stn-l02a-02-door'],
    },
    measureLabelsFa: {
      M2: 'واژه در جملهٔ تازه',
      M1: 'معنای جمله‌ها و عبارت‌های مکالمه',
      M3: 'ساختار جمله',
      M5: 'گوینده و نیّت',
      M4: 'شنیدن و معنا',
    },
  },
  units: [
    {
      slug: 'les-l02a-1',
      titleFa: 'در خانهٔ یامادا: مکالمهٔ بازدید، عبارت‌های مؤدبانه و پنج واژهٔ نخست.',
      summaryFa: 'شنیدن و فهم مکالمه، سپس عبارت‌های مؤدبانه و واژه',
      stationSlugs: ['stn-l02a-01-anchor', 'stn-l02a-02-door', 'stn-l02a-03-vocab-onaji', 'stn-l02a-04-vocab-aa'],
    },
    {
      slug: 'les-l02a-2',
      titleFa: 'کار، مدارک و چیزها: واژه‌های محل کار، نامِ چیزها و پرسش «چه کسی».',
      summaryFa: 'واژه در بافت مکالمه',
      stationSlugs: [
        'stn-l02a-05-vocab-shigoto',
        'stn-l02a-06-vocab-hairu',
        'stn-l02a-07-vocab-dare',
        'stn-l02a-08-vocab-kasa',
      ],
    },
    {
      slug: 'les-l02a-3',
      titleFa: 'اشاره با نام چیز: پرسش «کدام …؟»، نامِ مجله، روزنامه و نوشیدنی‌ها، دعوت و تعارف.',
      summaryFa: 'الگوی اشاره، سپس دعوت و تعارف',
      stationSlugs: [
        'stn-l02a-09-vocab-zasshi',
        'stn-l02a-10-vocab-drinks',
        'stn-l02a-11-grammar-kono',
        'stn-l02a-12-invite',
      ],
    },
    {
      slug: 'les-l02a-4',
      titleFa: 'این، آن، کدام: اشاره‌گرهای تنها، سپاسگزاری و سپاسِ پیش از خوردن.',
      summaryFa: 'الگوی اشارهٔ تنها، سپس سپاسگزاری، تمرین و موقعیت‌های تازه',
      stationSlugs: [
        'stn-l02a-13-grammar-kore',
        'stn-l02a-14-thanks',
        'stn-l02a-15-practice',
        'stn-l02a-16-transfer',
        'stn-l02a-17-opt-review',
      ],
    },
  ],
  prerequisiteChapterSlug: 'first-meeting-01',
  pedagogicalStandard: {
    id: 'HANASO-PEDAGOGICAL-STANDARD',
    version: '1.0.0',
  },
} as Chapter;
