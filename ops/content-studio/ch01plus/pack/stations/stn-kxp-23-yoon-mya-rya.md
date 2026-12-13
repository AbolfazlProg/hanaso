---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-23-yoon-mya-rya
  type: kana
  order: 23
  core: true
  prerequisites:
    - stn-kxp-22-yoon-hya
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky5-row
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-mya
    - kn-rec-kata-myu
    - kn-rec-kata-myo
    - kn-rec-kata-rya
    - kn-rec-kata-ryu
    - kn-rec-kata-ryo
titleFa: یُوئون کاتاکانا — ミャ و リャ
objectiveFa: بسته‌های ミャ/ミュ/ミョ و リャ/リュ/リョ را می‌خوانی — بانک کانا کامل می‌شود
knowledge:
  taughtHere:
    - kata-mya
    - kata-myo
    - kata-myu
    - kata-rya
    - kata-ryo
    - kata-ryu
    - ky5-row
  cumulativeBeforeCount: 321
  cumulativeCount: 159
---

# ایستگاه ۲۳ — یُوئون کاتاکانا — ミャ و リャ

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: بسته‌های ミャ/ミュ/ミョ و リャ/リュ/リョ را می‌خوانی — بانک کانا کامل می‌شود
- پیش‌نیازها (محافظت‌شده): `stn-kxp-22-yoon-hya`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kata-mya` · `kata-myo` · `kata-myu` · `kata-rya` · `kata-ryo` · `kata-ryu` · `ky5-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-23-yoon-mya-rya-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-prereq
kind: rule-prereq
id: blk-stn-kxp-23-yoon-mya-rya-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: ミヤ
    readingFa: می + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: ミャ
    readingFa: میا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-mya` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-mya
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-mya
kanaId: kata-mya
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-myu` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-myu
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-myu
kanaId: kata-myu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-myo` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-myo
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-myo
kanaId: kata-myo
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-23-yoon-mya-rya-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-quiz-1
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-quiz-1
exerciseIds:
  - ex-kxp-ky5-rec-1
```

### سؤال `ex-kxp-ky5-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky5-rec-1
op: keep
id: ex-kxp-ky5-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-mya
assessesConcepts:
  - kata-mya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ミャ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «میا»
  - id: b
    label: «مییا»
  - id: c
    label: «میو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دو کانای بزرگ ミ+ヤ دو ضربه است — ミャ فشرده یک ضربه است.
  c: این ミュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ミャ است — ミ با ャ کوچک. خوانشش «میا» است — یک مورا.
  f2HintFa: 'ャ کوچک فشرده می‌کند: ミ+ヤ «می‌یا» (۲ ضربه) — ミャ «میا» (۱ ضربه).'
  f3ExplainFa: ミャ = «میا» — ミ + ャ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-mya
```
- هدف: `kata-mya`
- صوت: —
- Hint (F2): ャ کوچک فشرده می‌کند: ミ+ヤ «می‌یا» (۲ ضربه) — ミャ «میا» (۱ ضربه).

## بلوک 6 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-rya` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-rya
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-rya
kanaId: kata-rya
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu
kanaId: kata-ryu
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo
kanaId: kata-ryo
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-23-yoon-mya-rya-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-quiz-2
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-quiz-2
exerciseIds:
  - ex-kxp-ky5-rec-2
```

### سؤال `ex-kxp-ky5-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky5-rec-2
op: keep
id: ex-kxp-ky5-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: kata-rya
assessesConcepts:
  - kata-rya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: リャ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریا»
  - id: b
    label: «رییا»
  - id: c
    label: «ریو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: リ+ヤ بزرگ دو ضربه است — リャ فشرده یک ضربه است.
  c: این リュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این リャ است — リ با ャ کوچک. خوانشش «ریا» است — یک مورا.
  f2HintFa: 'ャ کوچک فشرده می‌کند: リ+ヤ «ری‌یا» — リャ «ریا».'
  f3ExplainFa: リャ = «ریا» — リ + ャ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-rya
