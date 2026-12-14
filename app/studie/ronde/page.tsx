import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

import { authOptions } from '../../../lib/authOptions';
import RoundPlayer, { type RoundInfo } from '../../../components/learn/RoundPlayer';
import { findAnyStudy } from '../../../lib/bookStudies';
import { partsOf, passMark, TEST_SIZE } from '../../../lib/learn/rules';
import { lessonReference, partReference } from '../../../lib/learn/state';

interface PageProps {
  searchParams: Promise<{ kind?: string; studie?: string; ref?: string }>;
}

/** A practice round, a part test or the herhaling, in the lesson's own frame. */
export default async function RoundPage({ searchParams }: PageProps) {
  const session = await getServerSession(authOptions);
  const guest = !session?.user?.email;

  const { kind, studie, ref } = await searchParams;

  if (kind === 'review') {
    const info: RoundInfo = { kind: 'review', studyId: null, ref: null, studyTitle: 'Herhalen', intro: null };
    return <RoundPlayer info={info} guest={guest} />;
  }

  const study = studie ? findAnyStudy(studie) : null;
  const number = Number(ref);
  if (!study || !Number.isInteger(number) || (kind !== 'practice' && kind !== 'test')) redirect('/studies');

  let intro: RoundInfo['intro'];
  if (kind === 'practice') {
    const index = study.lessons.findIndex((l) => l.day === number);
    if (index < 0) redirect('/studies');
    const reference = lessonReference(study.lessons[index], study.id);
    intro = {
      title: `Oefenen: les ${index + 1}`,
      text: `8 korte vragen over ${reference}. Zo blijft het hangen.`,
    };
  } else {
    const parts = partsOf(study.lessons.map((l) => l.day));
    const days = parts[number - 1];
    if (!days) redirect('/studies');
    intro = {
      title: `Tussentoets deel ${number}`,
      text: `${TEST_SIZE} vragen over ${partReference(study, days)}. Bij ${passMark(TEST_SIZE)} goed ${parts[number] ? `ga je door naar deel ${number + 1}` : 'is de studie af'}.`,
      note: 'Niet gehaald? Dan oefen je je fouten en probeer je het opnieuw. Je verliest niets.',
    };
  }

  return <RoundPlayer info={{ kind, studyId: study.id, ref: number, studyTitle: study.title, intro }} guest={guest} />;
}
