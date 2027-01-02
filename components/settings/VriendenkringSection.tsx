'use client';

import { tr } from "../../lib/i18n";
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Switch } from '../ui/switch';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { FriendAvatar } from '../friends/FriendAvatar';
import { friendsClient, type FriendSettingsPatch } from '../../lib/friends/client';
import type { BlockedUser, FriendSettings } from '../../lib/friends/types';
import {
  AUTO_SHARE_COPY,
  AUTO_SHARE_FOOTNOTE,
  BLOCKED_COPY,
  CONTACT_ALERTS_COPY,
  DISCOVERABLE_COPY,
  FORGET_CONTACTS_COPY,
  PUBLIC_POSTS_COPY,
} from './vriendenkringCopy';

/**
 * The Vriendenkring controls on /instellingen, mirroring the app's section:
 * findability, the three things that may be published, the blocked list, and
 * throwing away the contact fingerprints.
 *
 * Built on PublicProfileSection's row shape and toggle so the switches line up
 * with every other control on the page - the panel is the page's panel, not
 * its own thing. All copy lives in ./vriendenkringCopy so the privacy promise
 * can be read (and tested) as one block.
 *
 * Each switch writes its own named path through `PATCH /api/v1/friends/settings`
 * and takes the server's answer as the new truth; a refused write is put back,
 * so a toggle never shows a state the server does not hold.
 */

/** One row of the settings page, repeated here so the columns line up. */
const ROW =
  'flex items-center justify-between gap-6 py-[14px] last:pb-1 max-sm:flex-wrap';

