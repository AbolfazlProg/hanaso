# CHECKPOINT_LOG — writing-review-fixes

## CP-W0 — 2026-12-10 — issues + evidence (this commit)

- Branch writing-review-fixes from main@2fa8f5d.
- 5 issues filed: #258 #259 #260 #261 #262 (each with live reproduction on hanaso.ir, QA account qa_review_fix_1).
- Key evidence: last-slot never fills + duplicate 5th row on redraw (#260); canvas 191px in 512px card (#259); session queue=[] stays empty though 48 due turns (#262/E3); flip healthy (#261); kanji resolver healthy (#262/E1-E2).
- No code changes yet — docs only.
