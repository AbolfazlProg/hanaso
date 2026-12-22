/**
 * Button/AudioSentenceButton — تست‌های نشانه‌گذاری (TASK-M0-09).
 * حالت‌ها: default/loading/disabled + نام دسترس‌پذیر دکمهٔ صوت (الزام KB).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { AudioSentenceButton } from '@/components/patterns/audio-button';
import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('variant پیش‌فرض primary با کلاس bg-indigo + لترپرس Aizen + لبهٔ شنگرف (CP-7)', () => {
    const m = renderToStaticMarkup(<Button>ذخیره</Button>);
    expect(m).toContain('bg-indigo');
    expect(m).toContain('shadow-[var(--shadow-primary-rest)]'); // امضای Aizen — آفست سخت
    expect(m).toContain('type="button"');
  });

  it('CP-7 — the PRIMARY states ride the letterpress + shu-edge tokens (rest/hover/active)', () => {
    const m = renderToStaticMarkup(<Button>ذخیره</Button>);
    expect(m).toContain('hover:shadow-[var(--shadow-primary-hover)]');
    expect(m).toContain('active:shadow-[var(--shadow-primary-active)]');
    // the motion laws (the affordance the owner asked for)
    expect(m).toContain('hover:-translate-x-px');
    expect(m).toContain('active:translate-x-0.5');
  });

  it('CP-7 — the SECONDARY line button gets the SAME offset affordance (not a flat outline)', () => {
    const m = renderToStaticMarkup(<Button variant="secondary">انصراف</Button>);
    expect(m).toContain('shadow-[var(--shadow-line-rest)]');
    expect(m).toContain('hover:shadow-[var(--shadow-line-hover)]');
    expect(m).toContain('active:shadow-[var(--shadow-line-active)]');
    expect(m).toContain('hover:-translate-x-px');
  });

  it('CP-7 — the GHOST has a VISIBLE hover wash (never the invisible 8%)', () => {
    const m = renderToStaticMarkup(<Button variant="ghost">بستن</Button>);
    expect(m).toContain('hover:bg-ai/12');
  });

  it('CP-7 — a disabled FILL reads «unavailable»: the sunken chip surface + faint ink', () => {
    const m = renderToStaticMarkup(<Button disabled>ذخیره</Button>);
    expect(m).toContain('disabled');
    expect(m).toContain('disabled:bg-surface-sunken');
    expect(m).toContain('disabled:text-ink-faint');
    // the letterpress dies with the base law
    expect(m).toContain('disabled:shadow-none');
  });

  it('CP-7 — the design system carries the new shadow + ink tokens (the structural pin)', async () => {
    const { readFileSync } = await import('node:fs');
    const tokens = readFileSync('src/styles/tokens.css', 'utf8');
    expect(tokens).toMatch(
      /--shadow-primary-rest: inset 0 -3px 0 var\(--color-shu\), 4px 4px 0 var\(--color-letterpress\);/,
    );
    expect(tokens).toMatch(/--shadow-line-rest: 3px 3px 0 var\(--color-letterpress\);/);
    expect(tokens).toMatch(/--color-letterpress: rgba\(18, 37, 58, 0\.25\);/);
    const dark = readFileSync('src/styles/appearance.css', 'utf8');
    expect(dark).toContain('--color-letterpress: rgba(0, 0, 0, 0.5);'); // the dark palette re-inks the letterpress
  });

  it('loading → disabled + aria-busy + اسپینر + برچسب نامرئی (بدون جهش عرض — KB btn--loading)', () => {
    const m = renderToStaticMarkup(<Button loading>در حال انجام</Button>);
    expect(m).toContain('disabled');
    expect(m).toContain('aria-busy="true"');
    expect(m).toContain('invisible');
    expect(m).toContain('motion-safe:animate-[spin_var(--dur-spin)_linear_infinite]');
  });

  it('کف لمسی ۴۴px (min-h-11) روی همهٔ سایزها', () => {
    for (const size of ['default', 'sm', 'icon'] as const) {
      const m = renderToStaticMarkup(<Button size={size}>x</Button>);
      expect(m).toContain('min-h-11');
    }
    const main = renderToStaticMarkup(<Button size="main">x</Button>);
    expect(main).toContain('min-h-12'); /* اکشن اصلی ۴۸px */
  });
});

describe('AudioSentenceButton', () => {
  it('نام دسترس‌پذیر الزامی — aria-label رندر می‌شود', () => {
    const m = renderToStaticMarkup(<AudioSentenceButton aria-label="پخش صوت جمله" />);
    expect(m).toContain('aria-label="پخش صوت جمله"');
  });

  it('حالت playing → آیکن Pause و aria-busy نیست (پخش = کنترل، نه انتظار)', () => {
    const m = renderToStaticMarkup(<AudioSentenceButton aria-label="x" state="playing" />);
    expect(m).not.toContain('aria-busy');
  });

  it('حالت loading → aria-busy', () => {
    const m = renderToStaticMarkup(<AudioSentenceButton aria-label="x" state="loading" />);
    expect(m).toContain('aria-busy="true"');
  });

  it('دایره‌ای و ۴۴px (size-11 rounded-full)', () => {
    const m = renderToStaticMarkup(<AudioSentenceButton aria-label="x" />);
    expect(m).toContain('size-11');
    expect(m).toContain('rounded-full');
  });
});
