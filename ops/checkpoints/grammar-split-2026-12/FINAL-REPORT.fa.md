# گزارش نهایی — تفکیک کارت تجمیعی ですか/ですね در Production (2026-12-18)

## خلاصهٔ اجرایی

کارت گرامر تجمیعی `ですか / ですね` **واقعاً در پروداکشن اصلاح شد**. فصل `first-meeting-01` تا امروز یک خوشهٔ ادغام‌شدهٔ `gr-desu-qa` با الگوی «ですか / ですね» داشت — دو هدف گرامری مستقل که **یک کارت مرور** مشترک داشتند. انتشار `1.1.0-hanaso41-r01` (کامیت `28e42038a7cc…`) این خوشه را به دو کارت مستقل با شناسه و FSRS جدا تقسیم کرد:

- `gr-desu-qa` — الگوی `AはBですか` — ایستگاه تدریس `stn-fm01-05-grammar-qa` (خط ۷ مکالمه)
- `gr-desune` — الگوی `Aですね` — ایستگاه تدریس `stn-fm01-desune` (خط ۵ مکالمه)

هر کدام پروندهٔ کامل سه‌وجه (یادآوری الگو / ترجمهٔ جمله / جای خالی) و کارت موتور مستقل خودش را دارد؛ کارت ادغامی به‌کلی حذف شد.

## مسیر انتشار (No-SSH، کاملاً استاندارد)

1. **Sandbox**: تفکیک محتوا + تست‌ها — ۱۶۸۸/۱۶۸۸ تست واحد سبز (۱۵۲ فایل)، typecheck/eslint/prettier سبز، build سبز، بستهٔ Content Studio با خط لولهٔ رسمی بازتولید شد (`IMPORT-READY`, `payloadEqual=true`).
2. **GitHub**: شاخهٔ `fix/grammar-split-desuka-desune` → PR #300 → CI سبز روی شاخه و main → squash-merge → کامیت `28e42038`.
3. **GitHub Actions → GHCR**: dispatch استاندارد `production-deploy.yml` (نسخهٔ `1.1.0-hanaso41-r01`، ‏`apply_sql=0020_grammar_split_reset.sql`) → ایمیج با تگ SHA کامل + دایجست `sha256:1ad5bf97…` در GHCR + اسموک `HEALTH OK` روی ایمیج کشیده‌شده → Release manifest عمومی.
4. **VPS (بدون SSH)**: اجرای `apply-release.sh` از worktreeٔ کامیت پین‌شده روی ترمینال مدیریتی (ops.hanaso.ir) — بکاپ .env + pg_dump تأییدشده، دروازهٔ دایجست، migrate، اجرای `ops/sql/0020` با ON_ERROR_STOP، تعویض مرحله‌ای web+worker، گیت tier-1 (کامیت دقیقاً برابر هدف) و tier-2a سبز؛ ایمیج قبلی برای rollback نگه داشته شد. خروجی: `APPLIED 1.1.0-hanaso41-r01 @ 28e42038`.
5. **Verdict عمومی**: `production-verify.yml` → **PUBLIC DOWN طبقه‌بندی‌شده** — خط مقدم مشترک (87.107.129.210 / learn.kotodama.ir) همچنان حادثهٔ مستقل است (مانند h38/h39/h40) و قضاوت‌کنندهٔ دیپلوی نیست. دامنهٔ زندهٔ پروداکشن `hanaso.ir` سالم و کاملاً راستی‌آزمایی شد.

## دیتابیس (ops/sql/0020 — در مسیر استاندارد deploy)

