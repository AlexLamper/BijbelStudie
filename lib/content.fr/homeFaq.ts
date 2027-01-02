// French: dictionary texts, except where the Dutch ones are not true for the French site.
import { tr } from "../i18n";
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../entitlements";
import { PLANS, euro } from "../pricing";

import type { Faq } from "../content/homeFaq";

export type { Faq };

export const HOME_FAQS: Faq[] = [
  {
    q: tr("lib.content.homeFaq.is-bijbelstudie-helemaal-gratis"),
    a: `La formule gratuite donne un accès complet à la lecture de la Bible, aux surlignages, aux études guidées, aux groupes d’étude et à ${FREE_AI_DAILY_CAP} questions par jour à l’assistant IA, et tu peux écrire ${FREE_NOTE_LIMIT} notes gratuitement. Pro (${euro(PLANS.weekly.amountCents)} par semaine ou ${euro(PLANS.annual.amountCents)} par an) ajoute le texte original de chaque verset, toutes les références croisées, ${PRO_AI_DAILY_CAP} questions à l’IA par jour, des notes sans limite et l’écoute du texte avec des voix naturelles. La formule gratuite n’a pas de limite de temps et il n’y a pas d’essai gratuit : Pro commence dès que tu t’abonnes.`,
  },
  {
    q: tr("lib.content.homeFaq.wat-doet-de-ai-assistent"),
    a: tr("lib.content.homeFaq.u-kunt-de-ai-assistent-elke"),
  },
  {
    q: tr("lib.content.homeFaq.welke-bijbelvertalingen-zijn-beschikbaar"),
    a: "Tu peux lire la Louis Segond 1910, la King James Version et la World English Bible. Tu peux changer de traduction quand tu veux.",
  },
  {
    q: tr("lib.content.homeFaq.kan-ik-de-bijbel-in-de"),
    a: "Oui. À chaque chapitre, tu peux ouvrir le texte original en hébreu ou en grec, mot par mot, avec la translittération et un sens court. Tu vois ainsi quel mot original se cache derrière une traduction, sans avoir à connaître l’hébreu ou le grec. Sans Pro, tu vois le premier verset de chaque chapitre ; avec Pro, tous.",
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
