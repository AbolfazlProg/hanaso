---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-opt-jobs
  type: deepdive
  order: 21
  core: false
  prerequisites:
    - stn-fm01-13-grammar-dewa
  lineRefs:
    - s-first-meeting-01-l8
  objectiveCode: jobs-recognition
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: شغل‌ها (اختیاری)
objectiveFa: چند واژهٔ شغلیِ رایج را فقط برای آشنایی بشناسی.
knowledge:
  taughtHere:
    - jobs-recognition
  cumulativeBeforeCount: 324
  cumulativeCount: 289
---

# ایستگاه ۲۱ — شغل‌ها (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۳′
- هدف: چند واژهٔ شغلیِ رایج را فقط برای آشنایی بشناسی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-13-grammar-dewa`
- خطوط مکالمه: `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `jobs-recognition`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-od2-jobs` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-od2-jobs
kind: example-set
id: blk-od2-jobs
examples:
  - id: od2-ex-1
    role: varied
    ja: がくせい
    reading: gakusee
    fa: دانشجو
    whyFa: یک نمونهٔ رایج برای معرفی خود. (این واژه فقط برای آشنایی در این ایستگاه اختیاری آمده است.)
  - id: od2-ex-2
    role: varied
    ja: エンジニア
    reading: enjinia
    fa: مهندس
    whyFa: یک واژهٔ وام‌گرفته‌شده که با کاتاکانا نوشته می‌شود.
  - id: od2-ex-3
    role: varied
    ja: いしゃ
    reading: isha
    fa: پزشک
    whyFa: یک شغل رایج دیگر.
  - id: od2-ex-4
    role: varied
    ja: かいしゃいん
    reading: kaishain
    fa: کارمند شرکت
    whyFa: واژه‌ای مرکب برای کسی که در شرکت کار می‌کند.
  - id: od2-ex-5
    role: varied
    ja: だいがくの せんせい
    reading: daigaku no sensei
    fa: استاد دانشگاه
    whyFa: این ترکیب را در مکالمه (دربارهٔ علی) دیدی.
    lineRef: s-first-meeting-01-l8
  - id: od2-ex-6
    role: faded
    ja: わたしは ___です。
    reading: watashi wa … desu.
    fa: من ... هستم.
    whyFa: اگر دوست داری، با یکی از همین واژه‌ها یک جملهٔ تمرینی بساز.
    selfExplainFa: 'مثلاً: エンジニアです یا せんせいです.'
```

## بلوک 2 · `blk-od2-drill` — exercise (تمرین)
```yaml blk:blk-od2-drill
kind: exercise
id: blk-od2-drill
exerciseIds:
  - ex-fm01-od2-resp-1
  - ex-fm01-od2-resp-2
  - ex-fm01-od2-prod-1
```

### سؤال `ex-fm01-od2-resp-1` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od2-resp-1
op: keep
id: ex-fm01-od2-resp-1
type: response-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: «エンジニア» یعنی چه؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: پزشک
  - id: b
    label: مهندس
  - id: c
    label: کارمند شرکت
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «پزشک» در این ایستگاه با «いしゃ» آمده است.
  c: «کارمند شرکت» با «かいしゃいん» آمده است.
feedback:
  f1Fa: این واژه شبیه تلفظ انگلیسیِ همان شغل است.
  f2HintFa: به صدای «اِن‌جینیا» فکر کن.
  f3ExplainFa: «エンジニア» یعنی «مهندس».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): به صدای «اِن‌جینیا» فکر کن.

### سؤال `ex-fm01-od2-resp-2` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od2-resp-2
op: keep
id: ex-fm01-od2-resp-2
type: response-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: «かいしゃいん» یعنی چه؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کارمند شرکت
  - id: b
    label: پزشک
  - id: c
    label: استاد دانشگاه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «پزشک» با «いしゃ» آمده است.
  c: «استاد دانشگاه» را در این فصل با «だいがくの せんせい» دیدی.
feedback:
  f1Fa: 'این واژه از دو بخش ساخته شده: «かいしゃ» (شرکت) و «いん» (عضو/کارمند).'
  f2HintFa: 'به معنی بخش اول واژه فکر کن: شرکت.'
  f3ExplainFa: «かいしゃいん» یعنی «کارمند شرکت».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): به معنی بخش اول واژه فکر کن: شرکت.

### سؤال `ex-fm01-od2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od2-prod-1
op: keep
id: ex-fm01-od2-prod-1
type: produce-template
targetSkill: production
targetConcept: jobs-recognition
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: جملهٔ «من مهندس هستم» را بساز.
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
  - id: jb1
    ja: わたしは
  - id: jb2
    ja: エンジニア
  - id: jb3
    ja: です
acceptedChipOrder:
  - jb1
  - jb2
  - jb3
distractorRationaleFa: {}
feedback:
  f1Fa: این همان الگوی آشنای معرفی هویت/شغل است.
  f2HintFa: موضوع + شغل + پایان‌بندی مؤدبانه.
  f3ExplainFa: 'جملهٔ درست: «わたしは エンジニアです».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): موضوع + شغل + پایان‌بندی مؤدبانه.

## بلوک 3 · `blk-od2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od2-wrap
kind: wrap-up
id: blk-od2-wrap
titleFa: جمع‌بندی
itemsFa:
  - 'در این ایستگاه اختیاری چند شغل رایج را برای آشنایی دیدی: がくせい، エンジニア، いしゃ، かいしゃいん، だいがくの せんせい.'
  - 'برای گفتن شغل، همان الگوی ساده را می‌توانی استفاده کنی: わたしは 〜です.'
```
