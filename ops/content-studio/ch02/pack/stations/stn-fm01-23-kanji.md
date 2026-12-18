---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-4-kanji
station:
  slug: stn-fm01-23-kanji
  type: kanji
  order: 25
  core: true
  prerequisites:
    - stn-fm01-nationality
    - stn-fm01-18-integrate
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
    - s-first-meeting-01-l10
  objectiveCode: kj-4eba
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - kj-rec-kj-4eba
    - kj-wri-kj-4eba
titleFa: کانجی 人 — انسان / شخص
objectiveFa: معنی 人 و خوانش آن را در واژه‌های ملیت همین فصل بشناس.
knowledge:
  taughtHere:
    - kj-4eba
  cumulativeBeforeCount: 329
  cumulativeCount: 288
---

# ایستگاه ۲۵ — کانجی 人 — انسان / شخص

- نوع: `kanji` · هسته: بله · زمان: ~۴′
- هدف: معنی 人 و خوانش آن را در واژه‌های ملیت همین فصل بشناس.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality` · `stn-fm01-18-integrate`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l8` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `kj-4eba`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-kj25-card-hito` — kanji-card (کارت کانجی)
```yaml blk:blk-kj25-card-hito
kind: kanji-card
id: blk-kj25-card-hito
kanjiId: kj-4eba
anchorWordIds:
  - voc-nihonjin
  - voc-chuugokujin
  - voc-iranjin
  - voc-kankokujin
noteFa: در واژه‌های ملیت این فصل، 人 به‌صورت じん خوانده می‌شود.
componentsFa:
  - 人 خودش یک انسانِ دوپا در حال راه‌رفتن است — دو خط مورب که مثل دو پا از هم باز می‌شوند و بدن را روی زمین نگه می‌دارند.
radicalFa: بن‌مایهٔ خودِ 人 — «انسان»
```
→ حقایق کانجی در `reference/kanji.md`

## بلوک 2 · `blk-kj25-ret-1` — exercise (تمرین)
```yaml blk:blk-kj25-ret-1
kind: exercise
id: blk-kj25-ret-1
exerciseIds:
  - ex-fm01-kj25-shape
  - ex-fm01-kj25-reading
```

### سؤال `ex-fm01-kj25-shape` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-kj25-shape
op: keep
id: ex-fm01-kj25-shape
type: meaning-select
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
lineRef: null
difficulty: 1
promptFa: این کانجی چه معنایی دارد؟
promptJa: 人
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: انسان / شخص
  - id: b
    label: کشور
  - id: c
    label: دانشگاه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کشور = こく؛ این کانجی انسان است.
  c: دانشگاه = だいがく؛ ربطی به 人 ندارد.
production: null
feedback:
  f1Fa: این کانجی در واژه‌های ملیت این فصل هم دیده می‌شود.
  f2HintFa: در にほんじん و ちゅうごくじن، بخش آخر همین کانجی است.
  f3ExplainFa: 人 = انسان / شخص. در واژه‌های ملیت این فصل، じん خوانده می‌شود.
assessmentRole: practice
referenceBlockId: blk-kj25-card-hito
```
- هدف: `kj-4eba`
- صوت: —
- Hint (F2): در にほんじん و ちゅうごくじن، بخش آخر همین کانجی است.

### سؤال `ex-fm01-kj25-reading` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-kj25-reading
op: keep
id: ex-fm01-kj25-reading
type: audio-meaning
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
  - voc-nihonjin
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: گوش بده — در این واژه، کانجی 人 چه خوانشی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-nihonjin
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: にん
  - id: c
    label: ひと
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: にん خوانش دیگری است که در این واژه‌های ملیت به کار نمی‌رود.
  c: ひと خوانش مستقلِ 人 است، نه خوانش آن در این ترکیب.
