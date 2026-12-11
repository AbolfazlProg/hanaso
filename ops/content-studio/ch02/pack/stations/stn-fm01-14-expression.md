---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-14-expression
  type: expression
  order: 14
  core: true
  prerequisites:
    - stn-fm01-13-grammar-dewa
  lineRefs:
    - s-first-meeting-01-l10
    - s-first-meeting-01-l11
  objectiveCode: react-new-info
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - chrk-fm01-iie
    - chrk-fm01-soodesuka
    - chrk-fm01-wakarimashita
titleFa: واکنش‌های طبیعی در گفتگو
objectiveFa: در موقعیت مناسب بگویی «نه»، «آها، این‌طور» و «فهمیدم».
knowledge:
  taughtHere:
    - chrk-iie
    - chrk-soodesuka
    - chrk-wakarimashita
    - react-new-info
  cumulativeBeforeCount: 316
  cumulativeCount: 292
---

# ایستگاه ۱۴ — واکنش‌های طبیعی در گفتگو

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: در موقعیت مناسب بگویی «نه»، «آها، این‌طور» و «فهمیدم».
- پیش‌نیازها (محافظت‌شده): `stn-fm01-13-grammar-dewa`
- خطوط مکالمه: `s-first-meeting-01-l10` · `s-first-meeting-01-l11`
- در این ایستگاه تدریس می‌شود: `chrk-iie` · `chrk-soodesuka` · `chrk-wakarimashita` · `react-new-info`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e2-card-iie` — expression-card (کارت عبارت)
```yaml blk:blk-e2-card-iie
kind: expression-card
id: blk-e2-card-iie
expressionId: chrk-iie
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e2-ret-1` — exercise (تمرین)
```yaml blk:blk-e2-ret-1
kind: exercise
id: blk-e2-ret-1
exerciseIds:
  - ex-fm01-e2-engage-1
  - ex-fm01-e2-resp-1
```

### سؤال `ex-fm01-e2-engage-1` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e2-engage-1
op: keep
id: ex-fm01-e2-engage-1
type: cloze
targetSkill: expression
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: سورا می‌خواهد حدس یامادا را رد کند. جمله را با واژهٔ درست شروع کن.
promptJa: ___、キムさんは ちゅうごくじんでは ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はい
  - id: b
    label: いいえ
  - id: c
    label: そうですか
correctOptionId: b
clozeTokens:
  - null
  - 、キムさんは ちゅうごくじんでは ありません。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «はい» یعنی تأیید می‌کنی، اما اینجا باید رد کنی.
  c: «そうですか» واکنش به شنیدن خبر تازه است، نه رد کردن یک حدس.
feedback:
  f1Fa: برای رد مودبانهٔ یک حدس نادرست، اول «نه» می‌گویی.
  f2HintFa: بعد از این واژه، جواب درست هم گفته می‌شود.
  f3ExplainFa: 'جواب درست «いいえ» است: «いいえ、キムさんは ちゅうごくじんでは ありません».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): بعد از این واژه، جواب درست هم گفته می‌شود.

### سؤال `ex-fm01-e2-resp-1` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e2-resp-1
op: keep
id: ex-fm01-e2-resp-1
type: response-select
targetSkill: expression
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: کسی دربارهٔ ملیت تو یک حدس اشتباه زده است. اول چه می‌گویی؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はい
  - id: b
    label: いいえ
  - id: c
    label: そうですか
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: اگر «はい» بگویی، یعنی همان حدس اشتباه را تأیید کرده‌ای.
  c: «そうですか» برای وقتی است که خبر تازه می‌شنوی، نه وقتی می‌خواهی اصلاح کنی.
feedback:
  f1Fa: اول باید نشان بدهی حدس درست نبوده است.
  f2HintFa: بعد از این واژه، معمولاً توضیح درست را هم می‌گویی.
  f3ExplainFa: پاسخ درست «いいえ» است.
assessmentRole: practice
referenceBlockId: blk-e2-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): بعد از این واژه، معمولاً توضیح درست را هم می‌گویی.

## بلوک 3 · `blk-e2-card-soodesuka` — expression-card (کارت عبارت)
```yaml blk:blk-e2-card-soodesuka
kind: expression-card
id: blk-e2-card-soodesuka
expressionId: chrk-soodesuka
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 4 · `blk-e2-ret-2` — exercise (تمرین)
```yaml blk:blk-e2-ret-2
kind: exercise
id: blk-e2-ret-2
exerciseIds:
  - ex-fm01-e2-engage-2
  - ex-fm01-e2-resp-2
```

### سؤال `ex-fm01-e2-engage-2` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e2-engage-2
op: keep
id: ex-fm01-e2-engage-2
type: cloze
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: یامادا یک خبر تازه شنیده است. واکنش طبیعی او چیست؟
promptJa: キムさんは かんこくじんです。___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: いいえ
  - id: b
    label: はじめまして
  - id: c
    label: そうですか
