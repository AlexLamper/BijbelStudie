import type { NextConfig } from "next";
import fs from "fs";
import path from "path";
import { vervang } from "./scripts/i18n/vervang";

/** The language of this build, see lib/i18n/locale.ts. Unset = Dutch. "proef" marks every text, to find what is still hard-coded. */
const LOCALE = process.env.NEXT_PUBLIC_SITE_LOCALE || "nl";

/** Lessons per language, see lib/leerpad/server.ts. */
const LESSONS = LOCALE === "nl" || LOCALE === "proef" ? "lessons" : `lessons.${LOCALE}`;

const nextConfig: NextConfig = {
  // Only a build for another language touches webpack; the Dutch one is configured exactly as before.
  ...(LOCALE === "nl" ? {} : {
    webpack(config, { webpack }) {
      config.plugins.push(new webpack.NormalModuleReplacementPlugin(
        /i18n[\\/]dict[\\/]nl\.json$|^\.\/dict\/nl\.json$/,
        path.join(__dirname, `lib/i18n/dict/${LOCALE}.json`),
      ));
      // Verse numbers of the language's own Bible (lib/leerpad/verseNumbering.ts); the Dutch build has none.
      const bijbel = ({ de: "luther1912", en: "bsb", es: "rv1909", pt: "blivre", fr: "lsg1910" } as Record<string, string>)[LOCALE];
      if (bijbel) config.plugins.push(new webpack.NormalModuleReplacementPlugin(/^\.\/telling\.json$/, path.join(__dirname, `lib/i18n/telling/${bijbel}.json`)));
      // Place names, if this language has a file; otherwise nl.json stays, which is empty.
      const plaatsen = path.join(__dirname, `lib/i18n/places/${LOCALE}.json`);
      if (fs.existsSync(plaatsen)) config.plugins.push(new webpack.NormalModuleReplacementPlugin(/^\.\/places\/nl\.json$/, plaatsen));
      // Long texts: lib/content.<taal> and lib/data.<taal> take the place of the Dutch files.
      config.plugins.push(new webpack.NormalModuleReplacementPlugin(/^(\.{1,2}(\/|$)|@\/)/, vervang(__dirname, LOCALE)));
      return config;
    },
  }),
  // Lets a build run against its own output directory
  // (`NEXT_DIST_DIR=.next-verify next build`) so a verification build cannot
  // overwrite the chunks a running `next dev` is serving - which corrupts both
  // and shows up as "Cannot find module './1234.js'".
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Every route is Dutch. These 308s keep old English URLs (and anything already
  // indexed or bookmarked) alive and pass their link equity to the new path.
  // A permanent redirect must never shadow a real route - /plans used to point at
  // /studies, which made the whole Leesplannen page unreachable from the sidebar.
  async redirects() {
    return [
      { source: "/admin",                 destination: "/beheer",                  permanent: true },
      { source: "/admin/users",           destination: "/beheer/gebruikers",       permanent: true },
      { source: "/admin/insights",        destination: "/beheer/inzichten",        permanent: true },
      { source: "/admin/:path*",          destination: "/beheer/:path*",           permanent: true },
      { source: "/study",                 destination: "/studie",                  permanent: true },
      { source: "/study/:path*",          destination: "/studie/:path*",           permanent: true },
      { source: "/read",                  destination: "/lezen",                   permanent: true },
      // /lezen has no sub-routes (the book and chapter live in the query), so
      // the old /read/<...> paths land on the reader itself, not on a 404.
      { source: "/read/:path*",           destination: "/lezen",                   permanent: true },
      // Locale-prefixed URLs from the bilingual era. The site is Dutch-only and
      // there is no /nl or /en route to shadow.
      { source: "/nl",                    destination: "/",                        permanent: true },
      { source: "/nl/:path*",             destination: "/:path*",                  permanent: true },
      { source: "/en",                    destination: "/",                        permanent: true },
      { source: "/en/:path*",             destination: "/:path*",                  permanent: true },
      // /leesplannen was removed with the reading-plans feature, so these two
      // permanent redirects pointed at a 404 - exactly the failure the note
      // above warns about. Guided studies are what replaced them.
      { source: "/plans",                 destination: "/studies",                 permanent: true },
      { source: "/plans/:path*",          destination: "/studies",                 permanent: true },
      { source: "/leesplannen",           destination: "/studies",                 permanent: true },
      { source: "/leesplannen/:path*",    destination: "/studies",                 permanent: true },
      // "Bijbel in een jaar" was removed (website and app). Its page was
      // indexed and linked from /studies, so it goes back to the catalogue.
      // /leesplan is the app's own path for it, in case a shared link uses it.
      { source: "/studies/bijbel-in-een-jaar",        destination: "/studies", permanent: true },
      { source: "/studies/bijbel-in-een-jaar/:path*", destination: "/studies", permanent: true },
      { source: "/leesplan",              destination: "/studies",                 permanent: true },
      { source: "/leesplan/:path*",       destination: "/studies",                 permanent: true },
      { source: "/notes",                 destination: "/notities",                permanent: true },
      { source: "/notes/:path*",          destination: "/notities/:path*",         permanent: true },
      // /hulpbronnen was removed from the website (the app keeps its own
      // Hulpbronnen screen through /api/v1/resources). Its items all linked
      // out to DBNL, Delpher and Archive.org, which the gratis guide covers.
      { source: "/hulpbronnen",           destination: "/bijbelstudie/gratis",     permanent: true },
      { source: "/hulpbronnen/:path*",    destination: "/bijbelstudie/gratis",     permanent: true },
      { source: "/resources",             destination: "/bijbelstudie/gratis",     permanent: true },
      { source: "/resources/:path*",      destination: "/bijbelstudie/gratis",     permanent: true },
      // Only /bijbel/<boek>/<hoofdstuk> is a page (app/bijbel/[slug]/[chapter]).
      // The two shorter URLs a reader might type or trim to go to the book
      // overview; a single-segment :slug cannot match a chapter URL.
      { source: "/bijbel",                destination: "/bijbelboeken",            permanent: true },
      { source: "/bijbel/:slug",          destination: "/bijbelboeken/:slug",      permanent: true },
      { source: "/profile",               destination: "/profiel",                 permanent: true },
      { source: "/settings",              destination: "/instellingen",            permanent: true },
      { source: "/subscribe",             destination: "/abonnement",              permanent: true },
      { source: "/success",               destination: "/succes",                  permanent: true },
      { source: "/canceled",              destination: "/geannuleerd",             permanent: true },
      { source: "/community",             destination: "/groepen",                 permanent: true },
      { source: "/groups",                destination: "/groepen",                 permanent: true },
      { source: "/groups/:path*",         destination: "/groepen/:path*",          permanent: true },
      { source: "/auth/signin",           destination: "/inloggen",                permanent: true },
      { source: "/auth/register",         destination: "/registreren",             permanent: true },
      { source: "/auth/forgot-password",  destination: "/wachtwoord-vergeten",     permanent: true },
      { source: "/auth/reset-password",   destination: "/wachtwoord-herstellen",   permanent: true },
      { source: "/privacy-policy",        destination: "/privacybeleid",           permanent: true },
      { source: "/terms-of-service",      destination: "/algemene-voorwaarden",    permanent: true },
      // The favicon lived here until the icon set was consolidated on
      // /favicon.ico (public/favicon.ico). Browsers and Google cached this URL;
      // one file, so the old address follows it instead of keeping a copy.
      { source: "/images/favicon.ico",    destination: "/favicon.ico",             permanent: true },
    ]
  },
  // Fixes "multiple lockfiles" workspace root warning
  outputFileTracingRoot: path.join(__dirname),
  // Licensed text lives in ./private (synced at build time by
  // scripts/sync-data.mjs, never in /public). Dynamic fs reads aren't
  // auto-traced, so every route that reads it through lib/local-data.ts must be
  // listed here or the files are missing at runtime. Bibles and commentaries
  // are split so a bible route doesn't carry KingComments' 46 MB.
  outputFileTracingIncludes: {
    "/studie/[studyId]/[day]": [`./lib/leerpad/${LESSONS}/**/*`],
    "/api/v1/learn/guide": [`./lib/leerpad/${LESSONS}/**/*`],
    "/api/bible/**": ["./private/data/bibles/**/*"],
    "/api/ai/**": ["./private/data/bibles/**/*"],
    "/api/v1/ai/**": ["./private/data/bibles/**/*"],
    "/api/v1/daytext": ["./private/data/bibles/**/*"],
    "/api/v1/daytext/history": ["./private/data/bibles/**/*"],
    "/api/v1/dashboard": ["./private/data/bibles/**/*"],
    "/api/v1/notifications/copy": ["./private/data/bibles/**/*"],
    "/api/v1/bibles/**": ["./private/data/bibles/**/*"],
    "/api/v1/search": ["./private/data/bibles/**/*"],
    "/api/v1/study-lesson-state": ["./private/data/bibles/**/*"],
    "/api/v1/study-progress": ["./private/data/bibles/**/*"],
    "/api/commentary": ["./private/data/commentaries/**/*"],
    "/api/v1/commentaries/**": ["./private/data/commentaries/**/*"],
    // Cross-reference shards are CC BY, so they live in ./public rather than
    // ./private - but the reason they are listed here is the same one: the
    // route builds its path at runtime, nothing static-analyses that, and an
    // untraced file is simply absent from the lambda. The website reads the
    // very same files straight off the CDN and needs no entry.
    "/api/v1/crossrefs/**": ["./public/data/crossrefs/v1/**/*"],
    // Bronnen are prerendered (pages and /api/v1/bronnen alike), so these reads
    // happen at build. Listed anyway so a revalidation can never find the
    // folder missing and quietly publish an empty library.
    "/api/v1/bronnen/**": ["./lib/content/bronnen/data/*.json"],
  },
  /**
   * Headers that affect Core Web Vitals or crawling. Nothing decorative here -
   * every entry either speeds up a repeat visit or tells a crawler something
   * it cannot infer.
   */
  async headers() {
    return [
      // Fingerprinted build output never changes under the same URL - in a
      // production build. `next dev` serves app chunks under fixed names
      // (`/_next/static/chunks/app/page.js`), so the same header there pins
      // the browser to the first copy it saw for a year: a client component
      // added later is missing from the cached chunk, and the page dies on
      // load with "Cannot read properties of undefined (reading 'call')".
      ...(process.env.NODE_ENV === "production"
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
              ],
            },
          ]
        : []),
      {
        // OG cards are a pure function of their query string.
        source: "/og",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Cross-reference shards. The website reads these directly, so this
        // header is the whole caching story for the web path - no function is
        // involved at all. The URL carries the dataset version (`/v1/`) and a
        // data change bumps it to `/v2/`, which is what makes a year on the
        // shared copy safe; the browser copy stays a day so a reader is never
        // more than that behind a corrected shard.
        source: "/data/crossrefs/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        // The app's background music. A file is never changed under its name
        // (a new recording gets a new name), so a year on every copy is safe.
        source: "/audio/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // Loaded cross-origin by the external slideshow generator (canvas
        // needs CORS to export an image that contains it).
        source: "/images/appstore-badge.png",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          // HSTS: without it the first request to http:// still costs a
          // redirect hop, which shows up in field data as slower LCP.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  experimental: {
    // Icon and primitive barrels: an `import { X } from "lucide-react"` pulls
    // the whole barrel into the module graph, which is thousands of modules
    // per route in dev and a bigger client chunk in production. This rewrites
    // each named import to its own deep import at build time. Next already
    // does this for a handful of well-known packages; these are the ones this
    // app uses that are not on that list, plus the two that are, so the set is
    // explicit and survives a Next upgrade.
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@radix-ui/react-avatar",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-label",
      "@radix-ui/react-slot",
      "@radix-ui/react-switch",
      "@radix-ui/react-toast",
      "@radix-ui/react-tooltip",
    ],
  },
  images: {
    // AVIF first, WebP as fallback. Images are the largest LCP element on the
    // landing page and the study cards.
    formats: ["image/avif", "image/webp"],
    qualities: [50, 75, 85, 95],
    // No remote sources: /_next/image is billed per transformation, and an open
    // host pattern lets anyone run it on any file there. Remote pictures are
    // shown with `unoptimized` or a plain <img>.
    remotePatterns: [],
  },
};

export default nextConfig;
