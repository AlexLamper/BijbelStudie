/**
 * JSON-LD builders.
 *
 * Every page renders exactly one <script type="application/ld+json"> holding a
 * single @graph. Google merges nodes by @id, so the Organization and WebSite
 * nodes are declared once (in the root layout) and referenced by @id everywhere
 * else instead of being repeated - repeating them with different content is how
 * you end up with conflicting entity signals.
 */

import { HTML_LANG, INTL_LOCALE } from "../i18n/locale";
import { tr } from "../i18n";
import {
  BASE_URL,
  SITE_NAME,
  ORG_ID,
  WEBSITE_ID,
  ORG_LOGO,
  CONTACT_EMAIL,
  SITE_ALTERNATE_NAMES,
  INSTAGRAM_URL,
  TIKTOK_URL,
  WEBAPP_ID,
  IOS_APP_ID,
  ANDROID_APP_ID,
  absoluteUrl,
} from "./constants";
import { APP_STORE_URL, PLAY_STORE_URL } from "../appStore";
import { AL_DESIGN } from "../family";
import { BRAND } from "../i18n/brand";
import { HAS_COMMENTARIES } from "../i18n/content";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Node = Record<string, any>;

/** Wrap nodes in a @graph document ready for JSON.stringify. */
export function graph(...nodes: (Node | null | undefined)[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}

/* ─── Site-wide nodes (root layout only) ─────────────────────── */

export function organizationNode(): Node {
  return {
    "@type": tr("lib.seo.structuredData.organization"),
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    url: `${BASE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${BASE_URL}/#logo`,
      url: ORG_LOGO,
      contentUrl: ORG_LOGO,
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    image: { "@id": `${BASE_URL}/#logo` },
    description:
      tr("lib.seo.structuredData.bijbelstudie-is-het-nederlandse-platform-en"),
    email: CONTACT_EMAIL,
    // The brand's own profiles and store listings. This is what lets Google
    // connect the website, the apps and the social accounts into one
    // "BijbelStudie" entity (and, in time, a knowledge panel).
    sameAs: [INSTAGRAM_URL, TIKTOK_URL, APP_STORE_URL, PLAY_STORE_URL].filter(
      (url): url is string => Boolean(url)
    ),
    // The maker. BijbelQuiz and BijbelAPI carry the same parent, which is how
    // the family reads as one publisher; sister sites stay OUT of sameAs
    // (sameAs means "the same entity", lib/family.ts).
    parentOrganization: {
      "@type": tr("lib.seo.structuredData.organization"),
      name: AL_DESIGN.name,
      url: AL_DESIGN.url,
    },
    foundingDate: "2025",
    knowsLanguage: [INTL_LOCALE],
    ...(BRAND.countries.length > 0
      ? { areaServed: BRAND.countries.map((name) => ({ "@type": tr("lib.seo.structuredData.country"), name })) }
      : {}),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        url: `${BASE_URL}/contact`,
        availableLanguage: [tr("lib.seo.structuredData.dutch"), HTML_LANG],
      },
    ],
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${BASE_URL}/`,
    // `name` + `alternateName` on the WebSite node at the homepage is the
    // first thing Google reads to choose the site name shown above a search
    // result. Keep `name` identical to og:site_name and the brand in <title>.
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    description:
      tr("lib.seo.structuredData.bijbelstudie-bijbelstudie-online-en-in-de"),
    publisher: { "@id": ORG_ID },
    inLanguage: INTL_LOCALE,
    // No SearchAction: its target was the /hulpbronnen search, which is gone,
    // and Google retired the sitelinks search box it fed in November 2024.
  };
}

/**
 * The product itself. Declaring the free tier as an Offer with price 0 is what
 * makes "gratis" a machine-readable fact rather than a marketing claim.
 */
export function softwareApplicationNode(opts: {
  weeklyPrice: number;
  annualPrice: number;
  currency: string;
}): Node {
  return {
    "@type": "WebApplication",
    "@id": WEBAPP_ID,
    name: SITE_NAME,
    url: `${BASE_URL}/`,
    applicationCategory: "EducationalApplication",
    applicationSubCategory: tr("lib.seo.structuredData.bijbelstudie"),
    // The browser version only. The iOS and Android apps are their own
    // MobileApplication nodes (mobileApplicationNodes below), each with its
    // own store URL.
    operatingSystem: tr("lib.seo.structuredData.web"),
    browserRequirements: tr("lib.seo.structuredData.vereist-javascript-werkt-in-alle-moderne"),
    inLanguage: INTL_LOCALE,
    publisher: { "@id": ORG_ID },
    isAccessibleForFree: true,
    description:
      tr("lib.seo.structuredData.bestudeer-de-bijbel-online-met-meerdere"),
    featureList: [
      tr("lib.seo.structuredData.bijbel-lezen-in-meerdere-nederlandse-en"),
      ...(HAS_COMMENTARIES ? [tr("lib.seo.structuredData.bijbelcommentaren-per-vers")] : []),
      tr("lib.seo.structuredData.hebreeuwse-en-griekse-grondtekst-met-woordstudie"),
      tr("lib.seo.structuredData.begeleide-studies-met-voortgang-en-streak"),
      tr("lib.seo.structuredData.persoonlijke-notities-en-markeringen"),
      tr("lib.seo.structuredData.ai-assistent-voor-vragen-over-de"),
      tr("lib.seo.structuredData.begeleide-bijbelstudies-over-personen-themas-en"),
    ],
    offers: [
      {
        "@type": tr("lib.seo.structuredData.offer"),
        name: tr("lib.seo.structuredData.gratis"),
        price: "0",
        priceCurrency: opts.currency,
        category: "free",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/abonnement`,
      },
      {
        "@type": tr("lib.seo.structuredData.offer"),
        name: tr("lib.seo.structuredData.pro-wekelijks"),
        price: opts.weeklyPrice.toFixed(2),
        priceCurrency: opts.currency,
        category: "subscription",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/abonnement`,
      },
      {
        "@type": tr("lib.seo.structuredData.offer"),
        name: tr("lib.seo.structuredData.pro-jaarlijks"),
        price: opts.annualPrice.toFixed(2),
        priceCurrency: opts.currency,
        category: "subscription",
        availability: "https://schema.org/InStock",
        url: `${BASE_URL}/abonnement`,
      },
    ],
  };
}

/**
 * The iPhone and Android apps, one MobileApplication node each. Only the
 * facts the stores state: free to download, Dutch, educational. No
 * aggregateRating - a rating in structured data must come from reviews this
 * site can show, and copying store numbers in here would be exactly the kind
 * of unverifiable rating Google penalises.
 */
export function mobileApplicationNodes(): Node[] {
  const base = (opts: { id: string; os: string; url: string }): Node => ({
    "@type": "MobileApplication",
    "@id": opts.id,
    name: SITE_NAME,
    alternateName: `${BRAND.name} app`,
    operatingSystem: opts.os,
    applicationCategory: "EducationalApplication",
    applicationSubCategory: tr("lib.seo.structuredData.bijbelstudie"),
    inLanguage: INTL_LOCALE,
    url: opts.url,
    installUrl: opts.url,
    downloadUrl: opts.url,
    publisher: { "@id": ORG_ID },
    image: ORG_LOGO,
    description:
      tr("lib.seo.structuredData.de-bijbelstudie-app-bijbelstudie-op-je"),
    isAccessibleForFree: true,
    offers: {
      "@type": tr("lib.seo.structuredData.offer"),
      price: "0",
      priceCurrency: "EUR",
      category: "free",
      availability: "https://schema.org/InStock",
      url: opts.url,
    },
  });

  return [
    base({ id: IOS_APP_ID, os: "iOS", url: APP_STORE_URL }),
    ...(PLAY_STORE_URL ? [base({ id: ANDROID_APP_ID, os: tr("lib.seo.structuredData.android"), url: PLAY_STORE_URL })] : []),
  ];
}

/* ─── Per-page nodes ─────────────────────────────────────────── */

export function webPageNode(opts: {
  path: string;
  name: string;
  description: string;
  /** ISO date the content was last meaningfully edited. */
  dateModified?: string;
  datePublished?: string;
  breadcrumbId?: string;
  primaryImage?: string;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "FAQPage";
}): Node {
  const url = absoluteUrl(opts.path);
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: INTL_LOCALE,
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    ...(opts.breadcrumbId ? { breadcrumb: { "@id": opts.breadcrumbId } } : {}),
    ...(opts.primaryImage
      ? {
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: opts.primaryImage,
          },
        }
      : {}),
  };
}

/**
 * Breadcrumbs. The first crumb must be the homepage and every item needs an
 * absolute URL, otherwise the rich result is dropped without an error.
 */
export function breadcrumbNode(
  trail: { name: string; path: string }[],
  pageUrl: string
): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqNode(
  faqs: { q: string; a: string }[],
  pageUrl: string
): Node {
  return {
    "@type": tr("lib.seo.structuredData.faqpage"),
    "@id": `${pageUrl}#faq`,
    mainEntity: faqs.map(f => ({
      "@type": tr("lib.seo.structuredData.question"),
      name: f.q,
      acceptedAnswer: { "@type": tr("lib.seo.structuredData.answer"), text: f.a },
    })),
  };
}

