import connectMongoDB from './mongodb';
import StudyLessonState from '../models/StudyLessonState.js';
import StudyProgress from '../models/StudyProgress.js';
import { hasEnergy } from './learn/day';

/**
 * May this reader open this lesson?
 *
 *  - Pro: always.
 *  - A lesson already begun or finished: always. A lesson is never cut off
 *    half-way, and a finished one can be reread.
 *  - A NEW lesson: only with energy left (lib/learn, 30 a day).
 *
 * One place, used by every route that serves or writes a lesson: the app's
 * /api/v1/studies/:id/lessons/:day and /api/v1/chapter-study, the website's
 * /studie pages, and the lesson-state and quiz writes behind both.
 */
export interface LessonAccess {
  allowed: boolean;
  message?: string;
}

export interface LessonReader {
  id: string;
  isPro: boolean;
}

export const ENERGY_EMPTY_MESSAGE =
  'Je energie voor vandaag is op. Morgen is je energie weer vol. Bijbellezen blijft altijd gratis.';

export async function lessonAccess(
  reader: LessonReader | null | undefined,
  studyId: string,
  lessonDay: number,
): Promise<LessonAccess> {
  if (!reader?.id || reader.isPro) return { allowed: true };

  await connectMongoDB();
  const key = { userId: reader.id, studyId, lessonDay };
  const begun = (await StudyLessonState.exists(key)) || (await StudyProgress.exists(key));
  if (begun) return { allowed: true };

  if (await hasEnergy(reader.id, false)) return { allowed: true };
  return { allowed: false, message: ENERGY_EMPTY_MESSAGE };
}

/**
 * The v1 refusal body. `error` stays PERSONAL_LIMIT because the shipped app
 * already answers that code with its paywall; `reason` tells a newer app to
 * show the energy screen instead.
 */
export function lessonRefusal(access: LessonAccess) {
  return {
    error: 'PERSONAL_LIMIT',
    reason: 'ENERGY',
    feature: 'studies' as const,
    message: access.message ?? ENERGY_EMPTY_MESSAGE,
    used: 30,
    cap: 30,
  };
}
