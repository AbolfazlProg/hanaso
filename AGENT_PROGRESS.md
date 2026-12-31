# پیشرفت Agentها (AGENT_PROGRESS) — HANASO

> دفتر ثبت شفاف کار Agentها در این ریپو — هر Agent هنگام شروع/پایان کار ردیف می‌نویسد. قالب: KB `ops/templates/handoff-template.md`.
> وضعیت تسک‌ها فقط در `ops/TASK_REGISTRY.md` · رکوردهای اجرا: `ops/runs/` · مانع‌ها: `ops/BLOCKERS.md`.

| زمان (Asia/Tehran) | Agent/نقش                   | رخداد                                                                                                                                                                                                                                                                                           | Branch/مستند                   | تسک                    |
| ------------------ | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ---------------------- |
| 2026-11-01 ~10:00  | Z.ai (Orchestrator+Builder) | **شروع** مأموریت Engineering Foundation — کشف محیط/مطالعهٔ KB انجام شد؛ Branch کاری: مستقیم روی `main` ریپوی تازه (اولین commit بوت‌استرپ)                                                                                                                                                      | —                              | TASK-ENG-01            |
| 2026-11-01 (ادامه) | Z.ai (Builder)              | ساخت کامل ساختار ریپو + اسناد + اسکلت + CI + infra؛ دروازه‌های محلی سبز؛ نصب ۱۶ Skill از KB؛ سه بازبینی مستقل + رفع S0/S1 — رکورد کامل: `ops/runs/RUN-20261101-01.md`                                                                                                                           | `main`                         | TASK-ENG-01            |
| 2026-11-01 (پایان) | Z.ai (Integration)          | Push به GitHub + ایجاد Project/Milestones/Issues + تلاش Branch Protection (قفل پلن Free → BLOCKER-F07؛ کنترل جبرانی قاعدهٔ Agent) + ثبت سه spec-gap در KB — **TASK-ENG-01 → In Review** (گیت مالک)                                                                                              | `origin/main`                  | TASK-ENG-01            |
| 2026-11-01 ~14:00  | Z.ai (Builder — DLG PoC)    | **شروع** TASK-DLG-POC-01 (اجرای PoC فنی مکالمه T1..T10) در worktree مستقل — برنچ `poc/dialogue-player`؛ ماژول‌های جدید dialogue/character/audio/fsrs/mastery (index.ts عمومی تازه‌سازی، بدون تداخل با ماژول موجود)                                                                              | `poc/dialogue-player`          | TASK-DLG-POC-01        |
| 2026-11-01 ~19:00  | Z.ai (Builder — UI)         | **شروع** TASK-M0-09 (زیرساخت مشترک UI) — **اعلام هماهنگی: `apps/web/src/styles/tokens.css` + `src/messages/fa.ts` قفل این Agent** (مالکیت matrix: UI/Design → صف Builder طبق NEXT_ACTIONS ۰۰۰۰۰؛ Agent هنری مستقل در حال حاضر فقط در ریپوی KB فعالیت می‌کند)                                    | `feat/ui-m0-09-infrastructure` | TASK-M0-09             |
| 2026-11-01 ~21:30  | Z.ai (Builder — UI)         | **پایان** TASK-M0-09: پورت کامل توکن‌ها + فونت سلف‌هاست + FuriganaText + DirectionProvider + RC on + ۹ کامپوننت + دروازه‌های stylelint/بودجه — ۹ گیت ALL GREEN، ۱۲۴/۱۲۴ تست، Chromium+Firefox واقعی ✓ (WebKit بلاک محیطی → FT-002) — رکورد: `ops/runs/RUN-20261101-04.md` — قفل هماهنگی آزاد شد | `feat/ui-m0-09-infrastructure` | TASK-M0-09 → In Review |

## 2026-11-02 — TASK-DSGN-01 (Aizen · DD-084) + تکمیل Deploy — RUN-20261102-01

