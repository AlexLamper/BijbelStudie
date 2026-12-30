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
    title: 'Bijbelstudie online',
    description: 'Studeer de Bijbel online met commentaren, de grondtekst, begeleide studies en een AI-assistent. Gratis te beginnen.',
    path: '/',
    type: 'website'
  },
  dashboard: {
    title: 'Dashboard',
    description: 'Je persoonlijke dashboard: volg je voortgang, je notities en je streak.',
    path: '/dashboard',
    type: 'website',
    indexable: false
  },
  study: {
    title: 'Bijbelstudie',
    description: 'Verken de Bijbel online met commentaren, grondtekst en studiehulpmiddelen. De complete bijbelstudie-omgeving van BijbelStudie.',
    path: '/studie',
    type: 'website',
    // Redirects anonymous visitors to "/" (middleware protectedRoutes), so it
    // can never render for a crawler. Advertising it as indexable only earns a
    // "Pagina met omleiding" report in Search Console.
    indexable: false
  },
  read: {
    title: 'Lezen',
    description: 'Lees de Bijbel online in meerdere vertalingen. Gebruik onze interactieve tools voor diepgaande bijbelstudie.',
    path: '/lezen',
    type: 'website',
    indexable: false
  },
  studies: {
    title: 'Studie',
    description: 'Tien begeleide bijbelstudies over personen, themas, gebeurtenissen en bijbelboeken. Stap voor stap door de Schrift, gratis te volgen.',
    path: '/studies',
    type: 'website'
  },
  groups: {
    title: 'Groepen',
    description: 'Studeer samen in een bijbelstudiegroep, deel notities en volg elkaars voortgang.',
    path: '/groepen',
    type: 'website',
    indexable: false
  },
  notes: {
    title: 'Notities',
    description: 'Beheer al je bijbelstudienotities en markeringen op een plek.',
    path: '/notities',
    type: 'website',
    indexable: false
  },
  profile: {
    title: 'Profiel',
    description: 'Beheer je BijbelStudie-profiel, volg je voortgang en personaliseer je ervaring.',
    path: '/profiel',
    type: 'profile',
    indexable: false
  },
  profileBible: {
    title: 'Bijbelvoortgang',
    description: 'Je boekenkast: alle 66 bijbelboeken met de hoofdstukken die je al gelezen hebt.',
    path: '/profiel/bijbel',
    type: 'profile',
    indexable: false
  },
  ranking: {
    title: 'Ranglijst',
    description: 'Zie wie de meeste XP heeft verdiend en waar jij staat.',
    path: '/ranglijst',
    type: 'website',
    indexable: false
  },
  settings: {
    title: 'Instellingen',
    description: 'Beheer je accountinstellingen en voorkeuren.',
    path: '/instellingen',
    type: 'website',
    indexable: false
  },
  feedback: {
    title: 'Feedback',
    description: 'Deel je feedback en help BijbelStudie verbeteren.',
    path: '/feedback',
    type: 'website',
    indexable: false
  },
  subscribe: {
    title: 'Prijzen: wat gratis is en wat Pro kost',
    // Keep any price in this snippet identical to what Stripe actually charges
    // (lib/pricing.ts). A derived per-week/per-month figure without its billing
    // period is exactly what the EU Omnibus price-indication rules forbid.
    description: 'Gratis met KingComments. Pro: alle vijf de commentaren, 200 AI-vragen per dag en de grondtekst voor €4,99 per week of €79,99 per jaar.',
    path: '/abonnement',
    type: 'website'
  },
  help: {
    title: 'Help en veelgestelde vragen',
    description: 'Antwoorden op de meestgestelde vragen over BijbelStudie: accounts, vertalingen, begeleide studies, de AI-assistent, Pro en privacy.',
    path: '/help',
    type: 'website'
  },
  accountDeletion: {
    title: 'Account verwijderen',
    description: 'Zo verwijder je je BijbelStudie-account en alle bijbehorende gegevens, in de app of per e-mail. Met wat er wordt verwijderd en hoe lang iets bewaard blijft.',
    path: '/account-verwijderen',
    type: 'website'
  },
  contact: {
    title: 'Contact',
    description: 'Neem contact op met het team van BijbelStudie. We beantwoorden vragen over de app, je account en je abonnement.',
    path: '/contact',
    type: 'website'
  },
  reviews: {
    title: 'Beoordelingen',
    description: 'Wat lezers van BijbelStudie vinden. Het echte gemiddelde uit de App Store, de verdeling over alle sterren, en reacties van lezers op de site.',
    path: '/beoordelingen',
    type: 'website'
  },
  admin: {
    title: 'Beheer',
    description: 'Beheeromgeving van BijbelStudie.',
    path: '/beheer',
    type: 'website',
    indexable: false
  },
  success: {
    title: 'Gelukt',
    description: 'Je abonnement is geactiveerd. Welkom bij BijbelStudie Pro.',
    path: '/succes',
    type: 'website',
    indexable: false
  },
  canceled: {
    title: 'Betaling geannuleerd',
    description: 'De betaling is geannuleerd.',
    path: '/geannuleerd',
    type: 'website',
    indexable: false
  },
  signin: {
    title: 'Inloggen',
    description: 'Log in op BijbelStudie om verder te gaan met je bijbelstudie.',
    path: '/inloggen',
    type: 'website',
    indexable: false
  },
  register: {
    title: 'Registreren',
    description: 'Maak een gratis BijbelStudie-account aan en begin vandaag met bijbelstudie.',
    path: '/registreren',
    type: 'website',
    indexable: false
  },
  forgotPassword: {
    title: 'Wachtwoord vergeten',
    description: 'Herstel je BijbelStudie-wachtwoord.',
    path: '/wachtwoord-vergeten',
    type: 'website',
    indexable: false
  },
  resetPassword: {
    title: 'Wachtwoord herstellen',
    description: 'Stel een nieuw wachtwoord in voor je BijbelStudie-account.',
    path: '/wachtwoord-herstellen',
    type: 'website',
    indexable: false
  },
  privacyPolicy: {
    title: 'Privacybeleid',
    description: 'Welke gegevens de BijbelStudie-website en -app verwerken, waarom, met wie we ze delen, hoe lang we ze bewaren en welke rechten je hebt.',
    path: '/privacybeleid',
    type: 'website'
  },
  termsOfService: {
    title: 'Algemene voorwaarden',
    description: 'De algemene voorwaarden van BijbelStudie: je account, het gratis gebruik, Pro-abonnementen, betalen en opzeggen, en wat je van ons mag verwachten.',
    path: '/algemene-voorwaarden',
    type: 'website'
  },

  /* ─── Content hub: the crawlable, keyword-targeted surface ──── */

  guideHub: {
    title: 'Bijbelstudie: de complete gids',
    description: 'Wat is bijbelstudie, welke methoden zijn er en hoe begin je? Een complete Nederlandse gids met zes beproefde studiemethoden, hulpmiddelen en een stappenplan.',
    path: '/bijbelstudie',
    type: 'article',
    ogEyebrow: 'Gids',
  },
  guideMethods: {
    title: 'Bijbelstudie methoden: 6 beproefde manieren',
    description: 'Inductieve studie, verzenanalyse, thematische studie, biografische studie, boekstudie en woordstudie - uitgelegd met een concreet voorbeeld per methode.',
    path: '/bijbelstudie/methoden',
    type: 'article',
    ogEyebrow: 'Gids',
  },
  guideStart: {
    title: 'Bijbelstudie voor beginners: zo begin je',
    description: 'Nooit eerder de Bijbel bestudeerd? Dit stappenplan brengt je in dertig dagen van je eerste hoofdstuk naar een vaste studiegewoonte.',
    path: '/bijbelstudie/beginnen',
    type: 'article',
    ogEyebrow: 'Gids',
  },
  guideOnline: {
    title: 'Online bijbelstudie: wat digitaal beter kan',
    description: 'Wat levert online bijbelstudie op tegenover papier? Vertalingen, commentaren, grondtekst, zoeken en notities - met de valkuilen erbij.',
    path: '/bijbelstudie/online',
    type: 'article',
    ogEyebrow: 'Gids',
  },
  guideFree: {
    title: 'Gratis bijbelstudie: alles wat gratis kan',
    description: 'Een compleet overzicht van gratis bijbelstudiemateriaal in het Nederlands: vertalingen, commentaren, de grondtekst, begeleide studies en publiek-domein boeken.',
    path: '/bijbelstudie/gratis',
    type: 'article',
    ogEyebrow: 'Gids',
  },
  guideExplained: {
    title: 'Bijbel met uitleg online: commentaar per vers',
    description: 'Bijbel met uitleg online lezen: welke soorten bijbelverklaring er zijn, hoe je een commentaar goed gebruikt en welke uitleg hier gratis is.',
    path: '/bijbelstudie/bijbel-met-uitleg',
    type: 'article',
    ogEyebrow: 'Gids',
  },
  guideQuestions: {
    title: 'Bijbelstudie met vragen en antwoorden',
    description: 'Bijbelstudie met vragen en antwoorden: waarnemen, uitleggen en toepassen, uitgewerkt op Psalm 23, Lukas 15 en Johannes 3. Voor alleen of in een groep.',
    path: '/bijbelstudie/vragen-en-antwoorden',
    type: 'article',
    ogEyebrow: 'Gids',
  },
  guideAssistant: {
    title: 'Bijbel AI-assistent: stel je vraag',
    description: 'Vragen stellen over de Bijbel aan een AI-assistent: wat hij goed kan, waar je op moet letten, voorbeeldvragen en wat het kost. Begin met 3 gratis vragen per dag.',
    path: '/bijbelstudie/ai-assistent',
    type: 'article',
    ogEyebrow: 'Gids',
  },
  bronnen: {
    title: 'Belijdenisgeschriften en catechismus',
    description: 'De Heidelbergse Catechismus, de Nederlandse Geloofsbelijdenis, de Dordtse Leerregels, de formulieren en de catechismusboekjes, met de Schriftplaatsen uit de Statenvertaling.',
    path: '/bronnen',
    type: 'website',
    ogEyebrow: 'Bibliotheek',
  },
  bibleBooks: {
    // Leads with the question people type; the whole title is 56 characters.
    title: 'Hoeveel bijbelboeken? Alle 66 op volgorde',
    description: 'De Bijbel heeft 66 boeken: 39 in het Oude en 27 in het Nieuwe Testament. Bekijk ze op volgorde, met hoofdstukken, schrijver en waar elk boek over gaat.',
    path: '/bijbelboeken',
    type: 'website',
    ogEyebrow: 'Naslag',
  },

  /* ─── Standalone utility pages ──────────────────────────────── */

  invite: {
    title: 'Je bent uitgenodigd',
    description: 'Maak een gratis BijbelStudie-account aan via een uitnodiging en krijg een week Pro cadeau.',
    path: '/uitnodiging',
    type: 'website',
    // Reached only through someone's personal link, and the page is the same
    // for every code. Nothing here a searcher would look for; keep it out of
    // the index and out of app/sitemap.ts.
    indexable: false,
  },

  appDownload: {
    title: 'Download de app',
    description: 'Download de BijbelStudie-app voor iPhone en Android. Bijbelstudie, commentaren en de grondtekst in je zak.',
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
      description: 'Bijbelstudie online - lees, studeer en groei.',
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
