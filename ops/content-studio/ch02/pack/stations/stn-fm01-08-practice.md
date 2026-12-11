---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-08-practice
  type: practice
  order: 8
  core: true
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-03-grammar-desu
    - stn-fm01-05-grammar-qa
    - stn-fm01-06-expression
    - stn-fm01-07-listen
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l6
    - s-first-meeting-01-l8
  objectiveCode: identity-vocab-core
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.7
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین — جمع‌بندی بخش اول
objectiveFa: واژه‌ها، جمله‌سازی و پرسش‌های بخش اول را با هم تمرین کن.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 310
  cumulativeCount: 288
---

# ایستگاه ۸ — تمرین — جمع‌بندی بخش اول

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: واژه‌ها، جمله‌سازی و پرسش‌های بخش اول را با هم تمرین کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-03-grammar-desu` · `stn-fm01-05-grammar-qa` · `stn-fm01-06-expression` · `stn-fm01-07-listen`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p1-c1` — exercise (تمرین)
```yaml blk:blk-p1-c1
kind: exercise
id: blk-p1-c1
exerciseIds:
  - ex-fm01-p1-c1-aud-1
  - ex-fm01-p1-c1-aud-2
```

### سؤال `ex-fm01-p1-c1-aud-1` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-p1-c1-aud-1
op: keep
id: ex-fm01-p1-c1-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-watashi
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: 'گرم‌کردن: این واژه را بشنو. معنی‌اش چیست؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-watashi
audioLineRef: null
options:
  - id: a
    label: شما / تو
  - id: b
    label: من
  - id: c
    label: دوست
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این واژه دربارهٔ خودِ گوینده است، نه مخاطب.
  c: «دوست» در این فصل نیامده و معنی این واژه هم نیست.
feedback:
  f1Fa: این واژه ضمیر اول‌شخص است.
  f2HintFa: وقتی کسی می‌خواهد دربارهٔ خودش جمله بسازد، از این واژه استفاده می‌کند.
  f3ExplainFa: «わたし» یعنی «من».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): وقتی کسی می‌خواهد دربارهٔ خودش جمله بسازد، از این واژه استفاده می‌کند.

### سؤال `ex-fm01-p1-c1-aud-2` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-p1-c1-aud-2
op: keep
id: ex-fm01-p1-c1-aud-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-iranjin
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: 'گرم‌کردن: این واژه را بشنو. کدام ملیت است؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-iranjin
audioLineRef: null
options:
  - id: a
    label: ایرانی
  - id: b
    label: چینی
  - id: c
    label: ژاپنی
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «چینی» را با «ちゅうごくじん» می‌شنوی.
  c: «ژاپنی» را با «にほんじん» می‌شنوی.
feedback:
  f1Fa: اول واژه نام یک کشور آشنا را می‌شنوی.
  f2HintFa: این واژه همان الگوی «نام کشور + じん» است.
  f3ExplainFa: «イランじん» یعنی «ایرانی».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-iranjin`
- صوت: صوت مستقل واژه (voc-iranjin)
- Hint (F2): این واژه همان الگوی «نام کشور + じん» است.

## بلوک 2 · `blk-p1-c2` — exercise (تمرین)
```yaml blk:blk-p1-c2
kind: exercise
id: blk-p1-c2
exerciseIds:
  - ex-fm01-p1-c2-order-1
  - ex-fm01-p1-c2-cloze-1
  - ex-fm01-p1-c2-prod-1
  - ex-fm01-p1-c2-gist-1
  - ex-fm01-p1-c2-mp-1
```

### سؤال `ex-fm01-p1-c2-order-1` — word-order (چیدن قطعه‌ها به ترتیب) · d۲ · practice
```yaml ex:ex-fm01-p1-c2-order-1
op: keep
id: ex-fm01-p1-c2-order-1
type: word-order
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: جملهٔ «یامادا ژاپنی است» را بساز.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: w1
    ja: やまだは
  - id: w2
    ja: にほんじん
  - id: w3
    ja: です
correctOrder:
  - w1
  - w2
  - w3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: ترتیب جملهٔ خبری ساده را یادآوری کن.
  f2HintFa: اول موضوع، بعد هویت، بعد پایان‌بندی مؤدبانه.
  f3ExplainFa: 'جملهٔ درست: «やまだは にほんじんです».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): اول موضوع، بعد هویت، بعد پایان‌بندی مؤدبانه.

### سؤال `ex-fm01-p1-c2-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-p1-c2-cloze-1
op: keep
id: ex-fm01-p1-c2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: 'جای خالی را کامل کن: «ایشان چه کسی هستند؟»'
promptJa: あのかたは どなた___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ですね
  - id: c
    label: ですか
correctOptionId: c
clozeTokens:
  - あのかたは
  - どなた
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «です» جمله را خبری می‌کند، اما این جمله سؤال است.
  b: «ですね» برای تأیید است، نه برای پرسیدن مستقیم.
feedback:
  f1Fa: این جمله یک سؤال مستقیم است.
  f2HintFa: برای ساخت سؤال مستقیم، ذرهٔ پرسش را در پایان جمله بیاور.
  f3ExplainFa: 'جملهٔ درست: «あのかたは どなたですか».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): برای ساخت سؤال مستقیم، ذرهٔ پرسش را در پایان جمله بیاور.

### سؤال `ex-fm01-p1-c2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p1-c2-prod-1
op: keep
id: ex-fm01-p1-c2-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l6
difficulty: 2
promptFa: جملهٔ «من چینی هستم» را بساز.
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
  - id: r1
    ja: わたしは
  - id: r2
    ja: ちゅうごくじん
  - id: r3
    ja: です
