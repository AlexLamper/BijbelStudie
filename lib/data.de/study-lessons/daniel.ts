import type { LessonContent } from '../../data/study-lessons/types';

/**
 * Daniel, Kapitel für Kapitel (German of lib/data/study-lessons/daniel.ts).
 *
 * Elke les koppelt zijn quiz EXPLICIET via `quizSlugs`. Dat is de enige
 * deterministische route: het alternatief laat de vragenkeuze afhangen van het
 * ontleden van vrije tekst in `bibleReference`, en dan levert één hoofdstuk met
 * een afwijkend geschreven verwijzing stil nul vragen op.
 *
 * De slugs komen letterlijk uit bijbelquiz: `daniel-bijbelquiz-deel-<hoofdstuk>`.
 */
function quizFor(chapter: number, questionCount = 8) {
  return { quizSlugs: [`daniel-bijbelquiz-deel-${chapter}`], questionCount };
}

export const danielLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: 'Weggeführt, aber nicht losgelassen',
      body: [
        'Jerusalem ist gefallen. Der König von Babel nimmt das Beste mit, was ein Land zu bieten hat: seine jungen Leute. Daniel und seine Freunde bekommen eine neue Sprache, einen neuen Namen und eine neue Speisekarte.',
        'Alles an ihnen soll babylonisch werden. Fast alles. In diesem Kapitel geht es um die eine Stelle, an der Daniel Nein sagt, und warum er die Grenze gerade dort zieht.',
      ],
      watchFor: [
        'Wie oft dasteht, dass Gott etwas „gab“ oder „übergab“',
        'Den Unterschied zwischen dem, was Daniel annimmt, und dem, was er nicht annimmt',
        'Die Art, wie Daniel seinen Einwand vorbringt: nie als Aufstand',
      ],
    },
    word: { readingCue: 'Achte darauf, wer in diesem Kapitel wirklich die Entscheidungen trifft.' },
    depth: {
      body: [
        'Die Namen sind kein Detail. Daniel („Gott ist mein Richter“) wird Beltsazar, benannt nach Bel. Hananja, Misael und Asarja verlieren alle drei den Namen Gottes in ihrem Namen. Wer so umbenannt wird, soll vergessen, woher er kommt.',
        'Trotzdem lehnt Daniel weder den Namen noch die Sprache noch die Ausbildung ab - wohl aber das Essen. Die Grenze liegt bei dem, was ihn in den Tempeldienst Babels hineinziehen würde, nicht bei allem, was fremd ist.',
      ],
      terms: [
        { term: 'Sinear', meaning: 'Der alte Name für Babylonien, dieselbe Ebene wie in 1. Mose 11. Das Buch beginnt bewusst dort, wo der Turmbau aufhörte.' },
        { term: 'Oberster Kämmerer', meaning: 'Der höchste Beamte am Hof, verantwortlich für die Ausbildung junger Adliger.' },
      ],
    },
    reflection: {
      question: 'Wo ziehst du eine Grenze, so wie Daniel?',
      practices: [
        'Setze dir für diese Woche eine Grenze, von der du weißt, dass dein Umfeld sie nicht versteht, und halte sie ein.',
        'Schreib auf, wo du dich anpasst und wo nicht, und ob du dich bewusst dafür entschieden hast.',
        'Bitte diese Woche einmal so um etwas, wie Daniel es tat: ruhig und ohne zu fordern.',
      ],
      memoryVerse: 'Daniel 1,8',
      prompts: [
        'Worin passt sich Daniel in Babel an?',
        'Wie bittet Daniel um anderes Essen?',
        'Welche Grenze willst du diese Woche hüten?',
      ],
    },
    quiz: quizFor(1),
  },

  2: {
    intro: {
      headline: 'Ein Traum, den niemand hören darf',
      body: [
        'Nebukadnezar verlangt das Unmögliche: Sagt mir meinen Traum und deutet ihn dann. Wer es nicht kann, stirbt. Die Weisen von Babel sagen ehrlich, dass das kein Mensch kann.',
        'Genau dort beginnt dieses Kapitel. Nicht bei Daniels Können, sondern bei einem Gott, der Verborgenes offenbart.',
      ],
      watchFor: [
        'Was Daniel tut, bevor er zum König geht',
        'Das Lied in den Versen 20-23: Wofür genau dankt er?',
        'Aus welchem Material der Stein gehauen ist',
      ],
    },
    word: { readingCue: 'Das ist ein langes Kapitel. Lies es in einem Zug - die Spannung gehört dazu.' },
    depth: {
      body: [
        'Das Standbild geht von Gold über Silber, Erz und Eisen bis zu Eisen mit Ton. Jedes Reich ist stärker und hält zugleich weniger zusammen als das vorige. Das ist die erste Botschaft: Menschliche Macht wird nicht besser, sondern brüchiger.',
        'Der Stein wird „ohne Hände“ herabgerissen. Das Königreich, das bleibt, wächst nicht aus der Geschichte heraus - es bricht in sie ein.',
      ],
      terms: [
        { term: 'Verborgenes Ding', meaning: 'Aramäisch „raz“: ein Geheimnis, das nur bekannt wird, wenn es offenbart wird. Das Schlüsselwort dieses Kapitels.' },
        { term: 'Chaldäer', meaning: 'Hier kein Volk, sondern ein Berufsstand: die gelehrte Priesterschaft Babels.' },
      ],
    },
    reflection: {
      question: 'Was bedeutet es für dich, dass Gott das letzte Wort hat?',
      practices: [
        'Nenne ein Reich in deinem Leben, das unerschütterlich scheint, und schreib auf, was nach diesem Kapitel davon übrig bleibt.',
        'Danke diese Woche einmal für eine Antwort, bevor du sie bekommen hast, so wie Daniel.',
        'Suche, wo das Neue Testament dieses Königreich aufgreift, und lies die Stelle.',
      ],
      memoryVerse: 'Daniel 2,44',
      prompts: [
        'Was scheint in deinem Leben so stark, dass nichts es zerbrechen kann?',
        'Wofür dankt Daniel Gott, noch bevor er zum König geht?',
      ],
    },
    quiz: quizFor(2),
  },

  3: {
    intro: {
      headline: "Und wo er's nicht tun will",
      body: [
        'Der König hat gehört, dass er das goldene Haupt ist. Er baut ein Bild, das ganz aus Gold ist - kein Silber, kein Eisen, kein Ende. Dann sollen sich alle niederwerfen.',
        'Drei Männer bleiben stehen. Ihre Antwort an den König ist eines der kürzesten und stärksten Glaubensbekenntnisse der Bibel.',
      ],
      watchFor: [
        'Wie oft die Liste der Beamten und Instrumente wiederholt wird - und warum das Spott ist',
        "Die Worte „Und wo er's nicht tun will“ in Vers 18",
        'Wer als Vierter im Ofen geht',
      ],
    },
    word: { readingCue: 'Achte darauf, was die drei sagen, bevor sie wissen, wie es ausgeht.' },
    depth: {
      body: [
        'Die wiederholte Liste der Beamten und des Orchesters ist keine Nachlässigkeit des Schreibers. Sie ist Spott: Die ganze Maschinerie Babels setzt sich in Bewegung, und es gelingt nicht, drei Männer zum Niederfallen zu bringen.',
        'Vers 17-18 ist der Dreh- und Angelpunkt. Sie glauben, dass Gott retten kann. Und sie sagen dazu, dass sie sich auch ohne Rettung nicht beugen werden. Der Glaube hängt hier nicht am Ausgang.',
      ],
      terms: [
        { term: 'Dura', meaning: 'Die Ebene bei Babel, auf der das Bild stand; der genaue Ort ist nicht sicher wiedergefunden.' },
        { term: 'Ein Sohn der Götter', meaning: 'Was Nebukadnezar im Ofen sah. Der Text sagt nicht mehr, als er sah - das Buch lässt die Frage bewusst offen.' },
      ],
    },
    reflection: {
      question: 'Kannst du Gott vertrauen, auch wenn es nicht gut ausgeht?',
      practices: [
        "Schreib dein eigenes „Und wo er's nicht tun will“ auf: Was tust du weiter, auch wenn es nicht gut ausgeht?",
        'Suche diese Woche eine Entscheidung, bei der du deinen Gehorsam nicht vom Ausgang abhängig machst.',
        'Erzähle dieses Kapitel jemandem nach, der jünger ist als du.',
      ],
      memoryVerse: 'Daniel 3,17-18',
      prompts: [
        'Wann fällt es dir schwer, Gott zu vertrauen?',
        'Was sagen die drei Freunde dem König in Vers 17 und 18?',
      ],
    },
    quiz: quizFor(3),
  },

  4: {
    intro: {
      headline: 'Der König schreibt selbst',
      body: [
        'Dieses Kapitel ist besonders: Es ist großenteils in der Ich-Form geschrieben, von Nebukadnezar. Ein Weltherrscher erzählt selbst, wie er den Verstand verlor.',
        'Da ist ein Baum, da ist eine Warnung, und da ist ein Jahr Bedenkzeit, das ungenutzt verstreicht.',
      ],
      watchFor: [
        'Den Satz, den der König auf dem Dach ausspricht, kurz vor dem Gericht',
        'Was Daniel ihm zu tun rät',
        'Wie das Kapitel beginnt und wie es endet',
      ],
    },
    word: { readingCue: 'Lies dieses Kapitel als das Zeugnis, das es ist: Der König hat das Wort.' },
    depth: {
      body: [
        'Der Baum, der bis an den Himmel reicht und die ganze Erde ernährt, ist ein bekanntes Bild für ein Reich. Dass der Baum umgehauen wird, der Wurzelstock aber bleibt, ist die Gnade im Gericht: Es ist eine Zurechtweisung, keine Vernichtung.',
        'Daniels Rat in Vers 27 ist auffallend praktisch: Mache dich los von deinen Sünden durch Gerechtigkeit und von deiner Missetat durch Wohltat an den Armen. Das Gericht war abwendbar.',
      ],
      terms: [
        { term: 'Wächter, Heiliger', meaning: 'Ein Bote vom Himmel. Im Alten Testament kommt „Wächter“ in diesem Sinn nur bei Daniel vor.' },
        { term: 'Sieben Zeiten', meaning: 'Meist als sieben Jahre verstanden; der Text selbst legt es nicht genau fest.' },
      ],
    },
    reflection: {
      question: 'Was hast du bekommen, wofür du Gott danken kannst?',
      practices: [
        'Nenne drei Dinge, die du hast, und schreib dazu, von wem du sie bekommen hast.',
        'Achte diese Woche auf das Wort ich in deinen Sätzen über deine Arbeit.',
        'Lies den Schluss des Kapitels neben dem Satz, mit dem der König begann, und schreib auf, was dazwischen geschehen ist.',
      ],
      prompts: [
        'Worauf ist der König in Vers 30 stolz?',
        'Was sagt der König am Ende des Kapitels über Gott?',
      ],
    },
    quiz: quizFor(4),
  },

  5: {
    intro: {
      headline: 'Gewogen und zu leicht gefunden',
      body: [
        'Jahre später, ein anderer König, derselbe Palast. Belsazer gibt ein Fest und lässt die Gefäße aus dem Tempel in Jerusalem holen, um Wein daraus zu trinken.',
        'Dann erscheint eine Hand. Nur eine Hand.',
      ],
      watchFor: [
        'Woran sich die Königinmutter bei Daniel noch erinnert',
        'Warum Daniel die Geschenke des Königs ablehnt',
        'Den letzten Satz des Kapitels',
      ],
    },
    word: { readingCue: 'Achte auf den Unterschied zwischen diesem König und seinem Vorgänger aus Kapitel 4.' },
    depth: {
      body: [
        'Mene, mene, Tekel, U-pharsin sind Gewichtsangaben: gezählt, gewogen, zerteilt. Es sind Münzen und Maße - die Sprache des Handels wird zur Sprache des Gerichts.',
        'Daniel beginnt seine Deutung mit einer Geschichtsstunde über Nebukadnezar. Belsazer wusste das, sagt er in Vers 22, und hat sein Herz trotzdem nicht gedemütigt. Das ist der Vorwurf: nicht Unwissenheit, sondern das Übergehen dessen, was man weiß.',
      ],
      terms: [
        { term: 'Peres / U-pharsin', meaning: 'Derselbe Wortstamm: „zerteilt“. Darin klingt ein Wortspiel mit „Perser“ an.' },
        { term: 'Der dritte Herr im Königreich', meaning: 'Belsazer regierte neben seinem Vater Nabonid; er selbst konnte höchstens den Platz nach den beiden vergeben.' },
      ],
    },
    reflection: {
      question: 'Was weißt du schon, tust es aber noch nicht?',
      practices: [
        'Schreib auf, was du weißt, aber noch nicht tust, und setze einen Tag dazu, an dem du beginnst.',
        'Lehne diese Woche einmal etwas ab, das du annehmen könntest, aber nicht verdienen willst.',
        'Vergleiche Belsazer mit seinem Vater aus Kapitel 4 und schreib den Unterschied auf.',
      ],
      prompts: [
        'Was wusste Belsazer nach Vers 22 schon?',
        'Was sagt Daniel über die Belohnung des Königs?',
      ],
    },
    quiz: quizFor(5),
  },

  6: {
    intro: {
      headline: 'Dreimal am Tag, bei offenen Fenstern',
      body: [
        'Daniel ist inzwischen alt und dient unter seinem dritten Reich. Die anderen Beamten suchen einen Grund zur Anklage und finden keinen - außer in seinem „Gottesdienst“.',
        'Darin steckt das Kompliment dieses Kapitels: Daniel ließ sich nur fassen, indem man sein Gebet unter Strafe stellte.',
      ],
      watchFor: [
        'Wie das Gebot genau formuliert ist und warum es unwiderruflich ist',
        'Was Daniel tut, sobald er von dem Gebot erfährt',
        'Die Nacht, die der König verbringt',
      ],
    },
    word: { readingCue: 'Achte darauf, was Daniel nicht tut: Er ändert nichts an seiner Gewohnheit.' },
    depth: {
      body: [
        'In Richtung Jerusalem zu beten, dreimal am Tag, war längst Daniels Gewohnheit - der Text sagt ausdrücklich „wie er denn bisher zu tun pflegte“. Es ist keine Demonstration; er weigert sich nur, etwas zu ändern.',
        'Kapitel 3 und Kapitel 6 spiegeln einander: dort ein Ofen, hier eine Grube; dort drei junge Männer, hier ein alter Mann; beide Male ein heidnischer König, der danach den Gott Israels anerkennt.',
      ],
      terms: [
        { term: 'Recht der Meder und Perser', meaning: 'Ein königlicher Erlass, der nach persischem Recht nicht aufgehoben werden konnte, auch nicht vom König selbst.' },
        { term: 'Darius aus Medien', meaning: 'Außerhalb von Daniel nicht sicher identifiziert; es gibt mehrere Vorschläge, keiner davon ist zwingend.' },
      ],
    },
    reflection: {
      question: 'An welcher Gewohnheit können andere sehen, dass du glaubst?',
      practices: [
        'Halte diese Woche eine feste Gebetszeit ein, immer zur selben Uhrzeit, auch wenn es nicht passt.',
        'Schreib auf, was es dich kosten würde, wenn an deiner Arbeit oder Schule alle von deinem Glauben wüssten.',
        'Sieh dir an, was der König in der Nacht tut, und schreib auf, was das über sein Gewissen sagt.',
      ],
      prompts: [
        'Wann nimmst du dir jeden Tag Zeit für Gott?',
        'Was tut Daniel, als er hört, dass Beten verboten ist?',
      ],
    },
    quiz: quizFor(6),
  },

  7: {
    intro: {
      headline: 'Vier Tiere und ein Thron',
      body: [
        'Ab hier ändert sich das Buch. Keine Erzählungen mehr über Daniel, sondern Visionen, die Daniel selbst sieht - und die ihm Angst machen.',
        'Vier Tiere steigen aus dem Meer. Dann werden Stühle aufgestellt, und es kommt einer mit den Wolken.',
      ],
      watchFor: [
        'Woher die Tiere kommen und woher der Menschensohn kommt',
        'Wer am Ende das Königreich bekommt',
        'Daniels eigene Reaktion im letzten Vers',
      ],
    },
    word: { readingCue: 'Diese Vision läuft parallel zum Traum aus Kapitel 2 - nur jetzt von innen gesehen.' },
    depth: {
      body: [
        'Kapitel 2 zeigt die Weltreiche als eindrucksvolles Standbild: So sehen Menschen Macht. Kapitel 7 zeigt dieselben Reiche als Raubtiere aus einem aufgewühlten Meer: So sieht Gott sie.',
        'Der „Menschensohn“ in Vers 13 kommt mit den Wolken zu dem Alten. Jesus benutzt genau diesen Titel für sich selbst und zitiert diesen Vers bei seinem Verhör - der Hohepriester versteht sofort, was er damit sagt.',
      ],
      terms: [
        { term: 'Der Alte', meaning: 'Ein Bild für Gott als ewigen Richter; das schneeweiße Kleid und das Haar stehen für Reinheit und Autorität.' },
        { term: 'Eine Zeit, zwei Zeiten und eine halbe Zeit', meaning: 'Eine begrenzte Zeit der Bedrängnis. Der Ausdruck kehrt in Kapitel 12 und in der Offenbarung wieder.' },
      ],
    },
    reflection: {
      question: 'Was bedeutet es für dich, dass Gottes Reich niemals vergeht?',
      practices: [
        'Schreib nebeneinander auf, was mit den vier Tieren geschieht und was mit dem Menschensohn.',
        'Suche eine Stelle, an der Jesus sich selbst den Menschensohn nennt, und lies sie.',
        'Nenne eine Sorge um die Zukunft, die kleiner wird, wenn Vers 14 wahr ist.',
      ],
      memoryVerse: 'Daniel 7,14',
      prompts: [
        'Welche Tiere sieht Daniel in seinem Traum?',
        'Was bekommt Gottes Volk nach Vers 27?',
      ],
    },
    quiz: quizFor(7),
  },

  8: {
    intro: {
      headline: 'Der Widder, der Bock und das kleine Horn',
      body: [
        'Diese Vision ist schärfer als die vorige: Der Engel nennt die Reiche beim Namen. Medien und Persien, und Griechenland.',
        'Dann kommt ein Horn, das sich gegen den Dienst im Heiligtum erhebt. Daniel wird davon krank.',
      ],
      watchFor: [
        'Welche zwei Reiche ausdrücklich genannt werden',
        'Was mit dem täglichen Opfer geschieht',
        'Wie Daniel dieses Kapitel beschließt',
      ],
    },
    word: { readingCue: 'Ab Vers 15 erklärt Gabriel die Vision selbst - lies die Erklärung neben dem Bild.' },
    depth: {
      body: [
        'Das große Horn des Bocks, das zerbricht und durch vier ersetzt wird, wird fast einhellig als Alexander der Große und die vier Generäle gelesen, die sein Reich teilten.',
        'Das „kleine Horn“ hier ist nicht dasselbe wie in Kapitel 7: Jenes kam aus dem vierten Reich, dieses aus dem dritten. Das Buch zeigt zwei Gestalten, die dasselbe tun - sich gegen Gott und sein Heiligtum erheben.',
      ],
      terms: [
        { term: 'Das tägliche Opfer', meaning: 'Das Morgen- und Abendopfer im Tempel; wird es weggenommen, steht der Gottesdienst still.' },
        { term: '2300 Abende und Morgen', meaning: 'Die Zeit, bis das Heiligtum „wieder geweiht“ wird. Wie genau zu zählen ist, wird unterschiedlich ausgelegt.' },
      ],
    },
    reflection: {
      question: 'Was machst du mit einer Stelle in der Bibel, die du nicht verstehst?',
      practices: [
        'Suche, welche Reiche hier mit Namen genannt werden und wo sie in der Geschichte stehen.',
        'Schreib auf, was die Vision am Ende des Kapitels mit Daniel macht, und wann du etwas Ähnliches gefühlt hast.',
        'Lies das Kapitel noch einmal und achte nur darauf, was über die Zeit gesagt wird.',
      ],
      prompts: [
        'Was tut Daniel, nachdem er krank gewesen ist (Vers 27)?',
        'Kannst du Gott vertrauen, ohne alles zu verstehen?',
      ],
    },
    quiz: quizFor(8),
  },

  9: {
    intro: {
      headline: 'Er las, und er betete',
      body: [
        'Daniel liest Jeremia und zählt: siebzig Jahre. Die Verbannung geht zu Ende. Seine Reaktion auf diese gute Zusage ist bemerkenswert - er lehnt sich nicht zurück, er beginnt zu beten.',
        'Das folgende Gebet ist eines der tiefsten Schuldbekenntnisse der Bibel. Und achte auf das Wort, das immer wieder dasteht: wir.',
      ],
      watchFor: [
        'Wie oft Daniel „wir“ sagt, obwohl er selbst treu war',
        'Worauf er seine Bitte stützt: nicht auf Verdienst',
        'Wann Gabriel kommt: zur Zeit des Abendopfers',
      ],
    },
    word: { readingCue: 'Lies das Gebet langsam. Dieses Kapitel ist das Herz des Buches.' },
    depth: {
      body: [
        'Daniel betet nicht „sie haben gesündigt“, sondern „wir haben gesündigt“. Er zählt sich zu dem Volk, dessen Unrecht er nicht mitgemacht hat. Das ist Fürbitte: Du trittst in die Bresche, du stellst dich nicht daneben.',
        'Die siebzig Wochen in Vers 24-27 sind der meistdiskutierte Abschnitt des ganzen Buches. Darin sind sich die Auslegungen einig: Es kommt ein Gesalbter, er wird ausgerottet, und das ist kein Unglück, sondern der Weg, auf dem „die Missetat versöhnt“ wird.',
      ],
      terms: [
        { term: 'Siebzig Wochen', meaning: 'Wörtlich „siebzig Siebener“. Über die Rechenweise gehen die Auslegungen auseinander; das Ziel in Vers 24 ist nicht strittig.' },
        { term: 'Um deiner selbst willen', meaning: 'Daniels einziger Grund für seine Bitte. Er beruft sich auf Gottes Namen, nicht auf die Verdienste seines Volkes.' },
      ],
    },
    reflection: {
      question: 'Für welche Gruppe von Menschen willst du beten, so wie Daniel?',
      practices: [
        'Schreib ein Schuldbekenntnis in der Wir-Form über etwas in deiner Gemeinde oder deiner Familie.',
        'Lies diese Woche das Gebet Daniels einmal laut als dein eigenes Gebet.',
        'Unterstreiche, wie oft Daniel wir sagt, und schreib auf, was er damit tut.',
      ],
      prompts: [
        'Was tut Daniel, als er bei Jeremia liest, was Gott versprochen hat?',
        'Warum bittet Daniel Gott um Vergebung, nach Vers 18?',
      ],
    },
    quiz: quizFor(9),
  },

  10: {
    intro: {
      headline: 'Drei Wochen Stille',
      body: [
        'Daniel trauert und fastet drei Wochen lang. Nichts geschieht. Dann erscheint ihm jemand am Fluss Hiddekkel und sagt etwas Überraschendes: Dein Gebet ist vom ersten Tag an gehört worden.',
        'Dieses Kapitel zieht für einen Moment den Vorhang beiseite und zeigt, was in dieser Stille geschah.',
      ],
      watchFor: [
        'Wann das Gebet erhört wurde und wann die Antwort ankam',
        'Was körperlich mit Daniel geschieht, als er diese Gestalt sieht',
        'Wie oft er angerührt und gestärkt wird',
      ],
    },
    word: { readingCue: 'Dieses Kapitel ist die Einleitung zur langen Vision in Kapitel 11 und 12.' },
    depth: {
      body: [
        'Der „Fürst des Königreiches im Perserland“, der einundzwanzig Tage widersteht, zeigt: Hinter der Politik der Völker wird ein Kampf geführt, den Daniel beim Beten nicht sehen konnte.',
        'Dreimal wird Daniel angerührt: um aufzustehen, um reden zu können, um Kraft zu bekommen. Der Bote gibt ihm zuerst, was er braucht, um die Botschaft zu tragen.',
      ],
      terms: [
        { term: 'Hiddekkel', meaning: 'Der Tigris, einer der Flüsse aus 1. Mose 2.' },
        { term: 'Michael', meaning: 'Genannt als „der vornehmsten Fürsten einer“ und in Kapitel 12 als der Fürst, der für Daniels Volk eintritt.' },
      ],
    },
    reflection: {
      question: 'Was tust du, wenn du auf eine Antwort von Gott wartest?',
      practices: [
        'Bete diese Woche drei Tage nacheinander für etwas, wofür du keine Antwort siehst.',
        'Schreib auf, was nach diesem Kapitel geschah, während Daniel nichts davon merkte.',
        'Wähle jemanden, für den du diese Woche betest, ohne es ihm oder ihr zu sagen.',
      ],
      prompts: [
        'Wann wurde Daniels Gebet schon gehört, nach Vers 12?',
        'Was tut der Engel, als Daniel keine Kraft mehr hat?',
      ],
    },
    quiz: quizFor(10),
  },

  11: {
    intro: {
      headline: 'Könige, die kommen und gehen',
      body: [
        'Das längste und detaillierteste prophetische Kapitel des Buches. König um König, Feldzug um Feldzug, Heirat um Verrat.',
        'Lass dich von der Dichte nicht entmutigen. Die Botschaft steckt nicht in jedem Detail, sondern darin, dass es das Detail gibt.',
      ],
      watchFor: [
        'Wie oft ein König tut, „was er will“ - und wie kurz das dauert',
        'Was Vers 32 über die sagt, die ihren Gott kennen',
        'Wo der Text von der Geschichte zum Ende übergeht',
      ],
    },
    word: { readingCue: 'Lies dieses Kapitel in einem Zug; die Wiederholung gehört zur Botschaft.' },
    depth: {
      body: [
        'Die Könige des Nordens und des Südens sind die Seleukiden und die Ptolemäer, die Nachfolgereiche Alexanders, mit Israel eingeklemmt dazwischen. Die Beschreibung ist so genau, dass schon in der Antike Kritiker meinten, sie müsse nachträglich geschrieben sein.',
        'Vers 32 ist der Vers zum Festhalten: „Aber die vom Volk, so ihren Gott kennen, werden sich ermannen und es ausrichten.“ Mitten in der Aufzählung der Mächte steht ein Satz über gewöhnliche Glaubende.',
      ],
      terms: [
        { term: 'König des Nordens / des Südens', meaning: 'Die seleukidischen Herrscher in Syrien und die ptolemäischen in Ägypten.' },
        { term: 'Das werte Land', meaning: 'Israel, das geografisch genau zwischen beiden Machtblöcken lag.' },
      ],
    },
    reflection: {
      question: 'Wo brauchst du diese Woche Kraft von Gott?',
      practices: [
        'Lies das Kapitel mit einer Zeittafel daneben und schreib drei Namen auf, die du wiederfindest.',
        'Schreib auf, was es für dich bedeutet, dass Gott die Geschichte so genau kennt.',
        'Nenne eine Situation, in der dir der Überblick fehlt, und halte sie neben das, was hier über das Kennen Gottes steht.',
      ],
      prompts: [
        'Wie lange bleiben die Könige in diesem Kapitel an der Macht?',
        'Was sagt Vers 32 über Menschen, die ihren Gott kennen?',
      ],
    },
    quiz: quizFor(11),
  },

  12: {
    intro: {
      headline: 'Die schlafen, werden aufwachen',
      body: [
        'Der Schluss des Buches. Michael macht sich auf, es kommt eine trübselige Zeit, wie es sie nie gab, und dann folgt das deutlichste Wort über die Auferstehung im ganzen Alten Testament.',
        'Daniel fragt, was das Ende sein wird. Die Antwort, die er bekommt, ist nicht die Erklärung, die er sucht.',
      ],
      watchFor: [
        'Was mit denen geschieht, die „unter der Erde schlafen liegen“',
        'Was Daniel mit dem Buch tun soll',
        'Den allerletzten Satz, der ihm persönlich gesagt wird',
      ],
    },
    word: { readingCue: 'Lies Vers 13 als Antwort auf alles, was Daniel in diesem Buch erlebt hat.' },
    depth: {
      body: [
        'Vers 2 spricht ohne Umschweife von der Auferstehung zum Leben und zum Gericht. Im Alten Testament steht diese Hoffnung selten so unverhüllt da; hier ist sie der Schluss des ganzen Buches.',
        'Daniel bekommt seine Erklärung nicht. Stattdessen bekommt er einen Auftrag und eine Verheißung: Geh hin bis zum Ende, ruhe und steh auf zu deinem Erbteil am Ende der Tage. Das Buch endet mit einer persönlichen Zusage, nicht mit einem Schema.',
      ],
      terms: [
        { term: 'Versiegle die Schrift', meaning: 'Bewahren und behüten bis zur letzten Zeit - nicht verstecken, sondern sicherstellen.' },
        { term: 'Dein Erbteil am Ende der Tage', meaning: 'Wörtlich sein Los, sein Anteil; dasselbe Wort, das für den Landbesitz im verheißenen Land gebraucht wird.' },
      ],
    },
    reflection: {
      question: 'Was nimmst du aus dem Buch Daniel mit?',
      practices: [
        'Schreib mit eigenen Worten auf, was denen verheißen wird, die aufwachen.',
        'Nenne jemanden, der für dich das gewesen ist, was Vers 3 beschreibt, und lass es die Person wissen.',
        'Stelle das Ende von Daniel neben das Ende der Offenbarung und schreib auf, was übereinstimmt.',
      ],
      memoryVerse: 'Daniel 12,3',
      prompts: [
        'Welche Geschichte aus Daniel bleibt dir am meisten im Gedächtnis?',
        'Welche Verheißung bekommt Daniel im letzten Vers?',
        'Welche Gewohnheit Daniels möchtest du übernehmen?',
      ],
      noteTags: ['daniel', 'studie'],
    },
    quiz: quizFor(12),
  },
};
