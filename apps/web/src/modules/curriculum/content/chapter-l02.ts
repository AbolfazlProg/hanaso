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
 * 2 grammar clusters (gr-kono-sono-ano, gr-kore-sore-are), 6 expressions, the 12-item
 * mastery bank (2 per measure M1–M5; M4 = real listening), prerequisite first-meeting-01.
 * It REPLACES the failed 30-station lesson-2 draft; the family/counting half of the booklet
 * lesson is chapter 2B (next).
 */
import type { Chapter } from '../types';

export const CHAPTER_N5_LESSON_02: Chapter = {
 "slug": "n5-lesson-02",
 "levelCode": "L2",
 "titleFa": "فصل ۰۳ — پیش در خانهٔ یامادا: اشاره‌گرها",
 "canDoFa": "در پایان این فصل می‌توانی هنگام بازدید از خانهٔ کسی در را درست بزنی و وارد شوی، از تعارف میزبان سپاسگزاری کنی، به چیزها و اشخاص با «این/آن و نام» و با «این/آن» تنها بر اساس فاصله اشاره کنی و بپرسی «کدام …؟»",
 "summaryFa": "راج — همکارِ یامادا — با مدارکِ کارِ فردا به خانهٔ او می‌آید: در می‌زند، خودش را معرفی می‌کند، دعوت به داخل می‌شود و چای تعارف می‌شود؛ و در پایان، کنار عکسی روی میز، می‌پرسد «این شخص کیست؟». در این فصل عبارت‌های ادبِ بازدید، واژه‌های صحنه و اشاره‌گرهای این/آن/کدام را یاد می‌گیری.",
 "dialogueSlug": "n5-lesson-02",
 "orderInLevel": 2,
 "estMinutes": 104,
 "estLoad": "heavy",
 "sceneFa": "خانهٔ یامادا، شب — راج (همکارِ یامادا از همان شرکت) با مدارکِ کارِ فردا به دیدنش آمده؛ یامادا در را باز می‌کند، او را به داخل دعوت می‌کند و چای تعارف می‌کند. روی میز عکسی دیده می‌شود و راج می‌پرسد آن شخص کیست.",
 "words": [
  {
   "id": "voc-onaji",
   "term": "同じ",
   "readingKana": "おなじ",
   "romaji": "onaji",
   "meaningFa": "همان، یکسان، مثل هم",
   "surfaceInLine": "同じ",
   "termFurigana": "同じ[おなじ]",
   "noteFa": "برای گفتن «همان …» یا «مثل هم» قبل از اسم می‌آید؛ در مکالمه، راج با آن می‌گوید از «همان شرکتِ» یامادا است. در این درس «同じ» پیش از اسم می‌آید («おなじ かいしゃ»)، چون می‌خواهی بگویی چیزی «همان …» است.",
   "exampleJa": "おなじ かいしゃです。",
   "exampleFa": "همان شرکت است.",
   "lineRef": "s-n5-lesson-02-l3",
   "fsrs": {
    "w": "w-voc-onaji",
    "s": "s-voc-onaji"
   }
  },
  {
   "id": "voc-kaisha",
   "term": "会社",
   "readingKana": "かいしゃ",
   "romaji": "kaisha",
   "meaningFa": "شرکت",
   "surfaceInLine": "会社",
   "termFurigana": "会社[かいしゃ]",
   "noteFa": "جایی که مردم کار می‌کنند؛ راج و یامادا همکارند چون شرکتشان یکی است. حرف اول «か» را کوتاه بگو؛ «しゃ» یک صدای ترکیبی است و جدا از «し» تلفظ می‌شود.",
   "exampleJa": "ラジは かいしゃの ひとです。",
   "exampleFa": "راج کارمندِ شرکت است.",
   "lineRef": "s-n5-lesson-02-l3",
   "fsrs": {
    "w": "w-voc-kaisha",
    "s": "s-voc-kaisha"
   }
  },
  {
   "id": "voc-no",
   "term": "の",
   "readingKana": "の",
   "romaji": "no",
   "meaningFa": "نشانِ پیوند دو اسم؛ معادل «ِ» یا «از» («شرکتِ راج»، «کارِ فردا»)",
   "surfaceInLine": "の",
   "noteFa": "بین دو اسم می‌نشیند و اسم اول را به دومی وصل می‌کند: «おなじ かいしゃの ラジ» یعنی «راجِ همان شرکت». در فارسی ترتیب برعکس می‌شود؛ در ژاپنی اول «شرکت»، بعد «راج». این واژهٔ کوچک را از همین فصل به‌کار می‌گیری و در فصل‌های بعدی هم زیاد می‌بینی.",
   "exampleJa": "かいしゃの ひとです。",
   "exampleFa": "کارمندِ شرکت",
   "lineRef": "s-n5-lesson-02-l3",
   "fsrs": {
    "w": "w-voc-no",
    "s": "s-voc-no"
   }
  },
  {
   "id": "voc-aa",
   "term": "ああ",
   "readingKana": "ああ",
   "romaji": "aa",
   "meaningFa": "آه! (نشانِ فهمیدن یا شناختن کسی یا چیزی)",
   "surfaceInLine": "ああ",
   "noteFa": "وقتی چیزی را می‌فهمی یا کسی را می‌شناسی، با «آه» نشان می‌دهی؛ هر دو «あ» با هم یک هجای کشیده است. یامادا وقتی نام راج را شنید، همین را گفت.",
   "exampleJa": "ああ、そうですか。",
   "exampleFa": "آه، این‌طور است؟",
   "lineRef": "s-n5-lesson-02-l4",
   "fsrs": {
    "w": "w-voc-aa",
    "s": "s-voc-aa"
   }
  },
  {
   "id": "voc-ashita",
   "term": "明日",
   "readingKana": "あした",
   "romaji": "ashita",
   "meaningFa": "فردا",
   "surfaceInLine": "明日",
   "termFurigana": "明日[あした]",
   "noteFa": "زمانِ «فردا». وقتی «فردا» موضوع جمله است، با «は» می‌آید: «あしたは かいしゃです». وقتی اسمی را توصیف می‌کند، با «の» به آن وصل می‌شود: «あしたの しごと» (کارِ فردا). راج مدارک را برای کارِ فردا آورده است.",
   "exampleJa": "あしたは かいしゃです。",
   "exampleFa": "فردا در شرکت هستم.",
   "lineRef": "s-n5-lesson-02-l5",
   "fsrs": {
    "w": "w-voc-ashita",
    "s": "s-voc-ashita"
   }
  },
  {
   "id": "voc-shigoto",
   "term": "仕事",
   "readingKana": "しごと",
   "romaji": "shigoto",
   "meaningFa": "کار، شغل",
   "surfaceInLine": "仕事",
   "termFurigana": "仕事[しごと]",
   "noteFa": "هم «کار» به‌معنای وظیفه و هم «شغل»؛ راج مدارکِ «کارِ فردا» را آورده است. این واژه با «かいしゃ» (شرکت، جایی که در آن کار می‌کنی) فرق دارد: «کار» آن‌چه انجام می‌دهی است و «شرکت» جایی که در آن هستی.",
   "exampleJa": "あしたの しごとです。",
   "exampleFa": "کارِ فرداست.",
   "lineRef": "s-n5-lesson-02-l5",
   "fsrs": {
    "w": "w-voc-shigoto",
    "s": "s-voc-shigoto"
   }
  },
  {
   "id": "voc-shiryoo",
   "term": "資料",
   "readingKana": "しりょう",
   "romaji": "shiryou",
   "meaningFa": "مدارک، برگه‌ها و اطلاعاتی برای کار",
   "surfaceInLine": "資料",
   "termFurigana": "資料[しりょう]",
   "noteFa": "کاغذها و فایل‌هایی که برای یک کار لازم است؛ راج آن‌ها را برای کارِ فردا آورده. «りょう» را یک‌جا و کشیده بخوان: «شیریُو».",
   "exampleJa": "しごとの しりょうです。",
   "exampleFa": "مدارکِ کار است.",
   "lineRef": "s-n5-lesson-02-l5",
   "fsrs": {
    "w": "w-voc-shiryoo",
    "s": "s-voc-shiryoo"
   }
  },
  {
   "id": "voc-hairu",
   "term": "入る",
   "readingKana": "はいる",
   "romaji": "hairu",
   "meaningFa": "وارد شدن",
   "surfaceInLine": "はいって",
   "termFurigana": "入る[はいる]",
   "noteFa": "یعنی وارد جایی شدن؛ در مکالمه به شکل «はいって» آمده چون یامادا دعوت می‌کند: «بفرمایید داخل». این شکل را بعداً دقیق‌تر می‌آموزی؛ فعلاً «はいる» را به‌صورت «وارد شدن» بشناس.",
   "exampleJa": "どうぞ はいってください。",
   "exampleFa": "بفرمایید داخل.",
   "lineRef": "s-n5-lesson-02-l8",
   "fsrs": {
    "w": "w-voc-hairu",
    "s": "s-voc-hairu"
   }
  },
  {
   "id": "voc-ocha",
   "term": "お茶",
   "readingKana": "おちゃ",
   "romaji": "ocha",
   "meaningFa": "چای",
   "surfaceInLine": "お茶",
   "termFurigana": "お茶[おちゃ]",
   "noteFa": "نوشیدنیِ چای؛ «お» اولش نشانِ ادب است. یامادا موقع تعارف فقط گفت «چای است، بفرمایید». از چای سیاه جداست؛ واژهٔ چای سیاه را کمی بعدتر یاد می‌گیری.",
   "exampleJa": "おちゃです。",
   "exampleFa": "چای است.",
   "lineRef": "s-n5-lesson-02-l10",
   "fsrs": {
    "w": "w-voc-ocha",
    "s": "s-voc-ocha"
   }
  },
  {
   "id": "voc-dare",
   "term": "誰",
   "readingKana": "だれ",
   "romaji": "dare",
   "meaningFa": "چه کسی",
   "surfaceInLine": "誰",
   "termFurigana": "誰[だれ]",
   "noteFa": "برای پرسیدن «چه کسی؟»؛ با «ですか» می‌آید: «このひとは だれですか». مؤدبانه‌تر آن «どなた» است که در فصل قبل دیدی؛ «だれ» در بین همکار و دوست طبیعی است.",
   "exampleJa": "しゃしんの ひとは だれですか。",
   "exampleFa": "شخصِ داخل عکس کیست؟",
   "lineRef": "s-n5-lesson-02-l12",
   "fsrs": {
    "w": "w-voc-dare",
    "s": "s-voc-dare"
   }
  },
  {
   "id": "voc-shashin",
   "term": "写真",
   "readingKana": "しゃしん",
   "romaji": "shashin",
   "meaningFa": "عکس، تصویر",
   "surfaceInLine": "写真",
   "termFurigana": "写真[しゃしん]",
   "noteFa": "عکسی که با دوربین گرفته می‌شود؛ راج عکسِ خانوادهٔ یامادا را روی میز می‌بیند و دربارهٔ آن می‌پرسد. دو هجای «しゃ» و «し» را واضح بگو.",
   "exampleJa": "やまださんの しゃしんです。",
   "exampleFa": "عکسِ یامادا است.",
   "lineRef": "",
   "fsrs": {
    "w": "w-voc-shashin",
    "s": "s-voc-shashin"
   }
  },
  {
   "id": "voc-kasa",
   "term": "傘",
   "readingKana": "かさ",
   "romaji": "kasa",
   "meaningFa": "چتر",
   "surfaceInLine": "傘",
   "termFurigana": "傘[かさ]",
   "noteFa": "چتری که زیر آن از باران پناه می‌گیری؛ هجای «さ» را واضح بگو.",
   "exampleJa": "わたしの かさです。",
   "exampleFa": "چترِ من است.",
   "lineRef": "",
   "fsrs": {
    "w": "w-voc-kasa",
    "s": "s-voc-kasa"
   }
  },
  {
   "id": "voc-kaban",
   "term": "鞄",
   "readingKana": "かばん",
   "romaji": "kaban",
   "meaningFa": "کیف",
   "surfaceInLine": "鞄",
   "termFurigana": "鞄[かばん]",
   "noteFa": "کیفی که کاغذها و وسایل را در آن می‌گذاری (کیف دستی یا کیف کار)؛ راج مدارک را در کیفش آورده است.",
   "exampleJa": "ラジさんの かばんです。",
   "exampleFa": "کیفِ راج است.",
   "lineRef": "",
   "fsrs": {
    "w": "w-voc-kaban",
    "s": "s-voc-kaban"
   }
  },
  {
   "id": "voc-zasshi",
   "term": "雑誌",
   "readingKana": "ざっし",
   "romaji": "zasshi",
   "meaningFa": "مجله",
   "surfaceInLine": "雑誌",
   "termFurigana": "雑誌[ざっし]",
   "noteFa": "نشریه‌ای با تصویر که هفته‌ای یا ماهی یک‌بار چاپ می‌شود؛ صدای «っ» کوچک یک مکث کوتاه پیش از «し» می‌سازد. با روزنامه فرق دارد: مجله معمولاً رنگی‌تر و ماهانه است.",
   "exampleJa": "ラジさんの ざっしです。",
   "exampleFa": "مجلهٔ راج است.",
   "lineRef": "",
   "fsrs": {
    "w": "w-voc-zasshi",
    "s": "s-voc-zasshi"
   }
  },
  {
   "id": "voc-shimbun",
   "term": "新聞",
   "readingKana": "しんぶん",
   "romaji": "shinbun",
   "meaningFa": "روزنامه",
   "surfaceInLine": "新聞",
   "termFurigana": "新聞[しんぶん]",
   "noteFa": "کاغذِ خبری که هر روز چاپ می‌شود؛ «ん» پایان هجای اول را با صدای بینی بگو. از مجله ساده‌تر است: روزنامه هر روز، مجله هر ماه.",
   "exampleJa": "わたしの しんぶんです。",
   "exampleFa": "روزنامهٔ من است.",
   "lineRef": "",
   "fsrs": {
    "w": "w-voc-shimbun",
    "s": "s-voc-shimbun"
   }
  },
  {
   "id": "voc-mizu",
   "term": "水",
   "readingKana": "みず",
   "romaji": "mizu",
   "meaningFa": "آب",
   "surfaceInLine": "水",
   "termFurigana": "水[みず]",
   "noteFa": "آبِ ساده؛ روی میزِ خانهٔ یامادا کنار چای و آب‌میوه است و برای تمرینِ اشاره به آن استفاده می‌شود.",
   "exampleJa": "わたしの みずです。",
   "exampleFa": "آبِ من است.",
   "lineRef": "",
   "fsrs": {
    "w": "w-voc-mizu",
    "s": "s-voc-mizu"
   }
  },
  {
   "id": "voc-koocha",
   "term": "紅茶",
   "readingKana": "こうちゃ",
   "romaji": "koucha",
   "meaningFa": "چای سیاه",
   "surfaceInLine": "紅茶",
   "termFurigana": "紅茶[こうちゃ]",
   "noteFa": "چایِ سیاه (با برگ‌های تخمیرشده)؛ در برابر «おちゃ» (چای سبز ژاپنی) می‌آید. صدای «こ» را کشیده بگو: «کووچا».",
   "exampleJa": "わたしの こうちゃです。",
   "exampleFa": "چای سیاهِ من است.",
   "lineRef": "",
   "fsrs": {
    "w": "w-voc-koocha",
    "s": "s-voc-koocha"
   }
  },
  {
   "id": "voc-juusu",
   "term": "ジュース",
   "readingKana": "ジュース",
   "romaji": "juusu",
   "meaningFa": "آب‌میوه",
   "surfaceInLine": "ジュース",
   "noteFa": "نوشیدنی از آب میوه؛ واژه‌ای وام‌گرفته از انگلیسی. با کاتاکانا نوشته می‌شود و صدای بلند پایانش را کشیده بگو.",
   "exampleJa": "ラジさんの ジュースです。",
   "exampleFa": "آب‌میوهٔ راج است.",
   "lineRef": "",
   "fsrs": {
    "w": "w-voc-juusu",
    "s": "s-voc-juusu"
   }
  }
 ],
 "grammar": [
  {
   "id": "gr-kono-sono-ano",
   "pattern": "この／その／あの＋N ・ どの＋N",
   "titleFa": "برای اشاره به چیز یا شخص با نامش، پیش از اسم یکی از این سه را می‌گذاری: «この» نزدیک گوینده، «その» نزدیک شنونده، «あの» دور از هر دو؛ با «どの» و همان اسم می‌پرسی «کدام …؟»",
   "lineRefs": [
    "s-n5-lesson-02-l12"
   ],
   "fsrs": {
    "gr": "gr-kono-sono-ano"
   },
   "conceptFa": "اشاره‌گرهایی که با اسم می‌آیند؛ انتخاب هر کدام بر اساس فاصلهٔ چیز از گوینده و شنونده است.",
   "usageFa": "وقتی نام چیز را می‌دانی و می‌خواهی بگویی «این / آن …»؛ برای پرسیدن «کدام …؟» از «どの» با همان اسم استفاده کن.",
   "structureParts": [
    {
     "marker": "この／その／あの",
     "roleFa": "اشاره‌گر پیش از اسم؛ نزدیک گوینده، نزدیک شنونده یا دور از هر دو"
    },
    {
     "marker": "N",
     "roleFa": "اسمی که به آن اشاره می‌کنیم"
    }
   ],
   "keyElements": [
    "この",
    "その",
    "あの",
    "どの"
   ],
   "examples": [
    {
     "ja": "このひとは だれですか。",
     "fa": "این شخص کیست؟"
    },
    {
     "ja": "このひとは ラジさんです。",
     "fa": "این شخص راج است."
    },
    {
     "ja": "そのひとは ラジさんです。",
     "fa": "آن شخصِ نزدیک تو، راج است."
    }
   ],
   "recall": {
    "promptFa": "سه اشاره‌گرِ «این/آن و اسم» و پرسشِ «کدام و اسم» را به ژاپنی به‌یاد بیاور."
   },
   "translation": [
    {
     "fa": "این شخص کیست؟",
     "ja": "このひとは だれですか。"
    },
    {
     "fa": "آن شخصِ نزدیک تو راج است.",
     "ja": "そのひとは ラジさんです。"
    }
   ],
   "fillBlank": [
    {
     "template": "＿＿＿かさは ラジさんのかさです。",
     "answer": "この",
     "noteFa": "چتر در دست گوینده است."
    },
    {
     "template": "＿＿＿かばんは わたしの かばんです。",
     "answer": "あの",
     "noteFa": "کیف آن‌طرف اتاق و دور از هر دو است."
    }
   ]
  },
  {
   "id": "gr-kore-sore-are",
   "pattern": "これ／それ／あれ ・ どれ",
   "titleFa": "برای اشاره به چیز بدون نامش: «これ» نزدیک گوینده، «それ» نزدیک شنونده، «あれ» دور از هر دو؛ با «どれ» می‌پرسی «کدام‌یک؟»",
   "lineRefs": [
    "s-n5-lesson-02-l5"
   ],
   "fsrs": {
    "gr": "gr-kore-sore-are"
   },
   "conceptFa": "اشاره‌گرهای تنها (بدون اسم) برای اشاره به چیز؛ انتخاب بر اساس فاصله از گوینده و شنونده.",
   "usageFa": "وقتی می‌خواهی بگویی «این / آن … است» و نام چیز را در ادامهٔ جمله نمی‌آوری، شکل تنها را به‌کار ببر؛ برای پرسش «کدام‌یک؟» وقتی چند چیز دیده می‌شود، «どれ» می‌پرسی.",
   "structureParts": [
    {
     "marker": "これ／それ／あれ",
     "roleFa": "اشاره‌گر تنها؛ نزدیک گوینده، نزدیک شنونده یا دور از هر دو"
    },
    {
     "marker": "どれ",
     "roleFa": "پرسش «کدام؟»"
    }
   ],
   "keyElements": [
    "これ",
    "それ",
    "あれ",
    "どれ"
   ],
   "examples": [
    {
     "ja": "これ、あしたの しごとの しりょうです。",
     "fa": "این، مدارکِ کارِ فرداست."
    },
    {
     "ja": "これ、しごとの しりょうです。",
     "fa": "این، مدارکِ کار است."
    },
    {
     "ja": "それ、しごとの しりょうです。",
     "fa": "آنِ نزدیک تو، مدارکِ کار است."
    }
   ],
   "recall": {
    "promptFa": "سه اشاره‌گرِ تنها «این/آن» و پرسشِ «کدام؟» را به ژاپنی به‌یاد بیاور."
   },
   "translation": [
    {
     "fa": "این، مدارکِ کار است.",
     "ja": "これ、しごとの しりょうです。"
    },
    {
     "fa": "آنِ نزدیک تو، مدارکِ کار است.",
     "ja": "それ、しごとの しりょうです。"
    }
   ],
   "fillBlank": [
    {
     "template": "＿＿＿は ジュースです。",
     "answer": "これ",
     "noteFa": "لیوان در دست گوینده است."
    },
    {
     "template": "＿＿＿は みずですか。",
     "answer": "それ",
     "noteFa": "لیوان نزدیک شنونده است."
    }
   ]
  }
 ],
 "expressions": [
  {
   "id": "chrk-gomen-kudasai",
   "ja": "ごめんください。",
   "reading": "ごめんください",
   "functionFa": "وقتی به در می‌زنی یا می‌خواهی وارد اتاقی شوی؛ مانند «ببخشید، ممکن است وارد شوم؟»",
   "formalityFa": "مؤدبانه و رایج",
   "replyFa": "«はい。どなたですか» یعنی «بله، چه کسی است؟».",
   "lineRef": "s-n5-lesson-02-l1",
   "fsrs": {
    "chrk": "chrk-chrk-gomen-kudasai"
   }
  },
  {
   "id": "chrk-ojamashimasu",
   "ja": "おじゃまします。",
   "reading": "おじゃまします",
   "functionFa": "هنگام وارد شدن به خانه یا اتاق کسی؛ یعنی «ببخشید که مزاحم می‌شوم»",
   "formalityFa": "مؤدبانه و رایج",
   "replyFa": "پاسخ میزبان به این عبارت: «بفرمایید» (شکل ژاپنی‌اش را کمی بعدتر می‌آموزی).",
   "lineRef": "s-n5-lesson-02-l9",
   "fsrs": {
    "chrk": "chrk-chrk-ojamashimasu"
   }
  },
  {
   "id": "chrk-doozo-haitte",
   "ja": "どうぞ はいってください。",
   "reading": "どうぞ はいってください",
   "functionFa": "دعوت مؤدبانه برای وارد شدن؛ یعنی «بفرمایید داخل»",
   "formalityFa": "مؤدبانه",
   "replyFa": "«おじゃまします» یعنی «ببخشید که مزاحم می‌شوم».",
   "lineRef": "s-n5-lesson-02-l8",
   "fsrs": {
    "chrk": "chrk-chrk-doozo-haitte"
   }
  },
  {
   "id": "chrk-doozo",
   "ja": "どうぞ。",
   "reading": "どうぞ",
   "functionFa": "تعارف کردن چیزی یا جایی به مهمان؛ یعنی «بفرمایید»",
   "formalityFa": "مؤدبانه و کوتاه",
   "replyFa": "مهمان در پاسخ سپاسگزاری می‌کند؛ این عبارت را کمی بعدتر می‌آموزی.",
   "lineRef": "s-n5-lesson-02-l10",
   "fsrs": {
    "chrk": "chrk-chrk-doozo"
   }
  },
  {
   "id": "chrk-arigatou-gozaimasu",
   "ja": "ありがとうございます。",
   "reading": "ありがとうございます",
   "functionFa": "سپاسگزاری مؤدبانه وقتی چیزی به تو می‌دهند یا برایت کاری می‌کنند",
   "formalityFa": "مؤدبانه",
   "replyFa": "«いいえ» یعنی «خواهش می‌کنم».",
   "lineRef": "s-n5-lesson-02-l6",
   "fsrs": {
    "chrk": "chrk-chrk-arigatou-gozaimasu"
   }
  },
  {
   "id": "chrk-itadakimasu",
   "ja": "いただきます。",
   "reading": "いただきます",
   "functionFa": "عبارتی که درست پیش از خوردن یا نوشیدن گفته می‌شود؛ سپاس از آنکه غذا را آماده کرده است.",
   "formalityFa": "رایج و مؤدبانه",
   "replyFa": "پاسخ لازم ندارد؛ گاهی میزبان «どうぞ» تکرار می‌کند.",
   "lineRef": "s-n5-lesson-02-l11",
   "fsrs": {
    "chrk": "chrk-chrk-itadakimasu"
   }
  }
 ],
 "stations": [
  {
   "slug": "stn-l02a-01-anchor",
   "type": "anchor",
   "titleFa": "پیش در خانهٔ یامادا",
   "objectiveFa": "چکیدهٔ مکالمهٔ بازدید را می‌فهمد و می‌گوید راج چرا آمده و چه چیزی آورده است.",
   "core": true,
   "order": 1,
   "prerequisites": [],
   "lineRefs": [
    "s-n5-lesson-02-l1",
    "s-n5-lesson-02-l5",
    "s-n5-lesson-02-l9",
    "s-n5-lesson-02-l12"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-1",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-01-anchor:verify",
    "n5-lesson-02:stn-l02a-01-anchor:gist",
    "n5-lesson-02:stn-l02a-01-anchor:gist",
    "n5-lesson-02:stn-l02a-01-anchor:targeted",
    "n5-lesson-02:stn-l02a-01-anchor:verify",
    "n5-lesson-02:stn-l02a-01-anchor:verify",
    "n5-lesson-02:stn-l02a-01-anchor:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-intro-stn-l02a-01-anchor",
     "titleFa": "",
     "bodyFa": "شب است. راج همکارِ یامادا با چند برگهٔ کاغذ جلوی درِ خانهٔ یامادا ایستاده است. این مکالمه را الان بلد نیستی و کاملاً طبیعی است که هنوز همه‌اش را نفهمی؛ فعلاً فقط ببین چه می‌گذرد. تا پایان این فصل همهٔ جمله‌هایش را می‌فهمی.",
     "conversationRef": "s-n5-lesson-02-l1"
    },
    {
     "kind": "dialogue-player",
     "id": "dp-a0",
     "focusLineRefs": [
      "s-n5-lesson-02-l1",
      "s-n5-lesson-02-l2",
      "s-n5-lesson-02-l3",
      "s-n5-lesson-02-l4",
      "s-n5-lesson-02-l5",
      "s-n5-lesson-02-l6",
      "s-n5-lesson-02-l7",
      "s-n5-lesson-02-l8",
      "s-n5-lesson-02-l9",
      "s-n5-lesson-02-l10",
      "s-n5-lesson-02-l11"
     ],
     "lineTeaching": true
    },
    {
     "kind": "exercise",
     "id": "blk-ex-a1",
     "exerciseIds": [
      "ex-stn-l02a-01-anchor-a1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-a1",
     "titleFa": "موضوع مکالمه",
     "bodyFa": "اول حدس بزن، بعد بخوان. حدسِ غلط اینجا اشکالی ندارد."
    },
    {
     "kind": "exercise",
     "id": "blk-ex-a2",
     "exerciseIds": [
      "ex-stn-l02a-01-anchor-a2"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-a2",
     "titleFa": "مکالمهٔ بازدید",
     "bodyFa": "مکالمه را از اول تا آخر بخوان. فعلاً کافی است بفهمی چه می‌گذرد."
    },
    {
     "kind": "scene",
     "id": "sc-a3",
     "titleFa": "چیزی که راج آورده",
     "bodyFa": "راج برگه‌ها را به یامادا می‌دهد و می‌گوید این چیست. دو واژهٔ رنگی را فعلاً فقط ببین.\nこれ、あしたの しごとの しりょうです。\nعبارت کلیدی: あしたの しごと"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-a4",
     "exerciseIds": [
      "ex-stn-l02a-01-anchor-a4"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-a4",
     "titleFa": "ورودِ مهمان",
     "bodyFa": "راج از کنار یامادا رد می‌شود و وارد خانه می‌شود و در همین لحظه یک جملهٔ کوتاه می‌گوید. معنای دقیق این جمله را در ایستگاه بعد یاد می‌گیری.\nおじゃまします。\nعبارت کلیدی: おじゃまします"
    },
    {
     "kind": "dialogue-player",
     "id": "dp-a5",
     "focusLineRefs": [
      "s-n5-lesson-02-l12"
     ],
     "lineTeaching": true
    },
    {
     "kind": "exercise",
     "id": "blk-ex-a6",
     "exerciseIds": [
      "ex-stn-l02a-01-anchor-a6"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-a6",
     "titleFa": "جمع‌بندی",
     "bodyFa": "این مکالمه را الان لازم نیست بتوانی بازسازی کنی؛ ولی می‌دانی چه می‌گذرد."
    },
    {
     "kind": "wrap-up",
     "id": "wrap-a6",
     "titleFa": "آنچه در این صحنه دیدی",
     "itemsFa": [
      "راج با یک عبارت مؤدبانه در را می‌زند و یامادا دعوتش می‌کند.",
      "راج چیزی برای کارِ فردا آورده و یامادا برای آن سپاسگزاری می‌کند.",
      "در پایان، راج به یک شخص در عکس اشاره می‌کند و می‌پرسد کیست."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-02-door",
   "type": "expression",
   "titleFa": "دو عبارتِ مهمان",
   "objectiveFa": "دو عبارت «پشت در» و «هنگام ورود» را در موقعیت درست به‌کار می‌برد و کارکرد هر کدام را از دیگری جدا می‌کند.",
   "core": true,
   "order": 2,
   "prerequisites": [
    "stn-l02a-01-anchor"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l1",
    "s-n5-lesson-02-l9"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-2",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-02-door:encounter",
    "n5-lesson-02:stn-l02a-02-door:encounter",
    "n5-lesson-02:stn-l02a-02-door:form",
    "n5-lesson-02:stn-l02a-02-door:meaning",
    "n5-lesson-02:stn-l02a-02-door:situation",
    "n5-lesson-02:stn-l02a-02-door:register",
    "n5-lesson-02:stn-l02a-02-door:build",
    "n5-lesson-02:stn-l02a-02-door:exit"
   ],
   "estMinutes": 6,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "پشت درِ بسته",
     "bodyFa": "راج شب به خانهٔ یامادا آمده و در بسته است. جملهٔ اولش کوتاه است و در درس قبل ندیده‌ای. این جمله را فعلاً فقط ببین؛ کارکردش را همین‌جا با هم بررسی می‌کنیم.\nごめんください。\nعبارت کلیدی: ごめんください"
    },
    {
     "kind": "expression-card",
     "id": "ecard-chrk-gomen-kudasai",
     "expressionId": "chrk-gomen-kudasai"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-e1",
     "exerciseIds": [
      "ex-stn-l02a-02-door-e1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-f0",
     "titleFa": "شکل دو عبارت",
     "bodyFa": "هر دو عبارت با کانا نوشته می‌شوند و کانجی ندارند. هر کدام را یک‌جا و بدون مکث بخوان و مثل یک واژهٔ بلند به‌خاطر بسپار.\nごめんください。 おじゃまします。"
    },
    {
     "kind": "expression-card",
     "id": "ecard-chrk-ojamashimasu",
     "expressionId": "chrk-ojamashimasu"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1a",
     "exerciseIds": [
      "ex-stn-l02a-02-door-m1a"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "هنگام ورود",
     "bodyFa": "یامادا در را باز می‌کند و راج را به داخل دعوت می‌کند. راج هنگام وارد شدن به خانه این عبارت را می‌گوید؛ یعنی «ببخشید که مزاحم می‌شوم» و ادبِ مهمان است.\nおじゃまします。\nعبارت کلیدی: おじゃまします"
    },
    {
     "kind": "scene",
     "id": "sc-r1",
     "titleFa": "ادب و پاسخ میزبان",
     "bodyFa": "هر دو عبارت مؤدبانه‌اند و برای همکار، استاد و همسایه هم مناسب‌اند. در مکالمه، میزبان پشت در پرسید چه کسی آمده است و بعد مهمان را به داخل دعوت کرد؛ آن دعوت را بعدتر یاد می‌گیری."
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-02-door-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "やまだ： ＿＿ ラジ： はい。どなたですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-02-door-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "آنچه در این بخش دیدی",
     "itemsFa": [
      "پشت درِ بسته و پیش از ورود: «ごめんください。»",
      "هنگام وارد شدن به خانه یا اتاق کسی: «おじゃまします。»",
      "هر دو مؤدبانه‌اند؛ میزبان به «ごめんください» با پرسشِ «چه کسی است؟» جواب می‌دهد و بعد مهمان را به داخل دعوت می‌کند."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-03-vocab-onaji",
   "type": "vocab",
   "titleFa": "راج از همان شرکت",
   "objectiveFa": "در جمله‌های کوتاه واژه‌های «همان»، «شرکت» و نشانِ پیوند دو اسم را به‌کار می‌برد و عبارت «کارمندِ همان شرکت» را به ژاپنی می‌سازد.",
   "core": true,
   "order": 3,
   "prerequisites": [
    "stn-l02a-01-anchor",
    "stn-l02a-02-door"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l3"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-3",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-03-vocab-onaji:encounter",
    "n5-lesson-02:stn-l02a-03-vocab-onaji:meaning",
    "n5-lesson-02:stn-l02a-03-vocab-onaji:situation",
    "n5-lesson-02:stn-l02a-03-vocab-onaji:collocation",
    "n5-lesson-02:stn-l02a-03-vocab-onaji:build",
    "n5-lesson-02:stn-l02a-03-vocab-onaji:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "معرفیِ راج پشت در",
     "bodyFa": "یامادا پرسیده است چه کسی پشت در ایستاده. راج با یک جملهٔ کوتاه خودش را معرفی می‌کند و می‌گوید از همان‌جایی کار می‌کند که یامادا. سه واژهٔ تازهٔ این جمله را در ادامه ببین.\nこんにちは、おなじ かいしゃの ラジです。\nعبارت کلیدی: おなじ かいしゃの"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-onaji",
     "wordId": "voc-onaji"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-kaisha",
     "wordId": "voc-kaisha"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-no",
     "wordId": "voc-no"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-03-vocab-onaji-m1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-m1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "やまださんは ＿＿ の ひとです。"
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "دو اسم، یک نشان",
     "bodyFa": "در این درس «の» بین دو اسم می‌نشیند و اسم اول را به دومی وصل می‌کند: «会社の ひと» یعنی «کارمندِ شرکت». دقت کن که در ژاپنی اول «شرکت» می‌آید و بعد «کارمند»، ولی در فارسی برعکس است.\n会社の ひとです。\nかいしゃの ひとです。\nعبارت کلیدی: の"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-c1",
     "exerciseIds": [
      "ex-stn-l02a-03-vocab-onaji-c1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-c1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "ラジさん ＿＿ かいしゃです。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-03-vocab-onaji-b1"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-03-vocab-onaji-x1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-x1",
     "titleFa": "جمع‌بندی",
     "bodyFa": "حالا هر سه واژهٔ این بخش را با هم به‌کار می‌بری. به ترتیب اسم‌ها دقت کن: در ژاپنی اسمی که دربارهٔ آن حرف می‌زنیم آخر می‌آید و در فارسی اول."
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "آنچه در این بخش دیدی",
     "itemsFa": [
      "«同じ» یعنی «همان» و در این درس پیش از اسم می‌آید: «同じ 会社» یعنی «همان شرکت».",
      "«会社» یعنی «شرکت»؛ راج و یامادا در یک شرکت کار می‌کنند.",
      "«の» دو اسم را به هم وصل می‌کند و ترتیب با فارسی برعکس است: «会社の ひと» یعنی «کارمندِ شرکت»."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-04-vocab-aa",
   "type": "vocab",
   "titleFa": "واکنشِ یامادا، واژهٔ فردا",
   "objectiveFa": "در جمله‌های کوتاه واژهٔ «آه» را با «ああ» و «فردا» را با «明日» و «は» به‌کار می‌برد و «ああ» را از «はい» و «そうですか» جدا می‌کند.",
   "core": true,
   "order": 4,
   "prerequisites": [
    "stn-l02a-03-vocab-onaji"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l4",
    "s-n5-lesson-02-l5"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-4",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-04-vocab-aa:encounter",
    "n5-lesson-02:stn-l02a-04-vocab-aa:meaning",
    "n5-lesson-02:stn-l02a-04-vocab-aa:situation",
    "n5-lesson-02:stn-l02a-04-vocab-aa:collocation",
    "n5-lesson-02:stn-l02a-04-vocab-aa:build",
    "n5-lesson-02:stn-l02a-04-vocab-aa:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "یامادا راج را شناخت",
     "bodyFa": "یامادا نام راج را شنیده و او را می‌شناسد. پیش از سلام‌کردن یک واژهٔ کوتاه می‌گوید که نشان می‌دهد راج را شناخته است. این واژه را در جمله پیدا کن.\nああ、ラジさん、こんにちは。\nعبارت کلیدی: ああ"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-aa",
     "wordId": "voc-aa"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-ashita",
     "wordId": "voc-ashita"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-04-vocab-aa-m1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-m1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ わかりました。"
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "برگه‌های راج برای فردا",
     "bodyFa": "راج می‌گوید این برگه‌ها برای کارِ فردا هستند. وقتی «فردا» موضوعِ جمله باشد، با «は» می‌آید: «明日は 会社です。» یعنی «فردا در شرکت هستم». وقتی اسمی را توصیف می‌کند، با «の» می‌آید؛ در جملهٔ راج این شکل را دیدی.\nこれ、あしたの しごとの しりょうです。\nعبارت کلیدی: あした"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-c1",
     "exerciseIds": [
      "ex-stn-l02a-04-vocab-aa-c1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-c1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ は だいがくですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-04-vocab-aa-b1"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-04-vocab-aa-x1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-x1",
     "titleFa": "جمع‌بندی",
     "bodyFa": "در این بخش دو واژه را دیدی: واژهٔ واکنشِ یامادا و واژهٔ «فردا». به جای «明日» در جمله و به نشانه‌ای که پس از آن می‌آید دقت کن."
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "آنچه در این بخش دیدی",
     "itemsFa": [
      "واژهٔ واکنش: وقتی کسی را می‌شناسی یا چیزی را می‌فهمی، با «ああ» نشان می‌دهی؛ مثل «ああ、ラジさん、こんにちは。»",
      "«明日» یعنی «فردا». وقتی موضوعِ جمله است با «は» می‌آید: «明日は 会社です。» یعنی «فردا در شرکت هستم».",
      "وقتی «明日» اسمی را توصیف می‌کند با «の» می‌آید؛ مثل جملهٔ راج."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-05-vocab-shigoto",
   "type": "vocab",
   "titleFa": "کارِ فردا و مدارکش",
   "objectiveFa": "واژه‌های «کار» و «مدارک» را از هم و از «شرکت» تشخیص می‌دهد و با نشانِ پیوند عبارت «مدارکِ کار» را به ژاپنی می‌سازد.",
   "core": true,
   "order": 5,
   "prerequisites": [
    "stn-l02a-04-vocab-aa"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l5"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-5",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-05-vocab-shigoto:encounter",
    "n5-lesson-02:stn-l02a-05-vocab-shigoto:meaning",
    "n5-lesson-02:stn-l02a-05-vocab-shigoto:situation",
    "n5-lesson-02:stn-l02a-05-vocab-shigoto:situation",
    "n5-lesson-02:stn-l02a-05-vocab-shigoto:collocation",
    "n5-lesson-02:stn-l02a-05-vocab-shigoto:build",
    "n5-lesson-02:stn-l02a-05-vocab-shigoto:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "برگه‌هایی برای کارِ فردا",
     "bodyFa": "راج چیزی را به یامادا می‌دهد و در همان جمله می‌گوید آن چیست و برای کِی. دو واژهٔ این جمله را ببین: یکی چیزی است که آورده و دیگری کاری که برای آن آورده است.\nこれ、あしたの しごとの しりょうです。\nعبارت کلیدی: しごとの しりょう"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-shigoto",
     "wordId": "voc-shigoto"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-shiryoo",
     "wordId": "voc-shiryoo"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-05-vocab-shigoto-m1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "کار و جایی که در آن کار می‌کنی",
     "bodyFa": "«仕事» کاری است که انجام می‌دهی و «会社» جایی است که در آن کار می‌کنی. راج و یامادا همکارند؛ یعنی در یک شرکت کار می‌کنند.\n会社の 仕事です。\nかいしゃの しごとです。\nعبارت کلیدی: 仕事"
    },
    {
     "kind": "scene",
     "id": "sc-s2",
     "titleFa": "برگه‌ها و فایل‌های کار",
     "bodyFa": "«資料» برگه‌ها و فایل‌هایی است که برای یک کار لازم است. راج آن‌ها را برای کارِ فردا آورده است؛ «仕事» کاری است که انجام می‌دهی و «資料» چیزی که برای آن کار لازم داری.\nやまださんの 仕事の 資料です。\nやまださんの しごとの しりょうです。\nعبارت کلیدی: 資料"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-c1",
     "exerciseIds": [
      "ex-stn-l02a-05-vocab-shigoto-c1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-c1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "あしたの ＿＿ です。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-05-vocab-shigoto-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "かいしゃの ＿＿"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-05-vocab-shigoto-x1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-x1",
     "titleFa": "جمع‌بندی",
     "bodyFa": "در این جمله «仕事» با «会社» زنجیر شده و «明日» هم به کار رفته. جمله را بخش‌به‌بخش به فارسی ترجمه کن و به ترتیب اسم‌ها دقت کن."
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "آنچه در این بخش دیدی",
     "itemsFa": [
      "«仕事» کاری است که انجام می‌دهی؛ «会社» جایی است که در آن کار می‌کنی.",
      "«資料» برگه‌ها و اطلاعاتِ لازم برای کار است: «仕事の 資料» یعنی «مدارکِ کار».",
      "چند اسم را می‌توان با «の» زنجیر کرد: «会社の 仕事の 資料» یعنی «مدارکِ کارِ شرکت»."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-06-vocab-hairu",
   "type": "vocab",
   "titleFa": "دعوت به داخل و چای مهمان",
   "objectiveFa": "در جمله‌های کوتاهِ خانهٔ یامادا، «はいる» را با معنای «وارد شدن» بازمی‌شناسد و واژهٔ «おちゃ» را در جمله‌های «…です» به‌کار می‌برد.",
   "core": true,
   "order": 6,
   "prerequisites": [
    "stn-l02a-05-vocab-shigoto"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l8",
    "s-n5-lesson-02-l10"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-6",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-06-vocab-hairu:encounter",
    "n5-lesson-02:stn-l02a-06-vocab-hairu:form",
    "n5-lesson-02:stn-l02a-06-vocab-hairu:meaning",
    "n5-lesson-02:stn-l02a-06-vocab-hairu:meaning",
    "n5-lesson-02:stn-l02a-06-vocab-hairu:situation",
    "n5-lesson-02:stn-l02a-06-vocab-hairu:collocation",
    "n5-lesson-02:stn-l02a-06-vocab-hairu:build",
    "n5-lesson-02:stn-l02a-06-vocab-hairu:build",
    "n5-lesson-02:stn-l02a-06-vocab-hairu:exit"
   ],
   "estMinutes": 7,
   "estLoad": "medium",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "دعوت یامادا",
     "bodyFa": "یامادا در را باز نگه داشته است و به راج اشاره می‌کند که بیاید داخل. واژهٔ کلیدی این دعوت، فعل تازه‌ای است که در همین بخش می‌بینی و معنایش را می‌آموزی.\nどうぞ はいってください。\nعبارت کلیدی: はいって"
    },
    {
     "kind": "scene",
     "id": "sc-f1",
     "titleFa": "شکل اصلی واژه",
     "bodyFa": "این واژه یک فعل است و شکل اصلی‌اش «はいる» است. یامادا در دعوتش شکل دیگری از همین فعل را به‌کار می‌برد که بعداً می‌آموزی؛ فعلاً آن را با «はい» (بله) اشتباه نگیر.\nはいる\nعبارت کلیدی: はいる"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-hairu",
     "wordId": "voc-hairu"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-ocha",
     "wordId": "voc-ocha"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-06-vocab-hairu-m1"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m2",
     "exerciseIds": [
      "ex-stn-l02a-06-vocab-hairu-m2"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "تعارف چای",
     "bodyFa": "راج داخل خانه شده و کنار میز نشسته است. یامادا چای را جلوی او می‌گذارد و با یک جملهٔ کوتاه تعارف می‌کند. واژهٔ کلیدی همان نوشیدنی است که در این بخش دیدی.\nおちゃです。どうぞ。\nعبارت کلیدی: おちゃ"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-c1",
     "exerciseIds": [
      "ex-stn-l02a-06-vocab-hairu-c1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-c1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "やまださん ＿＿ おちゃです。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-06-vocab-hairu-b1"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b2",
     "exerciseIds": [
      "ex-stn-l02a-06-vocab-hairu-b2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-06-vocab-hairu-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: دعوت به داخل و چای",
     "itemsFa": [
      "«はいる» فعل «وارد شدن» است؛ فعلاً آن را در شکل «はいる» می‌شناسی و در دعوتِ یامادا در شکل «はいって» می‌بینی.",
      "«おちゃ» یعنی چای؛ یامادا هنگام تعارف می‌گوید «おちゃです。» یعنی «چای است».",
      "برای گفتن «چایِ راج» صاحب اول می‌آید: «ラジさんの おちゃ»."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-07-vocab-dare",
   "type": "vocab",
   "titleFa": "پرسش دربارهٔ شخصِ عکس",
   "objectiveFa": "با واژهٔ «だれ» دربارهٔ شخصِ یک عکس می‌پرسد و در جملهٔ کوتاه با نشانِ پیوند، واژهٔ «しゃしん» را به‌کار می‌برد.",
   "core": true,
   "order": 7,
   "prerequisites": [
    "stn-l02a-06-vocab-hairu"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l12"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-7",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-07-vocab-dare:encounter",
    "n5-lesson-02:stn-l02a-07-vocab-dare:meaning",
    "n5-lesson-02:stn-l02a-07-vocab-dare:meaning",
    "n5-lesson-02:stn-l02a-07-vocab-dare:situation",
    "n5-lesson-02:stn-l02a-07-vocab-dare:register",
    "n5-lesson-02:stn-l02a-07-vocab-dare:build",
    "n5-lesson-02:stn-l02a-07-vocab-dare:build",
    "n5-lesson-02:stn-l02a-07-vocab-dare:exit"
   ],
   "estMinutes": 6,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "پرسش آخرِ راج",
     "bodyFa": "راج چای را گرفته و به عکسِ قدیمیِ خانوادهٔ یامادا روی میز نگاه می‌کند. او در عکس یک نفر را نمی‌شناسد و به او اشاره می‌کند؛ می‌خواهد بپرسد آن شخص کیست.\nこのひとは だれですか。\nعبارت کلیدی: だれ"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-dare",
     "wordId": "voc-dare"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-shashin",
     "wordId": "voc-shashin"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-07-vocab-dare-m1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-m1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "やまださんは ＿＿ ですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m2",
     "exerciseIds": [
      "ex-stn-l02a-07-vocab-dare-m2"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "عکس روی میز",
     "bodyFa": "روی میز خانهٔ یامادا، پیشِ روی راج، عکسِ قدیمیِ خانوادهٔ یامادا است. در ژاپنی اول صاحبِ عکس می‌آید و بعد واژهٔ «عکس»؛ این جمله یعنی «این عکسِ یامادا است».\nやまださんの しゃしんです。\nعبارت کلیدی: しゃしん"
    },
    {
     "kind": "scene",
     "id": "sc-r1",
     "titleFa": "پرسش مؤدبانه از شخص",
     "bodyFa": "بین همکاران و دوستان از «だれ» استفاده می‌شود. در فصل قبل «あのかたは どなたですか» را دیدی که مؤدبانه‌تر است؛ برای کسی که با او رسمی حرف می‌زنی «どなたですか» مناسب‌تر است."
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-07-vocab-dare-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "ラジさんの ＿＿ です。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b2",
     "exerciseIds": [
      "ex-stn-l02a-07-vocab-dare-b2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-07-vocab-dare-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: پرسش «چه کسی» و عکس",
     "itemsFa": [
      "«だれ» واژهٔ پرسش «چه کسی» است و پیش از «ですか» می‌آید: «ラジさんは だれですか。» یعنی «کدام‌یک راج است؟»",
      "«しゃしん» یعنی عکس؛ برای گفتن «عکسِ راج» اول صاحب می‌آید: «ラジさんの しゃしん».",
      "بین همکاران و دوستان «だれ» طبیعی است؛ برای مؤدبانه‌تر بودن «どなたですか» را به‌کار ببر."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-08-vocab-kasa",
   "type": "vocab",
   "titleFa": "چترِ خانه و کیفِ مهمان",
   "objectiveFa": "در جملهٔ کوتاهِ مالکیت، «かさ» و «かばん» را به‌کار می‌برد و این دو واژهٔ هم‌آغاز را از هم جدا می‌کند.",
   "core": true,
   "order": 8,
   "prerequisites": [
    "stn-l02a-07-vocab-dare"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l5"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-8",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-08-vocab-kasa:encounter",
    "n5-lesson-02:stn-l02a-08-vocab-kasa:meaning",
    "n5-lesson-02:stn-l02a-08-vocab-kasa:meaning",
    "n5-lesson-02:stn-l02a-08-vocab-kasa:situation",
    "n5-lesson-02:stn-l02a-08-vocab-kasa:collocation",
    "n5-lesson-02:stn-l02a-08-vocab-kasa:build",
    "n5-lesson-02:stn-l02a-08-vocab-kasa:build",
    "n5-lesson-02:stn-l02a-08-vocab-kasa:exit"
   ],
   "estMinutes": 6,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "کیفِ مهمان",
     "bodyFa": "راج مدارک را در کیفش آورده بود. حالا مدارک روی میز است و کیفِ راج روی صندلیِ کنارِ او افتاده است. یامادا به کیف اشاره می‌کند و می‌پرسد آیا آن کیف مالِ راج است.\nラジさんの かばんですか。\nعبارت کلیدی: かばん"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-kasa",
     "wordId": "voc-kasa"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-kaban",
     "wordId": "voc-kaban"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-08-vocab-kasa-m1"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m2",
     "exerciseIds": [
      "ex-stn-l02a-08-vocab-kasa-m2"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-m2",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "わたしの ＿＿ です。"
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "کیفِ راج و چترِ یامادا",
     "bodyFa": "راج این جمله را همان اولِ ورود گفت، وقتی مدارک را از کیفش بیرون آورد. حالا مدارک روی میز است، کیفِ راج روی صندلیِ کنارش و چترِ یامادا در جای‌چترِ کنار در.\nこれ、あしたの しごとの しりょうです。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-c1",
     "exerciseIds": [
      "ex-stn-l02a-08-vocab-kasa-c1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-c1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "やまださんの ＿＿ ですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-08-vocab-kasa-b1"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b2",
     "exerciseIds": [
      "ex-stn-l02a-08-vocab-kasa-b2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-08-vocab-kasa-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: چتر و کیف با نشانِ پیوند",
     "itemsFa": [
      "«かさ» یعنی چتر و «かばん» یعنی کیف؛ خوانش‌شان را جدا یاد بگیر.",
      "برای گفتن «چترِ یامادا» صاحب اول می‌آید: «やまださんの かさ»؛ برای «کیفِ من» می‌گویی «わたしの かばん».",
      "با «では ありません» رد می‌کنی: «わたしの かばんでは ありません» یعنی «کیفِ من نیست»."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-09-vocab-zasshi",
   "type": "vocab",
   "titleFa": "مجله و روزنامه",
   "objectiveFa": "در جملهٔ کوتاه، «ざっし» و «しんぶん» را به‌کار می‌برد و مجله را از روزنامه و مدارکِ کار جدا می‌کند.",
   "core": true,
   "order": 9,
   "prerequisites": [
    "stn-l02a-08-vocab-kasa"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l5"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-9",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-09-vocab-zasshi:encounter",
    "n5-lesson-02:stn-l02a-09-vocab-zasshi:meaning",
    "n5-lesson-02:stn-l02a-09-vocab-zasshi:meaning",
    "n5-lesson-02:stn-l02a-09-vocab-zasshi:situation",
    "n5-lesson-02:stn-l02a-09-vocab-zasshi:build",
    "n5-lesson-02:stn-l02a-09-vocab-zasshi:build",
    "n5-lesson-02:stn-l02a-09-vocab-zasshi:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "چیزهای روی میز",
     "bodyFa": "مدارکِ کار، که راج در کیفش آورده بود، حالا روی میزِ یامادا است. کنار مدارک یک مجلهٔ رنگی و روزنامهٔ امروز دیده می‌شود. نامِ ژاپنی این دو چیزِ چاپی، موضوع این بخش است.\nこれ、あしたの しごとの しりょうです。"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-zasshi",
     "wordId": "voc-zasshi"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-shimbun",
     "wordId": "voc-shimbun"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-09-vocab-zasshi-m1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-m1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ です。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m2",
     "exerciseIds": [
      "ex-stn-l02a-09-vocab-zasshi-m2"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "نشریهٔ روزانه و ماهانه",
     "bodyFa": "روزنامه معمولاً هر روز چاپ می‌شود و خبرهای تازه دارد. مجله معمولاً هفتگی یا ماهانه است و تصویرهای رنگی بیشتری دارد. هر دو را روی میز خانه، در کیوسک و در قطار می‌بینی."
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-09-vocab-zasshi-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "わたしの ＿＿ です。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b2",
     "exerciseIds": [
      "ex-stn-l02a-09-vocab-zasshi-b2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-09-vocab-zasshi-x1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-x1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "ラジ： やまださんの ＿＿ ですか。"
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: مجله و روزنامه",
     "itemsFa": [
      "«ざっし» یعنی مجله؛ نشریه‌ای رنگی که معمولاً هفتگی یا ماهانه چاپ می‌شود.",
      "«しんぶん» یعنی روزنامه؛ هر روز چاپ می‌شود و خبرهای تازه دارد.",
      "هر دو اسم‌اند و مثل بقیهٔ اسم‌ها با «です» می‌آیند: «わたしの ざっしです。»"
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-10-vocab-drinks",
   "type": "vocab",
   "titleFa": "آب، چای سیاه و آب‌میوه",
   "objectiveFa": "در جملهٔ کوتاه، نوشیدنی‌های «みず»، «こうちゃ» و «ジュース» را نام می‌برد و چای سیاه را از چایِ سبز جدا می‌کند.",
   "core": true,
   "order": 10,
   "prerequisites": [
    "stn-l02a-09-vocab-zasshi"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l10"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-10",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-10-vocab-drinks:encounter",
    "n5-lesson-02:stn-l02a-10-vocab-drinks:meaning",
    "n5-lesson-02:stn-l02a-10-vocab-drinks:meaning",
    "n5-lesson-02:stn-l02a-10-vocab-drinks:situation",
    "n5-lesson-02:stn-l02a-10-vocab-drinks:build",
    "n5-lesson-02:stn-l02a-10-vocab-drinks:build",
    "n5-lesson-02:stn-l02a-10-vocab-drinks:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "نوشیدنی‌های روی میز",
     "bodyFa": "یامادا چای را تعارف می‌کند. روی میزِ او نوشیدنی‌های دیگری هم دیده می‌شود: آب، چای سیاه و آب‌میوه. نام ژاپنی این سه را یاد می‌گیری و «چای سیاه» را از «چای» جدا می‌کنی.\nおちゃです。どうぞ。\nعبارت کلیدی: おちゃ"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-mizu",
     "wordId": "voc-mizu"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-koocha",
     "wordId": "voc-koocha"
    },
    {
     "kind": "vocab-card",
     "id": "wcard-voc-juusu",
     "wordId": "voc-juusu"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-10-vocab-drinks-m1"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m2",
     "exerciseIds": [
      "ex-stn-l02a-10-vocab-drinks-m2"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-m2",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ です。"
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "چایِ سبز، چایِ سیاه و دو نوشیدنیِ دیگر",
     "bodyFa": "«おちゃ» که یامادا تعارف کرد، معمولاً چایِ سبز ژاپنی است و حرفِ نخستش نشانهٔ ادب است. «こうちゃ» چای سیاه است و با برگ‌های تخمیرشده دم می‌شود. «みず» آب است و «ジュース» با کاتاکانا نوشته می‌شود."
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-10-vocab-drinks-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "ラジさんの ＿＿ ですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b2",
     "exerciseIds": [
      "ex-stn-l02a-10-vocab-drinks-b2"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b2",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "ラジ： ジュースですか。 やまだ： いいえ、 ＿＿ です。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-10-vocab-drinks-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: سه نوشیدنی",
     "itemsFa": [
      "«みず» یعنی آب؛ مایعِ بی‌رنگ و بی‌مزه.",
      "«こうちゃ» یعنی چای سیاه و با «おちゃ» که معمولاً چای سبز است فرق دارد.",
      "«ジュース» یعنی آب‌میوه؛ وام‌واژه‌ای که با کاتاکانا نوشته می‌شود."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-11-grammar-kono",
   "type": "grammar",
   "titleFa": "اشاره با نامِ چیز",
   "objectiveFa": "با یکی از سه اشاره‌گر پیش از نام چیز، بر اساس فاصلهٔ آن چیز به او اشاره می‌کند و با اشاره‌گرِ پرسش می‌پرسد کدام است.",
   "core": true,
   "order": 11,
   "prerequisites": [
    "stn-l02a-10-vocab-drinks",
    "stn-l02a-07-vocab-dare"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l12"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-11",
   "teachesConcepts": [
    "gr-kono-sono-ano",
    "n5-lesson-02:stn-l02a-11-grammar-kono:notice",
    "n5-lesson-02:stn-l02a-11-grammar-kono:function",
    "n5-lesson-02:stn-l02a-11-grammar-kono:function",
    "n5-lesson-02:stn-l02a-11-grammar-kono:form",
    "n5-lesson-02:stn-l02a-11-grammar-kono:examples",
    "n5-lesson-02:stn-l02a-11-grammar-kono:contrast",
    "n5-lesson-02:stn-l02a-11-grammar-kono:build",
    "n5-lesson-02:stn-l02a-11-grammar-kono:build",
    "n5-lesson-02:stn-l02a-11-grammar-kono:exit"
   ],
   "estMinutes": 7,
   "estLoad": "medium",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "rule-card",
     "id": "rc-k0",
     "patternJa": "このひとは だれですか。",
     "titleFa": "آخرین پرسش راج",
     "bodyFa": "راج به عکسی روی میز نگاه می‌کند، به یکی از افرادش اشاره می‌کند و می‌پرسد چه کسی است. به بخش رنگی توجه کن.\nこのひとは だれですか。"
    },
    {
     "kind": "rule-card",
     "id": "rc-k1",
     "patternJa": "この／その／あの＋N ・ どの＋N",
     "titleFa": "پیش از نام، یک اشاره‌گر",
     "bodyFa": "وقتی نام چیزی یا کسی را می‌دانی و می‌خواهی بگویی «این …» یا «آن …»، پیش از نامش یک اشاره‌گر می‌گذاری. کدام اشاره‌گر؟ به فاصلهٔ آن چیز از تو و از شنونده بستگی دارد.\nこの／その／あの＋N ・ どの＋N"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-k2",
     "exerciseIds": [
      "ex-stn-l02a-11-grammar-kono-k2"
     ]
    },
    {
     "kind": "rule-card",
     "id": "rc-k3",
     "patternJa": "この／その／あの＋N ・ どの＋N",
     "titleFa": "اشاره‌گرها و فاصله‌ها",
     "bodyFa": "به جدول نگاه کن: هر اشاره‌گر پیش از نام یک چیز یا شخص می‌نشیند. انتخابت با فاصلهٔ آن چیز از گوینده و شنونده تعیین می‌شود؛ برای «کدام …؟» هم نام چیز را می‌آوری.",
     "structureTable": {
      "headers": [
       "اشاره‌گر",
       "فاصله",
       "مثال"
      ],
      "rows": [
       [
        "この",
        "نزدیک گوینده",
        "このかさ"
       ],
       [
        "その",
        "نزدیک شنونده",
        "そのかさ"
       ],
       [
        "あの",
        "دور از گوینده و شنونده",
        "あのかさ"
       ],
       [
        "どの",
        "پرسشِ «کدام …؟»",
        "どのしんぶんですか。"
       ]
      ],
      "dir": "ltr"
     }
    },
    {
     "kind": "example-set",
     "id": "ex-k4",
     "examples": [
      {
       "id": "k4-e0",
       "role": "anchor",
       "ja": "このひとは だれですか。",
       "reading": "このひとは だれですか。",
       "fa": "این شخص کیست؟"
      },
      {
       "id": "k4-e1",
       "role": "near",
       "ja": "このひとは ラジさんです。",
       "reading": "このひとは ラジさんです。",
       "fa": "این شخص راج است."
      },
      {
       "id": "k4-e2",
       "role": "varied",
       "ja": "そのひとは ラジさんです。",
       "reading": "そのひとは ラジさんです。",
       "fa": "آن شخصِ نزدیک تو، راج است."
      },
      {
       "id": "k4-e3",
       "role": "faded",
       "ja": "＿＿ ひとは ラジさんです。",
       "reading": "＿＿ ひとは ラジさんです。",
       "fa": "آن شخصِ نزدیک تو، راج است."
      }
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-k5",
     "exerciseIds": [
      "ex-stn-l02a-11-grammar-kono-k5"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-k5",
     "titleFa": "دو خطای رایج",
     "bodyFa": "«どの» تنها نمی‌ماند و باید پیش از اسم بیاید: «どの ですか。» نادرست است و «どのしんぶんですか。» درست است. فاصلهٔ چیز را هم بسنج: عکس در دست خودت است، پس «そのしゃしんは わたしの しゃしんです。» نادرست است و «このしゃしんは わたしの しゃしんです。» درست است؛ با عکسِ نزدیک شنونده جملهٔ اول درست می‌شود.\n＿＿ わたしの かばんです。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-11-grammar-kono-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ ですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b2",
     "exerciseIds": [
      "ex-stn-l02a-11-grammar-kono-b2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-11-grammar-kono-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: اشاره با نام چیز",
     "itemsFa": [
      "«この» برای چیزی نزدیک خودت، «その» برای چیزی نزدیک شنونده و «あの» برای چیزی دور از هر دو.",
      "این اشاره‌گرها پیش از نام چیز یا شخص می‌آیند و در این درس با نام می‌مانند.",
      "برای پرسیدن «کدام …؟»، «どの» را با همان نام بیاور: «どのしんぶんですか。»"
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-12-invite",
   "type": "expression",
   "titleFa": "بفرمایید داخل، بفرمایید",
   "objectiveFa": "دو عبارت «بفرمایید داخل» و «بفرمایید» را هنگام فراخواندن مهمان به ورود و تعارف چیزی به‌کار می‌برد.",
   "core": true,
   "order": 12,
   "prerequisites": [
    "stn-l02a-11-grammar-kono",
    "stn-l02a-06-vocab-hairu"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l8",
    "s-n5-lesson-02-l10"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-12",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-12-invite:encounter",
    "n5-lesson-02:stn-l02a-12-invite:encounter",
    "n5-lesson-02:stn-l02a-12-invite:meaning",
    "n5-lesson-02:stn-l02a-12-invite:situation",
    "n5-lesson-02:stn-l02a-12-invite:register",
    "n5-lesson-02:stn-l02a-12-invite:build",
    "n5-lesson-02:stn-l02a-12-invite:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "یامادا در را باز نگه داشته",
     "bodyFa": "به آغاز مکالمه نگاه کن: راج هنوز پشت در ایستاده و یامادا در را برایش باز نگه داشته است. یامادا این جمله را برای فراخواندن راج به داخل می‌گوید. کل جمله را یک‌جا به یاد بسپار.\nどうぞ はいってください。\nعبارت کلیدی: どうぞ はいってください"
    },
    {
     "kind": "scene",
     "id": "sc-e1",
     "titleFa": "چای تعارف می‌شود",
     "bodyFa": "راج داخل خانه است و یامادا چای را جلویش می‌گذارد. این بار فقط «どうぞ。» را می‌گوید: کوتاه و مؤدبانه، یعنی «بفرمایید». همان واژهٔ آغازِ جملهٔ دعوت است.\nおちゃです。どうぞ。\nعبارت کلیدی: どうぞ"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-12-invite-m1"
     ]
    },
    {
     "kind": "expression-card",
     "id": "ecard-chrk-doozo-haitte",
     "expressionId": "chrk-doozo-haitte"
    },
    {
     "kind": "expression-card",
     "id": "ecard-chrk-doozo",
     "expressionId": "chrk-doozo"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-s1",
     "exerciseIds": [
      "ex-stn-l02a-12-invite-s1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "みずです。 ＿＿"
    },
    {
     "kind": "scene",
     "id": "sc-r1",
     "titleFa": "مؤدبانه، از سوی میزبان",
     "bodyFa": "هر دو جمله مؤدبانه‌اند، اما گوینده‌هایشان فرق دارند: «どうぞ はいってください。» را میزبان می‌گوید و مهمان در پاسخ «おじゃまします。» را می‌گوید که پیش‌تر آموختی. در پاسخ به تعارف چیزی هم مهمان سپاس می‌گوید؛ عبارت سپاس را کمی بعد می‌آموزی.\nどうぞ はいってください。 → おじゃまします。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-12-invite-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "キムさん： ＿＿ ラジさん： おじゃまします。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-12-invite-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: دعوت و تعارف",
     "itemsFa": [
      "میزبان پشت در «どうぞ はいってください。» را می‌گوید و یعنی «بفرمایید داخل».",
      "«どうぞ。» کوتاه است و میزبان هنگام تعارف چیزی آن را می‌گوید: «بفرمایید».",
      "مهمان در پاسخ به دعوت به داخل «おじゃまします。» را می‌گوید."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-13-grammar-kore",
   "type": "grammar",
   "titleFa": "سه اشاره‌گرِ تنها",
   "objectiveFa": "با یکی از سه اشاره‌گرِ تنها بر اساس فاصله به چیزی اشاره می‌کند و با اشاره‌گرِ پرسشی می‌پرسد کدام‌یک است.",
   "core": true,
   "order": 13,
   "prerequisites": [
    "stn-l02a-12-invite"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l5"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-13",
   "teachesConcepts": [
    "gr-kore-sore-are",
    "n5-lesson-02:stn-l02a-13-grammar-kore:notice",
    "n5-lesson-02:stn-l02a-13-grammar-kore:function",
    "n5-lesson-02:stn-l02a-13-grammar-kore:function",
    "n5-lesson-02:stn-l02a-13-grammar-kore:form",
    "n5-lesson-02:stn-l02a-13-grammar-kore:examples",
    "n5-lesson-02:stn-l02a-13-grammar-kore:contrast",
    "n5-lesson-02:stn-l02a-13-grammar-kore:build",
    "n5-lesson-02:stn-l02a-13-grammar-kore:build",
    "n5-lesson-02:stn-l02a-13-grammar-kore:exit"
   ],
   "estMinutes": 7,
   "estLoad": "medium",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "rule-card",
     "id": "rc-k0",
     "patternJa": "これ、あしたの しごとの しりょうです。",
     "titleFa": "برگه‌هایی در دست راج",
     "bodyFa": "راج برگه‌ها را به یامادا می‌دهد و پیش از آنکه بگوید آن‌ها چیست، با یک واژه به آن‌ها اشاره می‌کند. به بخش رنگی توجه کن.\nこれ、あしたの しごとの しりょうです。"
    },
    {
     "kind": "rule-card",
     "id": "rc-k1",
     "patternJa": "これ／それ／あれ ・ どれ",
     "titleFa": "اشاره بدون نام",
     "bodyFa": "وقتی می‌خواهی به چیزی اشاره کنی و نامش را همان لحظه نمی‌گویی، از یکی از سه اشاره‌گرِ تنها استفاده می‌کنی. انتخاب آن، مثل پیش، به فاصلهٔ چیز از تو و شنونده بستگی دارد.\nこれ／それ／あれ ・ どれ"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-k2",
     "exerciseIds": [
      "ex-stn-l02a-13-grammar-kore-k2"
     ]
    },
    {
     "kind": "rule-card",
     "id": "rc-k3",
     "patternJa": "これ／それ／あれ ・ どれ",
     "titleFa": "اشاره‌گرهای تنها و فاصله‌ها",
     "bodyFa": "این سه اشاره‌گر تنها می‌آیند و پس از آن‌ها نام چیز نمی‌آید. برای پرسیدن «کدام‌یک؟»، نام چیز را با «は» اول می‌آوری و در پایان «どれ» را می‌پرسی.",
     "structureTable": {
      "headers": [
       "اشاره‌گر",
       "فاصله",
       "مثال"
      ],
      "rows": [
       [
        "これ",
        "نزدیک گوینده",
        "これは しんぶんです。"
       ],
       [
        "それ",
        "نزدیک شنونده",
        "それは ざっしです。"
       ],
       [
        "あれ",
        "دور از گوینده و شنونده",
        "あれは こうちゃです。"
       ],
       [
        "どれ",
        "پرسشِ «کدام‌یک؟»",
        "みずは どれですか。"
       ]
      ],
      "dir": "ltr"
     }
    },
    {
     "kind": "example-set",
     "id": "ex-k4",
     "examples": [
      {
       "id": "k4-e0",
       "role": "anchor",
       "ja": "これ、あしたの しごとの しりょうです。",
       "reading": "これ、あしたの しごとの しりょうです。",
       "fa": "این، مدارکِ کارِ فرداست."
      },
      {
       "id": "k4-e1",
       "role": "near",
       "ja": "これ、しごとの しりょうです。",
       "reading": "これ、しごとの しりょうです。",
       "fa": "این، مدارکِ کار است."
      },
      {
       "id": "k4-e2",
       "role": "varied",
       "ja": "それ、しごとの しりょうです。",
       "reading": "それ、しごとの しりょうです。",
       "fa": "آنِ نزدیک تو، مدارکِ کار است."
      },
      {
       "id": "k4-e3",
       "role": "faded",
       "ja": "＿＿、しごとの しりょうです。",
       "reading": "＿＿、しごとの しりょうです。",
       "fa": "آنِ نزدیک تو، مدارکِ کار است."
      }
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-k5",
     "exerciseIds": [
      "ex-stn-l02a-13-grammar-kore-k5"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-k5",
     "titleFa": "دو خطای رایج",
     "bodyFa": "«これ» تنها می‌آید و پیش از اسم نمی‌نشیند: «これみずは わたしのみずです。» نادرست است. وقتی اسم می‌آید، «このみずは わたしのみずです。» درست است؛ وقتی اسم نمی‌آید، «これは わたしのみずです。» درست است (لیوان در دست خودت). نکتهٔ دوم: «あれ» برای چیزی است که از گوینده و شنونده دور است، نه چیزی نزدیک شنونده.\n＿＿ は ラジさんの しゃしんですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-13-grammar-kore-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ は かばんですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b2",
     "exerciseIds": [
      "ex-stn-l02a-13-grammar-kore-b2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-13-grammar-kore-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: اشاره‌گرهای تنها",
     "itemsFa": [
      "«これ» نزدیک خودت، «それ» نزدیک شنونده، «あれ» دور از هر دو؛ هر سه تنها می‌آیند.",
      "اگر نام چیز را بگویی، از «この／その／あの» پیش از نام استفاده کن: «このかさ»، نه «これかさ».",
      "برای «کدام‌یک؟» نام چیز را با «は» اول بیاور و «どれ» را در پایان بپرس."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-14-thanks",
   "type": "expression",
   "titleFa": "سپاسگزاری و پیش از خوردن",
   "objectiveFa": "دو عبارت سپاسگزاری و سپاسِ پیش از خوردن را در جای درست، پس از گرفتن چیزی و پیش از خوردن یا نوشیدن، به‌کار می‌برد.",
   "core": true,
   "order": 14,
   "prerequisites": [
    "stn-l02a-13-grammar-kore"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l6"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-14",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-14-thanks:encounter",
    "n5-lesson-02:stn-l02a-14-thanks:encounter",
    "n5-lesson-02:stn-l02a-14-thanks:meaning",
    "n5-lesson-02:stn-l02a-14-thanks:situation",
    "n5-lesson-02:stn-l02a-14-thanks:register",
    "n5-lesson-02:stn-l02a-14-thanks:register",
    "n5-lesson-02:stn-l02a-14-thanks:build",
    "n5-lesson-02:stn-l02a-14-thanks:exit"
   ],
   "estMinutes": 6,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-e0",
     "titleFa": "یامادا مدارک را می‌گیرد",
     "bodyFa": "راج مدارک را به یامادا می‌دهد و یامادا همان لحظه، پیش از هر چیز دیگری، از او سپاسگزاری می‌کند. این عبارت را یک‌جا به یاد بسپار.\nああ、ありがとうございます。\nعبارت کلیدی: ありがとうございます"
    },
    {
     "kind": "scene",
     "id": "sc-e1",
     "titleFa": "پیش از نوشیدن چای",
     "bodyFa": "راج چای را گرفته و لیوان را به سمت لب می‌برد. در همین لحظه، پیش از نخستین جرعه، این عبارت را می‌گوید؛ می‌توان آن را «با اجازه» دانست.\nいただきます。\nعبارت کلیدی: いただきます"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-m1",
     "exerciseIds": [
      "ex-stn-l02a-14-thanks-m1"
     ]
    },
    {
     "kind": "expression-card",
     "id": "ecard-chrk-arigatou-gozaimasu",
     "expressionId": "chrk-arigatou-gozaimasu"
    },
    {
     "kind": "expression-card",
     "id": "ecard-chrk-itadakimasu",
     "expressionId": "chrk-itadakimasu"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-s1",
     "exerciseIds": [
      "ex-stn-l02a-14-thanks-s1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-s1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "ラジさん： ＿＿ キムさん： いいえ。"
    },
    {
     "kind": "scene",
     "id": "sc-r1",
     "titleFa": "سپاس و پاسخ آن",
     "bodyFa": "هر دو عبارت مؤدبانه‌اند. در پاسخ به «ありがとうございます。» شنونده «いいえ。» می‌گوید، یعنی «خواهش می‌کنم»؛ «いただきます。» پاسخ نمی‌خواهد و گاهی میزبان «どうぞ。» را تکرار می‌کند.\nありがとうございます。 → いいえ。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-r2",
     "exerciseIds": [
      "ex-stn-l02a-14-thanks-r2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-14-thanks-b1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "キムさん： ジュースです。どうぞ。 ラジさん： ありがとうございます。 ＿＿"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-14-thanks-x1"
     ]
    },
    {
     "kind": "wrap-up",
     "id": "wrap-x1",
     "titleFa": "جمع‌بندی: سپاس و پیش از خوردن",
     "itemsFa": [
      "«ありがとうございます。» را وقتی چیزی به تو می‌دهند یا برایت کاری می‌کنند می‌گویی.",
      "«いただきます。» را درست پیش از خوردن یا نوشیدن می‌گویی.",
      "در این درس، در پاسخ به سپاسگزاری «いいえ。» می‌گویی؛ «いただきます。» پاسخ نمی‌خواهد."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-15-practice",
   "type": "practice",
   "titleFa": "تمرین: در خانهٔ یامادا",
   "objectiveFa": "با اشاره‌گرها، واژه‌های صحنه و عبارت‌های مؤدبانه در جمله‌های تازه جمله می‌سازد و گزینهٔ درست را انتخاب می‌کند.",
   "core": true,
   "order": 15,
   "prerequisites": [
    "stn-l02a-14-thanks"
   ],
   "lineRefs": [],
   "objectiveCode": "OBJ-N5-LESSON-02-15",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-15-practice:scene",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:item",
    "n5-lesson-02:stn-l02a-15-practice:wrap"
   ],
   "estMinutes": 14,
   "estLoad": "heavy",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-p0",
     "titleFa": "چیزهای اتاق، برای تمرین",
     "bodyFa": "شب است. روی میز یامادا و گوشه‌های اتاق چند چیز هست: کیف، چتر، مجله، روزنامه، آب، چای و یک عکس. آب‌میوه روی میزی آن‌طرف اتاق است. با این چیزها اشاره‌گرها و عبارت‌های فصل را تمرین می‌کنی.\nこれ、その、あれ。\nعبارت کلیدی: これ"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p1",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ かさは わたしの かさです。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p2",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p3",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p3"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p3",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "あれは ＿＿ です。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p4",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p4"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p4",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "みずは ＿＿ ですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p5",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p5"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p6",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p6"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p7",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p7"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p8",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p8"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p8",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "どうぞ ＿＿。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p9",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p9"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p10",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p10"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p11",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p11"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p11",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ せんせいは どなたですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p12",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p12"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p13",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p13"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p13",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "キムさんも ＿＿ かいしゃの ひとです。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p14",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p14"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p14",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "あれは ＿＿ です。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p17",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p17"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p15",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p15"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p15",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "これは ＿＿ です。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-p16",
     "exerciseIds": [
      "ex-stn-l02a-15-practice-p16"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-p16",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿、ラジさん、こんにちは。"
    },
    {
     "kind": "wrap-up",
     "id": "wrap-p18",
     "titleFa": "جمع‌بندی",
     "itemsFa": [
      "نزدیک خودت: «この» پیش از اسم یا «これ» تنها؛ نزدیک شنونده: «その» یا «それ»؛ دور از هر دو: «あの» یا «あれ».",
      "برای پرسش «کدام» با اسم «どの» و بدون اسم «どれ»؛ برای پرسش «چه کسی» «だれ».",
      "پشت درِ بسته «ごめんください»، هنگام وارد شدن «おじゃまします»، هنگام گرفتن چیز «ありがとうございます»، پیش از خوردن «いただきます»."
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-16-transfer",
   "type": "structure",
   "titleFa": "موقعیت تازه: دفتر کار",
   "objectiveFa": "در دفتر کار، با کیم‌سان، با اشاره‌گرهای سه‌گانه و یک عبارت مؤدبانه جمله می‌سازد و گزینهٔ درست را انتخاب می‌کند.",
   "core": true,
   "order": 16,
   "prerequisites": [
    "stn-l02a-15-practice"
   ],
   "lineRefs": [
    "s-n5-lesson-02-l3"
   ],
   "objectiveCode": "OBJ-N5-LESSON-02-16",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-16-transfer:scene",
    "n5-lesson-02:stn-l02a-16-transfer:pattern",
    "n5-lesson-02:stn-l02a-16-transfer:build",
    "n5-lesson-02:stn-l02a-16-transfer:item",
    "n5-lesson-02:stn-l02a-16-transfer:item",
    "n5-lesson-02:stn-l02a-16-transfer:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "rule-card",
     "id": "rc-r0",
     "patternJa": "キムさんは おなじ かいしゃの ひとです。",
     "titleFa": "موقعیت تازه: دفتر کار",
     "bodyFa": "روز بعد، در دفتر کار. روی میز تو کیف، چتر، چند مجله و مدارک هست. کیم‌سان، همکارِ تو از همان شرکت، کنار میز ایستاده است. امروز نوبت توست که با اشاره‌گرها و یک عبارت مؤدبانه حرف بزنی.\nキムさんは おなじ かいしゃの ひとです。"
    },
    {
     "kind": "rule-card",
     "id": "rc-r1",
     "patternJa": "この かさ / これ",
     "titleFa": "جدول اشاره‌گرها",
     "bodyFa": "جدول اشاره‌گرها را یک بار مرور کن؛ چیز تازه‌ای در آن نیست. برای پرسش «کدام» با اسم «どの» و بدون اسم «どれ» می‌آید.",
     "structureTable": {
      "headers": [
       "فاصله",
       "همراهِ اسم",
       "تنها",
       "پرسش"
      ],
      "rows": [
       [
        "نزدیک گوینده",
        "この",
        "これ",
        ""
       ],
       [
        "نزدیک شنونده",
        "その",
        "それ",
        ""
       ],
       [
        "دور از هر دو",
        "あの",
        "あれ",
        ""
       ],
       [
        "پرسش «کدام»",
        "どの",
        "どれ",
        ""
       ],
       [
        "پرسش «چه کسی»",
        "",
        "だれ",
        ""
       ]
      ]
     }
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b1",
     "exerciseIds": [
      "ex-stn-l02a-16-transfer-b1"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b2",
     "exerciseIds": [
      "ex-stn-l02a-16-transfer-b2"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-b2",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿は わたしの かばんです。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-b3",
     "exerciseIds": [
      "ex-stn-l02a-16-transfer-b3"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-16-transfer-x1"
     ]
    }
   ],
   "fsrsItems": []
  },
  {
   "slug": "stn-l02a-17-opt-review",
   "type": "review",
   "titleFa": "مرور اختیاری: یک بار دیگر",
   "objectiveFa": "اشاره‌گرها، واژه‌های صحنه و یک عبارت را در جمله‌های تازه یک بار دیگر به‌کار می‌برد.",
   "core": false,
   "order": 17,
   "prerequisites": [
    "stn-l02a-16-transfer"
   ],
   "lineRefs": [],
   "objectiveCode": "OBJ-N5-LESSON-02-17",
   "teachesConcepts": [
    "n5-lesson-02:stn-l02a-17-opt-review:scene",
    "n5-lesson-02:stn-l02a-17-opt-review:item",
    "n5-lesson-02:stn-l02a-17-opt-review:item",
    "n5-lesson-02:stn-l02a-17-opt-review:item",
    "n5-lesson-02:stn-l02a-17-opt-review:item",
    "n5-lesson-02:stn-l02a-17-opt-review:item",
    "n5-lesson-02:stn-l02a-17-opt-review:exit"
   ],
   "estMinutes": 5,
   "estLoad": "light",
   "completion": {
    "kind": "task_completed"
   },
   "mastery": {
    "threshold": 0.7
   },
   "blocks": [
    {
     "kind": "scene",
     "id": "sc-v0",
     "titleFa": "مرور اختیاری",
     "bodyFa": "اگر می‌خواهی، چند جمله را یک بار دیگر تمرین می‌کنی: اشاره‌گرها، واژه‌های صحنه و یک عبارت. این ایستگاه اختیاری است.\nこれ、それ、あれ。\nعبارت کلیدی: これ"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-v1",
     "exerciseIds": [
      "ex-stn-l02a-17-opt-review-v1"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-v1",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿は わたしの おちゃです。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-v2",
     "exerciseIds": [
      "ex-stn-l02a-17-opt-review-v2"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-v3",
     "exerciseIds": [
      "ex-stn-l02a-17-opt-review-v3"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-v3",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿ しんぶんですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-v4",
     "exerciseIds": [
      "ex-stn-l02a-17-opt-review-v4"
     ]
    },
    {
     "kind": "exercise",
     "id": "blk-ex-v5",
     "exerciseIds": [
      "ex-stn-l02a-17-opt-review-v5"
     ]
    },
    {
     "kind": "scene",
     "id": "sc-v5",
     "titleFa": "جملهٔ ناتمام",
     "bodyFa": "＿＿、そうですか。"
    },
    {
     "kind": "exercise",
     "id": "blk-ex-x1",
     "exerciseIds": [
      "ex-stn-l02a-17-opt-review-x1"
     ]
    }
   ],
   "fsrsItems": []
  }
 ],
 "exercises": {
  "ex-stn-l02a-01-anchor-a1": {
   "id": "ex-stn-l02a-01-anchor-a1",
   "type": "gist-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-01-anchor:gist",
   "assessesConcepts": [],
   "lineRef": "s-n5-lesson-02-l1",
   "difficulty": 1,
   "promptFa": "این گفتگو دربارهٔ چیست؟",
   "audioLineRef": "s-n5-lesson-02-l1",
   "options": [
    {
     "id": "o1",
     "label": "یک همکار شب‌هنگام به خانهٔ همکارش می‌آید"
    },
    {
     "id": "o2",
     "label": "دو دانشجو در دانشگاه دربارهٔ درس حرف می‌زنند"
    },
    {
     "id": "o3",
     "label": "یک فروشنده در فروشگاه به مشتری جواب می‌دهد"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "چون راج و یامادا با هم مؤدبانه حرف می‌زنند، ممکن است دانشجو به نظر برسند؛ اما صحنه درِ یک خانه است و راج برگه‌های کار در دست دارد، نه کتاب.",
    "o3": "چون کسی پشت در ایستاده ممکن است فروشنده به ذهن بیاید؛ اما اینجا راج مهمان است و چیزی برای فروش ندارد."
   },
   "feedback": {
    "f1Fa": "صحنه را ببین: چه کسی پشت در ایستاده و در دستش چیست؟",
    "f2HintFa": "جملهٔ معرفی راج را پیدا کن: او خودش را نسبت به یامادا چگونه معرفی می‌کند؟",
    "f3ExplainFa": "راج همکارِ یامادا است و شب به خانهٔ او آمده است؛ پاسخ درست «یک همکار شب‌هنگام به خانهٔ همکارش می‌آید» است."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-01-anchor-a2": {
   "id": "ex-stn-l02a-01-anchor-a2",
   "type": "gist-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-01-anchor:gist",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "مکالمه را بخوان. راج چرا به خانهٔ یامادا آمده است؟",
   "options": [
    {
     "id": "o1",
     "label": "برای رساندن مدارکِ کارِ فردا"
    },
    {
     "id": "o2",
     "label": "برای خوردن چای و گپ زدن"
    },
    {
     "id": "o3",
     "label": "برای دیدن عکسِ خانوادهٔ یامادا"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "چون یامادا چای تعارف می‌کند ممکن است به نظر برسد هدفِ آمدن همان بوده؛ اما راج اول می‌گوید چیزی برای کارِ فردا آورده و چای بعد از آن تعارف می‌شود.",
    "o3": "چون راج در پایان از یک عکس می‌پرسد ممکن است این به ذهن بیاید؛ اما پرسش دربارهٔ عکس پس از دادن مدارک و پس از تعارف چای می‌آید و دلیل آمدن نیست."
   },
   "feedback": {
    "f1Fa": "جملهٔ راج را پیدا کن: هنگام دادن چیزی به یامادا چه می‌گوید؟",
    "f2HintFa": "یامادا بلافاصله پس از گرفتن آن چیز چه واژه‌ای می‌گوید؟",
    "f3ExplainFa": "راج مدارکِ کارِ فردا را آورده است؛ پاسخ درست «برای رساندن مدارکِ کارِ فردا» است."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-01-anchor-a4": {
   "id": "ex-stn-l02a-01-anchor-a4",
   "type": "gist-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-01-anchor:verify",
   "assessesConcepts": [],
   "lineRef": "s-n5-lesson-02-l9",
   "difficulty": 1,
   "promptFa": "یامادا راج را به داخل دعوت کرده است. راج از کنار او رد می‌شود و وارد خانه می‌شود. او در این لحظه چه می‌گوید؟",
   "promptJa": "おじゃまします。",
   "audioLineRef": "s-n5-lesson-02-l9",
   "options": [
    {
     "id": "o1",
     "label": "ببخشید که مزاحم می‌شوم"
    },
    {
     "id": "o2",
     "label": "بفرمایید داخل شوید"
    },
    {
     "id": "o3",
     "label": "خیلی ممنونم از شما"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این را میزبان می‌گوید، نه مهمان. راج مهمان است و تازه وارد خانه می‌شود؛ دعوت‌کردن کارِ یامادا بود.",
    "o3": "مهمان هنگام گرفتن چیزی از میزبان سپاس می‌گوید؛ اما راج هنوز چیزی نگرفته است و فقط وارد می‌شود."
   },
   "feedback": {
    "f1Fa": "به نوبت حرف‌زدن نگاه کن: این جمله را چه کسی می‌گوید، مهمان یا میزبان؟",
    "f2HintFa": "وقتی وارد خانهٔ کسی می‌شوی، پیش از هر چیز دربارهٔ خودت چه می‌گویی؟",
    "f3ExplainFa": "راج مهمان است و هنگام وارد شدن از مزاحمت‌کردن عذرخواهی می‌کند؛ پاسخ درست «ببخشید که مزاحم می‌شوم» است."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-01-anchor-a6": {
   "id": "ex-stn-l02a-01-anchor-a6",
   "type": "gist-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-01-anchor:exit",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "ترتیب کارهایی که در این مکالمه می‌افتد کدام است؟",
   "options": [
    {
     "id": "o1",
     "label": "زدن به در، دادن مدارک، دعوت به ورود، تعارف چای، پرسش دربارهٔ عکس"
    },
    {
     "id": "o2",
     "label": "زدن به در، تعارف چای، دادن مدارک، دعوت به ورود، پرسش دربارهٔ عکس"
    },
    {
     "id": "o3",
     "label": "زدن به در، دعوت به ورود، تعارف چای، دادن مدارک، پرسش دربارهٔ عکس"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "چون چای در خانه تعارف می‌شود، ممکن است به نظر برسد چای اول تعارف می‌شود؛ اما راج هنوز پشت در است و یامادا فقط پس از گرفتن مدارک او را به داخل دعوت می‌کند.",
    "o3": "ممکن است به نظر برسد یامادا اول مهمان را به داخل می‌برد و چای می‌دهد و بعد مدارک را می‌گیرد؛ اما راج همان اول، هنگام معرفی خودش، می‌گوید مدارک را آورده و پیش از چای آن‌ها را می‌دهد."
   },
   "feedback": {
    "f1Fa": "مکالمه را از اول مرور کن: هر کار در کدام جمله رخ می‌دهد؟",
    "f2HintFa": "کدام کارها فقط پشت در ممکن است و کدام کارها فقط کنار میز؟",
    "f3ExplainFa": "راج در را می‌زند و مدارک می‌دهد؛ یامادا او را داخل دعوت می‌کند و چای تعارف می‌کند؛ راج در پایان از عکس می‌پرسد. پاسخ درست «زدن به در، دادن مدارک، دعوت به ورود، تعارف چای، پرسش دربارهٔ عکس»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-02-door-e1": {
   "id": "ex-stn-l02a-02-door-e1",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-02-door:encounter",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "مهمان هنوز پشت درِ بسته ایستاده و می‌گوید «ごめんください». او با این جمله چه می‌کند؟",
   "options": [
    {
     "id": "o1",
     "label": "اجازهٔ ورود می‌خواهد"
    },
    {
     "id": "o2",
     "label": "به میزبان سلام می‌کند"
    },
    {
     "id": "o3",
     "label": "از مزاحمتش عذرخواهی می‌کند"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "سلام را مهمان بعد از باز شدن در و دیدن میزبان می‌گوید، نه وقتی در بسته است و کسی او را ندیده است؛ کسی که عادت دارد دیدار را با سلام آغاز کند این گزینه را برمی‌دارد.",
    "o3": "معادل فارسیِ این عبارت با «ببخشید» آغاز می‌شود و به همین دلیل ممکن است با عذرخواهیِ هنگام ورود اشتباه شود؛ اما کارِ اصلی این جمله پیش از ورود، اعلام حضور و خواستنِ پاسخ است. عذرخواهیِ هنگام ورود با عبارت دیگری گفته می‌شود که کمی بعد می‌بینی."
   },
   "feedback": {
    "f1Fa": "به جای هر دو نفر در این لحظه نگاه کن: مهمان کجاست و در چه وضعی است؟",
    "f2HintFa": "جملهٔ اول مهمان را دوباره بخوان و هر گزینه را جداگانه با آن بسنج: کدام گزینه فقط با خودِ همین جمله می‌خواند؟",
    "f3ExplainFa": "پاسخ: «اجازهٔ ورود می‌خواهد». مهمان پشت درِ بسته «ごめんください» را می‌گوید تا میزبان خبر شود و در را باز کند؛ راج در آغاز مکالمه همین را می‌گوید."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-02-door-m1a": {
   "id": "ex-stn-l02a-02-door-m1a",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-02-door:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "تو پشت درِ خانهٔ همکارِ تو ایستاده‌ای و در بسته است. می‌خواهی او را خبر کنی. چه می‌گویی؟",
   "options": [
    {
     "id": "o1",
     "label": "こんにちは。"
    },
    {
     "id": "o2",
     "label": "ごめんください。"
    },
    {
     "id": "o3",
     "label": "はじめまして。"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "ممکن است فکر کنی نخستین حرفِ هر دیدار سلام است؛ اما سلام را وقتی می‌گویی که میزبان تو را دیده است. پشت درِ بسته باید میزبان را خبر کرد و اجازه گرفت.",
    "o3": "«はじめまして» را در درس قبل به‌عنوان نخستین حرفِ آشنایی دیدی و ممکن است دیدار را با آن آغاز کنی؛ اما معرفی خودت پس از باز شدن در و دیدن میزبان می‌آید. اینجا در بسته است و کسی تو را ندیده است."
   },
   "feedback": {
    "f1Fa": "به وضعیت در فکر کن: هنوز بسته است یا باز شده؟ تو بیرون ایستاده‌ای یا قدم به داخل گذاشته‌ای؟",
    "f2HintFa": "هر گزینه را جداگانه در دهانِ مهمان بگذار و بلند بخوان؛ سپس به وضعیت در و جای مهمان در همین پرسش نگاه کن و ببین کدام گزینه با همان وضعیت می‌خواند.",
    "f3ExplainFa": "پاسخ: «ごめんください。» پشت درِ بسته این را می‌گویی تا میزبان خبر شود و در را باز کند؛ راج در آغاز مکالمه همین را می‌گوید."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-02-door-b1": {
   "id": "ex-stn-l02a-02-door-b1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-02-door:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "جای دو نفر عوض شده است: یامادا شب مهمانِ راج است و پشت درِ بسته ایستاده؛ راج داخل خانه است. جملهٔ اولِ یامادا را کامل کن.",
   "promptJa": "やまだ： ＿＿ ラジ： はい。どなたですか。",
   "options": [
    {
     "id": "o1",
     "label": "おじゃまします。"
    },
    {
     "id": "o2",
     "label": "ごめんください。"
    },
    {
     "id": "o3",
     "label": "こんにちは。"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "やまだ：",
    null,
    "ラジ：",
    "はい。どなたですか。"
   ],
   "distractorRationaleFa": {
    "o1": "کسی که دو عبارتِ این در را جابه‌جا می‌کند این را برمی‌دارد؛ اما «おじゃまします» را مهمان هنگام وارد شدن به خانه می‌گوید، آن هم پس از باز شدن در و دعوتِ میزبان. اینجا در هنوز بسته است، راج فقط از داخل جواب می‌دهد و یامادا هنوز پا به داخل نگذاشته است.",
    "o3": "سلام را مهمان پس از باز شدن در می‌گوید، وقتی میزبان او را دیده است؛ اینجا در هنوز بسته است و راج از داخل خانه جواب می‌دهد. یامادا با حرفِ اولش باید راج را خبر کند و در را باز کند، و این کار را با «ごめんください» می‌کند."
   },
   "feedback": {
    "f1Fa": "به جای خالی نگاه کن: این بار یامادا مهمان است و نوبتِ حرفِ اولِ اوست. در این لحظه در چه وضعی است و راج کجا ایستاده است؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و گفت‌وگو را بلند بخوان: با کدام گزینه حرفِ یامادا با وضعیتِ در و با پاسخی که راج بعد از آن می‌دهد می‌خواند؟",
    "f3ExplainFa": "پاسخ: «ごめんください。» مهمانِ پشت درِ بسته این را می‌گوید تا میزبان خبر شود و در را باز کند؛ در مکالمهٔ فصل هم راج مهمان بود و کار را با همین عبارت آغاز کرد. سلام و معرفی پس از باز شدن در می‌آیند."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-02-door-x1": {
   "id": "ex-stn-l02a-02-door-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-02-door:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "استادت در را باز کرده و گفته بیا داخل. در لحظه‌ای که قدم به اتاقش می‌گذاری چه می‌گویی؟",
   "options": [
    {
     "id": "o1",
     "label": "はじめまして。"
    },
    {
     "id": "o2",
     "label": "おじゃまします。"
    },
    {
     "id": "o3",
     "label": "ごめんください。"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "ممکن است فکر کنی نخستین حرف در اتاقِ استاد معرفی است؛ اما استاد تو را دعوت کرده و تو در لحظهٔ ورود هستی. معرفی خودت را پس از وارد شدن می‌گویی.",
    "o3": "کسی که ترتیب دو عبارت را به‌خاطر ندارد این را می‌گوید؛ اما درخواستِ پشت در وقتی است که در بسته باشد. اینجا در باز شده و استاد تو را دعوت کرده است."
   },
   "feedback": {
    "f1Fa": "استاد تو را دیده و دعوتت کرده است. تو الان در کدام لحظه هستی؟",
    "f2HintFa": "تو هنوز پشت در ایستاده‌ای یا قدم به داخل گذاشته‌ای؟ هر گزینه را با همین لحظه بسنج.",
    "f3ExplainFa": "پاسخ: «おじゃまします。» این را در لحظهٔ ورود می‌گویی؛ در مکالمه، راج پس از دعوت یامادا همین را گفت و یعنی «ببخشید که مزاحم می‌شوم»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-03-vocab-onaji-m1": {
   "id": "ex-stn-l02a-03-vocab-onaji-m1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-03-vocab-onaji:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "جملهٔ «یامادا کارمندِ شرکت است» را کامل کن: کدام واژه در جای خالی می‌نشیند؟",
   "promptJa": "やまださんは ＿＿ の ひとです。",
   "options": [
    {
     "id": "o1",
     "label": "おなじ"
    },
    {
     "id": "o2",
     "label": "かいしゃ"
    },
    {
     "id": "o3",
     "label": "ひと"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "やまださんは",
    null,
    "の",
    "ひとです。"
   ],
   "distractorRationaleFa": {
    "o1": "«おなじ» و گزینهٔ درست هر دو تازه‌اند و در جملهٔ معرفیِ راج با هم آمده‌اند؛ ممکن است معنای «شرکت» را به واژهٔ اول نسبت دهی؛ اما «おなじ» یعنی «همان» و مستقیم پیش از اسم می‌نشیند («おなじ گزینهٔ درست»)، پس اینجا معنای «کارمندِ شرکت» را نمی‌دهد.",
    "o3": "«ひと» را از درس قبل می‌شناسی و در همین ساختار هم («گزینهٔ درستの ひと») دیده‌ای؛ اما «やまださんは ひとの ひとです» معنا نمی‌دهد. «ひと» یعنی «آدم» و جای خالی واژه‌ای می‌خواهد که با «の» به «ひと» وصل شود."
   },
   "feedback": {
    "f1Fa": "به جای خالی نگاه کن: پیش از آن نامِ یامادا آمده و بعد از آن «の» و یک اسم. معنای فارسیِ درخواست را دوباره بخوان و ببین هر بخش در فارسی کجا نشسته است.",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ سپس آن را به فارسی ترجمه کن و با جملهٔ درخواست مقایسه کن.",
    "f3ExplainFa": "پاسخ: «かいしゃ». «かいしゃ» یعنی «شرکت» و در این جمله با «の» به «ひと» وصل شده است: «やまださんは かいしゃの ひとです。» یعنی «یامادا کارمندِ شرکت است». «おなじ» یعنی «همان» و پیش از اسم می‌آید؛ «ひと» یعنی «آدم»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-03-vocab-onaji-c1": {
   "id": "ex-stn-l02a-03-vocab-onaji-c1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-03-vocab-onaji:collocation",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "جملهٔ «شرکتِ راج است» را کامل کن: کدام گزینه در جای خالی می‌نشیند؟",
   "promptJa": "ラジさん ＿＿ かいしゃです。",
   "options": [
    {
     "id": "o1",
     "label": "は"
    },
    {
     "id": "o2",
     "label": "の"
    },
    {
     "id": "o3",
     "label": "も"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "ラジさん",
    null,
    "かいしゃです。"
   ],
   "distractorRationaleFa": {
    "o1": "زبان‌آموزی که در درس قبل با «は» جمله ساخته، اینجا هم «ラジさん» را موضوع جمله می‌گیرد و «は» را می‌گذارد؛ اما در این صورت جمله یعنی «راج، شرکت است» و معنای «شرکتِ راج» ساخته نمی‌شود.",
    "o3": "زبان‌آموزی که «も» را به‌عنوان «هم» از درس قبل به یاد دارد، ممکن است آن را به‌جای نشانِ پیوند بگذارد؛ اما در این صورت جمله یعنی «راج هم شرکت است» و معنای «شرکتِ راج» را نمی‌دهد."
   },
   "feedback": {
    "f1Fa": "به جای خالی نگاه کن: پیش از آن «ラジさん» آمده و بعد از آن «かいしゃ» و «です». حالا پرسش فارسی را بخوان: این دو اسم در فارسی چه نسبتی با هم دارند؟",
    "f2HintFa": "هر گزینه را جداگانه در جای خالی بگذار و جمله را بلند بخوان؛ هر بار معنای جمله را با جملهٔ درخواست‌شده مقایسه کن.",
    "f3ExplainFa": "پاسخ: «の». در این ساختار «の» دو اسم را به هم وصل می‌کند و ترتیب با فارسی برعکس است: «ラジさんの かいしゃです。» یعنی «شرکتِ راج است». در جملهٔ معرفیِ راج در مکالمه هم دو اسم با همین نشان به هم وصل شده‌اند."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-03-vocab-onaji-b1": {
   "id": "ex-stn-l02a-03-vocab-onaji-b1",
   "type": "word-order",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-03-vocab-onaji:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "این جمله را به ژاپنی بچین: «کارمندِ همان شرکت است».",
   "chunks": [
    {
     "id": "t0",
     "ja": "おなじ"
    },
    {
     "id": "t1",
     "ja": "かいしゃの"
    },
    {
     "id": "t2",
     "ja": "ひとです"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2"
   ],
   "feedback": {
    "f1Fa": "به معنای فارسی نگاه کن: در این جمله دربارهٔ چه کسی حرف می‌زنیم؟ کدام کاشی همان را نشان می‌دهد؟",
    "f2HintFa": "هر کاشی را با واژه‌های فارسی بسنج؛ سپس ترتیب ژاپنی را با ترتیب فارسی مقایسه کن: آیا اسمی که در فارسی اول آمده در ژاپنی هم اول است؟",
    "f3ExplainFa": "ترتیب درست: «おなじ かいしゃの ひとです。» یعنی «کارمندِ همان شرکت است». «おなじ» پیش از اسمی می‌آید که توصیف می‌کند و «かいしゃの» پیش از «ひと»؛ اسمی که در فارسی اول می‌آید در ژاپنی آخر می‌آید."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-03-vocab-onaji-x1": {
   "id": "ex-stn-l02a-03-vocab-onaji-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-03-vocab-onaji:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کدام جمله درست می‌گوید «استادِ همان دانشگاه است»؟",
   "options": [
    {
     "id": "o1",
     "label": "おなじ だいがくの せんせいです。"
    },
    {
     "id": "o2",
     "label": "だいがくの おなじ せんせいです。"
    },
    {
     "id": "o3",
     "label": "せんせいの おなじ だいがくです。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "کسی که «おなじ» را به آخرین اسم (استاد) می‌رساند این را برمی‌دارد؛ اما «だいがくの おなじ せんせい» یعنی «همان استادِ دانشگاه» و «همان» به دانشگاه نمی‌رسد، در حالی که معنای درخواست «استادِ همان دانشگاه» است.",
    "o3": "زبان‌آموزی که ترتیب فارسی («استادِ دانشگاه») را عیناً به ژاپنی می‌برد، استاد را اول می‌گذارد؛ اما در ژاپنی اسمی که در فارسی آخر است اول می‌آید و «せんせいの おなじ だいがく» یعنی «همان دانشگاهِ استاد»."
   },
   "feedback": {
    "f1Fa": "به معنای فارسی نگاه کن: «همان» به کدام اسم نگاه می‌کند؟ در هر گزینه «おなじ» کنار کدام اسم آمده است؟",
    "f2HintFa": "هر گزینه را جداگانه به فارسی ترجمه کن؛ در هر کدام «همان» به چه چیزی می‌رسد و «استاد» آخر آمده یا نه؟ بعد با معنای درخواست بسنج.",
    "f3ExplainFa": "پاسخ: «おなじ だいがくの せんせいです。» «おなじ» پیش از دانشگاه می‌آید و «の» آن را به «せんせい» وصل می‌کند؛ یعنی «استادِ همان دانشگاه است». در دو گزینهٔ دیگر «همان» به استاد رسیده یا استاد اول آمده است."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-04-vocab-aa-m1": {
   "id": "ex-stn-l02a-04-vocab-aa-m1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-04-vocab-aa:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "یامادا حرف راج را شنیده و فهمیده است. می‌گوید: «آه، فهمیدم». کدام واژه در جای خالی می‌آید؟",
   "promptJa": "＿＿ わかりました。",
   "options": [
    {
     "id": "o1",
     "label": "はい"
    },
    {
     "id": "o2",
     "label": "ああ"
    },
    {
     "id": "o3",
     "label": "そうですか"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    null,
    "わかりました。"
   ],
   "distractorRationaleFa": {
    "o1": "«はい» پاسخِ پرسشِ بله‌وخیر است؛ اینجا یامادا به پرسشی جواب نمی‌دهد و چیزی را تأیید نمی‌کند، بلکه نشان می‌دهد چیزی را فهمیده است. واژهٔ «آه» با گزینهٔ درست گفته می‌شود.",
    "o3": "«そうですか» واکنشِ آشنای درس قبل به خبر تازه است و اینجا ممکن است آن را به‌جای واژهٔ واکنشِ یامادا بگذاری؛ اما معنای آن «این‌طور است؟» است و جملهٔ درخواستی با «آه» آغاز می‌شود، نه با این پرسش."
   },
   "feedback": {
    "f1Fa": "یامادا در این لحظه چیزی را فهمیده است. به معنای فارسیِ درخواست نگاه کن و سه گزینه را جداگانه بلند بخوان؛ سپس هر کدام را با آن معنا بسنج.",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ سپس آن را با معنای فارسیِ درخواست مقایسه کن.",
    "f3ExplainFa": "پاسخ: «ああ». «ああ» یعنی «آه» و نشان می‌دهد چیزی را فهمیده‌ای یا کسی را شناسته‌ای؛ یامادا گفت «ああ、ラジさん、こんにちは。» در «ああ わかりました» هم همین واکنش آمده است."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-04-vocab-aa-c1": {
   "id": "ex-stn-l02a-04-vocab-aa-c1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-04-vocab-aa:collocation",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "از استادت می‌پرسی: «فردا در دانشگاه هستید؟» کدام واژه در جای خالی می‌آید؟",
   "promptJa": "＿＿ は だいがくですか。",
   "options": [
    {
     "id": "o1",
     "label": "わたし"
    },
    {
     "id": "o2",
     "label": "あした"
    },
    {
     "id": "o3",
     "label": "ああ"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    null,
    "は",
    "だいがくですか。"
   ],
   "distractorRationaleFa": {
    "o1": "جمله‌های درس قبل با «わたしは» آغاز می‌شدند و ممکن است همین‌جا هم «わたし» را اول بگذاری؛ اما «わたしは だいがくですか» یعنی «آیا من دانشگاه هستم؟» و پرسش دربارهٔ زمانِ «فردا» است.",
    "o3": "«ああ» و گزینهٔ درست دو واژهٔ تازهٔ همین بخش‌اند و هر دو با یک صدای یکسان آغاز می‌شوند؛ اما «ああ» واژهٔ واکنش است و پیش از «は» نمی‌نشیند."
   },
   "feedback": {
    "f1Fa": "پرسش فارسی را دوباره بخوان: دربارهٔ چه زمانی پرسیده می‌شود؟ آن زمان در جملهٔ ژاپنی کجاست؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ فقط گزینه‌ای درست است که با معنای فارسیِ درخواست یکی باشد.",
    "f3ExplainFa": "پاسخ: «あした». «あした» یعنی «فردا» و وقتی موضوعِ جمله است با «は» می‌آید: «あしたは だいがくですか。» یعنی «فردا در دانشگاه هستید؟». «ああ» واژهٔ واکنش است و «わたし» یعنی «من»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-04-vocab-aa-b1": {
   "id": "ex-stn-l02a-04-vocab-aa-b1",
   "type": "word-order",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-04-vocab-aa:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا راج را می‌بیند، «آه» می‌گوید و ادامه می‌دهد: «فردا در شرکت هستی، راج‌سان؟» جملهٔ یامادا را با کاشی‌ها بچین.",
   "chunks": [
    {
     "id": "t0",
     "ja": "ああ、"
    },
    {
     "id": "t1",
     "ja": "ラジさん、"
    },
    {
     "id": "t2",
     "ja": "あしたは"
    },
    {
     "id": "t3",
     "ja": "かいしゃですか。"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2",
    "t3"
   ],
   "feedback": {
    "f1Fa": "پرسش فارسی را با کاشی‌ها بسنج: کدام کاشی «راج‌سان» است و کدام کاشی پرسش را تمام می‌کند؟",
    "f2HintFa": "هر کاشی را با واژه‌های پرسش فارسی یک‌به‌یک بسنج و ترتیب فارسی را با ترتیب ژاپنی مقایسه کن؛ نامِ راج در ژاپنی کجای جمله می‌نشیند؟",
    "f3ExplainFa": "ترتیب درست: «ああ、ラジさん、あしたは かいしゃですか。» یعنی: «فردا در شرکت هستی، راج‌سان؟» واژهٔ واکنش اول می‌آید، بعد نامِ راج، بعد «فردا» با «は» و در پایان پرسش."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-04-vocab-aa-x1": {
   "id": "ex-stn-l02a-04-vocab-aa-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-04-vocab-aa:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "راج از یامادا می‌پرسد: «یامادا‌سان، فردا در شرکت هستی؟» کدام جملهٔ ژاپنی همین پرسش را درست می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "やまださん、あしたは かいしゃですか。"
    },
    {
     "id": "o2",
     "label": "やまださん、あしたの かいしゃですか。"
    },
    {
     "id": "o3",
     "label": "やまださん、かいしゃは あしたですか。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "زبان‌آموزی که در مکالمه «فردا» را با «の» دیده است، ممکن است «の» را از عادت پس از «あした» بیاورد؛ اما «あしたの かいしゃ» یعنی «شرکتِ فردا» و پرسش راج دربارهٔ روزی است که یامادا در شرکت است، نه دربارهٔ شرکتی که مالِ فردا باشد.",
    "o3": "کسی که ترتیب فارسی را عیناً به ژاپنی می‌برد ممکن است «فردا» را در پایان جمله بگذارد؛ اما «かいしゃは あしたですか» یعنی «آیا شرکت، فرداست؟» و پرسش راج دربارهٔ زمانِ بودنِ یامادا در شرکت است. در ژاپنی «あした» با «は» پیش از «かいしゃですか» می‌آید."
   },
   "feedback": {
    "f1Fa": "به پرسش فارسی نگاه کن: دربارهٔ چه کسی و چه روزی پرسیده می‌شود؟ بعد همین دو را در گزینه‌ها پیدا کن.",
    "f2HintFa": "هر گزینه را جداگانه به فارسی ترجمه کن: در هر کدام «فردا» به چه چیزی وصل می‌شود؟ بعد با پرسش راج بسنج.",
    "f3ExplainFa": "پاسخ: «やまださん、あしたは かいしゃですか。» «あしたは» یعنی «فردا» و موضوعِ پرسش می‌شود؛ یعنی «یامادا‌سان، فردا در شرکت هستی؟» با «の» جمله یعنی «شرکتِ فردا» و «فردا» دیگر موضوع پرسش نیست."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-05-vocab-shigoto-m1": {
   "id": "ex-stn-l02a-05-vocab-shigoto-m1",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-05-vocab-shigoto:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "«しごと» یعنی چه؟",
   "options": [
    {
     "id": "o1",
     "label": "جایی که آدم‌ها در آن کار می‌کنند"
    },
    {
     "id": "o2",
     "label": "کاری که آدم انجام می‌دهد"
    },
    {
     "id": "o3",
     "label": "برگه‌ها و اطلاعاتی برای کار"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "«かいしゃ» را از بخش قبل می‌شناسی و می‌دانی به کار مربوط است؛ به همین دلیل ممکن است «کار» را با «جای کار» اشتباه بگیری؛ اما «かいしゃ» جایی است که آدم در آن کار می‌کند و «しごと» خودِ کاری است که انجام می‌دهد.",
    "o3": "در جملهٔ راج «しごと» و «しりょう» پشت‌سرهم آمده‌اند و هر دو دربارهٔ کارند؛ اگر مرز دو واژه را نبینی ممکن است «مدارک» را «کار» بگیری؛ اما «しりょう» برگه‌ها و اطلاعاتِ کار است، نه خودِ کار."
   },
   "feedback": {
    "f1Fa": "پرسش دربارهٔ خودِ «しごと» است. سه تعریف را با هم بخوان و به تفاوتشان دقت کن: هر تعریف چه چیزی را توصیف می‌کند؟",
    "f2HintFa": "هر تعریف را جداگانه به «しごと» نسبت بده و با واژهٔ «かいしゃ» که در بخش پیش آموختی مقایسه کن؛ سپس هر سه را با هم بسنج و نزدیک‌ترین تعریف را برگزین.",
    "f3ExplainFa": "پاسخ: «کاری که آدم انجام می‌دهد». «しごと» یعنی «کار» و «شغل»؛ «かいしゃ» جایی است که در آن کار می‌کنی و «しりょう» برگه‌ها و اطلاعاتِ کار است. راج گفت این برگه‌ها برای «کارِ فردا» هستند."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-05-vocab-shigoto-c1": {
   "id": "ex-stn-l02a-05-vocab-shigoto-c1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-05-vocab-shigoto:collocation",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "جملهٔ «کارِ فرداست» را کامل کن: کدام واژه در جای خالی می‌آید؟",
   "promptJa": "あしたの ＿＿ です。",
   "options": [
    {
     "id": "o1",
     "label": "しりょう"
    },
    {
     "id": "o2",
     "label": "しごと"
    },
    {
     "id": "o3",
     "label": "かいしゃ"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "あしたの",
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o1": "«しりょう» یعنی «مدارک» و «あしたの しりょう» یعنی «مدارکِ فردا» که ترکیب درستی است، اما جملهٔ درخواستی «کارِ فردا» را می‌خواهد. دو واژهٔ تازهٔ همین بخش را با هم قاطی نکن.",
    "o3": "«かいしゃ» را از بخش قبل می‌شناسی و به کار مربوط است؛ اما «あしたの かいしゃ» یعنی «شرکتِ فردا» و معنا نمی‌دهد. «کار» با گزینهٔ درست گفته می‌شود."
   },
   "feedback": {
    "f1Fa": "به معنای فارسیِ درخواست نگاه کن: در این جمله «فردا» چه چیزی را توصیف می‌کند؟ بعد همان را در جملهٔ ژاپنی پیدا کن.",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جملهٔ کامل‌شده را به فارسی ترجمه کن؛ کدام ترجمه با جملهٔ درخواست یکی است؟",
    "f3ExplainFa": "پاسخ: «しごと». «しごと» یعنی «کار»؛ «あしたの しごとです» یعنی «کارِ فرداست». «しりょう» برگه‌ها و اطلاعاتِ کار است و «かいしゃ» جایی است که در آن کار می‌کنی."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-05-vocab-shigoto-b1": {
   "id": "ex-stn-l02a-05-vocab-shigoto-b1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-05-vocab-shigoto:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "جملهٔ «مدارکِ کارِ شرکت است» را کامل کن: کدام عبارت در جای خالی می‌نشیند؟",
   "promptJa": "かいしゃの ＿＿",
   "options": [
    {
     "id": "o1",
     "label": "あしたの しりょうです。"
    },
    {
     "id": "o2",
     "label": "しごとの しりょうです。"
    },
    {
     "id": "o3",
     "label": "ひとの しりょうです。"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "かいしゃの",
    null
   ],
   "distractorRationaleFa": {
    "o1": "در مکالمه ترکیبِ «فردا» با «の» را شنیده‌ای و ممکن است همین ترکیب را اینجا هم بازسازی کنی؛ اما «かいしゃの あしたの しりょう» یعنی «مدارکِ روزِ بعدِ شرکت» و درخواست دربارهٔ کارِ شرکت است.",
    "o3": "«かいしゃの ひと» را از بخش قبل به یاد داری و ممکن است آن را در این زنجیره هم به‌کار ببری؛ اما «かいしゃの ひとの しりょう» یعنی «مدارکِ کارمندِ شرکت»، نه «مدارکِ کارِ شرکت»."
   },
   "feedback": {
    "f1Fa": "معنای فارسی را از آخر بخوان: «مدارک» آخرین اسم است. در فارسی پیش از آن چه آمده و در ژاپنی کدام باید اول بیاید؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و زنجیرهٔ اسم‌ها را از آخر به فارسی ترجمه کن؛ کدام گزینه معنای درخواست را می‌دهد؟",
    "f3ExplainFa": "پاسخ: «しごとの しりょうです». در زنجیرهٔ «かいしゃの しごとの しりょう»، «かいしゃ» جایی است که در آن کار می‌کنی و «しりょう» برگه‌ها و اطلاعاتِ کار است."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-05-vocab-shigoto-x1": {
   "id": "ex-stn-l02a-05-vocab-shigoto-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-05-vocab-shigoto:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "جملهٔ «かいしゃの しごとは あしたです» یعنی چه؟",
   "options": [
    {
     "id": "o1",
     "label": "شرکتِ کار فرداست"
    },
    {
     "id": "o2",
     "label": "کارِ شرکت فرداست"
    },
    {
     "id": "o3",
     "label": "مدارکِ شرکت فرداست"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "اگر ترتیب فارسی را عیناً به ژاپنی ببری، «شرکت» را به‌جای «کار» به «の» وصل می‌کنی؛ اما در «かいしゃの しごと» اسمِ اولِ ژاپنی («かいしゃ») در فارسی دوم می‌آید: «کارِ شرکت».",
    "o3": "«しごと» و «しりょう» هر دو تازه‌اند و هر دو دربارهٔ کارند؛ اگر آن‌ها را با هم قاطی کنی، «しごと» را «مدارک» می‌خوانی؛ اما «مدارک» با «しりょう» گفته می‌شود و در این جمله نیامده است."
   },
   "feedback": {
    "f1Fa": "جمله را از آخر بخوان: واژهٔ پایانی زمان را نشان می‌دهد. حالا به بخش پیش از «ها» نگاه کن؛ آن از چه اسم‌هایی ساخته شده است؟",
    "f2HintFa": "دو اسمِ بخش نخست را در جمله پیدا کن و جای هر کدام را در فارسی با جای آن در ژاپنی مقایسه کن؛ کدام گزینه با همین ترتیب می‌خواند؟",
    "f3ExplainFa": "پاسخ: «کارِ شرکت فرداست». در «かいしゃの しごと» اسمِ اولِ ژاپنی در فارسی دوم می‌آید: «کارِ شرکت». «あしたです» یعنی «فرداست» و «مدارک» با «しりょう» گفته می‌شود که در این جمله نیست."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-06-vocab-hairu-m1": {
   "id": "ex-stn-l02a-06-vocab-hairu-m1",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-06-vocab-hairu:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "«はいる» یعنی چه؟",
   "options": [
    {
     "id": "o1",
     "label": "بیرون ماندن"
    },
    {
     "id": "o2",
     "label": "وارد شدن"
    },
    {
     "id": "o3",
     "label": "رسیدن به در"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "زبان‌آموزی که فقط یادش مانده این فعل دربارهٔ داخل و بیرون است، جهت آن را برعکس می‌گیرد؛ اما «はいる» رفتن به داخل است، نه بیرون ماندن.",
    "o3": "زبان‌آموزی که «きました» (آمد) را از فصل قبل می‌شناسد، رسیدنِ راج به درِ خانه را با این فعل یکی می‌گیرد؛ اما «はいる» به‌معنای جملهٔ درست به جایی است، نه رسیدن به درِ آن."
   },
   "feedback": {
    "f1Fa": "یامادا این فعل را وقتی می‌گوید که راج هنوز پشت در ایستاده است. یامادا از راج می‌خواهد چه کار کند؟ اول به صحنه نگاه کن و بعد گزینه‌ها را با پاسخِ خودت بسنج.",
    "f2HintFa": "هر گزینه را جداگانه به‌عنوان کارِ درخواستیِ یامادا بخوان و با وضعیتِ پشت در مقایسه کن: کدام گزینه با آن لحظه می‌خواند؟",
    "f3ExplainFa": "پاسخ: «وارد شدن». قاعده: «はいる» فعل «وارد شدن» است و با «はい» (بله) هیچ ربطی ندارد. مثال: در دعوتِ یامادا این فعل در شکل «はいって» شنیده می‌شود و یعنی «بفرمایید داخل»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-06-vocab-hairu-m2": {
   "id": "ex-stn-l02a-06-vocab-hairu-m2",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-06-vocab-hairu:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "یامادا لیوانی را جلوی راج می‌گذارد و می‌گوید «ラジさん、おちゃです。» با این جمله چه چیزی را به راج می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "این لیوان، چای است"
    },
    {
     "id": "o2",
     "label": "این لیوان، آب است"
    },
    {
     "id": "o3",
     "label": "این لیوان، آب‌میوه است"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "زبان‌آموزی که «おちゃ» را با نامِ نوشیدنی‌های دیگر یک‌نوع می‌گیرد ممکن است آن را «آب» بخواند؛ اما «おちゃ» از برگِ چای ساخته می‌شود و نامِ ژاپنیِ آب واژهٔ دیگری است.",
    "o3": "در فارسی «آب‌میوه» هم با «آب» شروع می‌شود و این گزینه به‌عنوان یک نوشیدنیِ دیگر به ذهن می‌آید؛ اما «おちゃ» نامِ چای است و با میوه ساخته نمی‌شود."
   },
   "feedback": {
    "f1Fa": "یامادا این جمله را هنگام گذاشتنِ لیوان جلوی راج می‌گوید. جمله دربارهٔ خودِ راج است یا دربارهٔ چیزی که در لیوان است؟",
    "f2HintFa": "واژهٔ پیش از «です» نامِ چیزی است که یامادا جلوی راج گذاشته است. آن را جداگانه بلند بخوان: آن را پیش‌تر به کدام معنا خوانده‌ای؟",
    "f3ExplainFa": "پاسخ: «این لیوان، چای است». «おちゃ» یعنی چای و در جملهٔ تعارف با «です» می‌آید: «おちゃです。» یعنی «چای است»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-06-vocab-hairu-c1": {
   "id": "ex-stn-l02a-06-vocab-hairu-c1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-06-vocab-hairu:collocation",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "روی میز دو فنجان چای است. یکی از آن‌ها چایِ یامادا است و راج به آن اشاره می‌کند. جملهٔ ناتمام را کامل کن.",
   "promptJa": "やまださん __ おちゃです。",
   "options": [
    {
     "id": "o1",
     "label": "やまださん"
    },
    {
     "id": "o2",
     "label": "やまださんは"
    },
    {
     "id": "o3",
     "label": "やまださんの"
    }
   ],
   "correctOptionId": "o3",
   "clozeTokens": [
    "やまださん",
    null,
    "おちゃです。"
   ],
   "distractorRationaleFa": {
    "o1": "زبان‌آموزی که نشانِ پیوند را جا می‌اندازد دو اسم را بدون هیچ جزئی کنار هم می‌گذارد؛ اما «やまださん おちゃ» پیوندِ «چایِ یامادا» را نمی‌سازد و شنونده نمی‌فهمد چای مالِ کیست.",
    "o2": "زبان‌آموزی که ذرهٔ «は» را در جمله‌های «…は …です» زیاد دیده، نام یامادا را موضوع جمله می‌گیرد؛ اما آن‌گاه جمله یعنی «یامادا چای است» و معنی «چایِ یامادا» از بین می‌رود."
   },
   "feedback": {
    "f1Fa": "این جمله دربارهٔ خودِ یامادا است یا دربارهٔ چایِ او؟ به جای خالی و سه گزینه نگاه کن.",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ کدام‌یک با این معنا می‌خواند که چای مالِ یامادا است؟",
    "f3ExplainFa": "پاسخ: «やまださんの». «やまださんの おちゃ» یعنی «چایِ یامادا»؛ «の» بین دو اسم می‌نشیند و اسم اول را به دومی وصل می‌کند. با «やまださんは» جمله یعنی «یامادا چای است»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-06-vocab-hairu-b1": {
   "id": "ex-stn-l02a-06-vocab-hairu-b1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-06-vocab-hairu:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "راج نمی‌داند در لیوانِ روی میز چیست و می‌خواهد از یامادا بپرسد آیا آن چای است. کدام جمله را می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "おちゃですね。"
    },
    {
     "id": "o2",
     "label": "はい、おちゃです。"
    },
    {
     "id": "o3",
     "label": "おちゃですか。"
    }
   ],
   "correctOptionId": "o3",
   "distractorRationaleFa": {
    "o1": "زبان‌آموزی که «ですか» و «ですね» را با هم آموخته آن‌ها را با هم اشتباه می‌گیرد؛ اما «おちゃですね» درخواستِ تأیید است («چای است، نه؟») و راج در این صحنه چیزی نمی‌داند و می‌پرسد؛ پرسش با «ですか» ساخته می‌شود.",
    "o2": "این جمله پاسخِ میزبان است و یامادا با آن به پرسش جواب می‌دهد؛ راج می‌خواهد بپرسد، نه جواب بدهد، و پرسش با «ですか» ساخته می‌شود نه با «はい»."
   },
   "feedback": {
    "f1Fa": "به وضعیت نگاه کن: راج دربارهٔ لیوان چه می‌داند و چه چیزی می‌خواهد از یامادا بپرسد؟",
    "f2HintFa": "پایانِ هر گزینه را جداگانه بلند بخوان و با جمله‌های پرسشی و تأییدیِ پیش‌تر آموخته مقایسه کن؛ کدام‌یک با وضعیتِ راج می‌خواند؟",
    "f3ExplainFa": "پاسخ: «おちゃですか。» پرسش با «ですか» ساخته می‌شود: «おちゃですか。» یعنی «چای است؟» و «おちゃですね。» یعنی «چای است، نه؟»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-06-vocab-hairu-b2": {
   "id": "ex-stn-l02a-06-vocab-hairu-b2",
   "type": "word-order",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-06-vocab-hairu:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا چای را جلوی راج می‌گذارد و به او می‌گوید «چایِ توست». به ژاپنی این جمله می‌شود «چایِ راج است». جملهٔ یامادا را با کاشی‌ها بساز.",
   "chunks": [
    {
     "id": "t0",
     "ja": "ラジさんの"
    },
    {
     "id": "t1",
     "ja": "おちゃ"
    },
    {
     "id": "t2",
     "ja": "です"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2"
   ],
   "feedback": {
    "f1Fa": "اول از خودت بپرس: این چای مالِ کیست؟ کدام کاشی صاحبِ چای را نشان می‌دهد و کدام کاشی خودِ چای را؟",
    "f2HintFa": "کاشیِ صاحب را پیدا کن؛ بعد به جایگاهش نسبت به کاشیِ پایانی فکر کن و هر ترتیب را بلند بخوان.",
    "f3ExplainFa": "پاسخ: «ラジさんの おちゃです。» در ژاپنی صاحب اول می‌آید و بعد چیز: «ラジさんの»، سپس «おちゃ» و در پایان «です»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-06-vocab-hairu-x1": {
   "id": "ex-stn-l02a-06-vocab-hairu-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-06-vocab-hairu:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا دو جمله می‌گوید. در جملهٔ اول «はいって» آمده است و جملهٔ دوم این است: «おちゃです。» معنای این دو جمله به ترتیب کدام است؟",
   "options": [
    {
     "id": "o1",
     "label": "اول تعارف چای، بعد دعوت به داخل"
    },
    {
     "id": "o2",
     "label": "اول دعوت به داخل، بعد تعارف چای"
    },
    {
     "id": "o3",
     "label": "اول پاسخِ «بله»، بعد تعارف چای"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "زبان‌آموزی که معنای دو واژهٔ کلیدی را جابه‌جا می‌کند ترتیب را برعکس می‌بیند؛ اما «はいって» دعوت به داخل شدن است و «おちゃです» تعارفِ چای؛ در این بازدید اول دعوت و بعد چای می‌آید.",
    "o3": "چون «はいって» با «はい» شروع می‌شود، زبان‌آموزی که معنای این فعل را محکم نکرده ممکن است جملهٔ اول را پاسخِ «بله» بفهمد؛ اما «はい» برای جواب دادن است و «はいって» از فعل «はいる» است."
   },
   "feedback": {
    "f1Fa": "برای هر جمله جداگانه از خودت بپرس: یامادا این را در کدام لحظه می‌گوید و راج در آن لحظه کجاست؟",
    "f2HintFa": "«はいって» و واژهٔ پیش از «です» در جملهٔ دوم را جداگانه بلند بخوان و معنای هر واژه را به‌یاد بیاور؛ سپس هر گزینه را با معنای به‌دست‌آمدهٔ خودت مقایسه کن: کدام گزینه با هر دو جمله می‌خواند؟",
    "f3ExplainFa": "پاسخ: «اول دعوت به داخل، بعد تعارف چای». «はいって» شکلِ فعل «はいる» (وارد شدن) در دعوت است و یعنی «بفرمایید داخل». «おちゃです。» یعنی «چای است»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-07-vocab-dare-m1": {
   "id": "ex-stn-l02a-07-vocab-dare-m1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-07-vocab-dare:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "عکسِ خانوادهٔ یامادا روی میز است؛ عکس قدیمی است و راج نمی‌داند کدام‌یک خودِ یامادا است. راج می‌خواهد بپرسد «کدام‌یک یامادا است؟» پرسشِ راج را کامل کن.",
   "promptJa": "やまださんは __ ですか。",
   "options": [
    {
     "id": "o1",
     "label": "ひと"
    },
    {
     "id": "o2",
     "label": "だれ"
    },
    {
     "id": "o3",
     "label": "あのかた"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "やまださんは",
    null,
    "ですか。"
   ],
   "distractorRationaleFa": {
    "o1": "در پرسشِ راج در مکالمه هم «ひと» آمده و هم گزینهٔ درست؛ زبان‌آموزی که نقش این دو را جابه‌جا می‌کند «ひと» (شخص) را واژهٔ پرسشی می‌گیرد. اما «やまださんは ひとですか» یعنی «آیا یامادا یک شخص است؟» و پرسش «چه کسی» را نمی‌سازد.",
    "o3": "«あのかた» را در فصل قبل در جملهٔ مؤدبانه‌ای دربارهٔ یک شخص دیدی؛ زبان‌آموزی که آن عبارت به یادش مانده ممکن است آن را با واژهٔ پرسشی اشتباه بگیرد. اما «あのかた» یعنی «آن شخصِ محترم» و دربارهٔ شخصِ سوم است، نه پرسش «چه کسی»."
   },
   "feedback": {
    "f1Fa": "به وضعیتِ عکس نگاه کن: راج دربارهٔ یک شخص می‌پرسد، نه دربارهٔ یک چیز. او در این لحظه چه چیزی را می‌خواهد بداند؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ کدام‌یک با معنایی که در صورت آمده می‌خواند؟",
    "f3ExplainFa": "پاسخ: «だれ». «だれ» واژهٔ پرسش «چه کسی» است و پیش از «ですか» می‌آید: «やまださんは だれですか。» یعنی «کدام‌یک یامادا است؟»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-07-vocab-dare-m2": {
   "id": "ex-stn-l02a-07-vocab-dare-m2",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-07-vocab-dare:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "«しゃしん» یعنی چه؟",
   "options": [
    {
     "id": "o1",
     "label": "مدارکِ کار"
    },
    {
     "id": "o2",
     "label": "کار و شغل"
    },
    {
     "id": "o3",
     "label": "عکس، تصویر"
    }
   ],
   "correctOptionId": "o3",
   "distractorRationaleFa": {
    "o1": "«しりょう» (مدارکِ کار) بخش پیش‌تر آمده و چون با «しゃしん» در صدای اول شبیه است، زبان‌آموزی که شکل واژه‌های تازه را با هم می‌آمیزد ممکن است این معنا را انتخاب کند.",
    "o2": "«しごと» (کار) هم با «しゃしん» در صدای اول شبیه است و در مکالمه در قاب «…です» آمده است؛ زبان‌آموزی که آخرین واژه‌های تازه را با هم می‌آمیزد ممکن است آن را انتخاب کند. اما «しゃしん» به کار مربوط نیست."
   },
   "feedback": {
    "f1Fa": "این واژه را یک بار دیگر بلند بخوان و به شکلش نگاه کن؛ آن را پیش‌تر در همین بخش دیده‌ای. کدام معنا را برای آن به‌یاد می‌آوری؟",
    "f2HintFa": "هر گزینه را جداگانه به خودت بگو و از خودت بپرس: این معنا مالِ کدام واژهٔ ژاپنی است؟ سپس آن واژه را با واژهٔ پرسش مقایسه کن.",
    "f3ExplainFa": "پاسخ: «عکس، تصویر». «しゃしん» یعنی عکس و با نشانِ پیوند به صاحبش وصل می‌شود: «ラジさんの しゃしん» یعنی «عکسِ راج»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-07-vocab-dare-b1": {
   "id": "ex-stn-l02a-07-vocab-dare-b1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-07-vocab-dare:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "راج عکسِ گروهیِ همکارانش را از کیفش بیرون می‌آورد و روی میز می‌گذارد. این عکس مالِ خودِ راج است. جملهٔ ناتمام را کامل کن.",
   "promptJa": "ラジさんの __ です。",
   "options": [
    {
     "id": "o1",
     "label": "しゃしん"
    },
    {
     "id": "o2",
     "label": "しりょう"
    },
    {
     "id": "o3",
     "label": "おちゃ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "ラジさんの",
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o2": "«しりょう» چیزی است که راج به خانهٔ یامادا آورده است؛ زبان‌آموزی که چیزهای راج را با هم می‌آمیزد ممکن است آن را جای عکس بگذارد. اما در این صحنه راج عکس را روی میز می‌گذارد، نه مدارک را.",
    "o3": "زبان‌آموزی که واژه‌های تازهٔ این بخش‌ها را با هم می‌آمیزد ممکن است چایِ پیشِ راج را انتخاب کند؛ اما راج در این صحنه چیزی را روی میز می‌گذارد که عکس است، نه نوشیدنی."
   },
   "feedback": {
    "f1Fa": "از خودت بپرس: چیزی که راج روی میز می‌گذارد به کدام‌یک از چیزهای این بخش می‌ماند؟ سپس نامِ ژاپنی آن را در گزینه‌ها پیدا کن.",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جمله را بلند بخوان؛ کدام‌یک با چیزی که راج روی میز گذاشته می‌خواند؟",
    "f3ExplainFa": "پاسخ: «しゃしん». «しゃしん» یعنی عکس و با نشانِ پیوند به صاحبش وصل می‌شود: «ラジさんの しゃしんです。» یعنی «این عکسِ راج است»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-07-vocab-dare-b2": {
   "id": "ex-stn-l02a-07-vocab-dare-b2",
   "type": "word-order",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-07-vocab-dare:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا به عکسِ گروهیِ همکارانِ راج نگاه می‌کند و نمی‌داند کدام‌یک خودِ راج است. می‌خواهد بپرسد «کدام‌یک راج است؟» پرسشِ یامادا را با کاشی‌ها بساز.",
   "chunks": [
    {
     "id": "t0",
     "ja": "ラジさんは"
    },
    {
     "id": "t1",
     "ja": "だれ"
    },
    {
     "id": "t2",
     "ja": "ですか"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2"
   ],
   "feedback": {
    "f1Fa": "اول مشخص کن پرسش دربارهٔ کدام شخص است؛ بعد ببین کدام کاشی نام او را با نشانِ موضوع نشان می‌دهد.",
    "f2HintFa": "کاشیِ پرسشی را جدا کن؛ بعد هر ترتیب را بلند بخوان و با جمله‌های پرسشی‌ای که در مکالمه دیدی مقایسه کن.",
    "f3ExplainFa": "پاسخ: «ラジさんは だれですか。» یعنی «کدام‌یک راج است؟» نام شخص با «は» اول می‌آید، بعد «だれ» و در پایان «ですか»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-07-vocab-dare-x1": {
   "id": "ex-stn-l02a-07-vocab-dare-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-07-vocab-dare:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا به عکسِ قدیمیِ خانواده‌اش روی میز اشاره می‌کند و می‌گوید «わたしの しゃしんです». منظورش چیست؟",
   "options": [
    {
     "id": "o1",
     "label": "این عکس، عکسِ راج است"
    },
    {
     "id": "o2",
     "label": "این عکس، عکسِ خودِ گوینده است"
    },
    {
     "id": "o3",
     "label": "این عکس، خودِ گوینده است"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "چون در همین بخش از عکسِ همکارانِ راج هم حرف زده شد، زبان‌آموز ممکن است عکس روی میز را با آن عکس اشتباه بگیرد؛ اما یامادا می‌گوید «わたし»، یعنی عکسِ خودش.",
    "o3": "زبان‌آموزی که نشانِ پیوند «の» را با «は» اشتباه می‌گیرد جمله را چنین می‌فهمد: «این عکس، خودِ گوینده است». اما «わたしの しゃしん» یعنی «عکسِ من» و «の» پیوندِ صاحب را نشان می‌دهد، نه یکی‌بودن دو چیز را."
   },
   "feedback": {
    "f1Fa": "هر سه گزینه دربارهٔ یک چیز با هم فرق دارند. بخشِ پیش از «しゃしん» در جملهٔ یامادا را پیدا کن: آن بخش کدام واژه است؟",
    "f2HintFa": "صاحبِ عکس در جملهٔ یامادا با نشانِ پیوند به «しゃしん» وصل شده است. آن بخش از جمله را جداگانه بخوان و از خودت بپرس: با این جمله، عکس مالِ چه کسی می‌شود؟",
    "f3ExplainFa": "پاسخ: «این عکس، عکسِ خودِ گوینده است». «わたしの しゃしんです» یعنی «عکسِ من است»؛ یامادا «わたし» (من) را با «の» به واژهٔ «عکس» وصل می‌کند."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-08-vocab-kasa-m1": {
   "id": "ex-stn-l02a-08-vocab-kasa-m1",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-08-vocab-kasa:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "«かさ» یعنی چه؟",
   "options": [
    {
     "id": "o1",
     "label": "کیف"
    },
    {
     "id": "o2",
     "label": "شرکت"
    },
    {
     "id": "o3",
     "label": "چتر"
    }
   ],
   "correctOptionId": "o3",
   "distractorRationaleFa": {
    "o1": "«かばん» (کیف) واژهٔ تازهٔ دیگر همین بخش است و با «かさ» هم شروع می‌شود؛ زبان‌آموزی که دو واژهٔ تازه را با هم می‌آمیزد ممکن است جایش را عوض کند.",
    "o2": "«かいしゃ» (شرکت) هم با «かさ» در حرف اول شبیه است و در همین فصل آمده است؛ زبان‌آموزی که فقط حرف اولِ «かさ» را به یاد دارد ممکن است آن را با شرکت اشتباه بگیرد."
   },
   "feedback": {
    "f1Fa": "این واژه با «かばん»، واژهٔ دیگر این بخش، در حرف اول شبیه است. هر گزینه را با شکلِ «かさ» بسنج: کدام گزینه با این واژه می‌خواند؟",
    "f2HintFa": "هر گزینه را جداگانه به خودت بگو و از خودت بپرس: این معنا به کدام واژهٔ ژاپنی تعلق دارد؟ سپس آن واژه را با «かさ» مقایسه کن.",
    "f3ExplainFa": "پاسخ: «چتر». «かさ» یعنی چتر و با نشانِ پیوند به صاحبش وصل می‌شود: «わたしの かさ» یعنی «چترِ من». «かばん» یعنی کیف."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-08-vocab-kasa-m2": {
   "id": "ex-stn-l02a-08-vocab-kasa-m2",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-08-vocab-kasa:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "یامادا به کیفِ روی صندلی اشاره می‌کند و می‌پرسد آیا این کیفِ راج است. راج پاسخ می‌دهد و می‌گوید این کیفِ خودش است. جملهٔ راج را کامل کن.",
   "promptJa": "わたしの __ です。",
   "options": [
    {
     "id": "o1",
     "label": "しりょう"
    },
    {
     "id": "o2",
     "label": "かばん"
    },
    {
     "id": "o3",
     "label": "かさ"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "わたしの",
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o1": "مدارکِ کار در کیفِ راج بود و زبان‌آموزی که چیزِ داخلِ کیف را با خودِ کیف یکی می‌گیرد این واژه را برمی‌گزیند؛ اما «しりょう» مدارک است، نه کیفی که آن‌ها را در خود جای می‌دهد.",
    "o3": "«かさ» با گزینهٔ درست در حرف اول شبیه است و هر دو واژهٔ تازهٔ همین بخش‌اند؛ زبان‌آموزی که آن‌ها را با هم می‌آمیزد ممکن است جایشان را عوض کند. اما «かさ» چتر است و یامادا دربارهٔ کیف می‌پرسد."
   },
   "feedback": {
    "f1Fa": "به متنِ موقعیت نگاه کن: یامادا به چه چیزی اشاره می‌کند و دربارهٔ مالکِ چه چیزی می‌پرسد؟ پاسخِ راج دربارهٔ همان چیز است.",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جملهٔ راج را بلند بخوان؛ کدام‌یک چیزی است که یامادا به آن اشاره کرده و راج آن را مالِ خودش می‌داند؟",
    "f3ExplainFa": "پاسخ: «かばん». «わたしの かばんです。» یعنی «این کیفِ من است»؛ «かばん» کیفی است که کاغذها و وسایل را در آن می‌گذاری و با نشانِ پیوند به صاحبش وصل می‌شود."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-08-vocab-kasa-c1": {
   "id": "ex-stn-l02a-08-vocab-kasa-c1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-08-vocab-kasa:collocation",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "راج از جای خود به جای‌چترِ کنار در نگاه می‌کند و چیزی را می‌بیند که آنجا ایستاده است. می‌خواهد بپرسد آیا آن چیز مالِ یامادا است. پرسشِ راج را کامل کن.",
   "promptJa": "やまださんの __ ですか。",
   "options": [
    {
     "id": "o1",
     "label": "かばん"
    },
    {
     "id": "o2",
     "label": "かさ"
    },
    {
     "id": "o3",
     "label": "かいしゃ"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "やまださんの",
    null,
    "ですか。"
   ],
   "distractorRationaleFa": {
    "o1": "«かばん» واژهٔ تازهٔ دیگر همین بخش است و با گزینهٔ درست در حرف اول شبیه است؛ زبان‌آموزی که دو واژه را با هم می‌آمیزد ممکن است جایش را عوض کند. اما «かばん» یعنی کیف و چیزی که در جای‌چتر ایستاده چتر است.",
    "o3": "«かいしゃ» (شرکت) هم با گزینهٔ درست در حرف اول شبیه است و پیش‌تر در همین فصل آمده؛ زبان‌آموزی که فقط حرف اولِ گزینهٔ درست به یاد دارد ممکن است آن را با این واژه اشتباه بگیرد. اما «かいしゃ» شرکت است و در جای‌چتر نمی‌ایستد."
   },
   "feedback": {
    "f1Fa": "راج به چیزی که در جای‌چتر ایستاده اشاره می‌کند، نه به کیفِ خودش. آن چیز در این بخش واژهٔ ژاپنی خودش را دارد؛ نامش را در گزینه‌ها پیدا کن.",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ کدام‌یک با چیزی که راج به آن اشاره کرده می‌خواند؟",
    "f3ExplainFa": "پاسخ: «かさ». «やまださんの かさですか。» یعنی «آیا این چترِ یامادا است؟»؛ «かさ» یعنی چتر و با نشانِ پیوند به صاحبش وصل می‌شود."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-08-vocab-kasa-b1": {
   "id": "ex-stn-l02a-08-vocab-kasa-b1",
   "type": "word-order",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-08-vocab-kasa:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا پاسخ می‌دهد و می‌گوید آن چتر مالِ خودش است. جملهٔ یامادا را با کاشی‌ها بساز.",
   "chunks": [
    {
     "id": "t0",
     "ja": "はい"
    },
    {
     "id": "t1",
     "ja": "わたしの"
    },
    {
     "id": "t2",
     "ja": "かさ"
    },
    {
     "id": "t3",
     "ja": "です"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2",
    "t3"
   ],
   "feedback": {
    "f1Fa": "گوینده کیست و دربارهٔ مالکِ چه چیزی حرف می‌زند؟ کاشی‌ها را با همین دو نکته بسنج.",
    "f2HintFa": "کاشیِ پاسخِ کوتاه را جدا کن؛ بقیهٔ کاشی‌ها را در هر ترتیبی که به ذهنت می‌رسد بلند بخوان و با جمله‌های مالکیتِ همین فصل مقایسه کن.",
    "f3ExplainFa": "پاسخ: «はい、わたしの かさです。» یعنی «بله، این چترِ من است». صاحب اول می‌آید، بعد چیز و در پایان «です»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-08-vocab-kasa-b2": {
   "id": "ex-stn-l02a-08-vocab-kasa-b2",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-08-vocab-kasa:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کنار در، در کنارِ جای‌چتر، کیفی دیگری ایستاده است که مالِ یامادا نیست. راج به آن اشاره می‌کند و می‌پرسد آیا مالِ یامادا است. یامادا پاسخ می‌دهد: «わたしの かばんでは ありません». منظورش چیست؟",
   "options": [
    {
     "id": "o1",
     "label": "این کیف مالِ یامادا نیست"
    },
    {
     "id": "o2",
     "label": "این کیف مالِ یامادا است"
    },
    {
     "id": "o3",
     "label": "این چتر مالِ یامادا نیست"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "زبان‌آموزی که «では ありません» را از فصل قبل به یاد ندارد یا آن را نادیده می‌گیرد، جمله را خبری می‌خواند؛ اما «では ありません» جمله را منفی می‌کند و یعنی «مالِ یامادا نیست».",
    "o3": "چون در همین بخش از چترِ یامادا هم حرف زده شد، زبان‌آموز ممکن است چیزهایی را که مالِ یامادا هستند با هم اشتباه بگیرد؛ اما یامادا دربارهٔ کیفی حرف می‌زند که راج به آن اشاره کرده است."
   },
   "feedback": {
    "f1Fa": "راج دربارهٔ چه چیزی می‌پرسد و یامادا دربارهٔ مالکِ چه چیزی پاسخ می‌دهد؟ به هر دو جمله نگاه کن.",
    "f2HintFa": "هر گزینه را جداگانه کنار جملهٔ پاسخ بخوان؛ کدام‌یک با همهٔ بخش‌های آن جمله، از جمله پایانش، می‌خواند؟",
    "f3ExplainFa": "پاسخ: «این کیف مالِ یامادا نیست». «では ありません» جمله را منفی می‌کند: «わたしの かばんでは ありません。» یعنی «این کیفِ من نیست»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-08-vocab-kasa-x1": {
   "id": "ex-stn-l02a-08-vocab-kasa-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-08-vocab-kasa:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "راج اول به کیفِ خودش روی صندلی اشاره می‌کند و می‌گوید مالِ اوست؛ بعد چترِ یامادا را نشان می‌دهد و می‌پرسد مالِ اوست یا نه. این دو جمله به ترتیب کدام‌اند؟",
   "options": [
    {
     "id": "o1",
     "label": "わたしの かばんです。 やまださんの かさですか。"
    },
    {
     "id": "o2",
     "label": "わたしの かさです。 やまださんの かばんですか。"
    },
    {
     "id": "o3",
     "label": "やまださんの かばんです。 わたしの かさですか。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "زبان‌آموزی که «かさ» و «かばん» را با هم می‌آمیزد نامِ دو چیز را جابه‌جا می‌گذارد؛ اما چیزی که روی صندلی افتاده کیف است و چیزی که در جای‌چتر ایستاده چتر.",
    "o3": "زبان‌آموزی که گویندهٔ هر جمله را درست نسنجیده باشد صاحب‌ها را جابه‌جا می‌کند؛ اما راج دربارهٔ کیفِ خودش با «わたしの» حرف می‌زند و دربارهٔ چترِ یامادا با «やまださんの» می‌پرسد."
   },
   "feedback": {
    "f1Fa": "برای هر جمله از خودت بپرس: گوینده کیست و دربارهٔ مالکِ چه چیزی حرف می‌زند؟",
    "f2HintFa": "نامِ هر چیز را در هر گزینه جداگانه پیدا کن و با چیزی که راج به آن اشاره می‌کند مقایسه کن؛ سپس صاحبِ هر چیز را بسنج.",
    "f3ExplainFa": "پاسخ: «わたしの かばんです。 やまださんの かさですか。» قاعده: صاحب اول می‌آید و بعد نامِ چیز. مثال: «ラジさんの かばんです» یعنی «کیفِ راج است»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-09-vocab-zasshi-m1": {
   "id": "ex-stn-l02a-09-vocab-zasshi-m1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-09-vocab-zasshi:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "یامادا به نشریهٔ رنگی‌ای روی میز اشاره می‌کند که هر ماه چاپ می‌شود و نامش را می‌گوید. جملهٔ یامادا را کامل کن.",
   "promptJa": "__ です。",
   "options": [
    {
     "id": "o1",
     "label": "しんぶん"
    },
    {
     "id": "o2",
     "label": "ざっし"
    },
    {
     "id": "o3",
     "label": "しりょう"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o1": "هر دو واژه به چیزهای چاپیِ روی میز اشاره دارند و زبان‌آموز آن‌ها را با هم جابه‌جا می‌کند؛ اما «しんぶん» روزنامه است که هر روز چاپ می‌شود، نه نشریهٔ ماهانهٔ رنگی.",
    "o3": "راج مدارکِ کار را به خانهٔ یامادا آورده و چون مجله هم از کاغذ است، این واژه به ذهن می‌آید؛ اما «しりょう» به برگه‌های لازم برای کار گفته می‌شود، نه به نشریهٔ رنگی."
   },
   "feedback": {
    "f1Fa": "به دو ویژگیِ چیزی که در صورت توصیف شده نگاه کن: چند وقت یک‌بار چاپ می‌شود و چه شکلی است؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جملهٔ یامادا را بلند بخوان؛ سپس آن را با آن دو ویژگی بسنج.",
    "f3ExplainFa": "پاسخ: «ざっし». «ざっし» یعنی مجله؛ نشریه‌ای رنگی که معمولاً هفتگی یا ماهانه چاپ می‌شود: «ラジさんの ざっし» یعنی «مجلهٔ راج»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-09-vocab-zasshi-m2": {
   "id": "ex-stn-l02a-09-vocab-zasshi-m2",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-09-vocab-zasshi:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "«しんぶん» یعنی چه؟",
   "options": [
    {
     "id": "o1",
     "label": "برگه‌های خبریِ روزانه"
    },
    {
     "id": "o2",
     "label": "نشریهٔ رنگیِ ماهانه"
    },
    {
     "id": "o3",
     "label": "برگه‌های لازم برای کار"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "هر دو واژه نشریهٔ چاپی‌اند و روی میزِ یامادا کنار هم دیده می‌شوند؛ اما این توصیف به «ざっし» می‌خواند که معمولاً ماهانه یا هفتگی است.",
    "o3": "راج مدارکِ کار را به خانهٔ یامادا آورده و چون هر دو از کاغذند، این گزینه به ذهن می‌آید؛ اما این توصیف به «しりょう» می‌خواند، نه به این واژه."
   },
   "feedback": {
    "f1Fa": "هر دو چیزِ چاپیِ روی میز را در نظر بگیر: یکی هر روز و دیگری هر ماه چاپ می‌شود. واژهٔ پرسش نامِ کدام‌یک از آن دو است؟",
    "f2HintFa": "هر گزینه را جداگانه به خودت بگو و از خودت بپرس: این توصیف مالِ کدام واژهٔ ژاپنی است؟ سپس آن واژه را با واژهٔ پرسش مقایسه کن.",
    "f3ExplainFa": "پاسخ: «برگه‌های خبریِ روزانه». «しんぶん» یعنی روزنامه؛ کاغذِ خبری‌ای که هر روز چاپ می‌شود: «わたしの しんぶんです» یعنی «روزنامهٔ من است»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-09-vocab-zasshi-b1": {
   "id": "ex-stn-l02a-09-vocab-zasshi-b1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-09-vocab-zasshi:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا روزنامهٔ امروزِ روی میز را نشان می‌دهد و می‌گوید مالِ اوست. جملهٔ یامادا را کامل کن.",
   "promptJa": "わたしの __ です。",
   "options": [
    {
     "id": "o1",
     "label": "しんぶん"
    },
    {
     "id": "o2",
     "label": "ざっし"
    },
    {
     "id": "o3",
     "label": "しりょう"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "わたしの",
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o2": "هر دو واژه نشریهٔ چاپی‌اند و روی همین میز کنار هم دیده می‌شوند؛ زبان‌آموزی که دو واژهٔ تازهٔ این بخش را با هم می‌آمیزد ممکن است جایش را عوض کند. اما «ざっし» مجله است، نه روزنامهٔ هر روز.",
    "o3": "راج مدارکِ کار را به خانهٔ یامادا آورده و این واژه به‌عنوان «مالِ راج» آشنا است؛ اما مدارک برگه‌های لازم برای کارند و روزنامه نیستند."
   },
   "feedback": {
    "f1Fa": "به چیزی که یامادا نشان می‌دهد نگاه کن: چند وقت یک‌بار چاپ می‌شود و چه ظاهری دارد؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جملهٔ یامادا را بلند بخوان؛ با کدام واژه، حرفِ یامادا دربارهٔ یک چیزِ چاپیِ روزانه است؟",
    "f3ExplainFa": "پاسخ: «しんぶん». «しんぶん» یعنی روزنامه و با نشانِ پیوند به صاحبش وصل می‌شود: «わたしの しんぶんです。» یعنی «روزنامهٔ من است»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-09-vocab-zasshi-b2": {
   "id": "ex-stn-l02a-09-vocab-zasshi-b2",
   "type": "word-order",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-09-vocab-zasshi:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "راج مجلهٔ رنگیِ روی میز را نشان می‌دهد و می‌پرسد آیا مالِ یامادا است. یامادا پاسخ می‌دهد که آن مجله مالِ او نیست. جملهٔ یامادا را با کاشی‌ها بساز.",
   "chunks": [
    {
     "id": "t0",
     "ja": "わたしの"
    },
    {
     "id": "t1",
     "ja": "ざっしでは"
    },
    {
     "id": "t2",
     "ja": "ありません"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2"
   ],
   "feedback": {
    "f1Fa": "اول از خودت بپرس: دربارهٔ چه چیزی و چه کسی حرف می‌زنیم؟ کاشیِ صاحب و کاشیِ نامِ مجله را جدا کن.",
    "f2HintFa": "هر کاشی را جداگانه بلند بخوان و از خودت بپرس: کدام‌یک صاحب را می‌گوید، کدام‌یک چیز را و کدام‌یک رد کردن را؟ سپس ترتیب را با جمله‌های مالکیتِ همین فصل مقایسه کن.",
    "f3ExplainFa": "پاسخ: «わたしの ざっしでは ありません。» یعنی «این مجلهٔ من نیست». صاحب اول می‌آید، بعد نامِ چیز و در پایان «では ありません»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-09-vocab-zasshi-x1": {
   "id": "ex-stn-l02a-09-vocab-zasshi-x1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-09-vocab-zasshi:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا به چیزی روی میز اشاره می‌کند که هر روز صبح به خانه‌اش می‌رسد و خبر دارد. راج می‌خواهد بپرسد مالِ یاماداست یا نه. پرسشِ راج را کامل کن.",
   "promptJa": "ラジ： やまださんの __ ですか。",
   "options": [
    {
     "id": "o1",
     "label": "ざっし"
    },
    {
     "id": "o2",
     "label": "しんぶん"
    },
    {
     "id": "o3",
     "label": "しりょう"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "ラジ：",
    "やまださんの",
    null,
    "ですか。"
   ],
   "distractorRationaleFa": {
    "o1": "هر دو نشریه‌اند و روی همان میزند؛ اما این گزینه نشریهٔ رنگیِ هفتگی یا ماهانه است و خبرهای هر روز را ندارد.",
    "o3": "مدارکِ کار در این فصل زیاد دیده شده و ممکن است هر برگه‌ای با آن یکی گرفته شود؛ اما مدارک برای کار لازم می‌شوند و هر روز صبح به خانه نمی‌رسند."
   },
   "feedback": {
    "f1Fa": "به دو ویژگیِ آن چیز در پرسش نگاه کن: کِی به خانه می‌رسد و چه چیزی درونش هست؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ کدام‌یک با آن دو ویژگی می‌خواند؟",
    "f3ExplainFa": "پاسخ: «しんぶん». «やまださんの しんぶんですか。» یعنی «آیا این روزنامهٔ یامادا است؟»؛ «しんぶん» روزنامه است، «ざっし» مجله و «しりょう» مدارکِ کار."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-10-vocab-drinks-m1": {
   "id": "ex-stn-l02a-10-vocab-drinks-m1",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-10-vocab-drinks:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "«みず» یعنی چه؟",
   "options": [
    {
     "id": "o1",
     "label": "نوشیدنیِ شیرینِ میوه‌ای"
    },
    {
     "id": "o2",
     "label": "چایِ دم‌شده با رنگ تیره"
    },
    {
     "id": "o3",
     "label": "مایعِ بی‌رنگ و بی‌مزه"
    }
   ],
   "correctOptionId": "o3",
   "distractorRationaleFa": {
    "o1": "در فارسی «آب‌میوه» هم با «آب» شروع می‌شود و ممکن است این گزینه به ذهن بیاید؛ اما این توصیف به «ジュース» می‌خواند و «みず» نوشیدنیِ ساده و بی‌رنگ است.",
    "o2": "در مکالمه تنها نوشیدنیِ معرفی‌شده چای بود و ممکن است هر نوشیدنی را با آن یکی بگیریم؛ اما این توصیف به «こうちゃ» می‌خواند و «みず» نه رنگ دارد و نه مزه."
   },
   "feedback": {
    "f1Fa": "این واژه را برای خودت بلند بخوان؛ کدام لیوانِ روی میزِ یامادا با این نام به‌یادت می‌آید؟",
    "f2HintFa": "سه گزینه سه نوشیدنیِ روی میزِ یامادا را توصیف می‌کنند. هر گزینه را جداگانه به این واژه نسبت بده؛ کدام نسبت را با اطمینان می‌گویی؟",
    "f3ExplainFa": "پاسخ: «مایعِ بی‌رنگ و بی‌مزه». «みず» یعنی آب و با نشانِ پیوند به صاحبش وصل می‌شود: «わたしの みず» یعنی «آبِ من»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-10-vocab-drinks-m2": {
   "id": "ex-stn-l02a-10-vocab-drinks-m2",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-10-vocab-drinks:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "یامادا چایِ سیاهی دم کرده است؛ رنگش تیره است و با برگ‌های تخمیرشده درست می‌شود. او به لیوان آن اشاره می‌کند و نامش را می‌گوید. جملهٔ یامادا را کامل کن.",
   "promptJa": "__ です。",
   "options": [
    {
     "id": "o1",
     "label": "おちゃ"
    },
    {
     "id": "o2",
     "label": "ジュース"
    },
    {
     "id": "o3",
     "label": "こうちゃ"
    }
   ],
   "correctOptionId": "o3",
   "clozeTokens": [
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o1": "چایِ تعارف‌شده در مکالمه با این واژه نام‌گذاری شده و زبان‌آموز ممکن است هر چای را با آن یکی بگیرد؛ اما «おちゃ» معمولاً چایِ سبز ژاپنی است و چای سیاه واژهٔ خودش را دارد.",
    "o2": "هر سه واژهٔ تازهٔ همین بخش‌اند و کنار هم دیده شده‌اند؛ اما «ジュース» نوشیدنیِ میوه است، نه چایِ دم‌شده."
   },
   "feedback": {
    "f1Fa": "به جنسِ نوشیدنی‌ای که در صورت توصیف شده نگاه کن: از چه چیزی درست شده و چه رنگی دارد؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جملهٔ یامادا را بلند بخوان؛ کدام‌یک با چیزی که یامادا دم کرده و در لیوان ریخته می‌خواند؟",
    "f3ExplainFa": "پاسخ: «こうちゃ». «こうちゃ» یعنی چای سیاه؛ چای با برگ‌های تخمیرشده و رنگ تیره: «わたしの こうちゃです。» یعنی «این چایِ سیاهِ من است»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-10-vocab-drinks-b1": {
   "id": "ex-stn-l02a-10-vocab-drinks-b1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-10-vocab-drinks:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا به لیوانِ نوشیدنیِ زردرنگِ پیشِ راج نگاه می‌کند و می‌خواهد بپرسد آیا آن آب‌میوه است. پرسشِ یامادا را کامل کن.",
   "promptJa": "ラジさんの __ ですか。",
   "options": [
    {
     "id": "o1",
     "label": "みず"
    },
    {
     "id": "o2",
     "label": "ジュース"
    },
    {
     "id": "o3",
     "label": "おちゃ"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "ラジさんの",
    null,
    "ですか。"
   ],
   "distractorRationaleFa": {
    "o1": "در فارسی «آب‌میوه» با «آب» شروع می‌شود و این واژه برای نوشیدنیِ میوه‌ای به ذهن می‌آید؛ اما «みず» فقط آبِ ساده است و رنگ و مزهٔ میوه ندارد.",
    "o3": "چایِ تعارف‌شده در مکالمه با این واژه نام‌گذاری شده و زبان‌آموز ممکن است هر لیوانِ روی میز را با آن یکی بگیرد؛ اما «おちゃ» چای است و از برگ دم می‌شود، نه از میوه."
   },
   "feedback": {
    "f1Fa": "به رنگ و جنسِ نوشیدنی در پرسش نگاه کن: از چه چیزی گرفته شده است؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و پرسش را بلند بخوان؛ با کدام واژه، پرسشِ یامادا دربارهٔ یک نوشیدنیِ میوه‌ای است؟",
    "f3ExplainFa": "پاسخ: «ジュース». «ラジさんの ジュースですか。» یعنی «آیا این آب‌میوهٔ راج است؟» و «みず» آب است و «おちゃ» چای."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-10-vocab-drinks-b2": {
   "id": "ex-stn-l02a-10-vocab-drinks-b2",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-10-vocab-drinks:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "راج به لیوانی اشاره می‌کند و می‌پرسد آیا آب‌میوه است. یامادا می‌گوید نه، این آب است. کدام واژه در جای خالی می‌نشیند؟",
   "promptJa": "ラジ： ジュースですか。 やまだ： いいえ、 __ です。",
   "options": [
    {
     "id": "o1",
     "label": "みず"
    },
    {
     "id": "o2",
     "label": "おちゃ"
    },
    {
     "id": "o3",
     "label": "こうちゃ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "ラジ：",
    "ジュースですか。",
    "やまだ：",
    "いいえ、",
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o2": "چایِ تعارف‌شده در مکالمه با این واژه نام‌گذاری شده و زبان‌آموز ممکن است هر لیوانِ روی میز را چای بداند؛ اما یامادا پاسخِ راج را رد می‌کند و می‌گوید این آب است؛ چای نوشیدنیِ دیگری بود.",
    "o3": "این نوشیدنی هم تازه آمده و رنگ تیره‌ای دارد؛ اما یامادا می‌گوید این آب است و آب نه از برگ دم می‌شود و نه رنگ تیره دارد."
   },
   "feedback": {
    "f1Fa": "به جوابِ میزبان نگاه کن: او چه چیزی را رد می‌کند و در پاسخ چه می‌گوید؟",
    "f2HintFa": "واژهٔ پرسش‌شده را دوباره بخوان؛ میزبان با «いいえ» جواب می‌دهد. حالا هر گزینه را در جای خالی بگذار و با جملهٔ پرسش مقایسه کن: کدام واژه با این جواب می‌خواند؟",
    "f3ExplainFa": "پاسخ: «みず». «いいえ、みずです。» یعنی «نه، آب است». «おちゃ» و «こうちゃ» دو نوع چای‌اند و با پاسخِ یامادا نمی‌خوانند."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-10-vocab-drinks-x1": {
   "id": "ex-stn-l02a-10-vocab-drinks-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-10-vocab-drinks:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "راج به لیوانِ چایِ سیاهِ یامادا اشاره می‌کند و می‌خواهد بگوید آن چای مالِ یامادا است. چگونه به آن اشاره می‌کند؟",
   "options": [
    {
     "id": "o1",
     "label": "やまださんの おちゃ"
    },
    {
     "id": "o2",
     "label": "やまださんの こうちゃ"
    },
    {
     "id": "o3",
     "label": "やまださんの みず"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "این واژه در مکالمه آمده و زبان‌آموز ممکن است هر چایِ تعارف‌شده را با آن بنامد؛ اما این گزینه چایِ سبز ژاپنی است و صورتِ پرسش از چای سیاه می‌گوید.",
    "o3": "یامادا در این صحنه چند نوشیدنی دارد و این واژه هم تازه است؛ اما آب چای نیست و رنگ تیره ندارد."
   },
   "feedback": {
    "f1Fa": "به دو نکته در پرسش نگاه کن: نوشیدنی از چه چیزی دم شده و مالِ کیست؟",
    "f2HintFa": "از بخشِ مشترکِ سه گزینه بگذر و فقط نامِ نوشیدنی را با جنسش بسنج؛ کدام گزینه با آن نوشیدنی دم‌شده می‌خواند؟",
    "f3ExplainFa": "پاسخ: «やまださんの こうちゃ». «こうちゃ» چای سیاه است و «やまださんの こうちゃ» یعنی «چایِ سیاهِ یامادا». «おちゃ» معمولاً چای سبز است و «みず» آب."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-11-grammar-kono-k2": {
   "id": "ex-stn-l02a-11-grammar-kono-k2",
   "type": "meaning-select",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-11-grammar-kono:function",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "راج می‌گوید «このひとは だれですか。» او با این جمله چه می‌کند؟",
   "options": [
    {
     "id": "o1",
     "label": "به یکی از افرادِ عکس اشاره می‌کند و می‌پرسد که او کیست"
    },
    {
     "id": "o2",
     "label": "یکی از افرادِ عکس را به یامادا معرفی می‌کند و می‌گوید او کیست"
    },
    {
     "id": "o3",
     "label": "می‌پرسد آیا آن شخصِ داخل عکس یامادا است یا یک نفر دیگر"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "زبان‌آموزی که «だれ» را در جمله نمی‌بیند جمله را خبری می‌خواند و آن را معرفی می‌پندارد؛ اما «だれですか。» پرسش است و گوینده هویت شخص را نمی‌داند.",
    "o3": "زبان‌آموزی که فقط به پایان جمله نگاه می‌کند آن را پرسش بله‌وخیر می‌گیرد؛ اما «だれ» پرسش «چه کسی» است و پاسخش یک نام است، نه انتخاب بین دو نفر."
   },
   "feedback": {
    "f1Fa": "جملهٔ داخل نقل‌قول را یک بار آهسته دوباره بخوان؛ بعد صحنه را تصور کن: راج، میز و عکس.",
    "f2HintFa": "هر گزینه را کنار همان جمله بگذار؛ واژه‌های جمله با کدام گزینه جور درمی‌آیند؟ راج در پایان جمله از یامادا چه چیزی را می‌خواهد بداند؟",
    "f3ExplainFa": "پاسخ درست: به یکی از افرادِ عکس اشاره می‌کند و می‌پرسد که او کیست. «この» پیش از نام می‌آید و به چیزی نزدیک گوینده اشاره می‌کند: «このひとは だれですか。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-11-grammar-kono-k5": {
   "id": "ex-stn-l02a-11-grammar-kono-k5",
   "type": "cloze",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-11-grammar-kono:contrast",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "راج کیف یامادا را از روی زمین برداشته و در دست دارد. یامادا به آن اشاره می‌کند و می‌گوید: آن کیف، کیفِ من است. کدام گزینه در جای خالی می‌نشیند؟",
   "promptJa": "＿＿ わたしの かばんです。",
   "options": [
    {
     "id": "o1",
     "label": "このかばんは"
    },
    {
     "id": "o2",
     "label": "そのかばんは"
    },
    {
     "id": "o3",
     "label": "あのかばんは"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    null,
    "わたしの",
    "かばんです。"
   ],
   "distractorRationaleFa": {
    "o1": "این گزینه به چیزی نزدیک گوینده اشاره می‌کند؛ زبان‌آموزی که فاصله را فقط از دید خودش می‌سنجد آن را برمی‌گزیند، اما کیف در دست راج است، یعنی نزدیک شنونده.",
    "o3": "این گزینه به چیزی دور از گوینده و شنونده اشاره می‌کند؛ زبان‌آموزی که هر چیزی را که «آن» است با اشاره‌گرِ دور نشان می‌دهد آن را برمی‌گزیند، اما کیف نزدیک شنونده است و دور نیست."
   },
   "feedback": {
    "f1Fa": "به وضعیتِ پرسش نگاه کن: کیف در دست چه کسی است و چه کسی دارد حرف می‌زند؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جمله را از زبان یامادا بخوان؛ کیف نسبت به یامادا و نسبت به راج در چه فاصله‌ای است؟",
    "f3ExplainFa": "پاسخ: «そのかばんは». چیزی که نزدیک شنونده است با «その» و نامش نشان داده می‌شود: «そのかばんは わたしの かばんです。»؛ مثال: «そのしんぶんは わたしの しんぶんです。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-11-grammar-kono-b1": {
   "id": "ex-stn-l02a-11-grammar-kono-b1",
   "type": "cloze",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-11-grammar-kono:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "روی میز چند لیوان چای است. میزبان می‌گوید چای تو هم روی میز است، اما نمی‌گوید کدام‌یک. تو می‌پرسی: کدام چای؟ کدام گزینه در جای خالی می‌نشیند؟",
   "promptJa": "＿＿ ですか。",
   "options": [
    {
     "id": "o1",
     "label": "このおちゃ"
    },
    {
     "id": "o2",
     "label": "そのおちゃ"
    },
    {
     "id": "o3",
     "label": "どのおちゃ"
    }
   ],
   "correctOptionId": "o3",
   "clozeTokens": [
    null,
    "ですか。"
   ],
   "distractorRationaleFa": {
    "o1": "این گزینه به یک لیوان مشخص نزدیک گوینده اشاره می‌کند، یعنی «این چای؟»؛ اما تو هیچ لیوانی را نشان نمی‌دهی و می‌خواهی میزبان خودش بگوید کدام‌یک چای توست.",
    "o2": "این گزینه به یک لیوان مشخص نزدیک شنونده اشاره می‌کند، یعنی «آن چای؟»؛ اما پرسش تو دربارهٔ یک لیوان مشخص نیست و میزبان باید خودش یکی را معرفی کند."
   },
   "feedback": {
    "f1Fa": "به وضعیتِ پرسش نگاه کن: تو هیچ لیوانی را نشان نمی‌دهی و هنوز نمی‌دانی کدام‌یک چای توست؛ میزبان باید آن را مشخص کند.",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جمله را از زبان خودت بخوان. با کدام گزینه جمله دربارهٔ یک لیوانِ معین است و با کدام دربارهٔ انتخابِ یکی از چند لیوان؟ آن را با صحنه بسنج.",
    "f3ExplainFa": "پاسخ: «どのおちゃ». برای پرسیدن «کدام …؟»، «どの» با نام چیز می‌آید و تنها نمی‌ماند: «どのおちゃですか。»؛ مثال: «どのかばんですか。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-11-grammar-kono-b2": {
   "id": "ex-stn-l02a-11-grammar-kono-b2",
   "type": "word-order",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-11-grammar-kono:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا چتر را در دست دارد و به راج می‌گوید: این چتر، چترِ توست. کاشی‌ها را به ترتیب درست بچین.",
   "chunks": [
    {
     "id": "t0",
     "ja": "このかさ"
    },
    {
     "id": "t1",
     "ja": "は"
    },
    {
     "id": "t2",
     "ja": "ラジさんの"
    },
    {
     "id": "t3",
     "ja": "かさです"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2",
    "t3"
   ],
   "feedback": {
    "f1Fa": "اول ببین گوینده به چه چیزی اشاره می‌کند و چه چیزی را دربارهٔ آن می‌گوید.",
    "f2HintFa": "کدام کاشی به چترِ نزدیک گوینده اشاره می‌کند؟ آن را پیدا کن؛ بعد به جایگاهش نسبت به کاشی «は» فکر کن.",
    "f3ExplainFa": "ترتیب درست: «このかさは ラジさんの かさです。» اشاره‌گر و نامِ چیز با «は» در آغاز جمله می‌آیند و خبرِ جمله پیش از «です» می‌نشیند."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-11-grammar-kono-x1": {
   "id": "ex-stn-l02a-11-grammar-kono-x1",
   "type": "response-select",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-11-grammar-kono:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کنار در ایستاده‌ای و روزنامه‌ای در دست داری. یامادا کنار میز است؛ یک روزنامه روی میزِ اوست و یکی روی صندلیِ پنجره. یامادا می‌گوید «あのしんぶんは わたしの しんぶんです». کدام‌یک را می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "روزنامه‌ای که تو در دست داری"
    },
    {
     "id": "o2",
     "label": "روزنامه‌ای که روی میز یامادا است"
    },
    {
     "id": "o3",
     "label": "روزنامه‌ای که کنار پنجره است"
    }
   ],
   "correctOptionId": "o3",
   "distractorRationaleFa": {
    "o1": "زبان‌آموزی که «あの» را با اشاره‌گرِ نزدیک شنونده اشتباه می‌گیرد این را برمی‌گزیند؛ اما روزنامهٔ در دست تو نزدیک شنونده است و «あの» برای چیزی است که از گوینده و شنونده دور است.",
    "o2": "زبان‌آموزی که «あの» را با اشاره‌گرِ نزدیک گوینده اشتباه می‌گیرد این را برمی‌گزیند؛ اما روزنامهٔ روی میز یامادا نزدیک گوینده است و دور نیست."
   },
   "feedback": {
    "f1Fa": "سه روزنامه را در صحنه پیدا کن: یکی در دست تو، یکی روی میز یامادا و یکی کنار پنجره. یامادا با جمله‌اش کدام‌یک را نشان می‌دهد؟",
    "f2HintFa": "به اشاره‌گرِ آغازِ جملهٔ یامادا نگاه کن: آن اشاره‌گر برای چیزی است که از گوینده و شنونده چه فاصله‌ای دارد؟ سپس همان فاصله را بین سه روزنامه پیدا کن.",
    "f3ExplainFa": "پاسخ درست: روزنامه‌ای که کنار پنجره است. «あの» به چیزی اشاره می‌کند که از گوینده و شنونده دور است؛ آن روزنامه نه در دست توست و نه روی میز یامادا. مثال: «あのかさは ラジさんのかさです。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-12-invite-m1": {
   "id": "ex-stn-l02a-12-invite-m1",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-12-invite:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "مهمان هنوز پشت در ایستاده و تو در را باز نگه داشته‌ای. چه می‌گویی؟",
   "options": [
    {
     "id": "o1",
     "label": "どうぞ はいってください。"
    },
    {
     "id": "o2",
     "label": "おじゃまします。"
    },
    {
     "id": "o3",
     "label": "ごめんください。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این جملهٔ مهمان است، نه میزبان؛ زبان‌آموزی که نقش گوینده‌ها را جابه‌جا می‌کند آن را انتخاب می‌کند.",
    "o3": "این را کسی می‌گوید که پشت در ایستاده و می‌خواهد وارد شود؛ میزبانِ پشتِ درِ باز این را نمی‌گوید."
   },
   "feedback": {
    "f1Fa": "به وضعیتِ پرسش نگاه کن: مهمان هنوز پشت در است و تو در را نگه داشته‌ای. تو چه نقشی داری؟",
    "f2HintFa": "نقش گوینده را مشخص کن: تو میزبانی یا کسی که تازه رسیده‌ای؟ سپس هر گزینه را با وضعیتِ پرسش بسنج.",
    "f3ExplainFa": "پاسخ: «どうぞ はいってください。» است. میزبان با آن کسی را به داخل فرا می‌خواند؛ مهمان در پاسخ «おじゃまします。» را می‌گوید."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-12-invite-s1": {
   "id": "ex-stn-l02a-12-invite-s1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-12-invite:situation",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "در خانهٔ یامادا، میزبان لیوان آب را جلوی راج می‌گذارد. جملهٔ او را کامل کن.",
   "promptJa": "みずです。 ＿＿",
   "options": [
    {
     "id": "o1",
     "label": "どうぞ はいってください。"
    },
    {
     "id": "o2",
     "label": "どうぞ。"
    },
    {
     "id": "o3",
     "label": "おじゃまします。"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "みずです。",
    null
   ],
   "distractorRationaleFa": {
    "o1": "هر دو جملهٔ میزبان با گزینهٔ درست آغاز می‌شوند؛ زبان‌آموزی که هنوز فرقشان را نگرفته جملهٔ بلندِ فراخواندن به داخل را برای تعارف هم به‌کار می‌برد، اما مهمان پشت در نیست و چیزی به او تعارف می‌شود.",
    "o3": "این جملهٔ مهمان هنگام ورود است، نه میزبانی که چیزی تعارف می‌کند؛ زبان‌آموزی که نقش‌ها را جابه‌جا می‌کند آن را برمی‌گزیند."
   },
   "feedback": {
    "f1Fa": "به جای خالی نگاه کن: یامادا چه چیزی را جلوی راج گذاشته و پیش از جای خالی چه گفته است؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و بلند بخوان؛ راج در این لحظه هنوز پشت در است یا کنار میز نشسته است؟",
    "f3ExplainFa": "پاسخ: «どうぞ。» میزبان هنگام تعارف چیزی آن را می‌گوید و یعنی «بفرمایید»؛ دعوت به داخل جملهٔ بلندتری دارد: «どうぞ はいってください。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-12-invite-b1": {
   "id": "ex-stn-l02a-12-invite-b1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-12-invite:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "در دفتر کار، راج مدارکی را برای کیم‌سان آورده است و پشت درِ اتاق او ایستاده است. کیم‌سان در را برایش باز نگه داشته است. گفت‌وگوی کوتاه را کامل کن.",
   "promptJa": "キムさん： ＿＿ ラジさん： おじゃまします。",
   "options": [
    {
     "id": "o1",
     "label": "おじゃまします。"
    },
    {
     "id": "o2",
     "label": "どうぞ。"
    },
    {
     "id": "o3",
     "label": "どうぞ はいってください。"
    }
   ],
   "correctOptionId": "o3",
   "clozeTokens": [
    "キムさん：",
    null,
    "ラジさん：",
    "おじゃまします。"
   ],
   "distractorRationaleFa": {
    "o1": "این جملهٔ مهمان است و در دهان میزبان جا نمی‌گیرد؛ زبان‌آموزی که نقش گوینده‌ها را جابه‌جا می‌کند و به جملهٔ بعدی نگاه نمی‌کند آن را انتخاب می‌کند.",
    "o2": "این را میزبان هنگام تعارف چیزی می‌گوید؛ در این صحنه چیزی تعارف نشده و راج هنوز پشت در است و باید به داخل فرا خوانده شود."
   },
   "feedback": {
    "f1Fa": "به وضعیتِ پرسش نگاه کن: کیم‌سان در را باز نگه داشته و راج هنوز بیرون ایستاده است. کیم‌سان از او چه می‌خواهد؟",
    "f2HintFa": "به جملهٔ راج بعد از جای خالی نگاه کن؛ او در پاسخ به چه جمله‌ای این را می‌گوید؟ هر گزینه را کنار آن بگذار و گفت‌وگو را بلند بخوان.",
    "f3ExplainFa": "پاسخ: «どうぞ はいってください。» میزبان با آن مهمان را به داخل فرا می‌خواند و مهمان در پاسخ «おじゃまします。» را می‌گوید؛ مثال: هنگام ورود به اتاقِ یک همکار هم همین جمله را می‌گویی."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-12-invite-x1": {
   "id": "ex-stn-l02a-12-invite-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-12-invite:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "در دفتر کار، کیم‌سان راج را به اتاق خودش فرا می‌خواند. راج وارد می‌شود و روی صندلی می‌نشیند. سپس مجله‌ای را جلوی او می‌گذارد. کیم‌سان در این لحظه چه می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "どうぞ はいってください。"
    },
    {
     "id": "o2",
     "label": "おじゃまします。"
    },
    {
     "id": "o3",
     "label": "どうぞ。"
    }
   ],
   "correctOptionId": "o3",
   "distractorRationaleFa": {
    "o1": "زبان‌آموزی که برای هر تعارفِ میزبان جملهٔ بلندِ دعوت را به‌کار می‌برد این را برمی‌گزیند؛ اما راج پیش‌تر به داخل فرا خوانده شده و نشسته است و این جملهٔ لحظهٔ ورود است.",
    "o2": "این جملهٔ مهمان هنگام ورود است، نه میزبان؛ زبان‌آموزی که نقش گوینده را جابه‌جا می‌کند این را برمی‌گزیند."
   },
   "feedback": {
    "f1Fa": "به کارهای راج در صحنه نگاه کن: او در این لحظه هنوز پشت در است یا جلوی میز نشسته است؟",
    "f2HintFa": "هر گزینه را از زبان کیم‌سان بخوان و با دو لحظهٔ صحنه بسنج: کدام جمله به لحظهٔ ورود می‌خواند و کدام به لحظه‌ای که چیزی پیش راج گذاشته شده است؟",
    "f3ExplainFa": "پاسخ درست: «どうぞ。» میزبان هنگام تعارف چیزی تنها «どうぞ。» را می‌گوید و یعنی «بفرمایید»؛ دعوت به داخل را پیش‌تر و با جملهٔ بلندتر گفته است. مثال: «みずです。どうぞ。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-13-grammar-kore-k2": {
   "id": "ex-stn-l02a-13-grammar-kore-k2",
   "type": "meaning-select",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-13-grammar-kore:function",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "راج می‌گوید «これ、あしたの しごとの しりょうです。» او با «これ» چه می‌کند؟",
   "options": [
    {
     "id": "o1",
     "label": "به چیزی که در دست دارد اشاره می‌کند و بعد می‌گوید آن چیست"
    },
    {
     "id": "o2",
     "label": "می‌پرسد آن چیزی که در دست دارد مدارکِ کار است یا نه"
    },
    {
     "id": "o3",
     "label": "چیزی را که در دست دارد به یامادا تعارف می‌کند و می‌گوید بفرمایید"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "زبان‌آموزی که پایان جمله را درست نمی‌خواند آن را پرسش می‌پندارد؛ اما جمله با «です» بسته شده و خبری است: راج می‌گوید آن چیزی که در دست دارد چیست.",
    "o3": "در موقعیتِ دادنِ چیزی، عبارتِ تعارف «بفرمایید» است که پیش‌تر دیدی؛ اما «これ» تعارف نیست و جمله مشخص می‌کند این چیز چیست."
   },
   "feedback": {
    "f1Fa": "جملهٔ داخل نقل‌قول را آهسته دوباره بخوان؛ به پایان جمله و به واژه‌های بعد از ویرگول دقت کن.",
    "f2HintFa": "آنچه پس از واژهٔ نخست آمده را با هر گزینه بسنج: از این جمله دربارهٔ آن چیز چه چیزی فهمیده می‌شود؟",
    "f3ExplainFa": "پاسخ درست: به چیزی که در دست دارد اشاره می‌کند و بعد می‌گوید آن چیست. «これ» به چیزی نزدیک گوینده اشاره می‌کند و تنها می‌آید: «これ、あしたの しごとの しりょうです。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-13-grammar-kore-k5": {
   "id": "ex-stn-l02a-13-grammar-kore-k5",
   "type": "cloze",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-13-grammar-kore:contrast",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "عکس در دست راج است. یامادا به آن اشاره می‌کند و می‌پرسد: آن عکس، عکسِ توست؟ کدام گزینه در جای خالی می‌نشیند؟",
   "promptJa": "＿＿ は ラジさんの しゃしんですか。",
   "options": [
    {
     "id": "o1",
     "label": "これ"
    },
    {
     "id": "o2",
     "label": "あれ"
    },
    {
     "id": "o3",
     "label": "それ"
    }
   ],
   "correctOptionId": "o3",
   "clozeTokens": [
    null,
    "は",
    "ラジさんの",
    "しゃしんですか。"
   ],
   "distractorRationaleFa": {
    "o1": "عکس در دست گوینده نیست؛ زبان‌آموزی که فاصله را فقط از دید خودش می‌سنجد اشاره‌گرِ نزدیک گوینده را برمی‌گزیند، اما عکس نزدیک شنونده است.",
    "o2": "عکس از گوینده و شنونده دور نیست؛ زبان‌آموزی که هر چیزی را که «آن» است با اشاره‌گرِ دور نشان می‌دهد این را برمی‌گزیند، اما عکس در دست شنونده است."
   },
   "feedback": {
    "f1Fa": "به وضعیتِ پرسش نگاه کن: عکس در دست کیست و چه کسی جملهٔ پرسش را می‌گوید؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جمله را از زبان یامادا بخوان؛ عکس نسبت به یامادا و نسبت به راج در چه فاصله‌ای است؟",
    "f3ExplainFa": "پاسخ: «それ». چیزی که نزدیک شنونده است با «それ» نشان داده می‌شود و این اشاره‌گر تنها می‌آید: «それは ラジさんの しゃしんですか。»؛ مثال: «それは やまださんの ざっしです。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-13-grammar-kore-b1": {
   "id": "ex-stn-l02a-13-grammar-kore-b1",
   "type": "cloze",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-13-grammar-kore:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کنار یامادا، وسط اتاق ایستاده‌ای. روی صندلیِ کنار پنجره چیزی افتاده که از این‌جا خوب دیده نمی‌شود. اشاره می‌کنی و می‌پرسی آیا کیف است. کدام گزینه در جای خالی می‌نشیند؟",
   "promptJa": "＿＿ は かばんですか。",
   "options": [
    {
     "id": "o1",
     "label": "あれ"
    },
    {
     "id": "o2",
     "label": "それ"
    },
    {
     "id": "o3",
     "label": "これ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    null,
    "は",
    "かばんですか。"
   ],
   "distractorRationaleFa": {
    "o2": "کیف نزدیک یامادا نیست؛ زبان‌آموزی که فقط «دور از خودش» را می‌سنجد اشاره‌گرِ نزدیک شنونده را برمی‌گزیند.",
    "o3": "کیف در دست تو نیست؛ زبان‌آموزی که فاصله را نادیده می‌گیرد اشاره‌گرِ نزدیک گوینده را برمی‌گزیند."
   },
   "feedback": {
    "f1Fa": "متن پرسش را دوباره بخوان: تو و یامادا کجا ایستاده‌اید و کیف کجاست؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و جمله را بخوان؛ کیف نسبت به تو و نسبت به یامادا در چه فاصله‌ای است؟",
    "f3ExplainFa": "پاسخ: «あれ». برای چیزی که از گوینده و شنونده دور است می‌آید و تنها می‌ماند: «あれは かばんですか。»؛ مثال: «あれは こうちゃです。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-13-grammar-kore-b2": {
   "id": "ex-stn-l02a-13-grammar-kore-b2",
   "type": "word-order",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-13-grammar-kore:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "میزبان لیوانی را در دست دارد و می‌گوید این، چای است. کاشی‌ها را به ترتیب درست بچین.",
   "chunks": [
    {
     "id": "t0",
     "ja": "これ"
    },
    {
     "id": "t1",
     "ja": "は"
    },
    {
     "id": "t2",
     "ja": "おちゃ"
    },
    {
     "id": "t3",
     "ja": "です"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2",
    "t3"
   ],
   "feedback": {
    "f1Fa": "به وضعیتِ پرسش نگاه کن: لیوان در دست میزبان است. گوینده با این جمله چه کاری انجام می‌دهد؟",
    "f2HintFa": "کدام کاشی اشاره‌گر است و کدام نام چیز؟ آن دو را جدا کن؛ بعد به جایگاهِ «は» فکر کن.",
    "f3ExplainFa": "ترتیب درست: «これは おちゃです。» اشاره‌گرِ تنها با «は» در آغاز جمله می‌آید و بعد نام چیز و «です»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-13-grammar-kore-x1": {
   "id": "ex-stn-l02a-13-grammar-kore-x1",
   "type": "response-select",
   "targetSkill": "grammar",
   "targetConcept": "n5-lesson-02:stn-l02a-13-grammar-kore:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "روی میز سه نوشیدنی مختلف است: آب‌میوه، آب و چای سیاه. می‌خواهی بپرسی کدام‌یک آب‌میوه است. کدام جمله همین پرسش را می‌سازد؟",
   "options": [
    {
     "id": "o1",
     "label": "どのジュースですか。"
    },
    {
     "id": "o2",
     "label": "ジュースは どれですか。"
    },
    {
     "id": "o3",
     "label": "どれは ジュースですか。"
    }
   ],
   "correctOptionId": "o2",
   "distractorRationaleFa": {
    "o1": "این جمله پرسش «کدام آب‌میوه؟» را می‌سازد؛ یعنی وقتی چند آب‌میوه روی میز است و تو یکی از آن‌ها را می‌خواهی. زبان‌آموزی که «どの» را با «どれ» جابه‌جا می‌کند آن را برمی‌گزیند، اما در این صحنه فقط یک آب‌میوه بین نوشیدنی‌های مختلف است و پرسش تو «کدام‌یک آب‌میوه است؟» است.",
    "o3": "زبان‌آموزی که «どれ» را با «は» در آغاز جمله می‌گذارد این را برمی‌گزیند؛ اما «どれ» در جای پاسخ می‌نشیند، نه در جای موضوع: جملهٔ درست"
   },
   "feedback": {
    "f1Fa": "به وضعیتِ پرسش نگاه کن: روی میز چند لیوان نوشیدنی مختلف است و فقط یکی از آن‌ها آب‌میوه است. تو چه چیزی را می‌خواهی بدانی؟",
    "f2HintFa": "هر گزینه را بلند بخوان: در هر جمله چه چیزی موضوع است و چه چیزی پرسیده می‌شود؟ آن را با پرسشی که تو در این صحنه داری بسنج.",
    "f3ExplainFa": "پاسخ: «ジュースは どれですか。» نام چیز با «は» اول می‌آید و «どれ» پرسشِ «کدام‌یک» است و در جای پاسخ می‌نشیند؛ مثال: «みずは どれですか。»"
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-14-thanks-m1": {
   "id": "ex-stn-l02a-14-thanks-m1",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-14-thanks:meaning",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "همکارِ تو مدارکی را به تو داده و تو آن را گرفته‌ای. چه می‌گویی؟",
   "options": [
    {
     "id": "o1",
     "label": "ありがとうございます。"
    },
    {
     "id": "o2",
     "label": "いただきます。"
    },
    {
     "id": "o3",
     "label": "おじゃまします。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "هر دو عبارت را گیرندهٔ چیز می‌گوید و در مکالمه پشت‌سرهم آمده‌اند؛ زبان‌آموزی که جای آن‌ها را جابه‌جا می‌کند این را برمی‌گزیند، اما «いただきます。» درست پیش از خوردن یا نوشیدن است و مدارک خوراکی نیست.",
    "o3": "این را مهمان هنگام ورود به خانه یا اتاق کسی می‌گوید؛ تو چیزی گرفته‌ای و در حال ورود نیستی."
   },
   "feedback": {
    "f1Fa": "به وضعیتِ پرسش نگاه کن: تو چیزی را تازه گرفته‌ای و هنوز چیزی نخورده‌ای.",
    "f2HintFa": "نقش خودت را در صحنه مشخص کن: تو چیز را گرفته‌ای یا آن را به دیگری داده‌ای؟ هر گزینه را با پاسخ این پرسش بسنج.",
    "f3ExplainFa": "پاسخ: «ありがとうございます。» است. وقتی چیزی به تو می‌دهند یا برایت کاری می‌کنند، می‌گویی؛ شنونده در پاسخ «いいえ。» می‌گوید."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-14-thanks-s1": {
   "id": "ex-stn-l02a-14-thanks-s1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-14-thanks:situation",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "در دفتر کار، کیم‌سان عکسی را که برای راج چاپ کرده است به او می‌دهد. گفت‌وگوی کوتاه را کامل کن.",
   "promptJa": "ラジさん： ＿＿ キムさん： いいえ。",
   "options": [
    {
     "id": "o1",
     "label": "ごめんください。"
    },
    {
     "id": "o2",
     "label": "ありがとうございます。"
    },
    {
     "id": "o3",
     "label": "おじゃまします。"
    }
   ],
   "correctOptionId": "o2",
   "clozeTokens": [
    "ラジさん：",
    null,
    "キムさん：",
    "いいえ。"
   ],
   "distractorRationaleFa": {
    "o1": "این را مهمان پشت درِ بسته می‌گوید و پاسخ آن از سوی میزبان «بله، شما کیستید؟» است، نه «خواهش می‌کنم»؛ راج چیزی گرفته است و پشت در نیست.",
    "o3": "این را مهمان هنگام ورود به خانه یا اتاق کسی می‌گوید و پاسخ آن دعوت میزبان است، نه «خواهش می‌کنم»؛ راج چیزی گرفته است و تازه وارد نشده است."
   },
   "feedback": {
    "f1Fa": "به جملهٔ کیم‌سان بعد از جای خالی نگاه کن؛ او در پاسخ به چه چیزی چنین جوابی می‌دهد؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و گفت‌وگو را بلند بخوان؛ کدام گزینه با جواب کیم‌سان جور درمی‌آید؟",
    "f3ExplainFa": "پاسخ: «ありがとうございます。» وقتی چیزی به تو می‌دهند سپاس می‌گویی و شنونده در پاسخ «いいえ。» می‌گوید."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-14-thanks-r2": {
   "id": "ex-stn-l02a-14-thanks-r2",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-14-thanks:register",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "تو مدارک را داده‌ای و همکارِ تو می‌گوید «ありがとうございます。» تو در پاسخ چه می‌گویی؟",
   "options": [
    {
     "id": "o1",
     "label": "いいえ。"
    },
    {
     "id": "o2",
     "label": "はい。"
    },
    {
     "id": "o3",
     "label": "いただきます。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "زبان‌آموزی که سپاسگزاری را مثل یک پرسش می‌شنود با «بله» جواب می‌دهد؛ اما «ありがとうございます。» پرسش نیست و پاسخ آن در این درس گزینهٔ درست است.",
    "o3": "این عبارتِ گیرندهٔ چیز پیش از خوردن است و کسی که چیزی داده، آن را در پاسخ به سپاسگزاری نمی‌گوید."
   },
   "feedback": {
    "f1Fa": "به نقش خودت نگاه کن: در این لحظه تو چیزی را داده‌ای یا چیزی را تازه گرفته‌ای؟",
    "f2HintFa": "هر گزینه را در جای پاسخ بگذار و گفت‌وگو را تصور کن؛ کدام جواب طبیعی به نظر می‌رسد؟",
    "f3ExplainFa": "پاسخ: «いいえ。» است. در این درس، پاسخِ «ありがとうございます。» همین است و یعنی «خواهش می‌کنم»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-14-thanks-b1": {
   "id": "ex-stn-l02a-14-thanks-b1",
   "type": "cloze",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-14-thanks:build",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "در دفتر کار، کیم‌سان آب‌میوه را به راج تعارف می‌کند و راج لیوان را می‌گیرد تا بنوشد. جملهٔ آخر راج را کامل کن.",
   "promptJa": "キムさん： ジュースです。どうぞ。 ラジさん： ありがとうございます。 ＿＿",
   "options": [
    {
     "id": "o1",
     "label": "おじゃまします。"
    },
    {
     "id": "o2",
     "label": "ごめんください。"
    },
    {
     "id": "o3",
     "label": "いただきます。"
    }
   ],
   "correctOptionId": "o3",
   "clozeTokens": [
    "キムさん：",
    "ジュースです。どうぞ。",
    "ラジさん：",
    "ありがとうございます。",
    null
   ],
   "distractorRationaleFa": {
    "o1": "این را مهمان هنگام ورود به خانه یا اتاق کسی می‌گوید؛ راج کنار میز نشسته و لیوان در دست اوست. زبان‌آموزی که عبارت‌های مهمان را با هم اشتباه می‌گیرد آن را برمی‌گزیند.",
    "o2": "این را مهمان پشت درِ بسته می‌گوید؛ در این صحنه در باز است و راج لیوانی برای نوشیدن گرفته است."
   },
   "feedback": {
    "f1Fa": "به کارِ راج بلافاصله بعد از جای خالی نگاه کن: او لیوان را گرفته و با آن چه می‌کند؟",
    "f2HintFa": "هر گزینه را در جای خالی بگذار و بلند بخوان؛ کدام با کاری که راج بلافاصله پس از آن انجام می‌دهد می‌خواند؟",
    "f3ExplainFa": "پاسخ: «いただきます。» درست پیش از خوردن یا نوشیدن گفته می‌شود؛ مثال: پیش از خوردن هر غذای دیگری هم همین را می‌گویی."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-14-thanks-x1": {
   "id": "ex-stn-l02a-14-thanks-x1",
   "type": "response-select",
   "targetSkill": "vocab",
   "targetConcept": "n5-lesson-02:stn-l02a-14-thanks:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "در دفتر کار، کیم‌سان آب‌میوه‌ای را به راج تعارف می‌کند و راج «いただきます。» را می‌گوید. او این عبارت را در چه لحظه‌ای می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "هنگامی که لیوان آب‌میوه را از کیم‌سان می‌گیرد"
    },
    {
     "id": "o2",
     "label": "هنگامی که از در وارد دفتر کیم‌سان می‌شود"
    },
    {
     "id": "o3",
     "label": "درست پیش از آنکه لیوان را به لب ببرد"
    }
   ],
   "correctOptionId": "o3",
   "distractorRationaleFa": {
    "o1": "در آن لحظه راج لیوان را تازه گرفته و از کیم‌سان سپاس می‌گوید؛ زبان‌آموزی که دو عبارت را جابه‌جا می‌کند این را برمی‌گزیند، اما «いただきます。» درست پیش از خوردن یا نوشیدن است.",
    "o2": "آن لحظه زمان ورود است و عبارتِ دیگری دارد؛ زبان‌آموزی که «با اجازه» را با اجازهٔ ورود اشتباه می‌گیرد این را برمی‌گزیند، اما «いただきます。» به خوردن و نوشیدن مربوط است."
   },
   "feedback": {
    "f1Fa": "سه لحظه را از نظر کارِ راج با هم مقایسه کن؛ او در هر لحظه چه کاری انجام می‌دهد؟",
    "f2HintFa": "این عبارت را از زبان خودت در هر سه لحظه بگو؛ در کدام لحظه طبیعی به نظر می‌رسد؟",
    "f3ExplainFa": "پاسخ درست: درست پیش از آنکه لیوان را به لب ببرد. «いただきます。» را درست پیش از خوردن یا نوشیدن می‌گویی؛ هنگام گرفتن چیز «ありがとうございます。» می‌گویی."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p1": {
   "id": "ex-stn-l02a-15-practice-p1",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "چتر نزدیک همکارِ تو است و در دست او. کدام اشاره‌گر در جای خالی می‌نشیند؟",
   "promptJa": "＿＿ かさは わたしの かさです。",
   "options": [
    {
     "id": "o1",
     "label": "その"
    },
    {
     "id": "o2",
     "label": "この"
    },
    {
     "id": "o3",
     "label": "あの"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    null,
    "かさは",
    "わたしの",
    "かさです。"
   ],
   "distractorRationaleFa": {
    "o2": "چتر نزدیک گوینده نیست؛ «この» برای چیزی نزدیک خودِ گوینده است.",
    "o3": "چتر دور نیست؛ «あの» برای چیزی دور از گوینده و شنونده است."
   },
   "feedback": {
    "f1Fa": "چتر را در صحنه پیدا کن: نزدیک توست، نزدیک همکارِ تو، یا دور از هر دو؟",
    "f2HintFa": "سه شکلِ همراهِ اسم را با هم مقایسه کن؛ برای چیزی نزدیک شنونده کدام‌یک می‌آید؟",
    "f3ExplainFa": "پاسخ «その» است. قاعده: چیزی نزدیک شنونده با «その» پیش از اسم نشان داده می‌شود. مثال: «その しんぶんは わたしの しんぶんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p2": {
   "id": "ex-stn-l02a-15-practice-p2",
   "type": "meaning-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا چای را جلوی راج می‌گذارد. چه می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "どうぞ。"
    },
    {
     "id": "o2",
     "label": "いただきます。"
    },
    {
     "id": "o3",
     "label": "おじゃまします。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این را کسی می‌گوید که می‌خواهد چیزی بخورد یا بنوشد؛ یامادا چیزی برای خوردن نگرفته است.",
    "o3": "این را مهمان هنگام وارد شدن می‌گوید؛ یامادا در اتاق است و چیزی را پیشنهاد می‌دهد."
   },
   "feedback": {
    "f1Fa": "به کسی که حرف می‌زند نگاه کن: او در این لحظه چه کاری انجام می‌دهد؟",
    "f2HintFa": "نقش‌ها را جدا کن: یکی از این عبارت‌ها را کسی که لیوان را روی میز می‌گذارد می‌گوید، یکی را کسی که تازه از در آمده و یکی را کسی که می‌خواهد بنوشد. این جمله از زبان کدام‌کدام است؟",
    "f3ExplainFa": "پاسخ «どうぞ» است. قاعده: میزبان با این واژه چیزی را پیشنهاد می‌کند. مثال: «おちゃです。どうぞ»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p3": {
   "id": "ex-stn-l02a-15-practice-p3",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "آب‌میوه روی میزی آن‌طرف اتاق است. با نام ژاپنی‌اش به آن اشاره می‌کنی و می‌گویی «آن آب‌میوه است». جمله را کامل کن.",
   "promptJa": "あれは ＿＿ です。",
   "options": [
    {
     "id": "o1",
     "label": "ジュース"
    },
    {
     "id": "o2",
     "label": "みず"
    },
    {
     "id": "o3",
     "label": "こうちゃ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "あれは",
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o2": "این نوشیدنی از میوه گرفته شده است؛ «みず» یعنی آب.",
    "o3": "این نوشیدنی از میوه گرفته شده است؛ «こうちゃ» نوشیدنیِ دیگری با رنگ تیره است."
   },
   "feedback": {
    "f1Fa": "در صحنه چند نوشیدنی هست؟ هر کدام را با نام ژاپنی‌اش در ذهن مرور کن.",
    "f2HintFa": "آن نوشیدنی که از میوه گرفته می‌شود و لیوانش آن‌طرف اتاق است، با کدام نام شناخته می‌شود؟",
    "f3ExplainFa": "پاسخ «ジュース» است. قاعده: برای چیزی دور از هر دو، تنها و بدون اسم، «あれ» می‌آید. مثال: «あれは しんぶんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p4": {
   "id": "ex-stn-l02a-15-practice-p4",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "سه لیوان روی میز است. می‌خواهی بپرسی کدام‌یک آب است.",
   "promptJa": "みずは ＿＿ ですか。",
   "options": [
    {
     "id": "o1",
     "label": "どれ"
    },
    {
     "id": "o2",
     "label": "どの"
    },
    {
     "id": "o3",
     "label": "だれ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "みずは",
    null,
    "ですか。"
   ],
   "distractorRationaleFa": {
    "o2": "بعد از جای خالی اسمی نمی‌آید؛ «どの» باید پیش از اسم بیاید.",
    "o3": "پرسش دربارهٔ لیوان است، نه آدم؛ «だれ» برای آدم است."
   },
   "feedback": {
    "f1Fa": "به بعد از جای خالی نگاه کن: اسمی آمده یا جمله تمام شده؟",
    "f2HintFa": "برای پرسیدن «کدام» از بین چند چیز، بدون اسم، کدام اشاره‌گر را یاد گرفتی؟",
    "f3ExplainFa": "پاسخ «どれ» است. قاعده: پرسش «کدام» بدون اسم با «どれ» ساخته می‌شود. مثال: «キムさんの かさは どれですか»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p5": {
   "id": "ex-stn-l02a-15-practice-p5",
   "type": "word-order",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "مدارک در دست خودِ توست. بگو: «این، مدارکِ من است.»",
   "chunks": [
    {
     "id": "t0",
     "ja": "これは"
    },
    {
     "id": "t1",
     "ja": "わたしの"
    },
    {
     "id": "t2",
     "ja": "しりょう"
    },
    {
     "id": "t3",
     "ja": "です"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2",
    "t3"
   ],
   "feedback": {
    "f1Fa": "اول اشاره، بعد آنچه دربارهٔ آن گفته می‌شود، و در پایان واژه‌ای که جمله را مؤدبانه تمام می‌کند.",
    "f2HintFa": "در فارسی می‌گویی «مدارکِ من»؛ در ژاپنی اول مالک با «の» می‌آید و بعد اسم.",
    "f3ExplainFa": "ترتیب درست: «これは わたしの しりょうです». قاعده: جمله با «これ» آغاز می‌شود و «です» پایان می‌گیرد. مثال: «これは わたしの かばんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p6": {
   "id": "ex-stn-l02a-15-practice-p6",
   "type": "response-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "راج لیوان چای را گرفته است و می‌خواهد بنوشد. درست پیش از نوشیدن چه می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "いただきます。"
    },
    {
     "id": "o2",
     "label": "ありがとうございます。"
    },
    {
     "id": "o3",
     "label": "おじゃまします。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این را هنگام گرفتن لیوان می‌گوید؛ حالا لیوان را گرفته و می‌خواهد بنوشد.",
    "o3": "این را هنگام وارد شدن گفت؛ او حالا کنار میز نشسته است."
   },
   "feedback": {
    "f1Fa": "راج در این لحظه چیزی را به دهان می‌برد یا تازه از در آمده است؟",
    "f2HintFa": "یکی از این عبارت‌ها را وقتی لیوان را می‌گیری می‌گویند و دیگری بلافاصله پیش از بردن آن به دهان؛ دومی کدام است؟",
    "f3ExplainFa": "پاسخ «いただきます» است. قاعده: درست پیش از خوردن یا نوشیدن «いただきます» می‌گویی. مثال: «いただきます。» پیش از نوشیدن چای."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p7": {
   "id": "ex-stn-l02a-15-practice-p7",
   "type": "word-order",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "شخصی آن‌طرف اتاق در عکس است و می‌پرسی او کیست. جمله را بساز.",
   "chunks": [
    {
     "id": "t0",
     "ja": "あのひとは"
    },
    {
     "id": "t1",
     "ja": "だれ"
    },
    {
     "id": "t2",
     "ja": "ですか"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2"
   ],
   "feedback": {
    "f1Fa": "اول اسم همراه با اشاره‌گر، بعد پرسش «چه کسی» و در پایان نشانهٔ پرسش.",
    "f2HintFa": "فرد دور از تو و از شنونده است؛ کدام شکلِ همراهِ اسم برای «دور» است؟",
    "f3ExplainFa": "ترتیب درست: «あのひとは だれですか». قاعده: برای کسی یا چیزی دور از هر دو «あの» پیش از اسم می‌آید. مثال: «あのせんせいは どなたですか»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p8": {
   "id": "ex-stn-l02a-15-practice-p8",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "مهمان پشت در ایستاده و تو در را باز کرده‌ای. جملهٔ دعوت به داخل را کامل کن.",
   "promptJa": "どうぞ ＿＿。",
   "options": [
    {
     "id": "o1",
     "label": "はいってください"
    },
    {
     "id": "o2",
     "label": "いただきます"
    },
    {
     "id": "o3",
     "label": "おじゃまします"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "どうぞ",
    "＿＿。"
   ],
   "distractorRationaleFa": {
    "o2": "این را مهمان پیش از خوردن می‌گوید؛ تو میزبانی و هنوز چیزی تعارف نکرده‌ای.",
    "o3": "این را مهمان هنگام وارد شدن می‌گوید؛ تو از او می‌خواهی وارد شود."
   },
   "feedback": {
    "f1Fa": "به جملهٔ ناتمام نگاه کن: پس از «どうぞ» چه چیزی می‌آید تا جمله درخواست کامل شود؟",
    "f2HintFa": "عبارت دعوت دو تکه دارد: یک تعارف و یک کار. تکهٔ دوم کدام شکلِ فعل است؟",
    "f3ExplainFa": "پاسخ «はいってください» است. قاعده: «はいって» شکلِ «はいる» برای درخواست است. مثال: «どうぞ はいってください»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p9": {
   "id": "ex-stn-l02a-15-practice-p9",
   "type": "meaning-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "همکارِ تو به لیوانی نزدیک خودِ تو اشاره می‌کند و می‌گوید: «آن، آبِ من است.» کدام جمله درست است؟",
   "options": [
    {
     "id": "o1",
     "label": "それは わたしのみずです。"
    },
    {
     "id": "o2",
     "label": "これみずは わたしのみずです。"
    },
    {
     "id": "o3",
     "label": "みずは それです。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "کسی که شکل تنها را مثل شکل همراهِ اسم به اسم بچسباند این را می‌نویسد؛ اما «これ» تنها می‌آید و «これみず» درست نیست.",
    "o3": "ترتیب برعکس است: «みずは それです» یعنی «آب آن است» و پاسخِ یک پرسش است؛ همکارِ تو می‌خواهد بگوید «آن، آبِ من است»."
   },
   "feedback": {
    "f1Fa": "به جایگاه لیوان نسبت به گوینده و شنونده نگاه کن.",
    "f2HintFa": "گویی به چیزی نزدیک شنونده اشاره می‌کند؛ شکل تنهاِ «نزدیک شنونده» کدام است و کجا می‌نشیند؟",
    "f3ExplainFa": "پاسخ «それは わたしのみずです» است. قاعده: «それ» در آغاز جمله می‌نشیند و توضیح پس از آن می‌آید. مثال: «それは わたしの かばんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p10": {
   "id": "ex-stn-l02a-15-practice-p10",
   "type": "response-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "می‌خواهی بگویی «دانشگاهِ من». کدام جمله درست است؟",
   "options": [
    {
     "id": "o1",
     "label": "わたしの だいがくです。"
    },
    {
     "id": "o2",
     "label": "だいがくの わたしです。"
    },
    {
     "id": "o3",
     "label": "わたしは だいがくの です。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "در ژاپنی اول مالک («わたしの») و بعد اسم («だいがく») می‌آید؛ این جمله می‌گوید «منِ دانشگاه».",
    "o3": "جمله ناتمام است: پس از «の» باید اسم بیاید، ولی جمله با «です» تمام می‌شود."
   },
   "feedback": {
    "f1Fa": "در فارسی می‌گویی «دانشگاهِ من»؛ در ژاپنی جای مالک و اسم برعکس است.",
    "f2HintFa": "نشان «の» را بین مالک و اسم بگذار؛ اول کدام می‌آید؟",
    "f3ExplainFa": "پاسخ «わたしの だいがくです» است. قاعده: مالک، سپس «の»، سپس اسم. مثال: «ラジさんの かばんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p11": {
   "id": "ex-stn-l02a-15-practice-p11",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "معلمی آن‌طرف راهرو ایستاده است و می‌خواهی مؤدبانه بپرسی او کیست.",
   "promptJa": "＿＿ せんせいは どなたですか。",
   "options": [
    {
     "id": "o1",
     "label": "あの"
    },
    {
     "id": "o2",
     "label": "あれ"
    },
    {
     "id": "o3",
     "label": "その"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    null,
    "せんせいは",
    "どなたですか。"
   ],
   "distractorRationaleFa": {
    "o2": "بعد از جای خالی اسم آمده؛ «あれ» تنها می‌آید و با اسم نمی‌نشیند.",
    "o3": "معلم دور از هر دو است؛ «その» برای چیزی نزدیک شنونده است."
   },
   "feedback": {
    "f1Fa": "معلم نسبت به تو و شنونده کجاست؟",
    "f2HintFa": "پیش از جای خالی اسم آمده؛ با اسم و برای چیزی دور، کدام شکل می‌آید؟",
    "f3ExplainFa": "پاسخ «あの» است. قاعده: با اسم و برای چیزی دور از هر دو «あの» می‌آید. مثال: «あのひとは だれですか»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p12": {
   "id": "ex-stn-l02a-15-practice-p12",
   "type": "response-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "پشت درِ خانهٔ یامادا ایستاده‌ای و در بسته است. چه می‌گویی؟",
   "options": [
    {
     "id": "o1",
     "label": "ごめんください。"
    },
    {
     "id": "o2",
     "label": "おじゃまします。"
    },
    {
     "id": "o3",
     "label": "どうぞ はいってください。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این را مهمان پس از باز شدن در و هنگام وارد شدن می‌گوید؛ تو هنوز بیرون ایستاده‌ای.",
    "o3": "این جمله را میزبان می‌گوید، نه مهمان."
   },
   "feedback": {
    "f1Fa": "تو بیرون ایستاده‌ای یا درون هستی؟ در باز شده یا بسته؟",
    "f2HintFa": "دو عبارتِ مهمان را جدا کن: یکی را پشت درِ بسته می‌گویند و دیگری را پس از باز شدن در و پیش از نشستن. کدام‌یک برای پشت در است؟",
    "f3ExplainFa": "پاسخ «ごめんください» است. قاعده: مهمان پشت درِ بسته با آن حضور خود را اعلام می‌کند. مثال: هنگام زدن به درِ اتاق استاد هم همین را می‌گویی."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p13": {
   "id": "ex-stn-l02a-15-practice-p13",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "کیم هم از همان شرکت کار می‌کند. جمله را کامل کن.",
   "promptJa": "キムさんも ＿＿ かいしゃの ひとです。",
   "options": [
    {
     "id": "o1",
     "label": "おなじ"
    },
    {
     "id": "o2",
     "label": "あの"
    },
    {
     "id": "o3",
     "label": "どの"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "キムさんも",
    null,
    "かいしゃの",
    "ひとです。"
   ],
   "distractorRationaleFa": {
    "o2": "کسی که به‌جای «برابر بودن» فقط اشاره کند این را انتخاب می‌کند؛ «あの» یعنی «آن» و «برابر بودن» را نمی‌رساند.",
    "o3": "کسی که جملهٔ خبری را با پرسش اشتباه بگیرد این را انتخاب می‌کند؛ «どの» پرسش می‌سازد."
   },
   "feedback": {
    "f1Fa": "کیم و یامادا از یک شرکت‌اند؛ کدام واژه «برابر بودن» را می‌رساند؟",
    "f2HintFa": "سه گزینه را با واژهٔ پس از جای خالی بسنج: کدام‌یک پیش از اسم می‌نشیند و خبر می‌دهد، نه پرسش؟",
    "f3ExplainFa": "پاسخ «おなじ» است. قاعده: «おなじ» پیش از اسم می‌آید و دو چیز را برابر می‌کند. مثال: «おなじ しごとです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p14": {
   "id": "ex-stn-l02a-15-practice-p14",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "به روزنامه‌ای که روی میزی آن‌طرف اتاق است اشاره می‌کنی. جمله را کامل کن.",
   "promptJa": "あれは ＿＿ です。",
   "options": [
    {
     "id": "o1",
     "label": "しんぶん"
    },
    {
     "id": "o2",
     "label": "ざっし"
    },
    {
     "id": "o3",
     "label": "かさ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "あれは",
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o2": "«ざっし» یعنی مجله؛ این چیز هر روز چاپ می‌شود و اخبار دارد.",
    "o3": "«かさ» یعنی چتر و چیزی برای خواندن نیست."
   },
   "feedback": {
    "f1Fa": "روی میز آن‌طرف اتاق چه چیزی هست: چیزی برای خواندن که هر روز چاپ می‌شود، یا چیز دیگری؟",
    "f2HintFa": "دو چیزِ «روزنامه» و «مجله» را در ذهن مرور کن؛ کدام‌یک هر روز چاپ می‌شود؟",
    "f3ExplainFa": "پاسخ «しんぶん» است. قاعده: «しんぶん» یعنی روزنامه و «ざっし» یعنی مجله. مثال: «これは わたしの しんぶんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p17": {
   "id": "ex-stn-l02a-15-practice-p17",
   "type": "response-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "مدارک را به یامادا می‌دهی. او پیش از خواندن آن‌ها چه می‌گوید؟",
   "options": [
    {
     "id": "o1",
     "label": "ありがとうございます。"
    },
    {
     "id": "o2",
     "label": "いただきます。"
    },
    {
     "id": "o3",
     "label": "どうぞ。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این را کسی می‌گوید که می‌خواهد چیزی بخورد یا بنوشد؛ یامادا چیزی برای خوردن نگرفته است.",
    "o3": "این را میزبان هنگام پیشنهاد چیزی می‌گوید؛ یامادا چیزی پیشنهاد نمی‌کند، چیزی گرفته است."
   },
   "feedback": {
    "f1Fa": "یامادا در این لحظه چه نقشی دارد: کسی که چیزی گرفته یا کسی که چیزی داده؟",
    "f2HintFa": "یامادا چیزی گرفته است؛ برای این لحظه کدام عبارت را در موقعیتِ پذیرایی یاد گرفتی؟",
    "f3ExplainFa": "پاسخ «ありがとうございます» است. قاعده: هنگام گرفتن چیز «ありがとうございます» می‌گویی. مثال: «ありがとうございます» هنگام گرفتن کیف از همکار."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p15": {
   "id": "ex-stn-l02a-15-practice-p15",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "عکسی در دست خودِ توست و به آن اشاره می‌کنی. جمله را کامل کن.",
   "promptJa": "これは ＿＿ です。",
   "options": [
    {
     "id": "o1",
     "label": "しゃしん"
    },
    {
     "id": "o2",
     "label": "みず"
    },
    {
     "id": "o3",
     "label": "おちゃ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "これは",
    null,
    "です。"
   ],
   "distractorRationaleFa": {
    "o2": "«みず» یعنی آب؛ این چیز تصویری روی خود دارد و در دست نگه داشته می‌شود.",
    "o3": "«おちゃ» یعنی چای؛ این چیز تصویری روی خود دارد."
   },
   "feedback": {
    "f1Fa": "این چیز در دست توست و تصویری روی آن است؛ نام ژاپنی‌اش کدام بود؟",
    "f2HintFa": "سه چیزِ صحنه را مرور کن: عکس، آب و چای. کدام‌یک در دست توست؟",
    "f3ExplainFa": "پاسخ «しゃしん» است. قاعده: «しゃしん» یعنی عکس و با «これ» به آن اشاره می‌کنی. مثال: «その しゃしんは わたしの しゃしんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-15-practice-p16": {
   "id": "ex-stn-l02a-15-practice-p16",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-15-practice:item",
   "assessesConcepts": [],
   "difficulty": 3,
   "promptFa": "یامادا در را باز می‌کند، راج را می‌شناسد و جمله‌اش را با یک واژهٔ کوتاه شروع می‌کند. جمله را کامل کن.",
   "promptJa": "＿＿、ラジさん、こんにちは。",
   "options": [
    {
     "id": "o1",
     "label": "ああ"
    },
    {
     "id": "o2",
     "label": "はい"
    },
    {
     "id": "o3",
     "label": "いいえ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "＿＿、ラジさん、こんにちは。"
   ],
   "distractorRationaleFa": {
    "o2": "«はい» یعنی «بله» و پاسخ یک پرسش است؛ یامادا به پرسشی پاسخ نمی‌دهد.",
    "o3": "«いいえ» یعنی «نه» و پاسخ یک پرسش است؛ یامادا چیزی را رد نمی‌کند."
   },
   "feedback": {
    "f1Fa": "یامادا به پرسشی پاسخ نمی‌دهد؛ او چیزی را که می‌بیند می‌شناسد.",
    "f2HintFa": "کسی را که می‌شناسی با کدام واژهٔ کوتاه نشان می‌دهی که او را شناخته‌ای؟",
    "f3ExplainFa": "پاسخ «ああ» است. قاعده: «ああ» واژهٔ شناختن است و پیش از نام کسی که می‌شناسی می‌آید. مثال: «ああ、ラジさん»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-16-transfer-b1": {
   "id": "ex-stn-l02a-16-transfer-b1",
   "type": "word-order",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-16-transfer:build",
   "assessesConcepts": [],
   "difficulty": 1,
   "promptFa": "کیف در دست خودِ توست و کیم‌سان می‌پرسد این کیف مالِ اوست. جملهٔ پرسش را بساز.",
   "chunks": [
    {
     "id": "t0",
     "ja": "これは"
    },
    {
     "id": "t1",
     "ja": "キムさんの"
    },
    {
     "id": "t2",
     "ja": "かばん"
    },
    {
     "id": "t3",
     "ja": "ですか"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2",
    "t3"
   ],
   "feedback": {
    "f1Fa": "کدام چیز را نشان می‌دهی و دربارهٔ مالکِ آن می‌پرسی؟",
    "f2HintFa": "در فارسی می‌گویی «کیفِ کیم‌سان»؛ در ژاپنی اول مالک با «の» می‌آید و بعد اسم، و پرسش در پایان می‌نشیند.",
    "f3ExplainFa": "پاسخ: «これは キムさんの かばんですか». قاعده: مالک با «の» پیش از اسم می‌آید و «ですか» پرسش را می‌سازد. مثال: «これは やまださんの かさですか»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-16-transfer-b2": {
   "id": "ex-stn-l02a-16-transfer-b2",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-16-transfer:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کیفی آن‌طرف دفتر، روی میزِ دور است و می‌خواهی بگویی مالِ توست. کدام اشاره‌گر در جای خالی می‌نشیند؟",
   "promptJa": "＿＿は わたしの かばんです。",
   "options": [
    {
     "id": "o1",
     "label": "あれ"
    },
    {
     "id": "o2",
     "label": "それ"
    },
    {
     "id": "o3",
     "label": "この"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "＿＿は",
    "わたしの",
    "かばんです。"
   ],
   "distractorRationaleFa": {
    "o2": "کیف نزدیک شنونده نیست؛ «それ» برای چیزی نزدیک کیم‌سان است.",
    "o3": "«この» باید پیش از اسم بیاید؛ پس از جای خالی «は» آمده و اسمی نیست."
   },
   "feedback": {
    "f1Fa": "کیف نسبت به تو و کیم‌سان کجاست؟",
    "f2HintFa": "سه شکلِ تنها را با هم مقایسه کن: نزدیک من، نزدیک او، دور از هر دو. کدام‌یک «دور» است؟",
    "f3ExplainFa": "پاسخ «あれ» است. قاعده: چیزی دور از هر دو، بدون اسم، با «あれ» نشان داده می‌شود. مثال: «あれは わたしの しんぶんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-16-transfer-b3": {
   "id": "ex-stn-l02a-16-transfer-b3",
   "type": "response-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-16-transfer:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کیم‌سان مدارکِ گم‌شدهٔ تو را پیدا می‌کند و به تو می‌دهد. تو چه می‌گویی؟",
   "options": [
    {
     "id": "o1",
     "label": "ありがとうございます。"
    },
    {
     "id": "o2",
     "label": "いただきます。"
    },
    {
     "id": "o3",
     "label": "おじゃまします。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این را کسی می‌گوید که می‌خواهد چیزی بخورد یا بنوشد؛ تو چیزی برای خوردن نگرفته‌ای.",
    "o3": "این را کسی هنگام رفتن به درون خانهٔ دیگران می‌گوید؛ تو در دفتر کار خودت هستی."
   },
   "feedback": {
    "f1Fa": "تو در این لحظه چیزی گرفته‌ای یا داده‌ای؟",
    "f2HintFa": "کیم‌سان چیزی را به تو داده است؛ برای این لحظه کدام عبارت را در موقعیتِ پذیرایی یاد گرفتی؟",
    "f3ExplainFa": "پاسخ «ありがとうございます» است. قاعده: وقتی چیزی به تو می‌دهند «ありがとうございます» می‌گویی. مثال: «ありがとうございます» هنگام گرفتن مدارک از همکار."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-16-transfer-x1": {
   "id": "ex-stn-l02a-16-transfer-x1",
   "type": "response-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-16-transfer:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "چند مجله روی میز است و کیم‌سان می‌گوید یکی از آن‌ها مالِ توست. می‌خواهی بپرسی کدام‌یک.",
   "options": [
    {
     "id": "o1",
     "label": "キムさんの ざっしは どれですか。"
    },
    {
     "id": "o2",
     "label": "キムさんの ざっしは どの ですか。"
    },
    {
     "id": "o3",
     "label": "キムさんの ざっしは だれですか。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«どの» باید پیش از اسم بیاید؛ اینجا پس از جای خالی اسمی نمی‌آید و «どの ですか» نادرست است.",
    "o3": "پرسش دربارهٔ مجله است، نه آدم؛ «だれ» برای آدم است."
   },
   "feedback": {
    "f1Fa": "می‌خواهی از بین چند مجله یکی را پیدا کنی؛ پرسش دربارهٔ آدم است یا چیز؟",
    "f2HintFa": "پس از واژهٔ پرسشی، اسمی در کار نیست؛ کدام شکلِ پرسش تنها می‌ماند؟",
    "f3ExplainFa": "پاسخ «キムさんの ざっしは どれですか» است. قاعده: «どれ» بدون اسم می‌آید و «どの» با اسم. مثال: «みずは どれですか»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-17-opt-review-v1": {
   "id": "ex-stn-l02a-17-opt-review-v1",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-17-opt-review:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "چای نزدیک کیم‌سان است و می‌خواهی بگویی مالِ توست. جملهٔ ناتمام را کامل کن.",
   "promptJa": "＿＿は わたしの おちゃです。",
   "options": [
    {
     "id": "o1",
     "label": "それ"
    },
    {
     "id": "o2",
     "label": "この"
    },
    {
     "id": "o3",
     "label": "あれ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "＿＿は",
    "わたしの",
    "おちゃです。"
   ],
   "distractorRationaleFa": {
    "o2": "بعد از جای خالی «は» آمده و اسمی نیست؛ «この» باید پیش از اسم بیاید.",
    "o3": "چای دور نیست؛ «あれ» برای چیزی دور از هر دو است."
   },
   "feedback": {
    "f1Fa": "چای نسبت به تو و کیم‌سان کجاست؟",
    "f2HintFa": "به واژهٔ پس از جای خالی نگاه کن: اگر «は» باشد، شکل تنها می‌آید؛ کدام شکل تنها برای «نزدیک شنونده» است؟",
    "f3ExplainFa": "پاسخ «それ» است. قاعده: چیزی نزدیک شنونده، بدون اسم، با «それ» نشان داده می‌شود. مثال: «それは わたしの みずです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-17-opt-review-v2": {
   "id": "ex-stn-l02a-17-opt-review-v2",
   "type": "word-order",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-17-opt-review:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "چتر در دست خودِ توست و می‌گویی مالِ توست. جمله را بساز.",
   "chunks": [
    {
     "id": "t0",
     "ja": "これは"
    },
    {
     "id": "t1",
     "ja": "わたしの"
    },
    {
     "id": "t2",
     "ja": "かさ"
    },
    {
     "id": "t3",
     "ja": "です"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2",
    "t3"
   ],
   "feedback": {
    "f1Fa": "چتر نسبت به تو کجاست؟ کدام شکل تنها برای «نزدیک گوینده» است؟",
    "f2HintFa": "در فارسی می‌گویی «چترِ من»؛ در ژاپنی اول مالک با «の» می‌آید و بعد اسم، و جمله با واژهٔ مؤدبانهٔ پایان می‌رسد.",
    "f3ExplainFa": "پاسخ: «これは わたしの かさです». قاعده: «これ» در آغاز جمله و «です» در پایان می‌آید. مثال: «これは わたしの しゃしんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-17-opt-review-v3": {
   "id": "ex-stn-l02a-17-opt-review-v3",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-17-opt-review:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "چند روزنامه روی میز است؛ کیم‌سان می‌گوید یکی از آن‌ها مالِ توست و تو می‌پرسی کدام روزنامه.",
   "promptJa": "＿＿ しんぶんですか。",
   "options": [
    {
     "id": "o1",
     "label": "どの"
    },
    {
     "id": "o2",
     "label": "これ"
    },
    {
     "id": "o3",
     "label": "それ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    null,
    "しんぶんですか。"
   ],
   "distractorRationaleFa": {
    "o2": "«これ» تنها می‌آید و پرسش نمی‌سازد؛ پس از جای خالی اسم «しんぶん» آمده است.",
    "o3": "«それ» اشاره است، نه پرسش؛ اینجا می‌خواهی بپرسی کدام‌یک."
   },
   "feedback": {
    "f1Fa": "در پرسش اسم آمده یا نه؟",
    "f2HintFa": "برای ساختن پرسش «کدام» پیش از یک اسم، کدام شکل را یاد گرفتی؟",
    "f3ExplainFa": "پاسخ «どの» است. قاعده: «どの» پیش از اسم می‌آید و پرسش «کدام» را می‌سازد. مثال: «どの かさは わたしの かさですか»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-17-opt-review-v4": {
   "id": "ex-stn-l02a-17-opt-review-v4",
   "type": "word-order",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-17-opt-review:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کیم‌سان می‌پرسد مدارکِ کارِ فردا کدام‌اند؛ تو به مدارکی در دست خودت اشاره می‌کنی. جمله را بساز.",
   "chunks": [
    {
     "id": "t0",
     "ja": "あしたの"
    },
    {
     "id": "t1",
     "ja": "しごとの"
    },
    {
     "id": "t2",
     "ja": "しりょうは"
    },
    {
     "id": "t3",
     "ja": "これです"
    }
   ],
   "correctOrder": [
    "t0",
    "t1",
    "t2",
    "t3"
   ],
   "feedback": {
    "f1Fa": "در فارسی می‌گویی «مدارکِ کارِ فردا»؛ در ژاپنی ترتیب برعکس است: اول «فردا»، بعد «کار» و در پایان «مدارک».",
    "f2HintFa": "دو «の» این جمله دو اسم را به هم وصل می‌کنند؛ واژه‌ها را از چپ فارسی به راست ژاپنی بچین.",
    "f3ExplainFa": "پاسخ: «あしたの しごとの しりょうは これです». قاعده: «の» زنجیرهٔ اسم‌ها را از عام به خاص می‌سازد. مثال: «ラジさんの かいしゃの ひとです»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-17-opt-review-v5": {
   "id": "ex-stn-l02a-17-opt-review-v5",
   "type": "cloze",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-17-opt-review:item",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا حرف راج را می‌شنود و تأیید می‌کند. جمله را کامل کن.",
   "promptJa": "＿＿、そうですか。",
   "options": [
    {
     "id": "o1",
     "label": "ああ"
    },
    {
     "id": "o2",
     "label": "いいえ"
    },
    {
     "id": "o3",
     "label": "どうぞ"
    }
   ],
   "correctOptionId": "o1",
   "clozeTokens": [
    "＿＿、そうですか。"
   ],
   "distractorRationaleFa": {
    "o2": "«いいえ» یعنی «نه» و چیزی را رد می‌کند؛ یامادا چیزی را رد نمی‌کند.",
    "o3": "«どうぞ» پیشنهاد است؛ یامادا چیزی پیشنهاد نمی‌دهد."
   },
   "feedback": {
    "f1Fa": "یامادا در این جمله چیزی را می‌پذیرد یا رد می‌کند؟",
    "f2HintFa": "برای نشان دادن «فهمیدم و می‌پذیرم» با کدام واژهٔ کوتاه جمله را شروع می‌کنی؟",
    "f3ExplainFa": "پاسخ «ああ» است. قاعده: «ああ» واژهٔ شناختن و پذیرش است. مثال: «ああ、ラジさん、こんにちは»."
   },
   "assessmentRole": "practice"
  },
  "ex-stn-l02a-17-opt-review-x1": {
   "id": "ex-stn-l02a-17-opt-review-x1",
   "type": "response-select",
   "targetSkill": "listening",
   "targetConcept": "n5-lesson-02:stn-l02a-17-opt-review:exit",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کیف نزدیک کیم‌سان است و او می‌گوید مالِ توست. کدام جمله درست است؟",
   "options": [
    {
     "id": "o1",
     "label": "そのかばんは わたしのかばんです。"
    },
    {
     "id": "o2",
     "label": "このかばんは わたしのかばんです。"
    },
    {
     "id": "o3",
     "label": "あれかばんは わたしのかばんです。"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "کیف نزدیک گوینده نیست؛ «この» برای چیزی نزدیک خودِ گوینده است.",
    "o3": "«あれ» تنها می‌آید و به اسم نمی‌چسبد؛ برای چیزی دور با اسم «あの» می‌آید."
   },
   "feedback": {
    "f1Fa": "کیف نسبت به گوینده کجاست؟",
    "f2HintFa": "با اسم و برای چیزی نزدیک شنونده، کدام شکل می‌آید؟",
    "f3ExplainFa": "پاسخ «そのかばんは わたしのかばんです» است. قاعده: «その» پیش از اسم می‌نشیند. مثال: «その しんぶんは わたしの しんぶんです»."
   },
   "assessmentRole": "practice"
  },
  "ex-l02a-exit-01": {
   "id": "ex-l02a-exit-01",
   "type": "meaning-select",
   "targetSkill": "grammar",
   "targetConcept": "gr-kore-sore-are",
   "assessesConcepts": [],
   "lineRef": "s-n5-lesson-02-l5",
   "difficulty": 2,
   "promptFa": "جملهٔ «これ、あしたの しごとの しりょうです» یعنی چه؟",
   "promptJa": "これ、あしたの しごとの しりょうです。",
   "audioLineRef": "s-n5-lesson-02-l5",
   "options": [
    {
     "id": "o1",
     "label": "این، مدارکِ کارِ فرداست"
    },
    {
     "id": "o2",
     "label": "این، کارِ فردا در شرکت است"
    },
    {
     "id": "o3",
     "label": "آن، مدارکِ کارِ فرداست"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "جمله دو اسم دارد: کار و مدارک؛ این گزینه «مدارک» را ندیده است.",
    "o3": "«これ» به چیزی نزدیک گوینده اشاره می‌کند، نه چیزی دور."
   },
   "feedback": {
    "f1Fa": "به دو اسمِ جمله نگاه کن: «しごと» و «しりょう». معنای هر یک را جدا بگو.",
    "f2HintFa": "واژهٔ دومین اسمِ جمله را جدا بخوان و معنایش را بگو.,",
    "f3ExplainFa": "پاسخ «این، مدارکِ کارِ فرداست» است. قاعده: «これ» یعنی «این» و «あしたの しごとの しりょう» یعنی «مدارکِ کارِ فردا». مثال: «これは わたしの しりょうです» یعنی «این، مدارکِ من است»."
   },
   "assessmentRole": "mastery_M1"
  },
  "ex-l02a-exit-02": {
   "id": "ex-l02a-exit-02",
   "type": "meaning-select",
   "targetSkill": "expression",
   "targetConcept": "chrk-doozo-haitte",
   "assessesConcepts": [],
   "lineRef": "s-n5-lesson-02-l8",
   "difficulty": 2,
   "promptFa": "عبارت «どうぞ はいってください» یعنی چه؟",
   "promptJa": "どうぞ はいってください。",
   "audioLineRef": "s-n5-lesson-02-l8",
   "options": [
    {
     "id": "o1",
     "label": "بفرمایید داخل شوید"
    },
    {
     "id": "o2",
     "label": "لطفاً اینجا منتظر بمانید"
    },
    {
     "id": "o3",
     "label": "ببخشید که مزاحم می‌شوم"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این عبارت کسی را به درون جایی می‌خواند؛ منتظر ماندن معنای دیگری است.",
    "o3": "این را مهمان هنگام رفتن به درون خانه می‌گوید؛ عبارت پرسشی میزبان نیست."
   },
   "feedback": {
    "f1Fa": "این عبارت دو تکه دارد: یک پیشنهاد و یک کار. آن کار چیست؟",
    "f2HintFa": "به بخش دوم عبارت نگاه کن؛ آن بخش چه کاری را بیان می‌کند؟",
    "f3ExplainFa": "پاسخ «بفرمایید داخل شوید» است. قاعده: «どうぞ» پیشنهاد می‌دهد و «はいってください» کارِ رفتن به درون را می‌خواهد. مثال: در مکالمه، یامادا این را به راج گفت و راج از در به درون خانه رفت."
   },
   "assessmentRole": "mastery_M1"
  },
  "ex-l02a-exit-03": {
   "id": "ex-l02a-exit-03",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "voc-kaisha",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کیم‌سان به مدارکی که در دست دارد اشاره می‌کند و می‌گوید این مدارکِ شرکت است. جمله را کامل کن: «これは ＿＿ しりょうです».",
   "promptJa": "これは ＿＿ しりょうです。",
   "options": [
    {
     "id": "o1",
     "label": "かいしゃの"
    },
    {
     "id": "o2",
     "label": "かいしゃは"
    },
    {
     "id": "o3",
     "label": "かいしゃ"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«は» جای موضوع جمله را می‌گیرد؛ اینجا «これ» موضوع است و بین دو اسم نشانهٔ پیوند لازم است.",
    "o3": "بدون نشانهٔ پیوند دو اسم به هم نمی‌چسبند؛ «かいしゃ しりょう» نادرست است."
   },
   "feedback": {
    "f1Fa": "در این جمله دو اسم پشت سر هم آمده‌اند؛ جای خالی روی نام اولی است.",
    "f2HintFa": "بین دو اسم در فارسی از «ِ» استفاده می‌کنی؛ در ژاپنی چه نشانه‌ای این کار را می‌کند؟",
    "f3ExplainFa": "پاسخ «かいしゃの» است. قاعده: نشانهٔ «の» دو اسم را به هم وصل می‌کند. مثال: «ラジさんの かばん» یعنی «کیفِ راج‌سان»."
   },
   "assessmentRole": "mastery_M2"
  },
  "ex-l02a-exit-04": {
   "id": "ex-l02a-exit-04",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "voc-koocha",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "یامادا چایِ سیاه دم کرده است. کدام واژه در جملهٔ «این چای سیاه است» می‌آید؟",
   "options": [
    {
     "id": "o1",
     "label": "こうちゃ"
    },
    {
     "id": "o2",
     "label": "みず"
    },
    {
     "id": "o3",
     "label": "おちゃ"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«みず» یعنی آب و نوشیدنیِ دیگری است.",
    "o3": "«おちゃ» به‌طور معمول چای سبز ژاپنی است؛ چای سیاه واژهٔ دیگری دارد."
   },
   "feedback": {
    "f1Fa": "به رنگ و جنس نوشیدنی در پرسش نگاه کن.",
    "f2HintFa": "این نوشیدنی را در موقعیتِ پذیرایی با دو نوشیدنی دیگر یاد گرفتی؛ رنگش تیره است.",
    "f3ExplainFa": "پاسخ «こうちゃ» است. قاعده: «こうちゃ» چای سیاه است و «おちゃ» به‌طور معمول چای سبز. مثال: «こうちゃを ください» یعنی «چای سیاه بدهید»."
   },
   "assessmentRole": "mastery_M2"
  },
  "ex-l02a-exit-05": {
   "id": "ex-l02a-exit-05",
   "type": "meaning-select",
   "targetSkill": "grammar",
   "targetConcept": "gr-kono-sono-ano",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "به عکسی که در دست خودت هست اشاره می‌کنی و می‌پرسی آن شخص کیست. جمله را کامل کن: «＿＿ひとは だれですか».",
   "promptJa": "＿＿ひとは だれですか。",
   "options": [
    {
     "id": "o1",
     "label": "この"
    },
    {
     "id": "o2",
     "label": "これ"
    },
    {
     "id": "o3",
     "label": "どの"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«これ» تنها می‌آید و پیش از اسم نمی‌نشیند؛ اینجا «ひと» بلافاصله پس از جای خالی آمده است.",
    "o3": "«どの» پرسش «کدام» را می‌سازد؛ این جمله می‌پرسد «کیست»، نه «کدام»."
   },
   "feedback": {
    "f1Fa": "به بعد از جای خالی نگاه کن: اسم آمده یا نه؟",
    "f2HintFa": "واژهٔ بلافاصله بعد از جای خالی را بخوان؛ اگر اسم است، شکلِ همراهِ اسم را انتخاب کن.",
    "f3ExplainFa": "پاسخ «この» است. قاعده: با اسم «この» می‌آید. مثال: «この かばんは わたしの かばんです» یعنی «این کیف، کیفِ من است»."
   },
   "assessmentRole": "mastery_M3"
  },
  "ex-l02a-exit-06": {
   "id": "ex-l02a-exit-06",
   "type": "meaning-select",
   "targetSkill": "grammar",
   "targetConcept": "gr-kore-sore-are",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "به چیزی نزدیک خودت اشاره می‌کنی. جمله را کامل کن: «＿＿は ジュースですか».",
   "promptJa": "＿＿は ジュースですか。",
   "options": [
    {
     "id": "o1",
     "label": "これ"
    },
    {
     "id": "o2",
     "label": "それ"
    },
    {
     "id": "o3",
     "label": "この"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«それ» برای چیزی نزدیک شنونده است؛ لیوان نزدیک گوینده است.",
    "o3": "«この» باید پیش از اسم بیاید؛ پس از جای خالی «は» آمده و اسمی نیست."
   },
   "feedback": {
    "f1Fa": "واژهٔ پس از جای خالی را بخوان.",
    "f2HintFa": "اگر آن واژه اسم نیست، شکل تنها را انتخاب کن؛ شکل‌های همراهِ اسم کنار می‌روند.",
    "f3ExplainFa": "پاسخ «これ» است. قاعده: بدون اسم «これ» می‌آید. مثال: «これは わたしの かさですか» یعنی «این چترِ من است؟»."
   },
   "assessmentRole": "mastery_M3"
  },
  "ex-l02a-exit-07": {
   "id": "ex-l02a-exit-07",
   "type": "meaning-select",
   "targetSkill": "grammar",
   "targetConcept": "gr-kono-sono-ano",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "چند روزنامه روی میز است و کیم‌سان می‌گوید یکی از آن‌ها مالِ توست. می‌پرسی کدام روزنامه. جمله را کامل کن: «＿＿しんぶんですか».",
   "promptJa": "＿＿しんぶんですか。",
   "options": [
    {
     "id": "o1",
     "label": "どの"
    },
    {
     "id": "o2",
     "label": "この"
    },
    {
     "id": "o3",
     "label": "どれ"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«この» پیشنهاد نمی‌کند که انتخابی در کار باشد؛ برای پرسش «کدام» شکل پرسشی لازم است.",
    "o3": "«どれ» تنها می‌ماند و «しんぶん» بعد از جای خالی اسم است."
   },
   "feedback": {
    "f1Fa": "«しんぶん» بعد از جای خالی اسم است؛ برای ساختن پرسش، پیش از اسم چه شکلی می‌نشیند؟",
    "f2HintFa": "برای پرسش دربارهٔ یک اسم، پیش از آن اسم چه شکلی می‌نشیند؟",
    "f3ExplainFa": "پاسخ «どの» است. قاعده: «どの» پیش از اسم می‌آید و پرسش «کدام» را می‌سازد. مثال: «どの かさは わたしの かさですか» یعنی «کدام چتر مالِ من است؟»."
   },
   "assessmentRole": "mastery_M3"
  },
  "ex-l02a-exit-08": {
   "id": "ex-l02a-exit-08",
   "type": "meaning-select",
   "targetSkill": "grammar",
   "targetConcept": "gr-kore-sore-are",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "چند چتر جلوی در است و می‌خواهی بپرسی کدام‌یک چترِ کیم‌سان است. جمله را کامل کن: «キムさんの かさは ＿＿ですか».",
   "promptJa": "キムさんの かさは ＿＿ですか。",
   "options": [
    {
     "id": "o1",
     "label": "どれ"
    },
    {
     "id": "o2",
     "label": "どの"
    },
    {
     "id": "o3",
     "label": "だれ"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«どの» با اسم می‌آید؛ اینجا پس از جای خالی جمله تمام می‌شود و اسمی نیست.",
    "o3": "«だれ» برای آدم است؛ پرسش دربارهٔ چتر است."
   },
   "feedback": {
    "f1Fa": "بعد از جای خالی جمله تمام می‌شود یا اسمی می‌آید؟",
    "f2HintFa": "پس از جای خالی دیگر اسمی نمی‌آید؛ شکل تنها را انتخاب کن.",
    "f3ExplainFa": "پاسخ «どれ» است. قاعده: «どれ» بدون اسم می‌آید. مثال: «みずは どれですか» یعنی «آب کدام‌یک است؟»."
   },
   "assessmentRole": "mastery_M3"
  },
  "ex-l02a-exit-09": {
   "id": "ex-l02a-exit-09",
   "type": "meaning-select",
   "targetSkill": "expression",
   "targetConcept": "chrk-itadakimasu",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "چه کسی «いただきます» می‌گوید و چه زمانی؟",
   "promptJa": "いただきます。",
   "options": [
    {
     "id": "o1",
     "label": "مهمان، درست پیش از خوردن یا نوشیدن"
    },
    {
     "id": "o2",
     "label": "میزبان، هنگام پیشنهاد چای"
    },
    {
     "id": "o3",
     "label": "مهمان، هنگام رفتن به درون خانه"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "پیشنهادِ میزبان «どうぞ» است؛ این عبارت از زبان کسی می‌آید که می‌خواهد بخورد یا بنوشد.",
    "o3": "برای رفتن به درون خانه «おじゃまします» را می‌گویند."
   },
   "feedback": {
    "f1Fa": "این عبارت را در مکالمهٔ فصل پیدا کن؛ در چه لحظه‌ای شنیده می‌شود؟",
    "f2HintFa": "در آن لحظه گوینده چیزی را به دهان می‌برد یا تازه از در آمده است؟",
    "f3ExplainFa": "پاسخ «مهمان، درست پیش از خوردن یا نوشیدن» است. قاعده: «いただきます» را کسی می‌گوید که می‌خواهد چیزی بخورد یا بنوشد. مثال: پیش از نوشیدن چای در خانهٔ یامادا."
   },
   "assessmentRole": "mastery_M5"
  },
  "ex-l02a-exit-10": {
   "id": "ex-l02a-exit-10",
   "type": "meaning-select",
   "targetSkill": "expression",
   "targetConcept": "chrk-doozo",
   "assessesConcepts": [],
   "lineRef": "s-n5-lesson-02-l10",
   "difficulty": 2,
   "promptFa": "یامادا می‌گوید «おちゃです。どうぞ». با این جمله چه می‌خواهد؟",
   "promptJa": "おちゃです。どうぞ。",
   "audioLineRef": "s-n5-lesson-02-l10",
   "options": [
    {
     "id": "o1",
     "label": "چای را به مهمان پیشنهاد کند"
    },
    {
     "id": "o2",
     "label": "بپرسد مهمان چای می‌خواهد یا نه"
    },
    {
     "id": "o3",
     "label": "مهمان را به داخل دعوت کند"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«どうぞ» پیشنهاد است، نه پرسش؛ در این جمله هیچ پرسشی نیست.",
    "o3": "دعوت به داخل «どうぞ はいってください» است؛ این جمله دربارهٔ چای است."
   },
   "feedback": {
    "f1Fa": "این جمله را در کدام قسمت مکالمه گفت: پشت در یا کنار میز؟",
    "f2HintFa": "بعد از این جمله راج چه کرد؟ با چای چه کار کرد؟",
    "f3ExplainFa": "پاسخ «چای را به مهمان پیشنهاد کند» است. قاعده: «どうぞ» یعنی چیزی را پیشنهاد می‌کنم. مثال: «かばんです。どうぞ» یعنی «کیف شماست. بفرمایید»."
   },
   "assessmentRole": "mastery_M5"
  },
  "ex-l02a-exit-11": {
   "id": "ex-l02a-exit-11",
   "type": "audio-meaning",
   "targetSkill": "listening",
   "targetConcept": "chrk-doozo-haitte",
   "assessesConcepts": [],
   "lineRef": "s-n5-lesson-02-l8",
   "difficulty": 2,
   "promptFa": "به جمله گوش بده. گوینده از شنونده چه می‌خواهد؟",
   "audioLineRef": "s-n5-lesson-02-l8",
   "options": [
    {
     "id": "o1",
     "label": "به درون خانه بیاید"
    },
    {
     "id": "o2",
     "label": "چایِ تعارف‌شده را بنوشد"
    },
    {
     "id": "o3",
     "label": "چیزی را به او بدهد"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "در این جمله خبری از چای نیست؛ گوینده دربارهٔ نوشیدن حرف نمی‌زند.",
    "o3": "گوینده چیزی نمی‌خواهد بگیرد؛ از شنونده می‌خواهد کاری کند."
   },
   "feedback": {
    "f1Fa": "این جمله را چه کسی می‌گوید: کسی که پشت در ایستاده یا کسی که در را باز کرده؟",
    "f2HintFa": "به واژهٔ پایانی جمله گوش بده؛ این جمله از شنونده کاری می‌خواهد یا چیزی به او پیشنهاد می‌کند؟",
    "f3ExplainFa": "پاسخ «به درون خانه بیاید» است. جمله «どうぞ はいってください» است؛ یعنی «بفرمایید داخل»."
   },
   "assessmentRole": "mastery_M4"
  },
  "ex-l02a-exit-12": {
   "id": "ex-l02a-exit-12",
   "type": "audio-meaning",
   "targetSkill": "listening",
   "targetConcept": "chrk-ojamashimasu",
   "assessesConcepts": [],
   "lineRef": "s-n5-lesson-02-l9",
   "difficulty": 2,
   "promptFa": "به جمله گوش بده. گوینده چه می‌کند؟",
   "audioLineRef": "s-n5-lesson-02-l9",
   "options": [
    {
     "id": "o1",
     "label": "عذرخواهی می‌کند که مزاحم شده"
    },
    {
     "id": "o2",
     "label": "از میزبان اجازهٔ ورود می‌خواهد"
    },
    {
     "id": "o3",
     "label": "برای چیزی سپاسگزاری می‌کند"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "این جمله را کسی می‌گوید که تازه از در آمده است، نه کسی که پشت در ایستاده.",
    "o3": "در این جمله خبری از گرفتن چیزی نیست."
   },
   "feedback": {
    "f1Fa": "این جمله را چه کسی گفت: کسی که در را باز کرد یا کسی که از در آمد؟",
    "f2HintFa": "گوینده در آن لحظه تازه از در آمده است؛ کسی که تازه آمده، دربارهٔ خودش چه می‌گوید؟",
    "f3ExplainFa": "پاسخ «عذرخواهی می‌کند که مزاحم شده» است. جمله «おじゃまします» یعنی «ببخشید که مزاحم می‌شوم»."
   },
   "assessmentRole": "mastery_M4"
  },
  "ex-l02a-exit-13": {
   "id": "ex-l02a-exit-13",
   "type": "meaning-select",
   "targetSkill": "vocab",
   "targetConcept": "voc-kaban",
   "assessesConcepts": [],
   "difficulty": 2,
   "promptFa": "کیف یامادا را نشان می‌دهی و می‌گویی کیفِ او همین است. جمله را کامل کن: «やまださんの ＿＿は これです».",
   "promptJa": "やまださんの ＿＿は これです。",
   "options": [
    {
     "id": "o1",
     "label": "かばん"
    },
    {
     "id": "o2",
     "label": "かさ"
    },
    {
     "id": "o3",
     "label": "ざっし"
    }
   ],
   "correctOptionId": "o1",
   "distractorRationaleFa": {
    "o2": "«かさ» یعنی چتر؛ چیزی که مدارک را در آن می‌گذارند چتر نیست.",
    "o3": "«ざっし» یعنی مجله و چیزی برای خواندن است، نه چیزی که در دست می‌گیرند و مدارک را در آن می‌گذارند."
   },
   "feedback": {
    "f1Fa": "به چیزی که نشان می‌دهی نگاه کن: مدارک را در خود جا می‌دهد.",
    "f2HintFa": "سه چیزِ صحنه را در ذهن مرور کن: کدام‌یک مدارک را در خود جا می‌دهد؟",
    "f3ExplainFa": "پاسخ «かばん» است. «かばん» یعنی کیف و «かさ» یعنی چتر. مثال: «これは わたしの かばんです» یعنی «این کیفِ من است»."
   },
   "assessmentRole": "mastery_M2"
  }
 },
 "mastery": {
  "weights": {
   "M1": 0.15,
   "M2": 0.25,
   "M3": 0.3,
   "M4": 0.1,
   "M5": 0.2
  },
  "weakPointMap": {
   "M1": [
    "stn-l02a-13-grammar-kore",
    "stn-l02a-12-invite"
   ],
   "M2": [
    "stn-l02a-03-vocab-onaji",
    "stn-l02a-10-vocab-drinks",
    "stn-l02a-08-vocab-kasa"
   ],
   "M3": [
    "stn-l02a-11-grammar-kono",
    "stn-l02a-13-grammar-kore"
   ],
   "M5": [
    "stn-l02a-14-thanks",
    "stn-l02a-12-invite"
   ],
   "M4": [
    "stn-l02a-12-invite",
    "stn-l02a-02-door"
   ]
  },
  "measureLabelsFa": {
   "M1": "معنای عبارت‌ها",
   "M2": "واژه در جملهٔ تازه",
   "M3": "پرسش «کدام‌یک»",
   "M5": "گوینده و نیّت",
   "M4": "شنیدن و معنا"
  }
 },
 "units": [
  {
   "slug": "les-l02a-1",
   "titleFa": "واحد ۰ — در خانهٔ یامادا: مکالمهٔ بازدید را می‌فهمی، دو عبارتِ در و پنج واژهٔ نخ",
   "summaryFa": "شنیدن و فهم مکالمه، سپس عبارت‌های ادب و واژه",
   "stationSlugs": [
    "stn-l02a-01-anchor",
    "stn-l02a-02-door",
    "stn-l02a-03-vocab-onaji",
    "stn-l02a-04-vocab-aa"
   ]
  },
  {
   "slug": "les-l02a-2",
   "titleFa": "واحد ۱ — کار، مدارک و چیزها: واژه‌های کار و اشیای صحنه و پرسش «کیست؟» را یاد می‌",
   "summaryFa": "واژه در بافت مکالمه",
   "stationSlugs": [
    "stn-l02a-05-vocab-shigoto",
    "stn-l02a-06-vocab-hairu",
    "stn-l02a-07-vocab-dare",
    "stn-l02a-08-vocab-kasa"
   ]
  },
  {
   "slug": "les-l02a-3",
   "titleFa": "واحد ۲ — اشاره با نام چیز: با اشاره‌گرهای «この／その／あの» پیش از اسم اشاره می‌کنی و م",
   "summaryFa": "الگوی اشاره، سپس دعوت و پیشنهاد",
   "stationSlugs": [
    "stn-l02a-09-vocab-zasshi",
    "stn-l02a-10-vocab-drinks",
    "stn-l02a-11-grammar-kono",
    "stn-l02a-12-invite"
   ]
  },
  {
   "slug": "les-l02a-4",
   "titleFa": "واحد ۳ — این، آن، کدام: با اشاره‌گرهای تنها «これ／それ／あれ» اشاره می‌کنی، سپاسگزاری م",
   "summaryFa": "الگوی اشارهٔ تنها، سپس سپاسگزاری، تمرین و موقعیت تازه",
   "stationSlugs": [
    "stn-l02a-13-grammar-kore",
    "stn-l02a-14-thanks",
    "stn-l02a-15-practice",
    "stn-l02a-16-transfer",
    "stn-l02a-17-opt-review"
   ]
  }
 ],
 "prerequisiteChapterSlug": "first-meeting-01",
 "pedagogicalStandard": {
  "id": "HANASO-PEDAGOGICAL-STANDARD",
  "version": "1.0.0"
 }
} as Chapter;
