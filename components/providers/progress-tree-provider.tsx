'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { getSession } from 'next-auth/react';
import { describeLevel, type GamificationSummary, type GrantResult } from '../../lib/progressTree/client';
import type { ProgressTreePayload } from '../../lib/progressTree/summary';

/**
 * XP, level, reeks and badges on the web, once per page load, for every surface.
 *
 * One fetch here, a short session cache so client navigations do not refetch,
 * and the same endpoint the app uses - so the two clients cannot disagree. The
 * names (`ProgressTree`, `levensboom`) are the ones the stored data and
 * installed apps use; nothing draws a tree any more.
 *
 * Local XP events are applied optimistically through [applyXp]: the action
 * endpoints already return the `GrantResult`, so the level bar can move without
 * a second round trip. A level-up triggers a refresh and shows LevelUpDialog on
 * the first calm page.
 */

const LevelUpDialog = dynamic(() => import('../LevelUpDialog'), { ssr: false });

/** Where a level-up may interrupt: never during a lesson, reading or a payment. */
const CELEBRATE_ON = ['/dashboard', '/studies', '/profiel'];

const CACHE_TTL_MS = 60_000;
const CACHE_PREFIX = 'levensboom:v4:';

export type SaveResult = { ok: true } | { ok: false; error: string };

export type ProgressTreeContextValue = {
  enabled: boolean;
  data: GamificationSummary | null;
  loading: boolean;
  /** Set when an XP event has just crossed a level and nothing has shown it yet. */
  celebrate: number | null;
  refresh: () => Promise<void>;
  applyXp: (grant: GrantResult | null | undefined) => void;
  dismissCelebration: () => Promise<void>;
  setPublicProfile: (value: boolean) => Promise<SaveResult>;
};

const IDLE: ProgressTreeContextValue = {
  enabled: false,
  data: null,
  loading: false,
  celebrate: null,
  refresh: async () => {},
  applyXp: () => {},
  dismissCelebration: async () => {},
  setPublicProfile: async () => ({ ok: false, error: 'DISABLED' }),
};

const ProgressTreeContext = createContext<ProgressTreeContextValue>(IDLE);

