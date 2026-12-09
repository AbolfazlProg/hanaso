---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-03-grammar-desu
  type: grammar
  order: 3
  core: true
  prerequisites:
    - stn-fm01-02-vocab
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l6
    - s-first-meeting-01-l8
  objectiveCode: identity-statement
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
titleFa: الگوی «X هست Y» — AはBです
objectiveFa: 'جملهٔ هویت را بفهم و بساز: わたしは にほんじんです'
knowledge:
  taughtHere:
    - gr-desu-identity
    - identity-statement
  cumulativeBeforeCount: 298
  cumulativeCount: 290
---

# ایستگاه ۳ — الگوی «X هست Y» — AはBです

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: جملهٔ هویت را بفهم و بساز: わたしは にほんじんです
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l6` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `gr-desu-identity` · `identity-statement`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g1-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g1-dialogue
kind: dialogue-player
id: blk-g1-dialogue
lineTeaching: true
focusLineRefs:
  - s-first-meeting-01-l3
  - s-first-meeting-01-l6
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g1-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g1-rule
kind: rule-card
id: blk-g1-rule
patternJa: AはBです
titleFa: گزارهٔ هویت
bodyFa: '«A هست B»: A (موضوع) + は (علامت موضوع) + B (هویت) + です (پایان مؤدبانه). は اینجا wa خوانده می‌شود.'
structureTable:
  dir: ltr
  headers:
    - A (موضوع)
    - は
    - B (هویت)
    - です
  rows:
    - - わたし
      - は
      - にほんじん
      - です
    - - ソラさん
      - は
      - ちゅうごくじん
      - です
    - - アリさん
      - は
      - だいがくの せんせい
      - です
persianBridgeFa: 'ترتیب فارسی و ژاپنی این‌جا یکی است: «من ژاپنی‌ام» — موضوع اول، «هستم» آخر.'
```

جدول ساختار (dir=ltr):

| A (موضوع) | は | B (هویت) | です |
| --- | --- | --- | --- |
| わたし | は | にほんじん | です |
| ソラさん | は | ちゅうごくじん | です |
| アリさん | は | だいがくの せんせい | です |


## بلوک 3 · `blk-g1-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g1-examples
kind: example-set
id: blk-g1-examples
examples:
  - id: g1-ex-1
    role: anchor
    ja: わたしは にほんじんです。
    reading: watashi wa nihonjin desu
    fa: من ژاپنی‌ام.
    whyFa: از خود مکالمه (خط ۳) — لنگر الگو.
    lineRef: s-first-meeting-01-l3
  - id: g1-ex-2
    role: near
    ja: ソラさんは ちゅうごくじんです。
    reading: sora-san wa chuugokujin desu
    fa: سورا چینی است.
    whyFa: همان قاب، شخص سوم.
    lineRef: s-first-meeting-01-l6
  - id: g1-ex-3
    role: varied
    ja: アリさんは だいがくの せんせいです。
    reading: ari-san wa daigaku no sensee desu
    fa: علی استاد دانشگاه است.
    whyFa: 'بافت تازه: شغل با ترکیب の.'
    lineRef: s-first-meeting-01-l8
  - id: g1-ex-4
    role: faded
    ja: ___は イランじんです。
    reading: … wa iranjin desu
    fa: … ایرانی است.
    whyFa: جای خالی = خودت! [نام]は イランじんです。
    selfExplainFa: جای خالی را با نام خودت پر کن و بلند بگو.
```

## بلوک 4 · `blk-g1-engage-1` — exercise (تمرین)
```yaml blk:blk-g1-engage-1
kind: exercise
id: blk-g1-engage-1
exerciseIds:
  - ex-fm01-g1-order-1
