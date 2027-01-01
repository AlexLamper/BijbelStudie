import { tr, rich } from "../../../lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppShell from "../../../components/shell/AppShell";
import { JsonLd } from "../../../components/seo/JsonLd";
import { buildMetadata } from "../../../lib/pageMetadata";
import { absoluteUrl } from "../../../lib/seo/constants";
import { graph, webPageNode, breadcrumbNode } from "../../../lib/seo/structuredData";
import { BRONNEN_PATH, workPath } from "../../../lib/content/bronnen/catalog";
import { loadWork } from "../../../lib/content/bronnen/load";
import { publishedWorks } from "../../../lib/content/bronnen/published";
import { workCard, workThemes } from "../../../lib/content/bronnen/view";
import { WorkView } from "../../../components/bronnen/WorkView";
import { BackLink } from "../../../components/bronnen/parts";
import { BijbelApiNote, FamilyStrip } from "../../../components/family/FamilyLinks";

/**
 * /bronnen/<werk> - one work: a compact header, the themes and a card per
 * section, and where the text comes from. Prerendered for every work that has a data file.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedWorks().map(work => ({ werk: work.slug }));
}

interface PageProps {
  params: Promise<{ werk: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { werk } = await params;
  const work = await loadWork(werk);
  if (!work) return {};
  return buildMetadata({
    title: work.title,
    description: work.seoDescription,
    path: workPath(work.slug),
    type: "article",
    ogEyebrow: tr("app.bronnen.werk.page.bibliotheek"),
  });
}

export default async function WorkPage({ params }: PageProps) {
  const { werk } = await params;
  const work = await loadWork(werk);
  if (!work) notFound();

  const path = workPath(work.slug);
  const trail = [
    { name: tr("app.bronnen.werk.page.bibliotheek"), path: BRONNEN_PATH },
    { name: work.title, path },
  ];
  const pageGraph = graph(
    webPageNode({ path, name: work.title, description: work.seoDescription, breadcrumbId: `${absoluteUrl(path)}#breadcrumb` }),
    breadcrumbNode(trail, absoluteUrl(path)),
  );

  return (
    <AppShell title={tr("app.bronnen.werk.page.bibliotheek")} ownHeading>
      <JsonLd data={pageGraph} />
      <div className="w-full">
        <BackLink href={BRONNEN_PATH} label={tr("app.bronnen.werk.page.bibliotheek")} />
        <WorkView work={workCard(work)} themes={workThemes(work)} />
        <p className="bs-small mt-7 max-w-[960px] !leading-[1.6]">
          {rich(tr("app.bronnen.werk.page.tekst-via-schriftteksten-uit-de-statenvertaling"), { rights: work.rights, edition: work.source.edition ? `${work.source.edition}, ` : "", a: <a
            href={work.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            {work.source.name}
          </a> })}</p>
        <BijbelApiNote slug={work.slug} className="mt-3" />
        <FamilyStrip className="mt-6" />
      </div>
    </AppShell>
  );
}
