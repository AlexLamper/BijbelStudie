import type { Topic } from "./types";

/** /bijbel-over/liefde - "qué dice la biblia sobre el amor", "versículos de amor". */
export const TOPIC_LIEFDE: Topic = {
  slug: "liefde",
  subject: "el amor",
  label: "Amor",
  group: "leven-uit-geloof",
  description:
    "¿Qué dice la Biblia sobre el amor? El amor fiel de Dios, los dos grandes mandamientos, 1 Corintios 13 en su contexto y lo que el amor no es.",
  summary: "El amor fiel de Dios, el mayor mandamiento y lo que de verdad dice 1 Corintios 13.",
  answer:
    "La Biblia dice que el amor empieza en Dios: “Dios es amor” (1 Juan 4:8), y donde se ve con más claridad es en Jesús, que dio su vida por personas que no lo buscaban. En la Biblia, el amor es menos un sentimiento que una decisión y una acción: amar a Dios con todo lo que tienes y al prójimo como a ti mismo, incluso al enemigo.",
  keywords: [
    "qué dice la biblia sobre el amor",
    "versículos de amor",
    "el amor en la biblia",
    "dios es amor",
    "1 corintios 13",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "trouwe-liefde",
      heading: "El amor fiel de Dios en el Antiguo Testamento",
      body: [
        "El Antiguo Testamento tiene una palabra muy rica para el amor de Dios: chesed, que a menudo se traduce como “misericordia” o “amor constante”. Es un amor que permanece fiel a un pacto, aun cuando el otro es infiel. El libro de Oseas lo muestra de forma dolorosa: el profeta tiene que volver a recibir a su esposa infiel, como imagen de un Dios que no suelta a su pueblo.",
      ],
      passages: [
        {
          book: "deuteronomium",
          chapter: 6,
          verses: "4-5",
          quote: "Y amarás á Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todo tu poder.",
          text: "Los israelitas recitaban cada día estas palabras, llamadas la Shemá. Aquí amar a Dios no es un sentimiento vago, sino entregarle la vida entera. Más tarde Jesús lo llama “el primero y el grande mandamiento” (Mateo 22:38).",
        },
        {
          book: "leviticus",
          chapter: 19,
          verses: "9-18",
          quote: "mas amarás á tu prójimo como á ti mismo: Yo Jehová.",
          text: "El segundo gran mandamiento está en un capítulo lleno de normas prácticas: deja los bordes del campo para el pobre, no retengas el salario, no guardes rencor. El versículo 34 lo extiende al extranjero. En la Biblia, amar al prójimo es muy concreto.",
        },
        {
          book: "hosea",
          chapter: 11,
          verses: "1-9",
          text: "Dios describe a Israel como un niño al que enseñó a caminar. A pesar de la infidelidad del pueblo, exclama: “¿Cómo tengo de dejarte?”. El amor de Dios no es una indulgencia débil, sino un amor que sigue luchando por el otro.",
        },
      ],
    },
    {
      id: "liefde-nieuwe-testament",
      heading: "El amor en el Nuevo Testamento",
      body: [
        "El Nuevo Testamento usa sobre todo la palabra griega agapē para el amor de Dios y para el amor que los cristianos se deben unos a otros. El punto de partida es siempre el mismo: Dios amó primero.",
      ],
      passages: [
        {
          book: "johannes",
          chapter: 3,
          verses: "16",
          quote: "Porque de tal manera amó Dios al mundo, que ha dado á su Hijo unigénito",
          text: "“De tal manera” no significa solo “tanto”, sino sobre todo “de esta forma”: el amor de Dios se ve en lo que dio. En Juan, el “mundo” es la humanidad que se ha apartado de Dios, y es justo a ella a quien ama.",
        },
        {
          book: "romeinen",
          chapter: 5,
          verses: "6-8",
          quote: "Mas Dios encarece su caridad para con nosotros, porque siendo aún pecadores, Cristo murió por nosotros.",
          text: "El amor de Dios no es un premio para quienes tienen su vida en orden. Llegó primero, cuando todavía no había nada que premiar. (“Caridad” es la palabra antigua de la Reina-Valera para amor.)",
        },
        {
          book: "mattheus",
          chapter: 5,
          verses: "43-48",
          quote: "Amad á vuestros enemigos",
          text: "Jesús lo lleva hasta el final: no solo a tu prójimo, también a tu enemigo. Amar aquí significa orar por alguien y hacerle bien, como Dios hace salir su sol sobre malos y buenos.",
        },
        {
          book: "1-corinthiers",
          chapter: 13,
          verses: "1-7",
          quote: "La caridad es sufrida, es benigna; la caridad no tiene envidia",
          text: "Este capítulo se lee a menudo en las bodas, pero Pablo lo escribió a una iglesia llena de pleitos, celos y presunción por los dones espirituales. No es un poema romántico, sino una corrección: sin amor, hasta la entrega más impresionante es “nada”.",
        },
        {
          book: "1-johannes",
          chapter: 4,
          verses: "7-21",
          quote: "Nosotros le amamos á él, porque él nos amó primero.",
          text: "Juan dice además que no puedes afirmar que amas a Dios mientras odias a tu hermano (versículo 20). El amor a Dios se nota en cómo tratas a las personas.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "El amor es sobre todo un sentimiento",
      text: "El amor bíblico es una actitud que se ve en hechos: paciencia, fidelidad, perdón, cuidado. Los sentimientos pueden acompañar, y bienvenidos sean, pero un mandato como “amad á vuestros enemigos” sería imposible si el amor fuera solo un sentimiento.",
    },
    {
      title: "Amar significa aprobarlo todo",
      text: "El amor y la santidad de Dios van juntos. El amor “no se huelga de la injusticia, mas se huelga de la verdad” (1 Corintios 13:6). El amor verdadero también puede disentir o poner un límite.",
    },
    {
      title: "Agapē es el amor divino y philia solo amistad humana",
      text: "La distinción es popular en los sermones, pero no se sostiene del todo. En Juan 21 se alternan los dos verbos, y en Juan 5:20 Juan usa phileō para el amor del Padre al Hijo. Lo que hace bíblico al amor no es la palabra, sino el contenido: una fidelidad que se entrega siguiendo el ejemplo de Dios.",
    },
  ],
  practiceHeading: "¿Cómo se demuestra el amor?",
  practice: [
    {
      title: "Lee 1 Corintios 13 con tu nombre",
      text: "En los versículos 4 a 7, cambia “la caridad” por tu nombre. ¿Dónde suena falso? Ese es tu siguiente paso, y un motivo para pedir ayuda a Dios.",
    },
    {
      title: "Hazlo concreto",
      text: "Elige una persona y una acción para esta semana: una visita, un mensaje, una ayuda práctica. Levítico 19 muestra que el amor empieza por cosas corrientes.",
    },
    {
      title: "Ora por alguien que te cueste",
      text: "Jesús une amar a los enemigos con orar por ellos. Es difícil seguir odiando a alguien por quien oras de corazón.",
    },
    {
      title: "Empieza en la fuente",
      text: "Lee Romanos 5:1-11 o 1 Juan 4. Amar no es algo que te sacas a la fuerza, sino una respuesta al amor que recibes.",
    },
  ],
  faqs: [
    {
      q: "¿Cuál es el versículo más conocido sobre el amor?",
      a: "Seguramente Juan 3:16, sobre el amor de Dios por el mundo, y 1 Corintios 13, sobre cómo es el amor. También 1 Juan 4:8, “Dios es amor”, y los dos grandes mandamientos de Mateo 22:37-40.",
    },
    {
      q: "¿Qué significa “Dios es amor”?",
      a: "Juan no dice solo que Dios ama, sino que el amor forma parte de quién es (1 Juan 4:8 y 16). El Padre amó al Hijo “desde antes de la constitución del mundo” (Juan 17:24). La frase al revés, “el amor es Dios”, no aparece: no todo amor es divino, pero el amor de Dios define lo que es amar.",
    },
    {
      q: "¿Qué dice la Biblia sobre el amor entre un hombre y una mujer?",
      a: "Cantares celebra el amor de dos enamorados, cuerpo incluido, y Génesis 2 y Efesios 5 describen el matrimonio como un pacto de fidelidad. Pablo pide a los maridos que amen a sus esposas como Cristo amó a la iglesia: entregándose (Efesios 5:25).",
    },
  ],
  relatedTopics: ["vergeving", "vriendschap", "genade"],
  related: [
    {
      href: "/bijbelboeken/1-johannes",
      label: "1 Juan",
      description: "La carta sobre el amor, la verdad y la seguridad de la vida eterna.",
    },
    {
      href: "/bijbelboeken/1-corinthiers",
      label: "1 Corintios",
      description: "Pablo a una iglesia dividida, con el capítulo sobre el amor.",
    },
    {
      href: "/bijbelboeken/hosea",
      label: "Oseas",
      description: "El amor fiel de Dios por un pueblo infiel.",
    },
    {
      href: "/studies/bergrede",
      label: "Estudio: El Sermón del monte",
      description: "Con las palabras de Jesús sobre amar a los enemigos.",
    },
  ],
};
