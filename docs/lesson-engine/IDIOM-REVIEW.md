# IDIOM-REVIEW — سیستم یادگیری و مرور اصطلاحات ژاپنی

> مأموریت ۲۰۲۶-۱۲-۱۹ — «یک اصطلاح، یک Review Item، دقیقاً دو وجه، یک FSRS»
>
> سند معماری و گزارش نهایی. مسیر اجرا: Content Studio / Lesson Engine →
> Idiom Target → Review Item (دو وجه) → FSRS واحد → Review Engine موجود.

## ۱. معماری نهایی Idiom Target

هر اصطلاح یک **Idiom Target** مستقل با شناسهٔ پایدار `idi-...` است. مدل
محتوایی در `curriculum/types.ts` (`IdiomItem`) و در اسکیمای نویسندگی
`lesson-engine/types.ts` (`engineIdiomSchema`) تعریف شده است:

| فیلد                   | توضیح                                                                |
| ---------------------- | -------------------------------------------------------------------- |
| `id`                   | شناسهٔ پایدار محتوا؛ همان شناسهٔ Review Item                         |
| `expressionJa`         | عبارت اصلی ژاپنی                                                     |
| `readingKana`          | خوانش کامل کانا                                                      |
| `termFurigana?`        | DSL فوریگانای گروهی روی عبارت                                        |
| `category`             | `kanyoku` (慣用句) / `kotowaza` (ことわざ) / `yojijukugo` (四字熟語) |
| `meaningFa`            | معنی اصطلاحی (مفهوم واقعی)                                           |
| `literalMeaningFa?`    | معنی تحت‌اللفظی، فقط وقتی مفید است                                   |
| `persianEquivalentFa?` | معادل طبیعی فارسی                                                    |
| `explanationFa`        | توضیح آموزشی مفهوم                                                   |
| `usageContextFa?`      | موقعیت‌های مناسب استفاده                                             |
| `registerFa?`          | سطح زبان (رسمی/محاوره‌ای/ادبی…)                                      |
| `nuanceFa?`            | ظرافت معنایی و بار احساسی                                            |
| `grammarPatternFa?`    | ساختار و نحوهٔ نشستن در جمله                                         |
| `examples`             | مثال‌های طبیعی ژاپنی + خوانش + ترجمهٔ فارسی                          |
| `commonMistakesFa?`    | خطاهای رایج                                                          |
| `lineRef?`             | خط مکالمهٔ منبع (فقط اگر واقعاً در مکالمه هست)                       |
| `sourceRef?`           | provenance؛ منشأ تاریخی بدون منبع معتبر ادعا نمی‌شود                 |
| `wordAudio?`           | شناسهٔ دارایی صوتی مستقل (نبود → بدون دکمه، صادقانه)                 |
| `review`               | دو وجه: `jaToMeaning` (اختیاری) و `meaningToJa.promptFa` (اجباری)    |

قواعد کیفیت: همهٔ فیلدها برای همهٔ اصطلاحات اجباری نیستند؛ ولی هر اصطلاح
منتشرشده باید `expressionJa`، `readingKana`، `meaningFa`، `explanationFa`،
حداقل یک مثال و **سرنخ فارسی وجه تولید** را داشته باشد. سرنخ تولید نباید
هیچ متن ژاپنی، خودِ عبارت یا خوانش را داشته باشد (گیت سختی در
`curriculum/validation.ts` و `lesson-engine/validate.ts`).

## ۲. ساختار Review Item و دو Facet

هر Idiom Target **دقیقاً**:

- یک **Review Item** دارد (کلید: `(user_id, idiom_id)`)؛
- **دو Review Facet** دارد:
  - **A. `ja-meaning` (Japanese → Meaning)** — جلو: عبارت + خوانش؛ پرسش:
    «این اصطلاح چه مفهومی دارد؟»؛ پاسخ: معنی اصطلاحی.
  - **B. `meaning-ja` (Meaning → Japanese)** — جلو: **فقط سرنخ فارسی**؛
    زبان‌آموز عبارت ژاپنی را از حافظه تولید می‌کند. عبارت و خوانش در DOM
    این وجه نیستند (نه متن، نه `aria-label`، نه `title`، نه `data-*`).
- هیچ وجه سومی (Cloze/Fill/Context/Grammar/Dialogue) ساخته نمی‌شود؛ مثال‌ها
  و موقعیت کاربرد فقط محتوای پشت کارت‌اند.
- پشت کارت: پاسخ وجه جاری + عبارت/خوانش + معنی تحت‌اللفظی/معادل +
  توضیح/کاربرد/سطح/ظرافت/الگوی کاربرد + مثال‌ها + اشتباه‌های رایج + صوت
  (اگر دارایی باشد). جزئیات بلند در `<details>` است تا پشت کارت روی
  موبایل بدون اسکرول داخلی جا شود.