production: null
feedback:
  f1Fa: به بخش آخر واژهٔ شنیده‌شده دقت کن.
  f2HintFa: در واژه‌های ملیت این فصل، خوانش مشترک را یاد گرفته‌ای.
  f3ExplainFa: にほんじん = ژاپنی؛ 人 این‌جا じん خوانده می‌شود. این خوانش را به همهٔ واژه‌ها تعمیم نده.
assessmentRole: practice
referenceBlockId: blk-kj25-card-hito
```
- هدف: `kj-4eba` + `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): در واژه‌های ملیت این فصل، خوانش مشترک را یاد گرفته‌ای.

## بلوک 3 · `blk-kj25-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-kj25-examples
kind: example-set
id: blk-kj25-examples
examples:
  - id: kj25-ex1
    role: anchor
    ja: にほんじん
    reading: にほんじん
    fa: ژاپنی — 人 در این واژه じん است.
    lineRef: s-first-meeting-01-l3
  - id: kj25-ex2
    role: varied
    ja: かんこくじん
    reading: かんこくじん
    fa: کره‌ای — 人 در این واژه هم じん است.
    lineRef: s-first-meeting-01-l10
```

## بلوک 4 · `blk-kj25-ret-2` — exercise (تمرین)
```yaml blk:blk-kj25-ret-2
kind: exercise
id: blk-kj25-ret-2
exerciseIds:
  - ex-fm01-kj25-cloze
  - ex-fm01-kj25-find
```

### سؤال `ex-fm01-kj25-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-kj25-cloze
op: keep
id: ex-fm01-kj25-cloze
type: cloze
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
  - voc-nihonjin
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «ژاپنی»'
promptJa: にほん___
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - にほん
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه بخش واژهٔ ملیت.
  c: です پایان جمله است، نه بخش واژه.
production: null
feedback:
  f1Fa: بخش آخر واژهٔ ملیت، همان کانجی هدف است.
  f2HintFa: خوانش کانجی در این واژه را از خوانش‌های ملیت انتخاب کن.
  f3ExplainFa: にほんじん = ژاپنی — 人 به‌صورت じん.
assessmentRole: practice
referenceBlockId: blk-kj25-card-hito
```
- هدف: `kj-4eba` + `voc-nihonjin`
- صوت: —
- Hint (F2): خوانش کانجی در این واژه را از خوانش‌های ملیت انتخاب کن.

### سؤال `ex-fm01-kj25-find` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-kj25-find
op: keep
id: ex-fm01-kj25-find
type: response-select
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
lineRef: null
difficulty: 1
promptFa: در کدام واژه کانجی 人 هست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: にほんじん
  - id: b
    label: だいがく
  - id: c
    label: ソラさん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: だいがく کانجی دیگری دارد، نه 人.
  c: さん پسوند کانایی است و کانجی 人 ندارد.
production: null
feedback:
  f1Fa: به شکل آخر واژه‌های ملیت نگاه کن.
  f2HintFa: کانجی 人 در واژه‌های ملیت دیده می‌شود.
  f3ExplainFa: にほんじن حاوی 人 است؛ だいがく و さん این کانجی را ندارند.
assessmentRole: practice
referenceBlockId: blk-kj25-card-hito
```
- هدف: `kj-4eba`
- صوت: —
- Hint (F2): کانجی 人 در واژه‌های ملیت دیده می‌شود.

## بلوک 5 · `blk-kj25-writing` — writing-practice (تمرین نوشتن)
```yaml blk:blk-kj25-writing
kind: writing-practice
id: blk-kj25-writing
characters:
  - 人
initialMode: guided
instructionsFa: کانجی 人 را با راهنمای ترتیب خط تمرین کن.
```

## بلوک 6 · `blk-kj25-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-kj25-wrap
kind: wrap-up
id: blk-kj25-wrap
titleFa: 人 در واژه‌های ملیت
itemsFa:
  - 人 = انسان / شخص.
  - در にほんじん، ちゅうごくじん، イランじん و かんこくじん، 人 به‌صورت じん خوانده می‌شود.
```
