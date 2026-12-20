/**
 * HANASO — GET /api/push/vapid (HOME-DASHBOARD CP-2).
 *
 * The server's Web-Push public key — the client needs it as
 * `applicationServerKey` when subscribing (the subscription is bound to
 * this key pair; the private half never leaves the server).
 */
import { NextResponse } from 'next/server';

import { jsonEnvelope } from '@/lib/api/guard';
import { getVapidKeys } from '@/modules/dashboard/push';

export const dynamic = 'force-dynamic';

export async function GET(): Promise<NextResponse> {
  try {
    const { publicKey } = await getVapidKeys();
    return jsonEnvelope({ ok: true, data: { publicKey } }, 200);
  } catch (err) {
    console.error('[dashboard/push] vapid read failed', err);
    return jsonEnvelope(
      { ok: false, error: { code: 'push/vapid_failed', message: 'خواندن کلید اعلان ناموفق بود.' } } as never,
      500,
    );
  }
}
