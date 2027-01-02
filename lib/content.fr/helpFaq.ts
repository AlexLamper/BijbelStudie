// French: dictionary texts, except where the Dutch ones are not true for the French site.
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
        a: "La Louis Segond 1910, la King James Version et la World English Bible.",
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-twee-vertalingen-naast-elkaar"),
        a: tr("lib.content.helpFaq.nog-niet-in-een-scherm-je"),
      },
      {
        q: tr("lib.content.helpFaq.wat-is-de-grondtekstfunctie"),
        a: "À chaque chapitre, tu peux ouvrir le texte original en hébreu ou en grec, mot par mot, avec la translittération et un sens court. Pas besoin de connaître la langue : tu vois quel mot original se cache derrière une traduction et où ce même mot apparaît ailleurs. Sans Pro, tu vois le premier verset de chaque chapitre ; avec Pro, tous.",
      },
      {
        q: "Y a-t-il des commentaires bibliques ?",
        a: "BibleLeap ne propose pas encore de commentaires bibliques. À côté du texte, tu trouves des références croisées, le texte original, des informations sur le livre et l’assistant IA.",
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-naar-de-gesproken-tekst"),
        a: tr("lib.content.helpFaq.ja-met-de-voorleesfunctie-laat-je"),
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-een-los-hoofdstuk-bestuderen"),
        a: "Oui. Dans le lecteur, choisis « Étudier ce chapitre », ou sélectionne un livre et un chapitre sur la page Études. Tu suis ensuite les mêmes étapes que dans une étude : introduction, contexte biblique, lecture, pour aller plus loin, quiz et mise en pratique. Tu n’as pas besoin de commencer une étude, et le chapitre compte de la même façon pour l’étude de ce livre si tu la suis plus tard. Les chapitres à part sont gratuits ; seules les questions supplémentaires à l’IA et le matériel d’étude, comme le texte original complet, font partie de Pro.",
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
        a: "Lire un chapitre ne compte pas comme l’étudier. Les deux ajoutent à ta progression, mais étudier vaut davantage, car cela demande plus de temps et d’attention.",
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
        a: `Pro coûte ${PLANS.weekly.billedLabel}, ou ${PLANS.annual.billedLabel}. Sans Pro restent gratuits : la lecture de la Bible, les surlignages, les études guidées, la participation aux groupes d’étude et ${FREE_AI_DAILY_CAP} questions à l’IA par jour. Sans Pro, tu peux écrire ${FREE_NOTE_LIMIT} notes, sur le site et l’application réunis.`,
      },
      {
        q: tr("lib.content.helpFaq.ik-had-eerder-gratis-pro-dagen"),
        a: tr("lib.content.helpFaq.nieuwe-accounts-krijgen-geen-gratis-pro", { pERSONAL_LIMIT_SUMMARY: PERSONAL_LIMIT_SUMMARY }),
      },
      {
        q: tr("lib.content.helpFaq.wat-krijg-ik-met-pro"),
        a: `Le texte original hébreu et grec de chaque verset, toutes les références croisées, ${PRO_AI_DAILY_CAP} questions à l’IA par jour au lieu de ${FREE_AI_DAILY_CAP}, des notes sans limite, l’animation d’autant de groupes d’étude que tu veux, l’écoute du texte avec des voix naturelles, la protection de ta série et des arbres et paysages en plus pour ton arbre.`,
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
