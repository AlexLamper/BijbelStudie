import { tr, rich } from "../../lib/i18n";
import Link from "next/link"
import { BrandIcon } from "../ui/BrandIcon"
import CookieSettingsButton from "../ui/CookieSettingsButton"
import { APP_STORE_URL, PLAY_STORE_URL } from "../../lib/appStore"
import { AL_DESIGN, FAMILY_PRODUCTS } from "../../lib/family"
import { BRAND } from "../../lib/i18n/brand";
import { HAS_IMPRINT, HAS_SISTER_PRODUCTS } from "../../lib/i18n/content";

/**
 * Labels are inline rather than pulled through i18next. The site ships one
 * language (`languages = ["nl"]`), and this footer renders on the landing page
 * and on every content page - so `useTranslation` was dragging i18next, the
 * language detector, the resource backend and react-cookie onto the critical
 * path of the most-crawled routes in order to look up fourteen Dutch strings.
 */
/**
 * Link colour. #9CA3AF on #232325 clears 4.5:1; the hover target is plain
 * white, so the state change is a real contrast step rather than a tint.
 * Dark mode uses a lighter grey; both values are set on the <footer> itself.
 */
const FOOTER_MUTED = "var(--footer-muted)"

/**
 * `frame` replaces the centred container with the caller's own horizontal
 * frame, as on Header: ContentShell passes its full-width CONTENT_FRAME so the
 * footer lines up with the content pages above it.
 */
