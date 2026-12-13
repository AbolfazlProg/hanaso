---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-03-hira-ga
  type: kana
  order: 3
  core: true
  prerequisites:
    - stn-kxp-02-dakuten-rule
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hd1-row
  estMinutes: 12
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-ga
    - kn-rec-hira-gi
    - kn-rec-hira-gu
    - kn-rec-hira-ge
    - kn-rec-hira-go
titleFa: هیراگانا — ردیف が
objectiveFa: پنج کانای واک‌دار が ぎ ぐ げ ご را می‌شناسی و می‌خوانی
knowledge:
  taughtHere:
    - glyph-ぎ
    - glyph-ぐ
    - glyph-げ
    - hd1-row
    - hira-ga
    - hira-ge
    - hira-gi
    - hira-go
    - hira-gu
  cumulativeBeforeCount: 161
  cumulativeCount: 161
---

# ایستگاه ۳ — هیراگانا — ردیف が

- نوع: `kana` · هسته: بله · زمان: ~۱۲′
- هدف: پنج کانای واک‌دار が ぎ ぐ げ ご را می‌شناسی و می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-02-dakuten-rule`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ぎ` · `glyph-ぐ` · `glyph-げ` · `hd1-row` · `hira-ga` · `hira-ge` · `hira-gi` · `hira-go` · `hira-gu`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-03-hira-ga-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-03-hira-ga-prereq
kind: rule-prereq
id: blk-stn-kxp-03-hira-ga-prereq
titleFa: 'یادآوری: شکل پایه و شکل داکوتن‌دار'
items:
  - glyph: か
    readingFa: کا
    noteFa: شکل پایه؛ همخوان /k/ بی‌واک است.
  - glyph: が
    readingFa: گا
    noteFa: همان ردیف با داکوتن؛ همخوان /g/ واک‌دار است.
```

## بلوک 2 · `blk-stn-kxp-03-hira-ga-card-hira-ga` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-ga
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-ga
kanaId: hira-ga
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-03-hira-ga-card-hira-gi` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-gi
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-gi
kanaId: hira-gi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-03-hira-ga-card-hira-gu` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-gu
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-gu
kanaId: hira-gu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-03-hira-ga-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-quiz-1
kind: exercise
id: blk-stn-kxp-03-hira-ga-quiz-1
exerciseIds:
  - ex-kxp-hd1-rec-1
  - ex-kxp-hd1-rec-2
  - ex-kxp-hd1-rec-3
```

### سؤال `ex-kxp-hd1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-1
op: keep
id: ex-kxp-hd1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ga
assessesConcepts:
  - hira-ga
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: が
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گا»
  - id: b
    label: «کا»
  - id: c
    label: «گی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ か است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ぎ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این が است — か با دو خطِ راست‌بالا. خوانشش «گا» است.
  f2HintFa: 'فقط ゛ فرق دارد: か «کا» (گلو بی‌لرزش) — が «گا» (گلو لرزان).'
  f3ExplainFa: が = «گا» — همان か با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-ga
```
- هدف: `hira-ga`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: か «کا» (گلو بی‌لرزش) — が «گا» (گلو لرزان).

### سؤال `ex-kxp-hd1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-2
op: keep
id: ex-kxp-hd1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-gi
assessesConcepts:
  - hira-gi
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぎ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کی»
  - id: b
    label: «گی»
  - id: c
    label: «گو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این خوانشِ き است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ぐ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ぎ است — き با دو خطِ راست‌بالا. خوانشش «گی» است.
  f2HintFa: 'فقط ゛ فرق دارد: き «کی» — ぎ «گی».'
  f3ExplainFa: ぎ = «گی» — همان き با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-gi
```
- هدف: `hira-gi`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: き «کی» — ぎ «گی».

### سؤال `ex-kxp-hd1-rec-3` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-3
op: keep
id: ex-kxp-hd1-rec-3
type: kana-recognition
targetSkill: vocab
targetConcept: hira-gu
assessesConcepts:
  - hira-gu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぐ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کو»
  - id: b
    label: «گا»
  - id: c
    label: «گو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این خوانشِ く است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  b: این خوانشِ が است — کانای دیگری از همین بسته (مورای آ).
production: null
feedback:
  f1Fa: این ぐ است — く با دو خطِ راست‌بالا. خوانشش «گو» است.
  f2HintFa: 'فقط ゛ فرق دارد: く «کو» — ぐ «گو».'
  f3ExplainFa: ぐ = «گو» — همان く با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-gu
```
- هدف: `hira-gu`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: く «کو» — ぐ «گو».

