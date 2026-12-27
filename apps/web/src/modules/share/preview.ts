/**
 * HANASO — the per-messenger share-preview strategy
 * (prod-bugs CP1 — «رفع قطعی پیش‌نمایش لینک در پیام‌رسان‌ها», 2026-12-27).
 *
 * THE REAL-WORLD LAW (the owner's brief): «فرض نکن قرار دادن GIF در og:image
 * الزاماً باعث پخش انیمیشن می‌شود؛ بعضی پیام‌رسان‌ها فقط یک تصویر ثابت یا
 * فریم اول را نشان می‌دهند» — so each target family gets what it actually
 * renders, decided SERVER-SIDE from the crawler's own User-Agent:
 *
 *  - Telegram (TelegramBot): an ANIMATED GIF as `og:image` — Telegram animates
 *    link previews only when the image meta itself points at a GIF; the
 *    previous wave's bet on og:video (mp4) did NOT animate in the real client,
 *    so for this family og:video is intentionally OMITTED (a video meta can
 *    steal the card into a play-button player instead of the animation).
 *  - X/Twitter (Twitterbot): the same GIF as og:image + twitter:image — X
 *    renders GIF cards animated in the timeline.
 *  - Everyone else — facebookexternalhit / WhatsApp / Discord / browsers /
 *    unknown UAs: the STATIC 1200×630 composed card PNG as og:image, plus the
 *    mp4 as og:video (Discord honors og:video; WhatsApp/Facebook ignore it and
 *    keep the image card). WhatsApp never animates og:image; Facebook needs a
 *    static card; a correct static preview is better than a broken gamble.
 *
 * THE CACHE LAW: every preview asset URL carries `?v=` — bumping the version
 * forces every messenger that cached the OLD preview image to re-fetch, even
 * when the page's own cache lingers (Telegram's per-URL preview cache is
 * additionally flushed by the owner once via @WebpageBot — see the CP1
 * evidence for the checklist).
 *
 * THE REACHABILITY LAW (2026-12-27 audit, ops/checkpoints/
 * og-reachability-and-horizon-2026-12): the tags were verified live for
 * every crawler family, yet ~2 weeks of nginx logs show ZERO real
 * TelegramBot/facebookexternalhit fetches (only our own probes) while
 * Googlebot and internet scanners arrive normally — the messenger
 * crawlers cannot reach the Iranian origin IP at the network level.
 * Meta hygiene alone will not conjure a preview: the owner's DNS/CDN move
 * (an international proxy edge in front of hanaso.ir) is the actual fix;
 * the assets this module advertises are the payload that fix will serve.
 */
export const SHARE_PREVIEW_VERSION = 'r54';

const SITE_ORIGIN = 'https://hanaso.ir';

export const SITE_TITLE = 'هاناسو — HANASO';
export const SITE_DESCRIPTION = 'یادگیری زبان ژاپنی، مکالمه‌محور و بر پایهٔ سیستم مرور هوشمند FSRS.';
export const OG_IMAGE_ALT = 'هاناسو — آموزش مکالمه‌محور زبان ژاپنی برای فارسی‌زبانان';

/** The static composed card (the animation's end state) — the safe default. */
export const OG_FRAME_URL = `${SITE_ORIGIN}/brand/og-animated-frame.png?v=${SHARE_PREVIEW_VERSION}`;
/** The animated GIF carrier (600×315, infinite loop). 600×315 is Telegram's
 * LARGE preview layout threshold (the 480×252 r53 carrier only ever earned
 * the small thumb slot); it is also exactly half the composed card, so the
 * downscale stays crisp. */
export const OG_GIF_URL = `${SITE_ORIGIN}/brand/og-animated.gif?v=${SHARE_PREVIEW_VERSION}`;
/** The mp4 carrier (kept for consumers that DO honor og:video, e.g. Discord). */
export const OG_VIDEO_URL = `${SITE_ORIGIN}/brand/og-animated.mp4?v=${SHARE_PREVIEW_VERSION}`;

/** Which messenger family is fetching the page right now. */
export type SharePreviewFamily = 'telegram' | 'x' | 'static';

