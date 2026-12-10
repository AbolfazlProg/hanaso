# CHECKPOINT — 2026-12-10 (mission: card geometry + kanji contract)

## Production state

- CURRENT PRODUCTION: 0cfc112a7f88940434a749978dd0a1348212381d (PR #266 — vertical card + word-first kanji contract). Health OK, all containers healthy. GHCR digest sha256:c8db2659a1d7...
- Rollback image kept: e140592 (previous production, writing-review fixes) + faba95d (older).

## Geometry measured (getBoundingClientRect, before → after @ 0cfc112)

- 502×1022: 416×368 → 416×576 (ratio 1.13 → 0.722) ✓
- 375×667: 343×368 → 343×459 (0.93 → 0.747) ✓
- 768×1024: 512×496 → 512×712 (1.03 → 0.719) ✓
- 1280×800: 512×496 → 512×624 (1.03 → 0.821) — FIX IN FLIGHT on branch card-geometry-kanji-policy2 (PR #268, commit 12c3389: desktop w derives from h, w=h×0.72 capped 32rem)

## Kanji contract (addendum §3/§4) — implemented + unit-tested in PR #266

- word-form.ts: standard kanji form ALWAYS renders; furigana ALL-or-NOTHING per word; kanjiReady gate (every required kanji taught AND the word reading taught).
- resolve.ts: writing target = full kana reading until kanjiReady → then full kanji form. No hybrids. No new review item, no FSRS change.
- Runner: KanjiRubyLine all-or-nothing ruby + dashed-underline toggle; writing pad reading keys off kanjiReady.

## Remaining steps (pick up from here)

1. PR #268 CI: single test failure kana-review-v9 §B «expected 0 to be greater than or equal to 3» — this same suite had a 1ms-clock flake fixed on main (#257). Investigate/re-run; if genuine, fix minimally. Then merge PR #268 (squash), dispatch build-ghcr.yml with the new merge SHA (40-char), deploy via /opt/deploy-<sha>.sh pattern (backup → env swap → pull → migrate → up web worker → health-wait), re-measure 1280×800 (expect ratio ≈0.72).
2. Production QA on 0cfc112+ (browser, qa_review_fix_1 session): 12 addendum scenarios + 11 prior scenarios. Queue still has 8 writing words. Use scripts/draw_strokes.js pattern.
3. Close issues #264 + #265 after production verification. Update CURRENT_STATE/CHECKPOINT_LOG/OWNER_CHECKLIST + final commit.

## Infra notes

- vps: node /home/z/my-project/scripts/vps.mjs "cmd" (vps.mjs exists locally + on VPS at /root/.local/share/ or scripts/)
- github api helper: scripts/ghapi.py with GH_TOKEN env
