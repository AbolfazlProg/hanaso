---
schemaVersion: 1
doc: reference-mastery-bank
chapter: first-meeting-01
---

# بانک تسلط فصل — دروازهٔ فهم (M1..M5) — محافظت‌شده در ساختار، بازنویسی‌پذیر در محتوا

> این ۱۲ سؤال بانک دروازهٔ فصل‌اند (صفحهٔ سنجش پایانی — هرگز ایستگاه گام نیستند، DD-048). وزن‌ها و نقشهٔ ضعف محافظت‌شده‌اند؛ متن/گزینه/بازخورد قابل بازطراحی با همان قواعد بسته.

- وزن سنجه‌ها: {"M1":0.3,"M2":0.2,"M3":0.2,"M4":0.2,"M5":0.1}
- نقشهٔ بازگشت ضعف: {"M1":["stn-fm01-10-reconnect","stn-fm01-12-grammar-mo"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## سنجهٔ M1 — 3 سؤال

### سؤال `ex-fm01-gate-m1-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m1-1
op: keep
id: ex-fm01-gate-m1-1
type: meaning-select
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: در خط ۹، «も» چه معنایی به جمله می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: نشان می‌دهد کیم هم مثل سورا چینی است
  - id: b
    label: جمله را به سؤال تبدیل می‌کند
  - id: c
    label: جمله را منفی می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سؤال بودن جمله را か نشان می‌دهد؛ も معنی «هم» دارد.
  c: برای منفی‌کردن جمله در این فصل از では ありません استفاده می‌کنیم.
feedback:
  f1Fa: به معنی «هم» توجه کن.
  f2HintFa: یامادا می‌خواهد بداند آیا کیم هم مثل سورا چینی است یا نه.
  f3ExplainFa: در «キムさんも ちゅうごくじんですか»، واژهٔ «も» معنی «هم» می‌دهد.
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m1-2` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲
```yaml ex:ex-fm01-gate-m1-2
op: keep
id: ex-fm01-gate-m1-2
type: dialogue-order
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - chrk-hajimemashite
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: اتفاق‌های مکالمه را به ترتیب درست بچین.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: e1
    ja: سلام و شروع گفتگو
  - id: e2
    ja: معرفی نام و ملیت
  - id: e3
    ja: پرسیدن دربارهٔ یک نفر دیگر
  - id: e4
    ja: اصلاح یک حدس نادرست دربارهٔ کیم
  - id: e5
    ja: معرفیِ خودِ کیم
correctOrder:
  - e1
  - e2
  - e3
  - e4
  - e5
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: داستان از سلام شروع می‌شود و با معرفی کیم تمام می‌شود.
  f2HintFa: اول سلام می‌شنویم، وسط مکالمه دربارهٔ یک نفر دیگر پرسش می‌شود و در پایان کیم خودش معرفی می‌کند.
  f3ExplainFa: 'ترتیب درست این است: سلام و شروع گفتگو → معرفی نام و ملیت → پرسیدن دربارهٔ یک نفر دیگر → اصلاح حدس نادرست دربارهٔ کیم → معرفی خودِ کیم.'
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m1-3` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m1-3
op: keep
id: ex-fm01-gate-m1-3
type: meaning-select
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: در خط ۱۲، عبارت «かんこくから きました» چه معنایی دارد؟
promptJa: かんこくから きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: اهل کرهٔ جنوبی هستم.
  - id: b
    label: از کرهٔ جنوبی آمده‌ام.
  - id: c
    label: به کرهٔ جنوبی می‌روم.
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این عبارت به‌تنهایی از خاستگاه و آمدن می‌گوید، نه صرفاً ملیت.
  c: در جملهٔ ژاپنی から مبدأ را نشان می‌دهد؛ معنی «به» نمی‌دهد.
feedback:
  f1Fa: به から دقت کن؛ این ذره مبدأ حرکت را نشان می‌دهد.
  f2HintFa: معنی جمله با «از ... آمدن» ارتباط دارد.
  f3ExplainFa: «かんこくから きました» یعنی «از کرهٔ جنوبی آمده‌ام».
assessmentRole: mastery_M1
referenceBlockId: null
```

## سنجهٔ M2 — 2 سؤال

### سؤال `ex-fm01-gate-m2-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m2-1
op: keep
id: ex-fm01-gate-m2-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: واژهٔ «だいがく» چه معنایی دارد؟
promptJa: だいがく
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کلاس
  - id: b
    label: کتاب
  - id: c
    label: دانشگاه
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کلاس» در این فصل آموزش داده نشده و در این جمله هم به کار نرفته است.
  b: «کتاب» معنای «だいがく» نیست.
feedback:
  f1Fa: این واژه نام یک نوع مکان آموزشی است.
  f2HintFa: جایی است برای آموزش در سطح عالی.
  f3ExplainFa: «だいがく» یعنی «دانشگاه».
assessmentRole: mastery_M2
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m2-2` — audio-meaning (شنیدن → معنی) · d۲
```yaml ex:ex-fm01-gate-m2-2
op: keep
id: ex-fm01-gate-m2-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: این واژه را بشنو. معنی درست کدام است؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: اهل کرهٔ جنوبی
  - id: b
    label: اهل چین
  - id: c
    label: اهل ژاپن
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «اهل چین» می‌شود ちゅうごくじん.
  c: «اهل ژاپن» می‌شود にほんじん.
feedback:
  f1Fa: به بخش آغازین واژه گوش بده.
  f2HintFa: واژه با «かんこく» آغاز می‌شود.
  f3ExplainFa: «かんこくじん» یعنی «اهل کرهٔ جنوبی».
assessmentRole: mastery_M2
referenceBlockId: null
```

## سنجهٔ M3 — 3 سؤال

### سؤال `ex-fm01-gate-m3-1` — cloze (جای‌خالی الگو) · d۲
```yaml ex:ex-fm01-gate-m3-1
op: keep
id: ex-fm01-gate-m3-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: در خط ۵، جای خالی را کدام پایان‌بندی پر می‌کند؟
promptJa: ソラさんです___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ね
  - id: b
    label: か
  - id: c
    label: も
correctOptionId: a
clozeTokens:
  - ソラさん
  - です
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: با «か» جمله سؤال مستقیم می‌شود؛ این‌جا یامادا در حال تأیید است، نه پرسیدن.
  c: «も» معنی «هم» می‌دهد و جای موضوع جمله را می‌گیرد؛ این‌جا دنبال تأیید هستیم.
feedback:
  f1Fa: «ですね» برداشت گوینده را مودبانه تأیید می‌کند.
  f2HintFa: یامادا نام سورا را شنیده و آن را به شکل مودبانه تأیید می‌کند.
  f3ExplainFa: جملهٔ تأیید «ソラさんですね» یعنی «پس شما سورا-سان هستید» — «ね» تأیید مودبانه است؛ سؤال مستقیم با «ですか» ساخته می‌شود.
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m3-2` — cloze (جای‌خالی الگو) · d۲
```yaml ex:ex-fm01-gate-m3-2
op: keep
id: ex-fm01-gate-m3-2
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: در خط ۱۰، کدام عبارت می‌گوید کیم چینی نیست؟
promptJa: キムさんは ちゅうごくじん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: では ありません
  - id: c
    label: ですか
correctOptionId: b
clozeTokens:
  - キムさんは
  - ちゅうごくじん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «です» جمله را مثبت می‌کند («کیم چینی است»)، اما جملهٔ موردنظر منفی است.
  c: «ですか» جمله را به سؤال تبدیل می‌کند، اما اینجا به یک جملهٔ خبریِ منفی نیاز داریم.
feedback:
  f1Fa: در این جمله، سورا حدس یامادا را به شکل مودبانه رد می‌کند.
  f2HintFa: به دنبال شکل منفیِ مودبانه‌ای بگرد که بعد از نام ملیت می‌آید.
  f3ExplainFa: «キムさんは ちゅうごくじんでは ありません» یعنی «کیم چینی نیست».
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m3-3` — word-order (چیدن قطعه‌ها به ترتیب) · d۲
```yaml ex:ex-fm01-gate-m3-3
op: keep
id: ex-fm01-gate-m3-3
type: word-order
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از کرهٔ جنوبی آمده‌ام» را بساز.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: go1
    ja: かんこくから
  - id: go2
    ja: きました
correctOrder:
  - go1
  - go2
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: اول مبدأ را با から مشخص کن و سپس فعل را بیاور.
  f2HintFa: ذرهٔ «از» بعد از نام مکان می‌آید و فعلِ آمدن در پایان قرار می‌گیرد.
  f3ExplainFa: 'ترتیب درست: «かんこくから きました»؛ یعنی «از کرهٔ جنوبی آمده‌ام».'
assessmentRole: mastery_M3
referenceBlockId: null
```

## سنجهٔ M4 — 2 سؤال

### سؤال `ex-fm01-gate-m4-1` — gist-select (جست مکالمه) · d۲
```yaml ex:ex-fm01-gate-m4-1
op: keep
id: ex-fm01-gate-m4-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-desu-qa
  - voc-anokata
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: اگر خط ۷ را گوش بدهی (یا در مکالمه مرور کنی)، این پرسش دربارهٔ چه کسی است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: دربارهٔ خودِ گوینده
  - id: b
    label: دربارهٔ یک نفر دیگر که آنجا حضور دارد
  - id: c
    label: دربارهٔ صاحب کافه
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «あのかた» برای اشاره به خودِ گوینده استفاده نمی‌شود.
  c: صاحب کافه همان یامادا است؛ این پرسش دربارهٔ یک نفر دیگر مطرح می‌شود.
feedback:
  f1Fa: واژهٔ «あのかた» برای اشارهٔ محترمانه به یک نفر دیگر استفاده می‌شود.
  f2HintFa: میکی می‌خواهد بداند آن شخص سوم کیست.
  f3ExplainFa: 'میکی دربارهٔ یک نفر دیگر (علی) می‌پرسد: «あのかたは どなたですか».'
assessmentRole: mastery_M4
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m4-2` — listen-who-asked (شنیداری خالص: چه/از چه کسی پرسید) · d۳
```yaml ex:ex-fm01-gate-m4-2
op: keep
id: ex-fm01-gate-m4-2
type: listen-who-asked
targetSkill: listening
targetConcept: identity-question
assessesConcepts:
  - gr-mo
  - voc-chuugokujin
lineRef: s-first-meeting-01-l9
difficulty: 3
promptFa: اگر خط ۹ را گوش بدهی (یا در مکالمه مرور کنی)، یامادا چه چیزی می‌پرسد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: آیا کیم استاد است؟
  - id: b
    label: کیم از کجا آمده است؟
  - id: c
    label: آیا کیم هم چینی است؟
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در این خط دربارهٔ شغل کیم پرسیده نمی‌شود.
  b: خاستگاه کیم را خودش در معرفی‌اش می‌گوید؛ این پرسش دربارهٔ ملیت کیم بود.
feedback:
  f1Fa: در این خط، یامادا یک حدس می‌زند و دربارهٔ ملیت کیم سؤال می‌پرسد.
  f2HintFa: به ساخت «キムさんも ...ですか» توجه کن.
  f3ExplainFa: 'شنیده‌شده این پرسش است: «キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟».'
assessmentRole: mastery_M4
referenceBlockId: null
```

## سنجهٔ M5 — 2 سؤال

### سؤال `ex-fm01-gate-m5-1` — speaker-identify (چه کسی گفت (صوت)) · d۲
```yaml ex:ex-fm01-gate-m5-1
op: keep
id: ex-fm01-gate-m5-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: در خط ۱۰، چه کسی جمله را با «いいえ» شروع می‌کند و چرا؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l10
options:
  - id: a
    label: سورا — چون می‌خواهد حدس نادرست دربارهٔ کیم را مودبانه اصلاح کند
  - id: b
    label: یامادا — چون از جواب ناراحت شده است
  - id: c
    label: کیم — چون می‌خواهد خودش را معرفی کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در این جمله نشانه‌ای از ناراحتی یا دعوا نیست؛ فقط یک اصلاح مودبانه است.
  c: موضوع جمله کیم است، اما گویندهٔ این جمله سوراست.
feedback:
  f1Fa: «いいえ» اینجا برای ردّ مودبانهٔ یک حدس نادرست آمده است.
  f2HintFa: بعد از «いいえ»، گوینده توضیح می‌دهد که کیم چینی نیست و اهل کرهٔ جنوبی است.
  f3ExplainFa: 'گوینده سوراست. او می‌گوید: «いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです» یعنی حدس را رد می‌کند و اطلاعات درست را می‌گوید.'
assessmentRole: mastery_M5
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m5-2` — response-select (پاسخ موقعیتی) · d۲
```yaml ex:ex-fm01-gate-m5-2
op: keep
id: ex-fm01-gate-m5-2
type: response-select
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: در خط ۱۱، یامادا بعد از شنیدن اطلاعات درست دربارهٔ کیم چه واکنشی نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして。キムです。
  - id: b
    label: そうですか。わかりました。
  - id: c
    label: わたしは にほんじんです。
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این جمله معرفی خودِ کیم است، نه واکنش یامادا.
  c: این جمله معرفی یامادا در آغاز مکالمه است و به خبر تازه مربوط نیست.
feedback:
  f1Fa: وقتی خبر تازه‌ای می‌شنوی، می‌توانی اول واکنش نشان بدهی و بعد بگویی فهمیده‌ای.
  f2HintFa: واکنش یامادا دو جملهٔ کوتاه پشت سر هم است.
  f3ExplainFa: پاسخ درست «そうですか。わかりました» است؛ یعنی «آه، این‌طور است. فهمیدم.»
assessmentRole: mastery_M5
referenceBlockId: null
```
