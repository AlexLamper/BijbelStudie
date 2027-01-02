import { tr, rich } from "../../lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "../../lib/pageMetadata";
import { PublicFrame } from "../../components/content/PublicFrame";
import CookieSettingsButton from "../../components/ui/CookieSettingsButton";
import { BRAND } from "../../lib/i18n/brand";
import { INTL_LOCALE } from "../../lib/i18n/locale";

/**
 * Privacy policy for the website and the app (the app links here via
 * `privacyPolicyUrl`). Every statement is taken from the code, not assumed:
 * keep it in step with
 *  - lib/accountPurge.ts and /account-verwijderen (what deletion removes),
 *  - lib/dataRetention.ts and the TTL indexes in models/ (every bewaartermijn),
 *  - lib/analyticsSchema.ts (what the statistics can contain),
 *  - the SDKs in the app's pubspec.yaml and the providers in lib/ (ontvangers).
 * A new processor, data field or retention period means a change here and a new
 * "laatst bijgewerkt" date.
 */
export const metadata: Metadata = generatePageMetadata("privacyPolicy");

/** Prerendered: the text is the same for everyone. See app/bijbelstudie/[slug]/page.tsx. */
export const dynamic = "force-static";

const LAST_UPDATED = new Date(Date.UTC(2026, 11, 25)).toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const SUPPORT_EMAIL = BRAND.email;

type Item = { title: string; body: string };

const DATA: Item[] = [
  {
    title: tr("app.privacybeleid.page.account"),
    body: tr("app.privacybeleid.page.je-naam-e-mailadres-en-wachtwoord"),
  },
  {
    title: tr("app.privacybeleid.page.profielfoto"),
    body: tr("app.privacybeleid.page.een-profielfoto-uploaden-is-optioneel-upload"),
  },
  {
    title: tr("app.privacybeleid.page.instellingen"),
    body: tr("app.privacybeleid.page.je-gekozen-bijbelvertaling-en-commentaar-leeswee"),
  },
  {
    title: tr("app.privacybeleid.page.studie-en-lezen"),
    body: tr("app.privacybeleid.page.notities-markeringen-en-bladwijzers-gelezen-hoof"),
  },
  {
    title: tr("app.privacybeleid.page.voortgang"),
    body: tr("app.privacybeleid.page.je-reeks-streak-xp-niveau-en"),
  },
  {
    title: tr("app.privacybeleid.page.ranglijst"),
    body: tr("app.privacybeleid.page.je-doet-automatisch-mee-aan-de"),
  },
  {
    title: tr("app.privacybeleid.page.groepen-website"),
    body: tr("app.privacybeleid.page.de-groepen-waarvan-je-lid-bent"),
  },
  {
    title: tr("app.privacybeleid.page.vriendenkring"),
    body: tr("app.privacybeleid.page.je-vrienden-verzoeken-die-je-stuurt"),
  },
  {
    title: tr("app.privacybeleid.page.contacten-alleen-in-de-app"),
    body: tr("app.privacybeleid.page.als-je-in-de-app-je"),
  },
  {
    title: tr("app.privacybeleid.page.ai-assistent"),
    body: tr("app.privacybeleid.page.je-vraag-de-eerdere-berichten-in"),
  },
  {
    title: tr("app.privacybeleid.page.feedback"),
    body: tr("app.privacybeleid.page.je-bericht-beoordeling-of-antwoorden-op"),
  },
  {
    title: tr("app.privacybeleid.page.abonnementen-en-aankopen"),
    body: tr("app.privacybeleid.page.of-je-pro-hebt-via-welk"),
  },
  {
    title: tr("app.privacybeleid.page.gebruiksstatistieken"),
    body: tr("app.privacybeleid.page.op-de-website-meten-we-dit"),
  },
  {
    title: tr("app.privacybeleid.page.technische-gegevens"),
    body: tr("app.privacybeleid.page.bij-elk-verzoek-verwerkt-onze-server"),
  },
  {
    title: tr("app.privacybeleid.page.overig"),
    body: tr("app.privacybeleid.page.de-tekst-die-je-op-de"),
  },
];

const DEVICE_ONLY = [
  tr("app.privacybeleid.page.je-inloggegevens-voor-de-app-in"),
  tr("app.privacybeleid.page.gedownloade-hoofdstukken-en-commentaren-zodat-je"),
  tr("app.privacybeleid.page.je-recente-zoekopdrachten-een-zoekopdracht-gaat"),
  tr("app.privacybeleid.page.wijzigingen-die-nog-niet-zijn-gesynchroniseerd"),
  tr("app.privacybeleid.page.herinneringen-om-te-lezen-die-plant"),
  tr("app.privacybeleid.page.de-namen-in-je-contacten-en"),
  tr("app.privacybeleid.page.instellingen-die-alleen-voor-dit-apparaat"),
];

