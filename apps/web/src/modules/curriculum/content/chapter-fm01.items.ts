/**
 * HANASO — Chapter 1 content items (TASK-LEARNING-01/02 → TASK-LEARNING-06 05B rebuild).
 *
 * PROVENANCE (TASK-LEARNING-02 — per owner's notes «HANASO-OWNER-EDUCATIONAL-NOTES-COMPLETE.fa.md»):
 * Word SELECTION traces to the owner's notes Lesson 1 vocabulary list (40 items):
 *   #1 わたし · #3 〜さん · #4+#30 にほん+じん · #5+#30 ちゅうごく+じん · #10 大学 · #13 先生 · #16 あの方
 *   (+ イランじん — HANASO personalization, NOT in the notes — dialogue L8/INTEGRATE).
 * Kanji/reading forms match the notes' list exactly (kanji + kana reading per card);
 * L2 shows kanji as RECOGNITION ONLY (island kanji: Int — no independent kanji station).
 * Romaji standard: double-vowel (sensee, chuugoku) — notes' notation rules + 13-09 §۴-۲.
 *
 * TASK-LEARNING-06 (05B — KB section 19, DD-123..126): the chapter is now the two-unit
 * «اولین مکالمه» rebuild — unit 02-1 «最初のあいさつ» (turns L1..L8) + unit 02-2
 * «キムさんの紹介» (turns L9..L13: Kim — present from the scene start — も / ではありません / かんこくじん /
 * から きました / reactions). Word count 11 = the 05B-registered two-unit exception
 * (L2 cap raised to 11 in levels.ts with provenance); VOCAB-2 = かんこくじん・から・きました.
 * wordAudio ids = the DD-119 independent-audio contract (assets pending the audio task —
 * the UI falls back to the source-line audio honestly until files land).
 */
import type { ExpressionItem, GrammarCluster, IdiomItem, VocabItem } from '../types';

const L = (n: number) => `s-first-meeting-01-l${n}`;

