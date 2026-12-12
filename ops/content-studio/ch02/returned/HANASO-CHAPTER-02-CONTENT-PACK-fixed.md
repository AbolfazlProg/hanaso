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
chapterTitleFa: "فصل ۰۲ — اولین مکالمه: معرفی خود و دیگران"
canDoFa: "در پایان این فصل می‌توانی خودت را معرفی کنی (نام، ملیت و این‌که از کجا آمده‌ای)، دربارهٔ دیگران سؤال بپرسی، حدس نادرست را مؤدبانه اصلاح کنی و مکالمهٔ ۱۳ خطی این فصل را بفهمی."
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
| 15 | `stn-fm01-15-listen` | listen | هسته | گوشِ دوم — صدای بینی‌دارِ ん و آهنگ پاسخ مؤدبانه | `stn-fm01-11-vocab2` `stn-fm01-14-expression` | 4 | [`stations/stn-fm01-15-listen.md`](stations/stn-fm01-15-listen.md) |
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
- `gist-select` — درک کلی مکالمه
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
- نکتهٔ کارت: وقتی از روی جمله معلوم است دربارهٔ خودتان حرف می‌زنید، در ژاپنی معمولاً «わたし» را نمی‌گویند. خط ۴ مکالمه نمونهٔ خوبی از این موضوع است.
- خط منبع: `s-first-meeting-01-l3` · صوت مستقل: `wa-fm01-watashi`
- کارت‌های FSRS: `w-fm01-watashi` (متن) · `s-fm01-watashi` (صوتی)
- Furigana: 私[わたし]

### `voc-san` — 〜さん［〜さん］ · san
- معنی: پسوند احترام‌آمیز که بعد از نام افراد می‌آید؛ جنسیت را مشخص نمی‌کند.
- نکتهٔ کارت: «さん» را معمولاً بعد از نام دیگران می‌آوریم، نه بعد از نام خودمان. معادل دقیق و یک‌به‌یکِ «آقا» یا «خانم» نیست.
- خط منبع: `s-first-meeting-01-l1` · صوت مستقل: `wa-fm01-san`
- کارت‌های FSRS: `w-fm01-san` (متن) · `s-fm01-san` (صوتی)
- Furigana: لازم نیست؛ این صورت با کانا نوشته می‌شود.

### `voc-nihonjin` — 日本人［にほんじん］ · nihonjin
- معنی: ژاپنی؛ اهل ژاپن
- نکتهٔ کارت: این واژه از «にほん» (ژاپن) و «じん» (اهلِ ...) ساخته شده است. همین الگو را در نام ملیت‌های دیگر هم می‌بینی.
- خط منبع: `s-first-meeting-01-l3` · صوت مستقل: `wa-fm01-nihonjin`
- کارت‌های FSRS: `w-fm01-nihonjin` (متن) · `s-fm01-nihonjin` (صوتی)
- Furigana: 日本人[にほんじん]

### `voc-chuugokujin` — 中国人［ちゅうごくじん］ · chuugokujin
- معنی: چینی؛ اهل چین
- نکتهٔ کارت: در بخش «ちゅう»، صدای «う» بعد از «ちゅ» کشیده است. واژه را بخش‌بخش ببین: ちゅ・う・ご・く・じ・ん؛ «う» را حذف یا کوتاه نکن.
- خط منبع: `s-first-meeting-01-l5` · صوت مستقل: `wa-fm01-chuugokujin`
- کارت‌های FSRS: `w-fm01-chuugokujin` (متن) · `s-fm01-chuugokujin` (صوتی)
- Furigana: 中国人[ちゅうごくじん]

### `voc-daigaku` — 大学［だいがく］ · daigaku
- معنی: دانشگاه
- نکتهٔ کارت: این واژه را به‌صورت یک واحد معنایی یاد بگیر: «だいがく» یعنی «دانشگاه». آن را با واژه‌های مربوط به مدرسه اشتباه نگیر.
- خط منبع: `s-first-meeting-01-l8` · صوت مستقل: `wa-fm01-daigaku`
- کارت‌های FSRS: `w-fm01-daigaku` (متن) · `s-fm01-daigaku` (صوتی)
- Furigana: 大学[だいがく]

### `voc-sensee` — 先生［せんせい］ · sensei
- معنی: معلم یا استاد؛ معنی دقیق آن به موقعیت بستگی دارد.
- نکتهٔ کارت: صورت نوشتاری واژه «せんせい» و رومن‌نویسی رایج آن «sensei» است. در گفتار، بخش پایانی معمولاً کشیده شنیده می‌شود؛ بااین‌حال در رومن‌نویسی استاندارد آن را «ei» می‌نویسیم، نه «ee».
- خط منبع: `s-first-meeting-01-l8` · صوت مستقل: `wa-fm01-sensee`
- کارت‌های FSRS: `w-fm01-sensee` (متن) · `s-fm01-sensee` (صوتی)
- Furigana: 先生[せんせい]

### `voc-anokata` — あの方［あのかた］ · anokata
- معنی: آن شخص؛ ایشان (با لحنی محترمانه)
- نکتهٔ کارت: «あの» به کسی اشاره می‌کند که از گوینده و مخاطب دورتر است؛ «かた» صورت محترمانهٔ «شخص» است.
- خط منبع: `s-first-meeting-01-l7` · صوت مستقل: `wa-fm01-anokata`
- کارت‌های FSRS: `w-fm01-anokata` (متن) · `s-fm01-anokata` (صوتی)
- Furigana: あの方[かた]

### `voc-iranjin` — イラン人［イランじん］ · iranjin
- معنی: ایرانی؛ اهل ایران
- نکتهٔ کارت: این واژه از نام کشور «イラン» و پسوند «じん» ساخته شده است؛ «じん» در این ترکیب به معنی «اهلِ ...» است.
- خط منبع: `s-first-meeting-01-l8` · صوت مستقل: `wa-fm01-iranjin`
- کارت‌های FSRS: `w-fm01-iranjin` (متن) · `s-fm01-iranjin` (صوتی)
- Furigana: イラン人[じん]

### `voc-kankokujin` — 韓国人［かんこくじん］ · kankokujin
- معنی: اهل کرهٔ جنوبی
- نکتهٔ کارت: «ん» یک مورا (واحد زمانی مستقل در تلفظ ژاپنی) است و نباید حذف شود. واژه را این‌طور بخش‌بندی کن: か・ん・こ・く・じ・ん.
- خط منبع: `s-first-meeting-01-l10` · صوت مستقل: `wa-fm01-kankokujin`
- کارت‌های FSRS: `w-fm01-kankokujin` (متن) · `s-fm01-kankokujin` (صوتی)
- Furigana: 韓国人[かんこくじん]

### `voc-kara` — 〜から［〜から］ · kara
- معنی: از (برای گفتن مبدأ/خاستگاه)
- نکتهٔ کارت: در فارسی «از» قبل از مکان می‌آید، اما در ژاپنی «から» بعد از مکان می‌آید: かんこくから = «از کرهٔ جنوبی».
- خط منبع: `s-first-meeting-01-l12` · صوت مستقل: `wa-fm01-kara`
- کارت‌های FSRS: `w-fm01-kara` (متن) · `s-fm01-kara` (صوتی)
- Furigana: لازم نیست؛ این صورت با کانا نوشته می‌شود.

### `voc-kimashita` — 来ました［きました］ · kimashita
- معنی: آمدم / آمده‌ام؛ در بافت این مکالمه: «آمده‌ام».
- نکتهٔ کارت: «きました» شکل مؤدبانهٔ گذشتهٔ فعل «آمدن» است. در این فصل آن را در الگوی «〜から きました» به معنی «از ... آمده‌ام» یاد می‌گیری؛ شکل‌های دیگر فعل بعداً آموزش داده می‌شوند.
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

# مرجع گرامر فصل (۵ الگو — محدودهٔ واقعی فصل)

### `gr-desu-identity` — AはBです
- معنی/کارکرد: بیان هویت یا نقش به‌شکل مؤدبانه — «A، ‏B است.» در این الگو، は موضوع جمله را نشان می‌دهد و «وا» خوانده می‌شود؛ همیشه آن را معادل دقیق فاعل ندان.
- خطوط منبع: `s-first-meeting-01-l3` · `s-first-meeting-01-l6` · `s-first-meeting-01-l8`
- کارت FSRS: `gr-fm01-desu-identity`

### `gr-desu-qa` — ですか / ですね
- معنی/کارکرد: با ですか سؤال مستقیم می‌سازیم؛ ですね برای تأیید یا بازبینیِ مؤدبانهٔ چیزی به کار می‌رود که گوینده تازه فهمیده یا انتظار دارد مخاطب هم آن را تأیید کند.
- خطوط منبع: `s-first-meeting-01-l5` · `s-first-meeting-01-l7`
- کارت FSRS: `gr-fm01-desu-qa`

### `gr-mo` — AもBです
- معنی/کارکرد: نشان دادن «هم/نیز» — وقتی A هم مانند فرد یا چیزی که پیش‌تر مطرح شده، در همان دسته قرار می‌گیرد. در این الگوی ساده، も به‌جای は می‌آید.
- خطوط منبع: `s-first-meeting-01-l9`
- کارت FSRS: `gr-fm01-mo`

### `gr-dewa-arimasen` — AはBでは ありません
- معنی/کارکرد: منفی‌کردنِ مؤدبانهٔ جملهٔ هویتی — «A، ‏B نیست.»
- خطوط منبع: `s-first-meeting-01-l10`
- کارت FSRS: `gr-fm01-dewa-arimasen`

### `gr-kara-kimashita` — 〜から きました
- معنی/کارکرد: بیان مبدأ یا خاستگاه — «از ... آمده‌ام.»
- خطوط منبع: `s-first-meeting-01-l12`
- کارت FSRS: `gr-fm01-kara-kimashita`

> محدوده: فقط همین ۵ الگو در این فصل آموزش داده می‌شوند. ساخت‌هایی مانند `でした` یا هر الگوی دیگرِ خارج از این فهرست در این فصل مجاز نیستند، مگر این‌که در `proposed_new_content` فقط به‌عنوان پیشنهاد گزارش شوند.

<!-- ==== /SECTION ==== -->
<!-- ==== SECTION: reference/expressions.md ==== -->

---
schemaVersion: 1
doc: reference-expressions
chapter: first-meeting-01
---

# مرجع عبارت‌های کاربردی (۸ عبارت)

### `chrk-konnichiwa` — こんにちは［こんにちは］
- کارکرد: سلام روزمره (معمولاً در روز)
- رسمیت: خنثی/مودبانه · پاسخ متقابل: همان こんにちは

- خط منبع: `s-first-meeting-01-l1` · کارت FSRS: `chrk-fm01-konnichiwa`

### `chrk-hajimemashite` — はじめまして［はじめまして］
- کارکرد: عبارت آغازینِ آشنایی در نخستین دیدار؛ نزدیک‌ترین معادل طبیعی آن «از آشنایی‌تان خوشوقتم» است.
- رسمیت: مودبانه · پاسخ متقابل: معمولاً همان はじめまして + معرفی خودتان

- خط منبع: `s-first-meeting-01-l3` · کارت FSRS: `chrk-fm01-hajimemashite`

### `chrk-yoroshiku` — よろしく おねがいします［よろしく おねがいします］
- کارکرد: عبارتِ قراردادیِ پایانیِ معرفی؛ نشان می‌دهد امیدوارید از این به بعد رابطه یا همکاری خوبی با طرف مقابل داشته باشید. ترجمهٔ تحت‌اللفظیِ آن در فارسی طبیعی نیست.
- رسمیت: مودبانه · پاسخ متقابل: معمولاً همان عبارت؛ در خط ۱۳ هر دو نفر با هم آن را می‌گویند
- نکتهٔ تعارف: این عبارت را مثل یک فرمول ثابتِ آشنایی یاد بگیرید؛ لازم نیست تک‌تک واژه‌هایش را ترجمه کنید.
- خط منبع: `s-first-meeting-01-l9` · کارت FSRS: `chrk-fm01-yoroshiku`

### `chrk-anokata-donata` — あのかたは どなたですか［あのかたは どなたですか］
- کارکرد: «ایشان چه کسی هستند؟» — پرسشی محترمانه دربارهٔ شخصی دیگر
- رسمیت: مودبانه · پاسخ متقابل: [نام]さん + هویت — مثل خط ۸: アリさんです

- خط منبع: `s-first-meeting-01-l7` · کارت FSRS: `chrk-fm01-anokata-donata`

### `chrk-hai` — はい［はい］
- کارکرد: «بله» — تأیید مودبانه
- رسمیت: مودبانه · پاسخ متقابل: بعد از آن معمولاً جملهٔ تأییدی می‌آید
- نکتهٔ تعارف: در پاسخ به سؤال بله/خیر، «はい» برای تأیید همان چیزی است که طرف مقابل پرسیده.
- خط منبع: `s-first-meeting-01-l6` · کارت FSRS: `chrk-fm01-hai`

### `chrk-iie` — いいえ［いいえ］
- کارکرد: «نه» — پاسخ منفی؛ در این مکالمه برای اصلاحِ مؤدبانهٔ یک حدس نادرست به کار می‌رود.
- رسمیت: مودبانه · پاسخ متقابل: بعد از آن، اطلاعات درست را بگویید — مثل خط ۱۰
- نکته: در این موقعیت، «いいえ» به معنی رد کردنِ اطلاعات یا حدس است، نه بی‌احترامی به طرف مقابل. برای روشن‌شدن موضوع، بهتر است بعدش اطلاعات درست را هم بگویید.
- خط منبع: `s-first-meeting-01-l10` · کارت FSRS: `chrk-fm01-iie`

### `chrk-soodesuka` — そうですか［そうですか］
- کارکرد: واکنش به اطلاعات تازه؛ در این گفتگو معنایی نزدیک به «آهان، این‌طور است» دارد.
- رسمیت: خنثی/مودبانه · پاسخ متقابل: معمولاً ادامهٔ گفتگو
- نکته: وقتی خبر تازه‌ای می‌شنوید، این عبارت نشان می‌دهد که آن را دریافت کرده‌اید. آن را با そうですね اشتباه نکن؛ آن عبارت کارکرد دیگری دارد و در این فصل آموزش داده نمی‌شود.
- خط منبع: `s-first-meeting-01-l11` · کارت FSRS: `chrk-fm01-soodesuka`

### `chrk-wakarimashita` — わかりました［わかりました］
- کارکرد: «متوجه شدم / فهمیدم»
- رسمیت: مودبانه · پاسخ متقابل: معمولاً گفتگو ادامه پیدا می‌کند یا همان موضوع جمع‌بندی می‌شود

- خط منبع: `s-first-meeting-01-l11` · کارت FSRS: `chrk-fm01-wakarimashita`


<!-- ==== /SECTION ==== -->
<!-- ==== SECTION: reference/kanji.md ==== -->

---
schemaVersion: 1
doc: reference-kanji
chapter: first-meeting-01
---

# مرجع کانجی فصل (۲ کانجی اختصاصی — از مرجع N5)

### `kj-4eba` — 人
- معنی: انسان، شخص
- خوانش‌ها: {"kanjiId":"kj-4eba","literal":"人","ucs":"4eba","on":["ジン","ニン"],"kun":["ひと","-り","-と"],"meaningsEn":["person"],"meaningFa":"انسان، شخص","strokeCount":2,"grade":1,"freq":5}
- تعداد ضربه‌ها: ۲
- واژه‌های لنگر: `voc-nihonjin` · `voc-chuugokujin` · `voc-iranjin` · `voc-kankokujin`
- ایستگاه تدریس: `stn-fm01-23-kanji`
- یادداشت کارت: —

### `kj-56fd` — 国
- معنی: کشور
- خوانش‌ها: {"kanjiId":"kj-56fd","literal":"国","ucs":"56fd","on":["コク"],"kun":["くに"],"meaningsEn":["country"],"meaningFa":"کشور","strokeCount":8,"grade":2,"freq":3}
- تعداد ضربه‌ها: ۸
- واژه‌های لنگر: `voc-chuugokujin` · `voc-kankokujin`
- ایستگاه تدریس: `stn-fm01-23-kanji`
- یادداشت کارت: —

> بقیهٔ کانجی‌های واژه‌های این فصل (日/本/中/大/学/先/生/来) فقط ۱ واژهٔ لنگر در این فصل دارند؛ بنابراین طبق قاعدهٔ «حداقل ۲ واژهٔ لنگر»، برای آن‌ها در این فصل کارت کانجی اختصاصی ساخته نمی‌شود و کانجی‌شان فقط همراه با خوانش (Furigana) روی کارت واژه دیده می‌شود.


<!-- ==== /SECTION ==== -->
<!-- ==== SECTION: reference/dialogue.md ==== -->

---
schemaVersion: 1
doc: reference-dialogue
chapter: first-meeting-01
scene: "کافه‌ای کوچک نزدیک دانشگاه در توکیو، بعدازظهر — میکی دوستش سورا را برای نخستین بار به کافهٔ یامادا می‌آورد. علی، استاد ایرانی، کنار پنجره نشسته و کتاب ژاپنی می‌خواند. کمی بعد کیم، هم‌کلاسیِ اهل کرهٔ جنوبیِ سورا، هم می‌رسد."
---

# مکالمهٔ لنگر — 13 خط (first-meeting-01)

> این مکالمه در آغاز فصل برای «مواجهه» است، نه برای آموزش کامل. هر واژه یا ساختار تازه فقط در ایستگاه مربوط به خودش آموزش داده می‌شود (`teaches` هر خط در `knowledge-map.md` آمده است).

