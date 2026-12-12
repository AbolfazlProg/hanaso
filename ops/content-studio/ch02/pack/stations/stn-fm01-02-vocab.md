---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-02-vocab
  type: vocab
  order: 2
  core: true
  prerequisites:
    - stn-fm01-01-anchor
  lineRefs:
    - s-first-meeting-01-l1
    - s-first-meeting-01-l3
    - s-first-meeting-01-l8
  objectiveCode: identity-vocab-core
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-watashi
    - s-fm01-watashi
    - w-fm01-san
    - s-fm01-san
    - w-fm01-daigaku
    - s-fm01-daigaku
    - w-fm01-sensee
    - s-fm01-sensee
titleFa: واژه‌های معرفی و نقش افراد
objectiveFa: به خودت اشاره کن، فردی را محترمانه خطاب کن و دو نقش آشنا را تشخیص بده.
knowledge:
  taughtHere:
    - identity-vocab-core
    - voc-daigaku
    - voc-san
    - voc-sensee
    - voc-watashi
  cumulativeBeforeCount: 289
  cumulativeCount: 293
---

# ایستگاه ۲ — واژه‌های معرفی و نقش افراد

- نوع: `vocab` · هسته: بله · زمان: ~۴′
- هدف: به خودت اشاره کن، فردی را محترمانه خطاب کن و دو نقش آشنا را تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-01-anchor`
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l3` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `identity-vocab-core` · `voc-daigaku` · `voc-san` · `voc-sensee` · `voc-watashi`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-v2-card-watashi` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-watashi
kind: vocab-card
id: blk-v2-card-watashi
wordId: voc-watashi
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 2 · `blk-v2-card-san` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-san
kind: vocab-card
id: blk-v2-card-san
wordId: voc-san
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 3 · `blk-v2-ret-1` — exercise (تمرین)
```yaml blk:blk-v2-ret-1
kind: exercise
id: blk-v2-ret-1
exerciseIds:
  - ex-fm01-v2-aud-watashi
  - ex-fm01-v2-san-use
```

### سؤال `ex-fm01-v2-aud-watashi` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v2-aud-watashi
op: keep
id: ex-fm01-v2-aud-watashi
type: audio-meaning
targetSkill: vocab
targetConcept: voc-watashi
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-watashi
audioLineRef: null
options:
  - id: a
    label: شما / تو
  - id: b
    label: آن شخص
  - id: c
    label: من
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شما / تو» مخاطب را خطاب می‌کند؛ این واژه اول‌شخص است.
  b: «آن شخص» یعنی あのかた — شخص سوم، نه خودِ گوینده.
production: null
feedback:
  f1Fa: واژهٔ شنیده‌شده دربارهٔ خودِ گوینده است، نه طرف مقابل.
  f2HintFa: ضمیر اول‌شخص ژاپنی را از صدا تشخیص بده.
  f3ExplainFa: わたし = من. وقتی کسی دربارهٔ خودش حرف می‌زند، از わたし استفاده می‌کند.
assessmentRole: practice
referenceBlockId: blk-v2-card-watashi
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): ضمیر اول‌شخص ژاپنی را از صدا تشخیص بده.

### سؤال `ex-fm01-v2-san-use` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-v2-san-use
op: keep
id: ex-fm01-v2-san-use
type: response-select
targetSkill: vocab
targetConcept: voc-san
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: برای خطاب محترمانه به سورا، کدام شکل مناسب است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ソラさん
  - id: b
    label: わたしソラ
  - id: c
    label: ソラじん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: わたし «من» است و قبل از نام نمی‌آید؛ این ترکیب معنی ندارد.
  c: じん برای ملیت است، نه خطاب محترمانه به یک نفر.
production: null
feedback:
  f1Fa: پسند محترمانه بعد از نام طرف مقابل می‌آید.
  f2HintFa: さん را بعد از نام بگذار، نه قبل از آن و نه به‌جای ملیت.
  f3ExplainFa: ソラさん = «سورا» با پسوند محترمانهٔ さん. این پسوند به‌تنهایی جنسیت فرد را مشخص نمی‌کند.
assessmentRole: practice
referenceBlockId: blk-v2-card-san
```
- هدف: `voc-san`
- صوت: —
- Hint (F2): さん را بعد از نام بگذار، نه قبل از آن و نه به‌جای ملیت.

