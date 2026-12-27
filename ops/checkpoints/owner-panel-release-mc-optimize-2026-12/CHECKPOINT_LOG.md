# CHECKPOINT LOG — owner-panel-release-mc-optimize-2026-12

دو مأموریت مالک (2026-12-28): (۱) فعال‌سازی و انتشار Owner Admin Panel از
مسیر رسمی، (۲) بهینه‌سازی منابع سرور Minecraft/Horizon بدون هیچ دست‌خوردن
داده‌های بازی.

## CP-0 (2026-12-28) — شروع مأموریت؛ ثبت وضعیت پایه؛ صفر تغییر کد

- Baseline واقعی (خوانده‌شده همین حالا، نه ادعای قبلی):
  - Production: کانتینرهای hanaso-web + hanaso-worker روی image
    `ghcr.io/abolfazlprog/hanaso:4056cbfcb0f70f1116c8515ddf9d7c872288b20c`
    (یعنی 1.1.0-hanaso54-r01، PR #327) — هر دو healthy، پربouncer و PG18
    healthy؛ VPS بالای ۱۰ روز، load 0.25.
  - Repo: main @ `421516a6`؛ PR **#328 «HANASO Owner Admin Panel»** باز،
    head `f4b14b53`، `mergeable: True / state: clean`، CI سبز کامل
    (format/lint/typecheck/test/integration(PG18)/build/audit/smoke +
    compose smoke — همه success). شش کامیت، ۷۹ فایل، +7689/−21.
  - پنل به‌صورت پیش‌فرض خاموش است: بدون `HANASO_ADMIN_KEY` همه‌ی صفحات
    /admin و همه‌ی /api/admin/* جواب 404 می‌دهند — merge بدون فعال‌سازی
    هیچ اثری روی کاربر عادی ندارد.
- مسیر رسمی انتشار (همان خط r53/r54): squash-merge PR #328 → dispatch
  `production-deploy.yml` با target_sha=<SHA جدید main> و
  target_version=`1.1.0-hanaso55-r01` → ساخت image روی GitHub-hosted
  runner و انتشار GHCR + GitHub Release manifest → اجرای
  `infra/deploy/apply-release.sh` روی VPS از worktree همان کامیت
  (manifest digest verify → backup کامل .env + pg_dump → pull با digest
  gate → migrate (0027_owner_admin_panel.sql از مسیر استاندارد journal) →
  swap مرحله‌ای → tier-1/2a/2b gates).
- فعال‌سازی مالک (فقط با دست خود مالک روی سرور):
  1. شناسه حساب با username برابر «username» به‌صورت فقط‌خواندنی از دیتابیس
     (`select id, username from app.users where username=...`) — بدون هیچ
     تغییر.
  2. تولید `HANASO_ADMIN_KEY` روی خود VPS با `openssl rand -hex 32` و
     ثبت مستقیم در `.env` (رمز هرگز در Git/گزارش/چت نمایش داده نمی‌شود).
  3. ثبت `HANASO_OWNER_USER_IDS=<id همان حساب>` در `.env`.
  4. اعمال migration 0027 (جدول‌های admin: audit ledger، announcements،
     ستون‌های suspension) از مسیر استاندارد migrate در apply.
  5. ورود با حساب مالک → `/admin` → رد کردن step-up gate (رمز حساب یا
     عبارت بازیابی) → تست امنیتی (404 بدون کلید قبلاً ثابت‌شده؛ ورود
     غیرمالک؛ CSRF) + تست عملکردی صفحات.
- Minecraft/Horizon (مأموریت دوم):
  - موتور Horizon (Rust) دو instance (server 25565 / server-friend 25566)
    زیر user `horizon` با systemd --user؛ `server.toml` منبع حقیقت.
  - قانون قرمز مالک: هیچ‌کدام از دو دنیا، نقشه‌ها، Chunkها، اطلاعات
    بازیکنان، Inventoryها، تنظیمات، Volumeها و Backupها حذف/ریست نمی‌شوند؛
    بدون Docker Prune سراسری؛ بدون خاموش‌کردن سرویس‌های غیرمرتبط.
  - پاک‌سازی فقط موارد واقعاً اضافی و مستقل از بازی: لاگ‌های قدیمی
    قابل‌حذف (مثل anticheat.log حجیم)، فایل‌های موقت، کش‌های غیرضروری —
    هر مورد اول بررسی دقیق + Backup، بعد حذف.
  - ریشه‌ی Lag (از CP-B2 مأموریت قبلی): توقف‌های ۲۰–۴۰ ثانیه‌ای مسیر
    شبکه‌ی عصرگاهی (ایران) + واکنش setback موتور؛ بار تیک و منابع سرور
    سالم بودند. این‌بار مصرف RAM/Swap/دیسک/پروسس دقیق اندازه‌گیری و
    بهینه می‌شود.
- برنامه‌ی مراحل (هر مرحله Commit+Push مستقل):
  - CP-M1: merge PR #328 + dispatch production-deploy + build سبز.
  - CP-M2: apply روی VPS + فعال‌سازی مالک + تست زنده /admin.
  - CP-M3: ممیزی منابع Minecraft (RAM/Swap/دیسک/پروسس) + عکس وضعیت.
  - CP-M4: پاک‌سازی ایمن (بکاپ → بررسی → حذف هدفمند).
  - CP-M5: بهینه‌سازی حافظه/سواپ + تأیید سلامت هر دو دنیا.
  - CP-M6: گزارش نهایی (پنل/Release/منابع/دنیاها).
- این کامیت صرفاً سند است؛ هیچ تغییری در کد/سرور نداده است.

## CP-M1 (2026-12-28 ~17:01–17:10 UTC) — merge + release رسمی + apply — r55 LIVE

- **Merge**: PR #328 با merge_method=squash ادغام شد → main @
  `f67c24b14d785f24e033c7f987aec4661acfe4b2`
  (قبلاً: mergeable=True/clean؛ CI روی head f4b14b53 کامل سبز).
- **Release رسمی**: production-deploy.yml dispatch شد (run 52141726713) →
  همه استپ‌ها سبز: build+push image با tag تغییرناکپذیر f67c24b1… → smoke
  boot-check روی image واقعی → انتشار GitHub Release
  `v1.1.0-hanaso55-r01` با manifest.json (digest
  `sha256:7b2daf2b…084b4`، ops/sql = none).
- **Apply روی VPS** (owner terminal، بدون SSH): worktree تازه‌سازی شد
  (worktree remove/add روی f67c24b1)؛ apply-release.sh:
  manifest digest verify ✓ → backup .env + `hanaso-2026-12-27-17-06-40.dump`
  (pg_dump -Fc، verified) → pull با digest gate ✓ → **migrate سبز
  (drizzle، `applied:true`)** → swap مرحله‌ای web+worker → tier-1 ✓
  (اول-try، commit==target) → tier-2a ✓ (ingress واقعی) → **tier-2b ✓
  (https://hanaso.ir عمومی serves f67c24b14d78)**. rollback anchor:
  image قبلی 4056cbfc حفظ شد.
- **Migration 0027 زنده در دیتابیس production** (راستی‌آزمایی فقط‌خواندنی):
  journal جدیدترین ردیف + جدول‌های `app.admin_audit_log`،
  `app.announcements`، `app.announcement_deliveries` موجود؛ ستون
  `app.users.suspended_at` برقرار.
- production-verify.yml dispatch شد (target f67c24b1 / 1.1.0-hanaso55-r01).
- پنل همچنان خاموش (HANASO_ADMIN_KEY هنوز تنظیم نشده) — فعال‌سازی در
  CP-M2 انجام می‌شود؛ تأثیر صفر روی کاربر عادی.

## CP-M2 (2026-12-28 ~17:11–17:16 UTC) — فعال‌سازی مالک + تست زندهٔ امنیتی /admin — پنل LIVE

- **شناسه‌ی حساب مالک** (فقط‌خواندنی از دیتابیس production، دقیقاً یک تطابق):
  `01a2126a-d5a7-7476-a126-4af97cf80bc2` — username «username»، ساخته‌شده
  2026-11-25. مقدار هرگز نمایش داده نشد جز شناسه‌ی کاربر (قانون مأموریت).
- **HANASO_ADMIN_KEY**: روی خود VPS با `openssl rand -hex 32` تولید شد و
  مستقیم در `.env` ثبت شد — **مقدار هرگز در هیچ خروجی/گزارش/چت نبود**؛
  راستی‌آزمایی فقط با طول (۶۴ کاراکتر) و فرمت hex کوچک. `.env` با مجوز
  `600 root:root`. پیش از هر تغییر از `.env` پشتیبان timestamp در
  `update-history/` گرفته شد (دو نوبت: فعال‌سازی و بازگردانی).
- **HANASO_OWNER_USER_IDS** روی همین حساب تنظیم شد (نهایتاً فقط همین id).
- **بازسازی کانتینرها** با همان مسیر swap اپلایر (`compose up -d web worker`)
  — هر دو بار؛ health هر دو بار اول-try سبز روی r55.
- **تست زندهٔ مرورگر واقعی (Chrome/Linux)**:
  1. ناشناس: `/admin` → ریدایرکت به `/auth/login?next=/admin` (دیگر 404 نیست)
     و `/api/admin/*` → `admin/no_session` — پنل «وجود دارد» اما پشت دیوار.
  2. حساب آزمایشی تازه `qa_owner_chk1` (id `01a2b87d-1ede-70f2-94e4-3bd7652f8439`)
     موقتاً به allowlist افزوده شد؛ ورود → `/admin` → **دروازهٔ پنل
     (step-up)**: رمز غلط → «تأیید ناموفق بود» + رد در audit؛ رمز درست →
     ورود به داشبورد.
  3. **هر ۱۲ صفحه** رندر شد: داشبورد (آمار واقعی: ۸۴ کاربر، ۲۴ ثبت‌نام
     هفتگی، ۳۴۸ ایستگاه شروع‌شده، ۳٬۰۵۴ رویداد؛ نسخه 1.1.0-hanaso55-r01)،
     کاربران (جدول + فیلتر)، مدیریت آموزش، کیفیت یادگیری، مرور و FSRS،
     ایمیل/اعلان/احراز هویت، اطلاعیه‌ها، پشتیبانی، آفلاین و همگام‌سازی،
     سلامت سیستم، گزارش اقدامات (دفتر audit با همان ۲ رویداد دروازه:
     تلاش ناموفق + ورود موفق، با IP ماسک‌شده 47.57.*.*).
  4. **آزمون قطعی اجرای Backend**: allowlist به حالت «فقط مالک واقعی»
     برگردانده شد و کانتینرها بازسازی شدند — همان نشستِ مرورگرِ هنوز‌واردشده
     (با کوکی معتبر دروازه!): صفحه `/admin` → «این صفحه پیدا نشد»؛
     `/api/admin/dashboard` → `admin/forbidden`. یعنی حذف از allowlist
     بلافاصله دسترسی را می‌بُشد — کنترل دسترسی صرفاً سمت سرور است.
  5. بازگشت نهایی: `HANASO_OWNER_USER_IDS=01a2126a-…` (فقط مالک) + کلید
     فعال — اولین ورود واقعی مالک با رمز خودش از همین مسیر اثبات‌شده
     عبور می‌کند.
- **Cron اعلان‌ها** (`ops.announcement-dispatch`، */5 دقیقه) در pg-boss
  ثبت شد (17:07:34) و worker آن را زنده نگه می‌دارد؛ سایر cronها دست‌نخورده.
