import type { Topic } from "./types";

/** /bijbel-over/vergeving - "qué dice la biblia sobre el perdón", "perdonar según la biblia". */
export const TOPIC_VERGEVING: Topic = {
  slug: "vergeving",
  subject: "el perdón",
  label: "Perdón",
  group: "god-en-geloof",
  description:
    "¿Qué dice la Biblia sobre el perdón? Cómo perdona Dios, por qué perdonar a otros y por qué perdonar no es lo mismo que olvidar o justificar.",
  summary: "Cómo perdona Dios, y qué significa y qué no significa perdonar entre personas.",
  answer:
    "Según la Biblia, el perdón es ante todo algo que hace Dios: quita la culpa de quienes la confiesan, por lo que Jesús hizo en la cruz. Las personas perdonadas así están llamadas a perdonar también a otros. Eso no significa que el mal no importe ni que tengas que olvidarlo todo, sino que renuncias a la venganza y dejas el juicio a Dios.",
  keywords: [
    "qué dice la biblia sobre el perdón",
    "el perdón en la biblia",
    "versículos sobre el perdón",
    "perdonar a otros biblia",
    "setenta veces siete",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "god-vergeeft",
      heading: "El Dios que perdona: el Antiguo Testamento",
      body: [
        "El Antiguo Testamento usa muchas imágenes para el perdón: la culpa se lleva, se cubre, se borra, se echa a las espaldas de Dios. La palabra hebrea nasa significa literalmente “levantar, llevarse”. Y los sacrificios muestran que el perdón cuesta algo: el pecado no se despacha con un gesto, sino que se expía (Levítico 16).",
      ],
      passages: [
        {
          book: "psalmen",
          chapter: 32,
          verses: "1-5",
          text: "David describe lo que le hizo la culpa escondida: “Mientras callé, envejeciéronse mis huesos” (versículo 3). Solo cuando confesó su pecado llegó el alivio. El perdón empieza siendo sincero con Dios.",
        },
        {
          book: "psalmen",
          chapter: 103,
          verses: "10-12",
          quote: "Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones.",
          text: "El oriente y el occidente nunca se encuentran. El salmista quiere decir que, una vez que Dios ha perdonado algo, no lo vuelve a sacar para usarlo contra ti.",
        },
        {
          book: "psalmen",
          chapter: 130,
          verses: "3-4",
          quote: "Empero hay perdón cerca de ti, para que seas temido.",
          text: "El perdón no hace a Dios más pequeño ni menos serio, sino más grande. Cuando sabes cuánto se te ha perdonado, te asombras ante Dios.",
        },
        {
          book: "genesis",
          chapter: 50,
          verses: "15-21",
          quote: "Vosotros pensasteis mal sobre mí, mas Dios lo encaminó á bien",
          text: "José perdona a los hermanos que lo vendieron como esclavo. Llama mal al mal, pero se niega a ocupar el lugar de Dios: “¿estoy yo en lugar de Dios?” (versículo 19). Ese es el perdón entre personas en pocas palabras: nombrar el daño y soltar la venganza.",
        },
      ],
    },
    {
      id: "vergeving-door-jezus",
      heading: "El perdón por medio de Jesús: el Nuevo Testamento",
      body: [
        "En el Nuevo Testamento, el perdón adquiere un rostro. Jesús perdona pecados, algo que según sus adversarios solo puede hacer Dios (Marcos 2:7), y da su sangre “para remisión de los pecados” (Mateo 26:28). La palabra griega aphiēmi significa “soltar” o “cancelar”, como se cancela una deuda.",
      ],
      passages: [
        {
          book: "lukas",
          chapter: 15,
          verses: "11-32",
          text: "El hijo perdido lleva un discurso preparado, pero su padre corre a su encuentro y no lo deja terminar. Así perdona Dios: con generosidad y sin período de prueba. El final, sobre el hermano mayor, muestra lo difícil que eso puede resultar a algunos.",
        },
        {
          book: "mattheus",
          chapter: 18,
          verses: "21-35",
          quote: "No te digo hasta siete, mas aun hasta setenta veces siete.",
          text: "A Pedro le parece que siete veces ya es generoso. (Algunas traducciones dicen “setenta y siete”.) Jesús responde con la historia de un siervo al que le perdonan una deuda imposible de pagar y que luego hace encarcelar a un compañero por una pequeña. Cuando sabes cuánto se te ha perdonado, no puedes seguir llevando la cuenta.",
        },
        {
          book: "lukas",
          chapter: 23,
          verses: "34",
          quote: "Padre, perdónalos, porque no saben lo que hacen.",
          text: "En la cruz, Jesús ora por quienes lo crucifican, y más tarde Esteban hace lo mismo (Hechos 7:60). Aquí el perdón empieza como una oración, antes de que los culpables se arrepientan.",
        },
        {
          book: "1-johannes",
          chapter: 1,
          verses: "9",
          quote: "Si confesamos nuestros pecados, él es fiel y justo para que nos perdone nuestros pecados",
          text: "Juan no llama a Dios solo “fiel”, sino también “justo” cuando perdona. Es posible porque Jesús es “la propiciación por nuestros pecados” (1 Juan 2:2). Para Dios, perdonar no es hacer la vista gorda, sino un acto justo.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Perdonar es olvidar",
      text: "Cuando Dios dice “no me acordaré más de su pecado” (Jeremías 31:34), quiere decir que ya no se lo tiene en cuenta. En las personas, el recuerdo normalmente no desaparece. Perdonar significa dejar de usar ese recuerdo como arma.",
    },
    {
      title: "Perdonar significa que no fue para tanto",
      text: "José y Jesús llaman mal al mal. El perdón reconoce que pasó algo grave; si no, no habría nada que perdonar.",
    },
    {
      title: "Perdonar significa que todo vuelve a ser como antes",
      text: "Perdonar y reconciliarse no son lo mismo. Puedes perdonar tú solo; para reconciliarse hace falta que la otra persona reconozca lo que hizo. Recuperar la confianza lleva tiempo, y si has sufrido abusos, no tienes que volver a una situación insegura. Denunciar un delito tampoco va contra el perdón: según Romanos 13:4, las autoridades están precisamente para hacer justicia.",
    },
  ],
  practiceHeading: "¿Cómo perdonar a alguien?",
  practice: [
    {
      title: "Empieza por el perdón de Dios",
      text: "Lee el Salmo 32 o 51 y lleva tu propia culpa a Dios. Haber sido perdonado abre espacio para perdonar a otros.",
    },
    {
      title: "Nombra lo que pasó",
      text: "Escribe con sinceridad lo que te hizo la otra persona y lo que te está costando. El perdón no empieza quitándole importancia.",
    },
    {
      title: "Conviértelo en oración",
      text: "Dile a Dios que le dejas a él la venganza (Romanos 12:19). A veces hay que hacerlo de nuevo cada día; perdonar una y otra vez deja sitio para un proceso.",
    },
    {
      title: "Da un paso si es seguro",
      text: "Cuando sea prudente, intenta hablar. A veces es mejor una carta o un mediador. No puedes forzar la reconciliación, solo hacerla posible.",
    },
  ],
  faqs: [
    {
      q: "¿Tengo que perdonar a alguien que no se arrepiente?",
      a: "Jesús oró por sus verdugos cuando aún no se habían arrepentido, y Romanos 12 nos pide dejar la venganza a Dios. En ese sentido puedes perdonar sin que la otra persona haga nada: sueltas tu derecho a desquitarte. La reconciliación completa, en la que se restaura la relación, sí requiere que reconozca su falta (Lucas 17:3-4).",
    },
    {
      q: "¿Dios perdona todos los pecados?",
      a: "Sí, a todo el que se vuelve a él: “si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos” (Isaías 1:18). En Mateo 12:31-32 Jesús habla de una blasfemia contra el Espíritu Santo que no será perdonada; los intérpretes suelen entenderla como rechazar a sabiendas y con persistencia la obra de Dios. Si temes haber cometido ese pecado, tu misma preocupación muestra que no estás rechazando a Dios.",
    },
    {
      q: "¿Qué significa “perdónanos nuestras deudas, como también nosotros perdonamos á nuestros deudores”?",
      a: "En el Padre nuestro (Mateo 6:12) y justo después (6:14-15), Jesús une el perdón que Dios nos da con el que damos a otros. No es un trueque con el que te ganas el perdón, sino una advertencia: quien recibe perdón y se empeña en no perdonar no ha entendido lo que se le dio.",
    },
    {
      q: "¿Cuántas veces hay que perdonar según la Biblia?",
      a: "La respuesta de Jesús a Pedro, setenta veces siete (o setenta y siete en algunas traducciones), significa: deja de contar. Eso no quiere decir que tengas que seguir soportando un trato dañino, sino que sigues dispuesto a renunciar a la venganza.",
    },
  ],
  relatedTopics: ["genade", "liefde", "vriendschap"],
  related: [
    {
      href: "/studies/david",
      label: "Estudio: David - conforme al corazón de Dios",
      description: "Con el Salmo 51, la oración de David tras su pecado con Betsabé.",
    },
    {
      href: "/bijbelboeken/filemon",
      label: "Filemón",
      description: "Una carta breve sobre el perdón y la reconciliación entre un amo y un esclavo fugitivo.",
    },
    {
      href: "/bijbelboeken/genesis",
      label: "Génesis",
      description: "Con la historia de José, que perdona a sus hermanos.",
    },
  ],
};
