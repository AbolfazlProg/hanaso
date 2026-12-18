# HANASO test-suite migration guide — THE 2026-12 KANA REBUILD

## Context

The two kana chapters were completely rebuilt (`feat/kana-chapters-rebuild`, CP-1 commit 67c9974):

- **kana-foundation-01**: 32 stations (30 core + 2 optional). Base glyphs only + ん + sokuon っ + chōonpu ー.
- **kana-expansion-01**: 28 stations (26 core + 2 optional). Owns the RULES: dakuten (kxp-02), handakuten (kxp-07), yōon (kxp-09), foreign-small (kxp-24) + their derived glyph banks.

**BOUNDARY CONTRACT (the core design decision)**: kana-foundation-01 contains NO
dakuten/handakuten/yōon/foreign-small forms anywhere. All derived previews,
derived reading-vessel words, and derived menu items were removed or replaced
with base-only words. The prereq-derived first-look blocks were deleted.
`validateChapter()` returns [] for BOTH chapters — the CONTENT IS FROZEN.
**Only tests may change — never edit files under
`src/modules/curriculum/content/` or `public/audio/`.**

## The old→new station slug map (semantic)

Hiragana (old pack station → new station):
- stn-kana-h0 → stn-kana-01-orientation
- stn-kana-h1 → stn-kana-02-hira-vowels
- stn-kana-h2 → stn-kana-03-hira-ka
- stn-kana-h3 → stn-kana-04-hira-sa
- stn-kana-h4 → stn-kana-06-hira-ta   (た row)
- stn-kana-h5 → stn-kxp-02-dakuten-rule  (the dakuten RULE moved to the expansion chapter!)
- stn-kana-h6 → stn-kxp-09-yoon-ks       (the yōon RULE moved to the expansion chapter!)
- stn-kana-h7 → stn-kana-08-hira-n   (ん)
- stn-kana-h8 → stn-kana-07-hira-na
- stn-kana-h9 → stn-kana-06-hira-ta
- stn-kana-h10 → stn-kana-11-hira-ma
- stn-kana-h11 → stn-kana-13-hira-ra
- stn-kana-h12 → stn-kana-10-hira-ha
- stn-kana-h13 → stn-kana-16-sokuon
- stn-kana-h14 → stn-kana-12-hira-ya
- stn-kana-h15 → stn-kana-14-hira-wa

Katakana:
- stn-kana-k1 → stn-kana-18-kata-vowels
- stn-kana-k2 → stn-kana-21-kata-ta
- stn-kana-k3 → stn-kana-26-kata-ra
- stn-kana-k4 → stn-kana-20-kata-sa
- stn-kana-k5 → stn-kana-23-kata-ha
- stn-kana-k6 → stn-kana-22-kata-na  (ン lives here)
- stn-kana-k7 → stn-kana-19-kata-ka
- stn-kana-k8 → stn-kana-28-choonpu
- stn-kana-k9 → stn-kana-24-kata-ma
- stn-kana-k10 → stn-kana-25-kata-ya
- stn-kana-k11 → stn-kana-22-kata-na
- stn-kana-k12 → stn-kana-27-kata-wa
- stn-kana-k12-foreign → stn-kxp-24-foreign (moved to the expansion chapter)
- stn-kana-k13 → stn-kana-29-loanwords (its opening blocks)

Milestones/practice/optional:
- stn-kana-m1-reading → stn-kana-17-hira-reading
- stn-kana-m2-realworld → stn-kana-30-reading
- stn-kana-p1 → stn-kana-05-review-aks (the a/k/s review)
- stn-kana-p2 → stn-kana-09-review-tn (the t/n/ん review)
- stn-kana-p3 → stn-kana-31-pairs (optional confusable-pairs)
- stn-kana-p4 → stn-kana-32-drill (optional cumulative drill)
- stn-kana-opt-r-h9 → stn-kana-31-pairs
- stn-kana-opt-drill → stn-kana-32-drill
- stn-kana-opt-review (kxp old) → stn-kxp-27-rare; stn-kxp old drill → stn-kxp-28-drill

Old kxp packets (in the old design these lived INSIDE kana-foundation-01!):
- stn-kana-hd1..hd4 → stn-kxp-03..06 (hira ga/za/da/ba)
- stn-kana-hp1 → stn-kxp-07-hira-pa
- stn-kana-hy1..hy4 → stn-kxp-09..12 (yoon ks/tn/hm/r)
- stn-kana-kd1..kd4 → stn-kxp-14..17 (kata ga/za/da/ba)
- stn-kana-kp1 → stn-kxp-18-kata-pa
- stn-kana-ky1..ky5 → stn-kxp-19..23 (kata yoon)
- stn-kana-kx1 → stn-kxp-25-reading

## New structure facts (for count/position assertions)

- CH01 stations (order 1..32):
  01-orientation (anchor), 02-hira-vowels, 03-hira-ka, 04-hira-sa, 05-review-aks (practice),
  06-hira-ta, 07-hira-na, 08-hira-n, 09-review-tn (practice), 10-hira-ha, 11-hira-ma,
  12-hira-ya, 13-hira-ra, 14-hira-wa, 15-long-vowel, 16-sokuon, 17-hira-reading (practice),
  18-kata-vowels, 19-kata-ka, 20-kata-sa, 21-kata-ta, 22-kata-na, 23-kata-ha, 24-kata-ma,
  25-kata-ya, 26-kata-ra, 27-kata-wa, 28-choonpu, 29-loanwords (deepdive),
  30-reading (practice), 31-pairs (review, optional), 32-drill (deepdive, optional).
  Sections: section-a-hiragana (01..17), section-b-katakana (18..32).
  estMinutes 348. 567 exercises (incl. 25 mastery = 5 per M-measure).
  Milestones: stn-kana-17-hira-reading (prereq stn-kana-16-sokuon),
  stn-kana-30-reading (prereq stn-kana-29-loanwords).