```

### سؤال `ex-fm01-g1-order-1` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-g1-order-1
op: keep
id: ex-fm01-g1-order-1
type: word-order
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: 'کلمات را بچین: «من چینی‌ام»'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: c1
    ja: わたしは
  - id: c2
    ja: ちゅうごくじん
  - id: c3
    ja: です
correctOrder:
  - c1
  - c2
  - c3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب درست: اول موضوع، بعد هویت — پایان‌بندی مؤدانه در انتها.'
  f2HintFa: «من» اول می‌آید و は بعدش؛ پایان‌بندی مؤدانه همیشه آخر است.
  f3ExplainFa: わたしは ちゅうごくじんです = من چینی‌ام (AはBです).
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): «من» اول می‌آید و は بعدش؛ پایان‌بندی مؤدانه همیشه آخر است.

## بلوک 5 · `blk-g1-input` — structured-input (ورودی ساختاریافته)
```yaml blk:blk-g1-input
kind: structured-input
id: blk-g1-input
questionFa: در خط ۸، چه کسی せんせい است؟
lineRef: s-first-meeting-01-l8
assessesConcepts:
  - gr-desu-identity
  - voc-sensee
  - voc-daigaku
options:
  - id: a
    label: علی
  - id: b
    label: یامادا
  - id: c
    label: سورا
correctOptionId: a
explainFa: アリさんは だいがくの せんせいです — الگوی AはBです دربارهٔ علی.
```

## بلوک 6 · `blk-g1-drill` — exercise (تمرین)
```yaml blk:blk-g1-drill
kind: exercise
id: blk-g1-drill
exerciseIds:
  - ex-fm01-g1-cloze-1
  - ex-fm01-g1-prod-1
  - ex-fm01-g1-prod-2
```

### سؤال `ex-fm01-g1-cloze-1` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g1-cloze-1
op: keep
id: ex-fm01-g1-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «علی استاد دانشگاه است»'
promptJa: アリさんは だいがくの せんせい ___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですか
  - id: b
    label: です
  - id: c
    label: ですね
correctOptionId: b
clozeTokens:
  - アリさんは
  - だいがくの
  - せんせい
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ですか پرسش می‌سازد — این جمله خبری است.
  c: ですね = تأیید شنیده‌ها — این‌جا معرفی است نه تأیید.
feedback:
  f1Fa: این جمله معرفیِ خبری است — نه پرسش، نه تأیید؛ پایانهٔ خبری ساده کافی است.
  f2HintFa: پرسش نیست و چیزی را تأیید هم نمی‌کند — همان پایان‌بندی سادهٔ الگو.
  f3ExplainFa: 'AはBです — جملهٔ خبری: アリさんは だいがくの せんせいです。'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): پرسش نیست و چیزی را تأیید هم نمی‌کند — همان پایان‌بندی سادهٔ الگو.

### سؤال `ex-fm01-g1-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g1-prod-1
op: keep
id: ex-fm01-g1-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: 'بساز: «من ایرانی‌ام»'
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
  - id: p1
    ja: わたしは
  - id: p2
    ja: イランじん
  - id: p3
    ja: です
acceptedChipOrder:
  - p1
  - p2
  - p3
distractorRationaleFa: null
feedback:
  f1Fa: یک چیپ اضافه داری — این جمله خبری است.
  f2HintFa: 'سه چیپ کافی است: موضوع + هویت + پایان‌بندی.'
  f3ExplainFa: わたしは イランじんです — الگوی AはBです.
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): سه چیپ کافی است: موضوع + هویت + پایان‌بندی.

### سؤال `ex-fm01-g1-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g1-prod-2
op: keep
id: ex-fm01-g1-prod-2
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: 'بساز: «[نام تو] دانشجو است» — جای نام، چیپ نام را بگذار'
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
    ja: ___NAME___
  - id: n2
    ja: は
  - id: n3
    ja: がくせい
  - id: n4
    ja: です
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب: نام، بعد علامت موضوع، بعد هویت، و پایانهٔ مؤدبانه آخر.'
  f2HintFa: واژهٔ «دانشجو» همان هویتِ توست — الگو را با همان سه جزءِ دیگر کامل کن.
  f3ExplainFa: '[نام]さんは がくせいです — معرفی کامل خودت!'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): واژهٔ «دانشجو» همان هویتِ توست — الگو را با همان سه جزءِ دیگر کامل کن.