export const FM01_WORDS: VocabItem[] = [
  {
    id: 'voc-watashi',
    term: '私',
    termFurigana: '私[わたし]',
    readingKana: 'わたし',
    romaji: 'watashi',
    meaningFa: 'من',
    noteFa:
      'وقتی از روی جمله معلوم است دربارهٔ خودتان حرف می‌زنید، در ژاپنی معمولاً «わたし» را نمی‌گویند. خط ۴ مکالمه نمونهٔ خوبی از این موضوع است.',
    lineRef: L(3),
    fsrs: { w: 'w-fm01-watashi', s: 's-fm01-watashi' },
    surfaceInLine: 'わたし',
    wordAudio: 'wa-fm01-watashi',
  },
  {
    id: 'voc-san',
    term: '〜さん',
    readingKana: '〜さん',
    romaji: 'san',
    meaningFa: 'پسوند احترام‌آمیز که بعد از نام افراد می‌آید؛ جنسیت را مشخص نمی‌کند.',
    noteFa:
      '«さん» را معمولاً بعد از نام دیگران می‌آوریم، نه بعد از نام خودمان. معادل دقیق و یک‌به‌یکِ «آقا» یا «خانم» نیست.',
    lineRef: L(1),
    fsrs: { w: 'w-fm01-san', s: 's-fm01-san' },
    surfaceInLine: 'やまださん',
    wordAudio: 'wa-fm01-san',
  },
  {
    id: 'voc-nihonjin',
    term: '日本人',
    termFurigana: '日本人[にほんじん]',
    readingKana: 'にほんじん',
    romaji: 'nihonjin',
    meaningFa: 'ژاپنی؛ اهل ژاپن',
    noteFa:
      'این واژه از «にほん» (ژاپن) و «じん» (اهلِ ...) ساخته شده است. همین الگو را در نام ملیت‌های دیگر هم می‌بینی.',
    lineRef: L(3),
    fsrs: { w: 'w-fm01-nihonjin', s: 's-fm01-nihonjin' },
    surfaceInLine: 'にほんじん',
    wordAudio: 'wa-fm01-nihonjin',
  },
  {
    id: 'voc-chuugokujin',
    term: '中国人',
    termFurigana: '中国人[ちゅうごくじん]',
    readingKana: 'ちゅうごくじん',
    romaji: 'chuugokujin',
    meaningFa: 'چینی؛ اهل چین',
    noteFa:
      'در بخش «ちゅう»، صدای «う» بعد از «ちゅ» کشیده است. واژه را بخش‌بخش ببین: ちゅ・う・ご・く・じ・ん؛ «う» را حذف یا کوتاه نکن.',
    lineRef: L(5),
    fsrs: { w: 'w-fm01-chuugokujin', s: 's-fm01-chuugokujin' },
    surfaceInLine: 'ちゅうごくじん',
    wordAudio: 'wa-fm01-chuugokujin',
  },
  {
    id: 'voc-daigaku',
    term: '大学',
    termFurigana: '大学[だいがく]',
    readingKana: 'だいがく',
    romaji: 'daigaku',
    meaningFa: 'دانشگاه',
    noteFa:
      'این واژه را به‌صورت یک واحد معنایی یاد بگیر: «だいがく» یعنی «دانشگاه». آن را با واژه‌های مربوط به مدرسه اشتباه نگیر.',
    lineRef: L(8),
    fsrs: { w: 'w-fm01-daigaku', s: 's-fm01-daigaku' },
    surfaceInLine: 'だいがく',
    wordAudio: 'wa-fm01-daigaku',
  },
  {
    id: 'voc-sensee',
    term: '先生',
    termFurigana: '先生[せんせい]',
    readingKana: 'せんせい',
    romaji: 'sensee',
    meaningFa: 'معلم یا استاد؛ معنی دقیق آن به موقعیت بستگی دارد.',
    noteFa:
      'صورت نوشتاری واژه «せんせい» است و واکهٔ پایانی‌اش کشیده است. در آوانگاریِ این دوره آن را «sensee» می‌نویسیم (در آوانگاری رایج بین‌المللی: «sensei»).',
    lineRef: L(8),
    fsrs: { w: 'w-fm01-sensee', s: 's-fm01-sensee' },
    surfaceInLine: 'せんせい',
    wordAudio: 'wa-fm01-sensee',
  },
  {
    id: 'voc-anokata',
    term: 'あの方',
    termFurigana: 'あの方[あのかた]',
    readingKana: 'あのかた',
    romaji: 'anokata',
    meaningFa: 'آن شخص / آن فرد (اشارهٔ محترمانه به نفر سوم)',
    noteFa: 'همان «آن شخص» اما مؤدبانه؛ از این عبارت نمی‌توان جنسیت فرد را تعیین کرد.',
    lineRef: L(7),
    fsrs: { w: 'w-fm01-anokata', s: 's-fm01-anokata' },
    surfaceInLine: 'あのかた',
    wordAudio: 'wa-fm01-anokata',
  },
  {
    id: 'voc-iranjin',
    term: 'イラン人',
    termFurigana: 'イラン人[じん]',
    readingKana: 'イランじん',
    romaji: 'iranjin',
    meaningFa: 'ایرانی؛ اهل ایران',
    noteFa: 'این واژه از نام کشور «イラン» و پسوند «じん» ساخته شده است؛ «じん» در این ترکیب به معنی «اهلِ ...» است.',
    lineRef: L(8),
    fsrs: { w: 'w-fm01-iranjin', s: 's-fm01-iranjin' },
    surfaceInLine: 'イランじん',
    wordAudio: 'wa-fm01-iranjin',
  },
  /* ---- TASK-LEARNING-06 (05B VOCAB-2 — unit 02-2) ---- */
  {
    id: 'voc-kankokujin',
    term: '韓国人',
    termFurigana: '韓国人[かんこくじん]',
    readingKana: 'かんこくじん',
    romaji: 'kankokujin',
    meaningFa: 'اهل کرهٔ جنوبی',
    noteFa:
      '«ん» یک مورا (واحد زمانی مستقل در تلفظ ژاپنی) است و نباید حذف شود. واژه را این‌طور بخش‌بندی کن: か・ん・こ・く・じ・ん.',
    lineRef: L(10),
    fsrs: { w: 'w-fm01-kankokujin', s: 's-fm01-kankokujin' },
    surfaceInLine: 'かんこくじん',
    wordAudio: 'wa-fm01-kankokujin',
  },
  {
    id: 'voc-kara',
    term: '〜から',
    readingKana: '〜から',
    romaji: 'kara',
    meaningFa: 'از (برای گفتن مبدأ/خاستگاه)',
    noteFa: 'در فارسی «از» قبل از مکان می‌آید، اما در ژاپنی «から» بعد از مکان می‌آید: かんこくから = «از کرهٔ جنوبی».',
    lineRef: L(12),
    fsrs: { w: 'w-fm01-kara', s: 's-fm01-kara' },
    surfaceInLine: 'かんこくから',
    wordAudio: 'wa-fm01-kara',
  },
  {
    id: 'voc-kimashita',
    term: '来ました',
    termFurigana: '来ました[きました]',
    readingKana: 'きました',
    romaji: 'kimashita',
    meaningFa: 'آمدم / آمده‌ام؛ در بافت این مکالمه: «آمده‌ام»',
    noteFa:
      '«きました» شکل مودبانهٔ گذشتهٔ فعل «آمدن» است. در این فصل آن را در الگوی «〜から きました» به معنی «از ... آمده‌ام» یاد می‌گیری؛ شکل‌های دیگر فعل بعداً آموزش داده می‌شوند.',
    lineRef: L(12),
    fsrs: { w: 'w-fm01-kimashita', s: 's-fm01-kimashita' },
    surfaceInLine: 'きました',
    wordAudio: 'wa-fm01-kimashita',
  },
];

