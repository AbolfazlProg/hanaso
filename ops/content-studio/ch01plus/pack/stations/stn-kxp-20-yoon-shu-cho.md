---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-20-yoon-shu-cho
  type: kana
  order: 20
  core: true
  prerequisites:
    - stn-kxp-19-yoon-kya-sha
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky2-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-shu
    - kn-rec-kata-sho
    - kn-rec-kata-cha
titleFa: یُوئون کاتاکانا — シュ/ショ و チャ
objectiveFa: بسته‌های シュ/ショ و チャ را می‌خوانی و جفت بزرگ/کوچک シユ/シュ را از هم تفکیک می‌کنی
knowledge:
  taughtHere:
    - kata-cha
    - kata-sho
    - kata-shu
    - ky2-row
  cumulativeBeforeCount: 307
  cumulativeCount: 156
---

# ایستگاه ۲۰ — یُوئون کاتاکانا — シュ/ショ و チャ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: بسته‌های シュ/ショ و チャ را می‌خوانی و جفت بزرگ/کوچک シユ/シュ را از هم تفکیک می‌کنی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-19-yoon-kya-sha`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kata-cha` · `kata-sho` · `kata-shu` · `ky2-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-20-yoon-shu-cho-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-prereq
kind: rule-prereq
id: blk-stn-kxp-20-yoon-shu-cho-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: シユ
    readingFa: شی + یو
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: シュ
    readingFa: شو
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-20-yoon-shu-cho-card-kata-shu` — kana-card
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-card-kata-shu
kind: kana-card
id: blk-stn-kxp-20-yoon-shu-cho-card-kata-shu
kanaId: kata-shu
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-20-yoon-shu-cho-card-kata-sho` — kana-card
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-card-kata-sho
kind: kana-card
id: blk-stn-kxp-20-yoon-shu-cho-card-kata-sho
kanaId: kata-sho
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-20-yoon-shu-cho-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-quiz-1
kind: exercise
id: blk-stn-kxp-20-yoon-shu-cho-quiz-1
exerciseIds:
  - ex-kxp-ky2-rec-1
```

### سؤال `ex-kxp-ky2-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky2-rec-1
op: keep
id: ex-kxp-ky2-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-shu
assessesConcepts:
  - kata-shu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: シュ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شو»
  - id: b
    label: «شییو»
  - id: c
    label: «شُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — シユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ ショ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این シュ است — シ با ュ کوچک. خوانشش «شو» است.
  f2HintFa: シュ فشرده — シユ «شی‌یو» جدا.
  f3ExplainFa: シュ = «شو» — シ + ュ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-20-yoon-shu-cho-card-kata-shu
```
- هدف: `kata-shu`
- صوت: —
- Hint (F2): シュ فشرده — シユ «شی‌یو» جدا.

## بلوک 5 · `blk-stn-kxp-20-yoon-shu-cho-card-kata-cha` — kana-card
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-card-kata-cha
kind: kana-card
id: blk-stn-kxp-20-yoon-shu-cho-card-kata-cha
kanaId: kata-cha
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-20-yoon-shu-cho-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-quiz-2
kind: exercise
id: blk-stn-kxp-20-yoon-shu-cho-quiz-2
exerciseIds:
  - ex-kxp-ky2-rcl-1
  - ex-kxp-ky2-rcl-2
```

### سؤال `ex-kxp-ky2-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-ky2-rcl-1
op: keep
id: ex-kxp-ky2-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-sho
assessesConcepts:
  - kata-sho
lineRef: null
difficulty: 1
promptFa: کانای «شُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ショ
  - id: b
    label: シヨ
  - id: c
    label: シュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این シヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این シュ است — کانای دیگری از همین بسته با خوانشِ «شو».
production: null
feedback:
  f1Fa: کانای «شُ» این نیست — シ با ョ کوچک.
  f2HintFa: ショ فشرده — シヨ «شی‌یُ» جدا.
  f3ExplainFa: «شُ» = ショ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-20-yoon-shu-cho-card-kata-sho
```
- هدف: `kata-sho`
- صوت: —
- Hint (F2): ショ فشرده — シヨ «شی‌یُ» جدا.

### سؤال `ex-kxp-ky2-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky2-rcl-2
op: keep
id: ex-kxp-ky2-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-cha
assessesConcepts:
  - kata-cha
lineRef: null
difficulty: 2
promptFa: کانای «چا» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: チャ
  - id: b
    label: チヤ
  - id: c
    label: シュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این チヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این シュ است — کانای دیگری از همین بسته با خوانشِ «شو».
production: null
feedback:
  f1Fa: کانای «چا» این نیست — チ با ャ کوچک.
  f2HintFa: チャ فشرده — チヤ «چی‌یا» جدا.
  f3ExplainFa: «چا» = チャ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-20-yoon-shu-cho-card-kata-cha
```
- هدف: `kata-cha`
- صوت: —
- Hint (F2): チャ فشرده — チヤ «چی‌یا» جدا.

## بلوک 7 · `blk-stn-kxp-20-yoon-shu-cho-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-apply
kind: example-set
id: blk-stn-kxp-20-yoon-shu-cho-apply
examples:
  - id: ex-stn-kana-ky2-apply-0
    role: reading
    ja: シャワー
    reading: شاوا
    fa: دوش
    whyFa: シャ فشرده + کششِ ー.
```

## بلوک 8 · `blk-stn-kxp-20-yoon-shu-cho-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-dec
kind: exercise
id: blk-stn-kxp-20-yoon-shu-cho-dec
exerciseIds:
  - ex-kxp-ky2-dec-1
  - ex-kxp-ky2-dec-2
```

### سؤال `ex-kxp-ky2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky2-dec-1
op: keep
id: ex-kxp-ky2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: شکلات'
promptJa: チョコ
promptJaReading: چُوکُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «چُوکُ»
  - id: b
    label: «چی‌یُوکُ»
  - id: c
    label: «چُوکُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ョ کوچک فشرده است — «چُ»، نه «چی‌یُ».
  c: 「コ」 = «کُ» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «چُوکُ» — واژه‌ی شکلات.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: チョコ = «چُوکُ» (شکلات).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-ky2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky2-dec-2
op: keep
id: ex-kxp-ky2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: نوشیدنی داغ'
promptJa: チャイ
promptJaReading: چای
audio: null
audioLineRef: null
options:
  - id: a
    label: «چای»
  - id: b
    label: «چی‌ای»
  - id: c
    label: «چاا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ャ کوچک فشرده است — «چا»، نه «چی‌ا».
  c: 「イ」 یکی است — کشش ندارد.
production: null
feedback:
  f1Fa: «چای» — واژه‌ی چای.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: チャイ = «چای» (چای).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 9 · `blk-stn-kxp-20-yoon-shu-cho-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-wrapup
kind: wrap-up
id: blk-stn-kxp-20-yoon-shu-cho-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۲ — チャ行 و ショ
itemsFa:
  - 'چا و شُ فشرده در وام‌واژه‌ها: チャイ، ショット.'
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی シャワー را خواندی — シャ فشرده + کششِ ー.
```