### s-first-meeting-01-l1 — میکی
- **ژاپنی:** こんにちは、やまださん
- **تایپ‌ها:** こんにちは[こんにちは] 、[、] やまださん[やまださん]
- **فارسی:** سلام، یامادا-سان.
- تدریس: `chrk-konnichiwa`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l2 — یامادا
- **ژاپنی:** こんにちは、ミキさん
- **تایپ‌ها:** こんにちは[こんにちは] 、[、] ミキさん[みきさん]
- **فارسی:** سلام، میکی-سان.
- تدریس: —
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l3 — یامادا
- **ژاپنی:** はじめまして、やまだです。わたしはにほんじんです。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] やまだ[やまだ] です[です] 。[。] わたし[わたし] は[は] にほんじん[にほんじん] です[です] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی با شما خوشوقتم. من یامادا هستم؛ ژاپنی‌ام. امیدوارم از این به بعد رابطهٔ خوبی با هم داشته باشیم.
- تدریس: `chrk-hajimemashite` · `chrk-yoroshiku` · `voc-watashi` · `voc-nihonjin` · `gr-desu-identity`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l4 — سورا
- **ژاپنی:** はじめまして、ソラです。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] ソラ[ソラ] です[です] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی با شما خوشوقتم. من سورا هستم. امیدوارم از این به بعد رابطهٔ خوبی با هم داشته باشیم.
- تدریس: `gr-desu-identity`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l5 — یامادا
- **ژاپنی:** ソラさんですね。ちゅうごくじんですか。
- **تایپ‌ها:** ソラさん[ソラさん] です[です] ね[ね] 。[。] ちゅうごくじん[ちゅうごくじん] です[です] か[か] 。[。]
- **فارسی:** پس شما سورا-سان هستید. چینی هستید؟
- تدریس: `gr-desu-qa` · `voc-chuugokujin`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l6 — سورا
- **ژاپنی:** はい、わたしはちゅうごくじんです。
- **تایپ‌ها:** はい[はい] 、[、] わたし[わたし] は[は] ちゅうごくじん[ちゅうごくじん] です[です] 。[。]
- **فارسی:** بله، من چینی هستم.
- تدریس: `gr-desu-identity` · `voc-chuugokujin`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l7 — میکی
- **ژاپنی:** あのかたはどなたですか。
- **تایپ‌ها:** あのかた[あのかた] は[は] どなた[どなた] です[です] か[か] 。[。]
- **فارسی:** ایشان چه کسی هستند؟
- تدریس: `voc-anokata` · `chrk-anokata-donata` · `gr-desu-qa`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l8 — یامادا
- **ژاپنی:** アリさんです。イランじんです。だいがくのせんせいです。
- **تایپ‌ها:** アリさん[アリさん] です[です] 。[。] イランじん[イランじん] です[です] 。[。] だいがく[だいがく] の[の] せんせい[せんせい] です[です] 。[。]
- **فارسی:** ایشان علی-سان هستند؛ ایرانی‌اند و استاد دانشگاه‌اند.
- تدریس: `voc-iranjin` · `voc-daigaku` · `voc-sensee` · `gr-desu-identity`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l9 — یامادا
- **ژاپنی:** キムさんもちゅうごくじんですか。
- **تایپ‌ها:** キムさん[キムさん] も[も] ちゅうごくじん[ちゅうごくじん] です[です] か[か] 。[。]
- **فارسی:** آیا کیم-سان هم چینی است؟
- تدریس: `gr-mo`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l10 — سورا
- **ژاپنی:** いいえ、キムさんはちゅうごくじんではありません。かんこくじんです。
- **تایپ‌ها:** いいえ[いいえ] 、[、] キムさん[キムさん] は[は] ちゅうごくじん[ちゅうごくじん] では[では] ありません[ありません] 。[。] かんこくじん[かんこくじん] です[です] 。[。]
- **فارسی:** نه، کیم-سان چینی نیست؛ اهل کرهٔ جنوبی است.
- تدریس: `gr-dewa-arimasen` · `voc-kankokujin` · `chrk-iie`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l11 — یامادا
- **ژاپنی:** そうですか。わかりました。
- **تایپ‌ها:** そうですか[そうですか] 。[。] わかりました[わかりました] 。[。]
- **فارسی:** آهان، این‌طور است. متوجه شدم.
- تدریس: `chrk-soodesuka` · `chrk-wakarimashita`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l12 — کیم
- **ژاپنی:** はじめまして、キムです。かんこくからきました。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] キム[キム] です[です] 。[。] かんこく[かんこく] から[から] きました[きました] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی با شما خوشوقتم؛ من کیم هستم. از کرهٔ جنوبی آمده‌ام. امیدوارم از این به بعد رابطهٔ خوبی با هم داشته باشیم.
- تدریس: `gr-kara-kimashita` · `voc-kara` · `voc-kimashita`
- صوت: در این بسته برای این خط تأیید نشده است.

### s-first-meeting-01-l13 — سورا + یامادا
- **ژاپنی:** よろしくおねがいします
- **تایپ‌ها:** よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** امیدواریم از این به بعد رابطهٔ خوبی با هم داشته باشیم. (سورا و یامادا با هم)
- تدریس: `chrk-yoroshiku`
- صوت: در این بسته برای این خط تأیید نشده است.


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
- ۴۱۳ نمونهٔ صوتیِ hostword برای جفت‌های کمینهٔ کانا موجود است؛ شناسه‌های ثبت‌شده شامل: あう, あおい, あさ, あした, あつい, あなた, あの, あのかたは どなたですか。…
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

> این ۱۲ سؤال، بانک دروازهٔ فصل هستند (صفحهٔ سنجش پایانی — نه یک ایستگاه گام‌به‌گام؛ DD-048). وزن‌ها و نقشهٔ ضعف محافظت‌شده‌اند؛ متن، گزینه‌ها و بازخورد قابل بازطراحی هستند، مشروط به رعایت همان قواعد بسته.

- وزن سنجه‌ها: {"M1":0.3,"M2":0.2,"M3":0.2,"M4":0.2,"M5":0.1}
- نقشهٔ بازگشت ضعف: {"M1":["stn-fm01-10-reconnect","stn-fm01-12-grammar-mo"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## سنجهٔ M1 — 3 سؤال

### سؤال `ex-fm01-gate-m1-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m1-1
op: revise
id: ex-fm01-gate-m1-1
type: meaning-select
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: در خط ۹، «も» چه معنایی به جمله می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
- id: a
  label: نشان می‌دهد کیم هم مثل سورا چینی است
- id: b
  label: جمله را به سؤال تبدیل می‌کند
- id: c
  label: جمله را منفی می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سؤال بودن جمله را か نشان می‌دهد؛ も معنی «هم» دارد.
  c: برای منفی‌کردن جمله در این فصل از では ありません استفاده می‌کنیم.
feedback:
  f1Fa: به معنی «هم» توجه کن.
  f2HintFa: یامادا می‌خواهد بداند آیا کیم هم مثل سورا چینی است یا نه.
  f3ExplainFa: در «キムさんも ちゅうごくじんですか»، واژهٔ «も» معنی «هم» می‌دهد.
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m1-2` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲
```yaml ex:ex-fm01-gate-m1-2
op: revise
id: ex-fm01-gate-m1-2
type: dialogue-order
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - chrk-hajimemashite
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: اتفاق‌های مکالمه را به ترتیب درست بچین.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: e1
    ja: سلام و شروع گفتگو
  - id: e2
    ja: معرفی نام و ملیت
  - id: e3
    ja: پرسیدن دربارهٔ یک نفر دیگر
  - id: e4
    ja: اصلاح یک حدس نادرست دربارهٔ کیم
  - id: e5
    ja: معرفیِ خودِ کیم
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
  f1Fa: ترتیب داستان را از ابتدا تا انتهای مکالمه به یاد بیاور.
  f2HintFa: اول سلام می‌شنویم، وسط مکالمه دربارهٔ یک نفر دیگر پرسش می‌شود و در پایان کیم خودش معرفی می‌کند.
  f3ExplainFa: "ترتیب درست این است: سلام و شروع گفتگو → معرفی نام و ملیت → پرسیدن دربارهٔ یک نفر دیگر → اصلاح حدس نادرست دربارهٔ کیم → معرفی خودِ کیم."
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m1-3` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m1-3
op: revise
id: ex-fm01-gate-m1-3
type: meaning-select
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: در خط ۱۲، عبارت «かんこくから きました» چه معنایی دارد؟
promptJa: かんこくから きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
- id: a
  label: اهل کرهٔ جنوبی هستم.
- id: b
  label: از کرهٔ جنوبی آمده‌ام.
- id: c
  label: به کرهٔ جنوبی می‌روم.
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این عبارت به‌تنهایی از خاستگاه و آمدن می‌گوید، نه صرفاً ملیت.
  c: در جملهٔ ژاپنی から مبدأ را نشان می‌دهد؛ معنی «به» نمی‌دهد.
feedback:
  f1Fa: به から دقت کن؛ این ذره مبدأ حرکت را نشان می‌دهد.
  f2HintFa: معنی جمله با «از ... آمدن» ارتباط دارد.
  f3ExplainFa: «かんこくから きました» یعنی «از کرهٔ جنوبی آمده‌ام».
assessmentRole: mastery_M1
referenceBlockId: null
```

## سنجهٔ M2 — 2 سؤال

### سؤال `ex-fm01-gate-m2-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m2-1
op: revise
id: ex-fm01-gate-m2-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: واژهٔ «だいがく» چه معنایی دارد؟
promptJa: だいがく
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
  a: «کلاس» در این فصل آموزش داده نشده و در این جمله هم به کار نرفته است.
  b: «کتاب» معنای «だいがく» نیست.
feedback:
  f1Fa: این واژه نام یک نوع مکان آموزشی است.
  f2HintFa: جایی است که در آن آموزش عالی و دانشگاهی ارائه می‌شود.
  f3ExplainFa: «だいがく» یعنی «دانشگاه».
assessmentRole: mastery_M2
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m2-2` — audio-meaning (شنیدن → معنی) · d۲
```yaml ex:ex-fm01-gate-m2-2
op: revise
id: ex-fm01-gate-m2-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: این واژه را بشنو. معنی درست کدام است؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
- id: a
  label: اهل کرهٔ جنوبی
- id: b
  label: اهل چین
- id: c
  label: اهل ژاپن
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «اهل چین» می‌شود ちゅうごくじん.
  c: «اهل ژاپن» می‌شود にほんじん.
feedback:
  f1Fa: به بخش آغازین واژه گوش بده.
  f2HintFa: واژه با «かんこく» آغاز می‌شود.
  f3ExplainFa: «かんこくじん» یعنی «اهل کرهٔ جنوبی».
assessmentRole: mastery_M2
referenceBlockId: null
```

## سنجهٔ M3 — 3 سؤال

### سؤال `ex-fm01-gate-m3-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲
```yaml ex:ex-fm01-gate-m3-1
op: revise
id: ex-fm01-gate-m3-1
type: meaning-select
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: در خط ۵، پایان «ですね» چه نقشی دارد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
- id: a
  label: جمله را سؤال مستقیم می‌کند
- id: b
  label: معنی «هم» می‌دهد
- id: c
  label: چیزی را که شنیده یا فهمیده‌ایم مؤدبانه تأیید می‌کند
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: سؤال مستقیم با «か» ساخته می‌شود.
  b: معنی «هم» با «も» ساخته می‌شود.
feedback:
  f1Fa: «ですね» برای تأیید یا بازگوییِ مؤدبانهٔ چیزی است که گوینده برداشت کرده است.
  f2HintFa: یامادا نام سورا را شنیده و آن را به شکل مؤدبانه تأیید می‌کند.
  f3ExplainFa: در «ソラさんですね»، پایان ですね برداشت گوینده را تأیید می‌کند؛ سؤال مستقیم با ですか ساخته می‌شود.
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m3-2` — cloze (جای‌خالی الگو) · d۲
```yaml ex:ex-fm01-gate-m3-2
op: revise
id: ex-fm01-gate-m3-2
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: در خط ۱۰، کدام عبارت می‌گوید کیم چینی نیست؟
promptJa: キムさんは ちゅうごくじん___。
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
- キムさんは
- ちゅうごくじん
- null
- 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «です» جمله را مثبت می‌کند («کیم چینی است»)، اما جملهٔ موردنظر منفی است.
  c: «ですか» جمله را به سؤال تبدیل می‌کند، اما اینجا به یک جملهٔ خبریِ منفی نیاز داریم.
feedback:
  f1Fa: در این جمله، سورا حدس یامادا را به شکل مؤدبانه رد می‌کند.
  f2HintFa: به دنبال شکل منفیِ مؤدبانه‌ای بگرد که بعد از نام ملیت می‌آید.
  f3ExplainFa: «キムさんは ちゅうごくじんでは ありません» یعنی «کیم چینی نیست».
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m3-3` — word-order (چیدن قطعه‌ها به ترتیب) · d۲
```yaml ex:ex-fm01-gate-m3-3
op: revise
id: ex-fm01-gate-m3-3
type: word-order
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از کرهٔ جنوبی آمده‌ام» را بساز.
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
  f1Fa: اول مبدأ را با から مشخص کن و سپس فعل را بیاور.
  f2HintFa: «から» بعد از نام مکان می‌آید و きました در پایان قرار می‌گیرد.
  f3ExplainFa: 'ترتیب درست: «かんこくから きました»؛ یعنی «از کرهٔ جنوبی آمده‌ام».'
assessmentRole: mastery_M3
referenceBlockId: null
```

## سنجهٔ M4 — 2 سؤال

### سؤال `ex-fm01-gate-m4-1` — gist-select (درک کلی مکالمه) · d۲
```yaml ex:ex-fm01-gate-m4-1
op: revise
id: ex-fm01-gate-m4-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-desu-qa
  - voc-anokata
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: اگر خط ۷ را گوش بدهی (یا در مکالمه مرور کنی)، این پرسش دربارهٔ چه کسی است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: دربارهٔ خودِ گوینده
  - id: b
    label: دربارهٔ یک نفر دیگر که آنجا حضور دارد
  - id: c
    label: دربارهٔ صاحب کافه
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «あのかた» برای اشاره به خودِ گوینده استفاده نمی‌شود.
  c: صاحب کافه همان یامادا است؛ این پرسش دربارهٔ یک نفر دیگر مطرح می‌شود.
feedback:
  f1Fa: واژهٔ «あのかた» برای اشارهٔ محترمانه به یک نفر دیگر استفاده می‌شود.
  f2HintFa: میکی می‌خواهد بداند آن شخص سوم کیست.
  f3ExplainFa: "در خط ۷، میکی دربارهٔ یک نفر دیگر (علی) می‌پرسد: «あのかたは どなたですか»."
assessmentRole: mastery_M4
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m4-2` — listen-who-asked (شنیداری خالص: چه/از چه کسی پرسید) · d۳
```yaml ex:ex-fm01-gate-m4-2
op: revise
id: ex-fm01-gate-m4-2
type: listen-who-asked
targetSkill: listening
targetConcept: listen-vowel-length
assessesConcepts:
  - gr-mo
  - voc-kankokujin
lineRef: s-first-meeting-01-l9
difficulty: 3
promptFa: اگر خط ۹ را گوش بدهی (یا در مکالمه مرور کنی)، یامادا چه چیزی می‌پرسد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: آیا کیم استاد است؟
  - id: b
    label: کیم از کجا آمده است؟
  - id: c
    label: آیا کیم هم چینی است؟
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در این خط دربارهٔ شغل کیم پرسیده نمی‌شود.
  b: خاستگاه کیم در خط ۱۲ گفته می‌شود، نه در این پرسش.
feedback:
  f1Fa: در این خط، یامادا یک حدس می‌زند و دربارهٔ ملیت کیم سؤال می‌پرسد.
  f2HintFa: به ساخت «キムさんも ...ですか» توجه کن.
  f3ExplainFa: "جملهٔ خط ۹ این است: «キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟»"
assessmentRole: mastery_M4
referenceBlockId: null
```

## سنجهٔ M5 — 2 سؤال

### سؤال `ex-fm01-gate-m5-1` — speaker-identify (چه کسی گفت (صوت)) · d۲
```yaml ex:ex-fm01-gate-m5-1
op: revise
id: ex-fm01-gate-m5-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: در خط ۱۰، چه کسی جمله را با «いいえ» شروع می‌کند و چرا؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l10
options:
  - id: a
    label: سورا — چون می‌خواهد حدس نادرست دربارهٔ کیم را مودبانه اصلاح کند
  - id: b
    label: یامادا — چون از جواب ناراحت شده است
  - id: c
    label: کیم — چون می‌خواهد خودش را معرفی کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در این جمله نشانه‌ای از ناراحتی یا دعوا نیست؛ فقط یک اصلاح مودبانه است.
  c: موضوع جمله کیم است، اما گویندهٔ این جمله سوراست.
feedback:
  f1Fa: «いいえ» اینجا برای ردّ مودبانهٔ یک حدس نادرست آمده است.
  f2HintFa: بعد از «いいえ»، گوینده توضیح می‌دهد که کیم چینی نیست و اهل کرهٔ جنوبی است.
  f3ExplainFa: "گوینده سوراست. او می‌گوید: «いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです» یعنی حدس را رد می‌کند و اطلاعات درست را می‌گوید."
assessmentRole: mastery_M5
referenceBlockId: null
```

### سؤال `ex-fm01-gate-m5-2` — response-select (پاسخ موقعیتی) · d۲
```yaml ex:ex-fm01-gate-m5-2
op: revise
id: ex-fm01-gate-m5-2
type: response-select
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: در خط ۱۱، یامادا بعد از شنیدن اطلاعات درست دربارهٔ کیم چه واکنشی نشان می‌دهد؟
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
  a: این جمله معرفی خودِ کیم است، نه واکنش یامادا.
  c: این جمله معرفی یامادا در آغاز مکالمه است و به خبر تازه مربوط نیست.
feedback:
  f1Fa: وقتی خبر تازه‌ای می‌شنوی، می‌توانی اول واکنش نشان بدهی و بعد بگویی فهمیده‌ای.
  f2HintFa: واکنش یامادا دو جملهٔ کوتاه پشت سر هم است.
  f3ExplainFa: پاسخ درست «そうですか。わかりました» است؛ یعنی «آه، این‌طور است. فهمیدم.»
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
bodyFa: در این ایستگاه فقط به مکالمه گوش بده. لازم نیست همهٔ جمله‌ها را بفهمی؛ طبیعی است که بعضی واژه‌ها و ساخت‌ها
  برایت تازه باشند. در ایستگاه‌های بعدی همین مکالمه را بخش‌به‌بخش یاد می‌گیری. میکی دوستش سورا را برای نخستین بار
  به کافهٔ یامادا می‌آورد. علی، استاد ایرانی، کنار پنجره نشسته است و کمی بعد کیم هم به جمع اضافه می‌شود.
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
→ خطوط مکالمه در `reference/dialogue.md` — اینجا هدف «مواجهه» است، نه پرسش جزئی.

## بلوک 3 · `blk-a1-check` — exercise (تمرین)
```yaml blk:blk-a1-check
kind: exercise
id: blk-a1-check
exerciseIds:
  - ex-fm01-a1-gist-1
  - ex-fm01-a1-gist-2
  - ex-fm01-a1-gist-3
```

### سؤال `ex-fm01-a1-gist-1` — gist-select (درک کلی مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a1-gist-1
op: revise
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

### سؤال `ex-fm01-a1-gist-2` — gist-select (درک کلی مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a1-gist-2
op: revise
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
  f3ExplainFa: بخش نخست مکالمه دربارهٔ سلام‌و‌احوال‌پرسی و معرفی اولیهٔ افراد است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): در این بخش چند نفر نام یا اطلاعاتی دربارهٔ خودشان می‌گویند.

### سؤال `ex-fm01-a1-gist-3` — gist-select (درک کلی مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a1-gist-3
op: revise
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
objectiveFa: "۸ واژهٔ مهم برای معرفی آدم‌ها را بشناس: من، さん، سه ملیت، دانشگاه، استاد و «آن شخص (با احترام)»."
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
- هدف: ۸ واژهٔ مهم برای معرفی آدم‌ها را بشناس: من، さん، سه ملیت، دانشگاه، استاد و «آن شخص (با احترام)».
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
op: revise
id: ex-fm01-v1-p1-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-watashi
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به این واژه گوش بده. معنی آن چیست؟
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
    label: آن شخص (با احترام)
  - id: c
    label: من
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این معنی برای «من» نیست؛ «わたし» دربارهٔ خودِ گوینده است.
  b: «آن شخص (با احترام)» در این فصل با «あのかた» می‌آید، نه با این واژه.
feedback:
  f1Fa: این واژه را وقتی می‌شنوی که کسی دربارهٔ خودش حرف می‌زند.
  f2HintFa: "به اولین واژهٔ کارت‌هایی که دیدی برگرد: این همان ضمیر «من» است."
  f3ExplainFa: «わたし» یعنی «من».
assessmentRole: practice
referenceBlockId: blk-v1-card-watashi
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): به اولین واژهٔ کارت‌هایی که دیدی برگرد: این همان ضمیر «من» است.

### سؤال `ex-fm01-v1-p1-aud-2` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v1-p1-aud-2
op: revise
id: ex-fm01-v1-p1-aud-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-nihonjin
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به این واژه گوش بده. نام کدام ملیت را می‌شنوی؟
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
    label: اهل کرهٔ جنوبی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «چینی» می‌شود «ちゅうごくじん» و با صدای «چو» شروع می‌شود.
  c: «اهل کرهٔ جنوبی» می‌شود «かんこくじん» و با صدای «کان» شروع می‌شود.
feedback:
  f1Fa: "به بخش اول واژه گوش کن: «نی‌هون...» را شنیدی."
  f2HintFa: این واژه ملیت کسی است که اهل «نیهون» (ژاپن) است.
  f3ExplainFa: «にほんじん» یعنی «ژاپنی (اهل ژاپن)».
assessmentRole: practice
referenceBlockId: blk-v1-card-nihonjin
```
- هدف: `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): این واژه ملیت کسی است که اهل «نیهون» (ژاپن) است.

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
op: revise
id: ex-fm01-v1-p2-txt-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: معنی واژهٔ «だいがく» کدام است؟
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
  b: «مدرسه» در ژاپنی واژهٔ دیگری است و در این فصل آموزش داده نشده.
  c: «معلم یا استاد» در این فصل با «せんせい» می‌آید.
feedback:
  f1Fa: این واژه نام جایی است که در آن آموزش عالی ارائه می‌شود.
  f2HintFa: به معنای خود واژه توجه کن؛ «だいがく» نام یک نهاد آموزشی است.
  f3ExplainFa: «だいがく» یعنی «دانشگاه».
assessmentRole: practice
referenceBlockId: blk-v1-card-daigaku
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): به معنای خود واژه توجه کن؛ «だいがく» نام یک نهاد آموزشی است.

### سؤال `ex-fm01-v1-p2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-v1-p2-aud-1
op: revise
id: ex-fm01-v1-p2-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به این واژه گوش بده. نام کدام ملیت را می‌شنوی؟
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
  a: «ژاپنی» را با «にほんじん» می‌گویند.
  b: «ایرانی» را با «イランじん» می‌گویند.
feedback:
  f1Fa: 'به ابتدای واژه گوش کن: بخش «ちゅう» را با واکهٔ کشیده می‌شنوی.'
  f2HintFa: 'این واژه شش مورا دارد: ちゅ・う・ご・く・じ・ん.'
  f3ExplainFa: «ちゅうごくじん» یعنی «چینی؛ اهل چین».
assessmentRole: practice
referenceBlockId: blk-v1-card-chuugokujin
```
- هدف: `voc-chuugokujin`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): این واژه شش مورا دارد: ちゅ・う・ご・く・じ・ん.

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
op: revise
id: ex-fm01-v1-p3-match-1
type: match-in-line
targetSkill: vocab
targetConcept: voc-iranjin
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: در خط ۸، یامادا ملیت علی را با کدام واژه می‌گوید؟
promptJa: null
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
  a: «かんこくじん» یعنی «اهل کرهٔ جنوبی» و در بخش دوم مکالمه دربارهٔ کیم می‌آید.
  b: «ちゅうごくじん» یعنی چینی و دربارهٔ سورا استفاده شده است.
feedback:
  f1Fa: خط ۸ دربارهٔ علی است؛ دنبال ملیتی باش که به ایران مربوط می‌شود.
  f2HintFa: نام کشور «ایران» را در یکی از گزینه‌ها می‌بینی.
  f3ExplainFa: "در خط ۸ می‌شنویم: «アリさんです。イランじんです». پس واژهٔ درست «イランじん» است."
assessmentRole: practice
referenceBlockId: blk-v1-card-iranjin
```
- هدف: `voc-iranjin`
- صوت: —
- Hint (F2): نام کشور «ایران» را در یکی از گزینه‌ها می‌بینی.

## بلوک 12 · `blk-v1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v1-wrap
kind: wrap-up
id: blk-v1-wrap
titleFa: جمع‌بندی این ایستگاه
itemsFa:
- 'در این ایستگاه ۸ واژهٔ مهم را یاد گرفتی: わたし، 〜さん، にほんじん، ちゅうごくじん، だいがく، せんせい، あのかた و イランじん.'
- برای این واژه‌ها کارت مرور هم ثبت شده است تا در مرورهای بعدی دوباره تمرینشان کنی.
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
titleFa: جملهٔ سادهٔ «X هست Y» — AはBです
objectiveFa: با الگوی «AはBです» یک جملهٔ ساده دربارهٔ خودت یا دیگران بساز.
knowledge:
  taughtHere:
    - gr-desu-identity
    - identity-statement
  cumulativeBeforeCount: 298
  cumulativeCount: 290
---

# ایستگاه ۳ — جملهٔ سادهٔ «X هست Y» — AはBです

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: با الگوی «AはBです» یک جملهٔ ساده دربارهٔ خودت یا دیگران بساز.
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
→ خطوط مکالمه در `reference/dialogue.md` — این‌جا الگو را داخل جملهٔ واقعی می‌بینی.

## بلوک 2 · `blk-g1-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g1-rule
kind: rule-card
id: blk-g1-rule
patternJa: AはBです
titleFa: 'جملهٔ هویت: «A، ‏B است»'
bodyFa: 'با این الگو دربارهٔ یک شخص یا چیز حرف می‌زنی: اول موضوع را می‌آوری، بعد は را می‌گذاری، سپس هویت یا نقش
  را می‌گویی و در پایان です می‌آید. は در این کاربرد «وا» خوانده می‌شود و موضوع جمله را نشان می‌دهد؛ آن را همیشه معادل
  دقیق فاعل فارسی ندان.'
structureTable:
  dir: ltr
  headers:
  - موضوع جمله
  - は
  - هویت یا نقش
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
    - イランじん
    - です
persianBridgeFa: 'در این الگوی ساده، ترتیب ژاپنی برای فارسی‌زبان‌ها نسبتاً آشناست: موضوع، سپس اطلاعاتی که دربارهٔ
  آن می‌دهیم و در پایان です. توجه کن که این شباهت را نباید به همهٔ ساخت‌های ژاپنی تعمیم داد. عبارت «だいがくの せんせい» در
  خط ۸ به معنی «استاد دانشگاه» است؛ ذرهٔ の در این فصل به‌طور مستقل آموزش داده نمی‌شود.'
```

جدول ساختار (dir=ltr):

| A (دربارهٔ چه کسی) | は | B (هویت/نقش) | です |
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
  fa: من ژاپنی هستم.
  whyFa: این جمله از خود مکالمه (خط ۳) آمده و نمونهٔ کامل همین الگو است.
  lineRef: s-first-meeting-01-l3
- id: g1-ex-2
  role: near
  ja: ソラさんは ちゅうごくじんです。
  reading: sora-san wa chuugokujin desu
  fa: سورا-سان چینی است.
  whyFa: ساخت جمله همان است؛ فقط موضوع و ملیت تغییر کرده‌اند.
  lineRef: s-first-meeting-01-l6
- id: g1-ex-3
  role: varied
  ja: アリさんは イランじんです。
  reading: ari-san wa iranjin desu
  fa: علی-سان ایرانی است.
  whyFa: این جمله نیز از خط ۸ می‌آید و همان الگوی «موضوع + は + هویت + です» را نشان می‌دهد.
  lineRef: s-first-meeting-01-l8
- id: g1-ex-4
  role: faded
  ja: ___は イランじんです。
  reading: … wa iranjin desu
  fa: '... ایرانی است/هستم.'
  whyFa: حالا نوبت توست؛ جای خالی را با یک نام پر کن.
  selfExplainFa: جای خالی را با نام دلخواه پر کن و جمله را یک‌بار بلند بخوان.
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
op: revise
id: ex-fm01-g1-order-1
type: word-order
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: جملهٔ «من چینی هستم» را مرتب کن.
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
  f1Fa: اول بگو دربارهٔ چه کسی حرف می‌زنی، بعد هویت را بگو، و آخر جمله です بیاید.
  f2HintFa: «わたしは» اول می‌آید و «です» همیشه آخر این جمله می‌نشیند.
  f3ExplainFa: "جملهٔ درست: «わたしは ちゅうごくじんです» یعنی «من چینی هستم»."
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): «わたしは» اول می‌آید و «です» همیشه آخر این جمله می‌نشیند.

## بلوک 5 · `blk-g1-input` — structured-input (ورودی ساختاریافته)
```yaml blk:blk-g1-input
kind: structured-input
id: blk-g1-input
questionFa: طبق خط ۸، شغل علی-سان چیست؟
lineRef: s-first-meeting-01-l8
assessesConcepts:
- gr-desu-identity
- voc-sensee
- voc-daigaku
options:
- id: a
  label: استاد دانشگاه
- id: b
  label: دانشجوی دانشگاه
- id: c
  label: مدیر دانشگاه
correctOptionId: a
explainFa: «だいがく» یعنی «دانشگاه» و «せんせい» یعنی «معلم یا استاد». عبارت «だいがくの せんせい» در این مکالمه یعنی «استاد دانشگاه».
  ذرهٔ の در این فصل به‌صورت مستقل آموزش داده نمی‌شود.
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
op: revise
id: ex-fm01-g1-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را کامل کن: «علی-سان ایرانی است.»'
promptJa: アリさんは イランじん ___。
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
- イランじん
- null
- 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ですか» جمله را به سؤال تبدیل می‌کند، اما اینجا جمله خبری است.
  c: «ですね» برای تأیید یا بازگوییِ چیزی است که گوینده آن را فهمیده؛ اینجا فقط هویت علی را بیان می‌کنیم.
feedback:
  f1Fa: این جمله خبری است؛ نه سؤال است و نه تأیید.
  f2HintFa: برای گفتن «A، B است» در پایان جمله از です استفاده می‌کنیم.
  f3ExplainFa: 'جملهٔ درست: «アリさんは イランじんです»؛ یعنی «علی-سان ایرانی است».'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): برای گفتن «A، B است» در پایان جمله از です استفاده می‌کنیم.

### سؤال `ex-fm01-g1-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g1-prod-1
op: revise
id: ex-fm01-g1-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: جملهٔ «من ایرانی هستم» را بساز.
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
distractorRationaleFa: {}
feedback:
  f1Fa: "ترتیب جمله را از الگو به یاد بیاور: موضوع، بعد هویت، بعد پایان جمله."
  f2HintFa: اول «من»، بعد «ایرانی»، و در آخر «です».
  f3ExplainFa: "جملهٔ درست: «わたしは イランじんです»."
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): اول «من»، بعد «ایرانی»، و در آخر «です».

