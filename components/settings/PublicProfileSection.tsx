'use client';

import { tr, rich } from "../../lib/i18n";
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

/** One row of the settings page, repeated here so the columns line up. */
const ROW =
  'flex items-center justify-between gap-6 py-[14px] last:pb-1 max-sm:flex-wrap';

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
    <div className="bs-rows">
      <div id="instelling-openbaar-profiel" className={`${ROW} scroll-mt-6`}>
        <div className="min-w-0 max-w-[620px] flex-1">
          <p className="font-semibold text-ink">{tr("components.settings.PublicProfileSection.openbaar-profiel")}</p>
          <p className="bs-meta mt-0.5">{tr("components.settings.PublicProfileSection.een-pagina-met-je-voornaam-je")}</p>
        </div>
        <div className="flex flex-shrink-0 items-center sm:justify-end">
          <Switch
            checked={isPublic}
            disabled={loading || !prefs}
            onCheckedChange={(value) => void setPublicProfile(value)}
            aria-label={tr("components.settings.PublicProfileSection.openbaar-profiel")}
          />
        </div>
      </div>

      {/* The address of that page, in a row of its own so it lines up. */}
      {isPublic && prefs && (
        <div className={ROW}>
          <div className="min-w-0 max-w-[620px] flex-1">
            <p className="font-semibold text-ink">{tr("components.settings.PublicProfileSection.je-openbare-adres")}</p>
            <p className="bs-meta mt-0.5">{tr("components.settings.PublicProfileSection.alleen-wie-deze-link-heeft-vindt")}</p>
          </div>
          <div className="flex min-w-0 flex-shrink-0 flex-wrap items-center gap-x-3 gap-y-1.5 sm:justify-end">
            <code className="bs-meta truncate font-sans !font-semibold tabular-nums !text-ink-body">{rich(tr("components.settings.PublicProfileSection.gebruiker"), { seed: prefs.seed })}
            </code>
            <button
              type="button"
              onClick={() => void share()}
              className="bs-btn bs-btn-s bs-btn-sm min-w-[122px]"
            >
              {copied ? tr("components.settings.PublicProfileSection.gekopieerd") : tr("components.settings.PublicProfileSection.kopieer-link")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
