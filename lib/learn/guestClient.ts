/**
 * A visitor's "Mijn pad", kept in this browser. `learnFetch(true)` answers the
 * same URLs the account API does, so the screens need no second version.
 * Finished lessons come from the guest lesson entries (lib/guestLessons.ts).
 */
import { guestLessonKey, parseGuestLessonKey, readGuestLesson } from '../guestLessons';
import { addDays, nextReview, ENERGY_PER_DAY, REVIEW_SIZE } from './rules';
import type { LearnState } from './state';
import type { FinishResult, SessionView } from './sessions';

const STORE_KEY = 'bijbelstudie_guest_path';
const LESSON_XP = 15;
const XP = { practice: 10, test: 30, chest: 20 };

interface StudyMarks {
  practice: number[];
  chests: number[];
  tests: number[];
  answered: number;
  correct: number;
}

interface Round {
  token: string;
  view: SessionView;
  need: number | null;
  opened: FinishResult['opened'];
  results: Record<string, boolean>;
}

interface Store {
  studyId: string | null;
  studies: Record<string, StudyMarks>;
  /** XP and energy of rounds, per day. */
  days: Record<string, { xp: number; energy: number; active?: boolean }>;
  xp: number;
  freezes: number;
  best: number;
  review: { key: string; sealed: string; stage: number; dueDay: string }[];
  round: Round | null;
}

const EMPTY: Store = { studyId: null, studies: {}, days: {}, xp: 0, freezes: 0, best: 0, review: [], round: null };

const dayOf = (date: Date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam' }).format(date);
const today = () => dayOf(new Date());

function load(): Store {
  try {
    return { ...EMPTY, ...(JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}') as Partial<Store>) };
  } catch {
    return { ...EMPTY };
  }
}

function save(store: Store) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    /* private mode: the round still works, it is just not remembered */
  }
}

const marks = (store: Store, studyId: string): StudyMarks =>
  (store.studies[studyId] ??= { practice: [], chests: [], tests: [], answered: 0, correct: 0 });

const dayRow = (store: Store, day = today()) => (store.days[day] ??= { xp: 0, energy: 0 });

/** Every lesson this browser has begun or finished, across studies. */
function lessons() {
  const found: { studyId: string; day: number; completedAt: string | null }[] = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      const parsed = key ? parseGuestLessonKey(key) : null;
      if (!key || !parsed) continue;
      const state = readGuestLesson(guestLessonKey(parsed.studyId, parsed.lessonDay));
      if (state) found.push({ studyId: parsed.studyId, day: parsed.lessonDay, completedAt: state.completedAt ?? null });
    }
  } catch {
    /* no storage: nothing was kept */
  }
  return found;
}

function progressOf(store: Store, studyId: string) {
  const mine = lessons().filter((l) => l.studyId === studyId);
  return {
    ...marks(store, studyId),
    lessons: mine.filter((l) => l.completedAt).map((l) => l.day),
    begun: mine.map((l) => l.day),
  };
}

function counters(store: Store) {
  const done = lessons().filter((l) => l.completedAt);
  const active = new Set(done.map((l) => dayOf(new Date(l.completedAt as string))));
  for (const [day, row] of Object.entries(store.days)) if (row.active) active.add(day);
  let streak = 0;
  let day = active.has(today()) ? today() : addDays(today(), -1);
  while (active.has(day)) {
    streak += 1;
    day = addDays(day, -1);
  }
  const lessonsToday = done.filter((l) => dayOf(new Date(l.completedAt as string)) === today()).length;
  const row = store.days[today()];
  const due = Math.min(REVIEW_SIZE, store.review.filter((r) => r.dueDay <= today()).length);
  return {
    activeDays: [...active].sort().slice(-14),
    streak,
    xp: store.xp + done.length * LESSON_XP,
    xpToday: (row?.xp ?? 0) + lessonsToday * LESSON_XP,
    energy: { left: Math.max(0, ENERGY_PER_DAY - (row?.energy ?? 0)), max: ENERGY_PER_DAY, unlimited: false },
    review: { count: due, cost: due },
  };
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const server = (body: Record<string, unknown>) =>
  fetch('/api/v1/learn/guest', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

async function state(level: string | null, asked: string | null): Promise<Response> {
  const store = load();
  // Without a choice, the study of the latest lesson in this browser.
  const latest = lessons().sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? ''))[0];
  const studyId = asked ?? store.studyId ?? latest?.studyId ?? null;
  const c = counters(store);
  const res = await server({
    action: 'state',
    level,
    studyId,
    progress: studyId ? progressOf(store, studyId) : undefined,
    activeDays: c.activeDays,
  });
  if (!res.ok) return res;
  const data = (await res.json()) as LearnState;
  return json({
    ...data,
    review: c.review,
    energy: c.energy,
    streak: c.streak,
    reeks: { ...data.reeks, best: Math.max(store.best, c.streak), freezes: store.freezes },
    xp: c.xp,
    xpToday: c.xpToday,
    finished: data.finished ? { ...data.finished, xp: c.xp } : null,
  });
}

