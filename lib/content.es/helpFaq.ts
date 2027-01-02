// Spanish: dictionary texts, except where the Dutch ones are not true for the Spanish site.
import { tr } from "../i18n";
import type { Faq } from "./homeFaq";
import {
  FREE_AI_DAILY_CAP,
  FREE_NOTE_LIMIT,
  PERSONAL_LIMIT_SUMMARY,
  PRO_AI_DAILY_CAP,
  TINY_AI_DAILY_CAP,
} from "../entitlements";
import { PLANS } from "../pricing";

/**
 * The help centre content, grouped by topic.
 *
 * Written out here rather than pulled through i18next: the site is Dutch-only,
 * and the FAQPage structured data has to describe text that is literally on
 * the page.
 */
export interface HelpTopic {
  id: string;
  title: string;
  faqs: Faq[];
}

export const HELP_TOPICS: HelpTopic[] = [
  {
    id: "aan-de-slag",
    title: tr("lib.content.helpFaq.aan-de-slag"),
    faqs: [
      {
        q: tr("lib.content.helpFaq.hoe-maak-ik-een-account-aan"),
        a: tr("lib.content.helpFaq.klik-op-gratis-beginnen-en-registreer"),
      },
      {
        q: tr("lib.content.helpFaq.heb-ik-een-account-nodig-om"),
        a: tr("lib.content.helpFaq.ja-lezen-studies-notities-en-voortgang"),
      },
      {
        q: tr("lib.content.helpFaq.waar-begin-ik-het-beste"),
        a: tr("lib.content.helpFaq.open-een-bijbelboek-dat-je-wilt"),
      },
      {
        q: tr("lib.content.helpFaq.werkt-bijbelstudie-op-mijn-telefoon"),
        a: tr("lib.content.helpFaq.ja-de-website-werkt-op-telefoon"),
      },
    ],
  },
  {
    id: "bijbel-lezen",
    title: tr("lib.content.helpFaq.bijbel-lezen-en-studeren"),
    faqs: [
      {
        q: tr("lib.content.helpFaq.welke-bijbelvertalingen-kan-ik-lezen"),
        a: "La Reina-Valera 1909, la King James Version y la World English Bible.",
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-twee-vertalingen-naast-elkaar"),
        a: tr("lib.content.helpFaq.nog-niet-in-een-scherm-je"),
      },
      {
        q: tr("lib.content.helpFaq.wat-is-de-grondtekstfunctie"),
        a: "En cada capítulo puedes abrir el texto original hebreo o griego, palabra por palabra, con transliteración y un significado breve. No necesitas saber el idioma: ves qué palabra original hay detrás de una traducción y dónde más aparece esa misma palabra. Sin Pro ves el primer versículo de cada capítulo; con Pro, todos.",
      },
      {
        q: "¿Hay comentarios bíblicos?",
        a: "BibleLeap todavía no incluye comentarios bíblicos. Junto al texto encuentras referencias cruzadas, el texto original, información sobre el libro y el asistente de IA.",
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-naar-de-gesproken-tekst"),
        a: tr("lib.content.helpFaq.ja-met-de-voorleesfunctie-laat-je"),
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-een-los-hoofdstuk-bestuderen"),
        a: "Sí. En el lector, elige “Estudiar este capítulo”, o escoge un libro y un capítulo en la página Estudios. Luego sigues los mismos pasos que en un estudio: introducción, contexto bíblico, lectura, profundizar, cuestionario y aplicación. No necesitas empezar un estudio, y el capítulo cuenta igualmente para el estudio de ese libro si lo sigues después. Los estudios sueltos son gratis; solo las preguntas de IA adicionales y el material de estudio como el texto original completo forman parte de Pro.",
      },
    ],
  },
  {
    id: "voortgang",
    title: tr("lib.content.helpFaq.voortgang-en-streak"),
    faqs: [
      {
        q: tr("lib.content.helpFaq.wat-is-een-streak"),
        a: tr("lib.content.helpFaq.het-aantal-dagen-achter-elkaar-waarop"),
      },
      {
        q: tr("lib.content.helpFaq.wat-is-het-verschil-tussen-gelezen"),
        a: "Leer un capítulo no cuenta igual que estudiarlo. Las dos cosas suman a tu progreso, pero estudiar cuenta más porque pide más tiempo y atención.",
      },
    ],
  },
  {
    id: "ai-assistent",
    title: tr("lib.content.helpFaq.de-ai-assistent"),
    faqs: [
      {
        q: tr("lib.content.helpFaq.wat-kan-de-ai-assistent-voor"),
        a: tr("lib.content.helpFaq.je-kunt-elke-vraag-stellen-over"),
      },
      {
        q: tr("lib.content.helpFaq.hoeveel-vragen-kan-ik-stellen"),
        a: tr("lib.content.helpFaq.met-een-gratis-account-vragen-per", { fREE_AI_DAILY_CAP: FREE_AI_DAILY_CAP, tINY_AI_DAILY_CAP: TINY_AI_DAILY_CAP, pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP }),
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-de-antwoorden-vertrouwen"),
        a: tr("lib.content.helpFaq.gebruik-ze-als-studiehulp-niet-als"),
      },
    ],
  },
  {
    id: "account",
    title: tr("lib.content.helpFaq.account-en-wachtwoord"),
    faqs: [
      {
        q: tr("lib.content.helpFaq.hoe-reset-ik-mijn-wachtwoord"),
        a: tr("lib.content.helpFaq.klik-op-de-inlogpagina-op-wachtwoord"),
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-mijn-e-mailadres-of"),
        a: tr("lib.content.helpFaq.ja-via-instellingen-in-je-account"),
      },
      {
        q: tr("lib.content.helpFaq.hoe-verwijder-ik-mijn-account"),
        a: tr("lib.content.helpFaq.ga-naar-instellingen-account-en-kies"),
      },
      {
        q: tr("lib.content.helpFaq.zijn-mijn-notities-prive"),
        a: tr("lib.content.helpFaq.ja-je-notities-zijn-alleen-voor"),
      },
    ],
  },
  {
    id: "abonnement",
    title: tr("lib.content.helpFaq.abonnement-en-betaling"),
    faqs: [
      {
        q: tr("lib.content.helpFaq.wat-kost-bijbelstudie-pro"),
        a: `Pro cuesta ${PLANS.weekly.billedLabel}, o ${PLANS.annual.billedLabel}. Sin Pro siguen siendo gratis la lectura de la Biblia, los resaltados, los estudios guiados, unirte a grupos de estudio y ${FREE_AI_DAILY_CAP} preguntas de IA al día. Sin Pro puedes escribir ${FREE_NOTE_LIMIT} notas, entre la web y la aplicación.`,
      },
      {
        q: tr("lib.content.helpFaq.ik-had-eerder-gratis-pro-dagen"),
        a: tr("lib.content.helpFaq.nieuwe-accounts-krijgen-geen-gratis-pro", { pERSONAL_LIMIT_SUMMARY: PERSONAL_LIMIT_SUMMARY }),
      },
      {
        q: tr("lib.content.helpFaq.wat-krijg-ik-met-pro"),
        a: `El texto original hebreo y griego de cada versículo, todas las referencias cruzadas, ${PRO_AI_DAILY_CAP} preguntas de IA al día en vez de ${FREE_AI_DAILY_CAP}, notas sin límite, dirigir todos los grupos de estudio que quieras, lectura en voz alta con voces naturales, protección de la racha y árboles y paisajes adicionales para tu árbol.`,
      },
      {
        q: tr("lib.content.helpFaq.hoe-zeg-ik-mijn-abonnement-op"),
        a: tr("lib.content.helpFaq.via-instellingen-kun-je-je-abonnement"),
      },
      {
        q: tr("lib.content.helpFaq.ik-heb-pro-gekocht-in-de"),
        a: tr("lib.content.helpFaq.ja-een-aankoop-via-de-app"),
      },
    ],
  },
  {
    id: "privacy",
    title: tr("lib.content.helpFaq.privacy-en-veiligheid"),
    faqs: [
      {
        q: tr("lib.content.helpFaq.is-mijn-persoonlijke-data-veilig"),
        a: tr("lib.content.helpFaq.we-gebruiken-beveiligde-verbindingen-https-tls"),
      },
      {
        q: tr("lib.content.helpFaq.welke-gegevens-verzamelen-jullie"),
        a: tr("lib.content.helpFaq.alleen-wat-nodig-is-om-de"),
      },
    ],
  },
];

/**
 * The fragment id of one question on /help, e.g.
 * `account-hoe-reset-ik-mijn-wachtwoord`. Derived from the topic and the
 * question text so the command palette and the page can never disagree:
 * lowercase, accents stripped, everything that is not a letter or a digit
 * collapsed to one hyphen, capped at 80 characters.
 */
export function faqAnchor(topicId: string, question: string): string {
  const slug = question
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${topicId}-${slug}`.slice(0, 80).replace(/-+$/g, "");
}

/** Flattened list for the FAQPage structured data. */
export const ALL_HELP_FAQS: Faq[] = HELP_TOPICS.flatMap(topic => topic.faqs);
