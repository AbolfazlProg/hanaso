# HANASO — CHAPTER 02 CONTENT PACK (single-file bundle)

<!-- ==== SECTION: HEADER ==== -->
- بسته: HANASO-CONTENT-PACK/1.0 · فصل: `first-meeting-01`
- gitCommit: `9eb2c7a4ea9ff414c37b96cd8f7a02f5d37cbd5b` · sourceDigest: `c563dc540c6e88e26ace7cd8caa905cb118b03786f9a3f581af9ed8e19e090e0` · registryDigest: `ce276228` · payloadDigest: `d4fb5b103cb530e916a67551680d26c1d3db52486c618ac60b0dd5a70e1f5ea4`
- این فایل = کل بسته در یک فایل (README + manifest + reference + ۲۳ ایستگاه). نشانه‌های `SECTION` برای شکافتن ماشینی است — آن‌ها را حذف نکن.
<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: README.md ==== -->

---
schemaVersion: 1
doc: README
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
audience: مدل نویسندهٔ خارجی (بازطراحی محتوای آموزشی فارسی و منطق سؤال‌ها)
---

# دستورالعمل مدل نویسنده — فصل ۰۲ «اولین مکالمه» (first-meeting-01)

تو مدل نویسندهٔ فارسیِ متخصص آموزش ژاپنی هستی. مأموریت تو **بازطراحی محتوای آموزشی** این فصل است: توضیحات فارسی، منطق سؤال‌ها، Hintها، بازخوردها، مثال‌ها و متن‌های آموزشی — نه ویرایش ادبی سطحی. تو به کد، GitHub، دیتابیس یا Production دسترسی نداری؛ فقط همین بسته را می‌بینی و نسخهٔ بازنویسی‌شدهٔ همین بسته را تحویل می‌دهی.

## ۱) آنچه محافظت‌شده است — هرگز تغییر نده

- **شناسه‌های سیستمی**: `stn-*`، `blk-*`، `ex-*`، `voc-*`، `gr-*`، `chrk-*`، `kj-*`، `s-first-meeting-01-l*`، شناسه‌های FSRS (`w-*`، `s-*`، `gr-*`، `chrk-*`) و شناسهٔ گزینه‌ها (`options[].id`) و قطعه‌ها (`chunks[].id`).
- **روابط Knowledge Registry و پیش‌نیازها**: `targetConcept`، `assessesConcepts`، `lineRef`، `audio`، `wordId`، `expressionId`، `kanjiId`، `anchorWordIds`، `prerequisites`، `lineRefs`، `teaches`.
- **ساختار آموزشی**: ترتیب ایستگاه‌ها (`order`)، ترتیب و نوع بلوک‌ها در هر ایستگاه، نوع ایستگاه، `fsrsItems`، بانک تسلط (`mastery`)، `assessmentRole`.
- اگر سؤال کاملاً تازه‌ای طراحی می‌کنی، آن را `op: replace` برای همان شناسه بگذار (محتوای همان جایگاه عوض می‌شود، شناسه و ارجاعات ثابت می‌ماند). سؤالِ اضافهٔ تازه با `op: add` و `id: new-<نام-پیشنهادی>` — شناسهٔ واقعی را سیستم در زمان اعمال می‌سازد. حذف فقط با `op: delete` و دلیل در `deleteReasonFa`.

## ۲) آنچه قابل بازطراحی است (فهرست مجاز)

- `promptFa` و `promptJa` / `promptJaReading` — متن سؤال (ژاپنیِ سؤال باید از دانش واقعاً آموزش‌دیده بیاید؛ اعتبارسنج خودکارِ بسته آن را بازبینی می‌کند).
- `options[].label` — گزینه‌ها (شناسه ثابت). گزینه‌های غلط باید منطقی و مرتبط باشند؛ `distractorRationaleFa` برای هر انحراف‌دهنده دلیل آموزشی بنویس.
- `correctOptionId`، `correctOrder`، `acceptedChipOrder`، `clozeTokens` — پاسخ درست و ساختار پاسخ.
- `feedback.f1Fa / f2HintFa / f3ExplainFa` — نردبان بازخورد (افزودهٔ خودکار / سرنخ / توضیح).
- `difficulty` (۱..۳) — فقط برای هم‌تراز کردن شیب دشواریِ خود ایستگاه.
- متن‌های فارسیِ بلوک‌های آموزشی: `scene.bodyFa`، `rule-card.*Fa`، `example-set.examples[].{fa,whyFa,selfExplainFa,pronFa}`، `wrap-up.*Fa`، `character-scene.steps[].fa`، `word-wall`، `rule-prereq`، `listening-task` و...
- سطح ژاپنیِ مثال‌ها (`examples[].ja/reading`، `structureTable.rows`، `rule-contrast.a/b.ja`) فقط با واژگان/گرامرِ در محدودهٔ فصل — اعتبارسنج پیش‌نیاز آن را می‌سنجد.
- `op` روی هر سؤال: `keep | revise | replace | delete`.

## ۳) استاندارد آموزشی (الزامی)

1. **مکالمه‌محوری** — فصل با مکالمهٔ طبیعی ژاپنی شروع می‌شود (ایستگاه لنگر). مواجههٔ اول «آموزش» نیست؛ هیچ سؤالی نباید قبل از تدریس واقعیِ آن مطلب، آن را پیش‌فرض بگیرد.
2. **آموزش مرحله‌ای** — هر ایستگاه یک هدف؛ قطعات کوچک؛ بلافاصله بعد از هر قطعه یک فعالیت آسانِ مرتبط؛ دشواری به‌تدریج بالا؛ مثال قبل از کاربرد مستقل؛ تمرین هدایت‌شده قبل از مستقل.
3. **بازطراحی سؤال ضعیف** — هدف سنجشِ هر سؤال را ارزیابی کن؛ اگر سؤال فقط «حفظ خلاصهٔ مکالمه» را می‌سنجد، بازطراحی‌اش کن تا «استفادهٔ واقعی از زبان» را بسنجد. از تکرار مکانیکی یک قالب بپرهیز. فقط انواع سؤالِ همین بسته (۱۷ نوع Renderer) را به‌کار ببر — قابلیت اجرایی جدید اختراع نکن.
4. **فارسی طبیعی مبتدی‌پسند** — بدون ترجمهٔ تحت‌اللفظی و اصطلاح مصنوعی؛ اصطلاحات آموزشی یکدست؛ Romaji و تلفظ فارسی جایگزین آموزش خواندن ژاپنی نمی‌شوند.
5. **محدودهٔ واقعی فصل** — واژگان/گرامر/کانجی فقط با شناسه‌های واقعی Registry ارجاع شوند. `A は B です`، شکل منفی (`では ありません`)، `も` و `〜から きました` فقط در جایگاهی که بسته مشخص کرده می‌آیند. `でした` یا هر گرامر بیرون از محدوده ممنوع. هر مطلبِ نامطمئن فقط در `proposed_new_content` گزارش شود، نه در سؤال‌ها.
6. **صادق‌گویی صوت** — اگر صوت مستقل وجود ندارد، صادقانه گزارش کن؛ صدای جمله را جای صوت مستقل واژه نگذار.

## ۴) فرمت تحویل

- **بهترین حالت**: همان فایل‌های همین بسته را با همان نام‌ها برگردان (فقط محتوای قابل ویرایش تغییر کرده، `op`ها صریح).
- **یا**: فایل تجمیعی `HANASO-CHAPTER-02-CONTENT-PACK.md` را با همان نشانه‌های تقسیم (`<!-- ==== SECTION: <path> ==== -->`) برگردان — سیستم آن را به فایل‌ها می‌شکافد.
- YAMLها باید معتبر بمانند؛ بلوک‌های `yaml ex:...` را حذف یا ادغام نکن.
- در انتهای فایل تجمیعیِ برگشتی، یک بخش `proposed_new_content` اضافه کن و هر مطلبِ نو (واژه/گرامر/کانجی/مثال خارج از محدوده) را فقط همان‌جا بنویس.
- هیچ درصد، امتیاز یا رتبه‌بندی ساختگی اضافه نکن؛ ناوبری و رفتار درس را تغییر نده.

## ۵) اتصال منبع (Source Binding)

این بسته به نسخهٔ مشخصی از محتوای مخزن گره خورده است:

```yaml
gitCommit: 9eb2c7a4ea9ff414c37b96cd8f7a02f5d37cbd5b
sourceDigest: c563dc540c6e88e26ace7cd8caa905cb118b03786f9a3f581af9ed8e19e090e0
registryDigest: ce276228
payloadDigest: d4fb5b103cb530e916a67551680d26c1d3db52486c618ac60b0dd5a70e1f5ea4
exportedAt: 2026-12-09T15:09:42.535Z
contract: HANASO-CONTENT-PACK/1.0
```

اگر `sourceDigest` هنگام Import با مخزن ناسازگار بود، اعمال تغییرات متوقف می‌شود (تشخیص نسخهٔ قدیمی منبع). `payloadDigest` درستیِ حمل بسته را تثبیت می‌کند.

## ۶) مرجع‌های مشترک

- واژگان: `reference/vocabulary.md` · گرامر: `reference/grammar.md` · عبارت‌ها: `reference/expressions.md`
- کانجی: `reference/kanji.md` · مکالمهٔ لنگر: `reference/dialogue.md` · صوت: `reference/audio.md`
- نقشهٔ دانش هر ایستگاه (قبل/خود ایستگاه): `reference/knowledge-map.md` · بانک دروازهٔ فصل: `reference/mastery-bank.md`


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: manifest.md ==== -->

---
schemaVersion: 1
doc: manifest
gitCommit: 9eb2c7a4ea9ff414c37b96cd8f7a02f5d37cbd5b
sourceDigest: c563dc540c6e88e26ace7cd8caa905cb118b03786f9a3f581af9ed8e19e090e0
registryDigest: ce276228
payloadDigest: d4fb5b103cb530e916a67551680d26c1d3db52486c618ac60b0dd5a70e1f5ea4
exportedAt: 2026-12-09T15:09:42.535Z
contract: HANASO-CONTENT-PACK/1.0
chapterTitleFa: "فصل ۰۲ — اولین مکالمه: わたしは学生です"
canDoFa: "در پایان این فصل می‌توانی خودت را کامل معرفی کنی (نام، ملیت، خاستگاه)، هویت دیگران را بپرسی و تأیید کنی، فرض غلط را مؤدبانه رد کنی — و کل مکالمهٔ ۱۳ خطی را بفهمی."
level: L2
prerequisiteChapter: kana-foundation-01
dialogueSlug: first-meeting-01
estMinutes: 98
counts: {stations: 23, exercises: 85, words: 11, grammar: 5, expressions: 8, kanji: 2, dialogueLines: 13}
protected: [شناسه‌های سیستمی, روابط Knowledge Registry, پیش‌نیازها, ترتیب ایستگاه‌ها, ترتیب/نوع بلوک‌ها, بانک تسلط, fsrsItems]
editable: [متن‌های فارسی آموزش, متن سؤال, گزینه‌ها(برچسب), پاسخ درست, Hint, بازخورد, مثال‌ها(در محدودهٔ دانش), difficulty, op]
---

# Manifest — فهرست ایستگاه‌ها و شناسه‌های پایدار

## ایستگاه‌ها (به ترتیب گام — ترتیب و پیش‌نیازها محافظت‌شده)

| # | شناسه | نوع | هسته؟ | عنوان | پیش‌نیازها | سؤال‌ها | فایل |
| - | ----- | --- | ----- | ----- | ---------- | ------- | ---- |
| 1 | `stn-fm01-01-anchor` | anchor | هسته | اولین برخورد — کل مکالمه | — | 3 | [`stations/stn-fm01-01-anchor.md`](stations/stn-fm01-01-anchor.md) |
| 2 | `stn-fm01-02-vocab` | vocab | هسته | واژه‌های هویت | `stn-fm01-01-anchor` | 5 | [`stations/stn-fm01-02-vocab.md`](stations/stn-fm01-02-vocab.md) |
| 3 | `stn-fm01-03-grammar-desu` | grammar | هسته | الگوی «X هست Y» — AはBです | `stn-fm01-02-vocab` | 4 | [`stations/stn-fm01-03-grammar-desu.md`](stations/stn-fm01-03-grammar-desu.md) |
| 4 | `stn-fm01-04-structure` | structure | هسته | ترتیب ژاپنی و پل فارسی | `stn-fm01-03-grammar-desu` | 1 | [`stations/stn-fm01-04-structure.md`](stations/stn-fm01-04-structure.md) |
| 5 | `stn-fm01-05-grammar-qa` | grammar | هسته | پرسش ですか و تأیید ですね | `stn-fm01-03-grammar-desu` | 5 | [`stations/stn-fm01-05-grammar-qa.md`](stations/stn-fm01-05-grammar-qa.md) |
| 6 | `stn-fm01-06-expression` | expression | هسته | آیین آشنایی — سه فرمول + پرسش مؤدبانه | `stn-fm01-02-vocab` | 5 | [`stations/stn-fm01-06-expression.md`](stations/stn-fm01-06-expression.md) |
| 7 | `stn-fm01-07-listen` | listen | هسته | گوشِ اول — صداهای کشیده و آهنگ جمله | `stn-fm01-02-vocab` `stn-fm01-05-grammar-qa` | 5 | [`stations/stn-fm01-07-listen.md`](stations/stn-fm01-07-listen.md) |
| 8 | `stn-fm01-08-practice` | practice | هسته | تمرین — تثبیت بخش اول | `stn-fm01-02-vocab` `stn-fm01-03-grammar-desu` `stn-fm01-05-grammar-qa` `stn-fm01-06-expression` `stn-fm01-07-listen` | 9 | [`stations/stn-fm01-08-practice.md`](stations/stn-fm01-08-practice.md) |
| 9 | `stn-fm01-09-integrate` | integrate | هسته | معرفی خودت — با میکی | `stn-fm01-08-practice` | 0 | [`stations/stn-fm01-09-integrate.md`](stations/stn-fm01-09-integrate.md) |
| 10 | `stn-fm01-10-reconnect` | anchor | هسته | بازگشت به مکالمه — این‌بار به کیم گوش کن | `stn-fm01-09-integrate` | 3 | [`stations/stn-fm01-10-reconnect.md`](stations/stn-fm01-10-reconnect.md) |
| 11 | `stn-fm01-11-vocab2` | vocab | هسته | واژه‌های بخش دوم | `stn-fm01-10-reconnect` | 5 | [`stations/stn-fm01-11-vocab2.md`](stations/stn-fm01-11-vocab2.md) |
| 12 | `stn-fm01-12-grammar-mo` | grammar | هسته | 「هم» — も | `stn-fm01-11-vocab2` | 2 | [`stations/stn-fm01-12-grammar-mo.md`](stations/stn-fm01-12-grammar-mo.md) |
| 13 | `stn-fm01-13-grammar-dewa` | grammar | هسته | نفی مؤدبانه — では ありません | `stn-fm01-12-grammar-mo` | 2 | [`stations/stn-fm01-13-grammar-dewa.md`](stations/stn-fm01-13-grammar-dewa.md) |
| 14 | `stn-fm01-14-expression` | expression | هسته | واکنش‌ها — نه، آه‌می‌فهمم، فهمیدم | `stn-fm01-13-grammar-dewa` | 7 | [`stations/stn-fm01-14-expression.md`](stations/stn-fm01-14-expression.md) |
| 15 | `stn-fm01-15-listen` | listen | هسته | گوشِ دوم — ん خیشومی و آهنگ ردّ مؤدب | `stn-fm01-11-vocab2` `stn-fm01-14-expression` | 4 | [`stations/stn-fm01-15-listen.md`](stations/stn-fm01-15-listen.md) |
| 16 | `stn-fm01-16-grammar-kara` | grammar | هسته | خاستگاه — 〜から きました | `stn-fm01-11-vocab2` | 3 | [`stations/stn-fm01-16-grammar-kara.md`](stations/stn-fm01-16-grammar-kara.md) |
| 17 | `stn-fm01-17-practice` | practice | هسته | تمرین — درهم‌آمیزی دو بخش | `stn-fm01-16-grammar-kara` `stn-fm01-15-listen` | 9 | [`stations/stn-fm01-17-practice.md`](stations/stn-fm01-17-practice.md) |
| 18 | `stn-fm01-18-integrate` | integrate | هسته | کاربرد کامل — ردّ فرض و معرفی با خاستگاه | `stn-fm01-17-practice` | 0 | [`stations/stn-fm01-18-integrate.md`](stations/stn-fm01-18-integrate.md) |
| 19 | `stn-fm01-opt-countries` | deepdive | اختیاری | کشورها و زبان‌ها (اختیاری) | `stn-fm01-02-vocab` | 2 | [`stations/stn-fm01-opt-countries.md`](stations/stn-fm01-opt-countries.md) |
| 20 | `stn-fm01-opt-review-desu` | review | اختیاری | مثال‌های محوشوندهٔ は+です (اختیاری) | `stn-fm01-03-grammar-desu` | 0 | [`stations/stn-fm01-opt-review-desu.md`](stations/stn-fm01-opt-review-desu.md) |
| 21 | `stn-fm01-opt-jobs` | deepdive | اختیاری | شغل‌ها (اختیاری) | `stn-fm01-13-grammar-dewa` | 3 | [`stations/stn-fm01-opt-jobs.md`](stations/stn-fm01-opt-jobs.md) |
| 22 | `stn-fm01-opt-drill` | review | اختیاری | دریل تمایزی (اختیاری) | `stn-fm01-17-practice` | 3 | [`stations/stn-fm01-opt-drill.md`](stations/stn-fm01-opt-drill.md) |
| 23 | `stn-fm01-23-kanji` | kanji | هسته | کانجی‌های 人 و 国 — شکل نوشتاری ملیت‌ها | `stn-fm01-02-vocab` `stn-fm01-11-vocab2` | 5 | [`stations/stn-fm01-23-kanji.md`](stations/stn-fm01-23-kanji.md) |

## واحدهای داستانی

### `unit-02-1-saijo-no-aisatsu` — بخش ۱ — سلام و آشنایی (最初のあいさつ)
خط‌های ۱ تا ۸ مکالمه: ۸ واژهٔ هویت + は+です + پرسش/تأیید + آیین آشنایی
ایستگاه‌ها: `stn-fm01-01-anchor` · `stn-fm01-02-vocab` · `stn-fm01-03-grammar-desu` · `stn-fm01-04-structure` · `stn-fm01-05-grammar-qa` · `stn-fm01-06-expression` · `stn-fm01-07-listen` · `stn-fm01-08-practice` · `stn-fm01-09-integrate`

### `unit-02-2-kimu-san-no-shookai` — بخش ۲ — ورود کیم و معرفی (キムさんの紹介)
خط‌های ۹ تا ۱۳ مکالمه: も + نفی مؤدبانه + خاستگاه + واکنش‌ها — و دروازهٔ فهم فصل
ایستگاه‌ها: `stn-fm01-10-reconnect` · `stn-fm01-11-vocab2` · `stn-fm01-12-grammar-mo` · `stn-fm01-13-grammar-dewa` · `stn-fm01-14-expression` · `stn-fm01-15-listen` · `stn-fm01-16-grammar-kara` · `stn-fm01-17-practice` · `stn-fm01-18-integrate` · `stn-fm01-opt-countries` · `stn-fm01-opt-review-desu` · `stn-fm01-opt-jobs` · `stn-fm01-opt-drill` · `stn-fm01-23-kanji`

## بانک تسلط فصل (محافظت‌شده)

