/**
 * Which language this build serves. Unset means Dutch, so bijbelstudie.io needs
 * no configuration and cannot end up in another language by a missing variable.
 */
export const LOCALES = ["nl", "de", "en", "es", "pt", "fr", "af"] as const;
export type Locale = (typeof LOCALES)[number];

const raw = process.env.NEXT_PUBLIC_SITE_LOCALE || "nl";
if (!(LOCALES as readonly string[]).includes(raw)) {
  throw new Error(`NEXT_PUBLIC_SITE_LOCALE="${raw}" is geen bekende taal (${LOCALES.join(", ")})`);
}
export const LOCALE = raw as Locale;
