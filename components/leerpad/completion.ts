/** Finishing a lesson: the same writes as the classic flow (StudyFlowShell). */
import { tr } from "../../lib/i18n";
import type { LearnState } from '../../lib/learn/state';
import type { StepKey } from '../../lib/studyFlow';

export interface Target {
  studyId: string;
  day: number;
  /** One chapter on its own: the resume cursor of a followed study stays put. */
  entry?: 'chapter';
}

export interface Result {
  xp: number;
  streak: number | null;
  grant: unknown;
}

/** One lesson-state write. */
export async function patchLesson({ studyId, day, entry }: Target, body: Record<string, unknown>) {
  const res = await fetch('/api/v1/study-lesson-state', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ studyId, lessonDay: day, ...(entry ? { entry } : {}), ...body }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(data?.message ?? tr("components.leerpad.completion.opslaan-is-niet-gelukt"));
  }
  return (await res.json()) as Record<string, unknown>;
}

/** The path's counters; only the closing screen depends on them. */
async function readPath(studyId: string): Promise<LearnState | null> {
  try {
    const res = await fetch(`/api/v1/learn?studyId=${encodeURIComponent(studyId)}`);
    return res.ok ? ((await res.json()) as LearnState) : null;
  } catch {
    return null;
  }
}

export async function completeLesson(target: Target, lastStep: StepKey, reflection: string): Promise<Result> {
  const data = await patchLesson(target, {
    completeStep: lastStep,
    complete: true,
    ...(reflection ? { reflectionText: reflection } : {}),
  });
  await fetch('/api/streak', { method: 'POST' }).catch(() => {});
  const after = await readPath(target.studyId);
  const completion = data.completion as { xp?: { awarded?: number } } | undefined;
  return {
    xp: completion?.xp?.awarded ?? 0,
    streak: after?.streak ?? null,
    grant: completion?.xp ?? null,
  };
}
