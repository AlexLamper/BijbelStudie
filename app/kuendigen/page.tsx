import { tr } from "../../lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContractForm } from "../../components/content/ContractForm";
import { PublicFrame } from "../../components/content/PublicFrame";
import { HAS_IMPRINT } from "../../lib/i18n/content";

export const metadata: Metadata = {
  robots: { index: false },
  ...(HAS_IMPRINT ? { title: tr("app.kuendigen.page.titel") } : {}),
};

export const dynamic = "force-static";

export default function KuendigenPage() {
  if (!HAS_IMPRINT) notFound();
  return (
    <PublicFrame eyebrow={tr("app.kuendigen.page.juridisch")} title={tr("app.kuendigen.page.titel")}>
      <ContractForm kind="kuendigung" />
    </PublicFrame>
  );
}
