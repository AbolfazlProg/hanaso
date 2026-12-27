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
