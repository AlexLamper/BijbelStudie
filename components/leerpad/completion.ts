/** Finishing a lesson: the same writes as the classic flow (StudyFlowShell). */
import { guestLessonKey, writeGuestLesson } from '../../lib/guestLessons';
import { learnFetch } from '../../lib/learn/guestClient';
import type { LearnState } from '../../lib/learn/state';
import type { StepKey } from '../../lib/studyFlow';

export interface Target {
  studyId: string;
  day: number;
  guest: boolean;
}

export interface Result {
  xp: number;
  streak: number | null;
  grant: unknown;
}

/** One lesson-state write. A guest's stays in this browser. */
export async function patchLesson({ studyId, day, guest }: Target, body: Record<string, unknown>) {
  if (guest) {
    writeGuestLesson(guestLessonKey(studyId, day), body);
    return {} as Record<string, unknown>;
  }
  const res = await fetch('/api/v1/study-lesson-state', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studyId, lessonDay: day, ...body }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(data?.message ?? 'Opslaan is niet gelukt.');
  }
  return (await res.json()) as Record<string, unknown>;
}

/** The path's counters; only the closing screen depends on them. */
async function readPath({ studyId, guest }: Target): Promise<LearnState | null> {
  try {
    const res = await learnFetch(guest)(`/api/v1/learn?studyId=${encodeURIComponent(studyId)}`);
    return res.ok ? ((await res.json()) as LearnState) : null;
  } catch {
    return null;
  }
}

export async function completeLesson(target: Target, lastStep: StepKey, reflection: string): Promise<Result> {
  // A guest's XP is counted by this browser: the difference is what this lesson paid.
  const before = target.guest ? await readPath(target) : null;
  const data = await patchLesson(target, {
    completeStep: lastStep,
    complete: true,
    ...(reflection ? { reflectionText: reflection } : {}),
  });
  if (!target.guest) await fetch('/api/streak', { method: 'POST' }).catch(() => {});
  const after = await readPath(target);
  const completion = data.completion as { xp?: { awarded?: number } } | undefined;
  return {
    xp: target.guest ? Math.max(0, (after?.xp ?? 0) - (before?.xp ?? 0)) : (completion?.xp?.awarded ?? 0),
    streak: after?.streak ?? null,
    grant: completion?.xp ?? null,
  };
}
