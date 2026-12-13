# REVISIONS — FINAL-TEACHING · بازنگری نهایی متن‌های آموزشی فصل اول پلاس

**فصل / Chapter:** `kana-expansion-01` (فصل ۰۱+ — بسطِ نوشتار: داکوتن، هان‌داکوتن و یُوئون)
**تاریخ / Date:** 2026-12-14 · **مأموریت / Mission:** «فصل اول پلاس» — FINAL-TEACHING
**فایل‌های اصلاح‌شده / Fixed files:** `apps/web/src/modules/curriculum/content/chapter-kana-expansion.stations.ts` (۲۰ مورد) · `chapter-kana-expansion.exercises.ts` (۴ مورد) — مجموعاً **۲۴ اصلاحِ مستند**.

This changelog lists all 24 documented teaching-text corrections applied to the chapter's Persian teaching copy. Nothing structural changed: ids, Knowledge-Registry refs, prerequisites, station order, blocks and the mastery bank are untouched — only the *teaching text* (Persian prose, readings, rationales, feedback) was corrected. The pack was re-extracted and re-generated through the official Content Studio pipeline (validate → apply → re-extract → re-generate) and the keep-only round-trip is byte-identical; digests re-bound to the fixed source (see the Source Binding in `HANASO-CHAPTER-01-PLUS-CONTENT-PACK-FINAL-TEACHING.md`).

---

## جدول ۱ — اصلاحات `stations.ts` (۲۰ مورد) · Table 1 — stations.ts fixes