/**
 * Classify the fetching crawler from its User-Agent. Unknown/plain-browser
 * UAs are 'static' — the safe default (a correct static card everywhere
 * beats an animated gamble that only some clients honor).
 */
export function classifyShareCrawler(userAgent: string | null | undefined): SharePreviewFamily {
  const ua = (userAgent ?? '').toLowerCase();
  if (!ua) return 'static';
  /* Telegram's preview crawler identifies itself as e.g.
   * "TelegramBot (like TwitterBot)" — the substring 'telegrambot' is its
   * stable name; 'telegram' alone is kept for future variants. */
  if (ua.includes('telegrambot') || ua.includes('telegram')) return 'telegram';
  if (ua.includes('twitterbot')) return 'x';
  return 'static';
}

export interface SharePreviewImage {
  url: string;
  secureUrl: string;
  type: 'image/png' | 'image/gif';
  width: number;
  height: number;
  alt: string;
}

export interface SharePreviewVideo {
  url: string;
  secureUrl: string;
  type: 'video/mp4';
  width: number;
  height: number;
}

/* Concrete fragments (assignable to Next's OpenGraphWebsite /
 * TwitterSummaryLargeImage members — kept as explicit interfaces so the
 * law is typed and testable, not an opaque union). */
export interface ShareOpenGraphFragment {
  title: string;
  description: string;
  url: string;
  siteName: string;
  images: SharePreviewImage[];
  videos?: SharePreviewVideo[];
  locale: string;
  type: 'website';
}

export interface ShareTwitterFragment {
  card: 'summary_large_image';
  title: string;
  description: string;
  images: { url: string; alt: string }[];
}

export interface SharePreviewMetadata {
  openGraph: ShareOpenGraphFragment;
  twitter: ShareTwitterFragment;
  alternates: { canonical: string };
}

/** The og:image a given family actually renders best. */
export function shareImageFor(family: SharePreviewFamily): SharePreviewImage {
  if (family === 'telegram' || family === 'x') {
    return {
      url: OG_GIF_URL,
      secureUrl: OG_GIF_URL,
      type: 'image/gif',
      width: 600,
      height: 315,
      alt: OG_IMAGE_ALT,
    };
  }
  return {
    url: OG_FRAME_URL,
    secureUrl: OG_FRAME_URL,
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  };
}

/** The og:video a family may honor (only the static family keeps the mp4). */
export function shareVideoFor(family: SharePreviewFamily): SharePreviewVideo | null {
  /* Telegram/X intentionally get NO video meta — the animated GIF og:image
   * is the carrier there; a video meta can demote the card to a player. */
  if (family !== 'static') return null;
  return {
    url: OG_VIDEO_URL,
    secureUrl: OG_VIDEO_URL,
    type: 'video/mp4',
    width: 1200,
    height: 630,
  };
}

/** The twitter:image a family gets (X itself renders GIF cards animated). */
export function shareTwitterImageFor(family: SharePreviewFamily): SharePreviewImage {
  return shareImageFor(family);
}

/**
 * The per-messenger share fragment for the root layout's generateMetadata:
 * the full Open Graph set (10+ tags: title/description/url/site_name/locale/
 * type/image + secure_url/type/width/height/alt, video where honored),
 * the Twitter Card set (card/title/description/image + alt) and the canonical
 * link — all carrying the `?v=` cache-busting version.
 */
export function buildSharePreviewMetadata(userAgent: string | null | undefined): SharePreviewMetadata {
  const family = classifyShareCrawler(userAgent);
  const image = shareImageFor(family);
  const video = shareVideoFor(family);
  const twitterImage = shareTwitterImageFor(family);

  return {
    openGraph: {
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      url: SITE_ORIGIN,
      siteName: 'هاناسو',
      images: [
        {
          url: image.url,
          secureUrl: image.secureUrl,
          type: image.type,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
      ...(video
        ? {
            videos: [
              {
                url: video.url,
                secureUrl: video.secureUrl,
                type: video.type,
                width: video.width,
                height: video.height,
              },
            ],
          }
        : {}),
      locale: 'fa_IR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: [
        {
          url: twitterImage.url,
          alt: twitterImage.alt,
        },
      ],
    },
    alternates: {
      canonical: SITE_ORIGIN,
    },
  };
}
