import { SITE_TIME_ZONE } from "../i18n/locale";
import { tr } from "../i18n";
import mongoose from 'mongoose';
import connectMongoDB from '../mongodb';
import User from '../../models/User';
import Friendship from '../../models/Friendship';
import FriendRequest from '../../models/FriendRequest';
import FriendProfile from '../../models/FriendProfile';
import FriendPost from '../../models/FriendPost';
import FriendPostComment from '../../models/FriendPostComment';
import Report from '../../models/Report';
import { isPublicTree } from '../progressTree/summary';
import { normaliseReferralCode } from '../referralRules';
import { ensureReferralCode } from '../referral';
import { contactPepper, hashIdentifier, normaliseEmail, normalisePhone, sanitiseHashes } from './discovery';
import { announceFindable, contactBookSize, deleteContactBook, keepContactBook } from './contactAlerts';
import {
  notifyFriendRequest,
  notifyPostComment,
  notifyPostLike,
} from './notify';
import { REPORT_REASONS } from './types';
import type {
  BlockedUser,
  ContactMatch,
  ContactMatchResponse,
  FriendMutationResponse,
  FriendPost as FriendPostView,
  FriendPostBody,
  FriendPostComment as FriendPostCommentView,
  FriendProfileView,
  FriendReportBody,
  FriendRequestView,
  FriendRequestsResponse,
  FriendSettings,
  FriendSource,
  FriendSuggestionsResponse,
  PeopleResponse,
  PersonRelation,
  PersonResult,
  FriendSummary,
  FriendsDiscover,
  FriendsFeed,
  FriendsKring,
  ReportReason,
  TrendingShare,
} from './types';

/**
 * The only writer of the Vriendenkring collections.
 *
 * Every write here is a targeted operator - `$addToSet`, `$pull`, `$inc`, or a
 * `$set` on a named path - and nothing in this file touches a `User` document
 * beyond reading it and `$addToSet`-ing nothing: the kring's own state lives in
 * `FriendProfile`. See VRIENDENKRING_PLAN.md §2.
 *
 * Route handlers stay thin: auth, parse, call one function here, `jsonV1`.
 */

const { ObjectId } = mongoose.Types;

export const FEED_PAGE_SIZE = 20;
export const FEED_MAX_PAGE_SIZE = 50;
export const MAX_POST_BODY = 2000;
export const MAX_COMMENT_BODY = 1000;
export const MAX_MATCH_HASHES = 2000;
export const MAX_REPORT_NOTE = 1000;

/** "Mensen die je misschien kent" never gets longer than this. */
export const SUGGESTIONS_LIMIT = 20;
/** Named mutual friends on a profile. `mutualCount` carries the real total. */
export const MUTUALS_SHOWN = 12;
/**
 * Hard ceiling on how much of the graph one profile or suggestions call reads.
 * A kring is tens of people by design, so this is a runaway guard rather than
 * a page size; a reader at the cap sees a count that stops growing, not an
 * error.
 */
export const GRAPH_SCAN_LIMIT = 2000;

/**
 * Everything a list row needs off a `User`, and nothing more. No e-mail.
 *
 * The two `levensboom.*` paths are the public-profile flag and nothing else:
 * dotted, so this stays a projection rather than pulling the whole preferences
 * subdocument (the avatar choice, the seen items, the legacy capture) into
 * every kring list.
 */
const USER_CARD_FIELDS =
  '_id name image streak lastStreakDate levensboom.publicProfile levensboom.disabled';

type UserCard = {
  _id: mongoose.Types.ObjectId;
  name?: string;
  image?: string;
  streak?: number;
  /** The day the streak was last credited, which is "read something". */
  lastStreakDate?: Date | string | null;
  levensboom?:{ publicProfile?: boolean | null; disabled?: boolean | null } | null;
};

type PairRow = {
  userAId: mongoose.Types.ObjectId;
  userBId: mongoose.Types.ObjectId;
  createdAt?: Date;
};

export class FriendsError extends Error {
  readonly status: number;
  readonly code: string;
  constructor(code: string, status: number, message: string) {
    super(message);
    this.name = 'FriendsError';
    this.code = code;
    this.status = status;
  }
}

function oid(value: string | mongoose.Types.ObjectId): mongoose.Types.ObjectId {
  return typeof value === 'string' ? new ObjectId(value) : value;
}

/**
 * The pair, ordered. One document per vriendschap only works if both sides
 * agree which id goes first, so the hex comparison is the single rule.
 */
export function orderPair(a: string, b: string): [string, string] {
  return a < b ? [a, b] : [b, a];
}

function isoOrNull(value: Date | undefined | null): string | null {
  return value ? new Date(value).toISOString() : null;
}

// ---------------------------------------------------------------- the graph

/** The ids of everyone in the caller's kring. One indexed query per side. */
export async function friendIdsFor(userId: string): Promise<string[]> {
  await connectMongoDB();
  const id = oid(userId);
  const rows = await Friendship.find({ $or: [{ userAId: id }, { userBId: id }] })
    .select('userAId userBId')
    .lean<PairRow[]>();
  const me = String(id);
  return rows.map((row) => (String(row.userAId) === me ? String(row.userBId) : String(row.userAId)));
}

export async function areFriends(a: string, b: string): Promise<boolean> {
  await connectMongoDB();
  const [userAId, userBId] = orderPair(a, b);
  const found = await Friendship.exists({ userAId: oid(userAId), userBId: oid(userBId) });
  return Boolean(found);
}

/** The caller's profile document, created on first touch with its defaults. */
async function profileFor(userId: string) {
  await connectMongoDB();
  const id = oid(userId);
  const existing = await FriendProfile.findOne({ userId: id });
  if (existing) return existing;
  // `upsert` rather than `create`: two tabs opening Vriendenkring at once must
  // not race into a duplicate-key error on the unique index.
  await FriendProfile.updateOne({ userId: id }, { $setOnInsert: { userId: id } }, { upsert: true });
  return FriendProfile.findOne({ userId: id });
}

/** Blocked in either direction - a block has to work both ways to mean anything. */
async function blockedBetween(userId: string): Promise<Set<string>> {
  await connectMongoDB();
  const id = oid(userId);
  const mine = await FriendProfile.findOne({ userId: id }).select('blocked').lean<{ blocked?: mongoose.Types.ObjectId[] }>();
  const theirs = await FriendProfile.find({ blocked: id }).select('userId').lean<{ userId: mongoose.Types.ObjectId }[]>();
  const out = new Set<string>();
  for (const value of mine?.blocked ?? []) out.add(String(value));
  for (const row of theirs) out.add(String(row.userId));
  return out;
}

/**
 * The Amsterdam calendar day, `yyyy-mm-dd`.
 *
 * Fixed to the product's own zone rather than the server's, the same reason
 * `dayKeyNL` gives: Vercel runs in UTC, so "today" read at 01:00 Dutch time
 * would otherwise be filed under yesterday. Inlined rather than imported from
 * lib/mobileDayText.ts, which would pull the whole day-text surface into every
 * kring query.
 */
