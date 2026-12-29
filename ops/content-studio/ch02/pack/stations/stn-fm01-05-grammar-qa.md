---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-05-grammar-qa
  type: grammar
  order: 7
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
    - stn-fm01-06-expression
  lineRefs:
    - s-first-meeting-01-l7
  objectiveCode: desu-question
  teachesConcepts:
    - desu-question
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-desu-qa
    - chrk-fm01-hai
titleFa: سؤال بله/خیر با ですか
objectiveFa: یک جملهٔ خبری ساده را به سؤال بله/خیر تبدیل کن.
knowledge:
  taughtHere:
    - chrk-hai
    - desu-question
    - gr-desu-qa
  cumulativeBeforeCount: 581
  cumulativeCount: 568
---

# ایستگاه ۷ — سؤال بله/خیر با ですか

- نوع: `grammar` · هسته: بله · زمان: ~۴′
- هدف: یک جملهٔ خبری ساده را به سؤال بله/خیر تبدیل کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu` · `stn-fm01-06-expression`
- خطوط مکالمه: `s-first-meeting-01-l7`
- در این ایستگاه تدریس می‌شود: `chrk-hai` · `desu-question` · `gr-desu-qa`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g7-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g7-dialogue
kind: dialogue-player
id: blk-g7-dialogue
focusLineRefs:
  - s-first-meeting-01-l7
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g7-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g7-rule
kind: rule-card
id: blk-g7-rule
patternJa: A は B ですか
titleFa: از خبر به سؤال
bodyFa: برای ساختن سؤال مؤدبانه در این الگو، か را بعد از です می‌آوریم. ساختار جمله و بافت، معیار تشخیص سؤال است؛ فقط به آهنگ صدا تکیه نکن.
structureTable:
  headers:
    - خبر
    - بعد
    - سؤال
  rows:
    - - ちゅうごくじんです
      - + か
      - ちゅうごくじんですか
  dir: rtl
```

جدول ساختار (dir=rtl):

| خبر | بعد | سؤال |
| --- | --- | --- |
| ちゅうごくじんです | + か | ちゅうごくじんですか |


## بلوک 3 · `blk-g7-drill` — exercise (تمرین)
```yaml blk:blk-g7-drill
kind: exercise
id: blk-g7-drill
exerciseIds:
  - ex-fm01-g7-cloze
  - ex-fm01-g7-prod
```

### سؤال `ex-fm01-g7-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g7-cloze
op: keep
id: ex-fm01-g7-cloze
type: cloze
targetSkill: grammar
targetConcept: desu-question
assessesConcepts:
  - desu-question
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «چینی است؟»'
promptJa: ちゅうごくじん___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ね
  - id: c
    label: は
correctOptionId: a
clozeTokens:
  - ちゅうごくじん
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ね تأیید می‌سازد، نه سؤال مستقیم.
  c: は نشانهٔ موضوع است، نه پایان‌بندی سؤال.
production: null
feedback:
  f1Fa: برای ساختن سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: همان پایان‌بندی مؤدبانه را قبل از نشانهٔ پرسش بگذار.
  f3ExplainFa: ちゅうごくじんですか = چینی است؟ (AはBですか).
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `desu-question`
- صوت: —
- Hint (F2): همان پایان‌بندی مؤدبانه را قبل از نشانهٔ پرسش بگذار.

### سؤال `ex-fm01-g7-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g7-prod
op: keep
id: ex-fm01-g7-prod
type: produce-template
targetSkill: production
targetConcept: desu-question
assessesConcepts:
  - desu-question
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: جملهٔ «چینی است؟» را با قطعات بساز.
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
  - id: q1
    ja: ちゅうごくじん
  - id: q2
    ja: です
  - id: q3
    ja: か
acceptedChipOrder:
  - q1
  - q2
  - q3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: برای سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: 'ترتیب: ملیت، پایان‌بندی، نشانهٔ پرسش.'
  f3ExplainFa: ちゅうごくじんですか = چینی است؟
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `desu-question`
- صوت: —
- Hint (F2): ترتیب: ملیت، پایان‌بندی، نشانهٔ پرسش.

