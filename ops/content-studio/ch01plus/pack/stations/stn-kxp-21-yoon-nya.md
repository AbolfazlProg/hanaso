---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-21-yoon-nya
  type: kana
  order: 21
  core: true
  prerequisites:
    - stn-kxp-20-yoon-shu-cho
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky3-row
  estMinutes: 8
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-chu
    - kn-rec-kata-cho
    - kn-rec-kata-nya
titleFa: یُوئون کاتاکانا — ニャ
objectiveFa: بسته‌های チュ/チョ و ニャ را می‌خوانی
knowledge:
  taughtHere:
    - kata-cho
    - kata-chu
    - kata-nya
    - ky3-row
  cumulativeBeforeCount: 311
  cumulativeCount: 156
---

# ایستگاه ۲۱ — یُوئون کاتاکانا — ニャ

- نوع: `kana` · هسته: بله · زمان: ~۸′
- هدف: بسته‌های チュ/チョ و ニャ را می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-20-yoon-shu-cho`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kata-cho` · `kata-chu` · `kata-nya` · `ky3-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-21-yoon-nya-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-21-yoon-nya-prereq
kind: rule-prereq
id: blk-stn-kxp-21-yoon-nya-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: チユ
    readingFa: چی + یو
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: チュ
    readingFa: چو
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-21-yoon-nya-card-kata-chu` — kana-card
```yaml blk:blk-stn-kxp-21-yoon-nya-card-kata-chu
kind: kana-card
id: blk-stn-kxp-21-yoon-nya-card-kata-chu
kanaId: kata-chu
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-21-yoon-nya-card-kata-cho` — kana-card
```yaml blk:blk-stn-kxp-21-yoon-nya-card-kata-cho
kind: kana-card
id: blk-stn-kxp-21-yoon-nya-card-kata-cho
kanaId: kata-cho
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-21-yoon-nya-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-21-yoon-nya-quiz-1
kind: exercise
id: blk-stn-kxp-21-yoon-nya-quiz-1
exerciseIds:
  - ex-kxp-ky3-rec-1
```

### سؤال `ex-kxp-ky3-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky3-rec-1
op: keep
id: ex-kxp-ky3-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-chu
assessesConcepts:
  - kata-chu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: チュ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «چو»
  - id: b
    label: «چییو»
  - id: c
    label: «چُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — チユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ チョ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این チュ است — チ با ュ کوچک. خوانشش «چو» است.
  f2HintFa: チュ فشرده — チユ «چی‌یو» جدا.
  f3ExplainFa: チュ = «چو» — チ + ュ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-21-yoon-nya-card-kata-chu
```
- هدف: `kata-chu`
- صوت: —
- Hint (F2): チュ فشرده — チユ «چی‌یو» جدا.

## بلوک 5 · `blk-stn-kxp-21-yoon-nya-card-kata-nya` — kana-card
```yaml blk:blk-stn-kxp-21-yoon-nya-card-kata-nya
kind: kana-card
id: blk-stn-kxp-21-yoon-nya-card-kata-nya
kanaId: kata-nya
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-21-yoon-nya-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-21-yoon-nya-quiz-2
kind: exercise
id: blk-stn-kxp-21-yoon-nya-quiz-2
exerciseIds:
  - ex-kxp-ky3-rcl-1
  - ex-kxp-ky3-rcl-2
```

### سؤال `ex-kxp-ky3-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-ky3-rcl-1
op: keep
id: ex-kxp-ky3-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-cho
assessesConcepts:
  - kata-cho
lineRef: null
difficulty: 1
promptFa: کانای «چُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: チョ
  - id: b
    label: チヨ
  - id: c
    label: チュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این チヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این チュ است — کانای دیگری از همین بسته با خوانشِ «چو».
production: null
feedback:
  f1Fa: کانای «چُ» این نیست — チ با ョ کوچک.
  f2HintFa: チョ فشرده — チヨ «چی‌یُ» جدا.
  f3ExplainFa: «چُ» = チョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-21-yoon-nya-card-kata-cho
```
- هدف: `kata-cho`
- صوت: —
- Hint (F2): チョ فشرده — チヨ «چی‌یُ» جدا.

### سؤال `ex-kxp-ky3-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky3-rcl-2
op: keep
id: ex-kxp-ky3-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-nya
assessesConcepts:
  - kata-nya
lineRef: null
difficulty: 2
promptFa: کانای «نیا» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ニャ
  - id: b
    label: ニヤ
  - id: c
    label: チュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ニヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این チュ است — کانای دیگری از همین بسته با خوانشِ «چو».
production: null
feedback:
  f1Fa: کانای «نیا» این نیست — ニ با ャ کوچک.
  f2HintFa: ニャ فشرده — ニヤ «نی‌یا» جدا.
  f3ExplainFa: «نیا» = ニャ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-21-yoon-nya-card-kata-nya
```
- هدف: `kata-nya`
- صوت: —
- Hint (F2): ニャ فشرده — ニヤ «نی‌یا» جدا.

## بلوک 7 · `blk-stn-kxp-21-yoon-nya-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-21-yoon-nya-apply
kind: example-set
id: blk-stn-kxp-21-yoon-nya-apply
examples:
  - id: ex-stn-kana-ky3-apply-0
    role: reading
    ja: ニャー
    reading: نیاا
    fa: میو
    whyFa: ニャ فشرده + کششِ ー.
```

## بلوک 8 · `blk-stn-kxp-21-yoon-nya-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-21-yoon-nya-dec
kind: exercise
id: blk-stn-kxp-21-yoon-nya-dec
exerciseIds:
  - ex-kxp-ky3-dec-1
  - ex-kxp-ky3-dec-2
```

### سؤال `ex-kxp-ky3-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky3-dec-1
op: keep
id: ex-kxp-ky3-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: لاله'
promptJa: チューリップ
promptJaReading: چُوو‌روو‌ری‌پ‌پُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «چُوو‌روو‌ری‌پ‌پُ»
  - id: b
    label: «چی‌یُوو‌روو‌ری‌پ‌پُ»
  - id: c
    label: «چُوو‌روو‌ری‌پ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ュ کوچک فشرده است — «چُو»، نه «چی‌یو».
  c: تلفظِ حقیقی با پیچِ «ر» دوم است — «ری» هم شنیده می‌شود.
production: null
feedback:
  f1Fa: «چُوو‌روو‌ری‌پ‌پُ» — واژه‌ی لاله.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: チューリップ = «چُوو‌روو‌ری‌پ‌پُ» (لاله).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-ky3-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky3-dec-2
op: keep
id: ex-kxp-ky3-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: خبر'
promptJa: ニュース
promptJaReading: نیوسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «نیوسُ»
  - id: b
    label: «نی‌یوسُ»
  - id: c
    label: «نیوسُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ュ کوچک فشرده است — «نیو»، نه «نی‌یو».
  c: 「ス」 = «سو» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «نیوسُ» — واژه‌ی خبر.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ニュース = «نیوسُ» (خبر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 9 · `blk-stn-kxp-21-yoon-nya-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-21-yoon-nya-wrapup
kind: wrap-up
id: blk-stn-kxp-21-yoon-nya-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۳ — チュ و ニャ
itemsFa:
  - 'چو و نیا فشرده: チューリップ، ニャー.'
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ニャー را خواندی — ニャ فشرده + کششِ ー.
```
