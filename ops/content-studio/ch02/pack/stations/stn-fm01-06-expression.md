---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-06-expression
  type: expression
  order: 6
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l1
    - s-first-meeting-01-l3
  objectiveCode: introduction-etiquette
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - chrk-fm01-konnichiwa
    - chrk-fm01-hajimemashite
    - chrk-fm01-yoroshiku
titleFa: شروع و پایان آشنایی
objectiveFa: دو فرمول مهم اولین دیدار را در موقعیت مناسب به‌کار ببر.
knowledge:
  taughtHere:
    - chrk-hajimemashite
    - chrk-konnichiwa
    - chrk-yoroshiku
    - introduction-etiquette
  cumulativeBeforeCount: 300
  cumulativeCount: 292
---

# ایستگاه ۶ — شروع و پایان آشنایی

- نوع: `expression` · هسته: بله · زمان: ~۴′
- هدف: دو فرمول مهم اولین دیدار را در موقعیت مناسب به‌کار ببر.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l3`
- در این ایستگاه تدریس می‌شود: `chrk-hajimemashite` · `chrk-konnichiwa` · `chrk-yoroshiku` · `introduction-etiquette`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e6-card-konnichiwa` — expression-card (کارت عبارت)
```yaml blk:blk-e6-card-konnichiwa
kind: expression-card
id: blk-e6-card-konnichiwa
expressionId: chrk-konnichiwa
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e6-card-hajimemashite` — expression-card (کارت عبارت)
```yaml blk:blk-e6-card-hajimemashite
kind: expression-card
id: blk-e6-card-hajimemashite
expressionId: chrk-hajimemashite
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 3 · `blk-e6-ret-1` — exercise (تمرین)
```yaml blk:blk-e6-ret-1
kind: exercise
id: blk-e6-ret-1
exerciseIds:
  - ex-fm01-e6-konnichiwa
  - ex-fm01-e6-meaning-hajime
  - ex-fm01-e6-resp-hajime
```

### سؤال `ex-fm01-e6-konnichiwa` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e6-konnichiwa
op: keep
id: ex-fm01-e6-konnichiwa
type: response-select
targetSkill: expression
targetConcept: chrk-konnichiwa
assessesConcepts: null
lineRef: s-first-meeting-01-l1
difficulty: 1
promptFa: ظهر در کافه به یامادا سلام می‌کنی — کدام عبارت مناسب است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: よろしく おねがいします
  - id: c
    label: こんにちは
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はじめまし فقط برای اولین دیدار است؛ این‌جا معرفی اول نیست.
  b: よろしく おねがいします پایان معرفی است، نه سلام.
production: null
feedback:
  f1Fa: سلام روزمره، نه آغاز آشنایی.
  f2HintFa: برای سلام کردن به کسی که می‌شناسی یا می‌بینی.
  f3ExplainFa: こんにちは = سلام (احوال‌پرسی روزانه).
assessmentRole: practice
referenceBlockId: blk-e6-card-konnichiwa
```
- هدف: `chrk-konnichiwa`
- صوت: —
- Hint (F2): برای سلام کردن به کسی که می‌شناسی یا می‌بینی.

### سؤال `ex-fm01-e6-meaning-hajime` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e6-meaning-hajime
op: keep
id: ex-fm01-e6-meaning-hajime
type: cloze
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «از آشنایی‌تان خوشحالم؛ علی هستم»'
promptJa: ___、アリです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: こんにちは
  - id: c
    label: よろしく
correctOptionId: a
clozeTokens:
  - null
  - 、アリです。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: こんにちは سلام روزمره است، نه آغازگر آشنایی.
  c: よろしく بخشی از فرمول پایان معرفی است.
production: null
feedback:
  f1Fa: این عبارت در آغاز آشنایی می‌آید.
  f2HintFa: نه سلام روزمره و نه پایان معرفی.
  f3ExplainFa: はじめまして = «از آشنایی‌تان خوشحالم» — آغازگر اولین دیدار.
assessmentRole: practice
referenceBlockId: blk-e6-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): نه سلام روزمره و نه پایان معرفی.

