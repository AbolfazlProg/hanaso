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
titleFa: 「هم» — も
objectiveFa: 'با も بگو «او هم مثل قبلی است»: キムさんも ちゅうごくじんですか'
knowledge:
  taughtHere:
    - gr-mo
  cumulativeBeforeCount: 314
  cumulativeCount: 289
---

# ایستگاه ۱۲ — 「هم» — も

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: با も بگو «او هم مثل قبلی است»: キムさんも ちゅうごくじんですか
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
questionFa: جملهٔ خط ۶ را با خط ۹ مقایسه کن — も چه چیزی را عوض کرد؟
options:
  - id: a
    label: '«هم» را می‌رساند: مثل سورا'
  - id: b
    label: پرسش را مؤدبانه می‌کند
  - id: c
    label: جمله را منفی می‌کند
correctOptionId: a
assessesConcepts:
  - gr-desu-identity
  - gr-desu-qa
explainFa: わたしは ちゅうごくじんです (من چینی‌ام) → キムさんも ちゅうごくじんですか (کیم هم چینی است؟) — も جای は می‌نشیند و «افزودن به همان گروه» را می‌رساند.
```

## بلوک 3 · `blk-g3-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g3-rule
kind: rule-card
id: blk-g3-rule
patternJa: AもBです
titleFa: افزودن به گروه
bodyFa: 'جای は، も بنشان = «این هم همان چیزِ قبلی است». キムさんも = «کیم هم» — با هم نمی‌آیند: یا は یا も.'
structureTable:
  headers:
    - با は
    - با も
  rows:
    - - 'キムさんは ちゅうごくじんですか (دربارهٔ کیم: چینی است؟)'
      - キムさんも ちゅうごくじんですか (کیم هم چینی است؟)
```

جدول ساختار (dir=rtl):

| با は | با も |
| --- | --- |
| キムさんは ちゅうごくじんですか (دربارهٔ کیم: چینی است؟) | キムさんも ちゅうごくじんですか (کیم هم چینی است؟) |


## بلوک 4 · `blk-g3-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g3-examples
kind: example-set
id: blk-g3-examples
examples:
  - id: g3-ex-1
    role: anchor
    ja: キムさんも ちゅうごくじんですか。
    reading: kim-san mo chuugokujin desu ka.
    fa: کیم هم چینی است؟
    whyFa: از مکالمه (خط ۹) — یامادا کیم را به گروهِ سورا اضافه می‌کند.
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
    reading: ari-san mo sensee desu ka.
    fa: علی هم استاد است؟
    whyFa: بافت تازه با واژه‌های آشنا.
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
promptFa: 'جای خالی: «کیم هم چینی است؟»'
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
  b: は = «دربارهٔ» — معنی «هم» نمی‌دهد.
  c: か فقط پایان پرسش است؛ این‌جا داخل جمله است.
feedback:
  f1Fa: «هم» با も است.
  f2HintFa: یامادا فکر می‌کند کیم مثل سورا چینی است.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-g3-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): یامادا فکر می‌کند کیم مثل سورا چینی است.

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
promptFa: 'بساز: «من هم دانشجوام» (がくせい = دانشجو)'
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
    ja: がくせい
  - id: g3
    ja: です
acceptedChipOrder:
  - g1
  - g2
  - g3
distractorRationaleFa: null
feedback:
  f1Fa: も جای は را می‌گیرد — با هم نمی‌آیند.
  f2HintFa: بعد از «موضوع + هم»، هویت می‌آید و جمله با پایان‌بندی مؤدب بسته می‌شود.
  f3ExplainFa: わたしも がくせいです = من هم دانشجوام.
assessmentRole: practice
referenceBlockId: blk-g3-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): بعد از «موضوع + هم»، هویت می‌آید و جمله با پایان‌بندی مؤدب بسته می‌شود.
