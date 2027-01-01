import type { Guide } from "../../content/guides/types";

/**
 * /bijbelstudie/beginnen auf Deutsch - der Leseweg für Einsteiger.
 * Verse und Zitate folgen der Lutherbibel 1912. Die Methode steht auf der
 * Hauptseite und bei den Methoden; hier nicht wiederholen.
 */
export const GUIDE_START: Guide = {
  slug: "beginnen",
  path: "/bijbelstudie/beginnen",
  metadataKey: "guideStart",
  h1: "Bibelstudium für Einsteiger: so fängst du an",
  intro:
    "Noch nie die Bibel studiert? Hier ist ein Weg, keine Theorie: wie die Bibel aufgebaut ist, welches Buch zu deiner Frage passt, und ein Plan für dreißig Tage mit einem Kapitel und einer Frage pro Tag.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  readingMinutes: 18,
  sections: [
    {
      id: "zo-zit-de-bijbel-in-elkaar",
      heading: "Zuerst: wie die Bibel aufgebaut ist",
      body: [
        "Die Bibel ist nicht ein Buch, sondern eine Bibliothek: 66 Bücher, geschrieben in einem Zeitraum von mehr als tausend Jahren, auf Hebräisch, Aramäisch und Griechisch. Evangelische Bibeln zählen 39 Bücher im Alten Testament und 27 im Neuen; katholische Ausgaben haben im Alten Testament einige Bücher mehr.",
        "Wer weiß, in welcher Abteilung dieser Bibliothek er steht, liest anders. Ein Gesetz liest man nicht wie ein Gedicht und einen Brief nicht wie eine Erzählung. In evangelischen Bibeln stehen die Bücher in diesen sechs Abteilungen und in dieser Reihenfolge.",
        "Kapitel und Verse gehörten nicht zum ursprünglichen Text. Die Kapiteleinteilung entstand im 13. Jahrhundert, die Verszählung des Neuen Testaments 1551. Darum fällt eine Kapitelgrenze manchmal mitten in einen Gedanken: Lies im Zweifel die letzten Verse des vorigen Kapitels mit.",
      ],
      list: [
        {
          title: "Das Gesetz: 1. Mose bis 5. Mose",
          text: "Die fünf Bücher Mose. Der Anfang der Welt, die Erzväter, der Auszug aus Ägypten und die Gebote für Israel.",
        },
        {
          title: "Die Geschichte: Josua bis Ester",
          text: "Israel im verheißenen Land: die Richter, die Könige, das Exil in Babel und die Rückkehr.",
        },
        {
          title: "Poesie und Weisheit: Hiob bis Hoheslied",
          text: "Gebete, Lieder und Lebensweisheit. Hier stehen die Psalmen und die Sprüche.",
        },
        {
          title: "Die Propheten: Jesaja bis Maleachi",
          text: "Botschaften an Israel und die Völker, oft in bildhafter Sprache und in Gedichtform.",
        },
        {
          title: "Evangelien und Apostelgeschichte: Matthäus bis Apostelgeschichte",
          text: "Das Leben Jesu, viermal mit eigenem Blickwinkel erzählt, und die Entstehung der ersten Gemeinden.",
        },
        {
          title: "Briefe und Offenbarung: Römer bis Offenbarung",
          text: "Einundzwanzig Briefe an Gemeinden und einzelne Menschen und zum Schluss das prophetische Buch der Offenbarung.",
        },
      ],
      callout:
        "Eine Angabe wie Markus 4,35-41 heißt: Buch Markus, Kapitel 4, Vers 35 bis 41. So sind alle Stellen in diesem Leitfaden geschrieben.",
    },
    {
      id: "waar-beginnen",
      heading: "Wo anfangen? Wähle nach deiner Frage",
      body: [
        "Nicht auf Seite eins. Wer mit 1. Mose beginnt und durchliest, landet nach ein paar Wochen im 3. Buch Mose: Opfergesetze und Reinheitsvorschriften, die viel Hintergrund verlangen. Dort steigen die meisten aus, und das sagt nichts über ihr Durchhaltevermögen.",
        "Wähle darum einen Einstieg, der zu dem passt, was du wissen willst. Der Dreißig-Tage-Plan weiter unten beginnt mit Markus, aber wenn eine andere Frage besser zu dir passt, kannst du auch dort anfangen.",
      ],
      list: [
        {
          title: "Wer ist Jesus eigentlich?",
          text: "Markus. Sechzehn Kapitel, knapp und in hohem Tempo erzählt. Mit diesem Buch beginnt auch der Plan unten.",
        },
        {
          title: "Wie beginnt die Geschichte?",
          text: "1. Mose 1 bis 12: Schöpfung, Sündenfall, Flut, Turmbau zu Babel und die Berufung Abrahams. Der Rest der Bibel greift immer wieder auf diese Kapitel zurück.",
        },
        {
          title: "Ich suche Worte für Gebet, Zweifel oder Trauer",
          text: "Die Psalmen. Beginne mit Psalm 23, 42 und 139 und lies jedes Mal einen. Ein Psalm ist ein Gedicht: langsam lesen, am besten laut.",
        },
        {
          title: "Wie glaubt man im Alltag?",
          text: "Jakobus, fünf kurze Kapitel, oder die Sprüche: 31 Kapitel, eines für jeden Tag des Monats.",
        },
        {
          title: "Wie hat die Kirche angefangen?",
          text: "Die Apostelgeschichte, die Fortsetzung des Lukasevangeliums. Achtundzwanzig Kapitel über die ersten Gemeinden und die Reisen des Paulus.",
        },
        {
          title: "Ich habe nur wenig Zeit",
          text: "Rut oder Jona, jeweils vier Kapitel. An einem Abend gelesen, und doch Stoff für Wochen.",
        },
      ],
      callout:
        "Heb dir 3. Mose, Hesekiel, Daniel und die Offenbarung für später auf. Sie sind nicht weniger wert, setzen aber viel vom Rest der Bibel voraus. Nach ein paar Monaten lesen sie sich ganz anders.",
    },
    {
      id: "een-dag",
      heading: "So sieht ein Tag aus: eine Viertelstunde",
      body: [
        "Der Plan verlangt keine Stunde am Tag. Ein Kapitel, eine Frage, zwei Sätze. Wenn du möchtest, beginne mit einem kurzen Gebet um Aufmerksamkeit; sonst brauchst du nur eine Bibel und ein Heft.",
        "Das ist bewusst leichter als ein vollständiges Bibelstudium. Im ersten Monat geht es um die Gewohnheit und darum, beobachten zu lernen. Ein Kapitel richtig zu vertiefen, mit Vergleichen und Kommentaren, kommt danach: Dafür steht im Leitfaden zum Bibelstudium ein ausführlicherer Weg.",
      ],
      steps: [
        {
          title: "Lies das Kapitel einmal durch (5 Minuten)",
          text: "Ohne anzuhalten, wie eine Erzählung. Was du nicht verstehst, überspringst du vorerst.",
        },
        {
          title: "Beantworte die Frage des Tages (5 Minuten)",
          text: "Blättere im Kapitel zurück. Die Fragen sind so gewählt, dass die Antwort im Text selbst steht, nicht in einem Kommentar.",
        },
        {
          title: "Schreib zwei Sätze auf (5 Minuten)",
          text: "Ein Satz: Was geschieht oder was wird gesagt? Ein Satz: Welche Frage bleibt? Diese offenen Fragen sind in einem Monat dein bestes Material.",
        },
      ],
    },
    {
      id: "dertig-dagen",
      heading: "Der Plan: dreißig Tage, Tag für Tag",
      body: [
        "Vier Wochen mit je einem Tag zum Nachholen. Du liest zuerst das Markusevangelium, wechselst in der dritten Woche zu den Psalmen und endest mit dem Brief an die Philipper: Erzählung, Poesie und Brief, die drei Textarten, die dir in der Bibel am häufigsten begegnen.",
        "Wenn du einen Tag verpasst, mach dort weiter, wo du warst, und nutze den Nachholtag. Wieder bei Tag 1 anzufangen ist der schnellste Weg aufzuhören.",
      ],
      steps: [
        { title: "Tag 1 - Markus 1", text: "Was sagt der erste Vers über Jesus, und was zeigt der Rest des Kapitels von ihm?" },
        { title: "Tag 2 - Markus 2", text: "Woran nehmen Menschen in diesem Kapitel Anstoß, und wie antwortet Jesus jedes Mal?" },
        { title: "Tag 3 - Markus 3", text: "Wer gehört zu Jesus und wer nicht? Achte darauf, was seine Familie in Vers 21 und in Vers 31-35 tut." },
        { title: "Tag 4 - Markus 4", text: "Welche Frage stellen die Jünger am Ende (Vers 41), und warum fürchten sie sich noch, als der Sturm schon vorbei ist?" },
        { title: "Tag 5 - Markus 5", text: "Drei Menschen in Not. Was haben sie gemeinsam, und warum wird die Geschichte von Jairus in der Mitte unterbrochen?" },
        { title: "Tag 6 - Markus 6", text: "Der Bericht vom Tod Johannes des Täufers steht zwischen der Aussendung und der Rückkehr der zwölf Jünger. Warum könnte Markus ihn dorthin gesetzt haben?" },
        { title: "Tag 7 - Nachholtag", text: "Hole einen verpassten Tag nach oder lies deine Notizen dieser Woche. Welche Frage kam mehr als einmal auf?" },
        { title: "Tag 8 - Markus 7", text: "Was macht nach Jesus einen Menschen unrein und was gerade nicht (Vers 14-23)?" },
        { title: "Tag 9 - Markus 8", text: "Petrus sagt, wer Jesus ist (Vers 29). Warum geht es gleich danach zwischen ihnen schief (Vers 31-33)?" },
        { title: "Tag 10 - Markus 9", text: "Jesus spricht wieder von seinem Leiden (Vers 31). Worüber reden die Jünger unterwegs (Vers 33-34)?" },
        { title: "Tag 11 - Markus 10", text: "Lege die Bitte von Jakobus und Johannes (Vers 35-37) neben das, was Jesus in Vers 45 über sich sagt." },
        { title: "Tag 12 - Markus 11", text: "Die Geschichte vom Feigenbaum ist zweigeteilt, mit dem Tempel dazwischen. Was sagt das eine über das andere?" },
        { title: "Tag 13 - Markus 12", text: "Welche Fragen bekommt Jesus in diesem Kapitel, von wem und mit welcher Absicht?" },
        { title: "Tag 14 - Nachholtag", text: "Hole einen verpassten Tag nach oder suche die drei Stellen, an denen Jesus sein Leiden ankündigt: Markus 8,31; 9,31 und 10,33-34. Was tun die Jünger jedes Mal direkt danach?" },
        { title: "Tag 15 - Markus 13", text: "Das schwerste Kapitel bei Markus. Schreib auf, was du nicht verstehst, und achte darauf, welche Aufforderung am Ende immer wiederkommt." },
        { title: "Tag 16 - Markus 14", text: "Lege das Versprechen des Petrus (Vers 29-31) neben das, was er am Ende des Kapitels tut (Vers 66-72)." },
        { title: "Tag 17 - Markus 15", text: "Wer sagt in diesem Kapitel, wer Jesus ist? Lies Vers 39 und blättere dann zum ersten Vers des Evangeliums zurück." },
        { title: "Tag 18 - Markus 16", text: "Wie reagieren die Frauen auf das, was sie am Grab hören (Vers 8)? Manche Ausgaben vermerken zu Vers 9-20, dass die ältesten Handschriften mit Vers 8 enden." },
        { title: "Tag 19 - Psalm 1", text: "Welche zwei Wege beschreibt dieser Psalm, und mit welchen Bildern?" },
        { title: "Tag 20 - Psalm 23", text: "Auf halbem Weg wechselt das Bild: vom Hirten zum Gastgeber. Bei welchem Vers geschieht das?" },
        { title: "Tag 21 - Nachholtag", text: "Hole einen verpassten Tag nach oder blicke zurück: Poesie liest sich anders als Erzählung. Was hast du bei den Psalmen anders gemacht als bei Markus?" },
        { title: "Tag 22 - Psalm 51", text: "Lies zuerst die Überschrift des Psalms und dann 2. Samuel 12,1-13. Worum bittet David Gott in diesem Psalm alles?" },
        { title: "Tag 23 - Psalm 139", text: "Wo geht das Staunen des Beters am Ende in eine Bitte über (Vers 23-24)?" },
        { title: "Tag 24 - Philipper 1", text: "Paulus ist gefangen (Vers 13). Worüber freut er sich trotzdem?" },
        { title: "Tag 25 - Philipper 2", text: "Welche Vorbilder stellt Paulus seinen Lesern vor Augen? Achte neben Christus (Vers 5-11) auch auf Timotheus und Epaphroditus." },
        { title: "Tag 26 - Philipper 3", text: "Was stand für Paulus früher auf der Seite des Gewinns (Vers 4-6), und warum schreibt er es jetzt als Verlust ab (Vers 7-8)?" },
        { title: "Tag 27 - Philipper 4", text: "Paulus sagt, er habe gelernt, sich genügen zu lassen (Vers 11-13). Wo hat er das gelernt?" },
        { title: "Tag 28 - Nachholtag", text: "Der letzte Nachholtag. Mach fertig, was noch offen ist, damit du die letzten zwei Tage mit vollem Heft beginnst." },
        { title: "Tag 29 - Lies deine Notizen", text: "Alles aus den letzten vier Wochen. Unterstreiche die drei Fragen, die noch offen sind." },
        { title: "Tag 30 - Wähle dein nächstes Buch", text: "Wähle nach einer dieser drei Fragen. Nach Markus liegt die Apostelgeschichte nahe, oder ein Einstieg aus der Liste oben." },
      ],
    },
    {
      id: "eerste-vragen",
      heading: "Fragen, die in den ersten Wochen auftauchen",
      body: [
        "Beim Lesen von Markus und den Psalmen stoßen fast alle Einsteiger auf dieselben Fragen. Hier kurze Antworten, damit sie dich nicht einen ganzen Abend aufhalten.",
      ],
      list: [
        {
          title: "Warum steht HERR manchmal in Großbuchstaben?",
          text: "So gibt die Lutherbibel den hebräischen Eigennamen Gottes wieder, der im Alten Testament mehrere tausend Mal vorkommt. Steht dort „Herr“ in normaler Schrift, ist meist ein anderes Wort gemeint, das eben „Herr“ bedeutet.",
        },
        {
          title: "Wer sind die Pharisäer und Schriftgelehrten?",
          text: "Die Pharisäer waren eine Bewegung frommer Juden, die das Gesetz bis ins Einzelne halten wollten; die Schriftgelehrten waren Kenner und Ausleger dieses Gesetzes. Bei Markus sind sie oft die Gegenspieler Jesu, aber nicht alle: In Markus 12,28-34 sagt Jesus zu einem Schriftgelehrten, er sei nicht ferne vom Reich Gottes.",
        },
        {
          title: "Warum soll so oft niemand etwas weitersagen?",
          text: "Bei Markus fällt das sofort auf, etwa in 1,44 und 8,30. Ausleger sprechen vom „Messiasgeheimnis“. Eine verbreitete Erklärung: Jesus will nicht als Wundertäter oder politischer Befreier bekannt werden, bevor klar ist, was für ein Messias er ist. Halte es als Frage fest: Ab Kapitel 8 wird es deutlicher.",
        },
        {
          title: "Was bedeutet „des Menschen Sohn“?",
          text: "So nennt Jesus sich selbst am häufigsten. Der Ausdruck geht auf Daniel 7,13-14 zurück, wo einer „wie eines Menschen Sohn“ mit den Wolken des Himmels kommt und von Gott Herrschaft empfängt. Zugleich klingt schlicht „Mensch“ mit. In Markus 8,31 und 10,45 siehst du beide Seiten.",
        },
        {
          title: "Warum passen Psalmverse nicht zu englischen Bibeln?",
          text: "In deutschen Bibeln wird die Überschrift eines Psalms oft als Vers mitgezählt, manchmal als zwei. Englische Übersetzungen beginnen bei der ersten Zeile des Liedes zu zählen, deshalb weichen die Nummern um ein oder zwei Verse ab. Suchst du einen Psalmvers, nimm die Zählung deiner eigenen Übersetzung.",
        },
        {
          title: "Was mache ich mit einem Text, der mich erschreckt?",
          text: "Schreib ihn auf und lies weiter. Viele Einsteiger bleiben an einer harten Geschichte oder einem scharfen Wort hängen, oder an etwas, das sie nicht glauben können. Das ist kein Grund aufzuhören, sondern eine gute Frage für später: für einen Kommentar, einen Hauskreis oder jemanden, der schon länger liest.",
        },
      ],
    },
    {
      id: "valkuilen-eerste-maand",
      heading: "Stolperfallen im ersten Monat",
      body: [
        "Die Fehler von Einsteigern liegen selten in der Auslegung. Sie liegen in der Herangehensweise: zu viel, zu schnell, zu teuer. Sechs, die du vermeiden kannst, sobald du sie kennst.",
      ],
      list: [
        {
          title: "Mit einem Jahresplan beginnen",
          text: "Wer die Bibel in einem Jahr lesen will, braucht drei bis vier Kapitel am Tag und ist etwa im Februar beim 3. Buch Mose. Für den ersten Monat reicht ein Kapitel pro Tag.",
        },
        {
          title: "Nach einem verpassten Tag neu anfangen",
          text: "Wer nach einer verpassten Woche wieder bei Tag 1 beginnt, liest Markus 1 fünfmal und Markus 16 nie. Mach dort weiter, wo du warst.",
        },
        {
          title: "Jedes unbekannte Wort sofort nachschlagen",
          text: "So kommst du nie ans Ende eines Kapitels. Unterstreiche das Wort und schlag danach höchstens eines nach.",
        },
        {
          title: "Nur die bekannten Verse lesen",
          text: "Bekannte Worte geben Halt, aber keinen Überblick. Ein ganzes Buch am Stück zeigt, wo diese Verse hingehören und was um sie herum steht.",
        },
        {
          title: "Erst alles anschaffen wollen",
          text: "Eine Studienbibel, drei Kommentare und eine neue App, noch bevor du ein Kapitel gelesen hast. Beginne mit Bibel und Heft und such ein Hilfsmittel erst, wenn du eine Frage hast, die eines verlangt.",
        },
        {
          title: "Dich mit anderen messen",
          text: "Im Hauskreis oder in der Gemeinde wirkt es, als wüssten alle schon alles. Auch sie haben einmal beim ersten Kapitel angefangen, und die meisten haben Fragen, die sie nicht laut stellen.",
        },
      ],
    },
    {
      id: "na-dertig-dagen",
      heading: "Nach den dreißig Tagen",
      body: [
        "Nach einem Monat hast du eine Gewohnheit, ein Heft voller Fragen und einen ersten Eindruck von drei Arten biblischer Texte. Jetzt entscheidest du: weiterlesen oder tiefer gehen.",
      ],
      list: [
        {
          title: "Weiterlesen",
          text: "Die Apostelgeschichte erzählt, wie es nach den Evangelien weiterging. Oder lies Lukas, ein ausführlicheres Evangelium, solange Markus noch frisch ist: Du siehst sofort, was Lukas hinzufügt.",
        },
        {
          title: "Eine Methode wählen",
          text: "Willst du einen Abschnitt gründlich studieren, wähle die Methode, die zu deiner Frage passt: induktiv, thematisch, an einer Person oder als Wortstudium. Die Seite über Methoden erklärt jede mit Beispiel.",
        },
        {
          title: "Eine geführte Studie beginnen",
          text: "In BibleLeap kannst du jedes Kapitel in sechs Schritten studieren: Einleitung, biblischer Hintergrund, Lesen, Vertiefung, Quiz und Anwendung. Das ist kostenlos, und dein Fortschritt wird gespeichert.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Welches Buch der Bibel lese ich als Einsteiger zuerst?",
      a: "Markus: sechzehn kurze Kapitel, von der Taufe Jesu bis zu seiner Auferstehung, in gut zwei Wochen gelesen. Suchst du etwas anderes, wähle nach deiner Frage: 1. Mose 1 bis 12 für den Anfang der Geschichte, die Psalmen für Gebet und Zweifel, Jakobus für den Alltag oder Rut und Jona, wenn du wenig Zeit hast.",
    },
    {
      q: "Wie viel Zeit braucht der Dreißig-Tage-Plan pro Tag?",
      a: "Etwa eine Viertelstunde: ein Kapitel lesen, die Frage des Tages beantworten und zwei Sätze aufschreiben. Jeder siebte Tag ist zum Nachholen da, ein voller Tag muss den Plan also nicht sprengen.",
    },
    {
      q: "Was mache ich, wenn ich einen Tag verpasse?",
      a: "Mach dort weiter, wo du warst, und nutze den Nachholtag am Ende der Woche. Fang nicht wieder bei Tag 1 an: Wer immer neu beginnt, kommt nie über das erste Kapitel hinaus.",
    },
    {
      q: "Welche Übersetzung nehme ich für den Plan?",
      a: "Jede Übersetzung funktioniert; die Versangaben folgen der Zählung der Lutherbibel. Fällt dir die Sprache von 1912 schwer, nimm eine neuere gedruckte Lutherbibel oder eine andere Übersetzung und vergleiche ab und zu. Wo sie sich unterscheiden, steckt oft eine gute Frage.",
    },
    {
      q: "Kann ich den Plan mit jemandem zusammen machen?",
      a: "Ja, und es hilft beim Durchhalten. Lest am selben Tag dasselbe Kapitel und schickt euch eure zwei Sätze. Einmal pro Woche die offenen Fragen besprechen reicht.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Bibelstudium: der Leitfaden",
      description: "Was Bibelstudium ist und wie du ein Kapitel wirklich vertiefst.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Methoden des Bibelstudiums",
      description: "Sechs Methoden für die Zeit nach dem ersten Monat, jede mit Beispiel.",
    },
    {
      href: "/bijbelboeken/markus",
      label: "Das Buch Markus",
      description: "Hintergrund und roter Faden des Buches, mit dem der Plan beginnt.",
    },
    {
      href: "/bijbelboeken/psalmen",
      label: "Das Buch der Psalmen",
      description: "Hintergrund zu den Psalmen aus Woche drei und vier.",
    },
    {
      href: "/bijbelboeken/filippenzen",
      label: "Der Brief an die Philipper",
      description: "Hintergrund zum Brief, mit dem der Plan endet.",
    },
    {
      href: "/studies",
      label: "Geführte Studien",
      description: "Jedes Kapitel Schritt für Schritt studieren, kostenlos.",
    },
  ],
};