## بلوک 4 · `blk-g7-card-hai` — expression-card (کارت عبارت)
```yaml blk:blk-g7-card-hai
kind: expression-card
id: blk-g7-card-hai
expressionId: chrk-hai
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 5 · `blk-g7-drill-2` — exercise (تمرین)
```yaml blk:blk-g7-drill-2
kind: exercise
id: blk-g7-drill-2
exerciseIds:
  - ex-fm01-g7-meaning
  - ex-fm01-g7-response
  - ex-fm01-g7-hai
```

### سؤال `ex-fm01-g7-meaning` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-g7-meaning
op: keep
id: ex-fm01-g7-meaning
type: meaning-select
targetSkill: grammar
targetConcept: desu-question
assessesConcepts:
  - desu-question
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: این جمله چه می‌گوید؟
promptJa: ソラさんは ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: سورا چینی است؟
  - id: b
    label: سورا چینی نیست.
  - id: c
    label: سورا ژاپنی است.
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: منفی با ではありません ساخته می‌شود؛ این جمله سؤال است.
  c: ژاپنی = にほんじん؛ در جمله نیامده.
production: null
feedback:
  f1Fa: به か در پایان جمله دقت کن.
  f2HintFa: جمله سؤال است و دربارهٔ ملیت سورا می‌پرسد.
  f3ExplainFa: ソラさんは ちゅうごくじんですか = سورا چینی است؟
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `desu-question`
- صوت: —
- Hint (F2): جمله سؤال است و دربارهٔ ملیت سورا می‌پرسد.

### سؤال `ex-fm01-g7-response` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g7-response
op: keep
id: ex-fm01-g7-response
type: cloze
targetSkill: grammar
targetConcept: desu-question
assessesConcepts:
  - desu-question
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «سورا چینی است؟»'
promptJa: ソラさんは ちゅうごくじん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですか
  - id: b
    label: ですね
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - ソラさんは ちゅうごくじん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ですね تأیید می‌سازد، نه سؤال.
  c: です جملهٔ خبری است، نه سؤال.
production: null
feedback:
  f1Fa: سؤال مستقیم با نشانهٔ پرسش ساخته می‌شود.
  f2HintFa: جمله‌ای را انتخاب کن که با نشانهٔ پرسش تمام شود.
  f3ExplainFa: ソラさんは ちゅうごくじんですか = سورا چینی است؟
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `desu-question`
- صوت: —
- Hint (F2): جمله‌ای را انتخاب کن که با نشانهٔ پرسش تمام شود.

### سؤال `ex-fm01-g7-hai` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g7-hai
op: keep
id: ex-fm01-g7-hai
type: cloze
targetSkill: expression
targetConcept: chrk-hai
assessesConcepts: null
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: 'جای خالی را پر کن: «بله، چینی‌ام»'
promptJa: ___、ちゅうごくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はい
  - id: b
    label: こんにちは
  - id: c
    label: よろしく
correctOptionId: a
clozeTokens:
  - null
  - 、ちゅうごくじんです。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: こんにちは سلام است، نه پاسخ بله.
  c: よろしく فرمول پایان معرفی است.
production: null
feedback:
  f1Fa: پاسخ کوتاه مثبت به یک سؤال.
  f2HintFa: واژه‌ای که «بله» را می‌رساند.
  f3ExplainFa: はい = بله؛ پاسخ کوتاه مثبت.
assessmentRole: practice
referenceBlockId: blk-g7-card-hai
```
- هدف: `chrk-hai`
- صوت: —
- Hint (F2): واژه‌ای که «بله» را می‌رساند.

## بلوک 6 · `blk-g7-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g7-wrap
kind: wrap-up
id: blk-g7-wrap
titleFa: سؤال با か
itemsFa:
  - ですか سؤال می‌سازد؛ です جملهٔ خبری است.
  - はい = بله؛ پاسخ کوتاه مثبت به یک سؤال.
```
