---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: optional-practice
station:
  slug: stn-fm01-opt-jobs
  type: deepdive
  order: 28
  core: false
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-kanji-kuni
  lineRefs:
    - s-first-meeting-01-l8
  objectiveCode: jobs-recognition
  teachesConcepts:
    - jobs-recognition
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: شغل‌ها و معرفی نقش (اختیاری)
objectiveFa: چند واژهٔ شغلی را برای شناخت بیشتر ببین.
knowledge:
  taughtHere:
    - jobs-recognition
  cumulativeBeforeCount: 332
  cumulativeCount: 289
---

# ایستگاه ۲۸ — شغل‌ها و معرفی نقش (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۴′
- هدف: چند واژهٔ شغلی را برای شناخت بیشتر ببین.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-kanji-kuni`
- خطوط مکالمه: `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `jobs-recognition`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-od28-scene` — scene (کارت صحنه)
```yaml blk:blk-od28-scene
kind: scene
id: blk-od28-scene
titleFa: چهار نقش شغلی
bodyFa: この واژه‌ها را فقط برای شناخت بیشتر ببین؛ پیش‌نیاز مسیر اصلی نیستند. エンジニア = مهندس، かいしゃいん = کارمند شرکت、がくせい = دانشجو、だいがくの せんせい = استاد دانشگاه.
```

## بلوک 2 · `blk-od28-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-od28-examples
kind: example-set
id: blk-od28-examples
examples:
  - id: od28-ex1
    role: anchor
    ja: エンジニア
    reading: エンジニア
    fa: مهندس
  - id: od28-ex2
    role: varied
    ja: かいしゃいん
    reading: かいしゃいん
    fa: کارمند شرکت
  - id: od28-ex3
    role: varied
    ja: がくせい
    reading: がくせい
    fa: دانشجو
```

## بلوک 3 · `blk-od28-drill` — exercise (تمرین)
```yaml blk:blk-od28-drill
kind: exercise
id: blk-od28-drill
exerciseIds:
  - ex-fm01-od28-engineer
  - ex-fm01-od28-office
  - ex-fm01-od28-gakusee
  - ex-fm01-od28-prod
```

### سؤال `ex-fm01-od28-engineer` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-od28-engineer
op: keep
id: ex-fm01-od28-engineer
type: meaning-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts:
  - jobs-recognition
lineRef: null
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: エンジニア
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مهندس
  - id: b
    label: معلم
  - id: c
    label: دانشجو
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: معلم = せんせい.
  c: دانشجو = がくせい.
production: null
feedback:
  f1Fa: این واژه یک شغل است.
  f2HintFa: این واژه یک شغل فنی است.
  f3ExplainFa: エンジニア = مهندس (واژهٔ خارجی کاتاکانا).
assessmentRole: practice
referenceBlockId: blk-od28-scene
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): این واژه یک شغل فنی است.

### سؤال `ex-fm01-od28-office` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-od28-office
op: keep
id: ex-fm01-od28-office
type: meaning-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts:
  - jobs-recognition
lineRef: null
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: かいしゃいん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دانشجو
  - id: b
    label: کارمند شرکت
  - id: c
    label: استاد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دانشجو = がくせい.
  c: استاد = せんせい.
production: null
feedback:
  f1Fa: این واژه یک شغل است.
  f2HintFa: این واژه یک شغل اداری است.
  f3ExplainFa: かいしゃいん = کارمند شرکت.
assessmentRole: practice
referenceBlockId: blk-od28-scene
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): این واژه یک شغل اداری است.

### سؤال `ex-fm01-od28-gakusee` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-od28-gakusee
op: keep
id: ex-fm01-od28-gakusee
type: meaning-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts:
  - jobs-recognition
lineRef: null
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: がくせい
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مهندس
  - id: b
    label: معلم
  - id: c
    label: دانشجو
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: مهندس = エンジニア.
  b: معلم = せんせい.
production: null
feedback:
  f1Fa: این واژه یک نقش آموزشی است.
  f2HintFa: این واژه برای نقش آموزشی استفاده می‌شود.
  f3ExplainFa: がくせい = دانشجو.
assessmentRole: practice
referenceBlockId: blk-od28-scene
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): این واژه برای نقش آموزشی استفاده می‌شود.

### سؤال `ex-fm01-od28-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od28-prod
op: keep
id: ex-fm01-od28-prod
type: produce-template
targetSkill: production
targetConcept: jobs-recognition
assessesConcepts:
  - jobs-recognition
lineRef: null
difficulty: 2
promptFa: جملهٔ «من مهندسم» را با قطعات بساز.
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
  - id: j1
    ja: わたしは
  - id: j2
    ja: エンジニア
  - id: j3
    ja: です
acceptedChipOrder:
  - j1
  - j2
  - j3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع + شغل + پایان‌بندی.
  f2HintFa: 'سه بخش را به ترتیب بچین: موضوع، شغل، پایان‌بندی.'
  f3ExplainFa: わたしは エンジニアです = من مهندسم.
assessmentRole: practice
referenceBlockId: blk-od28-scene
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین: موضوع، شغل، پایان‌بندی.

## بلوک 4 · `blk-od28-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od28-wrap
kind: wrap-up
id: blk-od28-wrap
titleFa: شغل‌ها
itemsFa:
  - エンジニア = مهندس · かいしゃいん = کارمند شرکت · がくせい = دانشجو.
  - この واژه‌ها پیش‌نیاز مسیر اصلی نیستند.
```
