# CHECKPOINT_LOG — مأموریت «CONTENT-STUDIO CH02» (بستهٔ محتوای فصل دوم)

## CP-S2..S5 — 2026-12-09 — اکسترکتور + بستهٔ Markdown + اعتبارسنج گردشی + تست کامل (ref #245)

- **S2** (`ee6deb6`): `apps/web/scripts/content-studio/extract-chapter.ts` — import مستقیم `CHAPTER_FIRST_MEETING` + loader دیالوگ + مانیفست‌های صوت (words/hostwords/dialogues) + n5-reference + رجیستری دانش قطعی؛ خروجی `ops/content-studio/ch02/export/chapter-snapshot.json` (+`sourceDigest` sha256). شمارش از کد: ۲۳ ایستگاه / ۹۷ سؤال / ۱۱ واژه / ۵ گرامر / ۸ عبارت / ۲ کانجی / ۱۳ خط.
- **S3** (`9eb2c7a`): `generate-pack.ts` (مسیر payload مشترک `lib.buildChapterPayload`) → بستهٔ استاندارد در `ops/content-studio/ch02/pack/`: README دستورالعمل مدل + manifest (اتصال منبع: gitCommit/sourceDigest/registryDigest/payloadDigest) + ۲۳ فایل ایستگاه (front-matter محافظت‌شده + بلوک‌های yaml `ex:`/`blk:` با کل فیلدها) + ۸ مرجع مشترک + فایل تجمیعی `HANASO-CHAPTER-02-CONTENT-PACK.md` با نشانه‌های `SECTION`.
- **S4** (`cad10a7`): `validate-pack.ts` — پارس بسته (dir یا فایل تجمیعی، شکافتن با `SECTION`)، بازسازی payload، دیف فیلدهای محافظت‌شده، schema + قرارداد ۱۷ نوع Renderer (MCQ=3، نردبان بازخورد، اتصال صوت، cloze-blank، chips/order) و **اجرای `runEqa` واقعی** (همه‌ی گیت‌ها + معافیت‌ها + صوت commit‌شده) روی فصل بازسازی‌شده. نتیجه بستهٔ سالم: `IMPORT-READY`، صفر خطا، round-trip keep-محض = byte-identical با payload زنده (apply = صفر تغییر داده).
- تست ضد دستکاری‌ها (همه در vitest، ۱۸ تست): keep-with-edits / protected-field / stale-source / missing-exercise / type-unsupported / mcq-options / feedback-incomplete / EQA-8 R3 روی chunks بازنویسی‌شده — همگی BLOCKED می‌شوند.
- **S5**: سوئیت کامل ۱۵۳۹/۱۵۳۹ · tsc=0 · eslint=0 (استثنای اسکوپ‌شده `scripts/**`) · prettier clean · رندر واقعی Production (`hanaso.ir`) با حساب `contentchk1` در موبایل ۳۹۰px و دسکتاپ ۱۲۸۰px: journey فصل ۰۲، anchor، گرامر (خط‌آموزی + جدول LTR درون RTL + سؤال chips) — ۱۱ اسکرین‌شات، بدون نقص bidi/overflow.
- برنچ `content-studio-ch02` push شد؛ **CI سبز کامل روی برنچ: run 48339572966** (format/lint/typecheck/1540-test battery/integration PG/build/audit/smoke) — PR #246 باز ماند (بدون merge — انتشار ممنوع تا تأیید مالک).

## CP-S1 — 2026-12-09 — شروع مأموریت CONTENT-STUDIO (برنچ content-studio-ch02، پیش از هر تغییر کد)

- وضعیت واقعی هنگام شروع: main @ `194942d310e1d83983cb27d2d3b479f172a9bf40`؛ Production = `e801bb4e…` روی `https://hanaso.ir` (health مستقیم OK، uptime واقعی) — دامنهٔ قدیمی منسوخ طبق دستور مالک.
- کشف منابع انجام شد (بدون حدس): منبع حقیقت تألیف = `modules/curriculum/content/` (index.ts + chapter-fm01.{items,stations,exercises}.ts + kana-items + n5-reference) + دیالوگ YAML (۱۳ خط، tokens/reading/teaches) + مانیفست صوت واژه‌ها (۱۱ مدخل wa-fm01-*، همه asr-verified در مانیفست) + پلن YAML جانبی.
- فصل شمارش شد از کد: ۲۳ ایستگاه (۲ unit)، ۹۷ تمرین (۸۵ practice + ۱۲ mastery)، ۱۱ واژه، ۵ خوشهٔ گرامر، ۸ عبارت، ۲ کانجی اختصاصی (人/国)، ۱۷ نوع ExerciseType در Renderer.
- این کامیت = Checkpoint اولیه برنچ `content-studio-ch02` (فقط اسناد مأموریت؛ صفر تغییر محتوا).
- Issue پیگیری مأموریت: ثبت در همین چک‌پوینت (شماره در CURRENT_STATE).

