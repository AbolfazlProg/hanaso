---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-16-grammar-kara
  type: grammar
  order: 16
  core: true
  prerequisites:
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l12
  objectiveCode: origin-statement
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-kara-kimashita
titleFa: گفتن خاستگاه — 〜から きました
objectiveFa: بگویی از کجا آمده‌ای.
knowledge:
  taughtHere:
    - gr-kara-kimashita
    - origin-statement
  cumulativeBeforeCount: 321
  cumulativeCount: 290
---

# ایستگاه ۱۶ — گفتن خاستگاه — 〜から きました

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: بگویی از کجا آمده‌ای.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `gr-kara-kimashita` · `origin-statement`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g5-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g5-dialogue
kind: dialogue-player
id: blk-g5-dialogue
focusLineRefs:
  - s-first-meeting-01-l12
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g5-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g5-discovery
kind: guided-discovery
id: blk-g5-discovery
displayLineRef: s-first-meeting-01-l12
highlightSurfaces:
  - かんこくから
  - きました
questionFa: در جملهٔ «از کرهٔ جنوبی آمده‌ام»، واژهٔ «から» کجا می‌آید؟
options:
  - id: a
    label: بعد از نام مکان
  - id: b
    label: قبل از نام مکان
  - id: c
    label: آخرِ کل جمله
assessesConcepts:
  - sov-bridge-persian
correctOptionId: a
explainFa: 'در ژاپنی می‌گوییم «かんこくから きました»: ابتدا نام مکان، سپس から و بعد فعل می‌آید. بنابراین から پس از نام مکان قرار می‌گیرد.'
```

## بلوک 3 · `blk-g5-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g5-rule
kind: rule-card
id: blk-g5-rule
patternJa: 〜から きました
titleFa: گفتن خاستگاه
bodyFa: 'برای گفتن اینکه از کجا آمده‌ای، از این الگو استفاده کن: [نام مکان] + から + きました. معنی آن «از [نام مکان] آمده‌ام» است. در فارسی «از» پیش از نام مکان می‌آید، اما در ژاپنی から پس از نام مکان قرار می‌گیرد.'
structureTable:
  headers:
    - گفتن ملیت
    - گفتن خاستگاه
  rows:
    - - かんこくじんです (اهل کرهٔ جنوبی است)
      - かんこくから きました (از کرهٔ جنوبی آمده‌ام)
persianBridgeFa: 'فارسی: «از کرهٔ جنوبی آمده‌ام»؛ ژاپنی: «かんこく + から + きました». در این الگو، から بعد از مکان و فعل در پایان جمله می‌آید.'
```

جدول ساختار (dir=rtl):

| گفتن ملیت | گفتن خاستگاه |
| --- | --- |
| かんこくじんです (اهل کرهٔ جنوبی است) | かんこくから きました (از کرهٔ جنوبی آمده‌ام) |


## بلوک 4 · `blk-g5-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g5-examples
kind: example-set
id: blk-g5-examples
examples:
  - id: g5-ex-1
    role: anchor
    ja: かんこくから きました。
    reading: kankoku kara kimashita.
    fa: از کرهٔ جنوبی آمده‌ام.
    whyFa: این جمله را کیم در خط ۱۲ می‌گوید.
    lineRef: s-first-meeting-01-l12
  - id: g5-ex-2
    role: near
    ja: イランから きました。
    reading: iran kara kimashita.
    fa: از ایران آمده‌ام.
    whyFa: همین الگو را می‌توانی با نام مکان دیگری هم به کار ببری.
  - id: g5-ex-3
    role: varied
    ja: とうきょうから きました。
    reading: tookyoo kara kimashita.
    fa: از توکیو آمده‌ام. (とうきょう = توکیو)
    whyFa: شهر هم می‌نشیند، فقط کشور نه.
```

## بلوک 5 · `blk-g5-drill` — exercise (تمرین)
```yaml blk:blk-g5-drill
kind: exercise
id: blk-g5-drill
exerciseIds:
  - ex-fm01-l2-gist-1
  - ex-fm01-g5-order-1
  - ex-fm01-g5-prod-1
```

### سؤال `ex-fm01-l2-gist-1` — gist-select (جست مکالمه) · d۲ · practice
```yaml ex:ex-fm01-l2-gist-1
op: keep
id: ex-fm01-l2-gist-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-kara-kimashita
  - chrk-hajimemashite
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: خط ۱۲ را گوش بده (یا در مکالمه مرور کن). کیم در این خط چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l12
options:
  - id: a
    label: سفارش می‌دهد
  - id: b
    label: خودش را معرفی می‌کند و می‌گوید از کرهٔ جنوبی آمده است
  - id: c
    label: دربارهٔ علی سؤال می‌پرسد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در این خط سفارشی داده نمی‌شود.
  c: سؤال دربارهٔ علی مربوط به بخش قبلی مکالمه است.
feedback:
  f1Fa: این خط یک معرفی کوتاه کامل است.
  f2HintFa: در این خط هم «はじめまして» هست و هم «から きました».
  f3ExplainFa: کیم خودش را معرفی می‌کند و می‌گوید از کرهٔ جنوبی آمده است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-kara-kimashita` · `chrk-hajimemashite`
- صوت: —
- Hint (F2): در این خط هم «はじめまして» هست و هم «から きました».

### سؤال `ex-fm01-g5-order-1` — word-order (چیدن قطعه‌ها به ترتیب) · d۲ · practice
```yaml ex:ex-fm01-g5-order-1
op: keep
id: ex-fm01-g5-order-1
type: word-order
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از کرهٔ جنوبی آمده‌ام» را بساز.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: k1
    ja: かんこくから
  - id: k2
    ja: きました
correctOrder:
  - k1
  - k2
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: اول نام مکان و から را بیاور؛ بعد فعل را قرار بده.
  f2HintFa: در این ساخت، から پس از نام مکان می‌آید.
  f3ExplainFa: «かんこくから きました» یعنی «از کرهٔ جنوبی آمده‌ام».
assessmentRole: practice
referenceBlockId: blk-g5-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): در این ساخت، から پس از نام مکان می‌آید.

### سؤال `ex-fm01-g5-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g5-prod-1
op: keep
id: ex-fm01-g5-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از ایران آمده‌ام» را بساز.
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
  - id: i1
    ja: イランから
  - id: i2
    ja: きました。
acceptedChipOrder:
  - i1
  - i2
distractorRationaleFa: {}
feedback:
  f1Fa: 'فقط دو تکه لازم داری: مکان + از، و فعل.'
  f2HintFa: اول نام کشور همراه ذرهٔ «از»، بعد فعلِ آمدن.
  f3ExplainFa: 'جملهٔ درست: «イランから きました».'
assessmentRole: practice
referenceBlockId: blk-g5-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): اول نام کشور همراه ذرهٔ «از»، بعد فعلِ آمدن.
