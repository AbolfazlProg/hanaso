# HANASO — CHAPTER 02 CONTENT PACK (single-file bundle)

<!-- ==== SECTION: HEADER ==== -->
- بسته: HANASO-CONTENT-PACK/1.0 · فصل: `first-meeting-01`
- gitCommit: `d5481819eedbc08a5690b28179c438e6925056b7` · sourceDigest: `de779d4da6689f3ee0ef2c9a93254d3c606eb53923043c075705ce6cc549ae9a` · registryDigest: `3df4cf39` · payloadDigest: `39262296437fcf80e4cee093025ca01e29ef8935ee57ad99975a13f2c5bb614c`
- این فایل = کل بسته در یک فایل (README + manifest + reference + ۳۰ ایستگاه). نشانه‌های `SECTION` برای شکافتن ماشینی است — آن‌ها را حذف نکن.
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
3. **بازطراحی سؤال ضعیف** — هدف سنجشِ هر سؤال را ارزیابی کن؛ اگر سؤال فقط «حفظ خلاصهٔ مکالمه» را می‌سنجد، بازطراحی‌اش کن تا «استفادهٔ واقعی از زبان» را بسنجد. از تکرار مکانیکی یک قالب بپرهیز. فقط انواع سؤالِ همین بسته (۱۸ نوع Renderer) را به‌کار ببر — قابلیت اجرایی جدید اختراع نکن.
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
gitCommit: d5481819eedbc08a5690b28179c438e6925056b7
sourceDigest: de779d4da6689f3ee0ef2c9a93254d3c606eb53923043c075705ce6cc549ae9a
registryDigest: 3df4cf39
payloadDigest: 39262296437fcf80e4cee093025ca01e29ef8935ee57ad99975a13f2c5bb614c
exportedAt: 2026-12-18T13:35:42.365Z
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
gitCommit: d5481819eedbc08a5690b28179c438e6925056b7
sourceDigest: de779d4da6689f3ee0ef2c9a93254d3c606eb53923043c075705ce6cc549ae9a
registryDigest: 3df4cf39
payloadDigest: 39262296437fcf80e4cee093025ca01e29ef8935ee57ad99975a13f2c5bb614c
exportedAt: 2026-12-18T13:35:42.365Z
contract: HANASO-CONTENT-PACK/1.0
chapterTitleFa: "فصل ۰۲ — اولین آشنایی و معرفی خود"
canDoFa: "در پایان این فصل می‌توانی خودت را معرفی کنی، دربارهٔ ملیت بپرسی، یک حدس اشتباه را مؤدبانه رد کنی، از خاستگاهت بگویی و به اطلاعات تازه واکنش طبیعی نشان دهی — بدون اینکه لازم باشد مکالمهٔ اصلی را از حفظ بخوانی."
level: L2
prerequisiteChapter: kana-foundation-01
dialogueSlug: first-meeting-01
estMinutes: 110
counts: {stations: 30, exercises: 123, words: 11, grammar: 6, expressions: 8, kanji: 2, dialogueLines: 13}
protected: [شناسه‌های سیستمی, روابط Knowledge Registry, پیش‌نیازها, ترتیب ایستگاه‌ها, ترتیب/نوع بلوک‌ها, بانک تسلط, fsrsItems]
editable: [متن‌های فارسی آموزش, متن سؤال, گزینه‌ها(برچسب), پاسخ درست, Hint, بازخورد, مثال‌ها(در محدودهٔ دانش), difficulty, op]
---

# Manifest — فهرست ایستگاه‌ها و شناسه‌های پایدار

## ایستگاه‌ها (به ترتیب گام — ترتیب و پیش‌نیازها محافظت‌شده)

| # | شناسه | نوع | هسته؟ | عنوان | پیش‌نیازها | سؤال‌ها | فایل |
| - | ----- | --- | ----- | ----- | ---------- | ------- | ---- |
| 1 | `stn-fm01-01-anchor` | anchor | هسته | اولین برخورد — فقط فهم فضای آشنایی | — | 2 | [`stations/stn-fm01-01-anchor.md`](stations/stn-fm01-01-anchor.md) |
| 2 | `stn-fm01-02-vocab` | vocab | هسته | واژه‌های معرفی و نقش افراد | `stn-fm01-01-anchor` | 5 | [`stations/stn-fm01-02-vocab.md`](stations/stn-fm01-02-vocab.md) |
| 3 | `stn-fm01-nationality` | vocab | هسته | گفتن ملیت با 〜じん | `stn-fm01-02-vocab` | 5 | [`stations/stn-fm01-nationality.md`](stations/stn-fm01-nationality.md) |
| 4 | `stn-fm01-03-grammar-desu` | grammar | هسته | جملهٔ خبری — AはBです | `stn-fm01-nationality` | 6 | [`stations/stn-fm01-03-grammar-desu.md`](stations/stn-fm01-03-grammar-desu.md) |
| 5 | `stn-fm01-04-structure` | structure | هسته | چه وقت می‌توان موضوع را نگفت؟ | `stn-fm01-03-grammar-desu` | 4 | [`stations/stn-fm01-04-structure.md`](stations/stn-fm01-04-structure.md) |
| 6 | `stn-fm01-06-expression` | expression | هسته | شروع و پایان آشنایی | `stn-fm01-03-grammar-desu` | 5 | [`stations/stn-fm01-06-expression.md`](stations/stn-fm01-06-expression.md) |
| 7 | `stn-fm01-05-grammar-qa` | grammar | هسته | سؤال بله/خیر با ですか | `stn-fm01-03-grammar-desu` `stn-fm01-06-expression` | 5 | [`stations/stn-fm01-05-grammar-qa.md`](stations/stn-fm01-05-grammar-qa.md) |
| 8 | `stn-fm01-desune` | grammar | هسته | تأیید با ですね | `stn-fm01-05-grammar-qa` | 5 | [`stations/stn-fm01-desune.md`](stations/stn-fm01-desune.md) |
| 9 | `stn-fm01-07-listen` | listen | هسته | شنیدن کشش واکه‌ها و ضرب‌آهنگ | `stn-fm01-02-vocab` `stn-fm01-nationality` | 4 | [`stations/stn-fm01-07-listen.md`](stations/stn-fm01-07-listen.md) |
| 10 | `stn-fm01-08-practice` | practice | هسته | تمرین هدایت‌شدهٔ معرفی و سؤال | `stn-fm01-03-grammar-desu` `stn-fm01-05-grammar-qa` `stn-fm01-desune` `stn-fm01-07-listen` | 7 | [`stations/stn-fm01-08-practice.md`](stations/stn-fm01-08-practice.md) |
| 11 | `stn-fm01-09-integrate` | integrate | هسته | معرفی خودت در یک موقعیت تازه | `stn-fm01-06-expression` `stn-fm01-08-practice` | 1 | [`stations/stn-fm01-09-integrate.md`](stations/stn-fm01-09-integrate.md) |
| 12 | `stn-fm01-10-reconnect` | anchor | هسته | بازگشت به نیمهٔ دوم مکالمه | `stn-fm01-09-integrate` | 3 | [`stations/stn-fm01-10-reconnect.md`](stations/stn-fm01-10-reconnect.md) |
| 13 | `stn-fm01-asking-person` | vocab | هسته | پرسیدن دربارهٔ یک شخص | `stn-fm01-05-grammar-qa` `stn-fm01-10-reconnect` | 5 | [`stations/stn-fm01-asking-person.md`](stations/stn-fm01-asking-person.md) |
| 14 | `stn-fm01-12-grammar-mo` | grammar | هسته | افزودن معنی «هم» با も | `stn-fm01-10-reconnect` | 5 | [`stations/stn-fm01-12-grammar-mo.md`](stations/stn-fm01-12-grammar-mo.md) |
| 15 | `stn-fm01-11-vocab2` | vocab | هسته | واژهٔ «اهل کره» | `stn-fm01-nationality` `stn-fm01-12-grammar-mo` | 4 | [`stations/stn-fm01-11-vocab2.md`](stations/stn-fm01-11-vocab2.md) |
| 16 | `stn-fm01-13-grammar-dewa` | grammar | هسته | منفی مؤدبانه با ではありません | `stn-fm01-12-grammar-mo` `stn-fm01-11-vocab2` | 4 | [`stations/stn-fm01-13-grammar-dewa.md`](stations/stn-fm01-13-grammar-dewa.md) |
| 17 | `stn-fm01-14-expression` | expression | هسته | رد و اصلاح مؤدبانه با いいえ | `stn-fm01-13-grammar-dewa` | 4 | [`stations/stn-fm01-14-expression.md`](stations/stn-fm01-14-expression.md) |
| 18 | `stn-fm01-reactions` | expression | هسته | واکنش به اطلاعات تازه | `stn-fm01-10-reconnect` `stn-fm01-14-expression` | 4 | [`stations/stn-fm01-reactions.md`](stations/stn-fm01-reactions.md) |
| 19 | `stn-fm01-15-listen` | listen | هسته | شنیدن و نگه‌داشتن صدای ん | `stn-fm01-11-vocab2` | 4 | [`stations/stn-fm01-15-listen.md`](stations/stn-fm01-15-listen.md) |
| 20 | `stn-fm01-origin-words` | vocab | هسته | واژه‌های «از» و «آمدن» | `stn-fm01-13-grammar-dewa` | 5 | [`stations/stn-fm01-origin-words.md`](stations/stn-fm01-origin-words.md) |
| 21 | `stn-fm01-16-grammar-kara` | grammar | هسته | گفتن خاستگاه — 〜から きました | `stn-fm01-reactions` `stn-fm01-origin-words` | 4 | [`stations/stn-fm01-16-grammar-kara.md`](stations/stn-fm01-16-grammar-kara.md) |
| 22 | `stn-fm01-nationality-vs-origin` | grammar | هسته | تفاوت ملیت و خاستگاه | `stn-fm01-nationality` `stn-fm01-16-grammar-kara` | 4 | [`stations/stn-fm01-nationality-vs-origin.md`](stations/stn-fm01-nationality-vs-origin.md) |
| 23 | `stn-fm01-17-practice` | practice | هسته | تمرین اصلاح حدس و گفتن خاستگاه | `stn-fm01-nationality-vs-origin` | 5 | [`stations/stn-fm01-17-practice.md`](stations/stn-fm01-17-practice.md) |
| 24 | `stn-fm01-18-integrate` | integrate | هسته | مأموریت پایانی — گفت‌وگوی واقعی و کوتاه | `stn-fm01-17-practice` | 1 | [`stations/stn-fm01-18-integrate.md`](stations/stn-fm01-18-integrate.md) |
| 25 | `stn-fm01-23-kanji` | kanji | هسته | کانجی 人 — انسان / شخص | `stn-fm01-nationality` `stn-fm01-18-integrate` | 4 | [`stations/stn-fm01-23-kanji.md`](stations/stn-fm01-23-kanji.md) |
| 26 | `stn-fm01-kanji-kuni` | kanji | هسته | کانجی 国 — کشور | `stn-fm01-23-kanji` | 4 | [`stations/stn-fm01-kanji-kuni.md`](stations/stn-fm01-kanji-kuni.md) |
| 27 | `stn-fm01-opt-countries` | deepdive | اختیاری | گسترش الگوی کشور و ملیت (اختیاری) | `stn-fm01-nationality` | 3 | [`stations/stn-fm01-opt-countries.md`](stations/stn-fm01-opt-countries.md) |
| 28 | `stn-fm01-opt-jobs` | deepdive | اختیاری | شغل‌ها و معرفی نقش (اختیاری) | `stn-fm01-02-vocab` `stn-fm01-kanji-kuni` | 4 | [`stations/stn-fm01-opt-jobs.md`](stations/stn-fm01-opt-jobs.md) |
| 29 | `stn-fm01-opt-review-desu` | review | اختیاری | تمرین کوتاه は و です (اختیاری) | `stn-fm01-03-grammar-desu` `stn-fm01-04-structure` `stn-fm01-05-grammar-qa` | 3 | [`stations/stn-fm01-opt-review-desu.md`](stations/stn-fm01-opt-review-desu.md) |
| 30 | `stn-fm01-opt-drill` | review | اختیاری | تمرین تمایزهای دشوار (اختیاری) | `stn-fm01-05-grammar-qa` `stn-fm01-desune` `stn-fm01-12-grammar-mo` `stn-fm01-13-grammar-dewa` `stn-fm01-nationality-vs-origin` | 4 | [`stations/stn-fm01-opt-drill.md`](stations/stn-fm01-opt-drill.md) |

## واحدهای داستانی

### `mission-1-first-meeting` — مأموریت ۱ — اولین آشنایی
سلام، واژگان پایه، معرفی خود، جملهٔ خبری و سؤال — ایستگاه‌های ۱ تا ۱۱
ایستگاه‌ها: `stn-fm01-01-anchor` · `stn-fm01-02-vocab` · `stn-fm01-nationality` · `stn-fm01-03-grammar-desu` · `stn-fm01-04-structure` · `stn-fm01-06-expression` · `stn-fm01-05-grammar-qa` · `stn-fm01-desune` · `stn-fm01-07-listen` · `stn-fm01-08-practice` · `stn-fm01-09-integrate`

### `mission-2-know-and-correct` — مأموریت ۲ — شناخت و اصلاح
فهم نیمهٔ دوم مکالمه، پرسیدن دربارهٔ افراد، «هم»، نفی و واکنش طبیعی — ایستگاه‌های ۱۲ تا ۱۸
ایستگاه‌ها: `stn-fm01-10-reconnect` · `stn-fm01-asking-person` · `stn-fm01-12-grammar-mo` · `stn-fm01-11-vocab2` · `stn-fm01-13-grammar-dewa` · `stn-fm01-14-expression` · `stn-fm01-reactions`

### `mission-3-nationality-origin` — مأموریت ۳ — ملیت و خاستگاه
شنیدن ん، گفتن مبدأ، تفکیک ملیت/خاستگاه و کاربرد مستقل — ایستگاه‌های ۱۹ تا ۲۴
ایستگاه‌ها: `stn-fm01-15-listen` · `stn-fm01-origin-words` · `stn-fm01-16-grammar-kara` · `stn-fm01-nationality-vs-origin` · `stn-fm01-17-practice` · `stn-fm01-18-integrate`

### `mission-4-kanji` — مأموریت ۴ — خواندن کانجی
شناخت و نوشتن 人 و 国 — ایستگاه‌های ۲۵ و ۲۶
ایستگاه‌ها: `stn-fm01-23-kanji` · `stn-fm01-kanji-kuni`

### `optional-practice` — تمرین بیشتر (اختیاری)
گسترش کشور و ملیت، شغل‌ها، مرور は/です و تمرین تمایزها — ایستگاه‌های ۲۷ تا ۳۰
ایستگاه‌ها: `stn-fm01-opt-countries` · `stn-fm01-opt-jobs` · `stn-fm01-opt-review-desu` · `stn-fm01-opt-drill`

## بانک تسلط فصل (محافظت‌شده)

