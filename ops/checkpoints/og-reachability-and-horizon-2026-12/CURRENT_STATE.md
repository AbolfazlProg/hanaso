# OG REACHABILITY + HORIZON VIEW-DISTANCE — CURRENT STATE (2026-12-27)

> Owner order (2026-12-27): «پیش‌نمایش سایت هنوز در تلگرام/اینستاگرام کار
> نمی‌کند — درست فیکس کن و منابع را سرچ کن» + «ماینکرفت هورایزن: ویو
> دیستنس را ۱۲ کن؛ سرچ کن چرا این‌قدر تیک و تلپورت دارد (روزهای اول با
> رندر دیستنس بیشتر کاملاً روان بود)». Push notifications: the owner
> confirmed they now WORK (CP2 of the previous wave — closed).

## Baseline (CP0 audit, read-only, via the ops ttyd channel)

- Production: `https://hanaso.ir` = 1.1.0-hanaso53-r01 @ 8033242b (applied
  2026-12-26 22:00 UTC), all containers healthy; VPS host `hanaso`
  (45.135.242.140, Iranian DC — AS206596, Pāsārgād/Fars), 4 GB RAM, load
  ~0.2, disk 63%.
- Local repo was stale; fast-forwarded main 37aea439 → 45aa8285.

## CP-A — the link preview: the REAL root cause (evidence, not assumption)

The r53 meta work IS live and correct — but the messenger crawlers never
arrive. Facts:

1. **SSR HTML verified with crawler UAs** (TelegramBot, facebookexternalhit,
   Twitterbot from the sandbox): HTTP 200, full `<head>` set — charset first,
   `og:title/description/url/site_name/locale/image(+secure_url/type/w/h/alt)`,
   `twitter:card summary_large_image` … no `noindex`, no duplicate tags.
2. **Preview assets verified**: `/brand/og-animated.gif` 200 `image/gif`
   267 KB (480×252, served to TelegramBot/Twitterbot), `/brand/og-animated-frame.png`
   200 `image/png` 362 KB (1200×630, others + og:video mp4 78 KB).
3. **The smoking gun — nginx access logs (~2 weeks, access.log + 14 rotated
   files)**: exactly **ZERO real `TelegramBot` fetches and ZERO real
   `facebookexternalhit` fetches**. The only such hits are the sandbox's own
   probes (Alibaba egress 47.57.242.119 / 47.57.232.232 / 8.212.10.159 — the
   previous session's crawler battery at 20:38–22:01 Dec 26 and today's).
   Meanwhile the SAME logs show **Googlebot (27×), CensysInspect, Infrawatch,
   GenomeCrawlerd** etc. arriving normally → the host IS internationally
   reachable — except from the sanctioned platform ranges.
4. **VPS firewall clean**: INPUT policy ACCEPT, ufw inactive, nft ruleset =
   Docker bridge isolation only; nothing blocks 149.154.0.0/16 (Telegram) or
   Meta ranges locally → the drop happens upstream at the Iranian network
   border (Telegram/Meta IP ranges are filtered in Iran; inbound
   platform→Iranian-host traffic never arrives).
5. External vantages that DO fetch fine: sandbox (Alibaba), Z.ai WebFetch,
   Googlebot.

