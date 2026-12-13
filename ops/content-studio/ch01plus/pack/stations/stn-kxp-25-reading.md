---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-25-reading
  type: practice
  order: 25
  core: true
  prerequisites:
    - stn-kxp-24-foreign
  lineRefs: []
  objectiveCode: kana-full-system
  teachesConcepts:
    - kx1-row
  estMinutes: 13
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: خواندن با نظامِ کاملِ کانا
objectiveFa: منو، تابلو و برچسب واقعی را با همهٔ قواعد می‌خوانی
knowledge:
  taughtHere:
    - kana-full-system
    - kx1-row
  cumulativeBeforeCount: 332
  cumulativeCount: 154
---

# ایستگاه ۲۵ — خواندن با نظامِ کاملِ کانا

- نوع: `practice` · هسته: بله · زمان: ~۱۳′
- هدف: منو، تابلو و برچسب واقعی را با همهٔ قواعد می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-24-foreign`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kana-full-system` · `kx1-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-25-reading-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-25-reading-scene
kind: scene
id: blk-stn-kxp-25-reading-scene
titleFa: تابلوهای محلهٔ ژاپنی
bodyFa: 'نظام کامل کانا را داری: هر دو خط + داکوتن + هان‌داکوتن + یُوئون. این‌جا هیچ چیز تازه‌ای آموزش داده نمی‌شود — فقط می‌خوانی: تابلوها و واژه‌های واقعی محله؛ همان کاری که هر روز در ژاپن انجام می‌شود.'
```

## بلوک 2 · `blk-stn-kxp-25-reading-board` — realworld-board (تابلوی دنیای واقعی)
```yaml blk:blk-stn-kxp-25-reading-board
kind: realworld-board
id: blk-stn-kxp-25-reading-board
titleFa: تابلوی محله
captionFa: واژه‌های واقعی با نشانه‌های واک‌دار و کاناهای کوچک — همه را حالا می‌توانی بخوانی.
showGloss: false
panels:
  - titleFa: تابلوی فروشگاه
    leadJa: ダンス・ショップ
    items:
      - ja: デパート
        sideJa: ''
      - ja: ジム
        sideJa: ''
  - titleFa: تابلوی کافه
    leadJa: きょうの ケーキ
    items:
      - ja: ちゃいろ
        sideJa: ''
      - ja: ぱんだ
        sideJa: ''
      - ja: りゅう
        sideJa: ''
      - ja: シュークリーム
        sideJa: ''
  - titleFa: تابلوهای آموزش و اطرافِ خیابان
    leadJa: にほんごの べんきょう
    items:
      - ja: だいがく
        sideJa: ''
      - ja: じてんしゃ
        sideJa: ''
```

## بلوک 3 · `blk-stn-kxp-25-reading-read-guided` — exercise (تمرین)
```yaml blk:blk-stn-kxp-25-reading-read-guided
kind: exercise
id: blk-stn-kxp-25-reading-read-guided
exerciseIds:
  - ex-kxp-kx1-dec-2
  - ex-kxp-kx1-dec-5
  - ex-kxp-kx1-dec-3
```

### سؤال `ex-kxp-kx1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kx1-dec-2
op: keep
id: ex-kxp-kx1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kx1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — از تابلوی کافه: امروز'
promptJa: きょう
promptJaReading: کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیُو»
  - id: b
    label: «کی‌یُو»
  - id: c
    label: «کیوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ょ کوچک فشرده است — «کیُ».
  c: ょ نه ゅ — «کیُو»، نه «کیوو».
production: null
feedback:
  f1Fa: «کیُو» — واژه‌ی امروز.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: きょう = «کیُو» (امروز).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-25-reading-board
