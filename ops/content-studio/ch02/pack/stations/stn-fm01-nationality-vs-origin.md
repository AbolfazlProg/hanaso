---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-nationality-vs-origin
  type: grammar
  order: 22
  core: true
  prerequisites:
    - stn-fm01-nationality
    - stn-fm01-16-grammar-kara
  lineRefs:
    - s-first-meeting-01-l3
  objectiveCode: nationality-vs-origin
  teachesConcepts:
    - nationality-vs-origin
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تفاوت ملیت و خاستگاه
objectiveFa: بدانی ملیت و محل آمدن دو پرسش متفاوت‌اند.
knowledge:
  taughtHere:
    - nationality-vs-origin
  cumulativeBeforeCount: 605
  cumulativeCount: 566
---

# ایستگاه ۲۲ — تفاوت ملیت و خاستگاه

- نوع: `grammar` · هسته: بله · زمان: ~۳′
- هدف: بدانی ملیت و محل آمدن دو پرسش متفاوت‌اند.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality` · `stn-fm01-16-grammar-kara`
- خطوط مکالمه: `s-first-meeting-01-l3`
- در این ایستگاه تدریس می‌شود: `nationality-vs-origin`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-n22-scene` — scene (کارت صحنه)
```yaml blk:blk-n22-scene
kind: scene
id: blk-n22-scene
titleFa: دو پاسخ، دو معنی
bodyFa: یک نفر می‌تواند هم «کره‌ای» باشد و هم «از کره آمده» باشد؛ اما این دو جمله یک چیز را نمی‌گویند.
```

## بلوک 2 · `blk-n22-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-n22-dialogue
kind: dialogue-player
id: blk-n22-dialogue
focusLineRefs:
  - s-first-meeting-01-l12
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-n22-rule` — rule-card (کارت قاعده)
```yaml blk:blk-n22-rule
kind: rule-card
id: blk-n22-rule
patternJa: 〜じん / 〜から きました
titleFa: ملیت یا خاستگاه؟
bodyFa: جملهٔ اول دربارهٔ ملیت است. جملهٔ دوم دربارهٔ مبدأ یا جایی است که از آن آمده‌ای. ممکن است این دو برای یک نفر یکی باشند، اما معنی‌شان یکی نیست.
structureTable:
  headers:
    - جمله
    - دربارهٔ چیست؟
  rows:
    - - かんこくじんです
      - ملیت
    - - かんこくから きました
      - خاستگاه
  dir: rtl
```

جدول ساختار (dir=rtl):

| جمله | دربارهٔ چیست؟ |
| --- | --- |
| かんこくじんです | ملیت |
| かんこくから きました | خاستگاه |


## بلوک 4 · `blk-n22-drill-1` — exercise (تمرین)
```yaml blk:blk-n22-drill-1
kind: exercise
id: blk-n22-drill-1
exerciseIds:
  - ex-fm01-n22-meaning
  - ex-fm01-n22-response
```

### سؤال `ex-fm01-n22-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-n22-meaning
op: keep
id: ex-fm01-n22-meaning
type: cloze
targetSkill: grammar
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'جای خالی را پر کن: «کره‌ای هستم»'
promptJa: かんこく___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: から
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - かんこく
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: から نشانهٔ مبدأ است، نه ملیت.
  c: です پایان جمله است، نه بخش واژهٔ ملیت.
production: null
feedback:
  f1Fa: این جمله دربارهٔ ملیت است، نه خاستگاه.
  f2HintFa: نام کشور + بخش ملیت.
  f3ExplainFa: かんこくじんです = کره‌ای هستم.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): نام کشور + بخش ملیت.

### سؤال `ex-fm01-n22-response` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-n22-response
op: keep
id: ex-fm01-n22-response
type: produce-template
targetSkill: production
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: پاسخ «کره‌ای هستم» را با قطعات بساز.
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
  - id: n1
    ja: かんこく
  - id: n2
    ja: じん
  - id: n3
    ja: です
acceptedChipOrder:
  - n1
  - n2
  - n3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: نام کشور + بخش ملیت + پایان‌بندی.
  f2HintFa: 'ترتیب: نام کشور، بخش ملیت، پایان‌بندی.'
  f3ExplainFa: かんこくじんです = کره‌ای هستم.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): ترتیب: نام کشور، بخش ملیت، پایان‌بندی.

## بلوک 5 · `blk-n22-drill-2` — exercise (تمرین)
```yaml blk:blk-n22-drill-2
kind: exercise
id: blk-n22-drill-2
exerciseIds:
  - ex-fm01-n22-cloze-origin
  - ex-fm01-n22-response-origin
```

### سؤال `ex-fm01-n22-cloze-origin` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-n22-cloze-origin
op: keep
id: ex-fm01-n22-cloze-origin
type: cloze
targetSkill: grammar
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'جای خالی را پر کن: «از کره آمده‌ام»'
promptJa: かんこく___ きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: から
  - id: b
    label: じん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - かんこく
  - null
  - ' きました。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: じん بخش واژهٔ ملیت است، نه مبدأ.
  c: です پایان جمله است، نه مبدأ.
production: null
feedback:
  f1Fa: برای خاستگاه از نشانهٔ مبدأ استفاده می‌شود.
  f2HintFa: برای «از کره» از نشانهٔ مبدأ استفاده کن.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): برای «از کره» از نشانهٔ مبدأ استفاده کن.

### سؤال `ex-fm01-n22-response-origin` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-n22-response-origin
op: keep
id: ex-fm01-n22-response-origin
type: produce-template
targetSkill: production
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: پاسخ «از کره آمده‌ام» را با قطعات بساز.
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
  - id: o1
    ja: かんこく
  - id: o2
    ja: から
  - id: o3
    ja: きました
acceptedChipOrder:
  - o1
  - o2
  - o3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: مکان، نشانهٔ مبدأ، فعل.
  f2HintFa: 'ترتیب: مکان، نشانهٔ مبدأ، فعل.'
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): ترتیب: مکان، نشانهٔ مبدأ، فعل.

## بلوک 6 · `blk-n22-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-n22-wrap
kind: wrap-up
id: blk-n22-wrap
titleFa: دو سؤال، دو پاسخ
itemsFa:
  - ملیت → 〜じん؛ خاستگاه → 〜から きました.
  - این دو را در سؤال و پاسخ با هم قاطی نکن.
```