acceptedChipOrder:
  - r1
  - r2
  - r3
distractorRationaleFa: {}
feedback:
  f1Fa: این جمله همان الگوی سادهٔ معرفی است.
  f2HintFa: اول «من»، بعد ملیت، بعد پایان‌بندی مؤدبانه.
  f3ExplainFa: 'جملهٔ درست: «わたしは ちゅうごくじんです».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): اول «من»، بعد ملیت، بعد پایان‌بندی مؤدبانه.

### سؤال `ex-fm01-p1-c2-gist-1` — gist-select (جست مکالمه) · d۲ · practice
```yaml ex:ex-fm01-p1-c2-gist-1
op: keep
id: ex-fm01-p1-c2-gist-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-desu-identity
  - voc-daigaku
  - voc-sensee
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: خط ۸ را گوش بده (یا در مکالمه مرور کن). یامادا دربارهٔ علی چه چیزهایی می‌گوید؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l8
options:
  - id: a
    label: فقط نامش را می‌گوید
  - id: b
    label: نام، ملیت و شغلش را می‌گوید
  - id: c
    label: نام و سنش را می‌گوید
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در این خط فقط نام گفته نمی‌شود؛ دو جملهٔ دیگر هم بعدش می‌آید.
  c: دربارهٔ سن حرفی زده نمی‌شود.
feedback:
  f1Fa: یامادا سه جملهٔ کوتاه پشت سر هم می‌گوید.
  f2HintFa: یکی از جمله‌ها دربارهٔ ملیت است و یکی دربارهٔ شغل.
  f3ExplainFa: یامادا می‌گوید علی است، ایرانی است و استاد دانشگاه است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-desu-identity` · `voc-daigaku` · `voc-sensee`
- صوت: —
- Hint (F2): یکی از جمله‌ها دربارهٔ ملیت است و یکی دربارهٔ شغل.

### سؤال `ex-fm01-p1-c2-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-p1-c2-mp-1
op: keep
id: ex-fm01-p1-c2-mp-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-sensee
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l8
difficulty: 3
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
    label: せいせん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «せんせ» کوتاه است — صدای آخر جا افتاده.
  c: ترتیب موراها جابه‌جا شده — شنیده‌شده せ+ん+せ+い بود.
feedback:
  f1Fa: به تعداد موراها و کشیدگی آخر توجه کن.
  f2HintFa: واژهٔ درست ۴ مورا دارد و با «せ» شروع می‌شود.
  f3ExplainFa: شکل درست «せんせい» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واژهٔ درست ۴ مورا دارد و با «せ» شروع می‌شود.

## بلوک 3 · `blk-p1-c3` — exercise (تمرین)
```yaml blk:blk-p1-c3
kind: exercise
id: blk-p1-c3
exerciseIds:
  - ex-fm01-p1-c3-decode-1
  - ex-fm01-p1-c3-decode-2
```

### سؤال `ex-fm01-p1-c3-decode-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-fm01-p1-c3-decode-1
op: keep
id: ex-fm01-p1-c3-decode-1
type: kana-decode
targetSkill: vocab
targetConcept: voc-sensee
assessesConcepts:
  - voc-sensee
lineRef: null
difficulty: 2
promptFa: 'با کاناهایی که در فصل ۰۱ آموختی بخوان: این واژهٔ همین فصل چیست؟'
promptJa: せんせい
promptJaReading: sensee
audio: null
audioLineRef: null
options:
  - id: a
    label: sensei
  - id: b
    label: sensen
  - id: c
    label: sensee
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: i کوتاه — استاندارد HANASO دوبل‌واکه است.
  b: آخرین واکه n نیست.
feedback:
  f1Fa: واکهٔ پایانی بلند است — دوبل بنویس.
  f2HintFa: せ+ん+せ+い.
  f3ExplainFa: せんせい = sensee = استاد.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-sensee`
- صوت: —
- Hint (F2): せ+ん+せ+い.

### سؤال `ex-fm01-p1-c3-decode-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-fm01-p1-c3-decode-2
op: keep
id: ex-fm01-p1-c3-decode-2
type: kana-decode
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts:
  - voc-chuugokujin
lineRef: null
difficulty: 2
promptFa: این واژه را بخوان. کدام خوانش درست است؟
promptJa: ちゅうごくじん
promptJaReading: chuugokujin
audio: null
audioLineRef: null
options:
  - id: a
    label: chugokujin
  - id: b
    label: chuugokujin
  - id: c
    label: chuugokjin
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «う» کشیده حذف شده و واژه کوتاه شده است.
  c: در بخش «ごく» یک صدای «u» جا افتاده است.
feedback:
  f1Fa: به بخش کشیدهٔ اول واژه توجه کن.
  f2HintFa: 'آن را تکه‌تکه بخوان: ちゅう + ごく + じん.'
  f3ExplainFa: خوانش درست «chuugokujin» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin`
- صوت: —
- Hint (F2): آن را تکه‌تکه بخوان: ちゅう + ごく + じん.

## بلوک 4 · `blk-p1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p1-wrap
kind: wrap-up
id: blk-p1-wrap
titleFa: پایان بخش اول
itemsFa:
  - تا اینجا توانستی واژه‌های اصلی هویت را بشناسی، با は و です جمله بسازی، سؤال بپرسی و چند عبارت مهم آشنایی را استفاده کنی.
  - در بخش بعدی، وارد نیمهٔ دوم مکالمه می‌شویم و دربارهٔ کیم یاد می‌گیریم.
```
