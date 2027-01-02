import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/beginnen in Spanish: the reading route for beginners. Quotes follow the Reina-Valera 1909. */
export const GUIDE_START: Guide = {
  slug: "beginnen",
  path: "/bijbelstudie/beginnen",
  metadataKey: "guideStart",
  h1: "Estudio bíblico para principiantes: cómo empezar",
  intro:
    "¿Nunca has estudiado la Biblia? Esto es una ruta, no una teoría: cómo está organizada la Biblia, qué libro encaja con tu pregunta y un plan de treinta días con un capítulo para cada día y una pregunta para llevar contigo.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 18,
  sections: [
    {
      id: "zo-zit-de-bijbel-in-elkaar",
      heading: "Primero: cómo está organizada la Biblia",
      body: [
        "La Biblia no es un libro, sino una biblioteca: 66 libros escritos a lo largo de más de mil años, en hebreo, arameo y griego. Las Biblias protestantes tienen 39 libros en el Antiguo Testamento y 27 en el Nuevo; las ediciones católicas tienen algunos libros más en el Antiguo Testamento.",
        "Si sabes en qué parte de esa biblioteca estás, la lectura cambia. Nadie lee una ley como un poema, ni una carta como un relato. En una Biblia protestante, los libros están ordenados en estas seis secciones, en este orden.",
        "Los capítulos y versículos no formaban parte del texto original. La división en capítulos se añadió en el siglo XIII, y la numeración de los versículos del Nuevo Testamento en 1551. Por eso a veces un corte de capítulo cae en medio de una idea: si dudas, lee también los últimos versículos del capítulo anterior.",
      ],
      list: [
        {
          title: "La Ley: de Génesis a Deuteronomio",
          text: "Los cinco libros de Moisés. El comienzo del mundo, los patriarcas, la salida de Egipto y las leyes para Israel.",
        },
        {
          title: "Historia: de Josué a Ester",
          text: "Israel en la tierra prometida: los jueces, los reyes, el exilio en Babilonia y el regreso.",
        },
        {
          title: "Poesía y sabiduría: de Job a Cantares",
          text: "Oraciones, canciones y sabiduría para la vida. Aquí están los Salmos y Proverbios.",
        },
        {
          title: "Los Profetas: de Isaías a Malaquías",
          text: "Mensajes para Israel y las naciones, muchas veces en lenguaje lleno de imágenes y en poesía.",
        },
        {
          title: "Evangelios y Hechos: de Mateo a Hechos",
          text: "La vida de Jesús, contada cuatro veces, cada una desde su ángulo, y el comienzo de las primeras iglesias.",
        },
        {
          title: "Cartas y Apocalipsis: de Romanos a Apocalipsis",
          text: "Veintiuna cartas a iglesias y a personas, y por último el libro profético de Apocalipsis.",
        },
      ],
      callout:
        "Una referencia como Marcos 4:35-41 significa: el libro de Marcos, capítulo 4, versículos 35 al 41. En esta guía todas las referencias se escriben así.",
    },
    {
      id: "waar-beginnen",
      heading: "¿Por dónde empezar? Elige según tu pregunta",
      body: [
        "No por la primera página. Si empiezas en Génesis y sigues todo seguido, a las pocas semanas llegas a Levítico: leyes de sacrificios y normas de pureza que necesitan mucho contexto. Ahí abandona la mayoría de los principiantes, y eso no dice nada de su constancia.",
        "Así que elige una puerta de entrada que encaje con lo que quieres saber. El plan de treinta días que viene abajo empieza con Marcos, pero si otra de las preguntas te va mejor, también puedes empezar por ahí.",
      ],
      list: [
        {
          title: "¿Quién es Jesús en realidad?",
          text: "Marcos. Dieciséis capítulos, breve y contado a buen ritmo. Es además el libro con el que empieza el plan de abajo.",
        },
        {
          title: "¿Cómo comienza la historia?",
          text: "Génesis 1 a 12: la creación, la caída, el diluvio, la torre de Babel y el llamado de Abraham. El resto de la Biblia vuelve una y otra vez a estos capítulos.",
        },
        {
          title: "Necesito palabras para orar, dudar o llorar una pérdida",
          text: "Los Salmos. Empieza con el Salmo 23, 42 y 139, y lee de uno en uno. Un salmo es un poema: léelo despacio, si puedes en voz alta.",
        },
        {
          title: "¿Cómo se vive la fe en el día a día?",
          text: "Santiago, cinco capítulos cortos, o Proverbios: 31 capítulos, uno para cada día del mes.",
        },
        {
          title: "¿Cómo empezó la iglesia?",
          text: "Hechos, la continuación del Evangelio de Lucas. Veintiocho capítulos sobre las primeras iglesias y los viajes de Pablo.",
        },
        {
          title: "No tengo mucho tiempo",
          text: "Rut o Jonás, cuatro capítulos cada uno. Se leen en una tarde y dan para pensar durante semanas.",
        },
      ],
      callout:
        "Deja Levítico, Ezequiel, Daniel y Apocalipsis para más adelante. No valen menos, pero se apoyan mucho en el resto de la Biblia. Después de unos meses se leen de otra manera.",
    },
    {
      id: "een-dag",
      heading: "Cómo es un día: quince minutos",
      body: [
        "El plan de abajo no pide una hora al día. Un capítulo, una pregunta, dos frases. Puedes empezar con una oración corta para pedir atención; fuera de eso, solo necesitas una Biblia y un cuaderno.",
        "Es a propósito más ligero que un estudio completo. El primer mes consiste en crear el hábito y aprender a observar lo que hay en el texto. Profundizar de verdad en un capítulo, con comparaciones y comentarios, viene después: la guía completa de estudio bíblico tiene un plan más amplio para eso.",
      ],
      steps: [
        {
          title: "Lee el capítulo una vez (5 minutos)",
          text: "Sin detenerte, como se lee un relato. Salta por ahora lo que no entiendas.",
        },
        {
          title: "Responde la pregunta del día (5 minutos)",
          text: "Repasa el capítulo. Las preguntas están elegidas para que la respuesta esté en el propio texto, no en un comentario.",
        },
        {
          title: "Escribe dos frases (5 minutos)",
          text: "Una frase: ¿qué pasa o qué se dice? Otra: ¿qué pregunta queda? Dentro de un mes, esas preguntas abiertas serán tu mejor material de estudio.",
        },
      ],
    },
    {
      id: "dertig-dagen",
      heading: "El plan: treinta días, día por día",
      body: [
        "Cuatro semanas, cada una con un día para ponerte al día. Primero va el Evangelio de Marcos, en la tercera semana pasas a los Salmos y al final llega la carta a los Filipenses: relato, poesía y carta, los tres tipos de texto que más encontrarás en el resto de la Biblia.",
        "Si te saltas un día, sigue donde estabas y usa el día de recuperación. Volver al día 1 es la forma más rápida de abandonar.",
      ],
      steps: [
        { title: "Día 1 - Marcos 1", text: "¿Qué dice el primer versículo sobre Jesús y qué muestra sobre él el resto del capítulo?" },
        { title: "Día 2 - Marcos 2", text: "¿De qué se escandaliza la gente en este capítulo y cómo responde Jesús cada vez?" },
        { title: "Día 3 - Marcos 3", text: "¿Quién está con Jesús y quién no? Fíjate en lo que hace su familia en el versículo 21 y en los versículos 31-35." },
        { title: "Día 4 - Marcos 4", text: "¿Qué pregunta hacen los discípulos al final (versículo 41) y por qué siguen con miedo cuando la tormenta ya pasó?" },
        { title: "Día 5 - Marcos 5", text: "Tres personas en una necesidad desesperada. ¿Qué tienen en común y por qué se interrumpe a la mitad la historia de Jairo?" },
        { title: "Día 6 - Marcos 6", text: "El relato de la muerte de Juan el Bautista está entre el envío y el regreso de los doce discípulos. ¿Por qué lo habrá puesto Marcos ahí?" },
        { title: "Día 7 - Día de recuperación", text: "Recupera un día perdido o repasa las notas de la semana. ¿Qué pregunta apareció más de una vez?" },
        { title: "Día 8 - Marcos 7", text: "¿Qué contamina a una persona según Jesús y qué no (versículos 14-23)?" },
        { title: "Día 9 - Marcos 8", text: "Pedro dice quién es Jesús (versículo 29). ¿Por qué justo después chocan (versículos 31-33)?" },
        { title: "Día 10 - Marcos 9", text: "Jesús vuelve a hablar de su sufrimiento (versículo 31). ¿De qué hablan los discípulos por el camino (versículos 33-34)?" },
        { title: "Día 11 - Marcos 10", text: "Compara la petición de Jacobo y Juan (versículos 35-37) con lo que Jesús dice de sí mismo en el versículo 45." },
        { title: "Día 12 - Marcos 11", text: "La historia de la higuera está partida en dos, con el templo en medio. ¿Qué dice una cosa sobre la otra?" },
        { title: "Día 13 - Marcos 12", text: "¿Qué preguntas le hacen a Jesús en este capítulo, quién las hace y con qué intención?" },
        { title: "Día 14 - Día de recuperación", text: "Recupera un día perdido o busca las tres veces que Jesús anuncia su sufrimiento: Marcos 8:31, 9:31 y 10:33-34. ¿Qué hacen los discípulos justo después de cada una?" },
        { title: "Día 15 - Marcos 13", text: "El capítulo más difícil de Marcos. Anota lo que no entiendas y fíjate en qué llamado vuelve una y otra vez al final." },
        { title: "Día 16 - Marcos 14", text: "Compara la promesa de Pedro (versículos 29-31) con lo que hace al final del capítulo (versículos 66-72)." },
        { title: "Día 17 - Marcos 15", text: "¿Quién dice quién es Jesús en este capítulo? Lee el versículo 39 y vuelve después al primer versículo de Marcos." },
        { title: "Día 18 - Marcos 16", text: "¿Cómo reaccionan las mujeres a lo que oyen en la tumba (versículo 8)? Algunas ediciones señalan, junto a los versículos 9-20, que los manuscritos más antiguos terminan en el versículo 8." },
        { title: "Día 19 - Salmo 1", text: "¿Qué dos caminos describe este salmo y con qué imágenes?" },
        { title: "Día 20 - Salmo 23", text: "A mitad del salmo la imagen cambia: de pastor a anfitrión. ¿En qué versículo ocurre?" },
        { title: "Día 21 - Día de recuperación", text: "Recupera un día perdido o mira atrás: la poesía se lee distinto que un relato. ¿Qué hiciste de otra manera con los salmos que con Marcos?" },
        { title: "Día 22 - Salmo 51", text: "Lee primero el encabezado del salmo y luego 2 Samuel 12:1-13. ¿Qué cosas le pide David a Dios en este salmo?" },
        { title: "Día 23 - Salmo 139", text: "¿Dónde se convierte en oración, al final, el asombro del salmista (versículos 23-24)?" },
        { title: "Día 24 - Filipenses 1", text: "Pablo está encadenado (versículo 13). ¿Por qué se alegra a pesar de todo?" },
        { title: "Día 25 - Filipenses 2", text: "¿Qué ejemplos pone Pablo ante sus lectores? Además de Cristo (versículos 5-11), mira también a Timoteo y a Epafrodito." },
        { title: "Día 26 - Filipenses 3", text: "¿Qué consideraba antes Pablo una ganancia (versículos 4-6) y por qué ahora lo da por pérdida (versículos 7-8)?" },
        { title: "Día 27 - Filipenses 4", text: "Pablo dice que ha aprendido a contentarse (versículos 11-13). ¿Dónde lo aprendió?" },
        { title: "Día 28 - Día de recuperación", text: "El último día de recuperación. Termina lo que quede pendiente, para empezar los dos últimos días con el cuaderno completo." },
        { title: "Día 29 - Repasa tus notas", text: "Todo lo de las últimas cuatro semanas. Subraya las tres preguntas que sigan abiertas." },
        { title: "Día 30 - Elige tu próximo libro", text: "Elige según una de esas tres preguntas. Después de Marcos, Hechos es un paso natural, o una de las puertas de entrada de la lista de arriba." },
      ],
    },
    {
      id: "eerste-vragen",
      heading: "Preguntas que te surgirán en las primeras semanas",
      body: [
        "Al leer Marcos y los Salmos, casi todos los principiantes se topan con las mismas preguntas. Aquí van respuestas cortas, para que no te detengan toda una tarde.",
      ],
      list: [
        {
          title: "¿Por qué algunas Biblias dicen “Jehová” y otras “el SEÑOR”?",
          text: "Las dos formas traducen el nombre propio de Dios en hebreo, que aparece miles de veces en el Antiguo Testamento. La Reina-Valera 1909 escribe “Jehová”; otras traducciones ponen “el SEÑOR”, a menudo en mayúsculas. Cuando aparece “Señor” en letras normales, suele traducir otra palabra, que significa “señor”.",
        },
        {
          title: "¿Quiénes son los fariseos y los escribas?",
          text: "Los fariseos eran un movimiento de judíos devotos que querían cumplir la ley hasta el último detalle; los escribas eran expertos en esa ley y en su interpretación. En Marcos suelen ser adversarios de Jesús, pero no todos: en Marcos 12:28-34, Jesús le dice a un escriba que no está lejos del reino de Dios.",
        },
        {
          title: "¿Por qué Jesús pide tantas veces que no digan nada?",
          text: "En Marcos se nota enseguida, por ejemplo en 1:44 y 8:30. Los estudiosos lo llaman el “secreto mesiánico”. Una explicación frecuente es que Jesús no quiere que lo conozcan como hacedor de milagros o libertador político antes de que quede claro qué clase de Mesías es. Quédate con la pregunta: a partir del capítulo 8 se aclara.",
        },
        {
          title: "¿Qué significa “Hijo del hombre”?",
          text: "Es como Jesús se llama a sí mismo con más frecuencia. La expresión remite a Daniel 7:13-14, donde “un hijo de hombre” viene con las nubes del cielo y recibe de Dios el dominio. A la vez se oye en ella el sentido sencillo de “ser humano”. En Marcos 8:31 y 10:45 se ven los dos lados.",
        },
        {
          title: "¿Por qué los números de los Salmos no coinciden en todas las Biblias?",
          text: "Muchas Biblias católicas siguen la numeración griega y latina, y por eso la mayoría de los salmos llevan un número menos: el Salmo 23 es allí el 22. Además, la Biblia hebrea cuenta el encabezado de un salmo como versículo, a veces como dos. Si buscas un versículo de un salmo, usa la numeración de tu propia traducción.",
        },
        {
          title: "¿Qué hago con un texto que me choca o que no puedo creer?",
          text: "Anótalo y sigue leyendo. Muchos principiantes se atascan en un relato duro o en una frase tajante. No es motivo para dejarlo, sino una buena pregunta para más adelante: para un comentario, un grupo de estudio bíblico o alguien que lleve más tiempo.",
        },
      ],
    },
    {
      id: "valkuilen-eerste-maand",
      heading: "Tropiezos del primer mes",
      body: [
        "Los errores de los principiantes rara vez están en la interpretación. Están en el planteamiento: demasiado, demasiado rápido, demasiado caro. Estos son seis que puedes evitar cuando los conoces.",
      ],
      list: [
        {
          title: "Empezar con un plan de un año",
          text: "Un calendario para leer toda la Biblia en un año pide tres o cuatro capítulos al día y te deja en Levítico hacia febrero. Para el primer mes, un capítulo al día basta.",
        },
        {
          title: "Volver a empezar tras perder un día",
          text: "Si vuelves al día 1 después de una semana perdida, leerás Marcos 1 cinco veces y Marcos 16 nunca. Sigue donde estabas.",
        },
        {
          title: "Buscar enseguida cada palabra desconocida",
          text: "Así nunca llegas al final de un capítulo. Subraya la palabra y busca como mucho una cuando termines.",
        },
        {
          title: "Leer solo los versículos famosos",
          text: "Los versículos conocidos te dan algo a lo que agarrarte, pero no una visión de conjunto. Leer un libro entero seguido muestra dónde encajan y qué los rodea.",
        },
        {
          title: "Querer comprarlo todo primero",
          text: "Una Biblia de estudio, tres comentarios y una aplicación nueva, antes de haber leído un solo capítulo. Empieza con una Biblia y un cuaderno, y busca una herramienta solo cuando tengas una pregunta que la pida.",
        },
        {
          title: "Compararte con los demás",
          text: "En un grupo o en una iglesia puede parecer que todos lo saben todo. Ellos también empezaron un día por el capítulo uno, y la mayoría tiene preguntas que no hace en voz alta.",
        },
      ],
    },
    {
      id: "na-dertig-dagen",
      heading: "Después de los treinta días",
      body: [
        "Al cabo de un mes tienes un hábito, un cuaderno lleno de preguntas y una primera idea de tres tipos de texto bíblico. El siguiente paso es elegir hacia dónde ir: seguir leyendo o profundizar.",
      ],
      list: [
        {
          title: "Seguir leyendo",
          text: "Hechos continúa donde terminan los Evangelios y cuenta lo que pasó después. O lee Lucas, un Evangelio más largo, mientras tienes Marcos fresco: enseguida verás lo que añade Lucas.",
        },
        {
          title: "Elegir un método",
          text: "Si quieres estudiar a fondo un pasaje, elige el método que encaje con tu pregunta: inductivo, temático, de personajes o de palabras. La página sobre métodos de estudio bíblico desarrolla cada uno con un ejemplo.",
        },
        {
          title: "Seguir un estudio guiado",
          text: "En BibleLeap puedes estudiar cualquier capítulo en seis pasos: introducción, contexto bíblico, lectura, profundizar, cuestionario y aplicación. Es gratis y tu progreso se guarda.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "¿Qué libro de la Biblia debería leer primero un principiante?",
      a: "Marcos: dieciséis capítulos cortos, desde el bautismo de Jesús hasta su resurrección, que se terminan en poco más de dos semanas. Si buscas otra cosa, elige según tu pregunta: Génesis 1 a 12 para el comienzo de la historia, los Salmos para la oración y la duda, Santiago para la vida diaria, o Rut y Jonás si tienes poco tiempo.",
    },
    {
      q: "¿Cuánto tiempo pide al día el plan de treinta días?",
      a: "Unos quince minutos: leer un capítulo, responder la pregunta del día y escribir dos frases. Cada séptimo día es de recuperación, así que un día ocupado no tiene por qué romper el plan.",
    },
    {
      q: "¿Qué hago si me salto un día del plan?",
      a: "Sigue donde lo dejaste y usa el día de recuperación del final de la semana. No vuelvas al día 1: si siempre empiezas de nuevo, nunca pasas del primer capítulo.",
    },
    {
      q: "¿Qué traducción uso para este plan?",
      a: "Sirve cualquiera; las referencias de los versículos siguen la numeración de la Reina-Valera. En BibleLeap puedes leer la Reina-Valera 1909, y comparar de vez en cuando, si sabes inglés, con la King James Version o la World English Bible. Donde difieren, suele haber una buena pregunta.",
    },
    {
      q: "¿Puedo hacer el plan con otra persona?",
      a: "Sí, y ayuda a mantenerse. Lean el mismo capítulo el mismo día y envíense sus dos frases. Con comentar las preguntas abiertas una vez por semana basta.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Estudio bíblico: la guía completa",
      description: "Qué es el estudio bíblico y un plan para profundizar de verdad en un capítulo.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Métodos de estudio bíblico",
      description: "Seis métodos para después del primer mes, cada uno con un ejemplo.",
    },
    {
      href: "/bijbelboeken/markus",
      label: "El libro de Marcos",
      description: "Contexto y estructura del libro con el que empieza el plan.",
    },
    {
      href: "/bijbelboeken/psalmen",
      label: "El libro de los Salmos",
      description: "Contexto de los salmos de las semanas tres y cuatro.",
    },
    {
      href: "/bijbelboeken/filippenzen",
      label: "La carta a los Filipenses",
      description: "Contexto de la carta con la que termina el plan.",
    },
    {
      href: "/studies",
      label: "Estudios guiados",
      description: "Estudia cualquier capítulo paso a paso, gratis.",
    },
  ],
};
