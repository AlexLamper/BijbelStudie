import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/methoden auf Deutsch - Methoden des Bibelstudiums. */
export const GUIDE_METHODS: Guide = {
  slug: "methoden",
  path: "/bijbelstudie/methoden",
  metadataKey: "guideMethods",
  h1: "Bibelstudium: 6 bewährte Methoden",
  intro:
    "Sechs Wege, einen Abschnitt der Bibel zu studieren - jeweils mit der Antwort, wann du die Methode nutzt, wie du vorgehst und mit welchem Beispiel du heute anfangen kannst.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  readingMinutes: 14,
  sections: [
    {
      id: "welke-methode",
      heading: "Welche Methode passt zu deiner Frage?",
      body: [
        "Eine Methode ist kein Ritual, sondern ein Werkzeug. Du wählst sie nach deiner Frage, so wie du für einen Nagel keinen Schraubendreher nimmst. Die folgenden sechs decken fast alles ab, was dir beim Bibelstudium begegnet.",
        "In der Praxis verbinden die meisten zwei davon: ein Buchstudium als festes Rückgrat und dazu ein Wort- oder Themenstudium, sobald irgendwo eine Frage auftaucht.",
      ],
      list: [
        { title: "Ich verstehe diesen Abschnitt nicht", text: "Induktives Studium oder Versanalyse." },
        { title: "Was sagt die Bibel über X?", text: "Themenstudium." },
        { title: "Wer war dieser Mensch eigentlich?", text: "Personenstudium." },
        { title: "Worum geht es in diesem Buch als Ganzem?", text: "Buchstudium." },
        { title: "Was bedeutet dieses Wort genau?", text: "Wortstudium." },
      ],
    },
    {
      id: "inductief",
      heading: "1. Induktives Bibelstudium",
      body: [
        "Die induktive Methode ist die bekannteste und die sicherste. Sie zwingt dich zu drei Schritten in fester Reihenfolge: beobachten, auslegen, anwenden. Du holst deine Schlüsse aus dem Text heraus (induktiv), statt sie hineinzulegen (deduktiv).",
        "Beim Beobachten gehen die meisten zu schnell voran. Du notierst, was wörtlich dasteht: wer, was, wo, wann, Wiederholungen, Gegensätze, Wörter wie „darum“ und „denn“ und alles, was dir auffällt, auch wenn du nicht weißt, warum. Erst wenn du nichts Neues mehr siehst, legst du aus.",
        "Auslegen heißt: Was bedeutete das für die, die es als Erste hörten? Dazu gehören Zusammenhang, Hintergrund und Kommentare. Die Anwendung kommt wirklich zuletzt und folgt aus der Auslegung, statt an ihr vorbeizugehen.",
      ],
      steps: [
        { title: "Lies dreimal", text: "Erst für den Verlauf, dann mit Stift, dann laut. Beim lauten Lesen hörst du, was du auf dem Papier überliest." },
        { title: "Markiere mit System", text: "Nutze feste Zeichen: Wiederholte Wörter einkreisen, Gegensätze unterstreichen, Zeitangaben an den Rand." },
        { title: "Schreib fünf Fragen auf", text: "Am besten Fragen, die du noch nicht beantworten kannst." },
        { title: "Schau auf den Zusammenhang", text: "Was geht voraus, was folgt, und wo steht der Abschnitt im ganzen Buch?" },
        { title: "Formuliere den Kern", text: "Ein Satz. Wenn es zwei werden, bist du noch nicht so weit." },
        { title: "Eine Anwendung", text: "So konkret, dass du in einer Woche prüfen kannst, ob sie geschehen ist." },
      ],
      callout:
        "Zum Üben: Philipper 2,1-11. Achte beim Beobachten auf jedes Wort, das eine Folge anzeigt, und auf die Bewegung nach unten und wieder nach oben im Christuslied.",
    },
    {
      id: "verzenanalyse",
      heading: "2. Versanalyse",
      body: [
        "Die Versanalyse geht eine Schicht tiefer: Du nimmst einen Vers oder einen kurzen Abschnitt und untersuchst ihn Wort für Wort. Das lohnt sich bei dichten Texten - den Briefen von Paulus, dem Anfang des Johannesevangeliums, den Seligpreisungen -, wo in einem Satz drei Gedanken übereinanderliegen.",
        "Im Kern zerlegst du den Satz. Was ist der Hauptsatz? Welche Nebensätze hängen daran, und was leisten sie: Grund, Ziel, Folge, Bedingung, Zeit? Wer den Satzbau von Römer 8,1 aufzeichnet, sieht sofort, wo das Gewicht liegt.",
      ],
      steps: [
        { title: "Schreib den Vers ab", text: "Mit der Hand. Das zwingt zum langsamen Lesen, und du bemerkst Wörter, die du vorher übersprungen hast." },
        { title: "Zerlege ihn in Satzteile", text: "Jeder Nebensatz bekommt eine eigene Zeile, eingerückt unter dem Satz, zu dem er gehört." },
        { title: "Benenne die Bindewörter", text: "„Denn“, „damit“, „sodass“, „obwohl“, „weil“ - jedes davon lenkt die Bedeutung dessen, was folgt." },
        { title: "Kläre die Schlüsselwörter", text: "Was bedeutet das Wort hier, wenn du siehst, wie derselbe Verfasser es sonst gebraucht?" },
        { title: "Umschreibe den Vers", text: "Sag ihn mit eigenen Worten, länger als das Original. Wo du hängen bleibst, hast du noch etwas nicht verstanden." },
      ],
      callout:
        "Beispiel: Epheser 2,8-10. Nimm die Wendungen mit „nicht“ auseinander und achte darauf, wo Vers 10 den Gedanken in eine Richtung lenkt, die du nicht erwartest.",
    },
    {
      id: "thematisch",
      heading: "3. Themenstudium",
      body: [
        "Beim Themenstudium verfolgst du ein Thema durch die Schrift: Gebet, Vergebung, Recht, Geld, Leid, Gastfreundschaft. So bekommst du am schnellsten ein breites Bild - es ist aber auch die riskanteste Methode. Wer sucht, findet immer etwas, und unpassende Stellen überspringt man gern.",
        "Die Sicherung ist einfach: Sammle erst alle wichtigen Stellen, bevor du Schlüsse ziehst, und notiere ausdrücklich, was deiner Vermutung widerspricht. Gerade das ist am spannendsten.",
        "Achte auch auf die Entwicklung. Ein Thema kann im Alten Testament anders liegen als im Neuen. Meist ist das kein Widerspruch, sondern eine Linie, die auf etwas zuläuft.",
      ],
      steps: [
        { title: "Grenze das Thema ein", text: "„Gebet“ ist zu groß. „Was lehrt das Neue Testament über beharrliches Beten“ lässt sich bearbeiten." },
        { title: "Sammle die Stellen", text: "Suche nach mehreren Wörtern, nicht nur nach dem naheliegenden. Beim Gebet auch: rufen, flehen, anrufen, bitten." },
        { title: "Ordne", text: "Stelle zusammen, was dasselbe sagt, und lege die Ausnahmen extra." },
        { title: "Lies jede Stelle im Zusammenhang", text: "Nicht den Vers allein, sondern den Absatz drumherum. Hier fällt die Hälfte der vermeintlichen Beweisstellen weg." },
        { title: "Schreib Ergebnis und Spannung auf", text: "Was ist klar, und was bleibt als Frage stehen?" },
      ],
      callout:
        "Beispiel: das Thema „Fremdling“ von 3. Mose 19,34 über Rut und Jona bis Epheser 2. Achte darauf, was jeder Schritt hinzufügt.",
    },
    {
      id: "biografisch",
      heading: "4. Personenstudium",
      body: [
        "Beim Personenstudium folgst du einem Menschen: Abraham, Josef, Rut, David, Petrus, Paulus. Es ist die zugänglichste Methode, weil man Erzählungen leichter behält als Gedankengänge und eine Zeitlinie gleich mitgeliefert wird.",
        "Die Gefahr ist das Moralisieren: die Geschichte auf „sei wie Daniel“ oder „sei nicht wie Saul“ zu verkürzen. Die meisten Menschen der Bibel sind dafür zu vielschichtig. David ist der Mann nach dem Herzen Gottes und zugleich der Mann, der Uria töten ließ, und die Erzählung trennt beides nicht säuberlich.",
        "Stärker als „Was kann ich von ihm lernen?“ ist die Frage: Was tut Gott in diesem Leben, und wo läuft es schief? Dann bleibt die Person ein Mensch, und die Geschichte wird nicht flach.",
      ],
      steps: [
        { title: "Sammle alle Stellen", text: "Auch die Rückblicke an anderen Orten - Hebräer 11 und die Briefe sagen oft etwas dazu." },
        { title: "Zeichne eine Zeitlinie", text: "Ereignisse der Reihe nach, mit Alter und Ort, soweit bekannt." },
        { title: "Achte auf Wendepunkte", text: "Wo ändert dieses Leben die Richtung, und was geht dem voraus?" },
        { title: "Notiere Beziehungen", text: "Wer prägt diesen Menschen, und wen prägt er?" },
        { title: "Frage, was Gott tut", text: "Nicht nur, was die Person tut. Oft ist das die eigentliche Handlung." },
      ],
      callout:
        "Beispiel: Petrus, von Lukas 5 über Matthäus 16 und die Verleugnung bis Johannes 21 und Apostelgeschichte 10. Fünf Momente, eine Linie.",
    },
    {
      id: "boekstudie",
      heading: "5. Buchstudium",
      body: [
        "Das Buchstudium ist die gründlichste Methode und braucht am meisten Zeit. Du nimmst ein Buch der Bibel und arbeitest es von vorn bis hinten durch, mit Blick auf Aufbau, Ziel und den Platz jedes Abschnitts im Ganzen.",
        "Lies das Buch zuerst am Stück, egal wie lang es ist. Ohne diesen Überblick weißt du in Kapitel 4 nicht, wo du bist. Bei kurzen Büchern - Philipper, Rut, Jona, Maleachi - geht das schnell; für Jesaja brauchst du einen Nachmittag.",
        "Suche danach den Aufbau. Wo sind die Scharniere? Fast jedes Buch hat eines oder zwei, und wer sie findet, versteht die Anlage. Markus dreht sich um Kapitel 8, der Epheserbrief um 4,1, der Römerbrief um den Übergang zu Kapitel 12.",
      ],
      steps: [
        { title: "Lies das Buch am Stück", text: "In einem Zug, ohne Notizen. Nur für das Ganze." },
        { title: "Suche den Hintergrund", text: "Wer schreibt, an wen, warum, und wie ist die Lage? Oft steht das im Buch selbst." },
        { title: "Gliedere selbst", text: "Teile das Buch in Blöcke und gib jedem eine Überschrift in deinen Worten." },
        { title: "Arbeite Block für Block", text: "Erst jetzt kommen die Einzelheiten, mit dem ganzen Aufbau im Kopf." },
        { title: "Formuliere das Ziel", text: "In einem Satz: Wozu wurde dieses Buch geschrieben?" },
      ],
      callout:
        "Für den kleinen Anfang: der Philipperbrief. Vier Kapitel, ein Durchgang und ein klares Ziel, das du selbst finden kannst.",
    },
    {
      id: "woordstudie",
      heading: "6. Wortstudium",
      body: [
        "Beim Wortstudium folgst du einem hebräischen oder griechischen Wort durch die Schrift. Das bringt oft die meiste Einsicht pro Minute, weil du siehst, dass ein deutsches Wort manchmal zwei verschiedene Ausdrücke übersetzt - und umgekehrt.",
        "Du musst die Sprachen nicht können. Eine Wort-für-Wort-Ansicht des Urtextes oder eine Konkordanz mit Nummern genügt, um zu sehen, welches Wort wo steht. Von dort suchst du, wo dasselbe Wort noch vorkommt.",
        "Der klassische Fehler: die Bedeutung eines Wortes aus seiner Herkunft oder seinen Bestandteilen abzuleiten. Wörter bedeuten, was sie im Gebrauch bedeuten. Der zweite Fehler: alle Bedeutungen eines Wortes in eine Stelle zu packen; auch im Griechischen meint ein Wort an einer Stelle nur eines.",
      ],
      steps: [
        { title: "Wähle ein Wort in einem Vers", text: "Am besten ein Wort, das den Satz trägt, keinen Artikel und keine Präposition." },
        { title: "Suche das Wort im Urtext", text: "Über eine Wort-für-Wort-Ansicht oder die Urtext-Funktion beim Vers." },
        { title: "Sammle die Fundstellen", text: "Zuerst im selben Buch, dann beim selben Verfasser, dann weiter." },
        { title: "Ordne nach Gebrauch", text: "Welche Bedeutungen siehst du? Stelle die Stellen nach Bedeutung zusammen." },
        { title: "Wähle, was in deinen Vers passt", text: "Nach dem Zusammenhang an dieser Stelle, nicht nach der schönsten Bedeutung." },
      ],
      callout:
        "Beispiel: die griechischen Wörter hinter „lieb haben“ in Johannes 21,15-17. Zwei verschiedene Wörter in einem Gespräch - und schon der Streit, ob das etwas bedeutet, ist lehrreich.",
    },
    {
      id: "combineren",
      heading: "Methoden verbinden",
      body: [
        "Fast alle nutzen mehr als eine Methode, und so ist es gedacht. Eine brauchbare Mischung für ein Jahr: ein Buchstudium als Grundlage, eine Versanalyse, sobald du auf eine dichte Stelle stößt, ein Wortstudium, wenn dich ein Begriff nicht loslässt, und einmal im Vierteljahr ein Themenstudium zu etwas, das dich gerade beschäftigt.",
        "Was du auch wählst, halte eines fest: Schreib auf, was du findest. Bibelstudium ohne Notizen ist Bibellesen, das sich überschätzt.",
      ],
    },
  ],
  faqs: [
    {
      q: "Was ist die induktive Methode beim Bibelstudium?",
      a: "Sie arbeitet in drei festen Schritten: beobachten (was steht wörtlich da?), auslegen (was bedeutete es für die ersten Leser?) und anwenden (was bedeutet es jetzt?). Die Reihenfolge ist entscheidend - wer bei der Anwendung anfängt, liest seine eigene Lage in den Text.",
    },
    {
      q: "Welche Methode eignet sich für Einsteiger?",
      a: "Die induktive Methode an einem kurzen, erzählenden Abschnitt. Markus ist ein guter Start: kurz, lebendig und anschaulich. Auch ein Personenstudium funktioniert gut, weil man eine Geschichte leichter behält als eine Beweisführung.",
    },
    {
      q: "Geht ein Wortstudium ohne Griechisch oder Hebräisch?",
      a: "Ja. Eine Wort-für-Wort-Ansicht zeigt dir, welches ursprüngliche Wort wo steht. Von dort aus suchst du, wo dasselbe Wort sonst vorkommt. Sprachkenntnisse machen es reicher, sind aber keine Bedingung.",
    },
    {
      q: "Wie vermeide ich, meine eigene Meinung in den Text zu lesen?",
      a: "Beende das Beobachten, bevor du auslegst, notiere beim Themenstudium ausdrücklich die Stellen, die deinem Schluss widersprechen, und ziehe mindestens einen Kommentar oder eine andere Person hinzu. Wer nie Widerspruch zulässt, findet immer, was er schon dachte.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Bibelstudium: der Leitfaden",
      description: "Zurück zur Hauptseite über das Bibelstudium.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bibelstudium für Einsteiger",
      description: "Ein Plan für dreißig Tage.",
    },
    {
      href: "/bijbelboeken",
      label: "Die 66 Bücher der Bibel",
      description: "Wähle ein Buch für dein erstes Buchstudium.",
    },
    {
      href: "/studies",
      label: "Geführte Studien",
      description: "Studien, in denen diese Methoden schon ausgearbeitet sind.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Bibelstudium online",
      description: "Was digital besser geht als auf Papier - und was nicht.",
    },
    {
      href: "/bijbelstudie/gratis",
      label: "Kostenloses Bibelstudium",
      description: "Kostenlose Quellen im Überblick.",
    },
    // Die Bücher, die dieser Leitfaden als Beispiele nutzt.
    {
      href: "/bijbelboeken/filippenzen",
      label: "Philipper",
      description: "Das Beispiel für das induktive Studium und das Buchstudium: vier Kapitel, ein Durchgang.",
    },
    {
      href: "/bijbelboeken/efeziers",
      label: "Epheser",
      description: "Das Beispiel für die Versanalyse, mit dem Scharnier bei 4,1.",
    },
    {
      href: "/bijbelboeken/ruth",
      label: "Rut",
      description: "Kurz genug für ein erstes Buchstudium, und eine Person zum Nachverfolgen.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Bibelstudium mit Fragen und Antworten",
      description: "Beobachten, auslegen und anwenden an drei bekannten Abschnitten.",
    },
    {
      href: "/bijbel-over",
      label: "Was sagt die Bibel über ...?",
      description: "Angst, Vergebung, Gebet, Trauer und mehr: die wichtigsten Stellen zu jedem Thema.",
    },
  ],
};
