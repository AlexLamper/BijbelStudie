import { redirect } from 'next/navigation';
import { pathHref } from '../../../lib/learn/pathHref';

/** The study pages made way for the path; old links and bookmarks go there. */
export default async function StudyRedirect({ params }: { params: Promise<{ id: string }> }) {
  redirect(pathHref((await params).id));
}
