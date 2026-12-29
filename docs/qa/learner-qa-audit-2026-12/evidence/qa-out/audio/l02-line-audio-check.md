# Lesson 2 line audio check (2026-12-30)

Files: GET https://hanaso.ir/poc-audio/s-n5-lesson-02-l{1..11}.wav — all HTTP 200, 11 distinct md5, 22050 Hz mono.

| line | duration | zero-crossings/s | peak Hz (mid-window) | ASR (z-ai)                                                                       |
| ---- | -------- | ---------------- | -------------------- | -------------------------------------------------------------------------------- |
| l1   | 1.02s    | 269              | ~1049                | 嗯嗯嗯嗯嗯                                                                       |
| l3   | 2.50s    | 269              | ~1052                | 呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜 |
| l5   | 2.50s    | 269              | ~1002                | 呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜 |
| l11  | 2.50s    | 269              | ~1051                | 呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜呜 |

Control (real speech) — Lesson 1: /audio/dialogues/s-first-meeting-01-l2.opus → ASR «こんにちは、みきさん» (matches the line text こんにちは、ミキさん).

Conclusion: the Lesson 2 poc-audio files are synthetic tones with one identical acoustic signature, not speech.
