---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-07-listen
  type: listen
  order: 7
  core: true
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-05-grammar-qa
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l6
    - s-first-meeting-01-l7
    - s-first-meeting-01-l8
  objectiveCode: listen-vowel-length
  teachesConcepts:
    - listen-final-intonation
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: گوش دادن ۱ — صدای کشیده و آهنگ جمله
objectiveFa: تفاوت صدای کوتاه و کشیده را بشنوی و بفهمی آهنگ آخر جمله چه کمکی به فهم سؤال می‌کند.
knowledge:
  taughtHere:
    - listen-vowel-length
  cumulativeBeforeCount: 309
  cumulativeCount: 289
---

# ایستگاه ۷ — گوش دادن ۱ — صدای کشیده و آهنگ جمله

- نوع: `listen` · هسته: بله · زمان: ~۴′
- هدف: تفاوت صدای کوتاه و کشیده را بشنوی و بفهمی آهنگ آخر جمله چه کمکی به فهم سؤال می‌کند.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-05-grammar-qa`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `listen-vowel-length`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l1-task` — listening-task (تکلیف شنیداری)
```yaml blk:blk-l1-task
kind: listening-task
id: blk-l1-task
taskId: listen-1
titleFa: تمرین شنیداری — صداهای کشیده
bodyFa: در این ایستگاه بیشتر با گوش تمرین می‌کنی. اول یاد می‌گیری کشیده‌بودن یک صدا چقدر مهم است، بعد با چند سؤال کوتاه، شنیدنت را محک می‌زنی. هر جا صدا هست، قبل از دیدن جواب گوش بده.
```

## بلوک 2 · `blk-l1-vl-rule` — rule-card (کارت قاعده)
```yaml blk:blk-l1-vl-rule
kind: rule-card
id: blk-l1-vl-rule
patternJa: せんせい ↔ せんせ
titleFa: کشیده بگویم یا کوتاه؟ فرق دارد
bodyFa: 'در ژاپنی، کوتاه یا کشیده بودن واکه بخشی از تلفظ واژه است؛ اگر درست ادا نشود، شکل واژه از حالت درستش خارج می‌شود یا با واژهٔ دیگری اشتباه گرفته می‌شود. «せんせい» (استاد) چهار مورا دارد: せ・ん・せ・い و واکهٔ پایانی‌اش کشیده است؛ کوتاهش کنی («せんせ») واژه ناقص می‌شود. همین‌طور «ちゅうごく» (چین): بخش «ちゅう» کشیده است — «ちゅごく» نادرست است.'
structureTable:
  headers:
    - صورت معیار
    - صورت ناقص برای مقایسه
    - نکتهٔ شنیداری
  rows:
    - - せんせい — استاد (۴ مورا)
      - せんせ — واکهٔ پایانی حذف شده
      - پایان واژه کشیده ادا می‌شود.
    - - ちゅうごく — چین (۴ مورا)
      - ちゅごく — واکهٔ う حذف شده
      - 'بخش ちゅう دو مورا دارد: ちゅ + う.'
listenWords:
  - せんせい
  - ちゅうごく
listenNoteFa: صورت‌های معیار را می‌توانی گوش بدهی. شکل‌های ناقص فقط برای مقایسه‌اند و در این تمرین به‌عنوان واژهٔ درست به کار نمی‌روند.
persianBridgeFa: 'مثل فارسی: «آب» و «اب» فرق دارند — کوتاه یا کشیده بودن صدا در ژاپنی هم معنای واژه را عوض می‌کند. اما کشیدگی ژاپنی را با کشیدن دلخواهِ یک صدای فارسی جایگزین نکن؛ به تعداد موراها و مدت واقعی هر بخش گوش بده.'
```

جدول ساختار (dir=rtl):

| صورت معیار | صورت ناقص برای مقایسه | نکتهٔ شنیداری |
| --- | --- | --- |
| せんせい — استاد (۴ مورا) | せんせ — واکهٔ پایانی حذف شده | پایان واژه کشیده ادا می‌شود. |
| ちゅうごく — چین (۴ مورا) | ちゅごく — واکهٔ う حذف شده | بخش ちゅう دو مورا دارد: ちゅ + う. |


## بلوک 3 · `blk-l1-engage-1` — exercise (تمرین)
```yaml blk:blk-l1-engage-1
kind: exercise
id: blk-l1-engage-1
exerciseIds:
  - ex-fm01-l1-engage-1
```

### سؤال `ex-fm01-l1-engage-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l1-engage-1
op: keep
id: ex-fm01-l1-engage-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-sensee
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: به واژه گوش بده و شکل درستِ آن را انتخاب کن.
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-sensee
audioLineRef: null
options:
  - id: a
    label: せんせい
  - id: b
    label: せんせ
  - id: c
    label: せんせえ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: صدای آخر کوتاه شده — «せんせ» ناقص است؛ آخرین واکه جا افتاده.
  c: '«せんせえ» کشش پایانی را با «え+え» نوشته — در این واژه کشش با «え+い» نوشته می‌شود: せんせい.'
feedback:
  f1Fa: به آخر واژه دقت کن؛ یک صدای کشیده می‌شنوی.
  f2HintFa: 'این واژه ۴ مورا دارد: せ・ん・せ・い.'
  f3ExplainFa: شکل درست «せんせい» است.
assessmentRole: practice
referenceBlockId: blk-l1-vl-rule
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): این واژه ۴ مورا دارد: せ・ん・せ・い.

