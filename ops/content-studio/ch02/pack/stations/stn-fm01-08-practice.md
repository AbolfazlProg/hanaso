---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-08-practice
  type: practice
  order: 10
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
    - stn-fm01-05-grammar-qa
    - stn-fm01-desune
    - stn-fm01-07-listen
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l6
    - s-first-meeting-01-l7
    - s-first-meeting-01-l8
  objectiveCode: self-intro-practice
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین هدایت‌شدهٔ معرفی و سؤال
objectiveFa: واژگان و دو الگوی خبری/پرسشی را در جمله‌های تازه ترکیب کن.
knowledge:
  taughtHere:
    - self-intro-practice
  cumulativeBeforeCount: 309
  cumulativeCount: 289
---

# ایستگاه ۱۰ — تمرین هدایت‌شدهٔ معرفی و سؤال

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: واژگان و دو الگوی خبری/پرسشی را در جمله‌های تازه ترکیب کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu` · `stn-fm01-05-grammar-qa` · `stn-fm01-desune` · `stn-fm01-07-listen`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `self-intro-practice`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p10-scene` — scene (کارت صحنه)
```yaml blk:blk-p10-scene
kind: scene
id: blk-p10-scene
titleFa: چهار فعالیت کوتاه
bodyFa: این‌جا چیز تازه‌ای آموزش داده نمی‌شود؛ فقط آموخته‌های همین بخش را در جمله‌های تازه به‌کار می‌بری.
```

## بلوک 2 · `blk-p10-c1` — exercise (تمرین)
```yaml blk:blk-p10-c1
kind: exercise
id: blk-p10-c1
exerciseIds:
  - ex-fm01-p10-aud
  - ex-fm01-p10-prod
  - ex-fm01-p10-prod-name
```

### سؤال `ex-fm01-p10-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-p10-aud
op: keep
id: ex-fm01-p10-aud
type: audio-meaning
targetSkill: vocab
targetConcept: voc-watashi
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه بود؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-watashi
audioLineRef: null
options:
  - id: a
    label: من
  - id: b
    label: شما / تو
  - id: c
    label: آن شخص
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «شما / تو» مخاطب است، نه خود گوینده.
  c: 「آن شخص」 شخص سوم است.
production: null
feedback:
  f1Fa: واژهٔ شنیده‌شده دربارهٔ خودِ گوینده است.
  f2HintFa: ضمیر اول‌شخص.
  f3ExplainFa: わたし = من — ضمیر اول‌شخص ژاپنی.
assessmentRole: practice
referenceBlockId: blk-v2-card-watashi
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): ضمیر اول‌شخص.

### سؤال `ex-fm01-p10-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p10-prod
op: keep
id: ex-fm01-p10-prod
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: جملهٔ «من ایرانی‌ام» را با قطعات بساز.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks: null
correctOrder: null
chips:
  - id: p1
    ja: わたしは
  - id: p2
    ja: イランじん
  - id: p3
    ja: です
acceptedChipOrder:
  - p1
  - p2
  - p3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع + هویت + پایان‌بندی.
  f2HintFa: 'سه بخش را به ترتیب بچین: موضوع، ملیت، پایان‌بندی.'
  f3ExplainFa: わたしは イランじんです = من ایرانی‌ام.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین: موضوع، ملیت، پایان‌بندی.

### سؤال `ex-fm01-p10-prod-name` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p10-prod-name
op: keep
id: ex-fm01-p10-prod-name
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: جملهٔ «[نام تو] ایرانی است» را با قطعات بساز.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks: null
correctOrder: null
chips:
  - id: n1
    ja: ___NAME___
  - id: n2
    ja: は
  - id: n3
    ja: イランじん
  - id: n4
    ja: です
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'ترتیب: نام، نشانهٔ موضوع، ملیت، پایان‌بندی.'
  f2HintFa: نام خودت را در جای خالی بنویس و بقیهٔ قطعات را به ترتیب بچین.
  f3ExplainFa: '[نام]は イランじんです = [نام تو] ایرانی است.'
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): نام خودت را در جای خالی بنویس و بقیهٔ قطعات را به ترتیب بچین.