- **تکمیل مأموریت قبل:** استقرار `3d247ed` روی learn.kotodama.ir انجام شد (بدهای Runtime متوقف‌شده) — health gate ~۴s، smoke ALL GREEN، `/poc/ui` زنده، kotodama.ir دست‌نخورده (۲۰۰ قبل/بعد).
- **Aizen:** تصمیم مالک در KB ثبت شد (**DD-084**، PR #5 ریپوی KB)؛ سپس در این ریپو اجرا شد: token-swap پالت + توکن‌های ساختاری جدید + فونت‌های ۸۰۰/۹۰۰/Black + امضاها (باند نیلی青海波/قاب ۲px/آفست سخت/segmented A→D/مُهر/hatching/کارت نیلی) روی خانه، learn، poc/dialogue و poc/ui.
- **فایل‌های هم‌نقطه:** `tokens.css`، `fa.ts`، `button.tsx` — تغییر ترتیبی و تک‌Agent (این اجرا تنها Agent فعال بود).
- شواهد: ۹/۹ دروازه ALL GREEN · ۱۲۵/۱۲۵ تست · ۱۹/۱۹ سنجهٔ رندر · ۳ بازبینی مستقل (S1/S2 صفر باقی‌مانده).

## 2026-11-02 — TASK-ENG (#75): زیرساخت Skillهای خارجی + الزام استفاده — RUN-20261102-04

- **شروع (~11:00):** کشف/تحلیل ریپو + KB؛ Issue #75 ثبت شد؛ Worktree مستقل با شاخهٔ `feat/eng-external-agent-skills`.
- **اعلام هماهنگی (فایل‌های هم‌نقطه):** `AGENTS.md` (§۳)، `.github/PULL_REQUEST_TEMPLATE.md`، `agent-skills/README.md`، `docs/adr/*` (ADR-006 جدید)، قالب‌های ops — تغییر ترتیبی و تک‌Agent (این اجرا تنها Agent فعال روی این فایل‌ها بود).
- **انجام:** ممیزی ۲۱ مخزن/۴ رجیستری (آمار API در ۲۰۲۶-۱۱-۰۲) → ۲۸ کاندید → ۱۲ Skill خارجی رایگان/متن‌باز (Apache-2.0/MIT، commit پین‌شده، ممیزی امنیتی ۱۲/۱۲ PASS) در `agent-skills/external/` + رجیستری ۲۸تایی + ماتریس انتخاب + سیاست Preflight/نگهداری + اسکریپت‌های نصب/ممیزی + ADR-006 + آزمون‌های A-D مأموریت — رکورد: `ops/runs/RUN-20261102-04.md`
- **پایان (~14:00):** دروازه‌های اعتبارسنجی محلی سبز؛ Push + PR — **TASK-ENG → In Review** (منتظر بازبینی مستقل + گیت مالک) — قفل هماهنگی آزاد شد.

## 2026-11-02 (بعدازظهر) — تکمیل TASK-M0-10: CI سبز ← merge ← استقرار ← دریل — RUN-20261102-03

- **بازیابی وضعیت:** سندباکس قبلی بازیافت شده بود؛ کار فقط روی remote بود (شاخه + ۳ کامیت + PR #74 باز). از همان‌جا ادامه شد.
- **سه ریشه‌یابی واقعی در compose-smoke** (هر کدام پس از داشبورد تشخیصی جدید CI): پراب TCP + start_period ۶۰ث (`67c2655`) · چیدمان volume ‏PG18 (`dc073fd` — crash-loop واقعی) · پیکربندی edoburu/pgbouncer: ‏6432 + scram-sha-256 (`be47a55`).
- **بازبینی مستقل REV-INC-1:** ‏APPROVE_WITH_S3 (دو S3 اعمال، یک S3 عمداً رد شد — حفظ پنجرهٔ بازیابی unhealthy→healthy).
- **Merge:** ‏CI سبز روی شاخه (رن 41441179189) ← merge اسکواش PR #74 ← `main` = `2d73080` ← هر سه جاب CI روی main سبز + image GHCR.
- **استقرار مرحله‌ای VPS** (طبق README §۵-۱، هرگز `down`): postgres → pgbouncer → migrate/seed → web+worker — هر چهار سرویس healthy.
- **راستی‌آزمایی زنده:** `/api/ready` چک واقعی DB (18.6/2ms از مسیر PgBouncer) · Aizen زنده (پالت/فونت/وزن راستی‌آزمایی شد) · POST واقعی attempts → ردیف در PostgreSQL · smoke ALL GREEN · kotodama.ir ‏200 قبل/بعد.
- **دریل بکاپ/ریستور روی VPS (TR-030):** بکاپ ۸۲۰۷۲B/۱۶۴ مدخل · restore به `hanaso_restore_test` در 0.8s · شمارش ۶ جدول دقیقاً برابر · رد restore روی DB زنده · اپ حین دریل متصل ماند.
- رکورد کامل: `ops/runs/RUN-20261102-03.md` — **TASK-M0-10: هر دو لایه Deployed و Verified**.

## 2026-11-02/03 — TASK-OPS-01: ممیزی/نقشهٔ راه/راهنمای مالک — RUN-20261102-05

- **شروع:** ادامهٔ مأموریت نیمه‌تمام (Checkpoint ۲۰۲۶-۱۱-۰۲ ۱۷:۲۵)؛ sandbox یک‌بار بازیافت شد و از remote بازسازی شد (push از قبل رسیده بود).
- **انجام:** Integration واقعی روی PG18.6 ایزوله (۳۱+۱ سبز؛ دریل بکاپ/ریستور با شمارش برابر) · راستی‌آزمایی زندهٔ Production (health/ready/progress/dialogues + kotodama.ir) · ممیزی UI ۸ مسیر × ۲ viewport (۱۶/۱۶ سالم؛ ۱۶ اسکرین‌شات مرجع) · ممیزی بصری VLM و طبقه‌بندی بلوغ صفحات · ممیزی Skillها + **حل تعارض PR #76 و merge آن** (`eb80e88`؛ بازشماره‌گذاری RUN-20261102-02→04 تسک TASK-ENG) · ARCHITECTURE_MAP/MASTER_ROADMAP/NEXT_EXECUTION_TASK · راهنمای ۱۵ فصلی مالک + به‌روزرسانی BRIEFING/STATUS/REGISTRY.
- **یافته‌ها:** D-01 (تولید صدا در Docker build نیست → 404 در prod) · D-02 (اولین بکاپ زمان‌بندی‌شده هنوز ثبت نشده) · D-04 (متن فنی در UI) · ۴ رکورد اجرای قدیمی بدون بخش Skill (USAGE NOT VERIFIED).
- **تسک بعدی:** TASK-M0-11 درس Hello (+Q1/Q2 موازی) — سند: `docs/engineering/roadmap/NEXT_EXECUTION_TASK.md`.

## ۲۰۲۶-۱۱-۰۴ — TASK-LEARNING-01 (Builder/Z.ai)

- **شاخه:** `feat/learning-01-island-chapter` → PR #86 — نخستین فصل کامل جزیره‌ای (بازتعریف M0-11).
- **فایل‌های مشترک تغییرکرده (ترتیبی، طبق قاعده):** `docs/engineering/roadmap/NEXT_EXECUTION_TASK.md` (بازنویسی — هدف M0-11 بازتعریف شد) · `MASTER_ROADMAP.md` (ردیف M0 + حوزه‌های D..H) · `docs/owner/OWNER_BRIEFING.fa.md` · `docs/owner/HANASO_PROJECT_GUIDE.fa.md` (فصل ۷/۱۲).
- **هم‌نقطه با دیگر Agentها:** هیچ (Agent هنری/تحقیق در این بازه فعال نبودند).

## ۲۰۲۶-۱۱-۰۴ — TASK-LEARNING-07 Wave 2 — اعلام هماهنگی (Z.ai — dialogue player overhaul)

- **شاخه:** `feat/learning-06-lesson-system` (کار روی working tree موجود؛ بدون commit).
- **اعلام قبلی فایل‌های هم‌نقطه (تغییر ترتیبی، تک-Agent):** `apps/web/src/modules/audio/index.ts` (افزودن خروجی عمومی `composite-handle` — TASK-LEARNING-07)، `apps/web/src/modules/audio/server.ts` (بازصادرات word-audio برای RSC)، `apps/web/src/modules/character/contracts.ts` (فیلد اختیاری `coSpeakerId` روی `ControllerLineStartInput` — افزودنی/نابشکننده). این اجرا تنها Agent فعال روی این شاخه است.

## ۲۰۲۶-۱۱-۰۴ — TASK-LEARNING-07 Wave 3 — اعلام هماهنگی (Z.ai — feedback ladder + walk nav + emoji sweep)

- **شاخه:** `feat/learning-06-lesson-system` (کار روی working tree موجود؛ بدون commit — ادامهٔ Wave 2).
- **اعلام قبلی فایل‌های هم‌نقطه (تغییر ترتیبی، تک-Agent):** `apps/web/src/messages/fa.ts`
  (Issue #94: بازنویسی `prerequisitesNote` + کلید‌های تازهٔ `prevBlock` / `exerciseAlreadyDoneTitle` /
  `exerciseAlreadyDoneBody` + اصلاح متن `eliminatedOption` + حذف فلش‌های → در دو رشتهٔ uiKit) —
  این اجرا تنها Agent فعال روی این شاخه است. `apps/web/tests/unit/curriculum-content.test.ts` هم
  (افزودن دو تست قرارداد F4 — ترتیبی، بدون تعارض).
- **انجام (Issues #106/#102/#105/#108/#94):** سیم‌کشی F2 (حذف گزینه) + F4 (بازگشت به آموزش) در
  exercise-session؛ ناوبری «مرحلهٔ قبل» با حفظ نتایج (station-walk.ts خالص + پنل رد شدن از تمرین
  انجام‌شده)؛ سلسله‌مراتب کارت واژه به «معنی-محور»؛ جاروی ایموجی باقیمانده (poc ها + صفحهٔ خانه +
  محتوای kana + حذف learn-card.tsx مرده) + گارد تست no-emoji؛ گیت فصل روی دیپ‌لینک ایستگاه/مکالمه.
  دروازه‌ها: typecheck + lint + vitest (28 فایل/273 تست) + eqa (37) سبز — رکورد: `agent-ctx/TASK-LEARNING-07-W3-zai.md`.

## ۲۰۲۶-۱۱-۰۵ — TASK-LEARNING-07 W4-W7 (Z.ai — writing engine + trail map + VPS deploy)

- **W4 (commit a8dc594):** موتور نوشتار مشترک (modules/writing + Hanzi Writer) با لایهٔ تحلیل هندسی اختصاصی هاناسو + ۲۳ بلوک writing-practice در Ch01 + رفع باگ واقعی mount (quiz هرگز شروع نمی‌شد) — ۳۱ تست جدید.
- **W5 (commits 57f9872+667ebf1):** نقشهٔ مسیر عمودی (بافت کاغذ، مسیر نقطه‌چین SVG، نشانگر شکل‌محور) + auto-scroll هوشمند + ۲ دور بازبینی VLM (verdict: PASS) — شواهد: agent-ctx/tl07-shots/.
- **W7 (استقرار):** بیلد image روی VPS از git-bundle (11MB) → migrate/seed → تعویض staged → health/ready/smoke ALL GREEN → رسم واقعی کانا روی learn.kotodama.ir تأیید شد → KOTODAMA دست‌نخورده (کاتینرها Up 8-50 روز، kotodama.ir 200 قبل/بعد) → rollback آماده (.env.pre-tl07-backup + imageهای قدیمی).
- نسخهٔ زنده: `https://learn.kotodama.ir` — commit `667ebf1` (شاخهٔ feat/learning-06-lesson-system، PR #115).

## ۲۰۲۶-۱۱-۰۶ — TASK-LEARNING-08 (Z.ai — deep learning experience reconstruction)

- **شروع:** Issue #116 ثبت شد. WP-1 بازیابی: PR #115 @ b21512a، ۳۰۴ تست سبز، هر ۶ بازخورد مالک (A–F) با شواهد واقعی بازتولید شد (`agent-ctx/tl08-shots/` + تحلیل VLM نقشهٔ production). Checkpoints: `ops/checkpoints/TASK-LEARNING-08/`.
- **فایل‌های هم‌نقطهٔ اعلامی (تغییر ترتیبی، تک-Agent):** `src/messages/fa.ts`، `src/modules/curriculum/content/{kana-items,chapter-kana01.stations}.ts`، `src/components/curriculum/{station-runner,exercise-session,journey-map}.tsx`، ایستگاه/نقشه/API صفحات learn — این اجرا تنها Agent فعال روی این شاخه است.

- **WP-2..WP-6 (commits 212a39c, cf74437, a42fc08, a2f7628, a865475):** KanaCard v2 (صدا-اول ۰٫۸× + تلفظ فارسی + جفت side-by-side + نوشتن درون‌کارت) + ۹۲ یادسپار بازنویسی + ۹۲ صوت کانا و ۳ خط خوش‌آمد (VOICEVOX از پیش تولیدشده روی VPS) + بلوک writing در ۲۳ ایستگاه قبل از recall + Auto-next race-safe + هویت per-browser (#109) + پایداری walk (snapshot محلی + لنگر سروری) + ماسک SVG نقشه (32 سوراخ) — چک‌پوینت‌ها: `ops/checkpoints/TASK-LEARNING-08/` (CP-01/CP-02).
- **تأیید نهایی (سشن بازیابی‌شده پس از Reset):** CI #79 روی `a865475` همهٔ جاب‌ها سبز (شامل integration PG18 واقعی + compose-smoke/دریل بکاپ) · استقرار زنده @ `a865475` (health ok) · راستی‌آمایی A–F با مرورگر واقعی روی production: صوت استریم ۲۰۰/۲۰۶ · KanaCard v2 کامل · Auto-next ~۲٫۲s · Refresh/Back → resume دقیق (۴/۱۱) · ماسک ۳۲ سوراخ در DOM · ۳۹۰px بدون overflow · kotodama.ir ۲۰۰ — شواهد: `agent-ctx/tl08-shots-prod/` (CP-03).
- **پایان مأموریت:** گزارش کامل: `ops/checkpoints/TASK-LEARNING-08/FINAL-REPORT.fa.md` · رکورد KB: `RUN-20261105-06`. PR #115 باز و clean — در انتظار بازبینی/ادغام مالک.

## ۲۰۲۶-۱۱-۲۰ — PART1 مأموریت موازی اصلاحات فصل ۰۱ (Agent دوم — شروع/اعلام هماهنگی)

- **شاخه:** `fix/chapter01-part1` (worktree مستقل؛ مبنا: `0cc2236`) → PR مستقل، بدون Merge/Deploy (ادغام با ایجنت اول).
- **اعلام هماهنگی (فایل‌های هم‌نقطه با کار ایجنت اول):** `apps/web/src/app/api/curriculum/station/route.ts` (تغییرات پیشین او: گیت Preview Draft — دست‌نخورده؛ افزودنی من: wrapper 503 ساخت‌یافته + کارت correctReading برای kana-decode) · `station-runner.tsx` (گیت‌های او حفظ؛ افزودنی من: مسیر شکست ثبت ناقص) · `exercise-session.tsx` (افزودنی: retry امن تلاش ثبت‌نشده + گیت خوانش پسا-پاسخ) · `messages/fa.ts` (یک کلید تازهٔ افزودنی) · `db/repositories/curriculum.ts` + `lib/poc/completions.ts` (افزودنی: شمارش اتمیک + retry تراکنش) — هیچ حذف یا بازنویسی‌ای از تغییرات او انجام نشده.
- **محدوده:** شش گروه اصلاح گزارش ارزیابی فصل ۰۱ (۵۰۰های station API، آوانگاری くに، ضربه‌های さ/せ، ترتیب آموزش ん، نشت پاسخ decode، شمارش یکتای واژگان) + تست‌های هدفمند فصل اول. دست‌نزدوده‌ها: فصل ۲، Lesson Engine، صوت‌ها، Preview Mode، استقرار.

## ۲۰۲۶-۱۱-۲۰ — PART2 مأموریت موازی اصلاحات فصل ۰۱ (Agent دوم — پایان)

- **شاخه:** `fix/chapter01-part2` (worktree مستقل؛ **مبنای دقیق: headِ PR #129 = `b0229dd`** — شاخهٔ Part 1 هنوز باز است و طبق قرارداد، PR جدید روی همان head بنا شد تا diff تکراری نداشته باشد) → PR مستقل با base = `fix/chapter01-part1`.
- **نُه گروه اصلاح کامل شد (الف/ب/ج/د/هـ/و/ز/ح/ط):** الف) استاندارد واحد آوانگاری فارسی (`translit-standard.ts` + اصلاح ヲ/ルロ/«یُ-یُو» + تست قفل‌کننده) · ب) ممیزی کامل «دیده‌نشده» — فقط یک مورد واقعی (warm-2 ک1) + گیت CL-13 سبز · ج) موتور FSRS زنده → **صفحهٔ `/review` واقعی** (صف/آشکارسازی/رتبهٔ زمان‌بندی) + حذف همهٔ پیام‌های «به‌زودی فعال می‌شود» (۲۵ جمع‌بندی + خانه + complete) + تست E2E ثبت/مالکیت/صف/رتبه از راه API واقعی · د) م۲ با **تابلوی واقعی منو/تابلوی فروشگاه** (بلوک جدید `realworld-board`) — همهٔ واژه‌های ارزیابی‌شونده قبل از تمرین روی تابلو با سرنخ هستند · هـ) ترکیب خارجی: ۶ تمرین تازه (بازشناسی/خوانش/تجزیه/ساخت) + حذف برچسب‌های لودهی پاسخ + حذف تمایز f/v از راه TTS · و) **موتور محلی نام→کاتاکانا** (`kana-name.ts` — بدون سرویس خارجی) + بلوک `name-katakana` با هر هفت الزام مالک (ورودی دو الفبا، پیشنهاد مورا-به-مورا، اصلاح‌پذیری، سینی کارت با تکرار و کارت تله، نردبان سرنخ، چارچوب غیرمقصر) · ز) دریل اختیاری با **انتخاب‌گر واقعی چهار حالت** (هیراگانا/کاتاکانا/دوخط/جفت‌های شبیه — بلوک `drill-menu`، پرش اشاره‌گر فقط-موقعیت) · ح) فیدبک بازشناسیِ ۱۲۶ آیتم عمومی → اختصاصی از رجیستری تدریس + توضیح おなまえ **پیش از** نخستین کاربرد · ط) باگ NOTE-BUG1 h0 (دورزدن جمع‌بندی از صفحهٔ مکالمه) بسته شد با لنگر `progress` + دیپ‌لینک `?block=`؛ **G1 واقعاً در مسیر اجرا** (CTA پایانی آخرین ایستگاه core مستقیم به /assessment)؛ پست‌کارتِ «پیام دوست» واقعی در m1.
- **اعلام هماهنگی (فایل‌های هم‌نقطه):** `messages/fa.ts`، `station-runner.tsx`، `client-transport.ts`، `types.ts`، محتوای فصل ۱ (`chapter-kana01.*`، `kana-teaching.ts`)، `anchor-dialogue-experience.tsx`، `app/page.tsx`، `complete/page.tsx`، `t29-release-hardening.spec.ts` (گارد F1 با واقعیت تازه به‌روز شد) — هیچ فایلی از فصل ۲/مکالمه/صوت/Preview/امنیت دست نخورد (راستی‌آزمایی: diff شاخه). کار ایجنت اول (PR #129) **دست‌نخورده**؛ سه commit تازهٔ main دیگر (seed-curriculum) هم‌نقطه نیستند.
- **دروازه‌ها:** vitest 931/931 سبز (۵ فایل تست تازهٔ Part-2: translit/fsrs/realworld/name/full-walk) · typecheck سبز · lint سبز · `pnpm build` سبز · EQA/CL gates (CL-02..17، h25، h27) سبز · **ناوبری واقعی مرورگر:** h0 (مرحلهٔ ۳/۳ رندر شد)، ساخت نام «Maryam» (پیشنهاد→سینی→نردبان سرنخ→موفق)، ورودی «مریم» با یادداشت صداقت، تابلوی منوی م۲، انتخاب‌گر دریل، `/review` خالی→۵ کارت→رتبه‌دهی→زمان‌بندی تازه، CTA خانه با شمار واقعی. رکورد: `ops/runs/RUN-20261120-PART2-CH01-IMPROVEMENTS.md`.
- **قرارداد ادغام:** این PR فقط بعد از/روی PR #129 ادغام شود (base = شاخهٔ Part 1)؛ Deploy ممنوع تا بازبینی سازگاری دو مأموریت.

## ۲۰۲۶-۱۱-۲۰ — PART2 (ادامه — تحویل: push + PR #130 + CI سبز)

- **PR #129 در لحظهٔ push دوباره راستی‌آزمایی شد:** همچنان OPEN روی همان head `b0229dd` (بدون rebase نیاز بود) → شاخهٔ `fix/chapter01-part2` push شد و **PR #130** ساخته شد (`fix/chapter01-part2` → `fix/chapter01-part1`) با بدنهٔ کامل قالب (گروه‌ها/قرارداد ادغام/جدول Skillها): https://github.com/AbolfazlProg/hanaso/pull/130
- **رویداد صادقانه — دروازهٔ format:** باتری محلیِ اولیه `format:check` را شامل نشده بود؛ اولین اجرای CI روی head (`43a551c`) دقیقاً همان‌جا قرمز شد (۱۴ فایل). اصلاح: سوییش خالص `prettier --write` به‌صورت کامیت `style(ch01-part2)` با تریلر `hygiene-waiver:` (مسیر فرار BUG-011). یک sweep اشتباهِ مودِ فایل‌های تولیدی writing-data (build دوباره exec bit می‌زند) پیش از push گرفته و از کامیت حذف شد — مود بالادستی `100755` و blobها byte-identical با `fix/chapter01-part1` باقی ماندند.
- **دروازه‌ها بعد از فرمت‌دهی دوباره سبز شدند:** format:check ✓ · typecheck ✓ · lint ✓ · vitest 87 فایل/931/931 ✓ · build ✓.
- **CI نهایی روی `1d459bc`: کاملاً سبز** — باتری اصلی success · compose-smoke (image واقعی · مسیر pgbouncer · دریل بکاپ) success · image→GHCR در متن PR طبق قاعده skipped — رکورد: https://github.com/AbolfazlProg/hanaso/actions/runs/44782755083 · به‌روزرسانی صادقانه در RUN report (بخش «CI outcome»).
- **قرارداد ادغام بدون تغییر:** PR #130 فقط روی/بعد از PR #129 ادغام شود؛ Deploy تا بازبینی سازگاری دو مأموریت ممنوع.

## ۲۰۲۶-۱۱-۲۰ — FINAL-INTEGRATION (ادغام نهایی Part-1+Part-2 و انتشار Production — دستور مالک)

- **ادغام (PR-based، بدون force push):** PR #129 (Part-1) squash → main `3df44b1` (CI سبز). چون ریپو merge-commit ندارد و `delete_branch_on_merge` روشن است، شاخهٔ Part-1 حذف و PR #130 خودکار به main retarget شد (diff نمایشی تکراری) → **PR #130 به‌عنوان superseded بسته شد**. طبق دستور ۲.۳ مالک: شاخهٔ یکپارچهٔ تازه از main + **cherry-pick بدون تعارض همان ۱۲ کامیت Part-2** → **PR #131** (نتیجهٔ بدون-تکرار: `git diff 130d765..HEAD` فقط ۹ فایل finalization ایجنت دیگر؛ diff نسبت به main = دقیقاً ۲۵ فایل Part-2) → CI کامل سبز → squash → **main = `a7f5325`** + image→GHCR سبز.
- **گیت‌های سازگاری:** ۹۳۱/۹۳۱ تست (هر دو مأموریت هم‌زمان) · typecheck/lint/format/build سبز · تست مرورگر واقعی: حلقهٔ کامل FSRS (ثبت h0/h1 از API واقعی → «۵ کارت» → آشکارسازی → رتبه‌دهی → ۲/۵ — **۸/۸**)، لنگر CTA مکالمهٔ h0 (**۳/۳**)، fail-closed بودن preview بدون feature-flag، بدون نمرهٔ عددی در همهٔ سطوح learner، پیام‌های صادقانهٔ فارسی (`station/no_graded_answers`) · CI روی `a7f5325`: باتری اصلی + compose-smoke + image→GHCR همگی سبز.
- **انتشار Production از طریق Web Terminal (ops.hanaso.ir، طبق دستور مالک):** بکاپ امنیتی pre-deploy (pg_dump فقط-خواندنی 669,595 بایت + کپی .env در `/root/hanaso-backups/`) → اسکریپت staged-swap با الگوی `deploy-c9f74d4.sh`، انتقال base64 شش‌قطعه‌ای با **پین SHA-256 روی سرور** (`723b0cea…` برابر پین محلی) → pull image CI از GHCR (tag = SHA دقیق) → تعویض فقط خط image در .env (**UNLOCK_ALL_MODE=1 مالک دست‌نخورده**) → migrate one-shot → recreate web+worker (**postgres/pgbouncer دست‌نخورده**) → health gate → **NEW SHA LIVE** → پروب‌های ادغام → زنجیرهٔ rollback چهار تگی حفظ شد (`a7f5325/c9f74d4/b46b948/e2f05c0`).
- **راستی‌آزمایی پس از انتشار از بیرون:** `hanaso.ir/api/health` → `commit: a7f5325…` · ready = DB ok (PG 18.6) · /learn /review / همه ۲۰۰ · `/api/review/queue` → `FSRS-6 · integrated · dueCount:0` (صف صادقانه) · **هیچ دادهٔ واقعی کاربر تغییر نکرد** (فقط dump خواندنی).
- **یادداشت محیطی (پیشینه‌ای، نه ناشی از این deploy):** `learn.kotodama.ir` و `kotodama.ir` به IP سرور قدیمی اشاره می‌کنند که پاسخ نمی‌دهد؛ production زنده `hanaso.ir` است — برای مالک در رکورد ثبت شد. رکورد کامل: `ops/runs/RUN-20261120-FINAL-INTEGRATION.md`.

## ۲۰۲۶-۱۸-۱۲ — GRAMMAR-SPLIT (Z.ai — تفکیک کارت تجمیعی ですか/ですね در Production)

- **دیسکاوری:** origin/main از کلون محلی جلوتر بود (مأموریت grammar-srs منتشرشده h40-r01)؛ کلون sync شد و کار روی معماری زنده انجام شد (نسخهٔ محلی قدیمی در شاخهٔ local backup نگه داشته شد، push نشد).
- **اصلاح:** خوشهٔ ادغامی `gr-desu-qa` («ですか / ですね») به دو کارت مستقل تفکیک شد — `gr-desu-qa` (AはBですか، ایستگاه ۰۵) و `gr-desune` (Aですね، ایستگاه desune)؛ پروندهٔ کامل سه‌وجه + شناسهٔ FSRS جدا برای هرکدام.
- ** انتشار:** PR #300 (CI سبز) → main `28e42038` → production-deploy `1.1.0-hanaso41-r01` (apply_sql=0020) → GHCR + Release manifest → اعمال روی VPS از ترمینال مدیریتی بدون SSH (tier-1/tier-2a سبز).
- **دیتابیس:** `ops/sql/0020` در مسیر استاندارد — کارت تجمیعی (۲ engine + ۶ legacy + ۴ session پین‌شده) reset شد؛ چهار خوشهٔ دیگر دست‌نخورده.
- **QA واقعی:** API (register + پیمایش ۲۸ ایستگاه + backfill grammarAlready:6 + قرارداد submit: applied/duplicate/unknown) و مرورگر سه‌دوره‌ای روی hanaso.ir — هر سه وجه (یادآوری/ترجمه/جای‌خالی) برای هر دو کارت، ۱۶/۱۶ + ۱۰/۱۰ PASS؛ هیچ کارت ادغامی. حکم عمومی: PUBLIC DOWN طبقه‌بندی‌شده (خط مقدم مشترک — حادثهٔ مستقل).
- **رکورد:** `ops/checkpoints/grammar-split-2026-12/` (CURRENT_STATE + FINAL-REPORT + evidence).

## ۲۰۲۶-۱۲-۱۹ — IDIOM-REVIEW (Z.ai — سیستم یادگیری و مرور اصطلاحات ژاپنی)

- **شاخه:** `feat/idiom-review-system` (از `origin/main` @ `b32eeb0`) — بدون شاخهٔ موازی قدیمی، بدون force push.
- **معماری:** `IdiomTarget` + دقیقاً دو وجه (`ja-meaning` / `meaning-ja`) روی **یک** Review Item/FSRS؛ موتور `idiom-srs` روی همان `mode-engine` عمومی (بدون موتور مرور/زمان‌بندی جداگانه). Migration افزودنی `0020_idiom_srs` (cards + revlogs، PK `(user, idiom)`، بدون جدول facet).
- **تولید خودکار:** اسکیمای درفت `engineIdiomSchema` + `chapter.idioms` + `idiomTargetIds` → compile → بلوک `idiom-card` → تکمیل ایستگاه → enroll idempotent؛ backfill برای یادگیرندگان قبلی. Validator های `L-DOMAIN`، `IDIOM-DOSSIER`، `IDIOM-STATION`، P1/P2 (plan.idioms) و Content Studio (`reference/idioms.md` + digest) هماهنگ شدند؛ pack ch02 بازتولید و `IMPORT-READY` (31 station / 135 exercise).
- **محتوا:** سه اصطلاح واقعی در `first-meeting-01` (猫の手も借りたい / 一石二鳥 / 七転び八起き) در ایستگاه اختیاری `stn-fm01-opt-idioms`؛ بدون ادعای صوت/منشأ جعلی.
- **دروازه‌ها:** typecheck ✓ · unit ۱۵۴ فایل/۱۷۶۴ تست ✓ · PG واقعی ۱۸ فایل/۱۰۵ ✓ (idiom-srs.spec) · EQA PASS · lint/format/build ✓ · Content pack IMPORT-READY.
- **QA مرورگر واقعی (PG محلی):** ۳ کارت ثبت شد؛ `ja-meaning` عبارت+خوانش بدون معنی؛ `meaning-ja` فقط سرنخ فارسی و بدون هیچ نشت عبارت/خوانش/aria/title؛ پشت کارت بدون اسکرول داخلی (574px)؛ rating → revlog دوم و reps 2؛ Skip و Refresh بدون تغییر FSRS و با همان وجه.
- **مستندات:** `docs/lesson-engine/IDIOM-REVIEW.md` + `ops/checkpoints/idiom-review-2026-12/`.
- **بعدی:** commit → push → PR → CI سبز → merge/انتشار فقط با مسیر استاندارد GHCR/apply-release (تصمیم مالک).

## ۲۰۲۶-۱۲-۱۹ (بعدازظهر) — PRE-RELEASE REVIEW FIXES (Z.ai — اصلاح نهایی موتور مرور و تجربهٔ کاربری پیش از انتشار)

- **شاخه:** ادامهٔ `feat/idiom-review-system` / PR #303 — بدون شاخهٔ موازی، بدون بازنویسی کار قبلی.
- **۱. بازیابی قانون نمایش کانجی:** قانون قدیمی در `git show cd82171:…/word-form.ts` پیدا شد (فرم کانا تا آموزش همهٔ کانجی‌های واژه). قانون به ماژول خالص `curriculum/knowledge/word-display.ts` منتقل و در کامپوننت مشترک `WordFormText` تثبیت شد — جلو/پشت کارت واژگان، کارت آموزش ایستگاه و مخزن همگی از همان یک قانون استفاده می‌کنند؛ فوریگانا پیش‌فرض مخفی + تاگل با کلیک روی خود واژه؛ معیار = وضعیت آموزشی (ایستگاه‌های کامل‌شده)، نه تسلط FSRS.
- **۲. تکمیل اصطلاحات:** سه سرنخ تولید موقعیتی (نه معادل کوتاه)، قواعد اعتبارسنجی هر دو لایه (≥۴۰ نویسه، «؟»، عدم ترجمهٔ خام، بدون نشت)، چیپ دسته (Idiom/Proverb/Yojijukugo) و پشت کارت با اطلاعات ضروری بدون اسکرول.
- **۳. چیدمان موبایل:** در سطح مشترک — استیج Review All گرید شد تا کارت فضا را پر کند و دکمه‌ها پایین بنشینند؛ Padding موبایل = نوار ناوبری + Safe Area. فاصلهٔ دکمه‌ها تا ناوبری از ۵۴px به ۲۲px رسید (۳۶۰×۶۴۰، ۳۶۰×۵۶۸، ۳۹۰×۸۴۴، ۴۱۲×۹۱۵ همه بدون هم‌پوشانی؛ دسکتاپ بدون Regression).
- **۴. مخزن کارت‌ها:** رجیستری واحد `library-categories.ts` — تب‌ها/شمارنده‌ها از موتورهای واقعی (کانا ۵، واژگان ۹، کانجی ۲، گرامر ۱، اصطلاحات ۳، عبارت ۱)، لیست عمومی مشترک با پیش‌نمایش وجه‌ها؛ هیچ «به‌زودی» برای دستهٔ پیاده‌شده نماند.
- **۵. متن راهنمای مرور:** متن مصوب مالک با ساختار خوانا جایگزین شد و با رفتار واقعی Queue/FSRS/Facet/Counter تطبیق داده شد.
- **دروازه‌ها:** typecheck/lint/format ✓ · unit ۱۵۶ فایل/۱۷۷۵ ✓ · EQA ۵۷ ✓ · PG واقعی ۱۸ فایل/۱۰۵ ✓ · build ✓ · Browser QA واقعی با ۱۶ اسکرین‌شات قبل/بعد (`download/qa-release/`).
- **محدودیت انتشار:** طبق دستور مالک — PR ادغام نشد و Production منتشر نشد؛ فقط commit/push + CI. رکورد: `ops/checkpoints/pre-release-review-fixes-2026-12/`.

## ۲۰۲۶-۱۲-۳۱ (شب) — MISSION 5: CHAPTER 2A «پیش در خانهٔ یامادا: اشاره‌گرها» (Z.ai — تولید واقعی با Skill تألیف فصل)

- **شاخه:** `feat/lesson-engine-n5-lesson-02a` (از main) — جایگزینی پیش‌نویس ناموفق درس ۲ با فصل 2A؛ نیمهٔ خانواده/شمارش → فصل 2B (بعدی).
- **فایل‌های هم‌نقطهٔ هماهنگی که این شاخه لمس می‌کند (اعلام قبلی):** `apps/web/src/modules/lesson-engine/compile.ts` (ترتیب ایستگاه از ۱ — قرارداد Gate P2)، `apps/web/src/modules/curriculum/content/eqa-waivers.ts` (بازنشستن معافیتِ پیش‌نویس قبلی)، `apps/web/src/modules/audio/content/voices.yaml` (speakerStyleId راج = ۱۳)، `apps/web/public/audio/dialogues/manifest.json`، `ops/reports/knowledge-registry.snapshot.json`، `ops/reports/pronunciation-inventory.json`. هیچ Agent دیگری هم‌زمان روی این فایل‌ها کار نکند.
- **دروازه‌ها:** `pnpm verify` سبز (format · lint · stylelint · typecheck · unit ۲۵۴۳ · build · fonts · smoke · secret scan) · `test:eqa` ۵۷/۵۷ · گیت‌های نویسنده و EQA سبز · تأیید سه بازبین مستقل (round 11: A گذر · B ۹۲ · C ۹۲).
- **تصمیم مالک لازم:** استثنای W-01 (بانک دروازه ۱۴ آیتم در برابر راهنمای ۸–۱۲) — تأیید در PR.
- **بعدی:** Issue → PR → CI → استقرار با workflow رسمی → مرور مرورگر در Production با حساب تست (تصمیم مالک).
