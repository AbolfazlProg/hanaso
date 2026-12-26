/**
 * HANASO — the professional EMAIL TEMPLATE (POST-RELEASE CP14, 2026-12-25).
 *
 * One branded frame for every email HANASO sends (OTP login / email link /
 * password recovery / security-change notices):
 *  - the CP10 brand identity: the bilingual lockup image header (560px asset,
 *    absolute URL — emails are read outside the app) + the Aizen palette
 *    (paper bg, white card, indigo headings, vermilion OTP digits);
 *  - Persian RTL, readable sizes (16px body — email clients' floor for fa),
 *    Tahoma/Segoe UI fallbacks (web fonts are stripped by Gmail/Outlook);
 *  - Gmail/Outlook compatibility: table-based layout, inline styles only,
 *    role="presentation", width attributes + max-width, absolute image URLs,
 *    a <style> block ONLY for the mobile media query;
 *  - CP5 (account-security-push-email) — THE LOGO LAW: the header image
 *    carries BOTH width and height attributes (Outlook's Word engine needs
 *    them to avoid resampling) and the real proportions are baked into the
 *    asset itself (even 28px top/bottom margins inside the navy band — the
 *    old asset had 0px top margin and looked clipped from above in every
 *    client); the header cell breathes 20px above + 24px below;
 *  - CP5 — THE COPY LAW: email clients block JavaScript and the Clipboard
 *    API, so NO fake copy button ever ships in the email — instead the code
 *    is REAL selectable text in its own clearly-bordered block with pure
 *    letter-spacing separation (NEVER literal separator characters — a
 *    thin-space between digits would ride along on copy and break the
 *    6-digit paste), plus a short Persian guidance line («انتخاب و کپی
 *    کن») — the REAL copy button lives on the HANASO web verify page where
 *    the Clipboard API actually works;
 *  - the OTP: selectable text, dir="ltr", generous letter-spacing, in a
 *    bordered indigo card;
 *  - the validity window in Persian digits + the one-time law + the short
 *    security note;
 *  - EVERY template ships BOTH html and plain text (the dual-version law).
 */

/** Absolute base for the brand assets (production canonical; env for local QA). */
function assetBase(): string {
  return (process.env.EMAIL_ASSET_BASE ?? 'https://hanaso.ir').replace(/\/+$/, '');
}

const COLORS = {
  paper: '#FAF7EF',
  card: '#FFFFFF',
  border: '#E8E2D4',
  indigo: '#173049',
  indigoSoft: '#4D7399',
  ink: '#2B2A28',
  inkSoft: '#5A5852',
  inkFaint: '#8A8578',
  shu: '#C2401C',
  paperTint: '#F0EBDF',
} as const;

const FONT = "'Vazirmatn','Tahoma','Segoe UI',Arial,sans-serif";

/* ------------------------------------------------------------- the frame */

interface FrameInput {
  lead: string;
  /** The card's inner HTML (already RTL-safe, inline-styled). */
  bodyHtml: string;
  /** The plain-text body lines (joined with blank lines). */
  bodyText: string[];
}

function fa(n: number): string {
  return new Intl.NumberFormat('fa-IR').format(n);
}