export default function VriendenkringSection() {
  const [settings, setSettings] = useState<FriendSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);
  const [error, setError] = useState('');
  const [confirmForget, setConfirmForget] = useState(false);
  const [forgetting, setForgetting] = useState(false);
  const [forgotten, setForgotten] = useState(false);

  const load = useCallback(async () => {
    const result = await friendsClient.settings();
    if (result.ok) {
      setSettings(result.data);
      setError('');
    } else if (result.kind === 'unauthorized') {
      setSignedOut(true);
    } else {
      setError(result.message);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  /**
   * Flip one switch. The control answers at once and is put back if the server
   * refuses, because a settings toggle that waits on a round trip reads as
   * broken; `patch` sends only the path that changed.
   */
  async function write(patch: FriendSettingsPatch, optimistic: FriendSettings) {
    const previous = settings;
    setSettings(optimistic);
    setError('');
    const result = await friendsClient.updateSettings(patch);
    if (result.ok) setSettings(result.data);
    else {
      setSettings(previous);
      setError(result.message);
    }
  }

  function setDiscoverable(value: boolean) {
    if (!settings) return;
    void write({ discoverable: value }, { ...settings, discoverable: value });
  }

  function setContactJoinAlerts(value: boolean) {
    if (!settings) return;
    // Off deletes the stored address book server-side, so the count goes too.
    void write(
      { contactJoinAlerts: value },
      { ...settings, contactJoinAlerts: value, contactBookSize: value ? settings.contactBookSize : 0 },
    );
  }

  function setPublicPosts(value: boolean) {
    if (!settings) return;
    void write({ publicPosts: value }, { ...settings, publicPosts: value });
  }

  function setAutoShare(key: keyof FriendSettings['autoShare'], value: boolean) {
    if (!settings) return;
    const autoShare = { ...settings.autoShare, [key]: value };
    // Only the one key goes over the wire. The service `$set`s the named path,
    // so sending all three would be a chance to overwrite a change made on the
    // phone a second ago for nothing.
    void write({ autoShare: { [key]: value } }, { ...settings, autoShare });
  }

  async function forgetContacts() {
    setForgetting(true);
    const result = await friendsClient.forgetContacts();
    setForgetting(false);
    setConfirmForget(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setForgotten(true);
    // The server decides what `hasContactHashes` is now; re-read rather than
    // guess, so the row below the switch cannot claim a state that is not true.
    await load();
  }

  async function unblock(userId: string) {
    const result = await friendsClient.unblock(userId);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setSettings((current) =>
      current ? { ...current, blocked: (current.blocked ?? []).filter((row) => row.userId !== userId) } : current,
    );
  }

  if (signedOut) {
    return (
      <p className="py-[14px] text-[13px] leading-relaxed text-ink-muted">{tr("components.settings.VriendenkringSection.log-in-om-je-vriendenkring-in")}</p>
    );
  }

  const busy = loading || !settings;
  // Tolerated as absent: the field is part of the contract, but a deployed API
  // that predates it answers without one.
  const blocked: BlockedUser[] = settings?.blocked ?? [];

  return (
    <>
      <div className="bs-rows">
        <Row
          id="instelling-vindbaar"
          label={DISCOVERABLE_COPY.label}
          hint={DISCOVERABLE_COPY.hint}
          checked={Boolean(settings?.discoverable)}
          disabled={busy}
          onChange={setDiscoverable}
        />
        {/* Absent reads as on, like the server's default; the book itself is
            only ever kept by an app build that said so before reading. */}
        <Row
          id="instelling-contact-meldingen"
          label={CONTACT_ALERTS_COPY.label}
          hint={CONTACT_ALERTS_COPY.hint}
          checked={settings?.contactJoinAlerts !== false}
          disabled={busy}
          onChange={setContactJoinAlerts}
        />
        {/* Absent reads as off: a deployed API that predates the switch, or a
            profile written before it existed, must not look like permission to
            publish outside the kring. */}
        <Row
          id="instelling-openbaar-delen"
          label={PUBLIC_POSTS_COPY.label}
          hint={PUBLIC_POSTS_COPY.hint}
          checked={settings?.publicPosts === true}
          disabled={busy}
          onChange={setPublicPosts}
        />
        <Row
          id="instelling-mijlpalen-delen"
          label={AUTO_SHARE_COPY.milestones.label}
          hint={AUTO_SHARE_COPY.milestones.hint}
          checked={settings ? settings.autoShare.milestones : true}
          disabled={busy}
          onChange={(value) => setAutoShare('milestones', value)}
        />
        <Row
          id="instelling-tekst-delen"
          label={AUTO_SHARE_COPY.verses.label}
          hint={AUTO_SHARE_COPY.verses.hint}
          checked={Boolean(settings?.autoShare.verses)}
          disabled={busy}
          onChange={(value) => setAutoShare('verses', value)}
        />
        <Row
          id="instelling-notities-delen"
          label={AUTO_SHARE_COPY.notes.label}
          hint={AUTO_SHARE_COPY.notes.hint}
          checked={Boolean(settings?.autoShare.notes)}
          disabled={busy}
          onChange={(value) => setAutoShare('notes', value)}
        />

        {/* Not a switch: throwing the fingerprints away is a one-way action, and
            a toggle would suggest it can be slid back. */}
        <div id="instelling-contacten-vergeten" className={`${ROW} scroll-mt-6`}>
          <div className="min-w-0 max-w-[620px] flex-1">
            <p className="font-semibold text-ink">{FORGET_CONTACTS_COPY.label}</p>
            <p className="bs-meta mt-0.5">{FORGET_CONTACTS_COPY.hint}</p>
            {forgotten && (
              <p role="status" className="mt-[6px] text-[12px] font-semibold text-teal dark:text-teal-400">
                {FORGET_CONTACTS_COPY.done}
              </p>
            )}
          </div>
          <div className="flex flex-shrink-0 items-center sm:justify-end">
            <button
              type="button"
              onClick={() => setConfirmForget(true)}
              disabled={busy || !(settings?.hasContactHashes || (settings?.contactBookSize ?? 0) > 0)}
              className="bs-btn bs-btn-s bs-btn-sm"
            >
              {FORGET_CONTACTS_COPY.action}
            </button>
          </div>
        </div>
      </div>

      <p className="bs-meta border-t border-line py-[14px]">
        {AUTO_SHARE_FOOTNOTE}
      </p>

      {/* The blocked list. Hidden entirely when it is empty, which is nearly
          always: an empty "Geblokkeerd" heading on a settings page reads as a
          feature the reader has to think about. */}
      {blocked.length > 0 && (
        <div className="border-t border-line py-[14px]">
          <h3 className="bs-h3 text-ink">{BLOCKED_COPY.heading}</h3>
          <p className="bs-meta mt-0.5">{BLOCKED_COPY.hint}</p>
          <ul className="mt-2 divide-y divide-line-soft">
            {blocked.map((person) => (
              <li key={person.userId} className="flex items-center gap-3 py-[10px]">
                <FriendAvatar name={person.name} image={person.image} size={32} />
                <span className="min-w-0 flex-1 truncate text-[14px] text-ink">{person.name || tr("components.settings.VriendenkringSection.iemand")}</span>
                <button
                  type="button"
                  onClick={() => void unblock(person.userId)}
                  className="bs-btn bs-btn-s bs-btn-sm"
                >
                  {BLOCKED_COPY.unblock}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 text-[12.5px] leading-relaxed text-amber-700 dark:text-amber-400">
          {error}
        </p>
      )}

      <div className="border-t border-line pt-[14px]">
        <Link
          href="/vriendenkring"
          className="bs-link inline-flex items-center gap-1 no-underline"
        >{tr("components.settings.VriendenkringSection.naar-je-vriendenkring")}<ChevronRight size={16} strokeWidth={2.4} aria-hidden />
        </Link>
      </div>

      <ConfirmDialog
        open={confirmForget}
        onCancel={() => setConfirmForget(false)}
        onConfirm={() => void forgetContacts()}
        title={FORGET_CONTACTS_COPY.confirmTitle}
        description={FORGET_CONTACTS_COPY.confirmBody}
        confirmLabel={FORGET_CONTACTS_COPY.confirmAction}
        pendingLabel={tr("components.settings.VriendenkringSection.verwijderen-bezig")}
        pending={forgetting}
        destructive
      />
    </>
  );
}

function Row({
  id,
  label,
  hint,
  checked,
  disabled,
  onChange,
}: {
  /** An `instelling-*` anchor for deep links from the command palette. */
  id?: string;
  label: string;
  hint: string;
  checked: boolean;
  disabled: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div id={id} className={`${ROW} scroll-mt-6`}>
      <div className="min-w-0 max-w-[620px] flex-1">
        <p className="font-semibold text-ink">{label}</p>
        <p className="bs-meta mt-0.5">{hint}</p>
      </div>
      <div className="flex flex-shrink-0 items-center sm:justify-end">
        <Switch
          checked={checked}
          disabled={disabled}
          onCheckedChange={onChange}
          aria-label={label}
        />
      </div>
    </div>
  );
}
