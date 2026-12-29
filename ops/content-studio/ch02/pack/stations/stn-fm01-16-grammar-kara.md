---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-16-grammar-kara
  type: grammar
  order: 21
  core: true
  prerequisites:
    - stn-fm01-reactions
    - stn-fm01-origin-words
  lineRefs:
    - s-first-meeting-01-l12
  objectiveCode: gr-kara-kimashita
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-kara-kimashita
titleFa: گفتن خاستگاه — 〜から きました
objectiveFa: بتوانی بگویی از کجا آمده‌ای.
knowledge:
  taughtHere:
    - gr-kara-kimashita
  cumulativeBeforeCount: 604
  cumulativeCount: 566
---

# ایستگاه ۲۱ — گفتن خاستگاه — 〜から きました

- نوع: `grammar` · هسته: بله · زمان: ~۴′
- هدف: بتوانی بگویی از کجا آمده‌ای.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-reactions` · `stn-fm01-origin-words`
- خطوط مکالمه: `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `gr-kara-kimashita`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g21-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g21-dialogue
kind: dialogue-player
id: blk-g21-dialogue
focusLineRefs:
  - s-first-meeting-01-l12
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g21-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g21-rule
kind: rule-card
id: blk-g21-rule
patternJa: A から きました
titleFa: مبدأ + آمدن
bodyFa: در ژاپنی، から بعد از مکانی می‌آید که مبدأ حرکت یا آمدن است. این الگو را در این فصل فقط برای «آمدن از جایی» استفاده می‌کنیم.
structureTable:
  headers:
    - مکان
    - から
    - きました
  rows:
    - - かんこく
      - から
      - きました
  dir: rtl
```

جدول ساختار (dir=rtl):

| مکان | から | きました |
| --- | --- | --- |
| かんこく | から | きました |


## بلوک 3 · `blk-g21-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g21-examples
kind: example-set
id: blk-g21-examples
examples:
  - id: g21-ex1
    role: anchor
    ja: かんこくから きました。
    reading: かんこくから きました
    fa: از کره آمده‌ام.
    lineRef: s-first-meeting-01-l12
  - id: g21-ex2
    role: varied
    ja: イランから きました。
    reading: イランから きました
    fa: از ایران آمده‌ام.
    lineRef: s-first-meeting-01-l12
```

## بلوک 4 · `blk-g21-drill` — exercise (تمرین)
```yaml blk:blk-g21-drill
kind: exercise
id: blk-g21-drill
exerciseIds:
  - ex-fm01-g21-order
  - ex-fm01-g21-cloze
  - ex-fm01-g21-meaning
  - ex-fm01-g21-prod
```

### سؤال `ex-fm01-g21-order` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-g21-order
op: keep
id: ex-fm01-g21-order
type: word-order
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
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
  - id: k1
    ja: かんこく
  - id: k2
    ja: から
  - id: k3
    ja: きました
correctOrder:
  - k1
  - k2
  - k3
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول مکان، بعد نشانهٔ مبدأ، آخر فعل.
  f2HintFa: مکان، نشانهٔ مبدأ، فعل.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): مکان، نشانهٔ مبدأ، فعل.

### سؤال `ex-fm01-g21-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g21-cloze
op: keep
id: ex-fm01-g21-cloze
type: cloze
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'جای خالی را پر کن: «از ایران آمده‌ام»'
promptJa: イラン___ きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: から
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - イラン
  - null
  - ' きました。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه نشانهٔ مبدأ.
  c: です پایان جمله است، نه نشانهٔ مبدأ.
production: null
feedback:
  f1Fa: بعد از مکان، نشانهٔ مبدأ می‌آید.
  f2HintFa: برای «از ایران» از این نشانه استفاده کن.
  f3ExplainFa: イランから きました = از ایران آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): برای «از ایران» از این نشانه استفاده کن.

### سؤال `ex-fm01-g21-meaning` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-g21-meaning
op: keep
id: ex-fm01-g21-meaning
type: meaning-select
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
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
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): جمله دربارهٔ آمدن از یک مکان است.

### سؤال `ex-fm01-g21-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g21-prod
op: keep
id: ex-fm01-g21-prod
type: produce-template
targetSkill: production
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از کره آمده‌ام» را با قطعات بساز.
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
  - id: r1
    ja: かんこく
  - id: r2
    ja: から
  - id: r3
    ja: きました
acceptedChipOrder:
  - r1
  - r2
  - r3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: مکان، نشانهٔ مبدأ، فعل.
  f2HintFa: 'ترتیب: مکان، نشانهٔ مبدأ، فعل.'
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): ترتیب: مکان، نشانهٔ مبدأ، فعل.

## بلوک 5 · `blk-g21-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g21-wrap
kind: wrap-up
id: blk-g21-wrap
titleFa: از کجا آمده‌ام
itemsFa:
  - A から きました = از A آمده‌ام.
  - این الگو را به همهٔ زمان‌ها یا همهٔ کاربردهای から تعمیم نده؛ در این فصل فقط همین‌قدر.
```