export const FM01_GRAMMAR: GrammarCluster[] = [
  {
    id: 'gr-desu-identity',
    pattern: 'AはBです',
    titleFa:
      'بیان هویت یا نقش به‌شکل مودبانه — «A، B است». در این الگو، は موضوع جمله را نشان می‌دهد و «وا» خوانده می‌شود؛ همیشه آن را معادل دقیق فاعل ندان.',
    lineRefs: [L(3), L(6), L(8)],
    fsrs: { gr: 'gr-fm01-desu-identity' },
    conceptFa:
      'جملهٔ هویتی مودبانه: چیزی را دربارهٔ موضوع جمله (خودت یا شخص دیگری) به شکل مؤدانه بیان می‌کنی — «A (موضوع)، B است/هستم».',
    usageFa:
      'معرفی خودت (من سورا هستم)، معرفی دیگران (ایشان علی‌سان هستند)، بیان ملیت یا نقش (ژاپنی‌ام، استاد دانشگاه است).',
    structureParts: [
      { marker: 'A', roleFa: 'موضوع جمله — اسم یا ضمیری که درباره‌اش حرف می‌زنی' },
      { marker: 'は', roleFa: 'ذرهٔ موضوع — می‌گوید «دربارهٔ A»؛ همیشه «وا» خوانده می‌شود' },
      { marker: 'B', roleFa: 'هویت یا نقش — اسمی که به A نسبت داده می‌شود' },
      { marker: 'です', roleFa: 'دال مودبانه — جمله را رسمی و مؤدانه می‌کند' },
    ],
    keyElements: ['は', 'です'],
    examples: [
      { ja: 'わたしは にほんじんです。', reading: 'わたしは にほんじんです。', fa: 'من ژاپنی‌ام.' },
      { ja: 'わたしは ちゅうごくじんです。', reading: 'わたしは ちゅうごくじんです。', fa: 'من چینی هستم.' },
      { ja: 'アリさんは イランじんです。', reading: 'アリさんは イランじんです。', fa: 'علی‌سان ایرانی است.' },
    ],
    recall: {
      promptFa:
        'می‌خواهی هویت یا نقشت را به شکل مؤدانه به ژاپنی بگویی (مثل «من ژاپنی‌ام» یا «او استاد دانشگاه است») و موضوع جمله را با ذرهٔ موضوع مشخص کنی. الگوی اصلی این کارکرد چیست؟',
    },
    translation: [
      {
        fa: 'من چینی هستم.',
        ja: 'わたしは ちゅうごくじんです。',
        altJa: ['わたしは中国人です。'],
      },
      {
        fa: 'علی‌سان ایرانی است.',
        ja: 'アリさんは イランじんです。',
        altJa: ['アリさんは イラン人です。'],
      },
    ],
    fillBlank: [
      { template: 'わたし＿＿＿ちゅうごくじんです。', answer: 'は', noteFa: 'ذرهٔ موضوع — «دربارهٔ من»' },
      { template: 'わたしは ちゅうごくじん＿＿＿。', answer: 'です', noteFa: 'دال مودبانهٔ جملهٔ هویتی' },
    ],
  },
  {
    id: 'gr-desu-qa',
    pattern: 'AはBですか',
    titleFa: 'پرسش بله/خیر دربارهٔ هویت — «A، B است؟».',
    lineRefs: [L(7)],
    fsrs: { gr: 'gr-fm01-desu-qa' },
    conceptFa:
      'پرسشی‌کردن جملهٔ هویتی مودبانه: با افزودن ذرهٔ پرسش به پایان جمله، همان الگوی شناسنامه‌ای به یک پرسش بله/خیر تبدیل می‌شود.',
    usageFa: 'پرسیدن هویت یا نقش کسی («چینی هستید؟»)، پرسیدن «چه کسی؟» و پرسیدن دربارهٔ شخص سوم به شکل مودبانه.',
    structureParts: [
      { marker: 'Aは', roleFa: 'موضوع + ذرهٔ موضوع — دربارهٔ چه کسی می‌پرسی' },
      { marker: 'B', roleFa: 'هویت یا نقشی که درباره‌اش می‌پرسی' },
      { marker: 'です', roleFa: 'دال مودبانه — جمله را رسمی می‌کند' },
      { marker: 'か', roleFa: 'ذرهٔ پرسش — جملهٔ خبری را به پرسش بله/خیر تبدیل می‌کند' },
    ],
    keyElements: ['か'],
    examples: [
      {
        ja: 'ソラさんは ちゅうごくじんですか。',
        reading: 'ソラさんは ちゅうごくじんですか。',
        fa: 'سورا-سان، چینی هستید؟',
      },
      { ja: 'あのかたは どなたですか。', reading: 'あのかたは どなたですか。', fa: 'ایشان چه کسی هستند؟' },
    ],
    recall: {
      promptFa:
        'می‌خواهی جملهٔ هویتی مودبانه را به یک پرسش بله/خیر تبدیل کنی (مثل «چینی هستید؟» یا «ایشان چه کسی هستند؟»). چه چیزی به پایان جمله می‌افزایی؟',
    },
    translation: [
      {
        fa: 'آیا کیم-سان چینی است؟',
        ja: 'キムさんは ちゅうごくじんですか。',
        altJa: ['キムさんは中国人ですか。'],
      },
    ],
    fillBlank: [{ template: 'ソラさんは ちゅうごくじんです＿＿＿。', answer: 'か', noteFa: 'ذرهٔ پرسش — پایان سؤال' }],
  },
  {
    id: 'gr-desune',
    pattern: 'Aですね',
    titleFa: 'تأیید چیزی که فهمیده‌ای — «پس … هستید، درست است؟».',
    lineRefs: [L(5)],
    fsrs: { gr: 'gr-fm01-desune' },
    conceptFa:
      'تأیید و درخواست توافق: وقتی چیزی را شنیده یا فهمیده‌ای و می‌خواهی مطمئن شوی، ذرهٔ تأیید را به پایان جملهٔ مودبانه می‌افزایی و از طرف مقابل همدلی می‌خواهی.',
    usageFa: 'تأیید نام یا هویتی که تازه شنیده‌ای («پس سورا-سان هستید، درست است؟») و ابراز درک مشترک با حرف طرف مقابل.',
    structureParts: [
      { marker: 'A', roleFa: 'موضوع — چیزی که تازه فهمیده‌ای و تأییدش می‌خواهی' },
      { marker: 'です', roleFa: 'دال مودبانه — جمله را رسمی می‌کند' },
      { marker: 'ね', roleFa: 'ذرهٔ تأیید — درک مشترک و توافق می‌خواهد، نه پاسخ واقعی' },
    ],
    keyElements: ['ね'],
    examples: [{ ja: 'ソラさんですね。', reading: 'ソラさんですね。', fa: 'پس سورا-سان هستید، درست است؟' }],
    recall: {
      promptFa:
        'نام یا هویت کسی را تازه شنیده‌ای و می‌خواهی به شکل مودبانه بگویی «پس … هستید، درست است؟» و از او توافق بخواهی. چه چیزی به پایان جملهٔ مودبانه می‌افزایی؟',
    },
    translation: [
      {
        fa: 'پس سورا-سان هستید، درست است؟',
        ja: 'ソラさんですね。',
        altJa: [],
      },
    ],
    fillBlank: [{ template: 'ソラさんです＿＿＿。', answer: 'ね', noteFa: 'ذرهٔ تأیید — درک مشترک، نه پرسش واقعی' }],
  },
  /* ---- TASK-LEARNING-06 (05B — unit 02-2 clusters) ---- */
  {
    id: 'gr-mo',
    pattern: 'AもBです',
    titleFa:
      'نشان دادن «هم/نیز» — وقتی A هم مانند فرد یا چیزی که پیش‌تر مطرح شده، در همان دسته قرار می‌گیرد. در این الگوی ساده، も به‌جای は می‌آید.',
    lineRefs: [L(9)],
    fsrs: { gr: 'gr-fm01-mo' },
    conceptFa:
      '«هم‌دسته‌بودن»: وقتی A همانند فرد یا چیزی که قبلاً گفته شده در همان دسته قرار می‌گیرد، ذرهٔ «هم» جای ذرهٔ موضوع را می‌گیرد و جملهٔ هویتی را به معنی «A هم B است» تبدیل می‌کند.',
    usageFa:
      'وقتی می‌خواهی بگویی کسی هم مثل فرد قبلی همان است — مثلاً وقتی پرسیده‌اند یک نفر چینی است و می‌خواهی بپرسی آیا نفر دوم هم چینی است.',
    structureParts: [
      { marker: 'Aも', roleFa: 'موضوع + ذرهٔ «هم» — می‌گوید A هم در همان دسته است' },
      { marker: 'Bです', roleFa: 'هویت یا نقش + دال مودبانه' },
    ],
    keyElements: ['も'],
    examples: [
      {
        ja: 'キムさんも ちゅうごくじんですか。',
        reading: 'キムさんも ちゅうごくじんですか。',
        fa: 'آیا کیم-سان هم چینی است؟',
      },
    ],
    recall: {
      promptFa:
        'دربارهٔ دو نفر که هر دو در یک دسته‌اند حرف می‌زنی و می‌خواهی بگویی نفر دوم «هم» مانند نفر اول است. کدام ذره جای ذرهٔ موضوع را می‌گیرد و الگوی «A هم B است» چگونه ساخته می‌شود؟',
    },
    translation: [
      {
        fa: 'آیا کیم-سان هم چینی است؟',
        ja: 'キムさんも ちゅうごくじんですか。',
        altJa: ['キムさんも中国人ですか。'],
      },
    ],
    fillBlank: [
      { template: 'キムさん＿＿＿ちゅうごくじんですか。', answer: 'も', noteFa: 'ذرهٔ «هم» — به‌جای ذرهٔ موضوع' },
    ],
  },
  {
    id: 'gr-dewa-arimasen',
    pattern: 'AはBでは ありません',
    titleFa: 'منفی‌کردنِ مودبانهٔ جملهٔ هویتی — «A، B نیست».',
    lineRefs: [L(10)],
    fsrs: { gr: 'gr-fm01-dewa-arimasen' },
    conceptFa:
      'منفی مودبانهٔ جملهٔ هویتی: با ترکیب دال منفی مودبانه، می‌گویی که A در دستهٔ B نیست — و معمولاً بلافاصله هویت درست را با جملهٔ مثبت بعد از آن می‌گویی.',
    usageFa: 'اصلاح مؤدانهٔ یک تصور اشتباه: «نه، فلانی چینی نیست؛ کره‌ای است.» در موقعیت‌های رسمی و مؤدانه.',
    structureParts: [
      { marker: 'Aは', roleFa: 'موضوع + ذرهٔ موضوع' },
      { marker: 'Bでは', roleFa: 'اسم + نشانگر منفی مودبانه' },
      { marker: 'ありません', roleFa: 'شکل منفی مودبانهٔ فعل «بودن»' },
    ],
    keyElements: ['では', 'ありません'],
    examples: [
      {
        ja: 'キムさんは ちゅうごくじんでは ありません。',
        reading: 'キムさんは ちゅうごくじんでは ありません。',
        fa: 'کیم-سان چینی نیست.',
      },
      {
        ja: 'わたしは がくせいでは ありません。',
        reading: 'わたしは がくせいでは ありません。',
        fa: 'من دانشجو نیستم.',
      },
    ],
    recall: {
      promptFa:
        'می‌خواهی مؤدانه و صریح بگویی که چیزی درست نیست — «نه، او چینی نیست» — و سپس هویت درست را بگویی. شکل منفی مودبانهٔ جملهٔ هویتی چگونه ساخته می‌شود؟',
    },
    translation: [
      {
        fa: 'کیم-سان چینی نیست.',
        ja: 'キムさんは ちゅうごくじんでは ありません。',
        altJa: ['キムさんは中国人ではありません。'],
      },
    ],
    fillBlank: [
      {
        template: 'キムさんは ちゅうごくじん＿＿＿ ありません。',
        answer: 'では',
        noteFa: 'نشانگر منفی مودبانه — پیش از شکل منفی',
      },
      {
        template: 'わたしは がくせいでは ＿＿＿。',
        answer: 'ありません',
        noteFa: 'شکل منفی مودبانهٔ «بودن»',
      },
    ],
  },
  {
    id: 'gr-kara-kimashita',
    pattern: '〜から きました',
    titleFa: 'بیان مبدأ یا خاستگاه — «از ... آمده‌ام».',
    lineRefs: [L(12)],
    fsrs: { gr: 'gr-fm01-kara-kimashita' },
    conceptFa:
      'بیان مبدأ حرکت: شکل گذشتهٔ مودبانهٔ فعل «آمدن» با ذرهٔ «از»، جایگاه/کشوری که از آن آمده‌ای را می‌گوید — «از ... آمده‌ام».',
    usageFa: 'معرفی خاستگاه خودت یا دیگری در نخستین دیدار: «از کرهٔ جنوبی آمده‌ام»، «ایران از ... آمده‌ام».',
    structureParts: [
      { marker: '〜から', roleFa: 'مبدأ + ذرهٔ «از» — نقطهٔ شروع حرکت' },
      { marker: 'きました', roleFa: 'شکل گذشتهٔ مودبانهٔ فعل «آمدن»' },
    ],
    keyElements: ['から', 'きました'],
    examples: [{ ja: 'かんこくから きました。', reading: 'かんこくから きました。', fa: 'از کرهٔ جنوبی آمده‌ام.' }],
    recall: {
      promptFa:
        'می‌خواهی در معرفی خودت بگویی از کجا آمده‌ای — «از ایران آمده‌ام». الگوی «از ... آمده‌ام» با کدام ذرهٔ مبدأ و کدام شکل فعل ساخته می‌شود؟',
    },
    translation: [
      {
        fa: 'از کرهٔ جنوبی آمده‌ام.',
        ja: 'かんこくから きました。',
        altJa: ['韓国から来ました。'],
      },
    ],
    fillBlank: [{ template: 'かんこく＿＿＿ きました。', answer: 'から', noteFa: 'ذرهٔ مبدأ — «از»' }],
  },
];