## بلوک 6 · `blk-stn-kxp-03-hira-ga-card-hira-ge` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-ge
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-ge
kanaId: hira-ge
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-03-hira-ga-card-hira-go` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-go
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-go
kanaId: hira-go
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-03-hira-ga-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-quiz-2
kind: exercise
id: blk-stn-kxp-03-hira-ga-quiz-2
exerciseIds:
  - ex-kxp-hd1-rec-4
  - ex-kxp-hd1-rec-5
```

### سؤال `ex-kxp-hd1-rec-4` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-4
op: keep
id: ex-kxp-hd1-rec-4
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ge
assessesConcepts:
  - hira-ge
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: げ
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
  b: این خوانشِ け است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ぐ است — کانای دیگری از همین بسته (مورای او).
production: null
feedback:
  f1Fa: این げ است — け با دو خطِ راست‌بالا. خوانشش «گِ» است.
  f2HintFa: 'فقط ゛ فرق دارد: け «کِ» — げ «گِ».'
  f3ExplainFa: げ = «گِ» — همان け با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-ge
```
- هدف: `hira-ge`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: け «کِ» — げ «گِ».

### سؤال `ex-kxp-hd1-rec-5` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-5
op: keep
id: ex-kxp-hd1-rec-5
type: kana-recognition
targetSkill: vocab
targetConcept: hira-go
assessesConcepts:
  - hira-go
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ご
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کو»
  - id: b
    label: «گو»
  - id: c
    label: «گا»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این خوانشِ こ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ が است — کانای دیگری از همین بسته (مورای آ).
production: null
feedback:
  f1Fa: این ご است — こ با دو خطِ راست‌بالا. خوانشش «گو» است.
  f2HintFa: 'فقط ゛ فرق دارد: こ «کو» — ご «گو».'
  f3ExplainFa: ご = «گو» — همان こ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-go
```
- هدف: `hira-go`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: こ «کو» — ご «گو».

## بلوک 9 · `blk-stn-kxp-03-hira-ga-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-rcl
kind: exercise
id: blk-stn-kxp-03-hira-ga-rcl
exerciseIds:
  - ex-kxp-hd1-rcl-1
  - ex-kxp-hd1-rcl-2
```

### سؤال `ex-kxp-hd1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd1-rcl-1
op: keep
id: ex-kxp-hd1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-gi
assessesConcepts:
  - hira-gi
lineRef: null
difficulty: 2
promptFa: کانای «گی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぎ
  - id: b
    label: き
  - id: c
    label: が
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این き است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این が است — کانای دیگری از همین بسته با خوانشِ «گا».
production: null
feedback:
  f1Fa: کانای «گی» این نیست — き با دو خطِ راست‌بالا.
  f2HintFa: き «کی» بدون علامت — ぎ «گی» با دو خطِ بالای راست.
  f3ExplainFa: «گی» = ぎ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-gi
```
- هدف: `hira-gi`
- صوت: —
- Hint (F2): き «کی» بدون علامت — ぎ «گی» با دو خطِ بالای راست.

### سؤال `ex-kxp-hd1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd1-rcl-2
op: keep
id: ex-kxp-hd1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-gu
assessesConcepts:
  - hira-gu
lineRef: null
difficulty: 2
promptFa: کانای «گو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぐ
  - id: b
    label: く
  - id: c
    label: が
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این く است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این が است — کانای دیگری از همین بسته با خوانشِ «گا».
production: null
feedback:
  f1Fa: کانای «گو» این نیست — く با دو خطِ راست‌بالا.
  f2HintFa: く «کو» — ぐ «گو»؛ فقط دو خطِ کوچک بالای راست.
  f3ExplainFa: «گو» = ぐ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-gu