function amsterdamDay(date: Date): string {
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: SITE_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

// ------------------------------------------------------------------- people

/**
 * `FriendSummary` for a set of ids: two queries for any number of people, so a
 * kring list never becomes a loop of lookups.
 */
async function summariesFor(ids: string[], since: Map<string, Date | null> = new Map()): Promise<FriendSummary[]> {
  if (ids.length === 0) return [];
  await connectMongoDB();
  const objectIds = ids.map((value) => oid(value));

  const users = await User.find({ _id: { $in: objectIds } })
    .select(USER_CARD_FIELDS)
    .lean<UserCard[]>();

  const today = amsterdamDay(new Date());
  const order = new Map(ids.map((value, index) => [value, index]));
  return users
    .map((user) => {
      const key = String(user._id);
      return {
        userId: key,
        name: user.name ?? '',
        image: user.image ?? null,
        streak: user.streak ?? 0,
        // The green dot. `lastStreakDate` is the day the reader last had their
        // streak credited, which is the one stored answer to "did they read
        // today" - no new field, and nothing finer grained than a day, which
        // is as much as a kring row is allowed to tell.
        activeToday: user.lastStreakDate ? amsterdamDay(new Date(user.lastStreakDate)) === today : false,
        friendsSince: isoOrNull(since.get(key) ?? null),
        publicProfile: isPublicTree(user.levensboom),
      };
    })
    .sort((a, b) => (order.get(a.userId) ?? 0) - (order.get(b.userId) ?? 0));
}

/** `GET /api/v1/friends`. */
export async function getKring(userId: string): Promise<FriendsKring> {
  await connectMongoDB();
  const id = oid(userId);
  const rows = await Friendship.find({ $or: [{ userAId: id }, { userBId: id }] })
    .select('userAId userBId createdAt')
    .sort({ createdAt: -1 })
    .lean<PairRow[]>();

  const me = String(id);
  const since = new Map<string, Date | null>();
  const ids: string[] = [];
  for (const row of rows) {
    const other = String(row.userAId) === me ? String(row.userBId) : String(row.userAId);
    ids.push(other);
    since.set(other, row.createdAt ?? null);
  }

  const [friends, pendingIncoming] = await Promise.all([
    summariesFor(ids, since),
    FriendRequest.countDocuments({ toUserId: id, status: 'pending' }),
  ]);
  return { friends, pendingIncoming };
}

// ------------------------------------------------------ the wider social graph

/**
 * The owner decided a vriendschap IS visible to the kring - the reverse of the
 * plan's §11 question 1 - because that is what readers expect from YouVersion:
 * "3 gezamenlijke vrienden", "Mensen die je misschien kent", and a friend's
 * own kring on their profile.
 *
 * What that does NOT mean is a public directory. The grading, enforced here
 * and nowhere else:
 *
 * - a count of someone's friends, and the friends you share with them, are
 *   visible to anyone who is not blocked. Shared friends are the reader's own
 *   friends, so naming them tells them nothing new about who exists;
 * - the full friend list, the streak, the plan day and "vrienden sinds" are
 *   for an actual friend only;
 * - anything the caller may not see is a 404, never a 403, the same rule
 *   `readablePost` follows: whether a person is in the graph is itself private.
 */

type RequestSideRow = {
  fromUserId: mongoose.Types.ObjectId;
  toUserId: mongoose.Types.ObjectId;
};

/** Everyone with a pending request to or from the caller, either direction. */
async function requestsInFlight(userId: string): Promise<Set<string>> {
  await connectMongoDB();
  const id = oid(userId);
  const rows = await FriendRequest.find({
    status: 'pending',
    $or: [{ fromUserId: id }, { toUserId: id }],
  })
    .select('fromUserId toUserId')
    .limit(GRAPH_SCAN_LIMIT)
    .lean<RequestSideRow[]>();
  const out = new Set<string>();
  const me = String(id);
  for (const row of rows) {
    const other = String(row.fromUserId) === me ? String(row.toUserId) : String(row.fromUserId);
    out.add(other);
  }
  return out;
}

/**
 * `GET /api/v1/friends/suggestions` - friend-of-friend candidates, most shared
 * friends first.
 *
 * One indexed query over `{ userAId }` / `{ userBId }` for every vriendschap
 * the caller's own friends are in. The other side of each of those pairs is a
 * friend-of-a-friend, and the number of the caller's friends pointing at the
 * same person IS the mutual count: a mutual friend is by definition one of
 * mine, so the count falls out of the same scan and needs no second pass and
 * no fan-out collection.
 *
 * Excluded: the caller, existing friends, a pending request in either
 * direction, and anyone blocked in either direction.
 */
/**
 * Friend-of-friend candidates with their mutual count, for readers who have
 * friends. The caller and existing friends are not in the map; blocks and
 * pending requests are the caller's to filter.
 */
async function friendsOfFriendsCounts(me: string, myFriends: string[]): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  if (myFriends.length === 0) return counts;
  const friendSet = new Set(myFriends);
  const rows = await Friendship.find({
    $or: [
      { userAId: { $in: myFriends.map((value) => oid(value)) } },
      { userBId: { $in: myFriends.map((value) => oid(value)) } },
    ],
  })
    .select('userAId userBId')
    .limit(GRAPH_SCAN_LIMIT)
    .lean<PairRow[]>();

  for (const row of rows) {
    const a = String(row.userAId);
    const b = String(row.userBId);
    // The friend is the side that is in my kring; the candidate is the other.
    // When BOTH sides are my friends the candidate is a friend too, and the
    // filter below drops it - that pair is not a suggestion, it is my kring.
    const candidate = friendSet.has(a) ? b : a;
    const via = candidate === a ? b : a;
    if (!friendSet.has(via)) continue;
    if (candidate === me || friendSet.has(candidate)) continue;
    counts.set(candidate, (counts.get(candidate) ?? 0) + 1);
  }
  return counts;
}

/**
 * Accounts that opted OUT of being found: an explicit `discoverable: false`.
 * A user with no FriendProfile row, or a legacy row without the field, is NOT
 * in this set - they are findable, same as the schema default.
 */
async function hiddenUserIds(): Promise<Set<string>> {
  await connectMongoDB();
  const rows = await FriendProfile.find({ discoverable: false })
    .select('userId')
    .limit(HIDDEN_SCAN_LIMIT)
    .lean<{ userId: mongoose.Types.ObjectId }[]>();
  return new Set(rows.map((row) => String(row.userId)));
}

/**
 * Findable users nobody asked for by name: most recently active first
 * (`lastStreakDate`, the one stored "read something" day; accounts without one
 * sort last), then id for a stable order. `exclude` is every id that must not
 * appear (self, blocked, hidden, already ranked, ...).
 */
async function discoverableByActivity(exclude: Set<string>, skip: number, limit: number): Promise<string[]> {
  if (limit <= 0) return [];
  const rows = await User.find({ _id: { $nin: [...exclude].map((value) => oid(value)) } })
    .select('_id')
    .sort({ lastStreakDate: -1, _id: 1 })
    .skip(skip)
    .limit(limit)
    .lean<{ _id: mongoose.Types.ObjectId }[]>();
  return rows.map((row) => String(row._id));
}

/**
 * `GET /api/v1/friends/suggestions` - friend-of-friend candidates, most shared
 * friends first, topped up with findable users.
 *
 * Friends of friends stay the primary source: one indexed scan over the
 * caller's friends' pairs, where the number of the caller's friends pointing
 * at the same person IS the mutual count. When that yields fewer than the cap
 * (always, for a reader with no friends), the rest is filled with findable
 * users, most recently active first, `mutualCount: 0`, so the list is not
 * silently empty.
 *
 * Excluded: the caller, existing friends, a pending request in either
 * direction, anyone blocked in either direction, and anyone who switched
 * `discoverable` off.
 */
export async function getSuggestions(
  userId: string,
  limit = SUGGESTIONS_LIMIT,
): Promise<FriendSuggestionsResponse> {
  await connectMongoDB();
  const me = String(userId);
  const cap = Math.min(Math.max(limit, 1), SUGGESTIONS_LIMIT);
  const myFriends = await friendIdsFor(me);
  const [counts, blocked, inFlight, hidden] = await Promise.all([
    friendsOfFriendsCounts(me, myFriends),
    blockedBetween(me),
    requestsInFlight(me),
    hiddenUserIds(),
  ]);

  const ranked = [...counts.entries()]
    .filter(([id]) => !blocked.has(id) && !inFlight.has(id) && !hidden.has(id))
    // Most shared friends first, then by id so the order is stable between
    // two calls that find the same ties.
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, cap);

  const byCount = new Map(ranked);
  if (ranked.length < cap) {
    const exclude = new Set<string>([me, ...myFriends, ...blocked, ...inFlight, ...hidden, ...byCount.keys()]);
    for (const id of await discoverableByActivity(exclude, 0, cap - ranked.length)) byCount.set(id, 0);
  }
  if (byCount.size === 0) return { suggestions: [] };

  const ids = [...byCount.keys()];
  const summaries = await summariesFor(ids);
  return {
    suggestions: summaries.map((summary) => ({
      ...summary,
      // Not friends yet, so there is no "vrienden sinds" to show.
      friendsSince: null,
      mutualCount: byCount.get(summary.userId) ?? 0,
    })),
  };
}

// ------------------------------------------------------------------- people

