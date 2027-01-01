import { tr } from "../../../lib/i18n";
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
    const info: RoundInfo = { kind: 'review', studyId: null, ref: null, studyTitle: tr("app.studie.ronde.page.herhalen"), intro: null };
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
      title: tr("app.studie.ronde.page.oefenen-les", { index: index + 1 }),
      text: tr("app.studie.ronde.page.korte-vragen-over-wat-je-net"),
    };
  } else {
    const parts = partsOf(study.lessons.map((l) => l.day));
    if (!parts[number - 1]) redirect('/studies');
    const mark = passMark(TEST_SIZE);
    intro = {
      title: tr("app.studie.ronde.page.test-je-bijbelkennis"),
      text: tr("app.studie.ronde.page.vragen-over-deel-heb-je-er", { tEST_SIZE: TEST_SIZE === 10 ? tr("app.studie.ronde.page.tien") : TEST_SIZE, number: number, mark: mark, af: parts[number] ? tr("app.studie.ronde.page.ga-je-door") : tr("app.studie.ronde.page.is-de-studie-af") }),
      note: tr("app.studie.ronde.page.nog-geen-goed-dan-oefen-je", { mark: mark }),
    };
  }

  return <RoundPlayer info={{ kind, studyId: study.id, ref: number, studyTitle: study.title, intro }} />;
}