```
- هدف: `hira-gu`
- صوت: —
- Hint (F2): く «کو» — ぐ «گو»؛ فقط دو خطِ کوچک بالای راست.

## بلوک 10 · `blk-stn-kxp-03-hira-ga-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-03-hira-ga-apply
kind: example-set
id: blk-stn-kxp-03-hira-ga-apply
examples:
  - id: ex-stn-kana-hd1-apply-0
    role: reading
    ja: かいぎ
    reading: کایگی
    fa: جلسه
    whyFa: 'در پایان بخش دوم واژه، き با داکوتن به ぎ تبدیل شده است: /ki/ → /gi/.'
  - id: ex-stn-kana-hd1-apply-1
    role: reading
    ja: おんがく
    reading: اُنگاکو
    fa: موسیقی
    whyFa: در おんがく، داکوتن روی か قرار گرفته و صدای /ka/ را به /ga/ تغییر داده است.
```

## بلوک 11 · `blk-stn-kxp-03-hira-ga-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-dec
kind: exercise
id: blk-stn-kxp-03-hira-ga-dec
exerciseIds:
  - ex-kxp-hd1-dec-1
```

### سؤال `ex-kxp-hd1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd1-dec-1
op: keep
id: ex-kxp-hd1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hd1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: جلسه'
promptJa: かいぎ
promptJaReading: کایگی
audio: null
audioLineRef: null
options:
  - id: a
    label: «کایگی»
  - id: b
    label: «کایکی»
  - id: c
    label: «کاایگی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぎ」 واک‌دار است («گی»)، نه «کی».
  c: い دوم جدا نیست — ぎ فشردهٔ همان کانای پیشین است.
production: null
feedback:
  f1Fa: «کایگی» — واژه‌ی جلسه — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: か+い+ぎ — «کا・ای・گی» سه ضربه.'
  f3ExplainFa: かいぎ = «کایگی» (جلسه).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-apply
```
- هدف: `hd1-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: か+い+ぎ — «کا・ای・گی» سه ضربه.

## بلوک 12 · `blk-stn-kxp-03-hira-ga-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-lis
kind: exercise
id: blk-stn-kxp-03-hira-ga-lis
exerciseIds:
  - ex-kxp-hd1-lis-1
```

### سؤال `ex-kxp-hd1-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hd1-lis-1
op: keep
id: ex-kxp-hd1-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hd1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: がくせい
promptJaReading: گاکوسِی
audio: null
audioLineRef: null
options:
  - id: a
    label: がくせい
  - id: b
    label: かかせい
  - id: c
    label: がくせ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «かかせい» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده がくせい است.
  c: «がくせ» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده がくせい است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd1-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 13 · `blk-stn-kxp-03-hira-ga-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-indep
kind: exercise
id: blk-stn-kxp-03-hira-ga-indep
exerciseIds:
  - ex-kxp-hd1-dec-2
```

### سؤال `ex-kxp-hd1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-hd1-dec-2
op: keep
id: ex-kxp-hd1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hd1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: صبحانه'
promptJa: あさごはん
promptJaReading: آساگوهان
audio: null
audioLineRef: null
options:
  - id: a
    label: «آساکوهان»
  - id: b
    label: «آساگوهان»
  - id: c
    label: «آساگوهانا»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「ご」 واک‌دار است («گو») — ゛ را ببین، نه «کو».
  c: پایان واژه ん است — «ن» بسته، نه «نا».
