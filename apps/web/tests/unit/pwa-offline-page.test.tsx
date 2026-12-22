// @vitest-environment jsdom
/**
 * PHASE-3 CP-1 — the offline shell (/offline).
 *
 * A static page: no stores, no auth — it must render from the service
 * worker's cache exactly as it renders online, with the honest retry door.
 */
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';

import OfflinePage from '@/app/offline/page';

describe('offline shell', () => {
  it('renders the honest offline copy + the retry door', () => {
    const { container, getByRole } = render(OfflinePage());
    expect(container.textContent).toContain('اینترنت قطع است');
    expect(container.textContent).toContain('کارت‌هایی که از قبل آماده');
    expect(getByRole('button', { name: 'تلاش دوباره' })).toBeTruthy();
  });
});