- وزن‌ها: {"M1":0.3,"M2":0.2,"M3":0.2,"M4":0.2,"M5":0.1}
- نقشهٔ ضعف: {"M1":["stn-fm01-06-expression","stn-fm01-reactions"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## مکالمهٔ لنگر — ۱۳ خط (متن کامل در `reference/dialogue.md`)

خطوط: `s-first-meeting-01-l1` · `s-first-meeting-01-l2` · `s-first-meeting-01-l3` · `s-first-meeting-01-l4` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`

## نگاشت انواع سؤال به Renderer (۱۸ نوع پشتیبانی‌شده)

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
- `open-production` — 
- `gist-select` — جست مکالمه
- `kana-recognition` — تشخیص کانا (گلیف → صدا)
- `kana-recall` — بازیافت کانا (روماجی → گلیف)
- `kana-decode` — خوانش واژهٔ کانایی
- `kana-listening` — شنیدن صدا → انتخاب گلیف
- `rule-listening` — شنیدن واژه → انتخاب شکل نوشتاری

## فایل‌های بسته

- `README.md` — دستورالعمل مدل نویسنده
- `manifest.md` — همین فایل
- `stations/stn-fm01-*.md` — 30 فایل ایستگاه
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
- Furigana: undefined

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

### `voc-sensee` — 先生［せんせい］ · sensee
- معنی: معلم یا استاد؛ معنی دقیق آن به موقعیت بستگی دارد.
- نکتهٔ کارت: صورت نوشتاری واژه «せんせい» است و واکهٔ پایانی‌اش کشیده است. در آوانگاریِ این دوره آن را «sensee» می‌نویسیم (در آوانگاری رایج بین‌المللی: «sensei»).
- خط منبع: `s-first-meeting-01-l8` · صوت مستقل: `wa-fm01-sensee`
- کارت‌های FSRS: `w-fm01-sensee` (متن) · `s-fm01-sensee` (صوتی)
- Furigana: 先生[せんせい]

### `voc-anokata` — あの方［あのかた］ · anokata
- معنی: آن شخص / آن فرد (اشارهٔ محترمانه به نفر سوم)
- نکتهٔ کارت: همان «آن شخص» اما مؤدبانه؛ از این عبارت نمی‌توان جنسیت فرد را تعیین کرد.
- خط منبع: `s-first-meeting-01-l7` · صوت مستقل: `wa-fm01-anokata`
- کارت‌های FSRS: `w-fm01-anokata` (متن) · `s-fm01-anokata` (صوتی)
- Furigana: あの方[あのかた]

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
- Furigana: undefined

### `voc-kimashita` — 来ました［きました］ · kimashita
- معنی: آمدم / آمده‌ام؛ در بافت این مکالمه: «آمده‌ام»
- نکتهٔ کارت: «きました» شکل مودبانهٔ گذشتهٔ فعل «آمدن» است. در این فصل آن را در الگوی «〜から きました» به معنی «از ... آمده‌ام» یاد می‌گیری؛ شکل‌های دیگر فعل بعداً آموزش داده می‌شوند.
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

# مرجع گرامر فصل (۶ خوشه — محدودهٔ واقعی فصل)

### `gr-desu-identity` — AはBです
- بیان هویت یا نقش به‌شکل مودبانه — «A، B است». در این الگو، は موضوع جمله را نشان می‌دهد و «وا» خوانده می‌شود؛ همیشه آن را معادل دقیق فاعل ندان.
- خطوط منبع: `s-first-meeting-01-l3` · `s-first-meeting-01-l6` · `s-first-meeting-01-l8`
- کارت FSRS: `gr-fm01-desu-identity`
- مفهوم: جملهٔ هویتی مودبانه: چیزی را دربارهٔ موضوع جمله (خودت یا شخص دیگری) به شکل مؤدانه بیان می‌کنی — «A (موضوع)، B است/هستم».
- کاربرد: معرفی خودت (من سورا هستم)، معرفی دیگران (ایشان علی‌سان هستند)، بیان ملیت یا نقش (ژاپنی‌ام، استاد دانشگاه است).
- ساختار: `A` = موضوع جمله — اسم یا ضمیری که درباره‌اش حرف می‌زنی؛ `は` = ذرهٔ موضوع — می‌گوید «دربارهٔ A»؛ همیشه «وا» خوانده می‌شود؛ `B` = هویت یا نقش — اسمی که به A نسبت داده می‌شود؛ `です` = دال مودبانه — جمله را رسمی و مؤدانه می‌کند
- عناصر کلیدی: `は` · `です`
- مثال‌ها:
  - わたしは にほんじんです。［わたしは にほんじんです。］ — من ژاپنی‌ام.
  - わたしは ちゅうごくじんです。［わたしは ちゅうごくじんです。］ — من چینی هستم.
  - アリさんは イランじんです。［アリさんは イランじんです。］ — علی‌سان ایرانی است.
- وجه یادآوری (A) — نشانه: می‌خواهی هویت یا نقشت را به شکل مؤدانه به ژاپنی بگویی (مثل «من ژاپنی‌ام» یا «او استاد دانشگاه است») و موضوع جمله را با ذرهٔ موضوع مشخص کنی. الگوی اصلی این کارکرد چیست؟
- وجه ترجمه (B):
  - من چینی هستم. → `わたしは ちゅうごくじんです。` (پاسخ‌های معتبر دیگر: `わたしは中国人です。`)
  - علی‌سان ایرانی است. → `アリさんは イランじんです。` (پاسخ‌های معتبر دیگر: `アリさんは イラン人です。`)
- وجه جای خالی (C):
  - `わたし＿＿＿ちゅうごくじんです。` → پاسخ: `は` — ذرهٔ موضوع — «دربارهٔ من»
  - `わたしは ちゅうごくじん＿＿＿。` → پاسخ: `です` — دال مودبانهٔ جملهٔ هویتی

### `gr-desu-qa` — AはBですか
- پرسش بله/خیر دربارهٔ هویت — «A، B است؟».
- خطوط منبع: `s-first-meeting-01-l7`
- کارت FSRS: `gr-fm01-desu-qa`
- مفهوم: پرسشی‌کردن جملهٔ هویتی مودبانه: با افزودن ذرهٔ پرسش به پایان جمله، همان الگوی شناسنامه‌ای به یک پرسش بله/خیر تبدیل می‌شود.
- کاربرد: پرسیدن هویت یا نقش کسی («چینی هستید؟»)، پرسیدن «چه کسی؟» و پرسیدن دربارهٔ شخص سوم به شکل مودبانه.
- ساختار: `Aは` = موضوع + ذرهٔ موضوع — دربارهٔ چه کسی می‌پرسی؛ `B` = هویت یا نقشی که درباره‌اش می‌پرسی؛ `です` = دال مودبانه — جمله را رسمی می‌کند؛ `か` = ذرهٔ پرسش — جملهٔ خبری را به پرسش بله/خیر تبدیل می‌کند
- عناصر کلیدی: `か`
- مثال‌ها:
  - ソラさんは ちゅうごくじんですか。［ソラさんは ちゅうごくじんですか。］ — سورا-سان، چینی هستید؟
  - あのかたは どなたですか。［あのかたは どなたですか。］ — ایشان چه کسی هستند؟
- وجه یادآوری (A) — نشانه: می‌خواهی جملهٔ هویتی مودبانه را به یک پرسش بله/خیر تبدیل کنی (مثل «چینی هستید؟» یا «ایشان چه کسی هستند؟»). چه چیزی به پایان جمله می‌افزایی؟
- وجه ترجمه (B):
  - آیا کیم-سان چینی است؟ → `キムさんは ちゅうごくじんですか。` (پاسخ‌های معتبر دیگر: `キムさんは中国人ですか。`)
- وجه جای خالی (C):
  - `ソラさんは ちゅうごくじんです＿＿＿。` → پاسخ: `か` — ذرهٔ پرسش — پایان سؤال

### `gr-desune` — Aですね
- تأیید چیزی که فهمیده‌ای — «پس … هستید، درست است؟».
- خطوط منبع: `s-first-meeting-01-l5`
- کارت FSRS: `gr-fm01-desune`
- مفهوم: تأیید و درخواست توافق: وقتی چیزی را شنیده یا فهمیده‌ای و می‌خواهی مطمئن شوی، ذرهٔ تأیید را به پایان جملهٔ مودبانه می‌افزایی و از طرف مقابل همدلی می‌خواهی.
- کاربرد: تأیید نام یا هویتی که تازه شنیده‌ای («پس سورا-سان هستید، درست است؟») و ابراز درک مشترک با حرف طرف مقابل.
- ساختار: `A` = موضوع — چیزی که تازه فهمیده‌ای و تأییدش می‌خواهی؛ `です` = دال مودبانه — جمله را رسمی می‌کند؛ `ね` = ذرهٔ تأیید — درک مشترک و توافق می‌خواهد، نه پاسخ واقعی
- عناصر کلیدی: `ね`
- مثال‌ها:
  - ソラさんですね。［ソラさんですね。］ — پس سورا-سان هستید، درست است؟
- وجه یادآوری (A) — نشانه: نام یا هویت کسی را تازه شنیده‌ای و می‌خواهی به شکل مودبانه بگویی «پس … هستید، درست است؟» و از او توافق بخواهی. چه چیزی به پایان جملهٔ مودبانه می‌افزایی؟
- وجه ترجمه (B):
  - پس سورا-سان هستید، درست است؟ → `ソラさんですね。`
- وجه جای خالی (C):
  - `ソラさんです＿＿＿。` → پاسخ: `ね` — ذرهٔ تأیید — درک مشترک، نه پرسش واقعی

### `gr-mo` — AもBです
- نشان دادن «هم/نیز» — وقتی A هم مانند فرد یا چیزی که پیش‌تر مطرح شده، در همان دسته قرار می‌گیرد. در این الگوی ساده، も به‌جای は می‌آید.
- خطوط منبع: `s-first-meeting-01-l9`
- کارت FSRS: `gr-fm01-mo`
- مفهوم: «هم‌دسته‌بودن»: وقتی A همانند فرد یا چیزی که قبلاً گفته شده در همان دسته قرار می‌گیرد، ذرهٔ «هم» جای ذرهٔ موضوع را می‌گیرد و جملهٔ هویتی را به معنی «A هم B است» تبدیل می‌کند.
- کاربرد: وقتی می‌خواهی بگویی کسی هم مثل فرد قبلی همان است — مثلاً وقتی پرسیده‌اند یک نفر چینی است و می‌خواهی بپرسی آیا نفر دوم هم چینی است.
- ساختار: `Aも` = موضوع + ذرهٔ «هم» — می‌گوید A هم در همان دسته است؛ `Bです` = هویت یا نقش + دال مودبانه
- عناصر کلیدی: `も`
- مثال‌ها:
  - キムさんも ちゅうごくじんですか。［キムさんも ちゅうごくじんですか。］ — آیا کیم-سان هم چینی است؟
- وجه یادآوری (A) — نشانه: دربارهٔ دو نفر که هر دو در یک دسته‌اند حرف می‌زنی و می‌خواهی بگویی نفر دوم «هم» مانند نفر اول است. کدام ذره جای ذرهٔ موضوع را می‌گیرد و الگوی «A هم B است» چگونه ساخته می‌شود؟
- وجه ترجمه (B):
  - آیا کیم-سان هم چینی است؟ → `キムさんも ちゅうごくじんですか。` (پاسخ‌های معتبر دیگر: `キムさんも中国人ですか。`)
- وجه جای خالی (C):
  - `キムさん＿＿＿ちゅうごくじんですか。` → پاسخ: `も` — ذرهٔ «هم» — به‌جای ذرهٔ موضوع

### `gr-dewa-arimasen` — AはBでは ありません
- منفی‌کردنِ مودبانهٔ جملهٔ هویتی — «A، B نیست».
- خطوط منبع: `s-first-meeting-01-l10`
- کارت FSRS: `gr-fm01-dewa-arimasen`
- مفهوم: منفی مودبانهٔ جملهٔ هویتی: با ترکیب دال منفی مودبانه، می‌گویی که A در دستهٔ B نیست — و معمولاً بلافاصله هویت درست را با جملهٔ مثبت بعد از آن می‌گویی.
- کاربرد: اصلاح مؤدانهٔ یک تصور اشتباه: «نه، فلانی چینی نیست؛ کره‌ای است.» در موقعیت‌های رسمی و مؤدانه.
- ساختار: `Aは` = موضوع + ذرهٔ موضوع؛ `Bでは` = اسم + نشانگر منفی مودبانه؛ `ありません` = شکل منفی مودبانهٔ فعل «بودن»
- عناصر کلیدی: `では` · `ありません`
- مثال‌ها:
  - キムさんは ちゅうごくじんでは ありません。［キムさんは ちゅうごくじんでは ありません。］ — کیم-سان چینی نیست.
  - わたしは がくせいでは ありません。［わたしは がくせいでは ありません。］ — من دانشجو نیستم.
- وجه یادآوری (A) — نشانه: می‌خواهی مؤدانه و صریح بگویی که چیزی درست نیست — «نه، او چینی نیست» — و سپس هویت درست را بگویی. شکل منفی مودبانهٔ جملهٔ هویتی چگونه ساخته می‌شود؟
- وجه ترجمه (B):
  - کیم-سان چینی نیست. → `キムさんは ちゅうごくじんでは ありません。` (پاسخ‌های معتبر دیگر: `キムさんは中国人ではありません。`)
- وجه جای خالی (C):
  - `キムさんは ちゅうごくじん＿＿＿ ありません。` → پاسخ: `では` — نشانگر منفی مودبانه — پیش از شکل منفی
  - `わたしは がくせいでは ＿＿＿。` → پاسخ: `ありません` — شکل منفی مودبانهٔ «بودن»

### `gr-kara-kimashita` — 〜から きました
- بیان مبدأ یا خاستگاه — «از ... آمده‌ام».
- خطوط منبع: `s-first-meeting-01-l12`
- کارت FSRS: `gr-fm01-kara-kimashita`
- مفهوم: بیان مبدأ حرکت: شکل گذشتهٔ مودبانهٔ فعل «آمدن» با ذرهٔ «از»، جایگاه/کشوری که از آن آمده‌ای را می‌گوید — «از ... آمده‌ام».
- کاربرد: معرفی خاستگاه خودت یا دیگری در نخستین دیدار: «از کرهٔ جنوبی آمده‌ام»، «ایران از ... آمده‌ام».
- ساختار: `〜から` = مبدأ + ذرهٔ «از» — نقطهٔ شروع حرکت؛ `きました` = شکل گذشتهٔ مودبانهٔ فعل «آمدن»
- عناصر کلیدی: `から` · `きました`
- مثال‌ها:
  - かんこくから きました。［かんこくから きました。］ — از کرهٔ جنوبی آمده‌ام.
- وجه یادآوری (A) — نشانه: می‌خواهی در معرفی خودت بگویی از کجا آمده‌ای — «از ایران آمده‌ام». الگوی «از ... آمده‌ام» با کدام ذرهٔ مبدأ و کدام شکل فعل ساخته می‌شود؟
- وجه ترجمه (B):
  - از کرهٔ جنوبی آمده‌ام. → `かんこくから きました。` (پاسخ‌های معتبر دیگر: `韓国から来ました。`)
- وجه جای خالی (C):
  - `かんこく＿＿＿ きました。` → پاسخ: `から` — ذرهٔ مبدأ — «از»

> محدوده: فقط همین ۶ الگو در این فصل تدریس می‌شوند. `でした` و هر الگوی دیگر ممنوع است مگر در `proposed_new_content`.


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
- خط منبع: `s-first-meeting-01-l3` · کارت FSRS: `chrk-fm01-yoroshiku`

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
- کارکرد: «نه» — پاسخ منفی؛ در این مکالمه برای اصلاحِ مودبانهٔ یک حدس نادرست به کار می‌رود.
- رسمیت: مودبانه · پاسخ متقابل: بعد از آن، اطلاعات درست را بگویید — مثل خط ۱۰
- نکتهٔ تعارف: در این موقعیت، «いいえ» به معنی رد کردنِ اطلاعات یا حدس است، نه بی‌احترامی به طرف مقابل. برای روشن‌شدن موضوع، بهتر است بعدش اطلاعات درست را هم بگویید.
- خط منبع: `s-first-meeting-01-l10` · کارت FSRS: `chrk-fm01-iie`

### `chrk-soodesuka` — そうですか［そうですか］
- کارکرد: واکنش به اطلاعات تازه؛ در این گفتگو معنایی نزدیک به «آهان، این‌طور است» دارد.
- رسمیت: خنثی/مودبانه · پاسخ متقابل: معمولاً ادامهٔ گفتگو
- نکتهٔ تعارف: وقتی خبر تازه‌ای می‌شنوید، این عبارت نشان می‌دهد که آن را دریافت کرده‌اید. آن را با «そうですね» اشتباه نکن؛ آن عبارت کارکرد دیگری دارد و در این فصل آموزش داده نمی‌شود.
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
scene: "کافه‌ای کوچک نزدیک دانشگاه در توکیو، بعدازظهر — میکی دوستش سورا را برای نخستین بار به کافهٔ یامادا می‌آورد. علی، استاد ایرانی، کنار پنجره نشسته و کتاب ژاپنی می‌خواند. کمی بعد کیم، هم‌کلاسیِ اهل کرهٔ جنوبیِ سورا، هم می‌رسد."
---

# مکالمهٔ لنگر — 13 خط (first-meeting-01)

> مواجههٔ اول «تدریس» نیست؛ هر مطلب فقط در ایستگاه آموزشی خودش تدریس می‌شود (`teaches` هر خط در `knowledge-map.md` ثبت شده).

### s-first-meeting-01-l1 — میکی
- **ژاپنی:** こんにちは、やまださん
- **تایپ‌ها:** こんにちは[こんにちは] 、[、] やまださん[やまださん]
- **فارسی:** سلام، یامادا-سان.
- تدریس: `chrk-konnichiwa`
- صوت: 🎧

### s-first-meeting-01-l2 — یامادا
- **ژاپنی:** こんにちは、ミキさん
- **تایپ‌ها:** こんにちは[こんにちは] 、[、] ミキさん[みきさん]
- **فارسی:** سلام، میکی-سان.
- تدریس: —
- صوت: 🎧

### s-first-meeting-01-l3 — یامادا
- **ژاپنی:** はじめまして、やまだです。わたしはにほんじんです。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] やまだ[やまだ] です[です] 。[。] わたし[わたし] は[は] にほんじん[にほんじん] です[です] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی با شما خوشوقتم. من یامادا هستم؛ ژاپنی‌ام. امیدوارم از این به بعد رابطهٔ خوبی با هم داشته باشیم. (یوروشیکو اونِگای‌شیماس)
- تدریس: `chrk-hajimemashite` · `chrk-yoroshiku` · `voc-watashi` · `voc-nihonjin` · `gr-desu-identity`
- صوت: 🎧

### s-first-meeting-01-l4 — سورا
- **ژاپنی:** はじめまして、ソラです。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] ソラ[ソラ] です[です] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی با شما خوشوقتم. من سورا هستم. امیدوارم از این به بعد رابطهٔ خوبی با هم داشته باشیم. (یوروشیکو اونِگای‌شیماس)
- تدریس: `gr-desu-identity`
- صوت: 🎧

### s-first-meeting-01-l5 — یامادا
- **ژاپنی:** ソラさんですね。ちゅうごくじんですか。
- **تایپ‌ها:** ソラさん[ソラさん] です[です] ね[ね] 。[。] ちゅうごくじん[ちゅうごくじん] です[です] か[か] 。[。]
- **فارسی:** پس شما سورا-سان هستید. چینی هستید؟
- تدریس: `gr-desune` · `gr-desu-qa` · `voc-chuugokujin`
- صوت: 🎧

### s-first-meeting-01-l6 — سورا
- **ژاپنی:** はい、わたしはちゅうごくじんです。
- **تایپ‌ها:** はい[はい] 、[、] わたし[わたし] は[は] ちゅうごくじん[ちゅうごくじん] です[です] 。[。]
- **فارسی:** بله، من چینی هستم.
- تدریس: `gr-desu-identity` · `voc-chuugokujin`
- صوت: 🎧

### s-first-meeting-01-l7 — میکی
- **ژاپنی:** あのかたはどなたですか。
- **تایپ‌ها:** あのかた[あのかた] は[は] どなた[どなた] です[です] か[か] 。[。]
- **فارسی:** ایشان چه کسی هستند؟
- تدریس: `voc-anokata` · `chrk-anokata-donata` · `gr-desu-qa`
- صوت: 🎧

### s-first-meeting-01-l8 — یامادا
- **ژاپنی:** アリさんです。イランじんです。だいがくのせんせいです。
- **تایپ‌ها:** アリさん[アリさん] です[です] 。[。] イランじん[イランじん] です[です] 。[。] だいがく[だいがく] の[の] せんせい[せんせい] です[です] 。[。]
- **فارسی:** ایشان علی-سان هستند؛ ایرانی‌اند و استاد دانشگاه‌اند.
- تدریس: `voc-iranjin` · `voc-daigaku` · `voc-sensee` · `gr-desu-identity`
- صوت: 🎧

### s-first-meeting-01-l9 — یامادا
- **ژاپنی:** キムさんもちゅうごくじんですか。
- **تایپ‌ها:** キムさん[キムさん] も[も] ちゅうごくじん[ちゅうごくじん] です[です] か[か] 。[。]
- **فارسی:** آیا کیم-سان هم چینی است؟
- تدریس: `gr-mo`
- صوت: 🎧

### s-first-meeting-01-l10 — سورا
- **ژاپنی:** いいえ、キムさんはちゅうごくじんではありません。かんこくじんです。
- **تایپ‌ها:** いいえ[いいえ] 、[、] キムさん[キムさん] は[は] ちゅうごくじん[ちゅうごくじん] では[では] ありません[ありません] 。[。] かんこくじん[かんこくじん] です[です] 。[。]
- **فارسی:** نه، کیم-سان چینی نیست؛ اهل کرهٔ جنوبی است.
- تدریس: `gr-dewa-arimasen` · `voc-kankokujin` · `chrk-iie`
- صوت: 🎧

### s-first-meeting-01-l11 — یامادا
- **ژاپنی:** そうですか。わかりました。
- **تایپ‌ها:** そうですか[そうですか] 。[。] わかりました[わかりました] 。[。]
- **فارسی:** آهان، این‌طور است. متوجه شدم.
- تدریس: `chrk-soodesuka` · `chrk-wakarimashita`
- صوت: 🎧

### s-first-meeting-01-l12 — کیم
- **ژاپنی:** はじめまして、キムです。かんこくからきました。よろしくおねがいします
- **تایپ‌ها:** はじめまして[はじめまして] 、[、] キム[キム] です[です] 。[。] かんこく[かんこく] から[から] きました[きました] 。[。] よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** از آشنایی با شما خوشوقتم؛ من کیم هستم. از کرهٔ جنوبی آمده‌ام. امیدوارم از این به بعد رابطهٔ خوبی با هم داشته باشیم. (یوروشیکو اونِگای‌شیماس)
- تدریس: `gr-kara-kimashita` · `voc-kara` · `voc-kimashita`
- صوت: 🎧

### s-first-meeting-01-l13 — سورا + یامادا
- **ژاپنی:** よろしくおねがいします
- **تایپ‌ها:** よろしく[よろしく] おねがい[おねがい] します[します]
- **فارسی:** امیدواریم از این به بعد رابطهٔ خوبی با هم داشته باشیم. (سورا و یامادا با هم — یوروشیکو اونِگای‌شیماس)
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
- `428` صوت hostword (جفت‌های کمینهٔ کانا) موجود است — شناسه‌ها: あう, あおい, あさ, あした, あつい, あなた, あの, あのかたは どなたですか。…
- خطوط بدون صوتِ واقعی: فقط با Placeholder صادقانه گزارش شوند. تولید صوت روی VPS/Production ممنوع؛ فایل نهایی فقط از Runner خارجی و وارد مخزن.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/knowledge-map.md ==== -->

---
schemaVersion: 1
doc: reference-knowledge-map
chapter: first-meeting-01
registryDigest: 3df4cf39
---

# نقشهٔ دانش هر ایستگاه — «چه چیزی در کجا تدریس می‌شود»

> قاعدهٔ طلایی: هیچ سؤال/گزینه/Hint/Feedback/توضیحی نباید دانشی را پیش‌فرض بگیرد که تا آن نقطه تدریس نشده. مدخل‌ها شامل زنجیرهٔ پیش‌نیاز فصل (`kana-foundation-01`) هم می‌شوند.

### 1. `stn-fm01-01-anchor` (anchor)
- تا قبل این ایستگاه: 287 مدخل دانش
- در این ایستگاه تدریس می‌شود: `greet-first-meeting`
- مجموع تا پایان ایستگاه: 288 مدخل

### 2. `stn-fm01-02-vocab` (vocab)
- تا قبل این ایستگاه: 288 مدخل دانش
- در این ایستگاه تدریس می‌شود: `identity-vocab-core` · `voc-daigaku` · `voc-san` · `voc-sensee` · `voc-watashi`
- مجموع تا پایان ایستگاه: 292 مدخل

### 3. `stn-fm01-nationality` (vocab)
- تا قبل این ایستگاه: 293 مدخل دانش
- در این ایستگاه تدریس می‌شود: `country-pattern` · `voc-chuugokujin` · `voc-iranjin` · `voc-nihonjin`
- مجموع تا پایان ایستگاه: 291 مدخل

### 4. `stn-fm01-03-grammar-desu` (grammar)
- تا قبل این ایستگاه: 297 مدخل دانش
- در این ایستگاه تدریس می‌شود: `gr-desu-identity`
- مجموع تا پایان ایستگاه: 288 مدخل

### 5. `stn-fm01-04-structure` (structure)
- تا قبل این ایستگاه: 298 مدخل دانش
- در این ایستگاه تدریس می‌شود: `sov-bridge-persian`
- مجموع تا پایان ایستگاه: 288 مدخل

### 6. `stn-fm01-06-expression` (expression)
- تا قبل این ایستگاه: 299 مدخل دانش
- در این ایستگاه تدریس می‌شود: `chrk-hajimemashite` · `chrk-konnichiwa` · `chrk-yoroshiku` · `introduction-etiquette`
- مجموع تا پایان ایستگاه: 291 مدخل

### 7. `stn-fm01-05-grammar-qa` (grammar)
- تا قبل این ایستگاه: 303 مدخل دانش
- در این ایستگاه تدریس می‌شود: `chrk-hai` · `desu-question` · `gr-desu-qa`
- مجموع تا پایان ایستگاه: 290 مدخل

### 8. `stn-fm01-desune` (grammar)
- تا قبل این ایستگاه: 306 مدخل دانش
- در این ایستگاه تدریس می‌شود: `desune-confirmation` · `gr-desune`
- مجموع تا پایان ایستگاه: 289 مدخل

### 9. `stn-fm01-07-listen` (listen)
- تا قبل این ایستگاه: 308 مدخل دانش
- در این ایستگاه تدریس می‌شود: `listen-mora-rhythm`
- مجموع تا پایان ایستگاه: 288 مدخل

### 10. `stn-fm01-08-practice` (practice)
- تا قبل این ایستگاه: 309 مدخل دانش
- در این ایستگاه تدریس می‌شود: `self-intro-practice`
- مجموع تا پایان ایستگاه: 288 مدخل

### 11. `stn-fm01-09-integrate` (integrate)
- تا قبل این ایستگاه: 310 مدخل دانش
- در این ایستگاه تدریس می‌شود: `self-intro-production`
- مجموع تا پایان ایستگاه: 288 مدخل

### 12. `stn-fm01-10-reconnect` (anchor)
- تا قبل این ایستگاه: 311 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 287 مدخل

### 13. `stn-fm01-asking-person` (vocab)
- تا قبل این ایستگاه: 311 مدخل دانش
- در این ایستگاه تدریس می‌شود: `asking-about-person` · `chrk-anokata-donata` · `voc-anokata`
- مجموع تا پایان ایستگاه: 290 مدخل

### 14. `stn-fm01-12-grammar-mo` (grammar)
- تا قبل این ایستگاه: 314 مدخل دانش
- در این ایستگاه تدریس می‌شود: `gr-mo`
- مجموع تا پایان ایستگاه: 288 مدخل

### 15. `stn-fm01-11-vocab2` (vocab)
- تا قبل این ایستگاه: 315 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kankokujin-word` · `voc-kankokujin`
- مجموع تا پایان ایستگاه: 289 مدخل

### 16. `stn-fm01-13-grammar-dewa` (grammar)
- تا قبل این ایستگاه: 317 مدخل دانش
- در این ایستگاه تدریس می‌شود: `gr-dewa-arimasen`
- مجموع تا پایان ایستگاه: 288 مدخل

### 17. `stn-fm01-14-expression` (expression)
- تا قبل این ایستگاه: 318 مدخل دانش
- در این ایستگاه تدریس می‌شود: `chrk-iie`
- مجموع تا پایان ایستگاه: 288 مدخل

### 18. `stn-fm01-reactions` (expression)
- تا قبل این ایستگاه: 319 مدخل دانش
- در این ایستگاه تدریس می‌شود: `chrk-soodesuka` · `chrk-wakarimashita` · `reaction-to-news`
- مجموع تا پایان ایستگاه: 290 مدخل

### 19. `stn-fm01-15-listen` (listen)
- تا قبل این ایستگاه: 322 مدخل دانش
- در این ایستگاه تدریس می‌شود: `listen-mora-n`
- مجموع تا پایان ایستگاه: 288 مدخل

### 20. `stn-fm01-origin-words` (vocab)
- تا قبل این ایستگاه: 323 مدخل دانش
- در این ایستگاه تدریس می‌شود: `origin-pattern` · `voc-kara` · `voc-kimashita`
- مجموع تا پایان ایستگاه: 290 مدخل

### 21. `stn-fm01-16-grammar-kara` (grammar)
- تا قبل این ایستگاه: 326 مدخل دانش
- در این ایستگاه تدریس می‌شود: `gr-kara-kimashita`
- مجموع تا پایان ایستگاه: 288 مدخل

### 22. `stn-fm01-nationality-vs-origin` (grammar)
- تا قبل این ایستگاه: 327 مدخل دانش
- در این ایستگاه تدریس می‌شود: `nationality-vs-origin`
- مجموع تا پایان ایستگاه: 288 مدخل

### 23. `stn-fm01-17-practice` (practice)
- تا قبل این ایستگاه: 328 مدخل دانش
- در این ایستگاه تدریس می‌شود: `correction-origin-practice`
- مجموع تا پایان ایستگاه: 288 مدخل

### 24. `stn-fm01-18-integrate` (integrate)
- تا قبل این ایستگاه: 329 مدخل دانش
- در این ایستگاه تدریس می‌شود: `final-mission`
- مجموع تا پایان ایستگاه: 288 مدخل

### 25. `stn-fm01-23-kanji` (kanji)
- تا قبل این ایستگاه: 330 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kj-4eba`
- مجموع تا پایان ایستگاه: 288 مدخل

### 26. `stn-fm01-kanji-kuni` (kanji)
- تا قبل این ایستگاه: 331 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kj-56fd`
- مجموع تا پایان ایستگاه: 288 مدخل

### 27. `stn-fm01-opt-countries` (deepdive)
- تا قبل این ایستگاه: 332 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 287 مدخل

### 28. `stn-fm01-opt-jobs` (deepdive)
- تا قبل این ایستگاه: 332 مدخل دانش
- در این ایستگاه تدریس می‌شود: `jobs-recognition`
- مجموع تا پایان ایستگاه: 288 مدخل

### 29. `stn-fm01-opt-review-desu` (review)
- تا قبل این ایستگاه: 333 مدخل دانش
- در این ایستگاه تدریس می‌شود: `review-desu`
- مجموع تا پایان ایستگاه: 288 مدخل

### 30. `stn-fm01-opt-drill` (review)
- تا قبل این ایستگاه: 334 مدخل دانش
- در این ایستگاه تدریس می‌شود: `drill-discrimination`
- مجموع تا پایان ایستگاه: 288 مدخل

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
- نقشهٔ بازگشت ضعف: {"M1":["stn-fm01-06-expression","stn-fm01-reactions"],"M2":["stn-fm01-02-vocab","stn-fm01-11-vocab2"],"M3":["stn-fm01-03-grammar-desu","stn-fm01-05-grammar-qa","stn-fm01-13-grammar-dewa","stn-fm01-16-grammar-kara"],"M4":["stn-fm01-07-listen","stn-fm01-15-listen"],"M5":["stn-fm01-14-expression"]}

## سنجهٔ M1 — 3 سؤال

### سؤال `ex-fm01-v3-m1-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱
```yaml ex:ex-fm01-v3-m1-1
op: keep
id: ex-fm01-v3-m1-1
type: meaning-select
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts: null
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: この جمله چه می‌گوید؟
promptJa: キムさんも ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کیم هم چینی است؟
  - id: b
    label: کیم چینی نیست.
  - id: c
    label: کیم ژاپنی است.
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: منفی با ではありません ساخته می‌شود؛ این جمله سؤال است.
  c: ژاپنی = にほんじん؛ در جمله نیامده.
production: null
feedback:
  f1Fa: به も بعد از نام دقت کن.
  f2HintFa: جمله سؤال است و دربارهٔ «هم» می‌پرسد.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m1-2` — response-select (پاسخ موقعیتی) · d۱
```yaml ex:ex-fm01-v3-m1-2
op: keep
id: ex-fm01-v3-m1-2
type: response-select
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: برای اولین دیدار، کدام عبارت شروع مناسبی است؟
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
    label: こんにちは
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: よろしく おねがいします پایان معرفی است.
  c: こんにちは سلام روزمره است.
production: null
feedback:
  f1Fa: این عبارت مخصوص اولین دیدار است.
  f2HintFa: در آغاز معرفی می‌آید، نه پایان آن.
  f3ExplainFa: はじめまして = «از آشنایی‌تان خوشحالم» — آغازگر اولین دیدار.
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m1-3` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱
```yaml ex:ex-fm01-v3-m1-3
op: keep
id: ex-fm01-v3-m1-3
type: meaning-select
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: この جمله چه می‌گوید؟
promptJa: かんこくから きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: از کره آمده‌ام.
  - id: b
    label: به کره می‌روم.
  - id: c
    label: در کره هستم.
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «به کره می‌روم» با へ いきます ساخته می‌شود.
  c: «در کره هستم» با に います ساخته می‌شود.
production: null
feedback:
  f1Fa: から مبدأ را نشان می‌دهد و きました «آمد».
  f2HintFa: جمله دربارهٔ آمدن از یک مکان است.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: mastery_M1
referenceBlockId: null
```

## سنجهٔ M2 — 2 سؤال

### سؤال `ex-fm01-v3-m2-1` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱
```yaml ex:ex-fm01-v3-m2-1
op: keep
id: ex-fm01-v3-m2-1
type: meaning-select
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: だいがく
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: معلم
  - id: b
    label: دانشگاه
  - id: c
    label: پسوند احترام
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: معلم = せんせい.
  c: پسوند احترام = さん.
production: null
feedback:
  f1Fa: این واژه مکان کارِ علیِ استاد است.
  f2HintFa: 'محل کارِ علیِ استاد: だいがくの せんせい.'
  f3ExplainFa: だいがく = دانشگاه.
assessmentRole: mastery_M2
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m2-2` — audio-meaning (شنیدن → معنی) · d۱
```yaml ex:ex-fm01-v3-m2-2
op: keep
id: ex-fm01-v3-m2-2
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: گوش بده — این واژه چه معنایی دارد؟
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
  a: چینی = ちゅうごくじん.
  c: ژاپنی = にほんじん.
production: null
feedback:
  f1Fa: به صدای ん در میانهٔ واژه دقت کن.
  f2HintFa: کشور، کره است.
  f3ExplainFa: かんこくじん = کره‌ای.
assessmentRole: mastery_M2
referenceBlockId: null
```

## سنجهٔ M3 — 3 سؤال

### سؤال `ex-fm01-v3-m3-1` — cloze (جای‌خالی الگو) · d۱
```yaml ex:ex-fm01-v3-m3-1
op: keep
id: ex-fm01-v3-m3-1
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «چینی است؟»'
promptJa: ちゅうごくじん___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ね
  - id: c
    label: は
correctOptionId: a
clozeTokens:
  - ちゅうごくじん
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ね تأیید می‌سازد، نه سؤال.
  c: は نشانهٔ موضوع است.
production: null
feedback:
  f1Fa: برای سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: همان پایان‌بندی مؤدبانه.
  f3ExplainFa: ちゅうごくじんですか = چینی است؟
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m3-2` — cloze (جای‌خالی الگو) · d۱
```yaml ex:ex-fm01-v3-m3-2
op: keep
id: ex-fm01-v3-m3-2
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «کیم چینی نیست»'
promptJa: キムさんは ちゅうごくじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - キムさんは ちゅうごくじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: か سؤال می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: جمله منفی است.
  f2HintFa: بخش اول ترکیب منفی را انتخاب کن.
  f3ExplainFa: キムさんは ちゅうごくじんでは ありません = کیم چینی نیست.
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m3-3` — word-order (چیدن قطعه‌ها به ترتیب) · d۱
```yaml ex:ex-fm01-v3-m3-3
op: keep
id: ex-fm01-v3-m3-3
type: word-order
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: قطعات «از کره آمده‌ام» را به ترتیب ژاپنی مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: w1
    ja: かんこく
  - id: w2
    ja: から
  - id: w3
    ja: きました
correctOrder:
  - w1
  - w2
  - w3
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول مکان، بعد نشانهٔ مبدأ، آخر فعل.
  f2HintFa: مکان، نشانهٔ مبدأ، فعل.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: mastery_M3
referenceBlockId: null
```

## سنجهٔ M4 — 2 سؤال

### سؤال `ex-fm01-v3-m4-1` — gist-select (جست مکالمه) · d۱
```yaml ex:ex-fm01-v3-m4-1
op: keep
id: ex-fm01-v3-m4-1
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: گوش بده — دربارهٔ چه کسی پرسیده می‌شود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: دربارهٔ یک شخص سوم
  - id: b
    label: دربارهٔ گوینده
  - id: c
    label: دربارهٔ ملیت کیم
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: پرسش دربارهٔ خود گوینده نیست.
  c: پرسش دربارهٔ هویت است، نه ملیت کیم.
production: null
feedback:
  f1Fa: به あのかた در جمله دقت کن.
  f2HintFa: پرسش دربارهٔ شخصی است که حاضر نیست یا گوینده نمی‌شناسد.
  f3ExplainFa: あのかたは どなたですか = آن شخص کیست؟ — پرسش دربارهٔ شخص سوم.
assessmentRole: mastery_M4
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m4-2` — listen-who-asked (شنیداری خالص: چه/از چه کسی پرسید) · d۱
```yaml ex:ex-fm01-v3-m4-2
op: keep
id: ex-fm01-v3-m4-2
type: listen-who-asked
targetSkill: listening
targetConcept: asking-about-person
assessesConcepts:
  - gr-mo
  - voc-kankokujin
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: گوش بده — چه پرسشی پرسیده شد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l9
options:
  - id: a
    label: آیا کیم استاد است؟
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
  a: پرسش دربارهٔ شغل نیست.
  b: پرسش دربارهٔ خاستگاه نیست.
production: null
feedback:
  f1Fa: به も و ちゅうごくじん در جمله دقت کن.
  f2HintFa: پرسش دربارهٔ «هم» در همان دسته است.
  f3ExplainFa: キムさんも ちゅうごくじんですか = آیا کیم هم چینی است؟
assessmentRole: mastery_M4
referenceBlockId: null
```

## سنجهٔ M5 — 2 سؤال

### سؤال `ex-fm01-v3-m5-1` — speaker-identify (چه کسی گفت (صوت)) · d۱
```yaml ex:ex-fm01-v3-m5-1
op: keep
id: ex-fm01-v3-m5-1
type: speaker-identify
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: گوش بده — این ردّ مؤدبانه را چه کسی می‌گوید؟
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
    label: میکی
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: یامادا پرسش را مطرح کرد، نه این ردّ را.
  c: میکی این جمله را نمی‌گوید.
production: null
feedback:
  f1Fa: این جمله پاسخ به حدس یامادا دربارهٔ کیم است.
  f2HintFa: گوینده، nationalité کیم را اصلاح می‌کند.
  f3ExplainFa: 'سورا این جمله را می‌گوید: いいえ、キムさんは ちゅうごくじんでは ありません。'
assessmentRole: mastery_M5
referenceBlockId: null
```

### سؤال `ex-fm01-v3-m5-2` — response-select (پاسخ موقعیتی) · d۱
```yaml ex:ex-fm01-v3-m5-2
op: keep
id: ex-fm01-v3-m5-2
type: response-select
targetSkill: expression
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: یامادا اطلاعات تازه‌ای دربارهٔ کیم گرفت — واکنش او چه بود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: わかりました。
  - id: b
    label: はじめまして。
  - id: c
    label: いいえ。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: はじめまして آغاز آشنایی است.
  c: いいえ رد است، نه واکنش به اطلاعات.
production: null
feedback:
  f1Fa: واکنش، اعلام فهمیدن اطلاعات تازه است.
  f2HintFa: واژه‌ای که «متوجه شدم» می‌رساند.
  f3ExplainFa: わかりました = متوجه شدم / فهمیدم.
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
  cumulativeBeforeCount: 287
  cumulativeCount: 288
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
  f2HintFa: فضای گفت‌وگو، یک کافهٔ کوچک است.
  f3ExplainFa: یامادا صاحب کافه است و میکی سورا را به آن‌جا آورده — پس مکان، کافه است.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): فضای گفت‌وگو، یک کافهٔ کوچک است.

## بلوک 4 · `blk-a1-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-a1-wrap
kind: wrap-up
id: blk-a1-wrap
titleFa: این بخش را فقط برای فهم کلی شنیدی
itemsFa:
  - در این بخش افراد همدیگر را سلام می‌کنند و خودشان یا نفر سوم را معرفی می‌کنند.
  - جزئیات واژه‌ها و گرامر را در ایستگاه‌های بعدی یاد می‌گیری؛ هیچ چیزی را از حفظ نمی‌کنی.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-02-vocab.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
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
    - s-first-meeting-01-l8
  objectiveCode: identity-vocab-core
  teachesConcepts: null
  estMinutes: 4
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
    - w-fm01-daigaku
    - s-fm01-daigaku
    - w-fm01-sensee
    - s-fm01-sensee
titleFa: واژه‌های معرفی و نقش افراد
objectiveFa: به خودت اشاره کن، فردی را محترمانه خطاب کن و دو نقش آشنا را تشخیص بده.
knowledge:
  taughtHere:
    - identity-vocab-core
    - voc-daigaku
    - voc-san
    - voc-sensee
    - voc-watashi
  cumulativeBeforeCount: 288
  cumulativeCount: 292
---

# ایستگاه ۲ — واژه‌های معرفی و نقش افراد

- نوع: `vocab` · هسته: بله · زمان: ~۴′
- هدف: به خودت اشاره کن، فردی را محترمانه خطاب کن و دو نقش آشنا را تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-01-anchor`
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l3` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `identity-vocab-core` · `voc-daigaku` · `voc-san` · `voc-sensee` · `voc-watashi`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-v2-card-watashi` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-watashi
kind: vocab-card
id: blk-v2-card-watashi
wordId: voc-watashi
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 2 · `blk-v2-card-san` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-san
kind: vocab-card
id: blk-v2-card-san
wordId: voc-san
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 3 · `blk-v2-ret-1` — exercise (تمرین)
```yaml blk:blk-v2-ret-1
kind: exercise
id: blk-v2-ret-1
exerciseIds:
  - ex-fm01-v2-aud-watashi
  - ex-fm01-v2-san-use
```

### سؤال `ex-fm01-v2-aud-watashi` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v2-aud-watashi
op: keep
id: ex-fm01-v2-aud-watashi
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
  a: «شما / تو» مخاطب را خطاب می‌کند؛ این واژه اول‌شخص است.
  b: «آن شخص» یعنی あのかた — شخص سوم، نه خودِ گوینده.
production: null
feedback:
  f1Fa: واژهٔ شنیده‌شده دربارهٔ خودِ گوینده است، نه طرف مقابل.
  f2HintFa: ضمیر اول‌شخص ژاپنی را از صدا تشخیص بده.
  f3ExplainFa: わたし = من. وقتی کسی دربارهٔ خودش حرف می‌زند، از わたし استفاده می‌کند.
assessmentRole: practice
referenceBlockId: blk-v2-card-watashi
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): ضمیر اول‌شخص ژاپنی را از صدا تشخیص بده.

### سؤال `ex-fm01-v2-san-use` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-v2-san-use
op: keep
id: ex-fm01-v2-san-use
type: response-select
targetSkill: vocab
targetConcept: voc-san
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: برای خطاب محترمانه به سورا، کدام شکل مناسب است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ソラさん
  - id: b
    label: わたしソラ
  - id: c
    label: ソラじん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: わたし «من» است و قبل از نام نمی‌آید؛ این ترکیب معنی ندارد.
  c: じん برای ملیت است، نه خطاب محترمانه به یک نفر.
production: null
feedback:
  f1Fa: پسند محترمانه بعد از نام طرف مقابل می‌آید.
  f2HintFa: さん را بعد از نام بگذار، نه قبل از آن و نه به‌جای ملیت.
  f3ExplainFa: ソラさん = «سورا» با پسوند محترمانهٔ さん. این پسوند به‌تنهایی جنسیت فرد را مشخص نمی‌کند.
assessmentRole: practice
referenceBlockId: blk-v2-card-san
```
- هدف: `voc-san`
- صوت: —
- Hint (F2): さん را بعد از نام بگذار، نه قبل از آن و نه به‌جای ملیت.

## بلوک 4 · `blk-v2-card-daigaku` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-daigaku
kind: vocab-card
id: blk-v2-card-daigaku
wordId: voc-daigaku
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 5 · `blk-v2-card-sensee` — vocab-card (واژه‌کارت)
```yaml blk:blk-v2-card-sensee
kind: vocab-card
id: blk-v2-card-sensee
wordId: voc-sensee
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 6 · `blk-v2-ret-2` — exercise (تمرین)
```yaml blk:blk-v2-ret-2
kind: exercise
id: blk-v2-ret-2
exerciseIds:
  - ex-fm01-v2-daigaku-meaning
  - ex-fm01-v2-sensee-cloze
  - ex-fm01-v2-sensee-aud
```

### سؤال `ex-fm01-v2-daigaku-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-v2-daigaku-meaning
op: keep
id: ex-fm01-v2-daigaku-meaning
type: cloze
targetSkill: vocab
targetConcept: voc-daigaku
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «استاد دانشگاه»'
promptJa: ___の せんせい
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: だいがく
  - id: b
    label: せんせい
  - id: c
    label: さん
correctOptionId: a
clozeTokens:
  - null
  - の せんせい
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: せんせい شغل است، نه مکان.
  c: さん پسوند خطاب است، نه مکان.
production: null
feedback:
  f1Fa: بخش اول ترکیب، مکان کارِ علی است.
  f2HintFa: واژهٔ اول ترکیب، همان مکان کارِ علی است؛ به دو بخش ترکیب دقت کن.
  f3ExplainFa: だいがく = دانشگاه.
assessmentRole: practice
referenceBlockId: blk-v2-card-daigaku
```
- هدف: `voc-daigaku`
- صوت: —
- Hint (F2): واژهٔ اول ترکیب، همان مکان کارِ علی است؛ به دو بخش ترکیب دقت کن.

### سؤال `ex-fm01-v2-sensee-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-v2-sensee-cloze
op: keep
id: ex-fm01-v2-sensee-cloze
type: cloze
targetSkill: vocab
targetConcept: voc-sensee
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «استاد دانشگاه»'
promptJa: だいがくの___
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: せんせい
  - id: b
    label: だいがく
  - id: c
    label: さん
correctOptionId: a
clozeTokens:
  - だいがくの
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: だいがく «دانشگاه» است؛ تکرارش معنی «استاد» را نمی‌دهد.
  c: さん پسوند خطاب است، نه شغل.
production: null
feedback:
  f1Fa: کلمهٔ دوم ترکیب، شغلِ علی است.
  f2HintFa: شغلِ علی در همین خط — به بخش دوم ترکیب دقت کن.
  f3ExplainFa: だいがくの せんせい = استاد دانشگاه. の این‌جا دو اسم را به هم می‌چسباند.
assessmentRole: practice
referenceBlockId: blk-v2-card-sensee
```
- هدف: `voc-sensee`
- صوت: —
- Hint (F2): شغلِ علی در همین خط — به بخش دوم ترکیب دقت کن.

### سؤال `ex-fm01-v2-sensee-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v2-sensee-aud
op: keep
id: ex-fm01-v2-sensee-aud
type: audio-meaning
targetSkill: vocab
targetConcept: voc-sensee
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-sensee
audioLineRef: null
options:
  - id: a
    label: دانشگاه
  - id: b
    label: پسوند احترام
  - id: c
    label: استاد / معلم
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دانشگاه = だいがく؛ این واژه شغل است.
  b: さん پسوند خطاب است و به‌تنهایی معنی شغل ندارد.
production: null
feedback:
  f1Fa: واژهٔ شنیده‌شده شغل علی است.
  f2HintFa: 'واکهٔ پایانی کشیده است: sensee.'
  f3ExplainFa: せんせい = استاد / معلم.
assessmentRole: practice
referenceBlockId: blk-v2-card-sensee
```
- هدف: `voc-sensee`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واکهٔ پایانی کشیده است: sensee.

## بلوک 7 · `blk-v2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v2-wrap
kind: wrap-up
id: blk-v2-wrap
titleFa: چهار واژه برای معرفی
itemsFa:
  - わたし = من · 〜さん = پسوند محترمانهٔ نام · だいがく = دانشگاه · せんせい = استاد
  - さん بعد از نام طرف مقابل می‌آید؛ برای نام خودت از さん استفاده نمی‌کنیم.
  - «大学の先生» را در این مرحله یک ترکیب آماده با معنی «استاد دانشگاه» بدان؛ の هدف این ایستگاه نیست.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-nationality.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-nationality
  type: vocab
  order: 3
  core: true
  prerequisites:
    - stn-fm01-02-vocab
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
  objectiveCode: country-pattern
  teachesConcepts:
    - country-pattern
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-nihonjin
    - s-fm01-nihonjin
    - w-fm01-chuugokujin
    - s-fm01-chuugokujin
    - w-fm01-iranjin
    - s-fm01-iranjin
titleFa: گفتن ملیت با 〜じん
objectiveFa: سه ملیت آموزش‌داده‌شده را تشخیص بده و الگوی «نام کشور + じん» را بفهم.
knowledge:
  taughtHere:
    - country-pattern
    - voc-chuugokujin
    - voc-iranjin
    - voc-nihonjin
  cumulativeBeforeCount: 293
  cumulativeCount: 291
---

# ایستگاه ۳ — گفتن ملیت با 〜じん

- نوع: `vocab` · هسته: بله · زمان: ~۴′
- هدف: سه ملیت آموزش‌داده‌شده را تشخیص بده و الگوی «نام کشور + じん» را بفهم.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `country-pattern` · `voc-chuugokujin` · `voc-iranjin` · `voc-nihonjin`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-nat-scene` — scene (کارت صحنه)
```yaml blk:blk-nat-scene
kind: scene
id: blk-nat-scene
titleFa: سه nationality، یک الگو
bodyFa: این سه واژه را جداگانه ببین. به بخش مشترکشان دقت کن؛ بعد خودت قانونش را کشف می‌کنی.
```

## بلوک 2 · `blk-nat-card-nihonjin` — vocab-card (واژه‌کارت)
```yaml blk:blk-nat-card-nihonjin
kind: vocab-card
id: blk-nat-card-nihonjin
wordId: voc-nihonjin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 3 · `blk-nat-card-chuugokujin` — vocab-card (واژه‌کارت)
```yaml blk:blk-nat-card-chuugokujin
kind: vocab-card
id: blk-nat-card-chuugokujin
wordId: voc-chuugokujin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-nat-card-iranjin` — vocab-card (واژه‌کارت)
```yaml blk:blk-nat-card-iranjin
kind: vocab-card
id: blk-nat-card-iranjin
wordId: voc-iranjin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 5 · `blk-nat-drill-1` — exercise (تمرین)
```yaml blk:blk-nat-drill-1
kind: exercise
id: blk-nat-drill-1
exerciseIds:
  - ex-fm01-nat-aud-nihonjin
  - ex-fm01-nat-aud-chuugokujin
  - ex-fm01-nat-cloze
```

### سؤال `ex-fm01-nat-aud-nihonjin` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-nat-aud-nihonjin
op: keep
id: ex-fm01-nat-aud-nihonjin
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
    label: ایرانی
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん؛ آغاز واژهٔ شنیده‌شده «نی» بود، نه «چی».
  c: ایرانی = イランじん؛ این واژه با «ایران» آغاز نمی‌شود.
production: null
feedback:
  f1Fa: 'به آغاز واژه دقت کن: نی‌هون‌جین.'
  f2HintFa: کشور اول، ژاپن است.
  f3ExplainFa: にほんじん = ژاپنی (اهل ژاپن).
assessmentRole: practice
referenceBlockId: blk-nat-card-nihonjin
```
- هدف: `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): کشور اول، ژاپن است.

### سؤال `ex-fm01-nat-aud-chuugokujin` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-nat-aud-chuugokujin
op: keep
id: ex-fm01-nat-aud-chuugokujin
type: audio-meaning
targetSkill: vocab
targetConcept: voc-chuugokujin
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — کدام ملیت را شنیدی؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: چینی
  - id: b
    label: ژاپنی
  - id: c
    label: ایرانی
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ژاپنی = にほんじん؛ آغاز و میانهٔ واژه با این یکی نیست.
  c: ایرانی = イランじん؛ این واژه با «ایران» آغاز نمی‌شود.
production: null
feedback:
  f1Fa: به کشیدگی واکهٔ «او» در میانه دقت کن.
  f2HintFa: 'کشور، چین است: chuugoku.'
  f3ExplainFa: ちゅうごくじん = چینی (اهل چین).
assessmentRole: practice
referenceBlockId: blk-nat-card-chuugokujin
```
- هدف: `voc-chuugokujin`
- صوت: صوت مستقل واژه (voc-chuugokujin)
- Hint (F2): کشور، چین است: chuugoku.

### سؤال `ex-fm01-nat-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-nat-cloze
op: keep
id: ex-fm01-nat-cloze
type: cloze
targetSkill: grammar
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 1
promptFa: 'جای خالی را پر کن: «ایرانی»'
promptJa: イラン___
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さん
  - id: b
    label: です
  - id: c
    label: じん
correctOptionId: c
clozeTokens:
  - イラン
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: さん پسوند خطاب به شخص است، نه بخش تشکیل‌دهندهٔ ملیت.
  b: です پایان‌بندی جمله است، نه بخش واژهٔ ملیت.
production: null
feedback:
  f1Fa: بخش دوم این واژهٔ ملیت، همان بخش مشترک ملیت‌های دیگر است.
  f2HintFa: نام کشور + بخشی که معنی «اهلِ» می‌دهد.
  f3ExplainFa: 'イランじん = ایرانی. الگو: نام کشور + じん.'
assessmentRole: practice
referenceBlockId: blk-nat-rule
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): نام کشور + بخشی که معنی «اهلِ» می‌دهد.

## بلوک 6 · `blk-nat-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-nat-rule
kind: rule-step
id: blk-nat-rule
role: explain
titleFa: قانون کوتاه
bodyFa: در این واژه‌ها، じん بعد از نام کشور می‌آید و معنی «اهل آن کشور / دارای ملیت آن کشور» می‌دهد.
miniTable:
  headers:
    - نام کشور
    - +
    - じん
    - =
  rows:
    - - にほん
      - +
      - じん
      - にほんじん
    - - ちゅうごく
      - +
      - じん
      - ちゅうごくじん
    - - イラン
      - +
      - じん
      - イランじん
  dir: rtl
```

## بلوک 7 · `blk-nat-drill-2` — exercise (تمرین)
```yaml blk:blk-nat-drill-2
kind: exercise
id: blk-nat-drill-2
exerciseIds:
  - ex-fm01-nat-meaning-iranjin
  - ex-fm01-nat-pattern
```

### سؤال `ex-fm01-nat-meaning-iranjin` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-nat-meaning-iranjin
op: keep
id: ex-fm01-nat-meaning-iranjin
type: cloze
targetSkill: vocab
targetConcept: voc-iranjin
assessesConcepts: null
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «ایرانی»'
promptJa: ___じん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: イラン
  - id: b
    label: にほん
  - id: c
    label: ちゅうごく
correctOptionId: a
clozeTokens:
  - null
  - じん
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: にほん = ژاپن؛ این واژه ایرانی است.
  c: ちゅうごく = چین؛ این واژه ایرانی است.
production: null
feedback:
  f1Fa: نام کشور ایران است.
  f2HintFa: نام کشور + じん = ملیت.
  f3ExplainFa: イランじん = ایرانی.
assessmentRole: practice
referenceBlockId: blk-nat-card-iranjin
```
- هدف: `voc-iranjin`
- صوت: —
- Hint (F2): نام کشور + じん = ملیت.

### سؤال `ex-fm01-nat-pattern` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-nat-pattern
op: keep
id: ex-fm01-nat-pattern
type: response-select
targetSkill: grammar
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 1
promptFa: اگر نام یک کشور را بدانی، برای گفتن ملیت چه چیزی به آن می‌افزاییم؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん برای خطاب محترمانه به افراد است.
  c: です پایان‌بندی جمله است، نه بخش ساختنِ ملیت.
production: null
feedback:
  f1Fa: به سه ملیتی که دیدی نگاه کن؛ بخش مشترکشان چیست؟
  f2HintFa: بخش مشترک همهٔ این واژه‌ها چیست؟
  f3ExplainFa: 'الگو: نام کشور + じん = ملیت.'
assessmentRole: practice
referenceBlockId: blk-nat-rule
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): بخش مشترک همهٔ این واژه‌ها چیست؟

