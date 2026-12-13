---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-14-kata-ga
  type: kana
  order: 14
  core: true
  prerequisites:
    - stn-kxp-13-review-yoon
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kd1-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-ga
    - kn-rec-kata-gi
    - kn-rec-kata-gu
    - kn-rec-kata-ge
    - kn-rec-kata-go
titleFa: کاتاکانا — ردیف ガ
objectiveFa: پنج کانای واک‌دار ガ ギ グ ゲ ゴ را می‌شناسی و می‌خوانی
knowledge:
  taughtHere:
    - glyph-ガ
    - glyph-ギ
    - glyph-グ
    - glyph-ゲ
    - glyph-ゴ
    - kana-kata-expansion
    - kata-ga
    - kata-ge
    - kata-gi
    - kata-go
    - kata-gu
    - kd1-row
  cumulativeBeforeCount: 243
  cumulativeCount: 164
---

# ایستگاه ۱۴ — کاتاکانا — ردیف ガ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: پنج کانای واک‌دار ガ ギ グ ゲ ゴ را می‌شناسی و می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-13-review-yoon`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ガ` · `glyph-ギ` · `glyph-グ` · `glyph-ゲ` · `glyph-ゴ` · `kana-kata-expansion` · `kata-ga` · `kata-ge` · `kata-gi` · `kata-go` · `kata-gu` · `kd1-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-14-kata-ga-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-14-kata-ga-prereq
kind: rule-prereq
id: blk-stn-kxp-14-kata-ga-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: カ
    readingFa: کا
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ガ
    readingFa: گا
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-14-kata-ga-card-kata-ga` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-ga
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-ga
kanaId: kata-ga
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-14-kata-ga-card-kata-gi` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-gi
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-gi
kanaId: kata-gi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-14-kata-ga-card-kata-gu` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-gu
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-gu
kanaId: kata-gu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-14-kata-ga-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-quiz-1
kind: exercise
id: blk-stn-kxp-14-kata-ga-quiz-1
exerciseIds:
  - ex-kxp-kd1-rec-1
```

### سؤال `ex-kxp-kd1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd1-rec-1
op: keep
id: ex-kxp-kd1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ga
assessesConcepts:
  - kata-ga
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ガ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گا»
  - id: b
    label: «کا»
  - id: c
    label: «گو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ カ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ グ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ガ است — カ با دو خطِ راست‌بالا. خوانشش «گا» است.
  f2HintFa: 'فقط ゛ فرق دارد: カ «کا» (گلو بی‌لرزش) — ガ «گا» (گلو لرزان).'
  f3ExplainFa: ガ = «گا» — همان カ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-card-kata-ga
```
- هدف: `kata-ga`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: カ «کا» (گلو بی‌لرزش) — ガ «گا» (گلو لرزان).

## بلوک 6 · `blk-stn-kxp-14-kata-ga-card-kata-ge` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-ge
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-ge
kanaId: kata-ge
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-14-kata-ga-card-kata-go` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-go
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-go
kanaId: kata-go
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-14-kata-ga-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-quiz-2
kind: exercise
id: blk-stn-kxp-14-kata-ga-quiz-2
exerciseIds:
  - ex-kxp-kd1-rec-2
```

### سؤال `ex-kxp-kd1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd1-rec-2
op: keep
id: ex-kxp-kd1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ge
assessesConcepts:
  - kata-ge
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ゲ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گِ»
  - id: b
    label: «کِ»
  - id: c
    label: «گو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ケ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این グ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ゲ است — ケ با دو خطِ راست‌بالا. خوانشش «گِ» است.
  f2HintFa: 'فقط ゛ فرق دارد: ケ «کِ» — ゲ «گِ».'
  f3ExplainFa: ゲ = «گِ» — همان ケ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-card-kata-ge
```
- هدف: `kata-ge`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: ケ «کِ» — ゲ «گِ».

## بلوک 9 · `blk-stn-kxp-14-kata-ga-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-rcl
kind: exercise
id: blk-stn-kxp-14-kata-ga-rcl
exerciseIds:
  - ex-kxp-kd1-rcl-1
  - ex-kxp-kd1-rcl-2
```

### سؤال `ex-kxp-kd1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd1-rcl-1
op: keep
id: ex-kxp-kd1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-gi
assessesConcepts:
  - kata-gi
lineRef: null
difficulty: 2
promptFa: کانای «گی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ギ
  - id: b
    label: キ
  - id: c
    label: ガ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این キ است — بی‌نشانه. نشانهٔ درست را ببین.
  c: این ガ است — کانای دیگری از همین بسته با خوانشِ «گا».
production: null
feedback:
  f1Fa: کانای «گی» این نیست — キ با دو خطِ راست‌بالا.
  f2HintFa: キ «کی» بدون علامت — ギ «گی» با دو خطِ بالای راست.
  f3ExplainFa: «گی» = ギ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-card-kata-gi
```
- هدف: `kata-gi`
- صوت: —
- Hint (F2): キ «کی» بدون علامت — ギ «گی» با دو خطِ بالای راست.

### سؤال `ex-kxp-kd1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd1-rcl-2
op: keep
id: ex-kxp-kd1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-gu
assessesConcepts:
  - kata-gu