export function buildHanasoEmail(input: FrameInput): { html: string; text: string } {
  const html = [
    '<!DOCTYPE html>',
    '<html lang="fa" dir="rtl">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>هاناسو</title>',
    '<style>',
    '@media only screen and (max-width:600px){.h-card{padding:20px 16px !important}.h-otp{font-size:26px !important;letter-spacing:6px !important}}',
    '</style>',
    /* CP5 — a light-scheme hint: forced-dark clients (Gmail app) keep the
     * card's explicit colors instead of guessing; the image header is a
     * navy band that reads identically on light and dark. */
    '<meta name="color-scheme" content="light">',
    '<meta name="supported-color-schemes" content="light">',
    '</head>',
    `<body style="margin:0;padding:0;background-color:${COLORS.paper};">`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${COLORS.paper};">`,
    '<tr><td align="center" style="padding:24px 12px;">',
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;">`,
    /* the brand header — the CP10 bilingual lockup (CP5: even-margins asset,
     * BOTH width+height attributes for Outlook, breathing room above) */
    `<tr><td align="center" style="padding:20px 0 24px 0;">`,
    `<img src="${assetBase()}/brand/logo-email-560.png" width="220" height="54" alt="هاناسو" style="display:block;width:220px;max-width:80%;height:auto;border:0;">`,
    '</td></tr>',
    /* the card */
    '<tr><td>',
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${COLORS.card};border:1px solid ${COLORS.border};border-radius:4px;">`,
    `<tr><td class="h-card" style="padding:28px 32px;font-family:${FONT};color:${COLORS.ink};direction:rtl;text-align:right;">`,
    `<h2 style="margin:0 0 16px 0;font-size:19px;line-height:1.7;color:${COLORS.indigo};font-weight:800;">${input.lead}</h2>`,
    input.bodyHtml,
    '</td></tr>',
    '</table>',
    '</td></tr>',
    /* the footer */
    `<tr><td align="center" style="padding:20px 8px 8px 8px;font-family:${FONT};font-size:11px;line-height:1.9;color:${COLORS.inkFaint};direction:rtl;">`,
    `هاناسو — مسیر درستِ یادگیری زبان ژاپنی · <a href="${assetBase()}" style="color:${COLORS.indigoSoft};text-decoration:none;">hanaso.ir</a>`,
    '<br>',
    'این ایمیل خودکار است؛ لطفاً به آن پاسخ ندهید.',
    '</td></tr>',
    '</table>',
    '</td></tr>',
    '</table>',
    '</body>',
    '</html>',
  ].join('\n');

  const text = [
    ...input.bodyText,
    '',
    '—',
    'هاناسو — مسیر درستِ یادگیری زبان ژاپنی',
    `https://hanaso.ir`,
    'این ایمیل خودکار است؛ لطفاً به آن پاسخ ندهید.',
  ].join('\n');
  return { html, text };
}

/* ------------------------------------------------------------ the OTP email */

export type OtpPurpose = 'login' | 'link' | 'password_reset';

const OTP_LEADS: Record<OtpPurpose, string> = {
  login: 'کد ورود شما به هاناسو',
  link: 'کد تأیید اتصال ایمیل به حساب هاناسو',
  password_reset: 'کد بازیابی رمز عبور هاناسو',
};

const OTP_CONTEXT: Record<OtpPurpose, string> = {
  login: 'برای ورود به حساب‌ات، این کد شش‌رقمی را در صفحهٔ ورود وارد کن.',
  link: 'برای تأیید مالکیت این ایمیل و اتصالش به حساب‌ات، این کد شش‌رقمی را در صفحهٔ تنظیمات وارد کن.',
  password_reset: 'برای بازیابی رمز عبور، این کد شش‌رقمی را در صفحهٔ بازیابی وارد کن.',
};

/**
 * The OTP email (login + link + password recovery share the frame; only the
 * lead/context differ). The code is REAL selectable text — copyable by law.
 */
