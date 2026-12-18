# گزارش نهایی — بازسازی کامل دو فصل کانا (kana-foundation-01 + kana-expansion-01)

مأموریت: بازسازی سرتاسری هر دو فصل کانا + استقرار تولید با خط‌لوله بدون SSH
تاریخ: ۲۰۲۶-۱۲-۱۳ · وضعیت: **اجرا شده روی Production** (شواهد پایین)

---

## ۱. خروجی نهایی روی Production

| مورد | مقدار |
| --- | --- |
| نسخه | `1.1.0-hanaso34-r01` |
| کامیت | `0d771dc69fb7918b5bc098b913fc1c34b4e110d6` (merge محتوای PR #286 روی main) |
| Image | `ghcr.io/abolfazlprog/hanaso:0d771dc69fb7918b5bc098b913fc1c34b4e110d6` |
| Digest (تأییدشده) | `sha256:d46fb5fbbf92c8398af76e9589eafcb0454508312b82a0474692772af204ab8c` |
| GitHub Release | `v1.1.0-hanaso34-r01` + manifest.json (دریافت ناشناس HTTPS) |
| CI روی کامیت هدف | سبز — run `49096506275` (build/deploy) + سبز روی main (`1d9db85`, `54708b7`, `ba953d2`) |
| گیت سلامت tier-1 | `ok:true` + کامیت/نسخه دقیقاً برابر هدف (لاگ apply) |
| گیت tier-2a (SNI لوکال) | سبز — nginx محلی همان vhost سرو می‌دهد |
| رأی مسیر عمومی | **DOWN** — سرور جلویی `87.107.129.210` مستقلاً از دسترس خارج است؛ ادعای موفقیت Public QA **زده نمی‌شود** (دستور مالک). VPS اپ (`45.135.242.140`) کاملاً سالم است |

## ۲. محتوای مستقرشده (ساختار فصل‌ها)

| فصل | استیشن | تمرین | دقایق | قاعدهٔ نوشتاری |
| --- | --- | --- | --- | --- |
| kana-foundation-01 | **۳۲** (۳۰ اصلی + ۲ اختیاری) | بانک **۵۶۷** تمرین | ۳۴۸ | فقط پایه‌ها + ん + سُکُؤن っ + Chōonpu ー |
| kana-expansion-01 | **۲۸** (۲۶ اصلی + ۲ اختیاری) | بانک **۲۵۴** تمرین | ۲۷۸ | داکوتن/هان‌داکوتن + یُوئون + قواعد واژه‌های خارجی کوچک |
| first-meeting-01 (کنترل) | ۳۰ | بدون تغییر | — | دست‌نخورده (کنترل سلامت مهاجرت) |

- قرارداد مرزی: فصل پایه **هیچ** شکل مشتق ندارد؛ ترتیب آموزش: پایه → داکوتن/هان‌داکوتن → یُوئون → سُکُؤن → ん → کشیده.
- رجیستری دانش (Knowledge Registry): ۱۲/۱۲ اعتبارسنج گرین؛ اعتبارسنجی محتوا (validateChapter + دیالوگ واقعی): **۰ تخلف**.
- QA محتوایی CP-5 روی build واقعی (هر دو حالت عادی/UNLOCK): فصل پایه کامل ۳۲ استیشن، kxp پشت دیوار پیش‌نیاز در حالت عادی و باز در UNLOCK، همهٔ صفحات استیشن رندر، صداها سرو می‌شوند.
- در حال حاضر `UNLOCK_ALL_MODE=1` روی production فعال است (دستور قبلی مالک — انتشار باز #282)؛ دیوار پیش‌نیاز خودش در QA حالت عادی ثابت شده است.

## ۳. داده‌های دانش‌آموز (ریست 0019)

- اجرای `ops/sql/0019_kana_rebuild_progress_reset.sql` روی production با `ON_ERROR_STOP=1` — قبل از پرچم‌گذاری عمومی داده‌ای وجود نداشت؛ اجرا صرفاً تور ایمنی بود.
- پاک‌شدن‌ها: 52 station_progress کانا، 264 kana_srs_cards، 150 learning_objects، 58 درس کهنهٔ دو یونیت، صف‌های FSRS/vocab مرتبط، review_all کانا.
- کنترل‌ها دست‌نخورده: fm01 (30 استیشن + 43 درس یونیت) و واژگان غیرکانا.
- بکاپ‌ها: snapshot `.env` در `update-history/20261213-103734.env` + `pg_dump -Fc` تأییدشده `hanaso-2026-12-13-10-37-38.dump` (322,810 بایت، در Volume `hanaso-backups`) + جدول‌های حسابرسی idempotent در خود SQL.
- Rollback موجود: `ops/sql/0019_..._rollback.sql` + image قبلی `25a2373` روی VPS نگه داشته شده.

## ۴. خط‌لوله استقرار جدید (بدون SSH — طبق دستور مالک ۲۰۲۶-۱۲-۱۳)

1. `production-deploy.yml` (بازنویسی‌شده): همهٔ build/test/smoke روی GitHub Actions → push به GHCR با tag تغییرناکپذیرِ SHA کامل → ثبت sha256 digest → smoke-boot همان image → انتشار `manifest.json` در GitHub Release عمومی. رانر **هرگز** به VPS وصل نمی‌شود.
2. `production-verify.yml` (جدید): رأی مسیر عمومی، جدا از deploy تا خرابی خط جلویی هرگز «خرابی deploy» گزارش نشود.
3. `infra/deploy/apply-release.sh` (جدید، نسخه‌دار در git): اجرای مالک از ترمینال مدیریتی (ttyd) — وریفای manifest (کامیت + نسخه + digest)، هم‌راستا کردن clone منبع به SHA پین‌شده، بکاپ `.env` + دیتابیس، `docker pull` با گیت digest، migrate با image جدید، اعمال ops/sql از کامیت پین‌شده، تعویض مرحله‌ای، گیت‌های tier-1 (رول‌بک خودکار) و tier-2a، پروب عمومی طبقه‌بندی‌شده. بدون `curl|bash` — همه‌چیز از کامیت git.
4. PRها: #287 (خط‌لوله، 1d9db85)، #288 (رفع مرجع applier، 54708b7)، #289 (رفع curl -L، ba953d2)، + این CP-7. CI همه سبز.

### حادثهٔ آموزش‌دهنده (CP-7)

اجری اول: چون `.env` هنوز به image قدیمی اشاره داشت، `migrate` با seed قدیمی اجرا شد؛ 0019 همان‌ها را درست «کهنه» تشخیص داد و پاک کرد → دو فصل کانا موقتاً بدون ردیف درس. بازیابی: اجرای دوبارهٔ همان migrate یک‌باره با tag جدید (idempotent)؛ ریشه‌یابی و رفع دائمی در apply-release.sh (تغییر tag قبل از migrate + بازگردانی env در صورت شکست migrate).

## ۵. QA تولید (پس از استقرار — از مسیر ingress لوکال با SNI واقعی)

- سلامت: `1.1.0-hanaso34-r01 @ 0d771dc69` ✓
- ثبت‌نام کاربر QA ✓ · `/learn` هر دو فصل را ارجاع می‌دهد ✓
- Journey فصل پایه: ۳۲ گره (۳۰ اصلی؛ orientation → … → 32-drill) ✓
- Journey بسط: ۲۸ گره (۲۶ اصلی؛ readiness → … → 28-drill) ✓
- رندر صفحات استیشن (orientation / long-vowel / kxp-readiness) با محتوای واقعی ✓
- صدا: manifest hostwords = ۴۲۸ مدخل، بایت‌های opus منطبق بر manifest؛ صدای کانا (`kn-hira-a.opus`) سرو می‌شود ✓
- مسیر نوشتاری کامل: complete مشاهده‌ای استیشن orientation → grade تمرین واقعی (`ex-kana-h1-rec-hira-a`، پاسخ درست + بازخورد فارسی + صدا) → complete با taskCompleted → journey دو استیشن تکمیل‌شده (۲/۳۰) و گره بعدی `stn-kana-03-hira-ka` ✓
- گاردهای ضدتقلب: complete بدون پاسخ و بدون تکلیف به‌درستی رد می‌شود ✓
- کاربران آزمونی: `kanaqa1797158666`, `kanaqa1797158927`, `kanaqa1797159052` (حساب‌های QA؛ می‌توانید حذفشان کنید).

## ۶. وضعیت سرور جلویی (مستقل از دپلوی)

- `learn.kotodama.ir` → `87.107.129.210` → **timeout** (از sandbox، از GitHub Actions و از خود VPS اپ). مشکل مستقل از دپلوی است؛ `production-verify.yml` رأی PUBLIC DOWN صادقانه داده است.
- تا رفع این سرور، ادعای موفقیت Public QA زده نمی‌شود. پس از رفع، فقط workflow را دوباره dispatch کنید:
  `target_sha=0d771dc69fb7918b5bc098b913fc1c34b4e110d6`, `target_version=1.1.0-hanaso34-r01`.

## ۷. جمع‌بندی شواهد کلیدی

| شاهد | مکان |
| --- | --- |
| Release + manifest | https://github.com/AbolfazlProg/hanaso/releases/tag/v1.1.0-hanaso34-r01 |
| build/deploy سبز | Actions run 49096506275 |
| رأی عمومی صادقانه | Actions run 49100593750 (PUBLIC DOWN — خط جلویی) |
| لاگ کامل apply | VPS: `/tmp/hanaso-apply-run2.log` + بکاپ در update-history |
| لاگ QA تولید | VPS: `/tmp/kana-prod-qa.sh` خروجی در همین گزارش + CHECKPOINT_LOG CP-7 |
| نقشهٔ تسک/تمرین/قواعد | CURRENT_STATE.md و MIGRATION-GUIDE.md همین پوشه |
