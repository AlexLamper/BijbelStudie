'use client';

import { useState } from 'react';
import { Switch } from '../ui/switch';
import { useProgressTree } from '../../hooks/useProgressTree';

/**
 * "Openbaar profiel" under Instellingen > Account. Opt-in, and the hint says
 * exactly what the page shows, because the default is that nobody sees anything.
 *
 * The row shape is the settings page's own: label and hint on the left, control
 * flush right, one hairline between rows.
 */

/**
 * The design's toggle: a 46 x 27 track with a 21 px knob, teal when on and
 * `line-strong` when off (design_handoff_web/PAGES.md §8). The shared Switch is
 * 44 x 24 with a 20 px knob and its own theme tokens, so the size and both
 * states are set here; the travel follows from the box (46 - 6 - 21 = 19).
 */
const TOGGLE =
  'h-[27px] w-[46px] border-0 px-[3px] data-[state=checked]:bg-teal data-[state=unchecked]:bg-line-strong focus-visible:ring-teal focus-visible:ring-offset-0 [&>span]:h-[21px] [&>span]:w-[21px] [&>span]:bg-white [&>span]:shadow-none [&>span[data-state=checked]]:translate-x-[19px]';

/** One row of the settings page, repeated here so the columns line up. */
const ROW =
  'flex flex-col gap-2.5 py-[14px] first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-8';

export default function PublicProfileSection() {
  const { data, loading, setPublicProfile } = useProgressTree();
  const prefs = data?.levensboom;
  // The same condition the page itself uses (isPublicTree in lib/progressTree/summary.ts):
  // an account that hid everything in an older version has no public page.
  const isPublic = Boolean(prefs?.publicProfile) && !prefs?.disabled;
  const [copied, setCopied] = useState(false);

  const share = async () => {
    if (!prefs) return;
    const url = `${window.location.origin}/gebruiker/${prefs.seed}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* the link is visible below either way */
    }
  };

  return (
    <div className="divide-y divide-line-soft">
      <div id="instelling-openbaar-profiel" className={`${ROW} scroll-mt-6`}>
        <div className="min-w-0 sm:max-w-[26rem]">
          <p className="text-[14.5px] text-ink">Openbaar profiel</p>
          <p className="mt-[3px] text-[12px] leading-relaxed text-ink-faint">
            Een pagina met je voornaam, je niveau en je badges. Nooit je e-mail, reeks of leesgeschiedenis.
          </p>
        </div>
        <div className="flex flex-shrink-0 items-center sm:justify-end">
          <Switch
            checked={isPublic}
            disabled={loading || !prefs}
            onCheckedChange={(value) => void setPublicProfile(value)}
            aria-label="Openbaar profiel"
            className={TOGGLE}
          />
        </div>
      </div>

      {/* The address of that page, in a row of its own so it lines up. */}
      {isPublic && prefs && (
        <div className={ROW}>
          <div className="min-w-0 sm:max-w-[26rem]">
            <p className="text-[14.5px] text-ink">Je openbare adres</p>
            <p className="mt-[3px] text-[12px] leading-relaxed text-ink-faint">
              Alleen wie deze link heeft, vindt de pagina.
            </p>
          </div>
          <div className="flex min-w-0 flex-shrink-0 flex-wrap items-center gap-x-3 gap-y-1.5 sm:justify-end">
            <code className="truncate rounded border border-line bg-line-soft px-2 py-1 text-[11px] text-ink-body">
              /gebruiker/{prefs.seed}
            </code>
            <button
              type="button"
              onClick={() => void share()}
              className="text-[12.5px] font-semibold text-teal dark:text-teal-400 underline-offset-4 transition-colors hover:underline"
            >
              {copied ? 'Gekopieerd' : 'Kopieer link'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
