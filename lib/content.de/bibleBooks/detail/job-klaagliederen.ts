import type { BookDetail } from "../../../content/bibleBooks/types";

/** Job t/m Klaagliederen. Page-only content, see BookDetail in ../types. */
export const DETAIL_JOB_KLAAGLIEDEREN: BookDetail[] = [
  {
    slug: "job",
    aboutAnswer:
      "Im Buch Hiob geht es um einen frommen Mann, der alles verliert, ohne zu wissen warum, und um die Frage, ob man Gott noch vertrauen kann, wenn das Leid unerklärlich bleibt. Nach langen Gesprächen mit seinen Freunden spricht Gott selbst, und Hiob lernt ihn kennen, statt ihn zu verstehen.",
    author: {
      answer:
        "Das Buch Hiob nennt seinen Verfasser nicht. Wer es geschrieben hat, ist unbekannt.",
      detail:
        "Eine alte jüdische Überlieferung im Talmud nennt Mose als Verfasser. Andere denken an die Zeit Salomos, als in Israel die Weisheitsliteratur blühte, wieder andere an die Zeit nach dem Exil. Klar ist: Der Dichter war ein Meister des Hebräischen, denn Hiob enthält mehr seltene Wörter als jedes andere Buch der Bibel. Orthodoxe Ausleger lassen die Verfasserfrage meist offen und lesen das Buch als von Gott eingegeben, wer auch immer die Feder führte.",
    },
    date: {
      answer:
        "Das ist unsicher. Die Ereignisse spielen in der Zeit der Erzväter, doch wann das Buch aufgeschrieben wurde, wird sehr verschieden geschätzt: von der Zeit Moses bis nach dem Exil.",
      detail:
        "Hiob lebt im Land Uz, östlich von Israel, und seine Welt ähnelt der Abrahams: Reichtum wird in Herden gezählt, und Hiob bringt selbst Opfer für seine Kinder, ohne Priester oder Tempel. Gesetz, Auszug und Könige werden nicht erwähnt. Gerade deshalb spricht das Buch über die Grenzen von Volk und Zeit hinweg alle an, die mit unerklärlichem Leid ringen. Schon Hesekiel nennt Hiob als bekannten Gerechten, neben Noah und Daniel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Prolog",
        text: "In Prosa lernen wir Hiob kennen, reich und gottesfürchtig. Zweimal blicken wir in den himmlischen Rat, wo der Satan behauptet, Hiob diene Gott nur, weil es ihm gut geht. Hiob verliert sein Vieh, seine Knechte, seine zehn Kinder und seine Gesundheit und sagt trotzdem: „Der HERR hat's gegeben, der HERR hat's genommen; der Name des HERRN sei gelobt.“ Drei Freunde kommen und schweigen sieben Tage.",
      },
      {
        range: "3-31",
        chapter: 3,
        title: "Die Gespräche",
        text: "Hiob beginnt damit, den Tag seiner Geburt zu verfluchen. Dann folgen drei Runden, in denen Eliphas, Bildad und Zophar immer schärfer behaupten, Hiob müsse gesündigt haben. Hiob wehrt sich, wünscht sich einen Schiedsmann zwischen Gott und sich (9,33) und bekennt mitten im Dunkel, dass sein Erlöser lebt (19,25). Das Lied von der Weisheit (Kapitel 28) und Hiobs letzte Verteidigung (29-31) schließen diesen Teil ab.",
      },
      {
        range: "32-37",
        chapter: 32,
        title: "Elihu",
        text: "Ein junger Zuhörer hat sich lange zurückgehalten und bricht nun los, zornig auf Hiob und auf die Freunde zugleich. Er meint, dass Gott durch Schmerz und Not zu einem Menschen redet, um ihn vom falschen Weg zurückzuholen. Seine letzten Worte beschreiben ein aufziehendes Gewitter und leiten so den Moment ein, in dem Gott selbst aus dem Wettersturm spricht.",
      },
      {
        range: "38-41",
        chapter: 38,
        title: "Gott spricht",
        text: "Gott beginnt mit einer Frage: „Wo warst du, da ich die Erde gründete?“ Dann folgt ein Rundgang vorbei an Meer und Sternen, Regen und wilden Tieren, von der Hirschkuh bis zum Adler. Hiob legt die Hand auf den Mund. In einer zweiten Rede zeigt Gott den Behemoth und den Leviathan, Kräfte, die kein Mensch bezwingt, die für ihn aber kein Problem sind.",
      },
      {
        range: "42",
        chapter: 42,
        title: "Epilog",
        text: "Hiob erkennt, dass er von Dingen geredet hat, die für ihn zu hoch waren, und sagt: „Ich hatte von dir mit den Ohren gehört; aber nun hat dich mein Auge gesehen.“ Gott tadelt die Freunde und lässt Hiob für sie beten. Dann stellt er Hiobs Leben wieder her, gibt ihm doppelt so viel wie vorher und wieder Söhne und Töchter.",
      },
    ],
    themes: [
      {
        title: "Leiden ohne Erklärung",
        text: "Wer liest, kennt die Szene im Himmel aus Kapitel 1 und 2, Hiob nicht. Auch am Ende bekommt er keine Erklärung. Das Buch lehrt: Es gibt Leid, das sich nicht auf eigene Schuld zurückführen lässt, und Gott behält das letzte Wort, auch wo er seine Gründe nicht preisgibt (38-42).",
      },
      {
        title: "Wenn die Theorie zu glatt ist",
        text: "Die Freunde folgern: Wer leidet, hat gesündigt (4,7-8; 8,4-6). Vieles klingt fromm, doch auf Hiob angewandt ist es grausam. Gott urteilt, dass sie nicht recht von ihm geredet haben (42,7). Damit warnt das Buch alle, die trösten und zu schnell eine Erklärung haben.",
      },
      {
        title: "Ehrlich vor Gott klagen",
        text: "Hiob redet nicht über Gott, sondern zu ihm, manchmal bitter und roh (Kapitel 3, 7 und 10). Dennoch hält er an Gott fest und sucht gerade ihn. Gott nimmt das ernster als die ordentliche Theologie der Freunde: Am Ende nennt er Hiob viermal „mein Knecht“ (42,7-8).",
      },
    ],
    passages: [
      {
        ref: "Job 1-2",
        chapter: 1,
        title: "Der himmlische Rat",
        text: "Der Satan stellt Hiobs Treue infrage, und Hiob verliert in kurzer Zeit alles, was er hatte.",
      },
      {
        ref: "Job 3",
        chapter: 3,
        title: "Hiob verflucht seinen Geburtstag",
        text: "Eine der dunkelsten Klagen der Bibel, gesprochen von einem Mann, der Gott nicht loslässt.",
      },
      {
        ref: "Job 19",
        chapter: 19,
        title: "Mein Erlöser lebt",
        text: "Von Freunden und Familie verlassen bekennt Hiob: „Aber ich weiß, daß mein Erlöser lebt“ (19,25).",
      },
      {
        ref: "Job 28",
        chapter: 28,
        title: "Wo findet man Weisheit?",
        text: "Ein Gedicht über Bergleute, die Edelmetall ans Licht holen, während Weisheit nur in der Furcht des Herrn zu finden ist.",
      },
      {
        ref: "Job 38",
        chapter: 38,
        title: "Gott antwortet aus dem Sturm",
        text: "Eine Flut von Fragen zur Schöpfung, die Hiob klein macht und zugleich zur Ruhe bringt.",
      },
      {
        ref: "Job 42",
        chapter: 42,
        title: "Nun hat dich mein Auge gesehen",
        text: "Hiob begegnet Gott, betet für die Freunde, die ihm wehgetan haben, und wird wiederhergestellt.",
      },
    ],
    inScripture: [
      "Hiob gehört zu den Weisheitsbüchern, neben Sprüche und Prediger, und bildet ein Gegengewicht für alle, die aus den Sprüchen eine Formel machen. Hesekiel nennt Hiob als Beispiel für Gerechtigkeit (Hesekiel 14,14), Jakobus verweist auf seine Geduld und auf „das Ende des HERRN“ (Jakobus 5,11), und Paulus führt Hiob 5,13 in 1. Korinther 3,19 an.",
      "Hiob sehnt sich nach einem Schiedsmann, der seine Hand auf Gott und Mensch zugleich legen kann (9,33), nach einem Zeugen im Himmel (16,19) und nach einem lebenden Erlöser (19,25). Für christliche Leser klingt das wie eine Frage, die in Christus beantwortet ist, dem einen Mittler zwischen Gott und den Menschen (1. Timotheus 2,5). Und in Christus sehen wir einen Gerechten, der wirklich unschuldig litt.",
    ],
    readingTip:
      "Lies zuerst Kapitel 1-2 und 38-42 hintereinander, dann kennst du den Rahmen. Nimm dir danach die Gespräche in kleinen Portionen vor und notiere zu jedem Sprecher in einem Satz, was er behauptet. Achte darauf, wo Hiob über Gott klagt und wo er zu Gott spricht. Urteile nicht zu schnell über die Freunde: Ihr Fehler liegt oft in der Anwendung, nicht in jedem Satz.",
    related: [
      { slug: "psalmen", reason: "Klagepsalmen wie Psalm 22 und 88 geben derselben Art von Leid Worte." },
      { slug: "prediker", reason: "Noch ein Weisheitsbuch, das ehrlich über die Grenzen des Verstehens spricht." },
      { slug: "jakobus", reason: "Jakobus stellt Hiobs Geduld als Vorbild für alle hin, die geprüft werden." },
    ],
  },
  {
    slug: "psalmen",
    aboutAnswer:
      "Die Psalmen sind eine Sammlung von 150 Liedern und Gebeten, mit denen Israel und später die Kirche Gott anbeten, anrufen und anklagen. Sie geben allem Worte, was glaubende Menschen erleben: Freude, Angst, Schuld, Dank, Zweifel und Vertrauen.",
    author: {
      answer:
        "Die Psalmen haben viele Dichter. Die Überschriften nennen David bei gut siebzig Psalmen, außerdem unter anderem Asaph, die Söhne Korahs, Salomo, Heman, Ethan und Mose; ein Teil ist ohne Namen.",
      detail:
        "Die Überschriften stehen im hebräischen Text und werden in vielen Bibeln als erster Vers gezählt. Das Neue Testament geht von David als Verfasser aus, etwa bei Psalm 16 (Apostelgeschichte 2,25) und Psalm 110 (Markus 12,36). Kritische Forscher halten die Überschriften für spätere Zusätze und sind bei Zuschreibungen vorsichtiger. Orthodoxe Ausleger nehmen sie in der Regel als alte und verlässliche Überlieferung ernst.",
    },
    date: {
      answer:
        "Die Psalmen entstanden über fast tausend Jahre: von Mose (Psalm 90) über David um 1000 v. Chr. bis nach dem Exil (Psalm 126 und 137). Als Sammlung von fünf Büchern erhielt das Ganze seine Form in den Jahrhunderten nach der Rückkehr aus Babel.",
      detail:
        "Viele Psalmen wurden beim Tempeldienst in Jerusalem gesungen, mit Chören und Instrumenten, wie es 1. Chronik für die Zeit Davids beschreibt. Andere sind persönliche Gebete, die später in den Gottesdienst aufgenommen wurden. Die Wallfahrtslieder sangen Pilger auf dem Weg zu den Festen in Jerusalem. Nach der Zerstörung des Tempels wurde die Sammlung das Gebetbuch eines Volkes im Exil, später der Synagoge und der ersten Christen.",
    },
    structure: [
      {
        range: "1-41",
        chapter: 1,
        title: "Buch I",
        text: "Fast alle Psalmen in diesem ersten Buch tragen Davids Namen, und viele sind persönliche Gebete in Not: auf der Flucht vor Absalom (Psalm 3), von Feinden bedrängt, krank oder beschämt. Hier stehen auch Psalm 22 und 23 nebeneinander, von der Verlassenheit zum Hirten. Das Buch schließt mit einem Lobpreis und einem doppelten Amen am Ende von Psalm 41.",
      },
      {
        range: "42-72",
        chapter: 42,
        title: "Buch II",
        text: "Das zweite Buch beginnt mit der Sehnsucht der Söhne Korahs: „Wie der Hirsch schreit nach frischem Wasser“. Auffällig ist, dass hier öfter „Gott“ steht als der Name HERR. Psalm 51, Davids Bekenntnis nach seiner Sünde mit Bathseba, gehört in diesen Teil. Psalm 72 bittet um einen König, der den Armen Recht schafft, und endet mit dem Hinweis, dass hier die Gebete Davids zu Ende sind.",
      },
      {
        range: "73-89",
        chapter: 73,
        title: "Buch III",
        text: "Asaph beginnt mit einem ehrlichen Ringen: Warum geht es den Gottlosen gut? Erst im Heiligtum Gottes wird es ihm klar (Psalm 73). Dann folgen Klagen über ein zerstörtes Heiligtum (Psalm 74 und 79) und Psalm 88, der ohne Lichtblick endet. Psalm 89 besingt den Bund mit David und fragt am Ende, wo Gottes frühere Gnade geblieben ist.",
      },
      {
        range: "90-106",
        chapter: 90,
        title: "Buch IV",
        text: "Nach der Krise von Buch III geht der Blick zurück zu Mose, in die Zeit vor den Königen: Psalm 90 ist sein Gebet über die Kürze des Lebens. Dann heißt es immer wieder, dass der HERR König ist (Psalm 93 und 96-99). Psalm 103 und 104 loben Gott als den, der vergibt, und als Schöpfer, und 105-106 erzählen von Gottes Treue und Israels Untreue.",
      },
      {
        range: "107-150",
        chapter: 107,
        title: "Buch V",
        text: "Das letzte Buch beginnt mit dem Dank von Menschen, die Gott aus allen Himmelsrichtungen gesammelt hat. Psalm 110 spricht von einem König, der auch Priester ist, Psalm 119 feiert Gottes Wort in 22 Strophen nach dem hebräischen Alphabet, und die Wallfahrtslieder (120-134) begleiten die Pilger nach Jerusalem. Die Sammlung endet mit fünf Psalmen, die mit Halleluja beginnen und enden.",
      },
    ],
    themes: [
      {
        title: "Der HERR ist König",
        text: "Hinter allen Klagen steht die Überzeugung, dass Gott über Völker, Natur und Geschichte regiert. Psalm 2 stellt den gesalbten König den aufständischen Völkern gegenüber, und Psalm 93 und 96-99 rufen aus, dass der HERR König ist. Deshalb kann der Dichter auch im Chaos weiter nach Recht fragen.",
      },
      {
        title: "Klage, die ins Vertrauen führt",
        text: "Etwa ein Drittel der Psalmen sind Klagepsalmen. Das Muster kehrt immer wieder: Anrufung, Klage, Bitte und eine Wende zu Vertrauen oder Lob, wie in Psalm 13 und 22. Psalm 88 zeigt, dass diese Wende nicht immer kommt und dass auch so ein Gebet in der Bibel steht.",
      },
      {
        title: "Freude an Gottes Wort",
        text: "Die Sammlung beginnt mit einem Menschen, der „Lust zum Gesetz des HERRN“ hat (Psalm 1). Psalm 19 besingt das Gesetz neben dem Sternenhimmel, und Psalm 119 sagt: „Dein Wort ist meine Fußes Leuchte und ein Licht auf meinem Wege“. Gesetz heißt hier Weisung: Richtung für das Leben, keine Last.",
      },
    ],
    passages: [
      {
        ref: "Psalm 1",
        chapter: 1,
        title: "Die zwei Wege",
        text: "Das Tor zur Sammlung: der Gerechte wie ein Baum an Wasserbächen, der Gottlose wie Spreu.",
      },
      {
        ref: "Psalm 22",
        chapter: 22,
        title: "Mein Gott, mein Gott",
        text: "Die Klage, die Jesus am Kreuz ausruft und die in einem Lob bis an die Enden der Erde mündet.",
      },
      {
        ref: "Psalm 23",
        chapter: 23,
        title: "Der HERR ist mein Hirte",
        text: "Der bekannteste Psalm: grüne Auen, das finstere Tal und ein gedeckter Tisch.",
      },
      {
        ref: "Psalm 51",
        chapter: 51,
        title: "Schaffe in mir ein reines Herz",
        text: "Davids Schuldbekenntnis nach Bathseba, für die ganze Kirche ein Vorbild aufrichtiger Reue.",
      },
      {
        ref: "Psalm 90",
        chapter: 90,
        title: "Das Gebet Moses",
        text: "Vom ewigen Gott und dem vergänglichen Menschen, mit der Bitte: „Lehre uns bedenken, daß wir sterben müssen“.",
      },
      {
        ref: "Psalm 139",
        chapter: 139,
        title: "HERR, du erforschest mich",
        text: "Gott kennt den Dichter ganz und gar, von seinen Gedanken bis zu seinem Werden im Mutterleib.",
      },
    ],
    inScripture: [
      "Zusammen mit Jesaja sind die Psalmen das Buch, das das Neue Testament am häufigsten zitiert. Jesus nennt die Psalmen neben Gesetz und Propheten als Schriften, die von ihm reden (Lukas 24,44). Am Kreuz betet er Psalm 22 und Psalm 31, und der Hebräerbrief baut einen großen Teil seiner Argumentation auf Psalm 2, 95 und 110.",
      "Die Königspsalmen weisen über David und seine Söhne hinaus: Kein König in Jerusalem hat erfüllt, was Psalm 72 oder 110 sagen. Die Apostel lesen sie deshalb als Prophetie auf Christus, den Sohn Davids (Apostelgeschichte 2,25-36). Paulus ermutigt die Gemeinde, einander mit Psalmen und Lobgesängen zu lehren (Kolosser 3,16), und in der reformierten Tradition werden die Psalmen bis heute in Reimfassung gesungen.",
    ],
    readingTip:
      "Lies die Psalmen nicht wie ein Buch von vorn bis hinten in wenigen Tagen, sondern einen oder ein paar pro Tag, laut oder betend. Lies die Überschrift mit und frag zuerst, welche Art Psalm es ist: Lob, Klage, Dank oder Weisheit. Führe eine kleine Liste mit Psalmen für verschiedene Momente und nimm Psalm 119 in Abschnitten von ein oder zwei Strophen.",
    related: [
      { slug: "2-samuel", reason: "Die Geschichte Davids hinter vielen Psalmen, etwa Psalm 51 und Psalm 3." },
      { slug: "hebreeen", reason: "Der Hebräerbrief liest Psalm 2, 95 und 110 als Worte über Christus." },
      { slug: "klaagliederen", reason: "Dieselbe Sprache der Klage wie in Psalm 74 und 79, zugespitzt auf das zerstörte Jerusalem." },
    ],
  },
  {
    slug: "spreuken",
    aboutAnswer:
      "In den Sprüchen geht es um ein kluges Leben vor Gott im ganz normalen Alltag: Arbeit, Geld, Reden, Freundschaft, Ehe und Erziehung. Das Buch lehrt, dass echte Weisheit mit Ehrfurcht vor dem HERRN beginnt und sich in täglichen Entscheidungen zeigt.",
    author: {
      answer:
        "Der größte Teil stammt von König Salomo (1,1; 10,1; 25,1). Dazu kommen Worte der Weisen, Worte Agurs, des Sohnes Jakes, und Worte des Königs Lamuel, der weitergibt, was seine Mutter ihn gelehrt hat.",
      detail:
        "Nach 1. Könige 5 dichtete Salomo dreitausend Sprüche; das Buch enthält eine Auswahl davon. Kapitel 25 berichtet, dass die Männer König Hiskias Sprüche Salomos zusammengetragen haben, die Sammlung ist also in Stufen gewachsen. Viele Ausleger sehen eine Verwandtschaft zwischen 22,17-24,22 und der ägyptischen Weisheitslehre des Amenemope. Kritische Forscher schreiben Salomo nur zurückhaltend etwas zu, orthodoxe Ausleger sehen keinen Grund, an den Überschriften zu zweifeln.",
    },
    date: {
      answer:
        "Der Kern geht auf Salomo im 10. Jahrhundert v. Chr. zurück. Eine weitere Sammlung wurde um 700 v. Chr. unter Hiskia angelegt, und danach erhielt das Buch seine Endgestalt; wie spät genau, ist unsicher.",
      detail:
        "Weisheitsunterricht gehörte im Alten Orient zum Hof: Junge Männer wurden auf Verantwortung in Verwaltung, Rechtsprechung und Handel vorbereitet. Die Sprüche reden oft einen Sohn an, und das passt zu so einer Ausbildung, aber auch zur Familie. Das Buch richtet den Blick nicht auf Tempel und Opfer, sondern auf Straße, Stadttor, Markt und Haus, wo Gottes Volk täglich zeigen sollte, wer sein Gott ist.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Lob der Weisheit",
        text: "Nach dem Leitsatz in 1,7 folgen lange Reden eines Vaters an seinen Sohn: Wähle deine Freunde gut, lass dich nicht verführen, verlass dich von ganzem Herzen auf den HERRN (3,5). Die Weisheit tritt als Frau auf, die in den Straßen ruft, und in Kapitel 8 erzählt sie, dass sie schon da war, als Gott die Erde gründete. Kapitel 9 endet mit zwei Einladungen: zum Mahl der Weisheit oder der Torheit.",
      },
      {
        range: "10-22",
        chapter: 10,
        title: "Sprüche Salomos",
        text: "Ab hier ändert sich die Form: kurze, einzelne Sprüche in zwei Zeilen, oft als Gegensatz gebaut. Der Gerechte und der Gottlose, der Fleißige und der Faule, der Weise und der Narr stehen sich immer wieder gegenüber. Das Thema wechselt von Vers zu Vers: ehrlicher Handel (11,1), eine sanfte Antwort (15,1), die Macht der Zunge (18,21), der Umgang mit Armen und Reichen.",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Worte der Weisen",
        text: "Ab 22,17 spricht wieder ein Lehrer persönlich zu seinem Schüler. Er warnt davor, Arme zu berauben, zu bürgen, sich zu betrinken und schlechte Menschen zu beneiden. Ein kleiner Nachtrag (24,23-34) endet mit einer Szene voller Humor: der Acker des Faulen, von Disteln überwuchert, als Lektion für alle, die hinschauen.",
      },
      {
        range: "25-29",
        chapter: 25,
        title: "Gesammelt von Hiskias Männern",
        text: "Diese Reihe arbeitet viel mit Vergleichen aus dem Alltag: kühles Wasser für eine durstige Seele, eine Stadt ohne Mauern, ein Hund, der zu seinem Gespei zurückkehrt. Hier steht auch die Aufforderung, dem hungrigen Feind Brot zu geben (25,21-22). Kapitel 26 stellt zwei Sprüche über die Antwort an einen Narren direkt nebeneinander, die sich scheinbar widersprechen.",
      },
      {
        range: "30-31",
        chapter: 30,
        title: "Agur und Lamuel",
        text: "Agur beginnt bescheiden: Er habe die Weisheit nicht gelernt, und er fragt, wer zum Himmel hinaufgefahren ist. Er bittet um weder Armut noch Reichtum und zählt Dinge in Reihen von drei und vier auf. König Lamuel gibt die Lehre seiner Mutter weiter, über Wein und Recht für die Armen. Das Buch schließt mit einem alphabetischen Gedicht über eine starke, kluge Frau, die den HERRN fürchtet.",
      },
    ],
    themes: [
      {
        title: "Die Furcht des HERRN",
        text: "„Des HERRN Furcht ist Anfang der Erkenntnis“ (1,7) und „Der Weisheit Anfang ist des HERRN Furcht“ (9,10). Weisheit ist in den Sprüchen also nie bloß Cleverness oder Lebenserfahrung: Sie beginnt mit Ehrfurcht vor Gott und Vertrauen auf ihn (3,5-7). Darum ist der Narr nicht dumm, sondern jemand, der lebt, als gäbe es Gott nicht.",
      },
      {
        title: "Die Macht der Worte",
        text: "Kein Thema kehrt so oft wieder wie das Reden. „Tod und Leben steht in der Zunge Gewalt“ (18,21), wo viele Worte sind, bleibt die Sünde nicht aus (10,19), und „Eine linde Antwort stillt den Zorn“ (15,1). Klatsch, Schmeichelei, Lüge und Streit werden immer wieder entlarvt.",
      },
      {
        title: "Arbeit, Geld und Ehrlichkeit",
        text: "Die Sprüche schicken den Faulen zur Ameise (6,6) und loben den Fleiß, warnen aber auch vor der Hast, reich zu werden, und vor falscher Waage (11,1). Wer dem Geringen Gewalt tut, lästert dessen Schöpfer (14,31). Wirtschaft ist in diesem Buch eine Frage der Moral.",
      },
    ],
    passages: [
      {
        ref: "Spreuken 3",
        chapter: 3,
        title: "Verlass dich auf den HERRN",
        text: "„Verlaß dich auf den HERRN von ganzem Herzen und verlaß dich nicht auf deinen Verstand“ (3,5).",
      },
      {
        ref: "Spreuken 6",
        chapter: 6,
        title: "Geh hin zur Ameise",
        text: "Eine Lektion für den Faulen, gefolgt von sechs Dingen, die der HERR hasst, und einem siebten.",
      },
      {
        ref: "Spreuken 8",
        chapter: 8,
        title: "Die Weisheit bei der Schöpfung",
        text: "Die Weisheit erzählt, dass sie bei Gott war, als er die Himmel bereitete, und seine Lust war.",
      },
      {
        ref: "Spreuken 26",
        chapter: 26,
        title: "Antworte dem Narren",
        text: "Zwei Sprüche, die sich zu widersprechen scheinen und zusammen lehren, dass Weisheit jede Lage abwägen muss.",
      },
      {
        ref: "Spreuken 31",
        chapter: 31,
        title: "Die tüchtige Frau",
        text: "Ein alphabetisches Schlussgedicht über eine Frau, die arbeitet, sorgt, handelt und den HERRN fürchtet.",
      },
    ],
    inScripture: [
      "Die Sprüche sind eines der drei Weisheitsbücher, und Hiob und Prediger bewachen seine Ränder: Was meistens so läuft, läuft nicht immer so. Das Neue Testament zitiert das Buch mehrfach: Hebräer 12,5-6 über die Züchtigung des Herrn (3,11-12), Römer 12,20 über Brot für den Feind (25,21-22), Jakobus und Petrus über Gott, der den Demütigen Gnade gibt (3,34). Der Jakobusbrief ist in vielem das Buch der Sprüche für die Gemeinde.",
      "Jesus sagt von sich, er sei mehr als Salomo (Matthäus 12,42), und Paulus nennt Christus „göttliche Weisheit“ (1. Korinther 1,24), in dem alle Schätze der Weisheit verborgen liegen (Kolosser 2,3). Viele Kirchenväter und Reformatoren haben deshalb die Weisheit aus Sprüche 8 im Licht Christi gelesen.",
    ],
    readingTip:
      "Lies Kapitel 1 bis 9 als fortlaufenden Text. Nimm dir danach pro Tag ein Kapitel mit einzelnen Sprüchen vor; es sind 31 Kapitel, so viele wie die Tage eines langen Monats. Lies langsam, wähle einen Spruch, der dich trifft, und nimm ihn durch den Tag mit. Denk daran: Sprüche sind Faustregeln, keine Garantien.",
    related: [
      { slug: "prediker", reason: "Ein anderes Weisheitsbuch, das zeigt, wo Faustregeln nicht mehr greifen." },
      { slug: "jakobus", reason: "Der Brief, der die praktische Weisheit der Sprüche auf die Gemeinde anwendet." },
      { slug: "1-koningen", reason: "Die Geschichte Salomos, sein Gebet um Weisheit und sein späterer Fall." },
    ],
  },
  {
    slug: "prediker",
    aboutAnswer:
      "Im Buch Prediger geht es um die Suche nach bleibendem Sinn in einem Leben, das flüchtig ist wie ein Hauch. Der Verfasser prüft Weisheit, Genuss, Arbeit und Besitz und landet bei einer nüchternen Freude an Gottes Gaben und bei der Ehrfurcht vor Gott.",
    author: {
      answer:
        "Der Verfasser nennt sich der Prediger, Sohn Davids und König zu Jerusalem (1,1). Die jüdische und christliche Tradition hat darunter Salomo verstanden.",
      detail:
        "Das hebräische Wort Kohelet bedeutet etwa „einer, der eine Versammlung einberuft“. Der Name Salomo fällt nirgends, und der Schluss (12,9-14) spricht in der dritten Person über den Prediger. Deshalb denken viele Ausleger, auch konservative, an einen späteren Weisen, der in der Rolle Salomos schreibt. Die Sprache wirkt auf sie wie spätes Hebräisch. Andere halten an Salomo fest, vielleicht gegen Ende seines Lebens.",
    },
    date: {
      answer:
        "Wenn Salomo der Verfasser ist, dann im 10. Jahrhundert v. Chr. Wer die Sprache für spätes Hebräisch hält, datiert das Buch nach dem Exil, etwa ins 4. oder 3. Jahrhundert v. Chr. Eine endgültige Antwort gibt es nicht.",
      detail:
        "Das Buch trägt keine Spuren einer bestimmten politischen Krise. Es schaut auf Dinge, die in jedem Jahrhundert vorkommen: Unrecht vor Gericht, ein König, den man besser nicht reizt, Reiche, die nicht schlafen können, Erben, die verprassen, was andere aufgebaut haben. Seine ersten Leser kannten die Weisheit der Sprüche und stießen an deren Grenzen. In der Synagoge wird der Prediger am Laubhüttenfest gelesen, dem Fest der Ernte und der vergänglichen Hütten.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Das große Experiment",
        text: "Das Buch beginnt mit „Es ist alles ganz eitel“ und einem Gedicht über Sonne, Wind und Flüsse, die endlos kreisen, ohne dass etwas Neues geschieht. Dann erzählt der Prediger, wie er als König alles ausprobiert hat: Forschen, Lachen, Wein, Bauwerke, Gärten, Sänger und Schätze. Der Weise und der Narr sterben beide. Doch Kapitel 2 endet mit einem ersten Lichtblick: Essen, Trinken und Gutes in der Arbeit sehen kommt aus Gottes Hand.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "Zeit und Unrecht",
        text: "Alles hat seine Zeit: geboren werden und sterben, weinen und lachen. Gott hat dem Menschen die Ewigkeit ins Herz gelegt (3,11), doch der Mensch überblickt sein Werk nicht. Der Prediger sieht Tränen von Unterdrückten ohne Tröster, einsames Schuften und den Wert der Gemeinschaft: Zwei sind besser als einer. Er warnt vor voreiligen Versprechen an Gott und vor Geldliebe, die nie satt wird.",
      },
      {
        range: "7-10",
        chapter: 7,
        title: "Weisheit unter der Sonne",
        text: "In kurzen Sprüchen wägt der Prediger ab, was besser ist: ein guter Name, das Haus der Trauer, Geduld. Er gibt zu, dass kein Mensch auf Erden so gerecht ist, dass er nicht sündigt (7,20), und dass niemand Gottes Werk ergründen kann. Weil alle dasselbe Los erwartet, ruft er dazu auf, das Brot mit Freuden zu essen und zu tun, was dir vor die Hände kommt. Kapitel 10 zeigt, wie wenig Torheit viel Weisheit verderben kann.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Fazit",
        text: "„Laß dein Brot über das Wasser fahren“: Wag es, zu geben und etwas anzupacken, ohne alles zu überblicken. Freu dich deiner Jugend, aber wisse, dass Gott richtet. „Gedenke an deinen Schöpfer in deiner Jugend“ (12,1), bevor das Alter kommt, in Bildern beschrieben wie ein Haus, das verfällt. Der Staub kehrt zur Erde zurück, der Geist zu Gott. Der Schluss fasst zusammen: Fürchte Gott und halte seine Gebote.",
      },
    ],
    themes: [
      {
        title: "Alles ist flüchtig",
        text: "Das Wort, das Luther mit „eitel“ übersetzt, rahmt das Buch ein (1,2; 12,8). Es sagt nicht, dass alles wertlos ist, sondern dass nichts bleibt und nichts festzuhalten ist. Wer Arbeit, Genuss oder Wissen zum Grund seines Lebens macht, greift nach Dunst.",
      },
      {
        title: "Das Leben als Geschenk aus Gottes Hand",
        text: "Siebenmal kommt der Prediger darauf zurück, zu essen, zu trinken und sich an der Arbeit zu freuen (unter anderem 2,24; 3,13; 9,7). Das ist kein Genießen aus Verzweiflung, sondern ein Annehmen dessen, was Gott gibt, in den Grenzen, die er setzt. Wer nicht alles im Griff hat, kann trotzdem dankbar sein.",
      },
      {
        title: "Tod, Ewigkeit und Gericht",
        text: "Der Tod stellt jede Leistung infrage (2,16; 9,5). Zugleich hat Gott die Ewigkeit ins Herz gelegt (3,11), und er wird alle Werke vor Gericht bringen (12,14). Diese Spannung zwischen Vergänglichkeit und Ewigkeit gibt dem Buch seinen Ernst.",
      },
    ],
    passages: [
      {
        ref: "Prediker 1",
        chapter: 1,
        title: "Nichts Neues unter der Sonne",
        text: "Der Anfang über den endlosen Kreislauf von Sonne, Wind und Wasser und einen Menschen, der davon keinen bleibenden Gewinn hat.",
      },
      {
        ref: "Prediker 3",
        chapter: 3,
        title: "Alles hat seine Zeit",
        text: "Das bekannte Gedicht über geboren werden und sterben, pflanzen und ausrotten, schweigen und reden.",
      },
      {
        ref: "Prediker 4",
        chapter: 4,
        title: "Zwei sind besser als einer",
        text: "Über Freundschaft und Zusammenarbeit, mit dem Bild der dreifachen Schnur, die nicht leicht entzweireißt.",
      },
      {
        ref: "Prediker 9",
        chapter: 9,
        title: "Iss dein Brot mit Freuden",
        text: "Weil das Leben kurz ist, der Aufruf, zu genießen, was Gott gibt, und die Arbeit mit ganzer Kraft zu tun.",
      },
      {
        ref: "Prediker 12",
        chapter: 12,
        title: "Gedenke an deinen Schöpfer",
        text: "Das Alter in Bildern, der silberne Strick, der reißt, und die Hauptsumme: Fürchte Gott und halte seine Gebote.",
      },
    ],
    inScripture: [
      "Der Prediger liest sich wie ein langes Nachdenken über 1. Mose 3: Der Mensch ist aus Staub genommen und wird wieder zu Staub (Prediger 3,20; 12,7), und seine Arbeit geschieht mit Mühe und Schweiß. Neben den Sprüchen wacht das Buch darüber, dass Weisheit keine Erfolgsgarantie ist. Paulus schreibt, dass die Schöpfung der Eitelkeit unterworfen ist, auf Hoffnung (Römer 8,20), und nutzt damit die Sprache des Predigers.",
      "Das Gleichnis Jesu vom reichen Narren (Lukas 12,16-21) klingt wie ein Echo auf Prediger 2. Und wo der Prediger sieht, dass alle Arbeit unter der Sonne im Tod endet, verkündigt Paulus nach der Auferstehung Christi, dass die Arbeit der Glaubenden „nicht vergeblich ist in dem HERRN“ (1. Korinther 15,58).",
    ],
    readingTip:
      "Lies den Prediger in ein oder zwei Anläufen, damit du die Bewegung spürst, und unterstreiche jedes „unter der Sonne“ und jeden Aufruf zum Genießen. Frag bei schwierigen Sätzen, ob der Prediger etwas feststellt, untersucht oder empfiehlt. Lies den Schluss (12,9-14) als die Brille, durch die das Ganze gemeint ist, nicht als losen Anhang.",
    related: [
      { slug: "spreuken", reason: "Die Faustregeln der Weisheit, deren Grenzen der Prediger ehrlich zeigt." },
      { slug: "job", reason: "Noch ein Weisheitsbuch, das das Leiden und Gottes Unergründlichkeit nicht wegredet." },
      { slug: "1-corinthiers", reason: "Kapitel 15: Durch die Auferstehung ist die Arbeit im Herrn nicht vergeblich." },
    ],
  },
  {
    slug: "hooglied",
    aboutAnswer:
      "Im Hohelied geht es um die Liebe zwischen Braut und Bräutigam: Sehnsucht, Suchen, Finden und Treue. Die Kirche hat darin von alters her auch ein Bild für die Liebe zwischen Gott und seinem Volk oder zwischen Christus und der Gemeinde gesehen.",
    author: {
      answer:
        "Die Überschrift lautet „Das Hohelied Salomos“ (1,1); im Hebräischen steht wörtlich: das Lied der Lieder. Die Tradition sieht Salomo als Dichter; das Hebräische kann auch heißen, dass es ihm gewidmet ist oder von ihm handelt.",
      detail:
        "Nach 1. Könige 5 dichtete Salomo mehr als tausend Lieder, und sein Name kommt im Buch mehrfach vor. Viele Wissenschaftler halten das Hohelied für eine Sammlung von Liebesliedern verschiedener Dichter, die später unter Salomos Namen zusammengestellt wurde. Ob es eine Geschichte mit durchgehender Linie ist oder eine Sammlung einzelner Lieder, ist auch unter orthodoxen Auslegern nicht entschieden. Klar ist: Es ist mit großer Kunst geschrieben.",
    },
    date: {
      answer:
        "Wenn Salomo der Dichter ist, dann im 10. Jahrhundert v. Chr. Wegen Wörtern, die auf späteres Hebräisch oder persischen Einfluss hindeuten können, denken andere an eine spätere Zeit. Die Datierung bleibt unsicher.",
      detail:
        "Die Lieder atmen das Land Israel: Weinberge und Granatäpfel, Libanon und En-Gedi, die Saron-Ebene und die Berge Gileads. Der Vergleich der Braut mit Thirza und Jerusalem (6,4) nennt zwei Hauptstädte nebeneinander, was manche als Hinweis auf ein hohes Alter sehen. In der jüdischen Tradition wird das Hohelied am Passa gelesen, dem Fest der Befreiung aus Ägypten, als Lied über Gottes Liebe zu Israel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Sehnsucht",
        text: "Das Lied beginnt mitten in der Sehnsucht: Die Braut wünscht sich seinen Kuss und fragt, wo ihr Geliebter seine Herde weidet. Sie ist von der Sonne gebräunt und fühlt sich unsicher, er nennt sie schön. In Kapitel 2 ruft er sie hinaus in den Frühling, denn der Winter ist vergangen. Zum ersten Mal erklingt die Beschwörung an die Töchter Jerusalems, die Liebe nicht zu wecken, bis es ihr selbst gefällt.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Suchen und Finden",
        text: "Nachts sucht die Braut ihren Geliebten in den Straßen, bis sie ihn findet. Dann kommt ein Zug aus der Wüste heran: die Sänfte Salomos am Tag seiner Hochzeit. In Kapitel 4 beschreibt der Bräutigam seine Braut von Kopf bis Fuß und nennt sie einen verschlossenen Garten. Nach einer zweiten Nachtszene, in der sie zu spät öffnet, beschreibt sie ihn den Töchtern Jerusalems.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "Wiederfinden",
        text: "Die Braut weiß, wo ihr Geliebter ist: in seinem Garten, und sie gehört ihm und er ihr (6,3). Der Bräutigam lobt sie erneut, so ehrfurchtgebietend wie ein Heer unter Bannern. Kapitel 7 beschreibt ihre Schönheit noch einmal, nun von den Füßen aufwärts, und endet mit ihrer Einladung, gemeinsam auf die Felder und in die Weinberge zu gehen.",
      },
      {
        range: "8",
        chapter: 8,
        title: "Die Kraft der Liebe",
        text: "Das letzte Kapitel enthält den Höhepunkt des Buches: „Setze mich wie ein Siegel auf dein Herz“, denn Liebe ist stark wie der Tod, und viele Wasser können sie nicht auslöschen. Wer all sein Gut für solche Liebe geben wollte, würde nur verspottet. Dann folgen kurze Stücke über eine kleine Schwester und einen Weinberg, und das Lied endet mit einem Ruf nach dem Geliebten.",
      },
    ],
    themes: [
      {
        title: "Liebe als Gabe des Schöpfers",
        text: "Das Hohelied feiert körperliche Liebe ohne Scham und ohne Grobheit, wie ein Echo auf 1. Mose 2, wo Mann und Frau nackt waren und sich nicht schämten. Dass dieses Buch in der Bibel steht, sagt: Verlangen, Schönheit und Zärtlichkeit in der Ehe sind gute Gaben Gottes.",
      },
      {
        title: "Auf den richtigen Moment warten",
        text: "Dreimal beschwört die Braut die Töchter Jerusalems, die Liebe nicht zu wecken, bis es ihr selbst gefällt (2,7; 3,5; 8,4). Liebe ist stark und soll deshalb nicht erzwungen oder zu früh angefacht werden. Das Buch verbindet Leidenschaft mit Geduld.",
      },
      {
        title: "Ausschließliche und treue Liebe",
        text: "„Mein Freund ist mein, und ich bin sein“ (2,16; vergleiche 6,3). Die Liebe im Hohelied wird nicht geteilt und lässt sich nicht kaufen (8,7). Sie ist stark wie der Tod, ein Bild für bedingungslose Hingabe, die bis zum Ende standhält (8,6).",
      },
    ],
    passages: [
      {
        ref: "Hooglied 2",
        chapter: 2,
        title: "Stehe auf und komm",
        text: "Die Blume zu Saron, das Banner der Liebe und die Einladung, in den Frühling hinauszugehen.",
      },
      {
        ref: "Hooglied 3",
        chapter: 3,
        title: "Suche in der Nacht",
        text: "Die Braut sucht den, den ihre Seele liebt, und der Hochzeitszug Salomos zieht vorbei.",
      },
      {
        ref: "Hooglied 4",
        chapter: 4,
        title: "Du bist ganz schön",
        text: "Der Bräutigam bewundert seine Braut und nennt sie einen verschlossenen Garten und einen versiegelten Born.",
      },
      {
        ref: "Hooglied 5",
        chapter: 5,
        title: "Mein Freund ist weiß und rot",
        text: "Nach einer verpassten Begegnung beschreibt die Braut voller Bewunderung, wer ihr Geliebter ist.",
      },
      {
        ref: "Hooglied 8",
        chapter: 8,
        title: "Stark wie der Tod",
        text: "Das Siegel auf dem Herzen und eine Liebe, die kein Wasser löschen und kein Geld kaufen kann.",
      },
    ],
    inScripture: [
      "Das Hohelied steht in einer langen biblischen Linie, in der die Ehe eine zentrale Rolle spielt, von 1. Mose 2 bis zu den Propheten. Hosea, Jesaja und Hesekiel beschreiben Gottes Bund mit Israel als Ehe und Gottes Schmerz über den Götzendienst als Schmerz über Untreue. So entstand die Lesart des Hohelieds als Lied über Gott und sein Volk.",
      "Im Neuen Testament nennt Jesus sich selbst den Bräutigam (Markus 2,19), Paulus vergleicht die Liebe von Mann und Frau mit der von Christus und der Gemeinde (Epheser 5,25-32), und die Offenbarung endet mit der Hochzeit des Lammes (Offenbarung 19,7-9). Bernhard von Clairvaux hielt Dutzende Predigten über das Hohelied, und auch im niederländischen Pietismus wurde das Buch geistlich gelesen. Die wörtliche und die geistliche Lesart müssen sich nicht ausschließen.",
    ],
    readingTip:
      "Lies das Hohelied zuerst wörtlich und in einem Zug, als Dichtung. Achte darauf, wer spricht: die Braut, der Bräutigam oder der Chor; viele Bibeln geben das am Rand oder in Zwischenüberschriften an. Nimm die Bilder als Bilder aus dem Land und der Kultur von damals ernst. Frag erst danach, was das Buch über die Ehe und über Gottes Liebe sagt.",
    related: [
      { slug: "genesis", reason: "Kapitel 2: die Erschaffung von Mann und Frau und der Anfang der Ehe." },
      { slug: "hosea", reason: "Gottes Treue zu seinem untreuen Volk, dargestellt in einer Ehe." },
      { slug: "efeziers", reason: "Kapitel 5: die Ehe als Bild für Christus und die Gemeinde." },
    ],
  },
  {
    slug: "jesaja",
    aboutAnswer:
      "Im Buch Jesaja geht es um den heiligen Gott, der sein untreues Volk richtet und es danach tröstet und rettet. Das Buch kündigt einen König aus dem Haus David und einen leidenden Knecht an und endet mit einem neuen Himmel und einer neuen Erde.",
    author: {
      answer:
        "Das Buch nennt als Verfasser den Propheten Jesaja, den Sohn des Amoz, der im 8. Jahrhundert v. Chr. in Jerusalem auftrat (1,1). Ob das ganze Buch von ihm stammt, wird seit dem 18. Jahrhundert diskutiert.",
      detail:
        "Viele Wissenschaftler schreiben die Kapitel 40-66 späteren Propheten aus der Schule Jesajas zu, vor allem weil diese Kapitel zu Verbannten in Babel reden und Kores mit Namen nennen (44,28; 45,1). Orthodoxe Ausleger halten meist an der Einheit des Buches fest. Sie verweisen darauf, dass das Neue Testament beide Teile Jesaja zuschreibt: Johannes 12,38-41 zitiert Jesaja 53 und Jesaja 6 und nennt beide Male Jesaja. Die Jesajarolle aus Qumran enthält alle 66 Kapitel als Ganzes.",
    },
    date: {
      answer:
        "Jesaja wirkte etwa von 740 v. Chr., dem Todesjahr König Usias, bis nach 701 v. Chr. Wer den zweiten Teil späteren Propheten zuschreibt, datiert ihn ins 6. Jahrhundert v. Chr., in die Zeit während und nach dem Exil.",
      detail:
        "Jesaja lebte unter vier Königen Judas: Usia, Jotham, Ahas und Hiskia. Assyrien war die Großmacht, die 722 v. Chr. das Nordreich Israel wegführte und 701 v. Chr. auch Jerusalem belagerte. Ahas suchte Hilfe bei Assyrien, Hiskia ließ sich zu einem Bündnis mit Ägypten verleiten, und Jesaja rief beide auf, allein dem HERRN zu vertrauen. Nach einer alten jüdischen Überlieferung starb er unter König Manasse als Märtyrer.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Gericht über Juda",
        text: "Gott ruft Himmel und Erde als Zeugen gegen seine widerspenstigen Kinder, bietet aber Reinigung an: „Wenn eure Sünde gleich blutrot ist, soll sie doch schneeweiß werden“ (1,18). Das Lied vom Weinberg (5) zeigt Gottes Enttäuschung. Im Todesjahr Usias sieht Jesaja den Herrn auf seinem Thron und hört die Seraphim rufen: „Heilig, heilig, heilig“ (6,3). Vor König Ahas erklingt die Verheißung des Immanuel, die in das Kind mündet, das geboren wird (9,5), und in die Rute aus dem Stamm Isais (11).",
      },
      {
        range: "13-27",
        chapter: 13,
        title: "Über die Völker",
        text: "Eine Reihe von Gottesworten zeigt, dass der HERR nicht nur Israels Gott ist, sondern Richter aller Völker: Babel, Assyrien, Philisterland, Moab, Damaskus, Ägypten und Tyrus. Auffällig ist die Verheißung, dass Ägypten und Assyrien einmal zusammen mit Israel ein Segen sein werden (19,24-25). Die Kapitel 24-27 weiten das Gericht auf die ganze Erde aus, sprechen aber auch von einem Festmahl auf Gottes Berg, wo er den Tod für immer verschlingt.",
      },
      {
        range: "28-39",
        chapter: 28,
        title: "Wehe und Vertrauen",
        text: "Sechsmal erklingt ein „Weh“ über Führer, die auf Ägypten vertrauen statt auf den HERRN. Nach dem Gericht über Edom folgt das Bild der Wüste, die blüht (35). Die Kapitel 36-39 erzählen in Prosa, wie der Assyrerkönig Sanherib Jerusalem belagert, wie Hiskia betet und die Stadt wunderbar gerettet wird und wie Hiskia danach den Gesandten aus Babel seine Schätze zeigt.",
      },
      {
        range: "40-55",
        chapter: 40,
        title: "Trost",
        text: "„Tröstet, tröstet mein Volk!“ gibt den Ton an: Die Strafe ist vorbei, eine Stimme ruft, in der Wüste den Weg zu bereiten. Gott, für den die Völker wie ein Tropfen am Eimer sind, verspottet Götzen, die von Menschenhand gemacht sind. Er nennt Kores als sein Werkzeug für die Heimkehr. Durch diese Kapitel ziehen sich vier Lieder vom Knecht des HERRN, mit dem Knecht in 53, der für die Sünden anderer leidet.",
      },
      {
        range: "56-66",
        chapter: 56,
        title: "Wiederherstellung",
        text: "Fremde und Verschnittene bekommen einen Platz in Gottes Haus, das ein Bethaus für alle Völker heißen wird (56,7). Gott entlarvt ein Fasten, das mit Ausbeutung zusammengeht (58). Jerusalem soll sich aufmachen und leuchten (60), und der Gesalbte verkündigt den Elenden gute Botschaft (61). Das Buch endet mit einem neuen Himmel und einer neuen Erde und mit einer ernsten Warnung.",
      },
    ],
    themes: [
      {
        title: "Der Heilige in Israel",
        text: "Jesajas bevorzugter Name für Gott ist „der Heilige in Israel“, und er kommt in beiden Hälften des Buches vor. Seit der Vision in Kapitel 6 weiß Jesaja, dass Gottes Heiligkeit zugleich tödlich und reinigend ist: Die glühende Kohle nimmt seine Schuld weg. Diese Heiligkeit richtet das Volk und rettet es.",
      },
      {
        title: "Der Rest",
        text: "Das Gericht ist ernst, aber nicht das Ende. Jesajas Sohn heißt Sear-Jasub, das bedeutet: Ein Rest wird umkehren (7,3), und der Stumpf, der von einem gefällten Baum bleibt, ist ein heiliger Same (6,13). Aus diesem kleinen Anfang lässt Gott ein neues Volk wachsen (10,20-22; 11,1).",
      },
      {
        title: "Der König und der Knecht",
        text: "Der erste Teil verheißt einen König aus dem Haus David: Wunderbar, Rat, Held (9,5; 11,1-10). Der zweite Teil spricht von einem Knecht, der verachtet wird und durch dessen Wunden Heilung kommt (53,5). Erst im Neuen Testament zeigt sich, dass König und Knecht eine Person sind.",
      },
    ],
    passages: [
      {
        ref: "Jesaja 6",
        chapter: 6,
        title: "Die Berufungsvision",
        text: "Der Herr auf hohem und erhabenem Thron, die Seraphim, die glühende Kohle und „Hier bin ich; sende mich!“ (6,8).",
      },
      {
        ref: "Jesaja 7 en 9",
        chapter: 7,
        title: "Immanuel",
        text: "Das Zeichen der Jungfrau, die einen Sohn gebiert, und das Kind, das uns geboren ist, mit der Herrschaft auf seiner Schulter.",
      },
      {
        ref: "Jesaja 40",
        chapter: 40,
        title: "Tröstet mein Volk",
        text: "Gottes Trost für die Verbannten, der in die Zusage mündet, dass alle, die auf den HERRN harren, neue Kraft bekommen.",
      },
      {
        ref: "Jesaja 53",
        chapter: 53,
        title: "Der leidende Knecht",
        text: "„Er ist um unsrer Missetat willen verwundet … und durch seine Wunden sind wir geheilt“ (53,5).",
      },
      {
        ref: "Jesaja 55",
        chapter: 55,
        title: "Kommt her zum Wasser",
        text: "Eine Einladung an Durstige ohne Geld und die Zusicherung, dass Gottes Wort nicht leer zurückkommt.",
      },
      {
        ref: "Jesaja 65",
        chapter: 65,
        title: "Neuer Himmel, neue Erde",
        text: "Gottes Verheißung einer neu geschaffenen Welt, in der kein Weinen mehr ist und Wolf und Lamm zusammen weiden.",
      },
    ],
    inScripture: [
      "Jesaja wird im Neuen Testament öfter mit Namen genannt als jeder andere Prophet. Matthäus sieht in der Geburt Jesu die Erfüllung der Immanuel-Verheißung (Matthäus 1,23), Johannes der Täufer ist die Stimme eines Predigers in der Wüste (Jesaja 40,3), und Jesus liest in Nazareth Jesaja 61 vor und sagt, dass es heute erfüllt ist (Lukas 4,16-21).",
      "Philippus erklärt dem Kämmerer aus Äthiopien Jesaja 53 und verkündigt ihm Jesus (Apostelgeschichte 8,32-35). Paulus führt Jesaja an, um zu zeigen, dass auch die Heiden zum Heil gerufen sind (Römer 10 und 15), und Offenbarung 21 nimmt den neuen Himmel und die neue Erde aus Jesaja 65 auf. Nicht umsonst nennt man Jesaja den Evangelisten des Alten Testaments.",
    ],
    readingTip:
      "Lies Jesaja nicht auf einmal, sondern Abschnitt für Abschnitt, mit den Königen Judas im Hinterkopf; 2. Könige 15-20 liefert den Hintergrund zum ersten Teil. Markiere die Namen Gottes und jede Stelle, an der ein künftiger König oder Knecht auftaucht. Bei den Worten über die Völker hilft eine Karte. Wenn du wenig Zeit hast, beginne mit 6, 40 und 52-53.",
    related: [
      { slug: "2-koningen", reason: "Die Geschichte von Ahas und Hiskia, mit derselben Belagerung wie in Jesaja 36-39." },
      { slug: "micha", reason: "Ein Zeitgenosse Jesajas mit verwandter Botschaft über Recht und den kommenden Herrscher." },
      { slug: "mattheus", reason: "Das Evangelium, das Jesajas Verheißungen von Immanuel und dem Knecht in Jesus erfüllt sieht." },
    ],
  },
  {
    slug: "jeremia",
    aboutAnswer:
      "Im Buch Jeremia geht es um die letzten Jahre des Königreichs Juda und um den Propheten, der den Untergang Jerusalems ankündigen musste. Das Buch zeigt Gottes Gericht über ein untreues Volk, aber auch seine Verheißung der Heimkehr und eines neuen Bundes, der ins Herz geschrieben wird.",
    author: {
      answer:
        "Das Buch enthält die Worte des Propheten Jeremia, des Sohnes Hilkias, aus einer Priesterfamilie in Anathoth (1,1). Sein Schreiber Baruch hat vieles davon aufgeschrieben, wie das Buch selbst erzählt (36,4).",
      detail:
        "Jeremia diktierte Baruch seine Worte, und als König Jojakim die Rolle verbrannte, schrieb Baruch alles neu, ergänzt um weitere Worte (36,32). Das Buch gibt es in zwei Formen: Die griechische Übersetzung ist etwa ein Achtel kürzer und anders angeordnet als der hebräische Text. Kritische Forscher rechnen mit späterer Bearbeitung; orthodoxe Ausleger sehen das Buch als Werk von Jeremia und Baruch.",
    },
    date: {
      answer:
        "Jeremia wirkte vom dreizehnten Jahr König Josias, 627 v. Chr., bis nach dem Fall Jerusalems 586 v. Chr. Das letzte Kapitel nennt ein Ereignis um 560 v. Chr., das Buch erhielt seine Endgestalt also danach.",
      detail:
        "Es waren dramatische Jahre. Josia reformierte den Gottesdienst, fiel aber 609 v. Chr. im Kampf. Danach wurde Juda zum Spielball zwischen Ägypten und Babel. Nebukadnezar schlug Ägypten bei Karchemis (605 v. Chr.), führte 597 v. Chr. König Jojachin weg und zerstörte 586 v. Chr. Jerusalem und den Tempel. Jeremia erlebte das alles mit: Er wurde verspottet, eingesperrt und schließlich von fliehenden Landsleuten gegen seinen Willen nach Ägypten mitgenommen.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Berufung und Anklage",
        text: "Gott kannte Jeremia schon vor seiner Geburt und gibt ihm Worte, um auszureißen und zu zerbrechen, zu bauen und zu pflanzen. Zwei Bilder bestätigen die Berufung: ein Mandelzweig und ein siedender Topf aus dem Norden. Das Volk hat die lebendige Quelle verlassen und sich löchrige Brunnen gehauen (2,13). Im Tor des Tempels warnt Jeremia: Das Gebäude ist kein Schutz für alle, die Unrecht tun (7).",
      },
      {
        range: "11-20",
        chapter: 11,
        title: "Die Bekenntnisse",
        text: "Sogar die Männer aus seinem Heimatort wollen Jeremia töten. In seinen Klagen spricht er Gott direkt an, manchmal verzweifelt. Zeichenhandlungen machen die Botschaft sichtbar: ein verdorbener leinener Gürtel, der Töpfer, der ein misslungenes Gefäß neu formt, ein Krug, der zerschmettert wird. Nach einer Nacht im Stock sagt Jeremia, er wolle schweigen, doch das Wort brenne wie Feuer in seinen Gebeinen (20,9).",
      },
      {
        range: "21-33",
        chapter: 21,
        title: "Könige und Wiederherstellung",
        text: "Jeremia urteilt über die Könige Judas, verheißt aber einen gerechten Spross aus David: „Der HERR unsre Gerechtigkeit“ (23,6). Er entlarvt falsche Propheten, sagt siebzig Jahre unter Babel voraus und schreibt den Verbannten, sie sollen Häuser bauen und das Beste der Stadt suchen (29,7). Die Kapitel 30-33 heißen das Trostbuch: Heimkehr, der neue Bund und ein Acker, den Jeremia kauft, während der Feind vor dem Tor steht.",
      },
      {
        range: "34-45",
        chapter: 34,
        title: "Belagerung und Fall",
        text: "In Prosa erzählt das Buch, wie König Jojakim die Buchrolle Stück für Stück verbrennt und wie Jeremia in eine schlammige Grube geworfen wird, aus der ihn der Äthiopier Ebed-Melech rettet. Jerusalem fällt (39). Die Zurückgebliebenen erleben den Mord am Statthalter Gedalja und fliehen gegen Gottes Wort nach Ägypten, wo Jeremia weiter warnt. Ein kurzes Kapitel macht Baruch Mut.",
      },
      {
        range: "46-52",
        chapter: 46,
        title: "Über die Völker",
        text: "Jeremia war zum Propheten unter den Völkern berufen (1,5), und hier folgen seine Worte gegen Ägypten, die Philister, Moab, Ammon, Edom, Damaskus und Elam. Am längsten ist das über Babel selbst (50-51): Auch die Weltmacht, die Jerusalem zerstört hat, fällt. Das Buch schließt mit einem Bericht über den Fall Jerusalems und die Freilassung König Jojachins in Babel.",
      },
    ],
    themes: [
      {
        title: "Krankes Herz, neues Herz",
        text: "„Es ist das Herz ein trotzig und verzagtes Ding“ (17,9). Jeremia sieht, dass das Problem des Volkes tiefer liegt als einzelne Sünden: Das Herz selbst ist verdorben, so wie ein Leopard seine Flecken nicht ändern kann (13,23). Darum verheißt Gott in 31,33, sein Gesetz in das Herz zu schreiben.",
      },
      {
        title: "Wahre und falsche Propheten",
        text: "Jeremia steht oft allein gegen Propheten, die Frieden versprechen, wo kein Friede ist (6,14; 23). Der Zusammenstoß mit Hananja, der das hölzerne Joch von Jeremias Hals zerbricht (28), zeigt, wie schwer die Unterscheidung sein kann. Entscheidend ist am Ende, ob das Wort wirklich von Gott kommt und eintrifft.",
      },
      {
        title: "Hoffnung mitten im Gericht",
        text: "Jeremias Botschaft ist überwiegend düster, aber nie ohne Hoffnung. Er schreibt den Verbannten, dass Gott „Gedanken des Friedens und nicht des Leidens“ über sie hat (29,11), verheißt die Heimkehr (30-31) und kauft während der Belagerung einen Acker als Zeichen, dass wieder Felder gekauft werden (32).",
      },
    ],
    passages: [
      {
        ref: "Jeremia 1",
        chapter: 1,
        title: "Die Berufung",
        text: "Ein junger Mann, der sagt, er könne nicht reden, und ein Gott, der ihm seine Worte in den Mund legt.",
      },
      {
        ref: "Jeremia 7",
        chapter: 7,
        title: "Die Tempelrede",
        text: "Eine Warnung davor, auf den Tempel zu vertrauen, ohne Recht zu tun; Jesus greift sie bei der Tempelreinigung auf.",
      },
      {
        ref: "Jeremia 18",
        chapter: 18,
        title: "Im Haus des Töpfers",
        text: "Gott als Töpfer, der sein Volk formt und neu formen kann, wenn es umkehrt.",
      },
      {
        ref: "Jeremia 29",
        chapter: 29,
        title: "Der Brief an die Verbannten",
        text: "Baut Häuser, pflanzt Gärten, sucht das Beste der Stadt und wisst, dass Gott sich nach siebzig Jahren um euch kümmert.",
      },
      {
        ref: "Jeremia 31",
        chapter: 31,
        title: "Der neue Bund",
        text: "„Ich will mein Gesetz in ihr Herz geben und in ihren Sinn schreiben“ (31,33).",
      },
      {
        ref: "Jeremia 36",
        chapter: 36,
        title: "Die verbrannte Buchrolle",
        text: "König Jojakim zerschneidet und verbrennt Gottes Wort, doch das Wort wird neu geschrieben.",
      },
    ],
    inScripture: [
      "Jeremia lebte in der Zeit, die 2. Könige 22-25 und 2. Chronik 34-36 beschreiben, und seine Ankündigung von siebzig Jahren Exil liest später Daniel (Daniel 9,2); sie wird auch bei der Heimkehr unter Kores genannt (Esra 1,1). Die Klagelieder sind die Totenklage, die auf seine Botschaft folgt.",
      "Das Neue Testament greift vor allem auf den neuen Bund zurück. Jesus spricht beim Abendmahl vom Kelch als „das neue Testament in meinem Blut“ (Lukas 22,20), und Hebräer 8 zitiert Jeremia 31,31-34 vollständig. Matthäus sieht in Rahels Weinen um ihre Kinder (31,15) ein Bild für den Kindermord in Bethlehem. Manche hielten Jesus für Jeremia (Matthäus 16,14), und tatsächlich hat auch er über Jerusalem geweint.",
    ],
    readingTip:
      "Jeremia ist nicht nach der Zeit geordnet, halte dir also eine Übersicht der Könige bereit: Josia, Jojakim, Jojachin und Zedekia. Lies die erzählenden Kapitel 26-29 und 34-45, wenn du den Faden verlierst. Markiere die Bekenntnisse (unter anderem 11-12, 15, 20) und das Trostbuch (30-33), denn dort hörst du das Herz des Propheten und das Herz Gottes.",
    related: [
      { slug: "klaagliederen", reason: "Die Klage über das zerstörte Jerusalem, von alters her mit Jeremia verbunden." },
      { slug: "2-koningen", reason: "Die letzten Könige Judas und der Fall Jerusalems als geschichtlicher Rahmen." },
      { slug: "hebreeen", reason: "Hebräer 8 zitiert Jeremias Verheißung des neuen Bundes vollständig." },
    ],
  },
  {
    slug: "klaagliederen",
    aboutAnswer:
      "In den Klageliedern geht es um die Trauer um Jerusalem nach der Zerstörung durch Babel 586 v. Chr. In fünf Gedichten klagt das Volk über sein Leid, bekennt seine Schuld und hält mitten in den Trümmern an Gottes Treue fest.",
    author: {
      answer:
        "Das Buch nennt keinen Verfasser. Die jüdische und christliche Tradition schreibt es dem Propheten Jeremia zu, der den Fall Jerusalems selbst erlebt hat.",
      detail:
        "Diese Zuschreibung ist alt: Die griechische Übersetzung beginnt das Buch mit einem Satz über den weinenden Jeremia, und in unseren Bibeln steht es direkt nach seinen Worten. 2. Chronik 35,25 berichtet auch, dass Jeremia Klagelieder dichtete, dort allerdings über den Tod Josias. Viele Wissenschaftler denken an einen oder mehrere andere Augenzeugen, weil manche Verse anders klingen als Jeremia. Das Buch selbst lässt die Frage offen.",
    },
    date: {
      answer:
        "Kurz nach der Zerstörung Jerusalems 586 v. Chr., wahrscheinlich noch vor der Rückkehr aus dem Exil 538 v. Chr. Die lebendigen Einzelheiten sprechen für Augenzeugen.",
      detail:
        "Nach anderthalb Jahren Belagerung hatten die Babylonier die Stadt eingenommen, den Tempel verbrannt, die Mauern niedergerissen und einen großen Teil der Bevölkerung weggeführt. Wer zurückblieb, lebte in Trümmern, mit Hunger, Demütigung und der Frage, ob Gott sein Volk für immer verlassen hat. Diese Gedichte gaben ihnen Worte. In der jüdischen Tradition werden sie bis heute am neunten Av gelesen, dem Trauertag um die Zerstörung des Tempels.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Die verlassene Stadt",
        text: "Jerusalem sitzt einsam wie eine Witwe und weint in der Nacht, und immer wieder heißt es, dass niemand sie tröstet. In der Mitte beginnt die Stadt selbst zu reden und fragt die Vorübergehenden, ob irgendein Schmerz so ist wie ihrer (1,12). Sie bekennt: „Der HERR ist gerecht“, denn sie war ungehorsam (1,18). Das Gedicht folgt in 22 Versen dem hebräischen Alphabet.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Der Tag von Gottes Zorn",
        text: "Das zweite Gedicht spricht das Unbequeme offen aus: Der Herr selbst ist wie ein Feind geworden. Er hat seinen Altar verworfen, sein Heiligtum preisgegeben und die Mauern niederreißen lassen. Die Propheten hatten Falsches und Törichtes geschaut und die Schuld des Volkes nicht aufgedeckt (2,14). Das Gedicht endet mit Bildern des Hungers, die kaum zu lesen sind.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Ich bin der Mann",
        text: "Nun spricht ein einzelner Mann, der die Rute Gottes gespürt hat: eingemauert, ins Finstere gesetzt, sein Gebet ausgesperrt. Dann, in der Mitte, besinnt er sich und beschließt zu hoffen. Gottes Güte ist alle Morgen neu, „und deine Treue ist groß“ (3,23). Es ist gut, geduldig auf die Hilfe des HERRN zu hoffen, denn der Herr verstößt nicht ewiglich. Das Gedicht hat 66 Verse, drei je Buchstabe.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Damals und jetzt",
        text: "Das Gold ist dunkel geworden: Die Vornehmen, die einst weißer waren als Milch, sind nun schwarz und nicht wiederzuerkennen. Kinder betteln um Brot, und niemand bricht es ihnen. Die Strafe wird größer genannt als die Sodoms, und Priester und Propheten tragen Schuld daran. Das Volk hielt Ausschau nach Hilfe von einem Verbündeten, der nicht kam, und der gesalbte König wurde gefangen.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Gebet",
        text: "Der Schluss folgt nicht mehr dem Alphabet, hat aber immer noch 22 Verse. Das Volk betet gemeinsam: „Gedenke, HERR“, und zählt seine Not auf, vom Erbe in fremden Händen bis zu jungen Männern, die an der Mühle schuften. Es bekennt: „O weh, daß wir so gesündigt haben!“ (5,16). Es bittet Gott, das Volk zu sich zurückzubringen, und endet mit der Frage, ob er es denn ganz verworfen hat.",
      },
    ],
    themes: [
      {
        title: "Trauer, die Gott anspricht",
        text: "Die Klagelieder lehren, dass Trauer im Glauben Platz hat. Das Buch redet nicht über das Leid hinweg, sondern bringt es vor Gott, bis in die schwersten Einzelheiten. Die strenge alphabetische Form (1-4) hilft, das Unerträgliche doch auszusprechen, Buchstabe für Buchstabe.",
      },
      {
        title: "Gottes Zorn und Gottes Treue",
        text: "Das Buch sagt ehrlich, dass die Zerstörung Gottes Gericht ist (2,1-8). Doch derselbe Gott ist die einzige Hoffnung: Seine Barmherzigkeit hat kein Ende (3,22), und er plagt die Menschen nicht von Herzen (3,33). Das Buch hält beides fest, ohne die Spannung aufzulösen.",
      },
      {
        title: "Schuld bekennen ohne Sündenbock",
        text: "Die Schuld wird niemand anderem zugeschoben. Stadt, Propheten, Priester und Volk erkennen ihre Sünde (1,18; 4,13; 5,16). Gerade diese Ehrlichkeit öffnet den Weg zur Bitte um Wiederherstellung und zum Aufruf, die eigenen Wege zu prüfen und zum HERRN umzukehren (3,40).",
      },
    ],
    passages: [
      {
        ref: "Klaagliederen 1:12",
        chapter: 1,
        title: "Ob irgendein Schmerz sei wie mein Schmerz",
        text: "Jerusalem bittet die Vorübergehenden hinzusehen. Die Kirche hat diese Worte auch beim Leiden Christi gehört.",
      },
      {
        ref: "Klaagliederen 2",
        chapter: 2,
        title: "Der Herr wie ein Feind",
        text: "Eine erschütternd ehrliche Klage über Gott, der sein eigenes Heiligtum und seine Stadt verworfen hat.",
      },
      {
        ref: "Klaagliederen 3:21-26",
        chapter: 3,
        title: "Alle Morgen neu",
        text: "Der Wendepunkt des Buches: Hoffnung auf die Güte des HERRN, mitten im Dunkel.",
      },
      {
        ref: "Klaagliederen 3:31-33",
        chapter: 3,
        title: "Nicht ewiglich verstoßen",
        text: "Der Herr verstößt nicht für immer, und er plagt und betrübt die Menschen nicht von Herzen.",
      },
      {
        ref: "Klaagliederen 5",
        chapter: 5,
        title: "Bringe uns wieder zu dir",
        text: "Ein gemeinsames Schlussgebet, das mit einer offenen Frage an Gott endet.",
      },
    ],
    inScripture: [
      "Die Klagelieder zeigen, wie die Warnungen aus 3. Mose 26 und 5. Mose 28 eingetroffen sind, bis hin zum Hunger. Den Fall der Stadt erzählen 2. Könige 25 und Jeremia 39 und 52, und das Buch teilt seine Sprache mit Klagepsalmen wie Psalm 74, 79 und 137. Das Lied „Bleibend ist deine Treu“ greift die Zusage aus 3,22-23 auf.",
      "Jesus weinte über Jerusalem, als er sah, welches Gericht die Stadt erneut treffen würde (Lukas 19,41-44), und auf dem Weg zum Kreuz sagte er den Töchtern Jerusalems, sie sollten nicht über ihn weinen, sondern über sich selbst (Lukas 23,28). In ihm hat Gott selbst den Zorn getragen, den die Klagelieder beschreiben, sodass die Treue aus 3,23 für sein Volk das letzte Wort bekam.",
    ],
    readingTip:
      "Lies jeweils nur ein Gedicht und lass es auf dich wirken; Eile passt nicht zu einem Trauerlied. Achte in jedem Kapitel darauf, wer spricht: ein Erzähler, die Stadt, ein einzelner Mann oder das ganze Volk. Lies 3,21-33 besonders langsam und frag, warum der Höhepunkt der Hoffnung gerade in der Mitte steht. Lies zum Schluss Jeremia 39 oder 52 als Hintergrund.",
    related: [
      { slug: "jeremia", reason: "Der Prophet, der den Fall Jerusalems angekündigt und miterlebt hat." },
      { slug: "psalmen", reason: "Klagepsalmen wie 74, 79 und 137 trauern um dieselbe Zerstörung." },
      { slug: "nehemia", reason: "Der Wiederaufbau der Mauern Jerusalems, Generationen nach dieser Trauer." },
    ],
  },
];
