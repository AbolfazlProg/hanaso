---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-07-listen
  type: listen
  order: 9
  core: true
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-nationality
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
  objectiveCode: listen-mora-rhythm
  teachesConcepts:
    - listen-mora-rhythm
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: شنیدن کشش واکه‌ها و ضرب‌آهنگ
objectiveFa: موراهای اصلی چند واژهٔ فصل را با دقت بشنو.
knowledge:
  taughtHere:
    - listen-mora-rhythm
  cumulativeBeforeCount: 308
  cumulativeCount: 289
---

# ایستگاه ۹ — شنیدن کشش واکه‌ها و ضرب‌آهنگ

- نوع: `listen` · هسته: بله · زمان: ~۴′
- هدف: موراهای اصلی چند واژهٔ فصل را با دقت بشنو.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-nationality`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `listen-mora-rhythm`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l9-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-l9-dialogue
kind: dialogue-player
id: blk-l9-dialogue
focusLineRefs:
  - s-first-meeting-01-l5
  - s-first-meeting-01-l8
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-l9-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-l9-rule
kind: rule-step
id: blk-l9-rule
role: explain
titleFa: واحد ریتم
bodyFa: در ژاپنی فقط تعداد حروف را نمی‌شماریم؛ ضرب‌آهنگ واژه هم مهم است. یک مورا تقریباً یک واحد ریتمی در گفتار است.
```

## بلوک 3 · `blk-l9-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-l9-examples
kind: example-set
id: blk-l9-examples
examples:
  - id: l9-ex1
    role: anchor
    ja: ちゅうごく
    reading: ちゅ・う・ご・く
    fa: چین — چهار مورا
  - id: l9-ex2
    role: varied
    ja: せんせい
    reading: せ・ん・せ・い
    fa: استاد — چهار مورا
```

## بلوک 4 · `blk-l9-drill` — exercise (تمرین)
```yaml blk:blk-l9-drill
kind: exercise
id: blk-l9-drill
exerciseIds:
  - ex-fm01-l9-sensee
  - ex-fm01-l9-meaning
  - ex-fm01-l9-mora
  - ex-fm01-l9-chuugoku
```

### سؤال `ex-fm01-l9-sensee` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l9-sensee
op: keep
id: ex-fm01-l9-sensee
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-sensee
assessesConcepts:
  - listen-mora-rhythm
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
  b: せんせ دو موراست؛ آخرین واکه جا افتاده.
  c: せんせえ کشش را با «اِ» می‌نویسد؛ در این واژه با «ای» نوشته می‌شود.
production: null
feedback:
  f1Fa: آخرین واکه کشیده بود — شنیده‌شده چهار مورا داشت.
  f2HintFa: واکهٔ پایانی این واژه بلند است و با «ای» نوشته می‌شود.
  f3ExplainFa: せんせい = استاد — با واکهٔ پایانی کشیده.
assessmentRole: practice
referenceBlockId: blk-l9-rule
```
- هدف: `voc-sensee` + `listen-mora-rhythm`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واکهٔ پایانی این واژه بلند است و با «ای» نوشته می‌شود.

### سؤال `ex-fm01-l9-meaning` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-l9-meaning
op: keep
id: ex-fm01-l9-meaning
type: audio-meaning
targetSkill: vocab
targetConcept: voc-sensee
assessesConcepts:
  - listen-mora-rhythm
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
    label: استاد / معلم
  - id: c
    label: پسوند احترام
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دانشگاه = だいがく؛ این واژه شغل است.
  c: さん پسوند خطاب است.
production: null
feedback:
  f1Fa: واژهٔ شنیده‌شده شغل علی است.
  f2HintFa: 'واکهٔ پایانی کشیده است: sensee.'
  f3ExplainFa: せんせい = استاد / معلم.
assessmentRole: practice
referenceBlockId: blk-l9-rule
```
- هدف: `voc-sensee` + `listen-mora-rhythm`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واکهٔ پایانی کشیده است: sensee.

### سؤال `ex-fm01-l9-mora` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-l9-mora
op: keep
id: ex-fm01-l9-mora
type: cloze
targetSkill: listening
targetConcept: listen-mora-rhythm
assessesConcepts:
  - listen-mora-rhythm
lineRef: null
difficulty: 2
promptFa: ちゅうごく چند مورا دارد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چهار مورا
  - id: b
    label: سه مورا
  - id: c
    label: پنج مورا
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سه مورا یعنی یکی از اجزا جا افتاده؛ «اوی» دو موراست.
  c: پنج مورا یکی بیشتر از واقعیت است.
production: null
feedback:
  f1Fa: واکهٔ «اوی» دو مورا می‌شمارد.
  f2HintFa: چیو + او + گو + کو.
  f3ExplainFa: ちゅうごく = ちゅ・う・ご・く — چهار مورا.
assessmentRole: practice
referenceBlockId: blk-l9-rule
```
- هدف: `listen-mora-rhythm`
- صوت: —
- Hint (F2): چیو + او + گو + کو.

### سؤال `ex-fm01-l9-chuugoku` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l9-chuugoku
op: keep
id: ex-fm01-l9-chuugoku
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-chuugokujin
assessesConcepts:
  - listen-mora-rhythm
lineRef: s-first-meeting-01-l5
difficulty: 3
promptFa: 'گوش بده: کدام شکل را شنیدی؟'
promptJa: null
promptJaReading: null
audio:
  unit: word-form
  text: ちゅうごく
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: ちゅうごく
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
  b: ちゅごく واکهٔ کشیدهٔ «او» را جا انداخته — «چیوو» شنیدی.
  c: ちゅうご مورای پایانی «کو» را جا انداخته — شنیده‌شده کامل بود.
production: null
feedback:
  f1Fa: واکهٔ «او» در میانه کشیده بود — «اوی» بلند شنیدی.
  f2HintFa: 'دو مورا در میانه: ちゅ+う — «اوی» بلند.'
  f3ExplainFa: ちゅうごく = chuugoku — طول واکه معنا را عوض می‌کند.
assessmentRole: practice
referenceBlockId: blk-l9-rule
```
- هدف: `voc-chuugokujin` + `listen-mora-rhythm`
- صوت: صوت مستقل فرمِ ちゅうごく (خانوادهٔ voc-chuugokujin)
- Hint (F2): دو مورا در میانه: ちゅ+う — «اوی» بلند.

## بلوک 5 · `blk-l9-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-l9-wrap
kind: wrap-up
id: blk-l9-wrap
titleFa: مورا، نه تعداد حروف
itemsFa:
  - ちゅうごく = ちゅ・う・ご・く — چهار مورا.
  - せんせい = せ・ん・せ・い — چهار مورا؛ واکهٔ پایانی کشیده است.
```
