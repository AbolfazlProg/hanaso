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