## بلوک 8 · `blk-nat-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-nat-wrap
kind: wrap-up
id: blk-nat-wrap
titleFa: الگوی ملیت
itemsFa:
  - نام کشور + じん = ملیت. این الگو را در طول فصل برای کشورهای دیگر هم استفاده می‌کنی.
  - 「ملیت» را با «خاستگاه» قاطی نکن؛ خاستگاه را بعداً با 〜から きました یاد می‌گیری.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-03-grammar-desu.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-03-grammar-desu
  type: grammar
  order: 4
  core: true
  prerequisites:
    - stn-fm01-nationality
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l6
    - s-first-meeting-01-l8
  objectiveCode: gr-desu-identity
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
titleFa: جملهٔ خبری — AはBです
objectiveFa: یک جملهٔ سادهٔ خبری برای معرفی هویت بساز.
knowledge:
  taughtHere:
    - gr-desu-identity
  cumulativeBeforeCount: 297
  cumulativeCount: 288
---

# ایستگاه ۴ — جملهٔ خبری — AはBです

- نوع: `grammar` · هسته: بله · زمان: ~۵′
- هدف: یک جملهٔ سادهٔ خبری برای معرفی هویت بساز.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l6` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `gr-desu-identity`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g4-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g4-dialogue
kind: dialogue-player
id: blk-g4-dialogue
focusLineRefs:
  - s-first-meeting-01-l3
  - s-first-meeting-01-l6
  - s-first-meeting-01-l8
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g4-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g4-rule
kind: rule-card
id: blk-g4-rule
patternJa: A は B です
titleFa: دربارهٔ A، اطلاعات B را می‌دهم
bodyFa: は موضوع جمله را مشخص می‌کند و です جمله را مؤدبانه و خبری می‌کند. در این نقش، は «وا» خوانده می‌شود.
structureTable:
  headers:
    - A (موضوع)
    - は
    - B (هویت)
    - です
  rows:
    - - わたし
      - は
      - イランじん
      - です
  dir: ltr
```

جدول ساختار (dir=ltr):

| A (موضوع) | は | B (هویت) | です |
| --- | --- | --- | --- |
| わたし | は | イランじん | です |


## بلوک 3 · `blk-g4-structured` — structured-input (ورودی ساختاریافته)
```yaml blk:blk-g4-structured
kind: structured-input
id: blk-g4-structured
questionFa: در جملهٔ «わたしは イランじんです» کدام بخش موضوع جمله را مشخص می‌کند؟
lineRef: s-first-meeting-01-l3
options:
  - id: a
    label: わたし
  - id: b
    label: は
  - id: c
    label: です
correctOptionId: b
explainFa: は موضوع جمله را مشخص می‌کند و در این نقش «وا» خوانده می‌شود.
assessesConcepts:
  - gr-desu-identity
```

## بلوک 4 · `blk-g4-drill` — exercise (تمرین)
```yaml blk:blk-g4-drill
kind: exercise
id: blk-g4-drill
exerciseIds:
  - ex-fm01-g4-order
  - ex-fm01-g4-cloze-ha
  - ex-fm01-g4-cloze-desu
  - ex-fm01-g4-meaning
  - ex-fm01-g4-ha-role
  - ex-fm01-g4-prod
```

### سؤال `ex-fm01-g4-order` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-g4-order
op: keep
id: ex-fm01-g4-order
type: word-order
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: قطعات را برای ساختن «من ایرانی‌ام» مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: g1
    ja: わたしは
  - id: g2
    ja: イランじん
  - id: g3
    ja: です
correctOrder:
  - g1
  - g2
  - g3
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول موضوع، بعد اطلاعات، آخر پایان‌بندی مؤدبانه.
  f2HintFa: موضوع اول می‌آید؛ پایان‌بندی مؤدبانه همیشه آخر است.
  f3ExplainFa: わたしは イランじんです = من ایرانی‌ام (AはBです).
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): موضوع اول می‌آید؛ پایان‌بندی مؤدبانه همیشه آخر است.

### سؤال `ex-fm01-g4-cloze-ha` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g4-cloze-ha
op: keep
id: ex-fm01-g4-cloze-ha
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «من ایرانی‌ام»'
promptJa: わたし___イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - わたし
  - null
  - イランじんです。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند نام است و بعد از わたし نمی‌آید.
  c: です پایان جمله است، نه نشانهٔ موضوع.
production: null
feedback:
  f1Fa: بعد از わたし، نشانه‌ای می‌آید که موضوع جمله را مشخص می‌کند.
  f2HintFa: همان نشانه‌ای که «وا» خوانده می‌شود.
  f3ExplainFa: わたしは = «دربارهٔ من…». は موضوع جمله را مشخص می‌کند و در این نقش «وا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): همان نشانه‌ای که «وا» خوانده می‌شود.

### سؤال `ex-fm01-g4-cloze-desu` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g4-cloze-desu
op: keep
id: ex-fm01-g4-cloze-desu
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: 'جای خالی را پر کن: «علی استاد است»'
promptJa: アリさんは せんせい___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: です
  - id: c
    label: じん
correctOptionId: b
clozeTokens:
  - アリさんは せんせい
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: は بعد از موضوع می‌آید، نه در پایان جمله.
  c: じん بخش واژهٔ ملیت است، نه پایان جمله.
production: null
feedback:
  f1Fa: جمله خبری و مؤدبانه است؛ به پایان‌بندی نیاز دارد.
  f2HintFa: همان بخشی که در جملهٔ خبری قبلی هم آخر آمد؛ به پایان جمله دقت کن.
  f3ExplainFa: アリさんは せんせいです = علی استاد است.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): همان بخشی که در جملهٔ خبری قبلی هم آخر آمد؛ به پایان جمله دقت کن.

### سؤال `ex-fm01-g4-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g4-meaning
op: keep
id: ex-fm01-g4-meaning
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: 'جای خالی را پر کن: «سورا چینی است»'
promptJa: ソラさんは ちゅうごくじん___。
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
  - ソラさんは ちゅうごくじん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ですか سؤال می‌سازد؛ این جمله خبری است.
  c: ですね تأیید می‌سازد، نه خبر.
production: null
feedback:
  f1Fa: جمله خبری است، نه سؤال و نه تأیید.
  f2HintFa: همان پایان‌بندی سادهٔ الگو.
  f3ExplainFa: ソラさんは ちゅうごくじんです = سورا چینی است.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): همان پایان‌بندی سادهٔ الگو.

### سؤال `ex-fm01-g4-ha-role` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-g4-ha-role
op: keep
id: ex-fm01-g4-ha-role
type: response-select
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: は در این جمله چه کار می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: موضوع جمله را مشخص می‌کند
  - id: b
    label: جمله را سؤال می‌کند
  - id: c
    label: جمله را منفی می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سؤال با ですか ساخته می‌شود، نه با は.
  c: منفی با では ありません ساخته می‌شود، نه با は.
production: null
feedback:
  f1Fa: به جایگاه は بعد از わたし نگاه کن.
  f2HintFa: は می‌گوید جمله دربارهٔ چه کسی است.
  f3ExplainFa: は موضوع جمله را مشخص می‌کند و در این نقش «وا» خوانده می‌شود. سؤال با か و منفی با では ありません ساخته می‌شود.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): は می‌گوید جمله دربارهٔ چه کسی است.

### سؤال `ex-fm01-g4-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g4-prod
op: keep
id: ex-fm01-g4-prod
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l6
difficulty: 2
promptFa: جملهٔ «سورا چینی است» را با قطعات بساز.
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
  - id: s1
    ja: ソラさんは
  - id: s2
    ja: ちゅうごくじん
  - id: s3
    ja: です
acceptedChipOrder:
  - s1
  - s2
  - s3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'ترتیب: نام و پسوند محترمانه، بعد نشانهٔ موضوع، بعد ملیت، آخر پایان‌بندی.'
  f2HintFa: نام و پسوند محترمانه اول می‌آید؛ پایان‌بندی آخر.
  f3ExplainFa: ソラさんは ちゅうごくじんです = سورا چینی است.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): نام و پسوند محترمانه اول می‌آید؛ پایان‌بندی آخر.

## بلوک 5 · `blk-g4-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g4-wrap
kind: wrap-up
id: blk-g4-wrap
titleFa: یک الگو، بی‌نهایت جمله
itemsFa:
  - A は B です = «A هست B». نام و اطلاعات را عوض کن، ساختار ثابت می‌ماند.
  - は در نقش نشانهٔ موضوع «وا» خوانده می‌شود.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-04-structure.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-04-structure
  type: structure
  order: 5
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l6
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
titleFa: چه وقت می‌توان موضوع را نگفت؟
objectiveFa: بفهم حذف موضوع ممکن است، اما اجباری نیست.
knowledge:
  taughtHere:
    - sov-bridge-persian
  cumulativeBeforeCount: 298
  cumulativeCount: 288
---

# ایستگاه ۵ — چه وقت می‌توان موضوع را نگفت؟

- نوع: `structure` · هسته: بله · زمان: ~۳′
- هدف: بفهم حذف موضوع ممکن است، اما اجباری نیست.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l6`
- در این ایستگاه تدریس می‌شود: `sov-bridge-persian`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-st5-scene` — scene (کارت صحنه)
```yaml blk:blk-st5-scene
kind: scene
id: blk-st5-scene
titleFa: دو جمله، یک معنی
bodyFa: اگر از موقعیت معلوم باشد که گوینده دربارهٔ خودش حرف می‌زند، هر دو جمله می‌توانند «من ایرانی‌ام» را برسانند.
```

## بلوک 2 · `blk-st5-rule` — rule-card (کارت قاعده)
```yaml blk:blk-st5-rule
kind: rule-card
id: blk-st5-rule
patternJa: A は B です
titleFa: حذف موضوع، انتخاب است
bodyFa: وقتی از موقعیت معلوم است دربارهٔ چه کسی حرف می‌زنی، لازم نیست موضوع را تکرار کنی. اگر برای وضوح لازم است، آن را بگو. حذف موضوع ممکن است، اما همیشگی و اجباری نیست.
structureTable:
  headers:
    - جمله
    - معنی
  rows:
    - - わたしは イランじんです
      - من ایرانی‌ام
    - - イランじんです
      - ایرانی‌ام (موضوع حذف شده)
```

جدول ساختار (dir=rtl):

| جمله | معنی |
| --- | --- |
| わたしは イランじんです | من ایرانی‌ام |
| イランじんです | ایرانی‌ام (موضوع حذف شده) |


## بلوک 3 · `blk-st5-drill-1` — exercise (تمرین)
```yaml blk:blk-st5-drill-1
kind: exercise
id: blk-st5-drill-1
exerciseIds:
  - ex-fm01-st5-omit-cloze
  - ex-fm01-st5-produce
```

### سؤال `ex-fm01-st5-omit-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-st5-omit-cloze
op: keep
id: ex-fm01-st5-omit-cloze
type: cloze
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: اگر در جملهٔ قبل گفته‌ای «من ایرانی‌ام»، در جملهٔ بعدی لازم نیست ___ را تکرار کنی.
promptJa: （わたしは）イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さん
  - id: b
    label: わたしは
  - id: c
    label: じん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: さん پسوند نام دیگران است، نه موضوع جمله.
  c: じん بخش واژهٔ ملیت است و حذف نمی‌شود.
production: null
feedback:
  f1Fa: موضوع جمله همان «من» است و از بافت معلوم است.
  f2HintFa: واژه‌ای که موضوع را می‌سازد، همین است.
  f3ExplainFa: در بافت روشن، わたしは می‌تواند حذف شود؛ حذف موضوع ممکن است، اما اجباری نیست.
assessmentRole: practice
referenceBlockId: blk-st5-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): واژه‌ای که موضوع را می‌سازد، همین است.

### سؤال `ex-fm01-st5-produce` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-st5-produce
op: keep
id: ex-fm01-st5-produce
type: produce-template
targetSkill: production
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: جملهٔ «من ایرانی‌ام» را با قطعات بساز؛ این‌بار موضوع را هم بگو.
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
  - id: t1
    ja: わたしは
  - id: t2
    ja: イランじん
  - id: t3
    ja: です
acceptedChipOrder:
  - t1
  - t2
  - t3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع، اطلاعات، پایان‌بندی.
  f2HintFa: سه بخش را به ترتیب بچین.
  f3ExplainFa: わたしは イランじんです — گفتن موضوع همیشه درست است؛ حذف فقط یک انتخاب در بافت روشن است.
assessmentRole: practice
referenceBlockId: blk-st5-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین.

## بلوک 4 · `blk-st5-drill-2` — exercise (تمرین)
```yaml blk:blk-st5-drill-2
kind: exercise
id: blk-st5-drill-2
exerciseIds:
  - ex-fm01-st5-which-omitted
  - ex-fm01-st5-order
```

### سؤال `ex-fm01-st5-which-omitted` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-st5-which-omitted
op: keep
id: ex-fm01-st5-which-omitted
type: response-select
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: کدام جمله موضوع را حذف کرده است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: イランじんです。
  - id: b
    label: わたしは イランじんです。
  - id: c
    label: ソラさんは ちゅうごくじんです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: この جمله わたしは دارد؛ موضوع حذف نشده.
  c: この جمله ソラさんは دارد؛ موضوع حذف نشده.
production: null
feedback:
  f1Fa: 'به آغاز جمله‌ها نگاه کن: کدام جمله わたしは ندارد؟'
  f2HintFa: در یکی از جمله‌ها خبری از わたし یا わたしは نیست.
  f3ExplainFa: イランじんです موضوع را حذف کرده؛ دو جملهٔ دیگر موضوع را صریح گفته‌اند.
assessmentRole: practice
referenceBlockId: blk-st5-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): در یکی از جمله‌ها خبری از わたし یا わたしは نیست.

### سؤال `ex-fm01-st5-order` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-st5-order
op: keep
id: ex-fm01-st5-order
type: word-order
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: قطعات «یامادا ژاپنی است» را به ترتیب ژاپنی مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: o1
    ja: やまだは
  - id: o2
    ja: にほんじん
  - id: o3
    ja: です
correctOrder:
  - o1
  - o2
  - o3
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع اول، پایان‌بندی آخر.
  f2HintFa: همان ترتیب سادهٔ خبری را بچین.
  f3ExplainFa: やまだは にほんじんです = یامادا ژاپنی است.
assessmentRole: practice
referenceBlockId: blk-st5-rule
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): همان ترتیب سادهٔ خبری را بچین.

## بلوک 5 · `blk-st5-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-st5-wrap
kind: wrap-up
id: blk-st5-wrap
titleFa: حذف، انتخاب است نه قانون
itemsFa:
  - در بافت روشن می‌توان わたしは را نگفتی؛ اما گفتن آن همیشه درست است.
  - ژاپنی همیشه ضمیر را حذف نمی‌کند و گفتن わたしは اشتباه نیست.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-06-expression.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-06-expression
  type: expression
  order: 6
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
  lineRefs:
    - s-first-meeting-01-l1
    - s-first-meeting-01-l3
  objectiveCode: introduction-etiquette
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - chrk-fm01-konnichiwa
    - chrk-fm01-hajimemashite
    - chrk-fm01-yoroshiku
titleFa: شروع و پایان آشنایی
objectiveFa: دو فرمول مهم اولین دیدار را در موقعیت مناسب به‌کار ببر.
knowledge:
  taughtHere:
    - chrk-hajimemashite
    - chrk-konnichiwa
    - chrk-yoroshiku
    - introduction-etiquette
  cumulativeBeforeCount: 299
  cumulativeCount: 291
---

# ایستگاه ۶ — شروع و پایان آشنایی

- نوع: `expression` · هسته: بله · زمان: ~۴′
- هدف: دو فرمول مهم اولین دیدار را در موقعیت مناسب به‌کار ببر.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu`
- خطوط مکالمه: `s-first-meeting-01-l1` · `s-first-meeting-01-l3`
- در این ایستگاه تدریس می‌شود: `chrk-hajimemashite` · `chrk-konnichiwa` · `chrk-yoroshiku` · `introduction-etiquette`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e6-card-konnichiwa` — expression-card (کارت عبارت)
```yaml blk:blk-e6-card-konnichiwa
kind: expression-card
id: blk-e6-card-konnichiwa
expressionId: chrk-konnichiwa
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e6-card-hajimemashite` — expression-card (کارت عبارت)
```yaml blk:blk-e6-card-hajimemashite
kind: expression-card
id: blk-e6-card-hajimemashite
expressionId: chrk-hajimemashite
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 3 · `blk-e6-ret-1` — exercise (تمرین)
```yaml blk:blk-e6-ret-1
kind: exercise
id: blk-e6-ret-1
exerciseIds:
  - ex-fm01-e6-konnichiwa
  - ex-fm01-e6-meaning-hajime
  - ex-fm01-e6-resp-hajime
```

### سؤال `ex-fm01-e6-konnichiwa` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e6-konnichiwa
op: keep
id: ex-fm01-e6-konnichiwa
type: response-select
targetSkill: expression
targetConcept: chrk-konnichiwa
assessesConcepts: null
lineRef: s-first-meeting-01-l1
difficulty: 1
promptFa: ظهر در کافه به یامادا سلام می‌کنی — کدام عبارت مناسب است؟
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
    label: こんにちは
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はじめまし فقط برای اولین دیدار است؛ این‌جا معرفی اول نیست.
  b: よろしく おねがいします پایان معرفی است، نه سلام.
production: null
feedback:
  f1Fa: سلام روزمره، نه آغاز آشنایی.
  f2HintFa: برای سلام کردن به کسی که می‌شناسی یا می‌بینی.
  f3ExplainFa: こんにちは = سلام (احوال‌پرسی روزانه).
assessmentRole: practice
referenceBlockId: blk-e6-card-konnichiwa
```
- هدف: `chrk-konnichiwa`
- صوت: —
- Hint (F2): برای سلام کردن به کسی که می‌شناسی یا می‌بینی.

### سؤال `ex-fm01-e6-meaning-hajime` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e6-meaning-hajime
op: keep
id: ex-fm01-e6-meaning-hajime
type: cloze
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «از آشنایی‌تان خوشحالم؛ علی هستم»'
promptJa: ___、アリです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はじめまして
  - id: b
    label: こんにちは
  - id: c
    label: よろしく
correctOptionId: a
clozeTokens:
  - null
  - 、アリです。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: こんにちは سلام روزمره است، نه آغازگر آشنایی.
  c: よろしく بخشی از فرمول پایان معرفی است.
production: null
feedback:
  f1Fa: این عبارت در آغاز آشنایی می‌آید.
  f2HintFa: نه سلام روزمره و نه پایان معرفی.
  f3ExplainFa: はじめまして = «از آشنایی‌تان خوشحالم» — آغازگر اولین دیدار.
assessmentRole: practice
referenceBlockId: blk-e6-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): نه سلام روزمره و نه پایان معرفی.

### سؤال `ex-fm01-e6-resp-hajime` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e6-resp-hajime
op: keep
id: ex-fm01-e6-resp-hajime
type: response-select
targetSkill: expression
targetConcept: chrk-hajimemashite
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: برای اولین بار کسی را می‌بینی و معرفی می‌شوی — با چه عبارتی شروع می‌کنی؟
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
    label: こんにちは
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: よろしく おねがいします در پایان معرفی می‌آید، نه آغاز آن.
  c: こんにちは سلام روزمره است، نه عبارت آغاز آشنایی.
production: null
feedback:
  f1Fa: این عبارت مخصوص اولین دیدار است.
  f2HintFa: در آغاز معرفی، نه در پایان آن.
  f3ExplainFa: はじめまして در اولین دیدار گفته می‌شود؛ معنی اجتماعی‌اش «از آشنایی‌تان خوشحالم» است.
assessmentRole: practice
referenceBlockId: blk-e6-card-hajimemashite
```
- هدف: `chrk-hajimemashite`
- صوت: —
- Hint (F2): در آغاز معرفی، نه در پایان آن.

## بلوک 4 · `blk-e6-card-yoroshiku` — expression-card (کارت عبارت)
```yaml blk:blk-e6-card-yoroshiku
kind: expression-card
id: blk-e6-card-yoroshiku
expressionId: chrk-yoroshiku
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 5 · `blk-e6-ret-2` — exercise (تمرین)
```yaml blk:blk-e6-ret-2
kind: exercise
id: blk-e6-ret-2
exerciseIds:
  - ex-fm01-e6-cloze-yoroshiku
  - ex-fm01-e6-resp-yoroshiku
```

### سؤال `ex-fm01-e6-cloze-yoroshiku` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e6-cloze-yoroshiku
op: keep
id: ex-fm01-e6-cloze-yoroshiku
type: cloze
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «از آشنایی‌تان خوشحالم؛ ___»'
promptJa: はじめまして。___ おねがいします。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: よろしく
  - id: b
    label: こんにちは
  - id: c
    label: わたし
