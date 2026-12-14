/**
 * The learning path ("Mijn pad"): every number and every ordering rule, pure so
 * it can be tested without a database. The app has no copy of these - it gets
 * the finished path from GET /api/v1/learn.
 */

export const ENERGY_PER_DAY = 30;

/** The quiz step inside a lesson. */
export const LESSON_QUIZ_SIZE = 6;
export const PRACTICE_SIZE = 8;
export const TEST_SIZE = 10;
export const TEST_PASS = 8;
export const REVIEW_SIZE = 5;
/** Days until a question comes back, per step it has already survived. */
export const REVIEW_INTERVALS = [1, 3, 7, 21] as const;

export const LESSONS_PER_PART = 3;

/** XP a day that fills the goal ring, per reading goal chosen in onboarding. */
export function xpGoalFor(minutes: number): number {
  return Math.max(15, Math.round(minutes / 5) * 15);
}

export type NodeKind = 'lesson' | 'practice' | 'chest' | 'test';
export type NodeState = 'done' | 'current' | 'locked';

export interface PathNode {
  id: string;
  kind: NodeKind;
  /** Lesson and practice nodes. */
  day: number | null;
  /** 1-based part number. */
  part: number;
}

/** The lesson days of each part. A lone last lesson joins the part before it. */
export function partsOf(days: number[]): number[][] {
  const parts: number[][] = [];
  for (let i = 0; i < days.length; i += LESSONS_PER_PART) parts.push(days.slice(i, i + LESSONS_PER_PART));
  if (parts.length > 1 && parts[parts.length - 1].length === 1) {
    const lone = parts.pop() as number[];
    parts[parts.length - 1].push(...lone);
  }
  return parts;
}

/**
 * The path of one study: per part each lesson followed by its practice round
 * (not after the part's last lesson, the test covers it), then the chest after
 * a full part, then the part test.
 */
export function buildPath(days: number[]): PathNode[] {
  const nodes: PathNode[] = [];
  partsOf(days).forEach((lessons, index) => {
    const part = index + 1;
    lessons.forEach((day, i) => {
      nodes.push({ id: `l${day}`, kind: 'lesson', day, part });
      if (i < lessons.length - 1 || days.length === 1) {
        nodes.push({ id: `p${day}`, kind: 'practice', day, part });
      }
    });
    if (lessons.length >= LESSONS_PER_PART) nodes.push({ id: `c${part}`, kind: 'chest', day: null, part });
    if (days.length > 1) nodes.push({ id: `t${part}`, kind: 'test', day: null, part });
  });
  return nodes;
}

export interface PathDone {
  lessons: Set<number>;
  practice: Set<number>;
  chests: Set<number>;
  tests: Set<number>;
}

function isDone(node: PathNode, done: PathDone): boolean {
  switch (node.kind) {
    case 'lesson':
      return done.lessons.has(node.day as number);
    case 'practice':
      return done.practice.has(node.day as number);
    case 'chest':
      return done.chests.has(node.part);
    case 'test':
      return done.tests.has(node.part);
  }
}

/**
 * The state of every node. Anything before the furthest finished lesson counts
 * as done: a reader who finished lessons before the path existed is not sent
 * back to practise them. A chest is the exception, it stays claimable.
 */
export function nodeStates(nodes: PathNode[], done: PathDone): (PathNode & { state: NodeState })[] {
  let furthest = -1;
  nodes.forEach((node, i) => {
    if (node.kind === 'lesson' && done.lessons.has(node.day as number)) furthest = i;
  });
  let current = false;
  return nodes.map((node, i) => {
    let state: NodeState;
    if (isDone(node, done) || (i < furthest && node.kind !== 'chest')) state = 'done';
    else if (!current) {
      state = 'current';
      current = true;
    } else state = 'locked';
    return { ...node, state };
  });
}

export function passMark(total: number): number {
  return total >= TEST_SIZE ? TEST_PASS : Math.ceil(total * 0.8);
}

/** `day` plus `n` calendar days, both as `YYYY-MM-DD`. */
export function addDays(day: string, n: number): string {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + n);
  return date.toISOString().slice(0, 10);
}

/** Where a reviewed question goes next; null once it has survived every step. */
export function nextReview(stage: number, correct: boolean, today: string): { stage: number; dueDay: string } | null {
  const next = correct ? stage + 1 : 0;
  if (next >= REVIEW_INTERVALS.length) return null;
  return { stage: next, dueDay: addDays(today, REVIEW_INTERVALS[next]) };
}

export type BibleLevel = 'beginner' | 'stories' | 'regular' | 'years';

export function isBibleLevel(value: unknown): value is BibleLevel {
  return value === 'beginner' || value === 'stories' || value === 'regular' || value === 'years';
}

/** The three studies offered on the first choice, per onboarding answer. */
export const SUGGESTIONS: Record<BibleLevel, [string, string, string]> = {
  beginner: ['noach', 'david', 'abraham'],
  stories: ['abraham', 'mozes', 'bergrede'],
  regular: ['boek-johannes', 'bergrede', 'psalmen'],
  years: ['boek-romeinen', 'paulus', 'daniel'],
};