```
- هدف: `kx1-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kx1-dec-5` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kx1-dec-5
op: keep
id: ex-kxp-kx1-dec-5
type: kana-decode
targetSkill: vocab
targetConcept: kx1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — از تابلوی کافه: پاندا'
promptJa: ぱんだ
promptJaReading: پاندا
audio: null
audioLineRef: null
options:
  - id: a
    label: «پاندا»
  - id: b
    label: «هاندا»
  - id: c
    label: «باندا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぱ」 دایرهٔ ゜ دارد («پا»)، نه «ها».
  c: 「ぱ」 دایرهٔ ゜ دارد («پا»)، نه «با».
production: null
feedback:
  f1Fa: «پاندا» — واژه‌ی پاندا.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ぱんだ = «پاندا» (پاندا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-25-reading-board
```
- هدف: `kx1-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kx1-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kx1-dec-3
op: keep
id: ex-kxp-kx1-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kx1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — از تابلوی خیابان: دوچرخه'
promptJa: じてんしゃ
promptJaReading: جیتن‌شا
audio: null
audioLineRef: null
options:
  - id: a
    label: «جیتن‌شا»
  - id: b
    label: «جیتن‌شی‌یا»
  - id: c
    label: «دِنشا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「しゃ» فشرده است — جدا کردن آن («شی‌یا») غلط املایی این واژه است.
  c: «دِنشا» یعنی قطار — واژهٔ دیگری از تابلوهای ایستگاه.
production: null
feedback:
  f1Fa: به ゃ کوچک دقت کن — به て می‌چسبد و یک مورا می‌سازد.
  f2HintFa: 'چهار مورا: جی — تِن — شا.'
  f3ExplainFa: じてんしゃ = «جیتن‌شا» (دوچرخه).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-25-reading-board
```
- هدف: `kx1-row`
- صوت: —
- Hint (F2): چهار مورا: جی — تِن — شا.

## بلوک 4 · `blk-stn-kxp-25-reading-read-independent` — exercise (تمرین)
```yaml blk:blk-stn-kxp-25-reading-read-independent
kind: exercise
id: blk-stn-kxp-25-reading-read-independent
exerciseIds:
  - ex-kxp-kx1-dec-1
  - ex-kxp-kx1-dec-4
  - ex-kxp-kx1-dec-6
```

### سؤال `ex-kxp-kx1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-kx1-dec-1
op: keep
id: ex-kxp-kx1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kx1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — از تابلوی آموزش: دانشگاه'
promptJa: だいがく
promptJaReading: دایگاکو
audio: null
audioLineRef: null
options:
  - id: a
    label: «دایگاکو»
  - id: b
    label: «たいがく»
  - id: c
    label: «だいかく»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「だ」 واک‌دار است («دا»)، نه «تا».
  c: 「か」 = «کا»، نه «کاا».
