/**
 * POST-RELEASE CP14 — the professional email template laws.
 *
 *  - the frame: RTL + fa lang, the brand logo header (absolute URL), the
 *    Aizen palette, table-based + inline styles only (Gmail/Outlook), the
 *    mobile media query, the footer with the site link;
 *  - the OTP email: every purpose's honest lead, the code as REAL
 *    selectable text in the bordered card (dir=ltr, letter-spacing), the
 *    Persian TTL + the one-time law, the short security note, BOTH the
 *    html AND the plain-text twin carrying the code;
 *  - the security-change notice: the facts (other sessions revoked), the
 *    honest next step, no fake urgency;
 *  - no external fonts, no web-font dependency (clients strip them);
 *  - the template is deterministic — snapshot-able for the visual QA.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { otpEmailBody, securityChangeEmailBody, buildHanasoEmail } from '@/modules/auth/email-template';

describe('the frame (every email)', () => {
  const email = otpEmailBody('123456', 'login', 10);

  it('is RTL Persian with the utf-8 viewport head', () => {
    expect(email.html).toContain('<html lang="fa" dir="rtl">');
    expect(email.html).toContain('<meta charset="utf-8">');
    expect(email.html).toContain('width=device-width');
  });

  it('carries the brand logo header from the canonical absolute URL', () => {
    expect(email.html).toContain('https://hanaso.ir/brand/logo-email-560.png');
    expect(email.html).toContain('alt="هاناسو"');
  });

  it('is table-based + inline styles (Gmail/Outlook compatible)', () => {
    expect(email.html).toContain('role="presentation"');
    expect(email.html).toContain('cellpadding="0"');
    /* the ONLY <style> block is the mobile media query */
    const styleBlocks = email.html.match(/<style>[\s\S]*?<\/style>/g) ?? [];
    expect(styleBlocks).toHaveLength(1);
    expect(styleBlocks[0]).toContain('@media only screen and (max-width:600px)');
    /* no web fonts — clients strip them; the stack is system-safe */
    expect(email.html).toContain("'Vazirmatn','Tahoma','Segoe UI'");
    expect(email.html).not.toMatch(/@import|<link[^>]+stylesheet/);
    /* no flexbox/grid (Outlook desktop uses Word's engine) */
    expect(email.html).not.toMatch(/display:\s*flex|display:\s*grid/);
  });

  it('the footer carries the site link + the no-reply note', () => {
    expect(email.html).toContain('hanaso.ir');
    expect(email.html).toContain('این ایمیل خودکار است؛ لطفاً به آن پاسخ ندهید.');
    expect(email.text).toContain('این ایمیل خودکار است؛ لطفاً به آن پاسخ ندهید.');
  });

  it('EMAIL_ASSET_BASE overrides the asset origin (local QA without prod)', () => {
    process.env.EMAIL_ASSET_BASE = 'http://127.0.0.1:3000/';
    const local = otpEmailBody('111222', 'login', 10);
    expect(local.html).toContain('http://127.0.0.1:3000/brand/logo-email-560.png');
    delete process.env.EMAIL_ASSET_BASE;
  });
});

describe('the OTP email (login + link + password recovery)', () => {
  it('login lead + honest subject', () => {
    const email = otpEmailBody('654321', 'login', 10);
    expect(email.subject).toBe('هاناسو — کد ورود شما به هاناسو');
  });

  it('link + password_reset leads', () => {
    expect(otpEmailBody('000000', 'link', 10).subject).toContain('کد تأیید اتصال ایمیل');
    expect(otpEmailBody('000000', 'password_reset', 10).subject).toContain('کد بازیابی رمز عبور');
  });

  it('the code is REAL selectable text in the bordered card — copyable by law', () => {
    const email = otpEmailBody('493021', 'login', 10);
    expect(email.html).toContain('>493021<');
    expect(email.html).toContain('dir="ltr"');
    expect(email.html).toContain('letter-spacing');
    /* never an image of the code */
    expect(email.html).not.toMatch(/<img[^>]*493021/);
  });

  it('the TTL + the one-time law in Persian digits, both versions', () => {
    const email = otpEmailBody('493021', 'login', 10);
    expect(email.html).toContain('۱۰ دقیقه');
    expect(email.html).toContain('یک بار');
    expect(email.text).toContain('کد یک‌بارمصرف: 493021');
    expect(email.text).toContain('۱۰ دقیقه');
  });

  it('the short security note, both versions', () => {
    const email = otpEmailBody('493021', 'login', 10);
    expect(email.html).toContain('اگر خودتان این درخواست را نداده‌اید');
    expect(email.text).toContain('اگر خودتان این درخواست را نداده‌اید');
  });

  it('the plain-text twin carries the code WITHOUT html', () => {
    const email = otpEmailBody('493021', 'login', 10);
    expect(email.text).not.toContain('<');
    expect(email.text).toContain('493021');
  });
});

