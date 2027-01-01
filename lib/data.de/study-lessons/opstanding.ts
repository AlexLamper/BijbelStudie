import type { LessonContent } from '../../data/study-lessons/types';

/**
 * "De opstanding van Jezus" - 3 lessen. Johannes 20 en Handelingen 2.
 *
 * Reference implementation for authored lesson content: every optional field is
 * filled in here so the shape is visible at a glance. Other studies may fill in
 * as much or as little as they like; lib/studyFlow.ts falls back for the rest.
 */
export const opstandingLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: 'Das Grab ist offen, und niemand versteht es',
      body: [
        'Johannes erzählt die Auferstehung nicht als Triumphzug. Er beginnt im Dunkeln, mit einer weinenden Frau und einem Stein, der weg ist. Die erste Reaktion auf das leere Grab ist nicht Glaube, sondern Verwirrung.',
        'Das ist bemerkenswert. Wer eine Geschichte erfinden will, die überzeugt, wählt keine Frauen als erste Zeugen - ihre Aussage zählte damals vor Gericht kaum. Gerade diese Wahl macht den Bericht glaubwürdiger, nicht weniger glaubwürdig.',
      ],
      watchFor: [
        'Wie oft das Wort „sehen“ wiederkehrt und was jedes Mal genau gesehen wird',
        'Den Unterschied zwischen dem, was Petrus tut, und dem, was „der andere Jünger“ tut',
        'Warum Maria sich umwendet - zweimal',
      ],
    },
    word: {
      readingCue: 'Lies den Text aufmerksam und nimm dir Zeit. Achte darauf, was die Zeugen sehen und wie sie darauf reagieren.',
    },
    depth: {
      body: [
        'Die Leinen, die liegen geblieben sind, sind kein Detail. Einen gestohlenen Leichnam nimmt man samt den Tüchern mit; man wickelt ihn nicht erst aus. Das Schweißtuch, das zusammengewickelt an einem besonderen Ort liegt, spricht für Ordnung, nicht für Eile.',
      ],
      terms: [
        { term: 'der erste Tag der Woche', meaning: 'Der Sonntag. Für jüdische Leser begann die Woche mit diesem Tag - ein neuer Anfang, nicht das Ende einer alten Woche.' },
        { term: 'Rabbuni', meaning: 'Aramäisch für „mein Meister“. Eine vertrautere, persönlichere Anrede als das gewöhnliche „Rabbi“.' },
      ],
    },
    reflection: {
      question: 'Wo merkst du, dass Jesus dich kennt?',
      practices: [
        'Schreib auf, woran du Jesus erkennst, wenn du ihn nicht siehst: an welchen Worten, in welchen Momenten.',
        'Lies diesen Abschnitt diese Woche noch einmal laut und achte nur darauf, was gesehen wird.',
        'Erzähle jemandem, warum die ersten Zeugen Frauen waren und was das über den Bericht sagt.',
      ],
      memoryVerse: 'Johannes 20,16',
      prompts: [
        'Was fällt dir an dieser Geschichte auf?',
        'Woran erkennt Maria Jesus?',
        'Was willst du diese Woche mit dieser Geschichte tun?',
      ],
      placeholder: 'Schreib auf, was dir aufgefallen ist ...',
      noteTags: ['Auferstehung', 'Johannes 20'],
    },
  },

  2: {
    intro: {
      headline: 'Der Zweifel bekommt einen Namen',
      body: [
        'Thomas wird oft als der Ungläubige dargestellt. Aber er bittet nur um genau das, was die anderen Jünger schon bekommen hatten: Jesus zu sehen, mitsamt den Wunden. Seine Forderung ist nicht größer als ihre Erfahrung.',
        'Und die Antwort, die er bekommt, ist kein Vorwurf, sondern eine Einladung. Jesus kommt wieder, eigens für ihn, und bietet ihm wörtlich an, was er verlangt hat.',
      ],
      watchFor: [
        'Dass Jesus zweimal dasselbe sagt: „Friede sei mit euch!“',
        'Was Jesus mit den Wunden tut - er versteckt sie nicht',
        'Das Bekenntnis von Thomas und wie weit es geht',
      ],
    },
    word: {
      readingCue: 'Achte auf den Unterschied zwischen dem, was Thomas fordert, und dem, was er am Ende sagt.',
    },
    depth: {
      body: [
        'Das Bekenntnis „Mein HERR und mein Gott!“ ist das stärkste im ganzen Johannesevangelium. Johannes eröffnet sein Buch mit „Gott war das Wort“ und schließt hier den Kreis: Ein Jünger sagt es nun laut, zu Jesus selbst.',
      ],
      terms: [
        { term: 'Didymus', meaning: 'Griechisch für „Zwilling“, der Beiname von Thomas.' },
      ],
    },
    reflection: {
      question: 'Was macht es dir schwer, zu glauben, ohne zu sehen?',
      practices: [
        'Schreib die Frage auf, die du Jesus stellen würdest, wenn du ihn einmal sehen dürftest.',
        'Suche diese Woche jemanden auf, der zweifelt, und höre zu, ohne es gleich zu lösen.',
        'Lies jeden Tag einmal Vers 29 und frage dich, was selig dort bedeutet.',
      ],
      memoryVerse: 'Johannes 20,29',
      prompts: [
        'Wo gleichst du Thomas?',
        'Was sagt Thomas, als er Jesus sieht?',
        'Was hilft dir, weiter zu glauben?',
      ],
      noteTags: ['Auferstehung', 'Zweifel', 'Johannes 20'],
    },
  },

  3: {
    intro: {
      headline: 'Vom leeren Grab zur öffentlichen Botschaft',
      body: [
        'Sieben Wochen nach dem Passafest steht Petrus - derselbe, der Jesus verleugnet hat - in Jerusalem und predigt, nur einen Steinwurf vom Grab entfernt. Er baut seine Rede nicht auf sein eigenes Erleben, sondern auf die Schrift.',
        'Was in Johannes 20 noch Verwirrung war, ist hier zu einer Begründung geworden, die man weitererzählen kann. Das ist die Brücke vom persönlichen Glauben zur Gemeinde.',
      ],
      watchFor: [
        'Wie oft Petrus das Alte Testament anführt',
        'Dass er David als jemanden nennt, der gestorben und begraben ist',
        'Worauf die Predigt hinausläuft',
      ],
    },
    word: {
      readingCue: 'Folge dem Gedankengang. Petrus baut Schritt für Schritt etwas auf.',
    },
    depth: {
      body: [
        'Petrus zitiert Psalm 16. Sein Argument ist einfach: David schrieb, dass Gott seine Seele nicht dem Tod überlassen würde - aber Davids Grab konnte man in Jerusalem noch zeigen. Also musste der Psalm von einem anderen sprechen.',
      ],
      terms: [
        { term: 'dem Tode', meaning: 'Gemeint ist in Vers 27 und 31 das griechische Hades, der Aufenthaltsort der Toten - nicht der Ort der Strafe.' },
      ],
      showMedia: true,
    },
    reflection: {
      question: 'Was bedeutet es für dich, dass Jesus wirklich auferstanden ist?',
      practices: [
        'Erkläre diese Woche jemandem die Auferstehung in drei Sätzen, mit der Schrift dabei, so wie Petrus.',
        'Lies Psalm 16 ganz und unterstreiche, was Petrus daraus zitiert.',
        'Schreib auf, welcher Teil seiner Rede dich am meisten überzeugt und warum gerade der.',
      ],
      memoryVerse: 'Apostelgeschichte 2,32',
      prompts: [
        'Welche Worte Davids führt Petrus an?',
        'Wie würdest du mit deinen eigenen Worten erzählen, dass Jesus lebt?',
      ],
      noteTags: ['Auferstehung', 'Apostelgeschichte 2', 'Pfingsten'],
    },
  },
};
