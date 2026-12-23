import { redirect } from 'next/navigation';

/** The tree studio is gone. Links in older mails and installed apps still point here. */
export default function ProgressTreePage() {
  redirect('/profiel');
}