correctOptionId: a
clozeTokens:
  - はじめまして。
  - null
  - ' おねがいします。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: こんにちは سلام است؛ در این فرمول نمی‌آید.
  c: わたし «من» است و با おねがいします این ترکیب را نمی‌سازد.
production: null
feedback:
  f1Fa: بخش اول فرمول پایان معرفی را انتخاب کن.
  f2HintFa: دو واژهٔ فرمول با هم می‌آیند.
  f3ExplainFa: よろしく おねがいします = فرمول مؤدبانهٔ پایان معرفی.
assessmentRole: practice
referenceBlockId: blk-e6-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): دو واژهٔ فرمول با هم می‌آیند.

### سؤال `ex-fm01-e6-resp-yoroshiku` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-e6-resp-yoroshiku
op: keep
id: ex-fm01-e6-resp-yoroshiku
type: response-select
targetSkill: expression
targetConcept: chrk-yoroshiku
assessesConcepts: null
lineRef: null
difficulty: 1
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
    label: こんにちは
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: はじめましい برای آغاز دیدار است، نه پایان معرفی.
  c: こんにちは سلام است، نه فرمول پایان معرفی.
production: null
feedback:
  f1Fa: عبارت پایانیِ آشنایی را انتخاب کن.
  f2HintFa: این عبارت یک فرمول مؤدبانه برای شروع رابطهٔ خوب است.
  f3ExplainFa: よろしく おねがいします در پایان معرفی اولیه می‌آید؛ ترجمهٔ کلمه‌به‌کلمهٔ ثابتی در فارسی ندارد.
assessmentRole: practice
referenceBlockId: blk-e6-card-yoroshiku
```
- هدف: `chrk-yoroshiku`
- صوت: —
- Hint (F2): این عبارت یک فرمول مؤدبانه برای شروع رابطهٔ خوب است.

## بلوک 6 · `blk-e6-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e6-wrap
kind: wrap-up
id: blk-e6-wrap
titleFa: آغاز و پایان آشنایی
itemsFa:
  - はじめまして = آغاز آشنایی در اولین دیدار.
  - よろしく おねがいします = فرمول مؤدبانهٔ پایان معرفی؛ ترجمهٔ کلمه‌به‌کلمهٔ ثابتی ندارد.
  - こんにちは = سلام روزمره، نه فرمول آغاز یا پایان آشنایی.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-05-grammar-qa.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-05-grammar-qa
  type: grammar
  order: 7
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
    - stn-fm01-06-expression
  lineRefs:
    - s-first-meeting-01-l7
  objectiveCode: desu-question
  teachesConcepts:
    - desu-question
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-desu-qa
    - chrk-fm01-hai
titleFa: سؤال بله/خیر با ですか
objectiveFa: یک جملهٔ خبری ساده را به سؤال بله/خیر تبدیل کن.
knowledge:
  taughtHere:
    - chrk-hai
    - desu-question
    - gr-desu-qa
  cumulativeBeforeCount: 303
  cumulativeCount: 290
---

# ایستگاه ۷ — سؤال بله/خیر با ですか

- نوع: `grammar` · هسته: بله · زمان: ~۴′
- هدف: یک جملهٔ خبری ساده را به سؤال بله/خیر تبدیل کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu` · `stn-fm01-06-expression`
- خطوط مکالمه: `s-first-meeting-01-l7`
- در این ایستگاه تدریس می‌شود: `chrk-hai` · `desu-question` · `gr-desu-qa`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g7-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g7-dialogue
kind: dialogue-player
id: blk-g7-dialogue
focusLineRefs:
  - s-first-meeting-01-l7
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g7-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g7-rule
kind: rule-card
id: blk-g7-rule
patternJa: A は B ですか
titleFa: از خبر به سؤال
bodyFa: برای ساختن سؤال مؤدبانه در این الگو، か را بعد از です می‌آوریم. ساختار جمله و بافت، معیار تشخیص سؤال است؛ فقط به آهنگ صدا تکیه نکن.
structureTable:
  headers:
    - خبر
    - بعد
    - سؤال
  rows:
    - - ちゅうごくじんです
      - + か
      - ちゅうごくじんですか
  dir: rtl
```

جدول ساختار (dir=rtl):

| خبر | بعد | سؤال |
| --- | --- | --- |
| ちゅうごくじんです | + か | ちゅうごくじんですか |


## بلوک 3 · `blk-g7-drill` — exercise (تمرین)
```yaml blk:blk-g7-drill
kind: exercise
id: blk-g7-drill
exerciseIds:
  - ex-fm01-g7-cloze
  - ex-fm01-g7-prod
```

### سؤال `ex-fm01-g7-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g7-cloze
op: keep
id: ex-fm01-g7-cloze
type: cloze
targetSkill: grammar
targetConcept: desu-question
assessesConcepts:
  - desu-question
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «چینی است؟»'
promptJa: ちゅうごくじん___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ね
  - id: c
    label: は
correctOptionId: a
clozeTokens:
  - ちゅうごくじん
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ね تأیید می‌سازد، نه سؤال مستقیم.
  c: は نشانهٔ موضوع است، نه پایان‌بندی سؤال.
production: null
feedback:
  f1Fa: برای ساختن سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: همان پایان‌بندی مؤدبانه را قبل از نشانهٔ پرسش بگذار.
  f3ExplainFa: ちゅうごくじんですか = چینی است؟ (AはBですか).
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `desu-question`
- صوت: —
- Hint (F2): همان پایان‌بندی مؤدبانه را قبل از نشانهٔ پرسش بگذار.

### سؤال `ex-fm01-g7-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g7-prod
op: keep
id: ex-fm01-g7-prod
type: produce-template
targetSkill: production
targetConcept: desu-question
assessesConcepts:
  - desu-question
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: جملهٔ «چینی است؟» را با قطعات بساز.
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
    ja: ちゅうごくじん
  - id: q2
    ja: です
  - id: q3
    ja: か
acceptedChipOrder:
  - q1
  - q2
  - q3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: برای سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: 'ترتیب: ملیت، پایان‌بندی، نشانهٔ پرسش.'
  f3ExplainFa: ちゅうごくじんですか = چینی است؟
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `desu-question`
- صوت: —
- Hint (F2): ترتیب: ملیت، پایان‌بندی، نشانهٔ پرسش.

## بلوک 4 · `blk-g7-card-hai` — expression-card (کارت عبارت)
```yaml blk:blk-g7-card-hai
kind: expression-card
id: blk-g7-card-hai
expressionId: chrk-hai
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 5 · `blk-g7-drill-2` — exercise (تمرین)
```yaml blk:blk-g7-drill-2
kind: exercise
id: blk-g7-drill-2
exerciseIds:
  - ex-fm01-g7-meaning
  - ex-fm01-g7-response
  - ex-fm01-g7-hai
```

### سؤال `ex-fm01-g7-meaning` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-g7-meaning
op: keep
id: ex-fm01-g7-meaning
type: meaning-select
targetSkill: grammar
targetConcept: desu-question
assessesConcepts:
  - desu-question
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: この جمله چه می‌گوید؟
promptJa: ソラさんは ちゅうごくじんですか。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: سورا چینی است؟
  - id: b
    label: سورا چینی نیست.
  - id: c
    label: سورا ژاپنی است.
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: منفی با ではありません ساخته می‌شود؛ این جمله سؤال است.
  c: ژاپنی = にほんじん؛ در جمله نیامده.
production: null
feedback:
  f1Fa: به か در پایان جمله دقت کن.
  f2HintFa: جمله سؤال است و دربارهٔ ملیت سورا می‌پرسد.
  f3ExplainFa: ソラさんは ちゅうごくじんですか = سورا چینی است؟
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `desu-question`
- صوت: —
- Hint (F2): جمله سؤال است و دربارهٔ ملیت سورا می‌پرسد.

### سؤال `ex-fm01-g7-response` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g7-response
op: keep
id: ex-fm01-g7-response
type: cloze
targetSkill: grammar
targetConcept: desu-question
assessesConcepts:
  - desu-question
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «سورا چینی است؟»'
promptJa: ソラさんは ちゅうごくじん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですか
  - id: b
    label: ですね
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - ソラさんは ちゅうごくじん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ですね تأیید می‌سازد، نه سؤال.
  c: です جملهٔ خبری است، نه سؤال.
production: null
feedback:
  f1Fa: سؤال مستقیم با نشانهٔ پرسش ساخته می‌شود.
  f2HintFa: جمله‌ای را انتخاب کن که با نشانهٔ پرسش تمام شود.
  f3ExplainFa: ソラさんは ちゅうごくじんですか = سورا چینی است؟
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `desu-question`
- صوت: —
- Hint (F2): جمله‌ای را انتخاب کن که با نشانهٔ پرسش تمام شود.

### سؤال `ex-fm01-g7-hai` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g7-hai
op: keep
id: ex-fm01-g7-hai
type: cloze
targetSkill: expression
targetConcept: chrk-hai
assessesConcepts: null
lineRef: s-first-meeting-01-l6
difficulty: 1
promptFa: 'جای خالی را پر کن: «بله، چینی‌ام»'
promptJa: ___、ちゅうごくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: はい
  - id: b
    label: こんにちは
  - id: c
    label: よろしく
correctOptionId: a
clozeTokens:
  - null
  - 、ちゅうごくじんです。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: こんにちは سلام است، نه پاسخ بله.
  c: よろしく فرمول پایان معرفی است.
production: null
feedback:
  f1Fa: پاسخ کوتاه مثبت به یک سؤال.
  f2HintFa: واژه‌ای که «بله» را می‌رساند.
  f3ExplainFa: はい = بله؛ پاسخ کوتاه مثبت.
assessmentRole: practice
referenceBlockId: blk-g7-card-hai
```
- هدف: `chrk-hai`
- صوت: —
- Hint (F2): واژه‌ای که «بله» را می‌رساند.

## بلوک 6 · `blk-g7-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g7-wrap
kind: wrap-up
id: blk-g7-wrap
titleFa: سؤال با か
itemsFa:
  - ですか سؤال می‌سازد؛ です جملهٔ خبری است.
  - はい = بله؛ پاسخ کوتاه مثبت به یک سؤال.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-desune.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-desune
  type: grammar
  order: 8
  core: true
  prerequisites:
    - stn-fm01-05-grammar-qa
  lineRefs:
    - s-first-meeting-01-l5
  objectiveCode: desune-confirmation
  teachesConcepts:
    - desune-confirmation
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-desune
titleFa: تأیید با ですね
objectiveFa: ですね را از سؤال مستقیم ですか تشخیص بده.
knowledge:
  taughtHere:
    - desune-confirmation
    - gr-desune
  cumulativeBeforeCount: 306
  cumulativeCount: 289
---

# ایستگاه ۸ — تأیید با ですね

- نوع: `grammar` · هسته: بله · زمان: ~۳′
- هدف: ですね را از سؤال مستقیم ですか تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-05-grammar-qa`
- خطوط مکالمه: `s-first-meeting-01-l5`
- در این ایستگاه تدریس می‌شود: `desune-confirmation` · `gr-desune`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g8-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g8-dialogue
kind: dialogue-player
id: blk-g8-dialogue
focusLineRefs:
  - s-first-meeting-01-l5
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g8-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g8-rule
kind: rule-card
id: blk-g8-rule
patternJa: A ですね
titleFa: تأیید چیزی که فهمیده‌ای
bodyFa: ですね وقتی به‌کار می‌رود که چیزی را فهمیده‌ای یا حدس زده‌ای و می‌خواهی آن را با طرف مقابل تأیید کنی. این سؤال مستقیم نیست.
structureTable:
  headers:
    - سؤال مستقیم
    - تأیید
  rows:
    - - ソラさんですか
      - ソラさんですね
  dir: rtl
```

جدول ساختار (dir=rtl):

| سؤال مستقیم | تأیید |
| --- | --- |
| ソラさんですか | ソラさんですね |


## بلوک 3 · `blk-g8-drill` — exercise (تمرین)
```yaml blk:blk-g8-drill
kind: exercise
id: blk-g8-drill
exerciseIds:
  - ex-fm01-g8-cloze
  - ex-fm01-g8-response
  - ex-fm01-g8-meaning
  - ex-fm01-g8-aud
  - ex-fm01-g8-prod
```

### سؤال `ex-fm01-g8-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g8-cloze
op: keep
id: ex-fm01-g8-cloze
type: cloze
targetSkill: grammar
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: 'جای خالی را پر کن: «پس سورا هستید، درست است؟»'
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
  a: ですか سؤال مستقیم می‌سازد، نه تأیید.
  b: です تنها جملهٔ خبری است، بدون نشانهٔ تأیید.
production: null
feedback:
  f1Fa: این جمله تأیید می‌کند، نه سؤال مستقیم.
  f2HintFa: برای تأیید، ね بعد از です می‌آید.
  f3ExplainFa: ソラさんですね = پس سورا هستید، درست است؟
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): برای تأیید، ね بعد از です می‌آید.

### سؤال `ex-fm01-g8-response` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-g8-response
op: keep
id: ex-fm01-g8-response
type: response-select
targetSkill: grammar
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: نام فرد را شنیده‌ای و می‌خواهی آن را تأیید کنی. کدام پایان مناسب است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ソラさんですね。
  - id: b
    label: ソラさんですか。
  - id: c
    label: ソラさんです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ですか سؤال مستقیم است، نه تأیید.
  c: です جملهٔ خبری است و تأیید نمی‌سازد.
production: null
feedback:
  f1Fa: می‌خواهی بگویی «پس … هستید، درست است؟».
  f2HintFa: برای تأیید از ね استفاده کن.
  f3ExplainFa: ソラさんですね = تأیید/بازبینی؛ ですか سؤال مستقیم است.
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): برای تأیید از ね استفاده کن.

### سؤال `ex-fm01-g8-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g8-meaning
op: keep
id: ex-fm01-g8-meaning
type: cloze
targetSkill: grammar
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: 'جای خالی را پر کن: «پس سورا هستید، درست است؟»'
promptJa: ソラさん___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですね
  - id: b
    label: ですか
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - ソラさん
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ですか سؤال مستقیم است، نه تأیید.
  c: です جملهٔ خبری است، بدون نشانهٔ تأیید.
production: null
feedback:
  f1Fa: این جمله تأیید می‌کند، نه سؤال مستقیم.
  f2HintFa: برای تأیید، ね بعد از です می‌آید.
  f3ExplainFa: ソラさんですね = پس سورا هستید، درست است؟
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): برای تأیید، ね بعد از です می‌آید.

### سؤال `ex-fm01-g8-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-g8-aud
op: keep
id: ex-fm01-g8-aud
type: audio-meaning
targetSkill: listening
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 1
promptFa: گوش بده — یامادا با این جمله چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l5
options:
  - id: a
    label: دربارهٔ ملیت سورا سؤال می‌کند
  - id: b
    label: نام سورا را تأیید می‌کند
  - id: c
    label: از سورا معذرت می‌خواهد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: سؤال دربارهٔ ملیت با ちゅうごくじんですか پرسیده می‌شود.
  c: معذرت‌خواهی با すみません است که در این فصل نیست.
production: null
feedback:
  f1Fa: به ですね در جمله دقت کن.
  f2HintFa: یامادا نامی را شنیده و آن را با طرف مقابل بررسی می‌کند.
  f3ExplainFa: ソラさんですね = «پس سورا هستید، درست است؟» — تأیید نام.
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): یامادا نامی را شنیده و آن را با طرف مقابل بررسی می‌کند.

### سؤال `ex-fm01-g8-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g8-prod
op: keep
id: ex-fm01-g8-prod
type: produce-template
targetSkill: production
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: s-first-meeting-01-l5
difficulty: 2
promptFa: جملهٔ تأیید «پس سورا هستید، درست است؟» را با قطعات بساز.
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
  - id: d1
    ja: ソラさん
  - id: d2
    ja: です
  - id: d3
    ja: ね
acceptedChipOrder:
  - d1
  - d2
  - d3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: تأیید با نشانهٔ تأیید بعد از پایان‌بندی ساخته می‌شود.
  f2HintFa: 'ترتیب: نام، پایان‌بندی، نشانهٔ تأیید.'
  f3ExplainFa: ソラさんですね = پس سورا هستید، درست است؟
assessmentRole: practice
referenceBlockId: blk-g8-rule
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): ترتیب: نام، پایان‌بندی، نشانهٔ تأیید.

## بلوک 4 · `blk-g8-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g8-wrap
kind: wrap-up
id: blk-g8-wrap
titleFa: ですね و ですکا
itemsFa:
  - ですね تأیید/بازبینی می‌کند؛ ですか سؤال مستقیم می‌سازد.
  - این دو را با هم قاطی نکن؛ بافت و ساختار مهم‌ترند.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-07-listen.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-07-listen
  type: listen
  order: 9
  core: true
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-nationality
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
  objectiveCode: listen-mora-rhythm
  teachesConcepts:
    - listen-mora-rhythm
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: شنیدن کشش واکه‌ها و ضرب‌آهنگ
objectiveFa: موراهای اصلی چند واژهٔ فصل را با دقت بشنو.
knowledge:
  taughtHere:
    - listen-mora-rhythm
  cumulativeBeforeCount: 308
  cumulativeCount: 288
---

# ایستگاه ۹ — شنیدن کشش واکه‌ها و ضرب‌آهنگ

- نوع: `listen` · هسته: بله · زمان: ~۴′
- هدف: موراهای اصلی چند واژهٔ فصل را با دقت بشنو.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-nationality`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `listen-mora-rhythm`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l9-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-l9-dialogue
kind: dialogue-player
id: blk-l9-dialogue
focusLineRefs:
  - s-first-meeting-01-l5
  - s-first-meeting-01-l8
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-l9-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-l9-rule
kind: rule-step
id: blk-l9-rule
role: explain
titleFa: واحد ریتم
bodyFa: در ژاپنی فقط تعداد حروف را نمی‌شماریم؛ ضرب‌آهنگ واژه هم مهم است. یک مورا تقریباً یک واحد ریتمی در گفتار است.
```

## بلوک 3 · `blk-l9-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-l9-examples
kind: example-set
id: blk-l9-examples
examples:
  - id: l9-ex1
    role: anchor
    ja: ちゅうごく
    reading: ちゅ・う・ご・く
    fa: چین — چهار مورا
  - id: l9-ex2
    role: varied
    ja: せんせい
    reading: せ・ん・せ・い
    fa: استاد — چهار مورا
```

## بلوک 4 · `blk-l9-drill` — exercise (تمرین)
```yaml blk:blk-l9-drill
kind: exercise
id: blk-l9-drill
exerciseIds:
  - ex-fm01-l9-sensee
  - ex-fm01-l9-meaning
  - ex-fm01-l9-mora
  - ex-fm01-l9-chuugoku
```

### سؤال `ex-fm01-l9-sensee` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l9-sensee
op: keep
id: ex-fm01-l9-sensee
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-sensee
assessesConcepts:
  - listen-mora-rhythm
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
  b: せんせ دو موراست؛ آخرین واکه جا افتاده.
  c: せんせえ کشش را با «اِ» می‌نویسد؛ در این واژه با «ای» نوشته می‌شود.
production: null
feedback:
  f1Fa: آخرین واکه کشیده بود — شنیده‌شده چهار مورا داشت.
  f2HintFa: واکهٔ پایانی این واژه بلند است و با «ای» نوشته می‌شود.
  f3ExplainFa: せんせい = استاد — با واکهٔ پایانی کشیده.
assessmentRole: practice
referenceBlockId: blk-l9-rule
```
- هدف: `voc-sensee` + `listen-mora-rhythm`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واکهٔ پایانی این واژه بلند است و با «ای» نوشته می‌شود.

### سؤال `ex-fm01-l9-meaning` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-l9-meaning
op: keep
id: ex-fm01-l9-meaning
type: audio-meaning
targetSkill: vocab
targetConcept: voc-sensee
assessesConcepts:
  - listen-mora-rhythm
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-sensee
audioLineRef: null
options:
  - id: a
    label: دانشگاه
  - id: b
    label: استاد / معلم
  - id: c
    label: پسوند احترام
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دانشگاه = だいがく؛ این واژه شغل است.
  c: さん پسوند خطاب است.
production: null
feedback:
  f1Fa: واژهٔ شنیده‌شده شغل علی است.
  f2HintFa: 'واکهٔ پایانی کشیده است: sensee.'
  f3ExplainFa: せんせい = استاد / معلم.
assessmentRole: practice
referenceBlockId: blk-l9-rule
```
- هدف: `voc-sensee` + `listen-mora-rhythm`
- صوت: صوت مستقل واژه (voc-sensee)
- Hint (F2): واکهٔ پایانی کشیده است: sensee.

### سؤال `ex-fm01-l9-mora` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-l9-mora
op: keep
id: ex-fm01-l9-mora
type: cloze
targetSkill: listening
targetConcept: listen-mora-rhythm
assessesConcepts:
  - listen-mora-rhythm
lineRef: null
difficulty: 2
promptFa: ちゅうごく چند مورا دارد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چهار مورا
  - id: b
    label: سه مورا
  - id: c
    label: پنج مورا
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سه مورا یعنی یکی از اجزا جا افتاده؛ «اوی» دو موراست.
  c: پنج مورا یکی بیشتر از واقعیت است.
production: null
feedback:
  f1Fa: واکهٔ «اوی» دو مورا می‌شمارد.
  f2HintFa: چیو + او + گو + کو.
  f3ExplainFa: ちゅうごく = ちゅ・う・ご・く — چهار مورا.
assessmentRole: practice
referenceBlockId: blk-l9-rule
```
- هدف: `listen-mora-rhythm`
- صوت: —
- Hint (F2): چیو + او + گو + کو.

### سؤال `ex-fm01-l9-chuugoku` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l9-chuugoku
op: keep
id: ex-fm01-l9-chuugoku
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-chuugokujin
assessesConcepts:
  - listen-mora-rhythm
lineRef: s-first-meeting-01-l5
difficulty: 3
promptFa: 'گوش بده: کدام شکل را شنیدی؟'
promptJa: null
promptJaReading: null
audio:
  unit: word-form
  text: ちゅうごく
  wordId: voc-chuugokujin
audioLineRef: null
options:
  - id: a
    label: ちゅうごく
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
  b: ちゅごく واکهٔ کشیدهٔ «او» را جا انداخته — «چیوو» شنیدی.
  c: ちゅうご مورای پایانی «کو» را جا انداخته — شنیده‌شده کامل بود.
production: null
feedback:
  f1Fa: واکهٔ «او» در میانه کشیده بود — «اوی» بلند شنیدی.
  f2HintFa: 'دو مورا در میانه: ちゅ+う — «اوی» بلند.'
  f3ExplainFa: ちゅうごく = chuugoku — طول واکه معنا را عوض می‌کند.
assessmentRole: practice
referenceBlockId: blk-l9-rule
```
- هدف: `voc-chuugokujin` + `listen-mora-rhythm`
- صوت: صوت مستقل فرمِ ちゅうごく (خانوادهٔ voc-chuugokujin)
- Hint (F2): دو مورا در میانه: ちゅ+う — «اوی» بلند.

## بلوک 5 · `blk-l9-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-l9-wrap
kind: wrap-up
id: blk-l9-wrap
titleFa: مورا، نه تعداد حروف
itemsFa:
  - ちゅうごく = ちゅ・う・ご・く — چهار مورا.
  - せんせい = せ・ん・せ・い — چهار مورا؛ واکهٔ پایانی کشیده است.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-08-practice.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-08-practice
  type: practice
  order: 10
  core: true
  prerequisites:
    - stn-fm01-03-grammar-desu
    - stn-fm01-05-grammar-qa
    - stn-fm01-desune
    - stn-fm01-07-listen
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l6
    - s-first-meeting-01-l7
    - s-first-meeting-01-l8
  objectiveCode: self-intro-practice
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین هدایت‌شدهٔ معرفی و سؤال
objectiveFa: واژگان و دو الگوی خبری/پرسشی را در جمله‌های تازه ترکیب کن.
knowledge:
  taughtHere:
    - self-intro-practice
  cumulativeBeforeCount: 309
  cumulativeCount: 288
---

# ایستگاه ۱۰ — تمرین هدایت‌شدهٔ معرفی و سؤال

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: واژگان و دو الگوی خبری/پرسشی را در جمله‌های تازه ترکیب کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu` · `stn-fm01-05-grammar-qa` · `stn-fm01-desune` · `stn-fm01-07-listen`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l6` · `s-first-meeting-01-l7` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `self-intro-practice`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p10-scene` — scene (کارت صحنه)
```yaml blk:blk-p10-scene
kind: scene
id: blk-p10-scene
titleFa: چهار فعالیت کوتاه
bodyFa: این‌جا چیز تازه‌ای آموزش داده نمی‌شود؛ فقط آموخته‌های همین بخش را در جمله‌های تازه به‌کار می‌بری.
```

## بلوک 2 · `blk-p10-c1` — exercise (تمرین)
```yaml blk:blk-p10-c1
kind: exercise
id: blk-p10-c1
exerciseIds:
  - ex-fm01-p10-aud
  - ex-fm01-p10-prod
  - ex-fm01-p10-prod-name
```

### سؤال `ex-fm01-p10-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-p10-aud
op: keep
id: ex-fm01-p10-aud
type: audio-meaning
targetSkill: vocab
targetConcept: voc-watashi
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه بود؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-watashi
audioLineRef: null
options:
  - id: a
    label: من
  - id: b
    label: شما / تو
  - id: c
    label: آن شخص
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «شما / تو» مخاطب است، نه خود گوینده.
  c: 「آن شخص」 شخص سوم است.
production: null
feedback:
  f1Fa: واژهٔ شنیده‌شده دربارهٔ خودِ گوینده است.
  f2HintFa: ضمیر اول‌شخص.
  f3ExplainFa: わたし = من — ضمیر اول‌شخص ژاپنی.
assessmentRole: practice
referenceBlockId: blk-v2-card-watashi
```
- هدف: `voc-watashi`
- صوت: صوت مستقل واژه (voc-watashi)
- Hint (F2): ضمیر اول‌شخص.

### سؤال `ex-fm01-p10-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p10-prod
op: keep
id: ex-fm01-p10-prod
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: جملهٔ «من ایرانی‌ام» را با قطعات بساز.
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
production: null
feedback:
  f1Fa: موضوع + هویت + پایان‌بندی.
  f2HintFa: 'سه بخش را به ترتیب بچین: موضوع، ملیت، پایان‌بندی.'
  f3ExplainFa: わたしは イランじんです = من ایرانی‌ام.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین: موضوع، ملیت، پایان‌بندی.

### سؤال `ex-fm01-p10-prod-name` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p10-prod-name
op: keep
id: ex-fm01-p10-prod-name
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 2
promptFa: جملهٔ «[نام تو] ایرانی است» را با قطعات بساز.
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
    ja: イランじん
  - id: n4
    ja: です
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'ترتیب: نام، نشانهٔ موضوع، ملیت، پایان‌بندی.'
  f2HintFa: نام خودت را در جای خالی بنویس و بقیهٔ قطعات را به ترتیب بچین.
  f3ExplainFa: '[نام]は イランじんです = [نام تو] ایرانی است.'
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): نام خودت را در جای خالی بنویس و بقیهٔ قطعات را به ترتیب بچین.

## بلوک 3 · `blk-p10-c2` — exercise (تمرین)
```yaml blk:blk-p10-c2
kind: exercise
id: blk-p10-c2
exerciseIds:
  - ex-fm01-p10-cloze
  - ex-fm01-p10-response
  - ex-fm01-p10-cloze-topic
```

### سؤال `ex-fm01-p10-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p10-cloze
op: keep
id: ex-fm01-p10-cloze
type: cloze
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «چینی است؟»'
promptJa: ちゅうごくじん___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: ね
  - id: c
    label: は
correctOptionId: a
clozeTokens:
  - ちゅうごくじん
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ね تأیید می‌سازد، نه سؤال.
  c: は نشانهٔ موضوع است، نه پایان‌بندی سؤال.
production: null
feedback:
  f1Fa: برای سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: همان پایان‌بندی مؤدبانه را قبل از نشانهٔ پرسش بگذار.
  f3ExplainFa: ちゅうごくじんですか = چینی است؟
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): همان پایان‌بندی مؤدبانه را قبل از نشانهٔ پرسش بگذار.

### سؤال `ex-fm01-p10-response` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-p10-response
op: keep
id: ex-fm01-p10-response
type: response-select
targetSkill: grammar
targetConcept: gr-desu-qa
assessesConcepts:
  - gr-desu-qa
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: کدام جمله سؤال است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ソラさんは ちゅうごくじんですか。
  - id: b
    label: ソラさんは ちゅうごくじんですね。
  - id: c
    label: ソラさんは ちゅうごくじんです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ね تأیید می‌سازد، نه سؤال.
  c: です جملهٔ خبری است.
production: null
feedback:
  f1Fa: سؤال با ですか ساخته می‌شود.
  f2HintFa: جمله‌ای را انتخاب کن که با か تمام شود.
  f3ExplainFa: ですか سؤال می‌سازد؛ ですね تأیید می‌کند.
assessmentRole: practice
referenceBlockId: blk-g7-rule
```
- هدف: `gr-desu-qa`
- صوت: —
- Hint (F2): جمله‌ای را انتخاب کن که با か تمام شود.

### سؤال `ex-fm01-p10-cloze-topic` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p10-cloze-topic
op: keep
id: ex-fm01-p10-cloze-topic
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «دربارهٔ من، اطلاعاتی می‌دهم»'
promptJa: わたし___ イランじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: です
  - id: c
    label: さん
correctOptionId: a
clozeTokens:
  - わたし
  - null
  - ' イランじんです。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: です پایان جمله است، نه نشانهٔ موضوع.
  c: さん پسوند نام است، نه نشانهٔ موضوع.
production: null
feedback:
  f1Fa: بعد از わたし نشانهٔ موضوع می‌آید.
  f2HintFa: همان نشانه‌ای که «وا» خوانده می‌شود.
  f3ExplainFa: わたしは = دربارهٔ من.
assessmentRole: practice
referenceBlockId: blk-g4-rule
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): همان نشانه‌ای که «وا» خوانده می‌شود.

## بلوک 4 · `blk-p10-c3` — exercise (تمرین)
```yaml blk:blk-p10-c3
kind: exercise
id: blk-p10-c3
exerciseIds:
  - ex-fm01-p10-gist
```

### سؤال `ex-fm01-p10-gist` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-p10-gist
op: keep
id: ex-fm01-p10-gist
type: gist-select
targetSkill: listening
targetConcept: identity-vocab-core
assessesConcepts:
  - identity-vocab-core
lineRef: s-first-meeting-01-l8
difficulty: 1
promptFa: گوش بده — یامادا در این خط چه می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l8
options:
  - id: a
    label: علی را معرفی می‌کند
  - id: b
    label: از ملیت سورا می‌پرسد
  - id: c
    label: به کیم سلام می‌کند
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سؤال دربارهٔ ملیت سورا در جای دیگری است، نه این خط.
  c: کیم بعداً وارد می‌شود؛ این خط دربارهٔ علی است.
production: null
feedback:
  f1Fa: در این خط، نام علی و اطلاعات او مطرح می‌شود.
  f2HintFa: یامادا دربارهٔ یک شخص سوم حرف می‌زند.
  f3ExplainFa: アリさんです。イランじんです。だいがくの せんせいです — علی را معرفی می‌کند.
assessmentRole: practice
referenceBlockId: blk-p10-scene
```
- هدف: `identity-vocab-core`
- صوت: —
- Hint (F2): یامادا دربارهٔ یک شخص سوم حرف می‌زند.

