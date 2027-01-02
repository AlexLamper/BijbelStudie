import type { Topic } from "./types";

/** /bijbel-over/genade - "qué dice la biblia sobre la gracia", "qué es la gracia". */
export const TOPIC_GENADE: Topic = {
  slug: "genade",
  subject: "la gracia",
  label: "Gracia",
  group: "god-en-geloof",
  description:
    "¿Qué dice la Biblia sobre la gracia? Qué es, cómo empieza ya en el Antiguo Testamento y por qué la gracia no es un permiso para seguir pecando.",
  summary: "El favor inmerecido de Dios, de Noé a Pablo, y por qué no es carta blanca.",
  answer:
    "En la Biblia, la gracia es el favor inmerecido de Dios: él da lo que las personas no merecen y nunca podrían ganar. En su centro está que Dios salva a los pecadores por medio de Jesucristo: “por gracia sois salvos por la fe” (Efesios 2:8). La gracia no es un permiso para seguir pecando, sino una fuerza que transforma.",
  keywords: [
    "qué dice la biblia sobre la gracia",
    "qué es la gracia",
    "la gracia en la biblia",
    "salvos por gracia",
    "versículos sobre la gracia",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "genade-oude-testament",
      heading: "La gracia en el Antiguo Testamento",
      body: [
        "La gracia no es un invento del Nuevo Testamento. El Antiguo usa una y otra vez dos palabras hebreas: chen, gracia o favor, y chesed, el amor fiel del pacto. Pronto queda claro que Dios no elige a las personas por sus méritos.",
      ],
      passages: [
        {
          book: "genesis",
          chapter: 6,
          verses: "5-8",
          quote: "Empero Noé halló gracia en los ojos de Jehová.",
          text: "Este versículo viene justo después de la descripción de un mundo corrompido. No dice que Noé ganara el favor, sino que lo halló. Lo que hace después, construir el arca, es una respuesta a la gracia, no su condición.",
        },
        {
          book: "deuteronomium",
          chapter: 7,
          verses: "6-8",
          quote: "Sino porque Jehová os amó",
          text: "Israel no es escogido por ser más grande o mejor que otras naciones; de hecho eran “los más pocos de todos los pueblos”. La razón de la elección de Dios está en él, no en el pueblo.",
        },
        {
          book: "exodus",
          chapter: 34,
          verses: "6-7",
          quote: "Jehová, Jehová, fuerte, misericordioso, y piadoso; tardo para la ira, y grande en benignidad y verdad",
          text: "Después del pecado del becerro de oro, Dios se da a conocer a Moisés. Estas palabras se citan una y otra vez (por ejemplo en el Salmo 103:8, Joel 2:13 y Jonás 4:2) como resumen de quién es Dios.",
        },
      ],
    },
    {
      id: "genade-nieuwe-testament",
      heading: "La gracia en el Nuevo Testamento",
      body: [
        "La palabra griega charis significa favor, regalo. Pablo la usa más que nadie, y empieza y termina casi todas sus cartas con ella. Juan resume la venida de Jesús como “gracia por gracia” (Juan 1:16). Y el ladrón en la cruz, sin nada que ofrecer, oye: “hoy estarás conmigo en el paraíso” (Lucas 23:43).",
      ],
      passages: [
        {
          book: "efeziers",
          chapter: 2,
          verses: "1-10",
          quote: "Porque por gracia sois salvos por la fe; y esto no de vosotros, pues es don de Dios",
          text: "Pablo empieza por la vida sin gracia: sus lectores estaban muertos en sus “delitos y pecados” (versículo 1). Los muertos no pueden levantarse solos. Así que la gracia no es un empujoncito en la buena dirección, sino una vida nueva que Dios da, y nadie puede presumir de ello.",
        },
        {
          book: "romeinen",
          chapter: 3,
          verses: "23-26",
          quote: "Siendo justificados gratuitamente por su gracia, por la redención que es en Cristo Jesús",
          text: "“Gratuitamente” significa sin costo, como un regalo. Pero no fue barato: la redención tiene un precio, y Cristo lo pagó. Así Dios es a la vez justo y el que justifica (versículo 26).",
        },
        {
          book: "romeinen",
          chapter: 6,
          verses: "1-4",
          quote: "Perseveraremos en pecado para que la gracia crezca? En ninguna manera.",
          text: "Pablo ve venir el malentendido. Si has recibido gracia, has muerto y resucitado con Cristo a una vida nueva. La gracia no solo perdona, también cambia.",
        },
        {
          book: "2-corinthiers",
          chapter: 12,
          verses: "7-10",
          quote: "Bástate mi gracia; porque mi potencia en la flaqueza se perfecciona.",
          text: "La gracia no es solo el comienzo de la vida cristiana, también es la fuerza para seguir. Pablo no queda libre del “aguijón en mi carne”, pero recibe la promesa de que la gracia de Dios basta.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "La gracia significa que el pecado ya no importa",
      text: "Tito 2:11-12 dice que la gracia nos enseña precisamente a renunciar a la impiedad y a vivir “templada, y justa, y píamente”. Si usas la gracia como excusa, no la has entendido.",
    },
    {
      title: "El Antiguo Testamento es ley, el Nuevo es gracia",
      text: "Hasta los Diez Mandamientos empiezan con gracia: “Yo soy JEHOVÁ tu Dios, que te saqué de la tierra de Egipto, de casa de siervos” (Éxodo 20:2). Dios primero rescató a Israel y luego le dio sus mandamientos. Y Jesús dice que no vino a abrogar la ley, sino a cumplirla (Mateo 5:17).",
    },
    {
      title: "La gracia es para los grandes pecadores, no para la gente decente",
      text: "“Todos pecaron” (Romanos 3:23). La gracia no es un extra para los que han caído muy bajo, sino lo que todos necesitan. Verlo también te hace más suave con los demás.",
    },
  ],
  practiceHeading: "Vivir por gracia: ¿cómo se ve?",
  practice: [
    {
      title: "Suelta tus méritos",
      text: "Fíjate en dónde estás intentando ganarte algo de Dios (o de las personas). Di en voz alta al orar que vives de lo que él da.",
    },
    {
      title: "Lee una historia de gracia",
      text: "Lucas 15 (el hijo perdido), Lucas 19 (Zaqueo) o Hechos 9 (Pablo). Observa quién da siempre el primer paso.",
    },
    {
      title: "Comparte la gracia",
      text: "Cuando has recibido un favor inmerecido, puedes darlo a otros: una segunda oportunidad, una deuda perdonada, paciencia con alguien que no se la ha ganado.",
    },
    {
      title: "Lleva tu debilidad a Dios",
      text: "Pablo aprendió a no esconder su debilidad. Lleva a Dios las cosas en las que te quedas corto y pídele gracia para hoy.",
    },
  ],
  faqs: [
    {
      q: "¿Cuál es la diferencia entre gracia y misericordia?",
      a: "Una regla práctica muy usada: misericordia es que Dios no te da lo que sí mereces (castigo), gracia es que te da lo que no mereces (perdón, vida). En la Biblia las palabras están muy cerca y a menudo aparecen juntas, como en Éxodo 34:6.",
    },
    {
      q: "¿La gracia significa que Dios simplemente pasa por alto el mal?",
      a: "A veces pensamos en la gracia como dejar pasar algo. La Biblia dice más: Dios no abandona la justicia, porque Cristo cargó con el castigo (Isaías 53:5). Así Dios es a la vez justo y lleno de gracia (Romanos 3:26).",
    },
    {
      q: "¿La gracia de Dios es para todos?",
      a: "Tito 2:11 dice que “la gracia de Dios que trae salvación á todos los hombres, se manifestó”. La oferta es para todas las personas, sea cual sea su pasado. Esa gracia se recibe por la fe: aceptándola como un regalo.",
    },
  ],
  relatedTopics: ["vergeving", "geloof", "dankbaarheid"],
  related: [
    {
      href: "/studies/paulus",
      label: "Estudio: Pablo - apóstol de las naciones",
      description: "Cómo la gracia de Dios convirtió a un perseguidor en apóstol.",
    },
    {
      href: "/studies/noach",
      label: "Estudio: Noé - fe y obediencia",
      description: "Cinco lecciones sobre el hombre que “halló gracia en los ojos de Jehová”.",
    },
    {
      href: "/bijbelboeken/efeziers",
      label: "Efesios",
      description: "Sobre la gracia, la vida nueva y una sola iglesia de judíos y no judíos.",
    },
    {
      href: "/bijbelboeken/romeinen",
      label: "Romanos",
      description: "La explicación más completa de Pablo sobre el pecado, la gracia y cómo estar en paz con Dios.",
    },
  ],
};
