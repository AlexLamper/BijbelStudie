import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check, Menu, X, ChevronDown } from "lucide-react"
import { Footer } from "./footer"
import { BrandIcon } from "../ui/BrandIcon"
import { FAQItem } from "./FAQItem"
import { ScrollEffects } from "./ScrollEffects"
import { HOME_FAQS } from "../../lib/content/homeFaq"
import { APP_STORE_URL, PLAY_STORE_URL } from "../../lib/appStore"
import StudyFlowDemo, { type DemoLesson } from "./StudyFlowDemo"
import { LP_THEME_VARS } from "./studyLandingShared"
import { PLANS, euro } from "../../lib/pricing"
import { PromoBanner } from "./PromoBanner"
import HeroDemo from "./heroDemo/HeroDemo"
import { ReviewsRow, type ReviewsData } from "./ReviewsRow"
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../../lib/entitlements"

/* ─── Design tokens ──────────────────────────────────────────── */
/* The neutrals are CSS variables so the page follows dark mode: the global
   tokens where one exists, otherwise the `--lp-*` set from LP_THEME_VARS on the
   root element. Light values are unchanged (noted beside each). */
const T = {
  sidebar:  "#1F2937",
  teal:     "#0D9488",
  tealDark: "#0F766E",
  tealLight:"var(--lp-teal-light)",   // #CCFBF1
  tealText: "var(--lp-teal-text)",    // #0F766E
  // For type on the teal-tinted pills: #0F766E only reaches 4.43:1 there.
  tealDeep: "var(--lp-teal-deep)",    // #115E59
  bg:       "#F3F4F6",
  // Section and page ground (#FFFFFF); cards sit on `card`, which in dark mode
  // is one step lighter than the page.
  page:     "var(--lp-page)",
  card:     "var(--surface)",         // #FFFFFF
  border:   "var(--line)",            // #E5E7EB
  text:     "var(--ink)",             // #111827
  // Passes 4.5:1 on white *and* on the #F3F4F6 section background; #6B7280
  // reached only 4.39:1 on the latter.
  muted:    "var(--lp-muted)",        // #4B5563
  light:    "var(--surface-sunken)",  // #F9FAFB
}

/**
 * Elevation, in exactly two steps. Cards get theirs from `.lp-card` in
 * globals.css because they need a hover state; these two are for surfaces that
 * only ever rest. The page previously invented a new rgba per component, which
 * is why the feature cards, the pricing table and the product shots all looked
 * like they had been designed by different people.
 */
const SHADOW = {
  card:   "0 1px 2px rgba(15,23,42,0.04)",
  raised: "0 28px 56px -28px rgba(15,23,42,0.30), 0 10px 22px -14px rgba(15,23,42,0.12)",
}

/**
 * Fluid type. The page used to step from `text-4xl` to `text-5xl` at the `lg`
 * breakpoint and then never change again, so a 1024px laptop and a 2560px
 * monitor were both served a 48px headline while the column around it grew by
 * 400px. clamp() interpolates continuously, which is most of what made the
 * hero feel wrong on laptop-sized screens.
 */
const TYPE = {
  h1:   "clamp(2rem, 1.25rem + 1.5vw, 2.75rem)",
  h2:   "clamp(1.75rem, 1.15rem + 1.5vw, 2.5rem)",
  h3:   "clamp(1.375rem, 1.1rem + 0.85vw, 1.875rem)",
  lead: "clamp(1rem, 0.95rem + 0.2vw, 1.125rem)",
}

/**
 * One container and one vertical rhythm for every section. The page previously
 * mixed max-w-6xl, max-w-5xl, max-w-4xl and max-w-3xl with two different
 * horizontal paddings, so no two section edges lined up down the page. Narrow
 * reading measures still exist - they are nested inside this shell rather than
 * used instead of it, so the outer margin never moves.
 */
const SHELL = "mx-auto w-full max-w-6xl xl:max-w-[76rem] px-5 sm:px-6 lg:px-8"
const SECTION_Y = "py-[clamp(3.5rem,6vw,6.5rem)]"

/**
 * A hairline on top of every section. With it, the tinted and white sections
 * can alternate freely - two neighbours of the same colour still read as two
 * sections instead of merging into one long block.
 */
const EDGE = { borderTop: `1px solid ${T.border}` }

/**
 * A link inside running copy: the teal text colour, underlined. No prefetch -
 * next/link prefetches every link that scrolls into view, and each of these is
 * a page most visitors never open; prefetching it would still cost a render.
 */
function InlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="font-semibold underline underline-offset-2"
      style={{ color: T.tealText }}
    >
      {children}
    </Link>
  )
}

/* ─── Reusable animation primitives ─────────────────────────── */
/**
 * The scroll-reveal wrapper. It is a plain server-rendered div: the class means
 * nothing at all until ScrollEffects picks it up in the browser, which is what
 * keeps the served HTML fully visible for crawlers and for anyone whose bundle
 * never arrives.
 *
 * It always wraps a block. Never the hero copy, which LCP is measured against,
 * and never an element that also wants a hover transform - the reveal's
 * `transform: none` is the more specific rule and would silently win.
 */
