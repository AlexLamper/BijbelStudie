import { tr } from "./i18n";
/**
 * The browser side of the profile photo, mirroring the app
 * (profile_avatar_editor.dart / profile_repository.dart): resize to at most
 * 512 px, JPEG quality 85, then `POST /api/v1/me/avatar`. The route accepts the
 * website's session cookie and does the real validation.
 */

export const AVATAR_ACCEPT = 'image/jpeg,image/png,image/webp';
export const AVATAR_MAX_EDGE = 512;
/** Same cap as lib/userAvatar.ts `MAX_AVATAR_BYTES`, which is server-only. */
export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;

export const AVATAR_TOO_LARGE = tr("lib.avatarClient.deze-foto-is-te-groot-maximaal");
export const AVATAR_UNSUPPORTED = tr("lib.avatarClient.dit-bestandstype-wordt-niet-ondersteund-kies");

/** Scales down to fit the box, keeping the aspect ratio; never scales up. */
export function fitWithin(width: number, height: number, max = AVATAR_MAX_EDGE) {
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

export function avatarErrorMessage(status: number, fallback: string): string {
  if (status === 413) return tr("lib.avatarClient.deze-foto-is-te-groot-maximaal-2");
  if (status === 400 || status === 415 || status === 422) return AVATAR_UNSUPPORTED;
  if (status === 429) return tr("lib.avatarClient.je-hebt-te-vaak-een-foto");
  return fallback;
}

async function resize(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(AVATAR_UNSUPPORTED);
  }
  const { width, height } = fitWithin(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error(tr("lib.avatarClient.foto-uploaden-mislukt-probeer-het-opnieuw"));
  // JPEG has no alpha; transparent pixels would otherwise turn black.
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, width, height);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.85));
  if (!blob) throw new Error(tr("lib.avatarClient.foto-uploaden-mislukt-probeer-het-opnieuw"));
  return blob;
}

async function send(init: RequestInit, fallback: string): Promise<string | null> {
  let res: Response;
  try {
    res = await fetch('/api/v1/me/avatar', init);
  } catch {
    throw new Error(fallback);
  }
  if (!res.ok) throw new Error(avatarErrorMessage(res.status, fallback));
  const body = (await res.json()) as { image?: string | null };
  return body.image ?? null;
}

/** Resizes and uploads; resolves to the new `User.image`. Throws a Dutch message. */
export async function uploadAvatar(file: File): Promise<string | null> {
  if (!AVATAR_ACCEPT.split(',').includes(file.type)) throw new Error(AVATAR_UNSUPPORTED);
  const blob = await resize(file);
  if (blob.size > AVATAR_MAX_BYTES) throw new Error(AVATAR_TOO_LARGE);
  const form = new FormData();
  form.append('file', blob, 'avatar.jpg');
  return send({ method: 'POST', body: form }, tr("lib.avatarClient.foto-uploaden-mislukt-probeer-het-opnieuw"));
}

/** Removes the upload; resolves to the provider picture, or null. */
export function deleteAvatar(): Promise<string | null> {
  return send({ method: 'DELETE' }, tr("lib.avatarClient.foto-verwijderen-mislukt-probeer-het-opnieuw"));
}
