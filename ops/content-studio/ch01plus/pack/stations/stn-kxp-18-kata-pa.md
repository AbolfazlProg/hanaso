---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-18-kata-pa
  type: kana
  order: 18
  core: true
  prerequisites:
    - stn-kxp-17-kata-ba
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kp1-row
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-pa
    - kn-rec-kata-pi
    - kn-rec-kata-pu
    - kn-rec-kata-pe
    - kn-rec-kata-po
titleFa: کاتاکانا — ردیف パ و هان‌داکوتن ゜
objectiveFa: ردیف パ را می‌شناسی و سه‌گانهٔ ه/ب/پ کاتاکانا را از هم جدا می‌کنی
knowledge:
  taughtHere:
    - glyph-パ
    - glyph-ピ
    - glyph-プ
    - glyph-ペ
    - glyph-ポ
    - kata-pa
    - kata-pe
    - kata-pi
    - kata-po
    - kata-pu
    - kp1-row
  cumulativeBeforeCount: 288
  cumulativeCount: 163
---

# ایستگاه ۱۸ — کاتاکانا — ردیف パ و هان‌داکوتن ゜

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: ردیف パ را می‌شناسی و سه‌گانهٔ ه/ب/پ کاتاکانا را از هم جدا می‌کنی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-17-kata-ba`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-パ` · `glyph-ピ` · `glyph-プ` · `glyph-ペ` · `glyph-ポ` · `kata-pa` · `kata-pe` · `kata-pi` · `kata-po` · `kata-pu` · `kp1-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-18-kata-pa-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-18-kata-pa-prereq
kind: rule-prereq
id: blk-stn-kxp-18-kata-pa-prereq
titleFa: 'یادآوری: قاعدهٔ هان‌داکوتن ゜ (فصل ۰۱)'
items:
  - glyph: ハ
    readingFa: ها
    noteFa: بی‌واک — بدون دایره.
  - glyph: パ
    readingFa: پا
    noteFa: با ゜ «پ» می‌شود — دایره، نه دو خط.
```

## بلوک 2 · `blk-stn-kxp-18-kata-pa-card-kata-pa` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-pa
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-pa
kanaId: kata-pa
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-18-kata-pa-card-kata-pi` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-pi
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-pi
kanaId: kata-pi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-18-kata-pa-card-kata-pu` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-pu
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-pu
kanaId: kata-pu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-18-kata-pa-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-18-kata-pa-quiz-1
kind: exercise
id: blk-stn-kxp-18-kata-pa-quiz-1
exerciseIds:
  - ex-kxp-kp1-rec-1
```

### سؤال `ex-kxp-kp1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kp1-rec-1
op: keep
id: ex-kxp-kp1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-pa
assessesConcepts:
  - kata-pa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: パ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پا»
  - id: b
    label: «ها»
  - id: c
    label: «پی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ ハ است — بی‌نشانه. نشانه‌ی ゜ را روی کانای واک‌دار ببین.
  c: این خوانشِ ピ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این パ است — ハ با یک دایرهٔ کوچکِ راست‌بالا. خوانشش «پا» است.
  f2HintFa: 'سه‌گانه: ハ «ها» · バ «با» (゛) · パ «پا» (゜).'
  f3ExplainFa: パ = «پا» — همان ハ با ゜.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-18-kata-pa-card-kata-pa
```
- هدف: `kata-pa`
- صوت: —
- Hint (F2): سه‌گانه: ハ «ها» · バ «با» (゛) · パ «پا» (゜).

## بلوک 6 · `blk-stn-kxp-18-kata-pa-card-kata-pe` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-pe
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-pe
kanaId: kata-pe
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-18-kata-pa-card-kata-po` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-po
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-po
kanaId: kata-po
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-18-kata-pa-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-18-kata-pa-quiz-2
kind: exercise
id: blk-stn-kxp-18-kata-pa-quiz-2
exerciseIds:
  - ex-kxp-kp1-rcl-1
  - ex-kxp-kp1-rcl-2
