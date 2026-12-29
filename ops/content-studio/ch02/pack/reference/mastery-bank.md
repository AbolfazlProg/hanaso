---
schemaVersion: 1
doc: reference-mastery-bank
chapter: first-meeting-01
---

# بانک تسلط فصل — دروازهٔ فهم (M1..M5) — محافظت‌شده در ساختار، بازنویسی‌پذیر در محتوا

> این ۱۲ سؤال بانک دروازهٔ فصل‌اند (صفحهٔ سنجش پایانی — هرگز ایستگاه گام نیستند، DD-048). وزن‌ها و نقشهٔ ضعف محافظت‌شده‌اند؛ متن/گزینه/بازخورد قابل بازطراحی با همان قواعد بسته.

- وزن سنجه‌ها: {"M1":0.3,"M2":0.2,"M3":0.2,"M4":0.2,"M5":0.1}
- نقشهٔ بازگشت ضعف: {"M1":["stn-fm01-06-expression","stn-fm01-reactions"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## سنجهٔ M1 — 3 سؤال

### سؤال `ex-fm01-v3-m1-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱
```yaml ex:ex-fm01-v3-m1-1
op: keep
id: ex-fm01-v3-m1-1
type: meaning-select
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: این جمله چه می‌گوید؟
promptJa: キムさんも ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: پرسش می‌کند که آیا کیم هم چینی است
  - id: b
    label: کیم چینی نیست.
  - id: c
    label: کیم ژاپنی است.
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: منفی با ではありません ساخته می‌شود؛ این جمله سؤال است.
  c: ژاپنی = にほんじん؛ در جمله نیامده.
production: null
feedback:
  f1Fa: به も بعد از نام دقت کن.
  f2HintFa: جمله سؤال است و دربارهٔ «هم» می‌پرسد.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m1-2` — response-select (پاسخ موقعیتی) · d۱
```yaml ex:ex-fm01-v3-m1-2
op: keep
id: ex-fm01-v3-m1-2
type: response-select
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: برای اولین دیدار، کدام عبارت شروع مناسبی است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: よろしく おねがいします
  - id: c
    label: こんにちは
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: よろしく おねがいします پایان معرفی است.
  c: こんにちは سلام روزمره است.
production: null
feedback:
  f1Fa: این عبارت مخصوص اولین دیدار است.
  f2HintFa: در آغاز معرفی می‌آید، نه پایان آن.
  f3ExplainFa: はじめまして = «از آشنایی‌تان خوشحالم» — آغازگر اولین دیدار.
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m1-3` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱
```yaml ex:ex-fm01-v3-m1-3
op: keep
id: ex-fm01-v3-m1-3
type: meaning-select
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: این جمله چه می‌گوید؟
promptJa: かんこくから きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: از کره آمده‌ام.
  - id: b
    label: به کره می‌روم.
  - id: c
    label: در کره هستم.
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «به کره می‌روم» با へ いきます ساخته می‌شود.
  c: «در کره هستم» با に います ساخته می‌شود.
production: null
feedback:
  f1Fa: から مبدأ را نشان می‌دهد و きました «آمد».
  f2HintFa: جمله دربارهٔ آمدن از یک مکان است.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: mastery_M1
referenceBlockId: null
```

## سنجهٔ M2 — 2 سؤال

### سؤال `ex-fm01-v3-m2-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱
```yaml ex:ex-fm01-v3-m2-1
op: keep
id: ex-fm01-v3-m2-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: این واژه چه معنایی دارد؟
promptJa: だいがく
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: معلم
  - id: b
    label: دانشگاه
  - id: c
    label: پسوند احترام
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: معلم = せんせい.
  c: پسوند احترام = さん.
production: null
feedback:
  f1Fa: این واژه مکان کارِ علیِ استاد است.
  f2HintFa: 'محل کارِ علیِ استاد: だいがくの せんせい.'
  f3ExplainFa: だいがく = دانشگاه.
assessmentRole: mastery_M2
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m2-2` — audio-meaning (شنیدن → معنی) · d۱
```yaml ex:ex-fm01-v3-m2-2
op: keep
id: ex-fm01-v3-m2-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: گوش بده — این واژه چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: کره‌ای
  - id: c
    label: ژاپنی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん.
  c: ژاپنی = にほんじん.
production: null
feedback:
  f1Fa: به صدای ん در میانهٔ واژه دقت کن.
  f2HintFa: به صدای ん در میانهٔ واژه دقت کن و با خوانش سه ملیتی که یاد گرفتی مقایسه کن.
  f3ExplainFa: かんこくじん = کره‌ای.
assessmentRole: mastery_M2
referenceBlockId: null
```

## سنجهٔ M3 — 3 سؤال

### سؤال `ex-fm01-v3-m3-1` — cloze (جای‌خالی الگو) · d۱
```yaml ex:ex-fm01-v3-m3-1
op: keep
id: ex-fm01-v3-m3-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «چینی است؟»'
promptJa: ちゅうごくじん___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ね
  - id: c
    label: は
correctOptionId: a
clozeTokens:
  - ちゅうごくじん
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ね تأیید می‌سازد، نه سؤال.
  c: は نشانهٔ موضوع است.
production: null
feedback:
  f1Fa: برای سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: همان پایان‌بندی مؤدبانه.
  f3ExplainFa: ちゅうごくじんですか = چینی است؟
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m3-2` — cloze (جای‌خالی الگو) · d۱
```yaml ex:ex-fm01-v3-m3-2
op: keep
id: ex-fm01-v3-m3-2
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «کیم چینی نیست»'
promptJa: キムさんは ちゅうごくじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - キムさんは ちゅうごくじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: か سؤال می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: جمله منفی است.
  f2HintFa: بخش اول ترکیب منفی را انتخاب کن.
  f3ExplainFa: キムさんは ちゅうごくじんでは ありません = کیم چینی نیست.
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m3-3` — word-order (چیدن قطعه‌ها به ترتیب) · d۱
```yaml ex:ex-fm01-v3-m3-3
op: keep
id: ex-fm01-v3-m3-3
type: word-order
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: قطعات «از کره آمده‌ام» را به ترتیب ژاپنی مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: w1
    ja: かんこく
  - id: w2
    ja: から
  - id: w3
    ja: きました
correctOrder:
  - w1
  - w2
  - w3
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول مکان، بعد نشانهٔ مبدأ، آخر فعل.
  f2HintFa: مکان، نشانهٔ مبدأ، فعل.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: mastery_M3
referenceBlockId: null
```

## سنجهٔ M4 — 2 سؤال

### سؤال `ex-fm01-v3-m4-1` — gist-select (جست مکالمه) · d۱
```yaml ex:ex-fm01-v3-m4-1
op: keep
id: ex-fm01-v3-m4-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: گوش بده — دربارهٔ چه کسی پرسیده می‌شود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: دربارهٔ یک شخص سوم
  - id: b
    label: دربارهٔ گوینده
  - id: c
    label: دربارهٔ ملیت کیم
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: پرسش دربارهٔ خود گوینده نیست.
  c: پرسش دربارهٔ هویت است، نه ملیت کیم.
production: null
feedback:
  f1Fa: به あのかた در جمله دقت کن.
  f2HintFa: پرسش دربارهٔ شخصی است که حاضر نیست یا گوینده نمی‌شناسد.
  f3ExplainFa: あのかたは どなたですか = آن شخص کیست؟ — پرسش دربارهٔ شخص سوم.
assessmentRole: mastery_M4
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m4-2` — listen-who-asked (شنیداری خالص: چه/از چه کسی پرسید) · d۱
```yaml ex:ex-fm01-v3-m4-2
op: keep
id: ex-fm01-v3-m4-2
type: listen-who-asked
targetSkill: listening
targetConcept: asking-about-person
assessesConcepts:
  - gr-mo
  - voc-kankokujin
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: گوش بده — چه پرسشی پرسیده شد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: آیا کیم استاد است؟
  - id: b
    label: کیم از کجا آمد؟
  - id: c
    label: آیا کیم هم چینی است؟
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پرسش دربارهٔ شغل نیست.
  b: پرسش دربارهٔ خاستگاه نیست.
production: null
feedback:
  f1Fa: به も و ちゅうごくじん در جمله دقت کن.
  f2HintFa: پرسش دربارهٔ «هم» در همان دسته است.
  f3ExplainFa: キムさんも ちゅうごくじんですか = آیا کیم هم چینی است؟
assessmentRole: mastery_M4
referenceBlockId: null
```

## سنجهٔ M5 — 2 سؤال

### سؤال `ex-fm01-v3-m5-1` — response-select (پاسخ موقعیتی) · d۱
```yaml ex:ex-fm01-v3-m5-1
op: keep
id: ex-fm01-v3-m5-1
type: response-select
targetSkill: expression
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: رفیقت فکر می‌کند تو ژاپنی هستی — مؤدبانه ردش کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: わたしは にほんじんでは ありません。
  - id: b
    label: わたしは にほんじんです。
  - id: c
    label: にほんじんかです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این تأیید است، نه رد — الگوی مثبت です را می‌دهد.
  c: ذرهٔ は/か این‌جا الگوی منفی نمی‌سازد.
production: null
feedback:
  f1Fa: جمله باید مؤدبانه منفی باشد.
  f2HintFa: الگوی منفی محترمانه با では ありません ساخته می‌شود.
  f3ExplainFa: わたしは にほんじんでは ありません = من ژاپنی نیستم.
assessmentRole: mastery_M5
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m5-2` — response-select (پاسخ موقعیتی) · d۱
```yaml ex:ex-fm01-v3-m5-2
op: keep
id: ex-fm01-v3-m5-2
type: response-select
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts:
  - chrk-wakarimashita
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: همکلاسی‌ات تو را از تغییر ساعت کلاس باخیر می‌کند — چه می‌گویی؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: わかりました。
  - id: b
    label: はじめまして。
  - id: c
    label: すみません。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: はじめまして برای اولین دیدار است.
  c: すみません عذرخواهی/اجازه است، نه اعلام فهمیدن.
production: null
feedback:
  f1Fa: به اطلاعات تازه، واکنش «متوجه شدم» می‌دهی.
  f2HintFa: عبارتی که فهمیدن را اعلام می‌کند را انتخاب کن.
  f3ExplainFa: わかりました = متوجه شدم.
assessmentRole: mastery_M5
referenceBlockId: null
```