**Conclusion:** the preview never had a meta problem. `hanaso.ir` resolves
straight to the Iranian IP; Telegram (149.154.0.0/16, Amsterdam) and Meta
crawlers cannot reach Iranian IPs through the filtered route, so the fetch
times out → Telegram renders no card at all. Same mechanism kills the
Instagram DM preview (it is Meta's crawler). No server-side-only change can
fix this; the page must be served to crawlers from OUTSIDE Iran.

### The fix (owner DNS action — 10 minutes)

Put an international CDN/reverse-proxy in front of `hanaso.ir`:

- **Cloudflare (free)** — recommended, the standard fix: at the registrar
  point the domain to Cloudflare nameservers, keep the A record
  45.135.242.140 proxied (orange cloud). Telegram/Meta then fetch the CF
  edge (reachable), CF fetches the Iranian origin (works — the CF→Iran
  direction is not filtered). After the switch: send `https://hanaso.ir` to
  **@WebpageBot** (Telegram's own re-crawl + verification), and for Instagram
  run the Meta Sharing Debugger (developers.facebook.com/tools/debug) →
  «Scrape Again».
- Alternative: an Iranian CDN with international PoPs (e.g. ArvanCloud) —
  keeps domestic latency low and still answers the foreign crawlers.

### What we still ship app-side (this branch, the polish that pays off once reachable)

- `og-animated.gif` regenerated at **600×315** (Telegram's LARGE preview
  layout threshold; 480×252 only ever gets the small thumb) — same 1.90:1
  aspect, target ≤ ~500 KB.
- `og-animated-frame.png` optimized **< 300 KB** (WhatsApp's hard limit;
  current 362 KB).
- `Cache-Control: public, max-age=31536000, immutable` for `/brand/*` (the
  URLs are `?v=`-versioned) and no `hanaso_lid` cookie on static brand
  assets (cleaner crawler responses).
- `SHARE_PREVIEW_VERSION` r53 → r54 — new asset URLs force every messenger
  to re-fetch.

## CP-B — Minecraft Horizon: view-distance + the lag story

- **It is a Rust engine** (Horizon, `horizon-engine`, nightly-2026-12-13,
  release dir 2026-12-17 12:10), NOT vanilla/Java. `server.toml` is the
  source of truth (it rewrites `server.properties` at every start).
- Two instances, systemd --user units under the `horizon` user:
  `horizon-server-server.service` (port 25565) and
  `horizon-server-server-friend.service` (port 25566).
- Config history (diffs of the backups found on the server): original
  `view_distance = 16`, `simulation_distance = 10`, `parallel_tick = false`,
  `low_memory = false`; on 2026-12-26 19:42 someone (previous session)
  reduced to `view 10 / sim 6` + enabled `low_memory` + `parallel_tick` —
  **and the rubber-banding persisted**, matching the owner's report.
- **The lag evidence (`logs/anticheat.log`, 25,868 lines)**: 20,471×
  `failed prediction` (of which ~1,000 "left the server's last N pings
  unanswered" bursts = 20–40-second connection stalls; 19,278 of them on
  Dec 17 = the engine's first day) + 5,326× `ground` + 71× `timer`. The
  stalls cluster in the EVENING (Dec 26: 17h→52, 18h→491, 19h→235) and hit
  both `Abol` and the friend server (its own anticheat.log has 1,969
  lines) → the client↔DC path degrades at Iranian peak hours; after each
  stall the engine's prediction/timer checks flag the burst of catch-up
  movement and **setback** the player = the «تیک و تلپورت».
- **The server itself is healthy**: MC processes 0 kB swapped, CPU ~1.5%,
  host 84–89% idle, steal 0%, NIC 0 errors / 32 lifetime drops, conntrack
  126/65536. The 6-hourly autosave pauses ticking ~7 s (visible in
  latest.log) — a once-in-6-hours hiccup, not the constant lag.
- **Action taken here**: `view_distance = 12` on BOTH instances (the owner's
  explicit order; sim distance stays 6 — the tick-load lever — and
  parallel_tick/low_memory stay on as tuned before) + clean restart +
  verify. The evening-path stalls themselves cannot be fixed from inside
  the Iranian VPS; owner-side mitigations are listed in the final report
  (client: lower render distance at peak hours, wired/VPN-different path;
  server: keep sim 6, anticheat setback awareness).

## Next step

1. Apply the Minecraft view-distance change + restart + verify (CP-B).
2. Ship the app-side preview polish (CP-A) through the official pipeline.
3. Update CHECKPOINT_LOG.md with the apply records; PR + push; final
   Persian report with sources.
