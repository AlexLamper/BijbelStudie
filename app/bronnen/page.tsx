import { tr } from "../../lib/i18n";
import type { Metadata } from "next";
import AppShell from "../../components/shell/AppShell";
import { JsonLd } from "../../components/seo/JsonLd";
import { generatePageMetadata } from "../../lib/pageMetadata";
import { absoluteUrl } from "../../lib/seo/constants";
import { graph, webPageNode, itemListNode } from "../../lib/seo/structuredData";
import { BRON_GROUPS, BRONNEN_PATH, workPath } from "../../lib/content/bronnen/catalog";
import { notFound } from "next/navigation";
import { HAS_LIBRARY } from "../../lib/i18n/content";
import { loadWorks } from "../../lib/content/bronnen/load";
import type { BronGroup } from "../../lib/content/bronnen/types";
import { workCard } from "../../lib/content/bronnen/view";
import { BronnenOverview } from "../../components/bronnen/BronnenOverview";
import { BijbelApiNote, FamilyStrip } from "../../components/family/FamilyLinks";

/**
 * /bronnen - the confessions, forms and catechism booklets.
 *
 * Prerendered (force-static): the text never changes per visitor, and on the
 * Vercel CPU budget a static page costs nothing per view. AppShell is
 * guest-aware on the client, so a member sees their own sidebar and a visitor
 * the Inloggen button - the same chrome as /studies.
 */
export const dynamic = "force-static";

export const metadata: Metadata = generatePageMetadata("bronnen");

/** The filter chips' short names for the catalogue groups. */
const CHIP_LABEL: Record<BronGroup, string> = {
  belijdenis: tr("app.bronnen.page.belijdenissen"),
  catechese: tr("app.bronnen.page.catechese"),
  liturgie: tr("app.bronnen.page.formulieren-en-gebeden"),
  kerkorde: tr("app.bronnen.page.kerkorde"),
};

export default async function BronnenPage() {
  if (!HAS_LIBRARY) notFound();
  const works = await loadWorks();

  const pageGraph = graph(
    webPageNode({
      path: BRONNEN_PATH,
      name: tr("app.bronnen.page.bibliotheek"),
      description:
        tr("app.bronnen.page.belijdenisgeschriften-formulieren-en-catechismus"),
      type: "CollectionPage",
    }),
    itemListNode({
      pageUrl: absoluteUrl(BRONNEN_PATH),
      name: tr("app.bronnen.page.bibliotheek"),
      items: works.map(work => ({ name: work.title, path: workPath(work.slug), description: work.description })),
    }),
  );

  const cards = works.map(work => workCard(work, false));
  const groups = BRON_GROUPS.map(group => ({ ...group, chip: CHIP_LABEL[group.id] }));

  return (
    <AppShell title={tr("app.bronnen.page.bibliotheek")} ownHeading>
      <JsonLd data={pageGraph} />
      <div className="w-full min-w-0">
        <header className="mb-5">
          <p className="bs-eyebrow mb-1">{tr("app.bronnen.page.bibliotheek")}</p>
          <h1 className="bs-h1">{tr("app.bronnen.page.belijdenis-catechismus-en-formulieren")}</h1>
          <p className="bs-body mt-1.5 max-w-[660px]">{tr("app.bronnen.page.wat-de-kerk-door-de-eeuwen")}</p>
        </header>

        {works.length === 0 ? (
          <p className="bs-card bs-body">{tr("app.bronnen.page.de-bibliotheek-wordt-op-dit-moment")}</p>
        ) : (
          <BronnenOverview groups={groups} works={cards} />
        )}

        <BijbelApiNote className="mt-8" />
        <FamilyStrip className="mt-6" />
      </div>
    </AppShell>
  );
}