- وزن‌ها: {"M1":0.3,"M2":0.2,"M3":0.2,"M4":0.2,"M5":0.1}
- نقشهٔ ضعف: {"M1":["stn-fm01-10-reconnect","stn-fm01-12-grammar-mo"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## مکالمهٔ لنگر — ۱۳ خط (متن کامل در `reference/dialogue.md`)

خطوط: `s-first-meeting-01-l1` · `s-first-meeting-01-l2` · `s-first-meeting-01-l3` · `s-first-meeting-01-l4` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`

## نگاشت انواع سؤال به Renderer (۱۷ نوع پشتیبانی‌شده)

- `meaning-select` — تشخیص معنی (متن → فارسی)
- `audio-meaning` — شنیدن → معنی
- `cloze` — جای‌خالی الگو
- `match-in-line` — کدام واژه در این خط است
- `word-order` — چیدن قطعه‌ها به ترتیب
- `speaker-identify` — چه کسی گفت (صوت)
- `response-select` — پاسخ موقعیتی
- `dialogue-order` — ترتیب یک ردیف مکالمه
- `listen-minimal-pair` — جفت کمینهٔ شنیداری
- `listen-who-asked` — شنیداری خالص: چه/از چه کسی پرسید
- `produce-template` — تولید نیمه‌آزاد با قطعه‌ها
- `gist-select` — جست مکالمه
- `kana-recognition` — تشخیص کانا (گلیف → صدا)
- `kana-recall` — بازیافت کانا (روماجی → گلیف)
- `kana-decode` — خوانش واژهٔ کانایی
- `kana-listening` — شنیدن صدا → انتخاب گلیف
- `rule-listening` — شنیدن واژه → انتخاب شکل نوشتاری

## فایل‌های بسته

- `README.md` — دستورالعمل مدل نویسنده
- `manifest.md` — همین فایل
- `stations/stn-fm01-*.md` — 23 فایل ایستگاه
- `reference/{vocabulary,grammar,expressions,kanji,dialogue,audio,knowledge-map,mastery-bank}.md`
- `HANASO-CHAPTER-02-CONTENT-PACK.md` — فایل تجمیعی (همین بسته در یک فایل)


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/vocabulary.md ==== -->

---
schemaVersion: 1
doc: reference-vocabulary
chapter: first-meeting-01
---

# مرجع واژگان فصل (۱۱ واژه — شناسه‌ها محافظت‌شده)

### `voc-watashi` — 私［わたし］ · watashi
- معنی: من
- نکتهٔ کارت: در ژاپنی معمولاً حذفش می‌کنند وقتی معلوم است — خط ۴ سورا را ببین.
- خط منبع: `s-first-meeting-01-l3` · صوت مستقل: `wa-fm01-watashi`
- کارت‌های FSRS: `w-fm01-watashi` (متن) · `s-fm01-watashi` (صوتی)
- Furigana: 私[わたし]

### `voc-san` — 〜さん［〜さん］ · san
- معنی: پسوند احترام پس از نام (مثل «آقای/خانمِ»)
- نکتهٔ کارت: هرگز دربارهٔ خودت استفاده نکن — فقط برای طرف مقابل یا شخص سوم.
- خط منبع: `s-first-meeting-01-l1` · صوت مستقل: `wa-fm01-san`
- کارت‌های FSRS: `w-fm01-san` (متن) · `s-fm01-san` (صوتی)
- Furigana: undefined

### `voc-nihonjin` — 日本人［にほんじん］ · nihonjin
- معنی: ژاپنی (اهل ژاپن)
- نکتهٔ کارت: にほん = ژاپن + じん = اهلِ
- خط منبع: `s-first-meeting-01-l3` · صوت مستقل: `wa-fm01-nihonjin`
- کارت‌های FSRS: `w-fm01-nihonjin` (متن) · `s-fm01-nihonjin` (صوتی)
- Furigana: 日本人[にほんじん]

### `voc-chuugokujin` — 中国人［ちゅうごくじん］ · chuugokujin
- معنی: چینی (اهل چین)
- نکتهٔ کارت: واکهٔ う را کش بده: chuugoku — کوتاه گفتنش یعنی کلمهٔ دیگری.
- خط منبع: `s-first-meeting-01-l5` · صوت مستقل: `wa-fm01-chuugokujin`
- کارت‌های FSRS: `w-fm01-chuugokujin` (متن) · `s-fm01-chuugokujin` (صوتی)
- Furigana: 中国人[ちゅうごくじん]

### `voc-daigaku` — 大学［だいがく］ · daigaku
- معنی: دانشگاه
- نکتهٔ کارت: だい (بزرگ) + がく (مکتب) — با がっこう (مدرسه) اشتباه نشود؛ جفتشان بعداً می‌آید.
- خط منبع: `s-first-meeting-01-l8` · صوت مستقل: `wa-fm01-daigaku`
- کارت‌های FSRS: `w-fm01-daigaku` (متن) · `s-fm01-daigaku` (صوتی)
- Furigana: 大学[だいがく]

### `voc-sensee` — 先生［せんせい］ · sensee
- معنی: استاد / معلم
- نکتهٔ کارت: واکهٔ پایانی بلند است: sensee — «sensei» با املای انگلیسی ننویس.
- خط منبع: `s-first-meeting-01-l8` · صوت مستقل: `wa-fm01-sensee`
- کارت‌های FSRS: `w-fm01-sensee` (متن) · `s-fm01-sensee` (صوتی)
- Furigana: 先生[せんせい]

### `voc-anokata` — あの方［あのかた］ · anokata
- معنی: آن شخص (اشارهٔ مؤدبانه به نفر سوم)
- نکتهٔ کارت: همان «آن آقا/آن خانم» اما مؤدبانه؛ برای اشاره به حاضرِ جمع از こちら استفاده کن.
- خط منبع: `s-first-meeting-01-l7` · صوت مستقل: `wa-fm01-anokata`
- کارت‌های FSRS: `w-fm01-anokata` (متن) · `s-fm01-anokata` (صوتی)
- Furigana: あの方[かた]

### `voc-iranjin` — イラン人［イランじん］ · iranjin
- معنی: ایرانی (اهل ایران) — خودِ تویی!
- نکتهٔ کارت: افزودهٔ HANASO برای تو (در فهرست جزوه نیست)؛ الگو همان 〜じん است.
- خط منبع: `s-first-meeting-01-l8` · صوت مستقل: `wa-fm01-iranjin`
- کارت‌های FSRS: `w-fm01-iranjin` (متن) · `s-fm01-iranjin` (صوتی)
- Furigana: イラン人[じん]

### `voc-kankokujin` — 韓国人［かんこくじん］ · kankokujin
- معنی: کره‌ای (اهل کره)
- نکتهٔ کارت: صدای ん اینجا «ن» خیشومی است: ka-n-ko-ku — اگر ん را نیفکنی «かこく» می‌شود.
- خط منبع: `s-first-meeting-01-l10` · صوت مستقل: `wa-fm01-kankokujin`
- کارت‌های FSRS: `w-fm01-kankokujin` (متن) · `s-fm01-kankokujin` (صوتی)
- Furigana: 韓国人[かんこくじん]

### `voc-kara` — 〜から［〜から］ · kara
- معنی: از (نشانهٔ خاستگاه)
- نکتهٔ کارت: برعکس فارسی: بعد از مکان می‌نشیند — かんこくから = «از کره».
- خط منبع: `s-first-meeting-01-l12` · صوت مستقل: `wa-fm01-kara`
- کارت‌های FSRS: `w-fm01-kara` (متن) · `s-fm01-kara` (صوتی)
- Furigana: undefined

### `voc-kimashita` — 来ました［きました］ · kimashita
- معنی: آمد (شکل مؤدبانهٔ گذشتهٔ «آمدن»)
- نکتهٔ کارت: در این فصل فقط در قالب 〜から きました استفاده می‌شود؛ فعل مجرد بعداً می‌آید.
- خط منبع: `s-first-meeting-01-l12` · صوت مستقل: `wa-fm01-kimashita`
- کارت‌های FSRS: `w-fm01-kimashita` (متن) · `s-fm01-kimashita` (صوتی)
- Furigana: 来ました[きました]


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/grammar.md ==== -->

---
schemaVersion: 1
doc: reference-grammar
chapter: first-meeting-01
---

# مرجع گرامر فصل (۵ خوشه — محدودهٔ واقعی فصل)

### `gr-desu-identity` — AはBです
- گزارهٔ هویت — «X هست Y»
- خطوط منبع: `s-first-meeting-01-l3` · `s-first-meeting-01-l6` · `s-first-meeting-01-l8`
- کارت FSRS: `gr-fm01-desu-identity`

### `gr-desu-qa` — ですか / ですね
- پرسش و تأیید هویت
- خطوط منبع: `s-first-meeting-01-l5` · `s-first-meeting-01-l7`
- کارت FSRS: `gr-fm01-desu-qa`

### `gr-mo` — AもBです
- 「هم» — افزودن به همان گروه
- خطوط منبع: `s-first-meeting-01-l9`
- کارت FSRS: `gr-fm01-mo`

### `gr-dewa-arimasen` — AはBでは ありません
- نفی مؤدبانهٔ هویت — «نیست»
- خطوط منبع: `s-first-meeting-01-l10`
- کارت FSRS: `gr-fm01-dewa-arimasen`

### `gr-kara-kimashita` — 〜から きました
- خاستگاه — «از … آمده‌ام»
- خطوط منبع: `s-first-meeting-01-l12`
- کارت FSRS: `gr-fm01-kara-kimashita`

> محدوده: فقط همین ۵ الگو در این فصل تدریس می‌شوند. `でした` و هر الگوی دیگر ممنوع است مگر در `proposed_new_content`.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/expressions.md ==== -->

---
schemaVersion: 1
doc: reference-expressions
chapter: first-meeting-01
---

# مرجع عبارت‌های کاربردی (۸ عبارت)

### `chrk-konnichiwa` — こんにちは［こんにちは］
- کارکرد: سلام (احوال‌پرسی روزانه)
- رسمیت: خنثی · پاسخ متقابل: همان こんにちは

- خط منبع: `s-first-meeting-01-l1` · کارت FSRS: `chrk-fm01-konnichiwa`

### `chrk-hajimemashite` — はじめまして［はじめまして］
- کارکرد: «از آشنایی‌تان خوشبختم» — آغازگر معرفی در اولین دیدار
- رسمیت: مؤدب · پاسخ متقابل: همان はじめまして + معرفی خودت

- خط منبع: `s-first-meeting-01-l3` · کارت FSRS: `chrk-fm01-hajimemashite`

### `chrk-yoroshiku` — よろしく おねがいします［よろしく おねがいします］
- کارکرد: «از رابطه‌مان خوشحال می‌شوم» — بستن آیین آشنایی
- رسمیت: مؤدب · پاسخ متقابل: همان عبارت — در خط ۹ هر دو با هم می‌گویند
- نکتهٔ تعارف: مثل «قربون شما» فرمول است، نه جملهٔ معنادار — ترجمه‌اش نکن، جایگاهش را یاد بگیر.
- خط منبع: `s-first-meeting-01-l9` · کارت FSRS: `chrk-fm01-yoroshiku`

### `chrk-anokata-donata` — あのかたは どなたですか［あのかたは どなたですか］
- کارکرد: «آن [آقا/خانم] کیست؟» — پرسش مؤدبانه دربارهٔ شخص سوم
- رسمیت: مؤدب · پاسخ متقابل: [نام]さん + هویت — مثل خط ۸: アリさんです

- خط منبع: `s-first-meeting-01-l7` · کارت FSRS: `chrk-fm01-anokata-donata`

### `chrk-hai` — はい［はい］
- کارکرد: «بله» — تأیید مؤدب
- رسمیت: مؤدب · پاسخ متقابل: ادامهٔ جملهٔ تأییدی
- نکتهٔ تعارف: با آهنگ پایین گفته می‌شود؛ کشیدنش به «هـایِ» تعجبی معنای دفاعی می‌دهد.
- خط منبع: `s-first-meeting-01-l6` · کارت FSRS: `chrk-fm01-hai`

### `chrk-iie` — いいえ［いいえ］
- کارکرد: «نه» — ردّ مؤدبانهٔ فرضِ غلط
- رسمیت: مؤدب · پاسخ متقابل: اصلاح اطلاعات + جملهٔ درست: かんこくじんです
- نکتهٔ تعارف: ردِ اطلاعات است نه شخص — بعدش حتماً جملهٔ درست را بگو (مثل خط ۱۰).
- خط منبع: `s-first-meeting-01-l10` · کارت FSRS: `chrk-fm01-iie`

### `chrk-soodesuka` — そうですか［そうですか］
- کارکرد: «آه، می‌فهمم» — واکنش به اطلاعات نو
- رسمیت: خنثی · پاسخ متقابل: ادامهٔ گفت‌وگو
- نکتهٔ تعارف: با آهنگ نزولی = «جالب بود»؛ そうですね (توافق) در این فصل نیست — با هم قاطی نکن.
- خط منبع: `s-first-meeting-01-l11` · کارت FSRS: `chrk-fm01-soodesuka`

### `chrk-wakarimashita` — わかりました［わかりました］
- کارکرد: «فهمیدم / باشه» — دریافت اطلاعات
- رسمیت: مؤدب-خنثی · پاسخ متقابل: ادامهٔ گفت‌وگو یا شروع موضوع تازه

- خط منبع: `s-first-meeting-01-l11` · کارت FSRS: `chrk-fm01-wakarimashita`


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/kanji.md ==== -->

---
schemaVersion: 1
doc: reference-kanji
chapter: first-meeting-01
---

# مرجع کانجی فصل (۲ کانجی اختصاصی — از مرجع N5)

### `kj-4eba` — undefined
- معنی: انسان، شخص
- خوانش‌ها: {"kanjiId":"kj-4eba","literal":"人","ucs":"4eba","on":["ジン","ニン"],"kun":["ひと","-り","-と"],"meaningsEn":["person"],"meaningFa":"انسان، شخص","strokeCount":2,"grade":1,"freq":5}
- ضربه‌ها: undefined
- واژه‌های لنگر: `voc-nihonjin` · `voc-chuugokujin` · `voc-iranjin` · `voc-kankokujin`
- ایستگاه تدریس: `stn-fm01-23-kanji`
- یادداشت کارت: —

### `kj-56fd` — undefined
- معنی: کشور
- خوانش‌ها: {"kanjiId":"kj-56fd","literal":"国","ucs":"56fd","on":["コク"],"kun":["くに"],"meaningsEn":["country"],"meaningFa":"کشور","strokeCount":8,"grade":2,"freq":3}
- ضربه‌ها: undefined
- واژه‌های لنگر: `voc-chuugokujin` · `voc-kankokujin`
- ایستگاه تدریس: `stn-fm01-23-kanji`
- یادداشت کارت: —

> بقیهٔ کانجی‌های واژه‌های این فصل (日/本/中/大/学/先/生/来) فقط ۱ واژهٔ لنگر دارند → طبق قاعدهٔ ≥۲ لنگر، تدریس اختصاصی ندارند و کانجیِ آن‌ها فقط با Furigana روی کارت واژه دیده می‌شود.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/dialogue.md ==== -->

---
schemaVersion: 1
doc: reference-dialogue
chapter: first-meeting-01
scene: "کافه‌ای کوچک نزدیک دانشگاه در توکیو، بعدازظهر — میکی دوستش سورا را برای اولین بار به کافهٔ یامادا می‌آورد؛ کیم، همکلاسی کره‌ای سورا، به میز کناری می‌رود و کنار پنجره علی — استاد ایرانی — کتاب ژاپنی می‌خواند"
---

# مکالمهٔ لنگر — 13 خط (first-meeting-01)

> مواجههٔ اول «تدریس» نیست؛ هر مطلب فقط در ایستگاه آموزشی خودش تدریس می‌شود (`teaches` هر خط در `knowledge-map.md` ثبت شده).

### s-first-meeting-01-l1 — میکی
- **ژاپنی:** こんにちは、やまださん
- **تایپ‌ها:** こんにちは[こんにちは] 、[、] やまださん[やまださん]
- **فارسی:** سلام آقای یامادا.
- تدریس: `chrk-konnichiwa`
- صوت: 🎧

### s-first-meeting-01-l2 — یامادا
- **ژاپنی:** こんにちは、ミキさん
- **تایپ‌ها:** こんにちは[こんにちは] 、[、] ミキさん[みきさん]
- **فارسی:** سلام خانم میکی.
- تدریس: —
- صوت: 🎧

### s-first-meeting-01-l3 — یامادا
- **ژاپنی:** はじめまして、やまだです。わたしはにほんじんです。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] やまだ[やまだ] です[です] 。[。] わたし[わたし] は[は] にほんじん[にほんじん] です[です] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی‌تان خوشبختم؛ یامادا هستم. ژاپنی‌ام. یوروشیکو اونِگای‌شیماس.
- تدریس: `chrk-hajimemashite` · `chrk-yoroshiku` · `voc-watashi` · `voc-nihonjin` · `gr-desu-identity`
- صوت: 🎧

### s-first-meeting-01-l4 — سورا
- **ژاپنی:** はじめまして、ソラです。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] ソラ[ソラ] です[です] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی‌تان خوشبختم؛ سورا هستم. یوروشیکو اونِگای‌شیماس.
- تدریس: `gr-desu-identity`
- صوت: 🎧

### s-first-meeting-01-l5 — یامادا
- **ژاپنی:** ソラさんですね。ちゅうごくじんですか。
- **تایپ‌ها:** ソラさん[ソラさん] です[です] ね[ね] 。[。] ちゅうごくじん[ちゅうごくじん] です[です] か[か] 。[。]
- **فارسی:** پس سورا هستید. چینی هستید؟
- تدریس: `gr-desu-qa` · `voc-chuugokujin`
- صوت: 🎧

### s-first-meeting-01-l6 — سورا
- **ژاپنی:** はい、わたしはちゅうごくじんです。
- **تایپ‌ها:** はい[はい] 、[、] わたし[わたし] は[は] ちゅうごくじん[ちゅうごくじん] です[です] 。[。]
- **فارسی:** بله، من چینی‌ام.
- تدریس: `gr-desu-identity` · `voc-chuugokujin`
- صوت: 🎧

### s-first-meeting-01-l7 — میکی
- **ژاپنی:** あのかたはどなたですか。
- **تایپ‌ها:** あのかた[あのかた] は[は] どなた[どなた] です[です] か[か] 。[。]
- **فارسی:** آن شخص کیست؟ (مؤدبانه)
- تدریس: `voc-anokata` · `chrk-anokata-donata` · `gr-desu-qa`
- صوت: 🎧

### s-first-meeting-01-l8 — یامادا
- **ژاپنی:** アリさんです。イランじんです。だいがくのせんせいです。
- **تایپ‌ها:** アリさん[アリさん] です[です] 。[。] イランじん[イランじん] です[です] 。[。] だいがく[だいがく] の[の] せんせい[せんせい] です[です] 。[。]
- **فارسی:** آقای علی است. ایرانی است. استاد دانشگاه است.
- تدریس: `voc-iranjin` · `voc-daigaku` · `voc-sensee` · `gr-desu-identity`
- صوت: 🎧

### s-first-meeting-01-l9 — یامادا
- **ژاپنی:** キムさんもちゅうごくじんですか。
- **تایپ‌ها:** キムさん[キムさん] も[も] ちゅうごくじん[ちゅうごくじん] です[です] か[か] 。[。]
- **فارسی:** خانم کیم هم چینی است؟
- تدریس: `gr-mo`
- صوت: 🎧

### s-first-meeting-01-l10 — سورا
- **ژاپنی:** いいえ、キムさんはちゅうごくじんではありません。かんこくじんです。
- **تایپ‌ها:** いいえ[いいえ] 、[、] キムさん[キムさん] は[は] ちゅうごくじん[ちゅうごくじん] では[では] ありません[ありません] 。[。] かんこくじん[かんこくじん] です[です] 。[。]
- **فارسی:** نه، خانم کیم چینی نیست. کره‌ای است.
- تدریس: `gr-dewa-arimasen` · `voc-kankokujin` · `chrk-iie`
- صوت: 🎧

### s-first-meeting-01-l11 — یامادا
- **ژاپنی:** そうですか。わかりました。
- **تایپ‌ها:** そうですか[そうですか] 。[。] わかりました[わかりました] 。[。]
- **فارسی:** اه، می‌فهمم. فهمیدم.
- تدریس: `chrk-soodesuka` · `chrk-wakarimashita`
- صوت: 🎧

### s-first-meeting-01-l12 — کیم
- **ژاپنی:** はじめまして、キムです。かんこくからきました。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] キム[キム] です[です] 。[。] かんこく[かんこく] から[から] きました[きました] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی‌تان خوشبختم؛ کیم هستم. از کره آمده‌ام. یوروشیکو اونِگای‌شیماس.
- تدریس: `gr-kara-kimashita` · `voc-kara` · `voc-kimashita`
- صوت: 🎧

### s-first-meeting-01-l13 — سورا + یامادا
- **ژاپنی:** よろしくおねがいします
- **تایپ‌ها:** よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** یوروشیکو اونِگای‌شیماس. (یامادا و سورا با هم)
- تدریس: `chrk-yoroshiku`
- صوت: 🎧


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/audio.md ==== -->

---
schemaVersion: 1
doc: reference-audio
chapter: first-meeting-01
---

# مرجع صوت (صادقانه — صوت واقعیِ commit‌شده فقط این‌هاست)

## صوت مستقل واژه‌ها (11 از ۱۱ واژه)

| شناسه | متن spoken | واژه | واحد | صدا | اعتبارسنجی | مسیر |
| ----- | ---------- | ---- | ---- | --- | ---------- | ---- |
| `wa-fm01-watashi` | わたし | `voc-watashi` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-watashi.opus` |
| `wa-fm01-san` | さん | `voc-san` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-san.opus` |
| `wa-fm01-nihonjin` | にほんじん | `voc-nihonjin` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-nihonjin.opus` |
| `wa-fm01-chuugokujin` | ちゅうごくじん | `voc-chuugokujin` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-chuugokujin.opus` |
| `wa-fm01-daigaku` | だいがく | `voc-daigaku` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-daigaku.opus` |
| `wa-fm01-sensee` | せんせい | `voc-sensee` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-sensee.opus` |
| `wa-fm01-anokata` | あのかた | `voc-anokata` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-anokata.opus` |
| `wa-fm01-iranjin` | イランじん | `voc-iranjin` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-iranjin.opus` |
| `wa-fm01-kankokujin` | かんこくじん | `voc-kankokujin` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-kankokujin.opus` |
| `wa-fm01-kara` | から | `voc-kara` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-kara.opus` |
| `wa-fm01-kimashita` | きました | `voc-kimashita` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-kimashita.opus` |

## صوت خطوط مکالمه

| خط | متن | صدا | اعتبارسنجی |
| -- | --- | --- | ---------- |
| `s-first-meeting-01-l1` |  |  | ? |
| `s-first-meeting-01-l10` |  |  | ? |
| `s-first-meeting-01-l11` |  |  | ? |
| `s-first-meeting-01-l12` |  |  | ? |
| `s-first-meeting-01-l13` |  |  | ? |
| `s-first-meeting-01-l13-co` |  |  | ? |
| `s-first-meeting-01-l2` |  |  | ? |
| `s-first-meeting-01-l3` |  |  | ? |
| `s-first-meeting-01-l4` |  |  | ? |
| `s-first-meeting-01-l5` |  |  | ? |
| `s-first-meeting-01-l6` |  |  | ? |
| `s-first-meeting-01-l7` |  |  | ? |
| `s-first-meeting-01-l8` |  |  | ? |
| `s-first-meeting-01-l9` |  |  | ? |

## قواعد صدا برای مدل نویسنده

- صدای جمله یا خط مکالمه هرگز جای صوت مستقل واژه استفاده نمی‌شود (واحد صوت باید با واحد آموزش برابر باشد).
- `413` صوت hostword (جفت‌های کمینهٔ کانا) موجود است — شناسه‌ها: あう, あおい, あさ, あした, あつい, あなた, あの, あのかたは どなたですか。…
- خطوط بدون صوتِ واقعی: فقط با Placeholder صادقانه گزارش شوند. تولید صوت روی VPS/Production ممنوع؛ فایل نهایی فقط از Runner خارجی و وارد مخزن.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/knowledge-map.md ==== -->

---
schemaVersion: 1
doc: reference-knowledge-map
chapter: first-meeting-01
registryDigest: ce276228
---

# نقشهٔ دانش هر ایستگاه — «چه چیزی در کجا تدریس می‌شود»

> قاعدهٔ طلایی: هیچ سؤال/گزینه/Hint/Feedback/توضیحی نباید دانشی را پیش‌فرض بگیرد که تا آن نقطه تدریس نشده. مدخل‌ها شامل زنجیرهٔ پیش‌نیاز فصل (`kana-foundation-01`) هم می‌شوند.

### 1. `stn-fm01-01-anchor` (anchor)
- تا قبل این ایستگاه: 288 مدخل دانش
- در این ایستگاه تدریس می‌شود: `greet-first-meeting`
- مجموع تا پایان ایستگاه: 289 مدخل

### 2. `stn-fm01-02-vocab` (vocab)
- تا قبل این ایستگاه: 289 مدخل دانش
- در این ایستگاه تدریس می‌شود: `identity-vocab-core` · `voc-anokata` · `voc-chuugokujin` · `voc-daigaku` · `voc-iranjin` · `voc-nihonjin` · `voc-san` · `voc-sensee` · `voc-watashi`
- مجموع تا پایان ایستگاه: 297 مدخل

### 3. `stn-fm01-03-grammar-desu` (grammar)
- تا قبل این ایستگاه: 298 مدخل دانش
- در این ایستگاه تدریس می‌شود: `gr-desu-identity` · `identity-statement`
- مجموع تا پایان ایستگاه: 290 مدخل

### 4. `stn-fm01-04-structure` (structure)
- تا قبل این ایستگاه: 300 مدخل دانش
- در این ایستگاه تدریس می‌شود: `sov-bridge-persian`
- مجموع تا پایان ایستگاه: 289 مدخل

### 5. `stn-fm01-05-grammar-qa` (grammar)
- تا قبل این ایستگاه: 301 مدخل دانش
- در این ایستگاه تدریس می‌شود: `chrk-hai` · `gr-desu-qa` · `identity-question` · `listen-final-intonation`
- مجموع تا پایان ایستگاه: 292 مدخل

### 6. `stn-fm01-06-expression` (expression)
- تا قبل این ایستگاه: 305 مدخل دانش
- در این ایستگاه تدریس می‌شود: `chrk-anokata-donata` · `chrk-hajimemashite` · `chrk-konnichiwa` · `chrk-yoroshiku`
- مجموع تا پایان ایستگاه: 292 مدخل

### 7. `stn-fm01-07-listen` (listen)
- تا قبل این ایستگاه: 309 مدخل دانش
- در این ایستگاه تدریس می‌شود: `listen-vowel-length`
- مجموع تا پایان ایستگاه: 289 مدخل

### 8. `stn-fm01-08-practice` (practice)
- تا قبل این ایستگاه: 310 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 288 مدخل

### 9. `stn-fm01-09-integrate` (integrate)
- تا قبل این ایستگاه: 310 مدخل دانش
- در این ایستگاه تدریس می‌شود: `self-intro-production`
- مجموع تا پایان ایستگاه: 289 مدخل

### 10. `stn-fm01-10-reconnect` (anchor)
- تا قبل این ایستگاه: 311 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 288 مدخل

### 11. `stn-fm01-11-vocab2` (vocab)
- تا قبل این ایستگاه: 311 مدخل دانش
- در این ایستگاه تدریس می‌شود: `voc-kankokujin` · `voc-kara` · `voc-kimashita`
- مجموع تا پایان ایستگاه: 291 مدخل

### 12. `stn-fm01-12-grammar-mo` (grammar)
- تا قبل این ایستگاه: 314 مدخل دانش
- در این ایستگاه تدریس می‌شود: `gr-mo`
- مجموع تا پایان ایستگاه: 289 مدخل

### 13. `stn-fm01-13-grammar-dewa` (grammar)
- تا قبل این ایستگاه: 315 مدخل دانش
- در این ایستگاه تدریس می‌شود: `gr-dewa-arimasen`
- مجموع تا پایان ایستگاه: 289 مدخل

### 14. `stn-fm01-14-expression` (expression)
- تا قبل این ایستگاه: 316 مدخل دانش
- در این ایستگاه تدریس می‌شود: `chrk-iie` · `chrk-soodesuka` · `chrk-wakarimashita` · `react-new-info`
- مجموع تا پایان ایستگاه: 292 مدخل

### 15. `stn-fm01-15-listen` (listen)
- تا قبل این ایستگاه: 320 مدخل دانش
- در این ایستگاه تدریس می‌شود: `listen-nasal-mora`
- مجموع تا پایان ایستگاه: 289 مدخل

### 16. `stn-fm01-16-grammar-kara` (grammar)
- تا قبل این ایستگاه: 321 مدخل دانش
- در این ایستگاه تدریس می‌شود: `gr-kara-kimashita` · `origin-statement`
- مجموع تا پایان ایستگاه: 290 مدخل

### 17. `stn-fm01-17-practice` (practice)
- تا قبل این ایستگاه: 323 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 288 مدخل

### 18. `stn-fm01-18-integrate` (integrate)
- تا قبل این ایستگاه: 323 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 288 مدخل

### 19. `stn-fm01-opt-countries` (deepdive)
- تا قبل این ایستگاه: 323 مدخل دانش
- در این ایستگاه تدریس می‌شود: `country-pattern`
- مجموع تا پایان ایستگاه: 289 مدخل

### 20. `stn-fm01-opt-review-desu` (review)
- تا قبل این ایستگاه: 324 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 288 مدخل

### 21. `stn-fm01-opt-jobs` (deepdive)
- تا قبل این ایستگاه: 324 مدخل دانش
- در این ایستگاه تدریس می‌شود: `jobs-recognition`
- مجموع تا پایان ایستگاه: 289 مدخل

### 22. `stn-fm01-opt-drill` (review)
- تا قبل این ایستگاه: 325 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 288 مدخل

### 23. `stn-fm01-23-kanji` (kanji)
- تا قبل این ایستگاه: 325 مدخل دانش
- در این ایستگاه تدریس می‌شود: `OBJ-FM01-KANJI-JIN-KUNI` · `kanji-jin-in-nationalities` · `kanji-kuni-in-countries` · `kj-4eba` · `kj-56fd`
- مجموع تا پایان ایستگاه: 293 مدخل

> فهرست کامل شناسه‌های دانشِ هر ایستگاه (ماشین‌خوان) در `ops/content-studio/ch02/export/chapter-snapshot.json` → `registry.perStationKnowledge`.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/mastery-bank.md ==== -->

---
schemaVersion: 1
doc: reference-mastery-bank
chapter: first-meeting-01
---

# بانک تسلط فصل — دروازهٔ فهم (M1..M5) — محافظت‌شده در ساختار، بازنویسی‌پذیر در محتوا

> این ۱۲ سؤال بانک دروازهٔ فصل‌اند (صفحهٔ سنجش پایانی — هرگز ایستگاه گام نیستند، DD-048). وزن‌ها و نقشهٔ ضعف محافظت‌شده‌اند؛ متن/گزینه/بازخورد قابل بازطراحی با همان قواعد بسته.

- وزن سنجه‌ها: {"M1":0.3,"M2":0.2,"M3":0.2,"M4":0.2,"M5":0.1}
- نقشهٔ بازگشت ضعف: {"M1":["stn-fm01-10-reconnect","stn-fm01-12-grammar-mo"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## سنجهٔ M1 — 3 سؤال

### سؤال `ex-fm01-gate-m1-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m1-1
op: keep
id: ex-fm01-gate-m1-1
type: meaning-select
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: در خط ۹، も چه کاری می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کیم را به همان گروهِ سورا اضافه می‌کند
  - id: b
    label: پرسش را مؤدبانه می‌کند
  - id: c
    label: جمله را منفی می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: آن کار か است.
  c: آن کار ではありません است.
feedback:
  f1Fa: も = هم/نیز.
  f2HintFa: «کیم هم چینی است؟»
  f3ExplainFa: キムさんも = کیم هم.
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m1-2` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲
```yaml ex:ex-fm01-gate-m1-2
op: keep
id: ex-fm01-gate-m1-2
type: dialogue-order
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - chrk-hajimemashite
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: رویدادهای مکالمه را به ترتیب بچین
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: e1
    ja: سلام و احوال‌پرسی
  - id: e2
    ja: معرفی خود (نام و ملیت)
  - id: e3
    ja: پرسش دربارهٔ شخص سوم
  - id: e4
    ja: اصلاح فرض غلط دربارهٔ کیم
  - id: e5
    ja: ورود و معرفی کیم
correctOrder:
  - e1
  - e2
  - e3
  - e4
  - e5
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: 'مسیر داستان: سلام → معرفی → پرسش → اصلاح → ورود کیم.'
  f2HintFa: از سلامِ آغاز تا ورودِ کیمِ تازه‌وارد.
  f3ExplainFa: رویدادها به همین ترتیب رخ می‌دهند و مکالمه با معرفیِ کیم بسته می‌شود.
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m1-3` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m1-3
op: keep
id: ex-fm01-gate-m1-3
type: meaning-select
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: چرا گفت‌وگو با تعارف دوطرفه (よろしく) تمام شد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چون معرفی ناقص ماند
  - id: b
    label: آیین ژاپنی پایان آشنایی است
  - id: c
    label: چون کسی عصبانی شد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: همه کامل معرفی شدند.
  c: هیچ تنش‌ای نیست!
feedback:
  f1Fa: よろしく おねがいします فرمول بستن آشنایی است.
  f2HintFa: هر دو طرف با هم می‌گویند.
  f3ExplainFa: پایان آیین معرفی = تعارف دوطرفه.
assessmentRole: mastery_M1
referenceBlockId: null
```

## سنجهٔ M2 — 2 سؤال

### سؤال `ex-fm01-gate-m2-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m2-1
op: keep
id: ex-fm01-gate-m2-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: در جملهٔ ミキさんは だいがくの せんせいです، واژهٔ だいがく یعنی چه؟
promptJa: ミキさんは だいがくの せんせいです
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کلاس
  - id: b
    label: کتاب
  - id: c
    label: دانشگاه
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: کلاس = クラス.
  b: کتاب = ほん.
feedback:
  f1Fa: 'واژهٔ مرکب است: だい (بزرگ) + がく (علم/مکتب) — جای بزرگِ علم و تحصیل.'
  f2HintFa: 'の دو واژه را به هم می‌چسباند: استادِ آن جای بزرگِ درس.'
  f3ExplainFa: だいがく = دانشگاه.
assessmentRole: mastery_M2
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m2-2` — audio-meaning (شنیدن → معنی) · d۲
```yaml ex:ex-fm01-gate-m2-2
op: keep
id: ex-fm01-gate-m2-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: 'گوش بده: کیم چه ملیتی است؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: کره‌ای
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
  b: چینی = ちゅうごくじん — همان فرضِ یامادا بود که رد شد.
  c: ژاپنی = にほんじん — خودِ یامادا ژاپنی است، نه کیم.
feedback:
  f1Fa: 'ملیتِ کیم: かんこくじんです.'
  f2HintFa: سورا فرض یامادا را اصلاح می‌کند.
  f3ExplainFa: کیم کره‌ای است.
assessmentRole: mastery_M2
referenceBlockId: null
```

## سنجهٔ M3 — 3 سؤال

### سؤال `ex-fm01-gate-m3-1` — cloze (جای‌خالی الگو) · d۲
```yaml ex:ex-fm01-gate-m3-1
op: keep
id: ex-fm01-gate-m3-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: در خط ۵، ね چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: پرسش می‌سازد
  - id: b
    label: «هم» می‌دهد
  - id: c
    label: شنیده‌شده را تأیید می‌کند
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پرسش‌سازی کارِ か است.
  b: «هم» دادن کارِ も است.
feedback:
  f1Fa: ね = تأیید شنیده‌ها.
  f2HintFa: «پس سورا هستید…»
  f3ExplainFa: 'جملهٔ تأیید: ソラさんですね = پس سورا هستید.'
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m3-2` — cloze (جای‌خالی الگو) · d۲
```yaml ex:ex-fm01-gate-m3-2
op: keep
id: ex-fm01-gate-m3-2
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: 'جای خالی: わたしは がくせい___。(دانشجو نیستم)'
promptJa: わたしは がくせい___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: では ありません
  - id: c
    label: ですか
correctOptionId: b
clozeTokens:
  - わたしは
  - がくせい
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: مثبت شد — «نیستم» نفی می‌خواهد.
  c: جمله را پرسشی کردی — این‌جا خبرِ منفی لازم است.
feedback:
  f1Fa: نفی مؤدبانه.
  f2HintFa: 'ترجمهٔ فارسی «نیستم» می‌گوید: نفی لازم است.'
  f3ExplainFa: がくせいでは ありません = دانشجو نیستم.
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m3-3` — word-order (چیدن قطعه‌ها به ترتیب) · d۲
```yaml ex:ex-fm01-gate-m3-3
op: keep
id: ex-fm01-gate-m3-3
type: word-order
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: 'بچین: «از کره آمدم»'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: go1
    ja: かんこくから
  - id: go2
    ja: きました
correctOrder:
  - go1
  - go2
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: خاستگاه + から + فعل.
  f2HintFa: مکان اول می‌نشیند؛ فعلِ گذشته آخر.
  f3ExplainFa: かんこくから きました.
assessmentRole: mastery_M3
referenceBlockId: null
```

## سنجهٔ M4 — 2 سؤال

### سؤال `ex-fm01-gate-m4-1` — gist-select (جست مکالمه) · d۲
```yaml ex:ex-fm01-gate-m4-1
op: keep
id: ex-fm01-gate-m4-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-desu-qa
  - voc-anokata
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: 'گوش بده (خط ۷، بدون متن): دربارهٔ چه کسی پرسید؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: خودِ گوینده
  - id: b
    label: شخص سومی که کنار پنجره است
  - id: c
    label: صاحب کافه
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: あのかた شخصِ سوم را می‌گوید — گوینده از خودش نمی‌پرسد.
  c: گوینده خودش صاحب کافه است — این پرسش دربارهٔ شخصِ سوم بود.
feedback:
  f1Fa: あのかた = شخص سوم.
  f2HintFa: پرسش دربارهٔ حاضرِ گفت‌وگو نیست.
  f3ExplainFa: دربارهٔ علی پرسید.
assessmentRole: mastery_M4
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m4-2` — listen-who-asked (شنیداری خالص: چه/از چه کسی پرسید) · d۳
```yaml ex:ex-fm01-gate-m4-2
op: keep
id: ex-fm01-gate-m4-2
type: listen-who-asked
targetSkill: listening
targetConcept: listen-vowel-length
assessesConcepts:
  - gr-mo
  - voc-kankokujin
lineRef: s-first-meeting-01-l9
difficulty: 3
promptFa: 'گوش بده (خط ۹): چه پرسشی پرسیده شد؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: آیا کیم معلم است؟
  - id: b
    label: کیم از کجا آمد؟
  - id: c
    label: آیا کیم هم چینی است؟
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پرسش دربارهٔ شغل نبود — شغلِ علی مطرح شد، نه کیم.
  b: خاستگاهِ کیم را خودِ کیم در معرفی‌اش می‌گوید — این پرسش با も دربارهٔ هم‌گروهی با سورا بود.
feedback:
  f1Fa: پرسش دربارهٔ ملیتِ کیم با も.
  f2HintFa: キムさんも…
  f3ExplainFa: キムさんも ちゅうごくじんですか.
assessmentRole: mastery_M4
referenceBlockId: null
```

## سنجهٔ M5 — 2 سؤال

### سؤال `ex-fm01-gate-m5-1` — speaker-identify (چه کسی گفت (صوت)) · d۲
```yaml ex:ex-fm01-gate-m5-1
op: keep
id: ex-fm01-gate-m5-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: چه کسی با いいえ شروع کرد و چرا؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l10
options:
  - id: a
    label: سورا — فرض غلط را مؤدبانه رد کرد
  - id: b
    label: یامادا — از خبر ناراحت شد
  - id: c
    label: کیم — خودش را معرفی کرد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ناراحتی در کار نیست — اصلاح اطلاعات است.
  c: گویندهٔ این رد سوراست — کیم فقط موضوعِ جمله است.
feedback:
  f1Fa: いいえ ردِّ اطلاعاتِ غلط است، نه شخص.
  f2HintFa: 'صدا همین‌جا قابل پخش است: لحن آرام است — いいえ یعنی «نه»، ردّ مؤدبانهٔ فرض؛ نه خشم و نه معرفی.'
  f3ExplainFa: 'سورا: いいえ、キムさんは ちゅうごくじんでは ありません。'
assessmentRole: mastery_M5
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m5-2` — response-select (پاسخ موقعیتی) · d۲
```yaml ex:ex-fm01-gate-m5-2
op: keep
id: ex-fm01-gate-m5-2
type: response-select
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: یامادا اطلاعات تازه‌ای دربارهٔ کیم گرفت — واکنش او چه بود؟ (خط ۱۱)
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして。キムです。
  - id: b
    label: そうですか。わかりました。
  - id: c
    label: わたしは にほんじんです。
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این معرفیِ خودِ کیم است — واکنشِ یامادا نیست.
  c: این معرفیِ خودِ یامادا در آغاز مکالمه بود — واکنش به خبرِ کیم این نیست.
feedback:
  f1Fa: واکنش = دریافت اطلاعات.
  f2HintFa: دو جملهٔ پشت‌سرهم.
  f3ExplainFa: そうですか。わかりました。
assessmentRole: mastery_M5
referenceBlockId: null
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-01-anchor.md ==== -->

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
titleFa: اولین برخورد — کل مکالمه
objectiveFa: کل مکالمهٔ ۱۳ خطی را فقط با گوش بشنو (بدون زیرنویس) و حس «شکاف دانستن» را تجربه کن
knowledge:
  taughtHere:
    - greet-first-meeting
  cumulativeBeforeCount: 288
  cumulativeCount: 289
---

# ایستگاه ۱ — اولین برخورد — کل مکالمه

- نوع: `anchor` · هسته: بله · زمان: ~۷′
- هدف: کل مکالمهٔ ۱۳ خطی را فقط با گوش بشنو (بدون زیرنویس) و حس «شکاف دانستن» را تجربه کن
- پیش‌نیازها (محافظت‌شده): —
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l2` · `s-first-meeting-01-l3` · `s-first-meeting-01-l4` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: `greet-first-meeting`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a1-scene` — scene (کارت صحنه)
```yaml blk:blk-a1-scene
kind: scene
id: blk-a1-scene
titleFa: کافه، بعدازظهر
bodyFa: 'مکالمهٔ این فصل را فعلاً لازم نیست بفهمی — کاملاً طبیعی است که هیچ‌چیزش را نمی‌فهمی؛ تا پایان این فصل همهٔ آن را می‌آموزی. حالا فقط گوش کن: میکی دوستش سورا را برای اولین بار به کافهٔ یامادا می‌آورد. کنار پنجره، علی — استاد ایرانی — کتاب ژاپنی می‌خواند. سلام، معرفی، پرسش… و کمی بعد یک مهمان تازه وارد می‌شود.'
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
promptFa: کل مکالمه را دیدی — این داستان کجا می‌گذرد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: در یک کافه
  - id: b
    label: در کلاس درس
  - id: c
    label: در کتابخانه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کلاس درس نیست — میکی و یامادا در کافه با هم سلام و احوال‌پرسی می‌کنند.
  c: کتابخانه نیست — داستان در کافهٔ یامادا می‌گذرد.
feedback:
  f1Fa: در ابتدای مکالمه، میکی وارد کافهٔ یامادا می‌شود.
  f2HintFa: سلام آقای یامادا — صاحب کافه.
  f3ExplainFa: 'محیطِ داستان: کافه‌ای کوچک نزدیک دانشگاه در توکیو.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): سلام آقای یامادا — صاحب کافه.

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
promptFa: در مکالمه‌ای که دیدی، سورا اهل کجاست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چین
  - id: b
    label: کره
  - id: c
    label: ژاپن
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کره خاستگاه کیم است، نه سورا — این دو را جا نگیر.
  c: سورا ژاپنی نیست — او مهمان تازهٔ کافه است.
feedback:
  f1Fa: سورا در ابتدای مکالمه خودش را معرفی می‌کند — ملیتش بخشی از همان معرفی است.
  f2HintFa: 'فرمول مکالمه: نام + ملیت.'
  f3ExplainFa: 'سورا در همان ابتدا می‌گوید: «من چینی‌ام».'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): فرمول مکالمه: نام + ملیت.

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
promptFa: در پایان این نیمهٔ مکالمه چه اتفاقی افتاد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مهمان تازه‌ای وارد شد و خودش را معرفی کرد
  - id: b
    label: کافه تعطیل شد و همه رفتند
  - id: c
    label: یامادا از میکی معذرت‌خواهی کرد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: تعطیلی در کار نیست — مکالمه با ورود کیم گرم‌تر می‌شود.
  c: معذرت‌خواهی نمی‌بینی — یک آشنایی تازه شروع می‌شود.
feedback:
  f1Fa: یک صدای تازه در پایان بود.
  f2HintFa: آداب آشنایی — مثل شروع مکالمه.
  f3ExplainFa: کیم وارد کافه شد و خودش را معرفی کرد — نیمهٔ دوم فصل دربارهٔ اوست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): آداب آشنایی — مثل شروع مکالمه.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-02-vocab.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-02-vocab
  type: vocab
  order: 2
  core: true
  prerequisites:
    - stn-fm01-01-anchor
  lineRefs:
    - s-first-meeting-01-l1
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l6
    - s-first-meeting-01-l7
    - s-first-meeting-01-l8
  objectiveCode: identity-vocab-core
  teachesConcepts: null
  estMinutes: 9
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-watashi
    - s-fm01-watashi
    - w-fm01-san
    - s-fm01-san
    - w-fm01-nihonjin
    - s-fm01-nihonjin
    - w-fm01-chuugokujin
    - s-fm01-chuugokujin
    - w-fm01-daigaku
    - s-fm01-daigaku
    - w-fm01-sensee
    - s-fm01-sensee
    - w-fm01-anokata
    - s-fm01-anokata
    - w-fm01-iranjin
    - s-fm01-iranjin
titleFa: واژه‌های هویت
objectiveFa: '۸ واژهٔ هویت را با صدا بشناس: من، پسوند さん، سه ملیت، دانشگاه، استاد، آن شخص'
knowledge:
  taughtHere:
    - identity-vocab-core
    - voc-anokata
    - voc-chuugokujin
    - voc-daigaku
    - voc-iranjin
    - voc-nihonjin
    - voc-san
    - voc-sensee
    - voc-watashi
  cumulativeBeforeCount: 289
  cumulativeCount: 297
---

# ایستگاه ۲ — واژه‌های هویت

- نوع: `vocab` · هسته: بله · زمان: ~۹′
- هدف: ۸ واژهٔ هویت را با صدا بشناس: من، پسوند さん، سه ملیت، دانشگاه، استاد، آن شخص
- پیش‌نیازها (محافظت‌شده): `stn-fm01-01-anchor`
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `identity-vocab-core` · `voc-anokata` · `voc-chuugokujin` · `voc-daigaku` · `voc-iranjin` · `voc-nihonjin` · `voc-san` · `voc-sensee` · `voc-watashi`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-v1-card-watashi` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-watashi
kind: vocab-card
id: blk-v1-card-watashi
wordId: voc-watashi
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 2 · `blk-v1-card-san` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-san
kind: vocab-card
id: blk-v1-card-san
wordId: voc-san
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 3 · `blk-v1-card-nihonjin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-nihonjin
kind: vocab-card
id: blk-v1-card-nihonjin
wordId: voc-nihonjin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-v1-ret-1` — exercise (تمرین)
```yaml blk:blk-v1-ret-1
kind: exercise
id: blk-v1-ret-1
exerciseIds:
  - ex-fm01-v1-p1-aud-1
  - ex-fm01-v1-p1-aud-2
```

### سؤال `ex-fm01-v1-p1-aud-1` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v1-p1-aud-1
op: keep
id: ex-fm01-v1-p1-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-watashi
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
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
    label: آن شخص
  - id: c
    label: من
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شما / تو» مخاطب را خطاب می‌کند — واژهٔ شنیده‌شده دربارهٔ خودِ گوینده است.
  b: «آن شخص» یعنی あのかた — شخصِ سوم؛ این واژه اول شخص است.
feedback:
  f1Fa: صدا همین‌جا قابل پخش است — واژهٔ شنیده‌شده دربارهٔ خودِ گوینده است.
  f2HintFa: واژه‌ای که گوینده با آن به خودش اشاره می‌کند.
  f3ExplainFa: わたし = من (ضمیر اول شخص).
assessmentRole: practice
referenceBlockId: blk-v1-card-watashi
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): واژه‌ای که گوینده با آن به خودش اشاره می‌کند.

### سؤال `ex-fm01-v1-p1-aud-2` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v1-p1-aud-2
op: keep
id: ex-fm01-v1-p1-aud-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-nihonjin
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — کدام ملیت را شنیدی؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-nihonjin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: ژاپنی
  - id: c
    label: کره‌ای
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん — واژهٔ شنیده‌شده با «نی» آغاز می‌شد، نه با «چی».
  c: کره‌ای = かんこくじん — «نی‌هون‌جین» را شنیدی، نه «کان‌کوکو».
feedback:
  f1Fa: ملیتِ گوینده را از صدا تشخیص بده — にほんじん و ちゅうごくじん را قاطی نکن.
  f2HintFa: 'نی‌هون‌جین — موراها را کامل بشنو: نی+هون+جین.'
  f3ExplainFa: にほんじん = ژاپنی (اهل ژاپن).
assessmentRole: practice
referenceBlockId: blk-v1-card-nihonjin
```
- هدف: `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): نی‌هون‌جین — موراها را کامل بشنو: نی+هون+جین.

## بلوک 5 · `blk-v1-card-chuugokujin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-chuugokujin
kind: vocab-card
id: blk-v1-card-chuugokujin
wordId: voc-chuugokujin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 6 · `blk-v1-card-daigaku` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-daigaku
kind: vocab-card
id: blk-v1-card-daigaku
wordId: voc-daigaku
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 7 · `blk-v1-card-sensee` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-sensee
kind: vocab-card
id: blk-v1-card-sensee
wordId: voc-sensee
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 8 · `blk-v1-ret-2` — exercise (تمرین)
```yaml blk:blk-v1-ret-2
kind: exercise
id: blk-v1-ret-2
exerciseIds:
  - ex-fm01-v1-p2-txt-1
  - ex-fm01-v1-p2-aud-1
```

### سؤال `ex-fm01-v1-p2-txt-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-v1-p2-txt-1
op: keep
id: ex-fm01-v1-p2-txt-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: この言葉（ことば）は何（なに）？ — だいがく
promptJa: だいがく
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دانشگاه
  - id: b
    label: مدرسه
  - id: c
    label: معلم
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: مدرسه = がっこう — در این فصل نیست؛ جفت اشتباه‌پذیر آینده.
  c: معلم = せんせい — ربط کار/مکان را قاطی نکن.
feedback:
  f1Fa: این واژه محلِ کارِ علیِ استاد است؛ «د» با صدا، «گ» هم.
  f2HintFa: محل کارِ علیِ استاد — だいがくの せんせい.
  f3ExplainFa: 'だいがく = دانشگاه (الگو: だい=بزرگ + がく=مکتب/علم).'
assessmentRole: practice
referenceBlockId: blk-v1-card-daigaku
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): محل کارِ علیِ استاد — だいがくの せんせい.

### سؤال `ex-fm01-v1-p2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-v1-p2-aud-1
op: keep
id: ex-fm01-v1-p2-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام ملیت؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: ژاپنی
  - id: b
    label: ایرانی
  - id: c
    label: چینی
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ژاپنی = にほんじん — «چیووگوکوجین» را شنیدی، نه «نی‌هونجین».
  b: ایرانی = イランじん — «چیووگوکوجین» را شنیدی، نه «ایران‌جین».
feedback:
  f1Fa: به ملیتی که در واژهٔ شنیده‌شده آمده گوش کن — کانای «چ» کشیده را با «جو» قاطی نکن.
  f2HintFa: 'دقت کن: در چیووگوکو فقط واکهٔ «چیوو» کشیده است — ごく کوتاه می‌آید.'
  f3ExplainFa: ちゅうごくじん = چینی (اهل چین).
assessmentRole: practice
referenceBlockId: blk-v1-card-chuugokujin
```
- هدف: `voc-chuugokujin`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): دقت کن: در چیووگوکو فقط واکهٔ «چیوو» کشیده است — ごく کوتاه می‌آید.

## بلوک 9 · `blk-v1-card-anokata` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-anokata
kind: vocab-card
id: blk-v1-card-anokata
wordId: voc-anokata
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 10 · `blk-v1-card-iranjin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v1-card-iranjin
kind: vocab-card
id: blk-v1-card-iranjin
wordId: voc-iranjin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 11 · `blk-v1-ret-3` — exercise (تمرین)
```yaml blk:blk-v1-ret-3
kind: exercise
id: blk-v1-ret-3
exerciseIds:
  - ex-fm01-v1-p3-match-1
```

### سؤال `ex-fm01-v1-p3-match-1` — match-in-line (کدام واژه در این خط است) · d۱ · practice
```yaml ex:ex-fm01-v1-p3-match-1
op: keep
id: ex-fm01-v1-p3-match-1
type: match-in-line
targetSkill: vocab
targetConcept: voc-iranjin
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: کدام واژه در خط ۸ آمده است؟
promptJa: イランじん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かんこくじん
  - id: b
    label: ちゅうごくじん
  - id: c
    label: イランじん
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: かんこくじん = کره‌ای — واژهٔ نیمهٔ دوم مکالمه است.
  b: ちゅうごくじん = چینی — مالِ سورا در نیمهٔ اول مکالمه.
feedback:
  f1Fa: دربارهٔ علی می‌پرسد، نه میکی یا یامادا — واژهٔ ملیتِ علی را انتخاب کن.
  f2HintFa: یامادا سه جمله دربارهٔ علی می‌گوید؛ ملیت او کدام است؟
  f3ExplainFa: アリさん です。イランじん です。だいがくの せんせい です。
assessmentRole: practice
referenceBlockId: blk-v1-card-iranjin
```
- هدف: `voc-iranjin`
- صوت: —
- Hint (F2): یامادا سه جمله دربارهٔ علی می‌گوید؛ ملیت او کدام است؟

## بلوک 12 · `blk-v1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v1-wrap
kind: wrap-up
id: blk-v1-wrap
titleFa: 'امروز: ۸ واژهٔ هویت'
itemsFa:
  - わたし · 〜さん · にほんじん · ちゅうごくじん · だいがく · せんせい · あのかた · イランじん
  - ۱۶ کارت مرور (متن + صدا) ثبت شد — صف مرور روزانه با موتور FSRS فعال می‌شود.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-03-grammar-desu.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-03-grammar-desu
  type: grammar
  order: 3
  core: true
  prerequisites:
    - stn-fm01-02-vocab
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l6
    - s-first-meeting-01-l8
  objectiveCode: identity-statement
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-desu-identity
titleFa: الگوی «X هست Y» — AはBです
objectiveFa: 'جملهٔ هویت را بفهم و بساز: わたしは にほんじんです'
knowledge:
  taughtHere:
    - gr-desu-identity
    - identity-statement
  cumulativeBeforeCount: 298
  cumulativeCount: 290
---

# ایستگاه ۳ — الگوی «X هست Y» — AはBです

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: جملهٔ هویت را بفهم و بساز: わたしは にほんじんです
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l6` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `gr-desu-identity` · `identity-statement`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g1-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g1-dialogue
kind: dialogue-player
id: blk-g1-dialogue
lineTeaching: true
focusLineRefs:
  - s-first-meeting-01-l3
  - s-first-meeting-01-l6
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g1-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g1-rule
kind: rule-card
id: blk-g1-rule
patternJa: AはBです
titleFa: گزارهٔ هویت
bodyFa: '«A هست B»: A (موضوع) + は (علامت موضوع) + B (هویت) + です (پایان مؤدبانه). は اینجا wa خوانده می‌شود.'
structureTable:
  dir: ltr
  headers:
    - A (موضوع)
    - は
    - B (هویت)
    - です
  rows:
    - - わたし
      - は
      - にほんじん
      - です
    - - ソラさん
      - は
      - ちゅうごくじん
      - です
    - - アリさん
      - は
      - だいがくの せんせい
      - です
persianBridgeFa: 'ترتیب فارسی و ژاپنی این‌جا یکی است: «من ژاپنی‌ام» — موضوع اول، «هستم» آخر.'
```

جدول ساختار (dir=ltr):

| A (موضوع) | は | B (هویت) | です |
| --- | --- | --- | --- |
| わたし | は | にほんじん | です |
| ソラさん | は | ちゅうごくじん | です |
| アリさん | は | だいがくの せんせい | です |


## بلوک 3 · `blk-g1-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g1-examples
kind: example-set
id: blk-g1-examples
examples:
  - id: g1-ex-1
    role: anchor
    ja: わたしは にほんじんです。
    reading: watashi wa nihonjin desu
    fa: من ژاپنی‌ام.
    whyFa: از خود مکالمه (خط ۳) — لنگر الگو.
    lineRef: s-first-meeting-01-l3
  - id: g1-ex-2
    role: near
    ja: ソラさんは ちゅうごくじんです。
    reading: sora-san wa chuugokujin desu
    fa: سورا چینی است.
    whyFa: همان قاب، شخص سوم.
    lineRef: s-first-meeting-01-l6
  - id: g1-ex-3
    role: varied
    ja: アリさんは だいがくの せんせいです。
    reading: ari-san wa daigaku no sensee desu
    fa: علی استاد دانشگاه است.
    whyFa: 'بافت تازه: شغل با ترکیب の.'
    lineRef: s-first-meeting-01-l8
  - id: g1-ex-4
    role: faded
    ja: ___は イランじんです。
    reading: … wa iranjin desu
    fa: … ایرانی است.
    whyFa: جای خالی = خودت! [نام]は イランじんです。
    selfExplainFa: جای خالی را با نام خودت پر کن و بلند بگو.
```

## بلوک 4 · `blk-g1-engage-1` — exercise (تمرین)
```yaml blk:blk-g1-engage-1
kind: exercise
id: blk-g1-engage-1
exerciseIds:
  - ex-fm01-g1-order-1
```

### سؤال `ex-fm01-g1-order-1` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-g1-order-1
op: keep
id: ex-fm01-g1-order-1
type: word-order
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: 'کلمات را بچین: «من چینی‌ام»'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: c1
    ja: わたしは
  - id: c2
    ja: ちゅうごくじん
  - id: c3
    ja: です
correctOrder:
  - c1
  - c2
  - c3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب درست: اول موضوع، بعد هویت — پایان‌بندی مؤدانه در انتها.'
  f2HintFa: «من» اول می‌آید و は بعدش؛ پایان‌بندی مؤدانه همیشه آخر است.
  f3ExplainFa: わたしは ちゅうごくじんです = من چینی‌ام (AはBです).
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): «من» اول می‌آید و は بعدش؛ پایان‌بندی مؤدانه همیشه آخر است.

## بلوک 5 · `blk-g1-input` — structured-input (ورودی ساختاریافته)
```yaml blk:blk-g1-input
kind: structured-input
id: blk-g1-input
questionFa: در خط ۸، چه کسی せんせい است؟
lineRef: s-first-meeting-01-l8
assessesConcepts:
  - gr-desu-identity
  - voc-sensee
  - voc-daigaku
options:
  - id: a
    label: علی
  - id: b
    label: یامادا
  - id: c
    label: سورا
correctOptionId: a
explainFa: アリさんは だいがくの せんせいです — الگوی AはBです دربارهٔ علی.
```

## بلوک 6 · `blk-g1-drill` — exercise (تمرین)
```yaml blk:blk-g1-drill
kind: exercise
id: blk-g1-drill
exerciseIds:
  - ex-fm01-g1-cloze-1
  - ex-fm01-g1-prod-1
  - ex-fm01-g1-prod-2
```

### سؤال `ex-fm01-g1-cloze-1` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g1-cloze-1
op: keep
id: ex-fm01-g1-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «علی استاد دانشگاه است»'
promptJa: アリさんは だいがくの せんせい ___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですか
  - id: b
    label: です
  - id: c
    label: ですね
correctOptionId: b
clozeTokens:
  - アリさんは
  - だいがくの
  - せんせい
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ですか پرسش می‌سازد — این جمله خبری است.
  c: ですね = تأیید شنیده‌ها — این‌جا معرفی است نه تأیید.
feedback:
  f1Fa: این جمله معرفیِ خبری است — نه پرسش، نه تأیید؛ پایانهٔ خبری ساده کافی است.
  f2HintFa: پرسش نیست و چیزی را تأیید هم نمی‌کند — همان پایان‌بندی سادهٔ الگو.
  f3ExplainFa: 'AはBです — جملهٔ خبری: アリさんは だいがくの せんせいです。'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): پرسش نیست و چیزی را تأیید هم نمی‌کند — همان پایان‌بندی سادهٔ الگو.

### سؤال `ex-fm01-g1-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g1-prod-1
op: keep
id: ex-fm01-g1-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: 'بساز: «من ایرانی‌ام»'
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
  - id: p1
    ja: わたしは
  - id: p2
    ja: イランじん
  - id: p3
    ja: です
acceptedChipOrder:
  - p1
  - p2
  - p3
distractorRationaleFa: null
feedback:
  f1Fa: یک چیپ اضافه داری — این جمله خبری است.
  f2HintFa: 'سه چیپ کافی است: موضوع + هویت + پایان‌بندی.'
  f3ExplainFa: わたしは イランじんです — الگوی AはBです.
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): سه چیپ کافی است: موضوع + هویت + پایان‌بندی.