function FadeUp({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return <div className={className ? `reveal ${className}` : "reveal"}>{children}</div>
}

/**
 * One reveal for the whole header rather than one per line. Three stacked
 * reveals meant the eyebrow, the heading and the subtitle each crossed the
 * observer threshold at a slightly different moment and arrived as three
 * separate movements, which reads as jitter rather than as an entrance.
 */
function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string
  title: React.ReactNode
  subtitle?: string
}) {
  return (
    <FadeUp className="mx-auto mb-[clamp(2.5rem,4vw,4rem)] max-w-2xl text-center">
      <p
        className="text-[0.6875rem] font-bold uppercase"
        style={{ color: T.tealText, letterSpacing: "0.16em" }}
      >
        {label}
      </p>
      <h2
        className="mt-3 font-extrabold text-balance"
        style={{ color: T.text, fontSize: TYPE.h2, lineHeight: 1.15, letterSpacing: "-0.02em" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-pretty"
          style={{ color: T.muted, fontSize: TYPE.lead, lineHeight: 1.65 }}
        >
          {subtitle}
        </p>
      )}
    </FadeUp>
  )
}

/* ─── Bible Study Illustration - looks like an actual app screenshot ─── */

/* ─── Navbar ─────────────────────────────────────────────────── */
function Navbar() {
  return (
    <header
      /* `.nav-shadow` owns the bottom border as well as the shadow: both are
         transparent while the page sits at the top and appear together once
         ScrollEffects sees content pass underneath. A permanent hairline under
         a header that is flush with a white hero just draws a line for no
         reason. */
      className="nav-shadow sticky top-0 z-50 bg-white/[0.88] dark:bg-neutral-900/[0.88] [.dark.is-stuck_&]:border-b-line"
      style={{
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div className={`${SHELL} h-16 flex items-center justify-between gap-3 md:grid md:grid-cols-3`}>
        {/* Logo - links uitgelijnd */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0 md:justify-self-start">
          <BrandIcon src="/images/icon-192.png" size={26} className="rounded-md" priority />
          <span className="font-bold text-base tracking-tight" style={{ color: T.text }}>
            Bijbel<span style={{ color: "var(--logo-green)" }}>Studie</span>
          </span>
        </Link>

        {/* Navigatie - exact gecentreerd. Alleen het product zelf: de
            content-hubs (/bijbelstudie, /bijbelboeken) blijven online en in de
            sitemap, maar horen niet in de hoofdnavigatie van de app. */}
        <nav className="hidden md:flex items-center justify-center gap-1">
          {[
            { href: "#in-actie",      label: "Studie" },
            { href: "#prijzen",       label: "Prijzen" },
            { href: "#faq",           label: "FAQ" },
          ].map(({ href, label }) => (
            <Link key={href} href={href}
              className="rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-line-soft"
              style={{ color: T.muted }}>
              {label}
            </Link>
          ))}
        </nav>

        {/* Knoppen - rechts uitgelijnd */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0 md:justify-self-end">
          <Link href="/inloggen"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-line-soft sm:block"
            style={{ color: T.muted }}>
            Inloggen
          </Link>
          <Link href="/inloggen"
            className="btn-3d inline-flex items-center gap-1.5 text-sm font-bold px-4 py-2.5 rounded-xl whitespace-nowrap max-[380px]:px-3">
            Gratis beginnen
            <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 max-[380px]:hidden" />
          </Link>
          {/* Phone menu. A native <details> so the header stays a server
              component; hidden from md up, where the centred nav shows. */}
          <details id="landing-mobile-menu" className="group md:hidden">
            <summary
              aria-label="Menu"
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg transition-colors hover:bg-line-soft [&::-webkit-details-marker]:hidden"
              style={{ color: T.text }}
            >
              <Menu className="h-5 w-5 group-open:hidden" />
              <X className="hidden h-5 w-5 group-open:block" />
            </summary>
            <nav
              className="absolute inset-x-0 top-16 border-b px-4 py-2 shadow-lg"
              style={{ borderColor: T.border, backgroundColor: T.page }}
            >
              {[
                { href: "#in-actie",   label: "Studie" },
                { href: "#prijzen",    label: "Prijzen" },
                { href: "#faq",        label: "FAQ" },
                { href: "/inloggen",   label: "Inloggen" },
              ].map(({ href, label }) => (
                <Link key={href} href={href}
                  className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors hover:bg-line-soft"
                  style={{ color: T.text }}>
                  {label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}

/* ─── Hero ───────────────────────────────────────────────────── */
/**
 * `reviews` is the real, imported App Store summary, handed down from
 * app/page.tsx - this file stays a non-async component, so it never touches
 * the database itself. Undefined until the first import, and ReviewsRow then
 * renders nothing rather than a placeholder number or a stock face.
 */
function Hero({ reviews }: { reviews?: ReviewsData }) {
  return (
    <section
      className="relative overflow-x-clip"
      style={{ backgroundColor: "var(--lp-hero-bg)" }}
    >
      {/* The app's calm hills. Decoration only. */}
      <svg aria-hidden viewBox="0 0 1200 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] w-full lg:h-[240px] dark:opacity-50">
        <path d="M0 110 C180 40 320 150 520 105 C740 55 900 140 1200 60 V220 H0 Z" fill="#66B36B" fillOpacity="0.10" />
        <path d="M0 170 C220 110 420 200 660 160 C880 125 1040 190 1200 140 V220 H0 Z" fill="#66B36B" fillOpacity="0.16" />
      </svg>

      {/* The paddings, the gap and the two column widths are sized together
          so both columns fit beside a scrollbar at 1024, 1152, 1280 and 1440px
          - change one and re-add the row. */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-[18px] px-5 py-7 sm:px-6 lg:min-h-[calc(100vh-112px)] lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-0 lg:pl-8 lg:pr-6 xl:gap-12 xl:pl-16 min-[1440px]:gap-12 min-[1440px]:pl-[96px] min-[1440px]:pr-12">
        {/* Left column: 400px from 1024, 500px from 1280, 540px from 1440. */}
        <div className="flex flex-col items-start gap-[18px] lg:w-[440px] lg:flex-shrink-0 lg:gap-6 xl:w-[540px] min-[1440px]:w-[600px]">
          {/* The only h1 on the page - the LCP element, so it is never
              inside a `.reveal` and always painted from the served HTML.

              It holds two lines: the small uppercase kicker, which names the
              brand's subject ("Bijbelstudie online en in de app") so the page's
              one h1 carries the search term the homepage has to rank for, and
              the headline itself. Both used to be siblings (the kicker a <p>);
              the flex gap below is the column's own 18px / 24px, so nothing
              moved. The sr-only colon keeps the two from running together as
              one sentence for screen readers and crawlers.

              The headline is two lines at every width: each half is kept
              whole, and the size is what fits "zonder het te begrijpen" in the
              column (the screen below lg, then 440 / 540 / 600px). */}
          <h1 className="flex flex-col gap-[18px] lg:gap-6">
            <span
              className="block text-[11px] font-bold uppercase leading-normal lg:text-[13px]"
              style={{ letterSpacing: "0.12em", color: "var(--lp-hero-eyebrow)" }}
            >
              Bijbelstudie online en in de app
            </span>
            <span className="sr-only">: </span>
            <span
              className="block text-[length:min(7.4vw,2.75rem)] font-extrabold lg:text-[2.25rem] xl:text-[2.75rem] min-[1440px]:text-[3.0625rem]"
              style={{
                lineHeight: 1.1,
                letterSpacing: "-0.035em",
                color: "var(--lp-hero-heading)",
              }}
            >
              <span className="block whitespace-nowrap">Stop met Bijbellezen</span>{" "}
              <span className="block whitespace-nowrap">zonder het te <span style={{ color: "var(--lp-hero-accent)" }}>begrijpen</span></span>
            </span>
          </h1>

          {/* 18px beside the demo: three lines in each column width. At 20px
              the 400px column needed a fourth for "het betekent." alone. */}
          <p
            className="text-pretty text-[17px] lg:max-w-[520px] lg:text-lg"
            style={{ lineHeight: 1.55, color: "var(--lp-hero-lead)" }}
          >
            Met BijbelStudie lees je elk hoofdstuk met uitleg, context en de grondtekst ernaast. Zo lees je niet alleen wat er staat, maar snap je ook wat het betekent.
          </p>

          {/* "Start gratis" keeps the first row; the two store badges share the
              second. Three 202px buttons do not fit the 400px left column at
              1024px, and a third button inside the 2-column mobile grid left a
              hole beside it. From lg the button is 297px - the first 190px
              badge, the 12px gap and half of the Play badge - so it is clearly
              the main action without spanning the whole row. */}
          <div className="flex w-full flex-col items-stretch gap-3 pt-0.5 sm:w-auto sm:items-start">
            <Link
              href="/inloggen"
              data-track="hero_cta_signup"
              className="btn-3d flex h-[52px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-[14px] text-[16px] font-bold sm:w-[202px] lg:h-[60px] lg:w-[297px] lg:text-[17px]"
              style={{ letterSpacing: "-0.01em" }}
            >
              Start gratis
              <ArrowRight className="h-[15px] w-[15px] flex-shrink-0 lg:h-[17px] lg:w-[17px]" />
            </Link>

            {/* Both badges are sized by width and given the same one, which is
                what keeps them optically equal: Apple's artwork is 800x238 and
                the Play badge is trimmed of its transparent margin to 646x192
                (see public/images/hero/play-store-badge.png), the same 3.36
                ratio, so one width renders both at one height with no
                per-badge fudge factor. Google asks for clear space of a quarter
                of the badge height around it; gap-3 beside a ~50px badge is
                that. At 1024px the pair is 392px in a 400px column. */}
            <div className="grid w-full grid-cols-2 items-center gap-3 sm:flex sm:w-auto">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download BijbelStudie in de App Store"
                data-track="hero_cta_appstore"
                className="flex items-center justify-center"
              >
                <Image
                  src="/images/hero/app-store-badge.png"
                  alt="Download in de App Store"
                  width={800}
                  height={238}
                  className="block h-auto w-full max-w-[170px] sm:w-[170px] sm:max-w-none lg:w-[190px]"
                />
              </a>
              {/* Null until Android shipped - it has, so this renders, but the
                  constant stays nullable for the one place that still reads it
                  that way (lib/mobilePlatform.ts). */}
              {PLAY_STORE_URL && (
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download BijbelStudie in Google Play"
                  data-track="hero_cta_playstore"
                  className="flex items-center justify-center"
                >
                  <Image
                    src="/images/hero/play-store-badge.png"
                    alt="Ontdek het op Google Play"
                    width={646}
                    height={192}
                    className="block h-auto w-full max-w-[170px] sm:w-[170px] sm:max-w-none lg:w-[190px]"
                  />
                </a>
              )}
            </div>
          </div>

          <ReviewsRow data={reviews} />
        </div>

        {/* Right side: the product, playing itself - one hard verse, the
            explanation beside it, the Greek, a question answered, and the
            progress. One component at every width: under the copy below
            1024px, beside it from there up, where it is laid out at a fixed
            620px and scaled down with a transform between 1024 and 1151px so
            its two columns keep their proportions. Its height is fixed, so it
            never moves the copy. */}
        <div className="w-full min-w-0 pt-1 lg:w-[484px] lg:flex-shrink-0 lg:pt-0 xl:w-[588px] min-[1440px]:w-[620px]">
          <div className="mx-auto w-full max-w-[640px] lg:mx-0 lg:w-[620px] lg:max-w-none lg:origin-left lg:scale-[0.78] xl:scale-[0.948] min-[1440px]:scale-100">
            <HeroDemo />
          </div>
        </div>
      </div>

      {/* Scroll hint - desktop/tablet only. */}
      <a
        href="#in-actie"
        aria-label="Scroll naar: zo werkt een les"
        className="group absolute bottom-[22px] left-1/2 hidden -translate-x-1/2 lg:flex lg:flex-col lg:items-center"
      >
        <span
          className="bs-bob flex h-8 w-8 items-center justify-center rounded-full"
          style={{ border: "1.5px solid var(--lp-hero-scroll-border)" }}
        >
          <ChevronDown className="h-[14px] w-[14px]" style={{ color: "var(--lp-hero-scroll-icon)" }} />
        </span>
      </a>
    </section>
  );
}

/* ─── Bibles & Commentaries ──────────────────────────────────── */
/**
 * What is actually in the library, checked against what the app serves:
 * `hooks/useBibleData.ts` for the translations and `lib/mobileAttribution.ts`
 * for the commentaries.
 *
 * Nothing in here may be quoted on this page. Only the Statenvertaling is
 * public domain; the NBG 1951 and the HSV are licensed and BasisBijbel never
 * ships at all, so every source is named and nothing more. The commentaries are
 * named for the same reason - KingComments may not be redistributed.
 */
const TRANSLATIONS: { name: string; year: string; note: string; tag?: string }[] = [
  { name: "Statenvertaling",    year: "1637", note: "De klassieke Nederlandse vertaling" },
  { name: "Herziene Statenvertaling", year: "2010", note: "De Statenvertaling in hedendaags Nederlands" },
  { name: "OpenVertaling",      year: "",     note: "Een open Nederlandse vertaling, vrij voor iedereen", tag: "Nieuw" },
  { name: "NBG-vertaling",      year: "1951", note: "Decennialang de kanselbijbel van de protestantse kerken" },
  { name: "De Heilige Schrift", year: "1917", note: "De eerste NBG-vertaling, in de taal van haar tijd" },
  { name: "Canisiusbijbel",     year: "1939", note: "Rooms-katholieke vertaling met deuterocanonieke boeken" },
]
const ENGLISH_TRANSLATIONS = 6

/** `free` puts one "Gratis te lezen" tag beside the name - only on the source
 *  that is free, so it is one tag in the section and not an access badge on
 *  every row - and it is the source of the group's closing line. */
const COMMENTARIES = [
  { name: "KingComments",        author: "Ger de Koning", note: "Eigentijds Nederlandstalig commentaar op de hele Bijbel, vers voor vers",  free: true  },
  { name: "Kanttekeningen",      author: "1637",          note: "De aantekeningen van de statenvertalers zelf, bij het woord waar ze over gaan", free: false },
  { name: "Matthew Henry",       author: "1662-1714",     note: "Het bekendste commentaar op de hele Bijbel, in Nederlandse vertaling",     free: false },
  { name: "Johannes Calvijn",    author: "1509-1564",     note: "Het commentaar van de reformator op de meeste bijbelboeken, in Nederlandse vertaling", free: false },
  { name: "Karl August Dachsel", author: "1818-1893",     note: "Uitvoerig vers-voor-vers commentaar met veel aandacht voor de grondtekst", free: false },
]

/**
 * One group in the library: an eyebrow, the named sources, one closing line.
 * Rows are separated by space instead of by a rule - the ledger this replaced
 * drew a border under every one of them, which is what turned two short lists
 * into a wall.
 */
function LibraryGroup({
  label,
  items,
  footnote,
}: {
  label: string
  items: { name: string; meta: string; note: string; tag?: string }[]
  footnote: string
}) {
  return (
    <div className="rounded-[18px] border px-6 py-6 sm:px-7" style={{ borderColor: T.border, backgroundColor: T.card }}>
      <p
        className="text-[0.6875rem] font-bold uppercase"
        style={{ color: T.tealText, letterSpacing: "0.16em" }}
      >
        {label}
      </p>
      <ul className="mt-3">
        {items.map(({ name, meta, note, tag }) => (
          <li key={name} className="border-b py-3" style={{ borderColor: T.border }}>
            <p className="text-[15px] font-bold leading-snug tracking-tight" style={{ color: T.text }}>
              {name}
              {meta && <span className="ml-2 text-xs font-semibold" style={{ color: T.muted }}>{meta}</span>}
              {tag && (
                <span
                  className="ml-2 inline-block whitespace-nowrap rounded-full px-2 py-0.5 align-middle text-[11px] font-bold leading-4 tracking-normal"
                  style={{ backgroundColor: T.tealLight, color: T.tealDeep }}
                >
                  {tag}
                </span>
              )}
            </p>
            <p className="mt-1 text-[13px] leading-relaxed" style={{ color: T.muted }}>{note}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed" style={{ color: T.muted }}>{footnote}</p>
    </div>
  )
}

/**
 * The library: what you can read, in two groups, on one quiet surface.
 *
 * It replaced a mock reading pane beside a two-part ledger: four translation
 * tabs, a quoted verse, four commentary chips, eight bordered rows, four access
 * badges and four captions, all competing in one section - and the pane named
 * every source the ledger next to it already named. What is left is the heading,
 * one supporting line, the sources grouped and spaced, and the licence note. The reader's own screen is already shown by the lesson demo
 * further up the page, so nothing is lost by not mocking it twice.
 *
 * Only the source names carry teal, so the section has one accent and no
 * borders of its own beyond the section hairline.
 */
function BibleLibrary() {
  return (
    <section id="bibliotheek" className={`${SECTION_Y} scroll-mt-16`} style={{ backgroundColor: T.page, ...EDGE }}>
      <div className={SHELL}>
        <SectionHeader
          label="Wat je leest"
          title="Vertalingen en commentaren op één plek"
          subtitle="Zes Nederlandse vertalingen, en bij elk vers de uitleg van vijf commentaren."
        />

        <FadeUp className="mx-auto max-w-4xl">
          <div className="grid gap-6 md:grid-cols-2">
            <LibraryGroup
              label="Vertalingen"
              items={TRANSLATIONS.map(({ name, year, note, tag }) => ({ name, meta: year, note, tag }))}
              footnote={`Plus ${ENGLISH_TRANSLATIONS} Engelse vertalingen: King James Version, American Standard Version, NET Bible, World English Bible, Geneva Bible en Coverdale Bible.`}
            />
            <LibraryGroup
              label="Commentaren"
              items={COMMENTARIES.map(({ name, author, note, free }) => ({
                name,
                meta: author,
                note,
                tag: free ? "Gratis te lezen" : undefined,
              }))}
              footnote="KingComments is voor iedereen gratis en volledig te lezen, zonder abonnement; de overige vier horen bij Pro."
            />
          </div>

          {/* Contractual, and reproduced as agreed with the Nederlands-Vlaams
              Bijbelgenootschap. Do not reword or drop it. */}
          <p className="mt-8 text-center text-xs leading-relaxed" style={{ color: T.muted }}>
            De NBG-vertaling 1951 wordt gebruikt onder licentie van het Nederlands-Vlaams Bijbelgenootschap.
          </p>
        </FadeUp>
      </div>
    </section>
  )
}

/* ─── Zo werkt een les ───────────────────────────────────────── */
/**
 * The lesson the demo plays: Johannes 20 as the app's "Mijn pad" teaches it,
 * copied from the app's assets/leerpad/boek-johannes.json (keep in step by
 * hand). The verses are the Statenvertaling (public domain).
 */
const DEMO_LESSON: DemoLesson = {
  book: "Johannes",
  chapter: 20,
  title: "Jezus leeft",
  context: {
    title: "De derde dag",
    body: "Jezus is gestorven en begraven. Voor het graf ligt een steen. De leerlingen verwachten niet dat Hij zal opstaan.",
    facts: [
      { label: "Eerste dag", value: "De zondag, de dag na de sabbat" },
      { label: "Maria Magdalena", value: "Een volgeling die ook bij het kruis stond" },
      { label: "Thomas", value: "Een van de twaalf leerlingen" },
    ],
  },
  story: {
    title: "Het graf is open",
    reference: "Johannes 20:1-10",
    beats: [
      "Als het nog donker is, ziet Maria dat de steen weg is. Zij rent naar Petrus en de leerling die Jezus liefhad.",
      "De twee rennen naar het graf. De andere leerling is er het eerst, maar Petrus gaat als eerste naar binnen.",
      "De andere leerling gaat ook naar binnen, ziet het en gelooft. Toch begrijpen zij de Schrift nog niet.",
    ],
  },
  read: {
    cue: "Kijk hoe verschillend Maria, de leerlingen en Thomas tot geloof komen.",
    translation: "Statenvertaling",
    reference: "Johannes 20:1-3",
    verses: [
      { n: 1, text: "En op den eersten dag der week ging Maria Magdalena vroeg, als het nog duister was, naar het graf; en zag den steen van het graf weggenomen." },
      { n: 2, text: "Zij liep dan, en kwam tot Simon Petrus en tot den anderen discipel, welken Jezus liefhad, en zeide tot hen: Zij hebben den Heere weggenomen uit het graf, en wij weten niet, waar zij Hem gelegd hebben." },
      { n: 3, text: "Petrus dan ging uit, en de andere discipel, en zij kwamen tot het graf." },
    ],
  },
  quiz: {
    question: "Waarom schreef Johannes deze dingen op, volgens het slot van dit hoofdstuk?",
    answers: [
      "Om alles te vertellen wat Jezus ooit deed",
      "Om de namen van de soldaten te bewaren",
      "Zodat de lezer gelooft in Jezus en leven krijgt",
    ],
    correct: 2,
    explanation: "Er zijn veel meer tekenen gedaan. Deze staan er met een doel (20:30-31).",
  },
  depth: {
    title: "Adem van God",
    body: "Jezus blaast op zijn leerlingen als Hij over de Geest spreekt. Veel uitleggers denken daarbij aan het begin, toen God de eerste mens levensadem gaf. Zo past het bij een nieuw begin.",
    reference: "Genesis 2:7",
  },
  reflection: {
    question: "Thomas had vragen en sprak die eerlijk uit. Welke vraag over dit hoofdstuk zou jij willen stellen?",
    sample: "Waarom herkende Maria Jezus pas toen Hij haar naam noemde?",
  },
  xp: 15,
  streak: 5,
}

/**
 * The product, doing what it does. This replaced two static mockups
 * (grondtekst, commentaar) and a three-step "hoe het werkt": one lesson that
 * plays itself shows the same things - the Greek, the commentary, the note,
 * the quiz, the XP on the tree - in the order a reader meets them.
 */
function StudyFlowSection() {
  return (
    <section id="in-actie" className={`${SECTION_Y} scroll-mt-16`} style={{ backgroundColor: T.light, ...EDGE }}>
      <div className={SHELL}>
        <SectionHeader
          label="Zo werkt een les"
          title="Zes stappen, van lezen naar begrijpen"
          subtitle="In de app neemt elke les je in zes stappen door een hoofdstuk: context, verhaallijn, lezen, begrip, verdieping en toepassing. Hieronder speelt de les over Johannes 20 vanzelf af."
        />
        <FadeUp>
          <StudyFlowDemo lesson={DEMO_LESSON} />
        </FadeUp>
        <FadeUp className="mx-auto mt-8 max-w-2xl text-center">
          <p className="text-sm leading-relaxed text-pretty" style={{ color: T.muted }}>
            De stappen volgen de volgorde van elke goede bijbelstudie: eerst waarnemen, dan
            uitleggen, dan toepassen. Meer daarover in de{" "}
            <InlineLink href="/bijbelstudie">gids over bijbelstudie</InlineLink> en bij de{" "}
            <InlineLink href="/bijbelstudie/methoden">zes bijbelstudiemethoden</InlineLink>.
          </p>
        </FadeUp>
      </div>
    </section>
  )
}

/* ─── Pricing ────────────────────────────────────────────────── */
/** One row of a plan's feature list, so both columns space identically. */
function PlanFeature({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: dark ? "#FFFFFF" : T.text }}>
      <span aria-hidden className="flex-none font-bold" style={{ color: dark ? "#99F6E4" : T.tealText }}>✓</span>
      {children}
    </li>
  )
}

function Pricing() {
  // Both columns are checked against the enforcement code, not against what
  // would be nice to claim. Historical context moved from the Pro column to
  // the free one because that is where the code puts it.
  const free = [
    "Bijbel lezen (vier Nederlandse vertalingen)",
    "KingComments commentaar, volledig",
    `${FREE_AI_DAILY_CAP} vragen per dag aan de AI-assistent`,
    `Markeringen, en ${FREE_NOTE_LIMIT} notities bij verzen`,
    "Meedoen met studiegroepen",
    "Historische context per hoofdstuk",
    "Voortgang bijhouden",
  ]
  const pro = [
    "Alles in het gratis plan",
    `${PRO_AI_DAILY_CAP} AI-vragen per dag, i.p.v. ${FREE_AI_DAILY_CAP}`,
    "Onbeperkt notities, op de website en in de app",
    "Matthew Henry commentaar (NL)",
    "Calvijn, Dachsel en de kanttekeningen",
    "Grondtekst: Hebreeuws en Grieks bij elk vers",
    "Voorlezen met natuurlijke stemmen",
    "Zoveel studiegroepen leiden als je wilt",
  ]

  return (
    <section id="prijzen" className={`${SECTION_Y} scroll-mt-16`} style={{ backgroundColor: "var(--lp-band)", ...EDGE }}>
      <div className={SHELL}>
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            label="Prijzen"
            title="Begin gratis, groei verder"
            subtitle="Wat gratis is, blijft gratis. Pro voegt de overige commentaren, de grondtekst en meer AI-vragen toe."
          />

          {/* `items-stretch` plus a column layout inside each card, so the two
              buttons sit on the same line even though the Pro list is one item
              longer. They used to float at whatever height their own list
              ended at. */}
          <div className="reveal-stagger grid md:grid-cols-2 gap-6 items-stretch">
            {/* Deliberately not `.lp-card`: a pricing table is a comparison, and
                only one of the two columns lifting under the cursor makes the
                pair look unbalanced. Both cards sit still. */}
            <FadeUp className="h-full">
              <div
                className="flex h-full flex-col rounded-[20px] border p-8 max-md:p-6"
                style={{ borderColor: T.border, backgroundColor: T.card, boxShadow: "0 6px 0 var(--line)" }}
              >
                <p className="text-[0.6875rem] font-bold uppercase" style={{ color: T.muted, letterSpacing: "0.16em" }}>
                  Gratis
                </p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight" style={{ color: T.text }}>€0</span>
                  <span className="text-sm" style={{ color: T.muted }}>/maand</span>
                </div>
                <p className="mt-2 text-xs" style={{ color: T.muted }}>Voor altijd.</p>

                <ul className="mt-7 mb-8 space-y-3 flex-1">
                  {free.map(f => <PlanFeature key={f}>{f}</PlanFeature>)}
                </ul>

                <Link href="/inloggen"
                  className="btn-3d block rounded-[14px] py-3.5 text-center text-sm font-bold">
                  Gratis beginnen
                </Link>
              </div>
            </FadeUp>

            <FadeUp className="h-full">
              <div
                className="relative flex h-full flex-col overflow-hidden rounded-[20px] p-8 max-md:p-6"
                style={{ backgroundColor: T.tealDark, boxShadow: "0 6px 0 #0a4f49" }}
              >
                <div className="absolute -top-px left-8 max-md:left-6">
                  <span className="text-[11px] font-bold px-3 py-1 rounded-b-lg bg-white" style={{ color: T.tealDark }}>
                    Meest populair
                  </span>
                </div>

                <p className="mt-3 text-[0.6875rem] font-bold uppercase" style={{ color: "#CCFBF1", letterSpacing: "0.16em" }}>
                  Pro
                </p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-white">
                    {euro(PLANS.weekly.amountCents)}
                  </span>
                  <span className="text-sm" style={{ color: "#CCFBF1" }}>/week</span>
                </div>
                {/* Both amounts come from lib/pricing, which is what Stripe is
                    actually charged against, and both name their own billing
                    period - the price-indication rules do not allow one tariff
                    to be quoted through the other's period. */}
                <p className="mt-2 text-xs" style={{ color: "#CCFBF1" }}>
                  of {euro(PLANS.annual.amountCents)} per jaar
                </p>

                <ul className="mt-7 mb-8 space-y-3 flex-1">
                  {pro.map(f => <PlanFeature key={f} dark>{f}</PlanFeature>)}
                </ul>

                <Link href="/abonnement"
                  className="btn-3d-white block rounded-[14px] py-3.5 text-center text-sm font-bold"
                  style={{ ["--edge" as string]: "#99F6E4" }}>
                  Pro proberen
                </Link>
              </div>
            </FadeUp>
          </div>

          <FadeUp className="mt-8 text-center">
            <p className="text-sm leading-relaxed text-pretty" style={{ color: T.muted }}>
              Wat u zonder abonnement kunt gebruiken, hier en elders, staat op een rij in{" "}
              <InlineLink href="/bijbelstudie/gratis">gratis bijbelstudie</InlineLink>.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

/* ─── Over BijbelStudie ──────────────────────────────────────── */
/**
 * The page's plain-language answer to "wat is BijbelStudie?". Everything
 * else on the landing page shows the product; this is the one block of
 * running copy that says what it is, in the words people search for it by
 * (bijbelstudie, online, app), and it carries the homepage's link into the
 * /bijbelstudie guide. That guide owns the informational query ("hoe doe je
 * een bijbelstudie") and links back here, so the two pages do not compete.
 */
function AboutSection() {
  return (
    <section id="over" className={`${SECTION_Y} scroll-mt-16`} style={{ backgroundColor: T.page, ...EDGE }}>
      <div className={SHELL}>
        <div className="mx-auto max-w-3xl">
          <SectionHeader label="Over BijbelStudie" title="Bijbelstudie, online en in de app" />
          <FadeUp className="space-y-5 text-pretty">
            <p style={{ color: "var(--lp-body)", fontSize: "1rem", lineHeight: 1.75 }}>
              BijbelStudie is een Nederlands platform voor bijbelstudie. Je leest de Bijbel in
              de vertaling die je kent, met bij elk vers de uitleg uit bijbelcommentaren en de
              Hebreeuwse of Griekse grondtekst ernaast. Begeleide studies nemen je stap voor stap
              mee door een bijbelboek, het leven van een persoon of een thema, en je notities
              bewaar je bij het hoofdstuk waar ze bij horen.
            </p>
            <p style={{ color: "var(--lp-body)", fontSize: "1rem", lineHeight: 1.75 }}>
              Je gebruikt BijbelStudie in de browser op bijbelstudie.io en in de app voor
              iPhone, iPad en Android. Je account, je voortgang en je notities zijn op elk
              apparaat hetzelfde: je begint thuis aan een studie en leest onderweg verder op je
              telefoon.
            </p>
            <p style={{ color: "var(--lp-body)", fontSize: "1rem", lineHeight: 1.75 }}>
              Nog nooit een bijbelstudie gedaan? In de gids{" "}
              <InlineLink href="/bijbelstudie">Bijbelstudie: wat het is en hoe je begint</InlineLink>{" "}
              lees je welke methoden er zijn en hoe je een eerste studie opzet. Of kies meteen een
              van de <InlineLink href="/studies">begeleide bijbelstudies</InlineLink>, of zoek een
              boek op in het overzicht van{" "}
              <InlineLink href="/bijbelboeken">alle 66 bijbelboeken</InlineLink>.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

/* ─── FAQ ────────────────────────────────────────────────────── */
function FAQ() {
  return (
    <section id="faq" className={`${SECTION_Y} scroll-mt-16`} style={{ backgroundColor: "var(--lp-band)", ...EDGE }}>
      <div className={SHELL}>
        <div className="mx-auto max-w-3xl">
          <SectionHeader label="FAQ" title="Veelgestelde vragen over BijbelStudie" />
          <FadeUp>
            <div className="space-y-2.5">
              {HOME_FAQS.map((item, i) => (
                <FAQItem
                  key={item.q}
                  q={item.q}
                  a={item.a}
                  id={`faq-${i}`}
                  borderColor={T.border}
                  cardColor={T.card}
                  textColor={T.text}
                  mutedColor={T.muted}
                />
              ))}
            </div>
          </FadeUp>
          <FadeUp className="mt-6 text-center">
            <p className="text-sm" style={{ color: T.muted }}>
              Staat uw vraag er niet bij? Kijk in het{" "}
              <InlineLink href="/help">helpcentrum</InlineLink> of{" "}
              <InlineLink href="/contact">neem contact op</InlineLink>.
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

/* ─── CTA ────────────────────────────────────────────────────── */
function CTA() {
  return (
    <section className={SECTION_Y} style={{ backgroundColor: T.page, ...EDGE }}>
      <div className={SHELL}>
        <FadeUp className="mx-auto max-w-5xl">
          <div
            className="relative overflow-hidden rounded-3xl px-6 py-14 text-center text-white sm:px-12"
            style={{ backgroundColor: T.tealDark, boxShadow: "0 6px 0 #0a4f49" }}
          >
            <Image src="/images/study-photos/p-10615213.webp" alt="" fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, rgba(9,66,60,0.82), rgba(15,118,110,0.70))" }} />

            <div className="relative mx-auto max-w-2xl">
              <p className="text-[0.6875rem] font-bold uppercase" style={{ color: "#CCFBF1", letterSpacing: "0.16em" }}>
                Begin vandaag nog
              </p>
              <h2
                className="mt-6 font-extrabold text-balance"
                style={{ fontSize: TYPE.h2, lineHeight: 1.15, letterSpacing: "-0.02em" }}
              >
                Klaar om de Bijbel te bestuderen?
              </h2>
              <p className="mt-4 text-pretty" style={{ fontSize: TYPE.lead, lineHeight: 1.65 }}>
                Maak in minder dan een minuut een gratis account aan en begin vandaag nog.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/inloggen"
                  className="btn-3d inline-flex items-center justify-center gap-2 rounded-[14px] px-8 py-3.5 font-bold"
                  style={{ ["--edge" as string]: "#0a4f49" }}>
                  Gratis beginnen
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#faq"
                  className="btn-3d-line inline-flex items-center justify-center gap-2 rounded-[14px] px-8 py-3.5 font-bold">
                  Meer informatie
                </Link>
              </div>
              <p className="mt-6 text-xs">Gratis te gebruiken - Bijbel lezen blijft altijd gratis</p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}


/* ─── Page ───────────────────────────────────────────────────── */
export default function LandingPage({ reviews }: { reviews?: ReviewsData }) {
  return (
    <div className={`relative min-h-screen ${LP_THEME_VARS}`} style={{ backgroundColor: T.page }}>
      {/* The header's stuck state is "is this pixel still on screen". A
          sentinel answers that with an observer instead of a scroll listener
          running a React state update on every frame. */}
      <div id="landing-top-sentinel" aria-hidden className="absolute left-0 top-0 h-px w-px" />
      <ScrollEffects />
      <PromoBanner />
      <Navbar />
      <main>
        <Hero reviews={reviews} />
        <StudyFlowSection />
        <BibleLibrary />
        <Pricing />
        <AboutSection />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
