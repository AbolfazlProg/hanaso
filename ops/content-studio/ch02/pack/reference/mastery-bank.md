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
promptFa: در خط ۹، も چه کاری می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کیم را به همان گروهِ سورا اضافه می‌کند
  - id: b
    label: پرسش را مؤدبانه می‌کند
  - id: c
    label: جمله را منفی می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: آن کار か است.
  c: آن کار ではありません است.
feedback:
  f1Fa: も = هم/نیز.
  f2HintFa: «کیم هم چینی است؟»
  f3ExplainFa: キムさんも = کیم هم.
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
promptFa: رویدادهای مکالمه را به ترتیب بچین
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: e1
    ja: سلام و احوال‌پرسی
  - id: e2
    ja: معرفی خود (نام و ملیت)
  - id: e3
    ja: پرسش دربارهٔ شخص سوم
  - id: e4
    ja: اصلاح فرض غلط دربارهٔ کیم
  - id: e5
    ja: ورود و معرفی کیم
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
  f1Fa: 'مسیر داستان: سلام → معرفی → پرسش → اصلاح → ورود کیم.'
  f2HintFa: از سلامِ آغاز تا ورودِ کیمِ تازه‌وارد.
  f3ExplainFa: رویدادها به همین ترتیب رخ می‌دهند و مکالمه با معرفیِ کیم بسته می‌شود.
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
promptFa: چرا گفت‌وگو با تعارف دوطرفه (よろしく) تمام شد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چون معرفی ناقص ماند
  - id: b
    label: آیین ژاپنی پایان آشنایی است
  - id: c
    label: چون کسی عصبانی شد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: همه کامل معرفی شدند.
  c: هیچ تنش‌ای نیست!
feedback:
  f1Fa: よろしく おねがいします فرمول بستن آشنایی است.
  f2HintFa: هر دو طرف با هم می‌گویند.
  f3ExplainFa: پایان آیین معرفی = تعارف دوطرفه.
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
promptFa: در جملهٔ ミキさんは だいがくの せんせいです، واژهٔ だいがく یعنی چه؟
promptJa: ミキさんは だいがくの せんせいです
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
  a: کلاس = クラス.
  b: کتاب = ほん.
feedback:
  f1Fa: 'واژهٔ مرکب است: だい (بزرگ) + がく (علم/مکتب) — جای بزرگِ علم و تحصیل.'
  f2HintFa: 'の دو واژه را به هم می‌چسباند: استادِ آن جای بزرگِ درس.'
  f3ExplainFa: だいがく = دانشگاه.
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
promptFa: 'گوش بده: کیم چه ملیتی است؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: کره‌ای
  - id: b
    label: چینی
  - id: c
    label: ژاپنی
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: چینی = ちゅうごくじん — همان فرضِ یامادا بود که رد شد.
  c: ژاپنی = にほんじん — خودِ یامادا ژاپنی است، نه کیم.
feedback:
  f1Fa: 'ملیتِ کیم: かんこくじんです.'
  f2HintFa: سورا فرض یامادا را اصلاح می‌کند.
  f3ExplainFa: کیم کره‌ای است.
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
promptFa: در خط ۵، ね چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: پرسش می‌سازد
  - id: b
    label: «هم» می‌دهد
  - id: c
    label: شنیده‌شده را تأیید می‌کند
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پرسش‌سازی کارِ か است.
  b: «هم» دادن کارِ も است.
feedback:
  f1Fa: ね = تأیید شنیده‌ها.
  f2HintFa: «پس سورا هستید…»
  f3ExplainFa: 'جملهٔ تأیید: ソラさんですね = پس سورا هستید.'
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
promptFa: 'جای خالی: わたしは がくせい___。(دانشجو نیستم)'
promptJa: わたしは がくせい___。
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
  - わたしは
  - がくせい
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: مثبت شد — «نیستم» نفی می‌خواهد.
  c: جمله را پرسشی کردی — این‌جا خبرِ منفی لازم است.