## ۳. یکپارچگی با FSRS و Review Engine

- **یک کارت** با `app.idiom_srs_cards` (یک ردیف per learner/idiom) و
  **یک FSRS** (`card` jsonb از ts-fsrs) و **یک due date**.
- `applyIdiomSrsReview` → همان `applyModeReview` عمومی
  (`modules/review/mode-engine.ts`)؛ هر پاسخ دقیقاً یک‌بار کارت را جلو
  می‌برد. Again کارت را وارد Relearning می‌کند، نه کارت دوم.
- تاریخچهٔ هر وجه فقط `mode_stats` jsonb است (زیراطلاعات کارت)؛ هیچ ردیف
  مستقل برای وجه‌ها وجود ندارد.
- صف: `buildIdiomSrsQueueWithCount` → **یک ورودی per idiom per due occasion**؛
  وجهِ سروشده فیلد transient است، نه هویت.
- `Skip` هیچ FSRS/تاریخچه/وجهی را تغییر نمی‌دهد؛ کارت به انتهای همان
  session برمی‌گردد و **همان وجه** دوباره سرو می‌شود (selector تابع خالص
  وضعیت کارت است). Flip/Refresh/ورود مجدد هم همین‌طور.
- API: `POST /api/review/idiom` با `{idiomId, mode, rating, clientReviewId}`
  (idempotent روی `clientReviewId`)؛ صفحه: `/review/idiom` (فیلتر همان
  session واحد Review All).

### انتخاب وجه (Coverage → Adaptive)

1. **دو مرور اول**: چرخش متوالی `ja-meaning` → `meaning-ja` (ترتیب
   canonical؛评分 در coverage انتخاب را bias نمی‌کند). یک Again طبق قانون
   FSRS همان وجه را در گام یادگیری تکرار می‌کند.
2. **از مرور سوم**: `predictNextIdiomMode` → `selectAdaptiveMode` بر اساس
   ضعف واقعی هر وجه: Again ↑ زیاد، Hard ↑ کمتر، Good ↓ کم، Easy ↓ بیشتر،
   با starvation guard (هیچ وجهی حذف دائمی نمی‌شود).
3. اگر زبان‌آموز معنی را می‌داند ولی در تولید عبارت ضعیف است، وجه
   `meaning-ja` بیشتر سرو می‌شود؛ اگر در تشخیص معنی ضعیف است،
   `ja-meaning` بیشتر. (تست ⑤/⑥ این را می‌سنجد.)

## ۴. یکپارچگی خودکار با Content Studio / Lesson Engine

- **تعریف در draft**: `chapter.idioms[]` با اسکیمای `engineIdiomSchema`؛
  ایستگاه با دامنهٔ `idiom` و `idiomTargetIds` (حداکثر ۴).
- **کامپایل**: `compileEngineChapter` هر اصطلاح را verbatim به
  `IdiomItem` runtime می‌برد و بلوک `idiom-card` تولید می‌کند
  (`C-IDIOM-TARGET` اگر هدف اعلام‌شده در draft نباشد). `objectiveCode`
  ایستگاه = شناسهٔ اولین اصطلاح.
- **Validator درفت**: `L-DOMAIN` (dossier کامل، سرنخ تولید بدون لو رفتن،
  هر اصطلاح فقط یک ایستگاه، `idiomTargetIds` فقط در ایستگاه idiom)؛
  `L-PREREQ-SURF` گلیف‌های عبارت/خوانش را ثبت می‌کند.
- **Validator محتوای منتشرشده**: `IDIOM-DOSSIER` و `IDIOM-STATION` در
  `curriculum/validation.ts` (هر اصطلاح دقیقاً یک `idiom-card`، بدون
  کارت یتیم، سرنخ تولید فارسی و بدون ژاپنی).
- **Gate P1/P2**: `plan.idioms` + `plannedIdiomSchema` + `P1-MAP`؛
  `G2-PLAN/G2-COMPLETE` برای اصطلاحات و ایستگاه اختصاصی.
- **تولید خودکار Review Item**: با تکمیل ایستگاه idiom، همان مسیر
  تکمیل ایستگاه، کارت‌های اصطلاح را از طریق `getIdiomSrsStore().enroll`
  (idempotent روی `(user, idiom)`) می‌سازد. `backfillReviewEnrollments`
  همین کار را برای یادگیرندگان قبلی انجام می‌دهد؛ re-run کارت تکراری
  نمی‌سازد و schedule موجود را reset نمی‌کند.
- **تغییر محتوا**: resolver در زمان خواندن از content registry می‌خواند؛
  شناسه پایدار است، پس وضعیت یادگیری کاربر حفظ می‌شود.
