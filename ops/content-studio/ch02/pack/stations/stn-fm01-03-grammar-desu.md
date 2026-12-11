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
titleFa: جملهٔ سادهٔ «X هست Y» — AはBです
objectiveFa: با الگوی «AはBです» یک جملهٔ ساده دربارهٔ خودت یا دیگران بساز.
knowledge:
  taughtHere:
    - gr-desu-identity
    - identity-statement
  cumulativeBeforeCount: 298
  cumulativeCount: 290
---

# ایستگاه ۳ — جملهٔ سادهٔ «X هست Y» — AはBです

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: با الگوی «AはBです» یک جملهٔ ساده دربارهٔ خودت یا دیگران بساز.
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
titleFa: 'جملهٔ هویت: «A، B است»'
bodyFa: 'با این الگو دربارهٔ یک شخص یا چیز حرف می‌زنی: اول موضوع را می‌آوری، بعد は را می‌گذاری، سپس هویت یا نقش را می‌گویی و در پایان です می‌آید. は در این کاربرد «وا» خوانده می‌شود و موضوع جمله را نشان می‌دهد؛ آن را همیشه معادل دقیق فاعل فارسی ندان.'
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
      - イランじん
      - です
persianBridgeFa: 'در این الگوی ساده، ترتیب ژاپنی برای فارسی‌زبان‌ها نسبتاً آشناست: موضوع، سپس اطلاعاتی که دربارهٔ آن می‌دهیم و در پایان です. توجه کن که این شباهت را نباید به همهٔ ساخت‌های ژاپنی تعمیم داد. عبارت «だいがくの せんせい» در خط ۸ به معنی «استاد دانشگاه» است؛ ذرهٔ の در این فصل به‌طور مستقل آموزش داده نمی‌شود.'
```

جدول ساختار (dir=ltr):

| A (موضوع) | は | B (هویت) | です |
| --- | --- | --- | --- |
| わたし | は | にほんじん | です |
| ソラさん | は | ちゅうごくじん | です |
| アリさん | は | イランじん | です |


## بلوک 3 · `blk-g1-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g1-examples
kind: example-set
id: blk-g1-examples
examples:
  - id: g1-ex-1
    role: anchor
    ja: わたしは にほんじんです。
    reading: watashi wa nihonjin desu
    fa: من ژاپنی هستم.
    whyFa: این جمله از خود مکالمه (خط ۳) آمده و نمونهٔ کامل همین الگو است.
    lineRef: s-first-meeting-01-l3
  - id: g1-ex-2
    role: near
    ja: ソラさんは ちゅうごくじんです。
    reading: sora-san wa chuugokujin desu
    fa: سورا-سان چینی است.
    whyFa: ساخت جمله همان است؛ فقط موضوع و ملیت تغییر کرده‌اند.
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
    fa: ... ایرانی است/هستم.
    whyFa: حالا نوبت توست؛ جای خالی را با یک نام پر کن.
    selfExplainFa: جای خالی را با نام دلخواه پر کن و جمله را یک‌بار بلند بخوان.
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
promptFa: جملهٔ «من چینی هستم» را مرتب کن.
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
  f1Fa: اول بگو دربارهٔ چه کسی حرف می‌زنی، بعد هویت را بگو؛ پایان‌بندی مؤدبانه همیشه آخر جمله می‌آید.
  f2HintFa: ضمیرِ «من» اول می‌آید و پایان‌بندی مؤدبانه همیشه آخر این جمله می‌نشیند.
  f3ExplainFa: 'جملهٔ درست: «わたしは ちゅうごくじんです» یعنی «من چینی هستم».'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): ضمیرِ «من» اول می‌آید و پایان‌بندی مؤدبانه همیشه آخر این جمله می‌نشیند.

## بلوک 5 · `blk-g1-input` — structured-input (ورودی ساختاریافته)
```yaml blk:blk-g1-input
kind: structured-input
id: blk-g1-input
questionFa: طبق خط ۸، شغل علی-سان چیست؟
lineRef: s-first-meeting-01-l8
assessesConcepts:
  - gr-desu-identity
  - voc-sensee
  - voc-daigaku
options:
  - id: a
    label: استاد دانشگاه
  - id: b
    label: دانشجوی دانشگاه
  - id: c
    label: مدیر دانشگاه
correctOptionId: a
explainFa: «だいがく» یعنی «دانشگاه» و «せんせい» یعنی «معلم یا استاد». عبارت «だいがくの せんせい» در این مکالمه یعنی «استاد دانشگاه». ذرهٔ の در این فصل به‌صورت مستقل آموزش داده نمی‌شود.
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
promptFa: 'جای خالی را کامل کن: «علی-سان ایرانی است.»'
promptJa: アリさんは イランじん ___。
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
  - イランじん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ですか» جمله را به سؤال تبدیل می‌کند، اما اینجا جمله خبری است.
  c: «ですね» برای تأیید یا بازگوییِ چیزی است که گوینده آن را فهمیده؛ اینجا فقط هویت علی را بیان می‌کنیم.
feedback:
  f1Fa: این جمله خبری است؛ نه سؤال است و نه تأیید.
  f2HintFa: برای گفتن «A، B است»، پایان‌بندی مؤدبانهٔ جملهٔ خبری در جای خالی می‌نشیند.
  f3ExplainFa: 'جملهٔ درست: «アリさんは イランじんです»؛ یعنی «علی-سان ایرانی است».'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): برای گفتن «A، B است»، پایان‌بندی مؤدبانهٔ جملهٔ خبری در جای خالی می‌نشیند.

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
promptFa: جملهٔ «من ایرانی هستم» را بساز.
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
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب جمله از الگو: موضوع، بعد هویت، بعد پایان جمله.'
  f2HintFa: اول ضمیر «من»، بعد «ایرانی»؛ پایان‌بندی مؤدبانه هم در آخر می‌آید.
  f3ExplainFa: 'جملهٔ درست: «わたしは イランじんです».'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): اول ضمیر «من»، بعد «ایرانی»؛ پایان‌بندی مؤدبانه هم در آخر می‌آید.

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
  f1Fa: قطعه‌ها را به ترتیب جملهٔ ژاپنی بچین.
  f2HintFa: اول چیپِ نام، بعد نشانهٔ موضوع، سپس «دانشجو» و در پایان، پایان‌بندی مؤدبانه.
  f3ExplainFa: 'جملهٔ درست: «アリさんは せんせいです»؛ یعنی «علی-سان استاد است».'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): اول چیپِ نام، بعد نشانهٔ موضوع، سپس «دانشجو» و در پایان، پایان‌بندی مؤدبانه.
