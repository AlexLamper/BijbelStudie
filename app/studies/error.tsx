'use client';

import { tr, rich } from "../../lib/i18n";
import { useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import { Btn } from '../../components/kit/Btn';
import { PathArt } from '../../components/learn/art/PathArt';

/**
 * A failure inside a study, handled without throwing the reader out of it.
 *
 * This segment reads StudyEnrollment, StudyLessonState and StudyProgress on
 * every request, so a dropped mongoose socket surfaces here first - as
 * "Operation `studyenrollments.findOne()` buffering timed out", rendered by Next
 * as a bare "Application error" page with a digest. lib/mongodb now reconnects
 * instead of handing back a dead connection, but a database can still be down,
 * and when it is the reader should see a sentence and a retry button rather than
 * a stack trace with the stack removed.
 *
 * `reset()` re-renders this segment only, so a retry that succeeds lands the
 * reader back on the exact lesson they were opening.
 */
export default function StudyError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Studie kon niet worden geladen:', error);
  }, [error]);

  return (
    <div className="bs flex min-h-[100dvh] items-center justify-center bg-ground px-5 py-12">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <PathArt name="hourglass" size={112} />
        <h1 className="bs-h1 mt-3">{tr("app.studies.error.de-studie-kon-even-niet-worden")}</h1>
        <p className="bs-body mt-1.5">{tr("app.studies.error.dit-is-bijna-altijd-tijdelijk-je")}</p>
        <div className="mt-5 flex justify-center gap-2.5 max-sm:w-full max-sm:flex-col">
          <Btn onClick={reset}>
            <RotateCcw size={16} aria-hidden />{tr("app.studies.error.opnieuw-proberen")}</Btn>
          <Btn kind="s" href="/studies">{tr("app.studies.error.alle-studies")}</Btn>
        </div>
        {error.digest ? <p className="bs-small mt-5">{rich(tr("app.studies.error.foutcode"), { digest: error.digest })}</p> : null}
      </div>
    </div>
  );
}
