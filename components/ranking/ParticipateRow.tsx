'use client';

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
        <div className="font-bold text-ink">Ranglijst</div>
        <p className="bs-meta mt-px">{on ? 'Anderen zien je naam, je XP en of je Pro hebt.' : 'Je doet niet mee.'}</p>
        {failed && (
          <p role="alert" className="mt-1 text-[13px] text-danger">
            Opslaan lukte niet. Probeer het opnieuw.
          </p>
        )}
      </div>
      <Btn kind="s" size="sm" className="flex-none" disabled={busy} onClick={() => onChange(!on)}>
        {on ? 'Niet meer meedoen' : 'Weer meedoen'}
      </Btn>
    </div>
  );
}
