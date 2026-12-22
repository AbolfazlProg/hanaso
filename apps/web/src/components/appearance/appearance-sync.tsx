'use client';

/**
 * HANASO — the app-wide appearance sync (Phase-3 CP-3).
 *
 *  - applies the stored choice on mount and keeps following the OS theme
 *    while the choice is «system»;
 *  - follows another tab's change (the storage event);
 *  - on a device with NO local choice yet, pulls the server-side preference
 *    once per session (cross-device persistence); an existing local choice
 *    always wins over the server copy.
 */
import { useEffect } from 'react';

import {
  APPEARANCE_STORAGE_KEYS,
  applyAppearance,
  applyStoredAppearance,
  readAppearance,
  watchAppearanceStorage,
  watchSystemTheme,
  writeAppearance,
} from '@/lib/appearance/client';
import { normalizeAppearance } from '@/modules/appearance/types';

const SYNC_FLAG = 'hanaso.appearance.synced.v1';

export function AppearanceSync() {
  useEffect(() => {
    applyStoredAppearance();
    const unwatchSystem = watchSystemTheme();
    const unwatchStorage = watchAppearanceStorage();

    let cancelled = false;
    try {
      const hasLocalChoice = APPEARANCE_STORAGE_KEYS.some((key) => window.localStorage.getItem(key) !== null);
      const alreadySynced = window.sessionStorage.getItem(SYNC_FLAG) === '1';
      if (!hasLocalChoice && !alreadySynced) {
        window.sessionStorage.setItem(SYNC_FLAG, '1');
        void fetch('/api/settings/prefs')
          .then((res) => res.json())
          .then((json: { ok?: boolean; data?: Record<string, unknown> }) => {
            if (cancelled || !json.ok || !json.data) return;
            const prefs = normalizeAppearance(json.data);
            writeAppearance(prefs);
            applyAppearance(prefs);
          })
          .catch(() => {
            /* offline / guest — the defaults are already applied */
          });
      }
    } catch {
      /* storage blocked — nothing to sync */
    }

    return () => {
      cancelled = true;
      unwatchSystem();
      unwatchStorage();
    };
  }, []);

  return null;
}

export { readAppearance };
