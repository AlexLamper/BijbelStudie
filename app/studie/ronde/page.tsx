import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

import { authOptions } from '../../../lib/authOptions';
import RoundPlayer, { type RoundInfo } from '../../../components/learn/RoundPlayer';
import { findAnyStudy } from '../../../lib/bookStudies';
import { partsOf, passMark, TEST_SIZE } from '../../../lib/learn/rules';

interface PageProps {
  searchParams: Promise<{ kind?: string; studie?: string; ref?: string }>;
}

/** A practice round, a part test or the herhaling, in the lesson's own frame. */
export default async function RoundPage({ searchParams }: PageProps) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) redirect('/inloggen');

  const { kind, studie, ref } = await searchParams;

  if (kind === 'review') {
    const info: RoundInfo = { kind: 'review', studyId: null, ref: null, studyTitle: 'Herhalen', intro: null };
    return <RoundPlayer info={info} />;
  }

  const study = studie ? findAnyStudy(studie) : null;
  const number = Number(ref);
  if (!study || !Number.isInteger(number) || (kind !== 'practice' && kind !== 'test')) redirect('/studies');

  let intro: RoundInfo['intro'];
  if (kind === 'practice') {
    const index = study.lessons.findIndex((l) => l.day === number);
    if (index < 0) redirect('/studies');
    intro = {
      title: `Oefenen: les ${index + 1}`,
      text: 'Korte vragen over wat je net las. Zo blijft het hangen.',
    };
  } else {
    const parts = partsOf(study.lessons.map((l) => l.day));
    if (!parts[number - 1]) redirect('/studies');
    const mark = passMark(TEST_SIZE);
    intro = {
      title: 'Test je Bijbelkennis',
      text: `${TEST_SIZE === 10 ? 'Tien' : TEST_SIZE} vragen over deel ${number}. Heb je er ${mark} goed, dan ${parts[number] ? 'ga je door' : 'is de studie af'}.`,
      note: `Nog geen ${mark} goed? Dan oefen je die vragen en probeer je het opnieuw. Je verliest niets.`,
    };
  }

  return <RoundPlayer info={{ kind, studyId: study.id, ref: number, studyTitle: study.title, intro }} />;
}
