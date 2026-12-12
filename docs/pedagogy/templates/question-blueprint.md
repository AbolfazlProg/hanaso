# قالب یک سؤال — HANASO-PEDAGOGICAL-STANDARD v1.0.0

> هر سؤال فقط یک مهارت را می‌سنجد. این قالب را برای هر تمرین پر کن.

## ۱. قرارداد سؤال

```yaml
assessment:
  id: "<official-exercise-id>"
  renderer: "<supported-renderer>"
  assesses: []
  prerequisites: []
  promptFa: "<دستورالعمل روشن>"
  stimulus: "<متن/صوت/تصویری که واقعاً موجود است>"
  correctResponse: "<پاسخ یا مجموعهٔ پاسخ‌های پذیرفتنی>"
  distractors:
    - option: "<گزینهٔ غلط محتمل>"
      misconceptionFa: "<چرا یک مبتدی آن را انتخاب می‌کند>"
  feedback:
    f1Fa: "<سرنخ بدون لو دادن پاسخ>"
    f2HintFa: "<راهنمایی مشخص‌تر بدون پاسخ کامل>"
    f3ExplainFa: "<پاسخ و دلیل>"
  evidenceType: "recognition|discrimination|retrieval|guided-production|independent-production|listening"
```

## ۲. چک‌لیست

- [ ] سؤال دقیقاً یک مهارت را می‌سنجد.
- [ ] همهٔ دانش لازم (متن، گزینه‌ها، Hint، Feedback، محرک) قبلاً آموزش داده شده.
- [ ] فقط یک پاسخ درست یا محدودهٔ پاسخ پذیرفتنی روشن.
- [ ] گزینه‌های غلط خطاهای محتمل‌اند، نه مسخره/نامرتبط.
- [ ] F1/F2 پاسخ را لو نمی‌دهند؛ F3 پاسخ و دلیل را می‌دهد.
- [ ] نوع تمرین با توانایی واقعی Renderer منطبق است.
- [ ] `produce-template` تولید آزاد نیست؛ فقط تولید هدایت‌شده.
- [ ] `open-production` فقط با Renderer واقعی و بدون ادعای تصحیح خودکار.
- [ ] صوت با واحد سنجیده‌شده یکی است: واژه → صدای مستقل واژه؛ جمله → صدای جمله.
- [ ] هیچ صدا، تحلیل تلفظ یا امتیازدهی ساختگی نیست.