---

# CHECKPOINT_LOG — مأموریت «REVIEW-STABILITY» (تثبیت تجربهٔ Review)

## CP-W5 — 2026-12-09 — انتشار روی Production + بازتست واقعی (PR #243، e801bb4e)

- PR #242 تعارض داشت (برنچِ re-push شده تاریخچهٔ pre-squash داشت) → بسته شد؛ برنچ تازه `writing-ux-2` از main + cherry-pick فیکس → PR #243 → CI dispatch 48315413107 سبز → squash @ `e801bb4eb425803e7e8aaf9b4c86bc856480d467`.
- Image رسمی: dispatch build-ghcr روی SHA ادغام (run 48316706123، HEALTH OK) → tag `ghcr.io/abolfazlprog/hanaso:e801bb4e…`، digest index رجیستری (imagetools inspect روی VPS) `sha256:d0c187be…`. یادداشت: dispatch قبلی با sha خالی روی tip قدیمی راه افتاده بود → cancel شد (48315297035).
- Backup پیش از دیپل: `hanaso-pre-e801bb4e…-1796824447.dump` (TOC 305، pg_restore exit 0، sha256 a73fc0cb…).
- Deploy مرحله‌ای: digest gate پاس (بعد از resolve digest رجیستری) → migrate no-op → swap → **health gate اول-try**: `commit=e801bb4e…` — DEPLOY-OK.
- بازتست واقعی مرورگر روی تولید: سناریوی اجباری §۳ کامل (ایستگاه واژگان → ایستگاه کانجی با نوشتن واقعی → همان آیتم کانجی شد)، بوم داخل قاب موبایل ۱۶۰px/دسکتاپ ۱۶۷px، ماسک ترجمه، toggle کانجی، preview بی‌اثر (history 0)، یک مرور واقعی FSRS — شواهد: evidence/WRITING-UX-EVIDENCE.md.
- Issue #240 با نتیجه‌ها به‌روز و بسته شد.

## CP-W4 — 2026-12-09 — پیاده‌سازی کامل §۲..§۸ + PR (برنچ writing-ux)

- §۲الف: `fit="face"` (بوم height-driven) + pad flex-ارتفاع‌آگاه — بوم هرگز از وجه ثابت کارت بیرون نمی‌زند.
- §۲ب: کاراکتربه‌کاراکتر واقعی — خوانش بالای بوم، اسلات‌های per-unit (کاراکتر پذیرفته‌شده کوچک در جایگاه خودش)، remount بوم پس از هر تأیید (beat ۷۰۰ms)، پاک‌کردن/رد کردن همیشه در دسترس، بازخورد زندهٔ داوری ضربه‌ها.
- §۲ج: هر سه مسیر نشت حذف شد (جعبهٔ گلیف واحد، فهرست گلیف‌ها، mode guided→free)؛ Front فقط خوانش را نشان می‌دهد.
- §۳: هدف نوشتار از فرم قانونی یادگیرنده (word-form resolver) — روزِ تکمیل ایستگاه، همان Item کانجی می‌نویسد؛ قانون ران حفظ؛ kind:'kanji' per-unit؛ FSRS/سابقه دست‌نخورده.
- §۴: نردبان اندازهٔ واژه (۴۴/۳۶/۳۰/۲۴px) در تشخیص/گفتاری/پشت؛ JaBlock حالا data-_/aria-_ را forward می‌کند (باگ واقعی: اسناد DOM قبلاً drop می‌شدند).
- §۵: پشت کارت کامل — خوانش+روماجی+تلفظ فارسی (ماژول جدید، نگاشت قطعی)، روبی per-learner با کلیک برای آموخته‌ها، ترجمهٔ فارسی زیر هر خط ژاپنی؛ دادهٔ ناموجود صادقانه غایب.
- §۶: ترجمهٔ فارسی جملهٔ cloze در Front با ماسک معنیِ پاسخ.
- §۷: pref جدید kanji_display_enabled (migration 0014 افزایشی) + store/route/صفحات/toggle بار؛ هرگز کانجیِ ناآموخته نشان نمی‌دهد.
- §۸: گزارش مستقل FACET-SELECTION-REPORT.md — بدون هیچ تغییر منطق.
- تست‌ها: 1521/1521 (۲۹ جدید) · tsc=0 · eslint=0 · prettier clean · stylelint=0. push: 9eeb8ea → 413ea3b؛ PR در CP-W4 باز می‌شود.