### سؤال `ex-fm01-e6-resp-hajime` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e6-resp-hajime
op: keep
id: ex-fm01-e6-resp-hajime
type: response-select
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: برای اولین بار کسی را می‌بینی و معرفی می‌شوی — با چه عبارتی شروع می‌کنی؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: よろしく おねがいします
  - id: c
    label: こんにちは
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: よろしく おねがいします در پایان معرفی می‌آید، نه آغاز آن.
  c: こんにちは سلام روزمره است، نه عبارت آغاز آشنایی.
production: null
feedback:
  f1Fa: این عبارت مخصوص اولین دیدار است.
  f2HintFa: در آغاز معرفی، نه در پایان آن.
  f3ExplainFa: はじめまして در اولین دیدار گفته می‌شود؛ معنی اجتماعی‌اش «از آشنایی‌تان خوشحالم» است.
assessmentRole: practice
referenceBlockId: blk-e6-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): در آغاز معرفی، نه در پایان آن.

## بلوک 4 · `blk-e6-card-yoroshiku` — expression-card (کارت عبارت)
```yaml blk:blk-e6-card-yoroshiku
kind: expression-card
id: blk-e6-card-yoroshiku
expressionId: chrk-yoroshiku
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 5 · `blk-e6-ret-2` — exercise (تمرین)
```yaml blk:blk-e6-ret-2
kind: exercise
id: blk-e6-ret-2
exerciseIds:
  - ex-fm01-e6-cloze-yoroshiku
  - ex-fm01-e6-resp-yoroshiku
```

### سؤال `ex-fm01-e6-cloze-yoroshiku` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e6-cloze-yoroshiku
op: keep
id: ex-fm01-e6-cloze-yoroshiku
type: cloze
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «از آشنایی‌تان خوشحالم؛ ___»'
promptJa: はじめまして。___ おねがいします。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: よろしく
  - id: b
    label: こんにちは
  - id: c
    label: わたし
correctOptionId: a
clozeTokens:
  - はじめまして。
  - null
  - ' おねがいします。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: こんにちは سلام است؛ در این فرمول نمی‌آید.
  c: わたし «من» است و با おねがいします این ترکیب را نمی‌سازد.
production: null
feedback:
  f1Fa: بخش اول فرمول پایان معرفی را انتخاب کن.
  f2HintFa: دو واژهٔ فرمول با هم می‌آیند.
  f3ExplainFa: よろしく おねがいします = فرمول مؤدبانهٔ پایان معرفی.
assessmentRole: practice
referenceBlockId: blk-e6-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): دو واژهٔ فرمول با هم می‌آیند.

### سؤال `ex-fm01-e6-resp-yoroshiku` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e6-resp-yoroshiku
op: keep
id: ex-fm01-e6-resp-yoroshiku
type: response-select
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: معرفی‌ات تمام شد — با چه عبارتی می‌بندی؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: よろしく おねがいします
  - id: c
    label: こんにちは
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はじめましい برای آغاز دیدار است، نه پایان معرفی.
  c: こんにちは سلام است، نه فرمول پایان معرفی.
production: null
feedback:
  f1Fa: عبارت پایانیِ آشنایی را انتخاب کن.
  f2HintFa: این عبارت یک فرمول مؤدبانه برای شروع رابطهٔ خوب است.
  f3ExplainFa: よろしく おねがいします در پایان معرفی اولیه می‌آید؛ ترجمهٔ کلمه‌به‌کلمهٔ ثابتی در فارسی ندارد.
assessmentRole: practice
referenceBlockId: blk-e6-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): این عبارت یک فرمول مؤدبانه برای شروع رابطهٔ خوب است.

## بلوک 6 · `blk-e6-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e6-wrap
kind: wrap-up
id: blk-e6-wrap
titleFa: آغاز و پایان آشنایی
itemsFa:
  - はじめまして = آغاز آشنایی در اولین دیدار.
  - よろしく おねがいします = فرمول مؤدبانهٔ پایان معرفی؛ ترجمهٔ کلمه‌به‌کلمهٔ ثابتی ندارد.
  - こんにちは = سلام روزمره، نه فرمول آغاز یا پایان آشنایی.
```
