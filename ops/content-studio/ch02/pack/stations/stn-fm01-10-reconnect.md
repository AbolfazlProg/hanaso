---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-10-reconnect
  type: anchor
  order: 12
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
  estMinutes: 2
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: بازگشت به نیمهٔ دوم مکالمه
objectiveFa: تغییر کلی موقعیت در نیمهٔ دوم را متوجه شو.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 311
  cumulativeCount: 288
---

# ایستگاه ۱۲ — بازگشت به نیمهٔ دوم مکالمه

- نوع: `anchor` · هسته: بله · زمان: ~۲′
- هدف: تغییر کلی موقعیت در نیمهٔ دوم را متوجه شو.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-09-integrate`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a2-scene` — scene (کارت صحنه)
```yaml blk:blk-a2-scene
kind: scene
id: blk-a2-scene
titleFa: مهمان تازه
bodyFa: مهمان تازه‌ای به جمع اضافه شده. گوش بده ببین گفت‌وگو چگونه ادامه پیدا می‌کند؛ لازم نیست ترتیب جمله‌ها را حفظ کنی.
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
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-a2-check` — exercise (تمرین)
```yaml blk:blk-a2-check
kind: exercise
id: blk-a2-check
exerciseIds:
  - ex-fm01-a2-kim
  - ex-fm01-a2-guess
  - ex-fm01-a2-reject
```

### سؤال `ex-fm01-a2-kim` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-kim
op: keep
id: ex-fm01-a2-kim
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: گوش بده — کیم در این خط چه می‌گوید؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: از کره آمده است
  - id: b
    label: چینی است
  - id: c
    label: استاد دانشگاه است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: چینی بودن در این خط گفته نمی‌شود؛ کیم می‌گوید از کره آمده.
  c: استاد دانشگاه بودن دربارهٔ علی است، نه کیم.
production: null
feedback:
  f1Fa: به から きました در جمله دقت کن.
  f2HintFa: کیم دربارهٔ خاستگاه خودش حرف می‌زند.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-a2-dialogue
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): کیم دربارهٔ خاستگاه خودش حرف می‌زند.

### سؤال `ex-fm01-a2-guess` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-guess
op: keep
id: ex-fm01-a2-guess
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: گوش بده — یامادا دربارهٔ کیم چه حدسی می‌زند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چینی است
  - id: b
    label: کره‌ای است
  - id: c
    label: ژاپنی است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کره‌ای بودن را کیم خودش می‌گوید، نه یامادا.
  c: ژاپنی بودن در این حدس نیست.
production: null
feedback:
  f1Fa: به も و ちゅうごくじん در جمله دقت کن.
  f2HintFa: یامادا می‌پرسد آیا کیم هم در همان دستهٔ سوراست.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟ — حدس یامادا این است که او چینی است.
assessmentRole: practice
referenceBlockId: blk-a2-dialogue
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): یامادا می‌پرسد آیا کیم هم در همان دستهٔ سوراست.

### سؤال `ex-fm01-a2-reject` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-reject
op: keep
id: ex-fm01-a2-reject
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: گوش بده — سورا چگونه حدس یامادا را رد می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: با いいえ و گفتن ملیت درست
  - id: b
    label: با はい و تأیید حدس
  - id: c
    label: با よろしく おねがいします
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: はیي تأیید است؛ سورا حدس را رد می‌کند.
  c: よろしく おねがいします فرمول پایان معرفی است، نه رد حدس.
production: null
feedback:
  f1Fa: به آغاز جمله و ملیتی که بعدش می‌آید دقت کن.
  f2HintFa: سورا حدس را رد می‌کند و ملیت درست را می‌گوید.
  f3ExplainFa: いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです — رد مؤدبانه و اصلاح اطلاعات.
assessmentRole: practice
referenceBlockId: blk-a2-dialogue
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): سورا حدس را رد می‌کند و ملیت درست را می‌گوید.

## بلوک 4 · `blk-a2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-a2-wrap
kind: wrap-up
id: blk-a2-wrap
titleFa: چه اتفاقی افتاد؟
itemsFa:
  - یامادا دربارهٔ ملیت کیم حدس می‌زند؛ سورا حدس را رد می‌کند و کیم از خاستگاهش می‌گوید.
  - جزئیات گرامر این بخش را در ایستگاه‌های بعدی یاد می‌گیری.
```
