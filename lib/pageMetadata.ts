import { tr } from "./i18n";
import { Metadata } from 'next';
import {
  TITLE_BRAND_PREFIX,
  BASE_URL,
  SITE_NAME,
  SITE_LOCALE,
  TWITTER_HANDLE,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  ogImageUrl,
} from './seo/constants';

export { BASE_URL };

interface PageMetadataConfig {
  /** Goes in <title> after the brand prefix. Keep the head keyword first. */
  title: string;
  description: string;
  path: string;
  type?: string;
  indexable?: boolean;
  /** Overrides the eyebrow on the generated OG card. */
  ogEyebrow?: string;
}

/**
 * Single source of truth for canonical URLs. Every path here must be a real,
 * non-redirecting Dutch route - a canonical pointing at a 308 redirect makes
 * Google drop the page from the index. Keep in sync with app/sitemap.ts.
 *
 * A page with NO entry here inherits the root layout's metadata, which
 * canonicalises to "/". Two pages claiming "/" as their canonical is how
 * /help and /contact used to get folded into the homepage and dropped from the
 * index - so every public route needs an entry.
 */
const pageConfigs: Record<string, PageMetadataConfig> = {
  home: {
    title: tr("lib.pageMetadata.bijbelstudie-online"),
    description: tr("lib.pageMetadata.studeer-de-bijbel-online-met-commentaren"),
    path: '/',
    type: 'website'
  },
  dashboard: {
    title: tr("lib.pageMetadata.dashboard"),
    description: tr("lib.pageMetadata.je-persoonlijke-dashboard-volg-je-voortgang"),
    path: '/dashboard',
    type: 'website',
    indexable: false
  },
  study: {
    title: tr("lib.pageMetadata.bijbelstudie"),
    description: tr("lib.pageMetadata.verken-de-bijbel-online-met-commentaren"),
    path: '/studie',
    type: 'website',
    // Redirects anonymous visitors to "/" (middleware protectedRoutes), so it
    // can never render for a crawler. Advertising it as indexable only earns a
    // "Pagina met omleiding" report in Search Console.
    indexable: false
  },
  read: {
    title: tr("lib.pageMetadata.lezen"),
    description: tr("lib.pageMetadata.lees-de-bijbel-online-in-meerdere"),
    path: '/lezen',
    type: 'website',
    indexable: false
  },
  studies: {
    title: tr("lib.pageMetadata.studie"),
    description: tr("lib.pageMetadata.tien-begeleide-bijbelstudies-over-personen-thema"),
    path: '/studies',
    type: 'website'
  },
  groups: {
    title: tr("lib.pageMetadata.groepen"),
    description: tr("lib.pageMetadata.studeer-samen-in-een-bijbelstudiegroep-deel"),
    path: '/groepen',
    type: 'website',
    indexable: false
  },
  notes: {
    title: tr("lib.pageMetadata.notities"),
    description: tr("lib.pageMetadata.beheer-al-je-bijbelstudienotities-en-markeringen"),
    path: '/notities',
    type: 'website',
    indexable: false
  },
  profile: {
    title: tr("lib.pageMetadata.profiel"),
    description: tr("lib.pageMetadata.beheer-je-bijbelstudie-profiel-volg-je"),
    path: '/profiel',
    type: 'profile',
    indexable: false
  },
  profileBible: {
    title: tr("lib.pageMetadata.bijbelvoortgang"),
    description: tr("lib.pageMetadata.je-boekenkast-alle-66-bijbelboeken-met"),
    path: '/profiel/bijbel',
    type: 'profile',
    indexable: false
  },
  ranking: {
    title: tr("lib.pageMetadata.ranglijst"),
    description: tr("lib.pageMetadata.zie-wie-de-meeste-xp-heeft"),
    path: '/ranglijst',
    type: 'website',
    indexable: false
  },
  settings: {
    title: tr("lib.pageMetadata.instellingen"),
    description: tr("lib.pageMetadata.beheer-je-accountinstellingen-en-voorkeuren"),
    path: '/instellingen',
    type: 'website',
    indexable: false
  },
  feedback: {
    title: tr("lib.pageMetadata.feedback"),
    description: tr("lib.pageMetadata.deel-je-feedback-en-help-bijbelstudie"),
    path: '/feedback',
    type: 'website',
    indexable: false
  },
  subscribe: {
    title: tr("lib.pageMetadata.prijzen-wat-gratis-is-en-wat"),
    // Keep any price in this snippet identical to what Stripe actually charges
    // (lib/pricing.ts). A derived per-week/per-month figure without its billing
    // period is exactly what the EU Omnibus price-indication rules forbid.
    description: tr("lib.pageMetadata.gratis-met-kingcomments-pro-alle-vijf"),
    path: '/abonnement',
    type: 'website'
  },
  help: {
    title: tr("lib.pageMetadata.help-en-veelgestelde-vragen"),
    description: tr("lib.pageMetadata.antwoorden-op-de-meestgestelde-vragen-over"),
    path: '/help',
    type: 'website'
  },
  accountDeletion: {
    title: tr("lib.pageMetadata.account-verwijderen"),
    description: tr("lib.pageMetadata.zo-verwijder-je-je-bijbelstudie-account"),
    path: '/account-verwijderen',
    type: 'website'
  },
  contact: {
    title: tr("lib.pageMetadata.contact"),
    description: tr("lib.pageMetadata.neem-contact-op-met-het-team"),
    path: '/contact',
    type: 'website'
  },
  reviews: {
    title: tr("lib.pageMetadata.beoordelingen"),
    description: tr("lib.pageMetadata.wat-lezers-van-bijbelstudie-vinden-het"),
    path: '/beoordelingen',
    type: 'website'
  },
  admin: {
    title: tr("lib.pageMetadata.beheer"),
    description: tr("lib.pageMetadata.beheeromgeving-van-bijbelstudie"),
    path: '/beheer',
    type: 'website',
    indexable: false
  },
  success: {
    title: tr("lib.pageMetadata.gelukt"),
    description: tr("lib.pageMetadata.je-abonnement-is-geactiveerd-welkom-bij"),
    path: '/succes',
    type: 'website',
    indexable: false
  },
  canceled: {
    title: tr("lib.pageMetadata.betaling-geannuleerd"),
    description: tr("lib.pageMetadata.de-betaling-is-geannuleerd"),
    path: '/geannuleerd',
    type: 'website',
    indexable: false
  },
  signin: {
    title: tr("lib.pageMetadata.inloggen"),
    description: tr("lib.pageMetadata.log-in-op-bijbelstudie-om-verder"),
    path: '/inloggen',
    type: 'website',
    indexable: false
  },
  register: {
    title: tr("lib.pageMetadata.registreren"),
    description: tr("lib.pageMetadata.maak-een-gratis-bijbelstudie-account-aan"),
    path: '/registreren',
    type: 'website',
    indexable: false
  },
  forgotPassword: {
    title: tr("lib.pageMetadata.wachtwoord-vergeten"),
    description: tr("lib.pageMetadata.herstel-je-bijbelstudie-wachtwoord"),
    path: '/wachtwoord-vergeten',
    type: 'website',
    indexable: false
  },
  resetPassword: {
    title: tr("lib.pageMetadata.wachtwoord-herstellen"),
    description: tr("lib.pageMetadata.stel-een-nieuw-wachtwoord-in-voor"),
    path: '/wachtwoord-herstellen',
    type: 'website',
    indexable: false
  },
  privacyPolicy: {
    title: tr("lib.pageMetadata.privacybeleid"),
    description: tr("lib.pageMetadata.welke-gegevens-de-bijbelstudie-website-en"),
    path: '/privacybeleid',
    type: 'website'
  },
  termsOfService: {
    title: tr("lib.pageMetadata.algemene-voorwaarden"),
    description: tr("lib.pageMetadata.de-algemene-voorwaarden-van-bijbelstudie-je"),
    path: '/algemene-voorwaarden',
    type: 'website'
  },

  /* ─── Content hub: the crawlable, keyword-targeted surface ──── */

  guideHub: {
    title: tr("lib.pageMetadata.bijbelstudie-de-complete-gids"),
    description: tr("lib.pageMetadata.wat-is-bijbelstudie-welke-methoden-zijn"),
    path: '/bijbelstudie',
    type: 'article',
    ogEyebrow: tr("lib.pageMetadata.gids"),
  },
  guideMethods: {
    title: tr("lib.pageMetadata.bijbelstudie-methoden-6-beproefde-manieren"),
    description: tr("lib.pageMetadata.inductieve-studie-verzenanalyse-thematische-stud"),
    path: '/bijbelstudie/methoden',
    type: 'article',
    ogEyebrow: tr("lib.pageMetadata.gids"),
  },
  guideStart: {
    title: tr("lib.pageMetadata.bijbelstudie-voor-beginners-zo-begin-je"),
    description: tr("lib.pageMetadata.nooit-eerder-de-bijbel-bestudeerd-dit"),
    path: '/bijbelstudie/beginnen',
    type: 'article',
    ogEyebrow: tr("lib.pageMetadata.gids"),
  },
  guideOnline: {
    title: tr("lib.pageMetadata.online-bijbelstudie-wat-digitaal-beter-kan"),
    description: tr("lib.pageMetadata.wat-levert-online-bijbelstudie-op-tegenover"),
    path: '/bijbelstudie/online',
    type: 'article',
    ogEyebrow: tr("lib.pageMetadata.gids"),
  },
  guideFree: {
    title: tr("lib.pageMetadata.gratis-bijbelstudie-alles-wat-gratis-kan"),
    description: tr("lib.pageMetadata.een-compleet-overzicht-van-gratis-bijbelstudiema"),
    path: '/bijbelstudie/gratis',
    type: 'article',
    ogEyebrow: tr("lib.pageMetadata.gids"),
  },
  guideExplained: {
    title: tr("lib.pageMetadata.bijbel-met-uitleg-online-commentaar-per"),
    description: tr("lib.pageMetadata.bijbel-met-uitleg-online-lezen-welke"),
    path: '/bijbelstudie/bijbel-met-uitleg',
    type: 'article',
    ogEyebrow: tr("lib.pageMetadata.gids"),
  },
  guideQuestions: {
    title: tr("lib.pageMetadata.bijbelstudie-met-vragen-en-antwoorden"),
    description: tr("lib.pageMetadata.bijbelstudie-met-vragen-en-antwoorden-waarnemen"),
    path: '/bijbelstudie/vragen-en-antwoorden',
    type: 'article',
    ogEyebrow: tr("lib.pageMetadata.gids"),
  },
  guideAssistant: {
    title: tr("lib.pageMetadata.bijbel-ai-assistent-stel-je-vraag"),
    description: tr("lib.pageMetadata.vragen-stellen-over-de-bijbel-aan"),
    path: '/bijbelstudie/ai-assistent',
    type: 'article',
    ogEyebrow: tr("lib.pageMetadata.gids"),
  },
  bronnen: {
    title: tr("lib.pageMetadata.belijdenisgeschriften-en-catechismus"),
    description: tr("lib.pageMetadata.de-heidelbergse-catechismus-de-nederlandse-geloo"),
    path: '/bronnen',
    type: 'website',
    ogEyebrow: tr("lib.pageMetadata.bibliotheek"),
  },
  bibleBooks: {
    // Leads with the question people type; the whole title is 56 characters.
    title: tr("lib.pageMetadata.hoeveel-bijbelboeken-alle-66-op-volgorde"),
    description: tr("lib.pageMetadata.de-bijbel-heeft-66-boeken-39"),
    path: '/bijbelboeken',
    type: 'website',
    ogEyebrow: tr("lib.pageMetadata.naslag"),
  },

  /* ─── Standalone utility pages ──────────────────────────────── */

  invite: {
    title: tr("lib.pageMetadata.je-bent-uitgenodigd"),
    description: tr("lib.pageMetadata.maak-een-gratis-bijbelstudie-account-aan-2"),
    path: '/uitnodiging',
    type: 'website',
    // Reached only through someone's personal link, and the page is the same
    // for every code. Nothing here a searcher would look for; keep it out of
    // the index and out of app/sitemap.ts.
    indexable: false,
  },

  appDownload: {
    title: tr("lib.pageMetadata.download-de-app"),
    description: tr("lib.pageMetadata.download-de-bijbelstudie-app-voor-iphone"),
    path: '/app',
    type: 'website',
    // A bio-link landing page for TikTok/Instagram, not a search-facing page -
    // its only two lines of content would read as thin to Google, and it has
    // nothing a searcher would query for that /studies or "/" don't already
    // rank on. Keep it out of the index and out of app/sitemap.ts.
    indexable: false,
  },
};

