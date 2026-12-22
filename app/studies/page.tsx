import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../lib/authOptions'
import AppShell from '../../components/shell/AppShell'
import PathScreen from '../../components/learn/PathScreen'
import { readLearnState } from '../../lib/learn/state'
import { allStudyCards } from '../../lib/learn/studies'
import connectMongoDB from '../../lib/mongodb'
import User from '../../models/User'

/**
 * "Mijn pad": the study being followed, as a path. Without one (a new reader) it
 * is the choice of a book.
 */
export default async function StudiesPage() {
  // `authOptions` is required: without it the session callback that attaches
  // isAdmin/isSubscribed is skipped.
  const session = await getServerSession(authOptions)
  const all = allStudyCards()

  if (!session?.user?.email) redirect('/inloggen?next=%2Fstudies')
  await connectMongoDB()
  const user = await User.findOne({ email: session.user.email }).select('_id').lean<{ _id: unknown }>()
  if (!user) redirect('/inloggen?next=%2Fstudies')
  const state = await readLearnState(String(user._id), Boolean(session.user.isSubscribed))

  return (
    <AppShell title="Studie" fit={Boolean(state.study)}>
      <PathScreen initial={state} all={all} />
    </AppShell>
  )
}
