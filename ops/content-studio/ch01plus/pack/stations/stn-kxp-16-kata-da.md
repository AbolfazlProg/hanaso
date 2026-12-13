---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-16-kata-da
  type: kana
  order: 16
  core: true
  prerequisites:
    - stn-kxp-15-kata-za
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kd3-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-da
    - kn-rec-kata-di
    - kn-rec-kata-du
    - kn-rec-kata-de
    - kn-rec-kata-do
titleFa: کاتاکانا — ردیف ダ
objectiveFa: پنج کانای ダ ヂ ヅ デ ド را می‌شناسی؛ املای کم‌کاربرد ヂ/ヅ را می‌فهمی
knowledge:
  taughtHere:
    - glyph-ダ
    - glyph-ヂ
    - glyph-ヅ
    - glyph-デ
    - glyph-ド
    - kata-da
    - kata-de
    - kata-di
    - kata-do
    - kata-du
    - kd3-row
  cumulativeBeforeCount: 266
  cumulativeCount: 163
---

# ایستگاه ۱۶ — کاتاکانا — ردیف ダ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: پنج کانای ダ ヂ ヅ デ ド را می‌شناسی؛ املای کم‌کاربرد ヂ/ヅ را می‌فهمی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-15-kata-za`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ダ` · `glyph-ヂ` · `glyph-ヅ` · `glyph-デ` · `glyph-ド` · `kata-da` · `kata-de` · `kata-di` · `kata-do` · `kata-du` · `kd3-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-16-kata-da-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-16-kata-da-prereq
kind: rule-prereq
id: blk-stn-kxp-16-kata-da-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: タ
    readingFa: تا
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ダ
    readingFa: دا
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-16-kata-da-card-kata-da` — kana-card
```yaml blk:blk-stn-kxp-16-kata-da-card-kata-da
kind: kana-card
id: blk-stn-kxp-16-kata-da-card-kata-da
kanaId: kata-da
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-16-kata-da-card-kata-di` — kana-card
```yaml blk:blk-stn-kxp-16-kata-da-card-kata-di
kind: kana-card
id: blk-stn-kxp-16-kata-da-card-kata-di
kanaId: kata-di
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-16-kata-da-card-kata-du` — kana-card
```yaml blk:blk-stn-kxp-16-kata-da-card-kata-du
kind: kana-card
id: blk-stn-kxp-16-kata-da-card-kata-du
kanaId: kata-du
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-16-kata-da-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-16-kata-da-quiz-1
kind: exercise
id: blk-stn-kxp-16-kata-da-quiz-1
exerciseIds:
  - ex-kxp-kd3-rec-1
```

### سؤال `ex-kxp-kd3-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd3-rec-1
op: keep
id: ex-kxp-kd3-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-da
assessesConcepts:
  - kata-da
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ダ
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
  b: این خوانشِ タ است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ヂ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ダ است — タ با دو خطِ راست‌بالا. خوانشش «دا» است.
  f2HintFa: タ «تا» — ダ «دا»؛ ゛.
  f3ExplainFa: ダ = «دا» — همان タ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-16-kata-da-card-kata-da
```
- هدف: `kata-da`
- صوت: —
- Hint (F2): タ «تا» — ダ «دا»؛ ゛.

## بلوک 6 · `blk-stn-kxp-16-kata-da-card-kata-de` — kana-card
```yaml blk:blk-stn-kxp-16-kata-da-card-kata-de
kind: kana-card
id: blk-stn-kxp-16-kata-da-card-kata-de
kanaId: kata-de
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-16-kata-da-card-kata-do` — kana-card
```yaml blk:blk-stn-kxp-16-kata-da-card-kata-do
kind: kana-card
id: blk-stn-kxp-16-kata-da-card-kata-do
kanaId: kata-do
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-16-kata-da-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-16-kata-da-quiz-2
kind: exercise
id: blk-stn-kxp-16-kata-da-quiz-2
exerciseIds:
  - ex-kxp-kd3-rcl-1
  - ex-kxp-kd3-rcl-2
```

### سؤال `ex-kxp-kd3-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-kd3-rcl-1
op: keep
id: ex-kxp-kd3-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-di
assessesConcepts:
  - kata-di
lineRef: null
difficulty: 1
promptFa: کانای «جی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ヂ
  - id: b
    label: チ
  - id: c
    label: ダ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این チ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ダ است — کانای دیگری از همین بسته با خوانشِ «دا».
production: null
feedback:
  f1Fa: کانای «جی» این نیست — チ با دو خطِ راست‌بالا.
  f2HintFa: チ «چی» — ヂ «جی»؛ ゛ چ را واک‌دار می‌کند.
  f3ExplainFa: «جی» = ヂ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-16-kata-da-card-kata-di