### سؤال `ex-fm01-g1-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g1-prod-2
op: revise
id: ex-fm01-g1-prod-2
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: جملهٔ «علی-سان استاد است» را بساز.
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
  ja: アリさん
- id: n2
  ja: は
- id: n3
  ja: せんせい
- id: n4
  ja: です
acceptedChipOrder:
- n1
- n2
- n3
- n4
distractorRationaleFa: {}
feedback:
  f1Fa: قطعه‌ها را به ترتیب جملهٔ ژاپنی بچین.
  f2HintFa: اول موضوع جمله می‌آید، بعد は، سپس نقش و در پایان です.
  f3ExplainFa: 'جملهٔ درست: «アリさんは せんせいです»؛ یعنی «علی-سان استاد است».'
assessmentRole: practice
referenceBlockId: blk-g1-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): اول موضوع جمله می‌آید، بعد は، سپس نقش و در پایان です.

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
titleFa: ترتیب جمله و حذف «من»
objectiveFa: بفهم چرا در ژاپنی گاهی «من» گفته نمی‌شود و چرا ترتیب این جمله برای فارسی‌زبان‌ها آشناست.
knowledge:
  taughtHere:
    - sov-bridge-persian
  cumulativeBeforeCount: 300
  cumulativeCount: 289
---

# ایستگاه ۴ — ترتیب جمله و حذف «من»

- نوع: `structure` · هسته: بله · زمان: ~۳′
- هدف: بفهم چرا در ژاپنی گاهی «من» گفته نمی‌شود و چرا ترتیب این جمله برای فارسی‌زبان‌ها آشناست.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l4`
- در این ایستگاه تدریس می‌شود: `sov-bridge-persian`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-st-rule` — rule-card (کارت قاعده)
```yaml blk:blk-st-rule
kind: rule-card
id: blk-st-rule
patternJa: (わたしは) …です
titleFa: وقتی موضوع معلوم است، می‌شود آن را نگفت
bodyFa: در ژاپنی، وقتی از بافت گفتگو معلوم باشد دربارهٔ چه کسی حرف می‌زنیم، معمولاً لازم نیست موضوع را هر بار تکرار
  کنیم. مثلاً در خط ۴، سورا می‌گوید «ソラです» و «わたしは» را نمی‌آورد، چون شنونده می‌فهمد منظور خودش است. در این الگو،
  です در پایان جمله می‌آید؛ اما این ترتیب را نباید به همهٔ جمله‌های ژاپنی تعمیم داد.
structureTable:
  headers:
  - خط ۳ (موضوع گفته شده)
  - خط ۴ (موضوع حذف شده)
  rows:
  - - はじめまして、やまだです。わたしは にほんじんです。
    - はじめまして、ソラです。
persianBridgeFa: در فارسی هم گاهی می‌گوییم «سورا هستم» و ضمیر «من» را نمی‌آوریم، چون از موقعیت معلوم است دربارهٔ
  خودمان حرف می‌زنیم. ژاپنی نیز در چنین موقعیت‌هایی موضوع را حذف می‌کند؛ این حذف به بافت گفتگو وابسته است.
honestyLabelFa: 'نکته: شباهت ترتیب جمله در فارسی و ژاپنی در این الگو می‌تواند کمک‌کننده باشد، اما این یک قاعدهٔ
  کلی برای همهٔ جمله‌ها نیست.'
```

جدول ساختار (dir=rtl):

| خط ۳ (موضوع گفته شده) | خط ۴ (موضوع حذف شده) |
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
    fa: من ژاپنی هستم. (موضوع گفته شده)
    whyFa: خط ۳ جملهٔ کامل را نشان می‌دهد.
    lineRef: s-first-meeting-01-l3
  - id: st-ex-2
    role: varied
    ja: はじめまして、ソラです。
    reading: hajimemashite, sora desu
    fa: از آشنایی‌تان خوشبختم؛ سورا هستم. (بدون گفتن «わたしは»)
    whyFa: در خط ۴، موضوع واضح است و برای همین دوباره گفته نشده.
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
op: revise
id: ex-fm01-st-order-1
type: word-order
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: جملهٔ «یامادا ژاپنی است» را با ترتیب درست ژاپنی بچین.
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
  f1Fa: اول موضوع می‌آید، بعد هویت، و آخر جمله です.
  f2HintFa: «やまだは» را اول بگذار و «です» را آخر.
  f3ExplainFa: "جملهٔ درست: «やまだは にほんじんです»."
assessmentRole: practice
referenceBlockId: blk-st-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): «やまだは» را اول بگذار و «です» را آخر.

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
titleFa: پرسیدن و تأیید — ですか و ですね
objectiveFa: با ですか سؤال بساز و با ですね چیزی را که فهمیده‌ای مودبانه تأیید کن.
knowledge:
  taughtHere:
    - chrk-hai
    - gr-desu-qa
    - identity-question
    - listen-final-intonation
  cumulativeBeforeCount: 301
  cumulativeCount: 292
---

# ایستگاه ۵ — پرسیدن و تأیید — ですか و ですね

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: با ですか سؤال بساز و با ですね چیزی را که فهمیده‌ای مودبانه تأیید کن.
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
→ خطوط مکالمه در `reference/dialogue.md` — این‌جا می‌بینی چطور با همین الگو سؤال می‌پرسند و تأیید می‌کنند.

## بلوک 2 · `blk-g2-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g2-rule
kind: rule-card
id: blk-g2-rule
patternJa: です / ですか / ですね
titleFa: سه پایانِ مهم برای یک جمله
bodyFa: 'پایان جمله به شنونده کمک می‌کند نوع جمله را تشخیص دهد: です برای بیان خبری، ですか برای پرسش بله/خیر و ですね برای
  تأیید یا بازبینیِ مؤدبانهٔ چیزی که گوینده برداشت کرده است. آهنگ صدا هم می‌تواند کمک کند، اما به‌تنهایی معیار مطمئنی
  نیست؛ به خودِ ساخت پایانی توجه کن.'
structureTable:
  headers:
  - شکل
  - کاربرد
  - مثال
  rows:
  - - です
    - بیان خبر یا هویت
    - にほんじんです。
  - - ですか
    - ساخت پرسش بله/خیر
    - にほんじんですか。
  - - ですね
    - تأیید یا بازبینیِ مؤدبانه
    - ソラさんですね。
```

جدول ساختار (dir=rtl):

| شکل | کار | آهنگ آخر جمله | مثال |
| --- | --- | --- | --- |
| です | خبر ساده | پایین‌تر | にほんじんです |
| ですか | سؤال | بالاتر | にほんじんですか |
| ですね | تأیید | ملایم/کمی پایین | ソラさんですね |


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
op: revise
id: ex-fm01-g2-engage-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: 'جای خالی را کامل کن: «پس شما سورا-سان هستید.»'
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
  a: «です» فقط خبر ساده می‌دهد؛ اینجا گوینده دارد چیزی را تأیید می‌کند.
  b: «ですか» سؤال مستقیم می‌سازد، اما این جمله تأییدی است.
feedback:
  f1Fa: وقتی چیزی را شنیده‌ای و می‌خواهی برداشتت را مؤدبانه تأیید کنی، از ですね استفاده می‌شود.
  f2HintFa: معنی جمله «پس شما سورا-سان هستید» است؛ گوینده برداشت خود را تأیید می‌کند.
  f3ExplainFa: «ソラさんですね» یعنی «پس شما سورا-سان هستید». در اینجا ですね نقش تأییدی دارد.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): معنی جمله «پس شما سورا-سان هستید» است؛ گوینده برداشت خود را تأیید می‌کند.

## بلوک 5 · `blk-g2-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g2-examples
kind: example-set
id: blk-g2-examples
examples:
- id: g2-ex-1
  role: anchor
  ja: ソラさんですね。ちゅうごくじんですか。
  reading: sora-san desu ne. chuugokujin desu ka.
  fa: پس شما سورا-سان هستید. آیا چینی هستید؟
  whyFa: 'این دو جمله در خط ۵ پشت سر هم آمده‌اند: ابتدا یامادا برداشتش را تأیید می‌کند و سپس سؤال می‌پرسد.'
  lineRef: s-first-meeting-01-l5
- id: g2-ex-2
  role: near
  ja: あのかたは どなたですか。
  reading: anokata wa donata desu ka.
  fa: ایشان چه کسی هستند؟
  whyFa: در این جمله، ですか پرسش مؤدبانه می‌سازد؛ گوینده دربارهٔ شخص دیگری سؤال می‌کند.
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
op: revise
id: ex-fm01-g2-aud-1
type: audio-meaning
targetSkill: listening
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
  - listen-final-intonation
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: خط ۷ را گوش بده. این جمله سؤال است یا تأیید؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: تأیید (ですね)
  - id: b
    label: خبر ساده (です)
  - id: c
    label: سؤال (ですか)
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: تأیید با ですね می‌آید و معمولاً آهنگ آخرش مثل سؤال بالا نمی‌رود.
  b: خبر ساده با です می‌آید و پایانش پایین‌تر است.
