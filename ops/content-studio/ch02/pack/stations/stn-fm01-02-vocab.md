---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-02-vocab
  type: vocab
  order: 2
  core: true
  prerequisites:
    - stn-fm01-01-anchor
  lineRefs:
    - s-first-meeting-01-l1
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l6
    - s-first-meeting-01-l7
    - s-first-meeting-01-l8
  objectiveCode: identity-vocab-core
  teachesConcepts: null
  estMinutes: 9
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-watashi
    - s-fm01-watashi
    - w-fm01-san
    - s-fm01-san
    - w-fm01-nihonjin
    - s-fm01-nihonjin
    - w-fm01-chuugokujin
    - s-fm01-chuugokujin
    - w-fm01-daigaku
    - s-fm01-daigaku
    - w-fm01-sensee
    - s-fm01-sensee
    - w-fm01-anokata
    - s-fm01-anokata
    - w-fm01-iranjin
    - s-fm01-iranjin
titleFa: واژه‌های هویت
objectiveFa: '۸ واژهٔ هویت را با صدا بشناس: من، پسوند さん، سه ملیت، دانشگاه، استاد، آن شخص'
knowledge:
  taughtHere:
    - identity-vocab-core
    - voc-anokata
    - voc-chuugokujin
    - voc-daigaku
    - voc-iranjin
    - voc-nihonjin
    - voc-san
    - voc-sensee
    - voc-watashi
  cumulativeBeforeCount: 289
  cumulativeCount: 297
---

# ایستگاه ۲ — واژه‌های هویت

- نوع: `vocab` · هسته: بله · زمان: ~۹′
- هدف: ۸ واژهٔ هویت را با صدا بشناس: من، پسوند さん، سه ملیت، دانشگاه، استاد، آن شخص
- پیش‌نیازها (محافظت‌شده): `stn-fm01-01-anchor`
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `identity-vocab-core` · `voc-anokata` · `voc-chuugokujin` · `voc-daigaku` · `voc-iranjin` · `voc-nihonjin` · `voc-san` · `voc-sensee` · `voc-watashi`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-v1-card-watashi` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-watashi
kind: vocab-card
id: blk-v1-card-watashi
wordId: voc-watashi
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 2 · `blk-v1-card-san` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-san
kind: vocab-card
id: blk-v1-card-san
wordId: voc-san
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 3 · `blk-v1-card-nihonjin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-nihonjin
kind: vocab-card
id: blk-v1-card-nihonjin
wordId: voc-nihonjin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-v1-ret-1` — exercise (تمرین)
```yaml blk:blk-v1-ret-1
kind: exercise
id: blk-v1-ret-1
exerciseIds:
  - ex-fm01-v1-p1-aud-1
  - ex-fm01-v1-p1-aud-2
```

### سؤال `ex-fm01-v1-p1-aud-1` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v1-p1-aud-1
op: keep
id: ex-fm01-v1-p1-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-watashi
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-watashi
audioLineRef: null
options:
  - id: a
    label: شما / تو
  - id: b
    label: آن شخص
  - id: c
    label: من
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شما / تو» مخاطب را خطاب می‌کند — واژهٔ شنیده‌شده دربارهٔ خودِ گوینده است.
  b: «آن شخص» یعنی あのかた — شخصِ سوم؛ این واژه اول شخص است.
feedback:
  f1Fa: صدا همین‌جا قابل پخش است — واژهٔ شنیده‌شده دربارهٔ خودِ گوینده است.
  f2HintFa: واژه‌ای که گوینده با آن به خودش اشاره می‌کند.
  f3ExplainFa: わたし = من (ضمیر اول شخص).
assessmentRole: practice
referenceBlockId: blk-v1-card-watashi
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): واژه‌ای که گوینده با آن به خودش اشاره می‌کند.

### سؤال `ex-fm01-v1-p1-aud-2` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v1-p1-aud-2
op: keep
id: ex-fm01-v1-p1-aud-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-nihonjin
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — کدام ملیت را شنیدی؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-nihonjin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: ژاپنی
  - id: c
    label: کره‌ای
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん — واژهٔ شنیده‌شده با «نی» آغاز می‌شد، نه با «چی».
  c: کره‌ای = かんこくじん — «نی‌هون‌جین» را شنیدی، نه «کان‌کوکو».
feedback:
  f1Fa: ملیتِ گوینده را از صدا تشخیص بده — にほんじん و ちゅうごくじん را قاطی نکن.
  f2HintFa: 'نی‌هون‌جین — موراها را کامل بشنو: نی+هون+جین.'
  f3ExplainFa: にほんじん = ژاپنی (اهل ژاپن).
assessmentRole: practice
referenceBlockId: blk-v1-card-nihonjin
```
- هدف: `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): نی‌هون‌جین — موراها را کامل بشنو: نی+هون+جین.

## بلوک 5 · `blk-v1-card-chuugokujin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-chuugokujin
kind: vocab-card
id: blk-v1-card-chuugokujin
wordId: voc-chuugokujin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 6 · `blk-v1-card-daigaku` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-daigaku
kind: vocab-card
id: blk-v1-card-daigaku
wordId: voc-daigaku
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 7 · `blk-v1-card-sensee` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-sensee
kind: vocab-card
id: blk-v1-card-sensee
wordId: voc-sensee
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 8 · `blk-v1-ret-2` — exercise (تمرین)
```yaml blk:blk-v1-ret-2
kind: exercise
id: blk-v1-ret-2
exerciseIds:
  - ex-fm01-v1-p2-txt-1
  - ex-fm01-v1-p2-aud-1
```