- **Content Studio**: snapshot/digest شامل idioms؛ `reference/idioms.md`
  تولید می‌شود؛ pack regeneration با `extract-chapter` + `generate-pack`
  انجام شد و `validate-pack` → `IMPORT-READY` با 31 station / 135 exercise.

## ۵. پایگاه داده (Migration 0020)

`apps/web/db/migrations/0020_idiom_srs.sql` (journal idx 20):

- `app.idiom_srs_cards`: `user_id`, `idiom_id`, `enrolled_station`, `card`
  jsonb, `introduced_at`, `mode_stats`, `phase`, timestamps؛
  PK `(user_id, idiom_id)`.
- `app.idiom_srs_revlogs`: `client_review_id` UNIQUE، `mode`, `rating`,
  `grade`, `card_before/after`, `due_after`, `reviewed_at`؛ ایندکس‌های
  `(user_id, reviewed_at)` و `(user_id, idiom_id)`.
- افزودنی است؛ هیچ جدول/دادهٔ موجود دست نمی‌خورد. (جدول facets وجود ندارد:
  وجه‌ها mode_stats‌اند.)

## ۶. تست‌ها و QA

- **Unit**: `tests/unit/review-idiom-srs.test.tsx` (۲۷ تست: تولید/کامپایل
  درفت، دو وجه، پشت مشترک، چرخش coverage،Again/Hard/Good/Easy، انتخاب
  ضعف، یک FSRS، skip/refresh، صف واحد، قرارداد API، عدم نشت جلو، کارت
  آموزشی) + `content-contract` R18 + queue/backfill/schema.
- **PostgreSQL**: `tests/integration-pg/idiom-srs.spec.ts` (۴ تست: یک
  ردیف/یک کارت، revlog وجه، idempotency، coverage بدون تغییر schedule،
  هم‌خوانی API و store).
- **EQA**: PASS (۰ خطا؛ هشدارهای بازبینی انسانی موجود در فصل‌های کانا
  بدون تغییر).
- **Build**: `next build` موفق.
- **Browser QA (واقعی، Chromium headless, 390×844 و دسکتاپ)**:
  - تکمیل ایستگاه → ۳ کارت `idiom_srs_cards` ثبت شد.
  - وجه اول `ja-meaning`: عبارت + فوریگانا + خوانش، بدون معنی.
  - وجه `meaning-ja`: فقط سرنخ فارسی؛ DOM جلو هیچ `一石二鳥` /
    `いっせきにちょう` / `aria-label` / `title` ندارد.
  - پشت کارت: پاسخ + dossier؛ `scrollHeight == clientHeight` (بدون
    اسکرول داخلی) در موبایل.
  - Rating: `good` روی `meaning-ja` → revlog دوم، `reps` ۱→۲؛ یک کارت.
  - Skip با کشیدن کارت: toast رد شد، revlogs بدون تغییر، همان وجه.
  - Refresh: همان وجه، revlogs بدون تغییر.
  - صوت: دارایی مستقلی برای اصطلاحات نمونه وجود ندارد؛ هیچ دکمهٔ
    ساختگی نمایش داده نمی‌شود (سیاست AUDIO-UNIT: جایگزینی با صوت مکالمه
    ممنوع). مسیر صوت در resolver/back آماده است.

## ۷. وضعیت انتشار

- شاخه: `feat/idiom-review-system` (از `origin/main`).
- تغییرات فقط از طریق PR؛ CI باید سبز باشد. انتشار Production فقط از
  مسیر استاندارد `GitHub → Actions → GHCR → apply-release` مجاز است و در
  این سند ادعا نمی‌شود (اعمال آن تصمیم مالک است).

## ۸. نقشهٔ فایل‌های کلیدی

- Content: `src/modules/curriculum/types.ts`, `content/chapter-fm01.items.ts`,
  `content/chapter-fm01.v3.stations.ts`, `content/index.ts`
- Engine: `src/modules/idiom-srs/{scheduler,resolve,store}.ts`
- DB: `db/schema/app.ts`, `db/migrations/0020_idiom_srs.sql`
- Queue/session/UI: `modules/review/{all-queue,unified-queue,stats,backfill}.ts`,
  `app/review/session-view.ts`, `app/review/all/all-review-runner.tsx`,
  `app/review/idiom/*`, `components/review-card/idiom-back.tsx`
- Teaching: `components/curriculum/idiom-card.tsx`, `station-runner.tsx`
- API: `app/api/review/idiom/route.ts`, `app/api/curriculum/station/route.ts`
- Lesson engine: `types.ts`, `compile.ts`, `validate.ts`, `lifecycle.ts`,
  `plan-types.ts`, `plan-validate.ts`
