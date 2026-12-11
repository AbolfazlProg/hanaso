---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-opt-countries
  type: deepdive
  order: 19
  core: false
  prerequisites:
    - stn-fm01-02-vocab
  lineRefs:
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: country-pattern
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: الگوی کشور و ملیت (اختیاری)
objectiveFa: با الگوی «نام کشور + じん» چند ملیت دیگر را هم بشناسی.
knowledge:
  taughtHere:
    - country-pattern
  cumulativeBeforeCount: 323
  cumulativeCount: 289
---

# ایستگاه ۱۹ — الگوی کشور و ملیت (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۳′
- هدف: با الگوی «نام کشور + じん» چند ملیت دیگر را هم بشناسی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab`
- خطوط مکالمه: `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `country-pattern`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-od1-table` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-od1-table
kind: example-set
id: blk-od1-table
examples:
  - id: od1-ex-1
    role: anchor
    ja: にほんじん
    reading: nihonjin
    fa: ژاپنی — にほん + じん
    whyFa: 'این الگو را قبلاً دیدی: نام کشور + じん = اهل آن کشور.'
    lineRef: s-first-meeting-01-l3
  - id: od1-ex-2
    role: varied
    ja: かんこくじん
    reading: kankokujin
    fa: اهل کرهٔ جنوبی — かんこく + じん
    whyFa: همان الگو با کشور دیگری که در این فصل یاد گرفتی.
    lineRef: s-first-meeting-01-l10
  - id: od1-ex-3
    role: varied
    ja: アメリカじん
    reading: amerika-jin
    fa: آمریکایی — アメリカ + じん
    whyFa: این فقط یک نمونهٔ آشنایی اضافی است تا ببینی الگو چگونه کار می‌کند.
  - id: od1-ex-4
    role: varied
    ja: にほんご
    reading: nihongo
    fa: زبان ژاپنی
    whyFa: 'فقط برای آشنایی: «ご» در بعضی واژه‌ها به معنی «زبان» است. این موضوع بعداً کامل‌تر آموزش داده می‌شود.'
```

## بلوک 2 · `blk-od1-drill` — exercise (تمرین)
```yaml blk:blk-od1-drill
kind: exercise
id: blk-od1-drill
exerciseIds:
  - ex-fm01-od1-resp-1
  - ex-fm01-od1-prod-1
```

### سؤال `ex-fm01-od1-resp-1` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od1-resp-1
op: keep
id: ex-fm01-od1-resp-1
type: response-select
targetSkill: vocab
targetConcept: country-pattern
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: اگر بخواهی با همان الگوی این فصل بگویی «آمریکایی»، کدام شکل درست است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: アメリカじん
  - id: b
    label: アメリカご
  - id: c
    label: アメリカさん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «ご» برای «زبان» می‌آید، نه برای «اهل کشور».
  c: «さん» برای اسم افراد است، نه برای ملیت.
feedback:
  f1Fa: الگوی ملیت در این فصل «نام کشور + じん» بود.
  f2HintFa: همان کاری را بکن که با にほん و かんこく دیدی.
  f3ExplainFa: شکل درست «アメリカじん» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): همان کاری را بکن که با にほん و かんこく دیدی.

### سؤال `ex-fm01-od1-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od1-prod-1
op: keep
id: ex-fm01-od1-prod-1
type: produce-template
targetSkill: production
targetConcept: country-pattern
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: جملهٔ «من ایرانی هستم» را بساز.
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
  - id: cp1
    ja: わたしは
  - id: cp2
    ja: イランじん
  - id: cp3
    ja: です
acceptedChipOrder:
  - cp1
  - cp2
  - cp3
distractorRationaleFa: {}
feedback:
  f1Fa: این همان الگوی آشنای معرفی است.
  f2HintFa: موضوع + ملیت + پایان‌بندی مؤدبانه.
  f3ExplainFa: 'جملهٔ درست: «わたしは イランじんです».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): موضوع + ملیت + پایان‌بندی مؤدبانه.

## بلوک 3 · `blk-od1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od1-wrap
kind: wrap-up
id: blk-od1-wrap
titleFa: جمع‌بندی
itemsFa:
  - 'الگوی اصلی این بخش: نام کشور + じん = اهل آن کشور.'
  - 'نمونه‌ها: にほんじん، かんこくじん، イランじん.'
```
