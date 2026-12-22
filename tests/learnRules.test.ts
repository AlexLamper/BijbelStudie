import { describe, expect, it } from 'vitest';

import { buildPath, nextReview, nodeStates, partsOf, passMark, xpGoalFor } from '../lib/learn/rules';
import { buildRound, isCorrect, toPublic } from '../lib/learn/exercises';

const days = [1, 2, 3, 4, 5, 6, 7, 8];
const done = (lessons: number[] = [], practice: number[] = [], chests: number[] = [], tests: number[] = []) => ({
  lessons: new Set(lessons),
  practice: new Set(practice),
  chests: new Set(chests),
  tests: new Set(tests),
});

describe('pad', () => {
  it('splitst een studie in delen en laat geen losse les over', () => {
    expect(partsOf(days).flat()).toEqual(days);
    expect(partsOf([1, 2, 3, 4]).every((part) => part.length > 1)).toBe(true);
  });

  it('heeft precies een huidige stap', () => {
    const nodes = nodeStates(buildPath(days), done([1], [1]));
    expect(nodes.filter((n) => n.state === 'current')).toHaveLength(1);
    expect(nodes.find((n) => n.state === 'current')?.id).toBe('l2');
  });

  it('zet niets op slot dat al voorbij is', () => {
    const nodes = nodeStates(buildPath(days), done([1, 2, 3, 4]));
    const fourth = nodes.findIndex((n) => n.id === 'l4');
    expect(nodes.slice(0, fourth).filter((n) => n.kind !== 'chest').every((n) => n.state === 'done')).toBe(true);
  });

  it('kent de toetsgrens, het dagdoel en de herhaalschema-stappen', () => {
    expect(passMark(10)).toBe(8);
    expect(xpGoalFor(10)).toBe(30);
    expect(nextReview(0, false, '2026-12-13')).toEqual({ stage: 0, dueDay: '2026-12-14' });
  });
});

describe('oefenvragen', () => {
  const passage = [
    'In het begin schiep God den hemel en de aarde.',
    'De aarde nu was woest en ledig, en duisternis was op den afgrond.',
    'En God zeide: Daar zij licht: en daar werd licht.',
    'En God zag het licht, dat het goed was.',
    'En God noemde het licht dag, en de duisternis noemde Hij nacht.',
  ].map((text, i) => ({ book: 'Genesis', chapter: 1, verse: i + 1, text }));
  const questions = [
    {
      id: 'q1',
      text: 'Wat schiep God eerst?',
      answers: [
        { id: 'a', text: 'Hemel en aarde' },
        { id: 'b', text: 'De dieren' },
      ],
      correctAnswerId: 'a',
      explanation: null,
      reference: 'Genesis 1:1',
    },
  ];

  it('vraagt nooit naar een ontbrekend woord zolang er iets anders is', () => {
    for (const seed of ['a', 'b', 'c', 'd']) {
      for (const set of [questions, []]) {
        const round = buildRound(set, passage, 8, seed);
        expect(round.length).toBeGreaterThan(0);
        expect(round.some((e) => e.type === 'word')).toBe(false);
      }
    }
  });

  it('laat een heel kort hoofdstuk zonder vragen niet leeg', () => {
    expect(buildRound([], passage.slice(0, 2), 8, 'seed').length).toBeGreaterThan(0);
  });

  it('vult een ronde aan uit het gelezen gedeelte en lekt geen antwoorden', () => {
    const round = buildRound(questions, passage, 8, 'seed');
    expect(round.length).toBeGreaterThan(1);
    for (const exercise of round) {
      expect(toPublic(exercise)).not.toHaveProperty('answer');
      expect(isCorrect(exercise, exercise.answer)).toBe(true);
    }
  });
});
