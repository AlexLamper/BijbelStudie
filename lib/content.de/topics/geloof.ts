import type { Topic } from "./types";

/** /bijbel-over/geloof - "was sagt die bibel über glauben", "was ist glaube nach der bibel". */
export const TOPIC_GELOOF: Topic = {
  slug: "geloof",
  subject: "Glauben",
  label: "Glaube",
  group: "god-en-geloof",
  description:
    "Was sagt die Bibel über den Glauben? Was Glaube nach Hebräer 11 ist, wie Abraham und Habakuk glaubten und wie Glaube und Werke zusammenhängen.",
  summary: "Was Glaube ist, wie man ihn bekommt und wie Glaube und Werke zusammenhängen.",
  answer:
    "Glaube ist in der Bibel Vertrauen auf Gott: annehmen, was er sagt, und das Leben auf ihn bauen. Er ist kein Sprung ins Dunkle, sondern Vertrauen auf einen Gott, der sich als verlässlich erwiesen hat, vor allem in Jesus Christus. Nach dem Neuen Testament wird man durch diesen Glauben - nicht durch gute Werke - vor Gott gerecht, und ein lebendiger Glaube zeigt sich darin, wie du lebst.",
  keywords: [
    "was sagt die bibel über glauben",
    "was ist glaube nach der bibel",
    "hebräer 11 1",
    "glaube und werke",
    "bibelverse über glauben",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "wat-is-geloof",
      heading: "Was meint die Bibel mit Glauben?",
      body: [
        "Das hebräische Wort für glauben ist mit „Amen“ verwandt: Festigkeit, Verlässlichkeit. Glauben heißt, sich auf etwas zu stützen, das feststeht. Das griechische pistis im Neuen Testament bedeutet sowohl „Glaube“ als auch „Vertrauen“ und „Treue“.",
        "Glaube hat deshalb immer einen Inhalt (was du über Gott glaubst) und eine Beziehung (wem du vertraust). Eins ohne das andere reicht nicht. Man kann Richtiges über Gott wissen, ohne ihm zu vertrauen - „die Teufel glauben's auch“, schreibt Jakobus (2,19) -, und man kann „vertrauen“, ohne zu wissen, wem.",
      ],
    },
    {
      id: "geloof-oude-testament",
      heading: "Glaube im Alten Testament",
      body: [
        "Wer denkt, der Glaube beginne erst im Neuen Testament, irrt sich. Paulus baut seine Erklärung des Glaubens auf zwei Stellen aus dem Alten Testament auf.",
      ],
      passages: [
        {
          book: "genesis",
          chapter: 15,
          verses: "1-6",
          quote: "Abram glaubte dem HERRN, und das rechnete er ihm zur Gerechtigkeit.",
          text: "Abram bekommt eine Verheißung, die nach menschlichem Ermessen unmöglich ist: Nachkommen, so zahlreich wie die Sterne. Er hat nichts in der Hand als Gottes Wort, und dem vertraut er. Paulus führt diesen Vers als das Beispiel schlechthin an (Römer 4,3).",
        },
        {
          book: "habakuk",
          chapter: 2,
          verses: "1-4",
          quote: "der Gerechte aber wird seines Glaubens leben.",
          text: "Habakuk sieht Unrecht und einen drohenden Einfall der Feinde und bekommt keine Erklärung, aber diese Zusage. Glauben heißt hier: Gott die Treue halten, auch wenn du noch nicht verstehst, was er tut. Das Neue Testament zitiert den Vers dreimal.",
        },
        {
          book: "daniel",
          chapter: 3,
          verses: "16-18",
          text: "Sadrach, Mesach und Abed-Nego vertrauen darauf, dass Gott sie aus dem glühenden Ofen retten kann - „und wo er's nicht tun will“ (Vers 18), bleiben sie ihm trotzdem treu. Glauben heißt nicht, sicher zu wissen, dass es gut ausgeht, sondern sicher zu wissen, zu wem man gehört.",
        },
      ],
    },
    {
      id: "geloof-nieuwe-testament",
      heading: "Glaube im Neuen Testament",
      body: [
        "Im Neuen Testament richtet sich der Glaube auf Jesus. Die Evangelien zeigen, wie verschieden das aussehen kann: der römische Hauptmann, der weiß, dass ein Wort genügt (Matthäus 8,5-13), und der Vater, der ruft: „Ich glaube, lieber HERR, hilf meinem Unglauben!“ (Markus 9,24). Beiden wird geholfen.",
      ],
      passages: [
        {
          book: "hebreeen",
          chapter: 11,
          verses: "1-6",
          quote: "Es ist aber der Glaube eine gewisse Zuversicht des, das man hofft, und ein Nichtzweifeln an dem, das man nicht sieht.",
          text: "Hier wird kein blinder Glaube beschrieben, sondern ein Vertrauen, das Halt gibt in dem, was Gott versprochen hat. Der Rest des Kapitels zeigt, wie das aussieht: Menschen, die sich auf Gottes Wort hin auf den Weg machten.",
        },
        {
          book: "romeinen",
          chapter: 3,
          verses: "21-28",
          quote: "So halten wir nun dafür, daß der Mensch gerecht werde ohne des Gesetzes Werke, allein durch den Glauben.",
          text: "Das ist das Herzstück der Reformation. Niemand kann sich vor Gott durch Leistung gerecht machen. Gott spricht Menschen gerecht aufgrund dessen, was Christus getan hat, und der Glaube ist die leere Hand, die das annimmt.",
        },
        {
          book: "jakobus",
          chapter: 2,
          verses: "14-26",
          quote: "Also auch der Glaube, wenn er nicht Werke hat, ist er tot an ihm selber.",
          text: "Jakobus widerspricht Paulus nicht. Er wendet sich gegen Leute, die sagen, sie glauben, aber einen Bruder ohne Essen fortschicken. Paulus sagt: Du wirst nicht durch Werke gerettet. Jakobus sagt: Echter Glaube bleibt nicht ohne Werke.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Glauben heißt, etwas ohne Gründe anzunehmen",
      text: "Biblischer Glaube ist kein Sprung ins Dunkle. Lukas schreibt sein Evangelium nach sorgfältiger Nachforschung (Lukas 1,1-4), und Paulus nennt für die Auferstehung Jesu Hunderte von Zeugen (1. Korinther 15,3-8). Der Glaube reicht weiter als das, was man beweisen kann, aber er geht nicht gegen den Verstand.",
    },
    {
      title: "Wer stark glaubt, hat weniger Probleme",
      text: "Hebräer 11 nennt neben Siegen auch Glaubende, die gefoltert wurden und in Armut umherzogen (Vers 35-38). Glaube ist keine Versicherung gegen Schweres.",
    },
    {
      title: "Man muss erst genug Glauben haben",
      text: "Jesus sagt, dass schon ein Glaube wie ein Senfkorn genügt (Lukas 17,6). Es kommt nicht auf die Größe deines Glaubens an, sondern auf die Größe Gottes, auf den er sich richtet.",
    },
  ],
  practiceHeading: "Wie wächst der Glaube?",
  practice: [
    {
      title: "Lies die Zeugen",
      text: "Beginne mit einem Evangelium, etwa Markus oder Johannes. Johannes hat sein Buch mit einem Ziel geschrieben: „daß ihr glaubet“ (Johannes 20,31).",
    },
    {
      title: "Sag es Gott ehrlich",
      text: "Das Gebet des Vaters in Markus 9 darf auch deines sein: Ich glaube, hilf meinem Unglauben.",
    },
    {
      title: "Tu, was du schon weißt",
      text: "Glaube wächst durch Tun. Such dir eine Sache aus, von der du weißt, dass Gott sie will, und tu sie diese Woche.",
    },
    {
      title: "Such Gemeinschaft",
      text: "Glaube ist in der Bibel selten ein Alleingang. Eine Gemeinde, ein Bibelkreis oder jemand, mit dem du liest, hält dich in Bewegung (Hebräer 10,24-25).",
    },
  ],
  faqs: [
    {
      q: "Wird man durch Glauben oder durch Werke gerettet?",
      a: "Nach dem Neuen Testament: „Aus Gnade seid ihr selig geworden durch den Glauben“ (Epheser 2,8-9). Gute Werke sind keine Bedingung, sondern eine Folge: Wen Gott angenommen hat, der lebt anders (Epheser 2,10). Paulus und Jakobus betonen je eine Seite derselben Sache.",
    },
    {
      q: "Kann man glauben und trotzdem zweifeln?",
      a: "Ja. Die Bibel ist voll von Glaubenden, die gezweifelt haben, von den Psalmbetern bis zu Thomas und Johannes dem Täufer. Zweifel ist nicht das Gegenteil von Glauben; Gott bewusst abzulehnen ist es.",
    },
    {
      q: "Wie bekommt man Glauben?",
      a: "„So kommt der Glaube aus der Predigt, das Predigen aber aus dem Wort Gottes“ (Römer 10,17). Glaube entsteht und wächst, wo man auf Gottes Wort hört. Er ist eine Gabe Gottes (Epheser 2,8), und darum darfst du ihn darum bitten.",
    },
  ],
  relatedTopics: ["twijfel", "genade", "hoop"],
  related: [
    {
      href: "/studies/abraham",
      label: "Studie: Der Glaube Abrahams",
      description: "Von Ur ins verheißene Land, mit 1. Mose 15 und Hebräer 11.",
    },
    {
      href: "/bijbelboeken/hebreeen",
      label: "Hebräer",
      description: "Mit Kapitel 11, den Glaubenszeugen von Abel bis zu den Propheten.",
    },
    {
      href: "/bijbelboeken/jakobus",
      label: "Jakobus",
      description: "Über einen Glauben, der in Taten sichtbar wird.",
    },
    {
      href: "/studies/daniel",
      label: "Studie: Daniel - das ganze Buch",
      description: "Treu bleiben im Exil, mit dem Feuerofen und der Löwengrube.",
    },
  ],
};