feedback:
  f1Fa: نفی مؤدبانه.
  f2HintFa: 'ترجمهٔ فارسی «نیستم» می‌گوید: نفی لازم است.'
  f3ExplainFa: がくせいでは ありません = دانشجو نیستم.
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
promptFa: 'بچین: «از کره آمدم»'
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
  f1Fa: خاستگاه + から + فعل.
  f2HintFa: مکان اول می‌نشیند؛ فعلِ گذشته آخر.
  f3ExplainFa: かんこくから きました.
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
promptFa: 'گوش بده (خط ۷، بدون متن): دربارهٔ چه کسی پرسید؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: خودِ گوینده
  - id: b
    label: شخص سومی که کنار پنجره است
  - id: c
    label: صاحب کافه
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: あのかた شخصِ سوم را می‌گوید — گوینده از خودش نمی‌پرسد.
  c: گوینده خودش صاحب کافه است — این پرسش دربارهٔ شخصِ سوم بود.
feedback:
  f1Fa: あのかた = شخص سوم.
  f2HintFa: پرسش دربارهٔ حاضرِ گفت‌وگو نیست.
  f3ExplainFa: دربارهٔ علی پرسید.
assessmentRole: mastery_M4
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m4-2` — listen-who-asked (شنیداری خالص: چه/از چه کسی پرسید) · d۳
```yaml ex:ex-fm01-gate-m4-2
op: keep
id: ex-fm01-gate-m4-2
type: listen-who-asked
targetSkill: listening
targetConcept: listen-vowel-length
assessesConcepts:
  - gr-mo
  - voc-kankokujin
lineRef: s-first-meeting-01-l9
difficulty: 3
promptFa: 'گوش بده (خط ۹): چه پرسشی پرسیده شد؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: آیا کیم معلم است؟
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
  a: پرسش دربارهٔ شغل نبود — شغلِ علی مطرح شد، نه کیم.
  b: خاستگاهِ کیم را خودِ کیم در معرفی‌اش می‌گوید — این پرسش با も دربارهٔ هم‌گروهی با سورا بود.
feedback:
  f1Fa: پرسش دربارهٔ ملیتِ کیم با も.
  f2HintFa: キムさんも…
  f3ExplainFa: キムさんも ちゅうごくじんですか.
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
promptFa: چه کسی با いいえ شروع کرد و چرا؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l10
options:
  - id: a
    label: سورا — فرض غلط را مؤدبانه رد کرد
  - id: b
    label: یامادا — از خبر ناراحت شد
  - id: c
    label: کیم — خودش را معرفی کرد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ناراحتی در کار نیست — اصلاح اطلاعات است.
  c: گویندهٔ این رد سوراست — کیم فقط موضوعِ جمله است.
feedback:
  f1Fa: いいえ ردِّ اطلاعاتِ غلط است، نه شخص.
  f2HintFa: 'صدا همین‌جا قابل پخش است: لحن آرام است — いいえ یعنی «نه»، ردّ مؤدبانهٔ فرض؛ نه خشم و نه معرفی.'
  f3ExplainFa: 'سورا: いいえ、キムさんは ちゅうごくじんでは ありません。'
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
promptFa: یامادا اطلاعات تازه‌ای دربارهٔ کیم گرفت — واکنش او چه بود؟ (خط ۱۱)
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
  a: این معرفیِ خودِ کیم است — واکنشِ یامادا نیست.
  c: این معرفیِ خودِ یامادا در آغاز مکالمه بود — واکنش به خبرِ کیم این نیست.
feedback:
  f1Fa: واکنش = دریافت اطلاعات.
  f2HintFa: دو جملهٔ پشت‌سرهم.
  f3ExplainFa: そうですか。わかりました。
assessmentRole: mastery_M5
referenceBlockId: null
```