## بلوک 4 · `blk-v2-card-daigaku` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-daigaku
kind: vocab-card
id: blk-v2-card-daigaku
wordId: voc-daigaku
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 5 · `blk-v2-card-sensee` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-sensee
kind: vocab-card
id: blk-v2-card-sensee
wordId: voc-sensee
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 6 · `blk-v2-ret-2` — exercise (تمرین)
```yaml blk:blk-v2-ret-2
kind: exercise
id: blk-v2-ret-2
exerciseIds:
  - ex-fm01-v2-daigaku-meaning
  - ex-fm01-v2-sensee-cloze
  - ex-fm01-v2-sensee-aud
```

### سؤال `ex-fm01-v2-daigaku-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-v2-daigaku-meaning
op: keep
id: ex-fm01-v2-daigaku-meaning
type: cloze
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «استاد دانشگاه»'
promptJa: ___の せんせい
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: だいがく
  - id: b
    label: せんせい
  - id: c
    label: さん
correctOptionId: a
clozeTokens:
  - null
  - の せんせい
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: せんせい شغل است، نه مکان.
  c: さん پسوند خطاب است، نه مکان.
production: null
feedback:
  f1Fa: بخش اول ترکیب، مکان کارِ علی است.
  f2HintFa: واژهٔ اول ترکیب، همان مکان کارِ علی است؛ به دو بخش ترکیب دقت کن.
  f3ExplainFa: だいがく = دانشگاه.
assessmentRole: practice
referenceBlockId: blk-v2-card-daigaku
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): واژهٔ اول ترکیب، همان مکان کارِ علی است؛ به دو بخش ترکیب دقت کن.

### سؤال `ex-fm01-v2-sensee-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-v2-sensee-cloze
op: keep
id: ex-fm01-v2-sensee-cloze
type: cloze
targetSkill: vocab
targetConcept: voc-sensee
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «استاد دانشگاه»'
promptJa: だいがくの___
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: せんせい
  - id: b
    label: だいがく
  - id: c
    label: さん
correctOptionId: a
clozeTokens:
  - だいがくの
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: だいがく «دانشگاه» است؛ تکرارش معنی «استاد» را نمی‌دهد.
  c: さん پسوند خطاب است، نه شغل.
production: null
feedback:
  f1Fa: کلمهٔ دوم ترکیب، شغلِ علی است.
  f2HintFa: شغلِ علی در همین خط — به بخش دوم ترکیب دقت کن.
  f3ExplainFa: だいがくの せんせい = استاد دانشگاه. の این‌جا دو اسم را به هم می‌چسباند.
assessmentRole: practice
referenceBlockId: blk-v2-card-sensee
```
- هدف: `voc-sensee`
- صوت: —
- Hint (F2): شغلِ علی در همین خط — به بخش دوم ترکیب دقت کن.

### سؤال `ex-fm01-v2-sensee-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v2-sensee-aud
op: keep
id: ex-fm01-v2-sensee-aud
type: audio-meaning
targetSkill: vocab
targetConcept: voc-sensee
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-sensee
audioLineRef: null
options:
  - id: a
    label: دانشگاه
  - id: b
    label: پسوند احترام
  - id: c
    label: استاد / معلم
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دانشگاه = だいがく؛ این واژه شغل است.
  b: さん پسوند خطاب است و به‌تنهایی معنی شغل ندارد.
production: null
feedback:
  f1Fa: واژهٔ شنیده‌شده شغل علی است.
  f2HintFa: 'واکهٔ پایانی کشیده است: sensee.'
  f3ExplainFa: せんせい = استاد / معلم.
assessmentRole: practice
referenceBlockId: blk-v2-card-sensee
```
- هدف: `voc-sensee`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واکهٔ پایانی کشیده است: sensee.

## بلوک 7 · `blk-v2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v2-wrap
kind: wrap-up
id: blk-v2-wrap
titleFa: چهار واژه برای معرفی
itemsFa:
  - わたし = من · 〜さん = پسوند محترمانهٔ نام · だいがく = دانشگاه · せんせい = استاد
  - さん بعد از نام طرف مقابل می‌آید؛ برای نام خودت از さん استفاده نمی‌کنیم.
  - «大学の先生» را در این مرحله یک ترکیب آماده با معنی «استاد دانشگاه» بدان؛ の هدف این ایستگاه نیست.
```
