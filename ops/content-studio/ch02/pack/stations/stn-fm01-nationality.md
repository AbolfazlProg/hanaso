---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-nationality
  type: vocab
  order: 3
  core: true
  prerequisites:
    - stn-fm01-02-vocab
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
  objectiveCode: country-pattern
  teachesConcepts:
    - country-pattern
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-nihonjin
    - s-fm01-nihonjin
    - w-fm01-chuugokujin
    - s-fm01-chuugokujin
    - w-fm01-iranjin
    - s-fm01-iranjin
titleFa: گفتن ملیت با 〜じん
objectiveFa: سه ملیت آموزش‌داده‌شده را تشخیص بده و الگوی «نام کشور + じん» را بفهم.
knowledge:
  taughtHere:
    - country-pattern
    - voc-chuugokujin
    - voc-iranjin
    - voc-nihonjin
  cumulativeBeforeCount: 294
  cumulativeCount: 292
---

# ایستگاه ۳ — گفتن ملیت با 〜じん

- نوع: `vocab` · هسته: بله · زمان: ~۴′
- هدف: سه ملیت آموزش‌داده‌شده را تشخیص بده و الگوی «نام کشور + じん» را بفهم.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `country-pattern` · `voc-chuugokujin` · `voc-iranjin` · `voc-nihonjin`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-nat-scene` — scene (کارت صحنه)
```yaml blk:blk-nat-scene
kind: scene
id: blk-nat-scene
titleFa: سه nationality، یک الگو
bodyFa: این سه واژه را جداگانه ببین. به بخش مشترکشان دقت کن؛ بعد خودت قانونش را کشف می‌کنی.
```

## بلوک 2 · `blk-nat-card-nihonjin` — vocab-card (واژه‌کارت)
```yaml blk:blk-nat-card-nihonjin
kind: vocab-card
id: blk-nat-card-nihonjin
wordId: voc-nihonjin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 3 · `blk-nat-card-chuugokujin` — vocab-card (واژه‌کارت)
```yaml blk:blk-nat-card-chuugokujin
kind: vocab-card
id: blk-nat-card-chuugokujin
wordId: voc-chuugokujin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-nat-card-iranjin` — vocab-card (واژه‌کارت)
```yaml blk:blk-nat-card-iranjin
kind: vocab-card
id: blk-nat-card-iranjin
wordId: voc-iranjin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 5 · `blk-nat-drill-1` — exercise (تمرین)
```yaml blk:blk-nat-drill-1
kind: exercise
id: blk-nat-drill-1
exerciseIds:
  - ex-fm01-nat-aud-nihonjin
  - ex-fm01-nat-aud-chuugokujin
  - ex-fm01-nat-cloze
```

### سؤال `ex-fm01-nat-aud-nihonjin` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-nat-aud-nihonjin
op: keep
id: ex-fm01-nat-aud-nihonjin
type: audio-meaning
targetSkill: vocab
targetConcept: voc-nihonjin
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — کدام ملیت را شنیدی؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-nihonjin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: ژاپنی
  - id: c
    label: ایرانی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん؛ آغاز واژهٔ شنیده‌شده «نی» بود، نه «چی».
  c: ایرانی = イランじん؛ این واژه با «ایران» آغاز نمی‌شود.
production: null
feedback:
  f1Fa: 'به آغاز واژه دقت کن: نی‌هون‌جین.'
  f2HintFa: کشور اول، ژاپن است.
  f3ExplainFa: にほんじん = ژاپنی (اهل ژاپن).
assessmentRole: practice
referenceBlockId: blk-nat-card-nihonjin
```
- هدف: `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): کشور اول، ژاپن است.

### سؤال `ex-fm01-nat-aud-chuugokujin` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-nat-aud-chuugokujin
op: keep
id: ex-fm01-nat-aud-chuugokujin
type: audio-meaning
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — کدام ملیت را شنیدی؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: ژاپنی
  - id: c
    label: ایرانی
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ژاپنی = にほんじん؛ آغاز و میانهٔ واژه با این یکی نیست.
  c: ایرانی = イランじん؛ این واژه با «ایران» آغاز نمی‌شود.
production: null
feedback:
  f1Fa: به کشیدگی واکهٔ «او» در میانه دقت کن.
  f2HintFa: 'کشور، چین است: chuugoku.'
  f3ExplainFa: ちゅうごくじん = چینی (اهل چین).
assessmentRole: practice
referenceBlockId: blk-nat-card-chuugokujin
```
- هدف: `voc-chuugokujin`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): کشور، چین است: chuugoku.

