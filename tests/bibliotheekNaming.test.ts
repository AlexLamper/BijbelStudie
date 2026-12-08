import { describe, expect, it } from "vitest";
import { NAV_GROUPS } from "../components/shell/nav";
import { BRONNEN_PATH } from "../lib/content/bronnen/catalog";
import { getCommand } from "../lib/commands/registry";

/**
 * The section is called "Bibliotheek" to the reader and `bronnen` in the code.
 *
 * That split is deliberate, and it is the kind of thing a later tidy-up undoes
 * by accident in either direction:
 *
 *  - the URL must stay `/bronnen`. Every work and every section has its own
 *    prerendered, indexed page under it (lib/seo/sitemapSections.ts), so moving
 *    the path without 301s for all of them throws that away;
 *  - no label may say "Bronnen" any more.
 *
 * Same arrangement, same reason, as `levensboom` in the app payloads.
 */

const NAV_ITEMS = NAV_GROUPS.flatMap((group) => group.items);

describe("Bibliotheek", () => {
  it("is what the sidebar calls it", () => {
    const item = NAV_ITEMS.find((i) => i.url === BRONNEN_PATH);
    expect(item?.title).toBe("Bibliotheek");
  });

  it("is not called Bronnen anywhere in the navigation", () => {
    expect(NAV_ITEMS.map((i) => i.title)).not.toContain("Bronnen");
  });

  it("keeps its indexed URL", () => {
    expect(BRONNEN_PATH).toBe("/bronnen");
  });

  it("is in the command palette under the new name and the old word", () => {
    const command = getCommand("pagina-bronnen");
    expect(command?.title).toBe("Bibliotheek");
    // A reader who knows it as Bronnen still has to be able to find it.
    expect(command?.keywords).toContain("bronnen");
  });
});
