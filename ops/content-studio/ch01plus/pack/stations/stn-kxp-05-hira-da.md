---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-05-hira-da
  type: kana
  order: 5
  core: true
  prerequisites:
    - stn-kxp-04-hira-za
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hd3-row
  estMinutes: 12
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-da
    - kn-rec-hira-di
    - kn-rec-hira-du
    - kn-rec-hira-de
    - kn-rec-hira-do
titleFa: هیراگانا — ردیف だ
objectiveFa: پنج کانای だ ぢ づ で ど را می‌شناسی؛ نکتهٔ املایی ぢ/づ را می‌فهمی
knowledge:
  taughtHere:
    - glyph-だ
    - glyph-ぢ
    - glyph-づ
    - glyph-で
    - glyph-ど
    - hd3-row
    - hira-da
    - hira-de
    - hira-di
    - hira-do
    - hira-du
  cumulativeBeforeCount: 178
  cumulativeCount: 163
---

# ایستگاه ۵ — هیراگانا — ردیف だ

- نوع: `kana` · هسته: بله · زمان: ~۱۲′
- هدف: پنج کانای だ ぢ づ で ど را می‌شناسی؛ نکتهٔ املایی ぢ/づ را می‌فهمی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-04-hira-za`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-だ` · `glyph-ぢ` · `glyph-づ` · `glyph-で` · `glyph-ど` · `hd3-row` · `hira-da` · `hira-de` · `hira-di` · `hira-do` · `hira-du`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-05-hira-da-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-05-hira-da-prereq
kind: rule-prereq
id: blk-stn-kxp-05-hira-da-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: た
    readingFa: تا
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: だ
    readingFa: دا
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-05-hira-da-card-hira-da` — kana-card
```yaml blk:blk-stn-kxp-05-hira-da-card-hira-da
kind: kana-card
id: blk-stn-kxp-05-hira-da-card-hira-da
kanaId: hira-da
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-05-hira-da-card-hira-di` — kana-card
```yaml blk:blk-stn-kxp-05-hira-da-card-hira-di
kind: kana-card
id: blk-stn-kxp-05-hira-da-card-hira-di
kanaId: hira-di
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-05-hira-da-card-hira-du` — kana-card
```yaml blk:blk-stn-kxp-05-hira-da-card-hira-du
kind: kana-card
id: blk-stn-kxp-05-hira-da-card-hira-du
kanaId: hira-du
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-05-hira-da-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-05-hira-da-quiz-1
kind: exercise
id: blk-stn-kxp-05-hira-da-quiz-1
exerciseIds:
  - ex-kxp-hd3-rec-1
```

### سؤال `ex-kxp-hd3-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd3-rec-1
op: keep
id: ex-kxp-hd3-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-da
assessesConcepts:
  - hira-da
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: だ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «دا»
  - id: b
    label: «تا»
  - id: c
    label: «جی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ た است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ぢ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این だ است — た با دو خطِ راست‌بالا. خوانشش «دا» است.
  f2HintFa: た «تا» — だ «دا»؛ فرق ت/د همان ゛ است.
  f3ExplainFa: だ = «دا» — همان た با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-05-hira-da-card-hira-da
```
- هدف: `hira-da`
- صوت: —
- Hint (F2): た «تا» — だ «دا»؛ فرق ت/د همان ゛ است.

## بلوک 6 · `blk-stn-kxp-05-hira-da-card-hira-de` — kana-card
```yaml blk:blk-stn-kxp-05-hira-da-card-hira-de
kind: kana-card
id: blk-stn-kxp-05-hira-da-card-hira-de
kanaId: hira-de
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-05-hira-da-card-hira-do` — kana-card
```yaml blk:blk-stn-kxp-05-hira-da-card-hira-do
kind: kana-card
id: blk-stn-kxp-05-hira-da-card-hira-do
kanaId: hira-do
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-05-hira-da-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-05-hira-da-quiz-2
kind: exercise
id: blk-stn-kxp-05-hira-da-quiz-2
exerciseIds:
  - ex-kxp-hd3-rcl-1
  - ex-kxp-hd3-rcl-2
```

### سؤال `ex-kxp-hd3-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hd3-rcl-1
op: keep
id: ex-kxp-hd3-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-di
assessesConcepts:
  - hira-di
lineRef: null
difficulty: 1
promptFa: کانای «جی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぢ
  - id: b
    label: ち
  - id: c
    label: だ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ち است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این だ است — کانای دیگری از همین بسته با خوانشِ «دا».
