// Portuguese: dictionary texts, except where the Dutch ones are not true for the Portuguese site.
import { tr } from "../i18n";
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../entitlements";
import { PLANS, euro } from "../pricing";

import type { Faq } from "../content/homeFaq";

export type { Faq };

export const HOME_FAQS: Faq[] = [
  {
    q: tr("lib.content.homeFaq.is-bijbelstudie-helemaal-gratis"),
    a: `O plano gratuito dá acesso completo à leitura da Bíblia, aos destaques, aos estudos guiados, aos grupos de estudo e a ${FREE_AI_DAILY_CAP} perguntas por dia ao assistente de IA, e você pode escrever ${FREE_NOTE_LIMIT} anotações de graça. A versão Pro (${euro(PLANS.weekly.amountCents)} por semana ou ${euro(PLANS.annual.amountCents)} por ano) acrescenta o texto original de cada versículo, todas as referências cruzadas, ${PRO_AI_DAILY_CAP} perguntas de IA por dia, anotações sem limite e a opção de ouvir o texto com vozes naturais. O plano gratuito não tem limite de tempo e não há teste grátis: o Pro começa no momento em que você assina.`,
  },
  {
    q: tr("lib.content.homeFaq.wat-doet-de-ai-assistent"),
    a: tr("lib.content.homeFaq.u-kunt-de-ai-assistent-elke"),
  },
  {
    q: tr("lib.content.homeFaq.welke-bijbelvertalingen-zijn-beschikbaar"),
    a: "Você pode ler a Bíblia Livre, a King James Version e a World English Bible. Dá para trocar de tradução quando quiser.",
  },
  {
    q: tr("lib.content.homeFaq.kan-ik-de-bijbel-in-de"),
    a: "Sim. Em cada capítulo você pode abrir o texto original em hebraico ou grego, palavra por palavra, com transliteração e um significado breve. Assim você vê qual palavra original está por trás de uma tradução, sem precisar saber hebraico ou grego. Sem o Pro você vê o primeiro versículo de cada capítulo; com o Pro, todos.",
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