| # | شناسهٔ بلوک/موقعیت | متن نادرست (قبل) | متن اصلاح‌شده (بعد) | دلیل (یک‌خطی) |
|---|---|---|---|---|
| ۱ | `blk-stn-kxp-02-dakuten-rule-step-kazoku` · `ask.revealFa` | پس **かぞکُ** «کازوکُ» خوانده می‌شود | پس **かぞく** «کازوکُ» خوانده می‌شود | حرف فارسی «ک» داخل واژهٔ ژاپنی آمده بود — واژهٔ واقعی かぞく است |
| ۲ | `stn-kxp-14-kata-ga` · `objectiveFa` | پنج کانای واک‌دار ガ **ぎ** グ ゲ ゴ | پنج کانای واک‌دار ガ **ギ** グ ゲ ゴ | ぎ هیراگاناست؛ این ایستگاه کاتاکانا است (گیف ギ) |
| ۳ | `blk-stn-kxp-14-kata-ga-wrapup` · `itemsFa[1]` | **چهار کارتِ** ギ・グ・ゲ・ゴ | **پنج کارتِ** ガ・ギ・グ・ゲ・ゴ | شمارش واقعی ۵ کارت است — کارت ガ جا افتاده بود |
| ۴ | `blk-stn-kxp-14-kata-ga-wrapup` · `itemsFa[2]` | グラス (لیوان)،ゴルف (گلف) و تازه: **グループ (گروه)** | グラス (لیوان)، **ゲーム (بازی)** و ゴルف (گلف) | グループ در ایستگاه نبود؛ واژهٔ واقعی همین‌جا ゲーム بود |
| ۵ | `blk-stn-kxp-07-hira-pa-wrapup` · `itemsFa[2]` | ぱん (نان)،ぱんだ (پاندا) و تازه: **てんぽう (آب‌وهوا)** | ぱん (نان)، ぱんだ (پاندا) و تازه: **しんぽ (پیشرفت)** | واژهٔ てんぽう معتبر نیست؛ واژهٔ درستِ ردیف ぱ همان しんぽ است |
| ۶ | `blk-stn-kxp-16-kata-da-apply` · `ex-stn-kana-kd3-apply-0.whyFa` | **ده‌یِ واک‌دار + کششِ ー.** | **دویِ واک‌دار: ト+゛ = ド — بدون کشش.** | ドア کششِ ー ندارد — ادعای کشش حذف شد |
| ۷ | `blk-stn-kxp-22-yoon-hya-apply` · `ex-stn-kana-ky4-apply-0.whyFa` | ミュ فشرده + **دو سوکوئون** | ミュ فشرده + **یک سوکوئون و کششِ ー** | ミュージック یک ッ دارد + کششِ ー — «دو سوکوئون» غلط بود |
| ۸ | `blk-stn-kxp-22-yoon-hya-wrapup` · `itemsFa[0]` | نیو و هیا/هیو/هیُ — **بستهٔ پنجم** | نیو و هیا/هیو/هیُ — **بستهٔ چهارم** | این ایستگاه بستهٔ چهارمِ یُوئون کاتاکاناست، نه پنجم |
| ۹ | `blk-stn-kana-kf-step-ti` · `ask.options[b].label` | هیچ — همان **テと テسوتو** | هیچ — همان **テ (مثل テスト)** | عبارت «テと テسوتو» نامفهوم بود — مقصود テ در テスト است |
| ۱۰ | `blk-stn-kana-kf-prereq` · `items[0].readingFa` (ァ) | **آی کوچک** | **آ کوچک** | ァ یعنی a کوچک («آ»)، نه «آی» |
| ۱۱ | `blk-stn-kxp-07-hira-pa-h15-wrapup` · `itemsFa[2]` | حالا هر **۴۶ نشانهٔ پایهٔ هیراگانا + ん** را بلدی | حالا هر **۴۶ نشانهٔ پایهٔ هیراگانا** را بلدی | ん خود جزو ۴۶ نشانهٔ پایه است — «+ ん» دوباره‌شمار بود |
| ۱۲ | `stn-kxp-20-yoon-shu-cho` · `objectiveFa` | … و از **キ/シ** تفکیک می‌کنی | … و **جفت بزرگ/کوچک シユ/シュ** را از هم تفکیک می‌کنی | キ در این ایستگاه نیست؛ تفکیکِ واقعیِ همین‌جا シユ/シュ است |
| ۱۳ | `blk-stn-kxp-25-reading-scene` · `bodyFa` | همان کاری که **هر روزِ ژاپنِ زندگی می‌کند** | همان کاری که **هر روز در ژاپن انجام می‌شود** | جملهٔ شکسته/غیردستوری — بازنویسی روان |
| ۱۴ | `blk-stn-kxp-08-scene` · `bodyFa` | ظریف‌ترین نقطهٔ **خط خواندن** فارسی‌زبان‌هاست | ظریف‌ترین نقطهٔ **خطایِ خواندن برای** فارسی‌زبان‌هاست | «خط» به‌تنهایی معنی نمی‌دهد — «خطایِ خواندن» درست است |
| ۱۵ | `blk-stn-kxp-10-yoon-tn-apply` · `ex-stn-kana-hy2-apply-0.whyFa` | ちょ فشرده + سوکوئون: **دو ضربهٔ «چُ»** | ちょ فشرده + سوکوئون: **صدای «ت» دوچندان می‌شود** | سوکوئون همخوان پایانی را دوچندان می‌کند، نه «دو ضربهٔ چُ» |
| ۱۶ | `blk-stn-kxp-10-yoon-tn-wrapup` · `itemsFa[2]` | واژه‌ی ちょっと را خواندی — ちょ فشرده + سوکوئون: **دو ضربهٔ «چُ»** | واژه‌ی ちょっと را خواندی — ちょ فشرده + سوکوئون: **صدای «ت» دوچندان می‌شود** | همان اصلاحِ ۱۵ — این‌بار در متن جمع‌بندی |
| ۱۷ | `blk-stn-kxp-14-kata-ga-apply` · `ex-stn-kana-kd1-apply-1.pronFa` | همان لرزش گلوست که در «گا» **تکیه داشتی** | همان لرزش گلوست که در «گا» **حس کردی** | «تکیه داشتی» در فارسی نامفهوم است — «حس کردی» طبیعی |
| ۱۸ | `blk-stn-kana-kf-rule-foreign` · `structureTable.rows[2]` (ヴァ) | ヴァ = **«وا»** | ヴァ = **«وَ»** | خوانشِ ヴァ «وَ» است (vu+a فشرده)، نه «وا» |
| ۱۹ | `blk-stn-kxp-19-yoon-kya-sha-wrapup` · `itemsFa[0]` و `itemsFa[2]` | キャンプ**،**シャツ / (کمپ)**،**シャワー | キャンプ**، **シャツ / (کمپ)**، **シャワー | فاصلهٔ جاافتاده پس از ویرگول فارسی در نثر |
| ۲۰ | نشانه‌گذاری در چند بلوک: `blk-stn-kxp-06-hira-ba-step-dakuten-ha`، `blk-stn-kxp-16-kata-da-wrapup`، `blk-stn-kxp-19-board2`، `stn-kxp-27-rare.objectiveFa`، `blk-stn-kxp-09-yoon-ks-step-kyou` و… | ویرگول ژاپنی **、** در نثر فارسی (゛**、** ゜ · ぢ/づ**、** ヂ/ヅ · ダ**、** デ、 ド …) و پرانتز ناهمسان **（**…） | ویرگول فارسی **،** (゛**،** ゜ · ぢ/づ**،** ヂ/ヅ · ダ**،** デ، ド…) و پرانتز همسان **(**…*)* | در نثر فارسی، ویرگول فارسی و پرانتز نیم‌عرض — یکدست‌سازی نشانه‌گذاری |

