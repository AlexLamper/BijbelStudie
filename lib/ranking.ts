import { INTL_LOCALE } from "./i18n/locale";
import { tr } from "./i18n";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'crypto';
import mongoose from 'mongoose';
import connectMongoDB from './mongodb';
import { isAdminEmail } from './adminEmails';
import { resolveIsPro, type PremiumUserFields } from './mobilePremium';
import FriendProfile from '../models/FriendProfile';
import User from '../models/User';
import { blockedIdsFor } from './friends/blocks';
import { STREAK_TIME_ZONE, dayKey } from './streak';
import { isUploadedAvatarUrl } from './userAvatar';

/**
 * The Ranglijst: XP per reader, this calendar month (Europe/Amsterdam) or ever.
 *
 * Opt-out (Alex, 24 Dec 2026). Everyone takes part unless they stepped out
 * (`User.ranking.participate === false`). A reader who never chose here but did
 * switch off "Vindbaar voor andere lezers" is left out too, until they step in
 * themselves. What others see is a first name, the first letter of the last
 * name, the photo, the XP and whether they have Pro - not how they got it.
 *
 * `User.xp` holds the total. The month has its own counter, `User.rankingMonth`,
 * written by `addMonthXp` from the one place that grants XP (lib/gamification
 * `grantXp`), because `LearnDay` rows expire and hold path XP only.
 */

export type RankingPeriod = 'month' | 'all';

export type RankingRow = {
  rank: number;
  /** Opaque: not the account id, and it does not lead back to it. */
  id: string;
  name: string;
  image: string | null;
  xp: number;
  pro: boolean;
  isMe: boolean;
};

export type RankingMe = {
  rank: number;
  name: string;
  image: string | null;
  xp: number;
  pro: boolean;
  /** XP that takes the reader past the next place up; null at the top. */
  xpToNext: number | null;
};

export type RankingView = {
  period: RankingPeriod;
  label: string;
  participating: boolean;
  total: number;
  rows: RankingRow[];
  me: RankingMe | null;
};

/** Rows sent to a client. */
export const RANKING_ROWS = 50;
/** A few more are kept, so the list is still full without the readers someone blocked. */
const CACHED_ROWS = 60;
/** One read of the top per period per half minute, shared by every reader. */
const CACHE_MS = 30_000;

// -------------------------------------------------------------------- month

/** "2026-12", the Dutch calendar month. */
export function monthKey(now: Date = new Date()): string {
  return dayKey(now).slice(0, 7);
}

function monthLabel(now: Date): string {
  return new Intl.DateTimeFormat(INTL_LOCALE, { month: 'long', timeZone: STREAK_TIME_ZONE }).format(now);
}

/**
 * Counts XP toward this month. Never throws: XP is already paid when this runs.
 *
 * `$inc` while the stored month is this one; the first grant of a new month
 * sets both paths, guarded by "the stored month is older". Of two such grants
 * at once only one can match that guard, and the other then finds the month in
 * place and adds to it. A grant that arrives late, for a month already over,
 * matches nothing and is dropped.
 */
export async function addMonthXp(userId: string, amount: number, now: Date = new Date()): Promise<void> {
  if (!(amount > 0)) return;
  const key = monthKey(now);
  const add = () =>
    User.updateOne({ _id: userId, 'rankingMonth.key': key }, { $inc: { 'rankingMonth.xp': amount } });
  try {
    if ((await add()).matchedCount > 0) return;
    const started = await User.updateOne(
      { _id: userId, 'rankingMonth.key': { $not: { $gte: key } } },
      { $set: { 'rankingMonth.key': key, 'rankingMonth.xp': amount } },
    );
    if (started.matchedCount === 0) await add();
  } catch (error) {
    console.error('[ranking] counting month XP failed', error);
  }
}

// ------------------------------------------------------------ what others see

const ANONYMOUS = tr("lib.ranking.lezer");

/**
 * First name and the first letter of the last name: "Anna V.".
 *
 * A name that is empty, holds an e-mail address, or is the part of one before
 * the @ (what a Google or Apple sign-in without a name stores) says "Lezer".
 */
export function publicName(name: string | null | undefined, email?: string | null): string {
  const clean = (name ?? '').replace(/[\p{C}\s]+/gu, ' ').trim();
  if (!clean || clean.includes('@')) return ANONYMOUS;
  const local = (email ?? '').split('@')[0].toLowerCase();
  if (local && clean.toLowerCase() === local) return ANONYMOUS;
  const words = clean.split(' ');
  const first = Array.from(words[0]).slice(0, 20).join('');
  const last = words.length > 1 ? words[words.length - 1].match(/\p{L}/u)?.[0] : undefined;
  return last ? `${first} ${last.toUpperCase()}.` : first;
}

let sealKey: Buffer | null = null;
function key(): Buffer {
  sealKey ??= createHash('sha256')
    .update(`ranking-id:${process.env.NEXTAUTH_SECRET || randomBytes(32).toString('hex')}`)
    .digest();
  return sealKey;
}

