---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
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
titleFa: اولین برخورد — فقط فهم فضای آشنایی
objectiveFa: با گوش‌دادن به نیمهٔ اول مکالمه، بفهم چند نفر در موقعیت آشنایی با هم حرف می‌زنند.
knowledge:
  taughtHere:
    - greet-first-meeting
  cumulativeBeforeCount: 565
  cumulativeCount: 566
---

# ایستگاه ۱ — اولین برخورد — فقط فهم فضای آشنایی

- نوع: `anchor` · هسته: بله · زمان: ~۲′
- هدف: با گوش‌دادن به نیمهٔ اول مکالمه، بفهم چند نفر در موقعیت آشنایی با هم حرف می‌زنند.
- پیش‌نیازها (محافظت‌شده): —
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l2` · `s-first-meeting-01-l3` · `s-first-meeting-01-l4` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `greet-first-meeting`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a1-scene` — scene (کارت صحنه)
```yaml blk:blk-a1-scene
kind: scene
id: blk-a1-scene
titleFa: یک آشنایی تازه
bodyFa: کاملاً طبیعی است که این متن را بلد نباشی؛ تا پایان این فصل همهٔ آن را می‌آموزی. لازم نیست هیچ جمله‌ای را از حفظ بخانی؛ این مکالمه فقط برای این است که فضای آشنایی را ببینی. میکی و سورا در کافه با چند نفر آشنا می‌شوند. فقط به فضای گفت‌وگو توجه کن؛ لازم نیست همهٔ جمله‌ها را بفهمی.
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
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-a1-check` — exercise (تمرین)
```yaml blk:blk-a1-check
kind: exercise
id: blk-a1-check
exerciseIds:
  - ex-fm01-a1-purpose
  - ex-fm01-a1-place
```

### سؤال `ex-fm01-a1-purpose` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a1-purpose
op: keep
id: ex-fm01-a1-purpose
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: بعد از دیدن این بخش، هدف اصلی گفت‌وگو چه بود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: سفارش غذا و نوشیدنی
  - id: b
    label: آشناشدن و معرفی افراد
  - id: c
    label: پرسیدن مسیر یک مکان
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: هیچ سفارشی در این بخش داده نمی‌شود؛ مکالمه دربارهٔ آشناست.
  c: مسیر و مکان جدیدی توضیح داده نمی‌شود.
production: null
feedback:
  f1Fa: به سلام و معرفی‌ها دقت کن؛ هیچ‌کس چیزی سفارش نمی‌دهد.
  f2HintFa: هر نفر نام خودش یا شخص دیگری را می‌گوید.
  f3ExplainFa: در این بخش افراد همدیگر را سلام می‌کنند و خودشان یا نفر سوم را معرفی می‌کنند — هدف، آشنایی است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): هر نفر نام خودش یا شخص دیگری را می‌گوید.

### سؤال `ex-fm01-a1-place` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a1-place
op: keep
id: ex-fm01-a1-place
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: این گفت‌وگو کجا می‌گذرد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: در یک کافه
  - id: b
    label: در کتابخانه
  - id: c
    label: در فرودگاه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کتابخانه نیست؛ یامادا صاحب کافه است.
  c: سفر یا پروازی در مکالمه نیست.
production: null
feedback:
  f1Fa: یامادا پشت پیشخوان است و افراد دور یک میز نشسته‌اند.
  f2HintFa: یامادا پشت پیشخوان است و به مهمان‌ها چای تعارف می‌کند؛ به شغل یامادا و رفتار مهمان‌ها دقت کن.
  f3ExplainFa: یامادا صاحب کافه است و میکی سورا را به آن‌جا آورده — پس مکان، کافه است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): یامادا پشت پیشخوان است و به مهمان‌ها چای تعارف می‌کند؛ به شغل یامادا و رفتار مهمان‌ها دقت کن.

## بلوک 4 · `blk-a1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-a1-wrap
kind: wrap-up
id: blk-a1-wrap
titleFa: این بخش را فقط برای فهم کلی شنیدی
itemsFa:
  - در این بخش افراد همدیگر را سلام می‌کنند و خودشان یا نفر سوم را معرفی می‌کنند.
  - جزئیات واژه‌ها و گرامر را در ایستگاه‌های بعدی یاد می‌گیری؛ هیچ چیزی را از حفظ نمی‌کنی.
```