correctOptionId: c
clozeTokens:
  - キムさんは かんこくじんです。
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «いいえ» برای رد کردن است، اما اینجا خبری رد نشده.
  b: «はじめまして» برای شروع آشنایی است.
feedback:
  f1Fa: وقتی خبر تازه‌ای می‌شنوی، این واکنش طبیعی است.
  f2HintFa: معنی‌اش نزدیک به «آها، این‌طور است» است.
  f3ExplainFa: جواب درست «そうですか» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): معنی‌اش نزدیک به «آها، این‌طور است» است.

### سؤال `ex-fm01-e2-resp-2` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e2-resp-2
op: keep
id: ex-fm01-e2-resp-2
type: response-select
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: دوستت اطلاعات تازه‌ای به تو می‌گوید. کدام واکنش مناسب‌تر است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: そうですか
  - id: b
    label: はじめまして
  - id: c
    label: よろしく おねがいします
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این برای اولین دیدار است.
  c: این جملهٔ پایان معرفی است.
feedback:
  f1Fa: اینجا نه معرفی می‌کنی و نه رد؛ فقط به خبر تازه واکنش می‌دهی.
  f2HintFa: این عبارت نشان می‌دهد خبر را شنیده‌ای و فهمیده‌ای.
  f3ExplainFa: پاسخ درست «そうですか» است.
assessmentRole: practice
referenceBlockId: blk-e2-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): این عبارت نشان می‌دهد خبر را شنیده‌ای و فهمیده‌ای.

## بلوک 5 · `blk-e2-card-wakarimashita` — expression-card (کارت عبارت)
```yaml blk:blk-e2-card-wakarimashita
kind: expression-card
id: blk-e2-card-wakarimashita
expressionId: chrk-wakarimashita
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 6 · `blk-e2-ret-3` — exercise (تمرین)
```yaml blk:blk-e2-ret-3
kind: exercise
id: blk-e2-ret-3
exerciseIds:
  - ex-fm01-e2-engage-3
  - ex-fm01-e2-order-1
  - ex-fm01-e2-prod-1
```

### سؤال `ex-fm01-e2-engage-3` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e2-engage-3
op: keep
id: ex-fm01-e2-engage-3
type: cloze
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: یامادا بعد از شنیدن توضیح، می‌گوید فهمیده است. جمله را کامل کن.
promptJa: そうですか。___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: わかりました
  - id: b
    label: いいえ
  - id: c
    label: はじめまして
correctOptionId: a
clozeTokens:
  - そうですか。
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «いいえ» رد کردن است، نه نشان دادن فهمیدن.
  c: «はじめまして» ربطی به فهمیدن خبر ندارد.
feedback:
  f1Fa: این واژه یعنی «فهمیدم / متوجه شدم».
  f2HintFa: بعد از واکنش به خبر تازه، این جمله می‌آید.
  f3ExplainFa: 'جملهٔ درست: «そうですか。わかりました».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): بعد از واکنش به خبر تازه، این جمله می‌آید.

### سؤال `ex-fm01-e2-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲ · practice
```yaml ex:ex-fm01-e2-order-1
op: keep
id: ex-fm01-e2-order-1
type: dialogue-order
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: دو واکنش یامادا در خط ۱۱ را به ترتیب درست بچین.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: z1
    ja: そうですか。
  - id: z2
    ja: わかりました。
correctOrder:
  - z1
  - z2
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: اول واکنش به خبر، بعد اعلام فهمیدن.
  f2HintFa: اول «آها، این‌طور» بعد «فهمیدم».
  f3ExplainFa: 'ترتیب درست: «そうですか。わかりました».'
assessmentRole: practice
referenceBlockId: blk-e2-card-soodesuka
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): اول «آها، این‌طور» بعد «فهمیدم».

### سؤال `ex-fm01-e2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-e2-prod-1
op: keep
id: ex-fm01-e2-prod-1
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: 'جملهٔ کاملِ اصلاح را بساز: «نه، کیم چینی نیست؛ اهل کرهٔ جنوبی است.»'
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
  - id: ii1
    ja: いいえ、
  - id: ii2
    ja: キムさんは
  - id: ii3
    ja: ちゅうごくじんでは
  - id: ii4
    ja: ありません。
  - id: ii5
    ja: かんこくじんです。
acceptedChipOrder:
  - ii1
  - ii2
  - ii3
  - ii4
  - ii5
distractorRationaleFa: {}
feedback:
  f1Fa: 'یک اصلاح مودبانه معمولاً سه بخش دارد: نه + جملهٔ منفی + جواب درست.'
  f2HintFa: با «いいえ» شروع کن و با «かんこくじんです» تمام کن.
  f3ExplainFa: 'جملهٔ درست: «いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです».'
assessmentRole: practice
referenceBlockId: blk-e2-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): با «いいえ» شروع کن و با «かんこくじんです» تمام کن.
