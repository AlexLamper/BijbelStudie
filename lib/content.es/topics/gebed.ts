import type { Topic } from "./types";

/** /bijbel-over/gebed - "qué dice la biblia sobre la oración", "cómo orar según la biblia". */
export const TOPIC_GEBED: Topic = {
  slug: "gebed",
  subject: "la oración",
  label: "Oración",
  group: "god-en-geloof",
  description:
    "¿Qué dice la Biblia sobre la oración? Cómo enseñó Jesús a orar, qué enseñan los Salmos, si Dios responde toda oración y cómo empezar.",
  summary: "Cómo nos enseñó Jesús a orar y por qué puedes llevarle todo a Dios.",
  answer:
    "La Biblia describe la oración como hablar con Dios, a quien puedes llamar Padre porque Jesús abrió el camino. Puedes llevarle todo: alabanza, gratitud, culpa, preguntas y quejas. Orar no es una técnica para convencer a Dios de algo. Es confiar en que él escucha y sabe mejor que tú.",
  keywords: [
    "qué dice la biblia sobre la oración",
    "qué dice la biblia sobre orar",
    "cómo orar según la biblia",
    "versículos sobre la oración",
    "significado del padre nuestro",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "bidden-oude-testament",
      heading: "La oración en el Antiguo Testamento",
      body: [
        "El Antiguo Testamento muestra toda clase de oraciones. Abraham intercede por Sodoma (Génesis 18), Moisés por el pueblo que adoró al becerro de oro, y Nehemías lanza una oración rápida antes de responder al rey (Nehemías 2:4). El libro de los Salmos es todo un libro de oración, con cantos de alabanza junto a lamentos, y con el Salmo 88, que termina sin un rayo de luz.",
      ],
      passages: [
        {
          book: "1-samuel",
          chapter: 1,
          verses: "9-18",
          quote: "he derramado mi alma delante de Jehová.",
          text: "Ana ora con tanta angustia que el sacerdote Elí cree que está borracha. Su oración no es una fórmula ordenada, sino un alma que se derrama. Dios la toma en serio y le responde.",
        },
        {
          book: "psalmen",
          chapter: 62,
          verses: "8",
          quote: "derramad delante de él vuestro corazón: Dios es nuestro amparo.",
          text: "Casi las mismas palabras que Ana. Los Salmos enseñan que con Dios no tienes que ser correcto y comedido. Lamentos como los Salmos 13 y 22 empiezan con “¿hasta cuándo?” y “¿por qué?”, y están ahí, en la Biblia.",
        },
        {
          book: "daniel",
          chapter: 6,
          verses: "10",
          text: "Cuando se prohíbe orar, Daniel va a su casa y se arrodilla, con las ventanas abiertas hacia Jerusalén, tres veces al día, “como lo solía hacer antes”. Su oración en la crisis descansa en un hábito que tenía desde hacía mucho.",
        },
      ],
    },
    {
      id: "jezus-leert-bidden",
      heading: "Jesús nos enseña a orar: el Nuevo Testamento",
      body: [
        "Jesús mismo ora mucho, a menudo a solas y a veces toda la noche (Lucas 6:12). Cuando sus discípulos le piden: “Señor, enséñanos á orar” (Lucas 11:1), no les da una teoría, sino una oración de ejemplo.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 6,
          verses: "5-13",
          quote: "Padre nuestro que estás en los cielos, santificado sea tu nombre.",
          text: "El Padre nuestro empieza por Dios: su nombre, su reino, su voluntad. Solo después vienen el pan de cada día, el perdón y la protección. Justo antes, Jesús advierte contra orar para que te vean y contra repetir palabras sin medida (versículo 7). Lo que importa son palabras verdaderas, no muchas palabras.",
        },
        {
          book: "lukas",
          chapter: 18,
          verses: "1-8",
          quote: "es necesario orar siempre, y no desmayar",
          text: "Una viuda insiste ante un juez injusto hasta que él le hace justicia. Jesús razona de menor a mayor: si hasta ese juez escucha, cuánto más Dios.",
        },
        {
          book: "mattheus",
          chapter: 26,
          verses: "36-46",
          quote: "empero no como yo quiero, sino como tú.",
          text: "En Getsemaní, Jesús pregunta con sinceridad si el vaso puede pasar de él, y a la vez se rinde a la voluntad de su Padre. Así es la oración: pedir con franqueza y confiarle a Dios lo que haga.",
        },
        {
          book: "romeinen",
          chapter: 8,
          verses: "26-27",
          quote: "porque qué hemos de pedir como conviene, no lo sabemos; sino que el mismo Espíritu pide por nosotros con gemidos indecibles.",
          text: "Pablo reconoce que él tampoco sabe siempre qué pedir. Si no tienes palabras, esto es un gran consuelo: tu oración no depende de lo bien que sepas expresarla.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Orar es una manera de convencer a Dios",
      text: "Dios no es un rival al que tengas que ganarte: “vuestro Padre sabe de qué cosas tenéis necesidad, antes que vosotros le pidáis” (Mateo 6:8). No oras para informar a Dios, sino porque él quiere que vivas con él y confíes en él.",
    },
    {
      title: "Si tienes suficiente fe, recibirás lo que pides",
      text: "Orar “en mi nombre”, como dice Jesús (Juan 14:13), no es una fórmula para el final de la oración. Significa orar en sintonía con quién es él. Pablo pidió tres veces ser librado del “aguijón en mi carne” y recibió otra respuesta: “Bástate mi gracia” (2 Corintios 12:9). Un “no” no significa que no creíste lo suficiente.",
    },
    {
      title: "Hay una forma correcta de orar",
      text: "En la Biblia se ora de pie, de rodillas y acostado, en voz alta y en silencio, largo y en una sola frase. La postura, el momento y el lugar son libres; lo que cuenta es un corazón sincero.",
    },
  ],
  practiceHeading: "¿Cómo empezar a orar?",
  practice: [
    {
      title: "Usa el Padre nuestro como guía",
      text: "Toma cada frase como un tema: el nombre de Dios, su reino y su voluntad, lo que necesitas hoy, el perdón, la protección. Complétalo con tus propias palabras.",
    },
    {
      title: "Ora los Salmos",
      text: "Lee un salmo y conviértelo en tu propia oración. Te da palabras para lo que no sabes decir, también la queja y la duda.",
    },
    {
      title: "Elige un momento fijo",
      text: "Daniel oraba a horas fijas. Un momento habitual, en el desayuno o antes de dormir, hace de la oración una costumbre en vez de un último recurso.",
    },
    {
      title: "Anota por qué oras",
      text: "Escribe por qué oras y cuándo. Al mirar atrás, muchas veces verás cómo respondió Dios, a veces de forma distinta a lo que pediste.",
    },
  ],
  faqs: [
    {
      q: "¿Cómo se debe orar según la Biblia?",
      a: "No hay una fórmula fija. Jesús dio el Padre nuestro como ejemplo: empieza por Dios y luego llévale tus necesidades, tu culpa y tus preocupaciones. Pablo añade: “con hacimiento de gracias” (Filipenses 4:6). La sinceridad importa más que las palabras bonitas.",
    },
    {
      q: "¿Para qué orar si Dios ya lo sabe todo?",
      a: "Porque orar no es pasar información, sino relación. Jesús dice justamente que el Padre sabe lo que necesitas, y a continuación enseña el Padre nuestro (Mateo 6:8-9). Dios decide obrar por medio de la oración: “la oración del justo, obrando eficazmente, puede mucho” (Santiago 5:16).",
    },
    {
      q: "¿Dios responde todas las oraciones?",
      a: "Dios escucha toda oración de quienes lo invocan, pero no siempre responde como piden. A veces la respuesta es sí, a veces no, a veces espera. El propio Jesús no recibió la salida que pidió en Getsemaní. La Biblia promete que Dios da buenas cosas (Mateo 7:11), no que conceda todos los deseos.",
    },
    {
      q: "¿Está bien quejarse ante Dios o enojarse al orar?",
      a: "Sí. Muchos salmos son lamentos, y Job y Jeremías también derraman ante Dios su enojo y su dolor. La diferencia con murmurar sobre Dios es que se lo dices a él: quejarse en oración es una forma de confianza.",
    },
  ],
  relatedTopics: ["dankbaarheid", "twijfel", "zorgen"],
  related: [
    {
      href: "/studies/bergrede",
      label: "Estudio: El Sermón del monte",
      description: "Seis lecciones sobre Mateo 5 a 7, incluido el Padre nuestro.",
    },
    {
      href: "/studies/psalmen",
      label: "Estudio: Salmos - orar con las palabras de Dios",
      description: "Cinco salmos, del lamento a la alabanza.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Estudio bíblico para principiantes",
      description: "Cómo leer la Biblia y orar puede convertirse en un hábito diario.",
    },
  ],
};
