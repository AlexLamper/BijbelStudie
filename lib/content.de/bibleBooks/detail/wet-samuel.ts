import type { BookDetail } from "../../../content/bibleBooks/types";

/** 1. Mose bis 2. Samuel. Page-only content, see BookDetail in ../types. */
export const DETAIL_WET_SAMUEL: BookDetail[] = [
  {
    slug: "genesis",
    aboutAnswer:
      "Im 1. Buch Mose (Genesis) geht es um den Anfang: die Schöpfung von Himmel und Erde, den Sündenfall, die Sintflut und die Berufung Abrahams. Es zeigt, wie Gott, nachdem sich die Menschheit von ihm abgewandt hat, mit einer Familie neu beginnt, um durch sie alle Völker zu segnen.",
    author: {
      answer:
        "Das Buch nennt seinen Verfasser nicht. Die jüdische und die christliche Tradition schreiben es, zusammen mit den anderen vier Büchern Mose, Mose zu.",
      detail:
        "Diese Zuschreibung ist alt und breit getragen; Jesus spricht davon, was Mose geschrieben hat (Johannes 5,46). Für Ereignisse, die Jahrhunderte vor seiner Geburt liegen, kann Mose vorhandene Überlieferungen und Geschlechtsregister benutzt haben: Das Buch ordnet seinen Stoff selbst rund um wiederkehrende Formeln wie „Dies ist das Geschlecht“. Seit dem 19. Jahrhundert rechnen viele Forscher mit mehreren Quellen und einer späteren Endredaktion. Konservative evangelische Ausleger halten meist an Mose als Verfasser fest und lassen Raum für kleine spätere Ergänzungen.",
    },
    date: {
      answer:
        "Wenn Mose der Verfasser ist, entstand Genesis um die Zeit des Auszugs aus Ägypten, im 15. oder 13. Jahrhundert v. Chr. Wer von einer späteren Endredaktion ausgeht, denkt an eine Endgestalt zwischen dem 10. und dem 5. Jahrhundert v. Chr.",
      detail:
        "So oder so waren die ersten Leser Israeliten, die aus Ägypten kamen oder nach Kanaan unterwegs waren. Ihnen beantwortete das Buch die Fragen, auf die es ankam: Wer ist der Gott, der uns befreit hat, warum ist die Welt so zerbrochen, und warum hat er gerade dieses Land gerade dieser Familie verheißen? Die Erzählungen selbst spielen im alten Vorderen Orient, von Ur und Haran in Mesopotamien über Kanaan bis Ägypten.",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "Urgeschichte",
        text: "Gott erschafft in sechs Tagen eine gute Welt und den Menschen als sein Bild. In Kapitel 3 bricht der Mensch mit Gott, und danach wuchert die Sünde weiter: Brudermord, Gewalt, die Sintflut und der Hochmut von Babel. Doch schon in 3,15 klingt die Verheißung an, dass der Same der Frau der Schlange den Kopf zertreten wird, und nach der Flut schließt Gott einen Bund mit Noah und mit allem, was lebt.",
      },
      {
        range: "12-25",
        chapter: 12,
        title: "Abraham",
        text: "Gott ruft Abram aus seiner Verwandtschaft heraus und verheißt ihm Land, Nachkommen und Segen. Sein weiteres Leben ist eine Schule des Vertrauens: Er zieht als Fremder durch Kanaan, wartet fünfundzwanzig Jahre auf einen Sohn, versucht es zwischendurch über Hagar und bekommt schließlich Isaak. Die Erzählung läuft auf Kapitel 22 zu, wo Gott diesen Sohn als Opfer verlangt und selbst für Ersatz sorgt.",
      },
      {
        range: "25-36",
        chapter: 25,
        title: "Isaak und Jakob",
        text: "Isaak ist das stille Bindeglied, Jakob die Hauptperson. Er kauft das Erstgeburtsrecht, betrügt seinen Vater um den Segen, flieht nach Haran und wird dort selbst von Laban betrogen. In Bethel und am Jabbok begegnet ihm Gott, und er bekommt einen neuen Namen: Israel. Seine zwölf Söhne werden die Väter der zwölf Stämme.",
      },
      {
        range: "37-50",
        chapter: 37,
        title: "Joseph",
        text: "Der Lieblingssohn wird von seinen Brüdern verkauft und landet als Sklave in Ägypten. Über das Haus Potiphars und das Gefängnis wird er der zweite Mann im Land, gerade rechtzeitig, um seine Familie durch eine Hungersnot zu retten. Bei der Begegnung mit seinen Brüdern dreht sich alles um Schuld, Reue und Vergebung. Das Buch endet mit einem Sarg in Ägypten, der auf die Rückkehr ins verheißene Land wartet.",
      },
    ],
    themes: [
      {
        title: "Schöpfung und Ebenbild Gottes",
        text: "Genesis beginnt nicht bei Israel, sondern bei der ganzen Welt. Gott erschafft durch sein Wort, nennt gut, was er macht, und schafft den Menschen, Mann und Frau, zu seinem Bild (1,27). Damit bekommt jeder Mensch Würde und der Mensch einen Auftrag: den Garten zu bauen und zu bewahren (2,15).",
      },
      {
        title: "Sünde und Gnade",
        text: "Ab Kapitel 3 laufen zwei Linien nebeneinander. Die Sünde wächst, von einer verbotenen Frucht bis zu einer Erde voller Gewalt (6,5). Aber Gottes Gnade geht jedes Mal mit: Kleider für Adam und Eva, ein Zeichen für Kain, eine Arche für Noah und seine Familie.",
      },
      {
        title: "Verheißung und Bund",
        text: "Der Bund mit Abraham (12,1-3; Kapitel 15 und 17) ist das Rückgrat des Buches und der übrigen Bibel. Gott verheißt Land, Nachkommen und Segen für alle Geschlechter auf Erden und bindet sich selbst daran, während die Träger der Verheißung sie immer wieder beinahe verspielen.",
      },
    ],
    passages: [
      {
        ref: "Genesis 1-2",
        chapter: 1,
        title: "Die Schöpfung",
        text: "Sechs Tage des Scheidens und Füllens und ein siebter Tag der Ruhe. Kapitel 2 holt den Menschen im Garten Eden nah heran.",
      },
      {
        ref: "Genesis 3",
        chapter: 3,
        title: "Der Sündenfall",
        text: "Die Schlange, die Frucht und das Verstecken unter den Bäumen, mit der ersten Verheißung der Erlösung in Vers 15.",
      },
      {
        ref: "Genesis 6-9",
        chapter: 6,
        title: "Die Sintflut",
        text: "Gericht über eine verdorbene Welt, Rettung in der Arche und der Bund mit dem Regenbogen als Zeichen.",
      },
      {
        ref: "Genesis 22",
        chapter: 22,
        title: "Die Opferung Isaaks",
        text: "Abraham auf dem Berg Morija: „Mein Sohn, Gott wird sich ersehen ein Schaf zum Brandopfer“ (22,8).",
      },
      {
        ref: "Genesis 32",
        chapter: 32,
        title: "Jakob in Pniel",
        text: "Ein nächtlicher Kampf am Jabbok, ein neuer Name und eine Hüfte, die ihn fortan an diese Begegnung erinnert.",
      },
      {
        ref: "Genesis 45 und 50",
        chapter: 45,
        title: "Joseph und seine Brüder",
        text: "Die Versöhnung und der Satz, der das Buch zusammenfasst: „Ihr gedachtet's böse mit mir zu machen; aber Gott gedachte es gut zu machen“ (50,20).",
      },
    ],
    inScripture: [
      "Genesis ist der Boden unter der übrigen Schrift. Der Auszug im 2. Buch Mose erfüllt, was Gott Abraham vorausgesagt hat (1. Mose 15,13-14), die zwölf Stämme sind die Söhne Jakobs, und Psalmen und Propheten greifen immer wieder auf den Gott Abrahams, Isaaks und Jakobs zurück. Wer dieses Buch überspringt, dem fehlt der Grund, warum es Israel gibt.",
      "Auch das Neue Testament beginnt hier. Paulus stellt Christus Adam gegenüber (Römer 5,12-21; 1. Korinther 15,45) und sieht in Abraham, der Gott glaubte und dem das zur Gerechtigkeit gerechnet wurde (1. Mose 15,6), das Vorbild der Rechtfertigung durch den Glauben (Römer 4). Die Verheißung aus 3,15 wird in der christlichen Auslegung seit alters als erste Ankündigung Christi gelesen, als „Protevangelium“. Und die Offenbarung schließt den Kreis mit dem Baum des Lebens (Offenbarung 22,2).",
    ],
    readingTip:
      "Lies Genesis in den vier Blöcken oben und achte in jedem Block auf die Verheißungen: Wer bekommt sie, was bedroht sie, und wie hält Gott sie aufrecht? Die Familiengeschichten lesen sich flüssig; die Geschlechtsregister in den Kapiteln 5, 10, 11 und 36 darfst du beim ersten Lesen rasch durchgehen. Wer wenig Zeit hat, beginnt mit Kapitel 1 bis 3 und danach Kapitel 12.",
    related: [
      { slug: "exodus", reason: "Die Fortsetzung: Jakobs Nachkommen werden in Ägypten zu einem Volk, und Gott befreit sie." },
      { slug: "romeinen", reason: "Paulus über Adam, über Abraham und über den Glauben, der zur Gerechtigkeit gerechnet wird." },
      { slug: "hebreeen", reason: "Kapitel 11 zieht die Linie von Abel bis Joseph als Vorbilder des Glaubens." },
    ],
  },
  {
    slug: "exodus",
    aboutAnswer:
      "Im 2. Buch Mose (Exodus) geht es um die Befreiung Israels aus der Sklaverei in Ägypten und um das, was folgt: den Bund am Sinai, die Zehn Gebote und den Bau der Stiftshütte, in der Gott mitten unter seinem Volk wohnt.",
    author: {
      answer:
        "Das Buch nennt keinen Verfasser für das Ganze, erwähnt aber, dass Mose auf Gottes Befehl Dinge aufschrieb. Die jüdische und die christliche Tradition sehen in Mose den Verfasser.",
      detail:
        "An drei Stellen steht ausdrücklich, dass Mose schrieb: den Bericht vom Kampf gegen Amalek (17,14), die Worte des Bundes (24,4) und die Gebote bei der Erneuerung des Bundes (34,27). Jesus führt Worte aus diesem Buch als Worte des Mose an (Markus 7,10; 12,26). Viele heutige Forscher sehen das Buch als Zusammenfügung verschiedener Überlieferungen, die erst später ihre Endgestalt bekam. Wer Mose als Verfasser annimmt, rechnet meist mit späterer redaktioneller Bearbeitung.",
    },
    date: {
      answer:
        "Wer Mose als Verfasser sieht, ordnet das Buch in die vierzig Wüstenjahre nach dem Auszug ein, im 15. oder 13. Jahrhundert v. Chr. Wer eine spätere Endredaktion annimmt, denkt an eine Endgestalt zwischen dem 10. und dem 5. Jahrhundert v. Chr.",
      detail:
        "Über das Datum des Auszugs selbst gehen die Meinungen auseinander. 1. Könige 6,1 zählt 480 Jahre vom Auszug bis zum Tempelbau, was ungefähr auf 1446 v. Chr. führt; die Vorratsstadt Raemses aus 2. Mose 1,11 lässt andere an das 13. Jahrhundert denken. Der Pharao wird nirgends mit Namen genannt. Die ersten Leser waren ein Volk unterwegs: gerade frei, noch ohne Land und in der Lehre bei einem Gott, den sie erst kennenlernten.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Sklaverei und Befreiung",
        text: "Ein Pharao, der nichts mehr von Joseph weiß, zwingt Israel zur Fronarbeit und lässt die neugeborenen Jungen in den Nil werfen. Mose überlebt in einem Kästchen aus Rohr, wächst am Hof auf, flieht nach einem Totschlag nach Midian und wird am brennenden Busch berufen. Zehn Plagen brechen den Widerstand des Pharao und zeigen, dass die Götter Ägyptens machtlos sind (12,12). In der Passanacht schützt das Blut des Lammes die Häuser Israels.",
      },
      {
        range: "13-18",
        chapter: 13,
        title: "Von Ägypten zum Sinai",
        text: "Das Volk zieht aus, wird zwischen dem Meer und dem Heer des Pharao eingeschlossen und geht trockenen Fußes hindurch. Mose und Mirjam singen dem HERRN ein Siegeslied (Kapitel 15). Dann beginnt die Schule der Wüste: bitteres Wasser in Mara, Manna und Wachteln, Wasser aus dem Felsen bei Massa und Meriba und der Kampf gegen Amalek. Jethro lehrt Mose, die Führung zu teilen.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "Der Bund am Sinai",
        text: "Am Fuß des Berges bietet Gott dem Volk einen Bund an: Es soll ihm ein priesterliches Königreich und ein heiliges Volk sein (19,6). Unter Donner und Posaunenschall spricht er die Zehn Worte, gefolgt vom Bundesbuch mit Regeln zu Sklaven, Schaden, Rechtsprechung und Festen. In Kapitel 24 wird der Bund mit Blut besiegelt, und die Ältesten essen und trinken vor Gottes Angesicht.",
      },
      {
        range: "25-40",
        chapter: 25,
        title: "Die Stiftshütte",
        text: "Vierzig Tage lang empfängt Mose auf dem Berg den Entwurf der Stiftshütte: Lade, Gnadenstuhl, Leuchter, Tisch, Altäre und Priesterkleidung. Unterdessen macht das Volk unten ein goldenes Kalb. Mose bittet für das Volk, will Gottes Herrlichkeit sehen und hört den Namen des HERRN ausrufen als barmherzig und gnädig (34,6). Danach wird alles genau nach dem Vorbild gebaut, und die Wolke erfüllt das Zelt.",
      },
    ],
    themes: [
      {
        title: "Befreiung durch den HERRN",
        text: "Israel befreit sich nicht selbst. Gott hört das Wehklagen seines Volkes (2,24), kommt herab, um es zu retten (3,8), und führt es mit starker Hand aus Ägypten. Das Blut des Passalammes (Kapitel 12) und der Durchzug durch das Meer (Kapitel 14) werden zu den Grundbildern, in denen die übrige Bibel von Erlösung spricht.",
      },
      {
        title: "Das Gesetz als Antwort auf die Gnade",
        text: "Die Zehn Gebote beginnen nicht mit einer Forderung, sondern mit einer Erinnerung: „Ich bin der HERR, dein Gott, der ich dich aus Ägyptenland, aus dem Diensthause, geführt habe“ (20,2). Das Gesetz ist die Hausordnung eines befreiten Volkes, keine Bedingung, um befreit zu werden. Wer gerettet ist, lernt als Eigentum seines Retters zu leben.",
      },
      {
        title: "Gott will bei seinem Volk wohnen",
        text: "Das Ziel des Auszugs steht in 29,45-46: Gott will mitten unter Israel wohnen. Darum nimmt die Stiftshütte fast das halbe Buch ein. Nach dem goldenen Kalb steht dieses Wohnen auf dem Spiel, und Mose weigert sich weiterzuziehen, wenn Gottes Angesicht nicht mitgeht (33,15).",
      },
    ],
    passages: [
      {
        ref: "Exodus 3",
        chapter: 3,
        title: "Der brennende Busch",
        text: "Mose wird berufen und hört Gottes Namen: „ICH WERDE SEIN, DER ICH SEIN WERDE“ (3,14).",
      },
      {
        ref: "Exodus 12",
        chapter: 12,
        title: "Das Passa",
        text: "Das Lamm, das Blut an den Türpfosten und das Mahl in Eile, das Israel fortan jedes Jahr feiern wird (Luther nennt das Passa „Ostern“).",
      },
      {
        ref: "Exodus 14",
        chapter: 14,
        title: "Der Durchzug durch das Schilfmeer",
        text: "Eingeschlossen zwischen Wasser und Streitwagen hören die Israeliten, dass der HERR für sie streiten wird, und das Meer weicht.",
      },
      {
        ref: "Exodus 16",
        chapter: 16,
        title: "Manna in der Wüste",
        text: "Jeden Tag Brot vom Himmel, mit doppelter Menge für den Sabbat: eine Lektion in Abhängigkeit.",
      },
      {
        ref: "Exodus 20:1-17",
        chapter: 20,
        title: "Die Zehn Gebote",
        text: "Zehn Worte des Gottes, der befreit hat, zuerst über den Umgang mit ihm und dann über den Umgang mit dem Nächsten.",
      },
      {
        ref: "Exodus 32",
        chapter: 32,
        title: "Das goldene Kalb",
        text: "Götzendienst am Fuß des Berges, zerbrochene Steintafeln und Mose, der für das Volk in die Bresche springt.",
      },
    ],
    inScripture: [
      "Das 2. Buch Mose ist die Geschichte, zu der Israel immer wieder zurückkehrt. Psalmen besingen den Auszug (Psalm 78, 105, 106 und 114), Propheten wie Jesaja verheißen einen neuen Auszug aus Babel, und das Passafest hielt die Erinnerung jedes Jahr lebendig.",
      "Das Neue Testament beschreibt das Werk Christi in derselben Sprache. Auf dem Berg der Verklärung reden Mose und Elia von dem Ausgang, den er in Jerusalem erfüllen sollte (Lukas 9,31). Paulus nennt Christus unser Passalamm (1. Korinther 5,7), Johannes schreibt, dass das Wort unter uns wohnte, wörtlich: sein Zelt aufschlug (Johannes 1,14), und Jesus nennt sich selbst das wahre Brot vom Himmel (Johannes 6,32-35). Der Hebräerbrief erklärt die Stiftshütte als Schatten dessen, was in Christus Wirklichkeit geworden ist (Hebräer 8-10).",
    ],
    readingTip:
      "Lies die ersten achtzehn Kapitel als eine durchgehende Erzählung, in zwei oder drei Anläufen. Nimm bei den Kapiteln über die Stiftshütte (25-31 und 35-40) einen einfachen Grundriss dazu und folge der Bewegung von der Lade im Innersten zum Vorhof draußen. Vergleiche dann, was Gott in 25-31 aufträgt, mit dem, was das Volk in 35-40 baut: Die Beschreibungen passen fast wörtlich aufeinander.",
    related: [
      { slug: "genesis", reason: "Das Vorspiel: wie die Familie Jakobs nach Ägypten kam." },
      { slug: "leviticus", reason: "Die Fortsetzung zur Stiftshütte: wie Israel dem heiligen Gott nahen darf." },
      { slug: "hebreeen", reason: "Stiftshütte, Bund und Hoherpriester im Licht Christi erklärt." },
    ],
  },
  {
    slug: "leviticus",
    aboutAnswer:
      "Im 3. Buch Mose (Levitikus) geht es um die Frage, wie ein sündiges Volk mit einem heiligen Gott in seiner Mitte leben kann. Das Buch beschreibt Opfer, Priester, Reinheitsgesetze und den Großen Versöhnungstag und ruft Israel auf, auch im Alltag heilig zu sein.",
    author: {
      answer:
        "Das Buch nennt keinen Verfasser, doch immer wieder steht darin, dass der HERR mit Mose redete. Die jüdische und die christliche Tradition sehen deshalb in Mose den Verfasser.",
      detail:
        "Das Buch gibt sich als Worte, die Gott Mose bei der Stiftshütte und auf dem Sinai gab (1,1; 27,34). Jesus schickt einen geheilten Aussätzigen zum Priester mit dem Opfer, das Mose geboten hat (Markus 1,44), eine Vorschrift aus 3. Mose 14. Viele heutige Forscher rechnen das Buch zu einer priesterlichen Überlieferung und sehen in den Kapiteln 17-26 eine eigene Sammlung, das Heiligkeitsgesetz. Konservative evangelische Ausleger lesen es als Gesetzgebung durch Mose, auch wenn die Form später noch bearbeitet wurde.",
    },
    date: {
      answer:
        "Das Buch spielt in einem einzigen Monat am Fuß des Sinai, im zweiten Jahr nach dem Auszug. Wer Mose als Verfasser sieht, datiert es ins 15. oder 13. Jahrhundert v. Chr.; Kritiker denken an eine Endgestalt um die Zeit des Exils.",
      detail:
        "Zwischen der Aufrichtung der Stiftshütte (2. Mose 40,17) und dem Geschehen in der Wüste Sinai, mit dem das 4. Buch Mose beginnt (4. Mose 1,1), liegt genau ein Monat, und in ihn fällt das ganze 3. Buch Mose. Das Volk hatte das Zelt gerade gebaut; nun musste es lernen, wie man sich dort nähert, ohne umzukommen. Die ersten Leser waren Priester, die die Rituale ausführen mussten, und gewöhnliche Israeliten, die wissen mussten, was rein und unrein war, wann sie Feste feierten und wie sie mit ihrem Land und ihrem Nächsten umgingen.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Die Opfer",
        text: "Fünf Arten von Opfern werden beschrieben, zuerst aus der Sicht dessen, der sie bringt, danach aus der des Priesters. Das Brandopfer geht ganz in Rauch auf, das Speisopfer ist eine Gabe aus Mehl und Öl, und vom Dankopfer wird gemeinsam gegessen. Sündopfer und Schuldopfer bringen nach einer Sünde alles in Ordnung, auch wenn sie unabsichtlich geschah. Auffällig ist der Raum für Arme: Wer sich kein Lamm leisten kann, darf Tauben oder Mehl bringen (5,7-11).",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "Das Priesteramt",
        text: "Mose weiht Aaron und seine Söhne sieben Tage lang mit Blut, Öl und Opfern. Am achten Tag beginnt der Dienst, und Feuer vom HERRN verzehrt das Opfer auf dem Altar (9,24). Doch kurz darauf bringen Nadab und Abihu fremdes Feuer und kommen um. Gottes Nähe ist ein Vorrecht, das kein Mensch nach eigenem Gutdünken gestalten kann.",
      },
      {
        range: "11-15",
        chapter: 11,
        title: "Rein und unrein",
        text: "Diese Kapitel machen aus alltäglichen Dingen eine Lektion: was du isst, eine Geburt, eine Hautkrankheit, der Befall an Kleidern und Mauern, körperliche Ausflüsse. Unrein zu sein ist nicht dasselbe wie zu sündigen, aber es macht jemanden für eine Zeit unfähig, sich dem Heiligtum zu nähern. Immer gibt es einen Weg zurück, durch Warten, Waschen und Opfern. So lernt das Volk zu unterscheiden zwischen heilig und unheilig, rein und unrein (10,10).",
      },
      {
        range: "16",
        chapter: 16,
        title: "Der Große Versöhnungstag",
        text: "Einmal im Jahr geht der Hohepriester ins Allerheiligste, zuerst mit Blut für seine eigenen Sünden und dann für die des Volkes. Der Gnadenstuhl auf der Lade wird mit Blut besprengt. Ein zweiter Bock trägt die Missetaten Israels in die Wüste. Das Volk demütigt sich und ruht, denn an diesem Tag wird es vor dem HERRN gereinigt.",
      },
      {
        range: "17-27",
        chapter: 17,
        title: "Das Heiligkeitsgesetz",
        text: "Jetzt geht es bei der Heiligkeit um das ganze Leben. Kapitel 17 erklärt, warum Blut heilig ist, die Kapitel 18 und 20 schützen Ehe und Familie, und Kapitel 19 verbindet Nächstenliebe mit ehrlichen Waagen und der Sorge für den Fremden. Dann folgen die heiligen Zeiten: die jährlichen Feste vom Passa bis zum Laubhüttenfest (Kapitel 23), das Sabbatjahr und das Jubeljahr (Kapitel 25). Das Buch schließt mit Segen und Fluch und mit Regeln für Gelübde.",
      },
    ],
    themes: [
      {
        title: "Heiligkeit",
        text: "Der Kernsatz des Buches erklingt mehrmals: Israel soll heilig sein, weil Gott heilig ist (11,44-45; 19,2; 20,26). Heilig sein heißt, für Gott ausgesondert zu sein. Das reicht hier vom Altar bis an den Rand des Feldes, wo ein Teil der Ernte für den Armen und den Fremden stehen bleibt (19,9-10).",
      },
      {
        title: "Versöhnung durch Blut",
        text: "Sünde ist in diesem Buch nichts, was man einfach vergisst, sondern etwas, das bedeckt werden muss. „Des Leibes Leben ist im Blut“, und Gott hat dieses Blut auf den Altar gegeben, damit es versöhnt (17,11). Jedes Opfer zeigt, dass Vergebung etwas kostet: ein Leben anstelle eines anderen.",
      },
      {
        title: "Liebe zum Nächsten",
        text: "Levitikus ist auch das Buch des zweiten großen Gebots: „Du sollst deinen Nächsten lieben wie dich selbst“ (19,18). Dasselbe Kapitel dehnt diese Liebe auf den Fremden aus (19,33-34). Das Jubeljahr aus Kapitel 25 verhindert, dass Armut erblich wird: Land kehrt zur Familie zurück, und israelitische Sklaven kommen frei.",
      },
    ],
    passages: [
      {
        ref: "Leviticus 1",
        chapter: 1,
        title: "Das Brandopfer",
        text: "Eine ganze Gabe, die völlig in Rauch aufgeht, als ein süßer Geruch für den HERRN.",
      },
      {
        ref: "Leviticus 10:1-3",
        chapter: 10,
        title: "Nadab und Abihu",
        text: "Fremdes Feuer kurz nach der Weihe und Gottes Wort, dass er an denen geheiligt werden will, die zu ihm nahen.",
      },
      {
        ref: "Leviticus 16",
        chapter: 16,
        title: "Der Große Versöhnungstag",
        text: "Der Hohepriester hinter dem Vorhang und der Bock, der die Sünden des Volkes in die Wüste trägt.",
      },
      {
        ref: "Leviticus 19",
        chapter: 19,
        title: "Heilig im Alltag",
        text: "Von den Feldrändern bei der Ernte über den Lohn, der nicht liegen bleiben darf, bis zur Ehrfurcht vor den Alten: Heiligkeit in konkreten Geboten.",
      },
      {
        ref: "Leviticus 23",
        chapter: 23,
        title: "Die Feste des HERRN",
        text: "Der Jahreslauf Israels: Sabbat, Passa, Erstlinge, Wochenfest, Posaunenfest, Versöhnungstag und Laubhüttenfest.",
      },
      {
        ref: "Leviticus 25",
        chapter: 25,
        title: "Das Jubeljahr",
        text: "Alle fünfzig Jahre Freiheit: Land zurück an die ursprüngliche Familie und Sklaven wieder frei.",
      },
    ],
    inScripture: [
      "Ohne Levitikus bleibt vieles in der übrigen Bibel unverständlich: warum Jesus geheilte Aussätzige zu den Priestern schickt (Lukas 17,14), warum Maria nach der Geburt Jesu ein Taubenopfer bringt (Lukas 2,22-24; 3. Mose 12,8) und was Johannes der Täufer mit dem Lamm Gottes meint (Johannes 1,29).",
      "Vor allem der Hebräerbrief liest Levitikus als Vorausbild. Christus ist der Hohepriester, der nicht mit dem Blut von Böcken und Kälbern, sondern mit seinem eigenen Blut ein für alle Mal in das Heiligtum eingegangen ist (Hebräer 9,11-12). Was die Opfer immer wiederholten, hat er vollbracht. Der Ruf zur Heiligkeit bleibt: Petrus zitiert Levitikus wörtlich für Christen (1. Petrus 1,15-16).",
    ],
    readingTip:
      "Beginne nicht bei Kapitel 1, sondern bei Kapitel 16 und 19: beim Herzen und bei der Anwendung des Buches. Lies dann die Opfer mit drei Fragen zu jedem: Was bringt der Geber, was geschieht damit, und was empfängt er zurück? Halte Hebräer 9 und 10 daneben. Dann zeigt sich, dass die Einzelheiten keine trockenen Regeln sind, sondern eine Schule der Gnade.",
    related: [
      { slug: "exodus", reason: "Das Buch davor: der Bau der Stiftshütte, deren Dienst Levitikus beschreibt." },
      { slug: "hebreeen", reason: "Die Opfer und der Große Versöhnungstag vom Werk Christi her erklärt." },
      { slug: "numeri", reason: "Die Fortsetzung: Das Volk zieht mit der Stiftshütte in seiner Mitte in die Wüste." },
    ],
  },
  {
    slug: "numeri",
    aboutAnswer:
      "Im 4. Buch Mose (Numeri) geht es um die fast vierzig Jahre, die Israel in der Wüste verbrachte, zwischen dem Sinai und der Grenze Kanaans. Es erzählt, wie eine ungläubige Generation das verheißene Land verpasst und wie Gott seine Verheißung mit einer neuen Generation doch wahr macht.",
    author: {
      answer:
        "Das Buch vermerkt, dass Mose auf Befehl des HERRN die Reiseroute Israels aufschrieb (33,2). Traditionell wird das ganze Buch Mose zugeschrieben.",
      detail:
        "Numeri enthält verschiedene Arten von Stoff: Zählungen und Listen, Gesetze, Reiseberichte und sogar ein Zitat aus einem alten Liederbuch, dem Buch von den Kriegen des HERRN (21,14). Das passt zu einem Verfasser, der mit Quellen arbeitete. Viele heutige Forscher sehen das Buch als spätere Bündelung priesterlicher und älterer Überlieferungen. Wer an Mose festhält, erklärt eine Bemerkung wie die über seine große Sanftmut (12,3) meist als spätere Ergänzung oder als ehrliche Selbstbeschreibung.",
    },
    date: {
      answer:
        "Das Buch umfasst knapp vierzig Jahre, vom zweiten bis zum vierzigsten Jahr nach dem Auszug. Nach der Tradition wurde es am Ende dieser Zeit aufgeschrieben; wer eine spätere Endredaktion annimmt, denkt an das 7. bis 5. Jahrhundert v. Chr.",
      detail:
        "Das Buch beginnt am ersten Tag des zweiten Monats im zweiten Jahr (1,1) und endet in den Ebenen Moabs, am Jordan gegenüber Jericho (36,13). Dazwischen stirbt eine ganze Generation in der Wüste, auch Mirjam und Aaron (Kapitel 20). Die ersten Leser waren ihre Kinder: die Generation, die ins Land ziehen durfte und aus dem lernen sollte, was ihren Eltern widerfahren war.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Am Sinai",
        text: "Das Volk wird gezählt und rund um die Stiftshütte gelagert, drei Stämme auf jeder Seite, die Leviten am nächsten ringsum. Gott steht buchstäblich in der Mitte. Es folgen Regeln für die Gottgeweihten und der priesterliche Segen (6,24-26). Die Fürsten bringen ihre Gaben, das Passa wird in der Wüste gefeiert, und dann erhebt sich die Wolke von der Stiftshütte: der Aufbruch (10,11).",
      },
      {
        range: "11-19",
        chapter: 11,
        title: "Aufruhr in der Wüste",
        text: "Kaum unterwegs, beginnt das Klagen: über das Manna, über die Führung des Mose, über die Riesen in Kanaan. Nach dem Bericht der Kundschafter will das Volk einen Hauptmann wählen und nach Ägypten zurück, und Gott beschließt, dass diese Generation in der Wüste sterben wird. Korah und seine Rotte fordern das Priestertum; der grünende Stab Aarons zeigt, wen Gott erwählt hat.",
      },
      {
        range: "20-25",
        chapter: 20,
        title: "Zu den Ebenen Moabs",
        text: "Nach fast vierzig Jahren steht das Volk wieder bei Kades. Mirjam und Aaron sterben, und Mose verspielt seinen Einzug, weil er im Zorn den Felsen schlägt. Eine Plage giftiger Schlangen endet bei einer ehernen Schlange an einer Stange. König Balak mietet Bileam, um Israel zu verfluchen, doch was der Seher ausspricht, wird zum Segen. Trotzdem verfällt das Volk danach bei Baal-Peor dem Götzendienst und der Unzucht.",
      },
      {
        range: "26-36",
        chapter: 26,
        title: "Die neue Generation",
        text: "Eine zweite Zählung zeigt, dass von der alten Generation nur Kaleb und Josua übrig sind (26,64-65). Die Töchter Zelophehads bekommen recht mit ihrer Bitte um ein Erbteil. Josua wird zum Nachfolger des Mose bestimmt. Weiter folgen die Opfer für die Feste, der Kampf gegen Midian, die östlichen Stämme, die schon ihr Erbteil erhalten, die Reiseroute, die Grenzen des Landes und die Freistädte.",
      },
    ],
    themes: [
      {
        title: "Unglaube und seine Folgen",
        text: "Der Wendepunkt liegt in den Kapiteln 13 und 14. Dass das Land gut ist, sehen alle Kundschafter, doch zehn der zwölf sehen vor allem die Riesen. Der Unglaube des Volkes kostet eine ganze Generation den Zugang zum Land. Spätere Schreiber nutzen diese Geschichte als Warnung (Psalm 95,8-11; Hebräer 3,7-19).",
      },
      {
        title: "Gottes Treue trotz des Volkes",
        text: "Gerade in diesem dunklen Buch hört Gott nicht auf zu segnen. Er gibt Manna und Wasser, schützt das Volk vor einem Fluch, von dem es selbst nichts merkt, und wiederholt seine Verheißung durch den Mund eines heidnischen Sehers: „Gott ist nicht ein Mensch, daß er lüge“ (23,19).",
      },
      {
        title: "Führung unter Druck",
        text: "Numeri ist auch ein Buch über Autorität. Mose klagt, er könne das Volk nicht allein tragen (11,14), seine Schwester und sein Bruder wenden sich gegen ihn, und Korah fordert das Priestertum heraus. Jedes Mal bestätigt Gott die Leiter, die er erwählt hat, doch auch Mose selbst wird am Maßstab des Gehorsams gemessen.",
      },
    ],
    passages: [
      {
        ref: "Numeri 6:22-27",
        chapter: 6,
        title: "Der priesterliche Segen",
        text: "„Der HERR segne dich und behüte dich“: der Segen, den Aaron auf das Volk legen sollte und der bis heute in Kirchen erklingt.",
      },
      {
        ref: "Numeri 13-14",
        chapter: 13,
        title: "Die zwölf Kundschafter",
        text: "Ein Land, darin Milch und Honig fließt, zehn ängstliche Berichte und eine Generation, die das Land verpasst.",
      },
      {
        ref: "Numeri 20:1-13",
        chapter: 20,
        title: "Wasser aus dem Felsen in Meriba",
        text: "Mose schlägt den Felsen, statt zu ihm zu reden, und darf deshalb nicht ins Land.",
      },
      {
        ref: "Numeri 21:4-9",
        chapter: 21,
        title: "Die eherne Schlange",
        text: "Wer gebissen war und auf die Schlange an der Stange sah, blieb am Leben.",
      },
      {
        ref: "Numeri 22-24",
        chapter: 22,
        title: "Bileam und seine Eselin",
        text: "Eine Eselin, die redet, ein Engel mit gezücktem Schwert und ein Seher, der nur segnen kann, was Gott gesegnet hat.",
      },
      {
        ref: "Numeri 27:1-11",
        chapter: 27,
        title: "Die Töchter Zelophehads",
        text: "Fünf Schwestern bitten um ein Erbteil für ihre Familie, und Gott gibt ihnen recht.",
      },
    ],
    inScripture: [
      "Die übrige Schrift benutzt Numeri oft als Spiegel. Die Psalmen 78 und 106 erzählen die Wüstenjahre als Warnung nach, und Paulus schreibt, dass diese Dinge uns zum Vorbild geschehen sind (1. Korinther 10,1-11). Judas nennt Bileam und Korah in einem Atemzug als Beispiele für Verführung und Aufruhr (Judas 11).",
      "Jesus selbst erklärt seine Kreuzigung mit der ehernen Schlange: Wie Mose in der Wüste die Schlange erhöht hat, so muss des Menschen Sohn erhöht werden, damit, wer an ihn glaubt, nicht verloren geht (Johannes 3,14-15). Und der Stern aus Jakob, von dem Bileam spricht (24,17), wird in der jüdischen und christlichen Auslegung als Ankündigung des Messias gelesen.",
    ],
    readingTip:
      "Lies Numeri mit einer Karte daneben: vom Sinai nach Kades und von dort in die Ebenen Moabs. Die Listen in den Kapiteln 1-4 und 26 musst du nicht studieren, vergleiche aber die Gesamtzahlen beider Zählungen. Die Erzählungen in den Kapiteln 11-25 lesen sich flüssig und sind gut in ein oder zwei Anläufen zu schaffen. Achte dabei immer darauf, wer klagt und wie Gott reagiert.",
    related: [
      { slug: "exodus", reason: "Die erste Etappe der Reise: von Ägypten zum Sinai." },
      { slug: "deuteronomium", reason: "Die Abschiedsreden des Mose an die neue Generation in den Ebenen Moabs." },
      { slug: "hebreeen", reason: "Die Kapitel 3 und 4 nutzen die Wüstenwanderung als Warnung für Christen." },
    ],
  },
  {
    slug: "deuteronomium",
    aboutAnswer:
      "Das 5. Buch Mose (Deuteronomium) enthält die Abschiedsreden des Mose an Israel, kurz bevor das Volk den Jordan überquert. Mose wiederholt und erklärt das Gesetz für eine neue Generation und ruft sie auf, den HERRN zu lieben und ihm im verheißenen Land treu zu bleiben.",
    author: {
      answer:
        "Das Buch sagt selbst, dass Mose dieses Gesetz aufschrieb und den Priestern gab (31,9.24). Das letzte Kapitel über seinen Tod hat ein anderer hinzugefügt; die jüdische Tradition nennt dafür Josua.",
      detail:
        "Der größte Teil ist als Rede des Mose in der ersten Person gestaltet, von einem Erzähler eingeleitet (1,1-5). Jesus und die Apostel zitieren das Buch als Wort Gottes durch Mose (Matthäus 19,7-8; Apostelgeschichte 3,22). Viele Kritiker verbinden es mit dem Gesetzbuch, das unter König Josia im Tempel gefunden wurde (2. Könige 22), und sehen darin eine spätere Ausarbeitung älterer Überlieferungen. Konservative Ausleger weisen darauf hin, dass der Aufbau Verträgen zwischen Herrschern und Untergebenen aus dem zweiten Jahrtausend v. Chr. ähnelt.",
    },
    date: {
      answer:
        "Nach dem Buch selbst sprach Mose diese Worte im vierzigsten Jahr nach dem Auszug, in den Ebenen Moabs. Wer einen späteren Ursprung annimmt, datiert den Kern ins 7. Jahrhundert v. Chr., mit älteren Überlieferungen darin.",
      detail:
        "Das Buch nennt ein genaues Datum: den ersten Tag des elften Monats im vierzigsten Jahr (1,3). Sihon und Og waren besiegt, die alte Generation war gestorben, und Mose wusste, dass er selbst nicht mitgehen würde. Die ersten Hörer standen an einer Schwelle. Das Wunder des Auszugs kannten sie vor allem aus den Erzählungen ihrer Eltern, und in Kanaan würden sie auf Wohlstand, Fruchtbarkeitsgötter und die Versuchung treffen, Gott zu vergessen.",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Rückblick",
        text: "Mose beginnt nicht mit Regeln, sondern mit Geschichte. Er erzählt, wie sich das Volk in Kades weigerte, ins Land zu ziehen, wie Gott es trotzdem durch die Wüste trug, wie ein Mann seinen Sohn trägt (1,31), und wie Sihon und Og geschlagen wurden. Kapitel 4 zieht den Schluss: Am Horeb sah Israel keine Gestalt, es hörte nur eine Stimme. Darum soll es sich kein Bild von Gott machen.",
      },
      {
        range: "5-11",
        chapter: 5,
        title: "Das große Gebot",
        text: "Die Zehn Gebote erklingen erneut, nun für alle, die am Sinai noch Kinder waren. Dann folgt das Schma Israel: Der HERR ist ein einiger HERR, liebe ihn von ganzem Herzen, von ganzer Seele, von allem Vermögen (6,4-5). Mose warnt, dass Wohlstand im Land gefährlicher sein kann als Hunger in der Wüste, und erinnert das Volk daran, dass Gott es nicht erwählt hat, weil es groß oder gerecht war (7,7-8; 9,4-6).",
      },
      {
        range: "12-26",
        chapter: 12,
        title: "Die Gesetze",
        text: "Der gesetzgebende Mittelteil regelt das Leben im Land. Es wird einen Ort geben, den Gott für Opfer und Feste erwählt. Es gibt Gesetze über Richter, Könige, Priester und Propheten (Kapitel 16-18), über Krieg, Erbrecht und Ehe, und immer wieder über die Schwachen: Waise, Witwe, Fremdling und Levit. In Kapitel 26 bekennt der Bauer bei seinen Erstlingen die ganze Geschichte seines Volkes.",
      },
      {
        range: "27-34",
        chapter: 27,
        title: "Segen, Fluch und Abschied",
        text: "Auf den Bergen Ebal und Garizim soll das Volk später Segen und Fluch ausrufen. Kapitel 28 malt beide Ausgänge breit aus, und in Kapitel 30 legt Mose dem Volk Leben und Tod vor. Josua wird eingesetzt, Mose singt sein Lied und segnet die Stämme. Dann steigt er auf den Nebo, sieht das Land und stirbt. Wo er begraben liegt, weiß niemand (34,6).",
      },
    ],
    themes: [
      {
        title: "Liebe als Herz des Gesetzes",
        text: "Das 5. Buch Mose spricht auffallend oft von Liebe. Der HERR hat Israel geliebt (7,8), und Israel soll ihn von ganzem Herzen lieben (6,5; 10,12). Gehorsam ist hier keine kalte Pflicht, sondern die Antwort eines Volkes, das weiß, dass es geliebt ist. Selbst diese Liebe ist letztlich Gottes Gabe: Er wird das Herz beschneiden (30,6).",
      },
      {
        title: "Gedenken und nicht vergessen",
        text: "Das Wort „gedenken“ zieht sich wie ein roter Faden durch das Buch. Israel soll sich merken, dass es Sklave in Ägypten war (5,15; 15,15) und dass Gott es vierzig Jahre geleitet hat (8,2). Diese Geschichte soll an die Kinder weitergegeben werden, zu Hause und unterwegs (6,6-9.20-25). Mit dem Vergessen beginnt der Abfall.",
      },
      {
        title: "Das Leben wählen",
        text: "Das Buch endet mit einem dringenden Aufruf. Segen und Fluch, Leben und Tod werden dem Volk vorgelegt, mit der Bitte, das Leben zu wählen (30,19). Zugleich blickt Mose ehrlich voraus: Er erwartet Untreue und Exil, aber auch, dass Gott sein Volk zurückbringen und erneuern wird (30,1-6).",
      },
    ],
    passages: [
      {
        ref: "Deuteronomium 5",
        chapter: 5,
        title: "Die Zehn Gebote noch einmal",
        text: "Dieselben zehn Worte wie in 2. Mose 20, doch der Sabbat ist nun mit der Befreiung aus Ägypten verbunden.",
      },
      {
        ref: "Deuteronomium 6:4-9",
        chapter: 6,
        title: "Das Schma Israel",
        text: "„Höre, Israel“: das Bekenntnis zu dem einen Gott und das Gebot, ihn mit allem zu lieben, zu Hause und unterwegs.",
      },
      {
        ref: "Deuteronomium 8",
        chapter: 8,
        title: "Nicht vom Brot allein",
        text: "Das Manna lehrte Israel, dass der Mensch von allem lebt, was aus dem Mund des HERRN geht (8,3).",
      },
      {
        ref: "Deuteronomium 18:15-22",
        chapter: 18,
        title: "Ein Prophet wie Mose",
        text: "Gott verheißt einen Propheten aus der Mitte des Volkes, auf den Israel hören soll.",
      },
      {
        ref: "Deuteronomium 30:11-20",
        chapter: 30,
        title: "Leben oder Tod",
        text: "Das Gebot ist nicht fern, sondern ganz nah, im Mund und im Herzen. Darum: Wähle das Leben.",
      },
      {
        ref: "Deuteronomium 34",
        chapter: 34,
        title: "Der Tod des Mose",
        text: "Mose sieht das Land vom Nebo aus und stirbt; nie wieder stand in Israel ein Prophet auf wie er.",
      },
    ],
    inScripture: [
      "Das 5. Buch Mose gehört zu den Büchern, die im Neuen Testament am häufigsten zitiert werden. Als Jesus in der Wüste vom Teufel versucht wird, antwortet er dreimal mit einem Wort aus diesem Buch (Matthäus 4,1-11). Das größte Gebot, das er nennt, ist das Schma Israel (Matthäus 22,37). Und den Propheten wie Mose (18,15) beziehen Petrus und Stephanus auf Jesus (Apostelgeschichte 3,22; 7,37).",
      "Auch innerhalb des Alten Testaments wirkt das Buch weiter. Die Bücher von Josua bis zu den Königen beurteilen Volk und Könige immer nach dem Maßstab dieses Buches, und die Propheten rufen zurück zu dem Bund, der in den Ebenen Moabs erneuert wurde. Paulus nutzt 30,12-14, um zu zeigen, dass das Wort vom Glauben nahe ist, in Christus (Römer 10,6-8).",
    ],
    readingTip:
      "Lies das 5. Buch Mose als Predigt, nicht als Gesetzbuch: am besten laut, im Ton eines alten Führers, der Abschied nimmt. Lies zuerst die Kapitel 1-11 und 27-34, um der Linie zu folgen, und danach die Gesetze in 12-26 mit der Frage, was sie von Gottes Herz für die Schwachen zeigen. Halte Matthäus 4 daneben, um zu sehen, wie Jesus dieses Buch gebraucht hat.",
    related: [
      { slug: "numeri", reason: "Die Wüstenjahre, auf die Mose in seiner ersten Rede zurückblickt." },
      { slug: "jozua", reason: "Die Fortsetzung: Josua führt das Volk in das Land, das Mose nur sehen durfte." },
      { slug: "mattheus", reason: "Jesus widersteht der Versuchung in der Wüste mit drei Worten aus dem 5. Buch Mose." },
    ],
  },
  {
    slug: "jozua",
    aboutAnswer:
      "In Josua geht es um den Einzug Israels in Kanaan unter der Führung Josuas, des Nachfolgers des Mose. Das Buch erzählt von der Eroberung des Landes, seiner Verteilung an die zwölf Stämme und vom Aufruf an das Volk, allein dem HERRN zu dienen.",
    author: {
      answer:
        "Das Buch nennt keinen Verfasser für das Ganze. Die jüdische Tradition schreibt den größten Teil Josua selbst zu, der nach 24,26 Worte in das Gesetzbuch Gottes schrieb.",
      detail:
        "Den Bericht über Tod und Begräbnis Josuas (24,29-33) muss ein anderer hinzugefügt haben. Wendungen wie „bis auf diesen Tag“ deuten auf einen gewissen Abstand zu den Ereignissen, auch wenn das Buch sagt, Rahab wohne noch in Israel (6,25). Viele heutige Forscher sehen Josua als Teil eines größeren Geschichtswerks von Josua bis zu den Königsbüchern, das um die Zeit des Exils seine Form bekam.",
    },
    date: {
      answer:
        "Die Ereignisse folgen direkt auf den Tod des Mose: nach traditioneller Datierung um 1400 v. Chr., nach anderen im 13. Jahrhundert v. Chr. Die Tradition lässt das Buch kurz danach entstehen; Kritiker denken an das 7. oder 6. Jahrhundert v. Chr.",
      detail:
        "Kanaan war damals ein Flickenteppich aus Stadtstaaten mit je eigenem König, wie die Liste der einunddreißig besiegten Könige zeigt (Kapitel 12). Wie die Eroberung genau verlief und was die Archäologie dazu sagt, ist unter Forschern umstritten. Auch das Buch selbst räumt ein, dass noch viel Land einzunehmen war (13,1). Die ersten Leser sollten wissen, was sie von Gott bekommen hatten und was er von ihnen verlangte.",
    },
    structure: [
      {
        range: "1-5",
        chapter: 1,
        title: "Der Einzug",
        text: "Gott macht Josua Mut: Wie er mit Mose war, will er auch mit ihm sein (1,5). Zwei Kundschafter werden in Jericho von Rahab versteckt, die bekennt, dass der HERR Gott ist oben im Himmel und unten auf Erden (2,11). Der Jordan weicht, sobald die Priester mit der Lade hineintreten, und zwölf Steine bleiben als Gedenkzeichen zurück. In Gilgal werden die Männer beschnitten, das Passa wird gefeiert, und das Manna hört auf.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "Die Eroberungen",
        text: "Jericho fällt, nachdem man sieben Tage schweigend um die Stadt gezogen ist und die Widderhörner geblasen hat. Bei Ai geht es schief, weil Achan Beute versteckt hat, und erst als er entlarvt ist, folgt der Sieg. Die Gibeoniter erschleichen sich mit alten Kleidern und schimmligem Brot einen Bund. An einem langen Schlachttag stehen Sonne und Mond still, und danach folgen Feldzüge nach Süden und nach Norden.",
      },
      {
        range: "13-21",
        chapter: 13,
        title: "Die Verteilung",
        text: "Das Land wird durch das Los unter die Stämme verteilt, mit Grenzen und Städten bis ins Einzelne. Kaleb, inzwischen fünfundachtzig, bittet um das Bergland von Hebron und bekommt es. Sechs Freistädte bieten dem Schutz, der jemanden ohne Absicht getötet hat, und die Leviten erhalten Städte über das ganze Land verteilt. Der Teil schließt mit der Feststellung, dass kein gutes Wort Gottes unerfüllt blieb (21,45).",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Abschied und Entscheidung",
        text: "Die Stämme östlich des Jordans bauen einen Altar, der fast zum Bürgerkrieg führt, bis sich zeigt, dass er als Zeuge gedacht ist und nicht als Konkurrenz. Josua hält zwei Abschiedsreden. In Sichem stellt er das Volk vor die Wahl, wem es dienen will, und schließt einen Bund. Das Buch endet mit drei Gräbern: dem Josuas, dem Josephs und dem des Priesters Eleasar.",
      },
    ],
    themes: [
      {
        title: "Gott gibt das Land",
        text: "Das Land ist in Josua keine Beute, die Israel sich selbst erobert, sondern ein Geschenk: Gott sagt, dass er es ihnen gegeben hat (1,3; 6,2). Die Siege kommen vom HERRN, der für Israel streitet (10,14; 23,3). Der Schluss bestätigt, dass Gott alle seine Verheißungen gehalten hat (21,43-45; 23,14).",
      },
      {
        title: "Gehorsam und Treue",
        text: "Erfolg hängt in diesem Buch nicht von der Heeresstärke ab, sondern von der Treue zu Gottes Wort. Josua soll das Gesetzbuch Tag und Nacht betrachten (1,8). Bei Ai zeigt sich, wie der Ungehorsam eines Mannes das ganze Volk trifft (Kapitel 7), und in Sichem muss das Volk selbst wählen, wem es dient (24,15).",
      },
      {
        title: "Außenstehende, die dazugehören",
        text: "Rahab aus Jericho und die Gibeoniter gehören zu den Völkern, die vertrieben werden sollten, werden aber verschont und aufgenommen. Gleichzeitig trifft das Gericht Achan, einen Israeliten aus dem Stamm Juda. Das Buch zeigt, dass die Zugehörigkeit zum Volk Gottes letztlich nicht an der Herkunft hängt, sondern an der Haltung zum HERRN.",
      },
    ],
    passages: [
      {
        ref: "Jozua 1:1-9",
        chapter: 1,
        title: "Sei getrost und freudig",
        text: "Gottes Auftrag an Josua nach dem Tod des Mose, mit der Zusage, ihn nicht zu verlassen noch von ihm zu weichen.",
      },
      {
        ref: "Jozua 2",
        chapter: 2,
        title: "Rahab und die Kundschafter",
        text: "Eine Frau in Jericho entscheidet sich für den Gott Israels und knüpft ein rotes Seil an ihr Fenster.",
      },
      {
        ref: "Jozua 3-4",
        chapter: 3,
        title: "Durch den Jordan",
        text: "Der Fluss weicht vor der Lade, und zwölf Steine werden zum Gedenkzeichen für die Kinder, die später fragen, was sie bedeuten.",
      },
      {
        ref: "Jozua 6",
        chapter: 6,
        title: "Der Fall Jerichos",
        text: "Sieben Tage Umzug, Posaunen aus Widderhörnern und eine Mauer, die am siebten Tag einstürzt.",
      },
      {
        ref: "Jozua 10:1-15",
        chapter: 10,
        title: "Sonne und Mond stehen still",
        text: "Während der Schlacht bei Gibeon betet Josua, und der Tag wird verlängert, bis der Sieg entschieden ist.",
      },
      {
        ref: "Jozua 24",
        chapter: 24,
        title: "Die Entscheidung in Sichem",
        text: "„So erwählt euch heute, wem ihr dienen wollt“: Josua wählt für sich und sein Haus den HERRN (24,15).",
      },
    ],
    inScripture: [
      "Josua ist die Brücke zwischen den Büchern Mose und der Geschichte Israels im Land. Das Buch zeigt, wie die Verheißung an Abraham (1. Mose 15,18-21) Wirklichkeit wird, und zugleich, dass das Werk nicht fertig ist: Das Richterbuch beginnt mit dem, was noch nicht erobert war.",
      "Josua trägt denselben Namen wie Jesus. Im Griechischen ist es ein und derselbe Name, der bedeutet, dass der HERR rettet; in Hebräer 4,8 steht deshalb im Griechischen der Name Jesus, wo Josua gemeint ist. Der Vers hält fest, dass Josua dem Volk die endgültige Ruhe nicht geben konnte: Sie steht noch offen für alle, die glauben. Rahab steht im Stammbaum Jesu (Matthäus 1,5) und wird für ihren Glauben (Hebräer 11,31) und ihre Werke (Jakobus 2,25) gelobt.",
    ],
    readingTip:
      "Lies zuerst die Kapitel 1-11 und 22-24 am Stück; dort steckt die Erzählung. Blättere dann mit einer Bibelkarte durch die Kapitel 13-21 und such Orte auf, die später wiederkommen, etwa Hebron, Silo und Sichem. Wenn dir die Gewalt im Buch zu schaffen macht, lies auch 1. Mose 15,16 und 5. Mose 9,4-5, wo das Gericht über die Kanaaniter mit ihrer eigenen Gottlosigkeit verbunden wird.",
    related: [
      { slug: "deuteronomium", reason: "Das Buch davor: Mose bereitet das Volk auf das Land vor, in das Josua einzieht." },
      { slug: "richteren", reason: "Die Fortsetzung: was geschieht, wenn die Generation Josuas gestorben ist." },
      { slug: "hebreeen", reason: "Die Kapitel 4 und 11 über die Ruhe, die Josua nicht geben konnte, und über Rahab." },
    ],
  },
  {
    slug: "richteren",
    aboutAnswer:
      "Im Buch Richter geht es um die Zeit zwischen dem Tod Josuas und dem Aufkommen der Könige, als Israel immer wieder von Gott abirrte. Jedes Mal sendet Gott einen Richter, der das Volk rettet, doch nach jeder Rettung sinkt es tiefer.",
    author: {
      answer:
        "Das Richterbuch ist anonym. Die jüdische Tradition nennt Samuel als Verfasser, doch das Buch selbst sagt darüber nichts.",
      detail:
        "Die wiederholte Bemerkung, dass zu der Zeit kein König in Israel war (17,6; 18,1; 19,1; 21,25), weist auf einen Verfasser hin, der das Königtum schon kannte und auf die Zeit davor zurückblickte. Das passt zur frühen Königszeit und damit zur Tradition um Samuel. Viele heutige Forscher sehen das Buch als Teil des großen Geschichtswerks von Josua bis zu den Königen, zusammengestellt aus älteren Erzählungen und Liedern wie dem Lied Deboras in Kapitel 5.",
    },
    date: {
      answer:
        "Die Erzählungen umfassen die Jahrhunderte zwischen dem Einzug in Kanaan und dem Beginn des Königtums unter Saul, um 1050 v. Chr. Die Tradition lässt das Buch in der frühen Königszeit entstehen; Kritiker denken an eine Endgestalt im 7. oder 6. Jahrhundert v. Chr.",
      detail:
        "In dieser Zeit hatte Israel keine zentrale Führung. Die Stämme wohnten verstreut zwischen Kanaanitern, die nicht vertrieben waren, und wurden von Nachbarn wie Moab, Midian, Ammon und den aufstrebenden Philistern bedroht. Die Richter waren meist keine Richter im heutigen Sinn, sondern von Gott berufene Befreier für einen oder einige Stämme. Manche können gleichzeitig in verschiedenen Gegenden gewirkt haben, sodass man die Jahreszahlen im Buch nicht einfach zusammenzählen darf.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Unvollendete Eroberung",
        text: "Nach dem Tod Josuas ziehen die Stämme weiter, doch immer öfter heißt es, dass sie die Bewohner nicht vertrieben. In Bochim wirft der Engel des HERRN dem Volk vor, seinem Bund nicht gehorcht zu haben, und das Volk weint. Kapitel 2 liefert dann das Drehbuch für den Rest: Götzendienst, Unterdrückung, Rettung durch einen Richter und nach dessen Tod erneuter Abfall.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Die ersten Richter",
        text: "Othniel erlöst das Volk von einem König aus Mesopotamien. Der linkshändige Ehud tötet König Eglon von Moab mit einem verborgenen Schwert, und Samgar schlägt die Philister mit einem Ochsenstecken. Dann ruft die Prophetin Debora Barak auf, gegen Sisera in den Kampf zu ziehen, doch die Ehre fällt einer anderen Frau zu: Jael. Das Lied Deboras besingt den Sieg in alter, kraftvoller Dichtung.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "Gideon, Abimelech, Jephthah",
        text: "Gideon wird berufen, während er aus Angst vor Midian in einer Kelter Weizen drischt. Mit dreihundert Mann, Posaunen und Krügen schlägt er eine Übermacht. Er lehnt das Königtum ab, doch sein Sohn Abimelech reißt es mit Gewalt an sich und kommt durch einen Mühlstein um. Jephthah, ein verstoßener Sohn, besiegt Ammon, doch sein unbedachtes Gelübde trifft seine Tochter; ob sie geopfert oder lebenslang Gott geweiht wurde, ist unter Auslegern umstritten.",
      },
      {
        range: "13-16",
        chapter: 13,
        title: "Simson",
        text: "Ein Engel kündigt einer unfruchtbaren Frau an, dass sie einen Sohn bekommen wird, der von Mutterleib an ein Gottgeweihter sein soll. Simson bekommt gewaltige Kraft, wenn der Geist des HERRN über ihn kommt, folgt aber vor allem seinen eigenen Augen: eine Braut aus den Philistern, ein Rätsel, Füchse mit Fackeln, ein Eselskinnbacken. Delila entlockt ihm sein Geheimnis. Blind und gefesselt bittet er noch einmal um Kraft und stirbt mit den Philistern im Tempel Dagons.",
      },
      {
        range: "17-21",
        chapter: 17,
        title: "Zwei Schreckensgeschichten",
        text: "Ein Mann in Ephraim macht sich ein eigenes Götterbild und mietet einen Leviten als Hauspriester; der Stamm Dan raubt beides und überfällt eine Stadt, die still und sorglos lebte. Danach wird die Nebenfrau eines Leviten in Gibea missbraucht und getötet, was in einen Krieg mündet, in dem der Stamm Benjamin beinahe ausgerottet wird. Diese Kapitel zeigen, wie weit Israel von Gott abgetrieben ist.",
      },
    ],
    themes: [
      {
        title: "Eine Spirale nach unten",
        text: "Das Muster aus 2,11-19 wiederholt sich, doch jede Runde geht tiefer. Othniel ist noch ein vorbildlicher Richter; das Buch endet bei Simson und bei Geschichten, in denen kein Richter mehr auftritt. Sünde ist hier kein Stillstand, sondern ein Weg abwärts, der das ganze Volk mitreißt.",
      },
      {
        title: "Gottes Geduld und Erbarmen",
        text: "Auffällig ist, wie oft Gott von Neuem rettet. Das Wehklagen seines Volkes erbarmt ihn (2,18), und es jammert ihn, dass Israel so geplagt wird (10,16). Die Richter sind keine Helden aus sich selbst, sondern Menschen, über die der Geist des HERRN kommt (3,10; 6,34; 14,6).",
      },
      {
        title: "Die Sehnsucht nach einem guten König",
        text: "Der Schlusssatz, dass jeder tat, was ihn recht deuchte (21,25), ist Diagnose und Frage zugleich. Gideon lehnt das Königtum ab, weil der HERR König ist (8,23), doch das Volk braucht eine Führung, die Gott fürchtet. So bereitet das Buch den Weg für David.",
      },
    ],
    passages: [
      {
        ref: "Richteren 2:11-23",
        chapter: 2,
        title: "Das Muster",
        text: "Das Drehbuch des ganzen Buches in wenigen Versen: Abfall, Unterdrückung, Rettung und wieder Abfall.",
      },
      {
        ref: "Richteren 4-5",
        chapter: 4,
        title: "Debora und Jael",
        text: "Eine Prophetin, die führt, ein zögernder Heerführer und ein Lied, das den Sieg besingt.",
      },
      {
        ref: "Richteren 6-7",
        chapter: 6,
        title: "Gideon und die dreihundert",
        text: "Ein Fell, ein ausgedünntes Heer und ein Sieg, von dem niemand sagen kann, Israel habe ihn selbst errungen.",
      },
      {
        ref: "Richteren 11",
        chapter: 11,
        title: "Jephthah und sein Gelübde",
        text: "Ein verstoßener Sohn wird Anführer, doch ein übereiltes Gelübde endet in Leid.",
      },
      {
        ref: "Richteren 16",
        chapter: 16,
        title: "Simson und Delila",
        text: "Der stärkste Mann Israels verliert seine Kraft, seine Augen und seine Freiheit und findet im Sterben noch einmal zu seiner Berufung.",
      },
    ],
    inScripture: [
      "Richter steht zwischen der Ruhe unter Josua und dem Aufkommen des Königtums in den Samuelbüchern. Es zeigt, was geschieht, wenn eine Generation heranwächst, die den HERRN nicht kennt (2,10). Das Buch Rut spielt in derselben Zeit und zeigt die andere Seite: Treue im Kleinen, in Bethlehem.",
      "Hebräer 11,32-34 nennt Gideon, Barak, Simson und Jephthah unter den Glaubenszeugen, nicht weil sie vorbildlich lebten, sondern weil sie Gott vertrauten. Ihre Gebrochenheit macht deutlich, dass Israel einen besseren Erlöser brauchte. Die christliche Auslegung sieht deshalb in den Richtern einen Schatten Christi: einen vom Geist gesalbten Retter, der anders als sie vollkommen treu bleibt.",
    ],
    readingTip:
      "Lies das Richterbuch mit Stift und Papier. Notiere bei jedem Richter die Sünde, den Feind, die Dauer der Unterdrückung, die Art der Rettung und die Jahre der Ruhe. So siehst du selbst, wo das Muster ins Stocken gerät. Die letzten fünf Kapitel sind roh; lies sie nicht, um zu erschrecken, sondern um zu sehen, wo eine Gesellschaft endet, die Gott loslässt.",
    related: [
      { slug: "jozua", reason: "Die Vorgeschichte: wie das Land eingenommen und verteilt wurde." },
      { slug: "ruth", reason: "Eine Geschichte aus derselben Zeit, von Treue statt Abfall." },
      { slug: "1-samuel", reason: "Die Fortsetzung: Samuel, der letzte Richter, und der Beginn des Königtums." },
    ],
  },
  {
    slug: "ruth",
    aboutAnswer:
      "Im Buch Rut geht es um eine moabitische Witwe, die ihrer Schwiegermutter Naemi treu bleibt und mit ihr nach Bethlehem geht. Dort heiratet sie Boas, der als Löser für die beiden sorgt, und sie wird die Urgroßmutter von König David.",
    author: {
      answer:
        "Das Buch Rut ist anonym. Die jüdische Tradition (der Talmud) nennt Samuel als Verfasser, doch beweisen lässt sich das nicht.",
      detail:
        "Das Geschlechtsregister am Schluss reicht bis David (4,17-22), der Verfasser kannte David also schon als bedeutende Gestalt. Weil Samuel starb, bevor David König wurde, bezweifeln viele die traditionelle Zuschreibung. Der Erzähler erklärt auch einen alten Brauch, das Ausziehen eines Schuhs bei einer Übertragung (4,7), was auf einen gewissen Abstand zu den Ereignissen deutet. Wer auch immer das Buch schrieb, tat es mit großer Erzählkunst: Jedes Kapitel ist eine sorgfältig gebaute Szene.",
    },
    date: {
      answer:
        "Die Geschichte spielt in der Richterzeit, um das 12. oder 11. Jahrhundert v. Chr. Wann das Buch niedergeschrieben wurde, wissen wir nicht sicher; die Schätzungen reichen von der Regierung Davids bis in die Zeit nach dem Exil.",
      detail:
        "Der erste Satz versetzt Rut in die Zeit, da die Richter regierten, eine Zeit des Abfalls und der Gewalt. Vor diesem Hintergrund ist das Buch eine Wohltat. Die Handlung spielt in der Erntezeit, vom Beginn der Gerstenernte bis zum Ende der Weizenernte (1,22; 2,23), weshalb es in der jüdischen Tradition am Wochenfest gelesen wird. Manche Kritiker lesen es als Protest gegen das Verbot der Mischehen zur Zeit Esras, doch der Text selbst sagt darüber nichts.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Verlust",
        text: "Eine Hungersnot treibt Elimelech mit Naemi und ihren zwei Söhnen nach Moab. Dort sterben der Vater und beide Söhne, die moabitische Frauen geheiratet hatten. Naemi beschließt, nach Bethlehem zurückzukehren. Orpa nimmt Abschied, doch Rut bleibt bei ihr und schwört ihr Treue bis in den Tod. In Bethlehem will Naemi nicht mehr bei ihrem Namen genannt werden: Voll zog sie aus, leer hat der HERR sie heimgebracht (1,21).",
      },
      {
        range: "2",
        chapter: 2,
        title: "Das Feld des Boas",
        text: "Rut geht hinter den Schnittern Ähren lesen, wie es das Gesetz Armen und Fremden erlaubte. Es begab sich eben, sagt der Erzähler mit einem Augenzwinkern, dass sie auf das Feld des Boas kommt, eines Verwandten Elimelechs. Boas hat gehört, was sie für Naemi getan hat, beschützt sie und lässt die Schnitter zusätzliche Halme für sie fallen. Naemi erkennt Gottes Hand: Dieser Mann ist einer ihrer Löser.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Die Tenne",
        text: "Naemi ersinnt einen gewagten Plan. Rut geht nachts zur Tenne, legt sich Boas zu Füßen und bittet ihn, seine Decke über sie zu breiten, denn er ist Löser. Boas rühmt ihre Treue und nennt sie ein tugendsames Weib, doch es gibt einen näheren Verwandten, der zuerst das Recht hat. Er verspricht, die Sache rasch zu regeln.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Der Löser",
        text: "Im Tor von Bethlehem legt Boas die Sache dem näheren Löser vor, in Gegenwart von zehn Ältesten. Der will wohl das Land, aber nicht die Pflicht, Rut zu heiraten und den Namen des Verstorbenen zu erhalten. Boas übernimmt beides. Rut bekommt einen Sohn, Obed, und die Frauen von Bethlehem sagen, Naemi sei ein Sohn geboren.",
      },
    ],
    themes: [
      {
        title: "Treue Liebe",
        text: "Das hebräische Wort chesed, bei Luther oft mit Barmherzigkeit wiedergegeben, ist der Schlüssel des Buches. Naemi bittet um Gottes Barmherzigkeit für ihre Schwiegertöchter (1,8), und Boas lobt Rut, weil sie ihre Liebe hernach noch besser gezeigt hat als zuvor (3,10). Gottes Treue wirkt weiter in der Treue gewöhnlicher Menschen.",
      },
      {
        title: "Der Löser",
        text: "Ein Löser war ein Verwandter, der einem verarmten Angehörigen zu Hilfe kam, indem er Land zurückkaufte oder den Familiennamen bewahrte (3. Mose 25,25; vergleiche 5. Mose 25,5-10). Boas tut freiwillig mehr, als er muss. Er zahlt den Preis, damit zwei Witwen wieder eine Zukunft haben.",
      },
      {
        title: "Gottes verborgene Führung",
        text: "Gott greift in diesem Buch nirgends spektakulär ein. Es gibt keine Wunder und keine Visionen, nur eine Ernte, ein Feld und ein Gespräch im Tor. Doch das Buch sagt, dass der HERR sein Volk heimgesucht hat (1,6) und Rut einen Sohn gab (4,13). Hinter dem Gewöhnlichen zeigt sich ein Plan, der auf David zuläuft.",
      },
    ],
    passages: [
      {
        ref: "Ruth 1:16-17",
        chapter: 1,
        title: "Dein Volk ist mein Volk",
        text: "Ruts Versprechen an Naemi, eines der bekanntesten Treueversprechen der Bibel.",
      },
      {
        ref: "Ruth 2",
        chapter: 2,
        title: "Ährenlesen auf dem Feld",
        text: "Rut begegnet Boas, der ihr Schutz bietet und zusätzliches Korn für sie liegen lässt.",
      },
      {
        ref: "Ruth 3:9",
        chapter: 3,
        title: "Breite deine Decke über mich",
        text: "Ruts Bitte an Boas auf der Tenne. Im Hebräischen steht das Wort für Flügel, dasselbe Bild wie im Segen des Boas in 2,12.",
      },
      {
        ref: "Ruth 4:1-12",
        chapter: 4,
        title: "Die Verhandlung im Tor",
        text: "Boas regelt die Lösung vor Zeugen, und die Ältesten segnen die Ehe.",
      },
      {
        ref: "Ruth 4:17-22",
        chapter: 4,
        title: "Das Geschlecht Davids",
        text: "Das Buch endet mit einem Stammbaum von Perez bis David.",
      },
    ],
    inScripture: [
      "In unserer Bibel steht Rut zwischen Richtern und Samuel, und dort gehört es auch inhaltlich hin: Es verbindet die dunkle Zeit der Richter mit dem Kommen König Davids. In vielen Ausgaben der hebräischen Bibel steht es bei den „Schriften“, direkt nach den Sprüchen, die mit dem Lob der tüchtigen Frau enden. Boas nennt Rut mit demselben Wort ein tugendsames Weib (3,11).",
      "Matthäus nennt Rut mit Namen im Stammbaum Jesu (Matthäus 1,5), neben anderen Frauen von außerhalb Israels. So wird schon früh sichtbar, dass der Messias auch für die Völker kommt. Boas, der den Preis zahlt, um zu erlösen, was verloren war, ist eines der schönsten Vorausbilder des Erlösers, der in Christus vollkommen erscheint.",
    ],
    readingTip:
      "Lies Rut in einem Zug; es dauert eine Viertelstunde. Lies es dann noch einmal Kapitel für Kapitel und achte auf die Schauplätze: Moab, der Weg, das Feld, die Tenne, das Tor. Achte auch auf die Segenswünsche, die in fast jeder Begegnung wiederkehren. Lies zum Schluss Richter 19, das ebenfalls in Bethlehem beginnt: Dann fällt auf, wie anders es hier zugeht.",
    related: [
      { slug: "richteren", reason: "Dieselbe Zeit, aber von der dunklen Seite gesehen." },
      { slug: "1-samuel", reason: "Die Linie, die bei Obed beginnt, läuft weiter zu David, der in Bethlehem gesalbt wird." },
      { slug: "mattheus", reason: "Der Stammbaum Jesu, in dem Boas und Rut genannt werden." },
    ],
  },
  {
    slug: "1-samuel",
    aboutAnswer:
      "Im 1. Buch Samuel geht es um den Übergang von der Richterzeit zum Königtum in Israel. Es erzählt vom Propheten Samuel, von Saul als erstem König, der wegen Ungehorsams verworfen wird, und vom jungen David, der gesalbt wird und fliehen muss.",
    author: {
      answer:
        "Das 1. Buch Samuel ist anonym. Die jüdische Tradition sagt, Samuel habe den Anfang geschrieben und die Propheten Nathan und Gad hätten das Werk vollendet, mit Verweis auf 1. Chronik 29,29.",
      detail:
        "Samuel kann das Buch nicht ganz selbst geschrieben haben: Sein Tod wird schon in 25,1 berichtet. Die Bemerkung, Ziklag gehöre bis heute den Königen Judas (27,6), setzt voraus, dass Juda schon eigene Könige hatte, also nach der Reichsteilung. In der hebräischen Bibel bilden 1. und 2. Samuel ein Buch; die Teilung stammt aus der griechischen Übersetzung. Heutige Forscher sehen darin eine Zusammenstellung älterer Erzählungen, etwa einer Erzählung über die Lade und einer über Davids Aufstieg.",
    },
    date: {
      answer:
        "Die Ereignisse spielen ungefähr zwischen 1100 und 1010 v. Chr. Konservative Ausleger lassen das Buch kurz nach der Reichsteilung (um 930 v. Chr.) seine Form bekommen; viele Kritiker denken an eine Endredaktion im 7. oder 6. Jahrhundert v. Chr.",
      detail:
        "Israel wurde damals von den Philistern bedroht, die die Küstenebene beherrschten und das Schmieden von Eisen in der Hand hatten (13,19-22). Das Heiligtum stand in Silo bei der Lade, bis diese im Kampf verloren ging. Der Ruf nach einem König kam also nicht aus heiterem Himmel: Das Volk wollte einen Anführer, der vor ihm her in den Krieg zog (8,20). Die Frage des Buches ist, ob dieser König Gottes Königtum anerkennen oder ersetzen würde.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Samuel",
        text: "Hanna, kinderlos und gekränkt, bittet in Silo um einen Sohn und verspricht ihn dem HERRN. Ihr Lobgesang preist den Gott, der die Niedrigen erhöht. Der junge Samuel hört nachts Gottes Stimme, während Elis Haus an den Sünden seiner Söhne zugrunde geht. Die Philister erbeuten die Lade, doch sie bringt ihnen nur Unheil. Bei Eben-Ezer bekennt Samuel: „Bis hierher hat uns der HERR geholfen“ (7,12).",
      },
      {
        range: "8-15",
        chapter: 8,
        title: "Saul",
        text: "Die Ältesten verlangen einen König, und Gott sagt zu Samuel, dass das Volk nicht ihn, sondern Gott als König verwirft (8,7). Dennoch gibt er ihnen einen. Saul, groß und stattlich, wird im Verborgenen gesalbt und befreit Jabes in Gilead. Doch in Gilgal bringt er selbst das Opfer, weil Samuel zu lange ausbleibt, und nach dem Kampf gegen Amalek verschont er, was vernichtet werden sollte. Gott verwirft ihn als König.",
      },
      {
        range: "16-20",
        chapter: 16,
        title: "David wird gesalbt",
        text: "In Bethlehem salbt Samuel den jüngsten Sohn Isais, den Hirten, den niemand mitgezählt hatte. David kommt als Harfenspieler an den Hof des gequälten Saul und besiegt Goliath im Namen des HERRN Zebaoth. Das Volk jubelt ihm zu, Saul wird eifersüchtig und will ihn töten. Jonathan, der Kronprinz, schließt mit David einen Freundschaftsbund und warnt ihn mit Pfeilen auf dem Feld, dass er fliehen muss.",
      },
      {
        range: "21-31",
        chapter: 21,
        title: "David auf der Flucht",
        text: "David lebt jahrelang als Flüchtling, zuerst in der Höhle Adullam mit einer Schar Gescheiterter, später sogar bei den Philistern. Zweimal hat er Saul in seiner Gewalt und verschont ihn, weil er an den Gesalbten des HERRN nicht die Hand legen will. Abigail bewahrt ihn vor Blutvergießen. In höchster Not befragt Saul eine Wahrsagerin in En-Dor und fällt mit seinen Söhnen auf dem Gilboa.",
      },
    ],
    themes: [
      {
        title: "Gott sieht das Herz an",
        text: "Beim Königtum geht es in diesem Buch nicht um Aussehen oder Kraft. Saul überragt alle um Schulterhöhe (9,2), doch bei der Salbung Davids sagt Gott: „ein Mensch sieht, was vor Augen ist; der HERR aber sieht das Herz an“ (16,7). So werden kleine und unerwartete Menschen zu Hauptpersonen: Hanna, Samuel, David.",
      },
      {
        title: "Gehorsam ist besser als Opfer",
        text: "Saul verliert sein Königtum nicht aus Mangel an Frömmigkeit, sondern durch Gehorsam nach Auswahl. Er opfert zwar, tut aber nicht, was Gott gesagt hat. Samuels Antwort ist scharf: „Gehorsam ist besser denn Opfer“ (15,22). Äußere Frömmigkeit ersetzt kein Herz, das hört.",
      },
      {
        title: "Gott als König und der König Israels",
        text: "Die Bitte um einen König ist eine Verwerfung Gottes als König (8,7), und doch nimmt Gott das Königtum in seinen Plan hinein. Schon Hanna spricht prophetisch von Gottes Gesalbtem (2,10), bevor Israel überhaupt einen König hat. Gut regiert ein König in diesem Buch nur, wenn er sich selbst unter Gott beugt.",
      },
    ],
    passages: [
      {
        ref: "1 Samuël 1-2",
        chapter: 1,
        title: "Hannas Gebet und Lobgesang",
        text: "Eine kinderlose Frau schüttet Gott ihr Herz aus und singt später von dem Gott, der die Armen aus dem Staub erhebt.",
      },
      {
        ref: "1 Samuël 3",
        chapter: 3,
        title: "Die Berufung Samuels",
        text: "„Rede, denn dein Knecht hört“: Ein Junge lernt in der Nacht, Gottes Stimme zu erkennen.",
      },
      {
        ref: "1 Samuël 8",
        chapter: 8,
        title: "Das Volk will einen König",
        text: "Die Forderung nach einem König, wie alle Völker ihn haben, und Samuels Warnung, was das kosten wird.",
      },
      {
        ref: "1 Samuël 16",
        chapter: 16,
        title: "Die Salbung Davids",
        text: "Der jüngste Sohn wird von den Schafen geholt, und Gott erwählt gerade ihn.",
      },
      {
        ref: "1 Samuël 17",
        chapter: 17,
        title: "David und Goliath",
        text: "Ein Hirtenjunge mit einer Schleuder gegen einen gepanzerten Riesen, im Namen des Gottes, den Goliath verhöhnt hatte.",
      },
      {
        ref: "1 Samuël 24",
        chapter: 24,
        title: "David verschont Saul",
        text: "In einer Höhle bei En-Gedi schneidet David nur einen Zipfel von Sauls Rock ab, und selbst das belastet sein Gewissen.",
      },
    ],
    inScripture: [
      "Das 1. Buch Samuel verbindet die Richterzeit mit der Königszeit. Samuel ist der letzte Richter und der erste in einer langen Reihe von Propheten, die Königen ins Gewissen reden. Mehrere Psalmen gehören nach ihrer Überschrift in diese Zeit, etwa Psalm 34, 52, 54, 56, 57 und 59, aus den Tagen, als David auf der Flucht war.",
      "Im Neuen Testament klingt Hannas Lobgesang in dem der Maria nach (Lukas 1,46-55): Beide preisen den Gott, der Gewaltige vom Thron stößt und Niedrige erhebt. Jesus beruft sich auf David, der in der Not die Schaubrote aß (Markus 2,25-26). Paulus fasst die Geschichte mit Gottes Wort zusammen, er habe in David einen Mann nach seinem Herzen gefunden (Apostelgeschichte 13,22). David, der Gesalbte aus Bethlehem, weist voraus auf den großen Sohn Davids.",
    ],
    readingTip:
      "Lies das 1. Buch Samuel als drei Lebensgeschichten, die ineinandergreifen: Samuel, Saul und David. Halte bei jeder Figur fest, wie sie mit Gottes Wort umgeht. Das Buch liest sich wie ein Roman, nimm also größere Stücke auf einmal, zum Beispiel die Kapitel 16 bis 20 am Stück. Lies die Psalmen aus Davids Fluchtzeit neben den Kapiteln, zu denen sie gehören.",
    related: [
      { slug: "richteren", reason: "Das Chaos ohne König, aus dem das Volk im 1. Buch Samuel heraus will." },
      { slug: "2-samuel", reason: "Die Fortsetzung: David wird König über Juda und dann über ganz Israel." },
      { slug: "psalmen", reason: "Lieder, die David nach den Überschriften schrieb, als er auf der Flucht war." },
    ],
  },
  {
    slug: "2-samuel",
    aboutAnswer:
      "Im 2. Buch Samuel geht es um das Königtum Davids: wie er König über ganz Israel wird, wie Gott verheißt, dass sein Haus ewig bestehen wird, und wie seine Sünde mit Bathseba Elend über seine Familie und sein Reich bringt.",
    author: {
      answer:
        "Das 2. Buch Samuel ist anonym und bildet in der hebräischen Bibel eine Einheit mit dem 1. Buch. Die jüdische Tradition nennt die Propheten Nathan und Gad als Verfasser dieses Teils, weil Samuel damals schon gestorben war.",
      detail:
        "Nach 1. Chronik 29,29 wurde Davids Geschichte in den Worten von Samuel, Nathan und Gad beschrieben. Nathan spielt in den Kapiteln 7 und 12 auch selbst eine Hauptrolle. Die Erzählung über Davids Familie und die Thronfolge (Kapitel 9-20, weitergeführt in 1. Könige 1-2) fällt durch Ehrlichkeit und Genauigkeit auf; viele Forscher halten sie für sehr alt, möglicherweise aus der Zeit Salomos. Die Endgestalt des Buches datieren Kritiker oft später.",
    },
    date: {
      answer:
        "Das Buch beschreibt die Regierung Davids, etwa von 1010 bis 970 v. Chr. Nach Meinung vieler wurde es kurz danach aus Quellen aus Davids eigener Zeit zusammengestellt; Kritiker denken an eine Endgestalt im 7. oder 6. Jahrhundert v. Chr.",
      detail:
        "David regierte vierzig Jahre: sieben Jahre und sechs Monate in Hebron über Juda und dreiunddreißig Jahre in Jerusalem über ganz Israel (5,4-5). In dieser Zeit wuchs Israel von einem losen Stämmeverband zu einem Königreich mit Hauptstadt, stehendem Heer und Hof. Die Großmächte in Ägypten und Mesopotamien waren damals schwach, was kleineren Staaten Raum ließ. Die ersten Leser erfuhren aus diesem Buch, wer David war und warum Gottes Verheißung an sein Haus so schwer wog.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Aufstieg",
        text: "David trauert mit einem ergreifenden Klagelied um Saul und Jonathan. Er wird zuerst in Hebron König über Juda, während das Haus Sauls noch jahrelang kämpft. Nach dem Tod Abners und Isboseths salben ihn alle Stämme zum König. Er erobert Jerusalem von den Jebusitern und bringt die Lade dorthin, wobei er mit aller Macht tanzt. Als er Gott ein Haus bauen will, verheißt Gott David ein Haus: ein Königtum ohne Ende.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Bathseba",
        text: "Auf dem Höhepunkt seiner Macht bleibt David in Jerusalem, während das Heer in den Krieg zieht. Er nimmt Bathseba, die Frau Urias, und als sie schwanger ist, sorgt er dafür, dass Uria im Kampf fällt. Nathan erzählt ein Gleichnis von einem reichen Mann, der einem armen sein einziges Schäflein wegnimmt. David gerät in Zorn und hört dann, dass er selbst dieser Mann ist. Er bekennt und empfängt Vergebung, doch das Kind stirbt.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "Folgen",
        text: "Das Schwert soll nicht von Davids Haus lassen (12,10). Amnon vergewaltigt seine Halbschwester Tamar, und Absalom rächt sie zwei Jahre später. Nach Verbannung und halber Versöhnung stiehlt Absalom das Herz des Volkes und lässt sich zum König ausrufen. David flieht barfuß den Ölberg hinauf. In der Schlacht bleibt Absalom mit dem Kopf in einer Eiche hängen und wird getötet. David kehrt zurück, doch wieder bricht ein Aufstand los.",
      },
      {
        range: "21-24",
        chapter: 21,
        title: "Anhang",
        text: "Die letzten Kapitel sind keine Fortsetzung, sondern eine Sammlung: eine Hungersnot wegen Sauls Blutschuld an den Gibeonitern, Kriege mit den Philistern, ein Lied Davids, das fast mit Psalm 18 übereinstimmt, seine letzten Worte und eine Liste seiner Helden. Das Buch endet mit einer Volkszählung, einer Plage und einem Altar auf der Tenne Aravnas, dem Ort, an dem später der Tempel stehen sollte.",
      },
    ],
    themes: [
      {
        title: "Gottes Bund mit David",
        text: "Kapitel 7 ist das theologische Herz der Samuelbücher. Gott verheißt David einen Nachkommen, dem er Vater sein will, und einen Thron, der ewig bestehen soll (7,12-16). Diese Verheißung bleibt, auch wenn David und seine Söhne versagen, und wird zum Anker der Hoffnung auf den Messias.",
      },
      {
        title: "Sünde, Bekenntnis und Folgen",
        text: "David sündigt schwer, bekennt aber auch tief: „Ich habe gesündigt wider den HERRN“ (12,13). Gott vergibt, nimmt aber die Folgen nicht weg. Das Buch zeigt mit schmerzlicher Ehrlichkeit, wie Sünde in einer Familie weiterwirkt, vom Vater auf die Söhne. Psalm 51 gibt nach seiner Überschrift Davids Gebet zu dieser Geschichte wieder.",
      },
      {
        title: "Gnade am Hof",
        text: "Zwischen den Kriegen stehen Szenen unerwarteter Güte. David sucht jemanden aus dem Haus Sauls, um ihm um Jonathans willen Barmherzigkeit zu erweisen, und lässt den lahmen Mephiboseth fortan an seinem Tisch essen (Kapitel 9). Er verschont Simei, der ihn verflucht hatte. So lässt der König etwas von Gottes eigener Gnade sehen.",
      },
    ],
    passages: [
      {
        ref: "2 Samuël 1:17-27",
        chapter: 1,
        title: "Wie sind die Helden gefallen",
        text: "Davids Klagelied um Saul und Jonathan, eines der ältesten und bewegendsten Gedichte der Bibel.",
      },
      {
        ref: "2 Samuël 6",
        chapter: 6,
        title: "Die Lade kommt nach Jerusalem",
        text: "Usa stirbt, als er die Lade berührt, und später tanzt David mit aller Macht vor dem HERRN.",
      },
      {
        ref: "2 Samuël 7",
        chapter: 7,
        title: "Der Bund mit David",
        text: "Gott verheißt David ein Haus und ein Königtum ohne Ende; David antwortet mit einem staunenden Gebet.",
      },
      {
        ref: "2 Samuël 11-12",
        chapter: 11,
        title: "David, Bathseba und Nathan",
        text: "Ehebruch, ein vertuschter Mord und der Prophet, der dem König ins Gesicht sagt: „Du bist der Mann!“ (12,7).",
      },
      {
        ref: "2 Samuël 18",
        chapter: 18,
        title: "Der Tod Absaloms",
        text: "Ein Sieg, der sich wie eine Niederlage anfühlt: David trauert um seinen aufständischen Sohn.",
      },
      {
        ref: "2 Samuël 24",
        chapter: 24,
        title: "Die Tenne Aravnas",
        text: "Nach der Plage kauft David Land für einen Altar, denn er will dem HERRN kein Opfer bringen, das ihn nichts kostet.",
      },
    ],
    inScripture: [
      "Die Verheißung aus Kapitel 7 zieht sich wie eine Linie durch die übrige Bibel. Die Bücher der Könige und der Chronik messen jeden König Judas an seinem Vater David. Die Psalmen 89 und 132 besingen den Bund, und Propheten wie Jesaja und Jeremia verheißen einen neuen Spross aus Davids Haus (Jesaja 11,1; Jeremia 23,5).",
      "Das Neue Testament beginnt mit Jesus als dem Sohn Davids (Matthäus 1,1), und der Engel verheißt Maria, dass ihr Sohn den Thron seines Vaters David bekommen wird (Lukas 1,32-33). Hebräer 1,5 wendet die Worte aus 7,14 auf Christus an. In David sieht die Kirche so beides, ein Vorbild und eine Warnung: einen König nach Gottes Herzen, der selbst einen besseren König brauchte.",
    ],
    readingTip:
      "Lies das 2. Buch Samuel in zwei Teilen: die Kapitel 1-10 über Davids Aufstieg und die Kapitel 11-20 über die Folgen seiner Sünde. Achte darauf, wie sich im Elend seiner Familie spiegelt, was er selbst getan hat. Lies bei Kapitel 12 Psalm 51 und bei Kapitel 15 Psalm 3, der nach seiner Überschrift von Davids Flucht vor Absalom handelt. Überspring die Kapitel 21-24 nicht: Dort steht das große Dankgebet aus Kapitel 22.",
    related: [
      { slug: "1-samuel", reason: "Der Anfang von Davids Geschichte: Salbung, Goliath und Jahre auf der Flucht." },
      { slug: "1-kronieken", reason: "Dieselbe Regierung Davids, erzählt mit Blick auf Tempel und Gottesdienst." },
      { slug: "psalmen", reason: "Psalm 51 und Psalm 3 gehören nach ihren Überschriften zu diesen Kapiteln." },
    ],
  },
];
