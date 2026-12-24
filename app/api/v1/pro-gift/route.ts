import type { NextRequest } from 'next/server';
import connectMongoDB from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { corsPreflight, handleV1Error, jsonV1 } from '../../../../lib/apiV1';
import { requireUser } from '../../../../lib/apiAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * POST /api/v1/pro-gift - the gift screen was opened or closed, on either
 * client (bearer or the website's cookie). It is not shown again for this gift;
 * a new gift writes a new notice (lib/proGift.ts).
 */
export async function POST(req: NextRequest) {
  try {
    const user = await requireUser(req);
    await connectMongoDB();
    const result = await User.updateOne(
      { _id: user.id, 'proGiftNotice.grantedAt': { $exists: true }, 'proGiftNotice.seenAt': { $exists: false } },
      { $set: { 'proGiftNotice.seenAt': new Date() }, $unset: { 'proGiftNotice.from': '' } },
    );
    return jsonV1({ ok: true, first: result.modifiedCount === 1 });
  } catch (error) {
    return handleV1Error(error);
  }
}
