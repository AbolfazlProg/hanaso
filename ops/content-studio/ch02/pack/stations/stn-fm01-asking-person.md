---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-asking-person
  type: vocab
  order: 13
  core: true
  prerequisites:
    - stn-fm01-05-grammar-qa
    - stn-fm01-10-reconnect
  lineRefs:
    - s-first-meeting-01-l7
  objectiveCode: asking-about-person
  teachesConcepts:
    - asking-about-person
  estMinutes: 3
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-anokata
    - s-fm01-anokata
    - chrk-fm01-anokata-donata
titleFa: پرسیدن دربارهٔ یک شخص
objectiveFa: پرسش محترمانه دربارهٔ هویت یک شخص را بفهم و به‌کار ببر.
knowledge:
  taughtHere:
    - asking-about-person
    - chrk-anokata-donata
    - voc-anokata
  cumulativeBeforeCount: 589
  cumulativeCount: 568
---

# ایستگاه ۱۳ — پرسیدن دربارهٔ یک شخص

- نوع: `vocab` · هسته: بله · زمان: ~۳′
- هدف: پرسش محترمانه دربارهٔ هویت یک شخص را بفهم و به‌کار ببر.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-05-grammar-qa` · `stn-fm01-10-reconnect`
- خطوط مکالمه: `s-first-meeting-01-l7`
- در این ایستگاه تدریس می‌شود: `asking-about-person` · `chrk-anokata-donata` · `voc-anokata`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p13-scene` — scene (کارت صحنه)
```yaml blk:blk-p13-scene
kind: scene
id: blk-p13-scene
titleFa: شخصی که نمی‌شناسی
bodyFa: میکی شخصی را می‌بیند که نمی‌شناسد و مؤدبانه دربارهٔ او می‌پرسد. دو واژه و یک عبارت کافی است.
```

## بلوک 2 · `blk-p13-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-p13-dialogue
kind: dialogue-player
id: blk-p13-dialogue
focusLineRefs:
  - s-first-meeting-01-l7
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-p13-card-anokata` — vocab-card (واژه‌کارت)
```yaml blk:blk-p13-card-anokata
kind: vocab-card
id: blk-p13-card-anokata
wordId: voc-anokata
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-p13-card-donata` — expression-card (کارت عبارت)
```yaml blk:blk-p13-card-donata
kind: expression-card
id: blk-p13-card-donata
expressionId: chrk-anokata-donata
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 5 · `blk-p13-ret-1` — exercise (تمرین)
```yaml blk:blk-p13-ret-1
kind: exercise
id: blk-p13-ret-1
exerciseIds:
  - ex-fm01-p13-anokata
  - ex-fm01-p13-donata
```

### سؤال `ex-fm01-p13-anokata` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-p13-anokata
op: keep
id: ex-fm01-p13-anokata
type: meaning-select
targetSkill: vocab
targetConcept: voc-anokata
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: این عبارت چه معنایی دارد؟
promptJa: あの方
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: آن شخص / آن فرد (محترمانه)
  - id: b
    label: دانشجو
  - id: c
    label: استاد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دانشجو = がくせい؛ این عبارت دربارهٔ شغل نیست.
  c: استاد = せんせい؛ این عبارت اشاره به شخص است.
production: null
feedback:
  f1Fa: این عبارت برای اشارهٔ محترمانه به یک شخص سوم است.
  f2HintFa: نه شغل و نه نقش.
  f3ExplainFa: あの方 = آن شخص / آن فرد، به شکل محترمانه. از این عبارت نمی‌توان جنسیت فرد را تعیین کرد.
assessmentRole: practice
referenceBlockId: blk-p13-card-anokata
```
- هدف: `voc-anokata`
- صوت: —
- Hint (F2): نه شغل و نه نقش.

### سؤال `ex-fm01-p13-donata` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-p13-donata
op: keep
id: ex-fm01-p13-donata
type: meaning-select
targetSkill: vocab
targetConcept: chrk-anokata-donata
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: این واژه چه می‌پرسد؟
promptJa: どなた
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کجا؟
  - id: b
    label: چه کسی؟ (محترمانه)
  - id: c
    label: چه چیزی؟
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: کجا = どこ؛ این واژه دربارهٔ مکان است.
  c: چه چیزی = なに؛ این واژه دربارهٔ شخص است.
production: null
feedback:
  f1Fa: این واژه برای پرسش دربارهٔ هویت یک شخص است.
  f2HintFa: نه مکان و نه شیء.
  f3ExplainFa: どなた = چه کسی؟ — صورت محترمانهٔ پرسش دربارهٔ شخص.
assessmentRole: practice
referenceBlockId: blk-p13-card-donata
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): نه مکان و نه شیء.

## بلوک 6 · `blk-p13-phrase` — rule-card (کارت قاعده)
```yaml blk:blk-p13-phrase
kind: rule-card
id: blk-p13-phrase
patternJa: あの方は どなたですか
titleFa: پرسش مؤدبانه دربارهٔ شخص
bodyFa: 方 در این عبارت، شکل محترمانه‌تری برای اشاره به شخص است. どなた صورت محترمانهٔ «چه کسی؟» است. از این عبارت نمی‌توان جنسیت فرد را تعیین کرد.
```


## بلوک 7 · `blk-p13-ret-2` — exercise (تمرین)
```yaml blk:blk-p13-ret-2
kind: exercise
id: blk-p13-ret-2
exerciseIds:
  - ex-fm01-p13-cloze
  - ex-fm01-p13-aud
  - ex-fm01-p13-response
