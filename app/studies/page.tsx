import { tr } from "../../lib/i18n";
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../lib/authOptions'
import AppShell from '../../components/shell/AppShell'
import PathScreen from '../../components/learn/PathScreen'
import { lessonsDonePerStudy, readLearnState } from '../../lib/learn/state'
import { allStudyCards } from '../../lib/learn/studies'
import connectMongoDB from '../../lib/mongodb'
import User from '../../models/User'
import { isBookStudy } from '../../lib/learn/books'

/**
 * "Mijn pad": the study being followed, as a path. Without one (a new reader) it
 * is the choice of a book. `?boek=<study id>` (the old study pages redirect here
 * with it) offers that book when another one is being followed.
 */
export default async function StudiesPage({ searchParams }: { searchParams: Promise<{ boek?: string }> }) {
  // `authOptions` is required: without it the session callback that attaches
  // isAdmin/isSubscribed is skipped.
  const session = await getServerSession(authOptions)
  const all = allStudyCards()

  if (!session?.user?.email) redirect('/inloggen?next=%2Fstudies')
  await connectMongoDB()
  const user = await User.findOne({ email: session.user.email }).select('_id').lean<{ _id: unknown }>()
  if (!user) redirect('/inloggen?next=%2Fstudies')
  const [state, progress] = await Promise.all([
    readLearnState(String(user._id), Boolean(session.user.isSubscribed)),
    lessonsDonePerStudy(String(user._id)),
  ])

  const { boek } = await searchParams
  const offer =
    boek && isBookStudy(boek) && boek !== state.study?.id && all.some((s) => s.id === boek) ? boek : null

  return (
    <AppShell title={tr("app.studies.page.studie")} fit={Boolean(state.study)}>
      <PathScreen key={offer ?? 'path'} initial={state} all={all} progress={progress} offer={offer} />
    </AppShell>
  )
}
