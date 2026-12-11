---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-07-listen
  type: listen
  order: 7
  core: true
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-05-grammar-qa
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l6
    - s-first-meeting-01-l7
    - s-first-meeting-01-l8
  objectiveCode: listen-vowel-length
  teachesConcepts:
    - listen-final-intonation
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: گوشِ اول — صداهای کشیده و آهنگ جمله
objectiveFa: 'بدون متن دنبال کن: جیست، چه‌کسی، و تفاوت‌های صدایی'
knowledge:
  taughtHere:
    - listen-vowel-length
  cumulativeBeforeCount: 309
  cumulativeCount: 289
---

# ایستگاه ۷ — گوشِ اول — صداهای کشیده و آهنگ جمله

- نوع: `listen` · هسته: بله · زمان: ~۴′
- هدف: بدون متن دنبال کن: جیست، چه‌کسی، و تفاوت‌های صدایی
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-05-grammar-qa`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `listen-vowel-length`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l1-task` — listening-task (تکلیف شنیداری)
```yaml blk:blk-l1-task
kind: listening-task
id: blk-l1-task
taskId: listen-1
titleFa: گوشِ فعال
bodyFa: 'در این درس فقط با گوش کار می‌کنی: اول تفاوتِ صداهای کشیده و کوتاه را می‌آموزی، بعد بدون دیدن متن، با صدا پاسخ می‌دهی. دکمهٔ پخش هر پرسش، همان چیزی را که باید بشنوی پخش می‌کند.'
```

## بلوک 2 · `blk-l1-vl-rule` — rule-card (کارت قاعده)
```yaml blk:blk-l1-vl-rule
kind: rule-card
id: blk-l1-vl-rule
patternJa: せんせい ↔ せんせ
titleFa: صدای کشیده — بلند یا کوتاه
bodyFa: 'در ژاپنی طول واکه معنا را عوض می‌کند. せんせい (استاد) چهار موراست و واکهٔ پایانی‌اش کشیده است؛ کوتاهش کنی (せんせ) واژه نابود می‌شود. همین‌طور ちゅうごく (چین): «اوی» وسط واژه کشیده است — ちゅごく نادرست است.'
structureTable:
  headers:
    - درست (کشیده)
    - نادرست (کوتاه)
    - شنیدن
  rows:
    - - せんせい — سِنسِی (استاد)، ۴ مورا
      - せんせ — واژه نیست
      - سِ…ن…سِی — آخر کشیده
    - - ちゅうごく — چیووگوکو (چین)
      - ちゅごく — واژه نیست
      - چِیوْ…گو…کو — وسط کشیده
listenWords:
  - せんせい
  - ちゅうごく
listenNoteFa: صدای شکل‌های درست پخش می‌شود؛ شکل‌های نادرست واژه نیستند و صدای ثبت‌شده ندارند.
persianBridgeFa: 'مثل فارسی: «آب» با آی بلند — کوتاهش کنی «اب» می‌شود، بی‌معنا.'
```

جدول ساختار (dir=rtl):

| درست (کشیده) | نادرست (کوتاه) | شنیدن |
| --- | --- | --- |
| せんせい — سِنسِی (استاد)، ۴ مورا | せんせ — واژه نیست | سِ…ن…سِی — آخر کشیده |
| ちゅうごく — چیووگوکو (چین) | ちゅごく — واژه نیست | چِیوْ…گو…کو — وسط کشیده |


## بلوک 3 · `blk-l1-engage-1` — exercise (تمرین)
```yaml blk:blk-l1-engage-1
kind: exercise
id: blk-l1-engage-1
exerciseIds:
  - ex-fm01-l1-engage-1
```

### سؤال `ex-fm01-l1-engage-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l1-engage-1
op: keep
id: ex-fm01-l1-engage-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-sensee
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'گوش بده: واژهٔ «استاد» را با کدام شکل شنیدی؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-sensee
audioLineRef: null
options:
  - id: a
    label: せんせい
  - id: b
    label: せんせ
  - id: c
    label: せんせえ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: せんせ دو موراست — «سِنسِ» واژهٔ ژاپنی نیست؛ آخرین واکه جا افتاده.
  c: せんせえ کشش را با «اِ» می‌نویسد — در این واژه کشش با «ی» نوشته می‌شود (え+い).
feedback:
  f1Fa: آخرین واکه کشیده بود — شنیده‌شده چهار مورا داشت.
  f2HintFa: 'قاعدهٔ همین درس: واکهٔ پایانی این واژه بلند است و با «ای» نوشته می‌شود.'
  f3ExplainFa: せんせい (sensee) = استاد — با واکهٔ پایانی کشیده.
assessmentRole: practice
referenceBlockId: blk-l1-vl-rule
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): قاعدهٔ همین درس: واکهٔ پایانی این واژه بلند است و با «ای» نوشته می‌شود.

## بلوک 4 · `blk-l1-drill-1` — exercise (تمرین)
```yaml blk:blk-l1-drill-1
kind: exercise
id: blk-l1-drill-1
exerciseIds:
  - ex-fm01-l1-who-1
  - ex-fm01-l1-gist-1
```

