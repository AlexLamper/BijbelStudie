'use client';

/** "Meedoen aan de ranglijst" with its switch. The caller holds the value. */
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
        <div className="font-bold text-ink">Meedoen aan de ranglijst</div>
        <p className="bs-meta mt-px">Anderen zien je naam en je XP.</p>
        {failed && (
          <p role="alert" className="mt-1 text-[13px] text-danger">
            Opslaan lukte niet. Probeer het opnieuw.
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Meedoen aan de ranglijst"
        disabled={busy}
        onClick={() => onChange(!on)}
        className={on ? 'bs-switch bs-on' : 'bs-switch'}
      />
    </div>
  );
}
