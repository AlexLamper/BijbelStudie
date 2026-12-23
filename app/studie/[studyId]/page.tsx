import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

import { authOptions } from '../../../lib/authOptions';
import connectMongoDB from '../../../lib/mongodb';
import User from '../../../models/User';
import { findStudy, getEnrollment } from '../../../lib/studyEnrollmentService';
import { studyResumeHref } from '../../../lib/dashboardResume';
import { pathHref } from '../../../lib/learn/pathHref';
import { isBookStudy } from '../../../lib/learn/books';
import { generatePageMetadata } from '../../../lib/pageMetadata';

export const dynamic = 'force-dynamic';

/** A redirect, never a page of its own - and behind auth, so never indexed. */
export const metadata = generatePageMetadata('study');

interface PageProps {
  params: Promise<{ studyId: string }>;
}

/**
 * `/studie/<id>`: "open this study where I left off".
 *
 * A dispatcher, like `/studie` itself. Several surfaces link a study without a
 * lesson (the dashboard's continue card, /studies, the lesson thumbnails, older
 * app builds), and until this file existed every one of them was a 404.
 *
 *  - unknown study           -> /studies
 *  - not enrolled, finished,
 *    or a theme study        -> the path, offering its Bible book
 *  - enrolled, running       -> /studie/<id>/<currentLessonDay>?stap=<step>,
 *                               the same href the dashboard's resume card and
 *                               the v1 `resume` object use (lib/dashboardResume)
 *
 * Only a dynamic segment BESIDE the static `hoofdstuk` one, which Next matches
 * first, so /studie/hoofdstuk/... is unaffected.
 */
export default async function StudyResumeRedirect({ params }: PageProps) {
  const { studyId } = await params;
  const study = findStudy(studyId);
  if (!study) redirect('/studies');

  const detail = pathHref(study.id);

  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect('/inloggen');

  await connectMongoDB();
  const user = await User.findOne({ email: session.user.email })
    .select('_id')
    .lean<{ _id: unknown }>();
  if (!user) redirect(detail);

  const enrollment = await getEnrollment(String(user._id), study.id);
  if (!isBookStudy(study.id) || !enrollment || enrollment.status === 'completed' || enrollment.completedAt) redirect(detail);

  redirect(studyResumeHref(study, enrollment.currentLessonDay, enrollment.currentStep));
}
