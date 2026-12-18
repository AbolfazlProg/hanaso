# PROD41 QA LOG — the ですか/ですね split on hanaso.ir (1.1.0-hanaso41-r01 @ 28e42038)

All evidence captured on the LIVE production domain `https://hanaso.ir`
(2026-12-18, QA account `qa41r1797602828` — registered through the real
`POST /api/auth/register`; the FM01 stations completed through the real
`POST /api/curriculum/station` grade/complete flow).

## 0) Release + health

- Release: https://github.com/AbolfazlProg/hanaso/releases/tag/v1.1.0-hanaso41-r01
  (image `ghcr.io/abolfazlprog/hanaso:28e42038a7ccbb861a030cd901bb5a497d2973c8`,
  digest `sha256:1ad5bf9752b6e8d632676628a0cdbc4c1326d803331dd195d4e07acfbcaa6dec`)
- Deploy workflow run 50309750099: **success** (GHCR image smoke HEALTH OK)
- VPS apply (admin terminal, no SSH): `APPLY-EXIT:0` —
  `REPORT: APPLIED 1.1.0-hanaso41-r01 @ 28e42038a7cc`, tier-1 OK after ~20s,
  tier-2a OK (local SNI serves 28e42038), tier-2b = the known front-line
  incident (classified non-fatal). Log: VPS `/tmp/hanaso-apply-h41-r01.log`.
- `GET https://hanaso.ir/api/health` →
  `{"ok":true,"version":"1.1.0-hanaso41-r01","commit":"28e42038a7ccbb861a030cd901bb5a497d2973c8"}`
- Routes: `/review` 200 · `/review/grammar` 200 · `/review/all` 200

## 1) DB evidence (ops/sql/0020 through the standard apply path)

```
grammar-split 0020 BEFORE: engine_cards=2, legacy_cards=6, pinned_sessions=4
grammar-split 0020 AFTER:  engine_cards=0, legacy_cards=0, pinned_sessions=0
```
After the QA walk (real station completions):
```
user 01a2897a (qa41r…) | gr-desu-qa  | enrolled@stn-fm01-05-grammar-qa
user 01a2897a (qa41r…) | gr-desune  | enrolled@stn-fm01-desune
```
Every OTHER cluster's cards untouched (gr-desu-identity / gr-mo /
gr-dewa-arimasen / gr-kara-kimashita kept their schedules; revlogs kept as
the append-only audit). An older dev account (01a2126a, from this morning)
also received BOTH independent cards through the automatic backfill —
no manual card creation anywhere.

## 2) API evidence

- Station walk (real grade/complete): `completed stations: 28/30`
  (the 2 integrate stations have non-blocking criteria; the two grammar
  stations completed).
- Backfill: `grammarAlready: 6` — SIX grammar engine cards (was 5 before
  the split): the 4 untouched clusters + the TWO split cards.
- `GET /review/grammar` (server-rendered): contains `AはBですか` ✓,
  `Aですね` ✓, `data-grammar-front="recall"` ✓,
  `data-all-queue-length="6"`, and NO merged `ですか / ですね` pattern.
- `POST /api/review/grammar` contract:
  - `gr-desu-qa` → `applied:1` (dueAfter advanced — the single FSRS card)
  - replayed clientReviewId → `duplicate:1` (never applied twice)
  - `gr-desune` → `applied:1`
  - `gr-none` → `unknown_grammar` (honest refusal)

## 3) Browser evidence — THREE rounds on the live site (mobile 390×844)

Round 1 — face A (recall), 16/16 PASS. Six grammar cards served, including:
```
AはBですか — front: «می‌خواهی جملهٔ هویتی مودبانه را به یک پرسش بله/خیر تبدیل کنی…»
Aですね   — front: «نام یا هویت کسی را تازه شنیده‌ای…»
```
Round 2 — face B (translation), after the real FSRS learning step:
```
AはBですか — front: «آیا کیم-سان چینی است؟» → back: キムさんは ちゅうごくじんですか。 (+alternatives)
Aですね   — front: «پس سورا-سان هستید، درست است؟» → back: ソラさんですね。
```
Round 3 — face C (fill-blank), 10/10 PASS:
```
AはBですか — front: ソラさんは ちゅうごくじんです＿＿＿。 → back fills か (「ذرهٔ پرسش»)
Aですね   — front: ソラさんです＿＿＿。           → back fills ね (「ذرهٔ تأیید»)
```
NO merged ですか/ですね card in any round (no pattern contains «/»).

Screenshots: `evidence/r1..r3-*.png` + `evidence/review-hub-door.png`
(the hub's Grammar door — «مرور گرامر» — links to /review/grammar).

## 4) Public-route verdict (production-verify)

Run 50320962125 → classified **PUBLIC DOWN**: the shared front line
(87.107.129.210 / learn.kotodama.ir) is unreachable — the SAME independent
incident as h38/h39/h40; it does not judge the deploy. The app tier is
verified by the apply gates (tier-1 + tier-2a) and the full hanaso.ir QA
above. (An earlier verify dispatch 50312560509 was cancelled mid-poll.)

## 5) Controlled test-data notes (owner-approved scope)

- ops/sql/0020 reset the merged card's rows (pre-launch, QA-only data).
- Round 3 was enabled by nudging the QA account's two split cards' `due`
  to now inside the card jsonb (the `again` API rating pushed them a day
  out) — a documented QA-data nudge on `qa41r…` ONLY, so the never-served
  fill-blank face could be captured on the live site the same day.
