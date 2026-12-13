import { getServerSession } from 'next-auth'
import { authOptions } from '../../lib/authOptions'
import { curatedStudies } from '../../lib/data/curated-studies'
import { JsonLd } from '../../components/seo/JsonLd'
import { absoluteUrl } from '../../lib/seo/constants'
import {
  graph,
  webPageNode,
  itemListNode,
  courseNode,
} from '../../lib/seo/structuredData'
import AppShell from '../../components/shell/AppShell'
import PathScreen from '../../components/learn/PathScreen'
import GuestStudies from '../../components/learn/GuestStudies'
import { readLearnState } from '../../lib/learn/state'
import { allStudyCards, suggestionsFor } from '../../lib/learn/studies'
import connectMongoDB from '../../lib/mongodb'
import User from '../../models/User'

/**
 * The sixty-six generated book studies are not thin duplicates of each other,
 * but they ARE near-duplicates of /bijbelboeken/[slug], which is the indexable
 * surface for a book's own content. Listing both would split the same subject
 * across two URLs and let Google pick; the study pages are marked non-indexable
 * instead, so they are deliberately absent from this graph and the sitemap.
 */
const STUDIES_GRAPH = (() => {
  const url = absoluteUrl('/studies')
  return graph(
    webPageNode({
      path: '/studies',
      name: 'Bijbelstudies',
      description:
        'Bijbelstudies over elk bijbelboek, plus studies over personen, thema\'s en gedeelten. Stap voor stap door de Schrift, gratis te volgen.',
      type: 'CollectionPage',
    }),
    itemListNode({
      pageUrl: url,
      name: 'Bijbelstudies',
      items: curatedStudies.map(study => ({
        name: study.title,
        path: `/studies/${study.id}`,
        description: study.description,
      })),
    }),
    ...curatedStudies.map(study =>
      courseNode({
        name: study.title,
        description: study.description,
        path: `/studies/${study.id}`,
        lessonCount: study.lessons.length,
        image: `/og?${new URLSearchParams({ title: study.title, subtitle: study.description }).toString()}`,
        anchor: study.id,
      })
    )
  )
})()

/**
 * "Mijn pad": the study being followed, as a path. Without one (a new reader, a
 * visitor) it is the choice of a study.
 *
 * A server component on purpose: the structured-data graph is produced here and
 * is therefore in the HTML a crawler receives.
 */
export default async function StudiesPage() {
  // `authOptions` is required: without it the session callback that attaches
  // isAdmin/isSubscribed is skipped.
  const session = await getServerSession(authOptions)
  const all = allStudyCards()

  let state = null
  if (session?.user?.email) {
    await connectMongoDB()
    const user = await User.findOne({ email: session.user.email }).select('_id').lean<{ _id: unknown }>()
    if (user) state = await readLearnState(String(user._id), Boolean(session.user.isSubscribed))
  }

  return (
    <AppShell title="Studies" fit={Boolean(state?.study)}>
      <JsonLd data={STUDIES_GRAPH} />
      {state ? (
        <PathScreen initial={state} all={all} />
      ) : (
        <GuestStudies suggestions={suggestionsFor('stories')} all={all} />
      )}
    </AppShell>
  )
}
