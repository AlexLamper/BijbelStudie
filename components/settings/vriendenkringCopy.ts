import { tr } from "../../lib/i18n";
/**
 * The Dutch copy of the Vriendenkring settings panel, in one place.
 *
 * Here rather than inline in the JSX for two reasons. These sentences are the
 * product's privacy promise in words - what is findable, what gets published,
 * what stays private - so they are worth reviewing as a block instead of
 * hunting through a component. And a test can then hold them to the promise
 * (tests/vriendenkringSettingsCopy.test.ts) without rendering React, which
 * this repo's vitest setup (environment: node) cannot do.
 *
 * On findability. `discoverable` defaults to ON: every account can be found by
 * name by any signed-in reader (GET /api/v1/friends/people, search and browse)
 * and, separately, through hashed contact matching. A person in those results
 * shows name, profile photo and mutual-friend count, nothing else. Switching it
 * off hides the account from search, browse and contact matching alike;
 * invite links and codes keep working. The privacy policy
 * (app/privacybeleid/page.tsx) says the same - change both together.
 *
 * On the three autoShare switches. Only `milestones` is read by the server
 * today (`postMilestone` in lib/friends/service.ts); `createPost` - the share
 * actions on the daily verse and on a note - checks nothing, because those are
 * always an explicit choice. So `verses` and `notes` are permission given in
 * advance for automatic sharing that does not exist yet, and the footnote says
 * exactly that rather than letting two switches imply a behaviour that is not
 * there. Notes in particular: nothing but a note the reader shared by hand
 * ever reaches the kring, with either switch in either position.
 */

export const VRIENDENKRING_SECTION = {
  title: tr("components.settings.vriendenkringCopy.vriendenkring"),
  subtitle: tr("components.settings.vriendenkringCopy.wie-je-kan-vinden-en-wat"),
} as const;

export const DISCOVERABLE_COPY = {
  label: tr("components.settings.vriendenkringCopy.vindbaar-voor-andere-lezers"),
  hint:
    tr("components.settings.vriendenkringCopy.hiermee-kunnen-andere-bijbelstudie-lezers-je") +
    tr("components.settings.vriendenkringCopy.iemand-die-je-telefoonnummer-of-e") +
    tr("components.settings.vriendenkringCopy.profielfoto-en-kunnen-je-een-vriendschapsverzoek") +
    tr("components.settings.vriendenkringCopy.vindt-niemand-je-zo-via-een") +
    tr("components.settings.vriendenkringCopy.dit-staat-los-van-het-lezen") +
    tr("components.settings.vriendenkringCopy.contacten-zoeken-kan-alleen-in-de"),
} as const;

export const PUBLIC_POSTS_COPY = {
  label: tr("components.settings.vriendenkringCopy.openbaar-delen"),
  hint:
    tr("components.settings.vriendenkringCopy.hiermee-komt-wat-je-deelt-ook") +
    tr("components.settings.vriendenkringCopy.kring-zitten-het-kunnen-zien-liken") +
    tr("components.settings.vriendenkringCopy.je-deelt-alleen-voor-je-vrienden") +
    tr("components.settings.vriendenkringCopy.over-wie-jou-kan-vinden-dit") +
    tr("components.settings.vriendenkringCopy.berichten-die-er-al-staan-verdwijnen"),
} as const;

export const AUTO_SHARE_COPY = {
  milestones: {
    label: tr("components.settings.vriendenkringCopy.mijlpalen"),
    hint:
      tr("components.settings.vriendenkringCopy.maak-je-een-studie-af-haal") +
      tr("components.settings.vriendenkringCopy.dat-als-bericht-in-je-kring"),
  },
  verses: {
    label: tr("components.settings.vriendenkringCopy.tekst-van-de-dag"),
    hint:
      tr("components.settings.vriendenkringCopy.je-toestemming-om-de-tekst-van") +
      tr("components.settings.vriendenkringCopy.en-de-tekst-zelf-nooit-wat"),
  },
  notes: {
    label: tr("components.settings.vriendenkringCopy.notities"),
    hint:
      tr("components.settings.vriendenkringCopy.je-toestemming-om-een-notitie-namens") +
      tr("components.settings.vriendenkringCopy.prive-alleen-een-notitie-die-je") +
      tr("components.settings.vriendenkringCopy.ziet-is-een-kopie-pas-je"),
  },
} as const;