production: null
feedback:
  f1Fa: کانای «جی» این نیست — ち با دو خطِ راست‌بالا.
  f2HintFa: ち «چی» — ぢ «جی»؛ ゛ چ را واک‌دار می‌کند.
  f3ExplainFa: «جی» = ぢ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-05-hira-da-card-hira-di
```
- هدف: `hira-di`
- صوت: —
- Hint (F2): ち «چی» — ぢ «جی»؛ ゛ چ را واک‌دار می‌کند.

### سؤال `ex-kxp-hd3-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd3-rcl-2
op: keep
id: ex-kxp-hd3-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-du
assessesConcepts:
  - hira-du
lineRef: null
difficulty: 2
promptFa: کانای «زو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: づ
  - id: b
    label: つ
  - id: c
    label: だ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این つ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این だ است — کانای دیگری از همین بسته با خوانشِ «دا».
production: null
feedback:
  f1Fa: کانای «زو» این نیست — つ با دو خطِ راست‌بالا.
  f2HintFa: つ «تسو» — づ «زو»؛ ゛ ت را واک‌دار می‌کند.
  f3ExplainFa: «زو» = づ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-05-hira-da-card-hira-du
```
- هدف: `hira-du`
- صوت: —
- Hint (F2): つ «تسو» — づ «زو»؛ ゛ ت را واک‌دار می‌کند.

## بلوک 9 · `blk-stn-kxp-05-hira-da-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-05-hira-da-apply
kind: example-set
id: blk-stn-kxp-05-hira-da-apply
examples:
  - id: ex-stn-kana-hd3-apply-0
    role: reading
    ja: どあ
    reading: دُوا
    fa: در
    whyFa: 'دویِ واک‌دار: と+゛ = ど.'
```

## بلوک 10 · `blk-stn-kxp-05-hira-da-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-05-hira-da-dec
kind: exercise
id: blk-stn-kxp-05-hira-da-dec
exerciseIds:
  - ex-kxp-hd3-dec-1
  - ex-kxp-hd3-dec-2