- production-verify (خودکار پس از release): **success**؛ نسخه dispatchشده
  دستی نیز در حال اجرا.
- شواهد تصویری: download/admin-gate-page.png، admin-dashboard.png،
  admin-audit-page.png، admin-users-page.png.

## CP-M3 (2026-12-28 ~17:17 UTC) — ممیزی منابع Minecraft/Horizon — فقط‌خواندنی، صفر تغییر

- **موتور و دنیاها (هر دو instance، هر دو سالم)**:
  - Horizon (Rust) nightly-2026-12-13-7ec3f5b، دو instance: server:25565 و
    server-friend:25566 زیر user `horizon` با systemd --user (هر دو
    `active running`). بوت امروز: «Done (8.364s)»، anticheat روشن، هر دو
    دنیا سر جای خودشان (server/world = 161M، server-friend/world = 340M).
  - view_distance=12 (پذیرفته‌شده از مأموریت قبل)، simulation=6،
    low_memory+parallel_tick روشن؛ با خالی‌شدن سرور، تیک متوقف می‌شود
    («Server empty for 60 seconds, pausing») — بهینه‌سازی حافظه‌ی درونی
    خودِ موتور فعال است.
- **حافظه**: RAM 3.8G — استفاده 1.4G، در دسترس **2.4G**. دو موتور: RSS
  هرکدام ~282 مگابایت و **VmSwap=0** (کاملاً resident؛ هیچ فشردگی به
  سواپ ندارند). پرکارها: next-server 157M و worker 115M و پشته‌ی
  پیام‌رسان‌ها.
