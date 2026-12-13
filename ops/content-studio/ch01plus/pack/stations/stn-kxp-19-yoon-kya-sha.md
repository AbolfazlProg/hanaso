---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-19-yoon-kya-sha
  type: kana
  order: 19
  core: true
  prerequisites:
    - stn-kxp-18-kata-pa
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky1-row
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-kya
    - kn-rec-kata-kyu
    - kn-rec-kata-kyo
    - kn-rec-kata-sha
titleFa: یُوئون کاتاکانا — キャ و シャ
objectiveFa: 'بسته‌های キャ/キュ/キョ و シャ را می‌خوانی: یک مورا در کاتاکانا'
knowledge:
  taughtHere:
    - glyph-ャ
    - glyph-ュ
    - glyph-ョ
    - kata-kya
    - kata-kyo
    - kata-kyu
    - kata-sha
    - ky1-row
  cumulativeBeforeCount: 299
  cumulativeCount: 160
---

# ایستگاه ۱۹ — یُوئون کاتاکانا — キャ و シャ

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: بسته‌های キャ/キュ/キョ و シャ را می‌خوانی: یک مورا در کاتاکانا
- پیش‌نیازها (محافظت‌شده): `stn-kxp-18-kata-pa`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ャ` · `glyph-ュ` · `glyph-ョ` · `kata-kya` · `kata-kyo` · `kata-kyu` · `kata-sha` · `ky1-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-19-yoon-kya-sha-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-prereq
kind: rule-prereq
id: blk-stn-kxp-19-yoon-kya-sha-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: キヤ
    readingFa: کی + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: キャ
    readingFa: کیا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-19-yoon-kya-sha-card-kata-kya` — kana-card
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-card-kata-kya
kind: kana-card
id: blk-stn-kxp-19-yoon-kya-sha-card-kata-kya
kanaId: kata-kya
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu` — kana-card
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu
kind: kana-card
id: blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu
kanaId: kata-kyu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-19-yoon-kya-sha-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-quiz-1
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-quiz-1
exerciseIds:
  - ex-kxp-ky1-rec-1
```

### سؤال `ex-kxp-ky1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky1-rec-1
op: keep
id: ex-kxp-ky1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-kya
assessesConcepts:
  - kata-kya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: キャ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیا»
  - id: b
    label: «کییا»
  - id: c
    label: «کیو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دو کانای بزرگ キ+ヤ دو ضربه است — キャ فشرده یک ضربه است.
  c: این キュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این キャ است — キ با ャ کوچک. خوانشش «کیا» است — یک مورا.
  f2HintFa: 'ャ کوچک فشرده می‌کند: キ+ヤ «کی‌یا» (۲ ضربه) — キャ «کیا» (۱ ضربه).'
  f3ExplainFa: キャ = «کیا» — キ + ャ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-card-kata-kya
```
- هدف: `kata-kya`
- صوت: —
- Hint (F2): ャ کوچک فشرده می‌کند: キ+ヤ «کی‌یا» (۲ ضربه) — キャ «کیا» (۱ ضربه).

## بلوک 5 · `blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo` — kana-card
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo
kind: kana-card
id: blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo
kanaId: kata-kyo
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-19-yoon-kya-sha-card-kata-sha` — kana-card
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-card-kata-sha
kind: kana-card
id: blk-stn-kxp-19-yoon-kya-sha-card-kata-sha
kanaId: kata-sha
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-19-yoon-kya-sha-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-quiz-2
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-quiz-2
exerciseIds:
  - ex-kxp-ky1-rec-2
```

### سؤال `ex-kxp-ky1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky1-rec-2
op: keep
id: ex-kxp-ky1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: kata-sha
assessesConcepts:
  - kata-sha
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: シャ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شا»
  - id: b
    label: «شی»
  - id: c
    label: «کیا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «شی» خوانشِ シ بزرگ است — ャ کوچک فشرده‌اش را ببین.
  c: «کیا» خوانشِ キャ است — ردیف کا را با ردیف سا اشتباه گرفتی.
production: null
feedback:
  f1Fa: این シャ است — シ با ャ کوچک. خوانشش «شا» در یک ضربه است.
  f2HintFa: 'ャ کوچک فشرده می‌کند: シ «شی» + ャ = «شا» — یک مورا.'
  f3ExplainFa: シャ = «شا» — シ + ャ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-card-kata-sha
```
- هدف: `kata-sha`
- صوت: —
- Hint (F2): ャ کوچک فشرده می‌کند: シ «شی» + ャ = «شا» — یک مورا.

## بلوک 8 · `blk-stn-kxp-19-yoon-kya-sha-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-rcl
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-rcl
exerciseIds:
  - ex-kxp-ky1-rcl-1
  - ex-kxp-ky1-rcl-2
```

### سؤال `ex-kxp-ky1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky1-rcl-1
op: keep
id: ex-kxp-ky1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-kyu
assessesConcepts:
  - kata-kyu
lineRef: null
difficulty: 2
promptFa: کانای «کیو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: キュ
  - id: b
    label: キユ
  - id: c
    label: キャ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: キ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این キャ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «کیو» این نیست — ユ بزرگ جدا آمده.
  f2HintFa: キ+ユ «کی‌یو» دو ضربه — キュ «کیو» یک ضربه.
  f3ExplainFa: «کیو» = キュ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu
