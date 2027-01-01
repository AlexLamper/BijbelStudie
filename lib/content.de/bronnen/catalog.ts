import type { BronGroup, BronMeta } from "../../content/bronnen/types";

/**
 * The works in the Bronnen library, in display order. This list is the source
 * of truth for everything shown ABOUT a work (title, author, year, our own
 * introduction); the data file in ./data/<slug>.json holds the work's own text
 * and its provenance. A work listed here without a data file is simply not
 * published - no page, no API entry, no sitemap row.
 *
 * Licensing: every work here must be public domain in the text we ship (this
 * repo is public, the app is sold). Not added on purpose:
 * - "Hellenbroek hertaald" (GBS, 2017): a modern rewording under copyright.
 * - C.S. Lewis, Mere Christianity / Onversneden christendom: Lewis died in
 *   1963, so the work is protected in the EU until 1 January 2034, and the
 *   Dutch translation separately.
 * - Any text taken from GBS Bijbel Online (bijbel-statenvertaling.com): those
 *   are the foundation's own editions, marked with a copyright sign.
 */

export const BRON_GROUPS: { id: BronGroup; label: string; description: string }[] = [
  {
    id: "belijdenis",
    label: "Bekenntnisschriften",
    description: "Was die Kirche bekennt: die drei altkirchlichen Bekenntnisse und die drei reformierten Bekenntnisschriften der Niederlande.",
  },
  {
    id: "catechese",
    label: "Katechese",
    description: "Fragen und Antworten, um die Lehre der Schrift kennenzulernen.",
  },
  {
    id: "liturgie",
    label: "Liturgie und Trost",
    description: "Die Formulare und Gebete des Gottesdienstes und Trost für Kranke.",
  },
  {
    id: "kerkorde",
    label: "Kirchenordnung",
    description: "Die Ordnung, nach der die reformierten Kirchen ihr Zusammenleben gestaltet haben.",
  },
];