### سؤال `ex-fm01-l1-who-1` — speaker-identify (چه کسی گفت (صوت)) · d۱ · practice
```yaml ex:ex-fm01-l1-who-1
op: keep
id: ex-fm01-l1-who-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - voc-chuugokujin
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: این جمله («بله، من چینی‌ام») را چه کسی می‌گوید؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l6
options:
  - id: a
    label: یامادا
  - id: b
    label: میکی
  - id: c
    label: سورا
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: یامادا خودش را ژاپنی معرفی کرده — «من چینی‌ام» از او نیست.
  b: میکی خودش سؤال می‌پرسد — این جمله پاسخِ «بله» است.
feedback:
  f1Fa: جمله دربارهٔ خودِ گوینده است — کسی که چینی است.
  f2HintFa: یامادا ژاپنی است؛ پس «من چینی‌ام» از او نیست.
  f3ExplainFa: 'سورا: はい、わたしは ちゅうごくじんです.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `voc-chuugokujin`
- صوت: —
- Hint (F2): یامادا ژاپنی است؛ پس «من چینی‌ام» از او نیست.

### سؤال `ex-fm01-l1-gist-1` — gist-select (جست مکالمه) · d۲ · practice
```yaml ex:ex-fm01-l1-gist-1
op: keep
id: ex-fm01-l1-gist-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-desu-identity
  - voc-nihonjin
  - voc-chuugokujin
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: 'گوش بده (خط ۳): یامادا چه می‌کند؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l3
options:
  - id: a
    label: خودش را معرفی می‌کند
  - id: b
    label: سفارش قهوه می‌دهد
  - id: c
    label: از میکی دربارهٔ علی می‌پرسد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سفارش قهوه در این مکالمه نیست — آغاز مکالمه آیینِ آشنایی است.
  c: پرسش دربارهٔ علی بعداً مطرح می‌شود — این خط، معرفیِ خودِ گوینده است.
feedback:
  f1Fa: 'کل آنچه شنیدی یک معرفی کامل است: نام + ملیت + یوروشیکو.'
  f2HintFa: کلمهٔ はじめまして را که شنیدی، یعنی آغاز آشنایی.
  f3ExplainFa: 'معرفی کامل یامادا: はじめまして、やまだです…'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-desu-identity` · `voc-nihonjin` · `voc-chuugokujin`
- صوت: —
- Hint (F2): کلمهٔ はじめまして را که شنیدی، یعنی آغاز آشنایی.

## بلوک 5 · `blk-l1-drill-2` — exercise (تمرین)
```yaml blk:blk-l1-drill-2
kind: exercise
id: blk-l1-drill-2
exerciseIds:
  - ex-fm01-l1-mp-1
  - ex-fm01-l1-mp-2
```

### سؤال `ex-fm01-l1-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l1-mp-1
op: keep
id: ex-fm01-l1-mp-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-daigaku
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l8
difficulty: 3
promptFa: 'گوش بده: واژهٔ «دانشگاه» را با کدام شکل شنیدی؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-daigaku
audioLineRef: null
options:
  - id: a
    label: だいがく (دانشگاه)
  - id: b
    label: だがく
  - id: c
    label: だいが
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: だがく کششِ «آای» آغازین را جا انداخته — شنیده‌شده با واکهٔ بلند شروع شد.
  c: だいが مورای پایانی «کو» را جا انداخته — شنیده‌شده کامل بود.
feedback:
  f1Fa: واکهٔ آغازین کشیده بود — «آای» بلند شنیدی.
  f2HintFa: 'دو مورا در آغاز: だ+い — واکهٔ اول بلند است.'
  f3ExplainFa: だいがく = daigaku = دانشگاه — با «آای» کشیده در آغاز.
assessmentRole: practice
referenceBlockId: blk-l1-vl-rule
```
- هدف: `voc-daigaku` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-daigaku)
- Hint (F2): دو مورا در آغاز: だ+い — واکهٔ اول بلند است.

### سؤال `ex-fm01-l1-mp-2` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l1-mp-2
op: keep
id: ex-fm01-l1-mp-2
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-chuugokujin
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l5
difficulty: 3
promptFa: 'گوش بده: کدام ملیت؟'
promptJa: null
promptJaReading: null
audio:
  unit: word-form
  text: ちゅうごく
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: ちゅうごく (چین)
  - id: b
    label: ちゅごく
  - id: c
    label: ちゅうご
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ちゅごく واکهٔ کشیدهٔ «او» را جا انداخته — شنیده‌شده «چیوو» داشت.
  c: ちゅうご مورای پایانی «کو» را جا انداخته — شنیده‌شده کامل بود.
feedback:
  f1Fa: واکهٔ «او» در میانه کشیده بود — «اوی» بلند شنیدی.
  f2HintFa: 'دو مورا در میانه: ちゅ+う — «اوی» بلند.'
  f3ExplainFa: ちゅうごく = chuugoku — طول واکه معنا را عوض می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin` + `listen-vowel-length`
- صوت: صوت مستقل فرمِ ちゅうごく (خانوادهٔ voc-chuugokujin)
- Hint (F2): دو مورا در میانه: ちゅ+う — «اوی» بلند.
