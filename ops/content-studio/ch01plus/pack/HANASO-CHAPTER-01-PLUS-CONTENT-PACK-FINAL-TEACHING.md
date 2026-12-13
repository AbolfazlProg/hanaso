# HANASO — CHAPTER 01+ CONTENT PACK (single-file bundle)

> **FINAL-TEACHING REVISION — applied to the project on 2026-12-14.** This pack is the OFFICIAL Content Studio export of chapter `kana-expansion-01` AFTER the 24 documented teaching-text corrections of the owner's «فصل اول پلاس» mission (registry/prerequisites unchanged; digests re-bound to the fixed source — see the Source Binding below and ops/checkpoints/ for the full change list). Applied through the official pipeline: validate → apply → re-extract → re-generate → round-trip byte-identical.

<!-- ==== SECTION: HEADER ==== -->
- بسته: HANASO-CONTENT-PACK/1.0 · فصل: `kana-expansion-01`
- gitCommit: `73d57ab0b16f568e5b22ef771e93c58dc54b4e4e` · sourceDigest: `8aac91c1a5d3e87083850b7b5263352cb61141e670e9bf51f85222f2bc09eb37` · registryDigest: `dc0b2658` · payloadDigest: `ab0d09ad6383fbbfc067bd308e847dbeb9438d46b11f5a1296df3f207ec6c96b`
- این فایل = کل بسته در یک فایل (README + manifest + reference + ۲۸ ایستگاه). نشانه‌های `SECTION` برای شکافتن ماشینی است — آن‌ها را حذف نکن.
<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: README.md ==== -->

---
schemaVersion: 1
doc: README
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
audience: مدل نویسندهٔ خارجی (بازطراحی محتوای آموزشی فارسی و منطق سؤال‌ها)
---

# دستورالعمل مدل نویسنده — فصل ۰۱+ «بسطِ نوشتار: داکوتن، هان‌داکوتن و یُوئون» (kana-expansion-01)

تو مدل نویسندهٔ فارسیِ متخصص آموزش ژاپنی هستی. مأموریت تو **بازطراحی محتوای آموزشی** این فصل است: توضیحات فارسیِ قواعد داکوتن، هان‌داکوتن و یُوئون، متن کارت‌های صحنه و مثال‌ها، Hintها و بازخوردها — نه ویرایش ادبی سطحی. تو به کد، GitHub، دیتابیس یا Production دسترسی نداری؛ فقط همین بسته را می‌بینی و نسخهٔ بازنویسی‌شدهٔ همین بسته را تحویل می‌دهی.

## ۱) آنچه محافظت‌شده است — هرگز تغییر نده

- **شناسه‌های سیستمی**: `stn-*`، `blk-*`، `ex-*`، `kn-*` (کانا)، `s-kana-expansion-01-l*`، شناسه‌های FSRS (`kn-rec-*` و مشابه) و شناسهٔ گزینه‌ها (`options[].id`).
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
- **یا**: فایل تجمیعی `HANASO-CHAPTER-01-PLUS-CONTENT-PACK.md` را با همان نشانه‌های تقسیم (`<!-- ==== SECTION: <path> ==== -->`) برگردان — سیستم آن را به فایل‌ها می‌شکافد.
- YAMLها باید معتبر بمانند؛ بلوک‌های `yaml ex:...` را حذف یا ادغام نکن.
- در انتهای فایل تجمیعیِ برگشتی، یک بخش `proposed_new_content` اضافه کن و هر مطلبِ نو (واژه/گرامر/کانجی/مثال خارج از محدوده) را فقط همان‌جا بنویس.
- هیچ درصد، امتیاز یا رتبه‌بندی ساختگی اضافه نکن؛ ناوبری و رفتار درس را تغییر نده.

## ۵) اتصال منبع (Source Binding)

این بسته به نسخهٔ مشخصی از محتوای مخزن گره خورده است:

```yaml
gitCommit: 73d57ab0b16f568e5b22ef771e93c58dc54b4e4e
sourceDigest: 8aac91c1a5d3e87083850b7b5263352cb61141e670e9bf51f85222f2bc09eb37
registryDigest: dc0b2658
payloadDigest: ab0d09ad6383fbbfc067bd308e847dbeb9438d46b11f5a1296df3f207ec6c96b
exportedAt: 2026-12-13T20:32:26.392Z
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
gitCommit: 73d57ab0b16f568e5b22ef771e93c58dc54b4e4e
sourceDigest: 8aac91c1a5d3e87083850b7b5263352cb61141e670e9bf51f85222f2bc09eb37
registryDigest: dc0b2658
payloadDigest: ab0d09ad6383fbbfc067bd308e847dbeb9438d46b11f5a1296df3f207ec6c96b
exportedAt: 2026-12-13T20:32:26.392Z
contract: HANASO-CONTENT-PACK/1.0
chapterTitleFa: "فصل ۰۱+ — بسطِ نوشتار: داکوتن، هان‌داکوتن و یُوئون"
canDoFa: "در پایان این فصل نظام کاملِ کانای ژاپنی را می‌خوانی: واک‌دارها (が・ザ)، پ‌دارها (ぱ・パ) و فشرده‌ها (きゃ・キャ) — و واژه‌های واقعیِ هر دو خط با همهٔ نشانه‌ها."
level: L1
prerequisiteChapter: kana-foundation-01
dialogueSlug: kana-expansion-01
estMinutes: 278
counts: {stations: 28, exercises: 254, words: 0, grammar: 0, expressions: 0, kanji: 0, dialogueLines: 3}
protected: [شناسه‌های سیستمی, روابط Knowledge Registry, پیش‌نیازها, ترتیب ایستگاه‌ها, ترتیب/نوع بلوک‌ها, بانک تسلط, fsrsItems]
editable: [متن‌های فارسی آموزش, متن سؤال, گزینه‌ها(برچسب), پاسخ درست, Hint, بازخورد, مثال‌ها(در محدودهٔ دانش), difficulty, op]
---

# Manifest — فهرست ایستگاه‌ها و شناسه‌های پایدار

## ایستگاه‌ها (به ترتیب گام — ترتیب و پیش‌نیازها محافظت‌شده)

| # | شناسه | نوع | هسته؟ | عنوان | پیش‌نیازها | سؤال‌ها | فایل |
| - | ----- | --- | ----- | ----- | ---------- | ------- | ---- |
| 1 | `stn-kxp-01-readiness` | practice | هسته | سنجش آمادگی — بانک پایه | — | 19 | [`stations/stn-kxp-01-readiness.md`](stations/stn-kxp-01-readiness.md) |
| 2 | `stn-kxp-02-dakuten-rule` | kana | هسته | قاعدهٔ داکوتن — ゛ | `stn-kxp-01-readiness` | 6 | [`stations/stn-kxp-02-dakuten-rule.md`](stations/stn-kxp-02-dakuten-rule.md) |
| 3 | `stn-kxp-03-hira-ga` | kana | هسته | هیراگانا — ردیف が | `stn-kxp-02-dakuten-rule` | 23 | [`stations/stn-kxp-03-hira-ga.md`](stations/stn-kxp-03-hira-ga.md) |
| 4 | `stn-kxp-04-hira-za` | kana | هسته | هیراگانا — ردیف ざ | `stn-kxp-03-hira-ga` | 16 | [`stations/stn-kxp-04-hira-za.md`](stations/stn-kxp-04-hira-za.md) |
| 5 | `stn-kxp-05-hira-da` | kana | هسته | هیراگانا — ردیف だ | `stn-kxp-04-hira-za` | 10 | [`stations/stn-kxp-05-hira-da.md`](stations/stn-kxp-05-hira-da.md) |
| 6 | `stn-kxp-06-hira-ba` | kana | هسته | هیراگانا — ردیف ば | `stn-kxp-05-hira-da` | 11 | [`stations/stn-kxp-06-hira-ba.md`](stations/stn-kxp-06-hira-ba.md) |
| 7 | `stn-kxp-07-hira-pa` | kana | هسته | هیراگانا — ردیف ぱ و هان‌داکوتن ゜ | `stn-kxp-06-hira-ba` | 10 | [`stations/stn-kxp-07-hira-pa.md`](stations/stn-kxp-07-hira-pa.md) |
| 8 | `stn-kxp-08-review-voiced` | practice | هسته | مرور — واک‌دارهای هیراگانا | `stn-kxp-07-hira-pa` | 13 | [`stations/stn-kxp-08-review-voiced.md`](stations/stn-kxp-08-review-voiced.md) |
| 9 | `stn-kxp-09-yoon-ks` | kana | هسته | یُوئون ۱ — きゃ و しゃ | `stn-kxp-08-review-voiced` | 20 | [`stations/stn-kxp-09-yoon-ks.md`](stations/stn-kxp-09-yoon-ks.md) |
| 10 | `stn-kxp-10-yoon-tn` | kana | هسته | یُوئون ۲ — ちゃ و にゃ | `stn-kxp-09-yoon-ks` | 6 | [`stations/stn-kxp-10-yoon-tn.md`](stations/stn-kxp-10-yoon-tn.md) |
| 11 | `stn-kxp-11-yoon-hm` | kana | هسته | یُوئون ۳ — ひゃ و みゃ | `stn-kxp-10-yoon-tn` | 5 | [`stations/stn-kxp-11-yoon-hm.md`](stations/stn-kxp-11-yoon-hm.md) |
| 12 | `stn-kxp-12-yoon-r` | kana | هسته | یُوئون ۴ — りゃ | `stn-kxp-11-yoon-hm` | 5 | [`stations/stn-kxp-12-yoon-r.md`](stations/stn-kxp-12-yoon-r.md) |
| 13 | `stn-kxp-13-review-yoon` | practice | هسته | مرور — یُوئون هیراگانا | `stn-kxp-12-yoon-r` | 5 | [`stations/stn-kxp-13-review-yoon.md`](stations/stn-kxp-13-review-yoon.md) |
| 14 | `stn-kxp-14-kata-ga` | kana | هسته | کاتاکانا — ردیف ガ | `stn-kxp-13-review-yoon` | 7 | [`stations/stn-kxp-14-kata-ga.md`](stations/stn-kxp-14-kata-ga.md) |
| 15 | `stn-kxp-15-kata-za` | kana | هسته | کاتاکانا — ردیف ザ | `stn-kxp-14-kata-ga` | 5 | [`stations/stn-kxp-15-kata-za.md`](stations/stn-kxp-15-kata-za.md) |
| 16 | `stn-kxp-16-kata-da` | kana | هسته | کاتاکانا — ردیف ダ | `stn-kxp-15-kata-za` | 6 | [`stations/stn-kxp-16-kata-da.md`](stations/stn-kxp-16-kata-da.md) |
| 17 | `stn-kxp-17-kata-ba` | kana | هسته | کاتاکانا — ردیف バ | `stn-kxp-16-kata-da` | 6 | [`stations/stn-kxp-17-kata-ba.md`](stations/stn-kxp-17-kata-ba.md) |
| 18 | `stn-kxp-18-kata-pa` | kana | هسته | کاتاکانا — ردیف パ و هان‌داکوتن ゜ | `stn-kxp-17-kata-ba` | 5 | [`stations/stn-kxp-18-kata-pa.md`](stations/stn-kxp-18-kata-pa.md) |
| 19 | `stn-kxp-19-yoon-kya-sha` | kana | هسته | یُوئون کاتاکانا — キャ و シャ | `stn-kxp-18-kata-pa` | 7 | [`stations/stn-kxp-19-yoon-kya-sha.md`](stations/stn-kxp-19-yoon-kya-sha.md) |
| 20 | `stn-kxp-20-yoon-shu-cho` | kana | هسته | یُوئون کاتاکانا — シュ/ショ و チャ | `stn-kxp-19-yoon-kya-sha` | 5 | [`stations/stn-kxp-20-yoon-shu-cho.md`](stations/stn-kxp-20-yoon-shu-cho.md) |
| 21 | `stn-kxp-21-yoon-nya` | kana | هسته | یُوئون کاتاکانا — ニャ | `stn-kxp-20-yoon-shu-cho` | 5 | [`stations/stn-kxp-21-yoon-nya.md`](stations/stn-kxp-21-yoon-nya.md) |
| 22 | `stn-kxp-22-yoon-hya` | kana | هسته | یُوئون کاتاکانا — ニュ/ニョ و ヒャ | `stn-kxp-21-yoon-nya` | 5 | [`stations/stn-kxp-22-yoon-hya.md`](stations/stn-kxp-22-yoon-hya.md) |
| 23 | `stn-kxp-23-yoon-mya-rya` | kana | هسته | یُوئون کاتاکانا — ミャ و リャ | `stn-kxp-22-yoon-hya` | 9 | [`stations/stn-kxp-23-yoon-mya-rya.md`](stations/stn-kxp-23-yoon-mya-rya.md) |
| 24 | `stn-kxp-24-foreign` | kana | هسته | ترکیب‌های خارجی — ファ، ティ، ウィ، ヴ | `stn-kxp-23-yoon-mya-rya` | 4 | [`stations/stn-kxp-24-foreign.md`](stations/stn-kxp-24-foreign.md) |
| 25 | `stn-kxp-25-reading` | practice | هسته | خواندن با نظامِ کاملِ کانا | `stn-kxp-24-foreign` | 18 | [`stations/stn-kxp-25-reading.md`](stations/stn-kxp-25-reading.md) |
| 26 | `stn-kxp-26-final-task` | practice | هسته | مأموریت پایانی — رمزگشایی | `stn-kxp-25-reading` | 6 | [`stations/stn-kxp-26-final-task.md`](stations/stn-kxp-26-final-task.md) |
| 27 | `stn-kxp-27-rare` | review | اختیاری | املاهای کم‌کاربرد (اختیاری) | `stn-kxp-26-final-task` | 2 | [`stations/stn-kxp-27-rare.md`](stations/stn-kxp-27-rare.md) |
| 28 | `stn-kxp-28-drill` | deepdive | اختیاری | بانک مرور تکمیلی (اختیاری) | `stn-kxp-26-final-task` | 18 | [`stations/stn-kxp-28-drill.md`](stations/stn-kxp-28-drill.md) |

## واحدهای داستانی

### `section-a-hira-expansion` — بسط هیراگانا — واک‌دار، پ‌دار و فشرده
قاعدهٔ داکوتن را یک‌بار می‌آموزی و ردیف‌های が・ざ・だ・ば・ぱ را می‌خوانی؛ بعد قاعدهٔ یُوئون و بسته‌های きゃ・しゃ・ちゃ・にゃ・ひゃ・みゃ・りゃ — با جفت‌های کمینهٔ شکل‌های آموخته.
ایستگاه‌ها: `stn-kxp-01-readiness` · `stn-kxp-02-dakuten-rule` · `stn-kxp-03-hira-ga` · `stn-kxp-04-hira-za` · `stn-kxp-05-hira-da` · `stn-kxp-06-hira-ba` · `stn-kxp-07-hira-pa` · `stn-kxp-08-review-voiced` · `stn-kxp-09-yoon-ks` · `stn-kxp-10-yoon-tn` · `stn-kxp-11-yoon-hm` · `stn-kxp-12-yoon-r` · `stn-kxp-13-review-yoon`

### `section-b-kata-expansion` — بسط کاتاکانا — وام‌واژه‌ها با نشانه‌ها
همان قواعد در خط کاتاکانا: ردیف‌های ガ・ザ・ダ・バ・パ و بسته‌های یُوئون کاتاکانا — بعد ترکیب‌های خارجی (ファ・ティ・ヴ) و خواندنِ واقعی با نظام کامل، تا مأموریت پایانی.
ایستگاه‌ها: `stn-kxp-14-kata-ga` · `stn-kxp-15-kata-za` · `stn-kxp-16-kata-da` · `stn-kxp-17-kata-ba` · `stn-kxp-18-kata-pa` · `stn-kxp-19-yoon-kya-sha` · `stn-kxp-20-yoon-shu-cho` · `stn-kxp-21-yoon-nya` · `stn-kxp-22-yoon-hya` · `stn-kxp-23-yoon-mya-rya` · `stn-kxp-24-foreign` · `stn-kxp-25-reading` · `stn-kxp-26-final-task` · `stn-kxp-27-rare` · `stn-kxp-28-drill`

## بانک تسلط فصل (محافظت‌شده)

- وزن‌ها: {"M1":0.3,"M2":0.25,"M3":0.2,"M4":0.15,"M5":0.1}
- نقشهٔ ضعف: {"M1":["stn-kxp-08-review-voiced"],"M2":["stn-kxp-13-review-yoon"],"M3":["stn-kxp-25-reading"],"M4":["stn-kxp-27-rare"],"M5":["stn-kxp-28-drill"]}

## مکالمهٔ لنگر — ۳ خط (متن کامل در `reference/dialogue.md`)

خطوط: `s-kana-expansion-01-l1` · `s-kana-expansion-01-l2` · `s-kana-expansion-01-l3`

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
- `stations/stn-kxp-*.md` — 28 فایل ایستگاه
- `reference/{vocabulary,grammar,expressions,kanji,dialogue,audio,knowledge-map,mastery-bank}.md`
- `HANASO-CHAPTER-01-PLUS-CONTENT-PACK.md` — فایل تجمیعی (همین بسته در یک فایل)


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/vocabulary.md ==== -->

---
schemaVersion: 1
doc: reference-vocabulary
chapter: kana-expansion-01
---

# مرجع واژگان فصل (۰ واژه — شناسه‌ها محافظت‌شده)




<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/grammar.md ==== -->

---
schemaVersion: 1
doc: reference-grammar
chapter: kana-expansion-01
---

# مرجع گرامر فصل (۰ خوشه — محدودهٔ واقعی فصل)



> محدوده: فقط همین ۰ الگو در این فصل تدریس می‌شوند. `でした` و هر الگوی دیگر ممنوع است مگر در `proposed_new_content`.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/expressions.md ==== -->

---
schemaVersion: 1
doc: reference-expressions
chapter: kana-expansion-01
---

# مرجع عبارت‌های کاربردی (۰ عبارت)




<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/kanji.md ==== -->

---
schemaVersion: 1
doc: reference-kanji
chapter: kana-expansion-01
---

# مرجع کانجی فصل (۰ کانجی اختصاصی — از مرجع N5)

این فصل کانجی اختصاصی ندارد.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/dialogue.md ==== -->

---
schemaVersion: 1
doc: reference-dialogue
chapter: kana-expansion-01
scene: "کافهٔ یامادا — میکی منوی تازه را نشان می‌دهد؛ سورا تابلوی نانوایی محله را می‌خواند"
---

# مکالمهٔ لنگر — 3 خط (kana-expansion-01)

> مواجههٔ اول «تدریس» نیست؛ هر مطلب فقط در ایستگاه آموزشی خودش تدریس می‌شود (`teaches` هر خط در `knowledge-map.md` ثبت شده).

### s-kana-expansion-01-l1 — میکی
- **ژاپنی:** グルメカフェ
- **تایپ‌ها:** グルメ[グルメ] カフェ[カフェ]
- **فارسی:** فروشگاه‌های خوبِ غذا — کافه!
- تدریس: —
- صوت: 🎧

### s-kana-expansion-01-l2 — سورا
- **ژاپنی:** パンやだいじょうぶ
- **تایپ‌ها:** パンや[パンや] だいじょうぶ[だいじょうぶ]
- **فارسی:** نانوایی؟ مشکلی نیست!
- تدریس: —
- صوت: 🎧

### s-kana-expansion-01-l3 — میکی
- **ژاپنی:** きょういっしょに
- **تایپ‌ها:** きょう[きょう] いっしょに[いっしょに]
- **فارسی:** امروز — با هم!
- تدریس: —
- صوت: 🎧


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/audio.md ==== -->

---
schemaVersion: 1
doc: reference-audio
chapter: kana-expansion-01
---

# مرجع صوت (صادقانه — صوت واقعیِ commit‌شده فقط این‌هاست)

## صوت مستقل واژه‌ها (0 از ۰ واژه)

| شناسه | متن spoken | واژه | واحد | صدا | اعتبارسنجی | مسیر |
| ----- | ---------- | ---- | ---- | --- | ---------- | ---- |


## صوت خطوط مکالمه

| خط | متن | صدا | اعتبارسنجی |
| -- | --- | --- | ---------- |
| `s-kana-expansion-01-l1` |  |  | ? |
| `s-kana-expansion-01-l2` |  |  | ? |
| `s-kana-expansion-01-l3` |  |  | ? |

## قواعد صدا برای مدل نویسنده

- صدای جمله یا خط مکالمه هرگز جای صوت مستقل واژه استفاده نمی‌شود (واحد صوت باید با واحد آموزش برابر باشد).
- `428` صوت hostword (جفت‌های کمینهٔ کانا) موجود است — شناسه‌ها: あう, あおい, あさ, あした, あつい, あなた, あの, あのかたは どなたですか。…
- خطوط بدون صوتِ واقعی: فقط با Placeholder صادقانه گزارش شوند. تولید صوت روی VPS/Production ممنوع؛ فایل نهایی فقط از Runner خارجی و وارد مخزن.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/knowledge-map.md ==== -->

---
schemaVersion: 1
doc: reference-knowledge-map
chapter: kana-expansion-01
registryDigest: dc0b2658
---

# نقشهٔ دانش هر ایستگاه — «چه چیزی در کجا تدریس می‌شود»

> قاعدهٔ طلایی: هیچ سؤال/گزینه/Hint/Feedback/توضیحی نباید دانشی را پیش‌فرض بگیرد که تا آن نقطه تدریس نشده. مدخل‌ها شامل زنجیرهٔ پیش‌نیاز فصل (`kana-foundation-01`) هم می‌شوند.

### 1. `stn-kxp-01-readiness` (practice)
- تا قبل این ایستگاه: 152 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kana-plus-readiness`
- مجموع تا پایان ایستگاه: 153 مدخل

### 2. `stn-kxp-02-dakuten-rule` (kana)
- تا قبل این ایستگاه: 153 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-が` · `glyph-ご` · `glyph-ざ` · `glyph-じ` · `glyph-ぞ` · `kana-dakuten` · `kana-hira-expansion` · `mark-dakuten`
- مجموع تا پایان ایستگاه: 160 مدخل

### 3. `stn-kxp-03-hira-ga` (kana)
- تا قبل این ایستگاه: 161 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ぎ` · `glyph-ぐ` · `glyph-げ` · `hd1-row` · `hira-ga` · `hira-ge` · `hira-gi` · `hira-go` · `hira-gu`
- مجموع تا پایان ایستگاه: 161 مدخل

### 4. `stn-kxp-04-hira-za` (kana)
- تا قبل این ایستگاه: 170 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ず` · `glyph-ぜ` · `hd2-row` · `hira-ji` · `hira-za` · `hira-ze` · `hira-zo` · `hira-zu`
- مجموع تا پایان ایستگاه: 160 مدخل

### 5. `stn-kxp-05-hira-da` (kana)
- تا قبل این ایستگاه: 178 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-だ` · `glyph-ぢ` · `glyph-づ` · `glyph-で` · `glyph-ど` · `hd3-row` · `hira-da` · `hira-de` · `hira-di` · `hira-do` · `hira-du`
- مجموع تا پایان ایستگاه: 163 مدخل

### 6. `stn-kxp-06-hira-ba` (kana)
- تا قبل این ایستگاه: 189 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ば` · `glyph-び` · `glyph-ぶ` · `glyph-べ` · `glyph-ぼ` · `hd4-row` · `hira-ba` · `hira-be` · `hira-bi` · `hira-bo` · `hira-bu`
- مجموع تا پایان ایستگاه: 163 مدخل

### 7. `stn-kxp-07-hira-pa` (kana)
- تا قبل این ایستگاه: 200 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ぱ` · `glyph-ぴ` · `glyph-ぷ` · `glyph-ぺ` · `glyph-ぽ` · `hira-pa` · `hira-pe` · `hira-pi` · `hira-po` · `hira-pu` · `hp1-row` · `kana-handakuten` · `mark-handakuten`
- مجموع تا پایان ایستگاه: 165 مدخل

### 8. `stn-kxp-08-review-voiced` (practice)
- تا قبل این ایستگاه: 213 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 152 مدخل

### 9. `stn-kxp-09-yoon-ks` (kana)
- تا قبل این ایستگاه: 213 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ゃ` · `glyph-ゅ` · `glyph-ょ` · `hira-kya` · `hira-kyo` · `hira-kyu` · `hira-sha` · `hira-sho` · `hira-shu` · `hy1-row` · `kana-yoon` · `mark-yoon-small`
- مجموع تا پایان ایستگاه: 164 مدخل

### 10. `stn-kxp-10-yoon-tn` (kana)
- تا قبل این ایستگاه: 225 مدخل دانش
- در این ایستگاه تدریس می‌شود: `hira-cha` · `hira-cho` · `hira-chu` · `hira-nya` · `hira-nyo` · `hira-nyu` · `hy2-row`
- مجموع تا پایان ایستگاه: 159 مدخل

### 11. `stn-kxp-11-yoon-hm` (kana)
- تا قبل این ایستگاه: 232 مدخل دانش
- در این ایستگاه تدریس می‌شود: `hira-hya` · `hira-hyo` · `hira-hyu` · `hira-mya` · `hira-myo` · `hira-myu` · `hy3-row`
- مجموع تا پایان ایستگاه: 159 مدخل

### 12. `stn-kxp-12-yoon-r` (kana)
- تا قبل این ایستگاه: 239 مدخل دانش
- در این ایستگاه تدریس می‌شود: `hira-rya` · `hira-ryo` · `hira-ryu` · `hy4-row`
- مجموع تا پایان ایستگاه: 156 مدخل

### 13. `stn-kxp-13-review-yoon` (practice)
- تا قبل این ایستگاه: 243 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 152 مدخل

### 14. `stn-kxp-14-kata-ga` (kana)
- تا قبل این ایستگاه: 243 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ガ` · `glyph-ギ` · `glyph-グ` · `glyph-ゲ` · `glyph-ゴ` · `kana-kata-expansion` · `kata-ga` · `kata-ge` · `kata-gi` · `kata-go` · `kata-gu` · `kd1-row`
- مجموع تا پایان ایستگاه: 164 مدخل

### 15. `stn-kxp-15-kata-za` (kana)
- تا قبل این ایستگاه: 255 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ザ` · `glyph-ジ` · `glyph-ズ` · `glyph-ゼ` · `glyph-ゾ` · `kata-ji` · `kata-za` · `kata-ze` · `kata-zo` · `kata-zu` · `kd2-row`
- مجموع تا پایان ایستگاه: 163 مدخل

### 16. `stn-kxp-16-kata-da` (kana)
- تا قبل این ایستگاه: 266 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ダ` · `glyph-ヂ` · `glyph-ヅ` · `glyph-デ` · `glyph-ド` · `kata-da` · `kata-de` · `kata-di` · `kata-do` · `kata-du` · `kd3-row`
- مجموع تا پایان ایستگاه: 163 مدخل

### 17. `stn-kxp-17-kata-ba` (kana)
- تا قبل این ایستگاه: 277 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-バ` · `glyph-ビ` · `glyph-ブ` · `glyph-ベ` · `glyph-ボ` · `kata-ba` · `kata-be` · `kata-bi` · `kata-bo` · `kata-bu` · `kd4-row`
- مجموع تا پایان ایستگاه: 163 مدخل

### 18. `stn-kxp-18-kata-pa` (kana)
- تا قبل این ایستگاه: 288 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-パ` · `glyph-ピ` · `glyph-プ` · `glyph-ペ` · `glyph-ポ` · `kata-pa` · `kata-pe` · `kata-pi` · `kata-po` · `kata-pu` · `kp1-row`
- مجموع تا پایان ایستگاه: 163 مدخل

### 19. `stn-kxp-19-yoon-kya-sha` (kana)
- تا قبل این ایستگاه: 299 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ャ` · `glyph-ュ` · `glyph-ョ` · `kata-kya` · `kata-kyo` · `kata-kyu` · `kata-sha` · `ky1-row`
- مجموع تا پایان ایستگاه: 160 مدخل

### 20. `stn-kxp-20-yoon-shu-cho` (kana)
- تا قبل این ایستگاه: 307 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kata-cha` · `kata-sho` · `kata-shu` · `ky2-row`
- مجموع تا پایان ایستگاه: 156 مدخل

### 21. `stn-kxp-21-yoon-nya` (kana)
- تا قبل این ایستگاه: 311 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kata-cho` · `kata-chu` · `kata-nya` · `ky3-row`
- مجموع تا پایان ایستگاه: 156 مدخل

### 22. `stn-kxp-22-yoon-hya` (kana)
- تا قبل این ایستگاه: 315 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kata-hya` · `kata-hyo` · `kata-hyu` · `kata-nyo` · `kata-nyu` · `ky4-row`
- مجموع تا پایان ایستگاه: 158 مدخل

### 23. `stn-kxp-23-yoon-mya-rya` (kana)
- تا قبل این ایستگاه: 321 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kata-mya` · `kata-myo` · `kata-myu` · `kata-rya` · `kata-ryo` · `kata-ryu` · `ky5-row`
- مجموع تا پایان ایستگاه: 159 مدخل

### 24. `stn-kxp-24-foreign` (kana)
- تا قبل این ایستگاه: 328 مدخل دانش
- در این ایستگاه تدریس می‌شود: `glyph-ァ` · `glyph-ィ` · `glyph-ヴ` · `mark-foreign-small`
- مجموع تا پایان ایستگاه: 156 مدخل

### 25. `stn-kxp-25-reading` (practice)
- تا قبل این ایستگاه: 332 مدخل دانش
- در این ایستگاه تدریس می‌شود: `kana-full-system` · `kx1-row`
- مجموع تا پایان ایستگاه: 154 مدخل

### 26. `stn-kxp-26-final-task` (practice)
- تا قبل این ایستگاه: 334 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 152 مدخل

### 27. `stn-kxp-27-rare` (review)
- تا قبل این ایستگاه: 334 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 152 مدخل

### 28. `stn-kxp-28-drill` (deepdive)
- تا قبل این ایستگاه: 334 مدخل دانش
- در این ایستگاه تدریس می‌شود: —
- مجموع تا پایان ایستگاه: 152 مدخل

> فهرست کامل شناسه‌های دانشِ هر ایستگاه (ماشین‌خوان) در `ops/content-studio/ch01plus/export/chapter-snapshot.json` → `registry.perStationKnowledge`.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: reference/mastery-bank.md ==== -->

---
schemaVersion: 1
doc: reference-mastery-bank
chapter: kana-expansion-01
---

# بانک تسلط فصل — دروازهٔ فهم (M1..M5) — محافظت‌شده در ساختار، بازنویسی‌پذیر در محتوا

> این ۱۰ سؤال بانک دروازهٔ فصل‌اند (صفحهٔ سنجش پایانی — هرگز ایستگاه گام نیستند، DD-048). وزن‌ها و نقشهٔ ضعف محافظت‌شده‌اند؛ متن/گزینه/بازخورد قابل بازطراحی با همان قواعد بسته.

- وزن سنجه‌ها: {"M1":0.3,"M2":0.25,"M3":0.2,"M4":0.15,"M5":0.1}
- نقشهٔ بازگشت ضعف: {"M1":["stn-kxp-08-review-voiced"],"M2":["stn-kxp-13-review-yoon"],"M3":["stn-kxp-25-reading"],"M4":["stn-kxp-27-rare"],"M5":["stn-kxp-28-drill"]}

## سنجهٔ M1 — 2 سؤال

### سؤال `ex-kxp-m1-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲
```yaml ex:ex-kxp-m1-1
op: keep
id: ex-kxp-m1-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ji
assessesConcepts:
  - kata-ji
lineRef: null
difficulty: 2
promptFa: این کانا چه صدایی دارد؟
promptJa: ジ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «جی»
  - id: b
    label: «شی»
  - id: c
    label: «زو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「シ」 بی‌نشانه است و «شی» می‌دهد — شنیده‌شده واک‌دار بود.
  c: 「ズ» = «زو» است — خوانشِ شنیده‌شده «جی» بود.
production: null
feedback:
  f1Fa: این ジ است — シ با دو خطِ راست‌بالا.
  f2HintFa: シ «شی» (خط‌ها از راست می‌آیند) — ジ «جی» (゛)؛ ツ «تسو» از بالا می‌آید.
  f3ExplainFa: ジ با خوانش «جی» خوانده می‌شود.
assessmentRole: mastery_M1
referenceBlockId: null
```

### سؤال `ex-kxp-m1-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲
```yaml ex:ex-kxp-m1-2
op: keep
id: ex-kxp-m1-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-da
assessesConcepts:
  - hira-da
lineRef: null
difficulty: 2
promptFa: این کانا چه صدایی دارد؟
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
    label: «زا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「た」 بی‌نشانه است و «تا» می‌دهد — شنیده‌شده واک‌دار بود.
  c: 「ざ」 = «زا» است — خوانشِ شنیده‌شده «دا» بود.
production: null
feedback:
  f1Fa: این だ است — た با دو خطِ راست‌بالا.
  f2HintFa: た «تا» — だ «دا»؛ فرق ت/د همان ゛ است.
  f3ExplainFa: だ با خوانش «دا» خوانده می‌شود.
assessmentRole: mastery_M1
referenceBlockId: null
```

## سنجهٔ M2 — 2 سؤال

### سؤال `ex-kxp-m2-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲
```yaml ex:ex-kxp-m2-1
op: keep
id: ex-kxp-m2-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 2
promptFa: کانای «پا» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぱ
  - id: b
    label: は
  - id: c
    label: ば
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این は است — بی‌نشانه یا جدا؛ نشانه/اندازه را ببین.
  c: این ば است — کانای دیگری با خوانشِ دیگر.
production: null
feedback:
  f1Fa: کانای «پا» این نیست — は با یک دایرهٔ کوچکِ راست‌بالا.
  f2HintFa: 'سه‌گانه: は «وا/ها» · ば «با» (゛ دو خط) · ぱ «پا» (゜ دایره).'
  f3ExplainFa: «پا» = ぱ.
assessmentRole: mastery_M2
referenceBlockId: null
```

### سؤال `ex-kxp-m2-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲
```yaml ex:ex-kxp-m2-2
op: keep
id: ex-kxp-m2-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-sho
assessesConcepts:
  - kata-sho
lineRef: null
difficulty: 2
promptFa: کانای «شُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ショ
  - id: b
    label: シヨ
  - id: c
    label: チョ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این シヨ است — بی‌نشانه یا جدا؛ نشانه/اندازه را ببین.
  c: این チョ است — کانای دیگری با خوانشِ دیگر.
production: null
feedback:
  f1Fa: کانای «شُ» این نیست — シ با ョ کوچک.
  f2HintFa: ショ فشرده — シヨ «شی‌یُ» جدا.
  f3ExplainFa: «شُ» = ショ.
assessmentRole: mastery_M2
referenceBlockId: null
```

## سنجهٔ M3 — 2 سؤال

### سؤال `ex-kxp-m3-1` — kana-decode (خوانش واژهٔ کانایی) · d۲
```yaml ex:ex-kxp-m3-1
op: keep
id: ex-kxp-m3-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-full-system
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: دانشجو'
promptJa: がくせい
promptJaReading: گاکوسِی
audio: null
audioLineRef: null
options:
  - id: a
    label: «گاکوسِی»
  - id: b
    label: «کاکوسِی»
  - id: c
    label: «گاکوسِیی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「が」 واک‌دار است («گا») — ゛ را ببین، نه «ک».
  c: い پایانی کشیده نمی‌شود — せ+い = «سِی» کامل.
production: null
feedback:
  f1Fa: «گاکوسِی» — واژه‌ی دانشجو.
  f2HintFa: کانا به کانا بخوان.
  f3ExplainFa: がくせい = «گاکوسِی» (دانشجو).
assessmentRole: mastery_M3
referenceBlockId: null
```

### سؤال `ex-kxp-m3-2` — kana-decode (خوانش واژهٔ کانایی) · d۲
```yaml ex:ex-kxp-m3-2
op: keep
id: ex-kxp-m3-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-full-system
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کمپ'
promptJa: キャンプ
promptJaReading: کیان‌پُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیان‌پُ»
  - id: b
    label: «کی‌یان‌پُ»
  - id: c
    label: «کیان‌هُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「キャ» فشرده است — جدا کردن آن (کی‌یان) غلط املایی این واژه است.
  c: 「パ」 دایرهٔ ゜ دارد («پُ»)، نه «هُ».
production: null
feedback:
  f1Fa: «کیان‌پُ» — واژه‌ی کمپ.
  f2HintFa: کانا به کانا بخوان.
  f3ExplainFa: キャンプ = «کیان‌پُ» (کمپ).
assessmentRole: mastery_M3
referenceBlockId: null
```

## سنجهٔ M4 — 2 سؤال

### سؤال `ex-kxp-m4-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲
```yaml ex:ex-kxp-m4-1
op: keep
id: ex-kxp-m4-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-hyo
assessesConcepts:
  - hira-hyo
  - hira-bi
lineRef: null
difficulty: 2
promptFa: این واژه را با دقت در اندازه‌ها بخوان — کدام خوانش درست است؟
promptJa: びょういん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «بیُوین»
  - id: b
    label: «بی‌یُوین»
  - id: c
    label: «بیوین»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: よ بزرگ جدا است — «بی‌یُوین» آرایشگاه می‌شود، نه بیمارستان.
  c: ょ کششِ یُو دارد — «بیُوین»، نه «بیوین».
production: null
feedback:
  f1Fa: 「びょういん» با ょ کوچک — «بیُوین» (بیمارستان).
  f2HintFa: اندازه در ژاپنی معنا دارد — کانای کوچک را جدی بگیر.
  f3ExplainFa: びょういん = «بیُوین» (بیمارستان)؛ びよういین = «بی‌یُوین» (آرایشگاه).
assessmentRole: mastery_M4
referenceBlockId: null
```

### سؤال `ex-kxp-m4-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲
```yaml ex:ex-kxp-m4-2
op: keep
id: ex-kxp-m4-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 2
promptFa: این کانا چه صدایی دارد؟ (به دایره و دو خط دقت کن)
promptJa: ぱ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پا»
  - id: b
    label: «با»
  - id: c
    label: «ها»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ゛ دو خط است — «با»؛ این دایرهٔ ゜ است.
  c: بی‌نشانه «ها» می‌دهد — این ゜ دارد.
production: null
feedback:
  f1Fa: 「ぱ» دایرهٔ ゜ دارد — «پا».
  f2HintFa: 'سه‌گانه: は «ها» · ば «با» · ぱ «پا».'
  f3ExplainFa: ぱ با خوانش «پا» خوانده می‌شود.
assessmentRole: mastery_M4
referenceBlockId: null
```

## سنجهٔ M5 — 2 سؤال

### سؤال `ex-kxp-m5-1` — kana-decode (خوانش واژهٔ کانایی) · d۲
```yaml ex:ex-kxp-m5-1
op: keep
id: ex-kxp-m5-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-full-system
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: این واژه را بخوان؛ به نشانهٔ کوچک っ دقت کن.
promptJa: ざっし
promptJaReading: زَشّی
audio: null
audioLineRef: null
options:
  - id: a
    label: «زَشّی»
  - id: b
    label: «زَش‌شی»
  - id: c
    label: «زَشّو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: در «زاشی» اثرِ っ حذف شده و همخوانِ し تشدید نمی‌شود.
  c: آغاز واژه ざ با صدای «زَ» است، نه «دَ».
production: null
feedback:
  f1Fa: به نشانهٔ کوچک っ نگاه کن؛ آن را مثل یک کانای کامل با واکه نخوان.
  f2HintFa: っ باعث می‌شود همخوانِ آغازِ کانای بعدی دوبرابر/مشدّد شنیده شود.
  f3ExplainFa: ざっし = zasshi، یعنی «مجله». っ یک مورا می‌سازد و همخوانِ آغازِ し را تشدید می‌کند.
assessmentRole: mastery_M5
referenceBlockId: null
```

### سؤال `ex-kxp-m5-2` — kana-decode (خوانش واژهٔ کانایی) · d۲
```yaml ex:ex-kxp-m5-2
op: keep
id: ex-kxp-m5-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-full-system
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: این واژه را بخوان؛ به کشیده‌شدن واکه در پایان دقت کن.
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
  b: 「よ» را جدا خواندی — ょ کوچک به کی می‌چسبد؛ یک مورا است.
  c: «کیوو» خوانش きゅう است — ゅ کوچک است، نه よ.
production: null
feedback:
  f1Fa: 'به کانای کوچک بعد از کی نگاه کن: ょ یا ゆ؟'
  f2HintFa: واکهٔ پایانی با «یُ» کشیده می‌شود — کیُ + و.
  f3ExplainFa: きょう = «کیُو» (امروز) — ょ کوچک + う کشیده.
assessmentRole: mastery_M5
referenceBlockId: null
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-01-readiness.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-01-readiness
  type: practice
  order: 1
  core: true
  prerequisites: []
  lineRefs: []
  objectiveCode: kana-plus-readiness
  teachesConcepts:
    - hira-a
    - hira-i
    - hira-u
    - hira-e
    - hira-o
    - hira-ka
    - hira-ki
    - hira-ku
    - hira-ke
    - hira-ko
    - hira-sa
    - hira-shi
    - hira-su
    - hira-se
    - hira-so
    - hira-ta
    - hira-chi
    - hira-tsu
    - hira-te
    - hira-to
    - hira-na
    - hira-ni
    - hira-nu
    - hira-ne
    - hira-no
    - hira-ha
    - hira-hi
    - hira-fu
    - hira-he
    - hira-ho
    - hira-ma
    - hira-mi
    - hira-mu
    - hira-me
    - hira-mo
    - hira-ya
    - hira-yu
    - hira-yo
    - hira-ra
    - hira-ri
    - hira-ru
    - hira-re
    - hira-ro
    - hira-wa
    - hira-wo
    - hira-n
    - kata-a
    - kata-i
    - kata-u
    - kata-e
    - kata-o
    - kata-ka
    - kata-ki
    - kata-ku
    - kata-ke
    - kata-ko
    - kata-sa
    - kata-shi
    - kata-su
    - kata-se
    - kata-so
    - kata-ta
    - kata-chi
    - kata-tsu
    - kata-te
    - kata-to
    - kata-na
    - kata-ni
    - kata-nu
    - kata-ne
    - kata-no
    - kata-ha
    - kata-hi
    - kata-fu
    - kata-he
    - kata-ho
    - kata-ma
    - kata-mi
    - kata-mu
    - kata-me
    - kata-mo
    - kata-ya
    - kata-yu
    - kata-yo
    - kata-ra
    - kata-ri
    - kata-ru
    - kata-re
    - kata-ro
    - kata-wa
    - kata-wo
    - kata-n
    - kana-orientation
    - kana-realworld-reading
    - kana-sokuon
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: سنجش آمادگی — بانک پایه
objectiveFa: با نمونه‌گیری از ۹۲ گلیف پایه، جای خالی‌هایت را پیدا می‌کنی
knowledge:
  taughtHere:
    - kana-plus-readiness
  cumulativeBeforeCount: 152
  cumulativeCount: 153
---

# ایستگاه ۱ — سنجش آمادگی — بانک پایه

- نوع: `practice` · هسته: بله · زمان: ~۹′
- هدف: با نمونه‌گیری از ۹۲ گلیف پایه، جای خالی‌هایت را پیدا می‌کنی
- پیش‌نیازها (محافظت‌شده): —
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kana-plus-readiness`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-01-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-01-scene
kind: scene
id: blk-stn-kxp-01-scene
titleFa: سنجش آمادگی — بانک پایه
bodyFa: 'پیش از شروعِ بسطِ کانا، یک سنجش کوتاه از بانک پایه: ده نشانه را از روی شکل می‌خوانی، پنج نشانه را از حافظه می‌نویسی و چهار صدا را می‌شناسی. این ایستگاه نمرهٔ قبولی ندارد؛ فقط نقشهٔ خالی‌هایت را نشان می‌دهد — هر جا گیر کردی، همان‌جا در فصل ۰۱ دوباره مرورش کن.'
```

## بلوک 2 · `blk-stn-kxp-01-rec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-01-rec
kind: exercise
id: blk-stn-kxp-01-rec
exerciseIds:
  - ex-kxp-01-rec-1
  - ex-kxp-01-rec-2
  - ex-kxp-01-rec-3
  - ex-kxp-01-rec-4
  - ex-kxp-01-rec-5
  - ex-kxp-01-rec-6
  - ex-kxp-01-rec-7
  - ex-kxp-01-rec-8
  - ex-kxp-01-rec-9
  - ex-kxp-01-rec-10
```

### سؤال `ex-kxp-01-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-1
op: keep
id: ex-kxp-01-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-a
assessesConcepts:
  - hira-a
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: あ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «آ»
  - id: b
    label: «اُ»
  - id: c
    label: «ای»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «اُ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «あ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «あ» با خوانش «آ» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-a`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-2
op: keep
id: ex-kxp-01-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ki
assessesConcepts:
  - hira-ki
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: き
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سا»
  - id: b
    label: «کی»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «き» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «き» با خوانش «کی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ki`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-3` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-3
op: keep
id: ex-kxp-01-rec-3
type: kana-recognition
targetSkill: vocab
targetConcept: hira-tsu
assessesConcepts:
  - hira-tsu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: つ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شی»
  - id: b
    label: «آ»
  - id: c
    label: «تسو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شی» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «つ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «つ» با خوانش «تسو» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-tsu`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-4` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-4
op: keep
id: ex-kxp-01-rec-4
type: kana-recognition
targetSkill: vocab
targetConcept: hira-n
assessesConcepts:
  - hira-n
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ん
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ن»
  - id: b
    label: «آ»
  - id: c
    label: «ای»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «آ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ん» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ん» با خوانش «ن» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-n`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-5` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-5
op: keep
id: ex-kxp-01-rec-5
type: kana-recognition
targetSkill: vocab
targetConcept: hira-fu
assessesConcepts:
  - hira-fu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ふ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «آ»
  - id: b
    label: «فو»
  - id: c
    label: «ای»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «آ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ふ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ふ» با خوانش «فو» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-fu`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-6` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-6
op: keep
id: ex-kxp-01-rec-6
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ra
assessesConcepts:
  - hira-ra
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ら
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «او»
  - id: b
    label: «آ»
  - id: c
    label: «را»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «او» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ら» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ら» با خوانش «را» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ra`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-7` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-7
op: keep
id: ex-kxp-01-rec-7
type: kana-recognition
targetSkill: vocab
targetConcept: kata-u
assessesConcepts:
  - kata-u
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ウ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «او»
  - id: b
    label: «آ»
  - id: c
    label: «ای»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «آ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ウ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ウ» با خوانش «او» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-u`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-8` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-8
op: keep
id: ex-kxp-01-rec-8
type: kana-recognition
targetSkill: vocab
targetConcept: kata-shi
assessesConcepts:
  - kata-shi
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: シ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «تسو»
  - id: b
    label: «شی»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «تسو» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «シ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «シ» با خوانش «شی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-shi`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-9` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-9
op: keep
id: ex-kxp-01-rec-9
type: kana-recognition
targetSkill: vocab
targetConcept: kata-n
assessesConcepts:
  - kata-n
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ン
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سُ»
  - id: b
    label: «آ»
  - id: c
    label: «ن»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سُ» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ン» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ン» با خوانش «ن» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-n`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-01-rec-10` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-01-rec-10
op: keep
id: ex-kxp-01-rec-10
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ma
assessesConcepts:
  - kata-ma
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: マ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ما»
  - id: b
    label: «آ»
  - id: c
    label: «ای»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «آ» صدای کانای دیگری است.
  c: «ای» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «マ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «マ» با خوانش «ما» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-ma`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 3 · `blk-stn-kxp-01-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-01-rcl
kind: exercise
id: blk-stn-kxp-01-rcl
exerciseIds:
  - ex-kxp-01-rcl-1
  - ex-kxp-01-rcl-2
  - ex-kxp-01-rcl-3
  - ex-kxp-01-rcl-4
  - ex-kxp-01-rcl-5
```

### سؤال `ex-kxp-01-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-1
op: keep
id: ex-kxp-01-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-ka
assessesConcepts:
  - hira-ka
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «کا» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: あ
  - id: b
    label: か
  - id: c
    label: い
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این شکل «آ» است — «کا» را جست‌وجو کن.
  c: این شکل «ای» است — «کا» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «کا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «کا» در نوشتار شبیه «か» است.
  f3ExplainFa: کانای «か» با خوانش «کا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ka`
- صوت: —
- Hint (F2): کانای «کا» در نوشتار شبیه «か» است.

### سؤال `ex-kxp-01-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-2
op: keep
id: ex-kxp-01-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-me
assessesConcepts:
  - hira-me
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «مه» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぬ
  - id: b
    label: あ
  - id: c
    label: め
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این شکل «نو» است — «مه» را جست‌وجو کن.
  b: این شکل «آ» است — «مه» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «مه» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «مه» در نوشتار شبیه «め» است.
  f3ExplainFa: کانای «め» با خوانش «مه» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-me`
- صوت: —
- Hint (F2): کانای «مه» در نوشتار شبیه «め» است.

### سؤال `ex-kxp-01-rcl-3` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-3
op: keep
id: ex-kxp-01-rcl-3
type: kana-recall
targetSkill: vocab
targetConcept: hira-wa
assessesConcepts:
  - hira-wa
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «وا» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: わ
  - id: b
    label: ね
  - id: c
    label: れ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این شکل «نه» است — «وا» را جست‌وجو کن.
  c: این شکل «ره» است — «وا» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «وا» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «وا» در نوشتار شبیه «わ» است.
  f3ExplainFa: کانای «わ» با خوانش «وا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-wa`
- صوت: —
- Hint (F2): کانای «وا» در نوشتار شبیه «わ» است.

### سؤال `ex-kxp-01-rcl-4` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-4
op: keep
id: ex-kxp-01-rcl-4
type: kana-recall
targetSkill: vocab
targetConcept: kata-ki
assessesConcepts:
  - kata-ki
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «کی» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ア
  - id: b
    label: キ
  - id: c
    label: イ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این شکل «آ» است — «کی» را جست‌وجو کن.
  c: این شکل «ای» است — «کی» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «کی» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «کی» در نوشتار شبیه «キ» است.
  f3ExplainFa: کانای «キ» با خوانش «کی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-ki`
- صوت: —
- Hint (F2): کانای «کی» در نوشتار شبیه «キ» است.

### سؤال `ex-kxp-01-rcl-5` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-01-rcl-5
op: keep
id: ex-kxp-01-rcl-5
type: kana-recall
targetSkill: vocab
targetConcept: kata-ru
assessesConcepts:
  - kata-ru
lineRef: null
difficulty: 2
promptFa: کدام کانا صدای «رو» را نشان می‌دهد؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ア
  - id: b
    label: イ
  - id: c
    label: ル
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این شکل «آ» است — «رو» را جست‌وجو کن.
  b: این شکل «ای» است — «رو» را جست‌وجو کن.
production: null
feedback:
  f1Fa: شکل کانای «رو» را از حافظه بکش — از روی یادسپارش یا خودِ شکل.
  f2HintFa: کانای «رو» در نوشتار شبیه «ル» است.
  f3ExplainFa: کانای «ル» با خوانش «رو» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-ru`
- صوت: —
- Hint (F2): کانای «رو» در نوشتار شبیه «ル» است.

## بلوک 4 · `blk-stn-kxp-01-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-01-lis
kind: exercise
id: blk-stn-kxp-01-lis
exerciseIds:
  - ex-kxp-01-lis-1
  - ex-kxp-01-lis-2
  - ex-kxp-01-lis-3
  - ex-kxp-01-lis-4
```

### سؤال `ex-kxp-01-lis-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-01-lis-1
op: keep
id: ex-kxp-01-lis-1
type: kana-listening
targetSkill: vocab
targetConcept: hira-so
assessesConcepts:
  - hira-so
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: hira-a
  - id: b
    label: hira-i
  - id: c
    label: そ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «hira-a» صدای کانای دیگری است — شنیده‌شده «سُ» بود.
  b: «hira-i» صدای کانای دیگری است — شنیده‌شده «سُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سُ» را جست‌وجو کن.
  f3ExplainFa: «そ» با خوانش «سُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-so`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سُ» را جست‌وجو کن.

### سؤال `ex-kxp-01-lis-2` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-01-lis-2
op: keep
id: ex-kxp-01-lis-2
type: kana-listening
targetSkill: vocab
targetConcept: hira-no
assessesConcepts:
  - hira-no
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: の
  - id: b
    label: hira-a
  - id: c
    label: hira-i
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «hira-a» صدای کانای دیگری است — شنیده‌شده «نُ» بود.
  c: «hira-i» صدای کانای دیگری است — شنیده‌شده «نُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «نُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نُ» را جست‌وجو کن.
  f3ExplainFa: «の» با خوانش «نُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-no`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نُ» را جست‌وجو کن.

### سؤال `ex-kxp-01-lis-3` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-01-lis-3
op: keep
id: ex-kxp-01-lis-3
type: kana-listening
targetSkill: vocab
targetConcept: kata-se
assessesConcepts:
  - kata-se
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: kata-a
  - id: b
    label: セ
  - id: c
    label: kata-i
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «kata-a» صدای کانای دیگری است — شنیده‌شده «سه» بود.
  c: «kata-i» صدای کانای دیگری است — شنیده‌شده «سه» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سه» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سه» را جست‌وجو کن.
  f3ExplainFa: «セ» با خوانش «سه» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-se`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سه» را جست‌وجو کن.

### سؤال `ex-kxp-01-lis-4` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-01-lis-4
op: keep
id: ex-kxp-01-lis-4
type: kana-listening
targetSkill: vocab
targetConcept: kata-o
assessesConcepts:
  - kata-o
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: kata-a
  - id: b
    label: kata-i
  - id: c
    label: オ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «kata-a» صدای کانای دیگری است — شنیده‌شده «اُ» بود.
  b: «kata-i» صدای کانای دیگری است — شنیده‌شده «اُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.
  f3ExplainFa: «オ» با خوانش «اُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-o`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.

## بلوک 5 · `blk-stn-kxp-01-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-01-wrapup
kind: wrap-up
id: blk-stn-kxp-01-wrapup
titleFa: جمع‌بندی آمادگی
itemsFa:
  - اگر در همین نمونهٔ کوچک جایی گیر کردی، جای خالی‌ات را پیدا کرده‌ای — همان ردیف را در فصل ۰۱ دوباره مرور کن.
  - از این‌جا به بعد همهٔ درس‌ها روی همین بانک پایه ساخته می‌شوند؛ تسلطِ همین ۹۲ نشانه، کلِ مسیر را سبک می‌کند.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-02-dakuten-rule.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-02-dakuten-rule
  type: kana
  order: 2
  core: true
  prerequisites:
    - stn-kxp-01-readiness
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - kana-dakuten
  estMinutes: 9
  estLoad: medium
  completion:
    kind: viewed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: قاعدهٔ داکوتن — ゛
objectiveFa: 'قاعدهٔ داکوتن را یک‌بار برای همیشه می‌فهمی: ک→گ، س→ز، ت→د، ه→ب'
knowledge:
  taughtHere:
    - glyph-が
    - glyph-ご
    - glyph-ざ
    - glyph-じ
    - glyph-ぞ
    - kana-dakuten
    - kana-hira-expansion
    - mark-dakuten
  cumulativeBeforeCount: 153
  cumulativeCount: 160
---

# ایستگاه ۲ — قاعدهٔ داکوتن — ゛

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: قاعدهٔ داکوتن را یک‌بار برای همیشه می‌فهمی: ک→گ، س→ز، ت→د، ه→ب
- پیش‌نیازها (محافظت‌شده): `stn-kxp-01-readiness`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-が` · `glyph-ご` · `glyph-ざ` · `glyph-じ` · `glyph-ぞ` · `kana-dakuten` · `kana-hira-expansion` · `mark-dakuten`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-02-dakuten-rule-warmup` — exercise (تمرین)
```yaml blk:blk-stn-kxp-02-dakuten-rule-warmup
kind: exercise
id: blk-stn-kxp-02-dakuten-rule-warmup
exerciseIds:
  - ex-kana-h5-warm-1
  - ex-kana-h5-warm-2
  - ex-kana-h5-warm-3
```

### سؤال `ex-kana-h5-warm-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h5-warm-1
op: keep
id: ex-kana-h5-warm-1
type: kana-listening
targetSkill: vocab
targetConcept: hira-sa
assessesConcepts:
  - hira-sa
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: す
  - id: b
    label: き
  - id: c
    label: さ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «す» صدای «سو» است — شنیده‌شده «سا» بود.
  b: «き» صدای «کی» است — شنیده‌شده «سا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.
  f3ExplainFa: «さ» با خوانش «سا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-sa`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.

### سؤال `ex-kana-h5-warm-2` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h5-warm-2
op: keep
id: ex-kana-h5-warm-2
type: kana-listening
targetSkill: vocab
targetConcept: hira-shi
assessesConcepts:
  - hira-shi
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: し
  - id: b
    label: せ
  - id: c
    label: さ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «せ» صدای «سه» است — شنیده‌شده «شی» بود.
  c: «さ» صدای «سا» است — شنیده‌شده «شی» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.
  f3ExplainFa: «し» با خوانش «شی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-shi`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.

### سؤال `ex-kana-h5-warm-3` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h5-warm-3
op: keep
id: ex-kana-h5-warm-3
type: kana-listening
targetSkill: vocab
targetConcept: hira-su
assessesConcepts:
  - hira-su
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さ
  - id: b
    label: す
  - id: c
    label: し
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «さ» صدای «سا» است — شنیده‌شده «سو» بود.
  c: «し» صدای «شی» است — شنیده‌شده «سو» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.
  f3ExplainFa: «す» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-su`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.

## بلوک 2 · `blk-stn-kxp-02-dakuten-rule-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-02-dakuten-rule-prereq
kind: rule-prereq
id: blk-stn-kxp-02-dakuten-rule-prereq
titleFa: 'پیش از شروع: صامت‌های بی‌واک'
items:
  - glyph: か
    readingFa: کا
    noteFa: 'دست روی گلویت بگو: «کا» — گلو نمی‌لرزد (بی‌واک).'
  - glyph: さ
    readingFa: سا
    noteFa: «سا» هم بی‌واک است — مثل س/ک فارسی.
```

## بلوک 3 · `blk-stn-kxp-02-dakuten-rule-step-gakusei` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-02-dakuten-rule-step-gakusei
kind: rule-step
id: blk-stn-kxp-02-dakuten-rule-step-gakusei
role: notice
bodyFa: 'این واژه «گاکوسِی» خوانده می‌شود — دانش‌آموز. گلیف اول か نیست: دو خطِ کوچک ゛ بالایش آن را واک‌دار کرده.'
word:
  ja: がくせい
  readingFa: گاکوسِی
  fa: دانش‌آموز
  highlight:
    - が
  beats: 4
```

## بلوک 4 · `blk-stn-kxp-02-dakuten-rule-contrast-koko` — rule-contrast (اسلاید تقابل)
```yaml blk:blk-stn-kxp-02-dakuten-rule-contrast-koko
kind: rule-contrast
id: blk-stn-kxp-02-dakuten-rule-contrast-koko
titleFa: فرق این دو واژه فقط یک ゛ است
a:
  ja: ここ
  readingFa: کوکو
  fa: اینجا
  highlight: []
  beats: 2
b:
  ja: ごご
  readingFa: گوگو
  fa: بعدازظهر
  highlight:
    - ごご
  beats: 2
ask:
  questionFa: 'هر دو دو ضربه دارند — گوش بده و نگاه کن: فرقشان چیست؟'
  options:
    - id: a
      label: یکی ゛ (دو خط کوچک) دارد
    - id: b
      label: یکی کشیده‌تر است
  correctOptionId: a
  revealFa: 'فقط ゛: ここ (اینجا) در برابر ごご (بعدازظهر). ゛ «ک» را «گ» می‌کند — معنا عوض می‌شود، طول‌ها یکی است.'
```

## بلوک 5 · `blk-stn-kxp-02-dakuten-rule-step-concept` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-02-dakuten-rule-step-concept
kind: rule-step
id: blk-stn-kxp-02-dakuten-rule-step-concept
role: explain
titleFa: داکوتن ゛
bodyFa: داکوتن ゛ دو خط کوچک است که بالای بعضی کاناها نوشته می‌شود و صدای همخوان را تغییر می‌دهد. برای نمونه، か با صدای /ka/ به が با صدای /ga/ تبدیل می‌شود. در این جفت، /k/ بی‌واک است و /g/ واک‌دار؛ یعنی در تولید /g/ تارهای صوتی می‌لرزند. پس با صدای متفاوتی روبه‌رو هستیم، نه فقط شکل دیگری از همان صدا.
miniTable:
  headers:
    - شکل پایه
    - با داکوتن
    - تغییر همخوان
  rows:
    - - か — /ka/
      - が — /ga/
      - /k/ بی‌واک → /g/ واک‌دار
    - - さ — /sa/
      - ざ — /za/
      - /s/ بی‌واک → /z/ واک‌دار
    - - し — /shi/
      - じ — /ji/
      - همخوان آغازین به صدای /j/ ژاپنی تغییر می‌کند.
```

## بلوک 6 · `blk-stn-kxp-02-dakuten-rule-step-kazoku` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-02-dakuten-rule-step-kazoku
kind: rule-step
id: blk-stn-kxp-02-dakuten-rule-step-kazoku
role: notice
bodyFa: 'این‌بار فقط یک گلیف واک‌دار شده: そ → ぞ. اگر ゛ را نبینی، «کاسوکو» می‌خوانی — واژه‌ای که وجود ندارد.'
word:
  ja: かぞく
  readingFa: کازوکُ
  fa: خانواده
  highlight:
    - ぞ
  beats: 3
ask:
  questionFa: در かぞく، کانای か با ゛ چه صدایی پیدا می‌کند؟
  options:
    - id: a
      label: «کا» — بی‌تغییر
    - id: b
      label: «گا» — واک‌دار
    - id: c
      label: «ها»
  correctOptionId: b
  revealFa: 'دو خط ゛ صامتِ «ک» را واک‌دار می‌کند: か→が. پس かぞく «کازوکُ» خوانده می‌شود — خانواده.'
```

## بلوک 7 · `blk-stn-kxp-02-dakuten-rule-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-02-dakuten-rule-apply
kind: example-set
id: blk-stn-kxp-02-dakuten-rule-apply
examples:
  - id: ex-stn-kana-h5-apply-0
    role: varied
    ja: かぞく
    reading: کازوکُ
    fa: خانواده
    whyFa: 'واک‌دار در پایان واژه: か+゛ = が؛ こ+゛ = ご.'
```

## بلوک 8 · `blk-stn-kxp-02-demo` — exercise (تمرین)
```yaml blk:blk-stn-kxp-02-demo
kind: exercise
id: blk-stn-kxp-02-demo
exerciseIds:
  - ex-kxp-02-disc-1
  - ex-kxp-02-disc-2
```

### سؤال `ex-kxp-02-disc-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-02-disc-1
op: keep
id: ex-kxp-02-disc-1
type: kana-recognition
targetSkill: vocab
targetConcept: kana-dakuten
assessesConcepts:
  - kana-dakuten
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: が
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کا»
  - id: b
    label: «گا»
  - id: c
    label: «نا»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کا» صدای کانای دیگری است.
  c: «نا» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «が» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «が» با خوانش «گا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-dakuten`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-02-disc-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-02-disc-2
op: keep
id: ex-kxp-02-disc-2
type: kana-recognition
targetSkill: vocab
targetConcept: kana-dakuten
assessesConcepts:
  - kana-dakuten
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ざ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سا»
  - id: b
    label: «تا»
  - id: c
    label: «زا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سا» صدای کانای دیگری است.
  b: «تا» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ざ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ざ» با خوانش «زا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-dakuten`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 9 · `blk-stn-kxp-02-dakuten-rule-rule-dakuten` — rule-card (کارت قاعده)
```yaml blk:blk-stn-kxp-02-dakuten-rule-rule-dakuten
kind: rule-card
id: blk-stn-kxp-02-dakuten-rule-rule-dakuten
patternJa: か→が · さ→ざ
titleFa: 'کارت مرجع: داکوتن ゛'
bodyFa: 'داکوتن (゛) دو خط کوچک است که روی بعضی کاناها نوشته می‌شود. این نشانه در خانواده‌های مشخص، همخوان را به صورت واک‌دارِ آن تبدیل می‌کند. در این ایستگاه فقط جفت か→が را یاد می‌گیری: /k/ بی‌واک به /g/ واک‌دار تبدیل می‌شود.'
structureTable:
  headers:
    - بی‌واک
    - با ゛ (واک‌دار)
    - جفت فارسی
  rows:
    - - か (کا)
      - が (گا)
      - ک / گ
    - - さ (سا)
      - ざ (زا)
      - س / ز
    - - ここ (کوکو — اینجا)
      - ごご (گوگو — بعدازظهر)
      - جفت کمینه‌ای واقعی!
persianBridgeFa: برای حس‌کردن تفاوت واک‌داری، دستت را روی گلو بگذار و /k/ و /g/ را پشت سر هم بگو. هنگام /g/ باید لرزش تارهای صوتی را حس کنی. تلفظ ژاپنی را با صوت الگو بگیر.
honestyLabelFa: در این ایستگاه فقط الگوی K→G آموزش داده می‌شود؛ شکل‌های دیگر داکوتن در ایستگاه‌های جداگانه تمرین می‌شوند.
```

جدول ساختار (dir=rtl):

| بی‌واک | با ゛ (واک‌دار) | جفت فارسی |
| --- | --- | --- |
| か (کا) | が (گا) | ک / گ |
| さ (سا) | ざ (زا) | س / ز |
| ここ (کوکو — اینجا) | ごご (گوگو — بعدازظهر) | جفت کمینه‌ای واقعی! |


## بلوک 10 · `blk-stn-kxp-02-dakuten-rule-routed` — exercise (تمرین)
```yaml blk:blk-stn-kxp-02-dakuten-rule-routed
kind: exercise
id: blk-stn-kxp-02-dakuten-rule-routed
exerciseIds:
  - ex-kana-h5-lis-1
```

### سؤال `ex-kana-h5-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h5-lis-1
op: keep
id: ex-kana-h5-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: ここ
  - id: b
    label: ごご
  - id: c
    label: こご
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این «کوکو» بود — بی‌واک. واژهٔ شنیده‌شده واک‌دار است.
  c: فقط «گو» اول واک‌دار بود؛ واژهٔ شنیده‌شده هر دو واک‌دار است.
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

## بلوک 11 · `blk-stn-kxp-02-dakuten-rule-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-02-dakuten-rule-wrapup
kind: wrap-up
id: blk-stn-kxp-02-dakuten-rule-wrapup
titleFa: قاعدهٔ داکوتن — جمع‌بندی
itemsFa:
  - داکوتن ゛ همخوان بعضی کاناها را به جفت واک‌دار آن تبدیل می‌کند.
  - در نمونهٔ این ایستگاه، か با صدای /ka/ به が با صدای /ga/ تبدیل می‌شود.
  - داکوتن بخشی از نوشتار است؛ هنگام خواندن نباید آن را جداگانه تلفظ کنی.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-03-hira-ga.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-03-hira-ga
  type: kana
  order: 3
  core: true
  prerequisites:
    - stn-kxp-02-dakuten-rule
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hd1-row
  estMinutes: 12
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-ga
    - kn-rec-hira-gi
    - kn-rec-hira-gu
    - kn-rec-hira-ge
    - kn-rec-hira-go
titleFa: هیراگانا — ردیف が
objectiveFa: پنج کانای واک‌دار が ぎ ぐ げ ご را می‌شناسی و می‌خوانی
knowledge:
  taughtHere:
    - glyph-ぎ
    - glyph-ぐ
    - glyph-げ
    - hd1-row
    - hira-ga
    - hira-ge
    - hira-gi
    - hira-go
    - hira-gu
  cumulativeBeforeCount: 161
  cumulativeCount: 161
---

# ایستگاه ۳ — هیراگانا — ردیف が

- نوع: `kana` · هسته: بله · زمان: ~۱۲′
- هدف: پنج کانای واک‌دار が ぎ ぐ げ ご را می‌شناسی و می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-02-dakuten-rule`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ぎ` · `glyph-ぐ` · `glyph-げ` · `hd1-row` · `hira-ga` · `hira-ge` · `hira-gi` · `hira-go` · `hira-gu`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-03-hira-ga-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-03-hira-ga-prereq
kind: rule-prereq
id: blk-stn-kxp-03-hira-ga-prereq
titleFa: 'یادآوری: شکل پایه و شکل داکوتن‌دار'
items:
  - glyph: か
    readingFa: کا
    noteFa: شکل پایه؛ همخوان /k/ بی‌واک است.
  - glyph: が
    readingFa: گا
    noteFa: همان ردیف با داکوتن؛ همخوان /g/ واک‌دار است.
```

## بلوک 2 · `blk-stn-kxp-03-hira-ga-card-hira-ga` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-ga
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-ga
kanaId: hira-ga
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-03-hira-ga-card-hira-gi` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-gi
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-gi
kanaId: hira-gi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-03-hira-ga-card-hira-gu` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-gu
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-gu
kanaId: hira-gu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-03-hira-ga-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-quiz-1
kind: exercise
id: blk-stn-kxp-03-hira-ga-quiz-1
exerciseIds:
  - ex-kxp-hd1-rec-1
  - ex-kxp-hd1-rec-2
  - ex-kxp-hd1-rec-3
```

### سؤال `ex-kxp-hd1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-1
op: keep
id: ex-kxp-hd1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ga
assessesConcepts:
  - hira-ga
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: が
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گا»
  - id: b
    label: «کا»
  - id: c
    label: «گی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ か است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ぎ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این が است — か با دو خطِ راست‌بالا. خوانشش «گا» است.
  f2HintFa: 'فقط ゛ فرق دارد: か «کا» (گلو بی‌لرزش) — が «گا» (گلو لرزان).'
  f3ExplainFa: が = «گا» — همان か با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-ga
```
- هدف: `hira-ga`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: か «کا» (گلو بی‌لرزش) — が «گا» (گلو لرزان).

### سؤال `ex-kxp-hd1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-2
op: keep
id: ex-kxp-hd1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-gi
assessesConcepts:
  - hira-gi
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぎ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کی»
  - id: b
    label: «گی»
  - id: c
    label: «گو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این خوانشِ き است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ぐ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ぎ است — き با دو خطِ راست‌بالا. خوانشش «گی» است.
  f2HintFa: 'فقط ゛ فرق دارد: き «کی» — ぎ «گی».'
  f3ExplainFa: ぎ = «گی» — همان き با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-gi
```
- هدف: `hira-gi`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: き «کی» — ぎ «گی».

### سؤال `ex-kxp-hd1-rec-3` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-3
op: keep
id: ex-kxp-hd1-rec-3
type: kana-recognition
targetSkill: vocab
targetConcept: hira-gu
assessesConcepts:
  - hira-gu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぐ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کو»
  - id: b
    label: «گا»
  - id: c
    label: «گو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این خوانشِ く است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  b: این خوانشِ が است — کانای دیگری از همین بسته (مورای آ).
production: null
feedback:
  f1Fa: این ぐ است — く با دو خطِ راست‌بالا. خوانشش «گو» است.
  f2HintFa: 'فقط ゛ فرق دارد: く «کو» — ぐ «گو».'
  f3ExplainFa: ぐ = «گو» — همان く با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-gu
```
- هدف: `hira-gu`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: く «کو» — ぐ «گو».

## بلوک 6 · `blk-stn-kxp-03-hira-ga-card-hira-ge` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-ge
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-ge
kanaId: hira-ge
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-03-hira-ga-card-hira-go` — kana-card
```yaml blk:blk-stn-kxp-03-hira-ga-card-hira-go
kind: kana-card
id: blk-stn-kxp-03-hira-ga-card-hira-go
kanaId: hira-go
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-03-hira-ga-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-quiz-2
kind: exercise
id: blk-stn-kxp-03-hira-ga-quiz-2
exerciseIds:
  - ex-kxp-hd1-rec-4
  - ex-kxp-hd1-rec-5
```

### سؤال `ex-kxp-hd1-rec-4` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-4
op: keep
id: ex-kxp-hd1-rec-4
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ge
assessesConcepts:
  - hira-ge
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: げ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گِ»
  - id: b
    label: «کِ»
  - id: c
    label: «گو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ け است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ぐ است — کانای دیگری از همین بسته (مورای او).
production: null
feedback:
  f1Fa: این げ است — け با دو خطِ راست‌بالا. خوانشش «گِ» است.
  f2HintFa: 'فقط ゛ فرق دارد: け «کِ» — げ «گِ».'
  f3ExplainFa: げ = «گِ» — همان け با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-ge
```
- هدف: `hira-ge`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: け «کِ» — げ «گِ».

### سؤال `ex-kxp-hd1-rec-5` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd1-rec-5
op: keep
id: ex-kxp-hd1-rec-5
type: kana-recognition
targetSkill: vocab
targetConcept: hira-go
assessesConcepts:
  - hira-go
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ご
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کو»
  - id: b
    label: «گو»
  - id: c
    label: «گا»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این خوانشِ こ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ が است — کانای دیگری از همین بسته (مورای آ).
production: null
feedback:
  f1Fa: این ご است — こ با دو خطِ راست‌بالا. خوانشش «گو» است.
  f2HintFa: 'فقط ゛ فرق دارد: こ «کو» — ご «گو».'
  f3ExplainFa: ご = «گو» — همان こ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-go
```
- هدف: `hira-go`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: こ «کو» — ご «گو».

## بلوک 9 · `blk-stn-kxp-03-hira-ga-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-rcl
kind: exercise
id: blk-stn-kxp-03-hira-ga-rcl
exerciseIds:
  - ex-kxp-hd1-rcl-1
  - ex-kxp-hd1-rcl-2
```

### سؤال `ex-kxp-hd1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd1-rcl-1
op: keep
id: ex-kxp-hd1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-gi
assessesConcepts:
  - hira-gi
lineRef: null
difficulty: 2
promptFa: کانای «گی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぎ
  - id: b
    label: き
  - id: c
    label: が
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این き است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این が است — کانای دیگری از همین بسته با خوانشِ «گا».
production: null
feedback:
  f1Fa: کانای «گی» این نیست — き با دو خطِ راست‌بالا.
  f2HintFa: き «کی» بدون علامت — ぎ «گی» با دو خطِ بالای راست.
  f3ExplainFa: «گی» = ぎ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-gi
```
- هدف: `hira-gi`
- صوت: —
- Hint (F2): き «کی» بدون علامت — ぎ «گی» با دو خطِ بالای راست.

### سؤال `ex-kxp-hd1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd1-rcl-2
op: keep
id: ex-kxp-hd1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-gu
assessesConcepts:
  - hira-gu
lineRef: null
difficulty: 2
promptFa: کانای «گو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぐ
  - id: b
    label: く
  - id: c
    label: が
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این く است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این が است — کانای دیگری از همین بسته با خوانشِ «گا».
production: null
feedback:
  f1Fa: کانای «گو» این نیست — く با دو خطِ راست‌بالا.
  f2HintFa: く «کو» — ぐ «گو»؛ فقط دو خطِ کوچک بالای راست.
  f3ExplainFa: «گو» = ぐ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-gu
```
- هدف: `hira-gu`
- صوت: —
- Hint (F2): く «کو» — ぐ «گو»؛ فقط دو خطِ کوچک بالای راست.

## بلوک 10 · `blk-stn-kxp-03-hira-ga-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-03-hira-ga-apply
kind: example-set
id: blk-stn-kxp-03-hira-ga-apply
examples:
  - id: ex-stn-kana-hd1-apply-0
    role: reading
    ja: かいぎ
    reading: کایگی
    fa: جلسه
    whyFa: 'در پایان بخش دوم واژه، き با داکوتن به ぎ تبدیل شده است: /ki/ → /gi/.'
  - id: ex-stn-kana-hd1-apply-1
    role: reading
    ja: おんがく
    reading: اُنگاکو
    fa: موسیقی
    whyFa: در おんがく، داکوتن روی か قرار گرفته و صدای /ka/ را به /ga/ تغییر داده است.
```

## بلوک 11 · `blk-stn-kxp-03-hira-ga-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-dec
kind: exercise
id: blk-stn-kxp-03-hira-ga-dec
exerciseIds:
  - ex-kxp-hd1-dec-1
```

### سؤال `ex-kxp-hd1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd1-dec-1
op: keep
id: ex-kxp-hd1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hd1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: جلسه'
promptJa: かいぎ
promptJaReading: کایگی
audio: null
audioLineRef: null
options:
  - id: a
    label: «کایگی»
  - id: b
    label: «کایکی»
  - id: c
    label: «کاایگی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぎ」 واک‌دار است («گی»)، نه «کی».
  c: い دوم جدا نیست — ぎ فشردهٔ همان کانای پیشین است.
production: null
feedback:
  f1Fa: «کایگی» — واژه‌ی جلسه — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: か+い+ぎ — «کا・ای・گی» سه ضربه.'
  f3ExplainFa: かいぎ = «کایگی» (جلسه).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-apply
```
- هدف: `hd1-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: か+い+ぎ — «کا・ای・گی» سه ضربه.

## بلوک 12 · `blk-stn-kxp-03-hira-ga-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-lis
kind: exercise
id: blk-stn-kxp-03-hira-ga-lis
exerciseIds:
  - ex-kxp-hd1-lis-1
```

### سؤال `ex-kxp-hd1-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hd1-lis-1
op: keep
id: ex-kxp-hd1-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hd1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: がくせい
promptJaReading: گاکوسِی
audio: null
audioLineRef: null
options:
  - id: a
    label: がくせい
  - id: b
    label: かかせい
  - id: c
    label: がくせ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «かかせい» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده がくせい است.
  c: «がくせ» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده がくせい است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd1-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 13 · `blk-stn-kxp-03-hira-ga-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-indep
kind: exercise
id: blk-stn-kxp-03-hira-ga-indep
exerciseIds:
  - ex-kxp-hd1-dec-2
```

### سؤال `ex-kxp-hd1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-hd1-dec-2
op: keep
id: ex-kxp-hd1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hd1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: صبحانه'
promptJa: あさごはん
promptJaReading: آساگوهان
audio: null
audioLineRef: null
options:
  - id: a
    label: «آساکوهان»
  - id: b
    label: «آساگوهان»
  - id: c
    label: «آساگوهانا»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「ご」 واک‌دار است («گو») — ゛ را ببین، نه «کو».
  c: پایان واژه ん است — «ن» بسته، نه «نا».
production: null
feedback:
  f1Fa: «آساگوهان» — واژه‌ی صبحانه.
  f2HintFa: 'مورا به مورا: あ・さ・ご・は・ん — پنج ضربه؛ ゛ روی ご را ببین.'
  f3ExplainFa: あさごはん = «آساگوهان» (صبحانه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd1-row`
- صوت: —
- Hint (F2): مورا به مورا: あ・さ・ご・は・ん — پنج ضربه؛ ゛ روی ご را ببین.

## بلوک 14 · `blk-stn-kxp-03-hira-ga-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-routed-1
kind: exercise
id: blk-stn-kxp-03-hira-ga-routed-1
exerciseIds:
  - ex-kana-h5-asm-1
  - ex-kana-h5-asm-3
  - ex-kana-h5-asm-4
  - ex-kana-h5-dec-1
  - ex-kana-h5-dec-3
```

### سؤال `ex-kana-h5-asm-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-asm-1
op: keep
id: ex-kana-h5-asm-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کلید'
promptJa: かぎ
promptJaReading: کاگی
audio: null
audioLineRef: null
options:
  - id: a
    label: «کاکی»
  - id: b
    label: «کاگی»
  - id: c
    label: «گاکی»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「ぎ» را جا انداخته‌ای — ゛ را ببین.
  c: 「か» بی‌واک است؛ واک‌دار فقط آخری است.
production: null
feedback:
  f1Fa: فقط صامت آخر واک‌دار است.
  f2HintFa: کا-گی.
  f3ExplainFa: 「かぎ」 = «کاگی» (کلید) — ぎ = き+゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کا-گی.

### سؤال `ex-kana-h5-asm-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-asm-3
op: keep
id: ex-kana-h5-asm-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: بعدازظهر'
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کوکو»
  - id: b
    label: «گوگو»
  - id: c
    label: «گوکو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: دو ゛ روی واژه هست — دوباره نگاه کن.
  c: فقط ゛ اول را دیدی؛ دومی هم هست.
production: null
feedback:
  f1Fa: چند ゛ روی این واژه است؟
  f2HintFa: به راست‌بالای هر دو کانا نگاه کن.
  f3ExplainFa: 「ごご」 = «گوگو» — هر دو か با ゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): به راست‌بالای هر دو کانا نگاه کن.

### سؤال `ex-kana-h5-asm-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-asm-4
op: keep
id: ex-kana-h5-asm-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «کلید»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かき
  - id: b
    label: かぎ
  - id: c
    label: かく
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「かき» یعنی خرمالو — بدون ゛.
  c: 「かく» یعنی نوشتن — بدون ゛.
production: null
feedback:
  f1Fa: تفاوت فقط دو خطِ راست‌بالاست.
  f2HintFa: کدام ゛ دارد؟
  f3ExplainFa: 「かぎ» = کلید؛ 「かき» = خرمالو؛ 「かく» = نوشتن.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کدام ゛ دارد؟

### سؤال `ex-kana-h5-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-dec-1
op: keep
id: ex-kana-h5-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: دانشجو'
promptJa: がくせい
promptJaReading: گاکوسِی
audio: null
audioLineRef: null
options:
  - id: a
    label: «گاکوسِی»
  - id: b
    label: «گاکوسِیی»
  - id: c
    label: «کَکسِی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: い پایانی کشیده نمی‌شود — せ+い = «سِی»، نه «سِیی».
  c: 「が» واک‌دار است («گ»)، نه بی‌واک («ک»).
production: null
feedback:
  f1Fa: 「が» را با ゛ ببین — «گا»، و «سِی» آخر کامل است.
  f2HintFa: 'کانا به کانا بخوان: «گ»…'
  f3ExplainFa: «がくせい» = «گاکوسِی» (دانشجو).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «گ»…

### سؤال `ex-kana-h5-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-dec-3
op: keep
id: ex-kana-h5-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: جلسه'
promptJa: かいぎ
promptJaReading: کایگی
audio: null
audioLineRef: null
options:
  - id: a
    label: «کایگا»
  - id: b
    label: «کایگی»
  - id: c
    label: «گایگی»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: پایان «گی» است، نه «گا».
  c: 「か」 بی‌علامت است — «کا».
production: null
feedback:
  f1Fa: 「ぎ」 = «گی» — ゛ روی き.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «かいぎ» = «کایگی» (جلسه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

## بلوک 15 · `blk-stn-kxp-03-hira-ga-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-routed-2
kind: exercise
id: blk-stn-kxp-03-hira-ga-routed-2
exerciseIds:
  - ex-kana-h5-dec-4
  - ex-kana-h5-lis-2
  - ex-kana-p1-dec-koko
  - ex-kana-p1-msg-gogo
  - ex-kana-p1-rcl-ga
```

### سؤال `ex-kana-h5-dec-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-dec-4
op: keep
id: ex-kana-h5-dec-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: بعدازظهر'
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: «گوگو»
  - id: b
    label: «گوگا»
  - id: c
    label: «کوگو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ご」 = «گُ»، نه «گا».
  c: 「ご» واک‌دار است — «گ»، نه «ک».
production: null
feedback:
  f1Fa: هر دو کانا 「ご」 هستند — ゛ روی هر دو.
  f2HintFa: 'کانا به کانا بخوان: «گ»…'
  f3ExplainFa: «ごご» = «گوگو» (بعدازظهر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «گ»…

### سؤال `ex-kana-h5-lis-2` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h5-lis-2
op: keep
id: ex-kana-h5-lis-2
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ここ
promptJaReading: کوکو
audio: null
audioLineRef: null
options:
  - id: a
    label: ここ
  - id: b
    label: ごご
  - id: c
    label: ごこ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این واک‌دار بود؛ واژهٔ شنیده‌شده بی‌واک است.
  c: «گو-کو» بود — فقط اولش واک‌دار؛ واژهٔ شنیده‌شده هر دو بی‌واک است.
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

### سؤال `ex-kana-p1-dec-koko` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p1-dec-koko
op: keep
id: ex-kana-p1-dec-koko
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-ko
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: اینجا'
promptJa: ここ
promptJaReading: کوکو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کوکو»
  - id: b
    label: «گوگو»
  - id: c
    label: «کاکا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ごご» داکوتن دارد — جفت کمینه‌ای همین واژه؛ اینجا هیچ ゛ نیست.
  c: مصوت هر دو کانا «اُ» است، نه «آ».
production: null
feedback:
  f1Fa: به نشان ゛ نگاه کن — هست یا نیست؟
  f2HintFa: هر دو کانا こ بی‌علامت‌اند — گزینهٔ «گوگو» را حذف کن.
  f3ExplainFa: ここ = «کوکو» (اینجا) — با ゛ می‌شد 「ごご» یعنی بعدازظهر؛ اینجا بی‌علامت است.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-contrast-koko
```
- هدف: `kana-orientation` + `hira-ko`
- صوت: —
- Hint (F2): هر دو کانا こ بی‌علامت‌اند — گزینهٔ «گوگو» را حذف کن.

### سؤال `ex-kana-p1-msg-gogo` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-p1-msg-gogo
op: keep
id: ex-kana-p1-msg-gogo
type: meaning-select
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-ko
lineRef: null
difficulty: 2
promptFa: این واژه چه معنایی دارد؟
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: بعدازظهر
  - id: b
    label: اینجا
  - id: c
    label: خانه
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اینجا = ここ — بی‌علامت؛ こ با ゛ می‌شود ご.
  c: خانه = いえ — با い شروع می‌شود.
production: null
feedback:
  f1Fa: 'کانا به کانا بخوان: ご+ご — با ゛.'
  f2HintFa: این واژه با «گ» شروع می‌شود — گزینهٔ «اینجا» را حذف کن؛ آن «کوکو» است.
  f3ExplainFa: ごご = «گوگو» (بعدازظهر) — همان جفت کمینه‌ایِ ここ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-contrast-koko
```
- هدف: `kana-orientation` + `hira-ko`
- صوت: —
- Hint (F2): این واژه با «گ» شروع می‌شود — گزینهٔ «اینجا» را حذف کن؛ آن «کوکو» است.

### سؤال `ex-kana-p1-rcl-ga` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kana-p1-rcl-ga
op: keep
id: ex-kana-p1-rcl-ga
type: kana-recall
targetSkill: vocab
targetConcept: hira-ka
assessesConcepts:
  - hira-ka
lineRef: null
difficulty: 2
promptFa: کانای «گا» (か با ゛) کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: が
  - id: b
    label: か
  - id: c
    label: さ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「か» بی‌علامت است — «کا».
  c: 「さ» از ردیف «س» است — با ゛ «زا» می‌شود.
production: null
feedback:
  f1Fa: 'دنبال دو چیز باش: شکل か و دو خطِ کوچک ゛.'
  f2HintFa: گزینهٔ بی‌علامت «か» را حذف کن — «گا» ゛ لازم دارد.
  f3ExplainFa: این 「が» است — か + ゛؛ دو خطِ راست‌بالاش آن را واک‌دار می‌کند.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-step-gakusei
```
- هدف: `hira-ka`
- صوت: —
- Hint (F2): گزینهٔ بی‌علامت «か» را حذف کن — «گا» ゛ لازم دارد.

## بلوک 16 · `blk-stn-kxp-03-hira-ga-routed-3` — exercise (تمرین)
```yaml blk:blk-stn-kxp-03-hira-ga-routed-3
kind: exercise
id: blk-stn-kxp-03-hira-ga-routed-3
exerciseIds:
  - ex-kana-p4-rl-gogo
  - ex-kana-p4-dec-gakkou
  - ex-kana-p4-rl-gakkou
```

### سؤال `ex-kana-p4-rl-gogo` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-p4-rl-gogo
op: keep
id: ex-kana-p4-rl-gogo
type: rule-listening
targetSkill: listening
targetConcept: kana-dakuten
assessesConcepts:
  - hira-ko
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ごご
promptJaReading: گوگو
audio: null
audioLineRef: null
options:
  - id: a
    label: ごご
  - id: b
    label: ここ
  - id: c
    label: ご
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: بی‌داکوتن «کوکو» است — شنیدی واک‌دار را.
  c: دو ضربه شنیدی، نه یکی.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-contrast-koko
```
- هدف: `kana-dakuten` + `hira-ko`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

### سؤال `ex-kana-p4-dec-gakkou` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kana-p4-dec-gakkou
op: keep
id: ex-kana-p4-dec-gakkou
type: kana-decode
targetSkill: vocab
targetConcept: kana-sokuon
assessesConcepts:
  - hira-ku
  - hira-tsu
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: مدرسه'
promptJa: がっこう
promptJaReading: گَکّوو
audio: null
audioLineRef: null
options:
  - id: a
    label: «گَکّوو»
  - id: b
    label: «کَکّوو»
  - id: c
    label: «گاکوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「が» واک‌دار است — دو خطِ راست‌بالای آن را ببین («گ»، نه «ک»).
  c: مکثِ っ را جا انداختی — فشردگی وسط را حس کن.
production: null
feedback:
  f1Fa: 'چهار ضربه را بشمار: が+っ+こ+う.'
  f2HintFa: مکثِ っ را نگه دار — گزینهٔ «گاکوو» را حذف کن؛ آن っ ندارد.
  f3ExplainFa: がっこう = «گَکّوو» (مدرسه) — っ مکث + う کشش.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-ga
```
- هدف: `kana-sokuon` + `hira-ku` · `hira-tsu`
- صوت: —
- Hint (F2): مکثِ っ را نگه دار — گزینهٔ «گاکوو» را حذف کن؛ آن っ ندارد.

### سؤال `ex-kana-p4-rl-gakkou` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۳ · practice
```yaml ex:ex-kana-p4-rl-gakkou
op: keep
id: ex-kana-p4-rl-gakkou
type: rule-listening
targetSkill: listening
targetConcept: kana-sokuon
assessesConcepts:
  - hira-ku
  - hira-tsu
lineRef: null
difficulty: 3
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: がっこう
promptJaReading: گَکّوو
audio: null
audioLineRef: null
options:
  - id: a
    label: がっこう
  - id: b
    label: がこう
  - id: c
    label: がごう
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: مکثِ っ را جا انداختی — چهار ضربه شنیدی، نه سه.
  c: こ بی‌علامت «کُ» است — «گو» نشد.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-03-hira-ga-card-hira-ga
```
- هدف: `kana-sokuon` + `hira-ku` · `hira-tsu`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 17 · `blk-stn-kxp-03-hira-ga-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-03-hira-ga-wrapup
kind: wrap-up
id: blk-stn-kxp-03-hira-ga-wrapup
titleFa: جمع‌بندی — ردیف が — داکوتنِ ردیفِ کا
itemsFa:
  - داکوتن ゛ همخوان بعضی کاناها را به جفت واک‌دار آن تبدیل می‌کند.
  - 'در این ایستگاه، پنج شکل ردیف K را با داکوتن خواندی: が・ぎ・ぐ・げ・ご.'
  - در واژه‌هایی مثل かいぎ و おんがく، جای داکوتن را پیدا کن و تفاوت صدای همخوان را بشنو.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-04-hira-za.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-04-hira-za
  type: kana
  order: 4
  core: true
  prerequisites:
    - stn-kxp-03-hira-ga
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hd2-row
  estMinutes: 12
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-za
    - kn-rec-hira-ji
    - kn-rec-hira-zu
    - kn-rec-hira-ze
    - kn-rec-hira-zo
titleFa: هیراگانا — ردیف ざ
objectiveFa: پنج کانای ざ じ ず ぜ ぞ را می‌شناسی؛ じ «جی» خوانده می‌شود
knowledge:
  taughtHere:
    - glyph-ず
    - glyph-ぜ
    - hd2-row
    - hira-ji
    - hira-za
    - hira-ze
    - hira-zo
    - hira-zu
  cumulativeBeforeCount: 170
  cumulativeCount: 160
---

# ایستگاه ۴ — هیراگانا — ردیف ざ

- نوع: `kana` · هسته: بله · زمان: ~۱۲′
- هدف: پنج کانای ざ じ ず ぜ ぞ را می‌شناسی؛ じ «جی» خوانده می‌شود
- پیش‌نیازها (محافظت‌شده): `stn-kxp-03-hira-ga`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ず` · `glyph-ぜ` · `hd2-row` · `hira-ji` · `hira-za` · `hira-ze` · `hira-zo` · `hira-zu`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-04-hira-za-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-04-hira-za-prereq
kind: rule-prereq
id: blk-stn-kxp-04-hira-za-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: さ
    readingFa: سا
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ざ
    readingFa: زا
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-04-hira-za-card-hira-za` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-za
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-za
kanaId: hira-za
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-04-hira-za-card-hira-ji` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-ji
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-ji
kanaId: hira-ji
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-04-hira-za-card-hira-zu` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-zu
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-zu
kanaId: hira-zu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-04-hira-za-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-quiz-1
kind: exercise
id: blk-stn-kxp-04-hira-za-quiz-1
exerciseIds:
  - ex-kxp-hd2-rec-1
```

### سؤال `ex-kxp-hd2-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd2-rec-1
op: keep
id: ex-kxp-hd2-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-za
assessesConcepts:
  - hira-za
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ざ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زا»
  - id: b
    label: «سا»
  - id: c
    label: «جی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ さ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ じ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ざ است — さ با دو خطِ راست‌بالا. خوانشش «زا» است.
  f2HintFa: 'فقط ゛ فرق دارد: さ «سا» (گلو بی‌لرزش) — ざ «زا» (گلو لرزان).'
  f3ExplainFa: ざ = «زا» — همان さ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-za
```
- هدف: `hira-za`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: さ «سا» (گلو بی‌لرزش) — ざ «زا» (گلو لرزان).

## بلوک 6 · `blk-stn-kxp-04-hira-za-card-hira-ze` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-ze
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-ze
kanaId: hira-ze
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-04-hira-za-card-hira-zo` — kana-card
```yaml blk:blk-stn-kxp-04-hira-za-card-hira-zo
kind: kana-card
id: blk-stn-kxp-04-hira-za-card-hira-zo
kanaId: hira-zo
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-04-hira-za-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-quiz-2
kind: exercise
id: blk-stn-kxp-04-hira-za-quiz-2
exerciseIds:
  - ex-kxp-hd2-rec-2
```

### سؤال `ex-kxp-hd2-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd2-rec-2
op: keep
id: ex-kxp-hd2-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ze
assessesConcepts:
  - hira-ze
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぜ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زه»
  - id: b
    label: «سِ»
  - id: c
    label: «زو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ せ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ず است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ぜ است — せ با دو خطِ راست‌بالا. خوانشش «زه» است.
  f2HintFa: 'فقط ゛ فرق دارد: せ «سِ» — ぜ «زه».'
  f3ExplainFa: ぜ = «زه» — همان せ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-ze
```
- هدف: `hira-ze`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: せ «سِ» — ぜ «زه».

## بلوک 9 · `blk-stn-kxp-04-hira-za-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-rcl
kind: exercise
id: blk-stn-kxp-04-hira-za-rcl
exerciseIds:
  - ex-kxp-hd2-rcl-1
  - ex-kxp-hd2-rcl-2
```

### سؤال `ex-kxp-hd2-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd2-rcl-1
op: keep
id: ex-kxp-hd2-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-ji
assessesConcepts:
  - hira-ji
lineRef: null
difficulty: 2
promptFa: کانای «جی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: じ
  - id: b
    label: し
  - id: c
    label: ざ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این し است — بی‌نشانه. نشانهٔ درست را ببین.
  c: این ざ است — کانای دیگری از همین بسته با خوانشِ «زا».
production: null
feedback:
  f1Fa: کانای «جی» این نیست — し با دو خطِ راست‌بالا.
  f2HintFa: し «شی» بدون علامت — じ «جی» با دو خطِ بالای راست.
  f3ExplainFa: «جی» = じ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-ji
```
- هدف: `hira-ji`
- صوت: —
- Hint (F2): し «شی» بدون علامت — じ «جی» با دو خطِ بالای راست.

### سؤال `ex-kxp-hd2-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd2-rcl-2
op: keep
id: ex-kxp-hd2-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-zu
assessesConcepts:
  - hira-zu
lineRef: null
difficulty: 2
promptFa: کانای «زو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ず
  - id: b
    label: す
  - id: c
    label: ざ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این す است — بی‌نشانه. نشانهٔ درست را ببین.
  c: این ざ است — کانای دیگری از همین بسته با خوانشِ «زا».
production: null
feedback:
  f1Fa: کانای «زو» این نیست — す با دو خطِ راست‌بالا.
  f2HintFa: す «سو» — ず «زو»؛ فقط دو خطِ کوچک بالای راست.
  f3ExplainFa: «زو» = ず.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-zu
```
- هدف: `hira-zu`
- صوت: —
- Hint (F2): す «سو» — ず «زو»؛ فقط دو خطِ کوچک بالای راست.

## بلوک 10 · `blk-stn-kxp-04-hira-za-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-04-hira-za-apply
kind: example-set
id: blk-stn-kxp-04-hira-za-apply
examples:
  - id: ex-stn-kana-hd2-apply-0
    role: reading
    ja: ざっし
    reading: زَشّی
    fa: مجله
    whyFa: ざ آغاز می‌کند؛ っ ضربه را قطع می‌کند و し را می‌رساند.
  - id: ex-stn-kana-hd2-apply-1
    role: reading
    ja: かぜ
    reading: کازه
    fa: باد
    whyFa: 'خوانشِ واک‌دار در پایان واژه: か+ぜ — سه ضربه.'
    pronFa: «ز» در «کازه» همان لرزش گلوست که در «زا» تکیه داشتی؛ دو خطِ ゛ را در پایان واژه گم نکن.
```

## بلوک 11 · `blk-stn-kxp-04-hira-za-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-dec
kind: exercise
id: blk-stn-kxp-04-hira-za-dec
exerciseIds:
  - ex-kxp-hd2-dec-1
```

### سؤال `ex-kxp-hd2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd2-dec-1
op: keep
id: ex-kxp-hd2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hd2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: مجله'
promptJa: ざっし
promptJaReading: زَشّی
audio: null
audioLineRef: null
options:
  - id: a
    label: «زَشّی»
  - id: b
    label: «سش‌شی»
  - id: c
    label: «زاشی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ざ」 واک‌دار است («زا»)، نه «سا».
  c: 「っ」 ضربهٔ قطع‌شده را حذف نکن — «زاشی» دو ضربه است، واژه سه ضربه دارد.
production: null
feedback:
  f1Fa: «زَش‌شی» — واژهٔ مجله — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ざ+っ+し — «زا・(توقف)・شی» سه ضربه.'
  f3ExplainFa: ざっし = «زَش‌شی» (مجله).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-apply
```
- هدف: `hd2-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: ざ+っ+し — «زا・(توقف)・شی» سه ضربه.

## بلوک 12 · `blk-stn-kxp-04-hira-za-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-lis
kind: exercise
id: blk-stn-kxp-04-hira-za-lis
exerciseIds:
  - ex-kxp-hd2-lis-1
```

### سؤال `ex-kxp-hd2-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hd2-lis-1
op: keep
id: ex-kxp-hd2-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hd2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: かぞく
promptJaReading: کازوکُ
audio: null
audioLineRef: null
options:
  - id: a
    label: かぞく
  - id: b
    label: かこく
  - id: c
    label: かぞか
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「かこく» ゛ را جا انداخته — واژهٔ شنیده‌شده かぞく بود.
  c: 「かぞか» ضربه‌های پایانی را عوض کرده — واژهٔ شنیده‌شده かぞく بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd2-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 13 · `blk-stn-kxp-04-hira-za-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-indep
kind: exercise
id: blk-stn-kxp-04-hira-za-indep
exerciseIds:
  - ex-kxp-hd2-dec-2
```

### سؤال `ex-kxp-hd2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-hd2-dec-2
op: keep
id: ex-kxp-hd2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hd2-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: ساکت'
promptJa: しずか
promptJaReading: شیزوکا
audio: null
audioLineRef: null
options:
  - id: a
    label: «شیزوکا»
  - id: b
    label: «شیسوکا»
  - id: c
    label: «شیزوها»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ず」 واک‌دار است («زو»)، نه «سو» — ゛ را ببین.
  c: پایان واژه «か» است، نه «ها» — «شیزوکا» سه ضربه.
production: null
feedback:
  f1Fa: «شیزوکا» — واژهٔ ساکت.
  f2HintFa: 'مورا به مورا: し・ず・か — سه ضربه؛ ゛ روی ず را ببین.'
  f3ExplainFa: しずか = «شیزوکا» (ساکت).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd2-row`
- صوت: —
- Hint (F2): مورا به مورا: し・ず・か — سه ضربه؛ ゛ روی ず را ببین.

## بلوک 14 · `blk-stn-kxp-04-hira-za-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-routed-1
kind: exercise
id: blk-stn-kxp-04-hira-za-routed-1
exerciseIds:
  - ex-kana-h5-asm-2
  - ex-kana-h5-clo-1
  - ex-kana-h5-dec-2
  - ex-kana-h5-ind-1
  - ex-kana-m1-word-mizu
```

### سؤال `ex-kana-h5-asm-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-asm-2
op: keep
id: ex-kana-h5-asm-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: صندلی (جای نشستن)'
promptJa: ざせき
promptJaReading: زاسِکی
audio: null
audioLineRef: null
options:
  - id: a
    label: «سازِکی»
  - id: b
    label: «زاسِکی»
  - id: c
    label: «زاسِکیی»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 'ترتیب صامت‌ها را ببین: اول «ز» بعد «س».'
  c: واکهٔ پایانی کوتاه است.
production: null
feedback:
  f1Fa: اولین صامت واک‌دار است.
  f2HintFa: زا-سِ-کی.
  f3ExplainFa: 「ざせき」 = «زاسِکی» (صندلی) — ざ = さ+゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): زا-سِ-کی.

### سؤال `ex-kana-h5-clo-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-kana-h5-clo-1
op: keep
id: ex-kana-h5-clo-1
type: cloze
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'واژهٔ «خانواده» را کامل کن: کدام کانا جای خالی است؟'
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さ
  - id: b
    label: ぞ
  - id: c
    label: そ
correctOptionId: b
clozeTokens:
  - か
  - null
  - く
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این ردیف さ است — ردیف اشتباه.
  c: 「そ」 بی‌واک است؛ اینجا واک‌دار لازم است.
production: null
feedback:
  f1Fa: 'معنا «خانواده» است: کازوکو.'
  f2HintFa: واک‌دارِ «سُ» چه هست؟
  f3ExplainFa: 「かぞく」 = ک+ぞ+ک — 「ぞ」 = さ+゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): واک‌دارِ «سُ» چه هست؟

### سؤال `ex-kana-h5-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-dec-2
op: keep
id: ex-kana-h5-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: خانواده'
promptJa: かぞく
promptJaReading: کازوکُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «کازوکُ»
  - id: b
    label: «کازوکا»
  - id: c
    label: «گازوکو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「く」 = «کُ»، نه «کا».
  c: اولین کانا 「か」 بی‌علامت است — «کا»، نه «گا».
production: null
feedback:
  f1Fa: 「ぞ」 = «زُ» — ゛ را ببین.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «かぞく» = «کازوکو» (خانواده).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

### سؤال `ex-kana-h5-ind-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h5-ind-1
op: keep
id: ex-kana-h5-ind-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: باد'
promptJa: かぜ
promptJaReading: کازه
audio: null
audioLineRef: null
options:
  - id: a
    label: «کازه»
  - id: b
    label: «کاسه»
  - id: c
    label: «گازه»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぜ」 = せ+゛ است نه «س» ساده.
  c: 「か» بی‌واک ماند؛ فقط «ز» واک‌دار است.
production: null
feedback:
  f1Fa: کدام صامت واک‌دار شد؟ فقط دومی.
  f2HintFa: کا-زِ.
  f3ExplainFa: 「かぜ」 = «کازه» (باد) — か بدون ゛، ぜ با ゛.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کا-زِ.

### سؤال `ex-kana-m1-word-mizu` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-m1-word-mizu
op: keep
id: ex-kana-m1-word-mizu
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - hira-mi
  - hira-su
lineRef: null
difficulty: 2
promptFa: این واژهٔ واقعی چه معنایی دارد؟
promptJa: みず
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: دفترچه جیبی
  - id: b
    label: آب
  - id: c
    label: بالا / رو
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: گزینهٔ دفترچه با «ت» شروع می‌شود، نه «م».
  c: بالا / رو = うえ — با う شروع می‌شود.
production: null
feedback:
  f1Fa: み+ず — «میزو».
  f2HintFa: همان چیزی که در چای می‌ریزی؛ واژهٔ میزبانِ کانای み.
  f3ExplainFa: みず = آب.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `hira-mi` · `hira-su`
- صوت: —
- Hint (F2): همان چیزی که در چای می‌ریزی؛ واژهٔ میزبانِ کانای み.

## بلوک 15 · `blk-stn-kxp-04-hira-za-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-04-hira-za-routed-2
kind: exercise
id: blk-stn-kxp-04-hira-za-routed-2
exerciseIds:
  - ex-kana-m1-word-neko
  - ex-kana-p1-rec-se
  - ex-kana-p3-dec-mizu
  - ex-kana-p4-msg-neko
```

### سؤال `ex-kana-m1-word-neko` — meaning-select (تشخیص معنی (متن → فارسی)) · d۱ · practice
```yaml ex:ex-kana-m1-word-neko
op: keep
id: ex-kana-m1-word-neko
type: meaning-select
targetSkill: vocab
targetConcept: kana-realworld-reading
assessesConcepts:
  - hira-ne
  - hira-ko
lineRef: null
difficulty: 1
promptFa: این واژهٔ واقعی چه معنایی دارد؟
promptJa: ねこ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: سگ
  - id: b
    label: آب
  - id: c
    label: گربه
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: سگ = いぬ — با い شروع می‌شود.
  b: آب = みず — با み شروع می‌شود.
production: null
feedback:
  f1Fa: 'ね+こ را بلند بخوان: «نِکو».'
  f2HintFa: حیوان خانگی معروف ژاپنی‌ها که در くに هم دیده می‌شود.
  f3ExplainFa: ねこ = گربه — واژهٔ میزبانِ کانای ね.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-realworld-reading` + `hira-ne` · `hira-ko`
- صوت: —
- Hint (F2): حیوان خانگی معروف ژاپنی‌ها که در くに هم دیده می‌شود.

### سؤال `ex-kana-p1-rec-se` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲ · practice
```yaml ex:ex-kana-p1-rec-se
op: keep
id: ex-kana-p1-rec-se
type: kana-recognition
targetSkill: vocab
targetConcept: hira-se
assessesConcepts:
  - hira-se
lineRef: null
difficulty: 2
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: せ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سه»
  - id: b
    label: «سا»
  - id: c
    label: «زه»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «سا» صدای さ است — خواهرِ せ در سرِ ردیف.
  c: «زه» صدای せ + ゛ (ぜ) است — این کانا نشان ندارد.
production: null
feedback:
  f1Fa: این «せ» است — پرده‌ای که باد بلند کرده؛ عضو ردیف سا.
  f2HintFa: 'شکل را با یادسپارش بسنج: پرده‌ای که باد بلند کرده — گزینهٔ درست همین شکل است.'
  f3ExplainFa: کانای せ با خوانش «سه» خوانده می‌شود — سه خطِ تقریباً موازی.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-za
```
- هدف: `hira-se`
- صوت: —
- Hint (F2): شکل را با یادسپارش بسنج: پرده‌ای که باد بلند کرده — گزینهٔ درست همین شکل است.

### سؤال `ex-kana-p3-dec-mizu` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p3-dec-mizu
op: keep
id: ex-kana-p3-dec-mizu
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-mi
  - hira-su
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: آب'
promptJa: みず
promptJaReading: میزو
audio: null
audioLineRef: null
options:
  - id: a
    label: «میزو»
  - id: b
    label: «مِزو»
  - id: c
    label: «میزوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「み» «می» است، نه «مِ» — مصوت «ای».
  c: کشش ندارد — ず یکی است.
production: null
feedback:
  f1Fa: 'کانا به کانا: み+ず.'
  f2HintFa: با «می» شروع کن — گزینهٔ «مِزو» را حذف کن؛ مصوتِ み «ای» است.
  f3ExplainFa: みず = «میزو» (آب) — دو ضربهٔ ساده.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-za
```
- هدف: `kana-orientation` + `hira-mi` · `hira-su`
- صوت: —
- Hint (F2): با «می» شروع کن — گزینهٔ «مِزو» را حذف کن؛ مصوتِ み «ای» است.

### سؤال `ex-kana-p4-msg-neko` — meaning-select (تشخیص معنی (متن → فارسی)) · d۲ · practice
```yaml ex:ex-kana-p4-msg-neko
op: keep
id: ex-kana-p4-msg-neko
type: meaning-select
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-ne
  - hira-ko
lineRef: null
difficulty: 2
promptFa: این واژه چه معنایی دارد؟
promptJa: ねこ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: گربه
  - id: b
    label: سگ
  - id: c
    label: آب
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سگ = いぬ — با い شروع می‌شود.
  c: آب = みず — با み شروع می‌شود.
production: null
feedback:
  f1Fa: 'کانا به کانا بخوان: ね+こ.'
  f2HintFa: با «نِ» شروع می‌شود — گزینهٔ «آب» را حذف کن؛ آن با «مِ» شروع می‌شود.
  f3ExplainFa: ねこ = گربه — واژهٔ میزبانِ کانای ね.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-04-hira-za-card-hira-za
```
- هدف: `kana-orientation` + `hira-ne` · `hira-ko`
- صوت: —
- Hint (F2): با «نِ» شروع می‌شود — گزینهٔ «آب» را حذف کن؛ آن با «مِ» شروع می‌شود.

## بلوک 16 · `blk-stn-kxp-04-hira-za-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-04-hira-za-wrapup
kind: wrap-up
id: blk-stn-kxp-04-hira-za-wrapup
titleFa: جمع‌بندی — ردیف ざ — داکوتنِ さ行
itemsFa:
  - س→ز و ش→ج — جفت‌های آشنای فارسی با علامت ゛.
  - هر پنج کارتِ ردیف ざ را همان‌جا با خواندنِ ساده و بعد فراخوانیِ کوتاه تثبیت کردی.
  - 'سه واژهٔ واقعی خواندی — ざっし (مجله)، かぜ (باد) و تازه: しずか (ساکت).'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-05-hira-da.md ==== -->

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


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-06-hira-ba.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-06-hira-ba
  type: kana
  order: 6
  core: true
  prerequisites:
    - stn-kxp-05-hira-da
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hd4-row
  estMinutes: 11
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-ba
    - kn-rec-hira-bi
    - kn-rec-hira-bu
    - kn-rec-hira-be
    - kn-rec-hira-bo
titleFa: هیراگانا — ردیف ば
objectiveFa: پنج کانای ば び ぶ べ ぼ را می‌شناسی و می‌خوانی
knowledge:
  taughtHere:
    - glyph-ば
    - glyph-び
    - glyph-ぶ
    - glyph-べ
    - glyph-ぼ
    - hd4-row
    - hira-ba
    - hira-be
    - hira-bi
    - hira-bo
    - hira-bu
  cumulativeBeforeCount: 189
  cumulativeCount: 163
---

# ایستگاه ۶ — هیراگانا — ردیف ば

- نوع: `kana` · هسته: بله · زمان: ~۱۱′
- هدف: پنج کانای ば び ぶ べ ぼ را می‌شناسی و می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-05-hira-da`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ば` · `glyph-び` · `glyph-ぶ` · `glyph-べ` · `glyph-ぼ` · `hd4-row` · `hira-ba` · `hira-be` · `hira-bi` · `hira-bo` · `hira-bu`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-06-hira-ba-step-dakuten-ha` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-06-hira-ba-step-dakuten-ha
kind: rule-step
id: blk-stn-kxp-06-hira-ba-step-dakuten-ha
role: explain
titleFa: داکوتن ردیف は — همان قاعدهٔ آشنا
bodyFa: 'ردیف は هم مثل か و さ با ゛ واک‌دار می‌شود: は→ば، ひ→び، ふ→ぶ. قاعدهٔ جدیدی نیست — فقط سه صدای تازه با همان ゛.'
miniTable:
  headers:
    - بی‌واک
    - با ゛
    - واژه
  rows:
    - - は (ها)
      - ば (با)
      - かばん — کیف
    - - ひ (هی)
      - び (بی)
      - بعداً با یُوئون!
    - - ふ (فو)
      - ぶ (بو)
      - しんぶん — روزنامه
```

## بلوک 2 · `blk-stn-kxp-06-hira-ba-step-dakuten-ask` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-06-hira-ba-step-dakuten-ask
kind: rule-step
id: blk-stn-kxp-06-hira-ba-step-dakuten-ask
role: explain
titleFa: یک تمرین کوچک با ゛
bodyFa: 'حالا خودت امتحان کن: しんぶん (روزنامه) را با ば واک‌دار بخوان.'
ask:
  questionFa: «ぶ» چه صدایی دارد؟
  options:
    - id: a
      label: بو
    - id: b
      label: پو
    - id: c
      label: فو
  correctOptionId: a
  revealFa: درست! ふ + ゛ = ぶ. «پو» مال ゜ (هان‌داکوتن) است که بعداً می‌آید؛ «فو» خودِ ふ بدون ゛ است.
```

## بلوک 3 · `blk-stn-kxp-06-hira-ba-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-06-hira-ba-prereq
kind: rule-prereq
id: blk-stn-kxp-06-hira-ba-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: は
    readingFa: ها
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ば
    readingFa: با
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 4 · `blk-stn-kxp-06-hira-ba-card-hira-ba` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-ba
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-ba
kanaId: hira-ba
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-06-hira-ba-card-hira-bi` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-bi
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-bi
kanaId: hira-bi
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-06-hira-ba-card-hira-bu` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-bu
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-bu
kanaId: hira-bu
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-06-hira-ba-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-quiz-1
kind: exercise
id: blk-stn-kxp-06-hira-ba-quiz-1
exerciseIds:
  - ex-kxp-hd4-rec-1
```

### سؤال `ex-kxp-hd4-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hd4-rec-1
op: keep
id: ex-kxp-hd4-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ba
assessesConcepts:
  - hira-ba
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ば
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «با»
  - id: b
    label: «ها»
  - id: c
    label: «بی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ は است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ び است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ば است — は با دو خطِ راست‌بالا. خوانشش «با» است.
  f2HintFa: は «وا/ها» — ば «با»؛ ゛ ه را واک‌دار می‌کند.
  f3ExplainFa: ば = «با» — همان は با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-ba
```
- هدف: `hira-ba`
- صوت: —
- Hint (F2): は «وا/ها» — ば «با»؛ ゛ ه را واک‌دار می‌کند.

## بلوک 8 · `blk-stn-kxp-06-hira-ba-card-hira-be` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-be
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-be
kanaId: hira-be
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-06-hira-ba-card-hira-bo` — kana-card
```yaml blk:blk-stn-kxp-06-hira-ba-card-hira-bo
kind: kana-card
id: blk-stn-kxp-06-hira-ba-card-hira-bo
kanaId: hira-bo
showRomaji: false
```

## بلوک 10 · `blk-stn-kxp-06-hira-ba-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-quiz-2
kind: exercise
id: blk-stn-kxp-06-hira-ba-quiz-2
exerciseIds:
  - ex-kxp-hd4-rcl-1
  - ex-kxp-hd4-rcl-2
```

### سؤال `ex-kxp-hd4-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hd4-rcl-1
op: keep
id: ex-kxp-hd4-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-bi
assessesConcepts:
  - hira-bi
lineRef: null
difficulty: 1
promptFa: کانای «بی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: び
  - id: b
    label: ひ
  - id: c
    label: ば
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ひ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ば است — کانای دیگری از همین بسته با خوانشِ «با».
production: null
feedback:
  f1Fa: کانای «بی» این نیست — ひ با دو خطِ راست‌بالا.
  f2HintFa: ひ «هی» — び «بی»؛ ゛.
  f3ExplainFa: «بی» = び.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-bi
```
- هدف: `hira-bi`
- صوت: —
- Hint (F2): ひ «هی» — び «بی»؛ ゛.

### سؤال `ex-kxp-hd4-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hd4-rcl-2
op: keep
id: ex-kxp-hd4-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-bu
assessesConcepts:
  - hira-bu
lineRef: null
difficulty: 2
promptFa: کانای «بو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぶ
  - id: b
    label: ふ
  - id: c
    label: ば
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ふ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ば است — کانای دیگری از همین بسته با خوانشِ «با».
production: null
feedback:
  f1Fa: کانای «بو» این نیست — ふ با دو خطِ راست‌بالا.
  f2HintFa: ふ «فو» — ぶ «بو»؛ ゛.
  f3ExplainFa: «بو» = ぶ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-bu
```
- هدف: `hira-bu`
- صوت: —
- Hint (F2): ふ «فو» — ぶ «بو»؛ ゛.

## بلوک 11 · `blk-stn-kxp-06-hira-ba-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-06-hira-ba-apply
kind: example-set
id: blk-stn-kxp-06-hira-ba-apply
examples:
  - id: ex-stn-kana-hd4-apply-0
    role: reading
    ja: ぼうし
    reading: بووشی
    fa: کلاه
    whyFa: 'بویِ واک‌دار با کشش: ほ+゛+う = ぼう.'
```

## بلوک 12 · `blk-stn-kxp-06-hira-ba-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-dec
kind: exercise
id: blk-stn-kxp-06-hira-ba-dec
exerciseIds:
  - ex-kxp-hd4-dec-1
  - ex-kxp-hd4-dec-2
```

### سؤال `ex-kxp-hd4-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd4-dec-1
op: keep
id: ex-kxp-hd4-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کیف'
promptJa: かばん
promptJaReading: کابان
audio: null
audioLineRef: null
options:
  - id: a
    label: «کابان»
  - id: b
    label: «کاهان»
  - id: c
    label: «کاپان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ば」 واک‌دار است («با»)، نه «ها».
  c: دو خطِ ゛ «ب» می‌سازد، نه «پا» — به شکل علامت دقت کن.
production: null
feedback:
  f1Fa: «کابان» — واژه‌ی کیف.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: かばん = «کابان» (کیف).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hd4-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hd4-dec-2
op: keep
id: ex-kxp-hd4-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: روزنامه'
promptJa: しんぶん
promptJaReading: شیمبون
audio: null
audioLineRef: null
options:
  - id: a
    label: «شیمبون»
  - id: b
    label: «شین‌فون»
  - id: c
    label: «شیم‌بُون»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぶ」 واک‌دار است («بو»)، نه «فو».
  c: 「ん」 پیش از ぶ «م» می‌شود؛ کششِ «بو» ندارد.
production: null
feedback:
  f1Fa: «شیم‌بون» — واژه‌ی روزنامه.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: しんぶん = «شیم‌بون» (روزنامه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 13 · `blk-stn-kxp-06-hira-ba-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-lis
kind: exercise
id: blk-stn-kxp-06-hira-ba-lis
exerciseIds:
  - ex-kxp-hd4-lis-1
```

### سؤال `ex-kxp-hd4-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hd4-lis-1
op: keep
id: ex-kxp-hd4-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: かばん
promptJaReading: کابان
audio: null
audioLineRef: null
options:
  - id: a
    label: かばん
  - id: b
    label: かはん
  - id: c
    label: かまん
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «かはん» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده かばん است.
  c: 「かまん» م را با ば اشتباه گرفته — واژهٔ شنیده‌شده かばん است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hd4-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 14 · `blk-stn-kxp-06-hira-ba-routed` — exercise (تمرین)
```yaml blk:blk-stn-kxp-06-hira-ba-routed
kind: exercise
id: blk-stn-kxp-06-hira-ba-routed
exerciseIds:
  - ex-kana-p4-rec-fu2
  - ex-kana-p3-dec-kaban
  - ex-kana-p3-dec-shinbun
  - ex-kana-p3-lis-ba
  - ex-kana-p4-rec-bo
```

### سؤال `ex-kana-p4-rec-fu2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kana-p4-rec-fu2
op: keep
id: ex-kana-p4-rec-fu2
type: kana-recall
targetSkill: vocab
targetConcept: hira-fu
assessesConcepts:
  - hira-fu
lineRef: null
difficulty: 2
promptFa: کانای «فو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ふ
  - id: b
    label: ほ
  - id: c
    label: ぶ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ほ» «هُ» است — چهار خط؛ ふ ابرمانند.
  c: 「ぶ» «بو» است — ふ با ゛؛ این بی‌علامت است.
production: null
feedback:
  f1Fa: به شکل کلی نگاه کن — ابرمانند است؟
  f2HintFa: کانای «فو» ابرِ دوکوچه است — گزینهٔ 「ほ」 را حذف کن؛ آن خطی است.
  f3ExplainFa: この 「ふ」 است — ابرِ دوکوچه با خوانش «فو».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-ba
```
- هدف: `hira-fu`
- صوت: —
- Hint (F2): کانای «فو» ابرِ دوکوچه است — گزینهٔ 「ほ」 را حذف کن؛ آن خطی است.

### سؤال `ex-kana-p3-dec-kaban` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p3-dec-kaban
op: keep
id: ex-kana-p3-dec-kaban
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-ha
  - hira-ba
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کیف'
promptJa: かばん
promptJaReading: کابان
audio: null
audioLineRef: null
options:
  - id: a
    label: «کابان»
  - id: b
    label: «کاهان»
  - id: c
    label: «کامان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ば» با ゛ «با» است — は بی‌علامت «ها» می‌شد.
  c: 「ば» خوانش «با» دارد؛ ま «ما» است — به حلقهٔ ま دقت کن.
production: null
feedback:
  f1Fa: به نشان ゛ روی کانای وسط نگاه کن.
  f2HintFa: کانای وسط ば («با») است — گزینهٔ «کاهان» را حذف کن؛ آن は بی‌علامت می‌خواهد.
  f3ExplainFa: かばん = «کابان» (کیف) — は + ゛ = ば «با».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-step-dakuten-ha
```
- هدف: `kana-orientation` + `hira-ha` · `hira-ba`
- صوت: —
- Hint (F2): کانای وسط ば («با») است — گزینهٔ «کاهان» را حذف کن؛ آن は بی‌علامت می‌خواهد.

### سؤال `ex-kana-p3-dec-shinbun` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p3-dec-shinbun
op: keep
id: ex-kana-p3-dec-shinbun
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts:
  - hira-shi
  - hira-n
  - hira-bu
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: روزنامه'
promptJa: しんぶん
promptJaReading: شیمبون
audio: null
audioLineRef: null
options:
  - id: a
    label: «شیمبون»
  - id: b
    label: «شینفون»
  - id: c
    label: «شینمون»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぶ» = ふ + ゛ «بو» است؛ ふ بی‌علامت «فو» می‌شد.
  c: 「ぶ» از ردیف «ه» است؛ む «مو» — به شکل این دو دقت کن.
production: null
feedback:
  f1Fa: به نشان ゛ روی کانای سوم نگاه کن.
  f2HintFa: کانای سوم ぶ («بو») است — گزینهٔ «شینفون» را حذف کن؛ آن ふ بی‌علامت می‌خواهد.
  f3ExplainFa: しんぶん = «شیمبون» (روزنامه) — ふ + ゛ = ぶ «بو»؛ 「ん» قبل از «ب» مثل «م» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-step-dakuten-ask
```
- هدف: `kana-orientation` + `hira-shi` · `hira-n` · `hira-bu`
- صوت: —
- Hint (F2): کانای سوم ぶ («بو») است — گزینهٔ «شینفون» را حذف کن؛ آن ふ بی‌علامت می‌خواهد.

### سؤال `ex-kana-p3-lis-ba` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-p3-lis-ba
op: keep
id: ex-kana-p3-lis-ba
type: kana-listening
targetSkill: vocab
targetConcept: hira-ha
assessesConcepts:
  - hira-ha
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ば
  - id: b
    label: は
  - id: c
    label: ま
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「は» بی‌علامت «ها» است — شنیده‌شده «با» بود.
  c: 「ま» صدای «ما» است — شنیده‌شده «با» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «با» بود — دوباره پخش کن.
  f2HintFa: صدا واک‌دار («ب») بود — گزینهٔ 「ま」 را حذف کن.
  f3ExplainFa: 「ば」 = は + ゛ با خوانش «با» — پخشش کن و نشان ゛ را ببین.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-step-dakuten-ha
```
- هدف: `hira-ha`
- صوت: —
- Hint (F2): صدا واک‌دار («ب») بود — گزینهٔ 「ま」 را حذف کن.

### سؤال `ex-kana-p4-rec-bo` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲ · practice
```yaml ex:ex-kana-p4-rec-bo
op: keep
id: ex-kana-p4-rec-bo
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ho
assessesConcepts:
  - hira-ho
lineRef: null
difficulty: 2
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぼ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «بُ»
  - id: b
    label: «پُ»
  - id: c
    label: «هُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: گزینهٔ «پ» علامت دیگری می‌خواهد؛ اینجا دو خطِ ゛ است = «ب».
  c: 「ほ» بی‌علامت «هُ» است؛ نشانِ ゛ آن را واک‌دار می‌کند.
production: null
feedback:
  f1Fa: به نشان بالای کانا نگاه کن — دو خط یا دایره؟
  f2HintFa: دو خطِ ゛ «ب» می‌سازد — گزینهٔ «پُ» را حذف کن؛ آن یک علامت دیگر می‌خواهد.
  f3ExplainFa: ぼ = ほ + ゛ = «بُ» — دو خطِ ゛ یعنی «ب».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-06-hira-ba-card-hira-ba
```
- هدف: `hira-ho`
- صوت: —
- Hint (F2): دو خطِ ゛ «ب» می‌سازد — گزینهٔ «پُ» را حذف کن؛ آن یک علامت دیگر می‌خواهد.

## بلوک 15 · `blk-stn-kxp-06-hira-ba-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-06-hira-ba-wrapup
kind: wrap-up
id: blk-stn-kxp-06-hira-ba-wrapup
titleFa: جمع‌بندی — ردیف ば — داکوتنِ は行
itemsFa:
  - ردیف واک‌دارِ «با» را خواندی — با جفت‌های کمینه‌اش تمرینش کردی.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - 'واژه‌ی ぼうし را خواندی — بویِ واک‌دار با کشش: ほ+゛+う = ぼう.'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-07-hira-pa.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-07-hira-pa
  type: kana
  order: 7
  core: true
  prerequisites:
    - stn-kxp-06-hira-ba
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hp1-row
    - kana-handakuten
  estMinutes: 12
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-pa
    - kn-rec-hira-pi
    - kn-rec-hira-pu
    - kn-rec-hira-pe
    - kn-rec-hira-po
titleFa: هیراگانا — ردیف ぱ و هان‌داکوتن ゜
objectiveFa: هان‌داکوتن ゜ و پنج کانای ぱ ぴ ぷ ぺ ぽ را می‌شناسی
knowledge:
  taughtHere:
    - glyph-ぱ
    - glyph-ぴ
    - glyph-ぷ
    - glyph-ぺ
    - glyph-ぽ
    - hira-pa
    - hira-pe
    - hira-pi
    - hira-po
    - hira-pu
    - hp1-row
    - kana-handakuten
    - mark-handakuten
  cumulativeBeforeCount: 200
  cumulativeCount: 165
---

# ایستگاه ۷ — هیراگانا — ردیف ぱ و هان‌داکوتن ゜

- نوع: `kana` · هسته: بله · زمان: ~۱۲′
- هدف: هان‌داکوتن ゜ و پنج کانای ぱ ぴ ぷ ぺ ぽ را می‌شناسی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-06-hira-ba`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ぱ` · `glyph-ぴ` · `glyph-ぷ` · `glyph-ぺ` · `glyph-ぽ` · `hira-pa` · `hira-pe` · `hira-pi` · `hira-po` · `hira-pu` · `hp1-row` · `kana-handakuten` · `mark-handakuten`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-07-hira-pa-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-07-hira-pa-prereq
kind: rule-prereq
id: blk-stn-kxp-07-hira-pa-prereq
titleFa: 'یادآوری: قاعدهٔ هان‌داکوتن ゜ (فصل ۰۱)'
items:
  - glyph: は
    readingFa: ها
    noteFa: بی‌واک — بدون دایره.
  - glyph: ぱ
    readingFa: پا
    noteFa: با ゜ «پ» می‌شود — دایره، نه دو خط.
```

## بلوک 2 · `blk-stn-kxp-07-hira-pa-card-hira-pa` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-pa
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-pa
kanaId: hira-pa
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-07-hira-pa-card-hira-pi` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-pi
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-pi
kanaId: hira-pi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-07-hira-pa-card-hira-pu` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-pu
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-pu
kanaId: hira-pu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-07-hira-pa-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-quiz-1
kind: exercise
id: blk-stn-kxp-07-hira-pa-quiz-1
exerciseIds:
  - ex-kxp-hp1-rec-1
```

### سؤال `ex-kxp-hp1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hp1-rec-1
op: keep
id: ex-kxp-hp1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぱ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پا»
  - id: b
    label: «ها»
  - id: c
    label: «پی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ は است — بدون دایره. ゜ را روی کانای «پ» ببین.
  c: این خوانشِ ぴ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ぱ است — は با دایرهٔ ゜. خوانشش «پا» است.
  f2HintFa: 'فقط ゜ فرق دارد: は «ها» — ぱ «پا»؛ دایره، نه دو خط.'
  f3ExplainFa: ぱ = «پا» — همان は با ゜.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-card-hira-pa
```
- هدف: `hira-pa`
- صوت: —
- Hint (F2): فقط ゜ فرق دارد: は «ها» — ぱ «پا»؛ دایره، نه دو خط.

## بلوک 6 · `blk-stn-kxp-07-hira-pa-step-sanpo` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-07-hira-pa-step-sanpo
kind: rule-step
id: blk-stn-kxp-07-hira-pa-step-sanpo
role: notice
bodyFa: '«پیاده‌روی»: سامپو. ぽ = ほ+゜ — دایرهٔ کوچک بالای گلیف، نه دو خطِ ゛.'
word:
  ja: さんぽ
  readingFa: سامپو
  fa: پیاده‌روی
  highlight:
    - ぽ
  beats: 3
```

## بلوک 7 · `blk-stn-kxp-07-hira-pa-contrast-ba-pa` — rule-contrast (اسلاید تقابل)
```yaml blk:blk-stn-kxp-07-hira-pa-contrast-ba-pa
kind: rule-contrast
id: blk-stn-kxp-07-hira-pa-contrast-ba-pa
titleFa: دو خط در برابر دایره
a:
  ja: ば
  readingFa: با
  fa: با ゛ (دو خط) — صدای «ب»
  highlight: []
  beats: 1
b:
  ja: ぱ
  readingFa: پا
  fa: با ゜ (دایره) — صدای «پ»
  highlight: []
  beats: 1
ask:
  questionFa: کدام «پ» است؟
  options:
    - id: a
      label: ば
    - id: b
      label: ぱ
  correctOptionId: b
  revealFa: دایره ゜ = پ؛ دو خط ゛ = ب. فقط ردیف は این دایره را می‌گیرد.
```

## بلوک 8 · `blk-stn-kxp-07-hira-pa-step-concept` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-07-hira-pa-step-concept
kind: rule-step
id: blk-stn-kxp-07-hira-pa-step-concept
role: explain
titleFa: هان‌داکوتن ゜
bodyFa: 'ردیف は سه حالت دارد: بی‌علامت (هـ)، دو خط ゛ (ب)، دایرهٔ ゜ (پ) — مثل ه/ب/پ فارسی. دایره فقط برای همین ردیف است: «か゜» نداریم.'
miniTable:
  headers:
    - شکل
    - علامت
    - صدا
    - مثال
  rows:
    - - は
      - بی‌علامت
      - هـ
      - ほん (کتاب)
    - - ば
      - ゛ دو خط
      - ب
      - —
    - - ぱ
      - ゜ دایره
      - پ
      - さんぽ (پیاده‌روی)
```

## بلوک 9 · `blk-stn-kxp-07-hira-pa-card-hira-pe` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-pe
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-pe
kanaId: hira-pe
showRomaji: false
```

## بلوک 10 · `blk-stn-kxp-07-hira-pa-card-hira-po` — kana-card
```yaml blk:blk-stn-kxp-07-hira-pa-card-hira-po
kind: kana-card
id: blk-stn-kxp-07-hira-pa-card-hira-po
kanaId: hira-po
showRomaji: false
```

## بلوک 11 · `blk-stn-kxp-07-hira-pa-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-quiz-2
kind: exercise
id: blk-stn-kxp-07-hira-pa-quiz-2
exerciseIds:
  - ex-kxp-hp1-rec-2
```

### سؤال `ex-kxp-hp1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hp1-rec-2
op: keep
id: ex-kxp-hp1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pe
assessesConcepts:
  - hira-pe
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぺ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پِ»
  - id: b
    label: «هِ»
  - id: c
    label: «پو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این へ است — بدون دایره. ゜ را روی کانای «پ» ببین.
  c: این ぷ است — کانای دیگری از همین بسته (مورای او).
production: null
feedback:
  f1Fa: این ぺ است — へ با دایرهٔ ゜. خوانشش «پِ» است.
  f2HintFa: 'فقط ゜ فرق دارد: へ «هِ» — ぺ «پِ».'
  f3ExplainFa: ぺ = «پِ» — همان へ با ゜.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-card-hira-pe
```
- هدف: `hira-pe`
- صوت: —
- Hint (F2): فقط ゜ فرق دارد: へ «هِ» — ぺ «پِ».

## بلوک 12 · `blk-stn-kxp-07-hira-pa-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-rcl
kind: exercise
id: blk-stn-kxp-07-hira-pa-rcl
exerciseIds:
  - ex-kxp-hp1-rcl-1
  - ex-kxp-hp1-rcl-2
```

### سؤال `ex-kxp-hp1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hp1-rcl-1
op: keep
id: ex-kxp-hp1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-pi
assessesConcepts:
  - hira-pi
lineRef: null
difficulty: 2
promptFa: کانای «پی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぴ
  - id: b
    label: ひ
  - id: c
    label: ぱ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ひ است — بدون دایره. دایرهٔ ゜ را ببین.
  c: این ぱ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «پی» این نیست — ひ بدون دایره.
  f2HintFa: ひ «هی» — ぴ «پی»؛ فقط دایرهٔ کوچک ゜.
  f3ExplainFa: «پی» = ぴ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-card-hira-pi
```
- هدف: `hira-pi`
- صوت: —
- Hint (F2): ひ «هی» — ぴ «پی»؛ فقط دایرهٔ کوچک ゜.

### سؤال `ex-kxp-hp1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hp1-rcl-2
op: keep
id: ex-kxp-hp1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-pu
assessesConcepts:
  - hira-pu
lineRef: null
difficulty: 2
promptFa: کانای «پو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぷ
  - id: b
    label: ふ
  - id: c
    label: ぱ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ふ است — بدون دایره. دایرهٔ ゜ را ببین.
  c: این ぱ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «پو» این نیست — ふ بدون دایره.
  f2HintFa: ふ «فو» — ぷ «پو»؛ دایرهٔ کوچک ゜.
  f3ExplainFa: «پو» = ぷ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-card-hira-pu
```
- هدف: `hira-pu`
- صوت: —
- Hint (F2): ふ «فو» — ぷ «پو»؛ دایرهٔ کوچک ゜.

## بلوک 13 · `blk-stn-kxp-07-hira-pa-rule-handakuten` — rule-card (کارت قاعده)
```yaml blk:blk-stn-kxp-07-hira-pa-rule-handakuten
kind: rule-card
id: blk-stn-kxp-07-hira-pa-rule-handakuten
patternJa: は → ば (゛) → ぱ (゜)
titleFa: 'کارت مرجع: هان‌داکوتن ゜'
bodyFa: 'ردیف 「は» سه حالت دارد: بی‌علامت (هـ)، با دو خطِ ゛ (ب)، و با دایرهٔ کوچک ゜ (پ) — دقیقاً مثل ه/ب/پ فارسی. خط رایجِ خطا: ゛ و ゜ را قاطی کردن.'
structureTable:
  headers:
    - شکل
    - علامت
    - صدا
    - مثال
  rows:
    - - は
      - بی‌علامت
      - هـ
      - ほん (کتاب)
    - - ば
      - ゛ دو خط
      - ب
      - —
    - - ぱ
      - ゜ دایره
      - پ
      - ぱん (نان)، さんぽ (پیاده‌روی)
persianBridgeFa: 'سه‌گانهٔ ه/ب/پ را از فارسی می‌دانی — فقط یاد بگیر کدام علامت کدام است: دو خط = ب، دایره = پ.'
honestyLabelFa: —
```

جدول ساختار (dir=rtl):

| شکل | علامت | صدا | مثال |
| --- | --- | --- | --- |
| は | بی‌علامت | هـ | ほん (کتاب) |
| ば | ゛ دو خط | ب | — |
| ぱ | ゜ دایره | پ | ぱん (نان)، さんぽ (پیاده‌روی) |


## بلوک 14 · `blk-stn-kxp-07-hira-pa-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-07-hira-pa-apply
kind: example-set
id: blk-stn-kxp-07-hira-pa-apply
examples:
  - id: ex-stn-kana-hp1-apply-0
    role: reading
    ja: ぱん
    reading: پان
    fa: نان
    whyFa: ぱ با ゜ آغاز می‌کند — «پ»، نه «ه» و نه «ب».
  - id: ex-stn-kana-hp1-apply-1
    role: reading
    ja: えんぴつ
    reading: اِمپیتسو
    fa: مداد
    whyFa: 'در میان واژه: え+ん+ぴ+つ — چهار ضربه.'
    pronFa: به دایرهٔ ゜ روی ぴ دقت کن — اگر دو خطِ ゛ بود «بِ» می‌شد (えんびつ را در ردیف ば خواندی).
```

## بلوک 15 · `blk-stn-kxp-07-hira-pa-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-dec
kind: exercise
id: blk-stn-kxp-07-hira-pa-dec
exerciseIds:
  - ex-kxp-hp1-dec-1
```

### سؤال `ex-kxp-hp1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hp1-dec-1
op: keep
id: ex-kxp-hp1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hp1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: نان'
promptJa: ぱん
promptJaReading: پان
audio: null
audioLineRef: null
options:
  - id: a
    label: «پان»
  - id: b
    label: «هان»
  - id: c
    label: «بان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぱ」 دایرهٔ ゜ دارد («پا»)، نه «ها».
  c: 'دو خطِ ゛ «ب» می‌سازد (ردیف ば) — اینجا دایره است: «پ».'
production: null
feedback:
  f1Fa: «پان» — واژهٔ نان — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ぱ+ん — «پا・ن» دو ضربه.'
  f3ExplainFa: ぱん = «پان» (نان).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-apply
```
- هدف: `hp1-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: ぱ+ん — «پا・ن» دو ضربه.

## بلوک 16 · `blk-stn-kxp-07-hira-pa-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-lis
kind: exercise
id: blk-stn-kxp-07-hira-pa-lis
exerciseIds:
  - ex-kxp-hp1-lis-1
```

### سؤال `ex-kxp-hp1-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hp1-lis-1
op: keep
id: ex-kxp-hp1-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hp1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ぱんだ
promptJaReading: پاندا
audio: null
audioLineRef: null
options:
  - id: a
    label: ぱんだ
  - id: b
    label: はんだ
  - id: c
    label: ばんだ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「はんだ» دایره ندارد — «هاندا» بود، نه «پاندا».
  c: 「ばんだ» دو خطِ ゛ دارد — «باندا» بود، نه «پاندا»؛ واژهٔ شنیده‌شده با دایره بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hp1-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 17 · `blk-stn-kxp-07-hira-pa-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-indep
kind: exercise
id: blk-stn-kxp-07-hira-pa-indep
exerciseIds:
  - ex-kxp-hp1-dec-2
```

### سؤال `ex-kxp-hp1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-hp1-dec-2
op: keep
id: ex-kxp-hp1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hp1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: پیشرفت'
promptJa: しんぽ
promptJaReading: شین‌پو
audio: null
audioLineRef: null
options:
  - id: a
    label: «شین‌پو»
  - id: b
    label: «شین‌هو»
  - id: c
    label: «شین‌بو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぽ» دایرهٔ ゜ دارد («پو»)، نه «هو».
  c: دو خطِ ゛ «ب» می‌داد — اینجا دایره است؛ «شین‌پو».
production: null
feedback:
  f1Fa: «شین‌پو» — واژهٔ پیشرفت.
  f2HintFa: 'مورا به مورا: し・ん・ぽ — سه ضربه؛ ゜ روی ぽ را ببین.'
  f3ExplainFa: しんぽ = «شین‌پو» (پیشرفت).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hp1-row`
- صوت: —
- Hint (F2): مورا به مورا: し・ん・ぽ — سه ضربه؛ ゜ روی ぽ را ببین.

## بلوک 18 · `blk-stn-kxp-07-hira-pa-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-07-hira-pa-wrapup
kind: wrap-up
id: blk-stn-kxp-07-hira-pa-wrapup
titleFa: جمع‌بندی — ردیف ぱ — هان‌داکوتن (゜)
itemsFa:
  - دایرهٔ کوچک ゜ صدای ه را به پ می‌رساند — سه‌گانهٔ は/ば/ぱ.
  - هر پنج کارتِ ردیف ぱ را همان‌جا با خواندنِ ساده و بعد فراخوانیِ کوتاه تثبیت کردی.
  - 'سه واژهٔ واقعی خواندی — ぱん (نان)، ぱんだ (پاندا) و تازه: しんぽ (پیشرفت).'
```

## بلوک 19 · `blk-stn-kxp-07-hira-pa-routed` — exercise (تمرین)
```yaml blk:blk-stn-kxp-07-hira-pa-routed
kind: exercise
id: blk-stn-kxp-07-hira-pa-routed
exerciseIds:
  - ex-kana-h15-asm-1
  - ex-kana-p4-dec-enpitsu
  - ex-kana-p4-rec-po
```

### سؤال `ex-kana-h15-asm-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h15-asm-1
op: keep
id: ex-kana-h15-asm-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: نان'
promptJa: ぱん
promptJaReading: پان
audio: null
audioLineRef: null
options:
  - id: a
    label: «بان»
  - id: b
    label: «پان»
  - id: c
    label: «هان»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ゜ (دایره) = پ، نه ب.
  c: 「は» بدون علامت = «هـ» است.
production: null
feedback:
  f1Fa: 'علامت دایره‌ای چیست: ゛ یا ゜؟'
  f2HintFa: دایره = پ.
  f3ExplainFa: 「ぱん」 = «پان» (نان) — ぱ = は+゜.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): دایره = پ.

### سؤال `ex-kana-p4-dec-enpitsu` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-p4-dec-enpitsu
op: keep
id: ex-kana-p4-dec-enpitsu
type: kana-decode
targetSkill: vocab
targetConcept: kana-handakuten
assessesConcepts:
  - hira-n
  - hira-hi
  - hira-tsu
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: مداد'
promptJa: えんぴつ
promptJaReading: اِمپیتسو
audio: null
audioLineRef: null
options:
  - id: a
    label: «اِمپیتسو»
  - id: b
    label: «اِن‌پیتسو»
  - id: c
    label: «اِمپیتسُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دایره ゜ = «پ»؛ دو خط ゛ = «ب» — نشان را اشتباه گرفتی.
  c: 「つ» آخر «تسو» است — جا نینداز.
production: null
feedback:
  f1Fa: به نشان ぴ نگاه کن — دایره ゜ یا دو خط ゛؟
  f2HintFa: دایره ゜ «پ» می‌سازد — گزینهٔ «اِنبیتسو» را حذف کن؛ آن ゛ می‌خواهد.
  f3ExplainFa: えんぴつ = «اِمپیتسو» (مداد) — ひ + ゜ = ぴ «پی».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-step-sanpo
```
- هدف: `kana-handakuten` + `hira-n` · `hira-hi` · `hira-tsu`
- صوت: —
- Hint (F2): دایره ゜ «پ» می‌سازد — گزینهٔ «اِنبیتسو» را حذف کن؛ آن ゛ می‌خواهد.

### سؤال `ex-kana-p4-rec-po` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲ · practice
```yaml ex:ex-kana-p4-rec-po
op: keep
id: ex-kana-p4-rec-po
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ho
assessesConcepts:
  - hira-ho
lineRef: null
difficulty: 2
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぽ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پُ»
  - id: b
    label: «بُ»
  - id: c
    label: «هُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دو خط ゛ = «ب»؛ اینجا دایره ゜ است = «پ».
  c: 「ほ» بی‌علامت «هُ» است؛ نشان کوچک آن را عوض می‌کند.
production: null
feedback:
  f1Fa: به نشان بالای کانا نگاه کن — دو خط است یا دایره؟
  f2HintFa: دایره ゜ «پ» می‌سازد — گزینهٔ «هُ» را حذف کن؛ آن بی‌علامت است.
  f3ExplainFa: ぽ = ほ + ゜ = «پُ» — دایره ゜ = پ؛ دو خط ゛ = ب.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-step-sanpo
```
- هدف: `hira-ho`
- صوت: —
- Hint (F2): دایره ゜ «پ» می‌سازد — گزینهٔ «هُ» را حذف کن؛ آن بی‌علامت است.

## بلوک 20 · `blk-stn-kxp-07-hira-pa-h15-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-07-hira-pa-h15-wrapup
kind: wrap-up
id: blk-stn-kxp-07-hira-pa-h15-wrapup
titleFa: ردیف わ + قاعدهٔ هان‌داکوتن — جمع‌بندی
itemsFa:
  - 「わ» و «を» را خواندی؛ «を» در متن‌های امروز فقط نقش دستوری دارد.
  - پایان‌واکه‌ها را می‌شناسی و از ردیف‌های آینده باخبری — مسیر ادامه دارد.
  - حالا هر ۴۶ نشانهٔ پایهٔ هیراگانا را بلدی — آمادهٔ دو قاعدهٔ نگارشی آخر هستی.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-08-review-voiced.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-08-review-voiced
  type: practice
  order: 8
  core: true
  prerequisites:
    - stn-kxp-07-hira-pa
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts: null
  estMinutes: 8
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: مرور — واک‌دارهای هیراگانا
objectiveFa: جفت‌های پایه/واک‌دار را در شنیدن و خواندن واژه‌های تازه تمایز می‌دهی
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 213
  cumulativeCount: 152
---

# ایستگاه ۸ — مرور — واک‌دارهای هیراگانا

- نوع: `practice` · هسته: بله · زمان: ~۸′
- هدف: جفت‌های پایه/واک‌دار را در شنیدن و خواندن واژه‌های تازه تمایز می‌دهی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-07-hira-pa`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-08-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-08-scene
kind: scene
id: blk-stn-kxp-08-scene
titleFa: مرور واک‌دارها
bodyFa: 'حالا هر چهار ردیفِ واک‌دارِ هیراگانا (が..ぼ) و پ‌دارهای ぱ را بلدی. این مرور فقط یک کار دارد: جفت‌های «پایه در برابر نشانه‌دار» را در شنیدن و خواندن واژهٔ واقعی از هم جدا کنی — این ظریف‌ترین نقطهٔ خطایِ خواندن برای فارسی‌زبان‌هاست.'
```

## بلوک 2 · `blk-stn-kxp-08-disc` — exercise (تمرین)
```yaml blk:blk-stn-kxp-08-disc
kind: exercise
id: blk-stn-kxp-08-disc
exerciseIds:
  - ex-kxp-08-disc-1
  - ex-kxp-08-disc-2
  - ex-kxp-08-disc-3
  - ex-kxp-08-disc-4
  - ex-kxp-08-disc-5
```

### سؤال `ex-kxp-08-disc-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-1
op: keep
id: ex-kxp-08-disc-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ga
assessesConcepts:
  - hira-ga
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: が
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کا»
  - id: b
    label: «گا»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «が» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «が» با خوانش «گا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ga`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-08-disc-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-2
op: keep
id: ex-kxp-08-disc-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-za
assessesConcepts:
  - hira-za
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ざ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سا»
  - id: b
    label: «کی»
  - id: c
    label: «زا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سا» صدای کانای دیگری است.
  b: «کی» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ざ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ざ» با خوانش «زا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-za`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-08-disc-3` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-3
op: keep
id: ex-kxp-08-disc-3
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
    label: «آ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «تا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «だ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «だ» با خوانش «دا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-da`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-08-disc-4` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-4
op: keep
id: ex-kxp-08-disc-4
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ba
assessesConcepts:
  - hira-ba
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ば
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ها»
  - id: b
    label: «با»
  - id: c
    label: «بُ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ها» صدای کانای دیگری است.
  c: «بُ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ば» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ば» با خوانش «با» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ba`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-08-disc-5` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-08-disc-5
op: keep
id: ex-kxp-08-disc-5
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぱ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ها»
  - id: b
    label: «بُ»
  - id: c
    label: «پا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ها» صدای کانای دیگری است.
  b: «بُ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ぱ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ぱ» با خوانش «پا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-pa`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 3 · `blk-stn-kxp-08-review-voiced-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-08-review-voiced-routed-1
kind: exercise
id: blk-stn-kxp-08-review-voiced-routed-1
exerciseIds:
  - ex-kana-h15-asm-2
  - ex-kana-h15-clo-1
  - ex-kana-h15-lis-1
  - ex-kana-h15-lis-2
  - ex-kana-p1-lis-ga
```

### سؤال `ex-kana-h15-asm-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h15-asm-2
op: keep
id: ex-kana-h15-asm-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «مداد»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: えんびつ
  - id: b
    label: えんぴつ
  - id: c
    label: えんひつ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「び» با ゛ (ب) — مداد با ゜ نوشته می‌شود.
  c: 「ひ» بدون علامت = «هِ» — واژه نیست.
production: null
feedback:
  f1Fa: 'سه حالتِ ردیف は: هـ / ب / پ.'
  f2HintFa: علامتِ «پ» کدام است؟
  f3ExplainFa: 「えんぴつ» = مداد — ぴ = ひ+゜.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): علامتِ «پ» کدام است؟

### سؤال `ex-kana-h15-clo-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-kana-h15-clo-1
op: keep
id: ex-kana-h15-clo-1
type: cloze
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: واژهٔ «پیاده‌روی» را کامل کن — کدام گلیف جای خالی است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぽ
  - id: b
    label: ぼ
  - id: c
    label: ほ
correctOptionId: a
clozeTokens:
  - さ
  - ん
  - null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ぼ» با ゛ (دو خط) = «ب» — این واژه «پ» می‌خواهد.
  c: 「ほ» بی‌علامت = «هـ» — دایره ゜ لازم است.
production: null
feedback:
  f1Fa: صدای آخر این واژه «پ» است.
  f2HintFa: دایره ゜ = پ.
  f3ExplainFa: 「さんぽ」 = さ+ん+ぽ — ぽ = ほ+゜ (دایره).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): دایره ゜ = پ.

### سؤال `ex-kana-h15-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h15-lis-1
op: keep
id: ex-kana-h15-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: さんぽ
promptJaReading: سامپو
audio: null
audioLineRef: null
options:
  - id: a
    label: さんぼ
  - id: b
    label: さんぽ
  - id: c
    label: さんほ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: این «ب» بود (゛). واژهٔ شنیده‌شده «پ» است (゜).
  c: 'بدون ゜: «سان-هُ»؛ واژهٔ شنیده‌شده «پ» است.'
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

### سؤال `ex-kana-h15-lis-2` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h15-lis-2
op: keep
id: ex-kana-h15-lis-2
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: えんぴつ
promptJaReading: اِمپیتسو
audio: null
audioLineRef: null
options:
  - id: a
    label: えんびつ
  - id: b
    label: えんぴつ
  - id: c
    label: えんひつ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「び» با ゛ است؛ واژهٔ شنیده‌شده ゜ دارد.
  c: 'بدون ゜: «اِن-هی»؛ واژهٔ شنیده‌شده «پی» است.'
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

### سؤال `ex-kana-p1-lis-ga` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-p1-lis-ga
op: keep
id: ex-kana-p1-lis-ga
type: kana-listening
targetSkill: vocab
targetConcept: hira-ka
assessesConcepts:
  - hira-ka
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: が
  - id: b
    label: か
  - id: c
    label: ざ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「か」 بی‌علامت است و «کا» خوانده می‌شود — شنیده‌شده «گا» بود.
  c: 「ざ» داکوتنِ ردیف «س» است («زا») — شنیده‌شده «گا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «گا» بود — دوباره پخش کن؛ واک‌دار است یا بی‌واک؟
  f2HintFa: صدا واک‌دار («گ») بود و از ردیف «ک» — گزینهٔ «ざ» را حذف کن.
  f3ExplainFa: 「が」 = か + ゛ با خوانش «گا» — پخشش کن و نشانِ ゛ را ببین.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-step-gakusei
```
- هدف: `hira-ka`
- صوت: —
- Hint (F2): صدا واک‌دار («گ») بود و از ردیف «ک» — گزینهٔ «ざ» را حذف کن.

## بلوک 4 · `blk-stn-kxp-08-review-voiced-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-08-review-voiced-routed-2
kind: exercise
id: blk-stn-kxp-08-review-voiced-routed-2
exerciseIds:
  - ex-kana-p1-rec-go
  - ex-kana-p2-lis-da
  - ex-kana-p4-lis-pa
```

### سؤال `ex-kana-p1-rec-go` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۲ · practice
```yaml ex:ex-kana-p1-rec-go
op: keep
id: ex-kana-p1-rec-go
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ka
assessesConcepts:
  - hira-ko
lineRef: null
difficulty: 2
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ご
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گو»
  - id: b
    label: «کو»
  - id: c
    label: «زو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「こ» بی‌علامت «کُ» است — ゛ آن را «گو» کرده.
  c: 「ぞ» داکوتنِ ردیف «س» است؛ こ از ردیف «ک».
production: null
feedback:
  f1Fa: نشان ゛ را ببین — واک‌دار می‌کند یا چیز دیگری؟
  f2HintFa: این こ با ゛ است — گزینهٔ «کو» را حذف کن؛ آن بی‌علامت است.
  f3ExplainFa: ご = こ + ゛ = «گو» — واک‌دارشدهٔ «کُ».
assessmentRole: practice
referenceBlockId: blk-stn-kxp-02-dakuten-rule-step-gakusei
```
- هدف: `hira-ka` + `hira-ko`
- صوت: —
- Hint (F2): این こ با ゛ است — گزینهٔ «کو» را حذف کن؛ آن بی‌علامت است.

### سؤال `ex-kana-p2-lis-da` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-p2-lis-da
op: keep
id: ex-kana-p2-lis-da
type: kana-listening
targetSkill: vocab
targetConcept: hira-ta
assessesConcepts:
  - hira-ta
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: だ
  - id: b
    label: た
  - id: c
    label: ざ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「た» بی‌علامت است و «تا» خوانده می‌شود — شنیده‌شده «دا» بود.
  c: 「ざ» داکوتنِ ردیف «س» است — شنیده‌شده «دا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «دا» بود — واک‌دار است یا بی‌واک؟
  f2HintFa: صدا واک‌دار و از ردیف «ت» بود — گزینهٔ 「ざ」 را حذف کن.
  f3ExplainFa: 「だ» = た + ゛ با خوانش «دا» — پخشش کن و نشان ゛ را ببین.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ta`
- صوت: —
- Hint (F2): صدا واک‌دار و از ردیف «ت» بود — گزینهٔ 「ざ」 را حذف کن.

### سؤال `ex-kana-p4-lis-pa` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۳ · practice
```yaml ex:ex-kana-p4-lis-pa
op: keep
id: ex-kana-p4-lis-pa
type: kana-listening
targetSkill: vocab
targetConcept: hira-ha
assessesConcepts:
  - hira-ha
lineRef: null
difficulty: 3
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ぱ
  - id: b
    label: ば
  - id: c
    label: は
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ば» با ゛ «با» است — شنیده‌شده «پا» بود.
  c: 「は» بی‌علامت «ها» است — شنیده‌شده «پا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «پا» بود — دوباره پخش کن.
  f2HintFa: صدا با «پ» شروع می‌شود — گزینهٔ 「は」 را حذف کن؛ آن «ها» است.
  f3ExplainFa: 「ぱ」 = は + ゜ با خوانش «پا» — دایره ゜ = پ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-07-hira-pa-step-sanpo
```
- هدف: `hira-ha`
- صوت: —
- Hint (F2): صدا با «پ» شروع می‌شود — گزینهٔ 「は」 را حذف کن؛ آن «ها» است.

## بلوک 5 · `blk-stn-kxp-08-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-08-wrapup
kind: wrap-up
id: blk-stn-kxp-08-wrapup
titleFa: جمع‌بندی واک‌دارها
itemsFa:
  - دو خطِ ゛ و یک دایرهٔ ゜ تنها تفاوت‌های دیداری‌اند — صدای پایه را واک‌دار یا پ‌دار می‌کنند.
  - در خواندن، اشتباه گرفتن か/が یا は/ば معنی واژه را عوض می‌کند؛ قبل از خواندن، نگاهِ اول به نشانه‌های بالای کانا باشد.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-09-yoon-ks.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-09-yoon-ks
  type: kana
  order: 9
  core: true
  prerequisites:
    - stn-kxp-08-review-voiced
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hy1-row
    - kana-yoon
  estMinutes: 15
  estLoad: heavy
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-kya
    - kn-rec-hira-kyu
    - kn-rec-hira-kyo
    - kn-rec-hira-sha
    - kn-rec-hira-shu
    - kn-rec-hira-sho
titleFa: یُوئون ۱ — きゃ و しゃ
objectiveFa: 'قاعدهٔ کانای کوچک ゃゅょ و بسته‌های きゃ/しゃ را می‌خوانی: یک مورا، نه دو'
knowledge:
  taughtHere:
    - glyph-ゃ
    - glyph-ゅ
    - glyph-ょ
    - hira-kya
    - hira-kyo
    - hira-kyu
    - hira-sha
    - hira-sho
    - hira-shu
    - hy1-row
    - kana-yoon
    - mark-yoon-small
  cumulativeBeforeCount: 213
  cumulativeCount: 164
---

# ایستگاه ۹ — یُوئون ۱ — きゃ و しゃ

- نوع: `kana` · هسته: بله · زمان: ~۱۵′
- هدف: قاعدهٔ کانای کوچک ゃゅょ و بسته‌های きゃ/しゃ را می‌خوانی: یک مورا، نه دو
- پیش‌نیازها (محافظت‌شده): `stn-kxp-08-review-voiced`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ゃ` · `glyph-ゅ` · `glyph-ょ` · `hira-kya` · `hira-kyo` · `hira-kyu` · `hira-sha` · `hira-sho` · `hira-shu` · `hy1-row` · `kana-yoon` · `mark-yoon-small`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-09-yoon-ks-warmup` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-warmup
kind: exercise
id: blk-stn-kxp-09-yoon-ks-warmup
exerciseIds:
  - ex-kana-h6-warm-1
  - ex-kana-h6-warm-2
  - ex-kana-h6-warm-3
```

### سؤال `ex-kana-h6-warm-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h6-warm-1
op: keep
id: ex-kana-h6-warm-1
type: kana-listening
targetSkill: vocab
targetConcept: hira-sa
assessesConcepts:
  - hira-sa
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: き
  - id: b
    label: さ
  - id: c
    label: す
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «き» صدای «کی» است — شنیده‌شده «سا» بود.
  c: «す» صدای «سو» است — شنیده‌شده «سا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.
  f3ExplainFa: «さ» با خوانش «سا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-sa`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سا» را جست‌وجو کن.

### سؤال `ex-kana-h6-warm-2` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h6-warm-2
op: keep
id: ex-kana-h6-warm-2
type: kana-listening
targetSkill: vocab
targetConcept: hira-shi
assessesConcepts:
  - hira-shi
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: さ
  - id: b
    label: せ
  - id: c
    label: し
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «さ» صدای «سا» است — شنیده‌شده «شی» بود.
  b: «せ» صدای «سه» است — شنیده‌شده «شی» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «شی» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.
  f3ExplainFa: «し» با خوانش «شی» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-shi`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شی» را جست‌وجو کن.

### سؤال `ex-kana-h6-warm-3` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-h6-warm-3
op: keep
id: ex-kana-h6-warm-3
type: kana-listening
targetSkill: vocab
targetConcept: hira-su
assessesConcepts:
  - hira-su
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: す
  - id: b
    label: さ
  - id: c
    label: し
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «さ» صدای «سا» است — شنیده‌شده «سو» بود.
  c: «し» صدای «شی» است — شنیده‌شده «سو» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «سو» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.
  f3ExplainFa: «す» با خوانش «سو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-su`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «سو» را جست‌وجو کن.

## بلوک 2 · `blk-stn-kxp-09-yoon-ks-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-09-yoon-ks-prereq
kind: rule-prereq
id: blk-stn-kxp-09-yoon-ks-prereq
titleFa: یادآوری ردیف や و دوقلوهای کوچکش
items:
  - glyph: や
    readingFa: یا
    noteFa: یادت هست؟ مستقل — یک ضربهٔ خودش.
  - glyph: ゆ
    readingFa: یو
    noteFa: مستقل — یک ضربهٔ خودش.
  - glyph: よ
    readingFa: یُ
    noteFa: مستقل — یک ضربهٔ خودش.
  - glyph: ゃ
    readingFa: دوقلوی کوچک や
    noteFa: همان شکل، ولی کوچک — به کانای قبل می‌چسبد.
  - glyph: ゅ
    readingFa: دوقلوی کوچک ゆ
    noteFa: همان شکل، ولی کوچک — چسبیده.
  - glyph: ょ
    readingFa: دوقلوی کوچک よ
    noteFa: همان شکل، ولی کوچک — چسبیده.
```

## بلوک 3 · `blk-stn-kxp-09-yoon-ks-step-kyou` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-step-kyou
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-step-kyou
role: notice
bodyFa: '«امروز»: «کیُو». ょ کوچک به き چسبیده و با آن «یک ضربه» شده است — نوشتنِ این واژه را بعدها می‌آموزی؛ الان فقط اندازه را ببین. (آنچه می‌شنوی «کیُ» است: き+ょ. جفت دیگری هم هست — き+ゅ — که «کیو» خوانده می‌شود؛ در تمرین‌ها هر دو را می‌بینی.)'
word:
  ja: きょう
  readingFa: کیُو
  fa: امروز
  highlight:
    - ょ
  beats: 2
```

## بلوک 4 · `blk-stn-kxp-09-yoon-ks-contrast-kyou` — rule-contrast (اسلاید تقابل)
```yaml blk:blk-stn-kxp-09-yoon-ks-contrast-kyou
kind: rule-contrast
id: blk-stn-kxp-09-yoon-ks-contrast-kyou
titleFa: کوچک = فشرده، بزرگ = جدا
a:
  ja: きょう
  readingFa: کیُو
  fa: امروز (۲ ضربه)
  highlight:
    - ょ
  beats: 2
b:
  ja: きよう
  readingFa: کی‌یُو
  fa: این شکل واژه نیست — よ بزرگ جدا مانده (۳ ضربه)
  highlight:
    - よ
  beats: 3
ask:
  questionFa: کدام دو ضربه است؟
  options:
    - id: a
      label: きょう (با ょ کوچک)
    - id: b
      label: きよう (با よ بزرگ)
  correctOptionId: a
  revealFa: «کیُو» دو ضربه است (کیُ — اُو)؛ «کی‌یُو» سه ضربه (کی — یُ — اُو). اندازهٔ ゃゅょ همان فشردگی است.
```

## بلوک 5 · `blk-stn-kxp-09-yoon-ks-step-concept` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-step-concept
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-step-concept
role: explain
titleFa: یُوئون — کوچک یعنی فشرده
bodyFa: کانای کوچک ゃゅょ صدای مستقل ندارد — به کانای قبل می‌چسبد و با آن یک مورا می‌شود. اندازه در ژاپنی معنا دارد؛ مثل فرق «کیــا» و «کی‌یا» در تلفظ فارسی.
miniTable:
  headers:
    - فشرده (۱ مورا)
    - جدا (۲ مورا)
    - شنیدن
  rows:
    - - きゃ = کیا
      - きや = کی‌یا
      - 'فشرده: یک ضربه'
    - - しゃ = شا
      - しや = شی‌یا
      - 'فشرده: یک ضربه'
```

## بلوک 6 · `blk-stn-kxp-09-yoon-ks-predict-kaisha` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-predict-kaisha
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-predict-kaisha
role: notice
bodyFa: این واژه «شرکت» است. حدس بزن و جواب را ببین.
word:
  ja: かいしゃ
  readingFa: کایشا
  fa: شرکت
  highlight:
    - しゃ
  beats: 3
ask:
  questionFa: «しゃ» چند ضربه است؟
  options:
    - id: a
      label: یک ضربه (فشرده)
    - id: b
      label: دو ضربه (شی — یا)
  correctOptionId: a
  revealFa: 'یک ضربه — «کایشا»: کا — اِی — شا. اگر «شی‌یا» بخوانی سه ضربهٔ جدا می‌شود.'
```

## بلوک 7 · `blk-stn-kxp-09-yoon-ks-card-hira-kya` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-kya
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-kya
kanaId: hira-kya
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-09-yoon-ks-card-hira-kyu` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-kyu
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-kyu
kanaId: hira-kyu
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-09-yoon-ks-card-hira-kyo` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-kyo
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-kyo
kanaId: hira-kyo
showRomaji: false
```

## بلوک 10 · `blk-stn-kxp-09-yoon-ks-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-quiz-1
kind: exercise
id: blk-stn-kxp-09-yoon-ks-quiz-1
exerciseIds:
  - ex-kxp-hy1-rec-1
```

### سؤال `ex-kxp-hy1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy1-rec-1
op: keep
id: ex-kxp-hy1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-kya
assessesConcepts:
  - hira-kya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: きゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیا»
  - id: b
    label: «کییا»
  - id: c
    label: «کیو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — きや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ きゅ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این きゃ است — き با ゃ کوچکِ چسبیده. خوانشش «کیا» است.
  f2HintFa: ゃ کوچک فشرده (کیا) — や بزرگ جدا (کی‌یا). اندازه معنا دارد.
  f3ExplainFa: きゃ = «کیا» — き + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-card-hira-kya
```
- هدف: `hira-kya`
- صوت: —
- Hint (F2): ゃ کوچک فشرده (کیا) — や بزرگ جدا (کی‌یا). اندازه معنا دارد.

## بلوک 11 · `blk-stn-kxp-09-yoon-ks-card-hira-sha` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-sha
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-sha
kanaId: hira-sha
showRomaji: false
```

## بلوک 12 · `blk-stn-kxp-09-yoon-ks-card-hira-shu` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-shu
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-shu
kanaId: hira-shu
showRomaji: false
```

## بلوک 13 · `blk-stn-kxp-09-yoon-ks-card-hira-sho` — kana-card
```yaml blk:blk-stn-kxp-09-yoon-ks-card-hira-sho
kind: kana-card
id: blk-stn-kxp-09-yoon-ks-card-hira-sho
kanaId: hira-sho
showRomaji: false
```

## بلوک 14 · `blk-stn-kxp-09-yoon-ks-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-quiz-2
kind: exercise
id: blk-stn-kxp-09-yoon-ks-quiz-2
exerciseIds:
  - ex-kxp-hy1-rec-2
```

### سؤال `ex-kxp-hy1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy1-rec-2
op: keep
id: ex-kxp-hy1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-sha
assessesConcepts:
  - hira-sha
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: しゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شی»
  - id: b
    label: «کو»
  - id: c
    label: «شا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شی» خوانشِ し بزرگ است — ゃ کوچک فشرده‌اش را ببین.
  b: «کو» ربطی به しゃ ندارد — ردیف か را با فشرده اشتباه گرفتی.
production: null
feedback:
  f1Fa: این しゃ است — し با ゃ کوچک. خوانشش «شا» در یک ضربه است.
  f2HintFa: 'ゃ کوچک فشرده می‌کند: し «شی» + ゃ = «شا» — یک مورا.'
  f3ExplainFa: しゃ = «شا» — し + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-card-hira-sha
```
- هدف: `hira-sha`
- صوت: —
- Hint (F2): ゃ کوچک فشرده می‌کند: し «شی» + ゃ = «شا» — یک مورا.

## بلوک 15 · `blk-stn-kxp-09-yoon-ks-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-09-yoon-ks-apply
kind: example-set
id: blk-stn-kxp-09-yoon-ks-apply
examples:
  - id: ex-stn-kana-h6-apply-0
    role: varied
    ja: いしゃ
    reading: ایشا
    fa: پزشک
    whyFa: همان しゃ فشرده — با 「いしや» (ای-شی-یا) اشتباه نشود.
```

## بلوک 16 · `blk-stn-kxp-09-yoon-ks-step-byouin` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-step-byouin
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-step-byouin
role: notice
titleFa: جفت معروفِ کوچک/بزرگ
bodyFa: 'یک جفت معروف که حالا می‌توانی کامل بخوانی: びょういん (بیمارستان) در برابر びよういん (آرایشگاه!) — یک نویسهٔ کوچک/بزرگ، دو جهان.'
word:
  ja: びょういん
  readingFa: بیُوین
  fa: بیمارستان
  highlight:
    - ょ
  beats: 4
miniTable:
  headers:
    - شکل
    - صدا
    - واژه
  rows:
    - - は+゛ = ば
      - ب
      - かばん — کیف
    - - ひ+゛ = び
      - ب
      - びょういん — بیمارستان
    - - ふ+゛ = ぶ
      - ب
      - しんぶん — روزنامه
ask:
  questionFa: 「びよういん» (با よ بزرگ) چه معنایی دارد؟
  options:
    - id: a
      label: بیمارستان
    - id: b
      label: آرایشگاه
  correctOptionId: b
  revealFa: آرایشگاه! 「びょういん» (ょ کوچک) بیمارستان است و 「びよういん» (よ بزرگ) آرایشگاه — اندازهٔ یک نویسه معنا را عوض می‌کند.
```

## بلوک 17 · `blk-stn-kxp-09-yoon-ks-step-shashin` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kxp-09-yoon-ks-step-shashin
kind: rule-step
id: blk-stn-kxp-09-yoon-ks-step-shashin
role: notice
titleFa: 'خواندن با یُوئون: しゃしん'
bodyFa: 'حالا یک واژهٔ واقعی با ゃ: しゃしん (عکس). «しゃ» فشردهٔ «ش» + «یا» است — یک ضربه.'
word:
  ja: しゃしん
  readingFa: شاشین
  fa: عکس
  highlight:
    - しゃ
  beats: 2
```

## بلوک 18 · `blk-stn-kxp-09-yoon-ks-rule-yoon` — rule-card (کارت قاعده)
```yaml blk:blk-stn-kxp-09-yoon-ks-rule-yoon
kind: rule-card
id: blk-stn-kxp-09-yoon-ks-rule-yoon
patternJa: きゃ (۱ مورا) ≠ きや (۲ مورا)
titleFa: 'کارت مرجع: یُوئون ゃゅょ'
bodyFa: 'ゃゅょ کوچک = فشرده با کانای قبل (یک مورا)؛ やゆよ بزرگ = مورای مستقل. کوچک/بزرگ را دیدی و شنیدی: اندازه معنا می‌سازد.'
structureTable:
  headers:
    - فشرده (۱ مورا)
    - جدا (۲ مورا)
    - شنیدن
  rows:
    - - きゃ = کیا
      - きや = کی‌یا
      - 'فشرده: یک ضربه'
    - - しゃ = شا
      - しや = شی‌یا
      - 'فشرده: یک ضربه'
    - - きょう (امروز) = کیُو
      - きよう = کی‌یُو
      - معنا فقط در فشرده است
listenWords:
  - null
  - いしゃ
  - きょう
listenNoteFa: صوتِ فرم‌های جدا (きよう و مانند آن) هنوز تولید نشده — فعلاً شکل فشرده را بشنو.
persianBridgeFa: اسم «کیّا» را یک‌تکه می‌گویی؛ اما اگر وسطش مکث کنی «کی‌یا» می‌شود — دو تکهٔ جدا. ゃゅょ کوچک = یک‌تکه؛ やゆよ بزرگ = دوتکه.
honestyLabelFa: ردیف ひ و は را در ایستگاه‌های پیش از این دیده‌ای؛ びょういん همین‌جا کامل خواندنی است.
```

جدول ساختار (dir=rtl):

| فشرده (۱ مورا) | جدا (۲ مورا) | شنیدن |
| --- | --- | --- |
| きゃ = کیا | きや = کی‌یا | فشرده: یک ضربه |
| しゃ = شا | しや = شی‌یا | فشرده: یک ضربه |
| きょう (امروز) = کیُو | きよう = کی‌یُو | معنا فقط در فشرده است |


## بلوک 19 · `blk-stn-kxp-09-yoon-ks-routed-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-routed-1
kind: exercise
id: blk-stn-kxp-09-yoon-ks-routed-1
exerciseIds:
  - ex-kana-h6-asm-1
  - ex-kana-h6-asm-2
  - ex-kana-h6-asm-3
  - ex-kana-h6-asm-4
  - ex-kana-h6-clo-1
```

### سؤال `ex-kana-h6-asm-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-asm-1
op: keep
id: ex-kana-h6-asm-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: عدد ۹'
promptJa: きゅう
promptJaReading: کیوو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیو»
  - id: b
    label: «کیوو»
  - id: c
    label: «کی‌یوو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: واکهٔ پایانی (う) کشیده است — جا نینداز.
  c: یک فشردگی و یک کشش؛ «کی‌یُوو» سه مورای جدا نه.
production: null
feedback:
  f1Fa: 「きゅ» فشرده + 「う» کشش.
  f2HintFa: کیُ-و.
  f3ExplainFa: 「きゅう」 = «کیوو» (۹) — きゅ یک مورا + う.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کیُ-و.

### سؤال `ex-kana-h6-asm-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-asm-2
op: keep
id: ex-kana-h6-asm-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: مهمان'
promptJa: きゃく
promptJaReading: کیاکو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کی‌یاکو»
  - id: b
    label: «کیاکو»
  - id: c
    label: «کیوکو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「きゃ» فشرده است نه «کی‌یا».
  c: 「きょ» نیست — مصوت «ا» است.
production: null
feedback:
  f1Fa: کوچک یا بزرگ؟ یک ضربه یا دو؟
  f2HintFa: کیا-کو.
  f3ExplainFa: 「きゃく」 = «کیاکو» (مهمان) — きゃ یک مورا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کیا-کو.

### سؤال `ex-kana-h6-asm-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-asm-3
op: keep
id: ex-kana-h6-asm-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «امروز»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: かいしゃ
  - id: b
    label: きょう
  - id: c
    label: きょ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کای‌شا» = شرکت — واژهٔ دیگری از همین درس.
  c: این فقط «کیو» است — 「う» آخر جا افتاده.
production: null
feedback:
  f1Fa: 'به اندازهٔ «یو» نگاه کن: کوچک یا بزرگ؟'
  f2HintFa: کوچک = فشرده.
  f3ExplainFa: 「きょう» = امروز (۲ مورا).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کوچک = فشرده.

### سؤال `ex-kana-h6-asm-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-asm-4
op: keep
id: ex-kana-h6-asm-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: کدام واژه یعنی «پزشک»؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: しゃしん
  - id: b
    label: いしゃ
  - id: c
    label: しゃい
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «شاشِن» = عکس — واژهٔ دیگری از همین درس.
  c: ترتیب واج‌ها را ببین.
production: null
feedback:
  f1Fa: فشرده یا جدا؟
  f2HintFa: ای-شا.
  f3ExplainFa: 「いしゃ» = پزشک — しゃ یک مورا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): ای-شا.

### سؤال `ex-kana-h6-clo-1` — cloze (جای‌خالی الگو) · d۲ · practice
```yaml ex:ex-kana-h6-clo-1
op: keep
id: ex-kana-h6-clo-1
type: cloze
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: واژهٔ «امروز» را کامل کن — به اندازهٔ کانا دقت کن
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ょ
  - id: b
    label: よ
  - id: c
    label: や
correctOptionId: a
clozeTokens:
  - き
  - null
  - う
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「よ» بزرگ است = دو مورا (کی‌یُو). واژهٔ «امروز» فشرده است — ゃゅょ کوچک لازم است.
  c: 「や» ردیف دیگری است.
production: null
feedback:
  f1Fa: «کیُو» با ょ کوچک نوشته می‌شود — «کیُ» بخشِ اولش یک ضربه است.
  f2HintFa: شکل کوچکِ «یو» کدام است؟
  f3ExplainFa: 「きょう」 = きょ+う — ゃゅょ کوچک = یک مورا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): شکل کوچکِ «یو» کدام است؟

## بلوک 20 · `blk-stn-kxp-09-yoon-ks-routed-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-routed-2
kind: exercise
id: blk-stn-kxp-09-yoon-ks-routed-2
exerciseIds:
  - ex-kana-h6-dec-1
  - ex-kana-h6-dec-2
  - ex-kana-h6-dec-3
  - ex-kana-h6-dec-4
  - ex-kana-h6-lis-1
```

### سؤال `ex-kana-h6-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-dec-1
op: keep
id: ex-kana-h6-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-yoon
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: پزشک'
promptJa: いしゃ
promptJaReading: ایشا
audio: null
audioLineRef: null
options:
  - id: a
    label: «ایشی»
  - id: b
    label: «ایشا»
  - id: c
    label: «ایشان»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「しゃ» = «شا» — «شی» نیست.
  c: «ن» در واژه نیست.
production: null
feedback:
  f1Fa: 「しゃ» فشرده است — «شا» را یک‌تکه بخوان.
  f2HintFa: 'کانا به کانا بخوان: «ای»…'
  f3ExplainFa: «いしゃ» = «ایشا» (پزشک).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-yoon`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ای»…

### سؤال `ex-kana-h6-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-dec-2
op: keep
id: ex-kana-h6-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: شرکت'
promptJa: かいしゃ
promptJaReading: کایشا
audio: null
audioLineRef: null
options:
  - id: a
    label: «گایشا»
  - id: b
    label: «کایشی»
  - id: c
    label: «کایشا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 「か» = «کا»، نه «گا».
  b: 「しゃ» = «شا» — «شی» نه.
production: null
feedback:
  f1Fa: 「か» بی‌علامت می‌ماند و 「しゃ» فشرده است — دو صدا را با هم ادا کن.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «かいしゃ» = «کایشا» (شرکت).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

### سؤال `ex-kana-h6-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-dec-3
op: keep
id: ex-kana-h6-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: امروز'
promptJa: きょう
promptJaReading: کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیُون»
  - id: b
    label: «کیُ»
  - id: c
    label: «کیُو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ن» ندارد.
  b: 「う» آخر کشش می‌سازد — بدون آن فقط صدای فشرده می‌ماند.
production: null
feedback:
  f1Fa: きょ یک صدای فشرده است و う کششِ همان واکه را می‌سازد — دو مورا، در یک ضرب.
  f2HintFa: 'کانا به کانا بخوان: «ک»…'
  f3ExplainFa: «きょう» = «کیُو» (امروز).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ک»…

### سؤال `ex-kana-h6-dec-4` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-h6-dec-4
op: keep
id: ex-kana-h6-dec-4
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: ده / ده‌تا'
promptJa: じゅう
promptJaReading: جوو
audio: null
audioLineRef: null
options:
  - id: a
    label: «جو»
  - id: b
    label: «جوون»
  - id: c
    label: «جوو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: کششِ پایانی «و» جا افتاده — じゅ+う یعنی «جوو».
  b: «ن» اضافه ندارد.
production: null
feedback:
  f1Fa: 「じゅ» فشرده + 「う» کشش = «جوو».
  f2HintFa: 'کانا به کانا بخوان: «ج»…'
  f3ExplainFa: «じゅう» = «جوو» (ده / ده‌تا).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «ج»…

### سؤال `ex-kana-h6-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h6-lis-1
op: keep
id: ex-kana-h6-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: きょう
promptJaReading: کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: きよう
  - id: b
    label: きょう
  - id: c
    label: きょ
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 'این دوتکه است: کی-یو. واژهٔ شنیده‌شده یک‌تکه است.'
  c: 'کوتاه بود — فقط «کیو»؛ واژهٔ شنیده‌شده کشیده است: «کیو-اُو».'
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

## بلوک 21 · `blk-stn-kxp-09-yoon-ks-routed-3` — exercise (تمرین)
```yaml blk:blk-stn-kxp-09-yoon-ks-routed-3
kind: exercise
id: blk-stn-kxp-09-yoon-ks-routed-3
exerciseIds:
  - ex-kana-h6-lis-2
  - ex-kana-h6-prd-1
  - ex-kana-p4-dec-shashin
  - ex-kana-p4-rec-yo-small
  - ex-kana-p4-rl-kyou
```

### سؤال `ex-kana-h6-lis-2` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-h6-lis-2
op: keep
id: ex-kana-h6-lis-2
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: いしゃ
promptJaReading: ایشا
audio: null
audioLineRef: null
options:
  - id: a
    label: いしや
  - id: b
    label: いしゃ
  - id: c
    label: しゃい
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: 'سه‌تکه است: ای-شی-یا. واژهٔ شنیده‌شده دو موراست.'
  c: 'چیدمان برعکس بود: «شا-ای»؛ واژهٔ شنیده‌شده «ای-شا» است.'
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

### سؤال `ex-kana-h6-prd-1` — produce-template (تولید نیمه‌آزاد با قطعه‌ها) · d۳ · practice
```yaml ex:ex-kana-h6-prd-1
op: keep
id: ex-kana-h6-prd-1
type: produce-template
targetSkill: production
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: واژهٔ «امروز» را از قطعه‌ها بساز (ترتیب را رعایت کن)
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
  - id: c2
    ja: ょ
  - id: c1
    ja: き
  - id: c3
    ja: う
acceptedChipOrder:
  - c1
  - c2
  - c3
distractorRationaleFa: null
production: null
feedback:
  f1Fa: 'ترتیب را بررسی کن: اول き، بعد ょ کوچک، آخر う.'
  f2HintFa: اول き، بعد ょ کوچک، آخر う.
  f3ExplainFa: 「きょう」 = きょ+う (۲ مورا).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): اول き، بعد ょ کوچک، آخر う.

### سؤال `ex-kana-p4-dec-shashin` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kana-p4-dec-shashin
op: keep
id: ex-kana-p4-dec-shashin
type: kana-decode
targetSkill: vocab
targetConcept: kana-yoon
assessesConcepts:
  - hira-shi
  - hira-n
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: عکس'
promptJa: しゃしん
promptJaReading: شاشین
audio: null
audioLineRef: null
options:
  - id: a
    label: «شاشین»
  - id: b
    label: «شی‌یاشین»
  - id: c
    label: «ساشین»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ゃ کوچک با し فشرده می‌شود — «شا»، نه «شی‌یا».
  c: 「し» خوانش «شی» دارد؛ با ゃ «شا» می‌شود، نه «سا».
production: null
feedback:
  f1Fa: به اندازهٔ ゃ نگاه کن — کوچک است؟
  f2HintFa: し+ゃ = «شا» یک ضربه — گزینهٔ «شی‌یاشین» را حذف کن؛ آن ゃ بزرگ می‌خواهد.
  f3ExplainFa: しゃしん = «شاشین» (عکس) — しゃ فشرده + し + ん.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-step-shashin
```
- هدف: `kana-yoon` + `hira-shi` · `hira-n`
- صوت: —
- Hint (F2): し+ゃ = «شا» یک ضربه — گزینهٔ «شی‌یاشین» را حذف کن؛ آن ゃ بزرگ می‌خواهد.

### سؤال `ex-kana-p4-rec-yo-small` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۳ · practice
```yaml ex:ex-kana-p4-rec-yo-small
op: keep
id: ex-kana-p4-rec-yo-small
type: kana-recognition
targetSkill: vocab
targetConcept: kana-yoon
assessesConcepts:
  - hira-yo
lineRef: null
difficulty: 3
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: きょ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیُ (یک ضربه)»
  - id: b
    label: «کی‌یُ (دو ضربه)»
  - id: c
    label: «کی‌یُوو (سه ضربه)»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: اگر ょ بزرگ بود «کی‌یُ» می‌شد — اندازه در ژاپنی معنا دارد.
  c: کشش اضافه ندارد — ょ کوچک است، جدا خوانده نمی‌شود.
production: null
feedback:
  f1Fa: به اندازهٔ ょ نگاه کن — کوچک است یا بزرگ؟
  f2HintFa: ょ کوچک با کانای قبلش یک ضربه می‌سازد — گزینهٔ «دو ضربه» را حذف کن.
  f3ExplainFa: きょ = «کیُ» — یک ضربه؛ ょ بزرگ (よ) جدا خوانده می‌شد و دو ضربه می‌شد. اندازه در ژاپنی معنا دارد.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-step-kyou
```
- هدف: `kana-yoon` + `hira-yo`
- صوت: —
- Hint (F2): ょ کوچک با کانای قبلش یک ضربه می‌سازد — گزینهٔ «دو ضربه» را حذف کن.

### سؤال `ex-kana-p4-rl-kyou` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۳ · practice
```yaml ex:ex-kana-p4-rl-kyou
op: keep
id: ex-kana-p4-rl-kyou
type: rule-listening
targetSkill: listening
targetConcept: kana-yoon
assessesConcepts:
  - hira-ki
  - hira-yo
lineRef: null
difficulty: 3
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: きょう
promptJaReading: کیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: きょう
  - id: b
    label: きよう
  - id: c
    label: きゅう
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «کی‌یُو» سه ضربه است — شنیدی «کیُو» دو ضربه را.
  c: 「きゅ» «کیو» است — شنیده‌شده «کیُو» با ょ بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-09-yoon-ks-step-kyou
```
- هدف: `kana-yoon` + `hira-ki` · `hira-yo`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-10-yoon-tn.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-10-yoon-tn
  type: kana
  order: 10
  core: true
  prerequisites:
    - stn-kxp-09-yoon-ks
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hy2-row
  estMinutes: 11
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-cha
    - kn-rec-hira-chu
    - kn-rec-hira-cho
    - kn-rec-hira-nya
    - kn-rec-hira-nyu
    - kn-rec-hira-nyo
titleFa: یُوئون ۲ — ちゃ و にゃ
objectiveFa: بسته‌های ちゃ/ちゅ/ちょ و にゃ/にゅ/にょ را می‌خوانی
knowledge:
  taughtHere:
    - hira-cha
    - hira-cho
    - hira-chu
    - hira-nya
    - hira-nyo
    - hira-nyu
    - hy2-row
  cumulativeBeforeCount: 225
  cumulativeCount: 159
---

# ایستگاه ۱۰ — یُوئون ۲ — ちゃ و にゃ

- نوع: `kana` · هسته: بله · زمان: ~۱۱′
- هدف: بسته‌های ちゃ/ちゅ/ちょ و にゃ/にゅ/にょ را می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-09-yoon-ks`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `hira-cha` · `hira-cho` · `hira-chu` · `hira-nya` · `hira-nyo` · `hira-nyu` · `hy2-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-10-yoon-tn-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-10-yoon-tn-prereq
kind: rule-prereq
id: blk-stn-kxp-10-yoon-tn-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: ちや
    readingFa: چی + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: ちゃ
    readingFa: چا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-10-yoon-tn-card-hira-cha` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-cha
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-cha
kanaId: hira-cha
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-10-yoon-tn-card-hira-chu` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-chu
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-chu
kanaId: hira-chu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-10-yoon-tn-card-hira-cho` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-cho
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-cho
kanaId: hira-cho
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-10-yoon-tn-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-10-yoon-tn-quiz-1
kind: exercise
id: blk-stn-kxp-10-yoon-tn-quiz-1
exerciseIds:
  - ex-kxp-hy2-rec-1
```

### سؤال `ex-kxp-hy2-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy2-rec-1
op: keep
id: ex-kxp-hy2-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-cha
assessesConcepts:
  - hira-cha
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ちゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «چا»
  - id: b
    label: «چییا»
  - id: c
    label: «چو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — ちや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ ちゅ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ちゃ است — ち با ゃ کوچکِ چسبیده. خوانشش «چا» است.
  f2HintFa: ちゃ فشرده — ちや «چی‌یا» جدا.
  f3ExplainFa: ちゃ = «چا» — ち + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-10-yoon-tn-card-hira-cha
```
- هدف: `hira-cha`
- صوت: —
- Hint (F2): ちゃ فشرده — ちや «چی‌یا» جدا.

## بلوک 6 · `blk-stn-kxp-10-yoon-tn-card-hira-nya` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-nya
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-nya
kanaId: hira-nya
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-10-yoon-tn-card-hira-nyu` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-nyu
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-nyu
kanaId: hira-nyu
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-10-yoon-tn-card-hira-nyo` — kana-card
```yaml blk:blk-stn-kxp-10-yoon-tn-card-hira-nyo
kind: kana-card
id: blk-stn-kxp-10-yoon-tn-card-hira-nyo
kanaId: hira-nyo
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-10-yoon-tn-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-10-yoon-tn-quiz-2
kind: exercise
id: blk-stn-kxp-10-yoon-tn-quiz-2
exerciseIds:
  - ex-kxp-hy2-rcl-1
  - ex-kxp-hy2-rcl-2
```

### سؤال `ex-kxp-hy2-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hy2-rcl-1
op: keep
id: ex-kxp-hy2-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-chu
assessesConcepts:
  - hira-chu
lineRef: null
difficulty: 1
promptFa: کانای «چو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ちゅ
  - id: b
    label: ちゆ
  - id: c
    label: ちゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ちゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ちゃ است — کانای دیگری از همین بسته با خوانشِ «چا».
production: null
feedback:
  f1Fa: کانای «چو» این نیست — ち با ゅ کوچکِ چسبیده.
  f2HintFa: ちゅ فشرده — ちゆ «چی‌یو» جدا.
  f3ExplainFa: «چو» = ちゅ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-10-yoon-tn-card-hira-chu
```
- هدف: `hira-chu`
- صوت: —
- Hint (F2): ちゅ فشرده — ちゆ «چی‌یو» جدا.

### سؤال `ex-kxp-hy2-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hy2-rcl-2
op: keep
id: ex-kxp-hy2-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-cho
assessesConcepts:
  - hira-cho
lineRef: null
difficulty: 2
promptFa: کانای «چُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ちょ
  - id: b
    label: ちよ
  - id: c
    label: ちゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ちよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ちゃ است — کانای دیگری از همین بسته با خوانشِ «چا».
production: null
feedback:
  f1Fa: کانای «چُ» این نیست — ち با ょ کوچکِ چسبیده.
  f2HintFa: ちょ فشرده — ちよ «چی‌یُ» جدا.
  f3ExplainFa: «چُ» = ちょ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-10-yoon-tn-card-hira-cho
```
- هدف: `hira-cho`
- صوت: —
- Hint (F2): ちょ فشرده — ちよ «چی‌یُ» جدا.

## بلوک 10 · `blk-stn-kxp-10-yoon-tn-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-10-yoon-tn-apply
kind: example-set
id: blk-stn-kxp-10-yoon-tn-apply
examples:
  - id: ex-stn-kana-hy2-apply-0
    role: reading
    ja: ちょっと
    reading: چُت‌تُ
    fa: کمی
    whyFa: 'ちょ فشرده + سوکوئون: صدای «ت» دوچندان می‌شود.'
```

## بلوک 11 · `blk-stn-kxp-10-yoon-tn-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-10-yoon-tn-dec
kind: exercise
id: blk-stn-kxp-10-yoon-tn-dec
exerciseIds:
  - ex-kxp-hy2-dec-1
  - ex-kxp-hy2-dec-2
```

### سؤال `ex-kxp-hy2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy2-dec-1
op: keep
id: ex-kxp-hy2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hy2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: دفترچه'
promptJa: てちょう
promptJaReading: تِچُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «تِچُو»
  - id: b
    label: «تِ‌چی‌یُو»
  - id: c
    label: «تِ‌چوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ょ کوچک فشرده است — «چُ»، نه «چی‌یُ».
  c: ゃ نه ゅ — «چُو»، نه «چوو».
production: null
feedback:
  f1Fa: «تِ‌چُو» — واژه‌ی دفترچه.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: てちょう = «تِ‌چُو» (دفترچه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hy2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy2-dec-2
op: keep
id: ex-kxp-hy2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hy2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کمی'
promptJa: ちょっと
promptJaReading: چُت‌تُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «چُت‌تُ»
  - id: b
    label: «چُتُ»
  - id: c
    label: «چوت‌تُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: سوکوئون っ ضربهٔ «چُ» را دوبرابر می‌کند — «چُت‌تُ».
  c: واکهٔ پایانی کشیده نمی‌شود — همان یک «تُ» است.
production: null
feedback:
  f1Fa: «چُت‌تُ» — واژه‌ی کمی.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ちょっと = «چُت‌تُ» (کمی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 12 · `blk-stn-kxp-10-yoon-tn-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-10-yoon-tn-lis
kind: exercise
id: blk-stn-kxp-10-yoon-tn-lis
exerciseIds:
  - ex-kxp-hy2-lis-1
```

### سؤال `ex-kxp-hy2-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-hy2-lis-1
op: keep
id: ex-kxp-hy2-lis-1
type: rule-listening
targetSkill: listening
targetConcept: hy2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: てちょう
promptJaReading: تِچُو
audio: null
audioLineRef: null
options:
  - id: a
    label: てちょう
  - id: b
    label: てちよ
  - id: c
    label: てちゅう
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «てちよ» چیدمانِ دیگری از همان موراها بود — واژه‌ی شنیده‌شده てちょう است.
  c: «てちゅう» ضربه‌ها را جابه‌جا می‌شنود — واژه‌ی شنیده‌شده てちょう است.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy2-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 13 · `blk-stn-kxp-10-yoon-tn-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-10-yoon-tn-wrapup
kind: wrap-up
id: blk-stn-kxp-10-yoon-tn-wrapup
titleFa: جمع‌بندی — یُوئون ۲ — ちゃ行 و にゃ行
itemsFa:
  - چا و نیا فشرده — اندازهٔ ゃ معنا می‌سازد.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - 'واژه‌ی ちょっと را خواندی — ちょ فشرده + سوکوئون: صدای «ت» دوچندان می‌شود.'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-11-yoon-hm.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-11-yoon-hm
  type: kana
  order: 11
  core: true
  prerequisites:
    - stn-kxp-10-yoon-tn
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hy3-row
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-hya
    - kn-rec-hira-hyu
    - kn-rec-hira-hyo
    - kn-rec-hira-mya
    - kn-rec-hira-myu
    - kn-rec-hira-myo
titleFa: یُوئون ۳ — ひゃ و みゃ
objectiveFa: بسته‌های ひゃ/ひゅ/ひょ و みゃ/みゅ/みょ را می‌خوانی
knowledge:
  taughtHere:
    - hira-hya
    - hira-hyo
    - hira-hyu
    - hira-mya
    - hira-myo
    - hira-myu
    - hy3-row
  cumulativeBeforeCount: 232
  cumulativeCount: 159
---

# ایستگاه ۱۱ — یُوئون ۳ — ひゃ و みゃ

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: بسته‌های ひゃ/ひゅ/ひょ و みゃ/みゅ/みょ را می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-10-yoon-tn`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `hira-hya` · `hira-hyo` · `hira-hyu` · `hira-mya` · `hira-myo` · `hira-myu` · `hy3-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-11-yoon-hm-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-11-yoon-hm-prereq
kind: rule-prereq
id: blk-stn-kxp-11-yoon-hm-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: ひや
    readingFa: هی + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: ひゃ
    readingFa: هیا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-11-yoon-hm-card-hira-hya` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-hya
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-hya
kanaId: hira-hya
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-11-yoon-hm-card-hira-hyu` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-hyu
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-hyu
kanaId: hira-hyu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-11-yoon-hm-card-hira-hyo` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-hyo
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-hyo
kanaId: hira-hyo
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-11-yoon-hm-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-11-yoon-hm-quiz-1
kind: exercise
id: blk-stn-kxp-11-yoon-hm-quiz-1
exerciseIds:
  - ex-kxp-hy3-rec-1
```

### سؤال `ex-kxp-hy3-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy3-rec-1
op: keep
id: ex-kxp-hy3-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-hya
assessesConcepts:
  - hira-hya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ひゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «هیا»
  - id: b
    label: «هییا»
  - id: c
    label: «هیو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — ひや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ ひゅ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ひゃ است — ひ با ゃ کوچکِ چسبیده. خوانشش «هیا» است.
  f2HintFa: ひゃ فشرده — ひや «هی‌یا» جدا.
  f3ExplainFa: ひゃ = «هیا» — ひ + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-11-yoon-hm-card-hira-hya
```
- هدف: `hira-hya`
- صوت: —
- Hint (F2): ひゃ فشرده — ひや «هی‌یا» جدا.

## بلوک 6 · `blk-stn-kxp-11-yoon-hm-card-hira-mya` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-mya
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-mya
kanaId: hira-mya
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-11-yoon-hm-card-hira-myu` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-myu
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-myu
kanaId: hira-myu
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-11-yoon-hm-card-hira-myo` — kana-card
```yaml blk:blk-stn-kxp-11-yoon-hm-card-hira-myo
kind: kana-card
id: blk-stn-kxp-11-yoon-hm-card-hira-myo
kanaId: hira-myo
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-11-yoon-hm-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-11-yoon-hm-quiz-2
kind: exercise
id: blk-stn-kxp-11-yoon-hm-quiz-2
exerciseIds:
  - ex-kxp-hy3-rcl-1
  - ex-kxp-hy3-rcl-2
```

### سؤال `ex-kxp-hy3-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hy3-rcl-1
op: keep
id: ex-kxp-hy3-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-hyu
assessesConcepts:
  - hira-hyu
lineRef: null
difficulty: 1
promptFa: کانای «هیو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ひゅ
  - id: b
    label: ひゆ
  - id: c
    label: ひゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ひゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ひゃ است — کانای دیگری از همین بسته با خوانشِ «هیا».
production: null
feedback:
  f1Fa: کانای «هیو» این نیست — ひ با ゅ کوچکِ چسبیده.
  f2HintFa: ひゅ فشرده — ひゆ «هی‌یو» جدا.
  f3ExplainFa: «هیو» = ひゅ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-11-yoon-hm-card-hira-hyu
```
- هدف: `hira-hyu`
- صوت: —
- Hint (F2): ひゅ فشرده — ひゆ «هی‌یو» جدا.

### سؤال `ex-kxp-hy3-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hy3-rcl-2
op: keep
id: ex-kxp-hy3-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-hyo
assessesConcepts:
  - hira-hyo
lineRef: null
difficulty: 2
promptFa: کانای «هیُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ひょ
  - id: b
    label: ひよ
  - id: c
    label: ひゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ひよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ひゃ است — کانای دیگری از همین بسته با خوانشِ «هیا».
production: null
feedback:
  f1Fa: کانای «هیُ» این نیست — ひ با ょ کوچکِ چسبیده.
  f2HintFa: ひょ فشرده — ひよ «هی‌یُ» جدا.
  f3ExplainFa: «هیُ» = ひょ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-11-yoon-hm-card-hira-hyo
```
- هدف: `hira-hyo`
- صوت: —
- Hint (F2): ひょ فشرده — ひよ «هی‌یُ» جدا.

## بلوک 10 · `blk-stn-kxp-11-yoon-hm-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-11-yoon-hm-apply
kind: example-set
id: blk-stn-kxp-11-yoon-hm-apply
examples:
  - id: ex-stn-kana-hy3-apply-0
    role: reading
    ja: びょういん
    reading: بیُوین
    fa: بیمارستان
    whyFa: ょ کوچک — با よ بزرگ «آرایشگاه» می‌شود!
```

## بلوک 11 · `blk-stn-kxp-11-yoon-hm-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-11-yoon-hm-dec
kind: exercise
id: blk-stn-kxp-11-yoon-hm-dec
exerciseIds:
  - ex-kxp-hy3-dec-1
  - ex-kxp-hy3-dec-2
```

### سؤال `ex-kxp-hy3-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy3-dec-1
op: keep
id: ex-kxp-hy3-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hy3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: صد'
promptJa: ひゃく
promptJaReading: هیاَکو
audio: null
audioLineRef: null
options:
  - id: a
    label: «هیاَکو»
  - id: b
    label: «هی‌یاَکو»
  - id: c
    label: «هیاَکُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ゃ کوچک فشرده است — «هیا»، نه «هی‌یا».
  c: 「く」 = «کو» کوتاه، نه «کُو».
production: null
feedback:
  f1Fa: «هیاَکو» — واژه‌ی صد.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ひゃく = «هیاَکو» (صد).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hy3-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy3-dec-2
op: keep
id: ex-kxp-hy3-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hy3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: بیمارستان'
promptJa: びょういん
promptJaReading: بیُوین
audio: null
audioLineRef: null
options:
  - id: a
    label: «بیُوین»
  - id: b
    label: «بی‌یُوین»
  - id: c
    label: «بیوین»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ょ کوچک فشرده است — «بیُ»؛ با よ بزرگ «آرایشگاه» می‌شود!
  c: ょ کششِ یُو دارد — «بیُوین»، نه «بیوین».
production: null
feedback:
  f1Fa: «بیُوین» — واژه‌ی بیمارستان.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: びょういん = «بیُوین» (بیمارستان).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 12 · `blk-stn-kxp-11-yoon-hm-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-11-yoon-hm-wrapup
kind: wrap-up
id: blk-stn-kxp-11-yoon-hm-wrapup
titleFa: جمع‌بندی — یُوئون ۳ — ひゃ行 و みゃ行
itemsFa:
  - هیا و میا فشرده — جفتِ بیمارستان/آرایشگاه را کامل می‌بینی.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی びょういん را خواندی — ょ کوچک — با よ بزرگ «آرایشگاه» می‌شود!
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-12-yoon-r.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-12-yoon-r
  type: kana
  order: 12
  core: true
  prerequisites:
    - stn-kxp-11-yoon-hm
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts:
    - hy4-row
  estMinutes: 8
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-hira-rya
    - kn-rec-hira-ryu
    - kn-rec-hira-ryo
titleFa: یُوئون ۴ — りゃ
objectiveFa: بسته‌های りゃ/りゅ/りょ را می‌خوانی — آخرین بستهٔ هیراگانا
knowledge:
  taughtHere:
    - hira-rya
    - hira-ryo
    - hira-ryu
    - hy4-row
  cumulativeBeforeCount: 239
  cumulativeCount: 156
---

# ایستگاه ۱۲ — یُوئون ۴ — りゃ

- نوع: `kana` · هسته: بله · زمان: ~۸′
- هدف: بسته‌های りゃ/りゅ/りょ را می‌خوانی — آخرین بستهٔ هیراگانا
- پیش‌نیازها (محافظت‌شده): `stn-kxp-11-yoon-hm`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `hira-rya` · `hira-ryo` · `hira-ryu` · `hy4-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-12-yoon-r-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-12-yoon-r-prereq
kind: rule-prereq
id: blk-stn-kxp-12-yoon-r-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: りや
    readingFa: ری + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: りゃ
    readingFa: ریا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-12-yoon-r-card-hira-rya` — kana-card
```yaml blk:blk-stn-kxp-12-yoon-r-card-hira-rya
kind: kana-card
id: blk-stn-kxp-12-yoon-r-card-hira-rya
kanaId: hira-rya
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-12-yoon-r-card-hira-ryu` — kana-card
```yaml blk:blk-stn-kxp-12-yoon-r-card-hira-ryu
kind: kana-card
id: blk-stn-kxp-12-yoon-r-card-hira-ryu
kanaId: hira-ryu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-12-yoon-r-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-12-yoon-r-quiz-1
kind: exercise
id: blk-stn-kxp-12-yoon-r-quiz-1
exerciseIds:
  - ex-kxp-hy4-rec-1
```

### سؤال `ex-kxp-hy4-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-hy4-rec-1
op: keep
id: ex-kxp-hy4-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-rya
assessesConcepts:
  - hira-rya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: りゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریا»
  - id: b
    label: «رییا»
  - id: c
    label: «ریو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — りや؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ りゅ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این りゃ است — り با ゃ کوچکِ چسبیده. خوانشش «ریا» است.
  f2HintFa: りゃ فشرده — りや «ری‌یا» جدا.
  f3ExplainFa: りゃ = «ریا» — り + ゃ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-12-yoon-r-card-hira-rya
```
- هدف: `hira-rya`
- صوت: —
- Hint (F2): りゃ فشرده — りや «ری‌یا» جدا.

## بلوک 5 · `blk-stn-kxp-12-yoon-r-card-hira-ryo` — kana-card
```yaml blk:blk-stn-kxp-12-yoon-r-card-hira-ryo
kind: kana-card
id: blk-stn-kxp-12-yoon-r-card-hira-ryo
kanaId: hira-ryo
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-12-yoon-r-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-12-yoon-r-quiz-2
kind: exercise
id: blk-stn-kxp-12-yoon-r-quiz-2
exerciseIds:
  - ex-kxp-hy4-rcl-1
  - ex-kxp-hy4-rcl-2
```

### سؤال `ex-kxp-hy4-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-hy4-rcl-1
op: keep
id: ex-kxp-hy4-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: hira-ryu
assessesConcepts:
  - hira-ryu
lineRef: null
difficulty: 1
promptFa: کانای «ریو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: りゅ
  - id: b
    label: りゆ
  - id: c
    label: りゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این りゆ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این りゃ است — کانای دیگری از همین بسته با خوانشِ «ریا».
production: null
feedback:
  f1Fa: کانای «ریو» این نیست — り با ゅ کوچکِ چسبیده.
  f2HintFa: りゅ فشرده — りゆ «ری‌یو» جدا.
  f3ExplainFa: «ریو» = りゅ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-12-yoon-r-card-hira-ryu
```
- هدف: `hira-ryu`
- صوت: —
- Hint (F2): りゅ فشرده — りゆ «ری‌یو» جدا.

### سؤال `ex-kxp-hy4-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-hy4-rcl-2
op: keep
id: ex-kxp-hy4-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: hira-ryo
assessesConcepts:
  - hira-ryo
lineRef: null
difficulty: 2
promptFa: کانای «ریُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: りょ
  - id: b
    label: りよ
  - id: c
    label: りゃ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این りよ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این りゃ است — کانای دیگری از همین بسته با خوانشِ «ریا».
production: null
feedback:
  f1Fa: کانای «ریُ» این نیست — り با ょ کوچکِ چسبیده.
  f2HintFa: りょ فشرده — りよ «ری‌یُ» جدا.
  f3ExplainFa: «ریُ» = りょ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-12-yoon-r-card-hira-ryo
```
- هدف: `hira-ryo`
- صوت: —
- Hint (F2): りょ فشرده — りよ «ری‌یُ» جدا.

## بلوک 7 · `blk-stn-kxp-12-yoon-r-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-12-yoon-r-apply
kind: example-set
id: blk-stn-kxp-12-yoon-r-apply
examples:
  - id: ex-stn-kana-hy4-apply-0
    role: reading
    ja: りょかん
    reading: ریُوکان
    fa: هتل سنتی
    whyFa: りょ فشرده — یک مورا.
```

## بلوک 8 · `blk-stn-kxp-12-yoon-r-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-12-yoon-r-dec
kind: exercise
id: blk-stn-kxp-12-yoon-r-dec
exerciseIds:
  - ex-kxp-hy4-dec-1
  - ex-kxp-hy4-dec-2
```

### سؤال `ex-kxp-hy4-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy4-dec-1
op: keep
id: ex-kxp-hy4-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: hy4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: اژدها'
promptJa: りゅう
promptJaReading: ریوو
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریوو»
  - id: b
    label: «ری‌یوو»
  - id: c
    label: «ریو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ゅ کوچک فشرده است — «ریو»، نه «ری‌یو».
  c: ゅう کشیده است — «ریوو»، نه «ریو».
production: null
feedback:
  f1Fa: «ریوو» — واژه‌ی اژدها.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: りゅう = «ریوو» (اژدها).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-hy4-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-hy4-dec-2
op: keep
id: ex-kxp-hy4-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: hy4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: هتل سنتی'
promptJa: りょかん
promptJaReading: ریُوکان
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریُوکان»
  - id: b
    label: «ری‌یُوکان»
  - id: c
    label: «ریوکان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ょ کوچک فشرده است — «ریُ»، نه «ری‌یُ».
  c: ょ نه ゅ — «ریُ»، نه «ریو».
production: null
feedback:
  f1Fa: «ریُوکان» — واژه‌ی هتل سنتی.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: りょかん = «ریُوکان» (هتل سنتی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hy4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 9 · `blk-stn-kxp-12-yoon-r-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-12-yoon-r-wrapup
kind: wrap-up
id: blk-stn-kxp-12-yoon-r-wrapup
titleFa: جمع‌بندی — یُوئون ۴ — りゃ行
itemsFa:
  - ریا، ریو، ریُ — آخرین بستهٔ یُوئون هیراگانا.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی りょかん را خواندی — りょ فشرده — یک مورا.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-13-review-yoon.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-a-hira-expansion
station:
  slug: stn-kxp-13-review-yoon
  type: practice
  order: 13
  core: true
  prerequisites:
    - stn-kxp-12-yoon-r
  lineRefs: []
  objectiveCode: kana-hira-expansion
  teachesConcepts: null
  estMinutes: 8
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: مرور — یُوئون هیراگانا
objectiveFa: کانای کوچک و بزرگ را در نوشتار و مورا تفکیک می‌کنی
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 243
  cumulativeCount: 152
---

# ایستگاه ۱۳ — مرور — یُوئون هیراگانا

- نوع: `practice` · هسته: بله · زمان: ~۸′
- هدف: کانای کوچک و بزرگ را در نوشتار و مورا تفکیک می‌کنی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-12-yoon-r`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-12-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-12-scene
kind: scene
id: blk-stn-kxp-12-scene
titleFa: مرور یُوئون
bodyFa: 'کانای کوچک ゃ/ゅ/ょ قلبِ یُوئون است: به کانای قبلی می‌چسبد و یک مورای تازه می‌سازد. کانای بزرگ や/ゆ/よ مستقل‌اند و خودشان یک مورا دارند. در این مرور تفاوتِ «فشرده و دو-مورایی» را در نوشتار و صدا تمرین می‌کنی.'
```

## بلوک 2 · `blk-stn-kxp-12-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-12-dec
kind: exercise
id: blk-stn-kxp-12-dec
exerciseIds:
  - ex-kxp-12-dec-1
  - ex-kxp-12-dec-2
  - ex-kxp-12-dec-3
```

### سؤال `ex-kxp-12-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-12-dec-1
op: keep
id: ex-kxp-12-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: «کِی‌یا» — دو مورا (سُفته)'
promptJa: きや
promptJaReading: کی‌یا
audio: null
audioLineRef: null
options:
  - id: a
    label: «کی‌یا»
  - id: b
    label: ««کیا»»
  - id: c
    label: ««کِیا»»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: や بزرگ است — دو مورا جدا.
  c: や بزرگ است — دو مورا جدا.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «きや» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «کی‌…» شروع می‌شود.
  f3ExplainFa: «きや» = «کی‌یا» («کِی‌یا» — دو مورا (سُفته)).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «کی‌…» شروع می‌شود.

### سؤال `ex-kxp-12-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-12-dec-2
op: keep
id: ex-kxp-12-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: یک مورا (فشرده) — ャ خانوادهٔ یا'
promptJa: きゃ
promptJaReading: کیا
audio: null
audioLineRef: null
options:
  - id: a
    label: ««کی‌یا»»
  - id: b
    label: «کیا»
  - id: c
    label: ««کی‌او»»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ゃ کوچک است — یک مورا پیوسته.
  c: ゃ کوچک است — یک مورا پیوسته.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «きゃ» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «کیا…» شروع می‌شود.
  f3ExplainFa: «きゃ» = «کیا» («کیا» — یک مورا (فشرده)).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «کیا…» شروع می‌شود.

### سؤال `ex-kxp-12-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-12-dec-3
op: keep
id: ex-kxp-12-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: یک مورا فشرده — به کانای کوچک دقت کن'
promptJa: しゃ
promptJaReading: شا
audio: null
audioLineRef: null
options:
  - id: a
    label: ««شی‌یا»»
  - id: b
    label: ««سا»»
  - id: c
    label: «شا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ゃ کوچک به し می‌چسبد.
  b: ゃ کوچک به し می‌چسبد.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «しゃ» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «شا…» شروع می‌شود.
  f3ExplainFa: «しゃ» = «شا» («شا» — یک مورا).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «شا…» شروع می‌شود.

## بلوک 3 · `blk-stn-kxp-12-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-12-lis
kind: exercise
id: blk-stn-kxp-12-lis
exerciseIds:
  - ex-kxp-12-lis-1
  - ex-kxp-12-lis-2
```

### سؤال `ex-kxp-12-lis-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-12-lis-1
op: keep
id: ex-kxp-12-lis-1
type: kana-listening
targetSkill: vocab
targetConcept: hira-kyo
assessesConcepts:
  - hira-kyo
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: hira-ki
  - id: b
    label: きょ
  - id: c
    label: hira-a
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «hira-ki» صدای کانای دیگری است — شنیده‌شده «کیُ» بود.
  c: «hira-a» صدای کانای دیگری است — شنیده‌شده «کیُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «کیُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کیُ» را جست‌وجو کن.
  f3ExplainFa: «きょ» با خوانش «کیُ» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-kyo`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کیُ» را جست‌وجو کن.

### سؤال `ex-kxp-12-lis-2` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-12-lis-2
op: keep
id: ex-kxp-12-lis-2
type: kana-listening
targetSkill: vocab
targetConcept: hira-shu
assessesConcepts:
  - hira-shu
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: hira-shi
  - id: b
    label: hira-a
  - id: c
    label: しゅ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «hira-shi» صدای کانای دیگری است — شنیده‌شده «شو» بود.
  b: «hira-a» صدای کانای دیگری است — شنیده‌شده «شو» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «شو» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شو» را جست‌وجو کن.
  f3ExplainFa: «しゅ» با خوانش «شو» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-shu`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شو» را جست‌وجو کن.

## بلوک 4 · `blk-stn-kxp-12-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-12-wrapup
kind: wrap-up
id: blk-stn-kxp-12-wrapup
titleFa: جمع‌بندی یُوئون
itemsFa:
  - きゃ یک مورا است؛ きや دو مورا — اندازهٔ کانای دوم، کل معنا را عوض می‌کند.
  - 'در شنیدن، مورا را بشمار: فشرده‌ها تند و یک‌ضرب‌اند.'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-14-kata-ga.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-14-kata-ga
  type: kana
  order: 14
  core: true
  prerequisites:
    - stn-kxp-13-review-yoon
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kd1-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-ga
    - kn-rec-kata-gi
    - kn-rec-kata-gu
    - kn-rec-kata-ge
    - kn-rec-kata-go
titleFa: کاتاکانا — ردیف ガ
objectiveFa: پنج کانای واک‌دار ガ ギ グ ゲ ゴ را می‌شناسی و می‌خوانی
knowledge:
  taughtHere:
    - glyph-ガ
    - glyph-ギ
    - glyph-グ
    - glyph-ゲ
    - glyph-ゴ
    - kana-kata-expansion
    - kata-ga
    - kata-ge
    - kata-gi
    - kata-go
    - kata-gu
    - kd1-row
  cumulativeBeforeCount: 243
  cumulativeCount: 164
---

# ایستگاه ۱۴ — کاتاکانا — ردیف ガ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: پنج کانای واک‌دار ガ ギ グ ゲ ゴ را می‌شناسی و می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-13-review-yoon`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ガ` · `glyph-ギ` · `glyph-グ` · `glyph-ゲ` · `glyph-ゴ` · `kana-kata-expansion` · `kata-ga` · `kata-ge` · `kata-gi` · `kata-go` · `kata-gu` · `kd1-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-14-kata-ga-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-14-kata-ga-prereq
kind: rule-prereq
id: blk-stn-kxp-14-kata-ga-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: カ
    readingFa: کا
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ガ
    readingFa: گا
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-14-kata-ga-card-kata-ga` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-ga
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-ga
kanaId: kata-ga
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-14-kata-ga-card-kata-gi` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-gi
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-gi
kanaId: kata-gi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-14-kata-ga-card-kata-gu` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-gu
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-gu
kanaId: kata-gu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-14-kata-ga-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-quiz-1
kind: exercise
id: blk-stn-kxp-14-kata-ga-quiz-1
exerciseIds:
  - ex-kxp-kd1-rec-1
```

### سؤال `ex-kxp-kd1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd1-rec-1
op: keep
id: ex-kxp-kd1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ga
assessesConcepts:
  - kata-ga
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ガ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گا»
  - id: b
    label: «کا»
  - id: c
    label: «گو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ カ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ グ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ガ است — カ با دو خطِ راست‌بالا. خوانشش «گا» است.
  f2HintFa: 'فقط ゛ فرق دارد: カ «کا» (گلو بی‌لرزش) — ガ «گا» (گلو لرزان).'
  f3ExplainFa: ガ = «گا» — همان カ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-card-kata-ga
```
- هدف: `kata-ga`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: カ «کا» (گلو بی‌لرزش) — ガ «گا» (گلو لرزان).

## بلوک 6 · `blk-stn-kxp-14-kata-ga-card-kata-ge` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-ge
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-ge
kanaId: kata-ge
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-14-kata-ga-card-kata-go` — kana-card
```yaml blk:blk-stn-kxp-14-kata-ga-card-kata-go
kind: kana-card
id: blk-stn-kxp-14-kata-ga-card-kata-go
kanaId: kata-go
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-14-kata-ga-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-quiz-2
kind: exercise
id: blk-stn-kxp-14-kata-ga-quiz-2
exerciseIds:
  - ex-kxp-kd1-rec-2
```

### سؤال `ex-kxp-kd1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd1-rec-2
op: keep
id: ex-kxp-kd1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ge
assessesConcepts:
  - kata-ge
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ゲ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «گِ»
  - id: b
    label: «کِ»
  - id: c
    label: «گو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ケ است — بی‌نشانه. ゛ را روی کانای واک‌دار ببین.
  c: این グ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ゲ است — ケ با دو خطِ راست‌بالا. خوانشش «گِ» است.
  f2HintFa: 'فقط ゛ فرق دارد: ケ «کِ» — ゲ «گِ».'
  f3ExplainFa: ゲ = «گِ» — همان ケ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-card-kata-ge
```
- هدف: `kata-ge`
- صوت: —
- Hint (F2): فقط ゛ فرق دارد: ケ «کِ» — ゲ «گِ».

## بلوک 9 · `blk-stn-kxp-14-kata-ga-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-rcl
kind: exercise
id: blk-stn-kxp-14-kata-ga-rcl
exerciseIds:
  - ex-kxp-kd1-rcl-1
  - ex-kxp-kd1-rcl-2
```

### سؤال `ex-kxp-kd1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd1-rcl-1
op: keep
id: ex-kxp-kd1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-gi
assessesConcepts:
  - kata-gi
lineRef: null
difficulty: 2
promptFa: کانای «گی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ギ
  - id: b
    label: キ
  - id: c
    label: ガ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این キ است — بی‌نشانه. نشانهٔ درست را ببین.
  c: این ガ است — کانای دیگری از همین بسته با خوانشِ «گا».
production: null
feedback:
  f1Fa: کانای «گی» این نیست — キ با دو خطِ راست‌بالا.
  f2HintFa: キ «کی» بدون علامت — ギ «گی» با دو خطِ بالای راست.
  f3ExplainFa: «گی» = ギ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-card-kata-gi
```
- هدف: `kata-gi`
- صوت: —
- Hint (F2): キ «کی» بدون علامت — ギ «گی» با دو خطِ بالای راست.

### سؤال `ex-kxp-kd1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd1-rcl-2
op: keep
id: ex-kxp-kd1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-gu
assessesConcepts:
  - kata-gu
lineRef: null
difficulty: 2
promptFa: کانای «گو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: グ
  - id: b
    label: ク
  - id: c
    label: ガ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ク است — بی‌نشانه. نشانهٔ درست را ببین.
  c: این ガ است — کانای دیگری از همین بسته با خوانشِ «گا».
production: null
feedback:
  f1Fa: کانای «گو» این نیست — ク با دو خطِ راست‌بالا.
  f2HintFa: ク «کو» — グ «گو»؛ فقط دو خطِ کوچک بالای راست.
  f3ExplainFa: «گو» = グ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-card-kata-gu
```
- هدف: `kata-gu`
- صوت: —
- Hint (F2): ク «کو» — グ «گو»؛ فقط دو خطِ کوچک بالای راست.

## بلوک 10 · `blk-stn-kxp-14-kata-ga-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-14-kata-ga-apply
kind: example-set
id: blk-stn-kxp-14-kata-ga-apply
examples:
  - id: ex-stn-kana-kd1-apply-0
    role: reading
    ja: グラス
    reading: گوراسُ
    fa: لیوان
    whyFa: グ واک‌دار آغاز می‌کند — وام‌واژه، پس کاتاکانا.
  - id: ex-stn-kana-kd1-apply-1
    role: reading
    ja: ゲーム
    reading: گه‌مُ
    fa: بازی
    whyFa: ゲ + کششِ ー — صدای «گه» دراز می‌شود.
    pronFa: در «گه‌مُ» صدای «گه» را کمی دراز بکش؛ همان لرزش گلوست که در «گا» حس کردی.
```

## بلوک 11 · `blk-stn-kxp-14-kata-ga-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-dec
kind: exercise
id: blk-stn-kxp-14-kata-ga-dec
exerciseIds:
  - ex-kxp-kd1-dec-1
```

### سؤال `ex-kxp-kd1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd1-dec-1
op: keep
id: ex-kxp-kd1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kd1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: لیوان'
promptJa: グラス
promptJaReading: گوراسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «گوراسُ»
  - id: b
    label: «کوراسُ»
  - id: c
    label: «گوراسُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「グ」 واک‌دار است («گو»)، نه «کو».
  c: پایان واژه «سُ» کوتاه است — کششِ اضافه ندارد.
production: null
feedback:
  f1Fa: «گوراسُ» — واژهٔ لیوان — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: グ+ラ+ス — «گو・را・سُ» سه ضربه.'
  f3ExplainFa: グラス = «گوراسُ» (لیوان).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-14-kata-ga-apply
```
- هدف: `kd1-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: グ+ラ+ス — «گو・را・سُ» سه ضربه.

## بلوک 12 · `blk-stn-kxp-14-kata-ga-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-lis
kind: exercise
id: blk-stn-kxp-14-kata-ga-lis
exerciseIds:
  - ex-kxp-kd1-lis-1
```

### سؤال `ex-kxp-kd1-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-kd1-lis-1
op: keep
id: ex-kxp-kd1-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kd1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ゴルフ
promptJaReading: گوروفو
audio: null
audioLineRef: null
options:
  - id: a
    label: ゴルフ
  - id: b
    label: コルフ
  - id: c
    label: ゴフ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「コルフ» ゛ را جا انداخته — واژهٔ شنیده‌شده ゴルフ بود.
  c: 「ゴフ» یک ضربه را حذف کرده — واژهٔ شنیده‌شده ゴルフ بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd1-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 13 · `blk-stn-kxp-14-kata-ga-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-14-kata-ga-indep
kind: exercise
id: blk-stn-kxp-14-kata-ga-indep
exerciseIds:
  - ex-kxp-kd1-dec-2
```

### سؤال `ex-kxp-kd1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-kd1-dec-2
op: keep
id: ex-kxp-kd1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kd1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: واژهٔ کاتاکانا را بخوان و معنی درستش را انتخاب کن.
promptJa: グラス
promptJaReading: گوراسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «گوراسُ»
  - id: b
    label: «کورووپو»
  - id: c
    label: «گوروپو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「グ」 واک‌دار است («گو»)، نه «کو».
  c: پایان واژه「ス」 «سُ» است — «گوروپو» نیست؛ «گوراسُ».
production: null
feedback:
  f1Fa: به ترتیب کاناها و واکهٔ کوتاهِ پایانی (سُ) توجه کن.
  f2HintFa: واژه به معنی یک ظرف نوشیدنی است.
  f3ExplainFa: グラス (gurasu) یعنی «لیوان» یا «جام».
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd1-row`
- صوت: —
- Hint (F2): واژه به معنی یک ظرف نوشیدنی است.

## بلوک 14 · `blk-stn-kxp-14-kata-ga-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-14-kata-ga-wrapup
kind: wrap-up
id: blk-stn-kxp-14-kata-ga-wrapup
titleFa: جمع‌بندی — ردیف ガ — داکوتنِ カ行
itemsFa:
  - همان ゛ کاتاکانایی — وام‌واژه‌ها با گِ واک‌دار.
  - پنج کارتِ ガ・ギ・グ・ゲ・ゴ را همان‌جا با خواندنِ ساده تثبیت کردی و بعد فراخوانی گرفتی.
  - سه واژهٔ واقعی خواندی — グラス (لیوان)، ゲーム (بازی) و ゴルフ (گلف).
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-15-kata-za.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-15-kata-za
  type: kana
  order: 15
  core: true
  prerequisites:
    - stn-kxp-14-kata-ga
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kd2-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-za
    - kn-rec-kata-ji
    - kn-rec-kata-zu
    - kn-rec-kata-ze
    - kn-rec-kata-zo
titleFa: کاتاکانا — ردیف ザ
objectiveFa: پنج کانای ザ ジ ズ ゼ ゾ را می‌شناسی؛ جفت دشوار ジ/ヂ را می‌فهمی
knowledge:
  taughtHere:
    - glyph-ザ
    - glyph-ジ
    - glyph-ズ
    - glyph-ゼ
    - glyph-ゾ
    - kata-ji
    - kata-za
    - kata-ze
    - kata-zo
    - kata-zu
    - kd2-row
  cumulativeBeforeCount: 255
  cumulativeCount: 163
---

# ایستگاه ۱۵ — کاتاکانا — ردیف ザ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: پنج کانای ザ ジ ズ ゼ ゾ را می‌شناسی؛ جفت دشوار ジ/ヂ را می‌فهمی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-14-kata-ga`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ザ` · `glyph-ジ` · `glyph-ズ` · `glyph-ゼ` · `glyph-ゾ` · `kata-ji` · `kata-za` · `kata-ze` · `kata-zo` · `kata-zu` · `kd2-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-15-kata-za-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-15-kata-za-prereq
kind: rule-prereq
id: blk-stn-kxp-15-kata-za-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: サ
    readingFa: سا
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: ザ
    readingFa: زا
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-15-kata-za-card-kata-za` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-za
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-za
kanaId: kata-za
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-15-kata-za-card-kata-ji` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-ji
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-ji
kanaId: kata-ji
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-15-kata-za-card-kata-zu` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-zu
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-zu
kanaId: kata-zu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-15-kata-za-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-15-kata-za-quiz-1
kind: exercise
id: blk-stn-kxp-15-kata-za-quiz-1
exerciseIds:
  - ex-kxp-kd2-rec-1
```

### سؤال `ex-kxp-kd2-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd2-rec-1
op: keep
id: ex-kxp-kd2-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-za
assessesConcepts:
  - kata-za
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ザ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زا»
  - id: b
    label: «سا»
  - id: c
    label: «جی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ サ است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ジ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ザ است — サ با دو خطِ راست‌بالا. خوانشش «زا» است.
  f2HintFa: サ «سا» — ザ «زا»؛ ゛.
  f3ExplainFa: ザ = «زا» — همان サ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-15-kata-za-card-kata-za
```
- هدف: `kata-za`
- صوت: —
- Hint (F2): サ «سا» — ザ «زا»؛ ゛.

## بلوک 6 · `blk-stn-kxp-15-kata-za-card-kata-ze` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-ze
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-ze
kanaId: kata-ze
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-15-kata-za-card-kata-zo` — kana-card
```yaml blk:blk-stn-kxp-15-kata-za-card-kata-zo
kind: kana-card
id: blk-stn-kxp-15-kata-za-card-kata-zo
kanaId: kata-zo
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-15-kata-za-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-15-kata-za-quiz-2
kind: exercise
id: blk-stn-kxp-15-kata-za-quiz-2
exerciseIds:
  - ex-kxp-kd2-rcl-1
  - ex-kxp-kd2-rcl-2
```

### سؤال `ex-kxp-kd2-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-kd2-rcl-1
op: keep
id: ex-kxp-kd2-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-ji
assessesConcepts:
  - kata-ji
lineRef: null
difficulty: 1
promptFa: کانای «جی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ジ
  - id: b
    label: シ
  - id: c
    label: ザ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این シ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ザ است — کانای دیگری از همین بسته با خوانشِ «زا».
production: null
feedback:
  f1Fa: کانای «جی» این نیست — シ با دو خطِ راست‌بالا.
  f2HintFa: シ «شی» (خط‌ها از راست می‌آیند) — ジ «جی» (゛)؛ ツ «تسو» از بالا می‌آید.
  f3ExplainFa: «جی» = ジ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-15-kata-za-card-kata-ji
```
- هدف: `kata-ji`
- صوت: —
- Hint (F2): シ «شی» (خط‌ها از راست می‌آیند) — ジ «جی» (゛)؛ ツ «تسو» از بالا می‌آید.

### سؤال `ex-kxp-kd2-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd2-rcl-2
op: keep
id: ex-kxp-kd2-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-zu
assessesConcepts:
  - kata-zu
lineRef: null
difficulty: 2
promptFa: کانای «زو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ズ
  - id: b
    label: ス
  - id: c
    label: ザ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ス است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این ザ است — کانای دیگری از همین بسته با خوانشِ «زا».
production: null
feedback:
  f1Fa: کانای «زو» این نیست — ス با دو خطِ راست‌بالا.
  f2HintFa: ス «سو» — ズ «زو»؛ ゛.
  f3ExplainFa: «زو» = ズ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-15-kata-za-card-kata-zu
```
- هدف: `kata-zu`
- صوت: —
- Hint (F2): ス «سو» — ズ «زو»؛ ゛.

## بلوک 9 · `blk-stn-kxp-15-kata-za-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-15-kata-za-apply
kind: example-set
id: blk-stn-kxp-15-kata-za-apply
examples:
  - id: ex-stn-kana-kd2-apply-0
    role: reading
    ja: ゼロ
    reading: زه‌رو
    fa: صفر
    whyFa: زه‌یِ واک‌دار.
```

## بلوک 10 · `blk-stn-kxp-15-kata-za-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-15-kata-za-dec
kind: exercise
id: blk-stn-kxp-15-kata-za-dec
exerciseIds:
  - ex-kxp-kd2-dec-1
  - ex-kxp-kd2-dec-2
```

### سؤال `ex-kxp-kd2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd2-dec-1
op: keep
id: ex-kxp-kd2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kd2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: باشگاه'
promptJa: ジム
promptJaReading: جیمُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «جیمُ»
  - id: b
    label: «شیمُ»
  - id: c
    label: «جی‌یمُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ジ」 واک‌دار است («جی»)، نه «شی».
  c: 「ム」 = «مُ» کوتاه — جدا نیست.
production: null
feedback:
  f1Fa: «جیمُ» — واژه‌ی باشگاه.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ジム = «جیمُ» (باشگاه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kd2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd2-dec-2
op: keep
id: ex-kxp-kd2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kd2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: صفر'
promptJa: ゼロ
promptJaReading: زه‌رو
audio: null
audioLineRef: null
options:
  - id: a
    label: «زه‌رو»
  - id: b
    label: «سه‌رو»
  - id: c
    label: «زه‌روو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ゼ」 واک‌دار است («زه»)، نه «سه».
  c: 「ロ」 = «رو» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «زه‌رو» — واژه‌ی صفر.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ゼロ = «زه‌رو» (صفر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-15-kata-za-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-15-kata-za-wrapup
kind: wrap-up
id: blk-stn-kxp-15-kata-za-wrapup
titleFa: جمع‌بندی — ردیف ザ — داکوتنِ サ行
itemsFa:
  - ザ، ジ، ズ، ゼ، ゾ — و تمایزِ معروف ジ/シ/ツ.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ゼロ را خواندی — زه‌یِ واک‌دار.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-16-kata-da.md ==== -->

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


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-17-kata-ba.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-17-kata-ba
  type: kana
  order: 17
  core: true
  prerequisites:
    - stn-kxp-16-kata-da
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kd4-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-ba
    - kn-rec-kata-bi
    - kn-rec-kata-bu
    - kn-rec-kata-be
    - kn-rec-kata-bo
titleFa: کاتاکانا — ردیف バ
objectiveFa: پنج کانای バ ビ ブ ベ ボ را می‌شناسی و می‌خوانی
knowledge:
  taughtHere:
    - glyph-バ
    - glyph-ビ
    - glyph-ブ
    - glyph-ベ
    - glyph-ボ
    - kata-ba
    - kata-be
    - kata-bi
    - kata-bo
    - kata-bu
    - kd4-row
  cumulativeBeforeCount: 277
  cumulativeCount: 163
---

# ایستگاه ۱۷ — کاتاکانا — ردیف バ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: پنج کانای バ ビ ブ ベ ボ را می‌شناسی و می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-16-kata-da`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-バ` · `glyph-ビ` · `glyph-ブ` · `glyph-ベ` · `glyph-ボ` · `kata-ba` · `kata-be` · `kata-bi` · `kata-bo` · `kata-bu` · `kd4-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-17-kata-ba-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-17-kata-ba-prereq
kind: rule-prereq
id: blk-stn-kxp-17-kata-ba-prereq
titleFa: 'یادآوری: قاعدهٔ داکوتن ゛ (فصل ۰۱)'
items:
  - glyph: ハ
    readingFa: ها
    noteFa: بی‌واک — گلو نمی‌لرزد.
  - glyph: バ
    readingFa: با
    noteFa: با ゛ واک‌دار — گلو لرزان. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-17-kata-ba-card-kata-ba` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-ba
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-ba
kanaId: kata-ba
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-17-kata-ba-card-kata-bi` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-bi
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-bi
kanaId: kata-bi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-17-kata-ba-card-kata-bu` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-bu
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-bu
kanaId: kata-bu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-17-kata-ba-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-17-kata-ba-quiz-1
kind: exercise
id: blk-stn-kxp-17-kata-ba-quiz-1
exerciseIds:
  - ex-kxp-kd4-rec-1
```

### سؤال `ex-kxp-kd4-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kd4-rec-1
op: keep
id: ex-kxp-kd4-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ba
assessesConcepts:
  - kata-ba
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: バ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «با»
  - id: b
    label: «ها»
  - id: c
    label: «بی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ ハ است — بی‌نشانه. نشانه‌ی ゛ را روی کانای واک‌دار ببین.
  c: این خوانشِ ビ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این バ است — ハ با دو خطِ راست‌بالا. خوانشش «با» است.
  f2HintFa: ハ «ها» — バ «با»؛ ゛.
  f3ExplainFa: バ = «با» — همان ハ با ゛.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-17-kata-ba-card-kata-ba
```
- هدف: `kata-ba`
- صوت: —
- Hint (F2): ハ «ها» — バ «با»؛ ゛.

## بلوک 6 · `blk-stn-kxp-17-kata-ba-card-kata-be` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-be
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-be
kanaId: kata-be
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-17-kata-ba-card-kata-bo` — kana-card
```yaml blk:blk-stn-kxp-17-kata-ba-card-kata-bo
kind: kana-card
id: blk-stn-kxp-17-kata-ba-card-kata-bo
kanaId: kata-bo
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-17-kata-ba-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-17-kata-ba-quiz-2
kind: exercise
id: blk-stn-kxp-17-kata-ba-quiz-2
exerciseIds:
  - ex-kxp-kd4-rcl-1
  - ex-kxp-kd4-rcl-2
```

### سؤال `ex-kxp-kd4-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-kd4-rcl-1
op: keep
id: ex-kxp-kd4-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-bi
assessesConcepts:
  - kata-bi
lineRef: null
difficulty: 1
promptFa: کانای «بی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ビ
  - id: b
    label: ヒ
  - id: c
    label: バ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ヒ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این バ است — کانای دیگری از همین بسته با خوانشِ «با».
production: null
feedback:
  f1Fa: کانای «بی» این نیست — ヒ با دو خطِ راست‌بالا.
  f2HintFa: ヒ «هی» — ビ «بی»؛ ゛.
  f3ExplainFa: «بی» = ビ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-17-kata-ba-card-kata-bi
```
- هدف: `kata-bi`
- صوت: —
- Hint (F2): ヒ «هی» — ビ «بی»؛ ゛.

### سؤال `ex-kxp-kd4-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kd4-rcl-2
op: keep
id: ex-kxp-kd4-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-bu
assessesConcepts:
  - kata-bu
lineRef: null
difficulty: 2
promptFa: کانای «بو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ブ
  - id: b
    label: フ
  - id: c
    label: バ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این フ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این バ است — کانای دیگری از همین بسته با خوانشِ «با».
production: null
feedback:
  f1Fa: کانای «بو» این نیست — フ با دو خطِ راست‌بالا.
  f2HintFa: フ «فو» — ブ «بو»؛ ゛.
  f3ExplainFa: «بو» = ブ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-17-kata-ba-card-kata-bu
```
- هدف: `kata-bu`
- صوت: —
- Hint (F2): フ «فو» — ブ «بو»؛ ゛.

## بلوک 9 · `blk-stn-kxp-17-kata-ba-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-17-kata-ba-apply
kind: example-set
id: blk-stn-kxp-17-kata-ba-apply
examples:
  - id: ex-stn-kana-kd4-apply-0
    role: reading
    ja: ブドウ
    reading: بودُو
    fa: انگور
    whyFa: بویِ واک‌دارِ کاتاکانا.
```

## بلوک 10 · `blk-stn-kxp-17-kata-ba-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-17-kata-ba-dec
kind: exercise
id: blk-stn-kxp-17-kata-ba-dec
exerciseIds:
  - ex-kxp-kd4-dec-1
  - ex-kxp-kd4-dec-2
```

### سؤال `ex-kxp-kd4-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd4-dec-1
op: keep
id: ex-kxp-kd4-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: اتوبوس'
promptJa: バス
promptJaReading: باسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «باسُ»
  - id: b
    label: «هاسُ»
  - id: c
    label: «پاسُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「バ」 واک‌دار است («با»)، نه «ها».
  c: ゛ دو خط است، ゜ دایره — «با» نه «پا».
production: null
feedback:
  f1Fa: «باسُ» — واژه‌ی اتوبوس.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: バス = «باسُ» (اتوبوس).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kd4-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kd4-dec-2
op: keep
id: ex-kxp-kd4-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: انگور'
promptJa: ブドウ
promptJaReading: بودُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «بودُو»
  - id: b
    label: «فودُو»
  - id: c
    label: «بودُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ブ」 واک‌دار است («بو»)، نه «فو».
  c: 「ウ」 کشیده است — «دُو»، نه «دُ».
production: null
feedback:
  f1Fa: «بودُو» — واژه‌ی انگور.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ブドウ = «بودُو» (انگور).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-17-kata-ba-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-17-kata-ba-lis
kind: exercise
id: blk-stn-kxp-17-kata-ba-lis
exerciseIds:
  - ex-kxp-kd4-lis-1
```

### سؤال `ex-kxp-kd4-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-kd4-lis-1
op: keep
id: ex-kxp-kd4-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kd4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: バス
promptJaReading: باسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: バス
  - id: b
    label: ハス
  - id: c
    label: マス
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ハ با /h/ آغاز می‌شود، نه /b/.
  c: マ با /m/ آغاز می‌شود، نه /b/.
production: null
feedback:
  f1Fa: صدای آغازین واژه /b/ است.
  f2HintFa: به داکوتنِ روی ハ نگاه کن؛ با داکوتن به バ تبدیل می‌شود.
  f3ExplainFa: バス (basu) یعنی «اتوبوس». این واژه با /b/ آغاز می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kd4-row`
- صوت: —
- Hint (F2): به داکوتنِ روی ハ نگاه کن؛ با داکوتن به バ تبدیل می‌شود.

## بلوک 12 · `blk-stn-kxp-17-kata-ba-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-17-kata-ba-wrapup
kind: wrap-up
id: blk-stn-kxp-17-kata-ba-wrapup
titleFa: جمع‌بندی — ردیف バ — داکوتنِ ハ行
itemsFa:
  - ハ→バ — وام‌واژه‌ها با بِ واک‌دار.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ブドウ را خواندی — بویِ واک‌دارِ کاتاکانا.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-18-kata-pa.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-18-kata-pa
  type: kana
  order: 18
  core: true
  prerequisites:
    - stn-kxp-17-kata-ba
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - kp1-row
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-pa
    - kn-rec-kata-pi
    - kn-rec-kata-pu
    - kn-rec-kata-pe
    - kn-rec-kata-po
titleFa: کاتاکانا — ردیف パ و هان‌داکوتن ゜
objectiveFa: ردیف パ را می‌شناسی و سه‌گانهٔ ه/ب/پ کاتاکانا را از هم جدا می‌کنی
knowledge:
  taughtHere:
    - glyph-パ
    - glyph-ピ
    - glyph-プ
    - glyph-ペ
    - glyph-ポ
    - kata-pa
    - kata-pe
    - kata-pi
    - kata-po
    - kata-pu
    - kp1-row
  cumulativeBeforeCount: 288
  cumulativeCount: 163
---

# ایستگاه ۱۸ — کاتاکانا — ردیف パ و هان‌داکوتن ゜

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: ردیف パ را می‌شناسی و سه‌گانهٔ ه/ب/پ کاتاکانا را از هم جدا می‌کنی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-17-kata-ba`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-パ` · `glyph-ピ` · `glyph-プ` · `glyph-ペ` · `glyph-ポ` · `kata-pa` · `kata-pe` · `kata-pi` · `kata-po` · `kata-pu` · `kp1-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-18-kata-pa-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-18-kata-pa-prereq
kind: rule-prereq
id: blk-stn-kxp-18-kata-pa-prereq
titleFa: 'یادآوری: قاعدهٔ هان‌داکوتن ゜ (فصل ۰۱)'
items:
  - glyph: ハ
    readingFa: ها
    noteFa: بی‌واک — بدون دایره.
  - glyph: パ
    readingFa: پا
    noteFa: با ゜ «پ» می‌شود — دایره، نه دو خط.
```

## بلوک 2 · `blk-stn-kxp-18-kata-pa-card-kata-pa` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-pa
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-pa
kanaId: kata-pa
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-18-kata-pa-card-kata-pi` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-pi
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-pi
kanaId: kata-pi
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-18-kata-pa-card-kata-pu` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-pu
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-pu
kanaId: kata-pu
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-18-kata-pa-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-18-kata-pa-quiz-1
kind: exercise
id: blk-stn-kxp-18-kata-pa-quiz-1
exerciseIds:
  - ex-kxp-kp1-rec-1
```

### سؤال `ex-kxp-kp1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-kp1-rec-1
op: keep
id: ex-kxp-kp1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-pa
assessesConcepts:
  - kata-pa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: パ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پا»
  - id: b
    label: «ها»
  - id: c
    label: «پی»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ ハ است — بی‌نشانه. نشانه‌ی ゜ را روی کانای واک‌دار ببین.
  c: این خوانشِ ピ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این パ است — ハ با یک دایرهٔ کوچکِ راست‌بالا. خوانشش «پا» است.
  f2HintFa: 'سه‌گانه: ハ «ها» · バ «با» (゛) · パ «پا» (゜).'
  f3ExplainFa: パ = «پا» — همان ハ با ゜.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-18-kata-pa-card-kata-pa
```
- هدف: `kata-pa`
- صوت: —
- Hint (F2): سه‌گانه: ハ «ها» · バ «با» (゛) · パ «پا» (゜).

## بلوک 6 · `blk-stn-kxp-18-kata-pa-card-kata-pe` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-pe
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-pe
kanaId: kata-pe
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-18-kata-pa-card-kata-po` — kana-card
```yaml blk:blk-stn-kxp-18-kata-pa-card-kata-po
kind: kana-card
id: blk-stn-kxp-18-kata-pa-card-kata-po
kanaId: kata-po
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-18-kata-pa-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-18-kata-pa-quiz-2
kind: exercise
id: blk-stn-kxp-18-kata-pa-quiz-2
exerciseIds:
  - ex-kxp-kp1-rcl-1
  - ex-kxp-kp1-rcl-2
```

### سؤال `ex-kxp-kp1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-kp1-rcl-1
op: keep
id: ex-kxp-kp1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-pi
assessesConcepts:
  - kata-pi
lineRef: null
difficulty: 1
promptFa: کانای «پی» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ピ
  - id: b
    label: ヒ
  - id: c
    label: パ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ヒ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این パ است — کانای دیگری از همین بسته با خوانشِ «پا».
production: null
feedback:
  f1Fa: کانای «پی» این نیست — ヒ با یک دایرهٔ کوچکِ راست‌بالا.
  f2HintFa: ヒ «هی» · ビ «بی» (゛) · ピ «پی» (゜).
  f3ExplainFa: «پی» = ピ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-18-kata-pa-card-kata-pi
```
- هدف: `kata-pi`
- صوت: —
- Hint (F2): ヒ «هی» · ビ «بی» (゛) · ピ «پی» (゜).

### سؤال `ex-kxp-kp1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-kp1-rcl-2
op: keep
id: ex-kxp-kp1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-pu
assessesConcepts:
  - kata-pu
lineRef: null
difficulty: 2
promptFa: کانای «پو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: プ
  - id: b
    label: フ
  - id: c
    label: パ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این フ است — بی‌نشانه. نشانه‌ی درست را ببین.
  c: این パ است — کانای دیگری از همین بسته با خوانشِ «پا».
production: null
feedback:
  f1Fa: کانای «پو» این نیست — フ با یک دایرهٔ کوچکِ راست‌بالا.
  f2HintFa: フ «فو» · ブ «بو» (゛) · プ «پو» (゜).
  f3ExplainFa: «پو» = プ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-18-kata-pa-card-kata-pu
```
- هدف: `kata-pu`
- صوت: —
- Hint (F2): フ «فو» · ブ «بو» (゛) · プ «پو» (゜).

## بلوک 9 · `blk-stn-kxp-18-kata-pa-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-18-kata-pa-apply
kind: example-set
id: blk-stn-kxp-18-kata-pa-apply
examples:
  - id: ex-stn-kana-kp1-apply-0
    role: reading
    ja: ポスト
    reading: پوستُ
    fa: صندوق پست
    whyFa: پویِ دایره‌دار.
```

## بلوک 10 · `blk-stn-kxp-18-kata-pa-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-18-kata-pa-dec
kind: exercise
id: blk-stn-kxp-18-kata-pa-dec
exerciseIds:
  - ex-kxp-kp1-dec-1
  - ex-kxp-kp1-dec-2
```

### سؤال `ex-kxp-kp1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kp1-dec-1
op: keep
id: ex-kxp-kp1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kp1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: نان'
promptJa: パン
promptJaReading: پان
audio: null
audioLineRef: null
options:
  - id: a
    label: «پان»
  - id: b
    label: «هان»
  - id: c
    label: «بان»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「パ」 دایرهٔ ゜ دارد («پا»)، نه «ها».
  c: 「パ」 دایرهٔ ゜ دارد («پا»)، نه «با».
production: null
feedback:
  f1Fa: «پان» — واژه‌ی نان.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: パン = «پان» (نان).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kp1-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-kp1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-kp1-dec-2
op: keep
id: ex-kxp-kp1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kp1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: استخر'
promptJa: プール
promptJaReading: پو‌رو
audio: null
audioLineRef: null
options:
  - id: a
    label: «پو‌رو»
  - id: b
    label: «فو‌رو»
  - id: c
    label: «بو‌رو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「プ」 دایرهٔ ゜ دارد («پو»)، نه «فو».
  c: 「プ」 دایرهٔ ゜ دارد («پو»)، نه «بو».
production: null
feedback:
  f1Fa: «پو‌رو» — واژه‌ی استخر.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: プール = «پو‌رو» (استخر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kp1-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-18-kata-pa-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-18-kata-pa-wrapup
kind: wrap-up
id: blk-stn-kxp-18-kata-pa-wrapup
titleFa: جمع‌بندی — ردیف パ — هان‌داکوتن کاتاکانا (゜)
itemsFa:
  - 'دایرهٔ ゜ در وام‌واژه‌ها: パン، ピアノ، プール.'
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ポスト را خواندی — پویِ دایره‌دار.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-19-yoon-kya-sha.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-19-yoon-kya-sha
  type: kana
  order: 19
  core: true
  prerequisites:
    - stn-kxp-18-kata-pa
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky1-row
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-kya
    - kn-rec-kata-kyu
    - kn-rec-kata-kyo
    - kn-rec-kata-sha
titleFa: یُوئون کاتاکانا — キャ و シャ
objectiveFa: 'بسته‌های キャ/キュ/キョ و シャ را می‌خوانی: یک مورا در کاتاکانا'
knowledge:
  taughtHere:
    - glyph-ャ
    - glyph-ュ
    - glyph-ョ
    - kata-kya
    - kata-kyo
    - kata-kyu
    - kata-sha
    - ky1-row
  cumulativeBeforeCount: 299
  cumulativeCount: 160
---

# ایستگاه ۱۹ — یُوئون کاتاکانا — キャ و シャ

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: بسته‌های キャ/キュ/キョ و シャ را می‌خوانی: یک مورا در کاتاکانا
- پیش‌نیازها (محافظت‌شده): `stn-kxp-18-kata-pa`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ャ` · `glyph-ュ` · `glyph-ョ` · `kata-kya` · `kata-kyo` · `kata-kyu` · `kata-sha` · `ky1-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-19-yoon-kya-sha-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-prereq
kind: rule-prereq
id: blk-stn-kxp-19-yoon-kya-sha-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: キヤ
    readingFa: کی + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: キャ
    readingFa: کیا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-19-yoon-kya-sha-card-kata-kya` — kana-card
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-card-kata-kya
kind: kana-card
id: blk-stn-kxp-19-yoon-kya-sha-card-kata-kya
kanaId: kata-kya
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu` — kana-card
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu
kind: kana-card
id: blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu
kanaId: kata-kyu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-19-yoon-kya-sha-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-quiz-1
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-quiz-1
exerciseIds:
  - ex-kxp-ky1-rec-1
```

### سؤال `ex-kxp-ky1-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky1-rec-1
op: keep
id: ex-kxp-ky1-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-kya
assessesConcepts:
  - kata-kya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: キャ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیا»
  - id: b
    label: «کییا»
  - id: c
    label: «کیو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دو کانای بزرگ キ+ヤ دو ضربه است — キャ فشرده یک ضربه است.
  c: این キュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این キャ است — キ با ャ کوچک. خوانشش «کیا» است — یک مورا.
  f2HintFa: 'ャ کوچک فشرده می‌کند: キ+ヤ «کی‌یا» (۲ ضربه) — キャ «کیا» (۱ ضربه).'
  f3ExplainFa: キャ = «کیا» — キ + ャ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-card-kata-kya
```
- هدف: `kata-kya`
- صوت: —
- Hint (F2): ャ کوچک فشرده می‌کند: キ+ヤ «کی‌یا» (۲ ضربه) — キャ «کیا» (۱ ضربه).

## بلوک 5 · `blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo` — kana-card
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo
kind: kana-card
id: blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo
kanaId: kata-kyo
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-19-yoon-kya-sha-card-kata-sha` — kana-card
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-card-kata-sha
kind: kana-card
id: blk-stn-kxp-19-yoon-kya-sha-card-kata-sha
kanaId: kata-sha
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-19-yoon-kya-sha-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-quiz-2
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-quiz-2
exerciseIds:
  - ex-kxp-ky1-rec-2
```

### سؤال `ex-kxp-ky1-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky1-rec-2
op: keep
id: ex-kxp-ky1-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: kata-sha
assessesConcepts:
  - kata-sha
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: シャ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شا»
  - id: b
    label: «شی»
  - id: c
    label: «کیا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «شی» خوانشِ シ بزرگ است — ャ کوچک فشرده‌اش را ببین.
  c: «کیا» خوانشِ キャ است — ردیف کا را با ردیف سا اشتباه گرفتی.
production: null
feedback:
  f1Fa: این シャ است — シ با ャ کوچک. خوانشش «شا» در یک ضربه است.
  f2HintFa: 'ャ کوچک فشرده می‌کند: シ «شی» + ャ = «شا» — یک مورا.'
  f3ExplainFa: シャ = «شا» — シ + ャ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-card-kata-sha
```
- هدف: `kata-sha`
- صوت: —
- Hint (F2): ャ کوچک فشرده می‌کند: シ «شی» + ャ = «شا» — یک مورا.

## بلوک 8 · `blk-stn-kxp-19-yoon-kya-sha-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-rcl
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-rcl
exerciseIds:
  - ex-kxp-ky1-rcl-1
  - ex-kxp-ky1-rcl-2
```

### سؤال `ex-kxp-ky1-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky1-rcl-1
op: keep
id: ex-kxp-ky1-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-kyu
assessesConcepts:
  - kata-kyu
lineRef: null
difficulty: 2
promptFa: کانای «کیو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: キュ
  - id: b
    label: キユ
  - id: c
    label: キャ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: キ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این キャ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «کیو» این نیست — ユ بزرگ جدا آمده.
  f2HintFa: キ+ユ «کی‌یو» دو ضربه — キュ «کیو» یک ضربه.
  f3ExplainFa: «کیو» = キュ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-card-kata-kyu
```
- هدف: `kata-kyu`
- صوت: —
- Hint (F2): キ+ユ «کی‌یو» دو ضربه — キュ «کیو» یک ضربه.

### سؤال `ex-kxp-ky1-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky1-rcl-2
op: keep
id: ex-kxp-ky1-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-kyo
assessesConcepts:
  - kata-kyo
lineRef: null
difficulty: 2
promptFa: کانای «کیُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: キョ
  - id: b
    label: キヨ
  - id: c
    label: キャ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: キ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این キャ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «کیُ» این نیست — ヨ بزرگ جدا آمده.
  f2HintFa: キ+ヨ «کی‌یُ» دو ضربه — キョ «کیُ» یک ضربه.
  f3ExplainFa: «کیُ» = キョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-card-kata-kyo
```
- هدف: `kata-kyo`
- صوت: —
- Hint (F2): キ+ヨ «کی‌یُ» دو ضربه — キョ «کیُ» یک ضربه.

## بلوک 9 · `blk-stn-kxp-19-yoon-kya-sha-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-apply
kind: example-set
id: blk-stn-kxp-19-yoon-kya-sha-apply
examples:
  - id: ex-stn-kana-ky1-apply-0
    role: reading
    ja: キャンプ
    reading: کیان‌پُ
    fa: کمپ
    whyFa: キャ فشرده آغاز می‌کند — یک ضربه، نه دو.
  - id: ex-stn-kana-ky1-apply-1
    role: reading
    ja: シャツ
    reading: شاتسُ
    fa: پیراهن
    whyFa: 'همان فشرده در آغاز واژهٔ دوم: シャ+ツ — دو ضربه.'
    pronFa: در «شاتسُ» صدای «شا» را با یک ضربه بگو؛ ャ کوچک روی シ را تنگ نگه دار.
```

## بلوک 10 · `blk-stn-kxp-19-yoon-kya-sha-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-dec
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-dec
exerciseIds:
  - ex-kxp-ky1-dec-1
```

### سؤال `ex-kxp-ky1-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky1-dec-1
op: keep
id: ex-kxp-ky1-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: کمپ'
promptJa: キャンプ
promptJaReading: کیان‌پُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیان‌پُ»
  - id: b
    label: «کی‌یان‌پُ»
  - id: c
    label: «کیان‌هُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「キャ» فشرده است («کیا») — «کی‌یان» دو ضربه دارد، واژه سه ضربه.
  c: پایان واژه プ «پُ» است، نه «هُ» — ル و ー هم در واژه نیست.
production: null
feedback:
  f1Fa: «کیان‌پُ» — واژهٔ کمپ — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: キ+ャ+ン+プ — «کیا・ن・پُ» سه ضربه.'
  f3ExplainFa: キャンプ = «کیان‌پُ» (کمپ).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-19-yoon-kya-sha-apply
```
- هدف: `ky1-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: キ+ャ+ン+プ — «کیا・ن・پُ» سه ضربه.

## بلوک 11 · `blk-stn-kxp-19-yoon-kya-sha-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-lis
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-lis
exerciseIds:
  - ex-kxp-ky1-lis-1
```

### سؤال `ex-kxp-ky1-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-ky1-lis-1
op: keep
id: ex-kxp-ky1-lis-1
type: rule-listening
targetSkill: listening
targetConcept: ky1-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: シャワー
promptJaReading: شاوا
audio: null
audioLineRef: null
options:
  - id: a
    label: シャワー
  - id: b
    label: シヤワー
  - id: c
    label: シャワ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「シヤワー» ヤ بزرگ جدا آمده — دو ضربه بیشتر دارد؛ شنیده‌شده فشرده بود.
  c: 「シャワ» کششِ پایانی را حذف کرده — شنیده‌شده シャワー بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky1-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 12 · `blk-stn-kxp-19-yoon-kya-sha-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-indep
kind: exercise
id: blk-stn-kxp-19-yoon-kya-sha-indep
exerciseIds:
  - ex-kxp-ky1-dec-2
```

### سؤال `ex-kxp-ky1-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-ky1-dec-2
op: keep
id: ex-kxp-ky1-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky1-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: لغو (دکمهٔ انصراف)'
promptJa: キャンセル
promptJaReading: کیان‌سِرو
audio: null
audioLineRef: null
options:
  - id: a
    label: «کیان‌سِرو»
  - id: b
    label: «کی‌یان‌سِرو»
  - id: c
    label: «کیان‌سِ‌رُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「キャ» فشرده است — «کی‌یان» دو ضربه، نه یک.
  c: پایان واژه ル «رو» است — «رُو» نیست؛ «کیان‌سِرو».
production: null
feedback:
  f1Fa: «کیان‌سِرو» — واژهٔ لغو.
  f2HintFa: 'مورا به مورا: キ・ャ・ン・セ・ル — «کیا・ن・سِ・رو» چهار ضربه.'
  f3ExplainFa: キャンセル = «کیان‌سِرو» (لغو).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky1-row`
- صوت: —
- Hint (F2): مورا به مورا: キ・ャ・ン・セ・ル — «کیا・ن・سِ・رو» چهار ضربه.

## بلوک 13 · `blk-stn-kxp-19-yoon-kya-sha-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-19-yoon-kya-sha-wrapup
kind: wrap-up
id: blk-stn-kxp-19-yoon-kya-sha-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۱ — キャ行 و シャ行
itemsFa:
  - 'ャ کوچک در وام‌واژه‌ها: キャンプ، シャツ.'
  - هر بستهٔ کارت را همان‌جا با خواندنِ ساده تثبیت کردی و بعد فراخوانی گرفتی.
  - 'سه واژهٔ واقعی خواندی — キャンプ (کمپ)، シャワー (دوش) و تازه: キャンセル (لغو).'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-20-yoon-shu-cho.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-20-yoon-shu-cho
  type: kana
  order: 20
  core: true
  prerequisites:
    - stn-kxp-19-yoon-kya-sha
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky2-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-shu
    - kn-rec-kata-sho
    - kn-rec-kata-cha
titleFa: یُوئون کاتاکانا — シュ/ショ و チャ
objectiveFa: بسته‌های シュ/ショ و チャ را می‌خوانی و جفت بزرگ/کوچک シユ/シュ را از هم تفکیک می‌کنی
knowledge:
  taughtHere:
    - kata-cha
    - kata-sho
    - kata-shu
    - ky2-row
  cumulativeBeforeCount: 307
  cumulativeCount: 156
---

# ایستگاه ۲۰ — یُوئون کاتاکانا — シュ/ショ و チャ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: بسته‌های シュ/ショ و チャ را می‌خوانی و جفت بزرگ/کوچک シユ/シュ را از هم تفکیک می‌کنی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-19-yoon-kya-sha`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kata-cha` · `kata-sho` · `kata-shu` · `ky2-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-20-yoon-shu-cho-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-prereq
kind: rule-prereq
id: blk-stn-kxp-20-yoon-shu-cho-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: シユ
    readingFa: شی + یو
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: シュ
    readingFa: شو
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-20-yoon-shu-cho-card-kata-shu` — kana-card
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-card-kata-shu
kind: kana-card
id: blk-stn-kxp-20-yoon-shu-cho-card-kata-shu
kanaId: kata-shu
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-20-yoon-shu-cho-card-kata-sho` — kana-card
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-card-kata-sho
kind: kana-card
id: blk-stn-kxp-20-yoon-shu-cho-card-kata-sho
kanaId: kata-sho
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-20-yoon-shu-cho-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-quiz-1
kind: exercise
id: blk-stn-kxp-20-yoon-shu-cho-quiz-1
exerciseIds:
  - ex-kxp-ky2-rec-1
```

### سؤال `ex-kxp-ky2-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky2-rec-1
op: keep
id: ex-kxp-ky2-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-shu
assessesConcepts:
  - kata-shu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: シュ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شو»
  - id: b
    label: «شییو»
  - id: c
    label: «شُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — シユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ ショ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این シュ است — シ با ュ کوچک. خوانشش «شو» است.
  f2HintFa: シュ فشرده — シユ «شی‌یو» جدا.
  f3ExplainFa: シュ = «شو» — シ + ュ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-20-yoon-shu-cho-card-kata-shu
```
- هدف: `kata-shu`
- صوت: —
- Hint (F2): シュ فشرده — シユ «شی‌یو» جدا.

## بلوک 5 · `blk-stn-kxp-20-yoon-shu-cho-card-kata-cha` — kana-card
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-card-kata-cha
kind: kana-card
id: blk-stn-kxp-20-yoon-shu-cho-card-kata-cha
kanaId: kata-cha
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-20-yoon-shu-cho-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-quiz-2
kind: exercise
id: blk-stn-kxp-20-yoon-shu-cho-quiz-2
exerciseIds:
  - ex-kxp-ky2-rcl-1
  - ex-kxp-ky2-rcl-2
```

### سؤال `ex-kxp-ky2-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-ky2-rcl-1
op: keep
id: ex-kxp-ky2-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-sho
assessesConcepts:
  - kata-sho
lineRef: null
difficulty: 1
promptFa: کانای «شُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ショ
  - id: b
    label: シヨ
  - id: c
    label: シュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این シヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این シュ است — کانای دیگری از همین بسته با خوانشِ «شو».
production: null
feedback:
  f1Fa: کانای «شُ» این نیست — シ با ョ کوچک.
  f2HintFa: ショ فشرده — シヨ «شی‌یُ» جدا.
  f3ExplainFa: «شُ» = ショ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-20-yoon-shu-cho-card-kata-sho
```
- هدف: `kata-sho`
- صوت: —
- Hint (F2): ショ فشرده — シヨ «شی‌یُ» جدا.

### سؤال `ex-kxp-ky2-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky2-rcl-2
op: keep
id: ex-kxp-ky2-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-cha
assessesConcepts:
  - kata-cha
lineRef: null
difficulty: 2
promptFa: کانای «چا» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: チャ
  - id: b
    label: チヤ
  - id: c
    label: シュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این チヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این シュ است — کانای دیگری از همین بسته با خوانشِ «شو».
production: null
feedback:
  f1Fa: کانای «چا» این نیست — チ با ャ کوچک.
  f2HintFa: チャ فشرده — チヤ «چی‌یا» جدا.
  f3ExplainFa: «چا» = チャ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-20-yoon-shu-cho-card-kata-cha
```
- هدف: `kata-cha`
- صوت: —
- Hint (F2): チャ فشرده — チヤ «چی‌یا» جدا.

## بلوک 7 · `blk-stn-kxp-20-yoon-shu-cho-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-apply
kind: example-set
id: blk-stn-kxp-20-yoon-shu-cho-apply
examples:
  - id: ex-stn-kana-ky2-apply-0
    role: reading
    ja: シャワー
    reading: شاوا
    fa: دوش
    whyFa: シャ فشرده + کششِ ー.
```

## بلوک 8 · `blk-stn-kxp-20-yoon-shu-cho-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-dec
kind: exercise
id: blk-stn-kxp-20-yoon-shu-cho-dec
exerciseIds:
  - ex-kxp-ky2-dec-1
  - ex-kxp-ky2-dec-2
```

### سؤال `ex-kxp-ky2-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky2-dec-1
op: keep
id: ex-kxp-ky2-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: شکلات'
promptJa: チョコ
promptJaReading: چُوکُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «چُوکُ»
  - id: b
    label: «چی‌یُوکُ»
  - id: c
    label: «چُوکُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ョ کوچک فشرده است — «چُ»، نه «چی‌یُ».
  c: 「コ」 = «کُ» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «چُوکُ» — واژه‌ی شکلات.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: チョコ = «چُوکُ» (شکلات).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-ky2-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky2-dec-2
op: keep
id: ex-kxp-ky2-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky2-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: نوشیدنی داغ'
promptJa: チャイ
promptJaReading: چای
audio: null
audioLineRef: null
options:
  - id: a
    label: «چای»
  - id: b
    label: «چی‌ای»
  - id: c
    label: «چاا»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ャ کوچک فشرده است — «چا»، نه «چی‌ا».
  c: 「イ」 یکی است — کشش ندارد.
production: null
feedback:
  f1Fa: «چای» — واژه‌ی چای.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: チャイ = «چای» (چای).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky2-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 9 · `blk-stn-kxp-20-yoon-shu-cho-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-20-yoon-shu-cho-wrapup
kind: wrap-up
id: blk-stn-kxp-20-yoon-shu-cho-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۲ — チャ行 و ショ
itemsFa:
  - 'چا و شُ فشرده در وام‌واژه‌ها: チャイ، ショット.'
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی シャワー را خواندی — シャ فشرده + کششِ ー.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-21-yoon-nya.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-21-yoon-nya
  type: kana
  order: 21
  core: true
  prerequisites:
    - stn-kxp-20-yoon-shu-cho
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky3-row
  estMinutes: 8
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-chu
    - kn-rec-kata-cho
    - kn-rec-kata-nya
titleFa: یُوئون کاتاکانا — ニャ
objectiveFa: بسته‌های チュ/チョ و ニャ را می‌خوانی
knowledge:
  taughtHere:
    - kata-cho
    - kata-chu
    - kata-nya
    - ky3-row
  cumulativeBeforeCount: 311
  cumulativeCount: 156
---

# ایستگاه ۲۱ — یُوئون کاتاکانا — ニャ

- نوع: `kana` · هسته: بله · زمان: ~۸′
- هدف: بسته‌های チュ/チョ و ニャ را می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-20-yoon-shu-cho`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kata-cho` · `kata-chu` · `kata-nya` · `ky3-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-21-yoon-nya-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-21-yoon-nya-prereq
kind: rule-prereq
id: blk-stn-kxp-21-yoon-nya-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: チユ
    readingFa: چی + یو
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: チュ
    readingFa: چو
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-21-yoon-nya-card-kata-chu` — kana-card
```yaml blk:blk-stn-kxp-21-yoon-nya-card-kata-chu
kind: kana-card
id: blk-stn-kxp-21-yoon-nya-card-kata-chu
kanaId: kata-chu
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-21-yoon-nya-card-kata-cho` — kana-card
```yaml blk:blk-stn-kxp-21-yoon-nya-card-kata-cho
kind: kana-card
id: blk-stn-kxp-21-yoon-nya-card-kata-cho
kanaId: kata-cho
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-21-yoon-nya-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-21-yoon-nya-quiz-1
kind: exercise
id: blk-stn-kxp-21-yoon-nya-quiz-1
exerciseIds:
  - ex-kxp-ky3-rec-1
```

### سؤال `ex-kxp-ky3-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky3-rec-1
op: keep
id: ex-kxp-ky3-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-chu
assessesConcepts:
  - kata-chu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: チュ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «چو»
  - id: b
    label: «چییو»
  - id: c
    label: «چُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — チユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ チョ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این チュ است — チ با ュ کوچک. خوانشش «چو» است.
  f2HintFa: チュ فشرده — チユ «چی‌یو» جدا.
  f3ExplainFa: チュ = «چو» — チ + ュ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-21-yoon-nya-card-kata-chu
```
- هدف: `kata-chu`
- صوت: —
- Hint (F2): チュ فشرده — チユ «چی‌یو» جدا.

## بلوک 5 · `blk-stn-kxp-21-yoon-nya-card-kata-nya` — kana-card
```yaml blk:blk-stn-kxp-21-yoon-nya-card-kata-nya
kind: kana-card
id: blk-stn-kxp-21-yoon-nya-card-kata-nya
kanaId: kata-nya
showRomaji: false
```

## بلوک 6 · `blk-stn-kxp-21-yoon-nya-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-21-yoon-nya-quiz-2
kind: exercise
id: blk-stn-kxp-21-yoon-nya-quiz-2
exerciseIds:
  - ex-kxp-ky3-rcl-1
  - ex-kxp-ky3-rcl-2
```

### سؤال `ex-kxp-ky3-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-ky3-rcl-1
op: keep
id: ex-kxp-ky3-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-cho
assessesConcepts:
  - kata-cho
lineRef: null
difficulty: 1
promptFa: کانای «چُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: チョ
  - id: b
    label: チヨ
  - id: c
    label: チュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این チヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این チュ است — کانای دیگری از همین بسته با خوانشِ «چو».
production: null
feedback:
  f1Fa: کانای «چُ» این نیست — チ با ョ کوچک.
  f2HintFa: チョ فشرده — チヨ «چی‌یُ» جدا.
  f3ExplainFa: «چُ» = チョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-21-yoon-nya-card-kata-cho
```
- هدف: `kata-cho`
- صوت: —
- Hint (F2): チョ فشرده — チヨ «چی‌یُ» جدا.

### سؤال `ex-kxp-ky3-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky3-rcl-2
op: keep
id: ex-kxp-ky3-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-nya
assessesConcepts:
  - kata-nya
lineRef: null
difficulty: 2
promptFa: کانای «نیا» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ニャ
  - id: b
    label: ニヤ
  - id: c
    label: チュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ニヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این チュ است — کانای دیگری از همین بسته با خوانشِ «چو».
production: null
feedback:
  f1Fa: کانای «نیا» این نیست — ニ با ャ کوچک.
  f2HintFa: ニャ فشرده — ニヤ «نی‌یا» جدا.
  f3ExplainFa: «نیا» = ニャ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-21-yoon-nya-card-kata-nya
```
- هدف: `kata-nya`
- صوت: —
- Hint (F2): ニャ فشرده — ニヤ «نی‌یا» جدا.

## بلوک 7 · `blk-stn-kxp-21-yoon-nya-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-21-yoon-nya-apply
kind: example-set
id: blk-stn-kxp-21-yoon-nya-apply
examples:
  - id: ex-stn-kana-ky3-apply-0
    role: reading
    ja: ニャー
    reading: نیاا
    fa: میو
    whyFa: ニャ فشرده + کششِ ー.
```

## بلوک 8 · `blk-stn-kxp-21-yoon-nya-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-21-yoon-nya-dec
kind: exercise
id: blk-stn-kxp-21-yoon-nya-dec
exerciseIds:
  - ex-kxp-ky3-dec-1
  - ex-kxp-ky3-dec-2
```

### سؤال `ex-kxp-ky3-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky3-dec-1
op: keep
id: ex-kxp-ky3-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: لاله'
promptJa: チューリップ
promptJaReading: چُوو‌روو‌ری‌پ‌پُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «چُوو‌روو‌ری‌پ‌پُ»
  - id: b
    label: «چی‌یُوو‌روو‌ری‌پ‌پُ»
  - id: c
    label: «چُوو‌روو‌ری‌پ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ュ کوچک فشرده است — «چُو»، نه «چی‌یو».
  c: تلفظِ حقیقی با پیچِ «ر» دوم است — «ری» هم شنیده می‌شود.
production: null
feedback:
  f1Fa: «چُوو‌روو‌ری‌پ‌پُ» — واژه‌ی لاله.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: チューリップ = «چُوو‌روو‌ری‌پ‌پُ» (لاله).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-ky3-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky3-dec-2
op: keep
id: ex-kxp-ky3-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky3-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: خبر'
promptJa: ニュース
promptJaReading: نیوسُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «نیوسُ»
  - id: b
    label: «نی‌یوسُ»
  - id: c
    label: «نیوسُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ュ کوچک فشرده است — «نیو»، نه «نی‌یو».
  c: 「ス」 = «سو» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «نیوسُ» — واژه‌ی خبر.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ニュース = «نیوسُ» (خبر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky3-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 9 · `blk-stn-kxp-21-yoon-nya-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-21-yoon-nya-wrapup
kind: wrap-up
id: blk-stn-kxp-21-yoon-nya-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۳ — チュ و ニャ
itemsFa:
  - 'چو و نیا فشرده: チューリップ، ニャー.'
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ニャー را خواندی — ニャ فشرده + کششِ ー.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-22-yoon-hya.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-22-yoon-hya
  type: kana
  order: 22
  core: true
  prerequisites:
    - stn-kxp-21-yoon-nya
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky4-row
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-nyu
    - kn-rec-kata-nyo
    - kn-rec-kata-hya
    - kn-rec-kata-hyu
    - kn-rec-kata-hyo
titleFa: یُوئون کاتاکانا — ニュ/ニョ و ヒャ
objectiveFa: بسته‌های ニュ/ニョ و ヒャ/ヒュ/ヒョ را می‌خوانی
knowledge:
  taughtHere:
    - kata-hya
    - kata-hyo
    - kata-hyu
    - kata-nyo
    - kata-nyu
    - ky4-row
  cumulativeBeforeCount: 315
  cumulativeCount: 158
---

# ایستگاه ۲۲ — یُوئون کاتاکانا — ニュ/ニョ و ヒャ

- نوع: `kana` · هسته: بله · زمان: ~۹′
- هدف: بسته‌های ニュ/ニョ و ヒャ/ヒュ/ヒョ را می‌خوانی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-21-yoon-nya`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kata-hya` · `kata-hyo` · `kata-hyu` · `kata-nyo` · `kata-nyu` · `ky4-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-22-yoon-hya-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-22-yoon-hya-prereq
kind: rule-prereq
id: blk-stn-kxp-22-yoon-hya-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: ニユ
    readingFa: نی + یو
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: ニュ
    readingFa: نیو
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-22-yoon-hya-card-kata-nyu` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-nyu
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-nyu
kanaId: kata-nyu
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-22-yoon-hya-card-kata-nyo` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-nyo
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-nyo
kanaId: kata-nyo
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-22-yoon-hya-card-kata-hya` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-hya
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-hya
kanaId: kata-hya
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-22-yoon-hya-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-22-yoon-hya-quiz-1
kind: exercise
id: blk-stn-kxp-22-yoon-hya-quiz-1
exerciseIds:
  - ex-kxp-ky4-rec-1
```

### سؤال `ex-kxp-ky4-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky4-rec-1
op: keep
id: ex-kxp-ky4-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-nyu
assessesConcepts:
  - kata-nyu
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ニュ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «نیو»
  - id: b
    label: «نییو»
  - id: c
    label: «نیُ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این خوانشِ جدا (۲ مورا) است — ニユ؛ کانای کوچک فشرده می‌کند و یک مورا می‌شود.
  c: این خوانشِ ニョ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ニュ است — ニ با ュ کوچک. خوانشش «نیو» است.
  f2HintFa: ニュ فشرده — ニユ «نی‌یو» جدا.
  f3ExplainFa: ニュ = «نیو» — ニ + ュ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-22-yoon-hya-card-kata-nyu
```
- هدف: `kata-nyu`
- صوت: —
- Hint (F2): ニュ فشرده — ニユ «نی‌یو» جدا.

## بلوک 6 · `blk-stn-kxp-22-yoon-hya-card-kata-hyu` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-hyu
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-hyu
kanaId: kata-hyu
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-22-yoon-hya-card-kata-hyo` — kana-card
```yaml blk:blk-stn-kxp-22-yoon-hya-card-kata-hyo
kind: kana-card
id: blk-stn-kxp-22-yoon-hya-card-kata-hyo
kanaId: kata-hyo
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-22-yoon-hya-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-22-yoon-hya-quiz-2
kind: exercise
id: blk-stn-kxp-22-yoon-hya-quiz-2
exerciseIds:
  - ex-kxp-ky4-rcl-1
  - ex-kxp-ky4-rcl-2
```

### سؤال `ex-kxp-ky4-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۱ · practice
```yaml ex:ex-kxp-ky4-rcl-1
op: keep
id: ex-kxp-ky4-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-nyo
assessesConcepts:
  - kata-nyo
lineRef: null
difficulty: 1
promptFa: کانای «نیُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ニョ
  - id: b
    label: ニヨ
  - id: c
    label: ニュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ニヨ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ニュ است — کانای دیگری از همین بسته با خوانشِ «نیو».
production: null
feedback:
  f1Fa: کانای «نیُ» این نیست — ニ با ョ کوچک.
  f2HintFa: ニョ فشرده — ニヨ «نی‌یُ» جدا.
  f3ExplainFa: «نیُ» = ニョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-22-yoon-hya-card-kata-nyo
```
- هدف: `kata-nyo`
- صوت: —
- Hint (F2): ニョ فشرده — ニヨ «نی‌یُ» جدا.

### سؤال `ex-kxp-ky4-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky4-rcl-2
op: keep
id: ex-kxp-ky4-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-hya
assessesConcepts:
  - kata-hya
lineRef: null
difficulty: 2
promptFa: کانای «هیا» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ヒャ
  - id: b
    label: ヒヤ
  - id: c
    label: ニュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: این ヒヤ است — کانای بزرگ و جدا. نشانه‌ی درست را ببین.
  c: این ニュ است — کانای دیگری از همین بسته با خوانشِ «نیو».
production: null
feedback:
  f1Fa: کانای «هیا» این نیست — ヒ با ャ کوچک.
  f2HintFa: ヒャ فشرده — ヒヤ «هی‌یا» جدا.
  f3ExplainFa: «هیا» = ヒャ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-22-yoon-hya-card-kata-hya
```
- هدف: `kata-hya`
- صوت: —
- Hint (F2): ヒャ فشرده — ヒヤ «هی‌یا» جدا.

## بلوک 9 · `blk-stn-kxp-22-yoon-hya-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-22-yoon-hya-apply
kind: example-set
id: blk-stn-kxp-22-yoon-hya-apply
examples:
  - id: ex-stn-kana-ky4-apply-0
    role: reading
    ja: ミュージック
    reading: میوو‌جی‌ک‌کُ
    fa: موسیقی
    whyFa: ミュ فشرده + یک سوکوئون و کششِ ー.
```

## بلوک 10 · `blk-stn-kxp-22-yoon-hya-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-22-yoon-hya-dec
kind: exercise
id: blk-stn-kxp-22-yoon-hya-dec
exerciseIds:
  - ex-kxp-ky4-dec-1
  - ex-kxp-ky4-dec-2
```

### سؤال `ex-kxp-ky4-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky4-dec-1
op: keep
id: ex-kxp-ky4-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: پلنگ'
promptJa: ヒョウ
promptJaReading: هیُو
audio: null
audioLineRef: null
options:
  - id: a
    label: «هیُو»
  - id: b
    label: «هی‌یُو»
  - id: c
    label: «هیوو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ョ کوچک فشرده است — «هیُ»، نه «هی‌یُ».
  c: ョ نه ユ — «هیُو»، نه «هیوو».
production: null
feedback:
  f1Fa: «هیُو» — واژه‌ی پلنگ.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: ヒョウ = «هیُو» (پلنگ).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

### سؤال `ex-kxp-ky4-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky4-dec-2
op: keep
id: ex-kxp-ky4-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky4-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: کوله‌پشتی'
promptJa: リュック
promptJaReading: ریووک‌کُ
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریووک‌کُ»
  - id: b
    label: «ری‌یووک‌کُ»
  - id: c
    label: «ریووکُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ュ کوچک فشرده است — «ریو»، نه «ری‌یو».
  c: 「ク」 = «کُ» کوتاه — کشش ندارد.
production: null
feedback:
  f1Fa: «ریووک‌کُ» — واژه‌ی کوله‌پشتی.
  f2HintFa: کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.
  f3ExplainFa: リュック = «ریووک‌کُ» (کوله‌پشتی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky4-row`
- صوت: —
- Hint (F2): کانا به کانا بخوان؛ نشانه‌ها را تک‌تک ببین.

## بلوک 11 · `blk-stn-kxp-22-yoon-hya-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-22-yoon-hya-wrapup
kind: wrap-up
id: blk-stn-kxp-22-yoon-hya-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۴ — ニュ・ヒャ行
itemsFa:
  - نیو و هیا/هیو/هیُ — بستهٔ چهارم.
  - کارت‌های تازه در بانک کانای تو نشستند — تمرین خودکارِ بعدی آن‌ها را می‌پرسد.
  - واژه‌ی ミュージック را خواندی — ミュ فشرده + یک سوکوئون و کششِ ー.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-23-yoon-mya-rya.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-23-yoon-mya-rya
  type: kana
  order: 23
  core: true
  prerequisites:
    - stn-kxp-22-yoon-hya
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts:
    - ky5-row
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems:
    - kn-rec-kata-mya
    - kn-rec-kata-myu
    - kn-rec-kata-myo
    - kn-rec-kata-rya
    - kn-rec-kata-ryu
    - kn-rec-kata-ryo
titleFa: یُوئون کاتاکانا — ミャ و リャ
objectiveFa: بسته‌های ミャ/ミュ/ミョ و リャ/リュ/リョ را می‌خوانی — بانک کانا کامل می‌شود
knowledge:
  taughtHere:
    - kata-mya
    - kata-myo
    - kata-myu
    - kata-rya
    - kata-ryo
    - kata-ryu
    - ky5-row
  cumulativeBeforeCount: 321
  cumulativeCount: 159
---

# ایستگاه ۲۳ — یُوئون کاتاکانا — ミャ و リャ

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: بسته‌های ミャ/ミュ/ミョ و リャ/リュ/リョ را می‌خوانی — بانک کانا کامل می‌شود
- پیش‌نیازها (محافظت‌شده): `stn-kxp-22-yoon-hya`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `kata-mya` · `kata-myo` · `kata-myu` · `kata-rya` · `kata-ryo` · `kata-ryu` · `ky5-row`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-23-yoon-mya-rya-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-prereq
kind: rule-prereq
id: blk-stn-kxp-23-yoon-mya-rya-prereq
titleFa: 'یادآوری: یُوئون — کانای کوچک (فصل ۰۱)'
items:
  - glyph: ミヤ
    readingFa: می + یا
    noteFa: ۲ مورا — کانای بزرگ جدا می‌آید.
  - glyph: ミャ
    readingFa: میا
    noteFa: کانای کوچک فشرده — یک مورا. کارتِ تازه‌ی این ایستگاه.
```

## بلوک 2 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-mya` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-mya
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-mya
kanaId: kata-mya
showRomaji: false
```

## بلوک 3 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-myu` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-myu
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-myu
kanaId: kata-myu
showRomaji: false
```

## بلوک 4 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-myo` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-myo
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-myo
kanaId: kata-myo
showRomaji: false
```

## بلوک 5 · `blk-stn-kxp-23-yoon-mya-rya-quiz-1` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-quiz-1
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-quiz-1
exerciseIds:
  - ex-kxp-ky5-rec-1
```

### سؤال `ex-kxp-ky5-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky5-rec-1
op: keep
id: ex-kxp-ky5-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: kata-mya
assessesConcepts:
  - kata-mya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ミャ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «میا»
  - id: b
    label: «مییا»
  - id: c
    label: «میو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دو کانای بزرگ ミ+ヤ دو ضربه است — ミャ فشرده یک ضربه است.
  c: این ミュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این ミャ است — ミ با ャ کوچک. خوانشش «میا» است — یک مورا.
  f2HintFa: 'ャ کوچک فشرده می‌کند: ミ+ヤ «می‌یا» (۲ ضربه) — ミャ «میا» (۱ ضربه).'
  f3ExplainFa: ミャ = «میا» — ミ + ャ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-mya
```
- هدف: `kata-mya`
- صوت: —
- Hint (F2): ャ کوچک فشرده می‌کند: ミ+ヤ «می‌یا» (۲ ضربه) — ミャ «میا» (۱ ضربه).

## بلوک 6 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-rya` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-rya
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-rya
kanaId: kata-rya
showRomaji: false
```

## بلوک 7 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu
kanaId: kata-ryu
showRomaji: false
```

## بلوک 8 · `blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo` — kana-card
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo
kind: kana-card
id: blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo
kanaId: kata-ryo
showRomaji: false
```

## بلوک 9 · `blk-stn-kxp-23-yoon-mya-rya-quiz-2` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-quiz-2
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-quiz-2
exerciseIds:
  - ex-kxp-ky5-rec-2
```

### سؤال `ex-kxp-ky5-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-ky5-rec-2
op: keep
id: ex-kxp-ky5-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: kata-rya
assessesConcepts:
  - kata-rya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: リャ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ریا»
  - id: b
    label: «رییا»
  - id: c
    label: «ریو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: リ+ヤ بزرگ دو ضربه است — リャ فشرده یک ضربه است.
  c: این リュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: این リャ است — リ با ャ کوچک. خوانشش «ریا» است — یک مورا.
  f2HintFa: 'ャ کوچک فشرده می‌کند: リ+ヤ «ری‌یا» — リャ «ریا».'
  f3ExplainFa: リャ = «ریا» — リ + ャ کوچک (یک مورا).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-rya
```
- هدف: `kata-rya`
- صوت: —
- Hint (F2): ャ کوچک فشرده می‌کند: リ+ヤ «ری‌یا» — リャ «ریا».

## بلوک 10 · `blk-stn-kxp-23-yoon-mya-rya-rcl` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-rcl
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-rcl
exerciseIds:
  - ex-kxp-ky5-rcl-1
  - ex-kxp-ky5-rcl-2
  - ex-kxp-ky5-rcl-3
  - ex-kxp-ky5-rcl-4
```

### سؤال `ex-kxp-ky5-rcl-1` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky5-rcl-1
op: keep
id: ex-kxp-ky5-rcl-1
type: kana-recall
targetSkill: vocab
targetConcept: kata-myu
assessesConcepts:
  - kata-myu
lineRef: null
difficulty: 2
promptFa: کانای «میو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ミュ
  - id: b
    label: ミユ
  - id: c
    label: ミャ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ミ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این ミャ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «میو» این نیست — ユ بزرگ جدا آمده.
  f2HintFa: ミ+ュ «می‌یو» دو ضربه — ミュ «میو» یک ضربه.
  f3ExplainFa: «میو» = ミュ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-myu
```
- هدف: `kata-myu`
- صوت: —
- Hint (F2): ミ+ュ «می‌یو» دو ضربه — ミュ «میو» یک ضربه.

### سؤال `ex-kxp-ky5-rcl-2` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky5-rcl-2
op: keep
id: ex-kxp-ky5-rcl-2
type: kana-recall
targetSkill: vocab
targetConcept: kata-myo
assessesConcepts:
  - kata-myo
lineRef: null
difficulty: 2
promptFa: کانای «میُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ミョ
  - id: b
    label: ミヨ
  - id: c
    label: ミュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: ミ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این ミュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «میُ» این نیست — ヨ بزرگ جدا آمده.
  f2HintFa: ミ+ョ «می‌یُ» دو ضربه — ミョ «میُ» یک ضربه.
  f3ExplainFa: «میُ» = ミョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-myo
```
- هدف: `kata-myo`
- صوت: —
- Hint (F2): ミ+ョ «می‌یُ» دو ضربه — ミョ «میُ» یک ضربه.

### سؤال `ex-kxp-ky5-rcl-3` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky5-rcl-3
op: keep
id: ex-kxp-ky5-rcl-3
type: kana-recall
targetSkill: vocab
targetConcept: kata-ryu
assessesConcepts:
  - kata-ryu
lineRef: null
difficulty: 2
promptFa: کانای «ریو» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: リュ
  - id: b
    label: リユ
  - id: c
    label: リャ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: リ+ユ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این リャ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «ریو» این نیست — ユ بزرگ جدا آمده.
  f2HintFa: リ+ュ «ری‌یو» دو ضربه — リュ «ریو» یک ضربه.
  f3ExplainFa: «ریو» = リュ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-ryu
```
- هدف: `kata-ryu`
- صوت: —
- Hint (F2): リ+ュ «ری‌یو» دو ضربه — リュ «ریو» یک ضربه.

### سؤال `ex-kxp-ky5-rcl-4` — kana-recall (بازیافت کانا (روماجی → گلیف)) · d۲ · practice
```yaml ex:ex-kxp-ky5-rcl-4
op: keep
id: ex-kxp-ky5-rcl-4
type: kana-recall
targetSkill: vocab
targetConcept: kata-ryo
assessesConcepts:
  - kata-ryo
lineRef: null
difficulty: 2
promptFa: کانای «ریُ» کدام است؟
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: リョ
  - id: b
    label: リヨ
  - id: c
    label: リュ
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: リ+ヨ بزرگ دو ضربه است — کانای کوچک فشرده را ببین.
  c: این リュ است — کانای دیگری از همین بسته.
production: null
feedback:
  f1Fa: کانای «ریُ» این نیست — ヨ بزرگ جدا آمده.
  f2HintFa: リ+ョ «ری‌یُ» دو ضربه — リョ «ریُ» یک ضربه.
  f3ExplainFa: «ریُ» = リョ.
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-card-kata-ryo
```
- هدف: `kata-ryo`
- صوت: —
- Hint (F2): リ+ョ «ری‌یُ» دو ضربه — リョ «ریُ» یک ضربه.

## بلوک 11 · `blk-stn-kxp-23-yoon-mya-rya-apply` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-apply
kind: example-set
id: blk-stn-kxp-23-yoon-mya-rya-apply
examples:
  - id: ex-stn-kana-ky5-apply-0
    role: reading
    ja: ミャンマー
    reading: میان‌ما
    fa: میانمار
    whyFa: ミャ فشرده آغاز می‌کند + کششِ ー در پایان.
  - id: ex-stn-kana-ky5-apply-1
    role: reading
    ja: リュック
    reading: ریووک‌کُ
    fa: کوله‌پشتی
    whyFa: リュ فشرده + っ که ضربه را قطع می‌کند.
    pronFa: در «ریووک‌کُ» صدای «ریو» را با یک ضربه بگو؛ ュ کوچک روی リ را تنگ نگه دار.
```

## بلوک 12 · `blk-stn-kxp-23-yoon-mya-rya-dec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-dec
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-dec
exerciseIds:
  - ex-kxp-ky5-dec-1
```

### سؤال `ex-kxp-ky5-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-ky5-dec-1
op: keep
id: ex-kxp-ky5-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: ky5-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — همان که در نمونه خواندی: میانمار'
promptJa: ミャンマー
promptJaReading: میان‌ما
audio: null
audioLineRef: null
options:
  - id: a
    label: «میان‌ما»
  - id: b
    label: «می‌یان‌ما»
  - id: c
    label: «میان‌مَ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ミャ» فشرده است («میا») — «می‌یان» دو ضربه دارد؛ واژه سه ضربه.
  c: کششِ پایانی «ما» دراز است — ミャンマー با ー تمام می‌شود.
production: null
feedback:
  f1Fa: «میان‌ما» — واژهٔ میانمار — همان نمونهٔ بالای ایستگاه.
  f2HintFa: 'واژه را ضربه‌به‌ضربه بخوان: ミ+ャ+ン+マ+ー — «میا・ن・ما(کشش)» سه ضربه.'
  f3ExplainFa: ミャンマー = «میان‌ما» (میانمار).
assessmentRole: practice
referenceBlockId: blk-stn-kxp-23-yoon-mya-rya-apply
```
- هدف: `ky5-row`
- صوت: —
- Hint (F2): واژه را ضربه‌به‌ضربه بخوان: ミ+ャ+ン+マ+ー — «میا・ن・ما(کشش)» سه ضربه.

## بلوک 13 · `blk-stn-kxp-23-yoon-mya-rya-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-lis
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-lis
exerciseIds:
  - ex-kxp-ky5-lis-1
```

### سؤال `ex-kxp-ky5-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kxp-ky5-lis-1
op: keep
id: ex-kxp-ky5-lis-1
type: rule-listening
targetSkill: listening
targetConcept: ky5-row
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: リャド
promptJaReading: ریادُ
audio: null
audioLineRef: null
options:
  - id: a
    label: リャド
  - id: b
    label: リヤド
  - id: c
    label: リョド
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「リヤド» ヤ بزرگ جدا آمده — دو ضربه؛ شنیده‌شده فشرده بود.
  c: 「リョド» ョ است، نه ャ — «ریُ»، نه «ریا»؛ شنیده‌شده リャド بود.
production: null
feedback:
  f1Fa: این تمرین خواندنِ نوشتاری است؛ واژه را از روی کاناها بخوان.
  f2HintFa: واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.
  f3ExplainFa: پاسخ درست از ترتیب و خوانش کاناهای نوشته‌شده به دست می‌آید؛ این سؤال به صوت متکی نیست.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky5-row`
- صوت: —
- Hint (F2): واژه را از ابتدا، کانا به کانا بررسی کن و به نشانه‌های کوچک و داکوتن توجه کن.

## بلوک 14 · `blk-stn-kxp-23-yoon-mya-rya-indep` — exercise (تمرین)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-indep
kind: exercise
id: blk-stn-kxp-23-yoon-mya-rya-indep
exerciseIds:
  - ex-kxp-ky5-dec-2
```

### سؤال `ex-kxp-ky5-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۳ · practice
```yaml ex:ex-kxp-ky5-dec-2
op: keep
id: ex-kxp-ky5-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: ky5-row
assessesConcepts: null
lineRef: null
difficulty: 3
promptFa: 'این واژه را بخوان — راهنمایی: موزه'
promptJa: ミュージアム
promptJaReading: میوو‌جی‌آمو
audio: null
audioLineRef: null
options:
  - id: a
    label: «میوو‌جی‌آمو»
  - id: b
    label: «می‌یو‌جی‌آمو»
  - id: c
    label: «میوو‌جی‌آمُو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「ミュ」 فشرده است («میو») — «می‌یو» دو ضربه، نه یک.
  c: پایان واژه ム «مو» کوتاه است — «آمُو» نیست؛ «میوو‌جی‌آمو».
production: null
feedback:
  f1Fa: «میوو‌جی‌آمو» — واژهٔ موزه.
  f2HintFa: 'مورا به مورا: ミ・ュ・ー・ジ・ア・ム — «میو(کشش)・جی・آ・مو» پنج ضربه.'
  f3ExplainFa: ミュージアム = «میوو‌جی‌آمو» (موزه).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `ky5-row`
- صوت: —
- Hint (F2): مورا به مورا: ミ・ュ・ー・ジ・ア・ム — «میو(کشش)・جی・آ・مو» پنج ضربه.

## بلوک 15 · `blk-stn-kxp-23-yoon-mya-rya-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-23-yoon-mya-rya-wrapup
kind: wrap-up
id: blk-stn-kxp-23-yoon-mya-rya-wrapup
titleFa: جمع‌بندی — یُوئون کاتاکانا ۵ — بستهٔ پایانی
itemsFa:
  - میا، میو، میُ، ریا، ریو، ریُ — بستهٔ کاملِ یُوئون.
  - هر شش کارت را همان‌جا با خواندنِ ساده تثبیت کردی و بعد فراخوانی گرفتی.
  - 'سه واژهٔ واقعی خواندی — ミャンマー (میانمار)،リャド (ریاض) و تازه: ミュージアム (موزه).'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-24-foreign.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-24-foreign
  type: kana
  order: 24
  core: true
  prerequisites:
    - stn-kxp-23-yoon-mya-rya
  lineRefs: []
  objectiveCode: kana-kata-expansion
  teachesConcepts: null
  estMinutes: 10
  estLoad: medium
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: ترکیب‌های خارجی — ファ، ティ، ウィ، ヴ
objectiveFa: واج‌های کوچک خارجی را در وام‌واژه‌های رایج می‌خوانی و محدودیتشان را می‌فهمی
knowledge:
  taughtHere:
    - glyph-ァ
    - glyph-ィ
    - glyph-ヴ
    - mark-foreign-small
  cumulativeBeforeCount: 328
  cumulativeCount: 156
---

# ایستگاه ۲۴ — ترکیب‌های خارجی — ファ، ティ، ウィ، ヴ

- نوع: `kana` · هسته: بله · زمان: ~۱۰′
- هدف: واج‌های کوچک خارجی را در وام‌واژه‌های رایج می‌خوانی و محدودیتشان را می‌فهمی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-23-yoon-mya-rya`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: `glyph-ァ` · `glyph-ィ` · `glyph-ヴ` · `mark-foreign-small`

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kana-kf-warmup` — exercise (تمرین)
```yaml blk:blk-stn-kana-kf-warmup
kind: exercise
id: blk-stn-kana-kf-warmup
exerciseIds:
  - ex-kana-kf-warm-2
  - ex-kana-kf-warm-1
```

### سؤال `ex-kana-kf-warm-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kana-kf-warm-2
op: keep
id: ex-kana-kf-warm-2
type: kana-recognition
targetSkill: vocab
targetConcept: kata-wa
assessesConcepts:
  - kata-wa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ワ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «وا»
  - id: b
    label: «فو»
  - id: c
    label: «کو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: 「フ» است — با «ワ» اشتباه‌پذیر است؛ درستش «فو».
  c: 「ク» صدای دیگری است.
production: null
feedback:
  f1Fa: این «ワ» است — وا با پا (ワ)؛ عضو ردیف وا. قاطی‌پذیرِ رایجش «フ» است.
  f2HintFa: ワ تا پایین ادامه دارد؛ フ نیمه‌کاره می‌ماند. همین نشانه، «ワ» را از «フ» جدا می‌کند.
  f3ExplainFa: 「ワ」 = «وا» — عضو ردیفِ わ در کاتاکانا.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-wa`
- صوت: —
- Hint (F2): ワ تا پایین ادامه دارد؛ フ نیمه‌کاره می‌ماند. همین نشانه، «ワ» را از «フ» جدا می‌کند.

### سؤال `ex-kana-kf-warm-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kana-kf-warm-1
op: keep
id: ex-kana-kf-warm-1
type: kana-listening
targetSkill: vocab
targetConcept: kata-wo
assessesConcepts:
  - kata-wo
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ラ
  - id: b
    label: ン
  - id: c
    label: ヲ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ラ» صدای «را» است — شنیده‌شده «اُ» بود.
  b: «ン» صدای «ن» است — شنیده‌شده «اُ» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «اُ» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.
  f3ExplainFa: '「ヲ」 با خوانش «اُ» خوانده می‌شود (رومی‌جی: wo) — پخشش کن و شکلش را به خاطر بسپار.'
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-wo`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «اُ» را جست‌وجو کن.

## بلوک 2 · `blk-stn-kana-kf-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kana-kf-prereq
kind: rule-prereq
id: blk-stn-kana-kf-prereq
titleFa: 'پیش از شروع: صداهایی که کانا ندارد'
items:
  - glyph: ァ
    readingFa: آ کوچک
    noteFa: مصوت کوچک — به صدای قبل می‌چسبد؛ مثل ゃ کوچک، ولی برای صداهای بیرونی.
  - glyph: ィ
    readingFa: ای کوچک
    noteFa: همان قاعده با مصوت i.
  - glyph: ヴ
    readingFa: وُ (vu)
    noteFa: ウ+゛ — نزدیک‌ترین صدای ژاپنی به «v».
```

## بلوک 3 · `blk-stn-kana-kf-step-fa` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kana-kf-step-fa
kind: rule-step
id: blk-stn-kana-kf-step-fa
role: notice
bodyFa: '«فایل»: ژاپنی «ف»ی جدا ندارد — フ + アِ کوچک آن را می‌سازد: ファ.'
word:
  ja: ファイル
  readingFa: فایل
  fa: فایل
  highlight:
    - ァ
  beats: 3
```

## بلوک 4 · `blk-stn-kana-kf-contrast-fa` — rule-contrast (اسلاید تقابل)
```yaml blk:blk-stn-kana-kf-contrast-fa
kind: rule-contrast
id: blk-stn-kana-kf-contrast-fa
titleFa: کوچک = چسبیده، بزرگ = جدا
a:
  ja: ファイル
  readingFa: فایل
  fa: با ァ کوچک — یک ضربهٔ «فا»
  highlight:
    - ァ
  beats: 3
b:
  ja: フアイル
  readingFa: فُو-آ-ی-رُ
  fa: این شکل واژه نیست — ア بزرگ جدا مانده (۴ ضربه)
  highlight:
    - ア
  beats: 4
ask:
  questionFa: کدام «فایل» است؟
  options:
    - id: a
      label: ファイル (با ァ کوچک)
    - id: b
      label: フアイル (با ア بزرگ)
  correctOptionId: a
  revealFa: 「ファ» یک ضربه است؛ 「フア» دو ضربهٔ جدا — همان قاعدهٔ یُوئون، این‌بار برای صداهای بیرونی.
```

## بلوک 5 · `blk-stn-kana-kf-step-ti` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kana-kf-step-ti
kind: rule-step
id: blk-stn-kana-kf-step-ti
role: notice
bodyFa: '«تیشّو»: «تی» در خط کانا نیست — テ + ィ کوچک آن را می‌سازد.'
word:
  ja: ティッシュ
  readingFa: تیشّو
  fa: دستمال کاغذی
  highlight:
    - ィ
  beats: 3
ask:
  questionFa: 'به همین قاعده: نوشتنِ «تی» در کلمهٔ «تیشو» چه چیزی لازم دارد؟'
  options:
    - id: a
      label: ای کوچک ィ بعد از テ
    - id: b
      label: هیچ — همان テ (مثل テスト)
  correctOptionId: a
  revealFa: درست — ティ = テ + ィ کوچک؛ صدای «تی» فشرده می‌شود.
```

## بلوک 6 · `blk-stn-kana-kf-step-vu` — rule-step (اسلاید تک‌مفهوم)
```yaml blk:blk-stn-kana-kf-step-vu
kind: rule-step
id: blk-stn-kana-kf-step-vu
role: notice
bodyFa: '«ویولین»: ヴ (ウ+゛) + アِ کوچک = ヴァ — نزدیک‌ترین ساختنی به «va».'
word:
  ja: ヴァイオリン
  readingFa: وایولین
  fa: ویولین
  highlight:
    - ヴ
  beats: 5
```

## بلوک 7 · `blk-stn-kxp-24-model` — example-set (مجموعهٔ مثال (پلکان fading))
```yaml blk:blk-stn-kxp-24-model
kind: example-set
id: blk-stn-kxp-24-model
examples:
  - id: rd-stn-kxp-24-0
    role: reading
    ja: ファイル
    reading: فایل
    fa: فایل
    pronFa: 'ファ یک مورا است: «فا».'
  - id: rd-stn-kxp-24-1
    role: reading
    ja: ティッシュ
    reading: تیشّو
    fa: دستمال کاغذی
    pronFa: 'ティ یک مورا است: «تی».'
```

## بلوک 8 · `blk-stn-kana-kf-guided` — exercise (تمرین)
```yaml blk:blk-stn-kana-kf-guided
kind: exercise
id: blk-stn-kana-kf-guided
exerciseIds:
  - ex-kana-kf-dec-1
  - ex-kana-kf-lis-1
```

### سؤال `ex-kana-kf-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kana-kf-dec-1
op: keep
id: ex-kana-kf-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: این واژه را بخوان
promptJa: ファイル
promptJaReading: فایل
audio: null
audioLineRef: null
options:
  - id: a
    label: «فایری»
  - id: b
    label: «فایل»
  - id: c
    label: «هایرو»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: '「ル» را با 「リ» اشتباه گرفتی — آخرِ واژه «ru» است: فایل.'
  c: شکل 「フ» است نه 「ヘ» — «فـ» بخوان، نه «هـ».
production: null
feedback:
  f1Fa: '「ファ» را یک ضربه بخوان: «فا» — بعد 「イ» و 「ル».'
  f2HintFa: 'کانا به کانا بخوان: «فا»…'
  f3ExplainFa: 「ファイル» = «فایل» — ファ یک ضربه است (ترکیب خارجی).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): کانا به کانا بخوان: «فا»…

### سؤال `ex-kana-kf-lis-1` — rule-listening (شنیدن واژه → انتخاب شکل نوشتاری) · d۲ · practice
```yaml ex:ex-kana-kf-lis-1
op: keep
id: ex-kana-kf-lis-1
type: rule-listening
targetSkill: listening
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: به صدا گوش بده — کدام واژه را شنیدی؟
promptJa: ファイル
promptJaReading: فایل (فایل)
audio: null
audioLineRef: null
options:
  - id: a
    label: フアイル
  - id: b
    label: ファイル
  - id: c
    label: ヴァイル
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: '「ア» بزرگ یعنی جدا — فُو/آ/ی/رُ (۴ ضربه). شنیده‌شده فشرده بود: ファ یک ضربه.'
  c: با «وُ» شروع شد (ヴァ — همان درس)؛ واژهٔ شنیده‌شده با «فُ» است (ファ).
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

## بلوک 9 · `blk-stn-kana-kf-rule-foreign` — rule-card (کارت قاعده)
```yaml blk:blk-stn-kana-kf-rule-foreign
kind: rule-card
id: blk-stn-kana-kf-rule-foreign
patternJa: ファ (۱ مورا) ≠ フア (۲ مورا)
titleFa: 'کارت مرجع: ترکیب خارجی'
bodyFa: 'صداهایی که کانا ندارد (f / ti / v) با مصوتِ کوچک ساخته می‌شوند: ファ・ティ・ヴァ. اندازهٔ کوچک همان فشردگی یُوئون است — این‌بار برای صداهای بیرونی.'
structureTable:
  headers:
    - ترکیب
    - خوانش
    - واژه
  rows:
    - - ファ
      - فا
      - ファイル (فایل)
    - - ティ
      - تی
      - ティッシュ (دستمال کاغذی)
    - - ヴァ
      - وَ
      - ヴァイオリン (ویولین)
persianBridgeFa: مثل فارسی که صداهای بیرونی را با همان حروف می‌نویسد، ژاپنی هم صدای بیرونی را با مصوتِ کوچک به کانای قبل می‌چسباند.
honestyLabelFa: ヴ کم‌رواج است — معادل رایج‌تر バイオリン (با «ب») است.
```

جدول ساختار (dir=rtl):

| ترکیب | خوانش | واژه |
| --- | --- | --- |
| ファ | فا | ファイル (فایل) |
| ティ | تی | ティッシュ (دستمال کاغذی) |
| ヴァ | وَ | ヴァイオリン (ویولین) |


## بلوک 10 · `blk-stn-kana-kf-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kana-kf-wrapup
kind: wrap-up
id: blk-stn-kana-kf-wrapup
titleFa: ترکیب خارجی — جمع‌بندی
itemsFa:
  - 'قاعدهٔ تازه: صدای بیرونی = مصوتِ کوچک (ァ ィ ゥ ェ ォ) + ヴ.'
  - ファ ≠ フア — کوچک یعنی چسبیده، همانند یُوئون.
  - 'واژه‌های تازهٔ خواندنی: ファイル، ティッシュ، ヴァイオリン.'
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-25-reading.md ==== -->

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


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-26-final-task.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-26-final-task
  type: practice
  order: 26
  core: true
  prerequisites:
    - stn-kxp-25-reading
  lineRefs: []
  objectiveCode: kana-full-system
  teachesConcepts: null
  estMinutes: 9
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: مأموریت پایانی — رمزگشایی
objectiveFa: یک متن تازه را مستقل می‌خوانی و قاعدهٔ به‌کاررفته در آن را توضیح می‌دهی
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 334
  cumulativeCount: 152
---

# ایستگاه ۲۶ — مأموریت پایانی — رمزگشایی

- نوع: `practice` · هسته: بله · زمان: ~۹′
- هدف: یک متن تازه را مستقل می‌خوانی و قاعدهٔ به‌کاررفته در آن را توضیح می‌دهی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-25-reading`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-26-final-task-read-independent` — exercise (تمرین)
```yaml blk:blk-stn-kxp-26-final-task-read-independent
kind: exercise
id: blk-stn-kxp-26-final-task-read-independent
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

## بلوک 2 · `blk-stn-kxp-20-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-20-scene
kind: scene
id: blk-stn-kxp-20-scene
titleFa: مأموریت پایانی
bodyFa: 'آخرین قدمِ فصل بسط: یک متن واقعیِ تازه — بی‌راهنما، بی‌گزینهٔ آسان. مثل همیشه کانا‌به‌کانا از چپ، موراها را بشمار، نشانه‌های ゛゜ و کاناهای کوچک را در راهِ خواندنت به کار بگیر. بعد از تلاش خودت، توضیح می‌بینی که کدام قاعده در هر واژه کار کرده است.'
```

## بلوک 3 · `blk-stn-kxp-20-decode` — exercise (تمرین)
```yaml blk:blk-stn-kxp-20-decode
kind: exercise
id: blk-stn-kxp-20-decode
exerciseIds:
  - ex-kxp-20-dec-1
  - ex-kxp-20-dec-2
  - ex-kxp-20-dec-3
```

### سؤال `ex-kxp-20-dec-1` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-20-dec-1
op: keep
id: ex-kxp-20-dec-1
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: شیر'
promptJa: ぎゅうにゅう
promptJaReading: گیونیوو
audio: null
audioLineRef: null
options:
  - id: a
    label: ««گیونیو»»
  - id: b
    label: ««کیونیوو»»
  - id: c
    label: «گیونیوو»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: ぎ و ゅ و ー — فشرده و کشیده با هم.
  b: ぎ و ゅ و ー — فشرده و کشیده با هم.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «ぎゅうにゅう» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «گیو…» شروع می‌شود.
  f3ExplainFa: «ぎゅうにゅう» = «گیونیوو» (شیر).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «گیو…» شروع می‌شود.

### سؤال `ex-kxp-20-dec-2` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-20-dec-2
op: keep
id: ex-kxp-20-dec-2
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: رادیو-نوار'
promptJa: ラジオカセット
promptJaReading: راجیو کاسِتّو
audio: null
audioLineRef: null
options:
  - id: a
    label: «راجیو کاسِتّو»
  - id: b
    label: ««راجو کاسِتّو»»
  - id: c
    label: ««رادیو کاسه»»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: دو واژهٔ چسبیده را جدا نخوان.
  c: دو واژهٔ چسبیده را جدا نخوان.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «ラジオカセット» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «راج…» شروع می‌شود.
  f3ExplainFa: «ラジオカセット» = «راجیو کاسِتّو» (رادیو-نوار).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «راج…» شروع می‌شود.

### سؤال `ex-kxp-20-dec-3` — kana-decode (خوانش واژهٔ کانایی) · d۲ · practice
```yaml ex:ex-kxp-20-dec-3
op: keep
id: ex-kxp-20-dec-3
type: kana-decode
targetSkill: vocab
targetConcept: kana-orientation
assessesConcepts: null
lineRef: null
difficulty: 2
promptFa: 'این واژه را بخوان — راهنمایی: قطار'
promptJa: でんしゃ
promptJaReading: دِنشا
audio: null
audioLineRef: null
options:
  - id: a
    label: ««تِنشا»»
  - id: b
    label: «دِنشا»
  - id: c
    label: «「دِنشما」»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: で = て+゛.
  c: で = て+゛.
production: null
feedback:
  f1Fa: کانا به کانا از چپ بخوان — «でんしゃ» چند مورا دارد؛ کامل بخوانش.
  f2HintFa: خوانش درست با «دِن…» شروع می‌شود.
  f3ExplainFa: «でんしゃ» = «دِنشا» (قطار).
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kana-orientation`
- صوت: —
- Hint (F2): خوانش درست با «دِن…» شروع می‌شود.

## بلوک 4 · `blk-stn-kxp-26-final-task-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-26-final-task-wrapup
kind: wrap-up
id: blk-stn-kxp-26-final-task-wrapup
titleFa: جمع‌بندی — نظام کاملِ کانا
itemsFa:
  - 'تکمیل شد: ۱۸۴ کانای نظامِ نوشتاری ژاپنی — پایه، داکوتن، هان‌داکوتن و یُوئون.'
  - اول با راهنمایی خواندی (きょう، ぱんだ، じてんしゃ) و بعد مستقل (だいがく، シュークリーム، にほんごの べんきょう) — هر سه تابلوی محله.
  - از حالا هر نوشتهٔ ژاپنی‌ای که این نشانه‌ها را دارد، برایت خواندنی است.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-27-rare.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-27-rare
  type: review
  order: 27
  core: false
  prerequisites:
    - stn-kxp-26-final-task
  lineRefs: []
  objectiveCode: kana-opt-review
  teachesConcepts: null
  estMinutes: 7
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: املاهای کم‌کاربرد (اختیاری)
objectiveFa: ぢ/づ، ヂ/ヅ و ヲ را به‌عنوان املا می‌شناسی، نه صدای تازه
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 334
  cumulativeCount: 152
---

# ایستگاه ۲۷ — املاهای کم‌کاربرد (اختیاری)

- نوع: `review` · هسته: اختیاری · زمان: ~۷′
- هدف: ぢ/づ، ヂ/ヅ و ヲ را به‌عنوان املا می‌شناسی، نه صدای تازه
- پیش‌نیازها (محافظت‌شده): `stn-kxp-26-final-task`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-21-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-21-scene
kind: scene
id: blk-stn-kxp-21-scene
titleFa: املاهای کم‌کاربرد
bodyFa: 'چند املا در ژاپنیِ امروز کمیاب‌اند اما هنوز در واژه‌های مشخص زنده‌اند: ぢ/づ (که در تلفظ با じ/ず یکی‌اند و انتخابشان تابع املای واژه است) و ヲ (که فقط در متون قدیمی یا تأکیدی دیده می‌شود). این‌ها صدای تازه‌ای ندارند — فقط شکل نوشتاریِ آشناترند.'
```

## بلوک 2 · `blk-stn-kxp-21-prereq` — rule-prereq (اسلاید پیش‌نیاز)
```yaml blk:blk-stn-kxp-21-prereq
kind: rule-prereq
id: blk-stn-kxp-21-prereq
titleFa: سه املا در یک نگاه
items:
  - glyph: ぢ
    readingFa: «جی» — هم‌صدا با じ
    noteFa: در واژه‌هایی مثل ちぢむ (کوچک شدن).
  - glyph: づ
    readingFa: «زُ» — هم‌صدا با ず
    noteFa: در واژه‌هایی مثل つづく (ادامه یافتن).
  - glyph: ヲ
    readingFa: «اُ» — مثل を
    noteFa: امروز تقریباً فقط در متن‌های مؤدبانه/قدیمی یا شعر.
```

## بلوک 3 · `blk-stn-kxp-21-rec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-21-rec
kind: exercise
id: blk-stn-kxp-21-rec
exerciseIds:
  - ex-kxp-21-rec-1
  - ex-kxp-21-rec-2
```

### سؤال `ex-kxp-21-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-21-rec-1
op: keep
id: ex-kxp-21-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-di
assessesConcepts:
  - hira-di
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぢ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: ニャ
  - id: b
    label: «شی»
  - id: c
    label: «جی»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «جی» صدای کانای دیگری است.
  b: «شی» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ぢ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ぢ» با خوانش «جی» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-di`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-21-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-21-rec-2
op: keep
id: ex-kxp-21-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-du
assessesConcepts:
  - hira-du
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: づ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زو»
  - id: b
    label: つ
  - id: c
    label: «تسو»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «زو» صدای کانای دیگری است.
  c: «تسو» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «づ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «づ» با خوانش «زو» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-du`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 4 · `blk-stn-kxp-21-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-21-wrapup
kind: wrap-up
id: blk-stn-kxp-21-wrapup
titleFa: جمع‌بندی املاها
itemsFa:
  - ぢ/づ با じ/ず هم‌صدایند؛ فرقشان املاست، نه آوا — در واژه به یاد بسپار، نه جدا.
  - ヲ خویشاوند قدیمیِ を است؛ در متن امروزین به‌ندرت می‌بینی‌اش.
```


<!-- ==== /SECTION ==== -->

<!-- ==== SECTION: stations/stn-kxp-28-drill.md ==== -->

---
schemaVersion: 1
doc: station
pack: HANASO-CONTENT-PACK/1.0
chapter: kana-expansion-01
unit: section-b-kata-expansion
station:
  slug: stn-kxp-28-drill
  type: deepdive
  order: 28
  core: false
  prerequisites:
    - stn-kxp-26-final-task
  lineRefs: []
  objectiveCode: kana-opt-drill
  teachesConcepts: null
  estMinutes: 10
  estLoad: light
  completion:
    kind: task_completed
  mastery: null
  introducesGlyphs: []
  fsrsItems: []
titleFa: بانک مرور تکمیلی (اختیاری)
objectiveFa: همهٔ نشانه‌های واک‌دار، پ‌دار و فشرده را در یک دریل یکجا تازه می‌کنی
knowledge:
  taughtHere: []
  cumulativeBeforeCount: 334
  cumulativeCount: 152
---

# ایستگاه ۲۸ — بانک مرور تکمیلی (اختیاری)

- نوع: `deepdive` · هسته: اختیاری · زمان: ~۱۰′
- هدف: همهٔ نشانه‌های واک‌دار، پ‌دار و فشرده را در یک دریل یکجا تازه می‌کنی
- پیش‌نیازها (محافظت‌شده): `stn-kxp-26-final-task`
- خطوط مکالمه: 
- در این ایستگاه تدریس می‌شود: —

> بلوک‌ها به همین ترتیب اجرا می‌شوند (ترتیب/نوع بلوک محافظت‌شده). متن‌های فارسیِ داخل بلوک‌ها قابل بازطراحی‌اند.

## بلوک 1 · `blk-stn-kxp-27-scene` — scene (کارت صحنه)
```yaml blk:blk-stn-kxp-27-scene
kind: scene
id: blk-stn-kxp-27-scene
titleFa: بانک مرور تکمیلی
bodyFa: 'یک ایستگاه تمرینی آزاد: هر بار که می‌آیی، نمونه‌ای از بانکِ بسط را می‌بینی — واک‌دار، پ‌دار و فشرده، با هم. لازم نیست یک‌جا همه را جواب بدهی؛ این بانک برای تازه‌کردنِ حافظه است، نه امتحان.'
```

## بلوک 2 · `blk-stn-kxp-27-bank-rec` — exercise (تمرین)
```yaml blk:blk-stn-kxp-27-bank-rec
kind: exercise
id: blk-stn-kxp-27-bank-rec
exerciseIds:
  - ex-kxp-27-rec-1
  - ex-kxp-27-rec-2
  - ex-kxp-27-rec-3
  - ex-kxp-27-rec-4
  - ex-kxp-27-rec-5
  - ex-kxp-27-rec-6
  - ex-kxp-27-rec-7
  - ex-kxp-27-rec-8
  - ex-kxp-27-rec-9
  - ex-kxp-27-rec-10
  - ex-kxp-27-rec-11
  - ex-kxp-27-rec-12
```

### سؤال `ex-kxp-27-rec-1` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-1
op: keep
id: ex-kxp-27-rec-1
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ga
assessesConcepts:
  - hira-ga
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: が
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کا»
  - id: b
    label: «آ»
  - id: c
    label: «گا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کا» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «が» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «が» با خوانش «گا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ga`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-2` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-2
op: keep
id: ex-kxp-27-rec-2
type: kana-recognition
targetSkill: vocab
targetConcept: hira-za
assessesConcepts:
  - hira-za
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ざ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «زا»
  - id: b
    label: «سا»
  - id: c
    label: «آ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «سا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ざ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ざ» با خوانش «زا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-za`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-3` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-3
op: keep
id: ex-kxp-27-rec-3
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
    label: «تا»
  - id: b
    label: «دا»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «تا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «だ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «だ» با خوانش «دا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-da`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-4` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-4
op: keep
id: ex-kxp-27-rec-4
type: kana-recognition
targetSkill: vocab
targetConcept: hira-ba
assessesConcepts:
  - hira-ba
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ば
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ها»
  - id: b
    label: «آ»
  - id: c
    label: «با»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ها» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ば» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ば» با خوانش «با» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-ba`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-5` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-5
op: keep
id: ex-kxp-27-rec-5
type: kana-recognition
targetSkill: vocab
targetConcept: hira-pa
assessesConcepts:
  - hira-pa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ぱ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «پا»
  - id: b
    label: «ها»
  - id: c
    label: «آ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «ها» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ぱ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ぱ» با خوانش «پا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-pa`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-6` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-6
op: keep
id: ex-kxp-27-rec-6
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ga
assessesConcepts:
  - kata-ga
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ガ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کا»
  - id: b
    label: «گا»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کا» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ガ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ガ» با خوانش «گا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-ga`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-7` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-7
op: keep
id: ex-kxp-27-rec-7
type: kana-recognition
targetSkill: vocab
targetConcept: kata-za
assessesConcepts:
  - kata-za
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ザ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «سا»
  - id: b
    label: «آ»
  - id: c
    label: «زا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «سا» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ザ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ザ» با خوانش «زا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-za`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-8` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-8
op: keep
id: ex-kxp-27-rec-8
type: kana-recognition
targetSkill: vocab
targetConcept: kata-ba
assessesConcepts:
  - kata-ba
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: バ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «با»
  - id: b
    label: «ها»
  - id: c
    label: «آ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «ها» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «バ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «バ» با خوانش «با» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-ba`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-9` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-9
op: keep
id: ex-kxp-27-rec-9
type: kana-recognition
targetSkill: vocab
targetConcept: kata-pa
assessesConcepts:
  - kata-pa
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: パ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «ها»
  - id: b
    label: «پا»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «ها» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «パ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «パ» با خوانش «پا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-pa`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-10` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-10
op: keep
id: ex-kxp-27-rec-10
type: kana-recognition
targetSkill: vocab
targetConcept: hira-kya
assessesConcepts:
  - hira-kya
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: きゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «کی»
  - id: b
    label: «آ»
  - id: c
    label: «کیا»
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «کی» صدای کانای دیگری است.
  b: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «きゃ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «きゃ» با خوانش «کیا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-kya`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-11` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-11
op: keep
id: ex-kxp-27-rec-11
type: kana-recognition
targetSkill: vocab
targetConcept: hira-sha
assessesConcepts:
  - hira-sha
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: しゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «شا»
  - id: b
    label: «شی»
  - id: c
    label: «آ»
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «شی» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «しゃ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «しゃ» با خوانش «شا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-sha`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

### سؤال `ex-kxp-27-rec-12` — kana-recognition (تشخیص کانا (گلیف → صدا)) · d۱ · practice
```yaml ex:ex-kxp-27-rec-12
op: keep
id: ex-kxp-27-rec-12
type: kana-recognition
targetSkill: vocab
targetConcept: hira-cha
assessesConcepts:
  - hira-cha
lineRef: null
difficulty: 1
promptFa: این نشانهٔ ژاپنی چه صدایی دارد؟
promptJa: ちゃ
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: «چی»
  - id: b
    label: «چا»
  - id: c
    label: «آ»
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «چی» صدای کانای دیگری است.
  c: «آ» صدای کانای دیگری است.
production: null
feedback:
  f1Fa: به شکل دقت کن — این «ちゃ» است.
  f2HintFa: به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.
  f3ExplainFa: کانای «ちゃ» با خوانش «چا» خوانده می‌شود.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-cha`
- صوت: —
- Hint (F2): به شکل این نشانه نگاه کن و خوانشی را برگزین که با یادسپارِ همین نشانه می‌خواند.

## بلوک 3 · `blk-stn-kxp-27-bank-lis` — exercise (تمرین)
```yaml blk:blk-stn-kxp-27-bank-lis
kind: exercise
id: blk-stn-kxp-27-bank-lis
exerciseIds:
  - ex-kxp-27-lis-1
  - ex-kxp-27-lis-2
  - ex-kxp-27-lis-3
  - ex-kxp-27-lis-4
  - ex-kxp-27-lis-5
  - ex-kxp-27-lis-6
```

### سؤال `ex-kxp-27-lis-1` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-27-lis-1
op: keep
id: ex-kxp-27-lis-1
type: kana-listening
targetSkill: vocab
targetConcept: hira-nya
assessesConcepts:
  - hira-nya
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: hira-ni
  - id: b
    label: にゃ
  - id: c
    label: hira-a
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «hira-ni» صدای کانای دیگری است — شنیده‌شده «نیا» بود.
  c: «hira-a» صدای کانای دیگری است — شنیده‌شده «نیا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «نیا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نیا» را جست‌وجو کن.
  f3ExplainFa: «にゃ» با خوانش «نیا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-nya`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «نیا» را جست‌وجو کن.

### سؤال `ex-kxp-27-lis-2` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-27-lis-2
op: keep
id: ex-kxp-27-lis-2
type: kana-listening
targetSkill: vocab
targetConcept: hira-hya
assessesConcepts:
  - hira-hya
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: hira-hi
  - id: b
    label: hira-a
  - id: c
    label: ひゃ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «hira-hi» صدای کانای دیگری است — شنیده‌شده «هیا» بود.
  b: «hira-a» صدای کانای دیگری است — شنیده‌شده «هیا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «هیا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هیا» را جست‌وجو کن.
  f3ExplainFa: «ひゃ» با خوانش «هیا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-hya`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «هیا» را جست‌وجو کن.

### سؤال `ex-kxp-27-lis-3` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-27-lis-3
op: keep
id: ex-kxp-27-lis-3
type: kana-listening
targetSkill: vocab
targetConcept: hira-mya
assessesConcepts:
  - hira-mya
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: みゃ
  - id: b
    label: hira-mi
  - id: c
    label: hira-a
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «hira-mi» صدای کانای دیگری است — شنیده‌شده «میا» بود.
  c: «hira-a» صدای کانای دیگری است — شنیده‌شده «میا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «میا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «میا» را جست‌وجو کن.
  f3ExplainFa: «みゃ» با خوانش «میا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-mya`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «میا» را جست‌وجو کن.

### سؤال `ex-kxp-27-lis-4` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-27-lis-4
op: keep
id: ex-kxp-27-lis-4
type: kana-listening
targetSkill: vocab
targetConcept: hira-rya
assessesConcepts:
  - hira-rya
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: hira-ri
  - id: b
    label: りゃ
  - id: c
    label: hira-a
correctOptionId: b
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «hira-ri» صدای کانای دیگری است — شنیده‌شده «ریا» بود.
  c: «hira-a» صدای کانای دیگری است — شنیده‌شده «ریا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «ریا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ریا» را جست‌وجو کن.
  f3ExplainFa: «りゃ» با خوانش «ریا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `hira-rya`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «ریا» را جست‌وجو کن.

### سؤال `ex-kxp-27-lis-5` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-27-lis-5
op: keep
id: ex-kxp-27-lis-5
type: kana-listening
targetSkill: vocab
targetConcept: kata-kya
assessesConcepts:
  - kata-kya
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: kata-a
  - id: b
    label: kata-i
  - id: c
    label: キャ
correctOptionId: c
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  a: «kata-a» صدای کانای دیگری است — شنیده‌شده «کیا» بود.
  b: «kata-i» صدای کانای دیگری است — شنیده‌شده «کیا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «کیا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کیا» را جست‌وجو کن.
  f3ExplainFa: «キャ» با خوانش «کیا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-kya`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «کیا» را جست‌وجو کن.

### سؤال `ex-kxp-27-lis-6` — kana-listening (شنیدن صدا → انتخاب گلیف) · d۲ · practice
```yaml ex:ex-kxp-27-lis-6
op: keep
id: ex-kxp-27-lis-6
type: kana-listening
targetSkill: vocab
targetConcept: kata-sha
assessesConcepts:
  - kata-sha
lineRef: null
difficulty: 2
promptFa: به صدای پخش‌شده گوش بده و نشانه‌ای را انتخاب کن که همان آوا را نشان می‌دهد.
promptJa: null
promptJaReading: null
audio: null
audioLineRef: null
options:
  - id: a
    label: シャ
  - id: b
    label: kata-a
  - id: c
    label: kata-i
correctOptionId: a
clozeTokens: null
chunks: null
correctOrder: null
chips: null
acceptedChipOrder: null
distractorRationaleFa:
  b: «kata-a» صدای کانای دیگری است — شنیده‌شده «شا» بود.
  c: «kata-i» صدای کانای دیگری است — شنیده‌شده «شا» بود.
production: null
feedback:
  f1Fa: صدای شنیده‌شده «شا» بود — دوباره پخش کن و به آوا دقت کن.
  f2HintFa: صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شا» را جست‌وجو کن.
  f3ExplainFa: «シャ» با خوانش «شا» خوانده می‌شود — پخشش کن و شکلش را به خاطر بسپار.
assessmentRole: practice
referenceBlockId: null
```
- هدف: `kata-sha`
- صوت: —
- Hint (F2): صدا را دوباره پخش کن و خوانش هر گزینه را با آن مقایسه کن — «شا» را جست‌وجو کن.

## بلوک 4 · `blk-stn-kxp-27-wrapup` — wrap-up (جمع‌بندی)
```yaml blk:blk-stn-kxp-27-wrapup
kind: wrap-up
id: blk-stn-kxp-27-wrapup
titleFa: جمع‌بندی دریل
itemsFa:
  - 'نظام کامل کانا حالا مالِ توست: ۴۶+۴۶ پایه، ۲۵ واک‌دار/پ‌دار در هر خط و بسته‌های فشردهٔ یُوئون.'
  - چند وقت یک‌بار به این بانک سر بزن — خواندن تازه، بهترین مرور است.
```


<!-- ==== /SECTION ==== -->
