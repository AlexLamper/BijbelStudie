import { INTL_LOCALE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "lucide-react";
import { BrandIcon } from "../../components/ui/BrandIcon";
import { generatePageMetadata } from "../../lib/pageMetadata";
import { APP_STORE_URL, PLAY_STORE_URL } from "../../lib/appStore";
import {
  getStoreReviewSummary,
  getPublicStoreReviews,
} from "../../lib/storeReviews";
import { getPublicTestimonials } from "../../lib/testimonials";

/**
 * /beoordelingen - the review wall: two rows that scroll by themselves and stop
 * under the pointer, on exactly one screen.
 *
 * 1. The average and the count are the true ones, over every imported store
 *    review including the low ones (`getStoreReviewSummary()`). Apple's
 *    marketing guidelines require a displayed App Store rating to be accurate.
 *    The cards are a selection, and the page says so when lower ones exist.
 * 2. Nothing is invented. No summary means no number. Empty places in a row say
 *    that they are empty; they never carry a stock reviewer.
 * 3. A web testimonial is labelled "via de website" and never counts towards
 *    the store figure.
 * 4. ISR, not a query per visitor.
 *
 * Deliberately no Review/AggregateRating JSON-LD: Google shows no self-serving
 * review rich results for an organisation's own product.
 */
export const metadata: Metadata = generatePageMetadata("reviews");

// Both lines are needed: `revalidate` alone does not keep the page static,
// because the root layout reads cookies (see app/page.tsx).
export const dynamic = "force-static";
export const revalidate = 3600;

/** Cards are a selection; the number above them is not. */
const MIN_CARD_RATING = 4;
const MAX_CARDS = 30;
const MAX_TESTIMONIALS = 12;

/** Cards in one half of a row: enough to be wider than a very wide monitor. */
const SLOTS = 10;

type Card = { id: string; rating: number; title: string; body: string; meta: string };

function nl(n: number): string {
  return n.toLocaleString(INTL_LOCALE);
}

function reviewDate(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(INTL_LOCALE, { day: "numeric", month: "long", year: "numeric" });
}

/** Five stars filled to the exact fraction, so 4.4 never reads as 5. */
function Stars({ value, size, animate }: { value: number; size: number; animate?: boolean }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className={`flex-none ${animate ? "rv-pop" : ""}`}
      style={{ width: size, height: size, animationDelay: animate ? `${300 + i * 100}ms` : undefined }}
      fill="currentColor"
      stroke="currentColor"
    />
  ));

  return (
    <span className="relative inline-flex flex-none" role="img" aria-label={tr("app.beoordelingen.page.van-5-sterren", { value: nl(value) })}>
      <span className="flex gap-0.5 text-bar-empty">{stars}</span>
      <span
        className="absolute inset-y-0 left-0 flex gap-0.5 overflow-hidden"
        style={{ width: `${Math.max(0, Math.min(100, (value / 5) * 100))}%`, color: "#E0A526" }}
      >
        {stars}
      </span>
    </span>
  );
}

/**
 * One half of a row. With only a few reviews they alternate with open places and
 * repeat until the row is full; `null` is an open place.
 */
function fillRow(cards: Card[], startOpen: boolean): (Card | null)[] {
  let unit: (Card | null)[] =
    cards.length < 5 ? cards.flatMap((card) => [card, null]) : [...cards, null];
  if (unit.length === 0) unit = [null];
  if (startOpen) unit = [...unit.slice(1), unit[0]];
  const length = Math.ceil(SLOTS / unit.length) * unit.length;
  return Array.from({ length }, (_, i) => unit[i % unit.length]);
}

const CARD_SIZE =
  "mr-5 flex h-[clamp(124px,19svh,196px)] w-[clamp(264px,26vw,340px)] flex-none flex-col rounded-[20px] px-5 py-[clamp(12px,2svh,22px)]";

