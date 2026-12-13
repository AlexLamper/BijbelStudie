'use client';

import { useRouter } from 'next/navigation';
import ChooseStudy from './ChooseStudy';
import type { StudyCard } from './types';

/** A visitor picks a study and lands on its page, which works without an account. */
export default function GuestStudies({ suggestions, all }: { suggestions: StudyCard[]; all: StudyCard[] }) {
  const router = useRouter();
  return <ChooseStudy suggestions={suggestions} all={all} busy={false} onBegin={(id) => router.push(`/studies/${id}`)} />;
}
