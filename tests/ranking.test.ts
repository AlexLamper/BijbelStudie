import { beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * The Ranglijst (lib/ranking.ts). No database: `models/User` is a small
 * in-memory stand-in that understands only the filters this module sends.
 */

type Doc = {
  _id: string;
  name?: string;
  email?: string;
  image?: string;
  xp?: number;
  ranking?: { participate?: boolean };
  rankingMonth?: { key?: string; xp?: number };
  subscribed?: boolean;
  storePremium?: boolean;
  stripeSubscriptionId?: string;
  compedProUntil?: Date;
};

const store = vi.hoisted(() => ({
  users: [] as unknown[],
  blocked: new Set<string>(),
  unfindable: [] as string[],
  writes: [] as unknown[],
  topReads: 0,
  counts: 0,
}));

vi.mock('../lib/mongodb', () => ({ default: async () => ({}) }));
vi.mock('../lib/friends/blocks', () => ({ blockedIdsFor: async () => store.blocked }));
vi.mock('../models/FriendProfile', () => ({
  default: {
    find: () => ({ select: () => ({ lean: async () => store.unfindable.map((userId) => ({ userId })) }) }),
  },
}));
vi.mock('../lib/apiAuth', () => {
  class UnauthorizedError extends Error {}
  return {
    UnauthorizedError,
    requireUser: async (req: Request) => {
      const id = req.headers.get('x-test-user');
      if (!id) throw new UnauthorizedError();
      return { id };
    },
  };
});
vi.mock('../models/User', () => {
  type Any = Record<string, unknown>;
  const read = (doc: unknown, path: string): unknown =>
    path.split('.').reduce<unknown>((at, part) => (at as Any | undefined)?.[part], doc);
  const plain = (v: unknown) => (v && typeof v === 'object' && !Array.isArray(v) && 'toHexString' in v ? String(v) : v);
  const test = (value: unknown, rule: unknown): boolean => {
    if (rule && typeof rule === 'object' && !('toHexString' in rule)) {
      return Object.entries(rule as Any).every(([op, raw]) => {
        const arg = Array.isArray(raw) ? raw.map(plain) : plain(raw);
        // Like MongoDB: a comparison with a missing field matches nothing.
        if (op === '$gt') return value !== undefined && (value as number) > (arg as number);
        if (op === '$gte') return value !== undefined && (value as number) >= (arg as number);
        if (op === '$lt') return value !== undefined && (value as number) < (arg as number);
        if (op === '$ne') return value !== arg;
        if (op === '$in') return (arg as unknown[]).includes(value);
        if (op === '$nin') return !(arg as unknown[]).includes(value);
        if (op === '$not') return !test(value, raw);
        throw new Error(`unknown operator ${op}`);
      });
    }
    return value === plain(rule);
  };
  const matches = (doc: unknown, filter: Any): boolean =>
    Object.entries(filter).every(([path, rule]) =>
      path === '$or'
        ? (rule as Any[]).some((part) => matches(doc, part))
        : path === '$nor'
          ? !(rule as Any[]).some((part) => matches(doc, part))
          : test(read(doc, path), rule),
    );
  const query = (docs: unknown[], one: boolean) => {
    let out = docs;
    const chain = {
      select: () => chain,
      sort: (by: Any) => {
        out = [...out].sort((a, b) => {
          for (const [path, dir] of Object.entries(by)) {
            const [x, y] = [read(a, path), read(b, path)] as [number, number];
            if (x !== y) return (x > y ? 1 : -1) * (dir as number);
          }
          return 0;
        });
        return chain;
      },
      limit: (n: number) => {
        out = out.slice(0, n);
        return chain;
      },
      lean: async () => (one ? (out[0] ?? null) : out),
    };
    return chain;
  };
  return {
    default: {
      find: (filter: Any) => {
        store.topReads += 1;
        return query(store.users.filter((u) => matches(u, filter)), false);
      },
      findOne: (filter: Any) => query(store.users.filter((u) => matches(u, filter)), true),
      findById: (id: string) => query(store.users.filter((u) => read(u, '_id') === id), true),
      countDocuments: async (filter: Any) => {
        store.counts += 1;
        return store.users.filter((u) => matches(u, filter)).length;
      },
      updateOne: async (filter: Any, update: Record<string, Any>) => {
        store.writes.push({ filter, update });
        const doc = store.users.find((u) => matches(u, filter)) as Any | undefined;
        if (!doc) return { matchedCount: 0 };
        for (const [op, paths] of Object.entries(update)) {
          for (const [path, value] of Object.entries(paths)) {
            const [head, leaf] = path.split('.');
            const target = (doc[head] ??= {}) as Any;
            target[leaf] = op === '$inc' ? ((target[leaf] as number) ?? 0) + (value as number) : value;
          }
        }
        return { matchedCount: 1 };
      },
    },
  };
});

import { GET, PATCH } from '../app/api/v1/ranking/route';
import {
  RANKING_ROWS,
  addMonthXp,
  clearRankingCache,
  monthKey,
  openId,
  publicName,
  readRanking,
  sealId,
  setParticipation,
} from '../lib/ranking';

const NOW = new Date('2026-12-15T12:00:00Z');
const id = (n: number) => n.toString(16).padStart(24, '0');

function reader(n: number, xp: number, extra: Partial<Doc> = {}): Doc {
  return {
    _id: id(n),
    name: `Lezer${n} Achternaam`,
    email: `lezer${n}@example.test`,
    xp: xp * 10,
    ranking: { participate: true },
    rankingMonth: { key: '2026-12', xp },
    ...extra,
  };
}

function given(...docs: Doc[]) {
  store.users = docs;
  clearRankingCache();
}

beforeEach(() => {
  store.blocked = new Set();
  store.unfindable = [];
  store.writes = [];
  store.topReads = 0;
  store.counts = 0;
  given();
});

describe('monthKey', () => {
  it('turns over at midnight in Amsterdam, not in UTC', () => {
    expect(monthKey(new Date('2026-11-30T22:59:00Z'))).toBe('2026-11');
    expect(monthKey(new Date('2026-11-30T23:00:00Z'))).toBe('2026-12');
    // Summer time: two hours ahead.
    expect(monthKey(new Date('2026-06-30T22:00:00Z'))).toBe('2026-07');
  });
});

describe('publicName', () => {
  it('is the first name and one letter of the last', () => {
    expect(publicName('Anna Visser')).toBe('Anna V.');
    expect(publicName('  Jan   van der berg ')).toBe('Jan B.');
    expect(publicName('Esther')).toBe('Esther');
    expect(publicName('Anna 123')).toBe('Anna');
  });

  it('never shows an e-mail address, or the part before the @', () => {
    expect(publicName('anna@example.test')).toBe('Lezer');
    expect(publicName('Anna anna@example.test')).toBe('Lezer');
    expect(publicName('anna.visser06', 'Anna.Visser06@example.test')).toBe('Lezer');
    expect(publicName('')).toBe('Lezer');
    expect(publicName(null)).toBe('Lezer');
  });
});

describe('sealId', () => {
  it('is stable, opens again and does not contain the account id', () => {
    const token = sealId(id(7));
    expect(sealId(id(7))).toBe(token);
    expect(openId(token)).toBe(id(7));
    expect(Buffer.from(token, 'base64url').toString('hex')).not.toContain(id(7));
  });

  it('refuses a made-up token', () => {
    expect(openId(id(7))).toBeNull();
    expect(openId(Buffer.alloc(16, 1).toString('base64url'))).toBeNull();
    expect(openId('')).toBeNull();
  });
});

describe('addMonthXp', () => {
  const month = () => (store.users[0] as Doc).rankingMonth;

  it('starts the counter, adds to it, and starts over in a new month', async () => {
    given({ _id: id(1), xp: 500 });
    await addMonthXp(id(1), 15, NOW);
    expect(month()).toEqual({ key: '2026-12', xp: 15 });
    await addMonthXp(id(1), 5, NOW);
    expect(month()).toEqual({ key: '2026-12', xp: 20 });
    await addMonthXp(id(1), 10, new Date('2027-01-01T10:00:00Z'));
    expect(month()).toEqual({ key: '2027-01', xp: 10 });
  });

  it('keeps every grant when several land at once on a new month', async () => {
    given({ _id: id(1), rankingMonth: { key: '2026-11', xp: 900 } });
    await Promise.all([addMonthXp(id(1), 15, NOW), addMonthXp(id(1), 5, NOW), addMonthXp(id(1), 3, NOW)]);
    expect(month()).toEqual({ key: '2026-12', xp: 23 });
  });

  it('drops a late grant for a month that is over', async () => {
    given({ _id: id(1), rankingMonth: { key: '2027-01', xp: 10 } });
    await addMonthXp(id(1), 15, NOW);
    expect(month()).toEqual({ key: '2027-01', xp: 10 });
  });

  it('writes nothing for zero XP and only ever its own two paths', async () => {
    given({ _id: id(1) });
    await addMonthXp(id(1), 0, NOW);
    expect(store.writes).toHaveLength(0);
    await addMonthXp(id(1), 5, NOW);
    for (const { update } of store.writes as { update: Record<string, object> }[]) {
      for (const [op, paths] of Object.entries(update)) {
        expect(['$inc', '$set']).toContain(op);
        for (const path of Object.keys(paths)) expect(path).toMatch(/^rankingMonth\.(key|xp)$/);
      }
    }
  });

  it('never throws, so the XP that was paid stays paid', async () => {
    const User = (await import('../models/User')).default as unknown as { updateOne: unknown };
    const real = User.updateOne;
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    User.updateOne = async () => {
      throw new Error('down');
    };
    await expect(addMonthXp(id(1), 5, NOW)).resolves.toBeUndefined();
    User.updateOne = real;
    log.mockRestore();
  });
});

describe('readRanking', () => {
  it('orders by XP of the period and says where the reader stands', async () => {
    given(reader(1, 100), reader(2, 300, { xp: 1 }), reader(3, 200));
    const view = await readRanking(id(1), 'month', NOW);
    expect(view).toMatchObject({ period: 'month', label: 'december', participating: true, total: 3 });
    expect(view.rows.map((r) => [r.rank, r.name, r.xp, r.isMe])).toEqual([
      [1, 'Lezer2 A.', 300, false],
      [2, 'Lezer3 A.', 200, false],
      [3, 'Lezer1 A.', 100, true],
    ]);
    expect(view.me).toMatchObject({ rank: 3, xp: 100, xpToNext: 101 });

    const all = await readRanking(id(1), 'all', NOW);
    expect(all.rows.map((r) => r.xp)).toEqual([2000, 1000, 1]);
  });

  it('has everyone in it but who stepped out', async () => {
    given(
      reader(1, 100),
      reader(2, 900, { ranking: { participate: false } }),
      reader(3, 800, { ranking: undefined }),
    );
    const view = await readRanking(id(1), 'month', NOW);
    expect(view.total).toBe(2);
    expect(view.rows.map((r) => r.xp)).toEqual([800, 100]);
    expect(await readRanking(id(3), 'month', NOW)).toMatchObject({ participating: true, me: { rank: 1 } });

    const outsider = await readRanking(id(2), 'month', NOW);
    expect(outsider).toMatchObject({ participating: false, me: null, total: 2 });
    expect(outsider.rows.some((r) => r.isMe)).toBe(false);
  });

  it('leaves out who is not findable, unless they stepped in themselves', async () => {
    given(reader(1, 100), reader(2, 900, { ranking: undefined }), reader(3, 800));
    store.unfindable = [id(2), id(3)];
    const view = await readRanking(id(1), 'month', NOW);
    expect(view.rows.map((r) => r.xp)).toEqual([800, 100]);
    expect(view.total).toBe(2);
    expect(await readRanking(id(2), 'month', NOW)).toMatchObject({ participating: false, me: null });
    expect(await readRanking(id(3), 'month', NOW)).toMatchObject({ participating: true, me: { rank: 1 } });
  });

  it('does not count the XP of another month', async () => {
    given(reader(1, 5), reader(2, 900, { rankingMonth: { key: '2026-11', xp: 900 } }));
    const view = await readRanking(id(1), 'month', NOW);
    expect(view.rows).toHaveLength(1);
    expect(view.total).toBe(2);
    // Taking part, nothing earned yet: a place after everyone who did.
    clearRankingCache();
    const other = await readRanking(id(2), 'month', NOW);
    expect(other.me).toMatchObject({ rank: 2, xp: 0, xpToNext: 6 });
    expect(other.rows).toHaveLength(1);
  });

  it('gives no account id, e-mail or last name away', async () => {
    const photo = `https://www.bijbelstudie.io/api/v1/avatars/${id(2)}?v=17`;
    given(
      reader(1, 100),
      reader(2, 200, { image: photo, name: 'Sanne Geheim' }),
      reader(3, 50, { image: 'data:image/png;base64,AAAA' }),
    );
    const view = await readRanking(id(1), 'month', NOW);
    const sent = JSON.stringify(view);
    for (const secret of [id(1), id(2), id(3), 'example.test', 'Geheim']) expect(sent).not.toContain(secret);
    expect(view.rows[0].image).toBe(`https://www.bijbelstudie.io/api/v1/ranking/photo/${sealId(id(2))}?v=17`);
    expect(view.rows[2].image).toBeNull();
  });

  it('says who has Pro, and not after a gift ran out', async () => {
    const past = new Date('2026-12-14T12:00:00Z');
    given(
      reader(1, 100, { storePremium: true }),
      reader(2, 90, { subscribed: true }),
      reader(3, 80, { subscribed: true, compedProUntil: past }),
      reader(4, 70, { subscribed: true, compedProUntil: new Date('2026-12-16T12:00:00Z') }),
      reader(5, 60, { subscribed: true, compedProUntil: past, stripeSubscriptionId: 'sub_1' }),
      reader(6, 50),
    );
    const view = await readRanking(id(1), 'month', NOW);
    expect(view.rows.map((r) => r.pro)).toEqual([true, true, false, true, true, false]);
    expect(view.me?.pro).toBe(true);
  });

  it('closes up around someone who is blocked', async () => {
    given(reader(1, 100), reader(2, 300), reader(3, 200));
    store.blocked = new Set([id(2)]);
    const view = await readRanking(id(1), 'month', NOW);
    expect(view.rows.map((r) => [r.rank, r.xp])).toEqual([
      [1, 200],
      [2, 100],
    ]);
    expect(view.total).toBe(2);
    expect(view.me?.rank).toBe(2);
  });

  it('sends at most fifty rows and still finds a reader far below them', async () => {
    given(...Array.from({ length: 80 }, (_, i) => reader(i + 1, 1000 - i * 10)));
    const view = await readRanking(id(75), 'month', NOW);
    expect(view.rows).toHaveLength(RANKING_ROWS);
    expect(view.rows.some((r) => r.isMe)).toBe(false);
    expect(view.me).toMatchObject({ rank: 75, xp: 260, xpToNext: 11 });
    expect(view.total).toBe(80);

    store.blocked = new Set([id(1), id(70)]);
    expect((await readRanking(id(75), 'month', NOW)).me?.rank).toBe(73);
  });

  it('breaks a tie the same way in the list and below it', async () => {
    given(...Array.from({ length: 70 }, (_, i) => reader(i + 1, 40)));
    expect((await readRanking(id(20), 'month', NOW)).me).toMatchObject({ rank: 20, xpToNext: 1 });
    expect((await readRanking(id(65), 'month', NOW)).me).toMatchObject({ rank: 65, xpToNext: 1 });
  });

  it('reads the top once for everyone, but the own XP every time', async () => {
    given(reader(1, 100), reader(2, 110), reader(3, 50));
    await Promise.all([readRanking(id(1), 'month', NOW), readRanking(id(2), 'month', NOW)]);
    expect(store.topReads).toBe(1);

    (store.users[0] as Doc).rankingMonth!.xp = 115;
    const view = await readRanking(id(1), 'month', NOW);
    expect(store.topReads).toBe(1);
    expect(view.me).toMatchObject({ rank: 1, xp: 115, xpToNext: null });
    expect(view.rows.map((r) => r.xp)).toEqual([115, 110, 50]);
  });
});

describe('setParticipation', () => {
  it('sets one path and takes effect at once', async () => {
    given(reader(1, 100), reader(2, 200));
    await readRanking(id(1), 'month', NOW);
    await setParticipation(id(2), false);
    expect(store.writes).toEqual([
      { filter: { _id: id(2) }, update: { $set: { 'ranking.participate': false } } },
    ]);
    const view = await readRanking(id(1), 'month', NOW);
    expect(view).toMatchObject({ total: 1, me: { rank: 1 } });
  });
});

describe('/api/v1/ranking', () => {
  const url = 'https://www.bijbelstudie.io/api/v1/ranking';
  const as = (n: number) => ({ 'x-test-user': id(n) });

  it('needs an account', async () => {
    expect((await GET(new Request(url))).status).toBe(401);
    expect((await PATCH(new Request(url, { method: 'PATCH', body: '{"participate":true}' }))).status).toBe(401);
  });

  it('answers a private body with exactly the agreed fields', async () => {
    given(reader(1, 100), reader(2, 200));
    const res = await GET(new Request(`${url}?period=all`, { headers: as(1) }));
    expect(res.headers.get('cache-control')).toBe('private, no-store');
    const body = await res.json();
    expect(Object.keys(body).sort()).toEqual(['label', 'me', 'participating', 'period', 'rows', 'total']);
    expect(Object.keys(body.rows[0]).sort()).toEqual(['id', 'image', 'isMe', 'name', 'pro', 'rank', 'xp']);
    expect(Object.keys(body.me).sort()).toEqual(['image', 'name', 'pro', 'rank', 'xp', 'xpToNext']);
  });

  it('refuses a period it does not know, and a setting that is no boolean', async () => {
    expect((await GET(new Request(`${url}?period=week`, { headers: as(1) }))).status).toBe(400);
    for (const body of ['{"participate":"yes"}', '{}', 'null', 'nonsense']) {
      const res = await PATCH(new Request(url, { method: 'PATCH', headers: as(1), body }));
      expect(res.status, body).toBe(400);
    }
    expect(store.writes).toHaveLength(0);
  });

  it('stores the setting', async () => {
    given(reader(1, 100, { ranking: undefined }));
    const res = await PATCH(new Request(url, { method: 'PATCH', headers: as(1), body: '{"participate":true}' }));
    expect(await res.json()).toEqual({ participating: true });
    expect((store.users[0] as Doc).ranking).toEqual({ participate: true });
  });

  it('is rate limited per reader', async () => {
    given(reader(9, 1));
    let last = 200;
    for (let i = 0; i < 61; i++) last = (await GET(new Request(url, { headers: as(9) }))).status;
    expect(last).toBe(429);
  });
});
