---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-desune
  type: grammar
  order: 8
  core: true
  prerequisites:
    - stn-fm01-05-grammar-qa
  lineRefs:
    - s-first-meeting-01-l5
  objectiveCode: desune-confirmation
  teachesConcepts:
    - desune-confirmation
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-desune
titleFa: تأیید با ですね
objectiveFa: ですね را از سؤال مستقیم ですか تشخیص بده.
knowledge:
  taughtHere:
    - desune-confirmation
    - gr-desune
  cumulativeBeforeCount: 584
  cumulativeCount: 567
---

# ایستگاه ۸ — تأیید با ですね

- نوع: `grammar` · هسته: بله · زمان: ~۳′
- هدف: ですね را از سؤال مستقیم ですか تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-05-grammar-qa`
- خطوط مکالمه: `s-first-meeting-01-l5`
- در این ایستگاه تدریس می‌شود: `desune-confirmation` · `gr-desune`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g8-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g8-dialogue
kind: dialogue-player
id: blk-g8-dialogue
focusLineRefs:
  - s-first-meeting-01-l5
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g8-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g8-rule
kind: rule-card
id: blk-g8-rule
patternJa: A ですね
titleFa: تأیید چیزی که فهمیده‌ای
bodyFa: ですね وقتی به‌کار می‌رود که چیزی را فهمیده‌ای یا حدس زده‌ای و می‌خواهی آن را با طرف مقابل تأیید کنی. این سؤال مستقیم نیست.
structureTable:
  headers:
    - سؤال مستقیم
    - تأیید
  rows:
    - - ソラさんですか
      - ソラさんですね
  dir: rtl
```

جدول ساختار (dir=rtl):

| سؤال مستقیم | تأیید |
| --- | --- |
| ソラさんですか | ソラさんですね |


## بلوک 3 · `blk-g8-drill` — exercise (تمرین)
```yaml blk:blk-g8-drill
kind: exercise
id: blk-g8-drill
exerciseIds:
  - ex-fm01-g8-cloze
  - ex-fm01-g8-response
  - ex-fm01-g8-meaning
  - ex-fm01-g8-aud
  - ex-fm01-g8-prod
```

### سؤال `ex-fm01-g8-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g8-cloze
op: keep
id: ex-fm01-g8-cloze
type: cloze
targetSkill: grammar
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: 'جای خالی را پر کن: «پس سورا هستید، درست است؟»'
promptJa: ソラさん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですか
  - id: b
    label: です
  - id: c
    label: ですね
correctOptionId: c
clozeTokens:
  - ソラさん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ですか سؤال مستقیم می‌سازد، نه تأیید.
  b: です تنها جملهٔ خبری است، بدون نشانهٔ تأیید.
production: null
feedback:
  f1Fa: این جمله تأیید می‌کند، نه سؤال مستقیم.
  f2HintFa: برای تأیید، ね بعد از です می‌آید.
  f3ExplainFa: ソラさんですね = پس سورا هستید، درست است؟
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): برای تأیید، ね بعد از です می‌آید.

### سؤال `ex-fm01-g8-response` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-g8-response
op: keep
id: ex-fm01-g8-response
type: response-select
targetSkill: grammar
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: نام فرد را شنیده‌ای و می‌خواهی آن را تأیید کنی. کدام پایان مناسب است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ソラさんですね。
  - id: b
    label: ソラさんですか。
  - id: c
    label: ソラさんです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ですか سؤال مستقیم است، نه تأیید.
  c: です جملهٔ خبری است و تأیید نمی‌سازد.
production: null
feedback:
  f1Fa: می‌خواهی بگویی «پس … هستید، درست است؟».
  f2HintFa: برای تأیید از ね استفاده کن.
  f3ExplainFa: ソラさんですね = تأیید/بازبینی؛ ですか سؤال مستقیم است.
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): برای تأیید از ね استفاده کن.

### سؤال `ex-fm01-g8-meaning` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-g8-meaning
op: keep
id: ex-fm01-g8-meaning
type: gist-select
targetSkill: grammar
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: 「ソラさんですね» چه کاری انجام می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: سؤال مستقیم می‌پرسد — «سورا هستید»
  - id: b
    label: برداشت خودش را تأیید می‌خواهد — «پس سورا هستید، درست است»
  - id: c
    label: فقط خبر می‌دهد — «سورا است»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: سؤال مستقیم با ですか ساخته می‌شود، نه ですね.
  c: خبر ساده با です تمام می‌شود و تأیید طرف مقابل را نمی‌خواهد.
production: null
feedback:
  f1Fa: 'به پایان جمله دقت کن: این جمله با گویندهٔ مطمئن تفاوت دارد و با پرسش‌کننده هم فرق دارد.'
  f2HintFa: جمله‌های خبری، پرسشی و تأییدی سه کار متفاوت دارند؛ این جمله با «درست است؟» هم‌خوان است.
  f3ExplainFa: ソラさんですね = پس سورا هستید، درست است؟ — تأییدِ نرم با ですね.
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): جمله‌های خبری، پرسشی و تأییدی سه کار متفاوت دارند؛ این جمله با «درست است؟» هم‌خوان است.

### سؤال `ex-fm01-g8-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-g8-aud
op: keep
id: ex-fm01-g8-aud
type: audio-meaning
targetSkill: listening
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: گوش بده — یامادا با این جمله چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l5
options:
  - id: a
    label: دربارهٔ ملیت سورا سؤال می‌کند
  - id: b
    label: نام سورا را تأیید می‌کند
  - id: c
    label: از سورا معذرت می‌خواهد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: سؤال دربارهٔ ملیت با ちゅうごくじんですか پرسیده می‌شود.
  c: معذرت‌خواهی با すみません است که در این فصل نیست.
production: null
feedback:
  f1Fa: به ですね در جمله دقت کن.
  f2HintFa: یامادا نامی را شنیده و آن را با طرف مقابل بررسی می‌کند.
  f3ExplainFa: ソラさんですね = «پس سورا هستید، درست است؟» — تأیید نام.
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): یامادا نامی را شنیده و آن را با طرف مقابل بررسی می‌کند.

### سؤال `ex-fm01-g8-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g8-prod
op: keep
id: ex-fm01-g8-prod
type: produce-template
targetSkill: production
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: جملهٔ تأیید «پس سورا هستید، درست است؟» را با قطعات بساز.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks: null
correctOrder: null
chips:
  - id: d1
    ja: ソラさん
  - id: d2
    ja: です
  - id: d3
    ja: ね
acceptedChipOrder:
  - d1
  - d2
  - d3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: تأیید با نشانهٔ تأیید بعد از پایان‌بندی ساخته می‌شود.
  f2HintFa: 'ترتیب: نام، پایان‌بندی، نشانهٔ تأیید.'
  f3ExplainFa: ソラさんですね = پس سورا هستید، درست است؟
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): ترتیب: نام، پایان‌بندی، نشانهٔ تأیید.

## بلوک 4 · `blk-g8-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g8-wrap
kind: wrap-up
id: blk-g8-wrap
titleFa: ですね و ですکا
itemsFa:
  - ですね تأیید/بازبینی می‌کند؛ ですか سؤال مستقیم می‌سازد.
  - این دو را با هم قاطی نکن؛ بافت و ساختار مهم‌ترند.
```
