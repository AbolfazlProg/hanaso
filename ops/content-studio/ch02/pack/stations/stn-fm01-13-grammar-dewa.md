---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-13-grammar-dewa
  type: grammar
  order: 13
  core: true
  prerequisites:
    - stn-fm01-12-grammar-mo
  lineRefs:
    - s-first-meeting-01-l10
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
    - gr-fm01-dewa-arimasen
    - s-line-fm01-l10
titleFa: «نیست» — では ありません
objectiveFa: یک حدس نادرست را مودبانه رد کنی و جواب درست را بگویی.
knowledge:
  taughtHere:
    - gr-dewa-arimasen
  cumulativeBeforeCount: 315
  cumulativeCount: 289
---

# ایستگاه ۱۳ — «نیست» — では ありません

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: یک حدس نادرست را مودبانه رد کنی و جواب درست را بگویی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-12-grammar-mo`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `gr-dewa-arimasen`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g4-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g4-dialogue
kind: dialogue-player
id: blk-g4-dialogue
focusLineRefs:
  - s-first-meeting-01-l10
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g4-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g4-discovery
kind: guided-discovery
id: blk-g4-discovery
displayLineRef: s-first-meeting-01-l10
highlightSurfaces:
  - では
  - ありません
questionFa: سورا چطور می‌گوید «کیم چینی نیست»؟
options:
  - id: a
    label: با では ありません
  - id: b
    label: با か
  - id: c
    label: با も
correctOptionId: a
assessesConcepts:
  - gr-desu-qa
  - gr-mo
explainFa: '«キムさんは ちゅうごくじんでは ありません» یعنی «کیم-سان چینی نیست». سورا در جملهٔ بعدی اطلاعات درست را می‌گوید: «かんこくじんです»؛ یعنی «اهل کرهٔ جنوبی است».'
```

## بلوک 3 · `blk-g4-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g4-rule
kind: rule-card
id: blk-g4-rule
patternJa: AはBでは ありません
titleFa: 'نفی مودبانه: «A، B نیست»'
bodyFa: 'برای منفی‌کردن جملهٔ هویتیِ مودبانه، در این فصل به‌جای です از では ありません استفاده می‌کنیم: «AはBです» یعنی «A، B است» و «AはBでは ありません» یعنی «A، B نیست». اگر لازم باشد، می‌توانی پس از رد کردن اطلاعات نادرست، شکل درست آن را هم بیان کنی.'
structureTable:
  headers:
    - جملهٔ مثبت
    - جملهٔ منفی
  rows:
    - - かんこくじんです (اهل کرهٔ جنوبی است)
      - ちゅうごくじんでは ありません (چینی نیست)
    - - せんせいです (استاد است)
      - せんせいでは ありません (استاد نیست)
persianBridgeFa: 'در فارسی هم می‌توانیم بگوییم: «چینی نیست؛ اهل کرهٔ جنوبی است». در این پاسخ، ابتدا حدس نادرست را رد می‌کنیم و سپس اطلاعات درست را می‌گوییم.'
```

جدول ساختار (dir=rtl):

| جملهٔ مثبت | جملهٔ منفی |
| --- | --- |
| かんこくじんです (اهل کرهٔ جنوبی است) | ちゅうごくじんでは ありません (چینی نیست) |
| せんせいです (استاد است) | せんせいでは ありません (استاد نیست) |


## بلوک 4 · `blk-g4-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g4-examples
kind: example-set
id: blk-g4-examples
examples:
  - id: g4-ex-1
    role: anchor
    ja: キムさんは ちゅうごくじんでは ありません。かんこくじんです。
    reading: kim-san wa chuugokujin dewa arimasen. kankokujin desu.
    fa: کیم-سان چینی نیست؛ اهل کرهٔ جنوبی است.
    whyFa: 'این جمله از خط ۱۰ مکالمه است: ابتدا حدس نادرست رد می‌شود و سپس ملیت درست گفته می‌شود.'
    lineRef: s-first-meeting-01-l10
  - id: g4-ex-2
    role: near
    ja: わたしは せんせいでは ありません。がくせいです。
    reading: watashi wa sensee dewa arimasen. gakusee desu.
    fa: من استاد نیستم. دانشجوام.
    whyFa: همان قاب دربارهٔ خودت (がくせい = دانشجو).
  - id: g4-ex-3
    role: faded
    ja: わたしは ___。イランじんです。
    reading: watashi wa … . iranjin desu.
    fa: من ... نیستم؛ ایرانی هستم.
    whyFa: جای خالی را با یک ملیتِ دیگر از واژه‌های این فصل پر کن.
    selfExplainFa: مثلاً می‌توانی «にほんじんでは ありません» را قرار بدهی و جمله را کامل بخوان.
```

## بلوک 5 · `blk-g4-drill` — exercise (تمرین)
```yaml blk:blk-g4-drill
kind: exercise
id: blk-g4-drill
exerciseIds:
  - ex-fm01-g4-cloze-1
  - ex-fm01-g4-prod-1
```

### سؤال `ex-fm01-g4-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-g4-cloze-1
op: keep
id: ex-fm01-g4-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: 'جای خالی را کامل کن: «کیم چینی نیست؛ اهل کرهٔ جنوبی است.»'
promptJa: キムさんは ちゅうごくじん___。かんこくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ですか
  - id: c
    label: では ありません
correctOptionId: c
clozeTokens:
  - キムさんは
  - ちゅうごくじん
  - null
  - 。
  - かんこくじんです
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «です» جمله را مثبت می‌کند، اما جمله باید منفی باشد.
  b: «ですか» سؤال می‌سازد، نه جملهٔ خبری منفی.
feedback:
  f1Fa: جملهٔ اول باید بگوید «چینی نیست».
  f2HintFa: برای نفی مودبانه، شکل منفیِ پایان‌بندی را به‌جای شکل مثبت در جای خالی بگذار.
  f3ExplainFa: 'جملهٔ درست: «キムさんは ちゅうごくじんでは ありません。かんこくじんです».'
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): برای نفی مودبانه، شکل منفیِ پایان‌بندی را به‌جای شکل مثبت در جای خالی بگذار.

### سؤال `ex-fm01-g4-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-g4-prod-1
op: keep
id: ex-fm01-g4-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: جملهٔ «ژاپنی نیستم؛ ایرانی هستم» را بساز.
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
    ja: にほんじん
  - id: n2
    ja: では
  - id: n3
    ja: ありません。
  - id: n4
    ja: イランじんです。
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: {}
feedback:
  f1Fa: ابتدا بگو ژاپنی نیستی و بعد ملیت درست را بیان کن.
  f2HintFa: برای نفی مودبانه از شکل منفیِ پایان‌بندی و برای جملهٔ مثبت از شکل مثبتش استفاده کن.
  f3ExplainFa: «にほんじんでは ありません。イランじんです» یعنی «ژاپنی نیستم؛ ایرانی هستم».
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): برای نفی مودبانه از شکل منفیِ پایان‌بندی و برای جملهٔ مثبت از شکل مثبتش استفاده کن.