- **Swap**: 2.0G — فقط 175M در استفاده؛ مصرف‌کننده‌ها فرآیندهای بیکار
  پایتونیِ پیام‌رسان‌ها هستند (maubot 95M، bridge 17M، bot 15M) — رفتار
  درست و سالم: صفحه‌های سرد بیرون رفته‌اند. `vm.swappiness=10` از قبل
  محافظه‌کارانه تنظیم شده — **چیزی برای «بهینه‌سازی» باقی نمانده؛ هیچ
  تغییر sysctl لازم و مفید نیست** (و تغییر تجربی می‌تواند ناپایداری
  بیاورد).
- **دیسک**: 29G — استفاده 19G (66%)، آزاد 9.6G. تجزیه‌ی کاربر horizon:
  backups 534M+1.6G (خط قرمز — دست نمی‌خورد)، دنیاها 501M (خط قرمز)،
  موتور 638M (تنها یک release، در استفاده)، game-files 690M (لازم)،
  لاگ‌ها فقط 6.2M. **نتیجه: در قلمرو خود بازی هیچ چیز اضافه‌ای برای
  حذف وجود ندارد** — داده‌ی بازی به‌شدت بهینه است.
- **موارد واقعاً اضافی و مستقل از بازی (پس از بررسی دقیق، همه از جلسات
  عملیاتی قبلی)**: (۱) دو image قدیمی hanaso روی docker (r52 با SHA
  13b8cae9 و r53 با SHA 8033242b — هرکدام 1.36G؛ نگه‌داشتن r55 جاری +
  4056cbfc به‌عنوان لنگر rollback، مطابق سیاست همه‌ی releaseهای قبل)؛
  (۲) `/var/log/btmp` = **199M** (ثبت ورودهای ناموفقِ brute-force عمومی —
  فقط برای lastb؛ truncate ایمن است با حفظ مجوزها root:utmp 664)؛
  (۳) journal 71M → خلأ به ~40M؛ (۴) `/tmp`: hz-releases.json 2.5M،
  nm10.tgz 556K، deploy-events.txt، stage1.sh، mi.txt (آثار جلسات نصب/
  deploy قبلی)؛ (۵) ۲۶ فایل deploy-*.sh/log قدیمی در /opt از ۸–۱۱ دسامبر
  (قبل از عصر apply-release.sh؛ ~1.2M). **حذف هدفمند هرکدام در CP-M4 —
  بدون Docker Prune سراسری، بدون حذف Volume، بدون توقف هیچ سرویسی.**
