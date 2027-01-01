/**
 * HANASO — Chapter: n5-lesson-02 «このひとは だれですか» — booklet lesson 2 in full
 * (MISSION-6 redesign, 2027-01-01 — replaces chapter 2A «پیش در خانهٔ یامادا: اشاره‌گرها»).
 *
 * GENERATED MODULE — do not hand-edit: the source of truth is
 * content/lesson-engine/n5-lesson-02.yaml (authored with the hanaso-chapter-authoring Skill 2.0.0
 * from the owner's booklet lesson 2: all 17 dialogue turns with the booklet cast ラジ / あんどう)
 * compiled through compileEngineChapter, with the documented publish-time post-processing recorded in
 * scripts/lesson-engine/publish-n5l02.ts (pedagogicalStandard, scene copy, mastery weights).
 * Regenerate with: pnpm --filter web exec tsx scripts/lesson-engine/publish-n5l02.ts
 *
 * The chapter: a read-only dialogue anchor, topic-specialised vocabulary / expression / grammar
 * stations (pointers, family, numbers, counting people), one kanji station (母), practice, transfer,
 * an optional review and a 12-item mastery bank (M4 = real listening on the 17 booklet lines),
 * prerequisite first-meeting-01.
 */
import type { Chapter } from '../types';

export const CHAPTER_N5_LESSON_02: Chapter = {
  slug: 'n5-lesson-02',
  levelCode: 'L2',
  titleFa: 'این شخص کیست؟',
  canDoFa:
    'هنگام بازدید از خانهٔ کسی درست سلام و تعارف می‌کند؛ با «この/その/あの» و «これ/それ/あれ» به چیزها اشاره می‌کند؛ اعضای خانوادهٔ خود و دیگران را درست می‌نامد و تعداد آدم‌ها را می‌شمارد.',
  summaryFa:
    'راج — همکارِ آندو — شب با مدارکِ کارِ فردا به خانهٔ او می‌آید: در را می‌زند، خودش را معرفی می‌کند، آندو او را به داخل دعوت می‌کند و چای تعارف می‌کند؛ راج عکسِ خانواده را می‌بیند، دربارهٔ اعضای آن می‌پرسد و تعدادشان را می‌شمارد.',
  dialogueSlug: 'n5-lesson-02',
  orderInLevel: 2,
  estMinutes: 157,
  estLoad: 'heavy',
  sceneFa:
    'خانهٔ آندو، شب — راج (همکارِ آندو از همان شرکت) با مدارکِ کارِ فردا به دیدنش آمده؛ آندو در را باز می‌کند، او را به داخل دعوت می‌کند و چای تعارف می‌کند؛ راج عکسِ خانواده را می‌بیند و دربارهٔ آن می‌پرسد.',
  words: [
    {
      id: 'voc-iie',
      term: 'いいえ',
      readingKana: 'いいえ',
      romaji: 'iie',
      meaningFa: 'نه؛ قربان (پاسخ مؤدبانه)',
      surfaceInLine: 'いいえ',
      noteFa:
        'برای «نه» گفتن؛ در پاسخ به تشکر هم می‌آید و آن‌جا یعنی «قربان»، نه رد کردن. خطای رایج: واکهٔ اول را کوتاه می‌خوانند؛ «いい» کشیده است. مثال: «いいえ、わたしは せんせいでは ありません。»',
      lineRef: 's-n5-lesson-02-l7',
      fsrs: {
        w: 'w-voc-iie',
        s: 's-voc-iie',
      },
    },
    {
      id: 'voc-onaji',
      term: 'おなじ',
      readingKana: 'おなじ',
      romaji: 'onaji',
      meaningFa: 'یکسان، همان',
      surfaceInLine: 'おなじ',
      noteFa:
        'پیش از اسم می‌آید و می‌گوید آن اسم با چیز دیگری یکی است؛ مثل «همان» در فارسی. خطای رایج: آن را پس از اسم می‌گذارند؛ در ژاپنی پیش از اسم است. مثال: «おなじ だいがくです。»',
      lineRef: 's-n5-lesson-02-l3',
      fsrs: {
        w: 'w-voc-onaji',
        s: 's-voc-onaji',
      },
    },
    {
      id: 'voc-no',
      term: 'の',
      readingKana: 'の',
      romaji: 'no',
      meaningFa: 'ِ / از (دو اسم را به هم وصل می‌کند)',
      surfaceInLine: 'の',
      noteFa:
        'پس از اسمِ اول می‌آید و آن را به اسمِ دوم وصل می‌کند: «かいしゃの しごと» یعنی «کارِ شرکت»، «わたしの かいしゃ» یعنی «شرکتِ من». خطای رایج: آن را پیش از اسمِ اول گذاشتن («のかいしゃ»).',
      exampleJa: 'あしたの しごとです。',
      exampleReading: 'ashita no shigoto desu',
      exampleFa: 'کارِ فرداست.',
      lineRef: 's-n5-lesson-02-l3',
      fsrs: {
        w: 'w-voc-no',
        s: 's-voc-no',
      },
    },
    {
      id: 'voc-kaisha',
      term: 'かいしゃ',
      readingKana: 'かいしゃ',
      romaji: 'kaisha',
      meaningFa: 'شرکت',
      surfaceInLine: 'かいしゃ',
      image: '/images/vocab/voc-kaisha.webp',
      imageAltFa: 'شرکت',
      noteFa:
        'محل کار؛ مجموعه‌ای که افراد در آن با هم کار می‌کنند. خطای رایج: «しゃ» را دو حرف جدا می‌خوانند؛ یک هجای ترکیبی است. مثال: «わたしの かいしゃです。»',
      lineRef: 's-n5-lesson-02-l3',
      fsrs: {
        w: 'w-voc-kaisha',
        s: 's-voc-kaisha',
      },
    },
    {
      id: 'voc-shigoto',
      term: 'しごと',
      readingKana: 'しごと',
      romaji: 'shigoto',
      meaningFa: 'کار، شغل',
      surfaceInLine: 'しごと',
      image: '/images/vocab/voc-shigoto.webp',
      imageAltFa: 'کار',
      noteFa:
        'هم «کار» به‌معنای وظیفه و هم «شغل». با «かいしゃ» فرق دارد: کار آن‌چه انجام می‌دهی است، شرکت جایی که در آن کار می‌کنی. مثال: «あしたの しごとです。»',
      lineRef: 's-n5-lesson-02-l5',
      fsrs: {
        w: 'w-voc-shigoto',
        s: 's-voc-shigoto',
      },
    },
    {
      id: 'voc-shiryou',
      term: 'しりょう',
      readingKana: 'しりょう',
      romaji: 'shiryou',
      meaningFa: 'مدارک، اطلاعات',
      surfaceInLine: 'しりょう',
      image: '/images/vocab/voc-shiryou.webp',
      imageAltFa: 'مدارک',
      noteFa:
        'برگه‌ها و فایل‌هایی که برای یک کار لازم است؛ «مدارک». خطای رایج: «りょう» را دو هجا می‌خوانند؛ یک هجای ترکیبی با واکهٔ کشیده است. مثال: «あしたの しりょうです。»',
      lineRef: 's-n5-lesson-02-l5',
      fsrs: {
        w: 'w-voc-shiryou',
        s: 's-voc-shiryou',
      },
    },
    {
      id: 'voc-zasshi',
      term: 'ざっし',
      readingKana: 'ざっし',
      romaji: 'zasshi',
      meaningFa: 'مجله',
      surfaceInLine: 'ざっし',
      image: '/images/vocab/voc-zasshi.webp',
      imageAltFa: 'مجله',
      noteFa:
        'نشریهٔ دوره‌ای با عکس و مقاله؛ «مجله». خطای رایج: «っ» کوچک را نادیده می‌گیرند؛ صدای «س» دوبار و پشت‌سرهم شنیده می‌شود. مثال: «ラジさんの ざっしです。»',
      exampleJa: 'ラジさんの ざっしです。',
      exampleFa: 'مجلهٔ راج‌سان است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-zasshi',
        s: 's-voc-zasshi',
      },
    },
    {
      id: 'voc-shimbun',
      term: 'しんぶん',
      readingKana: 'しんぶん',
      romaji: 'shinbun',
      meaningFa: 'روزنامه',
      surfaceInLine: 'しんぶん',
      image: '/images/vocab/voc-shimbun.webp',
      imageAltFa: 'روزنامه',
      noteFa:
        'نشریهٔ روزانه؛ «روزنامه». با «ざっし» (مجله) اشتباه نشود؛ روزنامه هر روز چاپ می‌شود و مجله گاه‌به‌گاه. خطای رایج: «ん» را «ぬ» می‌خوانند؛ «ん» صدای بینی است. مثال: «せんせいの しんぶんです。»',
      exampleJa: 'せんせいの しんぶんです。',
      exampleFa: 'روزنامهٔ معلم است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-shimbun',
        s: 's-voc-shimbun',
      },
    },
    {
      id: 'voc-shashin',
      term: 'しゃしん',
      readingKana: 'しゃしん',
      romaji: 'shashin',
      meaningFa: 'عکس',
      surfaceInLine: 'しゃしん',
      noteFa:
        'تصویری که با دوربین گرفته می‌شود؛ «عکس». خطای رایج: «しゃ» را «しや» می‌خوانند؛ در این واژه یک هجای ترکیبی است. مثال: «せんせいの しゃしんです。»',
      exampleJa: 'せんせいの しゃしんです。',
      exampleFa: 'عکسِ معلم است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-shashin',
        s: 's-voc-shashin',
      },
    },
    {
      id: 'voc-kasa',
      term: 'かさ',
      readingKana: 'かさ',
      romaji: 'kasa',
      meaningFa: 'چتر',
      surfaceInLine: 'かさ',
      image: '/images/vocab/voc-kasa.webp',
      imageAltFa: 'چتر',
      noteFa:
        'برای حفاظت از باران و آفتاب؛ «چتر». با «かばん» (کیف) اشتباه نشود؛ چتر را باز می‌کنیم و کیف را در دست می‌گیریم. مثال: «わたしの かさです。»',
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
      term: 'かばん',
      readingKana: 'かばん',
      romaji: 'kaban',
      meaningFa: 'کیف، کیف دستی',
      surfaceInLine: 'かばん',
      image: '/images/vocab/voc-kaban.webp',
      imageAltFa: 'کیف',
      noteFa:
        'کیفی که در دست حمل می‌کنیم؛ برای کتاب و مدارک. خطای رایج: «ば» را «は» می‌خوانند؛ علامتِ ریز روی آن صدای «ب» می‌دهد. مثال: «ラジさんの かばんです。»',
      exampleJa: 'ラジさんの かばんです。',
      exampleFa: 'کیفِ راج‌سان است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-kaban',
        s: 's-voc-kaban',
      },
    },
    {
      id: 'voc-ashita',
      term: 'あした',
      readingKana: 'あした',
      romaji: 'ashita',
      meaningFa: 'فردا',
      surfaceInLine: 'あした',
      noteFa:
        'زمانِ «فردا»؛ در جمله جای زمان را می‌سازد، مثل «فردا در شرکت». برای وصل‌شدن به اسم، «の» می‌گیرد و پس از آن اسم می‌آید، مثل «کارِ فردا». خطای رایج: «の» را جا می‌اندازند. مثال: «あしたの しごとです。»',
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
      meaningFa: 'آه (فهمیدن/تشکر)',
      surfaceInLine: 'ああ',
      noteFa:
        'نشانهٔ فهمیدن یا شناختن؛ مثل «آه!» در فارسی. خطای رایج: یکی از دو «あ» را جا می‌اندازند؛ دو «あ» با هم کشیده خوانده می‌شود. مثال: «ああ、そうですか。»',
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
      meaningFa: 'بفرمایید؛ لطفاً',
      surfaceInLine: 'どうぞ',
      noteFa:
        'برای تعارف کردن چیزی یا جایی به دیگری؛ «بفرمایید». تنها و بدون اسم هم کامل است. با «おねがいします» (درخواست) فرق دارد؛ «どうぞ» تعارفِ گوینده است. مثال: «どうぞ。»',
      lineRef: 's-n5-lesson-02-l10',
      fsrs: {
        w: 'w-voc-doozo',
        s: 's-voc-doozo',
      },
    },
    {
      id: 'voc-hairu',
      term: 'はいる',
      readingKana: 'はいる',
      romaji: 'hairu',
      meaningFa: 'وارد شدن',
      surfaceInLine: 'はいって',
      noteFa:
        'فعلِ «وارد شدن» به خانه یا اتاق. خطای رایج: «は» آغازین را مثل نشانهٔ موضوع می‌خوانند؛ اینجا مانند «はい» خوانده می‌شود. در دعوتِ مؤدبانهٔ همین مکالمه شکل «はいって» آن آمده است. مثال: «どうぞ はいってください。» یعنی «بفرمایید وارد شوید».',
      lineRef: 's-n5-lesson-02-l8',
      fsrs: {
        w: 'w-voc-hairu',
        s: 's-voc-hairu',
      },
    },
    {
      id: 'voc-ocha',
      term: 'おちゃ',
      readingKana: 'おちゃ',
      romaji: 'ocha',
      meaningFa: 'چای',
      surfaceInLine: 'おちゃ',
      image: '/images/vocab/voc-ocha.webp',
      imageAltFa: 'چای',
      noteFa:
        'نوشیدنیِ گرم از برگِ چای؛ «چای». «お» آغازین نشانهٔ احترام است. خطای رایج: «お» را حذف می‌کنند؛ در گفتار مؤدبانه «おちゃ» کامل گفته می‌شود. مثال: «おちゃです。どうぞ。»',
      lineRef: 's-n5-lesson-02-l10',
      fsrs: {
        w: 'w-voc-ocha',
        s: 's-voc-ocha',
      },
    },
    {
      id: 'voc-mizu',
      term: 'みず',
      readingKana: 'みず',
      romaji: 'mizu',
      meaningFa: 'آب',
      surfaceInLine: 'みず',
      image: '/images/vocab/voc-mizu.webp',
      imageAltFa: 'آب',
      noteFa:
        'آبِ نوشیدنی؛ «آب». برای آب‌میوه از واژهٔ دیگری استفاده می‌شود. خطای رایج: «ず» را «す» می‌خوانند؛ علامتِ ریز روی آن صدای «ز» می‌دهد، نه «س». مثال: «みずです。どうぞ。»',
      exampleJa: 'みずです。どうぞ。',
      exampleFa: 'آب است. بفرمایید.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-mizu',
        s: 's-voc-mizu',
      },
    },
    {
      id: 'voc-koocha',
      term: 'こうちゃ',
      readingKana: 'こうちゃ',
      romaji: 'koucha',
      meaningFa: 'چای سیاه',
      surfaceInLine: 'こうちゃ',
      image: '/images/vocab/voc-koocha.webp',
      imageAltFa: 'چای سیاه',
      noteFa:
        'چای سیاه؛ برگِ تخمیرشدهٔ چای. با «おちゃ» فرق دارد و «こう» کشیده خوانده می‌شود. خطای رایج: «う» را کوتاه می‌خوانند. مثال: «こうちゃです。どうぞ。»',
      exampleJa: 'こうちゃです。どうぞ。',
      exampleFa: 'چای سیاه است. بفرمایید.',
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
      image: '/images/vocab/voc-juusu.webp',
      imageAltFa: 'آب‌میوه',
      noteFa:
        'نوشیدنی از میوه؛ واژه‌ای وام‌گرفته از انگلیسی و با کاتاکانا نوشته می‌شود. خطای رایج: علامت کشیدگی «ー» را نمی‌خوانند؛ واکهٔ «ス» کشیده است. مثال: «ジュースです。どうぞ。»',
      exampleJa: 'ジュースです。どうぞ。',
      exampleFa: 'آب‌میوه است. بفرمایید.',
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
      meaningFa: 'این (پیش از اسم)',
      surfaceInLine: 'この',
      noteFa:
        'برای اشاره به چیزی نزدیک گوینده؛ پیش از اسم می‌آید و اسم را مشخص می‌کند: «このかばん». خطای رایج: بدون اسم به‌کار می‌رود؛ در ژاپنی پس از «この» یک اسم لازم است. مثال: «このかばんです。»',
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
      meaningFa: 'آن (نزدیک شنونده؛ پیش از اسم)',
      surfaceInLine: 'その',
      noteFa:
        'برای اشاره به چیزی نزدیک شنونده؛ پیش از اسم می‌آید. خطای رایج: برای چیز نزدیک گوینده هم «その» را به‌کار می‌برند؛ آن‌جا «この» است. مثال: «そのかさです。»',
      exampleJa: 'そのかさです。',
      exampleFa: 'آن چتر است.',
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
      meaningFa: 'آن (دور از هر دو؛ پیش از اسم)',
      surfaceInLine: 'あの',
      noteFa:
        'برای اشاره به چیزی دور از گوینده و شنونده؛ پیش از اسم می‌آید. خطای رایج: «あの» را به‌جای «その» برای چیز نزدیک شنونده به‌کار می‌برند. مثال: «あのかいしゃです。»',
      exampleJa: 'あのかいしゃです。',
      exampleFa: 'آن شرکت است.',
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
      meaningFa: 'کدام (پیش از اسم)',
      surfaceInLine: 'どの',
      noteFa:
        'پرسشی؛ برای پرسیدن «کدام» پیش از اسم می‌آید و اسم را مشخص می‌کند. خطای رایج: بدون اسم به‌کار می‌رود؛ در ژاپنی پس از «どの» اسم لازم است. مثال: «どのかばんですか。»',
      exampleJa: 'どのかばんですか。',
      exampleFa: 'کدام کیف است؟',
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
      meaningFa: 'این (تنها، بدون اسم)',
      surfaceInLine: 'これ',
      noteFa:
        'برای اشاره به چیزی نزدیک گوینده؛ تنها می‌ایستد و اسم نمی‌گیرد. با «この» فرق دارد: «この» پیش از اسم می‌آید، «これ» جای اسم را می‌گیرد. مثال: «これは かばんです。»',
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
      meaningFa: 'آن (نزدیک شنونده، تنها)',
      surfaceInLine: 'それ',
      noteFa:
        'برای اشاره به چیزی نزدیک شنونده؛ جای اسم را می‌گیرد و اسم پس از آن نمی‌آید. خطای رایج: آن را با «その» جابه‌جا می‌کنند؛ «その» اسم می‌خواهد. مثال: «それは みずですか。»',
      exampleJa: 'それは みずですか。',
      exampleFa: 'آن آب است؟',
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
      meaningFa: 'آن (دور، تنها)',
      surfaceInLine: 'あれ',
      noteFa:
        'برای اشاره به چیزی دور از گوینده و شنونده؛ تنها می‌ایستد. خطای رایج: «あれ» را با «あの» جابه‌جا می‌کنند؛ «あの» پیش از اسم می‌آید. مثال: «あれは かいしゃです。»',
      exampleJa: 'あれは かいしゃです。',
      exampleFa: 'آن شرکت است.',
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
      meaningFa: 'کدام‌یک (تنها)',
      surfaceInLine: 'どれ',
      noteFa:
        'پرسشی؛ برای پرسیدن «کدام‌یک» وقتی از میان چند چیز انتخاب می‌کنی. با «どの» فرق دارد: «どの» پیش از اسم می‌آید، «どれ» تنها. مثال: «どれですか。»',
      exampleJa: 'どれですか。',
      exampleFa: 'کدام‌یک است؟',
      lineRef: '',
      fsrs: {
        w: 'w-voc-dore',
        s: 's-voc-dore',
      },
    },
    {
      id: 'voc-hito',
      term: 'ひと',
      readingKana: 'ひと',
      romaji: 'hito',
      meaningFa: 'شخص، آدم',
      surfaceInLine: 'ひと',
      image: '/images/vocab/voc-hito.webp',
      imageAltFa: 'شخص',
      noteFa:
        'انسان؛ برای اشاره به یک شخص. خطای رایج: شکل «ひ» با «し» اشتباه می‌شود؛ «ひ» یک حلقهٔ باز در پایین دارد. مثال: «あのひとです。»',
      lineRef: 's-n5-lesson-02-l11',
      fsrs: {
        w: 'w-voc-hito',
        s: 's-voc-hito',
      },
    },
    {
      id: 'voc-haha',
      term: '母',
      readingKana: 'はは',
      romaji: 'haha',
      meaningFa: 'مادرِ خودم',
      surfaceInLine: 'はは',
      termFurigana: '母[はは]',
      image: '/images/vocab/voc-haha.webp',
      imageAltFa: 'مادرِ خودم',
      noteFa:
        'واژهٔ مادر برای خانوادهٔ خودِ گوینده؛ وقتی از مادرِ خودت حرف می‌زنی. خطای رایج: «はは» را برای مادرِ شخص دیگری هم به‌کار می‌برند؛ آن‌جا شکل مؤدبانه لازم است. مثال: «わたしの ははです。»',
      lineRef: 's-n5-lesson-02-l12',
      fsrs: {
        w: 'w-voc-haha',
        s: 's-voc-haha',
      },
    },
    {
      id: 'voc-okaasan',
      term: 'お母さん',
      readingKana: 'おかあさん',
      romaji: 'okaasan',
      meaningFa: 'مادرِ دیگری (خطاب مؤدبانه)',
      surfaceInLine: 'おかあさん',
      termFurigana: 'お母さん[おかあさん]',
      image: '/images/vocab/voc-okaasan.webp',
      imageAltFa: 'مادرِ شخص دیگر',
      noteFa:
        'شکل مؤدبانه؛ برای مادرِ شخص دیگری یا خطاب مستقیم به مادر. با «はは» فرق دارد که برای مادرِ خودِ گوینده است. خطای رایج: «かあ» را کوتاه می‌خوانند؛ دو هجا و کشیده است. مثال: «ラジさんの おかあさんです。»',
      lineRef: 's-n5-lesson-02-l13',
      fsrs: {
        w: 'w-voc-okaasan',
        s: 's-voc-okaasan',
      },
    },
    {
      id: 'voc-kiree',
      term: 'きれい',
      readingKana: 'きれい',
      romaji: 'kiree',
      meaningFa: 'زیبا، تمیز',
      surfaceInLine: 'きれい',
      noteFa:
        'هم «زیبا» برای ظاهر و هم «تمیز» برای جا و چیز؛ پیش از «です» می‌آید. خطای رایج: «れい» را کوتاه می‌خوانند؛ واکهٔ آخر کشیده است. مثال: «だいがくは きれいです。»',
      lineRef: 's-n5-lesson-02-l13',
      fsrs: {
        w: 'w-voc-kiree',
        s: 's-voc-kiree',
      },
    },
    {
      id: 'voc-otooto',
      term: 'おとうと',
      readingKana: 'おとうと',
      romaji: 'otouto',
      meaningFa: 'برادر کوچک‌ترِ خودم',
      surfaceInLine: 'おとうとさん',
      image: '/images/vocab/voc-otooto.webp',
      imageAltFa: 'برادر کوچک‌تر',
      noteFa:
        'برادر کوچک‌ترِ خودِ گوینده؛ دربارهٔ خانوادهٔ خودت. در پرسش دربارهٔ برادر کوچک‌ترِ دیگری شکل مؤدبانه‌تر به‌کار می‌رود. خطای رایج: «お» و «う» کشیده را کوتاه می‌خوانند. مثال: «わたしの おとうとです。»',
      lineRef: 's-n5-lesson-02-l13',
      fsrs: {
        w: 'w-voc-otooto',
        s: 's-voc-otooto',
      },
    },
    {
      id: 'voc-kazoku',
      term: 'かぞく',
      readingKana: 'かぞく',
      romaji: 'kazoku',
      meaningFa: 'خانواده',
      surfaceInLine: 'ごかぞく',
      image: '/images/vocab/voc-kazoku.webp',
      imageAltFa: 'خانواده',
      noteFa:
        'خانواده؛ مجموعهٔ اعضای خانواده. در پرسش دربارهٔ خانوادهٔ دیگری «ご» مؤدبانه پیش از آن می‌آید: «ごかぞく». خطای رایج: «ご» را برای خانوادهٔ خود هم به‌کار می‌برند. مثال: «わたしの かぞくです。»',
      lineRef: 's-n5-lesson-02-l15',
      fsrs: {
        w: 'w-voc-kazoku',
        s: 's-voc-kazoku',
      },
    },
    {
      id: 'voc-nannin',
      term: 'なんにん',
      readingKana: 'なんにん',
      romaji: 'nannin',
      meaningFa: 'چند نفر',
      surfaceInLine: 'なんにん',
      noteFa:
        'برای پرسیدن تعداد آدم‌ها؛ یعنی «چند نفر». خطای رایج: آن را برای شمارش چیزها به‌کار می‌برند؛ برای آدم‌ها است. مثال: «なんにんですか。»',
      lineRef: 's-n5-lesson-02-l15',
      fsrs: {
        w: 'w-voc-nannin',
        s: 's-voc-nannin',
      },
    },
    {
      id: 'voc-ani',
      term: 'あに',
      readingKana: 'あに',
      romaji: 'ani',
      meaningFa: 'برادر بزرگ‌ترِ خودم',
      surfaceInLine: 'あに',
      image: '/images/vocab/voc-ani.webp',
      imageAltFa: 'برادر بزرگ‌تر',
      noteFa:
        'برادر بزرگ‌ترِ خودِ گوینده؛ برای خانوادهٔ خودت. در پرسش دربارهٔ برادر بزرگ‌ترِ دیگری شکل مؤدبانه لازم است. خطای رایج: «に» را «み» می‌خوانند؛ شکل این دو به هم شبیه است. مثال: «わたしの あにです。»',
      lineRef: 's-n5-lesson-02-l14',
      fsrs: {
        w: 'w-voc-ani',
        s: 's-voc-ani',
      },
    },
    {
      id: 'voc-oniisan',
      term: 'おにいさん',
      readingKana: 'おにいさん',
      romaji: 'oniisan',
      meaningFa: 'برادر بزرگ‌ترِ دیگری',
      surfaceInLine: 'おにいさん',
      image: '/images/vocab/voc-oniisan.webp',
      imageAltFa: 'برادر بزرگ‌ترِ شخص دیگر',
      noteFa:
        'شکل مؤدبانه؛ برای برادر بزرگ‌ترِ شخص دیگری یا خطاب مستقیم. خطای رایج: «にい» را کوتاه می‌خوانند؛ دو هجا و کشیده است. مثال: «あんどうさんの おにいさんです。»',
      exampleJa: 'あんどうさんの おにいさんです。',
      exampleFa: 'برادر بزرگ‌ترِ آندو‌سان است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-oniisan',
        s: 's-voc-oniisan',
      },
    },
    {
      id: 'voc-chichi',
      term: 'ちち',
      readingKana: 'ちち',
      romaji: 'chichi',
      meaningFa: 'پدرِ خودم',
      surfaceInLine: 'ちち',
      image: '/images/vocab/voc-chichi.webp',
      imageAltFa: 'پدر',
      noteFa:
        'واژهٔ پدر برای خانوادهٔ خودِ گوینده؛ وقتی از پدرِ خودت حرف می‌زنی. خطای رایج: شکل «ち» با «さ» اشتباه می‌شود؛ «ち» مانند «さ» است که دُمش به پایین آویزان شده است. مثال: «わたしの ちちです。»',
      lineRef: 's-n5-lesson-02-l16',
      fsrs: {
        w: 'w-voc-chichi',
        s: 's-voc-chichi',
      },
    },
    {
      id: 'voc-zenbu',
      term: 'ぜんぶ',
      readingKana: 'ぜんぶ',
      romaji: 'zenbu',
      meaningFa: 'همه، در مجموع',
      surfaceInLine: 'ぜんぶ',
      noteFa:
        'یعنی «همه» یا «در مجموع»؛ برای جمع‌بندی چند چیز یا چند نفر. خطای رایج: «ぜん» را «ぜ» کوتاه می‌خوانند؛ «ん» یک هجاست. مثال: «はい、ぜんぶです。»',
      lineRef: 's-n5-lesson-02-l16',
      fsrs: {
        w: 'w-voc-zenbu',
        s: 's-voc-zenbu',
      },
    },
    {
      id: 'voc-tsuma',
      term: 'つま',
      readingKana: 'つま',
      romaji: 'tsuma',
      meaningFa: 'همسرِ (خودم، زن)',
      surfaceInLine: 'つま',
      image: '/images/vocab/voc-tsuma.webp',
      imageAltFa: 'همسر',
      noteFa:
        'همسرِ زنِ خودِ گوینده؛ دربارهٔ همسر خودت. خطای رایج: «つま» را برای همسرِ شخص دیگری هم به‌کار می‌برند؛ آن‌جا شکل مؤدبانه لازم است. مثال: «わたしの つまです。»',
      lineRef: 's-n5-lesson-02-l17',
      fsrs: {
        w: 'w-voc-tsuma',
        s: 's-voc-tsuma',
      },
    },
    {
      id: 'voc-okusan',
      term: 'おくさん',
      readingKana: 'おくさん',
      romaji: 'okusan',
      meaningFa: 'همسرِ دیگری (زن)',
      surfaceInLine: 'おくさん',
      noteFa:
        'شکل مؤدبانه؛ برای همسرِ زنِ شخص دیگری. با «つま» فرق دارد که برای همسرِ خودِ گوینده است. خطای رایج: «く» را «ふ» می‌خوانند؛ شکلشان شبیه است. مثال: «ラジさんの おくさんです。»',
      exampleJa: 'ラジさんの おくさんです。',
      exampleFa: 'همسرِ راج‌سان است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-okusan',
        s: 's-voc-okusan',
      },
    },
    {
      id: 'voc-futari',
      term: 'ふたり',
      readingKana: 'ふたり',
      romaji: 'futari',
      meaningFa: 'دو نفر',
      surfaceInLine: 'ふたり',
      image: '/images/vocab/voc-futari.webp',
      imageAltFa: 'دو نفر',
      noteFa:
        'عددِ شمارش آدم‌ها برای «دو نفر». با «に» (دو) فرق دارد: برای شمردن آدم‌ها عدد تنها به‌کار نمی‌رود و «ふたり» می‌گوییم. خطای رایج: «ふ» را «は» می‌خوانند. مثال: «ふたりです。»',
      lineRef: 's-n5-lesson-02-l17',
      fsrs: {
        w: 'w-voc-futari',
        s: 's-voc-futari',
      },
    },
    {
      id: 'voc-hyaku',
      term: 'ひゃく',
      readingKana: 'ひゃく',
      romaji: 'hyaku',
      meaningFa: 'صد',
      surfaceInLine: 'ひゃく',
      noteFa:
        'واحد «صد» در شمارش. «ひゃ» یک هجای ترکیبی است و واکهٔ کشیده ندارد. خطای رایج: «ゃ» کوچک را نادیده می‌گیرند و «ひやく» می‌خوانند. مثال: «ひゃくです。»',
      exampleJa: 'ひゃくです。',
      exampleFa: 'صد است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-hyaku',
        s: 's-voc-hyaku',
      },
    },
    {
      id: 'voc-sen',
      term: 'せん',
      readingKana: 'せん',
      romaji: 'sen',
      meaningFa: 'هزار',
      surfaceInLine: 'せん',
      noteFa:
        'واحد «هزار» در شمارش؛ در اعداد بزرگ پس از «ひゃく» می‌آید: صد، هزار. خطای رایج: «ん» آخر را «ぬ» می‌خوانند؛ «ん» صدای بینی است. مثال: «せんです。»',
      exampleJa: 'せんです。',
      exampleFa: 'هزار است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-sen',
        s: 's-voc-sen',
      },
    },
    {
      id: 'voc-man',
      term: 'まん',
      readingKana: 'まん',
      romaji: 'man',
      meaningFa: 'ده‌هزار',
      surfaceInLine: 'まん',
      noteFa:
        'واحد «ده‌هزار» در شمارش؛ برای اعداد بسیار بزرگ به‌کار می‌رود. خطای رایج: «ん» آخر را «む» می‌خوانند؛ «ん» صدای بینی است. مثال: «まんです。»',
      exampleJa: 'まんです。',
      exampleFa: 'ده‌هزار است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-man',
        s: 's-voc-man',
      },
    },
    {
      id: 'voc-to',
      term: 'と',
      readingKana: 'と',
      romaji: 'to',
      meaningFa: 'و (هم‌بسته‌کنندهٔ اسم‌ها)',
      surfaceInLine: 'と',
      noteFa:
        'بین دو اسم می‌نشیند و آن‌ها را به هم وصل می‌کند: «ちちと はは». با «も» فرق دارد: «も» یعنی «هم» و تکرار می‌کند. مثال: «ちちと ははです。»',
      lineRef: 's-n5-lesson-02-l16',
      fsrs: {
        w: 'w-voc-to',
        s: 's-voc-to',
      },
    },
    {
      id: 'voc-dare',
      term: 'だれ',
      readingKana: 'だれ',
      romaji: 'dare',
      meaningFa: 'کی، چه کسی',
      surfaceInLine: 'だれ',
      noteFa:
        'پرسشی برای هویت یک شخص؛ یعنی «کی». شکل مؤدبانه‌تر آن «どなた» است (نوبت ۲ همین مکالمه: «はい。どなたですか。»)؛ «だれ» برای خانواده و دوستان. مثال: «あのひとは だれですか。»',
      lineRef: 's-n5-lesson-02-l11',
      fsrs: {
        w: 'w-voc-dare',
        s: 's-voc-dare',
      },
    },
    {
      id: 'voc-num-ichi',
      term: 'いち',
      readingKana: 'いち',
      romaji: 'ichi',
      meaningFa: 'یک',
      surfaceInLine: 'いち',
      noteFa:
        'عدد «یک». با «い» کوتاه شروع می‌شود و «ち» با صدای «چ» تمام می‌شود. خطای رایج: با خوانش دومِ هفت، «しち»، اشتباه می‌شود؛ به «چ» پایانش دقت کن. مثال (شمردن): «いち、に、さん、よん、ご、ろく、なな、はち、きゅう、じゅう。»',
      exampleJa: 'いち、に、さん、よん、ご、ろく、なな、はち、きゅう、じゅう。',
      exampleFa: 'شمردن: یک، دو، سه، چهار، پنج، شش، هفت، هشت، نه، ده',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-ichi',
        s: 's-voc-num-ichi',
      },
    },
    {
      id: 'voc-num-ni',
      term: 'に',
      readingKana: 'に',
      romaji: 'ni',
      meaningFa: 'دو',
      surfaceInLine: 'に',
      noteFa:
        'عدد «دو»؛ کوتاه و بدون کشیدگی. خطای رایج: «に» را با «にい» در «おにいさん» یکی می‌گیرند؛ آن یکی واکهٔ کشیده دارد و اینجا نه. مثال (شمردن): «に、さん、よん。»',
      exampleJa: 'に、さん、よん。',
      exampleFa: 'شمردن: دو، سه، چهار',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-ni',
        s: 's-voc-num-ni',
      },
    },
    {
      id: 'voc-num-san',
      term: 'さん',
      readingKana: 'さん',
      romaji: 'san',
      meaningFa: 'سه',
      surfaceInLine: 'さん',
      noteFa:
        'عدد «سه». خطای رایج: با پسوندِ «さん» که پس از نام می‌آید اشتباه می‌شود؛ اینجا فقط عدد است و به نام کسی وصل نیست. مثال (شمردن): «さん、よん、ご。»',
      exampleJa: 'さん、よん、ご。',
      exampleFa: 'شمردن: سه، چهار، پنج',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-san',
        s: 's-voc-num-san',
      },
    },
    {
      id: 'voc-num-yon',
      term: 'よん',
      readingKana: 'よん',
      romaji: 'yon',
      meaningFa: 'چهار',
      surfaceInLine: 'よん',
      noteFa:
        'عدد «چهار». خوانش دوم: «し». پیش از واحد شمارش «よん» به‌کار می‌رود؛ «し» در نام ماه‌ها می‌آید. خطای رایج: «ん» آخر را جا می‌اندازند. مثال (شمردن): «よん、ご、ろく。»',
      exampleJa: 'よん、ご、ろく。',
      exampleFa: 'شمردن: چهار، پنج، شش',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-yon',
        s: 's-voc-num-yon',
      },
    },
    {
      id: 'voc-num-go',
      term: 'ご',
      readingKana: 'ご',
      romaji: 'go',
      meaningFa: 'پنج',
      surfaceInLine: 'ご',
      noteFa:
        'عدد «پنج»؛ یک هجا. خطای رایج: «ご» را مانند «ほ» با صدای «ه» می‌خوانند؛ علامتِ ریز روی آن صدایش را به «گ» تبدیل می‌کند. مثال (شمردن): «ご、ろく、なな。»',
      exampleJa: 'ご、ろく、なな。',
      exampleFa: 'شمردن: پنج، شش، هفت',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-go',
        s: 's-voc-num-go',
      },
    },
    {
      id: 'voc-num-roku',
      term: 'ろく',
      readingKana: 'ろく',
      romaji: 'roku',
      meaningFa: 'شش',
      surfaceInLine: 'ろく',
      noteFa:
        'عدد «شش»؛ دو هجا و بدون کشیدگی. خطای رایج: «ろ» با «る» اشتباه می‌شود؛ «ろ» یک قلم دارد و «る» یک حلقهٔ کوچک در پایان. مثال (شمردن): «ろく、なな、はち。»',
      exampleJa: 'ろく、なな、はち。',
      exampleFa: 'شمردن: شش، هفت، هشت',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-roku',
        s: 's-voc-num-roku',
      },
    },
    {
      id: 'voc-num-nana',
      term: 'なな',
      readingKana: 'なな',
      romaji: 'nana',
      meaningFa: 'هفت',
      surfaceInLine: 'なな',
      noteFa:
        'عدد «هفت». خوانش دوم: «しち». پیش از واحد شمارش «なな» رایج است؛ چون «しち» با «いち» (یک) شبیه شنیده می‌شود. خطای رایج: دو «な» را یکی می‌خوانند؛ دو هجای جدا است. مثال (شمردن): «なな、はち、きゅう。»',
      exampleJa: 'なな、はち、きゅう。',
      exampleFa: 'شمردن: هفت، هشت، نه',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-nana',
        s: 's-voc-num-nana',
      },
    },
    {
      id: 'voc-num-hachi',
      term: 'はち',
      readingKana: 'はち',
      romaji: 'hachi',
      meaningFa: 'هشت',
      surfaceInLine: 'はち',
      noteFa:
        'عدد «هشت»؛ دو هجا. خطای رایج: «は» آغازین را مانند نشانهٔ موضوع «は» می‌خوانند؛ اینجا مثل «はい» با صدای «ه» خوانده می‌شود. مثال (شمردن): «はち、きゅう、じゅう。»',
      exampleJa: 'はち、きゅう、じゅう。',
      exampleFa: 'شمردن: هشت، نه، ده',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-hachi',
        s: 's-voc-num-hachi',
      },
    },
    {
      id: 'voc-num-kyuu',
      term: 'きゅう',
      readingKana: 'きゅう',
      romaji: 'kyuu',
      meaningFa: 'نه',
      surfaceInLine: 'きゅう',
      noteFa:
        'عدد «نه». خوانش دوم: «く». پیش از واحد شمارش «きゅう» به‌کار می‌رود؛ «く» در نام ماه‌ها می‌آید. «きゅ» یک هجای ترکیبی با واکهٔ کشیده است. مثال (شمردن): «きゅう、じゅう。»',
      exampleJa: 'きゅう、じゅう。',
      exampleFa: 'شمردن: نه، ده',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-kyuu',
        s: 's-voc-num-kyuu',
      },
    },
    {
      id: 'voc-num-juu',
      term: 'じゅう',
      readingKana: 'じゅう',
      romaji: 'juu',
      meaningFa: 'ده',
      surfaceInLine: 'じゅう',
      noteFa:
        'عدد «ده»؛ با آن اعداد بزرگ‌تر ساخته می‌شوند. خطای رایج: «う» آخر را کوتاه می‌خوانند؛ «じゅう» دو هجا دارد و واکه‌اش کشیده است. مثال: «じゅうです。»',
      exampleJa: 'じゅうです。',
      exampleFa: 'ده است.',
      lineRef: '',
      fsrs: {
        w: 'w-voc-num-juu',
        s: 's-voc-num-juu',
      },
    },
  ],
  grammar: [
    {
      id: 'gr-l02-pointers',
      pattern: 'この／その／あの＋N ・ これ／それ／あれ ・ どの＋N／どれ ・ ね',
      titleFa:
        'برای اشاره به چیز یا شخص: با اسم از «この/その/あの» و بدون اسم از «これ/それ/あれ»؛ فاصله از گوینده و شنونده انتخاب را تعیین می‌کند؛ «ね» در پایان جمله تأیید می‌گیرد.',
      lineRefs: ['s-n5-lesson-02-l11', 's-n5-lesson-02-l5'],
      fsrs: {
        gr: 'gr-l02-pointers',
      },
      conceptFa:
        'برای اشاره به چیز یا شخص: وقتی اسمی در میان است از «この・その・あの» استفاده می‌شود و وقتی اسم نمی‌آید از «これ・それ・あれ»؛ فاصلهٔ چیز از گوینده و شنونده تعیین می‌کند کدام را برداریم؛ «ね» در پایان جمله تأیید می‌گیرد.',
      usageFa:
        '«この» برای چیزی نزدیک گوینده، «その» برای چیزی نزدیک شنونده و «あの» برای چیزی دور از هر دو؛ «これ・それ・あれ» همان معنا را بدون اسم می‌رسانند؛ «どの»＋اسم و «どれ» برای پرسش کدام؛ با «ね» گوینده تأیید می‌گیرد.',
      structureParts: [
        {
          marker: 'この',
          roleFa: 'این + اسم (نزدیک گوینده)',
        },
        {
          marker: 'これ',
          roleFa: 'این، تنها و بدون اسم',
        },
        {
          marker: 'どの',
          roleFa: 'کدام + اسم',
        },
        {
          marker: 'どれ',
          roleFa: 'کدام‌یک، تنها',
        },
        {
          marker: 'ね',
          roleFa: 'ذرهٔ تأییدگیری در پایان جمله',
        },
      ],
      keyElements: ['この', 'これ', 'それ', 'どの', 'どれ', 'ね'],
      examples: [
        {
          ja: 'このひとは だれですか。',
          fa: 'این شخص کیست؟',
        },
        {
          ja: 'これ、あしたの しごとの しりょうです。',
          fa: 'این مدارکِ کارِ فرداست.',
        },
      ],
      recall: {
        promptFa:
          'سه شکل اشاره با اسم، سه شکل اشاره بدون اسم و ذرهٔ تأیید را نام ببر و برای هرکدام یک جملهٔ کوتاه بگو.',
      },
      translation: [
        {
          fa: 'این شخص کیست؟',
          ja: 'このひとは だれですか。',
        },
        {
          fa: 'آن کیفِ دور، زیباست.',
          ja: 'あのかばんは きれいです。',
        },
        {
          fa: 'کدام چتر است؟',
          ja: 'どのかさですか。',
        },
        {
          fa: 'این مدارکِ کارِ فرداست، نه؟',
          ja: 'これ、あしたの しごとの しりょうですね。',
        },
      ],
      fillBlank: [
        {
          template: 'あしたの しごとの しりょうです＿＿＿。',
          answer: 'ね',
          noteFa: 'تأییدگیری',
        },
      ],
    },
    {
      id: 'gr-l02-family-numbers',
      pattern:
        'AのB ・ ひとり・ふたり・よにん ・ 数＋にん ・ ぜんぶで ・ じゃ ありません ・ 数＋かい ・ 数＋がつ ・ し・しち・く',
      titleFa:
        'اعضای خانوادهٔ خود را بی‌«さん» و خانوادهٔ دیگران را با «さん» نام می‌بری؛ «の» دو اسم را به هم وصل می‌کند؛ آدم‌ها را با «ひとり»، «ふたり» و عدد + «にん» می‌شمارند؛ «じゃ» شکل گفتاریِ «では» در نفی است.',
      lineRefs: ['s-n5-lesson-02-l15', 's-n5-lesson-02-l16'],
      fsrs: {
        gr: 'gr-l02-family-numbers',
      },
      conceptFa:
        'دربارهٔ خانوادهٔ خودت بی‌«さん» («はは»، «ちち»، «あに») و دربارهٔ خانوادهٔ دیگران با «さん» («おかあさん»، «おにいさん») حرف می‌زنی؛ «の» دو اسم را به هم وصل می‌کند؛ آدم‌ها را با «ひとり»، «ふたり» و از سه نفر با «عدد + にん» می‌شماری؛ «ぜんぶで» یعنی «در مجموع»؛ «じゃ» شکل گفتاریِ «では» در جملهٔ منفی است.',
      usageFa:
        'وقتی از خانوادهٔ خودت می‌گویی از «はは・ちち・あに・おとうと・つま» استفاده کن؛ برای خانوادهٔ شنونده یا شخص سوم از «おかあさん・おにいさん・おくさん»؛ برای شمارش آدم‌ها: «ひとり»、«ふたり»、«さんにん»、«よにん»؛ «ぜんぶで よにんです。» = در مجموع چهار نفر است؛ «おとうとじゃ ありません。» = برادر کوچک‌ترم نیست.',
      structureParts: [
        {
          marker: 'の',
          roleFa: 'پیوند دو اسم؛ «Bِ A»',
        },
        {
          marker: 'にん',
          roleFa: 'پسوند شمارش آدم‌ها',
        },
        {
          marker: 'ぜんぶで',
          roleFa: 'در مجموع',
        },
        {
          marker: 'じゃ',
          roleFa: 'شکل گفتاریِ «では» پیش از «ありません»',
        },
      ],
      keyElements: ['の', 'にん', 'ぜんぶで', 'じゃ', 'ひとり', 'よにん'],
      examples: [
        {
          ja: 'このひとは わたしの ははです。',
          fa: 'این شخص مادرم است.',
        },
        {
          ja: 'わたしと つまの ふたりです。',
          fa: 'من و همسرم؛ دو نفر.',
        },
      ],
      recall: {
        promptFa:
          'واژه‌های خانوادهٔ خود و دیگران را جدا کن؛ شمارش آدم‌ها از یک تا چهار نفر را بگو و شکل کوتاهِ گفتاریِ نفی را در یک جملهٔ اسمی با مثال توضیح بده.',
      },
      translation: [
        {
          fa: 'این شخص مادرم است.',
          ja: 'このひとは わたしの ははです。',
        },
        {
          fa: 'این شخص برادر کوچک‌ترم نیست.',
          ja: 'このひとは おとうとじゃ ありません。',
        },
        {
          fa: 'خانوادهٔ شما چند نفر است؟',
          ja: 'ごかぞくは なんにんですか。',
        },
        {
          fa: 'در مجموع چهار نفر است.',
          ja: 'ぜんぶで よにんです。',
        },
      ],
      fillBlank: [
        {
          template: 'このひとは わたし＿＿＿ ははです。',
          answer: 'の',
          noteFa: 'پیوند مالکیت',
        },
        {
          template: 'ごかぞくは なん＿＿＿ですか。',
          answer: 'にん',
          noteFa: 'پسوند شمارش آدم‌ها',
        },
        {
          template: '＿＿＿ よにんです。',
          answer: 'ぜんぶで',
          noteFa: 'در مجموع',
        },
      ],
    },
  ],
  expressions: [
    {
      id: 'chrk-gomen-kudasai',
      ja: 'ごめんください。',
      reading: 'gomen kudasai',
      functionFa: 'هنگام رسیدن به خانه یا اتاق کسی و در زدن؛ یعنی «اجازهٔ ورود»',
      formalityFa: 'مؤدبانه و رایج',
      replyFa: 'از درون خانه: «はい。どなたですか。»',
      lineRef: 's-n5-lesson-02-l1',
      fsrs: {
        chrk: 'chrk-chrk-gomen-kudasai',
      },
    },
    {
      id: 'chrk-arigatou-gozaimasu',
      ja: 'ありがとうございます。',
      reading: 'arigatou gozaimasu',
      functionFa: 'سپاس مؤدبانه؛ وقتی چیزی به تو می‌دهند یا برایت کاری می‌کنند',
      formalityFa: 'مؤدبانه',
      replyFa: '«いいえ。» یعنی «قربان»',
      lineRef: 's-n5-lesson-02-l6',
      fsrs: {
        chrk: 'chrk-chrk-arigatou-gozaimasu',
      },
    },
    {
      id: 'chrk-dozo-haitte-kudasai',
      ja: 'どうぞ はいってください。',
      reading: 'douzo haitte kudasai',
      functionFa: 'دعوت مؤدبانهٔ میزبان برای وارد شدن به خانه',
      formalityFa: 'مؤدبانه',
      replyFa: 'مهمان در پاسخ: «おじゃまします。»',
      lineRef: 's-n5-lesson-02-l8',
      fsrs: {
        chrk: 'chrk-chrk-dozo-haitte-kudasai',
      },
    },
    {
      id: 'chrk-ojamashimasu',
      ja: 'おじゃまします。',
      reading: 'ojama shimasu',
      functionFa: 'هنگام وارد شدن به خانه یا اتاق کسی؛ یعنی «ببخشید که مزاحم می‌شوم»',
      formalityFa: 'مؤدبانه و رایج',
      replyFa: 'میزبان در پاسخ: «はい。どうぞ。»',
      lineRef: 's-n5-lesson-02-l9',
      fsrs: {
        chrk: 'chrk-chrk-ojamashimasu',
      },
    },
    {
      id: 'chrk-dozo',
      ja: 'どうぞ。',
      reading: 'douzo',
      functionFa: 'تعارف کردن چیزی به کسی؛ یعنی «بفرمایید»',
      formalityFa: 'مؤدبانه و کوتاه',
      replyFa: 'مهمان در پاسخ: «ありがとうございます。»',
      lineRef: 's-n5-lesson-02-l10',
      fsrs: {
        chrk: 'chrk-chrk-dozo',
      },
    },
    {
      id: 'chrk-itadakimasu',
      ja: 'いただきます。',
      reading: 'itadakimasu',
      functionFa: 'درست پیش از خوردن یا نوشیدن؛ سپاس از کسی که آن را آماده کرده است',
      formalityFa: 'رایج و مؤدبانه',
      replyFa: 'پاسخ لازم ندارد؛ میزبان گاهی «どうぞ。» را تکرار می‌کند',
      lineRef: 's-n5-lesson-02-l11',
      fsrs: {
        chrk: 'chrk-chrk-itadakimasu',
      },
    },
    {
      id: 'chrk-gokazoku-wa-nannin',
      ja: 'ごかぞくは なんにんですか。',
      reading: 'gokazoku wa nannin desu ka',
      functionFa: 'پرسیدن تعداد اعضای خانوادهٔ شنونده؛ «خانوادهٔ شما چند نفر است؟»',
      formalityFa: 'مؤدبانه',
      replyFa: 'مثل «ちち、はは、あに、わたしです。»',
      lineRef: 's-n5-lesson-02-l15',
      fsrs: {
        chrk: 'chrk-chrk-gokazoku-wa-nannin',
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
        'مفهوم «母» «مادر» است. این کانجی در دو واژهٔ این فصل دیده می‌شود: تنها و بی‌هیچ چیز دیگری «はは» خوانده می‌شود و یعنی مادرِ خودِ گوینده؛ وقتی پیشش «お» و پسش «さん» بنشیند «お母さん» می‌شود که برای مادرِ شخص دیگری به‌کار می‌رود. خوانش را درون همین دو واژه یاد بگیر.',
      components: [
        {
          part: '女',
          roleFa: 'ریشهٔ شکل: تصویرِ زنی که دو فرزندش (دو نقطه) در آغوش دارد — بدنهٔ کانجی',
        },
        {
          part: '丶丶',
          roleFa: 'دو نقطه درونِ شکل — در داستانِ یادگاری، دو فرزند در آغوشِ مادر',
        },
        {
          part: '一',
          roleFa: 'خطِ افقیِ بلندِ پایانی که از دو طرف بیرون می‌زند — در داستانِ یادگاری، بازوانِ مادر',
        },
      ],
      mnemonicFa:
        'شکل «母» از «女» (زن) ساخته شده که دو نقطه درونش نشسته است: زنی دو فرزندش (دو نقطه) را در آغوش گرفته و بازوانش (خطِ افقیِ بلند) دورِ آن‌ها را گرفته‌اند: مادر.',
      writingHintFa:
        'کانجی مشترک دو واژهٔ «مادر» این فصل؛ پنج ضربه دارد: نخست دو ضربهٔ قاب بسته، سپس دو نقطه درونِ قاب، و در پایان یک خطِ افقیِ بلند که از دو طرف از قاب بیرون می‌زند؛ این خط را آخر بنویس.',
    },
  ],
  stations: [
    {
      slug: 'stn-l02-01-anchor',
      type: 'anchor',
      titleFa: 'خواندن مکالمهٔ کامل درس (۱۷ نوبت) — فقط خواندن و شنیدن',
      objectiveFa:
        'مکالمهٔ هفده‌نوبتی درس را از آغاز تا پایان یک بار می‌خواند و می‌داند راج برای چه کاری به خانهٔ آندو آمده است.',
      core: true,
      order: 1,
      prerequisites: [],
      lineRefs: ['s-n5-lesson-02-l1'],
      objectiveCode: 'OBJ-N5-LESSON-02-1',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-01-anchor:intro',
        'n5-lesson-02:stn-l02-01-anchor:verify',
        'n5-lesson-02:stn-l02-01-anchor:exit',
      ],
      estMinutes: 3,
      estLoad: 'light',
      completion: {
        kind: 'viewed',
      },
      mastery: {
        threshold: 0.7,
      },
      blocks: [
        {
          kind: 'scene',
          id: 'sc-a0',
          titleFa: 'پیشِ درِ خانهٔ آندو',
          bodyFa:
            'شب، راج با برگه‌های کارِ فردا به خانهٔ آندو می‌رسد و آندو او را به داخل دعوت می‌کند. کاملاً طبیعی است که واژه‌ها را نشناسی؛ فقط بخوان و بشنو. در پایان این فصل خودت چنین تعارفی می‌کنی و دربارهٔ خانواده می‌پرسی.',
        },
        {
          kind: 'dialogue-player',
          id: 'dp-a1',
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
            's-n5-lesson-02-l13',
            's-n5-lesson-02-l14',
            's-n5-lesson-02-l15',
            's-n5-lesson-02-l16',
            's-n5-lesson-02-l17',
          ],
          lineTeaching: true,
        },
        {
          kind: 'wrap-up',
          id: 'wrap-a2',
          titleFa: 'جمع‌بندی: پیشِ درِ خانهٔ آندو',
          itemsFa: [
            'راج به خانهٔ آندو می‌رسد و خودش را معرفی می‌کند: او همکارِ آندو در همان شرکت است.',
            'آندو از راج دعوت می‌کند که وارد شود و به او چای تعارف می‌کند.',
            'راج دربارهٔ خانوادهٔ آندو می‌پرسد و آندو پاسخ می‌دهد.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-02-vocab-host',
      type: 'vocab',
      titleFa: 'واژه‌های مهمان و میزبان: «いいえ»، «ああ»، «どうぞ»',
      objectiveFa: 'در جواب‌های کوتاهِ مهمان و میزبان، واژه‌های «نه»، «آه» و «بفرمایید» را درستی به‌کار می‌برد.',
      core: true,
      order: 2,
      prerequisites: ['stn-l02-01-anchor'],
      lineRefs: ['s-n5-lesson-02-l4'],
      objectiveCode: 'OBJ-N5-LESSON-02-2',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-02-vocab-host:encounter',
        'n5-lesson-02:stn-l02-02-vocab-host:form',
        'n5-lesson-02:stn-l02-02-vocab-host:meaning',
        'n5-lesson-02:stn-l02-02-vocab-host:meaning',
        'n5-lesson-02:stn-l02-02-vocab-host:situation',
        'n5-lesson-02:stn-l02-02-vocab-host:build',
        'n5-lesson-02:stn-l02-02-vocab-host:exit',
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
          titleFa: 'دعوت به داخل خانه',
          bodyFa:
            'این حرفِ میزبان، آندو، است: «بفرمایید وارد شوید.» سه واژهٔ این بخش را در ادامه می‌آموزی.\nはい、どうぞ はいってください。\nhai, douzo haitte kudasai\nعبارت کلیدی: どうぞ はいってください',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: '«نه، قربان» و «آه»',
          bodyFa:
            '«いいえ» یعنی «نه، قربان» و پاسخِ مؤدبانه به تشکر است؛ «ああ» یعنی «آه» و واژهٔ واکنش است: وقتی کسی را می‌شناسی یا چیزی را می‌فهمی، آن را می‌گویی.\nいいえ・ああ\niie, aa\nعبارت کلیدی: ああ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-iie',
          wordId: 'voc-iie',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-aa',
          wordId: 'voc-aa',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-02-vocab-host-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'خوش‌آمدگوییِ آندو',
          bodyFa: 'ああ、ラジさん、こんにちは。\naa, raji san, konnichiwa',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-doozo',
          wordId: 'voc-doozo',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-02-vocab-host-m2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q1',
          exerciseIds: ['ex-stn-l02-02-vocab-host-q1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-02-vocab-host-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'دربارهٔ خودِ تو',
          bodyFa: 'わたしは せんせいです。\nwatashi wa sensee desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: مهمان و میزبان',
          itemsFa: [
            '«いいえ» در پاسخ به تشکر یعنی «قربان، چیزی نیست»؛ «ああ» واژهٔ واکنش است: «آه».',
            '«どうぞ» برای تعارف و دعوت است: «بفرمایید».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-03-vocab-adjectives',
      type: 'vocab',
      titleFa: 'صفت‌ها: «おなじ»، «きれい»',
      objectiveFa: 'دو صفت «همان» و «زیبا» را می‌شناسد و در جمله‌های کوتاه با «です» به‌کار می‌برد.',
      core: true,
      order: 3,
      prerequisites: ['stn-l02-01-anchor'],
      lineRefs: ['s-n5-lesson-02-l3'],
      objectiveCode: 'OBJ-N5-LESSON-02-3',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-03-vocab-adjectives:encounter',
        'n5-lesson-02:stn-l02-03-vocab-adjectives:form',
        'n5-lesson-02:stn-l02-03-vocab-adjectives:meaning',
        'n5-lesson-02:stn-l02-03-vocab-adjectives:meaning',
        'n5-lesson-02:stn-l02-03-vocab-adjectives:situation',
        'n5-lesson-02:stn-l02-03-vocab-adjectives:build',
        'n5-lesson-02:stn-l02-03-vocab-adjectives:exit',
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
          titleFa: 'معرفیِ راج، همکارِ آندو',
          bodyFa:
            'این جملهٔ راج، مهمان، است: «سلام، من راج هستم از همان شرکت.» صفتِ «همان»، «おなじ»، را در ادامه می‌آموزی.\nこんにちは、おなじ かいしゃの ラジです。\nkonnichiwa, onaji kaisha no raji desu\nعبارت کلیدی: おなじ',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: '«همان» و «زیبا»',
          bodyFa:
            '«おなじ» یعنی «همان، یکسان» و پیش از اسم می‌آید: «おなじ だいがく» یعنی «همان دانشگاه». «きれい» یعنی «زیبا» یا «تمیز» و پیش از «です» می‌نشیند: «だいがくは きれいです。» یعنی «دانشگاه زیباست».\nおなじ・きれい\nonaji, kiree\nعبارت کلیدی: おなじ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-onaji',
          wordId: 'voc-onaji',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kiree',
          wordId: 'voc-kiree',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-03-vocab-adjectives-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'دربارهٔ کلاسِ ما',
          bodyFa: 'おなじ せんせいです。\nonaji sensee desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-03-vocab-adjectives-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'یک دانشگاه',
          bodyFa: 'だいがくは きれいです。\ndaigaku wa kiree desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q1',
          exerciseIds: ['ex-stn-l02-03-vocab-adjectives-q1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-03-vocab-adjectives-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'یک جمله دربارهٔ دانشگاه',
          bodyFa: 'だいがくは きれいです。\ndaigaku wa kiree desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: دو صفت',
          itemsFa: [
            '«おなじ» یعنی «همان، یکسان» و پیش از اسم می‌آید: «おなじ だいがく» یعنی «همان دانشگاه».',
            '«きれい» یعنی «زیبا» یا «تمیز» و پس از اسم با «です» می‌آید: «だいがくは きれいです。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-04-vocab-work',
      type: 'vocab',
      titleFa: 'کار، شرکت و پیوندِ آن‌ها: «かいしゃ»، «しごと»، «あした»، «の»',
      objectiveFa: 'واژه‌های «شرکت»، «کار» و «فردا» را می‌شناسد و با «の» آن‌ها را به هم پیوند می‌دهد.',
      core: true,
      order: 4,
      prerequisites: ['stn-l02-01-anchor', 'stn-l02-03-vocab-adjectives'],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-4',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-04-vocab-work:encounter',
        'n5-lesson-02:stn-l02-04-vocab-work:form',
        'n5-lesson-02:stn-l02-04-vocab-work:meaning',
        'n5-lesson-02:stn-l02-04-vocab-work:meaning',
        'n5-lesson-02:stn-l02-04-vocab-work:meaning',
        'n5-lesson-02:stn-l02-04-vocab-work:situation',
        'n5-lesson-02:stn-l02-04-vocab-work:build',
        'n5-lesson-02:stn-l02-04-vocab-work:exit',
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
          titleFa: 'برگه‌های کارِ فردا',
          bodyFa:
            'این جملهٔ راج است: «این مدارکِ کارِ فرداست.» در آن «あした» یعنی «فردا»؛ واژه‌های تازه و نشانهٔ پیوندِ اسم‌ها را در ادامه می‌آموزی.\nこれ、あしたの しごとの しりょうです。\nkore, ashita no shigoto no shiryou desu\nعبارت کلیدی: あした',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'واژه‌های کار و پیوند با «の»',
          bodyFa:
            '«かいしゃ» یعنی «شرکت»، «しごと» یعنی «کار» و «あした» یعنی «فردا». نشانهٔ «の» دو اسم را به هم وصل می‌کند: «かいしゃの しごと» یعنی «کارِ شرکت» و «あしたの しごと» یعنی «کارِ فردا».\nかいしゃの しごと。あしたの しごと。\nkaisha no shigoto. ashita no shigoto\nعبارت کلیدی: の',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-no',
          wordId: 'voc-no',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kaisha',
          wordId: 'voc-kaisha',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-04-vocab-work-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'جایی که مالِ راج‌سان است',
          bodyFa: 'わたしの かいしゃです。\nwatashi no kaisha desu',
        },
        {
          kind: 'scene',
          id: 'sc-f2',
          titleFa: 'واژهٔ «فردا»',
          bodyFa:
            '«あした» یعنی «فردا»، روزِ بعد از امروز. این واژه پیش از اسم می‌آید و با نشانهٔ پیوندِ «の» به آن وصل می‌شود: «あしたの しごと» یعنی «کارِ فردا».\nあしたの しごと\nashita no shigoto\nعبارت کلیدی: あした',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ashita',
          wordId: 'voc-ashita',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-shigoto',
          wordId: 'voc-shigoto',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-04-vocab-work-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'برنامهٔ روزِ بعد',
          bodyFa: 'あしたの しごとは おなじです。\nashita no shigoto wa onaji desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q1',
          exerciseIds: ['ex-stn-l02-04-vocab-work-q1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-04-vocab-work-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'پیوندِ دو اسم',
          bodyFa: 'かいしゃの しごとです。\nkaisha no shigoto desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: کار و شرکت',
          itemsFa: [
            '«かいしゃ» یعنی «شرکت»؛ «しごと» یعنی «کار، شغل»؛ «あした» یعنی «فردا».',
            'با نشانهٔ پیوندِ «の» اسم‌ها به هم وصل می‌شوند: «かいしゃの しごと» یعنی «کارِ شرکت».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-05-vocab-desk',
      type: 'vocab',
      titleFa: 'روی میز: «ざっし»، «しんぶん»، «しゃしん»، «しりょう»',
      objectiveFa:
        'واژه‌های «مجله»، «روزنامه»، «عکس» و «مدارک» را می‌شناسد و دربارهٔ آن‌ها با نشانهٔ پیوند «の» و «です» جملهٔ کوتاه می‌سازد.',
      core: true,
      order: 5,
      prerequisites: ['stn-l02-01-anchor', 'stn-l02-04-vocab-work'],
      lineRefs: ['s-n5-lesson-02-l11'],
      objectiveCode: 'OBJ-N5-LESSON-02-5',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-05-vocab-desk:encounter',
        'n5-lesson-02:stn-l02-05-vocab-desk:form',
        'n5-lesson-02:stn-l02-05-vocab-desk:meaning',
        'n5-lesson-02:stn-l02-05-vocab-desk:meaning',
        'n5-lesson-02:stn-l02-05-vocab-desk:situation',
        'n5-lesson-02:stn-l02-05-vocab-desk:build',
        'n5-lesson-02:stn-l02-05-vocab-desk:exit',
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
          titleFa: 'نگاهِ راج به عکسِ روی میز',
          bodyFa:
            'این جملهٔ راج در خانهٔ آندو است: «ممنونم. می‌خورم. این شخص کیست؟» در این بخش چهار واژه برای چیز‌هایی می‌آموزی که روی میز می‌گذارند: دو نشریه، یک عکس و مدارک.\nありがとうございます。いただきます。このひとは だれですか。\narigatou gozaimasu. itadakimasu. kono hito wa dare desu ka\nعبارت کلیدی: このひとは だれですか',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'مجله، روزنامه، عکس و مدارک',
          bodyFa:
            '«ざっし» یعنی «مجله»: نشریه‌ای هفتگی یا ماهانه. «しんぶん» یعنی «روزنامه»: هر روز چاپ می‌شود و اخبارِ روز را دارد. «しゃしん» یعنی «عکس»: تصویری که با دوربین گرفته می‌شود. «しりょう» یعنی «مدارک»: برگه‌ها و فایل‌های لازم برای یک کار.\nざっし・しんぶん・しゃしん・しりょう\nzasshi, shinbun, shashin, shiryou\nعبارت کلیدی: ざっし',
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
          exerciseIds: ['ex-stn-l02-05-vocab-desk-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'از آنِ راج‌سان',
          bodyFa: 'わたしの ざっしです。\nwatashi no zasshi desu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-shashin',
          wordId: 'voc-shashin',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-shiryou',
          wordId: 'voc-shiryou',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-05-vocab-desk-m2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q1',
          exerciseIds: ['ex-stn-l02-05-vocab-desk-q1'],
        },
        {
          kind: 'scene',
          id: 'sc-q1',
          titleFa: 'کارِ فردا',
          bodyFa: 'あしたの しごとです。\nashita no shigoto desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-05-vocab-desk-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'این مالِ توست',
          bodyFa: 'わたしの ざっしです。\nwatashi no zasshi desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: روی میز',
          itemsFa: [
            '«ざっし» یعنی «مجله»؛ «しんぶん» یعنی «روزنامه»؛ «しゃしん» یعنی «عکس»؛ «しりょう» یعنی «مدارک».',
            'با نشانهٔ پیوند «の» صاحب را به چیز وصل می‌کنی: «ラジさんの ざっし» یعنی «مجلهٔ راج‌سان».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-06-vocab-bag',
      type: 'vocab',
      titleFa: 'کیف و چتر: «かばん»، «かさ»',
      objectiveFa:
        'واژه‌های «کیف» و «چتر» را می‌شناسد و در موقعیتِ رسیدن به خانهٔ کسی، آن‌ها را در جملهٔ کوتاه به‌کار می‌برد.',
      core: true,
      order: 6,
      prerequisites: ['stn-l02-01-anchor', 'stn-l02-05-vocab-desk'],
      lineRefs: ['s-n5-lesson-02-l9'],
      objectiveCode: 'OBJ-N5-LESSON-02-6',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-06-vocab-bag:encounter',
        'n5-lesson-02:stn-l02-06-vocab-bag:form',
        'n5-lesson-02:stn-l02-06-vocab-bag:meaning',
        'n5-lesson-02:stn-l02-06-vocab-bag:situation',
        'n5-lesson-02:stn-l02-06-vocab-bag:build',
        'n5-lesson-02:stn-l02-06-vocab-bag:exit',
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
          titleFa: 'واژهٔ مهمان هنگام ورود',
          bodyFa:
            'این جملهٔ راج است و یعنی «ببخشید که مزاحم می‌شوم». مهمان هنگام ورود آن را می‌گوید. در این بخش نامِ ژاپنیِ کیف و چتر را می‌آموزی.\nおじゃまします。\nojama shimasu\nعبارت کلیدی: おじゃまします',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'کیف و چتر',
          bodyFa:
            '«かばん» یعنی «کیف»: چیزی که در دست می‌گیری و وسایلت را در آن می‌گذاری. «かさ» یعنی «چتر»: در روزِ بارانی آن را بالای سر باز می‌کنی.\nかばん・かさ\nkaban kasa\nعبارت کلیدی: かさ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kaban',
          wordId: 'voc-kaban',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kasa',
          wordId: 'voc-kasa',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-06-vocab-bag-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'چیزی در دستِ راج',
          bodyFa: 'わたしの かばんです。\nwatashi no kaban desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-06-vocab-bag-m2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-06-vocab-bag-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'در روزِ بارانی',
          bodyFa: 'わたしの かさです。\nwatashi no kasa desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: کیف و چتر',
          itemsFa: [
            '«かばん» یعنی «کیف، کیف دستی»؛ «かさ» یعنی «چتر».',
            'با نشانهٔ پیوند «の» چیز را به صاحبش وصل می‌کنی: «わたしの かさ» یعنی «چترِ من».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-07-vocab-drinks',
      type: 'vocab',
      titleFa: 'نوشیدنی‌ها: «おちゃ»، «みず»، «こうちゃ»، «ジュース»',
      objectiveFa:
        'واژه‌های «چای»، «آب»، «چای سیاه» و «آب‌میوه» را می‌شناسد و هنگام تعارفِ یک نوشیدنی واژهٔ درست را به‌کار می‌برد.',
      core: true,
      order: 7,
      prerequisites: ['stn-l02-01-anchor', 'stn-l02-02-vocab-host'],
      lineRefs: ['s-n5-lesson-02-l10'],
      objectiveCode: 'OBJ-N5-LESSON-02-7',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-07-vocab-drinks:encounter',
        'n5-lesson-02:stn-l02-07-vocab-drinks:form',
        'n5-lesson-02:stn-l02-07-vocab-drinks:meaning',
        'n5-lesson-02:stn-l02-07-vocab-drinks:meaning',
        'n5-lesson-02:stn-l02-07-vocab-drinks:situation',
        'n5-lesson-02:stn-l02-07-vocab-drinks:build',
        'n5-lesson-02:stn-l02-07-vocab-drinks:exit',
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
          titleFa: 'تعارفِ چای توسط آندو',
          bodyFa:
            'این جملهٔ آندو، میزبان، است و یعنی «چای است؛ بفرمایید.» در این بخش چهار واژهٔ نوشیدنی می‌آموزی؛ «おちゃ» با پیشوندِ مؤدبانهٔ «お» می‌آید.\nおちゃです。どうぞ。\nocha desu. douzo\nعبارت کلیدی: おちゃ',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'چای، آب، چای سیاه و آب‌میوه',
          bodyFa:
            '«おちゃ» یعنی «چای»؛ پیشوندِ «お» آن را مؤدبانه می‌کند. «みず» یعنی «آب». «こうちゃ» چایِ سیاه است و جزءِ «ちゃ» در آن یعنی چای؛ «ジュース» آب‌میوه است، واژه‌ای وارداتی که با کاتاکانا نوشته می‌شود.\nおちゃ・みず・こうちゃ・ジュース\nocha mizu koucha juusu\nعبارت کلیدی: みず',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ocha',
          wordId: 'voc-ocha',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-mizu',
          wordId: 'voc-mizu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-07-vocab-drinks-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'پیشکشِ آندو به راج',
          bodyFa: 'ラジさん、みずです。\nraji san, mizu desu',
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
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-07-vocab-drinks-m2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q1',
          exerciseIds: ['ex-stn-l02-07-vocab-drinks-q1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-07-vocab-drinks-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'پیشکشِ میزبان',
          bodyFa: 'ラジさん、みずです。\nraji san, mizu desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: چهار نوشیدنی',
          itemsFa: [
            '«おちゃ» چای، «みず» آب، «こうちゃ» چای سیاه و «ジュース» آب‌میوه.',
            '«おちゃ» با پیشوندِ «お» مؤدبانه می‌شود و «ジュース» با کاتاکانا نوشته می‌شود.',
            'تعارف: «おちゃです。どうぞ。» یعنی «چای است؛ بفرمایید».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-08-expr-entering',
      type: 'vocab',
      titleFa: 'عبارت‌های ورود: «ごめんください»، «おじゃまします»، «どうぞ はいってください»',
      objectiveFa:
        'در موقعیت رسیدن به خانهٔ کسی، سه عبارت «ごめんください»، «おじゃまします» و «どうぞ はいってください» را در جای درست به‌کار می‌برد.',
      core: true,
      order: 8,
      prerequisites: ['stn-l02-02-vocab-host', 'stn-l02-04-vocab-work'],
      lineRefs: ['s-n5-lesson-02-l1', 's-n5-lesson-02-l8'],
      objectiveCode: 'OBJ-N5-LESSON-02-8',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-08-expr-entering:encounter',
        'n5-lesson-02:stn-l02-08-expr-entering:meaning',
        'n5-lesson-02:stn-l02-08-expr-entering:meaning',
        'n5-lesson-02:stn-l02-08-expr-entering:situation',
        'n5-lesson-02:stn-l02-08-expr-entering:collocation',
        'n5-lesson-02:stn-l02-08-expr-entering:register',
        'n5-lesson-02:stn-l02-08-expr-entering:build',
        'n5-lesson-02:stn-l02-08-expr-entering:exit',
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
          id: 'sc-n0',
          titleFa: 'پشت درِ خانهٔ آندو',
          bodyFa:
            'این حرفِ راج، مهمان، است، وقتی پشت درِ بسته ایستاده و در زده است: «ببخشید، اجازهٔ ورود می‌خواهم.» میزبان در پاسخ می‌پرسد: «はい。どなたですか。» یعنی «بله، کیستید؟»\nごめんください。\ngomen kudasai\nعبارت کلیدی: ごめんください',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-hairu',
          wordId: 'voc-hairu',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-gomen-kudasai',
          expressionId: 'chrk-gomen-kudasai',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f1',
          exerciseIds: ['ex-stn-l02-08-expr-entering-f1'],
        },
        {
          kind: 'scene',
          id: 'sc-f2',
          titleFa: 'دعوت میزبان به داخل',
          bodyFa:
            'میزبان در را باز نگه می‌دارد و به مهمانِ بیرون می‌گوید: «بفرمایید وارد شوید.» مهمان هنگام ورود در پاسخ می‌گوید «おじゃまします。» یعنی «ببخشید که مزاحم می‌شوم».\nどうぞ はいってください。\ndouzo haitte kudasai\nعبارت کلیدی: どうぞ はいってください',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-dozo-haitte-kudasai',
          expressionId: 'chrk-dozo-haitte-kudasai',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f3',
          exerciseIds: ['ex-stn-l02-08-expr-entering-f3'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'ببخشید که مزاحم می‌شوم',
          bodyFa:
            'مهمان این حرف را همان لحظه می‌زند که پس از دعوتِ میزبان وارد خانه می‌شود و پس از آن خودش را معرفی می‌کند. پاسخ میزبان بیش‌تر «どうぞ。» و خوش‌آمدگویی است.\nおじゃまします。ラジです。\nojama shimasu. raji desu\nعبارت کلیدی: おじゃまします',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-ojamashimasu',
          expressionId: 'chrk-ojamashimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-08-expr-entering-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'در آستانهٔ در',
          bodyFa:
            'ごめんください。どうぞ はいってください。おじゃまします。\ngomen kudasai. douzo haitte kudasai. ojama shimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-08-expr-entering-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'پاسخِ میزبان',
          bodyFa: 'はい、どうぞ はいってください。\nhai, douzo haitte kudasai',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: عبارت‌های ورود',
          itemsFa: [
            'مهمان پشت درِ بسته: «ごめんください。»؛ میزبان: «はい。どなたですか。»',
            'دعوت میزبان به داخل: «どうぞ はいってください。»',
            'مهمان هنگام ورود: «おじゃまします。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-09-expr-thanks',
      type: 'expression',
      titleFa: 'عبارت‌های تعارف و سپاس: «ありがとうございます»، «どうぞ»، «いただきます»',
      objectiveFa:
        'هنگام تعارف شدن چیزی و گرفتن آن، سه عبارت «ありがとうございます»، «どうぞ» و «いただきます» را در جای درست به‌کار می‌برد.',
      core: true,
      order: 9,
      prerequisites: ['stn-l02-02-vocab-host', 'stn-l02-07-vocab-drinks'],
      lineRefs: ['s-n5-lesson-02-l6', 's-n5-lesson-02-l10'],
      objectiveCode: 'OBJ-N5-LESSON-02-9',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-09-expr-thanks:encounter',
        'n5-lesson-02:stn-l02-09-expr-thanks:meaning',
        'n5-lesson-02:stn-l02-09-expr-thanks:meaning',
        'n5-lesson-02:stn-l02-09-expr-thanks:situation',
        'n5-lesson-02:stn-l02-09-expr-thanks:collocation',
        'n5-lesson-02:stn-l02-09-expr-thanks:register',
        'n5-lesson-02:stn-l02-09-expr-thanks:build',
        'n5-lesson-02:stn-l02-09-expr-thanks:exit',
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
          id: 'sc-n0',
          titleFa: 'سپاس مؤدبانهٔ میزبان',
          bodyFa:
            'آندو، میزبان، پس از گرفتنِ چیزی از راج این را می‌گوید: «آه، ممنونم.» این حرف وقتی است که چیزی به تو می‌دهند یا برایت کاری می‌کنند. شنونده در پاسخ می‌گوید «いいえ。» یعنی «قربان، چیزی نیست».\nああ、ありがとうございます。\naa, arigatou gozaimasu\nعبارت کلیدی: ありがとうございます',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-arigatou-gozaimasu',
          expressionId: 'chrk-arigatou-gozaimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f1',
          exerciseIds: ['ex-stn-l02-09-expr-thanks-f1'],
        },
        {
          kind: 'scene',
          id: 'sc-f2',
          titleFa: 'تعارف چای به مهمان',
          bodyFa:
            'این جمله را آندو، میزبان، می‌گوید: «چای است؛ بفرمایید». «どうぞ» برای تعارف کردنِ چیزی است. مهمان در پاسخ اول سپاس می‌گوید و بعد، پیش از خوردن، «いただきます。» یعنی «می‌خورم» را می‌گوید.\nおちゃです。どうぞ。\nocha desu. douzo\nعبارت کلیدی: どうぞ',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-dozo',
          expressionId: 'chrk-dozo',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f3',
          exerciseIds: ['ex-stn-l02-09-expr-thanks-f3'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'پیش از خوردن یا گرفتن',
          bodyFa:
            'مهمان درست پیش از خوردن، نوشیدن یا برداشتنِ هدیه «いただきます。» را می‌گوید؛ یعنی «می‌خورم» و سپاس از کسی که آن را آماده کرده است. میزبان در پاسخ واژهٔ ویژه‌ای ندارد و با «どうぞ。» یا لبخند جواب می‌دهد.\nいただきます。\nitadakimasu\nعبارت کلیدی: いただきます',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-itadakimasu',
          expressionId: 'chrk-itadakimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-09-expr-thanks-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'سرِ میزِ آندو',
          bodyFa: 'どうぞ。ありがとうございます。いただきます。\ndouzo. arigatou gozaimasu. itadakimasu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-09-expr-thanks-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'تعارفِ آب',
          bodyFa: 'みずです。どうぞ。\nmizu desu. douzo',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: تعارف و سپاس',
          itemsFa: [
            'تعارف میزبان: «どうぞ。»',
            'سپاس پس از گرفتن چیزی یا کاری که برایت می‌کنند: «ありがとうございます。»',
            'درست پیش از خوردن، نوشیدن یا برداشتن چیزی: «いただきます。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-10-grammar-ne',
      type: 'grammar',
      titleFa: 'ذرهٔ «ね»: تأییدگیری',
      objectiveFa:
        'ذرهٔ «ね» را در پایان جملهٔ خبری می‌گذارد و جملهٔ تأییدگیری را از پرسش و از جملهٔ خبری ساده تشخیص می‌دهد.',
      core: true,
      order: 10,
      prerequisites: [
        'stn-l02-02-vocab-host',
        'stn-l02-03-vocab-adjectives',
        'stn-l02-04-vocab-work',
        'stn-l02-05-vocab-desk',
        'stn-l02-06-vocab-bag',
      ],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-10',
      teachesConcepts: [
        'gr-l02-pointers',
        'n5-lesson-02:stn-l02-10-grammar-ne:notice',
        'n5-lesson-02:stn-l02-10-grammar-ne:function',
        'n5-lesson-02:stn-l02-10-grammar-ne:function',
        'n5-lesson-02:stn-l02-10-grammar-ne:form',
        'n5-lesson-02:stn-l02-10-grammar-ne:build',
        'n5-lesson-02:stn-l02-10-grammar-ne:exit',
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
          patternJa: 'これ、あしたの しごとの しりょうです。',
          titleFa: 'مدارکِ کارِ فردا',
          bodyFa:
            'این جملهٔ راج است: «این مدارکِ کارِ فرداست.» یک جملهٔ خبری ساده است. حالا همین جمله را با یک ذرهٔ کوچک در پایان ببین که آن را به تأییدگیری تبدیل می‌کند.\nこれ、あしたの しごとの しりょうです。\nkore, ashita no shigoto no shiryou desu',
        },
        {
          kind: 'rule-card',
          id: 'rc-f1',
          patternJa: 'あしたの しごとの しりょうですね。',
          titleFa: 'جملهٔ تأییدگیری با «ね»',
          bodyFa:
            '«ね» در پایان جمله می‌آید و می‌گوید: «درست است، نه؟»؛ گوینده تأیید شنونده را می‌خواهد و شنونده با «はい。» جواب می‌دهد. همین ذره در مکالمه («きれいですね») احساس را هم قوی می‌کند: «چه زیباست!».\nあしたの しごとの しりょうですね。\nashita no shigoto no shiryou desu ne',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f2',
          exerciseIds: ['ex-stn-l02-10-grammar-ne-f2'],
        },
        {
          kind: 'rule-card',
          id: 'rc-m1',
          patternJa: 'N は N ですね',
          titleFa: 'چیدمانِ جملهٔ تأییدگیری',
          bodyFa: '«ね» درست پس از «です» می‌آید. جمله پرسشی نیست؛ خبری است و تأیید شنونده را می‌خواهد.',
          structureTable: {
            headers: ['جای‌نگهدار', 'نقش', 'مثال'],
            rows: [
              ['N は', 'موضوع جمله', 'かいしゃは'],
              ['N です', 'گفتار دربارهٔ موضوع', 'おなじです'],
              ['ね', 'ذرهٔ تأییدگیری، در پایان', 'ね'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'example-set',
          id: 'ex-m1',
          examples: [
            {
              id: 'm1-e0',
              role: 'anchor',
              ja: 'あしたの しごとの しりょうですね。',
              reading: 'ashita no shigoto no shiryou desu ne',
              fa: 'مدارکِ کارِ فرداست، نه؟',
            },
            {
              id: 'm1-e1',
              role: 'near',
              ja: 'あしたの しごとですね。',
              reading: 'ashita no shigoto desu ne',
              fa: 'کارِ فرداست، نه؟',
            },
            {
              id: 'm1-e2',
              role: 'varied',
              ja: 'かいしゃは おなじですね。',
              reading: 'kaisha wa onaji desu ne',
              fa: 'شرکت یکسان است، نه؟',
            },
            {
              id: 'm1-e3',
              role: 'faded',
              ja: 'ラジさんの かばんは きれいですね。',
              reading: 'raji san no kaban wa kiree desu ne',
              fa: 'کیفِ راج‌سان زیباست، نه؟',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e1',
          exerciseIds: ['ex-stn-l02-10-grammar-ne-e1'],
        },
        {
          kind: 'scene',
          id: 'sc-e1',
          titleFa: 'کارِ یکسان',
          bodyFa: 'しごとは おなじです。\nshigoto wa onaji desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: ذرهٔ «ね»',
          itemsFa: [
            '«ね» در پایان جمله می‌آید و تأیید می‌گیرد: «あしたの しごとの しりょうですね。»',
            'با «ですか» می‌پرسیم؛ با «ね» مطمئن می‌شویم.',
            'شنونده معمولاً با «はい。» جواب می‌دهد.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-11-vocab-kono',
      type: 'vocab',
      titleFa: 'اشاره‌گرهای وابسته: «この»، «その»، «あの»، «どの»',
      objectiveFa:
        'چهار اشاره‌گر «この»، «その»، «あの» و «どの» را بر اساس فاصله تا گوینده و شنونده در موقعیت درست به‌کار می‌برد.',
      core: true,
      order: 11,
      prerequisites: [
        'stn-l02-01-anchor',
        'stn-l02-03-vocab-adjectives',
        'stn-l02-04-vocab-work',
        'stn-l02-05-vocab-desk',
        'stn-l02-06-vocab-bag',
      ],
      lineRefs: ['s-n5-lesson-02-l12'],
      objectiveCode: 'OBJ-N5-LESSON-02-11',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-11-vocab-kono:encounter',
        'n5-lesson-02:stn-l02-11-vocab-kono:form',
        'n5-lesson-02:stn-l02-11-vocab-kono:meaning',
        'n5-lesson-02:stn-l02-11-vocab-kono:situation',
        'n5-lesson-02:stn-l02-11-vocab-kono:situation',
        'n5-lesson-02:stn-l02-11-vocab-kono:collocation',
        'n5-lesson-02:stn-l02-11-vocab-kono:build',
        'n5-lesson-02:stn-l02-11-vocab-kono:exit',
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
          titleFa: 'عکسی نزدیک آندو',
          bodyFa:
            'این جملهٔ آندو است: «このひとは わたしの ははです。» یعنی «این شخص مادرم است». واژهٔ آغازین، «この»، به چیزی نزدیک گوینده اشاره می‌کند و چسبیده به اسمِ بعدش می‌آید.\nこのひとは わたしの ははです。\nkono hito wa watashi no haha desu\nعبارت کلیدی: この',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'اشاره به چیز‌ها با نامشان',
          bodyFa:
            '«この» یعنی «این»، «その» و «あの» یعنی «آن»، و «どの» یعنی «کدام». هر چهار واژه پیش از اسم می‌آیند و چسبیده به آن نوشته می‌شوند: «このかばん» یعنی «این کیف». فرق «その» و «あの» را فاصله تعیین می‌کند.\nこの、その、あの、どの\nkono, sono, ano, dono\nعبارت کلیدی: この',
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
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-11-vocab-kono-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'دو کیف در اتاق',
          bodyFa:
            'そのかばんは きれいです。このかばんは わたしの かばんです。\nsono kaban wa kiree desu. kono kaban wa watashi no kaban desu',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'نزدیک من، نزدیک تو، دور',
          bodyFa:
            'چیزی که نزدیک خودت است: «この». چیزی که نزدیک کسی است که با او حرف می‌زنی: «その». چیزی که از هر دو نفر دور است: «あの». برای پرسیدن «کدام …؟»: «どの».\nこのかばん、そのかばん、あのかばん\nkono kaban, sono kaban, ano kaban\nعبارت کلیدی: この',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ano',
          wordId: 'voc-ano',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-dono',
          wordId: 'voc-dono',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-s2',
          exerciseIds: ['ex-stn-l02-11-vocab-kono-s2'],
        },
        {
          kind: 'scene',
          id: 'sc-s2',
          titleFa: 'سه چتر، سه صاحب',
          bodyFa:
            'このかさは わたしの かさです。そのかさは あんどうさんの かさです。あのかさは ラジさんの かさです。\nkono kasa wa watashi no kasa desu. sono kasa wa andou san no kasa desu. ano kasa wa raji san no kasa desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02-11-vocab-kono-c1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-11-vocab-kono-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'این یکی مالِ توست',
          bodyFa: 'このかばんは わたしの かばんです。\nkono kaban wa watashi no kaban desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: اشاره‌گرهای وابسته',
          itemsFa: [
            '«この»: چیزی نزدیک گوینده.',
            '«その»: چیزی نزدیک شنونده؛ «あの»: چیزی دور از هر دو.',
            '«どの»: پرسیدن «کدام …». هر چهار واژه چسبیده به اسم می‌آیند.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-12-vocab-kore',
      type: 'vocab',
      titleFa: 'اشاره‌گرهای تنها: «これ»، «それ»، «あれ»، «どれ»',
      objectiveFa:
        'چهار اشاره‌گر «これ»، «それ»، «あれ» و «どれ» را بر اساس فاصله تا گوینده و شنونده در موقعیت درست به‌کار می‌برد.',
      core: true,
      order: 12,
      prerequisites: ['stn-l02-01-anchor', 'stn-l02-04-vocab-work', 'stn-l02-06-vocab-bag', 'stn-l02-07-vocab-drinks'],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-12',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-12-vocab-kore:encounter',
        'n5-lesson-02:stn-l02-12-vocab-kore:form',
        'n5-lesson-02:stn-l02-12-vocab-kore:meaning',
        'n5-lesson-02:stn-l02-12-vocab-kore:situation',
        'n5-lesson-02:stn-l02-12-vocab-kore:situation',
        'n5-lesson-02:stn-l02-12-vocab-kore:collocation',
        'n5-lesson-02:stn-l02-12-vocab-kore:build',
        'n5-lesson-02:stn-l02-12-vocab-kore:exit',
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
          titleFa: 'مدارکی نزدیک راج',
          bodyFa:
            'این جملهٔ راج است: «これ、あしたの しごとの しりょうです。» یعنی «این مدارکِ کارِ فرداست». «これ» تنها می‌آید و به چیزی نزدیک گوینده اشاره می‌کند؛ پس از آن اسمی نمی‌آید.\nこれ、あしたの しごとの しりょうです。\nkore, ashita no shigoto no shiryou desu\nعبارت کلیدی: これ',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'اشاره به چیز‌ها بدون نامشان',
          bodyFa:
            '«これ» یعنی «این»، «それ» و «あれ» یعنی «آن»، و «どれ» یعنی «کدام‌یک». این واژه‌ها به‌تنهایی می‌آیند و اسمی پس از آن‌ها نمی‌آید. فرق «それ» و «あれ» را فاصله تعیین می‌کند.\nこれ、それ、あれ、どれ\nkore, sore, are, dore\nعبارت کلیدی: これ',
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
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-12-vocab-kore-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'این، آن نزدیک، آن دور',
          bodyFa:
            'چیزی که نزدیک خودت است: «これ». چیزی که نزدیک کسی است که با او حرف می‌زنی: «それ». چیزی که از هر دو نفر دور است: «あれ». برای پرسیدن «کدام‌یک؟»: «どれ».\nこれ、それ、あれ\nkore, sore, are\nعبارت کلیدی: これ',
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
          id: 'blk-ex-s2',
          exerciseIds: ['ex-stn-l02-12-vocab-kore-s2'],
        },
        {
          kind: 'scene',
          id: 'sc-s2',
          titleFa: 'سه لیوان روی میز',
          bodyFa:
            'これは ジュースです。それは おちゃです。あれは みずです。\nkore wa juusu desu. sore wa ocha desu. are wa mizu desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02-12-vocab-kore-c1'],
        },
        {
          kind: 'scene',
          id: 'sc-c1',
          titleFa: 'پرسشِ مهمان',
          bodyFa: 'みずは どれですか。\nmizu wa dore desu ka',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-12-vocab-kore-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: اشاره‌گرهای تنها',
          itemsFa: [
            '«これ»: چیزی نزدیک گوینده.',
            '«それ»: چیزی نزدیک شنونده؛ «あれ»: چیزی دور از هر دو.',
            '«どれ»: پرسیدن «کدام‌یک؟» این واژه‌ها به‌تنهایی می‌آیند و اسم پس از آن‌ها نمی‌آید.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-13-grammar-kono',
      type: 'grammar',
      titleFa: 'الگو: «この»، «その»، «あの» + اسم؛ «どの» + اسم',
      objectiveFa:
        'با گذاشتن «この»، «その» یا «あの» چسبیده به اسم به چیزی یا کسی اشاره می‌کند و با «どの» می‌پرسد «کدام …».',
      core: true,
      order: 13,
      prerequisites: [
        'stn-l02-11-vocab-kono',
        'stn-l02-12-vocab-kore',
        'stn-l02-03-vocab-adjectives',
        'stn-l02-04-vocab-work',
        'stn-l02-05-vocab-desk',
        'stn-l02-06-vocab-bag',
      ],
      lineRefs: ['s-n5-lesson-02-l11', 's-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-13',
      teachesConcepts: [
        'gr-l02-pointers',
        'n5-lesson-02:stn-l02-13-grammar-kono:notice',
        'n5-lesson-02:stn-l02-13-grammar-kono:function',
        'n5-lesson-02:stn-l02-13-grammar-kono:function',
        'n5-lesson-02:stn-l02-13-grammar-kono:form',
        'n5-lesson-02:stn-l02-13-grammar-kono:contrast',
        'n5-lesson-02:stn-l02-13-grammar-kono:contrast',
        'n5-lesson-02:stn-l02-13-grammar-kono:build',
        'n5-lesson-02:stn-l02-13-grammar-kono:exit',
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
          kind: 'rule-card',
          id: 'rc-n0',
          patternJa: 'ありがとうございます。いただきます。このひとは だれですか。',
          titleFa: 'پرسش دربارهٔ یک شخص',
          bodyFa:
            'این حرفِ راج است: «ممنونم. می‌خورم. این شخص کیست؟» بخشِ پایانی را ببین: «この» چسبیده به اسمِ بعدش آمده و به شخصی نزدیک گوینده اشاره می‌کند.\nありがとうございます。いただきます。このひとは だれですか。\narigatou gozaimasu. itadakimasu. kono hito wa dare desu ka',
        },
        {
          kind: 'rule-card',
          id: 'rc-f1',
          patternJa: 'この／その／あの ＋ N',
          titleFa: 'اشاره با نامِ چیز',
          bodyFa:
            'برای اشاره به چیزی یا کسی با نامش، پیش از اسم یکی از این سه را می‌گذاری: «この» نزدیک گوینده، «その» نزدیک شنونده، «あの» دور از هر دو. برای «کدام …؟» «どの» می‌آید: «どのかばん».\nこの／その／あの ＋ N',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f2',
          exerciseIds: ['ex-stn-l02-13-grammar-kono-f2'],
        },
        {
          kind: 'rule-card',
          id: 'rc-m1',
          patternJa: 'この／その／あの ＋ N',
          titleFa: 'ساختار: اشاره‌گر و اسم',
          bodyFa:
            'اشاره‌گر و اسم، چسبیده به هم، یک عبارت می‌سازند و بعد «は» می‌آید. با «どの» همین ساختار پرسش می‌شود: «どのかばん».',
          structureTable: {
            headers: ['جای‌نگهدار', 'نقش', 'مثال'],
            rows: [
              ['この／その／あの', 'اشاره‌گر، چسبیده به اسم', 'あの'],
              ['N', 'اسم', 'かばん'],
              ['は', 'نشانهٔ موضوع', 'は'],
              ['きれいです', 'توصیف مؤدبانه', 'きれいです'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'example-set',
          id: 'ex-m1',
          examples: [
            {
              id: 'm1-e0',
              role: 'anchor',
              ja: 'あのかばんは きれいです。',
              reading: 'ano kaban wa kiree desu',
              fa: 'آن کیفِ دور زیباست.',
            },
            {
              id: 'm1-e1',
              role: 'near',
              ja: 'このかばんは きれいです。',
              reading: 'kono kaban wa kiree desu',
              fa: 'این کیف زیباست.',
            },
            {
              id: 'm1-e2',
              role: 'varied',
              ja: 'そのかばんは きれいです。',
              reading: 'sono kaban wa kiree desu',
              fa: 'آن کیفِ نزدیک دوستت زیباست.',
            },
            {
              id: 'm1-e3',
              role: 'faded',
              ja: 'あのざっしは わたしの ざっしです。',
              reading: 'ano zasshi wa watashi no zasshi desu',
              fa: 'آن مجلهٔ دور، مجلهٔ من است.',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e1',
          exerciseIds: ['ex-stn-l02-13-grammar-kono-e1'],
        },
        {
          kind: 'scene',
          id: 'sc-e1',
          titleFa: 'چترِ راج‌سان',
          bodyFa: 'ラジさんのかさは このかさです。\nraji san no kasa wa kono kasa desu',
        },
        {
          kind: 'rule-card',
          id: 'rc-c1',
          patternJa: 'これ、あしたの しごとの しりょうです。',
          titleFa: '«これ» تنها، «この» با اسم',
          bodyFa:
            'در این جمله «これ» تنها نشانهٔ موضوع است و پس از آن اسمی نمی‌آید: «این مدارکِ کارِ فرداست.» وقتی نامِ چیز را می‌آوری، «この» چسبیده به اسم می‌آید: «このかばん» یعنی «این کیف». «これ» هیچ اسمی پس از خود نمی‌گیرد.\nこれ、あしたの しごとの しりょうです。\nkore, ashita no shigoto no shiryou desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-13-grammar-kono-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'پرسش دربارهٔ کیف',
          bodyFa: 'どのかばんですか。\ndono kaban desu ka',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: اشاره‌گر پیش از اسم',
          itemsFa: [
            '«この» نزدیک گوینده، «その» نزدیک شنونده، «あの» دور از هر دو؛ هر سه چسبیده به اسم می‌آیند.',
            'مثال: «あのかばんは きれいです。»',
            'با «どの» می‌پرسی «کدام …؟»: «どのかばんですか。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-14-grammar-kore',
      type: 'grammar',
      titleFa: 'الگو: «これ»، «それ»، «あれ»؛ «どれ»',
      objectiveFa: 'با «これ»، «それ» و «あれ» به چیزی بدون نامش اشاره می‌کند و با «どれ» می‌پرسد «کدام‌یک».',
      core: true,
      order: 14,
      prerequisites: [
        'stn-l02-12-vocab-kore',
        'stn-l02-10-grammar-ne',
        'stn-l02-07-vocab-drinks',
        'stn-l02-06-vocab-bag',
      ],
      lineRefs: ['s-n5-lesson-02-l5'],
      objectiveCode: 'OBJ-N5-LESSON-02-14',
      teachesConcepts: [
        'gr-l02-pointers',
        'n5-lesson-02:stn-l02-14-grammar-kore:notice',
        'n5-lesson-02:stn-l02-14-grammar-kore:function',
        'n5-lesson-02:stn-l02-14-grammar-kore:function',
        'n5-lesson-02:stn-l02-14-grammar-kore:form',
        'n5-lesson-02:stn-l02-14-grammar-kore:meaning',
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
          id: 'rc-n0',
          patternJa: 'これ、あしたの しごとの しりょうです。',
          titleFa: 'اشاره به مدارک',
          bodyFa:
            'این جملهٔ راج است: «これ、あしたの しごとの しりょうです。» یعنی «این مدارکِ کارِ فرداست». «これ» به‌تنهایی نشانهٔ موضوع است؛ پس از آن اسمی نمی‌آید و ادامهٔ جمله خبر را می‌سازد.\nこれ、あしたの しごとの しりょうです。\nkore, ashita no shigoto no shiryou desu',
        },
        {
          kind: 'rule-card',
          id: 'rc-f1',
          patternJa: 'これ、それ、あれ、どれ',
          titleFa: 'اشاره بدون نامِ چیز',
          bodyFa:
            'وقتی نام چیزی را نمی‌آوری و فقط به آن اشاره می‌کنی، این واژه‌ها تنها می‌آیند: «これ» چیزی نزدیک گوینده، «それ» چیزی نزدیک شنونده، «あれ» چیزی دور از هر دو، و «どれ» برای پرسیدن «کدام‌یک؟»\nこれ、それ、あれ、どれ\nkore, sore, are, dore',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f2',
          exerciseIds: ['ex-stn-l02-14-grammar-kore-f2'],
        },
        {
          kind: 'rule-card',
          id: 'rc-m1',
          patternJa: 'これは N です',
          titleFa: 'ساختار: اشاره‌گر تنها',
          bodyFa:
            'اشاره‌گر تنها جای اسم را می‌گیرد و «は» بعدش می‌آید. برای پرسش «کدام‌یک؟» «どれ» را در جای خبر می‌گذاری: «ジュースは どれですか。»',
          structureTable: {
            headers: ['جای‌نگهدار', 'نقش', 'مثال'],
            rows: [
              ['これ／それ／あれ', 'اشاره‌گر تنها', 'あれ'],
              ['は', 'نشانهٔ موضوع', 'は'],
              ['N', 'گفتار دربارهٔ موضوع', 'ジュース'],
              ['です', 'پایان مؤدبانهٔ خبر', 'です'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'example-set',
          id: 'ex-m1',
          examples: [
            {
              id: 'm1-e0',
              role: 'anchor',
              ja: 'あれは ジュースです。',
              reading: 'are wa juusu desu',
              fa: 'آن آب‌میوه است.',
            },
            {
              id: 'm1-e1',
              role: 'near',
              ja: 'それは おちゃです。',
              reading: 'sore wa ocha desu',
              fa: 'آن چای است.',
            },
            {
              id: 'm1-e2',
              role: 'varied',
              ja: 'これは わたしの みずです。',
              reading: 'kore wa watashi no mizu desu',
              fa: 'این آبِ من است.',
            },
            {
              id: 'm1-e3',
              role: 'faded',
              ja: 'あれは ラジさんの かばんです。',
              reading: 'are wa raji san no kaban desu',
              fa: 'آن کیف مالِ راج‌سان است.',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-e1',
          exerciseIds: ['ex-stn-l02-14-grammar-kore-e1'],
        },
        {
          kind: 'scene',
          id: 'sc-e1',
          titleFa: 'چیزی آن‌طرفِ اتاق',
          bodyFa: 'あれは みずです。\nare wa mizu desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-14-grammar-kore-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: اشاره‌گر تنها',
          itemsFa: [
            '«これ» نزدیک گوینده، «それ» نزدیک شنونده، «あれ» دور از هر دو؛ این‌ها تنها می‌آیند و اسم پس از آن‌ها نمی‌آید.',
            'مثال: «あれは ジュースです。»',
            'با «どれ» می‌پرسی «کدام‌یک؟»: «ジュースは どれですか。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-15-vocab-my-family',
      type: 'vocab',
      titleFa: 'خانوادهٔ خودم: «ひと»، «はは»، «ちち»، «あに»',
      objectiveFa:
        'واژه‌های «شخص»، «مادر»، «پدر» و «برادر بزرگ‌تر» را برای خانوادهٔ خودش در جمله می‌شناسد و دربارهٔ آن‌ها جملهٔ کوتاه می‌سازد.',
      core: true,
      order: 15,
      prerequisites: ['stn-l02-01-anchor', 'stn-l02-11-vocab-kono'],
      lineRefs: ['s-n5-lesson-02-l12'],
      objectiveCode: 'OBJ-N5-LESSON-02-15',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-15-vocab-my-family:encounter',
        'n5-lesson-02:stn-l02-15-vocab-my-family:form',
        'n5-lesson-02:stn-l02-15-vocab-my-family:meaning',
        'n5-lesson-02:stn-l02-15-vocab-my-family:meaning',
        'n5-lesson-02:stn-l02-15-vocab-my-family:collocation',
        'n5-lesson-02:stn-l02-15-vocab-my-family:build',
        'n5-lesson-02:stn-l02-15-vocab-my-family:exit',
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
          titleFa: 'جملهٔ آندو دربارهٔ مادرش',
          bodyFa:
            'آندو می‌گوید: «این شخص مادرِ من است.» «はは» دربارهٔ مادرِ خودِ گوینده است؛ در این بخش چهار واژه برای حرف‌زدن دربارهٔ خانوادهٔ خودت یاد می‌گیری.\nこのひとは わたしの ははです。\nkono hito wa watashi no haha desu\nعبارت کلیدی: はは',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'واژه‌های خانوادهٔ خودم',
          bodyFa:
            'به ترتیب: شخص، مادر، پدر و برادر بزرگ‌تر. سه واژهٔ آخر دربارهٔ خانوادهٔ خودِ گوینده‌اند و «ひと» به هر آدمی گفته می‌شود. برای خانوادهٔ دیگران شکل‌های دیگری هست که بعداً می‌آید.\nひと・はは・ちち・あに\nhito, haha, chichi, ani\nعبارت کلیدی: あに',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-hito',
          wordId: 'voc-hito',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-haha',
          wordId: 'voc-haha',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-15-vocab-my-family-m1'],
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-chichi',
          wordId: 'voc-chichi',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-ani',
          wordId: 'voc-ani',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-15-vocab-my-family-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'سه جمله، سه عضو',
          bodyFa:
            'このひとは わたしの ちちです。そのひとは わたしの ははです。あのひとは わたしの あにです。\nkono hito wa watashi no chichi desu. sono hito wa watashi no haha desu. ano hito wa watashi no ani desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m3',
          exerciseIds: ['ex-stn-l02-15-vocab-my-family-m3'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-15-vocab-my-family-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: خانوادهٔ خودم',
          itemsFa: [
            '«ひと» شخص است و به هر آدمی گفته می‌شود.',
            '«はは» مادر، «ちち» پدر و «あに» برادر بزرگ‌ترِ خودِ گوینده است.',
            'دربارهٔ «خانواده»، برادر کوچک‌تر، همسر و پرسشِ «چه کسی» در بخش بعد حرف می‌زنیم.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-15b-vocab-family-more',
      type: 'vocab',
      titleFa: 'خانواده، برادر کوچک‌تر، همسر و «だれ»',
      objectiveFa:
        'واژه‌های «خانواده»، «برادر کوچک‌تر» و «همسر» را برای خانوادهٔ خودش به‌کار می‌برد و با «だれ» از هویت یک شخص می‌پرسد.',
      core: true,
      order: 16,
      prerequisites: ['stn-l02-15-vocab-my-family'],
      lineRefs: ['s-n5-lesson-02-l11'],
      objectiveCode: 'OBJ-N5-LESSON-02-16',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-15b-vocab-family-more:encounter',
        'n5-lesson-02:stn-l02-15b-vocab-family-more:form',
        'n5-lesson-02:stn-l02-15b-vocab-family-more:meaning',
        'n5-lesson-02:stn-l02-15b-vocab-family-more:situation',
        'n5-lesson-02:stn-l02-15b-vocab-family-more:situation',
        'n5-lesson-02:stn-l02-15b-vocab-family-more:collocation',
        'n5-lesson-02:stn-l02-15b-vocab-family-more:register',
        'n5-lesson-02:stn-l02-15b-vocab-family-more:build',
        'n5-lesson-02:stn-l02-15b-vocab-family-more:exit',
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
          titleFa: 'پرسشِ راج در خانهٔ آندو',
          bodyFa:
            'راج می‌گوید: «ممنونم. می‌خورم. این شخص کیست؟» با «だれ» از هویتِ یک شخص می‌پرسیم؛ این واژه را در این بخش یاد می‌گیری.\nありがとうございます。いただきます。このひとは だれですか。\narigatou gozaimasu. itadakimasu. kono hito wa dare desu ka\nعبارت کلیدی: だれ',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'چهار واژهٔ دیگر',
          bodyFa:
            '«かぞく» خانواده، «おとうと» برادر کوچک‌ترِ خودِ گوینده و «つま» همسرِ زنِ خودِ گوینده است؛ «だれ» واژهٔ پرسش «چه کسی» است. این چهار واژه را در این بخش می‌آموزی.\nかぞく・おとうと・つま・だれ\nkazoku, otouto, tsuma, dare\nعبارت کلیدی: おとうと',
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
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-15b-vocab-family-more-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'دو جمله، دو عضو',
          bodyFa:
            'このひとは わたしの おとうとです。そのひとは わたしの つまです。\nkono hito wa watashi no otouto desu. sono hito wa watashi no tsuma desu',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'دربارهٔ یک شخص',
          bodyFa:
            'با «このひとは だれですか。» می‌پرسی: «این شخص کیست؟» و پاسخ می‌دهی: «این شخص برادر کوچک‌ترم است.»\nこのひとは わたしの おとうとです。このひとは だれですか。\nkono hito wa watashi no otouto desu. kono hito wa dare desu ka\nعبارت کلیدی: だれ',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-kazoku',
          wordId: 'voc-kazoku',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-dare',
          wordId: 'voc-dare',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-k1',
          exerciseIds: ['ex-stn-l02-15b-vocab-family-more-k1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m3',
          exerciseIds: ['ex-stn-l02-15b-vocab-family-more-m3'],
        },
        {
          kind: 'scene',
          id: 'sc-m3',
          titleFa: 'پرسش و پاسخ',
          bodyFa:
            'このひとは だれですか。そのひとは わたしの おとうとです。\nkono hito wa dare desu ka. sono hito wa watashi no otouto desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-r1',
          exerciseIds: ['ex-stn-l02-15b-vocab-family-more-r1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-15b-vocab-family-more-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: خانواده، برادر کوچک‌تر، همسر و پرسش',
          itemsFa: [
            '«かぞく» خانواده؛ «おとうと» برادر کوچک‌ترِ خودِ گوینده و «つま» همسرِ زنِ خودِ گوینده است.',
            '«だれ» واژهٔ پرسش «چه کسی» است: «このひとは だれですか。» یعنی «این شخص کیست؟»',
            'برای خانوادهٔ دیگران شکل‌های دیگری هست که در بخش بعد می‌آید.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-16-vocab-other-family',
      type: 'vocab',
      titleFa: 'خانوادهٔ دیگران: «おかあさん»، «おにいさん»، «おくさん»',
      objectiveFa:
        'واژه‌های «مادرِ شخص دیگر»، «برادر بزرگ‌ترِ شخص دیگر» و «همسرِ شخص دیگر» را از واژه‌های خانوادهٔ خودم تشخیص می‌دهد و دربارهٔ خانوادهٔ یک همکار جملهٔ کوتاه می‌سازد.',
      core: true,
      order: 17,
      prerequisites: ['stn-l02-15-vocab-my-family', 'stn-l02-15b-vocab-family-more'],
      lineRefs: ['s-n5-lesson-02-l13'],
      objectiveCode: 'OBJ-N5-LESSON-02-17',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-16-vocab-other-family:encounter',
        'n5-lesson-02:stn-l02-16-vocab-other-family:form',
        'n5-lesson-02:stn-l02-16-vocab-other-family:meaning',
        'n5-lesson-02:stn-l02-16-vocab-other-family:meaning',
        'n5-lesson-02:stn-l02-16-vocab-other-family:situation',
        'n5-lesson-02:stn-l02-16-vocab-other-family:register',
        'n5-lesson-02:stn-l02-16-vocab-other-family:build',
        'n5-lesson-02:stn-l02-16-vocab-other-family:exit',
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
          titleFa: 'پرسشِ راج دربارهٔ خانوادهٔ آندو',
          bodyFa:
            'راج می‌گوید: «مادرِ شماست؟ چه زیباست. این شخص برادر کوچک‌ترِ شماست؟» «おかあさん» مادرِ شخص دیگر و «おとうとさん» برادر کوچک‌ترِ شخص دیگر است.\nおかあさんですか、きれいですね。このひとは おとうとさんですか。\nokaasan desu ka, kiree desu ne. kono hito wa otouto san desu ka\nعبارت کلیدی: おかあさん',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'واژه‌های خانوادهٔ دیگران',
          bodyFa:
            'به ترتیب: مادر، برادر بزرگ‌تر، برادر کوچک‌تر و همسر (زن)ِ شخص دیگر. هر چهار واژه به «さん» پایان می‌یابند؛ دربارهٔ خانوادهٔ خودت به‌جای آن‌ها شکل‌های سادهٔ «はは»، «あに»، «おとうと» و «つま» را به‌کار می‌بری.\nおかあさん・おにいさん・おとうとさん・おくさん\nokaasan, oniisan, otouto san, okusan\nعبارت کلیدی: さん',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-okaasan',
          wordId: 'voc-okaasan',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-oniisan',
          wordId: 'voc-oniisan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-16-vocab-other-family-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'دو واژهٔ «さん»دار',
          bodyFa:
            'ラジさんのおかあさんです。そのひとは ラジさんのおにいさんです。\nraji san no okaasan desu. sono hito wa raji san no oniisan desu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-okusan',
          wordId: 'voc-okusan',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-16-vocab-other-family-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'دو عضوِ دیگر',
          bodyFa:
            'このひとは ラジさんのおくさんです。あのひとは ラジさんのおにいさんです。\nkono hito wa raji san no okusan desu. ano hito wa raji san no oniisan desu',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'برادر بزرگ‌ترِ یک همکار',
          bodyFa:
            'همکارِ تو عکسِ خانواده‌اش را نشان می‌دهد و به برادرش اشاره می‌کند. تو دربارهٔ آن برادر می‌گویی: «برادر بزرگ‌ترِ راج‌سان است»؛ «おにいさん» برای برادر بزرگ‌ترِ شخص دیگر است.\nラジさんのおにいさんです。\nraji san no oniisan desu\nعبارت کلیدی: おにいさん',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q1',
          exerciseIds: ['ex-stn-l02-16-vocab-other-family-q1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-16-vocab-other-family-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: خانوادهٔ دیگران',
          itemsFa: [
            '«おかあさん» مادرِ شخص دیگر، «おにいさん» برادر بزرگ‌ترِ شخص دیگر، «おとうとさん» برادر کوچک‌ترِ شخص دیگر و «おくさん» همسرِ شخص دیگر است.',
            'هر چهار واژه به «さん» پایان می‌یابند؛ هجای نخستِ «おかあさん» و «おにいさん» نشانهٔ مؤدبانه است.',
            'برای خانوادهٔ خودت «はは»، «あに»، «おとうと» و «つま» را به‌کار می‌بری.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-17-kanji-haha',
      type: 'kanji',
      titleFa: 'کانجی «母» (مادر) در «はは» و «おかあさん»',
      objectiveFa:
        'کانجی «母» را در دو واژهٔ «はは» و «おかあさん» می‌شناسد و خوانش آن را درون همین دو واژه تشخیص می‌دهد.',
      core: true,
      order: 18,
      prerequisites: ['stn-l02-15-vocab-my-family', 'stn-l02-15b-vocab-family-more', 'stn-l02-16-vocab-other-family'],
      lineRefs: ['s-n5-lesson-02-l12'],
      objectiveCode: 'kj-6bcd',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-17-kanji-haha:encounter',
        'n5-lesson-02:stn-l02-17-kanji-haha:shape',
        'n5-lesson-02:stn-l02-17-kanji-haha:reading',
        'n5-lesson-02:stn-l02-17-kanji-haha:reading',
        'n5-lesson-02:stn-l02-17-kanji-haha:anchor2',
        'n5-lesson-02:stn-l02-17-kanji-haha:stroke',
        'n5-lesson-02:stn-l02-17-kanji-haha:exit',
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
          titleFa: 'کانجی «مادر» در دو واژه',
          bodyFa:
            'کانجی «母» معنای «مادر» می‌دهد و در دو واژهٔ این فصل نشسته است: «母» تنها «はは» خوانده می‌شود و یعنی مادرِ خودم؛ «お母さん» «おかあさん» خوانده می‌شود و یعنی مادرِ شخص دیگر.\n母（はは）・お母さん（おかあさん）\nhaha, okaasan\nعبارت کلیدی: 母',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'قاب، دو نقطه، یک خط بلند',
          bodyFa:
            'شکل «母» از تصویرِ زنی آمده که دو فرزندش (دو نقطه) در آغوش دارد. سه بخش دارد: قاب بسته، دو نقطه درونِ قاب و خطِ افقیِ بلندِ پایانی که از دو طرف بیرون می‌زند.\n母\nhaha\nعبارت کلیدی: 母',
        },
        {
          kind: 'kanji-card',
          id: 'kcard-kj-6bcd',
          kanjiId: 'kj-6bcd',
          anchorWordIds: ['voc-haha', 'voc-okaasan'],
          noteFa:
            'مفهوم «母» «مادر» است. این کانجی در دو واژهٔ این فصل دیده می‌شود: تنها و بی‌هیچ چیز دیگری «はは» خوانده می‌شود و یعنی مادرِ خودِ گوینده؛ وقتی پیشش «お» و پسش «さん» بنشیند «お母さん» می‌شود که برای مادرِ شخص دیگری به‌کار می‌رود. خوانش را درون همین دو واژه یاد بگیر.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-r1',
          exerciseIds: ['ex-stn-l02-17-kanji-haha-r1'],
        },
        {
          kind: 'scene',
          id: 'sc-l1',
          titleFa: 'کانجی «母» در مکالمه',
          bodyFa:
            'آندو می‌گوید: «این شخص مادرِ من است.» در مکالمه این واژه با کانا نوشته شد («はは»)؛ در واژه‌نامه با کانجی «母» می‌آید و همان «はは» خوانده می‌شود.\nこのひとは わたしの ははです。\nkono hito wa watashi no haha desu\nعبارت کلیدی: はは',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-a1',
          exerciseIds: ['ex-stn-l02-17-kanji-haha-a1'],
        },
        {
          kind: 'writing-practice',
          id: 'wp-k1',
          characters: ['母'],
          initialMode: 'guided',
          instructionsFa:
            'پنج ضربه: ستونِ چپ که پایین به راست می‌پیچد؛ خطِ بالا که در راست پایین می‌آید؛ دو نقطه درونِ قاب؛ و در پایان خطِ افقیِ بلند که از دو طرف بیرون می‌زند.',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: کانجی «مادر»',
          itemsFa: [
            '«母» یعنی «مادر» و در دو واژهٔ این فصل دیده می‌شود.',
            'تنها: «母» خوانده می‌شود «はは»، مادرِ خودم؛ در «お母さん» خوانده می‌شود «かあ».',
            'شکل: قاب بسته، دو نقطه درون و خطِ افقیِ بلند در پایان؛ پنج ضربه.',
          ],
        },
      ],
      fsrsItems: ['kj-rec-kj-6bcd', 'kj-wri-kj-6bcd'],
    },
    {
      slug: 'stn-l02-19-grammar-family',
      type: 'grammar',
      titleFa: 'شکل منفیِ «じゃ ありません» با واژه‌های خانواده',
      objectiveFa:
        'شکل گفتاریِ منفیِ «じゃ ありません» را با واژه‌های خانواده می‌سازد و جملهٔ منفی را از جملهٔ مثبت تشخیص می‌دهد.',
      core: true,
      order: 19,
      prerequisites: [
        'stn-l02-15-vocab-my-family',
        'stn-l02-15b-vocab-family-more',
        'stn-l02-16-vocab-other-family',
        'stn-l02-03-vocab-adjectives',
        'stn-l02-10-grammar-ne',
      ],
      lineRefs: ['s-n5-lesson-02-l14'],
      objectiveCode: 'OBJ-N5-LESSON-02-19',
      teachesConcepts: [
        'gr-l02-family-numbers',
        'n5-lesson-02:stn-l02-19-grammar-family:function',
        'n5-lesson-02:stn-l02-19-grammar-family:function',
        'n5-lesson-02:stn-l02-19-grammar-family:form',
        'n5-lesson-02:stn-l02-19-grammar-family:meaning',
        'n5-lesson-02:stn-l02-19-grammar-family:contrast',
        'n5-lesson-02:stn-l02-19-grammar-family:build',
        'n5-lesson-02:stn-l02-19-grammar-family:exit',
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
          id: 'rc-f0',
          patternJa: 'このひとは おとうとじゃ ありません。このひとは あにです。',
          titleFa: 'پاسخِ آندو: یک جملهٔ منفی',
          bodyFa:
            'آندو می‌گوید: «این شخص برادر کوچک‌ترم نیست. این شخص برادر بزرگ‌ترم است.» جملهٔ اول چیزی را رد می‌کند؛ این شکلِ منفی را در این بخش با واژه‌های خانواده تمرین می‌کنی.\nこのひとは おとうとじゃ ありません。このひとは あにです。\nkono hito wa otouto ja arimasen. kono hito wa ani desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f1',
          exerciseIds: ['ex-stn-l02-19-grammar-family-f1'],
        },
        {
          kind: 'rule-card',
          id: 'rc-j1',
          patternJa: 'N じゃ ありません ／ N では ありません',
          titleFa: 'شکل گفتاریِ «では» در نفی',
          bodyFa:
            'در گفتار، «では» در شکل منفی «じゃ» می‌شود: «おとうとじゃ ありません。» همان «おとうとでは ありません。» است و یعنی «برادر کوچک‌ترم نیست». در نوشتارِ مؤدبانه «では» و در گفتار «じゃ» می‌آید.\nN ja arimasen / N de wa arimasen',
          structureTable: {
            headers: ['جای‌نگهدار', 'نقش', 'مثال'],
            rows: [
              ['N', 'اسم؛ عضوِ خانواده', 'おとうと'],
              ['じゃ／では', 'نشانهٔ نفی (شکل گفتاری / مؤدبانه)', 'じゃ'],
              ['ありません', 'پایانِ منفی', 'ありません'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'example-set',
          id: 'ex-j1',
          examples: [
            {
              id: 'j1-e0',
              role: 'anchor',
              ja: 'このひとは おとうとじゃ ありません。',
              reading: 'kono hito wa otouto ja arimasen',
              fa: 'این شخص برادر کوچک‌ترم نیست.',
            },
            {
              id: 'j1-e1',
              role: 'near',
              ja: 'このひとは あにじゃ ありません。',
              reading: 'kono hito wa ani ja arimasen',
              fa: 'این شخص برادر بزرگ‌ترم نیست.',
            },
            {
              id: 'j1-e2',
              role: 'varied',
              ja: 'そのひとは ラジさんのおかあさんじゃ ありません。',
              reading: 'sono hito wa raji san no okaasan ja arimasen',
              fa: 'آن شخص مادرِ راج‌سان نیست.',
            },
            {
              id: 'j1-e3',
              role: 'faded',
              ja: 'あのひとは おくさんじゃ ありません。',
              reading: 'ano hito wa okusan ja arimasen',
              fa: 'آن شخص همسرِ او نیست.',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-19-grammar-family-m1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c2',
          exerciseIds: ['ex-stn-l02-19-grammar-family-c2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-19-grammar-family-b1'],
        },
        {
          kind: 'scene',
          id: 'sc-b1',
          titleFa: 'از مثبت به منفی',
          bodyFa:
            'این جمله خبریِ مثبت است: «این شخص برادر بزرگ‌تر است». آن را با کاشی‌ها به جملهٔ منفی تبدیل می‌کنی.\nこのひとは おにいさんです。\nkono hito wa oniisan desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: شکل منفی',
          itemsFa: [
            'در گفتار «じゃ ありません» و در نوشتارِ مؤدبانه «では ありません».',
            '«じゃ ありません» پس از اسم می‌آید و جمله را منفی می‌کند: «このひとは あにじゃ ありません。»',
            'این شکل با هر اسمِ خانواده یکسان است؛ فقط اسمِ پیش از «じゃ ありません» عوض می‌شود.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-20-vocab-numbers',
      type: 'vocab',
      titleFa: 'اعداد: «いち»…«じゅう»، «ひゃく»، «せん»، «まん»',
      objectiveFa:
        'اعداد یک تا ده را به ترتیب با خوانش می‌شناسد و واحدهای «ده»، «صد»، «هزار» و «ده‌هزار» را از هم جدا می‌کند.',
      core: true,
      order: 20,
      prerequisites: ['stn-l02-01-anchor'],
      lineRefs: ['s-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-20',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-20-vocab-numbers:encounter',
        'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
        'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
        'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
        'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
        'n5-lesson-02:stn-l02-20-vocab-numbers:collocation',
        'n5-lesson-02:stn-l02-20-vocab-numbers:build',
        'n5-lesson-02:stn-l02-20-vocab-numbers:exit',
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
          titleFa: 'پاسخ آندو با عدد',
          bodyFa:
            'آندو در پاسخِ راج تعدادِ خانواده‌اش را با عدد می‌گوید: «ぜんぶで 4 にんです。» یعنی «در مجموع چهار نفر». اعداد یک تا ده و واحدهای بزرگ‌تر در جدول آمده‌اند.\nちち、はは、あにと わたしです。ぜんぶで 4 にんです。ラジさんの ごかぞくは なんにんですか。\nchichi, haha, ani to watashi desu. zenbu de yo nin desu. raji san no gokazoku wa nannin desu ka\nعبارت کلیدی: 4',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-ichi',
          wordId: 'voc-num-ichi',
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
          kind: 'exercise',
          id: 'blk-ex-q2',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-q2'],
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-yon',
          wordId: 'voc-num-yon',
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
          kind: 'exercise',
          id: 'blk-ex-q3',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-q3'],
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-nana',
          wordId: 'voc-num-nana',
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
          kind: 'exercise',
          id: 'blk-ex-q4',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-q4'],
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-num-juu',
          wordId: 'voc-num-juu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-hyaku',
          wordId: 'voc-hyaku',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-sen',
          wordId: 'voc-sen',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q5',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-q5'],
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-man',
          wordId: 'voc-man',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c2',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-c2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-20-vocab-numbers-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: اعداد',
          itemsFa: [
            '«いち» تا «じゅう» یعنی یک تا ده؛ «さん» اینجا فقط عدد است.',
            '«よん»، «なな» و «きゅう» خوانش دوم هم دارند که در بخش اعداد بزرگ‌تر می‌آید.',
            '«ひゃく» صد، «せん» هزار و «まん» ده‌هزار است.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-21-grammar-numbers',
      type: 'grammar',
      titleFa: 'اعداد ۱۱ تا ۹۹ و خوانشِ عدد پیش از شمارش',
      objectiveFa:
        'اعداد یازده تا نودونه را با «じゅう» می‌سازد و می‌خواند و خوانشِ درستِ چهار، هفت و نه را پیش از پسوندِ شمارش انتخاب می‌کند.',
      core: true,
      order: 21,
      prerequisites: ['stn-l02-20-vocab-numbers', 'stn-l02-04-vocab-work'],
      lineRefs: ['s-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-21',
      teachesConcepts: [
        'gr-l02-family-numbers',
        'n5-lesson-02:stn-l02-21-grammar-numbers:notice',
        'n5-lesson-02:stn-l02-21-grammar-numbers:form',
        'n5-lesson-02:stn-l02-21-grammar-numbers:meaning',
        'n5-lesson-02:stn-l02-21-grammar-numbers:meaning',
        'n5-lesson-02:stn-l02-21-grammar-numbers:meaning',
        'n5-lesson-02:stn-l02-21-grammar-numbers:contrast',
        'n5-lesson-02:stn-l02-21-grammar-numbers:contrast',
        'n5-lesson-02:stn-l02-21-grammar-numbers:build',
        'n5-lesson-02:stn-l02-21-grammar-numbers:exit',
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
          id: 'rc-n0',
          patternJa: 'ちち、はは、あにと わたしです。ぜんぶで 4 にんです。ラジさんの ごかぞくは なんにんですか。',
          titleFa: 'عددِ چهار در پاسخ آندو',
          bodyFa:
            'آندو می‌گوید: «پدرم، مادرم، برادر بزرگ‌ترم و خودم. در کل چهار نفر. خانوادهٔ راج‌سان چند نفر است؟» او تعداد را با «4 にん» گفت؛ برای تعدادهای بزرگ‌تر، اعداد با «じゅう» ساخته می‌شوند.\nちち、はは、あにと わたしです。ぜんぶで 4 にんです。ラジさんの ごかぞくは なんにんですか。\nchichi, haha, ani to watashi desu. zenbu de yo nin desu. raji san no gokazoku wa nannin desu ka',
        },
        {
          kind: 'rule-card',
          id: 'rc-f1',
          patternJa: 'じゅういち・じゅうご・にじゅう・にじゅうさん・ごじゅう',
          titleFa: 'کارِ «じゅう» در عدد',
          bodyFa:
            '«じゅう» پس از عدد بیاید («に + じゅう»)، «ده‌تا از آن عدد» می‌سازد: «にじゅう» یعنی بیست. «じゅう» پیش از عدد بیاید («じゅう + ご»)، ده را به آن می‌افزاید: «じゅうご» یعنی پانزده.\njuuichi, juugo, nijuu, nijuusan, gojuu',
          structureTable: {
            headers: ['ساخت', 'شکل', 'عدد'],
            rows: [
              ['じゅう + いち', 'じゅういち', '۱۱'],
              ['じゅう + ご', 'じゅうご', '۱۵'],
              ['に + じゅう', 'にじゅう', '۲۰'],
              ['に + じゅう + さん', 'にじゅうさん', '۲۳'],
              ['ご + じゅう', 'ごじゅう', '۵۰'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f2',
          exerciseIds: ['ex-stn-l02-21-grammar-numbers-f2'],
        },
        {
          kind: 'scene',
          id: 'sc-f2',
          titleFa: 'پنجاه یا پانزده',
          bodyFa: 'じゅうご・ごじゅう\njuugo, gojuu',
        },
        {
          kind: 'rule-card',
          id: 'rc-m1',
          patternJa: 'じゅうに・にじゅう・にじゅうに',
          titleFa: 'یک قطعه، دو ترتیب',
          bodyFa:
            'به ترتیب: «じゅうに» دوازده، «にじゅう» بیست و «にじゅうに» بیست‌ودو. همان دو قطعه با دو ترتیب، دو عدد می‌سازند؛ با یک «に» دیگر عددِ سوم ساخته می‌شود.\nじゅうに・にじゅう・にじゅうに\njuuni, nijuu, nijuuni',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-21-grammar-numbers-m2'],
        },
        {
          kind: 'rule-card',
          id: 'rc-c1',
          patternJa: 'よんかい・ななかい・きゅうかい',
          titleFa: 'خوانشِ عدد پیش از پسوندِ شمارش',
          bodyFa:
            'عددِ ۴، ۷ و ۹ پیش از پسوندِ شمارش «よん»، «なな» و «きゅう» خوانده می‌شوند: «よんかい» طبقهٔ چهارم. همین سه عدد خوانشِ دومی دارند («し»، «しち»، «く») که در نام ماه‌ها می‌آید: «しがつ»، «しちがつ»، «くがつ».\nyon kai, nana kai, kyuu kai',
          structureTable: {
            headers: ['عدد', 'پیش از پسوندِ شمارش', 'خوانشِ دوم (در نام ماه‌ها)'],
            rows: [
              ['۴', 'よん', 'し'],
              ['۷', 'なな', 'しち'],
              ['۹', 'きゅう', 'く'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'example-set',
          id: 'ex-c1',
          examples: [
            {
              id: 'c1-e0',
              role: 'anchor',
              ja: 'ラジさんの かいしゃは よんかいです。',
              reading: 'raji san no kaisha wa yon kai desu',
              fa: 'شرکتِ راج‌سان طبقهٔ چهارم است.',
            },
            {
              id: 'c1-e1',
              role: 'near',
              ja: 'あんどうさんの かいしゃは ななかいです。',
              reading: 'andou san no kaisha wa nana kai desu',
              fa: 'شرکتِ آندو‌سان طبقهٔ هفتم است.',
            },
            {
              id: 'c1-e2',
              role: 'varied',
              ja: 'かいしゃは じゅうななかいです。',
              reading: 'kaisha wa juunana kai desu',
              fa: 'شرکت طبقهٔ هفدهم است.',
            },
            {
              id: 'c1-e3',
              role: 'faded',
              ja: 'ラジさんの かいしゃは ななかいですか。',
              reading: 'raji san no kaisha wa nana kai desu ka',
              fa: 'شرکتِ راج‌سان طبقهٔ هفتم است؟',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c2',
          exerciseIds: ['ex-stn-l02-21-grammar-numbers-c2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-21-grammar-numbers-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: اعداد ۱۱ تا ۹۹',
          itemsFa: [
            '«じゅう» پس از عدد: ده‌تا از آن («にじゅう» بیست)؛ پیش از عدد: ده به‌علاوهٔ آن («じゅうご» پانزده).',
            'پیش از پسوندِ شمارش «よん»، «なな» و «きゅう» می‌آیند: «よんかい» طبقهٔ چهارم.',
            '«し»، «しち» و «く» در نام ماه‌ها می‌آیند: «しちがつ» ژوئیه.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-22-vocab-counting',
      type: 'vocab',
      titleFa: 'شمارش آدم‌ها: «なんにん»، «ふたり»، «と»، «ぜんぶ»',
      objectiveFa: 'با «なんにん» تعداد آدم‌ها را می‌پرسد و با «と» و «ふたり» دربارهٔ دو نفر جمله می‌سازد.',
      core: true,
      order: 22,
      prerequisites: ['stn-l02-20-vocab-numbers', 'stn-l02-15-vocab-my-family', 'stn-l02-15b-vocab-family-more'],
      lineRefs: ['s-n5-lesson-02-l15', 's-n5-lesson-02-l17'],
      objectiveCode: 'OBJ-N5-LESSON-02-22',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-22-vocab-counting:encounter',
        'n5-lesson-02:stn-l02-22-vocab-counting:form',
        'n5-lesson-02:stn-l02-22-vocab-counting:meaning',
        'n5-lesson-02:stn-l02-22-vocab-counting:meaning',
        'n5-lesson-02:stn-l02-22-vocab-counting:situation',
        'n5-lesson-02:stn-l02-22-vocab-counting:collocation',
        'n5-lesson-02:stn-l02-22-vocab-counting:build',
        'n5-lesson-02:stn-l02-22-vocab-counting:exit',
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
          titleFa: 'پرسش راج از آندو',
          bodyFa:
            'راج می‌گوید: «خانوادهٔ شما چند نفر است؟» با «なんにん» تعداد آدم‌ها را می‌پرسیم؛ در این بخش واژه‌های شمارش آدم‌ها را یاد می‌گیری.\nごかぞくは なんにん ですか。\ngokazoku wa nannin desu ka\nعبارت کلیدی: なんにん',
        },
        {
          kind: 'scene',
          id: 'sc-f1',
          titleFa: 'چهار واژهٔ شمارش آدم‌ها',
          bodyFa:
            '«なんにん» پرسشِ «چند نفر» است و «ふたり» پاسخِ دو نفر. «と» میان دو اسم می‌نشیند و آن‌ها را به هم وصل می‌کند. «ぜんぶ» یعنی «همه» و «ぜんぶで» یعنی «در مجموع».\nなんにん・ふたり・と・ぜんぶ\nnannin, futari, to, zenbu\nعبارت کلیدی: と',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-nannin',
          wordId: 'voc-nannin',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-futari',
          wordId: 'voc-futari',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-22-vocab-counting-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-m1',
          titleFa: 'دو نفر',
          bodyFa: 'わたしの かぞくは ふたりです。\nwatashi no kazoku wa futari desu',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-to',
          wordId: 'voc-to',
        },
        {
          kind: 'vocab-card',
          id: 'wcard-voc-zenbu',
          wordId: 'voc-zenbu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-22-vocab-counting-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'یک واژه برای کلِ گروه',
          bodyFa: 'かぞくは ぜんぶで ふたりです。\nkazoku wa zenbu de futari desu',
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'پاسخ راج دربارهٔ خانواده‌اش',
          bodyFa:
            'راج می‌گوید: «من و همسرم؛ دو نفر.» «と» دو اسم را به هم وصل می‌کند و «ふたり» تعداد آن‌ها را می‌گوید؛ برای «دو نفر» این شکل ویژه را به‌کار می‌بریم.\nわたしと つまの ふたりです。\nwatashi to tsuma no futari desu\nعبارت کلیدی: ふたり',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02-22-vocab-counting-c1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-22-vocab-counting-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: واژه‌های شمارش',
          itemsFa: [
            '«なんにん» پرسشِ «چند نفر» است.',
            '«ふたり» دو نفر؛ «と» دو اسم را به هم وصل می‌کند.',
            '«ぜんぶ» «همه»؛ «ぜんぶで» یعنی «در مجموع» و پیش از تعداد می‌آید: «ぜんぶで ふたりです。»',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-23-expr-family',
      type: 'expression',
      titleFa: 'عبارت: «ごかぞくは なんにんですか»',
      objectiveFa:
        'با «ごかぞくは なんにんですか» تعداد اعضای خانوادهٔ شنونده را می‌پرسد و این پرسش را از پرسشِ هویتِ یک شخص تشخیص می‌دهد.',
      core: true,
      order: 23,
      prerequisites: ['stn-l02-22-vocab-counting', 'stn-l02-19-grammar-family', 'stn-l02-16-vocab-other-family'],
      lineRefs: ['s-n5-lesson-02-l15'],
      objectiveCode: 'OBJ-N5-LESSON-02-23',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-23-expr-family:encounter',
        'n5-lesson-02:stn-l02-23-expr-family:meaning',
        'n5-lesson-02:stn-l02-23-expr-family:situation',
        'n5-lesson-02:stn-l02-23-expr-family:collocation',
        'n5-lesson-02:stn-l02-23-expr-family:build',
        'n5-lesson-02:stn-l02-23-expr-family:exit',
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
          titleFa: 'پرسشِ راج دربارهٔ تعداد خانواده',
          bodyFa:
            'راج می‌گوید: «خانوادهٔ شما چند نفر است؟» کارکرد: پرسیدنِ تعداد اعضای خانوادهٔ شنونده. زمان: وقتی دربارهٔ خانوادهٔ یک همکار یا دوست حرف می‌زنی.\nごかぞくは なんにん ですか。\ngokazoku wa nannin desu ka\nعبارت کلیدی: なんにん',
        },
        {
          kind: 'expression-card',
          id: 'ecard-chrk-gokazoku-wa-nannin',
          expressionId: 'chrk-gokazoku-wa-nannin',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-23-expr-family-m1'],
        },
        {
          kind: 'scene',
          id: 'sc-s1',
          titleFa: 'بخش‌های عبارت',
          bodyFa:
            'عبارت چهار بخش دارد: «ごかぞく» خانواده با پیشوندِ محترمانهٔ «ご»، «は» نشانهٔ موضوع، «なんにん» «چند نفر» و «ですか» پایانِ مؤدبانهٔ پرسش. پاسخ با «عدد + にん» داده می‌شود که در بخش بعدی می‌آموزی.\nごかぞく・は・なんにん・ですか\ngokazoku, wa, nannin, desu ka\nعبارت کلیدی: なんにん',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c1',
          exerciseIds: ['ex-stn-l02-23-expr-family-c1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-23-expr-family-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: پرسشِ تعداد خانواده',
          itemsFa: [
            'پرسشِ تعداد اعضای خانوادهٔ شنونده: «ごかぞくは なんにんですか。»',
            '«なんにん» یعنی «چند نفر»؛ «だれ» هویت را می‌پرسد و «なんにん» تعداد را.',
            'پاسخ با عددِ افراد داده می‌شود.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-24-grammar-counting',
      type: 'grammar',
      titleFa: 'شمارش آدم‌ها: «ひとり»، «ふたり»، «〜にん»',
      objectiveFa: 'آدم‌ها را با «ひとり»، «ふたり» و الگوی «عدد + にん» می‌شمارد و به پرسش «なんにん» پاسخ می‌دهد.',
      core: true,
      order: 24,
      prerequisites: ['stn-l02-22-vocab-counting', 'stn-l02-21-grammar-numbers', 'stn-l02-23-expr-family'],
      lineRefs: ['s-n5-lesson-02-l15', 's-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-24',
      teachesConcepts: [
        'gr-l02-family-numbers',
        'n5-lesson-02:stn-l02-24-grammar-counting:notice',
        'n5-lesson-02:stn-l02-24-grammar-counting:function',
        'n5-lesson-02:stn-l02-24-grammar-counting:function',
        'n5-lesson-02:stn-l02-24-grammar-counting:form',
        'n5-lesson-02:stn-l02-24-grammar-counting:meaning',
        'n5-lesson-02:stn-l02-24-grammar-counting:meaning',
        'n5-lesson-02:stn-l02-24-grammar-counting:contrast',
        'n5-lesson-02:stn-l02-24-grammar-counting:build',
        'n5-lesson-02:stn-l02-24-grammar-counting:exit',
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
          id: 'rc-n0',
          patternJa: 'ごかぞくは なんにん ですか。',
          titleFa: 'راج می‌پرسد چند نفر',
          bodyFa:
            'راج می‌گوید: «خانوادهٔ شما چند نفر است؟» با «なんにん» تعداد آدم‌ها را می‌پرسیم؛ در این بخش یاد می‌گیری پاسخِ این پرسش را با عدد بسازی.\nごかぞくは なんにん ですか。\ngokazoku wa nannin desu ka',
        },
        {
          kind: 'rule-card',
          id: 'rc-n1',
          patternJa: 'ちち、はは、あにと わたしです。ぜんぶで 4 にんです。ラジさんの ごかぞくは なんにんですか。',
          titleFa: 'پاسخِ آندو با عدد',
          bodyFa:
            'آندو می‌گوید: «پدرم، مادرم، برادر بزرگ‌ترم و خودم. در کل چهار نفر. خانوادهٔ راج‌سان چند نفر است؟» او به «چند نفر» با عدد پاسخ داد: «در مجموع چهار نفر».\nちち、はは、あにと わたしです。ぜんぶで 4 にんです。ラジさんの ごかぞくは なんにんですか。\nchichi, haha, ani to watashi desu. zenbu de yo nin desu. raji san no gokazoku wa nannin desu ka',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-f2',
          exerciseIds: ['ex-stn-l02-24-grammar-counting-f2'],
        },
        {
          kind: 'rule-card',
          id: 'rc-f1',
          patternJa: 'ひとり・ふたり・さんにん・よにん・ごにん',
          titleFa: 'قاعدهٔ شمارش آدم‌ها',
          bodyFa:
            'برای «یک نفر» و «دو نفر» شکل ویژه داریم؛ از سه نفر به بعد «عدد + にん» می‌آید. برای «هفت» و «نه» «なな» و «きゅう» می‌آیند. برای «چهار نفر» در این درس «よにん» را به‌کار می‌بریم.\nhitori, futari, san nin, yo nin, go nin',
          structureTable: {
            headers: ['تعداد', 'ژاپنی', 'تعداد', 'ژاپنی'],
            rows: [
              ['یک نفر', 'ひとり', 'شش نفر', 'ろくにん'],
              ['دو نفر', 'ふたり', 'هفت نفر', 'ななにん'],
              ['سه نفر', 'さんにん', 'هشت نفر', 'はちにん'],
              ['چهار نفر', 'よにん', 'نه نفر', 'きゅうにん'],
              ['پنج نفر', 'ごにん', 'ده نفر', 'じゅうにん'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'example-set',
          id: 'ex-f1',
          examples: [
            {
              id: 'f1-e0',
              role: 'anchor',
              ja: 'ごかぞくは なんにんですか。',
              reading: 'gokazoku wa nannin desu ka',
              fa: 'خانوادهٔ شما چند نفر است؟',
            },
            {
              id: 'f1-e1',
              role: 'near',
              ja: 'わたしの かぞくは よにんです。',
              reading: 'watashi no kazoku wa yo nin desu',
              fa: 'خانوادهٔ من چهار نفر است.',
            },
            {
              id: 'f1-e2',
              role: 'varied',
              ja: 'ラジさんの ごかぞくは ふたりです。',
              reading: 'raji san no gokazoku wa futari desu',
              fa: 'خانوادهٔ راج‌سان دو نفر است.',
            },
            {
              id: 'f1-e3',
              role: 'faded',
              ja: 'かいしゃの ひとは ぜんぶで にじゅうよんにんです。',
              reading: 'kaisha no hito wa zenbu de nijuuyon nin desu',
              fa: 'آدم‌های شرکت در مجموع بیست‌وچهار نفر هستند.',
            },
          ],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m1',
          exerciseIds: ['ex-stn-l02-24-grammar-counting-m1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-m2',
          exerciseIds: ['ex-stn-l02-24-grammar-counting-m2'],
        },
        {
          kind: 'scene',
          id: 'sc-m2',
          titleFa: 'سه جمله، سه تعداد',
          bodyFa:
            'ラジさんの ごかぞくは ふたりです。あんどうさんの ごかぞくは よにんです。わたしの かぞくは ななにんです。\nraji san no gokazoku wa futari desu. andou san no gokazoku wa yo nin desu. watashi no kazoku wa nana nin desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-c2',
          exerciseIds: ['ex-stn-l02-24-grammar-counting-c2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-24-grammar-counting-b1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: شمارش آدم‌ها',
          itemsFa: [
            '«ひとり» یک نفر و «ふたり» دو نفر؛ شکل ویژه.',
            'از سه نفر: «عدد + にん»؛ برای چهار نفر «よにん».',
            'پرسش با «なんにん»، پاسخ با «ぜんぶで» و «عدد + にん».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-25-practice',
      type: 'practice',
      titleFa: 'تمرین کل درس: از شناختن تا ساختن',
      objectiveFa:
        'واژه‌ها و الگوهای درس را در موقعیت‌های تازه به‌کار می‌برد: از شناختن معنی تا ساختن جمله دربارهٔ خانواده، اشاره و شمارش.',
      core: true,
      order: 25,
      prerequisites: [
        'stn-l02-02-vocab-host',
        'stn-l02-03-vocab-adjectives',
        'stn-l02-04-vocab-work',
        'stn-l02-05-vocab-desk',
        'stn-l02-06-vocab-bag',
        'stn-l02-07-vocab-drinks',
        'stn-l02-08-expr-entering',
        'stn-l02-09-expr-thanks',
        'stn-l02-10-grammar-ne',
        'stn-l02-11-vocab-kono',
        'stn-l02-12-vocab-kore',
        'stn-l02-13-grammar-kono',
        'stn-l02-14-grammar-kore',
        'stn-l02-15-vocab-my-family',
        'stn-l02-15b-vocab-family-more',
        'stn-l02-16-vocab-other-family',
        'stn-l02-19-grammar-family',
        'stn-l02-24-grammar-counting',
        'stn-l02-20-vocab-numbers',
        'stn-l02-21-grammar-numbers',
        'stn-l02-22-vocab-counting',
        'stn-l02-23-expr-family',
      ],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-25',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-25-practice:scene',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:item',
        'n5-lesson-02:stn-l02-25-practice:wrap',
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
          titleFa: 'درس در موقعیت‌های تازه',
          bodyFa:
            'قاعدهٔ تازه‌ای نیست. در این بخش واژه‌ها و الگوهای درس را در موقعیت‌های تازه به‌کار می‌بری: مهمانی، میز کار، شرکت و خانواده. هر پرسش را با چیزی که آموخته‌ای پاسخ بده.',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p1',
          exerciseIds: ['ex-stn-l02-25-practice-p1'],
        },
        {
          kind: 'scene',
          id: 'sc-p1',
          titleFa: 'کدام واژه؟',
          bodyFa: 'わたしの ＿＿ です。\nwatashi no ____ desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p2',
          exerciseIds: ['ex-stn-l02-25-practice-p2'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p3',
          exerciseIds: ['ex-stn-l02-25-practice-p3'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p4',
          exerciseIds: ['ex-stn-l02-25-practice-p4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p5',
          exerciseIds: ['ex-stn-l02-25-practice-p5'],
        },
        {
          kind: 'scene',
          id: 'sc-p5',
          titleFa: 'پرسش دربارهٔ یک شخص',
          bodyFa: 'あのひとは ＿＿ ですか。\nano hito wa ____ desu ka',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p6',
          exerciseIds: ['ex-stn-l02-25-practice-p6'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p7',
          exerciseIds: ['ex-stn-l02-25-practice-p7'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p8',
          exerciseIds: ['ex-stn-l02-25-practice-p8'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p9',
          exerciseIds: ['ex-stn-l02-25-practice-p9'],
        },
        {
          kind: 'scene',
          id: 'sc-p9',
          titleFa: 'کدام جمله؟',
          bodyFa: 'このひとは わたしの おとうと ＿＿\nkono hito wa watashi no otouto ____',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p10',
          exerciseIds: ['ex-stn-l02-25-practice-p10'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p11',
          exerciseIds: ['ex-stn-l02-25-practice-p11'],
        },
        {
          kind: 'scene',
          id: 'sc-p11',
          titleFa: 'از خبر به پرسش',
          bodyFa:
            'این جمله خبری است: «خانوادهٔ آندو‌سان چهار نفر است». آن را با کاشی‌ها به پرسشِ «چند نفر است؟» تبدیل می‌کنی.\nあんどうさんの ごかぞくは よにんです。\nandou san no gokazoku wa yo nin desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-p12',
          exerciseIds: ['ex-stn-l02-25-practice-p12'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-w1',
          titleFa: 'جمع‌بندی: درس',
          itemsFa: [
            '«この» و «これ» به نزدیکِ گوینده، «その» و «それ» به نزدیکِ شنونده، «あの» و «あれ» به دور اشاره می‌کنند.',
            '«اسم + では ありません» منفیِ مؤدبانه است و «ね» در پایان جمله تأیید می‌گیرد.',
            'اعداد با «じゅう» ساخته می‌شوند؛ آدم‌ها با «ひとり»، «ふたり» و «عدد + にん» شمرده می‌شوند.',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-26-transfer',
      type: 'structure',
      titleFa: 'فردا در شرکت: آندو از راج می‌پرسد',
      objectiveFa: 'الگوی شمارش آدم‌ها و عددِ طبقه را در موقعیتِ تازهٔ شرکت، با همکار، به‌کار می‌برد.',
      core: true,
      order: 26,
      prerequisites: ['stn-l02-25-practice'],
      lineRefs: ['s-n5-lesson-02-l16'],
      objectiveCode: 'OBJ-N5-LESSON-02-26',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-26-transfer:scene',
        'n5-lesson-02:stn-l02-26-transfer:pattern',
        'n5-lesson-02:stn-l02-26-transfer:pattern',
        'n5-lesson-02:stn-l02-26-transfer:build',
        'n5-lesson-02:stn-l02-26-transfer:build',
        'n5-lesson-02:stn-l02-26-transfer:build',
        'n5-lesson-02:stn-l02-26-transfer:exit',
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
          patternJa: 'ラジさん、ごかぞくは なんにんですか。',
          titleFa: 'فردا در شرکت',
          bodyFa:
            'فردا راج و آندو در شرکت‌اند. آندو از همکارش راج می‌پرسد: «راج‌سان، خانوادهٔ شما چند نفر است؟» در این موقعیتِ تازه از تو دربارهٔ خانوادهٔ خودت و شرکت می‌پرسند و با عدد پاسخ می‌دهی.\nラジさん、ごかぞくは なんにんですか。\nraji san, gokazoku wa nannin desu ka',
        },
        {
          kind: 'rule-card',
          id: 'rc-r1',
          patternJa: 'ちち、はは、あにと わたしです。ぜんぶで 4 にんです。ラジさんの ごかぞくは なんにんですか。',
          titleFa: 'الگوی پرسش و پاسخِ تعداد',
          bodyFa:
            'آندو می‌گوید: «پدرم، مادرم، برادر بزرگ‌ترم و خودم. در کل چهار نفر. خانوادهٔ راج‌سان چند نفر است؟» او تعداد را با «ぜんぶで» و «عدد + にん» جمع‌بندی کرد؛ فردا در شرکت همین پرسش را از تو دارد.\nchichi, haha, ani to watashi desu. zenbu de yo nin desu. raji san no gokazoku wa nannin desu ka',
          structureTable: {
            headers: ['کار', 'ژاپنی'],
            rows: [
              ['پرسش از تعداد خانواده', 'ごかぞくは なんにんですか'],
              ['پاسخ با «در مجموع»', 'ぜんぶで よにんです'],
              ['پرسش از تعداد خانوادهٔ شخص دیگر', 'ラジさんの ごかぞくは なんにんですか'],
            ],
            dir: 'ltr',
          },
        },
        {
          kind: 'exercise',
          id: 'blk-ex-r1b',
          exerciseIds: ['ex-stn-l02-26-transfer-r1b'],
        },
        {
          kind: 'scene',
          id: 'sc-r1b',
          titleFa: 'پرسشِ تعداد',
          bodyFa: 'ラジさんの ごかぞくは なんにんですか。\nraji san no gokazoku wa nannin desu ka',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b1',
          exerciseIds: ['ex-stn-l02-26-transfer-b1'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-b2',
          exerciseIds: ['ex-stn-l02-26-transfer-b2'],
        },
        {
          kind: 'scene',
          id: 'sc-b2',
          titleFa: 'کدام عبارت؟',
          bodyFa: '＿＿ ふたりです。\n____ futari desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-q1',
          exerciseIds: ['ex-stn-l02-26-transfer-q1'],
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: روزِ فردا',
          itemsFa: [
            'در موقعیتِ تازه هم پرسش و پاسخِ تعداد را با همان الگوها می‌سازی.',
            'پاسخ: «ひとり»، «ふたり» یا «عدد + にん»؛ «よん» پیش از «にん» خوانشِ کوتاهِ «よ» می‌گیرد.',
            'جمع‌بندیِ تعداد با «ぜんぶで» می‌آید و طبقه با «عدد + かい».',
          ],
        },
      ],
      fsrsItems: [],
    },
    {
      slug: 'stn-l02-opt-review',
      type: 'review',
      titleFa: 'مرور اختیاری درس',
      objectiveFa: 'واژه‌ها و الگوهای کلیدی درس را در موقعیت‌های تازه به‌کار می‌برد.',
      core: false,
      order: 27,
      prerequisites: ['stn-l02-25-practice'],
      lineRefs: [],
      objectiveCode: 'OBJ-N5-LESSON-02-27',
      teachesConcepts: [
        'n5-lesson-02:stn-l02-opt-review:scene',
        'n5-lesson-02:stn-l02-opt-review:item',
        'n5-lesson-02:stn-l02-opt-review:item',
        'n5-lesson-02:stn-l02-opt-review:item',
        'n5-lesson-02:stn-l02-opt-review:item',
        'n5-lesson-02:stn-l02-opt-review:item',
        'n5-lesson-02:stn-l02-opt-review:item',
        'n5-lesson-02:stn-l02-opt-review:item',
        'n5-lesson-02:stn-l02-opt-review:item',
        'n5-lesson-02:stn-l02-opt-review:exit',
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
          id: 'sc-r0',
          titleFa: 'الگوهای کلیدی درس',
          bodyFa:
            'قاعدهٔ تازه‌ای نیست. چند الگوی پرکاربردِ درس را یک بار دیگر ببین و بعد در موقعیت‌های تازه به‌کارشان ببر.\nこのひとは わたしの ははです。そのひとは おかあさんですか。ごかぞくは なんにんですか。\nkono hito wa watashi no haha desu. sono hito wa okaasan desu ka. gokazoku wa nannin desu ka\nعبارت کلیدی: はは',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-g1',
          exerciseIds: ['ex-stn-l02-opt-review-g1'],
        },
        {
          kind: 'scene',
          id: 'sc-g1',
          titleFa: 'مجلهٔ من',
          bodyFa: 'これは わたしの ざっしです。\nkore wa watashi no zasshi desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-g2',
          exerciseIds: ['ex-stn-l02-opt-review-g2'],
        },
        {
          kind: 'scene',
          id: 'sc-g2',
          titleFa: 'پایانِ جمله',
          bodyFa: 'おかあさんは きれいですね。\nokaasan wa kiree desu ne',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-g3',
          exerciseIds: ['ex-stn-l02-opt-review-g3'],
        },
        {
          kind: 'scene',
          id: 'sc-g3',
          titleFa: 'کدام واژه در جمله؟',
          bodyFa: 'あのひとは ＿＿ ですか。\nano hito wa ____ desu ka',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-i1',
          exerciseIds: ['ex-stn-l02-opt-review-i1'],
        },
        {
          kind: 'scene',
          id: 'sc-i1',
          titleFa: 'همسرِ خودم',
          bodyFa: 'このひとは わたしの つまです。\nkono hito wa watashi no tsuma desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-i2',
          exerciseIds: ['ex-stn-l02-opt-review-i2'],
        },
        {
          kind: 'scene',
          id: 'sc-i2',
          titleFa: 'دربارهٔ یک لیوان آب',
          bodyFa: 'これは ＿＿ みずです。\nkore wa ____ mizu desu',
        },
        {
          kind: 'exercise',
          id: 'blk-ex-i3',
          exerciseIds: ['ex-stn-l02-opt-review-i3'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-i4',
          exerciseIds: ['ex-stn-l02-opt-review-i4'],
        },
        {
          kind: 'exercise',
          id: 'blk-ex-i5',
          exerciseIds: ['ex-stn-l02-opt-review-i5'],
        },
        {
          kind: 'scene',
          id: 'sc-i5',
          titleFa: 'سه عضو، سه واژه',
          bodyFa:
            'このひとは わたしの おとうとです。そのひとは ラジさんのおにいさんです。あのひとは わたしの あにです。\nkono hito wa watashi no otouto desu. sono hito wa raji san no oniisan desu. ano hito wa watashi no ani desu',
        },
        {
          kind: 'wrap-up',
          id: 'wrap-x1',
          titleFa: 'جمع‌بندی: مرور',
          itemsFa: [
            'واژه‌های میز کار: «ざっし» مجله، «しんぶん» روزنامه، «しゃしん» عکس.',
            '«ね» تأیید می‌گیرد؛ «では ありません» منفی می‌کند؛ برای خانوادهٔ دیگران شکل‌های مؤدبانه می‌آید.',
            '«ひゃく» صد، «せん» هزار، «まん» ده‌هزار؛ آدم‌ها با «عدد + にん» شمرده می‌شوند.',
          ],
        },
      ],
      fsrsItems: [],
    },
  ],
  exercises: {
    'ex-stn-l02-02-vocab-host-m1': {
      id: 'ex-stn-l02-02-vocab-host-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-vocab-host:meaning',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l4',
      difficulty: 1,
      promptFa: 'در این جمله، واژه‌ای که «آه» را می‌گوید کدام است؟',
      promptJa: 'ああ、ラジさん、こんにちは。',
      promptJaReading: 'aa, raji san, konnichiwa',
      audioLineRef: 's-n5-lesson-02-l4',
      options: [
        {
          id: 'o1',
          label: 'ラジさん',
        },
        {
          id: 'o2',
          label: 'ああ',
        },
        {
          id: 'o3',
          label: 'こんにちは',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'نامِ مهمان است و میزبان با آن او را مخاطب می‌کند؛ ابرازِ شناختنِ او نیست.',
        o3: 'سلامِ آغازِ دیدار است؛ واکنش به دیدنِ کسی که می‌شناسی نیست.',
      },
      feedback: {
        f1Fa: 'جمله را از نو بخوان و به خودت بگو در چه موقعیتی گفته می‌شود: مهمان رسیده و میزبان او را دیده است.',
        f2HintFa: 'سه گزینه را یکی‌یکی به فارسی ترجمه کن و با واژهٔ داخل گیومه در پرسش بسنج؛ کدام‌یک با آن یکی است؟',
        f3ExplainFa:
          'پاسخ: «ああ». «ああ» واژهٔ واکنش است: وقتی کسی را می‌شناسی یا چیزی را می‌فهمی، می‌گویی «ああ». مثال دوم: «ああ、そうですか。» یعنی «آه، این‌طور است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-02-vocab-host-m2': {
      id: 'ex-stn-l02-02-vocab-host-m2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-vocab-host:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'میزبان فنجانی را جلوی مهمان می‌گذارد و با یک واژه به او تعارف می‌کند. آن واژه کدام است؟',
      options: [
        {
          id: 'o1',
          label: 'はい',
        },
        {
          id: 'o2',
          label: 'いいえ',
        },
        {
          id: 'o3',
          label: 'どうぞ',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: 'پاسخِ کوتاهِ مثبت به یک پرسش است؛ چیزی را به کسی تعارف نمی‌کند.',
        o2: 'در پاسخ به تشکر می‌آید و یعنی «قربان»؛ برای تعارف کردنِ چیزی نیست.',
      },
      feedback: {
        f1Fa: 'به کاری که میزبان انجام می‌دهد نگاه کن: او چیزی را به سمت مهمان می‌برد تا آن را بگیرد.',
        f2HintFa: 'هر گزینه را در دهانِ میزبان بگذار و حرفش را کامل کن؛ کدام‌یک با این حرکتِ او می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «どうぞ». «どうぞ» هنگام تعارف و دعوت به‌کار می‌رود؛ میزبان با آن چیزی را به مهمان تعارف می‌کند. مثال دوم: «ラジさん、どうぞ。» یعنی «راج‌سان، بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-02-vocab-host-q1': {
      id: 'ex-stn-l02-02-vocab-host-q1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-vocab-host:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'دوستت از تو تشکر می‌کند. می‌خواهی مؤدبانه بگویی «قربان، چیزی نیست». کدام واژه را به‌کار می‌بری؟',
      options: [
        {
          id: 'o1',
          label: 'ああ',
        },
        {
          id: 'o2',
          label: 'いいえ',
        },
        {
          id: 'o3',
          label: 'はい',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'واکنشِ فهمیدن یا شناختن است؛ در پاسخ به تشکر، معنای «قربان» نمی‌دهد.',
        o3: '«بله» است و برای پاسخ مثبت به یک پرسش می‌آید؛ تشکر را با آن برنمی‌گردانیم.',
      },
      feedback: {
        f1Fa: 'به احساسِ خودت در این موقعیت نگاه کن: یکی از تو تشکر کرده و تو می‌خواهی بگویی زحمتی نکشیده‌ای.',
        f2HintFa: 'هر واژه را در این حرفِ کوتاه بگذار: «…، چیزی نیست». کدام‌یک با این حرفِ کوتاه می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «いいえ». در پاسخ به تشکر، «いいえ» یعنی «قربان، چیزی نیست». مثال دوم: «いいえ、どうぞ。» یعنی «قربان، بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-02-vocab-host-b1': {
      id: 'ex-stn-l02-02-vocab-host-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-02-vocab-host:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'همکارِ تو می‌پرسد «شما معلم هستید؟» همین جمله را منفی کن و پاسخِ خود را با واژهٔ «نه» آغاز کن.',
      promptJa: 'わたしは せんせいです。',
      promptJaReading: 'watashi wa sensee desu',
      chunks: [
        {
          id: 't0',
          ja: 'いいえ、',
        },
        {
          id: 't1',
          ja: 'わたしは',
        },
        {
          id: 't2',
          ja: 'せんせいでは',
        },
        {
          id: 't3',
          ja: 'ありません。',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: در آن دربارهٔ چه کسی و با چه شغلی گفته شده است؟',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین جملهٔ تازه چه چیز‌هایی به آن اضافه شده است؛ سپس کاشی‌ها را طوری بچین که ژاپنیِ طبیعی ساخته شود.',
        f3ExplainFa:
          'ترتیب درست: «いいえ、わたしは せんせいでは ありません。» یعنی «نه، من معلم نیستم». «では ありません» جمله را منفی می‌کند و «いいえ» پاسخ را با «نه» آغاز می‌کند. مثال دوم: «いいえ、あんどうさんは せんせいでは ありません。» یعنی «نه، آندو‌سان معلم نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-adjectives-m1': {
      id: 'ex-stn-l02-03-vocab-adjectives-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-adjectives:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه در این جمله «همان» را می‌رساند؟',
      promptJa: 'おなじ せんせいです。',
      promptJaReading: 'onaji sensee desu',
      options: [
        {
          id: 'o1',
          label: 'せんせい',
        },
        {
          id: 'o2',
          label: 'おなじ',
        },
        {
          id: 'o3',
          label: 'です',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'نامِ شغل است و می‌گوید این شخص چه شغلی دارد؛ دو چیز را با هم برابر نمی‌کند.',
        o3: 'جمله را مؤدبانه می‌کند؛ معنای «همان» ندارد.',
      },
      feedback: {
        f1Fa: 'به کسی که این جمله را می‌گوید فکر کن: او دربارهٔ کلاسِ خودش و کلاسِ دوستش حرف می‌زند و چیزی را در آن دو با هم مقایسه می‌کند.',
        f2HintFa: 'معنیِ فارسیِ هر گزینه را جدا بگو و با واژهٔ گیومه‌دارِ پرسش بسنج؛ کدام‌یک با آن یکی است؟',
        f3ExplainFa:
          'پاسخ: «おなじ». «おなじ» پیش از اسم می‌آید و می‌گوید آن اسم با چیز دیگری یکسان است. مثال دوم: «だいがくは おなじです。» یعنی «دانشگاه همان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-adjectives-m2': {
      id: 'ex-stn-l02-03-vocab-adjectives-m2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-adjectives:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژهٔ این جمله معنای «زیبا» دارد؟',
      promptJa: 'だいがくは きれいです。',
      promptJaReading: 'daigaku wa kiree desu',
      options: [
        {
          id: 'o1',
          label: 'だいがく',
        },
        {
          id: 'o2',
          label: 'きれい',
        },
        {
          id: 'o3',
          label: 'です',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'نامِ دانشگاه است؛ صفت نیست و چیزی را توصیف نمی‌کند.',
        o3: 'جمله را مؤدبانه می‌کند؛ معنای «زیبا» ندارد.',
      },
      feedback: {
        f1Fa: 'این جمله دربارهٔ یک دانشگاه است و چیزی را دربارهٔ آن می‌گوید.',
        f2HintFa:
          'معنیِ فارسیِ سه گزینه را جداگانه بگو و هر را با واژهٔ گیومه‌دارِ پرسش مقایسه کن؛ کدام‌یک همان معنی را دارد؟',
        f3ExplainFa:
          'پاسخ: «きれい». «きれい» صفتِ زیبایی است و پیش از «です» می‌آید. مثال دوم: «だいがくは きれいです。» یعنی «دانشگاه زیباست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-adjectives-q1': {
      id: 'ex-stn-l02-03-vocab-adjectives-q1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-adjectives:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'دوستت می‌پرسد در کدام دانشگاه درس می‌خوانی. دانشگاهِ تو و دانشگاهِ او یکسان است. برای جواب دادن به او کدام واژه را انتخاب می‌کنی؟',
      options: [
        {
          id: 'o1',
          label: 'きれい',
        },
        {
          id: 'o2',
          label: 'おなじ',
        },
        {
          id: 'o3',
          label: 'せんせい',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'صفتِ زیبایی است و چیزی را توصیف می‌کند؛ رابطهٔ دو دانشگاه را نمی‌گوید.',
        o3: 'نامِ شغل است؛ برای گفتنِ «یکسان» به‌کار نمی‌رود.',
      },
      feedback: {
        f1Fa: 'دوستت دو دانشگاه را با هم مقایسه می‌کند و تو جواب می‌دهی؛ به رابطهٔ این دو دانشگاه فکر کن.',
        f2HintFa:
          'هر گزینه را در جوابِ کوتاهِ خودت بگذار و به فارسی بگو چه معنایی پیدا می‌کند؛ کدام‌یک دربارهٔ رابطهٔ دو دانشگاه است؟',
        f3ExplainFa:
          'پاسخ: «おなじ». «おなじ だいがく» یعنی «همان دانشگاه است». مثال دوم: «おなじ せんせいです。» یعنی «همان معلم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-03-vocab-adjectives-b1': {
      id: 'ex-stn-l02-03-vocab-adjectives-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-03-vocab-adjectives:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'حالا همین جمله را دربارهٔ معلم بگو: «معلم زیباست».',
      promptJa: 'だいがくは きれいです。',
      promptJaReading: 'daigaku wa kiree desu',
      chunks: [
        {
          id: 't0',
          ja: 'せんせいは',
        },
        {
          id: 't1',
          ja: 'きれい',
        },
        {
          id: 't2',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'در جملهٔ آغازین موضوعِ جمله را پیدا کن: دربارهٔ چه چیزی حرف زده شده است؟',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین کدام توصیف است، کدام جمله را مؤدبانه می‌کند و کدام موضوعِ تازه را می‌آورد؛ سپس جمله را همان‌طور با کاشی‌ها بازسازی کن.',
        f3ExplainFa:
          'ترتیب درست: «せんせいは きれいです。» یعنی «معلم زیباست». موضوع با «は» نشان داده می‌شود و صفت پیش از «です» می‌آید. مثال دوم: «だいがくは きれいです。» یعنی «دانشگاه زیباست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-work-m1': {
      id: 'ex-stn-l02-04-vocab-work-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-work:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «شرکت» را در جمله پیدا کن.',
      promptJa: 'わたしの かいしゃです。',
      promptJaReading: 'watashi no kaisha desu',
      options: [
        {
          id: 'o1',
          label: 'です',
        },
        {
          id: 'o2',
          label: 'かいしゃ',
        },
        {
          id: 'o3',
          label: 'わたし',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'جمله را مؤدبانه می‌کند؛ نامِ جایی نیست که در آن کار می‌کنند.',
        o3: 'یعنی «من» و به گوینده اشاره می‌کند؛ نامِ جا نیست.',
      },
      feedback: {
        f1Fa: 'این جملهٔ کسی است که دارد جایِ کارش را نشان می‌دهد.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و با واژهٔ داخل گیومه در پرسش مقایسه کن؛ کدام‌یک همان است؟',
        f3ExplainFa:
          'پاسخ: «かいしゃ». «かいしゃ» یعنی جایی که مردم در آن کار می‌کنند. مثال دوم: «かいしゃの しごとです。» یعنی «کارِ شرکت است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-work-m2': {
      id: 'ex-stn-l02-04-vocab-work-m2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-work:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'معنی «فردا» در این جمله با کدام واژه آمده است؟',
      promptJa: 'あしたの しごとは おなじです。',
      promptJaReading: 'ashita no shigoto wa onaji desu',
      options: [
        {
          id: 'o1',
          label: 'あしたの',
        },
        {
          id: 'o2',
          label: 'しごと',
        },
        {
          id: 'o3',
          label: 'おなじ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'نامِ کار است؛ زمانِ آن را نمی‌گوید.',
        o3: 'می‌گوید این کار با کارِ دیگری تفاوت ندارد؛ زمانِ آن را نمی‌گوید.',
      },
      feedback: {
        f1Fa: 'این جمله دربارهٔ کاری است که در یک روزِ معین انجام می‌شود.',
        f2HintFa:
          'هر گزینه را به فارسی ترجمه کن و هر را با واژهٔ گیومه‌دارِ پرسش مقایسه کن؛ کدام‌یک آن معنی را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «あしたの». «あした» یعنی «فردا» و با «の» به اسمِ بعدی وصل می‌شود: «あしたの しごと» یعنی «کارِ فردا». مثال دوم: «あしたは しごとです。» یعنی «فردا کار است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-work-q1': {
      id: 'ex-stn-l02-04-vocab-work-q1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-work:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'همکارِ تو می‌پرسد این کار را چه روزی انجام می‌دهی. می‌خواهی بگویی «کارِ فردا». این را به ژاپنی چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'あしたの しごと',
        },
        {
          id: 'o2',
          label: 'おなじ しごと',
        },
        {
          id: 'o3',
          label: 'わたしの しごと',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'یعنی «کارِ یکسان»؛ می‌گوید این کار با کارِ دیگری تفاوت ندارد و روزِ انجامِ آن را نمی‌گوید.',
        o3: 'یعنی «کارِ من»؛ صاحبِ کار را می‌گوید و روزِ انجامِ آن را نه.',
      },
      feedback: {
        f1Fa: 'آنچه می‌خواهی بگویی دو بخش دارد که نشانهٔ پیوند «の» آن‌ها را به هم وصل می‌کند؛ به معنای هر بخش فکر کن.',
        f2HintFa: 'هر گزینه را به فارسی ترجمه کن و با آنچه می‌خواهی بگویی بسنج؛ کدام‌یک همان معنی را دارد؟',
        f3ExplainFa:
          'پاسخ: «あしたの しごと». «あした» یعنی «فردا» و با «の» به اسمِ بعدی وصل می‌شود. مثال دوم: «あしたの しごとでは ありません。» یعنی «کارِ فردا نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-04-vocab-work-b1': {
      id: 'ex-stn-l02-04-vocab-work-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-04-vocab-work:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'این جمله را طوری کامل کن که معلوم شود این کار، کارِ شرکتِ توست: «کارِ شرکتِ من است».',
      promptJa: 'かいしゃの しごとです。',
      promptJaReading: 'kaisha no shigoto desu',
      chunks: [
        {
          id: 't0',
          ja: 'わたしの',
        },
        {
          id: 't1',
          ja: 'かいしゃの',
        },
        {
          id: 't2',
          ja: 'しごと',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: در آن کار به چه چیزی وصل شده است؟',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین جملهٔ تازه چه چیزی بیش‌تر از جملهٔ آغازین دارد؛ سپس جمله را با کاشی‌ها طوری بساز که معنای خواسته‌شده را بدهد.',
        f3ExplainFa:
          'ترتیب درست: «わたしの かいしゃの しごとです。» یعنی «کارِ شرکتِ من است». نشانهٔ پیوند «の» هر اسم را به اسمِ بعدی وصل می‌کند. مثال دوم: «ラジさんの かいしゃの しごとです。» یعنی «کارِ شرکتِ راج‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-desk-m1': {
      id: 'ex-stn-l02-05-vocab-desk-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-desk:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در این جمله، واژه‌ای که «مجله» را می‌گوید کدام است؟',
      promptJa: 'わたしの ざっしです。',
      promptJaReading: 'watashi no zasshi desu',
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
          label: 'です',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'نامِ روزنامه است؛ نشریه‌ای که هر روز چاپ می‌شود، نه مجله.',
        o3: 'جمله را مؤدبانه می‌کند؛ نامِ چیزِ چاپی نیست.',
      },
      feedback: {
        f1Fa: 'این جملهٔ کسی است که دارد چیزی چاپی و متعلق به خودش را نشان می‌دهد.',
        f2HintFa: 'این پرسش دربارهٔ خودِ چیزِ چاپی است؛ معنیِ فارسیِ هر گزینه را با واژهٔ گیومه‌دارِ پرسش بسنج.',
        f3ExplainFa:
          'پاسخ: «ざっし». «ざっし» نشریه‌ای است که هفته‌ای یک بار یا ماهی یک بار چاپ می‌شود. مثال دوم: «あんどうさんの ざっしです。» یعنی «مجلهٔ آندو‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-desk-m2': {
      id: 'ex-stn-l02-05-vocab-desk-m2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-desk:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'هر روز صبح، چاپِ تازه‌ای با اخبارِ امروز کنار درِ خانه می‌آید. به آن چه می‌گویی؟',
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
      distractorRationaleFa: {
        o2: 'نشریه‌ای است که هفته‌ای یک بار یا ماهی یک بار چاپ می‌شود؛ هر روز نیست.',
        o3: 'تصویری است که با دوربین گرفته می‌شود؛ چیزِ چاپیِ روزانه نیست.',
      },
      feedback: {
        f1Fa: 'به تعدادِ دفعاتی که این چیزِ چاپی منتشر می‌شود نگاه کن.',
        f2HintFa:
          'هر گزینه را در جملهٔ «این … است» بگذار و به فارسی بگو یعنی چه؛ کدام‌یک با چیزی که هر روز چاپ می‌شود می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «しんぶん». «しんぶん» روزنامه است و هر روز چاپ می‌شود. مثال دوم: «せんせいの しんぶんです。» یعنی «روزنامهٔ معلم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-desk-q1': {
      id: 'ex-stn-l02-05-vocab-desk-q1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-desk:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'همین جمله را دربارهٔ مدارکِ کار تکرار کن: «این مدارکِ کار است».',
      promptJa: 'あしたの しごとです。',
      promptJaReading: 'ashita no shigoto desu',
      chunks: [
        {
          id: 't0',
          ja: 'しごとの',
        },
        {
          id: 't1',
          ja: 'しりょう',
        },
        {
          id: 't2',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: در آن چه چیزی به کارِ فردا وصل شده است؟',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین جملهٔ تازه دربارهٔ چه چیزی حرف می‌زند؛ سپس آن را همان‌طور با کاشی‌ها بازسازی کن.',
        f3ExplainFa:
          'ترتیب درست: «しごとの しりょうです。» یعنی «مدارکِ کار است». «しりょう» یعنی «مدارک» و با «の» به اسمِ پیش از خود وصل می‌شود. مثال دوم: «あしたの しりょうです。» یعنی «مدارکِ فرداست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-05-vocab-desk-b1': {
      id: 'ex-stn-l02-05-vocab-desk-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-05-vocab-desk:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جملهٔ آغازین را عوض کن تا دربارهٔ عکسِ راج‌سان باشد: «عکسِ راج‌سان است».',
      promptJa: 'わたしの ざっしです。',
      promptJaReading: 'watashi no zasshi desu',
      chunks: [
        {
          id: 't0',
          ja: 'ラジさんの',
        },
        {
          id: 't1',
          ja: 'しゃしん',
        },
        {
          id: 't2',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: در آن چه چیزی به چه کسی تعلق دارد؟',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین کدام صاحبِ تازه را می‌آورد و کدام خودِ چیزِ تازه را؛ سپس جمله را همان‌طور بساز که جملهٔ آغازین ساخته شده است.',
        f3ExplainFa:
          'ترتیب درست: «ラジさんの しゃしんです。» یعنی «عکسِ راج‌سان است». نشانهٔ پیوند «の» صاحب را به چیز وصل می‌کند. مثال دوم: «あんどうさんの しりょうです。» یعنی «مدارکِ آندو‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-06-vocab-bag-m1': {
      id: 'ex-stn-l02-06-vocab-bag-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-06-vocab-bag:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'معنی «کیف» در این جمله با کدام واژه آمده است؟',
      promptJa: 'わたしの かばんです。',
      promptJaReading: 'watashi no kaban desu',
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
          label: 'です',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'نامِ چتر است؛ چیزی که در روزِ بارانی بالای سر باز می‌کنند، نه چیزی که وسایل را در آن می‌گذارند.',
        o3: 'جمله را مؤدبانه می‌کند؛ نامِ شیء نیست.',
      },
      feedback: {
        f1Fa: 'کسی که این حرف را می‌زند، دربارهٔ چیزی حرف می‌زند که مالِ خودش است.',
        f2HintFa:
          'این پرسش دربارهٔ خودِ شیء است؛ معنیِ هر گزینه را با واژهٔ گیومه‌دارِ پرسش بسنج و گزینه‌ای را برگزین که با آن یکی است.',
        f3ExplainFa:
          'پاسخ: «かばん». «かばん» کیفی است که در دست می‌گیری و وسایلت را در آن می‌گذاری. مثال دوم: «ラジさんの かばんです。» یعنی «کیفِ راج‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-06-vocab-bag-m2': {
      id: 'ex-stn-l02-06-vocab-bag-m2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-06-vocab-bag:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'باران گرفته و می‌خواهی بگویی «چترِ من». «چترِ من» را به ژاپنی چگونه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'わたしの かばん',
        },
        {
          id: 'o2',
          label: 'わたしの かさ',
        },
        {
          id: 'o3',
          label: 'わたしの しんぶん',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«کیفِ من» است؛ کیف را در دست می‌گیرند اما در باران بالای سر باز نمی‌شود.',
        o3: '«روزنامهٔ من» است؛ روزنامه در باران خیس می‌شود و از سر محافظت نمی‌کند.',
      },
      feedback: {
        f1Fa: 'در این عبارت دو بخش داریم: «متعلق به من» و نامِ یک شیء. به واژه‌ای که در گیومه آمده دقت کن.',
        f2HintFa: 'هر گزینه را به فارسی ترجمه کن؛ کدام‌یک همان چیزی را نام می‌برد که در گیومه آمده است؟',
        f3ExplainFa:
          'پاسخ: «わたしの かさ». «かさ» یعنی چتر و نشانهٔ پیوند «の» آن را به «わたし» وصل می‌کند. مثال دوم: «ラジさんの かさです。» یعنی «چترِ راج‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-06-vocab-bag-b1': {
      id: 'ex-stn-l02-06-vocab-bag-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-06-vocab-bag:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'همین جمله را منفی کن: «چترِ من نیست».',
      promptJa: 'わたしの かさです。',
      promptJaReading: 'watashi no kasa desu',
      chunks: [
        {
          id: 't0',
          ja: 'わたしの',
        },
        {
          id: 't1',
          ja: 'かさでは',
        },
        {
          id: 't2',
          ja: 'ありません',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جملهٔ آغازین می‌گوید چتر مالِ توست؛ در جملهٔ تازه همین حرف رد می‌شود.',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و با دو خواستهٔ صورتِ پرسش بسنج: «چترِ من» و «نیست»؛ سپس جمله را طوری بچین که ژاپنیِ طبیعی باشد.',
        f3ExplainFa:
          'ترتیب درست: «わたしの かさでは ありません。» یعنی «چترِ من نیست». برای نفی، پس از اسم «では ありません» می‌آید. مثال دوم: «わたしの かばんでは ありません。» یعنی «کیفِ من نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-07-vocab-drinks-m1': {
      id: 'ex-stn-l02-07-vocab-drinks-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-07-vocab-drinks:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه در این جمله «آب» را می‌رساند؟',
      promptJa: 'ラジさん、みずです。',
      promptJaReading: 'raji san, mizu desu',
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
          label: 'です',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'نامِ چای است؛ نوشیدنیِ دم‌شده از برگِ چای، نه آب.',
        o3: 'جمله را مؤدبانه می‌کند؛ نامِ نوشیدنی نیست.',
      },
      feedback: {
        f1Fa: 'این حرفِ میزبان به مهمان است و در آن نامِ یک نوشیدنی آمده است.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و ببین کدام‌یک با واژهٔ گیومه‌دارِ پرسش یکی است.',
        f3ExplainFa:
          'پاسخ: «みず». «みず» یعنی آب، نوشیدنیِ بی‌رنگ و بی‌مزه. مثال دوم: «みずです。どうぞ。» یعنی «آب است؛ بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-07-vocab-drinks-m2': {
      id: 'ex-stn-l02-07-vocab-drinks-m2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-07-vocab-drinks:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'میزبان چای سیاه را دم کرده و آن را تعارف می‌کند. نامِ آن نوشیدنی کدام است؟',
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
          label: 'こうちゃ',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: 'چایِ ساده است؛ چایِ سیاه با آن نام برده نمی‌شود.',
        o2: 'آب است؛ از برگِ چای ساخته نمی‌شود.',
      },
      feedback: {
        f1Fa: 'به نوشیدنی‌ای که از برگِ چای دم شده نگاه کن و نامش را در میان گزینه‌ها پیدا کن.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و با نامِ نوشیدنی‌ای که میزبان داده یکی کن؛ کدام‌یک می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «こうちゃ». «こうちゃ» چایِ سیاه است و جزءِ «ちゃ» در آن یعنی چای. مثال دوم: «わたしの こうちゃです。» یعنی «چای سیاهِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-07-vocab-drinks-q1': {
      id: 'ex-stn-l02-07-vocab-drinks-q1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-07-vocab-drinks:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'مهمان تشنه است و در خانه میوه هست. میزبان به جای چای نوشیدنی‌ای از میوه تعارف می‌کند. آن نوشیدنی به ژاپنی چه نام دارد؟',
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
      distractorRationaleFa: {
        o1: 'آب است؛ بی‌رنگ و بی‌مزه است و از میوه گرفته نشده است.',
        o3: 'از برگِ چای ساخته می‌شود؛ نوشیدنیِ میوه‌ای «おちゃ» نامیده نمی‌شود.',
      },
      feedback: {
        f1Fa: 'به چیزی که این نوشیدنی از آن گرفته شده نگاه کن: میوه.',
        f2HintFa: 'این پرسش دربارهٔ نوشیدنی‌ای است که از میوه گرفته شده؛ هر گزینه را به فارسی ترجمه کن و با آن بسنج.',
        f3ExplainFa:
          'پاسخ: «ジュース». «ジュース» آب‌میوه است و واژه‌ای وارداتی است که با کاتاکانا نوشته می‌شود. مثال دوم: «ジュースです。どうぞ。» یعنی «آب‌میوه است؛ بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-07-vocab-drinks-b1': {
      id: 'ex-stn-l02-07-vocab-drinks-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-07-vocab-drinks:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'این پیشکش را این بار با چای سیاه تکرار کن: «راج‌سان، چای سیاه است».',
      promptJa: 'ラジさん、みずです。',
      promptJaReading: 'raji san, mizu desu',
      chunks: [
        {
          id: 't0',
          ja: 'ラジさん',
        },
        {
          id: 't1',
          ja: 'こうちゃ',
        },
        {
          id: 't2',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: میزبان چه چیزی را به راج‌سان پیشکش می‌کند؟',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین کدام نوشیدنیِ تازه را می‌آورد و کدام‌ها همان می‌مانند؛ سپس جملهٔ تازه را مثل جملهٔ آغازین بچین.',
        f3ExplainFa:
          'ترتیب درست: «ラジさん、こうちゃです。» یعنی «راج‌سان، چای سیاه است». میزبان اول مخاطب را نام می‌برد و بعد نامِ نوشیدنی را می‌گوید. مثال دوم: «ラジさん、おちゃです。» یعنی «راج‌سان، چای است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-expr-entering-f1': {
      id: 'ex-stn-l02-08-expr-entering-f1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-08-expr-entering:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«ごめんください。» با چه هدفی گفته می‌شود؟',
      options: [
        {
          id: 'o1',
          label: 'چیزی را به مهمان تعارف کردن',
        },
        {
          id: 'o2',
          label: 'پشت در، اجازهٔ ورود خواستن',
        },
        {
          id: 'o3',
          label: 'عبارت آغازین هنگام آشنایی',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'این حرف وقتی است که میزبان چیزی را جلوی مهمان می‌گذارد، نه وقتی کسی پشت در ایستاده است.',
        o3: 'این حرفِ آغازِ دیدار است؛ کسی که پشت در ایستاده و در زده، در حال آشنایی نیست.',
      },
      feedback: {
        f1Fa: 'عبارتِ داخل گیومه را یک بار بلند بخوان: گوینده با آن چه چیزی از میزبان می‌خواهد؟',
        f2HintFa:
          'هر گزینه را در دهان کسی بگذار که پشت در ایستاده و در زده است؛ کدام‌یک با کاری که او می‌کند می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «پشت در، اجازهٔ ورود خواستن». «ごめんください。» را مهمان پشت در می‌گوید و میزبان با «はい。どなたですか。» جواب می‌دهد. مثال دوم: «ごめんください。ラジです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-expr-entering-f3': {
      id: 'ex-stn-l02-08-expr-entering-f3',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-08-expr-entering:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'میزبان در را باز نگه داشته و مهمان را به داخل فرا می‌خواند. چه می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'ごめんください。',
        },
        {
          id: 'o2',
          label: 'どうぞ はいってください。',
        },
        {
          id: 'o3',
          label: 'はい。どなたですか。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'این را مهمانِ پشت درِ بسته می‌گوید؛ اینجا میزبان سخن می‌گوید و در باز است، پس خواستنِ اجازهٔ ورود معنا ندارد.',
        o3: 'این را میزبان پیش از باز کردن در می‌گوید، وقتی هنوز نمی‌داند مهمان کیست؛ در این وضعیت در باز است و میزبان مهمان را دعوت می‌کند.',
      },
      feedback: {
        f1Fa: 'نقش گوینده را مشخص کن: اینجا حرف‌های کسی است که مهمان را پذیرفته یا کسی که به دیدن آمده؟ و در باز است یا بسته؟',
        f2HintFa:
          'هر گزینه را جداگانه در این موقعیت بگو و ببین کدام‌یک با کاری که انجام شده می‌خواند؛ به معنای فارسیِ هر گزینه دقت کن.',
        f3ExplainFa:
          'پاسخ: «どうぞ はいってください。» میزبان با آن مهمان را به داخل فرا می‌خواند و مهمان در پاسخ «おじゃまします。» می‌گوید. مثال دوم: «はい、どうぞ はいってください。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-expr-entering-m2': {
      id: 'ex-stn-l02-08-expr-entering-m2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-08-expr-entering:register',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژهٔ این جمله معنای «ببخشید که مزاحم می‌شوم» دارد؟',
      promptJa: 'ごめんください。どうぞ はいってください。おじゃまします。',
      promptJaReading: 'gomen kudasai. douzo haitte kudasai. ojama shimasu',
      options: [
        {
          id: 'o1',
          label: 'どうぞ',
        },
        {
          id: 'o2',
          label: 'おじゃまします',
        },
        {
          id: 'o3',
          label: 'ごめんください',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'این حرفِ میزبان است برای دعوت؛ حرفِ مهمان هنگام ورود نیست.',
        o3: 'این را مهمان پشت درِ بسته می‌گوید، پیش از دعوت میزبان؛ اینجا در باز شده و مهمان در حال ورود است.',
      },
      feedback: {
        f1Fa: 'در این جمله‌ها سه حرفِ کوتاه آمده است. هر سه را جداگانه بلند بخوان و به خودت بگو گویندهٔ هر حرف در چه لحظه‌ای است.',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی ترجمه کن و با واژهٔ فارسیِ گیومه‌دارِ پرسش بسنج؛ کدام‌یک با آن یکی است؟',
        f3ExplainFa:
          'پاسخ: «おじゃまします。» مهمان آن را هنگام ورود می‌گوید و میزبان مؤدبانه جواب می‌دهد. مثال دوم: «おじゃまします。ラジです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-08-expr-entering-b1': {
      id: 'ex-stn-l02-08-expr-entering-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-08-expr-entering:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'میزبان همین دعوت را خطاب به مهمانش، راج‌سان، تکرار می‌کند. جمله را با نامِ او بگو: «راج‌سان، بفرمایید وارد شوید».',
      promptJa: 'はい、どうぞ はいってください。',
      promptJaReading: 'hai, douzo haitte kudasai',
      chunks: [
        {
          id: 't0',
          ja: 'ラジさん',
        },
        {
          id: 't1',
          ja: 'どうぞ',
        },
        {
          id: 't2',
          ja: 'はいってください',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'در جملهٔ آغازین ببین میزبان چه کاری از مهمان می‌خواهد.',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین کدام مخاطب را نام می‌برد و کدام‌ها همان دعوت را می‌سازند؛ سپس جملهٔ تازه را مثل جملهٔ آغازین بچین.',
        f3ExplainFa:
          'ترتیب درست: «ラジさん、どうぞ はいってください。» یعنی «راج‌سان، بفرمایید وارد شوید». میزبان اول مخاطب را نام می‌برد و بعد دعوت را می‌گوید. مثال دوم: «はい、どうぞ はいってください。» یعنی «بله، بفرمایید وارد شوید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-09-expr-thanks-f1': {
      id: 'ex-stn-l02-09-expr-thanks-f1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-09-expr-thanks:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«ありがとうございます。» با چه هدفی گفته می‌شود؟',
      options: [
        {
          id: 'o1',
          label: 'سپاس مؤدبانه پس از گرفتن چیزی',
        },
        {
          id: 'o2',
          label: 'چیزی را به مهمان تعارف کردن',
        },
        {
          id: 'o3',
          label: 'اجازهٔ ورود خواستن پشت در',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این کارکردِ «どうぞ。» است؛ میزبان وقتی چیزی جلوی مهمان می‌گذارد آن را می‌گوید، نه کسی که چیزی گرفته است.',
        o3: 'این کارکردِ «ごめんください。» است؛ آن را کسی می‌گوید که هنوز پشت در ایستاده، نه کسی که چیزی دریافت کرده است.',
      },
      feedback: {
        f1Fa: 'عبارت را دوباره بلند بخوان و از خودت بپرس: گوینده این را در پاسخ به چه کاری می‌گوید؟',
        f2HintFa: 'هر گزینه را در دهان کسی بگذار که تازه چیزی گرفته است؛ کدام‌یک با این لحظه می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «سپاس مؤدبانه پس از گرفتن چیزی». «ありがとうございます。» را پس از گرفتن چیزی می‌گوییم و شنونده با «いいえ。» جواب می‌دهد. مثال دوم: «あんどうさん、ありがとうございます。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-09-expr-thanks-f3': {
      id: 'ex-stn-l02-09-expr-thanks-f3',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-09-expr-thanks:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'میزبان لیوان چای را جلوی مهمان می‌گذارد و به او تعارف می‌کند. چه می‌گوید؟',
      options: [
        {
          id: 'o1',
          label: 'ありがとうございます',
        },
        {
          id: 'o2',
          label: 'おじゃまします',
        },
        {
          id: 'o3',
          label: 'どうぞ',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: 'این را مهمانی می‌گوید که چیزی دریافت کرده است؛ میزبان هنوز چیزی به او نداده و این حرفِ میزبان نیست.',
        o2: 'این را مهمان هنگام ورود به خانه می‌گوید؛ چیزی را تعارف نمی‌کند و حرفِ میزبان در این لحظه نیست.',
      },
      feedback: {
        f1Fa: 'نقش گوینده را مشخص کن: حرف‌های کسی است که مهمان را پذیرفته است. او چیزی را جلوی مهمان می‌گذارد.',
        f2HintFa:
          'هر گزینه را جداگانه از زبانِ این شخص بگو و ببین کدام‌یک با چیزی که او جلوی مهمان گذاشته می‌خواند؛ به معنای فارسیِ هر گزینه دقت کن.',
        f3ExplainFa:
          'پاسخ: «どうぞ». میزبان هنگام تعارف «どうぞ» را می‌گوید و مهمان با «ありがとうございます。» جواب می‌دهد. مثال دوم: «みずです。どうぞ。» یعنی «آب است؛ بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-09-expr-thanks-m2': {
      id: 'ex-stn-l02-09-expr-thanks-m2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-09-expr-thanks:register',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «می‌خورم» را در جمله پیدا کن.',
      promptJa: 'どうぞ。ありがとうございます。いただきます。',
      promptJaReading: 'douzo. arigatou gozaimasu. itadakimasu',
      options: [
        {
          id: 'o1',
          label: 'どうぞ',
        },
        {
          id: 'o2',
          label: 'いただきます',
        },
        {
          id: 'o3',
          label: 'ありがとうございます',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'حرفِ میزبان برای تعارف است؛ معنای «می‌خورم» ندارد.',
        o3: 'سپاس مؤدبانهٔ مهمان است؛ معنای «می‌خورم» ندارد.',
      },
      feedback: {
        f1Fa: 'در این جمله‌ها میزبان و مهمان هر کدام حرفی می‌زنند. هر حرف را جداگانه بخوان و برای خودت بگو چه می‌گوید.',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی ترجمه کن و با واژهٔ گیومه‌دارِ پرسش مقایسه کن؛ کدام‌یک همان را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «いただきます。» آن را درست پیش از خوردن یا گرفتن چیزی می‌گویند. مثال دوم: میزبان: «ジュースです。どうぞ。» مهمان: «いただきます。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-09-expr-thanks-b1': {
      id: 'ex-stn-l02-09-expr-thanks-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-09-expr-thanks:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'همین تعارف را با آب‌میوه بگو: «آب‌میوه است؛ بفرمایید».',
      promptJa: 'みずです。どうぞ。',
      promptJaReading: 'mizu desu. douzo',
      chunks: [
        {
          id: 't0',
          ja: 'ジュース',
        },
        {
          id: 't1',
          ja: 'です。',
        },
        {
          id: 't2',
          ja: 'どうぞ。',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'در جملهٔ آغازین نامِ یک نوشیدنی و یک تعارف آمده است؛ در جملهٔ تازه فقط نوشیدنی عوض می‌شود.',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین کدام کاشی نوشیدنیِ تازه را می‌آورد؛ سپس تعارف را همان‌طور به آن اضافه کن که در جملهٔ آغازین دیدی.',
        f3ExplainFa:
          'ترتیب درست: «ジュースです。どうぞ。» یعنی «آب‌میوه است؛ بفرمایید». میزبان اول نامِ چیزی را می‌گوید و بعد تعارف می‌کند. مثال دوم: «おちゃです。どうぞ。» یعنی «چای است؛ بفرمایید».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-10-grammar-ne-f2': {
      id: 'ex-stn-l02-10-grammar-ne-f2',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-10-grammar-ne:function',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'همکارِ تو با جملهٔ «あしたの しごとの しりょうですね。» چه می‌خواهد؟',
      options: [
        {
          id: 'o1',
          label: 'بپرسد که مدارک مالِ چه کسی است',
        },
        {
          id: 'o2',
          label: 'مطمئن شود که مدارک، مدارکِ کارِ فرداست',
        },
        {
          id: 'o3',
          label: 'بگوید که مدارک، مدارکِ کارِ فردا نیست',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'این کارکردِ جملهٔ پرسشی با «ですか» است؛ در جملهٔ هدف به‌جای ذرهٔ «か»، ذرهٔ «ね» آمده و گوینده دنبال پاسخِ بله یا نه نیست.',
        o3: 'این کارکردِ شکل منفی با «では ありません» است؛ جملهٔ هدف منفی نیست و گوینده چیزی را رد نمی‌کند.',
      },
      feedback: {
        f1Fa: 'جملهٔ هدف را دوباره بخوان و از خودت بپرس: گوینده این جمله را به چه قصد می‌گوید؟',
        f2HintFa: 'جملهٔ هدف را دوباره بخوان؛ اگر جایش بودی، از شنونده چه واکنشی انتظار داشتی؟ هر گزینه را با آن بسنج.',
        f3ExplainFa:
          'پاسخ: «مطمئن شود که مدارک، مدارکِ کارِ فرداست». با «ね» گوینده تأیید می‌گیرد و شنونده با «はい。» جواب می‌دهد. مثال دوم: «かいしゃは おなじですね。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-10-grammar-ne-e1': {
      id: 'ex-stn-l02-10-grammar-ne-e1',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-10-grammar-ne:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'این جمله را به تأییدگیری تبدیل کن: «کار یکسان است، نه؟»',
      promptJa: 'しごとは おなじです。',
      promptJaReading: 'shigoto wa onaji desu',
      chunks: [
        {
          id: 't0',
          ja: 'しごとは',
        },
        {
          id: 't1',
          ja: 'おなじ',
        },
        {
          id: 't2',
          ja: 'ですね。',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: گوینده در آن خبر می‌دهد یا تأیید می‌خواهد؟',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین کدام کاشی جمله را به درخواستِ تأیید تبدیل می‌کند؛ سپس جملهٔ آغازین را با همان کاشی‌ها بازسازی کن.',
        f3ExplainFa:
          'ترتیب درست: «しごとは おなじですね。» یعنی «کار یکسان است، نه؟» «ね» در پایان جمله می‌آید و تأیید می‌گیرد. مثال دوم: «かいしゃは おなじですね。» یعنی «شرکت یکسان است، نه؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-kono-m1': {
      id: 'ex-stn-l02-11-vocab-kono-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-kono:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در این جمله‌ها، کدام بخش به «آن، نزدیکِ دوستت» اشاره دارد؟',
      promptJa: 'そのかばんは きれいです。このかばんは わたしの かばんです。',
      promptJaReading: 'sono kaban wa kiree desu. kono kaban wa watashi no kaban desu',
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
          label: 'きれい',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«این» است و به چیزی نزدیک گوینده اشاره می‌کند؛ بخشِ پرسش دربارهٔ کیفی است که کنارِ دوستت است.',
        o3: 'صفتِ زیبایی است؛ به فاصلهٔ چیزی اشاره نمی‌کند.',
      },
      feedback: {
        f1Fa: 'در این جمله‌ها از دو کیف حرف می‌رود: یکی کنارِ گوینده و یکی کنارِ کسی که با او حرف می‌زند.',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی ترجمه کن و با عبارتِ گیومه‌دارِ پرسش بسنج؛ کدام‌یک به کیفِ کنارِ دوستت اشاره می‌کند؟',
        f3ExplainFa:
          'پاسخ: «その». «その» چسبیده به اسم می‌آید و به چیزی نزدیک شنونده اشاره می‌کند: «そのかばん» یعنی «آن کیف». مثال دوم: «そのしんぶんです。» یعنی «آن روزنامه است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-kono-s2': {
      id: 'ex-stn-l02-11-vocab-kono-s2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-kono:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'به جمله‌ها نگاه کن: «چیزی که از هر دو نفر دور است» کجا آمده است؟',
      promptJa: 'このかさは わたしの かさです。そのかさは あんどうさんの かさです。あのかさは ラジさんの かさです。',
      promptJaReading:
        'kono kasa wa watashi no kasa desu. sono kasa wa andou san no kasa desu. ano kasa wa raji san no kasa desu',
      options: [
        {
          id: 'o1',
          label: 'この',
        },
        {
          id: 'o2',
          label: 'あの',
        },
        {
          id: 'o3',
          label: 'その',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«این» است و به چیزی نزدیک گوینده اشاره می‌کند؛ در این جمله‌ها با آن چترِ خودِ گوینده را نشان می‌دهند، نه چیزی که از هر دو نفر دور است.',
        o3: '«آن نزدیک شنونده» است و به چیزی اشاره می‌کند که دست شنونده به آن می‌خورد؛ چیزی که از هر دو نفر دور است با این واژه نام برده نمی‌شود.',
      },
      feedback: {
        f1Fa: 'در این جمله‌ها از سه چتر حرف می‌رود: یکی مالِ گوینده، یکی مالِ آندو‌سان و یکی مالِ راج‌سان. به فاصلهٔ هر چتر تا خودت و تا دوستت فکر کن.',
        f2HintFa:
          'معنیِ عبارتِ داخلِ گیومه را یک بار برای خودت بگو؛ سپس معنیِ هر گزینه را جداگانه به فارسی ترجمه کن و گزینه‌ای را برگزین که با آن معنی یکی باشد.',
        f3ExplainFa:
          'پاسخ: «あの». «あの» چسبیده به اسم می‌آید و چیزی را نشان می‌دهد که از گوینده و شنونده دور است: «あのかさ» یعنی «آن چتر». مثال دوم: «あのしんぶんです。» یعنی «آن روزنامه است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-kono-c1': {
      id: 'ex-stn-l02-11-vocab-kono-c1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-kono:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'روی میز چند عکس است و تو می‌خواهی بپرسی «کدام عکس؟» این پرسش را به ژاپنی چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'このしゃしんですか。',
        },
        {
          id: 'o2',
          label: 'どのしゃしんですか。',
        },
        {
          id: 'o3',
          label: 'どのしんぶんですか。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'این جمله می‌پرسد «این عکس است؟»؛ دربارهٔ یک عکسِ معین پرسش می‌کند، نه «کدام عکس».',
        o3: 'این جمله دربارهٔ روزنامه می‌پرسد: «کدام روزنامه؟»؛ در صورتِ پرسش از عکس حرف رفته است.',
      },
      feedback: {
        f1Fa: 'به خواستهٔ پرسش فکر کن: از میان چند عکس یکی را می‌جویی یا دربارهٔ یک عکسِ معین می‌پرسی؟',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و با پرسشی که می‌خواهی بگویی بسنج؛ کدام‌یک همان را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «どのしゃしんですか。» یعنی «کدام عکس است؟» «どの» چسبیده به اسم می‌آید و پرسش «کدام …» را می‌سازد. مثال دوم: «どのかばんですか。» یعنی «کدام کیف است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-11-vocab-kono-b1': {
      id: 'ex-stn-l02-11-vocab-kono-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-11-vocab-kono:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'حالا دربارهٔ روزنامهٔ دور بگو که مالِ راج‌سان است: «آن روزنامهٔ دور، روزنامهٔ راج‌سان است».',
      promptJa: 'このかばんは わたしの かばんです。',
      promptJaReading: 'kono kaban wa watashi no kaban desu',
      chunks: [
        {
          id: 't0',
          ja: 'あのしんぶんは',
        },
        {
          id: 't1',
          ja: 'ラジさんの',
        },
        {
          id: 't2',
          ja: 'しんぶんです。',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: در آن از کیفی حرف رفته که نزدیک گوینده است و مالِ او.',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین کدام کاشی به فاصلهٔ دور اشاره می‌کند و کدام به صاحبِ تازه؛ سپس جملهٔ تازه را مثل جملهٔ آغازین بچین.',
        f3ExplainFa:
          'ترتیب درست: «あのしんぶんは ラジさんの しんぶんです。» یعنی «آن روزنامهٔ دور، روزنامهٔ راج‌سان است». «あの» به چیزی دور از هر دو نفر اشاره می‌کند. مثال دوم: «あのざっしは ラジさんの ざっしです。» یعنی «آن مجلهٔ دور، مجلهٔ راج‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-12-vocab-kore-m1': {
      id: 'ex-stn-l02-12-vocab-kore-m1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-12-vocab-kore:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«それ» به چیزی با چه فاصله‌ای اشاره می‌کند؟',
      options: [
        {
          id: 'o1',
          label: 'نزدیک شنونده',
        },
        {
          id: 'o2',
          label: 'کنارِ گوینده',
        },
        {
          id: 'o3',
          label: 'دور از هر دو',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این معنی «これ» است؛ «これ» چیزی نزدیک گوینده است، اما «それ» چیزی را نشان می‌دهد که دست شنونده به آن می‌خورد.',
        o3: 'این معنی «あれ» است؛ «あれ» برای چیزی است که از هر دو دور است، نه چیزی که دست شنونده به آن می‌رسد.',
      },
      feedback: {
        f1Fa: '«それ» به چیزی نزدیک گوینده اشاره می‌کند، نزدیکِ شنونده، یا هیچ‌کدام؟',
        f2HintFa: 'برای هر گزینه یک چیز واقعی در این اتاق پیدا کن؛ کدام‌یک با «それ» می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «نزدیک شنونده». «それ» به چیزی نزدیک شنونده اشاره می‌کند: «それは おちゃです。» یعنی «آن چای است». مثال دوم: «それは かさです。» یعنی «آن چتر است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-12-vocab-kore-s2': {
      id: 'ex-stn-l02-12-vocab-kore-s2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-12-vocab-kore:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'به جمله‌ها نگاه کن: «چیزی نزدیکِ خودت» کجا آمده است؟',
      promptJa: 'これは ジュースです。それは おちゃです。あれは みずです。',
      promptJaReading: 'kore wa juusu desu. sore wa ocha desu. are wa mizu desu',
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
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«آن نزدیک شنونده» است و به چیزی اشاره می‌کند که دست شنونده به آن می‌خورد؛ در این جمله‌ها با آن چایِ کنارِ دوستت را نشان می‌دهند، نه چیزی که نزدیک گوینده است.',
        o3: '«آن دور» است و به چیزی اشاره می‌کند که از گوینده و شنونده دور است؛ در این جمله‌ها با آن لیوانِ آن‌طرفِ اتاق را نشان می‌دهند.',
      },
      feedback: {
        f1Fa: 'در این جمله‌ها از سه چیز حرف رفته است: یکی دستِ گوینده، یکی کنارِ دوستت و یکی آن‌طرفِ اتاق. به این فکر کن که کدام چیز پیشِ خودِ توست.',
        f2HintFa:
          'عبارتِ داخلِ گیومه را با خودت تکرار کن؛ بعد هر گزینه را به فارسی ترجمه کن و معنی‌اش را با آن عبارت بسنج؛ گزینه‌ای که همان معنی را می‌دهد درست است.',
        f3ExplainFa:
          'پاسخ: «これ». «これ» به چیزی نزدیک گوینده اشاره می‌کند: «これは かいしゃです。» یعنی «این شرکت است». مثال دوم: «これは わたしの かさです。» یعنی «این چترِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-12-vocab-kore-c1': {
      id: 'ex-stn-l02-12-vocab-kore-c1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-12-vocab-kore:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژهٔ این جمله معنای «کدام‌یک» را می‌رساند؟',
      promptJa: 'みずは どれですか。',
      promptJaReading: 'mizu wa dore desu ka',
      options: [
        {
          id: 'o1',
          label: 'みず',
        },
        {
          id: 'o2',
          label: 'どれ',
        },
        {
          id: 'o3',
          label: 'ですか',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«みず» نامِ آب است؛ پرسشِ «کدام‌یک» را نمی‌سازد.',
        o3: '«ですか» جمله را مؤدبانه و پرسشی می‌کند؛ خودِ «کدام‌یک» را نمی‌گوید.',
      },
      feedback: {
        f1Fa: 'مهمان چند لیوان پیشِ خودش می‌بیند و دربارهٔ یکی از آن‌ها می‌پرسد.',
        f2HintFa:
          'معنیِ هر گزینه را برای خودت بگو و با عبارتِ گیومه‌دارِ پرسش بسنج؛ گزینه‌ای که همان معنی را می‌دهد، پاسخ است.',
        f3ExplainFa:
          'پاسخ: «どれ». «どれ» یعنی «کدام‌یک» و برای پرسیدن دربارهٔ چند چیز به‌کار می‌رود. مثال دوم: «ジュースは どれですか。» یعنی «کدام‌یک آب‌میوه است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-12-vocab-kore-b1': {
      id: 'ex-stn-l02-12-vocab-kore-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-12-vocab-kore:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'لیوان چای نزدیک توست و از آن خبر می‌دهی. لیوان آب‌میوه آن‌طرفِ اتاق است و مطمئن نیستی و می‌پرسی «آن آب‌میوه است؟» اول چای را بگو.',
      chunks: [
        {
          id: 't0',
          ja: 'これは',
        },
        {
          id: 't1',
          ja: 'おちゃです。',
        },
        {
          id: 't2',
          ja: 'あれは',
        },
        {
          id: 't3',
          ja: 'ジュースですか。',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'در این دو جمله دربارهٔ دو نوشیدنی حرف می‌زنی: دربارهٔ یکی خبر می‌دهی و دربارهٔ دیگری می‌پرسی.',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و با دو معنیِ خواسته‌شده تطبیق بده؛ کدام ادامه یک خبر است و کدام یک پرسش؟',
        f3ExplainFa:
          'ترتیب درست: «これは おちゃです。あれは ジュースですか。» یعنی «این چای است. آن آب‌میوه است؟» «これ» به چیزی نزدیک گوینده و «あれ» به چیزی دور از هر دو اشاره می‌کند. مثال دوم: «これは みずです。あれは みずですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-13-grammar-kono-f2': {
      id: 'ex-stn-l02-13-grammar-kono-f2',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-13-grammar-kono:function',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'جملهٔ «あのかばんは きれいです。» چه کاری انجام می‌دهد؟',
      options: [
        {
          id: 'o1',
          label: 'توصیفِ کیفی که دور از هر دو است',
        },
        {
          id: 'o2',
          label: 'توصیفِ کیفی که نزدیک شنونده است',
        },
        {
          id: 'o3',
          label: 'پرسیدنِ اینکه کدام کیف زیباست',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: 'این کار «その» است؛ «そのかばん» کیفی است نزدیک شنونده، اما در جملهٔ هدف «あの» آمده که به فاصلهٔ دور اشاره می‌کند.',
        o3: 'پرسیدن «کدام …» با «どの» ساخته می‌شود؛ جملهٔ هدف با «あの» ساخته شده و جمله‌ای توصیفی است، نه پرسشی.',
      },
      feedback: {
        f1Fa: 'به اشاره‌گرِ جملهٔ هدف نگاه کن: کیف نسبت به دو نفر کجاست؟',
        f2HintFa:
          'جملهٔ هدف را دوباره بخوان؛ در آن کسی چیزی را توصیف می‌کند یا می‌پرسد؟ و کیف کجاست؟ هر گزینه را با آن بسنج.',
        f3ExplainFa:
          'پاسخ: «توصیفِ کیفی که دور از هر دو است». «あの» به چیزی دور از گوینده و شنونده اشاره می‌کند و «きれいです» آن را توصیف می‌کند. مثال دوم: «あのかさは きれいです。» یعنی «آن چتر زیباست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-13-grammar-kono-e1': {
      id: 'ex-stn-l02-13-grammar-kono-e1',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-13-grammar-kono:contrast',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'همین جمله را برای چترِ آندو‌سان بازنویسی کن؛ چترِ او نزدیک دوستت است: «آن چتر، چترِ آندو‌سان است».',
      promptJa: 'ラジさんのかさは このかさです。',
      promptJaReading: 'raji san no kasa wa kono kasa desu',
      chunks: [
        {
          id: 't0',
          ja: 'あんどうさんのかさは',
        },
        {
          id: 't1',
          ja: 'その',
        },
        {
          id: 't2',
          ja: 'かさです。',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: چترِ راج‌سان به کدام فاصله از توست؟',
        f2HintFa:
          'به فاصلهٔ چترِ آندو‌سان از خودت و از دوستت فکر کن؛ سپس هر کاشی را به فارسی ترجمه کن و جملهٔ آغازین را با آن‌ها بازسازی کن.',
        f3ExplainFa:
          'ترتیب درست: «あんどうさんのかさは そのかさです。» «この» چیزی نزدیک گوینده و «その» چیزی نزدیک شنونده را نشان می‌دهد. مثال دوم: «ラジさんのかばんは このかばんです。» یعنی «کیفِ راج‌سان این کیفِ نزدیک توست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-13-grammar-kono-b1': {
      id: 'ex-stn-l02-13-grammar-kono-b1',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-13-grammar-kono:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'همین پرسش را دربارهٔ چتر بگو: «کدام چتر است؟»',
      promptJa: 'どのかばんですか。',
      promptJaReading: 'dono kaban desu ka',
      chunks: [
        {
          id: 't0',
          ja: 'どの',
        },
        {
          id: 't1',
          ja: 'かさ',
        },
        {
          id: 't2',
          ja: 'ですか',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جملهٔ آغازین را بخوان: دربارهٔ چه چیزی پرسیده شده است؟',
        f2HintFa:
          'هر کاشی را به فارسی ترجمه کن و ببین کدام کاشی چیزِ تازه را می‌آورد؛ سپس پرسش را همان‌طور بچین که پرسشِ آغازین ساخته شده است.',
        f3ExplainFa:
          'ترتیب درست: «どのかさですか。» یعنی «کدام چتر است؟» «どの» چسبیده به اسم می‌آید و پرسش «کدام …؟» را می‌سازد. مثال دوم: «どのしんぶんですか。» یعنی «کدام روزنامه است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-14-grammar-kore-f2': {
      id: 'ex-stn-l02-14-grammar-kore-f2',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-14-grammar-kore:function',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'جملهٔ «あれは ジュースです。» چه کاری انجام می‌دهد؟',
      options: [
        {
          id: 'o1',
          label: 'نام بردنِ چیزی نزدیک شنونده',
        },
        {
          id: 'o2',
          label: 'نام بردنِ چیزی دور از هر دو',
        },
        {
          id: 'o3',
          label: 'پرسیدنِ اینکه کدام‌یک آب‌میوه است',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: 'این کار «それ» است؛ «それ» چیزی نزدیک شنونده است، اما در جملهٔ هدف «あれ» آمده که به فاصلهٔ دور اشاره می‌کند.',
        o3: 'پرسیدن «کدام‌یک؟» با «どれ» ساخته می‌شود؛ جملهٔ هدف خبری است و «どれ» در آن نیست.',
      },
      feedback: {
        f1Fa: 'به اشاره‌گرِ جملهٔ هدف نگاه کن: آن چیز نسبت به دو نفر کجاست؟',
        f2HintFa: 'جملهٔ هدف را دوباره بخوان؛ در آن چیزی نام برده می‌شود یا پرسیده می‌شود؟ و آن چیز نزدیک است یا دور؟',
        f3ExplainFa:
          'پاسخ: «نام بردنِ چیزی دور از هر دو». «あれ» به چیزی دور از گوینده و شنونده اشاره می‌کند. مثال دوم: «あれは かばんです。» یعنی «آن کیف است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-14-grammar-kore-e1': {
      id: 'ex-stn-l02-14-grammar-kore-e1',
      type: 'gist-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-14-grammar-kore:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در این جمله، کدام بخش به «آن، آن‌طرف» اشاره دارد؟',
      promptJa: 'あれは みずです。',
      promptJaReading: 'are wa mizu desu',
      options: [
        {
          id: 'o1',
          label: 'みず',
        },
        {
          id: 'o2',
          label: 'です',
        },
        {
          id: 'o3',
          label: 'あれ',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«みず» نامِ آب است و به فاصله اشاره نمی‌کند.',
        o2: '«です» جمله را مؤدبانه می‌کند و به فاصله اشاره نمی‌کند.',
      },
      feedback: {
        f1Fa: 'گوینده به چیزی اشاره می‌کند؛ آن چیز نسبت به گوینده و شنونده کجاست؟',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی ترجمه کن و با عبارتِ گیومه‌دارِ پرسش بسنج؛ گزینه‌ای را برگزین که با آن می‌خواند.',
        f3ExplainFa:
          'پاسخ: «あれ». با «あれ» به چیزی دور از گوینده و شنونده اشاره می‌شود. مثال دوم: «あれは ジュースです。» یعنی «آن آب‌میوه است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-14-grammar-kore-b1': {
      id: 'ex-stn-l02-14-grammar-kore-b1',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-14-grammar-kore:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کیفِ آن‌طرفِ اتاق مالِ راج‌سان است و از آن خبر می‌دهی. دربارهٔ کیفِ نزدیکِ خودت مطمئن نیستی و می‌پرسی «مالِ من است؟» اول کیفِ دور را بگو.',
      chunks: [
        {
          id: 't0',
          ja: 'あれは',
        },
        {
          id: 't1',
          ja: 'ラジさんの かばんです。',
        },
        {
          id: 't2',
          ja: 'これは',
        },
        {
          id: 't3',
          ja: 'わたしの かばんですか。',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'در این دو جمله دربارهٔ دو کیف حرف می‌زنی: از یکی خبر می‌دهی و دربارهٔ دیگری پرسش می‌پرسی.',
        f2HintFa:
          'ترجمهٔ فارسیِ هر کاشی را برای خودت بگو و آن را کنارِ دو معنیِ خواسته‌شده بگذار؛ کدام کاشی خبر می‌دهد و کدام می‌پرسد؟',
        f3ExplainFa:
          'ترتیب درست: «あれは ラジさんの かばんです。これは わたしの かばんですか。» یعنی «آن کیف مالِ راج‌سان است. این کیف مالِ من است؟» «あれ» دور از هر دو و «これ» نزدیک گوینده را نشان می‌دهد. مثال دوم: «あれは ラジさんの かさです。これは わたしの かさですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15-vocab-my-family-m1': {
      id: 'ex-stn-l02-15-vocab-my-family-m1',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15-vocab-my-family:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه «شخص» است؟',
      options: [
        {
          id: 'o1',
          label: 'ひと',
        },
        {
          id: 'o2',
          label: 'はは',
        },
        {
          id: 'o3',
          label: 'わたし',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«はは»: این واژه «مادرِ خودم» است و فقط دربارهٔ مادرِ گوینده به‌کار می‌رود.',
        o3: '«わたし»: این واژه «من» است و با نشانهٔ پیوند به نامِ خانواده وصل می‌شود؛ واژهٔ عمومی برای آدم نیست.',
      },
      feedback: {
        f1Fa: 'سه گزینه را جداگانه بلند بخوان و فارسیِ هر یک را برای خودت بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و با واژهٔ پرسیده‌شده بسنج؛ کدام‌یک با آن یکی است؟',
        f3ExplainFa:
          'پاسخ: «ひと». «ひと» یعنی «شخص» و به هر آدمی گفته می‌شود: «このひと» یعنی «این شخص». مثال دوم: «あのひとは わたしの あにです。» یعنی «آن شخص برادر بزرگ‌ترِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15-vocab-my-family-m2': {
      id: 'ex-stn-l02-15-vocab-my-family-m2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15-vocab-my-family:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'معنی «پدرِ خودم» در این جمله‌ها با کدام بخش آمده است؟',
      promptJa: 'このひとは わたしの ちちです。そのひとは わたしの ははです。あのひとは わたしの あにです。',
      promptJaReading:
        'kono hito wa watashi no chichi desu. sono hito wa watashi no haha desu. ano hito wa watashi no ani desu',
      options: [
        {
          id: 'o1',
          label: 'あに',
        },
        {
          id: 'o2',
          label: 'ちち',
        },
        {
          id: 'o3',
          label: 'はは',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«あに»: این واژه «برادر بزرگ‌ترِ خودم» است؛ در جملهٔ سوم آمده و پدر نیست.',
        o3: '«はは»: این واژه «مادرِ خودم» است؛ عضوِ دیگری از خانواده است و پدر نیست.',
      },
      feedback: {
        f1Fa: 'هر سه جمله را جداگانه بخوان و فارسیِ واژهٔ خانوادهٔ هر جمله را برای خودت بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و با معنای خواسته‌شده بسنج؛ کدام واژه با آن یکی است؟',
        f3ExplainFa:
          'پاسخ: «ちち». «ちち» پدرِ خودِ گوینده است و در برابر «はは» (مادرِ خودم) می‌آید: «わたしの ちちです。» یعنی «پدرِ من است». مثال دوم: «このひとは わたしの あにです。» یعنی «این شخص برادر بزرگ‌ترم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15-vocab-my-family-m3': {
      id: 'ex-stn-l02-15-vocab-my-family-m3',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15-vocab-my-family:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کسی می‌گوید «わたしの あにです。» او دربارهٔ چه کسی حرف می‌زند؟',
      options: [
        {
          id: 'o1',
          label: 'پدرِ خودش',
        },
        {
          id: 'o2',
          label: 'مادرِ خودش',
        },
        {
          id: 'o3',
          label: 'برادر بزرگ‌ترِ خودش',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«پدرِ خودش»: پدرِ خودِ گوینده «ちち» است؛ در این جمله نیامده است.',
        o2: '«مادرِ خودش»: مادرِ خودِ گوینده «はは» است؛ این جمله دربارهٔ او نیست.',
      },
      feedback: {
        f1Fa: 'خودت را جای گوینده بگذار و واژهٔ خانوادهٔ درونِ گیومه را دوباره بخوان.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بخوان و با معنای واژهٔ ژاپنیِ جمله بسنج؛ کدام‌یک با آن یکی است؟',
        f3ExplainFa:
          'پاسخ: «برادر بزرگ‌ترِ خودش». «あに» برادر بزرگ‌ترِ خودِ گوینده است: «わたしの あにです。» یعنی «برادر بزرگ‌ترم است». مثال دوم: «このひとは わたしの ちちです。» یعنی «این شخص پدرم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15-vocab-my-family-b1': {
      id: 'ex-stn-l02-15-vocab-my-family-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15-vocab-my-family:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'برادر بزرگ‌ترت را در عکس نشان می‌دهی: «برادر بزرگ‌ترم این شخص است». کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'わたしの',
        },
        {
          id: 't1',
          ja: 'あには',
        },
        {
          id: 't2',
          ja: 'このひと',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جمله دو بخش دارد: کسی که درباره‌اش حرف می‌زنی و چیزی که درباره‌اش می‌گویی.',
        f2HintFa: 'هر کاشی را جداگانه به فارسی ترجمه کن و فارسیِ جمله را با آن‌ها بازگو کن.',
        f3ExplainFa:
          'پاسخ: «わたしの あには このひとです。» یعنی «برادر بزرگ‌ترم این شخص است»: اینجا «あには» موضوعِ جمله است و «このひと» خبر. مثال دوم: «わたしの ちちは あのひとです。» یعنی «پدرم آن شخص است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15b-vocab-family-more-m1': {
      id: 'ex-stn-l02-15b-vocab-family-more-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15b-vocab-family-more:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژهٔ این جمله‌ها «برادر کوچک‌ترِ خودم» را می‌رساند؟',
      promptJa: 'このひとは わたしの おとうとです。そのひとは わたしの つまです。',
      promptJaReading: 'kono hito wa watashi no otouto desu. sono hito wa watashi no tsuma desu',
      options: [
        {
          id: 'o1',
          label: 'このひと',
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
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«このひと»: این عبارت «این شخص» است و عضوِ خانواده را نام نمی‌برد.',
        o3: '«つま»: این واژه «همسرِ خودم (زن)» است؛ عضوِ دیگری از خانواده است و پسرِ کوچک‌ترِ گوینده نیست.',
      },
      feedback: {
        f1Fa: 'دو جمله را جداگانه بخوان و فارسیِ واژهٔ خانوادهٔ هر جمله را برای خودت بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و با معنای خواسته‌شده بسنج؛ کدام واژه همان معنا را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «おとうと». «おとうと» پسرِ کوچک‌ترِ خودِ گوینده است و در برابر «あに» می‌آید: «わたしの おとうとです。» یعنی «برادر کوچک‌ترم است». مثال دوم: «わたしの つまです。» یعنی «همسرِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15b-vocab-family-more-k1': {
      id: 'ex-stn-l02-15b-vocab-family-more-k1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15b-vocab-family-more:situation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در «このひとは わたしの かぞくです。» واژهٔ «かぞく» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'شخص',
        },
        {
          id: 'o2',
          label: 'من',
        },
        {
          id: 'o3',
          label: 'خانواده',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«شخص»: این معنی «ひと» است؛ در این جمله «かぞく» آمده و «ひと» نه.',
        o2: '«من»: این معنی «わたし» است؛ «かぞく» گوینده را معرفی نمی‌کند.',
      },
      feedback: {
        f1Fa: 'جمله را آرام و بلند بخوان؛ فارسیِ هر گزینه را جداگانه بگو.',
        f2HintFa: 'هر گزینه را جداگانه با فارسیِ جمله بسنج؛ کدام‌یک با واژهٔ پرسیده‌شده یکی است؟',
        f3ExplainFa:
          'پاسخ: «خانواده». «かぞく» خانواده است و با «わたしの» به صاحبش وصل می‌شود: «わたしの かぞく» یعنی «خانوادهٔ من». مثال دوم: «ラジさんの かぞく» یعنی «خانوادهٔ راج‌سان».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15b-vocab-family-more-m3': {
      id: 'ex-stn-l02-15b-vocab-family-more-m3',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15b-vocab-family-more:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'معنی «چه کسی» در این جمله‌ها با کدام بخش آمده است؟',
      promptJa: 'このひとは だれですか。そのひとは わたしの おとうとです。',
      promptJaReading: 'kono hito wa dare desu ka. sono hito wa watashi no otouto desu',
      options: [
        {
          id: 'o1',
          label: 'だれ',
        },
        {
          id: 'o2',
          label: 'おとうと',
        },
        {
          id: 'o3',
          label: 'そのひと',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«おとうと»: این واژه عضوِ خانواده است و در جملهٔ دوم پاسخ را می‌دهد؛ پرسش نمی‌سازد.',
        o3: '«そのひと»: این عبارت «آن شخص» است و پاسخ را آغاز می‌کند؛ واژهٔ پرسش نیست.',
      },
      feedback: {
        f1Fa: 'دو جمله را جداگانه بلند بخوان و فارسیِ هر گزینه را در آن‌ها پیدا کن.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بگو و با معنای خواسته‌شده بسنج؛ کدام‌یک همان معنا را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «だれ». «だれ» واژهٔ پرسش «چه کسی» است: «このひとは だれですか。» یعنی «این شخص کیست؟» و پاسخش «そのひとは わたしの おとうとです。» یعنی «آن شخص برادر کوچک‌ترِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15b-vocab-family-more-r1': {
      id: 'ex-stn-l02-15b-vocab-family-more-r1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15b-vocab-family-more:register',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'واژهٔ «つま» چه نوع واژه‌ای است؟',
      options: [
        {
          id: 'o1',
          label: 'واژه‌ای برای خانوادهٔ همه',
        },
        {
          id: 'o2',
          label: 'عضو خانوادهٔ خودِ گوینده',
        },
        {
          id: 'o3',
          label: 'همسرِ شخص دیگر',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«واژه‌ای برای خانوادهٔ همه»: واژه‌هایی مثل «かぞく» دربارهٔ هر خانواده‌ای به‌کار می‌روند؛ «つま» فقط همسرِ خودِ گوینده است.',
        o3: '«همسرِ شخص دیگر»: برای همسرِ یک شخص دیگر شکل مؤدبانه‌ای هست که در بخش بعد می‌آموزی؛ «つま» همسرِ خودِ گوینده است.',
      },
      feedback: {
        f1Fa: 'اگر خودت این واژه را به‌کار ببری، دربارهٔ چه کسی حرف می‌زنی: کسی از خانوادهٔ خودت یا از خانوادهٔ دیگری؟',
        f2HintFa:
          'هر گزینه را جداگانه بخوان و از خودت بپرس: اگر دربارهٔ همسرِ یک دوست حرف بزنم، آیا باز هم این واژه را به‌کار می‌برم؟',
        f3ExplainFa:
          'پاسخ: «عضو خانوادهٔ خودِ گوینده». «つま» دربارهٔ همسرِ خودِ گوینده است، مثل «はは» و «ちち»؛ برای خانوادهٔ دیگران شکل‌های دیگری هست. مثال دوم: «わたしの つまです。» یعنی «همسرِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-15b-vocab-family-more-b1': {
      id: 'ex-stn-l02-15b-vocab-family-more-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-15b-vocab-family-more:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'همسرِ خودت را در عکس نشان می‌دهی: «این شخص همسرِ من است». کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'このひとは',
        },
        {
          id: 't1',
          ja: 'わたしの',
        },
        {
          id: 't2',
          ja: 'つま',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جمله دربارهٔ همسرِ خودِ توست؛ هر کاشی را جداگانه به فارسی ترجمه کن.',
        f2HintFa:
          'فارسیِ جمله را با کاشی‌ها بازگو کن: کدام کاشی «این شخص» است، کدام «مالِ من» و کدام پایانِ مؤدبانهٔ جمله؟',
        f3ExplainFa:
          'پاسخ: «このひとは わたしの つまです。» یعنی «این شخص همسرِ من است»: «このひとは» موضوع، «わたしの» صاحبِ خانواده، «つま» عضوِ خانواده و «です» پایانِ مؤدبانه. مثال دوم: «このひとは わたしの おとうとです。» یعنی «این شخص برادر کوچک‌ترم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-other-family-m1': {
      id: 'ex-stn-l02-16-vocab-other-family-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-other-family:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در این جمله‌ها، واژهٔ «مادرِ شخص دیگر» کجاست؟',
      promptJa: 'ラジさんのおかあさんです。そのひとは ラジさんのおにいさんです。',
      promptJaReading: 'raji san no okaasan desu. sono hito wa raji san no oniisan desu',
      options: [
        {
          id: 'o1',
          label: 'おにいさん',
        },
        {
          id: 'o2',
          label: 'ラジさん',
        },
        {
          id: 'o3',
          label: 'おかあさん',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«おにいさん»: این واژه «برادر بزرگ‌ترِ شخص دیگر» است؛ عضوِ دیگری از خانواده را می‌گوید.',
        o2: '«ラジさん»: این نامِ شخص و صاحبِ خانواده است؛ جمله دربارهٔ یکی از اعضای خانوادهٔ اوست، نه خودِ او.',
      },
      feedback: {
        f1Fa: 'هر دو جمله را جداگانه بلند بخوان و واژهٔ خانوادهٔ هر یکی را برای خودت بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بگو و با معنای خواسته‌شده بسنج؛ کدام واژه آن را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «おかあさん». «おかあさん» مادرِ شخص دیگر است و در برابر «はは» می‌آید. مثال دوم: «このひとは おかあさんですか。» یعنی «این شخص مادرِ شماست؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-other-family-m2': {
      id: 'ex-stn-l02-16-vocab-other-family-m2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-other-family:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در این جمله‌ها، واژهٔ «همسرِ شخص دیگر» کجاست؟',
      promptJa: 'このひとは ラジさんのおくさんです。あのひとは ラジさんのおにいさんです。',
      promptJaReading: 'kono hito wa raji san no okusan desu. ano hito wa raji san no oniisan desu',
      options: [
        {
          id: 'o1',
          label: 'おくさん',
        },
        {
          id: 'o2',
          label: 'おにいさん',
        },
        {
          id: 'o3',
          label: 'このひと',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«おにいさん»: این واژه «برادر بزرگ‌ترِ شخص دیگر» است؛ عضوِ دیگری از خانواده را می‌گوید.',
        o3: '«このひと»: این عبارت «این شخص» است و عضوِ خانواده را نام نمی‌برد.',
      },
      feedback: {
        f1Fa: 'هر دو جمله را جداگانه بخوان و فارسیِ هر واژه را برای خودت بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و هر یک را با معنای خواسته‌شده بسنج؛ کدام واژه همان است؟',
        f3ExplainFa:
          'پاسخ: «おくさん». «おくさん» شکلِ مؤدبانه برای همسرِ زنِ شخص دیگر است و در برابر «つま» می‌آید. مثال دوم: «あんどうさんのおくさんです。» یعنی «همسرِ آندو‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-other-family-q1': {
      id: 'ex-stn-l02-16-vocab-other-family-q1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-other-family:register',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'مادرِ خودت را به راج‌سان معرفی می‌کنی. با کدام واژه از او حرف می‌زنی؟',
      options: [
        {
          id: 'o1',
          label: 'おくさん',
        },
        {
          id: 'o2',
          label: 'はは',
        },
        {
          id: 'o3',
          label: 'おかあさん',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«おくさん»: این واژه همسرِ شخص دیگر است و دربارهٔ مادر نیست.',
        o3: '«おかあさん»: این واژه مادرِ شخص دیگر است؛ وقتی از مادرِ خودت حرف می‌زنی این شکل مؤدبانه به‌کار نمی‌آید.',
      },
      feedback: {
        f1Fa: 'خودت را جای گوینده بگذار و دوباره به جملهٔ فارسی نگاه کن: دربارهٔ خانوادهٔ خودِ گوینده است یا خانوادهٔ کس دیگر؟',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی بگو؛ کدام‌یک برای خانوادهٔ خودِ گوینده به‌کار می‌رود و کدام برای خانوادهٔ دیگران؟',
        f3ExplainFa:
          'پاسخ: «はは». دربارهٔ مادرِ خودت «はは» و دربارهٔ مادرِ شخص دیگر «おかあさん» به‌کار می‌رود. مثال دوم: «わたしの ははです。» یعنی «مادرِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-16-vocab-other-family-b1': {
      id: 'ex-stn-l02-16-vocab-other-family-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-16-vocab-other-family:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'عکسِ خانوادهٔ راج‌سان را به دوستت نشان می‌دهی و می‌پرسی: «این شخص مادرِ راج‌سان است؟» کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'このひとは',
        },
        {
          id: 't1',
          ja: 'ラジさんの',
        },
        {
          id: 't2',
          ja: 'おかあさん',
        },
        {
          id: 't3',
          ja: 'ですか',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جمله یک پرسش دربارهٔ یک عضو از خانوادهٔ راج‌سان است؛ هر کاشی را جداگانه به فارسی ترجمه کن.',
        f2HintFa: 'فارسیِ جملهٔ پرسش را با کاشی‌ها بازگو کن؛ کدام کاشی «است؟» را می‌رساند و کدام کاشی مادرِ او را؟',
        f3ExplainFa:
          'پاسخ: «このひとは ラジさんのおかあさんですか。» یعنی «این شخص مادرِ راج‌سان است؟» و «ですか» جمله را پرسش می‌کند. مثال دوم: «このひとは ラジさんのおにいさんですか。» یعنی «این شخص برادر بزرگ‌ترِ راج‌سان است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-17-kanji-haha-r1': {
      id: 'ex-stn-l02-17-kanji-haha-r1',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-17-kanji-haha:reading',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در واژهٔ «お母さん» کانجی «母» چگونه خوانده می‌شود؟',
      options: [
        {
          id: 'o1',
          label: 'かあ',
        },
        {
          id: 'o2',
          label: 'はは',
        },
        {
          id: 'o3',
          label: 'さん',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«はは»: خوانشِ «母» است وقتی تنها می‌آید و یعنی مادرِ خودم؛ در واژهٔ پرسیده‌شده صدای کانجی تغییر می‌کند.',
        o3: '«さん»: بخش پایانِ واژه است و به کانجی تعلق ندارد؛ پسوندِ مؤدبانه است، نه خوانشِ «母».',
      },
      feedback: {
        f1Fa: 'واژه را بخش‌بخش صدا بزن: پیشوندِ «お»، بدنه و پایانِ مؤدبانه؛ کانجی در کدام بخش نشسته است؟',
        f2HintFa: 'خودِ واژه را آرام در ذهنت صدا بزن؛ کانجی در آن چه صدایی می‌گیرد؟ کدام گزینه با آن می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «かあ». کانجی «母» در «お母さん» «かあ» خوانده می‌شود و در «母» تنها «はは». مثال دوم: «このひとは お母さんです。» یعنی «این شخص مادرِ شماست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-17-kanji-haha-a1': {
      id: 'ex-stn-l02-17-kanji-haha-a1',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-17-kanji-haha:anchor2',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'عکسِ خانوادهٔ آندو‌سان را به دوستت نشان می‌دهی و می‌گویی: «مادرِ آندو‌سان زیباست». کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'あんどうさんの',
        },
        {
          id: 't1',
          ja: 'お母さんは',
        },
        {
          id: 't2',
          ja: 'きれい',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جمله دربارهٔ یک عضو از خانوادهٔ آندو‌سان است و یک صفت را به او نسبت می‌دهد؛ هر بخش را در کاشی‌ها پیدا کن.',
        f2HintFa:
          'هر کاشی را جداگانه به فارسی ترجمه کن؛ کدام بخش عضوِ خانواده را با نشانهٔ موضوع می‌آورد و کدام بخش صفت است؟',
        f3ExplainFa:
          'پاسخ: «あんどうさんのお母さんは きれいです。» یعنی «مادرِ آندو‌سان زیباست»: «あんどうさんのお母さん» موضوعِ جمله است، «きれい» صفت و «です» پایانِ مؤدبانه. مثال دوم: «ラジさんのおかあさんは きれいです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-19-grammar-family-f1': {
      id: 'ex-stn-l02-19-grammar-family-f1',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-19-grammar-family:function',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آندو می‌گوید «このひとは おとうとじゃ ありません。» او با این جمله چه می‌کند؟',
      options: [
        {
          id: 'o1',
          label: 'تأییدِ شنونده را می‌خواهد',
        },
        {
          id: 'o2',
          label: 'چیزی را رد می‌کند',
        },
        {
          id: 'o3',
          label: 'دربارهٔ چیزی می‌پرسد',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«تأییدِ شنونده را می‌خواهد»: این کارِ ذرهٔ تأیید در پایان جمله است؛ در این جمله نیامده است.',
        o3: '«دربارهٔ چیزی می‌پرسد»: این کارِ جملهٔ پرسشی است؛ در این جمله پرسشِ بله‌وخیر نیامده و گوینده پاسخ نمی‌خواهد.',
      },
      feedback: {
        f1Fa: 'جمله را یک بار بلند بخوان و فارسیِ آن را برای خودت بگو.',
        f2HintFa: 'به معنای جمله فکر کن: گوینده خبر می‌دهد که هست یا نیست؟',
        f3ExplainFa:
          'پاسخ: «چیزی را رد می‌کند». «じゃ ありません» جمله را منفی می‌کند: «このひとは おとうとじゃ ありません。» یعنی «این شخص برادر کوچک‌ترم نیست». مثال دوم: «このひとは あにじゃ ありません。» یعنی «این شخص برادر بزرگ‌ترم نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-19-grammar-family-m1': {
      id: 'ex-stn-l02-19-grammar-family-m1',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-19-grammar-family:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'دربارهٔ عکسِ خانوادهٔ راج‌سان می‌گویی: «این شخص برادر بزرگ‌ترِ راج‌سان نیست». کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'このひとは',
        },
        {
          id: 't1',
          ja: 'ラジさんの',
        },
        {
          id: 't2',
          ja: 'おにいさん',
        },
        {
          id: 't3',
          ja: 'じゃ ありません',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جمله یک بخش خبری منفی دارد؛ به شکل منفی که همین حالا دیدی فکر کن.',
        f2HintFa: 'هر کاشی را جداگانه به فارسی ترجمه کن؛ سپس جملهٔ فارسی را با آن‌ها بازگو کن.',
        f3ExplainFa:
          'پاسخ: «このひとは ラジさんのおにいさんじゃ ありません。» یعنی «این شخص برادر بزرگ‌ترِ راج‌سان نیست»: «じゃ ありません» جمله را منفی می‌کند. مثال دوم: «このひとは ラジさんのおかあさんじゃ ありません。» یعنی «این شخص مادرِ راج‌سان نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-19-grammar-family-c2': {
      id: 'ex-stn-l02-19-grammar-family-c2',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-19-grammar-family:contrast',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'در گفتار می‌خواهی بگویی «این شخص برادر بزرگ‌ترِ آندو‌سان نیست» کدام جمله را می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'このひとは ラジさんのおにいさんじゃ ありません。',
        },
        {
          id: 'o2',
          label: 'このひとは おにいさんです。',
        },
        {
          id: 'o3',
          label: 'このひとは あんどうさんのおにいさんじゃ ありません。',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«このひとは ラジさんのおにいさんじゃ ありません。»: این جمله برادرِ راج‌سان را نام می‌برد؛ پرسش دربارهٔ برادرِ آندو‌سان است.',
        o2: '«このひとは おにいさんです。»: این جمله خبریِ مثبت است و چیزی را رد نمی‌کند.',
      },
      feedback: {
        f1Fa: 'جمله‌ای که می‌خواهی بگویی منفی است؛ هر گزینه را جداگانه به فارسی ترجمه کن.',
        f2HintFa:
          'فارسیِ هر گزینه را با جملهٔ خواسته‌شده بسنج: صاحبِ خانواده که است و جمله مثبت است یا منفی؟ کدام‌یک دقیقاً همان است؟',
        f3ExplainFa:
          'پاسخ: «このひとは あんどうさんのおにいさんじゃ ありません。» در گفتار «じゃ» جای «では» را می‌گیرد و «じゃ ありません» یعنی «نیست». مثال دوم: «そのひとは つまじゃ ありません。» یعنی «آن شخص همسرِ من نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-19-grammar-family-b1': {
      id: 'ex-stn-l02-19-grammar-family-b1',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-19-grammar-family:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جملهٔ ژاپنیِ نمایش‌داده‌شده را منفی کن؛ یعنی «این شخص برادر بزرگ‌تر نیست». کاشی‌ها را مرتب کن.',
      promptJa: 'このひとは おにいさんです。',
      promptJaReading: 'kono hito wa oniisan desu',
      chunks: [
        {
          id: 't0',
          ja: 'このひとは',
        },
        {
          id: 't1',
          ja: 'おにいさん',
        },
        {
          id: 't2',
          ja: 'じゃ',
        },
        {
          id: 't3',
          ja: 'ありません',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جملهٔ نمایش‌داده‌شده خبریِ مثبت است؛ به شکل منفی که در این بخش دیدی فکر کن.',
        f2HintFa: 'هر کاشی را جداگانه به فارسی ترجمه کن؛ سپس جملهٔ منفیِ فارسی را با آن‌ها بازگو کن.',
        f3ExplainFa:
          'پاسخ: «このひとは おにいさんじゃ ありません。» «じゃ ありません» جای «です» را می‌گیرد و جمله را منفی می‌کند. مثال دوم: «このひとは あにじゃ ありません。» یعنی «این شخص برادر بزرگ‌ترم نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-q2': {
      id: 'ex-stn-l02-20-vocab-numbers-q2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'واژهٔ «に» کدام عدد است؟',
      options: [
        {
          id: 'o1',
          label: 'دو',
        },
        {
          id: 'o2',
          label: 'یک',
        },
        {
          id: 'o3',
          label: 'سه',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«یک»: این معنی «いち» است؛ «に» یک عدد پس از آن است.',
        o3: '«سه»: این معنی «さん» است؛ «に» پیش از آن می‌آید.',
      },
      feedback: {
        f1Fa: 'واژه‌های عددِ آغازینِ شمارش را با خودت بلند بگو؛ هر کدام چه عددی است؟',
        f2HintFa: 'هر گزینه را جداگانه به ژاپنی بگو و با واژهٔ پرسیده‌شده بسنج؛ کدام گزینه با آن یکی است؟',
        f3ExplainFa: 'پاسخ: «دو». «に» در شمارشِ «いち、に、さん» عددِ دوم است. مثال دوم: «ご» یعنی «پنج».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-q3': {
      id: 'ex-stn-l02-20-vocab-numbers-q3',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'پس از «よん» کدام عدد می‌آید؟',
      options: [
        {
          id: 'o1',
          label: 'さん',
        },
        {
          id: 'o2',
          label: 'ご',
        },
        {
          id: 'o3',
          label: 'ろく',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«さん»: این واژه «سه» است و پیش از «よん» می‌آید، نه پس از آن.',
        o3: '«ろく»: این واژه «شش» است و دو عدد بعد از «よん» می‌آید؛ عددِ بلافاصلهٔ بعد از آن نیست.',
      },
      feedback: {
        f1Fa: 'خودت از یک تا ده بشمار؛ «よん» در این شمارش کجاست؟',
        f2HintFa: 'عددِ بعد از «よん» را در ذهنت بگو و سپس شکلِ ژاپنیِ آن را در گزینه‌ها پیدا کن.',
        f3ExplainFa:
          'پاسخ: «ご». «ご» پنج است و بلافاصله پس از «よん» (چهار) می‌آید. مثال دوم: «ろく» شش و «さん» سه است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-q4': {
      id: 'ex-stn-l02-20-vocab-numbers-q4',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«はち» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'هفت',
        },
        {
          id: 'o2',
          label: 'نه',
        },
        {
          id: 'o3',
          label: 'هشت',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«هفت»: معنای «なな» است؛ «はち» یک عدد پس از آن است.',
        o2: '«نه»: معنای «きゅう» است؛ «はち» پیش از آن می‌آید.',
      },
      feedback: {
        f1Fa: 'شمردنِ یک تا ده را یک بار با خودت بگو؛ به جایگاهِ این عدد در شمارش دقت کن.',
        f2HintFa: 'این عدد در شمارش میان «なな» و «きゅう» می‌آید؛ فارسیِ آن کدام گزینه است؟',
        f3ExplainFa:
          'پاسخ: «هشت». «はち» عددِ هشت است: «なな、はち、きゅう» یعنی «هفت، هشت، نه». مثال دوم: «ご» یعنی «پنج».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-q5': {
      id: 'ex-stn-l02-20-vocab-numbers-q5',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه «هزار» است؟',
      options: [
        {
          id: 'o1',
          label: 'せん',
        },
        {
          id: 'o2',
          label: 'ひゃく',
        },
        {
          id: 'o3',
          label: 'じゅう',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«ひゃく»: این واژه «صد» است؛ از هزار کوچک‌تر است.',
        o3: '«じゅう»: این واژه «ده» است؛ کوچک‌ترین واحدِ این سه‌تا است.',
      },
      feedback: {
        f1Fa: 'سه گزینه واحدِ عدد هستند؛ هر یک را جداگانه بلند بخوان.',
        f2HintFa:
          'به بزرگیِ هر واحد فکر کن و فارسیِ هر گزینه را جداگانه برای خودت بگو؛ کدام‌یک با واژهٔ پرسیده‌شده یکی است؟',
        f3ExplainFa: 'پاسخ: «せん». «せん» هزار، «ひゃく» صد و «じゅう» ده است. مثال دوم: «まん» ده‌هزار است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-c2': {
      id: 'ex-stn-l02-20-vocab-numbers-c2',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«まん» یعنی چه؟',
      options: [
        {
          id: 'o1',
          label: 'هزار',
        },
        {
          id: 'o2',
          label: 'ده‌هزار',
        },
        {
          id: 'o3',
          label: 'صد',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«هزار»: معنای «せん» است؛ «まん» ده برابرِ آن است.',
        o3: '«صد»: معنای «ひゃく» است؛ «まん» از آن بسیار بزرگ‌تر است.',
      },
      feedback: {
        f1Fa: 'هر گزینه را جداگانه بخوان و به خودت بپرس: این واحد چند صفر دارد؟',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی بخوان و فارسیِ واحدِ پرسیده‌شده را در ذهنت بگو؛ کدام گزینه با آن یکی است؟',
        f3ExplainFa: 'پاسخ: «ده‌هزار». «まん» ده‌هزار است و از «ひゃく» و «せん» بزرگ‌تر. مثال دوم: «せん» هزار است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-20-vocab-numbers-b1': {
      id: 'ex-stn-l02-20-vocab-numbers-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-20-vocab-numbers:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'از هفت تا ده را به ژاپنی به ترتیب بشمار؛ کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'なな',
        },
        {
          id: 't1',
          ja: 'はち',
        },
        {
          id: 't2',
          ja: 'きゅう',
        },
        {
          id: 't3',
          ja: 'じゅう',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'به بازهٔ اعدادِ خواسته‌شده فکر کن: از هفت تا ده؛ هر کاشی کدام عدد است؟',
        f2HintFa: 'هر کاشی را جدا بخوان و معنای فارسیِ آن را بگو؛ سپس شمارشِ هفت تا ده را با آن‌ها بازگو کن.',
        f3ExplainFa:
          'پاسخ: «なな、はち、きゅう、じゅう». «なな» هفت، «はち» هشت، «きゅう» نه و «じゅう» ده است. مثال دوم: «よん、ご、ろく» یعنی «چهار، پنج، شش».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-grammar-numbers-f2': {
      id: 'ex-stn-l02-21-grammar-numbers-f2',
      type: 'gist-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-21-grammar-numbers:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'به دنبال واژه‌ای بگرد که «پنجاه» را می‌گوید؛ کدام است؟',
      promptJa: 'じゅうご・ごじゅう',
      promptJaReading: 'juugo, gojuu',
      options: [
        {
          id: 'o1',
          label: 'じゅう',
        },
        {
          id: 'o2',
          label: 'ごじゅう',
        },
        {
          id: 'o3',
          label: 'じゅうご',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«じゅう»: این واژه تنها «ده» است و عددِ دیگری با آن نیامده است.',
        o3: '«じゅうご»: این عدد «پانزده» است؛ در آن «じゅう» پیش از «ご» آمده و ده را به پنج افزوده است.',
      },
      feedback: {
        f1Fa: 'هر گزینه را جداگانه به فارسی بگو؛ هر عدد چند «ده‌تا» و چند «یک‌تا» دارد؟',
        f2HintFa: 'هر عدد را دو بخش کن و معنای هر بخش را جدا بگو؛ کدام گزینه با معنای خواسته‌شده یکی است؟',
        f3ExplainFa:
          'پاسخ: «ごじゅう». «じゅう» پس از عدد بیاید، ده‌تا از آن عدد می‌سازد: «ごじゅう» یعنی پنجاه. مثال دوم: «さんじゅう» یعنی سی.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-grammar-numbers-m2': {
      id: 'ex-stn-l02-21-grammar-numbers-m2',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-21-grammar-numbers:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«さんじゅうよん» چند است؟',
      options: [
        {
          id: 'o1',
          label: 'چهل‌وسه',
        },
        {
          id: 'o2',
          label: 'چهارده',
        },
        {
          id: 'o3',
          label: 'سی‌وچهار',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«چهل‌وسه»: این معنی «よんじゅうさん» است؛ در آن «よん» پیش از «じゅう» آمده و چهل می‌سازد.',
        o2: '«چهارده»: این معنی «じゅうよん» است؛ در آن «ده‌تا» نیست و فقط ده به چهار افزوده شده است.',
      },
      feedback: {
        f1Fa: 'عدد را به «چند ده‌تا» و «چند یکی» بخش کن.',
        f2HintFa: 'هر بخشِ ژاپنیِ عدد را جداگانه به فارسی بگو؛ چند ده‌تا و چند یکی شد؟',
        f3ExplainFa:
          'پاسخ: «سی‌وچهار». سه ده‌تا «さんじゅう» می‌شود و «よん» چهار را می‌افزاید. مثال دوم: «よんじゅうご» یعنی چهل‌وپنج.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-grammar-numbers-c2': {
      id: 'ex-stn-l02-21-grammar-numbers-c2',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-21-grammar-numbers:contrast',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'دربارهٔ محلِ کارِ خودت حرف می‌زنی: «شرکتِ من طبقهٔ هفتم است». کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'わたしの かいしゃは',
        },
        {
          id: 't1',
          ja: 'なな',
        },
        {
          id: 't2',
          ja: 'かいです',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'به فارسیِ جمله فکر کن: «شرکتِ من طبقهٔ هفتم است»؛ هر کاشی را جداگانه به فارسی ترجمه کن.',
        f2HintFa:
          'فارسیِ هر کاشی را با بخش‌های جملهٔ فارسی بسنج؛ کدام کاشی «شرکتِ من» و کدام کاشی «طبقهٔ هفتم» را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «わたしの かいしゃは ななかいです。» «なな» هفت و «かい» پسوندِ طبقه است؛ پیش از پسوندِ شمارش «なな» می‌آید، نه «しち». مثال دوم: «きゅうかい» یعنی طبقهٔ نهم.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-21-grammar-numbers-b1': {
      id: 'ex-stn-l02-21-grammar-numbers-b1',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-21-grammar-numbers:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'عددِ سی‌وهشت را با کاشی‌ها بساز؛ کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'さん',
        },
        {
          id: 't1',
          ja: 'じゅう',
        },
        {
          id: 't2',
          ja: 'はち',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'عددِ خواسته‌شده را به «چند ده‌تا» و «چند یکی» بخش کن؛ هر کاشی کدام بخش است؟',
        f2HintFa: 'هر کاشی را جداگانه به فارسی ترجمه کن و فارسیِ هر بخش را با دو بخشِ عددِ خواسته‌شده بسنج.',
        f3ExplainFa:
          'پاسخ: «さんじゅうはち». «さんじゅう» سی است و «はち» هشت را می‌افزاید. مثال دوم: «ごじゅういち» یعنی پنجاه‌ویک.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-counting-m1': {
      id: 'ex-stn-l02-22-vocab-counting-m1',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-counting:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژهٔ این جمله «دو نفر» را می‌رساند؟',
      promptJa: 'わたしの かぞくは ふたりです。',
      promptJaReading: 'watashi no kazoku wa futari desu',
      options: [
        {
          id: 'o1',
          label: 'かぞく',
        },
        {
          id: 'o2',
          label: 'わたし',
        },
        {
          id: 'o3',
          label: 'ふたり',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«かぞく»: این واژه «خانواده» است و موضوعِ جمله؛ تعدادِ اعضای آن را نمی‌گوید.',
        o2: '«わたし»: این واژه «من» است و خانواده را به گوینده وصل می‌کند؛ عدد نیست.',
      },
      feedback: {
        f1Fa: 'جمله را برای خودت بخوان و فارسیِ هر گزینه را جداگانه بگو.',
        f2HintFa: 'فارسیِ هر گزینه را جداگانه بگو و با معنای خواسته‌شده بسنج؛ کدام واژه همان معنا را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «ふたり». «ふたり» دو نفر است و برای شمارشِ آدم‌ها به‌کار می‌رود. مثال دوم: «わたしと ははの ふたりです。» یعنی «من و مادرم، دو نفر».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-counting-m2': {
      id: 'ex-stn-l02-22-vocab-counting-m2',
      type: 'gist-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-counting:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه «در مجموع» را می‌رساند؟',
      promptJa: 'かぞくは ぜんぶで ふたりです。',
      promptJaReading: 'kazoku wa zenbu de futari desu',
      options: [
        {
          id: 'o1',
          label: 'ぜんぶで',
        },
        {
          id: 'o2',
          label: 'ふたり',
        },
        {
          id: 'o3',
          label: 'かぞくは',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«ふたり»: این واژه «دو نفر» است و تعداد را می‌گوید؛ چیزی را جمع‌بندی نمی‌کند.',
        o3: '«かぞくは»: این واژه موضوعِ جمله است و دربارهٔ کلِ گروه و جمع‌بندیِ تعداد حرف نمی‌زند.',
      },
      feedback: {
        f1Fa: 'جمله را آرام بخوان و فارسیِ هر گزینه را جداگانه بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن؛ کدام‌یک با معنای خواسته‌شده یکی است؟',
        f3ExplainFa:
          'پاسخ: «ぜんぶで». «ぜんぶ» یعنی «همه» و «ぜんぶで» یعنی «در مجموع» و پیش از تعداد می‌آید. مثال دوم: «ラジさんの かぞくは ぜんぶで ふたりです。» یعنی «خانوادهٔ راج‌سان در مجموع دو نفر است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-counting-c1': {
      id: 'ex-stn-l02-22-vocab-counting-c1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-counting:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'در «わたしと つま» واژهٔ «と» چه کار می‌کند؟',
      options: [
        {
          id: 'o1',
          label: 'همه را می‌گوید',
        },
        {
          id: 'o2',
          label: 'دو اسم را به هم وصل می‌کند',
        },
        {
          id: 'o3',
          label: 'تعداد را می‌پرسد',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«همه را می‌گوید»: این کارِ «ぜんぶ» است؛ «と» میان دو اسم می‌نشیند و جمع‌بندیِ تعداد نمی‌کند.',
        o3: '«تعداد را می‌پرسد»: این کارِ «なんにん» است؛ «と» در این جمله دو اسمِ «わたし» و «つま» را کنار هم آورده و پرسش نیست.',
      },
      feedback: {
        f1Fa: 'عبارت «わたしと つま» را یک بار بلند بخوان و فارسیِ آن را برای خودت بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بخوان و با معنای عبارت بسنج؛ کدام‌یک با آن می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «دو اسم را به هم وصل می‌کند». «と» میان دو اسم می‌آید و آن‌ها را با هم می‌آورد. مثال دوم: «ちちと はは» یعنی «پدر و مادر».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-22-vocab-counting-b1': {
      id: 'ex-stn-l02-22-vocab-counting-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-22-vocab-counting:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'از کاشی‌ها جمله‌ای بساز که یعنی «خانواده‌ام دو نفر است: من و مادرم».',
      chunks: [
        {
          id: 't0',
          ja: 'かぞくは',
        },
        {
          id: 't1',
          ja: 'わたしと',
        },
        {
          id: 't2',
          ja: 'ははの',
        },
        {
          id: 't3',
          ja: 'ふたりです',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جمله دربارهٔ خانوادهٔ توست و می‌گوید آن خانواده از چه کسانی تشکیل شده است؛ هر کاشی را جداگانه به فارسی ترجمه کن.',
        f2HintFa:
          'فارسیِ هر کاشی را با بخش‌های جملهٔ فارسی بسنج؛ کدام کاشی موضوع است، کدام کاشی دو نفر را نام می‌برد و کدام کاشی تعداد را می‌گوید؟',
        f3ExplainFa:
          'پاسخ: «かぞくは わたしと ははの ふたりです。» «かぞくは» موضوع است، «と» دو اسم را وصل می‌کند و «の» آن‌ها را به «ふたり» می‌رساند. مثال دوم: «わたしと ちちの ふたりです。» یعنی «من و پدرم، دو نفر».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-23-expr-family-m1': {
      id: 'ex-stn-l02-23-expr-family-m1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-23-expr-family:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: '«ごかぞくは なんにんですか。» را با چه هدفی می‌پرسی؟',
      options: [
        {
          id: 'o1',
          label: 'پرسیدنِ نامِ اعضای خانواده',
        },
        {
          id: 'o2',
          label: 'پرسیدنِ شغلِ اعضای خانواده',
        },
        {
          id: 'o3',
          label: 'پرسیدنِ تعدادِ خانوادهٔ شنونده',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«پرسیدنِ نامِ اعضای خانواده»: برای پرسیدنِ هویت از «だれ» بهره می‌گیریم؛ این عبارت دربارهٔ تعداد است، نه نام.',
        o2: '«پرسیدنِ شغلِ اعضای خانواده»: شغل با «しごと» پرسیده می‌شود؛ در این عبارت هیچ واژه‌ای دربارهٔ کار نیست.',
      },
      feedback: {
        f1Fa: 'عبارت را دوباره بلند بخوان و هر واژهٔ آن را جداگانه به فارسی بگو.',
        f2HintFa:
          'هر گزینه را جداگانه بخوان و از خودت بپرس: برای پاسخِ این گزینه چه چیزی لازم است — یک عدد، یک نام یا یک شغل؟ سپس معنای واژه‌های عبارت را با آن بسنج.',
        f3ExplainFa:
          'پاسخ: «پرسیدنِ تعدادِ خانوادهٔ شنونده». «なんにん» یعنی «چند نفر» و کلِ عبارت تعدادِ خانوادهٔ شنونده را می‌پرسد. مثال دوم: «ラジさんの ごかぞくは なんにんですか。» یعنی «خانوادهٔ راج‌سان چند نفر است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-23-expr-family-c1': {
      id: 'ex-stn-l02-23-expr-family-c1',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-23-expr-family:collocation',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'می‌خواهی بدانی شخصِ روی عکس کیست. کدام پرسش را به‌کار می‌بری؟',
      options: [
        {
          id: 'o1',
          label: 'このひとは だれですか。',
        },
        {
          id: 'o2',
          label: 'ごかぞくは なんにんですか。',
        },
        {
          id: 'o3',
          label: 'おかあさんですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«ごかぞくは なんにんですか。»: این پرسش تعدادِ خانواده را می‌شمارد و دربارهٔ هویتِ یک شخص نیست.',
        o3: '«おかあさんですか。»: این یک پرسشِ بله‌وخیر دربارهٔ مادر است؛ پاسخِ آن «بله» یا «نه» است، نه نامِ شخص.',
      },
      feedback: {
        f1Fa: 'به خواستهٔ خودت نگاه کن: می‌خواهی بدانی چند نفر هستند یا این شخص کیست؟',
        f2HintFa: 'هر گزینه را به فارسی ترجمه کن؛ کدام‌یک پاسخش یک نام یا «مادر، برادر، …» است و کدام‌یک پاسخش یک عدد؟',
        f3ExplainFa:
          'پاسخ: «このひとは だれですか。» یعنی «این شخص کیست؟»؛ «だれ» هویت را می‌پرسد و «なんにん» تعداد را. مثال دوم: «そのひとは だれですか。» یعنی «آن شخص کیست؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-23-expr-family-b1': {
      id: 'ex-stn-l02-23-expr-family-b1',
      type: 'word-order',
      targetSkill: 'vocab',
      targetConcept: 'n5-lesson-02:stn-l02-23-expr-family:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جمله‌ای که «خانوادهٔ راج‌سان چند نفر است؟» را می‌گوید را با کاشی‌ها بساز.',
      chunks: [
        {
          id: 't0',
          ja: 'ラジさんの',
        },
        {
          id: 't1',
          ja: 'ごかぞくは',
        },
        {
          id: 't2',
          ja: 'なんにん',
        },
        {
          id: 't3',
          ja: 'ですか',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جملهٔ فارسی را یک بار برای خودت بخوان: دربارهٔ خانوادهٔ چه کسی است و چه چیزی دربارهٔ آن می‌پرسد؟',
        f2HintFa: 'هر کاشی را جداگانه به فارسی ترجمه کن و با بخش‌های جملهٔ فارسی بسنج؛ هر کاشی کدام بخش را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «ラジさんの ごかぞくは なんにんですか。» یعنی «خانوادهٔ راج‌سان چند نفر است؟»: «の» خانواده را به صاحبش وصل می‌کند و «は» موضوع را نشان می‌دهد. مثال دوم: «あんどうさんの ごかぞくは なんにんですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-grammar-counting-f2': {
      id: 'ex-stn-l02-24-grammar-counting-f2',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-24-grammar-counting:function',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'آندو پاسخ می‌دهد: «ぜんぶで 4 にんです。» در این پاسخ، «にん» چه کاری می‌کند؟',
      options: [
        {
          id: 'o1',
          label: 'تعدادِ آدم‌ها را می‌شمارد',
        },
        {
          id: 'o2',
          label: '«در مجموع» را می‌رساند',
        },
        {
          id: 'o3',
          label: 'پایانِ مؤدبانهٔ جمله است',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«در مجموع» را می‌رساند: این کارِ «ぜんぶで» است؛ در ترجمهٔ فارسیِ جمله «در مجموع» آمده است.',
        o3: 'پایانِ مؤدبانهٔ جمله است: این کارِ «です» است؛ «です» جمله را خبری و مؤدبانه می‌کند و چیزی را نمی‌شمارد.',
      },
      feedback: {
        f1Fa: 'جملهٔ ژاپنیِ آندو و ترجمهٔ فارسیِ آن را روبه‌رو بخوان؛ «4» در فارسی چه می‌شود؟',
        f2HintFa:
          'سه بخشِ دیگرِ جمله را جداگانه به فارسی بگو: «ぜんぶで»، «4» و «です». فارسیِ «にん» چه چیزی از ترجمهٔ کل می‌ماند؟',
        f3ExplainFa:
          'پاسخ: «تعدادِ آدم‌ها را می‌شمارد». «4 にん» یعنی «چهار نفر»: «4» چهار و «にん» نفر. مثال دوم: «2 にん» یعنی «دو نفر».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-grammar-counting-m1': {
      id: 'ex-stn-l02-24-grammar-counting-m1',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-24-grammar-counting:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کسی از خانواده‌اش می‌گوید: «かぞくは ぜんぶで ごにんです。» خانوادهٔ او در مجموع چند نفر است؟',
      options: [
        {
          id: 'o1',
          label: 'دو نفر',
        },
        {
          id: 'o2',
          label: 'پنج نفر',
        },
        {
          id: 'o3',
          label: 'چهار نفر',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«دو نفر»: این تعداد با «ふたり» گفته می‌شود؛ در این جمله «ご» پنج است.',
        o3: '«چهار نفر»: این تعداد با «よにん» گفته می‌شود؛ در این جمله «ご» آمده که پنج است.',
      },
      feedback: {
        f1Fa: 'عددِ ژاپنیِ درونِ جمله را پیدا کن و به فارسی بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بخوان و با عددی که در جمله خواندی بسنج؛ کدام‌یک با آن یکی است؟',
        f3ExplainFa:
          'پاسخ: «پنج نفر». «ご» پنج و «にん» نفر است: «ごにん» یعنی «پنج نفر». مثال دوم: «ぜんぶで さんにんです。» یعنی «در مجموع سه نفر است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-grammar-counting-m2': {
      id: 'ex-stn-l02-24-grammar-counting-m2',
      type: 'gist-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-24-grammar-counting:meaning',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'کدام واژه «هفت نفر» را می‌رساند؟',
      promptJa:
        'ラジさんの ごかぞくは ふたりです。あんどうさんの ごかぞくは よにんです。わたしの かぞくは ななにんです。',
      promptJaReading:
        'raji san no gokazoku wa futari desu. andou san no gokazoku wa yo nin desu. watashi no kazoku wa nana nin desu',
      options: [
        {
          id: 'o1',
          label: 'よにん',
        },
        {
          id: 'o2',
          label: 'ふたり',
        },
        {
          id: 'o3',
          label: 'ななにん',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«よにん»: این شکل «چهار نفر» است و در جملهٔ دوم آمده؛ عددِ خواسته‌شده هفت است.',
        o2: '«ふたり»: این واژه «دو نفر» است و در جملهٔ نخست آمده؛ برای دو نفر به‌کار می‌رود، نه هفت نفر.',
      },
      feedback: {
        f1Fa: 'هر جمله را جداگانه بخوان و تعدادِ هر گروه را به فارسی بگو.',
        f2HintFa: 'به عددِ خواسته‌شده فکر کن؛ در کدام جمله همین عدد آمده است و واژهٔ آن جمله کدام است؟',
        f3ExplainFa:
          'پاسخ: «ななにん». «なな» هفت است و «にん» پسوندِ شمارش آدم‌ها. مثال دوم: «きゅうにん» یعنی نه نفر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-grammar-counting-c2': {
      id: 'ex-stn-l02-24-grammar-counting-c2',
      type: 'response-select',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-24-grammar-counting:contrast',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'برای «سه نفر» کدام شکل درست است؟',
      options: [
        {
          id: 'o1',
          label: 'さんにん',
        },
        {
          id: 'o2',
          label: 'にんさん',
        },
        {
          id: 'o3',
          label: 'ごにん',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«にんさん»: ترتیب برعکس است؛ «にん» پسوند است و پس از عدد می‌آید، نه پیش از آن.',
        o3: '«ごにん»: این شکل «پنج نفر» است؛ عددِ خواسته‌شده سه است.',
      },
      feedback: {
        f1Fa: 'هر گزینه را جداگانه بلند بخوان و فارسیِ هر یک را برای خودت بگو.',
        f2HintFa: 'عددِ خواسته‌شده را در شمارشِ یک تا ده پیدا کن و ببین در کدام گزینه همین عدد آمده است.',
        f3ExplainFa: 'پاسخ: «さんにん». قاعده: «عدد + にん»؛ «さん» سه است. مثال دوم: «ごにん» یعنی پنج نفر.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-24-grammar-counting-b1': {
      id: 'ex-stn-l02-24-grammar-counting-b1',
      type: 'word-order',
      targetSkill: 'grammar',
      targetConcept: 'n5-lesson-02:stn-l02-24-grammar-counting:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'خانوادهٔ تو شش نفر است. با «ぜんぶで» پاسخ بده؛ کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'かぞくは',
        },
        {
          id: 't1',
          ja: 'ぜんぶで',
        },
        {
          id: 't2',
          ja: 'ろくにん',
        },
        {
          id: 't3',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'به فارسیِ جمله فکر کن: «خانواده‌ام در مجموع شش نفر است»؛ هر بخشش در ژاپنی چه می‌شود؟',
        f2HintFa: 'هر کاشی را جداگانه به فارسی ترجمه کن و فارسیِ هر یک را با بخش‌های جملهٔ فارسی بسنج.',
        f3ExplainFa:
          'پاسخ: «かぞくは ぜんぶで ろくにんです。» «かぞくは» موضوع، «ぜんぶで» «در مجموع» و «ろくにん» شش نفر است. مثال دوم: «かぞくは ぜんぶで よにんです。» یعنی «خانواده‌ام در مجموع چهار نفر است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p1': {
      id: 'ex-stn-l02-25-practice-p1',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جای خالی را پر کن. دربارهٔ پدرِ خودت حرف می‌زنی: «پدرِ من است».',
      promptJa: 'わたしの ＿＿ です。',
      promptJaReading: 'watashi no ____ desu',
      options: [
        {
          id: 'o1',
          label: 'あに',
        },
        {
          id: 'o2',
          label: 'ちち',
        },
        {
          id: 'o3',
          label: 'はは',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['わたしの', null, 'です。'],
      distractorRationaleFa: {
        o1: '«あに» یعنی «برادر بزرگ‌ترِ خودم»؛ این واژه هم دربارهٔ خانوادهٔ خودِ گوینده است، اما جمله دربارهٔ پدر است.',
        o3: '«はは» یعنی «مادرِ خودم»؛ این واژه هم دربارهٔ خانوادهٔ خودِ گوینده است، اما جمله دربارهٔ پدر است.',
      },
      feedback: {
        f1Fa: 'به فارسیِ جمله نگاه کن: دربارهٔ کدام عضو خانواده است و دربارهٔ خانوادهٔ خودِ توست یا خانوادهٔ دیگری؟',
        f2HintFa: 'هر یک را جدا بخوان و فارسی‌اش را بگو؛ کدام واژه با معنای فارسیِ جمله یکی است؟',
        f3ExplainFa: 'پاسخ: «ちち». «ちち» پدرِ خودِ گوینده است. مثال دوم: «わたしの つまです。» یعنی «همسرِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p2': {
      id: 'ex-stn-l02-25-practice-p2',
      type: 'meaning-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'همکارِ تو می‌گوید «かいしゃは おなじですね。» او چه می‌خواهد؟',
      options: [
        {
          id: 'o1',
          label: 'بپرسد که شرکتش کدام است',
        },
        {
          id: 'o2',
          label: 'بگوید که شرکتش یکسان نیست',
        },
        {
          id: 'o3',
          label: 'مطمئن شود که شرکت‌تان یکسان است',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«بپرسد که شرکتش کدام است»: این کارِ جملهٔ پرسشی با «ですか» است؛ در این جمله «か» نیامده و گوینده پاسخِ بله یا نه نمی‌خواهد.',
        o2: '«بگوید که شرکتش یکسان نیست»: این کارِ شکل منفی با «では ありません» است؛ جمله خبری است و چیزی را رد نمی‌کند.',
      },
      feedback: {
        f1Fa: 'جملهٔ ژاپنی را یک بار بلند بخوان و فارسیِ هر واژه را جداگانه بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بخوان و با معنای جملهٔ ژاپنی بسنج؛ کدام گزینه با آن می‌خواند؟',
        f3ExplainFa:
          'پاسخ: «مطمئن شود که شرکت‌تان یکسان است». «ね» در پایان جمله تأیید می‌گیرد. مثال دوم: «しごとは おなじですね。» یعنی «کار یکسان است، نه؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p3': {
      id: 'ex-stn-l02-25-practice-p3',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کیفِ راج‌سان را نشان می‌دهی: «کیفِ راج‌سان این است». کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'ラジさんの',
        },
        {
          id: 't1',
          ja: 'かばんは',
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
        f1Fa: 'جمله دربارهٔ کیفِ راج‌سان است و می‌گوید آن کیف کدام چیز است؛ هر کاشی را جداگانه به فارسی ترجمه کن.',
        f2HintFa:
          'هر کاشی را جداگانه به فارسی ترجمه کن؛ کدام بخش صاحبِ کیف را می‌گوید، کدام بخش خودِ کیف را و کدام بخش «این است» را می‌سازد؟',
        f3ExplainFa:
          'پاسخ: «ラジさんの かばんは これです。» «ラジさんの» صاحبِ کیف، «かばんは» خودِ کیف به‌عنوان موضوع و «これです» «این است». مثال دوم: «これは わたしの かさです。» یعنی «این چترِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p4': {
      id: 'ex-stn-l02-25-practice-p4',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'میزبانت در را باز می‌کند و می‌گوید «どうぞ はいってください。» تو هنگام وارد شدن چه می‌گویی؟',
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
          label: 'ごめんください。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«いただきます»: این عبارت را پیش از خوردن یا گرفتن چیزی می‌گویند، نه هنگام وارد شدن به خانهٔ کسی.',
        o3: '«ごめんください»: این عبارت را هنگام رسیدن و در زدن می‌گویند، پیش از آن که در باز شود؛ حالا در باز شده است.',
      },
      feedback: {
        f1Fa: 'به لحظه‌ای نگاه کن که در آن هستی: در باز شده و تو یک قدم مانده به داخل ایستاده‌ای.',
        f2HintFa: 'هر یک را جدا بخوان و فارسی‌اش را بگو؛ کدام جمله برای همین لحظه ساخته شده است؟',
        f3ExplainFa:
          'پاسخ: «おじゃまします。» این عبارت را هنگام وارد شدن به خانهٔ کسی می‌گویند. مثال دوم: میزبان می‌گوید «どうぞ はいってください。» و مهمان «おじゃまします。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p5': {
      id: 'ex-stn-l02-25-practice-p5',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'جای خالی را پر کن. می‌خواهی بپرسی: «آن شخص کیست؟»',
      promptJa: 'あのひとは ＿＿ ですか。',
      promptJaReading: 'ano hito wa ____ desu ka',
      options: [
        {
          id: 'o1',
          label: 'これ',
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
      correctOptionId: 'o2',
      clozeTokens: ['あのひとは', null, 'ですか。'],
      distractorRationaleFa: {
        o1: '«これ»: این واژهٔ اشاره‌ای «این» است و پرسش نمی‌سازد؛ به چیزِ نزدیک گوینده اشاره می‌کند.',
        o3: '«どれ»: این واژه برای انتخاب میان چیزهاست، نه پرسش از هویت یک شخص.',
      },
      feedback: {
        f1Fa: 'به نوع پرسش فکر کن: پرسشِ «چه کسی» با کدام واژهٔ پرسشی ساخته می‌شود؟',
        f2HintFa: 'واژه‌های پرسشیِ این درس را جدا صدا بزن: یکی برای آدم‌ها و یکی برای چیزها؛ کدام واژه برای آدم‌هاست؟',
        f3ExplainFa:
          'پاسخ: «だれ». «あのひとは だれですか。» یعنی «آن شخص کیست؟»؛ «だれ» دربارهٔ هویت آدم می‌پرسد و «あの» به شخصِ دور اشاره می‌کند. مثال دوم: «このひとは だれですか。» یعنی «این شخص کیست؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p6': {
      id: 'ex-stn-l02-25-practice-p6',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa:
        'همکارِ تو می‌پرسد شرکت چند نفر دارد و تو با «در مجموع» پاسخ می‌دهی: «آدم‌های شرکت در مجموع سی‌ودو نفر هستند». کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'かいしゃの ひとは',
        },
        {
          id: 't1',
          ja: 'ぜんぶで さんじゅうにん',
        },
        {
          id: 't2',
          ja: 'です',
        },
      ],
      correctOrder: ['t0', 't1', 't2'],
      feedback: {
        f1Fa: 'جمله دربارهٔ آدم‌های شرکت است و تعدادِ آن‌ها را در مجموع می‌گوید؛ هر بخش را در کاشی‌ها پیدا کن.',
        f2HintFa:
          'هر کاشی را جداگانه به فارسی ترجمه کن؛ کدام کاشی «در مجموع» و تعداد را می‌گوید و کدام کاشی جمله را خبری می‌کند؟',
        f3ExplainFa:
          'پاسخ: «かいしゃの ひとは ぜんぶで さんじゅうにんです。» «かいしゃの ひとは» آدم‌های شرکت، «ぜんぶで» در مجموع و «さんじゅうにん» سی‌ودو نفر است. مثال دوم: «かぞくは ぜんぶで ろくにんです。» یعنی «خانواده در مجموع شش نفر است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p7': {
      id: 'ex-stn-l02-25-practice-p7',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'میزبان چای می‌آورد و می‌گوید «おちゃです。どうぞ。» تو پیش از خوردن چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'どうぞ。',
        },
        {
          id: 'o2',
          label: 'いいえ。',
        },
        {
          id: 'o3',
          label: 'いただきます。',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«どうぞ»: این را میزبان برای تعارف می‌گوید؛ مهمان در پاسخِ تعارف آن را تکرار نمی‌کند.',
        o2: '«いいえ»: این پاسخِ «نه، قربان» است و دربارهٔ خوردن چیزی نیست؛ سپاس و قبولیِ پیش از خوردن را نمی‌گوید.',
      },
      feedback: {
        f1Fa: 'تو مهمان هستی و میزبان چیزی به تو داده است؛ کدام عبارت را در همان لحظه به زبان می‌آوری؟',
        f2HintFa:
          'هر یک را جدا بخوان و فارسی‌اش را بگو؛ کدام عبارت را مهمان در همان لحظه‌ای که چیزی به او داده شده به زبان می‌آورد؟',
        f3ExplainFa:
          'پاسخ: «いただきます。» این عبارت را پیش از خوردن یا گرفتن چیزی می‌گویند. مثال دوم: «ありがとうございます。いただきます。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p8': {
      id: 'ex-stn-l02-25-practice-p8',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa:
        'همکارِ تو به عکس نگاه می‌کند و می‌پرسد: «این شخص کیست؟» تو پاسخ می‌دهی: «برادر بزرگ‌ترِ من است». پرسش و پاسخ را با کاشی‌ها بچین.',
      chunks: [
        {
          id: 't0',
          ja: 'このひとは',
        },
        {
          id: 't1',
          ja: 'だれですか',
        },
        {
          id: 't2',
          ja: 'わたしの',
        },
        {
          id: 't3',
          ja: 'あにです',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'دو جمله داری: یک پرسش و یک پاسخ؛ فارسیِ هر جمله را جداگانه به ژاپنی بگو.',
        f2HintFa:
          'هر کاشی را جداگانه به فارسی ترجمه کن و با بخش‌های پرسش و پاسخِ فارسی بسنج؛ کدام کاشی به «کیست» و کدام به «برادر بزرگ‌ترِ من» می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «このひとは だれですか。わたしの あにです。» «だれ» «چه کسی» را می‌پرسد و «あに» برادر بزرگ‌ترِ خودِ گوینده است؛ برای خانوادهٔ خودت شکل ساده می‌آید. مثال دوم: «このひとは だれですか。ラジさんのおにいさんです。» یعنی «این شخص کیست؟ برادر بزرگ‌ترِ راج‌سان است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p9': {
      id: 'ex-stn-l02-25-practice-p9',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'جای خالی را پر کن. در گفتار می‌خواهی بگویی: «این شخص برادر کوچک‌ترِ من نیست».',
      promptJa: 'このひとは わたしの おとうと ＿＿',
      promptJaReading: 'kono hito wa watashi no otouto ____',
      options: [
        {
          id: 'o1',
          label: 'じゃ ありません。',
        },
        {
          id: 'o2',
          label: 'です。',
        },
        {
          id: 'o3',
          label: 'ですか。',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: ['このひとは', 'わたしの', 'おとうと', null],
      distractorRationaleFa: {
        o2: '«です»: این شکل خبریِ مثبت است و «نیست» را نمی‌گوید.',
        o3: '«ですか»: این شکل پرسشی است و چیزی را رد نمی‌کند.',
      },
      feedback: {
        f1Fa: 'جمله‌ای که می‌خواهی بگویی منفی است؛ به شکل منفی که در این درس آمده فکر کن.',
        f2HintFa: 'هر گزینه را جداگانه امتحان کن و جمله را بلند بخوان؛ کدام‌یک «این شخص … نیست» را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «じゃ ありません». در گفتار «じゃ» جای «では» را می‌گیرد: «じゃ ありません» یعنی «نیست». مثال دوم: «それは わたしの しごとじゃ ありません。» یعنی «آن کارِ من نیست».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p10': {
      id: 'ex-stn-l02-25-practice-p10',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: '«よんじゅうななにん» یعنی چند نفر؟',
      options: [
        {
          id: 'o1',
          label: 'چهل‌وسه نفر',
        },
        {
          id: 'o2',
          label: 'چهل‌وهفت نفر',
        },
        {
          id: 'o3',
          label: 'هفتاد‌وچهار نفر',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«چهل‌وسه نفر»: این معنی «よんじゅうさんにん» است؛ عددِ پایانی آن سه است، نه هفت.',
        o3: '«هفتاد‌وچهار نفر»: این معنی «ななじゅうよんにん» است؛ در آن عددِ پیش از «じゅう» هفت است.',
      },
      feedback: {
        f1Fa: 'عددِ ژاپنی را به بخشِ ده‌تاها و بخشِ یک‌ها تقسیم کن.',
        f2HintFa: 'هر بخشِ عدد را جداگانه به فارسی بگو و سپس دو بخش را کنار هم بگذار.',
        f3ExplainFa:
          'پاسخ: «چهل‌وهفت نفر». «よんじゅう» چهل، «なな» هفت و «にん» نفر است. مثال دوم: «きゅうじゅう» یعنی نود.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p11': {
      id: 'ex-stn-l02-25-practice-p11',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa:
        'جملهٔ ژاپنیِ نمایش‌داده‌شده را به یک پرسش تبدیل کن؛ یعنی بپرس: «خانوادهٔ آندو‌سان چند نفر است». کاشی‌ها را مرتب کن.',
      promptJa: 'あんどうさんの ごかぞくは よにんです。',
      promptJaReading: 'andou san no gokazoku wa yo nin desu',
      chunks: [
        {
          id: 't0',
          ja: 'あんどうさんの',
        },
        {
          id: 't1',
          ja: 'ごかぞくは',
        },
        {
          id: 't2',
          ja: 'なんにん',
        },
        {
          id: 't3',
          ja: 'ですか',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'جملهٔ نمایش‌داده‌شده یک خبر است؛ هر کاشی را جداگانه به فارسی ترجمه کن و با بخش‌های پرسشِ فارسی بسنج.',
        f2HintFa: 'به دو بخشِ پرسش فکر کن: «چند نفر» و «است؟»؛ فارسیِ هر کاشی را با این دو بسنج.',
        f3ExplainFa:
          'پاسخ: «あんどうさんの ごかぞくは なんにんですか。» «なんにん» «چند نفر» را می‌پرسد و «ですか» جمله را پرسش می‌کند. مثال دوم: «ラジさんの ごかぞくは なんにんですか。» یعنی «خانوادهٔ راج‌سان چند نفر است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-25-practice-p12': {
      id: 'ex-stn-l02-25-practice-p12',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-25-practice:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'خانوادهٔ تو هفت نفر است. برای جمع‌بندی چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'ぜんぶで ななにんでは ありません。',
        },
        {
          id: 'o2',
          label: 'ぜんぶで しちにんです。',
        },
        {
          id: 'o3',
          label: 'ぜんぶで ななにんです。',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«ぜんぶで ななにんでは ありません。»: این جمله منفی است و می‌گوید تعداد هفت نفر نیست؛ تو گزارش می‌دهی که هفت نفر است.',
        o2: '«ぜんぶで しちにんです。»: «しち» خوانشِ «هفت» در نام ماه‌هاست؛ پیش از پسوندِ شمارش «なな» می‌آید.',
      },
      feedback: {
        f1Fa: 'به خوانشِ «هفت» پیش از پسوندِ شمارش فکر کن؛ برای این عدد دو خوانش داری.',
        f2HintFa: 'جمله گزارشِ تعداد است یا پرسش، مثبت است یا منفی؟ کلِ هر گزینه را با آن بسنج.',
        f3ExplainFa:
          'پاسخ: «ぜんぶで ななにんです。» «ぜんぶで» یعنی «در مجموع» و «ななにん» هفت نفر است. مثال دوم: «ぜんぶで よにんです。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-26-transfer-r1b': {
      id: 'ex-stn-l02-26-transfer-r1b',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-26-transfer:pattern',
      assessesConcepts: [],
      difficulty: 1,
      promptFa: 'جمله را بخوان و واژهٔ «چند نفر» را نشان بده.',
      promptJa: 'ラジさんの ごかぞくは なんにんですか。',
      promptJaReading: 'raji san no gokazoku wa nannin desu ka',
      options: [
        {
          id: 'o1',
          label: 'ごかぞく',
        },
        {
          id: 'o2',
          label: 'ラジさんの',
        },
        {
          id: 'o3',
          label: 'なんにん',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«ごかぞく»: این واژه «خانواده» است با پیشوندِ محترمانهٔ «ご»؛ موضوعِ جمله است و تعداد را نمی‌پرسد.',
        o2: '«ラジさんの»: این نامِ شخص و صاحبِ خانواده است؛ پرسشِ تعداد با آن ساخته نمی‌شود.',
      },
      feedback: {
        f1Fa: 'جمله را یک بار بلند بخوان و هر واژه را جداگانه به فارسی ترجمه کن.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و با معنای خواسته‌شده بسنج؛ کدام‌یک همان معنا را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «なんにん». بخشِ پرسشیِ آن «چند» می‌پرسد و «にん» یعنی «نفر». مثال دوم: «ごかぞくは なんにんですか。» یعنی «خانوادهٔ شما چند نفر است؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-26-transfer-b1': {
      id: 'ex-stn-l02-26-transfer-b1',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-26-transfer:build',
      assessesConcepts: [],
      difficulty: 1,
      promptFa:
        'در شرکت، همکارِ تو می‌پرسد شرکتِ شما در طبقهٔ چندم است و تو پاسخ می‌دهی: «شرکت ما طبقهٔ چهلم است». کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'かいしゃは',
        },
        {
          id: 't1',
          ja: 'よん',
        },
        {
          id: 't2',
          ja: 'じゅう',
        },
        {
          id: 't3',
          ja: 'かいです',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'به فارسیِ جمله فکر کن: «شرکت ما طبقهٔ چهلم است»؛ هر بخشش در ژاپنی چه می‌شود؟',
        f2HintFa: 'هر کاشی را جداگانه به فارسی ترجمه کن و با بخش‌های جملهٔ فارسی بسنج؛ «چهلم» در ژاپنی چه می‌شود؟',
        f3ExplainFa:
          'پاسخ: «かいしゃは よんじゅうかいです。» یعنی «شرکت ما طبقهٔ چهلم است»: «よんじゅう» چهل است و «かい» پسوندِ طبقه. مثال دوم: «かいしゃは ななかいです。» یعنی «شرکت طبقهٔ هفتم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-26-transfer-b2': {
      id: 'ex-stn-l02-26-transfer-b2',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-26-transfer:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'جای خالی را پر کن. همکارِ تو می‌پرسد خانوادهٔ تو در مجموع چند نفر است و تو پاسخ می‌دهی: «در مجموع دو نفر است».',
      promptJa: '＿＿ ふたりです。',
      promptJaReading: '____ futari desu',
      options: [
        {
          id: 'o1',
          label: 'ぜんぶで',
        },
        {
          id: 'o2',
          label: 'わたしと ちちの',
        },
        {
          id: 'o3',
          label: 'かぞくは',
        },
      ],
      correctOptionId: 'o1',
      clozeTokens: [null, 'ふたりです。'],
      distractorRationaleFa: {
        o2: '«わたしと ちちの»: این عبارت دو نفر را نام می‌برد («من و پدرم»)؛ «در مجموع» را نمی‌گوید.',
        o3: '«かぞくは»: این واژه «خانواده» را موضوع می‌کند و «در مجموع» را نمی‌گوید.',
      },
      feedback: {
        f1Fa: 'هر عبارت را جداگانه به فارسی ترجمه کن؛ کدام ترجمه با «در مجموع» شروع می‌شود؟',
        f2HintFa:
          'هر عبارت را جداگانه امتحان کن و جمله را بلند بخوان؛ کدام‌یک جمله را به یک جمع‌بندیِ تعداد تبدیل می‌کند؟',
        f3ExplainFa:
          'پاسخ: «ぜんぶで ふたりです。» «ぜんぶで» یعنی «در مجموع» و «ふたり» دو نفر است. مثال دوم: «ぜんぶで さんにんです。» یعنی «در مجموع سه نفر است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-26-transfer-q1': {
      id: 'ex-stn-l02-26-transfer-q1',
      type: 'response-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-26-transfer:build',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'حالا از آندو دربارهٔ تعداد خانوادهٔ او بپرس. چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'あんどうさんの ごかぞくは ふたりですか。',
        },
        {
          id: 'o2',
          label: 'あんどうさんの ごかぞくは なんにんですか。',
        },
        {
          id: 'o3',
          label: 'あんどうさんの ごかぞくは なんにんですね。',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«あんどうさんの ごかぞくは ふたりですか。»: این پرسشِ بله‌وخیر دربارهٔ «دو نفر» است؛ «چند نفر» را نمی‌پرسد.',
        o3: '«あんどうさんの ごかぞくは なんにんですね。»: «ね» تأیید می‌گیرد؛ تو تعداد را نمی‌دانی و با «か» می‌پرسی.',
      },
      feedback: {
        f1Fa: 'خواستهٔ خودت را یک بار دیگر بخوان: تعداد را نمی‌دانی و می‌خواهی آن را بپرسی.',
        f2HintFa: 'هر یک را جداگانه به فارسی ترجمه کن؛ کدام‌یک «چند نفر» را می‌پرسد و کدام فقط گمان می‌کند؟',
        f3ExplainFa:
          'پاسخ: «あんどうさんの ごかぞくは なんにんですか。» پرسش از تعداد با «なんにん» و «ですか» ساخته می‌شود. مثال دوم: «ラジさんの ごかぞくは なんにんですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-review-g1': {
      id: 'ex-stn-l02-opt-review-g1',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کدام گزینه واژهٔ «مجله» در این جمله است؟',
      promptJa: 'これは わたしの ざっしです。',
      promptJaReading: 'kore wa watashi no zasshi desu',
      options: [
        {
          id: 'o1',
          label: 'ざっし',
        },
        {
          id: 'o2',
          label: 'わたし',
        },
        {
          id: 'o3',
          label: 'これ',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«わたし»: این واژه «من» است و صاحبِ چیزِ نام‌برده را می‌گوید، نه خودِ آن چیز.',
        o3: '«これ»: این واژهٔ اشاره‌ای «این» است و چیزی را نام نمی‌برد.',
      },
      feedback: {
        f1Fa: 'جمله چیزی را به گوینده نسبت می‌دهد؛ خودِ آن چیز با یک اسم نام برده می‌شود.',
        f2HintFa: 'واژه‌ها را جداگانه به فارسی ترجمه کن؛ کدام‌یک نامِ یک چیزِ چاپیِ دوره‌ای است؟',
        f3ExplainFa: 'پاسخ: «ざっし». «ざっし» یعنی مجله. مثال دوم: «これは しんぶんです。» یعنی «این روزنامه است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-review-g2': {
      id: 'ex-stn-l02-opt-review-g2',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کدام واژه در این جمله معنای «درست است، نه؟» را می‌دهد؟',
      promptJa: 'おかあさんは きれいですね。',
      promptJaReading: 'okaasan wa kiree desu ne',
      options: [
        {
          id: 'o1',
          label: 'です',
        },
        {
          id: 'o2',
          label: 'ね',
        },
        {
          id: 'o3',
          label: 'は',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«です»: این واژه پایانِ مؤدبانهٔ جمله است و به صفت می‌چسبد؛ از شنونده پاسخ نمی‌خواهد.',
        o3: '«は»: این نشانهٔ موضوع، موضوعِ جمله را نشان می‌دهد و پس از آن صفت آمده است؛ تأیید نمی‌گیرد.',
      },
      feedback: {
        f1Fa: 'جمله را یک بار برای خودت بخوان و فارسیِ هر گزینه را جداگانه بگو.',
        f2HintFa:
          'اگر شنونده بخواهد به این جمله پاسخ بدهد، با «بله» جواب می‌دهد یا یک اسم می‌گوید؟ هر گزینه را با آن بسنج.',
        f3ExplainFa:
          'پاسخ: «ね». «ね» در پایانِ جمله تأیید می‌گیرد: «おかあさんは きれいですね。» یعنی «مادر زیباست، نه؟» و پاسخِ آن «بله» است. مثال دوم: «かいしゃは おなじですね。» یعنی «شرکت یکسان است، نه؟»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-review-g3': {
      id: 'ex-stn-l02-opt-review-g3',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-review:item',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'جای خالی را پر کن. می‌خواهی بپرسی: «آن شخص برادر بزرگ‌ترِ شماست؟»',
      promptJa: 'あのひとは ＿＿ ですか。',
      promptJaReading: 'ano hito wa ____ desu ka',
      options: [
        {
          id: 'o1',
          label: 'あに',
        },
        {
          id: 'o2',
          label: 'おかあさん',
        },
        {
          id: 'o3',
          label: 'おにいさん',
        },
      ],
      correctOptionId: 'o3',
      clozeTokens: ['あのひとは', null, 'ですか。'],
      distractorRationaleFa: {
        o1: '«あに»: این واژه برادر بزرگ‌ترِ خودِ گوینده است؛ اینجا از خانوادهٔ شخص دیگر می‌پرسی و شکل مؤدبانه لازم است.',
        o2: '«おかあさん»: این واژه «مادرِ شخص دیگر» است و دربارهٔ برادر نیست.',
      },
      feedback: {
        f1Fa: 'به این فکر کن که پرسش دربارهٔ خانوادهٔ خودِ توست یا خانوادهٔ شخص دیگر.',
        f2HintFa: 'جمله دربارهٔ خانوادهٔ کسی غیر از خودت است؛ کدام واژه برای پسرِ بزرگ‌تر او مناسب است؟',
        f3ExplainFa:
          'پاسخ: «おにいさん». برای برادر بزرگ‌ترِ شخص دیگر «おにいさん» می‌آید. مثال دوم: «このひとは おにいさんですか。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-review-i1': {
      id: 'ex-stn-l02-opt-review-i1',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-review:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'جمله را بخوان و واژهٔ «همسرِ خودم» را نشان بده.',
      promptJa: 'このひとは わたしの つまです。',
      promptJaReading: 'kono hito wa watashi no tsuma desu',
      options: [
        {
          id: 'o1',
          label: 'つま',
        },
        {
          id: 'o2',
          label: 'このひと',
        },
        {
          id: 'o3',
          label: 'わたしの',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«このひと»: این عبارت «این شخص» است و عضوِ خانواده را نام نمی‌برد.',
        o3: '«わたしの»: این عبارت «مالِ من» را می‌گوید و عضوِ خانواده را نام نمی‌برد.',
      },
      feedback: {
        f1Fa: 'به این فکر کن که جمله دربارهٔ خانوادهٔ خودِ گوینده است یا خانوادهٔ کس دیگری.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی ترجمه کن و با معنای خواسته‌شده بسنج؛ کدام‌یک همان است؟',
        f3ExplainFa:
          'پاسخ: «つま». «つま» همسرِ زنِ خودِ گوینده است. مثال دوم: «わたしの あにです。» یعنی «برادر بزرگ‌ترم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-review-i2': {
      id: 'ex-stn-l02-opt-review-i2',
      type: 'cloze',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-review:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'جای خالی را پر کن. کسی می‌پرسد «این آب مالِ کیست؟» و تو پاسخ می‌دهی: «این آبِ من است».',
      promptJa: 'これは ＿＿ みずです。',
      promptJaReading: 'kore wa ____ mizu desu',
      options: [
        {
          id: 'o1',
          label: 'それ',
        },
        {
          id: 'o2',
          label: 'わたしの',
        },
        {
          id: 'o3',
          label: 'わたしは',
        },
      ],
      correctOptionId: 'o2',
      clozeTokens: ['これは', null, 'みずです。'],
      distractorRationaleFa: {
        o1: '«それ»: این واژهٔ اشاره‌ای «آن» است و صاحبِ آب را نمی‌گوید.',
        o3: '«わたしは»: «は» نشانهٔ موضوع است و مالکیت را نمی‌گوید؛ پس از آن نمی‌تواند مستقیماً «みず» بیاید.',
      },
      feedback: {
        f1Fa: 'به پرسش نگاه کن: از مالک پرسیده شده. پاسخ چه چیزی را می‌گوید؟',
        f2HintFa:
          'هر گزینه را جداگانه امتحان کن و جمله را بلند بخوان؛ کدام‌یک به پرسشِ «این آب مالِ کیست؟» پاسخ می‌دهد؟',
        f3ExplainFa:
          'پاسخ: «わたしの». «わたしの» یعنی «مالِ من» و با «の» به اسمِ بعدی وصل می‌شود. مثال دوم: «それは わたしの ジュースです。» یعنی «آن آب‌میوه مالِ من است».',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-review-i3': {
      id: 'ex-stn-l02-opt-review-i3',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-review:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa:
        'همکارِ تو از مدارک حرف می‌زند؛ تو با تأییدگیری می‌گویی: «این مدارکِ راج‌سان است، نه؟» کاشی‌ها را مرتب کن.',
      chunks: [
        {
          id: 't0',
          ja: 'これは',
        },
        {
          id: 't1',
          ja: 'ラジさんの',
        },
        {
          id: 't2',
          ja: 'しりょう',
        },
        {
          id: 't3',
          ja: 'ですね',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'به فارسیِ جمله فکر کن: «این مدارکِ راج‌سان است، نه؟»؛ هر کاشی را جداگانه به فارسی ترجمه کن و با آن بسنج.',
        f2HintFa: 'هر کاشی را جداگانه به فارسی بگو؛ کدام کاشی «است، نه؟» را می‌رساند؟',
        f3ExplainFa:
          'پاسخ: «これは ラジさんの しりょうですね。» «の» صاحبِ مدارک را به مدارک وصل می‌کند و «ね» تأیید می‌گیرد. مثال دوم: «かいしゃは おなじですね。»',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-review-i4': {
      id: 'ex-stn-l02-opt-review-i4',
      type: 'word-order',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-review:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'چهار واحدِ عدد را از کوچک به بزرگ با کاشی‌ها بچین: ده، صد، هزار، ده‌هزار.',
      chunks: [
        {
          id: 't0',
          ja: 'じゅう',
        },
        {
          id: 't1',
          ja: 'ひゃく',
        },
        {
          id: 't2',
          ja: 'せん',
        },
        {
          id: 't3',
          ja: 'まん',
        },
      ],
      correctOrder: ['t0', 't1', 't2', 't3'],
      feedback: {
        f1Fa: 'این چهار واژه واحدهای عدد هستند و هر یک اندازهٔ متفاوتی دارند؛ هر یک را جدا بلند بخوان.',
        f2HintFa: 'هر کاشی را جداگانه بلند بخوان و فارسیِ آن را بگو؛ سپس اندازهٔ چهار واحد را با هم بسنج.',
        f3ExplainFa: 'پاسخ: «じゅう、ひゃく、せん、まん». «じゅう» ده، «ひゃく» صد، «せん» هزار و «まん» ده‌هزار است.',
      },
      assessmentRole: 'practice',
    },
    'ex-stn-l02-opt-review-i5': {
      id: 'ex-stn-l02-opt-review-i5',
      type: 'gist-select',
      targetSkill: 'listening',
      targetConcept: 'n5-lesson-02:stn-l02-opt-review:item',
      assessesConcepts: [],
      difficulty: 3,
      promptFa: 'کدام گزینه واژهٔ «برادر کوچک‌ترِ خودم» در این جمله‌ها است؟',
      promptJa: 'このひとは わたしの おとうとです。そのひとは ラジさんのおにいさんです。あのひとは わたしの あにです。',
      promptJaReading:
        'kono hito wa watashi no otouto desu. sono hito wa raji san no oniisan desu. ano hito wa watashi no ani desu',
      options: [
        {
          id: 'o1',
          label: 'おにいさん',
        },
        {
          id: 'o2',
          label: 'あに',
        },
        {
          id: 'o3',
          label: 'おとうと',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«おにいさん»: این واژه برادر بزرگ‌ترِ شخص دیگر است؛ در جملهٔ دوم آمده و نه برادر کوچک‌تر است و نه از خانوادهٔ خودِ گوینده.',
        o2: '«あに»: این واژه برادر بزرگ‌ترِ خودِ گوینده است؛ در جملهٔ سوم آمده و عضوِ بزرگ‌تر را می‌گوید، نه کوچک‌تر را.',
      },
      feedback: {
        f1Fa: 'خودت را جای گوینده بگذار؛ در هر جمله گوینده دربارهٔ خانوادهٔ خودش حرف می‌زند یا خانوادهٔ کس دیگر؟',
        f2HintFa:
          'به دو چیز توجه کن: این عضو از خانوادهٔ خودِ گوینده است یا خانوادهٔ کس دیگر، و از او بزرگ‌تر است یا کوچک‌تر؛ سپس واژهٔ هر جمله را جداگانه ترجمه کن.',
        f3ExplainFa:
          'پاسخ: «おとうと». «おとうと» برادر کوچک‌ترِ خودِ گوینده است. مثال دوم: «わたしの あにです。» یعنی «برادر بزرگ‌ترم است».',
      },
      assessmentRole: 'practice',
    },
    'ex-l02r-exit-01': {
      id: 'ex-l02r-exit-01',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-futari',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'این جمله چه می‌گوید؟',
      promptJa: 'ちちと ははの ふたりです。',
      options: [
        {
          id: 'o1',
          label: 'پدر، مادر و من: سه نفر',
        },
        {
          id: 'o2',
          label: 'پدر و مادر، دو نفر',
        },
        {
          id: 'o3',
          label: 'پدر، مادر و دو نفرِ دیگر',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«پدر، مادر و من: سه نفر»: این جمله «من» را هم می‌شمارد؛ اما «ふたり» کلِ تعداد است و جمله تنها پدر و مادر را نام می‌برد.',
        o3: '«پدر، مادر و دو نفرِ دیگر»: این تفسیر «ふたり» را «دو نفرِ دیگر» گرفته، اما «ふたり» کلِ تعداد را می‌گوید.',
      },
      feedback: {
        f1Fa: 'جملهٔ ژاپنی را دوباره بخوان و هر واژه را جداگانه به فارسی بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بخوان و با ترجمهٔ خودت از جمله بسنج؛ کدام‌یک با آن یکی است؟',
        f3ExplainFa:
          'پاسخ «پدر و مادر، دو نفر» است. قاعده: «と» دو اسم را وصل می‌کند و «ふたり» دو نفر است. مثال: «わたしと あにの ふたりです。» یعنی «من و برادر بزرگ‌ترم، دو نفر».',
      },
      assessmentRole: 'mastery_M1',
    },
    'ex-l02r-exit-02': {
      id: 'ex-l02r-exit-02',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-oniisan',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'این جمله چه می‌گوید؟',
      promptJa: 'このひとは ラジさんのおにいさんですか。',
      options: [
        {
          id: 'o1',
          label: 'این شخص برادر کوچک‌ترِ راج‌سان است؟',
        },
        {
          id: 'o2',
          label: 'این شخص پدرِ راج‌سان است؟',
        },
        {
          id: 'o3',
          label: 'این شخص برادر بزرگ‌ترِ راج‌سان است؟',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«این شخص برادر کوچک‌ترِ راج‌سان است؟»: برادر کوچک‌ترِ شخص دیگر «おとうとさん» است؛ در این جمله «おにいさん» آمده که پسرِ بزرگِ خانواده را می‌گوید.',
        o2: '«این شخص پدرِ راج‌سان است؟»: این جمله دربارهٔ پدر نیست؛ واژهٔ خانوادهٔ درونِ آن پسرِ بزرگِ خانواده را می‌گوید.',
      },
      feedback: {
        f1Fa: 'برای پسرانِ یک خانواده دو واژه داریم: یکی برای پسرِ بزرگ و یکی برای پسرِ کوچک. واژهٔ خانواده در این جمله کدام است؟',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بخوان و با واژهٔ خانوادهٔ جمله بسنج؛ کدام‌یک با آن یکی است؟',
        f3ExplainFa:
          'پاسخ «این شخص برادر بزرگ‌ترِ راج‌سان است؟» است. قاعده: «おにいさん» برای پسرِ بزرگِ خانوادهٔ دیگران و «おとうとさん» برای پسرِ کوچکِ آن است. مثال: «このひとは おとうとさんですか。» یعنی «این شخص برادر کوچک‌ترِ شماست؟»',
      },
      assessmentRole: 'mastery_M1',
    },
    'ex-l02r-exit-03': {
      id: 'ex-l02r-exit-03',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-shiryou',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'به چیزی که برای کارِ فردا لازم داری اشاره می‌کنی. جای خالی را پر کن: «これは あしたの ＿＿ です。»',
      promptJa: 'これは あしたの ＿＿ です。',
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
          label: 'みず',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«かばん»: «かばん» یعنی «کیف»؛ کیف وسیلهٔ حملِ چیزهاست، نه چیزی که برای کار لازم داری.',
        o3: '«みず»: «みず» یعنی «آب»؛ آب نوشیدنی است و چیزِ لازم برای کار نیست.',
      },
      feedback: {
        f1Fa: 'جمله را یک بار بلند بخوان و فارسیِ هر بخش را جداگانه بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بگو؛ کدام‌یک چیزی است که برای کارِ فردا به آن نیاز داری؟',
        f3ExplainFa:
          'پاسخ «しりょう» است. قاعده: «しりょう» یعنی مدارک. مثال: «これは しりょうです。» یعنی «این مدارک است».',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02r-exit-04': {
      id: 'ex-l02r-exit-04',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-kasa',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'همکارِ تو به چتری که نزدیک اوست اشاره می‌کند و می‌پرسد مالِ کیست. تو می‌گویی: «それは わたしの ＿＿ です。» جای خالی را پر کن.',
      promptJa: 'それは わたしの ＿＿ です。',
      options: [
        {
          id: 'o1',
          label: 'しんぶん',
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
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«しんぶん»: «しんぶん» یعنی «روزنامه»؛ روزنامه در برابر باران باز نمی‌شود و بالای سر را خشک نگه نمی‌دارد.',
        o3: '«ざっし»: «ざっし» یعنی «مجله»؛ مجله در برابر باران باز نمی‌شود و بالای سر را خشک نگه نمی‌دارد.',
      },
      feedback: {
        f1Fa: '«それ» به چیزی نزدیک شنونده اشاره می‌کند؛ اسمِ آن چیز پس از «わたしの» می‌آید.',
        f2HintFa:
          'هر گزینه را جداگانه به فارسی بگو و با چیزی که همکارِ تو به آن اشاره کرده بسنج؛ کدام واژه همان چیز است؟',
        f3ExplainFa:
          'پاسخ «かさ» است. قاعده: «かさ» یعنی چتر و «それ» به چیزِ نزدیک شنونده اشاره می‌کند. مثال دوم: «それは おちゃです。» یعنی «آن چای است».',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02r-exit-05': {
      id: 'ex-l02r-exit-05',
      type: 'meaning-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-ani',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'کسی از خانوادهٔ خودش حرف می‌زند و پسرِ بزرگِ خانواده را در عکس نشان می‌دهد: «برادر بزرگ‌ترم آن شخص است». جای خالی را پر کن: «わたしの ＿＿ は あのひとです。»',
      promptJa: 'わたしの ＿＿ は あのひとです。',
      options: [
        {
          id: 'o1',
          label: 'おにいさん',
        },
        {
          id: 'o2',
          label: 'ちち',
        },
        {
          id: 'o3',
          label: 'あに',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«おにいさん»: «おにいさん» برادر بزرگ‌ترِ شخص دیگر است؛ این جمله دربارهٔ خانوادهٔ خودِ گوینده است.',
        o2: '«ちち»: «ちち» پدرِ خودِ گوینده است؛ پسرِ بزرگِ خانواده را نمی‌گوید.',
      },
      feedback: {
        f1Fa: 'هر گزینه را جداگانه به فارسی بخوان و خودت را جای گوینده بگذار.',
        f2HintFa: 'به معنای فارسیِ جمله نگاه کن؛ کدام واژه عضوِ خانواده‌ای را می‌گوید که گوینده درباره‌اش حرف می‌زند؟',
        f3ExplainFa:
          'پاسخ «あに» است. قاعده: «あに» برادر بزرگ‌ترِ خودِ گوینده و «おにいさん» برادر بزرگ‌ترِ شخص دیگر است. مثال: «わたしの ちちです。» یعنی «پدرِ من است».',
      },
      assessmentRole: 'mastery_M2',
    },
    'ex-l02r-exit-06': {
      id: 'ex-l02r-exit-06',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-pointers',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'دربارهٔ مادرِ راج‌سان حرف می‌زنی و تأیید می‌خواهی. جای خالی را پر کن: «ラジさんのおかあさんは きれいです ＿＿ 。»',
      promptJa: 'ラジさんのおかあさんは きれいです ＿＿ 。',
      options: [
        {
          id: 'o1',
          label: 'ね',
        },
        {
          id: 'o2',
          label: 'は',
        },
        {
          id: 'o3',
          label: 'と',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«は»: این واژه نشانهٔ موضوع است و پس از اسم می‌آید؛ در پایان جمله تأیید نمی‌گیرد.',
        o3: '«と»: «と» دو اسم را به هم وصل می‌کند؛ در پایان جمله تأیید نمی‌گیرد.',
      },
      feedback: {
        f1Fa: 'خواستهٔ خودت را یک بار دیگر بخوان: دربارهٔ مادرِ راج‌سان حرف می‌زنی و چه می‌خواهی؟',
        f2HintFa: 'جمله را با هر یک بلند بخوان؛ کدام‌یک «درست است، نه؟» را می‌رساند؟',
        f3ExplainFa:
          'پاسخ «ね» است. قاعده: «ね» در پایان جملهٔ خبری تأیید می‌گیرد. مثال: «しごとは おなじですね。» یعنی «کار یکسان است، نه؟»',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02r-exit-07': {
      id: 'ex-l02r-exit-07',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-family-numbers',
      assessesConcepts: [],
      difficulty: 2,
      promptFa:
        'در گفتار می‌خواهی بگویی «این چترِ من نیست». جای خالی را پر کن: «このかさは わたしの ＿＿ ありません。»',
      promptJa: 'このかさは わたしの ＿＿ ありません。',
      options: [
        {
          id: 'o1',
          label: 'に',
        },
        {
          id: 'o2',
          label: 'じゃ',
        },
        {
          id: 'o3',
          label: 'は',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«に»: این ذره پس از اسم شکل منفی («نیست») نمی‌سازد.',
        o3: '«は»: این نشانهٔ موضوع پس از اسم شکل منفی («نیست») نمی‌سازد.',
      },
      feedback: {
        f1Fa: 'جمله منفی است؛ به شکل منفی که در گفتار به‌کار می‌رود فکر کن.',
        f2HintFa: 'هر یک را در جمله بگذار و بلند بخوان؛ کدام ترکیب «نیست» را به جمله می‌دهد؟',
        f3ExplainFa:
          'پاسخ «じゃ» است. قاعده: در گفتار «じゃ ありません» و در نوشتارِ مؤدبانه «では ありません». مثال: «そのひとは おにいさんじゃ ありません。» یعنی «آن شخص برادر بزرگ‌ترِ او نیست».',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02r-exit-08': {
      id: 'ex-l02r-exit-08',
      type: 'meaning-select',
      targetSkill: 'grammar',
      targetConcept: 'gr-l02-family-numbers',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'کدام گزینه برای «در مجموع چهار نفر است» درست است؟',
      options: [
        {
          id: 'o1',
          label: 'ごにん',
        },
        {
          id: 'o2',
          label: 'にんよん',
        },
        {
          id: 'o3',
          label: 'よにん',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«ごにん»: این شکل «پنج نفر» است؛ عددی که خواسته شده چهار است، نه پنج.',
        o2: '«にんよん»: ترتیب برعکس است؛ «にん» پسوند است و پس از عدد می‌آید، نه پیش از آن.',
      },
      feedback: {
        f1Fa: 'به چیزی فکر کن که بعد از عدد می‌آید؛ آن پسوند جنسِ چیزِ شمرده‌شده را می‌گوید.',
        f2HintFa: 'هر یک را جدا بخوان و فارسیِ عددِ هر گزینه را بگو؛ کدام‌یک «چهار نفر» می‌شود؟',
        f3ExplainFa:
          'پاسخ «よにん» است. قاعده: برای شمارش آدم‌ها «عدد + にん» می‌آید و برای چهار نفر شکلِ استاندارد «よにん» است. مثال: «ぜんぶで さんにんです。» یعنی «در مجموع سه نفر است».',
      },
      assessmentRole: 'mastery_M3',
    },
    'ex-l02r-exit-09': {
      id: 'ex-l02r-exit-09',
      type: 'audio-meaning',
      targetSkill: 'listening',
      targetConcept: 'chrk-dozo-haitte-kudasai',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l8',
      difficulty: 2,
      promptFa: 'به جمله گوش بده و معنی آن را برگزین.',
      audioLineRef: 's-n5-lesson-02-l8',
      options: [
        {
          id: 'o1',
          label: 'بفرمایید وارد شوید',
        },
        {
          id: 'o2',
          label: 'ببخشید که مزاحم می‌شوم',
        },
        {
          id: 'o3',
          label: 'ممنونم',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«ببخشید که مزاحم می‌شوم»: این معنای «おじゃまします» است که مهمان هنگام وارد شدن می‌گوید، نه میزبان پشت در.',
        o3: '«ممنونم»: این معنای «ありがとうございます» است؛ در این جمله خبری از سپاس نیست و یک درخواست آمده است.',
      },
      feedback: {
        f1Fa: 'جمله‌ای که شنیدی دو بخش دارد؛ فارسیِ هر بخش را جداگانه بگو.',
        f2HintFa: 'سه گزینه را با جمله مقایسه کن؛ کدام‌یک همان چیزی است که گفته شد؟',
        f3ExplainFa:
          'پاسخ «بفرمایید وارد شوید» است. قاعده: «どうぞ はいってください。» دعوتِ مؤدبانه به داخل شدن است. مثال: در پاسخ، مهمان «おじゃまします。» را می‌گوید.',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02r-exit-10': {
      id: 'ex-l02r-exit-10',
      type: 'audio-meaning',
      targetSkill: 'expression',
      targetConcept: 'chrk-dozo',
      assessesConcepts: [],
      lineRef: 's-n5-lesson-02-l10',
      difficulty: 2,
      promptFa: 'به جمله گوش بده و معنی آن را برگزین.',
      audioLineRef: 's-n5-lesson-02-l10',
      options: [
        {
          id: 'o1',
          label: 'این چای است؟',
        },
        {
          id: 'o2',
          label: 'این چای است؛ بفرمایید',
        },
        {
          id: 'o3',
          label: 'این چای است؛ می‌خورم',
        },
      ],
      correctOptionId: 'o2',
      distractorRationaleFa: {
        o1: '«این چای است؟»: این شکل پرسش است؛ جمله با «か» تمام نمی‌شود و چیزی را نمی‌پرسد.',
        o3: '«این چای است؛ می‌خورم»: این معنای «いただきます» است که مهمان می‌گوید؛ در این جملهٔ میزبان خبری از خوردن نیست.',
      },
      feedback: {
        f1Fa: 'جمله دو بخش دارد؛ معنای هر بخش را جدا بگو.',
        f2HintFa: 'هر گزینه را جداگانه به فارسی بخوان و با جمله‌ای که شنیدی بسنج؛ کدام‌یک همان است؟',
        f3ExplainFa:
          'پاسخ «این چای است؛ بفرمایید» است. قاعده: «どうぞ» تعارف است و «おちゃ» چای. مثال: «みずです。どうぞ。» یعنی «این آب است؛ بفرمایید».',
      },
      assessmentRole: 'mastery_M4',
    },
    'ex-l02r-exit-11': {
      id: 'ex-l02r-exit-11',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-futari',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'همکارِ تو می‌پرسد «ごかぞくは なんにんですか。» خانوادهٔ تو دو نفر است: تو و مادرت. چه پاسخ می‌دهی؟',
      options: [
        {
          id: 'o1',
          label: 'わたしと ははの さんにんです。',
        },
        {
          id: 'o2',
          label: 'わたしと ははのです。',
        },
        {
          id: 'o3',
          label: 'わたしと ははの ふたりです。',
        },
      ],
      correctOptionId: 'o3',
      distractorRationaleFa: {
        o1: '«わたしと ははの さんにんです。»: «さんにん» سه نفر است؛ تو و مادرت دو نفرید.',
        o2: '«わたしと ははのです。»: این جمله تعداد را نمی‌گوید؛ «の» باید به «ふたり» برسد.',
      },
      feedback: {
        f1Fa: 'تعداد کسانی را که نام برده‌ای بشمار؛ پاسخ با همان تعداد ساخته می‌شود.',
        f2HintFa: 'هر یک را جدا بخوان؛ کدام‌یک دو نفر را می‌گوید و خبری است، نه پرسش؟',
        f3ExplainFa:
          'پاسخ «わたしと ははの ふたりです。» است. قاعده: «と» دو اسم را وصل می‌کند و «ふたり» دو نفر است. مثال: «わたしと あにの ふたりです。» یعنی «من و برادر بزرگ‌ترم، دو نفر».',
      },
      assessmentRole: 'mastery_M5',
    },
    'ex-l02r-exit-12': {
      id: 'ex-l02r-exit-12',
      type: 'response-select',
      targetSkill: 'vocab',
      targetConcept: 'voc-okaasan',
      assessesConcepts: [],
      difficulty: 2,
      promptFa: 'میزبان مادرش را معرفی می‌کند. تو مؤدبانه می‌خواهی بگویی «مادرِ شما زیباست، نه؟» چه می‌گویی؟',
      options: [
        {
          id: 'o1',
          label: 'おかあさんは きれいですね。',
        },
        {
          id: 'o2',
          label: 'ははは きれいですね。',
        },
        {
          id: 'o3',
          label: 'おかあさんは きれいですか。',
        },
      ],
      correctOptionId: 'o1',
      distractorRationaleFa: {
        o2: '«ははは きれいですね。»: «はは» مادرِ خودِ گوینده است؛ دربارهٔ مادرِ میزبان شکل مؤدبانه لازم است.',
        o3: '«おかあさんは きれいですか。»: این پرسش است؛ تو تأیید می‌خواهی، نه پاسخِ بله یا نه.',
      },
      feedback: {
        f1Fa: 'هر گزینه را جداگانه به فارسی ترجمه کن و آن را با جمله‌ای که می‌خواهی بگویی بسنج.',
        f2HintFa:
          'این جمله دربارهٔ خانوادهٔ میزبان است، نه خانوادهٔ خودت؛ هر گزینه را از دو نظر بسنج: واژهٔ خانواده برای خانوادهٔ چه کسی آمده و جمله پرسش است یا تأیید؟',
        f3ExplainFa:
          'پاسخ «おかあさんは きれいですね。» است. قاعده: برای خانوادهٔ دیگران شکل «さん»دار و برای تأیید «ね». مثال: «ラジさんのおかあさんですね。» یعنی «مادرِ راج‌سان است، نه؟»',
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
      M1: ['stn-l02-22-vocab-counting', 'stn-l02-16-vocab-other-family'],
      M2: ['stn-l02-05-vocab-desk', 'stn-l02-06-vocab-bag', 'stn-l02-15-vocab-my-family'],
      M3: ['stn-l02-10-grammar-ne', 'stn-l02-19-grammar-family', 'stn-l02-24-grammar-counting'],
      M4: ['stn-l02-08-expr-entering', 'stn-l02-09-expr-thanks'],
      M5: ['stn-l02-22-vocab-counting', 'stn-l02-16-vocab-other-family'],
    },
    measureLabelsFa: {
      M1: 'معنای جمله',
      M2: 'واژه در جملهٔ تازه',
      M3: 'ساختار و الگو',
      M4: 'شنیدن و معنا',
      M5: 'چه می‌گویی؟',
    },
  },
  units: [
    {
      slug: 'les-l02-1',
      titleFa: 'واژه‌های تعارف، چیزهای اطراف و ذرهٔ «ね» را در جای درست به‌کار می‌برد.',
      summaryFa: 'خواندن و شنیدن مکالمه؛ واژه‌های موقعیت؛ عبارت‌های مؤدبانه',
      stationSlugs: [
        'stn-l02-01-anchor',
        'stn-l02-02-vocab-host',
        'stn-l02-03-vocab-adjectives',
        'stn-l02-04-vocab-work',
        'stn-l02-05-vocab-desk',
        'stn-l02-06-vocab-bag',
        'stn-l02-07-vocab-drinks',
        'stn-l02-08-expr-entering',
        'stn-l02-09-expr-thanks',
        'stn-l02-10-grammar-ne',
      ],
    },
    {
      slug: 'les-l02-2',
      titleFa: 'با «この»، «その»، «あの» و «これ»، «それ»، «あれ» اشاره می‌کند و «کدام» را می‌پرسد.',
      summaryFa: 'اشاره‌گرها و الگوهای آن‌ها',
      stationSlugs: [
        'stn-l02-11-vocab-kono',
        'stn-l02-12-vocab-kore',
        'stn-l02-13-grammar-kono',
        'stn-l02-14-grammar-kore',
      ],
    },
    {
      slug: 'les-l02-3',
      titleFa: 'اعضای خانوادهٔ خود و دیگران را با شکل درست نام می‌برد و کانجی «母» را می‌شناسد.',
      summaryFa: 'واژه‌های خانواده؛ خواندن کانجی در واژه؛ عبارت پرسش',
      stationSlugs: [
        'stn-l02-15-vocab-my-family',
        'stn-l02-15b-vocab-family-more',
        'stn-l02-16-vocab-other-family',
        'stn-l02-17-kanji-haha',
        'stn-l02-19-grammar-family',
      ],
    },
    {
      slug: 'les-l02-4',
      titleFa: 'تعداد آدم‌ها و طبقه‌ها را با اعداد و پسوندهای «にん» و «かい» به ژاپنی می‌گوید.',
      summaryFa: 'اعداد؛ شمارش آدم‌ها؛ استفادهٔ هم‌زمان همهٔ آموخته‌ها',
      stationSlugs: [
        'stn-l02-20-vocab-numbers',
        'stn-l02-21-grammar-numbers',
        'stn-l02-22-vocab-counting',
        'stn-l02-23-expr-family',
        'stn-l02-24-grammar-counting',
        'stn-l02-25-practice',
        'stn-l02-26-transfer',
        'stn-l02-opt-review',
      ],
    },
  ],
  prerequisiteChapterSlug: 'first-meeting-01',
  pedagogicalStandard: {
    id: 'HANASO-PEDAGOGICAL-STANDARD',
    version: '1.0.0',
  },
} as Chapter;
