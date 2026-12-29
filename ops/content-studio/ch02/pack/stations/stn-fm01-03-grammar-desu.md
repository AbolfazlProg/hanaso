---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-03-grammar-desu
  type: grammar
  order: 4
  core: true
  prerequisites:
    - stn-fm01-nationality
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l6
    - s-first-meeting-01-l8
  objectiveCode: gr-desu-identity
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-desu-identity
titleFa: جملهٔ خبری — AはBです
objectiveFa: یک جملهٔ سادهٔ خبری برای معرفی هویت بساز.
knowledge:
  taughtHere:
    - gr-desu-identity
  cumulativeBeforeCount: 575
  cumulativeCount: 566
---

# ایستگاه ۴ — جملهٔ خبری — AはBです

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: یک جملهٔ سادهٔ خبری برای معرفی هویت بساز.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l6` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `gr-desu-identity`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g4-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g4-dialogue
kind: dialogue-player
id: blk-g4-dialogue
focusLineRefs:
  - s-first-meeting-01-l3
  - s-first-meeting-01-l6
  - s-first-meeting-01-l8
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g4-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g4-rule
kind: rule-card
id: blk-g4-rule
patternJa: A は B です
titleFa: دربارهٔ A، اطلاعات B را می‌دهم
bodyFa: は موضوع جمله را مشخص می‌کند و です جمله را مؤدبانه و خبری می‌کند. در این نقش، は «وا» خوانده می‌شود.
structureTable:
  headers:
    - A (موضوع)
    - は
    - B (هویت)
    - です
  rows:
    - - わたし
      - は
      - イランじん
      - です
  dir: ltr
```

جدول ساختار (dir=ltr):

| A (موضوع) | は | B (هویت) | です |
| --- | --- | --- | --- |
| わたし | は | イランじん | です |


## بلوک 3 · `blk-g4-structured` — structured-input (ورودی ساختاریافته)
```yaml blk:blk-g4-structured
kind: structured-input
id: blk-g4-structured
questionFa: در جملهٔ «わたしは イランじんです» کدام بخش موضوع جمله را مشخص می‌کند؟
lineRef: s-first-meeting-01-l3
options:
  - id: a
    label: わたし
  - id: b
    label: は
  - id: c
    label: です
correctOptionId: b
explainFa: は موضوع جمله را مشخص می‌کند و در این نقش «وا» خوانده می‌شود.
assessesConcepts:
  - gr-desu-identity
```

## بلوک 4 · `blk-g4-drill` — exercise (تمرین)
```yaml blk:blk-g4-drill
kind: exercise
id: blk-g4-drill
exerciseIds:
  - ex-fm01-g4-order
  - ex-fm01-g4-cloze-ha
  - ex-fm01-g4-cloze-desu
  - ex-fm01-g4-meaning
  - ex-fm01-g4-ha-role
  - ex-fm01-g4-prod
```

### سؤال `ex-fm01-g4-order` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-g4-order
op: keep
id: ex-fm01-g4-order
type: word-order
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: قطعات را برای ساختن «من ایرانی‌ام» مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: g1
    ja: わたしは
  - id: g2
    ja: イランじん
  - id: g3
    ja: です
correctOrder:
  - g1
  - g2
  - g3
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول موضوع، بعد اطلاعات، آخر پایان‌بندی مؤدبانه.
  f2HintFa: موضوع اول می‌آید؛ پایان‌بندی مؤدبانه همیشه آخر است.
  f3ExplainFa: わたしは イランじんです = من ایرانی‌ام (AはBです).
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): موضوع اول می‌آید؛ پایان‌بندی مؤدبانه همیشه آخر است.

### سؤال `ex-fm01-g4-cloze-ha` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g4-cloze-ha
op: keep
id: ex-fm01-g4-cloze-ha
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «من ایرانی‌ام»'
promptJa: わたし___イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - わたし
  - null
  - イランじんです。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند نام است و بعد از わたし نمی‌آید.
  c: です پایان جمله است، نه نشانهٔ موضوع.