- **عقب‌ماندگی Lag (راستی‌آزمایی دوباره)**: الگوی CP-B2 مأموریت قبل
  پابرجاست — امروز ۰ بازیکن آنلاین، صفحات status پاک، هیچ خطای تیک.
  ریشه‌ی تلپورت/تیک‌لگ: توقف‌های ۲۰–۴۰ثانیه‌ای مسیر شبکه‌ی عصرگاهی
  (کلاینت↔DC ایران) + واکنش setback موتور (anticheat prediction). بار
  سرور و حافظه در همه‌ی رخدادها سالم بودند — مشکل منابع نیست و در VPS
  قابل حل نیست؛ راه‌حل واقعی مسیر شبکه است.

## CP-M4 (2026-12-28 ~17:17–17:20 UTC) — پاک‌سازی ایمن: اول Backup، بعد حذف هدفمند — دیسک 70% → 62%

- **Backup کامل پیش از حذف** در `/root/cleanup-backup-20261227-171743/`
  (مجموع 6.5M): `btmp-*.gz` (199M → 5.9M فشرده)، `opt-deploy-artifacts.tgz`
  (۲۶ فایل)، `tmp-artifacts*.tgz` (چهار بسته — همه‌ی فایل‌های عملیاتی /tmp
  شامل mc-diag/stall-monitor/stage/smtp-probe/outlook-lookup و…). تنها
  استثنا: کوکی‌های نشست کهن (`hns-*.txt`) — طبق قانون امنیتی «بدون
  آرشیو رمز/توکن» فقط حذف شدند (نشست‌های مرده‌ی حساب‌های QA).
