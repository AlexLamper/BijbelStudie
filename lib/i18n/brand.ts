/**
 * The name and address of the site per language. In the Netherlands BijbelStudie
 * on www.bijbelstudie.io, everywhere else BibleLeap on <taal>.bibleleap.app.
 *
 * A language is its own subdomain, not a folder: every language is its own
 * build, and a folder would need one project in front of the others, which
 * doubles the traffic bill and breaks every "/api/..." address in the code.
 */
import { LOCALE, type Locale } from "./locale";

interface Brand {
  name: string;
  /** The name in two halves: the second one is green in the logo. */
  mark: readonly [string, string];
  /** Canonical origin, no slash at the end. */
  origin: string;
  /** As printed on share images and in text. */
  host: string;
  alternateNames: readonly string[];
  ogLocale: string;
  email: string;
  /** Sender of our mails when EMAIL_FROM is not set. */
  from: string;
  instagram: string | null;
  tiktok: string | null;
  twitter: string | null;
  homeImage: string;
  /** The app in the App Store; Apple sends a visitor without a country to their own store. */
  appStoreUrl: string;
  /** Folder with the official store badges in this language (800x238 and 646x192, same file names everywhere). */
  badges: string;
  /** Dutch: the file in public/. Elsewhere app/app.webmanifest/route.ts writes it from this object. */
  manifest: string;
  /** Countries we write for, for structured data. Empty: the whole world. */
  countries: readonly string[];
}

const NL: Brand = {
  name: "BijbelStudie",
  mark: ["Bijbel", "Studie"],
  origin: "https://www.bijbelstudie.io",
  host: "bijbelstudie.io",
  alternateNames: ["bijbelstudie.io"],
  ogLocale: "nl_NL",
  email: "info@bijbelstudie.io",
  from: "BijbelStudie <noreply@mail.bijbelstudie.io>",
  instagram: "https://www.instagram.com/bijbelstudie.io",
  tiktok: "https://www.tiktok.com/@bijbelstudie.io",
  twitter: "@BijbelStudieEdu",
  homeImage: "/images/og/home-2026-12-b.jpg",
  appStoreUrl: "https://apps.apple.com/nl/app/bijbelstudie-lees-leer/id6800668187",
  badges: "/images/hero",
  manifest: "/site.webmanifest",
  countries: ["Nederland", "België"],
};

const leap = (taal: Locale, ogLocale: string, countries: readonly string[] = []): Brand => ({
  name: "BibleLeap",
  mark: ["Bible", "Leap"],
  origin: `https://${taal}.bibleleap.app`,
  host: "bibleleap.app",
  alternateNames: ["Bible Leap", "bibleleap.app"],
  ogLocale,
  // The mailbox we already read. Becomes an own address once it exists and forwards.
  email: "info@bijbelstudie.io",
  from: "BibleLeap <noreply@mail.bibleleap.app>",
  // No accounts yet: a link to an account we do not run is worse than none.
  instagram: null,
  tiktok: null,
  twitter: null,
  // Drawn by app/og/route.tsx in the language of the build.
  homeImage: "/og?title=BibleLeap&v=2",
  appStoreUrl: "https://apps.apple.com/app/id6800668187",
  badges: `/images/hero/${taal}`,
  manifest: "/app.webmanifest",
  countries,
});

const BRANDS: Record<Locale, Brand> = {
  nl: NL,
  proef: NL,
  de: leap("de", "de_DE", ["Deutschland", "Österreich", "Schweiz"]),
  en: leap("en", "en_US"),
  es: leap("es", "es_ES"),
  pt: leap("pt", "pt_BR"),
  fr: leap("fr", "fr_FR"),
  af: leap("af", "af_ZA"),
};

export const BRAND = BRANDS[LOCALE];
