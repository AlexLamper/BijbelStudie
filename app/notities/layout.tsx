import type { Metadata } from "next";
import { redirect } from "next/navigation"
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/authOptions";
import SessionProvider from "../../components/providers/SessionProvider";
import { cookies } from "next/headers";
import { cookieName, fallbackLng } from "../i18n/settings";
import { generatePageMetadata } from "../../lib/pageMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const lng = cookieStore.get(cookieName)?.value || fallbackLng;
  return generatePageMetadata('notes', lng);
}

interface NotesLayoutProps {
  children: React.ReactNode;
}

/**
 * Providers only - no chrome.
 *
 * /notities renders `<AppShell title="Notities" fit>` itself (sidebar, top bar
 * and the scroll area), so this layout only adds providers. With `fit` the
 * document never scrolls: on md and up the notes list and the rail scroll
 * inside their own panes.
 *
 * `authOptions` is still required, not optional. Without it NextAuth returns
 * only the default session ({name, email, image}) and skips the `session`
 * callback in lib/authOptions that attaches isAdmin, isSubscribed and
 * studyStyle - so any client-side check on those fields read undefined on this
 * route, and a Pro user rendered as not-Pro.
 */
export default async function NotesLayout({ children }: NotesLayoutProps) {
  const session = await getServerSession(authOptions);

  // The middleware already sent a signed-out visitor to sign in.
  if (!session?.user?.email) {
    redirect("/inloggen?next=%2Fnotities")
  }

  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  );
}
