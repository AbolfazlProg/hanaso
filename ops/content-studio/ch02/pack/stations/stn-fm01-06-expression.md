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
titleFa: آیین آشنایی — سه فرمول + پرسش مؤدبانه
objectiveFa: فرمول‌های آشنایی را در جای درست به‌کار ببر
knowledge:
  taughtHere:
    - chrk-anokata-donata
    - chrk-hajimemashite
    - chrk-konnichiwa
    - chrk-yoroshiku
  cumulativeBeforeCount: 305
  cumulativeCount: 292
---

# ایستگاه ۶ — آیین آشنایی — سه فرمول + پرسش مؤدبانه

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: فرمول‌های آشنایی را در جای درست به‌کار ببر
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
promptFa: اولین بار کسی را می‌بینی و معرفی می‌شوید — با چه چیزی شروع می‌کنی؟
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
  b: こんにちは سلامِ روزانه است — برای هر ساعتی، نه مخصوص اولین دیدار.
  c: よろしく おねがいします پایان آیین آشنایی است، نه آغاز آن.
feedback:
  f1Fa: آغازگرِ آیین آشنایی — عبارتی که فقط در نخستین دیدار گفته می‌شود، نه سلامِ روزانه و نه گامِ پایانی.
  f2HintFa: 'ترتیب آیین: اول «از آشنایی خوشبختم»، بعد معرفی، بعد یوروشیکو.'
  f3ExplainFa: はじめまして = از آشنایی‌تان خوشبختم — فقط اولین ملاقات.
assessmentRole: practice
referenceBlockId: blk-e1-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): ترتیب آیین: اول «از آشنایی خوشبختم»، بعد معرفی، بعد یوروشیکو.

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
promptFa: آیین معرفی تمام شد — دو طرف با هم چه می‌گویند؟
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
  b: はじめまして آغاز آیین است — پایانش این نیست.
  c: こんにちは سلامِ روزانه است — جای آیین آشنایی نیست.
feedback:
  f1Fa: گامِ پایانی آیین — عبارتی که رابطهٔ تازه را جمع می‌بندد، نه سلامِ روزانه و نه آغازگرِ آشنایی.
  f2HintFa: 'معنایش: «از رابطهٔمان خوشحال می‌شوم» — بستن آیین.'
  f3ExplainFa: هر دو طرف در پایان با هم می‌گویند よろしく おねがいします.
assessmentRole: practice
referenceBlockId: blk-e1-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): معنایش: «از رابطهٔمان خوشحال می‌شوم» — بستن آیین.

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
    label: そうですか
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はじめまして آغاز است، نه پایان.
  c: そうですか واکنش به اطلاعات تازه است — جای آیین معرفی نیست.
feedback:
  f1Fa: گامِ پایانی آیین — جمع‌بندِ رابطهٔ تازه؛ آغازگر و واکنش‌ها جای این‌جا نیستند.
  f2HintFa: هر دو طرف در پایان با هم می‌گویندش.
  f3ExplainFa: よろしく おねがいします = از رابطه‌مان خوشحالم / بردم را بدار.
assessmentRole: practice
referenceBlockId: blk-e1-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): هر دو طرف در پایان با هم می‌گویندش.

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
promptFa: مؤدبانه می‌پرسی یک شخص سوم که نمی‌شناسی کیست — کدام جمله؟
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
  b: پرسش دربارهٔ شغل است، نه «کیست؟» — و せんせい را از قبل نمی‌دانی.
  c: جوابِ معرفی خودت است، نه پرسش.
feedback:
  f1Fa: پرسش با واژهٔ مؤدبانهٔ «آن [آقا/خانم]» آغاز می‌شود و با پرسش‌ساز تمام می‌شود — نه معرفی خودت، نه پرسشِ شغل.
  f2HintFa: 'معنایش: «آن [آقا/خانم] کیست؟» — با あのかた.'
  f3ExplainFa: میکی همین را دربارهٔ شخصِ سوم می‌پرسد.
assessmentRole: practice
referenceBlockId: blk-e1-card-anokata
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): معنایش: «آن [آقا/خانم] کیست؟» — با あのかた.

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
promptFa: سه گام آیین معرفی را به ترتیب بچین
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
  f1Fa: 'ترتیب آیین: خوشبختم → معرفی → یوروشیکو.'
  f2HintFa: اول خوشبختم می‌آید — معرفی وسط است و بستنِ آیین آخر.
  f3ExplainFa: はじめまして、やまだです。よろしく おねがいします。
assessmentRole: practice
referenceBlockId: blk-e1-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): اول خوشبختم می‌آید — معرفی وسط است و بستنِ آیین آخر.

## بلوک 10 · `blk-e1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e1-wrap
kind: wrap-up
id: blk-e1-wrap
titleFa: آیین آشنایی
itemsFa:
  - こんにちは (سلام) → はじめまして (از آشنایی‌تان خوشبختم) → [نام]です (معرفی) → よろしく おねがいします (از رابطه‌مان خوشحالم)
  - ۵ کارت عبارت ثبت شد.
```
