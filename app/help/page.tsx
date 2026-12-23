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

const PAGE_TITLE = "Help en veelgestelde vragen";

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Help", path: "/help" },
];

/**
 * Onward from the answers: the product, the reading material around it, and
 * the pages behind the account questions above ("Hoe verwijder ik mijn
 * account?" is answered here, the full procedure lives on its own page).
 */
const MORE_LINKS = [
  { href: "/studies", label: "Begeleide studies", description: "Kant-en-klare studies om mee te beginnen." },
  { href: "/bijbelboeken", label: "De 66 bijbelboeken", description: "Schrijver, tijd, thema en hoofdlijn per boek." },
  { href: "/bijbelstudie", label: "Bijbelstudie: de complete gids", description: "Methoden, hulpmiddelen en hoe je vandaag begint." },
  { href: "/bijbelstudie/gratis", label: "Gratis bijbelstudie", description: "Alles wat gratis is, op BijbelStudie en daarbuiten." },
  { href: "/abonnement", label: "Prijzen", description: "Wat gratis blijft en wat Pro toevoegt." },
  { href: "/account-verwijderen", label: "Account verwijderen", description: "Wat er wordt verwijderd, en wat we hoe lang bewaren." },
  { href: "/contact", label: "Contact", description: "Staat je vraag er niet bij? Laat het weten." },
];

export default function HelpPage() {
  const url = absoluteUrl("/help");

  const pageGraph = graph(
    webPageNode({
      path: "/help",
      name: PAGE_TITLE,
      description:
        "Antwoorden op de meestgestelde vragen over BijbelStudie: accounts, vertalingen, begeleide studies, de AI-assistent, Pro en privacy.",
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
          <nav aria-label="Kruimelpad">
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
              <p className="bs-eyebrow">Helpcentrum</p>
              <p className="bs-body mt-[5px] !text-[16px]">
                Antwoord op {ALL_HELP_FAQS.length} vragen over accounts, vertalingen, begeleide
                studies, de AI-assistent, Pro en privacy. Staat je vraag er niet bij? Neem gerust{" "}
                <Link href="/contact" className="bs-link !text-[length:inherit]">
                  contact
                </Link>{" "}
                op.
              </p>
            </div>
            <PathArt name="lamp" size={96} />
          </div>

          {/* -- Topics: the way into the answers -------------------------- */}
          <nav aria-label="Onderwerpen" className="bs-card mt-[18px]">
            <h2 className="bs-h3 mb-[10px] text-ink">Onderwerpen</h2>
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
            <h2 className="bs-h2 mb-3 text-ink">Meer lezen</h2>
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
