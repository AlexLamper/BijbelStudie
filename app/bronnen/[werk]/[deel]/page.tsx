import { tr } from "../../../../lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppShell from "../../../../components/shell/AppShell";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "../../../../components/seo/JsonLd";
import { BronBlocks } from "../../../../components/bronnen/BronBlocks";
import { ReaderHeader } from "../../../../components/bronnen/ReaderHeader";
import { ReaderRail } from "../../../../components/bronnen/ReaderRail";
import { ReaderTracker } from "../../../../components/bronnen/ReaderTracker";
import { BackLink } from "../../../../components/bronnen/parts";
import { BijbelApiNote, FamilyStrip } from "../../../../components/family/FamilyLinks";
import { buildMetadata } from "../../../../lib/pageMetadata";
import { absoluteUrl } from "../../../../lib/seo/constants";
import { graph, webPageNode, breadcrumbNode } from "../../../../lib/seo/structuredData";
import { BRONNEN_PATH, sectionPath, workPath } from "../../../../lib/content/bronnen/catalog";
import { loadWork } from "../../../../lib/content/bronnen/load";
import { publishedWorks } from "../../../../lib/content/bronnen/published";
import { pluralNoun, sectionPreview } from "../../../../lib/content/bronnen/labels";
import { nounTitle, sectionTitle } from "../../../../lib/content/bronnen/themes";
import { workCard } from "../../../../lib/content/bronnen/view";

/**
 * /bronnen/<werk>/<deel> - the reader: one zondag, artikel, hoofdstuk or
 * formulier, its Scripture references as numbered labels in the text, and a
 * rail with every section and the reader's progress. Prerendered for
 * every section of every published work.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedWorks().flatMap(work => work.sectionIds.map(id => ({ werk: work.slug, deel: id })));
}

interface PageProps {
  params: Promise<{ werk: string; deel: string }>;
}

async function resolve(params: PageProps["params"]) {
  const { werk, deel } = await params;
  const work = await loadWork(werk);
  const index = work ? work.sections.findIndex(s => s.id === deel) : -1;
  if (!work || index < 0) return null;
  return { work, index, section: work.sections[index] };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const found = await resolve(params);
  if (!found) return {};
  const { work, section } = found;
  const heading = section.title ? `${section.label}: ${section.title}` : section.label;
  return buildMetadata({
    title: `${work.title} ${heading}`,
    description: sectionPreview(section),
    path: sectionPath(work.slug, section.id),
    type: "article",
    ogEyebrow: work.title,
  });
}

export default async function SectionPage({ params }: PageProps) {
  const found = await resolve(params);
  if (!found) notFound();
  const { work, index, section } = found;

  const path = sectionPath(work.slug, section.id);
  const trail = [
    { name: tr("app.bronnen.werk.deel.page.bibliotheek"), path: BRONNEN_PATH },
    { name: work.title, path: workPath(work.slug) },
    { name: section.label, path },
  ];
  const pageGraph = graph(
    webPageNode({
      path,
      name: `${work.title} ${section.label}`,
      description: sectionPreview(section),
      breadcrumbId: `${absoluteUrl(path)}#breadcrumb`,
    }),
    breadcrumbNode(trail, absoluteUrl(path)),
  );

  const prev = work.sections[index - 1];
  const next = work.sections[index + 1];
  const hasRefs = section.blocks.some(b => b.type !== "heading" && (b.refs?.length ?? 0) > 0);
  const card = workCard(work, false);
  const navLabel = (i: number) => {
    const s = card.sections[i];
    return s.title ? `${s.kicker} · ${s.title}` : s.kicker;
  };
  const total = work.sections.length;
  const kicker =
    total > 1 ? tr("app.bronnen.werk.deel.page.van", { shortTitle: work.shortTitle, sectionNoun: nounTitle(work.sectionNoun), index: index + 1, total: total }) : work.shortTitle;
  const prevHref = prev ? sectionPath(work.slug, prev.id) : undefined;
  const nextHref = next ? sectionPath(work.slug, next.id) : undefined;

  return (
    <AppShell title={tr("app.bronnen.werk.deel.page.bibliotheek")} ownHeading>
      <JsonLd data={pageGraph} />
      <div className="w-full">
        <BackLink href={workPath(work.slug)} label={work.title} />
        <div className="grid items-start gap-[22px] lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0">
            <article className="bs-card !px-5 !py-6 sm:!px-9 sm:!pb-[34px] sm:!pt-[30px]">
              <ReaderHeader
                slug={work.slug}
                sectionId={section.id}
                kicker={kicker}
                title={section.label}
                subtitle={sectionTitle(work.slug, section)}
                shareTitle={`${work.title} · ${section.label}`}
                hasRefs={hasRefs}
              />
              <div className="max-w-[46rem]">
                <BronBlocks blocks={section.blocks} />
              </div>
              <ReaderTracker slug={work.slug} sectionId={section.id} prevHref={prevHref} nextHref={nextHref} />
            </article>

            {(prevHref || nextHref) && (
              <nav
                aria-label={tr("app.bronnen.werk.deel.page.andere", { sectionNoun: pluralNoun(work.sectionNoun) })}
                className="bs-card mt-3.5 flex overflow-hidden !p-0"
              >
                {prevHref && (
                  <Link
                    href={prevHref}
                    className="flex min-w-0 flex-1 items-center gap-3 px-[18px] py-3.5 no-underline transition-colors hover:bg-[var(--line-soft)]"
                  >
                    <ArrowLeft size={18} className="flex-none text-[color:var(--accent-ink)]" aria-hidden />
                    <span className="min-w-0">
                      <span className="bs-small block">{tr("app.bronnen.werk.deel.page.vorige")}</span>
                      <span className="bs-trunc block font-bold text-ink">{navLabel(index - 1)}</span>
                    </span>
                  </Link>
                )}
                {prevHref && nextHref && <span aria-hidden className="w-px bg-line" />}
                {nextHref && (
                  <Link
                    href={nextHref}
                    className="flex min-w-0 flex-1 items-center justify-end gap-3 px-[18px] py-3.5 no-underline transition-colors hover:bg-[var(--line-soft)]"
                  >
                    <span className="min-w-0 text-right">
                      <span className="bs-small block">{tr("app.bronnen.werk.deel.page.volgende")}</span>
                      <span className="bs-trunc block font-bold text-ink">{navLabel(index + 1)}</span>
                    </span>
                    <ArrowRight size={18} className="flex-none text-[color:var(--accent-ink)]" aria-hidden />
                  </Link>
                )}
              </nav>
            )}
          </div>

          <ReaderRail
            slug={work.slug}
            sections={card.sections}
            current={index}
            credit={tr("app.bronnen.werk.deel.page.tekst-via-schriftteksten-uit-de-statenvertaling", { rights: work.rights, name: work.source.name })}
          />
        </div>
        <BijbelApiNote slug={work.slug} className="mt-8" />
        <FamilyStrip className="mt-6" />
      </div>
    </AppShell>
  );
}
