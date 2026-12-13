---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-17-kata-ba
  type: kana
  order: 17
  core: true
  prerequisites:
    - stn-kxp-16-kata-da
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kd4-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-ba
    - kn-rec-kata-bi
    - kn-rec-kata-bu
    - kn-rec-kata-be
    - kn-rec-kata-bo
titleFa: کاتاکانا — ردیف バ
objectiveFa: پنج کانای バ ビ ブ ベ ボ را می‌شناسی و می‌خوانی
knowledge:
  taughtHere:
    - glyph-バ
    - glyph-ビ
    - glyph-ブ
    - glyph-ベ
    - glyph-ボ
    - kata-ba
    - kata-be
    - kata-bi
    - kata-bo
    - kata-bu
    - kd4-row
  cumulativeBeforeCount: 277
  cumulativeCount: 163
---

# ایستگاه ۱۷ — کاتاکانا — ردیف バ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: پنج کانای バ ビ ブ ベ ボ را می‌شناسی و می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-16-kata-da`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-バ` · `glyph-ビ` · `glyph-ブ` · `glyph-ベ` · `glyph-ボ` · `kata-ba` · `kata-be` · `kata-bi` · `kata-bo` · `kata-bu` · `kd4-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-17-kata-ba-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-17-kata-ba-prereq
kind: rule-prereq
id: blk-stn-kxp-17-kata-ba-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: ハ
    readingFa: ها
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: バ
    readingFa: با
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-17-kata-ba-card-kata-ba` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-ba
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-ba
kanaId: kata-ba
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-17-kata-ba-card-kata-bi` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-bi
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-bi
kanaId: kata-bi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-17-kata-ba-card-kata-bu` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-bu
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-bu
kanaId: kata-bu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-17-kata-ba-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-17-kata-ba-quiz-1
kind: exercise
id: blk-stn-kxp-17-kata-ba-quiz-1
exerciseIds:
  - ex-kxp-kd4-rec-1
```

### سؤال `ex-kxp-kd4-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd4-rec-1
op: keep
id: ex-kxp-kd4-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ba
assessesConcepts:
  - kata-ba
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: バ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «با»
  - id: b
    label: «ها»
  - id: c
    label: «بی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ ハ است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ビ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این バ است — ハ با دو خطِ راست‌بالا. خوانشش «با» است.
  f2HintFa: ハ «ها» — バ «با»؛ ゛.
  f3ExplainFa: バ = «با» — همان ハ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-17-kata-ba-card-kata-ba
```
- هدف: `kata-ba`
- صوت: —
- Hint (F2): ハ «ها» — バ «با»؛ ゛.

## بلوک 6 · `blk-stn-kxp-17-kata-ba-card-kata-be` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-be
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-be
kanaId: kata-be
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-17-kata-ba-card-kata-bo` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-bo
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-bo
kanaId: kata-bo
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-17-kata-ba-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-17-kata-ba-quiz-2
kind: exercise
id: blk-stn-kxp-17-kata-ba-quiz-2
exerciseIds:
  - ex-kxp-kd4-rcl-1
  - ex-kxp-kd4-rcl-2
```

### سؤال `ex-kxp-kd4-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-kd4-rcl-1
op: keep
id: ex-kxp-kd4-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-bi
assessesConcepts:
  - kata-bi
lineRef: null
difficulty: 1
promptFa: کانای «بی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ビ
  - id: b
    label: ヒ
  - id: c
    label: バ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ヒ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این バ است — کانای دیگری از همین بسته با خوانشِ «با».
production: null
feedback:
  f1Fa: کانای «بی» این نیست — ヒ با دو خطِ راست‌بالا.
  f2HintFa: ヒ «هی» — ビ «بی»؛ ゛.
  f3ExplainFa: «بی» = ビ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-17-kata-ba-card-kata-bi
```
- هدف: `kata-bi`
- صوت: —
- Hint (F2): ヒ «هی» — ビ «بی»؛ ゛.

### سؤال `ex-kxp-kd4-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd4-rcl-2
op: keep
id: ex-kxp-kd4-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-bu
assessesConcepts:
  - kata-bu
