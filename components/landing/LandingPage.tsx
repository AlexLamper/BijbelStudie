import { tr, rich } from "../../lib/i18n";
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Menu, X, ChevronDown } from "lucide-react"
import { Footer } from "./footer"
import { BrandIcon } from "../ui/BrandIcon"
import { ModeToggle } from "../dark-mode-toggle"
import { FAQItem } from "./FAQItem"
import { ScrollEffects } from "./ScrollEffects"
import { HOME_FAQS } from "../../lib/content/homeFaq"
import { APP_STORE_URL, PLAY_STORE_URL } from "../../lib/appStore"
import StudyFlowDemo, { type DemoLesson } from "./StudyFlowDemo"
import { LP_THEME_VARS } from "./studyLandingShared"
import { PLANS, euro, proLine } from "../../lib/pricing"
import { PromoBanner } from "./PromoBanner"
import HeroDemo from "./heroDemo/HeroDemo"
import { ReviewsRow, type ReviewsData } from "./ReviewsRow"
import { FREE_AI_DAILY_CAP, FREE_NOTE_LIMIT, PRO_AI_DAILY_CAP } from "../../lib/entitlements"
import { BRAND } from "../../lib/i18n/brand";
import { HAS_COMMENTARIES, OWN_BIBLES, isSiteBible } from "../../lib/i18n/content";
import { INTL_LOCALE } from "../../lib/i18n/locale";

