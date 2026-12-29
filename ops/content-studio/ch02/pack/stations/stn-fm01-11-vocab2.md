---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-11-vocab2
  type: vocab
  order: 15
  core: true
  prerequisites:
    - stn-fm01-nationality
    - stn-fm01-12-grammar-mo
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: kankokujin-word
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-kankokujin
    - s-fm01-kankokujin
titleFa: واژهٔ «اهل کره»
objectiveFa: واژهٔ ملیت کره‌ای را بشناس و ん را در واژه مشاهده کن.
knowledge:
  taughtHere:
    - kankokujin-word
    - voc-kankokujin
  cumulativeBeforeCount: 593
  cumulativeCount: 567
---

# ایستگاه ۱۵ — واژهٔ «اهل کره»

- نوع: `vocab` · هسته: بله · زمان: ~۳′
- هدف: واژهٔ ملیت کره‌ای را بشناس و ん را در واژه مشاهده کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality` · `stn-fm01-12-grammar-mo`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `kankokujin-word` · `voc-kankokujin`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-v15-scene` — scene (کارت صحنه)
```yaml blk:blk-v15-scene
kind: scene
id: blk-v15-scene
titleFa: کره در مکالمه
bodyFa: کیم خودش را معرفی می‌کند و می‌گوید از کره آمده. این‌جا فقط واژهٔ «کره‌ای» را می‌شناسی؛ صدای ん را بعداً در ایستگاه شنیداری تمرین می‌کنی.
```

## بلوک 2 · `blk-v15-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-v15-dialogue
kind: dialogue-player
id: blk-v15-dialogue
focusLineRefs:
  - s-first-meeting-01-l10
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-v15-card-kankokujin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v15-card-kankokujin
kind: vocab-card
id: blk-v15-card-kankokujin
wordId: voc-kankokujin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-v15-drill-1` — exercise (تمرین)
```yaml blk:blk-v15-drill-1
kind: exercise
id: blk-v15-drill-1
exerciseIds:
  - ex-fm01-v15-aud
  - ex-fm01-v15-meaning
  - ex-fm01-v15-cloze
```

### سؤال `ex-fm01-v15-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v15-aud
op: keep
id: ex-fm01-v15-aud
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: به صدا گوش بده — کدام ملیت را شنیدی؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: کره‌ای
  - id: c
    label: ژاپنی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん؛ این واژه با «کان» آغاز می‌شود.
  c: ژاپنی = にほんじん؛ این واژه با «نی» آغاز نمی‌شود.
production: null
feedback:
  f1Fa: به صدای ん در میانهٔ واژه دقت کن.
  f2HintFa: به تعداد موراها و صدای ん در میانهٔ واژه گوش کن و با خوانش سه ملیتی که یاد گرفتی مقایسه کن.
  f3ExplainFa: かんこくじん = کره‌ای (اهل کره).
assessmentRole: practice
referenceBlockId: blk-v15-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): به تعداد موراها و صدای ん در میانهٔ واژه گوش کن و با خوانش سه ملیتی که یاد گرفتی مقایسه کن.

### سؤال `ex-fm01-v15-meaning` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-v15-meaning
op: keep
id: ex-fm01-v15-meaning
type: meaning-select
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: این واژه چه معنایی دارد؟
promptJa: かんこくじん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چینی / اهل چین
  - id: b
    label: ایرانی / اهل ایران
  - id: c
    label: کره‌ای / اهل کره
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん.
  b: ایرانی = イランじん.
production: null
feedback:
  f1Fa: به بخش かんこく دقت کن.
  f2HintFa: به صدای ん در میانهٔ واژه دقت کن و با خوانش سه ملیتی که یاد گرفتی مقایسه کن.
  f3ExplainFa: かんこくじん = کره‌ای (اهل کره).
assessmentRole: practice
referenceBlockId: blk-v15-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: —
- Hint (F2): به صدای ん در میانهٔ واژه دقت کن و با خوانش سه ملیتی که یاد گرفتی مقایسه کن.

### سؤال `ex-fm01-v15-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-v15-cloze
op: keep
id: ex-fm01-v15-cloze
type: cloze
targetSkill: grammar
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «کره‌ای»'
promptJa: かんこく___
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
clozeTokens:
  - かんこく
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه بخش ملیت.
  c: です پایان جمله است، نه بخش واژه.
production: null
feedback:
  f1Fa: بخش دوم واژهٔ ملیت را انتخاب کن.
  f2HintFa: نام کشور + بخش ملیت.
  f3ExplainFa: かんこくじん = کره‌ای.
assessmentRole: practice
referenceBlockId: blk-v15-card-kankokujin
```
- هدف: `country-pattern` + `voc-kankokujin`
- صوت: —
- Hint (F2): نام کشور + بخش ملیت.

## بلوک 5 · `blk-v15-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-v15-rule
kind: rule-step
id: blk-v15-rule
role: explain
titleFa: بخش‌بندی واژه
bodyFa: かんこく + じん = ملیت. بخش اول کشور است و بخش دوم «اهل».
miniTable:
  headers:
    - かんこく
    - +
    - じん
    - =
  rows:
    - - کره
      - +
      - اهل
      - کره‌ای
  dir: rtl
```

## بلوک 6 · `blk-v15-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-v15-examples
kind: example-set
id: blk-v15-examples
examples:
  - id: v15-ex1
    role: reading
    ja: かんこくじん
    reading: かんこくじん
    fa: کره‌ای — با ん کامل
```

## بلوک 7 · `blk-v15-drill-2` — exercise (تمرین)
```yaml blk:blk-v15-drill-2
kind: exercise
id: blk-v15-drill-2
exerciseIds:
  - ex-fm01-v15-reading
```

### سؤال `ex-fm01-v15-reading` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-v15-reading
op: keep
id: ex-fm01-v15-reading
type: kana-decode
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'این واژه را کانا‌به‌کانا بخوان:'
promptJa: かんこくじん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: kankokujin
  - id: b
    label: kankoku
  - id: c
    label: kokujin
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: kankoku فقط «کره» است، بدون じん.
  c: kokujin دو مورای آغازین و ん را جا انداخته.
production: null
feedback:
  f1Fa: 'واژه را مورا‌به‌مورا بخوان: کان-کو-کو-جین.'
  f2HintFa: 'توجه: ん یک مورای کامل است و く بعدش می‌آید.'
  f3ExplainFa: かんこくじん = kankokujin = کره‌ای.
assessmentRole: practice
referenceBlockId: blk-v15-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: —
- Hint (F2): توجه: ん یک مورای کامل است و く بعدش می‌آید.

## بلوک 8 · `blk-v15-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v15-wrap
kind: wrap-up
id: blk-v15-wrap
titleFa: かんこくじん
itemsFa:
  - かんこくじん = کره‌ای / اهل کره.
  - این واژه را با ちゅうごくじん (چینی) قاطی نکن؛ آغاز و میانهٔ واژه فرق دارد.
```
