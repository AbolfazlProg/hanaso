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
import type { ExpressionItem, GrammarCluster, VocabItem } from '../types';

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
    meaningFa: 'آن شخص؛ ایشان (با لحنی محترمانه)',
    noteFa: '«あの» به کسی اشاره می‌کند که از گوینده و مخاطب دورتر است؛ «かた» صورت محترمانهٔ «شخص» است.',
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
  },
  {
    id: 'gr-desu-qa',
    pattern: 'ですか / ですね',
    titleFa:
      'با ですか سؤال مستقیم می‌سازیم؛ ですね برای تأیید یا بازگوییِ مودبانهٔ چیزی به کار می‌رود که گوینده تازه فهمیده یا انتظار دارد مخاطب هم آن را تأیید کند.',
    lineRefs: [L(5), L(7)],
    fsrs: { gr: 'gr-fm01-desu-qa' },
  },
  /* ---- TASK-LEARNING-06 (05B — unit 02-2 clusters) ---- */
  {
    id: 'gr-mo',
    pattern: 'AもBです',
    titleFa:
      'نشان دادن «هم/نیز» — وقتی A هم مانند فرد یا چیزی که پیش‌تر مطرح شده، در همان دسته قرار می‌گیرد. در این الگوی ساده، も به‌جای は می‌آید.',
    lineRefs: [L(9)],
    fsrs: { gr: 'gr-fm01-mo' },
  },
  {
    id: 'gr-dewa-arimasen',
    pattern: 'AはBでは ありません',
    titleFa: 'منفی‌کردنِ مودبانهٔ جملهٔ هویتی — «A، B نیست».',
    lineRefs: [L(10)],
    fsrs: { gr: 'gr-fm01-dewa-arimasen' },
  },
  {
    id: 'gr-kara-kimashita',
    pattern: '〜から きました',
    titleFa: 'بیان مبدأ یا خاستگاه — «از ... آمده‌ام».',
    lineRefs: [L(12)],
    fsrs: { gr: 'gr-fm01-kara-kimashita' },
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
