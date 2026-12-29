---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-12-grammar-mo
  type: grammar
  order: 14
  core: true
  prerequisites:
    - stn-fm01-10-reconnect
  lineRefs:
    - s-first-meeting-01-l9
  objectiveCode: gr-mo
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-mo
titleFa: افزودن معنی «هم» با も
objectiveFa: بگو فرد دیگری نیز در همان دسته قرار می‌گیرد.
knowledge:
  taughtHere:
    - gr-mo
  cumulativeBeforeCount: 592
  cumulativeCount: 566
---

# ایستگاه ۱۴ — افزودن معنی «هم» با も

- نوع: `grammar` · هسته: بله · زمان: ~۴′
- هدف: بگو فرد دیگری نیز در همان دسته قرار می‌گیرد.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-10-reconnect`
- خطوط مکالمه: `s-first-meeting-01-l9`
- در این ایستگاه تدریس می‌شود: `gr-mo`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g14-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g14-dialogue
kind: dialogue-player
id: blk-g14-dialogue
focusLineRefs:
  - s-first-meeting-01-l9
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g14-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g14-rule
kind: rule-card
id: blk-g14-rule
patternJa: A も B です
titleFa: «هم» در همان دسته
bodyFa: در این ساختار، も در جایگاهی می‌آید که در جملهٔ ساده は داشتیم و معنی «هم» می‌دهد. معنی جمله را از باخت هم بررسی کن.
structureTable:
  headers:
    - بدون «هم»
    - با «هم»
  rows:
    - - キムさんは ちゅうごくじんですか
      - キムさんも ちゅうごくじんですか
  dir: rtl
```

جدول ساختار (dir=rtl):

| بدون «هم» | با «هم» |
| --- | --- |
| キムさんは ちゅうごくじんですか | キムさんも ちゅうごくじんですか |


## بلوک 3 · `blk-g14-drill` — exercise (تمرین)
```yaml blk:blk-g14-drill
kind: exercise
id: blk-g14-drill
exerciseIds:
  - ex-fm01-g14-cloze
  - ex-fm01-g14-cloze-2
  - ex-fm01-g14-meaning
  - ex-fm01-g14-response
  - ex-fm01-g14-prod
```

### سؤال `ex-fm01-g14-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g14-cloze
op: keep
id: ex-fm01-g14-cloze
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: 'جای خالی را پر کن: «کیم هم چینی است؟»'
promptJa: キムさん___ ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: も
  - id: b
    label: は
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - キムさん
  - null
  - ' ちゅうごくじんですか。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は موضوع جمله را مشخص می‌کند، نه معنی «هم».
  c: か سؤال می‌سازد و در جایگاه نشانهٔ «هم» نمی‌نشیند.
production: null
feedback:
  f1Fa: این جمله می‌گوید «کیم هم» در همان دسته است.
  f2HintFa: نشانه‌ای که معنی «هم» می‌دهد را انتخاب کن.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟ — も معنی «هم» می‌دهد.
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): نشانه‌ای که معنی «هم» می‌دهد را انتخاب کن.

### سؤال `ex-fm01-g14-cloze-2` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g14-cloze-2
op: keep
id: ex-fm01-g14-cloze-2
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: 'جای خالی را پر کن: «سورا هم چینی است»'
promptJa: ソラさん___ ちゅうごくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: も
  - id: b
    label: は
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - ソラさん
  - null
  - ' ちゅうごくじんです。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は معنی «هم» نمی‌دهد.
  c: か سؤال می‌سازد، نه «هم».
production: null
feedback:
  f1Fa: این جمله خبری است و می‌گوید «سورا هم».
  f2HintFa: همان نشانهٔ «هم».
  f3ExplainFa: ソラさんも ちゅうごくじんです = سورا هم چینی است.
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): همان نشانهٔ «هم».

### سؤال `ex-fm01-g14-meaning` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-g14-meaning
op: keep
id: ex-fm01-g14-meaning
type: gist-select
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: 「キムさんも ちゅうごくじんですか» چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: پرسش می‌کند که آیا کیم هم چینی است
  - id: b
    label: پرسش می‌کند که آیا کیم چینی است (بدون معنی «هم»)
  - id: c
    label: خبر می‌دهد که کیم چینی نیست
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: بدون も فقط پرسش دربارهٔ کیم است؛ も او به گروه قبلی اضافه می‌کند.
  c: این جمله پرسش است و نفی ندارد.
production: null
feedback:
  f1Fa: 'به ذرهٔ پس از نام نگاه کن: این جمله فقط دربارهٔ خودِ کیم نمی‌پرسد.'
  f2HintFa: یک ذره موضوع را معرفی می‌کند و ذرهٔ دیگری او را به دستهٔ قبلی اضافه می‌کند.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟ — も معنی «هم» می‌دهد.
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): یک ذره موضوع را معرفی می‌کند و ذرهٔ دیگری او را به دستهٔ قبلی اضافه می‌کند.

### سؤال `ex-fm01-g14-response` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-g14-response
op: keep
id: ex-fm01-g14-response
type: word-order
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: قطعات «کیم هم چینی است؟» را به ترتیب ژاپنی مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: m1
    ja: キムさん
  - id: m2
    ja: も
  - id: m3
    ja: ちゅうごくじん
  - id: m4
    ja: です
  - id: m5
    ja: か
correctOrder:
  - m1
  - m2
  - m3
  - m4
  - m5
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: بعد از نام، نشانهٔ «هم»؛ بعد ملیت؛ آخر نشانهٔ پرسش.
  f2HintFa: 'ترتیب: نام، نشانهٔ «هم»، ملیت، پایان‌بندی، پرسش.'
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): ترتیب: نام، نشانهٔ «هم»، ملیت، پایان‌بندی، پرسش.

### سؤال `ex-fm01-g14-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g14-prod
op: keep
id: ex-fm01-g14-prod
type: produce-template
targetSkill: production
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: جملهٔ «کیم هم چینی است؟» را با قطعات بساز.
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
  - id: m1
    ja: キムさん
  - id: m2
    ja: も
  - id: m3
    ja: ちゅうごくじん
  - id: m4
    ja: です
  - id: m5
    ja: か
acceptedChipOrder:
  - m1
  - m2
  - m3
  - m4
  - m5
distractorRationaleFa: null
production: null
feedback:
  f1Fa: بعد از نام، نشانهٔ «هم»؛ بعد ملیت؛ آخر نشانهٔ پرسش.
  f2HintFa: 'ترتیب: نام، نشانهٔ «هم»، ملیت، پایان‌بندی، پرسش.'
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): ترتیب: نام، نشانهٔ «هم»، ملیت، پایان‌بندی، پرسش.

## بلوک 4 · `blk-g14-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g14-wrap
kind: wrap-up
id: blk-g14-wrap
titleFa: も، نه は
itemsFa:
  - も معنی «هم» می‌دهد و در جایگاه は می‌نشیند.
  - این جمله سؤال است؛ هنوز نمی‌گوید کیم واقعاً چینی است.
```