```

### سؤال `ex-kxp-kp1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-kp1-rcl-1
op: keep
id: ex-kxp-kp1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-pi
assessesConcepts:
  - kata-pi
lineRef: null
difficulty: 1
promptFa: کانای «پی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ピ
  - id: b
    label: ヒ
  - id: c
    label: パ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ヒ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این パ است — کانای دیگری از همین بسته با خوانشِ «پا».
production: null
feedback:
  f1Fa: کانای «پی» این نیست — ヒ با یک دایرهٔ کوچکِ راست‌بالا.
  f2HintFa: ヒ «هی» · ビ «بی» (゛) · ピ «پی» (゜).
  f3ExplainFa: «پی» = ピ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-18-kata-pa-card-kata-pi
```
- هدف: `kata-pi`
- صوت: —
- Hint (F2): ヒ «هی» · ビ «بی» (゛) · ピ «پی» (゜).

### سؤال `ex-kxp-kp1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kp1-rcl-2
op: keep
id: ex-kxp-kp1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-pu
assessesConcepts:
  - kata-pu
lineRef: null
difficulty: 2
promptFa: کانای «پو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: プ
  - id: b
    label: フ
  - id: c
    label: パ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این フ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این パ است — کانای دیگری از همین بسته با خوانشِ «پا».
production: null
feedback:
  f1Fa: کانای «پو» این نیست — フ با یک دایرهٔ کوچکِ راست‌بالا.
  f2HintFa: フ «فو» · ブ «بو» (゛) · プ «پو» (゜).
  f3ExplainFa: «پو» = プ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-18-kata-pa-card-kata-pu
```
- هدف: `kata-pu`
- صوت: —
- Hint (F2): フ «فو» · ブ «بو» (゛) · プ «پو» (゜).

## بلوک 9 · `blk-stn-kxp-18-kata-pa-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-18-kata-pa-apply
kind: example-set
id: blk-stn-kxp-18-kata-pa-apply
examples:
  - id: ex-stn-kana-kp1-apply-0
    role: reading
    ja: ポスト
    reading: پوستُ
    fa: صندوق پست
    whyFa: پویِ دایره‌دار.
```

## بلوک 10 · `blk-stn-kxp-18-kata-pa-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-18-kata-pa-dec
kind: exercise
id: blk-stn-kxp-18-kata-pa-dec
exerciseIds:
  - ex-kxp-kp1-dec-1
  - ex-kxp-kp1-dec-2
```

### سؤال `ex-kxp-kp1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kp1-dec-1
op: keep
id: ex-kxp-kp1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kp1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: نان'
promptJa: パン
promptJaReading: پان
audio: null
audioLineRef: null
options:
  - id: a
    label: «پان»
  - id: b
    label: «هان»
  - id: c
    label: «بان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「パ」 دایرهٔ ゜ دارد («پا»)، نه «ها».
  c: 「パ」 دایرهٔ ゜ دارد («پا»)، نه «با».
production: null
feedback:
  f1Fa: «پان» — واژه‌ی نان.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: パン = «پان» (نان).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kp1-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kp1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kp1-dec-2
op: keep
id: ex-kxp-kp1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kp1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: استخر'
promptJa: プール
promptJaReading: پو‌رو
audio: null
audioLineRef: null
options:
  - id: a
    label: «پو‌رو»
  - id: b
    label: «فو‌رو»
  - id: c
    label: «بو‌رو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「プ」 دایرهٔ ゜ دارد («پو»)، نه «فو».
  c: 「プ」 دایرهٔ ゜ دارد («پو»)، نه «بو».
production: null
feedback:
  f1Fa: «پو‌رو» — واژه‌ی استخر.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: プール = «پو‌رو» (استخر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kp1-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-18-kata-pa-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-18-kata-pa-wrapup
kind: wrap-up
id: blk-stn-kxp-18-kata-pa-wrapup
titleFa: جمع‌بندی — ردیف パ — هان‌داکوتن کاتاکانا (゜)
itemsFa:
  - 'دایرهٔ ゜ در وام‌واژه‌ها: パン، ピアノ، プール.'
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ポスト را خواندی — پویِ دایره‌دار.
```