## جدول ۲ — اصلاحات `exercises.ts` (۴ مورد) · Table 2 — exercises.ts fixes

| # | شناسهٔ تمرین | متن نادرست (قبل) | متن اصلاح‌شده (بعد) | دلیل (یک‌خطی) |
|---|---|---|---|---|
| ۲۱ | `ex-kxp-hd2-lis-1` · `distractorRationaleFa.c` | ضربه‌های پایانی را عوض کرده — واژهٔ شنیده‌شده **かぞکُ** بود | ضربه‌های پایانی را عوض کرده — واژهٔ شنیده‌شده **かぞく** بود | حرف فارسی «ک» داخل واژهٔ ژاپنی آمده بود |
| ۲۲ | `ex-kxp-hp1-dec-2` (کل واژه + گزینه‌ها + بازخوردها) | **てんぽう «تِن‌پوو» (آب‌وهوا)** — گزینه‌های «تِن‌پوو/تِن‌هوو/تِن‌بوو» و بازخورد «て・ん・ぽ・う — چهار ضربه» | **しんぽ «شین‌پو» (پیشرفت)** — گزینه‌های «شین‌پو/شین‌هو/شین‌بو» و بازخورد «し・ん・ぽ — سه ضربه» | واژهٔ てんぽう معتبر نیست؛ کل تمرین به しんぽ با گزینه‌ها و بازخوردهای سازگار بازبسته شد |
| ۲۳ | `ex-kxp-kd1-dec-2` · `distractorRationaleFa.c` و `feedback.f1Fa` | c: «**ー کشش را حذف نکن — واژه چهار ضربه دارد، نه سه**» / f1: «واکهٔ کوتاه **پس از す**» | c: «**پایان واژه 「ス」 «سُ» است — «گوروپو» نیست؛ «گوراسُ»**» / f1: «واکهٔ کوتاهِ **پایانی (سُ)**» | グラス نه کشش دارد نه چهار ضربه — دلیل درستِ گزینهٔ c همان پایانِ «سُ» است |
| ۲۴ | `ex-kxp-ky1-dec-1` · `distractorRationaleFa.c` | «**「プ」 با ゛ واک‌دار نیست — ル و ー هم در واژه نیست؛ «پُ» کوتاه است**» | «**پایان واژه プ «پُ» است، نه «هُ» — ル و ー هم در واژه نیست**» | دلیلِ گزینهٔ c مبهم بود؛ تفکیکِ واقعی پُ/هُ در پایان واژه است |

---

## صحت‌سنجی و صحت‌بست‌ها · Verification & bindings

- **خط تولید رسمی / official pipeline:** `extract-chapter.ts --chapter kana-expansion-01` → `generate-pack.ts --chapter kana-expansion-01` → `validate-pack.ts` → IMPORT-READY (۰ خطا، ۰ هشدار، `payloadEqual: true`).
- **هضم‌های نو / re-bound digests:** sourceDigest `8aac91c1a5d3e87083850b7b5263352cb61141e670e9bf51f85222f2bc09eb37` · registryDigest `dc0b2658` · payloadDigest `ab0d09ad6383fbbfc067bd308e847dbeb9438d46b11f5a1296df3f207ec6c96b` (git `73d57ab0b16f`).
- **تغییرنیافته‌ها / untouched:** شناسه‌های سیستمی، روابط Knowledge Registry، پیش‌نیازها، ترتیب ایستگاه‌ها، ترتیب/نوع بلوک‌ها، بانک تسلط و fsrsItems.
- **پس از اصلاحات، هیچ ویرگول ژاپنی (、) یا پرانتز تمام‌عرض (（）) در متن‌های فارسیِ این دو فایل نمانده است.**