```

### سؤال `ex-fm01-p13-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p13-cloze
op: keep
id: ex-fm01-p13-cloze
type: cloze
targetSkill: grammar
targetConcept: desu-question
assessesConcepts:
  - desu-question
  - chrk-anokata-donata
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «آن شخص کیست؟»'
promptJa: あのかたは どなた___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: は
  - id: c
    label: ね
correctOptionId: a
clozeTokens:
  - あのかたは どなた
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は نشانهٔ موضوع است، نه پایان‌بندی سؤال.
  c: ね تأیید می‌سازد، نه سؤال.
production: null
feedback:
  f1Fa: برای ساختن سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: همان الگوی سؤال بله/خیر را این‌جا هم استفاده کن.
  f3ExplainFa: あのかたは どなたですか = آن شخص کیست؟
assessmentRole: practice
referenceBlockId: blk-p13-phrase
```
- هدف: `desu-question` + `chrk-anokata-donata`
- صوت: —
- Hint (F2): همان الگوی سؤال بله/خیر را این‌جا هم استفاده کن.

### سؤال `ex-fm01-p13-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-p13-aud
op: keep
id: ex-fm01-p13-aud
type: audio-meaning
targetSkill: listening
targetConcept: chrk-anokata-donata
assessesConcepts:
  - chrk-anokata-donata
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: گوش بده — این جمله چه می‌پرسد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: آن شخص کیست؟
  - id: b
    label: آن شخص چینی است؟
  - id: c
    label: آن شخص استاد است؟
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: چینی بودن با ちゅうごくじんですか پرسیده می‌شود، نه این جمله.
  c: استاد بودن با せんせいですか پرسیده می‌شود.
production: null
feedback:
  f1Fa: به どなた در جمله دقت کن.
  f2HintFa: پرسش دربارهٔ هویت است، نه ملیت یا شغل.
  f3ExplainFa: あのかたは どなたですか = آن شخص کیست؟
assessmentRole: practice
referenceBlockId: blk-p13-phrase
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): پرسش دربارهٔ هویت است، نه ملیت یا شغل.

### سؤال `ex-fm01-p13-response` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p13-response
op: keep
id: ex-fm01-p13-response
type: produce-template
targetSkill: production
targetConcept: chrk-anokata-donata
assessesConcepts:
  - chrk-anokata-donata
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: جملهٔ مؤدبانهٔ «آن شخص کیست؟» را با قطعات بساز.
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
  - id: p1
    ja: あのかた
  - id: p2
    ja: は
  - id: p3
    ja: どなた
  - id: p4
    ja: です
  - id: p5
    ja: か
acceptedChipOrder:
  - p1
  - p2
  - p3
  - p4
  - p5
distractorRationaleFa: null
production: null
feedback:
  f1Fa: شخص محترمانه، نشانهٔ موضوع، واژهٔ پرسش، پایان‌بندی، نشانهٔ پرسش.
  f2HintFa: ترتیب را از شخص محترمانه شروع کن و با نشانهٔ پرسش تمام کن.
  f3ExplainFa: あのかたは どなたですか = آن شخص کیست؟
assessmentRole: practice
referenceBlockId: blk-p13-phrase
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): ترتیب را از شخص محترمانه شروع کن و با نشانهٔ پرسش تمام کن.

## بلوک 8 · `blk-p13-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p13-wrap
kind: wrap-up
id: blk-p13-wrap
titleFa: پرسش دربارهٔ «چه کسی»
itemsFa:
  - あの方 = آن شخص / آن فرد (محترمانه)؛ どなた = چه کسی؟ (محترمانه).
  - 「آن شخص کیست؟» با あのかたは どなたですか پرسیده می‌شود، نه با پرسش ملیت.
```