feedback:
  f1Fa: "به آخر جمله گوش کن: اگر か بشنوی و آهنگ بالا برود، سؤال است."
  f2HintFa: این جمله دربارهٔ «چه کسی بودن» یک نفر می‌پرسد.
  f3ExplainFa: خط ۷ «あのかたは どなたですか» است؛ پس سؤال است.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa` + `listen-final-intonation`
- صوت: —
- Hint (F2): این جمله دربارهٔ «چه کسی بودن» یک نفر می‌پرسد.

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
op: revise
id: ex-fm01-g2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: 'جای خالی را کامل کن: «پس شما سورا-سان هستید. آیا چینی هستید؟»'
promptJa: ソラさんですね。ちゅうごくじん___。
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
correctOptionId: b
clozeTokens:
- ソラさんですね。
- ちゅうごくじん
- null
- 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «です» فقط جملهٔ خبری می‌سازد و در اینجا نشانهٔ سؤال را ندارد.
  c: «ですね» برداشت یا گفته‌ای را تأیید می‌کند؛ اینجا سؤال مستقیم می‌پرسیم.
feedback:
  f1Fa: جملهٔ اول برداشت گوینده را تأیید می‌کند؛ جملهٔ دوم یک سؤال است.
  f2HintFa: برای ساخت سؤال بله/خیر، ですか را در پایان بیاور.
  f3ExplainFa: 'جملهٔ درست: «ソラさんですね。ちゅうごくじんですか»؛ یعنی «پس شما سورا-سان هستید. آیا چینی هستید؟».'
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): برای ساخت سؤال بله/خیر، ですか را در پایان بیاور.

### سؤال `ex-fm01-g2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g2-prod-1
op: revise
id: ex-fm01-g2-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: با توجه به موضوعی که از قبل معلوم است، سؤال «استاد است؟» را بساز.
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
distractorRationaleFa: {}
feedback:
  f1Fa: برای پرسیدن سؤال بله/خیر، か را در پایان جمله می‌آوریم.
  f2HintFa: ابتدا せんせい، سپس です و در پایان か.
  f3ExplainFa: «せんせいですか» یعنی «استاد است؟»؛ موضوع جمله از بافت گفتگو معلوم است.
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): ابتدا せんせい، سپس です و در پایان か.

### سؤال `ex-fm01-g2-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g2-prod-2
op: replace
id: ex-fm01-g2-prod-2
type: produce-template
targetSkill: production
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: جملهٔ «آیا سورا چینی است؟» را بساز.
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
- id: q4
  ja: ソラさんは
- id: q5
  ja: ちゅうごくじん
- id: q6
  ja: です
- id: q7
  ja: か
acceptedChipOrder:
- q4
- q5
- q6
- q7
distractorRationaleFa: {}
feedback:
  f1Fa: برای ساختن سؤال بله/خیر، か در پایان جمله می‌آید.
  f2HintFa: اول «ソラさんは»، بعد ملیت، سپس です و در پایان か.
  f3ExplainFa: 'جملهٔ درست: «ソラさんは ちゅうごくじんですか»؛ یعنی «آیا سورا چینی است؟».'
assessmentRole: practice
referenceBlockId: blk-g2-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): اول «ソラさんは»، بعد ملیت، سپس です و در پایان か.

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
titleFa: عبارت‌های آشنایی
objectiveFa: عبارت‌های کلیدی آشنایی را در جای درست استفاده کنی.
knowledge:
  taughtHere:
    - chrk-anokata-donata
    - chrk-hajimemashite
    - chrk-konnichiwa
    - chrk-yoroshiku
  cumulativeBeforeCount: 305
  cumulativeCount: 292
---

# ایستگاه ۶ — عبارت‌های آشنایی

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: عبارت‌های کلیدی آشنایی را در جای درست استفاده کنی.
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
op: revise
id: ex-fm01-e1-resp-1
type: response-select
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: اولین بار است کسی را می‌بینی و می‌خواهی خودت را معرفی کنی. با کدام عبارت شروع می‌کنی؟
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
  b: «こんにちは» سلام روزمره است، اما جملهٔ ویژهٔ شروع آشنایی نیست.
  c: «よろしく おねがいします» معمولاً در پایان معرفی گفته می‌شود.
feedback:
  f1Fa: برای شروع آشناییِ اولین دیدار، یک عبارت ویژه داریم.
  f2HintFa: "ترتیب رایج این است: اول はじめまして، بعد معرفی، بعد よろしく おねがいします."
  f3ExplainFa: «はじめまして» یعنی «از آشنایی‌تان خوشبختم» و برای شروع اولین دیدار استفاده می‌شود.
assessmentRole: practice
referenceBlockId: blk-e1-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): ترتیب رایج این است: اول はじめまして، بعد معرفی، بعد よろしく おねがいします.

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
op: revise
id: ex-fm01-e1-engage-yoroshiku
type: response-select
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: s-first-meeting-01-l13
difficulty: 1
promptFa: معرفی تمام شده است. در پایان آشنایی معمولاً چه می‌گویید؟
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
  b: «はじめまして» برای شروع آشنایی است، نه پایان آن.
  c: «こんにちは» فقط سلام روزمره است.
feedback:
  f1Fa: این جمله برای بستنِ مودبانهٔ آشنایی استفاده می‌شود.
  f2HintFa: همان جمله‌ای که دو نفر در پایان مکالمه با هم گفتند.
  f3ExplainFa: در پایان آشنایی می‌گوییم «よろしく おねがいします».
assessmentRole: practice
referenceBlockId: blk-e1-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): همان جمله‌ای که دو نفر در پایان مکالمه با هم گفتند.

## بلوک 6 · `blk-e1-ret-2` — exercise (تمرین)
```yaml blk:blk-e1-ret-2
kind: exercise
id: blk-e1-ret-2
exerciseIds:
  - ex-fm01-e1-resp-2
```

### سؤال `ex-fm01-e1-resp-2` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e1-resp-2
op: revise
id: ex-fm01-e1-resp-2
type: response-select
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: بعد از گفتن اسم و چند جمله دربارهٔ خودت، با کدام عبارت معرفی‌ات را جمع می‌بندی؟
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
  a: «はじめまして» را اول آشنایی می‌گوییم.
  c: «そうですか» واکنش به خبر تازه است، نه جملهٔ پایان معرفی.
feedback:
  f1Fa: این عبارت پایان طبیعیِ یک معرفی کوتاه است.
  f2HintFa: بعد از معرفی، معمولاً همین جمله را می‌گویند.
  f3ExplainFa: جملهٔ درست «よろしく おねがいします» است.
assessmentRole: practice
referenceBlockId: blk-e1-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): بعد از معرفی، معمولاً همین جمله را می‌گویند.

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
op: revise
id: ex-fm01-e1-engage-anokata
type: response-select
targetSkill: expression
targetConcept: chrk-anokata-donata
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: می‌خواهی با احترام دربارهٔ شخص دیگری بپرسی «ایشان چه کسی هستند؟». کدام جمله مناسب است؟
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
  b: این جمله یعنی «استاد است؟» و فقط دربارهٔ شغل می‌پرسد.
  c: این یعنی «من هستم» و جواب است، نه سؤال.
feedback:
  f1Fa: برای پرسش محترمانه دربارهٔ شخصی دیگر، از عبارت آموخته‌شده استفاده کن.
  f2HintFa: جمله با «あのかたは» شروع می‌شود.
  f3ExplainFa: «あのかたは どなたですか» یعنی «ایشان چه کسی هستند؟».
assessmentRole: practice
referenceBlockId: blk-e1-card-anokata
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): جمله با «あのかたは» شروع می‌شود.

## بلوک 9 · `blk-e1-ret-3` — exercise (تمرین)
```yaml blk:blk-e1-ret-3
kind: exercise
id: blk-e1-ret-3
exerciseIds:
  - ex-fm01-e1-order-1
```

### سؤال `ex-fm01-e1-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲ · practice
```yaml ex:ex-fm01-e1-order-1
op: revise
id: ex-fm01-e1-order-1
type: dialogue-order
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: سه بخش یک معرفی ساده را به ترتیب درست بچین.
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
  f1Fa: اول شروع آشنایی، بعد معرفی خودت، بعد پایان مودبانه.
  f2HintFa: «はじめまして» همیشه اول می‌آید و «よろしく おねがいします» آخر.
  f3ExplainFa: "ترتیب درست: はじめまして → [نام]です → よろしく おねがいします."
assessmentRole: practice
referenceBlockId: blk-e1-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): «はじめまして» همیشه اول می‌آید و «よろしく おねがいします» آخر.

## بلوک 10 · `blk-e1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e1-wrap
kind: wrap-up
id: blk-e1-wrap
titleFa: جمع‌بندی عبارت‌های آشنایی
itemsFa:
  - "یک معرفی ساده معمولاً این طور پیش می‌رود: こんにちは → はじめまして → [نام]です → よろしく おねがいします."
  - "برای پرسیدن مودبانه دربارهٔ یک نفر دیگر هم یاد گرفتی: あのかたは どなたですか."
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
titleFa: تمرین شنیداری
bodyFa: "در این ایستگاه بیشتر با گوش تمرین می‌کنی. اول یاد می‌گیری کشیده‌بودن یک صدا چقدر مهم است، بعد با چند سؤال کوتاه، شنیدنت را محک می‌زنی. هر جا صدا هست، قبل از دیدن جواب گوش بده."
```

## بلوک 2 · `blk-l1-vl-rule` — rule-card (کارت قاعده)
```yaml blk:blk-l1-vl-rule
kind: rule-card
id: blk-l1-vl-rule
patternJa: せんせい ↔ せんせ
titleFa: کشیده بگویم یا کوتاه؟ فرق دارد
bodyFa: 'در ژاپنی، کوتاه یا کشیده بودن واکه بخشی از تلفظ واژه است و می‌تواند واژه را از شکل درستش دور کند یا با
  واژه‌ای دیگر اشتباه‌پذیر کند. «せんせい» چهار مورا دارد: せ・ん・せ・い؛ واکهٔ پایانی کشیده ادا می‌شود. در «ちゅうごく» نیز بخش
  ちゅう شامل دو مورا (ちゅ + う) است.'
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
listenNoteFa: صورت‌های معیار را می‌توانی گوش بدهی. شکل‌های ناقص فقط برای مقایسه‌اند و در این تمرین به‌عنوان واژهٔ
  درست به کار نمی‌روند.
persianBridgeFa: در این تمرین، طول واکه را از روی صدای ژاپنی تشخیص بده؛ کشیدگی را با کشیدن دلخواهِ یک صدای فارسی
  جایگزین نکن. به تعداد موراها و مدت هر بخش گوش کن.
```

جدول ساختار (dir=rtl):

| شکل درست (کشیده) | شکل نادرست (کوتاه/ناقص) | نکتهٔ شنیداری |
| --- | --- | --- |
| せんせい — استاد (۴ مورا) | せんせ — این شکل درست نیست | آخر واژه کشیده شنیده می‌شود |
| ちゅうごく — چین | ちゅごく — این شکل درست نیست | بخش ちゅう کشیده ادا می‌شود |


## بلوک 3 · `blk-l1-engage-1` — exercise (تمرین)
```yaml blk:blk-l1-engage-1
kind: exercise
id: blk-l1-engage-1
exerciseIds:
  - ex-fm01-l1-engage-1
```

### سؤال `ex-fm01-l1-engage-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l1-engage-1
op: revise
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
  b: در این گزینه صدای آخر کوتاه شده و واژه ناقص است.
  c: این شکل نوشتار درست این واژه نیست؛ کشیدگی آخر را این‌طور نمی‌نویسیم.
feedback:
  f1Fa: به آخر واژه دقت کن؛ یک صدای کشیده می‌شنوی.
  f2HintFa: "این واژه ۴ مورا دارد: せ・ん・せ・い."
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
op: revise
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
  f2HintFa: کسی که در این بخش چینی بودنش را تأیید می‌کند، سوراست.
  f3ExplainFa: "گویندهٔ خط ۶ سوراست: «はい、わたしは ちゅうごくじんです»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `voc-chuugokujin`
- صوت: —
- Hint (F2): کسی که در این بخش چینی بودنش را تأیید می‌کند، سوراست.

### سؤال `ex-fm01-l1-gist-1` — gist-select (درک کلی مکالمه) · d۲ · practice
```yaml ex:ex-fm01-l1-gist-1
op: revise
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
  f3ExplainFa: یامادا در خط ۳ خودش را معرفی می‌کند.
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
op: revise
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
  f1Fa: "به بخش اول واژه گوش کن: «دا-ای...» را می‌شنوی."
  f2HintFa: "این واژه ۴ مورا دارد: だ・い・が・く."
  f3ExplainFa: شکل درست «だいがく» است.
assessmentRole: practice
referenceBlockId: blk-l1-vl-rule
```
- هدف: `voc-daigaku` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-daigaku)
- Hint (F2): این واژه ۴ مورا دارد: だ・い・が・く.

### سؤال `ex-fm01-l1-mp-2` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l1-mp-2
op: revise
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
titleFa: تمرین — جمع‌بندی بخش اول
objectiveFa: واژه‌ها، جمله‌سازی و پرسش‌های بخش اول را با هم تمرین کنی.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 310
  cumulativeCount: 288
---

# ایستگاه ۸ — تمرین — جمع‌بندی بخش اول

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: واژه‌ها، جمله‌سازی و پرسش‌های بخش اول را با هم تمرین کنی.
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
op: revise
id: ex-fm01-p1-c1-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-watashi
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: "گرم‌کردن: این واژه را بشنو. معنی‌اش چیست؟"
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
op: revise
id: ex-fm01-p1-c1-aud-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-iranjin
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: "گرم‌کردن: این واژه را بشنو. کدام ملیت است؟"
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
op: revise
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
  f2HintFa: اول موضوع، بعد هویت، بعد です.
  f3ExplainFa: "جملهٔ درست: «やまだは にほんじんです»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): اول موضوع، بعد هویت، بعد です.

### سؤال `ex-fm01-p1-c2-cloze-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-p1-c2-cloze-1
op: revise
id: ex-fm01-p1-c2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: "جای خالی را کامل کن: «ایشان چه کسی هستند؟»"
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
  f2HintFa: برای ساخت سؤال مستقیم از ですか استفاده می‌کنیم.
  f3ExplainFa: "جملهٔ درست: «あのかたは どなたですか»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): برای ساخت سؤال مستقیم از ですか استفاده می‌کنیم.

### سؤال `ex-fm01-p1-c2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p1-c2-prod-1
op: revise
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
  f2HintFa: اول «من»، بعد ملیت، بعد です.
  f3ExplainFa: "جملهٔ درست: «わたしは ちゅうごくじんです»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): اول «من»، بعد ملیت، بعد です.

### سؤال `ex-fm01-p1-c2-gist-1` — gist-select (درک کلی مکالمه) · d۲ · practice
```yaml ex:ex-fm01-p1-c2-gist-1
op: revise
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
  f3ExplainFa: در خط ۸، یامادا می‌گوید علی است، ایرانی است و استاد دانشگاه است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-desu-identity` · `voc-daigaku` · `voc-sensee`
- صوت: —
- Hint (F2): یکی از جمله‌ها دربارهٔ ملیت است و یکی دربارهٔ شغل.

### سؤال `ex-fm01-p1-c2-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-p1-c2-mp-1
op: revise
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
  b: این شکل کوتاه شده و ناقص است.
  c: این گزینه ترتیب صداها را عوض کرده است.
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
op: revise
id: ex-fm01-p1-c3-decode-1
type: kana-decode
targetSkill: vocab
targetConcept: voc-sensee
assessesConcepts:
- voc-sensee
lineRef: null
difficulty: 2
promptFa: این واژه را بخوان. کدام خوانش درست است؟
promptJa: せんせい
promptJaReading: sensei
audio: null
audioLineRef: null
options:
- id: a
  label: sense
- id: b
  label: sensei
- id: c
  label: sensen
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این گزینه بخش پایانیِ خوانش را ندارد.
  c: این گزینه پایان واژه را نادرست می‌نویسد.
feedback:
  f1Fa: خوانش واژه را با دقت و تا پایان بخوان.
  f2HintFa: پس از «sen»، بخش «sei» می‌آید.
  f3ExplainFa: خوانش استاندارد «せんせい» در رومن‌نویسی Hepburn به شکل «sensei» نوشته می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-sensee`
- صوت: —
- Hint (F2): پس از «sen»، بخش «sei» می‌آید.

### سؤال `ex-fm01-p1-c3-decode-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-fm01-p1-c3-decode-2
op: revise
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
  f2HintFa: "آن را تکه‌تکه بخوان: ちゅう + ごく + じん."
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
  - "تا اینجا توانستی واژه‌های اصلی هویت را بشناسی، با は و です جمله بسازی، سؤال بپرسی و چند عبارت مهم آشنایی را استفاده کنی."
  - "در بخش بعدی، وارد نیمهٔ دوم مکالمه می‌شویم و دربارهٔ کیم یاد می‌گیریم."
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
titleFa: معرفی خودت
objectiveFa: یک معرفی کوتاه و واقعی دربارهٔ خودت بسازی.
knowledge:
  taughtHere:
    - self-intro-production
  cumulativeBeforeCount: 310
  cumulativeCount: 289
---

# ایستگاه ۹ — معرفی خودت

- نوع: `integrate` · هسته: بله · زمان: ~۳′
- هدف: یک معرفی کوتاه و واقعی دربارهٔ خودت بسازی.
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
    ja: よろしく おねがいします。
    reading: yoroshiku onegai shimasu.
    fa: خوشحال می‌شوم از آشنایی با شما. حالا نوبت توست؛ معرفی کوتاه خودت را بساز.
    userReply:
      kind: template-build
      promptFa: معرفی کوتاه خودت را بساز. در جای نام، نام خودت را بگذار.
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
3. **میکی**: よろしく おねがいします。［yoroshiku onegai shimasu.］ — خوشحال می‌شوم از آشنایی با شما. حالا نوبت توست؛ معرفی کوتاه خودت را بساز.
   - پاسخ کاربر (template-build) — chips: はじめまして、(`ic1`) · ___NAME___(`ic2`) · です。(`ic3`) · よろしく おねがいします。(`ic4`)

## بلوک 2 · `blk-i1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i1-wrap
kind: wrap-up
id: blk-i1-wrap
titleFa: اولین معرفی کوتاه تو
itemsFa:
  - "حالا می‌توانی این جمله را برای خودت بسازی: はじめまして、[نام تو]です。よろしく おねがいします。"
  - "اگر می‌خواهی، یک‌بار بلند بخوان تا طبیعی‌تر شود."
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
titleFa: بازگشت به مکالمه — کیم وارد می‌شود
objectiveFa: نیمهٔ دوم مکالمه (خط ۹ تا ۱۳) را دوباره بشنو و برای بخش دوم آماده شو.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 311
  cumulativeCount: 288
---

# ایستگاه ۱۰ — بازگشت به مکالمه — کیم وارد می‌شود

- نوع: `anchor` · هسته: بله · زمان: ~۳′
- هدف: نیمهٔ دوم مکالمه (خط ۹ تا ۱۳) را دوباره بشنو و برای بخش دوم آماده شو.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-09-integrate`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a2-scene` — scene (کارت صحنه)
```yaml blk:blk-a2-scene
kind: scene
id: blk-a2-scene
titleFa: مهمان تازه
bodyFa: "حالا به نیمهٔ دوم مکالمه برمی‌گردیم. کیم وارد می‌شود. یامادا یک حدس می‌زند، اما حدسش درست نیست. مثل قبل، فقط با گوش دنبال کن؛ جزئیات را بعداً یاد می‌گیریم."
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
→ خطوط مکالمه در `reference/dialogue.md` — اینجا هدف دوباره «مواجهه» است.

## بلوک 3 · `blk-a2-check` — exercise (تمرین)
```yaml blk:blk-a2-check
kind: exercise
id: blk-a2-check
exerciseIds:
  - ex-fm01-a2-gist-1
  - ex-fm01-a2-gist-2
  - ex-fm01-a2-gist-3
