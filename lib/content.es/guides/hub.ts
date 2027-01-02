import type { Guide } from "../../content/guides/types";

/** /bijbelstudie in Spanish - the main page on Bible study. */
export const GUIDE_HUB: Guide = {
  slug: "",
  path: "/bijbelstudie",
  metadataKey: "guideHub",
  h1: "Estudio bíblico: la guía completa",
  intro:
    "Qué es el estudio bíblico, en qué se diferencia de la lectura, qué métodos hay y cómo empezar hoy, sin conocimientos previos ni título de teología.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 12,
  sections: [
    {
      id: "wat-is-bijbelstudie",
      heading: "¿Qué es el estudio bíblico?",
      body: [
        "Estudiar la Biblia es mirar de cerca un pasaje para entender qué dice, qué significó para quienes lo oyeron primero y qué significa hoy. Lo que lo distingue de la lectura es el ritmo y las preguntas. Al leer, avanzas por el texto; al estudiar, te detienes, vuelves atrás, comparas y anotas lo que encuentras.",
        "Suena más difícil de lo que es. El estudio bíblico no exige un título de teología ni saber hebreo o griego. Lo que pide sobre todo es tiempo, un método constante y la disposición a dejar que lo que el texto dice de verdad corrija tu primera impresión.",
        "Casi todos los métodos usan los mismos tres pasos: primero observar (¿qué dice?), después interpretar (¿qué significa?) y luego aplicar (¿qué voy a hacer con ello?). El orden importa. Si empiezas por el tercer paso, metes tu propia situación en el texto y acabas oyendo exactamente lo que ya pensabas.",
      ],
      callout:
        "Leer la Biblia te lleva a través de la Biblia. Estudiarla deja que la Biblia te lleve la contraria.",
    },
    {
      id: "verschil-lezen-studeren",
      heading: "Leer o estudiar: ¿qué elegir?",
      body: [
        "Necesitas las dos cosas, y hacen cosas distintas. Leer seguido te da la visión de conjunto: ves cómo corre la historia de Génesis a Apocalipsis y cómo unos libros responden a otros. Estudiar te da profundidad: ves por qué un autor eligió justo esta palabra y qué se venía preparando ya tres capítulos antes.",
        "Una combinación que a la mayoría le funciona es leer seguido para tener el panorama, más un pasaje por semana que de verdad trabajes a fondo. Así no pierdes de vista el conjunto y aun así llegas al fondo de algo.",
      ],
      list: [
        {
          title: "Lee seguido si",
          text: "todavía te falta la visión de conjunto, nunca has leído cierto libro de la Biblia o notas que siempre vuelves a los mismos capítulos conocidos.",
        },
        {
          title: "Estudia si",
          text: "te topas con un pasaje que no entiendes, una pregunta no deja de rondarte o conoces tan bien un texto que ya no lo escuchas.",
        },
      ],
    },
    {
      id: "methoden",
      heading: "Seis métodos de un vistazo",
      body: [
        "No hay una única forma correcta. Hay métodos que han demostrado su valor durante generaciones, y cada uno responde a un tipo distinto de pregunta. Cuál elegir depende de lo que quieras saber.",
      ],
      list: [
        {
          title: "Estudio inductivo",
          text: "Observar, interpretar y aplicar, en ese orden, sobre un pasaje. El método más seguro si no quieres que el texto simplemente confirme tu opinión.",
        },
        {
          title: "Análisis versículo por versículo",
          text: "Recorrer un versículo o un pasaje corto palabra por palabra. Es lento, y justo por eso funciona con textos densos como las cartas de Pablo.",
        },
        {
          title: "Estudio temático",
          text: "Seguir un tema (la oración, el perdón, la justicia) a través de toda la Biblia. La vía más rápida a un panorama amplio, con el mayor riesgo de elegir solo lo que te conviene.",
        },
        {
          title: "Estudio de personajes",
          text: "Seguir la vida de una persona: Abraham, Rut, David, Pedro. Concreto, contado como un relato y fácil de mantener.",
        },
        {
          title: "Estudio de un libro",
          text: "Un libro de la Biblia de principio a fin, atendiendo a su estructura y propósito. El método más completo y el que más tiempo pide.",
        },
        {
          title: "Estudio de palabras",
          text: "Seguir una palabra hebrea o griega por la Escritura. Requiere algunas herramientas, pero muchas veces es lo que más luz da por cada hora.",
        },
      ],
      callout:
        "Cada método está desarrollado con un ejemplo en la página sobre métodos de estudio bíblico.",
    },
    {
      id: "hulpmiddelen",
      heading: "¿Qué herramientas necesitas?",
      body: [
        "En el fondo, el estudio bíblico solo necesita tres cosas: una buena traducción, algo donde escribir y tiempo. Todo lo demás es un extra, no un requisito.",
        "Aun así, cada una de las siguientes herramientas ayuda a responder cierto tipo de pregunta. Muchas están hoy gratis en internet, algo que no ocurría hace no tanto.",
      ],
      list: [
        {
          title: "Varias traducciones",
          text: "Dos traducciones una al lado de la otra muestran enseguida dónde los traductores tuvieron que elegir. Ahí suele estar la pregunta interesante.",
        },
        {
          title: "Un comentario bíblico",
          text: "Alguien que ha estudiado el pasaje durante años te cuenta lo que tú no podías saber: trasfondo histórico, paralelos, tradiciones de interpretación.",
        },
        {
          title: "El texto original",
          text: "La palabra hebrea o griega que hay detrás de la traducción. No hace falta saber el idioma para ver que una misma palabra en español puede corresponder a dos originales distintos.",
        },
        {
          title: "Una concordancia o un buscador",
          text: "Imprescindible para estudios temáticos y de palabras: ¿dónde más aparece esta palabra?",
        },
        {
          title: "Notas",
          text: "Lo que no escribes se pierde en dos semanas. Unas notas por capítulo que puedas buscar convierten tu propio estudio, al cabo de un año, en una herramienta más.",
        },
      ],
    },
    {
      id: "bijbelstudie-app",
      heading: "Estudio bíblico con BibleLeap",
      body: [
        "BibleLeap reúne mucho de esto en un solo lugar: la Reina-Valera 1909, la King James Version y la World English Bible, referencias cruzadas de los versículos, el texto original hebreo y griego palabra por palabra y notas que se quedan con el capítulo. BibleLeap todavía no incluye comentarios bíblicos.",
        "Si prefieres no elegir el pasaje tú mismo, sigue un estudio guiado. Cada lección tiene seis pasos fijos: de la introducción y el contexto bíblico, pasando por la lectura, a profundizar, cuestionario y aplicación. La lectura de la Biblia y los estudios guiados son gratis; el texto original completo y todas las referencias cruzadas forman parte de Pro.",
      ],
    },
    {
      id: "stappenplan",
      heading: "Tu primer estudio bíblico, paso a paso",
      body: [
        "Si quieres empezar hoy y no sabes por dónde: toma Marcos 1. Corto, ágil, y en media hora tendrás algo entre manos.",
      ],
      steps: [
        {
          title: "Lee todo el capítulo de una vez",
          text: "Sin bolígrafo ni comentario. Solo para oír lo que dice y cómo fluye.",
        },
        {
          title: "Vuelve a leerlo y anota lo que llama la atención",
          text: "Repeticiones, contrastes, nombres, lugares, indicaciones de tiempo, palabras que no entiendes. Sin conclusiones todavía.",
        },
        {
          title: "Hazle preguntas a tus notas",
          text: "¿Por qué está esto aquí? ¿Qué viene antes? ¿Para quién se escribió? Anota las preguntas, también las que no sepas responder.",
        },
        {
          title: "Busca respuestas",
          text: "Compara una segunda traducción, lee un comentario sobre los versículos en los que te atascaste y mira dónde más aparece la misma palabra.",
        },
        {
          title: "Resúmelo en una frase",
          text: "¿De qué trata este pasaje? Si no te cabe en una frase, todavía no lo tienes claro.",
        },
        {
          title: "Escribe una aplicación concreta",
          text: "No “tengo que confiar más”, sino algo que puedas comprobar dentro de una semana: ¿pasó o no?",
        },
      ],
    },
    {
      id: "valkuilen",
      heading: "Cinco tropiezos",
      body: [
        "La mayoría de los errores al estudiar la Biblia no tienen nada de raro. Casi todos los cometemos, y con un poco de atención se pueden evitar.",
      ],
      list: [
        {
          title: "Sacar un versículo de contexto",
          text: "Un texto nunca significa algo que no pueda significar en su contexto. Lee siempre al menos el párrafo que lo rodea.",
        },
        {
          title: "Empezar por la aplicación",
          text: "Si primero decides cuál debe ser la lección, seguro que la encuentras. La observación va antes.",
        },
        {
          title: "Leer una descripción como una promesa",
          text: "La Biblia describe muchas cosas que no manda. Que David hiciera algo no significa que esté aprobado.",
        },
        {
          title: "Leer solo lo que confirma tu postura",
          text: "En un estudio temático es tentador saltarse los textos que no encajan. Justo esos son los interesantes.",
        },
        {
          title: "No consultar nunca a nadie",
          text: "Es poco probable que en dos mil años seas el primero en notar algo. Un comentario o un grupo de estudio no son señal de debilidad.",
        },
      ],
    },
    {
      id: "alleen-of-samen",
      heading: "¿A solas o en grupo?",
      body: [
        "El estudio personal y el de grupo se corrigen mutuamente. A solas profundizas más y vas a tu ritmo. En grupo descubres lo que se te había pasado y tienes que poner en palabras lo que piensas, y ahí muchas veces se ve por primera vez si de verdad lo has entendido.",
        "Un grupo suele funcionar mejor cuando todos preparan el mismo pasaje en casa y la reunión gira en torno a las preguntas que surgieron. Una reunión en la que uno explica y los demás escuchan es un sermón con las sillas en círculo.",
      ],
    },
  ],
  faqs: [
    {
      q: "¿Cuál es la diferencia entre leer y estudiar la Biblia?",
      a: "Leer avanza por el texto para tener la visión de conjunto; estudiar se detiene en un pasaje para entender qué dice, qué significó y qué significa hoy. Se complementan: lee seguido para el panorama y, además, toma cada semana un pasaje para trabajarlo a fondo.",
    },
    {
      q: "¿Necesito saber teología para estudiar la Biblia?",
      a: "No. Una buena traducción, algo donde escribir y un método constante bastan para empezar. Herramientas como los comentarios y el texto original ayudan a responder ciertas preguntas, pero no las necesitas para arrancar.",
    },
    {
      q: "¿Qué traducción de la Biblia es mejor para estudiar?",
      a: "Para estudiar es más útil poner dos traducciones una al lado de la otra que elegir una sola como la mejor. Una traducción cercana al original, como la Reina-Valera 1909, deja ver la estructura; una más libre ayuda a seguir el hilo. Donde difieren suele estar la pregunta interesante.",
    },
    {
      q: "¿Cuánto tiempo lleva un estudio bíblico?",
      a: "Un estudio provechoso de un capítulo lleva entre treinta y sesenta minutos. Veinte minutos, tres veces por semana, te llevan más lejos en un año que una sesión larga que no puedes mantener pasadas tres semanas.",
    },
    {
      q: "¿Por dónde empiezo si nunca he estudiado la Biblia?",
      a: "Por un Evangelio, por ejemplo Marcos: el más corto y de lectura rápida. No empieces por Levítico ni por Apocalipsis. La guía de estudio bíblico para principiantes lo desarrolla en un plan de lectura de treinta días, con un capítulo y una pregunta al día.",
    },
  ],
  related: [
    {
      href: "/",
      label: "BibleLeap: en internet y en la aplicación",
      description: "Lectura, texto original, referencias cruzadas y estudios guiados en un solo lugar.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Métodos de estudio bíblico",
      description: "Seis métodos desarrollados, cada uno con un ejemplo concreto.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Estudio bíblico para principiantes",
      description: "Por dónde empezar y un plan de lectura de treinta días con una pregunta al día.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Estudio bíblico en línea",
      description: "Qué funciona mejor en digital que en papel, y qué no.",
    },
    {
      href: "/bijbelstudie/gratis",
      label: "Estudio bíblico gratis",
      description: "Los recursos gratuitos de un vistazo.",
    },
    {
      href: "/bijbelstudie/ai-assistent",
      label: "Asistente bíblico con IA",
      description: "Qué preguntas puedes hacer y con qué tener cuidado.",
    },
    {
      href: "/bijbelboeken",
      label: "Los 66 libros de la Biblia en orden",
      description: "Autor, fecha, tema y estructura de cada libro.",
    },
    {
      href: "/studies",
      label: "Estudios guiados",
      description: "Estudios desarrollados sobre personajes, temas y libros de la Biblia.",
    },
    {
      href: "/studies/paulus",
      label: "Estudio: Pablo",
      description: "Un estudio de personaje en seis lecciones, desde Damasco hasta su última carta.",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Estudio: Fe en la tormenta",
      description: "Cuatro pasajes sobre la confianza puestos uno junto a otro: un estudio temático desarrollado.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Biblia con explicación",
      description: "Comentario, contexto y texto original junto al pasaje, y cómo usarlos.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Preguntas y respuestas de estudio bíblico",
      description: "Observar, interpretar y aplicar, desarrollado con tres pasajes conocidos.",
    },
    {
      href: "/bijbel-over",
      label: "¿Qué dice la Biblia sobre ...?",
      description: "El miedo, el perdón, la oración, el duelo y más: los pasajes clave de cada tema.",
    },
  ],
};