## بلوک 5 · `blk-p10-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p10-wrap
kind: wrap-up
id: blk-p10-wrap
titleFa: آماده‌ای برای معرفی خودت
itemsFa:
  - واژه‌ها و دو الگوی خبری/پرسشی را در جمله‌های تازه به‌کار بردی.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-09-integrate.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-1-first-meeting
station:
  slug: stn-fm01-09-integrate
  type: integrate
  order: 11
  core: true
  prerequisites:
    - stn-fm01-06-expression
    - stn-fm01-08-practice
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l8
  objectiveCode: self-intro-production
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: معرفی خودت در یک موقعیت تازه
objectiveFa: یک معرفی کوتاه و شخصی بساز؛ نه بازسازی متن میکی.
knowledge:
  taughtHere:
    - self-intro-production
  cumulativeBeforeCount: 310
  cumulativeCount: 288
---

# ایستگاه ۱۱ — معرفی خودت در یک موقعیت تازه

- نوع: `integrate` · هسته: بله · زمان: ~۴′
- هدف: یک معرفی کوتاه و شخصی بساز؛ نه بازسازی متن میکی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-06-expression` · `stn-fm01-08-practice`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `self-intro-production`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-i11-scene` — scene (کارت صحنه)
```yaml blk:blk-i11-scene
kind: scene
id: blk-i11-scene
titleFa: موقعیت تازه
bodyFa: در کافه با فردی تازه آشنا شده‌ای. او نامت را می‌پرسد. معرفی کوتاهت را خودت بساز؛ قطعهٔ آماده‌ای برایت نمایش داده نمی‌شود.
```

## بلوک 2 · `blk-i11-greeting` — character-scene (صحنهٔ ارتباطی)
```yaml blk:blk-i11-greeting
kind: character-scene
id: blk-i11-greeting
steps:
  - speaker: chr-sora
    ja: こんにちは。
    reading: こんにちは
    fa: سلام.
  - speaker: user
    ja: こんにちは。
    reading: こんにちは
    fa: سلام.
    userReply:
      kind: choice
      promptFa: برای پاسخ به سلام، کدام عبارت مناسب است؟
      options:
        - id: g1
          label: こんにちは
        - id: g2
          label: はじめまして
        - id: g3
          label: よろしく おねがいします
      correctOptionId: g1
```

گام‌های صحنه:

1. **سورا**: こんにちは。［こんにちは］ — سلام.
2. **user**: こんにちは。［こんにちは］ — سلام.
   - پاسخ کاربر (choice)

## بلوک 3 · `blk-i11-open` — exercise (تمرین)
```yaml blk:blk-i11-open
kind: exercise
id: blk-i11-open
exerciseIds:
  - ex-fm01-i11-open
```

### سؤال `ex-fm01-i11-open` — open-production () · d۲ · practice
```yaml ex:ex-fm01-i11-open
op: keep
id: ex-fm01-i11-open
type: open-production
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - self-intro-production
  - chrk-hajimemashite
  - chrk-yoroshiku
lineRef: null
difficulty: 2
promptFa: خودت را در این موقعیت معرفی کن. اول خودت تلاش کن؛ سپس نمونهٔ پاسخ را ببین.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production:
  scenarioFa: 'در کافه با یک نفر تازه آشنا شده‌ای. او نامت را می‌پرسد. با یک معرفی کوتاه شروع کن: سلام و آغاز آشنایی، نامت، و در صورت تمایل ملیتت. در پایان، از عبارت مؤدبانهٔ مناسبی استفاده کن.'
  modelAnswerJa: はじめまして。アリです。わたしは イランじんです。よろしく おねがいします。
  modelAnswerFa: از آشنایی‌تان خوشحالم؛ علی هستم. ایرانی‌ام. به امید رابطهٔ خوب.
  checklistFa:
    - با はじめまして یا こんにちは شروع کردم.
    - نامم را گفتم.
    - اگر ملیت را گفتم، از الگوی درست 〜じん استفاده کردم.
    - در پایان از よろしく おねがいします استفاده کردم.
  hintFa: 'به سه بخش فکر کن: آغاز آشنایی، نام، پایان مؤدبانه. اگر ملیت را می‌گویی، نام کشور + じん.'
feedback:
  f1Fa: برای شروع، فقط یک جملهٔ کوتاه بنویس؛ لازم نیست کامل باشد.
  f2HintFa: با はじめまして شروع کن، بعد نامت را بگو.
  f3ExplainFa: 'یک شکل قابل‌قبول: はじめまして。アリです。わたしは イランじんです。よろしく おねがいします。'
assessmentRole: practice
referenceBlockId: blk-i11-scene
```
- هدف: `self-intro-production` + `chrk-hajimemashite` · `chrk-yoroshiku`
- صوت: —
- Hint (F2): با はじめまして شروع کن، بعد نامت را بگو.

## بلوک 4 · `blk-i11-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i11-wrap
kind: wrap-up
id: blk-i11-wrap
titleFa: اولین معرفی خودت
itemsFa:
  - اگر فقط با دیدن قطعه‌های آماده می‌توانستی پاسخ بدهی، این مرحله را دوباره با تمرین شخصی تکرار کن.
  - هدف، رساندن پیام و استفاده از ساختارهای آموخته‌شده است، نه بازتولید یک متن.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-10-reconnect.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-10-reconnect
  type: anchor
  order: 12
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
  estMinutes: 2
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: بازگشت به نیمهٔ دوم مکالمه
objectiveFa: تغییر کلی موقعیت در نیمهٔ دوم را متوجه شو.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 311
  cumulativeCount: 287
---

# ایستگاه ۱۲ — بازگشت به نیمهٔ دوم مکالمه

- نوع: `anchor` · هسته: بله · زمان: ~۲′
- هدف: تغییر کلی موقعیت در نیمهٔ دوم را متوجه شو.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-09-integrate`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l11` · `s-first-meeting-01-l12` · `s-first-meeting-01-l13`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-a2-scene` — scene (کارت صحنه)
```yaml blk:blk-a2-scene
kind: scene
id: blk-a2-scene
titleFa: مهمان تازه
bodyFa: مهمان تازه‌ای به جمع اضافه شده. گوش بده ببین گفت‌وگو چگونه ادامه پیدا می‌کند؛ لازم نیست ترتیب جمله‌ها را حفظ کنی.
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
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-a2-check` — exercise (تمرین)
```yaml blk:blk-a2-check
kind: exercise
id: blk-a2-check
exerciseIds:
  - ex-fm01-a2-kim
  - ex-fm01-a2-guess
  - ex-fm01-a2-reject
```

### سؤال `ex-fm01-a2-kim` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-kim
op: keep
id: ex-fm01-a2-kim
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: گوش بده — کیم در این خط چه می‌گوید؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: از کره آمده است
  - id: b
    label: چینی است
  - id: c
    label: استاد دانشگاه است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: چینی بودن در این خط گفته نمی‌شود؛ کیم می‌گوید از کره آمده.
  c: استاد دانشگاه بودن دربارهٔ علی است، نه کیم.
production: null
feedback:
  f1Fa: به から きました در جمله دقت کن.
  f2HintFa: کیم دربارهٔ خاستگاه خودش حرف می‌زند.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-a2-dialogue
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): کیم دربارهٔ خاستگاه خودش حرف می‌زند.

### سؤال `ex-fm01-a2-guess` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-guess
op: keep
id: ex-fm01-a2-guess
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: گوش بده — یامادا دربارهٔ کیم چه حدسی می‌زند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چینی است
  - id: b
    label: کره‌ای است
  - id: c
    label: ژاپنی است
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کره‌ای بودن را کیم خودش می‌گوید، نه یامادا.
  c: ژاپنی بودن در این حدس نیست.
production: null
feedback:
  f1Fa: به も و ちゅうごくじん در جمله دقت کن.
  f2HintFa: یامادا می‌پرسد آیا کیم هم در همان دستهٔ سوراست.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟ — حدس یامادا این است که او چینی است.
assessmentRole: practice
referenceBlockId: blk-a2-dialogue
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): یامادا می‌پرسد آیا کیم هم در همان دستهٔ سوراست.

### سؤال `ex-fm01-a2-reject` — gist-select (جست مکالمه) · d۱ · practice
```yaml ex:ex-fm01-a2-reject
op: keep
id: ex-fm01-a2-reject
type: gist-select
targetSkill: listening
targetConcept: greet-first-meeting
assessesConcepts: null
lineRef: null
difficulty: 1
promptFa: گوش بده — سورا چگونه حدس یامادا را رد می‌کند؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: با いいえ و گفتن ملیت درست
  - id: b
    label: با はい و تأیید حدس
  - id: c
    label: با よろしく おねがいします
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: はیي تأیید است؛ سورا حدس را رد می‌کند.
  c: よろしく おねがいします فرمول پایان معرفی است، نه رد حدس.
production: null
feedback:
  f1Fa: به آغاز جمله و ملیتی که بعدش می‌آید دقت کن.
  f2HintFa: سورا حدس را رد می‌کند و ملیت درست را می‌گوید.
  f3ExplainFa: いいえ、キムさんは ちゅうごくじんでは ありません。かんこくじんです — رد مؤدبانه و اصلاح اطلاعات.
assessmentRole: practice
referenceBlockId: blk-a2-dialogue
```
- هدف: `greet-first-meeting`
- صوت: —
- Hint (F2): سورا حدس را رد می‌کند و ملیت درست را می‌گوید.

## بلوک 4 · `blk-a2-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-a2-wrap
kind: wrap-up
id: blk-a2-wrap
titleFa: چه اتفاقی افتاد؟
itemsFa:
  - یامادا دربارهٔ ملیت کیم حدس می‌زند؛ سورا حدس را رد می‌کند و کیم از خاستگاهش می‌گوید.
  - جزئیات گرامر این بخش را در ایستگاه‌های بعدی یاد می‌گیری.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-asking-person.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-asking-person
  type: vocab
  order: 13
  core: true
  prerequisites:
    - stn-fm01-05-grammar-qa
    - stn-fm01-10-reconnect
  lineRefs:
    - s-first-meeting-01-l7
  objectiveCode: asking-about-person
  teachesConcepts:
    - asking-about-person
  estMinutes: 3
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-anokata
    - s-fm01-anokata
    - chrk-fm01-anokata-donata
titleFa: پرسیدن دربارهٔ یک شخص
objectiveFa: پرسش محترمانه دربارهٔ هویت یک شخص را بفهم و به‌کار ببر.
knowledge:
  taughtHere:
    - asking-about-person
    - chrk-anokata-donata
    - voc-anokata
  cumulativeBeforeCount: 311
  cumulativeCount: 290
---

# ایستگاه ۱۳ — پرسیدن دربارهٔ یک شخص

- نوع: `vocab` · هسته: بله · زمان: ~۳′
- هدف: پرسش محترمانه دربارهٔ هویت یک شخص را بفهم و به‌کار ببر.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-05-grammar-qa` · `stn-fm01-10-reconnect`
- خطوط مکالمه: `s-first-meeting-01-l7`
- در این ایستگاه تدریس می‌شود: `asking-about-person` · `chrk-anokata-donata` · `voc-anokata`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p13-scene` — scene (کارت صحنه)
```yaml blk:blk-p13-scene
kind: scene
id: blk-p13-scene
titleFa: شخصی که نمی‌شناسی
bodyFa: میکی شخصی را می‌بیند که نمی‌شناسد و مؤدبانه دربارهٔ او می‌پرسد. دو واژه و یک عبارت کافی است.
```

## بلوک 2 · `blk-p13-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-p13-dialogue
kind: dialogue-player
id: blk-p13-dialogue
focusLineRefs:
  - s-first-meeting-01-l7
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-p13-card-anokata` — vocab-card (واژه‌کارت)
```yaml blk:blk-p13-card-anokata
kind: vocab-card
id: blk-p13-card-anokata
wordId: voc-anokata
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-p13-card-donata` — expression-card (کارت عبارت)
```yaml blk:blk-p13-card-donata
kind: expression-card
id: blk-p13-card-donata
expressionId: chrk-anokata-donata
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 5 · `blk-p13-ret-1` — exercise (تمرین)
```yaml blk:blk-p13-ret-1
kind: exercise
id: blk-p13-ret-1
exerciseIds:
  - ex-fm01-p13-anokata
  - ex-fm01-p13-donata
```

### سؤال `ex-fm01-p13-anokata` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-p13-anokata
op: keep
id: ex-fm01-p13-anokata
type: meaning-select
targetSkill: vocab
targetConcept: voc-anokata
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: この عبارت چه معنایی دارد؟
promptJa: あの方
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: آن شخص / آن فرد (محترمانه)
  - id: b
    label: دانشجو
  - id: c
    label: استاد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دانشجو = がくせい؛ این عبارت دربارهٔ شغل نیست.
  c: استاد = せんせい؛ این عبارت اشاره به شخص است.
production: null
feedback:
  f1Fa: این عبارت برای اشارهٔ محترمانه به یک شخص سوم است.
  f2HintFa: نه شغل و نه نقش.
  f3ExplainFa: あの方 = آن شخص / آن فرد، به شکل محترمانه. از این عبارت نمی‌توان جنسیت فرد را تعیین کرد.
assessmentRole: practice
referenceBlockId: blk-p13-card-anokata
```
- هدف: `voc-anokata`
- صوت: —
- Hint (F2): نه شغل و نه نقش.

### سؤال `ex-fm01-p13-donata` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-p13-donata
op: keep
id: ex-fm01-p13-donata
type: meaning-select
targetSkill: vocab
targetConcept: chrk-anokata-donata
assessesConcepts: null
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: この واژه چه می‌پرسد؟
promptJa: どなた
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کجا؟
  - id: b
    label: چه کسی؟ (محترمانه)
  - id: c
    label: چه چیزی؟
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: کجا = どこ؛ این واژه دربارهٔ مکان است.
  c: چه چیزی = なに؛ این واژه دربارهٔ شخص است.
production: null
feedback:
  f1Fa: این واژه برای پرسش دربارهٔ هویت یک شخص است.
  f2HintFa: نه مکان و نه شیء.
  f3ExplainFa: どなた = چه کسی؟ — صورت محترمانهٔ پرسش دربارهٔ شخص.
assessmentRole: practice
referenceBlockId: blk-p13-card-donata
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): نه مکان و نه شیء.

## بلوک 6 · `blk-p13-phrase` — rule-card (کارت قاعده)
```yaml blk:blk-p13-phrase
kind: rule-card
id: blk-p13-phrase
patternJa: あの方は どなたですか
titleFa: پرسش مؤدبانه دربارهٔ شخص
bodyFa: 方 در این عبارت، شکل محترمانه‌تری برای اشاره به شخص است. どなた صورت محترمانهٔ «چه کسی؟» است. از این عبارت نمی‌توان جنسیت فرد را تعیین کرد.
```


## بلوک 7 · `blk-p13-ret-2` — exercise (تمرین)
```yaml blk:blk-p13-ret-2
kind: exercise
id: blk-p13-ret-2
exerciseIds:
  - ex-fm01-p13-cloze
  - ex-fm01-p13-aud
  - ex-fm01-p13-response
```

### سؤال `ex-fm01-p13-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p13-cloze
op: keep
id: ex-fm01-p13-cloze
type: cloze
targetSkill: grammar
targetConcept: desu-question
assessesConcepts:
  - desu-question
  - chrk-anokata-donata
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: 'جای خالی را پر کن: «آن شخص کیست؟»'
promptJa: あのかたは どなた___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: です
  - id: b
    label: は
  - id: c
    label: ね
correctOptionId: a
clozeTokens:
  - あのかたは どなた
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は نشانهٔ موضوع است، نه پایان‌بندی سؤال.
  c: ね تأیید می‌سازد، نه سؤال.
production: null
feedback:
  f1Fa: برای ساختن سؤال، نشانهٔ پرسش بعد از پایان‌بندی مؤدبانه می‌آید.
  f2HintFa: همان الگوی سؤال بله/خیر را این‌جا هم استفاده کن.
  f3ExplainFa: あのかたは どなたですか = آن شخص کیست؟
assessmentRole: practice
referenceBlockId: blk-p13-phrase
```
- هدف: `desu-question` + `chrk-anokata-donata`
- صوت: —
- Hint (F2): همان الگوی سؤال بله/خیر را این‌جا هم استفاده کن.

### سؤال `ex-fm01-p13-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-p13-aud
op: keep
id: ex-fm01-p13-aud
type: audio-meaning
targetSkill: listening
targetConcept: chrk-anokata-donata
assessesConcepts:
  - chrk-anokata-donata
lineRef: s-first-meeting-01-l7
difficulty: 1
promptFa: گوش بده — این جمله چه می‌پرسد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: s-first-meeting-01-l7
options:
  - id: a
    label: آن شخص کیست؟
  - id: b
    label: آن شخص چینی است؟
  - id: c
    label: آن شخص استاد است؟
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: چینی بودن با ちゅうごくじんですか پرسیده می‌شود، نه این جمله.
  c: استاد بودن با せんせいですか پرسیده می‌شود.
production: null
feedback:
  f1Fa: به どなた در جمله دقت کن.
  f2HintFa: پرسش دربارهٔ هویت است، نه ملیت یا شغل.
  f3ExplainFa: あのかたは どなたですか = آن شخص کیست؟
assessmentRole: practice
referenceBlockId: blk-p13-phrase
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): پرسش دربارهٔ هویت است، نه ملیت یا شغل.

### سؤال `ex-fm01-p13-response` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p13-response
op: keep
id: ex-fm01-p13-response
type: produce-template
targetSkill: production
targetConcept: chrk-anokata-donata
assessesConcepts:
  - chrk-anokata-donata
lineRef: s-first-meeting-01-l7
difficulty: 2
promptFa: جملهٔ مؤدبانهٔ «آن شخص کیست؟» را با قطعات بساز.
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
    ja: あのかた
  - id: p2
    ja: は
  - id: p3
    ja: どなた
  - id: p4
    ja: です
  - id: p5
    ja: か
acceptedChipOrder:
  - p1
  - p2
  - p3
  - p4
  - p5
distractorRationaleFa: null
production: null
feedback:
  f1Fa: شخص محترمانه، نشانهٔ موضوع، واژهٔ پرسش، پایان‌بندی، نشانهٔ پرسش.
  f2HintFa: ترتیب را از شخص محترمانه شروع کن و با نشانهٔ پرسش تمام کن.
  f3ExplainFa: あのかたは どなたですか = آن شخص کیست؟
assessmentRole: practice
referenceBlockId: blk-p13-phrase
```
- هدف: `chrk-anokata-donata`
- صوت: —
- Hint (F2): ترتیب را از شخص محترمانه شروع کن و با نشانهٔ پرسش تمام کن.

## بلوک 8 · `blk-p13-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p13-wrap
kind: wrap-up
id: blk-p13-wrap
titleFa: پرسش دربارهٔ «چه کسی»
itemsFa:
  - あの方 = آن شخص / آن فرد (محترمانه)؛ どなた = چه کسی؟ (محترمانه).
  - 「آن شخص کیست؟» با あのかたは どなたですか پرسیده می‌شود، نه با پرسش ملیت.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-12-grammar-mo.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-12-grammar-mo
  type: grammar
  order: 14
  core: true
  prerequisites:
    - stn-fm01-10-reconnect
  lineRefs:
    - s-first-meeting-01-l9
  objectiveCode: gr-mo
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-mo
titleFa: افزودن معنی «هم» با も
objectiveFa: بگو فرد دیگری نیز در همان دسته قرار می‌گیرد.
knowledge:
  taughtHere:
    - gr-mo
  cumulativeBeforeCount: 314
  cumulativeCount: 288
---

# ایستگاه ۱۴ — افزودن معنی «هم» با も

- نوع: `grammar` · هسته: بله · زمان: ~۴′
- هدف: بگو فرد دیگری نیز در همان دسته قرار می‌گیرد.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-10-reconnect`
- خطوط مکالمه: `s-first-meeting-01-l9`
- در این ایستگاه تدریس می‌شود: `gr-mo`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g14-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g14-dialogue
kind: dialogue-player
id: blk-g14-dialogue
focusLineRefs:
  - s-first-meeting-01-l9
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g14-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g14-rule
kind: rule-card
id: blk-g14-rule
patternJa: A も B です
titleFa: «هم» در همان دسته
bodyFa: در این ساختار، も در جایگاهی می‌آید که در جملهٔ ساده は داشتیم و معنی «هم» می‌دهد. معنی جمله را از باخت هم بررسی کن.
structureTable:
  headers:
    - بدون «هم»
    - با «هم»
  rows:
    - - キムさんは ちゅうごくじんですか
      - キムさんも ちゅうごくじんですか
  dir: rtl
```

جدول ساختار (dir=rtl):

| بدون «هم» | با «هم» |
| --- | --- |
| キムさんは ちゅうごくじんですか | キムさんも ちゅうごくじんですか |


## بلوک 3 · `blk-g14-drill` — exercise (تمرین)
```yaml blk:blk-g14-drill
kind: exercise
id: blk-g14-drill
exerciseIds:
  - ex-fm01-g14-cloze
  - ex-fm01-g14-cloze-2
  - ex-fm01-g14-meaning
  - ex-fm01-g14-response
  - ex-fm01-g14-prod
```

### سؤال `ex-fm01-g14-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g14-cloze
op: keep
id: ex-fm01-g14-cloze
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: 'جای خالی را پر کن: «کیم هم چینی است؟»'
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
  - ' ちゅうごくじんですか。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は موضوع جمله را مشخص می‌کند، نه معنی «هم».
  c: か سؤال می‌سازد و در جایگاه も نمی‌نشیند.
production: null
feedback:
  f1Fa: این جمله می‌گوید «کیم هم» در همان دسته است.
  f2HintFa: نشانه‌ای که معنی «هم» می‌دهد را انتخاب کن.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟ — も معنی «هم» می‌دهد.
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): نشانه‌ای که معنی «هم» می‌دهد را انتخاب کن.

### سؤال `ex-fm01-g14-cloze-2` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g14-cloze-2
op: keep
id: ex-fm01-g14-cloze-2
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: 'جای خالی را پر کن: «سورا هم چینی است»'
promptJa: ソラさん___ ちゅうごくじんです。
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
  - ソラさん
  - null
  - ' ちゅうごくじんです。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は معنی «هم» نمی‌دهد.
  c: か سؤال می‌سازد، نه «هم».
production: null
feedback:
  f1Fa: این جمله خبری است و می‌گوید «سورا هم».
  f2HintFa: همان نشانهٔ «هم».
  f3ExplainFa: ソラさんも ちゅうごくじんです = سورا هم چینی است.
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): همان نشانهٔ «هم».

### سؤال `ex-fm01-g14-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g14-meaning
op: keep
id: ex-fm01-g14-meaning
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: 'جای خالی را پر کن: «کیم هم چینی است؟»'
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
  - ' ちゅうごくじんですか。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は موضوع را مشخص می‌کند، نه «هم».
  c: か سؤال می‌سازد و در جایگاه も نمی‌نشیند.
production: null
feedback:
  f1Fa: این جمله می‌گوید «کیم هم» در همان دسته است.
  f2HintFa: نشانه‌ای که معنی «هم» می‌دهد.
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): نشانه‌ای که معنی «هم» می‌دهد.

### سؤال `ex-fm01-g14-response` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-g14-response
op: keep
id: ex-fm01-g14-response
type: word-order
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: قطعات «کیم هم چینی است؟» را به ترتیب ژاپنی مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: m1
    ja: キムさん
  - id: m2
    ja: も
  - id: m3
    ja: ちゅうごくじん
  - id: m4
    ja: です
  - id: m5
    ja: か
correctOrder:
  - m1
  - m2
  - m3
  - m4
  - m5
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: بعد از نام، نشانهٔ «هم»؛ بعد ملیت؛ آخر نشانهٔ پرسش.
  f2HintFa: 'ترتیب: نام، نشانهٔ «هم»، ملیت، پایان‌بندی، پرسش.'
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): ترتیب: نام، نشانهٔ «هم»، ملیت، پایان‌بندی، پرسش.

### سؤال `ex-fm01-g14-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g14-prod
op: keep
id: ex-fm01-g14-prod
type: produce-template
targetSkill: production
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 2
promptFa: جملهٔ «کیم هم چینی است؟» را با قطعات بساز.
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
    ja: キムさん
  - id: m2
    ja: も
  - id: m3
    ja: ちゅうごくじん
  - id: m4
    ja: です
  - id: m5
    ja: か
acceptedChipOrder:
  - m1
  - m2
  - m3
  - m4
  - m5
distractorRationaleFa: null
production: null
feedback:
  f1Fa: بعد از نام، نشانهٔ «هم»؛ بعد ملیت؛ آخر نشانهٔ پرسش.
  f2HintFa: 'ترتیب: نام، نشانهٔ «هم»، ملیت، پایان‌بندی، پرسش.'
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): ترتیب: نام، نشانهٔ «هم»، ملیت، پایان‌بندی، پرسش.

## بلوک 4 · `blk-g14-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g14-wrap
kind: wrap-up
id: blk-g14-wrap
titleFa: も، نه は
itemsFa:
  - も معنی «هم» می‌دهد و در جایگاه は می‌نشیند.
  - این جمله سؤال است؛ هنوز نمی‌گوید کیم واقعاً چینی است.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-11-vocab2.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-11-vocab2
  type: vocab
  order: 15
  core: true
  prerequisites:
    - stn-fm01-nationality
    - stn-fm01-12-grammar-mo
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: kankokujin-word
  teachesConcepts: null
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-kankokujin
    - s-fm01-kankokujin
titleFa: واژهٔ «اهل کره»
objectiveFa: واژهٔ ملیت کره‌ای را بشناس و ん را در واژه مشاهده کن.
knowledge:
  taughtHere:
    - kankokujin-word
    - voc-kankokujin
  cumulativeBeforeCount: 315
  cumulativeCount: 289
---

# ایستگاه ۱۵ — واژهٔ «اهل کره»

- نوع: `vocab` · هسته: بله · زمان: ~۳′
- هدف: واژهٔ ملیت کره‌ای را بشناس و ん را در واژه مشاهده کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality` · `stn-fm01-12-grammar-mo`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `kankokujin-word` · `voc-kankokujin`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-v15-scene` — scene (کارت صحنه)
```yaml blk:blk-v15-scene
kind: scene
id: blk-v15-scene
titleFa: کره در مکالمه
bodyFa: کیم خودش را معرفی می‌کند و می‌گوید از کره آمده. این‌جا فقط واژهٔ «کره‌ای» را می‌شناسی؛ صدای ん را بعداً در ایستگاه شنیداری تمرین می‌کنی.
```

## بلوک 2 · `blk-v15-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-v15-dialogue
kind: dialogue-player
id: blk-v15-dialogue
focusLineRefs:
  - s-first-meeting-01-l10
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-v15-card-kankokujin` — vocab-card (واژه‌کارت)
```yaml blk:blk-v15-card-kankokujin
kind: vocab-card
id: blk-v15-card-kankokujin
wordId: voc-kankokujin
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-v15-drill-1` — exercise (تمرین)
```yaml blk:blk-v15-drill-1
kind: exercise
id: blk-v15-drill-1
exerciseIds:
  - ex-fm01-v15-aud
  - ex-fm01-v15-meaning
  - ex-fm01-v15-cloze
```

### سؤال `ex-fm01-v15-aud` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-v15-aud
op: keep
id: ex-fm01-v15-aud
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: به صدا گوش بده — کدام ملیت را شنیدی؟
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
  a: چینی = ちゅうごくじん؛ این واژه با «کان» آغاز می‌شود.
  c: ژاپنی = にほんじん؛ این واژه با «نی» آغاز نمی‌شود.
production: null
feedback:
  f1Fa: به صدای ん در میانهٔ واژه دقت کن.
  f2HintFa: 'کشور، کره است: kankoku.'
  f3ExplainFa: かんこくじん = کره‌ای (اهل کره).
assessmentRole: practice
referenceBlockId: blk-v15-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): کشور، کره است: kankoku.

### سؤال `ex-fm01-v15-meaning` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-v15-meaning
op: keep
id: ex-fm01-v15-meaning
type: meaning-select
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: かんこくじん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: چینی / اهل چین
  - id: b
    label: ایرانی / اهل ایران
  - id: c
    label: کره‌ای / اهل کره
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん.
  b: ایرانی = イランじん.
production: null
feedback:
  f1Fa: به بخش かんこく دقت کن.
  f2HintFa: کشور، کره است.
  f3ExplainFa: かんこくじん = کره‌ای (اهل کره).
assessmentRole: practice
referenceBlockId: blk-v15-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: —
- Hint (F2): کشور، کره است.

### سؤال `ex-fm01-v15-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-v15-cloze
op: keep
id: ex-fm01-v15-cloze
type: cloze
targetSkill: grammar
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «کره‌ای»'
promptJa: かんこく___
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - かんこく
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه بخش ملیت.
  c: です پایان جمله است، نه بخش واژه.
production: null
feedback:
  f1Fa: بخش دوم واژهٔ ملیت را انتخاب کن.
  f2HintFa: نام کشور + بخش ملیت.
  f3ExplainFa: かんこくじん = کره‌ای.
assessmentRole: practice
referenceBlockId: blk-v15-card-kankokujin
```
- هدف: `country-pattern` + `voc-kankokujin`
- صوت: —
- Hint (F2): نام کشور + بخش ملیت.

## بلوک 5 · `blk-v15-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-v15-rule
kind: rule-step
id: blk-v15-rule
role: explain
titleFa: بخش‌بندی واژه
bodyFa: かんこく + じん = ملیت. بخش اول کشور است و بخش دوم «اهل».
miniTable:
  headers:
    - かんこく
    - +
    - じん
    - =
  rows:
    - - کره
      - +
      - اهل
      - کره‌ای
  dir: rtl
```

## بلوک 6 · `blk-v15-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-v15-examples
kind: example-set
id: blk-v15-examples
examples:
  - id: v15-ex1
    role: reading
    ja: かんこくじん
    reading: かんこくじん
    fa: کره‌ای — با ん کامل
```

## بلوک 7 · `blk-v15-drill-2` — exercise (تمرین)
```yaml blk:blk-v15-drill-2
kind: exercise
id: blk-v15-drill-2
exerciseIds:
  - ex-fm01-v15-reading
```

### سؤال `ex-fm01-v15-reading` — kana-decode (خوانش واژهٔ کانایی) · d۱ · practice
```yaml ex:ex-fm01-v15-reading
op: keep
id: ex-fm01-v15-reading
type: kana-decode
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'この واژه را کانا‌به‌کانا بخوان:'
promptJa: かんこくじん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: kankokujin
  - id: b
    label: kankoku
  - id: c
    label: kokujin
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: kankoku فقط «کره» است، بدون じん.
  c: kokujin دو مورای آغازین و ん را جا انداخته.
production: null
feedback:
  f1Fa: 'واژه را مورا‌به‌مورا بخوان: کان-کو-کو-جین.'
  f2HintFa: 'توجه: ん یک مورای کامل است و く بعدش می‌آید.'
  f3ExplainFa: かんこくじん = kankokujin = کره‌ای.
