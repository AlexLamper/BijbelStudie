import type { Topic } from "./types";

/** /bijbel-over/twijfel - "was sagt die bibel über zweifel", "darf man als christ zweifeln". */
export const TOPIC_TWIJFEL: Topic = {
  slug: "twijfel",
  subject: "Zweifel",
  label: "Zweifel",
  group: "god-en-geloof",
  description:
    "Was sagt die Bibel über Zweifel? Von Asaf und Johannes dem Täufer bis Thomas: warum Zweifel kein Unglaube ist und wie du als Christ damit umgehst.",
  summary: "Von Asaf bis Thomas: warum Zweifel kein Unglaube ist.",
  answer:
    "Die Bibel ist auffallend ehrlich, was Zweifel angeht. Psalmbeter, Propheten, Johannes der Täufer und die Jünger haben gezweifelt, und Gott wies sie nicht ab, sondern ging auf ihre Fragen ein. Zweifel ist in der Bibel nicht dasselbe wie Unglaube: Er ist ein Ringen innerhalb des Glaubens, und der Weg hindurch führt meist über ehrliches Gebet, die Schrift und andere Glaubende.",
  keywords: [
    "was sagt die bibel über zweifel",
    "an gott zweifeln",
    "darf man als christ zweifeln",
    "zweifel und glaube",
    "der ungläubige thomas",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "twijfel-oude-testament",
      heading: "Zweifel im Alten Testament",
      body: [
        "Große Teile des Alten Testaments stammen von Menschen, die nicht verstanden, was Gott tat. Habakuk beginnt sein Buch mit der Frage, wie lange er noch rufen soll, ohne dass Gott hört. Hiob fordert Gott zur Antwort heraus. Ihre Fragen wurden nicht getilgt, sondern als Teil der Bibel bewahrt.",
      ],
      passages: [
        {
          book: "psalmen",
          chapter: 73,
          verses: "1-17",
          quote: "Ich aber hätte schier gestrauchelt mit meinen Füßen",
          text: "Asaf sieht, dass es den Gottlosen gut geht, und fragt sich, ob seine Treue zu Gott überhaupt Sinn hatte. Die Wende kommt, „bis daß ich ging in das Heiligtum Gottes“ (Vers 17). In Gottes Nähe bekommt er einen anderen Blick, keine schnelle Erklärung.",
        },
        {
          book: "psalmen",
          chapter: 13,
          quote: "HERR, wie lange willst du mein so gar vergessen?",
          text: "Viermal „wie lange“ in zwei Versen. Und doch endet der Psalm mit: „Ich hoffe aber darauf, daß du so gnädig bist“ (Vers 6). Zweifel und Vertrauen stehen in ein und demselben Gebet. (In englischen Bibeln ist das Vers 5, weil die Überschrift dort nicht als Vers zählt.)",
        },
      ],
    },
    {
      id: "twijfel-nieuwe-testament",
      heading: "Zweifel im Neuen Testament",
      body: [
        "Auch im Neuen Testament zweifeln gerade die, die Jesus am nächsten stehen. Sogar als der Auferstandene erscheint: „Und da sie ihn sahen, fielen sie vor ihm nieder; etliche aber zweifelten“ (Matthäus 28,17). Direkt danach sendet Jesus sie mit seinem Auftrag los.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 11,
          verses: "2-11",
          quote: "Bist du, der da kommen soll, oder sollen wir eines anderen warten?",
          text: "Johannes der Täufer, der Jesus früher als „Gottes Lamm“ gezeigt hatte, sitzt im Gefängnis und beginnt zu zweifeln. Jesus schickt keinen Vorwurf zurück, sondern Belege: Blinde sehen, Taube hören. Und gleich danach lobt er Johannes vor der Menge (Vers 11).",
        },
        {
          book: "markus",
          chapter: 9,
          verses: "14-29",
          quote: "Ich glaube, lieber HERR, hilf meinem Unglauben!",
          text: "Ein verzweifelter Vater bittet Jesus um Hilfe: „Kannst du aber was“. Er gibt offen zu, dass sein Glaube gemischt ist, und Jesus heilt seinen Sohn. Vielleicht das Gebet der Bibel, in dem sich die meisten wiederfinden.",
        },
        {
          book: "johannes",
          chapter: 20,
          verses: "24-29",
          quote: "Mein HERR und mein Gott!",
          text: "Thomas will erst sehen und fühlen. Jesus kommt ihm genau darin entgegen, und der Zweifel endet im tiefsten Bekenntnis des Evangeliums. Jesus fügt hinzu: „Selig sind, die nicht sehen und doch glauben!“",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Zweifeln ist Sünde",
      text: "Jesus hat Zweifelnde nicht abgewiesen. In Judas 22 rufen die meisten neueren Übersetzungen dazu auf, mit Zweifelnden barmherzig zu sein. Zum Problem wird Zweifel, wenn du dich durch ihn von Gott wegtreiben lässt, nicht, wenn du damit zu ihm gehst.",
    },
    {
      title: "Nach Jakobus 1,6 bekommen Zweifler nichts von Gott",
      text: "Jakobus spricht in Vers 8 vom Zweifler, der „unbeständig in allen seinen Wegen“ ist; wörtlich steht da: ein Mensch mit zwei Seelen. Gemeint ist jemand, der Gott um Weisheit bittet, aber eigentlich zwischen zwei Seiten schwankt - geteilte Treue, nicht jemand, der mit Fragen ringt und trotzdem bei Gott anklopft.",
    },
    {
      title: "Wer zweifelt, hat nie richtig geglaubt",
      text: "Thomas war drei Jahre mit Jesus unterwegs gewesen, und Johannes der Täufer hatte ihn getauft. Zweifel gibt es auch bei Menschen mit tiefem, echtem Glauben.",
    },
  ],
  practiceHeading: "Wie geht man mit Zweifeln um?",
  practice: [
    {
      title: "Mach deine Frage konkret",
      text: "Zweifel ist oft wie Nebel. Schreib auf, woran genau du zweifelst: ob es Gott gibt, ob er gut ist, ob er dich sieht, ob eine bestimmte Lehre stimmt. Jede Frage braucht ihren eigenen Weg.",
    },
    {
      title: "Bring es ins Gebet",
      text: "Bete wie der Vater in Markus 9 oder der Beter von Psalm 13. Gott hält deine Fragen aus.",
    },
    {
      title: "Lies die Zeugen",
      text: "Johannes schrieb sein Evangelium, „daß ihr glaubet“ (Johannes 20,31). Lies es, oder 1. Korinther 15 über die Auferstehung, mit deinen Fragen daneben.",
    },
    {
      title: "Sprich darüber",
      text: "Im Alleinsein wächst der Zweifel. Such jemanden, der deine Fragen ernst nimmt: in der Seelsorge, bei erfahrenen Christen, in einem Bibelkreis.",
    },
  ],
  faqs: [
    {
      q: "Darf man als Christ zweifeln?",
      a: "Ja. Die Bibel zeigt Glaubende, die gezweifelt haben und von Gott nicht abgewiesen wurden: Asaf, Johannes der Täufer, Thomas. Zweifel ist ein Ringen innerhalb des Glaubens, kein Ausschluss davon. Wichtig ist, was du damit tust: damit zu Gott gehen statt von ihm weg.",
    },
    {
      q: "Was ist der Unterschied zwischen Zweifel und Unglaube?",
      a: "Zweifel ist Unsicherheit innerhalb einer Beziehung: Du willst glauben, aber du ringst. Unglaube ist die Entscheidung, Gott nicht zu vertrauen oder ihn abzulehnen. Der Vater in Markus 9,24 zeigt den Unterschied: Er zweifelt, wendet sich aber an Jesus.",
    },
    {
      q: "Wie geht man mit Glaubenszweifeln um?",
      a: "Nimm deine Fragen ernst und schieb sie nicht weg. Lies die Bibel, vor allem die Evangelien, mit diesen Fragen. Bete ehrlich, such das Gespräch mit anderen und lies gute Bücher zu deiner Frage. Und bleib bei dem, was den Glauben nährt - Gemeinschaft, Gebet, Lesen -, auch wenn das Gefühl noch hinterherhinkt.",
    },
    {
      q: "Was meinte Jesus mit „O du Kleingläubiger“?",
      a: "Jesus sagt das zu Petrus, der auf dem Wasser ging und zu sinken begann, als er auf den Wind achtete (Matthäus 14,31). Zuerst aber streckt Jesus „alsbald“ die Hand aus und ergreift ihn. Die Frage kommt erst, als Petrus in Sicherheit ist.",
    },
  ],
  relatedTopics: ["geloof", "gebed", "angst"],
  related: [
    {
      href: "/studies/opstanding",
      label: "Studie: Die Auferstehung Jesu",
      description: "Mit Thomas und seinem Bekenntnis „Mein HERR und mein Gott“.",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Studie: Glaube im Sturm",
      description: "Petrus auf dem Wasser: mutig und wankend zugleich.",
    },
    {
      href: "/bijbelboeken/job",
      label: "Hiob",
      description: "Ein Gerechter, der Gott zur Rede stellt - und eine Antwort bekommt.",
    },
    {
      href: "/bijbelboeken/habakuk",
      label: "Habakuk",
      description: "Ein Prophet, der mit Gott streitet und am Ende vertraut.",
    },
  ],
};