```

### سؤال `ex-fm01-a2-gist-1` — gist-select (درک کلی مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-gist-1
op: revise
id: ex-fm01-a2-gist-1
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
- greet-first-meeting
lineRef: null
difficulty: 1
promptFa: در نیمهٔ دوم مکالمه، چه کسی به جمع اضافه می‌شود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
- id: a
  label: کیم
- id: b
  label: علی
- id: c
  label: یامادا
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: علی از قبل در کافه حضور دارد؛ در این بخش شخص تازه‌ای وارد می‌شود.
  c: یامادا صاحب کافه است و از آغاز مکالمه حضور دارد.
feedback:
  f1Fa: به آغاز نیمهٔ دوم مکالمه توجه کن.
  f2HintFa: شخص تازه‌ای می‌آید و بعد خودش را معرفی می‌کند.
  f3ExplainFa: کیم به جمع اضافه می‌شود و در ادامه خودش را معرفی می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): شخص تازه‌ای می‌آید و بعد خودش را معرفی می‌کند.

### سؤال `ex-fm01-a2-gist-2` — gist-select (درک کلی مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-gist-2
op: revise
id: ex-fm01-a2-gist-2
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: یامادا اول دربارهٔ کیم چه حدسی می‌زند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: فکر می‌کند کیم هم چینی است
  - id: b
    label: فکر می‌کند کیم اهل کرهٔ جنوبی است
  - id: c
    label: فکر می‌کند کیم ژاپنی است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اهل کرهٔ جنوبی بودن جواب درست است، اما حدس اولِ یامادا این نبود.
  c: یامادا چنین حدسی دربارهٔ کیم نمی‌زند.
feedback:
  f1Fa: یامادا ملیت کیم را با ملیت سورا مقایسه می‌کند و یک حدس می‌زند.
  f2HintFa: بعداً می‌فهمیم این حدس درست نبوده است.
  f3ExplainFa: یامادا اول فکر می‌کند کیم هم چینی است، اما سورا این حدس را اصلاح می‌کند.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): بعداً می‌فهمیم این حدس درست نبوده است.

### سؤال `ex-fm01-a2-gist-3` — gist-select (درک کلی مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-gist-3
op: revise
id: ex-fm01-a2-gist-3
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts:
  - greet-first-meeting
lineRef: null
difficulty: 1
promptFa: وقتی حدس یامادا اشتباه است، سورا چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مودبانه می‌گوید «نه» و جواب درست را می‌گوید
  - id: b
    label: چیزی نمی‌گوید و موضوع را عوض می‌کند
  - id: c
    label: تأیید می‌کند که حدس درست بوده است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سورا سکوت نمی‌کند و جواب را روشن می‌کند.
  c: او حدس یامادا را تأیید نمی‌کند.
feedback:
  f1Fa: در جواب سورا، هم «نه» هست و هم اطلاعات درست.
  f2HintFa: "این یک اصلاح مودبانه است: ردِ حدس + گفتن جواب درست."
  f3ExplainFa: سورا مودبانه می‌گوید «نه» و توضیح می‌دهد که کیم اهل کرهٔ جنوبی است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): این یک اصلاح مودبانه است: ردِ حدس + گفتن جواب درست.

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
objectiveFa: "سه واژهٔ تازهٔ بخش دوم را یاد بگیری: اهل کرهٔ جنوبی، از، آمده‌ام/آمد."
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
- هدف: سه واژهٔ تازهٔ بخش دوم را یاد بگیری: اهل کرهٔ جنوبی، از، آمده‌ام/آمد.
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
    fa: اهل کرهٔ جنوبی
    whyFa: این واژه را در خط ۱۰ شنیدی. حالا شکل نوشتهٔ آن را هم می‌بینی.
    lineRef: s-first-meeting-01-l10
  - id: v2-read-2
    role: reading
    ja: かんこくから きました。
    reading: kankoku kara kimashita.
    fa: از کرهٔ جنوبی آمده‌ام.
    whyFa: این جمله را کیم در خط ۱۲ می‌گوید. دو واژهٔ تازهٔ این ایستگاه داخل آن هست.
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
op: revise
id: ex-fm01-v2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts:
  - voc-chuugokujin
lineRef: null
difficulty: 1
promptFa: "برای مرور، واژه را بخوان و خوانش درستش را انتخاب کن."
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
  b: صدای کشیدهٔ «う» حذف شده است.
  c: در بخش «ごく» یک «u» جا افتاده است.
feedback:
  f1Fa: به کشیدگی اول واژه دقت کن.
  f2HintFa: "تکه‌ها: ちゅう + ごく + じん."
  f3ExplainFa: خوانش درست «chuugokujin» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin`
- صوت: —
- Hint (F2): تکه‌ها: ちゅう + ごく + じん.

### سؤال `ex-fm01-v2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-v2-dec-2
op: revise
id: ex-fm01-v2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: voc-nihonjin
assessesConcepts:
  - voc-nihonjin
lineRef: null
difficulty: 1
promptFa: "برای مرور، واژه را بخوان و خوانش درستش را انتخاب کن."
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
  a: پایان واژه «jin» است، نه «jen».
  b: حرف اضافهٔ «n» وسط واژه نادرست است.
feedback:
  f1Fa: این واژه را مورا‌به‌مورا بخوان.
  f2HintFa: "تکه‌ها: に + ほ + ん + じ + ん."
  f3ExplainFa: خوانش درست «nihonjin» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-nihonjin`
- صوت: —
- Hint (F2): تکه‌ها: に + ほ + ん + じ + ん.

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
op: revise
id: ex-fm01-v2-aud-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kara
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: این جمله را بشنو. «から» در این جمله چه نقشی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: sentence
  text: かんこくから きました。
audioLineRef: null
options:
- id: a
  label: نشان می‌دهد مبدأ/خاستگاه «از» کجاست
- id: b
  label: نشان می‌دهد مقصد «به» کجاست
- id: c
  label: نشان می‌دهد چیزی «داخل» کجاست
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «به» معنی から نیست؛ اینجا داریم مبدأ را می‌گوییم.
  c: から برای مکانِ بودن «در» استفاده نمی‌شود.
feedback:
  f1Fa: «から» بعد از نام مکان می‌آید و مبدأ یا خاستگاه را نشان می‌دهد.
  f2HintFa: جمله یعنی «از کرهٔ جنوبی آمده‌ام».
  f3ExplainFa: در «かんこくから きました»، واژهٔ «から» یعنی «از» و پس از نام مکان قرار می‌گیرد.
assessmentRole: practice
referenceBlockId: blk-v2-card-kara
```
- هدف: `voc-kara`
- صوت: صوت جمله: かんこくから きました。
- Hint (F2): جمله یعنی «از کرهٔ جنوبی آمده‌ام».

### سؤال `ex-fm01-v2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-v2-aud-1
op: revise
id: ex-fm01-v2-aud-1
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: این واژه را بشنو. کدام ملیت است؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
- id: a
  label: اهل چین
- id: b
  label: اهل کرهٔ جنوبی
- id: c
  label: اهل ژاپن
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «اهل چین» می‌شود ちゅうごくじん.
  c: «اهل ژاپن» می‌شود にほんじん.
feedback:
  f1Fa: به بخش آغازین واژه گوش بده.
  f2HintFa: واژه با «かんこく» آغاز می‌شود.
  f3ExplainFa: «かんこくじん» یعنی «اهل کرهٔ جنوبی».
assessmentRole: practice
referenceBlockId: blk-v2-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): واژه با «かんこく» آغاز می‌شود.

### سؤال `ex-fm01-v2-txt-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-fm01-v2-txt-1
op: revise
id: ex-fm01-v2-txt-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: معنی «きました» چیست؟
promptJa: きました
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: می‌آید (الان/معمولاً)
  - id: b
    label: خواهد آمد
  - id: c
    label: آمد / آمده‌ام
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این معنی حال/عادت نیست؛ شکل جمله دربارهٔ آمدنِ انجام‌شده است.
  b: این معنی آینده نیست.
feedback:
  f1Fa: این واژه شکل گذشتهٔ مودبانهٔ «آمدن» است.
  f2HintFa: در جملهٔ کیم یعنی «از کرهٔ جنوبی آمده‌ام».
  f3ExplainFa: «きました» یعنی «آمد / آمده‌ام».
assessmentRole: practice
referenceBlockId: blk-v2-card-kimashita
```
- هدف: `voc-kimashita`
- صوت: —
- Hint (F2): در جملهٔ کیم یعنی «از کرهٔ جنوبی آمده‌ام».

## بلوک 7 · `blk-v2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v2-wrap
kind: wrap-up
id: blk-v2-wrap
titleFa: جمع‌بندی واژه‌های بخش دوم
itemsFa:
- 'در این ایستگاه سه واژهٔ تازه یاد گرفتی: かんこくじん (اهل کرهٔ جنوبی)، から (از) و きました (آمده‌ام/آمد).'
- حالا می‌توانی با این واژه‌ها دربارهٔ ملیت و خاستگاه جمله بسازی.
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
titleFa: «هم» — も
objectiveFa: با も بگویی «این هم مثل قبلی است».
knowledge:
  taughtHere:
    - gr-mo
  cumulativeBeforeCount: 314
  cumulativeCount: 289
---

# ایستگاه ۱۲ — «هم» — も

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: با も بگویی «این هم مثل قبلی است».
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
→ خطوط مکالمه در `reference/dialogue.md` — این‌جا می‌بینی یامادا چطور با «も» یک حدس می‌زند.

## بلوک 2 · `blk-g3-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g3-discovery
kind: guided-discovery
id: blk-g3-discovery
displayLineRef: s-first-meeting-01-l9
highlightSurfaces:
- キムさんも
compareLineRef: s-first-meeting-01-l6
questionFa: خط ۶ و خط ۹ را مقایسه کن. «も» چه معنایی اضافه کرده است؟
options:
- id: a
  label: نشان می‌دهد «این نفر هم مثل قبلی» در همان دسته است
- id: b
  label: جمله را مودبانه‌تر کرده است
- id: c
  label: جمله را منفی کرده است
correctOptionId: a
assessesConcepts:
- gr-desu-identity
- gr-desu-qa
explainFa: در خط ۶، سورا می‌گوید «من چینی هستم». در خط ۹، یامادا می‌پرسد «キムさんも ちゅうごくじんですか»؛ یعنی «آیا کیم هم چینی
  است؟». پس も معنی «هم/نیز» می‌دهد و در این الگوی ساده به‌جای は می‌آید.
```

## بلوک 3 · `blk-g3-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g3-rule
kind: rule-card
id: blk-g3-rule
patternJa: AもBです
titleFa: وقتی کسی/چیزی «هم» مثل قبلی است
bodyFa: وقتی می‌خواهی بگویی «A هم B است»، در این الگوی ساده به‌جای は از も استفاده می‌کنی. も نشان می‌دهد A نیز به
  همان گروه یا دسته‌ای تعلق دارد که پیش‌تر درباره‌اش صحبت شده است. در این ساخت، は و も را پشت سر هم نمی‌آوریم؛ یکی
  را متناسب با معنی جمله انتخاب می‌کنیم.
structureTable:
  headers:
  - با は
  - با も
  rows:
  - - キムさんは ちゅうごくじんですか (آیا کیم چینی است؟)
    - キムさんも ちゅうごくじんですか (آیا کیم هم چینی است؟)
```

جدول ساختار (dir=rtl):

| با は | با も |
| --- | --- |
| キムさんは ちゅうごくじんですか (آیا کیم چینی است؟) | キムさんも ちゅうごくじんですか (آیا کیم هم چینی است؟) |


## بلوک 4 · `blk-g3-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g3-examples
kind: example-set
id: blk-g3-examples
examples:
- id: g3-ex-1
  role: anchor
  ja: キムさんも ちゅうごくじんですか。
  reading: kim-san mo chuugokujin desu ka.
  fa: آیا کیم-سان هم چینی است؟
  whyFa: این جمله از خط ۹ مکالمه است. یامادا حدس می‌زند کیم نیز مانند سورا چینی باشد.
  lineRef: s-first-meeting-01-l9
- id: g3-ex-2
  role: near
  ja: わたしも せんせいです。
  reading: watashi mo sensei desu.
  fa: من هم استاد هستم.
  whyFa: این مثال همان الگو را با موضوع «من» نشان می‌دهد. برای طبیعی‌بودنِ «هم»، باید پیش‌تر گفته شده باشد که شخص
    دیگری نیز استاد است.
- id: g3-ex-3
  role: varied
  ja: アリさんも せんせいですか。
  reading: ari-san mo sensei desu ka.
  fa: آیا علی-سان هم استاد است؟
  whyFa: این سؤال وقتی طبیعی است که پیش‌تر دربارهٔ استاد بودنِ شخص دیگری صحبت شده باشد؛ در این صورت می‌پرسیم علی-سان
    هم استاد است یا نه.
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
op: revise
id: ex-fm01-g3-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: "جای خالی را کامل کن: «کیم هم چینی است؟»"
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
  b: «は» فقط موضوع را نشان می‌دهد و معنی «هم» نمی‌دهد.
  c: «か» در پایان جملهٔ سؤال می‌آید، نه در جای خالی وسط جمله.
feedback:
  f1Fa: وقتی می‌خواهی بگویی «هم مثل قبلی»، از も استفاده می‌کنیم.
  f2HintFa: یامادا می‌خواهد بداند کیم هم مثل سورا چینی است یا نه.
  f3ExplainFa: "جملهٔ درست: «キムさんも ちゅうごくじんですか»."
assessmentRole: practice
referenceBlockId: blk-g3-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): یامادا می‌خواهد بداند کیم هم مثل سورا چینی است یا نه.

### سؤال `ex-fm01-g3-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g3-prod-1
op: revise
id: ex-fm01-g3-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: اگر پیش‌تر دربارهٔ استاد بودنِ شخص دیگری صحبت کرده‌ایم، جملهٔ «من هم استاد هستم» را بساز.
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
  ja: せんせい
- id: g3
  ja: です
acceptedChipOrder:
- g1
- g2
- g3
distractorRationaleFa: {}
feedback:
  f1Fa: اینجا می‌خواهی خودت را به همان گروه اضافه کنی.
  f2HintFa: برای رساندن معنی «من هم»، «わたしも» را در ابتدای جمله بیاور.
  f3ExplainFa: «わたしも せんせいです» یعنی «من هم استاد هستم».
assessmentRole: practice
referenceBlockId: blk-g3-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): برای رساندن معنی «من هم»، «わたしも» را در ابتدای جمله بیاور.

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
titleFa: «نیست» — では ありません
objectiveFa: یک حدس نادرست را مودبانه رد کنی و جواب درست را بگویی.
knowledge:
  taughtHere:
    - gr-dewa-arimasen
  cumulativeBeforeCount: 315
  cumulativeCount: 289
---

# ایستگاه ۱۳ — «نیست» — では ありません

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: یک حدس نادرست را مودبانه رد کنی و جواب درست را بگویی.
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
→ خطوط مکالمه در `reference/dialogue.md` — این‌جا می‌بینی سورا چطور حدس اشتباه را مودبانه اصلاح می‌کند.

## بلوک 2 · `blk-g4-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g4-discovery
kind: guided-discovery
id: blk-g4-discovery
displayLineRef: s-first-meeting-01-l10
highlightSurfaces:
- では
- ありません
questionFa: سورا چطور می‌گوید «کیم چینی نیست»؟
options:
- id: a
  label: با では ありません
- id: b
  label: با か
- id: c
  label: با も
correctOptionId: a
assessesConcepts:
- gr-desu-qa
- gr-mo
explainFa: '«キムさんは ちゅうごくじんでは ありません» یعنی «کیم-سان چینی نیست». سورا در جملهٔ بعدی اطلاعات درست را می‌گوید: «かんこくじんです»؛
  یعنی «اهل کرهٔ جنوبی است».'
```

## بلوک 3 · `blk-g4-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g4-rule
kind: rule-card
id: blk-g4-rule
patternJa: AはBでは ありません
titleFa: 'نفی مودبانه: «A، ‏B نیست»'
bodyFa: 'برای منفی‌کردن جملهٔ هویتیِ مؤدبانه، در این فصل به‌جای です از では ありません استفاده می‌کنیم: «AはBです» یعنی «A،
  B است» و «AはBでは ありません» یعنی «A، B نیست». اگر لازم باشد، می‌توانی پس از رد کردن اطلاعات نادرست، شکل درست آن را
  هم بیان کنی.'
structureTable:
  headers:
  - جملهٔ مثبت
  - جملهٔ منفی
  rows:
  - - かんこくじんです (اهل کرهٔ جنوبی است)
    - ちゅうごくじんでは ありません (چینی نیست)
  - - せんせいです (استاد است)
    - せんせいでは ありません (استاد نیست)
persianBridgeFa: 'در فارسی هم می‌توانیم بگوییم: «چینی نیست؛ اهل کرهٔ جنوبی است». در این پاسخ، ابتدا حدس نادرست را
  رد می‌کنیم و سپس اطلاعات درست را می‌گوییم.'
```

جدول ساختار (dir=rtl):

| مثبت | منفی |
| --- | --- |
| かんこくじんです (اهل کرهٔ جنوبی است) | ちゅうごくじんでは ありません (چینی نیست) |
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
  fa: کیم-سان چینی نیست؛ اهل کرهٔ جنوبی است.
  whyFa: 'این جمله از خط ۱۰ مکالمه است: ابتدا حدس نادرست رد می‌شود و سپس ملیت درست گفته می‌شود.'
  lineRef: s-first-meeting-01-l10
- id: g4-ex-2
  role: near
  ja: わたしは にほんじんでは ありません。イランじんです。
  reading: watashi wa nihonjin dewa arimasen. iranjin desu.
  fa: من ژاپنی نیستم؛ ایرانی هستم.
  whyFa: همان ساخت منفی را با دو واژهٔ ملیتِ آموخته‌شده می‌بینی.
- id: g4-ex-3
  role: faded
  ja: わたしは ___。イランじんです。
  reading: watashi wa … . iranjin desu.
  fa: من ... نیستم؛ ایرانی هستم.
  whyFa: جای خالی را با یک ملیتِ دیگر از واژه‌های این فصل پر کن.
  selfExplainFa: مثلاً می‌توانی «にほんじんでは ありません» را قرار بدهی و جمله را کامل بخوان.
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
op: revise
id: ex-fm01-g4-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: "جای خالی را کامل کن: «کیم چینی نیست؛ اهل کرهٔ جنوبی است.»"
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
  a: «です» جمله را مثبت می‌کند، اما جمله باید منفی باشد.
  b: «ですか» سؤال می‌سازد، نه جملهٔ خبری منفی.
feedback:
  f1Fa: جملهٔ اول باید بگوید «چینی نیست».
  f2HintFa: برای نفی مودبانه به‌جای です از では ありません استفاده کن.
  f3ExplainFa: "جملهٔ درست: «キムさんは ちゅうごくじんでは ありません。かんこくじんです»."
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): برای نفی مودبانه به‌جای です از では ありません استفاده کن.

### سؤال `ex-fm01-g4-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-g4-prod-1
op: revise
id: ex-fm01-g4-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: جملهٔ «ژاپنی نیستم؛ ایرانی هستم» را بساز.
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
  ja: にほんじん
