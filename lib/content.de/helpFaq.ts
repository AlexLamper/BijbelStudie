// Deutsch: Texte aus dem Wörterbuch, außer wo das Niederländische für Deutschland nicht stimmt.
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
        a: "Auf Deutsch die Lutherbibel 1912, auf Englisch die King James Version und die World English Bible.",
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-twee-vertalingen-naast-elkaar"),
        a: tr("lib.content.helpFaq.nog-niet-in-een-scherm-je"),
      },
      {
        q: tr("lib.content.helpFaq.wat-is-de-grondtekstfunctie"),
        a: "Zu jedem Kapitel kannst du den hebräischen oder griechischen Urtext aufrufen, Wort für Wort mit Umschrift und kurzer Bedeutung auf Englisch. Du musst die Sprache nicht können: Du siehst, welches ursprüngliche Wort dahintersteht und wo dasselbe Wort sonst vorkommt.",
      },
      {
        q: "Gibt es Bibelkommentare?",
        a: "Bibelkommentare auf Deutsch gibt es in BibleLeap noch nicht. Beim Text findest du Querverweise, den Urtext, Informationen zum Buch und den KI-Assistenten.",
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-naar-de-gesproken-tekst"),
        a: tr("lib.content.helpFaq.ja-met-de-voorleesfunctie-laat-je"),
      },
      {
        q: tr("lib.content.helpFaq.kan-ik-een-los-hoofdstuk-bestuderen"),
        a: "Ja. Wähle in der Leseansicht „Dieses Kapitel studieren“, oder wähle auf der Seite Studien ein Buch und ein Kapitel. Du gehst dann dieselben Schritte wie in einer Studie: Einleitung, biblischer Hintergrund, Lesen, Vertiefung, Quiz und Anwendung. Du musst dafür keine Studie beginnen, und das Kapitel zählt trotzdem für die Studie dieses Buches, falls du sie später machst. Einzelstudien sind kostenlos; nur zusätzliche KI-Fragen und Studienmaterial wie der volle Urtext gehören zu Pro.",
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
        a: "Ein Kapitel durchzulesen zählt anders, als ein Kapitel zu studieren. Beides bringt Fortschritt, aber Studieren zählt mehr, weil es mehr Zeit und Aufmerksamkeit braucht.",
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
        a: `Pro kostet ${PLANS.weekly.billedLabel} oder ${PLANS.annual.billedLabel}. Ohne Pro bleiben Bibellesen, Markierungen, geführte Studien, die Teilnahme an Studiengruppen und ${FREE_AI_DAILY_CAP} KI-Fragen pro Tag kostenlos. Ohne Pro schreibst du ${FREE_NOTE_LIMIT} Notizen, auf der Website und in der App zusammen.`,
      },
      {
        q: tr("lib.content.helpFaq.ik-had-eerder-gratis-pro-dagen"),
        a: tr("lib.content.helpFaq.nieuwe-accounts-krijgen-geen-gratis-pro", { pERSONAL_LIMIT_SUMMARY: PERSONAL_LIMIT_SUMMARY }),
      },
      {
        q: tr("lib.content.helpFaq.wat-krijg-ik-met-pro"),
        a: `Den hebräischen und griechischen Urtext zu jedem Vers, alle Querverweise, ${PRO_AI_DAILY_CAP} KI-Fragen pro Tag statt ${FREE_AI_DAILY_CAP}, unbegrenzte Notizen, so viele Studiengruppen leiten, wie du willst, Vorlesen mit natürlichen Stimmen, Serienschutz und zusätzliche Bäume und Landschaften für deinen Baum.`,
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