```
- هدف: `kata-kyu`
- صوت: —
- Hint (F2): キ+ユ «کی‌یو» دو ضربه — キュ «کیو» یک ضربه.

### سؤال `ex-kxp-ky1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky1-rcl-2
op: keep
id: ex-kxp-ky1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-kyo
assessesConcepts:
  - kata-kyo
lineRef: null
difficulty: 2
promptFa: کانای «کیُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: キョ
  - id: b
    label: キヨ
  - id: c
    label: キャ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: キ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این キャ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «کیُ» این نیست — ヨ بزرگ جدا آمده.
  f2HintFa: キ+ヨ «کی‌یُ» دو ضربه — キョ «کیُ» یک ضربه.
  f3ExplainFa: «کیُ» = キョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo
```
- هدف: `kata-kyo`
- صوت: —
- Hint (F2): キ+ヨ «کی‌یُ» دو ضربه — キョ «کیُ» یک ضربه.

## بلوک 9 · `blk-stn-kxp-19-yoon-kya-sha-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-apply
kind: example-set
id: blk-stn-kxp-19-yoon-kya-sha-apply
examples:
  - id: ex-stn-kana-ky1-apply-0
    role: reading
    ja: キャンプ
    reading: کیان‌پُ
    fa: کمپ
    whyFa: キャ فشرده آغاز می‌کند — یک ضربه، نه دو.
  - id: ex-stn-kana-ky1-apply-1
    role: reading
    ja: シャツ
    reading: شاتسُ
    fa: پیراهن
    whyFa: 'همان فشرده در آغاز واژهٔ دوم: シャ+ツ — دو ضربه.'
    pronFa: در «شاتسُ» صدای «شا» را با یک ضربه بگو؛ ャ کوچک روی シ را تنگ نگه دار.
```

## بلوک 10 · `blk-stn-kxp-19-yoon-kya-sha-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-dec
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-dec
exerciseIds:
  - ex-kxp-ky1-dec-1
```

### سؤال `ex-kxp-ky1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky1-dec-1
op: keep
id: ex-kxp-ky1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: کمپ'
promptJa: キャンプ
promptJaReading: کیان‌پُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیان‌پُ»
  - id: b
    label: «کی‌یان‌پُ»
  - id: c
    label: «کیان‌هُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「キャ» فشرده است («کیا») — «کی‌یان» دو ضربه دارد، واژه سه ضربه.
  c: پایان واژه プ «پُ» است، نه «هُ» — ル و ー هم در واژه نیست.
production: null
feedback:
  f1Fa: «کیان‌پُ» — واژهٔ کمپ — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: キ+ャ+ン+プ — «کیا・ن・پُ» سه ضربه.'
  f3ExplainFa: キャンプ = «کیان‌پُ» (کمپ).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-apply
```
- هدف: `ky1-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: キ+ャ+ン+プ — «کیا・ن・پُ» سه ضربه.

## بلوک 11 · `blk-stn-kxp-19-yoon-kya-sha-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-lis
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-lis
exerciseIds:
  - ex-kxp-ky1-lis-1
```

### سؤال `ex-kxp-ky1-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-ky1-lis-1
op: keep
id: ex-kxp-ky1-lis-1
type: rule-listening
targetSkill: listening
targetConcept: ky1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: シャワー
promptJaReading: شاوا
audio: null
audioLineRef: null
options:
  - id: a
    label: シャワー
  - id: b
    label: シヤワー
  - id: c
    label: シャワ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「シヤワー» ヤ بزرگ جدا آمده — دو ضربه بیشتر دارد؛ شنیده‌شده فشرده بود.
  c: 「シャワ» کششِ پایانی را حذف کرده — شنیده‌شده シャワー بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky1-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 12 · `blk-stn-kxp-19-yoon-kya-sha-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-indep
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-indep
exerciseIds:
  - ex-kxp-ky1-dec-2
```

### سؤال `ex-kxp-ky1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-ky1-dec-2
op: keep
id: ex-kxp-ky1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: لغو (دکمهٔ انصراف)'
promptJa: キャンセル
promptJaReading: کیان‌سِرو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیان‌سِرو»
  - id: b
    label: «کی‌یان‌سِرو»
  - id: c
    label: «کیان‌سِ‌رُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「キャ» فشرده است — «کی‌یان» دو ضربه، نه یک.
  c: پایان واژه ル «رو» است — «رُو» نیست؛ «کیان‌سِرو».
production: null
feedback:
  f1Fa: «کیان‌سِرو» — واژهٔ لغو.
  f2HintFa: 'مورا به مورا: キ・ャ・ン・セ・ル — «کیا・ن・سِ・رو» چهار ضربه.'
  f3ExplainFa: キャンセル = «کیان‌سِرو» (لغو).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky1-row`
- صوت: —
- Hint (F2): مورا به مورا: キ・ャ・ン・セ・ル — «کیا・ن・سِ・رو» چهار ضربه.

## بلوک 13 · `blk-stn-kxp-19-yoon-kya-sha-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-wrapup
kind: wrap-up
id: blk-stn-kxp-19-yoon-kya-sha-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۱ — キャ行 و シャ行
itemsFa:
  - 'ャ کوچک در وام‌واژه‌ها: キャンプ، シャツ.'
  - هر بستهٔ کارت را همان‌جا با خواندنِ ساده تثبیت کردی و بعد فراخوانی گرفتی.
  - 'سه واژهٔ واقعی خواندی — キャンプ (کمپ)، シャワー (دوش) و تازه: キャンセル (لغو).'
```
