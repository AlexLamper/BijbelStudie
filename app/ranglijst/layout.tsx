import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import SessionProvider from '../../components/providers/SessionProvider';
import { authOptions } from '../../lib/authOptions';
import { generatePageMetadata } from '../../lib/pageMetadata';

export const metadata = generatePageMetadata('ranking');

/** Providers and the account check; the page draws AppShell itself. */
export default async function RanglijstLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect('/inloggen?next=%2Franglijst');
  return <SessionProvider session={session}>{children}</SessionProvider>;
}