export const BRONNEN: BronMeta[] = [
  {
    slug: "drie-algemene-belijdenissen",
    title: "Die drei altkirchlichen Bekenntnisse",
    shortTitle: "Altkirchliche Bekenntnisse",
    group: "belijdenis",
    author: null,
    year: "4.-6. Jahrhundert",
    description:
      "Das Apostolische, das Nicänische und das Athanasianische Glaubensbekenntnis: die Bekenntnisse der frühen Kirche, die die Christenheit weltweit teilt.",
    seoDescription:
      "Das Apostolische, das Nicänische und das Athanasianische Glaubensbekenntnis im deutschen Wortlaut.",
  },
  {
    slug: "nederlandse-geloofsbelijdenis",
    title: "Niederländisches Glaubensbekenntnis",
    shortTitle: "Glaubensbekenntnis",
    group: "belijdenis",
    author: "Guido de Brès",
    year: "1561",
    description:
      "Geschrieben von Guido de Brès in einer Zeit der Verfolgung in den südlichen Niederlanden. In 37 Artikeln bekennt es den Glauben der reformierten Kirchen, von der Erkenntnis Gottes bis zur Wiederkunft Christi.",
    seoDescription:
      "Das Niederländische Glaubensbekenntnis (Guido de Brès, 1561) online lesen: alle 37 Artikel mit den Bibelstellen.",
  },
  {
    slug: "heidelbergse-catechismus",
    title: "Heidelberger Katechismus",
    shortTitle: "Katechismus",
    group: "belijdenis",
    author: "Zacharias Ursinus und Caspar Olevianus",
    year: "1563",
    description:
      "In Heidelberg verfasst und auf 52 Sonntage verteilt, sodass die ganze Lehre in einem Jahr zur Sprache kommt. 129 Fragen und Antworten über Elend, Erlösung und Dankbarkeit.",
    seoDescription:
      "Den Heidelberger Katechismus online lesen: 52 Sonntage, 129 Fragen und Antworten, mit den Belegstellen aus der Bibel.",
  },
  {
    slug: "dordtse-leerregels",
    title: "Dordrechter Lehrregeln",
    shortTitle: "Lehrregeln",
    group: "belijdenis",
    author: null,
    year: "1618-1619",
    description:
      "Die Antwort der Synode von Dordrecht an die Remonstranten, über Erwählung, Versöhnung, Bekehrung und das Beharren der Heiligen. Auf jedes Kapitel folgt die Verwerfung der Irrtümer.",
    seoDescription:
      "Die Dordrechter Lehrregeln (Synode von Dordrecht, 1618-1619) online lesen: alle Kapitel mit der Verwerfung der Irrtümer und dem Beschluss.",
  },
  {
    slug: "kort-begrip",
    title: "Kurzer Begriff der christlichen Religion",
    shortTitle: "Kurzer Begriff",
    group: "catechese",
    author: "Hermannus Faukelius",
    year: "1608",
    description:
      "Eine Kurzfassung des Heidelberger Katechismus für alle, die sich auf das Abendmahl vorbereiten. Die Synode von Dordrecht nahm sie unter die Bücher für den kirchlichen Unterricht auf.",
    seoDescription:
      "Den Kurzen Begriff der christlichen Religion (Hermannus Faukelius, 1608) online lesen, mit den Bibelstellen.",
  },
  {
    slug: "hellenbroek",
    title: "Muster der göttlichen Wahrheiten",
    shortTitle: "Hellenbroek",
    group: "catechese",
    author: "Abraham Hellenbroek",
    year: "1706",
    description:
      "Das Unterrichtsbüchlein von Abraham Hellenbroek, Pfarrer in Rotterdam, für alle, die sich auf ihr öffentliches Glaubensbekenntnis vorbereiten. Über sechshundert kurze Fragen und Antworten in zwanzig Kapiteln, mit den Belegstellen im Wortlaut.",
    seoDescription:
      "Hellenbroek, Muster der göttlichen Wahrheiten (1706), online Kapitel für Kapitel lesen, mit allen Belegstellen im Wortlaut.",
  },
  {
    slug: "ledeboer",
    title: "Kleines Fragenbüchlein für Kinder",
    shortTitle: "Ledeboer",
    group: "catechese",
    author: "L.G.C. Ledeboer",
    year: "1860",
    description:
      "Einfache Fragen und Antworten von Pfarrer L.G.C. Ledeboer (1808-1863), zu den Antworten jeweils ein Wort aus der Schrift. Seit langem im Unterricht mit Kindern verwendet.",
    seoDescription:
      "Das Kleine Fragenbüchlein für Kinder von L.G.C. Ledeboer online lesen: 97 Fragen und Antworten mit den Bibelstellen im Wortlaut.",
  },
  {
    slug: "liturgische-formulieren",
    title: "Liturgische Formulare",
    shortTitle: "Formulare",
    group: "liturgie",
    author: null,
    year: "16.-17. Jahrhundert",
    description:
      "Die Formulare für Taufe, Abendmahl, die Einführung von Amtsträgern, die Trauung und die Kirchenzucht, wie die reformierten Kirchen der Niederlande sie seit der Reformation verwenden.",
    seoDescription:
      "Die klassischen liturgischen Formulare online lesen: Taufe, Abendmahl, Einführung von Amtsträgern, Trauung, Ausschluss und Wiederaufnahme.",
  },
  {
    slug: "christelijke-gebeden",
    title: "Christliche Gebete",
    shortTitle: "Gebete",
    group: "liturgie",
    author: null,
    year: "16.-17. Jahrhundert",
    description:
      "Die Gebete, die seit alters hinten im niederländischen Psalmbuch stehen: vor und nach der Predigt, morgens und abends, vor und nach dem Essen.",
    seoDescription:
      "Die christlichen Gebete aus dem Psalmbuch online lesen: Morgengebet, Abendgebet, Gebete vor und nach dem Essen und zur Predigt.",
  },
  {
    slug: "kerkorde-dordrecht",
    title: "Kirchenordnung von Dordrecht",
    shortTitle: "Kirchenordnung",
    group: "kerkorde",
    author: null,
    year: "1618-1619",
    description:
      "Die Kirchenordnung, die die Synode von Dordrecht 1619 festlegte: 86 Artikel über die Ämter, die kirchlichen Versammlungen, Lehre und Sakramente und die christliche Zucht.",
    seoDescription:
      "Die Kirchenordnung von Dordrecht (1618-1619) online lesen: alle 86 Artikel mit den Unterschriften der Synode.",
  },
  {
    slug: "ziekentroost",
    title: "Trost für Kranke",
    shortTitle: "Krankentrost",
    group: "liturgie",
    author: "Cornelis van Hille",
    year: "1571",
    description:
      "Eine Unterweisung im Glauben und auf dem Weg zum Heil, um getrost zu sterben. Seit alters hinten im Psalmbuch, als Lehre und Trost für Kranke und Sterbende.",
    seoDescription:
      "Den Krankentrost (Cornelis van Hille, 1571) online lesen: Unterweisung und Trost aus der Schrift für Kranke und Sterbende.",
  },
];

const BY_SLUG = new Map(BRONNEN.map(meta => [meta.slug, meta]));

export function getBronMeta(slug: string): BronMeta | undefined {
  return BY_SLUG.get(slug);
}

export const BRONNEN_PATH = "/bronnen";

export function workPath(slug: string): string {
  return `${BRONNEN_PATH}/${slug}`;
}

export function sectionPath(slug: string, sectionId: string): string {
  return `${BRONNEN_PATH}/${slug}/${sectionId}`;
}
