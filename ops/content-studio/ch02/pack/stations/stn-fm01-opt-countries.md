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
titleFa: کشورها و زبان‌ها (اختیاری)
objectiveFa: الگوی 〜じん را با کشورهای بیشتر تمرین کن — پیش‌نمایش 〜ご
knowledge:
  taughtHere:
    - country-pattern
  cumulativeBeforeCount: 323
  cumulativeCount: 289
---

# ایستگاه ۱۹ — کشورها و زبان‌ها (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۳′
- هدف: الگوی 〜じん را با کشورهای بیشتر تمرین کن — پیش‌نمایش 〜ご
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
    whyFa: الگوی پایه.
    lineRef: s-first-meeting-01-l3
  - id: od1-ex-2
    role: varied
    ja: かんこくじん
    reading: kankokujin
    fa: کره‌ای — かんこく + じん
    whyFa: 'جدول کشور: نام کشور + じん.'
    lineRef: s-first-meeting-01-l10
  - id: od1-ex-3
    role: varied
    ja: アメリカじん
    reading: amerika-jin
    fa: آمریکایی
    whyFa: کشورهای خارجی با کاتاکانا.
  - id: od1-ex-4
    role: varied
    ja: にほんご
    reading: nihongo
    fa: 'زبان ژاپنی — پیش‌نمایش: 〜ご = زبان'
    whyFa: این الگو بعداً می‌آید؛ فعلاً فقط بشناس!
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
promptFa: با الگوی 〜じん، «آمریکایی» چطور می‌شود؟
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
  b: 〜ご یعنی «زبانِ» — زبانِ آمریکا انگلیسی است؛ این‌جا دنبالِ «آمریکایی» هستی.
  c: さん برای اسامی اشخاص است.
feedback:
  f1Fa: 'الگو: نام کشور + じん.'
  f2HintFa: にほん + じん = にほんじん — همان الگو.
  f3ExplainFa: アメリカじん = آمریکایی.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): にほん + じん = にほんじん — همان الگو.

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
promptFa: 'ملیت خودت را بساز: «من ایرانی‌ام»'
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
distractorRationaleFa: null
feedback:
  f1Fa: سه چیپ کافی است.
  f2HintFa: 'سه تکه: موضوع + ملیت + پایان‌بندی — الگوی هر معرفی این فصل.'
  f3ExplainFa: わたしは イランじんです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): سه تکه: موضوع + ملیت + پایان‌بندی — الگوی هر معرفی این فصل.

## بلوک 3 · `blk-od1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od1-wrap
kind: wrap-up
id: blk-od1-wrap
titleFa: الگوی 〜じん مال تو شد
itemsFa:
  - نام کشور + じん = اهلِ آن کشور — にほんじん、かんこくじん、アメリカじん.
  - 'پیش‌نمایشِ فردا: نام کشور + ご = زبانِ آن کشور — にほんご.'
```
