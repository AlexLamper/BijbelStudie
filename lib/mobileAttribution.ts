import { tr } from "./i18n";
import { BIBLE_ATTRIBUTIONS } from './bible-attribution';
import { OWN_BIBLES } from './i18n/content';
import {
  OPENBIBLE_CROSSREF_ATTRIBUTION,
  OPENBIBLE_CROSSREF_ATTRIBUTION_SHORT,
  STEPBIBLE_ATTRIBUTION,
} from './mobileLicensing';

/**
 * Attribution shown in the mobile app under every chapter.
 *
 * Kept separate from `lib/bible-attribution.ts` on purpose: that file drives
 * the website and currently renders nothing for public-domain translations.
 * Adding entries there would change what the website shows. The App Store
 * review team does look for provenance on scripture apps (guideline 5.2), so
 * mobile states it for every source, public domain included.
 */
const MOBILE_BIBLE_ATTRIBUTION: Record<string, string> = {
  ...Object.fromEntries(OWN_BIBLES.map((b) => [b.id, `${b.name} - ${tr("lib.mobileAttribution.publiek-domein").toLowerCase()}`])),
  statenvertaling: tr("lib.mobileAttribution.statenvertaling-1637-publiek-domein"),
  // Contractually fixed by the Nederlands-Vlaams Bijbelgenootschap and shared
  // with the website so the two can never drift: reproduce EXACTLY, no dash
  // normalisation, no added year, no reworded licence note.
  nbg51: BIBLE_ATTRIBUTIONS.nbg51,
  // Licensed (Stichting HSV), shared with the website for the same reason.
  hsv: BIBLE_ATTRIBUTIONS.hsv,
  heilige_schrift_1917: tr("lib.mobileAttribution.de-heilige-schrift-1917-publiek-domein"),
  canisiusbijbel:
    tr("lib.mobileAttribution.canisiusbijbel-1939-publiek-domein-bron-ebible"),
  kjv: tr("lib.mobileAttribution.king-james-version-1611-publiek-domein"),
  asv: tr("lib.mobileAttribution.american-standard-version-1901-publiek-domein"),
  web: tr("lib.mobileAttribution.world-english-bible-publiek-domein"),
  geneva: tr("lib.mobileAttribution.geneva-bible-1599-publiek-domein"),
  coverdale: tr("lib.mobileAttribution.coverdale-bible-1535-publiek-domein"),
};

const MOBILE_COMMENTARY_ATTRIBUTION: Record<string, string> = {
  kanttekeningen:
    tr("lib.mobileAttribution.kanttekeningen-van-de-statenvertaling-1637-tekst")
    + 'publiek domein; digitalisering OpenVertaling (openvertaling.nl), CC0 1.0',
  matthew_henry_nl: tr("lib.mobileAttribution.matthew-henry-1662-1714-publiek-domein"),
  dachsel: tr("lib.mobileAttribution.karl-august-dachsel-1818-1893-publiek"),
  calvijn_nl:
    tr("lib.mobileAttribution.johannes-calvijn-1509-1564-vertaald-uit")
    + 'editie (Calvin Translation Society); vertaling in uitvoering',
  // The only commentary in the app that is not public domain, so this line is
  // the copyright notice rather than a provenance note. Reproduce as written.
  kingcomments_nl:
    tr("lib.mobileAttribution.kingcomments-ger-de-koning-stichting-titus")
    + tr("lib.mobileAttribution.met-toestemming-gebruikt"),
};

export function mobileBibleAttribution(versionId: string): string {
  return MOBILE_BIBLE_ATTRIBUTION[versionId] ?? tr("lib.mobileAttribution.publiek-domein");
}

export function mobileCommentaryAttribution(commentaryId: string): string {
  return MOBILE_COMMENTARY_ATTRIBUTION[commentaryId] ?? tr("lib.mobileAttribution.publiek-domein");
}

export function mobileOriginalAttribution(): string {
  return STEPBIBLE_ATTRIBUTION;
}

/**
 * CC BY credit for the cross-reference data.
 *
 * `short` is the default because the one caller today is the v1 chapter
 * response, which the app renders as a sheet footer where the long notice
 * would wrap to four lines. Both strings live in `mobileLicensing.ts` and the
 * website imports the same constants, so app and web can never drift into two
 * differently worded credits for the same licence.
 */
export function mobileCrossRefAttribution(form: 'short' | 'long' = 'short'): string {
  return form === 'long'
    ? OPENBIBLE_CROSSREF_ATTRIBUTION
    : OPENBIBLE_CROSSREF_ATTRIBUTION_SHORT;
}