function ReviewCard({ card, repeat }: { card: Card | null; repeat: boolean }) {
  // A repeat is there to fill the loop: hidden from screen readers, and gone
  // altogether when the reader asked for no motion.
  const hidden = repeat ? "motion-reduce:hidden" : "";

  if (!card) {
    return (
      <div
        aria-hidden
        className={`${CARD_SIZE} ${hidden} items-center justify-center gap-2 border-[1.5px] border-dashed border-line-strong text-center`}
      >
        <span className="flex gap-1 text-bar-empty">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="h-[18px] w-[18px]" fill="currentColor" stroke="currentColor" />
          ))}
        </span>
        <span className="text-[15px] font-bold text-ink-muted">{tr("app.beoordelingen.page.hier-kan-jouw-beoordeling-staan")}</span>
      </div>
    );
  }

  return (
    <article
      tabIndex={repeat ? -1 : 0}
      aria-hidden={repeat || undefined}
      className={`${CARD_SIZE} ${hidden} border-[1.5px] border-line bg-surface text-left shadow-[0_5px_0_var(--line)] transition-[transform,border-color] duration-200 hover:-translate-y-1.5 hover:border-[#0D9488]`}
    >
      <Stars value={card.rating} size={17} />
      {card.title && (
        <h2 className="mt-1.5 truncate text-[clamp(15px,2.2svh,18px)] font-bold text-ink">{card.title}</h2>
      )}
      {card.body && (
        <p className="mt-1 line-clamp-2 break-words text-[clamp(13px,1.9svh,15px)] leading-[1.55] text-ink-body [@media(min-height:860px)]:line-clamp-3">
          {card.body}
        </p>
      )}
      <p className="mt-auto truncate pt-1 text-[12.5px] text-ink-faint">{card.meta}</p>
    </article>
  );
}

