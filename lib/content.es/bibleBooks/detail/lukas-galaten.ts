import type { BookDetail } from "../../../content/bibleBooks/types";

/** Lukas t/m Galaten. Page-only content, see BookDetail in ../types. */
export const DETAIL_LUKAS_GALATEN: BookDetail[] = [
  {
    slug: "lukas",
    aboutAnswer:
      "Lucas trata de la vida, la muerte y la resurrección de Jesús, presentadas como un relato cuidadosamente investigado para Teófilo. Muestra cómo Jesús vino a buscar y a salvar lo que se había perdido (19:10), y cómo su salvación llega precisamente a los que estaban fuera.",
    author: {
      answer:
        "El evangelio no nombra a su autor. La iglesia antigua lo atribuye unánimemente a Lucas, el médico y compañero de viaje de Pablo, que también escribió Hechos.",
      detail:
        "Pablo llama a Lucas el médico amado (Colosenses 4:14) y un compañero fiel durante su prisión (2 Timoteo 4:11). Los dos libros están dedicados al mismo Teófilo (Lucas 1:3; Hechos 1:1). Lucas no fue testigo ocular de la vida de Jesús: en su prólogo dice que ha investigado todo con exactitud desde el principio, con quienes lo habían visto desde el comienzo. Que era de origen gentil se deduce a menudo de Colosenses 4:10-14, pero la Biblia no lo dice expresamente.",
    },
    date: {
      answer:
        "Probablemente entre 60 y 90 d. C. Quien fecha Hechos temprano, hacia 62 d. C., sitúa a Lucas poco antes; muchos otros piensan en los años posteriores a la destrucción de Jerusalén en 70 d. C.",
      detail:
        "Lucas escribió para Teófilo, que por el título con que se dirige a él era un hombre distinguido, y así para un público más amplio de cristianos no judíos del mundo grecorromano. Explica costumbres judías, relaciona los hechos con emperadores y gobernadores (2:1-2; 3:1) y muestra que la fe cristiana no es una secta oscura, sino que tiene raíces en una historia comprobable. A creyentes que estaban bajo presión, eso les daba un terreno firme para lo que se les había enseñado (1:4).",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Anuncio y nacimiento",
        text: "Lucas empieza en el templo, con el sacerdote Zacarías, y hace avanzar en paralelo dos nacimientos: el de Juan el Bautista y el de Jesús. María y Zacarías cantan sus alabanzas, los ángeles se aparecen a los pastores en el campo y el anciano Simeón toma al niño en brazos como una luz para los gentiles. El bloque se cierra con Jesús a los doce años, a quien en los negocios de su Padre le conviene estar.",
      },
      {
        range: "3-9",
        chapter: 3,
        title: "Ministerio en Galilea",
        text: "Después del bautismo en el Jordán y la tentación en el desierto, Jesús abre su obra en la sinagoga de Nazaret con unas palabras de Isaías 61. Siguen curaciones, el llamado de Pedro en una pesca milagrosa, el sermón del llano con bienaventuranzas y ayes, y la resurrección del joven de Naín. El bloque termina con la confesión de Pedro y la transfiguración en el monte.",
      },
      {
        range: "9-19",
        chapter: 9,
        title: "El viaje a Jerusalén",
        text: "Desde 9:51 Jesús afirma su rostro para ir a Jerusalén, y durante casi diez capítulos está en camino. Por el camino cuenta las parábolas que solo Lucas conservó, enseña a orar a sus discípulos y advierte contra la avaricia. Publicanos y pecadores buscan estar cerca de él, y en Jericó se hospeda en casa de Zaqueo, que se había subido a un árbol para poder verlo.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "Jerusalén",
        text: "Jesús entra en Jerusalén, llora sobre la ciudad y limpia el templo. En la Pascua instituye la santa cena, ora en el monte de los Olivos, y es traicionado, interrogado y crucificado. En la cruz ora por quienes lo crucifican y promete el paraíso a un malhechor. Después de resucitar abre las Escrituras a dos discípulos y sube al cielo junto a Betania.",
      },
    ],
    themes: [
      {
        title: "Salvación para los perdidos",
        text: "La frase clave está en 19:10: “el Hijo del hombre vino á buscar y á salvar lo que se había perdido”. El capítulo 15 lo desarrolla en tres parábolas sobre algo que se pierde y se vuelve a encontrar, y cada vez el relato termina en alegría, en el cielo y en quien lo encuentra.",
      },
      {
        title: "La oración y el Espíritu Santo",
        text: "Lucas muestra a Jesús orando más que los otros evangelistas: en su bautismo (3:21), antes de escoger a los doce (6:12), en el monte de la transfiguración (9:29) y en el monte de los Olivos (22:41-44). Promete que el Padre da el Espíritu Santo a quienes se lo piden (11:13), una línea que continúa en Hechos.",
      },
      {
        title: "Dinero, bienes y generosidad",
        text: "Ningún evangelista habla tanto de dinero como Lucas. El rico insensato construye graneros más grandes (12:13-21), el hombre rico ignora a Lázaro a su puerta (16:19-31) y el príncipe rico se va triste (18:18-25). En contraste están Zaqueo, que da la mitad de sus bienes (19:8), y la viuda pobre con sus dos blancas (21:1-4).",
      },
    ],
    passages: [
      {
        ref: "Lucas 1-2",
        chapter: 1,
        title: "La historia de la Navidad",
        text: "El anuncio a María, su cántico, el nacimiento en Belén y los ángeles con los pastores: el relato navideño más conocido viene de Lucas.",
      },
      {
        ref: "Lucas 10",
        chapter: 10,
        title: "El buen samaritano",
        text: "Un doctor de la ley pregunta quién es su prójimo y recibe un relato en el que precisamente un samaritano muestra misericordia.",
      },
      {
        ref: "Lucas 15",
        chapter: 15,
        title: "El hijo perdido",
        text: "La oveja perdida, la moneda perdida y el hijo perdido, con un padre que corre al encuentro de su hijo y un hijo mayor que se queda fuera.",
      },
      {
        ref: "Lucas 18",
        chapter: 18,
        title: "El fariseo y el publicano",
        text: "Dos hombres oran en el templo. Uno enumera sus virtudes, el otro se golpea el pecho y solo pide misericordia.",
      },
      {
        ref: "Lucas 19",
        chapter: 19,
        title: "Zaqueo",
        text: "El jefe de los publicanos de Jericó sube a un árbol sicómoro, recibe a Jesús como huésped, y ese día la salvación llega a su casa.",
      },
      {
        ref: "Lucas 24",
        chapter: 24,
        title: "Los caminantes de Emaús",
        text: "Dos discípulos decepcionados, un desconocido que les explica las Escrituras y una comida en la que se les abren los ojos.",
      },
    ],
    inScripture: [
      "Lucas une el Antiguo y el Nuevo Testamento con gran cuidado. El libro empieza en el templo, con personas como Zacarías, Simeón y Ana que esperan la consolación de Israel, y Jesús abre su ministerio con las palabras de Isaías 61. Al final, el Señor resucitado explica que era necesario que se cumpliese todo lo que está escrito de él en la ley de Moisés, en los profetas y en los salmos (24:44).",
      "El evangelio es la primera parte de un díptico: Hechos sigue contando todas las cosas que Jesús comenzó a hacer y a enseñar (Hechos 1:1). La genealogía en Lucas llega hasta Adán (3:38), señal de que este Salvador es para toda la humanidad.",
    ],
    readingTip:
      "Lee Lucas teniendo presente el prólogo (1:1-4): es un relato que quiere dar certeza. Toma la parte central, el viaje a Jerusalén desde 9:51, como un bloque aparte y anota qué parábolas solo están aquí. Cuando termines Lucas, lo mejor es seguir enseguida con Hechos, porque los dos libros se pensaron como una sola obra.",
    related: [
      { slug: "handelingen", reason: "La segunda parte de la misma obra, dedicada al mismo Teófilo." },
      { slug: "mattheus", reason: "Mucho material en común, pero escrito pensando en lectores judíos y en el cumplimiento de los profetas." },
      { slug: "jesaja", reason: "Jesús abre su obra en Nazaret con unas palabras de Isaías 61." },
    ],
  },
  {
    slug: "johannes",
    aboutAnswer:
      "Juan trata de Jesús como el Verbo eterno que se hizo carne, el Hijo de Dios que da la vida. El evangelio cuenta señales, conversaciones y el camino hacia la cruz y la resurrección, para que el lector crea y tenga vida en su nombre (20:31).",
    author: {
      answer:
        "El evangelio no nombra a su autor, pero dice que el testimonio viene del discípulo al que Jesús amaba (21:20-24). La tradición de la iglesia ve en él al apóstol Juan, hijo de Zebedeo.",
      detail:
        "Ireneo, que de niño había oído al anciano Policarpo, escribe a finales del siglo II que Juan, el discípulo del Señor, publicó el evangelio en Éfeso. El discípulo amado está siempre cerca en el libro: en la última cena, junto a la cruz y en el sepulcro vacío. Muchos intérpretes modernos piensan en un círculo de discípulos de Juan que registró su testimonio, o en otro Juan. El final mismo dice que otros respaldan la verdad de sus palabras (21:24).",
    },
    date: {
      answer:
        "Probablemente a finales del siglo I, hacia 90-100 d. C., como el último de los cuatro evangelios. Una minoría de intérpretes lo fecha antes de la destrucción de Jerusalén en 70 d. C.",
      detail:
        "Según la antigua tradición, Juan escribió en Éfeso, para iglesias que probablemente ya conocían los otros evangelios. Eso puede explicar por qué omite muchos relatos conocidos y ofrece material que no está en otro lugar, como las bodas de Caná y la resurrección de Lázaro. Sus lectores vivían en un tiempo en que la ruptura con la sinagoga dolía (9:22), y en que la pregunta de quién es Jesús realmente se planteaba con fuerza también dentro de la iglesia.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Prólogo",
        text: "El evangelio comienza antes de la creación: el Verbo era con Dios y era Dios, y todas las cosas por él fueron hechas. Ese Verbo viene como luz a las tinieblas, los suyos no lo reciben, pero a quienes sí lo reciben les da potestad de ser hijos de Dios. Después Juan el Bautista señala al Cordero de Dios, y siguen los primeros discípulos: Andrés, Pedro, Felipe y Natanael.",
      },
      {
        range: "2-12",
        chapter: 2,
        title: "El libro de las señales",
        text: "Jesús convierte el agua en vino en Caná, limpia el templo y habla de noche con Nicodemo sobre el nuevo nacimiento. Después se alternan señales y largas conversaciones, a menudo en torno a las fiestas judías en Jerusalén, mientras la oposición crece sin parar. Tras la resurrección de Lázaro los principales sacerdotes deciden matar a Jesús. El capítulo 12 concluye con la unción en Betania y la entrada en la ciudad.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "El discurso de despedida",
        text: "La noche antes de su pasión, Jesús lava los pies a sus discípulos y les da un mandamiento nuevo: “Que os améis unos á otros: como os he amado” (13:34). Los prepara para su partida, promete el Espíritu Santo como otro Consolador y habla de permanecer en él. El bloque termina con su oración por sí mismo, por sus discípulos y por todos los que más tarde creerán por la palabra de ellos.",
      },
      {
        range: "18-21",
        chapter: 18,
        title: "Pasión y resurrección",
        text: "Jesús es apresado en un huerto, interrogado por Anás y Caifás, y llevado ante Pilato, que no halla en él ningún delito y aun así lo entrega. En la cruz cuida de su madre y clama: Consumado es. Después de resucitar se aparece a María Magdalena, a los discípulos con las puertas cerradas, a Tomás y, por último, junto al mar de Tiberias.",
      },
    ],
    themes: [
      {
        title: "El Verbo se hizo carne",
        text: "Juan muestra desde el primer versículo quién es Jesús: el Verbo que era Dios y se hizo carne (1:1, 14). A la vez es verdaderamente hombre, que se sienta cansado junto a un pozo (4:6) y llora ante la tumba de Lázaro (11:35). La confesión de Tomás, “¡Señor mío, y Dios mío!” (20:28), es la cumbre del libro.",
      },
      {
        title: "Creer y vivir",
        text: "El verbo griego para creer aparece en Juan casi cien veces, y su meta es la vida: la vida eterna, que empieza ya ahora (3:16; 5:24; 17:3). Quien cree en el Hijo ha pasado de muerte a vida. El libro termina invitando al lector a hacer lo mismo (20:31).",
      },
      {
        title: "Luz y tinieblas",
        text: "El evangelio trabaja con contrastes fuertes: luz y tinieblas, verdad y mentira, arriba y abajo. Nicodemo viene de noche (3:2), Judas sale a la noche (13:30) y Jesús se llama a sí mismo la luz del mundo (8:12). Quien lo sigue no andará en tinieblas, sino que tendrá la luz de la vida.",
      },
    ],
    passages: [
      {
        ref: "Juan 1",
        chapter: 1,
        title: "El Verbo se hizo carne",
        text: "El prólogo: desde el principio hasta el unigénito Hijo, que nos ha dado a conocer al Padre.",
      },
      {
        ref: "Juan 3",
        chapter: 3,
        title: "Jesús y Nicodemo",
        text: "Una conversación nocturna sobre nacer otra vez, que incluye el versículo más conocido de la Biblia, Juan 3:16.",
      },
      {
        ref: "Juan 4",
        chapter: 4,
        title: "La mujer samaritana",
        text: "Junto al pozo de Jacob, Jesús habla con una samaritana del agua viva y de adorar en espíritu y en verdad.",
      },
      {
        ref: "Juan 11",
        chapter: 11,
        title: "La resurrección de Lázaro",
        text: "Yo soy la resurrección y la vida: Jesús llora ante la tumba y, cuatro días después, llama a Lázaro para que salga.",
      },
      {
        ref: "Juan 15",
        chapter: 15,
        title: "La vid y los pámpanos",
        text: "Permanecer en Cristo como fuente de todo fruto, porque sin él los discípulos nada pueden hacer (15:5).",
      },
      {
        ref: "Juan 21",
        chapter: 21,
        title: "Pedro restaurado",
        text: "Junto al mar, Jesús pregunta tres veces a Pedro si lo ama, después de sus tres negaciones, y le confía sus ovejas.",
      },
    ],
    inScripture: [
      "Juan empieza con las mismas palabras que Génesis, en el principio, y muestra que el Dios que creó el mundo viene ahora a habitar entre nosotros en Jesús. Ese habitar, como en una tienda (1:14), recuerda el tabernáculo de Éxodo, y las palabras Yo soy suenan como el nombre que Dios reveló a Moisés (Éxodo 3:14). Jesús es el Cordero que quita el pecado del mundo, y el verdadero pan del cielo, mayor que el maná del desierto (6:31-35).",
      "Dentro del Nuevo Testamento, Juan complementa los otros tres evangelios con largos discursos y con sucesos en Judea. Las cartas de Juan hablan el mismo lenguaje de luz, amor y permanecer, y Apocalipsis llama también a Cristo el Verbo de Dios (Apocalipsis 19:13).",
    ],
    readingTip:
      "Lee Juan con un lápiz a mano y marca las señales y las frases Yo soy; juntas forman el esqueleto del libro. Dedica más tiempo al discurso de despedida (13-17), a ser posible de una sentada, porque es una sola conversación. Si buscas un evangelio para leer con alguien que tiene preguntas sobre la fe, este es una buena elección, justamente por 20:31.",
    related: [
      { slug: "1-johannes", reason: "El mismo lenguaje de luz, amor y permanecer, aplicado a la vida en la iglesia." },
      { slug: "genesis", reason: "Juan 1 empieza con las mismas palabras que Génesis 1: en el principio." },
      { slug: "exodus", reason: "Pascua, maná y tabernáculo vuelven en Juan en la persona de Jesús." },
    ],
  },
  {
    slug: "handelingen",
    aboutAnswer:
      "Hechos trata de cómo el Cristo resucitado edifica su iglesia por el Espíritu Santo: desde un grupo pequeño en Jerusalén hasta iglesias en todo el imperio romano. Pedro y Pablo son los protagonistas, pero el libro muestra sobre todo cómo se extiende la Palabra.",
    author: {
      answer:
        "Hechos no nombra a su autor, pero, como el evangelio de Lucas, está dirigido a Teófilo. La iglesia antigua atribuye los dos libros a Lucas, médico y compañero de viaje de Pablo.",
      detail:
        "En algunos lugares el relato pasa de repente de ellos a nosotros, por ejemplo desde 16:10 y durante el viaje a Roma (27-28). Tradicionalmente estas secciones en primera persona se leen como los momentos en que el autor mismo viajaba con Pablo, lo que encaja bien con Lucas. Algunos críticos ven en ellas un recurso literario o un diario de viaje incorporado. Que el autor era un historiador cuidadoso se ve en los muchos detalles acertados sobre lugares, títulos y gobernantes.",
    },
    date: {
      answer:
        "Probablemente entre 62 y 90 d. C. Como el libro termina con Pablo dos años preso en Roma, muchos intérpretes lo fechan hacia 62 d. C.; otros piensan en los años ochenta.",
      detail:
        "El relato abarca unos treinta años, desde la ascensión de Jesús hasta la prisión de Pablo en Roma a comienzos de los años sesenta. Transcurre en el imperio romano, con sus caminos, puertos, gobernadores y derecho imperial, que al evangelio le dio espacio y también le puso obstáculos. Lucas muestra varias veces que los gobernantes romanos no encuentran culpa en los cristianos, desde Galión en Corinto hasta Festo y el rey Agripa. Para lectores que se enfrentaban a la desconfianza, era un testimonio importante.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Jerusalén",
        text: "Después de cuarenta días Jesús sube al cielo y promete el poder del Espíritu Santo. En Pentecostés el Espíritu es derramado, Pedro predica y en un solo día se añaden unas tres mil personas. La joven iglesia comparte sus bienes, pero conoce también el engaño, con Ananías y Safira, y el desacuerdo sobre el cuidado de las viudas. El bloque termina con el discurso y el apedreamiento de Esteban.",
      },
      {
        range: "8-12",
        chapter: 8,
        title: "Judea y Samaria",
        text: "La persecución tras la muerte de Esteban dispersa a los creyentes, y así precisamente avanza la Palabra. Felipe predica en Samaria y bautiza a un eunuco etíope. A Saulo, el perseguidor, el Señor resucitado mismo lo detiene camino de Damasco. Pedro aprende en Jope y Cesarea que Dios también recibe a los gentiles, y en Antioquía los discípulos son llamados cristianos por primera vez.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "Los viajes misioneros",
        text: "Desde Antioquía son enviados Bernabé y Saulo, y Pablo recorre una y otra vez Asia Menor y Grecia. En todas partes se ve un patrón parecido: primero la sinagoga, luego los gentiles, y después conversión, oposición y una iglesia nueva. Entretanto los apóstoles y ancianos deciden en Jerusalén sobre la circuncisión. En Atenas Pablo habla en el Areópago, y en Éfeso permanece unos tres años.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "Hacia Roma",
        text: "En Jerusalén Pablo está a punto de ser linchado en el templo y lo rescatan soldados romanos. Siguen años de prisión en Cesarea, discursos de defensa ante Félix, Festo y el rey Agripa, y por último la apelación al emperador. El viaje por mar a Roma termina en un naufragio junto a la isla de Melita, en el que nadie muere. En Roma, Pablo recibe en su casa alquilada a todos los que quieren oírlo.",
      },
    ],
    themes: [
      {
        title: "El Espíritu Santo como fuerza impulsora",
        text: "El libro podría llamarse también los hechos del Espíritu Santo. El Espíritu desciende en Pentecostés (2), pero también en Samaria (8), en casa de Cornelio (10) y en Éfeso (19). Aparta a Bernabé y a Saulo para la obra (13:2) y a veces impide a Pablo ir a algún lugar (16:6-7).",
      },
      {
        title: "La Palabra crece",
        text: "Lucas resume una y otra vez el relato con frases breves: la palabra de Dios crecía y se multiplicaba (6:7; 12:24; 19:20). En el centro no están los apóstoles, sino el evangelio que se abre camino, a través de cárceles, persecución y naufragio.",
      },
      {
        title: "Testigos del Señor resucitado",
        text: "Los apóstoles se presentan una y otra vez como testigos de la resurrección (2:32; 3:15; 10:39-41). Sus predicaciones no giran en primer lugar en torno a la moral, sino a un acontecimiento: Dios ha resucitado a Jesús, el crucificado, y lo ha hecho Señor y Cristo (2:36).",
      },
    ],
    passages: [
      {
        ref: "Hechos 2",
        chapter: 2,
        title: "Pentecostés",
        text: "El Espíritu es derramado, los apóstoles hablan en otras lenguas y Pedro predica sobre Jesús crucificado y resucitado.",
      },
      {
        ref: "Hechos 7",
        chapter: 7,
        title: "El discurso de Esteban",
        text: "Un recorrido por la historia de Israel que desemboca en el primer martirio, con Saulo como espectador.",
      },
      {
        ref: "Hechos 9",
        chapter: 9,
        title: "La conversión de Saulo",
        text: "Una luz del cielo en el camino a Damasco convierte al perseguidor en un instrumento escogido.",
      },
      {
        ref: "Hechos 10",
        chapter: 10,
        title: "Pedro y Cornelio",
        text: "Una visión de un lienzo con animales inmundos, y un centurión romano que recibe el Espíritu Santo con su casa.",
      },
      {
        ref: "Hechos 17",
        chapter: 17,
        title: "Pablo en Atenas",
        text: "Junto al altar al Dios no conocido, Pablo anuncia al Creador, que no está lejos de cada uno de nosotros.",
      },
      {
        ref: "Hechos 27",
        chapter: 27,
        title: "El naufragio",
        text: "Una tempestad de catorce días, un preso que anima a la tripulación y la salvación de todos los que iban a bordo.",
      },
    ],
    inScripture: [
      "Hechos es el puente entre los evangelios y las cartas. Muestra cómo nacieron las iglesias a las que Pablo escribió después, en Filipos, Tesalónica, Corinto y Éfeso, y así ofrece el trasfondo para leer desde Romanos hasta Filemón. A la vez enlaza con el Antiguo Testamento: Pedro lee Pentecostés como el cumplimiento de Joel 2, y Santiago ve en la entrada de los gentiles la restauración de la habitación caída de David, de Amós 9.",
      "El libro no termina con la muerte de Pablo, sino con una puerta abierta: el reino de Dios se anuncia con toda libertad. Así apunta más allá de su última página, hacia una iglesia que transmite el testimonio de Cristo hasta lo último de la tierra.",
    ],
    readingTip:
      "Ten a mano al leer un mapa del Mediterráneo oriental; Hechos es un relato de viajes, y mucho se aclara cuando ves las distancias. Lee juntas las predicaciones de los capítulos 2, 13 y 17 y compara cómo se presenta el evangelio a judíos y a gentiles. En cada ciudad nueva, lee también la carta que Pablo escribió después a esa iglesia.",
    related: [
      { slug: "lukas", reason: "La primera parte de la misma obra, sobre la vida de Jesús." },
      { slug: "romeinen", reason: "La carta a la iglesia de la ciudad donde termina Hechos." },
      { slug: "galaten", reason: "El relato del propio Pablo sobre su llamado y la lucha por la circuncisión." },
    ],
  },
  {
    slug: "romeinen",
    aboutAnswer:
      "Romanos trata del evangelio de Jesucristo como poder de Dios para salvación: todos son culpables, pero quien cree es justificado por gracia. Pablo explica lo que eso significa para la vida nueva, para Israel y para la convivencia en la iglesia.",
    author: {
      answer:
        "Pablo. En el primer versículo se presenta como remitente, y prácticamente nadie duda de que escribió la carta.",
      detail:
        "Pablo era un fariseo de Tarso que primero persiguió a la iglesia y, tras su encuentro con Cristo, llegó a ser apóstol de los gentiles. Al final saluda Tercio, que puso la carta por escrito (16:22), y Pablo menciona a su anfitrión Gayo. Casi no hay discusión sobre la autenticidad de la carta. Sí se ha debatido si el capítulo 16, con su larga lista de saludos, formaba parte de ella desde el principio; la mayoría de los intérpretes cree que sí.",
    },
    date: {
      answer:
        "Probablemente en el invierno de 56-57 d. C., en Corinto, al final del tercer viaje misionero de Pablo y poco antes de viajar a Jerusalén con la colecta.",
      detail:
        "Pablo había predicado el evangelio desde Jerusalén hasta Ilírico y quería seguir hasta España pasando por Roma (15:19-24). Primero llevó las ofrendas de Macedonia y Acaya a los pobres de Jerusalén (15:25-26). La iglesia de Roma estaba formada por creyentes judíos y gentiles. El emperador Claudio había expulsado a los judíos de Roma hacia 49 d. C. (Hechos 18:2), y tras su regreso los dos grupos tuvieron que volver a convivir. Eso ayuda a explicar por qué la carta presta tanta atención al judío y al griego.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Todos culpables",
        text: "Pablo se presenta como siervo de Jesucristo y menciona el evangelio del que no se avergüenza. Luego muestra que los gentiles conocen a Dios por la creación pero no lo honran, y que los judíos tienen la ley pero no la cumplen. Concluye con una serie de citas de los Salmos e Isaías: “No hay justo, ni aun uno” (3:10).",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Justificación",
        text: "Desde 3:21 suena el mas ahora: una justicia de Dios aparte de la ley, dada por la fe en Jesucristo, a quien Dios ha propuesto como propiciación. El capítulo 4 muestra con Abraham y David que no es una doctrina nueva. El capítulo 5 describe los frutos: paz con Dios, una esperanza que no avergüenza y Cristo como nueva cabeza frente a Adán.",
      },
      {
        range: "6-8",
        chapter: 6,
        title: "Vida por el Espíritu",
        text: "¿Debemos entonces perseverar en pecado para que la gracia crezca? Pablo responde con el bautismo: quien ha muerto con Cristo vive para Dios. El capítulo 7 describe la lucha dolorosa de quien quiere el bien pero hace el mal. El capítulo 8 se abre con la certeza de que ninguna condenación hay para los que están en Cristo Jesús, y termina en un canto al amor inquebrantable de Dios.",
      },
      {
        range: "9-11",
        chapter: 9,
        title: "Israel",
        text: "Pablo siente gran tristeza por sus compatriotas que rechazan a Cristo. Muestra que la palabra de Dios no ha fallado, porque Dios elige libremente, pero también que Israel es responsable de su incredulidad. Dios no ha desechado a su pueblo: hay un remanente, y Pablo dice que todo Israel será salvo (11:26), un texto sobre el que los intérpretes piensan de distintas maneras. El bloque termina en adoración.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "La fe vivida",
        text: "Por las misericordias de Dios, Pablo pide a los creyentes que presenten sus cuerpos en sacrificio vivo. Habla de la diversidad de dones, del amor que vence el mal con el bien, de la sumisión a las autoridades y de la paciencia con el débil en la fe. Después de sus planes de viaje viene una larga lista de nombres, con un número llamativo de mujeres que servían en la iglesia.",
      },
    ],
    themes: [
      {
        title: "Justificación por la fe",
        text: "El corazón de la carta es que nadie es justificado por las obras de la ley, sino por la fe en Cristo, por gracia (3:24-28). Dios cuenta la justicia, como hizo con Abraham (4:3). Esta enseñanza se redescubrió en la Reforma y desde entonces está en el centro de las iglesias protestantes.",
      },
      {
        title: "Seguridad en Cristo",
        text: "El capítulo 8 está entre los más consoladores de la Biblia. El Espíritu da testimonio a nuestro espíritu de que somos hijos de Dios (8:16), todas las cosas ayudan a bien a los que aman a Dios (8:28), y nada puede separarnos de su amor en Cristo Jesús (8:38-39).",
      },
      {
        title: "Una sola iglesia de judíos y gentiles",
        text: "Pablo escribe una y otra vez del judío primeramente y también del griego (1:16; 2:9-10). Advierte a los creyentes gentiles que no se jacten contra las ramas naturales del olivo (11:18), y llama a ambos grupos a recibirse unos a otros, como Cristo los ha recibido (15:7).",
      },
    ],
    passages: [
      {
        ref: "Romanos 1",
        chapter: 1,
        title: "No me avergüenzo",
        text: "Pablo no se avergüenza del evangelio, porque en él se descubre la justicia de Dios de fe en fe (1:16-17).",
      },
      {
        ref: "Romanos 3",
        chapter: 3,
        title: "Todos pecaron",
        text: "El diagnóstico y el remedio en un solo capítulo: no hay justo, pero Dios justifica gratuitamente por la redención que es en Cristo Jesús.",
      },
      {
        ref: "Romanos 5",
        chapter: 5,
        title: "Adán y Cristo",
        text: "Por un hombre entró el pecado en el mundo, y por un solo Hombre vienen la gracia y la vida.",
      },
      {
        ref: "Romanos 8",
        chapter: 8,
        title: "Nada nos puede separar",
        text: "De la vida por el Espíritu al canto de que ni la muerte ni la vida nos pueden apartar del amor de Dios.",
      },
      {
        ref: "Romanos 12",
        chapter: 12,
        title: "Un sacrificio vivo",
        text: "“No os conforméis á este siglo; mas reformaos por la renovación de vuestro entendimiento” (12:2).",
      },
    ],
    inScripture: [
      "Romanos está lleno del Antiguo Testamento; Pablo lo cita decenas de veces. Su texto clave viene de Habacuc 2:4, el justo vivirá por la fe (1:17), y su testigo principal es Abraham, de Génesis 15. Así muestra que el evangelio no rompe con la Escritura, sino que la cumple.",
      "En la historia de la iglesia ninguna carta ha tenido más influencia. Agustín se convirtió con Romanos 13, Lutero encontró en 1:17 la llave del evangelio, y el Catecismo de Heidelberg, con sus tres partes de miseria, redención y gratitud, sigue la misma línea que esta carta. Gálatas trata los mismos temas de forma más breve y encendida.",
    ],
    readingTip:
      "No leas Romanos de una vez, sino en cinco etapas según la estructura de arriba, y después de cada una resume el argumento en unas frases. Fíjate en las preguntas que Pablo se hace a sí mismo, como qué pues diremos; ahí su razonamiento da un giro nuevo. Si te resulta pesado, empieza por los capítulos 5 a 8.",
    related: [
      { slug: "galaten", reason: "El mismo mensaje de justificación por la fe, más breve y combativo." },
      { slug: "genesis", reason: "Abraham, en quien Pablo se apoya en el capítulo 4, y Adán, del capítulo 5." },
      { slug: "habakuk", reason: "La fuente del texto clave de Pablo: el justo vivirá por su fe." },
    ],
  },
  {
    slug: "1-corinthiers",
    aboutAnswer:
      "1 Corintios trata de una iglesia con muchos dones pero dividida, que lucha con el orgullo, la sexualidad, el culto y las dudas sobre la resurrección. Pablo responde a sus preguntas una por una desde la cruz de Cristo y el amor que debe sostener a la iglesia.",
    author: {
      answer:
        "Pablo, que había fundado él mismo la iglesia de Corinto. Escribe junto con Sóstenes, pero en la carta habla sobre todo en primera persona. Casi no hay dudas sobre su autoría.",
      detail:
        "Pablo había trabajado año y medio en Corinto durante su segundo viaje misionero (Hechos 18:11). Sóstenes es quizá el mismo jefe de la sinagoga que es golpeado en Hechos 18:17, pero no es seguro. La carta se refiere a una carta anterior de Pablo (5:9) y a preguntas que los corintios le habían hecho por escrito (7:1). Al final Pablo escribe el saludo de su propia mano (16:21).",
    },
    date: {
      answer:
        "Probablemente hacia 54-55 d. C., desde Éfeso, durante el tercer viaje misionero de Pablo. Pensaba quedarse allí hasta Pentecostés (16:8).",
      detail:
        "Corinto era una colonia romana, reconstruida en 44 a. C., con dos puertos y una población venida de todas partes. El comercio, la riqueza, la filosofía y una variopinta colección de templos marcaban la ciudad. Pablo supo de las contiendas por los de Cloé (1:11) y recibió la visita de Estéfanas, Fortunato y Acaico (16:17). La iglesia estaba formada sobre todo por gente sin prestigio (1:26), junto con algunos acomodados, como Crispo y Gayo (1:14).",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Divisiones",
        text: "La iglesia se parte en grupitos que se nombran por Pablo, Apolos, Cefas o Cristo. Pablo pone delante la cruz, que a los ojos del mundo es locura y debilidad, pero resulta ser el poder y la sabiduría de Dios. Los maestros son solo servidores: uno planta, otro riega, pero Dios da el crecimiento. Quien edifica debe hacerlo sobre el único fundamento, Jesucristo.",
      },
      {
        range: "5-7",
        chapter: 5,
        title: "Moral y matrimonio",
        text: "Un hombre vive con la mujer de su padre y la iglesia no interviene; Pablo exige disciplina. Los hermanos se llevan unos a otros ante jueces paganos. Pablo recuerda que su cuerpo es templo del Espíritu Santo y que han sido comprados por precio. En el capítulo 7 responde preguntas sobre el matrimonio, la separación y quedarse soltero, dejando espacio para el don de cada uno.",
      },
      {
        range: "8-11",
        chapter: 8,
        title: "Libertad y reunión",
        text: "¿Puede un cristiano comer carne sacrificada a los ídolos? Pablo responde que el conocimiento hincha pero el amor edifica, y que la libertad debe ceder ante la conciencia de un hermano más débil. Él mismo da ejemplo renunciando a su derecho a ser sostenido. Después trata el orden en las reuniones y la celebración de la cena, con las palabras de institución que había recibido del Señor.",
      },
      {
        range: "12-14",
        chapter: 12,
        title: "Los dones",
        text: "Hay diversidad de dones, pero el Espíritu es el mismo. Así como un cuerpo tiene muchos miembros que se necesitan, así es la iglesia de Cristo. Luego Pablo muestra un camino más excelente: el amor, sin el cual aun los dones más grandes nada son. El capítulo 14 lo aplica a la reunión: la profecía y las lenguas deben servir para edificar a todos.",
      },
      {
        range: "15-16",
        chapter: 15,
        title: "La resurrección",
        text: "Pablo da una de las listas más antiguas de testigos del Señor resucitado: Cefas, los doce, más de quinientos hermanos, Santiago y, al último, él mismo. Si Cristo no resucitó, la fe es vana. Pero ha resucitado como primicias, y los que son suyos recibirán un cuerpo incorruptible. La carta concluye con la colecta para Jerusalén, planes de viaje y saludos.",
      },
    ],
    themes: [
      {
        title: "La palabra de la cruz",
        text: "Pablo lo mide todo por Cristo crucificado. Los judíos piden señales y los griegos buscan sabiduría, pero él predica a Cristo crucificado (1:22-23). Con eso desaparece toda jactancia por la propia sabiduría, el linaje o la elocuencia. El que se gloría, gloríese en el Señor (1:31).",
      },
      {
        title: "Un cuerpo, muchos miembros",
        text: "La iglesia es el cuerpo de Cristo (12:27). Ningún miembro puede decir que no necesita a los otros, y los miembros que parecen más débiles son precisamente necesarios (12:22). Eso toca todo en la carta: las divisiones, los pleitos, la cena y el uso de los dones.",
      },
      {
        title: "La resurrección del cuerpo",
        text: "Muchos griegos consideraban el cuerpo menos importante que el alma. Pablo enseña otra cosa: el cuerpo es para el Señor (6:13), y la resurrección de Cristo es las primicias de la resurrección corporal de todos los suyos (15:20-23). Por eso el trabajo en el Señor nunca es en vano (15:58).",
      },
    ],
    passages: [
      {
        ref: "1 Corintios 1",
        chapter: 1,
        title: "La locura de la cruz",
        text: "La palabra de la cruz es locura para los que se pierden, pero poder de Dios para los que se salvan.",
      },
      {
        ref: "1 Corintios 11",
        chapter: 11,
        title: "La institución de la cena",
        text: "Pablo transmite lo que recibió del Señor: el pan y la copa en memoria de él, y un llamado a examinarse.",
      },
      {
        ref: "1 Corintios 12",
        chapter: 12,
        title: "El cuerpo de Cristo",
        text: "Muchos miembros y un solo cuerpo: el pie, la mano, el ojo y el oído se necesitan todos.",
      },
      {
        ref: "1 Corintios 13",
        chapter: 13,
        title: "El canto al amor",
        text: "“La caridad es sufrida, es benigna”; permanecen la fe, la esperanza y el amor, “empero la mayor de ellas es la caridad”.",
      },
      {
        ref: "1 Corintios 15",
        chapter: 15,
        title: "Cristo ha resucitado",
        text: "El razonamiento más extenso sobre la resurrección, que termina con la pregunta triunfante: muerte, ¿dónde está tu aguijón?",
      },
    ],
    inScripture: [
      "1 Corintios vuelve a menudo al Antiguo Testamento. El camino de Israel por el desierto sirve de advertencia a la iglesia (10:1-11), Cristo es llamado nuestra Pascua (5:7), y que Dios destruya la sabiduría de los sabios es una palabra de Isaías 29:14 (1:19). Adán y Cristo están también aquí frente a frente (15:22, 45).",
      "La carta enlaza con Hechos 18, donde se describe la fundación de la iglesia, y continúa en 2 Corintios. El pasaje de la cena en el capítulo 11 es una de las descripciones más antiguas de la celebración, y el capítulo 15 contiene una de las confesiones de fe más antiguas: Cristo murió por nuestros pecados, fue sepultado y resucitó conforme a las Escrituras.",
    ],
    readingTip:
      "Lee 1 Corintios como respuesta a una carta que tú no tienes: en cada tema nuevo busca la pregunta o el problema que hay detrás, a menudo introducido con cuanto a (7:1; 8:1; 12:1; 16:1). Lee el capítulo 13 en su contexto, entre el 12 y el 14. Y guarda el capítulo 15 para un momento tranquilo: es una de las bases de consuelo más fuertes del Nuevo Testamento.",
    related: [
      { slug: "2-corinthiers", reason: "La continuación: la misma iglesia, una relación herida y fuerza en la debilidad." },
      { slug: "handelingen", reason: "El capítulo 18 cuenta cómo Pablo fundó la iglesia de Corinto." },
      { slug: "romeinen", reason: "Escrita desde Corinto, con la misma imagen de un cuerpo y muchos miembros." },
    ],
  },
  {
    slug: "2-corinthiers",
    aboutAnswer:
      "2 Corintios trata del ministerio de Pablo en un tiempo de tensión con la iglesia de Corinto. Defiende su apostolado no con logros impresionantes sino con sus sufrimientos, habla de la reconciliación en Cristo y llama a la generosidad con los pobres de Jerusalén.",
    author: {
      answer:
        "Pablo, con Timoteo como coautor del saludo. Casi no se duda de que Pablo es el autor; la carta es precisamente una de las más personales.",
      detail:
        "La carta deja ver una historia previa agitada. Después de 1 Corintios, Pablo hizo una visita intermedia dolorosa (2:1) y escribió una carta con muchas lágrimas (2:4). Más tarde Tito trajo buenas noticias sobre la iglesia (7:6-7). Como el tono cambia mucho después del capítulo 9, algunos intérpretes piensan que los capítulos 10-13 eran al principio una carta aparte. Otros explican el cambio por nuevas noticias o por los distintos grupos de la iglesia.",
    },
    date: {
      answer:
        "Probablemente en 55-56 d. C., desde Macedonia, unos meses después de 1 Corintios y poco antes de la última visita de Pablo a Corinto.",
      detail:
        "Pablo venía de un tiempo duro en Asia, en el que dudó de seguir con vida (1:8). En Troas no tuvo reposo porque no estaba Tito, y solo en Macedonia supo que la iglesia volvía a él (2:12-13; 7:5-7). Mientras tanto habían llegado a Corinto maestros itinerantes que se apoyaban en su origen judío, su elocuencia y sus cartas de recomendación (3:1; 11:22). Con ese trasfondo Pablo escribe esta carta.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Ministerio y reconciliación",
        text: "Pablo explica por qué cambió sus planes de viaje y pide perdonar al hombre que antes había causado tristeza. Luego describe el ministerio del nuevo pacto, más glorioso que el de Moisés. Habla del anhelo de la habitación celestial, del amor de Cristo que lo constriñe y de Dios, que reconcilió consigo al mundo. El capítulo 7 termina con alegría por el arrepentimiento de la iglesia.",
      },
      {
        range: "8-9",
        chapter: 8,
        title: "La colecta",
        text: "Las iglesias de Macedonia dieron generosamente desde una profunda pobreza, incluso más allá de sus fuerzas. Pablo las pone como ejemplo y señala a Cristo, que por amor de nosotros se hizo pobre, siendo rico. Envía por delante a Tito y a dos hermanos para preparar la ofrenda, de modo que todo se haga honradamente. El que siembra escasamente, también segará escasamente, y Dios ama al dador alegre.",
      },
      {
        range: "10-13",
        chapter: 10,
        title: "Defensa",
        text: "El tono se vuelve áspero. Frente a maestros que presumen de su origen y elocuencia, Pablo enumera lo que ha sufrido por Cristo. Cuenta también que fue arrebatado al tercer cielo, pero prefiere gloriarse en sus debilidades. La carta termina con una advertencia ante su próxima, tercera visita, y con la bendición de la gracia, el amor y la comunión del Dios trino.",
      },
    ],
    themes: [
      {
        title: "Fuerza en la debilidad",
        text: "Los adversarios de Pablo buscan impresionar; Pablo señala su debilidad. El poder de Dios se perfecciona en la flaqueza (12:9), y por eso puede decir que cuando es flaco, entonces es poderoso (12:10). El tesoro del evangelio está en vasos de barro, para que el poder sea de Dios y no de nosotros (4:7).",
      },
      {
        title: "Reconciliación",
        text: "“Dios estaba en Cristo reconciliando el mundo á sí” (5:19). El que está en Cristo es nueva criatura (5:17), y los apóstoles son embajadores que ruegan: “Reconciliaos con Dios” (5:20). El fundamento está en 5:21: “Al que no conoció pecado, hizo pecado por nosotros”.",
      },
      {
        title: "Consuelo en el sufrimiento",
        text: "La carta se abre con Dios como Padre de misericordias y Dios de toda consolación, que nos consuela en todas nuestras tribulaciones (1:3-4). Quien ha sido consolado puede consolar a otros. El sufrimiento que Pablo describe no es una vergüenza, sino parte de su servicio, y la esperanza de la gloria hace leve la tribulación (4:17).",
      },
    ],
    passages: [
      {
        ref: "2 Corintios 4",
        chapter: 4,
        title: "Tesoro en vasos de barro",
        text: "Atribulados en todo, mas no angustiados; en apuros, mas no desesperados: el poder es de Dios.",
      },
      {
        ref: "2 Corintios 5",
        chapter: 5,
        title: "Una nueva criatura",
        text: "Las cosas viejas pasaron: el corazón del mensaje de Pablo sobre la reconciliación con Dios.",
      },
      {
        ref: "2 Corintios 8-9",
        chapter: 8,
        title: "El dador alegre",
        text: "El ejemplo de Cristo, que se hizo pobre, y la promesa de que Dios puede hacer abundar toda gracia.",
      },
      {
        ref: "2 Corintios 11",
        chapter: 11,
        title: "La lista de sufrimientos de Pablo",
        text: "Cárceles, azotes, un apedreamiento y naufragios: la gloria de un apóstol que enumera sus flaquezas.",
      },
      {
        ref: "2 Corintios 12",
        chapter: 12,
        title: "El aguijón en la carne",
        text: "Tres veces pide Pablo ser librado, y la respuesta es que la gracia de Dios le basta.",
      },
    ],
    inScripture: [
      "En el capítulo 3 Pablo pone el nuevo pacto junto al pacto del Sinaí. Piensa en Moisés, cuyo rostro resplandecía y que llevaba un velo (Éxodo 34:29-35), y en la promesa de Jeremías 31 y Ezequiel 36 de que Dios escribiría su ley en el corazón. Al hablar de la colecta cita el maná de Éxodo 16: el que recogió mucho no tuvo más (8:15).",
      "La carta muestra lo que significa para un siervo del evangelio seguir al Cristo crucificado. Quien lee Hechos 18-20 ve la ruta exterior del viaje; aquí se lee lo que pasaba por dentro. La bendición final es uno de los lugares más claros donde se nombran juntos el Padre, el Hijo y el Espíritu Santo.",
    ],
    readingTip:
      "Lee primero 1 Corintios y Hechos 18-20; así entenderás la tensión que resuena en esta carta. Después lee 2 Corintios como una carta personal, atendiendo a las emociones: alegría, preocupación, ironía y ternura se alternan. Lee los capítulos 10-13 aparte y fíjate en cómo Pablo tiene que gloriarse en contra de su voluntad.",
    related: [
      { slug: "1-corinthiers", reason: "La carta anterior a la misma iglesia, con los problemas sobre los que esta se apoya." },
      { slug: "exodus", reason: "Moisés con el rostro resplandeciente y el velo, a lo que mira el capítulo 3." },
      { slug: "filippenzen", reason: "Otra carta personal sobre el gozo y la fuerza en medio del sufrimiento." },
    ],
  },
  {
    slug: "galaten",
    aboutAnswer:
      "Gálatas trata de si los cristianos gentiles deben guardar la ley de Moisés para pertenecer al pueblo de Dios. Pablo responde con fuerza que una persona es justificada solo por la fe en Cristo, y que esa libertad se expresa en amor y en una vida por el Espíritu.",
    author: {
      answer:
        "Pablo. Se presenta como remitente y cuenta con detalle su propio llamado; su autoría se acepta de forma casi general.",
      detail:
        "La carta es de Pablo y de todos los hermanos que estaban con él (1:2), y va dirigida a las iglesias de Galacia. Al final Pablo mismo toma la pluma (6:11). Recuerda a sus lectores cómo llegó a ellos estando enfermo y con cuánto cariño lo recibieron entonces, como a un ángel de Dios (4:13-14). Ese vínculo personal hace aún mayor su decepción por el cambio de rumbo.",
    },
    date: {
      answer:
        "Probablemente entre 48 y 55 d. C. Quien piensa en las iglesias del sur de Galacia suele fechar la carta hacia 48-49 d. C., antes de la reunión de Jerusalén; quien piensa en el norte llega a mediados de los años cincuenta.",
      detail:
        "Galacia era una provincia romana en la actual Turquía. Según la opinión del sur, se trata de las ciudades de Antioquía de Pisidia, Iconio, Listra y Derbe, donde Pablo y Bernabé fundaron iglesias en el primer viaje misionero (Hechos 13-14). Poco después de irse Pablo llegaron maestros que decían que los creyentes gentiles debían circuncidarse y guardar la ley. Así quedó planteada la pregunta de quién pertenece al pueblo de Dios, y sobre qué base.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "No hay otro evangelio",
        text: "Pablo pronuncia un anatema sobre cualquiera que traiga otro evangelio, aunque fuera un ángel del cielo. Muestra que no recibió su evangelio de hombres, sino por revelación de Jesucristo. Los apóstoles de Jerusalén reconocieron su llamado, y cuando Pedro en Antioquía se retrajo de comer con los gentiles, Pablo se lo reprochó abiertamente.",
      },
      {
        range: "3-4",
        chapter: 3,
        title: "Fe y ley",
        text: "¿Recibieron los gálatas el Espíritu por las obras de la ley o por el oír de la fe? Pablo señala a Abraham, cuya fe le fue contada por justicia, y a Cristo, que cargó la maldición de la ley al ser colgado en un madero. La ley vino cuatrocientos treinta años después y no puede anular la promesa. Quien cree ya no es siervo, sino hijo y heredero.",
      },
      {
        range: "5-6",
        chapter: 5,
        title: "Libertad",
        text: "Cristo nos hizo libres, y por eso los gálatas no deben someterse otra vez a un yugo de servidumbre. Pero la libertad no es permiso para la carne: quien vive en el Espíritu también debe andar en el Espíritu. Pablo llama a restaurar con mansedumbre al que cae y a hacer bien a todos, sobre todo a los de la familia de la fe. Termina gloriándose solo en la cruz.",
      },
    ],
    themes: [
      {
        title: "Justificación solo por la fe",
        text: "En 2:16 está el núcleo: nadie es justificado por hacer lo que pide la ley, sino por creer en Jesucristo. Pablo lo considera tan esencial que hasta reprende a Pedro por ello. Quien añade algo a Cristo como condición, según él, desecha la gracia (2:21; 5:4).",
      },
      {
        title: "Hijos y herederos",
        text: "Venido el cumplimiento del tiempo, Dios envió a su Hijo, nacido de mujer, para darnos la adopción de hijos (4:4-5). El Espíritu clama en nuestros corazones: Abba, Padre. Así, todo el que cree pertenece a la descendencia de Abraham, sin distinción entre judío y griego, siervo y libre, varón y mujer (3:28-29).",
      },
      {
        title: "El fruto del Espíritu",
        text: "La libertad en Cristo no lleva al desenfreno, sino a una vida nueva. Pablo contrapone las obras de la carne, como pleitos, envidias y borracheras, al fruto del Espíritu en nueve partes: amor, gozo, paz, tolerancia, benignidad, bondad, fe, mansedumbre y templanza (5:22-23). Toda la ley se cumple en el mandamiento de amar al prójimo como a uno mismo (5:14).",
      },
    ],
    passages: [
      {
        ref: "Gálatas 1",
        chapter: 1,
        title: "No hay otro evangelio",
        text: "Un comienzo inusualmente duro: quien anuncia un evangelio distinto del evangelio de Cristo cae bajo anatema.",
      },
      {
        ref: "Gálatas 2",
        chapter: 2,
        title: "Crucificado con Cristo",
        text: "Pablo reprende a Pedro en Antioquía y escribe: “vivo, no ya yo, mas vive Cristo en mí” (2:20).",
      },
      {
        ref: "Gálatas 3",
        chapter: 3,
        title: "Abraham y la promesa",
        text: "El justo por la fe vivirá, y la ley fue un ayo para llevar a Cristo.",
      },
      {
        ref: "Gálatas 4",
        chapter: 4,
        title: "Agar y Sara",
        text: "Una alegoría sobre dos mujeres y dos pactos: la sierva y la libre, el Sinaí y la Jerusalén de arriba.",
      },
      {
        ref: "Gálatas 5",
        chapter: 5,
        title: "Firmes en la libertad",
        text: "Anda en el Espíritu: el fruto contra el que no hay ley, frente a las obras de la carne.",
      },
      {
        ref: "Gálatas 6",
        chapter: 6,
        title: "Llevar las cargas de otros",
        text: "Así se cumple la ley de Cristo; y todo lo que el hombre siembre, eso también segará.",
      },
    ],
    inScripture: [
      "Gálatas se apoya mucho en Génesis. Pablo cita la promesa a Abraham de que en él serán benditas todas las naciones (3:8), señala su fe según Génesis 15:6 y usa la historia de Agar y Sara de Génesis 16 y 21. De Habacuc 2:4 toma que el justo vivirá por la fe, y de Deuteronomio 21:23 la maldición del que cuelga del madero.",
      "Romanos desarrolla el mismo tema más tarde, con más calma y amplitud, y Hechos 15 muestra cómo respondió la iglesia entera a la cuestión de la circuncisión. En la Reforma, Gálatas fue una de las cartas preferidas de Lutero, que escribió sobre ella un comentario famoso.",
    ],
    readingTip:
      "Lee Gálatas de una sola vez; la carta parece escrita de un tirón. Fíjate en las emociones de Pablo: asombro, enojo, preocupación y ternura, como la de una madre en dolores de parto (4:19). Después lee Hechos 15 y compara cómo se trata allí la cuestión de la circuncisión. Recorre despacio el capítulo 3, con Génesis 12 y 15 al lado.",
    related: [
      { slug: "romeinen", reason: "El mismo evangelio de justificación por la fe, expuesto con más calma y amplitud." },
      { slug: "handelingen", reason: "Capítulos 13-15: las iglesias de Galacia y la reunión sobre la circuncisión." },
      { slug: "genesis", reason: "Abraham, la promesa, Agar y Sara: el material del argumento de Pablo." },
    ],
  },
];