async function startRound(input: { kind: string; studyId?: string | null; ref?: number | null }): Promise<Response> {
  const store = load();
  const open = store.round;
  // A round already begun is picked up again, energy or not.
  if (
    open &&
    Object.keys(open.results).length > 0 &&
    open.view.kind === input.kind &&
    (input.kind === 'review' || (open.view.studyId === input.studyId && open.view.ref === Number(input.ref)))
  ) {
    return json({ ...open.view, answered: Object.keys(open.results) });
  }
  if (input.kind !== 'lesson' && counters(store).energy.left <= 0) {
    return json({ error: 'ENERGY_EMPTY', message: 'Je energie voor vandaag is op. Morgen is je energie weer vol.' }, 403);
  }
  const res = await server({
    action: 'round',
    ...input,
    progress: input.studyId ? progressOf(store, input.studyId) : undefined,
    items: input.kind === 'review' ? store.review.filter((r) => r.dueDay <= today()).slice(0, REVIEW_SIZE) : undefined,
  });
  if (!res.ok) return res;
  const data = (await res.json()) as Omit<Round, 'results'>;
  save({ ...store, round: { ...data, results: {} } });
  return json(data.view);
}

async function answerRound(exerciseId: string, answer: unknown): Promise<Response> {
  const round = load().round;
  if (!round) return json({ error: 'NOT_FOUND' }, 404);
  const res = await server({ action: 'answer', token: round.token, exerciseId, answer });
  if (!res.ok) return res;
  const data = (await res.json()) as { correct: boolean; sealed: string };

  const store = load();
  const field = exerciseId.replace(/[.$]/g, '_');
  // Only the first answer counts.
  if (store.round && !(field in store.round.results)) {
    store.round.results[field] = data.correct;
    dayRow(store).energy += 1;
    if (round.view.kind === 'review') {
      const item = store.review.find((r) => r.key === exerciseId);
      if (item) {
        const next = nextReview(item.stage, data.correct, today());
        if (next) Object.assign(item, next);
        else store.review = store.review.filter((r) => r !== item);
      }
    } else if (round.view.studyId) {
      const mine = marks(store, round.view.studyId);
      mine.answered += 1;
      if (data.correct) mine.correct += 1;
      else {
        const key = `${round.view.studyId}:${exerciseId}`;
        store.review = [
          ...store.review.filter((r) => r.key !== key),
          { key, sealed: data.sealed, stage: 0, dueDay: addDays(today(), 1) },
        ].slice(-60);
      }
    }
    save(store);
  }
  return json({ ...data, energy: counters(store).energy });
}

function finishRound(): Response {
  const store = load();
  const round = store.round;
  if (!round) return json({ error: 'NOT_FOUND' }, 404);
  const { view, results, need } = round;
  const total = view.exercises.length;
  if (Object.keys(results).length < total) return json({ error: 'INCOMPLETE' }, 400);
  const score = Object.values(results).filter(Boolean).length;
  const passed = need === null || score >= need;

  let xp = 0;
  if (passed && view.studyId && (view.kind === 'practice' || view.kind === 'test')) {
    const list = marks(store, view.studyId)[view.kind === 'practice' ? 'practice' : 'tests'];
    if (!list.includes(view.ref as number)) {
      list.push(view.ref as number);
      xp = XP[view.kind];
      store.xp += xp;
      dayRow(store).xp += xp;
    }
  }
  // The lesson itself counts for the reeks, not its quiz.
  if (view.kind !== 'lesson') dayRow(store).active = true;
  store.round = null;
  const c = counters(store);
  store.best = Math.max(store.best, c.streak);
  save(store);
  const result: FinishResult = {
    kind: view.kind,
    score,
    total,
    passed,
    passMark: need,
    xp,
    xpTotal: c.xp,
    streak: c.streak,
    opened: passed ? round.opened : null,
  };
  return json(result);
}

async function guestFetch(url: string, init?: RequestInit): Promise<Response> {
  const [path, query] = url.split('?');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const body: any = init?.body ? JSON.parse(String(init.body)) : {};
  const post = init?.method === 'POST';

  if (path === '/api/v1/learn') {
    const params = new URLSearchParams(query);
    if (!post) return state(params.get('level'), params.get('studyId'));
    save({ ...load(), studyId: body.studyId });
    return state(null, body.studyId);
  }
  if (path === '/api/v1/learn/session') return startRound(body);
  if (path.endsWith('/answer')) return answerRound(body.exerciseId, body.answer);
  if (path.endsWith('/finish')) return finishRound();
  if (path === '/api/v1/learn/chest') {
    const store = load();
    const mine = marks(store, body.studyId);
    if (mine.chests.includes(body.part)) return json({ claimed: false, xp: 0, freezes: 0 });
    mine.chests.push(body.part);
    store.freezes += 1;
    store.xp += XP.chest;
    dayRow(store).xp += XP.chest;
    save(store);
    return json({ claimed: true, xp: XP.chest, freezes: 1 });
  }
  return json({ error: 'NOT_FOUND' }, 404);
}

/** The path API: the account's on the server, or this browser's for a guest. */
export function learnFetch(guest: boolean) {
  return (url: string, init?: RequestInit): Promise<Response> => (guest ? guestFetch(url, init) : fetch(url, init));
}
