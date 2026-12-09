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
titleFa: تمرین — تثبیت بخش اول
objectiveFa: همهٔ آموخته‌های خط‌های ۱ تا ۸ را بازیابی کن
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 310
  cumulativeCount: 288
---

# ایستگاه ۸ — تمرین — تثبیت بخش اول

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: همهٔ آموخته‌های خط‌های ۱ تا ۸ را بازیابی کن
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
promptFa: 'گرم‌کردن: این واژه چه بود؟'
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
  a: «شما / تو» مخاطب را خطاب می‌کند — واژهٔ شنیده‌شده خودِ گوینده را می‌گوید.
  c: «دوست» جزو واژه‌های این فصل نیست — واژهٔ شنیده‌شده ضمیر اول شخص است.
feedback:
  f1Fa: این واژه دربارهٔ خودِ گوینده است — ضمیر اول شخص.
  f2HintFa: 'جملهٔ کامل: わたしは ちゅうごくじんです.'
  f3ExplainFa: 'わたし یعنی «من» — جملهٔ کامل: わたしは ちゅうごくじんです.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): جملهٔ کامل: わたしは ちゅうごくじんです.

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
promptFa: 'گرم‌کردن: این ملیت چه بود؟'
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
  b: چینی = ちゅうごくじん — «ایران» را شنیدی، نه «چیووگوکو».
  c: ژاپنی = にほんじん — واژهٔ شنیده‌شده با «ایران» آغاز می‌شد (イランじん)، نه «نی‌هون».
feedback:
  f1Fa: واژهٔ شنیده‌شده با نام کشورِ خودِ تو آغاز شد — الگوی 〜じん.
  f2HintFa: صدا دربارهٔ علی است.
  f3ExplainFa: イランじん = ایرانی (الگوی 〜じん).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-iranjin`
- صوت: صوت مستقل واژه (voc-iranjin)
- Hint (F2): صدا دربارهٔ علی است.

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
promptFa: 'بچین: «یامادا ژاپنی است»'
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
  f1Fa: 'ترتیب فارسیِ آن: موضوع، بعد هویت، بعد پایان‌بندی.'
  f2HintFa: با موضوع شروع کن؛ واژهٔ ملیت میانه است؛ پایان‌بندی مؤدب آخر می‌آید.
  f3ExplainFa: やまだは にほんじんです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): با موضوع شروع کن؛ واژهٔ ملیت میانه است؛ پایان‌بندی مؤدب آخر می‌آید.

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
promptFa: 'پرسش مؤدبانه بساز: «آن شخص کیست؟»'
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
  a: با です خبری می‌شود نه پرسش.
  b: ですね تأکید/تأیید است.
feedback:
  f1Fa: برای پرسش، عبارت باید پایان‌بندی پرسشی بگیرد.
  f2HintFa: آهنگ پایانی جمله بالا می‌رود — پرسشی است.
  f3ExplainFa: あのかたは どなたですか.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): آهنگ پایانی جمله بالا می‌رود — پرسشی است.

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
promptFa: 'بساز: «من چینی‌ام»'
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
  f1Fa: 'سه تکه: موضوع، هویت، پایان‌بندی.'
  f2HintFa: با ضمیر «من» شروع کن — جمله دربارهٔ خودِ گوینده است.
  f3ExplainFa: わたしは ちゅうごくじんです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): با ضمیر «من» شروع کن — جمله دربارهٔ خودِ گوینده است.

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
promptFa: 'گوش بده (خط ۸): یامادا چه چیزهایی دربارهٔ علی می‌گوید؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l8
options:
  - id: a
    label: فقط نام
  - id: b
    label: نام + ملیت + شغل
  - id: c
    label: نام + سن
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: فقط نام نیست — سه جملهٔ پشت‌سرهم دربارهٔ او شنیدید.
  c: سنی در مکالمه نیست — جملهٔ سوم شغل او را می‌گوید.
feedback:
  f1Fa: 'سه جملهٔ پشت‌سرهم: نام، ملیت، شغل.'
  f2HintFa: アリさん です。イランじん です。だいがくの せんせい です。
  f3ExplainFa: 'معرفی سه‌بخشی علی: アリさん، イランじん、だいがくの せんせい.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-desu-identity` · `voc-daigaku` · `voc-sensee`
- صوت: —
- Hint (F2): アリさん です。イランじん です。だいがくの せんせい です。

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
promptFa: کدام را شنیدی؟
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
  b: せんせ کوتاه است — شنیده‌شده چهار مورا داشت.
  c: せいせん ترتیب موراها را جابه‌جا کرده — شنیده‌شده せ+ん+せ+い بود.
feedback:
  f1Fa: واکهٔ آخر کشیده بود — شنیده‌شده چهار مورا داشت.
  f2HintFa: شنیده‌شده را مورا‌به‌مورا بشمار؛ گزینه‌های نادرست کوتاه‌ترند.
  f3ExplainFa: せんせい (sensee) = استاد.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): شنیده‌شده را مورا‌به‌مورا بشمار؛ گزینه‌های نادرست کوتاه‌ترند.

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
promptFa: 'این واژه را کانا‌به‌کانا بخوان:'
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
  a: uu را نیفکن — دو موراست.
  c: صدای «کو» (ku) ناقص شده — u آن جا افتاده است.
feedback:
  f1Fa: uu و oo کشیده‌اند.
  f2HintFa: ちょ+う+ご+く+じ+ん.
  f3ExplainFa: ちゅうごくじん = chuugokujin = چینی.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin`
- صوت: —
- Hint (F2): ちょ+う+ご+く+じ+ん.

## بلوک 4 · `blk-p1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p1-wrap
kind: wrap-up
id: blk-p1-wrap
titleFa: بخش اول تمام شد!
itemsFa:
  - ۸ واژه + ۲ الگو + ۴ فرمول + اولین معرفی‌ات را داری.
  - 'قسمت بعد: کیم خودش می‌آید — و یامادا یک پرسش دیگر دارد…'
```