export function getPageConfig(pageKey: string): PageMetadataConfig | undefined {
  return pageConfigs[pageKey];
}

/**
 * Robots directives. `max-image-preview: large` is what makes Google show the
 * big thumbnail in Discover and mobile results; `max-snippet: -1` lifts the
 * snippet-length cap.
 */
export function robotsFor(indexable: boolean): Metadata['robots'] {
  return {
    index: indexable,
    follow: true,
    googleBot: {
      index: indexable,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  };
}

/**
 * Build the full Metadata object for a page.
 *
 * The `lng` argument is kept so the many `generatePageMetadata(key, lng)` call
 * sites keep compiling, but the site is Dutch-only - it no longer branches.
 */
export function generatePageMetadata(
  pageKey: string,
  lng: string = 'nl',
  customTitle?: string,
  customDescription?: string
): Metadata {
  void lng;

  const config = pageConfigs[pageKey];

  if (!config) {
    // Never silently fall back to a bare title: a page without a canonical
    // inherits the root layout's "/" and competes with the homepage.
    return {
      title: SITE_NAME,
      description: tr("lib.pageMetadata.bijbelstudie-online-lees-studeer-en-groei"),
      robots: robotsFor(false),
    };
  }

  const pageTitle = customTitle || config.title;
  const fullUrl = config.path === '/' ? `${BASE_URL}/` : `${BASE_URL}${config.path}`;
  const isIndexable = config.indexable ?? true;
  const description = customDescription || config.description;
  const fullTitle = fullTitleFor(pageTitle);

  const image = ogImageUrl({
    title: pageTitle,
    subtitle: description,
    eyebrow: config.ogEyebrow ?? SITE_NAME,
  });

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    openGraph: {
      title: fullTitle,
      description,
      url: fullUrl,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: `${SITE_NAME} - ${pageTitle}`,
          type: 'image/png',
        },
      ],
      locale: SITE_LOCALE,
      type: (config.type as 'website' | 'profile' | 'article') || 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      images: [image],
    },
    robots: robotsFor(isIndexable),
    alternates: {
      canonical: fullUrl,
    },
  };
}