### سؤال `ex-fm01-g1-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g1-prod-2
op: keep
id: ex-fm01-g1-prod-2
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: 'بساز: «[نام تو] دانشجو است» — جای نام، چیپ نام را بگذار'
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
  - id: n1
    ja: ___NAME___
  - id: n2
    ja: は
  - id: n3
    ja: がくせい
  - id: n4
    ja: です
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب: نام، بعد علامت موضوع، بعد هویت، و پایانهٔ مؤدبانه آخر.'
  f2HintFa: واژهٔ «دانشجو» همان هویتِ توست — الگو را با همان سه جزءِ دیگر کامل کن.
  f3ExplainFa: '[نام]さんは がくせいです — معرفی کامل خودت!'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): واژهٔ «دانشجو» همان هویتِ توست — الگو را با همان سه جزءِ دیگر کامل کن.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-04-structure.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-04-structure
  type: structure
  order: 4
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l4
  objectiveCode: sov-bridge-persian
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: ترتیب ژاپنی و پل فارسی
objectiveFa: بفهم چرا سورا در خط ۴ «من» را نمی‌گوید — و چرا ترتیب برای تو غریبه نیست
knowledge:
  taughtHere:
    - sov-bridge-persian
  cumulativeBeforeCount: 300
  cumulativeCount: 289
