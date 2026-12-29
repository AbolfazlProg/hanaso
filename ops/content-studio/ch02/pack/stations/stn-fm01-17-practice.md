---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-17-practice
  type: practice
  order: 23
  core: true
  prerequisites:
    - stn-fm01-nationality-vs-origin
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: correction-origin-practice
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین اصلاح حدس و گفتن خاستگاه
objectiveFa: مفاهیم بخش دوم را در چند موقعیت متفاوت به‌کار ببر.
knowledge:
  taughtHere:
    - correction-origin-practice
  cumulativeBeforeCount: 606
  cumulativeCount: 566
---

# ایستگاه ۲۳ — تمرین اصلاح حدس و گفتن خاستگاه

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: مفاهیم بخش دوم را در چند موقعیت متفاوت به‌کار ببر.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality-vs-origin`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `correction-origin-practice`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p23-scene` — scene (کارت صحنه)
```yaml blk:blk-p23-scene
kind: scene
id: blk-p23-scene
titleFa: پنج تمرین کوتاه
bodyFa: در این‌جا چیز تازه‌ای آموزش داده نمی‌شود؛ فقط آموخته‌های بخش دوم را در موقعیت‌های تازه به‌کار می‌بری.
```

## بلوک 2 · `blk-p23-c1` — exercise (تمرین)
```yaml blk:blk-p23-c1
kind: exercise
id: blk-p23-c1
exerciseIds:
  - ex-fm01-p23-cloze-mo
  - ex-fm01-p23-cloze-dewa
  - ex-fm01-p23-response-iie
```

### سؤال `ex-fm01-p23-cloze-mo` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p23-cloze-mo
op: keep
id: ex-fm01-p23-cloze-mo
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: 'جای خالی را پر کن: «من هم ایرانی‌ام»'
promptJa: わたし___ イランじんです。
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
  - わたし
  - null
  - ' イランじんです。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は موضوع را مشخص می‌کند، نه معنی «هم».
  c: か سؤال می‌سازد.
production: null
feedback:
  f1Fa: این جمله می‌گوید «من هم» در همان دسته‌ام.
  f2HintFa: نشانه‌ای که معنی «هم» می‌دهد را انتخاب کن.
  f3ExplainFa: わたしも イランじんです = من هم ایرانی‌ام.
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): نشانه‌ای که معنی «هم» می‌دهد را انتخاب کن.

### سؤال `ex-fm01-p23-cloze-dewa` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p23-cloze-dewa
op: keep
id: ex-fm01-p23-cloze-dewa
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «علی ژاپنی نیست»'
promptJa: アリさんは にほんじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - アリさんは にほんじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: か سؤال می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: جمله منفی است.
  f2HintFa: بخش اول ترکیب منفی را انتخاب کن.
  f3ExplainFa: アリさんは にほんじんでは ありません = علی ژاپنی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): بخش اول ترکیب منفی را انتخاب کن.

### سؤال `ex-fm01-p23-response-iie` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p23-response-iie
op: keep
id: ex-fm01-p23-response-iie
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: پاسخ کاملِ رد حدس را با قطعات بساز.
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
    ja: ちゅうごくじん
  - id: i3
    ja: では
  - id: i4
    ja: ありません
acceptedChipOrder:
  - i1
  - i2
  - i3
  - i4
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول واژهٔ رد، بعد منفی مؤدبانه.
  f2HintFa: 'ترتیب: واژهٔ رد، ملیت، بخش اول منفی، بخش دوم منفی.'
  f3ExplainFa: いいえ、ちゅうごくじんでは ありません = نه، چینی نیستم.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `chrk-iie` + `gr-dewa-arimasen`
- صوت: —
- Hint (F2): ترتیب: واژهٔ رد، ملیت، بخش اول منفی، بخش دوم منفی.

## بلوک 3 · `blk-p23-c2` — exercise (تمرین)
```yaml blk:blk-p23-c2
kind: exercise
id: blk-p23-c2
exerciseIds:
  - ex-fm01-p23-meaning-nationality
  - ex-fm01-p23-prod-origin
```

### سؤال `ex-fm01-p23-meaning-nationality` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-p23-meaning-nationality
op: keep
id: ex-fm01-p23-meaning-nationality
type: meaning-select
targetSkill: grammar
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: این جمله دربارهٔ چیست؟
promptJa: かんこくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ملیت
  - id: b
    label: خاستگاه
  - id: c
    label: زبان
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: برای پرسش «اهل کجایی» فعل آمدن به کار می‌رود؛ به ذرهٔ پس از نام کشور دقت کن.
  c: زبان با 〜ご ساخته می‌شود که در این فصل هدف نیست.
production: null
feedback:
  f1Fa: این جمله دربارهٔ هویت ملی است، نه خاستگاه.
  f2HintFa: به بخش هویت ملی واژه دقت کن.
  f3ExplainFa: かんこくじんです = کره‌ای هستم — ملیت.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): به بخش هویت ملی واژه دقت کن.

### سؤال `ex-fm01-p23-prod-origin` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p23-prod-origin
op: keep
id: ex-fm01-p23-prod-origin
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
  - id: z1
    ja: かんこく
  - id: z2
    ja: から
  - id: z3
    ja: きました
acceptedChipOrder:
  - z1
  - z2
  - z3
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

## بلوک 4 · `blk-p23-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p23-wrap
kind: wrap-up
id: blk-p23-wrap
titleFa: اصلاح و خاستگاه
itemsFa:
  - برای رد مؤدبانه از いいえ استفاده کن و بعد اطلاعات درست را بگو.
  - برای خاستگاه از 〜から きました استفاده کن.
```
