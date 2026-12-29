---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-origin-words
  type: vocab
  order: 20
  core: true
  prerequisites:
    - stn-fm01-13-grammar-dewa
  lineRefs:
    - s-first-meeting-01-l12
  objectiveCode: origin-pattern
  teachesConcepts:
    - origin-pattern
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-kara
    - s-fm01-kara
    - w-fm01-kimashita
    - s-fm01-kimashita
titleFa: واژه‌های «از» و «آمدن»
objectiveFa: دو جزء الگوی خاستگاه را بشناس.
knowledge:
  taughtHere:
    - origin-pattern
    - voc-kara
    - voc-kimashita
  cumulativeBeforeCount: 601
  cumulativeCount: 568
---

# ایستگاه ۲۰ — واژه‌های «از» و «آمدن»

- نوع: `vocab` · هسته: بله · زمان: ~۳′
- هدف: دو جزء الگوی خاستگاه را بشناس.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-13-grammar-dewa`
- خطوط مکالمه: `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `origin-pattern` · `voc-kara` · `voc-kimashita`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-o20-scene` — scene (کارت صحنه)
```yaml blk:blk-o20-scene
kind: scene
id: blk-o20-scene
titleFa: از کجا آمده‌ای؟
bodyFa: کیم می‌گوید از کره آمده. دو واژهٔ این الگو را جدا ببین؛ بعد در ایستگاه بعدی همهٔ الگو را می‌سازی.
```

## بلوک 2 · `blk-o20-card-kara` — vocab-card (واژه‌کارت)
```yaml blk:blk-o20-card-kara
kind: vocab-card
id: blk-o20-card-kara
wordId: voc-kara
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 3 · `blk-o20-card-kimashita` — vocab-card (واژه‌کارت)
```yaml blk:blk-o20-card-kimashita
kind: vocab-card
id: blk-o20-card-kimashita
wordId: voc-kimashita
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-o20-ret-1` — exercise (تمرین)
```yaml blk:blk-o20-ret-1
kind: exercise
id: blk-o20-ret-1
exerciseIds:
  - ex-fm01-o20-kara
  - ex-fm01-o20-kimashita
```

### سؤال `ex-fm01-o20-kara` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-o20-kara
op: keep
id: ex-fm01-o20-kara
type: meaning-select
targetSkill: vocab
targetConcept: voc-kara
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: این واژه چه معنایی دارد؟
promptJa: 〜から
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: از (برای بیان مبدأ)
  - id: b
    label: به (برای بیان مقصد)
  - id: c
    label: در (برای بیان مکان)
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: به = へ؛ برای مقصد است.
  c: در = で؛ برای مکان انجام کار است.
production: null
feedback:
  f1Fa: این واژه بعد از مکان می‌آید و مبدأ را نشان می‌دهد.
  f2HintFa: برای «از کره آمدم» از این واژه استفاده می‌شود.
  f3ExplainFa: 'から = از (مبدأ)؛ بعد از مکان می‌نشیند: かんこくから = از کره.'
assessmentRole: practice
referenceBlockId: blk-o20-card-kara
```
- هدف: `voc-kara`
- صوت: —
- Hint (F2): برای «از کره آمدم» از این واژه استفاده می‌شود.

### سؤال `ex-fm01-o20-kimashita` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-o20-kimashita
op: keep
id: ex-fm01-o20-kimashita
type: meaning-select
targetSkill: vocab
targetConcept: voc-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: این واژه چه معنایی دارد؟
promptJa: きました
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: رفتم / رفت
  - id: b
    label: آمدم / آمد
  - id: c
    label: ایستادم / ایستاد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: رفت = いきました؛ این واژه آمدن است.
  c: ایستاد = とまりました؛ ربطی به این الگو ندارد.
production: null
feedback:
  f1Fa: این واژه شکل مؤدبانهٔ گذشتهٔ فعل آمدن است.
  f2HintFa: برای «از جایی آمده‌ام» استفاده می‌شود.
  f3ExplainFa: きました = آمدم / آمد (گذشتهٔ مؤدبانهٔ آمدن). در این فصل فقط در الگوی 〜から きました.
assessmentRole: practice
referenceBlockId: blk-o20-card-kimashita
```
- هدف: `voc-kimashita`
- صوت: —
- Hint (F2): برای «از جایی آمده‌ام» استفاده می‌شود.