const FREE_PRICE = INTL_LOCALE === "nl-NL" ? "€0"
  : new Intl.NumberFormat(INTL_LOCALE, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(0)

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
      <div className={`${SHELL} h-16 flex items-center justify-between gap-3 max-[380px]:gap-1 lg:grid lg:grid-cols-3`}>
        {/* Logo - links uitgelijnd */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0 md:justify-self-start">
          <BrandIcon size={26} priority />
          <span className="font-bold text-base tracking-tight" style={{ color: T.text }}>{BRAND.mark[0]}<span style={{ color: "var(--logo-green)" }}>{BRAND.mark[1]}</span>
          </span>
        </Link>

        {/* Navigatie - exact gecentreerd. Alleen het product zelf: de
            content-hubs (/bijbelstudie, /bijbelboeken) blijven online en in de
            sitemap, maar horen niet in de hoofdnavigatie van de app. */}
        <nav className="hidden md:flex items-center justify-center gap-1">
          {[
            { href: "#in-actie",      label: tr("components.landing.LandingPage.studie") },
            { href: "#prijzen",       label: tr("components.landing.LandingPage.prijzen") },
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
          <div className="flex [&_svg]:text-ink-muted"><ModeToggle /></div>
          <Link href="/inloggen"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-line-soft sm:block"
            style={{ color: T.muted }}>{tr("components.landing.LandingPage.inloggen")}</Link>
          <Link href="/inloggen"
            className="btn-3d inline-flex items-center gap-1.5 text-sm font-bold px-4 py-2.5 rounded-xl whitespace-nowrap max-[380px]:px-2.5 max-[380px]:text-[13px]">{tr("components.landing.LandingPage.gratis-beginnen")}<ArrowRight className="h-3.5 w-3.5 flex-shrink-0 max-[430px]:hidden" />
          </Link>
          {/* Phone menu. A native <details> so the header stays a server
              component; hidden from md up, where the centred nav shows. */}
          <details id="landing-mobile-menu" className="group -mr-2.5 md:hidden">
            <summary
              aria-label={tr("components.landing.LandingPage.menu")}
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
                { href: "#in-actie",   label: tr("components.landing.LandingPage.studie") },
                { href: "#prijzen",    label: tr("components.landing.LandingPage.prijzen") },
                { href: "#faq",        label: "FAQ" },
                { href: "/inloggen",   label: tr("components.landing.LandingPage.inloggen") },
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
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-[18px] px-5 py-7 sm:px-6 lg:min-h-[calc(100svh-6.5rem-1px)] lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-0 lg:pl-8 lg:pr-4 xl:gap-6 xl:pl-12 min-[1440px]:gap-6 min-[1440px]:pl-[72px] min-[1440px]:pr-6">
        {/* Left column: 400px from 1024, 480px from 1280, 560px from 1440. */}
        <div className="flex flex-col items-start gap-[18px] lg:w-[400px] lg:flex-shrink-0 lg:gap-6 xl:w-[480px] min-[1440px]:w-[560px]">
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
              column (the screen below lg, then 400 / 480 / 560px). */}
          <h1 className="flex flex-col gap-[18px] lg:gap-6">
            <span
              className="block text-[11px] font-bold uppercase leading-normal lg:text-[13px]"
              style={{ letterSpacing: "0.12em", color: "var(--lp-hero-eyebrow)" }}
            >{tr("components.landing.LandingPage.bijbelstudie-online-en-in-de-app")}</span>
            <span className="sr-only">: </span>
            <span
              className="block text-[length:min(7.4vw,2.75rem)] font-extrabold lg:text-[2.25rem] xl:text-[2.75rem] min-[1440px]:text-[2.9375rem]"
              style={{
                lineHeight: 1.1,
                letterSpacing: "-0.035em",
                color: "var(--lp-hero-heading)",
              }}
            >
              <span className="block whitespace-nowrap">{tr("components.landing.LandingPage.stop-met-bijbellezen")}</span>{" "}
              <span className="block whitespace-nowrap">{rich(tr("components.landing.LandingPage.zonder-het-te"), { span: <span style={{ color: "var(--lp-hero-accent)" }}>{tr("components.landing.LandingPage.begrijpen")}</span> })}</span>
            </span>
          </h1>

          {/* 18px beside the demo: three lines in each column width. At 20px
              the 400px column needed a fourth for "het betekent." alone. */}
          <p
            className="text-pretty text-[17px] lg:max-w-[520px] lg:text-lg"
            style={{ lineHeight: 1.55, color: "var(--lp-hero-lead)" }}
          >{tr("components.landing.LandingPage.met-bijbelstudie-lees-je-elk-hoofdstuk")}</p>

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
            >{tr("components.landing.LandingPage.start-gratis")}<ArrowRight className="h-[15px] w-[15px] flex-shrink-0 lg:h-[17px] lg:w-[17px]" />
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
                aria-label={tr("components.landing.LandingPage.download-bijbelstudie-in-de-app-store")}
                data-track="hero_cta_appstore"
                className="flex items-center justify-center"
              >
                <Image
                  src={`${BRAND.badges}/app-store-badge.png`}
                  alt={tr("components.landing.LandingPage.download-in-de-app-store")}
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
                  aria-label={tr("components.landing.LandingPage.download-bijbelstudie-in-google-play")}
                  data-track="hero_cta_playstore"
                  className="flex items-center justify-center"
                >
                  <Image
                    src={`${BRAND.badges}/play-store-badge.png`}
                    alt={tr("components.landing.LandingPage.ontdek-het-op-google-play")}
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

        {/* Right side: the reader on a tablet with a drawing from the learning
            path in front of it. Under the copy below 1024px, beside it from
            there up, where it is laid out at a fixed 734px (626 for the tablet,
            the rest for the drawing) and scaled down with a transform, so its
            columns keep their proportions; below 1024px `zoom` does that. Its height is fixed,
            so it never moves the copy. */}
        <div className="w-full min-w-0 pt-1 lg:w-[484px] lg:flex-shrink-0 lg:pt-0 xl:w-[573px] min-[1440px]:w-[602px]">
          <div className="mx-auto w-full max-w-[390px] [zoom:0.8] md:max-w-[734px] lg:mx-0 lg:w-[734px] lg:max-w-none lg:origin-left lg:scale-[0.66] lg:[zoom:1] xl:scale-[0.78] min-[1440px]:scale-[0.82]">
            <HeroDemo />
          </div>
        </div>
      </div>

      {/* Scroll hint - desktop/tablet only. */}
      <a
        href="#in-actie"
        aria-label={tr("components.landing.LandingPage.scroll-naar-zo-werkt-een-les")}
        className="group absolute bottom-[22px] left-1/2 hidden -translate-x-1/2 lg:flex lg:flex-col lg:items-center"
      >
        <span className="bs-bob flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0F766E] shadow-[0_4px_0_#D1D5DB,0_10px_22px_rgba(15,23,42,0.14)] transition-transform group-hover:scale-105 dark:bg-neutral-800 dark:text-white dark:shadow-[0_4px_0_#0a0a0a]">
          <ChevronDown className="h-5 w-5" strokeWidth={2.75} />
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
const DUTCH_TRANSLATIONS: { name: string; year: string; note: string; tag?: string }[] = [
  { name: tr("components.landing.LandingPage.statenvertaling"),    year: "1637", note: tr("components.landing.LandingPage.de-klassieke-nederlandse-vertaling") },
  { name: tr("components.landing.LandingPage.herziene-statenvertaling"), year: "2010", note: tr("components.landing.LandingPage.de-statenvertaling-in-hedendaags-nederlands") },
  { name: "OpenVertaling",      year: "",     note: tr("components.landing.LandingPage.een-open-nederlandse-vertaling-vrij-voor"), tag: tr("components.landing.LandingPage.nieuw") },
  { name: tr("components.landing.LandingPage.nbg-vertaling"),      year: "1951", note: tr("components.landing.LandingPage.decennialang-de-kanselbijbel-van-de-protestantse") },
  { name: tr("components.landing.LandingPage.de-heilige-schrift"), year: "1917", note: tr("components.landing.LandingPage.de-eerste-nbg-vertaling-in-de") },
  { name: tr("components.landing.LandingPage.canisiusbijbel"),     year: "1939", note: tr("components.landing.LandingPage.rooms-katholieke-vertaling-met-deuterocanonieke-") },
]
/** Another language names its own Bibles (lib/i18n/content.ts). */
const TRANSLATIONS: typeof DUTCH_TRANSLATIONS = OWN_BIBLES.length > 0
  ? OWN_BIBLES.map(({ name }) => ({ name, year: "", note: tr("components.landing.LandingPage.de-klassieke-nederlandse-vertaling") }))
  : DUTCH_TRANSLATIONS
const ENGLISH_TRANSLATIONS = ["kjv", "asv", "net", "web", "geneva", "coverdale"].filter(isSiteBible).length

/** `free` puts one "Gratis te lezen" tag beside the name - only on the source
 *  that is free, so it is one tag in the section and not an access badge on
 *  every row - and it is the source of the group's closing line. */
const COMMENTARIES = [
  { name: "KingComments",        author: tr("components.landing.LandingPage.ger-de-koning"), note: tr("components.landing.LandingPage.eigentijds-nederlandstalig-commentaar-op-de-hele"),  free: true  },
  { name: tr("components.landing.LandingPage.kanttekeningen"),      author: "1637",          note: tr("components.landing.LandingPage.de-aantekeningen-van-de-statenvertalers-zelf"), free: false },
  { name: tr("components.landing.LandingPage.matthew-henry"),       author: "1662-1714",     note: tr("components.landing.LandingPage.het-bekendste-commentaar-op-de-hele"),     free: false },
  { name: tr("components.landing.LandingPage.johannes-calvijn"),    author: "1509-1564",     note: tr("components.landing.LandingPage.het-commentaar-van-de-reformator-op"), free: false },
  { name: tr("components.landing.LandingPage.karl-august-dachsel"), author: "1818-1893",     note: tr("components.landing.LandingPage.uitvoerig-vers-voor-vers-commentaar-met"), free: false },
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
          label={tr("components.landing.LandingPage.wat-je-leest")}
          title={tr("components.landing.LandingPage.vertalingen-en-commentaren-op-een-plek")}
          subtitle={tr("components.landing.LandingPage.zes-nederlandse-vertalingen-en-bij-elk")}
        />

        <FadeUp className="mx-auto max-w-4xl">
          <div className={HAS_COMMENTARIES ? "grid gap-6 md:grid-cols-2" : "mx-auto max-w-xl"}>
            <LibraryGroup
              label={tr("components.landing.LandingPage.vertalingen")}
              items={TRANSLATIONS.map(({ name, year, note, tag }) => ({ name, meta: year, note, tag }))}
              footnote={tr("components.landing.LandingPage.plus-engelse-vertalingen-king-james-version", { eNGLISH_TRANSLATIONS: ENGLISH_TRANSLATIONS })}
            />
            {HAS_COMMENTARIES && <LibraryGroup
              label={tr("components.landing.LandingPage.commentaren")}
              items={COMMENTARIES.map(({ name, author, note, free }) => ({
                name,
                meta: author,
                note,
                tag: free ? tr("components.landing.LandingPage.gratis-te-lezen") : undefined,
              }))}
              footnote={tr("components.landing.LandingPage.kingcomments-is-voor-iedereen-gratis-en")}
            />}
          </div>

          {/* Contractual, and reproduced as agreed with the Nederlands-Vlaams
              Bijbelgenootschap. Do not reword or drop it. */}
          {isSiteBible("nbg51") && <p className="mt-8 text-center text-xs leading-relaxed" style={{ color: T.muted }}>{tr("components.landing.LandingPage.de-nbg-vertaling-1951-wordt-gebruikt")}</p>}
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
  title: tr("components.landing.LandingPage.jezus-leeft"),
  context: {
    title: tr("components.landing.LandingPage.de-derde-dag"),
    body: tr("components.landing.LandingPage.jezus-is-gestorven-en-begraven-voor"),
    facts: [
      { label: tr("components.landing.LandingPage.eerste-dag"), value: tr("components.landing.LandingPage.de-zondag-de-dag-na-de") },
      { label: tr("components.landing.LandingPage.maria-magdalena"), value: tr("components.landing.LandingPage.een-volgeling-die-ook-bij-het") },
      { label: tr("components.landing.LandingPage.thomas"), value: tr("components.landing.LandingPage.een-van-de-twaalf-leerlingen") },
    ],
  },
  story: {
    title: tr("components.landing.LandingPage.het-graf-is-open"),
    reference: tr("components.landing.LandingPage.johannes-20-1-10"),
    beats: [
      tr("components.landing.LandingPage.als-het-nog-donker-is-ziet"),
      tr("components.landing.LandingPage.de-twee-rennen-naar-het-graf"),
      tr("components.landing.LandingPage.de-andere-leerling-gaat-ook-naar"),
    ],
  },
  read: {
    cue: tr("components.landing.LandingPage.kijk-hoe-verschillend-maria-de-leerlingen"),
    translation: tr("components.landing.LandingPage.statenvertaling"),
    reference: tr("components.landing.LandingPage.johannes-20-1-3"),
    verses: [
      { n: 1, text: tr("components.landing.LandingPage.en-op-den-eersten-dag-der") },
      { n: 2, text: tr("components.landing.LandingPage.zij-liep-dan-en-kwam-tot") },
      { n: 3, text: tr("components.landing.LandingPage.petrus-dan-ging-uit-en-de") },
    ],
  },
  quiz: {
    question: tr("components.landing.LandingPage.waarom-schreef-johannes-deze-dingen-op"),
    answers: [
      tr("components.landing.LandingPage.om-alles-te-vertellen-wat-jezus"),
      tr("components.landing.LandingPage.om-de-namen-van-de-soldaten"),
      tr("components.landing.LandingPage.zodat-de-lezer-gelooft-in-jezus"),
    ],
    correct: 2,
    explanation: tr("components.landing.LandingPage.er-zijn-veel-meer-tekenen-gedaan"),
  },
  depth: {
    title: tr("components.landing.LandingPage.adem-van-god"),
    body: tr("components.landing.LandingPage.jezus-blaast-op-zijn-leerlingen-als"),
    reference: tr("components.landing.LandingPage.genesis-2-7"),
  },
  reflection: {
    question: tr("components.landing.LandingPage.thomas-had-vragen-en-sprak-die"),
    sample: tr("components.landing.LandingPage.waarom-herkende-maria-jezus-pas-toen"),
  },
  xp: 15,
  streak: 5,
}

/**
 * The product, doing what it does. This replaced two static mockups
 * (grondtekst, commentaar) and a three-step "hoe het werkt": one lesson that
 * plays itself shows the same things - the Greek, the commentary, the note,
 * the quiz, the XP and the streak - in the order a reader meets them.
 */
function StudyFlowSection() {
  return (
    <section id="in-actie" className={`${SECTION_Y} scroll-mt-16`} style={{ backgroundColor: T.light, ...EDGE }}>
      <div className={SHELL}>
        <SectionHeader
          label={tr("components.landing.LandingPage.zo-werkt-een-les")}
          title={tr("components.landing.LandingPage.zes-stappen-van-lezen-naar-begrijpen")}
          subtitle={tr("components.landing.LandingPage.in-de-app-neemt-elke-les")}
        />
        <FadeUp>
          <StudyFlowDemo lesson={DEMO_LESSON} />
        </FadeUp>
        <FadeUp className="mx-auto mt-8 max-w-2xl text-center">
          <p className="text-sm leading-relaxed text-pretty" style={{ color: T.muted }}>{tr("components.landing.LandingPage.de-stappen-volgen-de-volgorde-van")}{" "}
            <InlineLink href="/bijbelstudie">{tr("components.landing.LandingPage.gids-over-bijbelstudie")}</InlineLink>{tr("components.landing.LandingPage.en-bij-de")}{" "}
            <InlineLink href="/bijbelstudie/methoden">{tr("components.landing.LandingPage.zes-bijbelstudiemethoden")}</InlineLink>.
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
    tr("components.landing.LandingPage.bijbel-lezen-vier-nederlandse-vertalingen"),
    ...(HAS_COMMENTARIES ? [tr("components.landing.LandingPage.kingcomments-commentaar-volledig")] : []),
    tr("components.landing.LandingPage.vragen-per-dag-aan-de-ai", { fREE_AI_DAILY_CAP: FREE_AI_DAILY_CAP }),
    tr("components.landing.LandingPage.markeringen-en-notities-bij-verzen", { fREE_NOTE_LIMIT: FREE_NOTE_LIMIT }),
    tr("components.landing.LandingPage.meedoen-met-studiegroepen"),
    tr("components.landing.LandingPage.historische-context-per-hoofdstuk"),
    tr("components.landing.LandingPage.voortgang-bijhouden"),
  ]
  const pro = [
    tr("components.landing.LandingPage.alles-in-het-gratis-plan"),
    tr("components.landing.LandingPage.ai-vragen-per-dag-i-p", { pRO_AI_DAILY_CAP: PRO_AI_DAILY_CAP, fREE_AI_DAILY_CAP: FREE_AI_DAILY_CAP }),
    tr("components.landing.LandingPage.onbeperkt-notities-op-de-website-en"),
    ...(HAS_COMMENTARIES
      ? [tr("components.landing.LandingPage.matthew-henry-commentaar-nl"), tr("components.landing.LandingPage.calvijn-dachsel-en-de-kanttekeningen")]
      : [proLine("crossrefs"), proLine("streak")].filter((line) => line !== null)),
    tr("components.landing.LandingPage.grondtekst-hebreeuws-en-grieks-bij-elk"),
    tr("components.landing.LandingPage.voorlezen-met-natuurlijke-stemmen"),
    tr("components.landing.LandingPage.zoveel-studiegroepen-leiden-als-je-wilt"),
  ]

  return (
    <section id="prijzen" className={`${SECTION_Y} scroll-mt-16`} style={{ backgroundColor: "var(--lp-band)", ...EDGE }}>
      <div className={SHELL}>
        <div className="mx-auto max-w-4xl">
          <SectionHeader
            label={tr("components.landing.LandingPage.prijzen")}
            title={tr("components.landing.LandingPage.begin-gratis-groei-verder")}
            subtitle={tr("components.landing.LandingPage.wat-gratis-is-blijft-gratis-pro")}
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
                <p className="text-[0.6875rem] font-bold uppercase" style={{ color: T.muted, letterSpacing: "0.16em" }}>{tr("components.landing.LandingPage.gratis")}</p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight" style={{ color: T.text }}>{FREE_PRICE}</span>
                  <span className="text-sm" style={{ color: T.muted }}>{tr("components.landing.LandingPage.maand")}</span>
                </div>
                <p className="mt-2 text-xs" style={{ color: T.muted }}>{tr("components.landing.LandingPage.voor-altijd")}</p>

                <ul className="mt-7 mb-8 space-y-3 flex-1">
                  {free.map(f => <PlanFeature key={f}>{f}</PlanFeature>)}
                </ul>

                <Link href="/inloggen"
                  className="btn-3d block rounded-[14px] py-3.5 text-center text-sm font-bold">{tr("components.landing.LandingPage.gratis-beginnen")}</Link>
              </div>
            </FadeUp>

            <FadeUp className="h-full">
              <div
                className="relative flex h-full flex-col overflow-hidden rounded-[20px] p-8 max-md:p-6"
                style={{ backgroundColor: T.tealDark, boxShadow: "0 6px 0 #0a4f49" }}
              >
                <div className="absolute -top-px left-8 max-md:left-6">
                  <span className="text-[11px] font-bold px-3 py-1 rounded-b-lg bg-white" style={{ color: T.tealDark }}>{tr("components.landing.LandingPage.meest-populair")}</span>
                </div>

                <p className="mt-3 text-[0.6875rem] font-bold uppercase" style={{ color: "#CCFBF1", letterSpacing: "0.16em" }}>{tr("components.landing.LandingPage.pro")}</p>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight text-white">
                    {euro(PLANS.weekly.amountCents)}
                  </span>
                  <span className="text-sm" style={{ color: "#CCFBF1" }}>{tr("components.landing.LandingPage.week")}</span>
                </div>
                {/* Both amounts come from lib/pricing, which is what Stripe is
                    actually charged against, and both name their own billing
                    period - the price-indication rules do not allow one tariff
                    to be quoted through the other's period. */}
                <p className="mt-2 text-xs" style={{ color: "#CCFBF1" }}>{rich(tr("components.landing.LandingPage.of-per-jaar"), { amountCents: euro(PLANS.annual.amountCents) })}</p>

                <ul className="mt-7 mb-8 space-y-3 flex-1">
                  {pro.map(f => <PlanFeature key={f} dark>{f}</PlanFeature>)}
                </ul>

                <Link href="/abonnement"
                  className="btn-3d-white block rounded-[14px] py-3.5 text-center text-sm font-bold"
                  style={{ ["--edge" as string]: "#99F6E4" }}>{tr("components.landing.LandingPage.pro-proberen")}</Link>
              </div>
            </FadeUp>
          </div>

          <FadeUp className="mt-8 text-center">
            <p className="text-sm leading-relaxed text-pretty" style={{ color: T.muted }}>{tr("components.landing.LandingPage.wat-u-zonder-abonnement-kunt-gebruiken")}{" "}
              <InlineLink href="/bijbelstudie/gratis">{tr("components.landing.LandingPage.gratis-bijbelstudie")}</InlineLink>.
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
          <SectionHeader label={tr("components.landing.LandingPage.over-bijbelstudie")} title={tr("components.landing.LandingPage.bijbelstudie-online-en-in-de-app-2")} />
          <FadeUp className="space-y-5 text-pretty">
            <p style={{ color: "var(--lp-body)", fontSize: "1rem", lineHeight: 1.75 }}>{tr("components.landing.LandingPage.bijbelstudie-is-een-nederlands-platform-voor")}</p>
            <p style={{ color: "var(--lp-body)", fontSize: "1rem", lineHeight: 1.75 }}>{tr("components.landing.LandingPage.je-gebruikt-bijbelstudie-in-de-browser")}</p>
            <p style={{ color: "var(--lp-body)", fontSize: "1rem", lineHeight: 1.75 }}>{tr("components.landing.LandingPage.nog-nooit-een-bijbelstudie-gedaan-in")}{" "}
              <InlineLink href="/bijbelstudie">{tr("components.landing.LandingPage.bijbelstudie-wat-het-is-en-hoe")}</InlineLink>{" "}{tr("components.landing.LandingPage.lees-je-welke-methoden-er-zijn")}<InlineLink href="/studies">{tr("components.landing.LandingPage.begeleide-bijbelstudies")}</InlineLink>{tr("components.landing.LandingPage.of-zoek-een-boek-op-in")}{" "}
              <InlineLink href="/bijbelboeken">{tr("components.landing.LandingPage.alle-66-bijbelboeken")}</InlineLink>.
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
          <SectionHeader label="FAQ" title={tr("components.landing.LandingPage.veelgestelde-vragen-over-bijbelstudie")} />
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
            <p className="text-sm" style={{ color: T.muted }}>{tr("components.landing.LandingPage.staat-uw-vraag-er-niet-bij")}{" "}
              <InlineLink href="/help">{tr("components.landing.LandingPage.helpcentrum")}</InlineLink>{tr("components.landing.LandingPage.of")}{" "}
              <InlineLink href="/contact">{tr("components.landing.LandingPage.neem-contact-op")}</InlineLink>.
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
              <p className="text-[0.6875rem] font-bold uppercase" style={{ color: "#CCFBF1", letterSpacing: "0.16em" }}>{tr("components.landing.LandingPage.begin-vandaag-nog")}</p>
              <h2
                className="mt-6 font-extrabold text-balance"
                style={{ fontSize: TYPE.h2, lineHeight: 1.15, letterSpacing: "-0.02em" }}
              >{tr("components.landing.LandingPage.klaar-om-de-bijbel-te-bestuderen")}</h2>
              <p className="mt-4 text-pretty" style={{ fontSize: TYPE.lead, lineHeight: 1.65 }}>{tr("components.landing.LandingPage.maak-in-minder-dan-een-minuut")}</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/inloggen"
                  className="btn-3d inline-flex items-center justify-center gap-2 rounded-[14px] px-8 py-3.5 font-bold"
                  style={{ ["--edge" as string]: "#0a4f49" }}>{tr("components.landing.LandingPage.gratis-beginnen")}<ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#faq"
                  className="btn-3d-line inline-flex items-center justify-center gap-2 rounded-[14px] px-8 py-3.5 font-bold">{tr("components.landing.LandingPage.meer-informatie")}</Link>
              </div>
              <p className="mt-6 text-xs">{tr("components.landing.LandingPage.gratis-te-gebruiken-bijbel-lezen-blijft")}</p>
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
