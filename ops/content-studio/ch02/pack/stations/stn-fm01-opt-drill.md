---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: optional-practice
station:
  slug: stn-fm01-opt-drill
  type: review
  order: 30
  core: false
  prerequisites:
    - stn-fm01-05-grammar-qa
    - stn-fm01-desune
    - stn-fm01-12-grammar-mo
    - stn-fm01-13-grammar-dewa
    - stn-fm01-nationality-vs-origin
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l7
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
  objectiveCode: drill-discrimination
  teachesConcepts:
    - drill-discrimination
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین تمایزهای دشوار (اختیاری)
objectiveFa: چند تمایز دشوار این فصل را در چهار سؤال کوتاه تمرین کن.
knowledge:
  taughtHere:
    - drill-discrimination
  cumulativeBeforeCount: 612
  cumulativeCount: 566
---

# ایستگاه ۳۰ — تمرین تمایزهای دشوار (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۴′
- هدف: چند تمایز دشوار این فصل را در چهار سؤال کوتاه تمرین کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-05-grammar-qa` · `stn-fm01-desune` · `stn-fm01-12-grammar-mo` · `stn-fm01-13-grammar-dewa` · `stn-fm01-nationality-vs-origin`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l7` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `drill-discrimination`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-or30-scene` — scene (کارت صحنه)
```yaml blk:blk-or30-scene
kind: scene
id: blk-or30-scene
titleFa: چهار تمایز
bodyFa: ですکا در برابر ですね، は در برابر も، ملیت در برابر خاستگاه، و صدای ん — هر سؤال فقط یک مهارت را می‌سنجد.
```

## بلوک 2 · `blk-or30-drill` — exercise (تمرین)
```yaml blk:blk-or30-drill
kind: exercise
id: blk-or30-drill
exerciseIds:
  - ex-fm01-or30-desuka
  - ex-fm01-or30-ha-mo
  - ex-fm01-or30-origin
  - ex-fm01-or30-n
```

### سؤال `ex-fm01-or30-desuka` — response-select (پاسخ موقعیتی) · d۳ · practice
```yaml ex:ex-fm01-or30-desuka
op: keep
id: ex-fm01-or30-desuka
type: response-select
targetSkill: grammar
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: null
difficulty: 3
promptFa: می‌خواهی چیزی را که فهمیده‌ای تأیید کنی، نه سؤال مستقیم بپرسی. کدام پایان مناسب است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですね
  - id: b
    label: ですか
  - id: c
    label: です
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ですか سؤال مستقیم است، نه تأیید.
  c: です جملهٔ خبری است و تأیید نمی‌سازد.
production: null
feedback:
  f1Fa: تأیید با ね ساخته می‌شود.
  f2HintFa: سؤال مستقیم با か ساخته می‌شود.
  f3ExplainFa: ですね تأیید می‌کند؛ ですか سؤال می‌سازد.
assessmentRole: practice
referenceBlockId: blk-or30-scene
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): سؤال مستقیم با か ساخته می‌شود.

### سؤال `ex-fm01-or30-ha-mo` — cloze (جای‌خالی الگو) · d۳ · practice
```yaml ex:ex-fm01-or30-ha-mo
op: keep
id: ex-fm01-or30-ha-mo
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: null
difficulty: 3
promptFa: 'جای خالی را پر کن: «کیم هم چینی است؟»'
promptJa: キムさん___ ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: も
  - id: b
    label: は
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - キムさん
  - null
  - ' ちゅうごくじんですか。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は معنی «هم» نمی‌دهد.
  c: か سؤال می‌سازد و در این جایگاه نمی‌نشیند.
production: null
feedback:
  f1Fa: نشانه‌ای که «هم» را می‌رساند، پس از نامِ شخص می‌نشیند.
  f2HintFa: は موضوع را مشخص می‌کند، نه «هم».
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-or30-scene
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): は موضوع را مشخص می‌کند، نه «هم».

### سؤال `ex-fm01-or30-origin` — response-select (پاسخ موقعیتی) · d۳ · practice
```yaml ex:ex-fm01-or30-origin
op: keep
id: ex-fm01-or30-origin
type: response-select
targetSkill: grammar
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: null
difficulty: 3
promptFa: کدام جمله دربارهٔ خاستگاه است، نه ملیت؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かんこくから きました。
  - id: b
    label: かんこくじんです。
  - id: c
    label: ちゅうごくじんですか。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این جمله دربارهٔ ملیت است.
  c: این جمله سؤال دربارهٔ ملیت است، نه خاستگاه.
production: null
feedback:
  f1Fa: به から きました دقت کن.
  f2HintFa: برای پرسش «اهل کجایی» فعل آمدن به کار می‌رود؛ به ذرهٔ پس از نام کشور دقت کن.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام — خاستگاه.
assessmentRole: practice
referenceBlockId: blk-or30-scene
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): برای پرسش «اهل کجایی» فعل آمدن به کار می‌رود؛ به ذرهٔ پس از نام کشور دقت کن.

### سؤال `ex-fm01-or30-n` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-or30-n
op: keep
id: ex-fm01-or30-n
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-mora-n
lineRef: null
difficulty: 3
promptFa: 'گوش بده: کدام شکل کامل را شنیدی؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: かここじん
  - id: b
    label: かんこくじん
  - id: c
    label: かんこじん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: かここじん مورای ん را جا انداخته.
  c: かんこじん مورای く را جا انداخته.
production: null
feedback:
  f1Fa: شنیده‌شده شش مورا داشت؛ مورای ん و く کامل بودند.
  f2HintFa: شکل ناقصی که ん یا く را حذف کرده انتخاب نکن.
  f3ExplainFa: かんこくじん = کره‌ای — کامل.
assessmentRole: practice
referenceBlockId: blk-or30-scene
```
- هدف: `voc-kankokujin` + `listen-mora-n`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): شکل ناقصی که ん یا く را حذف کرده انتخاب نکن.

## بلوک 3 · `blk-or30-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-or30-wrap
kind: wrap-up
id: blk-or30-wrap
titleFa: تمایزها
itemsFa:
  - تمایزها را با باکت و ساختار تشخیص بده، نه فقط با آهنگ صدا.
```
