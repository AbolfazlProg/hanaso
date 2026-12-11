---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-04-structure
  type: structure
  order: 4
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l4
  objectiveCode: sov-bridge-persian
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: ترتیب ژاپنی و پل فارسی
objectiveFa: بفهم چرا سورا در خط ۴ «من» را نمی‌گوید — و چرا ترتیب برای تو غریبه نیست
knowledge:
  taughtHere:
    - sov-bridge-persian
  cumulativeBeforeCount: 300
  cumulativeCount: 289
---

# ایستگاه ۴ — ترتیب ژاپنی و پل فارسی

- نوع: `structure` · هسته: بله · زمان: ~۳′
- هدف: بفهم چرا سورا در خط ۴ «من» را نمی‌گوید — و چرا ترتیب برای تو غریبه نیست
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l4`
- در این ایستگاه تدریس می‌شود: `sov-bridge-persian`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-st-rule` — rule-card (کارت قاعده)
```yaml blk:blk-st-rule
kind: rule-card
id: blk-st-rule
patternJa: (わたしは) …です
titleFa: حذف موضوع + ترتیب مشترک
bodyFa: 'ژاپنی مثل فارسی موضوعِ معلوم را لازم نمی‌گوید: سورا در خط ۴ فقط می‌گوید «سورا هستم» — わたし حذف شد. و هر دو زبان فعل را آخر می‌آورند؛ پس ترتیب ژاپنی از روز اول برای تو آشناست.'
structureTable:
  headers:
    - خط ۳ (با موضوع)
    - خط ۴ (حذف‌شده)
  rows:
    - - はじめまして、やまだです。わたしは にほんじんです。
      - はじめまして、ソラです。
persianBridgeFa: فارسی هم می‌گوید «(من) رفتم» بدون «من» — ژاپنی همین کار را می‌کند.
honestyLabelFa: 'برتری فارسی‌زبان‌ها در ترتیب SOV: پیش‌بینی ماست (استنتاج گونه‌شناختی)، نه اثبات‌شده.'
```

جدول ساختار (dir=rtl):

| خط ۳ (با موضوع) | خط ۴ (حذف‌شده) |
| --- | --- |
| はじめまして、やまだです。わたしは にほんじんです。 | はじめまして、ソラです。 |


## بلوک 2 · `blk-st-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-st-examples
kind: example-set
id: blk-st-examples
examples:
  - id: st-ex-1
    role: anchor
    ja: わたしは にほんじんです。
    reading: watashi wa nihonjin desu
    fa: من ژاپنی‌ام. (با موضوع)
    whyFa: خط ۳ — کامل.
    lineRef: s-first-meeting-01-l3
  - id: st-ex-2
    role: varied
    ja: はじめまして、ソラです。
    reading: hajimemashite, sora desu
    fa: از آشنایی‌تان خوشبختم؛ سورا هستم. (بدون わたしは)
    whyFa: خط ۴ — موضوع حذف شد چون معلوم است.
    lineRef: s-first-meeting-01-l4
```

## بلوک 3 · `blk-st-drill` — exercise (تمرین)
```yaml blk:blk-st-drill
kind: exercise
id: blk-st-drill
exerciseIds:
  - ex-fm01-st-order-1
```

### سؤال `ex-fm01-st-order-1` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-st-order-1
op: keep
id: ex-fm01-st-order-1
type: word-order
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: کلمات جملهٔ «یامادا ژاپنی است» را به ترتیب ژاپنی بچین
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: s1
    ja: やまだは
  - id: s2
    ja: にほんじん
  - id: s3
    ja: です
correctOrder:
  - s1
  - s2
  - s3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب فارسی و ژاپنی این‌جا یکی است: موضوع اول، فعل آخر.'
  f2HintFa: فعل/هویت‌ساز جملهٔ ژاپنی همیشه آخر می‌نشیند — موضوع را اول بگذار.
  f3ExplainFa: 'やまだは にほんじんです — مثل فارسی: «یامادا ژاپنی است».'
assessmentRole: practice
referenceBlockId: blk-st-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): فعل/هویت‌ساز جملهٔ ژاپنی همیشه آخر می‌نشیند — موضوع را اول بگذار.