production: null
feedback:
  f1Fa: بعد از わたし، نشانه‌ای می‌آید که موضوع جمله را مشخص می‌کند.
  f2HintFa: همان نشانه‌ای که «وا» خوانده می‌شود.
  f3ExplainFa: わたしは = «دربارهٔ من…». は موضوع جمله را مشخص می‌کند و در این نقش «وا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): همان نشانه‌ای که «وا» خوانده می‌شود.

### سؤال `ex-fm01-g4-cloze-desu` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g4-cloze-desu
op: keep
id: ex-fm01-g4-cloze-desu
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «علی استاد است»'
promptJa: アリさんは せんせい___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: です
  - id: c
    label: じん
correctOptionId: b
clozeTokens:
  - アリさんは せんせい
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: は بعد از موضوع می‌آید، نه در پایان جمله.
  c: じん بخش واژهٔ ملیت است، نه پایان جمله.
production: null
feedback:
  f1Fa: جمله خبری و مؤدبانه است؛ به پایان‌بندی نیاز دارد.
  f2HintFa: همان بخشی که در جملهٔ خبری قبلی هم آخر آمد؛ به پایان جمله دقت کن.
  f3ExplainFa: アリさんは せんせいです = علی استاد است.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): همان بخشی که در جملهٔ خبری قبلی هم آخر آمد؛ به پایان جمله دقت کن.

### سؤال `ex-fm01-g4-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g4-meaning
op: keep
id: ex-fm01-g4-meaning
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: 'جای خالی را پر کن: «سورا چینی است»'
promptJa: ソラさんは ちゅうごくじん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ですか
  - id: c
    label: ですね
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
  b: صورت پرسشی سؤال می‌سازد؛ این جمله خبری است.
  c: صورت تأییدی، تأیید می‌سازد نه خبر.
production: null
feedback:
  f1Fa: جمله خبری است، نه سؤال و نه تأیید.
  f2HintFa: همان پایان‌بندی سادهٔ الگو.
  f3ExplainFa: ソラさんは ちゅうごくじんです = سورا چینی است.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): همان پایان‌بندی سادهٔ الگو.

### سؤال `ex-fm01-g4-ha-role` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-g4-ha-role
op: keep
id: ex-fm01-g4-ha-role
type: response-select
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: は در این جمله چه کار می‌کند؟
promptJa: わたしは イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: موضوع جمله را مشخص می‌کند
  - id: b
    label: جمله را سؤال می‌کند
  - id: c
    label: جمله را منفی می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سؤال با ですか ساخته می‌شود، نه با は.
  c: منفی با では ありません ساخته می‌شود، نه با は.
production: null
feedback:
  f1Fa: به جایگاه は بعد از わたし نگاه کن.
  f2HintFa: は می‌گوید جمله دربارهٔ چه کسی است.
  f3ExplainFa: は موضوع جمله را مشخص می‌کند و در این نقش «وا» خوانده می‌شود. سؤال با か و منفی با では ありません ساخته می‌شود.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): は می‌گوید جمله دربارهٔ چه کسی است.

### سؤال `ex-fm01-g4-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g4-prod
op: keep
id: ex-fm01-g4-prod
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l6
difficulty: 2
promptFa: جملهٔ «سورا چینی است» را با قطعات بساز.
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
  - id: s1
    ja: ソラさんは
  - id: s2
    ja: ちゅうごくじん
  - id: s3
    ja: です
acceptedChipOrder:
  - s1
  - s2
  - s3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'ترتیب: نام و پسوند محترمانه، بعد نشانهٔ موضوع، بعد ملیت، آخر پایان‌بندی.'
  f2HintFa: نام و پسوند محترمانه اول می‌آید؛ پایان‌بندی آخر.
  f3ExplainFa: ソラさんは ちゅうごくじんです = سورا چینی است.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): نام و پسوند محترمانه اول می‌آید؛ پایان‌بندی آخر.

## بلوک 5 · `blk-g4-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g4-wrap
kind: wrap-up
id: blk-g4-wrap
titleFa: یک الگو، بی‌نهایت جمله
itemsFa:
  - A は B です = «A هست B». نام و اطلاعات را عوض کن، ساختار ثابت می‌ماند.
  - は در نقش نشانهٔ موضوع «وا» خوانده می‌شود.
```