```

### سؤال `ex-kxp-hd3-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd3-dec-1
op: keep
id: ex-kxp-hd3-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hd3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: دانشگاه'
promptJa: だいがく
promptJaReading: دایگاکو
audio: null
audioLineRef: null
options:
  - id: a
    label: «دایگاکو»
  - id: b
    label: «تایگاکو»
  - id: c
    label: «دایگاکُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「だ」 واک‌دار است («دا»)، نه «تا».
  c: 「く」 = «کو» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «دایگاکو» — واژه‌ی دانشگاه.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: だいがく = «دایگاکو» (دانشگاه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hd3-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd3-dec-2
op: keep
id: ex-kxp-hd3-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hd3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: تلفن'
promptJa: でんわ
promptJaReading: دنوا
audio: null
audioLineRef: null
options:
  - id: a
    label: «دنوا»
  - id: b
    label: «تنوا»
  - id: c
    label: «دنووا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「で」 واک‌دار است («ده»)، نه «ته».
  c: وا یکی است — کشش ندارد.
production: null
feedback:
  f1Fa: «دنوا» — واژه‌ی تلفن.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: でんわ = «دنوا» (تلفن).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-05-hira-da-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-05-hira-da-lis
kind: exercise
id: blk-stn-kxp-05-hira-da-lis
exerciseIds:
  - ex-kxp-hd3-lis-1
```

### سؤال `ex-kxp-hd3-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hd3-lis-1
op: keep
id: ex-kxp-hd3-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hd3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: だいがく
promptJaReading: دایگاکو
audio: null
audioLineRef: null
options:
  - id: a
    label: だいがく
  - id: b
    label: たいがく
  - id: c
    label: だいかく
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «たいがく» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده だいがく است.
  c: «だいかく» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده だいがく است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd3-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 12 · `blk-stn-kxp-05-hira-da-routed` — exercise (تمرین)
```yaml blk:blk-stn-kxp-05-hira-da-routed
kind: exercise
id: blk-stn-kxp-05-hira-da-routed
exerciseIds:
  - ex-kana-m1-word-inu
  - ex-kana-m1-word-tomodachi
  - ex-kana-p2-dec-anata
  - ex-kana-p3-dec-tomodachi
```

### سؤال `ex-kana-m1-word-inu` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-kana-m1-word-inu
op: keep
id: ex-kana-m1-word-inu
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - hira-i
  - hira-nu
lineRef: null
difficulty: 1
promptFa: این واژهٔ واقعی چه معنایی دارد؟
promptJa: いぬ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: خانه
  - id: b
    label: سگ
  - id: c
    label: دوست
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 'خانه = いえ — い مشترک است اما ادامه فرق دارد: い+え.'
  c: دوست = ともだち — واژهٔ بلندتری است.
production: null
feedback:
  f1Fa: い+ぬ — «اینو».
  f2HintFa: حیوان وفاداری که در こいぬ (توله‌سگ) هم می‌آید.
  f3ExplainFa: いぬ = سگ — واژهٔ میزبانِ کانای ぬ.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `hira-i` · `hira-nu`
- صوت: —
- Hint (F2): حیوان وفاداری که در こいぬ (توله‌سگ) هم می‌آید.

### سؤال `ex-kana-m1-word-tomodachi` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-m1-word-tomodachi
op: keep
id: ex-kana-m1-word-tomodachi
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - hira-to
  - hira-mo
  - hira-ta
  - hira-chi
lineRef: null
difficulty: 2
promptFa: این واژهٔ واقعی چه معنایی دارد؟
promptJa: ともだち
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دوست
  - id: b
    label: ملاقات کردن
  - id: c
    label: کشور
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ملاقات کردن = あう — دو کاناست، این یکی چهار کانا دارد.
  c: کشور = くに — دو کاناست.
production: null
feedback:
  f1Fa: 'چهار کانا را پشت‌سرهم بخوان: と+も+だ+ち.'
  f2HintFa: کسی که とも (همراه) توست.
  f3ExplainFa: ともだち = دوست — واژهٔ میزبانِ کانای も.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `hira-to` · `hira-mo` · `hira-ta` · `hira-chi`
- صوت: —
- Hint (F2): کسی که とも (همراه) توست.

### سؤال `ex-kana-p2-dec-anata` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p2-dec-anata
op: keep
id: ex-kana-p2-dec-anata
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-a
  - hira-na
  - hira-ta
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: تو'
promptJa: あなた
promptJaReading: اناتا
audio: null
audioLineRef: null
options:
  - id: a
    label: «اناتا»
  - id: b
    label: «آنتا»
  - id: c
    label: «انادا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کشش ندارد — あ کوتاه است.
  c: کانای آخر た («تا») است، نه だ («دا»).
production: null
feedback:
  f1Fa: 'کانا به کانا: あ+な+た.'
  f2HintFa: با «اَ» کوتاه شروع کن — گزینهٔ «آنتا» را حذف کن؛ کشش ندارد.
  f3ExplainFa: あなた = «اناتا» (تو) — سه ضربهٔ ساده بی قاعده.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-05-hira-da-card-hira-da
```
- هدف: `kana-orientation` + `hira-a` · `hira-na` · `hira-ta`
- صوت: —
- Hint (F2): با «اَ» کوتاه شروع کن — گزینهٔ «آنتا» را حذف کن؛ کشش ندارد.

### سؤال `ex-kana-p3-dec-tomodachi` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p3-dec-tomodachi
op: keep
id: ex-kana-p3-dec-tomodachi
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-to
  - hira-mo
  - hira-da
  - hira-chi
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: دوست'
promptJa: ともだち
promptJaReading: تُمُداتی
audio: null
audioLineRef: null
options:
  - id: a
    label: تُمُداتی
  - id: b
    label: توموداکی
  - id: c
    label: توموداشی
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「だ» = た + ゛ «دا» است؛ と «تُ» — جابه‌جا نشود.
  c: کانای سوم だ («دا») است — ゛ را جا نینداز.
production: null
feedback:
  f1Fa: به کانای ち در پایان واژه توجه کن.
  f2HintFa: 'ともだち را بخش‌بندی کن: と・も・だ・ち.'
  f3ExplainFa: ともだち (tomodachi) یعنی «دوست». ち در این واژه «چی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-05-hira-da-card-hira-da
```
- هدف: `kana-orientation` + `hira-to` · `hira-mo` · `hira-da` · `hira-chi`
- صوت: —
- Hint (F2): ともだち را بخش‌بندی کن: と・も・だ・ち.

## بلوک 13 · `blk-stn-kxp-05-hira-da-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-05-hira-da-wrapup
kind: wrap-up
id: blk-stn-kxp-05-hira-da-wrapup
titleFa: جمع‌بندی — ردیف だ — داکوتنِ た行
itemsFa:
  - ردیف واک‌دارِ «دا» را تمام کردی؛ املای کمیاب آن را هم شناختی.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - 'واژه‌ی どあ را خواندی — دویِ واک‌دار: と+゛ = ど.'
```
