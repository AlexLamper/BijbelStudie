import { createHash } from 'crypto';
import { BASE_URL } from './seo/constants';

/** Hard cap on the uploaded file. Vercel's request body limit is ~4.5 MB. */
export const MAX_AVATAR_BYTES = 2 * 1024 * 1024;

export type AvatarContentType = 'image/jpeg' | 'image/png' | 'image/webp';

/**
 * What the bytes ARE, not what the client claimed. Returns null for anything
 * but JPEG, PNG or WebP.
 */
export function sniffImageType(buf: Uint8Array): AvatarContentType | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
  ) {
    return 'image/png';
  }
  // RIFF....WEBP
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) {
    return 'image/webp';
  }
  return null;
}

/** Public, cache-busted URL stored in `User.image`. */
export function avatarUrl(userId: string, updatedAt: Date): string {
  return `${BASE_URL}/api/v1/avatars/${userId}?v=${updatedAt.getTime()}`;
}

/** Strong ETag; changes whenever the row is rewritten. */
export function avatarEtag(updatedAt: Date, bytes: number): string {
  const h = createHash('sha1').update(`${updatedAt.getTime()}:${bytes}`).digest('hex').slice(0, 20);
  return `"${h}"`;
}

/** True when the stored `User.image` points at an uploaded avatar. */
export function isUploadedAvatarUrl(image: string | null | undefined): boolean {
  return Boolean(image && image.startsWith(`${BASE_URL}/api/v1/avatars/`));
}