```
- هدف: `kata-di`
- صوت: —
- Hint (F2): チ «چی» — ヂ «جی»؛ ゛ چ را واک‌دار می‌کند.

### سؤال `ex-kxp-kd3-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd3-rcl-2
op: keep
id: ex-kxp-kd3-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-du
assessesConcepts:
  - kata-du
lineRef: null
difficulty: 2
promptFa: کانای «زو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ヅ
  - id: b
    label: ツ
  - id: c
    label: ダ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ツ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ダ است — کانای دیگری از همین بسته با خوانشِ «دا».
production: null
feedback:
  f1Fa: کانای «زو» این نیست — ツ با دو خطِ راست‌بالا.
  f2HintFa: ツ «تسو» — ヅ «زو»؛ ゛ ت را واک‌دار می‌کند.
  f3ExplainFa: «زو» = ヅ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-16-kata-da-card-kata-du
```
- هدف: `kata-du`
- صوت: —
- Hint (F2): ツ «تسو» — ヅ «زو»؛ ゛ ت را واک‌دار می‌کند.

## بلوک 9 · `blk-stn-kxp-16-kata-da-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-16-kata-da-apply
kind: example-set
id: blk-stn-kxp-16-kata-da-apply
examples:
  - id: ex-stn-kana-kd3-apply-0
    role: reading
    ja: ドア
    reading: دُوا
    fa: در
    whyFa: 'دویِ واک‌دار: ト+゛ = ド — بدون کشش.'
```

## بلوک 10 · `blk-stn-kxp-16-kata-da-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-16-kata-da-dec
kind: exercise
id: blk-stn-kxp-16-kata-da-dec
exerciseIds:
  - ex-kxp-kd3-dec-1
  - ex-kxp-kd3-dec-2
```

### سؤال `ex-kxp-kd3-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd3-dec-1
op: keep
id: ex-kxp-kd3-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kd3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: رقص'
promptJa: ダンス
promptJaReading: دانسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «دانسُ»
  - id: b
    label: «تانسُ»
  - id: c
    label: «داندانسُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ダ」 واک‌دار است («دا»)، نه «تا».
  c: ソکوئون نیست — «ن» تک‌ضربه است.
production: null
feedback:
  f1Fa: «دانسُ» — واژه‌ی رقص.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ダンス = «دانسُ» (رقص).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kd3-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd3-dec-2
op: keep
id: ex-kxp-kd3-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kd3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: واژهٔ کاتاکانا را بخوان و معنی درستش را انتخاب کن.
promptJa: デザイン
promptJaReading: دِزاین
audio: null
audioLineRef: null
options:
  - id: a
    label: «دِزاین»
  - id: b
    label: «ته‌پا‌تُو»
  - id: c
    label: «ده‌پا‌تُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「デ」 واک‌دار است («ده»)، نه «ته».
  c: ー واکهٔ پیشین را کش می‌دهد — «تُو»، نه «تُ».
production: null
feedback:
  f1Fa: واژه را به ترتیب نشانه‌ها بخوان.
  f2HintFa: این واژه از زبان انگلیسی آمده و به طرح یا ظاهر یک چیز اشاره می‌کند.
  f3ExplainFa: デザイン (dezain) یعنی «طراحی».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd3-row`
- صوت: —
- Hint (F2): این واژه از زبان انگلیسی آمده و به طرح یا ظاهر یک چیز اشاره می‌کند.

## بلوک 11 · `blk-stn-kxp-16-kata-da-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-16-kata-da-lis
kind: exercise
id: blk-stn-kxp-16-kata-da-lis
exerciseIds:
  - ex-kxp-kd3-lis-1
```

### سؤال `ex-kxp-kd3-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-kd3-lis-1
op: keep
id: ex-kxp-kd3-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kd3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ドア
promptJaReading: دُوا
audio: null
audioLineRef: null
options:
  - id: a
    label: ドア
  - id: b
    label: トア
  - id: c
    label: ドワ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «トア» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده ドア است.
  c: «ドワ» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده ドア است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd3-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 12 · `blk-stn-kxp-16-kata-da-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-16-kata-da-wrapup
kind: wrap-up
id: blk-stn-kxp-16-kata-da-wrapup
titleFa: جمع‌بندی — ردیف ダ — داکوتنِ タ行
itemsFa:
  - ダ، デ، ド در وام‌واژه‌ها؛ ヂ و ヅ نادرند.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی デパート را خواندی — ده‌یِ واک‌دار + کششِ ー.
```