- id: n2
  ja: では
- id: n3
  ja: ありません。
- id: n4
  ja: イランじんです。
acceptedChipOrder:
- n1
- n2
- n3
- n4
distractorRationaleFa: {}
feedback:
  f1Fa: ابتدا بگو ژاپنی نیستی و بعد ملیت درست را بیان کن.
  f2HintFa: برای نفی مؤدبانه از では ありません و برای جملهٔ مثبت از です استفاده کن.
  f3ExplainFa: «にほんじんでは ありません。イランじんです» یعنی «ژاپنی نیستم؛ ایرانی هستم».
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): برای نفی مؤدبانه از では ありません و برای جملهٔ مثبت از です استفاده کن.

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
titleFa: واکنش‌های طبیعی در گفتگو
objectiveFa: در موقعیت مناسب بگویی «نه»، «آها، این‌طور» و «فهمیدم».
knowledge:
  taughtHere:
    - chrk-iie
    - chrk-soodesuka
    - chrk-wakarimashita
    - react-new-info
  cumulativeBeforeCount: 316
  cumulativeCount: 292
---

# ایستگاه ۱۴ — واکنش‌های طبیعی در گفتگو

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: در موقعیت مناسب بگویی «نه»، «آها، این‌طور» و «فهمیدم».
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
op: revise
id: ex-fm01-e2-engage-1
type: cloze
targetSkill: expression
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: سورا می‌خواهد حدس یامادا را رد کند. جمله را با واژهٔ درست شروع کن.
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
  a: «はい» یعنی تأیید می‌کنی، اما اینجا باید رد کنی.
  c: «そうですか» واکنش به شنیدن خبر تازه است، نه رد کردن یک حدس.
feedback:
  f1Fa: برای رد مودبانهٔ یک حدس نادرست، اول «نه» می‌گویی.
  f2HintFa: بعد از این واژه، جواب درست هم گفته می‌شود.
  f3ExplainFa: "جواب درست «いいえ» است: «いいえ、キムさんは ちゅうごくじんでは ありません»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): بعد از این واژه، جواب درست هم گفته می‌شود.

### سؤال `ex-fm01-e2-resp-1` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e2-resp-1
op: revise
id: ex-fm01-e2-resp-1
type: response-select
targetSkill: expression
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: کسی دربارهٔ ملیت تو یک حدس اشتباه زده است. اول چه می‌گویی؟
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
  a: اگر «はい» بگویی، یعنی همان حدس اشتباه را تأیید کرده‌ای.
  c: «そうですか» برای وقتی است که خبر تازه می‌شنوی، نه وقتی می‌خواهی اصلاح کنی.
feedback:
  f1Fa: اول باید نشان بدهی حدس درست نبوده است.
  f2HintFa: بعد از این واژه، معمولاً توضیح درست را هم می‌گویی.
  f3ExplainFa: پاسخ درست «いいえ» است.
assessmentRole: practice
referenceBlockId: blk-e2-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): بعد از این واژه، معمولاً توضیح درست را هم می‌گویی.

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
op: revise
id: ex-fm01-e2-engage-2
type: cloze
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: یامادا یک خبر تازه شنیده است. واکنش طبیعی او چیست؟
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
  a: «いいえ» برای رد کردن است، اما اینجا خبری رد نشده.
  b: «はじめまして» برای شروع آشنایی است.
feedback:
  f1Fa: وقتی خبر تازه‌ای می‌شنوی، این واکنش طبیعی است.
  f2HintFa: معنی‌اش نزدیک به «آها، این‌طور است» است.
  f3ExplainFa: جواب درست «そうですか» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): معنی‌اش نزدیک به «آها، این‌طور است» است.

### سؤال `ex-fm01-e2-resp-2` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-e2-resp-2
op: revise
id: ex-fm01-e2-resp-2
type: response-select
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: دوستت یک اطلاعات تازه به تو می‌گوید. کدام واکنش مناسب‌تر است؟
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
  b: این برای اولین دیدار است.
  c: این جملهٔ پایان معرفی است.
feedback:
  f1Fa: اینجا نه معرفی می‌کنی و نه رد؛ فقط به خبر تازه واکنش می‌دهی.
  f2HintFa: این عبارت نشان می‌دهد خبر را شنیده‌ای و فهمیده‌ای.
  f3ExplainFa: پاسخ درست «そうですか» است.
assessmentRole: practice
referenceBlockId: blk-e2-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): این عبارت نشان می‌دهد خبر را شنیده‌ای و فهمیده‌ای.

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
op: revise
id: ex-fm01-e2-engage-3
type: cloze
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: یامادا بعد از شنیدن توضیح، می‌گوید فهمیده است. جمله را کامل کن.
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
  b: «いいえ» رد کردن است، نه نشان دادن فهمیدن.
  c: «はじめまして» ربطی به فهمیدن خبر ندارد.
feedback:
  f1Fa: این واژه یعنی «فهمیدم / متوجه شدم».
  f2HintFa: بعد از واکنش به خبر تازه، این جمله می‌آید.
  f3ExplainFa: "جملهٔ درست: «そうですか。わかりました»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): بعد از واکنش به خبر تازه، این جمله می‌آید.

### سؤال `ex-fm01-e2-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۲ · practice
```yaml ex:ex-fm01-e2-order-1
op: revise
id: ex-fm01-e2-order-1
type: dialogue-order
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: دو واکنش یامادا در خط ۱۱ را به ترتیب درست بچین.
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
  f1Fa: اول واکنش به خبر، بعد اعلام فهمیدن.
  f2HintFa: اول «آها، این‌طور» بعد «فهمیدم».
  f3ExplainFa: "ترتیب درست: «そうですか。わかりました»."
assessmentRole: practice
referenceBlockId: blk-e2-card-soodesuka
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): اول «آها، این‌طور» بعد «فهمیدم».

### سؤال `ex-fm01-e2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-e2-prod-1
op: revise
id: ex-fm01-e2-prod-1
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: "جملهٔ کاملِ اصلاح را بساز: «نه، کیم چینی نیست؛ اهل کرهٔ جنوبی است.»"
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
  f1Fa: "یک اصلاح مودبانه معمولاً سه بخش دارد: نه + جملهٔ منفی + جواب درست."
  f2HintFa: با «いいえ» شروع کن و با «かんこくじんです» تمام کن.
  f3ExplainFa: "جملهٔ درست: «いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです»."
assessmentRole: practice
referenceBlockId: blk-e2-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): با «いいえ» شروع کن و با «かんこくじんです» تمام کن.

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
titleFa: گوش دادن ۲ — صدای «ん» و آهنگ جمله
objectiveFa: صدای «ん» را درست بشنوی و بفهمی ردّ مودبانه در مکالمه چگونه شنیده می‌شود.
knowledge:
  taughtHere:
    - listen-nasal-mora
  cumulativeBeforeCount: 320
  cumulativeCount: 289
---

# ایستگاه ۱۵ — گوش دادن ۲ — صدای «ん» و آهنگ جمله

- نوع: `listen` · هسته: بله · زمان: ~۳′
- هدف: صدای «ん» را درست بشنوی و بفهمی ردّ مودبانه در مکالمه چگونه شنیده می‌شود.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2` · `stn-fm01-14-expression`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `listen-nasal-mora`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l2-task` — listening-task (تکلیف شنیداری)
```yaml blk:blk-l2-task
kind: listening-task
id: blk-l2-task
taskId: listen-2
titleFa: تمرین شنیداری
bodyFa: "در این ایستگاه روی یک صدای مهم تمرکز می‌کنیم: «ん». این صدا یک مورای کامل است. اگر آن را نشنوی یا حذف کنی، واژه عوض می‌شود."
```

## بلوک 2 · `blk-l2-nm-rule` — rule-card (کارت قاعده)
```yaml blk:blk-l2-nm-rule
kind: rule-card
id: blk-l2-nm-rule
patternJa: かんこく ↔ かこく
titleFa: «ん» یک صدای کامل است
bodyFa: 'در ژاپنی، «ん» یک مورا (واحد زمانی مستقل در تلفظ) به شمار می‌آید؛ پس نباید آن را حذف کرد یا با صدای کناری
  یکی گرفت. «かんこく» چهار مورا دارد: か・ん・こ・く. در «かんこくじん» نیز شش مورا می‌شنوی: か・ん・こ・く・じ・ん.'
structureTable:
  headers:
  - صورت معیار
  - صورت ناقص برای مقایسه
  - نکتهٔ شنیداری
  rows:
  - - かんこく — کرهٔ جنوبی (۴ مورا)
    - かこく — ん حذف شده
    - پس از か یک مورا مستقلِ ん می‌آید.
  - - かんこくじん — اهل کرهٔ جنوبی (۶ مورا)
    - かこじん — ん و く حذف شده‌اند
    - در واژهٔ کامل هم ん را جداگانه می‌شنوی.
listenWords:
- かんこく
- かんこくじん
listenNoteFa: صورت‌های معیار را می‌توانی گوش بدهی. شکل‌های ناقص برای مقایسه‌اند و در این تمرین واژهٔ درست نیستند.
persianBridgeFa: 'برای شنیدن «ん»، به موراهای واژه جداگانه گوش کن: پس از か یک واحد زمانیِ کامل می‌آید و بعد こ شروع
  می‌شود. به‌جای تکیه بر تشبیه با یک صدای فارسی، به نمونهٔ ژاپنی گوش بده.'
```

جدول ساختار (dir=rtl):

| شکل درست (با ん) | شکل نادرست (بدون ん) | نکتهٔ شنیداری |
| --- | --- | --- |
| かんこく — کرهٔ جنوبی (۴ مورا) | かこく — شکل درست نیست | «ん» وسط واژه واضح شنیده می‌شود |
| かんこくじん — اهل کرهٔ جنوبی | かこくじん — شکل درست نیست | همان «ん» را در واژهٔ بلندتر هم می‌شنوی |


## بلوک 3 · `blk-l2-engage-1` — exercise (تمرین)
```yaml blk:blk-l2-engage-1
kind: exercise
id: blk-l2-engage-1
exerciseIds:
  - ex-fm01-l2-engage-1
```

### سؤال `ex-fm01-l2-engage-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l2-engage-1
op: revise
id: ex-fm01-l2-engage-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
- listen-nasal-mora
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: به این بخش از واژه گوش بده. کدام شکل درست را می‌شنوی؟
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
  label: かんこ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در این گزینه صدای بینی‌دارِ «ん» حذف شده است.
  c: در این گزینه بخش پایانیِ «く» حذف شده است.
feedback:
  f1Fa: پس از か، یک صدای بینی‌دارِ مستقل می‌آید؛ آن را حذف نکن.
  f2HintFa: 'این بخش ۴ مورا دارد: か・ん・こ・く.'
  f3ExplainFa: شکل درست «かんこく» است؛ «ん» یک مورا و بخش مستقلی از تلفظ واژه است.
assessmentRole: practice
referenceBlockId: blk-l2-nm-rule
```
- هدف: `voc-kankokujin` + `listen-nasal-mora`
- صوت: صوت مستقل فرمِ かんこく (خانوادهٔ voc-kankokujin)
- Hint (F2): این بخش ۴ مورا دارد: か・ん・こ・く.

## بلوک 4 · `blk-l2-drill-1` — exercise (تمرین)
```yaml blk:blk-l2-drill-1
kind: exercise
id: blk-l2-drill-1
exerciseIds:
  - ex-fm01-l2-aud-1
```

### سؤال `ex-fm01-l2-aud-1` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-l2-aud-1
op: revise
id: ex-fm01-l2-aud-1
type: audio-meaning
targetSkill: listening
targetConcept: gr-dewa-arimasen
assessesConcepts:
- gr-dewa-arimasen
- listen-final-intonation
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: خط ۹ را گوش بده. یامادا چه چیزی از کیم می‌پرسد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
- id: a
  label: آیا کیم استاد است؟
- id: b
  label: آیا کیم هم چینی است؟
- id: c
  label: کیم از کجا آمده است؟
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در خط ۹ دربارهٔ شغل کیم سؤال نمی‌شود.
  c: خاستگاه کیم در خط ۱۲ گفته می‌شود، نه در این پرسش.
feedback:
  f1Fa: به عبارت پایانیِ جمله و موضوعی که دربارهٔ کیم پرسیده می‌شود توجه کن.
  f2HintFa: یامادا می‌خواهد بداند کیم هم مانند سورا چینی است یا نه.
  f3ExplainFa: «キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen` + `listen-final-intonation`
- صوت: —
- Hint (F2): یامادا می‌خواهد بداند کیم هم مانند سورا چینی است یا نه.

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
op: revise
id: ex-fm01-l2-who-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - voc-kankokujin
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: خط ۱۰ را گوش بده (یا در مکالمه مرور کن). این ردّ مودبانه را چه کسی می‌گوید؟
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
  b: یامادا حدس را زده بود، نه کسی که آن را اصلاح کند.
  c: کیم موضوع این جمله است، اما گویندهٔ آن نیست.
feedback:
  f1Fa: این جمله یک اصلاح مودبانه دربارهٔ کیم است.
  f2HintFa: کسی که جواب درست را می‌گوید، سوراست.
  f3ExplainFa: "گوینده سوراست: او می‌گوید کیم چینی نیست و اهل کرهٔ جنوبی است."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `voc-kankokujin` · `gr-dewa-arimasen`
- صوت: —
- Hint (F2): کسی که جواب درست را می‌گوید، سوراست.

### سؤال `ex-fm01-l2-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l2-mp-1
op: revise
id: ex-fm01-l2-mp-1
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
- listen-nasal-mora
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: به واژه گوش بده و شکل درستِ آن را انتخاب کن.
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kankokujin
audioLineRef: null
options:
- id: a
  label: かこくじん
- id: b
  label: かんこくじん (اهل کرهٔ جنوبی)
- id: c
  label: かんこじん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در این گزینه، موراى ん حذف شده است.
  c: در این گزینه، بخش く حذف شده است.
feedback:
  f1Fa: به «ん» و «く» در میانهٔ واژه دقت کن.
  f2HintFa: '«かんこくじん» شش مورا دارد: か・ん・こ・く・じ・ん.'
  f3ExplainFa: شکل درست «かんこくじん» است؛ یعنی «اهل کرهٔ جنوبی».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-kankokujin` + `listen-nasal-mora`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): «かんこくじん» شش مورا دارد: か・ん・こ・く・じ・ん.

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
titleFa: گفتن خاستگاه — 〜から きました
objectiveFa: بگویی از کجا آمده‌ای.
knowledge:
  taughtHere:
    - gr-kara-kimashita
    - origin-statement
  cumulativeBeforeCount: 321
  cumulativeCount: 290
---

# ایستگاه ۱۶ — گفتن خاستگاه — 〜から きました

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: بگویی از کجا آمده‌ای.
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
→ خطوط مکالمه در `reference/dialogue.md` — این‌جا کیم می‌گوید از کجا آمده است.

## بلوک 2 · `blk-g5-discovery` — guided-discovery (کشف هدایت‌شده)
```yaml blk:blk-g5-discovery
kind: guided-discovery
id: blk-g5-discovery
displayLineRef: s-first-meeting-01-l12
highlightSurfaces:
- かんこくから
- きました
questionFa: در جملهٔ «از کرهٔ جنوبی آمده‌ام»، واژهٔ «から» کجا می‌آید؟
options:
- id: a
  label: بعد از نام مکان
- id: b
  label: قبل از نام مکان
- id: c
  label: آخرِ کل جمله
correctOptionId: a
assessesConcepts:
- sov-bridge-persian
explainFa: 'در ژاپنی می‌گوییم «かんこくから きました»: ابتدا نام مکان، سپس から و بعد فعل می‌آید. بنابراین から پس از نام مکان
  قرار می‌گیرد.'
```

## بلوک 3 · `blk-g5-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g5-rule
kind: rule-card
id: blk-g5-rule
patternJa: 〜から きました
titleFa: گفتن خاستگاه
bodyFa: 'برای گفتن اینکه از کجا آمده‌ای، از این الگو استفاده کن: [نام مکان] + から + きました. معنی آن «از [نام مکان]
  آمده‌ام» است. در فارسی «از» پیش از نام مکان می‌آید، اما در ژاپنی から پس از نام مکان قرار می‌گیرد.'
structureTable:
  headers:
  - گفتن ملیت
  - گفتن خاستگاه
  rows:
  - - かんこくじんです (اهل کرهٔ جنوبی است)
    - かんこくから きました (از کرهٔ جنوبی آمده‌ام)
persianBridgeFa: 'فارسی: «از کرهٔ جنوبی آمده‌ام»؛ ژاپنی: «かんこく + から + きました». در این الگو، から بعد از مکان و فعل در
  پایان جمله می‌آید.'
```

جدول ساختار (dir=rtl):

| هویت (با です) | خاستگاه (با から きました) |
| --- | --- |
| かんこくじんです (اهل کرهٔ جنوبی است) | かんこくから きました (از کرهٔ جنوبی آمده‌ام) |


## بلوک 4 · `blk-g5-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g5-examples
kind: example-set
id: blk-g5-examples
examples:
- id: g5-ex-1
  role: anchor
  ja: かんこくから きました。
  reading: kankoku kara kimashita.
  fa: از کرهٔ جنوبی آمده‌ام.
  whyFa: این جمله را کیم در خط ۱۲ می‌گوید.
  lineRef: s-first-meeting-01-l12
- id: g5-ex-2
  role: near
  ja: イランから きました。
  reading: iran kara kimashita.
  fa: از ایران آمده‌ام.
  whyFa: همین الگو را می‌توانی با نام مکان دیگری هم به کار ببری.
- id: g5-ex-3
  role: varied
  ja: ちゅうごくから きました。
  reading: chuugoku kara kimashita.
  fa: از چین آمده‌ام.
  whyFa: در این مثال، نام کشور چین پیش از から آمده است.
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

### سؤال `ex-fm01-l2-gist-1` — gist-select (درک کلی مکالمه) · d۲ · practice
```yaml ex:ex-fm01-l2-gist-1
op: revise
id: ex-fm01-l2-gist-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - gr-kara-kimashita
  - chrk-hajimemashite
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: خط ۱۲ را گوش بده (یا در مکالمه مرور کن). کیم در این خط چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l12
options:
  - id: a
    label: سفارش می‌دهد
  - id: b
    label: خودش را معرفی می‌کند و می‌گوید از کرهٔ جنوبی آمده است
  - id: c
    label: دربارهٔ علی سؤال می‌پرسد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: در این خط سفارشی داده نمی‌شود.
  c: سؤال دربارهٔ علی مربوط به بخش قبلی مکالمه است.
feedback:
  f1Fa: این خط یک معرفی کوتاه کامل است.
  f2HintFa: در این خط هم «はじめまして» هست و هم «から きました».
  f3ExplainFa: کیم خودش را معرفی می‌کند و می‌گوید از کرهٔ جنوبی آمده است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `identity-vocab-core` + `gr-kara-kimashita` · `chrk-hajimemashite`
- صوت: —
- Hint (F2): در این خط هم «はじめまして» هست و هم «から きました».

### سؤال `ex-fm01-g5-order-1` — word-order (چیدن قطعه‌ها به ترتیب) · d۲ · practice
```yaml ex:ex-fm01-g5-order-1
op: revise
id: ex-fm01-g5-order-1
type: word-order
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از کرهٔ جنوبی آمده‌ام» را بساز.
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
  f1Fa: اول نام مکان و から را بیاور؛ بعد فعل را قرار بده.
  f2HintFa: در این ساخت، から پس از نام مکان می‌آید.
  f3ExplainFa: «かんこくから きました» یعنی «از کرهٔ جنوبی آمده‌ام».
