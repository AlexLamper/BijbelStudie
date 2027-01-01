import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, PRO_AI_DAILY_CAP } from "../../entitlements";

/** /bijbelstudie/ai-assistent auf Deutsch - Fragen an eine KI zur Bibel. */
export const GUIDE_ASSISTANT: Guide = {
  slug: "ai-assistent",
  path: "/bijbelstudie/ai-assistent",
  metadataKey: "guideAssistant",
  h1: "Bibel-KI: Fragen zur Bibel stellen",
  intro:
    "Ein KI-Assistent beantwortet deine Fragen zu einem Bibelabschnitt, während du liest. Hier erfährst du, was er gut kann, welche Fragen sich lohnen und wie du eine Antwort prüfst.",
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  readingMinutes: 5,
  sections: [
    {
      id: "wat-is-het",
      heading: "Was ist ein KI-Assistent zur Bibel?",
      body: [
        "Ein Chatprogramm, das Fragen zur Bibel in normaler Sprache beantwortet. Du tippst eine Frage, zum Beispiel „Wer waren die Pharisäer?“, und bekommst in wenigen Sekunden eine Erklärung mit Hinweisen auf Bibelverse.",
        "Der Assistent von BibleLeap weiß, welches Kapitel du geöffnet hast. Du musst also nicht erst erklären, wo du bist: Frag „Was meint er mit diesem Vers?“, und die Antwort bezieht sich auf den Text vor dir. Er belegt Antworten mit Bibelversen und beantwortet nur Fragen zur Bibel, zur biblischen Geschichte, zur Theologie und zum Glaubensleben.",
      ],
    },
    {
      id: "welke-vragen",
      heading: "Welche Fragen kannst du stellen?",
      body: [
        "Am stärksten ist ein Assistent beim Hintergrund: bei dem, was die ersten Leser wussten und du nicht. Diese Arten von Fragen bringen am meisten.",
      ],
      list: [
        {
          title: "Wörter und Begriffe",
          text: "„Was ist ein Zöllner?“ oder „Was bedeutet Versöhnung in Römer 5?“ Du musst dein Lesen nicht unterbrechen, um es nachzuschlagen.",
        },
        {
          title: "Personen und Orte",
          text: "„Wer war Nikodemus?“ oder „Wo lag Ephesus, und warum war die Stadt wichtig?“",
        },
        {
          title: "Zusammenhang im Text",
          text: "„Was ist kurz vor diesem Kapitel passiert?“ oder „Wo kommt dieses Thema früher in der Bibel vor?“",
        },
        {
          title: "Verschiedene Auslegungen",
          text: "„Wie legen Christen diesen Vers unterschiedlich aus?“ So fragst du nach den Möglichkeiten statt nach einer einzigen Antwort, die sicherer klingt, als sie ist.",
        },
      ],
      callout:
        "Je genauer deine Frage, desto brauchbarer die Antwort. Nenne den Vers und sag, was du wissen willst: die Bedeutung eines Wortes, den Hintergrund oder den Zusammenhang.",
    },
    {
      id: "controleren",
      heading: "So prüfst du eine Antwort",
      body: [
        "Eine KI klingt bei einer falschen Antwort so sicher wie bei einer richtigen. Sie kann eine Stelle falsch angeben oder eine umstrittene Auslegung als gesichert darstellen. Drei Schritte fangen die meisten Fehler ab.",
      ],
      steps: [
        {
          title: "Schlag die genannten Verse nach",
          text: "Steht dort wirklich, was der Assistent sagt, und geht es auch im Kapitel darum?",
        },
        {
          title: "Leg einen Kommentar daneben",
          text: "Kommt ein Ausleger beim selben Abschnitt zum selben Ergebnis? Wenn nicht, lohnt sich dort ein genauerer Blick.",
        },
        {
          title: "Besprich Wichtiges mit Menschen",
          text: "Fragen zu deinem Glauben, eine schwere Entscheidung oder Trauer gehören in ein Gespräch mit jemandem, den du kennst, etwa mit deiner Pastorin, deinem Pfarrer, den Ältesten oder Freunden.",
        },
      ],
    },
    {
      id: "beginnen",
      heading: "Was kostet es, und wie fängst du an?",
      body: [
        `Mit einem kostenlosen Konto stellst du ${FREE_AI_DAILY_CAP} Fragen pro Tag. Mit Pro sind es ${PRO_AI_DAILY_CAP} pro Tag. Den Assistenten findest du neben dem Bibeltext in der Leseansicht.`,
        "Beginne mit einem Kapitel, das du schon kennst, zum Beispiel Lukas 15. Lies es erst selbst, schreib eine Frage auf, die danach offen ist, und stell sie. So merkst du sofort, was der Assistent hinzufügt und wo du selbst schon weiter warst.",
      ],
    },
  ],
  faqs: [
    {
      q: "Gibt es eine kostenlose Bibel-KI auf Deutsch?",
      a: `Ja. In BibleLeap stellst du mit einem kostenlosen Konto ${FREE_AI_DAILY_CAP} Fragen pro Tag auf Deutsch.`,
    },
    {
      q: "Kann man den Antworten einer Bibel-KI vertrauen?",
      a: "Nutze sie als Hilfe zum Studium, nicht als Autorität. Eine KI kann sich irren, ohne dass du es am Ton merkst. Prüfe die genannten Verse in der Bibel selbst und leg bei wichtigen Fragen einen Kommentar daneben.",
    },
    {
      q: "Was ist der Unterschied zu einem Bibelkommentar?",
      a: "Einen Kommentar hat ein Ausleger mit Namen und Hintergrund geschrieben, und er geht den Text der Reihe nach durch. Ein Assistent beantwortet genau deine Frage, aber du weißt weniger gut, woher die Antwort kommt. Beide ergänzen sich: der Assistent für die schnelle Frage, der Kommentar für die Auslegung.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie/online",
      label: "Bibelstudium online",
      description: "Was digital besser geht als auf Papier - und was nicht.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Bibel mit Erklärung",
      description: "Welche Arten von Auslegung es gibt und wie du sie gut nutzt.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Bibelstudium mit Fragen und Antworten",
      description: "Welche Fragen du an einen Text stellst, an drei Abschnitten gezeigt.",
    },
    {
      href: "/abonnement",
      label: "Kostenlos und Pro im Vergleich",
      description: "Was kostenlos ist und was Pro kostet.",
    },
  ],
};