export const PEOPLE_DEFAULT_LIMIT = 25;
export const PEOPLE_MAX_LIMIT = 50;
export const PEOPLE_MAX_QUERY = 80;
/** Runaway guards: how many candidate rows one people call reads. */
const PEOPLE_SCAN_LIMIT = 400;
const HIDDEN_SCAN_LIMIT = 20_000;

/** Escape every regex metacharacter, so user input is only ever literal text. */
export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&');
}

export function cleanPeopleQuery(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.trim().slice(0, PEOPLE_MAX_QUERY).trim();
}

function encodeCursor(offset: number): string {
  return Buffer.from(JSON.stringify({ o: offset }), 'utf8').toString('base64url');
}

function decodeCursor(raw: string | null | undefined): number {
  if (!raw) return 0;
  try {
    const parsed = JSON.parse(Buffer.from(raw, 'base64url').toString('utf8')) as { o?: unknown };
    const value = Number(parsed.o);
    return Number.isInteger(value) && value >= 0 && value <= 100_000 ? value : 0;
  } catch {
    return 0;
  }
}

/** Mutual-friend counts and the relation for one page of ids, in two queries. */
async function decoratePeople(me: string, myFriends: string[], ids: string[]): Promise<PersonResult[]> {
  if (ids.length === 0) return [];
  const friendSet = new Set(myFriends);
  const pageIds = ids.map((value) => oid(value));
  const mine = myFriends.map((value) => oid(value));

  const [pairs, requests, users] = await Promise.all([
    mine.length === 0
      ? Promise.resolve([] as PairRow[])
      : Friendship.find({
          $or: [
            { userAId: { $in: pageIds }, userBId: { $in: mine } },
            { userBId: { $in: pageIds }, userAId: { $in: mine } },
          ],
        })
          .select('userAId userBId')
          .limit(GRAPH_SCAN_LIMIT)
          .lean<PairRow[]>(),
    FriendRequest.find({
      status: 'pending',
      $or: [
        { fromUserId: oid(me), toUserId: { $in: pageIds } },
        { toUserId: oid(me), fromUserId: { $in: pageIds } },
      ],
    })
      .select('fromUserId toUserId')
      .lean<RequestSideRow[]>(),
    User.find({ _id: { $in: pageIds } })
      .select('_id name image')
      .lean<{ _id: mongoose.Types.ObjectId; name?: string; image?: string }[]>(),
  ]);

  const mutual = new Map<string, number>();
  for (const row of pairs) {
    const a = String(row.userAId);
    const b = String(row.userBId);
    const candidate = friendSet.has(a) ? b : a;
    mutual.set(candidate, (mutual.get(candidate) ?? 0) + 1);
  }
  const sent = new Set<string>();
  const received = new Set<string>();
  for (const row of requests) {
    if (String(row.fromUserId) === me) sent.add(String(row.toUserId));
    else received.add(String(row.fromUserId));
  }
  const byId = new Map(users.map((user) => [String(user._id), user]));

  const out: PersonResult[] = [];
  for (const id of ids) {
    const user = byId.get(id);
    if (!user) continue;
    const relation: PersonRelation = friendSet.has(id)
      ? 'friend'
      : sent.has(id)
        ? 'requestSent'
        : received.has(id)
          ? 'requestReceived'
          : 'none';
    out.push({ id, name: user.name ?? '', image: user.image ?? null, mutualCount: mutual.get(id) ?? 0, relation });
  }
  return out;
}

/**
 * `GET /api/v1/friends/people` - find people by name, or browse.
 *
 * Never returned: the caller, anyone blocked in either direction, anyone whose
 * profile says `discoverable: false`. A user with no profile row IS returned
 * (see `hiddenUserIds`).
 *
 * With `q`: case-insensitive name match, literal text only (metacharacters
 * escaped). Names that START with `q` rank above names that merely contain it;
 * inside each group by name, then id. Existing friends are included, with
 * `relation: 'friend'`.
 *
 * Without `q` (browse): friends of friends first, most mutual friends first,
 * then other findable users most recently active first. Existing friends are
 * left out - they are already in the kring - but pending requests stay, with
 * their relation.
 *
 * Pagination is an opaque offset cursor over that ranking. Each call reads a
 * bounded candidate window (PEOPLE_SCAN_LIMIT per match tier), so a very broad
 * `q` pages through its first few hundred hits, not the whole user table.
 */
export async function searchPeople(
  userId: string,
  input: { q?: unknown; limit?: unknown; cursor?: unknown } = {},
): Promise<PeopleResponse> {
  await connectMongoDB();
  const me = String(userId);
  const q = cleanPeopleQuery(input.q);
  const parsedLimit = Number(input.limit);
  const limit = Number.isFinite(parsedLimit) && parsedLimit >= 1
    ? Math.min(Math.floor(parsedLimit), PEOPLE_MAX_LIMIT)
    : PEOPLE_DEFAULT_LIMIT;
  const offset = decodeCursor(typeof input.cursor === 'string' ? input.cursor : null);

  const [myFriends, blocked, hidden] = await Promise.all([friendIdsFor(me), blockedBetween(me), hiddenUserIds()]);
  const never = new Set<string>([me, ...blocked, ...hidden]);
  const neverIds = () => [...never].map((value) => oid(value));

  // One more than a page, to know whether there is a next one.
  let combined: string[];

  if (q) {
    const want = Math.min(offset + limit + 1, PEOPLE_SCAN_LIMIT);
    const escaped = escapeRegex(q);
    const prefix = new RegExp(`^${escaped}`, 'i');
    const contains = new RegExp(escaped, 'i');
    const byName = { name: 1, _id: 1 } as const;
    const starts = await User.find({ name: prefix, _id: { $nin: neverIds() } })
      .select('_id')
      .sort(byName)
      .limit(want)
      .lean<{ _id: mongoose.Types.ObjectId }[]>();
    const ordered = starts.map((row) => String(row._id));
    if (ordered.length < want) {
      const inside = await User.find({
        $and: [{ name: contains }, { name: { $not: prefix } }],
        _id: { $nin: neverIds() },
      })
        .select('_id')
        .sort(byName)
        .limit(want - ordered.length)
        .lean<{ _id: mongoose.Types.ObjectId }[]>();
      ordered.push(...inside.map((row) => String(row._id)));
    }
    combined = ordered.slice(offset, offset + limit + 1);
  } else {
    const friendSet = new Set(myFriends);
    const counts = await friendsOfFriendsCounts(me, myFriends);
    const fof = [...counts.entries()]
      .filter(([id]) => !never.has(id))
      .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
      .map(([id]) => id);
    const head = fof.slice(offset, offset + limit + 1);
    const need = limit + 1 - head.length;
    // The "others" part starts where the friends of friends end.
    const others = need > 0
      ? await discoverableByActivity(
          new Set<string>([...never, ...friendSet, ...fof]),
          Math.max(0, offset - fof.length),
          need,
        )
      : [];
    combined = [...head, ...others];
  }

  const page = combined.slice(0, limit);
  const hasMore = combined.length > limit;
  const people = await decoratePeople(me, myFriends, page);
  return { people, nextCursor: hasMore ? encodeCursor(offset + limit) : null };
}

/**
 * `GET /api/v1/friends/:userId` - one person's profile.
 *
 * Reading their pair documents once gives their friend count, whether the
 * caller is among them, when that started, and - intersected with the
 * caller's own kring - the mutual friends. The caller's own id is not a
 * profile here: they have their own screens for that.
 */
