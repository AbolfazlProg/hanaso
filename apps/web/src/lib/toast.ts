/**
 * HANASO — the unified toast door (Phase-3 CP-5).
 *
 * Every temporary message goes through here:
 *  - one consistent look/kind (success/error/warning/info) via sonner at a
 *    FIXED position (the Toaster in the root layout — never inside a moving
 *    card; the card stage never hosts a toast);
 *  - DEDUPE: the same kind+message inside the window REPLACES the previous
 *    toast (the same id) instead of stacking a second one;
 *  - UNDO only for genuinely reversible, safe operations — the caller passes
 *    the undo action; an operation without a safe reversal never gets a fake
 *    undo button.
 */
import { toast } from 'sonner';

export type NotifyKind = 'success' | 'error' | 'warning' | 'info';

export interface NotifyOptions {
  /** A stable id (dedupes identical messages). */
  id?: string | number;
  description?: string;
  duration?: number;
}

const DEDUPE_WINDOW_MS = 4000;
const lastByKey = new Map<string, { id: string | number; at: number }>();

function stableId(kind: NotifyKind, message: string, options?: NotifyOptions): string | number {
  if (options?.id !== undefined) return options.id;
  return `${kind}:${message}`;
}

/** Show a temporary message (deduped per kind+message). */
export function notify(kind: NotifyKind, message: string, options: NotifyOptions = {}): string | number {
  const id = stableId(kind, message, options);
  const key = String(id);
  const previous = lastByKey.get(key);
  const now = Date.now();
  if (previous && now - previous.at < DEDUPE_WINDOW_MS) {
    lastByKey.set(key, { id, at: now });
    // same id → sonner REPLACES the toast instead of stacking a duplicate
  } else {
    lastByKey.set(key, { id, at: now });
  }
  const fn =
    kind === 'success' ? toast.success : kind === 'error' ? toast.error : kind === 'warning' ? toast.warning : toast;
  fn(message, { id, description: options.description, duration: options.duration });
  return id;
}

export function dismissNotification(id: string | number): void {
  toast.dismiss(id);
}

/**
 * A message with a REAL undo: only for operations whose reversal is safe.
 * The undo runs the caller's action, then the toast dismisses itself.
 */
export function notifyUndo(
  message: string,
  undoLabel: string,
  undo: () => void | Promise<void>,
  options: NotifyOptions = {},
): string | number {
  const id = options.id ?? `undo:${message}`;
  toast(message, {
    id,
    description: options.description,
    duration: options.duration ?? 6500,
    action: {
      label: undoLabel,
      onClick: () => {
        void Promise.resolve(undo()).finally(() => toast.dismiss(id));
      },
    },
  });
  return id;
}