```
grammar-split 0020 BEFORE: engine_cards=2, legacy_cards=6, pinned_sessions=4
grammar-split 0020 AFTER:  engine_cards=0, legacy_cards=0, pinned_sessions=0
```
سپس با تکمیل واقعی ایستگاه‌ها از مسیر API:
```
gr-desu-qa  → enrolled@stn-fm01-05-grammar-qa
gr-desune   → enrolled@stn-fm01-desune
```
چهار خوشهٔ دیگر دست‌نخورده ماندند؛ revlogها (هر دو موتور) به‌عنوان تاریخچهٔ append-only حفظ شدند؛ rollback در `ops/sql/0020_grammar_split_reset_rollback.sql`. یک حساب قدیمی توسعه (از صبح امروز) هم بعد از انتشار، **هر دو کارت مستقل** را از مسیر backfill خودکار گرفت — بدون هیچ ساخت کارت دستی.

## API واقعی (hanaso.ir)

- ثبت حساب `qa41r1797602828` از `POST /api/auth/register`؛ پیمایش ۳۰ ایستگاه FM01 از `POST /api/curriculum/station` (grade/complete واقعی)؛ backfill: `grammarAlready: 6` (پیش از تفکیک: ۵).
- `GET /review/grammar` (سرور-رندر): هر دو الگوی `AはBですか` و `Aですね` حاضر؛ `data-all-queue-length="6"`؛ هیچ الگوی ادغامی «ですか / ですね» وجود ندارد.
- `POST /api/review/grammar`: `gr-desu-qa` → applied؛ بازپخش همان clientReviewId → duplicate؛ `gr-desune` → applied؛ شناسهٔ ناشناخته → unknown_grammar. (یک FSRS واحد برای هر گرامر؛ idempotent.)

## مرورگر واقعی (سه دور روی سایت زنده، موبایل 390×844)

| دور | کارت ですか (`AはBですか`) | کارت ですね (`Aですね`) |
| --- | --- | --- |
| ۱ | وجه A — یادآوری الگو | وجه A — یادآوری الگو |
| ۲ (پس از گام یادگیری FSRS) | وجه B — «آیا کیم-سان چینی است؟» | وجه B — «پس سورا-سان هستید، درست است؟» |
| ۳ | وجه C — `ソラさんは ちゅうごくじんです＿＿＿。` → پاسخ か | وجه C — `ソラさんです＿＿＿。` → پاسخ ね |

خلاصهٔ دورها: **۱۶/۱۶ + ۱۰/۱۰ PASS** (دور ۲ هر ۶ کارت را با وجه ترجمه سرو کرد — شامل هر دو کارت تفکیکی)؛ در هیچ دوری کارت ادغامی دیده نشد. اسکرین‌شات‌ها: `evidence/r1..r3-*.png` + درِ «مرور گرامر» هاب.

## شواهد کلیدی

| شاهد | مکان |
| --- | --- |
| سلامت پروداکشن | https://hanaso.ir/api/health → `1.1.0-hanaso41-r01 @ 28e42038…` |
| Release + manifest | https://github.com/AbolfazlProg/hanaso/releases/tag/v1.1.0-hanaso41-r01 |
| CI / deploy / verify | runs 50308259624 · 50309750099 · 50320962125 (PUBLIC DOWN طبقه‌بندی‌شده — حادثهٔ مستقل خط مقدم) |
| لاگ کامل apply | VPS: /tmp/hanaso-apply-h41-r01.log |
| لاگ QA + اسکرین‌شات‌ها | `evidence/qa41-log.md` + `evidence/*.png` |
| قرارداد کامل | `CURRENT_STATE.md` + PR #300 |

## یادداشت‌های صادقانه

- دو ایستگاه integrate معیارهایشان کامل نشد (۲۸/۳۰) — غیرمسدودکننده؛ هر دو ایستگاه گرامری هدف کامل شدند.
- دور ۳ با یک nudge کنترل‌شدهٔ دادهٔ آزمایشی ممکن شد (due کارت‌های QA همان لحظه شد)؛ فقط روی حساب `qa41r…` — شرح کامل در `evidence/qa41-log.md` §5.
- درفت `n5-lesson-01` (منتشرنشده) دست نخورد؛ R17 قرارداد پروندهٔ سه‌وجه را روی همهٔ فصل‌های آینده اجرا می‌کند.
