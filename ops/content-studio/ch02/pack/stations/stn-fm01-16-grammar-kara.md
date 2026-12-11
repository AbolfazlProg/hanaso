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
titleFa: خاستگاه — 〜から きました
objectiveFa: 'بگو از کجا آمده‌ای: かんこくから きました / イランから きました'
knowledge:
  taughtHere:
    - gr-kara-kimashita
    - origin-statement
  cumulativeBeforeCount: 321
  cumulativeCount: 290
---

# ایستگاه ۱۶ — خاستگاه — 〜から きました

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: بگو از کجا آمده‌ای: かんこくから きました / イランから きました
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
questionFa: در «از کره آمدم»، جای から کجاست؟
options:
  - id: a
    label: بعد از مکان، قبل از فعل
  - id: b
    label: اول جمله، قبل از مکان
  - id: c
    label: آخر جمله
assessesConcepts:
  - sov-bridge-persian
correctOptionId: a
explainFa: 'かんこく + から + きました = مکان + «از» + «آمد» — برعکس فارسی که «از» قبل از مکان می‌آید: ژاپنی می‌گوید «کره‌از آمدم».'
```

## بلوک 3 · `blk-g5-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g5-rule
kind: rule-card
id: blk-g5-rule
patternJa: 〜から きました
titleFa: خاستگاه
bodyFa: '[مکان] から きました = از [مکان] آمده‌ام. から بعد از مکان می‌نشیند و ました یعنی کار در گذشته انجام شده. هویت با です، خاستگاه با 〜から きました — دو کار متفاوت، هر دو درست.'
structureTable:
  headers:
    - هویت (です)
    - خاستگاه (から きました)
  rows:
    - - かんこくじんです (کره‌ای است)
      - かんこくから きました (از کره آمده)
persianBridgeFa: 'فارسی: «از تهران آمدم» — ژاپنی همان را برعکس می‌چیند: «تهران-از آمدم». فعل آخر است، مثل همیشه.'
```

جدول ساختار (dir=rtl):

| هویت (です) | خاستگاه (から きました) |
| --- | --- |
| かんこくじんです (کره‌ای است) | かんこくから きました (از کره آمده) |


## بلوک 4 · `blk-g5-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g5-examples
kind: example-set
id: blk-g5-examples
examples:
  - id: g5-ex-1
    role: anchor
    ja: かんこくから きました。
    reading: kankoku kara kimashita.
    fa: از کره آمده‌ام.
    whyFa: از مکالمه (خط ۱۲) — جملهٔ ورود کیم.
    lineRef: s-first-meeting-01-l12
  - id: g5-ex-2
    role: near
    ja: イランから きました。
    reading: iran kara kimashita.
    fa: از ایران آمده‌ام.
    whyFa: جملهٔ خودِ تو!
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
promptFa: 'گوش بده (خط ۱۲): کیم چه کرد؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l12
options:
  - id: a
    label: سفارش نوشیدنی داد
  - id: b
    label: خودش را کامل معرفی کرد و گفت از کره آمده
  - id: c
    label: از یامادا دربارهٔ علی پرسید
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: سفارش نوشیدنی نیست — یک آیینِ معرفی کامل شنیدید.
  c: این معرفیِ خودِ کیم است — پرسشی دربارهٔ علی در کار نیست.
feedback:
  f1Fa: 'معرفی کاملِ تازه‌وارد است: نام + خاستگاه + یوروشیکو.'
  f2HintFa: はじめまして را که شنیدی، معرفی است.
  f3ExplainFa: はじめまして、キムです。かんこくから きました。
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-kara-kimashita` · `chrk-hajimemashite`
- صوت: —
- Hint (F2): はじめまして را که شنیدی، معرفی است.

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
promptFa: 'بچین: «از کره آمدم»'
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
  f1Fa: مکان + から، بعد فعل.
  f2HintFa: 'برعکس فارسی: تکهٔ مکان + «از» اولِ جملهٔ ژاپنی می‌نشیند و فعل همیشه آخر.'
  f3ExplainFa: かんこくから きました = از کره آمدم.
assessmentRole: practice
referenceBlockId: blk-g5-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): برعکس فارسی: تکهٔ مکان + «از» اولِ جملهٔ ژاپنی می‌نشیند و فعل همیشه آخر.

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
promptFa: 'بساز: «از ایران آمده‌ام»'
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
    ja: きました
acceptedChipOrder:
  - i1
  - i2
distractorRationaleFa: null
feedback:
  f1Fa: دو تکه کافی است.
  f2HintFa: اول تکهٔ مکان، بعد فعلِ گذشتهٔ «آمدن».
  f3ExplainFa: イランから きました = از ایران آمدم — جملهٔ خودت!
assessmentRole: practice
referenceBlockId: blk-g5-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): اول تکهٔ مکان، بعد فعلِ گذشتهٔ «آمدن».