assessmentRole: practice
referenceBlockId: blk-g5-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): در این ساخت، から پس از نام مکان می‌آید.

### سؤال `ex-fm01-g5-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g5-prod-1
op: revise
id: ex-fm01-g5-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از ایران آمده‌ام» را بساز.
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
distractorRationaleFa: {}
feedback:
  f1Fa: "فقط دو تکه لازم داری: مکان + از، و فعل."
  f2HintFa: اول «イランから»، بعد «きました».
  f3ExplainFa: "جملهٔ درست: «イランから きました»."
assessmentRole: practice
referenceBlockId: blk-g5-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): اول «イランから»، بعد «きました».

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
titleFa: تمرین — ترکیب بخش اول و دوم
objectiveFa: الگوهای بخش اول و دوم را کنار هم تمرین کنی.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 323
  cumulativeCount: 288
---

# ایستگاه ۱۷ — تمرین — ترکیب بخش اول و دوم

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: الگوهای بخش اول و دوم را کنار هم تمرین کنی.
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
op: revise
id: ex-fm01-p2-c1-decode-1
type: kana-decode
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts:
  - voc-daigaku
lineRef: null
difficulty: 1
promptFa: "برای شروع، واژه را بخوان و خوانش درستش را انتخاب کن."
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
  a: پایان واژه «く» است، نه «ki».
  b: بخش «だい» کشیده است و نباید کوتاه خوانده شود.
feedback:
  f1Fa: به کشیدگی و موراهای واژه دقت کن.
  f2HintFa: "تکه‌ها: だ + い + が + く."
  f3ExplainFa: خوانش درست «daigaku» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): تکه‌ها: だ + い + が + く.

### سؤال `ex-fm01-p2-c1-decode-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-fm01-p2-c1-decode-2
op: revise
id: ex-fm01-p2-c1-decode-2
type: kana-decode
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - voc-kankokujin
lineRef: null
difficulty: 2
promptFa: "برای شروع، واژه را بخوان و خوانش درستش را انتخاب کن."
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
  b: «ん» را حذف نکن.
  c: «く» را حذف نکن.
feedback:
  f1Fa: این واژه چند مورا دارد و «ん» هم در آن هست.
  f2HintFa: "تکه‌ها: か + ん + こ + く + じ + ん."
  f3ExplainFa: خوانش درست «kankokujin» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-kankokujin`
- صوت: —
- Hint (F2): تکه‌ها: か + ん + こ + く + じ + ん.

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
op: revise
id: ex-fm01-p2-c2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: اگر پیش‌تر گفته شده باشد که شخص دیگری ایرانی است، جملهٔ «من هم ایرانی هستم» را کامل کن.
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
  a: «は» معنی «هم» نمی‌دهد.
  c: «ね» در این جای جمله قرار نمی‌گیرد.
feedback:
  f1Fa: در این جمله می‌خواهی خودت را به گروه قبلی اضافه کنی.
  f2HintFa: برای رساندن معنی «هم»، در این الگو از も استفاده می‌شود.
  f3ExplainFa: «わたしも イランじんです» یعنی «من هم ایرانی هستم».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): برای رساندن معنی «هم»، در این الگو از も استفاده می‌شود.

### سؤال `ex-fm01-p2-c2-guide-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p2-c2-guide-1
op: revise
id: ex-fm01-p2-c2-guide-1
type: produce-template
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - gr-desu-identity
lineRef: null
difficulty: 2
promptFa: جملهٔ «از آشنایی خوشبختم؛ من استاد هستم» را بساز.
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
distractorRationaleFa: {}
feedback:
  f1Fa: این یک معرفی کوتاه دو‌بخشی است.
  f2HintFa: اول عبارت شروع آشنایی می‌آید، بعد جملهٔ معرفی.
  f3ExplainFa: "جملهٔ درست: «はじめまして、わたしは せんせいです»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `self-intro-production` + `gr-desu-identity`
- صوت: —
- Hint (F2): اول عبارت شروع آشنایی می‌آید، بعد جملهٔ معرفی.

### سؤال `ex-fm01-p2-c2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-p2-c2-prod-1
op: revise
id: ex-fm01-p2-c2-prod-1
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: جملهٔ «کیم چینی نیست؛ اهل کرهٔ جنوبی است» را بساز.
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
  ja: キムさんは
- id: x2
  ja: ちゅうごくじんでは
- id: x3
  ja: ありません。
- id: x4
  ja: かんこくじんです。
acceptedChipOrder:
- x1
- x2
- x3
- x4
distractorRationaleFa: {}
feedback:
  f1Fa: اول جملهٔ منفی را کامل کن؛ سپس اطلاعات درست را بگو.
  f2HintFa: پس از ちゅうごくじん، عبارت では ありません می‌آید.
  f3ExplainFa: «キムさんは ちゅうごくじんでは ありません。かんこくじんです» یعنی «کیم چینی نیست؛ اهل کرهٔ جنوبی است».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): پس از ちゅうごくじん، عبارت では ありません می‌آید.

### سؤال `ex-fm01-p2-c2-prod-2` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-fm01-p2-c2-prod-2
op: revise
id: ex-fm01-p2-c2-prod-2
type: produce-template
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
- gr-desu-identity
- gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 3
promptFa: 'برای تمرین، این دو جملهٔ نمونه را بساز: «من ایرانی هستم. از ایران آمده‌ام.»'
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
  f1Fa: در جملهٔ اول هویت را می‌گویی و در جملهٔ دوم خاستگاه را.
  f2HintFa: جملهٔ اول با です و جملهٔ دوم با きました تمام می‌شود.
  f3ExplainFa: «わたしは イランじんです。イランから きました» یعنی «من ایرانی هستم. از ایران آمده‌ام».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `self-intro-production` + `gr-desu-identity` · `gr-kara-kimashita`
- صوت: —
- Hint (F2): جملهٔ اول با です و جملهٔ دوم با きました تمام می‌شود.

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
op: revise
id: ex-fm01-p2-c3-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
- gr-desu-qa
- gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 3
promptFa: 'جای خالی‌ها را کامل کن: «آیا کیم هم چینی است؟»'
promptJa: キムさん___ ちゅうごくじんです___。
promptJaReading: null
audio: null
audioLineRef: null
options:
- id: a
  label: も + か
- id: b
  label: は + ね
- id: c
  label: は + か
correctOptionId: a
clozeTokens:
- キムさん
- null
- ちゅうごくじんです
- null
- 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این گزینه هم «هم» را نمی‌رساند و هم سؤال بله/خیر نمی‌سازد.
  c: این گزینه سؤال می‌سازد، اما معنی «هم» را ندارد.
feedback:
  f1Fa: این جمله هم معنی «هم» دارد و هم یک سؤال بله/خیر است.
  f2HintFa: برای «هم» از も و برای سؤال از か استفاده کن.
  f3ExplainFa: «キムさんも ちゅうごくじんですか» یعنی «آیا کیم هم چینی است؟».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa` + `gr-mo`
- صوت: —
- Hint (F2): برای «هم» از も و برای سؤال از か استفاده کن.

### سؤال `ex-fm01-p2-c3-cloze-2` — cloze (جای‌خالی الگو) · d۳ · practice
```yaml ex:ex-fm01-p2-c3-cloze-2
op: revise
id: ex-fm01-p2-c3-cloze-2
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
- gr-desu-identity
- gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 3
promptFa: 'جای خالی‌ها را کامل کن: «کیم چینی نیست؛ اهل کرهٔ جنوبی است.»'
promptJa: キムさんは ちゅうごくじん___。かんこくじん___。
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
correctOptionId: a
clozeTokens:
- キムさんは
- ちゅうごくじん
- null
- 。
- かんこくじん
- null
- 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: جملهٔ اول باید منفی باشد، نه مثبت.
  c: در این گزینه ترتیب مثبت و منفی برعکس شده است.
feedback:
  f1Fa: ابتدا حدس نادرست را رد کن و بعد اطلاعات درست را بیان کن.
  f2HintFa: جملهٔ اول با «نیست» و جملهٔ دوم با «است» تمام می‌شود.
  f3ExplainFa: «キムさんは ちゅうごくじんでは ありません。かんこくじんです» یعنی «کیم چینی نیست؛ اهل کرهٔ جنوبی است».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-dewa-arimasen` + `gr-desu-identity`
- صوت: —
- Hint (F2): جملهٔ اول با «نیست» و جملهٔ دوم با «است» تمام می‌شود.

### سؤال `ex-fm01-p2-c3-order-1` — dialogue-order (ترتیب یک ردیف مکالمه) · d۳ · practice
```yaml ex:ex-fm01-p2-c3-order-1
op: revise
id: ex-fm01-p2-c3-order-1
type: dialogue-order
targetSkill: expression
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
  - chrk-hajimemashite
lineRef: s-first-meeting-01-l12
difficulty: 3
promptFa: جمله‌های معرفی کیم (خط ۱۲) را به ترتیب درست بچین.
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
  f1Fa: ترتیب یک معرفی کوتاه را به یاد بیاور.
  f2HintFa: اول شروع آشنایی و نام، بعد خاستگاه، بعد جملهٔ پایان معرفی.
  f3ExplainFa: "ترتیب درست همان خط ۱۲ است: «はじめまして、キムです。かんこくから きました。よろしく おねがいします»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-kara-kimashita` + `chrk-hajimemashite`
- صوت: —
- Hint (F2): اول شروع آشنایی و نام، بعد خاستگاه، بعد جملهٔ پایان معرفی.

## بلوک 4 · `blk-p2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p2-wrap
kind: wrap-up
id: blk-p2-wrap
titleFa: جمع‌بندی تمرین
itemsFa:
  - "حالا می‌توانی هویت، سؤال، «هم»، منفی و خاستگاه را در جمله‌های کوتاه واقعی استفاده کنی."
  - "در مرحلهٔ بعد، یک موقعیت واقعی‌تر را تمرین می‌کنی."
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
titleFa: استفادهٔ واقعی — اصلاح و معرفی کامل
objectiveFa: وقتی کسی دربارهٔ تو حدس اشتباه می‌زند، مودبانه اصلاح کنی و خودت را معرفی کنی.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 323
  cumulativeCount: 288
---

# ایستگاه ۱۸ — استفادهٔ واقعی — اصلاح و معرفی کامل

- نوع: `integrate` · هسته: بله · زمان: ~۳′
- هدف: وقتی کسی دربارهٔ تو حدس اشتباه می‌زند، مودبانه اصلاح کنی و خودت را معرفی کنی.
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
  fa: آیا شما چینی هستید؟
  userReply:
    kind: template-build
    promptFa: 'مودبانه جواب بده: «نه، من ایرانی هستم. از ایران آمده‌ام.»'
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
- speaker: میکی
  ja: そうですか。わかりました。
  reading: soo desu ka. wakarimashita.
  fa: آه، این‌طور است. فهمیدم.
promptFa: فرض کن کسی ملیتت را اشتباه حدس زده است. با استفاده از نمونهٔ «نه، من ایرانی هستم؛ از ایران آمده‌ام» مؤدبانه
  پاسخ بده.
```

گام‌های صحنه:

1. **میکی**: こんにちは！［konnichiwa!］ — سلام!
2. **میکی**: NAMEさんは ちゅうごくじんですか。［…-san wa chuugokujin desu ka.］ — آیا شما چینی هستید؟
   - پاسخ کاربر (template-build) — chips: いいえ、(`i2c1`) · わたしは(`i2c2`) · イランじんです。(`i2c3`) · イランから(`i2c4`) · きました。(`i2c5`)
3. **میکی**: そうですか。わかりました。［soo desu ka. wakarimashita.］ — آه، این‌طور است. فهمیدم.

## بلوک 2 · `blk-i2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i2-wrap
kind: wrap-up
id: blk-i2-wrap
titleFa: آفرین! این یک جواب کامل و واقعی بود
itemsFa:
  - "تو الان می‌توانی یک حدس نادرست را مودبانه رد کنی و در ادامه، هویت و خاستگاه خودت را بگویی."
  - "جملهٔ کلیدی: いいえ、わたしは イランじんです。イランから きました。"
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
titleFa: الگوی کشور و ملیت (اختیاری)
objectiveFa: با الگوی «نام کشور + じん» چند ملیت دیگر را هم بشناسی.
knowledge:
  taughtHere:
    - country-pattern
  cumulativeBeforeCount: 323
  cumulativeCount: 289
---

# ایستگاه ۱۹ — الگوی کشور و ملیت (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۳′
- هدف: با الگوی «نام کشور + じん» چند ملیت دیگر را هم بشناسی.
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
    whyFa: "این الگو را قبلاً دیدی: نام کشور + じん = اهل آن کشور."
    lineRef: s-first-meeting-01-l3
  - id: od1-ex-2
    role: varied
    ja: かんこくじん
    reading: kankokujin
    fa: اهل کرهٔ جنوبی — かんこく + じん
    whyFa: همان الگو با کشور دیگری که در این فصل یاد گرفتی.
    lineRef: s-first-meeting-01-l10
  - id: od1-ex-3
    role: varied
    ja: アメリカじん
    reading: amerika-jin
    fa: آمریکایی — アメリカ + じん
    whyFa: این فقط یک نمونهٔ آشنایی اضافی است تا ببینی الگو چگونه کار می‌کند.
  - id: od1-ex-4
    role: varied
    ja: にほんご
    reading: nihongo
    fa: زبان ژاپنی
    whyFa: "فقط برای آشنایی: «ご» در بعضی واژه‌ها به معنی «زبان» است. این موضوع بعداً کامل‌تر آموزش داده می‌شود."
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
op: revise
id: ex-fm01-od1-resp-1
type: response-select
targetSkill: vocab
targetConcept: country-pattern
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: اگر بخواهی با همان الگوی این فصل بگویی «آمریکایی»، کدام شکل درست است؟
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
  b: «ご» برای «زبان» می‌آید، نه برای «اهل کشور».
  c: «さん» برای اسم افراد است، نه برای ملیت.
feedback:
  f1Fa: الگوی ملیت در این فصل «نام کشور + じん» بود.
  f2HintFa: همان کاری را بکن که با にほん و かんこく دیدی.
  f3ExplainFa: شکل درست «アメリカじん» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): همان کاری را بکن که با にほん و かんこく دیدی.

### سؤال `ex-fm01-od1-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od1-prod-1
op: revise
id: ex-fm01-od1-prod-1
type: produce-template
targetSkill: production
targetConcept: country-pattern
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: جملهٔ «من ایرانی هستم» را بساز.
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
distractorRationaleFa: {}
feedback:
  f1Fa: این همان الگوی آشنای معرفی است.
  f2HintFa: موضوع + ملیت + です.
  f3ExplainFa: "جملهٔ درست: «わたしは イランじんです»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): موضوع + ملیت + です.

## بلوک 3 · `blk-od1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od1-wrap
kind: wrap-up
id: blk-od1-wrap
titleFa: جمع‌بندی
itemsFa:
  - "الگوی اصلی این بخش: نام کشور + じん = اهل آن کشور."
  - "نمونه‌ها: にほんじん، かんこくじん، イランじん."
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
titleFa: تمرین کوتاهِ は و です (اختیاری)
objectiveFa: چند جملهٔ ناقص را کامل کنی تا الگوی は + です جا بیفتد.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 324
  cumulativeCount: 288
---

# ایستگاه ۲۰ — تمرین کوتاهِ は و です (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۲′
- هدف: چند جملهٔ ناقص را کامل کنی تا الگوی は + です جا بیفتد.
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
  fa: میکی-سان ... است.
  whyFa: جای خالی را با یکی از هویت‌های آموخته‌شده پر کن.
  selfExplainFa: 'مثلاً می‌توانی بگویی: にほんじん.'
- id: or1-ex-2
  role: faded
  ja: やまださんは ___です。
  reading: yamada-san wa … desu.
  fa: یامادا-سان ... است.
  whyFa: برای یامادا یکی از هویت‌های آموخته‌شده را انتخاب کن.
  selfExplainFa: 'در مکالمه دیدی که یامادا ژاپنی است: にほんじん.'
- id: or1-ex-3
  role: faded
  ja: アリさんは ___です。
  reading: ari-san wa … desu.
  fa: علی-سان ... است.
  whyFa: جای خالی را با یکی از واژه‌های هویتیِ آموخته‌شده پر کن.
  selfExplainFa: برای نمونه، イランじん را قرار بده.
- id: or1-ex-4
  role: faded
  ja: わたしは ___です。
  reading: watashi wa … desu.
  fa: من ... هستم.
  whyFa: حالا جمله را برای خودت کامل کن.
  selfExplainFa: می‌توانی یکی از واژه‌هایی را که یاد گرفته‌ای بگذاری؛ مثلاً イランじん یا せんせい.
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
objectiveFa: چند واژهٔ شغلیِ رایج را فقط برای آشنایی بشناسی.
knowledge:
  taughtHere:
    - jobs-recognition
  cumulativeBeforeCount: 324
  cumulativeCount: 289
---

# ایستگاه ۲۱ — شغل‌ها (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۳′
- هدف: چند واژهٔ شغلیِ رایج را فقط برای آشنایی بشناسی.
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
    reading: gakusei
    fa: دانشجو
    whyFa: یک نمونهٔ رایج برای معرفی خود. (این واژه فقط برای آشنایی در این ایستگاه اختیاری آمده است.)
  - id: od2-ex-2
    role: varied
    ja: エンジニア
    reading: enjinia
    fa: مهندس
    whyFa: یک واژهٔ وام‌گرفته‌شده که با کاتاکانا نوشته می‌شود.
  - id: od2-ex-3
    role: varied
    ja: いしゃ
    reading: isha
    fa: پزشک
    whyFa: یک شغل رایج دیگر.
  - id: od2-ex-4
    role: varied
    ja: かいしゃいん
    reading: kaishain
    fa: کارمند شرکت
    whyFa: واژه‌ای مرکب برای کسی که در شرکت کار می‌کند.
  - id: od2-ex-5
    role: varied
    ja: だいがくの せんせい
    reading: daigaku no sensei
    fa: استاد دانشگاه
    whyFa: این ترکیب را در مکالمه (دربارهٔ علی) دیدی.
    lineRef: s-first-meeting-01-l8
  - id: od2-ex-6
    role: faded
    ja: わたしは ___です。
    reading: watashi wa … desu.
    fa: من ... هستم.
    whyFa: اگر دوست داری، با یکی از همین واژه‌ها یک جملهٔ تمرینی بساز.
    selfExplainFa: "مثلاً: エンジニアです یا せんせいです."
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
op: revise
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
  a: «پزشک» در این ایستگاه با «いしゃ» آمده است.
  c: «کارمند شرکت» با «かいしゃいん» آمده است.
feedback:
  f1Fa: این واژه شبیه تلفظ انگلیسیِ همان شغل است.
  f2HintFa: به صدای «اِن‌جینیا» فکر کن.
  f3ExplainFa: «エンジニア» یعنی «مهندس».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): به صدای «اِن‌جینیا» فکر کن.