assessmentRole: practice
referenceBlockId: blk-v15-card-kankokujin
```
- هدف: `voc-kankokujin`
- صوت: —
- Hint (F2): توجه: ん یک مورای کامل است و く بعدش می‌آید.

## بلوک 8 · `blk-v15-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-v15-wrap
kind: wrap-up
id: blk-v15-wrap
titleFa: かんこくじん
itemsFa:
  - かんこくじん = کره‌ای / اهل کره.
  - この واژه را با ちゅうごくじん (چینی) قاطی نکن؛ آغاز و میانهٔ واژه فرق دارد.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-13-grammar-dewa.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-13-grammar-dewa
  type: grammar
  order: 16
  core: true
  prerequisites:
    - stn-fm01-12-grammar-mo
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: gr-dewa-arimasen
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-dewa-arimasen
titleFa: منفی مؤدبانه با ではありません
objectiveFa: یک هویت را به شکل مؤدبانه رد کن.
knowledge:
  taughtHere:
    - gr-dewa-arimasen
  cumulativeBeforeCount: 317
  cumulativeCount: 288
---

# ایستگاه ۱۶ — منفی مؤدبانه با ではありません

- نوع: `grammar` · هسته: بله · زمان: ~۴′
- هدف: یک هویت را به شکل مؤدبانه رد کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-12-grammar-mo` · `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `gr-dewa-arimasen`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g16-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g16-dialogue
kind: dialogue-player
id: blk-g16-dialogue
focusLineRefs:
  - s-first-meeting-01-l10
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g16-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g16-rule
kind: rule-card
id: blk-g16-rule
patternJa: A は B では ありません
titleFa: منفی مؤدبانه
bodyFa: برای منفی‌کردن این جمله، ではありません را به‌جای です می‌آوریم. じゃありません در این فصل آموزش داده نمی‌شود.
structureTable:
  headers:
    - مثبت
    - منفی
  rows:
    - - ちゅうごくじんです
      - ちゅうごくじんでは ありません
  dir: rtl
```

جدول ساختار (dir=rtl):

| مثبت | منفی |
| --- | --- |
| ちゅうごくじんです | ちゅうごくじんでは ありません |


## بلوک 3 · `blk-g16-drill` — exercise (تمرین)
```yaml blk:blk-g16-drill
kind: exercise
id: blk-g16-drill
exerciseIds:
  - ex-fm01-g16-cloze
  - ex-fm01-g16-meaning
  - ex-fm01-g16-response
  - ex-fm01-g16-prod
```

### سؤال `ex-fm01-g16-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g16-cloze
op: keep
id: ex-fm01-g16-cloze
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «کیم چینی نیست»'
promptJa: キムさんは ちゅうごくじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - キムさんは ちゅうごくじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: か سؤال می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: برای منفی‌کردن این جمله، ترکیب منفی را به‌جای پایان‌بندی مثبت بیاور.
  f2HintFa: بخش اول ترکیب منفی را انتخاب کن.
  f3ExplainFa: ちゅうごくじんでは ありません = چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): بخش اول ترکیب منفی را انتخاب کن.

### سؤال `ex-fm01-g16-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g16-meaning
op: keep
id: ex-fm01-g16-meaning
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «چینی نیست»'
promptJa: ちゅうごくじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - ちゅうごくじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: か سؤال می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: جمله منفی است.
  f2HintFa: بخش اول ترکیب منفی.
  f3ExplainFa: ちゅうごくじんでは ありません = چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): بخش اول ترکیب منفی.

### سؤال `ex-fm01-g16-response` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g16-response
op: keep
id: ex-fm01-g16-response
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: جملهٔ «سورا چینی نیست» را با قطعات بساز.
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
    ja: ソラさんは
  - id: n2
    ja: ちゅうごくじん
  - id: n3
    ja: では
  - id: n4
    ja: ありません
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع، ملیت، بخش اول منفی، بخش دوم منفی.
  f2HintFa: ترتیب را از موضوع شروع کن و با بخش دوم منفی تمام کن.
  f3ExplainFa: ソラさんは ちゅうごくじんでは ありません = سورا چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): ترتیب را از موضوع شروع کن و با بخش دوم منفی تمام کن.

### سؤال `ex-fm01-g16-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g16-prod
op: keep
id: ex-fm01-g16-prod
type: produce-template
targetSkill: production
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: جملهٔ «کیم چینی نیست» را با قطعات بساز.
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
    ja: キムさんは
  - id: n2
    ja: ちゅうごくじん
  - id: n3
    ja: では
  - id: n4
    ja: ありません
acceptedChipOrder:
  - n1
  - n2
  - n3
  - n4
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'ترتیب: موضوع، ملیت، بخش اول منفی، بخش دوم منفی.'
  f2HintFa: ترتیب را از موضوع شروع کن و با بخش دوم منفی تمام کن.
  f3ExplainFa: キムさんは ちゅうごくじんでは ありません = کیم چینی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): ترتیب را از موضوع شروع کن و با بخش دوم منفی تمام کن.

## بلوک 4 · `blk-g16-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g16-wrap
kind: wrap-up
id: blk-g16-wrap
titleFa: نیست، مؤدبانه
itemsFa:
  - A は B です → A は B では ありません.
  - この فصل فقط では ありません را آموزش می‌دهد؛ じゃありません بعداً.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-14-expression.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-14-expression
  type: expression
  order: 17
  core: true
  prerequisites:
    - stn-fm01-13-grammar-dewa
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: chrk-iie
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
titleFa: رد و اصلاح مؤدبانه با いいえ
objectiveFa: یک حدس نادرست را رد کن و اطلاعات درست را بگویی.
knowledge:
  taughtHere:
    - chrk-iie
  cumulativeBeforeCount: 318
  cumulativeCount: 288
---

# ایستگاه ۱۷ — رد و اصلاح مؤدبانه با いいえ

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: یک حدس نادرست را رد کن و اطلاعات درست را بگویی.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-13-grammar-dewa`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `chrk-iie`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e17-card-iie` — expression-card (کارت عبارت)
```yaml blk:blk-e17-card-iie
kind: expression-card
id: blk-e17-card-iie
expressionId: chrk-iie
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e17-ret-1` — exercise (تمرین)
```yaml blk:blk-e17-ret-1
kind: exercise
id: blk-e17-ret-1
exerciseIds:
  - ex-fm01-e17-cloze
  - ex-fm01-e17-response
```

### سؤال `ex-fm01-e17-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e17-cloze
op: keep
id: ex-fm01-e17-cloze
type: cloze
targetSkill: expression
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «نه، چینی نیست»'
promptJa: いいえ、ちゅうごくじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: ね
correctOptionId: a
clozeTokens:
  - いいえ、ちゅうごくじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: ね تأیید می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: بعد از واژهٔ رد، جملهٔ منفی با ترکیب منفی می‌آید.
  f2HintFa: بخش اول ترکیب منفی را انتخاب کن.
  f3ExplainFa: いいえ、ちゅうごくじんでは ありません = نه، چینی نیست.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `gr-dewa-arimasen` + `chrk-iie`
- صوت: —
- Hint (F2): بخش اول ترکیب منفی را انتخاب کن.

### سؤال `ex-fm01-e17-response` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-e17-response
op: keep
id: ex-fm01-e17-response
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts:
  - chrk-iie
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: پاسخ «نه، ایرانی‌ام» را با قطعات بساز.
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
    ja: いいえ
  - id: i2
    ja: イランじん
  - id: i3
    ja: です
acceptedChipOrder:
  - i1
  - i2
  - i3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول واژهٔ رد، بعد ملیت درست، آخر پایان‌بندی.
  f2HintFa: 'ترتیب: واژهٔ رد، ملیت، پایان‌بندی.'
  f3ExplainFa: いいえ、イランじんです = نه، ایرانی‌ام.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): ترتیب: واژهٔ رد، ملیت، پایان‌بندی.

## بلوک 3 · `blk-e17-ret-2` — exercise (تمرین)
```yaml blk:blk-e17-ret-2
kind: exercise
id: blk-e17-ret-2
exerciseIds:
  - ex-fm01-e17-meaning
  - ex-fm01-e17-prod
```

### سؤال `ex-fm01-e17-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e17-meaning
op: keep
id: ex-fm01-e17-meaning
type: cloze
targetSkill: expression
targetConcept: chrk-iie
assessesConcepts: null
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «نه، کره‌ای‌ام»'
promptJa: ___、かんこくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: いいえ
  - id: b
    label: はい
  - id: c
    label: こんにちは
correctOptionId: a
clozeTokens:
  - null
  - 、かんこくじんです。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: はい = بله.
  c: こんにちは = سلام.
production: null
feedback:
  f1Fa: این واژه برای رد است.
  f2HintFa: برعکس はい.
  f3ExplainFa: いいえ = نه — رد مؤدبانهٔ یک حدس یا اطلاعات نادرست.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `chrk-iie`
- صوت: —
- Hint (F2): برعکس はい.

### سؤال `ex-fm01-e17-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-e17-prod
op: keep
id: ex-fm01-e17-prod
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: پاسخ «نه، کره‌ای است» را با قطعات بساز.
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
    ja: いいえ
  - id: i2
    ja: かんこくじん
  - id: i3
    ja: です
acceptedChipOrder:
  - i1
  - i2
  - i3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول واژهٔ رد، بعد ملیت درست، آخر پایان‌بندی.
  f2HintFa: 'ترتیب: واژهٔ رد، ملیت، پایان‌بندی.'
  f3ExplainFa: いいえ、かんこくじんです = نه، کره‌ای است.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `chrk-iie` + `gr-dewa-arimasen`
- صوت: —
- Hint (F2): ترتیب: واژهٔ رد، ملیت، پایان‌بندی.

## بلوک 4 · `blk-e17-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e17-wrap
kind: wrap-up
id: blk-e17-wrap
titleFa: نه، و بعد اطلاعات درست
itemsFa:
  - いいえ = نه؛ رد مؤدبانهٔ یک حدس نادرست.
  - بعد از いいえ، اطلاعات درست را بگو؛ رد به‌تنهایی کافی نیست.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-reactions.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-2-know-and-correct
station:
  slug: stn-fm01-reactions
  type: expression
  order: 18
  core: true
  prerequisites:
    - stn-fm01-10-reconnect
    - stn-fm01-14-expression
  lineRefs:
    - s-first-meeting-01-l11
  objectiveCode: reaction-to-news
  teachesConcepts:
    - reaction-to-news
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - chrk-fm01-soodesuka
    - chrk-fm01-wakarimashita
titleFa: واکنش به اطلاعات تازه
objectiveFa: دو واکنش متفاوت را از نظر کارکرد تشخیص بده.
knowledge:
  taughtHere:
    - chrk-soodesuka
    - chrk-wakarimashita
    - reaction-to-news
  cumulativeBeforeCount: 319
  cumulativeCount: 290
---

# ایستگاه ۱۸ — واکنش به اطلاعات تازه

- نوع: `expression` · هسته: بله · زمان: ~۳′
- هدف: دو واکنش متفاوت را از نظر کارکرد تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-10-reconnect` · `stn-fm01-14-expression`
- خطوط مکالمه: `s-first-meeting-01-l11`
- در این ایستگاه تدریس می‌شود: `chrk-soodesuka` · `chrk-wakarimashita` · `reaction-to-news`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-e18-card-soodesuka` — expression-card (کارت عبارت)
```yaml blk:blk-e18-card-soodesuka
kind: expression-card
id: blk-e18-card-soodesuka
expressionId: chrk-soodesuka
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 2 · `blk-e18-ret-1` — exercise (تمرین)
```yaml blk:blk-e18-ret-1
kind: exercise
id: blk-e18-ret-1
exerciseIds:
  - ex-fm01-e18-cloze
  - ex-fm01-e18-meaning
  - ex-fm01-e18-soodesuka
```

### سؤال `ex-fm01-e18-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e18-cloze
op: keep
id: ex-fm01-e18-cloze
type: cloze
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: 'جای خالی را پر کن: «آهان، این‌طور است.»'
promptJa: ___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: そう
  - id: b
    label: わかり
  - id: c
    label: いいえ
correctOptionId: a
clozeTokens:
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: わかりました اعلام فهمیدن است، نه واکنش به خبر.
  c: いいえ رد است.
production: null
feedback:
  f1Fa: واکنش به خبر تازه با عبارت «این‌طور است» گفته می‌شود.
  f2HintFa: بخش اول این عبارت را انتخاب کن.
  f3ExplainFa: そうですか = آهان، این‌طور است.
assessmentRole: practice
referenceBlockId: blk-e18-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): بخش اول این عبارت را انتخاب کن.

### سؤال `ex-fm01-e18-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-e18-meaning
op: keep
id: ex-fm01-e18-meaning
type: cloze
targetSkill: expression
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: 'جای خالی را پر کن: «آهان، این‌طور است.»'
promptJa: ___か。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: そう
  - id: b
    label: わかり
  - id: c
    label: いいえ
correctOptionId: a
clozeTokens:
  - null
  - か。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: わかりました اعلام فهمیدن است.
  c: いいえ رد است.
production: null
feedback:
  f1Fa: واکنش به خبر تازه با عبارت «این‌طور است» گفته می‌شود.
  f2HintFa: بخش اول این عبارت را انتخاب کن.
  f3ExplainFa: そうですか = آهان، این‌طور است.
assessmentRole: practice
referenceBlockId: blk-e18-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): بخش اول این عبارت را انتخاب کن.

### سؤال `ex-fm01-e18-soodesuka` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-e18-soodesuka
op: keep
id: ex-fm01-e18-soodesuka
type: produce-template
targetSkill: production
targetConcept: chrk-soodesuka
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 2
promptFa: واکنش «آهان، این‌طور است» را با قطعات بساز.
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
  - id: s1
    ja: そう
  - id: s2
    ja: です
  - id: s3
    ja: か
acceptedChipOrder:
  - s1
  - s2
  - s3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'واکنش با سه بخش ساخته می‌شود: بخش اول، پایان‌بندی، نشانهٔ پرسش.'
  f2HintFa: سه بخش را به ترتیب بچین.
  f3ExplainFa: そうですか = آهان، این‌طور است.
assessmentRole: practice
referenceBlockId: blk-e18-card-soodesuka
```
- هدف: `chrk-soodesuka`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین.

## بلوک 3 · `blk-e18-card-wakarimashita` — expression-card (کارت عبارت)
```yaml blk:blk-e18-card-wakarimashita
kind: expression-card
id: blk-e18-card-wakarimashita
expressionId: chrk-wakarimashita
```
→ محتوای کامل در `reference/expressions.md`

## بلوک 4 · `blk-e18-ret-2` — exercise (تمرین)
```yaml blk:blk-e18-ret-2
kind: exercise
id: blk-e18-ret-2
exerciseIds:
  - ex-fm01-e18-wakarimashita
```

### سؤال `ex-fm01-e18-wakarimashita` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۱ · practice
```yaml ex:ex-fm01-e18-wakarimashita
op: keep
id: ex-fm01-e18-wakarimashita
type: produce-template
targetSkill: production
targetConcept: chrk-wakarimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l11
difficulty: 1
promptFa: «متوجه شدم» را با قطعات بساز.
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
  - id: w1
    ja: わかり
  - id: w2
    ja: ました
acceptedChipOrder:
  - w1
  - w2
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'دو بخش: ریشهٔ فعل و پایان گذشتهٔ مؤدبانه.'
  f2HintFa: دو بخش را به ترتیب بچین.
  f3ExplainFa: わかりました = متوجه شدم / فهمیدم.
assessmentRole: practice
referenceBlockId: blk-e18-card-wakarimashita
```
- هدف: `chrk-wakarimashita`
- صوت: —
- Hint (F2): دو بخش را به ترتیب بچین.

## بلوک 5 · `blk-e18-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-e18-wrap
kind: wrap-up
id: blk-e18-wrap
titleFa: دو واکنش، دو کارکرد
itemsFa:
  - そうですか = «آهان، این‌طور است» — واکنش به اطلاعات تازه.
  - わかりました = «متوجه شدم / فهمیدم» — اعلام فهمیدن.
  - این دو مترادف کامل نیستند؛ یکی واکنش به خبر است و دیگری اعلام فهمیدن.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-15-listen.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-15-listen
  type: listen
  order: 19
  core: true
  prerequisites:
    - stn-fm01-11-vocab2
  lineRefs:
    - s-first-meeting-01-l10
  objectiveCode: listen-mora-n
  teachesConcepts:
    - listen-mora-n
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: شنیدن و نگه‌داشتن صدای ん
objectiveFa: صدای ん را به‌عنوان یک واحد ریتمی کامل تشخیص بده.
knowledge:
  taughtHere:
    - listen-mora-n
  cumulativeBeforeCount: 322
  cumulativeCount: 288
---

# ایستگاه ۱۹ — شنیدن و نگه‌داشتن صدای ん

- نوع: `listen` · هسته: بله · زمان: ~۳′
- هدف: صدای ん را به‌عنوان یک واحد ریتمی کامل تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-11-vocab2`
- خطوط مکالمه: `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `listen-mora-n`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-l19-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-l19-dialogue
kind: dialogue-player
id: blk-l19-dialogue
focusLineRefs:
  - s-first-meeting-01-l10
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-l19-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-l19-rule
kind: rule-step
id: blk-l19-rule
role: explain
titleFa: مورای خیشومی
bodyFa: ん یک مورا دارد؛ در گفتار نباید آن را بی‌دلیل حذف کنی. فعلاً روی شنیدن و حفظ‌کردن همین واحد تمرکز کن.
```

## بلوک 3 · `blk-l19-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-l19-examples
kind: example-set
id: blk-l19-examples
examples:
  - id: l19-ex1
    role: anchor
    ja: かんこく
    reading: か・ん・こ・く
    fa: کره — چهار مورا
  - id: l19-ex2
    role: varied
    ja: かんこくじん
    reading: か・ん・こ・く・じ・ん
    fa: کره‌ای — شش مورا
```

## بلوک 4 · `blk-l19-drill` — exercise (تمرین)
```yaml blk:blk-l19-drill
kind: exercise
id: blk-l19-drill
exerciseIds:
  - ex-fm01-l19-engage
  - ex-fm01-l19-cloze
  - ex-fm01-l19-meaning
  - ex-fm01-l19-mp
```

### سؤال `ex-fm01-l19-engage` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۱ · practice
```yaml ex:ex-fm01-l19-engage
op: keep
id: ex-fm01-l19-engage
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-mora-n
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
production: null
feedback:
  f1Fa: شنیده‌شده چهار مورا داشت — یکی از آن‌ها صدای خیشومی بود.
  f2HintFa: مورای ん را در میانهٔ واژه بشنو.
  f3ExplainFa: かんこく = kankoku = کره — با مورای خیشومی ん.
assessmentRole: practice
referenceBlockId: blk-l19-rule
```
- هدف: `voc-kankokujin` + `listen-mora-n`
- صوت: صوت مستقل فرمِ かんこく (خانوادهٔ voc-kankokujin)
- Hint (F2): مورای ん را در میانهٔ واژه بشنو.

### سؤال `ex-fm01-l19-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-l19-cloze
op: keep
id: ex-fm01-l19-cloze
type: cloze
targetSkill: listening
targetConcept: listen-mora-n
assessesConcepts:
  - listen-mora-n
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: کدام شکل، واژهٔ کامل «کره» است؟
promptJa: null
promptJaReading: null
audio: null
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
  b: かこく مورای ん را حذف کرده.
  c: かここ مورای پایانی く را حذف کرده.
production: null
feedback:
  f1Fa: واژه چهار مورا دارد و مورای ん در میانه است.
  f2HintFa: شکل ناقصی که ん را حذف کرده انتخاب نکن.
  f3ExplainFa: かんこく = کره — با مورای خیشومی ん.
assessmentRole: practice
referenceBlockId: blk-l19-rule
```
- هدف: `listen-mora-n`
- صوت: —
- Hint (F2): شکل ناقصی که ん را حذف کرده انتخاب نکن.

### سؤال `ex-fm01-l19-meaning` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-l19-meaning
op: keep
id: ex-fm01-l19-meaning
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-mora-n
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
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
    label: ژاپنی
  - id: c
    label: کره‌ای
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: چینی = ちゅうごくじん.
  b: ژاپنی = にほんじん.
production: null
feedback:
  f1Fa: به ん در میانهٔ واژه دقت کن.
  f2HintFa: کشور، کره است.
  f3ExplainFa: かんこくじん = کره‌ای.
assessmentRole: practice
referenceBlockId: blk-l19-rule
```
- هدف: `voc-kankokujin` + `listen-mora-n`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): کشور، کره است.

### سؤال `ex-fm01-l19-mp` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-l19-mp
op: keep
id: ex-fm01-l19-mp
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-mora-n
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
    label: かんこくじん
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
production: null
feedback:
  f1Fa: شنیده‌شده شش مورا داشت — مورای خیشومی وسطش کامل ادا شد.
  f2HintFa: یک مورای خیشومی در میانه هست.
  f3ExplainFa: かんこくじん = kankokujin — بدون ん واژهٔ دیگری می‌شود.
assessmentRole: practice
referenceBlockId: blk-l19-rule
```
- هدف: `voc-kankokujin` + `listen-mora-n`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): یک مورای خیشومی در میانه هست.

## بلوک 5 · `blk-l19-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-l19-wrap
kind: wrap-up
id: blk-l19-wrap
titleFa: ん را کامل بشنو
itemsFa:
  - かんこく = か・ん・こ・く — چهار مورا؛ ん یک مورای کامل است.
  - حذف ん در این واژه، معنی را عوض می‌کند.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-origin-words.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-origin-words
  type: vocab
  order: 20
  core: true
  prerequisites:
    - stn-fm01-13-grammar-dewa
  lineRefs:
    - s-first-meeting-01-l12
  objectiveCode: origin-pattern
  teachesConcepts:
    - origin-pattern
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - w-fm01-kara
    - s-fm01-kara
    - w-fm01-kimashita
    - s-fm01-kimashita
titleFa: واژه‌های «از» و «آمدن»
objectiveFa: دو جزء الگوی خاستگاه را بشناس.
knowledge:
  taughtHere:
    - origin-pattern
    - voc-kara
    - voc-kimashita
  cumulativeBeforeCount: 323
  cumulativeCount: 290
---

# ایستگاه ۲۰ — واژه‌های «از» و «آمدن»

- نوع: `vocab` · هسته: بله · زمان: ~۳′
- هدف: دو جزء الگوی خاستگاه را بشناس.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-13-grammar-dewa`
- خطوط مکالمه: `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `origin-pattern` · `voc-kara` · `voc-kimashita`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-o20-scene` — scene (کارت صحنه)
```yaml blk:blk-o20-scene
kind: scene
id: blk-o20-scene
titleFa: از کجا آمده‌ای؟
bodyFa: کیم می‌گوید از کره آمده. دو واژهٔ این الگو را جدا ببین؛ بعد در ایستگاه بعدی همهٔ الگو را می‌سازی.
```

## بلوک 2 · `blk-o20-card-kara` — vocab-card (واژه‌کارت)
```yaml blk:blk-o20-card-kara
kind: vocab-card
id: blk-o20-card-kara
wordId: voc-kara
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 3 · `blk-o20-card-kimashita` — vocab-card (واژه‌کارت)
```yaml blk:blk-o20-card-kimashita
kind: vocab-card
id: blk-o20-card-kimashita
wordId: voc-kimashita
```
→ محتوای کامل در `reference/vocabulary.md`

## بلوک 4 · `blk-o20-ret-1` — exercise (تمرین)
```yaml blk:blk-o20-ret-1
kind: exercise
id: blk-o20-ret-1
exerciseIds:
  - ex-fm01-o20-kara
  - ex-fm01-o20-kimashita
```

### سؤال `ex-fm01-o20-kara` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-o20-kara
op: keep
id: ex-fm01-o20-kara
type: meaning-select
targetSkill: vocab
targetConcept: voc-kara
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: 〜から
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: از (برای بیان مبدأ)
  - id: b
    label: به (برای بیان مقصد)
  - id: c
    label: در (برای بیان مکان)
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: به = へ؛ برای مقصد است.
  c: در = で؛ برای مکان انجام کار است.
production: null
feedback:
  f1Fa: この واژه بعد از مکان می‌آید و مبدأ را نشان می‌دهد.
  f2HintFa: برای «از کره آمدم» از این واژه استفاده می‌شود.
  f3ExplainFa: 'から = از (مبدأ)؛ بعد از مکان می‌نشیند: かんこくから = از کره.'
assessmentRole: practice
referenceBlockId: blk-o20-card-kara
```
- هدف: `voc-kara`
- صوت: —
- Hint (F2): برای «از کره آمدم» از این واژه استفاده می‌شود.

### سؤال `ex-fm01-o20-kimashita` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-o20-kimashita
op: keep
id: ex-fm01-o20-kimashita
type: meaning-select
targetSkill: vocab
targetConcept: voc-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: きました
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: رفتم / رفت
  - id: b
    label: آمدم / آمد
  - id: c
    label: ایستادم / ایستاد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: رفت = いきました؛ این واژه آمدن است.
  c: ایستاد = とまりました؛ ربطی به این الگو ندارد.
production: null
feedback:
  f1Fa: この واژه شکل مؤدبانهٔ گذشتهٔ فعل آمدن است.
  f2HintFa: برای «از جایی آمده‌ام» استفاده می‌شود.
  f3ExplainFa: きました = آمدم / آمد (گذشتهٔ مؤدبانهٔ آمدن). در این فصل فقط در الگوی 〜から きました.
assessmentRole: practice
referenceBlockId: blk-o20-card-kimashita
```
- هدف: `voc-kimashita`
- صوت: —
- Hint (F2): برای «از جایی آمده‌ام» استفاده می‌شود.

## بلوک 5 · `blk-o20-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-o20-rule
kind: rule-step
id: blk-o20-rule
role: explain
titleFa: الگوی خاستگاه
bodyFa: から بعد از مکان می‌آید و きました شکل مؤدبانهٔ گذشتهٔ آمدن است.
miniTable:
  headers:
    - مکان
    - از
    - آمدم
  rows:
    - - かんこく
      - から
      - きました
  dir: rtl
```

## بلوک 6 · `blk-o20-ret-2` — exercise (تمرین)
```yaml blk:blk-o20-ret-2
kind: exercise
id: blk-o20-ret-2
exerciseIds:
  - ex-fm01-o20-aud-kara
  - ex-fm01-o20-aud-kimashita
  - ex-fm01-o20-cloze
```

### سؤال `ex-fm01-o20-aud-kara` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-o20-aud-kara
op: keep
id: ex-fm01-o20-aud-kara
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kara
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه کار می‌کند؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kara
audioLineRef: null
options:
  - id: a
    label: مبدأ را نشان می‌دهد
  - id: b
    label: مقصد را نشان می‌دهد
  - id: c
    label: زمان را نشان می‌دهد
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: مقصد = へ.
  c: زمان = に؛ این واژه مبدأ است.
production: null
feedback:
  f1Fa: この واژه بعد از مکان می‌آید.
  f2HintFa: برای «از کجا آمدن» استفاده می‌شود.
  f3ExplainFa: から = از؛ مبدأ حرکت یا آمدن را نشان می‌دهد.
assessmentRole: practice
referenceBlockId: blk-o20-card-kara
```
- هدف: `voc-kara`
- صوت: صوت مستقل واژه (voc-kara)
- Hint (F2): برای «از کجا آمدن» استفاده می‌شود.

### سؤال `ex-fm01-o20-aud-kimashita` — audio-meaning (شنیدن → معنی) · d۱ · practice
```yaml ex:ex-fm01-o20-aud-kimashita
op: keep
id: ex-fm01-o20-aud-kimashita
type: audio-meaning
targetSkill: vocab
targetConcept: voc-kimashita
assessesConcepts: null
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: به صدا گوش بده — این واژه چه معنایی دارد؟
promptJa: null
promptJaReading: null
audio:
  unit: word
  wordId: voc-kimashita
audioLineRef: null
options:
  - id: a
    label: رفتم / رفت
  - id: b
    label: آمدم / آمد
  - id: c
    label: نوشتم / نوشت
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: رفت = いきました؛ این واژه آمدن است.
  c: نوشت = かきました؛ ربطی به این الگو ندارد.
production: null
feedback:
  f1Fa: این واژه شکل گذشتهٔ فعل آمدن است.
  f2HintFa: برای آمدن از جایی استفاده می‌شود.
  f3ExplainFa: きました = آمدم / آمد.
assessmentRole: practice
referenceBlockId: blk-o20-card-kimashita
```
- هدف: `voc-kimashita`
- صوت: صوت مستقل واژه (voc-kimashita)
- Hint (F2): برای آمدن از جایی استفاده می‌شود.

### سؤال `ex-fm01-o20-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-o20-cloze
op: keep
id: ex-fm01-o20-cloze
type: cloze
targetSkill: grammar
targetConcept: origin-pattern
assessesConcepts:
  - origin-pattern
  - voc-kara
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'جای خالی را پر کن: «از کره آمدم»'
promptJa: かんこく___ きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: から
  - id: b
    label: さん
  - id: c
    label: です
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
  b: さん پسوند خطاب است، نه نشانهٔ مبدأ.
  c: です پایان جمله است، نه نشانهٔ مبدأ.
production: null
feedback:
  f1Fa: بعد از مکان، نشانهٔ مبدأ می‌آید.
  f2HintFa: برای «از کره» از نشانهٔ مبدأ استفاده کن.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-o20-rule
```
- هدف: `origin-pattern` + `voc-kara`
- صوت: —
- Hint (F2): برای «از کره» از نشانهٔ مبدأ استفاده کن.

## بلوک 7 · `blk-o20-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-o20-wrap
kind: wrap-up
id: blk-o20-wrap
titleFa: دو جزء، یک الگو
itemsFa:
  - から = از (مبدأ)؛ きました = آمدم / آمد.
  - この دو را با じん (ملیت) قاطی نکن؛ خاستگاه با から きました گفته می‌شود.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-16-grammar-kara.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-16-grammar-kara
  type: grammar
  order: 21
  core: true
  prerequisites:
    - stn-fm01-reactions
    - stn-fm01-origin-words
  lineRefs:
    - s-first-meeting-01-l12
  objectiveCode: gr-kara-kimashita
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - gr-fm01-kara-kimashita
titleFa: گفتن خاستگاه — 〜から きました
objectiveFa: بتوانی بگویی از کجا آمده‌ای.
knowledge:
  taughtHere:
    - gr-kara-kimashita
  cumulativeBeforeCount: 326
  cumulativeCount: 288
---

# ایستگاه ۲۱ — گفتن خاستگاه — 〜から きました

- نوع: `grammar` · هسته: بله · زمان: ~۴′
- هدف: بتوانی بگویی از کجا آمده‌ای.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-reactions` · `stn-fm01-origin-words`
- خطوط مکالمه: `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `gr-kara-kimashita`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-g21-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-g21-dialogue
kind: dialogue-player
id: blk-g21-dialogue
focusLineRefs:
  - s-first-meeting-01-l12
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 2 · `blk-g21-rule` — rule-card (کارت قاعده)
```yaml blk:blk-g21-rule
kind: rule-card
id: blk-g21-rule
patternJa: A から きました
titleFa: مبدأ + آمدن
bodyFa: در ژاپنی، から بعد از مکانی می‌آید که مبدأ حرکت یا آمدن است. این الگو را در این فصل فقط برای «آمدن از جایی» استفاده می‌کنیم.
structureTable:
  headers:
    - مکان
    - から
    - きました
  rows:
    - - かんこく
      - から
      - きました
  dir: rtl
```

