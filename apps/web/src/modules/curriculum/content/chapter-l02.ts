/**
 * HANASO — Chapter: n5-lesson-02 «この人は誰ですか」 (N5-LESSON-02-INTEGRATION 2026-12).
 *
 * GENERATED MODULE — do not hand-edit: the source of truth is
 * content/lesson-engine/n5-lesson-02.yaml (built by scripts/lesson-engine/build-n5l02-yaml.py
 * from the owner-authored content package + the Gate-P1 CurriculumPlan) compiled through
 * compileEngineChapter, with the documented publish-time post-processing recorded in
 * scripts/lesson-engine/publish-n5l02.ts (pedagogicalStandard, scene copy, mastery
 * weights). Regenerate with: pnpm --filter web exec tsx scripts/lesson-engine/publish-n5l02.ts
 *
 * The chapter: 30 stations (27 core + 3 optional islands), 17-turn booklet-verbatim
 * dialogue, 73 vocab identities, 2 grammar clusters (gr-l02-kono-n,
 * gr-l02-kore-sore-are — ね deepens fm01's gr-desune, no new identity), 6 expressions,
 * kanji 母/父 (kj-6bcd/kj-7236), the 24-item exit-check mastery bank (forms A+B),
 * prerequisite first-meeting-01. Honest limitations recorded in the draft's flags:
 * stations 7/19 are text/written-awareness activities (no audio asset exists yet).
 */
import type { Chapter } from '../types';

export const CHAPTER_N5_LESSON_02: Chapter = {
  slug: 'n5-lesson-02',
  levelCode: 'L2',
  titleFa: 'فصل ۰۳ — این کیست؟ اشاره‌ها، خانواده و شمارش (この人は誰ですか)',
  canDoFa:
    'در پایان این فصل می‌توانی به اشیاء و اشخاص با اشاره‌گرهای この/その/あの و これ/それ/あれ اشاره کنی، اعضای خانوادهٔ خود را فروستانانه و خانوادهٔ دیگران را محترمانه معرفی کنی، تعداد افراد را با ひとり/ふたり و عدد+にん بشماری و عبارت‌های ادبِ بازدید را در جای درست به‌کار ببری.',
  summaryFa:
    'راج — همکارِ یامادا — با مدارک کاریِ فردا به خانهٔ او می‌آید: در می‌زند، دعوت به داخل می‌شود و چای تعارف می‌شود؛ بعد دو نفر کنار عکس خانواده، اعضای خانواده و تعدادشان را برای هم توضیح می‌دهند. یک مکالمه در دو صحنه، و در پایان مأموریت معرفی خانوادهٔ تازه.',
  dialogueSlug: 'n5-lesson-02',
  orderInLevel: 2,
  estMinutes: 152,
  estLoad: 'heavy',
  sceneFa:
    'خانهٔ یامادا، بعدازظهر — راج (همکارِ یامادا از همان شرکت) با مدارک کاریِ فردا به دیدنش آمده؛ یامادا در را باز می‌کند، او را به داخل دعوت می‌کند و چای تعارف می‌کند. در اتاق، عکس قاب‌گرفته‌ای از خانوادهٔ یامادا دیده می‌شود و گفت‌وگو به معرفی خانواده و شمارش اعضا می‌رسد.',
  words: [
    {
      id: 'voc-onaji',
      term: '同じ',
      readingKana: 'おなじ',
      romaji: 'onaji',
      meaningFa: 'یکسان، همان',
      surfaceInLine: '同じ',
      termFurigana: '同じ[おなじ]',
      noteFa:
        'پیش از اسم می‌آید و می‌گوید دو چیز یکی‌اند: おなじ かいしゃ = «همان شرکت». برعکس فارسی، بعد از اسم نمی‌آید. راج با آن خود را معرفی می‌کند: おなじ かいしゃの ラジです — «راج از همان شرکت».',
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
      meaningFa: 'شرکت (محل کار)',
      surfaceInLine: '会社',
      termFurigana: '会社[かいしゃ]',
      noteFa:
        'سازمان یا جایی که شخص در آن کار می‌کند. با しごと اشتباه نشود: かいしゃ مکان و سازمان است، しごと خودِ کار و مسئولیت. در مکالمه راج می‌گوید: おなじ かいしゃの ラジです.',
      lineRef: 's-n5-lesson-02-l3',
      fsrs: {
        w: 'w-voc-kaisha',
        s: 's-voc-kaisha',
      },
    },
    {
      id: 'voc-shigoto',
      term: '仕事',
      readingKana: 'しごと',
      romaji: 'shigoto',
      meaningFa: 'کار، امور کاری',
      surfaceInLine: '仕事',
      termFurigana: '仕事[しごと]',
      noteFa:
        'خودِ کار و مسئولیتی که انجام می‌دهی — نه مکان. با の به اسم بعد وصل می‌شود: あしたの しごとの しりょう = «مدارکِ کارِ فردا». かいしゃ محل کار است، しごと خودِ کار.',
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
      meaningFa: 'برگه‌ها و مطالب کاری',
      surfaceInLine: '資料',
      termFurigana: '資料[しりょう]',
      noteFa:
        'برگه‌ها و مطالب آماده‌شده برای کار یا جلسه. راج آن را برای کارِ فردا آورده: これ、あしたの しごとの しりょうです. مجموعهٔ آماده است، نه یک برگ کاغذ.',
      lineRef: 's-n5-lesson-02-l5',
      fsrs: {
        w: 'w-voc-shiryoo',
        s: 's-voc-shiryoo',
      },
    },
    {
      id: 'voc-no',
      term: '〜の',
      readingKana: '〜の',
      romaji: 'no',
      meaningFa: 'نشانهٔ پیوند دو اسم / مالکیت — مثل کسرهٔ اضافه',
      surfaceInLine: '〜の',
      noteFa:
        'دو اسم را به هم وصل می‌کند، مثل کسرهٔ اضافه در فارسی: わたしの かいしゃ = «شرکتِ من»، しごとの しりょう = «مدارکِ کار». رابطهٔ دقیق (مالکیت، زمان، موضوع) را بافت روشن می‌کند: あしたの しごと «کارِ فردا».',
      lineRef: 's-n5-lesson-02-l3',
      fsrs: {
        w: 'w-voc-no',
        s: 's-voc-no',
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
        'مجله؛ نشریه‌ای با مطالب و تصویرهای گوناگون. با しんぶん (روزنامه) جفت تمایز بساز: 雑誌 مطالب گوناگون دارد، 新聞 خبر می‌دهد. هر دو در جدول اشیای ایستگاه ۴ آمده‌اند.',
      exampleJa: '先生の 雑誌です。',
      exampleFa: 'مجلۀ استاد است.',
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
        'روزنامه؛ نشریهٔ خبری. با ざっし (مجله) فرق دارد: 新聞 خبر می‌دهد، 雑誌 مطالب گوناگون دارد. هر دو «نشریه» هستند و در جدول اشیای ایستگاه ۴ کنار しゃしん دیده می‌شوند.',
      exampleJa: 'わたしの 新聞じゃありません。',
      exampleFa: 'روزنامۀ من نیست.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-shimbun',
        s: 's-voc-shimbun',
      },
    },
    {
      id: 'voc-shashin',
      term: '写真',
      readingKana: 'しゃしん',
      romaji: 'shashin',
      meaningFa: 'عکس',
      surfaceInLine: '写真',
      termFurigana: '写真[しゃしん]',
      noteFa:
        'عکس؛ تصویری که با دوربین ثبت شده. در جدول اشیای ایستگاه ۴ کنار ざっし و しんぶん است. کانجی 写真 را در این سطح فقط به‌صورت تشخیصی بشناس؛ خوانش しゃしん هدف است.',
      exampleJa: '大学の 写真です。',
      exampleFa: 'عکس دانشگاه است.',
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
        'چتر؛ وسیلهٔ محافظت از باران. آواها به かばん (کیف) نزدیک‌اند اما معنی کاملاً جدا دارند — به هجای دوم دقت کن: かさ دو هجای کوتاه، かばん سه هجا با ん پایانی.',
      exampleJa: '先生の 傘です。',
      exampleFa: 'چترِ استاد است.',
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
      noteFa:
        'کیف؛ وسیلهٔ حمل وسایل شخصی. با かさ (چتر) اشتباه نشود: هجای آخر ん دارد و کشیده شنیده می‌شود. در جدول اشیای ایستگاه ۴ یکی از اشیای اصلی است.',
      exampleJa: 'あの方の 鞄です。',
      exampleFa: 'کیفِ آن شخص است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-kaban',
        s: 's-voc-kaban',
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
        'فردا. مثل اسم، پیش از の می‌نشیند: あしたの しごと = «کارِ فردا». تقویم و تاریخ در این فصل هدف نیست؛ فقط همین ترکیب را بشناس.',
      lineRef: 's-n5-lesson-02-l5',
      fsrs: {
        w: 'w-voc-ashita',
        s: 's-voc-ashita',
      },
    },
    {
      id: 'voc-aa',
      term: 'ああ',
      readingKana: 'ああ',
      romaji: 'aa',
      meaningFa: 'آه! / آهان!',
      surfaceInLine: 'ああ',
      noteFa:
        'واکنش کوتاه به شنیدن یا فهمیدن چیزی، مثل «آهان!». معنی دقیق را آهنگ صدا روشن می‌کند: تعجب، فهمیدن یا یادآوری. یامادا با آن راج را می‌شنود: ああ、ラジさん、こんにちは.',
      lineRef: 's-n5-lesson-02-l4',
      fsrs: {
        w: 'w-voc-aa',
        s: 's-voc-aa',
      },
    },
    {
      id: 'voc-doozo',
      term: 'どうぞ',
      readingKana: 'どうぞ',
      romaji: 'douzo',
      meaningFa: 'بفرمایید / لطفاً',
      surfaceInLine: 'どうぞ',
      noteFa:
        'تعارف می‌کند یا اجازه می‌دهد: «بفرمایید». موقعیت معنی را روشن می‌کند — どうぞ はいってください «بفرمایید وارد شوید»، おちゃです。どうぞ «چای است، بفرمایید». هر دو در مکالمهٔ پذیرایی آمده‌اند.',
      lineRef: 's-n5-lesson-02-l8',
      fsrs: {
        w: 'w-voc-doozo',
        s: 's-voc-doozo',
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
        'وارد شدن؛ حرکت از بیرون به داخل. در مکالمه به شکل はいって (فرم て) می‌آید: どうぞ はいってください. صرف فعل در این فصل هدف نیست؛ فقط این عبارت ثابت را به‌عنوان دعوت به ورود بشناس.',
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
      meaningFa: 'چای (معمولاً چای سبز در بافت روزمره)',
      surfaceInLine: 'お茶',
      termFurigana: 'お茶[おちゃ]',
      noteFa:
        'چای؛ در بافت روزمره معمولاً چای سبز. میزبان در مکالمه با همین واژه پذیرایی می‌کند: おちゃです。どうぞ. پیشوند ادب お را در おちゃ و おかあさん یک قانون بدان.',
      lineRef: 's-n5-lesson-02-l10',
      fsrs: {
        w: 'w-voc-ocha',
        s: 's-voc-ocha',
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
        'آب؛ نوشیدنی سادهٔ پذیرایی. おちゃ (چای) و みず را با هم یک خانوادهٔ نوشیدنی بدان ولی جای هم نگذار: おちゃ پذیرایی رسمی‌تر است، みず ساده‌تر. در جدول نوشیدنی‌های ایستگاه ۶ آمده است.',
      exampleJa: 'おちゃじゃありません。水です。',
      exampleFa: 'چای نیست. آب است.',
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
        'چای سیاه. با おちゃ هر دو «چای» هستند؛ こうちゃ مشخصاً چای سیاه است و おちゃ در این بافت چای سبز. کانجی 紅 «سرخ» است — چای سرخ، یعنی چای سیاه.',
      exampleJa: 'ああ、紅茶ですね。',
      exampleFa: 'آه، چای سیاه است، درست است؟',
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
      meaningFa: 'آب‌میوه / نوشیدنی میوه‌ای',
      surfaceInLine: 'ジュース',
      noteFa:
        'آب‌میوه و نوشیدنی میوه‌ای؛ واژهٔ وام‌گرفته و با کاتاکانا نوشته می‌شود. صدای طولانی «ー» را کشیده بخوان: ジュース. در جدول نوشیدنی‌ها کنار おちゃ、みず و こうちゃ است.',
      exampleJa: 'ジュースも どうぞ。',
      exampleFa: 'آبمیوه هم بفرمایید.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-juusu',
        s: 's-voc-juusu',
      },
    },
    {
      id: 'voc-kono',
      term: 'この',
      readingKana: 'この',
      romaji: 'kono',
      meaningFa: 'این — وصفی، پیش از اسم می‌آید',
      surfaceInLine: 'この',
      noteFa:
        '«این» وصفی: پیش از اسم می‌آید و مرجع نزدیک گوینده را نشان می‌دهد. بعد از آن حتماً اسم بیاید: この ひと = «این شخص» (چند بار در مکالمه تکرار شده). با これ (مستقل) جفت تمایز بساز.',
      lineRef: 's-n5-lesson-02-l11',
      fsrs: {
        w: 'w-voc-kono',
        s: 's-voc-kono',
      },
    },
    {
      id: 'voc-sono',
      term: 'その',
      readingKana: 'その',
      romaji: 'sono',
      meaningFa: 'آن — نزدیکِ شنونده؛ وصفی',
      surfaceInLine: 'その',
      noteFa:
        '«آن» وصفی برای چیزی نزدیک شنونده: その かさ = «آن چترِ نزدیک تو». بعدش اسم لازم است؛ با それ (مستقل) اشتباه نشود. سه‌گانهٔ この/その/あの را با فاصله از گوینده و شنونده یاد بگیر.',
      exampleJa: 'その 傘は 先生の 傘です。',
      exampleFa: 'آن چتر (نزدیک تو)، چترِ استاد است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-sono',
        s: 's-voc-sono',
      },
    },
    {
      id: 'voc-ano',
      term: 'あの',
      readingKana: 'あの',
      romaji: 'ano',
      meaningFa: 'آن — دور از هر دو نفر؛ وصفی',
      surfaceInLine: 'あの',
      noteFa:
        '«آن» وصفی برای چیزی دور از هر دو نفر: あの ざっし = «آن مجلهٔ دور». بعدش اسم لازم است؛ با あれ (مستقل) اشتباه نشود. در درس اول あの方 (あのかた) را دیدی — همان あの است.',
      exampleJa: 'あの 雑誌は わたしの 雑誌です。',
      exampleFa: 'آن مجلهٔ دور، مجلۀ من است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-ano',
        s: 's-voc-ano',
      },
    },
    {
      id: 'voc-dono',
      term: 'どの',
      readingKana: 'どの',
      romaji: 'dono',
      meaningFa: 'کدام — وصفی (どの＋اسم)',
      surfaceInLine: 'どの',
      noteFa:
        '«کدام» وصفی؛ برای پرسش میان چند چیز مشخص پیش از اسم می‌آید: どの かさ = «کدام چتر؟». پاسخ با この/その/あの داده می‌شود، نه با これ/それ/あれ — چون اسم در پاسخ هم می‌آید.',
      exampleJa: 'どの 傘ですか。',
      exampleFa: 'کدام چتر؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-dono',
        s: 's-voc-dono',
      },
    },
    {
      id: 'voc-kore',
      term: 'これ',
      readingKana: 'これ',
      romaji: 'kore',
      meaningFa: 'این — به‌تنهایی، بدون اسم بعدش',
      surfaceInLine: 'これ',
      noteFa:
        '«این» مستقل؛ خودش جای اسم می‌نشیند و بعدش اسم نمی‌آید: これ、あしたの しごとの しりょうです. با この جفت تمایز بساز: この ひと (این شخص) / これ (این).',
      lineRef: 's-n5-lesson-02-l5',
      fsrs: {
        w: 'w-voc-kore',
        s: 's-voc-kore',
      },
    },
    {
      id: 'voc-sore',
      term: 'それ',
      readingKana: 'それ',
      romaji: 'sore',
      meaningFa: 'آن — نزدیکِ شنونده؛ به‌تنهایی',
      surfaceInLine: 'それ',
      noteFa:
        '«آن» مستقل برای چیزی نزدیک شنونده: それは おちゃです = «آن چای است». بعدش اسم نمی‌آید؛ با その اشتباه نشود. その しゃしん (آن عکس) / それ (آن).',
      exampleJa: 'それは おちゃです。',
      exampleFa: 'آن (نزدیک تو)، چای است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-sore',
        s: 's-voc-sore',
      },
    },
    {
      id: 'voc-are',
      term: 'あれ',
      readingKana: 'あれ',
      romaji: 'are',
      meaningFa: 'آن — دور از هر دو نفر؛ به‌تنهایی',
      surfaceInLine: 'あれ',
      noteFa:
        '«آن» مستقل برای چیزی دور از هر دو: あれは わたしの かいしゃです. بعدش اسم نمی‌آید؛ با あの اشتباه نشود. あの かいしゃ (آن شرکت) / あれ (آن).',
      exampleJa: 'あれは わたしの 会社です。',
      exampleFa: 'آن (دور)، شرکتِ من است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-are',
        s: 's-voc-are',
      },
    },
    {
      id: 'voc-dore',
      term: 'どれ',
      readingKana: 'どれ',
      romaji: 'dore',
      meaningFa: 'کدام — به‌تنهایی',
      surfaceInLine: 'どれ',
      noteFa:
        '«کدام‌یک» مستقل؛ وقتی از میان چند چیز انتخاب می‌کنی و اسم را تکرار نمی‌کنی: わたしの かさは どれですか. با どの جفت تمایز بساز: どの かさですか (اسم هست) / どれですか (اسم نیست).',
      exampleJa: 'わたしの 傘は どれですか。',
      exampleFa: 'چترِ من کدام‌یک است؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-dore',
        s: 's-voc-dore',
      },
    },
    {
      id: 'voc-hito',
      term: '人',
      readingKana: 'ひと',
      romaji: 'hito',
      meaningFa: 'شخص، آدم',
      surfaceInLine: '人',
      termFurigana: '人[ひと]',
      noteFa:
        'شخص، آدم. کانجی 人 را در درس اول در واژه‌های ملیت دیدی (日本人 = にほんじん)؛ اینجا خوانش واژه‌ای ひと را دارد: この ひとは だれですか. با ひとり (یک نفر) فقط هجای آخر فرق دارد.',
      lineRef: 's-n5-lesson-02-l11',
      fsrs: {
        w: 'w-voc-hito',
        s: 's-voc-hito',
      },
    },
    {
      id: 'voc-dare',
      term: '誰',
      readingKana: 'だれ',
      romaji: 'dare',
      meaningFa: 'چه کسی؟',
      surfaceInLine: '誰',
      termFurigana: '誰[だれ]',
      noteFa:
        'پرسش «چه کسی؟». خنثی و مستقیم است؛ どなた (از درس اول) مؤدبانه‌تر است. برای پرسش هویت به کار می‌رود: この ひとは だれですか. در پاسخ، اسم با です می‌آید.',
      lineRef: 's-n5-lesson-02-l11',
      fsrs: {
        w: 'w-voc-dare',
        s: 's-voc-dare',
      },
    },
    {
      id: 'voc-haha',
      term: '母',
      readingKana: 'はは',
      romaji: 'haha',
      meaningFa: 'مادرم — واژهٔ خانوادهٔ خودم',
      surfaceInLine: '母',
      termFurigana: '母[はは]',
      noteFa:
        'واژهٔ فروستانانهٔ «مادرِ خودم». دربارهٔ مادر خودت با کسی بیرون از خانواده حرف می‌زنی؟ はは. در خطاب مستقیم به مادر، おかあさん طبیعی‌تر است. یامادا می‌گوید: この ひとは わたしの ははです.',
      lineRef: 's-n5-lesson-02-l12',
      fsrs: {
        w: 'w-voc-haha',
        s: 's-voc-haha',
      },
    },
    {
      id: 'voc-chichi',
      term: '父',
      readingKana: 'ちち',
      romaji: 'chichi',
      meaningFa: 'پدرم — واژهٔ خانوادهٔ خودم',
      surfaceInLine: '父',
      termFurigana: '父[ちち]',
      noteFa:
        'واژهٔ فروستانانهٔ «پدرِ خودم»؛ دربارهٔ پدر خودت در گفت‌وگو با بیرون از خانواده. برای پدرِ دیگری おとうさん به کار می‌رود. یامادا در فهرست خانواده می‌آورد: ちち、はは、あにと わたしです.',
      lineRef: 's-n5-lesson-02-l16',
      fsrs: {
        w: 'w-voc-chichi',
        s: 's-voc-chichi',
      },
    },
    {
      id: 'voc-ani',
      term: '兄',
      readingKana: 'あに',
      romaji: 'ani',
      meaningFa: 'برادر بزرگ‌ترم — خانوادهٔ خودم',
      surfaceInLine: '兄',
      termFurigana: '兄[あに]',
      noteFa:
        'برادر بزرگ‌ترِ خودت. معیار، سنِ نسبی با خودِ گوینده است؛ برادر کوچک‌تر واژهٔ جدا دارد (おとうと). برای برادر بزرگ‌ترِ دیگری おにいさん. یامادا اصلاح می‌کند: おとうとじゃありません。あにです.',
      lineRef: 's-n5-lesson-02-l14',
      fsrs: {
        w: 'w-voc-ani',
        s: 's-voc-ani',
      },
    },
    {
      id: 'voc-otooto',
      term: '弟',
      readingKana: 'おとうと',
      romaji: 'otouto',
      meaningFa: 'برادر کوچک‌ترم — خانوادهٔ خودم',
      surfaceInLine: '弟',
      termFurigana: '弟[おとうと]',
      noteFa:
        'برادر کوچک‌ترِ خودت. در مکالمه راج می‌پرسد おとうとさんですか و یامادا اصلاح می‌کند: おとうとじゃありません。あにです. برای برادر کوچک‌ترِ دیگری おとうとさん به کار می‌رود.',
      exampleJa: 'この ひとは 弟じゃありません。兄です。',
      exampleFa: 'این شخص برادر کوچک‌ترم نیست. برادر بزرگ‌ترم است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-otooto',
        s: 's-voc-otooto',
      },
    },
    {
      id: 'voc-tsuma',
      term: '妻',
      readingKana: 'つま',
      romaji: 'tsuma',
      meaningFa: 'همسرم (زن) — خانوادهٔ خودم',
      surfaceInLine: '妻',
      termFurigana: '妻[つま]',
      noteFa:
        'واژهٔ فروستانانهٔ «همسرِ خودِ مرد». برای همسر زنِ شخص دیگر از おくさん استفاده کن؛ つま دربارهٔ خانوادهٔ خودت است. راج در پایان مکالمه می‌گوید: わたしと つまの ふたりです.',
      lineRef: 's-n5-lesson-02-l17',
      fsrs: {
        w: 'w-voc-tsuma',
        s: 's-voc-tsuma',
      },
    },
    {
      id: 'voc-okaasan',
      term: 'お母さん',
      readingKana: 'おかあさん',
      romaji: 'okaasan',
      meaningFa: 'مادرِ شخص دیگر — محترمانه',
      surfaceInLine: 'お母さん',
      termFurigana: 'お母さん[おかあさん]',
      noteFa:
        'مادرِ شخص دیگر یا خطاب محترمانه به مادر. دربارهٔ مادر مخاطب می‌گویی: おかあさんですか (راج همین را می‌پرسد). برای مادرِ خودت はは. お پیشوند ادب است و さん پسوند محترمانه.',
      lineRef: 's-n5-lesson-02-l13',
      fsrs: {
        w: 'w-voc-okaasan',
        s: 's-voc-okaasan',
      },
    },
    {
      id: 'voc-otoosan',
      term: 'お父さん',
      readingKana: 'おとうさん',
      romaji: 'otousan',
      meaningFa: 'پدرِ شخص دیگر — محترمانه',
      surfaceInLine: 'お父さん',
      termFurigana: 'お父さん[おとうさん]',
      noteFa:
        'پدرِ شخص دیگر؛ صورت محترمانه. دربارهٔ پدر مخاطب یا شخص سوم می‌آید: おとうさんですか. برای پدرِ خودت ちち. در فهرست خانوادهٔ خودت هرگز おとうさん نگو.',
      exampleJa: 'その ひとは お父さんですか。',
      exampleFa: 'آن شخص پدرِ شماست؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-otoosan',
        s: 's-voc-otoosan',
      },
    },
    {
      id: 'voc-oniisan',
      term: 'お兄さん',
      readingKana: 'おにいさん',
      romaji: 'oniisan',
      meaningFa: 'برادر بزرگ‌ترِ شخص دیگر — محترمانه',
      surfaceInLine: 'お兄さん',
      termFurigana: 'お兄さん[おにいさん]',
      noteFa:
        'برادر بزرگ‌ترِ شخص دیگر؛ محترمانه. واکهٔ にい کشیده است. با あに (برادر بزرگ‌ترِ خودت) جفت تمایز بساز. برای برادر کوچک‌ترِ دیگری おとうとさん.',
      exampleJa: 'あの ひとは お兄さんですか。',
      exampleFa: 'آن شخص (دور) برادر بزرگ‌ترِ شماست؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-oniisan',
        s: 's-voc-oniisan',
      },
    },
    {
      id: 'voc-otootosan',
      term: 'お弟さん',
      readingKana: 'おとうとさん',
      romaji: 'otoutosan',
      meaningFa: 'برادر کوچک‌ترِ شخص دیگر — محترمانه',
      surfaceInLine: 'お弟さん',
      termFurigana: 'お弟さん[おとうとさん]',
      noteFa:
        'برادر کوچک‌ترِ شخص دیگر؛ محترمانه. راج در مکالمه با همین شکل پرسید: この ひとは おとうとさん です か. برای برادر کوچک‌ترِ خودت おとうと.',
      lineRef: 's-n5-lesson-02-l13',
      fsrs: {
        w: 'w-voc-otootosan',
        s: 's-voc-otootosan',
      },
    },
    {
      id: 'voc-okusan',
      term: '奥さん',
      readingKana: 'おくさん',
      romaji: 'okusan',
      meaningFa: 'همسرِ شخص دیگر (زن) — محترمانه',
      surfaceInLine: '奥さん',
      termFurigana: '奥さん[おくさん]',
      noteFa:
        'همسرِ زنِ شخص دیگر؛ صورت رایج و مؤدبانه. دربارهٔ همسرِ خودت (زن) つま؛ دربارهٔ همسر زنِ دیگری おくさん. さん پسوند ادب است و به آن چسبیده است.',
      exampleJa: 'あの方の 奥さんです。',
      exampleFa: 'همسرِ آن شخص است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-okusan',
        s: 's-voc-okusan',
      },
    },
    {
      id: 'voc-kiree',
      term: '綺麗',
      readingKana: 'きれい',
      romaji: 'kiree',
      meaningFa: 'زیبا؛ تمیز و مرتب',
      surfaceInLine: '綺麗',
      termFurigana: '綺麗[きれい]',
      noteFa:
        'صفت な؛ «زیبا» و «تمیز و مرتب». در این فصل فقط کاربرد خبری سنجیده می‌شود: きれいです / きれいですね. راج با آن مادرِ یامادا را تعریف می‌کند: おかあさんですか、きれいですね.',
      lineRef: 's-n5-lesson-02-l13',
      fsrs: {
        w: 'w-voc-kiree',
        s: 's-voc-kiree',
      },
    },
    {
      id: 'voc-kazoku',
      term: '家族',
      readingKana: 'かぞく',
      romaji: 'kazoku',
      meaningFa: 'خانواده',
      surfaceInLine: 'ごかぞく',
      termFurigana: '家族[かぞく]',
      noteFa:
        'خانواده؛ گروه خانوادگی. با پیشوند ادب ご به ごかぞく تبدیل می‌شود: ごかぞくは なんにんですか — پرسش اجتماعیِ محور این فصل. دربارهٔ خانوادهٔ خودت بدون ご هم درست است.',
      lineRef: 's-n5-lesson-02-l15',
      fsrs: {
        w: 'w-voc-kazoku',
        s: 's-voc-kazoku',
      },
    },
    {
      id: 'voc-to',
      term: '〜と',
      readingKana: '〜と',
      romaji: 'to',
      meaningFa: 'و؛ همراه با — برای فهرست‌کردن اسم‌ها',
      surfaceInLine: '〜と',
      noteFa:
        '«و» برای فهرست‌کردن اسم‌ها؛ در فهرست پیش از عضو آخر می‌آید: ちち、はは、あにと わたし. بین اعضای فهرست از «،» ژاپنی استفاده می‌شود. فقط برای فهرست اسم است، نه برای وصل دو جمله.',
      lineRef: 's-n5-lesson-02-l16',
      fsrs: {
        w: 'w-voc-to',
        s: 's-voc-to',
      },
    },
    {
      id: 'voc-zembu',
      term: '全部',
      readingKana: 'ぜんぶ',
      romaji: 'zenbu',
      meaningFa: 'همه، کل، در مجموع',
      surfaceInLine: 'ぜんぶで',
      termFurigana: '全部[ぜんぶ]',
      noteFa:
        'همه، کل. ترکیب ぜんぶで = «در مجموع» را به‌صورت آماده یاد بگیر؛ ذرهٔ で در این فصل مستقلاً تدریس نمی‌شود. یامادا با آن تعداد خانواده را جمع می‌زند: ぜんぶで 4 にん です.',
      lineRef: 's-n5-lesson-02-l16',
      fsrs: {
        w: 'w-voc-zembu',
        s: 's-voc-zembu',
      },
    },
    {
      id: 'voc-num-rei',
      term: '零',
      readingKana: 'れい',
      romaji: 'ree',
      meaningFa: 'صفر',
      surfaceInLine: '零',
      termFurigana: '零[れい]',
      noteFa:
        'صفر. در شمارش و شماره‌ها به کار می‌رود؛ در این درس خوانش れい هدف است و ترکیب‌های عددی آن بعداً می‌آید. برای شماره‌تلفن و اعداد اعشاری همین خوانش رایج است.',
      exampleJa: 'れい、いち、に。',
      exampleFa: 'صفر، یک، دو.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-rei',
        s: 's-voc-num-rei',
      },
    },
    {
      id: 'voc-num-ichi',
      term: '一',
      readingKana: 'いち',
      romaji: 'ichi',
      meaningFa: 'یک',
      surfaceInLine: '一',
      termFurigana: '一[いち]',
      noteFa:
        'یک؛ خوانش پایه. در اعداد مرکب همین خوانش می‌آید: じゅういち (۱۱ — در ایستگاه بعد ساخته می‌شود). با ひとり (یک نفر) فرق دارد — آن شکل ویژهٔ شمارش افراد است.',
      exampleJa: 'いち、に、さん。',
      exampleFa: 'یک، دو، سه.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-ichi',
        s: 's-voc-num-ichi',
      },
    },
    {
      id: 'voc-num-ni',
      term: '二',
      readingKana: 'に',
      romaji: 'ni',
      meaningFa: 'دو',
      surfaceInLine: '二',
      termFurigana: '二[に]',
      noteFa:
        'دو؛ خوانش پایه. در اعداد مرکب همین خوانش می‌آید: じゅうに (۱۲ — در ایستگاه بعد ساخته می‌شود). با ふたり (دو نفر) اشتباه نشود — آن شکل ویژهٔ شمارش افراد است.',
      exampleJa: 'に、さん、よん。',
      exampleFa: 'دو، سه، چهار.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-ni',
        s: 's-voc-num-ni',
      },
    },
    {
      id: 'voc-num-san',
      term: '三',
      readingKana: 'さん',
      romaji: 'san',
      meaningFa: 'سه',
      surfaceInLine: '三',
      termFurigana: '三[さん]',
      noteFa:
        'سه؛ خوانش پایه. در にじゅうさん (۲۳) و شمارندهٔ نفر さんにん (سه نفر — ایستگاه بعد) همین خوانش می‌آید. با さん پسوند محترمانه («آقا/خانم») هیچ ربطی ندارد.',
      exampleJa: 'さん、よん、ご。',
      exampleFa: 'سه، چهار، پنج.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-san',
        s: 's-voc-num-san',
      },
    },
    {
      id: 'voc-num-yon',
      term: '四',
      readingKana: 'よん',
      romaji: 'yon',
      meaningFa: 'چهار — خوانش ۱ (پیش از شمارنده)',
      surfaceInLine: '四',
      termFurigana: '四[よん]',
      noteFa:
        'چهار. دو خوانش دارد: よん (رایج در شمارش) و し (در ترکیب‌های ثابت مثل しがつ «آوریل»). در این درس よん. پیش از شمارندهٔ نفر شکل کوتاه よ می‌آید: よにん (چهار نفر).',
      exampleJa: 'よん、ご、ろく。',
      exampleFa: 'چهار، پنج، شش.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-yon',
        s: 's-voc-num-yon',
      },
    },
    {
      id: 'voc-num-go',
      term: '五',
      readingKana: 'ご',
      romaji: 'go',
      meaningFa: 'پنج',
      surfaceInLine: '五',
      termFurigana: '五[ご]',
      noteFa:
        'پنج؛ خوانش پایه. در اعداد مرکب و پیش از شمارندهٔ نفر همین خوانش می‌آید: ごにん (پنج نفر). با ご پیشوند ادب (ごかぞく) فرق دارد — آن به اسم می‌چسبد و عدد نیست.',
      exampleJa: 'ご、ろく、なな。',
      exampleFa: 'پنج، شش، هفت.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-go',
        s: 's-voc-num-go',
      },
    },
    {
      id: 'voc-num-roku',
      term: '六',
      readingKana: 'ろく',
      romaji: 'roku',
      meaningFa: 'شش',
      surfaceInLine: '六',
      termFurigana: '六[ろく]',
      noteFa:
        'شش؛ خوانش پایه. در اعداد مرکب همین خوانش می‌آید: ろくにん (شش نفر) و ろくじゅう (۶۰). کانجی 六 را در این سطح فقط به‌صورت تشخیصی بشناس.',
      exampleJa: 'ろく、なな、はち。',
      exampleFa: 'شش، هفت، هشت.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-roku',
        s: 's-voc-num-roku',
      },
    },
    {
      id: 'voc-num-nana',
      term: '七',
      readingKana: 'なな',
      romaji: 'nana',
      meaningFa: 'هفت — خوانش ۱ (پیش از شمارنده)',
      surfaceInLine: '七',
      termFurigana: '七[なな]',
      noteFa:
        'هفت. دو خوانش دارد: なな (رایج پیش از شمارنده) و しち. در این درس なな و در ななにん (هفت نفر) دیده می‌شود. کانجی 七 را فقط به‌صورت تشخیصی بشناس.',
      exampleJa: 'なな、はち、きゅう。',
      exampleFa: 'هفت، هشت، نه.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-nana',
        s: 's-voc-num-nana',
      },
    },
    {
      id: 'voc-num-hachi',
      term: '八',
      readingKana: 'はち',
      romaji: 'hachi',
      meaningFa: 'هشت',
      surfaceInLine: '八',
      termFurigana: '八[はち]',
      noteFa:
        'هشت؛ خوانش پایه. در شمارندهٔ نفر همین خوانش می‌آید: はちにん (هشت نفر). در فرمول اعداد مرکبِ ایستگاه بعد: はちじゅうはち (۸۸) — هم ده‌تایی و هم یکان.',
      exampleJa: 'はち、きゅう、じゅう。',
      exampleFa: 'هشت، نه، ده.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-hachi',
        s: 's-voc-num-hachi',
      },
    },
    {
      id: 'voc-num-kyuu',
      term: '九',
      readingKana: 'きゅう',
      romaji: 'kyuu',
      meaningFa: 'نه — خوانش ۱ (پیش از شمارنده)',
      surfaceInLine: '九',
      termFurigana: '九[きゅう]',
      noteFa:
        'نه. دو خوانش دارد: きゅう (رایج) و く (در ترکیب‌های ثابت). در این درس きゅう. پیش از شمارندهٔ نفر همین خوانش می‌آید: きゅうにん (نه نفر).',
      exampleJa: 'きゅう、じゅう。',
      exampleFa: 'نه، ده.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-kyuu',
        s: 's-voc-num-kyuu',
      },
    },
    {
      id: 'voc-num-juu',
      term: '十',
      readingKana: 'じゅう',
      romaji: 'juu',
      meaningFa: 'ده',
      surfaceInLine: '十',
      termFurigana: '十[じゅう]',
      noteFa:
        'ده. ده‌تایی‌ها با آن ساخته می‌شوند: じゅういち (۱۱)، にじゅうさん (۲۳) — فرمول ایستگاه بعد. خودِ «ده» هم じゅう است. در شمارندهٔ نفر: じゅうにん (ده نفر).',
      exampleJa: 'じゅういち、じゅうに。',
      exampleFa: 'یازده، دوازده.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-juu',
        s: 's-voc-num-juu',
      },
    },
    {
      id: 'voc-num-hyaku',
      term: '百',
      readingKana: 'ひゃく',
      romaji: 'hyaku',
      meaningFa: 'صد',
      surfaceInLine: '百',
      termFurigana: '百[ひゃく]',
      noteFa:
        'صد؛ واحد صد. در ایستگاه بعد کنار せん (هزار) و まん (ده‌هزار) می‌آید: 100 = ひゃく. ترکیب‌های عددی بزرگ‌تر (۲۰۰، ۳۰۰) در سطح بعد سنجیده می‌شوند و در این درس هدف نیستند.',
      exampleJa: 'ひゃく。',
      exampleFa: 'صد.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-hyaku',
        s: 's-voc-num-hyaku',
      },
    },
    {
      id: 'voc-num-sen',
      term: '千',
      readingKana: 'せん',
      romaji: 'sen',
      meaningFa: 'هزار',
      surfaceInLine: '千',
      termFurigana: '千[せん]',
      noteFa:
        'هزار؛ واحد هزار. با ひゃく (صد) و まん (ده‌هزار) خانوادهٔ واحدها را می‌سازد: 1000 = せん. ترکیب‌های عددی بزرگ‌تر (۲۰۰۰، ۳۰۰۰) در سطح بعد سنجیده می‌شوند و در این درس هدف نیستند.',
      exampleJa: 'せん。',
      exampleFa: 'هزار.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-sen',
        s: 's-voc-num-sen',
      },
    },
    {
      id: 'voc-num-man',
      term: '万',
      readingKana: 'まん',
      romaji: 'man',
      meaningFa: 'ده‌هزار (نام واحد)',
      surfaceInLine: '万',
      termFurigana: '万[まん]',
      noteFa:
        'ده‌هزار؛ واحد ده‌هزار. عدد کامل ۱۰٬۰۰۰ به‌صورت いちまん خوانده می‌شود — いち پیش از まん حذف نمی‌شود. در ایستگاه بعد کنار ひゃく و せん تدریس می‌شود.',
      exampleJa: 'いちまん。',
      exampleFa: 'ده هزار.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-man',
        s: 's-voc-num-man',
      },
    },
    {
      id: 'voc-hitori',
      term: '一人',
      readingKana: 'ひとり',
      romaji: 'hitori',
      meaningFa: 'یک نفر — شکل ویژهٔ شمارش',
      surfaceInLine: '一人',
      termFurigana: '一人[ひとり]',
      noteFa:
        'یک نفر؛ شکل ویژهٔ شمارش افراد. いちにん در این درس پاسخ درست نیست. با ふたり (دو نفر) جفت استثنا را یاد بگیر. در ایستگاه شمارش افراد: むすめさんは ひとりですか.',
      exampleJa: 'わたしは ひとりです。',
      exampleFa: 'من یک نفره‌ام (تنها هستم).',
      lineRef: '',
      fsrs: {
        w: 'w-voc-hitori',
        s: 's-voc-hitori',
      },
    },
    {
      id: 'voc-futari',
      term: '二人',
      readingKana: 'ふたり',
      romaji: 'futari',
      meaningFa: 'دو نفر — شکل ویژهٔ شمارش',
      surfaceInLine: '二人',
      termFurigana: '二人[ふたり]',
      noteFa:
        'دو نفر؛ شکل ویژهٔ شمارش افراد، مثل ひとり. جملهٔ پایانی مکالمه با آن بسته می‌شود: わたしと つまの ふたりです. شکل ににん در این درس معیار نیست.',
      lineRef: 's-n5-lesson-02-l17',
      fsrs: {
        w: 'w-voc-futari',
        s: 's-voc-futari',
      },
    },
    {
      id: 'voc-nannin',
      term: '何人',
      readingKana: 'なんにん',
      romaji: 'nannin',
      meaningFa: 'چند نفر؟',
      surfaceInLine: '何人',
      termFurigana: '何人[なんにん]',
      noteFa:
        'پرسش «چند نفر؟»؛ در پرسش اجتماعیِ محور فصل می‌نشیند: ごかぞくは なんにんですか. با だれ «چه کسی» و どれ «کدام» فرق دارد — なんにん تعداد می‌پرسد، نه هویت.',
      lineRef: 's-n5-lesson-02-l15',
      fsrs: {
        w: 'w-voc-nannin',
        s: 's-voc-nannin',
      },
    },
    {
      id: 'voc-sobo',
      term: 'そぼ',
      readingKana: 'そぼ',
      romaji: 'sobo',
      meaningFa: 'مادربزرگم — فروستانانه',
      surfaceInLine: 'そぼ',
      noteFa:
        'مادربزرگِ خودم — فروستانانه. دربارهٔ خانوادهٔ خودت در گفت‌وگو با بیرون؛ برای مادربزرگِ دیگری おばあさん. در درخت خانواده: そぼは 母の 母です.',
      exampleJa: 'そぼは 母の 母です。',
      exampleFa: 'مادربزرگم، مادرِ مادرم است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-sobo',
        s: 's-voc-sobo',
      },
    },
    {
      id: 'voc-sofu',
      term: 'そふ',
      readingKana: 'そふ',
      romaji: 'sofu',
      meaningFa: 'پدربزرگم — فروستانانه',
      surfaceInLine: 'そふ',
      noteFa:
        'پدربزرگِ خودم — فروستانانه. دربارهٔ خانوادهٔ خودت در گفت‌وگو با بیرون؛ برای پدربزرگِ شخص دیگر おじいさん. در درخت خانواده: そふは 父の 父です.',
      exampleJa: 'そふは 父の 父です。',
      exampleFa: 'پدربزرگم، پدرِ پدرم است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-sofu',
        s: 's-voc-sofu',
      },
    },
    {
      id: 'voc-imooto',
      term: 'いもうと',
      readingKana: 'いもうと',
      romaji: 'imouto',
      meaningFa: 'خواهر کوچک‌ترم — فروستانانه',
      surfaceInLine: 'いもうと',
      noteFa:
        'خواهر کوچک‌ترِ خودم — فروستانانه. برای خواهر کوچک‌ترِ دیگری いもうとさん؛ معیار سن، نسبت به گوینده است. با いもうとさん (محترمانه) فقط در さん فرق دارد.',
      exampleJa: 'この ひとは いもうとです。',
      exampleFa: 'این شخص خواهر کوچک‌ترم است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-imooto',
        s: 's-voc-imooto',
      },
    },
    {
      id: 'voc-ane',
      term: 'あね',
      readingKana: 'あね',
      romaji: 'ane',
      meaningFa: 'خواهر بزرگ‌ترم — فروستانانه',
      surfaceInLine: 'あね',
      noteFa:
        'خواهر بزرگ‌ترِ خودم — فروستانانه. برای خواهر بزرگ‌ترِ شخص دیگر おねえさん به کار می‌رود. معیار، سنِ نسبی با خودِ گوینده است؛ خواهر کوچک‌تر いもうと است.',
      exampleJa: 'あの ひとは あねです。',
      exampleFa: 'آن شخص (دور)، خواهر بزرگ‌ترم است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-ane',
        s: 's-voc-ane',
      },
    },
    {
      id: 'voc-otto',
      term: 'おっと',
      readingKana: 'おっと',
      romaji: 'otto',
      meaningFa: 'شوهرم — فروستانانه',
      surfaceInLine: 'おっと',
      noteFa:
        'شوهرِ خودم (گفت‌وگوی زن) — فروستانانه. برای شوهرِ شخص دیگر ご主人 (بدون さん) به کار می‌رود. با おとうさん (پدر) و おとうと (برادر کوچک‌تر) آواها نزدیک‌اند — دقت کن.',
      exampleJa: 'この ひとは おっとです。',
      exampleFa: 'این شخص شوهرم است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-otto',
        s: 's-voc-otto',
      },
    },
    {
      id: 'voc-musume',
      term: 'むすめ',
      readingKana: 'むすめ',
      romaji: 'musume',
      meaningFa: 'دخترم — فروستانانه',
      surfaceInLine: 'むすめ',
      noteFa:
        'دخترِ خودم — فروستانانه. برای دخترِ شخص دیگر むすめさん. با むすこ (پسر) فقط هجای آخر فرق دارد. در ایستگاه شمارش افراد: むすめは ひとりです.',
      exampleJa: 'むすめは ひとりです。',
      exampleFa: 'یک دختر دارم.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-musume',
        s: 's-voc-musume',
      },
    },
    {
      id: 'voc-musuko',
      term: 'むすこ',
      readingKana: 'むすこ',
      romaji: 'musuko',
      meaningFa: 'پسرم — فروستانانه',
      surfaceInLine: 'むすこ',
      noteFa:
        'پسرِ خودم — فروستانانه. برای پسرِ شخص دیگر むすこさん. با むすめ (دختر) جفت تمایز بساز. در ایستگاه شمارش افراد: むすこは ふたりです.',
      exampleJa: 'むすこは ふたりです。',
      exampleFa: 'دو پسر دارم.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-musuko',
        s: 's-voc-musuko',
      },
    },
    {
      id: 'voc-obaasan',
      term: 'おばあさん',
      readingKana: 'おばあさん',
      romaji: 'obaasan',
      meaningFa: 'مادربزرگِ شخص دیگر — محترمانه',
      surfaceInLine: 'おばあさん',
      noteFa:
        'مادربزرگِ شخص دیگر — محترمانه. در خطاب مستقیم به مادربزرگِ خودت هم طبیعی است؛ دربارهٔ او با بیرون از خانواده そぼ. お + ばあ + さん: ادب در دو جا.',
      exampleJa: 'あの方は おばあさんですか。',
      exampleFa: 'آن شخص مادربزرگ است؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-obaasan',
        s: 's-voc-obaasan',
      },
    },
    {
      id: 'voc-ojiisan',
      term: 'おじいさん',
      readingKana: 'おじいさん',
      romaji: 'ojiisan',
      meaningFa: 'پدربزرگِ شخص دیگر — محترمانه',
      surfaceInLine: 'おじいさん',
      noteFa:
        'پدربزرگِ شخص دیگر — محترمانه. در خطاب مستقیم به پدربزرگِ خودت هم طبیعی است؛ دربارهٔ او با بیرون そふ. お + じい + さん: ادب در دو جا.',
      exampleJa: 'あの方は おじいさんです。',
      exampleFa: 'آن شخص پدربزرگ است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-ojiisan',
        s: 's-voc-ojiisan',
      },
    },
    {
      id: 'voc-oneesan',
      term: 'お姉さん',
      readingKana: 'おねえさん',
      romaji: 'oneesan',
      meaningFa: 'خواهر بزرگ‌ترِ شخص دیگر — محترمانه',
      surfaceInLine: 'お姉さん',
      termFurigana: 'お姉さん[おねえさん]',
      noteFa:
        'خواهر بزرگ‌ترِ شخص دیگر — محترمانه. واکهٔ ねえ کشیده است؛ برای خواهر بزرگ‌ترِ خودت あね. در جدول خانوادهٔ ایستگاه ۱۷ کنار おにいさん دیده می‌شود.',
      exampleJa: 'その ひとは おねえさんですか。',
      exampleFa: 'آن شخص خواهر بزرگ‌ترِ شماست؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-oneesan',
        s: 's-voc-oneesan',
      },
    },
    {
      id: 'voc-imootosan',
      term: 'いもうとさん',
      readingKana: 'いもうとさん',
      romaji: 'imoutosan',
      meaningFa: 'خواهر کوچک‌ترِ شخص دیگر — محترمانه',
      surfaceInLine: 'いもうとさん',
      noteFa:
        'خواهر کوچک‌ترِ شخص دیگر — محترمانه. برای خواهر کوچک‌ترِ خودت いもうと. در این سطح با کانا کافی است؛ کانجی تازه‌ای تدریس نمی‌شود.',
      exampleJa: 'あの方の いもうとさんです。',
      exampleFa: 'خواهر کوچک‌ترِ آن شخص است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-imootosan',
        s: 's-voc-imootosan',
      },
    },
    {
      id: 'voc-goshujin',
      term: 'ご主人',
      readingKana: 'ごしゅじん',
      romaji: 'goshujin',
      meaningFa: 'شوهرِ شخص دیگر — محترمانه (بدون さん)',
      surfaceInLine: 'ご主人',
      termFurigana: 'ご主人[ごしゅじん]',
      noteFa:
        'شوهرِ شخص دیگر — محترمانه. استثنای جزوه: به آن さん اضافه نمی‌شود؛ ごしゅじんさん آموزش داده نشده و در این درس نگو. برای شوهرِ خودت おっと.',
      exampleJa: 'あの方の ご主人です。',
      exampleFa: 'شوهرِ آن شخص است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-goshujin',
        s: 's-voc-goshujin',
      },
    },
    {
      id: 'voc-musumesan',
      term: 'むすめさん',
      readingKana: 'むすめさん',
      romaji: 'musumesan',
      meaningFa: 'دخترِ شخص دیگر — محترمانه',
      surfaceInLine: 'むすめさん',
      noteFa:
        'دخترِ شخص دیگر — محترمانه. برای دخترِ خودت むすめ. دربارهٔ خانوادهٔ مخاطب یا شخص سوم به کار می‌رود: むすめさんは ひとりですか.',
      exampleJa: 'むすめさんは ひとりですか。',
      exampleFa: 'دخترِ شما یک نفر است؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-musumesan',
        s: 's-voc-musumesan',
      },
    },
    {
      id: 'voc-musukosan',
      term: 'むすこさん',
      readingKana: 'むすこさん',
      romaji: 'musukosan',
      meaningFa: 'پسرِ شخص دیگر — محترمانه',
      surfaceInLine: 'むすこさん',
      noteFa:
        'پسرِ شخص دیگر — محترمانه. برای پسرِ خودت むすこ. دربارهٔ خانوادهٔ مخاطب یا شخص سوم به کار می‌رود: むすこさんは ふたりですか. با むすめさん (دخترِ شخص دیگر) فقط هجای دوم فرق دارد.',
      exampleJa: 'むすこさんは ふたりですか。',
      exampleFa: 'پسرِ شما دو نفر است؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-musukosan',
        s: 's-voc-musukosan',
      },
    },
  ],
  grammar: [
    {
      id: 'gr-l02-kono-n',
      pattern: 'この／その／あの＋N（＋どの＋N）',
      titleFa: 'انتخاب اشاره‌گرِ وصفی بر اساس فاصلهٔ مرجع از گوینده و شنونده؛ どの برای پرسش «کدام اسم»',
      lineRefs: ['s-n5-lesson-02-l11'],
      fsrs: {
        gr: 'gr-l02-kono-n',
      },
      conceptFa:
        'خانوادهٔ اشاره‌گرهای وصفی ژاپنی: این شکل‌ها مثل صفت اشاره‌ای پیش از اسم می‌نشینند و مرجع را از دید گوینده جای‌گذاری می‌کنند.',
      usageFa:
        'وقتی همان جمله اسم را با خودش می‌آورد: この ひと/その かさ/あの ざっし؛ برای پرسش «کدام …؟» از میان چند مورد مشخص: どの＋اسم.',
      structureParts: [
        {
          marker: 'この',
          roleFa: 'نشان می‌دهد مرجع نزدیک گوینده است',
        },
        {
          marker: 'その',
          roleFa: 'نشان می‌دهد مرجع نزدیک شنونده و دورتر از گوینده است',
        },
        {
          marker: 'あの',
          roleFa: 'نشان می‌دهد مرجع از هر دو نفر دور است',
        },
        {
          marker: 'どの',
          roleFa: 'پرسشیِ همین ردیف: کدام (اسم پس از آن لازم است)',
        },
      ],
      keyElements: ['この', 'その', 'あの', 'どの'],
      examples: [
        {
          ja: 'この ひとは だれですか。',
          reading: 'この ひとは だれですか。',
          fa: 'این شخص کیست؟ (پرسش عنوان فصل)',
        },
        {
          ja: 'この かばんは わたしの かばんです。',
          reading: 'この かばんは わたしの かばんです。',
          fa: 'این کیف، کیف من است.',
        },
        {
          ja: 'その かさは わたしの かさです。',
          reading: 'その かさは わたしの かさです。',
          fa: 'آن چتر (نزدیک تو)، چتر من است.',
        },
      ],
      recall: {
        promptFa:
          'چهار اشاره‌گرِ وصفیِ این خانواده که پیش از اسم می‌آیند کدام‌اند و هر کدام چه فاصله‌ای را نشان می‌دهند؟',
      },
      translation: [
        {
          fa: 'این کیف، کیف من است.',
          ja: 'この かばんは わたしの かばんです。',
        },
        {
          fa: 'آن چتر (نزدیک تو)، چتر من است.',
          ja: 'その かさは わたしの かさです。',
        },
        {
          fa: 'آن مجلهٔ دور، مجلهٔ من است.',
          ja: 'あの ざっしは わたしの ざっしです。',
        },
        {
          fa: 'کدام چتر؟',
          ja: 'どの かさ',
        },
      ],
      fillBlank: [
        {
          template: '＿＿＿かばんは わたしの かばんです。',
          answer: 'この',
          noteFa: 'مرجع نزدیک گوینده است.',
        },
        {
          template: '＿＿＿かさは わたしの かさです。',
          answer: 'その',
          noteFa: 'مرجع نزدیک شنونده است.',
        },
        {
          template: '＿＿＿ざっしは わたしの ざっしです。',
          answer: 'あの',
          noteFa: 'مرجع دور از هر دو است.',
        },
        {
          template: '＿＿＿ざっし',
          answer: 'どの',
          noteFa: 'پس از جای خالی اسم آمده — ردیف وصفی.',
        },
      ],
    },
    {
      id: 'gr-l02-kore-sore-are',
      pattern: 'これ／それ／あれ（＋どれ／だれの）',
      titleFa: 'ضمیر اشارهٔ مستقل — بعد از آن اسم نمی‌آید؛ どれ «کدام‌یک» و だれの پرسش مالک',
      lineRefs: ['s-n5-lesson-02-l5'],
      fsrs: {
        gr: 'gr-l02-kore-sore-are',
      },
      conceptFa:
        'خانوادهٔ ضمیرهای اشارهٔ مستقل: خودشان جای مرجع را می‌گیرند و بعد از آن‌ها اسمِ همان مرجع نمی‌آید؛ با ذرهٔ は نقش موضوع جمله می‌سازند.',
      usageFa:
        'وقتی اسم را جدا می‌گویی یا لازم نیست تکرار شود: これは みずです / あれは ジュースです؛ پرسش انتخاب مستقل: どれですか؛ پرسش مالک: これは だれの みずですか.',
      structureParts: [
        {
          marker: 'これ',
          roleFa: 'مرجع نزدیک گوینده — به‌تنهایی موضوع جمله',
        },
        {
          marker: 'それ',
          roleFa: 'مرجع نزدیک شنونده — به‌تنهایی',
        },
        {
          marker: 'あれ',
          roleFa: 'مرجع دور از هر دو — به‌تنهایی',
        },
        {
          marker: 'どれ',
          roleFa: 'پرسش مستقل: کدام‌یک؟',
        },
        {
          marker: 'だれの',
          roleFa: 'پرسش مالک پیش از اسم: مالِ چه کسی؟',
        },
      ],
      keyElements: ['これ', 'それ', 'あれ', 'どれ', 'だれの'],
      examples: [
        {
          ja: 'これは だれの みずですか。',
          reading: 'これは だれの みずですか。',
          fa: 'این آب مالِ چه کسی است؟ (نمونهٔ جزوه)',
        },
        {
          ja: 'あれは ジュースです。',
          reading: 'あれは ジュースです。',
          fa: 'آن (دور)، آب‌میوه است.',
        },
        {
          ja: 'それは わたしの しごとでは ありません。',
          reading: 'それは わたしの しごとでは ありません。',
          fa: 'آن کارِ من نیست.',
        },
      ],
      recall: {
        promptFa:
          'چهار ضمیر اشارهٔ مستقلِ این خانواده کدام‌اند، چه تفاوتی با شکل‌های وصفی دارند و پرسش مالک چگونه ساخته می‌شود؟',
      },
      translation: [
        {
          fa: 'این آب مالِ چه کسی است؟',
          ja: 'これは だれの みずですか。',
        },
        {
          fa: 'آن (دور)، آب‌میوه است.',
          ja: 'あれは ジュースです。',
        },
        {
          fa: 'آن کارِ من نیست.',
          ja: 'それは わたしの しごとでは ありません。',
        },
        {
          fa: 'کدام‌یک از مدارک مال یامادا-سان است؟',
          ja: 'やまださんの しりょうは どれですか。',
        },
      ],
      fillBlank: [
        {
          template: '＿＿＿は わたしの みずです。',
          answer: 'これ',
          noteFa: 'بعد از جای خالی は آمده، نه اسم — ضمیر مستقل.',
        },
        {
          template: '＿＿＿ですか。',
          answer: 'どれ',
          noteFa: 'شکل پرسشی مستقل.',
        },
        {
          template: 'これは＿＿＿みずですか。',
          answer: 'だれの',
          noteFa: 'پرسش مالک پیش از اسم.',
        },
        {
          template: '＿＿＿は ジュースです。',
          answer: 'あれ',
          noteFa: 'مرجع دور از هر دو.',
        },
      ],
    },
  ],
  expressions: [
    {
      id: 'chrk-gomenkudasai',
      ja: 'ごめんください。',
      reading: 'ごめんください',
      functionFa: '«کسی هست؟ / اجازه هست؟» — آیین اعلام حضور پشت در خانه یا اتاق کسی',
      formalityFa: 'مؤدبانه — آیینِ در',
      replyFa: 'はい。どなたですか。',
      lineRef: 's-n5-lesson-02-l1',
      fsrs: {
        chrk: 'chrk-chrk-gomenkudasai',
      },
    },
    {
      id: 'chrk-arigatoo-gozaimasu',
      ja: 'ありがとう ございます。',
      reading: 'ありがとう ございます',
      functionFa: '«خیلی متشکرم» — سپاس مؤدبانهٔ کامل (مؤدبانه‌تر از ありがとう)',
      formalityFa: 'مؤدبانه',
      replyFa: 'いいえ。',
      lineRef: 's-n5-lesson-02-l6',
      fsrs: {
        chrk: 'chrk-chrk-arigatoo-gozaimasu',
      },
    },
    {
      id: 'chrk-doozo-haitte',
      ja: 'どうぞ はいってください。',
      reading: 'どうぞ はいってください',
      functionFa: '«بفرمایید وارد شوید» — دعوت میزبان؛ فرمول ثابت (ساختار て در این فصل تدریس نمی‌شود)',
      formalityFa: 'مؤدبانه — فرمول ثابت',
      replyFa: 'おじゃまします。',
      lineRef: 's-n5-lesson-02-l8',
      fsrs: {
        chrk: 'chrk-chrk-doozo-haitte',
      },
    },
    {
      id: 'chrk-ojamashimasu',
      ja: 'おじゃまします。',
      reading: 'おじゃまします',
      functionFa: '«ببخشید که مزاحم می‌شوم» — ادبِ لحظهٔ ورود به خانه یا فضای خصوصی دیگری',
      formalityFa: 'مؤدبانه — لحظهٔ ورود',
      replyFa: '（میزبان پذیرایی می‌کند: おちゃです。どうぞ。）',
      lineRef: 's-n5-lesson-02-l9',
      fsrs: {
        chrk: 'chrk-chrk-ojamashimasu',
      },
    },
    {
      id: 'chrk-itadakimasu',
      ja: 'いただきます。',
      reading: 'いただきます',
      functionFa: '«با سپاس می‌پذیرم» — ادب درست پیش از خوردن یا نوشیدن چیزی که تعارف شده',
      formalityFa: 'مؤدبانه و قدردانانه — پیش از پذیرایی',
      replyFa: '（ادامهٔ گفت‌وگو / میزبان: どうぞ）',
      lineRef: 's-n5-lesson-02-l11',
      fsrs: {
        chrk: 'chrk-chrk-itadakimasu',
      },
    },
    {
      id: 'chrk-gokazoku-nannin',
      ja: 'ごかぞくは なんにんですか。',
      reading: 'ごかぞくは なんにんですか',
      functionFa: '«خانواده‌تان چند نفر است؟» — پرسش اجتماعیِ محور فصل (پیشوند محترمانهٔ ご)',
      formalityFa: 'محترمانه — پرسش اجتماعی',
      replyFa: 'わたしと つまの ふたりです。',
      lineRef: 's-n5-lesson-02-l15',
      fsrs: {
        chrk: 'chrk-chrk-gokazoku-nannin',
      },
    },
  ],
  kanji: [
    {
      kanjiId: 'kj-6bcd',
      fsrs: {
        rec: 'kj-rec-kj-6bcd',
        wri: 'kj-wri-kj-6bcd',
      },
      anchorWordIds: ['voc-haha', 'voc-okaasan'],
      readingWordIds: ['voc-haha', 'voc-okaasan'],
      writingWordIds: ['voc-haha', 'voc-okaasan'],
      conceptFa:
        'مفهوم 母 «مادر» است — شکل نوشتاری مشترک دو واژهٔ مادرِ همین فصل: 母（はは） برای مادرِ خودم در گفت‌وگو با دیگران، و お母さん（おかあさん） برای مادرِ دیگری به شکل محترمانه. این کانجی را به‌عنوان یک واحد دیداری بشناس؛ خوانش‌ها فقط درون همین دو واژه آموزش می‌شوند و فهرست خوانش‌های فرهنگ‌لغت هدف این سطح نیست. داستان ریشه‌شناسی یا ترتیب خط ساختگی ارائه نمی‌شود.',
      writingHintFa:
        'کانجی مشترکِ دو واژهٔ «مادر» این فصل — همان شکلی که در واژهٔ فروستانانهٔ はは و در واژهٔ محترمانهٔ おかあさん (با お و さん) می‌آید؛ شکلش دو نقطهٔ درونی دارد و با کانای はは فرق دارد.',
    },
    {
      kanjiId: 'kj-7236',
      fsrs: {
        rec: 'kj-rec-kj-7236',
        wri: 'kj-wri-kj-7236',
      },
      anchorWordIds: ['voc-chichi', 'voc-otoosan'],
      readingWordIds: ['voc-chichi', 'voc-otoosan'],
      writingWordIds: ['voc-chichi', 'voc-otoosan'],
      conceptFa:
        'مفهوم 父 «پدر» است — شکل نوشتاری مشترک دو واژهٔ پدرِ همین فصل: 父（ちち） برای پدرِ خودم و お父さん（おとうさん） محترمانه برای پدرِ دیگری. با کانجی مادر تمایز می‌دهد و به‌عنوان واحد دیداری تشخیص داده می‌شود؛ ترتیب خط‌ها فقط با منبع معتبر محصول قابل آموزش است و در این بسته حدس زده نمی‌شود.',
      writingHintFa:
        'کانجی مشترکِ دو واژهٔ «پدر» این فصل — همان شکلی که در ちち و در おとうさん (با お و さん) می‌آید؛ چهار خط که دو خط بالایی‌اش به بیرون باز است و با کانجی مادر فرق دارد.',
    },
  ],
  stations: [
    {
      slug: 'stn-l02-01-anchor',
      type: 'anchor',
      titleFa: 'صحنهٔ بازدید — راج برای دیدن یامادا آمده است؛ چیزی مربوط به ',
      objectiveFa: 'زبان‌آموز از صحنهٔ نخست بفهمد چه کسی به دیدار آمده و چه اتفاق کلی‌ای رخ می‌دهد.',
      core: true,
      order: 0,
      prerequisites: [],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-0',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-01-anchor:verify',
        'n5-lesson-02:stn-l02-01-anchor:gist',
        'n5-lesson-02:stn-l02-01-anchor:exit',
      ],
      estMinutes: 3,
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
          id: 'sc-intro-stn-l02-01-anchor',
          titleFa: '',
          bodyFa:
            'صحنهٔ بازدید — راج برای دیدن یامادا آمده است؛ چیزی مربوط به کار فردا همراه دارد، در را باز می‌کنند، دعوت به داخل می‌شود و پذیرایی انجام می‌شود. کاملاً طبیعی است که جمله‌های این مکالمه را الان بلد نباشی؛ قرارمان این است که تا پایان این فصل همهٔ واژه‌ها و عبارت‌های لازمِ همین صحنه را یاد بگیری. لازم نیست هیچ جمله‌ای را از حفظ بخوانی؛ این مکالمه فقط برای دیدن فضای موقعیت است.',
        },
        {
          kind: 'dialogue-player',
          id: 'dp-a2',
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
          ],
          lineTeaching: true,
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a3',
          exerciseIds: ['ex-stn-l02-01-anchor-a3'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a4',
          exerciseIds: ['ex-stn-l02-01-anchor-a4'],
        },
        {
          kind: 'scene',
          id: 'sc-a4',
          titleFa:
            'یک مهمان آمده است · میزبان او را دعوت و پذیرایی می‌کند · در ایستگاه‌های بعدی، عبارت‌های لازم برای همین موقعیت را یاد می‌گیری. بعد از ایستگاه‌های ۲ تا ۶، فقط خطوط مرتبط دوباره دیده می‌شوند؛ مکالمه آزمون حفظ‌کردن نیست.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-02-visit-expr',
      type: 'vocab',
      titleFa: 'زبان‌آموز پنج عبارت اصلی زنجیرهٔ بازدید را در موقعیت درست به',
      objectiveFa: 'زبان‌آموز پنج عبارت اصلی زنجیرهٔ بازدید را در موقعیت درست به‌کار ببرد.',
      core: true,
      order: 1,
      prerequisites: ['stn-l02-01-anchor'],
      lineRefs: ['s-n5-lesson-02-l1', 's-n5-lesson-02-l9'],
      objectiveCode: 'OBJ-N5-LESSON-02-1',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-02-visit-expr:meaning',
        'n5-lesson-02:stn-l02-02-visit-expr:meaning',
        'n5-lesson-02:stn-l02-02-visit-expr:register',
        'n5-lesson-02:stn-l02-02-visit-expr:build',
        'n5-lesson-02:stn-l02-02-visit-expr:exit',
      ],
      estMinutes: 4,
      estLoad: 'light',
      completion: {
        kind: 'task_completed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'vocab-card',
          id: 'wcard-voc-doozo',
          wordId: 'voc-doozo',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-gomenkudasai',
          expressionId: 'chrk-gomenkudasai',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-arigatoo-gozaimasu',
          expressionId: 'chrk-arigatoo-gozaimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e1',
          exerciseIds: ['ex-stn-l02-02-visit-expr-e1'],
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-doozo-haitte',
          expressionId: 'chrk-doozo-haitte',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-ojamashimasu',
          expressionId: 'chrk-ojamashimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e2',
          exerciseIds: ['ex-stn-l02-02-visit-expr-e2'],
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-itadakimasu',
          expressionId: 'chrk-itadakimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e3',
          exerciseIds: ['ex-stn-l02-02-visit-expr-e3'],
        },
        {
          kind: 'scene',
          id: 'sc-e3',
          titleFa:
            'در بازدید از خانهٔ دیگری فقط دانستن معنی کافی نیست؛ مهم است بدانی هر عبارت را در کدام لحظه می‌گویی. زنجیرهٔ لحظه‌ها: پشت در و اعلام حضور → ごめんください · لحظهٔ ورود به خانهٔ دیگری → おじゃまします · پیش از خوردن یا نوشیدن → いただきます · پس از دریافت چیزی یا کمک → ありがとう ございます. هر عبارت یک لحظهٔ اجتماعی مشخص دارد.',
          bodyFa:
            'ごめんください。→ どうぞ はいってください。→ おじゃまします。→ おちゃです。どうぞ。→ いただきます。\nهای‌لایت: いただきます',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e4',
          exerciseIds: ['ex-stn-l02-02-visit-expr-e4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e5',
          exerciseIds: ['ex-stn-l02-02-visit-expr-e5'],
        },
        {
          kind: 'scene',
          id: 'sc-e5',
          titleFa:
            'عبارت را با لحظهٔ استفاده یاد بگیر، نه فقط با ترجمه · میزبان دعوت می‌کند؛ مهمان هنگام ورود おじゃまします می‌گوید · いただきます مخصوص پیش از خوردن یا نوشیدن است · در این فصل どういたしまして (پاسخ سپاس) آموزش داده نمی‌شود.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-03-vocab-work',
      type: 'vocab',
      titleFa: 'واژگان کار و شرکت را تشخیص دهد و با の دو اسم را به هم پیوند ',
      objectiveFa: 'واژگان کار و شرکت را تشخیص دهد و با の دو اسم را به هم پیوند دهد.',
      core: true,
      order: 2,
      prerequisites: ['stn-l02-01-anchor'],
      lineRefs: ['s-n5-lesson-02-l3', 's-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-2',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-03-vocab-work:encounter',
        'n5-lesson-02:stn-l02-03-vocab-work:form',
        'n5-lesson-02:stn-l02-03-vocab-work:form',
        'n5-lesson-02:stn-l02-03-vocab-work:meaning',
        'n5-lesson-02:stn-l02-03-vocab-work:meaning',
        'n5-lesson-02:stn-l02-03-vocab-work:meaning',
        'n5-lesson-02:stn-l02-03-vocab-work:collocation',
        'n5-lesson-02:stn-l02-03-vocab-work:build',
        'n5-lesson-02:stn-l02-03-vocab-work:exit',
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
          id: 'sc-w0',
          titleFa:
            'راج همکارِ یامادا در همان شرکت است و برای کارِ فردا مدارکی آورده. امروز دربارهٔ شرکت، کار و مدارک حرف می‌زنیم و یاد می‌گیریم دو اسم را با の به هم وصل کنیم.',
          bodyFa:
            'こんにちは、おなじかいしゃの ラジです。\nkonnichiwa onajikaishano rajidesu\nهای‌لایت: おなじかいしゃの',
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
          id: 'wcard-voc-shigoto',
          wordId: 'voc-shigoto',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-w1',
          exerciseIds: ['ex-stn-l02-03-vocab-work-w1'],
        },
        {
          kind: 'scene',
          id: 'sc-w1',
          titleFa: 'form',
          bodyFa: '__かいしゃの ラジです。\nهای‌لایت: おなじ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-shiryoo',
          wordId: 'voc-shiryoo',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-no',
          wordId: 'voc-no',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-w2',
          exerciseIds: ['ex-stn-l02-03-vocab-work-w2'],
        },
        {
          kind: 'scene',
          id: 'sc-w3',
          titleFa:
            'تمایز مهم: かいしゃ سازمان و محل کار است؛ しごت خودِ کار و مسئولیت. مدارکِ کاری هم しりょう است: برگه‌ها و مطالب آماده‌شده برای کار یا جلسه — راج مدارکِ کارِ فردا را می‌آورد.',
          bodyFa: 'しごとの しりょう\nshigotono shiryoo\nهای‌لایت: しごと · しりょう',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-w4',
          exerciseIds: ['ex-stn-l02-03-vocab-work-w4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-w5',
          exerciseIds: ['ex-stn-l02-03-vocab-work-w5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-w6',
          exerciseIds: ['ex-stn-l02-03-vocab-work-w6'],
        },
        {
          kind: 'scene',
          id: 'sc-w6',
          titleFa:
            '〜の: اسم اول را به اسم دوم وصل می‌کند — مثل کسرهٔ اضافه. رابطه از بافت معلوم می‌شود: わたしの かいしゃ (شرکتِ من) · しごとの しりょう (مدارکِ کار) · おなじ かいしゃの ラジ (راجِ شرکتِ مشترک). の به‌تنهایی همیشه «مالِ» نیست.',
          bodyFa: 'わたし __ かいしゃ\nهای‌لایت: の',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-w7',
          exerciseIds: ['ex-stn-l02-03-vocab-work-w7'],
        },
        {
          kind: 'scene',
          id: 'sc-w7',
          titleFa: 'build',
          bodyFa: 'しごと __ しりょう\nshigoto no shiryoo\nهای‌لایت: の',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-w8',
          exerciseIds: ['ex-stn-l02-03-vocab-work-w8'],
        },
        {
          kind: 'scene',
          id: 'sc-w8',
          titleFa:
            'かいしゃ = شرکت · しごと = کار · しりょう = مدارک · الگوی اصلی: اسم ۱ + の + اسم ۲ · おなじかいしゃの ラジです = «راجِ شرکتِ مشترک» — نمونهٔ حل‌شدهٔ جزوه.',
          bodyFa: 'わたしの __です。',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-04-vocab-objects',
      type: 'vocab',
      titleFa: 'پنج شیء روزمره را از روی معنی تشخیص دهد و نام ژاپنی آن‌ها را',
      objectiveFa: 'پنج شیء روزمره را از روی معنی تشخیص دهد و نام ژاپنی آن‌ها را بازیابی کند.',
      core: true,
      order: 3,
      prerequisites: ['stn-l02-01-anchor'],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-3',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-04-vocab-objects:encounter',
        'n5-lesson-02:stn-l02-04-vocab-objects:form',
        'n5-lesson-02:stn-l02-04-vocab-objects:form',
        'n5-lesson-02:stn-l02-04-vocab-objects:meaning',
        'n5-lesson-02:stn-l02-04-vocab-objects:meaning',
        'n5-lesson-02:stn-l02-04-vocab-objects:build',
        'n5-lesson-02:stn-l02-04-vocab-objects:exit',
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
          id: 'sc-o0',
          titleFa:
            'در اتاقی که راج و یامادا نشسته‌اند چند وسیلهٔ آشنا می‌بینی: مجله، روزنامه، عکس، چتر و کیف. اول شکل و معنی هر کلمه را یاد می‌گیری؛ در درس اشاره، همین اشیا مادهٔ تمرین اشاره‌گرها می‌شوند.',
          bodyFa: 'ざっし · しんぶん · しゃしん · かさ · かばん\nzasshi · shimbun · shashin · kasa · kaban',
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
          kind: 'vocab-card',
          id: 'wcard-voc-shashin',
          wordId: 'voc-shashin',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o1',
          exerciseIds: ['ex-stn-l02-04-vocab-objects-o1'],
        },
        {
          kind: 'scene',
          id: 'sc-o1',
          titleFa: 'form',
          bodyFa: '__です。',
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
          id: 'blk-ex-o2',
          exerciseIds: ['ex-stn-l02-04-vocab-objects-o2'],
        },
        {
          kind: 'scene',
          id: 'sc-o2',
          titleFa: 'form',
          bodyFa: '__です。',
        },
        {
          kind: 'scene',
          id: 'sc-o3',
          titleFa:
            'نقشهٔ پنج واژه: ざっし = مجله (نشریهٔ موضوعی) · しんぶん = روزنامه (نشریهٔ خبری) · しゃしん = عکس (تصویر دوربین) · かさ = چتر (وسیلهٔ باران) · かばん = کیف (حمل وسایل). جفت گیج‌کننده: かさ/かばん — چتر/کیف.',
          bodyFa: 'ざっし · しんぶん · しゃしん · かさ · かばん',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o4',
          exerciseIds: ['ex-stn-l02-04-vocab-objects-o4'],
        },
        {
          kind: 'scene',
          id: 'sc-o4',
          titleFa: 'meaning',
          bodyFa: '__です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o5',
          exerciseIds: ['ex-stn-l02-04-vocab-objects-o5'],
        },
        {
          kind: 'scene',
          id: 'sc-o5',
          titleFa: 'build',
          bodyFa: '__です。\nshashin desu\nهای‌لایت: しゃしん',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o6',
          exerciseIds: ['ex-stn-l02-04-vocab-objects-o6'],
        },
        {
          kind: 'scene',
          id: 'sc-o6',
          titleFa:
            'پنج واژهٔ این ایستگاه بعداً مادهٔ تمرین اشاره می‌شوند · جفت مهم: かさ چتر است و かばん کیف · ざっし مجله و しんぶん روزنامه‌اند؛ しゃしん عکس است · کانجی‌ها در سطح شناختی نمایش داده می‌شوند و خوانش کانا معیار است.',
          bodyFa: '__です。',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-05-vocab-visit-words',
      type: 'vocab',
      titleFa: 'چهار واژهٔ صحنهٔ ملاقات را از نظر معنی و نقش تشخیص دهد.',
      objectiveFa: 'چهار واژهٔ صحنهٔ ملاقات را از نظر معنی و نقش تشخیص دهد.',
      core: true,
      order: 4,
      prerequisites: ['stn-l02-02-visit-expr'],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-4',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-05-vocab-visit-words:encounter',
        'n5-lesson-02:stn-l02-05-vocab-visit-words:form',
        'n5-lesson-02:stn-l02-05-vocab-visit-words:form',
        'n5-lesson-02:stn-l02-05-vocab-visit-words:meaning',
        'n5-lesson-02:stn-l02-05-vocab-visit-words:situation',
        'n5-lesson-02:stn-l02-05-vocab-visit-words:collocation',
        'n5-lesson-02:stn-l02-05-vocab-visit-words:exit',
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
          id: 'sc-v0',
          titleFa:
            'در مکالمهٔ بازدید، مهمان دربارهٔ فردا حرف می‌زند، واکنش نشان می‌دهد، چیزی را تقدیم می‌کند و وارد می‌شود. چهار واژهٔ این ایستگاه همین بخش‌ها را روشن می‌کنند.',
          bodyFa: 'これ、あしたの しごとの しりょうです。\nkore ashitano shigotono shiryoodesu\nهای‌لایت: あした',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ashita',
          wordId: 'voc-ashita',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-aa',
          wordId: 'voc-aa',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-hairu',
          wordId: 'voc-hairu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v1',
          exerciseIds: ['ex-stn-l02-05-vocab-visit-words-v1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v2',
          exerciseIds: ['ex-stn-l02-05-vocab-visit-words-v2'],
        },
        {
          kind: 'scene',
          id: 'sc-v2',
          titleFa: 'form',
          bodyFa: '__、そうですか。',
        },
        {
          kind: 'scene',
          id: 'sc-v3',
          titleFa:
            'نقش‌ها: あした = زمان · ああ = واکنش گفتاری · どうぞ = تعارف («بفرمایید») · はいる = فعلِ «وارد شدن». はいる را در عبارت ثابت はいってください دیده‌ای؛ صرف فعل در این فصل آموزش داده نمی‌شود — فقط همین شکل قابل‌فهم است.',
          bodyFa: 'あした · ああ · どうぞ · はいる\nashita · aa · doozo · hairu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v4',
          exerciseIds: ['ex-stn-l02-05-vocab-visit-words-v4'],
        },
        {
          kind: 'scene',
          id: 'sc-v4',
          titleFa: 'situation',
          bodyFa: 'おちゃです。__。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v5',
          exerciseIds: ['ex-stn-l02-05-vocab-visit-words-v5'],
        },
        {
          kind: 'scene',
          id: 'sc-v5',
          titleFa: 'یادآوری پیوند の: あしたの しごと = کارِ مربوط به فردا.',
          bodyFa: 'あしたの しごと\nهای‌لایت: の',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v6',
          exerciseIds: ['ex-stn-l02-05-vocab-visit-words-v6'],
        },
        {
          kind: 'scene',
          id: 'sc-v6',
          titleFa:
            'あした = فردا · ああ = واکنش · どうぞ = بفرمایید · はいる = وارد شدن · どうぞ فقط یک هویت مرور دارد — در فرمول ایستگاه ۲ کارت تکراری نمی‌سازد.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-06-vocab-drinks',
      type: 'vocab',
      titleFa: 'چهار نوشیدنی را از روی معنی بشناسد و تفاوت おちゃ و こうちゃ را تشخ',
      objectiveFa: 'چهار نوشیدنی را از روی معنی بشناسد و تفاوت おちゃ و こうちゃ را تشخیص دهد.',
      core: true,
      order: 5,
      prerequisites: ['stn-l02-02-visit-expr'],
      lineRefs: ['s-n5-lesson-02-l10'],
      objectiveCode: 'OBJ-N5-LESSON-02-5',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-06-vocab-drinks:encounter',
        'n5-lesson-02:stn-l02-06-vocab-drinks:form',
        'n5-lesson-02:stn-l02-06-vocab-drinks:form',
        'n5-lesson-02:stn-l02-06-vocab-drinks:meaning',
        'n5-lesson-02:stn-l02-06-vocab-drinks:situation',
        'n5-lesson-02:stn-l02-06-vocab-drinks:build',
        'n5-lesson-02:stn-l02-06-vocab-drinks:exit',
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
          id: 'sc-d0',
          titleFa:
            'میزبان برای مهمان نوشیدنی می‌آورد. در این ایستگاه نام چهار نوشیدنی را می‌آموزی تا در موقعیت پذیرایی و پذیرش به‌کار بروند.',
          bodyFa: 'おちゃです。どうぞ。\nochadesu doozo\nهای‌لایت: おちゃ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-mizu',
          wordId: 'voc-mizu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ocha',
          wordId: 'voc-ocha',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-juusu',
          wordId: 'voc-juusu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d1',
          exerciseIds: ['ex-stn-l02-06-vocab-drinks-d1'],
        },
        {
          kind: 'scene',
          id: 'sc-d1',
          titleFa: 'form',
          bodyFa: '__です。',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-koocha',
          wordId: 'voc-koocha',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d2',
          exerciseIds: ['ex-stn-l02-06-vocab-drinks-d2'],
        },
        {
          kind: 'scene',
          id: 'sc-d2',
          titleFa: 'form',
          bodyFa: '__です。',
        },
        {
          kind: 'scene',
          id: 'sc-d3',
          titleFa:
            'تمایز مهم: おちゃ و こうちゃ هر دو چای‌اند، اما در این درس اولی چای سبز/چای معمولِ روزمره است و دومی چای سیاه. ジュース آب‌میوهٔ وام‌گرفته با کاتاکانا است.',
          bodyFa: 'おちゃ · こうちゃ · みず · ジュース\nocha · koocha · mizu · juusu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d4',
          exerciseIds: ['ex-stn-l02-06-vocab-drinks-d4'],
        },
        {
          kind: 'scene',
          id: 'sc-d4',
          titleFa: 'situation',
          bodyFa: '__です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d5',
          exerciseIds: ['ex-stn-l02-06-vocab-drinks-d5'],
        },
        {
          kind: 'scene',
          id: 'sc-d5',
          titleFa: 'build',
          bodyFa: '__です。\njuusu desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d6',
          exerciseIds: ['ex-stn-l02-06-vocab-drinks-d6'],
        },
        {
          kind: 'scene',
          id: 'sc-d6',
          titleFa:
            'おちゃ و こうちゃ هر دو چای‌اند اما نوعشان فرق دارد · みず آب و ジュース آب‌میوه است · این واژه‌ها در ایستگاه اشاره (۱۴) برای تمرین これ/それ/あれ استفاده می‌شوند.',
          bodyFa: '__です。どうぞ。',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-07-listen-visit',
      type: 'structure',
      titleFa: 'از روی متن مکالمه، عبارت مرتبط با هر لحظهٔ بازدید را تشخیص د',
      objectiveFa: 'از روی متن مکالمه، عبارت مرتبط با هر لحظهٔ بازدید را تشخیص دهد.',
      core: true,
      order: 6,
      prerequisites: [
        'stn-l02-02-visit-expr',
        'stn-l02-03-vocab-work',
        'stn-l02-04-vocab-objects',
        'stn-l02-05-vocab-visit-words',
        'stn-l02-06-vocab-drinks',
      ],
      lineRefs: ['s-n5-lesson-02-l1', 's-n5-lesson-02-l9', 's-n5-lesson-02-l8'],
      objectiveCode: 'OBJ-N5-LESSON-02-6',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-07-listen-visit:words',
        'n5-lesson-02:stn-l02-07-listen-visit:chunks',
        'n5-lesson-02:stn-l02-07-listen-visit:sentence',
        'n5-lesson-02:stn-l02-07-listen-visit:text',
        'n5-lesson-02:stn-l02-07-listen-visit:inference',
        'n5-lesson-02:stn-l02-07-listen-visit:exit',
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
          id: 'rc-t0',
          patternJa: 'words',
          titleFa: 'متن مکالمه را دوباره می‌بینی؛ این بار قرار نیست جمله‌ها را حفظ کنی. باید بفهمی ه',
          bodyFa:
            'متن مکالمه را دوباره می‌بینی؛ این بار قرار نیست جمله‌ها را حفظ کنی. باید بفهمی هر عبارت در کدام لحظهٔ بازدید به کار می‌رود و چه کسی آن را می‌گوید. (این نسخه از متن استفاده می‌کند — نه صدای ضبط‌شده.)',
        },
        {
          kind: 'rule-card',
          id: 'rc-t1',
          patternJa: 'ごめんください。→ おじゃまします。→ いただきます。',
          titleFa: 'زنجیرهٔ بازدید در نوبت‌های ۱ تا ۱۰: اعلام حضور (ごめんください) → پرسش میزبان (どなたですか) ',
          bodyFa:
            'زنجیرهٔ بازدید در نوبت‌های ۱ تا ۱۰: اعلام حضور (ごめんください) → پرسش میزبان (どなたですか) → معرفی با شرکت مشترک → تحویل مدارکِ فردا → دعوت به ورود → ادبِ ورود → پذیرایی با چای.\nごめんください。→ おじゃまします。→ いただきます。\ngomenkudasai → doozo haittekudasai → ojamashimasu → ochadesu doozo',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-t2',
          exerciseIds: ['ex-stn-l02-07-listen-visit-t2'],
        },
        {
          kind: 'scene',
          id: 'sc-t2',
          titleFa: 'sentence',
          bodyFa: 'おじゃまします。\nojamashimasu\nهای‌لایت: おじゃまします',
        },
        {
          kind: 'rule-card',
          id: 'rc-t3',
          patternJa: 'どうぞ はいってください。',
          titleFa: 'جملهٔ دعوت: どうぞ はいってください。 — این جمله از سوی میزبان و با هدف دعوت به ورود گفته می',
          bodyFa:
            'جملهٔ دعوت: どうぞ はいってください。 — این جمله از سوی میزبان و با هدف دعوت به ورود گفته می‌شود (نوبت ۸، آندو/یامادا). پاسخ طبیعیِ مهمان در لحظهٔ ورود، おじゃまします است.\nどうぞ はいってください。\ndoozo haittekudasai',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-t4',
          exerciseIds: ['ex-stn-l02-07-listen-visit-t4'],
        },
        {
          kind: 'scene',
          id: 'sc-t4',
          titleFa: 'inference',
          bodyFa: '__ はいってください。\nهای‌لایت: どうぞ',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-t5',
          exerciseIds: ['ex-stn-l02-07-listen-visit-t5'],
        },
        {
          kind: 'scene',
          id: 'sc-t5',
          titleFa:
            'این ایستگاه در نسخهٔ فعلی از متن استفاده می‌کند، نه صدای ضبط‌شده · بعد از تهیهٔ فایل صوتی معتبر، همین محرک‌ها با صوت واقعی جایگزین می‌شوند؛ تا آن زمان ادعای مهارت شنیداری نمی‌کنیم.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-08-practice-visit',
      type: 'practice',
      titleFa: 'عبارت‌ها و واژگان بازدید را در موقعیت‌های تازه ترکیب و انتخا',
      objectiveFa: 'عبارت‌ها و واژگان بازدید را در موقعیت‌های تازه ترکیب و انتخاب کند.',
      core: true,
      order: 7,
      prerequisites: [
        'stn-l02-03-vocab-work',
        'stn-l02-04-vocab-objects',
        'stn-l02-05-vocab-visit-words',
        'stn-l02-06-vocab-drinks',
        'stn-l02-07-listen-visit',
      ],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-7',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-08-practice-visit:scene',
        'n5-lesson-02:stn-l02-08-practice-visit:item',
        'n5-lesson-02:stn-l02-08-practice-visit:item',
        'n5-lesson-02:stn-l02-08-practice-visit:item',
        'n5-lesson-02:stn-l02-08-practice-visit:item',
        'n5-lesson-02:stn-l02-08-practice-visit:item',
        'n5-lesson-02:stn-l02-08-practice-visit:item',
        'n5-lesson-02:stn-l02-08-practice-visit:wrap',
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
          id: 'sc-p0',
          titleFa:
            'این بار راج و یامادا نیستند: تو به خانهٔ یک دوست رفته‌ای و چند مدرک کاری همراه داری. عبارت مناسب هر لحظه را انتخاب کن. (تمرین درهم‌آمیخته: همهٔ چیزهایی که در ایستگاه‌های ۲ تا ۷ آموختی.)',
          bodyFa: '',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p1',
          exerciseIds: ['ex-stn-l02-08-practice-visit-p1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p2',
          exerciseIds: ['ex-stn-l02-08-practice-visit-p2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p3',
          exerciseIds: ['ex-stn-l02-08-practice-visit-p3'],
        },
        {
          kind: 'scene',
          id: 'sc-p3',
          titleFa: 'item',
          bodyFa: '__です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p4',
          exerciseIds: ['ex-stn-l02-08-practice-visit-p4'],
        },
        {
          kind: 'scene',
          id: 'sc-p4',
          titleFa: 'item',
          bodyFa: '__。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p5',
          exerciseIds: ['ex-stn-l02-08-practice-visit-p5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p6',
          exerciseIds: ['ex-stn-l02-08-practice-visit-p6'],
        },
        {
          kind: 'scene',
          id: 'sc-p6',
          titleFa: 'item',
          bodyFa: 'おちゃです。__。',
        },
        {
          kind: 'scene',
          id: 'sc-p7',
          titleFa:
            'این تمرین از تشخیص واژه به انتخاب در موقعیت تازه پیش رفت · هنوز تولید آزادِ ژاپنی ادعا نشده — فعالیت تولیدی نیمه‌هدایت‌شده در ایستگاه انتقال (۹) انجام می‌شود · بازخوردها و پاسخ‌های درست همه از ایستگاه‌های ۲ تا ۷ آمده‌اند.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-09-transfer-visit',
      type: 'structure',
      titleFa: 'در یک بازدید تازه، زنجیرهٔ ادبِ در، ورود و پذیرایی را با راه',
      objectiveFa: 'در یک بازدید تازه، زنجیرهٔ ادبِ در، ورود و پذیرایی را با راهنمایی محدود اجرا کند.',
      core: true,
      order: 8,
      prerequisites: ['stn-l02-02-visit-expr', 'stn-l02-08-practice-visit'],
      lineRefs: ['s-n5-lesson-02-l8', 's-n5-lesson-02-l9'],
      objectiveCode: 'OBJ-N5-LESSON-02-8',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-09-transfer-visit:scene',
        'n5-lesson-02:stn-l02-09-transfer-visit:pattern',
        'n5-lesson-02:stn-l02-09-transfer-visit:build',
        'n5-lesson-02:stn-l02-09-transfer-visit:build',
        'n5-lesson-02:stn-l02-09-transfer-visit:exit',
      ],
      estMinutes: 4,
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
          id: 'sc-r0',
          titleFa:
            'یکی از همکاران به خانه‌ات آمده است؛ این بار تو میزبان هستی. مهمان پشت در اعلام حضور می‌کند، تو دعوتش می‌کنی و بعد نوشیدنی تعارف می‌کنی. جمله‌ها را از روی موقعیت بساز، نه از حفظ.',
          bodyFa: '',
        },
        {
          kind: 'rule-card',
          id: 'rc-r0p',
          patternJa: 'どうぞ はいってください。',
          titleFa: 'قالب: [عبارت تعارف] + [فرمول ثابت دعوت به ورود] · معیار: عبارت دعوت درست باشد و ',
          bodyFa:
            'قالب: [عبارت تعارف] + [فرمول ثابت دعوت به ورود] · معیار: عبارت دعوت درست باشد و ترتیب واژه‌ها قابل‌فهم باشد.\nどうぞ はいってください。\ndoozo haittekudasai',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-r1',
          exerciseIds: ['ex-stn-l02-09-transfer-visit-r1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-r2',
          exerciseIds: ['ex-stn-l02-09-transfer-visit-r2'],
        },
        {
          kind: 'scene',
          id: 'sc-r2',
          titleFa: 'معیار خودارزیابی: نقش گوینده درست است؟ عبارت با لحظهٔ ورود هماهنگ است؟',
          bodyFa: 'おじゃまします。\nojamashimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-r3',
          exerciseIds: ['ex-stn-l02-09-transfer-visit-r3'],
        },
        {
          kind: 'scene',
          id: 'sc-r3',
          titleFa:
            'این انتقال نیمه‌هدایت‌شده است؛ هنوز مکالمهٔ آزاد سنجیده نمی‌شود · موفقیت یعنی انتخاب عبارت درست برای نقش و موقعیت تازه، نه بازسازی دیالوگ اصلی.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-10-reconnect',
      type: 'anchor',
      titleFa: 'لنگر دوم — عکس خانواده',
      objectiveFa: 'بفهمد گفت‌وگو از بازدید به عکس خانواده منتقل شده و چه کسی دربارهٔ چه کسی سؤال می‌پرسد.',
      core: true,
      order: 9,
      prerequisites: ['stn-l02-09-transfer-visit'],
      lineRefs: ['s-n5-lesson-02-l12'],
      objectiveCode: 'OBJ-N5-LESSON-02-9',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-10-reconnect:scene',
        'n5-lesson-02:stn-l02-10-reconnect:verify',
        'n5-lesson-02:stn-l02-10-reconnect:gist',
        'n5-lesson-02:stn-l02-10-reconnect:exit',
      ],
      estMinutes: 3,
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
          id: 'sc-intro-stn-l02-10-reconnect',
          titleFa: '',
          bodyFa: 'لنگر دوم — عکس خانواده',
        },
        {
          kind: 'scene',
          id: 'sc-b0',
          titleFa:
            'عکس روی دیوار — راج عکسی از خانوادهٔ یامادا می‌بیند و دربارهٔ افراد آن سؤال می‌کند؛ بعد دو نفر دربارهٔ تعداد اعضای خانوادهٔ یکدیگر حرف می‌زنند. واژه‌های خانواده، اشاره‌گرها و شمارش در این مکالمه فعلاً فقط دیده می‌شوند — هنوز از آن‌ها سؤال جزئی گرفته نمی‌شود.',
          bodyFa: '',
        },
        {
          kind: 'dialogue-player',
          id: 'dp-b1',
          focusLineRefs: [
            's-n5-lesson-02-l12',
            's-n5-lesson-02-l13',
            's-n5-lesson-02-l14',
            's-n5-lesson-02-l15',
            's-n5-lesson-02-l16',
            's-n5-lesson-02-l17',
          ],
          lineTeaching: true,
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02-10-reconnect-b2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b3',
          exerciseIds: ['ex-stn-l02-10-reconnect-b3'],
        },
        {
          kind: 'scene',
          id: 'sc-b3',
          titleFa:
            'صحنهٔ دوم دربارهٔ عکس خانواده است · از اینجا وارد واژگان اشاره، شخص و سپس خانواده می‌شویم · شکل じゃ در نوبت ۱۴ (おとうとじゃ ありません) فقط قابل‌فهم عرضه می‌شود — تدریس ساختاری آن به فصل‌های بعد موکول است · واژه‌های خانواده تا زمان تدریسشان فقط در متن لنگر دیده می‌شوند.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-11-vocab-dem-grid',
      type: 'vocab',
      titleFa: 'هشت واژهٔ اشاره را در دو ردیف «همراه اسم» و «مستقل» تشخیص ده',
      objectiveFa: 'هشت واژهٔ اشاره را در دو ردیف «همراه اسم» و «مستقل» تشخیص دهد.',
      core: true,
      order: 10,
      prerequisites: ['stn-l02-10-reconnect'],
      lineRefs: ['s-n5-lesson-02-l11'],
      objectiveCode: 'OBJ-N5-LESSON-02-10',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-11-vocab-dem-grid:encounter',
        'n5-lesson-02:stn-l02-11-vocab-dem-grid:meaning',
        'n5-lesson-02:stn-l02-11-vocab-dem-grid:meaning',
        'n5-lesson-02:stn-l02-11-vocab-dem-grid:meaning',
        'n5-lesson-02:stn-l02-11-vocab-dem-grid:register',
        'n5-lesson-02:stn-l02-11-vocab-dem-grid:build',
        'n5-lesson-02:stn-l02-11-vocab-dem-grid:exit',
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
          id: 'sc-g0',
          titleFa:
            'در گفت‌وگو گاهی چیزی نزدیک توست، گاهی نزدیک شنونده و گاهی از هر دو دور. ژاپنی برای این جایگاه‌ها خانواده‌ای از واژه‌های اشاره دارد — این ایستگاه فقط نقشهٔ واژگانی است؛ قواعد کامل فاصله در ایستگاه‌های ۱۳ و ۱۴ عمیق‌تر آموزش داده می‌شوند. دو ردیفِ نقشه: ردیف وصفی (همراه اسم) — この (نزدیک گوینده) · その (نزدیک شنونده) · あの (دور از هر دو) · どの (کدام؟)؛ ردیف مستقل (بدون اسم پس از خود) — これ · それ · あれ · どれ. تصاویر جزوه: سه نمای چتر (このかさ/そのかさ/あのかさ) و سه نمای کتاب (これ/それ/あれ).',
          bodyFa:
            'この · その · あの · どの + اسم / これ · それ · あれ · どれ\nkono sono ano dono / kore sore are dore\nهای‌لایت: 〜の + اسم / 〜れ مستقل',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kono',
          wordId: 'voc-kono',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-sono',
          wordId: 'voc-sono',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ano',
          wordId: 'voc-ano',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a1',
          exerciseIds: ['ex-stn-l02-11-vocab-dem-grid-a1'],
        },
        {
          kind: 'scene',
          id: 'sc-a1',
          titleFa: 'meaning',
          bodyFa: '__ かさ\nهای‌لایت: あの',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-dono',
          wordId: 'voc-dono',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kore',
          wordId: 'voc-kore',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-sore',
          wordId: 'voc-sore',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a2',
          exerciseIds: ['ex-stn-l02-11-vocab-dem-grid-a2'],
        },
        {
          kind: 'scene',
          id: 'sc-a2',
          titleFa: 'meaning',
          bodyFa: '__ は やまださんのです。\nهای‌لایت: それ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-are',
          wordId: 'voc-are',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-dore',
          wordId: 'voc-dore',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-g2',
          exerciseIds: ['ex-stn-l02-11-vocab-dem-grid-g2'],
        },
        {
          kind: 'scene',
          id: 'sc-g3',
          titleFa:
            'قاعدهٔ ردیف‌ها: شکل‌های 〜の به اسم بعدی وصل می‌شوند (この ひと)؛ شکل‌های 〜れ می‌توانند مستقل باشند (これ).',
          bodyFa: 'この ひと / これ\nkono hito / kore\nهای‌لایت: の / れ',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-g4',
          exerciseIds: ['ex-stn-l02-11-vocab-dem-grid-g4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-g5',
          exerciseIds: ['ex-stn-l02-11-vocab-dem-grid-g5'],
        },
        {
          kind: 'scene',
          id: 'sc-g5',
          titleFa:
            'この/その/あの/どの همراه اسم‌اند · これ/それ/あれ/どれ مستقل‌اند · معنی دقیق فاصله در ایستگاه‌های ۱۳ و ۱۴ تدریس می‌شود؛ اینجا نقشهٔ واژگان تثبیت شد.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-12-vocab-person',
      type: 'vocab',
      titleFa: 'دربارهٔ هویت یک شخص با だれ سؤال کند و لحن آن را با どなた آموخته',
      objectiveFa: 'دربارهٔ هویت یک شخص با だれ سؤال کند و لحن آن را با どなた آموخته‌شده بسنجد.',
      core: true,
      order: 11,
      prerequisites: ['stn-l02-10-reconnect'],
      lineRefs: ['s-n5-lesson-02-l11'],
      objectiveCode: 'OBJ-N5-LESSON-02-11',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-12-vocab-person:encounter',
        'n5-lesson-02:stn-l02-12-vocab-person:form',
        'n5-lesson-02:stn-l02-12-vocab-person:meaning',
        'n5-lesson-02:stn-l02-12-vocab-person:register',
        'n5-lesson-02:stn-l02-12-vocab-person:exit',
      ],
      estMinutes: 4,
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
          id: 'sc-h0',
          titleFa:
            'پرسش عنوان فصل: このひとは だれですか — «این شخص کیست؟». ひと یعنی شخص/آدم؛ کانجی 人 را در fm01 در واژه‌های ملیت دیده‌ای — اینجا خوانش واژه‌ای ひと را درون همین ترکیب می‌شناسی. だれ پرسش هویت است: خنثی و مستقیم‌تر از どなた fm01 که مؤدبانه‌تر است.',
          bodyFa: 'このひとは だれですか。\nkonohitowa daredesuka\nهای‌لایت: ひと · だれ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-hito',
          wordId: 'voc-hito',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-dare',
          wordId: 'voc-dare',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-h1',
          exerciseIds: ['ex-stn-l02-12-vocab-person-h1'],
        },
        {
          kind: 'scene',
          id: 'sc-h2',
          titleFa:
            'پرسش کاربردیِ جزوه: このひとは だれですか — در این مرحله به‌عنوان یک پرسش آماده عرضه می‌شود؛ قاعدهٔ کامل この + اسم در ایستگاه بعدی تدریس می‌شود. لحن: だれ خنثی و مستقیم؛ どなた (از fm01) مؤدبانه‌تر.',
          bodyFa: 'このひとは だれですか。\nkonohitowa daredesuka\nهای‌لایت: このひと',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-h3',
          exerciseIds: ['ex-stn-l02-12-vocab-person-h3'],
        },
        {
          kind: 'scene',
          id: 'sc-h3',
          titleFa: 'register',
          bodyFa: 'あのかたは __ですか。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-h4',
          exerciseIds: ['ex-stn-l02-12-vocab-person-h4'],
        },
        {
          kind: 'scene',
          id: 'sc-h4',
          titleFa:
            'ひと = شخص · だれ = چه کسی؟ · برای لحن مؤدبانه‌تر، どなた از fm01 را به خاطر بیاور · پرسش کامل جزوه: このひとは だれですか。',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-13-grammar-kono',
      type: 'grammar',
      titleFa: 'با توجه به جایگاه مرجع، شکل درست この／その／あの را پیش از اسم انتخ',
      objectiveFa:
        'با توجه به جایگاه مرجع، شکل درست この／その／あの را پیش از اسم انتخاب کند و با どの＋اسم سؤال بسازد.',
      core: true,
      order: 12,
      prerequisites: ['stn-l02-11-vocab-dem-grid', 'stn-l02-12-vocab-person'],
      lineRefs: ['s-n5-lesson-02-l11'],
      objectiveCode: 'OBJ-N5-LESSON-02-12',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-13-grammar-kono:notice',
        'n5-lesson-02:stn-l02-13-grammar-kono:function',
        'n5-lesson-02:stn-l02-13-grammar-kono:meaning',
        'n5-lesson-02:stn-l02-13-grammar-kono:examples',
        'n5-lesson-02:stn-l02-13-grammar-kono:contrast',
        'n5-lesson-02:stn-l02-13-grammar-kono:exit',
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
          id: 'rc-k0',
          patternJa: 'このかさ · そのかさ · あのかさ',
          titleFa: 'سه موقعیت چتر جزوه: چتری در دست گوینده · چتری در دست شنونده · چتری دور از هر دو.',
          bodyFa:
            'سه موقعیت چتر جزوه: چتری در دست گوینده · چتری در دست شنونده · چتری دور از هر دو. جملهٔ لنگر: このひとは だれですか — این درست پیش از اسم ひと آمده است. این‌ها به‌تنهایی جای اسم نمی‌نشینند؛ قبل از اسم می‌آیند و نشان می‌دهند آن شخص یا شیء از دید گوینده کجاست: この＋اسم = نزدیک گوینده · その＋اسم = نزدیک شنونده و دورتر از گوینده · あの＋اسم = دور از هر دو. این‌ها قاعدهٔ پایهٔ اشاره‌اند؛ در گفت‌وگوی واقعی بافت و نقطهٔ دید دو نفر اهمیت دارد.\nこのかさ · そのかさ · あのかさ\nkonokasa sonokasa anokasa',
        },
        {
          kind: 'rule-card',
          id: 'rc-k1',
          patternJa: 'この＋N · その＋N · あの＋N · どの＋N',
          titleFa: 'الگوی دیداری: نزدیک من → この＋اسم · نزدیک تو → その＋اسم · دور از هر دو → あの＋اسم. پرس',
          bodyFa:
            'الگوی دیداری: نزدیک من → この＋اسم · نزدیک تو → その＋اسم · دور از هر دو → あの＋اسم. پرسشِ انتخاب با اسم: どの＋اسم (どの かさ = کدام چتر؟ — بدون اسم، شکل مستقل نیست؛ どれ در ایستگاه بعدی می‌آید).\nこの＋N · その＋N · あの＋N · どの＋N\nkono sono ano dono',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k3',
          exerciseIds: ['ex-stn-l02-13-grammar-kono-k3'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k4',
          exerciseIds: ['ex-stn-l02-13-grammar-kono-k4'],
        },
        {
          kind: 'scene',
          id: 'sc-k4',
          titleFa: 'examples',
          bodyFa: '__ かさは わたしの かさです。\nsono kasa wa watashino kasa desu\nهای‌لایت: その',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k5',
          exerciseIds: ['ex-stn-l02-13-grammar-kono-k5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k6',
          exerciseIds: ['ex-stn-l02-13-grammar-kono-k6'],
        },
        {
          kind: 'scene',
          id: 'sc-k6',
          titleFa:
            'この/その/あの همیشه پیش از اسم می‌آیند · نزدیک گوینده = この؛ نزدیک شنونده = その؛ دور از هر دو = あの · برای «کدام + اسم» از どの＋اسم استفاده کن · دو مثال جزوه (あの かばんは きれいです · その ひとは わたしの ちちです) پس از آموزش واژه‌هایشان (ایستگاه‌های ۱۶ و ۱۷) دوباره دیده می‌شوند و در این نقطه سنجیده نمی‌شوند.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-14-grammar-kore',
      type: 'grammar',
      titleFa: 'با これ／それ／あれ به شیء مستقل اشاره کند و با どれ یا だれの پرسش مناسب',
      objectiveFa: 'با これ／それ／あれ به شیء مستقل اشاره کند و با どれ یا だれの پرسش مناسب بسازد.',
      core: true,
      order: 13,
      prerequisites: [
        'stn-l02-11-vocab-dem-grid',
        'stn-l02-12-vocab-person',
        'stn-l02-03-vocab-work',
        'stn-l02-06-vocab-drinks',
      ],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-13',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-14-grammar-kore:notice',
        'n5-lesson-02:stn-l02-14-grammar-kore:function',
        'n5-lesson-02:stn-l02-14-grammar-kore:meaning',
        'n5-lesson-02:stn-l02-14-grammar-kore:examples',
        'n5-lesson-02:stn-l02-14-grammar-kore:contrast',
        'n5-lesson-02:stn-l02-14-grammar-kore:build',
        'n5-lesson-02:stn-l02-14-grammar-kore:exit',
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
          id: 'rc-m0',
          patternJa: 'これ · それ · あれ',
          titleFa: 'سه نمای کتاب جزوه: کتاب نزدیک گوینده → これ · کتاب نزدیک شنونده → それ · کتاب دور از',
          bodyFa:
            'سه نمای کتاب جزوه: کتاب نزدیک گوینده → これ · کتاب نزدیک شنونده → それ · کتاب دور از هر دو → あれ. نمونهٔ لنگر جزوه: これは だれの みずですか — これ بدون اسم بعد از خود آمده؛ だれの مالک را می‌پرسد. تفاوت دو خانواده: この/その/あの＋اسم — باید اسم بعد از اشاره‌گر بیاید؛ これ/それ/あれ — خودشان مستقل‌اند و اسمِ همان مرجع بعدشان نمی‌آید. پس この かさ درست است؛ これ かさ به‌عنوان گروه اسمی غلط — اما これは かさです درست است، چون は پس از ضمیر نشسته و جمله ساخته شده است.\nこれ · それ · あれ\nkore sore are',
        },
        {
          kind: 'rule-card',
          id: 'rc-m1',
          patternJa: 'これ · それ · あれ · どれ / これは だれの みずですか。',
          titleFa: 'جدول: نزدیک گوینده → これ (این) · نزدیک شنونده → それ (آن) · دور از هر دو → あれ (آنِ ',
          bodyFa:
            'جدول: نزدیک گوینده → これ (این) · نزدیک شنونده → それ (آن) · دور از هر دو → あれ (آنِ دور) · پرسش مستقل → どれ (کدام‌یک؟). پرسش مالک: だれの＋اسم (これは だれの みずですか = این آب مالِ چه کسی است؟).\nこれ · それ · あれ · どれ / これは だれの みずですか。\nkore sore are dore',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m3',
          exerciseIds: ['ex-stn-l02-14-grammar-kore-m3'],
        },
        {
          kind: 'scene',
          id: 'sc-m3',
          titleFa: 'meaning',
          bodyFa: '__は わたしの みずです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m4',
          exerciseIds: ['ex-stn-l02-14-grammar-kore-m4'],
        },
        {
          kind: 'scene',
          id: 'sc-m4',
          titleFa: 'examples',
          bodyFa: '__は やまださんのです。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m5',
          exerciseIds: ['ex-stn-l02-14-grammar-kore-m5'],
        },
        {
          kind: 'scene',
          id: 'sc-m5',
          titleFa: 'contrast',
          bodyFa: '__ ですか。\ndore desuka\nهای‌لایت: どれ',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m6',
          exerciseIds: ['ex-stn-l02-14-grammar-kore-m6'],
        },
        {
          kind: 'scene',
          id: 'sc-m6',
          titleFa: 'build',
          bodyFa: 'これは __ みずですか。\nkore wa darelno mizu desuka\nهای‌لایت: だれの',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m7',
          exerciseIds: ['ex-stn-l02-14-grammar-kore-m7'],
        },
        {
          kind: 'scene',
          id: 'sc-m7',
          titleFa:
            'これ/それ/あれ مستقل‌اند؛ この/その/あの اسم می‌خواهند · どれ = کدام‌یک؟؛ どの＋اسم = کدام + اسم · だれの＋اسم = مالِ چه کسی؟ · نمونه‌های جزوه: あれは ジュースです · それは わたしの しごとでは ありません · やまださんの しりょうは どれですか.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-15-grammar-ne',
      type: 'grammar',
      titleFa: 'جملهٔ مؤدبانه را با ね به درخواست تأیید، همدلی یا تأکید نرم ت',
      objectiveFa: 'جملهٔ مؤدبانه را با ね به درخواست تأیید، همدلی یا تأکید نرم تبدیل کند.',
      core: true,
      order: 14,
      prerequisites: ['stn-l02-03-vocab-work', 'stn-l02-14-grammar-kore'],
      lineRefs: ['s-n5-lesson-02-l13'],
      objectiveCode: 'OBJ-N5-LESSON-02-14',
      teachesConcepts: [
        'gr-desune',
        'n5-lesson-02:stn-l02-15-grammar-ne:notice',
        'n5-lesson-02:stn-l02-15-grammar-ne:form',
        'n5-lesson-02:stn-l02-15-grammar-ne:examples',
        'n5-lesson-02:stn-l02-15-grammar-ne:contrast',
        'n5-lesson-02:stn-l02-15-grammar-ne:build',
        'n5-lesson-02:stn-l02-15-grammar-ne:exit',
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
          id: 'rc-n0',
          patternJa: 'ソラさんですね。',
          titleFa: 'چیزی که از قبل می‌دانی: در fm01 دیدی ソラさんですね — «شما سورا-سان هستید، درست است؟». ',
          bodyFa:
            'چیزی که از قبل می‌دانی: در fm01 دیدی ソラさんですね — «شما سورا-سان هستید، درست است؟». در آن جمله ね کمک می‌کرد گوینده از شنونده تأیید بگیرد. حالا همین ذره را عمیق‌تر می‌بینی — این یک هویت تازه نیست؛ تعمیق همان ですねٔ فصل قبل است. ね در پایان جمله می‌آید و گوینده با آن می‌تواند: ۱) تأیید بخواهد · ۲) همدلی یا موافقت بجوید · ۳) روی یک نکته تأکید نرم بگذارد. ね معمولاً جمله را به پرسش اطلاعاتیِ واقعی تبدیل نمی‌کند؛ بیشتر رابطهٔ گفت‌وگویی می‌سازد.\nソラさんですね。\nsorasan desune',
        },
        {
          kind: 'rule-card',
          id: 'rc-n2',
          patternJa: '〜ですね',
          titleFa: 'الگو: جملهٔ مؤدبانه + ね · نمونهٔ آشنا: 〜です + ね → 〜ですね. مثال‌های جزوه: あしたの しごとの ',
          bodyFa:
            'الگو: جملهٔ مؤدبانه + ね · نمونهٔ آشنا: 〜です + ね → 〜ですね. مثال‌های جزوه: あしたの しごとの しりょうですね («مدارکِ کارِ فرداست، درست است؟») · キムさんは かんこくじんですね («کیم‌سان کره‌ای است، درست است؟») · この かばんは わたしの かばんですね («این کیف، کیف من است، درست است؟»). جزوه اشاره می‌کند این ذره در جمله‌های ます نیز می‌آید؛ ساخت صرفی ます در این فصل تدریس نمی‌شود و فقط این کاربرد به‌عنوان الگوی قابل‌تشخیص ثبت می‌شود.\n〜ですね\ndesune',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-n4',
          exerciseIds: ['ex-stn-l02-15-grammar-ne-n4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-n5',
          exerciseIds: ['ex-stn-l02-15-grammar-ne-n5'],
        },
        {
          kind: 'scene',
          id: 'sc-n5',
          titleFa:
            'قاعدهٔ مهم: ですか سؤال مستقیم است؛ ですね بیشتر برای تأیید و اشتراک نظر است — در گفتار واقعی آهنگ صدا هم مهم است.',
          bodyFa: 'これは みず__。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-n6',
          exerciseIds: ['ex-stn-l02-15-grammar-ne-n6'],
        },
        {
          kind: 'scene',
          id: 'sc-n6',
          titleFa: 'build',
          bodyFa: 'あの ざっしです__。\nano zasshi desu ne\nهای‌لایت: ね',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-n7',
          exerciseIds: ['ex-stn-l02-15-grammar-ne-n7'],
        },
        {
          kind: 'scene',
          id: 'sc-n7',
          titleFa:
            'ね در پایان جمله می‌آید · ですか اطلاعات می‌پرسد؛ ですね اغلب تأیید/همدلی می‌خواهد · ね گرامر کاملاً جدید و هویت مرور جدید نیست؛ تعمیق ですね آموخته‌شده در fm01 است · در جمله‌های ます هم می‌آید اما ساخت صرفی ます در این فصل تدریس نمی‌شود.',
          bodyFa: '__。',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-16-vocab-family-own',
      type: 'vocab',
      titleFa: 'اعضای خانوادهٔ خودش را با واژه‌های مناسب هنگام صحبت با دیگرا',
      objectiveFa: 'اعضای خانوادهٔ خودش را با واژه‌های مناسب هنگام صحبت با دیگران معرفی کند.',
      core: true,
      order: 15,
      prerequisites: [
        'stn-l02-03-vocab-work',
        'stn-l02-10-reconnect',
        'stn-l02-12-vocab-person',
        'stn-l02-13-grammar-kono',
      ],
      lineRefs: ['s-n5-lesson-02-l12', 's-n5-lesson-02-l13', 's-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-15',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-16-vocab-family-own:encounter',
        'n5-lesson-02:stn-l02-16-vocab-family-own:form',
        'n5-lesson-02:stn-l02-16-vocab-family-own:meaning',
        'n5-lesson-02:stn-l02-16-vocab-family-own:meaning',
        'n5-lesson-02:stn-l02-16-vocab-family-own:situation',
        'n5-lesson-02:stn-l02-16-vocab-family-own:collocation',
        'n5-lesson-02:stn-l02-16-vocab-family-own:register',
        'n5-lesson-02:stn-l02-16-vocab-family-own:build',
        'n5-lesson-02:stn-l02-16-vocab-family-own:exit',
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
          id: 'sc-f0',
          titleFa:
            'در ژاپنی وقتی در گفت‌وگو با فردی بیرون از خانواده دربارهٔ خانوادهٔ خودت حرف می‌زنی، معمولاً از صورت‌های سادهٔ مخصوص خانوادهٔ خود استفاده می‌کنی. این کار بی‌احترامی نیست؛ انتخاب واژه به رابطهٔ گوینده با مخاطب و مرز «خودی/بیرونی» (うち/そと) وابسته است. قاعدهٔ این درس برای گفت‌وگو با فردی بیرون از خانواده است، نه یک قانون بی‌استثنا برای همهٔ موقعیت‌ها.',
          bodyFa: 'このひとは わたしの はは です。\nkonohitowa watashino haha desu\nهای‌لایت: はは',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa:
            'نقشهٔ پنج واژهٔ خانوادهٔ خودم: はは = مادرم · ちち = پدرم · あに = برادر بزرگ‌ترم · おとうと = برادر کوچک‌ترم · つま = همسرم (زن). سنِ نسبت، نسبت به خود گوینده سنجیده می‌شود: بزرگ‌تر و کوچک‌تر واژهٔ جدا دارند.',
          bodyFa: 'はは · ちち · あに · おとうと · つま\nhaha chichi ani otooto tsuma',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-haha',
          wordId: 'voc-haha',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-chichi',
          wordId: 'voc-chichi',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f2',
          exerciseIds: ['ex-stn-l02-16-vocab-family-own-f2'],
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ani',
          wordId: 'voc-ani',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-otooto',
          wordId: 'voc-otooto',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-tsuma',
          wordId: 'voc-tsuma',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f3',
          exerciseIds: ['ex-stn-l02-16-vocab-family-own-f3'],
        },
        {
          kind: 'scene',
          id: 'sc-f4',
          titleFa:
            'سن نسبت به خودت معیار است: あに برادرِ بزرگ‌تر از خودت؛ おとうと برادرِ کوچک‌تر از خودت. نکتهٔ مهم دربارهٔ はは: در داخل خانواده یا هنگام خطاب مستقیم به مادر خود، おかあさん نیز می‌تواند طبیعی باشد — پس はは و おかあさん را «درست/غلط مطلق» ندان. つま: همسرِ زنِ خود گوینده؛ برای معرفی به دیگران است و برای همسرِ دیگری واژهٔ دیگری می‌آید (ایستگاه بعد).',
          bodyFa: 'あに · おとうと\nani (ookii) otooto (chiisai)\nهای‌لایت: あに · おとうと',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f5',
          exerciseIds: ['ex-stn-l02-16-vocab-family-own-f5'],
        },
        {
          kind: 'scene',
          id: 'sc-f5',
          titleFa: 'collocation',
          bodyFa: 'この ひとは わたしの __です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f6',
          exerciseIds: ['ex-stn-l02-16-vocab-family-own-f6'],
        },
        {
          kind: 'scene',
          id: 'sc-f6',
          titleFa: 'register',
          bodyFa: 'わたし __ はは\nwatashino haha\nهای‌لایت: の',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f7',
          exerciseIds: ['ex-stn-l02-16-vocab-family-own-f7'],
        },
        {
          kind: 'scene',
          id: 'sc-f7',
          titleFa: 'build',
          bodyFa: 'この ひとは わたしの __ です。\nkonohitowa watashino chichi desu\nهای‌لایت: ちち',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f8',
          exerciseIds: ['ex-stn-l02-16-vocab-family-own-f8'],
        },
        {
          kind: 'scene',
          id: 'sc-f8',
          titleFa:
            'واژه‌های خانوادهٔ خودت: はは、ちち、あに、おとうと、つま · با の نسبت را مشخص کن: わたしの はは · برای بزرگ‌تر/کوچک‌تر بودن، زاویهٔ دید خودت معیار است · اکنون که その (ایستگاه ۱۳) و ちち را آموخته‌ای، جملهٔ جزوه قابل تحلیل است: そのひとは わたしの ちちです («آن شخص، نزدیک تو، پدرِ من است»).',
          bodyFa: 'わたしと __の ふたりです。',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-17-vocab-family-polite',
      type: 'vocab',
      titleFa: 'دربارهٔ خانوادهٔ دیگران با واژه‌های محترمانه حرف بزند و آن ر',
      objectiveFa: 'دربارهٔ خانوادهٔ دیگران با واژه‌های محترمانه حرف بزند و آن را با واژه‌های خانوادهٔ خودش تمایز دهد.',
      core: true,
      order: 16,
      prerequisites: ['stn-l02-15-grammar-ne', 'stn-l02-16-vocab-family-own'],
      lineRefs: ['s-n5-lesson-02-l13'],
      objectiveCode: 'OBJ-N5-LESSON-02-16',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-17-vocab-family-polite:encounter',
        'n5-lesson-02:stn-l02-17-vocab-family-polite:form',
        'n5-lesson-02:stn-l02-17-vocab-family-polite:situation',
        'n5-lesson-02:stn-l02-17-vocab-family-polite:collocation',
        'n5-lesson-02:stn-l02-17-vocab-family-polite:register',
        'n5-lesson-02:stn-l02-17-vocab-family-polite:exit',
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
          id: 'sc-q0',
          titleFa:
            'حالا دربارهٔ خانوادهٔ شخص دیگری حرف می‌زنی. در گفت‌وگو با فردی بیرون از آن خانواده، ژاپنی معمولاً خانوادهٔ مخاطب را با صورت‌های محترمانه‌تری نام می‌برد — باز هم انتخابی وابسته به رابطهٔ گوینده و شنونده (うち/そと)، نه قاعدهٔ مطلقِ خطاب درون‌خانواده. در مکالمه، راج گفت: おかあさんですか、きれいですね — یعنی همین لایهٔ محترمانه را در عمل دیدی.',
          bodyFa: 'おかあさんですか、きれいですね。\nokaasandesuka kireedesune\nهای‌لایت: おかあさん · きれい',
        },
        {
          kind: 'scene',
          id: 'sc-q1',
          titleFa:
            'جدول مقایسه — خانوادهٔ خودم (در گفت‌وگو با دیگران) در برابر خانوادهٔ شخص دیگر: はは ↔ おかあさん · ちち ↔ おとうさん · あに ↔ おにいさん · おとうと ↔ おとうとさん · つま ↔ おくさん. این‌ها برچسب ارزش‌گذاری نیستند؛ جدول، الگوی رایجِ گفت‌وگو با فرد بیرون از خانواده را نشان می‌دهد و در خطاب مستقیم یا گفت‌وگوی درون خانواده، برخی صورت‌های محترمانه برای اعضای خانوادهٔ خود نیز طبیعی‌اند.',
          bodyFa:
            'はは→おかあさん · ちち→おとうさん · あに→おにいさん · おとうと→おとうとさん · つま→おくさん\nthe politeness ladder\nهای‌لایت: お',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-okaasan',
          wordId: 'voc-okaasan',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-otootosan',
          wordId: 'voc-otootosan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q2',
          exerciseIds: ['ex-stn-l02-17-vocab-family-polite-q2'],
        },
        {
          kind: 'scene',
          id: 'sc-q2',
          titleFa: 'situation',
          bodyFa: 'この ひとは __ ですか。\nkonohitowa otootosan desuka\nهای‌لایت: おとうとさん',
        },
        {
          kind: 'scene',
          id: 'sc-q3',
          titleFa:
            'واژهٔ توصیف: きれい — صفتِ な. در این فصل فقط کاربرد خبریِ きれいです/きれいですね دیده و سنجیده می‌شود؛ الگوی きれいな＋اسم وجود دارد اما هدف آموزشی این درس نیست. تمرکز روی «زیبا» در صحنهٔ عکس خانواده است؛ معنی دوم «تمیز و مرتب» روی کارت یادداشت می‌شود اما سنجش جداگانه ندارد.',
          bodyFa: 'きれいですね。\nkireedesune\nهای‌لایت: きれい',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-otoosan',
          wordId: 'voc-otoosan',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-oniisan',
          wordId: 'voc-oniisan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q4',
          exerciseIds: ['ex-stn-l02-17-vocab-family-polite-q4'],
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-okusan',
          wordId: 'voc-okusan',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kiree',
          wordId: 'voc-kiree',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q5',
          exerciseIds: ['ex-stn-l02-17-vocab-family-polite-q5'],
        },
        {
          kind: 'scene',
          id: 'sc-q5',
          titleFa:
            'مقایسه را یادت باشد: はは/おかあさん · ちち/おとうさん · あに/おにいさん · おとうと/おとうとさん · つま/おくさん · این تفاوت به زاویهٔ رابطه و ادب مربوط است، نه اینکه یک خانواده «ارزشمندتر» باشد · きれい در این درس صفتِ ستایش در بافت عکس بود.',
          bodyFa: 'この ひとは __です。',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-18-vocab-family-aggregate',
      type: 'vocab',
      titleFa: 'اعضای خانواده را با と فهرست کند و مفهوم «همه/در مجموع» را در',
      objectiveFa: 'اعضای خانواده را با と فهرست کند و مفهوم «همه/در مجموع» را در ترکیب ぜんぶで تشخیص دهد.',
      core: true,
      order: 17,
      prerequisites: ['stn-l02-16-vocab-family-own'],
      lineRefs: ['s-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-17',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-18-vocab-family-aggregate:encounter',
        'n5-lesson-02:stn-l02-18-vocab-family-aggregate:form',
        'n5-lesson-02:stn-l02-18-vocab-family-aggregate:meaning',
        'n5-lesson-02:stn-l02-18-vocab-family-aggregate:meaning',
        'n5-lesson-02:stn-l02-18-vocab-family-aggregate:collocation',
        'n5-lesson-02:stn-l02-18-vocab-family-aggregate:build',
        'n5-lesson-02:stn-l02-18-vocab-family-aggregate:exit',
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
          id: 'sc-j0',
          titleFa:
            'وقتی یامادا خانواده‌اش را معرفی می‌کند، سه چیز را کنار هم می‌گذارد: فهرست اعضا، عددِ کل، و پرسشِ متقابل. جملهٔ جزوه: ちち、はは、あにと わたしです。ぜんぶで よにんです — «پدر، مادر، برادر بزرگ‌تر و من هستیم. در مجموع چهار نفریم.»',
          bodyFa: 'ちち、はは、あにと わたしです。\nchichi haha anito watashidesu\nهای‌لایت: と',
        },
        {
          kind: 'scene',
          id: 'sc-j1',
          titleFa:
            '家族（かぞく）= خانواده — گروهِ خانوادگی؛ با پیشوند ادب ご به ごかぞく تبدیل می‌شود (پرسش اجتماعیِ ایستگاه ۲۳). 〜と = «و» برای پیوند اسم‌ها در فهرست — در این درس معمولاً پیش از عضو آخر می‌آید: ちちと はは. 全部（ぜんぶ）= همه/کل؛ ترکیب آمادهٔ ぜんぶで = «در مجموع» — ذرهٔ で مستقلاً در این فصل تدریس نمی‌شود. مرز پیش‌نیاز: عدد و شمارنده هنوز تدریس نشده‌اند؛ ぜんぶで＋عدد فقط در ایستگاه‌های ۲۲ و ۲۳ کامل و سنجیده می‌شود.',
          bodyFa: 'かぞく · と · ぜんぶで\nkazoku to zembude\nهای‌لایت: ぜんぶで',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kazoku',
          wordId: 'voc-kazoku',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-to',
          wordId: 'voc-to',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-j2',
          exerciseIds: ['ex-stn-l02-18-vocab-family-aggregate-j2'],
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-zembu',
          wordId: 'voc-zembu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-j3',
          exerciseIds: ['ex-stn-l02-18-vocab-family-aggregate-j3'],
        },
        {
          kind: 'scene',
          id: 'sc-j4',
          titleFa:
            'الگوی فهرست‌سازی جزوه: وقتی چند اسم را فهرست می‌کنی، と معمولاً قبل از عضو آخر می‌آید — ちち、はは、あにと わたし. در این ایستگاه فهرست را بدون عدد تمرین می‌کنیم؛ عدد در ایستگاه‌های ۲۰ تا ۲۳ اضافه می‌شود.',
          bodyFa: 'ちち、はは、あにと わたし\nchichi haha anito watashi\nهای‌لایت: と',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-j5',
          exerciseIds: ['ex-stn-l02-18-vocab-family-aggregate-j5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-j6',
          exerciseIds: ['ex-stn-l02-18-vocab-family-aggregate-j6'],
        },
        {
          kind: 'scene',
          id: 'sc-j6',
          titleFa:
            'かぞく = خانواده · と = و در فهرست · ぜんぶ = همه/کل · ぜんぶで = در مجموع (ترکیب آماده) · فهرست اعضا را با と پیش از عضو آخر بساز · عدد و شمارش را در ایستگاه‌های ۲۰ تا ۲۳ اضافه می‌کنیم؛ در اینجا عدد سنجیده نمی‌شود.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-19-listen-family',
      type: 'structure',
      titleFa: 'در شکل نوشتاری، کشیدگی واکه را در واژه‌های خانوادهٔ محترمانه',
      objectiveFa:
        'در شکل نوشتاری، کشیدگی واکه را در واژه‌های خانوادهٔ محترمانه تشخیص دهد و آن را با شکل‌های کوتاه اشتباه نگیرد.',
      core: true,
      order: 18,
      prerequisites: ['stn-l02-16-vocab-family-own', 'stn-l02-17-vocab-family-polite'],
      lineRefs: ['s-n5-lesson-02-l13'],
      objectiveCode: 'OBJ-N5-LESSON-02-18',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-19-listen-family:words',
        'n5-lesson-02:stn-l02-19-listen-family:chunks',
        'n5-lesson-02:stn-l02-19-listen-family:sentence',
        'n5-lesson-02:stn-l02-19-listen-family:text',
        'n5-lesson-02:stn-l02-19-listen-family:inference',
        'n5-lesson-02:stn-l02-19-listen-family:exit',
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
          id: 'rc-y0',
          patternJa: 'words',
          titleFa: 'در بعضی واژه‌های خانواده یک واکه کشیده تلفظ می‌شود و این کشیدگی در کانا نشانهٔ ن',
          bodyFa:
            'در بعضی واژه‌های خانواده یک واکه کشیده تلفظ می‌شود و این کشیدگی در کانا نشانهٔ نوشتاری مشخص دارد: دو کانای واکه‌ای پشت سر هم. فعلاً فقط شکل نوشتاری را تشخیص می‌دهیم؛ بدون فایل صوتی، مهارت شنیدن یا تلفظ را نمی‌سنجیم.',
        },
        {
          kind: 'rule-card',
          id: 'rc-y1',
          patternJa: 'はは/おかあさん · あに/おにいさん · ちち/おとうさん',
          titleFa: 'نمونه‌ها: はは (مادرِ خودم — دو مورای کوتاه) در برابر おかあさん (مادرِ دیگری — بخش かあ ',
          bodyFa:
            'نمونه‌ها: はは (مادرِ خودم — دو مورای کوتاه) در برابر おかあさん (مادرِ دیگری — بخش かあ کشیده) · あに در برابر おにいさん (بخش にい کشیده) · ちち در برابر おとうさん (بخش とう کشیده). در متن نهاییِ ژاپنی هیچ حرفی حذف نمی‌شود؛ کشیدگی فقط در نمایش آموزشی برجسته می‌شود.\nはは/おかあさん · あに/おにいさん · ちち/おとうさん\nhaha/okaasan ani/oniisan chichi/otoosan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-y2',
          exerciseIds: ['ex-stn-l02-19-listen-family-y2'],
        },
        {
          kind: 'rule-card',
          id: 'rc-y3',
          patternJa: 'おかあさん · おにいさん · おとうさん',
          titleFa: 'شکل‌های محترمانه اغلب پیشوند お و واکهٔ کشیده دارند — اما معنی را فقط از طول صدا ',
          bodyFa:
            'شکل‌های محترمانه اغلب پیشوند お و واکهٔ کشیده دارند — اما معنی را فقط از طول صدا حدس نزن: هم معنی و هم اینکه دربارهٔ خانوادهٔ چه کسی صحبت می‌کنی مهم است.\nおかあさん · おにいさん · おとうさん\nokaasan oniisan otoosan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-y4',
          exerciseIds: ['ex-stn-l02-19-listen-family-y4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-y5',
          exerciseIds: ['ex-stn-l02-19-listen-family-y5'],
        },
        {
          kind: 'scene',
          id: 'sc-y5',
          titleFa:
            'در این نسخه، هدف «تشخیص نوشتاری کشیدگی» است · تا وقتی فایل صوتی واقعی آماده نشده، این ایستگاه به‌عنوان مهارت شنیداری ارزیابی نمی‌شود؛ هدف شنیداری پس از ضبط صوت مستقلاً فعال می‌شود · شکل‌های محترمانه را فقط با طول واکه تشخیص نده؛ معنی و اینکه دربارهٔ خانوادهٔ چه کسی صحبت می‌کنی نیز مهم است.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-20-vocab-numbers',
      type: 'vocab',
      titleFa: 'اعداد ۰ تا ۱۰ را بخواند و برای ۴، ۷ و ۹ خوانش مناسب را در مث',
      objectiveFa: 'اعداد ۰ تا ۱۰ را بخواند و برای ۴، ۷ و ۹ خوانش مناسب را در مثال‌های مشخص جزوه انتخاب کند.',
      core: true,
      order: 19,
      prerequisites: ['stn-l02-10-reconnect'],
      lineRefs: ['s-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-19',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-20-vocab-numbers:encounter',
        'n5-lesson-02:stn-l02-20-vocab-numbers:form',
        'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
        'n5-lesson-02:stn-l02-20-vocab-numbers:register',
        'n5-lesson-02:stn-l02-20-vocab-numbers:build',
        'n5-lesson-02:stn-l02-20-vocab-numbers:build',
        'n5-lesson-02:stn-l02-20-vocab-numbers:exit',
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
          id: 'sc-x0',
          titleFa:
            'عددها را به‌صورت یک فهرست بلند حفظ نکن. اول ۰ تا ۱۰ را در بسته‌های کوچک یاد بگیر؛ بعد می‌بینی اعداد بزرگ‌تر از ترکیب همین واحدها ساخته می‌شوند (ایستگاه بعد). جدول ۰ تا ۱۰: ۰ れい · ۱ いち · ۲ に · ۳ さん · ۴ よん · ۵ ご · ۶ ろく · ۷ なな · ۸ はち · ۹ きゅう · ۱۰ じゅう. یادداشت امانت‌داری: جزوه برای ۴، ۷ و ۹ خوانش‌های جایگزین し、しち、く را هم ثبت می‌کند؛ خوانش پایهٔ آموزشی این فصل よん、なな、きゅう است و کانجی‌های عددی فقط در ایستگاه ۲۹ (اختیاری) به‌صورت تشخیص مرور می‌شوند.',
          bodyFa:
            'れい · いち · に · さん · よん · ご · ろく · なな · はち · きゅう · じゅう\n0-10\nهای‌لایت: よん · なな · きゅう',
        },
        {
          kind: 'scene',
          id: 'sc-x1',
          titleFa:
            'دو گروه خوانش برای ۴، ۷ و ۹: خوانش پایهٔ این فصل — よん、なな、きゅう؛ خوانش‌های دیگر در بعضی ترکیب‌های ثابت — し (しがつ = آوریل) · しち (しちじ = ۷:۰۰) · く (くがつ = سپتامبر). استثنای مهم جزوه: ساعت ۴:۰۰ = よじ، نه よんじ. مرز آموزش: این مثال‌ها فقط برای نشان‌دادن تفاوت خوانش‌ها هستند؛ تقویم، ساعت و شمارنده‌های かい/さい هدف مستقل این درس نیستند — خوانش دوم را آزادانه در همهٔ ترکیب‌ها جایگزین نکن.',
          bodyFa: 'よんかい · しがつ · しちじ · くがつ · よじ\nyonkai shigatsu shichiji kugatsu yoji\nهای‌لایت: よじ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-rei',
          wordId: 'voc-num-rei',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-ichi',
          wordId: 'voc-num-ichi',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x2',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-x2'],
        },
        {
          kind: 'scene',
          id: 'sc-x2',
          titleFa: 'meaning',
          bodyFa: '7 = __',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-ni',
          wordId: 'voc-num-ni',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-san',
          wordId: 'voc-num-san',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-yon',
          wordId: 'voc-num-yon',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x4',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-x4'],
        },
        {
          kind: 'scene',
          id: 'sc-x4',
          titleFa: 'register',
          bodyFa: '4 = __',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-go',
          wordId: 'voc-num-go',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-roku',
          wordId: 'voc-num-roku',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-nana',
          wordId: 'voc-num-nana',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x5',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-x5'],
        },
        {
          kind: 'scene',
          id: 'sc-x5',
          titleFa: 'build',
          bodyFa: '__です。\njuu desu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-hachi',
          wordId: 'voc-num-hachi',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-kyuu',
          wordId: 'voc-num-kyuu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-juu',
          wordId: 'voc-num-juu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x6b',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-x6b'],
        },
        {
          kind: 'scene',
          id: 'sc-x6b',
          titleFa: 'build',
          bodyFa: '10 = __',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-x6',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-x6'],
        },
        {
          kind: 'scene',
          id: 'sc-x6',
          titleFa:
            '۰ تا ۱۰ را در بسته‌های کوچک بخوان: れいいちに · さんよんご · ろくなな · はちきゅう · じゅう · برای ۴/۷/۹ خوانش پایه よん/なな/きゅう، مگر در ترکیب‌های ثابت جزوه · しちにん برای هفت نفر هم در ژاپنی به‌کار می‌رود — در تمرینِ این فصل پاسخ هدف ななにん است اما آن را خطای زبانی حساب نکن.',
          bodyFa: '4:00 = __',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-21-vocab-numbers-comp',
      type: 'vocab',
      titleFa: 'عددهای ۱۱ تا ۹۹ را از اجزایش بسازد و ۱۰۰، ۱۰۰۰ و ۱۰۰۰۰ را بش',
      objectiveFa: 'عددهای ۱۱ تا ۹۹ را از اجزایش بسازد و ۱۰۰، ۱۰۰۰ و ۱۰۰۰۰ را بشناسد.',
      core: true,
      order: 20,
      prerequisites: ['stn-l02-20-vocab-numbers'],
      lineRefs: ['s-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-20',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-21-vocab-numbers-comp:encounter',
        'n5-lesson-02:stn-l02-21-vocab-numbers-comp:meaning',
        'n5-lesson-02:stn-l02-21-vocab-numbers-comp:meaning',
        'n5-lesson-02:stn-l02-21-vocab-numbers-comp:situation',
        'n5-lesson-02:stn-l02-21-vocab-numbers-comp:collocation',
        'n5-lesson-02:stn-l02-21-vocab-numbers-comp:build',
        'n5-lesson-02:stn-l02-21-vocab-numbers-comp:exit',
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
          id: 'sc-c0',
          titleFa:
            'وقتی ۰ تا ۱۰ را می‌شناسی، برای ۱۱ تا ۹۹ لازم نیست فهرست جدا حفظ کنی: ده‌تایی و یکان را کنار هم می‌گذاری. فرمول: ۱۱ = じゅういち · ۱۲ = じゅうに · ۲۳ = にじゅうさん · ۴۰ = よんじゅう · ۸۸ = はちじゅうはち. نکتهٔ مهم: برای ۴۰ از よんじゅう استفاده کن؛ しじゅう پاسخ این درس نیست. تمرین اصلی جزوه (اعداد ۱۵، ۸۸، ۹۰ و ۹۹) در همین ایستگاه حل می‌شود.',
          bodyFa: 'じゅういち · にじゅうさん · よんじゅう\njuuichi nijuusan yonjuu\nهای‌لایت: よんじゅう',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-hyaku',
          wordId: 'voc-num-hyaku',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-sen',
          wordId: 'voc-num-sen',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-man',
          wordId: 'voc-num-man',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c2',
          exerciseIds: ['ex-stn-l02-21-vocab-numbers-comp-c2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c2b',
          exerciseIds: ['ex-stn-l02-21-vocab-numbers-comp-c2b'],
        },
        {
          kind: 'scene',
          id: 'sc-c2b',
          titleFa: 'meaning',
          bodyFa: '100 = ひゃく · 1000 = せん · 10000 = いちまん\nhyaku sen ichiman',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c3',
          exerciseIds: ['ex-stn-l02-21-vocab-numbers-comp-c3'],
        },
        {
          kind: 'scene',
          id: 'sc-c3',
          titleFa: 'situation',
          bodyFa: '99 = __',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c4',
          exerciseIds: ['ex-stn-l02-21-vocab-numbers-comp-c4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c6',
          exerciseIds: ['ex-stn-l02-21-vocab-numbers-comp-c6'],
        },
        {
          kind: 'scene',
          id: 'sc-c6',
          titleFa: 'build',
          bodyFa: '100 = __',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c7',
          exerciseIds: ['ex-stn-l02-21-vocab-numbers-comp-c7'],
        },
        {
          kind: 'scene',
          id: 'sc-c7',
          titleFa:
            'عددهای ۱۱ تا ۹۹ از ده‌تایی + یکان ساخته می‌شوند · تمرین اصلی جزوه (۱۵/۸۸/۹۰/۹۹) در مسیر انجام شد · ۱۰۰ = ひゃく؛ ۱۰۰۰ = せん؛ ۱۰٬۰۰۰ = いちまん (واحد: まん).',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-22-vocab-count-people',
      type: 'vocab',
      titleFa: 'تعداد افراد را با قاعدهٔ عدد＋にん بگوید و دو شکل ویژهٔ ひとり／ふたり',
      objectiveFa: 'تعداد افراد را با قاعدهٔ عدد＋にん بگوید و دو شکل ویژهٔ ひとり／ふたり را به‌کار ببرد.',
      core: true,
      order: 21,
      prerequisites: ['stn-l02-18-vocab-family-aggregate', 'stn-l02-20-vocab-numbers'],
      lineRefs: ['s-n5-lesson-02-l15', 's-n5-lesson-02-l17'],
      objectiveCode: 'OBJ-N5-LESSON-02-21',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-22-vocab-count-people:encounter',
        'n5-lesson-02:stn-l02-22-vocab-count-people:form',
        'n5-lesson-02:stn-l02-22-vocab-count-people:meaning',
        'n5-lesson-02:stn-l02-22-vocab-count-people:situation',
        'n5-lesson-02:stn-l02-22-vocab-count-people:collocation',
        'n5-lesson-02:stn-l02-22-vocab-count-people:build',
        'n5-lesson-02:stn-l02-22-vocab-count-people:exit',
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
          id: 'sc-z0',
          titleFa:
            'در ژاپنی برای شمردن چیزهای مختلف از شمارنده‌های متفاوت استفاده می‌شود. در این درس فقط شمارشِ افراد را یاد می‌گیری: شمارندهٔ にん — و دو شکل ویژه.',
          bodyFa: 'ごかぞくは なんにん ですか。\ngokazokuwa nannin desuka\nهای‌لایت: なんにん',
        },
        {
          kind: 'scene',
          id: 'sc-z1',
          titleFa:
            'شمارندهٔ افراد にん است و از سه نفر به بعد، عدد پیش از にん می‌آید: ３さんにん · ４よにん · ５ごにん · ６ろくにん · ۷ななにん · ８はちにん · ９きゅうにん · ۱۰じゅうにん. دو شکل ویژه: ۱ نفر = ひとり · ۲ نفر = ふたり — شکل ににん برای دو نفر در این درس معیار نیست.',
          bodyFa: 'ひとり · ふたり · さんにん … じゅうにん\nhitori futari sannin juunin\nهای‌لایت: ひとり · ふたり',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-hitori',
          wordId: 'voc-hitori',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-futari',
          wordId: 'voc-futari',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-z2',
          exerciseIds: ['ex-stn-l02-22-vocab-count-people-z2'],
        },
        {
          kind: 'scene',
          id: 'sc-z2',
          titleFa: 'meaning',
          bodyFa: 'わたしと つまの __です。',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-nannin',
          wordId: 'voc-nannin',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-z3',
          exerciseIds: ['ex-stn-l02-22-vocab-count-people-z3'],
        },
        {
          kind: 'scene',
          id: 'sc-z3',
          titleFa: 'situation',
          bodyFa: '__です。',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-z4',
          exerciseIds: ['ex-stn-l02-22-vocab-count-people-z4'],
        },
        {
          kind: 'scene',
          id: 'sc-z4',
          titleFa: 'collocation',
          bodyFa: 'わたしと つまの __ です。\nwatashito tsumano futari desu\nهای‌لایت: ふたり',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-z5',
          exerciseIds: ['ex-stn-l02-22-vocab-count-people-z5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-z6',
          exerciseIds: ['ex-stn-l02-22-vocab-count-people-z6'],
        },
        {
          kind: 'scene',
          id: 'sc-z6',
          titleFa:
            'ひとり و ふたり دو شکل ویژه‌اند · از سه نفر به بعد: عدد＋にん · برای پرسیدن تعداد: なんにん · جدول ۱ تا ۱۰ نفر معیارِ این فصل است: しちにん برای هفت نفر هم در ژاپنی به‌کار می‌رود — در تمرین بازیابیِ جدولی پاسخ هدف ななにん است اما صورت معتبر دیگر نباید خطای زبانی شمرده شود.',
          bodyFa: 'ごかぞくは __ ですか。',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-23-expr-family-size',
      type: 'expression',
      titleFa: 'دربارهٔ تعداد اعضای خانواده سؤال بپرسد و با تعداد درست پاسخ ',
      objectiveFa: 'دربارهٔ تعداد اعضای خانواده سؤال بپرسد و با تعداد درست پاسخ دهد.',
      core: true,
      order: 22,
      prerequisites: ['stn-l02-18-vocab-family-aggregate', 'stn-l02-22-vocab-count-people'],
      lineRefs: ['s-n5-lesson-02-l15'],
      objectiveCode: 'OBJ-N5-LESSON-02-22',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-23-expr-family-size:encounter',
        'n5-lesson-02:stn-l02-23-expr-family-size:form',
        'n5-lesson-02:stn-l02-23-expr-family-size:meaning',
        'n5-lesson-02:stn-l02-23-expr-family-size:build',
        'n5-lesson-02:stn-l02-23-expr-family-size:exit',
      ],
      estMinutes: 4,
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
          titleFa:
            'عبارت اجتماعیِ محور فصل: ごかぞくは なんにんですか — «خانواده‌تان چند نفر است؟» (ご یک پیشوند ادب است و کارت واژگانی مستقل نمی‌سازد). مثال کامل جزوه — یامادا: ちち、はは、あにと わたしです。ぜんぶで よにんです («پدر، مادر، برادر بزرگ‌تر و من هستیم. در مجموع چهار نفریم.») · راج: わたしと つまの ふたりです («من و همسرم؛ دو نفریم.»). پاسخ می‌تواند اعضا را فهرست کند و بعد تعداد را بگوید.',
          bodyFa: 'ごかぞくは なんにんですか。\ngokazokuwa nannin desuka\nهای‌لایت: ご',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-gokazoku-nannin',
          expressionId: 'chrk-gokazoku-nannin',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e1',
          exerciseIds: ['ex-stn-l02-23-expr-family-size-e1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e2',
          exerciseIds: ['ex-stn-l02-23-expr-family-size-e2'],
        },
        {
          kind: 'scene',
          id: 'sc-e2',
          titleFa: 'meaning',
          bodyFa: 'ごかぞくは ＿ ですか。\nهای‌لایت: なんにん',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e3',
          exerciseIds: ['ex-stn-l02-23-expr-family-size-e3'],
        },
        {
          kind: 'scene',
          id: 'sc-e4',
          titleFa:
            'پرسش محترمانه: ごかぞくは なんにんですか · پاسخ می‌تواند اعضا را فهرست کند و بعد تعداد را بگوید · شکل‌های ひとり و ふたり را فراموش نکن.',
          bodyFa: 'ごかぞくは なんにんですか。\ngokazokuwa nannin desuka\nهای‌لایت: なんにん',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-24-practice-mixed',
      type: 'practice',
      titleFa: 'در موقعیت‌های کوتاه، بین شکل‌های نزدیکِ اشاره، ادب خانواده، ',
      objectiveFa:
        'در موقعیت‌های کوتاه، بین شکل‌های نزدیکِ اشاره، ادب خانواده، شمارش افراد و کارکرد جمله تمایز بگذارد.',
      core: true,
      order: 23,
      prerequisites: [
        'stn-l02-13-grammar-kono',
        'stn-l02-14-grammar-kore',
        'stn-l02-15-grammar-ne',
        'stn-l02-17-vocab-family-polite',
        'stn-l02-22-vocab-count-people',
        'stn-l02-23-expr-family-size',
      ],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-23',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-24-practice-mixed:scene',
        'n5-lesson-02:stn-l02-24-practice-mixed:item',
        'n5-lesson-02:stn-l02-24-practice-mixed:item',
        'n5-lesson-02:stn-l02-24-practice-mixed:item',
        'n5-lesson-02:stn-l02-24-practice-mixed:item',
        'n5-lesson-02:stn-l02-24-practice-mixed:item',
        'n5-lesson-02:stn-l02-24-practice-mixed:item',
        'n5-lesson-02:stn-l02-24-practice-mixed:item',
        'n5-lesson-02:stn-l02-24-practice-mixed:item',
        'n5-lesson-02:stn-l02-24-practice-mixed:wrap',
      ],
      estMinutes: 8,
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
          id: 'sc-p0',
          titleFa:
            'محل برخورد مفاهیمی که جداگانه تدریس شده‌اند — هیچ قاعدهٔ تازه‌ای معرفی نمی‌شود. در یک گفت‌وگوی کوتاه باید هم به چیزی که به آن اشاره می‌شود توجه کنی، هم به رابطهٔ گوینده با شخصی که درباره‌اش حرف می‌زند. پاسخ را از روی معنی فارسی حدس نزن؛ به جایگاه کلمه در جمله نگاه کن. (هشت تمرین: شش مورد از همین فصل و دو مورد بازیافت از fm01.)',
          bodyFa: '',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p1',
          exerciseIds: ['ex-stn-l02-24-practice-mixed-p1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p2',
          exerciseIds: ['ex-stn-l02-24-practice-mixed-p2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p3',
          exerciseIds: ['ex-stn-l02-24-practice-mixed-p3'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p4',
          exerciseIds: ['ex-stn-l02-24-practice-mixed-p4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p5',
          exerciseIds: ['ex-stn-l02-24-practice-mixed-p5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p6',
          exerciseIds: ['ex-stn-l02-24-practice-mixed-p6'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p7',
          exerciseIds: ['ex-stn-l02-24-practice-mixed-p7'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p8',
          exerciseIds: ['ex-stn-l02-24-practice-mixed-p8'],
        },
        {
          kind: 'scene',
          id: 'sc-p9',
          titleFa:
            'この＋اسم را با これ مستقل اشتباه نگیر · برای مالکیت از だれの＋اسم استفاده کن · ね در پایان جمله می‌تواند درخواست تأیید نرم ایجاد کند · هنگام معرفی خانوادهٔ خود، لایهٔ ادب مناسب را انتخاب کن · ひとり و ふたり شکل‌های ویژه‌اند · مطالب fm01 بخشی از دانش فعال این فصل‌اند؛ قرار نیست دوباره از صفر تدریس شوند.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-25-transfer-family',
      type: 'structure',
      titleFa: 'در موقعیت تازه، هم دربارهٔ خانوادهٔ خود با واژه‌های مناسب پا',
      objectiveFa:
        'در موقعیت تازه، هم دربارهٔ خانوادهٔ خود با واژه‌های مناسب پاسخ دهد و هم با لحن محترمانه دربارهٔ خانوادهٔ شخص دیگر سؤال کند.',
      core: true,
      order: 24,
      prerequisites: ['stn-l02-24-practice-mixed'],
      lineRefs: ['s-n5-lesson-02-l16', 's-n5-lesson-02-l15', 's-n5-lesson-02-l17'],
      objectiveCode: 'OBJ-N5-LESSON-02-24',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-25-transfer-family:scene',
        'n5-lesson-02:stn-l02-25-transfer-family:form',
        'n5-lesson-02:stn-l02-25-transfer-family:meaning',
        'n5-lesson-02:stn-l02-25-transfer-family:notice',
        'n5-lesson-02:stn-l02-25-transfer-family:situation',
        'n5-lesson-02:stn-l02-25-transfer-family:build',
        'n5-lesson-02:stn-l02-25-transfer-family:exit',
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
          id: 'sc-t0',
          titleFa:
            'دو دوست عکس‌های خانواده‌شان را نشان می‌دهند: یکی دربارهٔ خانوادهٔ خودش توضیح می‌دهد و سپس دربارهٔ خانوادهٔ دوستش با احترام سؤال می‌کند. این بار جمله‌ها را از روی موقعیت بساز، نه از روی حفظ‌کردن مکالمهٔ راج و یامادا.',
          bodyFa: '',
        },
        {
          kind: 'rule-card',
          id: 'rc-t1',
          patternJa: 'ちち、はは、あにと わたしです。ぜんぶで よにんです。',
          titleFa:
            'الگوی جزوه — معرفی خانوادهٔ خود: ちち、はは、あにと わたしです。ぜんぶで よにんです («پدرم، مادرم، برادر',
          bodyFa:
            'الگوی جزوه — معرفی خانوادهٔ خود: ちち、はは、あにと わたしです。ぜんぶで よにんです («پدرم، مادرم، برادر بزرگ‌ترم و من هستیم؛ در مجموع چهار نفریم.»). توجه: هنگام معرفی خانوادهٔ خود در گفت‌وگو با فرد بیرون از خانواده، واژه‌های فروستانانهٔ ちち و はは مناسب‌اند.\nちち、はは、あにと わたしです。ぜんぶで よにんです。\nchichi haha anito watashidesu zembude yonindesu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-t2',
          exerciseIds: ['ex-stn-l02-25-transfer-family-t2'],
        },
        {
          kind: 'scene',
          id: 'sc-t2',
          titleFa:
            'معیار: واژه‌های خانوادهٔ خودم با زاویهٔ «خودم» انتخاب شوند؛ فهرست با と درست بسته شود. پاسخ کاملِ نمونه: ちち、ははと わたしです。ぜんぶで さんにんです。',
          bodyFa: '',
        },
        {
          kind: 'rule-card',
          id: 'rc-t3',
          patternJa: 'ごかぞくは なんにんですか。',
          titleFa: 'پرسیدن از خانوادهٔ طرف مقابل: عبارت محترمانهٔ جزوه — ごかぞくは なんにんですか («خانواده‌تان',
          bodyFa:
            'پرسیدن از خانوادهٔ طرف مقابل: عبارت محترمانهٔ جزوه — ごかぞくは なんにんですか («خانواده‌تان چند نفر است؟"). در این سؤال ごかぞく شکل محترمانهٔ «خانواده» است و なんにん تعداد افراد را می‌پرسد؛ این عبارت یک پرسش اجتماعی است و پاسخ می‌تواند با معرفی اعضا و سپس بیان تعداد بیاید.\nごかぞくは なんにんですか。\ngokazokuwa nannin desuka',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-t4',
          exerciseIds: ['ex-stn-l02-25-transfer-family-t4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-t5',
          exerciseIds: ['ex-stn-l02-25-transfer-family-t5'],
        },
        {
          kind: 'scene',
          id: 'sc-t5',
          titleFa:
            'چک‌لیست: واژهٔ مربوط به همسرِ خودِ گوینده درست است؟ تعداد دو نفر به شکل ふたり آمده؟ پیام قابل فهم است؟',
          bodyFa: 'わたしと つまの ふたりです。\nwatashito tsumano futari desu\nهای‌لایت: つま · ふたり',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-t6',
          exerciseIds: ['ex-stn-l02-25-transfer-family-t6'],
        },
        {
          kind: 'scene',
          id: 'sc-t6',
          titleFa:
            'دربارهٔ خانوادهٔ خودت: واژه‌های فروستانانه مانند はは و ちち · دربارهٔ خانوادهٔ شخص دیگر: واژه‌های محترمانه مانند おかあさん و おとうさん · پرسش محترمانه دربارهٔ تعداد: ごかぞくは なんにんですか · تکلیف نوشتاری (بدون نمرهٔ خودکار): در یک عکس فرضی، پدر، مادر، برادر بزرگ‌تر و خودت حضور دارید — در دو جمله بگو چه کسانی در تصویر هستند و تعداد کل چند نفر است؛ پس از تلاش خودت با نمونهٔ پاسخ مقایسه کن: ちち、はは、あにと わたしです。ぜんぶで よにんです。 (تا وقتی ورودی متنی و ارزیابیِ پاسخ آزاد در محصول فعال نشده، این فعالیت به‌عنوان تمرین دستی عرضه می‌شود و آزمون خودکار نامیده نمی‌شود.)',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-26-kanji-haha',
      type: 'kanji',
      titleFa: 'شکل 母 را در دو واژهٔ آموخته‌شدهٔ مربوط به مادر تشخیص دهد و م',
      objectiveFa: 'شکل 母 را در دو واژهٔ آموخته‌شدهٔ مربوط به مادر تشخیص دهد و معنای آن را در بافت بفهمد.',
      core: true,
      order: 25,
      prerequisites: ['stn-l02-16-vocab-family-own', 'stn-l02-17-vocab-family-polite', 'stn-l02-25-transfer-family'],
      lineRefs: ['s-n5-lesson-02-l12'],
      objectiveCode: 'kj-6bcd',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-26-kanji-haha:encounter',
        'n5-lesson-02:stn-l02-26-kanji-haha:shape',
        'n5-lesson-02:stn-l02-26-kanji-haha:reading',
        'n5-lesson-02:stn-l02-26-kanji-haha:anchor2',
        'n5-lesson-02:stn-l02-26-kanji-haha:anchor2',
        'n5-lesson-02:stn-l02-26-kanji-haha:stroke',
        'n5-lesson-02:stn-l02-26-kanji-haha:exit',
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
          id: 'sc-u0',
          titleFa:
            'به دو واژه نگاه کن: 母（はは）— مادرِ خودم، هنگام گفت‌وگو با فرد بیرون از خانواده · お母さん（おかあさん）— مادرِ شخص دیگر، با لحن محترمانه. در هر دو واژه شکل 母 دیده می‌شود. در این ایستگاه قرار نیست همهٔ خوانش‌های این کانجی را یاد بگیری — فقط شکل و معنای آن را در همین دو واژه می‌شناسی.',
          bodyFa: '母（はは）· お母さん（おかあさん）\nhaha · okaasan\nهای‌لایت: 母',
        },
        {
          kind: 'scene',
          id: 'sc-u1',
          titleFa:
            '母 — معنای پایه در این فصل: مادر. نکتهٔ دیداری: هنگام نگاه‌کردن، به تفاوت شکل نوشتاری 母 با کانای はは توجه کن و شکل کانجی را به‌عنوان یک واحد تصویری بشناس؛ برای آن داستان ریشه‌شناسی یا ترتیب خطِ حدسی ارائه نمی‌شود. خوانش‌ها فقط درون همین دو واژه آموزش می‌شوند.',
          bodyFa: '母\nはは\nهای‌لایت: 母',
        },
        {
          kind: 'kanji-card',
          id: 'kcard-knj-l02-haha',
          kanjiId: 'kj-6bcd',
          anchorWordIds: ['voc-haha', 'voc-okaasan'],
          noteFa:
            'مفهوم 母 «مادر» است — شکل نوشتاری مشترک دو واژهٔ مادرِ همین فصل: 母（はは） برای مادرِ خودم در گفت‌وگو با دیگران، و お母さん（おかあさん） برای مادرِ دیگری به شکل محترمانه. این کانجی را به‌عنوان یک واحد دیداری بشناس؛ خوانش‌ها فقط درون همین دو واژه آموزش می‌شوند و فهرست خوانش‌های فرهنگ‌لغت هدف این سطح نیست. داستان ریشه‌شناسی یا ترتیب خط ساختگی ارائه نمی‌شود.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-u2',
          exerciseIds: ['ex-stn-l02-26-kanji-haha-u2'],
        },
        {
          kind: 'scene',
          id: 'sc-u2',
          titleFa: 'reading',
          bodyFa: '母\nはは · おかあさん\nهای‌لایت: 母',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-u2b',
          exerciseIds: ['ex-stn-l02-26-kanji-haha-u2b'],
        },
        {
          kind: 'scene',
          id: 'sc-u2b',
          titleFa: 'anchor2',
          bodyFa: 'お__さん\nهای‌لایت: おかあさん',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-u3',
          exerciseIds: ['ex-stn-l02-26-kanji-haha-u3'],
        },
        {
          kind: 'scene',
          id: 'sc-u3',
          titleFa: 'anchor2',
          bodyFa: 'この ひとは わたしの __ です。\nkonohitowa watashino haha desu\nهای‌لایت: はは',
        },
        {
          kind: 'scene',
          id: 'sc-u4',
          titleFa:
            'تمرین نوشتاری — اختیاری و صادقانه: اگر صفحهٔ نوشتنِ محصول، دادهٔ معتبرِ ترتیب خط و ارزیابی نوشتار این کانجی را داشته باشد، یک بار آن را از حافظه بنویس؛ در غیر این صورت این فعالیت به تمرینِ غیرنمره‌دارِ «نگاه کن و شکل را بازسازی کن» تبدیل می‌شود و هیچ ادعایی دربارهٔ ترتیب خط یا تحلیل ضربه‌ها نداشته باشد. شکل مرجع: 母.',
          bodyFa: '母\nはは\nهای‌لایت: 母',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-u5',
          exerciseIds: ['ex-stn-l02-26-kanji-haha-u5'],
        },
        {
          kind: 'scene',
          id: 'sc-u5',
          titleFa:
            '母 شکل نوشتاری مشترک دو واژهٔ مادرِ همین فصل است · معنای پایه در هر دو «مادر» است؛ لایهٔ ادب و بافت تعیین می‌کند کدام واژه را انتخاب کنی · خوانش خارج از این دو واژه در این فصل آموزش داده نمی‌شود · این کانجی یک مفهوم مرور دارد: تشخیص (kj-rec) و — در صورت پشتیبانی معتبر محصول — نوشتن (kj-wri) دو وجهِ همان هویت‌اند.',
          bodyFa: '____さん',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-27-kanji-chichi',
      type: 'kanji',
      titleFa: 'شکل 父 را در دو واژهٔ آموخته‌شدهٔ مربوط به پدر تشخیص دهد و آن',
      objectiveFa: 'شکل 父 را در دو واژهٔ آموخته‌شدهٔ مربوط به پدر تشخیص دهد و آن را از 母 متمایز کند.',
      core: true,
      order: 26,
      prerequisites: ['stn-l02-16-vocab-family-own', 'stn-l02-17-vocab-family-polite', 'stn-l02-26-kanji-haha'],
      lineRefs: [],
      objectiveCode: 'kj-7236',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-27-kanji-chichi:encounter',
        'n5-lesson-02:stn-l02-27-kanji-chichi:shape',
        'n5-lesson-02:stn-l02-27-kanji-chichi:reading',
        'n5-lesson-02:stn-l02-27-kanji-chichi:anchor2',
        'n5-lesson-02:stn-l02-27-kanji-chichi:anchor2',
        'n5-lesson-02:stn-l02-27-kanji-chichi:stroke',
        'n5-lesson-02:stn-l02-27-kanji-chichi:exit',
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
          id: 'sc-v0',
          titleFa:
            'اکنون شکل نوشتاری مربوط به «پدر» را در دو واژه می‌بینی: 父（ちち）— پدرِ خودم، هنگام صحبت با فرد بیرون از خانواده · お父さん（おとうさん）— پدرِ شخص دیگر، با لحن محترمانه.',
          bodyFa: '父（ちち）· お父さん（おとうさん）\nchichi · otoosan\nهای‌لایت: 父',
        },
        {
          kind: 'scene',
          id: 'sc-v1',
          titleFa:
            '父 — معنای پایه در این فصل: پدر. خوانش‌ها فقط در همین دو واژه آموزش می‌شوند و شکل کانجی به‌عنوان یک واحد دیداری تشخیص داده می‌شود. ترتیب خط‌ها فقط در صورت وجود منبع معتبر محصول قابل آموزش است؛ در این بسته حدس زده نمی‌شود. تمایز پایه با ایستگاه قبل: 母 = مادر · 父 = پدر.',
          bodyFa: '父\nちち\nهای‌لایت: 父',
        },
        {
          kind: 'kanji-card',
          id: 'kcard-knj-l02-chichi',
          kanjiId: 'kj-7236',
          anchorWordIds: ['voc-chichi', 'voc-otoosan'],
          noteFa:
            'مفهوم 父 «پدر» است — شکل نوشتاری مشترک دو واژهٔ پدرِ همین فصل: 父（ちち） برای پدرِ خودم و お父さん（おとうさん） محترمانه برای پدرِ دیگری. با کانجی مادر تمایز می‌دهد و به‌عنوان واحد دیداری تشخیص داده می‌شود؛ ترتیب خط‌ها فقط با منبع معتبر محصول قابل آموزش است و در این بسته حدس زده نمی‌شود.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v2',
          exerciseIds: ['ex-stn-l02-27-kanji-chichi-v2'],
        },
        {
          kind: 'scene',
          id: 'sc-v2',
          titleFa: 'reading',
          bodyFa: '父\nちち · おとうさん\nهای‌لایت: 父',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v2b',
          exerciseIds: ['ex-stn-l02-27-kanji-chichi-v2b'],
        },
        {
          kind: 'scene',
          id: 'sc-v2b',
          titleFa: 'anchor2',
          bodyFa: 'お__さん\nهای‌لایت: おとうさん',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v3',
          exerciseIds: ['ex-stn-l02-27-kanji-chichi-v3'],
        },
        {
          kind: 'scene',
          id: 'sc-v3',
          titleFa: 'anchor2',
          bodyFa: 'この ひとは わたしの __ です。\nkonohitowa watashino chichi desu\nهای‌لایت: ちち',
        },
        {
          kind: 'scene',
          id: 'sc-v4',
          titleFa:
            'تمرین نوشتاری — اختیاری و صادقانه: فقط اگر محصول دادهٔ معتبر ترتیب خط و ارزیابی نوشتار دارد، یک بار از حافظه بنویس؛ در غیر این صورت تمرینِ غیرنمره‌دارِ بازسازی دیداری است. شکل را با 母 مقایسه کن اما آن‌ها را یکی ندان؛ این راهنما ترتیب یا تعداد خط‌ها را آموزش نمی‌دهد. شکل مرجع: 父.',
          bodyFa: '父\nちち\nهای‌لایت: 父',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-v5',
          exerciseIds: ['ex-stn-l02-27-kanji-chichi-v5'],
        },
        {
          kind: 'scene',
          id: 'sc-v5',
          titleFa:
            '父（ちち）برای پدرِ خودِ گوینده در بافت مناسب است · お父さん（おとうさん）محترمانه برای پدرِ دیگری · 父 را با 母 اشتباه نکن · این فصل فقط همین خوانش‌های درون‌واژه‌ای را آموزش می‌دهد · یک مفهوم مرور: kj-rec و kj-wri دو وجهِ همان هویت‌اند.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-opt-family-tree',
      type: 'vocab',
      titleFa: 'اعضای گسترده‌تر خانواده را در دو لایهٔ «خانوادهٔ خودم» و «خا',
      objectiveFa:
        'اعضای گسترده‌تر خانواده را در دو لایهٔ «خانوادهٔ خودم» و «خانوادهٔ شخص دیگر» به‌عنوان واژگان مرجع تشخیص دهد.',
      core: false,
      order: 27,
      prerequisites: ['stn-l02-17-vocab-family-polite', 'stn-l02-18-vocab-family-aggregate'],
      lineRefs: ['s-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-27',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-opt-family-tree:encounter',
        'n5-lesson-02:stn-l02-opt-family-tree:form',
        'n5-lesson-02:stn-l02-opt-family-tree:form',
        'n5-lesson-02:stn-l02-opt-family-tree:meaning',
        'n5-lesson-02:stn-l02-opt-family-tree:situation',
        'n5-lesson-02:stn-l02-opt-family-tree:collocation',
        'n5-lesson-02:stn-l02-opt-family-tree:register',
        'n5-lesson-02:stn-l02-opt-family-tree:build',
        'n5-lesson-02:stn-l02-opt-family-tree:exit',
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
          id: 'sc-o0',
          titleFa:
            'دو درخت، دو زاویهٔ گفتار: درخت اول (わたしの かぞく — جزوه ص ۱۲) از زاویهٔ «خانوادهٔ خودم» نام‌گذاری شده: نسل بالا そふ/そぼ؛ والدین ちち/はは؛ فرزندان あに/あね/わたし/おとうと/いもうと؛ و شاخه‌های همسر و فرزند おっと/つま/むすこ/むすめ — نقش «من» در مرکز شاخهٔ فرزندان. درخت دوم (やまださんの かぞく — ص ۱۳) همان چینش با برچسب‌های محترمانه: おじいさん/おばあさん؛ おとうさん/おかあさん؛ おにいさん/おねえさん/おとうとさん/いもうとさん؛ و ごしゅじん/おくさん/むすこさん/むすめさん. این دو جدول فقط فهرست مترادف نیستند: انتخاب واژه به این بستگی دارد که دربارهٔ خانوادهٔ چه کسی حرف می‌زنی.',
          bodyFa:
            'そふ · そぼ · あね · いもうと · おっと · むすこ · むすめ / おじいさん · おばあさん · おねえさん · いもうとさん · ごしゅじん\nthe two family trees',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-sobo',
          wordId: 'voc-sobo',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-obaasan',
          wordId: 'voc-obaasan',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ojiisan',
          wordId: 'voc-ojiisan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o1b',
          exerciseIds: ['ex-stn-l02-opt-family-tree-o1b'],
        },
        {
          kind: 'scene',
          id: 'sc-o1',
          titleFa:
            'پدربزرگ و مادربزرگ: そぼ = مادربزرگم (خانوادهٔ خودم) · そふ = پدربزرگم · おばあさん = مادربزرگِ شخص دیگر (محترمانه) · おじいさん = پدربزرگِ شخص دیگر. مثال‌ها: このひとは わたしの そぼです · あのひとは やまださんの おじいさんです.',
          bodyFa: 'そぼ · そふ · おばあさん · おじいさん\nsobo sofu obaasan ojiisan\nهای‌لایت: そ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ane',
          wordId: 'voc-ane',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-oneesan',
          wordId: 'voc-oneesan',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-imooto',
          wordId: 'voc-imooto',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o2',
          exerciseIds: ['ex-stn-l02-opt-family-tree-o2'],
        },
        {
          kind: 'scene',
          id: 'sc-o3',
          titleFa:
            'خواهر و برادرِ کامل: いもうと = خواهر کوچک‌ترم · あね = خواهر بزرگ‌ترم · おねえさん = خواهر بزرگ‌ترِ شخص دیگر · いもうとさん = خواهر کوچک‌ترِ شخص دیگر. نمایش H1: واژهٔ お姉さん با خوانش おねえさん نمایش داده شود؛ برای いもうとさん در این سطح شکل کانا کافی است و کانجی جدیدی تدریس نمی‌شود. مثال‌ها: このひとは わたしの あねです · あのひとは やまださんの おねえさんです.',
          bodyFa: 'あね · いもうと · おねえさん · いもうとさん\nane imooto oneesan imootosan\nهای‌لایت: おねえさん',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-otto',
          wordId: 'voc-otto',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-goshujin',
          wordId: 'voc-goshujin',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-sofu',
          wordId: 'voc-sofu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o4',
          exerciseIds: ['ex-stn-l02-opt-family-tree-o4'],
        },
        {
          kind: 'scene',
          id: 'sc-o5',
          titleFa:
            'همسر و فرزند: おっと = شوهرِ خودم · むすめ = دخترم · むすこ = پسرم · むすめさん = دخترِ شخص دیگر · むすこさん = پسرِ شخص دیگر. استثنای مهم جزوه — ごしゅじん = شوهرِ شخص دیگر: در جدول جزوه بدون さん آمده است و شکل ごしゅじんさん آموزش داده نمی‌شود. مثال‌ها: このひとは わたしの むすめです · あのひとは やまださんの むすこさんです.',
          bodyFa:
            'おっと · むすめ · むすこ · むすめさん · むすこさん · ごしゅじん\notto musume musuko\nهای‌لایت: ごしゅじん',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-imootosan',
          wordId: 'voc-imootosan',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-musuko',
          wordId: 'voc-musuko',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-musumesan',
          wordId: 'voc-musumesan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o6',
          exerciseIds: ['ex-stn-l02-opt-family-tree-o6'],
        },
        {
          kind: 'scene',
          id: 'sc-o6',
          titleFa: 'build',
          bodyFa: 'この ひとは やまださんの __です。\nkonohitowa yamadasanno goshujin desu\nهای‌لایت: ごしゅじん',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-musume',
          wordId: 'voc-musume',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-musukosan',
          wordId: 'voc-musukosan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-o7',
          exerciseIds: ['ex-stn-l02-opt-family-tree-o7'],
        },
        {
          kind: 'scene',
          id: 'sc-o7',
          titleFa:
            'جدول کامل خانواده یک مرجع تقویتی است؛ مسیر اصلی فصل بدون آن نیز کامل می‌شود · واژه‌ها را بر اساس بافت گفتار انتخاب کن · ごしゅじん استثنای جزوه است و بدون さん می‌آید · این ایستگاه اختیاری است و تکمیل‌نکردنش مسیر اصلی یا ارزیابی پایانی را مسدود نمی‌کند.',
          bodyFa: 'この ひとは わたしの __です。',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-opt-number-kanji',
      type: 'review',
      titleFa: 'شکل کانجی اعداد ۱ تا ۱۰ را در کنار خوانش‌هایی که قبلاً آموخت',
      objectiveFa: 'شکل کانجی اعداد ۱ تا ۱۰ را در کنار خوانش‌هایی که قبلاً آموخته است تشخیص دهد.',
      core: false,
      order: 28,
      prerequisites: ['stn-l02-20-vocab-numbers', 'stn-l02-21-vocab-numbers-comp'],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-28',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-opt-number-kanji:encounter',
        'n5-lesson-02:stn-l02-opt-number-kanji:form',
        'n5-lesson-02:stn-l02-opt-number-kanji:situation',
        'n5-lesson-02:stn-l02-opt-number-kanji:exit',
        'n5-lesson-02:stn-l02-opt-number-kanji:form',
      ],
      estMinutes: 4,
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
          id: 'sc-n0',
          titleFa:
            'همان عدد، دو شکل: عددهای این فصل را قبلاً با کانا خوانده‌ای؛ در این ایستگاه فقط شکل نوشتاریِ کانجی آن‌ها را می‌بینی تا وقتی در واژه‌ها ظاهر شدند بتوانی تشخیصشان بدهی. لازم نیست کانجی‌ها را از حافظه بنویسی یا خوانش جداگانه‌ای حفظ کنی. (جدول پیوست جزوه، ص ۱۷.)',
          bodyFa: '一 二 三 四 五 六 七 八 九 十\n1-10',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-n1',
          exerciseIds: ['ex-stn-l02-opt-number-kanji-n1'],
        },
        {
          kind: 'scene',
          id: 'sc-n1',
          titleFa: 'form',
          bodyFa: '3 = __',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-n2',
          exerciseIds: ['ex-stn-l02-opt-number-kanji-n2'],
        },
        {
          kind: 'scene',
          id: 'sc-n2',
          titleFa: 'situation',
          bodyFa: '7 = __',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-n4',
          exerciseIds: ['ex-stn-l02-opt-number-kanji-n4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-n3',
          exerciseIds: ['ex-stn-l02-opt-number-kanji-n3'],
        },
        {
          kind: 'scene',
          id: 'sc-n3',
          titleFa:
            'این ایستگاه فقط تشخیص کانجی در کنار واژهٔ عددی است · نوشتن مستقل، آموزش ترتیب خط و خوانش‌های فرهنگ‌لغت هدف این ایستگاه نیست · اگر این ایستگاه اختیاری را رد کنی، مسیر اصلی فصل همچنان کامل است · هیچ کارت تازه‌ای ساخته نمی‌شود؛ شکل کانجی در همان هویت واژهٔ عددی موجود دیده می‌شود.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-opt-drill',
      type: 'review',
      titleFa: 'در چند موقعیت کوتاه، تمایزهای مهم اشاره، ادب خانواده، شمارش ',
      objectiveFa:
        'در چند موقعیت کوتاه، تمایزهای مهم اشاره، ادب خانواده، شمارش و کارکرد جمله را سریع و درست بازیابی کند.',
      core: false,
      order: 29,
      prerequisites: [
        'stn-l02-13-grammar-kono',
        'stn-l02-14-grammar-kore',
        'stn-l02-15-grammar-ne',
        'stn-l02-17-vocab-family-polite',
        'stn-l02-22-vocab-count-people',
      ],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-29',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-opt-drill:encounter',
        'n5-lesson-02:stn-l02-opt-drill:item',
        'n5-lesson-02:stn-l02-opt-drill:item',
        'n5-lesson-02:stn-l02-opt-drill:exit',
        'n5-lesson-02:stn-l02-opt-drill:item',
        'n5-lesson-02:stn-l02-opt-drill:item',
        'n5-lesson-02:stn-l02-opt-drill:exit',
        'n5-lesson-02:stn-l02-opt-drill:wrap',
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
          id: 'sc-d0',
          titleFa:
            'انتخاب سریع، اما با دلیل: در هر ردیف فقط یک تصمیم کوچک لازم است. سرعت مهم است، اما دلیل انتخاب از سرعت مهم‌تر است. بعد از هر پاسخ، بازخورد را بخوان و اگر اشتباه کردی، تفاوت دو شکل را دوباره بررسی کن. (بازیافتِ محدود از fm01 هم در پایان می‌آید.)',
          bodyFa: '',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d1',
          exerciseIds: ['ex-stn-l02-opt-drill-d1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d2',
          exerciseIds: ['ex-stn-l02-opt-drill-d2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d3',
          exerciseIds: ['ex-stn-l02-opt-drill-d3'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d4',
          exerciseIds: ['ex-stn-l02-opt-drill-d4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d5',
          exerciseIds: ['ex-stn-l02-opt-drill-d5'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-d6',
          exerciseIds: ['ex-stn-l02-opt-drill-d6'],
        },
        {
          kind: 'scene',
          id: 'sc-d7',
          titleFa:
            'この＋اسم و これ مستقل را از هم جدا نگه دار · لایهٔ ادب خانواده را بر اساس زاویهٔ گفتار انتخاب کن · برای «دو نفر» از ふたり استفاده کن · ですか پرسش می‌سازد؛ ですね می‌تواند تأیید و همدلی بخواهد · محتوای fm01 را به‌عنوان دانش قبلی بازیابی کن — به‌عنوان هدف جدید یا کارت تکراری ثبت نمی‌شود · این ایستگاه اختیاری است و گیت عبور از فصل نیست.',
          bodyFa: '',
        },
      ],
      fsrsItems: [],
    },
  ],
  exercises: {
    'ex-stn-l02-01-anchor-a3': {
      id: 'ex-stn-l02-01-anchor-a3',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-01-anchor:gist',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در این صحنه چه اتفاقی می‌افتد؟',
      options: [
        {
          id: 'o1',
          label: 'دو نفر برای اولین بار در دانشگاه همدیگر را می‌بینند.',
        },
        {
          id: 'o2',
          label: 'یک مهمان به دیدار شخصی می‌آید و وارد خانه/اتاق او می‌شود.',
        },
        {
          id: 'o3',
          label: 'دو نفر دربارهٔ برنامهٔ سفرشان بحث می‌کنند.',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'هیچ واژه یا موقعیتی دربارهٔ دانشگاه در صحنه نیست.',
        o3: 'صحبتی دربارهٔ سفر در صحنه وجود ندارد.',
      },
      feedback: {
        f1Fa: 'به آغاز صحنه نگاه کن: گفت‌وگو از پشت در شروع می‌شود.',
        f2HintFa: 'یکی از دو نفر بیرون است و دیگری او را به داخل دعوت می‌کند.',
        f3ExplainFa: 'این یک بازدید است؛ مهمان می‌آید، میزبان دعوت می‌کند و پذیرایی انجام می‌شود.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-01-anchor-a4': {
      id: 'ex-stn-l02-01-anchor-a4',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-01-anchor:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'بعد از اینکه مهمان وارد می‌شود، کدام اتفاق کلی رخ می‌دهد؟',
      options: [
        {
          id: 'o1',
          label: 'میزبان از مهمان پذیرایی می‌کند.',
        },
        {
          id: 'o2',
          label: 'مهمان از خانه خارج می‌شود.',
        },
        {
          id: 'o3',
          label: 'کسی وارد نمی‌شود.',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'مهمان وارد شده و می‌ماند؛ خروجی در صحنه نیست.',
        o3: 'دعوت به ورود در صحنه صریح است.',
      },
      feedback: {
        f1Fa: 'به بخش بعد از دعوت به ورود توجه کن.',
        f2HintFa: 'میزبان چیزی برای نوشیدن تعارف می‌کند.',
        f3ExplainFa: 'بعد از ورود، میزبان نوشیدنی تعارف می‌کند و مهمان آن را می‌پذیرد.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-02-visit-expr-e1': {
      id: 'ex-stn-l02-02-visit-expr-e1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-visit-expr:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'پشت در خانهٔ دوستت ایستاده‌ای و هنوز کسی در را باز نکرده. عبارت مناسب را در جای خالی بگذار.',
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
          label: 'いただきます。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ادبِ لحظهٔ ورود است — بعد از باز شدن در می‌آید.',
        o3: 'مخصوص پیش از خوردن یا نوشیدن است.',
      },
      feedback: {
        f1Fa: 'آیا هنوز وارد شده‌ای یا پشت در هستی؟',
        f2HintFa: 'عبارت باید میزبان را از آمدنت باخبر کند.',
        f3ExplainFa: 'پشت در: ごめんください。 هنگام ورود: おじゃまします。 پیش از خوردن/نوشیدن: いただきます。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-02-visit-expr-e2': {
      id: 'ex-stn-l02-02-visit-expr-e2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-visit-expr:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'میزبان می‌خواهد مهمان وارد شود. عبارت مناسب را در جای خالی بگذار.',
      options: [
        {
          id: 'o1',
          label: 'どうぞ はいってください。',
        },
        {
          id: 'o2',
          label: 'ごめんください。',
        },
        {
          id: 'o3',
          label: 'おじゃまします。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'اعلام حضورِ مهمان پشت در است.',
        o3: 'پاسخِ مهمان هنگام ورود است.',
      },
      feedback: {
        f1Fa: 'چه کسی دارد حرف می‌زند: میزبان یا مهمان؟',
        f2HintFa: 'میزبان در را باز کرده و اجازهٔ ورود می‌دهد.',
        f3ExplainFa: 'میزبان می‌گوید: どうぞ はいってください。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-02-visit-expr-e3': {
      id: 'ex-stn-l02-02-visit-expr-e3',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-visit-expr:register',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l1',
      difficulty: 1,
      promptFa: 'کدام عبارت مالِ «لحظهٔ ورود به خانهٔ دیگری» است؟',
      promptJa: 'ごめんください。→ どうぞ はいってください。→ おじゃまします。→ おちゃです。どうぞ。→ いただきます。',
      audioLineRef: 's-n5-lesson-02-l1',
      options: [
        {
          id: 'o1',
          label: 'おじゃまします。',
        },
        {
          id: 'o2',
          label: 'いただきます。',
        },
        {
          id: 'o3',
          label: 'ありがとう ございます。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'پیش از خوردن یا نوشیدن می‌آید.',
        o3: 'پس از دریافت چیزی یا کمک می‌آید.',
      },
      feedback: {
        f1Fa: 'به زمانِ رخداد توجه کن: پشت در، هنگام ورود، بعد از دریافت، قبل از خوردن.',
        f2HintFa: 'ادبِ لحظهٔ ورود مهمان است.',
        f3ExplainFa: 'هر عبارت یک لحظهٔ اجتماعی مشخص دارد؛ おじゃまします ادبِ ورود است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-02-visit-expr-e4': {
      id: 'ex-stn-l02-02-visit-expr-e4',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-visit-expr:build',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'عبارت ثابتِ دعوت به ورود را از تایل‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'どうぞ',
        },
        {
          id: 't1',
          ja: 'はいって',
        },
        {
          id: 't2',
          ja: 'ください',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'دعوت میزبان یک فرمول کامل است که با واژهٔ تعارف آغاز می‌شود.',
        f2HintFa: 'بعد از تعارف، همان فرمولی می‌آید که ورود را مؤدبانه درخواست می‌کند.',
        f3ExplainFa: 'どうぞ はいってください。 — فرمول ثابتِ میزبان؛ ساخت て در این فصل تدریس نمی‌شود.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-02-visit-expr-e5': {
      id: 'ex-stn-l02-02-visit-expr-e5',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-visit-expr:exit',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l9',
      difficulty: 2,
      promptFa:
        'میزبان گفته است どうぞ はいってください。 تو مهمان هستی و وارد می‌شوی. عبارت مناسب را در جای خالی بگذار.',
      audioLineRef: 's-n5-lesson-02-l9',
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
          label: 'いただきます。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'اعلام حضور پشت در است — در را هنوز می‌زنی.',
        o3: 'پیش از خوردن یا نوشیدن می‌آید.',
      },
      feedback: {
        f1Fa: 'تو دیگر پشت در نیستی؛ دعوت شده‌ای وارد شوی.',
        f2HintFa: 'این عبارت ادبِ ورود مهمان است.',
        f3ExplainFa: 'هنگام ورود می‌گویی おじゃまします。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-work-w1': {
      id: 'ex-stn-l02-03-vocab-work-w1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-work:form',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l3',
      difficulty: 1,
      promptFa: 'واژهٔ «یکسان، همان» را در جای خالی جملهٔ معرفیِ راج بگذار.',
      promptJa: '__かいしゃの ラジです。',
      audioLineRef: 's-n5-lesson-02-l3',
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
          label: 'しごと',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'ラジです。'],
      distractorRationaleFa: {
        o2: 'شرکت است — اسم دومی است که توصیف می‌شود.',
        o3: 'کار است — اسم دیگر این ایستگاه.',
      },
      feedback: {
        f1Fa: 'به نقش واژه در «همان شرکت» نگاه کن.',
        f2HintFa: 'این واژه ویژگیِ مشترک بودن را می‌رساند.',
        f3ExplainFa: 'おなじ یعنی یکسان/همان؛ おなじ かいしゃ = همان شرکتِ مشترک.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-work-w2': {
      id: 'ex-stn-l02-03-vocab-work-w2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-work:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا 会社（かいしゃ）یعنی «خودِ کار»؟',
      options: [
        {
          id: 'o1',
          label: 'نه — یعنی «شرکت، محل کار»',
        },
        {
          id: 'o2',
          label: 'بله، درست است',
        },
        {
          id: 'o3',
          label: 'نه — یعنی «مدارک»',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'خودِ کار しごと است.',
        o3: 'مدارک しりょう است.',
      },
      feedback: {
        f1Fa: 'سازمان یا مکان، یا خودِ فعالیت؟',
        f2HintFa: 'かいしゃ جایی است که در آن کار می‌کنیم.',
        f3ExplainFa: 'かいしゃ = شرکت/محل کار.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-work-w4': {
      id: 'ex-stn-l02-03-vocab-work-w4',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-work:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا 仕事（しごと）یعنی «محلِ کار»؟',
      options: [
        {
          id: 'o1',
          label: 'نه — یعنی «خودِ کار و مسئولیت»',
        },
        {
          id: 'o2',
          label: 'بله، درست است',
        },
        {
          id: 'o3',
          label: 'نه — یعنی «یکسان»',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'محل کار かいしゃ است.',
        o3: 'یکسان おなじ است.',
      },
      feedback: {
        f1Fa: '«کار» را با «جایی که کار می‌کنی» اشتباه نگیر.',
        f2HintFa: 'به معنی واژهٔ دوم دقت کن.',
        f3ExplainFa: 'しごと = کار؛ わたしの しごと = کارِ من.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-work-w5': {
      id: 'ex-stn-l02-03-vocab-work-w5',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-work:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا 資料（しりょう）یعنی «فردا»؟',
      options: [
        {
          id: 'o1',
          label: 'نه — یعنی «برگه‌ها و مطالب کاری»',
        },
        {
          id: 'o2',
          label: 'بله، درست است',
        },
        {
          id: 'o3',
          label: 'نه — یعنی «شرکت»',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'فردا あした است.',
        o3: 'شرکت かいしゃ است.',
      },
      feedback: {
        f1Fa: 'چیزی که برای کار یا جلسه آماده می‌شود.',
        f2HintFa: 'راج آن را برای فردا آورده بود.',
        f3ExplainFa: 'しりょう = مدارک/مطالب کاری.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-work-w6': {
      id: 'ex-stn-l02-03-vocab-work-w6',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-work:collocation',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l3',
      difficulty: 2,
      promptFa: '«شرکتِ من» را بساز: جای خالی را کامل کن.',
      promptJa: 'わたし __ かいしゃ',
      audioLineRef: 's-n5-lesson-02-l3',
      options: [
        {
          id: 'o1',
          label: 'の',
        },
        {
          id: 'o2',
          label: 'は',
        },
        {
          id: 'o3',
          label: 'か',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['わたし', null, 'かいしゃ'],
      distractorRationaleFa: {
        o2: 'ذرهٔ موضوع fm01 است — جای پیوند دو اسم نمی‌نشیند.',
        o3: 'ذرهٔ پرسش fm01 است — پایان جمله می‌آید.',
      },
      feedback: {
        f1Fa: 'دو اسم باید به هم وصل شوند.',
        f2HintFa: 'همان نشانه‌ای که در おなじかいしゃの دیدی.',
        f3ExplainFa: 'わたしの かいしゃ = شرکتِ من — の رابطهٔ دو اسم را می‌سازد.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-work-w7': {
      id: 'ex-stn-l02-03-vocab-work-w7',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-work:build',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l5',
      difficulty: 2,
      promptFa: '«مدارکِ کار» را بساز: しごと__ しりょう',
      promptJa: 'しごと __ しりょう',
      promptJaReading: 'shigoto no shiryoo',
      audioLineRef: 's-n5-lesson-02-l5',
      options: [
        {
          id: 'o1',
          label: 'の',
        },
        {
          id: 'o2',
          label: 'は',
        },
        {
          id: 'o3',
          label: 'か',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['しごと', null, 'しりょう'],
      distractorRationaleFa: {
        o2: 'ذرهٔ موضوع fm01 است — جای پیوند دو اسم نمی‌نشیند.',
        o3: 'ذرهٔ پرسش fm01 است — پایان جمله می‌آید.',
      },
      feedback: {
        f1Fa: 'فارسیِ «ـِ» را به خاطر بیاور.',
        f2HintFa: 'بعد از اسم اول، نشانهٔ پیوند می‌آید.',
        f3ExplainFa: 'しごとの しりょう درست است — の رابطهٔ «مدارکِ مربوط به کار» را می‌سازد.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-work-w8': {
      id: 'ex-stn-l02-03-vocab-work-w8',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-work:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا برای «کارِ من» واژهٔ しごと درست است؟',
      promptJa: 'わたしの __です。',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — かいしゃ است',
        },
        {
          id: 'o3',
          label: 'نه — しりょう است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'شرکت است — مکان، نه خودِ کار.',
        o3: 'مدارک است.',
      },
      feedback: {
        f1Fa: '«کار» را با «جایی که کار می‌کنی» اشتباه نگیر.',
        f2HintFa: 'به معنی واژهٔ دوم توجه کن.',
        f3ExplainFa: 'わたしの しごと = کارِ من.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-objects-o1': {
      id: 'ex-stn-l02-04-vocab-objects-o1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-objects:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'شکل ژاپنیِ «مجله» را در جای خالی بگذار.',
      promptJa: '__です。',
      options: [
        {
          id: 'o1',
          label: 'ざっし',
        },
        {
          id: 'o2',
          label: 'しんぶん',
        },
        {
          id: 'o3',
          label: 'しゃしん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'روزنامه است — نشریهٔ خبری.',
        o3: 'عکس است — تصویر دوربین.',
      },
      feedback: {
        f1Fa: 'دو نشریه را از هم جدا کن: مطالب گوناگون در برابر خبر.',
        f2HintFa: 'اِ شروع می‌شود با ز.',
        f3ExplainFa: 'ざっし = مجله؛ しんぶん = روزنامه؛ しゃしん = عکس.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-objects-o2': {
      id: 'ex-stn-l02-04-vocab-objects-o2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-objects:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'شکل ژاپنیِ «روزنامه» را در جای خالی بگذار.',
      promptJa: '__です。',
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
          label: 'かばん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'مجله است.',
        o3: 'کیف است.',
      },
      feedback: {
        f1Fa: 'نشریهٔ خبری.',
        f2HintFa: 'با し آغاز می‌شود.',
        f3ExplainFa: 'しんぶん = روزنامه.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-objects-o4': {
      id: 'ex-stn-l02-04-vocab-objects-o4',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-objects:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'وسیله‌ای که در هوای بارانی بالای سر می‌گیری را در جای خالی بگذار.',
      promptJa: '__です。',
      options: [
        {
          id: 'o1',
          label: 'かさ',
        },
        {
          id: 'o2',
          label: 'かばん',
        },
        {
          id: 'o3',
          label: 'ざっし',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'کیف است — وسیلهٔ حمل.',
        o3: 'مجله است.',
      },
      feedback: {
        f1Fa: 'کدام وسیله برای باران است؟',
        f2HintFa: 'چیزی که باز می‌کنی و بالای سر می‌گیری.',
        f3ExplainFa: 'かさ = چتر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-objects-o5': {
      id: 'ex-stn-l02-04-vocab-objects-o5',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-objects:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'واژهٔ «عکس» را در جای خالی بگذار.',
      promptJa: '__です。',
      promptJaReading: 'shashin desu',
      options: [
        {
          id: 'o1',
          label: 'しゃしん',
        },
        {
          id: 'o2',
          label: 'しんぶん',
        },
        {
          id: 'o3',
          label: 'ざっし',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'روزنامه است.',
        o3: 'مجله است.',
      },
      feedback: {
        f1Fa: 'به صدای آغازین «شا» توجه کن.',
        f2HintFa: 'این واژه بعداً در مکالمهٔ عکس خانواده هم نقش دارد.',
        f3ExplainFa: 'しゃしん = عکس.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-objects-o6': {
      id: 'ex-stn-l02-04-vocab-objects-o6',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-objects:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا かばん به معنی «چتر» است؟',
      promptJa: '__です。',
      options: [
        {
          id: 'o1',
          label: 'نه — به معنی کیف است',
        },
        {
          id: 'o2',
          label: 'بله، به معنی چتر است',
        },
        {
          id: 'o3',
          label: 'نه — به معنی عکس است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'چتر かさ است.',
        o3: 'عکس しゃしん است.',
      },
      feedback: {
        f1Fa: 'وسیلهٔ حمل وسایل شخصی.',
        f2HintFa: 'جفت گیج‌کننده: かさ/かばん.',
        f3ExplainFa: 'かばん = کیف؛ かさ = چتر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-visit-words-v1': {
      id: 'ex-stn-l02-05-vocab-visit-words-v1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-visit-words:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «فردا» را در جای خالی بگذار.',
      options: [
        {
          id: 'o1',
          label: 'あした',
        },
        {
          id: 'o2',
          label: 'ああ',
        },
        {
          id: 'o3',
          label: 'どうぞ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'واکنش گفتاری است.',
        o3: 'تعارف است.',
      },
      feedback: {
        f1Fa: 'واژهٔ زمانِ این ایستگاه: روزِ بعد از امروز.',
        f2HintFa: 'همان که با کارِ روز بعد آمد.',
        f3ExplainFa: 'あした = فردا.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-visit-words-v2': {
      id: 'ex-stn-l02-05-vocab-visit-words-v2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-visit-words:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واکنش گفتاریِ «آهان!» را در جای خالی بگذار.',
      promptJa: '__、そうですか。',
      options: [
        {
          id: 'o1',
          label: 'ああ',
        },
        {
          id: 'o2',
          label: 'あした',
        },
        {
          id: 'o3',
          label: 'どうぞ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'واژهٔ زمان است.',
        o3: 'تعارف است.',
      },
      feedback: {
        f1Fa: 'این واژه یک واکنش است، نه نام یک شیء.',
        f2HintFa: 'آهنگ صدا معنی دقیق را روشن می‌کند.',
        f3ExplainFa: 'ああ = آه!/آهان! — واکنش به شنیدن یا فهمیدن.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-visit-words-v4': {
      id: 'ex-stn-l02-05-vocab-visit-words-v4',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-visit-words:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'میزبان چیزی را به مهمان تعارف می‌کند. واژهٔ تعارف را در جای خالی بگذار.',
      promptJa: 'おちゃです。__。',
      options: [
        {
          id: 'o1',
          label: 'どうぞ',
        },
        {
          id: 'o2',
          label: 'あした',
        },
        {
          id: 'o3',
          label: 'はいる',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'زمان است — فردا.',
        o3: 'فعلِ وارد شدن است.',
      },
      feedback: {
        f1Fa: 'میزبان در حال دادن چیزی است، نه صحبت دربارهٔ زمان.',
        f2HintFa: 'کلمه‌ای با معنی «بفرمایید».',
        f3ExplainFa: 'どうぞ = بفرمایید — تعارف، دعوت یا دادن نوبت؛ یک هویت واحد (همان واژهٔ داخل فرمول دعوت).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-visit-words-v5': {
      id: 'ex-stn-l02-05-vocab-visit-words-v5',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-visit-words:collocation',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«کارِ فردا» را از تایل‌ها بساز.',
      promptJa: 'あしたの しごと',
      chunks: [
        {
          id: 't0',
          ja: 'あした',
        },
        {
          id: 't1',
          ja: 'の',
        },
        {
          id: 't2',
          ja: 'しごと',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'الگوی اسم ۱ + の + اسم ۲ را به کار ببر.',
        f2HintFa: '«فردا» اول می‌آید و «کار» بعد از پیوند.',
        f3ExplainFa: 'あしたの しごと — همان چیزی که راج برایش مدارک آورده بود.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-visit-words-v6': {
      id: 'ex-stn-l02-05-vocab-visit-words-v6',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-visit-words:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«وارد شدن» کدام واژه است؟',
      options: [
        {
          id: 'o1',
          label: 'はいる',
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
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'فردا است.',
        o3: 'واکنش گفتاری است.',
      },
      feedback: {
        f1Fa: 'یک عملِ حرکت از بیرون به داخل.',
        f2HintFa: 'در مکالمه به شکل はいって دیده شد.',
        f3ExplainFa: 'はいる = وارد شدن.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-06-vocab-drinks-d1': {
      id: 'ex-stn-l02-06-vocab-drinks-d1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-06-vocab-drinks:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «آب» را در جای خالی بگذار.',
      promptJa: '__です。',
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
          label: 'ジュース',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'چای است.',
        o3: 'آب‌میوه است.',
      },
      feedback: {
        f1Fa: 'ساده‌ترین نوشیدنی.',
        f2HintFa: 'با み آغاز می‌شود.',
        f3ExplainFa: 'みず = آب.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-06-vocab-drinks-d2': {
      id: 'ex-stn-l02-06-vocab-drinks-d2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-06-vocab-drinks:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «چای» — رایجِ این درس — را در جای خالی بگذار.',
      promptJa: '__です。',
      options: [
        {
          id: 'o1',
          label: 'おちゃ',
        },
        {
          id: 'o2',
          label: 'こうちゃ',
        },
        {
          id: 'o3',
          label: 'みず',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'چای سیاه است.',
        o3: 'آب است.',
      },
      feedback: {
        f1Fa: 'معمولاً چای سبز در بافت روزمره.',
        f2HintFa: 'با お شروع می‌شود.',
        f3ExplainFa: 'おちゃ = چای (معمولاً چای سبز).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-06-vocab-drinks-d4': {
      id: 'ex-stn-l02-06-vocab-drinks-d4',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-06-vocab-drinks:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «چای سیاه» را در جای خالی بگذار.',
      promptJa: '__です。',
      options: [
        {
          id: 'o1',
          label: 'こうちゃ',
        },
        {
          id: 'o2',
          label: 'おちゃ',
        },
        {
          id: 'o3',
          label: 'みず',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'چای سبز/معمولیِ این درس است.',
        o3: 'آب است.',
      },
      feedback: {
        f1Fa: 'هر دو چای‌اند؛ کدام مشخصاً نوع سیاه را نام می‌برد؟',
        f2HintFa: 'با こう آغاز می‌شود.',
        f3ExplainFa: 'こうちゃ = چای سیاه.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-06-vocab-drinks-d5': {
      id: 'ex-stn-l02-06-vocab-drinks-d5',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-06-vocab-drinks:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'واژهٔ «آب‌میوه» را در جای خالی بگذار.',
      promptJa: '__です。',
      promptJaReading: 'juusu desu',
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
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'آب است.',
        o3: 'چای سیاه است.',
      },
      feedback: {
        f1Fa: 'واژهٔ وام‌گرفته با کاتاکانا.',
        f2HintFa: 'نوشیدنی میوه‌ای.',
        f3ExplainFa: 'ジュース = آب‌میوه/نوشیدنی میوه‌ای.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-06-vocab-drinks-d6': {
      id: 'ex-stn-l02-06-vocab-drinks-d6',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-06-vocab-drinks:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا میزبان در لحظهٔ پذیرایی چای تعارف کرد؟',
      promptJa: '__です。どうぞ。',
      options: [
        {
          id: 'o1',
          label: 'بله — چای بود',
        },
        {
          id: 'o2',
          label: 'نه — روزنامه بود',
        },
        {
          id: 'o3',
          label: 'نه — کیف بود',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'روزنامه نوشیدنی نیست.',
        o3: 'کیف نوشیدنی نیست.',
      },
      feedback: {
        f1Fa: 'میزبان جملهٔ پذیرایی را با نامِ نوشیدنی آغاز می‌کند.',
        f2HintFa: 'نوشیدنیِ آن لحظه چای بود.',
        f3ExplainFa: 'جملهٔ میزبان با نامِ چای آغاز می‌شد.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-07-listen-visit-t2': {
      id: 'ex-stn-l02-07-listen-visit-t2',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-07-listen-visit:sentence',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l9',
      difficulty: 1,
      promptFa: 'عبارت おじゃまします。 به کدام لحظه مربوط است؟',
      promptJa: 'おじゃまします。',
      promptJaReading: 'ojamashimasu',
      audioLineRef: 's-n5-lesson-02-l9',
      options: [
        {
          id: 'o1',
          label: 'مهمان هنگام ورود به خانهٔ دیگری',
        },
        {
          id: 'o2',
          label: 'مهمان پشت در، پیش از پاسخ میزبان',
        },
        {
          id: 'o3',
          label: 'درست پیش از نوشیدن چای',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'آن لحظه با ごめんください است.',
        o3: 'آن لحظه با いただきます است.',
      },
      feedback: {
        f1Fa: 'نوبت قبل چه اتفاقی افتاده بود؟',
        f2HintFa: 'دعوت به ورود پیش از این عبارت آمده بود.',
        f3ExplainFa: 'おじゃまします هنگام ورود مهمان گفته می‌شود.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-07-listen-visit-t4': {
      id: 'ex-stn-l02-07-listen-visit-t4',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-07-listen-visit:inference',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l8',
      difficulty: 1,
      promptFa: 'جملهٔ دعوتِ میزبان را کامل کن — میزبان با این عبارت مهمان را به داخل دعوت می‌کند.',
      promptJa: '__ はいってください。',
      audioLineRef: 's-n5-lesson-02-l8',
      options: [
        {
          id: 'o1',
          label: 'どうぞ',
        },
        {
          id: 'o2',
          label: 'ごめん',
        },
        {
          id: 'o3',
          label: 'いただ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'はいってください。'],
      distractorRationaleFa: {
        o2: 'عبارتِ اعلام حضورِ پشت در است — اینجا ناقص است.',
        o3: 'این قطعه در این فرمول نمی‌آید.',
      },
      feedback: {
        f1Fa: 'فرمول دعوت با واژهٔ تعارف آغاز می‌شود.',
        f2HintFa: 'بعد از آن درخواستِ ورود می‌آید.',
        f3ExplainFa: 'فرمول ثابت: تعارف + درخواست ورود.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-07-listen-visit-t5': {
      id: 'ex-stn-l02-07-listen-visit-t5',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-07-listen-visit:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'میزبان نوشیدنی را تعارف می‌کند — عبارت نوبت ۱۰ را کامل کن.',
      options: [
        {
          id: 'o1',
          label: 'おちゃ',
        },
        {
          id: 'o2',
          label: 'みず',
        },
        {
          id: 'o3',
          label: 'かさ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'آب است — میزبان در پذیرایی چای آورده بود.',
        o3: 'چتر است — نوشیدنی نیست.',
      },
      feedback: {
        f1Fa: 'جملهٔ پذیرایی: نامِ نوشیدنی + تعارف.',
        f2HintFa: 'میزبان چای آورده بود.',
        f3ExplainFa: 'جملهٔ A نام نوشیدنی و تعارف را کنار هم دارد: おちゃです。どうぞ。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-practice-visit-p1': {
      id: 'ex-stn-l02-08-practice-visit-p1',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-08-practice-visit:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'هنوز پشت در هستی و می‌خواهی حضورت را اعلام کنی. عبارت مناسب را در جای خالی بگذار.',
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
          label: 'いただきます。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ادبِ لحظهٔ ورود است.',
        o3: 'پیش از خوردن/نوشیدن است.',
      },
      feedback: {
        f1Fa: 'زمان گفتن عبارت را تشخیص بده.',
        f2HintFa: 'پیش از باز شدن در هستی.',
        f3ExplainFa: 'پشت در: اعلام حضور مهمان.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-practice-visit-p2': {
      id: 'ex-stn-l02-08-practice-visit-p2',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-08-practice-visit:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«مدارکِ کار» را بساز: しごと__ しりょう',
      options: [
        {
          id: 'o1',
          label: 'の',
        },
        {
          id: 'o2',
          label: 'は',
        },
        {
          id: 'o3',
          label: 'か',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ذرهٔ موضوع fm01 است — جای پیوند دو اسم نمی‌نشیند.',
        o3: 'ذرهٔ پرسش fm01 است — پایان جمله می‌آید.',
      },
      feedback: {
        f1Fa: 'رابطهٔ «کارِـ» و «مدارک» با همان نشانهٔ پیوندِ دو اسم ساخته می‌شود.',
        f2HintFa: 'همان نشانهٔ پیوند دو اسم.',
        f3ExplainFa: 'しごとの しりょう.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-practice-visit-p3': {
      id: 'ex-stn-l02-08-practice-visit-p3',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-08-practice-visit:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا かさ وسیلهٔ هوای بارانی است؟',
      promptJa: '__です。',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — かばん است',
        },
        {
          id: 'o3',
          label: 'نه — しんぶん است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'کیف است.',
        o3: 'روزنامه است.',
      },
      feedback: {
        f1Fa: 'وسیلهٔ موردنیاز در هوای بارانی.',
        f2HintFa: 'آن را باز می‌کنی و بالای سر می‌گیری.',
        f3ExplainFa: 'かさ = چتر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-practice-visit-p4': {
      id: 'ex-stn-l02-08-practice-visit-p4',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-08-practice-visit:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا いただきます را پیش از خوردن یا نوشیدنِ چیزی می‌گویند؟',
      promptJa: '__。',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — مال لحظهٔ ورود است',
        },
        {
          id: 'o3',
          label: 'نه — مال پشت در است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'لحظهٔ ورود با おじゃまします است.',
        o3: 'پشت در با ごめんください است.',
      },
      feedback: {
        f1Fa: 'در حال ورود هستی یا قرار است چیزی بخوری/بنوشی؟',
        f2HintFa: 'این عبارت مخصوص لحظهٔ پذیرش خوراکی/نوشیدنی است.',
        f3ExplainFa: 'いただきます — پیش از خوردن یا نوشیدن.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-practice-visit-p5': {
      id: 'ex-stn-l02-08-practice-visit-p5',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-08-practice-visit:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'عبارت ثابت دعوت به ورود را از تایل‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'どうぞ',
        },
        {
          id: 't1',
          ja: 'はいって',
        },
        {
          id: 't2',
          ja: 'ください',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'دعوتِ میزبان از دو قطعه ساخته می‌شود: اول واژهٔ تعارف، بعد فرمولِ درخواستِ ورود.',
        f2HintFa: 'ترتیب تایل‌ها همان ترتیب گفتن است — تعارف هرگز آخر نمی‌آید.',
        f3ExplainFa: 'どうぞ はいってください。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-practice-visit-p6': {
      id: 'ex-stn-l02-08-practice-visit-p6',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-08-practice-visit:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'اگر بخواهی یک نوشیدنی را به مهمان تعارف کنی، واژهٔ مناسب را در جای خالی بگذار.',
      promptJa: 'おちゃです。__。',
      options: [
        {
          id: 'o1',
          label: 'どうぞ',
        },
        {
          id: 'o2',
          label: 'あした',
        },
        {
          id: 'o3',
          label: 'はいる',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'فردا است.',
        o3: 'وارد شدن است.',
      },
      feedback: {
        f1Fa: 'واژهٔ تعارفِ پذیرایی — همان که میزبان هنگام دادن چیزی می‌گوید.',
        f2HintFa: 'واژه‌های دیگر این ایستگاه، زمان و حرکت را نام می‌برند نه تعارف را.',
        f3ExplainFa: 'どうぞ.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-09-transfer-visit-r1': {
      id: 'ex-stn-l02-09-transfer-visit-r1',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-09-transfer-visit:build',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'تو میزبان هستی. مهمان گفت ごめんください。 با تایل‌ها، دعوتش کن.',
      chunks: [
        {
          id: 't0',
          ja: 'どうぞ',
        },
        {
          id: 't1',
          ja: 'はいって',
        },
        {
          id: 't2',
          ja: 'ください',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      chips: [
        {
          id: 'c0',
          ja: 'どうぞ',
        },
        {
          id: 'c1',
          ja: 'はいって',
        },
        {
          id: 'c2',
          ja: 'ください',
        },
        {
          id: 'c3',
          ja: 'いただきます',
        },
      ],
      acceptedChipOrder: ['c0', 'c1', 'c2'],
      feedback: {
        f1Fa: 'از عبارتی با معنی «بفرمایید» شروع کن.',
        f2HintFa: 'دعوت میزبان = تعارف + درخواست ورود؛ همین دو قطعه است.',
        f3ExplainFa: 'どうぞ はいってください。 — دعوت میزبان.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-09-transfer-visit-r2': {
      id: 'ex-stn-l02-09-transfer-visit-r2',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-09-transfer-visit:build',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l9',
      difficulty: 2,
      promptFa: 'میزبان گفته است どうぞ はいってください。 تو مهمان هستی و وارد می‌شوی. پاسخ ورود را از تایل‌ها بساز.',
      promptJa: 'おじゃまします。',
      promptJaReading: 'ojamashimasu',
      audioLineRef: 's-n5-lesson-02-l9',
      chunks: [
        {
          id: 't0',
          ja: 'おじゃま',
        },
        {
          id: 't1',
          ja: 'します',
        },
      ],
      correctOrder: ['t0', 't1'],
      feedback: {
        f1Fa: 'حالا نوبت مهمان است، نه میزبان.',
        f2HintFa: 'عبارت ادبِ ورود به خانهٔ دیگری.',
        f3ExplainFa: 'おじゃまします。 — ادبِ لحظهٔ ورود مهمان.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-09-transfer-visit-r3': {
      id: 'ex-stn-l02-09-transfer-visit-r3',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-09-transfer-visit:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'تو مهمان هستی و در حال ورود به خانهٔ دوستی. کدام رفتار با این لحظه هم‌خوان است؟',
      options: [
        {
          id: 'o1',
          label: 'گفتن おじゃまします هنگام ورود',
        },
        {
          id: 'o2',
          label: 'گفتن どうぞ はいってください به میزبان',
        },
        {
          id: 'o3',
          label: 'گفتن ごめんください داخل اتاق',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این دعوتِ میزبان است.',
        o3: 'اعلام حضور مال پشت در است.',
      },
      feedback: {
        f1Fa: 'چه کسی مال این لحظه است: مهمان یا میزبان؟',
        f2HintFa: 'لحظهٔ ورود مهمان است.',
        f3ExplainFa: 'هنگام ورود می‌گویی おじゃまします。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-10-reconnect-b2': {
      id: 'ex-stn-l02-10-reconnect-b2',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-10-reconnect:gist',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'موضوع اصلی بخش دوم گفت‌وگو چیست؟',
      options: [
        {
          id: 'o1',
          label: 'دربارهٔ افراد یک عکس خانوادگی صحبت می‌کنند.',
        },
        {
          id: 'o2',
          label: 'دربارهٔ خرید چتر بحث می‌کنند.',
        },
        {
          id: 'o3',
          label: 'دربارهٔ درس فردا در شرکت تصمیم می‌گیرند.',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'چتری در این صحنه در کار نیست.',
        o3: 'بخش دوم گفت‌وگو دربارهٔ عکس و خانواده است.',
      },
      feedback: {
        f1Fa: 'کدام شیء/موضوع در آغاز صحنه دیده می‌شود؟',
        f2HintFa: 'راج دربارهٔ افرادی که در یک تصویر هستند سؤال می‌کند.',
        f3ExplainFa: 'صحنه دربارهٔ عکس خانواده است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-10-reconnect-b3': {
      id: 'ex-stn-l02-10-reconnect-b3',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-10-reconnect:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'در پایان این بخش، دو نفر در نهایت دربارهٔ چه چیزی از یکدیگر سؤال می‌پرسند؟',
      options: [
        {
          id: 'o1',
          label: 'تعداد اعضای خانواده',
        },
        {
          id: 'o2',
          label: 'ساعت ورود به شرکت',
        },
        {
          id: 'o3',
          label: 'قیمت نوشیدنی',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ساعتی در مکالمه نیست.',
        o3: 'قیمت و خرید در صحنه نیست.',
      },
      feedback: {
        f1Fa: 'به سؤال نزدیک پایان صحنه توجه کن.',
        f2HintFa: 'اینجا فقط فهم کلی را می‌سنجیم.',
        f3ExplainFa: 'آن‌ها تعداد اعضای خانواده را می‌پرسند و پاسخ می‌دهند (نوبت‌های ۱۵ تا ۱۷).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-dem-grid-a1': {
      id: 'ex-stn-l02-11-vocab-dem-grid-a1',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-dem-grid:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'برای اشارهٔ «آن + اسم» (چیزی دور از هر دو نفر)، جای خالی را کامل کن: __ かさ',
      promptJa: '__ かさ',
      options: [
        {
          id: 'o1',
          label: 'あの',
        },
        {
          id: 'o2',
          label: 'この',
        },
        {
          id: 'o3',
          label: 'その',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'かさ'],
      distractorRationaleFa: {
        o2: 'مربوط به چیزِ نزدیک گوینده است.',
        o3: 'مربوط به چیزِ نزدیک شنونده است.',
      },
      feedback: {
        f1Fa: 'فاصلهٔ مرجع را از دید گوینده بسنج.',
        f2HintFa: 'دور از هر دو نفر، ردیف あ.',
        f3ExplainFa: 'あの かさ — «آن چتر» (دور از هر دو)؛ شکل وصفی + اسم.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-dem-grid-a2': {
      id: 'ex-stn-l02-11-vocab-dem-grid-a2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-dem-grid:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'برای اشارهٔ مستقل به «آن — نزدیکِ شنونده»، ضمیر را در جای خالی بگذار: __',
      promptJa: '__ は やまださんのです。',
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
          label: 'どの',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'は', 'やまださんのです。'],
      distractorRationaleFa: {
        o2: '«این»ِ نزدیک گوینده است.',
        o3: 'ردیف همراه اسم است — پرسشِ «کدام + اسم».',
      },
      feedback: {
        f1Fa: 'بعد از این شکل، اسم نمی‌آید؛ خودش جای اسم می‌نشیند.',
        f2HintFa: 'نزدیک شنونده = ردیف そ.',
        f3ExplainFa: 'それ — ضمیر مستقلِ «آن، نزدیک شنونده».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-dem-grid-g2': {
      id: 'ex-stn-l02-11-vocab-dem-grid-g2',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-dem-grid:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام جفت هر دو در ردیف «مستقل» قرار دارند؟',
      options: [
        {
          id: 'o1',
          label: 'この / その',
        },
        {
          id: 'o2',
          label: 'これ / それ',
        },
        {
          id: 'o3',
          label: 'どの / あの',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'ردیف وصفی‌اند — اسم می‌خواهند.',
        o3: 'هر دو وصفی‌اند.',
      },
      feedback: {
        f1Fa: 'به شکل واژه نگاه کن، نه فقط معنی فارسی.',
        f2HintFa: 'شکل‌های 〜の پیش از اسم می‌آیند.',
        f3ExplainFa: 'これ و それ هر دو مستقل‌اند.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-dem-grid-g4': {
      id: 'ex-stn-l02-11-vocab-dem-grid-g4',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-dem-grid:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«این چتر» را بساز: __ かさ',
      options: [
        {
          id: 'o1',
          label: 'この',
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
      distractorRationaleFa: {
        o2: 'بعد از آن اسم آمده — ضمیر مستقل نیست.',
        o3: 'ردیف مستقل و «آن نزدیک شنونده» است.',
      },
      feedback: {
        f1Fa: 'بعد از جای خالی اسم آمده است.',
        f2HintFa: 'شکل وصفیِ ردیف «نزدیک گوینده».',
        f3ExplainFa: 'この かさ = این چتر — شکل وصفی + اسم.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-dem-grid-g5': {
      id: 'ex-stn-l02-11-vocab-dem-grid-g5',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-dem-grid:exit',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا これ و それ هر دو در ردیف «مستقل» قرار دارند؟',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — این دو شکل همراه اسم‌اند',
        },
        {
          id: 'o3',
          label: 'نه — これ مستقل است اما それ وصفی است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'همراهِ اسم‌ بودن مربوط به ردیف この/その است.',
        o3: 'それ هم مستقل است — این گزینه دربارهٔ آن اشتباه می‌گوید.',
      },
      feedback: {
        f1Fa: 'به انتهای شکل‌ها توجه کن.',
        f2HintFa: 'شکل‌های 〜れ بدون اسم بعد از خود می‌نشینند.',
        f3ExplainFa: 'この/その/あの/どの همراه اسم‌اند؛ これ/それ/あれ/どれ مستقل.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-12-vocab-person-h1': {
      id: 'ex-stn-l02-12-vocab-person-h1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-12-vocab-person:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا だれ پرسشِ «چند نفر؟» است؟',
      options: [
        {
          id: 'o1',
          label: 'نه — پرسش «چه کسی؟» است',
        },
        {
          id: 'o2',
          label: 'بله، درست است',
        },
        {
          id: 'o3',
          label: 'نه — پرسش «کدام شیء؟» است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'چند نفر なんにん است.',
        o3: 'کدام شیء どれ است.',
      },
      feedback: {
        f1Fa: 'آیا دربارهٔ یک شخص سؤال می‌کنی؟',
        f2HintFa: 'معادل پرسشیِ «چه کسی».',
        f3ExplainFa: 'だれ = چه کسی؟ — پرسش هویت یک شخص.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-12-vocab-person-h3': {
      id: 'ex-stn-l02-12-vocab-person-h3',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-12-vocab-person:register',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'شکلِ مؤدبانه‌ترِ «چه کسی» از فصل قبل را در جای خالی بگذار.',
      promptJa: 'あのかたは __ですか。',
      options: [
        {
          id: 'o1',
          label: 'どなた',
        },
        {
          id: 'o2',
          label: 'だれ',
        },
        {
          id: 'o3',
          label: 'ひと',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['あのかたは', null],
      distractorRationaleFa: {
        o2: 'خنثی و مستقیم‌تر است.',
        o3: 'اسمِ «شخص» است، نه پرسش.',
      },
      feedback: {
        f1Fa: 'این واژه در پرسشِ مؤدبانهٔ fm01 دربارهٔ شخص سوم می‌آید: あのかたは…',
        f2HintFa: 'گزینه‌ای که از قبل احترام‌آمیز شناخته‌ای.',
        f3ExplainFa: 'どなた مؤدبانه‌تر از だれ است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-12-vocab-person-h4': {
      id: 'ex-stn-l02-12-vocab-person-h4',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-12-vocab-person:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«چه کسی است؟» را کامل کن: __ ですか。',
      options: [
        {
          id: 'o1',
          label: 'だれ',
        },
        {
          id: 'o2',
          label: 'ひと',
        },
        {
          id: 'o3',
          label: 'わたし',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'اسم «شخص» است — پرسش نمی‌سازد.',
        o3: 'ضمیر «من» است.',
      },
      feedback: {
        f1Fa: 'جمله سؤال است یا معرفی؟',
        f2HintFa: 'پرسش هویت با واژه‌ای ساخته می‌شود که «چه کسی» را می‌رساند.',
        f3ExplainFa: 'だれですか。 — پرسش هویت با だれ ساخته می‌شود.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-13-grammar-kono-k3': {
      id: 'ex-stn-l02-13-grammar-kono-k3',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-13-grammar-kono:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در تصویر، کیف در دست گوینده برجسته است. اشاره‌گر درست را در جای خالی بگذار.',
      options: [
        {
          id: 'o1',
          label: 'この',
        },
        {
          id: 'o2',
          label: 'その',
        },
        {
          id: 'o3',
          label: 'あの',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'مرجع نزدیک شنونده است.',
        o3: 'مرجع دور از هر دو است.',
      },
      feedback: {
        f1Fa: 'چه کسی کیف را در دست دارد؟',
        f2HintFa: 'وقتی شیء نزدیک گوینده است از شکل こ.',
        f3ExplainFa: 'مرجع نزدیک گوینده: ردیف こ.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-13-grammar-kono-k4': {
      id: 'ex-stn-l02-13-grammar-kono-k4',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-13-grammar-kono:examples',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l11',
      difficulty: 2,
      promptFa: 'چتر در دست شنونده است: __ かさは わたしの かさです。',
      promptJa: '__ かさは わたしの かさです。',
      promptJaReading: 'sono kasa wa watashino kasa desu',
      audioLineRef: 's-n5-lesson-02-l11',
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
        o2: 'مرجع نزدیک گوینده است.',
        o3: 'مرجع دور از هر دو است.',
      },
      feedback: {
        f1Fa: 'نقطهٔ دید را از سمت گوینده در نظر بگیر.',
        f2HintFa: 'چتر در دست طرف مقابل است.',
        f3ExplainFa: 'その かさ — مرجع نزدیک شنونده.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-13-grammar-kono-k5': {
      id: 'ex-stn-l02-13-grammar-kono-k5',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-13-grammar-kono:contrast',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا これ و その هر دو در ردیف «مستقل» قرار دارند؟',
      options: [
        {
          id: 'o1',
          label: 'نه — この و その همراه اسم‌اند',
        },
        {
          id: 'o2',
          label: 'بله، درست است',
        },
        {
          id: 'o3',
          label: 'نه — これ وصفی است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'これ مستقل است اما その وصفی است — جفت هم‌ردیف نیستند.',
        o3: 'これ مستقل است، نه وصفی — این گزینه جملهٔ درستی دارد اما پاسخ ناقص است.',
      },
      feedback: {
        f1Fa: 'به شکل واژه نگاه کن، نه فقط معنی فارسی.',
        f2HintFa: 'شکل‌های 〜の پیش از اسم می‌آیند.',
        f3ExplainFa: 'この/その/あの/どの همراه اسم‌اند.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-13-grammar-kono-k6': {
      id: 'ex-stn-l02-13-grammar-kono-k6',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-13-grammar-kono:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«کدام مجله؟» را کامل کن: __ ざっし',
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
          label: 'これ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'شکل مستقل است — اسم بعد از آن نمی‌آید.',
        o3: 'ضمیر مستقلِ این است.',
      },
      feedback: {
        f1Fa: 'بعد از جای خالی یک اسم آمده است.',
        f2HintFa: 'شکل پرسشیِ ردیف همراه اسم.',
        f3ExplainFa: 'どの ざっし — ざっし اسم است؛ شکل پرسشیِ همراه اسم どの است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-14-grammar-kore-m3': {
      id: 'ex-stn-l02-14-grammar-kore-m3',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-14-grammar-kore:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'برای اشارهٔ مستقل به آب نزدیک گوینده، ضمیر درست را در جای خالی بگذار.',
      promptJa: '__は わたしの みずです。',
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
          label: 'あの',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'わたしの', 'みずです。'],
      distractorRationaleFa: {
        o2: 'بعد از آن اسم نمی‌آید — اینجا اسم جداگانه نیست.',
        o3: 'وصفی و برای دور از هر دو.',
      },
      feedback: {
        f1Fa: 'بعد از واژه اسم می‌آید یا نه؟',
        f2HintFa: 'این سؤال به شکل مستقل نیاز دارد.',
        f3ExplainFa: 'これ — ضمیر مستقل.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-14-grammar-kore-m4': {
      id: 'ex-stn-l02-14-grammar-kore-m4',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-14-grammar-kore:examples',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کتاب در دست شنونده است. برای اشارهٔ مستقل به آن، ضمیر را در جای خالی بگذار.',
      promptJa: '__は やまださんのです。',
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
          label: 'あれ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'やまださんのです。'],
      distractorRationaleFa: {
        o2: 'مرجع نزدیک گوینده است.',
        o3: 'مرجع دور از هر دو است.',
      },
      feedback: {
        f1Fa: 'از دید گوینده، کتاب دست چه کسی است؟',
        f2HintFa: 'نزدیک شنونده = ردیف そ.',
        f3ExplainFa: 'それ.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-14-grammar-kore-m5': {
      id: 'ex-stn-l02-14-grammar-kore-m5',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-14-grammar-kore:contrast',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا どの بدون اسم بعد از خود، شکل پرسشِ مستقل «کدام‌یک؟» است؟',
      promptJa: '__ ですか。',
      promptJaReading: 'dore desuka',
      options: [
        {
          id: 'o1',
          label: 'نه — شکل مستقلِ پرسشی یکی دیگر است',
        },
        {
          id: 'o2',
          label: 'بله، درست است',
        },
        {
          id: 'o3',
          label: 'نه — どの همیشه با اسم می‌آید و پرسش هم نیست',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'どの وصفی است و اسم می‌خواهد.',
        o3: 'درست است که با اسم می‌آید، اما پرسشی هم هست — پاسخ ناقص.',
      },
      feedback: {
        f1Fa: 'بعد از جای خالی اسم آمده یا نه؟',
        f2HintFa: 'اگر اسم نیست، شکل مستقل.',
        f3ExplainFa: 'شکل پرسشیِ مستقل، ردیف れ است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-14-grammar-kore-m6': {
      id: 'ex-stn-l02-14-grammar-kore-m6',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-14-grammar-kore:build',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l5',
      difficulty: 2,
      promptFa: '«مالِ چه کسی» را کامل کن: これは __ みずですか。',
      promptJa: 'これは __ みずですか。',
      promptJaReading: 'kore wa darelno mizu desuka',
      audioLineRef: 's-n5-lesson-02-l5',
      options: [
        {
          id: 'o1',
          label: 'だれの',
        },
        {
          id: 'o2',
          label: 'どの',
        },
        {
          id: 'o3',
          label: 'それ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['これは', null, 'みずですか。'],
      distractorRationaleFa: {
        o2: 'پرسش انتخاب «کدام + اسم» است، نه مالک.',
        o3: 'ضمیر اشاره است — پرسش نمی‌سازد.',
      },
      feedback: {
        f1Fa: 'می‌خواهی مالک را بدانی یا از میان چند آب انتخاب کنی؟',
        f2HintFa: 'برای مالک از だれ＋の.',
        f3ExplainFa: 'これは だれの みずですか。 — پرسش مالک با だれの.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-14-grammar-kore-m7': {
      id: 'ex-stn-l02-14-grammar-kore-m7',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-14-grammar-kore:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'گروهِ اسمیِ «این چتر» را از تایل‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'この',
        },
        {
          id: 't1',
          ja: 'かさ',
        },
      ],
      correctOrder: ['t0', 't1'],
      chips: [
        {
          id: 'c0',
          ja: 'この',
        },
        {
          id: 'c1',
          ja: 'かさ',
        },
        {
          id: 'c2',
          ja: 'これ',
        },
      ],
      acceptedChipOrder: ['c0', 'c1'],
      feedback: {
        f1Fa: 'بعد از اشاره‌گرِ وصفی، اسم می‌آید.',
        f2HintFa: 'ضمایر مستقل به‌تنهایی می‌نشینند.',
        f3ExplainFa: 'この かさ — وصفی + اسم؛ これ かさ غلط است اما これは かさです جملهٔ درست دیگری است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15-grammar-ne-n4': {
      id: 'ex-stn-l02-15-grammar-ne-n4',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-15-grammar-ne:examples',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'دوستت چتری را نشان می‌دهد و تو می‌بینی همان چترِ اوست؛ می‌خواهی با لحن نرم تأیید کنی. کدام جمله مناسب است؟',
      options: [
        {
          id: 'o1',
          label: 'その かさは わたしの かさですか。',
        },
        {
          id: 'o2',
          label: 'その かさは わたしの かさですね。',
        },
        {
          id: 'o3',
          label: 'その かさの わたしです。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'سؤال واقعی می‌پرسد — اطلاعاتی که نمی‌داری.',
        o3: 'ترتیب و رابطهٔ اسم‌ها را خراب می‌کند.',
      },
      feedback: {
        f1Fa: 'آیا می‌خواهی فقط اطلاعات بگیری یا گفته‌ات را با تأیید مخاطب همراه کنی؟',
        f2HintFa: 'برای تأیید نرم، جمله را با ね تمام کن.',
        f3ExplainFa: 'その かさは わたしの かさですね。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15-grammar-ne-n5': {
      id: 'ex-stn-l02-15-grammar-ne-n5',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-15-grammar-ne:contrast',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'پایان مناسب برای پرسش اطلاعاتی را در جای خالی بگذار.',
      promptJa: 'これは みず__。',
      options: [
        {
          id: 'o1',
          label: 'ですか',
        },
        {
          id: 'o2',
          label: 'ですね',
        },
        {
          id: 'o3',
          label: 'の',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['これは', null],
      distractorRationaleFa: {
        o2: 'تأیید/همدلی می‌خواهد، نه اطلاعات.',
        o3: 'پیوند اسم است و پایان جمله نیست.',
      },
      feedback: {
        f1Fa: 'آیا جواب را می‌دانی یا واقعاً سؤال می‌پرسی؟',
        f2HintFa: 'برای درخواست اطلاعات از فرم پرسشی.',
        f3ExplainFa:
          'ですか پرسش اطلاعاتی است؛ ですね معمولاً تأیید/همدلی می‌خواهد (これは みずですか = سؤال؛ これは みずですね = «این آب است، نه؟»).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15-grammar-ne-n6': {
      id: 'ex-stn-l02-15-grammar-ne-n6',
      type: 'cloze',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-15-grammar-ne:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جملهٔ あの ざっしです。 را به جمله‌ای تبدیل کن که تأیید مخاطب را می‌خواهد.',
      promptJa: 'あの ざっしです__。',
      promptJaReading: 'ano zasshi desu ne',
      options: [
        {
          id: 'o1',
          label: 'ね',
        },
        {
          id: 'o2',
          label: 'か',
        },
        {
          id: 'o3',
          label: 'の',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['あの', null],
      distractorRationaleFa: {
        o2: 'پرسش اطلاعاتی می‌سازد.',
        o3: 'پیوند اسم است.',
      },
      feedback: {
        f1Fa: 'ساختار جمله را تغییر نده؛ فقط کارکرد پایانی را اضافه کن.',
        f2HintFa: 'ذرهٔ هدف در انتهای جمله می‌آید.',
        f3ExplainFa: 'です + ね → ですね: あの ざっしですね。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15-grammar-ne-n7': {
      id: 'ex-stn-l02-15-grammar-ne-n7',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-15-grammar-ne:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا そうですか واکنشِ دریافت و فهمِ یک خبرِ تازه است؟',
      promptJa: '__。',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — عبارت اعلام حضور پشت در است',
        },
        {
          id: 'o3',
          label: 'نه — ادبِ لحظهٔ ورود است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'اعلام حضور با ごめんください است.',
        o3: 'ادبِ ورود با おじゃまします است.',
      },
      feedback: {
        f1Fa: 'به دنبال واکنش در گفت‌وگو باش، نه عبارت ورود.',
        f2HintFa: 'این عبارت از fm01 «آهان، این‌طور است» را می‌رساند.',
        f3ExplainFa: 'そうですか = «آهان، این‌طور است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-family-own-f2': {
      id: 'ex-stn-l02-16-vocab-family-own-f2',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-family-own:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'はは یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'مادرم — واژهٔ خانوادهٔ خودم',
        },
        {
          id: 'o2',
          label: 'مادرِ شخص دیگر — محترمانه',
        },
        {
          id: 'o3',
          label: 'پدرم',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'صورت محترمانه おかあさん است که در ایستگاه بعد می‌آید.',
        o3: 'ちち است.',
      },
      feedback: {
        f1Fa: 'اول نسبت خانوادگی را مشخص کن؛ بعد به «خودم یا دیگری» توجه کن.',
        f2HintFa: 'در گفت‌وگو با دیگران دربارهٔ مادر خودت.',
        f3ExplainFa: 'はは = مادرِ خودم.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-family-own-f3': {
      id: 'ex-stn-l02-16-vocab-family-own-f3',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-family-own:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'ちち یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'پدرم — واژهٔ خانوادهٔ خودم',
        },
        {
          id: 'o2',
          label: 'پدرِ شخص دیگر',
        },
        {
          id: 'o3',
          label: 'برادر بزرگ‌ترم',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'صورت محترمانه おとうさん است.',
        o3: 'あに است.',
      },
      feedback: {
        f1Fa: 'دربارهٔ پدرِ خودت به دیگران می‌گویی.',
        f2HintFa: 'همان خانوادهٔ چهار نفرهٔ گفت‌وگو: پدر، مادر، برادر بزرگ‌تر و خودِ گوینده.',
        f3ExplainFa: 'ちち = پدرِ خودم.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-family-own-f5': {
      id: 'ex-stn-l02-16-vocab-family-own-f5',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-family-own:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'برادرِ بزرگ‌تر از خودت را در جای خالی بگذار.',
      promptJa: 'この ひとは わたしの __です。',
      options: [
        {
          id: 'o1',
          label: 'あに',
        },
        {
          id: 'o2',
          label: 'おとうと',
        },
        {
          id: 'o3',
          label: 'つま',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['この', 'ひとは', 'わたしの', null],
      distractorRationaleFa: {
        o2: 'برادر کوچک‌تر است.',
        o3: 'همسرِ زنِ خود گوینده است.',
      },
      feedback: {
        f1Fa: 'سن برادر را نسبت به خودت بسنج.',
        f2HintFa: 'واژهٔ «بزرگ‌تر» با あ آغاز می‌شود.',
        f3ExplainFa: 'あに = برادر بزرگ‌ترِ خودم.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-family-own-f6': {
      id: 'ex-stn-l02-16-vocab-family-own-f6',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-family-own:register',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«مادرِ من» را کامل کن: わたし__ はは',
      promptJa: 'わたし __ はは',
      promptJaReading: 'watashino haha',
      options: [
        {
          id: 'o1',
          label: 'の',
        },
        {
          id: 'o2',
          label: 'ね',
        },
        {
          id: 'o3',
          label: 'どれ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['わたし', null, 'はは'],
      distractorRationaleFa: {
        o2: 'ذرهٔ تأییدِ پایانی است.',
        o3: 'پرسش مستقلِ کدام‌یک است.',
      },
      feedback: {
        f1Fa: 'پیوند مالکیت با همان نشانه‌ای ساخته می‌شود که «شرکتِ من» را می‌سازد.',
        f2HintFa: 'همان نشانهٔ پیوند دو اسم.',
        f3ExplainFa: 'わたしの はは.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-family-own-f7': {
      id: 'ex-stn-l02-16-vocab-family-own-f7',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-family-own:build',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l16',
      difficulty: 2,
      promptFa: 'آیا برای «این شخص پدرِ من است» واژهٔ ちچی درست است؟',
      promptJa: 'この ひとは わたしの __ です。',
      promptJaReading: 'konohitowa watashino chichi desu',
      audioLineRef: 's-n5-lesson-02-l16',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — برادر کوچک‌تر است',
        },
        {
          id: 'o3',
          label: 'نه — همسر است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'おとうと است.',
        o3: 'つま است.',
      },
      feedback: {
        f1Fa: 'دربارهٔ خانوادهٔ خودت حرف می‌زنی، نه شخص دیگر.',
        f2HintFa: 'واژهٔ پدرِ خودم با ち آغاز می‌شود.',
        f3ExplainFa: 'پدرِ خودِ گوینده.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-family-own-f8': {
      id: 'ex-stn-l02-16-vocab-family-own-f8',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-family-own:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا つま واژهٔ «همسرِ زنِ خودِ گوینده» است؟',
      promptJa: 'わたしと __の ふたりです。',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — همسرِ شخص دیگر است',
        },
        {
          id: 'o3',
          label: 'نه — برادر بزرگ‌تر است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'همسرِ دیگری おくさん است.',
        o3: 'برادر بزرگ‌تر あに است.',
      },
      feedback: {
        f1Fa: 'واژهٔ فروستانانهٔ همسرِ زنِ خود گوینده.',
        f2HintFa: 'جملهٔ پایانی مکالمه: わたしと つまの ふたりです。',
        f3ExplainFa: 'つま = همسرم (زن).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-17-vocab-family-polite-q2': {
      id: 'ex-stn-l02-17-vocab-family-polite-q2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-17-vocab-family-polite:situation',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l13',
      difficulty: 1,
      promptFa: '«این شخص برادر کوچک‌ترِ شماست؟» را کامل کن: この ひとは __ ですか。',
      promptJa: 'この ひとは __ ですか。',
      promptJaReading: 'konohitowa otootosan desuka',
      audioLineRef: 's-n5-lesson-02-l13',
      options: [
        {
          id: 'o1',
          label: 'おとうとさん',
        },
        {
          id: 'o2',
          label: 'おとうと',
        },
        {
          id: 'o3',
          label: 'ちち',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['この', 'ひとは', null, 'ですか。'],
      distractorRationaleFa: {
        o2: 'برادر کوچک‌ترِ خودِ گوینده است — دربارهٔ خانوادهٔ خودت می‌آید.',
        o3: 'پدرِ خود گوینده است.',
      },
      feedback: {
        f1Fa: 'دربارهٔ خانوادهٔ چه کسی حرف می‌زنی؟',
        f2HintFa: 'این برادر، متعلق به شخص دیگر است.',
        f3ExplainFa: 'おとうとさん — صورت محترمانهٔ برادر کوچک‌ترِ دیگری.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-17-vocab-family-polite-q4': {
      id: 'ex-stn-l02-17-vocab-family-polite-q4',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-17-vocab-family-polite:register',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا きれい در جملهٔ おかあさんですか、きれいですね یعنی «فردا»؟',
      options: [
        {
          id: 'o1',
          label: 'نه — یعنی «زیبا»',
        },
        {
          id: 'o2',
          label: 'بله، درست است',
        },
        {
          id: 'o3',
          label: 'نه — یعنی «شرکت»',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'فردا あした است.',
        o3: 'شرکت かいしゃ است.',
      },
      feedback: {
        f1Fa: 'به موقعیت عکس خانواده و تعریف‌کردن توجه کن.',
        f2HintFa: 'این صفت در این بافت توصیفِ ظاهر است.',
        f3ExplainFa: 'きれい = زیبا (در این بافت).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-17-vocab-family-polite-q5': {
      id: 'ex-stn-l02-17-vocab-family-polite-q5',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-17-vocab-family-polite:exit',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ محترمانهٔ «مادرِ دوستت» را در جای خالی بگذار.',
      promptJa: 'この ひとは __です。',
      options: [
        {
          id: 'o1',
          label: 'おかあさん',
        },
        {
          id: 'o2',
          label: 'はは',
        },
        {
          id: 'o3',
          label: 'ちち',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['この', 'ひとは', null],
      distractorRationaleFa: {
        o2: 'مادرِ خودِ گوینده است.',
        o3: 'پدرِ خودِ گوینده است.',
      },
      feedback: {
        f1Fa: 'مادرِ خانوادهٔ خودت یا خانوادهٔ دیگری؟',
        f2HintFa: 'صورت محترمانه برای خانوادهٔ دیگری.',
        f3ExplainFa: 'おかあさん = مادرِ شخص دیگر — محترمانه.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-18-vocab-family-aggregate-j2': {
      id: 'ex-stn-l02-18-vocab-family-aggregate-j2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-18-vocab-family-aggregate:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا 家族（かぞく）یعنی «و (در فهرست‌سازی)»؟',
      options: [
        {
          id: 'o1',
          label: 'نه — یعنی «خانواده»',
        },
        {
          id: 'o2',
          label: 'بله، درست است',
        },
        {
          id: 'o3',
          label: 'نه — یعنی «همه/در مجموع»',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ذرهٔ پیوند と است.',
        o3: 'همه ぜんぶ است.',
      },
      feedback: {
        f1Fa: 'کدام واژه گروهِ افراد را نام می‌برد؟',
        f2HintFa: 'خودِ گروه خانوادگی.',
        f3ExplainFa: 'かぞく = خانواده.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-18-vocab-family-aggregate-j3': {
      id: 'ex-stn-l02-18-vocab-family-aggregate-j3',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-18-vocab-family-aggregate:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه معنی «همه / در مجموع» می‌دهد؟',
      options: [
        {
          id: 'o1',
          label: 'ぜんぶ',
        },
        {
          id: 'o2',
          label: 'と',
        },
        {
          id: 'o3',
          label: 'かぞく',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'پیوندِ فهرست است.',
        o3: 'خودِ گروه خانواده است.',
      },
      feedback: {
        f1Fa: 'واژه‌ای که به کل مجموعه اشاره می‌کند.',
        f2HintFa: '«همه» را با «و» اشتباه نگیر.',
        f3ExplainFa: 'ぜんぶ = همه/در مجموع (ترکیبِ آماده: ぜんぶで).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-18-vocab-family-aggregate-j5': {
      id: 'ex-stn-l02-18-vocab-family-aggregate-j5',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-18-vocab-family-aggregate:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«پدر و مادر» را بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'ちち',
        },
        {
          id: 't1',
          ja: 'と',
        },
        {
          id: 't2',
          ja: 'はは',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'نشانهٔ «و» میان دو اسم قرار می‌گیرد.',
        f2HintFa: 'ترتیب فارسیِ «پدر و مادر» راهنمای چینش ژاپنی است: اول پدر، بعد پیوند، بعد مادر.',
        f3ExplainFa: 'ちちと はは — と دو اسم را به هم وصل می‌کند.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-18-vocab-family-aggregate-j6': {
      id: 'ex-stn-l02-18-vocab-family-aggregate-j6',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-18-vocab-family-aggregate:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'فهرست «پدر، مادر و من» را بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'ちち',
        },
        {
          id: 't1',
          ja: 'はは',
        },
        {
          id: 't2',
          ja: 'と',
        },
        {
          id: 't3',
          ja: 'わたし',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'دو اسم اول را با مکث جدا کن و と را پیش از اسم آخر بیاور.',
        f2HintFa: 'عضو آخر این فهرست «من» است.',
        f3ExplainFa: 'ちち、ははと わたし — الگوی جزوه.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-19-listen-family-y2': {
      id: 'ex-stn-l02-19-listen-family-y2',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-19-listen-family:sentence',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در کدام واژه، کشیدگی あ در نوشتار دیده می‌شود؟',
      options: [
        {
          id: 'o1',
          label: 'はは',
        },
        {
          id: 'o2',
          label: 'おかあさん',
        },
        {
          id: 'o3',
          label: 'あに',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'دو مورای کوتاه است.',
        o3: 'واکهٔ کشیده ندارد.',
      },
      feedback: {
        f1Fa: 'به توالی کانا نگاه کن؛ دو نشانهٔ واکه‌ای کنار هم آمده‌اند؟',
        f2HintFa: 'بخش かあ را بررسی کن.',
        f3ExplainFa: 'おかあさん — توالی かあ واکهٔ بلند را نشان می‌دهد.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-19-listen-family-y4': {
      id: 'ex-stn-l02-19-listen-family-y4',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-19-listen-family:inference',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه در نوشتار بخش にい دارد؟',
      options: [
        {
          id: 'o1',
          label: 'あに',
        },
        {
          id: 'o2',
          label: 'おにいさん',
        },
        {
          id: 'o3',
          label: 'はは',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'برادر بزرگ‌ترِ خودت است — بدون کشیدگی.',
        o3: 'مادرِ خودت است.',
      },
      feedback: {
        f1Fa: 'به دو کانای متوالی در بخش میانی نگاه کن.',
        f2HintFa: 'شکل محترمانهٔ برادر بزرگ‌ترِ دیگری.',
        f3ExplainFa: 'おにいさん.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-19-listen-family-y5': {
      id: 'ex-stn-l02-19-listen-family-y5',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-19-listen-family:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'واژهٔ «مادرِ شخص دیگر» را با واکهٔ کشیدهٔ درست کامل کن.',
      options: [
        {
          id: 'o1',
          label: 'おかあさん',
        },
        {
          id: 'o2',
          label: 'おかさん',
        },
        {
          id: 'o3',
          label: 'はは',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'واکهٔ کشیده را جا انداخته — شکل ناقص.',
        o3: 'مادرِ خودم است — فروستانانه.',
      },
      feedback: {
        f1Fa: 'بخش میانی واژه دو کانای واکه‌ای دارد: か＋あ.',
        f2HintFa: 'صورت محترمانه با کشیدگی کامل.',
        f3ExplainFa: 'おかあさん — با かあ کشیده.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-x2': {
      id: 'ex-stn-l02-20-vocab-numbers-x2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'خوانش پایهٔ ۷ را در جای خالی بگذار.',
      promptJa: '7 = __',
      options: [
        {
          id: 'o1',
          label: 'なな',
        },
        {
          id: 'o2',
          label: 'しち',
        },
        {
          id: 'o3',
          label: 'く',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['7', '=', null],
      distractorRationaleFa: {
        o2: 'خوانش جایگزین در بعضی ترکیب‌های ثابت است.',
        o3: 'خوانش جایگزینِ عدد ۹ است.',
      },
      feedback: {
        f1Fa: 'به جدول ۰ تا ۱۰ نگاه کن.',
        f2HintFa: 'خوانش پایه با な آغاز می‌شود.',
        f3ExplainFa: '۷ = なな (پایه)؛ しち در ترکیب‌های ثابت و く مربوط به ۹.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-x4': {
      id: 'ex-stn-l02-20-vocab-numbers-x4',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:register',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا し خوانشِ پایهٔ عدد ۴ در جدول این فصل است؟',
      promptJa: '4 = __',
      options: [
        {
          id: 'o1',
          label: 'نه — پایه よん است؛ し در ترکیب‌های ثابت است',
        },
        {
          id: 'o2',
          label: 'بله — し خوانش پایه است',
        },
        {
          id: 'o3',
          label: 'نه — پایه しち است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'خوانش پایهٔ ۴ در این فصل よん است.',
        o3: 'しち مربوط به ۷ است، نه ۴.',
      },
      feedback: {
        f1Fa: 'خوانشِ پایهٔ چهار همان است که جدولِ عددی آموخت.',
        f2HintFa: 'خوانش‌های جایگزین فقط در ترکیب‌های ثابتِ جزوه می‌آیند.',
        f3ExplainFa: '۴ = よん (پایه)؛ し و しち در ترکیب‌های ثابت.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-x5': {
      id: 'ex-stn-l02-20-vocab-numbers-x5',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:build',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'خوانش عدد ۱۰ را در جای خالی بگذار.',
      promptJa: '__です。',
      promptJaReading: 'juu desu',
      options: [
        {
          id: 'o1',
          label: 'じゅう',
        },
        {
          id: 'o2',
          label: 'きゅう',
        },
        {
          id: 'o3',
          label: 'よん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'عدد ۹ است.',
        o3: 'عدد ۴ است.',
      },
      feedback: {
        f1Fa: 'ده‌تایی‌ها با همین واژه ساخته می‌شوند: یک ده‌تایی و بعد یکان.',
        f2HintFa: 'با صدای «جو» آغاز می‌شود.',
        f3ExplainFa: 'خوانشِ عدد ۱۰ همان چیزی است که در ده‌تایی‌ها می‌نشیند.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-x6b': {
      id: 'ex-stn-l02-20-vocab-numbers-x6b',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:build',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'جفت‌سازی پایانی جدول — خوانش عدد ۱۰ را در جای خالی بگذار.',
      promptJa: '10 = __',
      options: [
        {
          id: 'o1',
          label: 'じゅう',
        },
        {
          id: 'o2',
          label: 'きゅう',
        },
        {
          id: 'o3',
          label: 'れい',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['10', '=', null],
      distractorRationaleFa: {
        o2: 'خوانش عدد ۹ است.',
        o3: 'خوانش عدد ۰ است.',
      },
      feedback: {
        f1Fa: 'ده‌تایی‌ها با همین خوانش ساخته می‌شوند.',
        f2HintFa: 'با «جو» آغاز می‌شود.',
        f3ExplainFa: '۱۰ = じゅう — پایهٔ ده‌تایی‌ها.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-x6': {
      id: 'ex-stn-l02-20-vocab-numbers-x6',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:exit',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آیا ساعت ۴:۰۰ در ژاپنی よんじ خوانده می‌شود؟ (استثنای جزوه)',
      promptJa: '4:00 = __',
      options: [
        {
          id: 'o1',
          label: 'نه — よじ است',
        },
        {
          id: 'o2',
          label: 'بله — よんじ است',
        },
        {
          id: 'o3',
          label: 'نه — しちじ است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'خوانش پایه＋ساعت — جزوه این را استثنا دانسته.',
        o3: 'しちじ ساعت ۷:۰۰ است.',
      },
      feedback: {
        f1Fa: 'یادآوری نکتهٔ جزوه: ساعتِ چهار یک استثنای ثابت است.',
        f2HintFa: 'با よ می‌آید اما با よん ادامه نمی‌یابد.',
        f3ExplainFa: 'ساعت ۴:۰۰ = よじ.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-vocab-numbers-comp-c2': {
      id: 'ex-stn-l02-21-vocab-numbers-comp-c2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-21-vocab-numbers-comp:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'تمرین اصلی جزوه — عدد ۱۵ را به ژاپنی کامل کن.',
      options: [
        {
          id: 'o1',
          label: 'じゅうご',
        },
        {
          id: 'o2',
          label: 'ごじゅう',
        },
        {
          id: 'o3',
          label: 'じゅう',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'عدد ۵۰ است.',
        o3: 'فقط عدد ۱۰ است.',
      },
      feedback: {
        f1Fa: '۱۵ یعنی یک ده‌تایی و پنج.',
        f2HintFa: 'ده = じゅう؛ پنج = ご.',
        f3ExplainFa: 'じゅうご = ۱۰＋۵.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-vocab-numbers-comp-c2b': {
      id: 'ex-stn-l02-21-vocab-numbers-comp-c2b',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-21-vocab-numbers-comp:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه «واحدِ ده‌هزار» است؟',
      promptJa: '100 = ひゃく · 1000 = せん · 10000 = いちまん',
      promptJaReading: 'hyaku sen ichiman',
      options: [
        {
          id: 'o1',
          label: 'まん',
        },
        {
          id: 'o2',
          label: 'せん',
        },
        {
          id: 'o3',
          label: 'ひゃく',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'واحد هزار است.',
        o3: 'واحد صد است.',
      },
      feedback: {
        f1Fa: 'واحدها را از کوچک به بزرگ مرتب کن: صد، هزار، ده‌هزار.',
        f2HintFa: 'بزرگ‌ترین واحد این درس.',
        f3ExplainFa: 'まん = واحدِ ده‌هزار؛ いちまん = ۱۰٬۰۰۰.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-vocab-numbers-comp-c3': {
      id: 'ex-stn-l02-21-vocab-numbers-comp-c3',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-21-vocab-numbers-comp:situation',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'عدد ۹۹ را در جای خالی بگذار.',
      promptJa: '99 = __',
      options: [
        {
          id: 'o1',
          label: 'きゅうじゅうきゅう',
        },
        {
          id: 'o2',
          label: 'きゅうじゅう',
        },
        {
          id: 'o3',
          label: 'じゅうきゅう',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['99', '=', null],
      distractorRationaleFa: {
        o2: 'عدد ۹۰ است.',
        o3: 'عدد ۱۹ است.',
      },
      feedback: {
        f1Fa: '۹۹ = نُه ده‌تایی و نُه یکان.',
        f2HintFa: 'با きゅうじゅう شروع می‌شود و یک きゅう دیگر هم دارد.',
        f3ExplainFa: 'きゅうじゅうきゅう = ۹۹ (تمرین اصلی جزوه).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-vocab-numbers-comp-c4': {
      id: 'ex-stn-l02-21-vocab-numbers-comp-c4',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-21-vocab-numbers-comp:collocation',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا ۸۸ در ژاپنی はちじゅうはち است؟ (تمرین اصلی جزوه)',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — はちじゅう است',
        },
        {
          id: 'o3',
          label: 'نه — じゅうはち است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'عدد ۸۰ است.',
        o3: 'عدد ۱۸ است.',
      },
      feedback: {
        f1Fa: 'هشت ده‌تایی و هشت یکان.',
        f2HintFa: '۸۰ = はちじゅう؛ سپس はち.',
        f3ExplainFa: '۸۸ = هشت ده‌تایی و هشت یکان.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-vocab-numbers-comp-c6': {
      id: 'ex-stn-l02-21-vocab-numbers-comp-c6',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-21-vocab-numbers-comp:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'واحد «صد» را در جای خالی بگذار.',
      promptJa: '100 = __',
      options: [
        {
          id: 'o1',
          label: 'ひゃく',
        },
        {
          id: 'o2',
          label: 'せん',
        },
        {
          id: 'o3',
          label: 'まん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['100', '=', null],
      distractorRationaleFa: {
        o2: 'هزار است.',
        o3: 'ده‌هزار است.',
      },
      feedback: {
        f1Fa: 'واحدها را از کوچک به بزرگ: صد، هزار، ده‌هزار.',
        f2HintFa: 'مقدار کوچکِ واحد.',
        f3ExplainFa: 'ひゃく = ۱۰۰؛ せん = ۱۰۰۰؛ いちまん = ۱۰٬۰۰۰.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-vocab-numbers-comp-c7': {
      id: 'ex-stn-l02-21-vocab-numbers-comp-c7',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-21-vocab-numbers-comp:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا خوانش پایهٔ ۴۰ در این درس しじゅう است؟',
      options: [
        {
          id: 'o1',
          label: 'نه — よんじゅう است',
        },
        {
          id: 'o2',
          label: 'بله، しじゅう است',
        },
        {
          id: 'o3',
          label: 'نه — しちじゅう است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'خوانش جایگزین し در ده‌تایی‌ها به‌کار نمی‌رود.',
        o3: 'چنین خوانشی برای ۴۰ وجود ندارد.',
      },
      feedback: {
        f1Fa: 'خوانش پایهٔ ۴ در جدول ایستگاه ۲۰ چه بود؟',
        f2HintFa: 'برای عدد مرکب ۴۰ همان خوانش پایه.',
        f3ExplainFa: '۴۰ = よんじゅう.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-count-people-z2': {
      id: 'ex-stn-l02-22-vocab-count-people-z2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-count-people:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'شکل معیار «دو نفر» را در جای خالی بگذار.',
      promptJa: 'わたしと つまの __です。',
      options: [
        {
          id: 'o1',
          label: 'ふたり',
        },
        {
          id: 'o2',
          label: 'ににん',
        },
        {
          id: 'o3',
          label: 'よにん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['わたしと', 'つまの', null],
      distractorRationaleFa: {
        o2: 'تعمیمِ نادرست عدد に است — شکل معیارِ این درس نیست.',
        o3: 'چهار نفر است.',
      },
      feedback: {
        f1Fa: '۱ و ۲ شکل ویژه دارند.',
        f2HintFa: 'این شکل با ふ آغاز می‌شود.',
        f3ExplainFa: '二人（ふたり）— استثنای ویژهٔ دو نفر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-count-people-z3': {
      id: 'ex-stn-l02-22-vocab-count-people-z3',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-count-people:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'شکل ویژهٔ «یک نفر» را در جای خالی بگذار.',
      promptJa: '__です。',
      options: [
        {
          id: 'o1',
          label: 'ひとり',
        },
        {
          id: 'o2',
          label: 'いちにん',
        },
        {
          id: 'o3',
          label: 'ふたり',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'ساختِ عدد＋にん برای ۱ در این درس پاسخ درست نیست.',
        o3: 'دو نفر است.',
      },
      feedback: {
        f1Fa: '۱ و ۲ شکل ویژه دارند — فقط عدد را به にん نچسبان.',
        f2HintFa: 'با ひ آغاز می‌شود.',
        f3ExplainFa: '一人（ひとり）— شکل ویژهٔ یک نفر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-count-people-z4': {
      id: 'ex-stn-l02-22-vocab-count-people-z4',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-count-people:collocation',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l17',
      difficulty: 2,
      promptFa: 'آیا جملهٔ جزوه «わたしと つまの ふたりです» با شکلِ ویژهٔ دو نفر درست است؟',
      promptJa: 'わたしと つまの __ です。',
      promptJaReading: 'watashito tsumano futari desu',
      audioLineRef: 's-n5-lesson-02-l17',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — ににん است',
        },
        {
          id: 'o3',
          label: 'نه — よにん است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'شکل معیارِ دو نفر نیست.',
        o3: 'چهار نفر است.',
      },
      feedback: {
        f1Fa: 'برای شمارش دو نفر، ژاپنی یک شکل ویژه دارد.',
        f2HintFa: 'شکل ویژه با صدای «فوتا» آغاز می‌شود.',
        f3ExplainFa: 'شکل ویژهٔ دو نفر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-count-people-z5': {
      id: 'ex-stn-l02-22-vocab-count-people-z5',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-count-people:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا さんにん یعنی «سه نفر»؟',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — یک نفر است',
        },
        {
          id: 'o3',
          label: 'نه — دو نفر است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ひとり است.',
        o3: 'ふたり است.',
      },
      feedback: {
        f1Fa: 'از ۳ به بعد: عدد＋にん.',
        f2HintFa: 'عدد ۳ با さん.',
        f3ExplainFa: '۳ = さん؛ پس さんにん.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-count-people-z6': {
      id: 'ex-stn-l02-22-vocab-count-people-z6',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-count-people:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'پرسش تعداد افراد را کامل کن.',
      promptJa: 'ごかぞくは __ ですか。',
      options: [
        {
          id: 'o1',
          label: 'なんにん',
        },
        {
          id: 'o2',
          label: 'だれ',
        },
        {
          id: 'o3',
          label: 'どれ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['ごかぞくは', null, 'ですか。'],
      distractorRationaleFa: {
        o2: 'پرسش هویت است.',
        o3: 'پرسش انتخابِ کدام‌یک است.',
      },
      feedback: {
        f1Fa: 'شمارش افراد با چه پرسیده می‌شود؟',
        f2HintFa: 'پرسش تعدادِ にん.',
        f3ExplainFa: '何人（なんにん）= چند نفر؟',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-23-expr-family-size-e1': {
      id: 'ex-stn-l02-23-expr-family-size-e1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-23-expr-family-size:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کسی می‌پرسد ごかぞくは なんにんですか。 کدام پاسخ، تعداد را با شکل درست می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'わたしと つまの ふたりです。',
        },
        {
          id: 'o2',
          label: 'わたしと つまの ににんです。',
        },
        {
          id: 'o3',
          label: 'おかあさんですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'شکل استانداردِ «دو نفر» در این درس ふたり است — ににん معیار نیست.',
        o3: 'پاسخ تعداد نیست؛ یک پرسش است.',
      },
      feedback: {
        f1Fa: 'برای دو نفر، شکل ویژه‌ای جدا از ساختِ عدد＋にん وجود دارد.',
        f2HintFa: 'فهرست دو نفر با と، سپس تعداد.',
        f3ExplainFa: 'わたしと つまの ふたりです。 — فهرست دو نفر و سپس تعداد.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-23-expr-family-size-e2': {
      id: 'ex-stn-l02-23-expr-family-size-e2',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-23-expr-family-size:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'پرسش «خانواده‌تان چند نفر است؟» را کامل کن: ごかぞくは ＿ ですか。',
      promptJa: 'ごかぞくは ＿ ですか。',
      options: [
        {
          id: 'o1',
          label: 'なんにん',
        },
        {
          id: 'o2',
          label: 'だれ',
        },
        {
          id: 'o3',
          label: 'どれ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['ごかぞくは', '＿', 'ですか。'],
      distractorRationaleFa: {
        o2: 'پرسش هویت است — «چه کسی».',
        o3: 'پرسش انتخاب شیء است — «کدام‌یک».',
      },
      feedback: {
        f1Fa: 'می‌خواهی «چه کسی»، «کدام‌یک» یا «چند نفر» را بپرسی؟',
        f2HintFa: 'شمارش افراد در ژاپنی با همین پرسش‌واژه ساخته می‌شود.',
        f3ExplainFa: 'ごかぞくは なんにんですか。 — پرسش تعداد خانواده.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-23-expr-family-size-e3': {
      id: 'ex-stn-l02-23-expr-family-size-e3',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-23-expr-family-size:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'در پاسخ به پرسش خانواده می‌خواهی بگویی «من و همسرم، دو نفریم». کدام جمله درست است؟',
      options: [
        {
          id: 'o1',
          label: 'わたしと つまの ふたりです。',
        },
        {
          id: 'o2',
          label: 'わたしの つまは ふたりです。',
        },
        {
          id: 'o3',
          label: 'わたしと つまの なんにんです。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'معنی نادرست می‌دهد — «همسرم دو نفر است».',
        o3: 'پرسش را به جای پاسخ قرار می‌دهد.',
      },
      feedback: {
        f1Fa: 'دو نفر را با と وصل کن و در پایان تعداد را بگو.',
        f2HintFa: 'ساخت جزوه: فهرست + تعداد.',
        f3ExplainFa: 'わたしと つまの ふたりです。 — と + شکل ویژهٔ دو نفر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-practice-mixed-p1': {
      id: 'ex-stn-l02-24-practice-mixed-p1',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-24-practice-mixed:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'چتر در دست گوینده است. برای گفتن «این چتر» جای خالی را کامل کن: __ かさ',
      options: [
        {
          id: 'o1',
          label: 'この',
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
      distractorRationaleFa: {
        o2: 'جابه‌جایی ضمیر مستقل و واژهٔ وصفی — これ اسم نمی‌گیرد.',
        o3: 'فاصلهٔ گوینده/شنونده را اشتباه می‌گیرد.',
      },
      feedback: {
        f1Fa: 'ببین بعد از واژهٔ اشاره، اسم «چتر» آمده یا نه.',
        f2HintFa: 'وقتی اسم بلافاصله بعد می‌آید، از ردیف وصفی استفاده کن.',
        f3ExplainFa: 'このかさ یعنی «این چتر»؛ これ به‌تنهایی «این» است و بعدش اسم نمی‌آید.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-practice-mixed-p2': {
      id: 'ex-stn-l02-24-practice-mixed-p2',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-24-practice-mixed:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جای خالی را کامل کن: __は わたしの みずです。 — «این آب مال من است» و آب نزدیک گوینده است.',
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
          label: 'どの',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'بدون اسم بعدش ناقص می‌ماند — اینجا は آمده.',
        o3: 'پرسشی است و باید پیش از اسم بیاید.',
      },
      feedback: {
        f1Fa: 'به چیزی که بعد از جای خالی می‌آید توجه کن: اسم است یا ذرهٔ は؟',
        f2HintFa: 'اینجا به ضمیر مستقل نیاز داریم.',
        f3ExplainFa: 'これは わたしの みずです。 — ここ は پس از ضمیر نشسته.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-practice-mixed-p3': {
      id: 'ex-stn-l02-24-practice-mixed-p3',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-24-practice-mixed:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'داری با یکی از همکاران دربارهٔ خانوادهٔ خودت صحبت می‌کنی و می‌خواهی بگویی «مادرم». کدام واژه با این موقعیت مناسب‌تر است؟',
      options: [
        {
          id: 'o1',
          label: 'はは',
        },
        {
          id: 'o2',
          label: 'おかあさん',
        },
        {
          id: 'o3',
          label: 'ちち',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'صورت محترمانه برای مادرِ دیگری در این بافت است.',
        o3: 'پدرِ خود گوینده است.',
      },
      feedback: {
        f1Fa: 'از خانوادهٔ خودت حرف می‌زنی یا خانوادهٔ طرف مقابل؟',
        f2HintFa: 'برای معرفی مادرِ خودت به شخص بیرون از خانواده، صورت فروستانانه.',
        f3ExplainFa:
          'はは برای «مادر خودم» در این بافت است؛ به زبان‌آموز نگوییم おかあさん در همهٔ موقعیت‌ها «غلط» است — قاعدهٔ کاربردیِ بافت‌محور است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-practice-mixed-p4': {
      id: 'ex-stn-l02-24-practice-mixed-p4',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-24-practice-mixed:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا ににん شکل معیارِ «دو نفر» در این فصل است؟',
      options: [
        {
          id: 'o1',
          label: 'نه — معتبرش ふたり است',
        },
        {
          id: 'o2',
          label: 'بله، ににん معتبر است',
        },
        {
          id: 'o3',
          label: 'نه — معتبرش よにん است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'تعمیمِ نادرستِ عدد に است؛ شکل ویژه ふたり.',
        o3: 'よにん چهار نفر است.',
      },
      feedback: {
        f1Fa: 'شمارشِ دو نفر در ژاپنی شکلِ ویژه دارد؛ ترکیبِ عدد و شمارنده، این استثنا را پوشش نمی‌دهد.',
        f2HintFa: 'یک و دو نفر را مثل واژه‌های آماده بشمار، نه مثل سه و چهار.',
        f3ExplainFa: 'ふたり — わたしと つまの ふたりです。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-practice-mixed-p5': {
      id: 'ex-stn-l02-24-practice-mixed-p5',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-24-practice-mixed:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'می‌خواهی بپرسی «آیا کیم‌سان هم کره‌ای است؟» کدام جمله با الگوی آموخته‌شدهٔ فصل قبل ساخته شده است؟',
      options: [
        {
          id: 'o1',
          label: 'キムさんは かんこくじんですか。',
        },
        {
          id: 'o2',
          label: 'キムさんも かんこくじんですか。',
        },
        {
          id: 'o3',
          label: 'キムさんの かんこくじんですか。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'فقط می‌پرسد آیا کیم کره‌ای است — بدون معنای «هم».',
        o3: 'پیوند مالکیت را به‌اشتباه جایگزین کرده.',
      },
      feedback: {
        f1Fa: 'ذرهٔ «هم» جای ذرهٔ موضوع را می‌گیرد: نام + ذرهٔ «هم» + جملهٔ هویت.',
        f2HintFa: 'پیوند مالکیت و پرسشِ مجرد، هیچ‌کدام معنای «هم» را نمی‌رسانند.',
        f3ExplainFa: 'キムさんも かんこくじんですか。 — «آیا کیم‌سان هم کره‌ای است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-practice-mixed-p6': {
      id: 'ex-stn-l02-24-practice-mixed-p6',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-24-practice-mixed:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa:
        'کیف نزدیک شنونده است؛ آن را زیبا می‌دانی و می‌خواهی با لحنی نرم تأیید مخاطب را جلب کنی: その かばんは きれい__。',
      options: [
        {
          id: 'o1',
          label: 'ですね',
        },
        {
          id: 'o2',
          label: 'ですか',
        },
        {
          id: 'o3',
          label: 'です',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'پرسش اطلاعاتی مستقیم است — برداشتِ نداشته را می‌رساند.',
        o3: 'جملهٔ خبری ساده است و درخواست تأیید را به‌تنهایی نمی‌رساند.',
      },
      feedback: {
        f1Fa: 'برای تأیید نرم، صفت + دال مؤدبانه + ذرهٔ پایانیِ تأیید می‌آید.',
        f2HintFa: 'پایانِ پرسشی، اطلاعات می‌خواهد؛ جملهٔ خبریِ صرف هم تأییدِ طرف مقابل را نمی‌خواهد.',
        f3ExplainFa: 'その かばんは きれいですね。 — «چه کیف قشنگی!»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-practice-mixed-p7': {
      id: 'ex-stn-l02-24-practice-mixed-p7',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-24-practice-mixed:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'می‌خواهی مالک آب را بپرسی: これは __ みずですか。',
      options: [
        {
          id: 'o1',
          label: 'だれの',
        },
        {
          id: 'o2',
          label: 'どの',
        },
        {
          id: 'o3',
          label: 'それ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'برای انتخاب «کدام + اسم» است.',
        o3: 'اشارهٔ مستقل است — پرسش نمی‌سازد.',
      },
      feedback: {
        f1Fa: 'پرسش مالک: اشاره‌گر مستقل + دال موضوع + پرسشِ مالک + اسم.',
        f2HintFa: 'پرسشِ «کدام + اسم» برای انتخاب است و اشاره‌گرِ مستقل اصلاً پرسش نمی‌سازد.',
        f3ExplainFa: 'これは だれの みずですか。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-practice-mixed-p8': {
      id: 'ex-stn-l02-24-practice-mixed-p8',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-24-practice-mixed:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'آیا どなた شکل محترمانهٔ پرسش «چه کسی؟» از فصل اول است؟',
      options: [
        {
          id: 'o1',
          label: 'بله — درست است',
        },
        {
          id: 'o2',
          label: 'نه — どれ است',
        },
        {
          id: 'o3',
          label: 'نه — なんにん است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'برای انتخاب شیء است.',
        o3: 'برای تعداد افراد است.',
      },
      feedback: {
        f1Fa: 'پرسش مؤدبانهٔ هویت.',
        f2HintFa: 'پرسشِ کدام‌یک برای شیء است و پرسشِ تعداد برای شمارش، نه هویت.',
        f3ExplainFa: 'あのかたは どなたですか。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-transfer-family-t2': {
      id: 'ex-stn-l02-25-transfer-family-t2',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-transfer-family:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'عکس خودت را نشان می‌دهی؛ در عکس فقط پدر، مادر و خودت هستند. فهرستِ اعضا را از تایل‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'ちち',
        },
        {
          id: 't1',
          ja: 'はは',
        },
        {
          id: 't2',
          ja: 'と',
        },
        {
          id: 't3',
          ja: 'わたし',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      chips: [
        {
          id: 'c0',
          ja: 'ちち',
        },
        {
          id: 'c1',
          ja: 'はは',
        },
        {
          id: 'c2',
          ja: 'と',
        },
        {
          id: 'c3',
          ja: 'わたし',
        },
        {
          id: 'c4',
          ja: 'つま',
        },
      ],
      acceptedChipOrder: ['c0', 'c1', 'c2', 'c3'],
      feedback: {
        f1Fa: 'سه نفر را نام ببر؛ と را پیش از عضو آخر بگذار.',
        f2HintFa: 'ترتیب فهرست: پدر، مادر و … من.',
        f3ExplainFa: 'ちち、ははと わたし — «پدر، مادر و من» (سه عضو).',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-transfer-family-t4': {
      id: 'ex-stn-l02-25-transfer-family-t4',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-transfer-family:situation',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'دوستت عکس خانواده‌اش را نشان داده است. می‌خواهی بپرسی چند نفر هستند. کدام پرسش مناسب است؟',
      options: [
        {
          id: 'o1',
          label: 'ごかぞくは なんにんですか。',
        },
        {
          id: 'o2',
          label: 'わたしの ははですか。',
        },
        {
          id: 'o3',
          label: 'ごかぞくは どれですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'دربارهٔ مادرِ خودِ گوینده سؤال می‌سازد.',
        o3: 'どれ برای انتخاب شیء است.',
      },
      feedback: {
        f1Fa: 'هدف: دانستن تعداد افراد.',
        f2HintFa: 'پرسش را با ごかぞくは شروع کن و بعد «چند نفر».',
        f3ExplainFa: 'ごかぞくは なんにんですか。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-transfer-family-t5': {
      id: 'ex-stn-l02-25-transfer-family-t5',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-transfer-family:build',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l17',
      difficulty: 2,
      promptFa: 'دوستت به سؤال تو پاسخ می‌دهد: «من و همسرم، دو نفریم». عبارت را از تایل‌ها بساز.',
      promptJa: 'わたしと つまの ふたりです。',
      promptJaReading: 'watashito tsumano futari desu',
      audioLineRef: 's-n5-lesson-02-l17',
      chunks: [
        {
          id: 't0',
          ja: 'わたしと',
        },
        {
          id: 't1',
          ja: 'つまの',
        },
        {
          id: 't2',
          ja: 'ふたりです',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      chips: [
        {
          id: 'c0',
          ja: 'わたしと',
        },
        {
          id: 'c1',
          ja: 'つまの',
        },
        {
          id: 'c2',
          ja: 'ふたりです',
        },
        {
          id: 'c3',
          ja: 'なんにん',
        },
      ],
      acceptedChipOrder: ['c0', 'c1', 'c2'],
      feedback: {
        f1Fa: 'دو نفر چه کسانی هستند؟ با と پیوندشان بده.',
        f2HintFa: 'شمارش دو نفر: ふたり.',
        f3ExplainFa: 'わたしと つまの ふたりです — دربارهٔ همسرِ خودِ خود گوینده، つま (فروستانانه) مناسب است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-transfer-family-t6': {
      id: 'ex-stn-l02-25-transfer-family-t6',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-transfer-family:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'دربارهٔ خانوادهٔ دوستت با فردی بیرون از آن خانواده حرف می‌زنی. کدام شکل محترمانه برای «مادر دوستت» درست است؟',
      options: [
        {
          id: 'o1',
          label: 'おかあさん',
        },
        {
          id: 'o2',
          label: 'はは',
        },
        {
          id: 'o3',
          label: 'ちち',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'مادرِ خودِ گوینده است.',
        o3: 'پدرِ خودِ گوینده است.',
      },
      feedback: {
        f1Fa: 'دربارهٔ خانوادهٔ دیگری حرف می‌زنی.',
        f2HintFa: 'صورت محترمانه.',
        f3ExplainFa: 'おかあさん.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-26-kanji-haha-u2': {
      id: 'ex-stn-l02-26-kanji-haha-u2',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-26-kanji-haha:reading',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کانجی «母» در کدام واژهٔ آموخته‌شدهٔ این فصل دیده می‌شود؟',
      promptJa: '母',
      promptJaReading: 'はは · おかあさん',
      options: [
        {
          id: 'o1',
          label: 'はは',
        },
        {
          id: 'o2',
          label: 'ちち',
        },
        {
          id: 'o3',
          label: 'ひと',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'واژهٔ پدرِ خودم است — کانجی آن در ایستگاه بعد می‌آید.',
        o3: 'واژهٔ «شخص» از فصل قبل است — این کانجی را ندارد.',
      },
      feedback: {
        f1Fa: 'این شکل در هر دو واژهٔ مادرِ این فصل مشترک است.',
        f2HintFa: 'یکی از گزینه‌ها همان واژهٔ فروستانانهٔ مادر است که در ایستگاه ۱۶ آموختی.',
        f3ExplainFa: '母 — شکل مشترک دو واژهٔ مادر: はは و おかあさん.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-26-kanji-haha-u2b': {
      id: 'ex-stn-l02-26-kanji-haha-u2b',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-26-kanji-haha:anchor2',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ محترمانهٔ «مادرِ شخص دیگر» را کامل کن: お__さん',
      promptJa: 'お__さん',
      options: [
        {
          id: 'o1',
          label: 'かあ',
        },
        {
          id: 'o2',
          label: 'とう',
        },
        {
          id: 'o3',
          label: 'そ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'پایهٔ واژهٔ محترمانهٔ پدر است.',
        o3: 'پایهٔ واژه‌های فروستانانهٔ پدربزرگ/مادربزرگ است.',
      },
      feedback: {
        f1Fa: 'واژهٔ محترمانهٔ مادر: お + پایهٔ مادر + さん.',
        f2HintFa: 'سه قطعه را به ترتیب بخوان؛ قطعهٔ میانی همان پایهٔ واژهٔ مادر است.',
        f3ExplainFa: 'おかあさん — مادرِ شخص دیگر، محترمانه؛ نوشتارش با همین کانجی است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-26-kanji-haha-u3': {
      id: 'ex-stn-l02-26-kanji-haha-u3',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-26-kanji-haha:anchor2',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l12',
      difficulty: 2,
      promptFa:
        'با یکی از همکاران دربارهٔ خانوادهٔ خودت حرف می‌زنی و می‌گویی «مادرم». واژهٔ درست را در جای خالی بگذار: この ひとは わたしの __ です。',
      promptJa: 'この ひとは わたしの __ です。',
      promptJaReading: 'konohitowa watashino haha desu',
      audioLineRef: 's-n5-lesson-02-l12',
      options: [
        {
          id: 'o1',
          label: 'はは',
        },
        {
          id: 'o2',
          label: 'おかあさん',
        },
        {
          id: 'o3',
          label: 'ちち',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['この', 'ひとは', 'わたしの', null, 'です。'],
      distractorRationaleFa: {
        o2: 'مادرِ دیگری را محترمانه نام می‌برد — این بافت دربارهٔ خانوادهٔ خودت است.',
        o3: 'پدر است.',
      },
      feedback: {
        f1Fa: 'به «مادرِ خودم» و مخاطبِ بیرون از خانواده توجه کن.',
        f2HintFa: 'شکل فروستانانه‌ای که در ایستگاه ۱۶ یاد گرفتی.',
        f3ExplainFa: 'はは — برای مادرِ خود در گفت‌وگو با فرد بیرون از خانواده؛ نوشتارِ آن با همین کانجی است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-26-kanji-haha-u5': {
      id: 'ex-stn-l02-26-kanji-haha-u5',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-26-kanji-haha:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'واژهٔ محترمانهٔ «مادرِ دیگری» را در جای خالی بگذار.',
      promptJa: '____さん',
      options: [
        {
          id: 'o1',
          label: 'おかあさん',
        },
        {
          id: 'o2',
          label: 'はは',
        },
        {
          id: 'o3',
          label: 'おとうさん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'مادرِ خودِ گوینده است.',
        o3: 'پدرِ دیگری است.',
      },
      feedback: {
        f1Fa: 'یکی بدون پیشوند و دیگری با お و さん است.',
        f2HintFa: 'خوانش را با خانوادهٔ خود/دیگری جفت کن.',
        f3ExplainFa: 'おかあさん = مادرِ شخص دیگر — محترمانه؛ نوشتارش با همین کانجی است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-27-kanji-chichi-v2': {
      id: 'ex-stn-l02-27-kanji-chichi-v2',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-27-kanji-chichi:reading',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کانجی «父» چه معنایی دارد؟',
      promptJa: '父',
      promptJaReading: 'ちち · おとうさん',
      options: [
        {
          id: 'o1',
          label: 'پدر',
        },
        {
          id: 'o2',
          label: 'مادر',
        },
        {
          id: 'o3',
          label: 'شخص',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'معنای کانجی ایستگاه قبل است.',
        o3: 'معنای کانجی فصل قبل است.',
      },
      feedback: {
        f1Fa: 'این شکل و کانجی ایستگاه قبل، جفتِ دو عضو نزدیکِ خانواده‌اند.',
        f2HintFa: 'در واژهٔ ちち همین شکل را دیده‌ای.',
        f3ExplainFa: '父 — پدر؛ شکل مشترک دو واژهٔ پدر: ちち و おとうさん.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-27-kanji-chichi-v2b': {
      id: 'ex-stn-l02-27-kanji-chichi-v2b',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-27-kanji-chichi:anchor2',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ محترمانهٔ «پدرِ شخص دیگر» را کامل کن: お__さん',
      promptJa: 'お__さん',
      options: [
        {
          id: 'o1',
          label: 'とう',
        },
        {
          id: 'o2',
          label: 'かあ',
        },
        {
          id: 'o3',
          label: 'そ',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null],
      distractorRationaleFa: {
        o2: 'پایهٔ واژهٔ محترمانهٔ مادر است.',
        o3: 'پایهٔ واژه‌های پدربزرگ/مادربزرگ است.',
      },
      feedback: {
        f1Fa: 'واژهٔ محترمانهٔ پدر: お + پایهٔ پدر + さん.',
        f2HintFa: 'سه قطعه را به ترتیب بخوان؛ قطعهٔ میانی همان پایهٔ واژهٔ پدر است.',
        f3ExplainFa: 'おとうさん — پدرِ شخص دیگر، محترمانه؛ نوشتارش با همین کانجی است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-27-kanji-chichi-v3': {
      id: 'ex-stn-l02-27-kanji-chichi-v3',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-27-kanji-chichi:anchor2',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«این شخص پدر من است» را با واژهٔ درست کامل کن: この ひとは わたしの __ です。',
      promptJa: 'この ひとは わたしの __ です。',
      promptJaReading: 'konohitowa watashino chichi desu',
      options: [
        {
          id: 'o1',
          label: 'ちち',
        },
        {
          id: 'o2',
          label: 'はは',
        },
        {
          id: 'o3',
          label: 'ひと',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['この', 'ひとは', 'わたしの', null, 'です。'],
      distractorRationaleFa: {
        o2: 'مادرِ خودِ گوینده است.',
        o3: 'به‌تنهایی «شخص» می‌رساند — نسبت خانوادگی را نمی‌رساند.',
      },
      feedback: {
        f1Fa: 'جمله دربارهٔ پدرِ خودِ گوینده است.',
        f2HintFa: 'واژهٔ پدر با خوانش فروستانانه — نوشتارش با کانجی همین ایستگاه است.',
        f3ExplainFa: 'ちち — پدرِ خودم؛ نوشتارش با همین کانجی است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-27-kanji-chichi-v5': {
      id: 'ex-stn-l02-27-kanji-chichi-v5',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-27-kanji-chichi:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کدام واژه «پدرِ شخص دیگر» را نشان می‌دهد؟',
      options: [
        {
          id: 'o1',
          label: 'おかあさん',
        },
        {
          id: 'o2',
          label: 'おとうさん',
        },
        {
          id: 'o3',
          label: 'はは',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'مادرِ دیگری است.',
        o3: 'مادرِ خودِ گوینده است.',
      },
      feedback: {
        f1Fa: 'ابتدا تشخیص بده پرسش دربارهٔ پدر است یا مادر.',
        f2HintFa: 'صورت محترمانه با お و さん.',
        f3ExplainFa: 'おとうさん — پدرِ شخص دیگر، محترمانه؛ نوشتارش با همین کانجی است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-family-tree-o1b': {
      id: 'ex-stn-l02-opt-family-tree-o1b',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-opt-family-tree:form',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «مادربزرگِ شخص دیگر» — محترمانه — را در جای خالی بگذار.',
      options: [
        {
          id: 'o1',
          label: 'おばあさん',
        },
        {
          id: 'o2',
          label: 'そぼ',
        },
        {
          id: 'o3',
          label: 'はは',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'مادربزرگِ خودِ گوینده است.',
        o3: 'مادرِ خودِ گوینده است — نسبت درستی نیست.',
      },
      feedback: {
        f1Fa: 'اول مشخص کن دربارهٔ خانوادهٔ خودت حرف می‌زنی یا دیگری.',
        f2HintFa: 'شکل محترمانه با お آغاز می‌شود.',
        f3ExplainFa: 'おばあさん = مادربزرگِ شخص دیگر — محترمانه.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-family-tree-o2': {
      id: 'ex-stn-l02-opt-family-tree-o2',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-opt-family-tree:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'دربارهٔ مادربزرگِ خودت، در گفت‌وگو با شخص بیرون از خانواده، کدام واژهٔ جدول را انتخاب می‌کنی؟',
      options: [
        {
          id: 'o1',
          label: 'おばあさん',
        },
        {
          id: 'o2',
          label: 'そぼ',
        },
        {
          id: 'o3',
          label: 'おじいさん',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'مادربزرگِ شخص دیگر است.',
        o3: 'پدربزرگِ شخص دیگر است.',
      },
      feedback: {
        f1Fa: 'اول مشخص کن دربارهٔ خانوادهٔ خودت حرف می‌زنی یا دیگری.',
        f2HintFa: 'واژهٔ فروستانانه با そ شروع می‌شود.',
        f3ExplainFa: 'そぼ = مادربزرگِ خودم.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-family-tree-o4': {
      id: 'ex-stn-l02-opt-family-tree-o4',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-opt-family-tree:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'دربارهٔ خواهر بزرگ‌ترِ دوستت حرف می‌زنی. کدام گزینه مناسب است؟',
      options: [
        {
          id: 'o1',
          label: 'あね',
        },
        {
          id: 'o2',
          label: 'おねえさん',
        },
        {
          id: 'o3',
          label: 'いもうと',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'خواهر بزرگ‌ترِ خودِ گوینده است.',
        o3: 'خواهر کوچک‌ترِ خودِ گوینده است.',
      },
      feedback: {
        f1Fa: 'نسبت سنی خواهر را مشخص کن: بزرگ‌تر یا کوچک‌تر؟',
        f2HintFa: 'چون دربارهٔ خانوادهٔ دوستت حرف می‌زنی، صورت محترمانه.',
        f3ExplainFa: 'おねえさん درست است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-family-tree-o6': {
      id: 'ex-stn-l02-opt-family-tree-o6',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-opt-family-tree:build',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«این شخص همسرِ آقای یاماداست» را کامل کن: この ひとは やまださんの __です。',
      promptJa: 'この ひとは やまださんの __です。',
      promptJaReading: 'konohitowa yamadasanno goshujin desu',
      options: [
        {
          id: 'o1',
          label: 'ごしゅじん',
        },
        {
          id: 'o2',
          label: 'ごしゅじんさん',
        },
        {
          id: 'o3',
          label: 'おっとさん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['この', 'ひとは', 'やまださんの', null],
      distractorRationaleFa: {
        o2: 'یک さん اضافه دارد — جزوه این واژه را بدون さん ثبت کرده.',
        o3: 'صورتِ فروستانانهٔ شوهرِ خودِ گوینده با さん ترکیب شده.',
      },
      feedback: {
        f1Fa: 'یادآوری کن کدام واژه در جدول جزوه بدون さん آمده بود.',
        f2HintFa: 'خود واژه با پیشوند ご شروع می‌شود.',
        f3ExplainFa: 'ごしゅじん — استثنای بدون さん.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-family-tree-o7': {
      id: 'ex-stn-l02-opt-family-tree-o7',
      type: 'cloze',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-opt-family-tree:exit',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «پسرِ خودم» را در جای خالی بگذار.',
      promptJa: 'この ひとは わたしの __です。',
      options: [
        {
          id: 'o1',
          label: 'むすこ',
        },
        {
          id: 'o2',
          label: 'むすめさん',
        },
        {
          id: 'o3',
          label: 'むすこさん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['この', 'ひとは', 'わたしの', null],
      distractorRationaleFa: {
        o2: 'دخترِ شخص دیگر است.',
        o3: 'پسرِ شخص دیگر است — صورت محترمانه.',
      },
      feedback: {
        f1Fa: 'از خودت بپرس این واژه برای معرفی خانوادهٔ خودت است یا اشاره به خانوادهٔ دیگری.',
        f2HintFa: 'صورت ساده بدون پیشوند احترام، گروه خودی است.',
        f3ExplainFa: 'むすこ = پسرِ خودم؛ خانوادهٔ دیگری: むすこさん.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-number-kanji-n1': {
      id: 'ex-stn-l02-opt-number-kanji-n1',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-number-kanji:form',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'در جدول بالا، کانجیِ عدد ۳ با کدام خوانش جفت می‌شود؟',
      promptJa: '3 = __',
      options: [
        {
          id: 'o1',
          label: 'さん',
        },
        {
          id: 'o2',
          label: 'に',
        },
        {
          id: 'o3',
          label: 'ろく',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['3', '=', null],
      distractorRationaleFa: {
        o2: 'خوانش عدد ۲ است.',
        o3: 'خوانش عدد ۶ است.',
      },
      feedback: {
        f1Fa: 'تعداد خط‌های شکل را به‌تنهایی معیار قرار نده؛ با جدول مرجع مقایسه کن.',
        f2HintFa: 'سه خط افقی هم‌اندازه — سومین عدد جدول.',
        f3ExplainFa: 'کانجیِ عدد ۳ — خوانش さん.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-number-kanji-n2': {
      id: 'ex-stn-l02-opt-number-kanji-n2',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-number-kanji:situation',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کانجیِ عدد ۷ در جدول با کدام خوانش جفت می‌شود؟',
      promptJa: '7 = __',
      options: [
        {
          id: 'o1',
          label: 'なな',
        },
        {
          id: 'o2',
          label: 'きゅう',
        },
        {
          id: 'o3',
          label: 'よん',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['7', '=', null],
      distractorRationaleFa: {
        o2: 'خوانش عدد ۹ است.',
        o3: 'خوانش عدد ۴ است.',
      },
      feedback: {
        f1Fa: 'این عدد بعد از عدد ۴ در جدول آمده است.',
        f2HintFa: 'خوانش پایهٔ این عدد با な آغاز می‌شود.',
        f3ExplainFa: 'کانجیِ عدد ۷ — خوانش なな.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-number-kanji-n4': {
      id: 'ex-stn-l02-opt-number-kanji-n4',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-number-kanji:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'آیا خوانش し برای عدد ۴ در جدول این فصل، خوانشِ پایه است؟',
      options: [
        {
          id: 'o1',
          label: 'نه — پایه よん است؛ し در ترکیب‌های ثابت است',
        },
        {
          id: 'o2',
          label: 'بله — し خوانش پایه است',
        },
        {
          id: 'o3',
          label: 'نه — پایه しち است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'خوانش پایهٔ ۴ در این فصل よん است.',
        o3: 'しち مربوط به ۷ است، نه ۴.',
      },
      feedback: {
        f1Fa: 'خوانشِ پایهٔ چهار همان است که جدولِ عددی آموخت.',
        f2HintFa: 'خوانش‌های جایگزین فقط در ترکیب‌های ثابتِ جزوه می‌آیند.',
        f3ExplainFa: '۴ = よん (پایه)؛ し و しち در ترکیب‌های ثابت.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-number-kanji-n3': {
      id: 'ex-stn-l02-opt-number-kanji-n3',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-number-kanji:form',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'در جدول بالا، کانجیِ عدد ۱۰ (شکلِ دو خطِ متقاطع) کدام خوانش را دارد؟',
      options: [
        {
          id: 'o1',
          label: 'じゅう',
        },
        {
          id: 'o2',
          label: 'きゅう',
        },
        {
          id: 'o3',
          label: 'よん',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'خوانش عدد ۹ است.',
        o3: 'خوانش عدد ۴ است.',
      },
      feedback: {
        f1Fa: 'کانجیِ عدد ده، همان خوانشی را دارد که ده‌تایی‌ها با آن ساخته می‌شوند.',
        f2HintFa: 'دو شکلِ آخرِ جدول را از هم جدا کن: نُه و ده خوانش‌های متفاوت دارند.',
        f3ExplainFa: 'شکلِ ده — じゅう؛ پایهٔ ده‌تایی‌ها.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-drill-d1': {
      id: 'ex-stn-l02-opt-drill-d1',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-drill:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'برای «این روزنامه» جمله را کامل کن: __しんぶん',
      options: [
        {
          id: 'o1',
          label: 'この',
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
      distractorRationaleFa: {
        o2: 'مستقل است — بعد از آن اسم نمی‌آید.',
        o3: 'پرسشِ مستقلِ «کدام‌یک» است.',
      },
      feedback: {
        f1Fa: 'بعد از جای خالی یک اسم آمده است.',
        f2HintFa: 'شکل وصفی را انتخاب کن.',
        f3ExplainFa: 'このしんぶん = «این روزنامه».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-drill-d2': {
      id: 'ex-stn-l02-opt-drill-d2',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-drill:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'دربارهٔ مادرِ دوستت صحبت می‌کنی. کدام واژه مناسب است؟',
      options: [
        {
          id: 'o1',
          label: 'はは',
        },
        {
          id: 'o2',
          label: 'おかあさん',
        },
        {
          id: 'o3',
          label: 'ちち',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'مادرِ خودِ گوینده است.',
        o3: 'پدرِ خودِ گوینده است.',
      },
      feedback: {
        f1Fa: 'خانوادهٔ خودت را معرفی می‌کنی یا دربارهٔ خانوادهٔ دوستت حرف می‌زنی؟',
        f2HintFa: 'برای خانوادهٔ شخص دیگر، صورت محترمانه.',
        f3ExplainFa: 'おかあさん مناسب است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-drill-d3': {
      id: 'ex-stn-l02-opt-drill-d3',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-drill:exit',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'می‌خواهی با لحنی نرم بگویی «قشنگ است، نه؟» و تأیید بگیری. کدام جمله مناسب‌تر است؟',
      options: [
        {
          id: 'o1',
          label: 'きれいですか。',
        },
        {
          id: 'o2',
          label: 'きれいですね。',
        },
        {
          id: 'o3',
          label: 'きれいです。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'سؤال مستقیم می‌سازد.',
        o3: 'فقط جملهٔ خبری ساده است و درخواست تأیید را به‌تنهایی نمی‌رساند.',
      },
      feedback: {
        f1Fa: 'اطلاعات واقعاً می‌خواهی یا می‌خواهی طرف مقابل با برداشتت همراه شود؟',
        f2HintFa: 'برای گرفتن تأیید نرم، جمله را با ね تمام کن.',
        f3ExplainFa: 'きれいですね。 = «قشنگ است، نه؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-drill-d4': {
      id: 'ex-stn-l02-opt-drill-d4',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-drill:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'آیا ににん شکل معیارِ «دو نفر» در این فصل است؟',
      options: [
        {
          id: 'o1',
          label: 'نه — معتبرش ふたり است',
        },
        {
          id: 'o2',
          label: 'بله، ににん معتبر است',
        },
        {
          id: 'o3',
          label: 'نه — معتبرش よにん است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'تعمیم عدد に است؛ شکل ویژه ふたり.',
        o3: 'よにん چهار نفر است.',
      },
      feedback: {
        f1Fa: 'دو نفر شکلِ ویژه دارد؛ عدد + شمارنده برای یک و دو به‌کار نمی‌رود.',
        f2HintFa: 'چهار نفر الگوی عادیِ عدد + شمارنده است.',
        f3ExplainFa: 'ふたり — わたしと つまの ふたりです。',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-drill-d5': {
      id: 'ex-stn-l02-opt-drill-d5',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-drill:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'جملهٔ فصل قبل را کامل کن (معرفی مبدأ): かんこく__ きました。',
      options: [
        {
          id: 'o1',
          label: 'から',
        },
        {
          id: 'o2',
          label: 'の',
        },
        {
          id: 'o3',
          label: 'と',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'پیوند مالکیت/نوعِ اسم‌ها است.',
        o3: 'پیوند فهرست یا همراهی است.',
      },
      feedback: {
        f1Fa: 'مبدأ با ذره‌ای می‌آید که «از» را می‌رساند و بعد فعل آمدن.',
        f2HintFa: 'پیوندِ مالکیت و ذرهٔ فهرست، مبدأ را نمی‌رسانند.',
        f3ExplainFa: 'かんこくから きました。 — «از کره آمده‌ام.»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-drill-d6': {
      id: 'ex-stn-l02-opt-drill-d6',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-drill:exit',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'در یک موقعیت محترمانه می‌خواهی بپرسی «ایشان چه کسی هستند؟» کدام عبارت درست است؟',
      options: [
        {
          id: 'o1',
          label: 'あのかたは どなたですか。',
        },
        {
          id: 'o2',
          label: 'あのかたは どれですか。',
        },
        {
          id: 'o3',
          label: 'あのかたは なんにんですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'برای انتخاب شیء است.',
        o3: 'برای تعداد افراد است.',
      },
      feedback: {
        f1Fa: 'پرسش مؤدبانهٔ fm01: آن شخص + شکلِ محترمانهٔ «چه کسی» + دال پرسشی.',
        f2HintFa: 'پرسشِ کدام‌یک برای شیء است و پرسشِ تعداد برای شمارش، نه هویت.',
        f3ExplainFa: 'あのかたは どなたですか。',
      },
      assessmentRole: 'practice',
    },
    'ex-l02-exit-a-01': {
      id: 'ex-l02-exit-a-01',
      type: 'meaning-select',
      targetSkill: 'expression',
      targetConcept: 'chrk-gomenkudasai',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'هنوز پشت در هستی و می‌خواهی حضورت را اعلام کنی. چه می‌گویی؟',
      promptJa: 'ごめんください。',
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
          label: 'いただきます。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ادبِ لحظهٔ ورود است — بعد از باز شدن در.',
        o3: 'ادبِ پیش از خوردن یا نوشیدن است.',
      },
      feedback: {
        f1Fa: 'اول جای خودت را در آیین بازدید مشخص کن: هنوز پشت در هستی یا وارد شده‌ای؟',
        f2HintFa: 'عبارتِ پشت در، درخواستِ توجه میزبان است — نه ادبِ ورود و نه ادبِ پذیرایی.',
        f3ExplainFa: 'پاسخ درست: ごめんください。 — اعلام حضور پشت در.',
      },
      assessmentRole: 'mastery_M1',
    },
    'ex-l02-exit-a-02': {
      id: 'ex-l02-exit-a-02',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'voc-no',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«مدارکِ کار» را کامل کن: しごと__ しりょう',
      promptJa: 'しごとの しりょう',
      options: [
        {
          id: 'o1',
          label: 'の',
        },
        {
          id: 'o2',
          label: 'ね',
        },
        {
          id: 'o3',
          label: 'どの',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ذرهٔ پایانیِ تأیید است، نه پیوند اسم‌ها.',
        o3: 'شکل پرسشیِ همراه اسم است.',
      },
      feedback: {
        f1Fa: 'رابطهٔ «کار» و «مدارک» با همان نشانهٔ پیوندِ دو اسم ساخته می‌شود.',
        f2HintFa: 'یکی از این سه در پایان جمله می‌نشیند و دیگری پیش از اسمِ پرسشی می‌آید — هیچ‌کدام پیوند نیست.',
        f3ExplainFa: 'پاسخ درست: しごとの しりょう — پیوند の.',
      },
      assessmentRole: 'mastery_M1',
    },
    'ex-l02-exit-b-01': {
      id: 'ex-l02-exit-b-01',
      type: 'meaning-select',
      targetSkill: 'expression',
      targetConcept: 'chrk-ojamashimasu',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'میزبان تو را به ورود دعوت کرده و حالا وارد خانه می‌شوی. چه می‌گویی؟',
      promptJa: 'おじゃまします。',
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
          label: 'いただきます。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'اعلام حضورِ پشت در است.',
        o3: 'پیش از خوردن یا نوشیدن است.',
      },
      feedback: {
        f1Fa: 'در آمده‌ای و وارد می‌شوی — کدام لحظه از آیین بازدید است؟',
        f2HintFa: 'ادبِ ورود به فضای خصوصیِ دیگری، تعارفِ پذیرایی نیست و اعلامِ حضور پشت در هم نیست.',
        f3ExplainFa: 'پاسخ درست: おじゃまします。 — ادبِ لحظهٔ ورود.',
      },
      assessmentRole: 'mastery_M1',
    },
    'ex-l02-exit-b-02': {
      id: 'ex-l02-exit-b-02',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'voc-no',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«شرکتِ من» را کامل کن: わたし＿ かいしゃ',
      promptJa: 'わたしの かいしゃ',
      options: [
        {
          id: 'o1',
          label: 'の',
        },
        {
          id: 'o2',
          label: 'ね',
        },
        {
          id: 'o3',
          label: 'と',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ذرهٔ پایانیِ تأیید است.',
        o3: 'پیوند فهرستِ اسم‌ها است — «و».',
      },
      feedback: {
        f1Fa: 'پیوندِ مالکیت، همان نشانه‌ای است که «مدارکِ کار» را هم می‌سازد.',
        f2HintFa: 'ذرهٔ تأیید و ذرهٔ فهرست، هیچ‌کدام رابطهٔ «من ← شرکت» را نمی‌سازند.',
        f3ExplainFa: 'پاسخ درست: わたしの かいしゃ — پیوند の.',
      },
      assessmentRole: 'mastery_M1',
    },
    'ex-l02-exit-a-03': {
      id: 'ex-l02-exit-a-03',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-kono-n',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'چتر نزدیک گوینده است؛ «این چتر» را بساز.',
      promptJa: 'この かさ',
      options: [
        {
          id: 'o1',
          label: 'この かさ',
        },
        {
          id: 'o2',
          label: 'その かさ',
        },
        {
          id: 'o3',
          label: 'あの かさ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'مرجع نزدیک شنونده است.',
        o3: 'مرجع دور از هر دو نفر است.',
      },
      feedback: {
        f1Fa: 'نقطهٔ دید خودت را ملاک بگیر: چتر نزدیک چه کسی است؟',
        f2HintFa: 'شکلِ اشاره‌گر وصفی از فاصلهٔ مرجع نسبت به گوینده و شنونده پیروی می‌کند.',
        f3ExplainFa: 'پاسخ درست: この かさ — مرجع نزدیک گوینده.',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02-exit-a-04': {
      id: 'ex-l02-exit-a-04',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-kono-n',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«کدام مجله؟» را با شکلِ همراه اسم بساز: __ ざっし',
      promptJa: 'どの ざっし',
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
          label: 'これ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'شکل مستقل است — بدون اسم می‌آید.',
        o3: 'ضمیر اشارهٔ «این» است، نه پرسشی.',
      },
      feedback: {
        f1Fa: 'بعد از جای خالی چه می‌آید: اسم یا ذرهٔ موضوع؟',
        f2HintFa: 'پرسشِ «کدام» وقتی اسم در جمله هست، شکلِ وصفیِ خودش را می‌خواهد.',
        f3ExplainFa: 'پاسخ درست: どの ざっし — ردیف وصفی.',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02-exit-a-05': {
      id: 'ex-l02-exit-a-05',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-kore-sore-are',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'مالک آب را بپرس: これは ＿ みずですか。',
      promptJa: 'これは だれの みずですか。',
      options: [
        {
          id: 'o1',
          label: 'だれの',
        },
        {
          id: 'o2',
          label: 'どの',
        },
        {
          id: 'o3',
          label: 'それ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'پرسشِ «کدام + اسم» است.',
        o3: 'ضمیر اشارهٔ مستقل است — پرسش نمی‌سازد.',
      },
      feedback: {
        f1Fa: 'دنبال چه هستی: نام مالک، یا انتخاب از میان چند مورد؟',
        f2HintFa: 'پرسشِ مالک با واژهٔ «چه کسی» + نشانهٔ پیوند ساخته می‌شود.',
        f3ExplainFa: 'پاسخ درست: これは だれの みずですか。',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02-exit-b-03': {
      id: 'ex-l02-exit-b-03',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-kono-n',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'چتر در دست شنونده است؛ «آن چتر» را بساز.',
      promptJa: 'その かさ',
      options: [
        {
          id: 'o1',
          label: 'この かさ',
        },
        {
          id: 'o2',
          label: 'その かさ',
        },
        {
          id: 'o3',
          label: 'あの かさ',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'مرجع نزدیک گوینده است.',
        o3: 'مرجع دور از هر دو نفر است.',
      },
      feedback: {
        f1Fa: 'چتر در دستِ طرف مقابل است — از دید تو کجاست؟',
        f2HintFa: 'ردیفِ «آن» که کنار شنونده است، با ردیفِ نزدیک گوینده فرق دارد.',
        f3ExplainFa: 'پاسخ درست: その かさ — مرجع نزدیک شنونده.',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02-exit-b-04': {
      id: 'ex-l02-exit-b-04',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-kore-sore-are',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'به شیئی دور از هر دو نفر، بدون آوردن اسم، اشاره می‌کنی. کدام ضمیر؟',
      promptJa: 'あれ',
      options: [
        {
          id: 'o1',
          label: 'これ',
        },
        {
          id: 'o2',
          label: 'それ',
        },
        {
          id: 'o3',
          label: 'あれ',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: 'مرجع نزدیک گوینده است.',
        o2: 'مرجع نزدیک شنونده است.',
      },
      feedback: {
        f1Fa: 'شیء از هر دو نفر دور است — کدام ردیفِ فاصله؟',
        f2HintFa: 'ضمیرِ مستقلِ «آن» برای دورترین جایگاه، با «این» و «آنِ کنار تو» فرق دارد.',
        f3ExplainFa: 'پاسخ درست: あれ — دور از هر دو نفر و مستقل.',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02-exit-b-05': {
      id: 'ex-l02-exit-b-05',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-kore-sore-are',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«کدام‌یک؟» را بدون آوردن اسم کامل کن: ＿ ですか。',
      promptJa: 'どれですか。',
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
          label: 'この',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'شکل وصفی است — پیش از اسم می‌آید.',
        o3: 'واژهٔ «این» است، نه پرسشی.',
      },
      feedback: {
        f1Fa: 'بعد از جای خالی اسمی نیامده — کدام شکل بدون اسم می‌نشیند؟',
        f2HintFa: 'پرسشِ مستقلِ «کدام‌یک» شکلِ خودش را دارد؛ شکلِ وصفی اسم می‌خواهد.',
        f3ExplainFa: 'پاسخ درست: どれですか。',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02-exit-a-06': {
      id: 'ex-l02-exit-a-06',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-desune',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'می‌خواهی برداشت خود را با لحنی نرم برای تأیید مطرح کنی: これは みず＿。',
      promptJa: 'これは みずですね。',
      options: [
        {
          id: 'o1',
          label: 'ですか',
        },
        {
          id: 'o2',
          label: 'ですね',
        },
        {
          id: 'o3',
          label: 'ですの',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'پرسش اطلاعاتی می‌سازد.',
        o3: 'چنین ترکیبی در این سطح نیست.',
      },
      feedback: {
        f1Fa: 'فرق «سؤال واقعی» و «هم‌نما شدن با برداشتت»: کدام پایان، تأیید می‌خواهد؟',
        f2HintFa: 'پایانِ پرسشی اطلاعات می‌گیرد؛ برای درخواستِ تأیید، ذرهٔ پایانیِ همدلی می‌آید.',
        f3ExplainFa: 'پاسخ درست: これは みずですね。 — درخواست تأیید.',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02-exit-b-06': {
      id: 'ex-l02-exit-b-06',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-desune',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'می‌خواهی با لحنی نرم تأیید بگیری: その かさは わたしの かさ＿。',
      promptJa: 'その かさは わたしの かさですね。',
      options: [
        {
          id: 'o1',
          label: 'ですか',
        },
        {
          id: 'o2',
          label: 'ですね',
        },
        {
          id: 'o3',
          label: 'です。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'پرسش اطلاعاتی است.',
        o3: 'جملهٔ خبری ساده است — تأیید نمی‌خواهد.',
      },
      feedback: {
        f1Fa: 'جمله را خبریِ صاف بگویی یا با درخواستِ تأییدِ نرم ببندی؟',
        f2HintFa: 'ذرهٔ پایانیِ تأیید، جملهٔ مؤدبانه را به هم‌رسانیِ برداشت تبدیل می‌کند.',
        f3ExplainFa: 'پاسخ درست: その かさは わたしの かさですね。',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02-exit-a-07': {
      id: 'ex-l02-exit-a-07',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-haha',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'در گفت‌وگو با یکی از همکاران دربارهٔ مادرِ خودت حرف می‌زنی. کدام واژه؟',
      promptJa: 'はは',
      options: [
        {
          id: 'o1',
          label: 'はは',
        },
        {
          id: 'o2',
          label: 'おかあさん',
        },
        {
          id: 'o3',
          label: 'ちち',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'محترمانه برای مادرِ شخص دیگر است.',
        o3: 'پدر است، نه مادر.',
      },
      feedback: {
        f1Fa: 'مادرِ خودت در گفت‌وگو با فردی بیرون از خانواده — کدام لایهٔ ادب؟',
        f2HintFa: 'واژهٔ مادر در دو لایه است: فروستانانه برای خانوادهٔ خود، محترمانه برای خانوادهٔ دیگری.',
        f3ExplainFa: 'پاسخ درست: はは.',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02-exit-a-08': {
      id: 'ex-l02-exit-a-08',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-okaasan',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'دربارهٔ مادرِ دوستت با فردی بیرون از آن خانواده صحبت می‌کنی. کدام واژه؟',
      promptJa: 'おかあさん',
      options: [
        {
          id: 'o1',
          label: 'はは',
        },
        {
          id: 'o2',
          label: 'おかあさん',
        },
        {
          id: 'o3',
          label: 'おとうさん',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'فروستانانه برای مادرِ خودِ گوینده است.',
        o3: 'پدرِ دیگری است، نه مادر.',
      },
      feedback: {
        f1Fa: 'مادرِ خانوادهٔ دیگری — کدام لایهٔ ادب؟',
        f2HintFa: 'برای خانوادهٔ شخص دیگر، صورتِ محترمانه با پیشوند و پسوند ادب می‌آید.',
        f3ExplainFa: 'پاسخ درست: おかあさん.',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02-exit-a-09': {
      id: 'ex-l02-exit-a-09',
      type: 'meaning-select',
      targetSkill: 'structure',
      targetConcept: 'voc-futari',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«من و همسرم، دو نفریم»: わたしと つまの ＿です。',
      promptJa: 'わたしと つまの ふたりです。',
      options: [
        {
          id: 'o1',
          label: 'ふたり',
        },
        {
          id: 'o2',
          label: 'ににん',
        },
        {
          id: 'o3',
          label: 'よにん',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ترکیبِ عدد دو + شمارنده در این درس معیار نیست.',
        o3: 'چهار نفر است.',
      },
      feedback: {
        f1Fa: 'شمارشِ یک و دو نفر استثنا دارند — شکلِ ویژهٔ «دو نفر» کدام است؟',
        f2HintFa: 'شمارشِ دو نفر با واژه‌ای ویژه ساخته می‌شود، نه با ترکیبِ عدد و شمارنده.',
        f3ExplainFa: 'پاسخ درست: わたしと つまの ふたりです。',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02-exit-a-10': {
      id: 'ex-l02-exit-a-10',
      type: 'meaning-select',
      targetSkill: 'structure',
      targetConcept: 'voc-nannin',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«خانواده‌تان چند نفر است؟» را کامل کن: ごかぞくは ＿ ですか。',
      promptJa: 'ごかぞくは なんにんですか。',
      options: [
        {
          id: 'o1',
          label: 'なんにん',
        },
        {
          id: 'o2',
          label: 'だれ',
        },
        {
          id: 'o3',
          label: 'どれ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'پرسش هویت است.',
        o3: 'پرسشِ انتخابِ کدام‌یک است.',
      },
      feedback: {
        f1Fa: 'پرسشِ تعداد افراد — کدام واژه «چند نفر» را می‌رساند؟',
        f2HintFa: 'پرسشِ تعدادِ افراد ترکیبِ ویژهٔ خودش را دارد؛ با «چه کسی» و «کدام‌یک» فرق دارد.',
        f3ExplainFa: 'پاسخ درست: ごかぞくは なんにんですか。',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02-exit-b-07': {
      id: 'ex-l02-exit-b-07',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-chichi',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'در گفت‌وگو با همکار، برای «پدرم» کدام واژه را به کار می‌بری؟',
      promptJa: 'ちち',
      options: [
        {
          id: 'o1',
          label: 'ちち',
        },
        {
          id: 'o2',
          label: 'おとうさん',
        },
        {
          id: 'o3',
          label: 'あに',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'محترمانه برای پدرِ شخص دیگر است.',
        o3: 'برادر بزرگ‌تر است، نه پدر.',
      },
      feedback: {
        f1Fa: 'پدرِ خودت در گفت‌وگو با بیرونِ خانواده — کدام لایه؟',
        f2HintFa: 'مثل مادر، پدر هم دو لایه دارد: صورتِ ساده برای خود، محترمانه برای دیگری.',
        f3ExplainFa: 'پاسخ درست: ちち.',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02-exit-b-08': {
      id: 'ex-l02-exit-b-08',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-oniisan',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'دربارهٔ برادر بزرگ‌ترِ دوستت صحبت می‌کنی. کدام واژه؟',
      promptJa: 'おにいさん',
      options: [
        {
          id: 'o1',
          label: 'あに',
        },
        {
          id: 'o2',
          label: 'おにいさん',
        },
        {
          id: 'o3',
          label: 'おとうとさん',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'برادر بزرگ‌ترِ خودِ گوینده است.',
        o3: 'برادر کوچک‌ترِ شخص دیگر است.',
      },
      feedback: {
        f1Fa: 'برادر بزرگ‌ترِ شخص دیگر — کدام لایه و کدام نسبت سنی؟',
        f2HintFa: 'خواهر و برادرِ دیگری: صورتِ محترمانه؛ و سن نسبت به خودِ آن شخص سنجیده می‌شود.',
        f3ExplainFa: 'پاسخ درست: おにいさん.',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02-exit-b-09': {
      id: 'ex-l02-exit-b-09',
      type: 'meaning-select',
      targetSkill: 'structure',
      targetConcept: 'voc-hitori',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«یک نفر» را کامل کن: ＿です。',
      promptJa: 'ひとりです。',
      options: [
        {
          id: 'o1',
          label: 'ひとり',
        },
        {
          id: 'o2',
          label: 'いちにん',
        },
        {
          id: 'o3',
          label: 'ふたり',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'ترکیبِ عدد یک + شمارنده در این درس پاسخ درست نیست.',
        o3: 'دو نفر است.',
      },
      feedback: {
        f1Fa: 'شمارشِ یک نفر هم استثنا دارد — شکلِ ویژه‌اش کدام است؟',
        f2HintFa: 'یک و دو نفر شکلِ ویژه دارند؛ از سه نفر به بعد الگوی عدد + شمارنده می‌آید.',
        f3ExplainFa: 'پاسخ درست: ひとりです。',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02-exit-b-10': {
      id: 'ex-l02-exit-b-10',
      type: 'meaning-select',
      targetSkill: 'structure',
      targetConcept: 'voc-nannin',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: '«هفت نفر» به ژاپنی کدام است؟',
      promptJa: 'ななにん',
      options: [
        {
          id: 'o1',
          label: 'ななにん',
        },
        {
          id: 'o2',
          label: 'なな',
        },
        {
          id: 'o3',
          label: 'きゅうにん',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'عدد است بدون شمارندهٔ افراد.',
        o3: 'نُه نفر است.',
      },
      feedback: {
        f1Fa: 'عدد هفت + شمارندهٔ افراد — ترکیبِ پایهٔ این فصل کدام است؟',
        f2HintFa: 'عدد و شمارنده را با هم بگو؛ عددِ تنها، شمارشِ کامل نمی‌سازد.',
        f3ExplainFa: 'پاسخ درست: ななにん (صورت معتبرِ دیگر: しちにん).',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02-exit-a-11': {
      id: 'ex-l02-exit-a-11',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'kj-6bcd',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'در واژهٔ お母さん کدام کانجی معنای «مادر» را نشان می‌دهد؟',
      promptJa: 'お母さん',
      options: [
        {
          id: 'o1',
          label: '母',
        },
        {
          id: 'o2',
          label: '父',
        },
        {
          id: 'o3',
          label: '人',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'کانجی پدر است.',
        o3: 'کانجی شخص است (fm01).',
      },
      feedback: {
        f1Fa: 'شکلِ کانجیِ مادر — همان که در واژهٔ فروستانانه هم دیده می‌شود.',
        f2HintFa: 'دو کانجیِ این فصل یکی مادر و یکی پدر است؛ شخص هم از فصل قبل آشناست.',
        f3ExplainFa: 'پاسخ درست: 母.',
      },
      assessmentRole: 'mastery_M5',
    },
    'ex-l02-exit-a-12': {
      id: 'ex-l02-exit-a-12',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'kj-7236',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'در واژهٔ お父さん کدام کانجی معنای «پدر» را نشان می‌دهد؟',
      promptJa: 'お父さん',
      options: [
        {
          id: 'o1',
          label: '母',
        },
        {
          id: 'o2',
          label: '父',
        },
        {
          id: 'o3',
          label: '人',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'کانجی مادر است.',
        o3: 'کانجی شخص است (fm01).',
      },
      feedback: {
        f1Fa: 'شکلِ کانجیِ پدر — همان که در واژهٔ فروستانانه هم دیده می‌شود.',
        f2HintFa: 'کانجیِ پدر با کانجیِ مادر فرق دارد و شخص از فصل قبل است.',
        f3ExplainFa: 'پاسخ درست: 父.',
      },
      assessmentRole: 'mastery_M5',
    },
    'ex-l02-exit-b-11': {
      id: 'ex-l02-exit-b-11',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'kj-6bcd',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کانجیِ «مادر» را انتخاب کن。',
      promptJa: '母',
      options: [
        {
          id: 'o1',
          label: '母',
        },
        {
          id: 'o2',
          label: '父',
        },
        {
          id: 'o3',
          label: '人',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'پدر است.',
        o3: 'شخص است.',
      },
      feedback: {
        f1Fa: 'کانجیِ مادر — همان شکلِ مشترکِ دو واژهٔ مادرِ این فصل.',
        f2HintFa: 'با کانجیِ پدر و کانجیِ شخص اشتباهش نکن.',
        f3ExplainFa: 'پاسخ درست: 母.',
      },
      assessmentRole: 'mastery_M5',
    },
    'ex-l02-exit-b-12': {
      id: 'ex-l02-exit-b-12',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'kj-7236',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کانجیِ «پدر» را انتخاب کن。',
      promptJa: '父',
      options: [
        {
          id: 'o1',
          label: '母',
        },
        {
          id: 'o2',
          label: '父',
        },
        {
          id: 'o3',
          label: '人',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'مادر است.',
        o3: 'شخص است.',
      },
      feedback: {
        f1Fa: 'کانجیِ پدر — همان شکلِ مشترکِ دو واژهٔ پدرِ این فصل.',
        f2HintFa: 'با کانجیِ مادر و کانجیِ شخص اشتباهش نکن.',
        f3ExplainFa: 'پاسخ درست: 父.',
      },
      assessmentRole: 'mastery_M5',
    },
  },
  mastery: {
    weights: {
      M1: 0.15,
      M2: 0.25,
      M3: 0.15,
      M4: 0.3,
      M5: 0.15,
    },
    weakPointMap: {
      M1: ['stn-l02-02-visit-expr', 'stn-l02-03-vocab-work'],
      M2: ['stn-l02-13-grammar-kono', 'stn-l02-14-grammar-kore'],
      M3: ['stn-l02-15-grammar-ne'],
      M4: [
        'stn-l02-16-vocab-family-own',
        'stn-l02-17-vocab-family-polite',
        'stn-l02-22-vocab-count-people',
        'stn-l02-23-expr-family-size',
      ],
      M5: ['stn-l02-26-kanji-haha', 'stn-l02-27-kanji-chichi'],
    },
    measureLabelsFa: {
      M1: 'عبارت‌های بازدید و پیوند اسم',
      M2: 'اشاره و انتخاب',
      M3: 'کارکرد جمله',
      M4: 'خانواده و شمارش',
      M5: 'کانجی',
    },
  },
  units: [
    {
      slug: 'les-l02-1',
      titleFa: 'درس ۱ — بازدید: صحنهٔ در، عبارت‌های ادب، واژگان کار/اشیا/نوشیدنی، بازخوانی متنی،',
      summaryFa: 'مکالمهٔ بازدید → تمرین موقعیتی → انتقال (تولید نیمه‌هدایت‌شده)',
      stationSlugs: [
        'stn-l02-01-anchor',
        'stn-l02-02-visit-expr',
        'stn-l02-03-vocab-work',
        'stn-l02-04-vocab-objects',
        'stn-l02-05-vocab-visit-words',
        'stn-l02-06-vocab-drinks',
        'stn-l02-07-listen-visit',
        'stn-l02-08-practice-visit',
        'stn-l02-09-transfer-visit',
      ],
    },
    {
      slug: 'les-l02-2',
      titleFa: 'درس ۲ — اشاره: عکس خانواده، نقشهٔ こ/そ/あ/ど، شخص و هویت، دو گرامرِ اشاره و ね (ایست',
      summaryFa: 'اشاره و پرسش هویت → گرامر → کارکرد جمله (ね)',
      stationSlugs: [
        'stn-l02-10-reconnect',
        'stn-l02-11-vocab-dem-grid',
        'stn-l02-12-vocab-person',
        'stn-l02-13-grammar-kono',
        'stn-l02-14-grammar-kore',
        'stn-l02-15-grammar-ne',
      ],
    },
    {
      slug: 'les-l02-3',
      titleFa: 'درس ۳ — خانواده: واژه‌های فروستانانه و محترمانه، فهرست‌سازی و کشیدگی واکه‌ها (ای',
      summaryFa: 'واژگان خانواده (دو لایهٔ ادب) → فهرست‌سازی と → آگاهی نوشتاری کشیدگی',
      stationSlugs: [
        'stn-l02-16-vocab-family-own',
        'stn-l02-17-vocab-family-polite',
        'stn-l02-18-vocab-family-aggregate',
        'stn-l02-19-listen-family',
      ],
    },
    {
      slug: 'les-l02-4',
      titleFa: 'درس ۴ — اعداد و شمارش: عددها، اعداد مرکب، شمارش افراد، پرسش تعداد، تمرین ترکیبی ',
      summaryFa: 'سیستم عددی → شمارش افراد → پرسش اجتماعی → انتقال خانواده',
      stationSlugs: [
        'stn-l02-20-vocab-numbers',
        'stn-l02-21-vocab-numbers-comp',
        'stn-l02-22-vocab-count-people',
        'stn-l02-23-expr-family-size',
        'stn-l02-24-practice-mixed',
        'stn-l02-25-transfer-family',
      ],
    },
    {
      slug: 'les-l02-5',
      titleFa: 'درس ۵ — کانجی و ارزیابی پایانی: 母 و 父 با واژه‌های anchor (ایستگاه‌های ۲۶-۲۷)؛ ار',
      summaryFa: 'تشخیص کانجی درون واژه‌های anchor → ارزیابی پایانی مسیر اصلی (فرم‌های A و B)',
      stationSlugs: ['stn-l02-26-kanji-haha', 'stn-l02-27-kanji-chichi'],
    },
    {
      slug: 'les-l02-6',
      titleFa: 'گروه تقویتی (اختیاری): درخت کامل خانواده، تشخیص کانجی اعداد و دریل تمایزها (ایست',
      summaryFa: 'مرجع کامل خانواده + تشخیص کانجی اعداد + بازیابی تمایزها (بدون کارت تازه)',
      stationSlugs: ['stn-l02-opt-family-tree', 'stn-l02-opt-number-kanji', 'stn-l02-opt-drill'],
    },
  ],
  prerequisiteChapterSlug: 'first-meeting-01',
  pedagogicalStandard: {
    id: 'HANASO-PEDAGOGICAL-STANDARD',
    version: '1.0.0',
  },
} as Chapter;
