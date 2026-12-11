---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-06-expression
  type: expression
  order: 6
  core: true
  prerequisites:
    - stn-fm01-02-vocab
  lineRefs:
    - s-first-meeting-01-l1
    - s-first-meeting-01-l3
    - s-first-meeting-01-l7
    - s-first-meeting-01-l13
  objectiveCode: greet-first-meeting
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - chrk-fm01-konnichiwa
    - chrk-fm01-hajimemashite
    - chrk-fm01-yoroshiku
    - chrk-fm01-anokata-donata
    - s-line-fm01-l3
titleFa: عبارت‌های آشنایی
objectiveFa: عبارت‌های کلیدی آشنایی را در جای درست به‌کار ببر.
knowledge:
  taughtHere:
    - chrk-anokata-donata
    - chrk-hajimemashite
    - chrk-konnichiwa
    - chrk-yoroshiku
  cumulativeBeforeCount: 305
  cumulativeCount: 292
---

# ایستگاه ۶ — عبارت‌های آشنایی

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: عبارت‌های کلیدی آشنایی را در جای درست به‌کار ببر.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab`
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l3` · `s-first-meeting-01-l7` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: `chrk-anokata-donata` · `chrk-hajimemashite` · `chrk-konnichiwa` · `chrk-yoroshiku`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e1-card-konnichiwa` — expression-card (کارت عبارت)
```yaml blk:blk-e1-card-konnichiwa
kind: expression-card
id: blk-e1-card-konnichiwa
expressionId: chrk-konnichiwa
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e1-card-hajimemashite` — expression-card (کارت عبارت)
```yaml blk:blk-e1-card-hajimemashite
kind: expression-card
id: blk-e1-card-hajimemashite
expressionId: chrk-hajimemashite
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 3 · `blk-e1-ret-1` — exercise (تمرین)
```yaml blk:blk-e1-ret-1
kind: exercise
id: blk-e1-ret-1
exerciseIds:
  - ex-fm01-e1-resp-1
```

### سؤال `ex-fm01-e1-resp-1` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e1-resp-1
op: keep
id: ex-fm01-e1-resp-1
type: response-select
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: اولین بار است کسی را می‌بینی و می‌خواهی خودت را معرفی کنی. با کدام عبارت شروع می‌کنی؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: こんにちは
  - id: c
    label: よろしく おねがいします
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «こんにちは» سلام روزمره است، اما جملهٔ ویژهٔ شروع آشنایی نیست.
  c: «よろしく おねがいします» معمولاً در پایان معرفی گفته می‌شود.
feedback:
  f1Fa: برای شروع آشناییِ اولین دیدار، یک عبارت ویژه داریم.
  f2HintFa: 'ترتیب رایج این است: اول عبارتِ آغازینِ آشنایی، بعد معرفی، بعد فرمول پایانی.'
  f3ExplainFa: «はじめまして» یعنی «از آشنایی‌تان خوشبختم» و برای شروع اولین دیدار استفاده می‌شود.
assessmentRole: practice
referenceBlockId: blk-e1-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): ترتیب رایج این است: اول عبارتِ آغازینِ آشنایی، بعد معرفی، بعد فرمول پایانی.

## بلوک 4 · `blk-e1-card-yoroshiku` — expression-card (کارت عبارت)
```yaml blk:blk-e1-card-yoroshiku
kind: expression-card
id: blk-e1-card-yoroshiku
expressionId: chrk-yoroshiku
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 5 · `blk-e1-engage-y` — exercise (تمرین)
```yaml blk:blk-e1-engage-y
kind: exercise
id: blk-e1-engage-y
exerciseIds:
  - ex-fm01-e1-engage-yoroshiku
```

### سؤال `ex-fm01-e1-engage-yoroshiku` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e1-engage-yoroshiku
op: keep
id: ex-fm01-e1-engage-yoroshiku
type: response-select
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: s-first-meeting-01-l13
difficulty: 1
promptFa: معرفی تمام شده است. در پایان آشنایی معمولاً چه می‌گویید؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: よろしく おねがいします
  - id: b
    label: はじめまして
  - id: c
    label: こんにちは
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «はじめまして» برای شروع آشنایی است، نه پایان آن.
  c: «こんにちは» فقط سلام روزمره است.
feedback:
  f1Fa: این جمله برای بستنِ مودبانهٔ آشنایی استفاده می‌شود.
  f2HintFa: همان جمله‌ای که دو نفر در پایان مکالمه با هم گفتند.
  f3ExplainFa: در پایان آشنایی می‌گوییم «よろしく おねがいします».
assessmentRole: practice
referenceBlockId: blk-e1-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): همان جمله‌ای که دو نفر در پایان مکالمه با هم گفتند.

## بلوک 6 · `blk-e1-ret-2` — exercise (تمرین)
```yaml blk:blk-e1-ret-2
kind: exercise
id: blk-e1-ret-2
exerciseIds:
  - ex-fm01-e1-resp-2
