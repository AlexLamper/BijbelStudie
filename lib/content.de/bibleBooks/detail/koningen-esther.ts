import type { BookDetail } from "../../../content/bibleBooks/types";

/** 1. Könige bis Ester. Page-only content, see BookDetail in ../types. */
export const DETAIL_KONINGEN_ESTHER: BookDetail[] = [
  {
    slug: "1-koningen",
    aboutAnswer:
      "Im 1. Buch der Könige geht es um die Blütezeit Salomos und den Bau des Tempels in Jerusalem und um die Teilung des Reiches, die darauf folgt. In der zweiten Hälfte steht der Prophet Elia König Ahab und dem Baalsdienst gegenüber.",
    author: {
      answer:
        "Das Buch nennt seinen Verfasser nicht. Die jüdische Tradition (der Talmud) schreibt die Königsbücher dem Propheten Jeremia zu; viele Ausleger sprechen vorsichtiger von einem unbekannten prophetischen Geschichtsschreiber aus der Zeit des Exils.",
      detail:
        "Der Verfasser arbeitete mit Quellen, die er selbst nennt, etwa der Chronik von Salomo (11,41) und der Chronik der Könige Israels und Judas (14,19.29). Sein Maßstab ist immer derselbe: Diente der König dem HERRN allein, oder ließ er die Götzen und die Höhen stehen? Weil dieser Maßstab so eng an das 5. Buch Mose anschließt, sprechen Forscher oft von deuteronomistischer Geschichtsschreibung. Wer auch immer der Verfasser war, er schrieb als Prophet und nicht als Hofchronist.",
    },
    date: {
      answer:
        "Die beiden Königsbücher bekamen ihre Endgestalt im babylonischen Exil, nach 561 v. Chr., dem Jahr, in dem König Jojachin freigelassen wurde. Die Ereignisse im 1. Buch umfassen grob die Jahre 970 bis 850 v. Chr.",
      detail:
        "Die ersten Leser saßen in Babel, ohne Tempel und ohne König. Für sie war dieses Buch keine Sehnsucht nach früher, sondern eine Erklärung: Wie konnte das Reich Salomos so tief fallen? Die Antwort liegt nicht in der Macht Assyriens oder Babels, sondern in der Untreue von Königen und Volk. Dennoch hält das Buch die Hoffnung offen. Salomos Gebet bei der Einweihung rechnet schon mit Verbannten, die in einem fernen Land umkehren und zu diesem Ort hin beten (8,46-50).",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "Salomo",
        text: "Salomo besteigt nach einem Machtkampf mit seinem Bruder Adonia den Thron und bittet in Gibeon um Weisheit, das Volk zu richten. Diese Weisheit zeigt sich bei zwei Frauen und einem Kind, sein Reichtum beim Besuch der Königin von Saba. Das Herz des Blocks ist der Tempel: sieben Jahre Bauzeit, die Lade im Allerheiligsten und ein Gebet, das auch den Fremden einschließt. Doch im Alter neigen seine vielen Frauen sein Herz anderen Göttern zu.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "Die Reichsteilung",
        text: "Rehabeam weigert sich, die schweren Lasten seines Vaters zu erleichtern, und hört auf seine jungen Ratgeber. Zehn Stämme gehen mit Jerobeam eigene Wege, der in Dan und Bethel Altäre baut, um sein Volk von Jerusalem fernzuhalten. Danach folgen im Norden kurze Regierungen aufeinander, mit Verschwörungen und Morden, bis Omri die Stadt Samaria gründet und sein Sohn Ahab König wird.",
      },
      {
        range: "17-19",
        chapter: 17,
        title: "Elia",
        text: "Unangekündigt steht Elia vor Ahab und sagt eine Dürre an. Gott versorgt ihn durch Raben am Bach Krith und durch eine heidnische Witwe in Zarpath, deren Sohn er aus dem Tod zurückbekommt. Auf dem Karmel fällt das Feuer des HERRN, doch kurz darauf flieht Elia vor Isebel. Am Horeb bekommt er keinen Vorwurf, sondern Brot, Ruhe, ein stilles, sanftes Sausen und einen neuen Auftrag.",
      },
      {
        range: "20-22",
        chapter: 20,
        title: "Ahab",
        text: "Ahab gewinnt zwei Schlachten gegen Benhadad von Syrien, lässt ihn aber zu eigenen Bedingungen ziehen. Wegen des Weinbergs Naboths lässt Isebel einen Unschuldigen steinigen, und Elia kündigt das Gericht an; weil Ahab sich demütigt, bekommt er Aufschub. Im letzten Kapitel sagt Micha, der Sohn Jimlas, als einziger Prophet die Wahrheit. Ahab verkleidet sich in der Schlacht und wird doch von einem Pfeil getroffen, der aufs Geratewohl abgeschossen war.",
      },
    ],
    themes: [
      {
        title: "Weisheit als Gabe Gottes",
        text: "Salomos Weisheit ist eine Gabe, im Gebet erbeten (3,9-12), die in der Rechtsprechung, in der Verwaltung und in der Kenntnis von Pflanzen und Tieren sichtbar wird (Kapitel 4). Tragisch ist, dass derselbe weise König sein Herz wegziehen lässt (11,4). Weisheit bewahrt nur, wer weiter den HERRN fürchtet.",
      },
      {
        title: "Gott wohnt bei seinem Volk",
        text: "Der Tempel ist der Mittelpunkt des Buches. Salomo weiß, dass aller Himmel Himmel Gott nicht fassen kann (8,27), und doch verheißt Gott, dass sein Name, seine Augen und sein Herz bei diesem Haus sein werden (9,3). Diese Nähe ist Gnade, aber keine Garantie: Wer anderen Göttern dient, verliert auch den Tempel (9,6-9).",
      },
      {
        title: "Der HERR allein",
        text: "Auf dem Karmel fragt Elia, wie lange das Volk noch auf beide Seiten hinkt (18,21). Diese Frage durchzieht das ganze Buch: die Kälber Jerobeams, der Baal Isebels, die Höhen in Juda. Gott lässt sich nicht teilen, und er behält in Israel siebentausend übrig, deren Knie sich nicht vor Baal gebeugt haben (19,18).",
      },
    ],
    passages: [
      {
        ref: "1 Koningen 3",
        chapter: 3,
        title: "Salomo bittet um Weisheit",
        text: "Ein Traum in Gibeon, ein bescheidenes Gebet und gleich darauf das Urteil über das Kind zweier Frauen.",
      },
      {
        ref: "1 Koningen 8",
        chapter: 8,
        title: "Die Einweihung des Tempels",
        text: "Die Wolke erfüllt das Haus, und Salomo betet für Sünde, Dürre, Krieg, Exil und sogar für den Fremden.",
      },
      {
        ref: "1 Koningen 12",
        chapter: 12,
        title: "Das Reich zerreißt",
        text: "Ein König, der nicht hören will, und ein neuer König, der in Dan und Bethel goldene Kälber aufstellt.",
      },
      {
        ref: "1 Koningen 17",
        chapter: 17,
        title: "Die Witwe von Zarpath",
        text: "Ein Mehltopf, der nicht leer wird, und ein Ölkrug, dem nichts mangelt, bei einer heidnischen Frau außerhalb Israels.",
      },
      {
        ref: "1 Koningen 18",
        chapter: 18,
        title: "Elia auf dem Karmel",
        text: "Vierhundertfünfzig Propheten Baals gegen einen Propheten des HERRN, und Feuer vom Himmel auf einen durchnässten Altar.",
      },
      {
        ref: "1 Koningen 19",
        chapter: 19,
        title: "Das stille, sanfte Sausen",
        text: "Nach Sturm, Erdbeben und Feuer kommt Gott in der Stille zu einem erschöpften Elia am Horeb.",
      },
    ],
    inScripture: [
      "Das 1. Buch der Könige setzt das 2. Buch Samuel fort und zeigt, was aus Gottes Verheißung an David wird (2. Samuel 7). Salomos Tempel vollendet eine Linie, die bei der Stiftshütte im 2. Buch Mose begann. Die Chronik erzählt dieselbe Zeit später neu, für die Menschen, die aus Babel zurückgekehrt waren.",
      "Auch das Neue Testament greift oft auf dieses Buch zurück. Jesus sagt, dass hier mehr ist als Salomo (Matthäus 12,42), und spricht von seinem Leib als dem Tempel (Johannes 2,19-21). Er verweist auf die Witwe von Zarpath, um zu zeigen, dass Gottes Gnade auch außerhalb Israels wirkt (Lukas 4,25-26). Jakobus nennt Elia einen Menschen gleich wie wir, dessen Gebet erhört wurde (Jakobus 5,17-18), und auf dem Berg der Verklärung steht Elia neben Jesus.",
    ],
    readingTip:
      "Lies das 1. Buch der Könige mit einem Stift in der Hand und notiere bei jedem König zweierlei: wie lange er regierte und welches Urteil der Verfasser über ihn fällt. So entsteht das Muster des Buches ganz von selbst. Die Kapitel 17 bis 19 lies dagegen am Stück: Die Erzählungen über Elia bilden eine zusammenhängende Geschichte und wirken so am besten.",
    related: [
      { slug: "2-samuel", reason: "Die Vorgeschichte: David und die Verheißung eines Hauses, das ewig bestehen wird." },
      { slug: "2-koningen", reason: "Die Fortsetzung: Elisa, der Fall Samarias und schließlich der Jerusalems." },
      { slug: "2-kronieken", reason: "Salomo und die Könige Judas, neu erzählt für die Heimkehrer aus dem Exil." },
    ],
  },
  {
    slug: "2-koningen",
    aboutAnswer:
      "Im 2. Buch der Könige geht es um die letzten Jahrhunderte der Königreiche Israel und Juda: die Wunder Elisas, den Fall Samarias 722 v. Chr., die Reformen Hiskias und Josias und die Zerstörung Jerusalems durch Babel.",
    author: {
      answer:
        "Auch dieses Buch nennt keinen Verfasser; es bildete ursprünglich mit dem 1. Buch der Könige eine Einheit. Die jüdische Tradition nennt Jeremia, andere denken an einen unbekannten prophetischen Geschichtsschreiber aus dem Exil.",
      detail:
        "Die große Übereinstimmung zwischen 2. Könige 24-25 und Jeremia 52 zeigt, wie nah das Buch dem Kreis um Jeremia steht. Zugleich verweist der Verfasser immer wieder auf ältere Quellen wie die Chronik der Könige Judas und nimmt ausführliche Prophetengeschichten auf. Das Ergebnis ist Geschichtsschreibung mit prophetischem Blick: Über den Ausgang entscheidet nicht, wer militärisch gewann, sondern wie Könige mit Gottes Wort umgingen.",
    },
    date: {
      answer:
        "Das Buch wurde im Exil abgeschlossen: Das letzte Ereignis, das es nennt, ist die Freilassung Jojachins um 561 v. Chr. Es umfasst ungefähr die Zeit von 850 bis 561 v. Chr.",
      detail:
        "Die Leser saßen in Babel oder zwischen den Trümmern Judas. Sie fragten sich, ob Gott sie verlassen hatte oder ob er gegen die Götter Babels machtlos war. Das Buch gibt eine andere Antwort: Das Gericht kam vom HERRN selbst, nach Jahrhunderten der Warnungen durch seine Knechte, die Propheten (17,13). Wer das anerkennt, sieht auch den Lichtstrahl am Schluss: Die Linie Davids lebt noch, am Tisch des Königs von Babel.",
    },
    structure: [
      {
        range: "1-8",
        chapter: 1,
        title: "Elisa",
        text: "Elia wird im Wetter in den Himmel genommen, und Elisa nimmt seinen Mantel auf. Es folgt eine Reihe von Wundern, oft klein und häuslich: Wasser, das gesund wird, ein Ölkrug, der weiterfließt, ein Sohn für eine Frau aus Sunem, eine giftige Suppe, die genießbar wird. Am bekanntesten ist Naeman, der syrische Feldhauptmann, der sich siebenmal im Jordan untertauchen soll. In den Kapiteln 6 und 7 rettet Gott das belagerte Samaria auf eine Weise, die niemand für möglich hielt.",
      },
      {
        range: "9-17",
        chapter: 9,
        title: "Das Ende Israels",
        text: "Im Auftrag Elisas wird Jehu zum König gesalbt. Er rottet das Haus Ahab und den Baalsdienst blutig aus, lässt aber die Kälber Jerobeams stehen. In Juda reißt Athalja die Macht an sich; der kleine Joas wird im Tempel versteckt und später gekrönt. Dann folgen die letzten Könige des Nordens rasch aufeinander, bis Assyrien Samaria einnimmt. Kapitel 17 erklärt ausführlich, warum das geschah.",
      },
      {
        range: "18-20",
        chapter: 18,
        title: "Hiskia",
        text: "Hiskia vertraut dem HERRN wie kein König Judas vor oder nach ihm (18,5). Er zerschlägt sogar die eherne Schlange des Mose, die zu einem Gegenstand der Verehrung geworden war. Als Sanherib Jerusalem bedroht, breitet Hiskia den Drohbrief vor dem HERRN aus, und Jesaja überbringt die Antwort: Der Assyrer wird nicht in die Stadt kommen. Der Block endet mit Hiskias Heilung und einem unklugen Besuch von Gesandten aus Babel.",
      },
      {
        range: "21-25",
        chapter: 21,
        title: "Das Ende Judas",
        text: "Manasse regiert fünfundfünfzig Jahre und macht Juda schlimmer als die Völker, die vor Israel vertrieben wurden. Sein Enkel Josia lässt den Tempel ausbessern, wobei das Gesetzbuch gefunden wird; er zerreißt seine Kleider und führt die gründlichste Reform durch, die Juda je erlebt hat. Dennoch kommt das Gericht. Nebukadnezar belagert Jerusalem, führt Könige und Volk weg und verbrennt den Tempel. Der Schluss nennt die Gnade, die Jojachin in Babel empfängt.",
      },
    ],
    themes: [
      {
        title: "Das Wort des HERRN erfüllt sich",
        text: "Immer wieder vermerkt der Verfasser, dass etwas nach dem Wort des HERRN geschah, das ein Prophet geredet hatte. Die Ankündigungen Elisas treffen ein, ebenso die Gerichtsworte über das Haus Ahab und über Jerusalem (10,10; 24,2). Gottes Wort erweist sich als die eigentliche Triebkraft der Geschichte.",
      },
      {
        title: "Gottes Geduld und sein Gericht",
        text: "Das Gericht kommt nicht plötzlich. Jahrhundertelang sendet Gott Propheten, und Könige, die sich demütigen, bekommen Aufschub, wie Josia (22,18-20). Aber Geduld ist keine Gleichgültigkeit. Die Rechenschaft in 17,7-23 zeigt, dass das Exil die Folge einer langen, bewussten Entscheidung gegen den HERRN war.",
      },
      {
        title: "Gnade für Außenstehende",
        text: "Auffallend viele Wunder gelten Menschen am Rand: der armen Witwe eines Prophetenjüngers, einer Frau aus Sunem, einem syrischen Feind mit Aussatz und vier Aussätzigen, die als Erste die gute Nachricht entdecken (Kapitel 7). Naemans Bekenntnis, dass kein Gott ist in allen Landen außer in Israel (5,15), ist ein Höhepunkt des Buches.",
      },
    ],
    passages: [
      {
        ref: "2 Koningen 2",
        chapter: 2,
        title: "Elias Himmelfahrt",
        text: "Ein feuriger Wagen, ein Wetter und Elisa, der um ein zweifältiges Teil vom Geist seines Meisters bittet.",
      },
      {
        ref: "2 Koningen 5",
        chapter: 5,
        title: "Der Syrer Naeman",
        text: "Ein mächtiger Feldhauptmann lernt, dass Heilung nicht käuflich ist und nicht zu seinen eigenen Bedingungen kommt.",
      },
      {
        ref: "2 Koningen 6",
        chapter: 6,
        title: "Feurige Rosse um Elisa",
        text: "Ein verängstigter Diener sieht nur das feindliche Heer, bis ihm die Augen dafür geöffnet werden, wer bei ihnen ist.",
      },
      {
        ref: "2 Koningen 17",
        chapter: 17,
        title: "Der Fall Samarias",
        text: "Das Nordreich wird nach Assyrien weggeführt, gefolgt von einer langen Erklärung, warum.",
      },
      {
        ref: "2 Koningen 19",
        chapter: 19,
        title: "Hiskias Gebet",
        text: "Ein Drohbrief Sanheribs, im Tempel vor dem HERRN ausgebreitet, und eine Nacht, in der das assyrische Heer geschlagen wird.",
      },
      {
        ref: "2 Koningen 22-23",
        chapter: 22,
        title: "Josia und das Gesetzbuch",
        text: "Ein vergessenes Buch wird wiedergefunden und setzt einen jungen König und ein ganzes Volk in Bewegung.",
      },
    ],
    inScripture: [
      "Das 2. Buch der Könige ist die Zeitleiste unter vielen Prophetenbüchern. Amos und Hosea predigen in den Jahren vor dem Fall Samarias, Jesaja steht Hiskia zur Seite, und Jeremia erlebt die letzten Könige Judas. Das Ende des Buches wird in der Chronik, in Esra und Nehemia wieder aufgenommen.",
      "Im Neuen Testament verweist Jesus auf Naeman als Beleg dafür, dass Gottes Gnade auch Heiden erreicht (Lukas 4,27). Johannes der Täufer kommt im Geist und in der Kraft Elias (Lukas 1,17). Und die dünne Linie Davids, mit der das Buch endet, läuft weiter im Stammbaum in Matthäus 1, wo Jechonja, das ist Jojachin, zwischen der Wegführung nach Babel und der Geburt Christi steht.",
    ],
    readingTip:
      "Lies die Kapitel 1 bis 8 als Sammlung von Geschichten über Elisa und führe ab Kapitel 9 eine einfache Übersicht mit zwei Spalten: Könige Israels und Könige Judas. So verirrst du dich nicht in den Namen, vor allem wenn in beiden Reichen ein Joram und ein Ahasja regieren. Lies bei den Kapiteln 18 bis 20 auch Jesaja 36 bis 39.",
    related: [
      { slug: "1-koningen", reason: "Der Anfang der Geschichte: Salomo, die Reichsteilung und der Prophet Elia." },
      { slug: "jesaja", reason: "Der Prophet an der Seite König Hiskias, mit demselben Bericht über die Belagerung Sanheribs." },
      { slug: "klaagliederen", reason: "Die Trauer um Jerusalem nach der Zerstörung, mit der das 2. Buch der Könige endet." },
    ],
  },
  {
    slug: "1-kronieken",
    aboutAnswer:
      "Im 1. Buch der Chronik geht es um die Wurzeln und den Gottesdienst Israels, erzählt für die Menschen, die aus dem Exil zurückkehrten. Auf neun Kapitel Geschlechtsregister folgt das Königtum Davids, mit dem Gewicht auf der Lade, auf Gottes Bund mit David und auf der Vorbereitung des Tempels.",
    author: {
      answer:
        "Der Verfasser nennt seinen Namen nicht und wird meist der Chronist genannt. Die jüdische Tradition schreibt die Chronik Esra zu, dem Priester und Schriftgelehrten; das ist gut möglich, aber nicht zu beweisen.",
      detail:
        "Das Buch selbst verrät viel über den Verfasser. Er ist im Tempeldienst zu Hause, nennt Leviten, Sänger und Torhüter mit Namen und übernimmt lange Stücke aus den Büchern Samuel und Könige. Außerdem verweist er auf prophetische Quellen wie die Geschichten Samuels, des Sehers, des Propheten Nathan und Gads, des Schauers (29,29). Viele Ausleger denken deshalb an einen Leviten oder Priester aus dem Umfeld des zweiten Tempels. Die Überschneidung zwischen dem Ende der Chronik und dem Anfang Esras passt zu der Tradition, die beide verbindet.",
    },
    date: {
      answer:
        "Die Chronik wurde nach der Rückkehr aus Babel geschrieben, wahrscheinlich im 5. oder 4. Jahrhundert v. Chr. Die Geschlechtsregister reichen bis einige Generationen nach Serubabel (3,19-24).",
      detail:
        "Die Leser wohnten in der kleinen persischen Provinz Juda. Der Tempel stand wieder, doch es gab keinen König aus dem Haus David, und das Land war nur ein Bruchteil von Salomos Reich. Die Geschichte aus den Büchern Samuel und Könige kannten sie schon; was sie brauchten, war eine neue Lesart. Der Chronist zeigt, dass sie die Erben der Verheißungen Gottes sind und dass ein reiner Gottesdienst ihre erste Berufung ist.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Geschlechtsregister",
        text: "Von Adam über Noah und Abraham bis zu den zwölf Söhnen Israels. Juda und Levi bekommen den meisten Raum, weil Königtum und Gottesdienst aus diesen Stämmen kommen. Zwischen den Namen stehen kurze Erzählungen, etwa ein Gebet um Segen in 4,9-10 und ein Sieg nach einem Schrei zu Gott in 5,20. Der Block endet bei den Menschen, die nach dem Exil wieder in Jerusalem wohnten.",
      },
      {
        range: "10-12",
        chapter: 10,
        title: "Von Saul zu David",
        text: "Saul bekommt nur ein Kapitel: seinen Tod auf dem Gebirge Gilboa, mit der Erklärung, dass er sich am HERRN versündigt hatte (10,13-14). Dann wird David in Hebron von ganz Israel zum König gesalbt und nimmt Jerusalem ein. Lange Listen von Helden und Überläufern zeigen, wie breit die Unterstützung für David aus allen Stämmen war.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "Die Lade und die Verheißung",
        text: "Der erste Versuch, die Lade nach Jerusalem zu holen, endet mit dem Tod Usas. Beim zweiten tragen die Leviten die Lade, wie es das Gesetz vorschreibt, und David bestellt Sänger mit einem Lobpsalm (16,8-36). Dann will David Gott ein Haus bauen, doch Gott verheißt David ein Haus: ein Königtum, das ewig bestehen wird.",
      },
      {
        range: "18-29",
        chapter: 18,
        title: "Vorbereitung des Tempels",
        text: "Davids Kriege werden knapp erzählt; er darf den Tempel nicht bauen, weil er viel Blut vergossen hat (22,8). Die Volkszählung bringt eine Plage, und die Tenne Ornans wird zum Platz des Altars. Danach regelt David alles für Salomo: Baumaterial, Priesterabteilungen, Sänger, Torhüter und Verwalter. Das Buch endet mit den freiwilligen Gaben des Volkes und Davids Lobgebet.",
      },
    ],
    themes: [
      {
        title: "Ein Volk mit Vergangenheit",
        text: "Die Geschlechtsregister sagen einem kleinen, verunsicherten Volk: Ihr gehört dazu. Von Adam (1,1) bis zu den Heimkehrern (Kapitel 9) läuft eine Linie. Gottes Werk mit Israel ist durch das Exil nicht abgebrochen, und die Namen sind der Beweis, dass er sein Volk persönlich kennt.",
      },
      {
        title: "Lobgesang als Amt",
        text: "Wo die Samuelbücher vor allem Davids politisches Leben erzählen, zeigt die Chronik, wie er den Gottesdienst ordnet: die Lade in Jerusalem, Leviten mit Zimbeln, Psaltern und Harfen, Lobgesang in festen Diensten (Kapitel 15-16 und 23-26). Loben ist hier keine Nebensache, sondern eine Aufgabe, für die Menschen bestellt werden.",
      },
      {
        title: "Das ewige Königtum Davids",
        text: "Die Verheißung aus 17,11-14 ist der Angelpunkt des Buches: Gott wird einen Sohn Davids erwecken und seinen Thron auf ewig befestigen. Dabei ist von Gottes Haus und Königreich die Rede (17,14), und später sitzt Salomo auf dem Stuhl des HERRN (29,23). Das Königtum Davids ist ein Abbild von Gottes eigenem Königtum.",
      },
    ],
    passages: [
      {
        ref: "1 Kronieken 4",
        chapter: 4,
        title: "Ein Gebet um Segen",
        text: "Zwischen den Namen Judas steht ein kurzes Gebet um Segen, weitere Grenzen und Bewahrung, das Gott erhört (4,9-10).",
      },
      {
        ref: "1 Kronieken 13 en 15",
        chapter: 13,
        title: "Die Lade kommt nach Jerusalem",
        text: "Ein missglückter erster Versuch mit einem neuen Wagen und ein zweiter Zug, bei dem die Leviten die Lade tragen.",
      },
      {
        ref: "1 Kronieken 16",
        chapter: 16,
        title: "Davids Dankpsalm",
        text: "Ein Lied bei der Lade, das Stücke aus den Psalmen 105, 96 und 106 zusammenbringt.",
      },
      {
        ref: "1 Kronieken 17",
        chapter: 17,
        title: "Gottes Bund mit David",
        text: "Gott verheißt David ein Haus und ein ewiges Königtum, und David antwortet mit einem Gebet voller Staunen.",
      },
      {
        ref: "1 Kronieken 21",
        chapter: 21,
        title: "Die Tenne Ornans",
        text: "Nach der Sünde der Volkszählung kauft David den Platz, auf dem später der Tempel stehen wird.",
      },
      {
        ref: "1 Kronieken 29",
        chapter: 29,
        title: "Geben aus Gottes Hand",
        text: "Davids Lobgebet bei den Gaben für den Tempel: Alles kommt von Gott, und was das Volk gibt, gibt es ihm aus seiner Hand zurück.",
      },
    ],
    inScripture: [
      "In gedruckten Ausgaben der hebräischen Bibel steht die Chronik ganz am Ende, als Zusammenfassung der Geschichte von Adam bis Kyrus. Sie liest Samuel und Könige neu und setzt voraus, dass man diese Bücher kennt. Viele Psalmen Asafs, Hemans und Ethans bekommen hier ihren Hintergrund: Sie sind die Sangmeister, die David einsetzt (15,17-19).",
      "Das Neue Testament beginnt auf dieselbe Weise, mit einem Stammbaum (Matthäus 1). Die Verheißung aus Kapitel 17 klingt in der Ankündigung an Maria nach, dass ihr Sohn den Thron seines Vaters David bekommen wird und sein Königreich kein Ende haben wird (Lukas 1,32-33). Hebräer 1,5 wendet das Wort, Gott werde diesem Sohn ein Vater sein, auf Christus an.",
    ],
    readingTip:
      "Erschrick nicht vor den ersten neun Kapiteln. Lies sie wie eine Landkarte und achte auf die Stellen, an denen der Verfasser die Liste für eine kurze Erzählung unterbricht, denn dort steckt seine Botschaft. Lies die Kapitel über David danach neben dem 2. Buch Samuel und notiere, was die Chronik weglässt und was sie hinzufügt. Gerade in diesen Unterschieden hörst du, worauf der Verfasser seine Leser hinweisen will.",
    related: [
      { slug: "2-samuel", reason: "Derselbe David, aber mit seiner Sünde, seiner Familie und seinen Krisen." },
      { slug: "2-kronieken", reason: "Die Fortsetzung: Salomos Tempel und die Könige Judas bis zu Kyrus." },
      { slug: "psalmen", reason: "Die Lieder Davids, Asafs und Hemans, die hier ihren Platz im Gottesdienst bekommen." },
    ],
  },
  {
    slug: "2-kronieken",
    aboutAnswer:
      "Im 2. Buch der Chronik geht es um den Tempel Salomos und die Könige Judas, vom Bau des Tempels bis zur Zerstörung durch Babel. Das Buch zeigt immer wieder, wie Gott auf Treue, Untreue und Umkehr antwortet, und endet mit dem Aufruf zur Rückkehr.",
    author: {
      answer:
        "Der Verfasser ist derselbe anonyme Chronist wie beim 1. Buch; beide bildeten ursprünglich ein Buch. Die jüdische Tradition nennt Esra als Verfasser, doch das Buch selbst sagt das nicht.",
      detail:
        "Die Teilung in zwei Bücher stammt aus der griechischen Übersetzung, der Septuaginta. Der Verfasser nutzt die Königsbücher als Hauptquelle, nennt aber auch andere Schriften, etwa die Prophezeiung Ahias von Silo (9,29) und das Buch der Könige Judas und Israels. Seine eigene Stimme hörst du vor allem in dem, was er hinzufügt: Gebete, Reden von Propheten und ausführliche Berichte über Reformen, die in den Königsbüchern nur kurz erwähnt werden.",
    },
    date: {
      answer:
        "Wie das 1. Buch wurde auch dieses nach dem Exil geschrieben, wahrscheinlich im 5. oder 4. Jahrhundert v. Chr. Es endet mit dem Erlass des Kyrus von 538 v. Chr.",
      detail:
        "Die Heimkehrer lebten um einen wieder aufgebauten, aber bescheidenen Tempel und fragten sich, ob Gottes Verheißungen noch galten. Das Buch zeigt ihnen, wie Gott durch die Jahrhunderte mit Juda umging: Wer ihn suchte, von dem ließ er sich finden, und wer ihn verließ, den verließ er (15,2). Es endet nicht bei den Trümmern, sondern beim Aufruf, nach Jerusalem hinaufzuziehen. Dieser Ruf galt auch den ersten Lesern.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Salomo",
        text: "Salomo bittet in Gibeon um Weisheit und Erkenntnis und bekommt Reichtum und Ehre dazu. Der größte Teil des Blocks handelt vom Tempel: Material und Handwerker aus Tyrus, der Bau auf dem Berg Morija, die Lade, die hineingetragen wird, und Feuer vom Himmel bei der Einweihung. Gott erscheint Salomo in der Nacht mit der Verheißung aus 7,14. Salomos Abfall, in den Königsbüchern ausführlich erzählt, bleibt hier ausgeblendet.",
      },
      {
        range: "10-20",
        chapter: 10,
        title: "Die ersten Könige",
        text: "Nach der Reichsteilung folgt das Buch nur noch Juda. Rehabeam demütigt sich, als der Pharao Sisak einfällt. Asa sucht den HERRN und bekommt Ruhe, verlässt sich am Ende aber auf einen Verbündeten und auf Ärzte statt auf Gott. Josaphat schickt Leviten mit dem Gesetzbuch durch das Land und gewinnt einen Krieg mit Sängern an der Spitze statt Soldaten.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "Verfall",
        text: "Joram heiratet eine Frau aus dem Haus Ahab, und nach seinem Tod rottet Athalja beinahe das ganze Königshaus aus. Der Priester Jojada rettet den kleinen Joas, doch nach Jojadas Tod lässt Joas dessen Sohn Sacharja steinigen. Usia wird mächtig und dann hochmütig und wird aussätzig, als er selbst im Tempel räuchern will. Ahas schließlich verschließt die Türen des Hauses Gottes.",
      },
      {
        range: "29-36",
        chapter: 29,
        title: "Von Hiskia bis zum Exil",
        text: "Hiskia öffnet im ersten Monat seiner Regierung die Tempeltüren und feiert ein großes Passa, zu dem er auch die übrig gebliebenen Stämme des Nordens einlädt. Manasse kehrt in der Gefangenschaft um. Josia lässt das wiedergefundene Gesetzbuch vorlesen und feiert ein Passa, wie es seit Samuel keines gegeben hatte. Dann kommt das Ende: der Tempel verbrannt, das Land siebzig Jahre in Ruhe und der Erlass des Kyrus.",
      },
    ],
    themes: [
      {
        title: "Suchen und gefunden werden",
        text: "Das Wort „suchen“ zieht sich wie ein Faden durch das Buch. Wer den HERRN sucht, findet ihn (15,2), und des HERRN Augen schauen alle Lande, um die zu stärken, die von ganzem Herzen an ihm sind (16,9). Die Könige werden nicht nach ihrer Macht beurteilt, sondern danach, woran ihr Herz hing.",
      },
      {
        title: "Umkehr und Wiederherstellung",
        text: "Wo die Königsbücher oft nur das Urteil festhalten, erzählt die Chronik, wie Gott antwortet, wenn jemand sich demütigt. Rehabeam (12,6-7), Hiskia (32,26) und sogar Manasse (33,12-13) erfahren, dass Gott sich erbitten lässt. So wird die Verheißung aus 7,14 im ganzen Buch entfaltet, König für König.",
      },
      {
        title: "Der Tempel als Ort der Begegnung",
        text: "Von der Einweihung (Kapitel 5-7) bis zum Passa Hiskias (Kapitel 30) und Josias (Kapitel 35): Der Tempel ist der Ort, an dem Gott und sein Volk einander begegnen. Darum hängt das Schicksal Judas mit der Frage zusammen, ob die Tempeltüren offenstehen und der Dienst rein ist.",
      },
    ],
    passages: [
      {
        ref: "2 Kronieken 6",
        chapter: 6,
        title: "Salomos Gebet zur Einweihung",
        text: "Auf einem Podest vor ganz Israel kniend, betet Salomo für jede Not, in der das Volk zu Gott rufen wird.",
      },
      {
        ref: "2 Kronieken 7",
        chapter: 7,
        title: "Wenn Gottes Volk sich demütigt",
        text: "Gottes Antwort in der Nacht, mit der bekannten Verheißung, dass er das Land heilen wird (7,14).",
      },
      {
        ref: "2 Kronieken 20",
        chapter: 20,
        title: "Josaphat gegen die Übermacht",
        text: "Ein König, der bekennt, nicht zu wissen, was er tun soll, und ein Heer, das singend in den Kampf zieht.",
      },
      {
        ref: "2 Kronieken 30",
        chapter: 30,
        title: "Hiskias Passa",
        text: "Eine Einladung an ganz Israel, auch an die Stämme des verwüsteten Nordens, und ein Fest, das um sieben Tage verlängert wird.",
      },
      {
        ref: "2 Kronieken 33",
        chapter: 33,
        title: "Manasse kehrt um",
        text: "Der schlimmste König Judas wird gefesselt nach Babel geführt, betet dort zu Gott und wird erhört.",
      },
      {
        ref: "2 Kronieken 36",
        chapter: 36,
        title: "Der Erlass des Kyrus",
        text: "Ein heidnischer König ruft Gottes Volk auf, nach Jerusalem zurückzugehen und das Haus des HERRN wieder zu bauen.",
      },
    ],
    inScripture: [
      "Das 2. Buch der Chronik läuft parallel zu den Königsbüchern, aber mit eigener Botschaft. Der Schluss, der Erlass des Kyrus, kehrt fast wörtlich am Anfang Esras wieder, sodass die Geschichte dort weitergehen kann. Propheten wie Jesaja und Jeremia werden im Buch selbst genannt (26,22; 32,20; 36,12.21).",
      "Jesus nennt das Blut des Zacharias als letztes in der Reihe der ermordeten Gerechten, von Abel an (Lukas 11,51). Viele Ausleger sehen darin den Sacharja, der im Vorhof des Tempels gesteinigt wurde (24,20-22), und einen Hinweis darauf, dass die Chronik damals schon den Schluss der Schrift bildete. Der Tempel, um den sich das ganze Buch dreht, weist voraus auf Christus, in dem Gott wirklich unter den Menschen wohnte (Johannes 1,14).",
    ],
    readingTip:
      "Lies das 2. Buch der Chronik König für König und stelle bei jedem drei Fragen: Suchte er den HERRN, wie reagierte er auf einen Propheten, und wie endete er? Du wirst sehen, dass viele Könige gut beginnen und schlecht enden. Wer mit den Königsbüchern vergleichen will, nimmt eine Bibel mit Parallelstellen; die Kapitel 29 bis 32 über Hiskia sind dafür ein guter Anfang.",
    related: [
      { slug: "1-kronieken", reason: "Der erste Teil desselben Werks: die Geschlechtsregister und David." },
      { slug: "2-koningen", reason: "Dieselbe Zeit, erzählt mit Blick auf Israel und Juda und mit mehr Gewicht auf dem Gericht." },
      { slug: "ezra", reason: "Die Fortsetzung: Der Erlass des Kyrus wird Wirklichkeit, und die Verbannten kehren heim." },
    ],
  },
  {
    slug: "ezra",
    aboutAnswer:
      "In Esra geht es um die Rückkehr der Juden aus dem babylonischen Exil und den Wiederaufbau des Tempels in Jerusalem. In der zweiten Hälfte kommt der Schriftgelehrte Esra mit einer neuen Gruppe zurück, damit das Volk wieder nach Gottes Gesetz lebt.",
    author: {
      answer:
        "Das Buch nennt keinen Verfasser, doch die Kapitel 7 bis 9 sind großenteils in der Ich-Form Esras geschrieben. Die jüdische Tradition sieht in Esra den Verfasser dieses Buches und auch der Chronik.",
      detail:
        "Esra war Priester, ein Nachkomme Aarons, und ein geschickter Schriftgelehrter im Gesetz des Mose (7,6). Das Buch nutzt viele Dokumente: Listen von Heimkehrern, Briefe an persische Könige und von ihnen und eine königliche Vollmacht. Ein Teil des Textes ist auf Aramäisch verfasst (4,8-6,18 und 7,12-26), der Diplomatensprache des Perserreiches. In der hebräischen Bibel bildeten Esra und Nehemia ursprünglich ein Buch.",
    },
    date: {
      answer:
        "Esra wurde wahrscheinlich im 5. oder 4. Jahrhundert v. Chr. geschrieben. Die Ereignisse reichen vom Erlass des Kyrus 538 v. Chr. bis zu Esras eigener Ankunft in Jerusalem, traditionell auf 458 v. Chr. datiert.",
      detail:
        "Babel war 539 v. Chr. an die Perser gefallen, und Kyrus ließ Völker in ihr Land und zu ihren Heiligtümern zurückkehren. Eine kleine Gruppe von Juden machte die Reise, doch das Land war verwüstet und die Nachbarn waren misstrauisch. Zwischen Kapitel 6 und 7 liegen fast sechzig Jahre, in denen auch die Geschichte Esters spielt. Die ersten Leser waren die Nachkommen dieser Heimkehrer, die wissen sollten, warum ihr Volk eine eigene Gemeinschaft um Gottes Gesetz bleiben musste.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Die Rückkehr",
        text: "Kyrus gibt den Auftrag, das Haus des HERRN wieder zu bauen, und wer will, darf zurück. Die Nachbarn geben Silber, Gold und Vieh mit, und Kyrus gibt die Tempelgeräte zurück, die Nebukadnezar mitgenommen hatte. Kapitel 2 zählt die Heimkehrer nach Familien und Wohnorten auf. So eine Liste sagt: Diese Menschen haben den Schritt getan, und sie werden beim Namen genannt.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "Der Tempel",
        text: "Zuerst der Altar, dann das Laubhüttenfest und danach der Grundstein, mit Jubel und Weinen durcheinander. Als die Heimkehrer die Hilfe ihrer Nachbarn ablehnen, bringen diese die persischen Beamten gegen das Werk auf, und der Bau ruht jahrelang. Durch die Predigt Haggais und Sacharjas wird er wieder aufgenommen, und eine Suche in den Archiven bestätigt den alten Erlass des Kyrus. Der Tempel wird eingeweiht, und das Volk feiert Passa.",
      },
      {
        range: "7-8",
        chapter: 7,
        title: "Esra kommt",
        text: "Esra erhält vom persischen König die Vollmacht, das Volk zu unterweisen und Richter einzusetzen. Er sammelt eine Gruppe, sucht Leviten für den Tempeldienst und ruft am Fluss Ahava ein Fasten aus. Er schämt sich, den König um Geleit zu bitten, weil er gesagt hatte, die Hand Gottes sei zum Besten über alle, die ihn suchen. Die Reise von vier Monaten verläuft sicher.",
      },
      {
        range: "9-10",
        chapter: 9,
        title: "Die Reform",
        text: "Die Obersten melden, dass viele Heimkehrer, auch Priester und Leviten, Frauen aus Völkern geheiratet haben, die ihren eigenen Gräueln dienten. Esra sitzt erschüttert bis zum Abendopfer und betet dann ein Gebet, in dem er sich mit der Schuld des Volkes eins macht. Das Volk kommt im strömenden Regen zusammen und bekennt, und ein Ausschuss behandelt die Fälle einen nach dem anderen. Das Buch endet mit einer Namensliste.",
      },
    ],
    themes: [
      {
        title: "Gottes Hand in der Geschichte",
        text: "Das Buch beginnt damit, dass der HERR den Geist des Kyrus erweckte (1,1), und Esra vermerkt immer wieder, dass die gute Hand seines Gottes über ihm war (7,9; 8,18). Heidnische Könige, Archive und Briefe werden zu Werkzeugen in Gottes Hand, um sein Volk und sein Haus wiederherzustellen.",
      },
      {
        title: "Das Wort in der Mitte",
        text: "Esra hatte sein Herz darauf gerichtet, das Gesetz des HERRN zu erforschen, zu tun und in Israel zu lehren (7,10). Diese Reihenfolge ist bezeichnend: erst selbst lesen, dann gehorchen, dann andere unterweisen. Die Wiederherstellung Israels ist letztlich kein Bauprojekt, sondern eine Rückkehr zu Gottes Wort.",
      },
      {
        title: "Heiligkeit und Treue",
        text: "Bei der Frage der Mischehen (Kapitel 9-10) geht es im Text selbst um Treue zum HERRN: Die Sorge war, dass das Volk wieder nach den Gräueln der umliegenden Völker leben würde (9,1.14). Ein kleines Volk musste lernen, was es heißt, für Gott ausgesondert zu sein.",
      },
    ],
    passages: [
      {
        ref: "Ezra 1",
        chapter: 1,
        title: "Der Erlass des Kyrus",
        text: "Ein heidnischer König erklärt, der Gott des Himmels habe ihm befohlen, ihm ein Haus in Jerusalem zu bauen.",
      },
      {
        ref: "Ezra 3",
        chapter: 3,
        title: "Jubel und Weinen",
        text: "Bei der Grundsteinlegung klingen Lobgesang und Weinen so durcheinander, dass niemand sie unterscheiden kann.",
      },
      {
        ref: "Ezra 6",
        chapter: 6,
        title: "Die Einweihung des zweiten Tempels",
        text: "Nach Jahren des Stillstands steht das Haus, und das Volk feiert das Passa mit Freuden.",
      },
      {
        ref: "Ezra 7",
        chapter: 7,
        title: "Esras Vorsatz",
        text: "Der Schriftgelehrte, der sein Herz darauf richtete, das Gesetz zu erforschen, zu tun und zu lehren.",
      },
      {
        ref: "Ezra 8",
        chapter: 8,
        title: "Fasten am Fluss Ahava",
        text: "Lieber fasten und um eine sichere Reise beten, als den König um Soldaten zu bitten.",
      },
      {
        ref: "Ezra 9",
        chapter: 9,
        title: "Esras Bußgebet",
        text: "Ein Gebet, in dem ein Leiter nicht von „sie“ spricht, sondern von „wir“, und die Schuld des Volkes zu seiner eigenen macht.",
      },
    ],
    inScripture: [
      "Esra knüpft an das Ende der Chronik an, die mit demselben Erlass des Kyrus schließt. Das Buch zeigt, wie eintrifft, was Jeremia angekündigt hatte: Nach siebzig Jahren würde Gott sein Volk zurückbringen (Jeremia 29,10; Esra 1,1). Die Propheten Haggai und Sacharja gehören in dieselben Jahre, und Nehemia setzt die Erzählung fort.",
      "Der zweite Tempel, bei dem die Alten weinten, weil er so bescheiden war, ist derselbe Tempel, der, später von Herodes ausgeschmückt, der Ort wurde, an dem Jesus lehrte. Haggai hatte verheißen, die Herrlichkeit dieses letzten Hauses werde größer sein als die des ersten (Haggai 2). Christen haben darin seit alters einen Hinweis auf das Kommen Christi in diesen Tempel gesehen.",
    ],
    readingTip:
      "Achte beim Lesen auf die Zeitsprünge: Zwischen Kapitel 6 und 7 liegt fast ein Menschenleben, und Kapitel 4 springt zu späterem Widerstand voraus, bevor die Erzählung zurückkehrt. Lies Haggai neben den Kapiteln 5 und 6 und danach gleich Nehemia. Das Gebet in Kapitel 9 ist das Herz des Buches; lies es langsam und laut.",
    related: [
      { slug: "nehemia", reason: "Der zweite Teil derselben Geschichte: die Mauer Jerusalems und die Gesetzeslesung." },
      { slug: "haggai", reason: "Der Prophet, dessen Predigt den stillgelegten Tempelbau wieder in Gang brachte." },
      { slug: "esther", reason: "Was in derselben Zeit mit den Juden geschah, die in Persien geblieben waren." },
    ],
  },
  {
    slug: "nehemia",
    aboutAnswer:
      "In Nehemia geht es um den Wiederaufbau der Mauer Jerusalems unter Nehemia, einem jüdischen Beamten am persischen Hof, und um die geistliche Erneuerung, die darauf folgt. Das Buch zeigt, wie Gebet und Tatkraft zusammengehören und wie schnell ein Volk wieder zurückfällt.",
    author: {
      answer:
        "Den größten Teil des Buches hat Nehemia selbst geschrieben, in der Ich-Form. Ein Redaktor, nach jüdischer Tradition Esra, hat seine Aufzeichnungen mit Listen und Berichten zusammengefügt.",
      detail:
        "Nehemias persönlicher Bericht ist an den kurzen Gebeten zu erkennen, die er zwischendurch notiert, etwa an der Bitte, Gott möge seiner zum Besten gedenken (5,19; 13,31). Das Mittelstück über die Gesetzeslesung (Kapitel 8-10) ist in der dritten Person geschrieben und dreht sich um Esra. In der hebräischen Bibel bildeten Esra und Nehemia ein Buch; die Teilung ist später entstanden. Dass Nehemias eigener Bericht den Kern bildet, nehmen Ausleger verschiedenster Richtungen an.",
    },
    date: {
      answer:
        "Nehemia kam 445 v. Chr. nach Jerusalem, im zwanzigsten Jahr des persischen Königs Artaxerxes I. Das Buch wurde wahrscheinlich nicht lange danach abgeschlossen, Ende des 5. oder im 4. Jahrhundert v. Chr.",
      detail:
        "Fast hundert Jahre nach der ersten Rückkehr stand zwar der Tempel, doch Jerusalem war noch immer eine offene, verwundbare Stadt mit wenigen Einwohnern. Ringsum lagen Gebiete mit eigenen Machthabern wie Saneballat in Samaria, die kein starkes Jerusalem wollten. Nehemia kam als Landpfleger, mit der Autorität des Königs im Rücken. Die Leser lernten von ihm, dass Glaube und praktische Führung einander nicht ausschließen und dass Erneuerung gepflegt werden muss.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Die Nachricht und der Plan",
        text: "Aus Juda kommt die Nachricht, dass die zurückgebliebenen Juden in großer Not sind und die Mauer in Trümmern liegt. Nehemia trauert, fastet und betet und bekennt dabei die Sünden seines Volkes und seiner eigenen Familie. Monate später fragt der König, warum er so übel aussieht. Nach einem kurzen Gebet legt Nehemia seinen Plan vor, und in Jerusalem besichtigt er nachts, ohne jemanden einzuweihen, den Schaden.",
      },
      {
        range: "3-7",
        chapter: 3,
        title: "Der Bau",
        text: "Kapitel 3 nennt Dutzende von Gruppen, die je ein Stück Mauer oder ein Tor ausbessern, vom Hohenpriester bis zu den Goldschmieden. Saneballat und Tobia spotten, drohen und wollen Nehemia in eine Falle locken, doch er baut weiter, mit einer Wache daneben. Unterdessen zieht er reiche Juden zur Rechenschaft, die ihre armen Landsleute ausbeuten. Nach der Vollendung folgt die Liste der Familien, die einst zurückgekehrt waren.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "Das Gesetz",
        text: "Das Volk versammelt sich auf dem Platz vor dem Wassertor und bittet Esra selbst, das Gesetzbuch zu holen. Leviten erklären, was gelesen wird, damit alle es verstehen. Das Volk entdeckt das Laubhüttenfest neu und feiert es mit großer Freude. In Kapitel 9 folgt ein langes Gebet, das die ganze Geschichte Israels durchgeht, und in Kapitel 10 unterzeichnen die Obersten einen Bund.",
      },
      {
        range: "11-13",
        chapter: 11,
        title: "Besiedlung und Rückfall",
        text: "Jeder Zehnte der Einwohner Judas wird durch das Los bestimmt, nach Jerusalem zu ziehen. Die Mauer wird mit zwei Dankchören eingeweiht, die in entgegengesetzter Richtung über die Mauer ziehen und sich beim Tempel treffen. Doch als Nehemia nach einem Aufenthalt am Hof zurückkommt, wohnt Tobia in einer Kammer des Tempels, der Sabbat wird missachtet, und es gibt wieder Mischehen. Er greift entschlossen ein.",
      },
    ],
    themes: [
      {
        title: "Beten und arbeiten",
        text: "Nehemia betet lang, wenn es geht (1,4-11), und kurz, wenn es sein muss (2,4). Zugleich stellt er Wachen auf, verteilt Aufgaben und hält das Arbeitstempo. Gebet ersetzt für ihn nicht den Einsatz, und Einsatz ersetzt nicht das Gebet: In Kapitel 4 tut er beides zugleich.",
      },
      {
        title: "Recht für die Armen",
        text: "Mitten im Bauprojekt hält Nehemia die Arbeit an, um ein soziales Unrecht anzupacken: Arme Juden mussten ihre Kinder als Sklaven hergeben, um Schulden zu tilgen (Kapitel 5). Er geht selbst voran und verzichtet auf das Brot, das ihm als Landpfleger zustand.",
      },
      {
        title: "Erneuerung durch das Wort",
        text: "Die Mauer schützt die Stadt, doch das Wort erneuert das Volk. In Kapitel 8 wird das Gesetz nicht nur vorgelesen, sondern auch erklärt. Das führt erst zu Tränen, dann zum Fest (8,9-12) und danach zum Bekenntnis und zu einem neuen Bund. Der Schluss zeigt ehrlich, dass diese Erneuerung bleibende Wachsamkeit verlangt.",
      },
    ],
    passages: [
      {
        ref: "Nehemia 1",
        chapter: 1,
        title: "Nehemias Gebet",
        text: "Ein Beamter in Susan trauert um die Stadt seiner Väter und hält Gott seine eigenen Verheißungen vor.",
      },
      {
        ref: "Nehemia 2",
        chapter: 2,
        title: "Ein Stoßgebet vor dem König",
        text: "Zwischen der Frage des Königs und seiner eigenen Antwort betet Nehemia zum Gott des Himmels.",
      },
      {
        ref: "Nehemia 4",
        chapter: 4,
        title: "Mit einer Hand bauen",
        text: "Bauleute, die mit der einen Hand arbeiten und in der anderen eine Waffe halten.",
      },
      {
        ref: "Nehemia 6",
        chapter: 6,
        title: "Ein großes Geschäft",
        text: "Nehemia lehnt ein Gespräch ab: „Ich habe ein großes Geschäft auszurichten, ich kann nicht hinabkommen“ (6,3).",
      },
      {
        ref: "Nehemia 8",
        chapter: 8,
        title: "Die Gesetzeslesung am Wassertor",
        text: "Ein ganzes Volk, das vom frühen Morgen bis zum Mittag steht und zuhört, mit Erklärungen dazu.",
      },
      {
        ref: "Nehemia 9",
        chapter: 9,
        title: "Das große Bußgebet",
        text: "Ein Gebet, das Israels Geschichte durchgeht und jedes Mal bei Gottes Treue gegenüber der Untreue des Volkes ankommt.",
      },
    ],
    inScripture: [
      "Nehemia enthält zeitlich die letzte Erzählung der Geschichte des Alten Testaments; danach schweigt die Geschichtsschreibung bis zu den Evangelien. Maleachi, der dieselben Missstände anprangert wie Nehemia 13, gehört wahrscheinlich in dieselbe Zeit. Durch die Mauer wird Jerusalem wieder eine Stadt, die Stadt, in der der Messias später leiden, sterben und auferstehen sollte.",
      "Das Gebet in Kapitel 9 fasst die Geschichte seit Abraham zusammen, wie Stephanus es später in Apostelgeschichte 7 tut. Und ein Volk, das aus dem Wort lernt und die erste Freude wieder verliert, zeigt, wie nötig ein besserer Bund ist: nicht auf steinerne Tafeln, sondern ins Herz geschrieben (Jeremia 31,33; Hebräer 8,10).",
    ],
    readingTip:
      "Lies Nehemia als Tagebuch eines Leiters und unterstreiche jedes Mal, wenn er betet. Du wirst merken, wie oft das geschieht und wie kurz diese Gebete manchmal sind. Die Listen in den Kapiteln 3, 7, 10, 11 und 12 darfst du rasch lesen, schau aber, wer genannt wird: Priester, Händler, Töchter, Menschen von außerhalb Jerusalems. Lies Kapitel 13 neben Maleachi.",
    related: [
      { slug: "ezra", reason: "Der erste Teil derselben Geschichte: die Rückkehr und der Wiederaufbau des Tempels." },
      { slug: "maleachi", reason: "Der Prophet, der zur selben Zeit dieselbe Lauheit und dieselben Missstände benennt." },
      { slug: "esther", reason: "Ein anderes jüdisches Leben am selben persischen Hof, eine Generation früher." },
    ],
  },
  {
    slug: "esther",
    aboutAnswer:
      "In Ester geht es um eine jüdische Frau, die Königin von Persien wird und ihr Volk vor einem Plan rettet, alle Juden auszurotten. Das Buch erklärt, wie das Purimfest entstand, und zeigt, wie Gott sein Volk bewahrt, auch wenn sein Name nicht genannt wird.",
    author: {
      answer:
        "Das Buch Ester ist anonym. Die jüdische Tradition nennt Mardochai oder die Männer der Großen Synagoge als Verfasser; sicher ist nur, dass der Verfasser den persischen Hof gut kannte.",
      detail:
        "Nach 9,20 schrieb Mardochai diese Geschichten auf und sandte Briefe an alle Juden in den Ländern des Königs, doch dabei geht es um die Einsetzung des Purimfestes und nicht unbedingt um das ganze Buch. Der Verfasser kennt persische Titel, Bräuche und Einzelheiten des Palastes und verweist auf die Chronik der Könige in Medien und Persien (10,2). Er schreibt mit viel Sinn für Ironie und lässt Gott auffallend unerwähnt.",
    },
    date: {
      answer:
        "Die Ereignisse spielen unter König Ahasveros, meist mit Xerxes I. (486-465 v. Chr.) gleichgesetzt. Das Buch wurde nach dessen Regierung geschrieben, vermutlich im späten 5. oder im 4. Jahrhundert v. Chr.; andere denken an das 3. Jahrhundert.",
      detail:
        "Nicht alle Juden waren nach dem Erlass des Kyrus zurückgekehrt. Viele lebten verstreut über die hundertsiebenundzwanzig Länder des Perserreiches, von Indien bis Äthiopien (1,1), als Minderheit unter einem fremden Herrscher. Die Geschichte spielt in der Hauptstadt Susan, zwischen der Rückkehr unter Serubabel und der unter Esra. Für Juden in der Zerstreuung war Ester eine Ermutigung: Auch fern von Jerusalem fällt ihr Geschick nicht aus Gottes Hand.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Am Hof",
        text: "Ahasveros gibt ein Fest von einem halben Jahr und danach ein Mahl von sieben Tagen. Königin Vasthi weigert sich, auf seinen Befehl vor den Gästen zu erscheinen, und wird abgesetzt. Bei der Suche nach einer neuen Königin wird Ester gewählt, die auf Mardochais Rat ihre Herkunft verschweigt. Nebenbei deckt Mardochai einen Anschlag auf den König auf; er wird aufgeschrieben und vergessen.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Hamans Plan",
        text: "Haman wird über alle Fürsten erhöht, doch Mardochai weigert sich, sich vor ihm zu beugen. Gekränkt beschließt Haman, nicht nur Mardochai, sondern sein ganzes Volk auszurotten, und das Los, das Pur, bestimmt den Tag. Mardochai trauert in Sack und Asche und drängt Ester, zum König zu gehen. Nach drei Tagen Fasten wagt sie ihr Leben und lädt den König und Haman zu einem Mahl ein.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "Die Wende",
        text: "Der König kann nicht schlafen, lässt sich aus der Chronik vorlesen und hört, wie Mardochai ihm einst das Leben rettete. Gerade da kommt Haman, um zu bitten, dass Mardochai gehängt wird. Stattdessen muss er Mardochai ehren, quer durch die Stadt. Beim zweiten Festmahl nennt Ester Haman als den Feind, und er wird an den Galgen gehängt, den er für Mardochai hatte errichten lassen.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "Rettung und Purim",
        text: "Ein persisches Gesetz kann nicht widerrufen werden, also folgt ein zweiter Erlass: Die Juden dürfen sich verteidigen. Am dreizehnten Tag des Monats Adar wendet sich das Los gegen die, die sie vernichten wollten. Mardochai und Ester setzen Purim als jährliches Freudenfest ein, mit Geschenken füreinander und Gaben an die Armen. Der Schluss nennt Mardochai als den Zweiten nach dem König, der das Beste seines Volkes suchte.",
      },
    ],
    themes: [
      {
        title: "Verborgene Vorsehung",
        text: "Gott wird nirgends genannt, doch die Zufälle häufen sich: die Wahl einer Königin, eine entdeckte Verschwörung, eine schlaflose Nacht (6,1), ein Besuch genau im falschen Augenblick. Man lernt so zu schauen, wie das Buch schaut: Hinter dem gewöhnlichen Lauf der Dinge wirkt einer, der sein Volk nicht loslässt.",
      },
      {
        title: "Umkehrung",
        text: "Das Buch ist aus Umkehrungen gebaut. Haman denkt sich Ehre für sich selbst aus und muss sie Mardochai erweisen; er baut einen Galgen und hängt selbst daran; ein Tag der Vernichtung wird zu einem Tag der Freude (9,1.22). So zeigt die Erzählung, dass die Mächtigen nicht das letzte Wort haben.",
      },
      {
        title: "Mut und Berufung",
        text: "Ester hat ihre Stellung nicht gesucht, muss aber entscheiden, was sie damit macht. Mardochais Frage, ob sie nicht gerade um dieser Zeit willen zur königlichen Würde gekommen ist (4,14), und ihr Entschluss zu fasten und dennoch zum König zu gehen (4,16), machen sie zu einem Vorbild für Mut, der aus dem Glauben kommt.",
      },
    ],
    passages: [
      {
        ref: "Esther 3",
        chapter: 3,
        title: "Hamans Erlass",
        text: "Ein gekränkter Mann, ein geworfenes Los und ein Gesetz, das ein ganzes Volk zum Tod verurteilt.",
      },
      {
        ref: "Esther 4",
        chapter: 4,
        title: "Um dieser Zeit willen",
        text: "Mardochais Aufruf an Ester und ihr Entschluss, nach drei Tagen Fasten ihr Leben zu wagen.",
      },
      {
        ref: "Esther 6",
        chapter: 6,
        title: "Die schlaflose Nacht",
        text: "Der König lässt sich die Chronik vorlesen, und die ganze Geschichte kippt in einer Nacht ohne Schlaf.",
      },
      {
        ref: "Esther 7",
        chapter: 7,
        title: "Ester entlarvt Haman",
        text: "Beim zweiten Festmahl nennt die Königin ihren Feind beim Namen, direkt vor dem König.",
      },
      {
        ref: "Esther 9",
        chapter: 9,
        title: "Die Einsetzung von Purim",
        text: "Wie ein Tag der Bedrohung zu einem jährlichen Fest wird, mit Gaben füreinander und für die Armen.",
      },
    ],
    inScripture: [
      "Haman wird der Agagiter genannt (3,1), und Mardochai ist ein Benjaminiter aus dem Geschlecht des Kis (2,5). Viele Ausleger sehen darin eine Anspielung auf den Kampf zwischen König Saul, dem Sohn des Kis, und dem Amalekiterkönig Agag (1. Samuel 15) und auf Gottes Wort, dass Amalek nicht siegen sollte (2. Mose 17,14-16).",
      "Das Neue Testament zitiert Ester nicht, doch das Thema des Buches klingt darin nach: Gott bewahrt sein Volk, damit aus Israel der Erlöser kommen konnte. Christliche Ausleger weisen darauf hin, dass bei einem Erfolg von Hamans Plan das Volk bedroht gewesen wäre, aus dem Christus geboren werden sollte. Esters Bereitschaft, für ihr Volk das Leben zu wagen, ist ein schwacher Schatten Christi, der sein Leben wirklich gab.",
    ],
    readingTip:
      "Lies Ester in einem Zug, so wie Juden es an Purim laut vorlesen: Es ist eine spannende Geschichte mit straffem Aufbau. Achte beim zweiten Lesen auf die Festmahle, denn sie geben dem Buch seine Struktur, und auf jeden Augenblick, in dem etwas zufällig zu geschehen scheint. Frag dich in diesen Momenten: Wer lenkt hier eigentlich?",
    related: [
      { slug: "ruth", reason: "Noch ein Buch über eine Frau in fremder Lage und Gottes verborgene Führung." },
      { slug: "ezra", reason: "Was im selben Jahrhundert mit den Juden geschah, die zurückgekehrt waren." },
      { slug: "daniel", reason: "Treue zu Gott als jüdische Minderheit an einem heidnischen Königshof." },
    ],
  },
];
