---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: optional-practice
station:
  slug: stn-fm01-opt-review-desu
  type: review
  order: 29
  core: false
  prerequisites:
    - stn-fm01-03-grammar-desu
    - stn-fm01-04-structure
    - stn-fm01-05-grammar-qa
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l6
  objectiveCode: review-desu
  teachesConcepts:
    - review-desu
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین کوتاه は و です (اختیاری)
objectiveFa: سه تمرین کوتاه برای تشخیص موضوع، ساخت جمله و حذف اختیاری موضوع.
knowledge:
  taughtHere:
    - review-desu
  cumulativeBeforeCount: 611
  cumulativeCount: 566
---

# ایستگاه ۲۹ — تمرین کوتاه は و です (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۳′
- هدف: سه تمرین کوتاه برای تشخیص موضوع، ساخت جمله و حذف اختیاری موضوع.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu` · `stn-fm01-04-structure` · `stn-fm01-05-grammar-qa`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l6`
- در این ایستگاه تدریس می‌شود: `review-desu`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-or29-scene` — scene (کارت صحنه)
```yaml blk:blk-or29-scene
kind: scene
id: blk-or29-scene
titleFa: سه تمرین کوتاه
bodyFa: این تمرین‌ها فقط برای تثبیت は و です هستند؛ چیز تازه‌ای آموزش داده نمی‌شود.
```

## بلوک 2 · `blk-or29-drill` — exercise (تمرین)
```yaml blk:blk-or29-drill
kind: exercise
id: blk-or29-drill
exerciseIds:
  - ex-fm01-or29-ha
  - ex-fm01-or29-prod
  - ex-fm01-or29-omit
```

### سؤال `ex-fm01-or29-ha` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-or29-ha
op: keep
id: ex-fm01-or29-ha
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: null
difficulty: 1
promptFa: 'جای خالی را پر کن: «سورا چینی است»'
promptJa: ソラさん___ ちゅうごくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: も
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
  b: も معنی «هم» می‌دهد.
  c: か سؤال می‌سازد.
production: null
feedback:
  f1Fa: بعد از نام، نشانهٔ موضوع می‌آید.
  f2HintFa: این نشانه در این نقش «وا» خوانده می‌شود.
  f3ExplainFa: ソラさんは ちゅうごくじんです = سورا چینی است.
assessmentRole: practice
referenceBlockId: blk-or29-scene
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): این نشانه در این نقش «وا» خوانده می‌شود.

### سؤال `ex-fm01-or29-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-or29-prod
op: keep
id: ex-fm01-or29-prod
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: null
difficulty: 2
promptFa: جملهٔ «سورا چینی است» را با قطعات بساز.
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
  - id: v1
    ja: ソラさんは
  - id: v2
    ja: ちゅうごくじん
  - id: v3
    ja: です
acceptedChipOrder:
  - v1
  - v2
  - v3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع + ملیت + پایان‌بندی.
  f2HintFa: 'سه بخش را به ترتیب بچین: نام با پسوند، ملیت، پایان‌بندی.'
  f3ExplainFa: ソラさんは ちゅうごくじんです = سورا چینی است.
assessmentRole: practice
referenceBlockId: blk-or29-scene
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین: نام با پسوند، ملیت، پایان‌بندی.

### سؤال `ex-fm01-or29-omit` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-or29-omit
op: keep
id: ex-fm01-or29-omit
type: response-select
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: null
difficulty: 2
promptFa: اگر از بافت معلوم باشد گوینده دربارهٔ خودش حرف می‌زند، کدام جمله طبیعی است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: イランじんです。
  - id: b
    label: ソラさんは イランじんです。
  - id: c
    label: わたしソラ イランじんです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این جمله موضوع را سورا می‌کند، نه گوینده.
  c: این ترکیب از نظر دستوری درست نیست.
production: null
feedback:
  f1Fa: وقتی موضوع معلوم است، می‌توان わたしは را حذف کرد.
  f2HintFa: جمله‌ای که نام شخص سوم را وارد می‌کند، با این باقت نمی‌خواند.
  f3ExplainFa: イランじんです در این بافت طبیعی است؛ حذف موضوع ممکن است، اما اجباری نیست.
assessmentRole: practice
referenceBlockId: blk-or29-scene
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): جمله‌ای که نام شخص سوم را وارد می‌کند، با این باقت نمی‌خواند.

## بلوک 3 · `blk-or29-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-or29-wrap
kind: wrap-up
id: blk-or29-wrap
titleFa: مرور は و です
itemsFa:
  - は موضوع را مشخص می‌کند؛ です جمله را خبری و مؤدبانه می‌کند.
```