### سؤال `ex-fm01-od2-resp-2` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od2-resp-2
op: revise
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
    label: استاد دانشگاه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «پزشک» با «いしゃ» آمده است.
  c: «استاد دانشگاه» را در این فصل با «だいがくの せんせい» دیدی.
feedback:
  f1Fa: "این واژه از دو بخش ساخته شده: «かいしゃ» (شرکت) و «いん» (عضو/کارمند)."
  f2HintFa: "به معنی بخش اول واژه فکر کن: شرکت."
  f3ExplainFa: «かいしゃいん» یعنی «کارمند شرکت».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): به معنی بخش اول واژه فکر کن: شرکت.

### سؤال `ex-fm01-od2-prod-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od2-prod-1
op: revise
id: ex-fm01-od2-prod-1
type: produce-template
targetSkill: production
targetConcept: jobs-recognition
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 2
promptFa: جملهٔ «من مهندس هستم» را بساز.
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
distractorRationaleFa: {}
feedback:
  f1Fa: این همان الگوی آشنای معرفی هویت/شغل است.
  f2HintFa: موضوع + شغل + です.
  f3ExplainFa: "جملهٔ درست: «わたしは エンジニアです»."
assessmentRole: practice
referenceBlockId: null
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): موضوع + شغل + です.

## بلوک 3 · `blk-od2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od2-wrap
kind: wrap-up
id: blk-od2-wrap
titleFa: جمع‌بندی
itemsFa:
  - "در این ایستگاه اختیاری چند شغل رایج را برای آشنایی دیدی: がくせい، エンジニア، いしゃ، かいしゃいん، だいがくの せんせい."
  - "برای گفتن شغل، همان الگوی ساده را می‌توانی استفاده کنی: わたしは 〜です."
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
titleFa: تمرین تمایزها (اختیاری)
objectiveFa: "چند جفتِ شبیه‌به‌هم را از هم جدا کنی: ですか/ですね، は/も، و صداهای کشیده."
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 325
  cumulativeCount: 288
---

# ایستگاه ۲۲ — تمرین تمایزها (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۳′
- هدف: چند جفتِ شبیه‌به‌هم را از هم جدا کنی: ですか/ですね، は/も، و صداهای کشیده.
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
op: revise
id: ex-fm01-or2-cloze-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
- gr-desu-qa
- gr-desu-identity
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: کدام پایان برای جملهٔ «پس شما سورا-سان هستید» مناسب است؟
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
  a: «ですか» سؤال مستقیم می‌سازد.
  b: «です» خبر ساده است؛ اینجا تأیید می‌خواهیم.
feedback:
  f1Fa: گوینده برداشت خود را از نامی که شنیده، مؤدبانه تأیید می‌کند.
  f2HintFa: در اینجا سؤال مستقیم پرسیده نمی‌شود؛ برداشت گوینده تأیید می‌شود.
  f3ExplainFa: «ソラさんですね» یعنی «پس شما سورا-سان هستید».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-desu-qa` + `gr-desu-identity`
- صوت: —
- Hint (F2): در اینجا سؤال مستقیم پرسیده نمی‌شود؛ برداشت گوینده تأیید می‌شود.

### سؤال `ex-fm01-or2-cloze-2` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-or2-cloze-2
op: revise
id: ex-fm01-or2-cloze-2
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
  - gr-desu-identity
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: "جای خالی را کامل کن: «کیم هم چینی است؟»"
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
  a: «は» معنی «هم» نمی‌دهد.
  c: «ね» اینجا جای درست ندارد.
feedback:
  f1Fa: این سؤال معنی «هم» دارد.
  f2HintFa: یامادا دارد ملیت کیم را با ملیت سورا مقایسه می‌کند.
  f3ExplainFa: پاسخ درست «も» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `gr-mo` + `gr-desu-identity`
- صوت: —
- Hint (F2): یامادا دارد ملیت کیم را با ملیت سورا مقایسه می‌کند.

### سؤال `ex-fm01-or2-mp-1` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-or2-mp-1
op: revise
id: ex-fm01-or2-mp-1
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
  a: بخش پایانی حذف شده است.
  c: این شکل نوشتار درست این واژه نیست.
feedback:
  f1Fa: به کشیدگی آخر واژه توجه کن.
  f2HintFa: "واژهٔ درست ۴ مورا دارد: せ・ん・せ・い."
  f3ExplainFa: شکل درست «せんせい» است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-sensee` + `listen-vowel-length`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واژهٔ درست ۴ مورا دارد: せ・ん・せ・い.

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
titleFa: کانجی‌های 人 و 国
objectiveFa: "دو کانجی رایج در واژه‌های ملیت و کشور را بشناسی: 人 و 国."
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

# ایستگاه ۲۳ — کانجی‌های 人 و 国

- نوع: `kanji` · هسته: بله · زمان: ~۷′
- هدف: دو کانجی رایج در واژه‌های ملیت و کشور را بشناسی: 人 و 国.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l8` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `OBJ-FM01-KANJI-JIN-KUNI` · `kanji-jin-in-nationalities` · `kanji-kuni-in-countries` · `kj-4eba` · `kj-56fd`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `sc-kanji-intro` — scene (کارت صحنه)
```yaml blk:sc-kanji-intro
kind: scene
id: sc-kanji-intro
titleFa: دو کانجی آشنا
bodyFa: "تا اینجا واژه‌های ملیت را خواندی و شنیدی: 日本人، 中国人، イラン人، 韓国人. حالا می‌خواهیم دو کانجی مهمِ داخل این واژه‌ها را بشناسیم: 人 و 国."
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
noteFa: '人 یعنی «انسان/شخص». در واژه‌های ملیتِ این فصل در پایان واژه می‌آید و با خوانش じん معنی «اهلِ ...» می‌دهد:
  日本人، 中国人، イラン人 و 韓国人. آن را با 入 (ورود) اشتباه نگیر؛ چون این دو شکل شبیه‌اند، تفاوت جهت و ترتیب ضربه‌ها را از
  روی انیمیشن نوشتن کارت بررسی کن.'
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
op: revise
id: ex-fm01-kj-jin-shape
type: meaning-select
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: معنی این کانجی چیست؟
promptJa: 人
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کشور
  - id: b
    label: درس
  - id: c
    label: انسان / شخص
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کشور» معنی کانجی 国 است.
  b: این معنی به این کانجی مربوط نیست.
feedback:
  f1Fa: این کانجی در آخر واژه‌های ملیت می‌آید.
  f2HintFa: به شکلش نگاه کن؛ شبیه یک آدم ساده است.
  f3ExplainFa: «人» یعنی «انسان/شخص».
assessmentRole: practice
referenceBlockId: kcard-jin
```
- هدف: `kj-4eba`
- صوت: —
- Hint (F2): به شکلش نگاه کن؛ شبیه یک آدم ساده است.

## بلوک 4 · `blk-ex-kanji-jin-reading` — exercise (تمرین)
```yaml blk:blk-ex-kanji-jin-reading
kind: exercise
id: blk-ex-kanji-jin-reading
exerciseIds:
  - ex-fm01-kj-jin-reading
```

### سؤال `ex-fm01-kj-jin-reading` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-kj-jin-reading
op: revise
id: ex-fm01-kj-jin-reading
type: audio-meaning
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
  - voc-nihonjin
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: این واژه را بشنو. کانجی «人» در این واژه چه خوانده می‌شود؟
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
  b: «にん» خوانش دیگری از همین کانجی است، اما در واژه‌های ملیت این فصل این‌طور خوانده نمی‌شود.
  c: «ひと» خوانش دیگری است که اینجا استفاده نشده.
feedback:
  f1Fa: آخر واژهٔ شنیده‌شده را دقت کن.
  f2HintFa: پایان واژه «...جین» است.
  f3ExplainFa: در «にほんじん»، کانجی 人 به صورت «じん» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: kcard-jin
```
- هدف: `kj-4eba` + `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): پایان واژه «...جین» است.

## بلوک 5 · `kcard-kuni` — kanji-card (کارت کانجی)
```yaml blk:kcard-kuni
kind: kanji-card
id: kcard-kuni
kanjiId: kj-56fd
anchorWordIds:
- voc-chuugokujin
- voc-kankokujin
noteFa: '国 یعنی «کشور». این کانجی در دو واژهٔ 中国 و 韓国 دیده می‌شود. خوانش اصلیِ موردنیاز در این فصل コク است: در 韓国
  به صورت こく شنیده می‌شود، اما در 中国 به‌دلیل دگرگونی آواییِ ترکیب، به صورت ごく می‌آید.'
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
op: revise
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
promptFa: در واژهٔ «韓国人»، کانجیِ جای خالی را با کمک خوانش بالای آن کامل کن.
promptJa: 韓___人
promptJaReading: かん___じん
audio: null
audioLineRef: null
options:
- id: a
  label: 国
- id: b
  label: 入
- id: c
  label: 人
correctOptionId: a
clozeTokens:
- 韓
- null
- 人
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 入 به معنی «ورود» است و در واژهٔ «کرهٔ جنوبی» به کار نمی‌رود.
  c: 人 یعنی «انسان/شخص» و در پایان نام ملیت می‌آید؛ جای خالی این سؤال نام کشور است.
feedback:
  f1Fa: در این واژه، جای خالی بخشِ «کشور» است.
  f2HintFa: کانجیِ کشور با قاب بیرونی نوشته می‌شود.
  f3ExplainFa: شکل درست «韓国人» است. 国 یعنی «کشور» و 人 در پایان، معنی «اهلِ ...» می‌دهد.
assessmentRole: practice
referenceBlockId: kcard-kuni
```
- هدف: `voc-kankokujin` + `kj-4eba` · `kj-56fd`
- صوت: —
- Hint (F2): کانجیِ کشور با قاب بیرونی نوشته می‌شود.

## بلوک 7 · `wp-kanji-jin-kuni` — writing-practice (تمرین نوشتن)
```yaml blk:wp-kanji-jin-kuni
kind: writing-practice
id: wp-kanji-jin-kuni
characters:
  - 人
  - 国
initialMode: guided
instructionsFa: "اول ببین کانجی چگونه نوشته می‌شود. بعد خودت تمرین کن: یک بار با راهنما و یک بار بدون راهنما."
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
op: revise
id: ex-fm01-kj-kuni-reading
type: cloze
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
- kj-56fd
- voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: جای خالی را کامل کن تا خوانش درستِ «韓国人» (اهل کرهٔ جنوبی) ساخته شود.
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
  b: «くに» خوانش دیگرِ 国 است، اما در ترکیب 韓国 به کار نمی‌رود.
  c: در 韓国، این بخش به صورت «こく» خوانده می‌شود؛ «ごく» مربوط به 中国 است.
feedback:
  f1Fa: 'واژه را به سه بخش تقسیم کن: かん + ... + じん.'
  f2HintFa: در نام کرهٔ جنوبی، 国 به صورت こく خوانده می‌شود.
  f3ExplainFa: در «かんこくじん»، بخش 国 به صورت «こく» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: kcard-kuni
```
- هدف: `kj-56fd` + `voc-kankokujin`
- صوت: —
- Hint (F2): در نام کرهٔ جنوبی، 国 به صورت こく خوانده می‌شود.

## بلوک 9 · `blk-ex-kanji-exit` — exercise (تمرین)
```yaml blk:blk-ex-kanji-exit
kind: exercise
id: blk-ex-kanji-exit
exerciseIds:
  - ex-fm01-kj-exit
```

### سؤال `ex-fm01-kj-exit` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-kj-exit
op: revise
id: ex-fm01-kj-exit
type: audio-meaning
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts:
- kj-4eba
- voc-chuugokujin
lineRef: s-first-meeting-01-l6
difficulty: 2
promptFa: به واژه‌ای که می‌شنوی گوش کن و کانجیِ پایانیِ درست آن را انتخاب کن.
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
  b: «国» داخل اسم کشور می‌آید، نه به‌عنوان پایان واژهٔ ملیت.
  c: «ひと» خوانش است، نه کانجی.
feedback:
  f1Fa: واژهٔ شنیده‌شده نام یک ملیت است.
  f2HintFa: در این فصل، واژه‌های ملیت با پسوند じん تمام می‌شوند.
  f3ExplainFa: شکل نوشتاری «中国人» است و کانجیِ پایانی آن 人 است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `voc-chuugokujin` + `kj-4eba`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): در این فصل، واژه‌های ملیت با پسوند じん تمام می‌شوند.

## بلوک 10 · `wrapup-kanji` — wrap-up (جمع‌بندی)
```yaml blk:wrapup-kanji
kind: wrap-up
id: wrapup-kanji
titleFa: جمع‌بندی کانجی
itemsFa:
  - "人 = انسان/شخص. در واژه‌های ملیت این فصل می‌آید: 日本人، 中国人، イラン人، 韓国人."
  - "国 = کشور. در این فصل آن را در 中国 و 韓国 دیدی."
  - "این دو کانجی از این به بعد در مرورهای تو هم می‌آیند."
```

<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: proposed_new_content ==== -->

---
schemaVersion: 1
doc: proposed-new-content
chapter: first-meeting-01
status: proposal-only
---

# موارد نیازمند تصمیم یا بررسی فنی

> موارد این بخش عمداً وارد سؤال‌های اصلی نشده‌اند. این‌ها نقص‌ها یا محدودیت‌هایی هستند که با ویرایش متن به‌تنهایی نمی‌توان با اطمینان برطرفشان کرد.

## ۱) ناسازگاری متادیتای محافظت‌شدهٔ دو سؤال

متن این دو سؤال با خط مکالمه هماهنگ شده، اما فیلدهای سیستمی آن‌ها طبق قرارداد بسته محافظت‌شده‌اند و در این فایل تغییر نکرده‌اند:

- `ex-fm01-l2-aud-1`: `targetConcept` برابر `gr-dewa-arimasen` است، اما `lineRef` و `audioLineRef` هر دو به خط ۹ اشاره می‌کنند. خط ۹ ساخت «も ... ですか» را می‌سنجد، نه نفی «では ありません». متن سؤال اکنون با خط ۹ هماهنگ است، اما `targetConcept` و `assessesConcepts` باید در Registry اصلاح شوند.
- `ex-fm01-gate-m4-2`: `targetConcept` برابر `listen-vowel-length` است، در حالی که سؤال دربارهٔ محتوای پرسش یامادا در خط ۹ است و `assessesConcepts` به `gr-mo` و `voc-kankokujin` اشاره می‌کند. هدف سنجش و نوع ارزیابی باید در Registry بازبینی شود.

**اقدام لازم:** مالک محتوا یا ابزار Registry باید این دو نگاشت را اصلاح و بسته را دوباره Export کند. شناسه‌ها و روابط سیستمی در این بازنویسی تغییر نکرده‌اند.

## ۲) وضعیت صوت خطوط مکالمه و صورت‌های شنیداری

در `reference/audio.md`، جدول صوت خطوط مکالمه برای متن، فایل و اعتبارسنجی دادهٔ قابل اتکایی ندارد و وضعیت‌ها `?` هستند. بنابراین از خود این بسته نمی‌توان وجود یا صحت صوت خط‌های مکالمه را تأیید کرد.

همچنین:
- `ex-fm01-l1-mp-2` و `ex-fm01-l2-engage-1` از `audio.unit: word-form` برای پخش بخشی از یک واژه استفاده می‌کنند. باید در Runtime تأیید شود که این نوع صوت واقعاً و درست پخش می‌شود و فقط متنِ زیرصدا نیست.
- `ex-fm01-v2-aud-2` از `audio.unit: sentence` با متن `かんこくから きました。` استفاده می‌کند؛ اما این صوت در جدول مرجع، شناسه یا مسیر و وضعیت اعتبارسنجی مستقلی ندارد.
- سؤال‌هایی که از `audioLineRef` استفاده می‌کنند نیز باید در Runtime بررسی شوند.
- صوت مستقل ۱۱ واژه در مرجع به‌صورت جداگانه `asr-verified` ثبت شده است.

**اقدام لازم:** فایل واقعی و نحوهٔ پخش هر سه نوع صوت در Runtime بررسی شود. اگر صوتی وجود ندارد یا به‌درستی پخش نمی‌شود، فعالیت شنیداری باید به صوت واقعی و تأییدشده متصل یا غیرفعال شود؛ صدای جمله نباید جای صوت مستقل واژه را بگیرد.

## ۳) عبارت «だいがくの せんせい» و ذرهٔ の

در خط ۸ مکالمه عبارت `だいがくの せんせい` وجود دارد؛ اما `の` در فهرست پنج الگوی دستوری این فصل نیست و مدخل آموزشی مستقل هم در Registry این بسته ندارد.

در بازنویسی، سؤال‌های هسته طوری تنظیم شدند که معنی واژه‌های `だいがく` و `せんせい` و الگوی `AはBです` را بسنجند، نه دستور `の` را. این ترکیب در متن مکالمه همچنان به‌عنوان عبارتی که زبان‌آموز با کمک معنی واژه‌ها و بافت می‌فهمد، دیده می‌شود.

**اقدام لازم:** اگر قرار است زبان‌آموز `の` را به‌صورت فعال یاد بگیرد یا در سؤال مستقل به‌کار ببرد، ابتدا باید مفهوم و پیش‌نیاز آن به Registry افزوده شود.

## ۴) واژه‌های ایستگاه‌های اختیاری

واژه‌هایی مانند `がくせい`، `エンジニア`، `いしゃ`، `かいしゃいん`، `アメリカじん` و `にほんご` در ایستگاه‌های اختیاری یا پیش‌نمایش دیده می‌شوند، اما همگی در مرجع واژگان اصلی این بسته ثبت نشده‌اند.

در بازنویسی، این موارد به‌عنوان محتوای اختیاری/آشنایی نگه داشته شده‌اند و به سؤال‌های هسته یا بانک تسلط وارد نشده‌اند.

**اقدام لازم:** اگر این واژه‌ها باید جزو اهداف رسمی فصل باشند، برایشان مدخل Registry، شناسه و پیش‌نیاز مشخص تعریف شود؛ در غیر این صورت برچسب «اختیاری/پیش‌نمایش» در رابط محصول حفظ شود.

## ۵) ناسازگاری شمارنده‌های نقشهٔ دانش

در `reference/knowledge-map.md`، شمارندهٔ کل دانش در برخی ایستگاه‌ها کاهش پیدا می‌کند؛ برای مثال مقدار «قبل از ایستگاه» و «پس از ایستگاه» بین ایستگاه‌های ۳ و ۴ با روند مورد انتظار سازگار نیست.

**اقدام لازم:** شمارنده‌ها از Registry واقعی و با Exporter رسمی دوباره تولید و راستی‌آزمایی شوند. اعداد محافظت‌شده در این بازنویسی تغییر نکرده‌اند.

## ۶) Digest بسته پس از ویرایش

`sourceDigest` و `registryDigest` همچنان به منبعی اشاره می‌کنند که بسته از آن Export شده است. اما `payloadDigest` ثبت‌شده در Header و Manifest متعلق به فایل پیش از این بازنویسی است و محتوای اصلاح‌شده را تأیید نمی‌کند.

**اقدام لازم پیش از Import:** فایل اصلاح‌شده با ابزار رسمی پروژه اعتبارسنجی و `payloadDigest` آن دوباره تولید شود. این هش را نباید دستی حدس زد یا از مقدار نسخهٔ قبلی استفاده کرد.

<!-- ==== /SECTION ==== -->
