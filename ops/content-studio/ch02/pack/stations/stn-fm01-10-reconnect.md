---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-10-reconnect
  type: anchor
  order: 10
  core: true
  prerequisites:
    - stn-fm01-09-integrate
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l11
    - s-first-meeting-01-l12
    - s-first-meeting-01-l13
  objectiveCode: greet-first-meeting
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: بازگشت به مکالمه — این‌بار به کیم گوش کن
objectiveFa: همان مکالمه را با تمرکز خط‌های ۹ تا ۱۳ دوباره بشنو
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 311
  cumulativeCount: 288
---

# ایستگاه ۱۰ — بازگشت به مکالمه — این‌بار به کیم گوش کن

- نوع: `anchor` · هسته: بله · زمان: ~۳′
- هدف: همان مکالمه را با تمرکز خط‌های ۹ تا ۱۳ دوباره بشنو
- پیش‌نیازها (محافظت‌شده): `stn-fm01-09-integrate`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a2-scene` — scene (کارت صحنه)
```yaml blk:blk-a2-scene
kind: scene
id: blk-a2-scene
titleFa: مهمان تازه
bodyFa: 'همکلاسیِ سورا — کیم — وارد کافه می‌شود. یامادا کنجکاو می‌شود: آیا او هم مثل سورا چینی است؟ این‌بار دقیق گوش کن: یک فرض غلط، یک ردّ مؤدبانه و یک معرفی تازه در راه است.'
```

## بلوک 2 · `blk-a2-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-a2-dialogue
kind: dialogue-player
id: blk-a2-dialogue
focusLineRefs:
  - s-first-meeting-01-l9
  - s-first-meeting-01-l10
  - s-first-meeting-01-l11
  - s-first-meeting-01-l12
  - s-first-meeting-01-l13
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-a2-check` — exercise (تمرین)
```yaml blk:blk-a2-check
kind: exercise
id: blk-a2-check
exerciseIds:
  - ex-fm01-a2-gist-1
  - ex-fm01-a2-gist-2
  - ex-fm01-a2-gist-3
```

### سؤال `ex-fm01-a2-gist-1` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-gist-1
op: keep
id: ex-fm01-a2-gist-1
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: در مکالمه‌ای که دیدی، کیم اهل کجاست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کره
  - id: b
    label: چین
  - id: c
    label: ژاپن
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: چین خاستگاه سوراست — یامادا دقیقاً همین را اشتباه گرفت.
  c: کیم ژاپنی نیست — او هم مثل سورا مهمان تازه است.
feedback:
  f1Fa: فرضِ یامادا دربارهٔ کیم درست از آب درنیامد.
  f2HintFa: کشوری غیر از چین — کشوری که یامادا گمانش را نکرد.
  f3ExplainFa: 'کیم می‌گوید: «از کره آمده‌ام» — ردّ مؤدبانهٔ فرض یامادا.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): کشوری غیر از چین — کشوری که یامادا گمانش را نکرد.

### سؤال `ex-fm01-a2-gist-2` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-gist-2
op: keep
id: ex-fm01-a2-gist-2
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: یامادا در این نیمه ابتدا چه گمانی دربارهٔ کیم داشت؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: اینکه او هم مثل سورا چینی است
  - id: b
    label: اینکه او کره‌ای است
  - id: c
    label: اینکه او ژاپنی است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: گمان اولیه همین بود که غلط از آب درآمد — پاسخ درست گمانِ غلطِ یاماداست.
  c: یامادا کیم را ژاپنی نمی‌پندارد — او کیم را به سورا شبیه می‌داند.
feedback:
  f1Fa: 'ترجمهٔ فارسی جملهٔ یامادا را دوباره بخوان: «خانم کیم هم چینی است؟»'
  f2HintFa: واژهٔ «هم» — شبیه دانستن به سورا.
  f3ExplainFa: یامادا با «هم» گمان کرد کیم هم چینی است — و سورا اصلاحش کرد.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): واژهٔ «هم» — شبیه دانستن به سورا.

### سؤال `ex-fm01-a2-gist-3` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-gist-3
op: keep
id: ex-fm01-a2-gist-3
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: سورا فرض غلط یامادا را چگونه رد کرد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مؤدبانه گفت نه — و گفت کیم کره‌ای است
  - id: b
    label: سکوت کرد و بحث را عوض کرد
  - id: c
    label: تأیید کرد که بله، چینی است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سکوت نبود — یک ردّ کامل با «نه» دیدی.
  c: تأیید نبود — پاسخ با «نه» شروع شد.
feedback:
  f1Fa: پاسخ سورا با واژهٔ «نه» شروع می‌شود و بعد با اصلاح ادامه پیدا می‌کند.
  f2HintFa: نه + اصلاح + واقعیت.
  f3ExplainFa: 'سورا گفت: «نه، خانم کیم چینی نیست؛ کره‌ای است.»'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): نه + اصلاح + واقعیت.
