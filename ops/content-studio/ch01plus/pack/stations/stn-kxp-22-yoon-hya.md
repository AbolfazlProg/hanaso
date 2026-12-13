---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-22-yoon-hya
  type: kana
  order: 22
  core: true
  prerequisites:
    - stn-kxp-21-yoon-nya
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky4-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-nyu
    - kn-rec-kata-nyo
    - kn-rec-kata-hya
    - kn-rec-kata-hyu
    - kn-rec-kata-hyo
titleFa: یُوئون کاتاکانا — ニュ/ニョ و ヒャ
objectiveFa: بسته‌های ニュ/ニョ و ヒャ/ヒュ/ヒョ را می‌خوانی
knowledge:
  taughtHere:
    - kata-hya
    - kata-hyo
    - kata-hyu
    - kata-nyo
    - kata-nyu
    - ky4-row
  cumulativeBeforeCount: 315
  cumulativeCount: 158
---

# ایستگاه ۲۲ — یُوئون کاتاکانا — ニュ/ニョ و ヒャ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: بسته‌های ニュ/ニョ و ヒャ/ヒュ/ヒョ را می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-21-yoon-nya`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kata-hya` · `kata-hyo` · `kata-hyu` · `kata-nyo` · `kata-nyu` · `ky4-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-22-yoon-hya-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-22-yoon-hya-prereq
kind: rule-prereq
id: blk-stn-kxp-22-yoon-hya-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: ニユ
    readingFa: نی + یو
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: ニュ
    readingFa: نیو
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-22-yoon-hya-card-kata-nyu` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-nyu
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-nyu
kanaId: kata-nyu
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-22-yoon-hya-card-kata-nyo` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-nyo
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-nyo
kanaId: kata-nyo
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-22-yoon-hya-card-kata-hya` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-hya
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-hya
kanaId: kata-hya
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-22-yoon-hya-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-22-yoon-hya-quiz-1
kind: exercise
id: blk-stn-kxp-22-yoon-hya-quiz-1
exerciseIds:
  - ex-kxp-ky4-rec-1
```

### سؤال `ex-kxp-ky4-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky4-rec-1
op: keep
id: ex-kxp-ky4-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-nyu
assessesConcepts:
  - kata-nyu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ニュ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «نیو»
  - id: b
    label: «نییو»
  - id: c
    label: «نیُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — ニユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ ニョ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ニュ است — ニ با ュ کوچک. خوانشش «نیو» است.
  f2HintFa: ニュ فشرده — ニユ «نی‌یو» جدا.
  f3ExplainFa: ニュ = «نیو» — ニ + ュ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-22-yoon-hya-card-kata-nyu
```
- هدف: `kata-nyu`
- صوت: —
- Hint (F2): ニュ فشرده — ニユ «نی‌یو» جدا.

## بلوک 6 · `blk-stn-kxp-22-yoon-hya-card-kata-hyu` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-hyu
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-hyu
kanaId: kata-hyu
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-22-yoon-hya-card-kata-hyo` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-hyo
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-hyo
kanaId: kata-hyo
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-22-yoon-hya-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-22-yoon-hya-quiz-2
kind: exercise
id: blk-stn-kxp-22-yoon-hya-quiz-2
exerciseIds:
  - ex-kxp-ky4-rcl-1
  - ex-kxp-ky4-rcl-2
```

### سؤال `ex-kxp-ky4-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-ky4-rcl-1
op: keep
id: ex-kxp-ky4-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-nyo
assessesConcepts:
  - kata-nyo
lineRef: null
difficulty: 1
promptFa: کانای «نیُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ニョ
  - id: b
    label: ニヨ
  - id: c
    label: ニュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ニヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ニュ است — کانای دیگری از همین بسته با خوانشِ «نیو».
production: null
feedback:
  f1Fa: کانای «نیُ» این نیست — ニ با ョ کوچک.
  f2HintFa: ニョ فشرده — ニヨ «نی‌یُ» جدا.
  f3ExplainFa: «نیُ» = ニョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-22-yoon-hya-card-kata-nyo
```
- هدف: `kata-nyo`
- صوت: —
- Hint (F2): ニョ فشرده — ニヨ «نی‌یُ» جدا.

### سؤال `ex-kxp-ky4-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky4-rcl-2
op: keep
id: ex-kxp-ky4-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-hya
assessesConcepts:
  - kata-hya
lineRef: null
difficulty: 2
promptFa: کانای «هیا» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ヒャ
  - id: b
    label: ヒヤ
  - id: c
    label: ニュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ヒヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ニュ است — کانای دیگری از همین بسته با خوانشِ «نیو».
production: null
feedback:
  f1Fa: کانای «هیا» این نیست — ヒ با ャ کوچک.
  f2HintFa: ヒャ فشرده — ヒヤ «هی‌یا» جدا.
  f3ExplainFa: «هیا» = ヒャ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-22-yoon-hya-card-kata-hya
```
- هدف: `kata-hya`
- صوت: —
- Hint (F2): ヒャ فشرده — ヒヤ «هی‌یا» جدا.

## بلوک 9 · `blk-stn-kxp-22-yoon-hya-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-22-yoon-hya-apply
kind: example-set
id: blk-stn-kxp-22-yoon-hya-apply
examples:
  - id: ex-stn-kana-ky4-apply-0
    role: reading
    ja: ミュージック
    reading: میوو‌جی‌ک‌کُ
    fa: موسیقی
    whyFa: ミュ فشرده + یک سوکوئون و کششِ ー.
```

## بلوک 10 · `blk-stn-kxp-22-yoon-hya-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-22-yoon-hya-dec
kind: exercise
id: blk-stn-kxp-22-yoon-hya-dec
exerciseIds:
  - ex-kxp-ky4-dec-1
  - ex-kxp-ky4-dec-2
```

### سؤال `ex-kxp-ky4-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky4-dec-1
op: keep
id: ex-kxp-ky4-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: پلنگ'
promptJa: ヒョウ
promptJaReading: هیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «هیُو»
  - id: b
    label: «هی‌یُو»
  - id: c
    label: «هیوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ョ کوچک فشرده است — «هیُ»، نه «هی‌یُ».
  c: ョ نه ユ — «هیُو»، نه «هیوو».
production: null
feedback:
  f1Fa: «هیُو» — واژه‌ی پلنگ.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ヒョウ = «هیُو» (پلنگ).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-ky4-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky4-dec-2
op: keep
id: ex-kxp-ky4-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کوله‌پشتی'
promptJa: リュック
promptJaReading: ریووک‌کُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریووک‌کُ»
  - id: b
    label: «ری‌یووک‌کُ»
  - id: c
    label: «ریووکُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ュ کوچک فشرده است — «ریو»، نه «ری‌یو».
  c: 「ク」 = «کُ» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «ریووک‌کُ» — واژه‌ی کوله‌پشتی.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: リュック = «ریووک‌کُ» (کوله‌پشتی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-22-yoon-hya-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-22-yoon-hya-wrapup
kind: wrap-up
id: blk-stn-kxp-22-yoon-hya-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۴ — ニュ・ヒャ行
itemsFa:
  - نیو و هیا/هیو/هیُ — بستهٔ چهارم.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ミュージック را خواندی — ミュ فشرده + یک سوکوئون و کششِ ー.
```
