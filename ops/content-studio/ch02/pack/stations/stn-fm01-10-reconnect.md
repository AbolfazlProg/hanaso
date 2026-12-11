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
titleFa: بازگشت به مکالمه — کیم وارد می‌شود
objectiveFa: نیمهٔ دوم مکالمه (خط ۹ تا ۱۳) را دوباره بشنو و برای بخش دوم آماده شو.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 311
  cumulativeCount: 288
---

# ایستگاه ۱۰ — بازگشت به مکالمه — کیم وارد می‌شود

- نوع: `anchor` · هسته: بله · زمان: ~۳′
- هدف: نیمهٔ دوم مکالمه (خط ۹ تا ۱۳) را دوباره بشنو و برای بخش دوم آماده شو.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-09-integrate`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a2-scene` — scene (کارت صحنه)
```yaml blk:blk-a2-scene
kind: scene
id: blk-a2-scene
titleFa: مهمان تازه
bodyFa: حالا به نیمهٔ دوم مکالمه برمی‌گردیم. کیم وارد می‌شود. یامادا یک حدس می‌زند، اما حدسش درست نیست. مثل قبل، فقط با گوش دنبال کن؛ جزئیات را بعداً یاد می‌گیریم.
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
promptFa: در نیمهٔ دوم مکالمه، چه کسی به جمع اضافه می‌شود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کیم
  - id: b
    label: علی
  - id: c
    label: یامادا
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: علی از قبل در کافه حضور دارد؛ در این بخش شخص تازه‌ای وارد می‌شود.
  c: یامادا صاحب کافه است و از آغاز مکالمه حضور دارد.
feedback:
  f1Fa: به آغاز نیمهٔ دوم مکالمه توجه کن.
  f2HintFa: شخص تازه‌ای می‌آید و بعد خودش را معرفی می‌کند.
  f3ExplainFa: کیم به جمع اضافه می‌شود و در ادامه خودش را معرفی می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): شخص تازه‌ای می‌آید و بعد خودش را معرفی می‌کند.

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
promptFa: یامادا اول دربارهٔ کیم چه حدسی می‌زند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: فکر می‌کند کیم هم چینی است
  - id: b
    label: فکر می‌کند کیم اهل کرهٔ جنوبی است
  - id: c
    label: فکر می‌کند کیم ژاپنی است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کیم واقعاً اهل کرهٔ جنوبی است، اما حدسِ اولِ یامادا این نبود.
  c: یامادا دربارهٔ ژاپنی‌بودن کیم حدسی نمی‌زند؛ پرسشِ او دربارهٔ چینی‌بودن بود.
feedback:
  f1Fa: یامادا ملیت کیم را با ملیت سورا مقایسه می‌کند و یک حدس می‌زند.
  f2HintFa: بعداً می‌فهمیم این حدس درست نبوده است.
  f3ExplainFa: یامادا اول فکر می‌کند کیم هم چینی است، اما سورا این حدس را اصلاح می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): بعداً می‌فهمیم این حدس درست نبوده است.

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
promptFa: وقتی حدس یامادا اشتباه است، سورا چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مودبانه می‌گوید «نه» و جواب درست را می‌گوید
  - id: b
    label: چیزی نمی‌گوید و موضوع را عوض می‌کند
  - id: c
    label: تأیید می‌کند که حدس درست بوده است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سورا سکوت نمی‌کند و جواب را روشن می‌کند.
  c: او حدس یامادا را تأیید نمی‌کند.
feedback:
  f1Fa: در جواب سورا، هم «نه» هست و هم اطلاعات درست.
  f2HintFa: 'این یک اصلاح مودبانه است: ردِ حدس + گفتن جواب درست.'
  f3ExplainFa: سورا مودبانه می‌گوید «نه» و توضیح می‌دهد که کیم اهل کرهٔ جنوبی است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): این یک اصلاح مودبانه است: ردِ حدس + گفتن جواب درست.