export async function getFriendProfile(userId: string, otherId: string): Promise<FriendProfileView> {
  await connectMongoDB();
  const notFound = () => new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.deze-persoon-is-niet-gevonden"));
  if (!mongoose.isValidObjectId(otherId)) throw notFound();

  const me = String(userId);
  const other = String(otherId);
  if (other === me) throw notFound();

  const blocked = await blockedBetween(me);
  if (blocked.has(other)) throw notFound();

  const rows = await Friendship.find({ $or: [{ userAId: oid(other) }, { userBId: oid(other) }] })
    .select('userAId userBId createdAt')
    .sort({ createdAt: -1 })
    .limit(GRAPH_SCAN_LIMIT)
    .lean<PairRow[]>();

  const theirFriendIds: string[] = [];
  let isFriend = false;
  let since: Date | null = null;
  for (const row of rows) {
    const side = String(row.userAId) === other ? String(row.userBId) : String(row.userAId);
    theirFriendIds.push(side);
    if (side === me) {
      isFriend = true;
      since = row.createdAt ?? null;
    }
  }

  const myFriends = new Set(await friendIdsFor(me));
  const mutualIds = theirFriendIds.filter((id) => id !== me && myFriends.has(id) && !blocked.has(id));

  const [card] = await summariesFor([other], since ? new Map([[other, since]]) : new Map());
  // A deleted account still leaves pair documents behind for a moment; a
  // profile without a person is a 404, not an empty card.
  if (!card) throw notFound();

  const [mutuals, friends] = await Promise.all([
    summariesFor(mutualIds.slice(0, MUTUALS_SHOWN)),
    isFriend
      ? summariesFor(theirFriendIds.filter((id) => id !== me && !blocked.has(id)))
      : Promise.resolve(null),
  ]);

  return {
    user: isFriend
      ? { ...card, mutualCount: mutualIds.length }
      : {
          // A non-friend's progress is not public. The card stays, so a
          // suggestion is recognisable; the numbers wait for a vriendschap.
          ...card,
          streak: 0,
          friendsSince: null,
          mutualCount: mutualIds.length,
        },
    isFriend,
    friendCount: theirFriendIds.length,
    mutuals,
    mutualCount: mutualIds.length,
    friends,
  };
}

// --------------------------------------------------------------------- feed

type PostRow = {
  _id: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  kind?: string;
  reference?: string;
  body?: string;
  sourceId?: string;
  likes?: { userId?: mongoose.Types.ObjectId }[];
  commentCount?: number;
  createdAt?: Date;
};

function toPostView(row: PostRow, author: UserCard | undefined, me: string): FriendPostView {
  const likes = row.likes ?? [];
  return {
    id: String(row._id),
    authorId: String(row.userId),
    authorName: author?.name ?? '',
    authorImage: author?.image ?? null,
    kind: (row.kind === 'verse' || row.kind === 'milestone' ? row.kind : 'note'),
    createdAt: (row.createdAt ?? new Date()).toISOString(),
    reference: row.reference ?? null,
    body: row.body ?? '',
    likeCount: likes.length,
    likedByMe: likes.some((like) => String(like.userId) === me),
    commentCount: row.commentCount ?? 0,
    // Stored since the model was written, on the wire since the web feed grew
    // a card for a finished study. Never resolved - see the note on
    // `FriendPost.sourceId` in ./types.
    sourceId: row.sourceId ?? null,
  };
}

/**
 * `GET /api/v1/friends/feed`.
 *
 * The posts of everyone in the kring, newest first, minus anyone blocked in
 * either direction. One indexed query on `{ userId, createdAt }` - for a kring
 * of tens of people a fan-out collection would be machinery without a payoff.
 *
 * `newActivityCount` counts what landed after `feedSeenAt`, which is what the
 * badge on the Start tab shows; it is cleared by `markFeedSeen`.
 */
export async function getFeed(
  userId: string,
  options: { limit?: number; before?: Date | null } = {},
): Promise<FriendsFeed> {
  await connectMongoDB();
  const limit = Math.min(Math.max(options.limit ?? FEED_PAGE_SIZE, 1), FEED_MAX_PAGE_SIZE);

  const [friendIds, blocked, profile] = await Promise.all([
    friendIdsFor(userId),
    blockedBetween(userId),
    profileFor(userId),
  ]);
  const visible = friendIds.filter((id) => !blocked.has(id));
  if (visible.length === 0) {
    return { posts: [], newActivityCount: 0, hasFriends: friendIds.length > 0 };
  }

  const authorIds = visible.map((id) => oid(id));
  const filter: Record<string, unknown> = { userId: { $in: authorIds } };
  if (options.before) filter.createdAt = { $lt: options.before };

  const rows = await FriendPost.find(filter)
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean<PostRow[]>();

  const authors = await User.find({ _id: { $in: authorIds } })
    .select(USER_CARD_FIELDS)
    .lean<UserCard[]>();
  const authorById = new Map(authors.map((user) => [String(user._id), user]));

  const seenAt = profile?.feedSeenAt ?? null;
  const newActivityCount = seenAt
    ? await FriendPost.countDocuments({ userId: { $in: authorIds }, createdAt: { $gt: seenAt } })
    : rows.length;

  const me = String(userId);
  return {
    posts: rows.map((row) => toPostView(row, authorById.get(String(row.userId)), me)),
    newActivityCount,
    hasFriends: true,
  };
}

// ------------------------------------------------------------------- ontdek

/**
 * The prefix `lib/friends/milestones.ts` keys a finished study with
 * (`study:<studyId>`). One literal, read here by the "Studies" chip and by the
 * post card, so the two cannot disagree about what a study post is.
 */
export const STUDY_SOURCE_PREFIX = 'study:';
const STUDY_SOURCE_RE = /^study:/;

/** Which posts one chip on Ontdek lets through. `null` is "Alles". */
export type DiscoverKind = 'verse' | 'note' | 'milestone' | 'study';

/** "Veel gedeeld deze week" is exactly that: seven days, four rows. */
export const TRENDING_DAYS = 7;
export const TRENDING_SHOWN = 4;
/** The opening of the verse, not the verse: a list row is one line. */
const TRENDING_PREVIEW = 160;

/**
 * Everyone who publishes to Ontdek and whose posts this reader may see.
 *
 * Friends are left out on purpose: their posts are the Vrienden tab, and a
 * feed that shows the same card twice under two labels reads as a bug. The
 * reader's own posts and anyone blocked in either direction are gone too.
 *
 * Capped by `GRAPH_SCAN_LIMIT`, the same runaway guard the rest of this file
 * uses. A reader at the cap sees a feed drawn from the first n publishers
 * rather than an error.
 */
async function discoverAuthorIds(userId: string): Promise<string[]> {
  await connectMongoDB();
  const [rows, friendIds, blocked] = await Promise.all([
    FriendProfile.find({ publicPosts: true })
      .select('userId')
      .limit(GRAPH_SCAN_LIMIT)
      .lean<{ userId: mongoose.Types.ObjectId }[]>(),
    friendIdsFor(userId),
    blockedBetween(userId),
  ]);
  const me = String(userId);
  const friendSet = new Set(friendIds);
  return rows
    .map((row) => String(row.userId))
    .filter((id) => id !== me && !friendSet.has(id) && !blocked.has(id));
}

/** The `kind` / `sourceId` half of the feed filter for one chip. */
function discoverKindFilter(kind: DiscoverKind | null): Record<string, unknown> {
  if (kind === 'verse' || kind === 'note') return { kind };
  // The two milestone chips are disjoint, so a finished study appears under
  // "Studies" and nowhere else. Anchored, so the {userId, kind, sourceId}
  // index can still be used.
  if (kind === 'study') return { kind: 'milestone', sourceId: STUDY_SOURCE_RE };
  if (kind === 'milestone') return { kind: 'milestone', sourceId: { $not: STUDY_SOURCE_RE } };
  return {};
}

/**
 * Which references were shared most in the last week, with the opening of the
 * most recent copy of each.
 *
 * Drawn from the same set of publishers as the feed above it, so a kring-only
 * post can never be quoted here. Verses only: a milestone has no reference
 * worth ranking, and a note's "reference" is the passage it hangs under, which
 * would mix two different things into one list.
 */
async function trendingShares(authorIds: string[], now: Date): Promise<TrendingShare[]> {
  if (authorIds.length === 0) return [];
  const since = new Date(now.getTime() - TRENDING_DAYS * 86_400_000);
  const rows = await FriendPost.aggregate<{ _id: string; shareCount: number; preview?: string }>([
    {
      $match: {
        userId: { $in: authorIds.map((id) => oid(id)) },
        kind: 'verse',
        reference: { $type: 'string', $ne: '' },
        createdAt: { $gte: since },
      },
    },
    // Newest first, so `$first` inside the group is the most recent copy.
    { $sort: { createdAt: -1 } },
    { $group: { _id: '$reference', shareCount: { $sum: 1 }, preview: { $first: '$body' } } },
    // Then by reference, so two references shared equally often keep a stable
    // order between two calls instead of swapping places on a refresh.
    { $sort: { shareCount: -1, _id: 1 } },
    { $limit: TRENDING_SHOWN },
  ]);
  return rows.map((row) => ({
    reference: row._id,
    preview: (row.preview ?? '').trim().slice(0, TRENDING_PREVIEW),
    shareCount: row.shareCount,
  }));
}

