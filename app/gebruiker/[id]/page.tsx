import { INTL_LOCALE } from "../../../lib/i18n/locale";
import { tr, rich } from "../../../lib/i18n";
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import mongoose from 'mongoose';
import connectMongoDB from '../../../lib/mongodb';
import User from '../../../models/User';
import { buildMetadata, fullTitleFor, robotsFor } from '../../../lib/pageMetadata';
import { badgeDescription, badgeLabel } from '../../../lib/badgeCatalog';
import { levelForXp } from '../../../lib/gamification';
import { isPublicTree, type ProgressTreePrefs } from '../../../lib/progressTree/summary';
import { FriendAvatar } from '../../../components/friends/FriendAvatar';
import { Card, Pill } from '../../../components/kit/primitives';

/**
 * /gebruiker/[id] - a reader's public profile.
 *
 * Opt-in: a 404 until the account switches "Openbaar profiel" on, and the same
 * 404 for an id that does not exist, so the page never confirms an account.
 * What it shows is the first name, the level, the badges and the join month -
 * never the email, the photo, the streak or anything read. The privacy page
 * promises that list, so nothing may be added here without changing it there.
 *
 * Static for five minutes at a time (ISR): the profile changes slowly and the
 * page depends on no session, so a shared link costs the CDN, not a render
 * per visit. Kept out of the index: a thin page per user is not content.
 *
 * ON THE SLATE & TEAL SYSTEM, BUT NOT IN THE APP SHELL. This is the one page a
 * stranger lands on from a shared link, so `components/shell/AppShell` - the
 * signed-in sidebar and top bar - would show a visitor a menu they cannot use.
 * It gets the same ground, cards, tokens and type as /profiel (PAGES.md §6),
 * in a single centred column with a way in at the end for someone who has no
 * account yet.
 */
export const revalidate = 300;
export const dynamicParams = true;

type Params = { params: Promise<{ id: string }> };

type PublicUser = {
  name?: string;
  createdAt?: Date | null;
  xp?: number | null;
  badges?: string[] | null;
  /** The stored field that carries the "Openbaar profiel" switch. */
  levensboom?: ProgressTreePrefs | null;
};

async function loadPublicUser(id: string): Promise<PublicUser | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  await connectMongoDB();
  const user = (await User.findById(id)
    .select('name createdAt xp badges levensboom')
    .lean()) as unknown as PublicUser | null;
  // One shared predicate with lib/friends/service.ts, which fills
  // `FriendSummary.publicProfile` from it: a kring row may only link here when
  // this page would actually answer.
  if (!user || !isPublicTree(user.levensboom)) return null;
  return user;
}

function firstName(name: string | undefined): string {
  return (name ?? '').trim().split(/\s+/)[0] || tr("app.gebruiker.id.page.lezer");
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const user = await loadPublicUser(id);
  if (!user) return { title: { absolute: fullTitleFor(tr("app.gebruiker.id.page.niet-gevonden")) }, robots: robotsFor(false) };
  const name = firstName(user.name);
  return buildMetadata({
    title: tr("app.gebruiker.id.page.het-profiel-van", { name: name }),
    description: tr("app.gebruiker.id.page.leest-en-bestudeert-de-bijbel-op", { name: name, xp: levelForXp(user.xp ?? 0) }),
    path: `/gebruiker/${id}`,
    indexable: false,
    type: 'profile',
    ogEyebrow: tr("app.gebruiker.id.page.profiel"),
  });
}

export default async function PublicProfilePage({ params }: Params) {
  const { id } = await params;
  const user = await loadPublicUser(id);
  if (!user) notFound();

  const name = firstName(user.name);
  const level = levelForXp(user.xp ?? 0);
  const badges = Array.isArray(user.badges) ? user.badges : [];
  const since = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(INTL_LOCALE, { month: 'long', year: 'numeric' })
    : null;

  return (
    <div className="min-h-screen bg-line-soft dark:bg-background">
      {/* The only chrome a signed-out visitor gets: who this is from, and a way
          in. Same 64 px height as the app's top bar, so the page still reads as
          part of the product. */}
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-[600px] items-center gap-3 px-5">
          <Link href="/" className="text-[15px] font-bold tracking-[-0.2px] text-ink no-underline">{rich(tr("app.gebruiker.id.page.bijbel"), { span: <span style={{ color: "var(--logo-green)" }}>{tr("app.gebruiker.id.page.studie")}</span> })}
          </Link>
          <div className="flex-1" />
          <Link
            href="/registreren"
            className="text-[13px] font-semibold text-teal dark:text-teal-400 no-underline hover:text-teal-dark dark:hover:text-teal-300"
          >{tr("app.gebruiker.id.page.gratis-beginnen")}</Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[600px] flex-col gap-[13px] px-5 pb-16 pt-5">
        {/* Who this is. Initials on purpose: the photo is not part of what an
            open profile shares. */}
        <Card className="flex flex-col items-center px-[18px] pb-[22px] pt-7 text-center">
          <FriendAvatar name={name} size={96} />
          <h1 className="mt-4 max-w-full break-words text-[26px] font-bold tracking-[-0.5px] text-ink">
            {name}
          </h1>
          <p className="mt-[5px] text-[13.5px] text-ink-muted">{tr("app.gebruiker.id.page.leest-en-bestudeert-de-bijbel-op-2")}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Pill label={tr("app.gebruiker.id.page.niveau", { level: level })} />
            {since && <Pill label={tr("app.gebruiker.id.page.lid-sinds", { since: since })} />}
          </div>
        </Card>

        {badges.length > 0 && (
          <Card className="p-[15px]">
            <div className="flex items-baseline gap-2">
              <span className="flex-1 text-[14.5px] font-bold text-ink">{tr("app.gebruiker.id.page.badges")}</span>
              <span className="text-[21px] font-bold text-ink tabular-nums">{badges.length}</span>
              <span className="text-[12.5px] text-ink-faint">{tr("app.gebruiker.id.page.verdiend")}</span>
            </div>
            <div className="mt-3 h-px bg-line" />
            <ul className="m-0 mt-[15px] flex list-none flex-wrap gap-2 p-0">
              {badges.map((badge) => (
                // The description is the tooltip rather than a second line: a
                // visitor needs the name, not the rulebook.
                <li key={badge} title={badgeDescription(badge)}>
                  <Pill label={badgeLabel(badge)} />
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* The way in for someone who arrived here without an account. */}
        <Card className="p-5">
          <h2 className="text-[16px] font-bold text-ink">{tr("app.gebruiker.id.page.begin-zelf-met-bijbelstudie")}</h2>
          <p className="mt-3 text-[13.5px] leading-[1.75] text-ink-body">{tr("app.gebruiker.id.page.lees-de-bijbel-met-uitleg-en")}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/registreren"
              className="inline-flex h-11 items-center justify-center rounded-btn bg-teal px-5 text-[14px] font-semibold text-white no-underline transition-opacity hover:opacity-90"
            >{tr("app.gebruiker.id.page.maak-zelf-een-gratis-account")}</Link>
            <Link
              href="/inloggen"
              className="text-[13px] font-semibold text-teal dark:text-teal-400 no-underline hover:text-teal-dark dark:hover:text-teal-300"
            >{tr("app.gebruiker.id.page.ik-heb-al-een-account")}</Link>
          </div>
        </Card>

        <p className="mt-2 text-center text-[12px] text-ink-faint">{tr("app.gebruiker.id.page.bijbelstudie-lees-en-bestudeer-de-bijbel")}</p>
      </main>
    </div>
  );
}
