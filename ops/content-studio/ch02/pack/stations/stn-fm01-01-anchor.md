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
titleFa: اولین برخورد — شنیدن کل مکالمه
objectiveFa: یک‌بار کل مکالمهٔ ۱۳ خطی را فقط با گوش بشنو و فضای کلیِ آشنایی را بگیری؛ لازم نیست الان همه‌چیز را بفهمی.
knowledge:
  taughtHere:
    - greet-first-meeting
  cumulativeBeforeCount: 288
  cumulativeCount: 289
---

# ایستگاه ۱ — اولین برخورد — شنیدن کل مکالمه

- نوع: `anchor` · هسته: بله · زمان: ~۷′
- هدف: یک‌بار کل مکالمهٔ ۱۳ خطی را فقط با گوش بشنو و فضای کلیِ آشنایی را بگیری؛ لازم نیست الان همه‌چیز را بفهمی.
- پیش‌نیازها (محافظت‌شده): —
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l2` · `s-first-meeting-01-l3` · `s-first-meeting-01-l4` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: `greet-first-meeting`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a1-scene` — scene (کارت صحنه)
```yaml blk:blk-a1-scene
kind: scene
id: blk-a1-scene
titleFa: کافه، بعدازظهر
bodyFa: فقط گوش بده و حال‌وهوای مکالمه را حس کن — کاملاً طبیعی است که الان همهٔ جمله‌ها را نمی‌فهمی؛ این اولین مکالمهٔ کامل ژاپنی توست. تا پایان این فصل همهٔ واژه‌ها و الگوهای همین مکالمه برایت روشن می‌شود. میکی دوستش سورا را برای نخستین بار به کافهٔ یامادا می‌آورد؛ علی، استاد ایرانی، کنار پنجره نشسته و کمی بعد کیم هم به جمع می‌رسد.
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
promptFa: این گفتگو در مجموع دربارهٔ چیست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: آشنایی و معرفی چند نفر به یکدیگر
  - id: b
    label: سفارش غذا در کافه
  - id: c
    label: پرسیدن مسیر رفت‌وآمد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: با اینکه صحنه در کافه می‌گذرد، موضوع گفتگو سفارش غذا نیست.
  c: در گفتگو کسی دربارهٔ مسیر یا آدرس سؤال نمی‌کند.
feedback:
  f1Fa: به گفت‌وگوی آغازین و معرفی افراد توجه کن.
  f2HintFa: چند نفر به هم سلام می‌کنند و خودشان را معرفی می‌کنند.
  f3ExplainFa: محور این مکالمه آشنایی و معرفی افراد است. لازم نیست در این مرحله همهٔ واژه‌ها را بفهمی.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): چند نفر به هم سلام می‌کنند و خودشان را معرفی می‌کنند.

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
promptFa: در بخش نخست مکالمه، شخصیت‌ها بیشتر چه کاری انجام می‌دهند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: به هم سلام می‌کنند و خودشان را معرفی می‌کنند
  - id: b
    label: برای سفر برنامه‌ریزی می‌کنند
  - id: c
    label: دربارهٔ تکلیف کلاس صحبت می‌کنند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در این بخش صحبتی از برنامه‌ریزی سفر نیست.
  c: موضوع گفتگو تکلیف یا درس نیست؛ افراد در حال آشنایی‌اند.
feedback:
  f1Fa: به عبارت‌های آغازین گفتگو و معرفی‌های کوتاه توجه کن.
  f2HintFa: در این بخش چند نفر نام یا اطلاعاتی دربارهٔ خودشان می‌گویند.
  f3ExplainFa: بخش نخست مکالمه دربارهٔ سلام و احوال‌پرسی و معرفی اولیهٔ افراد است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): در این بخش چند نفر نام یا اطلاعاتی دربارهٔ خودشان می‌گویند.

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
promptFa: نزدیک پایان مکالمه چه اتفاقی می‌افتد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: یک نفر تازه وارد می‌شود و خودش را معرفی می‌کند
  - id: b
    label: همه خداحافظی می‌کنند و کافه تعطیل می‌شود
  - id: c
    label: یامادا از میکی عذرخواهی می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در پایان مکالمه نشانه‌ای از تعطیل شدن کافه یا خداحافظی همه نیست.
  c: در مکالمه عذرخواهی نمی‌شنویم.
feedback:
  f1Fa: به بخش پایانی مکالمه گوش بده؛ یک نفر تازه وارد گفتگو می‌شود.
  f2HintFa: بعد از صحبت‌های سورا و یامادا، صدای معرفی تازه‌ای را می‌شنوی.
  f3ExplainFa: نزدیک پایان، کیم به گفتگو می‌پیوندد و خودش را معرفی می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): بعد از صحبت‌های سورا و یامادا، صدای معرفی تازه‌ای را می‌شنوی.