function readCache(key: string): GamificationSummary | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: GamificationSummary };
    if (!parsed?.data || Date.now() - parsed.at > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(key: string, data: GamificationSummary | null) {
  try {
    if (!data) window.sessionStorage.removeItem(key);
    else window.sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* private mode, quota: the next load simply fetches */
  }
}

async function patchProgressTree(body: Record<string, unknown>): Promise<
  { ok: true; levensboom: ProgressTreePayload } | { ok: false; error: string }
> {
  try {
    const response = await fetch('/api/v1/levensboom', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const json = (await response.json().catch(() => ({}))) as {
      levensboom?: ProgressTreePayload;
      error?: string;
    };
    if (!response.ok || !json.levensboom) {
      return { ok: false, error: json.error ?? `HTTP_${response.status}` };
    }
    return { ok: true, levensboom: json.levensboom };
  } catch {
    return { ok: false, error: 'NETWORK' };
  }
}

async function showAgain(): Promise<boolean> {
  try {
    const response = await fetch('/api/v1/gamification/seen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ disabled: false }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export function ProgressTreeProvider({
  enabled: serverEnabled,
  userKey: serverUserKey,
  children,
}: {
  /** False when nobody is signed in: the provider then does nothing at all. */
  enabled: boolean;
  /** Something stable per account (the email), so a shared tab never shows another account's cached progress. */
  userKey?: string | null;
  children: React.ReactNode;
}) {
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // The root layout's session read is empty on force-static pages, and the root
  // layout is not re-rendered on client navigation - so a visit that starts on
  // one of those pages would keep progress switched off everywhere after it.
  // Ask the client session once, on the first navigation away from that page.
  const pathname = usePathname();
  const firstPath = useRef(pathname);
  const probed = useRef(false);
  const [clientUserKey, setClientUserKey] = useState<string | null>(null);
  useEffect(() => {
    if (serverEnabled || probed.current || pathname === firstPath.current) return;
    probed.current = true;
    getSession()
      .then((session) => {
        if (mounted.current && session?.user) setClientUserKey(session.user.email ?? '');
      })
      .catch(() => {});
  }, [serverEnabled, pathname]);

  const enabled = serverEnabled || clientUserKey !== null;
  const userKey = serverEnabled ? serverUserKey : clientUserKey;

  const cacheKey = `${CACHE_PREFIX}${userKey ?? 'anon'}`;
  const [data, setData] = useState<GamificationSummary | null>(null);
  const [loading, setLoading] = useState(enabled);
  const [celebrate, setCelebrate] = useState<number | null>(null);
  const inflight = useRef<Promise<void> | null>(null);

  const refresh = useCallback(async () => {
    if (!enabled) return;
    if (inflight.current) return inflight.current;
    const run = (async () => {
      try {
        const response = await fetch('/api/v1/gamification');
        if (!response.ok) return;
        const next = (await response.json()) as GamificationSummary;
        if (!mounted.current) return;
        setData(next);
        writeCache(cacheKey, next);
        // A level-up earned on the phone is celebrated once here too - the
        // marker is on the account, not on the device.
        if (next.levensboom && next.level > next.levensboom.lastSeenLevel) {
          setCelebrate(next.level);
        }
      } catch {
        /* keep whatever is on screen; a failed refresh must never blank the page */
      } finally {
        if (mounted.current) setLoading(false);
        inflight.current = null;
      }
    })();
    inflight.current = run;
    return run;
  }, [enabled, cacheKey]);

  useEffect(() => {
    if (!enabled) {
      setData(null);
      setLoading(false);
      return;
    }
    const cached = readCache(cacheKey);
    if (cached) {
      setData(cached);
      setLoading(false);
      if (cached.levensboom && cached.level > cached.levensboom.lastSeenLevel) {
        setCelebrate(cached.level);
      }
      return;
    }
    void refresh();
  }, [enabled, cacheKey, refresh]);

  const update = useCallback(
    (fn: (current: GamificationSummary) => GamificationSummary) => {
      setData((current) => {
        if (!current) return current;
        const next = fn(current);
        writeCache(cacheKey, next);
        return next;
      });
    },
    [cacheKey],
  );

  const applyXp = useCallback(
    (grant: GrantResult | null | undefined) => {
      if (!grant || grant.awarded <= 0) return;
      const after = describeLevel(grant.xp);
      update((current) => ({
        ...current,
        ...after,
        ...(current.today ? { today: { ...current.today, xp: current.today.xp + grant.awarded } } : {}),
        badges: Array.from(new Set([...current.badges, ...grant.newBadges])),
      }));
      if (grant.levelledUp) {
        setCelebrate(grant.level);
        // A level can come with a badge only the server knows about.
        void refresh();
      }
    },
    [update, refresh],
  );

  const dismissCelebration = useCallback(async () => {
    const level = celebrate;
    setCelebrate(null);
    if (level == null) return;
    try {
      await fetch('/api/v1/gamification/seen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level }),
      });
    } catch {
      // Worst case the celebration shows once more on the next load; losing the
      // marker must never block dismissing the dialog.
    }
    update((current) => ({ ...current, levensboom: { ...current.levensboom, lastSeenLevel: level } }));
  }, [celebrate, update]);

  const setPublicProfile = useCallback(
    async (value: boolean): Promise<SaveResult> => {
      const previous = data?.levensboom;
      if (!previous) return { ok: false, error: 'NOT_LOADED' };
      update((current) => ({
        ...current,
        levensboom: { ...current.levensboom, publicProfile: value, disabled: value ? false : current.levensboom.disabled },
      }));
      // The old "Boom tonen" switch also hid the public page and has no control
      // here any more, so turning the page on clears it.
      const cleared = !value || !previous.disabled || (await showAgain());
      const result = cleared
        ? await patchProgressTree({ publicProfile: value })
        : ({ ok: false, error: 'NETWORK' } as const);
      if (result.ok === true) {
        if (mounted.current) update((current) => ({ ...current, levensboom: result.levensboom }));
        return { ok: true };
      }
      if (mounted.current) update((current) => ({ ...current, levensboom: previous }));
      return { ok: false, error: result.error };
    },
    [data?.levensboom, update],
  );

  const value = useMemo<ProgressTreeContextValue>(
    () => ({
      enabled,
      data,
      loading,
      celebrate,
      refresh,
      applyXp,
      dismissCelebration,
      setPublicProfile,
    }),
    [enabled, data, loading, celebrate, refresh, applyXp, dismissCelebration, setPublicProfile],
  );

  const calm = CELEBRATE_ON.some((path) => pathname === path);

  return (
    <ProgressTreeContext.Provider value={value}>
      {children}
      {celebrate !== null && data && calm && (
        <LevelUpDialog level={celebrate} xp={data.xp} onClose={() => void dismissCelebration()} />
      )}
    </ProgressTreeContext.Provider>
  );
}

export function useProgressTreeContext(): ProgressTreeContextValue {
  return useContext(ProgressTreeContext);
}