---

# ایستگاه ۴ — ترتیب ژاپنی و پل فارسی

- نوع: `structure` · هسته: بله · زمان: ~۳′
- هدف: بفهم چرا سورا در خط ۴ «من» را نمی‌گوید — و چرا ترتیب برای تو غریبه نیست
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l4`
- در این ایستگاه تدریس می‌شود: `sov-bridge-persian`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-st-rule` — rule-card (کارت قاعده)
```yaml blk:blk-st-rule
kind: rule-card
id: blk-st-rule
patternJa: (わたしは) …です
titleFa: حذف موضوع + ترتیب مشترک
bodyFa: 'ژاپنی مثل فارسی موضوعِ معلوم را لازم نمی‌گوید: سورا در خط ۴ فقط می‌گوید «سورا هستم» — わたし حذف شد. و هر دو زبان فعل را آخر می‌آورند؛ پس ترتیب ژاپنی از روز اول برای تو آشناست.'
structureTable:
  headers:
    - خط ۳ (با موضوع)
    - خط ۴ (حذف‌شده)
  rows:
    - - はじめまして、やまだです。わたしは にほんじんです。
      - はじめまして、ソラです。
persianBridgeFa: فارسی هم می‌گوید «(من) رفتم» بدون «من» — ژاپنی همین کار را می‌کند.
honestyLabelFa: 'برتری فارسی‌زبان‌ها در ترتیب SOV: پیش‌بینی ماست (استنتاج گونه‌شناختی)، نه اثبات‌شده.'
```

جدول ساختار (dir=rtl):

| خط ۳ (با موضوع) | خط ۴ (حذف‌شده) |
| --- | --- |
| はじめまして、やまだです。わたしは にほんじんです。 | はじめまして、ソラです。 |


## بلوک 2 · `blk-st-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-st-examples
kind: example-set
id: blk-st-examples
examples:
  - id: st-ex-1
    role: anchor
    ja: わたしは にほんじんです。
    reading: watashi wa nihonjin desu
    fa: من ژاپنی‌ام. (با موضوع)
    whyFa: خط ۳ — کامل.
    lineRef: s-first-meeting-01-l3
  - id: st-ex-2
    role: varied
    ja: はじめまして、ソラです。
    reading: hajimemashite, sora desu
    fa: از آشنایی‌تان خوشبختم؛ سورا هستم. (بدون わたしは)
    whyFa: خط ۴ — موضوع حذف شد چون معلوم است.
    lineRef: s-first-meeting-01-l4
```

## بلوک 3 · `blk-st-drill` — exercise (تمرین)
```yaml blk:blk-st-drill
kind: exercise
id: blk-st-drill
exerciseIds:
  - ex-fm01-st-order-1
```

### سؤال `ex-fm01-st-order-1` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-st-order-1
op: keep
id: ex-fm01-st-order-1
type: word-order
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: کلمات جملهٔ «یامادا ژاپنی است» را به ترتیب ژاپنی بچین
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: s1
    ja: やまだは
  - id: s2
    ja: にほんじん
  - id: s3
    ja: です
correctOrder:
  - s1
  - s2
  - s3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب فارسی و ژاپنی این‌جا یکی است: موضوع اول، فعل آخر.'
  f2HintFa: فعل/هویت‌ساز جملهٔ ژاپنی همیشه آخر می‌نشیند — موضوع را اول بگذار.
  f3ExplainFa: 'やまだは にほんじんです — مثل فارسی: «یامادا ژاپنی است».'
assessmentRole: practice
referenceBlockId: blk-st-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): فعل/هویت‌ساز جملهٔ ژاپنی همیشه آخر می‌نشیند — موضوع را اول بگذار.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-05-grammar-qa.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-05-grammar-qa
  type: grammar
  order: 5
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l7
  objectiveCode: identity-question
  teachesConcepts:
    - listen-final-intonation
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-desu-qa
    - chrk-fm01-hai
titleFa: پرسش ですか و تأیید ですね
objectiveFa: هویت را بپرس (ですか) و شنیده‌ات را تأیید کن (ですね)
knowledge:
  taughtHere:
    - chrk-hai
    - gr-desu-qa
    - identity-question
    - listen-final-intonation
  cumulativeBeforeCount: 301
  cumulativeCount: 292
---

# ایستگاه ۵ — پرسش ですか و تأیید ですね

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: هویت را بپرس (ですか) و شنیده‌ات را تأیید کن (ですね)
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l7`
- در این ایستگاه تدریس می‌شود: `chrk-hai` · `gr-desu-qa` · `identity-question` · `listen-final-intonation`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g2-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g2-dialogue
kind: dialogue-player
id: blk-g2-dialogue
lineTeaching: true
focusLineRefs:
  - s-first-meeting-01-l5
  - s-first-meeting-01-l7
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g2-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g2-rule
kind: rule-card
id: blk-g2-rule
patternJa: です / ですか / ですね
titleFa: سه شکل یک گزاره
bodyFa: 'به آخر です فقط یک ذره اضافه کن: か = سؤال شد؛ ね = «پس اینطور است، نه؟». آهنگ پایانی تمیزدهنده است.'
structureTable:
  headers:
    - شکل
    - کار
    - آهنگ پایانی
    - مثال
  rows:
    - - です
      - خبر
      - پایین
      - にほんじんです
    - - ですか
      - پرسش
      - بالا
      - にほんじんですか
    - - ですね
      - تأیید
      - نیمه‌پایین
      - ソラさんですね
```

جدول ساختار (dir=rtl):

| شکل | کار | آهنگ پایانی | مثال |
| --- | --- | --- | --- |
| です | خبر | پایین | にほんじんです |
| ですか | پرسش | بالا | にほんじんですか |
| ですね | تأیید | نیمه‌پایین | ソラさんですね |


## بلوک 3 · `blk-g2-card-hai` — expression-card (کارت عبارت)
```yaml blk:blk-g2-card-hai
kind: expression-card
id: blk-g2-card-hai
expressionId: chrk-hai
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 4 · `blk-g2-engage-1` — exercise (تمرین)
```yaml blk:blk-g2-engage-1
kind: exercise
id: blk-g2-engage-1
exerciseIds:
  - ex-fm01-g2-engage-1
```

### سؤال `ex-fm01-g2-engage-1` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g2-engage-1
op: keep
id: ex-fm01-g2-engage-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: 'جای خالی: «پس سورا هستید»'
promptJa: ソラさん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ですか
  - id: c
    label: ですね
correctOptionId: c
clozeTokens:
  - ソラさん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: です خبر ساده است — این‌جا «پس سورا هستید، نه؟» می‌خواهی.
  b: پرسش نیست — خبرِ شنیده‌ات را تأیید می‌کنی.
feedback:
  f1Fa: «پس …» یعنی تأیید شنیده‌ها — پایانهٔ تأکیدی می‌خواهد، نه پرسش و نه خبر ساده.
  f2HintFa: 'جدول قاعده: ردیفِ تأیید — همان که «پس اینطور است، نه؟» می‌سازد.'
  f3ExplainFa: ソラさんですね — «پس سورا هستید» (تأیید؛ آهنگ نیمه‌پایین).
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): جدول قاعده: ردیفِ تأیید — همان که «پس اینطور است، نه؟» می‌سازد.

## بلوک 5 · `blk-g2-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g2-examples
kind: example-set
id: blk-g2-examples
examples:
  - id: g2-ex-1
    role: anchor
    ja: ソラさんですね。ちゅうごくじんですか。
    reading: sora-san desu ne. chuugokujin desu ka.
    fa: پس سورا هستید. چینی هستید؟
    whyFa: بهترین جفتِ آموزشی مکالمه — هر دو در خط ۵.
    lineRef: s-first-meeting-01-l5
  - id: g2-ex-2
    role: near
    ja: あのかたは どなたですか。
    reading: anokata wa donata desu ka.
    fa: آن شخص کیست؟
    whyFa: پرسش مؤدبانه با همین الگو (خط ۷).
    lineRef: s-first-meeting-01-l7
```

## بلوک 6 · `blk-g2-drill-aud` — exercise (تمرین)
```yaml blk:blk-g2-drill-aud
kind: exercise
id: blk-g2-drill-aud
exerciseIds:
  - ex-fm01-g2-aud-1
```

### سؤال `ex-fm01-g2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-g2-aud-1
op: keep
id: ex-fm01-g2-aud-1
type: audio-meaning
targetSkill: listening
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
  - listen-final-intonation
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: 'گوش بده: این جمله پرسش است یا تأیید؟ (خط ۷)'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: تأیید (ですね)
  - id: b
    label: خبر (です)
  - id: c
    label: پرسش (ですか)
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: تأیید (ですね) با آهنگ نیمه‌پایان می‌آید — این جمله با か و آهنگ بالا تمام شد.
  b: خبر (です) با آهنگ پایین تمام می‌شود — شنیده‌شده بالا تمام شد.
feedback:
  f1Fa: آهنگ پایانی بالا بود → پرسش با か.
  f2HintFa: 'به آخر جمله گوش کن: بالا = پرسش، پایین = خبر/تأیید.'
  f3ExplainFa: あのかたは どなたですか — با か و آهنگ بالاتمام می‌شود.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa` + `listen-final-intonation`
- صوت: —
- Hint (F2): به آخر جمله گوش کن: بالا = پرسش، پایین = خبر/تأیید.

## بلوک 7 · `blk-g2-drill` — exercise (تمرین)
```yaml blk:blk-g2-drill
kind: exercise
id: blk-g2-drill
exerciseIds:
  - ex-fm01-g2-cloze-1
  - ex-fm01-g2-prod-1
  - ex-fm01-g2-prod-2
```

### سؤال `ex-fm01-g2-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-g2-cloze-1
op: keep
id: ex-fm01-g2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: 'جای خالی: «پس سورا هستید، نه؟ — چینی هستید؟»'
promptJa: ソラさんですね。ちゅうごくじん___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ですか
  - id: c
    label: ですね
correctOptionId: a
clozeTokens:
  - ソラさん
  - ですね
  - 。
  - ちゅうごくじん
  - null
  - か
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: پیش از か دوبار پرسش‌ساز می‌شود — جمله か را دارد؛ です کافی است.
  c: ね تأییدِ شنیده‌هاست — این‌جا پرسش با か ساخته می‌شود.
feedback:
  f1Fa: 'خالی در جملهٔ پرسشی است: گزاره + か.'
  f2HintFa: جملهٔ نمایش‌داده با か تمام می‌شود — جای خالی، گزارهٔ پرسش است.
  f3ExplainFa: ソラさんですね (تأیید) + ちゅうごくじんですか (پرسش).
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): جملهٔ نمایش‌داده با か تمام می‌شود — جای خالی، گزارهٔ پرسش است.

### سؤال `ex-fm01-g2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g2-prod-1
op: keep
id: ex-fm01-g2-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: 'بساز: «[او] استاد است؟» — پرسش مؤدبانه'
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
  - id: q1
    ja: せんせい
  - id: q2
    ja: です
  - id: q3
    ja: か
acceptedChipOrder:
  - q1
  - q2
  - q3
distractorRationaleFa: null
feedback:
  f1Fa: پرسش مؤدبانه است — پایانهٔ پرسشی می‌خواهد، نه تأکید.
  f2HintFa: 'ترتیب: هویت، بعد پایان‌بندی مؤدبانه، بعد ذرهٔ پرسش.'
  f3ExplainFa: せんせいですか = استاد است؟ (آهنگ پایانی بالا).
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): ترتیب: هویت، بعد پایان‌بندی مؤدبانه، بعد ذرهٔ پرسش.

### سؤال `ex-fm01-g2-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g2-prod-2
op: keep
id: ex-fm01-g2-prod-2
type: produce-template
targetSkill: production
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: 'بساز: «خانم کیم هم چینی است؟» (پرسش دربارهٔ کیم — با も)'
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
  - id: m1
    ja: キムさんも
  - id: m2
    ja: ちゅうごくじん
  - id: m3
    ja: です
  - id: m4
    ja: か
acceptedChipOrder:
  - m1
  - m2
  - m3
  - m4
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب: موضوع + «هم» → هویت → پایان‌بندی مؤدبانه → ذرهٔ پرسش.'
  f2HintFa: «هم» روی موضوع می‌نشیند — بعد هویت و پرسش.
  f3ExplainFa: キムさんも ちゅうごくじんですか — پرسش با も.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): «هم» روی موضوع می‌نشیند — بعد هویت و پرسش.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-06-expression.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-06-expression
  type: expression
  order: 6
  core: true
  prerequisites:
    - stn-fm01-02-vocab
  lineRefs:
    - s-first-meeting-01-l1
    - s-first-meeting-01-l3
    - s-first-meeting-01-l7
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
  fsrsItems:
    - chrk-fm01-konnichiwa
    - chrk-fm01-hajimemashite
    - chrk-fm01-yoroshiku
    - chrk-fm01-anokata-donata
    - s-line-fm01-l3
titleFa: آیین آشنایی — سه فرمول + پرسش مؤدبانه
objectiveFa: فرمول‌های آشنایی را در جای درست به‌کار ببر
knowledge:
  taughtHere:
    - chrk-anokata-donata
    - chrk-hajimemashite
    - chrk-konnichiwa
    - chrk-yoroshiku
  cumulativeBeforeCount: 305
  cumulativeCount: 292
---

# ایستگاه ۶ — آیین آشنایی — سه فرمول + پرسش مؤدبانه

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: فرمول‌های آشنایی را در جای درست به‌کار ببر
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab`
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l3` · `s-first-meeting-01-l7` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: `chrk-anokata-donata` · `chrk-hajimemashite` · `chrk-konnichiwa` · `chrk-yoroshiku`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e1-card-konnichiwa` — expression-card (کارت عبارت)
```yaml blk:blk-e1-card-konnichiwa
kind: expression-card
id: blk-e1-card-konnichiwa
expressionId: chrk-konnichiwa
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e1-card-hajimemashite` — expression-card (کارت عبارت)
```yaml blk:blk-e1-card-hajimemashite
kind: expression-card
id: blk-e1-card-hajimemashite
expressionId: chrk-hajimemashite
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 3 · `blk-e1-ret-1` — exercise (تمرین)
```yaml blk:blk-e1-ret-1
kind: exercise
id: blk-e1-ret-1
exerciseIds:
  - ex-fm01-e1-resp-1
```

### سؤال `ex-fm01-e1-resp-1` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e1-resp-1
op: keep
id: ex-fm01-e1-resp-1
type: response-select
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: اولین بار کسی را می‌بینی و معرفی می‌شوید — با چه چیزی شروع می‌کنی؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: こんにちは
  - id: c
    label: よろしく おねがいします
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: こんにちは سلامِ روزانه است — برای هر ساعتی، نه مخصوص اولین دیدار.
  c: よろしく おねがいします پایان آیین آشنایی است، نه آغاز آن.
feedback:
  f1Fa: آغازگرِ آیین آشنایی — عبارتی که فقط در نخستین دیدار گفته می‌شود، نه سلامِ روزانه و نه گامِ پایانی.
  f2HintFa: 'ترتیب آیین: اول «از آشنایی خوشبختم»، بعد معرفی، بعد یوروشیکو.'
  f3ExplainFa: はじめまして = از آشنایی‌تان خوشبختم — فقط اولین ملاقات.
assessmentRole: practice
referenceBlockId: blk-e1-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): ترتیب آیین: اول «از آشنایی خوشبختم»، بعد معرفی، بعد یوروشیکو.

## بلوک 4 · `blk-e1-card-yoroshiku` — expression-card (کارت عبارت)
```yaml blk:blk-e1-card-yoroshiku
kind: expression-card
id: blk-e1-card-yoroshiku
expressionId: chrk-yoroshiku
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 5 · `blk-e1-engage-y` — exercise (تمرین)
```yaml blk:blk-e1-engage-y
kind: exercise
id: blk-e1-engage-y
exerciseIds:
  - ex-fm01-e1-engage-yoroshiku
```

### سؤال `ex-fm01-e1-engage-yoroshiku` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e1-engage-yoroshiku
op: keep
id: ex-fm01-e1-engage-yoroshiku
type: response-select
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: s-first-meeting-01-l13
difficulty: 1
promptFa: آیین معرفی تمام شد — دو طرف با هم چه می‌گویند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: よろしく おねがいします
  - id: b
    label: はじめまして
  - id: c
    label: こんにちは
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: はじめまして آغاز آیین است — پایانش این نیست.
  c: こんにちは سلامِ روزانه است — جای آیین آشنایی نیست.
feedback:
  f1Fa: گامِ پایانی آیین — عبارتی که رابطهٔ تازه را جمع می‌بندد، نه سلامِ روزانه و نه آغازگرِ آشنایی.
  f2HintFa: 'معنایش: «از رابطهٔمان خوشحال می‌شوم» — بستن آیین.'
  f3ExplainFa: هر دو طرف در پایان با هم می‌گویند よろしく おねがいします.
assessmentRole: practice
referenceBlockId: blk-e1-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): معنایش: «از رابطهٔمان خوشحال می‌شوم» — بستن آیین.

## بلوک 6 · `blk-e1-ret-2` — exercise (تمرین)
```yaml blk:blk-e1-ret-2
kind: exercise
id: blk-e1-ret-2
exerciseIds:
  - ex-fm01-e1-resp-2
```

### سؤال `ex-fm01-e1-resp-2` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e1-resp-2
op: keep
id: ex-fm01-e1-resp-2
type: response-select
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: معرفی‌ات تمام شد — با چه عبارتی می‌بندی؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: よろしく おねがいします
  - id: c
    label: そうですか
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はじめまして آغاز است، نه پایان.
  c: そうですか واکنش به اطلاعات تازه است — جای آیین معرفی نیست.
feedback:
  f1Fa: گامِ پایانی آیین — جمع‌بندِ رابطهٔ تازه؛ آغازگر و واکنش‌ها جای این‌جا نیستند.
  f2HintFa: هر دو طرف در پایان با هم می‌گویندش.
  f3ExplainFa: よろしく おねがいします = از رابطه‌مان خوشحالم / بردم را بدار.
assessmentRole: practice
referenceBlockId: blk-e1-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): هر دو طرف در پایان با هم می‌گویندش.

## بلوک 7 · `blk-e1-card-anokata` — expression-card (کارت عبارت)
```yaml blk:blk-e1-card-anokata
kind: expression-card
id: blk-e1-card-anokata
expressionId: chrk-anokata-donata
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 8 · `blk-e1-engage-a` — exercise (تمرین)
```yaml blk:blk-e1-engage-a
kind: exercise
id: blk-e1-engage-a
exerciseIds:
  - ex-fm01-e1-engage-anokata
```

