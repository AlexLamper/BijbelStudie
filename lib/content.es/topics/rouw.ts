import type { Topic } from "./types";

/** /bijbel-over/rouw - "qué dice la biblia sobre el duelo", "versículos de consuelo por una muerte". */
export const TOPIC_ROUW: Topic = {
  slug: "rouw",
  subject: "el duelo y la pérdida",
  label: "Duelo y pérdida",
  group: "moeilijke-tijden",
  description:
    "¿Qué dice la Biblia sobre el duelo? Por qué lloró Jesús, cómo los Salmos dan lugar al lamento y qué esperanza tienen los cristianos ante la muerte.",
  summary: "Por qué lloró Jesús y cómo vivir el duelo con esperanza.",
  answer:
    "La Biblia da lugar a la tristeza y al duelo: la gente llora, se lamenta y sufre abiertamente, y el propio Jesús lloró ante la tumba de su amigo Lázaro. Los cristianos no se entristecen “como los otros que no tienen esperanza” (1 Tesalonicenses 4:13): con dolor, sí, pero esperando que Dios venza a la muerte y limpie toda lágrima.",
  keywords: [
    "qué dice la biblia sobre el duelo",
    "qué dice la biblia sobre la tristeza",
    "versículos por la pérdida de un ser querido",
    "versículos de consuelo",
    "duelo con esperanza",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "rouw-oude-testament",
      heading: "El duelo en el Antiguo Testamento",
      body: [
        "En el Antiguo Testamento, el duelo no se esconde. Jacob llora a José “muchos días” y no quiere ser consolado (Génesis 37:34-35). Israel llora a Moisés treinta días (Deuteronomio 34:8). Hay endechas, ropa de luto y tiempos fijos de duelo: a la tristeza se le da tiempo y forma.",
      ],
      passages: [
        {
          book: "job",
          chapter: 1,
          ref: "Job 1:20-2:13",
          text: "Job pierde a sus hijos y todo lo que tiene, rasga su manto y dice: “Jehová dió, y Jehová quitó” (1:21). Al principio sus amigos aciertan: se sientan con él en silencio siete días (2:13). Todo se tuerce cuando empiezan a explicar su sufrimiento.",
        },
        {
          book: "psalmen",
          chapter: 34,
          verses: "18",
          quote: "Cercano está Jehová á los quebrantados de corazón; y salvará á los contritos de espíritu.",
          text: "Dios no se mantiene lejos del dolor: cuando estás roto, es cuando él está cerca.",
        },
        {
          book: "psalmen",
          chapter: 88,
          text: "La oración más oscura de la Biblia termina sin un rayo de luz, todavía en tinieblas. Que este salmo esté en la Biblia dice algo: Dios también escucha una oración que aún no tiene final feliz.",
        },
        {
          book: "prediker",
          chapter: 3,
          verses: "1-8",
          quote: "PARA todas las cosas hay sazón",
          text: "“Tiempo de llorar, y tiempo de reir”, dice el versículo 4. El duelo forma parte de la vida debajo del sol y puede tomarse su tiempo.",
        },
      ],
    },
    {
      id: "jezus-en-rouw",
      heading: "Jesús y el duelo en el Nuevo Testamento",
      body: [
        "El Nuevo Testamento añade algo esencial: la muerte no tiene la última palabra. Pero eso no quita la tristeza. Jesús sabe que va a resucitar a Lázaro, y aun así llora.",
      ],
      passages: [
        {
          book: "johannes",
          chapter: 11,
          verses: "17-44",
          quote: "Y lloró Jesús.",
          text: "Este versículo tan corto está en medio del relato en el que Jesús dice: “Yo soy la resurrección y la vida” (versículo 25). Las dos cosas son verdad. Si crees en la resurrección, aun así puedes llorar, como lloró Jesús.",
        },
        {
          book: "mattheus",
          chapter: 5,
          verses: "4",
          quote: "Bienaventurados los que lloran: porque ellos recibirán consolación.",
          text: "Jesús llama “bienaventurados” a los que lloran, no porque la tristeza sea buena, sino porque Dios promete consuelo. El duelo no es señal de que estés lejos de Dios.",
        },
        {
          book: "1-thessalonicenzen",
          chapter: 4,
          verses: "13-18",
          quote: "que no os entristezcáis como los otros que no tienen esperanza.",
          text: "Pablo no prohíbe el duelo; distingue entre llorar con esperanza y sin ella. Su consuelo es concreto: los que murieron en Jesús resucitarán con él, “y así estaremos siempre con el Señor” (versículo 17).",
        },
        {
          book: "openbaring",
          chapter: 21,
          verses: "1-5",
          quote: "la muerte no será más; y no habrá más llanto, ni clamor, ni dolor",
          text: "El final de la Biblia no promete un cielo donde las lágrimas se olvidan, sino un Dios que él mismo las limpia. El duelo es temporal, porque la muerte misma es temporal.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Un cristiano no debería estar tan triste",
      text: "Pablo no escribe que los cristianos no se entristecen, sino que no se entristecen como quienes no tienen esperanza. Jesús lloró, y cuando su amigo Epafrodito estuvo a punto de morir, Pablo agradeció no tener que sufrir “tristeza sobre tristeza” (Filipenses 2:27).",
    },
    {
      title: "Todo pasa por algo, así que acéptalo y ya",
      text: "La Biblia enseña que Dios reina, pero no pide a quien está de duelo que explique su pérdida. Dios dijo a los amigos de Job que sus explicaciones estaban equivocadas (Job 42:7). A veces estar presente en silencio es la mejor respuesta.",
    },
    {
      title: "Al cabo de un año ya deberías haberlo superado",
      text: "Israel tenía tiempos fijos de duelo, pero no una fecha en la que la tristeza tuviera que estar terminada. El duelo cambia de forma, y echar de menos a alguien puede durar toda la vida.",
    },
  ],
  practiceHeading: "¿Cómo vivir con el duelo y la pérdida?",
  practice: [
    {
      title: "Pon palabras a tu tristeza",
      text: "Lee el Salmo 13, 42 u 88, o Lamentaciones 3. Toma prestadas esas palabras cuando no encuentres las tuyas.",
    },
    {
      title: "Acompaña a otra persona",
      text: "“Llorad con los que lloran” (Romanos 12:15). Para ayudar a alguien en duelo: pasa a verlo, di el nombre de la persona que murió y resiste las ganas de explicar.",
    },
    {
      title: "No pierdas de vista el futuro",
      text: "Lee 1 Corintios 15 o Apocalipsis 21 cuando la tristeza se haga demasiado grande. No para razonarla hasta que desaparezca, sino para saber que no es el final.",
    },
    {
      title: "Busca apoyo",
      text: "Un pastor, un grupo de apoyo en el duelo o un médico pueden ayudarte si la tristeza sigue adueñándose de tu día a día.",
    },
  ],
  careNote:
    "¿No encuentras salida a tu duelo, o estás pensando en suicidarte? Habla con tu médico, llama a tu número de emergencias local o busca una línea de ayuda cercana en findahelpline.com. No tienes que cargar con esto a solas.",
  faqs: [
    {
      q: "¿Qué versículo consuela cuando alguien muere?",
      a: "Muchas personas en duelo hallan consuelo en el Salmo 23, Salmo 34:18, Isaías 25:8, Juan 11:25, Juan 14:1-3, 1 Tesalonicenses 4:13-18 y Apocalipsis 21:4. En los funerales se suelen leer el Salmo 23, el Salmo 121 y Juan 14.",
    },
    {
      q: "¿Está bien enojarse con Dios cuando alguien muere?",
      a: "La Biblia muestra a personas que llevaron a Dios su enojo y su desconcierto: Job, los salmistas, Marta (“Señor, si hubieses estado aquí, mi hermano no fuera muerto”, Juan 11:21). Dios puede con tus preguntas. El peligro no está en quejarte ante Dios, sino en darle la espalda.",
    },
    {
      q: "¿Qué dice la Biblia sobre la muerte de un cristiano?",
      a: "El Nuevo Testamento a menudo dice que los creyentes que han muerto “duermen”, una palabra que mira hacia el despertar. Pablo escribe que “ser desatado, y estar con Cristo” es mucho mejor (Filipenses 1:23). La esperanza final es la resurrección del cuerpo cuando Cristo vuelva.",
    },
  ],
  relatedTopics: ["hoop", "eeuwig-leven", "gebed"],
  related: [
    {
      href: "/bijbelboeken/klaagliederen",
      label: "Lamentaciones",
      description: "Cinco poemas de duelo tras la caída de Jerusalén.",
    },
    {
      href: "/bijbelboeken/job",
      label: "Job",
      description: "Sobre el sufrimiento, unos amigos que lo explican mal y un Dios que responde.",
    },
    {
      href: "/studies/opstanding",
      label: "Estudio: La resurrección de Jesús",
      description: "De la tumba vacía a “¡Señor mío, y Dios mío!”.",
    },
    {
      href: "/bijbelboeken/1-thessalonicenzen",
      label: "1 Tesalonicenses",
      description: "Con el consuelo de Pablo sobre los que han muerto en el Señor.",
    },
  ],
};
