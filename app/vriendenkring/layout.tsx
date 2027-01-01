import { tr } from "../../lib/i18n";
import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "../../lib/authOptions"
import SessionProvider from "../../components/providers/SessionProvider"
import { robotsFor } from "../../lib/pageMetadata"

/**
 * Noindex like /groepen and /notities: a signed-in-only page is not content.
 * app/robots.ts disallows the path as well, but robots.txt only governs
 * crawling - a URL linked from somewhere else can still be indexed URL-only,
 * which is what this header is for.
 */
export const metadata: Metadata = {
  title: tr("app.vriendenkring.layout.vriendenkring"),
  description: tr("app.vriendenkring.layout.lees-samen-met-vrienden-zie-waar"),
  robots: robotsFor(false),
}

/**
 * Providers only - the page draws AppShell itself, the same shape as
 * app/groepen/layout.tsx and app/notities/layout.tsx (a layout can only add
 * chrome, never replace what a parent rendered).
 *
 * `authOptions` is passed on purpose: without it NextAuth returns the default
 * session and skips the callback that attaches isAdmin and isSubscribed, so
 * any client-side Pro check on this route would read undefined.
 */
export default async function VriendenkringLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)
  // The middleware already sent a signed-out visitor to sign in.
  if (!session?.user?.email) {
    redirect("/inloggen?next=%2Fvriendenkring")
  }
  return <SessionProvider session={session}>{children}</SessionProvider>
}
