import { bookLabel } from "../../lib/i18n/books";
import { tr, rich } from "../../lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "../../lib/pageMetadata";
import {
  BIBLE_BOOKS,
  getBooksByTestament,
  GENRE_ORDER,
  type BibleBook,
  type BookGenre,
} from "../../lib/content/bibleBooks";
import {
  CONTENT_H2,
  CONTENT_PAGE,
  ContentHeader,
  ContentShell,
  RelatedLinks,
} from "../../components/content/ContentShell";
import { Card } from "../../components/kit/primitives";
import { JsonLd } from "../../components/seo/JsonLd";
import { chapterPageCount, genreLabel } from "../../lib/chapterPages";
import { absoluteUrl } from "../../lib/seo/constants";
import {
  graph,
  webPageNode,
  breadcrumbNode,
  itemListNode,
  faqNode,
} from "../../lib/seo/structuredData";

export const metadata: Metadata = generatePageMetadata("bibleBooks");
export const dynamic = "force-static";

/* Teal type is text-teal-dark (#0F766E): #0D9488 is 3.7:1 on white - fine as a
   fill, short of AA as type. On dark it lifts to teal-400. */

const CRUMBS = [
  { name: tr("app.bijbelboeken.page.home"), path: "/" },
  { name: tr("app.bijbelboeken.page.bijbelboeken"), path: "/bijbelboeken" },
];

const TITLE = tr("app.bijbelboeken.page.hoeveel-bijbelboeken-zijn-er-alle-66");

const DESCRIPTION =
  tr("app.bijbelboeken.page.de-bijbel-heeft-66-boeken-39");

/*
 * The questions below are the ones Search Console shows people typing before
 * they see this page (28 Dec 2026: "hoeveel bijbelboeken zijn er", "hoeveel
 * hoofdstukken heeft de bijbel", "zeventiende bijbelboek", "bijbelboeken op
 * volgorde", ...). Every answer opens with the answer itself, so it can be
 * read - and quoted by a search engine - on its own. The counts come from the
 * Statenvertaling text this site serves.
 */
const FAQS = [
  {
    q: tr("app.bijbelboeken.page.hoeveel-boeken-heeft-de-bijbel"),
    a: tr("app.bijbelboeken.page.de-protestantse-bijbel-heeft-66-boeken"),
  },
  {
    q: tr("app.bijbelboeken.page.hoeveel-hoofdstukken-en-verzen-heeft-de"),
    a: tr("app.bijbelboeken.page.de-bijbel-heeft-1-189-hoofdstukken"),
  },
  {
    q: tr("app.bijbelboeken.page.wat-is-het-langste-en-het"),
    a: tr("app.bijbelboeken.page.psalmen-is-het-langste-bijbelboek-met"),
  },
  {
    q: tr("app.bijbelboeken.page.wat-is-het-eerste-en-het"),
    a: tr("app.bijbelboeken.page.genesis-is-het-eerste-boek-van"),
  },
  {
    q: tr("app.bijbelboeken.page.wat-is-het-zeventiende-bijbelboek"),
    a: tr("app.bijbelboeken.page.esther-is-het-zeventiende-boek-van"),
  },
  {
    q: tr("app.bijbelboeken.page.welke-vijf-boeken-zijn-de-boeken"),
    a: tr("app.bijbelboeken.page.genesis-exodus-leviticus-numeri-en-deuteronomium"),
  },
  {
    q: tr("app.bijbelboeken.page.wat-zijn-de-vier-evangelien"),
    a: tr("app.bijbelboeken.page.mattheus-markus-lukas-en-johannes-het"),
  },
  {
    q: tr("app.bijbelboeken.page.welke-bijbelboeken-zijn-door-de-kerk"),
    a: tr("app.bijbelboeken.page.protestantse-kerken-erkennen-de-66-boeken"),
  },
  {
    q: tr("app.bijbelboeken.page.wie-heeft-de-bijbel-geschreven-en"),
    a: tr("app.bijbelboeken.page.de-bijbel-is-over-ruim-duizend"),
  },
  {
    q: tr("app.bijbelboeken.page.hoeveel-bladzijden-heeft-de-bijbel"),
    a: tr("app.bijbelboeken.page.dat-verschilt-per-uitgave-de-meeste"),
  },
  {
    q: tr("app.bijbelboeken.page.in-welke-volgorde-lees-je-de"),
    a: tr("app.bijbelboeken.page.niet-per-se-in-de-gedrukte"),
  },
];