function Row({ cards, reverse }: { cards: (Card | null)[]; reverse?: boolean }) {
  const seen = new Set<string>();
  const first = cards.map((card) => {
    const repeat = card === null || seen.has(card.id);
    if (card) seen.add(card.id);
    return repeat;
  });

  return (
    <div className="rv-row">
      <div
        className={`rv-track ${reverse ? "rv-reverse" : ""}`}
        style={{ animationDuration: `${cards.length * (reverse ? 14 : 12)}s` }}
      >
        {cards.map((card, i) => (
          <ReviewCard key={i} card={card} repeat={first[i]} />
        ))}
        {/* The second half makes the loop seamless. */}
        <div className="flex motion-reduce:hidden" aria-hidden inert>
          {cards.map((card, i) => (
            <ReviewCard key={i} card={card} repeat />
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function ReviewsPage() {
  // All three loaders return null / [] on a database failure of their own
  // accord, so an unreachable database degrades to empty rows, not a 500.
  const [summary, reviews, testimonials] = await Promise.all([
    getStoreReviewSummary(),
    getPublicStoreReviews({ minRating: MIN_CARD_RATING, limit: MAX_CARDS }),
    getPublicTestimonials({ limit: MAX_TESTIMONIALS }),
  ]);

  const cards: Card[] = [
    ...reviews.map((r) => ({
      id: r.id,
      rating: r.rating,
      title: r.title.trim(),
      body: r.body.trim(),
      meta: [r.author.trim() || tr("app.beoordelingen.page.anoniem"), reviewDate(r.submittedAt)].filter(Boolean).join(" · "),
    })),
    // No "Anoniem" here: an empty name means the reader was not asked to be named.
    ...testimonials.map((t) => ({
      id: `web-${t.id}`,
      rating: t.rating,
      title: "",
      body: t.quote,
      meta: [t.name, tr("app.beoordelingen.page.via-de-website")].filter(Boolean).join(" · "),
    })),
  ];
  const top = fillRow(cards.filter((_, i) => i % 2 === 0), false);
  const bottom = fillRow(cards.filter((_, i) => i % 2 === 1), true);

  const hasLower = summary !== null && [1, 2, 3].some((s) => (summary.perStar[s as 1 | 2 | 3] ?? 0) > 0);

  return (
    // Fixed to the screen: exactly the height the visitor can see, also on a
    // phone with a moving address bar. Only a very low window scrolls.
    <div className="fixed inset-0 overflow-y-auto overflow-x-hidden bg-[#F3F4F6] dark:bg-background">
      <div className="flex h-full min-h-[540px] flex-col">
        <header className="flex h-16 flex-none items-center justify-between gap-3 border-b border-line bg-surface px-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-ink no-underline">
            <BrandIcon size={28} className="flex-none" priority />
            <span>{rich(tr("app.beoordelingen.page.bijbel"), { span: <span style={{ color: "var(--logo-green)" }}>{tr("app.beoordelingen.page.studie")}</span> })}
            </span>
          </Link>
          <Link href="/inloggen" className="btn-3d rounded-xl px-4 py-2.5 text-sm font-bold no-underline">{tr("app.beoordelingen.page.gratis-beginnen")}</Link>
        </header>

        <main className="relative flex min-h-0 flex-1 flex-col justify-evenly">
          <svg
            aria-hidden
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] w-full dark:opacity-50"
          >
            <path d="M0 110 C180 40 320 150 520 105 C740 55 900 140 1200 60 V220 H0 Z" fill="#66B36B" fillOpacity="0.10" />
            <path d="M0 170 C220 110 420 200 660 160 C880 125 1040 190 1200 140 V220 H0 Z" fill="#66B36B" fillOpacity="0.16" />
          </svg>

          <div className="rv-rise relative px-4 text-center">
            <p className="text-[12px] font-bold tracking-[.12em] text-[#0F766E] dark:text-teal-400 [@media(max-height:700px)]:hidden">{tr("app.beoordelingen.page.beoordelingen")}</p>
            <h1 className="mt-[1svh] text-[length:clamp(26px,min(5.4svh,7.4vw),46px)] font-extrabold leading-[1.1] tracking-[-1px] text-ink">{rich(tr("app.beoordelingen.page.wat-lezers"), { span: <span className="text-[#0d7a66] dark:text-teal-300">{tr("app.beoordelingen.page.ervan-vinden")}</span> })}
            </h1>
            <p className="mt-[1.2svh] text-[clamp(14px,2svh,17px)] text-ink-muted [@media(max-height:760px)]:hidden">
              {testimonials.length > 0
                ? tr("app.beoordelingen.page.uit-de-appstores-en-van-lezers")
                : tr("app.beoordelingen.page.uit-de-app-store-en-google")}
            </p>
            {summary !== null && (
              <div className="mt-[2svh] inline-flex items-center gap-4 rounded-[20px] border border-line bg-surface px-6 py-[clamp(8px,1.6svh,16px)] shadow-[0_5px_0_var(--line)]">
                <span className="text-[length:clamp(30px,5.4svh,48px)] font-extrabold leading-none tracking-[-2px] text-ink">
                  {summary.average.toLocaleString(INTL_LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                </span>
                <span className="flex flex-col items-start gap-1">
                  <Stars value={summary.average} size={21} animate />
                  <span className="text-[13.5px] text-ink-muted">
                    {nl(summary.count)} {summary.count === 1 ? tr("app.beoordelingen.page.beoordeling") : tr("app.beoordelingen.page.beoordelingen-2")}
                  </span>
                </span>
              </div>
            )}
            {hasLower && (
              <p className="mt-[1.2svh] text-[12px] text-ink-faint">{rich(tr("app.beoordelingen.page.de-kaarten-tonen-sterren-en-hoger"), { mIN_CARD_RATING: MIN_CARD_RATING })}</p>
            )}
          </div>

          <section aria-label={tr("app.beoordelingen.page.beoordelingen-3")} className="rv-rise relative" style={{ animationDelay: "250ms" }}>
            <Row cards={top} />
            <Row cards={bottom} reverse />
          </section>

          <div className="relative px-4 text-center">
            <p className="text-[clamp(18px,3svh,26px)] font-extrabold tracking-[-0.5px] text-ink [@media(max-height:760px)]:hidden">{tr("app.beoordelingen.page.gebruik-je-de-app-al")}</p>
            <p className="mb-[2svh] mt-1 text-[14px] text-ink-muted [@media(max-height:760px)]:hidden">{tr("app.beoordelingen.page.laat-weten-wat-je-ervan-vindt")}</p>
            <div className="flex justify-center gap-3">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d rounded-[14px] px-5 py-3 text-sm font-bold no-underline sm:px-6 sm:text-base"
              >
                {rich(tr("app.beoordelingen.page.app-store"), { span: <span className="hidden sm:inline">{tr("app.beoordelingen.page.beoordeel-in-de")}</span> })}</a>
              {PLAY_STORE_URL !== null && (
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-line rounded-[14px] px-5 py-3 text-sm font-bold no-underline sm:px-6 sm:text-base"
                >
                  {rich(tr("app.beoordelingen.page.google-play"), { span: <span className="hidden sm:inline">{tr("app.beoordelingen.page.beoordeel-in")}</span> })}</a>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