### سؤال `ex-fm01-v1-p2-txt-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-v1-p2-txt-1
op: keep
id: ex-fm01-v1-p2-txt-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: この言葉（ことば）は何（なに）？ — だいがく
promptJa: だいがく
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دانشگاه
  - id: b
    label: مدرسه
  - id: c
    label: معلم
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: مدرسه = がっこう — در این فصل نیست؛ جفت اشتباه‌پذیر آینده.
  c: معلم = せんせい — ربط کار/مکان را قاطی نکن.
feedback:
  f1Fa: این واژه محلِ کارِ علیِ استاد است؛ «د» با صدا، «گ» هم.
  f2HintFa: محل کارِ علیِ استاد — だいがくの せんせい.
  f3ExplainFa: 'だいがく = دانشگاه (الگو: だい=بزرگ + がく=مکتب/علم).'
assessmentRole: practice
referenceBlockId: blk-v1-card-daigaku
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): محل کارِ علیِ استاد — だいがくの せんせい.

### سؤال `ex-fm01-v1-p2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-v1-p2-aud-1
op: keep
id: ex-fm01-v1-p2-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام ملیت؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: ژاپنی
  - id: b
    label: ایرانی
  - id: c
    label: چینی
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ژاپنی = にほんじん — «چیووگوکوجین» را شنیدی، نه «نی‌هونجین».
  b: ایرانی = イランじん — «چیووگوکوجین» را شنیدی، نه «ایران‌جین».
feedback:
  f1Fa: به ملیتی که در واژهٔ شنیده‌شده آمده گوش کن — کانای «چ» کشیده را با «جو» قاطی نکن.
  f2HintFa: 'دقت کن: در چیووگوکو فقط واکهٔ «چیوو» کشیده است — ごく کوتاه می‌آید.'
  f3ExplainFa: ちゅうごくじん = چینی (اهل چین).
assessmentRole: practice
referenceBlockId: blk-v1-card-chuugokujin
```
- هدف: `voc-chuugokujin`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): دقت کن: در چیووگوکو فقط واکهٔ «چیوو» کشیده است — ごく کوتاه می‌آید.

## بلوک 9 · `blk-v1-card-anokata` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-anokata
kind: vocab-card
id: blk-v1-card-anokata
wordId: voc-anokata
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 10 · `blk-v1-card-iranjin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-iranjin
kind: vocab-card
id: blk-v1-card-iranjin
wordId: voc-iranjin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 11 · `blk-v1-ret-3` — exercise (تمرین)
```yaml blk:blk-v1-ret-3
kind: exercise
id: blk-v1-ret-3
exerciseIds:
  - ex-fm01-v1-p3-match-1
```

### سؤال `ex-fm01-v1-p3-match-1` — match-in-line (کدام واژه در این خط است) · d۱ · practice
```yaml ex:ex-fm01-v1-p3-match-1
op: keep
id: ex-fm01-v1-p3-match-1
type: match-in-line
targetSkill: vocab
targetConcept: voc-iranjin
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: کدام واژه در خط ۸ آمده است؟
promptJa: イランじん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かんこくじん
  - id: b
    label: ちゅうごくじん
  - id: c
    label: イランじん
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: かんこくじん = کره‌ای — واژهٔ نیمهٔ دوم مکالمه است.
  b: ちゅうごくじん = چینی — مالِ سورا در نیمهٔ اول مکالمه.
feedback:
  f1Fa: دربارهٔ علی می‌پرسد، نه میکی یا یامادا — واژهٔ ملیتِ علی را انتخاب کن.
  f2HintFa: یامادا سه جمله دربارهٔ علی می‌گوید؛ ملیت او کدام است؟
  f3ExplainFa: アリさん です。イランじん です。だいがくの せんせい です。
assessmentRole: practice
referenceBlockId: blk-v1-card-iranjin
```
- هدف: `voc-iranjin`
- صوت: —
- Hint (F2): یامادا سه جمله دربارهٔ علی می‌گوید؛ ملیت او کدام است؟

## بلوک 12 · `blk-v1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v1-wrap
kind: wrap-up
id: blk-v1-wrap
titleFa: 'امروز: ۸ واژهٔ هویت'
itemsFa:
  - わたし · 〜さん · にほんじん · ちゅうごくじん · だいがく · せんせい · あのかた · イランじん
  - ۱۶ کارت مرور (متن + صدا) ثبت شد — صف مرور روزانه با موتور FSRS فعال می‌شود.
```
