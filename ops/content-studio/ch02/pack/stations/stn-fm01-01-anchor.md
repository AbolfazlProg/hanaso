---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-01-anchor
  type: anchor
  order: 1
  core: true
  prerequisites: []
  lineRefs:
    - s-first-meeting-01-l1
    - s-first-meeting-01-l2
    - s-first-meeting-01-l3
    - s-first-meeting-01-l4
    - s-first-meeting-01-l5
    - s-first-meeting-01-l6
    - s-first-meeting-01-l7
    - s-first-meeting-01-l8
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l11
    - s-first-meeting-01-l12
    - s-first-meeting-01-l13
  objectiveCode: greet-first-meeting
  teachesConcepts: null
  estMinutes: 7
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: اولین برخورد — کل مکالمه
objectiveFa: کل مکالمهٔ ۱۳ خطی را فقط با گوش بشنو (بدون زیرنویس) و حس «شکاف دانستن» را تجربه کن
knowledge:
  taughtHere:
    - greet-first-meeting
  cumulativeBeforeCount: 288
  cumulativeCount: 289
---

# ایستگاه ۱ — اولین برخورد — کل مکالمه

- نوع: `anchor` · هسته: بله · زمان: ~۷′
- هدف: کل مکالمهٔ ۱۳ خطی را فقط با گوش بشنو (بدون زیرنویس) و حس «شکاف دانستن» را تجربه کن
- پیش‌نیازها (محافظت‌شده): —
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l2` · `s-first-meeting-01-l3` · `s-first-meeting-01-l4` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: `greet-first-meeting`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a1-scene` — scene (کارت صحنه)
```yaml blk:blk-a1-scene
kind: scene
id: blk-a1-scene
titleFa: کافه، بعدازظهر
bodyFa: 'مکالمهٔ این فصل را فعلاً لازم نیست بفهمی — کاملاً طبیعی است که هیچ‌چیزش را نمی‌فهمی؛ تا پایان این فصل همهٔ آن را می‌آموزی. حالا فقط گوش کن: میکی دوستش سورا را برای اولین بار به کافهٔ یامادا می‌آورد. کنار پنجره، علی — استاد ایرانی — کتاب ژاپنی می‌خواند. سلام، معرفی، پرسش… و کمی بعد یک مهمان تازه وارد می‌شود.'
```

## بلوک 2 · `blk-a1-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-a1-dialogue
kind: dialogue-player
id: blk-a1-dialogue
focusLineRefs:
  - s-first-meeting-01-l1
  - s-first-meeting-01-l2
  - s-first-meeting-01-l3
  - s-first-meeting-01-l4
  - s-first-meeting-01-l5
  - s-first-meeting-01-l6
  - s-first-meeting-01-l7
  - s-first-meeting-01-l8
  - s-first-meeting-01-l9
  - s-first-meeting-01-l10
  - s-first-meeting-01-l11
  - s-first-meeting-01-l12
  - s-first-meeting-01-l13
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-a1-check` — exercise (تمرین)
```yaml blk:blk-a1-check
kind: exercise
id: blk-a1-check
exerciseIds:
  - ex-fm01-a1-gist-1
  - ex-fm01-a1-gist-2
  - ex-fm01-a1-gist-3
```

### سؤال `ex-fm01-a1-gist-1` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a1-gist-1
op: keep
id: ex-fm01-a1-gist-1
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: کل مکالمه را دیدی — این داستان کجا می‌گذرد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: در یک کافه
  - id: b
    label: در کلاس درس
  - id: c
    label: در کتابخانه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کلاس درس نیست — میکی و یامادا در کافه با هم سلام و احوال‌پرسی می‌کنند.
  c: کتابخانه نیست — داستان در کافهٔ یامادا می‌گذرد.
feedback:
  f1Fa: در ابتدای مکالمه، میکی وارد کافهٔ یامادا می‌شود.
  f2HintFa: سلام آقای یامادا — صاحب کافه.
  f3ExplainFa: 'محیطِ داستان: کافه‌ای کوچک نزدیک دانشگاه در توکیو.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): سلام آقای یامادا — صاحب کافه.

### سؤال `ex-fm01-a1-gist-2` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a1-gist-2
op: keep
id: ex-fm01-a1-gist-2
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: در مکالمه‌ای که دیدی، سورا اهل کجاست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چین
  - id: b
    label: کره
  - id: c
    label: ژاپن
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کره خاستگاه کیم است، نه سورا — این دو را جا نگیر.
  c: سورا ژاپنی نیست — او مهمان تازهٔ کافه است.
feedback:
  f1Fa: سورا در ابتدای مکالمه خودش را معرفی می‌کند — ملیتش بخشی از همان معرفی است.
  f2HintFa: 'فرمول مکالمه: نام + ملیت.'
  f3ExplainFa: 'سورا در همان ابتدا می‌گوید: «من چینی‌ام».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): فرمول مکالمه: نام + ملیت.

### سؤال `ex-fm01-a1-gist-3` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a1-gist-3
op: keep
id: ex-fm01-a1-gist-3
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: در پایان این نیمهٔ مکالمه چه اتفاقی افتاد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مهمان تازه‌ای وارد شد و خودش را معرفی کرد
  - id: b
    label: کافه تعطیل شد و همه رفتند
  - id: c
    label: یامادا از میکی معذرت‌خواهی کرد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: تعطیلی در کار نیست — مکالمه با ورود کیم گرم‌تر می‌شود.
  c: معذرت‌خواهی نمی‌بینی — یک آشنایی تازه شروع می‌شود.
feedback:
  f1Fa: یک صدای تازه در پایان بود.
  f2HintFa: آداب آشنایی — مثل شروع مکالمه.
  f3ExplainFa: کیم وارد کافه شد و خودش را معرفی کرد — نیمهٔ دوم فصل دربارهٔ اوست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): آداب آشنایی — مثل شروع مکالمه.
