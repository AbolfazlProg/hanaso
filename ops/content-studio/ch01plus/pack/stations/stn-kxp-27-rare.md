---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-27-rare
  type: review
  order: 27
  core: false
  prerequisites:
    - stn-kxp-26-final-task
  lineRefs: []
  objectiveCode: kana-opt-review
  teachesConcepts: null
  estMinutes: 7
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: املاهای کم‌کاربرد (اختیاری)
objectiveFa: ぢ/づ، ヂ/ヅ و ヲ را به‌عنوان املا می‌شناسی، نه صدای تازه
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 334
  cumulativeCount: 152
---

# ایستگاه ۲۷ — املاهای کم‌کاربرد (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۷′
- هدف: ぢ/づ، ヂ/ヅ و ヲ را به‌عنوان املا می‌شناسی، نه صدای تازه
- پیش‌نیازها (محافظت‌شده): `stn-kxp-26-final-task`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-21-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-21-scene
kind: scene
id: blk-stn-kxp-21-scene
titleFa: املاهای کم‌کاربرد
bodyFa: 'چند املا در ژاپنیِ امروز کمیاب‌اند اما هنوز در واژه‌های مشخص زنده‌اند: ぢ/づ (که در تلفظ با じ/ず یکی‌اند و انتخابشان تابع املای واژه است) و ヲ (که فقط در متون قدیمی یا تأکیدی دیده می‌شود). این‌ها صدای تازه‌ای ندارند — فقط شکل نوشتاریِ آشناترند.'
```

## بلوک 2 · `blk-stn-kxp-21-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-21-prereq
kind: rule-prereq
id: blk-stn-kxp-21-prereq
titleFa: سه املا در یک نگاه
items:
  - glyph: ぢ
    readingFa: «جی» — هم‌صدا با じ
    noteFa: در واژه‌هایی مثل ちぢむ (کوچک شدن).
  - glyph: づ
    readingFa: «زُ» — هم‌صدا با ず
    noteFa: در واژه‌هایی مثل つづく (ادامه یافتن).
  - glyph: ヲ
    readingFa: «اُ» — مثل を
    noteFa: امروز تقریباً فقط در متن‌های مؤدبانه/قدیمی یا شعر.
```

## بلوک 3 · `blk-stn-kxp-21-rec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-21-rec
kind: exercise
id: blk-stn-kxp-21-rec
exerciseIds:
  - ex-kxp-21-rec-1
  - ex-kxp-21-rec-2
```

### سؤال `ex-kxp-21-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-21-rec-1
op: keep
id: ex-kxp-21-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-di
assessesConcepts:
  - hira-di
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぢ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ニャ
  - id: b
    label: «شی»
  - id: c
    label: «جی»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «جی» صدای کانای دیگری است.
  b: «شی» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ぢ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ぢ» با خوانش «جی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-di`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-21-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-21-rec-2
op: keep
id: ex-kxp-21-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-du
assessesConcepts:
  - hira-du
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: づ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زو»
  - id: b
    label: つ
  - id: c
    label: «تسو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «زو» صدای کانای دیگری است.
  c: «تسو» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «づ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «づ» با خوانش «زو» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-du`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 4 · `blk-stn-kxp-21-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-21-wrapup
kind: wrap-up
id: blk-stn-kxp-21-wrapup
titleFa: جمع‌بندی املاها
itemsFa:
  - ぢ/づ با じ/ず هم‌صدایند؛ فرقشان املاست، نه آوا — در واژه به یاد بسپار، نه جدا.
  - ヲ خویشاوند قدیمیِ を است؛ در متن امروزین به‌ندرت می‌بینی‌اش.
```
