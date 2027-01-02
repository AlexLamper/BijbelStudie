import { HTML_LANG } from "../../lib/i18n/locale"
// A build serves one language (lib/i18n/locale.ts); Dutch when nothing is set.
export const fallbackLng = HTML_LANG
export const languages = [HTML_LANG]
export const defaultNS = "translation"
export const cookieName = "i18next"

export function getOptions(lng = fallbackLng, ns = defaultNS) {
  return {
    supportedLngs: languages,
    fallbackLng,
    lng,
    fallbackNS: defaultNS,
    defaultNS,
    ns,
  }
}
