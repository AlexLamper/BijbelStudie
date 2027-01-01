import { INTL_LOCALE, LOCALE, type Locale } from "./i18n/locale";

export interface CloudVoice {
  id: string;
  googleId: string;
  name: string;
  gender: "F" | "M";
  description: string;
}

/** Google's language code of the voices in this build. */
export const VOICE_LANG = INTL_LOCALE;

/** Same two ids in every language, so a saved choice keeps working. */
const PER_LANGUAGE: Partial<Record<Locale, CloudVoice[]>> = {
  de: [
    { id: "diana", googleId: "de-DE-Wavenet-C", name: "Frau", gender: "F", description: "Deutsche Frauenstimme" },
    { id: "bram",  googleId: "de-DE-Wavenet-B", name: "Mann", gender: "M", description: "Deutsche Männerstimme" },
  ],
  en: [
    { id: "diana", googleId: "en-US-Wavenet-F", name: "Woman", gender: "F", description: "American female voice" },
    { id: "bram",  googleId: "en-US-Wavenet-D", name: "Man",   gender: "M", description: "American male voice" },
  ],
};

export const CLOUD_VOICES: CloudVoice[] = PER_LANGUAGE[LOCALE] ?? [
  { id: "diana", googleId: "nl-NL-Wavenet-D", name: "Vrouw", gender: "F", description: "Nederlandse vrouwenstem" },
  { id: "bram",  googleId: "nl-NL-Wavenet-B", name: "Man",   gender: "M", description: "Nederlandse mannenstem" },
];

export function getCloudVoice(id: string): CloudVoice | undefined {
  return CLOUD_VOICES.find(v => v.id === id);
}