production: null
feedback:
  f1Fa: «آساگوهان» — واژه‌ی صبحانه.
  f2HintFa: 'مورا به مورا: あ・さ・ご・は・ん — پنج ضربه؛ ゛ روی ご را ببین.'
  f3ExplainFa: あさごはん = «آساگوهان» (صبحانه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd1-row`
- صوت: —
- Hint (F2): مورا به مورا: あ・さ・ご・は・ん — پنج ضربه؛ ゛ روی ご را ببین.

## بلوک 14 · `blk-stn-kxp-03-hira-ga-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-routed-1
kind: exercise
id: blk-stn-kxp-03-hira-ga-routed-1
exerciseIds:
  - ex-kana-h5-asm-1
  - ex-kana-h5-asm-3
  - ex-kana-h5-asm-4
  - ex-kana-h5-dec-1
  - ex-kana-h5-dec-3
```

### سؤال `ex-kana-h5-asm-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-asm-1
op: keep
id: ex-kana-h5-asm-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کلید'
promptJa: かぎ
promptJaReading: کاگی
audio: null
audioLineRef: null
options:
  - id: a
    label: «کاکی»
  - id: b
    label: «کاگی»
  - id: c
    label: «گاکی»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「ぎ» را جا انداخته‌ای — ゛ را ببین.
  c: 「か» بی‌واک است؛ واک‌دار فقط آخری است.
production: null
feedback:
  f1Fa: فقط صامت آخر واک‌دار است.
  f2HintFa: کا-گی.
  f3ExplainFa: 「かぎ」 = «کاگی» (کلید) — ぎ = き+゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کا-گی.

### سؤال `ex-kana-h5-asm-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-asm-3
op: keep
id: ex-kana-h5-asm-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: بعدازظهر'
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کوکو»
  - id: b
    label: «گوگو»
  - id: c
    label: «گوکو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دو ゛ روی واژه هست — دوباره نگاه کن.
  c: فقط ゛ اول را دیدی؛ دومی هم هست.
production: null
feedback:
  f1Fa: چند ゛ روی این واژه است؟
  f2HintFa: به راست‌بالای هر دو کانا نگاه کن.
  f3ExplainFa: 「ごご」 = «گوگو» — هر دو か با ゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): به راست‌بالای هر دو کانا نگاه کن.

### سؤال `ex-kana-h5-asm-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-asm-4
op: keep
id: ex-kana-h5-asm-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «کلید»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かき
  - id: b
    label: かぎ
  - id: c
    label: かく
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「かき» یعنی خرمالو — بدون ゛.
  c: 「かく» یعنی نوشتن — بدون ゛.
production: null
feedback:
  f1Fa: تفاوت فقط دو خطِ راست‌بالاست.
  f2HintFa: کدام ゛ دارد؟
  f3ExplainFa: 「かぎ» = کلید؛ 「かき» = خرمالو؛ 「かく» = نوشتن.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کدام ゛ دارد؟

### سؤال `ex-kana-h5-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-dec-1
op: keep
id: ex-kana-h5-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: دانشجو'
promptJa: がくせい
promptJaReading: گاکوسِی
audio: null
audioLineRef: null
options:
  - id: a
    label: «گاکوسِی»
  - id: b
    label: «گاکوسِیی»
  - id: c
    label: «کَکسِی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: い پایانی کشیده نمی‌شود — せ+い = «سِی»، نه «سِیی».
  c: 「が» واک‌دار است («گ»)، نه بی‌واک («ک»).
production: null
feedback:
  f1Fa: 「が» را با ゛ ببین — «گا»، و «سِی» آخر کامل است.
  f2HintFa: 'کانا به کانا بخوان: «گ»…'
  f3ExplainFa: «がくせい» = «گاکوسِی» (دانشجو).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «گ»…

### سؤال `ex-kana-h5-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-dec-3
op: keep
id: ex-kana-h5-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: جلسه'
promptJa: かいぎ
promptJaReading: کایگی
audio: null
audioLineRef: null
options:
  - id: a
    label: «کایگا»
  - id: b
    label: «کایگی»
  - id: c
    label: «گایگی»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پایان «گی» است، نه «گا».
  c: 「か」 بی‌علامت است — «کا».
