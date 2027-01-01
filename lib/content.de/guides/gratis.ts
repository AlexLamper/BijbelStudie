import type { Guide } from "../../content/guides/types";
import {
  FREE_AI_DAILY_CAP,
  FREE_NOTE_LIMIT,
  ENERGY_NOTE,
} from "../../entitlements";
import { PLANS, euro } from "../../pricing";

/** /bijbelstudie/gratis auf Deutsch - kostenloses Bibelstudium. */
export const GUIDE_FREE: Guide = {
  slug: "gratis",
  path: "/bijbelstudie/gratis",
  metadataKey: "guideFree",
  h1: "Kostenloses Bibelstudium: was ohne Geld geht",
  intro:
    "Ein ehrlicher Überblick, was du ohne zu bezahlen für dein Bibelstudium nutzen kannst: Übersetzungen, Kommentare, Urtext, geführte Studien und gemeinfreie Bibliotheken.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  readingMinutes: 9,
  sections: [
    {
      id: "waarom-gratis-kan",
      heading: "Warum so viel Material kostenlos ist",
      body: [
        "Dass so viel frei verfügbar ist, liegt am Urheberrecht. In Deutschland, Österreich und der Schweiz erlischt es in der Regel siebzig Jahre nach dem Tod des Urhebers. Was älter ist, ist gemeinfrei: Alle dürfen es lesen, kopieren und veröffentlichen.",
        "Fürs Bibelstudium ist das ein Glück, denn viel klassisches Material gehört dazu: die Lutherbibel von 1912, die Elberfelder von 1905, die Auslegungen von Johannes Calvin und Matthew Henry in alten Ausgaben, die Lieder von Paul Gerhardt.",
        "Nicht kostenlos sind moderne Übersetzungen und neuere Kommentare. Sie sind geschützt, und wo sie online stehen, geschieht das mit einer Lizenz.",
      ],
    },
    {
      id: "gratis-vertalingen",
      heading: "Gemeinfreie Bibelübersetzungen",
      body: [
        "Fürs Studium lohnt es sich, mehrere Übersetzungen nebeneinander zu legen. Diese sind frei verfügbar.",
      ],
      list: [
        {
          title: "Lutherbibel 1912",
          text: "Gemeinfrei. Die Sprache Luthers in der Fassung von 1912: kraftvoll, einprägsam und vielen aus Liedern und Gottesdienst vertraut. An alte Wendungen gewöhnt man sich.",
        },
        {
          title: "Elberfelder 1905",
          text: "Gemeinfrei. Sehr wörtlich und deshalb hilfreich, wenn du auf Satzbau und Wortwahl achten willst.",
        },
        {
          title: "Menge-Bibel (Fassung von 1939)",
          text: "Gemeinfrei. Hermann Menges Übersetzung liest sich flüssiger und eignet sich gut, um dem Gedankengang zu folgen. Neuere Bearbeitungen sind gesondert geschützt.",
        },
        {
          title: "Englische Übersetzungen",
          text: "King James Version, American Standard Version, World English Bible, Geneva Bible und Coverdale Bible sind frei. Wenn du Englisch liest, hast du viel mehr zum Vergleichen.",
        },
      ],
      callout:
        "In BibleLeap liest du die Lutherbibel 1912, die King James Version und die World English Bible kostenlos und wechselst jederzeit.",
    },
    {
      id: "gratis-commentaren",
      heading: "Freie Auslegungen zur Bibel",
      body: [
        "Ein Kommentar sagt dir, was du selbst nicht wissen konntest: geschichtlichen Hintergrund, Parallelen und wie andere den Abschnitt durch die Jahrhunderte verstanden haben. Diese Werke sind so alt, dass die Originale gemeinfrei sind; du findest sie in Archiven und Bibliotheken. In BibleLeap sind noch keine Kommentare enthalten.",
      ],
      list: [
        {
          title: "Luthers Vorreden zu den biblischen Büchern",
          text: "Kurze Einführungen, in denen Luther sagt, worum es ihm in einem Buch geht. Ein guter Einstieg, auch wenn man ihm nicht in allem folgt.",
        },
        {
          title: "Johannes Calvin (1509-1564)",
          text: "Genau am Text und zugleich mit dem Leser im Blick. Es gibt ältere deutsche Ausgaben; nicht jedes Buch der Bibel hat er ausgelegt.",
        },
        {
          title: "Matthew Henry (1662-1714)",
          text: "Der bekannteste Kommentar zur ganzen Bibel: verständlich, erzählend und stark auf die Anwendung ausgerichtet. Achte darauf, ob die deutsche Ausgabe, die du nutzt, frei ist.",
        },
        {
          title: "Johann Albrecht Bengel (1687-1752)",
          text: "Sein „Gnomon“ zum Neuen Testament ist knapp, genau und ein Klassiker des württembergischen Pietismus.",
        },
      ],
    },
    {
      id: "grondtekst",
      heading: "Der Urtext, kostenlos",
      body: [
        "Den hebräischen und griechischen Text mit Wortanalyse frei zu bekommen, ist eine der größten Veränderungen im Bibelstudium der letzten zwanzig Jahre. Projekte wie STEPBible stellen kommentierte Texte unter offener Lizenz bereit.",
        "Praktisch heißt das: Du kannst zu jedem Vers sehen, welches hebräische oder griechische Wort dahintersteht, was seine Grundform ist und wo es sonst vorkommt. Früher brauchte man dafür ein Studium und ein Regal voller Nachschlagewerke.",
      ],
    },
    {
      id: "gratis-op-bijbelstudie",
      heading: "Was in BibleLeap kostenlos ist",
      body: [
        "Damit klar ist, wo die Grenze liegt: Hier steht, was das kostenlose Konto bietet und was nicht.",
        "Es gibt keine Probezeit: Das kostenlose Konto hat kein Zeitlimit, und Pro schließt du ab, wenn du möchtest.",
      ],
      list: [
        {
          title: "Kostenlos: die Bibel lesen",
          text: "Die Lutherbibel 1912, die King James Version und die World English Bible, mit Wechsel zu jeder Zeit.",
        },
        {
          title: "Kostenlos: Notizen und Markierungen",
          text: `Unbegrenzt Markierungen und ${FREE_NOTE_LIMIT} Notizen pro Konto. Deine Antworten aus den Studien zählen nicht mit. Durchsuchbar und auf jedem Gerät verfügbar.`,
        },
        {
          title: "Kostenlos: geführte Studien",
          text: `Studien zu Personen, Abschnitten und Themen und eine Studie zu jedem Buch der Bibel. ${ENERGY_NOTE}`,
        },
        {
          title: `Kostenlos: ${FREE_AI_DAILY_CAP} KI-Fragen pro Tag`,
          text: `Der KI-Assistent beantwortet jeden Tag ${FREE_AI_DAILY_CAP} Fragen ohne Abo.`,
        },
        {
          title: "Kostenlos: Einleitungen und Querverweise",
          text: "Eine Einleitung zu allen Büchern der Bibel und zu jedem Vers die stärksten Querverweise.",
        },
        {
          title: "Pro: Urtext, alle Querverweise und mehr KI",
          text: `${euro(PLANS.weekly.amountCents)} pro Woche oder ${euro(PLANS.annual.amountCents)} pro Jahr. Nur nötig, wenn du diese Teile nutzen willst - alles andere oben bleibt kostenlos.`,
        },
      ],
    },
    {
      id: "externe-bronnen",
      heading: "Kostenlose Quellen anderswo",
      body: [
        "Ein ehrlicher Überblick nennt auch, was es woanders gibt. Diese Angebote sind kostenlos und einen Besuch wert.",
      ],
      list: [
        {
          title: "Deutsches Textarchiv",
          text: "Deutschsprachige Texte aus mehreren Jahrhunderten, darunter auch religiöse Literatur, im Volltext durchsuchbar.",
        },
        {
          title: "Münchener DigitalisierungsZentrum",
          text: "Die digitalisierten Bestände der Bayerischen Staatsbibliothek, mit vielen alten Bibeln und theologischen Werken. Nützlich für die Kirchengeschichte.",
        },
        {
          title: "Projekt Gutenberg und Archive.org",
          text: "Große Archive mit vielen gemeinfreien theologischen Werken, auf Deutsch und Englisch.",
        },
        {
          title: "STEPBible",
          text: "Offene Bibeldaten mit Urtext, Wortanalyse und Konkordanz unter einer Creative-Commons-Lizenz.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Ist Bibelstudium online wirklich kostenlos?",
      a: `Zum großen Teil, ja. Die Bibel in mehreren Übersetzungen lesen, Notizen machen und geführte Studien durchlaufen geht ohne zu bezahlen. In BibleLeap kannst du außerdem jeden Tag ${FREE_AI_DAILY_CAP} Mal den KI-Assistenten fragen und ${FREE_NOTE_LIMIT} Notizen schreiben. Das größere KI-Limit, unbegrenzte Notizen, alle Querverweise und der vollständige Urtext gehören zum bezahlten Pro-Abo.`,
    },
    {
      q: "Welche Bibelübersetzungen sind frei nutzbar?",
      a: "Auf Deutsch zum Beispiel die Lutherbibel 1912, die Elberfelder 1905 und die Menge-Bibel in der Fassung von 1939. Auf Englisch unter anderem die King James Version, die American Standard Version, die World English Bible, die Geneva Bible und die Coverdale Bible. Moderne Übersetzungen sind noch geschützt und nur mit Lizenz verfügbar.",
    },
    {
      q: "Sind kostenlose Bibelkommentare zuverlässig?",
      a: "Kostenlos sind sie, weil das Urheberrecht abgelaufen ist oder der Verfasser sie freigibt, nicht weil sie schlechter wären. Calvin, Matthew Henry und Bengel werden bis heute gelesen. Es sind aber Werke ihrer Zeit: Spätere Funde der Archäologie und der Textforschung kennen sie nicht. Lies sie wie einen gut informierten Gesprächspartner, nicht als letztes Wort.",
    },
    {
      q: "Brauche ich ein Konto, um kostenlos anzufangen?",
      a: "Ja. Lesen, Studien, Notizen und Fortschritt funktionieren mit einem kostenlosen Konto, weil dein Fortschritt mit deinem Konto verknüpft wird. Die Anmeldung dauert weniger als eine Minute.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Bibelstudium: der Leitfaden",
      description: "Die Hauptseite mit Methoden, Hilfsmitteln und Stolperfallen.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bibelstudium für Einsteiger",
      description: "Ein Plan für dreißig Tage.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Bibelstudium online",
      description: "Was digital besser geht als auf Papier - und was nicht.",
    },
    {
      href: "/abonnement",
      label: "Was kostet Pro?",
      description: "Was im bezahlten Abo steckt und was kostenlos bleibt.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Methoden des Bibelstudiums",
      description: "Sechs Methoden, jede mit einem konkreten Beispiel.",
    },
    {
      href: "/bijbelboeken",
      label: "Die 66 Bücher der Bibel",
      description: "Kostenlose Einleitung zu jedem Buch: Verfasser, Zeit, Thema und roter Faden.",
    },
    {
      href: "/studies",
      label: "Geführte Studien",
      description: "Kostenlos, Lektion für Lektion.",
    },
  ],
};
