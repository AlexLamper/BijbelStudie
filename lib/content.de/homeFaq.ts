// Deutsch: Texte aus dem Wörterbuch, außer wo das Niederländische für Deutschland nicht stimmt.
import { tr } from "../i18n";
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../entitlements";
import { PLANS, euro } from "../pricing";

import type { Faq } from "../content/homeFaq";

export type { Faq };

export const HOME_FAQS: Faq[] = [
  {
    q: tr("lib.content.homeFaq.is-bijbelstudie-helemaal-gratis"),
    a: `Der kostenlose Tarif bietet vollen Zugang zum Bibellesen, zu Markierungen, geführten Studien, Studiengruppen und ${FREE_AI_DAILY_CAP} Fragen pro Tag an den KI-Assistenten, und du schreibst ${FREE_NOTE_LIMIT} Notizen kostenlos. Die Pro-Version (${euro(PLANS.weekly.amountCents)} pro Woche oder ${euro(PLANS.annual.amountCents)} pro Jahr) ergänzt den Urtext zu jedem Vers, alle Querverweise, ${PRO_AI_DAILY_CAP} KI-Fragen pro Tag, unbegrenzte Notizen und Vorlesen mit natürlichen Stimmen. Der kostenlose Tarif hat kein Zeitlimit, und es gibt keine Probezeit: Pro beginnt in dem Moment, in dem du es abschließt.`,
  },
  {
    q: tr("lib.content.homeFaq.wat-doet-de-ai-assistent"),
    a: tr("lib.content.homeFaq.u-kunt-de-ai-assistent-elke"),
  },
  {
    q: tr("lib.content.homeFaq.welke-bijbelvertalingen-zijn-beschikbaar"),
    a: "Auf Deutsch liest du die Lutherbibel 1912. Dazu kommen auf Englisch die King James Version und die World English Bible. Du kannst die Übersetzung jederzeit wechseln.",
  },
  {
    q: tr("lib.content.homeFaq.kan-ik-de-bijbel-in-de"),
    a: "Ja. Zu jedem Kapitel kannst du den hebräischen oder griechischen Urtext aufrufen, Wort für Wort mit Umschrift und kurzer Bedeutung auf Englisch. So siehst du, welches ursprüngliche Wort hinter einer Übersetzung steht, ohne Hebräisch oder Griechisch können zu müssen.",
  },
  {
    q: tr("lib.content.homeFaq.worden-mijn-notities-opgeslagen"),
    a: tr("lib.content.homeFaq.ja-al-uw-notities-en-voortgang"),
  },
  {
    q: tr("lib.content.homeFaq.heb-ik-een-account-nodig-om"),
    a: tr("lib.content.homeFaq.ja-een-gratis-account-zo-blijft"),
  },
  {
    q: tr("lib.content.homeFaq.is-mijn-persoonlijke-data-veilig"),
    a: tr("lib.content.homeFaq.ja-wij-gebruiken-beveiligde-verbindingen-https"),
  },
];