جدول ساختار (dir=rtl):

| مکان | から | きました |
| --- | --- | --- |
| かんこく | から | きました |


## بلوک 3 · `blk-g21-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-g21-examples
kind: example-set
id: blk-g21-examples
examples:
  - id: g21-ex1
    role: anchor
    ja: かんこくから きました。
    reading: かんこくから きました
    fa: از کره آمده‌ام.
    lineRef: s-first-meeting-01-l12
  - id: g21-ex2
    role: varied
    ja: イランから きました。
    reading: イランから きました
    fa: از ایران آمده‌ام.
    lineRef: s-first-meeting-01-l12
```

## بلوک 4 · `blk-g21-drill` — exercise (تمرین)
```yaml blk:blk-g21-drill
kind: exercise
id: blk-g21-drill
exerciseIds:
  - ex-fm01-g21-order
  - ex-fm01-g21-cloze
  - ex-fm01-g21-meaning
  - ex-fm01-g21-prod
```

### سؤال `ex-fm01-g21-order` — word-order (چیدن قطعه‌ها به ترتیب) · d۱ · practice
```yaml ex:ex-fm01-g21-order
op: keep
id: ex-fm01-g21-order
type: word-order
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: قطعات «از کره آمده‌ام» را به ترتیب ژاپنی مرتب کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks:
  - id: k1
    ja: かんこく
  - id: k2
    ja: から
  - id: k3
    ja: きました
correctOrder:
  - k1
  - k2
  - k3
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول مکان، بعد نشانهٔ مبدأ، آخر فعل.
  f2HintFa: مکان، نشانهٔ مبدأ، فعل.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): مکان، نشانهٔ مبدأ، فعل.

### سؤال `ex-fm01-g21-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-g21-cloze
op: keep
id: ex-fm01-g21-cloze
type: cloze
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'جای خالی را پر کن: «از ایران آمده‌ام»'
promptJa: イラン___ きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: から
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - イラン
  - null
  - ' きました。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه نشانهٔ مبدأ.
  c: です پایان جمله است، نه نشانهٔ مبدأ.
production: null
feedback:
  f1Fa: بعد از مکان، نشانهٔ مبدأ می‌آید.
  f2HintFa: برای «از ایران» از این نشانه استفاده کن.
  f3ExplainFa: イランから きました = از ایران آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): برای «از ایران» از این نشانه استفاده کن.

### سؤال `ex-fm01-g21-meaning` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-g21-meaning
op: keep
id: ex-fm01-g21-meaning
type: meaning-select
targetSkill: grammar
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: この جمله چه می‌گوید؟
promptJa: かんこくから きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: از کره آمده‌ام.
  - id: b
    label: به کره می‌روم.
  - id: c
    label: در کره هستم.
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «به کره می‌روم» با へ いきます ساخته می‌شود.
  c: «در کره هستم» با に います ساخته می‌شود.
production: null
feedback:
  f1Fa: から مبدأ را نشان می‌دهد و きました «آمد».
  f2HintFa: جمله دربارهٔ آمدن از یک مکان است.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): جمله دربارهٔ آمدن از یک مکان است.

### سؤال `ex-fm01-g21-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-g21-prod
op: keep
id: ex-fm01-g21-prod
type: produce-template
targetSkill: production
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از کره آمده‌ام» را با قطعات بساز.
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
    ja: かんこく
  - id: r2
    ja: から
  - id: r3
    ja: きました
acceptedChipOrder:
  - r1
  - r2
  - r3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: مکان، نشانهٔ مبدأ، فعل.
  f2HintFa: 'ترتیب: مکان، نشانهٔ مبدأ، فعل.'
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): ترتیب: مکان، نشانهٔ مبدأ، فعل.

## بلوک 5 · `blk-g21-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-g21-wrap
kind: wrap-up
id: blk-g21-wrap
titleFa: از کجا آمده‌ام
itemsFa:
  - A から きました = از A آمده‌ام.
  - この الگو را به همهٔ زمان‌ها یا همهٔ کاربردهای から تعمیم نده؛ در این فصل فقط همین‌قدر.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-nationality-vs-origin.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-nationality-vs-origin
  type: grammar
  order: 22
  core: true
  prerequisites:
    - stn-fm01-nationality
    - stn-fm01-16-grammar-kara
  lineRefs:
    - s-first-meeting-01-l3
  objectiveCode: nationality-vs-origin
  teachesConcepts:
    - nationality-vs-origin
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تفاوت ملیت و خاستگاه
objectiveFa: بدانی ملیت و محل آمدن دو پرسش متفاوت‌اند.
knowledge:
  taughtHere:
    - nationality-vs-origin
  cumulativeBeforeCount: 327
  cumulativeCount: 288
---

# ایستگاه ۲۲ — تفاوت ملیت و خاستگاه

- نوع: `grammar` · هسته: بله · زمان: ~۳′
- هدف: بدانی ملیت و محل آمدن دو پرسش متفاوت‌اند.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality` · `stn-fm01-16-grammar-kara`
- خطوط مکالمه: `s-first-meeting-01-l3`
- در این ایستگاه تدریس می‌شود: `nationality-vs-origin`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-n22-scene` — scene (کارت صحنه)
```yaml blk:blk-n22-scene
kind: scene
id: blk-n22-scene
titleFa: دو پاسخ، دو معنی
bodyFa: یک نفر می‌تواند هم «کره‌ای» باشد و هم «از کره آمده» باشد؛ اما این دو جمله یک چیز را نمی‌گویند.
```

## بلوک 2 · `blk-n22-dialogue` — dialogue-player (پخش مکالمه)
```yaml blk:blk-n22-dialogue
kind: dialogue-player
id: blk-n22-dialogue
focusLineRefs:
  - s-first-meeting-01-l12
lineTeaching: true
```
→ خطوط مکالمه در `reference/dialogue.md` — مواجهه، نه سؤال.

## بلوک 3 · `blk-n22-rule` — rule-card (کارت قاعده)
```yaml blk:blk-n22-rule
kind: rule-card
id: blk-n22-rule
patternJa: 〜じん / 〜から きました
titleFa: ملیت یا خاستگاه؟
bodyFa: جملهٔ اول دربارهٔ ملیت است. جملهٔ دوم دربارهٔ مبدأ یا جایی است که از آن آمده‌ای. ممکن است این دو برای یک نفر یکی باشند، اما معنی‌شان یکی نیست.
structureTable:
  headers:
    - جمله
    - دربارهٔ چیست؟
  rows:
    - - かんこくじんです
      - ملیت
    - - かんこくから きました
      - خاستگاه
  dir: rtl
```

جدول ساختار (dir=rtl):

| جمله | دربارهٔ چیست؟ |
| --- | --- |
| かんこくじんです | ملیت |
| かんこくから きました | خاستگاه |


## بلوک 4 · `blk-n22-drill-1` — exercise (تمرین)
```yaml blk:blk-n22-drill-1
kind: exercise
id: blk-n22-drill-1
exerciseIds:
  - ex-fm01-n22-meaning
  - ex-fm01-n22-response
```

### سؤال `ex-fm01-n22-meaning` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-n22-meaning
op: keep
id: ex-fm01-n22-meaning
type: cloze
targetSkill: grammar
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'جای خالی را پر کن: «کره‌ای هستم»'
promptJa: かんこく___。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: から
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - かんこく
  - null
  - 。
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: から نشانهٔ مبدأ است، نه ملیت.
  c: です پایان جمله است، نه بخش واژهٔ ملیت.
production: null
feedback:
  f1Fa: این جمله دربارهٔ ملیت است، نه خاستگاه.
  f2HintFa: نام کشور + بخش ملیت.
  f3ExplainFa: かんこくじんです = کره‌ای هستم.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): نام کشور + بخش ملیت.

### سؤال `ex-fm01-n22-response` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-n22-response
op: keep
id: ex-fm01-n22-response
type: produce-template
targetSkill: production
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: پاسخ «کره‌ای هستم» را با قطعات بساز.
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
    ja: かんこく
  - id: n2
    ja: じん
  - id: n3
    ja: です
acceptedChipOrder:
  - n1
  - n2
  - n3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: نام کشور + بخش ملیت + پایان‌بندی.
  f2HintFa: 'ترتیب: نام کشور، بخش ملیت، پایان‌بندی.'
  f3ExplainFa: かんこくじんです = کره‌ای هستم.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): ترتیب: نام کشور، بخش ملیت، پایان‌بندی.

## بلوک 5 · `blk-n22-drill-2` — exercise (تمرین)
```yaml blk:blk-n22-drill-2
kind: exercise
id: blk-n22-drill-2
exerciseIds:
  - ex-fm01-n22-cloze-origin
  - ex-fm01-n22-response-origin
```

### سؤال `ex-fm01-n22-cloze-origin` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-n22-cloze-origin
op: keep
id: ex-fm01-n22-cloze-origin
type: cloze
targetSkill: grammar
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: 'جای خالی را پر کن: «از کره آمده‌ام»'
promptJa: かんこく___ きました。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: から
  - id: b
    label: じん
  - id: c
    label: です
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
  b: じん بخش واژهٔ ملیت است، نه مبدأ.
  c: です پایان جمله است، نه مبدأ.
production: null
feedback:
  f1Fa: برای خاستگاه از نشانهٔ مبدأ استفاده می‌شود.
  f2HintFa: برای «از کره» از نشانهٔ مبدأ استفاده کن.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): برای «از کره» از نشانهٔ مبدأ استفاده کن.

### سؤال `ex-fm01-n22-response-origin` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-n22-response-origin
op: keep
id: ex-fm01-n22-response-origin
type: produce-template
targetSkill: production
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: پاسخ «از کره آمده‌ام» را با قطعات بساز.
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
  - id: o1
    ja: かんこく
  - id: o2
    ja: から
  - id: o3
    ja: きました
acceptedChipOrder:
  - o1
  - o2
  - o3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: مکان، نشانهٔ مبدأ، فعل.
  f2HintFa: 'ترتیب: مکان، نشانهٔ مبدأ، فعل.'
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): ترتیب: مکان، نشانهٔ مبدأ، فعل.

## بلوک 6 · `blk-n22-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-n22-wrap
kind: wrap-up
id: blk-n22-wrap
titleFa: دو سؤال، دو پاسخ
itemsFa:
  - ملیت → 〜じん؛ خاستگاه → 〜から きました.
  - この دو را در سؤال و پاسخ با هم قاطی نکن.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-17-practice.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-17-practice
  type: practice
  order: 23
  core: true
  prerequisites:
    - stn-fm01-nationality-vs-origin
  lineRefs:
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: correction-origin-practice
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین اصلاح حدس و گفتن خاستگاه
objectiveFa: مفاهیم بخش دوم را در چند موقعیت متفاوت به‌کار ببر.
knowledge:
  taughtHere:
    - correction-origin-practice
  cumulativeBeforeCount: 328
  cumulativeCount: 288
---

# ایستگاه ۲۳ — تمرین اصلاح حدس و گفتن خاستگاه

- نوع: `practice` · هسته: بله · زمان: ~۵′
- هدف: مفاهیم بخش دوم را در چند موقعیت متفاوت به‌کار ببر.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality-vs-origin`
- خطوط مکالمه: `s-first-meeting-01-l9` · `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `correction-origin-practice`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-p23-scene` — scene (کارت صحنه)
```yaml blk:blk-p23-scene
kind: scene
id: blk-p23-scene
titleFa: پنج تمرین کوتاه
bodyFa: در این‌جا چیز تازه‌ای آموزش داده نمی‌شود؛ فقط آموخته‌های بخش دوم را در موقعیت‌های تازه به‌کار می‌بری.
```

## بلوک 2 · `blk-p23-c1` — exercise (تمرین)
```yaml blk:blk-p23-c1
kind: exercise
id: blk-p23-c1
exerciseIds:
  - ex-fm01-p23-cloze-mo
  - ex-fm01-p23-cloze-dewa
  - ex-fm01-p23-response-iie
```

### سؤال `ex-fm01-p23-cloze-mo` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p23-cloze-mo
op: keep
id: ex-fm01-p23-cloze-mo
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: s-first-meeting-01-l9
difficulty: 1
promptFa: 'جای خالی را پر کن: «من هم ایرانی‌ام»'
promptJa: わたし___ イランじんです。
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
  - わたし
  - null
  - ' イランじんです。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は موضوع را مشخص می‌کند، نه معنی «هم».
  c: か سؤال می‌سازد.
production: null
feedback:
  f1Fa: این جمله می‌گوید «من هم» در همان دسته‌ام.
  f2HintFa: نشانه‌ای که معنی «هم» می‌دهد را انتخاب کن.
  f3ExplainFa: わたしも イランじんです = من هم ایرانی‌ام.
assessmentRole: practice
referenceBlockId: blk-g14-rule
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): نشانه‌ای که معنی «هم» می‌دهد را انتخاب کن.

### سؤال `ex-fm01-p23-cloze-dewa` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-p23-cloze-dewa
op: keep
id: ex-fm01-p23-cloze-dewa
type: cloze
targetSkill: grammar
targetConcept: gr-dewa-arimasen
assessesConcepts:
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: 'جای خالی را پر کن: «علی ژاپنی نیست»'
promptJa: アリさんは にほんじん___ ありません。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: では
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - アリさんは にほんじん
  - null
  - ' ありません。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد، نه منفی.
  c: か سؤال می‌سازد، نه منفی.
production: null
feedback:
  f1Fa: جمله منفی است.
  f2HintFa: بخش اول ترکیب منفی را انتخاب کن.
  f3ExplainFa: アリさんは にほんじんでは ありません = علی ژاپنی نیست.
assessmentRole: practice
referenceBlockId: blk-g16-rule
```
- هدف: `gr-dewa-arimasen`
- صوت: —
- Hint (F2): بخش اول ترکیب منفی را انتخاب کن.

### سؤال `ex-fm01-p23-response-iie` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p23-response-iie
op: keep
id: ex-fm01-p23-response-iie
type: produce-template
targetSkill: production
targetConcept: chrk-iie
assessesConcepts:
  - chrk-iie
  - gr-dewa-arimasen
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: پاسخ کاملِ رد حدس را با قطعات بساز.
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
    ja: いいえ
  - id: i2
    ja: ちゅうごくじん
  - id: i3
    ja: では
  - id: i4
    ja: ありません
acceptedChipOrder:
  - i1
  - i2
  - i3
  - i4
distractorRationaleFa: null
production: null
feedback:
  f1Fa: اول واژهٔ رد، بعد منفی مؤدبانه.
  f2HintFa: 'ترتیب: واژهٔ رد، ملیت، بخش اول منفی، بخش دوم منفی.'
  f3ExplainFa: いいえ、ちゅうごくじんでは ありません = نه، چینی نیستم.
assessmentRole: practice
referenceBlockId: blk-e17-card-iie
```
- هدف: `chrk-iie` + `gr-dewa-arimasen`
- صوت: —
- Hint (F2): ترتیب: واژهٔ رد، ملیت، بخش اول منفی، بخش دوم منفی.

## بلوک 3 · `blk-p23-c2` — exercise (تمرین)
```yaml blk:blk-p23-c2
kind: exercise
id: blk-p23-c2
exerciseIds:
  - ex-fm01-p23-meaning-nationality
  - ex-fm01-p23-prod-origin
```

### سؤال `ex-fm01-p23-meaning-nationality` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-p23-meaning-nationality
op: keep
id: ex-fm01-p23-meaning-nationality
type: meaning-select
targetSkill: grammar
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: s-first-meeting-01-l12
difficulty: 1
promptFa: この جمله دربارهٔ چیست؟
promptJa: かんこくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ملیت
  - id: b
    label: خاستگاه
  - id: c
    label: زبان
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: خاستگاه با から きました گفته می‌شود.
  c: زبان با 〜ご ساخته می‌شود که در این فصل هدف نیست.
production: null
feedback:
  f1Fa: این جمله دربارهٔ هویت ملی است، نه خاستگاه.
  f2HintFa: به بخش هویت ملی واژه دقت کن.
  f3ExplainFa: かんこくじんです = کره‌ای هستم — ملیت.
assessmentRole: practice
referenceBlockId: blk-n22-rule
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): به بخش هویت ملی واژه دقت کن.

### سؤال `ex-fm01-p23-prod-origin` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-p23-prod-origin
op: keep
id: ex-fm01-p23-prod-origin
type: produce-template
targetSkill: production
targetConcept: gr-kara-kimashita
assessesConcepts:
  - gr-kara-kimashita
lineRef: s-first-meeting-01-l12
difficulty: 2
promptFa: جملهٔ «از کره آمده‌ام» را با قطعات بساز.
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
  - id: z1
    ja: かんこく
  - id: z2
    ja: から
  - id: z3
    ja: きました
acceptedChipOrder:
  - z1
  - z2
  - z3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: مکان، نشانهٔ مبدأ، فعل.
  f2HintFa: 'ترتیب: مکان، نشانهٔ مبدأ، فعل.'
  f3ExplainFa: かんこくから きました = از کره آمده‌ام.
assessmentRole: practice
referenceBlockId: blk-g21-rule
```
- هدف: `gr-kara-kimashita`
- صوت: —
- Hint (F2): ترتیب: مکان، نشانهٔ مبدأ، فعل.

## بلوک 4 · `blk-p23-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-p23-wrap
kind: wrap-up
id: blk-p23-wrap
titleFa: اصلاح و خاستگاه
itemsFa:
  - برای رد مؤدبانه از いいえ استفاده کن و بعد اطلاعات درست را بگو.
  - برای خاستگاه از 〜から きました استفاده کن.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-18-integrate.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-3-nationality-origin
station:
  slug: stn-fm01-18-integrate
  type: integrate
  order: 24
  core: true
  prerequisites:
    - stn-fm01-17-practice
  lineRefs:
    - s-first-meeting-01-l10
    - s-first-meeting-01-l12
  objectiveCode: final-mission
  teachesConcepts: null
  estMinutes: 5
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: مأموریت پایانی — گفت‌وگوی واقعی و کوتاه
objectiveFa: به یک حدس اشتباه پاسخ بده، اطلاعات درست بده و گفت‌وگو را ادامه بده.
knowledge:
  taughtHere:
    - final-mission
  cumulativeBeforeCount: 329
  cumulativeCount: 288
---

# ایستگاه ۲۴ — مأموریت پایانی — گفت‌وگوی واقعی و کوتاه

- نوع: `integrate` · هسته: بله · زمان: ~۵′
- هدف: به یک حدس اشتباه پاسخ بده، اطلاعات درست بده و گفت‌وگو را ادامه بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-17-practice`
- خطوط مکالمه: `s-first-meeting-01-l10` · `s-first-meeting-01-l12`
- در این ایستگاه تدریس می‌شود: `final-mission`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-i24-scene` — scene (کارت صحنه)
```yaml blk:blk-i24-scene
kind: scene
id: blk-i24-scene
titleFa: موقعیت تازه
bodyFa: در یک دورهمی با شخص تازه‌ای آشنا شده‌ای. یک نفر ملیتت را اشتباه حدس می‌زند. با انتخاب یکی از پروفایل‌های تمرینی، پاسخ مناسب بده و اگر لازم است بگو از کجا آمده‌ای. اول خودت تلاش کن؛ قطعهٔ آماده و نمونهٔ پاسخ تا قبل از تلاش نمایش داده نمی‌شود.
```

## بلوک 2 · `blk-i24-correction` — character-scene (صحنهٔ ارتباطی)
```yaml blk:blk-i24-correction
kind: character-scene
id: blk-i24-correction
steps:
  - speaker: chr-yamada
    ja: ちゅうごくじんですか。
    reading: ちゅうごくじんですか
    fa: چینی هستی؟
  - speaker: user
    ja: いいえ。
    reading: いいえ
    fa: نه.
    userReply:
      kind: choice
      promptFa: برای رد مؤدبانهٔ این حدس، با چه واژه‌ای شروع می‌کنی؟
      options:
        - id: r1
          label: いいえ
        - id: r2
          label: はい
        - id: r3
          label: こんにちは
      correctOptionId: r1
```

گام‌های صحنه:

1. **یامادا**: ちゅうごくじんですか。［ちゅうごくじんですか］ — چینی هستی؟
2. **user**: いいえ。［いいえ］ — نه.
   - پاسخ کاربر (choice)

## بلوک 3 · `blk-i24-open` — exercise (تمرین)
```yaml blk:blk-i24-open
kind: exercise
id: blk-i24-open
exerciseIds:
  - ex-fm01-i24-open
```

### سؤال `ex-fm01-i24-open` — open-production () · d۲ · practice
```yaml ex:ex-fm01-i24-open
op: keep
id: ex-fm01-i24-open
type: open-production
targetSkill: production
targetConcept: self-intro-production
assessesConcepts:
  - self-intro-production
  - chrk-iie
  - gr-kara-kimashita
  - nationality-vs-origin
lineRef: null
difficulty: 2
promptFa: در این موقعیت تازه، خودت پاسخ بساز. اول بدون دیدن قطعه‌های آماده تلاش کن.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options: null
correctOptionId: null
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa: null
production:
  scenarioFa: 'در یک دورهمی، شخص تازه‌ای ملیتت را اشتباه حدس می‌زند. او می‌گوید: «تو چینی هستی، درست است؟» اما تو چینی نیستی. با استفاده از یکی از این سه پروفایل تمرینی پاسخ بده: ایرانی، ژاپنی یا کره‌ای. حدس اولیه باید با پروفایل انتخاب‌شده واقعاً اشتباه باشد. اگر لازم شد، بگو از کجا آمده‌ای.'
  modelAnswerJa: いいえ、わたしは イランじんです。イランから きました。
  modelAnswerFa: نه، من ایرانی هستم. از ایران آمده‌ام.
  checklistFa:
    - حدس اشتباه را با いいえ واضح رد کردم.
    - ملیت را با الگوی 〜じن بیان کردم.
    - خاستگاه را با 〜から きました گفتم.
    - پاسخم مؤدبانه و قابل‌فهم بود.
  hintFa: 'سه بخش را در نظر بگیر: رد مؤدبانه با いいえ، ملیت با نام کشور + じん، و خاستگاه با مکان + から きました.'
feedback:
  f1Fa: 'برای شروع، فقط رد مؤدبانه را بنویس: いいえ،…'
  f2HintFa: برای رد از いいえ استفاده کن؛ بعد ملیت درست را بگو.
  f3ExplainFa: 'یک شکل قابل‌قبول: いいえ、わたしは イランじんです。イランから きました。'
assessmentRole: practice
referenceBlockId: blk-i24-scene
```
- هدف: `self-intro-production` + `chrk-iie` · `gr-kara-kimashita` · `nationality-vs-origin`
- صوت: —
- Hint (F2): برای رد از いいえ استفاده کن؛ بعد ملیت درست را بگو.

## بلوک 4 · `blk-i24-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-i24-wrap
kind: wrap-up
id: blk-i24-wrap
titleFa: مأموریت کامل شد
itemsFa:
  - 'معیار موفقیت: انتقال معنی و استفادهٔ درست از الگوها؛ نه بازتولید دقیق یک متن از پیش نوشته‌شده.'
  - اگر فقط با دیدن قطعه‌های آماده می‌توانستی پاسخ بدهی، این مرحله را دوباره با تمرین شخصی تکرار کن.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-23-kanji.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-4-kanji
station:
  slug: stn-fm01-23-kanji
  type: kanji
  order: 25
  core: true
  prerequisites:
    - stn-fm01-nationality
    - stn-fm01-18-integrate
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l8
    - s-first-meeting-01-l10
  objectiveCode: kj-4eba
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - kj-rec-kj-4eba
    - kj-wri-kj-4eba
titleFa: کانجی 人 — انسان / شخص
objectiveFa: معنی 人 و خوانش آن را در واژه‌های ملیت همین فصل بشناس.
knowledge:
  taughtHere:
    - kj-4eba
  cumulativeBeforeCount: 330
  cumulativeCount: 288
---

# ایستگاه ۲۵ — کانجی 人 — انسان / شخص

- نوع: `kanji` · هسته: بله · زمان: ~۴′
- هدف: معنی 人 و خوانش آن را در واژه‌های ملیت همین فصل بشناس.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality` · `stn-fm01-18-integrate`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l8` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `kj-4eba`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-kj25-card-hito` — kanji-card (کارت کانجی)
```yaml blk:blk-kj25-card-hito
kind: kanji-card
id: blk-kj25-card-hito
kanjiId: kj-4eba
anchorWordIds:
  - voc-nihonjin
  - voc-chuugokujin
  - voc-iranjin
  - voc-kankokujin
noteFa: در واژه‌های ملیت این فصل، 人 به‌صورت じん خوانده می‌شود.
```
→ حقایق کانجی در `reference/kanji.md`

## بلوک 2 · `blk-kj25-ret-1` — exercise (تمرین)
```yaml blk:blk-kj25-ret-1
kind: exercise
id: blk-kj25-ret-1
exerciseIds:
  - ex-fm01-kj25-shape
  - ex-fm01-kj25-reading
```

### سؤال `ex-fm01-kj25-shape` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-kj25-shape
op: keep
id: ex-fm01-kj25-shape
type: meaning-select
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
lineRef: null
difficulty: 1
promptFa: این کانجی چه معنایی دارد؟
promptJa: 人
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: انسان / شخص
  - id: b
    label: کشور
  - id: c
    label: دانشگاه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: کشور = こく؛ این کانجی انسان است.
  c: دانشگاه = だいがく؛ ربطی به 人 ندارد.
production: null
feedback:
  f1Fa: این کانجی در واژه‌های ملیت این فصل هم دیده می‌شود.
  f2HintFa: در にほんじん و ちゅうごくじن، بخش آخر همین کانجی است.
  f3ExplainFa: 人 = انسان / شخص. در واژه‌های ملیت این فصل، じん خوانده می‌شود.
assessmentRole: practice
referenceBlockId: blk-kj25-card-hito
```
- هدف: `kj-4eba`
- صوت: —
- Hint (F2): در にほんじん و ちゅうごくじن، بخش آخر همین کانجی است.

### سؤال `ex-fm01-kj25-reading` — audio-meaning (شنیدن → معنی) · d۲ · practice
```yaml ex:ex-fm01-kj25-reading
op: keep
id: ex-fm01-kj25-reading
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
  b: にん خوانش دیگری است که در این واژه‌های ملیت به کار نمی‌رود.
  c: ひと خوانش مستقلِ 人 است، نه خوانش آن در این ترکیب.
production: null
feedback:
  f1Fa: به بخش آخر واژهٔ شنیده‌شده دقت کن.
  f2HintFa: در واژه‌های ملیت این فصل، خوانش مشترک را یاد گرفته‌ای.
  f3ExplainFa: にほんじん = ژاپنی؛ 人 این‌جا じん خوانده می‌شود. این خوانش را به همهٔ واژه‌ها تعمیم نده.
assessmentRole: practice
referenceBlockId: blk-kj25-card-hito
```
- هدف: `kj-4eba` + `voc-nihonjin`
- صوت: صوت مستقل واژه (voc-nihonjin)
- Hint (F2): در واژه‌های ملیت این فصل، خوانش مشترک را یاد گرفته‌ای.

## بلوک 3 · `blk-kj25-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-kj25-examples
kind: example-set
id: blk-kj25-examples
examples:
  - id: kj25-ex1
    role: anchor
    ja: にほんじん
    reading: にほんじん
    fa: ژاپنی — 人 در این واژه じん است.
    lineRef: s-first-meeting-01-l3
  - id: kj25-ex2
    role: varied
    ja: かんこくじん
    reading: かんこくじん
    fa: کره‌ای — 人 در این واژه هم じん است.
    lineRef: s-first-meeting-01-l10
```

## بلوک 4 · `blk-kj25-ret-2` — exercise (تمرین)
```yaml blk:blk-kj25-ret-2
kind: exercise
id: blk-kj25-ret-2
exerciseIds:
  - ex-fm01-kj25-cloze
  - ex-fm01-kj25-find
```

### سؤال `ex-fm01-kj25-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-kj25-cloze
op: keep
id: ex-fm01-kj25-cloze
type: cloze
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
  - voc-nihonjin
lineRef: s-first-meeting-01-l3
difficulty: 1
promptFa: 'جای خالی را پر کن: «ژاپنی»'
promptJa: にほん___
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じん
  - id: b
    label: さん
  - id: c
    label: です
correctOptionId: a
clozeTokens:
  - にほん
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه بخش واژهٔ ملیت.
  c: です پایان جمله است، نه بخش واژه.
production: null
feedback:
  f1Fa: بخش آخر واژهٔ ملیت، همان کانجی هدف است.
  f2HintFa: خوانش کانجی در این واژه را از خوانش‌های ملیت انتخاب کن.
  f3ExplainFa: にほんじん = ژاپنی — 人 به‌صورت じん.
assessmentRole: practice
referenceBlockId: blk-kj25-card-hito
```
- هدف: `kj-4eba` + `voc-nihonjin`
- صوت: —
- Hint (F2): خوانش کانجی در این واژه را از خوانش‌های ملیت انتخاب کن.

### سؤال `ex-fm01-kj25-find` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-kj25-find
op: keep
id: ex-fm01-kj25-find
type: response-select
targetSkill: vocab
targetConcept: kj-4eba
assessesConcepts:
  - kj-4eba
lineRef: null
difficulty: 1
promptFa: در کدام واژه کانجی 人 هست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: にほんじん
  - id: b
    label: だいがく
  - id: c
    label: ソラさん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: だいがく کانجی دیگری دارد، نه 人.
  c: さん پسوند کانایی است و کانجی 人 ندارد.
production: null
feedback:
  f1Fa: به شکل آخر واژه‌های ملیت نگاه کن.
  f2HintFa: کانجی 人 در واژه‌های ملیت دیده می‌شود.
  f3ExplainFa: にほんじن حاوی 人 است؛ だいがく و さん این کانجی را ندارند.
assessmentRole: practice
referenceBlockId: blk-kj25-card-hito
```
- هدف: `kj-4eba`
- صوت: —
- Hint (F2): کانجی 人 در واژه‌های ملیت دیده می‌شود.

## بلوک 5 · `blk-kj25-writing` — writing-practice (تمرین نوشتن)
```yaml blk:blk-kj25-writing
kind: writing-practice
id: blk-kj25-writing
characters:
  - 人
initialMode: guided
instructionsFa: کانجی 人 را با راهنمای ترتیب خط تمرین کن.
```

## بلوک 6 · `blk-kj25-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-kj25-wrap
kind: wrap-up
id: blk-kj25-wrap
titleFa: 人 در واژه‌های ملیت
itemsFa:
  - 人 = انسان / شخص.
  - در にほんじん، ちゅうごくじん، イランじん و かんこくじん، 人 به‌صورت じん خوانده می‌شود.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-kanji-kuni.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: mission-4-kanji
station:
  slug: stn-fm01-kanji-kuni
  type: kanji
  order: 26
  core: true
  prerequisites:
    - stn-fm01-23-kanji
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l10
  objectiveCode: kj-56fd
  teachesConcepts: null
  estMinutes: 4
  estLoad: medium
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems:
    - kj-rec-kj-56fd
    - kj-wri-kj-56fd