// TODO: vindbaar zijn (op naam, in de lijst en via contacten) staat sinds 2 december 2026
// standaard aan, en meedoen aan de ranglijst sinds 24 december 2026, en valt daarom niet meer onder "Toestemming". Welke grondslag hier hoort
// (uitvoering van de overeenkomst of gerechtvaardigd belang) en of een profielfoto daarbij
// een eigen vermelding nodig heeft, moet een jurist bepalen; hier is niets verzonnen.
const BASES: Item[] = [
  {
    title: tr("app.privacybeleid.page.uitvoering-van-de-overeenkomst"),
    body: tr("app.privacybeleid.page.je-account-aanmaken-en-inloggen-je"),
  },
  {
    title: tr("app.privacybeleid.page.gerechtvaardigd-belang"),
    body: tr("app.privacybeleid.page.beveiliging-en-het-beperken-van-misbruik"),
  },
  {
    title: tr("app.privacybeleid.page.toestemming"),
    body: tr("app.privacybeleid.page.de-gebruiksstatistieken-van-de-website-inclusief"),
  },
  {
    title: tr("app.privacybeleid.page.wettelijke-plicht"),
    body: tr("app.privacybeleid.page.we-bewaren-de-administratie-van-betalingen"),
  },
];

type Recipient = { name: string; role: string; data: string; location: string };

const RECIPIENTS: Recipient[] = [
  {
    name: tr("app.privacybeleid.page.vercel-inc"),
    role: tr("app.privacybeleid.page.hosting-van-de-website-en-de"),
    data: tr("app.privacybeleid.page.alle-verzoeken-inclusief-ip-adres-en"),
    location: tr("app.privacybeleid.page.verenigde-staten"),
  },
  {
    name: "MongoDB Inc. (MongoDB Atlas)",
    role: tr("app.privacybeleid.page.database"),
    data: tr("app.privacybeleid.page.alles-wat-we-volgens-dit-beleid"),
    location: tr("app.privacybeleid.page.frankfurt-duitsland-eu"),
  },
  {
    name: tr("app.privacybeleid.page.google-gemini-api"),
    role: tr("app.privacybeleid.page.antwoorden-van-de-ai-assistent"),
    data: tr("app.privacybeleid.page.je-vraag-het-gesprek-en-het"),
    location: tr("app.privacybeleid.page.verenigde-staten"),
  },
  {
    name: tr("app.privacybeleid.page.google-cloud-text-to-speech"),
    role: tr("app.privacybeleid.page.voorlezen-op-de-website"),
    data: tr("app.privacybeleid.page.de-tekst-die-wordt-voorgelezen-geen"),
    location: tr("app.privacybeleid.page.verenigde-staten"),
  },
  {
    name: tr("app.privacybeleid.page.google-google-analytics"),
    role: tr("app.privacybeleid.page.websitestatistieken-alleen-als-je-daarmee-akkoor"),
    data: tr("app.privacybeleid.page.bekeken-pagina-s-zonder-zoekopdrachten-of"),
    location: tr("app.privacybeleid.page.ierland-en-verenigde-staten"),
  },
  {
    name: tr("app.privacybeleid.page.apple-apple-push-notification-service"),
    role: tr("app.privacybeleid.page.meldingen-uit-je-vriendenkring-op-een"),
    data: tr("app.privacybeleid.page.de-tekst-van-de-melding-zoals"),
    location: tr("app.privacybeleid.page.verenigde-staten"),
  },
  {
    name: tr("app.privacybeleid.page.resend-inc"),
    role: tr("app.privacybeleid.page.e-mail-om-je-wachtwoord-te"),
    data: tr("app.privacybeleid.page.je-e-mailadres-naam-en-de"),
    location: tr("app.privacybeleid.page.verenigde-staten"),
  },
  {
    name: "RevenueCat Inc.",
    role: tr("app.privacybeleid.page.abonnementen-in-de-app"),
    data: tr("app.privacybeleid.page.je-account-id-een-nummer-aankoop"),
    location: tr("app.privacybeleid.page.verenigde-staten"),
  },
  {
    name: tr("app.privacybeleid.page.stripe"),
    role: tr("app.privacybeleid.page.betalingen-en-abonnementen-op-de-website"),
    data: tr("app.privacybeleid.page.je-e-mailadres-betaalgegevens-en-abonnement"),
    location: tr("app.privacybeleid.page.ierland-en-verenigde-staten"),
  },
];

