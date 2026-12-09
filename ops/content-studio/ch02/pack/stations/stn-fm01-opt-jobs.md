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
objectiveFa: ۵ واژهٔ شغل را بشناس تا شغل خودت را بگویی — فقط با انتخاب صریح تو کارت می‌شود
knowledge:
  taughtHere:
    - jobs-recognition
  cumulativeBeforeCount: 324
  cumulativeCount: 289
---

# ایستگاه ۲۱ — شغل‌ها (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۳′
- هدف: ۵ واژهٔ شغل را بشناس تا شغل خودت را بگویی — فقط با انتخاب صریح تو کارت می‌شود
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
    whyFa: わたしは がくせいです = من دانشجوام.
  - id: od2-ex-2
    role: varied
    ja: エンジニア
    reading: enjinia
    fa: مهندس
    whyFa: واژهٔ خارجی با کاتاکانا — از فصل کانا می‌شناسی‌اش!
  - id: od2-ex-3
    role: varied
    ja: いしゃ
    reading: isha
    fa: پزشک
    whyFa: い (پزشکی) + しゃ (کار).
  - id: od2-ex-4
    role: varied
    ja: かいしゃいん
    reading: kaishain
    fa: کارمند شرکت
    whyFa: かいしゃ (شرکت) + いん (عضو).
  - id: od2-ex-5
    role: varied
    ja: だいがくの せんせい
    reading: daigaku no sensee
    fa: استاد دانشگاه
    whyFa: شغل علی — ترکیب با の.
    lineRef: s-first-meeting-01-l8
  - id: od2-ex-6
    role: faded
    ja: わたしは ___です。
    reading: watashi wa … desu.
    fa: من … هستم.
    whyFa: شغل خودت را بگذار!
    selfExplainFa: エンジニアです！ یا がくせいです！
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
  a: پزشک = いしゃ.
  c: کارمند شرکت = かいしゃいん.
feedback:
  f1Fa: واژه‌ای خارجی با کاتاکانا — نام یک شغل فنی.
  f2HintFa: صدای «انجینیر» انگلیسی.
  f3ExplainFa: エンジニア = مهندس.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): صدای «انجینیر» انگلیسی.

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
    label: مدیر کافه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: پزشک = いしゃ.
  c: استاد دانشگاه = だいがくの せんせい — شغلِ علی.
feedback:
  f1Fa: かいしゃ (شرکت) + いん (عضو).
  f2HintFa: واژه‌ای مرکب از «شرکت» و «عضو».
  f3ExplainFa: かいしゃいん = کارمند شرکت.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): واژه‌ای مرکب از «شرکت» و «عضو».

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
promptFa: 'شغل خودت را بگو: «من مهندسم»'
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
distractorRationaleFa: null
feedback:
  f1Fa: 'سه تکه: موضوع + شغل + پایان‌بندی.'
  f2HintFa: مثل معرفی یامادا و علی — همان الگوی آشنا.
  f3ExplainFa: わたしは エンジニアです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): مثل معرفی یامادا و علی — همان الگوی آشنا.

## بلوک 3 · `blk-od2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od2-wrap
kind: wrap-up
id: blk-od2-wrap
titleFa: شغلی برای خودت داری
itemsFa:
  - '۵ واژهٔ شغل: がくせい · エンジニア · いしゃ · かいしゃいん · だいがくの せんせい.'
  - 'الگوی گفتنش همان است: わたしは 〜です.'
```
