---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-15-kata-za
  type: kana
  order: 15
  core: true
  prerequisites:
    - stn-kxp-14-kata-ga
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kd2-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-za
    - kn-rec-kata-ji
    - kn-rec-kata-zu
    - kn-rec-kata-ze
    - kn-rec-kata-zo
titleFa: کاتاکانا — ردیف ザ
objectiveFa: پنج کانای ザ ジ ズ ゼ ゾ را می‌شناسی؛ جفت دشوار ジ/ヂ را می‌فهمی
knowledge:
  taughtHere:
    - glyph-ザ
    - glyph-ジ
    - glyph-ズ
    - glyph-ゼ
    - glyph-ゾ
    - kata-ji
    - kata-za
    - kata-ze
    - kata-zo
    - kata-zu
    - kd2-row
  cumulativeBeforeCount: 255
  cumulativeCount: 163
---

# ایستگاه ۱۵ — کاتاکانا — ردیف ザ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: پنج کانای ザ ジ ズ ゼ ゾ را می‌شناسی؛ جفت دشوار ジ/ヂ را می‌فهمی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-14-kata-ga`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ザ` · `glyph-ジ` · `glyph-ズ` · `glyph-ゼ` · `glyph-ゾ` · `kata-ji` · `kata-za` · `kata-ze` · `kata-zo` · `kata-zu` · `kd2-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-15-kata-za-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-15-kata-za-prereq
kind: rule-prereq
id: blk-stn-kxp-15-kata-za-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: サ
    readingFa: سا
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ザ
    readingFa: زا
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-15-kata-za-card-kata-za` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-za
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-za
kanaId: kata-za
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-15-kata-za-card-kata-ji` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-ji
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-ji
kanaId: kata-ji
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-15-kata-za-card-kata-zu` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-zu
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-zu
kanaId: kata-zu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-15-kata-za-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-15-kata-za-quiz-1
kind: exercise
id: blk-stn-kxp-15-kata-za-quiz-1
exerciseIds:
  - ex-kxp-kd2-rec-1
```

### سؤال `ex-kxp-kd2-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd2-rec-1
op: keep
id: ex-kxp-kd2-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-za
assessesConcepts:
  - kata-za
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ザ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زا»
  - id: b
    label: «سا»
  - id: c
    label: «جی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ サ است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ジ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ザ است — サ با دو خطِ راست‌بالا. خوانشش «زا» است.
  f2HintFa: サ «سا» — ザ «زا»؛ ゛.
  f3ExplainFa: ザ = «زا» — همان サ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-15-kata-za-card-kata-za
```
- هدف: `kata-za`
- صوت: —
- Hint (F2): サ «سا» — ザ «زا»؛ ゛.

## بلوک 6 · `blk-stn-kxp-15-kata-za-card-kata-ze` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-ze
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-ze
kanaId: kata-ze
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-15-kata-za-card-kata-zo` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-zo
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-zo
kanaId: kata-zo
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-15-kata-za-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-15-kata-za-quiz-2
kind: exercise
id: blk-stn-kxp-15-kata-za-quiz-2
exerciseIds:
  - ex-kxp-kd2-rcl-1
  - ex-kxp-kd2-rcl-2
```

### سؤال `ex-kxp-kd2-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-kd2-rcl-1
op: keep
id: ex-kxp-kd2-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-ji
assessesConcepts:
  - kata-ji
lineRef: null
difficulty: 1
promptFa: کانای «جی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ジ
  - id: b
    label: シ
  - id: c
    label: ザ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این シ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ザ است — کانای دیگری از همین بسته با خوانشِ «زا».
production: null
feedback:
  f1Fa: کانای «جی» این نیست — シ با دو خطِ راست‌بالا.
  f2HintFa: シ «شی» (خط‌ها از راست می‌آیند) — ジ «جی» (゛)؛ ツ «تسو» از بالا می‌آید.
  f3ExplainFa: «جی» = ジ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-15-kata-za-card-kata-ji
```
- هدف: `kata-ji`
- صوت: —
- Hint (F2): シ «شی» (خط‌ها از راست می‌آیند) — ジ «جی» (゛)؛ ツ «تسو» از بالا می‌آید.

### سؤال `ex-kxp-kd2-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd2-rcl-2
op: keep
id: ex-kxp-kd2-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-zu
assessesConcepts:
  - kata-zu
lineRef: null
difficulty: 2
promptFa: کانای «زو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ズ
  - id: b
    label: ス
  - id: c
    label: ザ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ス است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ザ است — کانای دیگری از همین بسته با خوانشِ «زا».
production: null
feedback:
  f1Fa: کانای «زو» این نیست — ス با دو خطِ راست‌بالا.
  f2HintFa: ス «سو» — ズ «زو»؛ ゛.
  f3ExplainFa: «زو» = ズ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-15-kata-za-card-kata-zu
```
- هدف: `kata-zu`
- صوت: —
- Hint (F2): ス «سو» — ズ «زو»؛ ゛.

## بلوک 9 · `blk-stn-kxp-15-kata-za-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-15-kata-za-apply
kind: example-set
id: blk-stn-kxp-15-kata-za-apply
examples:
  - id: ex-stn-kana-kd2-apply-0
    role: reading
    ja: ゼロ
    reading: زه‌رو
    fa: صفر
    whyFa: زه‌یِ واک‌دار.
```

## بلوک 10 · `blk-stn-kxp-15-kata-za-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-15-kata-za-dec
kind: exercise
id: blk-stn-kxp-15-kata-za-dec
exerciseIds:
  - ex-kxp-kd2-dec-1
  - ex-kxp-kd2-dec-2
```

### سؤال `ex-kxp-kd2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd2-dec-1
op: keep
id: ex-kxp-kd2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kd2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: باشگاه'
promptJa: ジム
promptJaReading: جیمُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «جیمُ»
  - id: b
    label: «شیمُ»
  - id: c
    label: «جی‌یمُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ジ」 واک‌دار است («جی»)، نه «شی».
  c: 「ム」 = «مُ» کوتاه — جدا نیست.
production: null
feedback:
  f1Fa: «جیمُ» — واژه‌ی باشگاه.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ジム = «جیمُ» (باشگاه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kd2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd2-dec-2
op: keep
id: ex-kxp-kd2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kd2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: صفر'
promptJa: ゼロ
promptJaReading: زه‌رو
audio: null
audioLineRef: null
options:
  - id: a
    label: «زه‌رو»
  - id: b
    label: «سه‌رو»
  - id: c
    label: «زه‌روو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ゼ」 واک‌دار است («زه»)، نه «سه».
  c: 「ロ」 = «رو» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «زه‌رو» — واژه‌ی صفر.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ゼロ = «زه‌رو» (صفر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-15-kata-za-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-15-kata-za-wrapup
kind: wrap-up
id: blk-stn-kxp-15-kata-za-wrapup
titleFa: جمع‌بندی — ردیف ザ — داکوتنِ サ行
itemsFa:
  - ザ، ジ، ズ، ゼ، ゾ — و تمایزِ معروف ジ/シ/ツ.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ゼロ را خواندی — زه‌یِ واک‌دار.
```
