/**
 * JaBlock — جزیرهٔ LTR برای متن ژاپنی بدون روبی (KB components.css).
 * متن سادهٔ ژاپنی هم از همان مسیر جزیره استفاده می‌کند — یک مسیر رندر، یک قاعده
 * (spike M0-08 §۶-۳-۴). برای متن روبی‌دار از FuriganaText استفاده کنید.
 *
 * WRITING-UX 2026-12-09: rest props (data-* / aria-*) now FORWARD — the
 * review surfaces hang test/DOM hooks (data-vocab-front="term", …) on the
 * Japanese text itself; they were silently dropped before.
 */
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { cn } from '@/lib/utils';

export interface JaBlockProps extends ComponentPropsWithoutRef<'span'> {
  children: ReactNode;
  lang?: string; // پیش‌فرض 'ja' (WCAG 3.1.2)
  variant?: 'ui' | 'serif' | 'ud';
  className?: string;
}

export function JaBlock({ children, lang = 'ja', variant = 'ui', className, ...rest }: JaBlockProps) {
  return (
    <span lang={lang} dir="ltr" className={cn('ja-block', variant !== 'ui' && variant, className)} {...rest}>
      {children}
    </span>
  );
}
