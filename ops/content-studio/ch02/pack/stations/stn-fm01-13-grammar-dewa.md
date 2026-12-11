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
titleFa: نفی مؤدبانه — では ありません
objectiveFa: 'فرض غلط را مؤدبانه رد کن: ちゅうごくじんでは ありません'
knowledge:
  taughtHere:
    - gr-dewa-arimasen
  cumulativeBeforeCount: 315
  cumulativeCount: 289
---

# ایستگاه ۱۳ — نفی مؤدبانه — では ありません

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: فرض غلط را مؤدبانه رد کن: ちゅうごくじんでは ありません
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
questionFa: سورا فرض یامادا را چطور رد کرد؟
options:
  - id: a
    label: با では ありません — «نیست»
  - id: b
    label: با か — پرسش
  - id: c
    label: با も — «هم»
correctOptionId: a
assessesConcepts:
  - gr-desu-qa
  - gr-mo
explainFa: 'キムさんは ちゅうごくじんでは ありません = «کیم چینی نیست» — では ありません خودش پایان مؤدبانهٔ نفی است؛ بعدش می‌توانی جملهٔ درست را بچسبانی: かんこくじんです.'
```

## بلوک 3 · `blk-g4-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g4-rule
kind: rule-card
id: blk-g4-rule
patternJa: AはBでは ありません
titleFa: «نیست» — نفی مؤدبانه
bodyFa: 'به‌جای です بنویس では ありません = «نیست». کلید: بعدش جملهٔ درست را اضافه کن — ردِ مؤدبانهٔ کامل مثل سورا: نه + نیست + درست.'
structureTable:
  headers:
    - مثبت
    - نفی
  rows:
    - - かんこくじんです (کره‌ای است)
      - ちゅうごくじんでは ありません (چینی نیست)
    - - せんせいです (استاد است)
      - せんせいでは ありません (استاد نیست)
persianBridgeFa: 'مثل فارسی: «نه، چینی نیست؛ کره‌ای است» — اول ردّ، بعد اصلاح.'
```

جدول ساختار (dir=rtl):

| مثبت | نفی |
| --- | --- |
| かんこくじんです (کره‌ای است) | ちゅうごくじんでは ありません (چینی نیست) |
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
    fa: کیم چینی نیست. کره‌ای است.
    whyFa: از مکالمه (خط ۱۰) — اوج اصلاح اطلاعات.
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
    fa: من … نیستم. ایرانی‌ام.
    whyFa: چه چیزی «نیستی»؟ خودت پر کن — مثلاً にほんじんでは ありません.
    selfExplainFa: یک ملیت که «نیستی» را انتخاب کن و جمله را کامل بگو.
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
promptFa: 'جای خالی: «کیم چینی نیست. کره‌ای است.»'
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
  a: です یعنی «است» — این‌جا نفی لازم است.
  b: ですか پرسش می‌سازد — این‌جا یک نفیِ خبری لازم است.
feedback:
  f1Fa: 'ترجمهٔ فارسی «نیست» می‌گوید: پایان‌بندیِ منفیِ مؤدبانه لازم است.'
  f2HintFa: سورا فرض یامادا را رد می‌کند — نه + درست.
  f3ExplainFa: ちゅうごくじんでは ありません = چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): سورا فرض یامادا را رد می‌کند — نه + درست.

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
promptFa: 'بساز: «او استاد نیست. دانشجو است.»'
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
    ja: せんせい
  - id: n2
    ja: では
  - id: n3
    ja: ありません
  - id: n4
    ja: がくせいです
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: null
feedback:
  f1Fa: 'دو جمله داری: نفی + درست — هرکدام یک پایان‌بندی.'
  f2HintFa: با تکهٔ نفی‌شده شروع کن؛ دو تکهٔ «نیست» وسط؛ تکهٔ هویتِ درست آخر.
  f3ExplainFa: せんせいでは ありません。がくせいです.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): با تکهٔ نفی‌شده شروع کن؛ دو تکهٔ «نیست» وسط؛ تکهٔ هویتِ درست آخر.
