/**
 * PROD-BUGS CP1 — the per-messenger share-preview law (unit-pinned).
 *
 * The owner's brief: «فرض نکن قرار دادن GIF در og:image الزاماً باعث پخش
 * انیمیشن می‌شود؛ بعضی پیام‌رسان‌ها فقط یک تصویر ثابت یا فریم اول را نشان
 * می‌دهند» — every family law here is pinned so a regression is a red test,
 * not a silent messenger preview.
 */
import { describe, expect, it } from 'vitest';

import {
  OG_FRAME_URL,
  OG_GIF_URL,
  OG_VIDEO_URL,
  SHARE_PREVIEW_VERSION,
  buildSharePreviewMetadata,
  classifyShareCrawler,
  shareImageFor,
  shareTwitterImageFor,
  shareVideoFor,
} from '@/modules/share/preview';

describe('CP1 — classifyShareCrawler (the UA → family law)', () => {
  it('classifies the real Telegram crawler UA', () => {
    expect(classifyShareCrawler('TelegramBot (like TwitterBot)')).toBe('telegram');
  });

  it('classifies Twitterbot (X)', () => {
    expect(classifyShareCrawler('Twitterbot/1.0')).toBe('x');
    expect(classifyShareCrawler('Mozilla/5.0 (compatible; Twitterbot/1.0)')).toBe('x');
  });

  it('classifies Facebook / WhatsApp / Discord / plain browsers / unknown bots as static', () => {
    expect(classifyShareCrawler('facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)')).toBe(
      'static',
    );
    expect(classifyShareCrawler('WhatsApp/2.23.24.20')).toBe('static');
    expect(classifyShareCrawler('Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)')).toBe('static');
    expect(
      classifyShareCrawler(
        'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
      ),
    ).toBe('static');
    expect(classifyShareCrawler('curl/8.5.0')).toBe('static');
    expect(classifyShareCrawler('Googlebot/2.1 (+http://www.google.com/bot.html)')).toBe('static');
  });

  it('empty / missing UA is the safe static family (the offline shells get headers() = empty)', () => {
    expect(classifyShareCrawler('')).toBe('static');
    expect(classifyShareCrawler(null)).toBe('static');
    expect(classifyShareCrawler(undefined)).toBe('static');
  });

  it('is case-insensitive', () => {
    expect(classifyShareCrawler('TELEGRAMBOT (LIKE TWITTERBOT)')).toBe('telegram');
    expect(classifyShareCrawler('TwitterBot/1.0')).toBe('x');
  });
});

describe('CP1 — the per-family og:image law', () => {
  it('telegram gets the ANIMATED GIF (the only carrier Telegram animates)', () => {
    const image = shareImageFor('telegram');
    expect(image.url).toBe(OG_GIF_URL);
    expect(image.type).toBe('image/gif');
    expect(image.width).toBe(600);
    expect(image.height).toBe(315);
    expect(image.secureUrl).toBe(OG_GIF_URL);
    expect(image.alt).toContain('هاناسو');
  });

  it('x gets the same animated GIF as og:image', () => {
    expect(shareImageFor('x').url).toBe(OG_GIF_URL);
    expect(shareImageFor('x').type).toBe('image/gif');
  });

  it('static family gets the 1200×630 composed PNG card', () => {
    const image = shareImageFor('static');
    expect(image.url).toBe(OG_FRAME_URL);
    expect(image.type).toBe('image/png');
    expect(image.width).toBe(1200);
    expect(image.height).toBe(630);
    expect(image.secureUrl).toBe(OG_FRAME_URL);
  });
});

describe('CP1 — the per-family og:video law', () => {
  it('telegram and x get NO video meta (a video meta can steal the card into a play-button player)', () => {
    expect(shareVideoFor('telegram')).toBeNull();
    expect(shareVideoFor('x')).toBeNull();
  });

  it('static family keeps the mp4 (Discord honors og:video; WhatsApp/Facebook ignore it)', () => {
    const video = shareVideoFor('static');
    expect(video).not.toBeNull();
    expect(video!.url).toBe(OG_VIDEO_URL);
    expect(video!.type).toBe('video/mp4');
    expect(video!.width).toBe(1200);
    expect(video!.height).toBe(630);
  });
});