export const AUTO_SHARE_FOOTNOTE =
  tr("components.settings.vriendenkringCopy.vandaag-plaatst-alleen-mijlpalen-vanzelf-iets") +
  tr("components.settings.vriendenkringCopy.notitie-komt-er-alleen-in-als") +
  tr("components.settings.vriendenkringCopy.schakelaars-aan");

export const FORGET_CONTACTS_COPY = {
  label: tr("components.settings.vriendenkringCopy.vergeet-mijn-contactgegevens"),
  hint:
    tr("components.settings.vriendenkringCopy.de-app-bewaart-een-versleutelde-afdruk") +
    tr("components.settings.vriendenkringCopy.mensen-die-je-al-kennen-je") +
    tr("components.settings.vriendenkringCopy.meldingen-als-iemand-lid-wordt-hiermee") +
    tr("components.settings.vriendenkringCopy.vinden-via-contacten-werkt-daarna-niet"),
  action: tr("components.settings.vriendenkringCopy.vergeten"),
  confirmTitle: tr("components.settings.vriendenkringCopy.je-contactgegevens-vergeten"),
  confirmBody:
    tr("components.settings.vriendenkringCopy.we-verwijderen-de-versleutelde-afdruk-van") +
    tr("components.settings.vriendenkringCopy.uit-je-contacten-je-vrienden-en") +
    tr("components.settings.vriendenkringCopy.vinden-je-hierna-niet-meer-in"),
  confirmAction: tr("components.settings.vriendenkringCopy.ja-vergeet-ze"),
  done: tr("components.settings.vriendenkringCopy.je-contactgegevens-zijn-verwijderd"),
} as const;

/**
 * "Melding als een contact lid wordt" - whether the app may keep the reader's
 * address book as hashes, to tell them when somebody in it joins
 * (lib/friends/contactAlerts.ts). The book is only ever sent by the app, which
 * a browser cannot be, so on the website this is the off switch and the
 * honest description of what is kept.
 */
export const CONTACT_ALERTS_COPY = {
  label: tr("components.settings.vriendenkringCopy.melding-als-een-contact-lid-wordt"),
  hint:
    tr("components.settings.vriendenkringCopy.de-app-bewaart-dan-versleutelde-codes") +
    tr("components.settings.vriendenkringCopy.nooit-de-namen-of-nummers-zelf") +
    tr("components.settings.vriendenkringCopy.dan-krijg-je-een-melding-hooguit") +
    tr("components.settings.vriendenkringCopy.meteen-weg"),
} as const;

export const BLOCKED_COPY = {
  heading: tr("components.settings.vriendenkringCopy.geblokkeerd"),
  hint:
    tr("components.settings.vriendenkringCopy.wie-je-blokkeert-verdwijnt-uit-je") +
    tr("components.settings.vriendenkringCopy.niemand-krijgt-bericht-dat-je-dit") +
    tr("components.settings.vriendenkringCopy.geen-vrienden-daarvoor-nodigen-jullie-elkaar"),
  empty: tr("components.settings.vriendenkringCopy.je-hebt-niemand-geblokkeerd"),
  unblock: tr("components.settings.vriendenkringCopy.blokkade-opheffen"),
} as const;

/** The same sentence on both clients, so a block reads the same everywhere. */
export const BLOCK_CONFIRM_COPY = {
  body:
    tr("components.settings.vriendenkringCopy.jullie-verdwijnen-uit-elkaars-kring-en") +
    tr("components.settings.vriendenkringCopy.je-kunt-de-blokkade-later-opheffen") +
    tr("components.settings.vriendenkringCopy.komt-daar-niet-mee-terug-daarvoor"),
  action: tr("components.settings.vriendenkringCopy.blokkeren"),
} as const;

/** Names the person, because "deze persoon" in a dialog is one guess too many. */
export function blockConfirmTitle(name: string): string {
  return tr("components.settings.vriendenkringCopy.blokkeren-2", { name: name || tr("components.settings.vriendenkringCopy.deze-persoon") });
}
