/** SERVER-ONLY: the exercises carry the correct answers. See ./types. */
import abraham from './abraham.json';
import type { StudyExercises } from './types';

export type * from './types';

/** studyId -> exercises. A study without an entry has no practice rounds yet. */
export const studyExercises: Record<string, StudyExercises> = {
  abraham: abraham as StudyExercises,
};