describe('CP1 — the twitter:image law', () => {
  it('x renders GIF cards animated — twitter:image is the GIF', () => {
    expect(shareTwitterImageFor('x').url).toBe(OG_GIF_URL);
  });

  it('other families get the static card as twitter:image (X never fetches them anyway)', () => {
    expect(shareTwitterImageFor('telegram').url).toBe(OG_GIF_URL);
    expect(shareTwitterImageFor('static').url).toBe(OG_FRAME_URL);
  });
});

describe('CP1 — the cache law: every preview asset URL carries ?v=', () => {
  it('all three carriers carry the version param', () => {
    expect(OG_FRAME_URL).toContain(`?v=${SHARE_PREVIEW_VERSION}`);
    expect(OG_GIF_URL).toContain(`?v=${SHARE_PREVIEW_VERSION}`);
    expect(OG_VIDEO_URL).toContain(`?v=${SHARE_PREVIEW_VERSION}`);
  });
});

describe('CP1 — buildSharePreviewMetadata (the full per-messenger fragment)', () => {
  it('the telegram fragment: GIF image, NO video, canonical, the 10+ OG tag set', () => {
    const meta = buildSharePreviewMetadata('TelegramBot (like TwitterBot)');

    expect(meta.openGraph.type).toBe('website');
    expect(meta.openGraph.locale).toBe('fa_IR');
    expect(meta.openGraph.siteName).toBe('هاناسو');
    expect(meta.openGraph.url).toBe('https://hanaso.ir');
    expect(meta.openGraph.title).toBe('هاناسو — HANASO');
    expect(meta.openGraph.description).toContain('ژاپنی');

    const image = meta.openGraph.images![0]!;
    expect(image.url).toBe(OG_GIF_URL);
    expect(image.secureUrl).toBe(OG_GIF_URL);
    expect(image.type).toBe('image/gif');
    expect(image.width).toBe(600);
    expect(image.height).toBe(315);
    expect(image.alt).toBeTruthy();

    /* THE regression pin: the previous wave's og:video bet did NOT animate
     * in the real Telegram client — the telegram family must not carry it. */
    expect(meta.openGraph.videos ?? []).toHaveLength(0);

    expect(meta.twitter.card).toBe('summary_large_image');
    expect(meta.twitter.images![0]!.url).toBe(OG_GIF_URL);
    expect(meta.alternates.canonical).toBe('https://hanaso.ir');
  });

  it('the x fragment: GIF og:image + GIF twitter:image', () => {
    const meta = buildSharePreviewMetadata('Twitterbot/1.0');
    expect(meta.openGraph.images![0]!.url).toBe(OG_GIF_URL);
    expect(meta.twitter.images![0]!.url).toBe(OG_GIF_URL);
  });

  it('the static fragment (browsers/WhatsApp/Facebook/Discord): PNG image + mp4 video', () => {
    const meta = buildSharePreviewMetadata('facebookexternalhit/1.1');
    expect(meta.openGraph.images![0]!.url).toBe(OG_FRAME_URL);
    expect(meta.openGraph.images![0]!.type).toBe('image/png');
    const videos = meta.openGraph.videos ?? [];
    expect(videos).toHaveLength(1);
    expect(videos[0]!.url).toBe(OG_VIDEO_URL);
    expect(videos[0]!.type).toBe('video/mp4');
    expect(meta.twitter.images![0]!.url).toBe(OG_FRAME_URL);
  });

  it('a browser UA (the common case) gets the static card, never the gamble', () => {
    const meta = buildSharePreviewMetadata(
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Mobile/15E148 Safari/604.1',
    );
    expect(meta.openGraph.images![0]!.type).toBe('image/png');
    expect(meta.openGraph.images![0]!.width).toBe(1200);
  });
});