## بلوک 4 · `blk-l1-drill-1` — exercise (تمرین)
```yaml blk:blk-l1-drill-1
kind: exercise
id: blk-l1-drill-1
exerciseIds:
  - ex-fm01-l1-who-1
  - ex-fm01-l1-gist-1
```

### سؤال `ex-fm01-l1-who-1` — speaker-identify (چه کسی گفت (صوت)) · d۱ · practice
```yaml ex:ex-fm01-l1-who-1
op: keep
id: ex-fm01-l1-who-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - voc-chuugokujin
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: خط ۶ را گوش بده (یا در مکالمه ببین). این جمله را چه کسی می‌گوید؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l6
options:
  - id: a
    label: یامادا
  - id: b
    label: میکی
  - id: c
    label: سورا
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: یامادا در مکالمه خودش را ژاپنی معرفی کرده است.
  b: میکی سؤال می‌پرسد، اما این جمله یک جواب دربارهٔ خودِ گوینده است.
feedback:
  f1Fa: این جمله یک جواب «بله» است و گوینده دربارهٔ ملیت خودش حرف می‌زند.
  f2HintFa: جویندهٔ این رد دربارهٔ ملیت خودش حرف می‌زند و چینی بودنش را تأیید می‌کند.
  f3ExplainFa: 'گویندهٔ این رد سوراست: «はい、わたしは ちゅうごくじんです».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `voc-chuugokujin`
- صوت: —
- Hint (F2): جویندهٔ این رد دربارهٔ ملیت خودش حرف می‌زند و چینی بودنش را تأیید می‌کند.

### سؤال `ex-fm01-l1-gist-1` — gist-select (جست مکالمه) · d۲ · practice
```yaml ex:ex-fm01-l1-gist-1
op: keep
id: ex-fm01-l1-gist-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-desu-identity
  - voc-nihonjin
  - voc-chuugokujin
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: خط ۳ را گوش بده (یا در مکالمه مرور کن). یامادا در این بخش چه کار می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l3
options:
  - id: a
    label: خودش را معرفی می‌کند
  - id: b
    label: سفارش غذا می‌دهد
  - id: c
    label: دربارهٔ علی سؤال می‌پرسد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در این بخش خبری از سفارش دادن نیست.
  c: پرسش دربارهٔ علی بعداً در مکالمه می‌آید.
feedback:
  f1Fa: در این خط، یامادا نام و ملیتش را می‌گوید.
  f2HintFa: عبارت «はじめまして» نشانهٔ شروع معرفی است.
  f3ExplainFa: یامادا خودش را معرفی می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-desu-identity` · `voc-nihonjin` · `voc-chuugokujin`
- صوت: —
- Hint (F2): عبارت «はじめまして» نشانهٔ شروع معرفی است.

## بلوک 5 · `blk-l1-drill-2` — exercise (تمرین)
```yaml blk:blk-l1-drill-2
kind: exercise
id: blk-l1-drill-2
exerciseIds:
  - ex-fm01-l1-mp-1
  - ex-fm01-l1-mp-2
```

### سؤال `ex-fm01-l1-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l1-mp-1
op: keep
id: ex-fm01-l1-mp-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-daigaku
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l8
difficulty: 3
promptFa: به واژه گوش بده و شکل درستِ آن را انتخاب کن.
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-daigaku
audioLineRef: null
options:
  - id: a
    label: だいがく (دانشگاه)
  - id: b
    label: だがく
  - id: c
    label: だいが
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در این گزینه کشیدگی اول واژه حذف شده است.
  c: در این گزینه بخش پایانی واژه جا افتاده است.
feedback:
  f1Fa: 'به بخش اول واژه گوش کن: «دا-ای...» را می‌شنوی.'
  f2HintFa: 'این واژه ۴ مورا دارد: だ・い・が・く.'
  f3ExplainFa: شکل درست «だいがく» است.
assessmentRole: practice
referenceBlockId: blk-l1-vl-rule
```
- هدف: `voc-daigaku` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-daigaku)
- Hint (F2): این واژه ۴ مورا دارد: だ・い・が・く.

### سؤال `ex-fm01-l1-mp-2` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l1-mp-2
op: keep
id: ex-fm01-l1-mp-2
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-chuugokujin
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l5
difficulty: 3
promptFa: به این بخش از واژه گوش بده. کدام شکل درست را می‌شنوی؟
promptJa: null
promptJaReading: null
audio:
  unit: word-form
  text: ちゅうごく
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: ちゅうごく (چین)
  - id: b
    label: ちゅごく
  - id: c
    label: ちゅうご
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در این گزینه، واکهٔ کشیدهٔ «う» پس از ちゅ حذف شده است.
  c: در این گزینه، بخش «く» حذف شده است.
feedback:
  f1Fa: 'به بخش آغازین واژه گوش کن: ちゅう از ちゅ و یک う کشیده ساخته می‌شود.'
  f2HintFa: 'این بخش ۴ مورا دارد: ちゅ・う・ご・く.'
  f3ExplainFa: شکل درست «ちゅうごく» است؛ بخش «う» پس از ちゅ باعث کشیده‌شدن واکه می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin` + `listen-vowel-length`
- صوت: صوت مستقل فرمِ ちゅうごく (خانوادهٔ voc-chuugokujin)
- Hint (F2): این بخش ۴ مورا دارد: ちゅ・う・ご・く.
