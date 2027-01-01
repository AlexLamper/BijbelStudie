import { tr, rich } from "../../lib/i18n";
import { HAS_SISTER_PRODUCTS } from "../../lib/i18n/content";
import { AL_DESIGN, BIJBELAPI_URL, FAMILY_PRODUCTS } from "../../lib/family";

const LINK = "font-semibold text-teal-dark no-underline hover:underline dark:text-teal-400";

/**
 * The footer's AL Design family block, for the public pages that hang in the
 * AppShell (/bronnen, /help) and so have no marketing footer. One quiet
 * paragraph at the end of the content: the sister products with what they
 * are for, and the maker. Plain <a> links, no nofollow (lib/family.ts).
 */
export function FamilyStrip({ className = "" }: { className?: string }) {
  if (!HAS_SISTER_PRODUCTS) return null;
  return (
    <aside
      aria-label={tr("components.family.FamilyLinks.meer-van-al-design")}
      className={`max-w-[60rem] border-t border-line pt-5 text-[12.5px] leading-[1.65] text-ink-muted ${className}`}
    >
      <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[1.1px] text-ink-faint">{tr("components.family.FamilyLinks.meer-van-al-design")}</p>
      <ul className="space-y-1">
        {FAMILY_PRODUCTS.map(({ name, url, description }) => (
          <li key={url}>
            <a href={url} rel="noopener" className={LINK}>
              {name}
            </a>
            {" - "}
            {description}
          </li>
        ))}
      </ul>
      <p className="mt-1.5">{rich(tr("components.family.FamilyLinks.een-product-van"), { a: <a href={AL_DESIGN.url} rel="noopener" className={LINK}>
          {AL_DESIGN.name}
        </a> })}
      </p>
    </aside>
  );
}

/**
 * Bronnen slugs whose text BijbelAPI also serves (`/api/belijdenissen`, the
 * files in bijbelapi-data/data/belijdenissen). Hellenbroek, Ledeboer and the
 * Dordtse kerkorde are not in the API, so their pages do not claim it.
 */
const IN_BIJBELAPI = new Set([
  "drie-algemene-belijdenissen",
  "nederlandse-geloofsbelijdenis",
  "heidelbergse-catechismus",
  "dordtse-leerregels",
  "kort-begrip",
  "liturgische-formulieren",
  "christelijke-gebeden",
  "ziekentroost",
]);

/**
 * Contextual line on /bronnen: these texts are also available as JSON for
 * developers. Without a slug (the overview) it speaks about the library as a
 * whole; with one it only renders for a work BijbelAPI actually carries.
 */
export function BijbelApiNote({ slug, className = "" }: { slug?: string; className?: string }) {
  if (!HAS_SISTER_PRODUCTS) return null;
  if (slug && !IN_BIJBELAPI.has(slug)) return null;
  return (
    <p className={`max-w-[60rem] text-[13px] leading-[1.6] text-ink-muted ${className}`}>
      {rich(tr("components.family.FamilyLinks.voor-ontwikkelaars-ook-beschikbaar-als-json"), { zijn: slug ? tr("components.family.FamilyLinks.deze-tekst-is") : tr("components.family.FamilyLinks.de-belijdenissen-formulieren-en-gebeden-zijn"), a: <a href={BIJBELAPI_URL} rel="noopener" className={LINK}>{tr("components.family.FamilyLinks.bijbelapi")}</a> })}</p>
  );
}
