# CURRENT_STATE — Vocab Review Mission (updated live)

## Branch: vocab-review (from v10-review-library @ ba29d32)
## Baseline: V10 deployed live (commit ba29d322e5ef, health OK, 2026-12-07)

## Scope (owner message 2026-12-07)
1. BUGFIX-A: card counter shows «کارت ۵ از ۶» while deck=5 (dueCount vs remaining mismatch after skips — counter = dueCount - remaining + 1 overshoots when session ≠ countDue).
2. BUGFIX-B: /review forwards directly into kana review — needs a REVIEW HUB (options: kana / vocab / future).
3. BUGFIX-C: writing-mode card gestures — canvas touch must NOT drag/flip/skip the card; card OUTSIDE canvas must still flip/drag. Currently isInteractive() checks CANVAS tag → canvas touch is gesture-dead but ALSO card non-responsive around canvas? (verify live)
4. BUGFIX-D: overall sluggishness — audit render/N+1.
5. MISSION: vocabulary review — 5 facets, extend KANA-SRS pattern to vocab.

## Decisions
- Vocab SRS = NEW store modeled on KanaSrsStore (per-facet FSRS, same ts-fsrs engine, same shape) — parallel table vocab_srs_cards keyed (userId, wordId), facets: recognition/listening/active/contextual/writing.
- Enrollment: on station complete, if station carries vocab-card blocks → vocabSrsStore.enroll(userId, wordIds, station.slug). Reuses same site as kana enrollment (station route complete action).
- Content projection: resolve vocab review cards from CHAPTER content (in-process static bundle — same as kana resolve). No Learning API fetch per card.
- Writing facet: uses loadWritingCharData per character; stepped word writing = sequence of chars; per-char results kept local, one FSRS grade per word (facet-level).
- 20 fm01 words (11 VOCAB-1 + VOCAB-2). Pilot chapter = first-meeting-01 ✓ verified in content/index.ts.
- Kanji display policy: registry.isKanjiTaughtAtOrBefore + reading-model for furigana policy.

## Done
- [x] exploration
- [x] branch created

## Next
- [ ] BUGFIX A-D first (they block good UX for the new system too)
- [ ] vocab-srs store + schema + migration
- [ ] API routes /api/review/vocab/*
- [ ] /review hub + /review/vocab page + runner
- [ ] tests + build + deploy