production: null
feedback:
  f1Fa: 「ぎ」 = «گی» — ゛ روی き.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «かいぎ» = «کایگی» (جلسه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

## بلوک 15 · `blk-stn-kxp-03-hira-ga-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-routed-2
kind: exercise
id: blk-stn-kxp-03-hira-ga-routed-2
exerciseIds:
  - ex-kana-h5-dec-4
  - ex-kana-h5-lis-2
  - ex-kana-p1-dec-koko
  - ex-kana-p1-msg-gogo
  - ex-kana-p1-rcl-ga
```

### سؤال `ex-kana-h5-dec-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-dec-4
op: keep
id: ex-kana-h5-dec-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: بعدازظهر'
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: «گوگو»
  - id: b
    label: «گوگا»
  - id: c
    label: «کوگو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ご」 = «گُ»، نه «گا».
  c: 「ご» واک‌دار است — «گ»، نه «ک».
production: null
feedback:
  f1Fa: هر دو کانا 「ご」 هستند — ゛ روی هر دو.
  f2HintFa: 'کانا به کانا بخوان: «گ»…'
  f3ExplainFa: «ごご» = «گوگو» (بعدازظهر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «گ»…

### سؤال `ex-kana-h5-lis-2` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h5-lis-2
op: keep
id: ex-kana-h5-lis-2
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ここ
promptJaReading: کوکو
audio: null
audioLineRef: null
options:
  - id: a
    label: ここ
  - id: b
    label: ごご
  - id: c
    label: ごこ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این واک‌دار بود؛ واژهٔ شنیده‌شده بی‌واک است.
  c: «گو-کو» بود — فقط اولش واک‌دار؛ واژهٔ شنیده‌شده هر دو بی‌واک است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

### سؤال `ex-kana-p1-dec-koko` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p1-dec-koko
op: keep
id: ex-kana-p1-dec-koko
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-ko
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: اینجا'
promptJa: ここ
promptJaReading: کوکو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کوکو»
  - id: b
    label: «گوگو»
  - id: c
    label: «کاکا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ごご» داکوتن دارد — جفت کمینه‌ای همین واژه؛ اینجا هیچ ゛ نیست.
  c: مصوت هر دو کانا «اُ» است، نه «آ».
production: null
feedback:
  f1Fa: به نشان ゛ نگاه کن — هست یا نیست؟
  f2HintFa: هر دو کانا こ بی‌علامت‌اند — گزینهٔ «گوگو» را حذف کن.
  f3ExplainFa: ここ = «کوکو» (اینجا) — با ゛ می‌شد 「ごご» یعنی بعدازظهر؛ اینجا بی‌علامت است.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-contrast-koko
```
- هدف: `kana-orientation` + `hira-ko`
- صوت: —
- Hint (F2): هر دو کانا こ بی‌علامت‌اند — گزینهٔ «گوگو» را حذف کن.

### سؤال `ex-kana-p1-msg-gogo` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-p1-msg-gogo
op: keep
id: ex-kana-p1-msg-gogo
type: meaning-select
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-ko
lineRef: null
difficulty: 2
promptFa: این واژه چه معنایی دارد؟
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: بعدازظهر
  - id: b
    label: اینجا
  - id: c
    label: خانه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اینجا = ここ — بی‌علامت؛ こ با ゛ می‌شود ご.
  c: خانه = いえ — با い شروع می‌شود.
production: null
feedback:
  f1Fa: 'کانا به کانا بخوان: ご+ご — با ゛.'
  f2HintFa: این واژه با «گ» شروع می‌شود — گزینهٔ «اینجا» را حذف کن؛ آن «کوکو» است.
  f3ExplainFa: ごご = «گوگو» (بعدازظهر) — همان جفت کمینه‌ایِ ここ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-contrast-koko
```
- هدف: `kana-orientation` + `hira-ko`
- صوت: —
- Hint (F2): این واژه با «گ» شروع می‌شود — گزینهٔ «اینجا» را حذف کن؛ آن «کوکو» است.

### سؤال `ex-kana-p1-rcl-ga` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kana-p1-rcl-ga
op: keep
id: ex-kana-p1-rcl-ga
type: kana-recall
targetSkill: vocab
targetConcept: hira-ka
assessesConcepts:
  - hira-ka
lineRef: null
difficulty: 2
promptFa: کانای «گا» (か با ゛) کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: が
  - id: b
    label: か
  - id: c
    label: さ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「か» بی‌علامت است — «کا».
  c: 「さ» از ردیف «س» است — با ゛ «زا» می‌شود.
production: null
feedback:
  f1Fa: 'دنبال دو چیز باش: شکل か و دو خطِ کوچک ゛.'
  f2HintFa: گزینهٔ بی‌علامت «か» را حذف کن — «گا» ゛ لازم دارد.
  f3ExplainFa: این 「が» است — か + ゛؛ دو خطِ راست‌بالاش آن را واک‌دار می‌کند.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-step-gakusei
```
- هدف: `hira-ka`
- صوت: —
- Hint (F2): گزینهٔ بی‌علامت «か» را حذف کن — «گا» ゛ لازم دارد.

## بلوک 16 · `blk-stn-kxp-03-hira-ga-routed-3` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-routed-3
kind: exercise
id: blk-stn-kxp-03-hira-ga-routed-3
exerciseIds:
  - ex-kana-p4-rl-gogo
  - ex-kana-p4-dec-gakkou
  - ex-kana-p4-rl-gakkou
```

### سؤال `ex-kana-p4-rl-gogo` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-p4-rl-gogo
op: keep
id: ex-kana-p4-rl-gogo
type: rule-listening
targetSkill: listening
targetConcept: kana-dakuten
assessesConcepts:
  - hira-ko
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: ごご
  - id: b
    label: ここ
  - id: c
    label: ご
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: بی‌داکوتن «کوکو» است — شنیدی واک‌دار را.
  c: دو ضربه شنیدی، نه یکی.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-contrast-koko
```
- هدف: `kana-dakuten` + `hira-ko`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

### سؤال `ex-kana-p4-dec-gakkou` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kana-p4-dec-gakkou
op: keep
id: ex-kana-p4-dec-gakkou
type: kana-decode
targetSkill: vocab
targetConcept: kana-sokuon
assessesConcepts:
  - hira-ku
  - hira-tsu
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: مدرسه'
promptJa: がっこう
promptJaReading: گَکّوو
audio: null
audioLineRef: null
options:
  - id: a
    label: «گَکّوو»
  - id: b
    label: «کَکّوو»
  - id: c
    label: «گاکوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「が» واک‌دار است — دو خطِ راست‌بالای آن را ببین («گ»، نه «ک»).
  c: مکثِ っ را جا انداختی — فشردگی وسط را حس کن.
production: null
feedback:
  f1Fa: 'چهار ضربه را بشمار: が+っ+こ+う.'
  f2HintFa: مکثِ っ را نگه دار — گزینهٔ «گاکوو» را حذف کن؛ آن っ ندارد.
  f3ExplainFa: がっこう = «گَکّوو» (مدرسه) — っ مکث + う کشش.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-ga
```
- هدف: `kana-sokuon` + `hira-ku` · `hira-tsu`
- صوت: —
- Hint (F2): مکثِ っ را نگه دار — گزینهٔ «گاکوو» را حذف کن؛ آن っ ندارد.

### سؤال `ex-kana-p4-rl-gakkou` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۳ · practice
```yaml ex:ex-kana-p4-rl-gakkou
op: keep
id: ex-kana-p4-rl-gakkou
type: rule-listening
targetSkill: listening
targetConcept: kana-sokuon
assessesConcepts:
  - hira-ku
  - hira-tsu
lineRef: null
difficulty: 3
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: がっこう
promptJaReading: گَکّوو
audio: null
audioLineRef: null
options:
  - id: a
    label: がっこう
  - id: b
    label: がこう
  - id: c
    label: がごう
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: مکثِ っ را جا انداختی — چهار ضربه شنیدی، نه سه.
  c: こ بی‌علامت «کُ» است — «گو» نشد.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-ga
```
- هدف: `kana-sokuon` + `hira-ku` · `hira-tsu`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 17 · `blk-stn-kxp-03-hira-ga-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-03-hira-ga-wrapup
kind: wrap-up
id: blk-stn-kxp-03-hira-ga-wrapup
titleFa: جمع‌بندی — ردیف が — داکوتنِ ردیفِ کا
itemsFa:
  - داکوتن ゛ همخوان بعضی کاناها را به جفت واک‌دار آن تبدیل می‌کند.
  - 'در این ایستگاه، پنج شکل ردیف K را با داکوتن خواندی: が・ぎ・ぐ・げ・ご.'
  - در واژه‌هایی مثل かいぎ و おんがく، جای داکوتن را پیدا کن و تفاوت صدای همخوان را بشنو.
```
