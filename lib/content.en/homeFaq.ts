// English: dictionary texts, except where the Dutch ones are not true for the English site.
import { tr } from "../i18n";
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../entitlements";
import { PLANS, euro } from "../pricing";

import type { Faq } from "../content/homeFaq";

export type { Faq };

export const HOME_FAQS: Faq[] = [
  {
    q: tr("lib.content.homeFaq.is-bijbelstudie-helemaal-gratis"),
    a: `The free plan gives you full access to Bible reading, highlights, guided studies, study groups and ${FREE_AI_DAILY_CAP} questions a day to the AI assistant, and you can write ${FREE_NOTE_LIMIT} notes for free. The Pro version (${euro(PLANS.weekly.amountCents)} per week or ${euro(PLANS.annual.amountCents)} per year) adds the original text for every verse, all cross-references, ${PRO_AI_DAILY_CAP} AI questions a day, unlimited notes and read aloud with natural voices. The free plan has no time limit and there's no free trial: Pro starts the moment you get it.`,
  },
  {
    q: tr("lib.content.homeFaq.wat-doet-de-ai-assistent"),
    a: tr("lib.content.homeFaq.u-kunt-de-ai-assistent-elke"),
  },
  {
    q: tr("lib.content.homeFaq.welke-bijbelvertalingen-zijn-beschikbaar"),
    a: "You can read the Berean Standard Bible (BSB), the King James Version and the World English Bible. You can switch translations at any time.",
  },
  {
    q: tr("lib.content.homeFaq.kan-ik-de-bijbel-in-de"),
    a: "Yes. For every chapter you can open the original Hebrew or Greek text, word for word, with transliteration and a brief meaning. You see which original word lies behind a translation without needing to know Hebrew or Greek. Without Pro you see the first verse of each chapter; Pro shows every verse.",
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