## بلوک 5 · `blk-o20-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-o20-rule
kind: rule-step
id: blk-o20-rule
role: explain
titleFa: الگوی خاستگاه
bodyFa: から بعد از مکان می‌آید و きました شکل مؤدبانهٔ گذشتهٔ آمدن است.
miniTable:
  headers:
    - مکان
    - از
    - آمدم
  rows:
    - - かんこく
      - から
      - きました
  dir: rtl
```

## بلوک 6 · `blk-o20-ret-2` — exercise (تمرین)
```yaml blk:blk-o20-ret-2
kind: exercise
id: blk-o20-ret-2
exerciseIds:
  - ex-fm01-o20-aud-kara
  - ex-fm01-o20-aud-kimashita
  - ex-fm01-o20-cloze
```

### سؤال `ex-fm01-o20-aud-kara` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-o20-aud-kara
op: keep
id: ex-fm01-o20-aud-kara
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kara
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه کار می‌کند؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kara
audioLineRef: null
options:
  - id: a
    label: مبدأ را نشان می‌دهد
  - id: b
    label: مقصد را نشان می‌دهد
  - id: c
    label: زمان را نشان می‌دهد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: مقصد = へ.
  c: زمان = に؛ این واژه مبدأ است.
production: null
feedback:
  f1Fa: این واژه بعد از مکان می‌آید.
  f2HintFa: برای «از کجا آمدن» استفاده می‌شود.
  f3ExplainFa: から = از؛ مبدأ حرکت یا آمدن را نشان می‌دهد.
assessmentRole: practice
referenceBlockId: blk-o20-card-kara
```
- هدف: `voc-kara`
- صوت: صوت مستقل واژه (voc-kara)
- Hint (F2): برای «از کجا آمدن» استفاده می‌شود.

### سؤال `ex-fm01-o20-aud-kimashita` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-o20-aud-kimashita
op: keep
id: ex-fm01-o20-aud-kimashita
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kimashita
audioLineRef: null
options:
  - id: a
    label: رفتم / رفت
  - id: b
    label: آمدم / آمد
  - id: c
    label: نوشتم / نوشت
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: رفت = いきました؛ این واژه آمدن است.
  c: نوشت = かきました؛ ربطی به این الگو ندارد.
production: null
feedback:
  f1Fa: این واژه شکل گذشتهٔ فعل آمدن است.
  f2HintFa: برای آمدن از جایی استفاده می‌شود.
  f3ExplainFa: きました = آمدم / آمد.
assessmentRole: practice
referenceBlockId: blk-o20-card-kimashita
```
- هدف: `voc-kimashita`
- صوت: صوت مستقل واژه (voc-kimashita)
- Hint (F2): برای آمدن از جایی استفاده می‌شود.

### سؤال `ex-fm01-o20-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-o20-cloze
op: keep
id: ex-fm01-o20-cloze
type: cloze
targetSkill: grammar
targetConcept: origin-pattern
assessesConcepts:
  - origin-pattern
  - voc-kara
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'جای خالی را پر کن: «از کره آمدم»'
promptJa: かんこく___ きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: から
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - かんこく
  - null
  - ' きました。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه نشانهٔ مبدأ.
  c: です پایان جمله است، نه نشانهٔ مبدأ.
production: null
feedback:
  f1Fa: بعد از مکان، نشانهٔ مبدأ می‌آید.
  f2HintFa: برای «از کره» از نشانهٔ مبدأ استفاده کن.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-o20-rule
```
- هدف: `origin-pattern` + `voc-kara`
- صوت: —
- Hint (F2): برای «از کره» از نشانهٔ مبدأ استفاده کن.

## بلوک 7 · `blk-o20-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-o20-wrap
kind: wrap-up
id: blk-o20-wrap
titleFa: دو جزء، یک الگو
itemsFa:
  - から = از (مبدأ)؛ きました = آمدم / آمد.
  - این دو را با じん (ملیت) قاطی نکن؛ خاستگاه با から きました گفته می‌شود.
```
