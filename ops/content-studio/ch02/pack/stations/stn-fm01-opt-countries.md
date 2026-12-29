---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: optional-practice
station:
  slug: stn-fm01-opt-countries
  type: deepdive
  order: 27
  core: false
  prerequisites:
    - stn-fm01-nationality
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l10
  objectiveCode: country-pattern
  teachesConcepts:
    - country-pattern
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: گسترش الگوی کشور و ملیت (اختیاری)
objectiveFa: الگوی «نام کشور + じん» را روی چند نمونهٔ تازه ببین.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 610
  cumulativeCount: 565
---

# ایستگاه ۲۷ — گسترش الگوی کشور و ملیت (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۴′
- هدف: الگوی «نام کشور + じん» را روی چند نمونهٔ تازه ببین.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-od27-scene` — scene (کارت صحنه)
```yaml blk:blk-od27-scene
kind: scene
id: blk-od27-scene
titleFa: یک الگو، چند کشور
bodyFa: 'آمریکا را به‌عنوان نمونهٔ تازه ببین: アメリカじん = آمریکایی. همین الگو را در にほんじん و かんこくじん هم دیده‌ای. にほんご فقط به‌عنوان واژهٔ آشنایی معرفی می‌شود؛ ご در این ایستگاه هدف آموزشی نیست.'
```

## بلوک 2 · `blk-od27-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-od27-examples
kind: example-set
id: blk-od27-examples
examples:
  - id: od27-ex1
    role: reading
    ja: アメリカじん
    reading: アメリカじん
    fa: آمریکایی
  - id: od27-ex2
    role: reading
    ja: にほんご
    reading: にほんご
    fa: زبان ژاپنی (واژهٔ آشنایی)
  - id: od27-ex3
    role: varied
    ja: かんこくじん
    reading: かんこくじん
    fa: کره‌ای
```

## بلوک 3 · `blk-od27-drill-1` — exercise (تمرین)
```yaml blk:blk-od27-drill-1
kind: exercise
id: blk-od27-drill-1
exerciseIds:
  - ex-fm01-od27-resp
  - ex-fm01-od27-meaning
```

### سؤال `ex-fm01-od27-resp` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od27-resp
op: keep
id: ex-fm01-od27-resp
type: response-select
targetSkill: grammar
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 1
promptFa: با الگوی 〜じん، «آمریکایی» چطور ساخته می‌شود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: アメリカじん
  - id: b
    label: アメリカさん
  - id: c
    label: アメリカです
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه بخش ملیت.
  c: です پایان جمله است، نه بخش واژهٔ ملیت.
production: null
feedback:
  f1Fa: برای ملیت، じん بعد از نام کشور می‌آید.
  f2HintFa: نام کشور + じん.
  f3ExplainFa: アメリカじん = آمریکایی — همان الگوی にほんじん و かんこくじん.
assessmentRole: practice
referenceBlockId: blk-od27-scene
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): نام کشور + じん.

### سؤال `ex-fm01-od27-meaning` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-od27-meaning
op: keep
id: ex-fm01-od27-meaning
type: meaning-select
targetSkill: vocab
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 1
promptFa: این واژه چه معنایی دارد؟
promptJa: アメリカじん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: آمریکایی
  - id: b
    label: ژاپنی
  - id: c
    label: کره‌ای
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ژاپنی = にほんじん.
  c: کره‌ای = かんこくじん.
production: null
feedback:
  f1Fa: نام کشور، آمریکا است.
  f2HintFa: بخش دوم، じん = اهل.
  f3ExplainFa: アメリカじん = آمریکایی (اهل آمریکا).
assessmentRole: practice
referenceBlockId: blk-od27-scene
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): بخش دوم، じん = اهل.

## بلوک 4 · `blk-od27-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-od27-rule
kind: rule-step
id: blk-od27-rule
role: explain
titleFa: الگو
bodyFa: نام کشور + じん = ملیت. アメリカ + じん = آمریکایی.
miniTable:
  headers:
    - نام کشور
    - +
    - じん
    - =
  rows:
    - - アメリカ
      - +
      - じん
      - アメリカじん
    - - にほん
      - +
      - じん
      - にほんじん
  dir: rtl
```

## بلوک 5 · `blk-od27-drill-2` — exercise (تمرین)
```yaml blk:blk-od27-drill-2
kind: exercise
id: blk-od27-drill-2
exerciseIds:
  - ex-fm01-od27-prod
```

### سؤال `ex-fm01-od27-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od27-prod
op: keep
id: ex-fm01-od27-prod
type: produce-template
targetSkill: production
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 2
promptFa: جملهٔ «من آمریکایی‌ام» را با قطعات بساز.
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
  - id: a1
    ja: わたしは
  - id: a2
    ja: アメリカじん
  - id: a3
    ja: です
acceptedChipOrder:
  - a1
  - a2
  - a3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع + ملیت + پایان‌بندی.
  f2HintFa: 'سه بخش را به ترتیب بچین: موضوع، ملیت، پایان‌بندی.'
  f3ExplainFa: わたしは アメリカじんです = من آمریکایی‌ام.
assessmentRole: practice
referenceBlockId: blk-od27-scene
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین: موضوع، ملیت، پایان‌بندی.

## بلوک 6 · `blk-od27-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od27-wrap
kind: wrap-up
id: blk-od27-wrap
titleFa: الگوی کشور
itemsFa:
  - الگوی «نام کشور + じん» را برای کشورهای دیگر هم استفاده کن.
  - این ایستگاه اختیاری است.
```
