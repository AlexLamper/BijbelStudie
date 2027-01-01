import { tr } from "../../lib/i18n";
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "../../lib/authOptions"
import SessionProvider from "../../components/providers/SessionProvider"

export const metadata: Metadata = {
  title: tr("app.groepen.layout.groepen"),
  description: tr("app.groepen.layout.bijbelstudie-in-groepsverband"),
}

/**
 * Providers only - no chrome.
 *
 * /groepen and /groepen/[id] sit in the shared app shell
 * (components/shell/AppShell.tsx), the same sidebar-and-top-bar frame as
 * /dashboard, /notities and /abonnement. A layout in the App Router can only ADD chrome,
 * never replace what a parent rendered, so AppShell is drawn by each page
 * itself (it takes the page's title) - the same shape as
 * app/notities/layout.tsx and app/dashboard/layout.tsx.
 *
 * `authOptions` is passed on purpose, not left off. Without it NextAuth returns
 * only the default session ({name, email, image}) and skips the `session`
 * callback in lib/authOptions that attaches isAdmin, isSubscribed and
 * studyStyle - so any client-side check on those fields reads undefined on this
 * route, and a Pro user renders as not-Pro.
 */
export default async function GroepenLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)
  // The middleware already sent a signed-out visitor to sign in.
  if (!session?.user?.email) {
    redirect("/inloggen?next=%2Fgroepen")
  }
  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  )
}
