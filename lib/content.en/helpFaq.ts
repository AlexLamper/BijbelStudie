// English: dictionary texts, except where the Dutch ones are not true for the English site.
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
        a: "The Berean Standard Bible (BSB), the King James Version and the World English Bible.",
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-twee-vertalingen-naast-elkaar"),
        a: tr("lib.content.helpFaq.nog-niet-in-een-scherm-je"),
      },
      {
        q: tr("lib.content.helpFaq.wat-is-de-grondtekstfunctie"),
        a: "For every chapter you can open the original Hebrew or Greek text, word for word, with transliteration and a brief meaning. You don't need to know the language: you see which original word lies behind a translation and where that same word appears elsewhere. Without Pro you see the first verse of each chapter; Pro shows every verse.",
      },
      {
        q: "Are there Bible commentaries?",
        a: "BibleLeap doesn't include Bible commentaries yet. Next to the text you'll find cross-references, the original text, information about the book and the AI assistant.",
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-naar-de-gesproken-tekst"),
        a: tr("lib.content.helpFaq.ja-met-de-voorleesfunctie-laat-je"),
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-een-los-hoofdstuk-bestuderen"),
        a: "Yes. In the reader, choose “Study this chapter”, or pick a book and chapter on the Studies page. You then go through the same steps as in a study: introduction, Bible background, reading, go deeper, quiz and application. You don't need to start a study, and the chapter still counts toward that book's study if you follow it later. Single studies are free; only the extra AI questions and study material such as the full original text are part of Pro.",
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
        a: "Reading through a chapter counts differently from studying a chapter. Both add to your progress, but studying counts for more because it takes more time and attention.",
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
        a: `Pro costs ${PLANS.weekly.billedLabel}, or ${PLANS.annual.billedLabel}. Without Pro, Bible reading, highlights, guided studies, joining study groups and ${FREE_AI_DAILY_CAP} AI questions a day stay free. Without Pro you can write ${FREE_NOTE_LIMIT} notes, on the website and in the app combined.`,
      },
      {
        q: tr("lib.content.helpFaq.ik-had-eerder-gratis-pro-dagen"),
        a: tr("lib.content.helpFaq.nieuwe-accounts-krijgen-geen-gratis-pro", { pERSONAL_LIMIT_SUMMARY: PERSONAL_LIMIT_SUMMARY }),
      },
      {
        q: tr("lib.content.helpFaq.wat-krijg-ik-met-pro"),
        a: `The original Hebrew and Greek text for every verse, all cross-references, ${PRO_AI_DAILY_CAP} AI questions a day instead of ${FREE_AI_DAILY_CAP}, unlimited notes, as many study groups to lead as you like, read aloud with natural voices, streak protection and extra trees and landscapes for your tree.`,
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