export function itemListNode(opts: {
  pageUrl: string;
  items: { name: string; path: string; description?: string }[];
  name?: string;
}): Node {
  return {
    "@type": "ItemList",
    "@id": `${opts.pageUrl}#itemlist`,
    ...(opts.name ? { name: opts.name } : {}),
    numberOfItems: opts.items.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: opts.items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function courseNode(opts: {
  name: string;
  description: string;
  path: string;
  lessonCount: number;
  image?: string;
  /**
   * Fragment that makes this node's @id unique. Required whenever several
   * courses share one page - duplicate @id values collapse into a single node
   * and Google silently keeps only the last one.
   */
  anchor?: string;
}): Node {
  const url = absoluteUrl(opts.path);
  return {
    "@type": tr("lib.seo.structuredData.course"),
    "@id": `${url}#course-${opts.anchor ?? "main"}`,
    name: opts.name,
    description: opts.description,
    url,
    inLanguage: INTL_LOCALE,
    isAccessibleForFree: true,
    educationalLevel: tr("lib.seo.structuredData.beginner-tot-gevorderd"),
    teaches: opts.name,
    provider: { "@id": ORG_ID },
    ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: tr("lib.seo.structuredData.pt-m", { lessonCount: Math.max(1, opts.lessonCount) * 20 }),
      instructor: { "@id": ORG_ID },
    },
  };
}

/**
 * An individual book of the Bible. schema.org has no Bible-specific type, so
 * `Book` + `isPartOf` is the closest accurate modelling.
 */
export function bibleBookNode(opts: {
  name: string;
  path: string;
  description: string;
  author?: string;
  genre: string;
  position: number;
}): Node {
  const url = absoluteUrl(opts.path);
  return {
    "@type": tr("lib.seo.structuredData.book"),
    "@id": `${url}#biblebook`,
    name: opts.name,
    alternateName: tr("lib.seo.structuredData.het-boek", { name: opts.name }),
    url,
    description: opts.description,
    genre: opts.genre,
    inLanguage: HTML_LANG,
    isPartOf: {
      "@type": tr("lib.seo.structuredData.book"),
      name: tr("lib.seo.structuredData.de-bijbel"),
      position: opts.position,
    },
    ...(opts.author ? { author: { "@type": tr("lib.seo.structuredData.person"), name: opts.author } } : {}),
    publisher: { "@id": ORG_ID },
    isAccessibleForFree: true,
  };
}

/** Long-form guide pages. */
export function articleNode(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  wordCount?: number;
  keywords?: string[];
}): Node {
  const url = absoluteUrl(opts.path);
  return {
    "@type": tr("lib.seo.structuredData.article"),
    "@id": `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    inLanguage: INTL_LOCALE,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isAccessibleForFree: true,
    ...(opts.image ? { image: opts.image } : {}),
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
    ...(opts.keywords ? { keywords: opts.keywords.join(", ") } : {}),
  };
}
