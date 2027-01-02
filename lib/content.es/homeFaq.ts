// Spanish: dictionary texts, except where the Dutch ones are not true for the Spanish site.
import { tr } from "../i18n";
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../entitlements";
import { PLANS, euro } from "../pricing";

import type { Faq } from "../content/homeFaq";

export type { Faq };

export const HOME_FAQS: Faq[] = [
  {
    q: tr("lib.content.homeFaq.is-bijbelstudie-helemaal-gratis"),
    a: `El plan gratuito te da acceso completo a la lectura de la Biblia, los resaltados, los estudios guiados, los grupos de estudio y ${FREE_AI_DAILY_CAP} preguntas al día al asistente de IA, y puedes escribir ${FREE_NOTE_LIMIT} notas gratis. La versión Pro (${euro(PLANS.weekly.amountCents)} por semana o ${euro(PLANS.annual.amountCents)} por año) añade el texto original de cada versículo, todas las referencias cruzadas, ${PRO_AI_DAILY_CAP} preguntas de IA al día, notas sin límite y lectura en voz alta con voces naturales. El plan gratuito no tiene límite de tiempo y no hay prueba gratis: Pro empieza en el momento en que lo contratas.`,
  },
  {
    q: tr("lib.content.homeFaq.wat-doet-de-ai-assistent"),
    a: tr("lib.content.homeFaq.u-kunt-de-ai-assistent-elke"),
  },
  {
    q: tr("lib.content.homeFaq.welke-bijbelvertalingen-zijn-beschikbaar"),
    a: "Puedes leer la Reina-Valera 1909, la King James Version y la World English Bible. Puedes cambiar de traducción cuando quieras.",
  },
  {
    q: tr("lib.content.homeFaq.kan-ik-de-bijbel-in-de"),
    a: "Sí. En cada capítulo puedes abrir el texto original hebreo o griego, palabra por palabra, con transliteración y un significado breve. Ves qué palabra original hay detrás de una traducción sin necesidad de saber hebreo o griego. Sin Pro ves el primer versículo de cada capítulo; con Pro, todos.",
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
