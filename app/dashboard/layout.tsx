import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/authOptions";
import SessionProvider from "../../components/providers/SessionProvider";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Jouw persoonlijk bijbelstudie overzicht",
};

/** Providers only - no chrome. The middleware keeps signed-out visitors out. */
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  );
}
