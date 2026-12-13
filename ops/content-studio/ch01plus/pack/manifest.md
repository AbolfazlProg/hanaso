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
