import type { BookDetail } from "../../../content/bibleBooks/types";

/** Job a Klaagliederen. Page-only content, see BookDetail in ../types. */
export const DETAIL_JOB_KLAAGLIEDEREN: BookDetail[] = [
  {
    slug: "job",
    aboutAnswer:
      "Job trata de un hombre piadoso que lo pierde todo sin saber por qué, y de si se puede seguir confiando en Dios cuando el sufrimiento no tiene explicación. Tras largas conversaciones con sus amigos, Dios mismo habla, y Job llega a conocerlo en lugar de comprenderlo.",
    author: {
      answer:
        "El libro de Job no dice quién lo escribió. Se desconoce su autor.",
      detail:
        "Una antigua tradición judía del Talmud nombra a Moisés como autor. Otros piensan en la época de Salomón, cuando floreció en Israel la literatura sapiencial, y otros en el período posterior al exilio. Lo que sí está claro es que el poeta era un maestro del hebreo: Job contiene más palabras raras que cualquier otro libro de la Biblia. Los intérpretes ortodoxos suelen dejar abierta la cuestión del autor y leen el libro como inspirado, sea quien sea quien manejó la pluma.",
    },
    date: {
      answer:
        "No es seguro. Los hechos ocurren en la época de los patriarcas, pero sobre cuándo se puso por escrito las estimaciones van desde el tiempo de Moisés hasta después del exilio.",
      detail:
        "Job vive en la tierra de Uz, al este de Israel, y su mundo se parece al de Abraham: la riqueza se cuenta en rebaños, y Job mismo ofrece sacrificios por sus hijos, sin sacerdote ni templo. No se menciona la ley, ni el éxodo, ni los reyes. Precisamente por eso el libro habla más allá de pueblos y épocas a todo el que lucha con un dolor inexplicable. Ezequiel ya menciona a Job como un justo conocido, junto a Noé y Daniel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Prólogo",
        text: "En prosa conocemos a Job, rico y temeroso de Dios. Dos veces asistimos al consejo celestial, donde Satán afirma que Job solo sirve a Dios porque le va bien. Job pierde su ganado, sus criados, sus diez hijos y su salud, y aun así dice: “Jehová dió, y Jehová quitó: sea el nombre de Jehová bendito”. Tres amigos llegan y guardan silencio siete días.",
      },
      {
        range: "3-31",
        chapter: 3,
        title: "Los diálogos",
        text: "Job empieza maldiciendo el día en que nació. Siguen tres rondas en las que Elifaz, Bildad y Zofar sostienen cada vez con más dureza que Job tiene que haber pecado. Job se resiste, desea un árbitro entre Dios y él (9:33) y en plena oscuridad confiesa que su Redentor vive (19:25). El poema sobre la sabiduría (capítulo 28) y la última defensa de Job (29-31) cierran esta parte.",
      },
      {
        range: "32-37",
        chapter: 32,
        title: "Eliú",
        text: "Un joven oyente se ha contenido mucho tiempo y por fin estalla, enojado con Job y con los amigos a la vez. Sostiene que Dios habla al ser humano por medio del dolor y la adversidad para apartarlo del mal camino. Sus últimas palabras describen una tormenta que se acerca, y así introduce el momento en que Dios mismo habla desde el torbellino.",
      },
      {
        range: "38-41",
        chapter: 38,
        title: "Dios habla",
        text: "Dios empieza con una pregunta: “¿Dónde estabas cuando yo fundaba la tierra?”. Sigue un recorrido por el mar y las estrellas, la lluvia y los animales salvajes, desde la cierva hasta el águila. Job pone la mano sobre su boca. En un segundo discurso Dios muestra a Behemot y a Leviatán, fuerzas que nadie puede dominar, pero que para él no son ningún problema.",
      },
      {
        range: "42",
        chapter: 42,
        title: "Epílogo",
        text: "Job reconoce que habló de cosas demasiado maravillosas para él y dice: “De oídas te había oído; mas ahora mis ojos te ven”. Dios reprende a los amigos y hace que Job ore por ellos. Después restaura la vida de Job y le da el doble de lo que tenía, y de nuevo hijos e hijas.",
      },
    ],
    themes: [
      {
        title: "Sufrir sin explicación",
        text: "El lector conoce la escena celestial de los capítulos 1 y 2; Job, no. Tampoco al final recibe una explicación. El libro enseña que hay sufrimiento que no se debe a la propia culpa, y que Dios tiene la última palabra incluso cuando no revela sus razones (38-42).",
      },
      {
        title: "Lo que le falta a una teoría redonda",
        text: "Los amigos razonan así: quien sufre ha pecado (4:7-8; 8:4-6). Mucho de lo que dicen suena piadoso, pero aplicado a Job es cruel. Dios juzga que no han hablado de él lo recto (42:7). Así el libro advierte a todo consolador que tiene una explicación demasiado pronto.",
      },
      {
        title: "Quejarse ante Dios con sinceridad",
        text: "Job no habla sobre Dios, sino a Dios, a veces con amargura y crudeza (capítulos 3, 7 y 10). Aun así se aferra a Dios y lo busca precisamente a él. Dios toma eso más en serio que la pulcra teología de los amigos: al final llama cuatro veces a Job “mi siervo” (42:7-8).",
      },
    ],
    passages: [
      {
        ref: "Job 1-2",
        chapter: 1,
        title: "El consejo celestial",
        text: "Satán desafía a Dios sobre la fidelidad de Job, y en poco tiempo Job pierde todo lo que tenía.",
      },
      {
        ref: "Job 3",
        chapter: 3,
        title: "Job maldice el día en que nació",
        text: "Una de las quejas más oscuras de la Biblia, pronunciada por un hombre que no suelta a Dios.",
      },
      {
        ref: "Job 19",
        chapter: 19,
        title: "Mi Redentor vive",
        text: "Abandonado por amigos y familia, Job confiesa: “Yo sé que mi Redentor vive” (19:25).",
      },
      {
        ref: "Job 28",
        chapter: 28,
        title: "¿Dónde se halla la sabiduría?",
        text: "Un poema sobre mineros que extraen metales preciosos, mientras que la sabiduría solo se halla en el temor del Señor.",
      },
      {
        ref: "Job 38",
        chapter: 38,
        title: "Dios responde desde el torbellino",
        text: "Un torrente de preguntas sobre la creación, que hace pequeño a Job y a la vez le da reposo.",
      },
      {
        ref: "Job 42",
        chapter: 42,
        title: "Ahora mis ojos te ven",
        text: "Job se encuentra con Dios, ora por los amigos que lo hirieron y es restaurado.",
      },
    ],
    inScripture: [
      "Job pertenece a los libros sapienciales, junto a Proverbios y Eclesiastés, y es un contrapeso para quien convierte Proverbios en una fórmula. Ezequiel menciona a Job como ejemplo de justicia (Ezequiel 14:14), Santiago señala su paciencia y “el fin del Señor” (Santiago 5:11), y Pablo cita Job 5:13 en 1 Corintios 3:19.",
      "El anhelo de Job de un árbitro que pueda poner la mano sobre Dios y el hombre a la vez (9:33), de un testigo en el cielo (16:19) y de un Redentor vivo (19:25) suena a los lectores cristianos como una pregunta respondida en Cristo, el único mediador entre Dios y los hombres (1 Timoteo 2:5). Y en Cristo vemos a un Justo que sufrió siendo de verdad inocente.",
    ],
    readingTip:
      "Lee primero seguidos los capítulos 1-2 y 38-42, para conocer el marco. Toma después los diálogos en pequeñas porciones y anota en una frase lo que sostiene cada uno. Fíjate en cuándo Job se queja de Dios y cuándo le habla a Dios. No juzgues demasiado rápido a los amigos: su error suele estar en la aplicación, no en cada frase.",
    related: [
      { slug: "psalmen", reason: "Salmos de lamento como el 22 y el 88 ponen palabras a ese mismo tipo de sufrimiento." },
      { slug: "prediker", reason: "Otro libro sapiencial que es sincero sobre los límites de la comprensión humana." },
      { slug: "jakobus", reason: "Santiago señala la perseverancia de Job como ejemplo para quien es probado." },
    ],
  },
  {
    slug: "psalmen",
    aboutAnswer:
      "Salmos es una colección de 150 cantos y oraciones con los que Israel, y más tarde la iglesia, adora a Dios, lo invoca y le presenta sus quejas. Ponen palabras a todo lo que puede vivir un creyente: alegría, miedo, culpa, gratitud, dudas y confianza.",
    author: {
      answer:
        "Los Salmos tienen muchos poetas. Los títulos nombran a David en más de setenta salmos, y además a Asaf, a los hijos de Coré, a Salomón, a Hemán, a Etán y a Moisés, entre otros; una parte es anónima.",
      detail:
        "En el texto hebreo los títulos se cuentan a menudo como primer versículo; la Reina-Valera no los numera aparte. El Nuevo Testamento da por sentada la autoría de David, por ejemplo en el Salmo 16 (Hechos 2:25) y en el Salmo 110 (Marcos 12:36). Los investigadores críticos consideran los títulos añadidos posteriores y son más cautos al atribuir autores. Los intérpretes ortodoxos suelen tomarlos en serio como una tradición antigua y fiable.",
    },
    date: {
      answer:
        "Los Salmos surgieron a lo largo de casi mil años: desde Moisés (Salmo 90), pasando por David hacia el 1000 a.C., hasta después del exilio (Salmos 126 y 137). Como colección de cinco libros, el conjunto tomó forma en los siglos posteriores al regreso de Babilonia.",
      detail:
        "Muchos salmos se cantaban en el servicio del templo en Jerusalén, con coros e instrumentos, como describe 1 Crónicas para el tiempo de David. Otros son oraciones personales que más tarde se incorporaron al culto. Los cánticos graduales los cantaban los peregrinos camino a las fiestas en Jerusalén. Tras la destrucción del templo, la colección fue el libro de oración de un pueblo en el exilio, y después de la sinagoga y de los primeros cristianos.",
    },
    structure: [
      {
        range: "1-41",
        chapter: 1,
        title: "Libro I",
        text: "Casi todos los salmos de este primer libro llevan el nombre de David, y muchos son oraciones personales en la angustia: huyendo de Absalón (Salmo 3), acosado por enemigos, enfermo o avergonzado. Aquí están también juntos los Salmos 22 y 23, del desamparo al Pastor. El libro se cierra con una alabanza y un doble amén al final del Salmo 41.",
      },
      {
        range: "42-72",
        chapter: 42,
        title: "Libro II",
        text: "El segundo libro empieza con la nostalgia de los hijos de Coré: “Como el ciervo brama por las corrientes de las aguas”. Llama la atención que aquí se dice más a menudo “Dios” que el nombre del SEÑOR. El Salmo 51, la confesión de David tras su pecado con Betsabé, está en esta parte. El Salmo 72 pide un rey que haga justicia a los pobres y termina con la nota de que aquí acaban las oraciones de David.",
      },
      {
        range: "73-89",
        chapter: 73,
        title: "Libro III",
        text: "Asaf empieza con una lucha sincera: ¿por qué les va bien a los impíos? Solo en el santuario de Dios lo comprende (Salmo 73). Después vienen lamentos por un santuario devastado (Salmos 74 y 79) y el Salmo 88, que termina sin un rayo de luz. El Salmo 89 canta el pacto con David y al final pregunta dónde están las antiguas misericordias de Dios.",
      },
      {
        range: "90-106",
        chapter: 90,
        title: "Libro IV",
        text: "Tras la crisis del libro III, la mirada vuelve a Moisés, al tiempo anterior a los reyes: el Salmo 90 es su oración sobre la brevedad de la vida humana. Luego resuena varias veces que el SEÑOR reina (Salmos 93 y 96-99). Los Salmos 103 y 104 alaban a Dios como el que perdona y como Creador, y los Salmos 105-106 cuentan la historia de la fidelidad de Dios y la infidelidad de Israel.",
      },
      {
        range: "107-150",
        chapter: 107,
        title: "Libro V",
        text: "El último libro empieza dando gracias por las personas que Dios reunió de todos los puntos cardinales. El Salmo 110 habla de un Rey que es también Sacerdote, el Salmo 119 celebra la palabra de Dios en 22 estrofas según el alfabeto hebreo, y los cánticos graduales (120-134) acompañan a los peregrinos a Jerusalén. La colección termina con cinco salmos que empiezan y acaban con Aleluya.",
      },
    ],
    themes: [
      {
        title: "El SEÑOR es Rey",
        text: "Detrás de todas las quejas está la convicción de que Dios reina sobre las naciones, la naturaleza y la historia. El Salmo 2 pone al rey ungido frente a naciones rebeldes, y los Salmos 93 y 96-99 proclaman que el SEÑOR es Rey. Por eso el salmista puede seguir pidiendo justicia aun en el caos.",
      },
      {
        title: "Quejas que desembocan en confianza",
        text: "Alrededor de un tercio de los salmos son lamentos. El patrón se repite: invocación, queja, súplica y un giro hacia la confianza o la alabanza, como en los Salmos 13 y 22. El Salmo 88 muestra que ese giro no siempre llega, y que una oración así también está en la Biblia.",
      },
      {
        title: "La palabra de Dios como gozo",
        text: "La colección empieza con alguien cuya delicia está en la ley del SEÑOR (Salmo 1). El Salmo 19 canta la ley junto al cielo estrellado, y el Salmo 119 dice de la palabra de Dios: “Lámpara es á mis pies tu palabra, y lumbrera á mi camino”. Ley significa aquí enseñanza: orientación para la vida, no una carga.",
      },
    ],
    passages: [
      {
        ref: "Salmo 1",
        chapter: 1,
        title: "Los dos caminos",
        text: "La puerta de la colección: el justo como un árbol junto a arroyos de aguas, el impío como el tamo.",
      },
      {
        ref: "Salmo 22",
        chapter: 22,
        title: "Dios mío, Dios mío",
        text: "El lamento que Jesús clama en la cruz, y que termina en alabanza hasta los confines de la tierra.",
      },
      {
        ref: "Salmo 23",
        chapter: 23,
        title: "Jehová es mi pastor",
        text: "El salmo más conocido: pastos delicados, el valle de sombra de muerte y una mesa servida.",
      },
      {
        ref: "Salmo 51",
        chapter: 51,
        title: "Crea en mí un corazón limpio",
        text: "La confesión de David tras lo de Betsabé, el ejemplo de arrepentimiento sincero para toda la iglesia.",
      },
      {
        ref: "Salmo 90",
        chapter: 90,
        title: "La oración de Moisés",
        text: "Sobre el Dios eterno y el hombre pasajero, con la petición de aprender a contar nuestros días.",
      },
      {
        ref: "Salmo 139",
        chapter: 139,
        title: "Tú me has examinado y conocido",
        text: "Dios conoce al salmista por completo, desde sus pensamientos hasta su formación en el vientre.",
      },
    ],
    inScripture: [
      "Junto con Isaías, Salmos es el libro que más cita el Nuevo Testamento. Jesús menciona los salmos, junto a la ley y los profetas, como escritos que hablan de él (Lucas 24:44). En la cruz ora el Salmo 22 y el Salmo 31, y Hebreos construye gran parte de su argumento sobre los Salmos 2, 95 y 110.",
      "Los salmos reales señalan más allá de David y sus hijos: ningún rey de Jerusalén cumplió el Salmo 72 o el 110. Por eso los apóstoles los leen como profecía sobre Cristo, el hijo de David (Hechos 2:25-36). Pablo anima a la iglesia a enseñarse unos a otros con salmos e himnos (Colosenses 3:16), y en la tradición reformada los salmos se cantan en verso hasta hoy.",
    ],
    readingTip:
      "No leas Salmos como un libro de principio a fin en unos días, sino uno o unos pocos al día, en voz alta o como oración. Lee también el título y pregunta primero qué clase de salmo es: alabanza, lamento, gratitud o sabiduría. Haz una lista de salmos para distintos momentos, y toma el Salmo 119 en partes de una o dos letras a la vez.",
    related: [
      { slug: "2-samuel", reason: "La historia de David detrás de muchos salmos, como el 51 y el 3." },
      { slug: "hebreeen", reason: "Hebreos lee los Salmos 2, 95 y 110 como palabras sobre Cristo." },
      { slug: "klaagliederen", reason: "El mismo lenguaje de lamento que en los Salmos 74 y 79, centrado en la Jerusalén destruida." },
    ],
  },
  {
    slug: "spreuken",
    aboutAnswer:
      "Proverbios trata de vivir con sabiduría delante de Dios en lo cotidiano: el trabajo, el dinero, el hablar, la amistad, el matrimonio y la educación. Enseña que la verdadera sabiduría empieza con el temor del SEÑOR y se ve en las decisiones de cada día.",
    author: {
      answer:
        "La mayor parte es del rey Salomón (1:1; 10:1; 25:1). Además, el libro contiene palabras de los sabios, de Agur hijo de Jaqué, y del rey Lemuel, que transmite las lecciones de su madre.",
      detail:
        "Según 1 Reyes 4, Salomón pronunció tres mil proverbios; Proverbios contiene una selección de ellos. El capítulo 25 menciona que los hombres del rey Ezequías copiaron proverbios de Salomón, así que la colección creció por etapas. Muchos intérpretes señalan un parentesco entre 22:17-24:22 y el texto sapiencial egipcio de Amenemope. Los investigadores críticos son reticentes a atribuirlo a Salomón; los intérpretes ortodoxos no ven razón para dudar de los títulos.",
    },
    date: {
      answer:
        "El núcleo se remonta a Salomón, en el siglo X a.C. Otra colección se reunió hacia el 700 a.C. bajo Ezequías, y después el libro recibió su forma definitiva; no se sabe con seguridad cuándo.",
      detail:
        "En el antiguo Oriente Próximo la enseñanza sapiencial pertenecía a la corte: se preparaba a los jóvenes para responsabilidades de gobierno, justicia y comercio. Proverbios se dirige a menudo a un hijo, y eso encaja con ese tipo de formación, pero también con la familia. El libro no se centra en el templo ni en los sacrificios, sino en la calle, la puerta de la ciudad, el mercado y la casa, donde el pueblo de Dios tenía que mostrar cada día quién era su Dios.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "El elogio de la sabiduría",
        text: "Tras el lema de 1:7 vienen largos discursos de un padre a su hijo: escoge bien a tus amigos, no te dejes seducir, fíate del SEÑOR de todo tu corazón (3:5). La Sabiduría aparece como una mujer que clama en las calles, y en el capítulo 8 cuenta que ya estaba cuando Dios fundó el mundo. El capítulo 9 termina con dos invitaciones: al banquete de la sabiduría o al de la necedad.",
      },
      {
        range: "10-22",
        chapter: 10,
        title: "Proverbios de Salomón",
        text: "A partir de aquí cambia la forma: proverbios breves y sueltos de dos líneas, a menudo construidos como contraste. El justo y el impío, el diligente y el perezoso, el sabio y el necio aparecen siempre frente a frente. Los temas cambian de un versículo a otro: obrar con honradez (11:1), la respuesta blanda (15:1), el poder de la lengua (18:21), el trato con pobres y ricos.",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Palabras de los sabios",
        text: "Desde 22:17 vuelve a hablar un maestro en persona a su discípulo. Advierte contra robar al pobre, contra salir fiador, contra la borrachera y contra la envidia a los malos. Un pequeño añadido (24:23-34) termina con una escena llena de humor: el campo del perezoso, cubierto de espinos, como lección para quien lo ve.",
      },
      {
        range: "25-29",
        chapter: 25,
        title: "Reunidos por los hombres de Ezequías",
        text: "Esta serie usa muchas comparaciones de la vida diaria: agua fría para el sediento, una ciudad sin muros, un perro que vuelve a su vómito. Aquí está también el llamado a dar pan a tu enemigo si tiene hambre (25:21-22). El capítulo 26 pone juntos dos proverbios sobre cómo responder al necio que parecen contradecirse.",
      },
      {
        range: "30-31",
        chapter: 30,
        title: "Agur y Lemuel",
        text: "Agur empieza con humildad: no conoce la sabiduría y pregunta quién ha subido al cielo. Pide no tener ni pobreza ni riquezas, y enumera cosas en series de tres y de cuatro. El rey Lemuel transmite la enseñanza de su madre sobre la bebida y la justicia para los pobres. El libro se cierra con un poema alfabético sobre una mujer fuerte y sabia que teme al SEÑOR.",
      },
    ],
    themes: [
      {
        title: "El temor del SEÑOR",
        text: "“El principio de la sabiduría es el temor de Jehová” (1:7; 9:10). En Proverbios, pues, la sabiduría nunca es solo astucia o experiencia: empieza con la reverencia a Dios y la confianza en él (3:5-7). Por eso el necio no es alguien tonto, sino alguien que vive como si Dios no existiera.",
      },
      {
        title: "El poder de las palabras",
        text: "Ningún tema se repite tanto como el hablar. La muerte y la vida están en poder de la lengua (18:21), en las muchas palabras no falta pecado (10:19), y la blanda respuesta quita la ira (15:1). El chisme, la adulación, la mentira y la riña quedan desenmascarados una y otra vez.",
      },
      {
        title: "Trabajo, dinero y honradez",
        text: "Proverbios manda al perezoso a la hormiga (6:6) y elogia la diligencia, pero advierte también contra la prisa por enriquecerse y contra el peso falso (11:1). Quien oprime al pobre afrenta a su Hacedor (14:31). En este libro la economía es un asunto moral.",
      },
    ],
    passages: [
      {
        ref: "Proverbios 3",
        chapter: 3,
        title: "Fíate del SEÑOR",
        text: "“Fíate de Jehová de todo tu corazón, y no estribes en tu prudencia” (3:5).",
      },
      {
        ref: "Proverbios 6",
        chapter: 6,
        title: "Ve a la hormiga",
        text: "Una lección para el perezoso, seguida de seis cosas que el SEÑOR aborrece, y aun siete.",
      },
      {
        ref: "Proverbios 8",
        chapter: 8,
        title: "La Sabiduría en la creación",
        text: "La Sabiduría cuenta que estaba con Dios cuando él preparaba los cielos, como su delicia.",
      },
      {
        ref: "Proverbios 26",
        chapter: 26,
        title: "Responde al necio",
        text: "Dos proverbios que parecen contradecirse y que juntos enseñan que la sabiduría tiene que sopesar cada situación.",
      },
      {
        ref: "Proverbios 31",
        chapter: 31,
        title: "La mujer fuerte",
        text: "Un poema alfabético final sobre una mujer que trabaja, cuida, comercia y teme al SEÑOR.",
      },
    ],
    inScripture: [
      "Proverbios es uno de los tres libros sapienciales, y Job y Eclesiastés vigilan sus bordes: lo que suele ocurrir no siempre ocurre. El Nuevo Testamento cita el libro varias veces: Hebreos 12:5-6 sobre la disciplina del Señor (3:11-12), Romanos 12:20 sobre el pan para el enemigo (25:21-22), y Santiago y Pedro sobre Dios, que da gracia a los humildes (3:34). La carta de Santiago es en muchos sentidos los Proverbios para la iglesia.",
      "Jesús se presenta como más grande que Salomón (Mateo 12:42), y Pablo llama a Cristo “sabiduría de Dios” (1 Corintios 1:24), en quien están escondidos todos los tesoros de la sabiduría (Colosenses 2:3). Por eso muchos padres de la iglesia y reformadores leyeron la Sabiduría de Proverbios 8 a la luz de Cristo.",
    ],
    readingTip:
      "Lee los capítulos 1 a 9 como un texto seguido. Después toma cada día un capítulo de los proverbios sueltos; hay 31, tantos como días tiene un mes largo. Lee despacio, escoge un proverbio que te toque y llévalo contigo todo el día. Ten presente que los proverbios son reglas generales, no garantías.",
    related: [
      { slug: "prediker", reason: "Otro libro sapiencial que muestra dónde dejan de funcionar las reglas generales." },
      { slug: "jakobus", reason: "La carta que aplica a la iglesia la sabiduría práctica de Proverbios." },
      { slug: "1-koningen", reason: "La historia de Salomón, su oración por sabiduría y su caída posterior." },
    ],
  },
  {
    slug: "prediker",
    aboutAnswer:
      "Eclesiastés trata de la búsqueda de un sentido que permanezca en una vida fugaz como un suspiro. El autor examina la sabiduría, el placer, el trabajo y las posesiones, y llega a una alegría sobria en los dones de Dios y a la reverencia ante él.",
    author: {
      answer:
        "El autor se llama a sí mismo el Predicador, hijo de David y rey en Jerusalén (1:1). La tradición judía y cristiana lo ha identificado con Salomón.",
      detail:
        "La palabra hebrea Qohélet significa algo así como “el que convoca una asamblea”. El nombre de Salomón no aparece nunca, y el final (12:9-14) habla del Predicador en tercera persona. Por eso muchos intérpretes, también conservadores, piensan en un sabio posterior que escribe en el papel de Salomón. El lenguaje les parece hebreo tardío. Otros mantienen que Salomón es el autor, quizá al final de su vida.",
    },
    date: {
      answer:
        "Si Salomón es el autor, en el siglo X a.C. Quienes leen el lenguaje como hebreo tardío fechan el libro después del exilio, hacia los siglos IV o III a.C. No hay una respuesta definitiva.",
      detail:
        "El libro no lleva huellas de una crisis política concreta. Mira cosas que ocurren en todos los siglos: injusticia en los tribunales, un rey al que más vale no contrariar, ricos que no pueden dormir, herederos que derrochan lo que otro levantó. Sus primeros lectores eran creyentes que conocían la sabiduría de Proverbios y chocaban con sus límites. En la sinagoga se lee Eclesiastés en la fiesta de las Cabañas, la fiesta de la cosecha y de las tiendas provisionales.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "El gran experimento",
        text: "El libro empieza con “Vanidad de vanidades” y un poema sobre el sol, el viento y los ríos que dan vueltas sin fin sin que pase nada nuevo. Luego el Predicador describe cómo, siendo rey, lo probó todo: estudio, risa, vino, construcciones, huertos, cantores y tesoros. El sabio y el necio mueren igual. Aun así, el capítulo 2 termina con una primera luz: comer y beber y ver el bien en tu trabajo viene de la mano de Dios.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "El tiempo y la injusticia",
        text: "Todo tiene su tiempo: nacer y morir, llorar y reír. Dios ha puesto la eternidad en el corazón del hombre (3:11), pero el hombre no abarca su obra. El Predicador ve las lágrimas de los oprimidos sin quien los consuele, la fatiga solitaria y el valor de estar juntos: mejores son dos que uno. Advierte contra las promesas apresuradas a Dios y contra el amor al dinero, que nunca se sacia.",
      },
      {
        range: "7-10",
        chapter: 7,
        title: "La sabiduría debajo del sol",
        text: "En proverbios breves, el Predicador sopesa qué es mejor: un buen nombre, la casa del luto, la paciencia. Reconoce que no hay hombre justo en la tierra que no peque (7:20), y que nadie puede descubrir la obra de Dios. Como a todos les espera la misma suerte, invita a comer el pan con alegría y a hacer todo lo que tu mano halle para hacer. El capítulo 10 muestra qué pequeña es la necedad que echa a perder mucha sabiduría.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Conclusión",
        text: "Echa tu pan sobre las aguas: atrévete a dar y a emprender sin abarcarlo todo. Disfruta de tu juventud, pero sabe que Dios juzga. “Acuérdate de tu Criador en los días de tu juventud” (12:1), antes de que llegue la vejez, descrita con imágenes como una casa que se viene abajo. El polvo vuelve a la tierra, el espíritu a Dios. El final lo resume: teme a Dios y guarda sus mandamientos.",
      },
    ],
    themes: [
      {
        title: "Todo es pasajero",
        text: "La palabra que la Reina-Valera traduce por “vanidad” enmarca el libro (1:2; 12:8). No dice que todo carezca de valor, sino que nada permanece ni se puede retener. Quien hace del trabajo, del placer o del conocimiento el fundamento de su vida intenta agarrar vapor.",
      },
      {
        title: "La vida como don de la mano de Dios",
        text: "Siete veces vuelve el Predicador a comer, beber y disfrutar del trabajo (entre otros pasajes, 2:24; 3:13; 9:7). No es entregarse al placer por desesperación, sino recibir lo que Dios da, dentro de los límites que él pone. Quien no puede controlarlo todo sí puede ser agradecido.",
      },
      {
        title: "Muerte, eternidad y juicio",
        text: "La muerte relativiza todo logro (2:16; 9:5). A la vez, Dios ha puesto la eternidad en el corazón (3:11), y traerá toda obra a juicio (12:14). Esa tensión entre lo pasajero y lo eterno da al libro su seriedad.",
      },
    ],
    passages: [
      {
        ref: "Eclesiastés 1",
        chapter: 1,
        title: "Nada nuevo debajo del sol",
        text: "El comienzo sobre el ciclo sin fin del sol, el viento y el agua, y un hombre que no saca de ello ningún provecho duradero.",
      },
      {
        ref: "Eclesiastés 3",
        chapter: 3,
        title: "Un tiempo para todo",
        text: "El conocido poema sobre nacer y morir, plantar y arrancar, callar y hablar.",
      },
      {
        ref: "Eclesiastés 4",
        chapter: 4,
        title: "Mejores son dos que uno",
        text: "Sobre la amistad y la colaboración, con la imagen de un cordón de tres dobleces que no se rompe pronto.",
      },
      {
        ref: "Eclesiastés 9",
        chapter: 9,
        title: "Come tu pan con gozo",
        text: "Como la vida es breve, una invitación a disfrutar de lo que Dios da y a hacer tu trabajo con fuerzas.",
      },
      {
        ref: "Eclesiastés 12",
        chapter: 12,
        title: "Acuérdate de tu Criador",
        text: "La vejez en imágenes, la cadena de plata que se rompe, y la conclusión: teme a Dios y guarda sus mandamientos.",
      },
    ],
    inScripture: [
      "Eclesiastés se lee como una larga meditación sobre Génesis 3: el hombre fue tomado del polvo y vuelve al polvo (Eclesiastés 3:20; 12:7), y su trabajo va acompañado de fatiga y sudor. Junto a Proverbios, el libro recuerda que la sabiduría no garantiza el éxito. Pablo escribe que la creación fue sujetada a “vanidad”, con esperanza (Romanos 8:20), y así usa el lenguaje de Eclesiastés.",
      "La parábola de Jesús sobre el rico necio (Lucas 12:16-21) suena como un eco de Eclesiastés 2. Y donde el Predicador ve que todo trabajo debajo del sol termina en la muerte, Pablo proclama, tras la resurrección de Cristo, que el trabajo de los creyentes “en el Señor no es vano” (1 Corintios 15:58).",
    ],
    readingTip:
      "Lee Eclesiastés en una o dos sesiones, para sentir su movimiento, y subraya cada “debajo del sol” y cada invitación a disfrutar. En las frases difíciles pregunta si el Predicador constata algo, lo examina o lo recomienda. Lee el final (12:9-14) como las gafas con las que se debe entender el conjunto, no como un añadido suelto.",
    related: [
      { slug: "spreuken", reason: "Las reglas generales de la sabiduría, cuyos límites Eclesiastés muestra con franqueza." },
      { slug: "job", reason: "Otro libro sapiencial que no despacha con palabras el sufrimiento ni lo insondable de Dios." },
      { slug: "1-corinthiers", reason: "El capítulo 15: gracias a la resurrección, el trabajo para el Señor no es en vano." },
    ],
  },
  {
    slug: "hooglied",
    aboutAnswer:
      "Cantares trata del amor entre una novia y su novio: anhelo, búsqueda, encuentro y fidelidad. La iglesia ha visto además en él, desde antiguo, una imagen del amor entre Dios y su pueblo, o entre Cristo y la iglesia.",
    author: {
      answer:
        "El título dice “Canción de canciones, la cual es de Salomón” (1:1), es decir, la canción más excelente. La tradición ve a Salomón como poeta; el hebreo también puede significar que está dedicada a él o que trata de él.",
      detail:
        "Según 1 Reyes 4, Salomón escribió más de mil canciones, y su nombre aparece varias veces en el libro. Muchos estudiosos ven Cantares como una colección de poemas de amor de distintos poetas, reunida más tarde bajo el nombre de Salomón. Tampoco entre los intérpretes ortodoxos está decidido si es un solo relato con un hilo continuo o una colección de canciones sueltas. Lo que está claro es que se escribió con gran arte.",
    },
    date: {
      answer:
        "Si Salomón es el poeta, en el siglo X a.C. Por palabras que pueden indicar un hebreo posterior o influencia persa, otros piensan en una época más tardía. La fecha sigue siendo incierta.",
      detail:
        "Los poemas respiran la tierra de Israel: viñas y granados, el Líbano y En-gadi, Sarón y los montes de Galaad. La comparación de la novia con Tirsa y Jerusalén (6:4) nombra dos capitales juntas, lo que algunos ven como indicio de una fecha temprana. En la tradición judía Cantares se lee en la Pascua, la fiesta de la liberación de Egipto, como canto sobre el amor de Dios por Israel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Anhelo",
        text: "El poema empieza en pleno anhelo: la novia quiere que la besen y busca dónde apacienta su amado el rebaño. Está tostada por el sol y se siente insegura; él la llama hermosa. En el capítulo 2 la invita a salir a la primavera, porque el invierno ha pasado. Por primera vez suena el conjuro a las doncellas de Jerusalén para que no despierten al amor hasta que quiera.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Buscar y encontrar",
        text: "De noche la novia busca a su amado por las calles hasta que lo halla. Luego se acerca un cortejo desde el desierto: la litera de Salomón el día de su boda. En el capítulo 4 el novio describe a su novia de pies a cabeza y la llama huerto cerrado. Tras una segunda escena nocturna, en la que ella abre demasiado tarde, lo describe a las doncellas de Jerusalén.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "Reencuentro",
        text: "La novia sabe dónde está su amado: en su huerto, y ella es de él y él de ella (6:3). El novio la vuelve a elogiar, imponente como un ejército con sus banderas. El capítulo 7 contiene una nueva descripción de su belleza, ahora de los pies hacia arriba, y termina con la invitación de ella a salir juntos a los campos y las viñas.",
      },
      {
        range: "8",
        chapter: 8,
        title: "La fuerza del amor",
        text: "El último capítulo contiene la cumbre del libro: “Ponme como un sello sobre tu corazón”, porque el amor es fuerte como la muerte y las muchas aguas no pueden apagarlo. Quien diera toda su hacienda por un amor así sería menospreciado. Siguen breves fragmentos sobre una hermana pequeña y una viña, y el poema termina con una llamada al amado.",
      },
    ],
    themes: [
      {
        title: "El amor como don del Creador",
        text: "Cantares celebra el amor físico sin vergüenza y sin grosería, como un eco de Génesis 2, donde el hombre y la mujer estaban desnudos y no se avergonzaban. Que este libro esté en la Biblia dice que el deseo, la belleza y la ternura dentro del matrimonio son buenos dones de Dios.",
      },
      {
        title: "Espera el momento justo",
        text: "Tres veces conjura la novia a las doncellas de Jerusalén para que no despierten al amor hasta que quiera (2:7; 3:5; 8:4). El amor es poderoso y por eso no debe forzarse ni encenderse antes de tiempo. El libro une la pasión con la paciencia.",
      },
      {
        title: "Amor exclusivo y fiel",
        text: "“Yo soy de mi amado, y mi amado es mío” (6:3; compara 2:16). El amor de Cantares no se comparte ni se deja comprar (8:7). Es fuerte como la muerte, una imagen de entrega incondicional que aguanta hasta el final (8:6).",
      },
    ],
    passages: [
      {
        ref: "Cantares 2",
        chapter: 2,
        title: "Levántate y ven",
        text: "La rosa de Sarón, la bandera del amor y la invitación a salir a la primavera.",
      },
      {
        ref: "Cantares 3",
        chapter: 3,
        title: "Buscando en la noche",
        text: "La novia busca al que ama su alma, y pasa el cortejo nupcial de Salomón.",
      },
      {
        ref: "Cantares 4",
        chapter: 4,
        title: "Toda tú eres hermosa",
        text: "El novio admira a su novia y la llama huerto cerrado y fuente sellada.",
      },
      {
        ref: "Cantares 5",
        chapter: 5,
        title: "Mi amado es blanco y rubio",
        text: "Tras un encuentro fallido, la novia describe con admiración quién es su amado.",
      },
      {
        ref: "Cantares 8",
        chapter: 8,
        title: "Fuerte como la muerte",
        text: "El sello sobre el corazón y un amor que ninguna agua puede apagar ni ningún dinero comprar.",
      },
    ],
    inScripture: [
      "Cantares está en una larga línea bíblica en la que el matrimonio ocupa un lugar central, desde Génesis 2 hasta los profetas. Oseas, Isaías y Ezequiel describen el pacto de Dios con Israel como un matrimonio, y el dolor de Dios por la idolatría como el dolor por una infidelidad. Así surgió la lectura de Cantares como canto sobre Dios y su pueblo.",
      "En el Nuevo Testamento Jesús se llama a sí mismo el esposo (Marcos 2:19), Pablo compara el amor entre marido y mujer con el de Cristo y la iglesia (Efesios 5:25-32), y Apocalipsis termina con las bodas del Cordero (Apocalipsis 19:7-9). Bernardo de Claraval escribió decenas de sermones sobre Cantares, y también en la Nadere Reformatie, un movimiento de renovación holandés, el libro se leyó en sentido espiritual. La lectura literal y la espiritual no tienen por qué excluirse.",
    ],
    readingTip:
      "Lee Cantares primero en sentido literal y de una vez, como poesía. Fíjate en quién habla: la novia, el novio o el coro; muchas Biblias lo indican al margen. Toma en serio las imágenes como imágenes de la tierra y la cultura de entonces. Solo después pregunta qué dice el libro sobre el matrimonio y sobre el amor de Dios.",
    related: [
      { slug: "genesis", reason: "El capítulo 2: la creación del hombre y la mujer y el comienzo del matrimonio." },
      { slug: "hosea", reason: "La fidelidad de Dios a su pueblo infiel, representada en un matrimonio." },
      { slug: "efeziers", reason: "El capítulo 5: el matrimonio como imagen de Cristo y la iglesia." },
    ],
  },
  {
    slug: "jesaja",
    aboutAnswer:
      "Isaías trata del Dios santo que juzga a su pueblo infiel y después lo consuela y lo salva. El libro anuncia un Rey de la casa de David y un Siervo que sufre, y termina con cielos nuevos y tierra nueva.",
    author: {
      answer:
        "El libro nombra como autor al profeta Isaías hijo de Amoz, que actuó en Jerusalén en el siglo VIII a.C. (1:1). Desde el siglo XVIII se debate si todo el libro es suyo.",
      detail:
        "Muchos estudiosos atribuyen los capítulos 40-66 a profetas posteriores de la escuela de Isaías, sobre todo porque esos capítulos hablan a desterrados en Babilonia y nombran a Ciro (44:28; 45:1). Los intérpretes ortodoxos suelen mantener la unidad del libro. Señalan que el Nuevo Testamento atribuye ambas partes a Isaías: Juan 12:38-41 cita Isaías 53 e Isaías 6 y en los dos casos menciona a Isaías. El rollo de Isaías de Qumrán contiene los 66 capítulos como un todo.",
    },
    date: {
      answer:
        "Isaías actuó desde aproximadamente el 740 a.C., el año en que murió el rey Uzías, hasta después del 701 a.C. Quien atribuye la segunda parte a profetas posteriores la fecha en el siglo VI a.C., durante y después del exilio.",
      detail:
        "Isaías vivió bajo cuatro reyes de Judá: Uzías, Jotam, Acaz y Ezequías. Asiria era la gran potencia que deportó el reino del norte, Israel, en 722 a.C. y que en 701 a.C. sitió también Jerusalén. Acaz buscó apoyo en Asiria, Ezequías fue tentado a aliarse con Egipto, e Isaías llamó a ambos a confiar solo en el SEÑOR. Una antigua tradición judía dice que murió como mártir bajo el rey Manasés.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Juicio sobre Judá",
        text: "Dios pone al cielo y a la tierra como testigos contra sus hijos rebeldes, pero les ofrece limpieza: aunque sus pecados fueren como la grana (1:18). El canto de la viña (5) muestra la decepción de Dios. El año en que muere Uzías, Isaías ve al Señor en su trono y oye clamar a los serafines: “Santo, santo, santo” (6:3). Ante el rey Acaz suena la promesa de Emanuel, que desemboca en un niño que nace (9:6) y una vara del tronco de Isaí (11).",
      },
      {
        range: "13-27",
        chapter: 13,
        title: "Sobre las naciones",
        text: "Una serie de profecías muestra que el SEÑOR no es solo el Dios de Israel, sino Juez de todas las naciones: Babilonia, Asiria, Filistea, Moab, Damasco, Egipto y Tiro. Llama la atención la promesa de que un día Egipto y Asiria serán, junto con Israel, una bendición (19:24-25). Los capítulos 24-27 extienden el juicio a toda la tierra, pero hablan también de un banquete en el monte de Dios, donde él destruirá la muerte para siempre.",
      },
      {
        range: "28-39",
        chapter: 28,
        title: "Ayes y confianza",
        text: "Seis veces suena el “ay” sobre líderes que confían en Egipto en lugar de confiar en el SEÑOR. Tras el juicio sobre Edom viene la imagen del desierto que florece como la rosa (35). Los capítulos 36-39 cuentan en prosa cómo el rey asirio Senaquerib sitia Jerusalén, cómo ora Ezequías y la ciudad se salva de manera asombrosa, y cómo después Ezequías muestra sus tesoros a los embajadores de Babilonia.",
      },
      {
        range: "40-55",
        chapter: 40,
        title: "Consuelo",
        text: "“Consolaos, consolaos, pueblo mío” marca el tono: el castigo ha terminado, una voz llama a preparar camino en el desierto. Dios, para quien las naciones son como una gota de un cubo, se burla de los ídolos hechos por manos humanas. Nombra a Ciro como su instrumento para el regreso. A través de estos capítulos corren cuatro cánticos sobre el Siervo del SEÑOR, y en el 53 el Siervo que sufre por los pecados de otros.",
      },
      {
        range: "56-66",
        chapter: 56,
        title: "Restauración",
        text: "Extranjeros y eunucos reciben un lugar en la casa de Dios, que será casa de oración para todos los pueblos (56:7). Dios desenmascara el ayuno que va unido a la explotación (58). Se llama a Jerusalén a levantarse y resplandecer (60), y el Ungido anuncia buenas nuevas a los abatidos (61). El libro termina con cielos nuevos y tierra nueva, y con una seria advertencia.",
      },
    ],
    themes: [
      {
        title: "El Santo de Israel",
        text: "El nombre favorito de Isaías para Dios es “el Santo de Israel”, y aparece en las dos mitades del libro. Desde la visión del capítulo 6, Isaías sabe que la santidad de Dios es a la vez mortal y purificadora: el carbón encendido quita su culpa. Esa santidad juzga al pueblo y lo salva.",
      },
      {
        title: "El remanente",
        text: "El juicio es real, pero no es el final. El hijo de Isaías se llama Sear-jasub, que significa que un remanente volverá (7:3), y el tronco que queda de un árbol cortado es una simiente santa (6:13). De ese pequeño comienzo Dios hace crecer un pueblo nuevo (10:20-22; 11:1).",
      },
      {
        title: "El Rey y el Siervo",
        text: "La primera parte promete un Rey de la casa de David, Admirable, Consejero, Dios fuerte (9:6-7; 11:1-10). La segunda habla de un Siervo despreciado, por cuya llaga viene la curación (53:5). Solo en el Nuevo Testamento se ve que el Rey y el Siervo son una sola Persona.",
      },
    ],
    passages: [
      {
        ref: "Isaías 6",
        chapter: 6,
        title: "La visión del llamado",
        text: "El Señor sobre un trono alto y sublime, los serafines, el carbón encendido y “Heme aquí, envíame á mí” (6:8).",
      },
      {
        ref: "Isaías 7 y 9",
        chapter: 7,
        title: "Emanuel",
        text: "La señal de la virgen que da a luz un hijo, y el niño que nos es nacido, con el principado sobre su hombro.",
      },
      {
        ref: "Isaías 40",
        chapter: 40,
        title: "Consolad a mi pueblo",
        text: "El consuelo de Dios para los desterrados, que culmina en la promesa de que los que esperan al SEÑOR tendrán nuevas fuerzas.",
      },
      {
        ref: "Isaías 53",
        chapter: 53,
        title: "El Siervo que sufre",
        text: "“Herido fué por nuestras rebeliones … y por su llaga fuimos nosotros curados” (53:5).",
      },
      {
        ref: "Isaías 55",
        chapter: 55,
        title: "Venid a las aguas",
        text: "Una invitación a los sedientos sin dinero, y la certeza de que la palabra de Dios no vuelve vacía.",
      },
      {
        ref: "Isaías 65",
        chapter: 65,
        title: "Cielos nuevos y tierra nueva",
        text: "La promesa de Dios de un mundo recreado, donde ya no habrá llanto y el lobo y el cordero pacerán juntos.",
      },
    ],
    inScripture: [
      "A Isaías se le nombra en el Nuevo Testamento más que a ningún otro profeta. Mateo ve en el nacimiento de Jesús el cumplimiento de la promesa de Emanuel (Mateo 1:23), Juan el Bautista es la voz que clama en el desierto (Isaías 40:3), y en Nazaret Jesús lee Isaías 61 y dice que hoy se ha cumplido (Lucas 4:16-21).",
      "Felipe explica Isaías 53 al eunuco etíope y le anuncia a Jesús (Hechos 8:32-35). Pablo cita a Isaías para mostrar que también los gentiles son llamados a la salvación (Romanos 10 y 15), y Apocalipsis 21 retoma los cielos nuevos y la tierra nueva de Isaías 65. Con razón se llama a veces a Isaías el evangelista del Antiguo Testamento.",
    ],
    readingTip:
      "No leas Isaías de una vez, sino por bloques, teniendo presentes a los reyes de Judá; 2 Reyes 15-20 da el trasfondo de la primera parte. Marca los nombres de Dios y cada lugar donde aparece un Rey o un Siervo futuro. En las profecías sobre las naciones ayuda un mapa. Si tienes poco tiempo, empieza con los capítulos 6, 40 y 52-53.",
    related: [
      { slug: "2-koningen", reason: "La historia de Acaz y Ezequías, con el mismo sitio que en Isaías 36-39." },
      { slug: "micha", reason: "Un contemporáneo de Isaías con un mensaje afín sobre la justicia y el Gobernante que ha de venir." },
      { slug: "mattheus", reason: "El evangelio que ve cumplidas en Jesús las promesas de Isaías sobre Emanuel y el Siervo." },
    ],
  },
  {
    slug: "jeremia",
    aboutAnswer:
      "Jeremías trata de los últimos años del reino de Judá y del profeta que tuvo que anunciar la caída de Jerusalén. El libro muestra el juicio de Dios sobre un pueblo infiel, pero también su promesa de regreso y de un nuevo pacto, escrito en el corazón.",
    author: {
      answer:
        "El libro contiene las palabras del profeta Jeremías hijo de Hilcías, de una familia de sacerdotes de Anatot (1:1). Su secretario Baruc escribió muchas de ellas, como cuenta el propio libro (36:4).",
      detail:
        "Jeremías dictó sus profecías a Baruc, y cuando el rey Joacim quemó aquel rollo, Baruc volvió a escribirlo todo, añadiendo más palabras (36:32). Existen dos formas del libro: la traducción griega es alrededor de una octava parte más corta y tiene un orden distinto del texto hebreo. Los investigadores críticos cuentan con una elaboración posterior; los intérpretes ortodoxos ven el libro como obra de Jeremías y Baruc.",
    },
    date: {
      answer:
        "Jeremías profetizó desde el año trece del rey Josías, 627 a.C., hasta después de la caída de Jerusalén en 586 a.C. El último capítulo menciona un hecho de hacia el 560 a.C., así que el libro recibió su forma final después.",
      detail:
        "Fueron años dramáticos. Josías reformó el culto, pero murió en batalla en 609 a.C. Después Judá quedó a merced de Egipto y Babilonia. Nabucodonosor derrotó a Egipto en Carquemis (605 a.C.), en 597 a.C. deportó al rey Joaquín y en 586 a.C. destruyó Jerusalén y el templo. Jeremías lo vivió todo: fue objeto de burlas, encarcelado y finalmente llevado a Egipto contra su voluntad por compatriotas que huían.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Llamado y denuncia",
        text: "Dios conocía a Jeremías antes de que naciera, y le da palabras para arrancar y destruir, para edificar y plantar. Dos imágenes confirman el llamado: una vara de almendro y una olla que hierve desde el norte. El pueblo ha dejado la fuente de agua viva por cisternas rotas (2:13). En la puerta del templo Jeremías advierte que el edificio no es refugio para quien obra injusticia (7).",
      },
      {
        range: "11-20",
        chapter: 11,
        title: "Las confesiones",
        text: "Incluso los hombres de su pueblo natal quieren matar a Jeremías. En sus quejas habla directamente a Dios, a veces desesperado. Acciones simbólicas hacen visible el mensaje: un cinto de lino podrido, el alfarero que vuelve a formar una vasija malograda, una vasija que se rompe. Tras una noche en el cepo, Jeremías dice que quiere callar, pero que la palabra arde como fuego en sus huesos (20:9).",
      },
      {
        range: "21-33",
        chapter: 21,
        title: "Reyes y restauración",
        text: "Jeremías juzga a los reyes de Judá, pero promete un Renuevo justo de David, “JEHOVÁ, JUSTICIA NUESTRA” (23:6). Desenmascara a los falsos profetas, predice setenta años bajo Babilonia y escribe a los desterrados que edifiquen casas y procuren la paz de la ciudad (29:7). Los capítulos 30-33 se llaman el libro de la consolación: el regreso, el nuevo pacto y un campo que Jeremías compra mientras el enemigo está a las puertas.",
      },
      {
        range: "34-45",
        chapter: 34,
        title: "Sitio y caída",
        text: "En prosa, el libro cuenta cómo el rey Joacim quema el rollo trozo a trozo y cómo Jeremías es arrojado a una cisterna llena de lodo, de la que lo saca el etíope Ebed-melec. Jerusalén cae (39). Los que quedan asesinan al gobernador Gedalías y huyen a Egipto, contra la palabra de Dios, donde Jeremías sigue advirtiendo. Un capítulo breve anima a Baruc.",
      },
      {
        range: "46-52",
        chapter: 46,
        title: "Sobre las naciones",
        text: "Jeremías fue llamado a ser profeta a las naciones (1:5), y aquí resuenan sus profecías contra Egipto, Filistea, Moab, Amón, Edom, Damasco y Elam. La más larga es la que trata de la propia Babilonia (50-51): también cae la potencia mundial que destruyó Jerusalén. El libro se cierra con un relato de la caída de Jerusalén y la liberación del rey Joaquín en Babilonia.",
      },
    ],
    themes: [
      {
        title: "Un corazón enfermo y un corazón nuevo",
        text: "“Engañoso es el corazón más que todas las cosas” (17:9). Jeremías ve que el problema del pueblo es más hondo que unos pecados sueltos: el corazón mismo está corrompido, como el leopardo no puede cambiar sus manchas (13:23). Por eso Dios promete en 31:33 escribir su ley en el corazón.",
      },
      {
        title: "Profecía verdadera y falsa",
        text: "Jeremías está a menudo solo frente a profetas que prometen paz donde no hay paz (6:14; 23). El choque con Hananías, que rompe el yugo de madera del cuello de Jeremías (28), muestra lo difícil que puede ser distinguir. El criterio, al final, es si la palabra viene de Dios mismo y se cumple.",
      },
      {
        title: "Esperanza en medio del juicio",
        text: "El mensaje de Jeremías es sombrío en su mayor parte, pero nunca sin esperanza. Escribe a los desterrados que Dios tiene pensamientos de paz sobre ellos (29:11), promete el regreso (30-31) y durante el sitio compra un campo como señal de que se volverán a comprar heredades (32).",
      },
    ],
    passages: [
      {
        ref: "Jeremías 1",
        chapter: 1,
        title: "El llamado",
        text: "Un joven que dice que no sabe hablar, y un Dios que pone sus palabras en su boca.",
      },
      {
        ref: "Jeremías 7",
        chapter: 7,
        title: "El discurso del templo",
        text: "Una advertencia contra confiar en el templo sin practicar la justicia, citada por Jesús al purificar el templo.",
      },
      {
        ref: "Jeremías 18",
        chapter: 18,
        title: "En casa del alfarero",
        text: "Dios como el alfarero que da forma al pueblo y puede volver a formarlo, si se convierte.",
      },
      {
        ref: "Jeremías 29",
        chapter: 29,
        title: "La carta a los desterrados",
        text: "Edifiquen casas, planten huertos, procuren la paz de la ciudad y sepan que después de setenta años Dios los visitará.",
      },
      {
        ref: "Jeremías 31",
        chapter: 31,
        title: "El nuevo pacto",
        text: "“Daré mi ley en sus entrañas, y escribiréla en sus corazones” (31:33).",
      },
      {
        ref: "Jeremías 36",
        chapter: 36,
        title: "El rollo quemado",
        text: "El rey Joacim corta en pedazos la palabra de Dios y la quema, pero la palabra se vuelve a escribir.",
      },
    ],
    inScripture: [
      "Jeremías vivió en el período que describen 2 Reyes 22-25 y 2 Crónicas 34-36, y más tarde Daniel lee su anuncio de setenta años de exilio (Daniel 9:2), que se menciona también en el regreso bajo Ciro (Esdras 1:1). Lamentaciones es el canto de duelo que sigue a su mensaje.",
      "El Nuevo Testamento recurre sobre todo al nuevo pacto. En la cena, Jesús habla del nuevo pacto en su sangre (Lucas 22:20), y Hebreos 8 cita entero Jeremías 31:31-34. Mateo ve en el llanto de Raquel por sus hijos (31:15) una imagen de la matanza de los niños de Belén. Algunos pensaban que Jesús era Jeremías (Mateo 16:14), y de hecho él también lloró sobre Jerusalén.",
    ],
    readingTip:
      "Jeremías no está ordenado cronológicamente, así que ten a mano un esquema de los reyes: Josías, Joacim, Joaquín y Sedequías. Lee los capítulos narrativos 26-29 y 34-45 si pierdes el hilo. Marca las confesiones (entre otras, 11-12, 15 y 20) y el libro de la consolación (30-33), porque ahí se oye el corazón del profeta y el de Dios.",
    related: [
      { slug: "klaagliederen", reason: "El lamento por la Jerusalén destruida, unido desde antiguo a Jeremías." },
      { slug: "2-koningen", reason: "Los últimos reyes de Judá y la caída de Jerusalén, como marco histórico." },
      { slug: "hebreeen", reason: "Hebreos 8 cita completa la promesa de Jeremías sobre el nuevo pacto." },
    ],
  },
  {
    slug: "klaagliederen",
    aboutAnswer:
      "Lamentaciones trata del duelo por Jerusalén tras su destrucción por Babilonia en 586 a.C. En cinco poemas el pueblo se lamenta de su sufrimiento, reconoce su culpa y, en medio de las ruinas, se aferra a la fidelidad de Dios.",
    author: {
      answer:
        "El libro no nombra a un autor. La tradición judía y cristiana lo atribuye al profeta Jeremías, que vivió en persona la caída de Jerusalén.",
      detail:
        "Esa atribución es antigua: la traducción griega abre el libro con una frase sobre Jeremías que llora, y en nuestras Biblias va justo después de sus profecías. 2 Crónicas 35:25 cuenta también que Jeremías compuso endechas, aunque allí se trata de la muerte de Josías. Muchos estudiosos piensan en uno o varios testigos oculares distintos, porque algunos versículos no suenan como Jeremías. El propio libro deja abierta la cuestión.",
    },
    date: {
      answer:
        "Poco después de la destrucción de Jerusalén en 586 a.C., probablemente antes del regreso del exilio en 538 a.C. Los detalles tan vivos apuntan a un testigo ocular.",
      detail:
        "Tras un sitio de año y medio, los babilonios habían tomado la ciudad, quemado el templo, derribado los muros y deportado a gran parte de la población. Quien se quedó vivía entre ruinas, con hambre, humillación y la duda de si Dios había abandonado para siempre a su pueblo. Estos poemas les dieron palabras. En la tradición judía se siguen leyendo el nueve de Av, el día de luto por la destrucción del templo.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "La ciudad solitaria",
        text: "Jerusalén está sentada sola como una viuda y llora en la noche, y una y otra vez se repite que no tiene quien la consuele. A la mitad habla la ciudad misma y pregunta a los que pasan si hay dolor como su dolor (1:12). Reconoce: “Jehová es justo”, porque ella se rebeló (1:18). El poema sigue el alfabeto hebreo en 22 versículos.",
      },
      {
        range: "2",
        chapter: 2,
        title: "El día de la ira de Dios",
        text: "El segundo poema dice en voz alta lo incómodo: el Señor mismo se ha vuelto como un enemigo. Ha desechado su altar, ha abandonado su santuario y ha hecho derribar los muros. Los profetas habían visto visiones vanas y necias y no habían descubierto el pecado del pueblo (2:14). El poema termina con imágenes de hambre casi imposibles de leer.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Yo soy el hombre",
        text: "Ahora habla un solo hombre que ha sentido la vara de Dios: cercado, puesto en tinieblas, con su oración cerrada fuera. Entonces, a la mitad, vuelve en sí y decide esperar. Las misericordias de Dios son nuevas cada mañana; “grande es tu fidelidad” (3:23). Bueno es esperar en silencio la salvación del SEÑOR, porque el Señor no desecha para siempre. El poema tiene 66 versículos, tres por letra.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Antes y ahora",
        text: "El oro se ha oscurecido: los nobles que antes brillaban como la leche están irreconocibles, negros. Los niños piden pan y nadie se lo reparte. El castigo se dice mayor que el de Sodoma, y sacerdotes y profetas tienen culpa en ello. El pueblo esperaba ayuda de un aliado que no llegó, y el rey ungido fue capturado.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Oración",
        text: "El final ya no es un acróstico, pero sigue teniendo 22 versículos. El pueblo ora unido: “Acuérdate, oh Jehová”, y enumera su desgracia, desde la heredad en manos de extraños hasta los jóvenes obligados a moler. Confiesa: “¡ay ahora de nosotros! porque pecamos” (5:16). Pide a Dios que lo vuelva a él, y termina preguntando si acaso lo ha desechado del todo.",
      },
    ],
    themes: [
      {
        title: "Un duelo que se dirige a Dios",
        text: "Lamentaciones enseña que el duelo tiene un lugar en la fe. El libro no pasa por encima del dolor, sino que lo lleva ante Dios, hasta en los detalles más duros. La estricta forma alfabética (1-4) ayuda a decir lo insoportable, letra por letra.",
      },
      {
        title: "La ira de Dios y la fidelidad de Dios",
        text: "El libro dice con franqueza que la destrucción es juicio de Dios (2:1-8). Y sin embargo ese mismo Dios es la única esperanza: sus misericordias nunca se acaban (3:22), y no aflige de corazón a las personas (3:33). El libro mantiene las dos cosas sin resolver la tensión.",
      },
      {
        title: "Confesar la culpa sin buscar chivos expiatorios",
        text: "No se echa la culpa a nadie más. La ciudad, los profetas, los sacerdotes y el pueblo reconocen su pecado (1:18; 4:13; 5:16). Precisamente esa sinceridad abre el camino a la oración por la restauración y al llamado a examinar los propios caminos y volver al SEÑOR (3:40).",
      },
    ],
    passages: [
      {
        ref: "Lamentaciones 1:12",
        chapter: 1,
        title: "Si hay dolor como mi dolor",
        text: "Jerusalén pide a los que pasan que miren. La iglesia ha oído también estas palabras en el sufrimiento de Cristo.",
      },
      {
        ref: "Lamentaciones 2",
        chapter: 2,
        title: "El Señor como enemigo",
        text: "Una queja de una franqueza estremecedora sobre Dios, que ha desechado su propio santuario y su ciudad.",
      },
      {
        ref: "Lamentaciones 3:21-26",
        chapter: 3,
        title: "Nuevas cada mañana",
        text: "El punto de giro del libro: esperanza en las misericordias del SEÑOR, en medio de la oscuridad.",
      },
      {
        ref: "Lamentaciones 3:31-33",
        chapter: 3,
        title: "No desecha para siempre",
        text: "El Señor no desecha para siempre, ni aflige ni acongoja de corazón a las personas.",
      },
      {
        ref: "Lamentaciones 5",
        chapter: 5,
        title: "Vuélvenos, oh SEÑOR, a ti",
        text: "Una oración final en común que termina con una pregunta abierta a Dios.",
      },
    ],
    inScripture: [
      "Lamentaciones muestra cómo se cumplieron las advertencias de Levítico 26 y Deuteronomio 28, hasta el hambre. El relato de la caída está en 2 Reyes 25 y en Jeremías 39 y 52, y el libro comparte su lenguaje con salmos de lamento como el 74, el 79 y el 137. El himno “Grande es tu fidelidad” se basa en 3:22-23.",
      "Jesús lloró sobre Jerusalén al ver el juicio que volvería a caer sobre la ciudad (Lucas 19:41-44), y camino a la cruz dijo a las hijas de Jerusalén que no lloraran por él, sino por ellas mismas (Lucas 23:28). En él Dios mismo cargó la ira que describe Lamentaciones, para que la fidelidad de 3:23 tuviera la última palabra para su pueblo.",
    ],
    readingTip:
      "Lee un poema cada vez y deja que te cale; las prisas no van con un canto de duelo. En cada capítulo fíjate en quién habla: un narrador, la ciudad, un hombre o todo el pueblo. Lee 3:21-33 muy despacio y pregúntate por qué la cumbre de la esperanza está justo en el centro. Por último, lee Jeremías 39 o 52 como trasfondo.",
    related: [
      { slug: "jeremia", reason: "El profeta que anunció la caída de Jerusalén y la vivió." },
      { slug: "psalmen", reason: "Salmos de lamento como el 74, el 79 y el 137 lloran la misma destrucción." },
      { slug: "nehemia", reason: "La reconstrucción de los muros de Jerusalén, generaciones después de este duelo." },
    ],
  },
];
