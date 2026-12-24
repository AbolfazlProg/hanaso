# POST-RELEASE UX/SECURITY FIXES — CHECKPOINT LOG (2026-12-25)

> One entry per CP, appended in order. Every entry = a pushed commit.
> Resume rule: read CURRENT_STATE.md first, then the last entry here.

---

## CP10 — 2026-12-25 — The real logo + visual identity

- **Root cause**: the product never had a designed mark — the header brand
  was plain text + a dot, the favicons/PWA icons were placeholder-quality,
  emails had no logo at all. The identity lacked anything ownable.
- **What was designed** (via image-gen exploration → VLM critique → a
  hand-built master SVG): the HANASO seal — a vermilion hanko-style stamp
  (sharp geometry, rx≈4%) carrying 話 ("to speak") in paper negative space
  with a speech-bubble tail. The product name IS the invitation (話そう =
  "let's speak"), so the mark fuses the stamp (Japan/craft) and the spoken
  word (the product's promise) in one silhouette. Concept exploration:
  3 generated candidates, VLM-ranked (hanko-seal concept #1 won; the
  speech-tail insight of #2 merged in; the book concept discarded).
- **Craft details**: glyph outlines EXTRACTED from the product's own brand
  fonts (Noto Serif JP 900 / Vazirmatn 900 / Zen Kaku Black) via
  HarfBuzz+fontTools → fully self-contained SVGs, pixel-identical
  everywhere. Two review rounds caught a real geometry bug: the tail
  subpath had opposite winding → nonzero fill punched a HOLE where it
  overlapped the seal (the "dark wedge" r1). Fixed by winding-matching —
  verified at pixel level (0 stray transparent pixels in the union).
  はなそう centered under the wordmark (r2). Lockup: mark right (RTL
  lead), هاناسو indigo, はなそう vermilion accent; reversed + mono-ink
  variants.
- **Files**: `apps/web/public/brand/` (logo-mark/lockup SVG masters +
  PNG renders incl. the 560px email header) · `apps/web/public/icons/*`
  REPLACED in place (favicon-16/32, apple-180, icon-192/512, maskable —
  same filenames, zero reference churn) · NEW
  `apps/web/src/components/brand/hanaso-mark.tsx` (inline self-contained
  SVG, token-aware) · `site-nav.tsx` (header: mark + هاناسو + connection
  pip) · `auth-shell.tsx` (AuthBrand: mark + هاناسو on indigo/paper).
- **Tests**: tsc clean · eslint clean · REAL-BROWSER verification at
  real sizes (56px header, 16/20/24/32/48 ladder, indigo+navy bands, all
  PWA icons, both lockups) — VLM verdict **ACCEPT** (evidence:
  `evidence/cp10/logo-browser-real-size.png`, `vlm-*-accept.json`).
  Browser-engineering notes: SVGs verified pixel-level too (the union has
  zero holes; favicon renders from the same master).
- **Product behavior changed**: NONE (visual identity only; the
  ConnectionStatusDot law and all a11y labels preserved).
- **Commit / push**: see below.

---

## CP0 — 2026-12-25 — Start state pinned

- **What**: Mission start state recorded before any code change.
  - Production reference extracted: `1.1.0-hanaso49-r02 @ 08d151de25c3`
    (PR #318, applied 2026-12-24, PUBLIC OK). `origin/main` HEAD =
    `2d3b77f7`.
  - Branch state verified: working tree CLEAN (no unstaged/staged changes,
    no stashes; `core.fileMode false` pinned). Local `main` fast-forwarded
    to `origin/main` (ff-only, no rewrite).
  - CP0–CP9 + AUTH presence in the tree confirmed (modules/offline,
    modules/auth, sw.js v13, offline pack APIs, manifest).
  - Mission branch created: **`fix/post-release-ux-2026-12`** (from
    `origin/main` @ `2d3b77f7`).
  - This checkpoint dir created: `ops/checkpoints/post-release-fixes-2026-12/`
    with CURRENT_STATE.md (mission order, start state, standing laws) and
    this log.
- **Files**: `ops/checkpoints/post-release-fixes-2026-12/CURRENT_STATE.md`,
  `ops/checkpoints/post-release-fixes-2026-12/CHECKPOINT_LOG.md`.
- **Product code changed**: NONE.
- **Commit / push**: see below after this commit lands.
- **Next**: CP10 (real logo + identity assets).

---
