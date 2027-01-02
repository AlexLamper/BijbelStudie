import type { Guide } from "../../content/guides/types";
import {
  FREE_AI_DAILY_CAP,
  FREE_NOTE_LIMIT,
  ENERGY_NOTE,
} from "../../entitlements";
import { PLANS, euro } from "../../pricing";

/** /bijbelstudie/gratis in Spanish: free Bible study. */
export const GUIDE_FREE: Guide = {
  slug: "gratis",
  path: "/bijbelstudie/gratis",
  metadataKey: "guideFree",
  h1: "Estudio bíblico gratis: todo lo que puedes hacer sin pagar",
  intro:
    "Un repaso sincero de lo que puedes usar para estudiar la Biblia sin pagar: traducciones, comentarios, texto original, estudios guiados y bibliotecas de dominio público.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 9,
  sections: [
    {
      id: "waarom-gratis-kan",
      heading: "Por qué tanto material de estudio bíblico es gratis",
      body: [
        "Hay tanto disponible libremente por el derecho de autor. En muchos países, los derechos terminan setenta años después de la muerte del autor (en algunos el plazo es más largo), y entonces la obra pasa al dominio público: cualquiera puede leerla, copiarla y publicarla. Las reglas exactas cambian de un país a otro.",
        "Es una muy buena noticia para el estudio bíblico, porque mucho material clásico entra en esa categoría: la Reina-Valera 1909, el comentario de Matthew Henry, los sermones de los puritanos, los himnos antiguos. Ojo: una traducción moderna de una obra antigua puede tener sus propios derechos.",
        "Lo que no es gratis son la mayoría de las traducciones modernas y los comentarios recientes. Siguen protegidos, y cuando aparecen en internet es con licencia. Algunas obras modernas, como la World English Bible en inglés, se han cedido al dominio público.",
      ],
    },
    {
      id: "gratis-vertalingen",
      heading: "Traducciones de la Biblia gratuitas",
      body: [
        "Para estudiar ayuda poner varias traducciones una al lado de la otra. Estas están disponibles libremente.",
      ],
      list: [
        {
          title: "Reina-Valera 1909",
          text: "De dominio público. La revisión clásica de la traducción de Casiodoro de Reina y Cipriano de Valera, cercana al original. Es la traducción predeterminada en BibleLeap.",
        },
        {
          title: "King James Version (1611)",
          text: "La Biblia clásica en inglés: formal, memorable y conocida por los himnos y el culto. Útil para comparar si sabes inglés.",
        },
        {
          title: "World English Bible",
          text: "De dominio público. Una revisión en inglés actual basada en la American Standard Version, práctica para comparar.",
        },
        {
          title: "Otras traducciones históricas",
          text: "La Biblia del Oso de 1569, la Reina-Valera de 1865 y la traducción católica de Torres Amat también son de uso libre y se encuentran en internet. Amplían mucho tu material de comparación.",
        },
      ],
      callout:
        "En BibleLeap puedes leer gratis la Reina-Valera 1909, la King James Version y la World English Bible, y cambiar cuando quieras.",
    },
    {
      id: "gratis-commentaren",
      heading: "Comentarios bíblicos gratuitos",
      body: [
        "Un comentario te cuenta lo que tú no podías saber: trasfondo histórico, paralelos y cómo otros han entendido el pasaje a lo largo de los siglos. Estas obras son lo bastante antiguas para estar en el dominio público en su idioma original; las encuentras en bibliotecas y archivos en línea, sobre todo en inglés. BibleLeap todavía no incluye comentarios.",
      ],
      list: [
        {
          title: "Las notas de la Biblia de Ginebra",
          text: "Notas breves al margen de la época de la Reforma, a menudo sobre una sola palabra o frase. No son un razonamiento continuo, sino una ventana a cómo se enseñaba a los primeros lectores de esa Biblia.",
        },
        {
          title: "Matthew Henry (1662-1714)",
          text: "El comentario de toda la Biblia más conocido. Accesible, cálido y muy centrado en la aplicación. Menos apto para un estudio técnico del texto.",
        },
        {
          title: "Juan Calvino (1509-1564)",
          text: "Cercano al texto y a la vez atento al lector, disponible en traducciones antiguas. Calvino no escribió sobre todos los libros de la Biblia.",
        },
        {
          title: "Jamieson, Fausset y Brown (1871)",
          text: "Un comentario conciso de toda la Biblia que atiende a las palabras del original. Práctico cuando quieres una nota corta y precisa.",
        },
      ],
    },
    {
      id: "grondtekst",
      heading: "El texto original, gratis",
      body: [
        "Que el texto hebreo y griego esté hoy disponible gratis con análisis de palabras es uno de los mayores cambios del estudio bíblico en las dos últimas décadas. Proyectos como STEPBible ofrecen textos completamente anotados con una licencia abierta.",
        "En la práctica significa que de cualquier versículo puedes ver qué palabra hebrea o griega hay detrás de la traducción, cuál es su forma básica y dónde más aparece. Antes eso exigía formación teológica y una estantería llena de obras de consulta.",
      ],
    },
    {
      id: "gratis-op-bijbelstudie",
      heading: "Lo que es gratis en BibleLeap",
      body: [
        "Para que quede claro dónde está el límite: esto es exactamente lo que ofrece la cuenta gratuita y lo que no.",
        "No hay prueba gratis: la cuenta gratuita no tiene límite de tiempo, y contratas Pro cuando quieras.",
      ],
      list: [
        {
          title: "Gratis: leer la Biblia",
          text: "La Reina-Valera 1909, la King James Version y la World English Bible, y puedes cambiar cuando quieras.",
        },
        {
          title: "Gratis: notas y resaltados",
          text: `Resaltados sin límite y ${FREE_NOTE_LIMIT} notas por cuenta, entre la web y la aplicación. Tus respuestas en los estudios no cuentan. Se pueden buscar y están en todos tus dispositivos.`,
        },
        {
          title: "Gratis: estudios guiados",
          text: `Estudios desarrollados sobre personajes, pasajes y temas, y un estudio para cada libro de la Biblia. ${ENERGY_NOTE}`,
        },
        {
          title: `Gratis: ${FREE_AI_DAILY_CAP} preguntas de IA al día`,
          text: `El asistente de IA responde ${FREE_AI_DAILY_CAP} preguntas cada día sin suscripción.`,
        },
        {
          title: "Gratis: introducciones y referencias cruzadas",
          text: "Una introducción a cada libro de la Biblia y las referencias cruzadas más fuertes de cada versículo.",
        },
        {
          title: "Pro: texto original, todas las referencias cruzadas y más IA",
          text: `${euro(PLANS.weekly.amountCents)} por semana o ${euro(PLANS.annual.amountCents)} por año. Solo hace falta si quieres usar esas funciones; todo lo anterior sigue siendo gratis.`,
        },
      ],
    },
    {
      id: "externe-bronnen",
      heading: "Recursos gratuitos fuera de este sitio",
      body: [
        "Un repaso sincero también menciona lo que puedes encontrar en otros lugares. Estos archivos son gratuitos, fiables y merecen una visita; buena parte de su contenido está en inglés.",
      ],
      list: [
        {
          title: "Christian Classics Ethereal Library",
          text: "Una gran biblioteca en línea de escritos cristianos clásicos, con muchos comentarios y sermones.",
        },
        {
          title: "HathiTrust",
          text: "Libros digitalizados de bibliotecas de investigación. Las obras de dominio público a menudo se pueden leer completas, algo útil para la historia de la iglesia.",
        },
        {
          title: "Project Gutenberg y Archive.org",
          text: "Archivos internacionales con una amplia colección de teología de dominio público.",
        },
        {
          title: "STEPBible",
          text: "Datos bíblicos abiertos con el texto original, análisis de palabras y concordancia bajo una licencia Creative Commons.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "¿El estudio bíblico en línea es de verdad gratis?",
      a: `Buena parte, sí. Leer la Biblia en varias traducciones, tomar notas y seguir estudios guiados no cuesta nada. En BibleLeap además puedes preguntar al asistente de IA ${FREE_AI_DAILY_CAP} veces al día y escribir ${FREE_NOTE_LIMIT} notas. El límite de IA más alto, las notas sin límite, todas las referencias cruzadas y el texto original completo forman parte de la suscripción de pago Pro.`,
    },
    {
      q: "¿Qué traducciones de la Biblia se pueden usar gratis?",
      a: "En español, entre otras, la Reina-Valera 1909, la Reina-Valera 1865, la Biblia del Oso y Torres Amat. En inglés, la King James Version (con derechos de la Corona en el Reino Unido), la World English Bible y la American Standard Version. La mayoría de las traducciones modernas siguen protegidas y solo están disponibles con licencia.",
    },
    {
      q: "¿Son fiables los comentarios bíblicos gratuitos?",
      a: "Son gratuitos porque los derechos han caducado o porque el autor los cedió, no porque sean de menor calidad. Calvino, Matthew Henry y Jamieson, Fausset y Brown se siguen consultando hoy. Eso sí, son obras de su tiempo: no conocen los descubrimientos arqueológicos y textuales posteriores. Léelos como un interlocutor bien informado, no como la última palabra.",
    },
    {
      q: "¿Necesito una cuenta para empezar gratis?",
      a: "Sí. Leer, los estudios, las notas y el progreso funcionan con una cuenta gratuita, porque tu progreso va unido a tu cuenta. Crear cuenta lleva menos de un minuto.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Estudio bíblico: la guía completa",
      description: "La guía principal con métodos, herramientas y tropiezos.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Estudio bíblico para principiantes",
      description: "Un plan de treinta días.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Estudio bíblico en línea",
      description: "Qué funciona mejor en digital que en papel, y qué no.",
    },
    {
      href: "/abonnement",
      label: "¿Cuánto cuesta Pro?",
      description: "Qué incluye la suscripción de pago y qué sigue siendo gratis.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Métodos de estudio bíblico",
      description: "Seis métodos desarrollados, cada uno con un ejemplo concreto.",
    },
    {
      href: "/bijbelboeken",
      label: "Los 66 libros de la Biblia",
      description: "Una introducción gratuita a cada libro: autor, fecha, tema y estructura.",
    },
    {
      href: "/studies",
      label: "Estudios guiados",
      description: "Gratis, lección por lección.",
    },
  ],
};