/**
 * `GET /api/v1/friends/discover` - the Ontdek tab.
 *
 * Public posts of readers who are not in the kring, newest first, plus the
 * week's most shared verses. Paged exactly like `getFeed`: `before` is the
 * `createdAt` of the oldest post on screen, and a short page means the end.
 *
 * `trending` is computed for the first page only - paging must not recompute
 * and resend a list that has not moved.
 */
export async function getDiscover(
  userId: string,
  options: { limit?: number; before?: Date | null; kind?: DiscoverKind | null } = {},
): Promise<FriendsDiscover> {
  await connectMongoDB();
  const limit = Math.min(Math.max(options.limit ?? FEED_PAGE_SIZE, 1), FEED_MAX_PAGE_SIZE);
  const authorIds = await discoverAuthorIds(userId);
  if (authorIds.length === 0) return { posts: [], trending: [] };

  const objectIds = authorIds.map((id) => oid(id));
  const filter: Record<string, unknown> = {
    userId: { $in: objectIds },
    ...discoverKindFilter(options.kind ?? null),
  };
  if (options.before) filter.createdAt = { $lt: options.before };

  const [rows, inFlight, trending] = await Promise.all([
    FriendPost.find(filter).sort({ createdAt: -1 }).limit(limit).lean<PostRow[]>(),
    requestsInFlight(userId),
    options.before ? Promise.resolve([] as TrendingShare[]) : trendingShares(authorIds, new Date()),
  ]);

  const authors = await User.find({ _id: { $in: rows.map((row) => row.userId) } })
    .select(USER_CARD_FIELDS)
    .lean<UserCard[]>();
  const authorById = new Map(authors.map((user) => [String(user._id), user]));

  const me = String(userId);
  return {
    posts: rows.map((row) => {
      const author = String(row.userId);
      return {
        ...toPostView(row, authorById.get(author), me),
        // Friends and the reader's own posts are already out of `authorIds`,
        // so a request in flight is the only thing left that can close the
        // invitation. Decided here rather than in a client, which would have
        // to guess from whichever lists it happened to have loaded.
        canInvite: !inFlight.has(author),
      };
    }),
    trending,
  };
}

/** `POST /api/v1/friends/feed/seen` - the badge goes out. */
export async function markFeedSeen(userId: string, now = new Date()): Promise<FriendMutationResponse> {
  await connectMongoDB();
  await FriendProfile.updateOne(
    { userId: oid(userId) },
    { $set: { feedSeenAt: now }, $setOnInsert: { userId: oid(userId) } },
    { upsert: true },
  );
  return { ok: true };
}

// -------------------------------------------------------------------- posts

function cleanBody(raw: unknown, max: number): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/\s+\n/g, '\n').trim().slice(0, max);
}

/** `POST /api/v1/friends/posts` - sharing by hand, from the verse card or a note. */
export async function createPost(userId: string, body: unknown): Promise<{ post: FriendPostView }> {
  await connectMongoDB();
  const input = (body ?? {}) as FriendPostBody;
  const kind = input.kind === 'verse' || input.kind === 'milestone' ? input.kind : 'note';
  const text = cleanBody(input.body, MAX_POST_BODY);
  const reference = typeof input.reference === 'string' ? input.reference.trim().slice(0, 120) : '';
  if (!text && !reference) throw new FriendsError('EMPTY_POST', 400, tr("lib.friends.service.een-bericht-heeft-tekst-of-een"));

  const created = await FriendPost.create({
    userId: oid(userId),
    kind,
    body: text,
    reference: reference || undefined,
    sourceId: typeof input.sourceId === 'string' ? input.sourceId.slice(0, 200) : undefined,
    likes: [],
    commentCount: 0,
  });

  const author = await User.findById(userId).select(USER_CARD_FIELDS).lean<UserCard>();
  return { post: toPostView(created.toObject() as PostRow, author ?? undefined, String(userId)) };
}

/**
 * A milestone, written server-side on an event that already exists (a plan day
 * finished, a badge earned). Guarded on `sourceId` so a retry or a second
 * device cannot post it twice, and silent when the reader switched milestones
 * off - the caller does not have to know either rule.
 */
export async function postMilestone(
  userId: string,
  milestone: { sourceId: string; body: string; reference?: string },
): Promise<FriendMutationResponse> {
  await connectMongoDB();
  const profile = await profileFor(userId);
  if (profile?.autoShare?.milestones === false) return { ok: false, message: tr("lib.friends.service.mijlpalen-staan-uit") };

  const id = oid(userId);
  const existing = await FriendPost.exists({ userId: id, kind: 'milestone', sourceId: milestone.sourceId });
  if (existing) return { ok: true };

  await FriendPost.create({
    userId: id,
    kind: 'milestone',
    sourceId: milestone.sourceId,
    body: cleanBody(milestone.body, MAX_POST_BODY),
    reference: milestone.reference,
  });
  return { ok: true };
}

/** A post the caller may see: their own, or a friend's. */
async function readablePost(userId: string, postId: string) {
  await connectMongoDB();
  if (!mongoose.isValidObjectId(postId)) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.bericht-niet-gevonden"));
  // `likes` is selected for the notification coalescing rule in notify.ts: how
  // many likes the post already had decides whether this one pushes. The array
  // is tens of entries, so it is cheaper than the extra round trip would be.
  const post = await FriendPost.findById(postId).select('_id userId commentCount likes').lean<PostRow>();
  if (!post) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.bericht-niet-gevonden"));
  const author = String(post.userId);
  if (author !== String(userId) && !(await areFriends(userId, author))) {
    // Not theirs and not a friend's, so the one remaining way in is Ontdek:
    // the writer publishes publicly (`FriendProfile.publicPosts`) and there is
    // no block either way. Checked here rather than in the discover feed
    // because this is what `setLike` and `addComment` go through - a card a
    // reader can see has to be a card they can like.
    const [profile, blocked] = await Promise.all([
      FriendProfile.findOne({ userId: oid(author) })
        .select('publicPosts')
        .lean<{ publicPosts?: boolean } | null>(),
      blockedBetween(userId),
    ]);
    if (profile?.publicPosts !== true || blocked.has(author)) {
      // 404 rather than 403: whether a post exists is itself private.
      throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.bericht-niet-gevonden"));
    }
  }
  return post;
}

/** `POST`/`DELETE /api/v1/friends/posts/:id/like`. */
export async function setLike(userId: string, postId: string, liked: boolean): Promise<FriendMutationResponse> {
  const post = await readablePost(userId, postId);
  const id = oid(userId);
  if (liked) {
    // `$addToSet` on the embedded like is what makes a double tap idempotent.
    const result = await FriendPost.updateOne(
      { _id: post._id, 'likes.userId': { $ne: id } },
      { $push: { likes: { userId: id, at: new Date() } } },
    );
    // Only when a like was actually added. The filter above makes a second tap
    // a no-op, and a no-op must not notify the author all over again.
    if ((result?.modifiedCount ?? 0) > 0) {
      await notifyPostLike({
        authorId: String(post.userId),
        actorId: String(userId),
        postId: String(post._id),
        priorLikes: post.likes?.length ?? 0,
      });
    }
  } else {
    await FriendPost.updateOne({ _id: post._id }, { $pull: { likes: { userId: id } } });
  }
  return { ok: true };
}

