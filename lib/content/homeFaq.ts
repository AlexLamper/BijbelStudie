/**
 * The homepage FAQ, shared between the rendered accordion and the FAQPage
 * JSON-LD on app/page.tsx.
 *
 * It lives outside the component because the landing page is a client
 * component: the server needs the same array to emit structured data, and two
 * hand-kept copies would drift into structured data that does not match the
 * visible page - which Google treats as a spam signal, not a typo.
 */
import { tr } from "../i18n";
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../entitlements";
import { PLANS, euro } from "../pricing";

export interface Faq {
  q: string;
  a: string;
}

export const HOME_FAQS: Faq[] = [
  {
    q: tr("lib.content.homeFaq.is-bijbelstudie-helemaal-gratis"),
    a: tr("lib.content.homeFaq.het-gratis-plan-geeft-volledige-toegang", { fREE_AI_DAILY_CAP: FREE_AI_DAILY_CAP, fREE_NOTE_LIMIT: FREE_NOTE_LIMIT, amountCents: euro(PLANS.weekly.amountCents), amountCents2: euro(PLANS.annual.amountCents), pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP }),
  },
  {
    q: tr("lib.content.homeFaq.wat-doet-de-ai-assistent"),
    a: tr("lib.content.homeFaq.u-kunt-de-ai-assistent-elke"),
  },
  {
    q: tr("lib.content.homeFaq.welke-bijbelvertalingen-zijn-beschikbaar"),
    a: tr("lib.content.homeFaq.in-het-nederlands-ondersteunen-wij-zes"),
  },
  {
    q: tr("lib.content.homeFaq.kan-ik-de-bijbel-in-de"),
    a: tr("lib.content.homeFaq.ja-bij-elk-hoofdstuk-kunt-u"),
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
