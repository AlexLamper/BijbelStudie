import type { Guide } from "./types";
import { FREE_AI_DAILY_CAP, PRO_AI_DAILY_CAP } from "../../entitlements";

/**
 * /bijbelstudie/ai-assistent - target: "bijbel assistent", "bijbelassistent",
 * "bijbel ai". Those searches used to land on /help and the homepage (position
 * 5, 171 impressions in three months, no clicks), neither of which answers
 * them.
 *
 * What the assistant does is checked against lib/content/helpFaq.ts; the
 * limits come from lib/entitlements.ts. The section on /bijbelstudie/online is
 * the short version; this page carries the example questions and the check.
 */
export const GUIDE_ASSISTANT: Guide = {
  slug: "ai-assistent",
  path: "/bijbelstudie/ai-assistent",
  metadataKey: "guideAssistant",
  h1: "Bijbel AI-assistent: vragen stellen over de Bijbel",
  intro:
    "Een Bijbel AI-assistent beantwoordt je vragen over een bijbelgedeelte terwijl je leest. Hier lees je wat hij goed kan, welke vragen werken en hoe je een antwoord controleert.",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  readingMinutes: 5,
  sections: [
    {
      id: "wat-is-het",
      heading: "Wat is een Bijbel AI-assistent?",
      body: [
        "Een Bijbel AI-assistent is een chatprogramma dat vragen over de Bijbel beantwoordt in gewone taal. Je typt een vraag, zoals 'wie waren de Farizeeën?', en krijgt binnen enkele seconden uitleg met verwijzingen naar bijbelverzen.",
        "De assistent van BijbelStudie weet welk hoofdstuk je open hebt staan. Je hoeft dus niet eerst uit te leggen waar je bent: vraag 'wat bedoelt hij met dit vers?' en het antwoord gaat over de tekst voor je. Hij onderbouwt antwoorden met bijbelverzen en beantwoordt alleen vragen over de Bijbel, bijbelse geschiedenis, theologie en het geloofsleven.",
      ],
    },
    {
      id: "welke-vragen",
      heading: "Welke vragen kun je stellen?",
      body: [
        "Een assistent is het sterkst in achtergrond: dingen die de eerste lezers wisten en jij niet. Deze soorten vragen leveren het meeste op.",
      ],
      list: [
        {
          title: "Woorden en begrippen",
          text: "'Wat is een tollenaar?' of 'Wat betekent verzoening in Romeinen 5?' Je hoeft je lezen niet te onderbreken om het op te zoeken.",
        },
        {
          title: "Personen en plaatsen",
          text: "'Wie was Nicodemus?' of 'Waar lag Efeze, en waarom was die stad belangrijk?'",
        },
        {
          title: "Verband in de tekst",
          text: "'Wat gebeurde er vlak voor dit hoofdstuk?' of 'Waar komt dit thema eerder in de Bijbel voor?'",
        },
        {
          title: "Verschillende uitleg",
          text: "'Hoe leggen christenen dit vers verschillend uit?' Zo vraag je om de opties, in plaats van om één antwoord dat stelliger klinkt dan het is.",
        },
      ],
      callout:
        "Hoe preciezer je vraag, hoe bruikbaarder het antwoord. Noem het vers en zeg wat je wilt weten: de betekenis van een woord, de achtergrond of het verband.",
    },
    {
      id: "controleren",
      heading: "Zo controleer je een antwoord",
      body: [
        "Een AI klinkt bij een fout antwoord even zeker als bij een goed antwoord. Hij kan een verwijzing verkeerd hebben of een omstreden uitleg als vaststaand brengen. Drie stappen vangen de meeste fouten op.",
      ],
      steps: [
        {
          title: "Zoek de genoemde verzen op",
          text: "Staat er echt wat de assistent zegt, en gaat het hoofdstuk eromheen daar ook over?",
        },
        {
          title: "Leg er een commentaar naast",
          text: "Komt een uitlegger bij hetzelfde gedeelte op hetzelfde uit? Zo niet, dan is dat het punt om verder te kijken.",
        },
        {
          title: "Bespreek wat ertoe doet met mensen",
          text: "Vragen over je geloof, een moeilijke keuze of verdriet horen bij een gesprek met iemand die je kent, zoals een predikant, ouderling of vriend.",
        },
      ],
    },
    {
      id: "beginnen",
      heading: "Wat kost het, en hoe begin je?",
      body: [
        `Met een gratis account stel je ${FREE_AI_DAILY_CAP} vragen per dag. Met Pro zijn het er ${PRO_AI_DAILY_CAP} per dag. De assistent zit in de website en in de app voor iPhone, iPad en Android.`,
        "Begin met een hoofdstuk dat je al kent, bijvoorbeeld Lukas 15. Lees het eerst zelf, schrijf één vraag op die je na het lezen nog hebt en stel die. Zo merk je meteen wat de assistent toevoegt en waar je zelf al verder was.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is er een gratis Bijbel AI in het Nederlands?",
      a: `Ja. Op BijbelStudie stel je met een gratis account ${FREE_AI_DAILY_CAP} vragen per dag in het Nederlands, op de website en in de app.`,
    },
    {
      q: "Kun je de antwoorden van een Bijbel AI vertrouwen?",
      a: "Gebruik ze als studiehulp, niet als gezag. Een AI kan zich vergissen zonder dat je het aan de toon merkt. Controleer de genoemde verzen in de Bijbel zelf en leg er bij belangrijke vragen een commentaar naast.",
    },
    {
      q: "Wat is het verschil met een bijbelcommentaar?",
      a: "Een commentaar is geschreven door een uitlegger met naam en achtergrond, en behandelt de tekst op volgorde. Een assistent beantwoordt precies jouw vraag, maar je weet minder goed waar het antwoord vandaan komt. Ze vullen elkaar aan: de assistent voor een snelle vraag, het commentaar voor de uitleg.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie/online",
      label: "Online bijbelstudie",
      description: "Wat digitaal beter kan dan op papier - en wat niet.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Bijbel met uitleg online",
      description: "Welke commentaren er zijn en hoe je ze goed gebruikt.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Bijbelstudie met vragen en antwoorden",
      description: "Welke vragen je bij een tekst stelt, uitgewerkt op drie gedeelten.",
    },
    {
      href: "/abonnement",
      label: "Gratis en Pro vergeleken",
      description: "Wat gratis is en wat Pro kost.",
    },
  ],
};