export default function BijbelboekenPage() {
  const url = absoluteUrl("/bijbelboeken");
  const ot = getBooksByTestament("oude-testament");
  const nt = getBooksByTestament("nieuwe-testament");

  const pageGraph = graph(
    webPageNode({
      path: "/bijbelboeken",
      name: TITLE,
      description: DESCRIPTION,
      type: "CollectionPage",
      breadcrumbId: `${url}#breadcrumb`,
    }),
    breadcrumbNode(CRUMBS, url),
    itemListNode({
      pageUrl: url,
      name: tr("app.bijbelboeken.page.de-66-boeken-van-de-bijbel"),
      items: BIBLE_BOOKS.map(book => ({
        name: bookLabel(book.name),
        path: `/bijbelboeken/${book.slug}`,
        description: book.theme,
      })),
    }),
    faqNode(FAQS, url)
  );

  return (
    <ContentShell crumbs={CRUMBS}>
      <JsonLd data={pageGraph} />
      <div className={CONTENT_PAGE}>
        {/* The stat tiles sit beside the title from lg up, under it below. */}
        <ContentHeader
          eyebrow={tr("app.bijbelboeken.page.naslag")}
          title={TITLE}
          lede={
            <>{tr("app.bijbelboeken.page.de-bijbel-heeft-66-boeken-39-2")}</>
          }
          aside={
            <div className="grid grid-cols-3 gap-2 sm:gap-[13px]">
              <Stat label={tr("app.bijbelboeken.page.boeken")} value="66" />
              <Stat label={tr("app.bijbelboeken.page.oude-testament")} value={String(ot.length)} />
              <Stat label={tr("app.bijbelboeken.page.nieuwe-testament")} value={String(nt.length)} />
            </div>
          }
        />

        <section id="op-volgorde" className="mt-8 scroll-mt-24 lg:mt-10">
          <h2 className={`${CONTENT_H2} mb-4`}>{tr("app.bijbelboeken.page.de-bijbelboeken-op-volgorde")}</h2>
          <div className="grid gap-3 lg:grid-cols-2">
            <OrderedBooks title={tr("app.bijbelboeken.page.oude-testament-boek-1-tot-en")} books={ot} />
            <OrderedBooks title={tr("app.bijbelboeken.page.nieuwe-testament-boek-40-tot-en")} books={nt} />
          </div>
        </section>

        <TestamentSection
          title={tr("app.bijbelboeken.page.het-oude-testament")}
          description={tr("app.bijbelboeken.page.negenendertig-boeken-geschreven-over-ruim-duizen")}
          books={ot}
        />

        <TestamentSection
          title={tr("app.bijbelboeken.page.het-nieuwe-testament")}
          description={tr("app.bijbelboeken.page.zevenentwintig-boeken-uit-de-eerste-eeuw")}
          books={nt}
        />

        <section id="veelgestelde-vragen" className="mt-10 scroll-mt-24 lg:mt-12">
          <h2 className={`${CONTENT_H2} mb-4`}>{tr("app.bijbelboeken.page.veelgestelde-vragen-over-de-bijbelboeken")}</h2>
          <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
            {FAQS.map(faq => (
              <div key={faq.q} className="rounded-card border border-line bg-surface p-5">
                <h3 className="text-[14.5px] font-bold text-ink">
                  {faq.q}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.7] text-ink-body">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <RelatedLinks
          links={[
            {
              href: "/bijbelstudie",
              label: tr("app.bijbelboeken.page.bijbelstudie-de-complete-gids"),
              description: tr("app.bijbelboeken.page.wat-bijbelstudie-is-en-hoe-je"),
            },
            {
              href: "/bijbelstudie/methoden",
              label: tr("app.bijbelboeken.page.bijbelstudie-methoden"),
              description: tr("app.bijbelboeken.page.zes-methoden-waaronder-de-boekstudie"),
            },
            {
              href: "/studies",
              label: tr("app.bijbelboeken.page.begeleide-studies"),
              description: tr("app.bijbelboeken.page.uitgewerkte-studies-over-personen-en-bijbelboeke"),
            },
            {
              href: "/bijbelstudie/beginnen",
              label: tr("app.bijbelboeken.page.bijbelstudie-voor-beginners"),
              description: tr("app.bijbelboeken.page.een-stappenplan-van-dertig-dagen"),
            },
          ]}
        />
      </div>
    </ContentShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card className="px-3 py-3 text-center sm:px-[17px] sm:py-[15px]">
      <div className="text-[22px] font-bold tracking-[-0.5px] tabular-nums text-teal-dark dark:text-teal-400 sm:text-[25px]">
        {value}
      </div>
      <div className="mt-[2px] text-[11px] leading-tight text-ink-muted sm:text-[12px]">
        {label}
      </div>
    </Card>
  );
}

/**
 * One testament as a plain numbered list, in the order the books are printed.
 * The tiles below group by genre, which breaks that order (Daniël), and people
 * search for exactly this list. `start` keeps the numbering 1-66.
 */
function OrderedBooks({ title, books }: { title: string; books: BibleBook[] }) {
  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <h3 className="mb-3 text-[14.5px] font-bold text-ink">{title}</h3>
      <ol
        start={books[0].position}
        className="list-decimal columns-2 gap-x-6 pl-7 text-[13.5px] leading-[1.95] text-ink-body marker:tabular-nums marker:text-ink-faint sm:columns-3"
      >
        {books.map(book => (
          <li key={book.slug} className="break-inside-avoid">
            <Link
              href={`/bijbelboeken/${book.slug}`}
              className="text-ink-body no-underline hover:text-teal-dark hover:underline dark:hover:text-teal-400"
            >
              {bookLabel(book.name)}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function TestamentSection({
  title,
  description,
  books,
}: {
  title: string;
  description: string;
  books: BibleBook[];
}) {
  const genres = GENRE_ORDER.filter(g => books.some(b => b.genre === g));

  return (
    <section className="mt-8 lg:mt-10">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className={CONTENT_H2}>{title}</h2>
        <span className="text-[12.5px] text-ink-faint tabular-nums">{rich(tr("app.bijbelboeken.page.boeken-2"), { books: books.length })}</span>
      </div>
      <p className="mb-5 mt-1.5 max-w-[48rem] text-[13.5px] leading-[1.7] text-ink-muted">
        {description}
      </p>

      <div className="space-y-6">
        {genres.map(genre => (
          <GenreGroup
            key={genre}
            genre={genre}
            books={books.filter(b => b.genre === genre)}
          />
        ))}
      </div>
    </section>
  );
}

/**
 * One genre as a grid of book tiles that adds a column each time another
 * ~15 rem fits: two on a phone held sideways, three at lg, five at 2xl, seven
 * on a 1920 px screen. Tiles in a row share its height.
 */
function GenreGroup({ genre, books }: { genre: BookGenre; books: BibleBook[] }) {
  return (
    <div>
      <h3 className="mb-2.5 text-[10.5px] font-semibold uppercase tracking-[1.1px] text-ink-faint">
        {genreLabel(genre)}
        <span className="ml-2 font-medium normal-case tracking-normal">
          ({books.length})
        </span>
      </h3>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-2.5">
        {books.map(book => (
          <li key={book.slug}>
            <Link
              href={`/bijbelboeken/${book.slug}`}
              className="group flex h-full items-start gap-3 rounded-card border border-line bg-surface px-4 py-3.5 no-underline transition-colors hover:border-line-strong"
            >
              <span
                className="flex h-7 w-7 flex-none items-center justify-center rounded-[8px] bg-teal-faint text-[11px] font-bold tabular-nums text-teal-dark dark:text-teal-400"
                aria-hidden
              >
                {book.position}
              </span>
              <span className="min-w-0">
                <span className="block text-[14.5px] font-semibold text-ink group-hover:text-teal-dark dark:group-hover:text-teal-400">
                  {bookLabel(book.name)}
                </span>
                <span className="mt-0.5 block text-[12px] leading-[1.5] text-ink-muted">
                  {chapterPageCount(book)} {chapterPageCount(book) === 1 ? tr("app.bijbelboeken.page.hoofdstuk") : tr("app.bijbelboeken.page.hoofdstukken")} · {book.theme}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