const RETENTION: Item[] = [
  {
    title: tr("app.privacybeleid.page.account-profiel-instellingen-notities-markeringe"),
    body: tr("app.privacybeleid.page.zolang-je-account-bestaat-verwijder-je"),
  },
  {
    title: tr("app.privacybeleid.page.profielfoto"),
    body: tr("app.privacybeleid.page.zolang-je-account-bestaat-of-tot"),
  },
  {
    title: tr("app.privacybeleid.page.versleutelde-codes-uit-je-contacten"),
    body: tr("app.privacybeleid.page.zolang-melding-als-een-contact-lid"),
  },
  {
    title: tr("app.privacybeleid.page.beveiligingskopie-van-een-verwijderd-account"),
    body: tr("app.privacybeleid.page.90-dagen-daarna-wordt-de-kopie"),
  },
  {
    title: tr("app.privacybeleid.page.inlogsessies"),
    body: tr("app.privacybeleid.page.in-de-app-verloopt-een-sessie"),
  },
  {
    title: tr("app.privacybeleid.page.verwijderde-notities-markeringen-en-bladwijzers"),
    body: tr("app.privacybeleid.page.een-kenmerk-dat-iets-is-verwijderd"),
  },
  {
    title: tr("app.privacybeleid.page.ai-assistent"),
    body: tr("app.privacybeleid.page.gesprekken-bewaren-we-niet-bij-je"),
  },
  {
    title: tr("app.privacybeleid.page.feedback-en-meldingen-over-ai-antwoorden"),
    body: tr("app.privacybeleid.page.maximaal-2-jaar-gekoppeld-aan-jou"),
  },
  {
    title: tr("app.privacybeleid.page.gebruiksstatistieken"),
    body: tr("app.privacybeleid.page.400-dagen-daarna-automatisch-gewist-verwijder"),
  },
  {
    title: tr("app.privacybeleid.page.google-analytics"),
    body: tr("app.privacybeleid.page.14-maanden-bij-google-daarna-automatisch"),
  },
  {
    title: tr("app.privacybeleid.page.link-om-je-wachtwoord-te-herstellen"),
    body: tr("app.privacybeleid.page.1-uur-geldig"),
  },
  {
    title: tr("app.privacybeleid.page.ip-adressen-voor-het-beperken-van"),
    body: tr("app.privacybeleid.page.alleen-in-het-werkgeheugen-van-de"),
  },
  {
    title: tr("app.privacybeleid.page.betalingen-via-de-website"),
    body: tr("app.privacybeleid.page.de-betalingsadministratie-bij-stripe-bewaren-we"),
  },
];

const RIGHTS = [
  tr("app.privacybeleid.page.inzage-vragen-welke-gegevens-we-van"),
  tr("app.privacybeleid.page.correctie-je-naam-profiel-en-instellingen"),
  tr("app.privacybeleid.page.verwijdering-je-hele-account-of-losse"),
  tr("app.privacybeleid.page.beperking-vragen-dat-we-je-gegevens"),
  tr("app.privacybeleid.page.overdraagbaarheid-je-gegevens-ontvangen-in-een"),
  tr("app.privacybeleid.page.bezwaar-tegen-verwerking-op-basis-van"),
  tr("app.privacybeleid.page.toestemming-intrekken-voor-alles-wat-op"),
];

