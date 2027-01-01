import { tr, rich } from "../../lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { generatePageMetadata } from "../../lib/pageMetadata";
import { HELP_TOPICS, ALL_HELP_FAQS, faqAnchor } from "../../lib/content/helpFaq";
import HashScroll from "../../components/search/HashScroll";
import { JsonLd } from "../../components/seo/JsonLd";
import { absoluteUrl } from "../../lib/seo/constants";
import { graph, webPageNode, breadcrumbNode, faqNode } from "../../lib/seo/structuredData";
import SessionProvider from "../../components/providers/SessionProvider";
import AppShell from "../../components/shell/AppShell";
import { FamilyStrip } from "../../components/family/FamilyLinks";
import { PathArt } from "../../components/learn/art/PathArt";

/**
 * /help had no metadata, so it inherited the root layout's canonical of "/"
 * and competed with the homepage for the same URL. It now owns its own
 * canonical and is a server component, so the full FAQ text is in the served
 * HTML rather than behind an accordion that only mounts on click.
 *
 * It sits in the shared app shell (components/shell/AppShell.tsx), the same
 * frame as /abonnement, /studies and /lezen, which are open to a visitor
 * without an account in the same way. The top bar's title is the page's only
 * <h1>, so it carries the full "Help en veelgestelde vragen" - the same text as
 * the <title> and the FAQPage name - and every heading in the body is an <h2>.
 *
 * Still `force-static`: the answers never depend on who is reading. That is
 * also why the SessionProvider below is handed no session - a static render
 * cannot read the cookie, so the shell's sidebar and top bar fetch the session
 * on the client and show the account (or "Inloggen") once it is known. The
 * FAQ text itself never waits on that.
 */
export const metadata: Metadata = generatePageMetadata("help");
export const dynamic = "force-static";

const PAGE_TITLE = tr("app.help.page.help-en-veelgestelde-vragen");

const CRUMBS = [
  { name: tr("app.help.page.home"), path: "/" },
  { name: tr("app.help.page.help"), path: "/help" },
];

/**
 * Onward from the answers: the product, the reading material around it, and
 * the pages behind the account questions above ("Hoe verwijder ik mijn
 * account?" is answered here, the full procedure lives on its own page).
 */
const MORE_LINKS = [
  { href: "/studies", label: tr("app.help.page.begeleide-studies"), description: tr("app.help.page.kant-en-klare-studies-om-mee") },
  { href: "/bijbelboeken", label: tr("app.help.page.de-66-bijbelboeken"), description: tr("app.help.page.schrijver-tijd-thema-en-hoofdlijn-per") },
  { href: "/bijbelstudie", label: tr("app.help.page.bijbelstudie-de-complete-gids"), description: tr("app.help.page.methoden-hulpmiddelen-en-hoe-je-vandaag") },
  { href: "/bijbelstudie/gratis", label: tr("app.help.page.gratis-bijbelstudie"), description: tr("app.help.page.alles-wat-gratis-is-op-bijbelstudie") },
  { href: "/abonnement", label: tr("app.help.page.prijzen"), description: tr("app.help.page.wat-gratis-blijft-en-wat-pro") },
  { href: "/account-verwijderen", label: tr("app.help.page.account-verwijderen"), description: tr("app.help.page.wat-er-wordt-verwijderd-en-wat") },
  { href: "/contact", label: tr("app.help.page.contact"), description: tr("app.help.page.staat-je-vraag-er-niet-bij") },
];

