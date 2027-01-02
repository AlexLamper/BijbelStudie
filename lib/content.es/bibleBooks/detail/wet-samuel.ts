import type { BookDetail } from "../../../content/bibleBooks/types";

/** Genesis a 2 Samuël. Page-only content, see BookDetail in ../types. */
export const DETAIL_WET_SAMUEL: BookDetail[] = [
  {
    slug: "genesis",
    aboutAnswer:
      "Génesis trata de los comienzos: la creación del cielo y de la tierra, la caída, el diluvio y el llamado de Abraham. Muestra cómo Dios, después de que la humanidad se aparta de él, empieza de nuevo con una sola familia para bendecir por medio de ella a todos los pueblos.",
    author: {
      answer:
        "Génesis no dice quién lo escribió. La tradición judía y cristiana atribuye el libro a Moisés, junto con los otros cuatro libros de Moisés.",
      detail:
        "Esta atribución es antigua y muy extendida; Jesús habla de lo que “Moisés” escribió (Juan 5:46). Para relatos que ocurren siglos antes de su nacimiento, Moisés pudo haber usado tradiciones y genealogías que ya existían: el propio libro ordena su material en torno a la fórmula repetida “estas son las generaciones de...”. Desde el siglo XIX muchos estudiosos piensan en varias fuentes y en una redacción final posterior. Los intérpretes protestantes ortodoxos suelen mantener que Moisés es el autor, y dejan lugar a pequeños añadidos posteriores.",
    },
    date: {
      answer:
        "Si Moisés es el autor, Génesis surgió en la época del éxodo de Egipto, en el siglo XV o en el XIII a.C. Quienes suponen una redacción final posterior piensan en una forma definitiva entre los siglos X y V a.C.",
      detail:
        "En cualquier caso, los primeros lectores fueron israelitas que habían salido de Egipto o iban camino a Canaán. Para ellos Génesis respondía las preguntas que importaban: ¿quién es el Dios que nos liberó?, ¿por qué el mundo está tan roto? y ¿por qué prometió justamente esta tierra a justamente esta familia? Los relatos mismos se sitúan en el antiguo Oriente Próximo, desde Ur y Harán en Mesopotamia, pasando por Canaán, hasta Egipto.",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "Los orígenes",
        text: "Dios crea en seis días un mundo bueno y al ser humano a su imagen. En el capítulo 3 el ser humano rompe con Dios, y después el pecado se extiende: fratricidio, violencia, el diluvio y la soberbia de Babel. Aun así, ya en 3:15 suena la promesa de que la simiente de la mujer herirá a la serpiente en la cabeza, y después del diluvio Dios hace un pacto con Noé y con todo ser viviente.",
      },
      {
        range: "12-25",
        chapter: 12,
        title: "Abraham",
        text: "Dios llama a Abram a salir de su familia y le promete tierra, descendencia y bendición. El resto de su vida es una escuela de confianza: recorre Canaán como extranjero, espera veinticinco años un hijo, mientras tanto lo intenta por medio de Agar y por fin recibe a Isaac. El relato culmina en el capítulo 22, donde Dios pide que ofrezca a ese hijo y él mismo provee.",
      },
      {
        range: "25-36",
        chapter: 25,
        title: "Isaac y Jacob",
        text: "Isaac es el eslabón callado, Jacob el protagonista. Compra la primogenitura, engaña a su padre para obtener la bendición, huye a Harán y allí es engañado por Labán. En Bet-el y junto al Jaboc, Dios sale a su encuentro, y Jacob recibe un nombre nuevo: Israel. Sus doce hijos son los padres de las doce tribus.",
      },
      {
        range: "37-50",
        chapter: 37,
        title: "José",
        text: "El hijo preferido es vendido por sus hermanos y termina como esclavo en Egipto. Pasando por la casa de Potifar y por la cárcel, llega a ser el segundo hombre del país, justo a tiempo para salvar a su familia de una gran hambre. En el encuentro con sus hermanos todo gira en torno a la culpa, el arrepentimiento y el perdón. El libro termina con un ataúd en Egipto, que espera el regreso a la tierra prometida.",
      },
    ],
    themes: [
      {
        title: "La creación y la imagen de Dios",
        text: "Génesis no empieza con Israel, sino con el mundo entero. Dios crea hablando, llama bueno lo que hace y crea al ser humano, hombre y mujer, a su imagen (1:27). Así toda persona recibe dignidad, y el ser humano recibe una tarea: labrar y guardar el huerto (2:15).",
      },
      {
        title: "Pecado y gracia",
        text: "A partir del capítulo 3 avanzan dos líneas a la par. El pecado crece, desde un solo fruto prohibido hasta una tierra llena de violencia (6:5). Pero la gracia de Dios acompaña cada vez: ropa para Adán y Eva, una señal para Caín, un arca para Noé y su familia.",
      },
      {
        title: "Promesa y pacto",
        text: "El pacto con Abraham (12:1-3; capítulos 15 y 17) es la columna vertebral del libro y del resto de la Biblia. Dios promete tierra, descendencia y bendición para todas las familias de la tierra, y se compromete él mismo, mientras que los portadores de la promesa casi la echan a perder una y otra vez.",
      },
    ],
    passages: [
      {
        ref: "Génesis 1-2",
        chapter: 1,
        title: "La creación",
        text: "Seis días de separar y llenar, y un séptimo día de descanso. El capítulo 2 se centra en el ser humano en el huerto de Edén.",
      },
      {
        ref: "Génesis 3",
        chapter: 3,
        title: "La caída",
        text: "La serpiente, el fruto y el esconderse entre los árboles, con la primera promesa de redención en el versículo 15.",
      },
      {
        ref: "Génesis 6-9",
        chapter: 6,
        title: "El diluvio",
        text: "Juicio sobre un mundo corrompido, salvación en el arca y el pacto con el arco iris como señal.",
      },
      {
        ref: "Génesis 22",
        chapter: 22,
        title: "El sacrificio de Isaac",
        text: "Abraham en el monte Moriah: “Dios se proveerá de cordero para el holocausto” (22:8, Reina-Valera 1909).",
      },
      {
        ref: "Génesis 32",
        chapter: 32,
        title: "Jacob en Peniel",
        text: "Una lucha nocturna junto al Jaboc, un nombre nuevo y una cadera que desde entonces le recuerda ese encuentro.",
      },
      {
        ref: "Génesis 45 y 50",
        chapter: 45,
        title: "José y sus hermanos",
        text: "La reconciliación, y la frase que resume el libro: “Vosotros pensasteis mal sobre mí, mas Dios lo encaminó á bien” (50:20).",
      },
    ],
    inScripture: [
      "Génesis es el suelo sobre el que se apoya el resto de las Escrituras. El éxodo narrado en Éxodo cumple lo que Dios había anunciado a Abraham (Génesis 15:13-14), las doce tribus son los hijos de Jacob, y los salmos y los profetas vuelven siempre al Dios de Abraham, Isaac y Jacob. Quien se salta Génesis pierde la razón por la que existe Israel.",
      "El Nuevo Testamento también empieza aquí. Pablo contrasta a Cristo con Adán (Romanos 5:12-21; 1 Corintios 15:45) y ve en Abraham, que creyó a Dios y a quien eso le fue contado por justicia (Génesis 15:6), el ejemplo de la justificación por la fe (Romanos 4). La promesa de 3:15 se ha leído desde antiguo en la interpretación cristiana como el primer anuncio de Cristo, el “protoevangelio”. Y Apocalipsis cierra el círculo con el árbol de la vida (Apocalipsis 22:2).",
    ],
    readingTip:
      "Lee Génesis en los cuatro bloques de arriba y fíjate en las promesas de cada bloque: ¿quién las recibe, qué las amenaza y cómo las mantiene Dios en pie? Las historias familiares se leen con facilidad; las genealogías de los capítulos 5, 10, 11 y 36 puedes recorrerlas rápido en una primera lectura. Si tienes poco tiempo, empieza con los capítulos 1 a 3 y después el capítulo 12.",
    related: [
      { slug: "exodus", reason: "Lo que sigue: los descendientes de Jacob se convierten en un pueblo en Egipto, y Dios los libera." },
      { slug: "romeinen", reason: "Pablo sobre Adán, sobre Abraham y sobre la fe que es contada por justicia." },
      { slug: "hebreeen", reason: "El capítulo 11 traza la línea desde Abel hasta José como ejemplos de fe." },
    ],
  },
  {
    slug: "exodus",
    aboutAnswer:
      "Éxodo trata de la liberación de Israel de la esclavitud en Egipto y de lo que viene después: el pacto en el Sinaí, los Diez Mandamientos y la construcción del tabernáculo, donde Dios viene a habitar en medio de su pueblo.",
    author: {
      answer:
        "Éxodo no nombra a un autor para el conjunto, pero sí dice que Moisés escribió cosas por orden de Dios. La tradición judía y cristiana considera a Moisés el autor del libro.",
      detail:
        "En tres lugares se dice expresamente que Moisés escribió: el relato de la lucha contra Amalec (17:14), las palabras del pacto (24:4) y los mandamientos al renovarse el pacto (34:27). Jesús cita palabras de Éxodo como palabras de Moisés (Marcos 7:10; 12:26). Muchos investigadores modernos ven el libro como una unión de distintas tradiciones que solo más tarde recibió su forma final. Quien acepta a Moisés como autor suele contar con una revisión editorial posterior.",
    },
    date: {
      answer:
        "Quien ve a Moisés como autor sitúa el libro en los cuarenta años del desierto después del éxodo, en el siglo XV o XIII a.C. Quien supone una redacción final posterior piensa en una forma definitiva entre los siglos X y V a.C.",
      detail:
        "Sobre la fecha del éxodo mismo hay distintas opiniones. 1 Reyes 6:1 cuenta 480 años desde el éxodo hasta la construcción del templo, lo que lleva a alrededor del 1446 a.C.; la ciudad de bastimentos Rameses, en Éxodo 1:11, hace que otros piensen en el siglo XIII. Nunca se menciona el nombre del faraón. Los primeros lectores eran un pueblo en camino: recién libre, todavía sin tierra y aprendiendo de un Dios al que apenas empezaban a conocer.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Esclavitud y liberación",
        text: "Un faraón que ya no sabe nada de José somete a Israel a trabajos forzados y manda echar a los niños varones al Nilo. Moisés sobrevive en una arquilla de juncos, crece en la corte, huye a Madián tras matar a un hombre y es llamado junto a la zarza ardiente. Diez plagas quiebran la resistencia del faraón y muestran que los dioses de Egipto no tienen poder (12:12). En la noche de la Pascua, la sangre del cordero protege las casas de Israel.",
      },
      {
        range: "13-18",
        chapter: 13,
        title: "De Egipto al Sinaí",
        text: "El pueblo se pone en marcha, queda atrapado entre el mar y el ejército del faraón, y cruza en seco. Moisés y María cantan un canto de victoria al SEÑOR (capítulo 15). Entonces empieza la escuela del desierto: agua amarga en Mara, maná y codornices, agua de la peña en Masah y Meriba, y la batalla contra Amalec. Jetro enseña a Moisés a compartir el liderazgo.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "El pacto en el Sinaí",
        text: "Al pie del monte, Dios ofrece al pueblo un pacto: serán para él un reino de sacerdotes y gente santa (19:6). Entre truenos y sonido de bocina pronuncia las Diez Palabras, seguidas del libro del pacto con normas sobre siervos, daños, justicia y fiestas. En el capítulo 24 el pacto se confirma con sangre, y los ancianos comen y beben delante de Dios.",
      },
      {
        range: "25-40",
        chapter: 25,
        title: "El tabernáculo",
        text: "Durante cuarenta días Moisés recibe en el monte el diseño del tabernáculo: el arca, la cubierta o propiciatorio, el candelero, la mesa, los altares y las vestiduras sacerdotales. Mientras tanto, abajo el pueblo hace un becerro de oro. Moisés intercede por el pueblo, pide ver la gloria de Dios y oye proclamar el nombre del SEÑOR como misericordioso y piadoso (34:6). Después todo se construye exactamente según el modelo, y la nube llena la tienda.",
      },
    ],
    themes: [
      {
        title: "Liberación por el SEÑOR",
        text: "Israel no se libera a sí mismo. Dios oye el gemido de su pueblo (2:24), desciende para librarlo (3:8) y lo saca de Egipto con mano fuerte. La sangre del cordero pascual (capítulo 12) y el paso por el mar (capítulo 14) son los modelos con los que el resto de la Biblia habla de la redención.",
      },
      {
        title: "La ley como respuesta a la gracia",
        text: "Los Diez Mandamientos no empiezan con una exigencia, sino con un recuerdo: “Yo soy JEHOVÁ tu Dios, que te saqué de la tierra de Egipto, de casa de siervos” (20:2). La ley es la norma de casa de un pueblo liberado, no una condición para ser liberado. Quien ha sido salvado aprende a vivir como propiedad de su Salvador.",
      },
      {
        title: "Dios, que quiere habitar con su pueblo",
        text: "La meta del éxodo está en 29:45-46: Dios quiere habitar en medio de Israel. Por eso el tabernáculo ocupa casi la mitad del libro. Después del becerro de oro esa presencia está en juego, y Moisés se niega a seguir adelante si la presencia de Dios no va con ellos (33:15).",
      },
    ],
    passages: [
      {
        ref: "Éxodo 3",
        chapter: 3,
        title: "La zarza ardiente",
        text: "Moisés es llamado y oye el nombre de Dios: “YO SOY EL QUE SOY” (3:14, Reina-Valera 1909).",
      },
      {
        ref: "Éxodo 12",
        chapter: 12,
        title: "La Pascua",
        text: "El cordero, la sangre en los postes de las puertas y la comida apresurada que Israel celebrará desde entonces cada año.",
      },
      {
        ref: "Éxodo 14",
        chapter: 14,
        title: "El paso por el mar Bermejo",
        text: "Atrapados entre el agua y los carros, los israelitas oyen que el SEÑOR peleará por ellos, y el mar se abre.",
      },
      {
        ref: "Éxodo 16",
        chapter: 16,
        title: "Maná en el desierto",
        text: "Cada día pan del cielo, con doble porción para el sábado: una lección de dependencia.",
      },
      {
        ref: "Éxodo 20:1-17",
        chapter: 20,
        title: "Los Diez Mandamientos",
        text: "Diez palabras del Dios que liberó, primero sobre el trato con él y después sobre el trato con el prójimo.",
      },
      {
        ref: "Éxodo 32",
        chapter: 32,
        title: "El becerro de oro",
        text: "Idolatría al pie del monte, tablas de piedra rotas y Moisés que se pone en la brecha por el pueblo.",
      },
    ],
    inScripture: [
      "Éxodo es el relato al que Israel vuelve una y otra vez. Los salmos cantan el éxodo (Salmos 78, 105, 106 y 114), profetas como Isaías prometen un nuevo éxodo desde Babilonia, y la fiesta de la Pascua mantenía vivo el recuerdo cada año.",
      "El Nuevo Testamento describe la obra de Cristo con el mismo lenguaje. En el monte de la transfiguración, Moisés y Elías hablan de su salida, la cual había de cumplir en Jerusalén (Lucas 9:31). Pablo llama a Cristo nuestra pascua (1 Corintios 5:7), Juan escribe que el Verbo habitó entre nosotros, literalmente: puso su tienda (Juan 1:14), y Jesús se llama a sí mismo el verdadero pan del cielo (Juan 6:32-35). Hebreos explica el tabernáculo como sombra de lo que en Cristo se hizo realidad (Hebreos 8-10).",
    ],
    readingTip:
      "Lee los primeros dieciocho capítulos como un solo relato continuo, en dos o tres sesiones. Al llegar a los capítulos del tabernáculo (25-31 y 35-40), ten a mano un plano sencillo y sigue el recorrido desde el arca, en lo más interior, hasta el atrio, afuera. Compara después lo que Dios ordena en 25-31 con lo que el pueblo construye en 35-40: las descripciones coinciden casi palabra por palabra.",
    related: [
      { slug: "genesis", reason: "El preludio: cómo la familia de Jacob llegó a Egipto." },
      { slug: "leviticus", reason: "La continuación del tabernáculo: cómo Israel puede acercarse al Dios santo." },
      { slug: "hebreeen", reason: "El tabernáculo, el pacto y el sumo sacerdote explicados a la luz de Cristo." },
    ],
  },
  {
    slug: "leviticus",
    aboutAnswer:
      "Levítico trata de cómo un pueblo pecador puede vivir con un Dios santo en medio de él. El libro describe sacrificios, sacerdotes, leyes de pureza y el Día de la Expiación, y llama a Israel a ser santo también en la vida diaria.",
    author: {
      answer:
        "Levítico no dice quién lo escribió, pero una y otra vez se afirma que el SEÑOR habló a Moisés. Por eso la tradición judía y cristiana ve a Moisés como el autor.",
      detail:
        "El libro se presenta como palabras que Dios dio a Moisés junto al tabernáculo y en el Sinaí (1:1; 27:34). Jesús envía a un leproso sanado al sacerdote con la ofrenda que Moisés mandó (Marcos 1:44), una norma de Levítico 14. Muchos investigadores modernos asignan el libro a una tradición sacerdotal y ven los capítulos 17-26 como una colección aparte, el Código de Santidad. Los intérpretes protestantes ortodoxos lo leen como legislación dada por medio de Moisés, aunque la forma haya sido revisada después.",
    },
    date: {
      answer:
        "El libro transcurre en un solo mes al pie del Sinaí, en el segundo año después del éxodo. Quien ve a Moisés como autor lo fecha en el siglo XV o XIII a.C.; los críticos piensan en una forma final en torno al exilio.",
      detail:
        "Entre el levantamiento del tabernáculo (Éxodo 40:17) y la partida del desierto de Sinaí (Números 1:1) hay exactamente un mes, y en él cabe todo Levítico. El pueblo acababa de construir la tienda; ahora debía aprender a acercarse allí sin perecer. Los primeros lectores fueron sacerdotes que tenían que realizar los ritos, e israelitas comunes que debían saber qué era limpio e inmundo, cuándo celebrar las fiestas y cómo tratar su tierra y a su prójimo.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Los sacrificios",
        text: "Se describen cinco clases de ofrendas, primero desde quien las trae y después desde el sacerdote. El holocausto se quema por completo, el presente es una ofrenda de harina y aceite, y del sacrificio de paces se come en común. La expiación por el pecado y por la culpa restauran después de pecar, incluso cuando se pecó sin saberlo. Llama la atención el espacio para los pobres: quien no puede pagar un cordero puede traer palomas o harina (5:7-11).",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "El sacerdocio",
        text: "Moisés consagra a Aarón y a sus hijos durante siete días con sangre, aceite y sacrificios. Al octavo día empieza el servicio, y fuego del SEÑOR consume el holocausto sobre el altar (9:24). Pero poco después Nadab y Abiú ofrecen fuego extraño y mueren. La cercanía de Dios es un privilegio que nadie puede vivir a su propia manera.",
      },
      {
        range: "11-15",
        chapter: 11,
        title: "Limpio e inmundo",
        text: "Estos capítulos convierten las cosas comunes en una lección: lo que comes, un nacimiento, una enfermedad de la piel, la plaga en la ropa y en las paredes, los flujos del cuerpo. Estar inmundo no es lo mismo que pecar, pero deja a la persona por un tiempo sin poder acercarse al santuario. Siempre hay un camino de regreso: esperar, lavarse y ofrecer. Así el pueblo aprende a distinguir entre lo santo y lo profano, lo inmundo y lo limpio (10:10).",
      },
      {
        range: "16",
        chapter: 16,
        title: "El Día de la Expiación",
        text: "Una vez al año el sumo sacerdote entra en el lugar santísimo, primero con sangre por sus propios pecados y después por los del pueblo. El propiciatorio sobre el arca se rocía con sangre. Un segundo macho cabrío lleva las iniquidades de Israel al desierto. El pueblo se humilla y descansa, porque en este día queda limpio delante del SEÑOR.",
      },
      {
        range: "17-27",
        chapter: 17,
        title: "El Código de Santidad",
        text: "Ahora la santidad abarca toda la vida. El capítulo 17 explica por qué la sangre es santa, los capítulos 18 y 20 protegen el matrimonio y la familia, y el capítulo 19 une el amor al prójimo con las balanzas justas y el cuidado del extranjero. Después vienen los tiempos santos: las fiestas anuales, desde la Pascua hasta las Cabañas (capítulo 23), el año sabático y el año del jubileo (capítulo 25). El libro cierra con bendición y maldición y con normas sobre los votos.",
      },
    ],
    themes: [
      {
        title: "Santidad",
        text: "La frase central del libro se repite varias veces: Israel debe ser santo porque Dios es santo (11:44-45; 19:2; 20:26). Ser santo significa estar apartado para Dios. En Levítico eso llega desde el altar hasta el rincón del campo, donde una parte de la cosecha se deja para el pobre y el extranjero (19:9-10).",
      },
      {
        title: "Expiación por la sangre",
        text: "En Levítico el pecado no es algo que se olvida, sino algo que debe ser cubierto. “La vida de la carne en la sangre está”, y Dios ha dado esa sangre sobre el altar para hacer expiación (17:11). Cada sacrificio muestra que el perdón cuesta algo: una vida en lugar de otra.",
      },
      {
        title: "Amor al prójimo",
        text: "Levítico es también el libro del segundo gran mandamiento: “amarás á tu prójimo como á ti mismo” (19:18). El mismo capítulo extiende ese amor al extranjero (19:33-34). El año del jubileo del capítulo 25 impide que la pobreza se herede: la tierra vuelve a la familia y los siervos israelitas quedan libres.",
      },
    ],
    passages: [
      {
        ref: "Levítico 1",
        chapter: 1,
        title: "El holocausto",
        text: "Una ofrenda total que se quema por completo, como olor suave al SEÑOR.",
      },
      {
        ref: "Levítico 10:1-3",
        chapter: 10,
        title: "Nadab y Abiú",
        text: "Fuego extraño poco después de la consagración, y la palabra de Dios de que quiere ser santificado en los que se acercan a él.",
      },
      {
        ref: "Levítico 16",
        chapter: 16,
        title: "El Día de la Expiación",
        text: "El sumo sacerdote detrás del velo y el macho cabrío que lleva al desierto los pecados del pueblo.",
      },
      {
        ref: "Levítico 19",
        chapter: 19,
        title: "Santo en la vida diaria",
        text: "Desde los rincones del campo y el salario que no se retiene hasta el respeto a los ancianos: la santidad en mandamientos concretos.",
      },
      {
        ref: "Levítico 23",
        chapter: 23,
        title: "Las fiestas del SEÑOR",
        text: "El calendario anual de Israel: sábado, Pascua, primicias, la fiesta de las Semanas, las trompetas, el Día de la Expiación y la fiesta de las Cabañas.",
      },
      {
        ref: "Levítico 25",
        chapter: 25,
        title: "El año del jubileo",
        text: "Cada cincuenta años, libertad: la tierra vuelve a la familia original y los siervos quedan libres.",
      },
    ],
    inScripture: [
      "Sin Levítico, mucho del resto de la Biblia no se entiende: por qué Jesús envía a los leprosos sanados a los sacerdotes (Lucas 17:14), por qué María, después del nacimiento de Jesús, ofrece palomas (Lucas 2:22-24; Levítico 12:8) y qué quiere decir Juan el Bautista con el Cordero de Dios (Juan 1:29).",
      "La carta a los Hebreos, sobre todo, lee Levítico como un anticipo. Cristo es el sumo sacerdote que no entró en el santuario con sangre de machos cabríos y de becerros, sino con su propia sangre, una sola vez y para siempre (Hebreos 9:11-12). Lo que los sacrificios repetían sin cesar, él lo cumplió. El llamado a la santidad permanece: Pedro cita Levítico literalmente para los cristianos (1 Pedro 1:15-16).",
    ],
    readingTip:
      "No empieces por el capítulo 1, sino por los capítulos 16 y 19: el corazón y la aplicación del libro. Lee después los sacrificios con tres preguntas para cada uno: ¿qué trae quien ofrece, qué pasa con ello y qué recibe a cambio? Ten al lado Hebreos 9 y 10. Verás que los detalles no son reglas secas, sino una escuela de gracia.",
    related: [
      { slug: "exodus", reason: "El libro anterior: la construcción del tabernáculo cuyo servicio describe Levítico." },
      { slug: "hebreeen", reason: "Los sacrificios y el Día de la Expiación explicados desde la obra de Cristo." },
      { slug: "numeri", reason: "Lo que sigue: el pueblo entra en el desierto con el tabernáculo en medio." },
    ],
  },
  {
    slug: "numeri",
    aboutAnswer:
      "Números trata de los casi cuarenta años que Israel pasó en el desierto, entre el Sinaí y la frontera de Canaán. Cuenta cómo una generación incrédula pierde la tierra prometida y cómo Dios, con una generación nueva, cumple igualmente su promesa.",
    author: {
      answer:
        "El libro dice que Moisés anotó por orden del SEÑOR las etapas del viaje de Israel (33:2). Tradicionalmente todo Números se atribuye a Moisés.",
      detail:
        "Números contiene distintos tipos de material: censos y listas, leyes, relatos de viaje e incluso una cita de un antiguo libro de cantos, el libro de las batallas del SEÑOR (21:14). Eso encaja con un autor que trabajaba con fuentes. Muchos investigadores modernos ven el libro como una recopilación posterior de tradiciones sacerdotales y más antiguas. Quien mantiene la autoría de Moisés suele explicar una observación como la de su gran mansedumbre (12:3) como un añadido posterior o como una descripción sincera de sí mismo.",
    },
    date: {
      answer:
        "Números abarca un período de casi cuarenta años, desde el segundo hasta el cuadragésimo año después del éxodo. Según la tradición se escribió al final de ese tiempo; quien supone una redacción final posterior piensa en los siglos VII a V a.C.",
      detail:
        "El libro empieza el primer día del segundo mes del segundo año (1:1) y termina en los campos de Moab, junto al Jordán, frente a Jericó (36:13). Entre tanto muere en el desierto toda una generación, también María y Aarón (capítulo 20). Los primeros lectores fueron sus hijos: la generación que sí entraría en la tierra y debía aprender de lo que les había pasado a sus padres.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Junto al Sinaí",
        text: "Se cuenta al pueblo y se le hace acampar alrededor del tabernáculo, tres tribus a cada lado, con los levitas más cerca. Dios está literalmente en el centro. Siguen las normas para los nazareos y la bendición sacerdotal (6:24-26). Los príncipes traen sus ofrendas, se celebra la Pascua en el desierto y entonces la nube se alza del tabernáculo: la partida (10:11).",
      },
      {
        range: "11-19",
        chapter: 11,
        title: "Rebelión en el desierto",
        text: "Apenas en camino empiezan las quejas: por el maná, por el liderazgo de Moisés, por los gigantes de Canaán. Tras el informe de los espías, el pueblo quiere nombrar un nuevo jefe y volver a Egipto, y Dios decide que esa generación morirá en el desierto. Coré y los suyos exigen el sacerdocio; la vara de Aarón que florece muestra a quién ha elegido Dios.",
      },
      {
        range: "20-25",
        chapter: 20,
        title: "Hacia los campos de Moab",
        text: "Después de casi cuarenta años, el pueblo está otra vez en Cades. Mueren María y Aarón, y Moisés pierde su entrada en la tierra al golpear la peña con enojo. Una plaga de serpientes ardientes termina junto a una serpiente de metal puesta sobre una bandera. El rey Balac contrata a Balaam para maldecir a Israel, pero lo que el vidente pronuncia se vuelve bendición. Aun así, después el pueblo cae en la idolatría y la fornicación en Baal-peor.",
      },
      {
        range: "26-36",
        chapter: 26,
        title: "La nueva generación",
        text: "Un segundo censo muestra que de la generación antigua solo quedan Caleb y Josué (26:64-65). Las hijas de Zelofehad reciben la razón cuando piden una herencia. Josué es designado sucesor de Moisés. Siguen las ofrendas de las fiestas, la guerra contra Madián, las tribus del oriente que ya reciben su herencia, el itinerario, los límites de la tierra y las ciudades de refugio.",
      },
    ],
    themes: [
      {
        title: "La incredulidad y sus consecuencias",
        text: "El punto de quiebre está en los capítulos 13 y 14. Todos los espías ven que la tierra es buena, pero diez de los doce ven sobre todo a los gigantes. La incredulidad del pueblo le cuesta a toda una generación la entrada en la tierra. Autores posteriores usan esta historia como advertencia (Salmo 95:8-11; Hebreos 3:7-19).",
      },
      {
        title: "La fidelidad de Dios a pesar del pueblo",
        text: "Precisamente en este libro oscuro Dios sigue bendiciendo. Da maná y agua, protege al pueblo de una maldición de la que ni siquiera se entera y repite su promesa por boca de un vidente pagano: “Dios no es hombre, para que mienta” (23:19).",
      },
      {
        title: "Liderazgo bajo presión",
        text: "Números es también un libro sobre la autoridad. Moisés se queja de que no puede cargar solo con el pueblo (11:14), su hermano y su hermana se vuelven contra él, y Coré desafía el sacerdocio. Cada vez Dios confirma a los líderes que eligió, pero también Moisés es medido con la norma de la obediencia.",
      },
    ],
    passages: [
      {
        ref: "Números 6:22-27",
        chapter: 6,
        title: "La bendición sacerdotal",
        text: "“Jehová te bendiga, y te guarde”: la bendición que Aarón debía pronunciar sobre el pueblo y que todavía hoy se oye en las iglesias.",
      },
      {
        ref: "Números 13-14",
        chapter: 13,
        title: "Los doce espías",
        text: "Una tierra que fluye leche y miel, diez informes llenos de miedo y una generación que pierde la tierra.",
      },
      {
        ref: "Números 20:1-13",
        chapter: 20,
        title: "Agua de la peña en Meriba",
        text: "Moisés golpea la peña en vez de hablarle, y por eso no puede entrar en la tierra.",
      },
      {
        ref: "Números 21:4-9",
        chapter: 21,
        title: "La serpiente de metal",
        text: "Quien había sido mordido y miraba la serpiente sobre la bandera, vivía.",
      },
      {
        ref: "Números 22-24",
        chapter: 22,
        title: "Balaam y su asna",
        text: "Un asna que habla, un ángel con la espada desenvainada y un vidente que solo puede bendecir lo que Dios ha bendecido.",
      },
      {
        ref: "Números 27:1-11",
        chapter: 27,
        title: "Las hijas de Zelofehad",
        text: "Cinco hermanas piden una herencia para su familia, y Dios les da la razón.",
      },
    ],
    inScripture: [
      "El resto de las Escrituras usa a menudo Números como un espejo. Los Salmos 78 y 106 vuelven a contar los años del desierto como advertencia, y Pablo escribe que estas cosas nos sirven de ejemplo (1 Corintios 10:1-11). Judas menciona a Balaam y a Coré juntos como ejemplos de seducción y rebeldía (Judas 11).",
      "Jesús mismo usa la serpiente de metal para explicar su crucifixión: como Moisés levantó la serpiente en el desierto, así es necesario que el Hijo del hombre sea levantado, para que todo aquel que en él cree no se pierda (Juan 3:14-15). Y la estrella de Jacob de la que habla Balaam (24:17) se lee en la interpretación judía y cristiana como anuncio del Mesías.",
    ],
    readingTip:
      "Lee Números con un mapa al lado: del Sinaí a Cades y de allí a los campos de Moab. No hace falta estudiar las listas de los capítulos 1-4 y 26, pero compara los totales de los dos censos. Los relatos de los capítulos 11-25 se leen con facilidad y caben en una o dos sesiones. Fíjate cada vez en quién se queja y en cómo responde Dios.",
    related: [
      { slug: "exodus", reason: "La primera etapa del viaje: de Egipto al Sinaí." },
      { slug: "deuteronomium", reason: "Los discursos de despedida de Moisés a la nueva generación en los campos de Moab." },
      { slug: "hebreeen", reason: "Los capítulos 3 y 4 usan la travesía del desierto como advertencia para los cristianos." },
    ],
  },
  {
    slug: "deuteronomium",
    aboutAnswer:
      "Deuteronomio contiene los discursos de despedida de Moisés a Israel, justo antes de que el pueblo cruce el Jordán. Moisés repite y explica la ley a una nueva generación y la llama a amar al SEÑOR y a serle fiel en la tierra prometida.",
    author: {
      answer:
        "El propio libro dice que Moisés escribió esta ley y la entregó a los sacerdotes (31:9, 24). El último capítulo, sobre su muerte, lo añadió otra persona; la tradición judía menciona para ello a Josué.",
      detail:
        "La mayor parte está formulada como discursos de Moisés en primera persona, introducidos por un narrador (1:1-5). Jesús y los apóstoles lo citan como palabra de Dios dada por Moisés (Mateo 19:7-8; Hechos 3:22). Muchos críticos relacionan el libro con el libro de la ley que se halló en el templo en tiempos del rey Josías (2 Reyes 22), y lo ven como un desarrollo posterior de tradiciones más antiguas. Los intérpretes conservadores señalan que su estructura se parece a los tratados entre soberanos y vasallos del segundo milenio a.C.",
    },
    date: {
      answer:
        "Según el propio libro, Moisés pronunció estas palabras en el año cuarenta después del éxodo, en los campos de Moab. Quien supone un origen posterior fecha el núcleo en el siglo VII a.C., con tradiciones más antiguas incorporadas.",
      detail:
        "El libro da una fecha precisa: el primer día del mes undécimo del año cuarenta (1:3). Sehón y Og habían sido derrotados, la generación antigua había muerto y Moisés sabía que él no entraría. Los primeros oyentes estaban en un umbral. Conocían el milagro del éxodo sobre todo por los relatos de sus padres, y en Canaán se enfrentarían a la prosperidad, a los dioses de la fertilidad y a la tentación de olvidar a Dios.",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Mirada atrás",
        text: "Moisés no empieza con reglas, sino con historia. Cuenta cómo en Cades el pueblo se negó a entrar en la tierra, cómo Dios aun así lo llevó por el desierto como un padre lleva a su hijo (1:31), y cómo fueron derrotados Sehón y Og. El capítulo 4 saca la conclusión: en Horeb Israel no vio ninguna figura, solo oyó una voz. Por eso no debe hacer ninguna imagen de Dios.",
      },
      {
        range: "5-11",
        chapter: 5,
        title: "El gran mandamiento",
        text: "Los Diez Mandamientos suenan de nuevo, ahora para quienes eran niños en el Sinaí. Luego viene el Shemá: el SEÑOR uno es, ámalo con todo tu corazón, con toda tu alma y con todo tu poder (6:4-5). Moisés advierte que la abundancia en la tierra puede ser más peligrosa que el hambre en el desierto, y recuerda al pueblo que Dios no lo eligió por ser grande ni justo (7:7-8; 9:4-6).",
      },
      {
        range: "12-26",
        chapter: 12,
        title: "Las leyes",
        text: "La parte central, la legislativa, ordena la vida en la tierra. Habrá un solo lugar que Dios escogerá para los sacrificios y las fiestas. Hay leyes sobre jueces, reyes, sacerdotes y profetas (capítulos 16-18), sobre la guerra, la herencia y el matrimonio, y una y otra vez sobre los más vulnerables: el huérfano, la viuda, el extranjero y el levita. En el capítulo 26 el labrador, al presentar sus primicias, confiesa toda la historia de su pueblo.",
      },
      {
        range: "27-34",
        chapter: 27,
        title: "Bendición, maldición y despedida",
        text: "Más adelante el pueblo deberá proclamar bendición y maldición sobre los montes Ebal y Gerizim. El capítulo 28 describe ampliamente ambos resultados, y en el capítulo 30 Moisés pone delante del pueblo la vida y la muerte. Josué es nombrado, Moisés canta su cántico y bendice a las tribus. Después sube al Nebo, ve la tierra y muere. Nadie sabe dónde está su sepulcro (34:6).",
      },
    ],
    themes: [
      {
        title: "El amor, corazón de la ley",
        text: "Deuteronomio habla del amor con una frecuencia llamativa. El SEÑOR amó a Israel (7:8), e Israel debe amarlo con todo el corazón (6:5; 10:12). La obediencia aquí no es un deber frío, sino la respuesta de un pueblo que sabe que es amado. Incluso ese amor es, al final, un regalo de Dios: él circuncidará el corazón (30:6).",
      },
      {
        title: "Recordar y no olvidar",
        text: "El verbo acordarse recorre el libro como un hilo rojo. Israel debe recordar que fue siervo en Egipto (5:15; 15:15) y que Dios lo guió durante cuarenta años (8:2). Esa historia se debe transmitir a los hijos, en casa y por el camino (6:6-9, 20-25). Olvidar es el comienzo del abandono.",
      },
      {
        title: "Escoger la vida",
        text: "El libro termina con un llamado urgente. Se presentan al pueblo bendición y maldición, vida y muerte, con la invitación a escoger la vida (30:19). A la vez Moisés mira adelante con franqueza: espera infidelidad y exilio, pero también que Dios hará volver a su pueblo y lo renovará (30:1-6).",
      },
    ],
    passages: [
      {
        ref: "Deuteronomio 5",
        chapter: 5,
        title: "Otra vez los Diez Mandamientos",
        text: "Las mismas diez palabras que en Éxodo 20, pero con el sábado ahora unido a la liberación de Egipto.",
      },
      {
        ref: "Deuteronomio 6:4-9",
        chapter: 6,
        title: "El Shemá",
        text: "“Oye, Israel”: la confesión del único Dios y el mandato de amarlo con todo, en casa y por el camino.",
      },
      {
        ref: "Deuteronomio 8",
        chapter: 8,
        title: "No solo de pan",
        text: "El maná enseñó a Israel que el hombre vive de todo lo que sale de la boca del SEÑOR (8:3).",
      },
      {
        ref: "Deuteronomio 18:15-22",
        chapter: 18,
        title: "Un profeta como Moisés",
        text: "Dios promete un profeta de en medio del pueblo, al que Israel deberá escuchar.",
      },
      {
        ref: "Deuteronomio 30:11-20",
        chapter: 30,
        title: "La vida o la muerte",
        text: "El mandamiento no está lejos, sino muy cerca, en la boca y en el corazón. Por eso: escoge la vida.",
      },
      {
        ref: "Deuteronomio 34",
        chapter: 34,
        title: "La muerte de Moisés",
        text: "Moisés ve la tierra desde el Nebo y muere; nunca más se levantó en Israel un profeta como él.",
      },
    ],
    inScripture: [
      "Deuteronomio está entre los libros que más se citan en el Nuevo Testamento. Cuando el diablo tienta a Jesús en el desierto, él responde tres veces con una palabra de este libro (Mateo 4:1-11). El mayor mandamiento que menciona es el Shemá (Mateo 22:37). Y el profeta como Moisés (18:15) es aplicado a Jesús por Pedro y Esteban (Hechos 3:22; 7:37).",
      "También dentro del Antiguo Testamento el libro sigue actuando. De Josué a Reyes se juzga siempre al pueblo y a los reyes según la norma de Deuteronomio, y los profetas llaman a volver al pacto renovado en los campos de Moab. Pablo usa 30:12-14 para mostrar que la palabra de fe está cerca, en Cristo (Romanos 10:6-8).",
    ],
    readingTip:
      "Lee Deuteronomio como un sermón, no como un código de leyes: a ser posible en voz alta, con el tono de un anciano líder que se despide. Lee primero los capítulos 1-11 y 27-34 para seguir el hilo, y después las leyes de los capítulos 12-26 preguntándote qué muestran del corazón de Dios por los vulnerables. Ten al lado Mateo 4 para ver cómo usó Jesús este libro.",
    related: [
      { slug: "numeri", reason: "Los años del desierto que Moisés recuerda en su primer discurso." },
      { slug: "jozua", reason: "Lo que sigue: Josué conduce al pueblo a la tierra que Moisés solo pudo ver." },
      { slug: "mattheus", reason: "Jesús resiste la tentación en el desierto con tres palabras de Deuteronomio." },
    ],
  },
  {
    slug: "jozua",
    aboutAnswer:
      "Josué trata de la entrada de Israel en Canaán bajo la dirección de Josué, el sucesor de Moisés. El libro cuenta la conquista de la tierra, su reparto entre las doce tribus y el llamado al pueblo a servir solo al SEÑOR.",
    author: {
      answer:
        "El libro no nombra a un autor para el conjunto. La tradición judía atribuye la mayor parte al propio Josué, que según 24:26 escribió palabras en el libro de la ley de Dios.",
      detail:
        "El relato de la muerte y sepultura de Josué (24:29-33) debió de añadirlo otra persona. Expresiones como “hasta hoy” indican cierta distancia respecto a los hechos, aunque el libro también dice que Rahab todavía vivía en Israel (6:25). Muchos investigadores modernos ven Josué como parte de una obra histórica mayor que va desde Josué hasta Reyes y que tomó forma en torno al exilio.",
    },
    date: {
      answer:
        "Los hechos siguen directamente a la muerte de Moisés: según la datación tradicional, hacia el 1400 a.C.; según otros, en el siglo XIII a.C. La tradición sitúa el origen del libro poco después; los críticos piensan en los siglos VII o VI a.C.",
      detail:
        "Canaán era entonces un mosaico de ciudades estado, cada una con su propio rey, como muestra la lista de treinta y un reyes derrotados (capítulo 12). Cómo fue exactamente la conquista y qué dice la arqueología al respecto es tema de debate entre los investigadores. El propio libro reconoce que aún quedaba mucha tierra por poseer (13:1). Los primeros lectores necesitaban saber qué habían recibido de Dios y qué les pedía él.",
    },
    structure: [
      {
        range: "1-5",
        chapter: 1,
        title: "La entrada en la tierra",
        text: "Dios anima a Josué: como estuvo con Moisés, estará con él (1:5). En Jericó, Rahab esconde a dos espías y confiesa que el SEÑOR es Dios arriba en los cielos y abajo en la tierra (2:11). El Jordán se detiene en cuanto los sacerdotes entran con el arca, y quedan doce piedras como memorial. En Gilgal se circuncida a los hombres, se celebra la Pascua y cesa el maná.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "Las conquistas",
        text: "Jericó cae después de siete días de rodearla en silencio y del toque de las bocinas de cuernos de carnero. En Hai las cosas salen mal porque Acán ha escondido parte del botín, y solo tras descubrirlo llega la victoria. Los gabaonitas, con ropa vieja y pan mohoso, logran que se haga alianza con ellos. En una larga jornada de batalla el sol y la luna se detienen, y después siguen campañas hacia el sur y hacia el norte.",
      },
      {
        range: "13-21",
        chapter: 13,
        title: "El reparto",
        text: "La tierra se reparte por suertes entre las tribus, con límites y ciudades al detalle. Caleb, ya de ochenta y cinco años, pide la montaña de Hebrón y la recibe. Seis ciudades de refugio protegen a quien mata a alguien sin intención, y los levitas reciben ciudades repartidas por todo el país. La sección se cierra constatando que no faltó palabra de todas las buenas promesas de Dios (21:45).",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Despedida y decisión",
        text: "Las tribus del oriente del Jordán levantan un altar que casi provoca una guerra civil, hasta que queda claro que es un testimonio y no un rival. Josué pronuncia dos discursos de despedida. En Siquem pone al pueblo ante la decisión de a quién quiere servir y hace un pacto. El libro termina con tres sepulturas: la de Josué, la de José y la del sacerdote Eleazar.",
      },
    ],
    themes: [
      {
        title: "Dios da la tierra",
        text: "En Josué la tierra no es un botín que Israel conquista por sí mismo, sino un regalo: Dios dice que él se la ha entregado (1:3; 6:2). Las victorias vienen del SEÑOR, que pelea por Israel (10:14; 23:3). El final confirma que Dios cumplió todas sus promesas (21:43-45; 23:14).",
      },
      {
        title: "Obediencia y fidelidad",
        text: "En este libro el éxito no depende del poder militar, sino de la fidelidad a la palabra de Dios. Josué debe meditar en el libro de la ley de día y de noche (1:8). En Hai se ve cómo la desobediencia de un solo hombre afecta a todo el pueblo (capítulo 7), y en Siquem el pueblo mismo debe escoger a quién servir (24:15).",
      },
      {
        title: "Los de fuera que pasan a formar parte",
        text: "Rahab de Jericó y los gabaonitas pertenecen a los pueblos que debían ser expulsados, pero son perdonados y acogidos. En cambio Acán, un israelita de la tribu de Judá, sufre él mismo el juicio. El libro muestra que pertenecer al pueblo de Dios no depende, al final, del origen, sino de la actitud hacia el SEÑOR.",
      },
    ],
    passages: [
      {
        ref: "Josué 1:1-9",
        chapter: 1,
        title: "Esfuérzate y sé valiente",
        text: "El encargo de Dios a Josué tras la muerte de Moisés, con la promesa de que no lo dejará ni lo desamparará.",
      },
      {
        ref: "Josué 2",
        chapter: 2,
        title: "Rahab y los espías",
        text: "Una mujer de Jericó escoge al Dios de Israel y ata a su ventana un cordón de grana.",
      },
      {
        ref: "Josué 3-4",
        chapter: 3,
        title: "El paso del Jordán",
        text: "El río se detiene ante el arca, y doce piedras quedan como memorial para los hijos que más tarde preguntarán qué significan.",
      },
      {
        ref: "Josué 6",
        chapter: 6,
        title: "La caída de Jericó",
        text: "Siete días rodeando la ciudad, bocinas de cuernos de carnero y un muro que se derrumba el séptimo día.",
      },
      {
        ref: "Josué 10:1-15",
        chapter: 10,
        title: "El sol y la luna se detienen",
        text: "Durante la batalla en Gabaón, Josué ora, y el día se alarga hasta que la victoria queda decidida.",
      },
      {
        ref: "Josué 24",
        chapter: 24,
        title: "La decisión en Siquem",
        text: "“Escogeos hoy á quién sirváis”: Josué escoge para sí y para su casa servir al SEÑOR (24:15).",
      },
    ],
    inScripture: [
      "Josué es el puente entre los libros de Moisés y la historia de Israel en la tierra. Muestra cómo se hace realidad la promesa hecha a Abraham (Génesis 15:18-21) y, a la vez, que la obra no está terminada: Jueces empieza con lo que aún no se había conquistado.",
      "Josué lleva el mismo nombre que Jesús. En griego es un solo nombre, que significa que el SEÑOR salva; por eso en Hebreos 4:8 el texto griego dice Jesús donde se habla de Josué. Ese texto señala que Josué no pudo dar al pueblo el reposo definitivo: ese reposo sigue abierto para quien cree. Rahab figura en la genealogía de Jesús (Mateo 1:5) y es elogiada por su fe (Hebreos 11:31) y por sus obras (Santiago 2:25).",
    ],
    readingTip:
      "Lee primero de una vez los capítulos 1-11 y 22-24; ahí está el relato. Recorre después los capítulos 13-21 con un mapa bíblico y busca lugares que volverán a aparecer, como Hebrón, Silo y Siquem. Si la violencia del libro te cuesta, lee también Génesis 15:16 y Deuteronomio 9:4-5, donde el juicio sobre los cananeos se relaciona con su propia impiedad.",
    related: [
      { slug: "deuteronomium", reason: "El libro anterior: Moisés prepara al pueblo para la tierra en la que entra Josué." },
      { slug: "richteren", reason: "Lo que sigue: qué pasa cuando ha muerto la generación de Josué." },
      { slug: "hebreeen", reason: "Los capítulos 4 y 11 sobre el reposo que Josué no pudo dar, y sobre Rahab." },
    ],
  },
  {
    slug: "richteren",
    aboutAnswer:
      "Jueces trata del tiempo entre la muerte de Josué y la llegada de los reyes, cuando Israel se apartaba de Dios una y otra vez. Cada vez Dios envía un juez que salva al pueblo, pero después de cada rescate este se hunde más.",
    author: {
      answer:
        "Jueces es anónimo. La tradición judía nombra a Samuel como autor, pero el libro mismo no dice nada al respecto.",
      detail:
        "La observación repetida de que en aquellos días no había rey en Israel (17:6; 18:1; 19:1; 21:25) apunta a un autor que ya conocía la monarquía y miraba hacia la época anterior. Eso encaja con los primeros tiempos de los reyes, y por tanto con la tradición sobre Samuel. Muchos investigadores modernos ven el libro como parte de la gran obra histórica que va de Josué a Reyes, compuesta a partir de relatos y cantos más antiguos, como el cántico de Débora del capítulo 5.",
    },
    date: {
      answer:
        "Los relatos abarcan los siglos entre la entrada en Canaán y el comienzo de la monarquía con Saúl, hacia el 1050 a.C. La tradición sitúa el origen del libro en los primeros tiempos de los reyes; los críticos piensan en una forma final en los siglos VII o VI a.C.",
      detail:
        "En este período Israel no tenía una autoridad central. Las tribus vivían dispersas entre cananeos que no habían sido expulsados, y las amenazaban vecinos como Moab, Madián, Amón y los cada vez más fuertes filisteos. Los jueces no solían ser magistrados en el sentido moderno, sino libertadores llamados por Dios para una o pocas tribus. Algunos pudieron actuar al mismo tiempo en distintas regiones, así que los años que da el libro no se pueden sumar sin más.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Una conquista sin terminar",
        text: "Tras la muerte de Josué las tribus avanzan, pero cada vez se dice más a menudo que no expulsaron a los habitantes. En Boquim el ángel del SEÑOR reprocha al pueblo no haber obedecido su pacto, y el pueblo llora. El capítulo 2 da después el guion del resto del libro: idolatría, opresión, rescate por medio de un juez y, al morir este, otra vez abandono.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Los primeros jueces",
        text: "Otoniel libra al pueblo de un rey de Mesopotamia. Aod, que era zurdo, mata a Eglón, rey de Moab, con un puñal escondido, y Samgar derrota a los filisteos con una aguijada de bueyes. Después la profetisa Débora llama a Barac a combatir contra Sísara, pero la gloria es para otra mujer: Jael. El cántico de Débora celebra la victoria en una poesía antigua y vigorosa.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "Gedeón, Abimelec y Jefté",
        text: "Gedeón es llamado mientras sacude trigo en un lagar, por miedo a Madián. Con trescientos hombres, trompetas y cántaros vence a un enemigo muy superior. Rechaza ser rey, pero su hijo Abimelec se apodera del trono por la fuerza y muere a causa de una piedra de molino. Jefté, un hijo rechazado, derrota a Amón, pero su voto precipitado recae sobre su hija; los intérpretes discuten si fue sacrificada o consagrada a Dios de por vida.",
      },
      {
        range: "13-16",
        chapter: 13,
        title: "Sansón",
        text: "Un ángel anuncia a una mujer estéril que tendrá un hijo que será nazareo, consagrado a Dios desde el vientre. Sansón recibe una fuerza enorme cuando el Espíritu del SEÑOR viene sobre él, pero sigue sobre todo sus propios ojos: una novia filistea, un enigma, zorras con teas, una quijada de asno. Dalila le arranca su secreto. Ciego y encadenado, pide fuerzas una vez más y muere con los filisteos en el templo de Dagón.",
      },
      {
        range: "17-21",
        chapter: 17,
        title: "Dos historias terribles",
        text: "Un hombre de Efraín se hace su propia imagen y contrata a un levita como sacerdote de su casa; la tribu de Dan roba ambas cosas y asalta una ciudad que vivía tranquila y confiada. Después la concubina de un levita es violada y muerta en Gabaa, lo que desemboca en una guerra en la que la tribu de Benjamín casi queda exterminada. Estos capítulos muestran cuánto se había alejado Israel de Dios.",
      },
    ],
    themes: [
      {
        title: "Una espiral descendente",
        text: "El patrón de 2:11-19 se repite, pero cada vuelta va más hondo. Otoniel todavía es un juez ejemplar; el libro termina con Sansón y con relatos en los que ya no aparece ningún juez. En Jueces el pecado no se queda quieto: es un camino cuesta abajo que arrastra a todo el pueblo.",
      },
      {
        title: "La paciencia y la compasión de Dios",
        text: "Llama la atención cuántas veces Dios vuelve a salvar. Se compadece a causa del gemido de su pueblo (2:18), y su alma fue angustiada a causa del trabajo de Israel (10:16). Los jueces no son héroes por sí mismos, sino personas sobre las que viene el Espíritu del SEÑOR (3:10; 6:34; 14:6).",
      },
      {
        title: "El anhelo de un buen rey",
        text: "La frase final, que cada uno hacía lo recto delante de sus ojos (21:25), es a la vez un diagnóstico y una pregunta. Gedeón rechaza ser rey porque el SEÑOR es quien reina (8:23), pero el pueblo necesita líderes que teman a Dios. Así el libro prepara el camino para David.",
      },
    ],
    passages: [
      {
        ref: "Jueces 2:11-23",
        chapter: 2,
        title: "El patrón",
        text: "El guion de todo el libro en pocos versículos: abandono, opresión, rescate y otra vez abandono.",
      },
      {
        ref: "Jueces 4-5",
        chapter: 4,
        title: "Débora y Jael",
        text: "Una profetisa que dirige, un jefe militar que duda y un cántico que celebra la victoria.",
      },
      {
        ref: "Jueces 6-7",
        chapter: 6,
        title: "Gedeón y los trescientos",
        text: "Un vellón, un ejército reducido y una victoria que nadie puede decir que Israel consiguió por sí mismo.",
      },
      {
        ref: "Jueces 11",
        chapter: 11,
        title: "Jefté y su voto",
        text: "Un hijo rechazado llega a ser caudillo, pero un voto precipitado termina en dolor.",
      },
      {
        ref: "Jueces 16",
        chapter: 16,
        title: "Sansón y Dalila",
        text: "El hombre más fuerte de Israel pierde su fuerza, sus ojos y su libertad, y en su muerte encuentra una vez más su llamado.",
      },
    ],
    inScripture: [
      "Jueces se sitúa entre el reposo de Josué y el surgimiento de la monarquía en Samuel. Muestra qué pasa cuando se levanta una generación que no conoce al SEÑOR (2:10). Rut transcurre en el mismo período y muestra la otra cara: la fidelidad en lo pequeño, en Belén.",
      "Hebreos 11:32-34 menciona a Gedeón, Barac, Sansón y Jefté entre los testigos de la fe, no porque vivieran de forma ejemplar, sino porque confiaron en Dios. Su fragilidad deja claro que Israel necesitaba un Libertador mejor. Por eso la interpretación cristiana ve en los jueces una sombra de Cristo: un Salvador ungido por el Espíritu, pero que, a diferencia de ellos, permanece fiel por completo.",
    ],
    readingTip:
      "Lee Jueces con lápiz y papel. Anota en cada juez el pecado, el enemigo, la duración de la opresión, la forma del rescate y los años de reposo. Así verás tú mismo dónde empieza a fallar el patrón. Los últimos cinco capítulos son crudos; no los leas para espantarte, sino para ver adónde llega una sociedad que suelta a Dios.",
    related: [
      { slug: "jozua", reason: "La historia previa: cómo se tomó y se repartió la tierra." },
      { slug: "ruth", reason: "Un relato de la misma época, sobre la fidelidad en lugar del abandono." },
      { slug: "1-samuel", reason: "Lo que sigue: Samuel, el último juez, y el comienzo de la monarquía." },
    ],
  },
  {
    slug: "ruth",
    aboutAnswer:
      "Rut trata de una viuda moabita que permanece fiel a su suegra Noemí y va con ella a Belén. Allí se casa con Booz, que como redentor cuida de ellas, y llega a ser bisabuela del rey David.",
    author: {
      answer:
        "El libro de Rut es anónimo. La tradición judía (el Talmud) nombra a Samuel como autor, pero no se puede demostrar.",
      detail:
        "La genealogía del final llega hasta David (4:17-22), así que el autor ya conocía a David como figura importante. Como Samuel murió antes de que David fuera rey, muchos dudan de la atribución tradicional. El narrador también explica una costumbre antigua, la de quitarse el zapato al traspasar un derecho (4:7), lo que indica cierta distancia respecto a los hechos. Quienquiera que escribiera el libro lo hizo con gran arte narrativo: cada capítulo es una escena construida con cuidado.",
    },
    date: {
      answer:
        "El relato transcurre en el tiempo de los jueces, hacia los siglos XII u XI a.C. No sabemos con seguridad cuándo se puso por escrito; las estimaciones van desde el reinado de David hasta la época posterior al exilio.",
      detail:
        "La primera frase sitúa a Rut en los días en que gobernaban los jueces, un tiempo de abandono y violencia. Sobre ese fondo, el libro es un respiro. El relato transcurre en la siega, desde el principio de la siega de las cebadas hasta el final de la siega de los trigos (1:22; 2:23), y por eso en la tradición judía se lee en la fiesta de las Semanas. Algunos críticos lo leen como una protesta contra la prohibición de los matrimonios mixtos en tiempos de Esdras, pero el texto mismo no dice nada de eso.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "La pérdida",
        text: "El hambre lleva a Elimelec, con Noemí y sus dos hijos, a Moab. Allí mueren el padre y los dos hijos, que se habían casado con mujeres moabitas. Noemí decide volver a Belén. Orfa se despide, pero Rut se queda con ella y le jura fidelidad hasta la muerte. En Belén, Noemí ya no quiere que la llamen por su nombre: se fue llena, y el SEÑOR la ha hecho volver vacía (1:21).",
      },
      {
        range: "2",
        chapter: 2,
        title: "El campo de Booz",
        text: "Rut va a espigar detrás de los segadores, como la ley lo permitía a pobres y extranjeros. Aconteció por ventura, dice el narrador con un guiño, que llega al campo de Booz, un pariente de Elimelec. Booz ha oído lo que ella hizo por Noemí, la protege y manda a los segadores que dejen caer espigas para ella. Noemí reconoce la mano de Dios: ese hombre es uno de sus redentores.",
      },
      {
        range: "3",
        chapter: 3,
        title: "La era",
        text: "Noemí idea un plan atrevido. Rut va de noche a la era, se acuesta a los pies de Booz y le pide que extienda el borde de su capa sobre ella, porque es pariente redentor. Booz alaba su fidelidad y la llama mujer virtuosa, pero hay un pariente más cercano que tiene el derecho primero. Promete resolver pronto el asunto.",
      },
      {
        range: "4",
        chapter: 4,
        title: "El redentor",
        text: "En la puerta de Belén, Booz expone el caso al pariente más cercano delante de diez ancianos. Este quiere la tierra, pero no la obligación de casarse con Rut y mantener el nombre del difunto. Booz asume las dos cosas. Rut tiene un hijo, Obed, y las mujeres de Belén dicen que a Noemí le ha nacido un hijo.",
      },
    ],
    themes: [
      {
        title: "Amor fiel",
        text: "La palabra hebrea jésed, que la Reina-Valera suele traducir por “misericordia”, es la clave del libro. Noemí pide la misericordia de Dios para sus nueras (1:8), y Booz alaba a Rut porque su última gracia es mayor que la primera (3:10). La fidelidad de Dios actúa en la fidelidad de personas comunes.",
      },
      {
        title: "El redentor",
        text: "Un redentor era un pariente que acudía en ayuda de un familiar empobrecido, recuperando su tierra o conservando el nombre de la familia (Levítico 25:25; compara Deuteronomio 25:5-10). Booz hace voluntariamente más de lo que está obligado a hacer. Él paga el precio, para que dos viudas vuelvan a tener futuro.",
      },
      {
        title: "La guía escondida de Dios",
        text: "En Rut, Dios nunca interviene de forma espectacular. No hay milagros ni visiones, solo una cosecha, un campo y una conversación en la puerta. Aun así, el libro dice que el SEÑOR visitó a su pueblo (1:6) y que dio a Rut un hijo (4:13). Detrás de lo común aparece un plan que desemboca en David.",
      },
    ],
    passages: [
      {
        ref: "Rut 1:16-17",
        chapter: 1,
        title: "Tu pueblo será mi pueblo",
        text: "La promesa de Rut a Noemí, una de las promesas de fidelidad más conocidas de la Biblia.",
      },
      {
        ref: "Rut 2",
        chapter: 2,
        title: "Espigando en el campo",
        text: "Rut conoce a Booz, que le ofrece protección y manda dejar más grano para ella.",
      },
      {
        ref: "Rut 3:9",
        chapter: 3,
        title: "Extiende el borde de tu capa",
        text: "La petición de Rut a Booz en la era, con la misma imagen de las alas que Booz usó al bendecirla en 2:12.",
      },
      {
        ref: "Rut 4:1-12",
        chapter: 4,
        title: "El asunto en la puerta",
        text: "Booz resuelve la redención ante testigos, y los ancianos bendicen el matrimonio.",
      },
      {
        ref: "Rut 4:17-22",
        chapter: 4,
        title: "La familia de David",
        text: "El libro termina con una genealogía desde Fares hasta David.",
      },
    ],
    inScripture: [
      "En nuestra Biblia, Rut está entre Jueces y Samuel, y por su contenido ese es su lugar: une el tiempo oscuro de los jueces con la llegada del rey David. En muchas ediciones de la Biblia hebrea está entre los Escritos, justo después de Proverbios, que termina con un poema de alabanza a la mujer fuerte. Booz llama a Rut, con la misma expresión, mujer virtuosa (3:11).",
      "Mateo menciona a Rut por su nombre en la genealogía de Jesús (Mateo 1:5), junto a otras mujeres de fuera de Israel. Así se ve pronto que el Mesías viene también para las naciones. Booz, que paga el precio para redimir lo que se había perdido, es uno de los anticipos más hermosos del Redentor que aparece en plenitud en Cristo.",
    ],
    readingTip:
      "Lee Rut de una vez; lleva un cuarto de hora. Vuelve a leerlo capítulo por capítulo y fíjate en los lugares donde transcurre: Moab, el camino, el campo, la era, la puerta. Fíjate también en las bendiciones, que aparecen en casi cada encuentro. Por último lee Jueces 19, que también empieza en Belén: así se nota qué distinto es todo aquí.",
    related: [
      { slug: "richteren", reason: "La misma época, vista desde su lado oscuro." },
      { slug: "1-samuel", reason: "La línea que empieza en Obed llega hasta David, que es ungido en Belén." },
      { slug: "mattheus", reason: "La genealogía de Jesús, donde se menciona a Booz y a Rut." },
    ],
  },
  {
    slug: "1-samuel",
    aboutAnswer:
      "1 Samuel trata del paso del tiempo de los jueces a la monarquía en Israel. Habla del profeta Samuel, de Saúl, el primer rey, que es desechado por su desobediencia, y del joven David, que es ungido y tiene que huir.",
    author: {
      answer:
        "1 Samuel es anónimo. La tradición judía dice que Samuel escribió el comienzo y que los profetas Natán y Gad completaron la obra, apoyándose en 1 Crónicas 29:29.",
      detail:
        "Samuel no pudo escribir todo el libro: su muerte se menciona ya en 25:1. La observación de que Siclag pertenece hasta hoy a los reyes de Judá (27:6) supone que Judá ya tenía sus propios reyes, es decir, después de la división del reino. En la Biblia hebrea, 1 y 2 Samuel forman un solo libro; la división viene de la traducción griega. Los investigadores modernos ven en él una composición de relatos más antiguos, como uno sobre el arca y otro sobre el ascenso de David.",
    },
    date: {
      answer:
        "Los hechos ocurren aproximadamente entre el 1100 y el 1010 a.C. Los intérpretes conservadores sitúan la forma del libro poco después de la división del reino (hacia el 930 a.C.); muchos críticos piensan en una redacción final en los siglos VII o VI a.C.",
      detail:
        "En esta época amenazaban a Israel los filisteos, que dominaban la llanura costera y controlaban el trabajo del hierro (13:19-22). El santuario estaba en Silo, con el arca, hasta que esta se perdió en la batalla. La petición de un rey no surgió de la nada: el pueblo quería un jefe que saliera delante de ellos a la guerra (8:20). La pregunta del libro es si ese rey reconocerá el reinado de Dios o lo reemplazará.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Samuel",
        text: "Ana, estéril y humillada, pide en Silo un hijo y promete entregarlo al SEÑOR. Su cántico celebra al Dios que exalta a los humildes. El joven Samuel oye de noche la voz de Dios, mientras la casa de Elí se hunde por los pecados de sus hijos. Los filisteos capturan el arca, pero solo les trae desgracias. En Eben-ezer Samuel confiesa: “Hasta aquí nos ayudó Jehová” (7:12).",
      },
      {
        range: "8-15",
        chapter: 8,
        title: "Saúl",
        text: "Los ancianos piden un rey, y Dios dice a Samuel que el pueblo no lo ha desechado a él, sino a Dios como Rey (8:7). Aun así les da un rey. Saúl, alto y apuesto, es ungido en secreto y libera a Jabes de Galaad. Pero en Gilgal ofrece él mismo el sacrificio porque Samuel tarda, y tras la batalla contra Amalec perdona lo que debía ser destruido. Dios lo desecha como rey.",
      },
      {
        range: "16-20",
        chapter: 16,
        title: "David es ungido",
        text: "Samuel unge en Belén al hijo menor de Isaí, el pastor con el que nadie había contado. David llega a la corte como arpista para el atormentado Saúl y vence a Goliat en el nombre de Jehová de los ejércitos. El pueblo lo aclama, Saúl se llena de celos e intenta matarlo. Jonatán, el príncipe heredero, hace un pacto de amistad con David y le avisa con saetas en el campo que debe huir.",
      },
      {
        range: "21-31",
        chapter: 21,
        title: "David en fuga",
        text: "David vive años como fugitivo, primero en la cueva de Adulam con un grupo de marginados y más tarde incluso entre los filisteos. Dos veces tiene a Saúl en su poder y le perdona la vida, porque no quiere tocar al ungido del SEÑOR. Abigail lo frena antes de derramar sangre. Saúl, desesperado, consulta a una pitonisa en Endor y muere con sus hijos en Gilboa.",
      },
    ],
    themes: [
      {
        title: "Dios mira el corazón",
        text: "En este libro la realeza no gira en torno a la apariencia ni a la fuerza. Saúl sobresale de hombros arriba entre todos (9:2), pero al ungir a David, Dios dice que el hombre mira lo que está delante de sus ojos, mas el SEÑOR mira el corazón (16:7). Por eso los protagonistas son personas pequeñas e inesperadas: Ana, Samuel, David.",
      },
      {
        title: "Obedecer es mejor que sacrificar",
        text: "Saúl no pierde el reino por falta de religión, sino por una obediencia a medias. Ofrece sacrificios, pero no hace lo que Dios dijo. La respuesta de Samuel es tajante: “el obedecer es mejor que los sacrificios” (15:22). La piedad exterior no sustituye a un corazón que escucha.",
      },
      {
        title: "El Rey, que es Dios, y el rey de Israel",
        text: "Pedir un rey es rechazar a Dios como Rey (8:7), y sin embargo Dios usa la monarquía para su plan. Ana ya profetiza sobre el Ungido de Dios (2:10) antes de que Israel tenga rey. En este libro un rey solo gobierna bien si él mismo se inclina ante Dios.",
      },
    ],
    passages: [
      {
        ref: "1 Samuel 1-2",
        chapter: 1,
        title: "La oración y el cántico de Ana",
        text: "Una mujer sin hijos derrama su corazón delante de Dios y más tarde canta al Dios que levanta del polvo al pobre.",
      },
      {
        ref: "1 Samuel 3",
        chapter: 3,
        title: "El llamado de Samuel",
        text: "“Habla, que tu siervo oye”: un muchacho aprende en la noche a reconocer la voz de Dios.",
      },
      {
        ref: "1 Samuel 8",
        chapter: 8,
        title: "El pueblo quiere un rey",
        text: "La petición de un rey como tienen todas las naciones, y la advertencia de Samuel sobre lo que costará.",
      },
      {
        ref: "1 Samuel 16",
        chapter: 16,
        title: "David es ungido",
        text: "Traen al hijo menor de entre las ovejas, y es justamente a él a quien Dios escoge.",
      },
      {
        ref: "1 Samuel 17",
        chapter: 17,
        title: "David y Goliat",
        text: "Un joven pastor con una honda frente a un gigante con armadura, en el nombre del Dios a quien Goliat había desafiado.",
      },
      {
        ref: "1 Samuel 24",
        chapter: 24,
        title: "David perdona a Saúl",
        text: "En una cueva de En-gadi, David solo corta la orilla del manto de Saúl, y hasta eso le remuerde la conciencia.",
      },
    ],
    inScripture: [
      "1 Samuel une el tiempo de los jueces con el de los reyes. Samuel es el último juez y el primero de una larga fila de profetas que interpelan a los reyes. Según sus títulos, varios salmos pertenecen a este período, como los Salmos 34, 52, 54, 56, 57 y 59, de cuando David andaba huyendo.",
      "En el Nuevo Testamento, el cántico de Ana resuena en el de María (Lucas 1:46-55): ambas cantan al Dios que quita a los poderosos de sus tronos y levanta a los humildes. Jesús apela a David, que en su necesidad comió los panes de la proposición (Marcos 2:25-26). Pablo resume la historia con la palabra de Dios de que en David halló un varón conforme a su corazón (Hechos 13:22). David, el ungido de Belén, señala hacia el gran Hijo de David.",
    ],
    readingTip:
      "Lee 1 Samuel como tres biografías entrelazadas: Samuel, Saúl y David. Anota en cada personaje cómo trata la palabra de Dios. El libro se lee como una novela, así que toma trozos largos, por ejemplo los capítulos 16 a 20 de una vez. Lee los salmos de la época en que David huía junto a los capítulos que les corresponden.",
    related: [
      { slug: "richteren", reason: "El caos sin rey del que el pueblo quiere salir en 1 Samuel." },
      { slug: "2-samuel", reason: "Lo que sigue: David llega a ser rey de Judá y después de todo Israel." },
      { slug: "psalmen", reason: "Cantos que, según sus títulos, David escribió cuando andaba huyendo." },
    ],
  },
  {
    slug: "2-samuel",
    aboutAnswer:
      "2 Samuel trata del reinado de David: cómo llega a ser rey de todo Israel, cómo Dios promete que su casa permanecerá para siempre y cómo su pecado con Betsabé trae desgracia sobre su familia y su reino.",
    author: {
      answer:
        "2 Samuel es anónimo y en la Biblia hebrea forma una unidad con 1 Samuel. La tradición judía nombra a los profetas Natán y Gad como autores de esta parte, porque Samuel ya había muerto.",
      detail:
        "Según 1 Crónicas 29:29, la historia de David quedó escrita en las palabras de Samuel, Natán y Gad. El propio Natán tiene un papel principal en los capítulos 7 y 12. El relato sobre la familia de David y la sucesión al trono (capítulos 9-20, que continúa en 1 Reyes 1-2) destaca por su franqueza y sus detalles; muchos investigadores lo consideran muy antiguo, quizá de tiempos de Salomón. Los críticos suelen fechar más tarde la forma final del libro.",
    },
    date: {
      answer:
        "El libro describe el reinado de David, aproximadamente del 1010 al 970 a.C. Según muchos, se compuso poco después a partir de fuentes de la propia época de David; los críticos piensan en una forma final en los siglos VII o VI a.C.",
      detail:
        "David reinó cuarenta años: siete años y seis meses en Hebrón sobre Judá, y treinta y tres años en Jerusalén sobre todo Israel (5:4-5). En ese tiempo Israel pasó de ser una unión floja de tribus a un reino con capital, ejército permanente y corte. Las grandes potencias de Egipto y Mesopotamia estaban entonces débiles, lo que dejaba espacio a estados más pequeños. Los primeros lectores aprendieron de este libro quién fue David y por qué pesaba tanto la promesa de Dios a su casa.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "El ascenso",
        text: "David llora a Saúl y a Jonatán con una endecha conmovedora. Primero es rey de Judá en Hebrón, mientras la casa de Saúl sigue combatiendo durante años. Tras la muerte de Abner y de Is-boset, todas las tribus lo ungen rey. Toma Jerusalén de manos de los jebuseos y lleva allí el arca, danzando con toda su fuerza. Cuando quiere edificar una casa a Dios, Dios le promete a él una casa: un reino sin fin.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Betsabé",
        text: "En la cumbre de su poder, David se queda en Jerusalén mientras el ejército sale a la guerra. Toma a Betsabé, la mujer de Urías, y cuando ella queda encinta, se encarga de que Urías muera en la batalla. Natán cuenta una parábola sobre un rico que le quita a un pobre su única cordera. David se enciende de ira y entonces oye que ese hombre es él. Confiesa y recibe perdón, pero el niño muere.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "Las consecuencias",
        text: "La espada no se apartará de la casa de David (12:10). Amnón viola a su media hermana Tamar, y dos años después Absalón se venga. Tras el destierro y una reconciliación a medias, Absalón se gana el corazón del pueblo y se hace proclamar rey. David huye descalzo por la cuesta del monte de las Olivas. En la batalla Absalón queda colgado por la cabeza de un alcornoque y lo matan. David regresa, pero estalla otra rebelión.",
      },
      {
        range: "21-24",
        chapter: 21,
        title: "Apéndice",
        text: "Los últimos capítulos no son una continuación, sino una recopilación: un hambre por la deuda de sangre de Saúl con los gabaonitas, guerras contra los filisteos, un cántico de David casi igual al Salmo 18, sus últimas palabras y una lista de sus valientes. El libro termina con un censo, una plaga y un altar en la era de Arauna, el lugar donde más tarde se levantaría el templo.",
      },
    ],
    themes: [
      {
        title: "El pacto de Dios con David",
        text: "El capítulo 7 es el corazón teológico de los libros de Samuel. Dios promete a David un descendiente para quien él será un Padre, y un trono que permanecerá eternamente (7:12-16). Esa promesa se mantiene aunque David y sus hijos fallen, y se convierte en el ancla de la esperanza en el Mesías.",
      },
      {
        title: "Pecado, confesión y consecuencias",
        text: "David peca gravemente, pero también confiesa con hondura: “Pequé contra Jehová” (12:13). Dios perdona, pero no quita las consecuencias. El libro muestra con dolorosa franqueza cómo el pecado se extiende en una familia, de padre a hijos. Según su título, el Salmo 51 recoge la oración de David en esta historia.",
      },
      {
        title: "Gracia en la corte",
        text: "Entre las guerras hay escenas de una bondad inesperada. David busca a alguien de la casa de Saúl para hacerle misericordia por amor de Jonatán, y hace que Mefi-boset, que era cojo, coma desde entonces a su mesa (capítulo 9). Perdona a Simei, que lo había maldecido. Así el rey deja ver algo de la gracia del propio Dios.",
      },
    ],
    passages: [
      {
        ref: "2 Samuel 1:17-27",
        chapter: 1,
        title: "Cómo han caído los valientes",
        text: "La endecha de David por Saúl y Jonatán, uno de los poemas más antiguos y conmovedores de la Biblia.",
      },
      {
        ref: "2 Samuel 6",
        chapter: 6,
        title: "El arca va a Jerusalén",
        text: "Uza muere al tocar el arca, y más tarde David danza con toda su fuerza delante del SEÑOR.",
      },
      {
        ref: "2 Samuel 7",
        chapter: 7,
        title: "El pacto con David",
        text: "Dios promete a David una casa y un reino sin fin; David responde con una oración llena de asombro.",
      },
      {
        ref: "2 Samuel 11-12",
        chapter: 11,
        title: "David, Betsabé y Natán",
        text: "Adulterio, un asesinato encubierto y el profeta que mira al rey a los ojos: “Tú eres aquel hombre” (12:7).",
      },
      {
        ref: "2 Samuel 18",
        chapter: 18,
        title: "La muerte de Absalón",
        text: "Una victoria que se siente como una derrota: David llora a su hijo rebelde.",
      },
      {
        ref: "2 Samuel 24",
        chapter: 24,
        title: "La era de Arauna",
        text: "Después de la plaga David compra un terreno para un altar, porque no quiere ofrecer al SEÑOR un sacrificio que no le cueste nada.",
      },
    ],
    inScripture: [
      "La promesa del capítulo 7 recorre como un hilo el resto de la Biblia. Los libros de Reyes y Crónicas miden a cada rey de Judá con su padre David. Los Salmos 89 y 132 cantan el pacto, y profetas como Isaías y Jeremías prometen un nuevo renuevo de la casa de David (Isaías 11:1; Jeremías 23:5).",
      "El Nuevo Testamento se abre presentando a Jesús como hijo de David (Mateo 1:1), y el ángel promete a María que su Hijo recibirá el trono de David su padre (Lucas 1:32-33). Hebreos 1:5 aplica a Cristo las palabras de 7:14. Así la iglesia ve en David tanto un ejemplo como una advertencia: un rey conforme al corazón de Dios, que él mismo necesitaba un Rey mejor.",
    ],
    readingTip:
      "Lee 2 Samuel en dos partes: los capítulos 1-10 sobre el ascenso de David y los capítulos 11-20 sobre las consecuencias de su pecado. Observa cómo las desgracias en su familia reflejan lo que él mismo hizo. Con el capítulo 12 lee el Salmo 51 y con el capítulo 15 el Salmo 3, que según su título trata de la huida de David ante Absalón. No te saltes los capítulos 21-24: ahí está la gran oración de gratitud del capítulo 22.",
    related: [
      { slug: "1-samuel", reason: "El comienzo de la historia de David: la unción, Goliat y los años de huida." },
      { slug: "1-kronieken", reason: "El mismo reinado de David, contado con la mirada puesta en el templo y el culto." },
      { slug: "psalmen", reason: "Según sus títulos, el Salmo 51 y el Salmo 3 pertenecen a estos capítulos." },
    ],
  },
];
