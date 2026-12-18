---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-4-kanji
station:
  slug: stn-fm01-kanji-kuni
  type: kanji
  order: 26
  core: true
  prerequisites:
    - stn-fm01-23-kanji
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l10
  objectiveCode: kj-56fd
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - kj-rec-kj-56fd
    - kj-wri-kj-56fd
titleFa: کانجی 国 — کشور
objectiveFa: معنی 国 و خوانش آن را در واژه‌های همین فصل تشخیص بده.
knowledge:
  taughtHere:
    - kj-56fd
  cumulativeBeforeCount: 330
  cumulativeCount: 288
---

# ایستگاه ۲۶ — کانجی 国 — کشور

- نوع: `kanji` · هسته: بله · زمان: ~۴′
- هدف: معنی 国 و خوانش آن را در واژه‌های همین فصل تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-23-kanji`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `kj-56fd`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-kj26-card-kuni` — kanji-card (کارت کانجی)
```yaml blk:blk-kj26-card-kuni
kind: kanji-card
id: blk-kj26-card-kuni
kanjiId: kj-56fd
anchorWordIds:
  - voc-chuugokujin
  - voc-kankokujin
noteFa: 国 در かんこく به شکل こく و در ちゅうごく به شکل ごく شنیده می‌شود.
componentsFa:
  - 国 = قاب مربعی 囗 (مرز و محدودهٔ سرزمین) + 玉 (گوهر درون قاب).
  - 'داستانش: گوهری که پادشاه داخل مرزهای سرزمینش نگه می‌داشت — «سرزمینِ من».'
radicalFa: '囗 — «قاب/محصورکننده»: همان مربع دور کانجی'
```
→ حقایق کانجی در `reference/kanji.md`

## بلوک 2 · `blk-kj26-ret-1` — exercise (تمرین)
```yaml blk:blk-kj26-ret-1
kind: exercise
id: blk-kj26-ret-1
exerciseIds:
  - ex-fm01-kj26-shape
  - ex-fm01-kj26-reading
```

### سؤال `ex-fm01-kj26-shape` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-kj26-shape
op: keep
id: ex-fm01-kj26-shape
type: meaning-select
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
lineRef: null
difficulty: 1
promptFa: این کانجی چه معنایی دارد؟
promptJa: 国
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دانشگاه
  - id: b
    label: کشور
  - id: c
    label: استاد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دانشگاه = だいがく؛ این کانجی کشور است.
  c: استاد = せんせい؛ ربطی به 国 ندارد.
production: null
feedback:
  f1Fa: این کانجی در واژه‌های کره و چین این فصل هم دیده می‌شود.
  f2HintFa: در かんこく و ちゅうごく، بخش اول همین کانجی است.
  f3ExplainFa: 国 = کشور؛ در واژه‌های این فصل همین معنی را دارد.
assessmentRole: practice
referenceBlockId: blk-kj26-card-kuni
```
- هدف: `kj-56fd`
- صوت: —
- Hint (F2): در かんこく و ちゅうごく، بخش اول همین کانجی است.

### سؤال `ex-fm01-kj26-reading` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-kj26-reading
op: keep
id: ex-fm01-kj26-reading
type: cloze
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: خوانش آوایی 国 در かんこく کدام است؟
promptJa: かんこく
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: こく
  - id: b
    label: ごく
  - id: c
    label: くに
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ごく خوانش 国 در ちゅうごく است، نه در かんこく.
  c: くに خوانش مستقلِ 国 است، نه خوانش آن در این واژه.
production: null
feedback:
  f1Fa: به بخش دوم واژهٔ کره دقت کن.
  f2HintFa: خوانش کانجی کشور در این واژه را از گزینه‌ها انتخاب کن.
  f3ExplainFa: かんこく = کره؛ 国 این‌جا こく خوانده می‌شود. در ちゅうごく به شکل ごく شنیده می‌شود.
assessmentRole: practice
referenceBlockId: blk-kj26-card-kuni
```
- هدف: `kj-56fd` + `voc-kankokujin`
- صوت: —
- Hint (F2): خوانش کانجی کشور در این واژه را از گزینه‌ها انتخاب کن.

## بلوک 3 · `blk-kj26-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-kj26-examples
kind: example-set
id: blk-kj26-examples
examples:
  - id: kj26-ex1
    role: anchor
    ja: かんこく
    reading: かんこく
    fa: کره — 国 این‌جا こく.
    lineRef: s-first-meeting-01-l10
  - id: kj26-ex2
    role: varied
    ja: ちゅうごく
    reading: ちゅうごく
    fa: چین — 国 این‌جا ごく.
    lineRef: s-first-meeting-01-l5
```

## بلوک 4 · `blk-kj26-ret-2` — exercise (تمرین)
```yaml blk:blk-kj26-ret-2
kind: exercise
id: blk-kj26-ret-2
exerciseIds:
  - ex-fm01-kj26-find
  - ex-fm01-kj26-cloze
```

### سؤال `ex-fm01-kj26-find` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-kj26-find
op: keep
id: ex-fm01-kj26-find
type: response-select
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
lineRef: null
difficulty: 1
promptFa: در کدام واژه کانجی 国 هست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かんこくじん
  - id: b
    label: にほんじん
  - id: c
    label: ソラさん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: にほんじん حاوی 国 نیست.
  c: さん پسوند کانایی است و کانجی 国 ندارد.
production: null
feedback:
  f1Fa: به شکل واژه‌های کره و چین نگاه کن.
  f2HintFa: کانجی 国 در かんこく و ちゅうごく دیده می‌شود.
  f3ExplainFa: かんこくじん حاوی 国 است؛ にほんじんと さん این کانجی را ندارند.
assessmentRole: practice
referenceBlockId: blk-kj26-card-kuni
```
- هدف: `kj-56fd`
- صوت: —
- Hint (F2): کانجی 国 در かんこく و ちゅうごく دیده می‌شود.

### سؤال `ex-fm01-kj26-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-kj26-cloze
op: keep
id: ex-fm01-kj26-cloze
type: cloze
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: در واژهٔ かんこくじん، کانجی 国 چه بخشی از معنی را می‌سازد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کشور
  - id: b
    label: اهل
  - id: c
    label: مردم
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اهل = じん؛ این بخش دوم واژه است.
  c: مردم در این واژه با じن بیان می‌شود، نه 国.
production: null
feedback:
  f1Fa: به دو بخش واژه دقت کن.
  f2HintFa: بخش اول واژه را از بخش دوم جدا کن.
  f3ExplainFa: 国 = کشور؛ じん = اهل. かんこくじん = اهل کره.
assessmentRole: practice
referenceBlockId: blk-kj26-card-kuni
```
- هدف: `kj-56fd` + `voc-kankokujin`
- صوت: —
- Hint (F2): بخش اول واژه را از بخش دوم جدا کن.

## بلوک 5 · `blk-kj26-writing` — writing-practice (تمرین نوشتن)
```yaml blk:blk-kj26-writing
kind: writing-practice
id: blk-kj26-writing
characters:
  - 国
initialMode: guided
instructionsFa: کانجی 国 را با راهنمای ترتیب خط تمرین کن.
```

## بلوک 6 · `blk-kj26-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-kj26-wrap
kind: wrap-up
id: blk-kj26-wrap
titleFa: 国، کشور
itemsFa:
  - 国 = کشور.
  - 'خوانش 国 را به همهٔ ترکیب‌ها تعمیم نده: در かんこく → こく، در ちゅうごく → ごく.'
```