/** `GET /api/v1/friends/posts/:id/comments`. */
export async function listComments(userId: string, postId: string): Promise<{ comments: FriendPostCommentView[] }> {
  const post = await readablePost(userId, postId);
  const rows = await FriendPostComment.find({ postId: post._id })
    .sort({ createdAt: 1 })
    .limit(200)
    .lean<{ _id: mongoose.Types.ObjectId; postId: mongoose.Types.ObjectId; userId: mongoose.Types.ObjectId; body?: string; createdAt?: Date }[]>();

  const authors = await User.find({ _id: { $in: rows.map((row) => row.userId) } })
    .select(USER_CARD_FIELDS)
    .lean<UserCard[]>();
  const authorById = new Map(authors.map((user) => [String(user._id), user]));

  return {
    comments: rows.map((row) => ({
      id: String(row._id),
      postId: String(row.postId),
      authorId: String(row.userId),
      authorName: authorById.get(String(row.userId))?.name ?? '',
      authorImage: authorById.get(String(row.userId))?.image ?? null,
      body: row.body ?? '',
      createdAt: (row.createdAt ?? new Date()).toISOString(),
    })),
  };
}

/** `POST /api/v1/friends/posts/:id/comments`. */
export async function addComment(userId: string, postId: string, body: unknown): Promise<FriendMutationResponse> {
  const post = await readablePost(userId, postId);
  const text = cleanBody((body as { body?: unknown })?.body, MAX_COMMENT_BODY);
  if (!text) throw new FriendsError('EMPTY_COMMENT', 400, tr("lib.friends.service.een-reactie-kan-niet-leeg-zijn"));

  const comment = await FriendPostComment.create({ postId: post._id, userId: oid(userId), body: text });
  // Kept beside the comment with `$inc` so the feed query needs no join.
  await FriendPost.updateOne({ _id: post._id }, { $inc: { commentCount: 1 } });
  await notifyPostComment({
    authorId: String(post.userId),
    actorId: String(userId),
    postId: String(post._id),
    commentId: String(comment._id),
    body: text,
    priorComments: post.commentCount ?? 0,
  });
  return { ok: true };
}

// ----------------------------------------------------------------- requests

async function requestViews(
  rows: { _id: mongoose.Types.ObjectId; fromUserId: mongoose.Types.ObjectId; toUserId: mongoose.Types.ObjectId; status?: string; source?: string; createdAt?: Date }[],
  otherSide: 'fromUserId' | 'toUserId',
): Promise<FriendRequestView[]> {
  if (rows.length === 0) return [];
  const ids = rows.map((row) => String(row[otherSide]));
  const summaries = await summariesFor(ids);
  const byId = new Map(summaries.map((summary) => [summary.userId, summary]));
  return rows
    .map((row) => {
      const user = byId.get(String(row[otherSide]));
      if (!user) return null;
      return {
        id: String(row._id),
        status: (row.status ?? 'pending') as FriendRequestView['status'],
        source: (row.source ?? 'code') as FriendSource,
        createdAt: (row.createdAt ?? new Date()).toISOString(),
        user,
      };
    })
    .filter((view): view is FriendRequestView => view !== null);
}

/** `GET /api/v1/friends/requests`. */
export async function getRequests(userId: string): Promise<FriendRequestsResponse> {
  await connectMongoDB();
  const id = oid(userId);
  const [incomingRows, outgoingRows] = await Promise.all([
    FriendRequest.find({ toUserId: id, status: 'pending' }).sort({ createdAt: -1 }).limit(100).lean(),
    FriendRequest.find({ fromUserId: id, status: 'pending' }).sort({ createdAt: -1 }).limit(100).lean(),
  ]);
  const [incoming, outgoing] = await Promise.all([
    requestViews(incomingRows as never, 'fromUserId'),
    requestViews(outgoingRows as never, 'toUserId'),
  ]);
  return { incoming, outgoing };
}

/**
 * Resolve who a request is for: a user id, or the invite code from
 * `/api/v1/referral` - so one link and one code serve both "word Pro-vriend"
 * and "word vrienden", and a reader never has to know which is which.
 */
async function resolveTarget(input: { userId?: string; code?: string }): Promise<string> {
  await connectMongoDB();
  if (input.userId && mongoose.isValidObjectId(input.userId)) {
    const found = await User.exists({ _id: oid(input.userId) });
    if (found) return String(input.userId);
  }
  const code = normaliseReferralCode(input.code);
  if (code) {
    const owner = await User.findOne({ referralCode: code }).select('_id').lean<{ _id: mongoose.Types.ObjectId }>();
    if (owner) return String(owner._id);
  }
  throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.we-konden-deze-persoon-niet-vinden"));
}

/**
 * `POST /api/v1/friends/requests`.
 *
 * Accepts at once when the other side already asked - two people inviting each
 * other should become friends, not sit in each other's inbox. A declined or
 * cancelled request is reopened rather than duplicated, which is what the
 * unique index on the ordered pair forces anyway.
 */
export async function sendRequest(
  userId: string,
  body: unknown,
  now = new Date(),
): Promise<FriendMutationResponse & { status?: 'pending' | 'accepted' }> {
  await connectMongoDB();
  const input = (body ?? {}) as { userId?: string; code?: string; source?: FriendSource };
  const targetId = await resolveTarget(input);
  if (targetId === String(userId)) {
    throw new FriendsError('OWN_CODE', 400, tr("lib.friends.service.dat-is-je-eigen-uitnodiging"));
  }

  const blocked = await blockedBetween(userId);
  if (blocked.has(targetId)) throw new FriendsError('BLOCKED', 403, tr("lib.friends.service.dat-kan-niet"));

  if (await areFriends(userId, targetId)) return { ok: true, status: 'accepted', message: tr("lib.friends.service.jullie-zijn-al-vrienden") };

  const source: FriendSource = input.source === 'contacts' || input.source === 'link' || input.source === 'qr' ? input.source : 'code';

  // They asked first: accept instead of queueing a mirror request.
  const mirrored = await FriendRequest.findOne({ fromUserId: oid(targetId), toUserId: oid(userId), status: 'pending' }).select('_id');
  if (mirrored) {
    await acceptRequest(userId, String(mirrored._id), now);
    return { ok: true, status: 'accepted', message: tr("lib.friends.service.jullie-zijn-nu-vrienden") };
  }

  await FriendRequest.updateOne(
    { fromUserId: oid(userId), toUserId: oid(targetId) },
    { $set: { status: 'pending', source, respondedAt: null }, $setOnInsert: { createdAt: now } },
    { upsert: true },
  );
  // Awaited, and unable to fail this: see the contract in lib/friends/notify.ts.
  await notifyFriendRequest(targetId, String(userId));
  return { ok: true, status: 'pending', message: tr("lib.friends.service.verzoek-verstuurd") };
}

/**
 * `POST /api/v1/friends/requests/:id/accept`.
 *
 * The pair document is written with `$setOnInsert` on the ordered pair, so
 * accepting twice - two taps, two devices - produces one vriendschap and no
 * duplicate-key error.
 */
export async function acceptRequest(userId: string, requestId: string, now = new Date()): Promise<FriendMutationResponse> {
  await connectMongoDB();
  if (!mongoose.isValidObjectId(requestId)) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.verzoek-niet-gevonden"));

  const request = await FriendRequest.findOne({ _id: oid(requestId), toUserId: oid(userId) }).select('_id fromUserId status source');
  if (!request) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.verzoek-niet-gevonden"));
  if (request.status !== 'pending') return { ok: true, message: tr("lib.friends.service.dit-verzoek-is-al-beantwoord") };

  const [userAId, userBId] = orderPair(String(userId), String(request.fromUserId));
  await Friendship.updateOne(
    { userAId: oid(userAId), userBId: oid(userBId) },
    { $setOnInsert: { userAId: oid(userAId), userBId: oid(userBId), source: request.source ?? 'code', createdAt: now } },
    { upsert: true },
  );
  await FriendRequest.updateOne({ _id: request._id }, { $set: { status: 'accepted', respondedAt: now } });
  // The person who asked is the one told, not the one who accepted.
  return { ok: true, message: tr("lib.friends.service.jullie-zijn-nu-vrienden") };
}

/** `POST /api/v1/friends/requests/:id/decline` - or cancel, when it is the caller's own. */
export async function respondRequest(
  userId: string,
  requestId: string,
  action: 'decline' | 'cancel',
  now = new Date(),
): Promise<FriendMutationResponse> {
  await connectMongoDB();
  if (!mongoose.isValidObjectId(requestId)) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.verzoek-niet-gevonden"));
  const filter =
    action === 'decline'
      ? { _id: oid(requestId), toUserId: oid(userId) }
      : { _id: oid(requestId), fromUserId: oid(userId) };
  const result = await FriendRequest.updateOne(filter, {
    $set: { status: action === 'decline' ? 'declined' : 'cancelled', respondedAt: now },
  });
  if (result.matchedCount === 0) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.verzoek-niet-gevonden"));
  return { ok: true };
}

