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
titleFa: ترتیب جمله و حذف «من»
objectiveFa: بفهم چرا در ژاپنی گاهی «من» گفته نمی‌شود و چرا ترتیب این جمله برای فارسی‌زبان‌ها آشناست.
knowledge:
  taughtHere:
    - sov-bridge-persian
  cumulativeBeforeCount: 300
  cumulativeCount: 289
---

# ایستگاه ۴ — ترتیب جمله و حذف «من»

- نوع: `structure` · هسته: بله · زمان: ~۳′
- هدف: بفهم چرا در ژاپنی گاهی «من» گفته نمی‌شود و چرا ترتیب این جمله برای فارسی‌زبان‌ها آشناست.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l4`
- در این ایستگاه تدریس می‌شود: `sov-bridge-persian`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-st-rule` — rule-card (کارت قاعده)
```yaml blk:blk-st-rule
kind: rule-card
id: blk-st-rule
patternJa: (わたしは) …です
titleFa: وقتی موضوع معلوم است، می‌شود آن را نگفت
bodyFa: در ژاپنی، وقتی از بافت گفتگو معلوم باشد دربارهٔ چه کسی حرف می‌زنیم، معمولاً لازم نیست موضوع را هر بار تکرار کنیم. مثلاً در خط ۴، سورا می‌گوید «ソラです» و «わたしは» را نمی‌آورد، چون شنونده می‌فهمد منظور خودش است. در این الگو، です در پایان جمله می‌آید؛ اما این ترتیب را نباید به همهٔ جمله‌های ژاپنی تعمیم داد.
structureTable:
  headers:
    - خط ۳ (موضوع گفته شده)
    - خط ۴ (موضوع حذف شده)
  rows:
    - - はじめまして、やまだです。わたしは にほんじんです。
      - はじめまして、ソラです。
persianBridgeFa: در فارسی هم گاهی می‌گوییم «سورا هستم» و ضمیر «من» را نمی‌آوریم، چون از موقعیت معلوم است دربارهٔ خودمان حرف می‌زنیم. ژاپنی نیز در چنین موقعیت‌هایی موضوع را حذف می‌کند؛ این حذف به بافت گفتگو وابسته است.
honestyLabelFa: 'نکته: شباهت ترتیب جمله در فارسی و ژاپنی در این الگو می‌تواند کمک‌کننده باشد، اما این یک قاعدهٔ کلی برای همهٔ جمله‌ها نیست.'
```

جدول ساختار (dir=rtl):

| خط ۳ (موضوع گفته شده) | خط ۴ (موضوع حذف شده) |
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
    fa: من ژاپنی هستم. (موضوع گفته شده)
    whyFa: خط ۳ جملهٔ کامل را نشان می‌دهد.
    lineRef: s-first-meeting-01-l3
  - id: st-ex-2
    role: varied
    ja: はじめまして、ソラです。
    reading: hajimemashite, sora desu
    fa: از آشنایی‌تان خوشبختم؛ سورا هستم. (بدون گفتن «わたしは»)
    whyFa: در خط ۴، موضوع واضح است و برای همین دوباره گفته نشده.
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
promptFa: جملهٔ «یامادا ژاپنی است» را با ترتیب درست ژاپنی بچین.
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
  f1Fa: اول موضوع می‌آید، بعد هویت؛ پایان‌بندی مؤدبانه همیشه آخر جمله است.
  f2HintFa: نام «یامادا» با نشانهٔ موضوع اول می‌آید؛ پایان‌بندی مؤدبانه آخر می‌نشیند.
  f3ExplainFa: 'جملهٔ درست: «やまだは にほんじんです».'
assessmentRole: practice
referenceBlockId: blk-st-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): نام «یامادا» با نشانهٔ موضوع اول می‌آید؛ پایان‌بندی مؤدبانه آخر می‌نشیند.