lineRef: null
difficulty: 2
promptFa: کانای «بو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ブ
  - id: b
    label: フ
  - id: c
    label: バ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این フ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این バ است — کانای دیگری از همین بسته با خوانشِ «با».
production: null
feedback:
  f1Fa: کانای «بو» این نیست — フ با دو خطِ راست‌بالا.
  f2HintFa: フ «فو» — ブ «بو»؛ ゛.
  f3ExplainFa: «بو» = ブ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-17-kata-ba-card-kata-bu
```
- هدف: `kata-bu`
- صوت: —
- Hint (F2): フ «فو» — ブ «بو»؛ ゛.

## بلوک 9 · `blk-stn-kxp-17-kata-ba-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-17-kata-ba-apply
kind: example-set
id: blk-stn-kxp-17-kata-ba-apply
examples:
  - id: ex-stn-kana-kd4-apply-0
    role: reading
    ja: ブドウ
    reading: بودُو
    fa: انگور
    whyFa: بویِ واک‌دارِ کاتاکانا.
```

## بلوک 10 · `blk-stn-kxp-17-kata-ba-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-17-kata-ba-dec
kind: exercise
id: blk-stn-kxp-17-kata-ba-dec
exerciseIds:
  - ex-kxp-kd4-dec-1
  - ex-kxp-kd4-dec-2
```

### سؤال `ex-kxp-kd4-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd4-dec-1
op: keep
id: ex-kxp-kd4-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: اتوبوس'
promptJa: バス
promptJaReading: باسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «باسُ»
  - id: b
    label: «هاسُ»
  - id: c
    label: «پاسُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「バ」 واک‌دار است («با»)، نه «ها».
  c: ゛ دو خط است، ゜ دایره — «با» نه «پا».
production: null
feedback:
  f1Fa: «باسُ» — واژه‌ی اتوبوس.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: バス = «باسُ» (اتوبوس).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kd4-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd4-dec-2
op: keep
id: ex-kxp-kd4-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: انگور'
promptJa: ブドウ
promptJaReading: بودُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «بودُو»
  - id: b
    label: «فودُو»
  - id: c
    label: «بودُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ブ」 واک‌دار است («بو»)، نه «فو».
  c: 「ウ」 کشیده است — «دُو»، نه «دُ».
production: null
feedback:
  f1Fa: «بودُو» — واژه‌ی انگور.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ブドウ = «بودُو» (انگور).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-17-kata-ba-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-17-kata-ba-lis
kind: exercise
id: blk-stn-kxp-17-kata-ba-lis
exerciseIds:
  - ex-kxp-kd4-lis-1
```

### سؤال `ex-kxp-kd4-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-kd4-lis-1
op: keep
id: ex-kxp-kd4-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: バス
promptJaReading: باسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: バス
  - id: b
    label: ハス
  - id: c
    label: マス
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ハ با /h/ آغاز می‌شود، نه /b/.
  c: マ با /m/ آغاز می‌شود، نه /b/.
production: null
feedback:
  f1Fa: صدای آغازین واژه /b/ است.
  f2HintFa: به داکوتنِ روی ハ نگاه کن؛ با داکوتن به バ تبدیل می‌شود.
  f3ExplainFa: バス (basu) یعنی «اتوبوس». این واژه با /b/ آغاز می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd4-row`
- صوت: —
- Hint (F2): به داکوتنِ روی ハ نگاه کن؛ با داکوتن به バ تبدیل می‌شود.

## بلوک 12 · `blk-stn-kxp-17-kata-ba-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-17-kata-ba-wrapup
kind: wrap-up
id: blk-stn-kxp-17-kata-ba-wrapup
titleFa: جمع‌بندی — ردیف バ — داکوتنِ ハ行
itemsFa:
  - ハ→バ — وام‌واژه‌ها با بِ واک‌دار.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ブドウ را خواندی — بویِ واک‌دارِ کاتاکانا.
```
