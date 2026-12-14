export type { LearnState, LearnNode } from '../../lib/learn/state';
export type { StudyCard } from '../../lib/learn/studies';
export type { PublicExercise } from '../../lib/learn/exercises';
export type { SessionView, FinishResult, SessionKind } from '../../lib/learn/sessions';
export type { EnergyView } from '../../lib/learn/day';

/** Where the web onboarding keeps its answers (onboarding-modal LOCAL_ANSWERS_KEY). */
export function localBibleLevel(storageKey: string): string | null {
  try {
    const answers = JSON.parse(localStorage.getItem(storageKey) ?? '{}') as Record<string, string>;
    return answers.experience ?? null;
  } catch {
    return null;
  }
}