export const FM01_EXPRESSIONS: ExpressionItem[] = [
  {
    id: 'chrk-konnichiwa',
    ja: 'こんにちは',
    reading: 'こんにちは',
    functionFa: 'سلام روزمره (معمولاً در روز)',
    formalityFa: 'خنثی/مودبانه',
    replyFa: 'همان こんにちは',
    lineRef: L(1),
    fsrs: { chrk: 'chrk-fm01-konnichiwa' },
  },
  {
    id: 'chrk-hajimemashite',
    ja: 'はじめまして',
    reading: 'はじめまして',
    functionFa: 'عبارت آغازینِ آشنایی در نخستین دیدار؛ نزدیک‌ترین معادل طبیعی آن «از آشنایی‌تان خوشوقتم» است.',
    formalityFa: 'مودبانه',
    replyFa: 'معمولاً همان はじめまして + معرفی خودتان',
    lineRef: L(3),
    fsrs: { chrk: 'chrk-fm01-hajimemashite' },
  },
  {
    id: 'chrk-yoroshiku',
    ja: 'よろしく おねがいします',
    reading: 'よろしく おねがいします',
    functionFa:
      'عبارتِ قراردادیِ پایانیِ معرفی؛ نشان می‌دهد امیدوارید از این به بعد رابطه یا همکاری خوبی با طرف مقابل داشته باشید. ترجمهٔ تحت‌اللفظیِ آن در فارسی طبیعی نیست.',
    formalityFa: 'مودبانه',
    replyFa: 'معمولاً همان عبارت؛ در خط ۱۳ هر دو نفر با هم آن را می‌گویند',
    taarofNoteFa: 'این عبارت را مثل یک فرمول ثابتِ آشنایی یاد بگیرید؛ لازم نیست تک‌تک واژه‌هایش را ترجمه کنید.',
    lineRef: L(3),
    fsrs: { chrk: 'chrk-fm01-yoroshiku' },
  },
  {
    id: 'chrk-anokata-donata',
    ja: 'あのかたは どなたですか',
    reading: 'あのかたは どなたですか',
    functionFa: '«ایشان چه کسی هستند؟» — پرسشی محترمانه دربارهٔ شخصی دیگر',
    formalityFa: 'مودبانه',
    replyFa: '[نام]さん + هویت — مثل خط ۸: アリさんです',
    lineRef: L(7),
    fsrs: { chrk: 'chrk-fm01-anokata-donata' },
  },
  /* ---- TASK-LEARNING-06 (05B — EXPRESSION-1 ④ + EXPRESSION-2 ×3; はい taught near
   * VOCAB-1 per traceability §۵, its card enrolled at GRAMMAR-2 station end) ---- */
  {
    id: 'chrk-hai',
    ja: 'はい',
    reading: 'はい',
    functionFa: '«بله» — تأیید مودبانه',
    formalityFa: 'مودبانه',
    replyFa: 'بعد از آن معمولاً جملهٔ تأییدی می‌آید',
    taarofNoteFa: 'در پاسخ به سؤال بله/خیر، «はい» برای تأیید همان چیزی است که طرف مقابل پرسیده.',
    lineRef: L(6),
    fsrs: { chrk: 'chrk-fm01-hai' },
  },
  {
    id: 'chrk-iie',
    ja: 'いいえ',
    reading: 'いいえ',
    functionFa: '«نه» — پاسخ منفی؛ در این مکالمه برای اصلاحِ مودبانهٔ یک حدس نادرست به کار می‌رود.',
    formalityFa: 'مودبانه',
    replyFa: 'بعد از آن، اطلاعات درست را بگویید — مثل خط ۱۰',
    taarofNoteFa:
      'در این موقعیت، «いいえ» به معنی رد کردنِ اطلاعات یا حدس است، نه بی‌احترامی به طرف مقابل. برای روشن‌شدن موضوع، بهتر است بعدش اطلاعات درست را هم بگویید.',
    lineRef: L(10),
    fsrs: { chrk: 'chrk-fm01-iie' },
  },
  {
    id: 'chrk-soodesuka',
    ja: 'そうですか',
    reading: 'そうですか',
    functionFa: 'واکنش به اطلاعات تازه؛ در این گفتگو معنایی نزدیک به «آهان، این‌طور است» دارد.',
    formalityFa: 'خنثی/مودبانه',
    replyFa: 'معمولاً ادامهٔ گفتگو',
    taarofNoteFa:
      'وقتی خبر تازه‌ای می‌شنوید، این عبارت نشان می‌دهد که آن را دریافت کرده‌اید. آن را با «そうですね» اشتباه نکن؛ آن عبارت کارکرد دیگری دارد و در این فصل آموزش داده نمی‌شود.',
    lineRef: L(11),
    fsrs: { chrk: 'chrk-fm01-soodesuka' },
  },
  {
    id: 'chrk-wakarimashita',
    ja: 'わかりました',
    reading: 'わかりました',
    functionFa: '«متوجه شدم / فهمیدم»',
    formalityFa: 'مودبانه',
    replyFa: 'معمولاً گفتگو ادامه پیدا می‌کند یا همان موضوع جمع‌بندی می‌شود',
    lineRef: L(11),
    fsrs: { chrk: 'chrk-fm01-wakarimashita' },
  },
];