export function otpEmailBody(
  code: string,
  purpose: OtpPurpose,
  ttlMinutes: number,
): {
  subject: string;
  text: string;
  html: string;
} {
  const lead = OTP_LEADS[purpose];
  const ttlFa = fa(ttlMinutes);
  const subject = `هاناسو — ${lead}`;

  const bodyHtml = [
    `<p style="margin:0 0 20px 0;font-size:15px;line-height:2;color:${COLORS.ink};">${OTP_CONTEXT[purpose]}</p>`,
    /* the OTP card — bordered, centered, copyable; the digit separation is
     * pure letter-spacing (CP5: NO literal separator characters — a
     * thin-space would ride along on copy and break the 6-digit paste; the
     * 10px tracking at 30px font never glues) */
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 8px 0;"><tr>`,
    `<td align="center" style="background-color:${COLORS.paperTint};border:2px solid ${COLORS.indigo};border-radius:4px;padding:18px 12px;">`,
    `<div class="h-otp" dir="ltr" style="font-family:${FONT};font-size:30px;font-weight:800;letter-spacing:10px;color:${COLORS.shu};text-align:center;">${code}</div>`,
    '</td></tr></table>',
    /* CP5 — THE COPY LAW: no fake copy button in email (JS/Clipboard blocked);
     * instead the honest guidance for selecting + copying the code */
    `<p style="margin:0 0 20px 0;font-size:12px;line-height:1.9;color:${COLORS.inkSoft};text-align:center;">برای کپی‌کردن، روی کد بزن و نگه‌دار تا انتخاب شود — بعد کپی کن و در هاناسو واردش کن.</p>`,
    `<p style="margin:0 0 24px 0;font-size:14px;line-height:2;color:${COLORS.ink};">این کد <b>${ttlFa} دقیقه</b> اعتبار دارد و فقط <b>یک بار</b> قابل استفاده است.</p>`,
    `<hr style="border:0;border-top:1px solid ${COLORS.border};margin:0 0 16px 0;">`,
    `<p style="margin:0;font-size:12px;line-height:2;color:${COLORS.inkSoft};">اگر خودتان این درخواست را نداده‌اید، این پیام را نادیده بگیرید؛ حساب شما امن است و نیازی به کار دیگری نیست.</p>`,
  ].join('\n');

  const bodyText = [
    `${OTP_CONTEXT[purpose]}`,
    '',
    `کد یک‌بارمصرف: ${code}`,
    '',
    `این کد ${ttlFa} دقیقه اعتبار دارد و فقط یک بار قابل استفاده است.`,
    '',
    'اگر خودتان این درخواست را نداده‌اید، این پیام را نادیده بگیرید؛ حساب شما امن است.',
  ];

  const { html, text } = buildHanasoEmail({ lead, bodyHtml, bodyText });
  return { subject, text, html };
}

/* ------------------------------------------------- the security-change email */

export type SecurityChangeKind = 'password_set' | 'password_changed';

const SECURITY_LEADS: Record<SecurityChangeKind, string> = {
  password_set: 'رمز عبور برای حساب شما تعیین شد',
  password_changed: 'رمز عبور حساب شما تغییر کرد',
};

/**
 * The important-security-change notice (sent to the account's VERIFIED email
 * when the password is set or changed — best-effort, never blocking). No code,
 * no link begging: the facts + the honest next step.
 */
export function securityChangeEmailBody(kind: SecurityChangeKind): { subject: string; text: string; html: string } {
  const lead = SECURITY_LEADS[kind];
  const subject = `هاناسو — ${lead}`;

  const bodyHtml = [
    `<p style="margin:0 0 20px 0;font-size:15px;line-height:2;color:${COLORS.ink};">این تغییر همین حالا اعمال شده است. برای امنیت شما، نشست همهٔ دستگاه‌های دیگر از حساب شما خارج شده‌اند و فقط دستگاهی که این تغییر را انجام داده، متصل مانده است.</p>`,
    `<hr style="border:0;border-top:1px solid ${COLORS.border};margin:0 0 16px 0;">`,
    `<p style="margin:0;font-size:12px;line-height:2;color:${COLORS.inkSoft};">اگر این کار را خودتان انجام داده‌اید، این پیام فقط برای اطمینان است — کاری لازم نیست. اگر این تغییر مال شما نیست، همین حالا با بازیابی رمز از طریق ایمیل، رمز را دوباره تغییر دهید.</p>`,
  ].join('\n');

  const bodyText = [
    'این تغییر همین حالا اعمال شده است. برای امنیت شما، نشست همهٔ دستگاه‌های دیگر از حساب شما خارج شده‌اند و فقط دستگاهی که این تغییر را انجام داده، متصل مانده است.',
    '',
    'اگر این کار را خودتان انجام داده‌اید، این پیام فقط برای اطمینان است — کاری لازم نیست. اگر این تغییر مال شما نیست، همین حالا با بازیابی رمز از طریق ایمیل، رمز را دوباره تغییر دهید.',
  ];

  const { html, text } = buildHanasoEmail({ lead, bodyHtml, bodyText });
  return { subject, text, html };
}
