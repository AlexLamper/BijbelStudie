import type { LessonContent } from '../../data/study-lessons/types';

/**
 * "De opstanding van Jezus" - 3 lessen. Johannes 20 en Handelingen 2.
 *
 * Reference implementation for authored lesson content: every optional field is
 * filled in here so the shape is visible at a glance. Other studies may fill in
 * as much or as little as they like; lib/studyFlow.ts falls back for the rest.
 */
export const opstandingLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: "La tumba está abierta, y nadie lo entiende",
      body: [
        "Juan no cuenta la resurrección como un desfile de victoria. Empieza en la oscuridad, con una mujer que llora y una piedra que ya no está. La primera reacción ante la tumba vacía no es fe, sino confusión.",
        "Esto es notable. Quien quiere inventar una historia convincente no elige a mujeres como primeras testigos: en aquel tiempo su testimonio casi no contaba ante un tribunal. Precisamente esa elección hace el relato más creíble, no menos.",
      ],
      watchFor: [
        "Cuántas veces aparece el verbo “ver”, y qué es exactamente lo que se ve cada vez",
        "La diferencia entre lo que hace Pedro y lo que hace “el otro discípulo”",
        "Por qué María se vuelve - dos veces",
      ],
    },
    word: {
      readingCue: "Lee el texto con atención y tómate tu tiempo. Fíjate en lo que ven los testigos y en cómo reaccionan.",
    },
    depth: {
      body: [
        "Los lienzos que quedan allí no son un detalle. Quien roba un cuerpo se lo lleva con todo y lienzos; no lo desenvuelve primero. El sudario enrollado aparte indica orden, no prisa.",
      ],
      terms: [
        { term: "el primer día de la semana", meaning: "El domingo. Para los lectores judíos la semana empezaba ese día: un nuevo comienzo, no el final de una semana vieja." },
        { term: "Rabboni", meaning: "Arameo para “mi Maestro”. Una forma de dirigirse más íntima y personal que el habitual “rabí”." },
      ],
    },
    reflection: {
      question: "¿En qué notas que Jesús te conoce?",
      practices: [
        "Escribe en qué reconoces a Jesús cuando no lo ves: qué palabras, qué momentos.",
        "Vuelve a leer este pasaje en voz alta esta semana, fijándote solo en lo que se ve.",
        "Cuéntale a alguien por qué las primeras testigos fueron mujeres, y qué dice eso del relato.",
      ],
      memoryVerse: "Juan 20:16",
      prompts: [
        "¿Qué te llama la atención en esta historia?",
        "¿En qué reconoce María a Jesús?",
        "¿Qué quieres hacer esta semana con esta historia?",
      ],
      placeholder: "Escribe lo que te llamó la atención...",
      noteTags: ["resurrección", "Juan 20"],
    },
  },

  2: {
    intro: {
      headline: "La duda recibe un nombre",
      body: [
        "A Tomás se lo suele presentar como el incrédulo. Pero solo pide exactamente lo que los otros discípulos ya habían recibido: ver a Jesús, con las heridas. Su exigencia no es mayor que la experiencia de ellos.",
        "Y la respuesta que recibe no es un reproche, sino una invitación. Jesús vuelve, especialmente por él, y le ofrece literalmente lo que pidió.",
      ],
      watchFor: [
        "Que Jesús dice dos veces lo mismo: “Paz á vosotros”",
        "Lo que Jesús hace con las heridas - no las esconde",
        "La confesión de Tomás, y hasta dónde llega",
      ],
    },
    word: {
      readingCue: "Fíjate en la diferencia entre lo que Tomás exige y lo que al final dice.",
    },
    depth: {
      body: [
        "La confesión “¡Señor mío, y Dios mío!” es la más fuerte de todo el evangelio de Juan. Juan abre su libro con “el Verbo era Dios” y aquí cierra el círculo: un discípulo ahora lo dice en voz alta, al propio Jesús.",
      ],
      terms: [
        { term: "Dídimo", meaning: "Griego para “gemelo”, el sobrenombre de Tomás." },
      ],
    },
    reflection: {
      question: "¿Qué te hace difícil creer sin ver?",
      practices: [
        "Escribe la pregunta que le harías a Jesús si pudieras verlo una vez.",
        "Busca esta semana a alguien que tenga dudas, y escucha sin querer resolverlo enseguida.",
        "Lee el versículo 29 una vez cada día, y pregúntate qué significa allí bienaventurado.",
      ],
      memoryVerse: "Juan 20:29",
      prompts: [
        "¿En qué te pareces a Tomás?",
        "¿Qué dice Tomás cuando ve a Jesús?",
        "¿Qué te ayuda a seguir creyendo?",
      ],
      noteTags: ["resurrección", "duda", "Juan 20"],
    },
  },

  3: {
    intro: {
      headline: "De la tumba vacía al mensaje público",
      body: [
        "Siete semanas después de la Pascua, Pedro - el mismo que negó a Jesús - predica en Jerusalén, a un tiro de piedra de la tumba. No construye su argumento sobre su propia experiencia, sino sobre las Escrituras.",
        "Lo que en Juan 20 todavía era confusión, aquí es un argumento que puedes volver a contar. Ese es el puente entre la fe personal y la iglesia.",
      ],
      watchFor: [
        "Cuántas veces Pedro cita el Antiguo Testamento",
        "Que menciona a David como alguien que murió y fue sepultado",
        "Hacia dónde avanza la predicación",
      ],
    },
    word: {
      readingCue: "Sigue el razonamiento. Pedro construye algo paso a paso.",
    },
    depth: {
      body: [
        "Pedro cita el Salmo 16. Su argumento es sencillo: David escribió que Dios no dejaría su alma en el lugar de los muertos, pero la tumba de David todavía se podía señalar en Jerusalén. Así que el salmo tenía que hablar de otro.",
      ],
      terms: [
        { term: "el lugar de los muertos", meaning: "La Reina-Valera 1909 dice “el infierno”; aquí es el griego Hades, la morada de los muertos, no el lugar de castigo." },
      ],
      showMedia: true,
    },
    reflection: {
      question: "¿Qué significa para ti que Jesús realmente resucitó?",
      practices: [
        "Esta semana, explícale a alguien la resurrección en tres frases, con las Escrituras, como hace Pedro.",
        "Lee el Salmo 16 completo y subraya lo que Pedro cita de él.",
        "Escribe qué parte de su argumento te convence más, y por qué precisamente esa.",
      ],
      memoryVerse: "Hechos 2:32",
      prompts: [
        "¿Qué palabras de David cita Pedro?",
        "¿Cómo contarías con tus propias palabras que Jesús vive?",
      ],
      noteTags: ["resurrección", "Hechos 2", "Pentecostés"],
    },
  },
};
