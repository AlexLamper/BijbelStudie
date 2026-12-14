'use client';

import React, { useState } from 'react';

import RoundPlayer from '../../learn/RoundPlayer';
import { Btn, Medallion, Tile } from '../../learn/ui';
import { Check } from 'lucide-react';

/**
 * The quiz step of a lesson: the same exercises and the same feel as the
 * practice rounds and the part test on the path. It can always be skipped from
 * the lesson's foot.
 */
export default function StepQuiz({
  studyId,
  lessonDay,
  studyTitle,
  guest = false,
  previousScore,
  previousTotal,
  onAnswered,
}: {
  studyId: string;
  lessonDay: number;
  studyTitle: string;
  guest?: boolean;
  previousScore: number | null;
  previousTotal: number | null;
  onAnswered: (score: number, total: number) => void;
}) {
  // Decided once, on arriving: a quiz finished just now keeps its own end screen.
  const [done, setDone] = useState(previousScore !== null && previousTotal !== null);

  if (done) {
    return (
      <div className="flex h-full flex-col items-center justify-center overflow-auto bg-les-bg px-5 py-8 text-ink">
        <div className="flex w-full max-w-[420px] flex-col gap-3.5">
          <Medallion><Check size={28} /></Medallion>
          <h1 className="text-center text-[26px] font-bold">Quiz gemaakt</h1>
          <div className="flex gap-2.5">
            <Tile value={`${previousScore}/${previousTotal}`} label="goed" accent />
          </div>
          <Btn kind="secondary" onClick={() => setDone(false)}>Nog een keer</Btn>
        </div>
      </div>
    );
  }

  return (
    <RoundPlayer
      info={{ kind: 'lesson', studyId, ref: lessonDay, studyTitle, intro: null }}
      guest={guest}
      embedded={{ onDone: onAnswered }}
    />
  );
}
