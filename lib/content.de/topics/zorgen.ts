import type { Topic } from "./types";

/** /bijbel-over/zorgen - "was sagt die bibel über sorgen", "sorget nicht bibel", "grübeln". */
export const TOPIC_ZORGEN: Topic = {
  slug: "zorgen",
  subject: "Sorgen",
  label: "Sorgen",
  group: "moeilijke-tijden",
  description:
    "Was sagt die Bibel über Sorgen und Grübeln? Was Jesus über morgen sagt, warum du deine Sorgen auf Gott werfen darfst und warum Planen erlaubt ist.",
  summary: "Was Jesus über morgen sagt, und warum du deine Sorgen auf Gott werfen darfst.",
  answer:
    "Die Bibel nimmt Sorgen ernst und lädt ein, sie bei Gott abzulegen: „Alle Sorge werfet auf ihn; denn er sorgt für euch“ (1. Petrus 5,7). Jesus sagt, dass das Grübeln über morgen dein Leben nicht verlängert und dass dein Vater weiß, was du brauchst. Das ist kein Aufruf zur Gleichgültigkeit, sondern zum Vertrauen: tun, was heute dran ist, und den Rest Gott überlassen.",
  keywords: [
    "was sagt die bibel über sorgen",
    "sorget nicht bibel",
    "grübeln bibel",
    "bibelverse gegen sorgen",
    "matthäus 6 34",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "zorgen-oude-testament",
      heading: "Sorgen im Alten Testament",
      body: [
        "Das Alte Testament kennt Sorgen aller Art: um Brot, um Kinder, um Feinde, um die Zukunft. Die Lektion, die immer wiederkehrt: Gott versorgt Tag für Tag - nicht immer auf Vorrat, aber mit dem, was nötig ist.",
      ],
      passages: [
        {
          book: "exodus",
          chapter: 16,
          verses: "13-21",
          text: "In der Wüste gibt Gott jeden Morgen Manna, genug für einen Tag. Wer mehr aufhob als nötig, fand es am nächsten Morgen verdorben (Vers 20). Israel sollte lernen, dass Gottes Fürsorge nicht in der Vorratskammer liegt, sondern in ihm selbst. Daran knüpft Jesus an: „Unser täglich Brot gib uns heute“.",
        },
        {
          book: "psalmen",
          chapter: 55,
          verses: "23",
          quote: "Wirf dein Anliegen auf den HERRN; der wird dich versorgen",
          text: "David schreibt das, während ein vertrauter Freund ihn verraten hat (Vers 13-15). Es ist kein billiger Rat von jemandem ohne Sorgen, sondern eine Entscheidung mitten im Schmerz. (In englischen Bibeln ist das Vers 22.)",
        },
        {
          book: "psalmen",
          chapter: 127,
          verses: "1-2",
          quote: "Wo der HERR nicht das Haus baut, so arbeiten umsonst, die daran bauen.",
          text: "Hart zu arbeiten ist nicht verkehrt, aber aus Sorge früh aufzustehen und spät zur Ruhe zu kommen, nennt Vers 2 „umsonst“: „denn seinen Freunden gibt er's schlafend“.",
        },
        {
          book: "spreuken",
          chapter: 12,
          verses: "25",
          quote: "Sorge im Herzen kränkt, aber ein freundliches Wort erfreut.",
          text: "Eine nüchterne Beobachtung: Sorgen drücken nieder, ein gutes Wort von anderen kann dich aufrichten. Auch darum tut es gut, Sorgen zu teilen.",
        },
      ],
    },
    {
      id: "jezus-over-zorgen",
      heading: "Jesus und die Apostel über Sorgen",
      body: [
        "Jesus spricht in der Bergpredigt ausführlich über das Sorgen (Matthäus 6,25-34). Das griechische Verb, das er verwendet, taucht auch bei Martha wieder auf, die viel „Sorge und Mühe“ hat. Es beschreibt einen Kopf, der in alle Richtungen gezogen wird.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 6,
          verses: "25-34",
          quote: "Darum sorgt nicht für den andern Morgen; denn der morgende Tag wird für das Seine sorgen. Es ist genug, daß ein jeglicher Tag seine eigene Plage habe.",
          text: "Jesus zeigt auf die Vögel und die Lilien: Gott sorgt für sie, und du bist mehr wert. Sein Argument ist nicht „halb so wild“, sondern „du hast einen Vater“. Der Kern steht in Vers 33: Trachte zuerst nach Gottes Reich, „so wird euch solches alles zufallen“.",
        },
        {
          book: "lukas",
          chapter: 10,
          verses: "38-42",
          quote: "Martha, Martha, du hast viel Sorge und Mühe; eins aber ist not.",
          text: "Martha tut etwas Gutes - sie ist gastfreundlich -, gerät dabei aber ins Hetzen und ärgert sich über ihre Schwester. Jesus tadelt sie nicht für ihren Dienst, sondern für ihre Unruhe. Maria, die zu seinen Füßen zuhört, hat „das gute Teil“ erwählt.",
        },
        {
          book: "filippenzen",
          chapter: 4,
          verses: "6-7",
          quote: "Sorget nichts! sondern in allen Dingen lasset eure Bitten im Gebet und Flehen mit Danksagung vor Gott kund werden.",
          text: "Paulus sitzt im Gefängnis und weiß nicht, ob er überlebt. Trotzdem macht er aus Sorgen Gebet und fügt den Dank hinzu. Versprochen wird nicht, dass sich die Lage sofort ändert, sondern dass „der Friede Gottes“ dein Herz bewahrt.",
        },
        {
          book: "1-petrus",
          chapter: 5,
          verses: "6-7",
          quote: "Alle Sorge werfet auf ihn; denn er sorgt für euch.",
          text: "Werfen ist ein aktives Wort: Du tust etwas mit deiner Sorge. Petrus verbindet es mit Demut (Vers 6): anerkennen, dass du nicht alles selbst tragen musst.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Man darf sich um gar nichts sorgen",
      text: "Paulus schreibt, dass er täglich „Sorge für alle Gemeinden“ trägt (2. Korinther 11,28), und er lobt Timotheus, weil dieser sich aufrichtig um andere sorgt (Philipper 2,20). Für Menschen zu sorgen ist gut. Jesus warnt vor dem lähmenden Grübeln, bei dem Gott aus dem Blick gerät.",
    },
    {
      title: "Sich nicht sorgen heißt nicht planen",
      text: "Josef legte in Ägypten Vorräte für sieben magere Jahre an (1. Mose 41), und die Sprüche loben die Ameise, die im Sommer ihre Nahrung sammelt (Sprüche 6,6-8). Planen ist klug; was Jesus ablehnt, ist ein Leben, als hinge alles an deiner Planung.",
    },
    {
      title: "Wer noch Sorgen hat, vertraut Gott nicht genug",
      text: "Sorgen kommen von selbst; Vertrauen ist, was du mit ihnen machst. Die Bitte, Sorgen auf Gott zu werfen, setzt voraus, dass man welche hat. Es ist eine Übung, die jeden Tag neu beginnt.",
    },
  ],
  practiceHeading: "Wie lässt man Sorgen los?",
  practice: [
    {
      title: "Schreib deine Sorgen auf",
      text: "Mach zwei Spalten: was du heute tun kannst und was nicht in deiner Hand liegt. Tu das Erste, und mach aus dem Zweiten ein Gebet.",
    },
    {
      title: "Bete mit Dank",
      text: "Nimm Philipper 4,6 wörtlich: Nenne bei jeder Sorge auch etwas, wofür du Gott dankst. Das ändert nicht die Lage, aber deinen Blick darauf.",
    },
    {
      title: "Lebe Tag für Tag",
      text: "„Es ist genug, daß ein jeglicher Tag seine eigene Plage habe.“ Frag nicht, wie du das nächste Jahr schaffst, sondern was heute von dir verlangt ist.",
    },
    {
      title: "Teile deine Sorge",
      text: "Sprüche 12,25 sagt, dass ein freundliches Wort erfreut. Erzähle jemandem, was dich bedrückt, und lass dir helfen.",
    },
  ],
  careNote:
    "Halten dich Sorgen nachts wach oder bestimmen sie deine Tage? Sprich mit deinem Hausarzt. Bei Geldsorgen gibt es kostenlose Hilfe, etwa bei der Schuldnerberatung deiner Gemeinde oder Stadt, und viele Kirchen haben eine Diakonie, die mitdenkt.",
  faqs: [
    {
      q: "Was sagt Jesus über Sorgen?",
      a: "In Matthäus 6,25-34 sagt Jesus, dass du dich um Essen, Trinken und Kleidung nicht sorgen musst, weil dein himmlischer Vater weiß, was du brauchst. Er zeigt auf die Vögel und die Lilien und sagt: Trachte zuerst nach Gottes Reich. Sein Schlusswort: „Es ist genug, daß ein jeglicher Tag seine eigene Plage habe.“",
    },
    {
      q: "Ist es eine Sünde, sich Sorgen zu machen?",
      a: "Die Bibel nennt Sorgen nicht einfach Sünde, wohl aber etwas, das man loslassen darf. Die Worte Jesu sind eine Einladung, kein Vorwurf: Dein Vater sorgt für dich. Zum Problem wird die Sorge, wenn sie Gottes Platz einnimmt und dein Leben beherrscht.",
    },
    {
      q: "Welcher Bibelvers hilft gegen Grübeln?",
      a: "Am häufigsten gelesen werden Matthäus 6,34, Philipper 4,6-7, 1. Petrus 5,7 und Psalm 55,23. Stark ist auch Psalm 94,19: „Ich hatte viel Bekümmernisse in meinem Herzen; aber deine Tröstungen ergötzten meine Seele.“",
    },
  ],
  relatedTopics: ["angst", "gebed", "vrede"],
  related: [
    {
      href: "/studies/bergrede",
      label: "Studie: Die Bergpredigt",
      description: "Mit einer Lektion zu Matthäus 6: Keine Sorge um morgen.",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Studie: Glaube im Sturm",
      description: "Mit Philipper 4 über den Frieden, der höher ist als alle Vernunft.",
    },
    {
      href: "/bijbelboeken/filippenzen",
      label: "Philipper",
      description: "Der Brief des Paulus aus dem Gefängnis über Freude und Frieden.",
    },
  ],
};