describe('the security-change notice', () => {
  it('password CHANGED — the facts + the honest next step', () => {
    const email = securityChangeEmailBody('password_changed');
    expect(email.subject).toBe('هاناسو — رمز عبور حساب شما تغییر کرد');
    expect(email.html).toContain('نشست همهٔ دستگاه‌های دیگر');
    expect(email.html).toContain('اگر این تغییر مال شما نیست');
    expect(email.text).toContain('نشست همهٔ دستگاه‌های دیگر');
  });

  it('password SET (the first credential)', () => {
    const email = securityChangeEmailBody('password_set');
    expect(email.subject).toContain('تعیین شد');
  });

  it('no code, no fake link begging (an informational notice)', () => {
    const email = securityChangeEmailBody('password_changed');
    expect(email.html).not.toMatch(/کد یک‌بارمصرف/);
    expect(email.html).not.toMatch(/<a[^>]*>\s*(برای تغییر رمز کلیک کنید|اینجا کلیک کنید)/);
  });
});

describe('buildHanasoEmail — the frame contract', () => {
  it('accepts arbitrary body blocks (the future security emails ride the same frame)', () => {
    const { html, text } = buildHanasoEmail({
      lead: 'آزمون قاب',
      bodyHtml: '<p style="margin:0">متن آزمون</p>',
      bodyText: ['متن آزمون'],
    });
    expect(html).toContain('آزمون قاب');
    expect(html).toContain('متن آزمون');
    expect(text).toContain('متن آزمون');
    expect(html).toContain('هاناسو — مسیر درستِ یادگیری زبان ژاپنی');
  });
});

describe('account-security-push-email CP5 — the logo + copy laws', () => {
  /* THE ROOT CAUSE of the owner's screenshot: the wordmark glyph paths live
   * in NEGATIVE y (cap top -208) and the lockup translate was 152 — putting
   * the cap top 56 units ABOVE the viewBox: clipped from above in every
   * client. The fixed geometry (translate y=360) centers the wordmark at
   * y 152..361 with even ~150-unit margins, verified in the raster. */
  const LOCKUP_REV = readFileSync('public/brand/logo-lockup-reversed.svg', 'utf8');
  const LOCKUP = readFileSync('public/brand/logo-lockup.svg', 'utf8');
  const WORDMARK = readFileSync('public/brand/wordmark.svg', 'utf8');
  const WORDMARK_REV = readFileSync('public/brand/wordmark-reversed.svg', 'utf8');
  const SECURITY_VIEW = readFileSync('src/app/settings/security/security-view.tsx', 'utf8');
  const CLIPBOARD = readFileSync('src/lib/clipboard.ts', 'utf8');

  it('THE SIGN LAW — the lockup wordmark translate centers the glyphs INSIDE the box', () => {
    /* glyphs span translate_y-208 .. translate_y+2.95; the mark spans
     * 104..408; even centering needs translate_y = 360 (not 152 — that put
     * the cap top at -56, above the viewBox: the clipped logo). */
    for (const svg of [LOCKUP_REV, LOCKUP]) {
      expect(svg).toMatch(/transform="translate\(622 360\)"/);
      expect(svg).not.toMatch(/transform="translate\(622 152\)"/);
    }
  });

  it('the standalone wordmark twins carry the centering translate (never a bare negative-y group)', () => {
    for (const svg of [WORDMARK, WORDMARK_REV]) {
      expect(svg).toMatch(/transform="translate\(0 360(\.0)?\)"/);
    }
  });

  it('the email header image carries BOTH width and height (Outlook resamples without them)', () => {
    const email = otpEmailBody('123456', 'login', 10);
    expect(email.html).toMatch(/<img[^>]*width="220"[^>]*height="54"/);
    expect(email.html).toContain('padding:20px 0 24px 0');
  });

  it('THE COPY LAW — no fake copy button in the email; the honest guidance line instead', () => {
    const email = otpEmailBody('654321', 'login', 10);
    expect(email.html).not.toContain('<button');
    expect(email.html).not.toContain('onclick');
    expect(email.html).toContain('روی کد بزن و نگه‌دار تا انتخاب شود');
  });

  it('the digits never glue — pure letter-spacing, NO separator characters (copy stays clean)', () => {
    const email = otpEmailBody('493021', 'login', 10);
    /* the code block carries the RAW code — a copy yields exactly 6 digits */
    expect(email.html).toContain('>493021<');
    expect(email.html).toContain('letter-spacing:10px');
    /* no literal separator characters between digits (they would ride on copy) */
    expect(email.html).not.toMatch(/49[\u2009\u00a0 ]30/);
  });

  it('the light-scheme hint rides along (forced-dark clients keep the card colors)', () => {
    const email = otpEmailBody('123456', 'login', 10);
    expect(email.html).toContain('<meta name="color-scheme" content="light">');
  });

  it('the REAL copy button lives on the WEB verify page — the Clipboard ladder with the honest fallback', () => {
    expect(SECURITY_VIEW).toContain('onClick={() => void copyCode()}');
    expect(SECURITY_VIEW).toContain('data-otp-copy-row');
    expect(SECURITY_VIEW).toContain('fa.settings.otpCopyCode');
    /* the ladder: modern API first, the legacy dance second, false → manual hint */
    expect(CLIPBOARD).toContain('navigator.clipboard?.writeText');
    expect(CLIPBOARD).toContain("document.execCommand('copy')");
    expect(CLIPBOARD).toContain('return false;');
  });
});
