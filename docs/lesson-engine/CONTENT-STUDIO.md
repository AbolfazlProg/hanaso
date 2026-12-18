# HANASO — Content Studio (Export / Pack / Import-Validator)

> ابزار رسمی خروجی‌گیری، بسته‌بندی و اعتبارسنجی محتوای فصل. این ابزار **منبع استاندارد آموزشی نیست**؛
> استاندارد در `docs/pedagogy/HANASO-PEDAGOGICAL-STANDARD.md` است و محتوا باید پیش از Export با آن سازگار شود.

## ۱. جایگاه در فرایند

```text
Can-do/نقشهٔ دانش → Authoring → Export رسمی → validate-pack → QA → انتشار
```

Content Studio فقط بعد از عبور از Can-do، نقشهٔ ایستگاه‌ها و ماتریس پوشش اجرا می‌شود.
Digest و Payload فقط از این ابزار تولید می‌شوند؛ دست‌کاری مستقیم فایل خروجی ممنوع است.

## ۲. فرمان‌ها

```bash
cd apps/web

# ۱) استخراج واقعی محتوای مخزن (content-as-code)
corepack pnpm exec tsx scripts/content-studio/extract-chapter.ts

# ۲) تولید بستهٔ Markdown از snapshot
corepack pnpm exec tsx scripts/content-studio/generate-pack.ts

# ۳) اعتبارسنجی round-trip + EQA واقعی
corepack pnpm exec tsx scripts/content-studio/validate-pack.ts \
  ../../ops/content-studio/ch02/pack/HANASO-CHAPTER-02-CONTENT-PACK.md \
  --report /tmp/pack-report.json
```

## ۳. قرارداد بسته

- هر Exercise در بلوک YAML با هدر `ex:<exerciseId>` قرار می‌گیرد.
- فیلدهای محافظت‌شده: `id`, `type`, `targetSkill`, `targetConcept`, `assessesConcepts`,
  `lineRef`, `audio`, `audioLineRef`, `production`, `assessmentRole`, `referenceBlockId`.
- فیلدهای قابل ویرایش: `promptFa`, `promptJa`, گزینه‌ها، `feedback`, `difficulty`, …
- `op`: `keep` / `revise` / `replace` / `add` / `delete`.
- شناسهٔ `new-*` فقط با `op: add`؛ شناسهٔ نهایی در زمان اعمال ساخته می‌شود.
- `validate-pack` باید `IMPORT-READY` و `payloadEqual=true` بدهد.

## ۴. نوع تمرین `open-production`

برای فعالیت تولید آزاد:

```yaml
type: open-production
promptFa: '...'
production:
  scenarioFa: '...'
  modelAnswerJa: '...'
  modelAnswerFa: '...'
  checklistFa: ['...', '...']
  hintFa: '...'
```

قرارداد:

- `modelAnswerJa/Fa` و `checklistFa` محافظت‌شده‌اند؛ فقط بعد از تلاش واقعی به کلاینت می‌رسند.
- Renderer واقعی `OpenProductionExercise` جای چیدن قطعه را گرفته است؛ ادعای تصحیح خودکار ندارد.
- `produce-template` فقط تولید هدایت‌شده است و نباید «تولید آزاد» معرفی شود.

## ۵. Gateهای پذیرش

| Gate            | معیار                                              |
| --------------- | -------------------------------------------------- |
| Export          | بدون خطا؛ snapshot از محتوای واقعی                 |
| `validate-pack` | `IMPORT-READY`، صفر خطا/هشدار، `payloadEqual=true` |
| EQA             | صفر خطای بدون معافیت                               |
| Runtime         | تست‌های Renderer/مرورگر سبز                        |
| انسانی          | بازبینی ژاپنی/فارسی و آزمون زبان‌آموز مبتدی        |

## ۶. محدودیت‌ها

- Pack برای **ویرایش محتوای موجود** طراحی شده است؛ افزودن/حذف ایستگاه نیازمند Gate P1 مجدد و بازتولید Pack است.
- تغییر دستی Digest یا Import فایل با Digest قدیمی ممنوع است.
- Pack سبز به معنی کیفیت آموزشی نیست؛ QA انسانی الزامی است.