```
- هدف: `kata-rya`
- صوت: —
- Hint (F2): ャ کوچک فشرده می‌کند: リ+ヤ «ری‌یا» — リャ «ریا».

## بلوک 10 · `blk-stn-kxp-23-yoon-mya-rya-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-rcl
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-rcl
exerciseIds:
  - ex-kxp-ky5-rcl-1
  - ex-kxp-ky5-rcl-2
  - ex-kxp-ky5-rcl-3
  - ex-kxp-ky5-rcl-4
```

### سؤال `ex-kxp-ky5-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky5-rcl-1
op: keep
id: ex-kxp-ky5-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-myu
assessesConcepts:
  - kata-myu
lineRef: null
difficulty: 2
promptFa: کانای «میو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ミュ
  - id: b
    label: ミユ
  - id: c
    label: ミャ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ミ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این ミャ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «میو» این نیست — ユ بزرگ جدا آمده.
  f2HintFa: ミ+ュ «می‌یو» دو ضربه — ミュ «میو» یک ضربه.
  f3ExplainFa: «میو» = ミュ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-myu
```
- هدف: `kata-myu`
- صوت: —
- Hint (F2): ミ+ュ «می‌یو» دو ضربه — ミュ «میو» یک ضربه.

### سؤال `ex-kxp-ky5-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky5-rcl-2
op: keep
id: ex-kxp-ky5-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-myo
assessesConcepts:
  - kata-myo
lineRef: null
difficulty: 2
promptFa: کانای «میُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ミョ
  - id: b
    label: ミヨ
  - id: c
    label: ミュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ミ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این ミュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «میُ» این نیست — ヨ بزرگ جدا آمده.
  f2HintFa: ミ+ョ «می‌یُ» دو ضربه — ミョ «میُ» یک ضربه.
  f3ExplainFa: «میُ» = ミョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-myo
```
- هدف: `kata-myo`
- صوت: —
- Hint (F2): ミ+ョ «می‌یُ» دو ضربه — ミョ «میُ» یک ضربه.

### سؤال `ex-kxp-ky5-rcl-3` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky5-rcl-3
op: keep
id: ex-kxp-ky5-rcl-3
type: kana-recall
targetSkill: vocab
targetConcept: kata-ryu
assessesConcepts:
  - kata-ryu
lineRef: null
difficulty: 2
promptFa: کانای «ریو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: リュ
  - id: b
    label: リユ
  - id: c
    label: リャ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: リ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این リャ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «ریو» این نیست — ユ بزرگ جدا آمده.
  f2HintFa: リ+ュ «ری‌یو» دو ضربه — リュ «ریو» یک ضربه.
  f3ExplainFa: «ریو» = リュ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu
```
- هدف: `kata-ryu`
- صوت: —
- Hint (F2): リ+ュ «ری‌یو» دو ضربه — リュ «ریو» یک ضربه.

### سؤال `ex-kxp-ky5-rcl-4` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky5-rcl-4
op: keep
id: ex-kxp-ky5-rcl-4
type: kana-recall
targetSkill: vocab
targetConcept: kata-ryo
assessesConcepts:
  - kata-ryo
lineRef: null
difficulty: 2
promptFa: کانای «ریُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: リョ
  - id: b
    label: リヨ
  - id: c
    label: リュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: リ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این リュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «ریُ» این نیست — ヨ بزرگ جدا آمده.
  f2HintFa: リ+ョ «ری‌یُ» دو ضربه — リョ «ریُ» یک ضربه.
  f3ExplainFa: «ریُ» = リョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo
```
- هدف: `kata-ryo`
- صوت: —
- Hint (F2): リ+ョ «ری‌یُ» دو ضربه — リョ «ریُ» یک ضربه.

## بلوک 11 · `blk-stn-kxp-23-yoon-mya-rya-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-apply
kind: example-set
id: blk-stn-kxp-23-yoon-mya-rya-apply
examples:
  - id: ex-stn-kana-ky5-apply-0
    role: reading
    ja: ミャンマー
    reading: میان‌ما
    fa: میانمار
    whyFa: ミャ فشرده آغاز می‌کند + کششِ ー در پایان.
  - id: ex-stn-kana-ky5-apply-1
    role: reading
    ja: リュック
    reading: ریووک‌کُ
    fa: کوله‌پشتی
    whyFa: リュ فشرده + っ که ضربه را قطع می‌کند.
    pronFa: در «ریووک‌کُ» صدای «ریو» را با یک ضربه بگو؛ ュ کوچک روی リ را تنگ نگه دار.
