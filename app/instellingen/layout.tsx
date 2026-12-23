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
  return generatePageMetadata('settings', lng);
}

/**
 * Providers only - no chrome.
 *
 * The page draws its own AppShell; this layout only passes the session.
 */
export default async function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // `authOptions` is required, not optional. Without it NextAuth returns only
  // the default session ({name, email, image}) and skips the `session` callback
  // in lib/authOptions that attaches isAdmin, isSubscribed and studyStyle - so
  // any client-side check on those fields read undefined on this route, and a
  // Pro user rendered as not-Pro.
  const session = await getServerSession(authOptions);

  // The middleware already sent a signed-out visitor to sign in.
  if (!session?.user?.email) {
    redirect("/inloggen?next=%2Finstellingen")
  }

  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  );
}