### سؤال `ex-fm01-e1-engage-anokata` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e1-engage-anokata
op: keep
id: ex-fm01-e1-engage-anokata
type: response-select
targetSkill: expression
targetConcept: chrk-anokata-donata
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: مؤدبانه می‌پرسی یک شخص سوم که نمی‌شناسی کیست — کدام جمله؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: あのかたは どなたですか
  - id: b
    label: せんせいですか
  - id: c
    label: わたしです
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: پرسش دربارهٔ شغل است، نه «کیست؟» — و せんせい را از قبل نمی‌دانی.
  c: جوابِ معرفی خودت است، نه پرسش.
feedback:
  f1Fa: پرسش با واژهٔ مؤدبانهٔ «آن [آقا/خانم]» آغاز می‌شود و با پرسش‌ساز تمام می‌شود — نه معرفی خودت، نه پرسشِ شغل.
  f2HintFa: 'معنایش: «آن [آقا/خانم] کیست؟» — با あのかた.'
  f3ExplainFa: میکی همین را دربارهٔ شخصِ سوم می‌پرسد.
assessmentRole: practice
referenceBlockId: blk-e1-card-anokata
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): معنایش: «آن [آقا/خانم] کیست؟» — با あのかた.

## بلوک 9 · `blk-e1-ret-3` — exercise (تمرین)
```yaml blk:blk-e1-ret-3
kind: exercise
id: blk-e1-ret-3
exerciseIds:
  - ex-fm01-e1-order-1
```

### سؤال `ex-fm01-e1-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲ · practice
```yaml ex:ex-fm01-e1-order-1
op: keep
id: ex-fm01-e1-order-1
type: dialogue-order
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: سه گام آیین معرفی را به ترتیب بچین
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: d1
    ja: はじめまして
  - id: d2
    ja: '[نام]です'
  - id: d3
    ja: よろしく おねがいします
correctOrder:
  - d1
  - d2
  - d3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: 'ترتیب آیین: خوشبختم → معرفی → یوروشیکو.'
  f2HintFa: اول خوشبختم می‌آید — معرفی وسط است و بستنِ آیین آخر.
  f3ExplainFa: はじめまして、やまだです。よろしく おねがいします。
assessmentRole: practice
referenceBlockId: blk-e1-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): اول خوشبختم می‌آید — معرفی وسط است و بستنِ آیین آخر.

## بلوک 10 · `blk-e1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e1-wrap
kind: wrap-up
id: blk-e1-wrap
titleFa: آیین آشنایی
itemsFa:
  - こんにちは (سلام) → はじめまして (از آشنایی‌تان خوشبختم) → [نام]です (معرفی) → よろしく おねがいします (از رابطه‌مان خوشحالم)
  - ۵ کارت عبارت ثبت شد.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-07-listen.md ==== -->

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
titleFa: گوشِ اول — صداهای کشیده و آهنگ جمله
objectiveFa: 'بدون متن دنبال کن: جیست، چه‌کسی، و تفاوت‌های صدایی'
knowledge:
  taughtHere:
    - listen-vowel-length
  cumulativeBeforeCount: 309
  cumulativeCount: 289
---

# ایستگاه ۷ — گوشِ اول — صداهای کشیده و آهنگ جمله

- نوع: `listen` · هسته: بله · زمان: ~۴′
- هدف: بدون متن دنبال کن: جیست، چه‌کسی، و تفاوت‌های صدایی
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-05-grammar-qa`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `listen-vowel-length`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l1-task` — listening-task (تکلیف شنیداری)
```yaml blk:blk-l1-task
kind: listening-task
id: blk-l1-task
taskId: listen-1
titleFa: گوشِ فعال
bodyFa: 'در این درس فقط با گوش کار می‌کنی: اول تفاوتِ صداهای کشیده و کوتاه را می‌آموزی، بعد بدون دیدن متن، با صدا پاسخ می‌دهی. دکمهٔ پخش هر پرسش، همان چیزی را که باید بشنوی پخش می‌کند.'
```

## بلوک 2 · `blk-l1-vl-rule` — rule-card (کارت قاعده)
```yaml blk:blk-l1-vl-rule
kind: rule-card
id: blk-l1-vl-rule
patternJa: せんせい ↔ せんせ
titleFa: صدای کشیده — بلند یا کوتاه
bodyFa: 'در ژاپنی طول واکه معنا را عوض می‌کند. せんせい (استاد) چهار موراست و واکهٔ پایانی‌اش کشیده است؛ کوتاهش کنی (せんせ) واژه نابود می‌شود. همین‌طور ちゅうごく (چین): «اوی» وسط واژه کشیده است — ちゅごく نادرست است.'
structureTable:
  headers:
    - درست (کشیده)
    - نادرست (کوتاه)
    - شنیدن
  rows:
    - - せんせい — سِنسِی (استاد)، ۴ مورا
      - せんせ — واژه نیست
      - سِ…ن…سِی — آخر کشیده
    - - ちゅうごく — چیووگوکو (چین)
      - ちゅごく — واژه نیست
      - چِیوْ…گو…کو — وسط کشیده
listenWords:
  - せんせい
  - ちゅうごく
listenNoteFa: صدای شکل‌های درست پخش می‌شود؛ شکل‌های نادرست واژه نیستند و صدای ثبت‌شده ندارند.
persianBridgeFa: 'مثل فارسی: «آب» با آی بلند — کوتاهش کنی «اب» می‌شود، بی‌معنا.'
```

جدول ساختار (dir=rtl):

| درست (کشیده) | نادرست (کوتاه) | شنیدن |
| --- | --- | --- |
| せんせい — سِنسِی (استاد)، ۴ مورا | せんせ — واژه نیست | سِ…ن…سِی — آخر کشیده |
| ちゅうごく — چیووگوکو (چین) | ちゅごく — واژه نیست | چِیوْ…گو…کو — وسط کشیده |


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
promptFa: 'گوش بده: واژهٔ «استاد» را با کدام شکل شنیدی؟'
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
  b: せんせ دو موراست — «سِنسِ» واژهٔ ژاپنی نیست؛ آخرین واکه جا افتاده.
  c: せんせえ کشش را با «اِ» می‌نویسد — در این واژه کشش با «ی» نوشته می‌شود (え+い).
feedback:
  f1Fa: آخرین واکه کشیده بود — شنیده‌شده چهار مورا داشت.
  f2HintFa: 'قاعدهٔ همین درس: واکهٔ پایانی این واژه بلند است و با «ای» نوشته می‌شود.'
  f3ExplainFa: せんせい (sensee) = استاد — با واکهٔ پایانی کشیده.
assessmentRole: practice
referenceBlockId: blk-l1-vl-rule
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): قاعدهٔ همین درس: واکهٔ پایانی این واژه بلند است و با «ای» نوشته می‌شود.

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
promptFa: این جمله («بله، من چینی‌ام») را چه کسی می‌گوید؟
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
  a: یامادا خودش را ژاپنی معرفی کرده — «من چینی‌ام» از او نیست.
  b: میکی خودش سؤال می‌پرسد — این جمله پاسخِ «بله» است.
feedback:
  f1Fa: جمله دربارهٔ خودِ گوینده است — کسی که چینی است.
  f2HintFa: یامادا ژاپنی است؛ پس «من چینی‌ام» از او نیست.
  f3ExplainFa: 'سورا: はい、わたしは ちゅうごくじんです.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `voc-chuugokujin`
- صوت: —
- Hint (F2): یامادا ژاپنی است؛ پس «من چینی‌ام» از او نیست.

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
promptFa: 'گوش بده (خط ۳): یامادا چه می‌کند؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l3
options:
  - id: a
    label: خودش را معرفی می‌کند
  - id: b
    label: سفارش قهوه می‌دهد
  - id: c
    label: از میکی دربارهٔ علی می‌پرسد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سفارش قهوه در این مکالمه نیست — آغاز مکالمه آیینِ آشنایی است.
  c: پرسش دربارهٔ علی بعداً مطرح می‌شود — این خط، معرفیِ خودِ گوینده است.
feedback:
  f1Fa: 'کل آنچه شنیدی یک معرفی کامل است: نام + ملیت + یوروشیکو.'
  f2HintFa: کلمهٔ はじめまして را که شنیدی، یعنی آغاز آشنایی.
  f3ExplainFa: 'معرفی کامل یامادا: はじめまして、やまだです…'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-desu-identity` · `voc-nihonjin` · `voc-chuugokujin`
- صوت: —
- Hint (F2): کلمهٔ はじめまして را که شنیدی، یعنی آغاز آشنایی.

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
promptFa: 'گوش بده: واژهٔ «دانشگاه» را با کدام شکل شنیدی؟'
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
  b: だがく کششِ «آای» آغازین را جا انداخته — شنیده‌شده با واکهٔ بلند شروع شد.
  c: だいが مورای پایانی «کو» را جا انداخته — شنیده‌شده کامل بود.
feedback:
  f1Fa: واکهٔ آغازین کشیده بود — «آای» بلند شنیدی.
  f2HintFa: 'دو مورا در آغاز: だ+い — واکهٔ اول بلند است.'
  f3ExplainFa: だいがく = daigaku = دانشگاه — با «آای» کشیده در آغاز.
assessmentRole: practice
referenceBlockId: blk-l1-vl-rule
```
- هدف: `voc-daigaku` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-daigaku)
- Hint (F2): دو مورا در آغاز: だ+い — واکهٔ اول بلند است.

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
promptFa: 'گوش بده: کدام ملیت؟'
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
  b: ちゅごく واکهٔ کشیدهٔ «او» را جا انداخته — شنیده‌شده «چیوو» داشت.
  c: ちゅうご مورای پایانی «کو» را جا انداخته — شنیده‌شده کامل بود.
feedback:
  f1Fa: واکهٔ «او» در میانه کشیده بود — «اوی» بلند شنیدی.
  f2HintFa: 'دو مورا در میانه: ちゅ+う — «اوی» بلند.'
  f3ExplainFa: ちゅうごく = chuugoku — طول واکه معنا را عوض می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin` + `listen-vowel-length`
- صوت: صوت مستقل فرمِ ちゅうごく (خانوادهٔ voc-chuugokujin)
- Hint (F2): دو مورا در میانه: ちゅ+う — «اوی» بلند.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-08-practice.md ==== -->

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


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-09-integrate.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-1-saijo-no-aisatsu
station:
  slug: stn-fm01-09-integrate
  type: integrate
  order: 9
  core: true
  prerequisites:
    - stn-fm01-08-practice
  lineRefs: []
  objectiveCode: self-intro-production
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: null
  fsrsItems: []
titleFa: معرفی خودت — با میکی
objectiveFa: خودت را در موقعیت واقعی معرفی کن
knowledge:
  taughtHere:
    - self-intro-production
  cumulativeBeforeCount: 310
  cumulativeCount: 289
---

# ایستگاه ۹ — معرفی خودت — با میکی

- نوع: `integrate` · هسته: بله · زمان: ~۳′
- هدف: خودت را در موقعیت واقعی معرفی کن
- پیش‌نیازها (محافظت‌شده): `stn-fm01-08-practice`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `self-intro-production`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-i1-scene` — character-scene (صحنهٔ ارتباطی)
```yaml blk:blk-i1-scene
kind: character-scene
id: blk-i1-scene
steps:
  - speaker: میکی
    ja: こんにちは！
    reading: konnichiwa!
    fa: سلام!
  - speaker: میکی
    ja: はじめまして、ミキです。
    reading: hajimemashite, miki desu.
    fa: از آشنایی‌تان خوشبختم؛ میکی هستم.
  - speaker: میکی
    ja: おなまえは？
    reading: onamae wa?
    fa: 'اسمت چیست؟ — حالا نوبت توست: معرفی‌ات را بساز!'
    userReply:
      kind: template-build
      promptFa: معرفی کامل خودت را بچین — جای [نامت]، نام خودت را بنویس
      chips:
        - id: ic1
          ja: はじめまして、
        - id: ic2
          ja: ___NAME___
        - id: ic3
          ja: です。
        - id: ic4
          ja: よろしく おねがいします。
      acceptedOrders:
        - - ic1
          - ic2
          - ic3
          - ic4
      nameSlotChipId: ic2
```

گام‌های صحنه:

1. **میکی**: こんにちは！［konnichiwa!］ — سلام!
2. **میکی**: はじめまして、ミキです。［hajimemashite, miki desu.］ — از آشنایی‌تان خوشبختم؛ میکی هستم.
3. **میکی**: おなまえは？［onamae wa?］ — اسمت چیست؟ — حالا نوبت توست: معرفی‌ات را بساز!
   - پاسخ کاربر (template-build) — chips: はじめまして、(`ic1`) · ___NAME___(`ic2`) · です。(`ic3`) · よろしく おねがいします。(`ic4`)

## بلوک 2 · `blk-i1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i1-wrap
kind: wrap-up
id: blk-i1-wrap
titleFa: اولین معرفی ژاپنی‌ات!
itemsFa:
  - はじめまして、[نام تو]です。よろしく おねがいします。 — همین جمله را بلند تمرین کن.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-10-reconnect.md ==== -->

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
titleFa: بازگشت به مکالمه — این‌بار به کیم گوش کن
objectiveFa: همان مکالمه را با تمرکز خط‌های ۹ تا ۱۳ دوباره بشنو
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 311
  cumulativeCount: 288
---

# ایستگاه ۱۰ — بازگشت به مکالمه — این‌بار به کیم گوش کن

- نوع: `anchor` · هسته: بله · زمان: ~۳′
- هدف: همان مکالمه را با تمرکز خط‌های ۹ تا ۱۳ دوباره بشنو
- پیش‌نیازها (محافظت‌شده): `stn-fm01-09-integrate`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a2-scene` — scene (کارت صحنه)
```yaml blk:blk-a2-scene
kind: scene
id: blk-a2-scene
titleFa: مهمان تازه
bodyFa: 'همکلاسیِ سورا — کیم — وارد کافه می‌شود. یامادا کنجکاو می‌شود: آیا او هم مثل سورا چینی است؟ این‌بار دقیق گوش کن: یک فرض غلط، یک ردّ مؤدبانه و یک معرفی تازه در راه است.'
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
promptFa: در مکالمه‌ای که دیدی، کیم اهل کجاست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کره
  - id: b
    label: چین
  - id: c
    label: ژاپن
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: چین خاستگاه سوراست — یامادا دقیقاً همین را اشتباه گرفت.
  c: کیم ژاپنی نیست — او هم مثل سورا مهمان تازه است.
feedback:
  f1Fa: فرضِ یامادا دربارهٔ کیم درست از آب درنیامد.
  f2HintFa: کشوری غیر از چین — کشوری که یامادا گمانش را نکرد.
  f3ExplainFa: 'کیم می‌گوید: «از کره آمده‌ام» — ردّ مؤدبانهٔ فرض یامادا.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): کشوری غیر از چین — کشوری که یامادا گمانش را نکرد.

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
promptFa: یامادا در این نیمه ابتدا چه گمانی دربارهٔ کیم داشت؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: اینکه او هم مثل سورا چینی است
  - id: b
    label: اینکه او کره‌ای است
  - id: c
    label: اینکه او ژاپنی است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: گمان اولیه همین بود که غلط از آب درآمد — پاسخ درست گمانِ غلطِ یاماداست.
  c: یامادا کیم را ژاپنی نمی‌پندارد — او کیم را به سورا شبیه می‌داند.
feedback:
  f1Fa: 'ترجمهٔ فارسی جملهٔ یامادا را دوباره بخوان: «خانم کیم هم چینی است؟»'
  f2HintFa: واژهٔ «هم» — شبیه دانستن به سورا.
  f3ExplainFa: یامادا با «هم» گمان کرد کیم هم چینی است — و سورا اصلاحش کرد.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): واژهٔ «هم» — شبیه دانستن به سورا.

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
promptFa: سورا فرض غلط یامادا را چگونه رد کرد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مؤدبانه گفت نه — و گفت کیم کره‌ای است
  - id: b
    label: سکوت کرد و بحث را عوض کرد
  - id: c
    label: تأیید کرد که بله، چینی است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سکوت نبود — یک ردّ کامل با «نه» دیدی.
  c: تأیید نبود — پاسخ با «نه» شروع شد.
feedback:
  f1Fa: پاسخ سورا با واژهٔ «نه» شروع می‌شود و بعد با اصلاح ادامه پیدا می‌کند.
  f2HintFa: نه + اصلاح + واقعیت.
  f3ExplainFa: 'سورا گفت: «نه، خانم کیم چینی نیست؛ کره‌ای است.»'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): نه + اصلاح + واقعیت.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-11-vocab2.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-11-vocab2
  type: vocab
  order: 11
  core: true
  prerequisites:
    - stn-fm01-10-reconnect
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: identity-vocab-core
  teachesConcepts: null
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-kankokujin
    - s-fm01-kankokujin
    - w-fm01-kara
    - s-fm01-kara
    - w-fm01-kimashita
    - s-fm01-kimashita
titleFa: واژه‌های بخش دوم
objectiveFa: ۳ واژهٔ تازه (کره‌ای، از، آمد) + بازیافت واژه‌های قبل
knowledge:
  taughtHere:
    - voc-kankokujin
    - voc-kara
    - voc-kimashita
  cumulativeBeforeCount: 311
  cumulativeCount: 291
---

# ایستگاه ۱۱ — واژه‌های بخش دوم

- نوع: `vocab` · هسته: بله · زمان: ~۴′
- هدف: ۳ واژهٔ تازه (کره‌ای، از، آمد) + بازیافت واژه‌های قبل
- پیش‌نیازها (محافظت‌شده): `stn-fm01-10-reconnect`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `voc-kankokujin` · `voc-kara` · `voc-kimashita`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-v2-reading` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-v2-reading
kind: example-set
id: blk-v2-reading
examples:
  - id: v2-read-1
    role: reading
    ja: かんこくじん
    reading: kankokujin
    fa: کره‌ای — واژهٔ تازهٔ همین درس
    whyFa: شنیدی‌اش در خط ۱۰ از زبان سورا؛ حالا خودت می‌توانی بخوانی‌اش.
    lineRef: s-first-meeting-01-l10
  - id: v2-read-2
    role: reading
    ja: かんこくから きました。
    reading: kankoku kara kimashita.
    fa: از کره آمده‌ام.
    whyFa: خط ۱۲ کیم — دو واژهٔ تازهٔ همین درس، کنار هم.
    lineRef: s-first-meeting-01-l12
```

## بلوک 2 · `blk-v2-recycle` — exercise (تمرین)
```yaml blk:blk-v2-recycle
kind: exercise
id: blk-v2-recycle
exerciseIds:
  - ex-fm01-v2-dec-1
  - ex-fm01-v2-dec-2
```

### سؤال `ex-fm01-v2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-v2-dec-1
op: keep
id: ex-fm01-v2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts:
  - voc-chuugokujin
lineRef: null
difficulty: 1
promptFa: 'بازیافت با خواندن: این واژهٔ واحد قبل؟'
promptJa: ちゅうごくじん
promptJaReading: chuugokujin
audio: null
audioLineRef: null
options:
  - id: a
    label: chuugokujin
  - id: b
    label: chugokujin
  - id: c
    label: chuugokjin
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: uu را نیفکن — دو موراست.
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

### سؤال `ex-fm01-v2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-v2-dec-2
op: keep
id: ex-fm01-v2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: voc-nihonjin
assessesConcepts:
  - voc-nihonjin
lineRef: null
difficulty: 1
promptFa: 'بازیافت با خواندن:'
promptJa: にほんじん
promptJaReading: nihonjin
audio: null
audioLineRef: null
options:
  - id: a
    label: nihonjen
  - id: b
    label: ninhonjin
  - id: c
    label: nihonjin
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: واکهٔ آخر «اِ» نیست.
  b: ん این‌جا خیشومیِ سبک است — にほん (نی‌هون).
feedback:
  f1Fa: 'موراها را کامل بگو: にほんじん (نی‌هون‌جین).'
  f2HintFa: に+ほ+ん+じ+ん.
  f3ExplainFa: にほんじん = nihonjin = ژاپنی.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-nihonjin`
- صوت: —
- Hint (F2): に+ほ+ん+じ+ん.

## بلوک 3 · `blk-v2-card-kankokujin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-kankokujin
kind: vocab-card
id: blk-v2-card-kankokujin
wordId: voc-kankokujin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-v2-card-kara` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-kara
kind: vocab-card
id: blk-v2-card-kara
wordId: voc-kara
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 5 · `blk-v2-card-kimashita` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-kimashita
kind: vocab-card
id: blk-v2-card-kimashita
wordId: voc-kimashita
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 6 · `blk-v2-drill` — exercise (تمرین)
```yaml blk:blk-v2-drill
kind: exercise
id: blk-v2-drill
exerciseIds:
  - ex-fm01-v2-aud-2
  - ex-fm01-v2-aud-1
  - ex-fm01-v2-txt-1
```

### سؤال `ex-fm01-v2-aud-2` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v2-aud-2
op: keep
id: ex-fm01-v2-aud-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kara
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — から چه کار می‌کند؟
promptJa: null
promptJaReading: null
audio:
  unit: sentence
  text: かんこくから きました。
audioLineRef: null
options:
  - id: a
    label: «از» — نشانهٔ خاستگاه
  - id: b
    label: «به» — جهت
  - id: c
    label: «در» — مکان
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «به» جهتِ حرکت را می‌دهد — から خاستگاه را.
  c: «در» مکان را می‌دهد — から مبدأِ حرکت است.
feedback:
  f1Fa: から = از (خاستگاه).
  f2HintFa: かんこくから = از کره.
  f3ExplainFa: 〜から きました = از … آمدم.
assessmentRole: practice
referenceBlockId: blk-v2-card-kara
```
- هدف: `voc-kara`
- صوت: صوت جمله: かんこくから きました。
- Hint (F2): かんこくから = از کره.

### سؤال `ex-fm01-v2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-v2-aud-1
op: keep
id: ex-fm01-v2-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام ملیت؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: کره‌ای
  - id: c
    label: ژاپنی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん — «کان‌کوکوجین» را شنیدی (かんこくじん)، نه «چیووگوکو».
  c: ژاپنی = にほんじん — واژهٔ «کان‌کوکوجین» را شنیدی، نه «نی‌هونجین».
feedback:
  f1Fa: واژهٔ شنیده‌شده ん خیشومی داشت — مال کشوری جز چین و ژاپن نیست.
  f2HintFa: موراها را کامل بگو — «کان» آغازین را از دست نده.
  f3ExplainFa: かんこくじん = کره‌ای (اهل کره).
assessmentRole: practice
referenceBlockId: blk-v2-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): موراها را کامل بگو — «کان» آغازین را از دست نده.

### سؤال `ex-fm01-v2-txt-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-fm01-v2-txt-1
op: keep
id: ex-fm01-v2-txt-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: きました یعنی چه؟
promptJa: きました
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: می‌آید (اکنون)
  - id: b
    label: خواهد آمد
  - id: c
    label: آمد (گذشتهٔ مؤدبانه)
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: حال استعلایی است — شکل きます؛ این گذشته است.
  b: آینده در این سطح نیست.
feedback:
  f1Fa: きました = آمد (مؤدبانه، گذشته).
  f2HintFa: کیم دربارهٔ آمدنِ خودش می‌گوید — かんこくから …
  f3ExplainFa: かんこくから きました = از کره آمدم.
assessmentRole: practice
referenceBlockId: blk-v2-card-kimashita
```
- هدف: `voc-kimashita`
- صوت: —
- Hint (F2): کیم دربارهٔ آمدنِ خودش می‌گوید — かんこくから …

## بلوک 7 · `blk-v2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v2-wrap
kind: wrap-up
id: blk-v2-wrap
titleFa: ۳ واژهٔ تازه
itemsFa:
  - かんこくじん (کره‌ای) · から (از) · きました (آمد)
  - ۶ کارت مرور تازه ثبت شد.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-12-grammar-mo.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-12-grammar-mo
  type: grammar
  order: 12
  core: true
  prerequisites:
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l6
    - s-first-meeting-01-l9
  objectiveCode: identity-question
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-mo
titleFa: 「هم» — も
objectiveFa: 'با も بگو «او هم مثل قبلی است»: キムさんも ちゅうごくじんですか'
knowledge:
  taughtHere:
    - gr-mo
  cumulativeBeforeCount: 314
  cumulativeCount: 289
---

# ایستگاه ۱۲ — 「هم» — も

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: با も بگو «او هم مثل قبلی است»: キムさんも ちゅうごくじんですか
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l6` · `s-first-meeting-01-l9`
- در این ایستگاه تدریس می‌شود: `gr-mo`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g3-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g3-dialogue
kind: dialogue-player
id: blk-g3-dialogue
lineTeaching: true
focusLineRefs:
  - s-first-meeting-01-l9
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g3-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g3-discovery
kind: guided-discovery
id: blk-g3-discovery
displayLineRef: s-first-meeting-01-l9
highlightSurfaces:
  - キムさんも
compareLineRef: s-first-meeting-01-l6
questionFa: جملهٔ خط ۶ را با خط ۹ مقایسه کن — も چه چیزی را عوض کرد؟
options:
  - id: a
    label: '«هم» را می‌رساند: مثل سورا'
  - id: b
    label: پرسش را مؤدبانه می‌کند
  - id: c
    label: جمله را منفی می‌کند
correctOptionId: a
assessesConcepts:
  - gr-desu-identity
  - gr-desu-qa
explainFa: わたしは ちゅうごくじんです (من چینی‌ام) → キムさんも ちゅうごくじんですか (کیم هم چینی است؟) — も جای は می‌نشیند و «افزودن به همان گروه» را می‌رساند.
```