/** `DELETE /api/v1/friends/:userId` - the one pair document goes. */
export async function removeFriend(userId: string, otherId: string): Promise<FriendMutationResponse> {
  await connectMongoDB();
  if (!mongoose.isValidObjectId(otherId)) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.niet-gevonden"));
  const [userAId, userBId] = orderPair(String(userId), String(otherId));
  await Friendship.deleteOne({ userAId: oid(userAId), userBId: oid(userBId) });
  // The record of who asked goes too, so a later invitation starts clean.
  await FriendRequest.deleteMany({
    $or: [
      { fromUserId: oid(userId), toUserId: oid(otherId) },
      { fromUserId: oid(otherId), toUserId: oid(userId) },
    ],
  });
  return { ok: true };
}

/** `POST /api/v1/friends/:userId/block` - removes the vriendschap as well. */
export async function blockUser(userId: string, otherId: string): Promise<FriendMutationResponse> {
  await connectMongoDB();
  if (!mongoose.isValidObjectId(otherId)) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.niet-gevonden"));
  await removeFriend(userId, otherId);
  await FriendProfile.updateOne(
    { userId: oid(userId) },
    { $addToSet: { blocked: oid(otherId) }, $setOnInsert: { userId: oid(userId) } },
    { upsert: true },
  );
  return { ok: true };
}

/**
 * `DELETE /api/v1/friends/:userId/block` - the reverse of `blockUser`, which
 * was write-once until now.
 *
 * `$pull` only. It deliberately does NOT restore the vriendschap: blocking
 * deleted the pair document, and putting it back would hand someone a friend
 * they never re-accepted. They can invite each other again.
 */
export async function unblockUser(userId: string, otherId: string): Promise<FriendMutationResponse> {
  await connectMongoDB();
  if (!mongoose.isValidObjectId(otherId)) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.niet-gevonden"));
  await FriendProfile.updateOne({ userId: oid(userId) }, { $pull: { blocked: oid(otherId) } });
  return { ok: true, message: tr("lib.friends.service.blokkering-opgeheven-jullie-zijn-geen-vrienden") };
}

// ------------------------------------------------------------------ moderation

/**
 * `POST /api/v1/friends/posts/:id/report`, for the post or for one comment
 * under it (`commentId`).
 *
 * Goes through `readablePost`, so reporting a stranger's post is the same 404
 * as liking it: the report endpoint must not become a way to probe for posts.
 * The write is an upsert on `{reporterId, targetKind, targetId}` - the unique
 * index on `models/Report.js` - so tapping twice updates the reason instead of
 * filling the queue.
 */
export async function reportContent(
  userId: string,
  postId: string,
  body: unknown,
): Promise<FriendMutationResponse> {
  const post = await readablePost(userId, postId);
  const input = (body ?? {}) as FriendReportBody;
  const reason = REPORT_REASONS.includes(input.reason) ? (input.reason as ReportReason) : null;
  if (!reason) throw new FriendsError('BAD_REASON', 400, tr("lib.friends.service.kies-een-reden-voor-je-melding"));
  const note = cleanBody(input.note, MAX_REPORT_NOTE);

  let targetKind: 'post' | 'comment' = 'post';
  let targetId = post._id;
  let targetUserId = post.userId;

  if (typeof input.commentId === 'string' && input.commentId.length > 0) {
    if (!mongoose.isValidObjectId(input.commentId)) {
      throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.reactie-niet-gevonden"));
    }
    // Scoped to this post, so a comment id from elsewhere cannot be attached
    // to a post the caller happens to be able to read.
    const comment = await FriendPostComment.findOne({ _id: oid(input.commentId), postId: post._id })
      .select('_id userId')
      .lean<{ _id: mongoose.Types.ObjectId; userId: mongoose.Types.ObjectId } | null>();
    if (!comment) throw new FriendsError('NOT_FOUND', 404, tr("lib.friends.service.reactie-niet-gevonden"));
    targetKind = 'comment';
    targetId = comment._id;
    targetUserId = comment.userId;
  }

  if (String(targetUserId) === String(userId)) {
    throw new FriendsError('OWN_CONTENT', 400, tr("lib.friends.service.je-kunt-je-eigen-bericht-niet"));
  }

  await Report.updateOne(
    { reporterId: oid(userId), targetKind, targetId },
    {
      $set: { reason, note, status: 'new' },
      $setOnInsert: { reporterId: oid(userId), targetKind, targetId, targetUserId },
    },
    { upsert: true },
  );

  // One line per report in the function logs, so the queue is visible before
  // there is a screen for it.
  console.warn(`[friends-report] ${targetKind} ${String(targetId)} gemeld als "${reason}"`);
  return { ok: true, message: tr("lib.friends.service.bedankt-we-kijken-ernaar") };
}

// ----------------------------------------------------------------- settings

/** Name and picture per blocked user, which is all an "opheffen" row needs. */
async function blockedUsers(ids: mongoose.Types.ObjectId[]): Promise<BlockedUser[]> {
  if (ids.length === 0) return [];
  await connectMongoDB();
  const users = await User.find({ _id: { $in: ids } })
    .select(USER_CARD_FIELDS)
    .lean<UserCard[]>();
  return users.map((user) => ({
    userId: String(user._id),
    name: user.name ?? '',
    image: user.image ?? null,
  }));
}

export async function getSettings(userId: string): Promise<FriendSettings> {
  const profile = await profileFor(userId);
  return {
    // Only an explicit false is off: a legacy row without the field reads as findable.
    discoverable: profile?.discoverable !== false,
    // Absent reads as off: a publishing permission is never assumed.
    publicPosts: Boolean(profile?.publicPosts),
    autoShare: {
      milestones: profile?.autoShare?.milestones !== false,
      verses: Boolean(profile?.autoShare?.verses),
      notes: Boolean(profile?.autoShare?.notes),
    },
    hasContactHashes: Boolean((profile?.phoneHashes?.length ?? 0) + (profile?.emailHashes?.length ?? 0)),
    // Absent reads as on, like the schema default: the book itself is only
    // ever written by a build that showed the disclosure saying so.
    contactJoinAlerts: profile?.contactJoinAlerts !== false,
    // A count, never the hashes: enough for "vergeten" to know there is
    // something to forget, and for an export to say how much.
    contactBookSize: await contactBookSize(userId),
    // Blocking had no reverse and no list: a reader could block someone and
    // then had no way to see or undo it. The list is nearly always empty, so
    // it rides along with the switches rather than costing its own call.
    blocked: await blockedUsers(profile?.blocked ?? []),
  };
}

export async function updateSettings(userId: string, body: unknown): Promise<FriendSettings> {
  await connectMongoDB();
  const input = (body ?? {}) as {
    discoverable?: unknown;
    publicPosts?: unknown;
    contactJoinAlerts?: unknown;
    autoShare?: Record<string, unknown>;
  };
  const set: Record<string, unknown> = {};
  if (typeof input.discoverable === 'boolean') set.discoverable = input.discoverable;
  if (typeof input.publicPosts === 'boolean') set.publicPosts = input.publicPosts;
  if (typeof input.contactJoinAlerts === 'boolean') set.contactJoinAlerts = input.contactJoinAlerts;
  for (const key of ['milestones', 'verses', 'notes'] as const) {
    const value = input.autoShare?.[key];
    // `$set` on the named path only - never the whole `autoShare` object, so
    // one switch cannot silently reset the other two.
    if (typeof value === 'boolean') set[`autoShare.${key}`] = value;
  }
  if (Object.keys(set).length > 0) {
    await FriendProfile.updateOne(
      { userId: oid(userId) },
      { $set: set, $setOnInsert: { userId: oid(userId) } },
      { upsert: true },
    );
  }
  // Off is a deletion, not a flag: the stored address book goes with it.
  if (input.contactJoinAlerts === false) await deleteContactBook(userId);
  // Findable again with hashes still on file is the same news as becoming
  // findable for the first time, for whoever has this reader in their contacts.
  if (input.discoverable === true) {
    const profile = await FriendProfile.findOne({ userId: oid(userId) })
      .select('phoneHashes emailHashes')
      .lean<{ phoneHashes?: string[]; emailHashes?: string[] } | null>();
    await announceFindable(userId, [...(profile?.phoneHashes ?? []), ...(profile?.emailHashes ?? [])]);
  }
  return getSettings(userId);
}

