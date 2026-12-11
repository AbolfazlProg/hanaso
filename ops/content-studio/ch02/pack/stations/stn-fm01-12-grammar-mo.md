---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-12-grammar-mo
  type: grammar
  order: 12
  core: true
  prerequisites:
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l6
    - s-first-meeting-01-l9
  objectiveCode: identity-question
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-mo
titleFa: «هم» — も
objectiveFa: با も بگویی «این هم مثل قبلی است».
knowledge:
  taughtHere:
    - gr-mo
  cumulativeBeforeCount: 314
  cumulativeCount: 289
---

# ایستگاه ۱۲ — «هم» — も

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: با も بگویی «این هم مثل قبلی است».
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l6` · `s-first-meeting-01-l9`
- در این ایستگاه تدریس می‌شود: `gr-mo`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g3-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g3-dialogue
kind: dialogue-player
id: blk-g3-dialogue
lineTeaching: true
focusLineRefs:
  - s-first-meeting-01-l9
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g3-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g3-discovery
kind: guided-discovery
id: blk-g3-discovery
displayLineRef: s-first-meeting-01-l9
highlightSurfaces:
  - キムさんも
compareLineRef: s-first-meeting-01-l6
questionFa: خط ۶ و خط ۹ را مقایسه کن. «も» چه معنایی اضافه کرده است؟
options:
  - id: a
    label: نشان می‌دهد این نفر هم مثل قبلی‌ها در همان دسته است
  - id: b
    label: جمله را مودبانه‌تر کرده است
  - id: c
    label: جمله را منفی کرده است
correctOptionId: a
assessesConcepts:
  - gr-desu-identity
  - gr-desu-qa
explainFa: در خط ۶، سورا می‌گوید «من چینی هستم». در خط ۹، یامادا می‌پرسد «キムさんも ちゅうごくじんですか»؛ یعنی «آیا کیم هم چینی است؟». پس も معنی «هم/نیز» می‌دهد و در این الگوی ساده به‌جای は می‌آید.
```

## بلوک 3 · `blk-g3-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g3-rule
kind: rule-card
id: blk-g3-rule
patternJa: AもBです
titleFa: وقتی کسی/چیزی «هم» مثل قبلی است
bodyFa: وقتی می‌خواهی بگویی «A هم B است»، در این الگوی ساده به‌جای は از も استفاده می‌کنی. も نشان می‌دهد A نیز به همان گروه یا دسته‌ای تعلق دارد که پیش‌تر درباره‌اش صحبت شده است. در این ساخت، は و も را پشت سر هم نمی‌آوریم؛ یکی را متناسب با معنی جمله انتخاب می‌کنیم.
structureTable:
  headers:
    - با は
    - با も
  rows:
    - - キムさんは ちゅうごくじんですか (آیا کیم چینی است؟)
      - キムさんも ちゅうごくじんですか (آیا کیم هم چینی است؟)
```

جدول ساختار (dir=rtl):

| با は | با も |
| --- | --- |
| キムさんは ちゅうごくじんですか (آیا کیم چینی است؟) | キムさんも ちゅうごくじんですか (آیا کیم هم چینی است؟) |


## بلوک 4 · `blk-g3-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g3-examples
kind: example-set
id: blk-g3-examples
examples:
  - id: g3-ex-1
    role: anchor
    ja: キムさんも ちゅうごくじんですか。
    reading: kim-san mo chuugokujin desu ka.
    fa: آیا کیم-سان هم چینی است؟
    whyFa: این جمله از خط ۹ مکالمه است. یامادا حدس می‌زند کیم نیز مانند سورا چینی باشد.
    lineRef: s-first-meeting-01-l9
  - id: g3-ex-2
    role: near
    ja: わたしも がくせいです。
    reading: watashi mo gakusee desu.
    fa: من هم دانشجوام. (がくせい = دانشجو)
    whyFa: همان قاب دربارهٔ خودت.
  - id: g3-ex-3
    role: varied
    ja: アリさんも せんせいですか。
    reading: ari-san mo sensei desu ka.
    fa: آیا علی-سان هم استاد است؟
    whyFa: این سؤال وقتی طبیعی است که پیش‌تر دربارهٔ استاد بودنِ شخص دیگری صحبت شده باشد؛ در این صورت می‌پرسیم علی-سان هم استاد است یا نه.
```

## بلوک 5 · `blk-g3-drill` — exercise (تمرین)
```yaml blk:blk-g3-drill
kind: exercise
id: blk-g3-drill
exerciseIds:
  - ex-fm01-g3-cloze-1
  - ex-fm01-g3-prod-1
```

### سؤال `ex-fm01-g3-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-g3-cloze-1
op: keep
id: ex-fm01-g3-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: 'جای خالی را کامل کن: «کیم هم چینی است؟»'
promptJa: キムさん___ ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: も
  - id: b
    label: は
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - キムさん
  - null
  - ちゅうごくじんですか
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «は» فقط موضوع را نشان می‌دهد و معنی «هم» نمی‌دهد.
  c: «か» در پایان جملهٔ سؤال می‌آید، نه در جای خالی وسط جمله.
feedback:
  f1Fa: وقتی می‌خواهی بگویی «هم مثل قبلی»، از も استفاده می‌کنیم.
  f2HintFa: یامادا می‌خواهد بداند کیم هم مثل سورا چینی است یا نه.
  f3ExplainFa: 'جملهٔ درست: «キムさんも ちゅうごくじんですか».'
assessmentRole: practice
referenceBlockId: blk-g3-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): یامادا می‌خواهد بداند کیم هم مثل سورا چینی است یا نه.

### سؤال `ex-fm01-g3-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g3-prod-1
op: keep
id: ex-fm01-g3-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: اگر پیش‌تر دربارهٔ استاد بودنِ شخص دیگری صحبت کرده‌ایم، جملهٔ «من هم استاد هستم» را بساز.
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
  - id: g1
    ja: わたしも
  - id: g2
    ja: せんせい
  - id: g3
    ja: です。
acceptedChipOrder:
  - g1
  - g2
  - g3
distractorRationaleFa: {}
feedback:
  f1Fa: اینجا می‌خواهی خودت را به همان گروه اضافه کنی.
  f2HintFa: برای رساندن معنی «من هم»، ضمیر را همراه ذرهٔ «هم» در ابتدای جمله بیاور.
  f3ExplainFa: «わたしも せんせいです» یعنی «من هم استاد هستم».
assessmentRole: practice
referenceBlockId: blk-g3-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): برای رساندن معنی «من هم»، ضمیر را همراه ذرهٔ «هم» در ابتدای جمله بیاور.