function Card({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <section
      id={id}
      className="rounded-card border border-line bg-surface px-4 py-[18px] scroll-mt-24 sm:px-[22px]"
    >
      {children}
    </section>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[15px] font-bold leading-7 text-ink">{children}</h2>;
}

function ItemList({ items }: { items: Item[] }) {
  return (
    <div className="mt-2 space-y-3">
      {items.map((item) => (
        <div key={item.title}>
          <h3 className="text-[13.5px] font-semibold text-ink">{item.title}</h3>
          <p className={bodyClass}>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

const bodyClass = "break-words text-[13.5px] leading-[1.7] text-ink-body";
const linkClass = "font-semibold text-teal hover:text-teal-dark dark:text-teal-400 dark:hover:text-teal-300";

function Mail() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
      {SUPPORT_EMAIL}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <PublicFrame
      eyebrow={tr("app.privacybeleid.page.privacy")}
      title={tr("app.privacybeleid.page.privacybeleid")}
      lead={
        <>{rich(tr("app.privacybeleid.page.welke-gegevens-bijbelstudie-verwerkt-waarom-met"), { lAST_UPDATED: LAST_UPDATED })}</>
      }
    >
      <Card>
        <CardTitle>{tr("app.privacybeleid.page.in-het-kort")}</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>{tr("app.privacybeleid.page.we-verkopen-je-gegevens-niet-en")}</li>
          <li>{tr("app.privacybeleid.page.elk-account-is-standaard-vindbaar-op")}</li>
          <li>{tr("app.privacybeleid.page.geen-advertentiecookies-op-de-website-meten")}</li>
          <li>{tr("app.privacybeleid.page.je-vragen-aan-de-ai-assistent")}</li>
          <li>{rich(tr("app.privacybeleid.page.je-kunt-je-account-en-alle"), { link: <Link href="/account-verwijderen" className={linkClass}>{tr("app.privacybeleid.page.bijbelstudie-io-account-verwijderen")}</Link> })}</li>
        </ul>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.1-wie-wij-zijn")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{tr("app.privacybeleid.page.bijbelstudie-kvk-nummer-92873324-is-verantwoorde")}{" "}
          <Mail />.
        </p>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.2-welke-gegevens-we-verwerken")}</CardTitle>
        <ItemList items={DATA} />
        <h3 className="mt-4 text-[13.5px] font-semibold text-ink">{tr("app.privacybeleid.page.over-je-geloof")}</h3>
        <p className={bodyClass}>{tr("app.privacybeleid.page.we-vragen-niet-naar-je-geloofsovertuiging")}</p>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.3-gegevens-die-alleen-op-je")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{tr("app.privacybeleid.page.de-app-bewaart-dit-alleen-op")}</p>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          {DEVICE_ONLY.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.4-waarvoor-we-gegevens-gebruiken-en")}</CardTitle>
        <ItemList items={BASES} />
        <p className={`${bodyClass} mt-3`}>{tr("app.privacybeleid.page.we-gebruiken-je-gegevens-niet-voor")}</p>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.5-de-ai-assistent")}</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>{tr("app.privacybeleid.page.je-vraag-de-eerdere-berichten-in-2")}</li>
          <li>{tr("app.privacybeleid.page.google-verwerkt-die-gegevens-volgens-de")}</li>
          <li>{tr("app.privacybeleid.page.zet-geen-persoonlijke-gegevens-van-jezelf")}</li>
          <li>{rich(tr("app.privacybeleid.page.antwoorden-van-de-ai-kunnen-onjuist"), { strong: <strong>{tr("app.privacybeleid.page.ai-antwoord-melden")}</strong> })}</li>
        </ul>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.6-met-wie-we-gegevens-delen")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{tr("app.privacybeleid.page.we-verkopen-je-gegevens-niet-deze")}</p>
        <div className="mt-2 space-y-3">
          {RECIPIENTS.map((r) => (
            <div key={r.name}>
              <h3 className="text-[13.5px] font-semibold text-ink">{r.name}</h3>
              <p className={bodyClass}>
                {rich(tr("app.privacybeleid.page.gegevens-locatie"), { role: r.role, data: r.data, location: r.location })}</p>
            </div>
          ))}
        </div>
        <h3 className="mt-4 text-[13.5px] font-semibold text-ink">{tr("app.privacybeleid.page.zelfstandige-partijen")}</h3>
        <ul className={`${bodyClass} list-disc space-y-1 pl-5`}>
          <li>
            {rich(tr("app.privacybeleid.page.als-je-met-hen-inlogt-of"), { strong: <strong>{tr("app.privacybeleid.page.apple-en-google")}</strong> })}</li>
          <li>
            {rich(tr("app.privacybeleid.page.sommige-foto-s-bij-studies-laadt"), { strong: <strong>{tr("app.privacybeleid.page.wikimedia-foundation")}</strong> })}</li>
          <li>
            {rich(tr("app.privacybeleid.page.leden-van-je-groepen-andere-ingelogde"), { strong: <strong>{tr("app.privacybeleid.page.andere-gebruikers")}</strong> })}</li>
          <li>
            {rich(tr("app.privacybeleid.page.alleen-als-de-wet-ons-daartoe"), { strong: <strong>{tr("app.privacybeleid.page.overheidsinstanties")}</strong> })}</li>
        </ul>
        <p className={`${bodyClass} mt-3`}>{tr("app.privacybeleid.page.bijbelteksten-commentaren-en-de-dagtekst-halen")}</p>
        <h3 className="mt-4 text-[13.5px] font-semibold text-ink">{tr("app.privacybeleid.page.buiten-de-europese-unie")}</h3>
        <p className={bodyClass}>{tr("app.privacybeleid.page.een-deel-van-deze-partijen-verwerkt")}</p>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.7-hoe-lang-we-gegevens-bewaren")}</CardTitle>
        <ItemList items={RETENTION} />
        <p className={`${bodyClass} mt-3`}>{tr("app.privacybeleid.page.apple-google-revenuecat-en-stripe-bewaren")}</p>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.8-je-account-verwijderen")}</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>
            {rich(tr("app.privacybeleid.page.profiel-account-verwijderen-je-account-en"), { strong: <strong>{tr("app.privacybeleid.page.in-de-app")}</strong> })}</li>
          <li>
            <strong>{tr("app.privacybeleid.page.zonder-de-app")}</strong>{tr("app.privacybeleid.page.mail")}<Mail />{tr("app.privacybeleid.page.met-als-onderwerp-account-verwijderen-we")}</li>
          <li>{tr("app.privacybeleid.page.een-abonnement-stopt-niet-vanzelf-zeg")}</li>
        </ul>
        <p className={`${bodyClass} mt-2`}>{rich(tr("app.privacybeleid.page.wat-we-precies-verwijderen-en-wat"), { link: <Link href="/account-verwijderen" className={linkClass}>{tr("app.privacybeleid.page.account-verwijderen")}</Link> })}</p>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.9-je-rechten")}</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          {RIGHTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={`${bodyClass} mt-2`}>{tr("app.privacybeleid.page.stuur-je-verzoek-naar")}<Mail />{tr("app.privacybeleid.page.we-kunnen-je-vragen-te-bevestigen")}{" "}
          <a href="https://autoriteitpersoonsgegevens.nl" rel="noopener" className={linkClass}>{tr("app.privacybeleid.page.autoriteit-persoonsgegevens")}</a>
          .
        </p>
      </Card>

      <Card id="cookies">
        <CardTitle>{tr("app.privacybeleid.page.10-cookies-en-opslag-in-je")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{tr("app.privacybeleid.page.noodzakelijke-cookies-gebruiken-we-altijd-daarvo")}</p>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>
            {rich(tr("app.privacybeleid.page.next-auth-houden-je-ingelogd-en"), { strong: <strong>{tr("app.privacybeleid.page.inlogcookies")}</strong> })}</li>
          <li>
            {rich(tr("app.privacybeleid.page.i18next-de-taal-van-de-website"), { strong: <strong>{tr("app.privacybeleid.page.taal")}</strong> })}</li>
          <li>
            {rich(tr("app.privacybeleid.page.stripe-alleen-tijdens-het-afrekenen-om"), { strong: <strong>{tr("app.privacybeleid.page.betalen")}</strong> })}</li>
        </ul>
        <p className={`${bodyClass} mt-2`}>{tr("app.privacybeleid.page.met-je-toestemming-die-we-in")}</p>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>
            {rich(tr("app.privacybeleid.page.een-willekeurig-nummer-in-de-opslag"), { strong: <strong>{tr("app.privacybeleid.page.gebruiksstatistieken")}</strong> })}</li>
          <li>
            {rich(tr("app.privacybeleid.page.ga-en-ga-34dvlffcbs-herkennen-je"), { strong: <strong>{tr("app.privacybeleid.page.google-analytics")}</strong> })}</li>
        </ul>
        <p className={`${bodyClass} mt-2`}>{tr("app.privacybeleid.page.je-keuze-bewaren-we-in-de")}</p>
        <CookieSettingsButton
          label={tr("app.privacybeleid.page.cookiekeuze-wijzigen")}
          className="mt-3 rounded-full border border-line px-4 py-2 text-[13.5px] font-semibold text-ink transition-colors hover:bg-sunken"
        />
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.11-kinderen")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{tr("app.privacybeleid.page.bijbelstudie-is-bedoeld-voor-mensen-van")}<Mail />.
        </p>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.12-beveiliging")}</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>{tr("app.privacybeleid.page.alle-verbindingen-van-de-website-en")}</li>
          <li>{tr("app.privacybeleid.page.wachtwoorden-slaan-we-op-als-bcrypt")}</li>
          <li>{tr("app.privacybeleid.page.alleen-de-beheerder-heeft-toegang-tot")}</li>
          <li>{tr("app.privacybeleid.page.we-beperken-het-aantal-verzoeken-per")}</li>
          <li>{tr("app.privacybeleid.page.bij-een-datalek-met-risico-s")}</li>
        </ul>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.13-wijzigingen")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{tr("app.privacybeleid.page.verandert-bijbelstudie-dan-passen-we-dit")}</p>
      </Card>

      <Card>
        <CardTitle>{tr("app.privacybeleid.page.14-contact")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{tr("app.privacybeleid.page.vragen-over-dit-beleid-of-over")}<Mail />.
        </p>
      </Card>
    </PublicFrame>
  );
}
