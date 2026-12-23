'use client';

/**
 * HANASO — the offline account-marker sync (OFFLINE-FIRST CP-1, 2026-12-23).
 *
 * Mounted once in the root layout. On every ROUTE CHANGE it runs the ONE
 * shared marker check (`ensureAccountMarkerChecked` — single-flight, shared
 * with the auto engine): while ONLINE it asks `/api/auth/status` «who am
 * I?» and stores the MINIMAL, NON-SENSITIVE marker (userId + display name +
 * the browser-local id) for the offline surfaces:
 *  - NO password, NO session token, NO secret is ever stored (the session
 *    cookie is httpOnly and never leaves the server's care);
 *  - signed out / guest → the marker is NOT written (offline surfaces show
 *    the honest «مهمان» state);
 *  - the marker scopes the offline stores (learnerKey — see account.ts):
 *    this is what keeps two accounts on one browser from mixing data.
 *
 * Route changes are user-driven (a login or logout is a SOFT navigation —
 * this component stays mounted while the identity under it changes), never
 * a loop: the same pathname never re-runs, there is NO time-based polling.
 * On an auth outage the old marker stays — only an explicit
 * `authenticated: false` answer clears it.
 */
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

import { ensureAccountMarkerChecked } from '@/modules/offline/account';

export function OfflineAccountSync() {
  const pathname = usePathname();
  const checkedPathRef = useRef<string | null>(null);

  useEffect(() => {
    /* Same-pathname remounts (refresh keeps the path) never double-check. */
    if (checkedPathRef.current === pathname) return;
    checkedPathRef.current = pathname;
    void ensureAccountMarkerChecked();
  }, [pathname]);

  return null;
}
