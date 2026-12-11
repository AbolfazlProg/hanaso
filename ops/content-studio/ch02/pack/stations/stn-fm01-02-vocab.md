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
objectiveFa: '۸ واژهٔ مهم برای معرفی آدم‌ها را بشناس: من، さん، سه ملیت، دانشگاه، استاد و «آن شخص (با احترام)».'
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
- هدف: ۸ واژهٔ مهم برای معرفی آدم‌ها را بشناس: من، さん، سه ملیت، دانشگاه، استاد و «آن شخص (با احترام)».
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
promptFa: به این واژه گوش بده. معنی آن چیست؟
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
    label: آن شخص (با احترام)
  - id: c
    label: من
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این معنی برای «من» نیست؛ «わたし» دربارهٔ خودِ گوینده است.
  b: «آن شخص (با احترام)» در این فصل با «あのかた» می‌آید، نه با این واژه.
feedback:
  f1Fa: این واژه را وقتی می‌شنوی که کسی دربارهٔ خودش حرف می‌زند.
  f2HintFa: ضمیری است که گوینده برای اشاره به خودش به کار می‌برد.
  f3ExplainFa: «わたし» یعنی «من».
assessmentRole: practice
referenceBlockId: blk-v1-card-watashi
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): ضمیری است که گوینده برای اشاره به خودش به کار می‌برد.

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
promptFa: به این واژه گوش بده. نام کدام ملیت را می‌شنوی؟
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
    label: اهل کرهٔ جنوبی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «چینی» می‌شود «ちゅうごくじん» و با صدای «چو» شروع می‌شود.
  c: «اهل کرهٔ جنوبی» می‌شود «かんこくじん» و با صدای «کان» شروع می‌شود.
feedback:
  f1Fa: 'به بخش اول واژه گوش کن: «نی‌هون...» را شنیدی.'
  f2HintFa: این واژه ملیت کسی است که اهل «نیهون» (ژاپن) است.
  f3ExplainFa: «にほんじん» یعنی «ژاپنی (اهل ژاپن)».
assessmentRole: practice
referenceBlockId: blk-v1-card-nihonjin
```
- هدف: `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): این واژه ملیت کسی است که اهل «نیهون» (ژاپن) است.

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
promptFa: معنی واژهٔ «だいがく» کدام است؟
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
  b: «مدرسه» در ژاپنی واژهٔ دیگری است و در این فصل آموزش داده نشده.
  c: «معلم یا استاد» در این فصل با «せんせい» می‌آید.
feedback:
  f1Fa: این واژه نام جایی است که در آن آموزش عالی ارائه می‌شود.
  f2HintFa: به معنای خود واژه توجه کن؛ «だいがく» نام یک نهاد آموزشی است.
  f3ExplainFa: «だいがく» یعنی «دانشگاه».
assessmentRole: practice
referenceBlockId: blk-v1-card-daigaku
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): به معنای خود واژه توجه کن؛ «だいがく» نام یک نهاد آموزشی است.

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
promptFa: به این واژه گوش بده. نام کدام ملیت را می‌شنوی؟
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
  a: «ژاپنی» را با «にほんじん» می‌گویند.
  b: «ایرانی» را با «イランじん» می‌گویند.
feedback:
  f1Fa: 'به ابتدای واژه گوش کن: بخش «ちゅう» را با واکهٔ کشیده می‌شنوی.'
  f2HintFa: 'این واژه شش مورا دارد: ちゅ・う・ご・く・じ・ん.'
  f3ExplainFa: «ちゅうごくじん» یعنی «چینی؛ اهل چین».
assessmentRole: practice
referenceBlockId: blk-v1-card-chuugokujin
```
- هدف: `voc-chuugokujin`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): این واژه شش مورا دارد: ちゅ・う・ご・く・じ・ん.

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
promptFa: در خط ۸، یامادا ملیت علی را با کدام واژه می‌گوید؟
promptJa: null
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
  a: «かんこくじん» یعنی «اهل کرهٔ جنوبی» و در بخش دوم مکالمه دربارهٔ کیم می‌آید.
  b: «ちゅうごくじん» یعنی چینی و دربارهٔ سورا استفاده شده است.
feedback:
  f1Fa: دربارهٔ علی است؛ دنبال ملیتی باش که به ایران مربوط می‌شود.
  f2HintFa: نام کشور «ایران» را در یکی از گزینه‌ها می‌بینی.
  f3ExplainFa: 'می‌شنویم: «アリさんです。イランじんです». پس واژهٔ درست «イランじん» است.'
assessmentRole: practice
referenceBlockId: blk-v1-card-iranjin
```
- هدف: `voc-iranjin`
- صوت: —
- Hint (F2): نام کشور «ایران» را در یکی از گزینه‌ها می‌بینی.

## بلوک 12 · `blk-v1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v1-wrap
kind: wrap-up
id: blk-v1-wrap
titleFa: جمع‌بندی این ایستگاه
itemsFa:
  - 'در این ایستگاه ۸ واژهٔ مهم را یاد گرفتی: わたし، 〜さん، にほんじん، ちゅうごくじん، だいがく، せんせい، あのかた و イランじん.'
  - برای این واژه‌ها کارت مرور هم ثبت شده است تا در مرورهای بعدی دوباره تمرینشان کنی.
```
