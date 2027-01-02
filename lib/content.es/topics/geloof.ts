import type { Topic } from "./types";

/** /bijbel-over/geloof - "qué dice la biblia sobre la fe", "qué es la fe según la biblia". */
export const TOPIC_GELOOF: Topic = {
  slug: "geloof",
  subject: "la fe",
  label: "Fe",
  group: "god-en-geloof",
  description:
    "¿Qué dice la Biblia sobre la fe? Qué es la fe según Hebreos 11, cómo creyeron Abraham y Habacuc, y cómo se relacionan la fe y las buenas obras.",
  summary: "Qué es la fe, cómo se recibe y cómo se relacionan la fe y las obras.",
  answer:
    "En la Biblia, tener fe es confiar en Dios: creerle lo que dice y edificar tu vida sobre él. No es un salto al vacío, sino confianza en un Dios que ha demostrado que se puede contar con él, sobre todo en Jesucristo. Según el Nuevo Testamento, quedas en paz con Dios por esa fe, no por las buenas obras, y una fe viva se nota en la forma de vivir.",
  keywords: [
    "qué dice la biblia sobre la fe",
    "qué es la fe según la biblia",
    "hebreos 11 1",
    "la fe y las obras",
    "versículos sobre la fe",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "wat-is-geloof",
      heading: "¿Qué entiende la Biblia por fe?",
      body: [
        "La palabra hebrea para creer está emparentada con “amén”: firmeza, fiabilidad. Creer es apoyarse en algo sólido. La palabra griega pistis del Nuevo Testamento significa “fe”, y también “confianza” y “fidelidad”.",
        "Por eso la fe siempre tiene un contenido (lo que crees sobre Dios) y una relación (en quién confías). Lo uno sin lo otro se queda corto. Puedes saber lo correcto sobre Dios sin confiar en él, pues “también los demonios creen”, escribe Santiago (2:19), y puedes “confiar” sin saber en quién.",
      ],
    },
    {
      id: "geloof-oude-testament",
      heading: "La fe en el Antiguo Testamento",
      body: [
        "Si crees que la fe empieza en el Nuevo Testamento, piénsalo otra vez. Pablo construye su enseñanza sobre la fe a partir de dos textos del Antiguo Testamento.",
      ],
      passages: [
        {
          book: "genesis",
          chapter: 15,
          verses: "1-6",
          quote: "Y creyó á Jehová, y contóselo por justicia.",
          text: "Abram recibe una promesa humanamente imposible: tantos descendientes como estrellas hay. Lo único que tiene es la palabra de Dios, y se fía de ella. Pablo cita este versículo como el gran ejemplo (Romanos 4:3).",
        },
        {
          book: "habakuk",
          chapter: 2,
          verses: "1-4",
          quote: "mas el justo en su fe vivirá.",
          text: "Habacuc ve la injusticia y una invasión que se acerca. No recibe una explicación, solo esta promesa. Aquí la fe es aferrarse a Dios cuando todavía no entiendes lo que está haciendo. El Nuevo Testamento cita este versículo tres veces.",
        },
        {
          book: "daniel",
          chapter: 3,
          verses: "16-18",
          text: "Sadrac, Mesac y Abed-nego confían en que Dios puede librarlos del horno de fuego, “y si no” (versículo 18), le seguirán siendo fieles. La fe no es estar seguro de que todo saldrá bien, sino estar seguro de a quién perteneces.",
        },
      ],
    },
    {
      id: "geloof-nieuwe-testament",
      heading: "La fe en el Nuevo Testamento",
      body: [
        "En el Nuevo Testamento, la fe se centra en Jesús. Los Evangelios muestran lo distinta que puede verse: el centurión romano que sabe que basta una palabra (Mateo 8:5-13), y el padre que clama: “Creo, ayuda mi incredulidad” (Marcos 9:24). Los dos reciben ayuda.",
      ],
      passages: [
        {
          book: "hebreeen",
          chapter: 11,
          verses: "1-6",
          quote: "ES pues la fe la sustancia de las cosas que se esperan, la demostración de las cosas que no se ven.",
          text: "Esto no describe una fe ciega, sino una confianza que te da un suelo firme sobre lo que Dios ha prometido. El resto del capítulo muestra cómo se ve: personas que se pusieron en marcha por la palabra de Dios.",
        },
        {
          book: "romeinen",
          chapter: 3,
          verses: "21-28",
          quote: "Así que, concluímos ser el hombre justificado por fe sin las obras de la ley.",
          text: "Este es el corazón de la Reforma. Nadie puede ponerse en paz con Dios a base de méritos. Dios declara justas a las personas por lo que hizo Cristo, y la fe es la mano vacía que lo recibe.",
        },
        {
          book: "jakobus",
          chapter: 2,
          verses: "14-26",
          quote: "la fe, si no tuviere obras, es muerta en sí misma.",
          text: "Santiago no contradice a Pablo. Se dirige a quienes dicen creer pero despiden a un hermano hambriento sin darle comida. Pablo dice que no te salvas por las obras. Santiago dice que la fe auténtica nunca se queda sin ellas.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Tener fe es creer algo sin pruebas",
      text: "La fe bíblica no es un salto al vacío. Lucas escribió su Evangelio tras investigar con cuidado (Lucas 1:1-4), y Pablo menciona cientos de testigos de la resurrección de Jesús (1 Corintios 15:3-8). La fe llega más lejos de lo que puedes demostrar, pero no va contra la razón.",
    },
    {
      title: "Una fe fuerte significa menos problemas",
      text: "Junto a las victorias, Hebreos 11 menciona a creyentes que fueron torturados y anduvieron en la pobreza (versículos 35-38). La fe no es un seguro contra las dificultades.",
    },
    {
      title: "Primero necesitas tener suficiente fe",
      text: "Jesús dice que una fe como un grano de mostaza ya es suficiente (Lucas 17:6). Lo que importa no es lo grande que sea tu fe, sino lo grande que es el Dios en quien se apoya.",
    },
  ],
  practiceHeading: "¿Cómo crece la fe?",
  practice: [
    {
      title: "Lee a los testigos",
      text: "Empieza por un Evangelio, como Marcos o Juan. Juan escribió su libro con un propósito: “para que creáis” (Juan 20:31).",
    },
    {
      title: "Díselo a Dios con sinceridad",
      text: "La oración del padre de Marcos 9 también puede ser la tuya: creo, ayuda mi incredulidad.",
    },
    {
      title: "Haz lo que ya sabes",
      text: "La fe crece al ponerla en práctica. Elige una cosa que sabes que Dios te pide y hazla esta semana.",
    },
    {
      title: "Busca compañía",
      text: "En la Biblia, la fe rara vez se vive a solas. Una iglesia, un grupo de estudio bíblico o un amigo con quien leer te ayudarán a seguir (Hebreos 10:24-25).",
    },
  ],
  faqs: [
    {
      q: "¿Se salva uno por la fe o por las obras?",
      a: "Según el Nuevo Testamento: “por gracia sois salvos por la fe” (Efesios 2:8-9). Las buenas obras no son una condición, sino un resultado: cuando Dios te ha aceptado, empiezas a vivir de otra manera (Efesios 2:10). Pablo y Santiago destacan cada uno un lado de lo mismo.",
    },
    {
      q: "¿Se puede creer y aun así tener dudas?",
      a: "Sí. La Biblia está llena de creyentes que dudaron, desde los salmistas hasta Tomás y Juan el Bautista. La duda no es lo contrario de la fe; rechazar a Dios a propósito sí lo es.",
    },
    {
      q: "¿Cómo se recibe la fe?",
      a: "“La fe es por el oir; y el oir por la palabra de Dios” (Romanos 10:17). La fe nace y crece al escuchar la palabra de Dios. Es un regalo de Dios (Efesios 2:8), así que puedes pedírsela.",
    },
  ],
  relatedTopics: ["twijfel", "genade", "hoop"],
  related: [
    {
      href: "/studies/abraham",
      label: "Estudio: La fe de Abraham",
      description: "De Ur a la tierra prometida, con Génesis 15 y Hebreos 11.",
    },
    {
      href: "/bijbelboeken/hebreeen",
      label: "Hebreos",
      description: "Con el capítulo 11, la cadena de testigos de la fe desde Abel hasta los profetas.",
    },
    {
      href: "/bijbelboeken/jakobus",
      label: "Santiago",
      description: "Sobre una fe que se nota en lo que haces.",
    },
    {
      href: "/studies/daniel",
      label: "Estudio: Daniel - el libro completo",
      description: "Fieles en el exilio, con el horno de fuego y el foso de los leones.",
    },
  ],
};