## CP-W1 — 2026-12-09 — شروع مأموریت WRITING-UX (برنچ writing-ux، پیش از هر تغییر کد)

- وضعیت واقعی: main @ 80e6b76 (PR #239 merge شده، CI run 48269568005 سبز)؛ Production https://hanaso.ir سالم روی همین commit؛ web+worker healthy؛ حساب آزمایشی agent_deploy_chk از مأموریت قبلی.
- زیرساخت: learn.kotodama.ir (87.107.129.210) از همهٔ نقاط TCP-unreachable؛ مبنای تست طبق دستور مالک = hanaso.ir. موضوع برای مالک باز.
- Issue #240 ثبت شد (چک‌لیست کامل §۲..§۱۰ مأموریت).
- برنچ writing-ux از main @ 80e6b76 ساخته شد. تغییر کد در CP-W1: صفر (فقط اسناد + ثبت مأموریت).
- برنامه: F1 ریشه‌یابی با خواندن واقعی کد → F2 پیاده‌سازی مرحله‌به‌مرحله (commit پس از هر مرحله) → F3 گزارش Facet Selection بدون تغییر کد → F4 CI/PR/GHCR/Backup/Deploy/بازتست.

## CP-S2 — 2026-12-09 — بازسازی کامل پیاده‌سازی روی main @ c9fc353 (برنچ review-stability)

- راستی‌آزمایی وضعیت واقعی: f33c627/06bbc52 در GitHub (API: برنچ‌ها/کامیت‌ها/PRها/forks/events)، روی VPS (۵ کلون × git cat-file + reflog/stash) و در سندباکس محلی موجود نیستند — سندباکس قبلی بازیافت شده و hrepo خالی مانده بود. کل پیشرفت کدِ مأموریت قبلی از بین رفته بود؛ Production (ca6ad314) سالم و دست‌نخورده.
- بازسازی بر پایهٔ گزارش تفصیلی مأموریت قبلی + اعتبارسنجی خط‌به‌خط کد main: هیچ فرضی بدون بررسی واقعی پذیرفته نشد. کشف مهم: main خودش بخش بزرگی از زیرساخت را داشت (ReviewCardShell از #238، loadVocabLearnerKanji، learner-view، reconcile/backfill) — بازسازی روی همین زیرساخت انجام شد، نه علیه آن.
- Lag: listDueQueueWithCount (کانا+واژگان، یک اسکن، شمار واقعی بدون کپ، prefs همراه)، صفحات+routeها یک‌اسکانی (۴→۲)، stats موازی، probe مهاجرت legacy بیرون tx، memo فرایندی stroke sheet.
- ابعاد کارت: توکن‌های --review-card-w/h + ladder breakpoint + ReviewCardShell جعبهٔ ثابت (grid rows 100%، faces fill، یک اسکرول درونی، touch-pannable، justify-center-safe)؛ max-w مستقل سطح حذف.
- Resolver کانجی: word-form.ts مرکزی روی alignBaseToReading رجیستری؛ قانون ران (بدون ترکیب غیرقانونی)؛ فوریگانا per-kanji؛ safe-kana + audit برای خوانش‌های جداناپذیر؛ day-chain با ایستگاه واقعی stn-fm01-23-kanji پین شد؛ invalidateLearnerJa در دو مسیر completion.
- Preview: ۶ تب صادقانه + disabled-با-دلیل + displayTerm شخصی‌سازی‌شده در لیست/کشو/route.
- تست‌ها: 1492/1492 (۲۸ جدید) · tsc=0 · eslint=0 · prettier · stylelint=0. push/PR/CI در CP-S3.

## CP-S3 — 2026-12-09 — Push + PR + CI (این کامیت)

- برنچ review-stability (دو کامیت: کد + اسناد) push شد؛ PR به main ساخته شد؛ CI واقعی GitHub Actions (format/lint/typecheck/unit/eqa/integration-PG18/build/audit/smoke) نتیجه در PR ثبت می‌شود.

---

# CHECKPOINT_LOG — مأموریت «رفع ریشه‌ای Review + تکمیل Review Hub»

هر checkpoint: چه ثابت شد، چه تغییر کرد، وضعیت push. قالب: تاریخ UTC — کامیت — خلاصه.

## CP-0 — 2026-12-08 — کشف + علت‌های ریشه‌ای (این کامیت)

- کشف کامل معماری Review (fsrs/kana-srs/vocab-srs/سه runner/سه store/library/nav/home).
- شواهد Production: تکمیل stn-fm01-02-vocab (10:29 UTC) → ۸ کارت VOCAB-SRS ثبت شد (مسیر enrollment سالم)؛ ۳ واژهٔ VOCAB-2 به استگاه ناتمام stn-fm01-11-vocab2 تعلق دارند؛ badge nav فقط کانا، Home فقط legacy → «واژه‌ها وارد نشده» توهمِ لایهٔ شمارنده بود.
- R1..R7 ثبت شد: docs/missions/REVIEW-ROOT-CAUSES.md.
- شاخه vocab-review تا CP-0 فقط روی VPS بود (origin/vocab-review = 327dd67e = فقط checkpoint قبلی) — با همین کامیت push می‌شود.
- تغییر کد در CP-0: صفر (فقط اسناد) — خط تولید دست‌نخورده.

## CP-U0 — 2026-12-08 — شروع مأموریت «یکپارچه‌سازی کارت واژگان با موتور کانا» (برنچ review-unify)

- مرجع سالم مشخص شد: kana-review-runner در HEAD = نسخهٔ V9/V10 (#236) — #237 کانا را fork نکرده، فقط preview/embedded به آن اضافه کرده. Restore کانا لازم نیست.
- گزارش اختلاف کامل: docs/missions/VOCAB-CARD-ENGINE-DIFF.md (۱۴ ناحیهٔ اختلاف؛ ۸ مورد Refactor به موتور مشترک، ۲ Restore، ۳ Implement، ۱ fix هویت heartbeat).
- معماری: استخراج verbatim موتور کارت کانا به components/review-card/ و مصرف آن توسط هر دو runner؛ واژگان ۶ فاست (speaking جدید، اختیاری).
- دسترسی push: بدون credential مجاز (توکن افشاشده ممنوع) — کامیت‌ها روی برنچ محلی review-unify؛ PR پس از فراهم‌شدن دسترسی امن.

## CP-U1 — 2026-12-08 17:40 UTC — پیاده‌سازی کامل «یکپارچه‌سازی کارت واژگان» (کامیت f87977a)

- f87977a: موتور کارت کانا VERBATIM به components/review-card/ منتقل شد (card-engine/rating-buttons/session-frame/use-recorder)؛ runner کانا روی kit مصرف شد — اثبات 35/35 marker (اسکریپت verify_kana_identity.py) = تجربهٔ کانا بدون تغییر DOM/رفتار.
- runner واژگان بازسازی شد: ۶ فاست (speaking جدید، اختیاری با gate صوت مستقل)، پشت کارت دفترچهٔ کانا، preview = runner واقعی (جعبه‌های متنی #237 حذف)، embedded برای Review All.
- دو ریشه‌یاب مهم: (۱) cloze #237 روی chapter.dialogue می‌خواند که هرگز وجود نداشت → contextual برای هیچ واژه‌ای جمله نداشت؛ حالا از dialogueSlug بارگذاری می‌شود + چرخش cloze↔situational بر اساس reps. (۲) previewIntervals استاب {0,0,0,0} بود و page profile نمی‌داد → حالا previewKanaSrsIntervals با موتور خود کاربر.
- کانجی شخصی‌سازی‌شده: loadVocabLearnerKanji (فقط ایستگاه‌های completed) → furigana/clean per user (قبلاً taught:false ثابت).
- migration 0013 (additive): vocab_writing_prefs.speaking_enabled.
- تست‌ها: 1464/1464 سبز (۵ تست جدید شامل gate speaking، چرخش contextual، فواصل واقعی، park در صف)؛ tsc=0؛ eslint سبز؛ next build در جریان.
- push/PR: BLOCKED — بدون credential مجاز (توکن افشاشده ممنوع). کامیت‌ها روی review-unify از c596d28.

## CP-U2 — 2026-12-08 18:20 UTC — پذیرش §۱۰ با شواهد زندهٔ UI + پالش (کامیت 8812754)

- تست UI واقعی: build تولیدی + یک Postgres محلی واقعی (PGlite over the wire، هر ۱۴ مهاجرت) — ثبت‌نام واقعی کاربر آزمایشی روی wire، ولی صفحاتِ مرور در الگوی چند-اتصالهٔ درول روی پل deadlock می‌دادند (buildQueue داخل تراکنش از پول جدا می‌خواند — در production با pool≥2 هرگز رخ نمی‌دهد)؛ راه پذیرش: هارنس محلی ui-proof (فقط سندباکس، کامیت نشد) که runnerهای واقعی را با کارت‌های resolve شدهٔ واقعی رندر می‌کند.
- ۲۴ اسکرین‌شات (۵ سطح × front/back × موبایل 375/دسکتاپ 1280) در download/review-unify-ui/: قاب/سایه/بوردِ کانا یکسان، LEAK RULE (فرانت تشخیص فقط 私)، فواصل واقعی FSRS زیر دکمه‌ها (دوباره=۱۰ دقیقه، سخت=۶ روز، خوب=۷ روز، آسان=۱۰ روز — دقیقاً خروجی previewKanaSrsIntervals)، پشت کارت = دفترچهٔ کانا (پاسخ اول + ruby درس‌نداده + مثال واقعی دیالوگ + نکته)، استیجر نوشتن «حرف ۱ از ۴» با همان WritingCanvas.
- فیکس‌های پالش از همین پاس: HintDot → span[role=button] (nested-button = HTML نامعتبر — اصل کانا هم داشت)، خط task حالت‌آگاه contextual (cloze↔situational) و حذف خط تکراری، فلش ← روی دکمهٔ آشکارسازی واژگان مثل کانا، لاگ شدن catch صفحات (قبلاً ساکت بود).
- راستی‌آزمایی نهایی: tsc=0، vitest 1464/1464 (130 فایل)، eslint سبز، next build سبز.
- محدودیت صادقانه: اسکرین‌شات‌ها روی هارنس محلی‌اند (نه Production)؛ تعاملات ژستی/ضبط با اثبات ۳۵/۳۵ marker + تست‌ها پوشش داده می‌شوند؛ اعتبارسنجی نهایی پس از deploy با حساب آزمایشی.

## CP-R0 — 2026-12-08 20:10 UTC — انتشار PR #238 روی Production (مأموریت تحویل‌گیری/انتشار)

- تحویل‌گیری: SHA شاخه تأیید شد acbce6fa…7588 (۶ کامیت/۲۵ فایل)، PR باز و mergeable (clean)، CI run 48138848466 success روی همان head — بدون انقضا، بدون push اضافی.
- مرور معنایی Diff انجام شد: موتور مشترک verbatim در components/review-card (۴ فایل)؛ هر دو runner همان kit را مصرف می‌کنند؛ preview کتابخانه = runner واقعی (data-live-preview)؛ ۶ فاست با گیت صوت/Preference؛ ریشه‌یاب cloze (dialogueSlug) و فواصل واقعی FSRS در کد تأیید شد؛ migration 0013 افزایشی تک‌خطی.
- Merge: squash #238 → main @ ca6ad314faaed8d0bc25df7506cf6185671bd7ee (commit message کامل، ارجاع به SHA شاخه).
- Image: dispatch build-ghcr با SHA ادغام — run 48147284443 success؛ tag immutable = ca6ad314…؛ digest sha256:b22306f29a950ab29bf02e5040966145946c40010e7108b455d12a47d5b18d3d (تطبیق push-log ↔ pull VPS)؛ GHCR smoke HEALTH OK.
- Backup واقعی: pg_dump -Fc از hanaso-postgres → /opt/backups/hanaso-pre-ca6ad314…-1796759617.dump؛ TOC 294 entries داخل کانتینر تأیید شد؛ sha256 ثبت شد.
- Migration 0013: اعمال (journal=14)؛ re-run بدون خطا (idempotent)؛ ستون speaking_enabled در information_schema تأیید شد (default true، NOT NULL).
- Deploy: الگوی اثبات‌شده دستی (env swap → pull → migrate → up -d web worker)؛ health gate از try اول: commit=ca6ad314، version=1.1.0-hanaso33-r11؛ Tier2b عمومی سبز؛ /api/ready DB OK.
- تست حساب آزمایشی (agent_deploy_chk / userId 01a25742-7b87-743c-abd3-735aa2b110e8): register OK؛ speaking toggle OFF→ON رفت‌وبرگشت OK (مسیر جدید migration 0013)؛ kana/vocab queue و libraryها envelope سالم؛ صفحات مرور و کتابخانه 200.
- Rollback: آماده (image c596d281 محفوظ + الگوی مستند) — استفاده نشد؛ داده‌ی کاربران واقعی دست‌نخورد.
- مورد باز برای مالک: چک‌لیست تجربه‌ی مرورگر (OWNER_CHECKLIST) + تعمیر/جایگزینی workflow production-deploy.yml (SSH exit 255).
