import { APP_STORE_URL, PLAY_STORE_URL } from "../../lib/appStore";
import { tr } from "../../lib/i18n";
import { BRAND } from "../../lib/i18n/brand";
import { HTML_LANG, INTL_LOCALE } from "../../lib/i18n/locale";
import { HOME_TITLE } from "../../lib/seo/constants";

/**
 * The web app manifest of a build in another language. The Dutch site keeps
 * its own file, public/site.webmanifest; BRAND.manifest says which one a page
 * links to. Keep the two alike.
 */
export const dynamic = "force-static";

const icon = (src: string, sizes: string, type: string, purpose: string) => ({ src, sizes, type, purpose });

export function GET() {
  if (BRAND.manifest !== "/app.webmanifest") return new Response("Not found", { status: 404 });
  const manifest = {
    id: "/",
    name: HOME_TITLE,
    short_name: BRAND.name,
    description: tr("app.layout.bijbelstudie-is-de-plek-voor-bijbelstudie"),
    lang: INTL_LOCALE,
    dir: "ltr",
    categories: ["education", "books", "lifestyle"],
    start_url: `${BRAND.origin}/`,
    scope: `${BRAND.origin}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0D9488",
    icons: [
      icon("/icon.svg?v=2", "any", "image/svg+xml", "any"),
      icon("/images/icon-192.png?v=2", "192x192", "image/png", "any"),
      icon("/images/icon-512.png?v=2", "512x512", "image/png", "any"),
      icon("/images/icon-maskable-512.png?v=2", "512x512", "image/png", "maskable"),
    ],
    related_applications: [
      { platform: "play", url: PLAY_STORE_URL, id: "com.bijbelstudie.app" },
      { platform: "itunes", url: APP_STORE_URL },
    ],
    prefer_related_applications: false,
  };
  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { "Content-Type": "application/manifest+json; charset=utf-8", "Content-Language": HTML_LANG },
  });
}
