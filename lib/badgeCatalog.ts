import { tr } from "./i18n";
/**
 * The names behind the badge ids.
 *
 * `lib/gamification.ts` awards ids - `completed10`, `streak30` - and those ids
 * were reaching the reader verbatim: the end-of-lesson card rendered
 * `summary.newBadges` straight into a chip, so finishing a tenth study
 * congratulated you with the word "completed10". Ids are storage, not copy.
 *
 * Descriptions are the same strings the profile page has always shown in its
 * tooltips, kept here so the two surfaces cannot drift apart.
 */
export interface BadgeMeta {
  /** Short name, shown on a chip. */
  label: string;
  /** What earns it, shown in a tooltip or under the label. */
  description: string;
}

export const BADGE_META: Record<string, BadgeMeta> = {
  streak30: { label: tr("lib.badgeCatalog.dagenreeks", { n: 30 }), description: tr("lib.badgeCatalog.30-dagen-op-rij") },
  streak60: { label: tr("lib.badgeCatalog.dagenreeks", { n: 60 }), description: tr("lib.badgeCatalog.60-dagen-op-rij") },
  streak90: { label: tr("lib.badgeCatalog.dagenreeks", { n: 90 }), description: tr("lib.badgeCatalog.90-dagen-op-rij") },
  streak120: { label: tr("lib.badgeCatalog.dagenreeks", { n: 120 }), description: tr("lib.badgeCatalog.120-dagen-op-rij") },
  verified: { label: tr("lib.badgeCatalog.geverifieerd"), description: tr("lib.badgeCatalog.geverifieerd-account") },
  contributor: { label: tr("lib.badgeCatalog.bijdrager"), description: tr("lib.badgeCatalog.bijdrage-aan-een-studie") },
  completed1: { label: tr("lib.badgeCatalog.eerste-studie-af"), description: tr("lib.badgeCatalog.1-studie-voltooid") },
  completed5: { label: tr("lib.badgeCatalog.vijf-studies-af"), description: tr("lib.badgeCatalog.studies-voltooid", { n: 5 }) },
  completed10: { label: tr("lib.badgeCatalog.tien-studies-af"), description: tr("lib.badgeCatalog.studies-voltooid", { n: 10 }) },
  bibleyear: { label: tr("lib.badgeCatalog.hele-bijbel-gelezen"), description: tr("lib.badgeCatalog.bijbel-in-een-jaar-voltooid") },
  points100: { label: '100 XP', description: tr("lib.badgeCatalog.xp-verdiend", { n: 100 }) },
  points500: { label: '500 XP', description: tr("lib.badgeCatalog.xp-verdiend", { n: 500 }) },
  points1000: { label: '1000 XP', description: tr("lib.badgeCatalog.xp-verdiend", { n: 1000 }) },
  premium: { label: tr("lib.badgeCatalog.pro-lid"), description: tr("lib.badgeCatalog.pro-abonnement") },
  invite: { label: tr("lib.badgeCatalog.uitnodiger"), description: tr("lib.badgeCatalog.een-vriend-uitgenodigd") },
  commenter: { label: tr("lib.badgeCatalog.deelnemer"), description: tr("lib.badgeCatalog.een-bericht-geplaatst") },
  profilepic: { label: tr("lib.badgeCatalog.profielfoto"), description: tr("lib.badgeCatalog.profielfoto-ingesteld") },
  firstlesson: { label: tr("lib.badgeCatalog.eerste-les"), description: tr("lib.badgeCatalog.eerste-les-bestudeerd") },
  tester: { label: tr("lib.badgeCatalog.betatester"), description: tr("lib.badgeCatalog.betatester") },
  anniversary: { label: tr("lib.badgeCatalog.een-jaar-lid"), description: tr("lib.badgeCatalog.een-jaar-lid-2") },
};

/**
 * Never returns an id. An unknown badge - one awarded by a newer server than
 * this client - falls back to a generic word rather than leaking the slug.
 */
export function badgeLabel(id: string): string {
  return BADGE_META[id]?.label ?? tr("lib.badgeCatalog.nieuwe-badge");
}

export function badgeDescription(id: string): string {
  return BADGE_META[id]?.description ?? tr("lib.badgeCatalog.nieuwe-badge-verdiend");
}
