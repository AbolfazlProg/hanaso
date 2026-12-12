---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-14-expression
  type: expression
  order: 17
  core: true
  prerequisites:
    - stn-fm01-13-grammar-dewa
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: chrk-iie
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - chrk-fm01-iie
titleFa: رد و اصلاح مؤدبانه با いいえ
objectiveFa: یک حدس نادرست را رد کن و اطلاعات درست را بگویی.
knowledge:
  taughtHere:
    - chrk-iie
  cumulativeBeforeCount: 318
  cumulativeCount: 289
---

# ایستگاه ۱۷ — رد و اصلاح مؤدبانه با いいえ

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: یک حدس نادرست را رد کن و اطلاعات درست را بگویی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-13-grammar-dewa`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `chrk-iie`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e17-card-iie` — expression-card (کارت عبارت)
```yaml blk:blk-e17-card-iie
kind: expression-card
id: blk-e17-card-iie
expressionId: chrk-iie
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e17-ret-1` — exercise (تمرین)
```yaml blk:blk-e17-ret-1
kind: exercise
id: blk-e17-ret-1
exerciseIds:
  - ex-fm01-e17-cloze
  - ex-fm01-e17-response
```

### سؤال `ex-fm01-e17-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e17-cloze
op: keep
id: ex-fm01-e17-cloze
type: cloze
targetSkill: expression
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «نه، چینی نیست»'
promptJa: いいえ、ちゅうごくじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: ね
correctOptionId: a
clozeTokens:
  - いいえ、ちゅうごくじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: ね تأیید می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: بعد از واژهٔ رد، جملهٔ منفی با ترکیب منفی می‌آید.
  f2HintFa: بخش اول ترکیب منفی را انتخاب کن.
  f3ExplainFa: いいえ、ちゅうごくじんでは ありません = نه، چینی نیست.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `gr-dewa-arimasen` + `chrk-iie`
- صوت: —
- Hint (F2): بخش اول ترکیب منفی را انتخاب کن.

### سؤال `ex-fm01-e17-response` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-e17-response
op: keep
id: ex-fm01-e17-response
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts:
  - chrk-iie
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: پاسخ «نه، ایرانی‌ام» را با قطعات بساز.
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
  - id: i1
    ja: いいえ
  - id: i2
    ja: イランじん
  - id: i3
    ja: です
acceptedChipOrder:
  - i1
  - i2
  - i3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول واژهٔ رد، بعد ملیت درست، آخر پایان‌بندی.
  f2HintFa: 'ترتیب: واژهٔ رد، ملیت، پایان‌بندی.'
  f3ExplainFa: いいえ、イランじんです = نه، ایرانی‌ام.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): ترتیب: واژهٔ رد، ملیت، پایان‌بندی.

## بلوک 3 · `blk-e17-ret-2` — exercise (تمرین)
```yaml blk:blk-e17-ret-2
kind: exercise
id: blk-e17-ret-2
exerciseIds:
  - ex-fm01-e17-meaning
  - ex-fm01-e17-prod
```

### سؤال `ex-fm01-e17-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e17-meaning
op: keep
id: ex-fm01-e17-meaning
type: cloze
targetSkill: expression
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «نه، کره‌ای‌ام»'
promptJa: ___、かんこくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: いいえ
  - id: b
    label: はい
  - id: c
    label: こんにちは
correctOptionId: a
clozeTokens:
  - null
  - 、かんこくじんです。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: はい = بله.
  c: こんにちは = سلام.
production: null
feedback:
  f1Fa: این واژه برای رد است.
  f2HintFa: برعکس はい.
  f3ExplainFa: いいえ = نه — رد مؤدبانهٔ یک حدس یا اطلاعات نادرست.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): برعکس はい.

### سؤال `ex-fm01-e17-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-e17-prod
op: keep
id: ex-fm01-e17-prod
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: پاسخ «نه، کره‌ای است» را با قطعات بساز.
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
  - id: i1
    ja: いいえ
  - id: i2
    ja: かんこくじん
  - id: i3
    ja: です
acceptedChipOrder:
  - i1
  - i2
  - i3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول واژهٔ رد، بعد ملیت درست، آخر پایان‌بندی.
  f2HintFa: 'ترتیب: واژهٔ رد، ملیت، پایان‌بندی.'
  f3ExplainFa: いいえ、かんこくじんです = نه، کره‌ای است.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `chrk-iie` + `gr-dewa-arimasen`
- صوت: —
- Hint (F2): ترتیب: واژهٔ رد، ملیت، پایان‌بندی.

## بلوک 4 · `blk-e17-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e17-wrap
kind: wrap-up
id: blk-e17-wrap
titleFa: نه، و بعد اطلاعات درست
itemsFa:
  - いいえ = نه؛ رد مؤدبانهٔ یک حدس نادرست.
  - بعد از いいえ، اطلاعات درست را بگو؛ رد به‌تنهایی کافی نیست.
```