- KXP stations (order 1..28):
  01-readiness (practice), 02-dakuten-rule, 03-hira-ga, 04-hira-za, 05-hira-da, 06-hira-ba,
  07-hira-pa, 08-review-voiced (practice), 09-yoon-ks, 10-yoon-tn, 11-yoon-hm, 12-yoon-r,
  13-review-yoon (practice), 14-kata-ga, 15-kata-za, 16-kata-da, 17-kata-ba, 18-kata-pa,
  19-yoon-kya-sha, 20-yoon-shu-cho, 21-yoon-nya, 22-yoon-hya, 23-yoon-mya-rya, 24-foreign,
  25-reading (practice), 26-final-task (practice), 27-rare (review, optional),
  28-drill (deepdive, optional).
  Sections: section-a-hira-expansion (01..13), section-b-kata-expansion (14..28).
  estMinutes 278. 264 exercises (incl. 10 mastery = 2 per M-measure).
  prerequisiteChapterSlug = kana-foundation-01.

## Rule marks (glyph-budget RULE_MARK_STATION)
- dakuten → stn-kxp-02-dakuten-rule (KXP!)
- handakuten → stn-kxp-07-hira-pa (KXP!)
- yoon-small → stn-kxp-09-yoon-ks (KXP!)
- sokuon → stn-kana-16-sokuon
- choonpu → stn-kana-28-choonpu
- foreign-small → stn-kxp-24-foreign (KXP!)

## The m2 real-menu board (stn-kana-30-reading) is now base-only
Cafe menu: コーヒー (side ۴۵۰), ケーキ (cake), ミルク (milk).
Shop sign (leadJa セール): カメラ (camera), エアコン, ハンカチ.
Street: カラオケ, ノート, トイレ (sideJa オート).
The menu questions: ex-kana-m2-menu-coffee (コーヒー vs ケーキ/ミルク),
ex-kana-m2-menu-sand (now the CAKE question — correct ケーキ vs ミルク/コーヒー),
ex-kana-m2-menu-pc (now the CAMERA question — correct カメラ vs エアコン/ハンカチ).
ex-kana-h13-asm-4 now asks for the kissaten with options さっき/けっか/きっさてん
(correct c = きっさてん — the old broken key is FIXED).
サンドイッチ/パソコン/タバコ/ヨーロッパ/ジュース are NOT in ch01 anymore.

## Word/practice registry map (modules/practice/kana/items.ts)
UNIT_STATION: H1→02-hira-vowels, H2→03-hira-ka, H3→04-hira-sa, H7→08-hira-n,
H8→07-hira-na, H9→06-hira-ta, H10→11-hira-ma, H11→13-hira-ra, H12→10-hira-ha,
H14→12-hira-ya, H15→14-hira-wa, K1→18-kata-vowels, K2→21-kata-ta, K3→26-kata-ra,
K4→20-kata-sa, K5→23-kata-ha, K6→22-kata-na, K7→19-kata-ka, K9→24-kata-ma,
K10→25-kata-ya, K11→22-kata-na, K12→27-kata-wa; HD/HP/HY/KD/KP/KY → stn-kxp-*.
RULE_CHAR_STATIONS: ゃゅょ/ャュョ → stn-kxp-09-yoon-ks (expansion!), っ → stn-kana-16-sokuon,
ー → stn-kana-28-choonpu.
The /api/practice hub now lists practice/review CORE stations of BOTH chapters:
ch01: 05-review-aks, 09-review-tn, 17-hira-reading, 30-reading;
kxp: 01-readiness, 08-review-voiced, 13-review-yoon, 25-reading, 26-final-task.

## Legacy files deleted
`chapter-kana01.practice.ts` + `chapter-kana01.practice.exercises.ts` are GONE
(their content was folded into the chapter banks; ~97 of 99 old practice
exercise ids live on inside the new banks). Tests must import from
`chapter-kana01.exercises` / `chapter-kana-expansion.exercises` instead.

## How to run tests
From `apps/web`: `npx vitest run tests/unit/<file>` (single file) or
`npx vitest run` (all). Node/tsx one-offs: `npx tsx --tsconfig tsconfig.json <file>`.

## Rules of engagement
1. NEVER weaken an assertion to make it pass (no `.toBeTruthy()` instead of
   exact values, no skipped tests). Update the EXPECTATION to the new honest
   truth, keeping the guard's purpose intact; when a guard tests the OLD
   design's concept (e.g. "yōon rule after や row in ch01"), re-express it for
   the chain (the yōon rule now lives in the expansion chapter AFTER all of
   ch01 — assert the rule's chapter comes after the や row's chapter in the
   course order, or that ch01 contains no yōon mark at all).
2. Content files and audio are FROZEN. If a test seems to demand a content
   change, STOP and report instead.
3. Keep comments honest — update stale references in comments you touch.
4. Do not reformat untouched code (prettier runs in CI: `pnpm format:check`).
5. When a test pins exercise ids that were REMOVED (e.g. old practice bank
   duplicates), migrate to the live bank (the ids live on in the chapter banks).
