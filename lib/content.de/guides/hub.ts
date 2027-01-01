import type { Guide } from "../../content/guides/types";

/** /bijbelstudie auf Deutsch - die Hauptseite zum Thema Bibelstudium. */
export const GUIDE_HUB: Guide = {
  slug: "",
  path: "/bijbelstudie",
  metadataKey: "guideHub",
  h1: "Bibelstudium: der komplette Leitfaden",
  intro:
    "Was Bibelstudium ist, wie es sich vom Bibellesen unterscheidet, welche Methoden es gibt und wie du heute anfängst - ohne Vorwissen und ohne Theologiestudium.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  readingMinutes: 12,
  sections: [
    {
      id: "wat-is-bijbelstudie",
      heading: "Was ist Bibelstudium?",
      body: [
        "Bibelstudium heißt, einen Abschnitt der Bibel aufmerksam zu untersuchen: Was steht da, was bedeutete es für die ersten Hörer, und was bedeutet es heute? Vom Bibellesen unterscheidet es sich durch das Tempo und durch die Fragen. Beim Lesen gehst du durch den Text; beim Studieren bleibst du stehen, schaust zurück, vergleichst und schreibst auf, was du findest.",
        "Das klingt schwerer, als es ist. Du brauchst dafür kein Theologiestudium und keine Kenntnisse in Hebräisch oder Griechisch. Du brauchst vor allem Zeit, eine feste Methode und die Bereitschaft, deinen ersten Eindruck von dem korrigieren zu lassen, was wirklich dasteht.",
        "Fast jede Methode arbeitet mit drei Schritten: erst beobachten (was steht da?), dann auslegen (was bedeutet es?), dann anwenden (was mache ich damit?). Die Reihenfolge ist nicht beliebig. Wer bei Schritt drei anfängt, liest seine eigene Lage in den Text hinein und hört danach genau das, was er vorher schon dachte.",
      ],
      callout:
        "Beim Bibellesen gehst du durch die Bibel. Beim Bibelstudium darf die Bibel dir widersprechen.",
    },
    {
      id: "verschil-lezen-studeren",
      heading: "Lesen oder studieren: Was passt?",
      body: [
        "Beides ist nötig, und beides leistet etwas anderes. Durchlesen gibt dir Überblick: Du siehst, wie die Geschichte von 1. Mose bis zur Offenbarung verläuft und welche Bücher aufeinander antworten. Studieren gibt dir Tiefe: Du siehst, warum ein Verfasser genau dieses Wort wählt und was drei Kapitel vorher schon vorbereitet wurde.",
        "Für die meisten bewährt sich eine Mischung: durchlesen für den Überblick und daneben pro Woche ein Abschnitt, in dem du wirklich gräbst. So verlierst du das Ganze nicht aus dem Blick und kommst trotzdem irgendwo auf den Grund.",
      ],
      list: [
        {
          title: "Lies durch, wenn",
          text: "dir die große Linie noch fehlt, du ein Buch der Bibel nie gelesen hast oder merkst, dass du immer in denselben vertrauten Kapiteln hängen bleibst.",
        },
        {
          title: "Studiere, wenn",
          text: "du auf einen Abschnitt stößt, den du nicht verstehst, eine Frage dich nicht loslässt oder du einen Text so gut kennst, dass du ihn nicht mehr hörst.",
        },
      ],
    },
    {
      id: "methoden",
      heading: "Sechs Methoden im Überblick",
      body: [
        "Es gibt nicht den einen richtigen Weg. Es gibt aber Methoden, die sich über Generationen bewährt haben und jeweils eine andere Art von Frage beantworten. Welche du wählst, hängt davon ab, was du wissen willst.",
      ],
      list: [
        {
          title: "Induktives Studium",
          text: "Beobachten, auslegen, anwenden - in dieser Reihenfolge, an einem Abschnitt. Die sicherste Methode, wenn du nicht willst, dass der Text nur deine eigene Meinung bestätigt.",
        },
        {
          title: "Versanalyse",
          text: "Einen Vers oder einen kurzen Abschnitt Wort für Wort untersuchen. Langsam, und gerade deshalb stark bei dichten Texten wie den Briefen von Paulus.",
        },
        {
          title: "Themenstudium",
          text: "Ein Thema - Gebet, Vergebung, Recht - durch die ganze Bibel verfolgen. Liefert am schnellsten ein breites Bild und birgt die größte Gefahr, nur das Passende auszuwählen.",
        },
        {
          title: "Personenstudium",
          text: "Das Leben eines Menschen verfolgen: Abraham, Rut, David, Petrus. Anschaulich, erzählend und gut durchzuhalten.",
        },
        {
          title: "Buchstudium",
          text: "Ein Buch der Bibel von Anfang bis Ende, mit Blick auf Aufbau und Ziel. Die gründlichste und zeitaufwendigste Methode.",
        },
        {
          title: "Wortstudium",
          text: "Ein hebräisches oder griechisches Wort durch die Schrift verfolgen. Braucht Hilfsmittel, bringt aber oft die meiste Einsicht pro Stunde.",
        },
      ],
      callout:
        "Jede Methode wird auf der Seite über Methoden des Bibelstudiums mit einem Beispiel erklärt.",
    },
    {
      id: "hulpmiddelen",
      heading: "Welche Hilfsmittel brauchst du?",
      body: [
        "Im Kern brauchst du nur drei Dinge: eine gute Übersetzung, etwas zum Schreiben und Zeit. Alles darüber hinaus ist ein Gewinn, aber keine Bedingung.",
        "Jedes der folgenden Hilfsmittel macht eine bestimmte Art von Frage beantwortbar. Viele davon findest du heute kostenlos im Internet.",
      ],
      list: [
        {
          title: "Mehrere Übersetzungen",
          text: "Zwei Übersetzungen nebeneinander zeigen sofort, wo Übersetzer sich entscheiden mussten. Genau dort steckt meist die spannende Frage.",
        },
        {
          title: "Ein Bibelkommentar",
          text: "Jemand, der den Abschnitt seit Jahren studiert, sagt dir, was du selbst nicht wissen konntest: geschichtlichen Hintergrund, Parallelen, Wege der Auslegung.",
        },
        {
          title: "Der Urtext",
          text: "Das hebräische oder griechische Wort unter der Übersetzung. Du musst die Sprache nicht können, um zu sehen, dass ein deutsches Wort für zwei verschiedene Ausdrücke stehen kann.",
        },
        {
          title: "Eine Konkordanz oder Suche",
          text: "Unverzichtbar für Themen- und Wortstudien: Wo kommt dieses Wort noch vor?",
        },
        {
          title: "Notizen",
          text: "Was du nicht aufschreibst, ist in zwei Wochen weg. Durchsuchbare Notizen zu jedem Kapitel machen dein eigenes Studium nach einem Jahr selbst zu einem Hilfsmittel.",
        },
      ],
    },
    {
      id: "bijbelstudie-app",
      heading: "Bibelstudium mit BibleLeap",
      body: [
        "BibleLeap bringt vieles davon an einen Ort: die Lutherbibel 1912 und englische Übersetzungen, Querverweise zu den Versen, den hebräischen und griechischen Urtext Wort für Wort (mit kurzer englischer Bedeutung) und Notizen, die beim Kapitel bleiben. Bibelkommentare auf Deutsch gibt es in BibleLeap noch nicht.",
        "Wenn du nicht selbst einen Abschnitt wählen möchtest, folge einer geführten Studie. Jede Lektion hat sechs feste Schritte: von der Einleitung und dem biblischen Hintergrund über das Lesen bis zu Vertiefung, Quiz und Anwendung. Bibellesen und geführte Studien sind kostenlos; der vollständige Urtext und alle Querverweise gehören zu Pro.",
      ],
    },
    {
      id: "stappenplan",
      heading: "Dein erstes Bibelstudium Schritt für Schritt",
      body: [
        "Wenn du heute anfangen willst und nicht weißt, wo: Nimm Markus 1. Kurz, lebendig, und nach einer halben Stunde hast du etwas in der Hand.",
      ],
      steps: [
        {
          title: "Lies das ganze Kapitel am Stück",
          text: "Ohne Stift, ohne Kommentar. Nur um zu hören, was dasteht und wie es verläuft.",
        },
        {
          title: "Lies noch einmal und notiere, was auffällt",
          text: "Wiederholungen, Gegensätze, Namen, Orte, Zeitangaben, unbekannte Wörter. Noch keine Schlüsse.",
        },
        {
          title: "Stelle Fragen zu deinen Notizen",
          text: "Warum steht das hier? Was geht voraus? Für wen wurde es geschrieben? Schreib die Fragen auf, auch die, die du nicht beantworten kannst.",
        },
        {
          title: "Suche Antworten",
          text: "Vergleiche eine zweite Übersetzung, lies in einem Kommentar zu den Versen, an denen du hängst, und schau, wo dasselbe Wort sonst steht.",
        },
        {
          title: "Fasse in einem Satz zusammen",
          text: "Worum geht es in diesem Abschnitt? Wenn ein Satz nicht reicht, ist es dir noch nicht klar.",
        },
        {
          title: "Notiere eine konkrete Anwendung",
          text: "Nicht „ich muss mehr vertrauen“, sondern etwas, bei dem du in einer Woche sagen kannst, ob es passiert ist.",
        },
      ],
    },
    {
      id: "valkuilen",
      heading: "Fünf Stolperfallen",
      body: [
        "Die meisten Fehler beim Bibelstudium sind nichts Ausgefallenes. Sie passieren fast allen und lassen sich mit etwas Aufmerksamkeit vermeiden.",
      ],
      list: [
        {
          title: "Einen Vers aus dem Zusammenhang reißen",
          text: "Ein Text bedeutet nie etwas, was er in seinem Zusammenhang nicht bedeuten kann. Lies immer mindestens den Absatz drumherum.",
        },
        {
          title: "Bei der Anwendung anfangen",
          text: "Wer sich zuerst überlegt, was die Lehre sein soll, findet sie garantiert. Beobachten kommt zuerst.",
        },
        {
          title: "Eine Beschreibung als Versprechen lesen",
          text: "Die Bibel beschreibt vieles, was sie nicht vorschreibt. Dass David etwas tat, heißt nicht, dass es gutgeheißen wird.",
        },
        {
          title: "Nur lesen, was dich bestätigt",
          text: "Beim Themenstudium ist es verlockend, unpassende Stellen zu überspringen. Gerade die sind interessant.",
        },
        {
          title: "Nie jemand anderen fragen",
          text: "Dass du als Erster in zweitausend Jahren etwas entdeckst, ist unwahrscheinlich. Ein Kommentar oder eine Gruppe ist kein Zeichen von Schwäche.",
        },
      ],
    },
    {
      id: "alleen-of-samen",
      heading: "Allein oder in der Gruppe?",
      body: [
        "Das persönliche Studium und das Studium in der Gruppe korrigieren sich gegenseitig. Allein kommst du tiefer und arbeitest in deinem Tempo. In der Gruppe merkst du, was du übersehen hast, und musst laut sagen, was du denkst - oft zeigt sich erst dann, ob du es wirklich verstanden hast.",
        "Ein Hauskreis oder Bibelkreis läuft meist am besten, wenn alle denselben Abschnitt zu Hause vorbereiten und das Treffen sich um die Fragen dreht, die dabei entstanden sind. Wenn einer erklärt und alle anderen zuhören, ist es eine Predigt im Stuhlkreis.",
      ],
    },
  ],
  faqs: [
    {
      q: "Was ist der Unterschied zwischen Bibellesen und Bibelstudium?",
      a: "Beim Bibellesen gehst du durch den Text, um den Überblick zu bekommen; beim Bibelstudium bleibst du bei einem Abschnitt, um zu verstehen, was da steht, was es bedeutete und was es heute bedeutet. Beides ergänzt sich: durchlesen für die große Linie und daneben pro Woche ein Abschnitt, in dem du wirklich gräbst.",
    },
    {
      q: "Brauche ich theologisches Wissen für das Bibelstudium?",
      a: "Nein. Eine gute Übersetzung, etwas zum Schreiben und eine feste Methode reichen für den Anfang. Kommentare und Urtext machen bestimmte Fragen beantwortbar, sind aber keine Bedingung.",
    },
    {
      q: "Welche Bibelübersetzung ist die beste für das Bibelstudium?",
      a: "Fürs Studium ist es nützlicher, zwei Übersetzungen nebeneinander zu legen, als die eine beste zu suchen. Eine wörtliche Übersetzung wie die Elberfelder oder die Schlachter lässt den Satzbau des Originals durchscheinen; die Lutherbibel hat eine einprägsame Sprache; eine freiere Übersetzung hilft, dem Gedankengang zu folgen. Wo sie sich unterscheiden, steckt meist die spannende Frage.",
    },
    {
      q: "Wie viel Zeit braucht Bibelstudium?",
      a: "Ein brauchbares Studium eines Kapitels dauert etwa dreißig bis sechzig Minuten. Zwanzig Minuten, dreimal pro Woche, bringen aufs Jahr gesehen mehr als eine lange Sitzung, die du nach drei Wochen nicht mehr schaffst.",
    },
    {
      q: "Wo fange ich an, wenn ich die Bibel noch nie studiert habe?",
      a: "Mit einem Evangelium, zum Beispiel Markus: das kürzeste, und es liest sich schnell. Fang nicht mit 3. Mose oder der Offenbarung an. Der Leitfaden für Einsteiger enthält dazu einen Leseplan für dreißig Tage, mit einem Kapitel und einer Frage pro Tag.",
    },
  ],
  related: [
    {
      href: "/",
      label: "BibleLeap: online und als App",
      description: "Bibellesen, Urtext, Querverweise und geführte Studien an einem Ort.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Methoden des Bibelstudiums",
      description: "Sechs Methoden, jede mit einem konkreten Beispiel.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bibelstudium für Einsteiger",
      description: "Wo du anfängst, und ein Leseplan für dreißig Tage mit einer Frage pro Tag.",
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
    {
      href: "/bijbelstudie/ai-assistent",
      label: "KI-Assistent zur Bibel",
      description: "Welche Fragen du stellen kannst und worauf du achten solltest.",
    },
    {
      href: "/bijbelboeken",
      label: "Die 66 Bücher der Bibel",
      description: "Verfasser, Zeit, Thema und roter Faden zu jedem Buch.",
    },
    {
      href: "/studies",
      label: "Geführte Studien",
      description: "Ausgearbeitete Studien zu Personen, Themen und Büchern der Bibel.",
    },
    {
      href: "/studies/paulus",
      label: "Studie: Paulus",
      description: "Ein Personenstudium in sechs Lektionen, von Damaskus bis zu seinem letzten Brief.",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Studie: Glaube im Sturm",
      description: "Vier Abschnitte über das Vertrauen nebeneinander - ein ausgearbeitetes Themenstudium.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Bibel mit Erklärung",
      description: "Kommentar, Zusammenhang und Urtext - und wie du sie nutzt.",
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
