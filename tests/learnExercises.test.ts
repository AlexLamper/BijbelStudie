import { describe, expect, it } from 'vitest';
import bible from '../public/data/bibles/statenvertaling.json';
import { curatedStudies } from '../lib/data/curated-studies';
import { studyExercises } from '../lib/data/learn';

const verses = new Map(
  (bible as { verses: { book_name: string; chapter: number; verse: number; text: string }[] }).verses.map(
    v => [`${v.book_name} ${v.chapter}:${v.verse}`, v.text],
  ),
);

describe.each(Object.values(studyExercises))('exercises for $studyId', study => {
  const curated = curatedStudies.find(s => s.id === study.studyId);

  it('covers every lesson of the study with the same passage', () => {
    expect(curated).toBeDefined();
    expect(study.lessons.map(l => [l.day, l.book, l.chapter, `${l.from}–${l.to}`])).toEqual(
      curated!.lessons.map(l => [l.day, l.book, l.chapter, l.verseRange]),
    );
  });

  it.each(study.lessons)('lesson $day has 8 well-formed exercises', lesson => {
    const types = lesson.exercises.map(e => (e.type === 'meerkeuze-eigen' ? 'meerkeuze' : e.type));
    expect(types).toHaveLength(8);
    expect(types.filter(t => t === 'meerkeuze')).toHaveLength(4);
    expect(types.filter(t => t === 'juist-onjuist')).toHaveLength(2);
    expect(types.filter(t => t === 'woord')).toHaveLength(1);
    expect(types.filter(t => t === 'volgorde')).toHaveLength(1);

    for (const e of lesson.exercises) {
      const cited = e.type === 'volgorde' ? e.items.map(i => i.verse) : [e.verse];
      for (const n of cited) {
        expect(n).toBeGreaterThanOrEqual(lesson.from);
        expect(n).toBeLessThanOrEqual(lesson.to);
      }
      if (e.type === 'volgorde') expect(cited).toEqual([...cited].sort((a, b) => a - b));
      if (e.type === 'woord') {
        expect(verses.get(`${lesson.book} ${lesson.chapter}:${e.verse}`)).toContain(e.before + e.answer + e.after);
      }
      if (e.type === 'woord' || e.type === 'meerkeuze-eigen') {
        expect(e.wrong).toHaveLength(3);
        expect(e.wrong).not.toContain(e.answer);
      }
    }
  });
});
