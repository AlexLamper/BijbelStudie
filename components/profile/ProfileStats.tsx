import { tr } from "../../lib/i18n";
import { StreakFlame } from "../kit/StreakIcons"

/** The four number cards under the profile card. Null while loading. */
export default function ProfileStats({
  streak,
  badges,
  badgeTotal,
  lessons,
  studies,
}: {
  streak: number | null
  badges: number | null
  badgeTotal: number
  lessons: number | null
  studies: number | null
}) {
  const cards = [
    { label: tr("components.profile.ProfileStats.leesreeks"), value: streak, unit: streak === 1 ? tr("components.profile.ProfileStats.dag-op-rij") : tr("components.profile.ProfileStats.dagen-op-rij"), flame: true },
    { label: tr("components.profile.ProfileStats.beloningen"), value: badges, unit: tr("components.profile.ProfileStats.van", { total: badgeTotal }) },
    { label: tr("components.profile.ProfileStats.lessen-afgerond"), value: lessons },
    { label: tr("components.profile.ProfileStats.studies-afgerond"), value: studies },
  ]
  return (
    <section aria-label={tr("components.profile.ProfileStats.je-cijfers")} className="pr-stats">
      {cards.map(card => (
        <div key={card.label} className="bs-card !px-4 !py-3.5">
          <div className="flex h-5 items-center gap-2">
            <span className="bs-meta bs-trunc flex-1 font-semibold">{card.label}</span>
            {card.flame && <StreakFlame size={20} />}
          </div>
          <div className="mt-1.5 whitespace-nowrap">
            <b className="bs-h1 bs-num text-ink">{card.value ?? "-"}</b>
            {card.unit && card.value !== null && <span className="bs-meta ml-[5px]">{card.unit}</span>}
          </div>
        </div>
      ))}
    </section>
  )
}
