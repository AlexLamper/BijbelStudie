import { tr } from "../../lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicFrame } from "../../components/content/PublicFrame";
import { HAS_IMPRINT } from "../../lib/i18n/content";
import { IMPRINT } from "../../lib/i18n/imprint";

export const metadata: Metadata = HAS_IMPRINT ? { title: tr("app.impressum.page.impressum") } : {};

/** Prerendered: the text is the same for everyone. */
export const dynamic = "force-static";

const linkClass = "font-semibold text-teal hover:text-teal-dark dark:text-teal-400 dark:hover:text-teal-300";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-card border border-line bg-surface px-4 py-[18px] sm:px-[22px]">
      <h2 className="text-[15px] font-bold leading-7 text-ink">{title}</h2>
      <div className="mt-1 break-words text-[13.5px] leading-[1.7] text-ink-body">{children}</div>
    </section>
  );
}

export default function ImpressumPage() {
  if (!HAS_IMPRINT) notFound();
  return (
    <PublicFrame eyebrow={tr("app.impressum.page.juridisch")} title={tr("app.impressum.page.impressum")}>
      <Card title={tr("app.impressum.page.aanbieder")}>
        <p>{IMPRINT.name}</p>
        <p>{tr("app.impressum.page.eigenaar", { name: IMPRINT.owner })}</p>
        {IMPRINT.address && <p className="whitespace-pre-line">{IMPRINT.address}</p>}
        <p>{tr("app.impressum.page.nederland")}</p>
      </Card>

      <Card title={tr("app.impressum.page.contact")}>
        <p>
          {tr("app.impressum.page.e-mail")}{" "}
          <a href={`mailto:${IMPRINT.email}`} className={linkClass}>{IMPRINT.email}</a>
        </p>
        <p>
          <Link href="/contact" className={linkClass}>{tr("app.impressum.page.contactpagina")}</Link>
        </p>
      </Card>

      <Card title={tr("app.impressum.page.handelsregister")}>
        <p>{tr("app.impressum.page.kvk-nummer", { number: IMPRINT.kvk })}</p>
      </Card>
    </PublicFrame>
  );
}
