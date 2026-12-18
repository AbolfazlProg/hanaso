# CURRENT_STATE — writing-review-fixes (branch from main@2fa8f5d, 2026-12-10)

## Live-verified root causes (hanaso.ir @ faba95d, QA account qa_review_fix_1)

- C (#260): VocabWritingPad.recordUnit — after the LAST unit index does not advance; no re-entry guard; results from stale closure; redraw adds a 5th duplicate row + fires onDone again. Last slot never fills.
- B (#259): canvas fit=face squeezed to 191px in a 512px card (desktop) / 160px (mobile): prompt+slots+feedback+hint take ~half of the face.
- E3 (#262): reconcileSession rebuild branch (vocab-srs/store.ts:766, kana-srs/store.ts:915): onConflictDoUpdate set only {updatedAt} — never writes queue/position → empty session row stays empty forever.
- #261 flip and #262 E1/E2 resolver: verified HEALTHY on live code (closed with evidence).

## Fix plan (this branch)

1. C: explicit stepper state machine: per-unit {awaiting→settling→committed}; commit fills the slot in the same commit; committed units re-lock the canvas (no redraw); word completed state prevents any further submit; results built via functional setState (no stale closure).
2. B: writing face recomposition — compact prompt row, small slot strip, canvas gets dominant vertical space with a generous min height; same fixed card box (front/back unchanged box).
3. E3: onConflictDoUpdate set: { queue: snapshot, position: 0, revealed: false, updatedAt } + guard for empty snapshot.

## Status

- [x] issues #258-#262 filed with live evidence
- [x] this checkpoint
- [ ] fixes C, B, E3
- [ ] tests + build + CI
- [ ] PR + deploy + prod re-test