titleFa: کانجی 国 — کشور
objectiveFa: معنی 国 و خوانش آن را در واژه‌های همین فصل تشخیص بده.
knowledge:
  taughtHere:
    - kj-56fd
  cumulativeBeforeCount: 331
  cumulativeCount: 288
---

# ایستگاه ۲۶ — کانجی 国 — کشور

- نوع: `kanji` · هسته: بله · زمان: ~۴′
- هدف: معنی 国 و خوانش آن را در واژه‌های همین فصل تشخیص بده.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-23-kanji`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `kj-56fd`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-kj26-card-kuni` — kanji-card (کارت کانجی)
```yaml blk:blk-kj26-card-kuni
kind: kanji-card
id: blk-kj26-card-kuni
kanjiId: kj-56fd
anchorWordIds:
  - voc-chuugokujin
  - voc-kankokujin
noteFa: 国 در かんこく به شکل こく و در ちゅうごく به شکل ごく شنیده می‌شود.
```
→ حقایق کانجی در `reference/kanji.md`

## بلوک 2 · `blk-kj26-ret-1` — exercise (تمرین)
```yaml blk:blk-kj26-ret-1
kind: exercise
id: blk-kj26-ret-1
exerciseIds:
  - ex-fm01-kj26-shape
  - ex-fm01-kj26-reading
```

### سؤال `ex-fm01-kj26-shape` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-kj26-shape
op: keep
id: ex-fm01-kj26-shape
type: meaning-select
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
lineRef: null
difficulty: 1
promptFa: این کانجی چه معنایی دارد؟
promptJa: 国
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دانشگاه
  - id: b
    label: کشور
  - id: c
    label: استاد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دانشگاه = だいがく؛ این کانجی کشور است.
  c: استاد = せんせい؛ ربطی به 国 ندارد.
production: null
feedback:
  f1Fa: این کانجی در واژه‌های کره و چین این فصل هم دیده می‌شود.
  f2HintFa: در かんこく و ちゅうごく، بخش اول همین کانجی است.
  f3ExplainFa: 国 = کشور؛ در واژه‌های این فصل همین معنی را دارد.
assessmentRole: practice
referenceBlockId: blk-kj26-card-kuni
```
- هدف: `kj-56fd`
- صوت: —
- Hint (F2): در かんこく و ちゅうごく، بخش اول همین کانجی است.

### سؤال `ex-fm01-kj26-reading` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-fm01-kj26-reading
op: keep
id: ex-fm01-kj26-reading
type: cloze
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 2
promptFa: خوانش آوایی 国 در かんこく کدام است؟
promptJa: かんこく
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: こく
  - id: b
    label: ごく
  - id: c
    label: くに
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ごく خوانش 国 در ちゅうごく است، نه در かんこく.
  c: くに خوانش مستقلِ 国 است، نه خوانش آن در این واژه.
production: null
feedback:
  f1Fa: به بخش دوم واژهٔ کره دقت کن.
  f2HintFa: خوانش کانجی کشور در این واژه را از گزینه‌ها انتخاب کن.
  f3ExplainFa: かんこく = کره؛ 国 این‌جا こく خوانده می‌شود. در ちゅうごく به شکل ごく شنیده می‌شود.
assessmentRole: practice
referenceBlockId: blk-kj26-card-kuni
```
- هدف: `kj-56fd` + `voc-kankokujin`
- صوت: —
- Hint (F2): خوانش کانجی کشور در این واژه را از گزینه‌ها انتخاب کن.

## بلوک 3 · `blk-kj26-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-kj26-examples
kind: example-set
id: blk-kj26-examples
examples:
  - id: kj26-ex1
    role: anchor
    ja: かんこく
    reading: かんこく
    fa: کره — 国 این‌جا こく.
    lineRef: s-first-meeting-01-l10
  - id: kj26-ex2
    role: varied
    ja: ちゅうごく
    reading: ちゅうごく
    fa: چین — 国 این‌جا ごく.
    lineRef: s-first-meeting-01-l5
```

## بلوک 4 · `blk-kj26-ret-2` — exercise (تمرین)
```yaml blk:blk-kj26-ret-2
kind: exercise
id: blk-kj26-ret-2
exerciseIds:
  - ex-fm01-kj26-find
  - ex-fm01-kj26-cloze
```

### سؤال `ex-fm01-kj26-find` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-kj26-find
op: keep
id: ex-fm01-kj26-find
type: response-select
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
lineRef: null
difficulty: 1
promptFa: در کدام واژه کانجی 国 هست؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かんこくじん
  - id: b
    label: にほんじん
  - id: c
    label: ソラさん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: にほんじん حاوی 国 نیست.
  c: さん پسوند کانایی است و کانجی 国 ندارد.
production: null
feedback:
  f1Fa: به شکل واژه‌های کره و چین نگاه کن.
  f2HintFa: کانجی 国 در かんこく و ちゅうごく دیده می‌شود.
  f3ExplainFa: かんこくじん حاوی 国 است؛ にほんじんと さん این کانجی را ندارند.
assessmentRole: practice
referenceBlockId: blk-kj26-card-kuni
```
- هدف: `kj-56fd`
- صوت: —
- Hint (F2): کانجی 国 در かんこく و ちゅうごく دیده می‌شود.

### سؤال `ex-fm01-kj26-cloze` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-kj26-cloze
op: keep
id: ex-fm01-kj26-cloze
type: cloze
targetSkill: vocab
targetConcept: kj-56fd
assessesConcepts:
  - kj-56fd
  - voc-kankokujin
lineRef: s-first-meeting-01-l10
difficulty: 1
promptFa: در واژهٔ かんこくじん، کانجی 国 چه بخشی از معنی را می‌سازد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: کشور
  - id: b
    label: اهل
  - id: c
    label: مردم
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اهل = じん؛ این بخش دوم واژه است.
  c: مردم در این واژه با じن بیان می‌شود، نه 国.
production: null
feedback:
  f1Fa: به دو بخش واژه دقت کن.
  f2HintFa: بخش اول واژه را از بخش دوم جدا کن.
  f3ExplainFa: 国 = کشور؛ じん = اهل. かんこくじん = اهل کره.
assessmentRole: practice
referenceBlockId: blk-kj26-card-kuni
```
- هدف: `kj-56fd` + `voc-kankokujin`
- صوت: —
- Hint (F2): بخش اول واژه را از بخش دوم جدا کن.

## بلوک 5 · `blk-kj26-writing` — writing-practice (تمرین نوشتن)
```yaml blk:blk-kj26-writing
kind: writing-practice
id: blk-kj26-writing
characters:
  - 国
initialMode: guided
instructionsFa: کانجی 国 را با راهنمای ترتیب خط تمرین کن.
```

## بلوک 6 · `blk-kj26-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-kj26-wrap
kind: wrap-up
id: blk-kj26-wrap
titleFa: 国، کشور
itemsFa:
  - 国 = کشور.
  - 'خوانش 国 را به همهٔ ترکیب‌ها تعمیم نده: در かんこく → こく، در ちゅうごく → ごく.'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-opt-countries.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: optional-practice
station:
  slug: stn-fm01-opt-countries
  type: deepdive
  order: 27
  core: false
  prerequisites:
    - stn-fm01-nationality
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l5
    - s-first-meeting-01-l10
  objectiveCode: country-pattern
  teachesConcepts:
    - country-pattern
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: گسترش الگوی کشور و ملیت (اختیاری)
objectiveFa: الگوی «نام کشور + じん» را روی چند نمونهٔ تازه ببین.
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 332
  cumulativeCount: 287
---

# ایستگاه ۲۷ — گسترش الگوی کشور و ملیت (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۴′
- هدف: الگوی «نام کشور + じん» را روی چند نمونهٔ تازه ببین.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-nationality`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l5` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-od27-scene` — scene (کارت صحنه)
```yaml blk:blk-od27-scene
kind: scene
id: blk-od27-scene
titleFa: یک الگو، چند کشور
bodyFa: 'آمریکا را به‌عنوان نمونهٔ تازه ببین: アメリカじん = آمریکایی. همین الگو را در にほんじん و かんこくじん هم دیده‌ای. にほんご فقط به‌عنوان واژهٔ آشنایی معرفی می‌شود؛ ご در این ایستگاه هدف آموزشی نیست.'
```

## بلوک 2 · `blk-od27-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-od27-examples
kind: example-set
id: blk-od27-examples
examples:
  - id: od27-ex1
    role: reading
    ja: アメリカじん
    reading: アメリカじん
    fa: آمریکایی
  - id: od27-ex2
    role: reading
    ja: にほんご
    reading: にほんご
    fa: زبان ژاپنی (واژهٔ آشنایی)
  - id: od27-ex3
    role: varied
    ja: かんこくじん
    reading: かんこくじん
    fa: کره‌ای
```

## بلوک 3 · `blk-od27-drill-1` — exercise (تمرین)
```yaml blk:blk-od27-drill-1
kind: exercise
id: blk-od27-drill-1
exerciseIds:
  - ex-fm01-od27-resp
  - ex-fm01-od27-meaning
```

### سؤال `ex-fm01-od27-resp` — response-select (پاسخ موقعیتی) · d۱ · practice
```yaml ex:ex-fm01-od27-resp
op: keep
id: ex-fm01-od27-resp
type: response-select
targetSkill: grammar
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 1
promptFa: با الگوی 〜じん، «آمریکایی» چطور ساخته می‌شود؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: アメリカじん
  - id: b
    label: アメリカさん
  - id: c
    label: アメリカです
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: さん پسوند خطاب است، نه بخش ملیت.
  c: です پایان جمله است، نه بخش واژهٔ ملیت.
production: null
feedback:
  f1Fa: برای ملیت، じん بعد از نام کشور می‌آید.
  f2HintFa: نام کشور + じん.
  f3ExplainFa: アメリカじん = آمریکایی — همان الگوی にほんじん و かんこくじん.
assessmentRole: practice
referenceBlockId: blk-od27-scene
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): نام کشور + じん.

### سؤال `ex-fm01-od27-meaning` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-od27-meaning
op: keep
id: ex-fm01-od27-meaning
type: meaning-select
targetSkill: vocab
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: アメリカじん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: آمریکایی
  - id: b
    label: ژاپنی
  - id: c
    label: کره‌ای
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ژاپنی = にほんじん.
  c: کره‌ای = かんこくじん.
production: null
feedback:
  f1Fa: نام کشور، آمریکا است.
  f2HintFa: بخش دوم، じん = اهل.
  f3ExplainFa: アメリカじん = آمریکایی (اهل آمریکا).
assessmentRole: practice
referenceBlockId: blk-od27-scene
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): بخش دوم، じん = اهل.

## بلوک 4 · `blk-od27-rule` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-od27-rule
kind: rule-step
id: blk-od27-rule
role: explain
titleFa: الگو
bodyFa: نام کشور + じん = ملیت. アメリカ + じん = آمریکایی.
miniTable:
  headers:
    - نام کشور
    - +
    - じん
    - =
  rows:
    - - アメリカ
      - +
      - じん
      - アメリカじん
    - - にほん
      - +
      - じん
      - にほんじん
  dir: rtl
```

## بلوک 5 · `blk-od27-drill-2` — exercise (تمرین)
```yaml blk:blk-od27-drill-2
kind: exercise
id: blk-od27-drill-2
exerciseIds:
  - ex-fm01-od27-prod
```

### سؤال `ex-fm01-od27-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od27-prod
op: keep
id: ex-fm01-od27-prod
type: produce-template
targetSkill: production
targetConcept: country-pattern
assessesConcepts:
  - country-pattern
lineRef: null
difficulty: 2
promptFa: جملهٔ «من آمریکایی‌ام» را با قطعات بساز.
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
  - id: a1
    ja: わたしは
  - id: a2
    ja: アメリカじん
  - id: a3
    ja: です
acceptedChipOrder:
  - a1
  - a2
  - a3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع + ملیت + پایان‌بندی.
  f2HintFa: 'سه بخش را به ترتیب بچین: موضوع، ملیت، پایان‌بندی.'
  f3ExplainFa: わたしは アメリカじんです = من آمریکایی‌ام.
assessmentRole: practice
referenceBlockId: blk-od27-scene
```
- هدف: `country-pattern`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین: موضوع، ملیت، پایان‌بندی.

## بلوک 6 · `blk-od27-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od27-wrap
kind: wrap-up
id: blk-od27-wrap
titleFa: الگوی کشور
itemsFa:
  - الگوی «نام کشور + じん» را برای کشورهای دیگر هم استفاده کن.
  - この ایستگاه اختیاری است.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-opt-jobs.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: optional-practice
station:
  slug: stn-fm01-opt-jobs
  type: deepdive
  order: 28
  core: false
  prerequisites:
    - stn-fm01-02-vocab
    - stn-fm01-kanji-kuni
  lineRefs:
    - s-first-meeting-01-l8
  objectiveCode: jobs-recognition
  teachesConcepts:
    - jobs-recognition
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: شغل‌ها و معرفی نقش (اختیاری)
objectiveFa: چند واژهٔ شغلی را برای شناخت بیشتر ببین.
knowledge:
  taughtHere:
    - jobs-recognition
  cumulativeBeforeCount: 332
  cumulativeCount: 288
---

# ایستگاه ۲۸ — شغل‌ها و معرفی نقش (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۴′
- هدف: چند واژهٔ شغلی را برای شناخت بیشتر ببین.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-02-vocab` · `stn-fm01-kanji-kuni`
- خطوط مکالمه: `s-first-meeting-01-l8`
- در این ایستگاه تدریس می‌شود: `jobs-recognition`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-od28-scene` — scene (کارت صحنه)
```yaml blk:blk-od28-scene
kind: scene
id: blk-od28-scene
titleFa: چهار نقش شغلی
bodyFa: この واژه‌ها را فقط برای شناخت بیشتر ببین؛ پیش‌نیاز مسیر اصلی نیستند. エンジニア = مهندس، かいしゃいん = کارمند شرکت、がくせい = دانشجو、だいがくの せんせい = استاد دانشگاه.
```

## بلوک 2 · `blk-od28-examples` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-od28-examples
kind: example-set
id: blk-od28-examples
examples:
  - id: od28-ex1
    role: anchor
    ja: エンジニア
    reading: エンジニア
    fa: مهندس
  - id: od28-ex2
    role: varied
    ja: かいしゃいん
    reading: かいしゃいん
    fa: کارمند شرکت
  - id: od28-ex3
    role: varied
    ja: がくせい
    reading: がくせい
    fa: دانشجو
```

## بلوک 3 · `blk-od28-drill` — exercise (تمرین)
```yaml blk:blk-od28-drill
kind: exercise
id: blk-od28-drill
exerciseIds:
  - ex-fm01-od28-engineer
  - ex-fm01-od28-office
  - ex-fm01-od28-gakusee
  - ex-fm01-od28-prod
```

### سؤال `ex-fm01-od28-engineer` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-od28-engineer
op: keep
id: ex-fm01-od28-engineer
type: meaning-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts:
  - jobs-recognition
lineRef: null
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: エンジニア
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مهندس
  - id: b
    label: معلم
  - id: c
    label: دانشجو
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: معلم = せんせい.
  c: دانشجو = がくせい.
production: null
feedback:
  f1Fa: این واژه یک شغل است.
  f2HintFa: این واژه یک شغل فنی است.
  f3ExplainFa: エンジニア = مهندس (واژهٔ خارجی کاتاکانا).
assessmentRole: practice
referenceBlockId: blk-od28-scene
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): این واژه یک شغل فنی است.

### سؤال `ex-fm01-od28-office` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-od28-office
op: keep
id: ex-fm01-od28-office
type: meaning-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts:
  - jobs-recognition
lineRef: null
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: かいしゃいん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دانشجو
  - id: b
    label: کارمند شرکت
  - id: c
    label: استاد
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دانشجو = がくせい.
  c: استاد = せんせい.
production: null
feedback:
  f1Fa: این واژه یک شغل است.
  f2HintFa: این واژه یک شغل اداری است.
  f3ExplainFa: かいしゃいん = کارمند شرکت.
assessmentRole: practice
referenceBlockId: blk-od28-scene
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): این واژه یک شغل اداری است.

### سؤال `ex-fm01-od28-gakusee` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-fm01-od28-gakusee
op: keep
id: ex-fm01-od28-gakusee
type: meaning-select
targetSkill: vocab
targetConcept: jobs-recognition
assessesConcepts:
  - jobs-recognition
lineRef: null
difficulty: 1
promptFa: この واژه چه معنایی دارد؟
promptJa: がくせい
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: مهندس
  - id: b
    label: معلم
  - id: c
    label: دانشجو
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: مهندس = エンジニア.
  b: معلم = せんせい.
production: null
feedback:
  f1Fa: این واژه یک نقش آموزشی است.
  f2HintFa: این واژه برای نقش آموزشی استفاده می‌شود.
  f3ExplainFa: がくせい = دانشجو.
assessmentRole: practice
referenceBlockId: blk-od28-scene
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): این واژه برای نقش آموزشی استفاده می‌شود.

### سؤال `ex-fm01-od28-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-od28-prod
op: keep
id: ex-fm01-od28-prod
type: produce-template
targetSkill: production
targetConcept: jobs-recognition
assessesConcepts:
  - jobs-recognition
lineRef: null
difficulty: 2
promptFa: جملهٔ «من مهندسم» را با قطعات بساز.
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
  - id: j1
    ja: わたしは
  - id: j2
    ja: エンジニア
  - id: j3
    ja: です
acceptedChipOrder:
  - j1
  - j2
  - j3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع + شغل + پایان‌بندی.
  f2HintFa: 'سه بخش را به ترتیب بچین: موضوع، شغل، پایان‌بندی.'
  f3ExplainFa: わたしは エンジニアです = من مهندسم.
assessmentRole: practice
referenceBlockId: blk-od28-scene
```
- هدف: `jobs-recognition`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین: موضوع، شغل، پایان‌بندی.

## بلوک 4 · `blk-od28-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-od28-wrap
kind: wrap-up
id: blk-od28-wrap
titleFa: شغل‌ها
itemsFa:
  - エンジニア = مهندس · かいしゃいん = کارمند شرکت · がくせい = دانشجو.
  - この واژه‌ها پیش‌نیاز مسیر اصلی نیستند.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-opt-review-desu.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: optional-practice
station:
  slug: stn-fm01-opt-review-desu
  type: review
  order: 29
  core: false
  prerequisites:
    - stn-fm01-03-grammar-desu
    - stn-fm01-04-structure
    - stn-fm01-05-grammar-qa
  lineRefs:
    - s-first-meeting-01-l3
    - s-first-meeting-01-l6
  objectiveCode: review-desu
  teachesConcepts:
    - review-desu
  estMinutes: 3
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین کوتاه は و です (اختیاری)
objectiveFa: سه تمرین کوتاه برای تشخیص موضوع، ساخت جمله و حذف اختیاری موضوع.
knowledge:
  taughtHere:
    - review-desu
  cumulativeBeforeCount: 333
  cumulativeCount: 288
---

# ایستگاه ۲۹ — تمرین کوتاه は و です (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۳′
- هدف: سه تمرین کوتاه برای تشخیص موضوع، ساخت جمله و حذف اختیاری موضوع.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-03-grammar-desu` · `stn-fm01-04-structure` · `stn-fm01-05-grammar-qa`
- خطوط مکالمه: `s-first-meeting-01-l3` · `s-first-meeting-01-l6`
- در این ایستگاه تدریس می‌شود: `review-desu`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-or29-scene` — scene (کارت صحنه)
```yaml blk:blk-or29-scene
kind: scene
id: blk-or29-scene
titleFa: سه تمرین کوتاه
bodyFa: この تمرین‌ها فقط برای تثبیت は و です هستند؛ چیز تازه‌ای آموزش داده نمی‌شود.
```

## بلوک 2 · `blk-or29-drill` — exercise (تمرین)
```yaml blk:blk-or29-drill
kind: exercise
id: blk-or29-drill
exerciseIds:
  - ex-fm01-or29-ha
  - ex-fm01-or29-prod
  - ex-fm01-or29-omit
```

### سؤال `ex-fm01-or29-ha` — cloze (جای‌خالی الگو) · d۱ · practice
```yaml ex:ex-fm01-or29-ha
op: keep
id: ex-fm01-or29-ha
type: cloze
targetSkill: grammar
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: null
difficulty: 1
promptFa: 'جای خالی را پر کن: «سورا چینی است»'
promptJa: ソラさん___ ちゅうごくじんです。
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: は
  - id: b
    label: も
  - id: c
    label: か
correctOptionId: a
clozeTokens:
  - ソラさん
  - null
  - ' ちゅうごくじんです。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: も معنی «هم» می‌دهد.
  c: か سؤال می‌سازد.
production: null
feedback:
  f1Fa: بعد از نام، نشانهٔ موضوع می‌آید.
  f2HintFa: この نشانه در این نقش «وا» خوانده می‌شود.
  f3ExplainFa: ソラさんは ちゅうごくじんです = سورا چینی است.
assessmentRole: practice
referenceBlockId: blk-or29-scene
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): この نشانه در این نقش «وا» خوانده می‌شود.

### سؤال `ex-fm01-or29-prod` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۲ · practice
```yaml ex:ex-fm01-or29-prod
op: keep
id: ex-fm01-or29-prod
type: produce-template
targetSkill: production
targetConcept: gr-desu-identity
assessesConcepts:
  - gr-desu-identity
lineRef: null
difficulty: 2
promptFa: جملهٔ «سورا چینی است» را با قطعات بساز.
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
  - id: v1
    ja: ソラさんは
  - id: v2
    ja: ちゅうごくじん
  - id: v3
    ja: です
acceptedChipOrder:
  - v1
  - v2
  - v3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: موضوع + ملیت + پایان‌بندی.
  f2HintFa: 'سه بخش را به ترتیب بچین: نام با پسوند، ملیت، پایان‌بندی.'
  f3ExplainFa: ソラさんは ちゅうごくじんです = سورا چینی است.
assessmentRole: practice
referenceBlockId: blk-or29-scene
```
- هدف: `gr-desu-identity`
- صوت: —
- Hint (F2): سه بخش را به ترتیب بچین: نام با پسوند، ملیت، پایان‌بندی.

### سؤال `ex-fm01-or29-omit` — response-select (پاسخ موقعیتی) · d۲ · practice
```yaml ex:ex-fm01-or29-omit
op: keep
id: ex-fm01-or29-omit
type: response-select
targetSkill: structure
targetConcept: sov-bridge-persian
assessesConcepts:
  - sov-bridge-persian
lineRef: null
difficulty: 2
promptFa: اگر از بافت معلوم باشد گوینده دربارهٔ خودش حرف می‌زند، کدام جمله طبیعی است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: イランじんです。
  - id: b
    label: ソラさんは イランじんです。
  - id: c
    label: わたしソラ イランじんです。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: この جمله موضوع را سورا می‌کند، نه گوینده.
  c: この ترکیب از نظر دستوری درست نیست.
production: null
feedback:
  f1Fa: وقتی موضوع معلوم است، می‌توان わたしは را حذف کرد.
  f2HintFa: جمله‌ای که نام شخص سوم را وارد می‌کند، با این باقت نمی‌خواند.
  f3ExplainFa: イランじんです در این بافت طبیعی است؛ حذف موضوع ممکن است، اما اجباری نیست.
assessmentRole: practice
referenceBlockId: blk-or29-scene
```
- هدف: `sov-bridge-persian`
- صوت: —
- Hint (F2): جمله‌ای که نام شخص سوم را وارد می‌کند، با این باقت نمی‌خواند.

## بلوک 3 · `blk-or29-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-or29-wrap
kind: wrap-up
id: blk-or29-wrap
titleFa: مرور は و です
itemsFa:
  - は موضوع را مشخص می‌کند؛ です جمله را خبری و مؤدبانه می‌کند.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-fm01-opt-drill.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: first-meeting-01
unit: optional-practice
station:
  slug: stn-fm01-opt-drill
  type: review
  order: 30
  core: false
  prerequisites:
    - stn-fm01-05-grammar-qa
    - stn-fm01-desune
    - stn-fm01-12-grammar-mo
    - stn-fm01-13-grammar-dewa
    - stn-fm01-nationality-vs-origin
  lineRefs:
    - s-first-meeting-01-l5
    - s-first-meeting-01-l7
    - s-first-meeting-01-l9
    - s-first-meeting-01-l10
  objectiveCode: drill-discrimination
  teachesConcepts:
    - drill-discrimination
  estMinutes: 4
  estLoad: light
  completion:
    kind: task_completed
  mastery:
    threshold: 0.6
  introducesGlyphs: null
  fsrsItems: []
titleFa: تمرین تمایزهای دشوار (اختیاری)
objectiveFa: چند تمایز دشوار این فصل را در چهار سؤال کوتاه تمرین کن.
knowledge:
  taughtHere:
    - drill-discrimination
  cumulativeBeforeCount: 334
  cumulativeCount: 288
---

# ایستگاه ۳۰ — تمرین تمایزهای دشوار (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۴′
- هدف: چند تمایز دشوار این فصل را در چهار سؤال کوتاه تمرین کن.
- پیش‌نیازها (محافظت‌شده): `stn-fm01-05-grammar-qa` · `stn-fm01-desune` · `stn-fm01-12-grammar-mo` · `stn-fm01-13-grammar-dewa` · `stn-fm01-nationality-vs-origin`
- خطوط مکالمه: `s-first-meeting-01-l5` · `s-first-meeting-01-l7` · `s-first-meeting-01-l9` · `s-first-meeting-01-l10`
- در این ایستگاه تدریس می‌شود: `drill-discrimination`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-or30-scene` — scene (کارت صحنه)
```yaml blk:blk-or30-scene
kind: scene
id: blk-or30-scene
titleFa: چهار تمایز
bodyFa: ですکا در برابر ですね، は در برابر も، ملیت در برابر خاستگاه، و صدای ん — هر سؤال فقط یک مهارت را می‌سنجد.
```

## بلوک 2 · `blk-or30-drill` — exercise (تمرین)
```yaml blk:blk-or30-drill
kind: exercise
id: blk-or30-drill
exerciseIds:
  - ex-fm01-or30-desuka
  - ex-fm01-or30-ha-mo
  - ex-fm01-or30-origin
  - ex-fm01-or30-n
```

### سؤال `ex-fm01-or30-desuka` — response-select (پاسخ موقعیتی) · d۳ · practice
```yaml ex:ex-fm01-or30-desuka
op: keep
id: ex-fm01-or30-desuka
type: response-select
targetSkill: grammar
targetConcept: desune-confirmation
assessesConcepts:
  - desune-confirmation
lineRef: null
difficulty: 3
promptFa: می‌خواهی چیزی را که فهمیده‌ای تأیید کنی، نه سؤال مستقیم بپرسی. کدام پایان مناسب است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ですね
  - id: b
    label: ですか
  - id: c
    label: です
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ですか سؤال مستقیم است، نه تأیید.
  c: です جملهٔ خبری است و تأیید نمی‌سازد.
production: null
feedback:
  f1Fa: تأیید با ね ساخته می‌شود.
  f2HintFa: سؤال مستقیم با か ساخته می‌شود.
  f3ExplainFa: ですね تأیید می‌کند؛ ですか سؤال می‌سازد.
assessmentRole: practice
referenceBlockId: blk-or30-scene
```
- هدف: `desune-confirmation`
- صوت: —
- Hint (F2): سؤال مستقیم با か ساخته می‌شود.

### سؤال `ex-fm01-or30-ha-mo` — cloze (جای‌خالی الگو) · d۳ · practice
```yaml ex:ex-fm01-or30-ha-mo
op: keep
id: ex-fm01-or30-ha-mo
type: cloze
targetSkill: grammar
targetConcept: gr-mo
assessesConcepts:
  - gr-mo
lineRef: null
difficulty: 3
promptFa: 'جای خالی را پر کن: «کیم هم چینی است؟»'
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
  - ' ちゅうごくじんですか。'
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: は معنی «هم» نمی‌دهد.
  c: か سؤال می‌سازد و در این جایگاه نمی‌نشیند.
production: null
feedback:
  f1Fa: برای معنی «هم» از も استفاده کن.
  f2HintFa: は موضوع را مشخص می‌کند، نه «هم».
  f3ExplainFa: キムさんも ちゅうごくじんですか = کیم هم چینی است؟
assessmentRole: practice
referenceBlockId: blk-or30-scene
```
- هدف: `gr-mo`
- صوت: —
- Hint (F2): は موضوع را مشخص می‌کند، نه «هم».

### سؤال `ex-fm01-or30-origin` — response-select (پاسخ موقعیتی) · d۳ · practice
```yaml ex:ex-fm01-or30-origin
op: keep
id: ex-fm01-or30-origin
type: response-select
targetSkill: grammar
targetConcept: nationality-vs-origin
assessesConcepts:
  - nationality-vs-origin
lineRef: null
difficulty: 3
promptFa: کدام جمله دربارهٔ خاستگاه است، نه ملیت؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かんこくから きました。
  - id: b
    label: かんこくじんです。
  - id: c
    label: ちゅうごくじんですか。
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: この جمله دربارهٔ ملیت است.
  c: この جمله سؤال دربارهٔ ملیت است، نه خاستگاه.
production: null
feedback:
  f1Fa: به から きました دقت کن.
  f2HintFa: خاستگاه با から きました گفته می‌شود.
  f3ExplainFa: かんこくから きました = از کره آمده‌ام — خاستگاه.
assessmentRole: practice
referenceBlockId: blk-or30-scene
```
- هدف: `nationality-vs-origin`
- صوت: —
- Hint (F2): خاستگاه با から きました گفته می‌شود.

### سؤال `ex-fm01-or30-n` — listen-minimal-pair (جفت کمینهٔ شنیداری) · d۳ · practice
```yaml ex:ex-fm01-or30-n
op: keep
id: ex-fm01-or30-n
type: listen-minimal-pair
targetSkill: listening
targetConcept: voc-kankokujin
assessesConcepts:
  - listen-mora-n
lineRef: null
difficulty: 3
promptFa: 'گوش بده: کدام شکل کامل را شنیدی؟'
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
    label: かんこくじん
  - id: c
    label: かんこじん
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: かここじん مورای ん را جا انداخته.
  c: かんこじん مورای く را جا انداخته.
production: null
feedback:
  f1Fa: شنیده‌شده شش مورا داشت؛ مورای ん و く کامل بودند.
  f2HintFa: شکل ناقصی که ん یا く را حذف کرده انتخاب نکن.
  f3ExplainFa: かんこくじん = کره‌ای — کامل.
assessmentRole: practice
referenceBlockId: blk-or30-scene
```
- هدف: `voc-kankokujin` + `listen-mora-n`
- صوت: صوت مستقل واژه (voc-kankokujin)
- Hint (F2): شکل ناقصی که ん یا く را حذف کرده انتخاب نکن.

## بلوک 3 · `blk-or30-wrap` — wrap-up (جمع‌بندی)
```yaml blk:blk-or30-wrap
kind: wrap-up
id: blk-or30-wrap
titleFa: تمایزها
itemsFa:
  - تمایزها را با باکت و ساختار تشخیص بده، نه فقط با آهنگ صدا.
```


<!-- ==== /SECTION ==== -->