/* ------------------------------------------------------------------ idioms
 * IDIOM-REVIEW 2026-12-19 — the chapter's three IDIOM TARGETS. Every field is
 * AUTHORED from the real Japanese usage (no invented origins; the historical
 * origin of a kotowaza is deliberately NOT claimed without a reliable source).
 * Each idiom = ONE review item with EXACTLY TWO facets sharing ONE FSRS card:
 *   A. Japanese → Meaning — front: the expression + its reading.
 *   B. Meaning → Japanese — front: a Persian-only cue (never the expression).
 * The full dossier below is the teaching card AND the shared review back.
 */
export const FM01_IDIOMS: IdiomItem[] = [
  {
    id: 'idi-neko-no-te',
    expressionJa: '猫の手も借りたい',
    readingKana: 'ねこのてもかりたい',
    termFurigana: '猫の手も借りたい[ねこのてもかりたい]',
    category: 'kanyoku',
    meaningFa: 'آن‌قدر گرفتار و سرشار از کارم که حتی به کمک یک گربه هم نیاز دارم.',
    literalMeaningFa: 'حتی دستِ یک گربه را هم می‌خواهم قرض بگیرم.',
    persianEquivalentFa: 'دست به دامن هر کسی شدن؛ گرفتاریِ شدید.',
    explanationFa:
      '«手を借りる» یعنی «دست قرض گرفتن / کمک گرفتن». تصویرِ گربه برای شوخ‌طبعی است: گربه کمک چندانی نمی‌کند، ولی آن‌قدر گرفتاری هستی که حتی کمک او را هم می‌پذیری. این اصطلاح گرفتاریِ شدید را با لحنی طنزآمیز بیان می‌کند.',
    usageContextFa:
      'در موقعیت‌های غیررسمی تا نیمه‌رسمی، وقتی می‌خواهی میزان گرفتاری‌ات را با شوخ‌طبعی بگویی؛ مثلاً وقتی کسی پیشنهاد کمک می‌دهد.',
    registerFa: 'محاوره‌ای / نیمه‌رسمی',
    nuanceFa: 'بار احساسی خنثی تا شوخ؛ نه شکایت تلخ، بلکه بیان طنزآمیزِ گرفتاری.',
    grammarPatternFa:
      'معمولاً به شکل «猫の手も借りたい» یا «猫の手も借りたいほど忙しい» (آن‌قدر گرفتارم که …) به کار می‌رود.',
    examples: [
      {
        ja: '今週は仕事が山ほどあって、猫の手も借りたい。',
        readingFa: 'こんしゅうはしごとがやまほどあって、ねこのてもかりたい。',
        fa: 'این هفته آن‌قدر کار دارم که حتی به کمک یک گربه هم نیاز دارم.',
      },
      {
        ja: '猫の手も借りたいほど忙しいから、今日は無理だ。',
        readingFa: 'ねこのてもかりたいほどいそがしいから、きょうはむりだ。',
        fa: 'آن‌قدر گرفتارم که حتی به یک گربه هم نیاز دارم؛ امروز نمی‌شود.',
      },
    ],
    commonMistakesFa: [
      '«猫の手も借りたい» را با «猫の手も借りない» (معنای منفی) اشتباه نگیر؛ در این اصطلاح «たい» یعنی «می‌خواهم».',
    ],
    review: {
      meaningToJa: {
        promptFa:
          'آن‌قدر درگیر کارها شده‌ای که به هر کمکی — حتی کمک یک گربه — نیاز داری و می‌خواهی این گرفتاری را با لحنی شوخی بگویی. از چه عبارت ژاپنی استفاده می‌کنی؟',
      },
    },
  },
  {
    id: 'idi-isseki-nichou',
    expressionJa: '一石二鳥',
    readingKana: 'いっせきにちょう',
    termFurigana: '一石二鳥[いっせきにちょう]',
    category: 'yojijukugo',
    meaningFa: 'با یک کار، دو هدف را همزمان پیش بردن؛ یک تیر و دو نشان.',
    literalMeaningFa: 'یک سنگ، دو پرنده.',
    persianEquivalentFa: 'با یک تیر دو نشان زدن.',
    explanationFa:
      'تصویر: یک سنگ پرتاب می‌کنی و دو پرنده را می‌زنی. یعنی یک عمل یا یک هزینه دو سود و نتیجه دارد. در ژاپنی بسیار رایج است و در برنامه‌ریزی و تصمیم‌گیری به کار می‌رود.',
    usageContextFa: 'برای کارها یا خریدهایی که همزمان دو فایده دارند؛ مثلاً کتابی که هم زبان یاد می‌دهد و هم فرهنگ.',
    registerFa: 'خنثی / کمی رسمی',
    nuanceFa: 'بار مثبت و کاربردی؛ تأکید بر بهره‌وری، نه شانس.',
    grammarPatternFa: 'به شکل «一石二鳥だ» یا «一石二鳥になる»؛ اغلب با 名詞+の یا で می‌آید.',
    examples: [
      {
        ja: '駅前の新しいカフェは安くて静かで、勉強にも休憩にも使える。一石二鳥だ。',
        readingFa:
          'えきまえのあたらしいカフェはやすくてしずかで、べんきょうにもきゅうけいにもつかえる。いっせきにちょうだ。',
        fa: 'کافهٔ جدید جلوی ایستگاه هم ارزان است هم آرام؛ هم برای درس خواندن و هم استراحت خوب است. یک تیر و دو نشان.',
      },
      {
        ja: 'この本を買えば、語彙も増えるし、読解の練習にもなる。一石二鳥だ。',
        readingFa: 'このほんをかえば、ごいもふえるし、どっかいのれんしゅうにもなる。いっせきにちょうだ。',
        fa: 'اگر این کتاب را بخری، هم واژگانت زیاد می‌شود هم تمرین درک مطلب می‌کنی؛ یک تیر و دو نشان.',
      },
    ],
    commonMistakesFa: ['دربارهٔ یک عمل عمدی و برنامه‌ریزی‌شده است، نه دو اتفاق ناخواسته.'],
    review: {
      meaningToJa: {
        promptFa: 'می‌خواهی بگویی با انجام یک کار، به دو نتیجهٔ مثبت دست پیدا کردی. از چه عبارت ژاپنی استفاده می‌کنی؟',
      },
    },
  },
  {
    id: 'idi-nanakorobi-yaoki',
    expressionJa: '七転び八起き',
    readingKana: 'ななころびやおき',
    termFurigana: '七転び八起き[ななころびやおき]',
    category: 'kotowaza',
    meaningFa: 'هر بار که می‌افتی بلند شو و ادامه بده؛ پشتکار و تاب‌آوری پس از شکست.',
    literalMeaningFa: 'هفت بار زمین خوردن، هشت بار برخاستن.',
    persianEquivalentFa: 'هر بار که افتادی، بلند شو و ادامه بده.',
    explanationFa:
      'عدد هفت و هشت در ژاپنی نماد «بارها» است؛ یعنی حتی اگر بارها شکست بخوری، یک بار بیشتر برمی‌خیزی. این ضرب‌المثل دربارهٔ تاب‌آوری و ادامه دادن است.',
    usageContextFa: 'وقتی کسی بعد از شکست دوباره تلاش می‌کند؛ در جمع‌های انگیزشی، تربیت کودک، ورزش و کار.',
    registerFa: 'ضرب‌المثل / نیمه‌رسمی',
    nuanceFa: 'بار احساسی مثبت و دلگرم‌کننده؛ تأکید بر پشتکار، نه سرسختی کورکورانه.',
    grammarPatternFa: 'اغلب با 「七転び八起きで」 یا 「七転び八起きの精神»؛ به شکل «〜ように» هم می‌آید.',
    examples: [
      {
        ja: '試験に三回落ちたけど、七転び八起きでもう一度挑戦する。',
        readingFa: 'しけんにさんかいおちたけど、ななころびやおきでもういちどちょうせんする。',
        fa: 'سه بار در آزمون رد شدم، اما با روحیهٔ «هفت بار زمین خوردن، هشت بار برخاستن» دوباره تلاش می‌کنم.',
      },
      {
        ja: '七転び八起きの精神で、小さい失敗を恐れずに続けよう。',
        readingFa: 'ななころびやおきのせいしんで、ちいさいしっぱいをおそれずにつづけよう。',
        fa: 'با روحیهٔ «هر بار که افتادی بلند شو»، از شکست‌های کوچک نترس و ادامه بده.',
      },
    ],
    commonMistakesFa: [
      'با «転んでもただでは起きない» (هر شکست را جبران می‌کنم) اشتباه نگیر؛ آن یکی بار معنایی حسابگرانه‌تری دارد.',
    ],
    review: {
      meaningToJa: {
        promptFa:
          'می‌خواهی از کسی بگویی که بارها شکست خورده یا زمین خورده، اما هر بار دوباره بلند شده و ادامه داده است. از چه عبارت ژاپنی استفاده می‌کنی؟',
      },
    },
  },
];
