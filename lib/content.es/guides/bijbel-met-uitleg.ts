import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, FREE_CROSS_REFS, PRO_AI_DAILY_CAP } from "../../entitlements";

/**
 * /bijbelstudie/bijbel-met-uitleg in Spanish.
 *
 * The Spanish build has no Bible commentary yet (lib/i18n/content.ts). When one
 * is added, this page has to say so. Scripture is quoted from the Reina-Valera
 * 1909 only.
 */
export const GUIDE_EXPLAINED: Guide = {
  slug: "bijbel-met-uitleg",
  path: "/bijbelstudie/bijbel-met-uitleg",
  metadataKey: "guideExplained",
  h1: "Biblia con explicación: comentario, contexto y texto original",
  intro:
    "Qué clases de explicación hay para la Biblia, para qué sirve cada una, cómo usar un comentario sin que sustituya tu propia lectura, y qué encuentras en BibleLeap gratis y con Pro.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 9,
  sections: [
    {
      id: "wat-is-een-bijbel-met-uitleg",
      heading: "¿Qué es una Biblia con explicación?",
      body: [
        "Es el texto bíblico acompañado de algo que te ayuda a entenderlo. En papel hay dos clases de libros: la Biblia de estudio, con notas breves al pie de la página, y el comentario bíblico, un libro aparte que trata el texto capítulo por capítulo y a menudo versículo por versículo.",
        "En internet las dos cosas pueden juntarse: el texto a un lado y, al otro, ayuda para el mismo capítulo. Por eso la gente busca una Biblia con explicación en línea: no para leer otra cosa que no sea la Biblia, sino para no quedarse atascada al leerla.",
        "Conviene no olvidar una distinción. Una traducción intenta transmitir lo que hay; una explicación te dice lo que alguien cree que significa. Los traductores también toman decisiones, pero un comentario es obra de alguien que ha estudiado el texto durante mucho tiempo, con sus conocimientos, su época y sus convicciones. Eso no le quita valor, pero sí pide usarlo con cuidado.",
      ],
    },
    {
      id: "soorten-uitleg",
      heading: "Cinco clases de explicación y para qué sirve cada una",
      body: [
        "“Una Biblia con explicación” puede significar cinco cosas distintas. Cada una responde a un tipo de pregunta, y si sabes cuál necesitas, la encontrarás antes.",
      ],
      list: [
        {
          title: "Notas de una Biblia de estudio",
          text: "Notas breves sobre un versículo: qué significa un término, cuánto era un talento, dónde estaba un lugar, qué otro texto se cita. Ideales para salvar un obstáculo sin romper el ritmo de lectura. El límite es el espacio: en dos líneas no caben las distintas interpretaciones, así que normalmente recibes una.",
        },
        {
          title: "Comentarios versículo por versículo",
          text: "Una explicación continua de todo un libro de la Biblia. Aquí está lo que una Biblia de estudio tiene que saltarse: por qué una frase está construida así, cómo se ha leído el pasaje a lo largo de los siglos y qué significa para el lector de hoy. La mejor herramienta para un pasaje que de verdad quieras trabajar.",
        },
        {
          title: "Introducciones a cada libro",
          text: "¿Quién escribió el libro, cuándo, a quién y por qué, y cómo está organizado? Es la clase de explicación más infravalorada. Muchos malentendidos no vienen de un versículo difícil, sino de no saber en qué parte del libro estás.",
        },
        {
          title: "Referencias cruzadas",
          text: "La forma de explicación más antigua: comparar la Escritura con la Escritura. Una referencia cruzada muestra dónde más aparece la misma palabra, imagen o promesa. Muchas veces la Biblia misma explica un pasaje difícil, si sabes dónde mirar.",
        },
        {
          title: "El texto original",
          text: "La palabra hebrea o griega detrás de la traducción, con un número que permite seguir esa misma palabra por toda la Biblia. No hace falta saber el idioma para ver que dos palabras distintas en español traducen el mismo original, o al revés.",
        },
      ],
    },
    {
      id: "soorten-commentaren",
      heading: "No todos los comentarios hacen lo mismo",
      body: [
        "Entre los comentarios hay otra distinción que decide si uno te ayuda o te frustra. A grandes rasgos, están los devocionales, que explican el texto pensando en la fe y la vida, y los exegéticos, que sobre todo preguntan qué dice el texto y por qué: gramática, trasfondo, coherencia.",
        "Matthew Henry es el ejemplo más conocido de la primera clase: cálido, narrativo y siempre orientado a la aplicación. Juan Calvino combina las dos: preciso con el texto, pero siempre pensando en el lector. Jamieson, Fausset y Brown escriben con brevedad y prestan mucha atención a las palabras. Las notas de la Biblia de Ginebra son las más cortas de todas: una o dos líneas al margen.",
        "Ten presentes dos cosas con cualquier comentario. Es hijo de su tiempo: quien escribió hace siglos no conocía los descubrimientos posteriores. Y todo intérprete pertenece a una tradición. Eso no es un problema, con tal de que sepas a cuál.",
      ],
      callout:
        "Para un pasaje importante, lee dos comentarios de clases distintas. Donde coinciden, pisas terreno firme. Donde difieren suele estar la pregunta que hace avanzar tu estudio.",
    },
    {
      id: "eerst-zelf-lezen",
      heading: "Usar explicaciones sin saltarte tu propia lectura",
      body: [
        "El mayor riesgo no es que una explicación esté equivocada, sino que la leas demasiado pronto. Si abres primero el comentario, miras el texto con las gafas del intérprete y solo ves lo que él ya vio. Tus propias preguntas nunca llegan a salir.",
        "Los de Berea, en Hechos 17, reciben elogios porque no aceptaron sin más la enseñanza de Pablo, sino que la recibieron “escudriñando cada día las Escrituras, si estas cosas eran así” (Hechos 17:11, Reina-Valera 1909). Lee toda explicación con esa actitud, también las buenas. Estos seis pasos ayudan.",
      ],
      steps: [
        {
          title: "Lee el pasaje dos veces sin explicación",
          text: "Una para captar el conjunto y otra despacio. Anota lo que te llame la atención, aunque no sepas por qué.",
        },
        {
          title: "Escribe tus preguntas",
          text: "¿Qué palabra es extraña, qué transición no encaja, qué no entiendes? Con tres preguntas basta. Este es el paso que marca la diferencia: ahora vas al comentario con un objetivo.",
        },
        {
          title: "Lee la introducción al libro",
          text: "Una vez por libro, no en cada capítulo. Si sabes a quién escribe Pablo y por qué, ya tienes media explicación.",
        },
        {
          title: "Abre un comentario con un propósito",
          text: "Busca respuestas a tus preguntas. Lee también lo demás, pero con las preguntas al lado: ¿qué responde el comentario y qué pasa por alto?",
        },
        {
          title: "Contrasta la explicación con el texto",
          text: "Ante cada afirmación, pregunta: ¿dónde dice eso? Una explicación que no encuentras en el propio pasaje es una opinión, no una explicación.",
        },
        {
          title: "Escribe una frase",
          text: "¿Qué ves ahora que antes no veías? Eso es lo que te dio la explicación y lo que todavía recordarás la semana que viene.",
        },
      ],
      callout:
        "Regla práctica: primero el texto, después tus preguntas y la explicación al final. Si inviertes el orden, aprendes lo que piensa el intérprete, no lo que dice el texto.",
    },
    {
      id: "voorbeeld-johannes-1",
      heading: "Ejemplo: Juan 1:1 en cinco capas",
      body: [
        "Cómo se complementan las clases de explicación se ve en un solo versículo. La Reina-Valera 1909 traduce así Juan 1:1: “EN el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.”",
      ],
      list: [
        {
          title: "Leer por ti mismo",
          text: "“El Verbo” vuelve tres veces, y la frase sube como una escalera: el Verbo era, era con Dios, era Dios. Tu pregunta: ¿por qué Juan llama a Jesús “el Verbo” y por qué no empieza con el nacimiento, como Mateo y Lucas?",
        },
        {
          title: "Referencias cruzadas",
          text: "Las primeras palabras son las de Génesis 1:1: Juan empieza su Evangelio donde empieza la Biblia. En Génesis 1 Dios crea hablando, y el Salmo 33:6 lo resume: “Por la palabra de Jehová fueron hechos los cielos” (Reina-Valera 1909).",
        },
        {
          title: "Texto original",
          text: "“Verbo” es el griego logos: la palabra corriente para algo dicho o escrito, pero también para la razón. Un lector judío pensaría en la palabra creadora de Dios; un lector griego, en el orden que hay detrás del mundo. Juan elige una palabra que decía algo a los dos.",
        },
        {
          title: "Introducción al libro",
          text: "Al final el propio Juan dice por qué escribió: para que el lector crea que Jesús es el Cristo, el Hijo de Dios, y creyendo tenga vida (Juan 20:31). El versículo 1 es el primer paso: antes de que empiece el relato, Juan dice quién es Jesús.",
        },
        {
          title: "Comentario",
          text: "Un comentario reúne estos hilos y señala lo que podrías pasar por alto: el versículo distingue al Verbo de Dios (“con Dios”) y a la vez dice que el Verbo es Dios. Desde el principio la iglesia ha confesado aquí la divinidad de Cristo, de quien el versículo 14 dice: “Y aquel Verbo fué hecho carne”.",
        },
      ],
      callout:
        "Ninguna de estas cinco capas da por sí sola la imagen completa. Juntas, y en este orden, sí.",
    },
    {
      id: "uitleg-op-bijbelstudie",
      heading: "Lo que BibleLeap te da junto al texto",
      body: [
        "En BibleLeap el texto y la ayuda están uno al lado del otro: a un lado el capítulo; al otro, referencias cruzadas, texto original, información sobre el libro, tus notas y un asistente de IA. En el teléfono cambias entre los dos. Esto es lo gratuito y lo que pertenece a Pro.",
      ],
      list: [
        {
          title: "Gratis: las traducciones",
          text: "La Reina-Valera 1909, la King James Version y la World English Bible.",
        },
        {
          title: "Gratis: introducciones a todos los libros",
          text: "Para cada uno de los 66 libros, una página con autor, fecha, tema, estructura, versículos clave y preguntas de estudio. No necesitas cuenta.",
        },
        {
          title: "Gratis: las referencias cruzadas más fuertes",
          text: `Para cada versículo, las ${FREE_CROSS_REFS} referencias más fuertes a pasajes relacionados. Con Pro las ves todas.`,
        },
        {
          title: "Gratis: estudios guiados",
          text: "Lecciones en las que el texto, el contexto y las preguntas ya están preparados.",
        },
        {
          title: "Pro: todas las referencias cruzadas",
          text: "La lista completa de cada versículo, no solo los pasajes más fuertes.",
        },
        {
          title: "Pro: el texto original completo",
          text: "Hebreo o griego de cada versículo, con transliteración, un significado breve y el número de Strong. Sin suscripción ves el primer versículo de cada capítulo.",
        },
        {
          title: `Asistente de IA: ${FREE_AI_DAILY_CAP} preguntas al día gratis, ${PRO_AI_DAILY_CAP} con Pro`,
          text: "Práctico para “qué significa esta palabra” o “dónde más aparece esto”. Trata la respuesta como la de un interlocutor leído y compruébala con el texto.",
        },
      ],
      callout:
        "Lo que BibleLeap todavía no tiene: comentarios bíblicos ni las notas de las Biblias de estudio modernas. Para eso, ten a mano una Biblia de estudio impresa o un comentario.",
    },
  ],
  faqs: [
    {
      q: "¿Dónde puedo leer la Biblia con explicación en línea?",
      a: "En BibleLeap encuentras junto al texto bíblico referencias cruzadas, texto original, información sobre el libro y un asistente de IA, y cada uno de los 66 libros tiene su introducción con preguntas de estudio. Todavía no incluye comentarios bíblicos; para eso necesitas una Biblia de estudio o un comentario.",
    },
    {
      q: "¿Cuál es la diferencia entre una Biblia de estudio y un comentario?",
      a: "Una Biblia de estudio es una Biblia con notas breves: términos, lugares, medidas y referencias. Un comentario trata un libro de la Biblia de forma continua, a menudo versículo por versículo, con espacio para el trasfondo, la comparación de posturas y la aplicación. La primera te ayuda a seguir leyendo; el segundo, a detenerte.",
    },
    {
      q: "¿Qué comentario le va bien a quien empieza?",
      a: "Uno que siga el texto en lenguaje claro y no se salte la aplicación, como el de Matthew Henry. Un comentario exegético da lo mejor cuando ya tienes preguntas sobre la estructura o el texto original. Lee la introducción al libro antes que el comentario.",
    },
    {
      q: "¿Se puede confiar sin más en las explicaciones de la Biblia?",
      a: "Explicar es obra humana; lo que importa es el texto. Un buen comentario es una guía fiable, pero no la meta final. Contrasta cada explicación con el texto, lee dos comentarios de clases distintas en los pasajes importantes y sé especialmente crítico con lo que no encuentres en el propio pasaje.",
    },
  ],
  related: [
    {
      href: "/bijbelboeken",
      label: "Los 66 libros de la Biblia",
      description: "Una introducción a cada libro: autor, fecha, estructura y preguntas de estudio.",
    },
    {
      href: "/bijbelboeken/johannes",
      label: "El Evangelio de Juan",
      description: "Estructura, versículos clave y preguntas para el ejemplo de esta guía.",
    },
    {
      href: "/bijbelboeken/romeinen",
      label: "La carta a los Romanos",
      description: "Un razonamiento denso en el que una introducción y un comentario ayudan mucho.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Preguntas y respuestas de estudio bíblico",
      description: "Qué preguntar antes de abrir un comentario, desarrollado con tres textos.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Métodos de estudio bíblico",
      description: "Seis métodos desarrollados, cada uno con un ejemplo concreto.",
    },
    {
      href: "/studies",
      label: "Estudios guiados",
      description: "Lecciones con el texto y el contexto ya preparados.",
    },
    {
      href: "/abonnement",
      label: "¿Qué incluye Pro?",
      description: "Qué funciones forman parte de la suscripción y cuánto cuesta.",
    },
  ],
};
