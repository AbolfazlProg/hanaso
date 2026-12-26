# CP11 — the share-preview manual test (the owner's checklist)

> The engineering is verified in-repo (asset laws + the metadata contract +
> the pixel fidelity to the shipped brand). What ONLY a real messenger app
> can prove is the actual preview rendering + Telegram's cache behavior —
> this is the final word, exactly like the CP1 mobile checklist.

**Test after the release is live on https://hanaso.ir.**

## What the engineering ships

- `og:image` → **og-animated-frame.png** (the composed 1200×630 brand card —
  the animation's end state; a NEW url, so messengers' cached stale previews
  are busted by the rename itself).
- `og:video` + `og:video:secure_url` → **og-animated.mp4** (h264, 1200×630,
  no audio, 76 KB — well inside the animated-preview budget).
- `twitter:image` → **og-animated.gif** (480×252, infinite loop).
- Every messenger WITHOUT og:video support falls back to og:image — the same
  composed card, never a broken link.

## A. Telegram (the owner's primary ask)

1. Open a **fresh** chat (a chat that has never seen the link — e.g.
   Saved Messages) and send `https://hanaso.ir`.
2. EXPECT: the preview shows the navy brand card (هاناسو mark + the
   headline). In recent Telegram clients, once fetched, the preview plays
   the ANIMATED version (the mark rising center-stage, the dot popping, the
   text settling) as a looping silent video.
3. Tap the preview → it opens https://hanaso.ir (never a video player —
   Telegram plays it inline).
4. **Old/stale preview?** The old chat's preview stays cached per-chat —
   that is Telegram's cache, not our server. To force-refresh:
   - send the link to **@WebpageBot** and press **«Update»**, or
   - simply share in a fresh chat — the new url is always fetched fresh.
5. Check BOTH: mobile Telegram (iOS/Android) and Desktop Telegram.

## B. A second messenger (at least ONE required)

- **WhatsApp**: send `https://hanaso.ir` to any chat → EXPECT the static
  navy brand card (WhatsApp renders og:image only — the composed card, the
  headline legible at thumbnail size).
- **Discord** (bonus, shows the animated path): paste `https://hanaso.ir` →
  EXPECT an embed with the brand card; with og:video present the embed
  offers the looping animation.
- **X/Twitter** (bonus): paste the link in a post → the card shows the
  ANIMATED GIF (twitter:image is the GIF; X converts it to a looping video).

## C. The stale-cache diagnosis (already applied by design)

- The previous live preview pointed at `/brand/og-1200x630.png`. The new
  og:image/og:video/twitter:image urls are all NEW filenames — every
  messenger that honors the meta re-fetches the new assets. Nothing to
  clean on the server; the only cache that may linger is inside chats
  that ALREADY rendered the old link (see A4 for the refresh).

## D. The direct asset checks (optional, 30 seconds)

- `https://hanaso.ir/brand/og-animated.mp4` → plays the loop in the browser.
- `https://hanaso.ir/brand/og-animated.gif` → plays the loop.
- `https://hanaso.ir/brand/og-animated-frame.png` → the composed card.

## Record

For each item: PASS / FAIL / NOTE (a screenshot is ideal). If Telegram
shows the static card but never the animation in YOUR client version, note
the client version — some older clients only animate from `og:video:type`
combinations we can then tune (one-line metadata change, no re-design).