export default function HelpPage() {
  const url = absoluteUrl("/help");

  const pageGraph = graph(
    webPageNode({
      path: "/help",
      name: PAGE_TITLE,
      description:
        tr("app.help.page.antwoorden-op-de-meestgestelde-vragen-over"),
      // WebPage, not FAQPage: faqNode below is the page's FAQPage. Two nodes of
      // that type on one URL is a duplicate-structured-data error.
      type: "WebPage",
      breadcrumbId: `${url}#breadcrumb`,
    }),
    breadcrumbNode(CRUMBS, url),
    faqNode(ALL_HELP_FAQS, url)
  );

  return (
    <SessionProvider>
      <JsonLd data={pageGraph} />
      <AppShell title={PAGE_TITLE}>
        <HashScroll />
        <div className="max-w-[736px] pb-10">
          {/* The visible trail has to exist for the BreadcrumbList markup to be
              eligible - Google drops structured data that describes navigation
              a visitor cannot see. */}
          <nav aria-label={tr("app.help.page.kruimelpad")}>
            <ol className="bs-small flex flex-wrap items-center gap-1.5">
              {CRUMBS.map((crumb, i) => {
                const isLast = i === CRUMBS.length - 1;
                return (
                  <li key={crumb.path} className="flex items-center gap-1.5">
                    {i > 0 && <ChevronRight className="h-3 w-3 shrink-0" aria-hidden />}
                    {isLast ? (
                      <span aria-current="page" className="font-medium text-ink-body">{crumb.name}</span>
                    ) : (
                      <Link
                        href={crumb.path}
                        className="rounded text-ink-muted no-underline underline-offset-4 outline-none transition-colors hover:text-teal hover:underline focus-visible:ring-2 focus-visible:ring-[#0D9488] dark:hover:text-teal-400"
                      >
                        {crumb.name}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* -- Intro ----------------------------------------------------- */}
          <div className="bs-row mt-[14px] !gap-5">
            <div className="flex-1">
              <p className="bs-eyebrow">{tr("app.help.page.helpcentrum")}</p>
              <p className="bs-body mt-[5px] !text-[16px]">{rich(tr("app.help.page.antwoord-op-vragen-over-accounts-vertalingen"), { aLL_HELP_FAQS: ALL_HELP_FAQS.length, link: <Link href="/contact" className="bs-link !text-[length:inherit]">{tr("app.help.page.contact-2")}</Link> })}</p>
            </div>
            <PathArt name="lamp" size={96} />
          </div>

          {/* -- Topics: the way into the answers -------------------------- */}
          <nav aria-label={tr("app.help.page.onderwerpen")} className="bs-card mt-[18px]">
            <h2 className="bs-h3 mb-[10px] text-ink">{tr("app.help.page.onderwerpen")}</h2>
            <ul className="flex flex-wrap gap-2">
              {HELP_TOPICS.map(topic => (
                <li key={topic.id}>
                  {/* A plain fragment link, not next/link: the browser scrolls
                      the shell's own scroll container to the section. */}
                  <a href={`#${topic.id}`} className="bs-chip no-underline">
                    {topic.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* -- The answers ----------------------------------------------- */}
          {HELP_TOPICS.map(topic => (
            <section key={topic.id} id={topic.id} className="mt-[30px] scroll-mt-5">
              <h2 className="bs-h2 mb-3 text-ink">{topic.title}</h2>
              <div className="bs-card !px-[22px] !py-0 max-sm:!px-4">
                <dl className="bs-rows">
                  {topic.faqs.map((faq) => (
                    <div key={faq.q} id={faqAnchor(topic.id, faq.q)} className="scroll-mt-5 py-4">
                      <dt className="font-bold text-ink">{faq.q}</dt>
                      <dd className="bs-body mt-[5px]">{faq.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          ))}

          {/* Verder lezen - records, so rows rather than a grid of cards. */}
          <section className="mt-[30px]">
            <h2 className="bs-h2 mb-3 text-ink">{tr("app.help.page.meer-lezen")}</h2>
            <ul className="bs-card bs-rows !px-[22px] !py-1 max-sm:!px-4">
              {MORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    // A prefetch is a render of a page most readers of the
                    // FAQ never open.
                    prefetch={false}
                    className="flex items-center gap-[14px] py-[13px] no-underline"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-ink">{link.label}</span>
                      <span className="bs-meta block">{link.description}</span>
                    </span>
                    {/* Identifies the row as a link onward. */}
                    <ChevronRight size={18} className="shrink-0 text-ink-faint" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <FamilyStrip className="mt-[30px]" />
        </div>
      </AppShell>
    </SessionProvider>
  );
}