```

## بلوک 12 · `blk-stn-kxp-23-yoon-mya-rya-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-dec
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-dec
exerciseIds:
  - ex-kxp-ky5-dec-1
```

### سؤال `ex-kxp-ky5-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky5-dec-1
op: keep
id: ex-kxp-ky5-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky5-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: میانمار'
promptJa: ミャンマー
promptJaReading: میان‌ما
audio: null
audioLineRef: null
options:
  - id: a
    label: «میان‌ما»
  - id: b
    label: «می‌یان‌ما»
  - id: c
    label: «میان‌مَ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ミャ» فشرده است («میا») — «می‌یان» دو ضربه دارد؛ واژه سه ضربه.
  c: کششِ پایانی «ما» دراز است — ミャンマー با ー تمام می‌شود.
production: null
feedback:
  f1Fa: «میان‌ما» — واژهٔ میانمار — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ミ+ャ+ン+マ+ー — «میا・ن・ما(کشش)» سه ضربه.'
  f3ExplainFa: ミャンマー = «میان‌ما» (میانمار).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-apply
```
- هدف: `ky5-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: ミ+ャ+ン+マ+ー — «میا・ن・ما(کشش)» سه ضربه.

## بلوک 13 · `blk-stn-kxp-23-yoon-mya-rya-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-lis
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-lis
exerciseIds:
  - ex-kxp-ky5-lis-1
```

### سؤال `ex-kxp-ky5-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-ky5-lis-1
op: keep
id: ex-kxp-ky5-lis-1
type: rule-listening
targetSkill: listening
targetConcept: ky5-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: リャド
promptJaReading: ریادُ
audio: null
audioLineRef: null
options:
  - id: a
    label: リャド
  - id: b
    label: リヤド
  - id: c
    label: リョド
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「リヤド» ヤ بزرگ جدا آمده — دو ضربه؛ شنیده‌شده فشرده بود.
  c: 「リョド» ョ است، نه ャ — «ریُ»، نه «ریا»؛ شنیده‌شده リャド بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky5-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 14 · `blk-stn-kxp-23-yoon-mya-rya-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-indep
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-indep
exerciseIds:
  - ex-kxp-ky5-dec-2
```

### سؤال `ex-kxp-ky5-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-ky5-dec-2
op: keep
id: ex-kxp-ky5-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky5-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: موزه'
promptJa: ミュージアム
promptJaReading: میوو‌جی‌آمو
audio: null
audioLineRef: null
options:
  - id: a
    label: «میوو‌جی‌آمو»
  - id: b
    label: «می‌یو‌جی‌آمو»
  - id: c
    label: «میوو‌جی‌آمُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ミュ」 فشرده است («میو») — «می‌یو» دو ضربه، نه یک.
  c: پایان واژه ム «مو» کوتاه است — «آمُو» نیست؛ «میوو‌جی‌آمو».
production: null
feedback:
  f1Fa: «میوو‌جی‌آمو» — واژهٔ موزه.
  f2HintFa: 'مورا به مورا: ミ・ュ・ー・ジ・ア・ム — «میو(کشش)・جی・آ・مو» پنج ضربه.'
  f3ExplainFa: ミュージアム = «میوو‌جی‌آمو» (موزه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky5-row`
- صوت: —
- Hint (F2): مورا به مورا: ミ・ュ・ー・ジ・ア・ム — «میو(کشش)・جی・آ・مو» پنج ضربه.

## بلوک 15 · `blk-stn-kxp-23-yoon-mya-rya-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-wrapup
kind: wrap-up
id: blk-stn-kxp-23-yoon-mya-rya-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۵ — بستهٔ پایانی
itemsFa:
  - میا، میو، میُ، ریا، ریو، ریُ — بستهٔ کاملِ یُوئون.
  - هر شش کارت را همان‌جا با خواندنِ ساده تثبیت کردی و بعد فراخوانی گرفتی.
  - 'سه واژهٔ واقعی خواندی — ミャンマー (میانمار)،リャド (ریاض) و تازه: ミュージアム (موزه).'
```
