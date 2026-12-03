import type { NextRequest } from 'next/server';
import { corsPreflight, handleV1Error, jsonV1 } from '../../../../../lib/apiV1';
import { requireAdminApi } from '../../../../../lib/adminApiGuard';
import { clampLimit, paymentLog } from '../../../../../lib/adminPayments';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * GET /api/v1/admin/payments?limit=
 *
 * The same payment log the website's /beheer/betalingen shows, for the app's
 * beheer screen. Admin is verified here, server-side, on every call.
 */
export async function GET(req: NextRequest) {
  try {
    const guard = await requireAdminApi(req);
    if (!guard.ok) return guard.response;

    const limit = clampLimit(new URL(req.url).searchParams.get('limit'));
    return jsonV1(await paymentLog(limit));
  } catch (error) {
    return handleV1Error(error);
  }
}
