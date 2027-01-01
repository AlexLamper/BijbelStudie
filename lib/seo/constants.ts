import { tr } from "../i18n";
/**
 * Single source of truth for every hard-coded SEO string on the site.
 *
 * Anything that ends up in a <link rel="canonical">, a sitemap entry or a
 * JSON-LD @id has to come from here - a mismatch between two hard-coded copies
 * of the origin is the classic way to get a page silently dropped from the
 * index.
 */

/**
 * Canonical origin. www is canonical; middleware 308s the apex onto it.
 *
 * This is the opposite of what you'd guess from how the domain is usually
 * written. Vercel's own edge-level domain redirect (Settings -> Domains, not
 * anything in this codebase) redirects the apex to www, and there is no way to
 * change that from the Vercel CLI - only the dashboard. Making www canonical
 * here matches what Vercel already does; the alternative was two redirects
 * pointing at each other, which is an infinite loop and exactly the
 * "redirected you too many times" error this fixed.
 */
export const BASE_URL = "https://www.bijbelstudie.io";

export const SITE_NAME = "BijbelStudie";

/**
 * Other spellings people search the brand by. Fed into the WebSite and
 * Organization nodes' `alternateName`, which is what Google reads (together
 * with `name`, <title> and og:site_name) to pick the site name it shows above
 * a search result - and what ties "bijbelstudie", "bijbel studie" and the bare
 * domain to this one entity.
 */
export const SITE_ALTERNATE_NAMES = [tr("lib.seo.constants.bijbelstudie"), tr("lib.seo.constants.bijbel-studie"), "bijbelstudie.io"];

/**
 * Every tab title starts with the brand: "BijbelStudie - Lezen". The one place
 * that decides the separator.
 */
export const TITLE_BRAND_PREFIX = "BijbelStudie - ";

/**
 * The homepage <title>. Brand first, then the head term in the forms people
 * search it ("bijbelstudie online", "bijbelstudie app"). Also the root
 * layout's default title, so a page without its own title still carries it.
 */
export const HOME_TITLE = tr("lib.seo.constants.bijbelstudie-bijbelstudie-online-en-in-de");

/**
 * The brand's own profiles elsewhere, for the Organization's `sameAs`. Only
 * accounts that exist and are run by BijbelStudie: a wrong profile here
 * merges someone else's entity into this one.
 */
export const INSTAGRAM_URL = "https://www.instagram.com/bijbelstudie.io";
export const TIKTOK_URL = "https://www.tiktok.com/@bijbelstudie.io";

export const SITE_LOCALE = "nl_NL";

/**
 * Twitter/X handle used for `twitter:site`. Kept in one place so a rename does
 * not leave half the pages pointing at a dead account.
 */
export const TWITTER_HANDLE = "@BijbelStudieEdu";

/** Public contact address shown in Organization structured data. */
export const CONTACT_EMAIL = "info@bijbelstudie.io";

/**
 * Stable JSON-LD node ids. Using @id lets every page reference the same
 * Organization/WebSite node instead of re-declaring it, which is what lets
 * Google merge the graph across the whole domain.
 */
export const ORG_ID = `${BASE_URL}/#organization`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
export const WEBAPP_ID = `${BASE_URL}/#webapp`;
export const IOS_APP_ID = `${BASE_URL}/#ios-app`;
export const ANDROID_APP_ID = `${BASE_URL}/#android-app`;

/** Size of the per-page OG card rendered by app/og/route.tsx. */
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

/**
 * The link preview of the home page: a designed card with a real app screen,
 * 1200x630 drawn at 2x. A new design gets a new file name, because WhatsApp,
 * Discord and friends cache the preview per image URL.
 */
export const HOME_OG_IMAGE = {
  url: `${BASE_URL}/images/og/home-2026-12-b.jpg`,
  width: 2400,
  height: 1260,
  alt: tr("lib.seo.constants.bijbelstudie-lees-de-bijbel-begrijp-wat"),
  type: "image/jpeg",
};

/**
 * Logo used in Organization structured data. Google rejects .ico here and
 * wants a real raster image, so this points at the 512px PNG.
 */
export const ORG_LOGO = `${BASE_URL}/images/icon-512.png?v=2`;

/** Absolute URL for a per-page OG card rendered by app/og/route.tsx. */
export function ogImageUrl(opts: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}): string {
  // `v` changes with the card design (here the logo): the images are cached for
  // a year, per URL, by the edge and by WhatsApp, Discord and friends.
  const params = new URLSearchParams({ title: opts.title, v: "2" });
  if (opts.subtitle) params.set("subtitle", opts.subtitle);
  if (opts.eyebrow) params.set("eyebrow", opts.eyebrow);
  return `${BASE_URL}/og?${params.toString()}`;
}

/** Join the origin with a root-relative path without doubling the slash. */
export function absoluteUrl(path: string): string {
  if (!path.startsWith("/")) return `${BASE_URL}/${path}`;
  return path === "/" ? `${BASE_URL}/` : `${BASE_URL}${path}`;
}
