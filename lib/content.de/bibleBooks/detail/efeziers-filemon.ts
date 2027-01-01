import type { BookDetail } from "../../../content/bibleBooks/types";

/** Efeziërs t/m Filémon. Page-only content, see BookDetail in ../types. */
export const DETAIL_EFEZIERS_FILEMON: BookDetail[] = [
  {
    slug: "efeziers",
    aboutAnswer:
      "Im Epheserbrief geht es darum, was Gott in Christus für seine Gemeinde getan hat und wie man daraus lebt. Der Brief beschreibt Gnade, Erwählung und die Einheit von Juden und Heiden in einem Leib und führt das für Gemeinde, Ehe, Familie und Arbeit aus.",
    author: {
      answer:
        "Der Brief nennt Paulus als Verfasser (1,1; 3,1). Die Kirche hat das seit dem zweiten Jahrhundert angenommen, seit dem neunzehnten halten ihn jedoch viele Wissenschaftler für das Werk eines Schülers, der im Namen des Paulus schrieb.",
      detail:
        "Wer an Paulus zweifelt, verweist auf die langen, feierlichen Sätze und die enge Verwandtschaft mit dem Kolosserbrief. Wer an Paulus festhält, wie es orthodox-protestantische Ausleger in der Regel tun, verweist darauf, dass sich der Brief ausdrücklich als Brief des gefangenen Apostels vorstellt und Tychikus als Überbringer genannt wird (6,21-22), wie in Kolosser 4,7. Ein anderes Thema und eine andere Lage erklären nach dieser Sicht die Unterschiede im Stil.",
    },
    date: {
      answer:
        "Wenn Paulus der Verfasser ist, schrieb er den Epheserbrief in einer Gefangenschaft, wahrscheinlich in Rom um 60-62 n. Chr., in derselben Zeit wie Kolosser und Philemon.",
      detail:
        "Paulus hatte etwa drei Jahre in Ephesus gearbeitet (Apostelgeschichte 20,31), der großen Hafenstadt in Asien mit dem berühmten Tempel der Diana. In einigen alten Handschriften fehlen in 1,1 die Worte „zu Ephesus“, und der Brief enthält kaum persönliche Grüße. Deshalb denken viele Ausleger an ein Rundschreiben für mehrere Gemeinden der Provinz. Die Leser waren größtenteils bekehrte Heiden, die lernen mussten, dass sie vollwertig zum Volk Gottes gehören.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Was Gott getan hat",
        text: "Nach dem Gruß folgt in 1,3-14 ein einziger langer Lobpreis: Der Vater erwählt, der Sohn erlöst, der Geist versiegelt. Paulus bittet, dass die Leser sehen, wie groß ihre Hoffnung ist. Kapitel 2 beschreibt den Übergang vom Tod zum Leben und wie Heiden, die einst Fremde waren, nun Mitbürger sind. In Kapitel 3 erklärt Paulus seine eigene Berufung und bittet um Erkenntnis der Liebe Christi.",
      },
      {
        range: "4-5",
        chapter: 4,
        title: "Wie man dann lebt",
        text: "Ein Leib, ein Geist, ein HERR, ein Glaube: Die Gaben, die der aufgefahrene Christus gab, sollen die Gemeinde zur Reife aufbauen. Dann geht es darum, den alten Menschen abzulegen und den neuen anzuziehen, ganz konkret: nicht lügen, nicht stehlen, kein bitteres Wort. Kapitel 5 ruft dazu auf, als Kinder des Lichts zu wandeln, und zeichnet die Ehe als Abbild von Christus und seiner Gemeinde.",
      },
      {
        range: "6",
        chapter: 6,
        title: "Der Kampf",
        text: "Die Regeln für das Haus laufen weiter: Kinder und Eltern, Knechte und Herren, jedes Mal mit Blick auf den Herrn, der über beiden steht. Dann weitet Paulus den Blick. Der eigentliche Kampf geht nicht gegen Fleisch und Blut, sondern gegen geistliche Mächte. Dafür braucht es die ganze Waffenrüstung Gottes, vom Gürtel der Wahrheit bis zum Schwert des Geistes, und Gebet in jeder Lage.",
      },
    ],
    themes: [
      {
        title: "Allein aus Gnade",
        text: "Kapitel 2 ist eine der klarsten Zusammenfassungen des Evangeliums: tot in Sünden, mit Christus lebendig gemacht, selig aus Gnade durch den Glauben und nicht aus den Werken (2,1-9). Gute Werke sind keine Bedingung, sondern das Ziel, zu dem Gott uns in Christus geschaffen hat (2,10).",
      },
      {
        title: "Die Gemeinde als ein Leib",
        text: "Christus ist das Haupt, die Gemeinde sein Leib (1,22-23). Juden und Heiden sind zusammen ein neuer Mensch geworden und werden zu einem Tempel gebaut, in dem Gott durch den Geist wohnt (2,19-22). Diese Einheit ist geschenkt, muss aber auch mit Fleiß bewahrt werden (4,3).",
      },
      {
        title: "Der Wandel des neuen Menschen",
        text: "Das Wort „wandeln“ kehrt immer wieder: früher nach dem Lauf dieser Welt (2,2), nun würdig der Berufung (4,1), in der Liebe (5,2) und als Kinder des Lichts (5,8). Glaube wird sichtbar im Reden, Arbeiten, in Ehe und Familie.",
      },
    ],
    passages: [
      {
        ref: "Efeziërs 1:3-14",
        chapter: 1,
        title: "Der große Lobpreis",
        text: "Im Griechischen ein einziger durchlaufender Satz über Erwählung, Erlösung und Versiegelung mit dem Heiligen Geist, zum Lob der Herrlichkeit Gottes.",
      },
      {
        ref: "Efeziërs 2:8-10",
        chapter: 2,
        title: "Aus Gnade selig",
        text: "Gerettet durch den Glauben, als Gabe Gottes, und geschaffen zu guten Werken, die Gott zuvor bereitet hat.",
      },
      {
        ref: "Efeziërs 2:11-22",
        chapter: 2,
        title: "Die Scheidewand abgebrochen",
        text: "Christus ist unser Friede: Juden und Heiden haben gemeinsam durch einen Geist Zugang zum Vater.",
      },
      {
        ref: "Efeziërs 3:14-21",
        chapter: 3,
        title: "Gebet um die Liebe Christi",
        text: "Paulus beugt die Knie und bittet, dass die Leser Breite, Länge, Tiefe und Höhe der Liebe Christi begreifen.",
      },
      {
        ref: "Efeziërs 5:22-33",
        chapter: 5,
        title: "Mann und Frau",
        text: "Die Ehe als Abbild von Christus und der Gemeinde, mit der Liebe bis zur Selbsthingabe als Maßstab.",
      },
      {
        ref: "Efeziërs 6:10-20",
        chapter: 6,
        title: "Die Waffenrüstung Gottes",
        text: "Im geistlichen Kampf bestehen, mit Wahrheit, Gerechtigkeit, Glauben, Heil, dem Wort und Gebet.",
      },
    ],
    inScripture: [
      "Apostelgeschichte 19 und 20 erzählen, wie die Gemeinde in Ephesus entstand und wie Paulus in Milet von ihren Ältesten Abschied nahm. Der Epheserbrief steht dem Kolosserbrief sehr nahe: Viele Themen und sogar Formulierungen kommen in beiden vor. Paulus liest das Alte Testament mit: Psalm 68 über den aufgefahrenen König, der Gaben gibt (4,8), die Ehe aus 1. Mose 2,24 (5,31) und das Gebot, Vater und Mutter zu ehren (6,2).",
      "Christus steht im Mittelpunkt. Gott hat ihn von den Toten auferweckt und über alle Fürstentümer und Gewalt gesetzt (1,20-21), in ihm wird alles zusammengefasst (1,10), und er hat durch das Kreuz Frieden gestiftet zwischen Gott und den Menschen und unter den Menschen selbst (2,14-16). Der Brief macht aus diesem Bekenntnis ein Loblied.",
    ],
    readingTip:
      "Lies den Epheserbrief zuerst in einem Zug; das dauert etwa zwanzig Minuten. Markiere dann die beiden Gebete (1,15-23 und 3,14-21) und die Nahtstelle in 4,1. Achte im zweiten Teil auf das Wort „wandeln“ und lies die Waffenrüstung in Kapitel 6 als Schluss des ganzen Briefes: Sie ist ein Aufruf an die Gemeinde als Ganzes, nicht an einen einsamen Kämpfer.",
    related: [
      { slug: "colossenzen", reason: "Der Schwesterbrief aus derselben Gefangenschaft, mit vielen gleichen Themen in kürzerer Form." },
      { slug: "romeinen", reason: "Gnade, Glaube und Juden und Heiden zusammen, ausführlich begründet." },
      { slug: "handelingen", reason: "Kapitel 19 und 20 erzählen, wie die Gemeinde in Ephesus entstand." },
    ],
  },
  {
    slug: "filippenzen",
    aboutAnswer:
      "Der Philipperbrief ist ein Dankbrief des Paulus aus dem Gefängnis an die Gemeinde in Philippi. Er handelt von der Freude in Christus, von Einmütigkeit nach dem Vorbild der Erniedrigung Christi und von Genügsamkeit in jeder Lage.",
    author: {
      answer:
        "Paulus, zusammen mit Timotheus, der in der Anrede genannt wird (1,1). Dass Paulus diesen Brief geschrieben hat, ist fast allgemein anerkannt, auch bei kritischen Wissenschaftlern.",
      detail:
        "Der Brief ist voller persönlicher Einzelheiten: seine Bande, die im ganzen Richthaus bekannt wurden (1,13), die Gabe, die Epaphroditus brachte, und dessen schwere Krankheit (2,25-30), die Grüße derer „von des Kaisers Hause“ (4,22). Manche Ausleger fragen sich, ob der Brief wegen des plötzlichen Tonwechsels in 3,2 aus mehreren kurzen Briefen zusammengefügt wurde. Andere sehen darin einfach einen lebhaften Briefschreiber. Für die Auslegung macht das wenig aus.",
    },
    date: {
      answer:
        "Wahrscheinlich während der Gefangenschaft des Paulus in Rom, um 60-62 n. Chr. Manche Ausleger denken an eine frühere Haft in Ephesus, Mitte der fünfziger Jahre.",
      detail:
        "Philippi war eine römische Kolonie in Mazedonien, bewohnt von Veteranen und ihren Nachkommen und stolz auf das römische Bürgerrecht. Es war die erste Gemeinde, die Paulus in Europa gründete (Apostelgeschichte 16). Von Anfang an unterstützte sie ihn mit Gaben, als einzige Gemeinde in jener Zeit (4,15-16). Als sie hörte, dass er gefangen war, schickte sie Epaphroditus mit Hilfe. Mit ihm ging dieser Brief zurück nach Hause.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Gefangen und froh",
        text: "Paulus dankt Gott, sooft er an die Philipper denkt, und bittet, dass ihre Liebe reich wird an Erkenntnis und Feingefühl. Dann erzählt er, wie seine Gefangenschaft gerade dem Evangelium weiterhilft: Seine Bewacher hören davon, und andere Brüder predigen mutiger. Ob er lebt oder stirbt, Christus soll groß gemacht werden. Die Gemeinde soll unterdessen einmütig stehen, ohne sich von Gegnern einschüchtern zu lassen.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Dieselbe Gesinnung",
        text: "Einmütigkeit braucht Demut: den anderen höher achten als sich selbst. Dafür verweist Paulus auf Christus, der sich erniedrigte bis zum Tod am Kreuz und von Gott erhöht worden ist. Dann folgt der Auftrag, mit Furcht und Zittern zu schaffen, dass man selig wird, weil Gott das Wollen und das Vollbringen gibt. Timotheus und Epaphroditus treten als lebende Beispiele für Menschen auf, die nicht das Ihre suchen.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Alles für Schaden",
        text: "Mit einer scharfen Warnung vor denen, die die Beschneidung auferlegen wollen, reiht Paulus seine eigene Vergangenheit auf: Herkunft, Stamm, Eifer für das Gesetz und Untadeligkeit. Das alles ist Schaden gegenüber der Erkenntnis Christi und der Gerechtigkeit, die von Gott durch den Glauben kommt. Er hat das Ziel noch nicht erreicht, jagt ihm aber nach. Wer Bürger des Himmels ist, erwartet den Heiland, der auch den Leib verwandeln wird.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Friede und Genügsamkeit",
        text: "Zwei Frauen, die mit Paulus für das Evangelium gekämpft haben, werden zur Einmütigkeit aufgerufen. Dann folgen kurze Aufträge: Freut euch in dem Herrn, sorgt euch um nichts, lasst eure Bitten mit Dank vor Gott kundwerden. Paulus dankt für die Gabe, zeigt aber, dass er nicht von ihr abhängt: Mangel und Überfluss kann er tragen durch Christus, der ihn mächtig macht.",
      },
    ],
    themes: [
      {
        title: "Freude im Herrn",
        text: "Freude ist in diesem Brief keine Stimmung, die von den Umständen abhängt. Paulus freut sich im Gefängnis, weil Christus verkündigt wird (1,18), und ruft die Gemeinde auf, sich in dem HERRN allewege zu freuen (4,4). Die Quelle liegt nicht in ihnen selbst, sondern in Christus.",
      },
      {
        title: "Das Vorbild Christi",
        text: "Die Erniedrigung und Erhöhung Christi in 2,5-11 ist das Herz des Briefes. Paulus macht sie zum Maßstab für das Zusammenleben: nicht die eigene Ehre suchen, sondern das Wohl des anderen. Timotheus, Epaphroditus und Paulus selbst werden als Nachfolger dieses Musters gezeichnet (3,17).",
      },
      {
        title: "Gerechtigkeit aus dem Glauben",
        text: "In Kapitel 3 steht das persönliche Zeugnis des Paulus zur Rechtfertigung: nicht seine eigene Gerechtigkeit aus dem Gesetz, sondern die von Gott durch den Glauben an Christus (3,9). Wer das kennt, rechnet alles anders: Was erst Gewinn schien, erweist sich als Schaden (3,7-8).",
      },
    ],
    passages: [
      {
        ref: "Filippenzen 1:21",
        chapter: 1,
        title: "Christus ist mein Leben",
        text: "„Denn Christus ist mein Leben, und Sterben ist mein Gewinn.“ Paulus wägt Leben und Sterben gegeneinander ab.",
      },
      {
        ref: "Filippenzen 2:5-11",
        chapter: 2,
        title: "Der Christushymnus",
        text: "Christus erniedrigt sich bis zum Tod am Kreuz, und Gott gibt ihm den Namen, der über alle Namen ist.",
      },
      {
        ref: "Filippenzen 3:7-14",
        chapter: 3,
        title: "Dem Ziel nachjagen",
        text: "Alles für Schaden achten, um Christus zu erkennen, vergessen, was dahinten ist, und sich ausstrecken nach dem, was vorne ist.",
      },
      {
        ref: "Filippenzen 4:4-7",
        chapter: 4,
        title: "Freuet euch in dem Herrn",
        text: "Keine Sorge, sondern Gebet mit Danksagung, und der Friede Gottes, der höher ist als alle Vernunft.",
      },
      {
        ref: "Filippenzen 4:11-13",
        chapter: 4,
        title: "Das Geheimnis der Genügsamkeit",
        text: "Sich genügen lassen in Mangel und Überfluss: alles vermögen durch Christus, der mächtig macht.",
      },
    ],
    inScripture: [
      "Apostelgeschichte 16 erzählt, wie die Gemeinde in Philippi begann: an einer Gebetsstätte am Fluss, mit einer Purpurkrämerin aus Thyatira und einem Kerkermeister, der mitten in der Nacht fragte, was er tun müsse, um selig zu werden. Dass Paulus und Silas dort mit den Füßen im Stock saßen und doch Gott lobten, färbt die Freude dieses späteren Briefes.",
      "Der Hymnus in Kapitel 2 greift auf Jesaja 45,23 zurück, wo der HERR sagt, dass sich vor ihm alle Knie beugen werden. Paulus wendet das auf Jesus an und bekennt ihn damit als den Herrn, der Gott selbst ist. Vergleiche auch 2. Korinther 8,9 über Christus, der arm wurde, um uns reich zu machen.",
    ],
    readingTip:
      "Den Philipperbrief liest du in einer Viertelstunde. Notiere beim zweiten Lesen jedes Vorkommen von „Freude“ oder „sich freuen“ und schreibe dazu, worüber sich Paulus freut. Lies 2,5-11 danach im Zusammenhang, mit 2,1-4 davor: Dann siehst du, dass der Hymnus verändern soll, wie du mit anderen Gläubigen umgehst.",
    related: [
      { slug: "handelingen", reason: "Kapitel 16 erzählt, wie die Gemeinde in Philippi entstand, mit Lydia und dem Kerkermeister." },
      { slug: "colossenzen", reason: "Auch ein Gefangenschaftsbrief, mit einem Lobgesang auf die Größe Christi." },
      { slug: "2-corinthiers", reason: "Paulus über Geben, Schwachheit und Kraft und die freigebigen Gemeinden in Mazedonien." },
    ],
  },
  {
    slug: "colossenzen",
    aboutAnswer:
      "Im Kolosserbrief geht es um die Fülle Christi. Paulus schreibt gegen eine Lehre, die den Glauben durch Regeln, Feiertage und Engelverehrung ergänzen wollte, und zeigt: Wer Christus hat, dem fehlt nichts. Dann beschreibt er, wie der neue Mensch lebt.",
    author: {
      answer:
        "Der Brief nennt Paulus und Timotheus als Absender (1,1). Die Kirche hat Paulus von jeher als Verfasser anerkannt; ein Teil der modernen Forschung denkt an einen Schüler, der nach seinem Tod schrieb.",
      detail:
        "Zweifel entstehen vor allem durch den Stil und durch die stark entfaltete Lehre über Christus und die Gemeinde. Zugleich ist der Brief eng mit dem Philemonbrief verbunden: Dieselben Menschen werden gegrüßt, darunter Onesimus, Archippus, Epaphras, Markus, Lukas und Demas (4,9-17; Philemon 1,2.23-24). Viele Ausleger, besonders orthodox-protestantische, sehen darin ein starkes Indiz, dass Paulus beide Briefe in derselben Lage schrieb. Am Schluss setzt er den Gruß mit eigener Hand darunter (4,18).",
    },
    date: {
      answer:
        "Wenn Paulus der Verfasser ist, entstand der Brief während seiner Gefangenschaft, wahrscheinlich in Rom um 60-62 n. Chr. Wer an einen Schüler denkt, datiert ihn meist in die siebziger oder achtziger Jahre.",
      detail:
        "Kolossä war ein kleines Städtchen im Tal des Lykus in der heutigen Türkei, nahe bei Laodizea und Hierapolis. Paulus selbst war nicht dort gewesen (2,1). Die Gemeinde hatte das Evangelium von Epaphras gehört (1,7), vermutlich in der Zeit, als Paulus lange in Ephesus arbeitete. Epaphras berichtete Paulus, auch von einer Lehre, die mit Visionen, strengen Regeln und Ehrfurcht vor Engeln Eindruck machte. Tychikus und Onesimus überbrachten den Brief (4,7-9).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Die Größe Christi",
        text: "Paulus dankt für Glauben, Liebe und Hoffnung der Gemeinde und bittet um Erkenntnis des Willens Gottes und um Kraft zu aller Geduld. Dann folgt der Lobgesang auf Christus als Schöpfer, Erhalter und Haupt der Gemeinde, der durch das Blut seines Kreuzes Frieden gemacht hat. Paulus endet mit seiner eigenen Aufgabe: das Geheimnis bekannt zu machen, „Christus in euch, der da ist die Hoffnung der Herrlichkeit“.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Gegen die Irrlehre",
        text: "Paulus warnt vor Philosophie und loser Verführung nach der Menschen Lehre. In Christus wohnt die ganze Fülle der Gottheit leibhaftig, und in ihm sind die Gläubigen vollkommen: beschnitten, begraben und auferweckt. Die Handschrift, die gegen sie war, ist ans Kreuz geheftet. Darum muss sich niemand über Speise, Trank oder Feiertage richten lassen; solche Vorschriften haben einen Schein von Weisheit, helfen aber nicht gegen das Fleisch.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Der neue Mensch",
        text: "Wer mit Christus auferstanden ist, sucht, was droben ist. Das hat Folgen: irdische Begierden töten, Zorn und Lüge ablegen und Erbarmen, Freundlichkeit, Demut und Vergebungsbereitschaft anziehen. In der Gemeinde zählt der Unterschied zwischen Grieche und Jude, Knecht und Freiem nicht mehr. Das Kapitel endet bei Familie und Arbeit, wo alles im Namen des Herrn Jesus getan werden darf.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Schluss",
        text: "Paulus bittet um Gebet für eine offene Tür für das Wort und um einen weisen Umgang mit Außenstehenden: Die Rede soll allezeit lieblich und mit Salz gewürzt sein. Dann folgt eine lange Reihe von Namen, von Tychikus und Onesimus bis Epaphras, der in seinen Gebeten immer für die Gemeinde ringt. Der Brief soll auch in Laodizea gelesen werden.",
      },
    ],
    themes: [
      {
        title: "Christus ist genug",
        text: "Der Kern des Briefes steht in 2,9-10: In Christus wohnt die ganze Fülle der Gottheit leibhaftig, und in ihm sind die Gläubigen vollkommen. Wer mehr sucht in zusätzlichen Regeln, Erfahrungen oder Mittlern, der hält sich nach Paulus nicht an das Haupt (2,19).",
      },
      {
        title: "Christus über allen Mächten",
        text: "Der Lobgesang in 1,15-20 sagt, dass durch Christus alles geschaffen ist, auch Throne, Herrschaften, Fürstentümer und Obrigkeiten. Damit stehen auch die geistlichen Mächte, über die man in Kolossä spekulierte, unter ihm. Am Kreuz hat er sie entwaffnet und öffentlich zur Schau gestellt (2,15).",
      },
      {
        title: "Leben aus der Auferstehung",
        text: "Kapitel 3 beginnt mit einer Voraussetzung: „Seid ihr nun mit Christo auferstanden“. Das neue Leben ist keine Selbstverbesserung, sondern die Auswirkung dessen, was schon wahr ist. Das Leben der Gläubigen ist mit Christus in Gott verborgen (3,3), und das bestimmt, wie sie reden, vergeben und arbeiten.",
      },
    ],
    passages: [
      {
        ref: "Colossenzen 1:15-20",
        chapter: 1,
        title: "Der Lobgesang auf Christus",
        text: "Christus als Ebenbild Gottes, Schöpfer und Haupt der Gemeinde, der durch das Blut seines Kreuzes Frieden stiftete.",
      },
      {
        ref: "Colossenzen 1:27",
        chapter: 1,
        title: "Christus in euch",
        text: "Das Geheimnis, das seit Ewigkeiten verborgen war und nun unter den Heiden bekannt wird: Christus in euch, die Hoffnung der Herrlichkeit.",
      },
      {
        ref: "Colossenzen 2:13-15",
        chapter: 2,
        title: "Die Handschrift am Kreuz",
        text: "Die Schuld ist ausgelöscht und ans Kreuz geheftet, und die Mächte sind öffentlich zur Schau gestellt.",
      },
      {
        ref: "Colossenzen 3:1-4",
        chapter: 3,
        title: "Sucht, was droben ist",
        text: "Mit Christus auferstanden, das Leben in Gott verborgen, in Erwartung des Tages, an dem er offenbar wird.",
      },
      {
        ref: "Colossenzen 3:12-17",
        chapter: 3,
        title: "Die neuen Kleider",
        text: "Erbarmen, Demut und Vergebung anziehen, mit der Liebe als Band der Vollkommenheit und Dankbarkeit in allem.",
      },
    ],
    inScripture: [
      "Der Kolosserbrief gehört zu den Gefangenschaftsbriefen, zusammen mit Epheser, Philipper und Philemon. Mit dem Epheserbrief teilt er viele Themen und die Regeln für Mann und Frau, Kinder und Eltern, Sklaven und Herren; mit dem Philemonbrief die Namen in den Grüßen. Laodizea, die Nachbarstadt aus 4,16, bekommt später in Offenbarung 3,14-22 eine eigene Botschaft.",
      "Der Lobgesang in 1,15-20 steht neben Johannes 1,1-3 und Hebräer 1,2-3 als Zeugnis, dass der Sohn, durch den alles geschaffen ist, auch der ist, durch den alles versöhnt wird. Der Kampf gegen Vorschriften zu Speisen und Sabbaten erinnert an den Galaterbrief; nach 2,17 waren diese Dinge der Schatten von dem, was kommen sollte, der Körper selbst aber ist in Christo.",
    ],
    readingTip:
      "Lies den Lobgesang in 1,15-20 langsam und schreibe auf, was alles von Christus gesagt wird; du kommst auf mehr als zehn Aussagen. Lies dann Kapitel 2 mit dieser Liste daneben und frage bei jeder Regel der Irrlehre, was der Lobgesang dazu schon sagt. Die Kapitel 3 und 4 liest du dann als Antwort auf die Frage, wie dieser Glaube zu Hause und bei der Arbeit sichtbar wird.",
    related: [
      { slug: "efeziers", reason: "Der Schwesterbrief: viele gleiche Themen, breiter ausgeführt rund um die Gemeinde als Leib." },
      { slug: "filemon", reason: "Der persönliche kurze Brief, der mit denselben Boten in dieselbe Stadt ging." },
      { slug: "hebreeen", reason: "Auch ein Brief, der zeigt, dass Christus über Engeln und Schatten steht." },
    ],
  },
  {
    slug: "1-thessalonicenzen",
    aboutAnswer:
      "Der 1. Thessalonicherbrief ist ein Brief des Paulus an eine junge Gemeinde unter Druck. Er dankt Gott für ihren Glauben, legt Rechenschaft über sein Auftreten ab, ruft zu einem heiligen Leben auf und tröstet sie mit der Wiederkunft Christi, auch im Blick auf die schon Verstorbenen.",
    author: {
      answer:
        "Paulus, zusammen mit Silvanus und Timotheus, die in der Anrede genannt werden (1,1). Fast alle Ausleger, auch kritische, halten ihn für einen echten Paulusbrief.",
      detail:
        "Silvanus ist der Silas der Apostelgeschichte, der mit Paulus durch Mazedonien reiste. Das „wir“ zieht sich durch den ganzen Brief, auch wenn Paulus an einigen Stellen deutlich für sich spricht (2,18; 3,5). Am Schluss beschwört er die Leser, den Brief allen Brüdern vorlesen zu lassen (5,27): ein frühes Zeichen, dass solche Briefe in der Versammlung gelesen wurden, neben den Schriften des Alten Testaments.",
    },
    date: {
      answer:
        "Um 50-51 n. Chr., von Korinth aus, auf der zweiten Missionsreise. Damit ist er eine der ältesten Schriften des Neuen Testaments.",
      detail:
        "Thessalonich war die Hauptstadt der Provinz Mazedonien, eine geschäftige Hafenstadt an der Via Egnatia. Nach Apostelgeschichte 17 redete Paulus dort an drei Sabbaten in der Synagoge; dann kam es zu Unruhen, und er musste bei Nacht aufbrechen. Die neuen Gläubigen, großenteils bekehrte Heiden (1,9), blieben mit dem Widerstand ihrer Mitbürger zurück. Von Athen aus schickte Paulus Timotheus zurück, um nach ihnen zu sehen (3,1-2). Dessen gute Nachricht ist der unmittelbare Anlass dieses Briefes.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Rückblick",
        text: "Paulus dankt Gott für ihr Werk im Glauben, ihre Arbeit in der Liebe und ihre Geduld in der Hoffnung. Ihre Bekehrung ist in ganz Mazedonien und Achaja bekannt geworden. Er erinnert sie an sein Auftreten: ohne Schmeichelworte oder Habsucht, fürsorglich wie eine Amme, die ihre Kinder pflegt. Als er selbst nicht kommen konnte, schickte er Timotheus, und dessen Nachricht von ihrem Glauben und ihrer Liebe gab ihm neuen Mut.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Heilig leben und die Toten",
        text: "Nun folgt Unterweisung. Gottes Wille ist ihre Heiligung: sexuelle Reinheit, niemanden übervorteilen und eine brüderliche Liebe, die sich in einem ruhigen Leben und der Arbeit mit eigenen Händen zeigt. Dann die Frage, die die Gemeinde beschäftigte. Wer in Jesus entschlafen ist, wird nicht vergessen: Beim Kommen des Herrn stehen sie zuerst auf, und zusammen mit den Lebenden werden sie entrückt, um allezeit bei dem Herrn zu sein.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Wachsam",
        text: "Über Zeiten und Stunden muss Paulus nicht schreiben: Der Tag des Herrn kommt unerwartet. Doch die Gläubigen sind Kinder des Lichts und werden nicht davon überrumpelt. Sie sind nüchtern, mit dem Panzer des Glaubens und der Liebe und dem Helm der Hoffnung zur Seligkeit. Am Schluss folgt rasch eine Reihe von Ermahnungen zu Leitern, Schwachen, Gebet und Weissagung, beendet mit der Bitte um vollkommene Heiligung.",
      },
    ],
    themes: [
      {
        title: "Glaube, Liebe und Hoffnung",
        text: "Der Dreiklang aus 1,3 kehrt in 5,8 wieder und trägt den Brief. Glaube treibt zum Werk, Liebe zur Mühe, und Hoffnung macht geduldig. Paulus lobt die Gemeinde nicht für ihren Erfolg, sondern für diese drei in einer Zeit der Bedrängnis.",
      },
      {
        title: "Die Wiederkunft als Trost",
        text: "Jedes Kapitel endet mit einem Hinweis auf das Kommen Christi (1,10; 2,19; 3,13; 4,17; 5,23). Diese Erwartung ist kein Stoff für Spekulationen, sondern dient dem Trost und der Heiligung: „So tröstet euch nun mit diesen Worten untereinander“ (4,18).",
      },
      {
        title: "Ein ehrliches Vorbild",
        text: "Paulus verweist auf sein eigenes Verhalten: Er arbeitete Tag und Nacht, um niemandem zur Last zu fallen (2,9), und suchte keine Ehre bei Menschen. Evangelium und Lebenswandel gehören zusammen. Die Gemeinde wurde ihrerseits zum Vorbild für alle Gläubigen in Mazedonien und Achaja (1,7).",
      },
    ],
    passages: [
      {
        ref: "1 Thessalonicenzen 1:9-10",
        chapter: 1,
        title: "Von den Abgöttern zu Gott",
        text: "Eine kurze Zusammenfassung von Bekehrung: die Götzen verlassen, dem lebendigen Gott dienen und seinen Sohn vom Himmel erwarten.",
      },
      {
        ref: "1 Thessalonicenzen 2:1-12",
        chapter: 2,
        title: "Wie eine Amme, wie ein Vater",
        text: "Paulus beschreibt seinen Dienst in Bildern mütterlicher Fürsorge und väterlicher Ermahnung.",
      },
      {
        ref: "1 Thessalonicenzen 4:13-18",
        chapter: 4,
        title: "Die Entschlafenen",
        text: "Nicht trauern wie die, die keine Hoffnung haben: Die Toten in Christus werden zuerst auferstehen.",
      },
      {
        ref: "1 Thessalonicenzen 5:1-11",
        chapter: 5,
        title: "Kinder des Lichts",
        text: "Der Tag kommt wie ein Dieb in der Nacht, aber wer zum Tag gehört, wacht und ist nüchtern.",
      },
      {
        ref: "1 Thessalonicenzen 5:16-18",
        chapter: 5,
        title: "Drei kurze Aufträge",
        text: "Allezeit fröhlich sein, ohne Unterlass beten und in allen Dingen danken: Das ist Gottes Wille in Christo Jesu.",
      },
    ],
    inScripture: [
      "Apostelgeschichte 17,1-10 erzählt die Vorgeschichte: die Predigt in der Synagoge, die Bekehrung vieler gottesfürchtiger Griechen und vornehmer Frauen und der Aufruhr um das Haus Jasons. Dass Paulus verbunden blieb, zeigt auch Apostelgeschichte 20, wo er wieder durch Mazedonien reist. Der zweite Brief an dieselbe Gemeinde folgt kurz auf diesen ersten und berichtigt ein Missverständnis über den Tag des Herrn.",
      "Die Hoffnung auf die Auferstehung passt zu 1. Korinther 15, wo Paulus dasselbe Thema breiter ausführt, und zu Jesu eigenen Worten über den Tag, der wie ein Dieb kommt (Matthäus 24,43-44). Durch den ganzen Brief hindurch ist Jesus der Sohn, der vom Himmel erwartet wird und uns von dem zukünftigen Zorn erlöst (1,10).",
    ],
    readingTip:
      "Lies zuerst Apostelgeschichte 17,1-10, damit du weißt, wie kurz Paulus in Thessalonich war. Lies dann den Brief und markiere in zwei Farben, was Rückblick und was Unterweisung ist. Achte am Ende jedes Kapitels auf den Hinweis auf das Kommen Christi und lies 4,13-18 laut als Wort des Trostes, so wie Paulus es für das Grab gemeint hat.",
    related: [
      { slug: "2-thessalonicenzen", reason: "Der zweite Brief an dieselbe Gemeinde, mit einer Richtigstellung zum Tag des Herrn." },
      { slug: "1-corinthiers", reason: "Kapitel 15 entfaltet die Auferstehung der Toten ausführlich." },
      { slug: "handelingen", reason: "Kapitel 17 beschreibt den kurzen und unruhigen Aufenthalt des Paulus in Thessalonich." },
    ],
  },
  {
    slug: "2-thessalonicenzen",
    aboutAnswer:
      "Der 2. Thessalonicherbrief ist ein kurzer Brief des Paulus, der eine verfolgte Gemeinde ermutigt und ein Missverständnis richtigstellt. Der Tag des Herrn ist noch nicht angebrochen; zuerst kommt der Abfall. Bis dahin soll jeder still weiterarbeiten.",
    author: {
      answer:
        "Der Brief nennt Paulus, Silvanus und Timotheus als Absender und endet mit dem eigenhändigen Gruß des Paulus (3,17). Die Kirche hat ihn immer als Paulusbrief gelesen; ein Teil der modernen Forschung zweifelt daran.",
      detail:
        "Der Zweifel kommt vor allem aus der großen Ähnlichkeit mit dem ersten Brief, verbunden mit einem kühleren Ton und einem anderen Akzent zur Endzeit: Im ersten Brief kommt der Tag unerwartet, im zweiten gehen Zeichen voraus. Wer an Paulus festhält, verweist auf die neue Frage, die inzwischen aufgekommen war, und auf die Betonung seiner Unterschrift, gerade weil möglicherweise ein Brief unter seinem Namen umlief (2,2). Beide Akzente stehen auch in Jesu eigener Endzeitrede nebeneinander.",
    },
    date: {
      answer:
        "Wenn Paulus der Verfasser ist, kurz nach dem ersten Brief, um 51 n. Chr., noch von Korinth aus. Wer an einen späteren Verfasser denkt, datiert den Brief gegen Ende des ersten Jahrhunderts.",
      detail:
        "Die Lage in Thessalonich war nicht besser geworden. Die Gemeinde ertrug Verfolgungen und Trübsale (1,4), und zugleich wurde sie durch die Nachricht verwirrt, der Tag Christi sei schon da. Paulus nennt drei mögliche Quellen: einen Geist, ein Wort oder einen Brief, der ihm zugeschrieben wurde (2,2). Die Folgen waren praktisch: Manche lebten unordentlich und ließen sich versorgen. Paulus schreibt, um zu trösten, richtigzustellen und die Ordnung wiederherzustellen.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Ausharren in Verfolgung",
        text: "Paulus dankt Gott, dass ihr Glaube sehr wächst und ihre Liebe zunimmt, trotz aller Trübsal; er rühmt das sogar in anderen Gemeinden. Das Leiden ist kein Zeichen, dass Gott sie vergessen hat. Er wird Recht schaffen, wenn der Herr Jesus vom Himmel offenbart wird: Trübsal denen, die bedrängen, Ruhe den Bedrängten. Das Kapitel schließt mit dem Gebet, dass der Name Christi an ihnen verherrlicht wird.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Der Tag des Herrn",
        text: "Lasst euch nicht schnell durcheinanderbringen, schreibt Paulus. Zuerst muss der Abfall kommen und der Mensch der Sünde offenbart werden, der sich über alles erhebt, was Gott heißt. Noch hält ihn etwas auf. Bei der Erscheinung Christi wird er durch den Geist seines Mundes umgebracht. Dem stehen der Dank für Gottes Erwählung gegenüber und der Aufruf, fest zu stehen und die überlieferten Satzungen zu bewahren.",
      },
      {
        range: "3",
        chapter: 3,
        title: "An die Arbeit",
        text: "Paulus bittet um Gebet für den Lauf des Wortes und spricht Vertrauen aus: Der Herr ist treu. Dann wird er konkret. Manche wandeln unordentlich, arbeiten nicht und mischen sich in fremde Dinge. Sie sollen mit stillem Wesen arbeiten und ihr eigenes Brot essen. Die Gemeinde darf sie nicht als Feinde behandeln, sondern soll sie als Brüder ermahnen. Der Brief endet mit einem Friedensgruß und der eigenen Unterschrift des Paulus.",
      },
    ],
    themes: [
      {
        title: "Gottes gerechtes Gericht",
        text: "Kapitel 1 stellt das Leiden der Gemeinde ins Licht der Gerechtigkeit Gottes. Gott sieht, was geschieht, und wird vergelten (1,6-7). Das macht die Gläubigen nicht rachsüchtig, sondern standhaft: Sie dürfen ihm das Gericht überlassen und unterdessen treu bleiben.",
      },
      {
        title: "Nüchtern über die Endzeit",
        text: "Paulus nimmt die Zukunft ernst, verweigert aber die Panik. Einiges geht voraus, Gott hält die Zeit in der Hand, und das Böse hat eine Grenze: Der Mensch der Sünde wird durch die Erscheinung Christi zunichtegemacht (2,8). Wer das weiß, lässt sich nicht von Gerüchten mitreißen (2,2).",
      },
      {
        title: "Arbeit als Berufung",
        text: "Gewöhnliche Arbeit lenkt nicht von der Erwartung Christi ab, sondern gehört dazu. Paulus selbst arbeitete mit Mühe und Arbeit, Tag und Nacht (3,8), als Vorbild. Die Regel von 3,10 richtet sich an den, der nicht arbeiten will, und ihr folgt eine Ermahnung an alle: „werdet nicht verdrossen Gutes zu tun“ (3,13).",
      },
    ],
    passages: [
      {
        ref: "2 Thessalonicenzen 1:6-10",
        chapter: 1,
        title: "Die Offenbarung des Herrn Jesus",
        text: "Christus erscheint vom Himmel mit den Engeln seiner Macht, um Recht zu schaffen und in seinen Heiligen verherrlicht zu werden.",
      },
      {
        ref: "2 Thessalonicenzen 2:1-12",
        chapter: 2,
        title: "Der Mensch der Sünde",
        text: "Der schwierigste Abschnitt des Briefes, über den Abfall und den Widersacher, den Christus bei seinem Kommen umbringen wird.",
      },
      {
        ref: "2 Thessalonicenzen 2:13-17",
        chapter: 2,
        title: "Von Anfang erwählt",
        text: "Dank dafür, dass Gott zur Seligkeit erwählt hat, in der Heiligung des Geistes und im Glauben der Wahrheit, und eine Bitte um Trost.",
      },
      {
        ref: "2 Thessalonicenzen 3:6-13",
        chapter: 3,
        title: "Wer nicht arbeiten will",
        text: "Das eigene Vorbild des Paulus und die bekannte Regel: Wer nicht arbeiten will, soll auch nicht essen.",
      },
      {
        ref: "2 Thessalonicenzen 3:16",
        chapter: 3,
        title: "Der Herr des Friedens",
        text: "Ein Schlusswunsch für jede Lage: dass der Herr des Friedens selbst Frieden gibt, allenthalben und auf allerlei Weise.",
      },
    ],
    inScripture: [
      "Der Brief stützt sich auf das Alte Testament. Der Mensch der Sünde, der sich über alles erhebt, was Gott heißt, erinnert an den König in Daniel 11,36, und der Herr, der ihn mit dem Geist seines Mundes umbringt, an Jesaja 11,4. Auch die Erscheinung mit Feuerflammen (1,8) gebraucht die Sprache des Alten Testaments über den Tag des HERRN.",
      "Im Neuen Testament steht der Brief neben Jesu Rede auf dem Ölberg (Matthäus 24) und neben dem, was 1. Johannes 2,18 über den Widerchrist sagt. Der Mittelpunkt bleibt Christus selbst: der Herr, der treu ist und die Gläubigen stärken und vor dem Argen bewahren wird (3,3).",
    ],
    readingTip:
      "Lies zuerst 1. Thessalonicher 4 und 5 und danach diesen Brief, damit du siehst, welches Missverständnis Paulus richtigstellt. Halte in Kapitel 2 fest, was klar ist: Der Tag ist noch nicht gekommen, und Christus siegt. Was dunkel bleibt, etwa was den Widersacher jetzt noch aufhält, darfst du mit Bescheidenheit stehen lassen. Lies Kapitel 3 als praktische Folgerung.",
    related: [
      { slug: "1-thessalonicenzen", reason: "Der erste Brief an dieselbe Gemeinde, mit der Unterweisung, die hier geklärt wird." },
      { slug: "daniel", reason: "Die Visionen von einem König, der sich gegen Gott erhebt, auf die Paulus zurückgreift." },
      { slug: "openbaring", reason: "Die große Endzeitprophetie des Neuen Testaments, mit demselben Ziel: Christus siegt." },
    ],
  },
  {
    slug: "1-timotheus",
    aboutAnswer:
      "Der 1. Timotheusbrief ist ein Brief des Paulus an seinen Mitarbeiter Timotheus in Ephesus. Er gibt Anweisungen gegen Irrlehre und für das Leben in der Gemeinde: Gebet, Ämter, Witwen, Geld und die persönliche Frömmigkeit eines jungen Predigers.",
    author: {
      answer:
        "Dem Brief selbst nach Paulus (1,1). Die Kirche hat das jahrhundertelang angenommen; viele moderne Wissenschaftler meinen jedoch, die drei Pastoralbriefe seien später von einem Schüler des Paulus verfasst.",
      detail:
        "Der Zweifel stützt sich auf den Wortgebrauch, auf die ausgeprägte Gemeindeordnung mit Aufsehern und Diakonen und auf Reisen, die nicht zur Apostelgeschichte passen. Verteidiger der paulinischen Verfasserschaft, darunter die meisten orthodox-protestantischen Ausleger, verweisen darauf, dass der Brief persönlich ist, dass ein anderes Thema andere Wörter verlangt und dass Paulus nach seiner ersten Gefangenschaft in Rom möglicherweise freikam und erneut reiste. Auch ein Schreiber kann den Stil beeinflusst haben.",
    },
    date: {
      answer:
        "Wenn Paulus der Verfasser ist, wahrscheinlich zwischen 62 und 65 n. Chr., nach einer ersten Freilassung in Rom. Wer von einem Schüler ausgeht, datiert den Brief ans Ende des ersten Jahrhunderts oder später.",
      detail:
        "Paulus hatte Timotheus in Ephesus zurückgelassen, als er selbst nach Mazedonien reiste (1,3). Timotheus stammte aus Lystra, war Sohn einer jüdischen Mutter und eines griechischen Vaters (Apostelgeschichte 16,1) und reiste schon seit Jahren mit Paulus. Nun musste er selbstständig auftreten in einer Gemeinde mit älteren Gliedern und eigensinnigen Lehrern. Paulus hatte die Ältesten von Ephesus schon gewarnt, dass aus ihrem eigenen Kreis Männer aufstehen würden, die Verkehrtes reden (Apostelgeschichte 20,30).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Gegen die Irrlehre",
        text: "Timotheus soll manchen gebieten, nicht anders zu lehren. Das Ziel des Gebots ist Liebe von reinem Herzen, gutem Gewissen und ungefärbtem Glauben. Dabei erzählt Paulus seine eigene Geschichte: Er war ein Lästerer und Verfolger, hat aber Barmherzigkeit erfahren, als Beispiel für die Geduld Christi mit denen, die nach ihm glauben würden. Das Kapitel endet mit dem Auftrag, den guten Kampf zu kämpfen.",
      },
      {
        range: "2-3",
        chapter: 2,
        title: "In der Gemeinde",
        text: "Zuerst das Gebet: für alle Menschen, auch für Könige und Obrigkeit, weil Gott will, dass allen Menschen geholfen werde. Dann folgen Richtlinien für Männer und Frauen in der Versammlung, über die die Ausleger bis heute verschieden denken. Kapitel 3 nennt die Anforderungen an Aufseher und Diakone und endet mit der Gemeinde als Pfeiler und Grundfeste der Wahrheit und einem kurzen Christusbekenntnis.",
      },
      {
        range: "4-5",
        chapter: 4,
        title: "Timotheus selbst",
        text: "Paulus warnt vor einer Lehre, die Ehe und Speisen verbietet, obwohl alles, was Gott geschaffen hat, gut ist, wenn es mit Danksagung empfangen wird. Timotheus soll sich in der Gottseligkeit üben, ein Vorbild sein und mit Lesen, Ermahnen und Lehren fortfahren. Kapitel 5 gibt Richtlinien für den Umgang mit Alten und Jungen, die Sorge für Witwen und für Ehre und Zucht der Ältesten.",
      },
      {
        range: "6",
        chapter: 6,
        title: "Geld und Gottseligkeit",
        text: "Sklaven werden aufgerufen, ihre Herren zu ehren, damit die Lehre nicht verlästert wird. Dann entlarvt Paulus, wer die Frömmigkeit als Gewinnquelle ansieht. Genügsamkeit ist der wahre Gewinn, denn wir haben nichts in die Welt gebracht und können nichts hinausnehmen. Timotheus soll die Liebe zum Geld fliehen, das ewige Leben ergreifen und das ihm anvertraute Gut bewahren.",
      },
    ],
    themes: [
      {
        title: "Gesunde Lehre",
        text: "Der Ausdruck „heilsame Lehre“, also gesunde Lehre (1,10), ist kennzeichnend für die Pastoralbriefe. Lehre ist nicht unverbindlich: Was du glaubst, macht geistlich gesund oder krank. Darum soll Timotheus Irrlehrern widersprechen und auf sich selbst und die Lehre achthaben, denn so rettet er sich selbst und die, die ihn hören (4,16).",
      },
      {
        title: "Das Haus Gottes",
        text: "Paulus schreibt, damit Timotheus weiß, wie man im Haus Gottes, der Gemeinde des lebendigen Gottes, wandeln soll (3,15). Gebet, Amt, Sorge für Witwen und Achtung vor den Alten gehören zur Ordnung dieser Gemeinschaft. Ordnung dient hier der Wahrheit und den Schwachen, nicht der Macht weniger.",
      },
      {
        title: "Ein Mittler",
        text: "Mitten in praktischen Anweisungen steht ein Kernsatz des Neuen Testaments: „es ist ein Gott und ein Mittler zwischen Gott und den Menschen, nämlich der Mensch Christus Jesus, der sich selbst gegeben hat für alle zur Erlösung“ (2,5-6). Zusammen mit 1,15 zeigt das, dass die Gemeindeordnung auf dem Evangelium ruht.",
      },
    ],
    passages: [
      {
        ref: "1 Timotheüs 1:15",
        chapter: 1,
        title: "Ein teuer wertes Wort",
        text: "Paulus schreibt, „daß Christus Jesus gekommen ist in die Welt, die Sünder selig zu machen, unter welchen ich der vornehmste bin“ (1,15).",
      },
      {
        ref: "1 Timotheüs 2:1-6",
        chapter: 2,
        title: "Gebet für alle Menschen",
        text: "Fürbitte für die Obrigkeit, weil Gott will, dass allen Menschen geholfen werde, und weil es einen Mittler gibt.",
      },
      {
        ref: "1 Timotheüs 3:1-13",
        chapter: 3,
        title: "Aufseher und Diakone",
        text: "Eine Liste von Anforderungen, die vor allem Charakter, Familie und Verlässlichkeit betreffen und kaum die Begabung.",
      },
      {
        ref: "1 Timotheüs 3:16",
        chapter: 3,
        title: "Das Geheimnis der Gottseligkeit",
        text: "Ein kurzes Bekenntnis in sechs Zeilen: offenbart im Fleisch, gerechtfertigt im Geist, aufgenommen in die Herrlichkeit.",
      },
      {
        ref: "1 Timotheüs 4:12",
        chapter: 4,
        title: "Niemand verachte deine Jugend",
        text: "Timotheus soll ein Vorbild sein im Wort, im Wandel, in der Liebe, im Geist, im Glauben und in der Keuschheit.",
      },
      {
        ref: "1 Timotheüs 6:6-12",
        chapter: 6,
        title: "Gottselig und genügsam",
        text: "Genügsamkeit als Gewinn, die Warnung vor Geldgier und der Aufruf, den guten Kampf des Glaubens zu kämpfen.",
      },
    ],
    inScripture: [
      "Timotheus kommt im Neuen Testament oft vor. Apostelgeschichte 16 erzählt, wie Paulus ihn in Lystra mitnahm, und er steht als Mitabsender über sechs Paulusbriefen. Paulus schickte ihn nach Korinth, Thessalonich und Philippi. Dieser Brief zeigt, wie das Werk vom Apostel an die nächste Generation übergeht.",
      "Paulus gebraucht auch das Alte Testament. Dass man einem dreschenden Ochsen nicht das Maul verbinden soll (5,18), stammt aus 5. Mose 25,4, und die Regel von zwei oder drei Zeugen (5,19) aus 5. Mose 19,15. Im selben Vers wie der Ochse führt er als Schrift auch ein Wort an, das in Lukas 10,7 steht: „Ein Arbeiter ist seines Lohnes wert.“ Der Mittelpunkt bleibt Christus, der in die Welt kam, die Sünder selig zu machen.",
    ],
    readingTip:
      "Lies den Brief mit der Frage aus 3,15 im Sinn: Wie lebt eine Gemeinde als Haus Gottes? Markiere die kurzen Bekenntnisse (1,15; 2,5-6; 3,16) und sieh, wie sie die praktischen Anweisungen tragen. Lies die umstrittenen Abschnitte über Männer und Frauen in ihrem Zusammenhang und neben anderen Texten, und vergleiche die Anforderungen an Amtsträger mit Titus 1.",
    related: [
      { slug: "2-timotheus", reason: "Der letzte Brief des Paulus an denselben Timotheus, kurz vor seinem Tod geschrieben." },
      { slug: "titus", reason: "Ein verwandter Brief mit denselben Fragen zu Ältesten und gesunder Lehre, für Kreta." },
      { slug: "handelingen", reason: "Die Kapitel 16 und 20 erzählen von Timotheus und von den Ältesten in Ephesus." },
    ],
  },
  {
    slug: "2-timotheus",
    aboutAnswer:
      "Der 2. Timotheusbrief ist der letzte Brief des Paulus, in Gefangenschaft kurz vor seinem Tod geschrieben. Er spornt Timotheus an, sich nicht zu schämen, dem Evangelium treu zu bleiben, im Leiden auszuharren und das Wort zu predigen.",
    author: {
      answer:
        "Der Brief stellt sich als Abschiedsbrief des Paulus vor (1,1; 4,6-8). So hat ihn die Kirche gelesen; wie bei den anderen Pastoralbriefen zweifeln viele moderne Wissenschaftler an der Verfasserschaft des Paulus.",
      detail:
        "Gerade dieser Brief ist voller persönlicher Einzelheiten, die sich schwer als erfunden lesen lassen: der Reisemantel, der in Troas bei Karpus blieb, die Bücher und Pergamente, Alexander der Schmied und die Namen derer, die ihn verließen, und derer, die blieben (4,9-21). Deshalb halten auch manche Ausleger, die am 1. Timotheus- und am Titusbrief zweifeln, diesen Brief für echt. Orthodox-protestantische Ausleger lesen alle drei als Schriften des Paulus.",
    },
    date: {
      answer:
        "Wahrscheinlich um 64-67 n. Chr., während der zweiten Gefangenschaft des Paulus in Rom, kurz vor seinem Tod, der Überlieferung nach unter Kaiser Nero. Wer an einen Schüler denkt, datiert den Brief später.",
      detail:
        "Die Umstände sind härter als in der Gefangenschaft am Ende der Apostelgeschichte, als Paulus in einer gemieteten Wohnung Besuch empfangen durfte (Apostelgeschichte 28,30). Jetzt liegt er in Banden wie ein Übeltäter (2,9), bei seiner ersten Verantwortung stand ihm niemand bei (4,16), und er erwartet, dass das Ende nahe ist (4,6). Seit dem Brand Roms im Jahr 64 wurden die Christen dort verfolgt. Timotheus war vermutlich noch in Ephesus (vergleiche 1,18 und 4,19).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Schäme dich nicht",
        text: "Paulus denkt dankbar an den Glauben, der zuerst in Timotheus' Großmutter Lois und seiner Mutter Eunike wohnte. Er erinnert ihn an die Gabe, die er empfangen hat, und an den Geist der Kraft, der Liebe und der Zucht. Er soll sich des Zeugnisses nicht schämen, denn Christus hat dem Tod die Macht genommen. Phygelus und Hermogenes, die sich abwandten, steht Onesiphorus gegenüber, der Paulus in Rom eifrig suchte.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Durchhalten",
        text: "Was Timotheus von Paulus gehört hat, soll er treuen Menschen anvertrauen, die auch andere lehren können. Er soll leiden wie ein Soldat, nach den Regeln kämpfen wie ein Sportler und geduldig arbeiten wie ein Bauer und daran denken, dass Jesus Christus von den Toten auferstanden ist. Das Kapitel enthält ein gewisslich wahres Wort über Sterben und Leben mit Christus und warnt vor Wortgezänk und losem Geschwätz.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Schwere Zeiten",
        text: "In den letzten Tagen werden die Menschen sich selbst lieben, mit dem Schein eines gottseligen Wesens ohne dessen Kraft. Dem stellt Paulus seinen eigenen Weg gegenüber: Lehre, Lebensweise, Geduld und Verfolgungen in Antiochia, Ikonion und Lystra. Timotheus soll bei dem bleiben, was er von Kind auf kennt: der heiligen Schrift, die ihn unterweisen kann zur Seligkeit durch den Glauben an Christus Jesus.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Vermächtnis",
        text: "Mit einem feierlichen Auftrag ruft Paulus Timotheus auf, das Wort zu predigen, zur Zeit und zur Unzeit, auch wenn Menschen die heilsame Lehre nicht mehr ertragen. Paulus selbst wird schon geopfert, doch die Krone der Gerechtigkeit liegt für ihn bereit. Der Brief endet mit Reiseplänen, Warnungen und Grüßen und mit der Gewissheit, dass der Herr ihn bewahren wird für sein himmlisches Reich.",
      },
    ],
    themes: [
      {
        title: "Das anvertraute Gut bewahren",
        text: "Paulus spricht von dem guten Gut, das Timotheus durch den Heiligen Geist bewahren soll (1,14): das Evangelium, wie es ihm überliefert ist. Dieses Gut soll an treue Menschen weitergegeben werden (2,2). So entsteht eine Kette der Generationen, von Paulus über Timotheus zu anderen, bis heute.",
      },
      {
        title: "Leiden für das Evangelium",
        text: "Das Leiden klingt durch den ganzen Brief. Paulus leidet selbst (1,12; 2,9) und bittet Timotheus, mitzuleiden (2,3). „Und alle, die gottselig leben wollen in Christo Jesu, müssen Verfolgung leiden“ (3,12). Leiden ist hier kein Zeichen des Scheiterns, sondern der gewöhnliche Weg derer, die Christus folgen.",
      },
      {
        title: "Die Schrift, von Gott eingegeben",
        text: "In 3,15-17 legt Paulus das Fundament unter alles. Die Schrift kommt von Gott und unterweist zur Seligkeit durch den Glauben an Christus. Sie dient dazu, zu lehren und zu korrigieren, damit der Mensch Gottes zu allem guten Werk geschickt ist. Was Timotheus predigen soll, ist darum nicht seine eigene Meinung.",
      },
    ],
    passages: [
      {
        ref: "2 Timotheüs 1:7",
        chapter: 1,
        title: "Kein Geist der Furcht",
        text: "Gott hat uns nicht den Geist der Furcht gegeben, sondern der Kraft, der Liebe und der Zucht: Ermutigung für einen schüchternen Mitarbeiter.",
      },
      {
        ref: "2 Timotheüs 2:1-7",
        chapter: 2,
        title: "Drei Bilder des Ausharrens",
        text: "Der Soldat, der seinem Feldherrn gefallen will, der Sportler, der nach den Regeln kämpft, der Bauer, der erst arbeitet und dann erntet.",
      },
      {
        ref: "2 Timotheüs 2:15",
        chapter: 2,
        title: "Das Wort recht teilen",
        text: "Ein Arbeiter, der sich nicht zu schämen braucht und das Wort der Wahrheit unverfälscht und sorgfältig auslegt.",
      },
      {
        ref: "2 Timotheüs 3:14-17",
        chapter: 3,
        title: "Von Kind auf die Schrift",
        text: "Was Timotheus von klein auf gelernt hat, ist Gottes eigenes Wort und unterweist zur Seligkeit durch den Glauben an Christus.",
      },
      {
        ref: "2 Timotheüs 4:6-8",
        chapter: 4,
        title: "Den guten Kampf gekämpft",
        text: "Paulus blickt zurück auf sein Leben und voraus auf die Krone, die der Herr ihm und allen, die seine Erscheinung lieb haben, geben wird.",
      },
      {
        ref: "2 Timotheüs 4:16-18",
        chapter: 4,
        title: "Verlassen, aber nicht allein",
        text: "Bei seiner Verteidigung ließen alle Paulus im Stich, aber der Herr stand ihm bei und stärkte ihn.",
      },
    ],
    inScripture: [
      "Wer den 2. Timotheusbrief liest, hört die Abschiedsrede des Paulus an die Ältesten von Ephesus nachklingen (Apostelgeschichte 20,17-38): Auch dort blickt er auf seinen Lauf zurück, warnt vor Wölfen und übergibt die Gemeinde. Es ist die letzte Stimme des Paulus im Neuen Testament, und viele Menschen aus der Apostelgeschichte und den Briefen tauchen noch einmal auf, etwa Lukas, Markus, Tychikus und Erastus.",
      "Das Vermächtnis reiht sich ein in andere Abschiedsworte der Schrift, etwa die des Mose an Josua und Davids an Salomo: Sei stark und halte an Gottes Wort fest. Das Fundament ist Jesus Christus, aus dem Samen Davids, auferweckt von den Toten (2,8), der dem Tod die Macht genommen und Leben und unvergängliches Wesen ans Licht gebracht hat (1,10).",
    ],
    readingTip:
      "Lies diesen Brief als persönlichen Brief eines alten Lehrers an seinen Schüler, nicht als Handbuch. Beginne mit 4,6-22, damit du weißt, in welcher Lage alles geschrieben ist, und lies dann von vorn. Achte auf jedes Mal, wenn Paulus sagt „gedenke“ oder „bleibe“, und auf die Namen: Wer hat ihn verlassen, und wer blieb treu?",
    related: [
      { slug: "1-timotheus", reason: "Der frühere Brief an Timotheus, über die Ordnung in der Gemeinde von Ephesus." },
      { slug: "handelingen", reason: "Kapitel 20 enthält den Abschied des Paulus von den Ältesten in Ephesus." },
      { slug: "filippenzen", reason: "Ebenfalls aus der Gefangenschaft, mit der Abwägung des Paulus zwischen Leben und Sterben." },
    ],
  },
  {
    slug: "titus",
    aboutAnswer:
      "Der Titusbrief ist ein kurzer Brief des Paulus an seinen Mitarbeiter auf Kreta. Er handelt vom Einsetzen von Ältesten, vom Widerstand gegen Irrlehrer und von einem Leben, das zur gesunden Lehre passt, gegründet in der Gnade Gottes, die in Christus erschienen ist.",
    author: {
      answer:
        "Dem Brief nach Paulus, der sich „ein Knecht Gottes und ein Apostel Jesu Christi“ nennt (1,1). Wie beim 1. und 2. Timotheusbrief zweifeln viele moderne Wissenschaftler daran und denken an einen späteren Schüler.",
      detail:
        "Die Argumente sind weitgehend dieselben wie bei den anderen Pastoralbriefen: Wortschatz, Gemeindeordnung und Reisen außerhalb der Apostelgeschichte. Diese nennt keine Gemeindegründung auf Kreta; Paulus fuhr dort nur als Gefangener auf dem Weg nach Rom entlang (Apostelgeschichte 27,7-13). Wer an Paulus festhält, geht von einer Missionsreise nach seiner Freilassung aus. Titus selbst kennen wir aus Galater 2 und dem 2. Korintherbrief als verlässlichen Mitarbeiter und unbeschnittenen Griechen.",
    },
    date: {
      answer:
        "Wenn Paulus der Verfasser ist, wahrscheinlich zwischen 62 und 66 n. Chr., nach seiner ersten Gefangenschaft in Rom und ungefähr zur selben Zeit wie der 1. Timotheusbrief. Zu einem späteren Verfasser gehört auch ein späteres Datum.",
      detail:
        "Kreta war eine große Insel mit vielen Städten und einer jüdischen Gemeinschaft; am Pfingsttag waren auch Kreter in Jerusalem (Apostelgeschichte 2,11). Die Gemeinden waren jung und noch ohne feste Leitung. Es gab Lehrer, vor allem aus der Beschneidung, die jüdische Fabeln und Menschengebote verbreiteten und damit schändlichen Gewinn suchten (1,10-14). Am Schluss bittet Paulus Titus, nach Nikopolis zu kommen, wo er überwintern wollte (3,12).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Älteste und Irrlehrer",
        text: "Nach einem ausführlichen Gruß über die Hoffnung des ewigen Lebens erklärt Paulus, warum Titus auf Kreta ist: um in jeder Stadt Älteste einzusetzen. Ein Aufseher soll untadelig sein in Ehe und Familie, gastfrei, besonnen und am verlässlichen Wort festhalten. Das ist nötig, denn es gibt viele Schwätzer und Verführer. Sie sagen, sie kennen Gott, verleugnen ihn aber mit ihren Werken.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Gesunde Lehre für jede Gruppe",
        text: "Titus soll reden, wie es sich nach der heilsamen Lehre ziemt, und das für ältere Männer und Frauen, junge Frauen, junge Männer und Sklaven konkret machen. Er selbst soll ein Vorbild guter Werke sein. Der Grund steht in 2,11-14: Die heilsame Gnade Gottes ist erschienen und erzieht uns, besonnen, gerecht und gottselig zu leben, in Erwartung der Erscheinung des großen Gottes und unsers Heilandes Jesus Christus.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Gute Werke",
        text: "Gläubige sollen der Obrigkeit gehorchen und gegen alle Menschen freundlich sein, denn auch sie waren früher unweise und ungehorsam. Dann erschienen die Freundlichkeit und Leutseligkeit Gottes. Er machte uns selig durch das Bad der Wiedergeburt und Erneuerung des Heiligen Geistes. Wer Gott glaubt, soll sich um gute Werke bemühen, und wer nach einer und noch einer Ermahnung weiter streitet, den soll man meiden.",
      },
    ],
    themes: [
      {
        title: "Die Lehre zieren",
        text: "Titus soll darauf hinwirken, dass die Lehre Gottes geziert wird (2,10): Was die Gemeinde glaubt, soll darin sichtbar werden, wie Menschen zu Hause, bei der Arbeit und in der Gesellschaft leben. Umgekehrt verleugnet, wer schlecht lebt, Gott mit seinen Werken (1,16). Bekennen und Tun lassen sich hier nicht trennen.",
      },
      {
        title: "Gnade, die erzieht",
        text: "In 2,11-14 ist Gnade nicht nur Vergebung, sondern auch eine Lehrmeisterin. Sie lehrt, Nein zu sagen zu Gottlosigkeit und weltlichen Lüsten und Ja zu einem besonnenen, gerechten und gottseligen Leben. Christus gab sich selbst, um sich ein Volk zu reinigen, das fleißig ist zu guten Werken (2,14).",
      },
      {
        title: "Durch Barmherzigkeit gerettet",
        text: "Titus 3,4-7 fasst das Evangelium in einem langen Satz zusammen. Gott hat uns nicht wegen unserer eigenen gerechten Werke gerettet, sondern aus Barmherzigkeit: durch die Wiedergeburt und Erneuerung durch den Heiligen Geist. Durch seine Gnade gerechtfertigt, werden wir Erben des ewigen Lebens (3,7).",
      },
    ],
    passages: [
      {
        ref: "Titus 1:5-9",
        chapter: 1,
        title: "Älteste in jeder Stadt",
        text: "Die Anforderungen an Älteste und Aufseher, mit Gewicht auf Charakter, Familie und Treue zum Wort.",
      },
      {
        ref: "Titus 1:12-13",
        chapter: 1,
        title: "Ein Dichter aus Kreta",
        text: "Paulus führt einen eigenen Propheten der Kreter über sein Volk an und nennt dieses Zeugnis wahr.",
      },
      {
        ref: "Titus 2:11-14",
        chapter: 2,
        title: "Die Gnade ist erschienen",
        text: "Gnade, die lehrt, wie man leben soll, in Erwartung der Erscheinung des großen Gottes und Heilandes Jesus Christus.",
      },
      {
        ref: "Titus 3:3-7",
        chapter: 3,
        title: "Das Bad der Wiedergeburt",
        text: "Von Torheit und Hass zur Rettung durch Gottes Leutseligkeit, Wiedergeburt und den reichlich ausgegossenen Geist.",
      },
    ],
    inScripture: [
      "Neben den 1. Timotheusbrief gelegt, zeigen sich die Anforderungen an Älteste eng verwandt (1. Timotheus 3), doch die Lage ist anders: Auf Kreta musste alles erst beginnen. Titus kennen wir aus Galater 2,1-3, wo er als unbeschnittener Grieche mit Paulus nach Jerusalem geht, und aus 2. Korinther 7 und 8, wo er zwischen Paulus und der Gemeinde in Korinth vermittelt und die Sammlung begleitet.",
      "In 2,13 wird Jesus Christus, so wie viele Ausleger den Satz lesen, der große Gott und Heiland genannt. Zusammen mit 3,4-7, wo Gott der Vater, Jesus Christus und der Heilige Geist in einem Atemzug genannt werden, macht das den Brief trotz seines praktischen Charakters zu einem wichtigen Zeugnis über Christus und die Rettung aus Gnade, wie Paulus sie auch im Römerbrief und in Epheser 2 auslegt.",
    ],
    readingTip:
      "Den Titusbrief liest du in zehn Minuten. Lies ihn zweimal: zuerst, um die Aufträge je Gruppe zu sehen, dann mit Blick auf die Gründe dahinter, oft eingeleitet mit „auf daß“ oder „denn“. Lies zum Schluss 2,11-14 und 3,4-7 hintereinander; diese beiden kurzen Zusammenfassungen des Evangeliums tragen den ganzen Brief.",
    related: [
      { slug: "1-timotheus", reason: "Dieselben Fragen zu Ältesten und Irrlehre, ausgeführt für die Gemeinde in Ephesus." },
      { slug: "galaten", reason: "Titus als unbeschnittener Grieche in Jerusalem, und Gnade statt Werke des Gesetzes." },
      { slug: "efeziers", reason: "Kapitel 2 über die Rettung aus Gnade und gute Werke als Ziel." },
    ],
  },
  {
    slug: "filemon",
    aboutAnswer:
      "Der Philemonbrief ist ein persönlicher Brief des Paulus an Philemon, einen Christen, der vermutlich in Kolossä lebte. Paulus bittet ihn, seinen entlaufenen Sklaven Onesimus, der zum Glauben gekommen ist, wieder aufzunehmen, nicht mehr nur als Sklaven, sondern als geliebten Bruder.",
    author: {
      answer:
        "Paulus, der sich hier „der Gebundene Christi Jesu“ nennt, zusammen mit Timotheus (1,1). Dass Paulus diesen Brief geschrieben hat, erkennen so gut wie alle an.",
      detail:
        "Der Brief ist so persönlich und so wenig lehrhaft, dass niemand einen Grund sieht, ihn jemand anderem zuzuschreiben. Mindestens einen Teil schreibt Paulus mit eigener Hand, wie sein Schuldschein in Vers 19 zeigt. Gerichtet ist der kurze Brief an Philemon, aber auch an Appia, Archippus und die Gemeinde, die sich in seinem Haus versammelt. So wird eine private Sache auch zu einer Sache der Gemeinde.",
    },
    date: {
      answer:
        "Wahrscheinlich um 60-62 n. Chr., während der Gefangenschaft des Paulus in Rom und zur selben Zeit wie der Kolosserbrief. Manche Ausleger denken an eine frühere Haft in Ephesus, das viel näher bei Kolossä lag.",
      detail:
        "Sklaverei war im Römischen Reich allgegenwärtig, und ein entlaufener Sklave riskierte schwere Strafen. Wie Onesimus zum gefangenen Paulus kam, erzählt der Brief nicht; vielleicht suchte er ihn gezielt als Vermittler auf. Philemon war durch Paulus zum Glauben gekommen (Vers 19) und öffnete sein Haus für die Gemeinde. Der Brief ging vermutlich mit Tychikus und Onesimus mit, zusammen mit dem Brief an die Kolosser (Kolosser 4,7-9).",
    },
    structure: [
      {
        range: "Verse 1-7",
        chapter: 1,
        title: "Gruß und Dank",
        text: "Paulus nennt sich hier nicht Apostel, sondern Gebundener Jesu Christi. Er grüßt Philemon, Appia, Archippus und die Gemeinde in Philemons Haus. Dann dankt er Gott für Philemons Liebe und Glauben und bittet, dass die Gemeinschaft seines Glaubens kräftig wird. Die Herzen der Heiligen sind durch Philemon erquickt, schreibt er, und dieses Wort „erquicken“ kehrt später im Brief wieder.",
      },
      {
        range: "Verse 8-16",
        chapter: 1,
        title: "Das Eintreten für Onesimus",
        text: "Paulus könnte befehlen, bittet aber lieber. Er nennt Onesimus seinen Sohn, den er in seinen Banden gezeugt hat, und spielt mit dessen Namen: weiland unnütz, nun aber wohl nütze. Er hätte ihn gern bei sich behalten, will aber nichts ohne Philemons Zustimmung tun. Vielleicht, sagt er vorsichtig, war Onesimus eine kurze Zeit fort, um für immer zurückzukommen, als Bruder.",
      },
      {
        range: "Verse 17-22",
        chapter: 1,
        title: "Das rechne mir zu",
        text: "Wenn Philemon Paulus als Gefährten ansieht, soll er Onesimus aufnehmen wie Paulus selbst. Hat Onesimus ihm Schaden getan oder ist er ihm etwas schuldig, soll Philemon es Paulus anrechnen. Paulus bürgt mit eigener Hand für die Schuld und erinnert dezent daran, was Philemon ihm selbst schuldet. Er bittet schon einmal, ihm eine Herberge zu bereiten.",
      },
      {
        range: "Verse 23-25",
        chapter: 1,
        title: "Grüße",
        text: "Epaphras, der Mitgefangene des Paulus, lässt grüßen, zusammen mit Markus, Aristarch, Demas und Lukas. Es sind großenteils dieselben Namen wie am Schluss des Kolosserbriefs. Der Brief endet mit dem Wunsch, dass die Gnade des Herrn Jesus Christus mit ihrem Geist sei.",
      },
    ],
    themes: [
      {
        title: "Bruderschaft, die Verhältnisse ändert",
        text: "Paulus schafft die Sklaverei nicht mit einem Federstrich ab, stellt ihr aber etwas entgegen, das sie von innen aushöhlt: Onesimus kommt als geliebter Bruder zurück, sowohl nach dem Fleisch als auch in dem Herrn (Vers 16). Wer einander so aufnimmt, kann das alte Verhältnis nicht unverändert fortsetzen.",
      },
      {
        title: "Bitten statt befehlen",
        text: "Paulus hat die Vollmacht zu gebieten, setzt aber auf die Liebe (Vers 8-9). Er will, dass das Gute freiwillig geschieht und nicht aus Zwang (Vers 14). So zeigt er, wie geistliche Autorität in der Gemeinde wirkt: überzeugen und vertrauen, nicht auferlegen.",
      },
      {
        title: "Für einen anderen einstehen",
        text: "„Das rechne mir zu“ (Vers 18): Paulus nimmt die Schuld eines anderen auf sich, damit dieser aufgenommen werden kann. Die Reformatoren sahen darin ein Bild für das, was Christus tut. Luther schrieb, wir alle seien Onesimusse: Christus tritt für uns beim Vater ein und nimmt unsere Schuld auf sich.",
      },
    ],
    passages: [
      {
        ref: "Filémon 1:4-7",
        chapter: 1,
        title: "Dank für Philemon",
        text: "Paulus dankt für Philemons Liebe und Glauben, durch die die Herzen der Heiligen erquickt worden sind.",
      },
      {
        ref: "Filémon 1:10-11",
        chapter: 1,
        title: "Weiland unnütz, nun nütze",
        text: "Ein Wortspiel mit dem Namen Onesimus: Wer erst eine Last war, ist durch das Evangelium wirklich nützlich geworden.",
      },
      {
        ref: "Filémon 1:15-16",
        chapter: 1,
        title: "Mehr als ein Knecht",
        text: "Vielleicht war er darum eine Zeit lang fort, um nun für immer zurück zu sein, als geliebter Bruder.",
      },
      {
        ref: "Filémon 1:18-19",
        chapter: 1,
        title: "Das rechne mir zu",
        text: "Paulus setzt mit eigener Hand seinen Namen unter die Schuld des Onesimus und verspricht, sie zu bezahlen.",
      },
    ],
    inScripture: [
      "Der Philemonbrief gehört zum Kolosserbrief: dieselben Absender, dieselben Grüße und Onesimus, der in Kolosser 4,9 ein getreuer und lieber Bruder heißt. Was Paulus in Kolosser 3,11 und Galater 3,28 allgemein sagt, dass in Christus nicht Knecht noch Freier ist, wird hier in einem Haushalt durchgespielt. Die Regeln für Sklaven und Herren in Kolosser 3,22-4,1 bekommen in diesem Brief ein Gesicht.",
      "Schon das Alte Testament kannte Schutz für einen geflohenen Sklaven: 5. Mose 23 verbietet, ihn seinem Herrn auszuliefern. Das tiefste Bild in diesem Brief ist jedoch Christus, der für Schuldige einsteht. Onesimus wird auf Rechnung eines anderen aufgenommen, so wie Sünder um Christi willen angenommen werden.",
    ],
    readingTip:
      "Lies den Philemonbrief laut, als würdest du ihn in der Hausgemeinde vorlesen hören, mit Philemon und Onesimus beide im Raum. Dann spürst du, wie feinfühlig Paulus schreibt. Lies danach Kolosser 4,7-18, um die Menschen rund um den Brief kennenzulernen, und achte darauf, wie oft Paulus Philemon Raum lässt, selbst zu entscheiden.",
    related: [
      { slug: "colossenzen", reason: "Der Brief an die Gemeinde in derselben Stadt, mit denselben Boten und Grüßen." },
      { slug: "galaten", reason: "In Christus ist nicht Knecht noch Freier: der Grundsatz hinter diesem Brief." },
      { slug: "3-johannes", reason: "Noch ein kurzer persönlicher Brief über Gastfreundschaft und Aufgenommenwerden." },
    ],
  },
];