## بلوک 3 · `blk-g3-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g3-rule
kind: rule-card
id: blk-g3-rule
patternJa: AもBです
titleFa: افزودن به گروه
bodyFa: 'جای は، も بنشان = «این هم همان چیزِ قبلی است». キムさんも = «کیم هم» — با هم نمی‌آیند: یا は یا も.'
structureTable:
  headers:
    - با は
    - با も
  rows:
    - - 'キムさんは ちゅうごくじんですか (دربارهٔ کیم: چینی است؟)'
      - キムさんも ちゅうごくじんですか (کیم هم چینی است؟)
```

جدول ساختار (dir=rtl):

| با は | با も |
| --- | --- |
| キムさんは ちゅうごくじんですか (دربارهٔ کیم: چینی است؟) | キムさんも ちゅうごくじんですか (کیم هم چینی است؟) |


## بلوک 4 · `blk-g3-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g3-examples
kind: example-set
id: blk-g3-examples
examples:
  - id: g3-ex-1
    role: anchor
    ja: キムさんも ちゅうごくじんですか。
    reading: kim-san mo chuugokujin desu ka.
    fa: کیم هم چینی است؟
    whyFa: از مکالمه (خط ۹) — یامادا کیم را به گروهِ سورا اضافه می‌کند.
    lineRef: s-first-meeting-01-l9
  - id: g3-ex-2
    role: near
    ja: わたしも がくせいです。
    reading: watashi mo gakusee desu.
    fa: من هم دانشجوام. (がくせい = دانشجو)
    whyFa: همان قاب دربارهٔ خودت.
  - id: g3-ex-3
    role: varied
    ja: アリさんも せんせいですか。
    reading: ari-san mo sensee desu ka.
    fa: علی هم استاد است؟
    whyFa: بافت تازه با واژه‌های آشنا.
```

## بلوک 5 · `blk-g3-drill` — exercise (تمرین)
```yaml blk:blk-g3-drill
kind: exercise
id: blk-g3-drill
exerciseIds:
  - ex-fm01-g3-cloze-1
  - ex-fm01-g3-prod-1
```

### سؤال `ex-fm01-g3-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-g3-cloze-1
op: keep
id: ex-fm01-g3-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: 'جای خالی: «کیم هم چینی است؟»'
promptJa: キムさん___ ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: も
  - id: b
    label: は
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - キムさん
  - null
  - ちゅうごくじんですか
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は = «دربارهٔ» — معنی «هم» نمی‌دهد.
  c: か فقط پایان پرسش است؛ این‌جا داخل جمله است.
feedback:
  f1Fa: «هم» با も است.
  f2HintFa: یامادا فکر می‌کند کیم مثل سورا چینی است.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-g3-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): یامادا فکر می‌کند کیم مثل سورا چینی است.

### سؤال `ex-fm01-g3-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g3-prod-1
op: keep
id: ex-fm01-g3-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: 'بساز: «من هم دانشجوام» (がくせい = دانشجو)'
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
  - id: g1
    ja: わたしも
  - id: g2
    ja: がくせい
  - id: g3
    ja: です
acceptedChipOrder:
  - g1
  - g2
  - g3
distractorRationaleFa: null
feedback:
  f1Fa: も جای は را می‌گیرد — با هم نمی‌آیند.
  f2HintFa: بعد از «موضوع + هم»، هویت می‌آید و جمله با پایان‌بندی مؤدب بسته می‌شود.
  f3ExplainFa: わたしも がくせいです = من هم دانشجوام.
assessmentRole: practice
referenceBlockId: blk-g3-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): بعد از «موضوع + هم»، هویت می‌آید و جمله با پایان‌بندی مؤدب بسته می‌شود.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-13-grammar-dewa.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-13-grammar-dewa
  type: grammar
  order: 13
  core: true
  prerequisites:
    - stn-fm01-12-grammar-mo
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: identity-statement
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-dewa-arimasen
    - s-line-fm01-l10
titleFa: نفی مؤدبانه — では ありません
objectiveFa: 'فرض غلط را مؤدبانه رد کن: ちゅうごくじんでは ありません'
knowledge:
  taughtHere:
    - gr-dewa-arimasen
  cumulativeBeforeCount: 315
  cumulativeCount: 289
---

# ایستگاه ۱۳ — نفی مؤدبانه — では ありません

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: فرض غلط را مؤدبانه رد کن: ちゅうごくじんでは ありません
- پیش‌نیازها (محافظت‌شده): `stn-fm01-12-grammar-mo`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `gr-dewa-arimasen`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g4-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g4-dialogue
kind: dialogue-player
id: blk-g4-dialogue
focusLineRefs:
  - s-first-meeting-01-l10
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g4-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g4-discovery
kind: guided-discovery
id: blk-g4-discovery
displayLineRef: s-first-meeting-01-l10
highlightSurfaces:
  - では
  - ありません
questionFa: سورا فرض یامادا را چطور رد کرد؟
options:
  - id: a
    label: با では ありません — «نیست»
  - id: b
    label: با か — پرسش
  - id: c
    label: با も — «هم»
correctOptionId: a
assessesConcepts:
  - gr-desu-qa
  - gr-mo
explainFa: 'キムさんは ちゅうごくじんでは ありません = «کیم چینی نیست» — では ありません خودش پایان مؤدبانهٔ نفی است؛ بعدش می‌توانی جملهٔ درست را بچسبانی: かんこくじんです.'
```

## بلوک 3 · `blk-g4-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g4-rule
kind: rule-card
id: blk-g4-rule
patternJa: AはBでは ありません
titleFa: «نیست» — نفی مؤدبانه
bodyFa: 'به‌جای です بنویس では ありません = «نیست». کلید: بعدش جملهٔ درست را اضافه کن — ردِ مؤدبانهٔ کامل مثل سورا: نه + نیست + درست.'
structureTable:
  headers:
    - مثبت
    - نفی
  rows:
    - - かんこくじんです (کره‌ای است)
      - ちゅうごくじんでは ありません (چینی نیست)
    - - せんせいです (استاد است)
      - せんせいでは ありません (استاد نیست)
persianBridgeFa: 'مثل فارسی: «نه، چینی نیست؛ کره‌ای است» — اول ردّ، بعد اصلاح.'
```

جدول ساختار (dir=rtl):

| مثبت | نفی |
| --- | --- |
| かんこくじんです (کره‌ای است) | ちゅうごくじんでは ありません (چینی نیست) |
| せんせいです (استاد است) | せんせいでは ありません (استاد نیست) |


## بلوک 4 · `blk-g4-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g4-examples
kind: example-set
id: blk-g4-examples
examples:
  - id: g4-ex-1
    role: anchor
    ja: キムさんは ちゅうごくじんでは ありません。かんこくじんです。
    reading: kim-san wa chuugokujin dewa arimasen. kankokujin desu.
    fa: کیم چینی نیست. کره‌ای است.
    whyFa: از مکالمه (خط ۱۰) — اوج اصلاح اطلاعات.
    lineRef: s-first-meeting-01-l10
  - id: g4-ex-2
    role: near
    ja: わたしは せんせいでは ありません。がくせいです。
    reading: watashi wa sensee dewa arimasen. gakusee desu.
    fa: من استاد نیستم. دانشجوام.
    whyFa: همان قاب دربارهٔ خودت (がくせい = دانشجو).
  - id: g4-ex-3
    role: faded
    ja: わたしは ___。イランじんです。
    reading: watashi wa … . iranjin desu.
    fa: من … نیستم. ایرانی‌ام.
    whyFa: چه چیزی «نیستی»؟ خودت پر کن — مثلاً にほんじんでは ありません.
    selfExplainFa: یک ملیت که «نیستی» را انتخاب کن و جمله را کامل بگو.
```

## بلوک 5 · `blk-g4-drill` — exercise (تمرین)
```yaml blk:blk-g4-drill
kind: exercise
id: blk-g4-drill
exerciseIds:
  - ex-fm01-g4-cloze-1
  - ex-fm01-g4-prod-1
```

### سؤال `ex-fm01-g4-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-g4-cloze-1
op: keep
id: ex-fm01-g4-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: 'جای خالی: «کیم چینی نیست. کره‌ای است.»'
promptJa: キムさんは ちゅうごくじん___。かんこくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ですか
  - id: c
    label: では ありません
correctOptionId: c
clozeTokens:
  - キムさんは
  - ちゅうごくじん
  - null
  - 。
  - かんこくじんです
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: です یعنی «است» — این‌جا نفی لازم است.
  b: ですか پرسش می‌سازد — این‌جا یک نفیِ خبری لازم است.
feedback:
  f1Fa: 'ترجمهٔ فارسی «نیست» می‌گوید: پایان‌بندیِ منفیِ مؤدبانه لازم است.'
  f2HintFa: سورا فرض یامادا را رد می‌کند — نه + درست.
  f3ExplainFa: ちゅうごくじんでは ありません = چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): سورا فرض یامادا را رد می‌کند — نه + درست.

### سؤال `ex-fm01-g4-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-g4-prod-1
op: keep
id: ex-fm01-g4-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: 'بساز: «او استاد نیست. دانشجو است.»'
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
  - id: n1
    ja: せんせい
  - id: n2
    ja: では
  - id: n3
    ja: ありません
  - id: n4
    ja: がくせいです
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: null
feedback:
  f1Fa: 'دو جمله داری: نفی + درست — هرکدام یک پایان‌بندی.'
  f2HintFa: با تکهٔ نفی‌شده شروع کن؛ دو تکهٔ «نیست» وسط؛ تکهٔ هویتِ درست آخر.
  f3ExplainFa: せんせいでは ありません。がくせいです.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): با تکهٔ نفی‌شده شروع کن؛ دو تکهٔ «نیست» وسط؛ تکهٔ هویتِ درست آخر.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-14-expression.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-14-expression
  type: expression
  order: 14
  core: true
  prerequisites:
    - stn-fm01-13-grammar-dewa
  lineRefs:
    - s-first-meeting-01-l10
    - s-first-meeting-01-l11
  objectiveCode: react-new-info
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - chrk-fm01-iie
    - chrk-fm01-soodesuka
    - chrk-fm01-wakarimashita
titleFa: واکنش‌ها — نه، آه‌می‌فهمم، فهمیدم
objectiveFa: سه واکنش گفتاری را در جای درست به‌کار ببر
knowledge:
  taughtHere:
    - chrk-iie
    - chrk-soodesuka
    - chrk-wakarimashita
    - react-new-info
  cumulativeBeforeCount: 316
  cumulativeCount: 292
---

# ایستگاه ۱۴ — واکنش‌ها — نه، آه‌می‌فهمم، فهمیدم

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: سه واکنش گفتاری را در جای درست به‌کار ببر
- پیش‌نیازها (محافظت‌شده): `stn-fm01-13-grammar-dewa`
- خطوط مکالمه: `s-first-meeting-01-l10` · `s-first-meeting-01-l11`
- در این ایستگاه تدریس می‌شود: `chrk-iie` · `chrk-soodesuka` · `chrk-wakarimashita` · `react-new-info`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e2-card-iie` — expression-card (کارت عبارت)
```yaml blk:blk-e2-card-iie
kind: expression-card
id: blk-e2-card-iie
expressionId: chrk-iie
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e2-ret-1` — exercise (تمرین)
```yaml blk:blk-e2-ret-1
kind: exercise
id: blk-e2-ret-1
exerciseIds:
  - ex-fm01-e2-engage-1
  - ex-fm01-e2-resp-1
```

### سؤال `ex-fm01-e2-engage-1` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e2-engage-1
op: keep
id: ex-fm01-e2-engage-1
type: cloze
targetSkill: expression
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: سورا ردّ خود را با چه واژه‌ای شروع می‌کند؟
promptJa: ___、キムさんは ちゅうごくじんでは ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はい
  - id: b
    label: いいえ
  - id: c
    label: そうですか
correctOptionId: b
clozeTokens:
  - null
  - 、キムさんは ちゅうごくじんでは ありません。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はい فرضِ غلط را تأیید می‌کند — سورا می‌خواهد ردش کند.
  c: そうですか واکنشِ شنیدنِ خبرِ تازه است — این‌جا خبری تازه نیست؛ ردّ است.
feedback:
  f1Fa: ردِّ مؤدبانه کوتاه است — یک واژه.
  f2HintFa: اول ردّ کن، بعد جملهٔ درست.
  f3ExplainFa: 'いいえ — و بعد جملهٔ درست می‌آید: かんこくじんです.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): اول ردّ کن، بعد جملهٔ درست.

### سؤال `ex-fm01-e2-resp-1` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e2-resp-1
op: keep
id: ex-fm01-e2-resp-1
type: response-select
targetSkill: expression
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: کسی ملیتت را اشتباه حدس زد — با چه شروع می‌کنی؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はい
  - id: b
    label: いいえ
  - id: c
    label: そうですか
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はい یعنی تأیید حدسِ غلط!
  c: そうですか برای اطلاعات تازه است — این‌جا باید اصلاح کنی.
feedback:
  f1Fa: اول ردّ کن، بعد جملهٔ درست را بگو.
  f2HintFa: اولین واژهٔ ردِّ مؤدبانه — همان که با آن «نه» می‌گویی.
  f3ExplainFa: いいえ + نفی + هویتِ درست = ردّ مؤدبانهٔ کامل.
assessmentRole: practice
referenceBlockId: blk-e2-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): اولین واژهٔ ردِّ مؤدبانه — همان که با آن «نه» می‌گویی.

## بلوک 3 · `blk-e2-card-soodesuka` — expression-card (کارت عبارت)
```yaml blk:blk-e2-card-soodesuka
kind: expression-card
id: blk-e2-card-soodesuka
expressionId: chrk-soodesuka
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 4 · `blk-e2-ret-2` — exercise (تمرین)
```yaml blk:blk-e2-ret-2
kind: exercise
id: blk-e2-ret-2
exerciseIds:
  - ex-fm01-e2-engage-2
  - ex-fm01-e2-resp-2
```

### سؤال `ex-fm01-e2-engage-2` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e2-engage-2
op: keep
id: ex-fm01-e2-engage-2
type: cloze
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: یامادا به خبرِ تازهٔ سورا چه می‌گوید؟
promptJa: キムさんは かんこくじんです。___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: いいえ
  - id: b
    label: はじめまして
  - id: c
    label: そうですか
correctOptionId: c
clozeTokens:
  - キムさんは かんこくじんです。
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: いいえ ردّ است — این‌جا چیزی برای ردّکردن نیست؛ خبرِ تازه است.
  b: はじめまして آغازِ آیینِ آشنایی است — واکنشِ شنیدنِ خبر نیست.
feedback:
  f1Fa: واکنشِ شنیدنِ خبرِ تازه.
  f2HintFa: یامادا تازه فهمید کیم کره‌ای است.
  f3ExplainFa: そうですか — آه، می‌فهمم.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): یامادا تازه فهمید کیم کره‌ای است.

### سؤال `ex-fm01-e2-resp-2` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e2-resp-2
op: keep
id: ex-fm01-e2-resp-2
type: response-select
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: دوستت خبر تازه‌ای گفت («او کره‌ای است») — واکنش مناسب؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: そうですか
  - id: b
    label: はじめまして
  - id: c
    label: よろしく おねがいします
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اولین دیدار نیست.
  c: پایان آیین معرفی است، نه واکنش به خبر.
feedback:
  f1Fa: آه، می‌فهمم! — واکنش به اطلاعات نو.
  f2HintFa: با آهنگ نزولی.
  f3ExplainFa: そうですか (نزولی) = جالب بود/می‌فهمم.
assessmentRole: practice
referenceBlockId: blk-e2-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): با آهنگ نزولی.

## بلوک 5 · `blk-e2-card-wakarimashita` — expression-card (کارت عبارت)
```yaml blk:blk-e2-card-wakarimashita
kind: expression-card
id: blk-e2-card-wakarimashita
expressionId: chrk-wakarimashita
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 6 · `blk-e2-ret-3` — exercise (تمرین)
```yaml blk:blk-e2-ret-3
kind: exercise
id: blk-e2-ret-3
exerciseIds:
  - ex-fm01-e2-engage-3
  - ex-fm01-e2-order-1
  - ex-fm01-e2-prod-1
```

### سؤال `ex-fm01-e2-engage-3` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e2-engage-3
op: keep
id: ex-fm01-e2-engage-3
type: cloze
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: جملهٔ پایانیِ واکنشِ یامادا را کامل کن.
promptJa: そうですか。___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: わかりました
  - id: b
    label: いいえ
  - id: c
    label: はじめまして
correctOptionId: a
clozeTokens:
  - そうですか。
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: いいえ ردّ است — یامادا چیزی را رد نمی‌کند؛ فهمیدنش را اعلام می‌کند.
  c: はじめまして آیینِ آشنایی است — پایانِ واکنش نیست.
feedback:
  f1Fa: اعلامِ فهم — پایانِ واکنش.
  f2HintFa: بعد از واکنشِ خبرِ تازه، فهم اعلام می‌شود.
  f3ExplainFa: そうですか。わかりました — آه، می‌فهمم؛ فهمیدم.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): بعد از واکنشِ خبرِ تازه، فهم اعلام می‌شود.

### سؤال `ex-fm01-e2-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲ · practice
```yaml ex:ex-fm01-e2-order-1
op: keep
id: ex-fm01-e2-order-1
type: dialogue-order
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: واکنش یامادا به اصلاح سورا را کامل بچین (خط ۱۱)
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: z1
    ja: そうですか。
  - id: z2
    ja: わかりました。
correctOrder:
  - z1
  - z2
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: اول واکنش به خبرِ تازه، بعد اعلامِ دریافت.
  f2HintFa: واکنشِ به خبرِ تازه اول می‌آید، دریافت بعدش.
  f3ExplainFa: そうですか。わかりました。
assessmentRole: practice
referenceBlockId: blk-e2-card-soodesuka
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): واکنشِ به خبرِ تازه اول می‌آید، دریافت بعدش.

### سؤال `ex-fm01-e2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-e2-prod-1
op: keep
id: ex-fm01-e2-prod-1
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: 'بساز: ردّ کاملِ فرضِ غلط — «نه، [او] چینی نیست. کره‌ای است.»'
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
  - id: ii1
    ja: いいえ、
  - id: ii2
    ja: キムさんは
  - id: ii3
    ja: ちゅうごくじんでは
  - id: ii4
    ja: ありません。
  - id: ii5
    ja: かんこくじんです。
acceptedChipOrder:
  - ii1
  - ii2
  - ii3
  - ii4
  - ii5
distractorRationaleFa: {}
feedback:
  f1Fa: رد مؤدب = نه + نفی + هویت درست.
  f2HintFa: با いいえ شروع کن و با かんこくじんです تمام کن.
  f3ExplainFa: いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです。
assessmentRole: practice
referenceBlockId: blk-e2-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): با いいえ شروع کن و با かんこくじんです تمام کن.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-15-listen.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-15-listen
  type: listen
  order: 15
  core: true
  prerequisites:
    - stn-fm01-11-vocab2
    - stn-fm01-14-expression
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l11
    - s-first-meeting-01-l12
  objectiveCode: listen-vowel-length
  teachesConcepts:
    - listen-nasal-mora
    - listen-final-intonation
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: گوشِ دوم — ん خیشومی و آهنگ ردّ مؤدب
objectiveFa: かんこく را از かこく تمیز بده و ردّ مؤدبانه را بشناس
knowledge:
  taughtHere:
    - listen-nasal-mora
  cumulativeBeforeCount: 320
  cumulativeCount: 289
---

# ایستگاه ۱۵ — گوشِ دوم — ん خیشومی و آهنگ ردّ مؤدب

- نوع: `listen` · هسته: بله · زمان: ~۳′
- هدف: かんこく را از かこく تمیز بده و ردّ مؤدبانه را بشناس
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2` · `stn-fm01-14-expression`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `listen-nasal-mora`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l2-task` — listening-task (تکلیف شنیداری)
```yaml blk:blk-l2-task
kind: listening-task
id: blk-l2-task
taskId: listen-2
titleFa: گوشِ دوم
bodyFa: 'در این درس دوباره فقط با گوش کار می‌کنی: اول مورای خیشومی ん را می‌آموزی، بعد بدون دیدن متن، با صدا پاسخ می‌دهی. دکمهٔ پخش هر پرسش، همان چیزی را که باید بشنوی پخش می‌کند.'
```

## بلوک 2 · `blk-l2-nm-rule` — rule-card (کارت قاعده)
```yaml blk:blk-l2-nm-rule
kind: rule-card
id: blk-l2-nm-rule
patternJa: かんこく ↔ かこく
titleFa: مورای خیشومی — ん
bodyFa: 'در ژاپنی ん یک مورای کامل است، مثل هر صدای دیگر. かんこく (کره) چهار مورا دارد: か+ん+こ+く — اگر ん را جا بیندازی، かこく می‌ماند که واژه نیست. همین ん را در かんこくじん (کره‌ای) هم می‌شنوی.'
structureTable:
  headers:
    - درست (با ん)
    - نادرست (بدون ん)
    - شنیدن
  rows:
    - - かんこく — کان‌کوکو (کره)، ۴ مورا
      - かこく — واژه نیست
      - کانْ…کو — ん کامل ادا می‌شود
    - - かんこくじん — کان‌کوکوجین (کره‌ای)
      - かここじん — واژه نیست
      - همان ん، داخل واژهٔ ملیت
listenWords:
  - かんこく
  - かんこくじん
listenNoteFa: صدای شکل‌های درست پخش می‌شود؛ شکل‌های نادرست واژه نیستند و صدای ثبت‌شده ندارند.
persianBridgeFa: 'مثل فارسی: در «فانوس»، «ن» یک صدای کامل است — حذفش کنی «فاوس» می‌شود، بی‌معنا.'
```

جدول ساختار (dir=rtl):

| درست (با ん) | نادرست (بدون ん) | شنیدن |
| --- | --- | --- |
| かんこく — کان‌کوکو (کره)، ۴ مورا | かこく — واژه نیست | کانْ…کو — ん کامل ادا می‌شود |
| かんこくじん — کان‌کوکوجین (کره‌ای) | かここじん — واژه نیست | همان ん، داخل واژهٔ ملیت |


## بلوک 3 · `blk-l2-engage-1` — exercise (تمرین)
```yaml blk:blk-l2-engage-1
kind: exercise
id: blk-l2-engage-1
exerciseIds:
  - ex-fm01-l2-engage-1
```

### سؤال `ex-fm01-l2-engage-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l2-engage-1
op: keep
id: ex-fm01-l2-engage-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-nasal-mora
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'گوش بده: واژهٔ «کره» را با کدام شکل شنیدی؟'
promptJa: null
promptJaReading: null
audio:
  unit: word-form
  text: かんこく
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: かんこく
  - id: b
    label: かこく
  - id: c
    label: かここ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: かこく مورای خیشومی ん را جا انداخته — «کاکوک» باقی می‌ماند.
  c: かここ مورای پایانی く را جا انداخته — شنیده‌شده کامل بود.
feedback:
  f1Fa: شنیده‌شده چهار مورا داشت — یکی از آن‌ها صدای خیشومی بود.
  f2HintFa: 'قاعدهٔ همین درس: ん یک مورای کامل است، وسطِ همین واژه.'
  f3ExplainFa: かんこく = kankoku = کره — با مورای خیشومی ん.
assessmentRole: practice
referenceBlockId: blk-l2-nm-rule
```
- هدف: `voc-kankokujin` + `listen-nasal-mora`
- صوت: صوت مستقل فرمِ かんこく (خانوادهٔ voc-kankokujin)
- Hint (F2): قاعدهٔ همین درس: ん یک مورای کامل است، وسطِ همین واژه.

## بلوک 4 · `blk-l2-drill-1` — exercise (تمرین)
```yaml blk:blk-l2-drill-1
kind: exercise
id: blk-l2-drill-1
exerciseIds:
  - ex-fm01-l2-aud-1
```

### سؤال `ex-fm01-l2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-l2-aud-1
op: keep
id: ex-fm01-l2-aud-1
type: audio-meaning
targetSkill: listening
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
  - listen-final-intonation
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: 'گوش بده (خط ۹): یامادا چه نوع جمله‌ای گفت؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: خبر ساده
  - id: b
    label: پرسش با も
  - id: c
    label: نفی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: خبرِ ساده آهنگِ پایینی دارد — این جمله بالا تمام شد و か داشت.
  c: نفی با では ありません می‌آید — این جمله پرسشِ か داشت.
feedback:
  f1Fa: آهنگ پایانی بالا + ですか = پرسش.
  f2HintFa: دربارهٔ کیم و شبیه‌بودن به سورا.
  f3ExplainFa: キムさんも ちゅうごくじんですか = پرسش با も.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen` + `listen-final-intonation`
- صوت: —
- Hint (F2): دربارهٔ کیم و شبیه‌بودن به سورا.

## بلوک 5 · `blk-l2-drill-2` — exercise (تمرین)
```yaml blk:blk-l2-drill-2
kind: exercise
id: blk-l2-drill-2
exerciseIds:
  - ex-fm01-l2-who-1
  - ex-fm01-l2-mp-1
