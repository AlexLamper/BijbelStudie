'use client';

import { tr } from "../../lib/i18n";
import { Btn } from '../kit/Btn';

/** Everyone takes part: a button to step out, and one to come back. The caller holds the value. */
export default function ParticipateRow({
  on,
  busy = false,
  failed = false,
  onChange,
}: {
  on: boolean;
  busy?: boolean;
  failed?: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <div className="bs-row">
      <div className="min-w-0 flex-1">
        <div className="font-bold text-ink">{tr("components.ranking.ParticipateRow.ranglijst")}</div>
        <p className="bs-meta mt-px">{on ? tr("components.ranking.ParticipateRow.anderen-zien-je-naam-je-xp") : tr("components.ranking.ParticipateRow.je-doet-niet-mee")}</p>
        {failed && (
          <p role="alert" className="mt-1 text-[13px] text-danger">{tr("components.ranking.ParticipateRow.opslaan-lukte-niet-probeer-het-opnieuw")}</p>
        )}
      </div>
      <Btn kind="s" size="sm" className="flex-none" disabled={busy} onClick={() => onChange(!on)}>
        {on ? tr("components.ranking.ParticipateRow.niet-meer-meedoen") : tr("components.ranking.ParticipateRow.weer-meedoen")}
      </Btn>
    </div>
  );
}
