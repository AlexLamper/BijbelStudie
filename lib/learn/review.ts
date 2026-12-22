import LearnReview from '../../models/LearnReview.js';
import LearnProgress from '../../models/LearnProgress.js';
import type { Exercise } from './exercises';
import { addDays } from './rules';
import { learnToday } from './day';

/** Missing-word exercises are no longer asked, also not the ones stored earlier. */
export const ASKABLE_REVIEW = { 'exercise.type': { $ne: 'word' } };

/** A wrong answer: the question comes back tomorrow, from the first step. */
export async function rememberMistake(userId: string, studyId: string, exercise: Exercise) {
  const key = `${studyId}:${exercise.id}`;
  try {
    await LearnReview.updateOne(
      { userId, key },
      { $set: { userId, key, studyId, exercise, stage: 0, dueDay: addDays(learnToday(), 1) } },
      { upsert: true },
    );
  } catch (error) {
    if ((error as { code?: number }).code !== 11000) throw error;
  }
}

/** Counts towards the "% goed" of a finished study. */
export async function countAnswers(userId: string, studyId: string, answered: number, correct: number) {
  if (answered <= 0) return;
  try {
    await LearnProgress.updateOne(
      { userId, studyId },
      { $inc: { answered, correct } },
      { upsert: true },
    );
  } catch (error) {
    if ((error as { code?: number }).code !== 11000) throw error;
  }
}
