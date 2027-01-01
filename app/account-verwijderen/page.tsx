import { tr, rich } from "../../lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "../../lib/pageMetadata";
import { PublicFrame } from "../../components/content/PublicFrame";
import { BRAND } from "../../lib/i18n/brand";

/**
 * Public account-deletion page: the "Delete account URL" in Google Play's Data
 * safety form. Play requires it to be reachable without the app and without
 * signing in, to name the app, to give the steps, and to say what is deleted
 * and what is kept for how long. Keep the lists in step with
 * lib/accountPurge.ts (what is removed), lib/dataRetention.ts (the 90-day
 * archive purge and feedback anonymisation) and /privacybeleid.
 */
export const metadata: Metadata = generatePageMetadata("accountDeletion");

/** Prerendered: the text is the same for everyone. See app/bijbelstudie/[slug]/page.tsx. */
export const dynamic = "force-static";

const SUPPORT_EMAIL = BRAND.email;
const MAILTO =
  `mailto:${SUPPORT_EMAIL}` +
  `?subject=${encodeURIComponent(tr("app.account-verwijderen.page.account-verwijderen"))}` +
  `&body=${encodeURIComponent(
    tr("app.account-verwijderen.page.verwijder-alstublieft-mijn-bijbelstudie-account-") +
      tr("app.account-verwijderen.page.e-mailadres-van-mijn-account") +
      tr("app.account-verwijderen.page.ingelogd-met-e-mail-google-of"),
  )}`;

const DELETED = [
  tr("app.account-verwijderen.page.je-account-en-profiel-naam-e"),
  tr("app.account-verwijderen.page.notities-markeringen-en-bladwijzers"),
  tr("app.account-verwijderen.page.leesgeschiedenis-voortgang-reeksen-xp-en-badges"),
  tr("app.account-verwijderen.page.voortgang-in-studies-en-leesplannen"),
  tr("app.account-verwijderen.page.het-aantal-vragen-dat-je-aan"),
  tr("app.account-verwijderen.page.berichten-in-groepen-je-lidmaatschap-van"),
  tr("app.account-verwijderen.page.alle-inlogsessies-op-elk-apparaat"),
];

const KEPT = [
  {
    title: tr("app.account-verwijderen.page.beveiligingskopie-90-dagen"),
    body: tr("app.account-verwijderen.page.voordat-we-iets-verwijderen-maken-we"),
  },
  {
    title: tr("app.account-verwijderen.page.feedback-en-app-statistieken-zonder-je"),
    body: tr("app.account-verwijderen.page.feedback-die-je-hebt-gegeven-en"),
  },
  {
    title: tr("app.account-verwijderen.page.groepen-van-anderen"),
    body: tr("app.account-verwijderen.page.groepen-en-leesplannen-blijven-bestaan-voor"),
  },
  {
    title: tr("app.account-verwijderen.page.betaalgegevens"),
    body: tr("app.account-verwijderen.page.aankopen-in-de-app-verwerken-apple"),
  },
];

function Card({ children }: { children: React.ReactNode }) {
  return (
    <section className="rounded-card border border-line bg-surface px-4 py-[18px] sm:px-[22px]">
      {children}
    </section>
  );
}

function CardTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[15px] font-bold leading-7 text-ink">{children}</h2>;
}

const bodyClass = "text-[13.5px] leading-[1.7] text-ink-body";
const linkClass = "font-semibold text-teal hover:text-teal-dark dark:text-teal-400 dark:hover:text-teal-300";

export default function AccountDeletionPage() {
  return (
    <PublicFrame
      eyebrow={tr("app.account-verwijderen.page.account")}
      title={tr("app.account-verwijderen.page.account-verwijderen")}
      lead={tr("app.account-verwijderen.page.zo-verwijder-je-je-bijbelstudie-account")}
    >
      <Card>
        <CardTitle>{tr("app.account-verwijderen.page.1-in-de-app-direct")}</CardTitle>
        <ol className={`${bodyClass} mt-2 list-decimal space-y-1 pl-5`}>
          <li>{tr("app.account-verwijderen.page.open-de-bijbelstudie-app-en-log")}</li>
          <li>{rich(tr("app.account-verwijderen.page.ga-naar-het-tabblad-en-scrol"), { strong: <strong>{tr("app.account-verwijderen.page.profiel")}</strong> })}</li>
          <li>{rich(tr("app.account-verwijderen.page.tik-op-en-bevestig"), { strong: <strong>{tr("app.account-verwijderen.page.account-verwijderen")}</strong> })}</li>
        </ol>
        <p className={`${bodyClass} mt-2`}>{tr("app.account-verwijderen.page.je-account-en-gegevens-worden-meteen")}</p>
      </Card>

      <Card>
        <CardTitle>{tr("app.account-verwijderen.page.2-zonder-de-app-per-e")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{rich(tr("app.account-verwijderen.page.heb-je-de-app-niet-meer"), { a: <a href={MAILTO} className={linkClass}>
            {SUPPORT_EMAIL}
          </a>, strong: <strong>{tr("app.account-verwijderen.page.account-verwijderen")}</strong> })}</p>
        <p className={`${bodyClass} mt-2`}>{tr("app.account-verwijderen.page.we-kunnen-je-vragen-te-bevestigen")}</p>
        <a
          href={MAILTO}
          className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-btn bg-teal px-5 text-[14px] font-semibold text-white no-underline transition-opacity hover:opacity-90 sm:w-auto"
        >{tr("app.account-verwijderen.page.verwijderverzoek-e-mailen")}</a>
      </Card>

      <Card>
        <CardTitle>{tr("app.account-verwijderen.page.heb-je-een-abonnement-zeg-dat")}</CardTitle>
        <p className={`${bodyClass} mt-1`}>{tr("app.account-verwijderen.page.een-account-verwijderen-stopt-een-lopend")}</p>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          <li>
            {rich(tr("app.account-verwijderen.page.instellingen-je-naam-abonnementen-bijbelstudie"), { strong: <strong>{tr("app.account-verwijderen.page.iphone-of-ipad")}</strong> })}</li>
          <li>
            {rich(tr("app.account-verwijderen.page.google-play-store-je-profielfoto-betalingen"), { strong: <strong>{tr("app.account-verwijderen.page.android")}</strong> })}</li>
          <li>
            {rich(tr("app.account-verwijderen.page.vermeld-het-in-je-e-mail"), { strong: <strong>{tr("app.account-verwijderen.page.via-de-website-betaald")}</strong> })}</li>
        </ul>
      </Card>

      <Card>
        <CardTitle>{tr("app.account-verwijderen.page.wat-we-verwijderen")}</CardTitle>
        <ul className={`${bodyClass} mt-2 list-disc space-y-1 pl-5`}>
          {DELETED.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Card>

      <Card>
        <CardTitle>{tr("app.account-verwijderen.page.wat-blijft-en-hoe-lang")}</CardTitle>
        <div className="mt-1 space-y-3">
          {KEPT.map((item) => (
            <div key={item.title}>
              <h3 className="text-[13.5px] font-semibold text-ink">{item.title}</h3>
              <p className={bodyClass}>{item.body}</p>
            </div>
          ))}
        </div>
      </Card>

      <p className="px-1 text-[12.5px] leading-[1.6] text-ink-muted">{rich(tr("app.account-verwijderen.page.vragen-mail-of-lees-ons"), { a: <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
          {SUPPORT_EMAIL}
        </a>, link: <Link href="/privacybeleid" className={linkClass}>{tr("app.account-verwijderen.page.privacybeleid")}</Link> })}</p>
    </PublicFrame>
  );
}
