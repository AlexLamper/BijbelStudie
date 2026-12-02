import { Types } from 'mongoose';
import connectMongoDB from '../../../../../lib/mongodb';
import UserAvatar from '../../../../../models/UserAvatar';
import { V1_CORS_HEADERS, corsPreflight, errorV1, handleV1Error } from '../../../../../lib/apiV1';
import { avatarEtag } from '../../../../../lib/userAvatar';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * GET /api/v1/avatars/:userId - the stored photo bytes. Public on purpose:
 * avatars show up in friend lists. Immutable caching is safe because the URL in
 * `User.image` carries `?v=<updatedAt>`, so a new upload is a new URL.
 */
export async function GET(req: Request, { params }: { params: Promise<{ userId: string }> }) {
  try {
    const { userId } = await params;
    if (!Types.ObjectId.isValid(userId)) return errorV1('NOT_FOUND', 404);

    await connectMongoDB();
    const row = await UserAvatar.findOne({ userId });
    if (!row) return errorV1('NOT_FOUND', 404);

    const etag = avatarEtag(row.updatedAt, row.bytes);
    const base = {
      ...V1_CORS_HEADERS,
      ETag: etag,
      'Cache-Control': 'public, max-age=31536000, immutable',
    };

    const inm = req.headers.get('if-none-match');
    if (inm && inm.split(',').some((t) => t.trim().replace(/^W\//, '') === etag)) {
      return new Response(null, { status: 304, headers: base });
    }

    const data = Buffer.from(row.data);
    return new Response(new Uint8Array(data), {
      status: 200,
      headers: {
        ...base,
        'Content-Type': row.contentType,
        'Content-Length': String(data.length),
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch (error) {
    return handleV1Error(error);
  }
}