production: null
feedback:
  f1Fa: «دایگاکو» — واژه‌ی دانشگاه.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: だいがく = «دایگاکو» (دانشگاه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kx1-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kx1-dec-4` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-kx1-dec-4
op: keep
id: ex-kxp-kx1-dec-4
type: kana-decode
targetSkill: vocab
targetConcept: kx1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: این واژهٔ کاتاکانا را بخوان و معنی درستش را انتخاب کن.
promptJa: シュークリーム
promptJaReading: شووکورییمو
audio: null
audioLineRef: null
options:
  - id: a
    label: «شووکورییمو»
  - id: b
    label: «シユークリーム»
  - id: c
    label: «シュークリム»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ュ کوچک فشرده است — «شوو».
  c: 「ム」 = «مُ» — کشش ندارد.
production: null
feedback:
  f1Fa: به کشیده‌بودن واکه‌ها و ترتیب کاناها دقت کن.
  f2HintFa: این واژه نام یک شیرینی خامه‌ای است؛ ー کشش واکه را نشان می‌دهد.
  f3ExplainFa: シュークリーム (shuukurīmu) نام شیرینی خامه‌ای ژاپنی است؛ «نان خامه‌ای» یا کرم‌پف.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kx1-row`
- صوت: —
- Hint (F2): این واژه نام یک شیرینی خامه‌ای است؛ ー کشش واکه را نشان می‌دهد.

### سؤال `ex-kxp-kx1-dec-6` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-kx1-dec-6
op: keep
id: ex-kxp-kx1-dec-6
type: kana-decode
targetSkill: vocab
targetConcept: kx1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — از تابلوی آموزش: درسِ زبان ژاپنی'
promptJa: にほんごの べんきょう
promptJaReading: نی‌هون‌گو نو بِن‌کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «نی‌هون‌گو نو بِن‌کیُو»
  - id: b
    label: «にほんごの べんきよう»
  - id: c
    label: «にほんごの べんきよ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ょ کوچک فشرده است — «بِن‌کیُ»، نه «بِن‌کی‌یُ».
  c: ょう کشیده است — «بِن‌کیُو» کامل، نه «بِن‌کی‌یُ».
production: null
feedback:
  f1Fa: «نی‌هون‌گو نو بِن‌کیُو» — واژه‌ی درسِ زبان ژاپنی.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: にほんごの べんきょう = «نی‌هون‌گو نو بِن‌کیُو» (درسِ زبان ژاپنی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kx1-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 5 · `blk-stn-kxp-19-board2` — realworld-board (تابلوی دنیای واقعی)
```yaml blk:blk-stn-kxp-19-board2
kind: realworld-board
id: blk-stn-kxp-19-board2
titleFa: واژه‌های نشانه‌دار — منو و برچسب
captionFa: 'این بار همهٔ واژه‌ها نشانه‌های فصل پلاس را دارند: ゛، ゜ و کانای کوچک. اول رمزگشایی کن، بعد برای خوانش بزن.'
showGloss: false
panels:
  - titleFa: برچسب‌های فروشگاه
    leadJa: デジタルコーナー
    items:
      - ja: ドア
        readingFa: دُوا
        sideJa: オート
      - ja: パソコン
        readingFa: پاسُکُن
        sideJa: セール
      - ja: テスト
        readingFa: تِسوتو
      - ja: ラジオ
        readingFa: راجیو
  - titleFa: ویترین کافه
    leadJa: メニュー
    items:
      - ja: サンドイッチ
        readingFa: سان‌دُیچّی
        sideJa: ５２０
      - ja: ジュース
        readingFa: جووسِه
        sideJa: ３００
      - ja: ボールペン
        readingFa: بوورُپِن
```

## بلوک 6 · `blk-stn-kxp-19-decode` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-decode
kind: exercise
id: blk-stn-kxp-19-decode
exerciseIds:
  - ex-kxp-19-dec-1
  - ex-kxp-19-dec-2
  - ex-kxp-19-dec-3
```

### سؤال `ex-kxp-19-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-19-dec-1
op: keep
id: ex-kxp-19-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: در (برچسب «درِ خودکار»)'
promptJa: ドア
promptJaReading: دُوا
audio: null
audioLineRef: null
options:
  - id: a
    label: ««تُوا»»
  - id: b
    label: «دُوا»
  - id: c
    label: ««دُه‌آ»»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ド = ト+゛.
  c: ド = ト+゛.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «ドア» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «دُو…» شروع می‌شود.
  f3ExplainFa: «ドア» = «دُوا» (در (برچسب «درِ خودکار»)).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «دُو…» شروع می‌شود.

### سؤال `ex-kxp-19-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-19-dec-2
op: keep
id: ex-kxp-19-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: آبمیوه'
promptJa: ジュース
promptJaReading: جووس
audio: null
audioLineRef: null
options:
  - id: a
    label: ««جووسه»»
  - id: b
    label: ««یووسِه»»
  - id: c
    label: «جووس»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ジュ = ج + ゥ کوچک.
  b: ジュ = ج + ゥ کوچک.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «ジュース» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «جوو…» شروع می‌شود.
  f3ExplainFa: «ジュース» = «جووس» (آبمیوه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «جوو…» شروع می‌شود.

### سؤال `ex-kxp-19-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-19-dec-3
op: keep
id: ex-kxp-19-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: ساندویچ'
promptJa: サンドイッチ
promptJaReading: سان‌دُیچّی
audio: null
audioLineRef: null
options:
  - id: a
    label: «سان‌دُیچّی»
  - id: b
    label: ««سان‌دوایچی»»
  - id: c
    label: ««سان‌جیچی»»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ッ بست می‌سازد و チ «چی» است.
  c: ッ بست می‌سازد و チ «چی» است.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «サンドイッチ» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «سان…» شروع می‌شود.
  f3ExplainFa: «サンドイッチ» = «سان‌دُیچّی» (ساندویچ).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «سان…» شروع می‌شود.

## بلوک 7 · `blk-stn-kxp-25-reading-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-25-reading-routed-1
kind: exercise
id: blk-stn-kxp-25-reading-routed-1
exerciseIds:
  - ex-kana-k8-asm-2
  - ex-kana-k8-dec-2
  - ex-kana-k8-dec-3
  - ex-kana-k8-dec-4
  - ex-kana-k8-lis-2
```

### سؤال `ex-kana-k8-asm-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-k8-asm-2
op: keep
id: ex-kana-k8-asm-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «خودکار»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ボルペン
  - id: b
    label: ボールペン
  - id: c
    label: ボールペーン
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: کشش «او» (ー) جا افتاده.
  c: پایان «ن» است، کشش ندارد.
production: null
feedback:
  f1Fa: کشش اول را ببین.
  f2HintFa: 'بوو-رِن؟ نه: بوو-لو-پِ-ن.'
  f3ExplainFa: 「ボールペン» = خودکار — یک ー فقط بعد از ボー.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): بوو-رِن؟ نه: بوو-لو-پِ-ن.

### سؤال `ex-kana-k8-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-k8-dec-2
op: keep
id: ex-kana-k8-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: آبمیوه'
promptJa: ジュース
promptJaReading: جووس
audio: null
audioLineRef: null
options:
  - id: a
    label: «جوس»
  - id: b
    label: «جووسو»
  - id: c
    label: «جووس»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: کششِ «اُو» جا افتاده.
  b: «و»ی اضافه ندارد — «جووس».
production: null
feedback:
  f1Fa: 「ー» = کششِ «اُو» — «جووس».
  f2HintFa: 'کانا به کانا بخوان: «ج»…'
  f3ExplainFa: «ジュース» = «جووس» (آب‌میوه) — سه مورا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ج»…

### سؤال `ex-kana-k8-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-k8-dec-3
op: keep
id: ex-kana-k8-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: خودکار'
promptJa: ボールペン
promptJaReading: بوولپِن
audio: null
audioLineRef: null
options:
  - id: a
    label: «بوولپِن»
  - id: b
    label: «بوروپِن»
  - id: c
    label: «پوروپِن»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ー» کشش است، نه «رو».
  c: 「ボ» = «بُ» — ゛ را ببین.
production: null
feedback:
  f1Fa: 「ボ» = «بُ» و 「ー» فقط در «بوو» است.
  f2HintFa: 'کانا به کانا بخوان: «ب»…'
  f3ExplainFa: «ボールペン» = «بوولپِن» (خودکار) — کشش فقط در «بوو».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ب»…

### سؤال `ex-kana-k8-dec-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-k8-dec-4
op: keep
id: ex-kana-k8-dec-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: رایانه'
promptJa: コンピューター
promptJaReading: کُمپیووتاا
audio: null
audioLineRef: null
options:
  - id: a
    label: «کُمپیوتاا»
  - id: b
    label: «کُمپیووتاا»
  - id: c
    label: «گُمپیووتاا»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「ュ» کوچک جا افتاده — «کُمپیووتاا».
  c: 「コ» = «ک»، نه «گ».
production: null
feedback:
  f1Fa: 「ュ» کوچک در «پیوو» است — کُم+پیوو+تاا؛ 「ン» قبل از «پ» مثل «م» خوانده می‌شود.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «コンピューター» = «کُمپیووتاا» (رایانه) — 「ン» قبل از «پ» مثل «م» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

### سؤال `ex-kana-k8-lis-2` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-k8-lis-2
op: keep
id: ex-kana-k8-lis-2
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ジュース
promptJaReading: جووس (آب‌میوه)
audio: null
audioLineRef: null
options:
  - id: a
    label: ジュス
  - id: b
    label: ジュース
  - id: c
    label: ジュー
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: بدون کشش بود؛ واژهٔ شنیده‌شده کشیده است.
  c: مورای آخر («سو») جا افتاده؛ واژهٔ شنیده‌شده سه موراست.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 8 · `blk-stn-kxp-25-reading-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-25-reading-routed-2
kind: exercise
id: blk-stn-kxp-25-reading-routed-2
exerciseIds:
  - ex-kana-m2-word-door
  - ex-kana-m2-word-radio
  - ex-kana-m2-word-test
  - ex-kana-m2-word-pasokon
```

### سؤال `ex-kana-m2-word-door` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-kana-m2-word-door
op: keep
id: ex-kana-m2-word-door
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - kata-to
  - kata-a
lineRef: null
difficulty: 1
promptFa: این واژهٔ واقعی (وام‌واژه) چه معنایی دارد؟
promptJa: ドア
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: در
  - id: b
    label: رادیو
  - id: c
    label: صورتی
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: رادیو = ラジオ — با ラ شروع می‌شود.
  c: صورتی = ピンク — با ピ شروع می‌شود.
production: null
feedback:
  f1Fa: ド+ア — «دُوا».
  f2HintFa: همان واژهٔ انگلیسی door که ژاپنی شده.
  f3ExplainFa: ドア = در — واژهٔ میزبانِ کانای ド.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `kata-to` · `kata-a`
- صوت: —
- Hint (F2): همان واژهٔ انگلیسی door که ژاپنی شده.

### سؤال `ex-kana-m2-word-radio` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-m2-word-radio
op: keep
id: ex-kana-m2-word-radio
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - kata-ra
  - kata-shi
  - kata-o
lineRef: null
difficulty: 2
promptFa: این واژهٔ واقعی (وام‌واژه) چه معنایی دارد؟
promptJa: ラジオ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: در
  - id: b
    label: کارائوکه
  - id: c
    label: رادیو
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در = ドア — با ド شروع می‌شود.
  b: کارائوکه = カラオケ — چهار کاناست.
production: null
feedback:
  f1Fa: ラ+ジ+オ — «راجیو».
  f2HintFa: صدای موسیقی از دستگاهی که در ماشین است.
  f3ExplainFa: ラジオ = رادیو — واژهٔ میزبانِ ジ.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `kata-ra` · `kata-shi` · `kata-o`
- صوت: —
- Hint (F2): صدای موسیقی از دستگاهی که در ماشین است.

### سؤال `ex-kana-m2-word-test` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-m2-word-test
op: keep
id: ex-kana-m2-word-test
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - kata-te
  - kata-su
  - kata-to
lineRef: null
difficulty: 2
promptFa: این واژهٔ واقعی (وام‌واژه) چه معنایی دارد؟
promptJa: テスト
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: رادیو
  - id: b
    label: آزمون
  - id: c
    label: مغازهٔ اجاره
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: رادیو = ラジオ — با ラ شروع می‌شود.
  c: مغازهٔ اجاره = レンタルショップ — با レ شروع می‌شود.
production: null
feedback:
  f1Fa: テ+ス+ト — «تِسوتو».
  f2HintFa: همان test انگلیسی — داخل کلاس‌های ژاپن.
  f3ExplainFa: テスト = آزمون — واژهٔ میزبانِ ト.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `kata-te` · `kata-su` · `kata-to`
- صوت: —
- Hint (F2): همان test انگلیسی — داخل کلاس‌های ژاپن.

### سؤال `ex-kana-m2-word-pasokon` — meaning-select (تشخیص معنی (متن → فارسی)) · d۳ · practice
```yaml ex:ex-kana-m2-word-pasokon
op: keep
id: ex-kana-m2-word-pasokon
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - kata-ha
  - kata-so
  - kata-ko
  - kata-n
lineRef: null
difficulty: 3
promptFa: این واژهٔ واقعی (وام‌واژه) چه معنایی دارد؟
promptJa: パソコン
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: رایانهٔ شخصی
  - id: b
    label: گارسون (زن)
  - id: c
    label: اندازه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: گارسون (زن) = ウェイトレス — با ウ شروع می‌شود.
  c: اندازه = サイズ — با サ شروع می‌شود.
production: null
feedback:
  f1Fa: パ+ソ+コ+ン — «پاسُکُن».
  f2HintFa: کوتاه‌شدهٔ personal computer.
  f3ExplainFa: パソコン = رایانهٔ شخصی — واژهٔ میزبانِ ソ.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `kata-ha` · `kata-so` · `kata-ko` · `kata-n`
- صوت: —
- Hint (F2): کوتاه‌شدهٔ personal computer.

## بلوک 9 · `blk-stn-kxp-19-wordwall` — word-wall (دیوار واژه‌ها)
```yaml blk:blk-stn-kxp-19-wordwall
kind: word-wall
id: blk-stn-kxp-19-wordwall
titleFa: واژه‌های نشانه‌دارِ امروز
bodyFa: هفت واژهٔ واقعی با همهٔ قواعد این فصل — از این پس تابلوی هر مغازه‌ای یک متنِ خواندنی است.
hintFa: کارت را بزن تا خوانش فارسی و معنی را ببینی.
words:
  - ja: ドア
    readingFa: دُوا
    meaningFa: در
  - ja: パソコン
    readingFa: پاسُکُن
    meaningFa: رایانهٔ شخصی
  - ja: テスト
    readingFa: تِسوتو
    meaningFa: آزمون
  - ja: ラジオ
    readingFa: راجیو
    meaningFa: رادیو
  - ja: サンドイッチ
    readingFa: سان‌دُیچّی
    meaningFa: ساندویچ
  - ja: ジュース
    readingFa: جووسِه
    meaningFa: آبمیوه
  - ja: ボールペン
    readingFa: بوورُپِن
    meaningFa: خودکار
```
