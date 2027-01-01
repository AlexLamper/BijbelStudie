import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, FREE_CROSS_REFS, PRO_AI_DAILY_CAP } from "../../entitlements";

/**
 * /bijbelstudie/bijbel-met-uitleg auf Deutsch.
 *
 * Der deutsche Build hat noch keinen Bibelkommentar (lib/i18n/content.ts).
 * Kommt einer dazu, muss diese Seite es sagen. Bibelzitate nur aus der
 * Lutherbibel 1912.
 */
export const GUIDE_EXPLAINED: Guide = {
  slug: "bijbel-met-uitleg",
  path: "/bijbelstudie/bijbel-met-uitleg",
  metadataKey: "guideExplained",
  h1: "Bibel mit Erklärung: Kommentar, Zusammenhang, Urtext",
  intro:
    "Welche Arten von Erklärung es zur Bibel gibt, wozu jede gut ist, wie du einen Kommentar nutzt, ohne dein eigenes Lesen zu ersetzen - und was du in BibleLeap kostenlos und mit Pro findest.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  readingMinutes: 9,
  sections: [
    {
      id: "wat-is-een-bijbel-met-uitleg",
      heading: "Was ist eine Bibel mit Erklärung?",
      body: [
        "Das ist der Bibeltext mit etwas daneben, das beim Verstehen hilft. Gedruckt gibt es zwei Arten: die Studienbibel mit kurzen Anmerkungen unten auf der Seite und den Bibelkommentar, ein eigenes Buch, das den Text Kapitel für Kapitel und oft Vers für Vers bespricht.",
        "Online kann beides zusammenrücken: der Text auf der einen Seite, die Hilfen zum selben Kapitel auf der anderen. Deshalb suchen Menschen nach einer Bibel mit Erklärung: nicht um etwas anderes als die Bibel zu lesen, sondern um beim Lesen nicht steckenzubleiben.",
        "Ein Unterschied ist wichtig. Eine Übersetzung will wiedergeben, was dasteht; eine Erklärung sagt, was jemand für die Bedeutung hält. Auch Übersetzer entscheiden, aber ein Kommentar ist das Werk eines Menschen, der den Text lange studiert hat - mit seinem Wissen, seiner Zeit und seiner Überzeugung. Das macht ihn nicht weniger wertvoll, aber zu etwas, das man bewusst nutzt.",
      ],
    },
    {
      id: "soorten-uitleg",
      heading: "Fünf Arten von Erklärung",
      body: [
        "„Eine Bibel mit Erklärung“ kann fünf verschiedene Dinge meinen. Jede beantwortet eine andere Art von Frage, und wer weiß, welche er braucht, sucht kürzer.",
      ],
      list: [
        {
          title: "Anmerkungen einer Studienbibel",
          text: "Kurze Noten zu einem Vers: was ein Begriff bedeutet, wie viel ein Talent war, wo ein Ort lag, welcher Text zitiert wird. Ideal, um eine Hürde zu nehmen, ohne den Lesefluss zu brechen. Die Grenze ist der Platz: In zwei Zeilen lassen sich Auslegungen nicht abwägen.",
        },
        {
          title: "Kommentare Vers für Vers",
          text: "Eine fortlaufende Besprechung eines ganzen Buches. Hier findest du, was eine Studienbibel auslassen muss: warum ein Satz so gebaut ist, wie man den Abschnitt durch die Jahrhunderte gelesen hat und was er heute bedeutet. Das beste Werkzeug zum Graben.",
        },
        {
          title: "Einleitungen zu jedem Buch",
          text: "Wer schrieb das Buch, wann, an wen und warum, und wie ist es aufgebaut? Die am meisten unterschätzte Hilfe. Viele Missverständnisse entstehen nicht durch einen schweren Vers, sondern weil man nicht weiß, wo im Buch man ist.",
        },
        {
          title: "Querverweise",
          text: "Die älteste Form der Auslegung: Schrift mit Schrift vergleichen. Ein Verweis zeigt, wo dasselbe Wort, Bild oder Versprechen sonst vorkommt. Oft erklärt die Bibel eine schwere Stelle selbst, wenn man weiß, wo man schauen muss.",
        },
        {
          title: "Der Urtext",
          text: "Das hebräische oder griechische Wort unter der Übersetzung, mit einer Nummer, über die du dasselbe Wort durch die ganze Bibel verfolgen kannst. Du musst die Sprache nicht können.",
        },
      ],
    },
    {
      id: "soorten-commentaren",
      heading: "Nicht jeder Kommentar leistet dasselbe",
      body: [
        "Grob gibt es erbauliche Kommentare, die den Text mit Blick auf Glauben und Leben auslegen, und exegetische, die vor allem fragen, was dasteht und warum: Grammatik, Hintergrund, Zusammenhang.",
        "Matthew Henry ist das bekannteste Beispiel der ersten Art: warm, erzählend, immer auf die Anwendung gerichtet. Johannes Calvin verbindet beides: genau am Text und doch mit dem Leser vor Augen. Johann Albrecht Bengel schreibt knapp und sehr genau. Unter den neueren Werken ist etwa die Wuppertaler Studienbibel im deutschen Sprachraum verbreitet; Luthers Vorreden sind die kurze Einführung vom Übersetzer selbst.",
        "Denk bei jedem Kommentar an zwei Dinge. Er ist ein Kind seiner Zeit: Wer vor Jahrhunderten schrieb, kannte spätere Funde nicht. Und jeder Ausleger steht in einer Tradition. Das ist kein Einwand, solange du weißt, in welcher.",
      ],
      callout:
        "Lies bei wichtigen Abschnitten zwei Kommentare verschiedener Art. Wo sie übereinstimmen, stehst du auf festem Boden. Wo nicht, liegt meist die Frage, die dich weiterbringt.",
    },
    {
      id: "eerst-zelf-lezen",
      heading: "Erklärungen nutzen, ohne selbst das Lesen zu überspringen",
      body: [
        "Das größte Risiko ist nicht, dass eine Erklärung falsch ist, sondern dass du sie zu früh liest. Wer zuerst den Kommentar öffnet, liest den Text durch die Brille des Auslegers, und die eigenen Fragen kommen nie hoch.",
        "Die Christen in Beröa werden gelobt, weil sie die Lehre von Paulus nicht einfach übernahmen, sondern „forschten täglich in der Schrift, ob sich's also verhielte“ (Apostelgeschichte 17,11, Lutherbibel 1912). Mit dieser Haltung liest man jede Auslegung, auch eine gute. Sechs Schritte helfen dabei.",
      ],
      steps: [
        {
          title: "Lies zweimal ohne Erklärung",
          text: "Einmal für den Verlauf, einmal langsam. Notiere, was dir auffällt, auch wenn du nicht weißt, warum.",
        },
        {
          title: "Schreib deine Fragen auf",
          text: "Welches Wort ist fremd, welcher Übergang unlogisch, was verstehst du nicht? Drei Fragen reichen. Dieser Schritt macht den Unterschied: Danach liest du mit einem Ziel.",
        },
        {
          title: "Lies die Einleitung zum Buch",
          text: "Einmal pro Buch, nicht bei jedem Kapitel. Wer weiß, an wen Paulus schreibt und warum, hat schon die halbe Auslegung.",
        },
        {
          title: "Öffne einen Kommentar, gezielt",
          text: "Such Antworten auf deine Fragen. Lies auch den Rest, aber halte die Fragen daneben: Was beantwortet der Kommentar, was lässt er aus?",
        },
        {
          title: "Prüfe die Erklärung am Text",
          text: "Frag bei jeder Behauptung: Wo steht das? Was du im Abschnitt selbst nicht wiederfindest, ist eine Meinung und keine Auslegung.",
        },
        {
          title: "Schreib einen Satz auf",
          text: "Was siehst du jetzt, was du vorher nicht gesehen hast? Das hat dir die Erklärung gebracht, und das weißt du nächste Woche noch.",
        },
      ],
      callout:
        "Faustregel: erst der Text, dann deine Fragen, zuletzt die Erklärung.",
    },
    {
      id: "voorbeeld-johannes-1",
      heading: "Beispiel: Johannes 1,1 in fünf Schichten",
      body: [
        "Wie sich die Hilfen ergänzen, zeigt ein einziger Vers. In der Lutherbibel 1912 lautet Johannes 1,1: „Im Anfang war das Wort, und das Wort war bei Gott, und Gott war das Wort.“",
      ],
      list: [
        {
          title: "Selbst lesen",
          text: "„Das Wort“ kommt immer wieder, und der Satz steigt wie eine Treppe: Das Wort war da, es war bei Gott, es war Gott. Deine Frage: Warum nennt Johannes Jesus „das Wort“, und warum beginnt er nicht bei der Geburt wie Matthäus und Lukas?",
        },
        {
          title: "Querverweise",
          text: "Die ersten Worte klingen wie 1. Mose 1,1: Johannes beginnt sein Evangelium dort, wo die Bibel beginnt. In 1. Mose 1 schafft Gott durch sein Sprechen, was Psalm 33,6 zusammenfasst: „Der Himmel ist durch das Wort des HERRN gemacht“ (Lutherbibel 1912).",
        },
        {
          title: "Urtext",
          text: "„Wort“ heißt griechisch logos: das gewöhnliche Wort für etwas Gesprochenes, aber auch für Vernunft. Ein jüdischer Leser dachte dabei an Gottes schöpferisches Reden, ein griechischer an die Ordnung hinter der Welt. Johannes wählt ein Wort, das beiden etwas sagte.",
        },
        {
          title: "Einleitung zum Buch",
          text: "Johannes sagt am Ende selbst, warum er schreibt: damit die Leser glauben, dass Jesus der Christus ist, der Sohn Gottes, und durch den Glauben das Leben haben (Johannes 20,31). Vers 1 ist der erste Schritt dazu.",
        },
        {
          title: "Kommentar",
          text: "Ein Kommentar verbindet diese Fäden und weist auf das, was man leicht übersieht: Der Vers unterscheidet das Wort von Gott („bei Gott“) und sagt zugleich, dass das Wort Gott ist. Darin hat die Kirche von Anfang an die Gottheit Christi bekannt, von der Vers 14 sagt: „Und das Wort ward Fleisch“.",
        },
      ],
      callout:
        "Keine dieser fünf Schichten gibt allein das ganze Bild. Zusammen und in dieser Reihenfolge schon.",
    },
    {
      id: "uitleg-op-bijbelstudie",
      heading: "Was BibleLeap dir neben dem Text gibt",
      body: [
        "In BibleLeap stehen Text und Hilfen nebeneinander: das Kapitel auf der einen Seite, auf der anderen Querverweise, Urtext, Informationen zum Buch, deine Notizen und ein KI-Assistent. Auf dem Handy wechselst du zwischen beiden. Hier steht, was davon kostenlos ist und was zu Pro gehört.",
      ],
      list: [
        {
          title: "Kostenlos: die Übersetzungen",
          text: "Die Lutherbibel 1912, dazu auf Englisch die King James Version und die World English Bible.",
        },
        {
          title: "Kostenlos: Einleitungen zu allen Büchern",
          text: "Zu jedem der 66 Bücher eine Seite mit Verfasser, Entstehungszeit, Thema, rotem Faden, Kernversen und Studienfragen. Dafür brauchst du kein Konto.",
        },
        {
          title: "Kostenlos: die stärksten Querverweise",
          text: `Zu jedem Vers die ${FREE_CROSS_REFS} stärksten Verweise auf verwandte Bibelstellen. Mit Pro siehst du alle.`,
        },
        {
          title: "Kostenlos: geführte Studien",
          text: "Lektionen, in denen Text, Hintergrund und Fragen schon für dich bereitstehen.",
        },
        {
          title: "Pro: alle Querverweise",
          text: "Bei jedem Vers die vollständige Liste, nicht nur die stärksten Stellen.",
        },
        {
          title: "Pro: der vollständige Urtext",
          text: "Hebräisch oder Griechisch zu jedem Vers, mit Umschrift, kurzer Bedeutung auf Englisch und Strong-Nummer. Ohne Abo siehst du den ersten Vers jedes Kapitels.",
        },
        {
          title: `KI-Assistent: ${FREE_AI_DAILY_CAP} Fragen pro Tag kostenlos, ${PRO_AI_DAILY_CAP} mit Pro`,
          text: "Praktisch für „Was bedeutet dieses Wort?“ oder „Wo kommt das sonst vor?“. Behandle die Antwort wie die eines belesenen Gesprächspartners und prüfe sie am Text.",
        },
      ],
      callout:
        "Was es in BibleLeap noch nicht gibt: Bibelkommentare auf Deutsch und die Anmerkungen moderner Studienbibeln. Nimm dafür eine gedruckte Studienbibel oder einen Kommentar dazu.",
    },
  ],
  faqs: [
    {
      q: "Wo kann ich die Bibel mit Erklärung online lesen?",
      a: "In BibleLeap stehen neben dem Bibeltext Querverweise, Urtext, Informationen zum Buch und ein KI-Assistent, und jedes der 66 Bücher hat eine eigene Einleitung mit Studienfragen. Fortlaufende Bibelkommentare auf Deutsch sind noch nicht enthalten; dafür brauchst du eine Studienbibel oder einen Kommentar.",
    },
    {
      q: "Was ist der Unterschied zwischen Studienbibel und Kommentar?",
      a: "Eine Studienbibel ist eine Bibel mit kurzen Anmerkungen zum Text: Begriffe, Orte, Maße und Verweise. Ein Kommentar bespricht ein Buch fortlaufend, oft Vers für Vers, mit Platz für Hintergrund, Abwägung und Anwendung. Die eine hilft beim Weiterlesen, der andere beim Verweilen.",
    },
    {
      q: "Welche Auslegung passt für Einsteiger?",
      a: "Eine, die dem Text in verständlicher Sprache folgt und die Anwendung nicht auslässt, etwa Matthew Henry. Ein exegetischer Kommentar zeigt seine Stärke, wenn du schon Fragen zu Aufbau oder Urtext hast. Lies vorher die Einleitung zum Buch.",
    },
    {
      q: "Kann man Erklärungen zur Bibel einfach vertrauen?",
      a: "Auslegung ist Menschenwerk; um den Text selbst geht es. Ein guter Kommentar ist ein verlässlicher Wegweiser, aber kein Endpunkt. Prüfe jede Erklärung am Text, lies bei wichtigen Abschnitten zwei verschiedene und sei besonders kritisch, wenn du etwas im Abschnitt nicht wiederfindest.",
    },
  ],
  related: [
    {
      href: "/bijbelboeken",
      label: "Die 66 Bücher der Bibel",
      description: "Eine Einleitung zu jedem Buch: Verfasser, Zeit, roter Faden und Studienfragen.",
    },
    {
      href: "/bijbelboeken/johannes",
      label: "Das Evangelium nach Johannes",
      description: "Roter Faden, Kernverse und Studienfragen zum Beispiel dieses Leitfadens.",
    },
    {
      href: "/bijbelboeken/romeinen",
      label: "Der Brief an die Römer",
      description: "Ein dichter Gedankengang, bei dem Einleitung und Kommentar viel ausmachen.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Bibelstudium mit Fragen und Antworten",
      description: "Welche Fragen du stellst, bevor du einen Kommentar öffnest.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Methoden des Bibelstudiums",
      description: "Sechs Methoden, jede mit einem konkreten Beispiel.",
    },
    {
      href: "/studies",
      label: "Geführte Studien",
      description: "Lektionen, in denen Text und Zusammenhang schon bereitstehen.",
    },
    {
      href: "/abonnement",
      label: "Was steckt in Pro?",
      description: "Welche Teile zum Abo gehören und was es kostet.",
    },
  ],
};