/**
 * "BijbelStudie - <page>": the brand always comes first, so every browser tab
 * reads the same way - the same as the root layout's template. A long title
 * gets cut off at the end by Google and the tab, never at the brand.
 */
export function fullTitleFor(pageTitle: string): string {
  return `${TITLE_BRAND_PREFIX}${pageTitle}`;
}

/**
 * Metadata for pages that are not in `pageConfigs` - dynamic routes such as
 * /bijbelboeken/:slug. Same shape, explicit canonical.
 */
export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  indexable?: boolean;
  type?: 'website' | 'article' | 'book' | 'profile';
  ogEyebrow?: string;
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
}): Metadata {
  const fullUrl = `${BASE_URL}${opts.path}`;
  const fullTitle = fullTitleFor(opts.title);
  const indexable = opts.indexable ?? true;
  const image = ogImageUrl({
    title: opts.title,
    subtitle: opts.description,
    eyebrow: opts.ogEyebrow ?? SITE_NAME,
  });

  return {
    title: { absolute: fullTitle },
    description: opts.description,
    ...(opts.keywords?.length ? { keywords: opts.keywords } : {}),
    openGraph: {
      title: fullTitle,
      description: opts.description,
      url: fullUrl,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: opts.type === 'article' ? 'article' : 'website',
      ...(opts.type === 'article' && opts.publishedTime
        ? { publishedTime: opts.publishedTime, modifiedTime: opts.modifiedTime }
        : {}),
      images: [
        {
          url: image,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: `${SITE_NAME} - ${opts.title}`,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: opts.description,
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      images: [image],
    },
    robots: robotsFor(indexable),
    alternates: { canonical: fullUrl },
  };
}