### سؤال `ex-fm01-nat-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-nat-cloze
op: keep
id: ex-fm01-nat-cloze
type: cloze
targetSkill: grammar
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 1
promptFa: 'جای خالی را پر کن: «ایرانی»'
promptJa: イラン___
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さん
  - id: b
    label: です
  - id: c
    label: じん
correctOptionId: c
clozeTokens:
  - イラン
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: さん پسوند خطاب به شخص است، نه بخش تشکیل‌دهندهٔ ملیت.
  b: です پایان‌بندی جمله است، نه بخش واژهٔ ملیت.
production: null
feedback:
  f1Fa: بخش دوم این واژهٔ ملیت، همان بخش مشترک ملیت‌های دیگر است.
  f2HintFa: نام کشور + بخشی که معنی «اهلِ» می‌دهد.
  f3ExplainFa: 'イランじん = ایرانی. الگو: نام کشور + じん.'
assessmentRole: practice
referenceBlockId: blk-nat-rule
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): نام کشور + بخشی که معنی «اهلِ» می‌دهد.

## بلوک 6 · `blk-nat-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-nat-rule
kind: rule-step
id: blk-nat-rule
role: explain
titleFa: قانون کوتاه
bodyFa: در این واژه‌ها، じん بعد از نام کشور می‌آید و معنی «اهل آن کشور / دارای ملیت آن کشور» می‌دهد.
miniTable:
  headers:
    - نام کشور
    - +
    - じん
    - =
  rows:
    - - にほん
      - +
      - じん
      - にほんじん
    - - ちゅうごく
      - +
      - じん
      - ちゅうごくじん
    - - イラン
      - +
      - じん
      - イランじん
  dir: rtl
```

## بلوک 7 · `blk-nat-drill-2` — exercise (تمرین)
```yaml blk:blk-nat-drill-2
kind: exercise
id: blk-nat-drill-2
exerciseIds:
  - ex-fm01-nat-meaning-iranjin
  - ex-fm01-nat-pattern
```

### سؤال `ex-fm01-nat-meaning-iranjin` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-nat-meaning-iranjin
op: keep
id: ex-fm01-nat-meaning-iranjin
type: cloze
targetSkill: vocab
targetConcept: voc-iranjin
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «ایرانی»'
promptJa: ___じん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: イラン
  - id: b
    label: にほん
  - id: c
    label: ちゅうごく
correctOptionId: a
clozeTokens:
  - null
  - じん
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: にほん = ژاپن؛ این واژه ایرانی است.
  c: ちゅうごく = چین؛ این واژه ایرانی است.
production: null
feedback:
  f1Fa: نام کشور ایران است.
  f2HintFa: نام کشور + じん = ملیت.
  f3ExplainFa: イランじん = ایرانی.
assessmentRole: practice
referenceBlockId: blk-nat-card-iranjin
```
- هدف: `voc-iranjin`
- صوت: —
- Hint (F2): نام کشور + じん = ملیت.

### سؤال `ex-fm01-nat-pattern` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-nat-pattern
op: keep
id: ex-fm01-nat-pattern
type: response-select
targetSkill: grammar
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 1
promptFa: اگر نام یک کشور را بدانی، برای گفتن ملیت چه چیزی به آن می‌افزاییم؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん برای خطاب محترمانه به افراد است.
  c: です پایان‌بندی جمله است، نه بخش ساختنِ ملیت.
production: null
feedback:
  f1Fa: به سه ملیتی که دیدی نگاه کن؛ بخش مشترکشان چیست؟
  f2HintFa: بخش مشترک همهٔ این واژه‌ها چیست؟
  f3ExplainFa: 'الگو: نام کشور + じん = ملیت.'
assessmentRole: practice
referenceBlockId: blk-nat-rule
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): بخش مشترک همهٔ این واژه‌ها چیست؟

## بلوک 8 · `blk-nat-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-nat-wrap
kind: wrap-up
id: blk-nat-wrap
titleFa: الگوی ملیت
itemsFa:
  - نام کشور + じん = ملیت. این الگو را در طول فصل برای کشورهای دیگر هم استفاده می‌کنی.
  - 「ملیت» را با «خاستگاه» قاطی نکن؛ خاستگاه را بعداً با 〜から きました یاد می‌گیری.
```