export function Footer({ frame }: { frame?: string } = {}) {
  return (
    <footer className="[--footer-muted:#9CA3AF] dark:[--footer-muted:#E5E7EB]" style={{ backgroundColor: "#232325", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      {/* Matches the landing page's shell exactly, so the footer's outer margin
          lines up with every section above it instead of sitting 1rem wider. */}
      <div className={`${frame ?? "mx-auto w-full max-w-6xl xl:max-w-[76rem] px-5 sm:px-6 lg:px-8"} py-16 lg:py-20`}>

        {/* Main grid. The footer mostly sells the product, not the reading
            material around it; the reference pages are linked from the copy
            that is about them. A few links into that material survive on
            purpose (/bijbelstudie, /bijbelboeken, /bijbel-over): see the
            notes beside them.

            The brand column is given more room than the three link columns:
            link lists are short words and read fine narrow, the sentence
            underneath the logo does not. */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">

          {/* Brand column */}
          <div className="space-y-4">
            {/* The footer is #1F2937 in both themes, so the wordmark stays white. */}
            <Link href="/" className="inline-flex items-center gap-2" aria-label={tr("components.landing.footer.bijbelstudie")}>
              <BrandIcon
                alt={tr("components.landing.footer.bijbelstudie")}
                size={26}
                className="h-[26px] w-[26px]"
              />
              <span className="text-base font-bold tracking-tight text-white">{BRAND.mark[0]}<span style={{ color: "#2DD4BF" }}>{BRAND.mark[1]}</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed" style={{ color: FOOTER_MUTED }}>{tr("components.landing.footer.bijbelstudie-bijbelstudie-online-en-in-de")}</p>
          </div>

          {/* About */}
          <div className="space-y-4">
            <h3 className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-white">
              {tr("components.landing.footer.over-bijbelstudie")}
            </h3>
            <ul className="space-y-3">
              {[
                // These three used to point at "/#about", "/#features" and
                // "/#pricing" - anchors that never existed on the landing
                // page (its real section ids are "in-actie", "prijzen" and
                // "faq"; there is no "about" section at all), so they were
                // dead links that just landed on "/". "Over ons" is dropped
                // rather than repointed - there is no about-us content
                // anywhere on the site to send it to.
                { href: "/#in-actie", label: tr("components.landing.footer.functies") },
                { href: "/#prijzen",  label: tr("components.landing.footer.prijzen") },
                { href: "/#faq",      label: "FAQ" },
                { href: "/studies",   label: tr("components.landing.footer.begeleide-studies") },
                // The guide for the head term, from every page. The homepage
                // is the brand's answer to "bijbelstudie"; /bijbelstudie is
                // the "how do I do one" answer, and a sitewide link with a
                // descriptive anchor is the floor of internal links it gets.
                { href: "/bijbelstudie", label: tr("components.landing.footer.hoe-doe-je-een-bijbelstudie") },
                // The footer's one link into the reference cluster. A sitemap
                // entry only tells Google a URL exists; it passes no authority
                // and no anchor text. The cluster's real links now come from
                // running copy - the landing page's lesson and pricing
                // sections, the study pages' book links, /help - and from the
                // content pages' own header (components/landing/navbar.tsx),
                // which is why the footer can keep selling the product. This
                // line stays as the sitewide floor: Google weighs boilerplate
                // links lightly, but it is the one that is on every page.
                { href: "/bijbelboeken", label: tr("components.landing.footer.bijbelboeken") },
                // Same reasoning for the second reference cluster: the topic
                // hub, whose question is itself a search ("wat zegt de Bijbel").
                { href: "/bijbel-over", label: tr("components.landing.footer.wat-zegt-de-bijbel") },
                // The store listings, so every page links the site to its two
                // apps (the same URLs as the Organization's sameAs).
                { href: APP_STORE_URL, label: tr("components.landing.footer.bijbelstudie-app-voor-iphone") },
                ...(PLAY_STORE_URL ? [{ href: PLAY_STORE_URL, label: tr("components.landing.footer.bijbelstudie-app-voor-android") }] : []),
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: FOOTER_MUTED }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-white">
              {tr("components.landing.footer.ondersteuning")}
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/inloggen",   label: tr("components.landing.footer.inloggen") },
                { href: "/registreren", label: tr("components.landing.footer.registreren") },
                { href: "/help",          label: tr("components.landing.footer.help") },
                { href: "/contact",       label: tr("components.landing.footer.contact") },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: FOOTER_MUTED }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h3 className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-white">
              {tr("components.landing.footer.juridisch")}
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/privacybeleid",   label: tr("components.landing.footer.privacybeleid") },
                { href: "/algemene-voorwaarden", label: tr("components.landing.footer.servicevoorwaarden") },
                { href: "/account-verwijderen", label: tr("components.landing.footer.account-verwijderen") },
                ...(HAS_IMPRINT ? [
                  { href: "/impressum", label: tr("components.landing.footer.impressum") },
                  { href: "/kuendigen", label: tr("components.landing.footer.abonnement-opzeggen") },
                  { href: "/widerruf", label: tr("components.landing.footer.overeenkomst-herroepen") },
                ] : []),
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href}
                    className="text-sm transition-colors hover:text-white"
                    style={{ color: FOOTER_MUTED }}>
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton
                  className="text-left text-sm transition-colors hover:text-white"
                  style={{ color: FOOTER_MUTED }}
                />
              </li>
            </ul>
          </div>
        </div>

        {/* The AL Design family: the sister products with what they are for,
            and the maker. Plain crawlable <a> links without nofollow, so the
            sites read as one publisher (lib/family.ts holds the shared copy). */}
        <div className="mt-14 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {HAS_SISTER_PRODUCTS && <><h3 className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-white">{tr("components.landing.footer.meer-van-al-design")}</h3>
          <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-3xl">
            {FAMILY_PRODUCTS.map(({ name, url, description }) => (
              <li key={url}>
                <a href={url} rel="noopener"
                  className="text-sm font-semibold text-white transition-colors hover:text-[#2DD4BF]">
                  {name}
                </a>
                <p className="mt-1 text-xs leading-relaxed" style={{ color: FOOTER_MUTED }}>
                  {description}
                </p>
              </li>
            ))}
          </ul></>}
          <p className="mt-5 text-xs" style={{ color: FOOTER_MUTED }}>{rich(tr("components.landing.footer.een-product-van"), { a: <a href={AL_DESIGN.url} rel="noopener"
              className="font-semibold transition-colors hover:text-white" style={{ color: FOOTER_MUTED }}>
              {AL_DESIGN.name}
            </a> })}
          </p>
        </div>

        {/* Bottom bar: the copyright on the left, the maker on the right. */}
        <div className="mt-8 flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <p className="text-xs" style={{ color: FOOTER_MUTED }}>{rich(tr("components.landing.footer.bijbelstudie-alle-rechten-voorbehouden"), { fullYear: new Date().getFullYear() })}</p>
          <p className="text-xs" style={{ color: FOOTER_MUTED }}>{rich(tr("components.landing.footer.gemaakt-door"), { span: <span style={{ color: "#2DD4BF" }}>{tr("components.landing.footer.alex-lamper")}</span> })}
          </p>
        </div>
      </div>
    </footer>
  )
}
