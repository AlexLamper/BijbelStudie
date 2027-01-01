import type { Topic } from "./types";

/** /bijbel-over/gebed - "was sagt die bibel über beten", "wie soll man beten". */
export const TOPIC_GEBED: Topic = {
  slug: "gebed",
  subject: "das Gebet",
  label: "Gebet",
  group: "god-en-geloof",
  description:
    "Was sagt die Bibel über das Gebet? Wie Jesus beten lehrte, was die Psalmen zeigen, ob Gott jedes Gebet erhört und wie du selbst anfängst.",
  summary: "Wie Jesus beten lehrte, und warum du mit allem zu Gott kommen kannst.",
  answer:
    "Die Bibel beschreibt Gebet als Gespräch mit Gott, den du Vater nennen darfst, weil Jesus diesen Weg geöffnet hat. Du darfst alles vor ihn bringen: Lob, Dank, Schuld, Fragen und Klage. Beten ist keine Technik, um Gott zu überreden, sondern das Vertrauen, dass er hört und es besser weiß als du.",
  keywords: [
    "was sagt die bibel über das gebet",
    "was sagt die bibel über beten",
    "wie soll man beten",
    "bibelverse über gebet",
    "vaterunser bedeutung",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "bidden-oude-testament",
      heading: "Beten im Alten Testament",
      body: [
        "Das Alte Testament zeigt ganz verschiedene Gebete. Abraham tritt für Sodom ein (1. Mose 18), Mose für das Volk, das das goldene Kalb angebetet hat, Nehemia schickt ein Stoßgebet zum Himmel, bevor er dem König antwortet (Nehemia 2,4). Die Psalmen sind ein ganzes Gebetbuch, mit Lobliedern neben Klageliedern - und mit Psalm 88, der ohne Lichtblick endet.",
      ],
      passages: [
        {
          book: "1-samuel",
          chapter: 1,
          verses: "9-18",
          quote: "habe mein Herz vor dem HERRN ausgeschüttet.",
          text: "Hanna betet so aufgewühlt, dass der Priester Eli meint, sie sei betrunken. Ihr Gebet ist keine saubere Formel, sondern ein ausgeschüttetes Herz. Gott nimmt das ernst und erhört sie.",
        },
        {
          book: "psalmen",
          chapter: 62,
          verses: "9",
          quote: "schüttet euer Herz vor ihm aus; Gott ist unsre Zuversicht.",
          text: "Fast dieselben Worte wie bei Hanna. Die Psalmen zeigen, dass du dich vor Gott nicht zusammenreißen musst. Klagepsalmen wie Psalm 13 und 22 fragen „wie lange?“ und „warum?“ - und stehen trotzdem ganz selbstverständlich in der Bibel.",
        },
        {
          book: "daniel",
          chapter: 6,
          verses: "11",
          text: "Als das Beten verboten wird, geht Daniel nach Hause und kniet dreimal am Tag nieder, die Fenster offen in Richtung Jerusalem, „wie er denn bisher zu tun pflegte“. Sein Gebet in der Krise ruht auf einer Gewohnheit, die es längst gab.",
        },
      ],
    },
    {
      id: "jezus-leert-bidden",
      heading: "Jesus lehrt beten: das Neue Testament",
      body: [
        "Jesus betet selbst viel, oft allein und manchmal eine ganze Nacht lang (Lukas 6,12). Als seine Jünger bitten: „HERR, lehre uns beten“ (Lukas 11,1), gibt er ihnen keine Theorie, sondern ein Mustergebet.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 6,
          verses: "5-13",
          quote: "Unser Vater in dem Himmel! Dein Name werde geheiligt.",
          text: "Das Vaterunser beginnt bei Gott: sein Name, sein Reich, sein Wille. Erst dann kommen das tägliche Brot, die Vergebung und der Schutz. Kurz davor warnt Jesus davor, zu beten, um gesehen zu werden, und davor, Worte zu häufen: „ihr sollt nicht viel plappern wie die Heiden“ (Vers 7). Es geht um echte Worte, nicht um viele.",
        },
        {
          book: "lukas",
          chapter: 18,
          verses: "1-8",
          quote: "daß man allezeit beten und nicht laß werden solle",
          text: "Eine Witwe bedrängt einen ungerechten Richter so lange, bis er ihr Recht verschafft. Jesus schließt vom Kleinen auf das Große: Wenn schon dieser Richter hört, wie viel mehr Gott. „Laß werden“ heißt hier: müde werden, den Mut verlieren.",
        },
        {
          book: "mattheus",
          chapter: 26,
          verses: "36-46",
          quote: "doch nicht, wie ich will, sondern wie du willst!",
          text: "In Gethsemane fragt Jesus offen, ob der Kelch an ihm vorübergehen kann, und fügt sich zugleich in den Willen seines Vaters. So sieht Gebet aus: mutig bitten und Gott anvertrauen, was er tut.",
        },
        {
          book: "romeinen",
          chapter: 8,
          verses: "26-27",
          quote: "Denn wir wissen nicht, was wir beten sollen, wie sich's gebührt; sondern der Geist selbst vertritt uns aufs beste mit unaussprechlichem Seufzen.",
          text: "Paulus gibt zu, dass auch er nicht immer weiß, was er beten soll. Wem die Worte fehlen, dem ist das ein großer Trost: Dein Gebet hängt nicht davon ab, wie gut du reden kannst.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Mit Gebet kann man Gott überreden",
      text: "Gott ist kein Gegner, den du überzeugen musst: „Euer Vater weiß, was ihr bedürfet, ehe ihr ihn bittet“ (Matthäus 6,8). Du betest nicht, um Gott zu informieren, sondern weil er möchte, dass du mit ihm lebst und ihm vertraust.",
    },
    {
      title: "Wer genug glaubt, bekommt, was er bittet",
      text: "Beten „in meinem Namen“ (Johannes 14,13) ist keine Formel am Ende eines Gebets, sondern Beten im Einklang mit dem, wer Jesus ist. Paulus bat dreimal, von seinem „Pfahl ins Fleisch“ befreit zu werden, und bekam eine andere Antwort: „Laß dir an meiner Gnade genügen“ (2. Korinther 12,9). Ein Nein heißt nicht, dass du zu wenig geglaubt hast.",
    },
    {
      title: "Man muss auf eine bestimmte Weise beten",
      text: "Die Bibel kennt Beten im Stehen, Knien und Liegen, laut und still, lang und in einem einzigen Satz. Haltung, Zeit und Ort sind frei; was zählt, ist ein aufrichtiges Herz.",
    },
  ],
  practiceHeading: "Wie fängt man an zu beten?",
  practice: [
    {
      title: "Nimm das Vaterunser als Gerüst",
      text: "Mach jeden Satz zu einem Thema: Gottes Name, sein Reich und Wille, was du heute brauchst, Vergebung, Bewahrung. Ergänze es mit eigenen Worten.",
    },
    {
      title: "Bete die Psalmen",
      text: "Lies einen Psalm und mach dein eigenes Gebet daraus. So findest du Worte für das, was du selbst nicht sagen kannst, auch für Klage und Zweifel.",
    },
    {
      title: "Wähle eine feste Zeit",
      text: "Daniel betete zu festen Zeiten. Ein fester Moment - beim Frühstück, vor dem Schlafen - macht das Beten zur Gewohnheit statt zum Notnagel.",
    },
    {
      title: "Halte fest, wofür du betest",
      text: "Schreib auf, wofür du wann betest. Im Rückblick siehst du oft, wie Gott geantwortet hat, manchmal anders, als du gebeten hattest.",
    },
  ],
  faqs: [
    {
      q: "Wie soll man nach der Bibel beten?",
      a: "Es gibt keine feste Formel. Jesus gab das Vaterunser als Vorbild: Beginne bei Gott und bring dann deine Bedürfnisse, deine Schuld und deine Sorgen zu ihm. Paulus ergänzt: „mit Danksagung“ (Philipper 4,6). Ehrlichkeit ist wichtiger als schöne Worte.",
    },
    {
      q: "Wozu beten, wenn Gott doch alles weiß?",
      a: "Weil Gebet keine Informationsübermittlung ist, sondern Beziehung. Gerade Jesus sagt, dass der Vater weiß, was du brauchst, und lässt darauf das Vaterunser folgen (Matthäus 6,8-9). Gott hat sich entschieden, durch Gebet zu wirken: „Des Gerechten Gebet vermag viel, wenn es ernstlich ist“ (Jakobus 5,16).",
    },
    {
      q: "Erhört Gott jedes Gebet?",
      a: "Gott hört jedes Gebet, mit dem Menschen zu ihm rufen, aber er antwortet nicht immer wie gewünscht. Manchmal heißt die Antwort Ja, manchmal Nein, manchmal Warten. Selbst Jesus bekam in Gethsemane den Ausweg nicht, um den er bat. Die Bibel verspricht, dass Gott Gutes gibt (Matthäus 7,11), nicht dass er jeden Wunsch erfüllt.",
    },
    {
      q: "Darf man im Gebet klagen oder wütend auf Gott sein?",
      a: "Ja. Viele Psalmen sind Klagepsalmen, und auch Hiob und Jeremia sprechen ihre Wut und Trauer vor Gott aus. Der Unterschied zum Schimpfen über Gott: Du sagst es ihm selbst. Im Gebet zu klagen ist eine Form von Vertrauen.",
    },
  ],
  relatedTopics: ["dankbaarheid", "twijfel", "zorgen"],
  related: [
    {
      href: "/studies/bergrede",
      label: "Studie: Die Bergpredigt",
      description: "Sechs Lektionen zu Matthäus 5 bis 7, mit dem Vaterunser.",
    },
    {
      href: "/studies/psalmen",
      label: "Studie: Psalmen - mit Gottes Worten beten",
      description: "Fünf Psalmen, von der Klage bis zum Lob.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bibelstudium für den Anfang",
      description: "Wie Bibellesen und Beten zur täglichen Gewohnheit werden.",
    },
  ],
};
