import { tr } from "../../../../../lib/i18n";
import type { NextRequest } from 'next/server';
import connectMongoDB from '../../../../../lib/mongodb';
import User from '../../../../../models/User';
import UserAvatar from '../../../../../models/UserAvatar';
import { corsPreflight, errorV1, handleV1Error, jsonV1 } from '../../../../../lib/apiV1';
import { requireUser, toAuthUser } from '../../../../../lib/apiAuth';
import { serialiseUser } from '../../../../../lib/mobileAuthFlow';
import { checkRateLimit, clientIp } from '../../../../../lib/mobileRateLimit';
import { avatarUrl, isUploadedAvatarUrl, MAX_AVATAR_BYTES, sniffImageType } from '../../../../../lib/userAvatar';
import { pickPreferences } from '../../../../../lib/mePreferences';
import { tooManyV1 } from '../../../../../lib/writeGuard';
import { LIMITS } from '../../../../../lib/limits';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * POST /api/v1/me/avatar - multipart/form-data, field `file`.
 * 200: same body as GET /api/v1/me. 400 NO_FILE | UNSUPPORTED_IMAGE | EMPTY_FILE,
 * 413 FILE_TOO_LARGE, 429 RATE_LIMITED.
 */
export async function POST(req: NextRequest) {
  try {
    const caller = await requireUser(req);

    const limit = checkRateLimit(`avatar:${caller.id}`, 10, 60 * 60);
    if (!limit.allowed) {
      return errorV1('RATE_LIMITED', 429, tr("app.api.v1.me.avatar.route.probeer-het-over-s-opnieuw", { retryAfterSeconds: limit.retryAfterSeconds }));
    }

    // Cheap pre-check before buffering a huge body.
    const declared = Number(req.headers.get('content-length'));
    if (Number.isFinite(declared) && declared > MAX_AVATAR_BYTES + 64 * 1024) {
      return errorV1('FILE_TOO_LARGE', 413, tr("app.api.v1.me.avatar.route.de-foto-is-te-groot-maximaal"));
    }

    const full = await tooManyV1([
      [LIMITS.avatarIpDay, clientIp(req)],
      [LIMITS.avatarGlobalDay, 'all'],
    ]);
    if (full) return full;

    let form: FormData;
    try {
      form = await req.formData();
    } catch {
      return errorV1('NO_FILE', 400, tr("app.api.v1.me.avatar.route.stuur-een-formulier-met-het-veld"));
    }
    const file = form.get('file');
    if (!file || typeof file === 'string' || typeof (file as Blob).arrayBuffer !== 'function') {
      return errorV1('NO_FILE', 400, tr("app.api.v1.me.avatar.route.het-veld-file-ontbreekt"));
    }
    if ((file as Blob).size > MAX_AVATAR_BYTES) {
      return errorV1('FILE_TOO_LARGE', 413, tr("app.api.v1.me.avatar.route.de-foto-is-te-groot-maximaal"));
    }
    const buf = Buffer.from(await (file as Blob).arrayBuffer());
    if (buf.length === 0) return errorV1('EMPTY_FILE', 400, tr("app.api.v1.me.avatar.route.het-bestand-is-leeg"));
    if (buf.length > MAX_AVATAR_BYTES) {
      return errorV1('FILE_TOO_LARGE', 413, tr("app.api.v1.me.avatar.route.de-foto-is-te-groot-maximaal"));
    }

    const contentType = sniffImageType(buf);
    if (!contentType) {
      return errorV1('UNSUPPORTED_IMAGE', 400, tr("app.api.v1.me.avatar.route.alleen-jpeg-png-of-webp-is"));
    }

    await connectMongoDB();
    const updatedAt = new Date();
    await UserAvatar.findOneAndUpdate(
      { userId: caller.id },
      { $set: { contentType, data: buf, bytes: buf.length, updatedAt } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    // A website Google sign-up has its Google picture only in `image`. Keep it,
    // so removing the upload can fall back to it.
    const before = await User.findById(caller.id).select('image providerImage');
    const keep =
      before?.image && !before.providerImage && !isUploadedAvatarUrl(before.image)
        ? { providerImage: before.image }
        : {};
    const doc = await User.findByIdAndUpdate(
      caller.id,
      { $set: { ...keep, image: avatarUrl(caller.id, updatedAt) } },
      { new: true },
    );
    if (!doc) return errorV1('NOT_FOUND', 404);

    return jsonV1({ ...serialiseUser(toAuthUser(doc)), preferences: pickPreferences(doc.preferences) });
  } catch (error) {
    return handleV1Error(error);
  }
}

/**
 * DELETE /api/v1/me/avatar - removes the upload and falls back to the
 * provider picture (Google), or null. 200: same body as GET /api/v1/me.
 */
export async function DELETE(req: NextRequest) {
  try {
    const caller = await requireUser(req);
    await connectMongoDB();
    await UserAvatar.deleteOne({ userId: caller.id });

    const existing = await User.findById(caller.id).select('providerImage');
    if (!existing) return errorV1('NOT_FOUND', 404);
    const doc = await User.findByIdAndUpdate(
      caller.id,
      { $set: { image: existing.providerImage ?? null } },
      { new: true },
    );
    if (!doc) return errorV1('NOT_FOUND', 404);

    return jsonV1({ ...serialiseUser(toAuthUser(doc)), preferences: pickPreferences(doc.preferences) });
  } catch (error) {
    return handleV1Error(error);
  }
}
