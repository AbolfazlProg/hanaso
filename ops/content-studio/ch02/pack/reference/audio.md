---
schemaVersion: 1
doc: reference-audio
chapter: first-meeting-01
---

# مرجع صوت (صادقانه — صوت واقعیِ commit‌شده فقط این‌هاست)

## صوت مستقل واژه‌ها (11 از ۱۱ واژه)

| شناسه | متن spoken | واژه | واحد | صدا | اعتبارسنجی | مسیر |
| ----- | ---------- | ---- | ---- | --- | ---------- | ---- |
| `wa-fm01-watashi` | わたし | `voc-watashi` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-watashi.opus` |
| `wa-fm01-san` | さん | `voc-san` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-san.opus` |
| `wa-fm01-nihonjin` | にほんじん | `voc-nihonjin` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-nihonjin.opus` |
| `wa-fm01-chuugokujin` | ちゅうごくじん | `voc-chuugokujin` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-chuugokujin.opus` |
| `wa-fm01-daigaku` | だいがく | `voc-daigaku` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-daigaku.opus` |
| `wa-fm01-sensee` | せんせい | `voc-sensee` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-sensee.opus` |
| `wa-fm01-anokata` | あのかた | `voc-anokata` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-anokata.opus` |
| `wa-fm01-iranjin` | イランじん | `voc-iranjin` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-iranjin.opus` |
| `wa-fm01-kankokujin` | かんこくじん | `voc-kankokujin` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-kankokujin.opus` |
| `wa-fm01-kara` | から | `voc-kara` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-kara.opus` |
| `wa-fm01-kimashita` | きました | `voc-kimashita` | word | VOICEVOX:ぞん子 | asr-verified | `/audio/words/wa-fm01-kimashita.opus` |

## صوت خطوط مکالمه

| خط | متن | صدا | اعتبارسنجی |
| -- | --- | --- | ---------- |
| `s-first-meeting-01-l1` |  |  | ? |
| `s-first-meeting-01-l10` |  |  | ? |
| `s-first-meeting-01-l11` |  |  | ? |
| `s-first-meeting-01-l12` |  |  | ? |
| `s-first-meeting-01-l13` |  |  | ? |
| `s-first-meeting-01-l13-co` |  |  | ? |
| `s-first-meeting-01-l2` |  |  | ? |
| `s-first-meeting-01-l3` |  |  | ? |
| `s-first-meeting-01-l4` |  |  | ? |
| `s-first-meeting-01-l5` |  |  | ? |
| `s-first-meeting-01-l6` |  |  | ? |
| `s-first-meeting-01-l7` |  |  | ? |
| `s-first-meeting-01-l8` |  |  | ? |
| `s-first-meeting-01-l9` |  |  | ? |

## قواعد صدا برای مدل نویسنده

- صدای جمله یا خط مکالمه هرگز جای صوت مستقل واژه استفاده نمی‌شود (واحد صوت باید با واحد آموزش برابر باشد).
- `413` صوت hostword (جفت‌های کمینهٔ کانا) موجود است — شناسه‌ها: あう, あおい, あさ, あした, あつい, あなた, あの, あのかたは どなたですか。…
- خطوط بدون صوتِ واقعی: فقط با Placeholder صادقانه گزارش شوند. تولید صوت روی VPS/Production ممنوع؛ فایل نهایی فقط از Runner خارجی و وارد مخزن.