- **حذف‌های انجام‌شده (همه مستقل از بازی، بدون Prune سراسری، بدون توقف
  هیچ سرویسی)**:
  1. ۲۶ فایل `deploy-*.sh/log` قدیمی در /opt (عصرِ پیش از apply-release،
     ۸–۱۱ دسامبر) — از بین رفتند؛ /opt فقط backups/containerd/hanaso-src/
     messenger ماند.
  2. کل آثار عملیاتی /tmp (ده‌ها فایل چند‌کیلوبایتی از جلسات نصب/
     عیب‌یابی/دیباگ SMTP و MC) — /tmp حالا فقط دایرکتوری‌های سیستمی +
     worktree اپلایر (hanaso-apply، برای applyهای بعدی) + hsperfdata.
  3. `/var/log/btmp`: **199,135,360 بایت → 0** با truncate درجا (مجوزها
     حفظ شد: root:utmp 664). این تاریخچه‌ی brute-force عمومی فقط برای
     `lastb` بود.
  4. journal: 71.1M → 38.4M با `journalctl --vacuum-size=40M` (32.6M آزاد).
  5. دو image قدیمی hanaso با rmi هدفمند: `13b8cae9…` (r52) و
     `8033242b…` (r53) — هرکدام 1.36G. باقی‌مانده عمداً: r55 در حال اجرا +
     `4056cbfc` (r54) به‌عنوان لنگر rollback، مطابق سیاست ثابت همه‌ی
     releaseها؛ هر سه image در GHCR با tag تغییرناکپذیر SHA همیشه قابل
     pull مجدد هستند (خود رجیستری پشتیبان نهایی است).
- **خطوط قرمز رعایت شد**: هیچ دنیا/نقشه/Chunk/داده بازیکن/Inventory/
  تنظیمات/Volume/Backup دست نخورد (سرور `backups` 534M و 1.6G سالم،
  `world` 161M و 340M سالم با level.dat/players/dimensions)؛ Docker Prune
  سراسری اجرا نشد؛ هیچ سرویس غیرمرتبط خاموش نشد — دو موتور Horizon حتی
  ری‌استارت هم نشدند (همان PIDهای 2859429/2859439 از 13:19 امروز).

## CP-M5 (2026-12-28 ~17:20–17:25 UTC) — تأیید سلامت عملکردی هر دو دنیا + وضعیت نهایی منابع

- **پینگ وضعیت واقعی پروتکل Minecraft (از خود VPS، 127.0.0.1)**:
  - سرور اصلی (25565): نسخه 26.3، protocol 777، MOTD
    «HANASO - Minecraft Horizon (Rust) 26.3»، بازیکن آنلاین 0/8.
  - سرور دوست (25566): نسخه 26.3، protocol 777، MOTD
    «A Minecraft Server»، بازیکن آنلاین 0/8.
  - یعنی هر دو موتور نه‌فقط بالا هستند، بلکه به handshake/status واقعی
    جواب می‌دهند. لاگ خود موتور نیز در همان دقیقه «status answered 4»
    را ثبت کرد. اسکریپت پینگ بعد از تست از /tmp پاک شد.
- **داده‌ی بازی دست‌نخورده**: players/ هر دو دنیا (۳+۳ بازیکن با
  advancements/data/stats)، level.dat/level.dat_old، dimensions و همه‌ی
  تنظیمات (server.toml + بکاپ‌های bak-view10/12/online) سالم.
- **وضعیت نهایی منابع**: دیسک **70% → 62%** (آزاد 8.6G → 11G؛ ~2.4G
  آزادشده: دو image قدیمی 2×1.36G با اشتراک لایه‌ها + btmp 199M +
  journal 33M + آثار جلسات). RAM: 1.4G استفاده / 2.4G در دسترس؛ Swap:
  فقط 175M صفحه‌های سردِ فرآیندهای بیکار پیام‌رسان؛ هر دو موتور MC با
  **صفر کیلوبایت سواپ** و ~282M RSS هرکدام کاملاً resident. تنظیمات
  هسته (swappiness=10) از قبل بهینه — عمداً دست نخورد (هیچ تغییری
  لازم نبود؛ تغییر تجربی ریسک ناپایداری داشت).
- **استک HANASO پس از همه‌ی این‌ها**: چهار کانتینر healthy؛
  https://hanaso.ir عمومی روی 1.1.0-hanaso55-r01؛ پنل مالک مسلح و
  فقط-owner (تست نهایی CP-M2: نشست زنده‌ی غیرمالک → 404/forbidden).

## CP-M6 — جمع‌بندی (گزارش کامل در دست مالک)

- پنل: r55 رسمی live، migration 0027 زنده، کلید امن روی VPS، فقط حساب
  مالک «username». Lag عصرگاهی MC: مسیر شبکه + واکنش setback موتور
  (نه منابع سرور) — مستند در CP-B2 مأموریت قبل و راستی‌آزمایی‌شده
  در CP-M3؛ راه‌حل ساختاری (مسیر شبکه/پروکسی) فقط از سمت مالک ممکن
  است.
