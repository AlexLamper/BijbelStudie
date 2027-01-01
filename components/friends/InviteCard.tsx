import { tr } from "../../lib/i18n";
import { InviteFields } from "./InviteFields"

/** "Nodig vrienden uit" in the side column. */
export function InviteCard({ onJoined }: { onJoined?: () => void }) {
  return (
    <section className="bs-card">
      <h2 className="bs-h3 mb-2.5 text-ink">{tr("components.friends.InviteCard.nodig-vrienden-uit")}</h2>
      <InviteFields onJoined={onJoined} />
    </section>
  )
}
