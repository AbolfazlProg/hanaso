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
titleFa: واکنش‌ها — نه، آه‌می‌فهمم، فهمیدم
objectiveFa: سه واکنش گفتاری را در جای درست به‌کار ببر
knowledge:
  taughtHere:
    - chrk-iie
    - chrk-soodesuka
    - chrk-wakarimashita
    - react-new-info
  cumulativeBeforeCount: 316
  cumulativeCount: 292
---

# ایستگاه ۱۴ — واکنش‌ها — نه، آه‌می‌فهمم، فهمیدم

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: سه واکنش گفتاری را در جای درست به‌کار ببر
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
promptFa: سورا ردّ خود را با چه واژه‌ای شروع می‌کند؟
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
  a: はい فرضِ غلط را تأیید می‌کند — سورا می‌خواهد ردش کند.
  c: そうですか واکنشِ شنیدنِ خبرِ تازه است — این‌جا خبری تازه نیست؛ ردّ است.
feedback:
  f1Fa: ردِّ مؤدبانه کوتاه است — یک واژه.
  f2HintFa: اول ردّ کن، بعد جملهٔ درست.
  f3ExplainFa: 'いいえ — و بعد جملهٔ درست می‌آید: かんこくじんです.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): اول ردّ کن، بعد جملهٔ درست.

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
promptFa: کسی ملیتت را اشتباه حدس زد — با چه شروع می‌کنی؟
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
  a: はい یعنی تأیید حدسِ غلط!
  c: そうですか برای اطلاعات تازه است — این‌جا باید اصلاح کنی.
feedback:
  f1Fa: اول ردّ کن، بعد جملهٔ درست را بگو.
  f2HintFa: اولین واژهٔ ردِّ مؤدبانه — همان که با آن «نه» می‌گویی.
  f3ExplainFa: いいえ + نفی + هویتِ درست = ردّ مؤدبانهٔ کامل.
assessmentRole: practice
referenceBlockId: blk-e2-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): اولین واژهٔ ردِّ مؤدبانه — همان که با آن «نه» می‌گویی.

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
promptFa: یامادا به خبرِ تازهٔ سورا چه می‌گوید؟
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
  a: いいえ ردّ است — این‌جا چیزی برای ردّکردن نیست؛ خبرِ تازه است.
  b: はじめまして آغازِ آیینِ آشنایی است — واکنشِ شنیدنِ خبر نیست.
feedback:
  f1Fa: واکنشِ شنیدنِ خبرِ تازه.
  f2HintFa: یامادا تازه فهمید کیم کره‌ای است.
  f3ExplainFa: そうですか — آه، می‌فهمم.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): یامادا تازه فهمید کیم کره‌ای است.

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
promptFa: دوستت خبر تازه‌ای گفت («او کره‌ای است») — واکنش مناسب؟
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
  b: اولین دیدار نیست.
  c: پایان آیین معرفی است، نه واکنش به خبر.
feedback:
  f1Fa: آه، می‌فهمم! — واکنش به اطلاعات نو.
  f2HintFa: با آهنگ نزولی.
  f3ExplainFa: そうですか (نزولی) = جالب بود/می‌فهمم.
assessmentRole: practice
referenceBlockId: blk-e2-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): با آهنگ نزولی.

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
promptFa: جملهٔ پایانیِ واکنشِ یامادا را کامل کن.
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
  b: いいえ ردّ است — یامادا چیزی را رد نمی‌کند؛ فهمیدنش را اعلام می‌کند.
  c: はじめまして آیینِ آشنایی است — پایانِ واکنش نیست.
feedback:
  f1Fa: اعلامِ فهم — پایانِ واکنش.
  f2HintFa: بعد از واکنشِ خبرِ تازه، فهم اعلام می‌شود.
  f3ExplainFa: そうですか。わかりました — آه، می‌فهمم؛ فهمیدم.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): بعد از واکنشِ خبرِ تازه، فهم اعلام می‌شود.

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
promptFa: واکنش یامادا به اصلاح سورا را کامل بچین (خط ۱۱)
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
  f1Fa: اول واکنش به خبرِ تازه، بعد اعلامِ دریافت.
  f2HintFa: واکنشِ به خبرِ تازه اول می‌آید، دریافت بعدش.
  f3ExplainFa: そうですか。わかりました。
assessmentRole: practice
referenceBlockId: blk-e2-card-soodesuka
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): واکنشِ به خبرِ تازه اول می‌آید، دریافت بعدش.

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
promptFa: 'بساز: ردّ کاملِ فرضِ غلط — «نه، [او] چینی نیست. کره‌ای است.»'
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
  f1Fa: رد مؤدب = نه + نفی + هویت درست.
  f2HintFa: با いいえ شروع کن و با かんこくじんです تمام کن.
  f3ExplainFa: いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです。
assessmentRole: practice
referenceBlockId: blk-e2-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): با いいえ شروع کن و با かんこくじんです تمام کن.