const MARK = Buffer.from('rank');

/**
 * The account id as a stable token only the server can open. An ObjectId (12
 * bytes) plus a 4-byte mark is exactly one AES block, so there is no chaining
 * to get wrong; the mark is what rejects a made-up token.
 */
export function sealId(userId: string): string {
  const cipher = createCipheriv('aes-256-ecb', key(), null).setAutoPadding(false);
  return Buffer.concat([cipher.update(Buffer.concat([Buffer.from(userId, 'hex'), MARK])), cipher.final()]).toString(
    'base64url',
  );
}

export function openId(token: string): string | null {
  const sealed = Buffer.from(token, 'base64url');
  if (sealed.length !== 16) return null;
  const decipher = createDecipheriv('aes-256-ecb', key(), null).setAutoPadding(false);
  const plain = Buffer.concat([decipher.update(sealed), decipher.final()]);
  return plain.subarray(12).equals(MARK) ? plain.subarray(0, 12).toString('hex') : null;
}

/** An uploaded photo's URL carries the account id, so here it goes by token (./photo/[token]). */
function publicImage(image: string | null | undefined, userId: string): string | null {
  if (!image?.startsWith('https://')) return null;
  if (!isUploadedAvatarUrl(image)) return image;
  return image.replace(/\/avatars\/[^/?#]+/, `/ranking/photo/${sealId(userId)}`);
}

/**
 * Pro from any channel, gifts and trials included. A gift ends when its reader
 * next opens the app (lib/compedPro.ts), so for everyone else its date decides.
 */
function hasPro(user: UserRow, now: Date): boolean {
  const { subscribed, storePremium, stripeSubscriptionId, subscriptionStatus, compedProUntil } = user;
  const giftOver =
    !!compedProUntil && new Date(compedProUntil) <= now && !storePremium && !stripeSubscriptionId && !subscriptionStatus;
  return resolveIsPro({ ...user, subscribed: !!subscribed && !giftOver }, isAdminEmail(user.email));
}

// --------------------------------------------------------------------- list

type Entry = { uid: string; id: string; name: string; image: string | null; xp: number; pro: boolean };

type UserRow = PremiumUserFields & {
  stripeSubscriptionId?: string | null;
  subscriptionStatus?: string | null;
  _id: mongoose.Types.ObjectId;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  xp?: number | null;
  rankingMonth?: { key?: string; xp?: number } | null;
  ranking?: { participate?: boolean } | null;
};

const PRO_FIELDS = 'subscribed isAdmin storePremium compedProUntil stripeSubscriptionId subscriptionStatus';

/** Accounts that switched off "Vindbaar voor andere lezers". */
async function unfindableIds(): Promise<string[]> {
  const rows = await FriendProfile.find({ discoverable: false }).select('userId').lean<{ userId: unknown }[]>();
  return rows.map((row) => String(row.userId));
}

/** Not stepped out, and not unfindable without having stepped in. */
function takingPart(unfindable: string[]) {
  return {
    'ranking.participate': { $ne: false },
    ...(unfindable.length > 0
      ? {
          $nor: [
            {
              'ranking.participate': { $ne: true },
              _id: { $in: unfindable.map((id) => new mongoose.Types.ObjectId(id)) },
            },
          ],
        }
      : {}),
  };
}

/** Everyone with XP in the period, and the path that XP is on. */
function scope(period: RankingPeriod, month: string, unfindable: string[]) {
  return period === 'month'
    ? { path: 'rankingMonth.xp', filter: { ...takingPart(unfindable), 'rankingMonth.key': month } }
    : { path: 'xp', filter: takingPart(unfindable) };
}

function xpOf(user: UserRow, period: RankingPeriod, month: string): number {
  if (period === 'all') return user.xp ?? 0;
  return user.rankingMonth?.key === month ? (user.rankingMonth.xp ?? 0) : 0;
}

function toEntry(user: UserRow, period: RankingPeriod, month: string, now: Date): Entry {
  const uid = String(user._id);
  return {
    uid,
    id: sealId(uid),
    name: publicName(user.name, user.email),
    image: publicImage(user.image, uid),
    xp: xpOf(user, period, month),
    pro: hasPro(user, now),
  };
}

/** The order of the list: XP, then the older account - the same as the index. */
function isAbove(a: Entry, b: Entry): boolean {
  return a.xp !== b.xp ? a.xp > b.xp : a.uid < b.uid;
}

type Top = { entries: Entry[]; total: number; unfindable: string[] };

const cache = new Map<string, { until: number; top: Promise<Top> }>();

/** After a change to who takes part. Other instances follow within CACHE_MS. */
export function clearRankingCache(): void {
  cache.clear();
}

async function loadTop(period: RankingPeriod, month: string, now: Date): Promise<Top> {
  const unfindable = await unfindableIds();
  const { path, filter } = scope(period, month, unfindable);
  const [users, total] = await Promise.all([
    User.find({ ...filter, [path]: { $gt: 0 } })
      .sort({ [path]: -1, _id: 1 })
      .limit(CACHED_ROWS)
      // The e-mail is only compared (publicName, isAdminEmail) and goes no further.
      .select(`name email image xp rankingMonth ${PRO_FIELDS}`)
      .lean<UserRow[]>(),
    // Only who ever earned XP: an account that never did is on nobody's list.
    User.countDocuments({ ...takingPart(unfindable), xp: { $gt: 0 } }),
  ]);
  return { entries: users.map((user) => toEntry(user, period, month, now)), total, unfindable };
}

function readTop(period: RankingPeriod, month: string, now: Date): Promise<Top> {
  const id = `${period}:${month}`;
  const hit = cache.get(id);
  if (hit && hit.until > Date.now()) return hit.top;
  // The promise is what is kept, so readers arriving together share one query.
  const top = loadTop(period, month, now);
  cache.delete(id);
  if (cache.size > 4) cache.clear();
  cache.set(id, { until: Date.now() + CACHE_MS, top });
  top.catch(() => {
    if (cache.get(id)?.top === top) cache.delete(id);
  });
  return top;
}

/** The place of a reader below the cached rows: two index lookups. */
async function placeBelow(
  me: Entry,
  period: RankingPeriod,
  month: string,
  blocked: Set<string>,
  unfindable: string[],
) {
  const { path, filter } = scope(period, month, unfindable);
  const above = {
    ...filter,
    [path]: { $gt: 0 },
    $or: [{ [path]: { $gt: me.xp } }, { [path]: me.xp, _id: { $lt: new mongoose.Types.ObjectId(me.uid) } }],
    ...(blocked.size > 0 ? { _id: { $nin: [...blocked].map((id) => new mongoose.Types.ObjectId(id)) } } : {}),
  };
  const [count, next] = await Promise.all([
    User.countDocuments(above),
    User.findOne(above).sort({ [path]: 1, _id: -1 }).select('xp rankingMonth').lean<UserRow | null>(),
  ]);
  return { rank: count + 1, nextXp: next ? xpOf(next, period, month) : null };
}

/**
 * The list as one reader sees it. The top comes from the shared cache; the
 * reader's own XP is read fresh and put in its place, so a lesson finished a
 * second ago already counts. Someone blocked, in either direction, is left out
 * and the places close up.
 */
export async function readRanking(
  userId: string,
  period: RankingPeriod,
  now: Date = new Date(),
): Promise<RankingView> {
  await connectMongoDB();
  const month = monthKey(now);
  const [top, own, blocked] = await Promise.all([
    readTop(period, month, now),
    User.findById(userId).select(`name email image xp rankingMonth ranking ${PRO_FIELDS}`).lean<UserRow | null>(),
    blockedIdsFor(userId),
  ]);

  const participating = own?.ranking?.participate ?? !top.unfindable.includes(userId);
  const list = top.entries.filter((entry) => entry.uid !== userId && !blocked.has(entry.uid));

  let me: RankingMe | null = null;
  if (own && participating) {
    const mine = toEntry(own, period, month, now);
    const at = list.findIndex((entry) => isAbove(mine, entry));
    // At the end of a full page there may be more readers above than we hold.
    const known = at >= 0 || top.entries.length < CACHED_ROWS;
    const place = known
      ? { rank: (at < 0 ? list.length : at) + 1, nextXp: (at < 0 ? list[list.length - 1] : list[at - 1])?.xp ?? null }
      : await placeBelow(mine, period, month, blocked, top.unfindable);
    if (known && mine.xp > 0) list.splice(place.rank - 1, 0, mine);
    me = {
      rank: place.rank,
      name: mine.name,
      image: mine.image,
      xp: mine.xp,
      pro: mine.pro,
      xpToNext: place.nextXp === null ? null : Math.max(1, place.nextXp - mine.xp + 1),
    };
  }

  const hidden =
    blocked.size > 0
      ? await User.countDocuments({ ...takingPart(top.unfindable), xp: { $gt: 0 }, _id: { $in: [...blocked] } })
      : 0;

  return {
    period,
    label: period === 'month' ? monthLabel(now) : 'altijd',
    participating,
    total: Math.max(top.total - hidden, list.length, me?.rank ?? 0),
    rows: list.slice(0, RANKING_ROWS).map((entry, index) => ({
      rank: index + 1,
      id: entry.id,
      name: entry.name,
      image: entry.image,
      xp: entry.xp,
      pro: entry.pro,
      isMe: entry.uid === userId,
    })),
    me,
  };
}

/** Step out of the list, or back in. Only its own path, never the document. */
export async function setParticipation(userId: string, participate: boolean): Promise<void> {
  await connectMongoDB();
  await User.updateOne({ _id: userId }, { $set: { 'ranking.participate': participate } });
  clearRankingCache();
}