```

### سؤال `ex-fm01-l2-who-1` — speaker-identify (چه کسی گفت (صوت)) · d۲ · practice
```yaml ex:ex-fm01-l2-who-1
op: keep
id: ex-fm01-l2-who-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - voc-kankokujin
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: 'گوش بده: این ردِّ مؤدبانه را چه کسی می‌گوید؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l10
options:
  - id: a
    label: سورا
  - id: b
    label: یامادا
  - id: c
    label: کیم
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: یامادا همان کسی است که فرضِ غلط را ساخت — اصلاح از او نیست.
  c: کیم خودش تازه رسیده و در پایان می‌آید — این اصلاح از کسی دیگر است.
feedback:
  f1Fa: کسی که همکلاسی‌اش را معرفی می‌کند.
  f2HintFa: این رد دربارهٔ کیم است — پس خودِ کیم نیست.
  f3ExplainFa: سورا فرض یامادا را اصلاح می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `voc-kankokujin` · `gr-dewa-arimasen`
- صوت: —
- Hint (F2): این رد دربارهٔ کیم است — پس خودِ کیم نیست.

### سؤال `ex-fm01-l2-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l2-mp-1
op: keep
id: ex-fm01-l2-mp-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-nasal-mora
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: 'گوش بده: کدام ملیت را شنیدی؟ (تفاوت ん خیشومی)'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
  - id: a
    label: かここじん
  - id: b
    label: かんこくじん (کره‌ای)
  - id: c
    label: かんこじん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: かここじん مورای خیشومی ん را جا انداخته — «کاکوجین» باقی می‌ماند.
  c: かんこじん مورای く را جا انداخته — شنیده‌شده کامل بود.
feedback:
  f1Fa: شنیده‌شده شش مورا داشت — مورای خیشومی وسطش کامل ادا شد.
  f2HintFa: یک مورای خیشومی در میانه هست.
  f3ExplainFa: かんこくじん = kankokujin — بدون ん واژهٔ دیگری می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-kankokujin` + `listen-nasal-mora`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): یک مورای خیشومی در میانه هست.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-16-grammar-kara.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-16-grammar-kara
  type: grammar
  order: 16
  core: true
  prerequisites:
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l12
  objectiveCode: origin-statement
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-kara-kimashita
titleFa: خاستگاه — 〜から きました
objectiveFa: 'بگو از کجا آمده‌ای: かんこくから きました / イランから きました'
knowledge:
  taughtHere:
    - gr-kara-kimashita
    - origin-statement
  cumulativeBeforeCount: 321
  cumulativeCount: 290
---

# ایستگاه ۱۶ — خاستگاه — 〜から きました

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: بگو از کجا آمده‌ای: かんこくから きました / イランから きました
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `gr-kara-kimashita` · `origin-statement`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g5-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g5-dialogue
kind: dialogue-player
id: blk-g5-dialogue
focusLineRefs:
  - s-first-meeting-01-l12
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g5-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g5-discovery
kind: guided-discovery
id: blk-g5-discovery
displayLineRef: s-first-meeting-01-l12
highlightSurfaces:
  - かんこくから
  - きました
questionFa: در «از کره آمدم»، جای から کجاست؟
options:
  - id: a
    label: بعد از مکان، قبل از فعل
  - id: b
    label: اول جمله، قبل از مکان
  - id: c
    label: آخر جمله
assessesConcepts:
  - sov-bridge-persian
correctOptionId: a
explainFa: 'かんこく + から + きました = مکان + «از» + «آمد» — برعکس فارسی که «از» قبل از مکان می‌آید: ژاپنی می‌گوید «کره‌از آمدم».'
```

## بلوک 3 · `blk-g5-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g5-rule
kind: rule-card
id: blk-g5-rule
patternJa: 〜から きました
titleFa: خاستگاه
bodyFa: '[مکان] から きました = از [مکان] آمده‌ام. から بعد از مکان می‌نشیند و ました یعنی کار در گذشته انجام شده. هویت با です، خاستگاه با 〜から きました — دو کار متفاوت، هر دو درست.'
structureTable:
  headers:
    - هویت (です)
    - خاستگاه (から きました)
  rows:
    - - かんこくじんです (کره‌ای است)
      - かんこくから きました (از کره آمده)
persianBridgeFa: 'فارسی: «از تهران آمدم» — ژاپنی همان را برعکس می‌چیند: «تهران-از آمدم». فعل آخر است، مثل همیشه.'
```

جدول ساختار (dir=rtl):

| هویت (です) | خاستگاه (から きました) |
| --- | --- |
| かんこくじんです (کره‌ای است) | かんこくから きました (از کره آمده) |


## بلوک 4 · `blk-g5-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g5-examples
kind: example-set
id: blk-g5-examples
examples:
  - id: g5-ex-1
    role: anchor
    ja: かんこくから きました。
    reading: kankoku kara kimashita.
    fa: از کره آمده‌ام.
    whyFa: از مکالمه (خط ۱۲) — جملهٔ ورود کیم.
    lineRef: s-first-meeting-01-l12
  - id: g5-ex-2
    role: near
    ja: イランから きました。
    reading: iran kara kimashita.
    fa: از ایران آمده‌ام.
    whyFa: جملهٔ خودِ تو!
  - id: g5-ex-3
    role: varied
    ja: とうきょうから きました。
    reading: tookyoo kara kimashita.
    fa: از توکیو آمده‌ام. (とうきょう = توکیو)
    whyFa: شهر هم می‌نشیند، فقط کشور نه.
```

## بلوک 5 · `blk-g5-drill` — exercise (تمرین)
```yaml blk:blk-g5-drill
kind: exercise
id: blk-g5-drill
exerciseIds:
  - ex-fm01-l2-gist-1
  - ex-fm01-g5-order-1
  - ex-fm01-g5-prod-1
```

### سؤال `ex-fm01-l2-gist-1` — gist-select (جست مکالمه) · d۲ · practice
```yaml ex:ex-fm01-l2-gist-1
op: keep
id: ex-fm01-l2-gist-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-kara-kimashita
  - chrk-hajimemashite
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: 'گوش بده (خط ۱۲): کیم چه کرد؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l12
options:
  - id: a
    label: سفارش نوشیدنی داد
  - id: b
    label: خودش را کامل معرفی کرد و گفت از کره آمده
  - id: c
    label: از یامادا دربارهٔ علی پرسید
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: سفارش نوشیدنی نیست — یک آیینِ معرفی کامل شنیدید.
  c: این معرفیِ خودِ کیم است — پرسشی دربارهٔ علی در کار نیست.
feedback:
  f1Fa: 'معرفی کاملِ تازه‌وارد است: نام + خاستگاه + یوروشیکو.'
  f2HintFa: はじめまして را که شنیدی، معرفی است.
  f3ExplainFa: はじめまして、キムです。かんこくから きました。
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-kara-kimashita` · `chrk-hajimemashite`
- صوت: —
- Hint (F2): はじめまして را که شنیدی، معرفی است.

### سؤال `ex-fm01-g5-order-1` — word-order (چیدن قطعه‌ها به ترتیب) · d۲ · practice
```yaml ex:ex-fm01-g5-order-1
op: keep
id: ex-fm01-g5-order-1
type: word-order
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: 'بچین: «از کره آمدم»'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: k1
    ja: かんこくから
  - id: k2
    ja: きました
correctOrder:
  - k1
  - k2
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: مکان + から، بعد فعل.
  f2HintFa: 'برعکس فارسی: تکهٔ مکان + «از» اولِ جملهٔ ژاپنی می‌نشیند و فعل همیشه آخر.'
  f3ExplainFa: かんこくから きました = از کره آمدم.
assessmentRole: practice
referenceBlockId: blk-g5-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): برعکس فارسی: تکهٔ مکان + «از» اولِ جملهٔ ژاپنی می‌نشیند و فعل همیشه آخر.

### سؤال `ex-fm01-g5-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g5-prod-1
op: keep
id: ex-fm01-g5-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: 'بساز: «از ایران آمده‌ام»'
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
  - id: i1
    ja: イランから
  - id: i2
    ja: きました
acceptedChipOrder:
  - i1
  - i2
distractorRationaleFa: null
feedback:
  f1Fa: دو تکه کافی است.
  f2HintFa: اول تکهٔ مکان، بعد فعلِ گذشتهٔ «آمدن».
  f3ExplainFa: イランから きました = از ایران آمدم — جملهٔ خودت!
assessmentRole: practice
referenceBlockId: blk-g5-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): اول تکهٔ مکان، بعد فعلِ گذشتهٔ «آمدن».


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-17-practice.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-17-practice
  type: practice
  order: 17
  core: true
  prerequisites:
    - stn-fm01-16-grammar-kara
    - stn-fm01-15-listen
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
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
titleFa: تمرین — درهم‌آمیزی دو بخش
objectiveFa: 'الگوهای هر دو بخش را کنار هم بازیابی کن: は/も · ですか/ではありません · خاستگاه'
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 323
  cumulativeCount: 288
---

# ایستگاه ۱۷ — تمرین — درهم‌آمیزی دو بخش

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: الگوهای هر دو بخش را کنار هم بازیابی کن: は/も · ですか/ではありません · خاستگاه
- پیش‌نیازها (محافظت‌شده): `stn-fm01-16-grammar-kara` · `stn-fm01-15-listen`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p2-c1` — exercise (تمرین)
```yaml blk:blk-p2-c1
kind: exercise
id: blk-p2-c1
exerciseIds:
  - ex-fm01-p2-c1-decode-1
  - ex-fm01-p2-c1-decode-2
```

### سؤال `ex-fm01-p2-c1-decode-1` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-p2-c1-decode-1
op: keep
id: ex-fm01-p2-c1-decode-1
type: kana-decode
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts:
  - voc-daigaku
lineRef: null
difficulty: 1
promptFa: 'گرم‌کردن — واژهٔ «دانشگاه» را بخوان:'
promptJa: だいがく
promptJaReading: daigaku
audio: null
audioLineRef: null
options:
  - id: a
    label: daigaki
  - id: b
    label: digaku
  - id: c
    label: daigaku
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پایان واژه く است، نه き — «داایگاکی» نیست.
  b: だい واکهٔ کشیده دارد (دای) — digaku آن را کوتاه کرده.
feedback:
  f1Fa: 'موراها را کامل بگو: だいがく (دایگاکو).'
  f2HintFa: だ+い+が+く.
  f3ExplainFa: だいがく = daigaku = دانشگاه.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): だ+い+が+く.

### سؤال `ex-fm01-p2-c1-decode-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-fm01-p2-c1-decode-2
op: keep
id: ex-fm01-p2-c1-decode-2
type: kana-decode
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - voc-kankokujin
lineRef: null
difficulty: 2
promptFa: 'گرم‌کردن — واژهٔ «کره‌ای» را بخوان:'
promptJa: かんこくじん
promptJaReading: kankokujin
audio: null
audioLineRef: null
options:
  - id: a
    label: kankokujin
  - id: b
    label: kakokujin
  - id: c
    label: kankojin
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ん را نیفکن!
  c: く را رها نکن.
feedback:
  f1Fa: 'موراها را کامل بگو: かんこくじん (کان‌کوکوجین).'
  f2HintFa: か+ん+こ+く+じ+ん.
  f3ExplainFa: かんこくじん = kankokujin = کره‌ای.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-kankokujin`
- صوت: —
- Hint (F2): か+ん+こ+く+じ+ん.

## بلوک 2 · `blk-p2-c2` — exercise (تمرین)
```yaml blk:blk-p2-c2
kind: exercise
id: blk-p2-c2
exerciseIds:
  - ex-fm01-p2-c2-cloze-1
  - ex-fm01-p2-c2-guide-1
  - ex-fm01-p2-c2-prod-1
  - ex-fm01-p2-c2-prod-2
```

### سؤال `ex-fm01-p2-c2-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-p2-c2-cloze-1
op: keep
id: ex-fm01-p2-c2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: «من هم ایرانی‌ام» — جای خالی؟
promptJa: わたし___ イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: も
  - id: c
    label: ね
correctOptionId: b
clozeTokens:
  - わたし
  - null
  - イランじんです
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: は معنی «هم» ندارد.
  c: ね تأکید است، جای موضوع نیست.
feedback:
  f1Fa: معنی «هم» با も ساخته می‌شود.
  f2HintFa: مثل کیم/سورا — به همان گروه اضافه شدن.
  f3ExplainFa: わたしも イランじんです = من هم ایرانی‌ام.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): مثل کیم/سورا — به همان گروه اضافه شدن.

### سؤال `ex-fm01-p2-c2-guide-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p2-c2-guide-1
op: keep
id: ex-fm01-p2-c2-guide-1
type: produce-template
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - gr-desu-identity
lineRef: null
difficulty: 2
promptFa: گرم‌کردنِ معرفی — «از آشنایی خوشبختم؛ من استاد هستم.»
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
  - id: gs1
    ja: はじめまして、
  - id: gs2
    ja: わたしは
  - id: gs3
    ja: せんせいです。
acceptedChipOrder:
  - gs1
  - gs2
  - gs3
distractorRationaleFa: null
feedback:
  f1Fa: 'سه تکه: آیینِ آشنایی + موضوع + هویت.'
  f2HintFa: فرمولِ آشنایی را اول بگذار.
  f3ExplainFa: はじめまして、わたしは せんせいです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `self-intro-production` + `gr-desu-identity`
- صوت: —
- Hint (F2): فرمولِ آشنایی را اول بگذار.

### سؤال `ex-fm01-p2-c2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-p2-c2-prod-1
op: keep
id: ex-fm01-p2-c2-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: 'بساز: «[او] استاد دانشگاه نیست. دانشجو است.»'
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
  - id: x1
    ja: だいがくの せんせいでは
  - id: x2
    ja: ありません
  - id: x3
    ja: がくせいです
acceptedChipOrder:
  - x1
  - x2
  - x3
distractorRationaleFa: {}
feedback:
  f1Fa: نفی کامل + خبر درست.
  f2HintFa: اول تکه‌های «نیست»، بعد هویتِ درست.
  f3ExplainFa: だいがくの せんせいでは ありません。がくせいです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): اول تکه‌های «نیست»، بعد هویتِ درست.

### سؤال `ex-fm01-p2-c2-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-p2-c2-prod-2
op: keep
id: ex-fm01-p2-c2-prod-2
type: produce-template
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - gr-desu-identity
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 3
promptFa: 'معرفی کامل خودت را بساز: «[من] ایرانی‌ام. از ایران آمده‌ام.»'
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
  - id: si1
    ja: わたしは
  - id: si2
    ja: イランじんです。
  - id: si3
    ja: イランから
  - id: si4
    ja: きました。
acceptedChipOrder:
  - si1
  - si2
  - si3
  - si4
distractorRationaleFa: {}
feedback:
  f1Fa: 'دو جمله: هویت + خاستگاه.'
  f2HintFa: اول です، بعد きました.
  f3ExplainFa: わたしは イランじんです。イランから きました。
assessmentRole: practice
referenceBlockId: null
```
- هدف: `self-intro-production` + `gr-desu-identity` · `gr-kara-kimashita`
- صوت: —
- Hint (F2): اول です، بعد きました.

## بلوک 3 · `blk-p2-c3` — exercise (تمرین)
```yaml blk:blk-p2-c3
kind: exercise
id: blk-p2-c3
exerciseIds:
  - ex-fm01-p2-c3-cloze-1
  - ex-fm01-p2-c3-cloze-2
  - ex-fm01-p2-c3-order-1
```

### سؤال `ex-fm01-p2-c3-cloze-1` — cloze (جای‌خالی الگو) · d۳ · practice
```yaml ex:ex-fm01-p2-c3-cloze-1
op: keep
id: ex-fm01-p2-c3-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 3
promptFa: 'میان は と も و پرسش: «آیا یامادا هم استاد است؟»'
promptJa: やまださん___ だいがくの せんせい___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: も + ですか
  - id: b
    label: は + です
  - id: c
    label: も + ですね
correctOptionId: a
clozeTokens:
  - やまださん
  - null
  - だいがくの
  - せんせい
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «هم» لازم است + پرسش لازم است.
  c: ね تأیید است.
feedback:
  f1Fa: 'دو تصمیم: افزوده (も) + نوع جمله (پرسش).'
  f2HintFa: «هم» + آهنگ بالا.
  f3ExplainFa: やまださんも だいがくの せんせいですか.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa` + `gr-mo`
- صوت: —
- Hint (F2): «هم» + آهنگ بالا.

### سؤال `ex-fm01-p2-c3-cloze-2` — cloze (جای‌خالی الگو) · d۳ · practice
```yaml ex:ex-fm01-p2-c3-cloze-2
op: keep
id: ex-fm01-p2-c3-cloze-2
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-desu-identity
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: تأیید یا نفی؟ «علی ایرانی است» / «علی ژاپنی نیست»
promptJa: アリさんは イランじん___。にほんじん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では ありません + です
  - id: b
    label: です + です
  - id: c
    label: です + では ありません
correctOptionId: c
clozeTokens:
  - アリさんは
  - イランじん
  - null
  - 。
  - にほんじん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: برعکس شد!
  b: جملهٔ دوم نفی لازم دارد.
feedback:
  f1Fa: اولی خبر مثبت، دومی نفی.
  f2HintFa: ایرانی است / ژاپنی نیست.
  f3ExplainFa: イランじんです。にほんじんでは ありません。
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen` + `gr-desu-identity`
- صوت: —
- Hint (F2): ایرانی است / ژاپنی نیست.

### سؤال `ex-fm01-p2-c3-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۳ · practice
```yaml ex:ex-fm01-p2-c3-order-1
op: keep
id: ex-fm01-p2-c3-order-1
type: dialogue-order
targetSkill: expression
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
  - chrk-hajimemashite
lineRef: s-first-meeting-01-l12
difficulty: 3
promptFa: معرفی کامل کیم را بچین (خط ۱۲)
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: y1
    ja: はじめまして、キムです。
  - id: y2
    ja: かんこくから きました。
  - id: y3
    ja: よろしく おねがいします。
correctOrder:
  - y1
  - y2
  - y3
chips: null
acceptedChipOrder: null
distractorRationaleFa: {}
feedback:
  f1Fa: 'آیین معرفی: خوشبختم → خاستگاه → یوروشیکو.'
  f2HintFa: خوشبختم → خاستگاه → یوروشیکو.
  f3ExplainFa: はじめまして、キムです。かんこくから きました。よろしく おねがいします。
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-kara-kimashita` + `chrk-hajimemashite`
- صوت: —
- Hint (F2): خوشبختم → خاستگاه → یوروشیکو.

## بلوک 4 · `blk-p2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p2-wrap
kind: wrap-up
id: blk-p2-wrap
titleFa: هر دو بخش تثبیت شد
itemsFa:
  - 'حالا هر دو واحد داری: هویت + پرسش + «هم» + نفی + خاستگاه.'
  - 'گام بعد: بازگشت به کل مکالمه و گیت فهم — «این مکالمه را فهمیدی» منتظر توست.'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-18-integrate.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-18-integrate
  type: integrate
  order: 18
  core: true
  prerequisites:
    - stn-fm01-17-practice
  lineRefs: []
  objectiveCode: self-intro-production
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: null
  fsrsItems: []
titleFa: کاربرد کامل — ردّ فرض و معرفی با خاستگاه
objectiveFa: وقتی میکی حدس می‌زند چینی هستی، مؤدبانه اصلاح کن و خودت را کامل معرفی کن
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 323
  cumulativeCount: 288
---

# ایستگاه ۱۸ — کاربرد کامل — ردّ فرض و معرفی با خاستگاه

- نوع: `integrate` · هسته: بله · زمان: ~۳′
- هدف: وقتی میکی حدس می‌زند چینی هستی، مؤدبانه اصلاح کن و خودت را کامل معرفی کن
- پیش‌نیازها (محافظت‌شده): `stn-fm01-17-practice`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-i2-scene` — character-scene (صحنهٔ ارتباطی)
```yaml blk:blk-i2-scene
kind: character-scene
id: blk-i2-scene
steps:
  - speaker: میکی
    ja: こんにちは！
    reading: konnichiwa!
    fa: سلام!
  - speaker: میکی
    ja: NAMEさんは ちゅうごくじんですか。
    reading: …-san wa chuugokujin desu ka.
    fa: آیا شما چینی هستید؟ — میکی حدسش را می‌گوید…
    userReply:
      kind: template-build
      promptFa: 'ردّ مؤدبانه + معرفی کامل بساز: نه، ایرانی‌ام. از ایران آمده‌ام.'
      chips:
        - id: i2c1
          ja: いいえ、
        - id: i2c2
          ja: わたしは
        - id: i2c3
          ja: イランじんです。
        - id: i2c4
          ja: イランから
        - id: i2c5
          ja: きました。
      acceptedOrders:
        - - i2c1
          - i2c2
          - i2c3
          - i2c4
          - i2c5
        - - i2c2
          - i2c1
          - i2c3
          - i2c4
          - i2c5
  - speaker: میکی
    ja: そうですか！わかりました。
    reading: soo desu ka! wakarimashita.
    fa: آه، می‌فهمم! فهمیدم.
```

گام‌های صحنه:

1. **میکی**: こんにちは！［konnichiwa!］ — سلام!
2. **میکی**: NAMEさんは ちゅうごくじんですか。［…-san wa chuugokujin desu ka.］ — آیا شما چینی هستید؟ — میکی حدسش را می‌گوید…
   - پاسخ کاربر (template-build) — chips: いいえ、(`i2c1`) · わたしは(`i2c2`) · イランじんです。(`i2c3`) · イランから(`i2c4`) · きました。(`i2c5`)
3. **میکی**: そうですか！わかりました。［soo desu ka! wakarimashita.］ — آه، می‌فهمم! فهمیدم.

## بلوک 2 · `blk-i2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i2-wrap
kind: wrap-up
id: blk-i2-wrap
titleFa: کاربرد کامل شد!
itemsFa:
  - いいえ、わたしは イランじんです。イランから きました。 — جملهٔ کاملاً شخصی‌ات.
  - حالا برگرد به مکالمهٔ کامل و در گیت فهم ثابت کن که همه‌چیز را می‌فهمی.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-opt-countries.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-opt-countries
  type: deepdive
  order: 19
  core: false
  prerequisites:
    - stn-fm01-02-vocab
  lineRefs:
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: country-pattern
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: کشورها و زبان‌ها (اختیاری)
objectiveFa: الگوی 〜じん را با کشورهای بیشتر تمرین کن — پیش‌نمایش 〜ご
knowledge:
  taughtHere:
    - country-pattern
  cumulativeBeforeCount: 323
  cumulativeCount: 289
---

# ایستگاه ۱۹ — کشورها و زبان‌ها (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۳′
- هدف: الگوی 〜じん را با کشورهای بیشتر تمرین کن — پیش‌نمایش 〜ご
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab`
- خطوط مکالمه: `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `country-pattern`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-od1-table` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-od1-table
kind: example-set
id: blk-od1-table
examples:
  - id: od1-ex-1
    role: anchor
    ja: にほんじん
    reading: nihonjin
    fa: ژاپنی — にほん + じん
    whyFa: الگوی پایه.
    lineRef: s-first-meeting-01-l3
  - id: od1-ex-2
    role: varied
    ja: かんこくじん
    reading: kankokujin
    fa: کره‌ای — かんこく + じん
    whyFa: 'جدول کشور: نام کشور + じん.'
    lineRef: s-first-meeting-01-l10
  - id: od1-ex-3
    role: varied
    ja: アメリカじん
    reading: amerika-jin
    fa: آمریکایی
    whyFa: کشورهای خارجی با کاتاکانا.
  - id: od1-ex-4
    role: varied
    ja: にほんご
    reading: nihongo
    fa: 'زبان ژاپنی — پیش‌نمایش: 〜ご = زبان'
    whyFa: این الگو بعداً می‌آید؛ فعلاً فقط بشناس!
```

## بلوک 2 · `blk-od1-drill` — exercise (تمرین)
```yaml blk:blk-od1-drill
kind: exercise
id: blk-od1-drill
exerciseIds:
  - ex-fm01-od1-resp-1
  - ex-fm01-od1-prod-1
```

### سؤال `ex-fm01-od1-resp-1` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od1-resp-1
op: keep
id: ex-fm01-od1-resp-1
type: response-select
targetSkill: vocab
targetConcept: country-pattern
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: با الگوی 〜じん، «آمریکایی» چطور می‌شود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: アメリカじん
  - id: b
    label: アメリカご
  - id: c
    label: アメリカさん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 〜ご یعنی «زبانِ» — زبانِ آمریکا انگلیسی است؛ این‌جا دنبالِ «آمریکایی» هستی.
  c: さん برای اسامی اشخاص است.
feedback:
  f1Fa: 'الگو: نام کشور + じん.'
  f2HintFa: にほん + じん = にほんじん — همان الگو.
  f3ExplainFa: アメリカじん = آمریکایی.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): にほん + じん = にほんじん — همان الگو.

### سؤال `ex-fm01-od1-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od1-prod-1
op: keep
id: ex-fm01-od1-prod-1
type: produce-template
targetSkill: production
targetConcept: country-pattern
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: 'ملیت خودت را بساز: «من ایرانی‌ام»'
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
  - id: cp1
    ja: わたしは
  - id: cp2
    ja: イランじん
  - id: cp3
    ja: です
acceptedChipOrder:
  - cp1
  - cp2
  - cp3
distractorRationaleFa: null
feedback:
  f1Fa: سه چیپ کافی است.
  f2HintFa: 'سه تکه: موضوع + ملیت + پایان‌بندی — الگوی هر معرفی این فصل.'
  f3ExplainFa: わたしは イランじんです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): سه تکه: موضوع + ملیت + پایان‌بندی — الگوی هر معرفی این فصل.

