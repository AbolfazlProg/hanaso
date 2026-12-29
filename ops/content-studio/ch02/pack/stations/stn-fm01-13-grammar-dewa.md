---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-13-grammar-dewa
  type: grammar
  order: 16
  core: true
  prerequisites:
    - stn-fm01-12-grammar-mo
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: gr-dewa-arimasen
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-dewa-arimasen
titleFa: منفی مؤدبانه با ではありません
objectiveFa: یک هویت را به شکل مؤدبانه رد کن.
knowledge:
  taughtHere:
    - gr-dewa-arimasen
  cumulativeBeforeCount: 595
  cumulativeCount: 566
---

# ایستگاه ۱۶ — منفی مؤدبانه با ではありません

- نوع: `grammar` · هسته: بله · زمان: ~۴′
- هدف: یک هویت را به شکل مؤدبانه رد کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-12-grammar-mo` · `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `gr-dewa-arimasen`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g16-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g16-dialogue
kind: dialogue-player
id: blk-g16-dialogue
focusLineRefs:
  - s-first-meeting-01-l10
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g16-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g16-rule
kind: rule-card
id: blk-g16-rule
patternJa: A は B では ありません
titleFa: منفی مؤدبانه
bodyFa: برای منفی‌کردن این جمله، ではありません را به‌جای です می‌آوریم. じゃありません در این فصل آموزش داده نمی‌شود.
structureTable:
  headers:
    - مثبت
    - منفی
  rows:
    - - ちゅうごくじんです
      - ちゅうごくじんでは ありません
  dir: rtl
```

جدول ساختار (dir=rtl):

| مثبت | منفی |
| --- | --- |
| ちゅうごくじんです | ちゅうごくじんでは ありません |


## بلوک 3 · `blk-g16-drill` — exercise (تمرین)
```yaml blk:blk-g16-drill
kind: exercise
id: blk-g16-drill
exerciseIds:
  - ex-fm01-g16-cloze
  - ex-fm01-g16-meaning
  - ex-fm01-g16-response
  - ex-fm01-g16-prod
```

### سؤال `ex-fm01-g16-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g16-cloze
op: keep
id: ex-fm01-g16-cloze
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «کیم چینی نیست»'
promptJa: キムさんは ちゅうごくじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - キムさんは ちゅうごくじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: か سؤال می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: برای منفی‌کردن این جمله، ترکیب منفی را به‌جای پایان‌بندی مثبت بیاور.
  f2HintFa: بخش اول ترکیب منفی را انتخاب کن.
  f3ExplainFa: ちゅうごくじんでは ありません = چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): بخش اول ترکیب منفی را انتخاب کن.

### سؤال `ex-fm01-g16-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g16-meaning
op: keep
id: ex-fm01-g16-meaning
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «چینی نیست»'
promptJa: ちゅうごくじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - ちゅうごくじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: か سؤال می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: جمله منفی است.
  f2HintFa: بخش اول ترکیب منفی.
  f3ExplainFa: ちゅうごくじんでは ありません = چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): بخش اول ترکیب منفی.

### سؤال `ex-fm01-g16-response` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g16-response
op: keep
id: ex-fm01-g16-response
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: جملهٔ «سورا چینی نیست» را با قطعات بساز.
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
  - id: n1
    ja: ソラさんは
  - id: n2
    ja: ちゅうごくじん
  - id: n3
    ja: では
  - id: n4
    ja: ありません
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع، ملیت، بخش اول منفی، بخش دوم منفی.
  f2HintFa: ترتیب را از موضوع شروع کن و با بخش دوم منفی تمام کن.
  f3ExplainFa: ソラさんは ちゅうごくじんでは ありません = سورا چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): ترتیب را از موضوع شروع کن و با بخش دوم منفی تمام کن.

### سؤال `ex-fm01-g16-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g16-prod
op: keep
id: ex-fm01-g16-prod
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: جملهٔ «کیم چینی نیست» را با قطعات بساز.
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
  - id: n1
    ja: キムさんは
  - id: n2
    ja: ちゅうごくじん
  - id: n3
    ja: では
  - id: n4
    ja: ありません
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'ترتیب: موضوع، ملیت، بخش اول منفی، بخش دوم منفی.'
  f2HintFa: ترتیب را از موضوع شروع کن و با بخش دوم منفی تمام کن.
  f3ExplainFa: キムさんは ちゅうごくじんでは ありません = کیم چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): ترتیب را از موضوع شروع کن و با بخش دوم منفی تمام کن.

## بلوک 4 · `blk-g16-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g16-wrap
kind: wrap-up
id: blk-g16-wrap
titleFa: نیست، مؤدبانه
itemsFa:
  - A は B です → A は B では ありません.
  - این فصل فقط では ありません را آموزش می‌دهد؛ じゃありません بعداً.
```
