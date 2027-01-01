/**
 * Which language this build serves. Unset means Dutch, so bijbelstudie.io needs
 * no configuration and cannot end up in another language by a missing variable.
 * "proef" is not a language: it puts marks around every dictionary text, see
 * scripts/i18n/check.mjs --proef.
 */
export const LOCALES = ["nl", "de", "en", "es", "pt", "fr", "af", "proef"] as const;
export type Locale = (typeof LOCALES)[number];

const raw = process.env.NEXT_PUBLIC_SITE_LOCALE || "nl";
if (!(LOCALES as readonly string[]).includes(raw)) {
  throw new Error(`NEXT_PUBLIC_SITE_LOCALE="${raw}" is geen bekende taal (${LOCALES.join(", ")})`);
}
export const LOCALE = raw as Locale;

const INTL_TAGS: Record<Locale, string> = {
  nl: "nl-NL", de: "de-DE", en: "en-US", es: "es-ES", pt: "pt-BR", fr: "fr-FR", af: "af-ZA", proef: "nl-NL",
};
/** For dates, numbers, sorting and structured data. */
export const INTL_LOCALE = INTL_TAGS[LOCALE];
/** For <html lang>. */
export const HTML_LANG = LOCALE === "proef" ? "nl" : LOCALE;
/** The language whose Bibles, commentaries and voices a reader gets first. */
export const CONTENT_LANG = HTML_LANG;

const TIME_ZONES: Record<Locale, string> = {
  nl: "Europe/Amsterdam", de: "Europe/Berlin", en: "America/New_York", es: "Europe/Madrid", pt: "America/Sao_Paulo",
  fr: "Europe/Paris", af: "Africa/Johannesburg", proef: "Europe/Amsterdam",
};
/**
 * The day a reader lives in when we do not know better. Right for a language
 * spoken in one zone; English and Spanish need the reader's own zone before
 * they launch (see docs/i18n/STAND.md).
 */
export const SITE_TIME_ZONE = TIME_ZONES[LOCALE];