lineRef: null
difficulty: 2
promptFa: کانای «گو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: グ
  - id: b
    label: ク
  - id: c
    label: ガ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ク است — بی‌نشانه. نشانهٔ درست را ببین.
  c: این ガ است — کانای دیگری از همین بسته با خوانشِ «گا».
production: null
feedback:
  f1Fa: کانای «گو» این نیست — ク با دو خطِ راست‌بالا.
  f2HintFa: ク «کو» — グ «گو»؛ فقط دو خطِ کوچک بالای راست.
  f3ExplainFa: «گو» = グ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-card-kata-gu
```
- هدف: `kata-gu`
- صوت: —
- Hint (F2): ク «کو» — グ «گو»؛ فقط دو خطِ کوچک بالای راست.

## بلوک 10 · `blk-stn-kxp-14-kata-ga-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-14-kata-ga-apply
kind: example-set
id: blk-stn-kxp-14-kata-ga-apply
examples:
  - id: ex-stn-kana-kd1-apply-0
    role: reading
    ja: グラス
    reading: گوراسُ
    fa: لیوان
    whyFa: グ واک‌دار آغاز می‌کند — وام‌واژه، پس کاتاکانا.
  - id: ex-stn-kana-kd1-apply-1
    role: reading
    ja: ゲーム
    reading: گه‌مُ
    fa: بازی
    whyFa: ゲ + کششِ ー — صدای «گه» دراز می‌شود.
    pronFa: در «گه‌مُ» صدای «گه» را کمی دراز بکش؛ همان لرزش گلوست که در «گا» حس کردی.
```

## بلوک 11 · `blk-stn-kxp-14-kata-ga-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-dec
kind: exercise
id: blk-stn-kxp-14-kata-ga-dec
exerciseIds:
  - ex-kxp-kd1-dec-1
```

### سؤال `ex-kxp-kd1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd1-dec-1
op: keep
id: ex-kxp-kd1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kd1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: لیوان'
promptJa: グラス
promptJaReading: گوراسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «گوراسُ»
  - id: b
    label: «کوراسُ»
  - id: c
    label: «گوراسُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「グ」 واک‌دار است («گو»)، نه «کو».
  c: پایان واژه «سُ» کوتاه است — کششِ اضافه ندارد.
production: null
feedback:
  f1Fa: «گوراسُ» — واژهٔ لیوان — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: グ+ラ+ス — «گو・را・سُ» سه ضربه.'
  f3ExplainFa: グラス = «گوراسُ» (لیوان).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-apply
```
- هدف: `kd1-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: グ+ラ+ス — «گو・را・سُ» سه ضربه.

## بلوک 12 · `blk-stn-kxp-14-kata-ga-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-lis
kind: exercise
id: blk-stn-kxp-14-kata-ga-lis
exerciseIds:
  - ex-kxp-kd1-lis-1
```

### سؤال `ex-kxp-kd1-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-kd1-lis-1
op: keep
id: ex-kxp-kd1-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kd1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ゴルフ
promptJaReading: گوروفو
audio: null
audioLineRef: null
options:
  - id: a
    label: ゴルフ
  - id: b
    label: コルフ
  - id: c
    label: ゴフ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「コルフ» ゛ را جا انداخته — واژهٔ شنیده‌شده ゴルフ بود.
  c: 「ゴフ» یک ضربه را حذف کرده — واژهٔ شنیده‌شده ゴルフ بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd1-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 13 · `blk-stn-kxp-14-kata-ga-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-indep
kind: exercise
id: blk-stn-kxp-14-kata-ga-indep
exerciseIds:
  - ex-kxp-kd1-dec-2
```

### سؤال `ex-kxp-kd1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-kd1-dec-2
op: keep
id: ex-kxp-kd1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kd1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: واژهٔ کاتاکانا را بخوان و معنی درستش را انتخاب کن.
promptJa: グラス
promptJaReading: گوراسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «گوراسُ»
  - id: b
    label: «کورووپو»
  - id: c
    label: «گوروپو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「グ」 واک‌دار است («گو»)، نه «کو».
  c: پایان واژه「ス」 «سُ» است — «گوروپو» نیست؛ «گوراسُ».
production: null
feedback:
  f1Fa: به ترتیب کاناها و واکهٔ کوتاهِ پایانی (سُ) توجه کن.
  f2HintFa: واژه به معنی یک ظرف نوشیدنی است.
  f3ExplainFa: グラス (gurasu) یعنی «لیوان» یا «جام».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd1-row`
- صوت: —
- Hint (F2): واژه به معنی یک ظرف نوشیدنی است.

## بلوک 14 · `blk-stn-kxp-14-kata-ga-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-14-kata-ga-wrapup
kind: wrap-up
id: blk-stn-kxp-14-kata-ga-wrapup
titleFa: جمع‌بندی — ردیف ガ — داکوتنِ カ行
itemsFa:
  - همان ゛ کاتاکانایی — وام‌واژه‌ها با گِ واک‌دار.
  - پنج کارتِ ガ・ギ・グ・ゲ・ゴ را همان‌جا با خواندنِ ساده تثبیت کردی و بعد فراخوانی گرفتی.
  - سه واژهٔ واقعی خواندی — グラス (لیوان)، ゲーム (بازی) و ゴルフ (گلف).
```