```

### سؤال `ex-fm01-e1-resp-2` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e1-resp-2
op: keep
id: ex-fm01-e1-resp-2
type: response-select
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: بعد از گفتن اسم و چند جمله دربارهٔ خودت، با کدام عبارت معرفی‌ات را جمع می‌بندی؟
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
    label: そうですか
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «はじめまして» را اول آشنایی می‌گوییم.
  c: «そうですか» واکنش به خبر تازه است، نه جملهٔ پایان معرفی.
feedback:
  f1Fa: این عبارت پایان طبیعیِ یک معرفی کوتاه است.
  f2HintFa: بعد از معرفی، معمولاً همین جمله را می‌گویند.
  f3ExplainFa: جملهٔ درست «よろしく おねがいします» است.
assessmentRole: practice
referenceBlockId: blk-e1-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): بعد از معرفی، معمولاً همین جمله را می‌گویند.

## بلوک 7 · `blk-e1-card-anokata` — expression-card (کارت عبارت)
```yaml blk:blk-e1-card-anokata
kind: expression-card
id: blk-e1-card-anokata
expressionId: chrk-anokata-donata
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 8 · `blk-e1-engage-a` — exercise (تمرین)
```yaml blk:blk-e1-engage-a
kind: exercise
id: blk-e1-engage-a
exerciseIds:
  - ex-fm01-e1-engage-anokata
```

### سؤال `ex-fm01-e1-engage-anokata` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e1-engage-anokata
op: keep
id: ex-fm01-e1-engage-anokata
type: response-select
targetSkill: expression
targetConcept: chrk-anokata-donata
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: می‌خواهی با احترام دربارهٔ شخص دیگری بپرسی «ایشان چه کسی هستند؟». کدام جمله مناسب است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: あのかたは どなたですか
  - id: b
    label: せんせいですか
  - id: c
    label: わたしです
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این جمله یعنی «استاد است؟» و فقط دربارهٔ شغل می‌پرسد.
  c: این یعنی «من هستم» و جواب است، نه سؤال.
feedback:
  f1Fa: برای پرسش محترمانه دربارهٔ شخصی دیگر، از عبارت آموخته‌شده استفاده کن.
  f2HintFa: جمله با «あのかたは» شروع می‌شود.
  f3ExplainFa: «あのかたは どなたですか» یعنی «ایشان چه کسی هستند؟».
assessmentRole: practice
referenceBlockId: blk-e1-card-anokata
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): جمله با «あのかたは» شروع می‌شود.

## بلوک 9 · `blk-e1-ret-3` — exercise (تمرین)
```yaml blk:blk-e1-ret-3
kind: exercise
id: blk-e1-ret-3
exerciseIds:
  - ex-fm01-e1-order-1
```

### سؤال `ex-fm01-e1-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲ · practice
```yaml ex:ex-fm01-e1-order-1
op: keep
id: ex-fm01-e1-order-1
type: dialogue-order
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: سه بخش یک معرفی ساده را به ترتیب درست بچین.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: d1
    ja: はじめまして
  - id: d2
    ja: '[نام]です'
  - id: d3
    ja: よろしく おねがいします
correctOrder:
  - d1
  - d2
  - d3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: اول شروع آشنایی، بعد معرفی خودت، بعد پایان مودبانه.
  f2HintFa: عبارتِ آغازینِ آشنایی همیشه اول می‌آید و فرمولِ پایانیِ معرفی آخر.
  f3ExplainFa: 'ترتیب درست: はじめまして → [نام]です → よろしく おねがいします.'
assessmentRole: practice
referenceBlockId: blk-e1-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): عبارتِ آغازینِ آشنایی همیشه اول می‌آید و فرمولِ پایانیِ معرفی آخر.

## بلوک 10 · `blk-e1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e1-wrap
kind: wrap-up
id: blk-e1-wrap
titleFa: جمع‌بندی عبارت‌های آشنایی
itemsFa:
  - 'یک معرفی ساده معمولاً این طور پیش می‌رود: こんにちは → はじめまして → [نام]です → よろしく おねがいします.'
  - 'برای پرسیدن مودبانه دربارهٔ یک نفر دیگر هم یاد گرفتی: あのかたは どなたですか.'
```