## بلوک 3 · `blk-od1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od1-wrap
kind: wrap-up
id: blk-od1-wrap
titleFa: الگوی 〜じん مال تو شد
itemsFa:
  - نام کشور + じん = اهلِ آن کشور — にほんじん、かんこくじん、アメリカじん.
  - 'پیش‌نمایشِ فردا: نام کشور + ご = زبانِ آن کشور — にほんご.'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-opt-review-desu.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-opt-review-desu
  type: review
  order: 20
  core: false
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l8
  objectiveCode: identity-statement
  teachesConcepts: null
  estMinutes: 2
  estLoad: light
  completion:
    kind: viewed
  mastery: null
  introducesGlyphs: null
  fsrsItems: []
titleFa: مثال‌های محوشوندهٔ は+です (اختیاری)
objectiveFa: ۴ بافت تازه با جای‌خالی — الگو را خودت کامل کن
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 324
  cumulativeCount: 288
---

# ایستگاه ۲۰ — مثال‌های محوشوندهٔ は+です (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۲′
- هدف: ۴ بافت تازه با جای‌خالی — الگو را خودت کامل کن
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-or1-faded` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-or1-faded
kind: example-set
id: blk-or1-faded
examples:
  - id: or1-ex-1
    role: faded
    ja: ミキさんは ___です。
    reading: miki-san wa … desu.
    fa: میکی … است.
    whyFa: با یک واژهٔ این فصل پر کن.
    selfExplainFa: 'بلند بگو: مثلاً にほんじん!'
  - id: or1-ex-2
    role: faded
    ja: やまださんは ___です。
    reading: yamada-san wa … desu.
    fa: یامادا … است.
    whyFa: شغل یا هویت — آزاد انتخاب کن.
    selfExplainFa: 'با آموخته‌ها: にほんじん! — یامادا خودش در خط ۳ گفت.'
  - id: or1-ex-3
    role: faded
    ja: アリさんは ___の せんせいです。
    reading: ari-san wa … no sensee desu.
    fa: علی استادِ … است.
    whyFa: واژهٔ مکان را پر کن — علی کجا درس می‌دهد؟
    selfExplainFa: だいがく！
  - id: or1-ex-4
    role: faded
    ja: わたしは ___です。
    reading: watashi wa … desu.
    fa: من … هستم.
    whyFa: جای توست — هویت خودت.
    selfExplainFa: مثلاً せんせい! یا هر واژهٔ آموخته — انتخاب با تو.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-opt-jobs.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-opt-jobs
  type: deepdive
  order: 21
  core: false
  prerequisites:
    - stn-fm01-13-grammar-dewa
  lineRefs:
    - s-first-meeting-01-l8
  objectiveCode: jobs-recognition
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: شغل‌ها (اختیاری)
objectiveFa: ۵ واژهٔ شغل را بشناس تا شغل خودت را بگویی — فقط با انتخاب صریح تو کارت می‌شود
knowledge:
  taughtHere:
    - jobs-recognition
  cumulativeBeforeCount: 324
  cumulativeCount: 289
---

# ایستگاه ۲۱ — شغل‌ها (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۳′
- هدف: ۵ واژهٔ شغل را بشناس تا شغل خودت را بگویی — فقط با انتخاب صریح تو کارت می‌شود
- پیش‌نیازها (محافظت‌شده): `stn-fm01-13-grammar-dewa`
- خطوط مکالمه: `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `jobs-recognition`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-od2-jobs` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-od2-jobs
kind: example-set
id: blk-od2-jobs
examples:
  - id: od2-ex-1
    role: varied
    ja: がくせい
    reading: gakusee
    fa: دانشجو
    whyFa: わたしは がくせいです = من دانشجوام.
  - id: od2-ex-2
    role: varied
    ja: エンジニア
    reading: enjinia
    fa: مهندس
    whyFa: واژهٔ خارجی با کاتاکانا — از فصل کانا می‌شناسی‌اش!
  - id: od2-ex-3
    role: varied
    ja: いしゃ
    reading: isha
    fa: پزشک
    whyFa: い (پزشکی) + しゃ (کار).
  - id: od2-ex-4
    role: varied
    ja: かいしゃいん
    reading: kaishain
    fa: کارمند شرکت
    whyFa: かいしゃ (شرکت) + いん (عضو).
  - id: od2-ex-5
    role: varied
    ja: だいがくの せんせい
    reading: daigaku no sensee
    fa: استاد دانشگاه
    whyFa: شغل علی — ترکیب با の.
    lineRef: s-first-meeting-01-l8
  - id: od2-ex-6
    role: faded
    ja: わたしは ___です。
    reading: watashi wa … desu.
    fa: من … هستم.
    whyFa: شغل خودت را بگذار!
    selfExplainFa: エンジニアです！ یا がくせいです！
```

## بلوک 2 · `blk-od2-drill` — exercise (تمرین)
```yaml blk:blk-od2-drill
kind: exercise
id: blk-od2-drill
exerciseIds:
  - ex-fm01-od2-resp-1
  - ex-fm01-od2-resp-2
  - ex-fm01-od2-prod-1
```

### سؤال `ex-fm01-od2-resp-1` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od2-resp-1
op: keep
id: ex-fm01-od2-resp-1
type: response-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: «エンジニア» یعنی چه؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: پزشک
  - id: b
    label: مهندس
  - id: c
    label: کارمند شرکت
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پزشک = いしゃ.
  c: کارمند شرکت = かいしゃいん.
feedback:
  f1Fa: واژه‌ای خارجی با کاتاکانا — نام یک شغل فنی.
  f2HintFa: صدای «انجینیر» انگلیسی.
  f3ExplainFa: エンジニア = مهندس.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): صدای «انجینیر» انگلیسی.

### سؤال `ex-fm01-od2-resp-2` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od2-resp-2
op: keep
id: ex-fm01-od2-resp-2
type: response-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: «かいしゃいん» یعنی چه؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کارمند شرکت
  - id: b
    label: پزشک
  - id: c
    label: مدیر کافه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: پزشک = いしゃ.
  c: استاد دانشگاه = だいがくの せんせい — شغلِ علی.
feedback:
  f1Fa: かいしゃ (شرکت) + いん (عضو).
  f2HintFa: واژه‌ای مرکب از «شرکت» و «عضو».
  f3ExplainFa: かいしゃいん = کارمند شرکت.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): واژه‌ای مرکب از «شرکت» و «عضو».

### سؤال `ex-fm01-od2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od2-prod-1
op: keep
id: ex-fm01-od2-prod-1
type: produce-template
targetSkill: production
targetConcept: jobs-recognition
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: 'شغل خودت را بگو: «من مهندسم»'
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
  - id: jb1
    ja: わたしは
  - id: jb2
    ja: エンジニア
  - id: jb3
    ja: です
acceptedChipOrder:
  - jb1
  - jb2
  - jb3
distractorRationaleFa: null
feedback:
  f1Fa: 'سه تکه: موضوع + شغل + پایان‌بندی.'
  f2HintFa: مثل معرفی یامادا و علی — همان الگوی آشنا.
  f3ExplainFa: わたしは エンジニアです.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): مثل معرفی یامادا و علی — همان الگوی آشنا.

## بلوک 3 · `blk-od2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od2-wrap
kind: wrap-up
id: blk-od2-wrap
titleFa: شغلی برای خودت داری
itemsFa:
  - '۵ واژهٔ شغل: がくせい · エンジニア · いしゃ · かいしゃいん · だいがくの せんせい.'
  - 'الگوی گفتنش همان است: わたしは 〜です.'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-opt-drill.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-opt-drill
  type: review
  order: 22
  core: false
  prerequisites:
    - stn-fm01-17-practice
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
    - s-first-meeting-01-l9
  objectiveCode: identity-question
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: دریل تمایزی (اختیاری)
objectiveFa: 'جفت‌های مرگبار فصل را جدا کن: ですか/ですね · は/も · صداهای کشیده'
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 325
  cumulativeCount: 288
---

# ایستگاه ۲۲ — دریل تمایزی (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۳′
- هدف: جفت‌های مرگبار فصل را جدا کن: ですか/ですね · は/も · صداهای کشیده
- پیش‌نیازها (محافظت‌شده): `stn-fm01-17-practice`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-or2-drill` — exercise (تمرین)
```yaml blk:blk-or2-drill
kind: exercise
id: blk-or2-drill
exerciseIds:
  - ex-fm01-or2-cloze-1
  - ex-fm01-or2-cloze-2
  - ex-fm01-or2-mp-1
```

### سؤال `ex-fm01-or2-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-or2-cloze-1
op: keep
id: ex-fm01-or2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
  - gr-desu-identity
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: 'تمایز: تأیید (خط ۵، جملهٔ اول) با چه چیزی تمام می‌شود؟'
promptJa: ソラさん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですか
  - id: b
    label: です
  - id: c
    label: ですね
correctOptionId: c
clozeTokens:
  - ソラさん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پرسش می‌سازد — این‌جا تأیید می‌خواهی.
  b: خبر ساده است — یامادا شنیده‌اش را تأیید می‌کند.
feedback:
  f1Fa: یامادا شنیده‌اش را تأیید می‌کند — پایان‌بندیِ تأیید.
  f2HintFa: «پس سورا هستید…»
  f3ExplainFa: ソラさんですね — تأییدِ شنیده‌ها.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa` + `gr-desu-identity`
- صوت: —
- Hint (F2): «پس سورا هستید…»

### سؤال `ex-fm01-or2-cloze-2` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-or2-cloze-2
op: keep
id: ex-fm01-or2-cloze-2
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
  - gr-desu-identity
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: 'تمایز は/も: «کیم هم (مثل سورا) چینی است؟»'
promptJa: キムさん___ ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: も
  - id: c
    label: ね
correctOptionId: b
clozeTokens:
  - キムさん
  - null
  - ちゅうごくじんですか
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: は فقط موضوع را علامت می‌زند — «هم» نمی‌دهد.
  c: ね تأکید است.
feedback:
  f1Fa: معنی «هم» با も ساخته می‌شود.
  f2HintFa: مثل سورا بودن → も.
  f3ExplainFa: キムさんも ちゅうごくじんですか.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-mo` + `gr-desu-identity`
- صوت: —
- Hint (F2): مثل سورا بودن → も.

### سؤال `ex-fm01-or2-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-or2-mp-1
op: keep
id: ex-fm01-or2-mp-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-sensee
assessesConcepts:
  - listen-vowel-length
lineRef: s-first-meeting-01-l8
difficulty: 3
promptFa: 'دریل تمایزی: کدام؟'
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-sensee
audioLineRef: null
options:
  - id: a
    label: せんせ
  - id: b
    label: せんせい
  - id: c
    label: せんせえ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: مورای آخر («ای») جا افتاده — «سِنسِ» واژهٔ ژاپنی نیست.
  c: کشش با «اِ» نوشته شد (せんせえ)؛ در این واژه کشش با «ی» نوشته می‌شود (え+い).
feedback:
  f1Fa: واکهٔ پایانی بلند بود — شنیده‌شده چهار مورا داشت.
  f2HintFa: せ+ん+せ+い — چهار مورا.
  f3ExplainFa: せんせい = sensee = استاد.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): せ+ん+せ+い — چهار مورا.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-23-kanji.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: unit-02-2-kimu-san-no-shookai
station:
  slug: stn-fm01-23-kanji
  type: kanji
  order: 23
  core: true
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
    - s-first-meeting-01-l10
  objectiveCode: OBJ-FM01-KANJI-JIN-KUNI
  teachesConcepts:
    - kanji-jin-in-nationalities
    - kanji-kuni-in-countries
  estMinutes: 7
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - kj-rec-kj-4eba
    - kj-wri-kj-4eba
    - kj-rec-kj-56fd
    - kj-wri-kj-56fd
titleFa: کانجی‌های 人 و 国 — شکل نوشتاری ملیت‌ها
objectiveFa: 'دو کانجیِ نهفته در واژه‌های ملیتی که یاد گرفتی (日本人، 中国人، イラン人، 韓国人) را بشناس: شکل، معنا، اجزا، خوانش درون واژه و ترتیب نوشتن'
knowledge:
  taughtHere:
    - OBJ-FM01-KANJI-JIN-KUNI
    - kanji-jin-in-nationalities
    - kanji-kuni-in-countries
    - kj-4eba
    - kj-56fd
  cumulativeBeforeCount: 325
  cumulativeCount: 293
---

# ایستگاه ۲۳ — کانجی‌های 人 و 国 — شکل نوشتاری ملیت‌ها

- نوع: `kanji` · هسته: بله · زمان: ~۷′
- هدف: دو کانجیِ نهفته در واژه‌های ملیتی که یاد گرفتی (日本人، 中国人، イラン人، 韓国人) را بشناس: شکل، معنا، اجزا، خوانش درون واژه و ترتیب نوشتن
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l8` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `OBJ-FM01-KANJI-JIN-KUNI` · `kanji-jin-in-nationalities` · `kanji-kuni-in-countries` · `kj-4eba` · `kj-56fd`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `sc-kanji-intro` — scene (کارت صحنه)
```yaml blk:sc-kanji-intro
kind: scene
id: sc-kanji-intro
titleFa: دو کانجی که تا حالا دیده‌ای
bodyFa: 'چهار واژهٔ ملیت این فصل — 日本人 (にほんじん)، 中国人 (ちゅうごくじん)، イラン人 (イランじん) و 韓国人 (かんこくじん) — همه از دو کانجی مشترک ساخته شده‌اند: 人 (انسان) و 国 (کشور). تا حالا صدایشان را شنیدی و معنی‌شان را یاد گرفتی؛ حالا خودِ شکل‌ها را جدا می‌کنیم.'
```

## بلوک 2 · `kcard-jin` — kanji-card (کارت کانجی)
```yaml blk:kcard-jin
kind: kanji-card
id: kcard-jin
kanjiId: kj-4eba
anchorWordIds:
  - voc-nihonjin
  - voc-chuugokujin
  - voc-iranjin
  - voc-kankokujin
noteFa: '人 یعنی «انسان/شخص». کانجی تصویری است: دو ضربه که از بالا شروع می‌شوند و به پایین باز می‌شوند — مثل دو پای آدمی که راه می‌رود (K1+K2 ادغام‌شده: کانجی ساده، جزء مستقل ندارد). این کانجی آخرِ همهٔ ملیت‌های این فصل می‌نشیند و «بودنِ آدمِ آن سرزمین» را می‌سازد: 日本人 = ژاپنی، 中国人 = چینی، イラン人 = ایرانی، 韓国人 = کره‌ای. با 入 (ورود) قاطی‌اش نکن — ضربه‌های 入 پایین‌تر همدیگر را قطع می‌کنند؛ دو پای 人 هیچ‌وقت همدیگر را قطع نمی‌کنند.'
```
→ حقایق کانجی در `reference/kanji.md`

## بلوک 3 · `blk-ex-kanji-jin-shape` — exercise (تمرین)
```yaml blk:blk-ex-kanji-jin-shape
kind: exercise
id: blk-ex-kanji-jin-shape
exerciseIds:
  - ex-fm01-kj-jin-shape
```

### سؤال `ex-fm01-kj-jin-shape` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-kj-jin-shape
op: keep
id: ex-fm01-kj-jin-shape
type: meaning-select
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: این کانجی چه معنایی دارد؟
promptJa: 人
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: سرزمین، کشور
  - id: b
    label: یادگیری، درس
  - id: c
    label: انسان، شخص
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این معنای 国 است — کانجیِ دیگرِ همین ایستگاه؛ 人 یعنی خودِ آدم.
  b: یادگیری/درس معنای واژه‌های دیگری از فصل‌های بعد است — 人 با آن‌ها کاری ندارد.
feedback:
  f1Fa: شکلِ خودِ آدم است — دو ضربهٔ جدا از بالا.
  f2HintFa: 'به شکل نگاه کن: دو ضربه که از بالا شروع می‌شوند و به پایین باز می‌شوند.'
  f3ExplainFa: 人 = انسان/شخص. دو ضربهٔ جدا از بالا؛ همین کانجی آخرِ همهٔ واژه‌های ملیت این فصل می‌نشیند.
assessmentRole: practice
referenceBlockId: kcard-jin
```
- هدف: `kj-4eba`
- صوت: —
- Hint (F2): به شکل نگاه کن: دو ضربه که از بالا شروع می‌شوند و به پایین باز می‌شوند.

## بلوک 4 · `blk-ex-kanji-jin-reading` — exercise (تمرین)
```yaml blk:blk-ex-kanji-jin-reading
kind: exercise
id: blk-ex-kanji-jin-reading
exerciseIds:
  - ex-fm01-kj-jin-reading
```

### سؤال `ex-fm01-kj-jin-reading` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-kj-jin-reading
op: keep
id: ex-fm01-kj-jin-reading
type: audio-meaning
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
  - voc-nihonjin
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: گوش بده — در این واژه، کانجی 人 چه خوانشی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-nihonjin
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: にん
  - id: c
    label: ひと
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: にん خوانشِ دیگری از همین کانجی است که در شمارش آدم‌ها می‌آید (さんにん = سه نفر) — در واژه‌های ملیت، «جین» می‌شنوی.
  c: ひと خوانشی است که وقتی کانجی تنها و بدون پسوند است می‌آید — در にほんじん آخرِ واژه «جین» است.
feedback:
  f1Fa: واژهٔ شنیده‌شده با «نی‌هون‌جین» تمام شد — 人 داخل آن «جین» خوانده می‌شود.
  f2HintFa: 'آخر واژه را بشنو: …جین.'
  f3ExplainFa: در にほんじん (نی‌هون‌جین) کانجی 人 با خوانش «じん» می‌آید — همهٔ ملیت‌های این فصل همین خوانش را دارند.
assessmentRole: practice
referenceBlockId: kcard-jin
```
- هدف: `kj-4eba` + `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): آخر واژه را بشنو: …جین.

## بلوک 5 · `kcard-kuni` — kanji-card (کارت کانجی)
```yaml blk:kcard-kuni
kind: kanji-card
id: kcard-kuni
kanjiId: kj-56fd
anchorWordIds:
  - voc-chuugokujin
  - voc-kankokujin
noteFa: '国 یعنی «کشور». کانجی ترکیبی است: یک قاب چهارگوش (囗 — مرز یک سرزمین) و داخلش 玉 (گنج/گوهر): «سرزمینی که چیزهای گران‌بها دارد». 中国 (ちゅうごく) یعنی چین — «سرزمین میانه» — و 韓国 (かんこく) یعنی کره؛ 国 در هر دو «کشور» را می‌سازد. در واژه‌های این فصل با خوانش «کُوک» می‌آید: ちゅうごく、かんこく.'
```
→ حقایق کانجی در `reference/kanji.md`

## بلوک 6 · `blk-ex-kanji-kuni-cloze` — exercise (تمرین)
```yaml blk:blk-ex-kanji-kuni-cloze
kind: exercise
id: blk-ex-kanji-kuni-cloze
exerciseIds:
  - ex-fm01-kj-kuni-cloze
```

### سؤال `ex-fm01-kj-kuni-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-kj-kuni-cloze
op: keep
id: ex-fm01-kj-kuni-cloze
type: cloze
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - kj-4eba
  - kj-56fd
  - voc-kankokujin
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'عبارت کیم را با کانجی درست کامل کن (خط ۱۲): «از کره آمدم»'
promptJa: かんこく___ きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: 人
  - id: b
    label: 国
  - id: c
    label: ひと
correctOptionId: a
clozeTokens:
  - かんこく
  - null
  - ' きました。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 国 سرِ واژه‌های سرزمین می‌نشیند (かんこく، ちゅうごく) — دنبالهٔ واژه «اهلِ آن سرزمین» یعنی 人 است؛ 国 دوباره آخرِ واژه نمی‌نشیند.
  c: ひと خوانشِ تنها-خواندنِ این کانجی است — در واژه‌های ملیت، دنباله با じん خوانده می‌شود و شکل نوشتاری‌اش 人 است.
feedback:
  f1Fa: かんこく = کره؛ آخرش «انسانِ آن سرزمین» می‌نشیند — 人.
  f2HintFa: 'واژهٔ شنیده‌شدهٔ مکالمه: かんこくじん.'
  f3ExplainFa: かんこくじん (کره‌ای) = かんこく + 人 — دنبالهٔ هر ملیت همین کانجی است.
assessmentRole: practice
referenceBlockId: kcard-kuni
```
- هدف: `voc-kankokujin` + `kj-4eba` · `kj-56fd`
- صوت: —
- Hint (F2): واژهٔ شنیده‌شدهٔ مکالمه: かんこくじん.

## بلوک 7 · `wp-kanji-jin-kuni` — writing-practice (تمرین نوشتن)
```yaml blk:wp-kanji-jin-kuni
kind: writing-practice
id: wp-kanji-jin-kuni
characters:
  - 人
  - 国
initialMode: guided
instructionsFa: 'اول تماشا کن: ترتیب ضربه‌های این کانجی خودش در بوم نوشته می‌شود و شکلِ نهایی‌اش همان‌جا می‌ماند. بعد با دکمهٔ «شروع تمرین نوشتن» وارد تمرین شو — یک بار با راهنمای خط‌چین بکش و در پایان از حافظه بنویس.'
```

## بلوک 8 · `blk-ex-kanji-kuni-reading` — exercise (تمرین)
```yaml blk:blk-ex-kanji-kuni-reading
kind: exercise
id: blk-ex-kanji-kuni-reading
exerciseIds:
  - ex-fm01-kj-kuni-reading
```

### سؤال `ex-fm01-kj-kuni-reading` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-kj-kuni-reading
op: keep
id: ex-fm01-kj-kuni-reading
type: cloze
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: 'خوانش کانجی 国 را در این واژه کامل کن (خط ۱۰): «کره‌ای»'
promptJa: かん___じん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: こく
  - id: b
    label: くに
  - id: c
    label: ごく
correctOptionId: a
clozeTokens:
  - かん
  - null
  - じん
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: くに خوانشِ تنها-خواندنِ 国 است — وقتی کانجی بی‌هیچ واژه‌ای تنها می‌آید؛ داخل واژه‌های سرزمین با «کُوک» می‌آید.
  c: 'ごく همان خوانشِ وسطِ ちゅうごくじん (چینی) است — در かんこくじん سرِ واژه بدون تغییر می‌آید: かん-こく-じん.'
feedback:
  f1Fa: 'واژهٔ شنیده‌شده سه بخش دارد: かん + خوانشِ درون‌واژه‌ایِ 国 + じん.'
  f2HintFa: 'وسط واژه را بشنو: …کُوک…'
  f3ExplainFa: かんこくじん = かん + こく + じん — 国 در سرِ واژه‌های سرزمین با こく می‌آید؛ در ちゅうごく خوانش به ごく تغییر می‌کند.
assessmentRole: practice
referenceBlockId: kcard-kuni
```
- هدف: `kj-56fd` + `voc-kankokujin`
- صوت: —
- Hint (F2): وسط واژه را بشنو: …کُوک…

## بلوک 9 · `blk-ex-kanji-exit` — exercise (تمرین)
```yaml blk:blk-ex-kanji-exit
kind: exercise
id: blk-ex-kanji-exit
exerciseIds:
  - ex-fm01-kj-exit
```

### سؤال `ex-fm01-kj-exit` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-kj-exit
op: keep
id: ex-fm01-kj-exit
type: audio-meaning
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts:
  - kj-4eba
  - voc-chuugokujin
lineRef: s-first-meeting-01-l6
difficulty: 2
promptFa: گوش بده — این واژه با کدام کانجی تمام می‌شود؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: 人
  - id: b
    label: 国
  - id: c
    label: ひと
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 国 سرِ واژه‌های سرزمین می‌نشیند (かんこく، ちゅうごく) — دنبالهٔ واژه‌های ملیت نیست.
  c: ひと خوانشِ تنها-خواندن است، نه شکلِ نوشتاری — دنبالهٔ ملیت‌ها کانجی 人 است.
feedback:
  f1Fa: شنیده‌شده ちゅうごくじん (چینی) بود — همهٔ ملیت‌ها با 人 تمام می‌شوند.
  f2HintFa: 'آخرِ واژه را بشنو: …جین.'
  f3ExplainFa: ちゅうごくじん = سرزمینِ چین + 人 (انسانِ آن سرزمین) — دنبالهٔ همهٔ ملیت‌های این فصل همین کانجی است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin` + `kj-4eba`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): آخرِ واژه را بشنو: …جین.

## بلوک 10 · `wrapup-kanji` — wrap-up (جمع‌بندی)
```yaml blk:wrapup-kanji
kind: wrap-up
id: wrapup-kanji
titleFa: جمع‌بندی ایستگاه کانجی
itemsFa:
  - 人 = انسان/شخص — دو ضربهٔ جدا از بالا؛ آخرِ هر ملیت (日本人، 中国人、イラン人، 韓国人) با خوانش «جین»
  - 国 = کشور — قاب مرز + گوهر داخل؛ در ちゅうごく (چین) و かんこく (کره) با خوانش «کُوک»
  - هر دو کانجی حالا وارد مرور روزانهٔ حافظه‌ات می‌شوند — هم به شکلِ تشخیص (دیدن و یادآوری) هم به شکل نوشتن (kj-rec / kj-wri).
```


<!-- ==== /SECTION ==== -->
