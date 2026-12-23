import type { Metadata } from "next";
import AppShell from "../../components/shell/AppShell";
import { JsonLd } from "../../components/seo/JsonLd";
import { generatePageMetadata } from "../../lib/pageMetadata";
import { absoluteUrl } from "../../lib/seo/constants";
import { graph, webPageNode, itemListNode } from "../../lib/seo/structuredData";
import { BRON_GROUPS, BRONNEN_PATH, workPath } from "../../lib/content/bronnen/catalog";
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
  belijdenis: "Belijdenissen",
  catechese: "Catechese",
  liturgie: "Formulieren en gebeden",
  kerkorde: "Kerkorde",
};

export default async function BronnenPage() {
  const works = await loadWorks();

  const pageGraph = graph(
    webPageNode({
      path: BRONNEN_PATH,
      name: "Bibliotheek",
      description:
        "Belijdenisgeschriften, formulieren en catechismusboekjes van de gereformeerde kerken, met de Schriftplaatsen uit de Statenvertaling.",
      type: "CollectionPage",
    }),
    itemListNode({
      pageUrl: absoluteUrl(BRONNEN_PATH),
      name: "Bibliotheek",
      items: works.map(work => ({ name: work.title, path: workPath(work.slug), description: work.description })),
    }),
  );

  const cards = works.map(work => workCard(work, false));
  const groups = BRON_GROUPS.map(group => ({ ...group, chip: CHIP_LABEL[group.id] }));

  return (
    <AppShell title="Bibliotheek" ownHeading>
      <JsonLd data={pageGraph} />
      <div className="w-full min-w-0">
        <header className="mb-5">
          <p className="bs-eyebrow mb-1">Bibliotheek</p>
          <h1 className="bs-h1">Belijdenis, catechismus en formulieren</h1>
          <p className="bs-body mt-1.5 max-w-[660px]">
            Wat de kerk door de eeuwen heen uit de Schrift beleden heeft, met bij elke verwijzing de tekst uit de
            Statenvertaling.
          </p>
        </header>

        {works.length === 0 ? (
          <p className="bs-card bs-body">
            De bibliotheek wordt op dit moment gevuld.
          </p>
        ) : (
          <BronnenOverview groups={groups} works={cards} />
        )}

        <BijbelApiNote className="mt-8" />
        <FamilyStrip className="mt-6" />
      </div>
    </AppShell>
  );
}