## بلوک 3 · `blk-p10-c2` — exercise (تمرین)
```yaml blk:blk-p10-c2
kind: exercise
id: blk-p10-c2
exerciseIds:
  - ex-fm01-p10-cloze
  - ex-fm01-p10-response
  - ex-fm01-p10-cloze-topic
```

### سؤال `ex-fm01-p10-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p10-cloze
op: keep
id: ex-fm01-p10-cloze
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «چینی است؟»'
promptJa: ちゅうごくじん___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ね
  - id: c
    label: は
correctOptionId: a
clozeTokens:
  - ちゅうごくじん
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ね تأیید می‌سازد، نه سؤال.
  c: は نشانهٔ موضوع است، نه پایان‌بندی سؤال.
production: null
feedback:
  f1Fa: برای سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: همان پایان‌بندی مؤدبانه را قبل از نشانهٔ پرسش بگذار.
  f3ExplainFa: ちゅうごくじんですか = چینی است؟
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): همان پایان‌بندی مؤدبانه را قبل از نشانهٔ پرسش بگذار.

### سؤال `ex-fm01-p10-response` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-p10-response
op: keep
id: ex-fm01-p10-response
type: response-select
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: کدام جمله سؤال است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ソラさんは ちゅうごくじんですか。
  - id: b
    label: ソラさんは ちゅうごくじんですね。
  - id: c
    label: ソラさんは ちゅうごくじんです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ね تأیید می‌سازد، نه سؤال.
  c: です جملهٔ خبری است.
production: null
feedback:
  f1Fa: سؤال با ですか ساخته می‌شود.
  f2HintFa: جمله‌ای را انتخاب کن که با か تمام شود.
  f3ExplainFa: ですか سؤال می‌سازد؛ ですね تأیید می‌کند.
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): جمله‌ای را انتخاب کن که با か تمام شود.

### سؤال `ex-fm01-p10-cloze-topic` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p10-cloze-topic
op: keep
id: ex-fm01-p10-cloze-topic
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «دربارهٔ من، اطلاعاتی می‌دهم»'
promptJa: わたし___ イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: です
  - id: c
    label: さん
correctOptionId: a
clozeTokens:
  - わたし
  - null
  - ' イランじんです。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: です پایان جمله است، نه نشانهٔ موضوع.
  c: さん پسوند نام است، نه نشانهٔ موضوع.
production: null
feedback:
  f1Fa: بعد از わたし نشانهٔ موضوع می‌آید.
  f2HintFa: همان نشانه‌ای که «وا» خوانده می‌شود.
  f3ExplainFa: わたしは = دربارهٔ من.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): همان نشانه‌ای که «وا» خوانده می‌شود.

## بلوک 4 · `blk-p10-c3` — exercise (تمرین)
```yaml blk:blk-p10-c3
kind: exercise
id: blk-p10-c3
exerciseIds:
  - ex-fm01-p10-gist
```

### سؤال `ex-fm01-p10-gist` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-p10-gist
op: keep
id: ex-fm01-p10-gist
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - identity-vocab-core
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: گوش بده — یامادا در این خط چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l8
options:
  - id: a
    label: علی را معرفی می‌کند
  - id: b
    label: از ملیت سورا می‌پرسد
  - id: c
    label: به کیم سلام می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سؤال دربارهٔ ملیت سورا در جای دیگری است، نه این خط.
  c: کیم بعداً وارد می‌شود؛ این خط دربارهٔ علی است.
production: null
feedback:
  f1Fa: در این خط، نام علی و اطلاعات او مطرح می‌شود.
  f2HintFa: یامادا دربارهٔ یک شخص سوم حرف می‌زند.
  f3ExplainFa: アリさんです。イランじんです。だいがくの せんせいです — علی را معرفی می‌کند.
assessmentRole: practice
referenceBlockId: blk-p10-scene
```
- هدف: `identity-vocab-core`
- صوت: —
- Hint (F2): یامادا دربارهٔ یک شخص سوم حرف می‌زند.

## بلوک 5 · `blk-p10-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p10-wrap
kind: wrap-up
id: blk-p10-wrap
titleFa: آماده‌ای برای معرفی خودت
itemsFa:
  - واژه‌ها و دو الگوی خبری/پرسشی را در جمله‌های تازه به‌کار بردی.
```