// ---------------------------------------------------------------- discovery

/**
 * `POST /api/v1/friends/discovery/hashes` - the caller's OWN identifiers, so
 * others can find them. Hashing happens here, from the raw values the client
 * holds anyway (its own number and e-mail), and sets `discoverable`.
 */
export async function saveOwnHashes(
  userId: string,
  body: unknown,
): Promise<FriendMutationResponse> {
  const pepper = contactPepper();
  if (!pepper) throw new FriendsError('UNAVAILABLE', 503, tr("lib.friends.service.vrienden-vinden-via-contacten-kan-nu"));
  await connectMongoDB();

  const input = (body ?? {}) as { phone?: unknown; email?: unknown; country?: unknown; discoverable?: unknown };
  const country = typeof input.country === 'string' ? input.country.toUpperCase().slice(0, 2) : 'NL';

  const phoneHashes: string[] = [];
  const emailHashes: string[] = [];
  if (typeof input.phone === 'string') {
    const normalised = normalisePhone(input.phone, country);
    if (normalised) phoneHashes.push(hashIdentifier(normalised, pepper));
  }
  if (typeof input.email === 'string') {
    const normalised = normaliseEmail(input.email);
    if (normalised) emailHashes.push(hashIdentifier(normalised, pepper));
  }

  // The account's own address is hashed too, so "mijn e-mail" needs no extra
  // step from the reader.
  const me = await User.findById(userId).select('email').lean<{ email?: string }>();
  const own = normaliseEmail(me?.email ?? '');
  if (own) {
    const hash = hashIdentifier(own, pepper);
    if (!emailHashes.includes(hash)) emailHashes.push(hash);
  }

  // A number given here replaces the stored one rather than piling up next to
  // it: a reader who changed number should not stay findable by the old one,
  // which may by now belong to somebody else. No number leaves it as it was.
  const set: Record<string, unknown> = { discoverable: input.discoverable === false ? false : true };
  const addToSet: Record<string, unknown> = { emailHashes: { $each: emailHashes } };
  if (phoneHashes.length > 0) set.phoneHashes = phoneHashes;

  await FriendProfile.updateOne(
    { userId: oid(userId) },
    {
      $set: set,
      $addToSet: addToSet,
      $setOnInsert: { userId: oid(userId) },
    },
    { upsert: true },
  );

  // Only somebody who chose to be findable is ever announced to the people
  // who have them in their contacts (lib/friends/contactAlerts.ts).
  if (set.discoverable === true) {
    const saved = await FriendProfile.findOne({ userId: oid(userId) })
      .select('phoneHashes emailHashes')
      .lean<{ phoneHashes?: string[]; emailHashes?: string[] } | null>();
    await announceFindable(userId, [...(saved?.phoneHashes ?? []), ...(saved?.emailHashes ?? [])]);
  }
  return { ok: true };
}

/**
 * `POST /api/v1/friends/discovery/match`.
 *
 * Only accounts that chose to be findable come back, with their name and
 * picture, plus `matchedHashes`: which of the caller's OWN uploaded hashes
 * belong to that account, so the app can tell which address-book entries
 * already use BijbelStudie and leave them out of "Nodig uit". That tells the
 * caller nothing they could not learn by matching one contact at a time; it
 * only saves the round trips. A row never carries any other hash.
 *
 * The uploaded hashes are dropped after the match, unless the app asked for
 * them to be kept (`retain: true`, sent only by builds whose disclosure says
 * so) and the reader left contact alerts on - then they go into their own
 * `FriendContactBook`, linked to the reader only (lib/friends/contactAlerts.ts).
 */
export async function matchContacts(
  userId: string,
  body: unknown,
): Promise<ContactMatchResponse> {
  if (!contactPepper()) throw new FriendsError('UNAVAILABLE', 503, tr("lib.friends.service.vrienden-vinden-via-contacten-kan-nu"));
  await connectMongoDB();

  const input = (body ?? {}) as { phoneHashes?: unknown; emailHashes?: unknown; retain?: unknown };
  const phoneHashes = sanitiseHashes(input.phoneHashes, MAX_MATCH_HASHES);
  const emailHashes = sanitiseHashes(input.emailHashes, MAX_MATCH_HASHES);
  if (phoneHashes.length === 0 && emailHashes.length === 0) return { found: [] };

  const retained = input.retain === true ? await keepContactBook(userId, [...phoneHashes, ...emailHashes]) : false;

  const rows = await FriendProfile.find({
    discoverable: true,
    userId: { $ne: oid(userId) },
    $or: [
      ...(phoneHashes.length > 0 ? [{ phoneHashes: { $in: phoneHashes } }] : []),
      ...(emailHashes.length > 0 ? [{ emailHashes: { $in: emailHashes } }] : []),
    ],
  })
    .select('userId phoneHashes emailHashes')
    .limit(200)
    .lean<{ userId: mongoose.Types.ObjectId; phoneHashes?: string[]; emailHashes?: string[] }[]>();

  // A verzoek already in flight either way is left out too, as
  // `getSuggestions` does: the app folds these into "Mensen die je misschien
  // kent", where a row offering "Toevoegen" for a pending verzoek is wrong.
  const [existing, blocked, inFlight] = await Promise.all([
    friendIdsFor(userId),
    blockedBetween(userId),
    requestsInFlight(userId),
  ]);
  const already = new Set(existing);
  const uploadedPhones = new Set(phoneHashes);
  const uploadedEmails = new Set(emailHashes);
  const matched = new Map<string, string[]>();
  // Every one of the caller's own hashes that belongs to a findable account
  // they may see - including existing friends and pending verzoeken, who are
  // not offered "Toevoegen" but must not be offered "Uitnodigen" either.
  // Never a blocked account's: whether they use the app is theirs to keep.
  const known = new Set<string>();
  for (const row of rows) {
    const id = String(row.userId);
    if (blocked.has(id)) continue;
    const hashes = [
      ...(row.phoneHashes ?? []).filter((hash) => uploadedPhones.has(hash)),
      ...(row.emailHashes ?? []).filter((hash) => uploadedEmails.has(hash)),
    ];
    for (const hash of hashes) known.add(hash);
    if (already.has(id) || inFlight.has(id)) continue;
    matched.set(id, hashes);
  }

  const summaries = await summariesFor([...matched.keys()]);
  const found: ContactMatch[] = summaries.map((summary) => ({
    ...summary,
    matchedHashes: matched.get(summary.userId) ?? [],
  }));
  return { found, retained, knownHashes: [...known] };
}

/**
 * What `DELETE /api/v1/friends/discovery` forgets:
 * - `own`: my own hashes, so nobody finds me by contact (the findability
 *   switch going off);
 * - `contacts`: the hashed address book kept for contact alerts;
 * - `all` (the default, and what every older client sends): both.
 */
export type ForgetScope = 'own' | 'contacts' | 'all';

export function forgetScopeFrom(raw: string | null | undefined): ForgetScope {
  return raw === 'own' || raw === 'contacts' ? raw : 'all';
}

/** `DELETE /api/v1/friends/discovery` - forget what `scope` names, really. */
export async function forgetDiscovery(userId: string, scope: ForgetScope = 'all'): Promise<FriendMutationResponse> {
  await connectMongoDB();
  if (scope !== 'contacts') {
    await FriendProfile.updateOne(
      { userId: oid(userId) },
      { $set: { discoverable: false, phoneHashes: [], emailHashes: [] } },
    );
  }
  if (scope !== 'own') await deleteContactBook(userId);
  return { ok: true };
}

/**
 * The invite code to put on a link or a QR. The same code `/api/v1/referral`
 * hands out, created on first ask.
 */
export async function inviteCodeFor(userId: string): Promise<string> {
  return ensureReferralCode(userId);
}
