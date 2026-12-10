import { AL_DESIGN, BIJBELAPI_URL, FAMILY_PRODUCTS } from "../../lib/family";

const LINK = "font-semibold text-teal-dark no-underline hover:underline dark:text-teal-400";

/**
 * The footer's AL Design family block, for the public pages that hang in the
 * AppShell (/bronnen, /help) and so have no marketing footer. One quiet
 * paragraph at the end of the content: the sister products with what they
 * are for, and the maker. Plain <a> links, no nofollow (lib/family.ts).
 */
export function FamilyStrip({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="Meer van AL Design"
      className={`max-w-[60rem] border-t border-line pt-5 text-[12.5px] leading-[1.65] text-ink-muted ${className}`}
    >
      <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[1.1px] text-ink-faint">
        Meer van AL Design
      </p>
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
      <p className="mt-1.5">
        Een product van{" "}
        <a href={AL_DESIGN.url} rel="noopener" className={LINK}>
          {AL_DESIGN.name}
        </a>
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
  if (slug && !IN_BIJBELAPI.has(slug)) return null;
  return (
    <p className={`max-w-[60rem] text-[13px] leading-[1.6] text-ink-muted ${className}`}>
      {slug ? "Deze tekst is" : "De belijdenissen, formulieren en gebeden zijn"} voor ontwikkelaars ook beschikbaar
      als JSON via{" "}
      <a href={BIJBELAPI_URL} rel="noopener" className={LINK}>
        BijbelAPI
      </a>
      , de Nederlandse Bijbel API.
    </p>
  );
}
