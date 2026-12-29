---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-15-listen
  type: listen
  order: 19
  core: true
  prerequisites:
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: listen-mora-n
  teachesConcepts:
    - listen-mora-n
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: شنیدن و نگه‌داشتن صدای ん
objectiveFa: صدای ん را به‌عنوان یک واحد ریتمی کامل تشخیص بده.
knowledge:
  taughtHere:
    - listen-mora-n
  cumulativeBeforeCount: 600
  cumulativeCount: 566
---

# ایستگاه ۱۹ — شنیدن و نگه‌داشتن صدای ん

- نوع: `listen` · هسته: بله · زمان: ~۳′
- هدف: صدای ん را به‌عنوان یک واحد ریتمی کامل تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `listen-mora-n`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l19-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-l19-dialogue
kind: dialogue-player
id: blk-l19-dialogue
focusLineRefs:
  - s-first-meeting-01-l10
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-l19-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-l19-rule
kind: rule-step
id: blk-l19-rule
role: explain
titleFa: مورای خیشومی
bodyFa: ん یک مورا دارد؛ در گفتار نباید آن را بی‌دلیل حذف کنی. فعلاً روی شنیدن و حفظ‌کردن همین واحد تمرکز کن.
```

## بلوک 3 · `blk-l19-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-l19-examples
kind: example-set
id: blk-l19-examples
examples:
  - id: l19-ex1
    role: anchor
    ja: かんこく
    reading: か・ん・こ・く
    fa: کره — چهار مورا
  - id: l19-ex2
    role: varied
    ja: かんこくじん
    reading: か・ん・こ・く・じ・ん
    fa: کره‌ای — شش مورا
```

## بلوک 4 · `blk-l19-drill` — exercise (تمرین)
```yaml blk:blk-l19-drill
kind: exercise
id: blk-l19-drill
exerciseIds:
  - ex-fm01-l19-engage
  - ex-fm01-l19-cloze
  - ex-fm01-l19-meaning
  - ex-fm01-l19-mp
```

### سؤال `ex-fm01-l19-engage` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l19-engage
op: keep
id: ex-fm01-l19-engage
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-mora-n
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'گوش بده: واژهٔ «کره» را با کدام شکل شنیدی؟'
promptJa: null
promptJaReading: null
audio:
  unit: word-form
  text: かんこく
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: かんこく
  - id: b
    label: かこく
  - id: c
    label: かここ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: かこく مورای خیشومی ん را جا انداخته — «کاکوک» باقی می‌ماند.
  c: かここ مورای پایانی く را جا انداخته — شنیده‌شده کامل بود.
production: null
feedback:
  f1Fa: شنیده‌شده چهار مورا داشت — یکی از آن‌ها صدای خیشومی بود.
  f2HintFa: مورای ん را در میانهٔ واژه بشنو.
  f3ExplainFa: かんこく = kankoku = کره — با مورای خیشومی ん.
assessmentRole: practice
referenceBlockId: blk-l19-rule
```
- هدف: `voc-kankokujin` + `listen-mora-n`
- صوت: صوت مستقل فرمِ かんこく (خانوادهٔ voc-kankokujin)
- Hint (F2): مورای ん را در میانهٔ واژه بشنو.

### سؤال `ex-fm01-l19-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-l19-cloze
op: keep
id: ex-fm01-l19-cloze
type: cloze
targetSkill: listening
targetConcept: listen-mora-n
assessesConcepts:
  - listen-mora-n
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: کدام شکل، واژهٔ کامل «کره» است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かんこく
  - id: b
    label: かこく
  - id: c
    label: かここ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: かこく مورای ん را حذف کرده.
  c: かここ مورای پایانی く را حذف کرده.
production: null
feedback:
  f1Fa: واژه چهار مورا دارد و مورای ん در میانه است.
  f2HintFa: شکل ناقصی که ん را حذف کرده انتخاب نکن.
  f3ExplainFa: かんこく = کره — با مورای خیشومی ん.
assessmentRole: practice
referenceBlockId: blk-l19-rule
```
- هدف: `listen-mora-n`
- صوت: —
- Hint (F2): شکل ناقصی که ん را حذف کرده انتخاب نکن.

### سؤال `ex-fm01-l19-meaning` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-l19-meaning
op: keep
id: ex-fm01-l19-meaning
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-mora-n
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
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
    label: ژاپنی
  - id: c
    label: کره‌ای
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん.
  b: ژاپنی = にほんじん.
production: null
feedback:
  f1Fa: به ん در میانهٔ واژه دقت کن.
  f2HintFa: به صدای ん در میانهٔ واژه دقت کن و با خوانش سه ملیتی که یاد گرفتی مقایسه کن.
  f3ExplainFa: かんこくじん = کره‌ای.
assessmentRole: practice
referenceBlockId: blk-l19-rule
```
- هدف: `voc-kankokujin` + `listen-mora-n`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): به صدای ん در میانهٔ واژه دقت کن و با خوانش سه ملیتی که یاد گرفتی مقایسه کن.

### سؤال `ex-fm01-l19-mp` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l19-mp
op: keep
id: ex-fm01-l19-mp
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-mora-n
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: 'گوش بده: کدام ملیت را شنیدی؟ (تفاوت ん خیشومی)'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: かここじん
  - id: b
    label: かんこくじん
  - id: c
    label: かんこじん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: かここじん مورای خیشومی ん را جا انداخته — «کاکوجین» باقی می‌ماند.
  c: かんこじん مورای く را جا انداخته — شنیده‌شده کامل بود.
production: null
feedback:
  f1Fa: شنیده‌شده شش مورا داشت — مورای خیشومی وسطش کامل ادا شد.
  f2HintFa: یک مورای خیشومی در میانه هست.
  f3ExplainFa: かんこくじん = kankokujin — بدون ん واژهٔ دیگری می‌شود.
assessmentRole: practice
referenceBlockId: blk-l19-rule
```
- هدف: `voc-kankokujin` + `listen-mora-n`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): یک مورای خیشومی در میانه هست.

## بلوک 5 · `blk-l19-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-l19-wrap
kind: wrap-up
id: blk-l19-wrap
titleFa: ん را کامل بشنو
itemsFa:
  - かんこく = か・ん・こ・く — چهار مورا؛ ん یک مورای کامل است.
  - حذف ん در این واژه، معنی را عوض می‌کند.
```
