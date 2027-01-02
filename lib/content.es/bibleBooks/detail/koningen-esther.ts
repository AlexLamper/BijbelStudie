import type { BookDetail } from "../../../content/bibleBooks/types";

/** 1 Koningen a Esther. Page-only content, see BookDetail in ../types. */
export const DETAIL_KONINGEN_ESTHER: BookDetail[] = [
  {
    slug: "1-koningen",
    aboutAnswer:
      "1 Reyes trata del esplendor de Salomón y la construcción del templo en Jerusalén, y de la división del reino que viene después. En la segunda mitad, el profeta Elías se enfrenta al rey Acab y al culto a Baal.",
    author: {
      answer:
        "1 Reyes no dice quién lo escribió. La tradición judía (el Talmud) atribuye los libros de los Reyes al profeta Jeremías; muchos intérpretes hablan con más cautela de un historiador profético desconocido de la época del exilio.",
      detail:
        "El autor trabajó con fuentes que él mismo nombra, como el libro de los hechos de Salomón (11:41) y las crónicas de los reyes de Israel y de Judá (14:19, 29). Su medida es siempre la misma: ¿sirvió el rey solo al SEÑOR, o dejó en pie los ídolos y los altos? Como esa medida coincide tanto con Deuteronomio, los estudiosos suelen hablar de una historiografía deuteronomista. Fuera quien fuera, escribió como profeta y no como cronista de la corte.",
    },
    date: {
      answer:
        "1 y 2 Reyes recibieron su forma definitiva durante el exilio en Babilonia, después del 561 a.C., el año en que el rey Joaquín fue liberado. Los hechos de 1 Reyes abarcan aproximadamente los años 970 a 850 a.C.",
      detail:
        "Los primeros lectores estaban en Babilonia, sin templo y sin rey. Para ellos este libro no era nostalgia del pasado, sino una explicación: ¿cómo pudo caer tan hondo el reino de Salomón? La respuesta no está en el poder de Asiria o de Babilonia, sino en la infidelidad de los reyes y del pueblo. Aun así, el libro deja abierta la esperanza. La oración de Salomón en la dedicación ya cuenta con desterrados que en una tierra lejana recapacitan y oran hacia este lugar (8:46-50).",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "Salomón",
        text: "Salomón llega al trono tras una lucha de poder con su hermano Adonías y pide en Gabaón sabiduría para juzgar al pueblo. Esa sabiduría se ve en el caso de dos mujeres y un niño; su riqueza, en la visita de la reina de Sabá. El corazón del bloque es el templo: siete años de obras, el arca en el lugar santísimo y una oración que incluye también al extranjero. Pero en su vejez sus muchas mujeres arrastran su corazón tras otros dioses.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "La división",
        text: "Roboam se niega a aliviar las pesadas cargas de su padre y escucha a sus consejeros jóvenes. Diez tribus siguen su propio camino con Jeroboam, que levanta altares en Dan y en Bet-el para mantener a su pueblo lejos de Jerusalén. Después, en el norte, se suceden reinados breves, con conspiraciones y asesinatos, hasta que Omri funda la ciudad de Samaria y su hijo Acab llega a ser rey.",
      },
      {
        range: "17-19",
        chapter: 17,
        title: "Elías",
        text: "Sin previo aviso, Elías se presenta ante Acab y anuncia una sequía. Dios lo sustenta por medio de cuervos junto al arroyo Querit y por medio de una viuda pagana en Sarepta, cuyo hijo Elías recibe de vuelta de la muerte. En el Carmelo cae el fuego del SEÑOR, pero poco después Elías huye de Jezabel. En Horeb no recibe reproches, sino pan, descanso, un silbo apacible y un nuevo encargo.",
      },
      {
        range: "20-22",
        chapter: 20,
        title: "Acab",
        text: "Acab gana dos batallas contra Ben-adad de Siria, pero lo deja ir con condiciones. Por la viña de Nabot, Jezabel hace apedrear a un inocente, y Elías anuncia el juicio; como Acab se humilla, recibe un aplazamiento. En el último capítulo, Micaías hijo de Imla es el único profeta que dice la verdad. Acab se disfraza en la batalla y aun así lo alcanza una flecha disparada al azar.",
      },
    ],
    themes: [
      {
        title: "La sabiduría como don de Dios",
        text: "La sabiduría de Salomón es un don, pedido en oración (3:9-12), que se hace visible en la justicia, el gobierno y el conocimiento de plantas y animales (capítulo 4). Lo trágico es que ese mismo rey sabio deja que desvíen su corazón (11:4). La sabiduría solo guarda a quien sigue temiendo al SEÑOR.",
      },
      {
        title: "Dios, que habita con su pueblo",
        text: "El templo es el centro del libro. Salomón sabe que los cielos de los cielos no pueden contener a Dios (8:27), y aun así Dios promete que su nombre, sus ojos y su corazón estarán en esa casa (9:3). Esa cercanía es gracia, pero no una garantía: quien sirve a otros dioses pierde también el templo (9:6-9).",
      },
      {
        title: "Solo el SEÑOR",
        text: "En el Carmelo, Elías pregunta hasta cuándo el pueblo va a claudicar entre dos pensamientos (18:21). Esa pregunta recorre todo el libro: los becerros de Jeroboam, el Baal de Jezabel, los altos en Judá. Dios no se deja repartir, y se reserva en Israel siete mil cuyas rodillas no se han doblado ante Baal (19:18).",
      },
    ],
    passages: [
      {
        ref: "1 Reyes 3",
        chapter: 3,
        title: "Salomón pide sabiduría",
        text: "Un sueño en Gabaón, una oración humilde y enseguida el juicio sobre el niño de dos mujeres.",
      },
      {
        ref: "1 Reyes 8",
        chapter: 8,
        title: "La dedicación del templo",
        text: "La nube llena la casa, y Salomón ora por el pecado, la sequía, la guerra, el destierro e incluso por el extranjero.",
      },
      {
        ref: "1 Reyes 12",
        chapter: 12,
        title: "El reino se divide",
        text: "Un rey que no quiere escuchar y un nuevo rey que pone becerros de oro en Dan y en Bet-el.",
      },
      {
        ref: "1 Reyes 17",
        chapter: 17,
        title: "La viuda de Sarepta",
        text: "Una tinaja de harina que no se vacía y una botija de aceite que no se acaba, en casa de una mujer pagana fuera de Israel.",
      },
      {
        ref: "1 Reyes 18",
        chapter: 18,
        title: "Elías en el Carmelo",
        text: "Cuatrocientos cincuenta profetas de Baal frente a un solo profeta del SEÑOR, y fuego del cielo sobre un altar empapado.",
      },
      {
        ref: "1 Reyes 19",
        chapter: 19,
        title: "El silbo apacible",
        text: "Después del viento, el terremoto y el fuego, Dios viene en la quietud a un Elías agotado en Horeb.",
      },
    ],
    inScripture: [
      "1 Reyes es la continuación de 2 Samuel y muestra qué pasa con la promesa de Dios a David (2 Samuel 7). El templo de Salomón cumple una línea que empezó con el tabernáculo en Éxodo. Crónicas vuelve a contar más tarde el mismo período, para quienes regresaron de Babilonia.",
      "El Nuevo Testamento también recurre a menudo a este libro. Jesús dice que ha llegado alguien más grande que Salomón (Mateo 12:42) y habla de su cuerpo como el templo (Juan 2:19-21). Señala a la viuda de Sarepta para mostrar que la gracia de Dios va también más allá de Israel (Lucas 4:25-26). Santiago llama a Elías un hombre sujeto a semejantes pasiones que nosotros, cuya oración fue escuchada (Santiago 5:17-18), y en el monte de la transfiguración Elías está junto al Señor Jesús.",
    ],
    readingTip:
      "Lee 1 Reyes con un lápiz en la mano y anota de cada rey dos cosas: cuánto tiempo reinó y qué juicio da el autor sobre él. Así verás surgir por sí solo el patrón del libro. Los capítulos 17 a 19, en cambio, léelos de una vez: las historias de Elías forman un solo relato continuo y así se aprecian mejor.",
    related: [
      { slug: "2-samuel", reason: "La historia previa: David y la promesa de una casa que permanecerá para siempre." },
      { slug: "2-koningen", reason: "Lo que sigue: Eliseo, la caída de Samaria y por último la de Jerusalén." },
      { slug: "2-kronieken", reason: "Salomón y los reyes de Judá, contados de nuevo para los desterrados que volvieron." },
    ],
  },
  {
    slug: "2-koningen",
    aboutAnswer:
      "2 Reyes trata de los últimos siglos de los reinos de Israel y Judá: los milagros de Eliseo, la caída de Samaria en 722 a.C., las reformas de Ezequías y Josías, y la destrucción de Jerusalén por Babilonia.",
    author: {
      answer:
        "2 Reyes tampoco nombra a un autor; en origen formaba un solo libro con 1 Reyes. La tradición judía señala a Jeremías; otros piensan en un historiador profético desconocido del exilio.",
      detail:
        "El gran parecido entre 2 Reyes 24-25 y Jeremías 52 muestra lo cerca que está el libro del círculo de Jeremías. A la vez, el autor remite una y otra vez a fuentes más antiguas, como las crónicas de los reyes de Judá, e incluye largos relatos sobre profetas. El resultado es una historia con mirada profética: lo que decide el desenlace no es quién ganó las guerras, sino cómo trataron los reyes la palabra de Dios.",
    },
    date: {
      answer:
        "2 Reyes se terminó durante el exilio: el último hecho que menciona es la liberación de Joaquín hacia el 561 a.C. El libro abarca aproximadamente del 850 al 561 a.C.",
      detail:
        "Los lectores estaban en Babilonia o entre las ruinas de Judá. Se preguntaban si Dios los había abandonado o si no podía nada contra los dioses de Babilonia. 2 Reyes da otra respuesta: el juicio vino del SEÑOR mismo, después de siglos de advertencias por medio de sus siervos los profetas (17:13). Quien lo reconoce ve también el rayo de luz del final: la línea de David sigue viva, a la mesa del rey de Babilonia.",
    },
    structure: [
      {
        range: "1-8",
        chapter: 1,
        title: "Eliseo",
        text: "Elías es arrebatado en un torbellino y Eliseo recoge su manto. Sigue una serie de milagros, a menudo pequeños y domésticos: agua que se vuelve sana, una vasija de aceite que no deja de fluir, un hijo para una mujer de Sunem, un potaje envenenado que se puede comer. El más conocido es el de Naamán, el general sirio que tiene que lavarse siete veces en el Jordán. En los capítulos 6 y 7, Dios libra a la Samaria sitiada de una manera que nadie creía posible.",
      },
      {
        range: "9-17",
        chapter: 9,
        title: "El fin de Israel",
        text: "Por encargo de Eliseo, Jehú es ungido rey. Extermina con sangre la casa de Acab y el culto a Baal, pero deja en pie los becerros de Jeroboam. En Judá, Atalía toma el poder; al pequeño Joás lo esconden en el templo y más tarde lo coronan. Después los últimos reyes del norte se suceden rápidamente, hasta que Asiria toma Samaria. El capítulo 17 explica con detalle por qué ocurrió.",
      },
      {
        range: "18-20",
        chapter: 18,
        title: "Ezequías",
        text: "Ezequías confía en el SEÑOR como ningún rey de Judá antes ni después de él (18:5). Incluso hace pedazos la serpiente de metal de Moisés, que se había convertido en objeto de culto. Cuando Senaquerib amenaza Jerusalén, Ezequías extiende la carta amenazante delante del SEÑOR, e Isaías trae la respuesta: el asirio no entrará en la ciudad. El bloque termina con la curación de Ezequías y una visita imprudente de embajadores de Babilonia.",
      },
      {
        range: "21-25",
        chapter: 21,
        title: "El fin de Judá",
        text: "Manasés reina cincuenta y cinco años y hace a Judá peor que las naciones expulsadas delante de Israel. Su nieto Josías, al reparar el templo, encuentra el libro de la ley, rasga sus vestidos y lleva a cabo la reforma más profunda que Judá ha conocido. Aun así, llega el juicio. Nabucodonosor sitia Jerusalén, deporta a los reyes y al pueblo y quema el templo. El final menciona la gracia que Joaquín recibe en Babilonia.",
      },
    ],
    themes: [
      {
        title: "La palabra del SEÑOR se cumple",
        text: "El autor anota una y otra vez que algo sucedió conforme a la palabra del SEÑOR, dicha por un profeta. Los anuncios de Eliseo se cumplen, y también las palabras de juicio sobre la casa de Acab y sobre Jerusalén (10:10; 24:2). La palabra de Dios resulta ser la verdadera fuerza que mueve la historia.",
      },
      {
        title: "La paciencia de Dios y su juicio",
        text: "El juicio no llega de repente. Durante siglos Dios envía profetas, y los reyes que se humillan reciben un aplazamiento, como Josías (22:18-20). Pero la paciencia no es indiferencia. La explicación de 17:7-23 muestra que el exilio fue el resultado de una larga y consciente elección contra el SEÑOR.",
      },
      {
        title: "Gracia para los de fuera",
        text: "Llama la atención cuántos milagros son para personas al margen: la viuda pobre de un profeta, una mujer de Sunem, un enemigo sirio con lepra y cuatro leprosos que son los primeros en descubrir la buena noticia (capítulo 7). La confesión de Naamán de que no hay Dios en toda la tierra, sino en Israel (5:15), es uno de los puntos culminantes del libro.",
      },
    ],
    passages: [
      {
        ref: "2 Reyes 2",
        chapter: 2,
        title: "Elías sube al cielo",
        text: "Un carro de fuego, un torbellino y Eliseo que pide las dos partes del espíritu de su maestro.",
      },
      {
        ref: "2 Reyes 5",
        chapter: 5,
        title: "Naamán el sirio",
        text: "Un poderoso general aprende que la curación no se compra y que no llega según sus condiciones.",
      },
      {
        ref: "2 Reyes 6",
        chapter: 6,
        title: "Carros de fuego alrededor de Eliseo",
        text: "Un criado asustado solo ve el ejército enemigo, hasta que se le abren los ojos para ver quiénes están con ellos.",
      },
      {
        ref: "2 Reyes 17",
        chapter: 17,
        title: "La caída de Samaria",
        text: "El reino del norte es deportado a Asiria, y sigue una larga explicación de la causa.",
      },
      {
        ref: "2 Reyes 19",
        chapter: 19,
        title: "La oración de Ezequías",
        text: "Una carta amenazante de Senaquerib, extendida delante del SEÑOR en el templo, y una noche en la que el ejército asirio es derrotado.",
      },
      {
        ref: "2 Reyes 22-23",
        chapter: 22,
        title: "Josías y el libro de la ley",
        text: "Se halla un libro olvidado, que pone en movimiento a un joven rey y a todo un pueblo.",
      },
    ],
    inScripture: [
      "2 Reyes es la línea de tiempo que está debajo de muchos libros proféticos. Amós y Oseas predican en los años previos a la caída de Samaria, Isaías acompaña a Ezequías y Jeremías vive los últimos reyes de Judá. El final del libro se retoma en Crónicas, Esdras y Nehemías.",
      "En el Nuevo Testamento, Jesús señala a Naamán como prueba de que la gracia de Dios alcanza también a los paganos (Lucas 4:27). Juan el Bautista viene con el espíritu y el poder de Elías (Lucas 1:17). Y la delgada línea de David con la que termina el libro sigue en la genealogía de Mateo 1, donde Jeconías, es decir, Joaquín, está entre la deportación a Babilonia y el nacimiento de Cristo.",
    ],
    readingTip:
      "Lee los capítulos 1 a 8 como una colección de relatos sobre Eliseo, y a partir del capítulo 9 lleva un esquema sencillo con dos columnas: reyes de Israel y reyes de Judá. Así no te perderás entre los nombres, sobre todo cuando en los dos reinos gobiernan un Joram y un Ocozías. Con los capítulos 18 a 20 lee también Isaías 36 a 39.",
    related: [
      { slug: "1-koningen", reason: "El comienzo de la historia: Salomón, la división y el profeta Elías." },
      { slug: "jesaja", reason: "El profeta junto al rey Ezequías, con el mismo relato del sitio de Senaquerib." },
      { slug: "klaagliederen", reason: "El luto por Jerusalén después de la destrucción con la que termina 2 Reyes." },
    ],
  },
  {
    slug: "1-kronieken",
    aboutAnswer:
      "1 Crónicas trata de las raíces y el culto de Israel, contados para quienes volvieron del exilio. Tras nueve capítulos de genealogías viene el reinado de David, con énfasis en el arca, el pacto de Dios con David y la preparación del templo.",
    author: {
      answer:
        "El autor no da su nombre y suele llamarse el cronista. La tradición judía atribuye Crónicas a Esdras, sacerdote y escriba; es muy posible, pero no se puede demostrar.",
      detail:
        "El propio libro dice mucho sobre el autor. Conoce bien el servicio del templo, nombra a levitas, cantores y porteros, y toma largos pasajes de Samuel y Reyes. Además remite a fuentes proféticas, como las crónicas de Samuel vidente, del profeta Natán y de Gad vidente (29:29). Por eso muchos intérpretes piensan en un levita o sacerdote del círculo del segundo templo. La coincidencia entre el final de Crónicas y el comienzo de Esdras encaja con la tradición que los une.",
    },
    date: {
      answer:
        "Crónicas se escribió después del regreso de Babilonia, probablemente en los siglos V o IV a.C. Las genealogías llegan hasta algunas generaciones después de Zorobabel (3:19-24).",
      detail:
        "Los lectores vivían en la pequeña provincia persa de Judá. El templo estaba en pie otra vez, pero no había un rey de la casa de David, y el territorio era una fracción del reino de Salomón. Ya conocían la historia por Samuel y Reyes; lo que necesitaban era una nueva lectura de ella. El cronista muestra que son los herederos de las promesas de Dios y que un culto puro es su primer llamado.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Genealogías",
        text: "De Adán, pasando por Noé y Abraham, a los doce hijos de Israel. Judá y Leví reciben más espacio, porque de esas tribus vienen la realeza y el culto. Entre los nombres hay relatos breves, como una oración pidiendo bendición en 4:9-10 y una victoria tras clamar a Dios en 5:20. El bloque termina con los que volvieron a vivir en Jerusalén después del exilio.",
      },
      {
        range: "10-12",
        chapter: 10,
        title: "De Saúl a David",
        text: "Saúl recibe solo un capítulo: su muerte en el monte de Gilboa, con la explicación de que se había rebelado contra el SEÑOR (10:13-14). Después todo Israel unge a David rey en Hebrón, y él toma Jerusalén. Largas listas de valientes y de hombres que se pasaron a su lado muestran lo amplio que fue el apoyo a David, en todas las tribus.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "El arca y la promesa",
        text: "El primer intento de llevar el arca a Jerusalén termina con la muerte de Uza. En el segundo, los levitas llevan el arca como manda la ley, y David nombra cantores con un salmo de alabanza (16:8-36). Luego David quiere edificar una casa para Dios, pero Dios le promete a él una casa: un reino que permanecerá para siempre.",
      },
      {
        range: "18-29",
        chapter: 18,
        title: "La preparación del templo",
        text: "Las guerras de David se cuentan brevemente; él no puede edificar el templo porque ha derramado mucha sangre (22:8). El censo trae una plaga, y la era de Ornán se convierte en el lugar del altar. Después David lo dispone todo para Salomón: materiales, turnos de sacerdotes, cantores, porteros y administradores. El libro termina con las ofrendas voluntarias del pueblo y la oración de alabanza de David.",
      },
    ],
    themes: [
      {
        title: "Un pueblo con un pasado",
        text: "Las genealogías le dicen a un pueblo pequeño e inseguro: ustedes pertenecen. Desde Adán (1:1) hasta los que regresaron (capítulo 9) corre una sola línea. La obra de Dios con Israel no quedó rota por el exilio, y los nombres prueban que él conoce a su pueblo personalmente.",
      },
      {
        title: "La alabanza como oficio",
        text: "Mientras Samuel cuenta sobre todo la vida política de David, Crónicas muestra cómo organiza el culto: el arca en Jerusalén, levitas con címbalos, salterios y arpas, alabanza con turnos fijos (capítulos 15-16 y 23-26). Alabar no es aquí algo secundario, sino una tarea para la que se nombra a personas.",
      },
      {
        title: "El reino eterno de David",
        text: "La promesa de 17:11-14 es la bisagra del libro: Dios levantará un hijo de David y afirmará su trono para siempre. Crónicas habla ahí de mi casa y mi reino (17:14), y más tarde Salomón se sienta en el trono del SEÑOR (29:23). El reinado de David es un reflejo del reinado de Dios mismo.",
      },
    ],
    passages: [
      {
        ref: "1 Crónicas 4",
        chapter: 4,
        title: "Una oración pidiendo bendición",
        text: "Entre los nombres de Judá hay una breve oración que pide bendición, ensanche y protección, y Dios la concede (4:9-10).",
      },
      {
        ref: "1 Crónicas 13 y 15",
        chapter: 13,
        title: "El arca va a Jerusalén",
        text: "Un primer intento fallido con un carro nuevo, y un segundo viaje en el que los levitas llevan el arca.",
      },
      {
        ref: "1 Crónicas 16",
        chapter: 16,
        title: "El salmo de gratitud de David",
        text: "Un cántico junto al arca que reúne partes de los Salmos 105, 96 y 106.",
      },
      {
        ref: "1 Crónicas 17",
        chapter: 17,
        title: "El pacto de Dios con David",
        text: "Dios promete a David una casa y un reino eterno, y David responde con una oración llena de asombro.",
      },
      {
        ref: "1 Crónicas 21",
        chapter: 21,
        title: "La era de Ornán",
        text: "Después del pecado del censo, David compra el lugar donde más tarde estará el templo.",
      },
      {
        ref: "1 Crónicas 29",
        chapter: 29,
        title: "Dar de la mano de Dios",
        text: "La oración de David ante las ofrendas para el templo: todo viene de Dios, y lo que el pueblo da lo devuelve de lo recibido de su mano.",
      },
    ],
    inScripture: [
      "En las ediciones impresas de la Biblia hebrea, Crónicas está al final de todo, como resumen de la historia desde Adán hasta Ciro. Vuelve a leer Samuel y Reyes y supone que el lector conoce esos libros. Muchos salmos de Asaf, Hemán y Etán reciben aquí su trasfondo: son los cantores que David nombra (15:17-19).",
      "El Nuevo Testamento empieza de la misma manera, con una genealogía (Mateo 1). La promesa del capítulo 17 resuena en el anuncio a María de que su Hijo recibirá el trono de David su padre y de que su reino no tendrá fin (Lucas 1:32-33). Hebreos 1:5 aplica a Cristo la palabra de que Dios será un Padre para ese Hijo.",
    ],
    readingTip:
      "No te asustes con los primeros nueve capítulos. Léelos como un mapa y fíjate en los lugares donde el autor interrumpe la lista para contar algo breve, porque ahí está su mensaje. Lee después los capítulos sobre David junto a 2 Samuel y anota lo que Crónicas omite y lo que añade. Precisamente en esas diferencias se oye hacia dónde quiere el autor que miren sus lectores.",
    related: [
      { slug: "2-samuel", reason: "El mismo David, pero también con su pecado, su familia y sus crisis." },
      { slug: "2-kronieken", reason: "Lo que sigue: el templo de Salomón y los reyes de Judá hasta Ciro." },
      { slug: "psalmen", reason: "Los cantos de David, Asaf y Hemán, que aquí reciben su lugar en el culto." },
    ],
  },
  {
    slug: "2-kronieken",
    aboutAnswer:
      "2 Crónicas trata del templo de Salomón y los reyes de Judá, desde la construcción del templo hasta su destrucción por Babilonia. El libro muestra una y otra vez cómo responde Dios a la fidelidad, la infidelidad y el arrepentimiento, y termina con la orden de regresar.",
    author: {
      answer:
        "El autor es el mismo cronista anónimo de 1 Crónicas; ambos formaban en origen un solo libro. La tradición judía nombra a Esdras como autor, pero el libro no lo dice.",
      detail:
        "La división en dos libros viene de la traducción griega, la Septuaginta. El autor usa Reyes como fuente principal, pero nombra también otros escritos, como la profecía de Ahías silonita (9:29) y el libro de los reyes de Judá e Israel. Su propia voz se oye sobre todo en lo que añade: oraciones, discursos de profetas y relatos detallados de reformas que Reyes apenas menciona.",
    },
    date: {
      answer:
        "Como 1 Crónicas, este libro se escribió después del exilio, probablemente en los siglos V o IV a.C. Termina con la orden de Ciro del 538 a.C.",
      detail:
        "Los que habían vuelto del exilio vivían en torno a un templo reconstruido pero modesto, y se preguntaban si las promesas de Dios seguían vigentes. 2 Crónicas les muestra cómo trató Dios a Judá a lo largo de los siglos: quien lo buscaba lo hallaba, y quien lo dejaba era dejado (15:2). El libro no termina en las ruinas, sino con el llamado a subir a Jerusalén. Ese llamado valía también para los primeros lectores.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Salomón",
        text: "Salomón pide en Gabaón sabiduría y ciencia, y recibe además riquezas y honra. La mayor parte del bloque trata del templo: materiales y artesanos de Tiro, la construcción en el monte Moriah, el arca que se introduce y el fuego del cielo en la dedicación. Dios se aparece a Salomón de noche con la promesa de 7:14. La caída de Salomón, contada con detalle en Reyes, queda aquí fuera de foco.",
      },
      {
        range: "10-20",
        chapter: 10,
        title: "Los primeros reyes",
        text: "Tras la división, el libro sigue solo a Judá. Roboam se humilla cuando invade el faraón Sisac. Asa busca al SEÑOR y tiene paz, pero al final confía en un aliado y en los médicos en lugar de confiar en Dios. Josafat envía levitas por el país con el libro de la ley, y gana una guerra con cantores al frente en vez de soldados.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "Decadencia",
        text: "Joram se casa con una mujer de la casa de Acab, y tras la muerte de su hijo Atalía extermina casi toda la familia real. El sacerdote Joiada salva al pequeño Joás, pero después de morir Joiada, Joás hace apedrear a su hijo Zacarías. Uzías se hace poderoso y luego soberbio, y queda leproso cuando quiere él mismo quemar incienso en el templo. Por último Acaz cierra las puertas de la casa de Dios.",
      },
      {
        range: "29-36",
        chapter: 29,
        title: "De Ezequías al exilio",
        text: "En el primer mes de su reinado, Ezequías abre las puertas del templo y celebra una gran Pascua, a la que invita también a los que quedaban de las tribus del norte. Manasés se arrepiente estando preso. Josías hace leer el libro de la ley hallado y celebra una Pascua como no había habido desde Samuel. Luego llega el final: el templo quemado, la tierra que reposa setenta años y la orden de Ciro.",
      },
    ],
    themes: [
      {
        title: "Buscar y ser hallado",
        text: "El verbo buscar recorre el libro como un hilo. Quien busca al SEÑOR lo halla (15:2), y los ojos del SEÑOR contemplan toda la tierra para corroborar a los que tienen corazón perfecto para con él (16:9). A los reyes no se les juzga por su poder, sino por hacia dónde se inclinaba su corazón.",
      },
      {
        title: "Arrepentimiento y restauración",
        text: "Donde Reyes a menudo solo anota el juicio, Crónicas cuenta cómo responde Dios a la humillación. Roboam (12:6-7), Ezequías (32:26) e incluso Manasés (33:12-13) experimentan que Dios se deja rogar. Así la promesa de 7:14 se desarrolla a lo largo de todo el libro, rey tras rey.",
      },
      {
        title: "El templo como lugar de encuentro",
        text: "Desde la dedicación (capítulos 5-7) hasta la Pascua de Ezequías (capítulo 30) y la de Josías (capítulo 35): el templo es el lugar donde Dios y su pueblo se encuentran. Por eso la suerte de Judá depende de si las puertas del templo están abiertas y el culto es puro.",
      },
    ],
    passages: [
      {
        ref: "2 Crónicas 6",
        chapter: 6,
        title: "La oración de Salomón en la dedicación",
        text: "De rodillas sobre un estrado delante de todo Israel, Salomón ora por cada necesidad en la que el pueblo clamará a Dios.",
      },
      {
        ref: "2 Crónicas 7",
        chapter: 7,
        title: "Si se humillare mi pueblo",
        text: "La respuesta de Dios de noche, con la conocida promesa de que sanará su tierra (7:14).",
      },
      {
        ref: "2 Crónicas 20",
        chapter: 20,
        title: "Josafat frente a una gran multitud",
        text: "Un rey que reconoce que no sabe qué hacer y un ejército que va a la batalla cantando.",
      },
      {
        ref: "2 Crónicas 30",
        chapter: 30,
        title: "La Pascua de Ezequías",
        text: "Una invitación a todo Israel, también a las tribus del norte devastado, y una fiesta que se alarga siete días más.",
      },
      {
        ref: "2 Crónicas 33",
        chapter: 33,
        title: "Manasés se arrepiente",
        text: "El peor rey de Judá es llevado encadenado a Babilonia, allí ora a Dios y es escuchado.",
      },
      {
        ref: "2 Crónicas 36",
        chapter: 36,
        title: "La orden de Ciro",
        text: "Un rey pagano llama al pueblo de Dios a volver a Jerusalén y reconstruir la casa del SEÑOR.",
      },
    ],
    inScripture: [
      "2 Crónicas corre paralelo a 1 y 2 Reyes, pero con un mensaje propio. El final, la orden de Ciro, reaparece casi palabra por palabra al principio de Esdras, para que la historia continúe allí. En el propio libro se menciona a profetas como Isaías y Jeremías (26:22; 32:20; 36:12, 21).",
      "Jesús menciona la sangre de Zacarías como la última en la lista de justos asesinados, desde Abel (Lucas 11:51). Muchos intérpretes ven en él al Zacarías apedreado en el atrio del templo (24:20-22), y un indicio de que Crónicas ya era entonces el final de las Escrituras. El templo en torno al cual gira todo el libro señala hacia Cristo, en quien Dios vino de verdad a habitar entre los hombres (Juan 1:14).",
    ],
    readingTip:
      "Lee 2 Crónicas rey por rey y haz tres preguntas sobre cada uno: ¿buscó al SEÑOR, cómo respondió a un profeta y cómo terminó? Verás que muchos reyes empiezan bien y terminan mal. Si quieres compararlo con Reyes, usa una Biblia con referencias paralelas; los capítulos 29 a 32 sobre Ezequías son un buen comienzo.",
    related: [
      { slug: "1-kronieken", reason: "La primera parte de la misma obra: las genealogías y David." },
      { slug: "2-koningen", reason: "El mismo período, contado desde Israel y Judá y con más énfasis en el juicio." },
      { slug: "ezra", reason: "Lo que sigue: la orden de Ciro se hace realidad y los desterrados vuelven." },
    ],
  },
  {
    slug: "ezra",
    aboutAnswer:
      "Esdras trata del regreso de los judíos del exilio en Babilonia y de la reconstrucción del templo en Jerusalén. En la segunda mitad, el escriba Esdras vuelve con un nuevo grupo para que el pueblo viva otra vez según la ley de Dios.",
    author: {
      answer:
        "El libro no nombra a un autor, pero los capítulos 7 a 9 están escritos en buena parte en primera persona por Esdras. La tradición judía considera a Esdras autor del libro, y también de Crónicas.",
      detail:
        "Esdras era sacerdote, descendiente de Aarón, y un escriba diligente en la ley de Moisés (7:6). El libro usa muchos documentos: listas de los que volvieron, cartas a los reyes persas y de ellos, y un decreto real que le da autoridad. Parte del texto está en arameo (4:8-6:18 y 7:12-26), la lengua diplomática del imperio persa. En la Biblia hebrea, Esdras y Nehemías formaban en origen un solo libro.",
    },
    date: {
      answer:
        "Esdras se escribió probablemente en los siglos V o IV a.C. Los hechos van desde la orden de Ciro en 538 a.C. hasta la llegada del propio Esdras a Jerusalén, fechada tradicionalmente en 458 a.C.",
      detail:
        "Babilonia había caído ante los persas en 539 a.C., y Ciro permitió a los pueblos volver a su tierra y a sus santuarios. Un grupo pequeño de judíos hizo el viaje, pero la tierra estaba devastada y los vecinos desconfiaban. Entre los capítulos 6 y 7 hay casi sesenta años, en los que ocurre también la historia de Ester. Los primeros lectores eran los descendientes de aquellos que volvieron, que debían saber por qué su pueblo tenía que seguir siendo una comunidad en torno a la ley de Dios.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "El regreso",
        text: "Ciro manda reconstruir la casa del SEÑOR, y quien quiera puede volver. Los vecinos les dan plata, oro y ganado, y Ciro devuelve los vasos del templo que Nabucodonosor se había llevado. El capítulo 2 enumera a los que regresaron por familia y lugar. Una lista así dice: estas personas dieron el paso, y se las nombra por su nombre.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "El templo",
        text: "Primero el altar, luego la fiesta de las Cabañas y después los cimientos, entre gritos de júbilo y llanto mezclados. Cuando los que volvieron rechazan la ayuda de sus vecinos, estos ponen a los gobernadores persas contra la obra, y la construcción se detiene durante años. Gracias a la predicación de Hageo y Zacarías se reanuda, y una búsqueda en los archivos confirma la antigua orden de Ciro. El templo se dedica y el pueblo celebra la Pascua.",
      },
      {
        range: "7-8",
        chapter: 7,
        title: "Llega Esdras",
        text: "Esdras recibe del rey persa autoridad para enseñar al pueblo y nombrar jueces. Reúne un grupo, busca levitas para el servicio del templo y proclama un ayuno junto al río Ahava. Le da vergüenza pedir al rey una escolta, porque había dicho que la mano de Dios está sobre todos los que lo buscan. El viaje de cuatro meses transcurre sin percances.",
      },
      {
        range: "9-10",
        chapter: 9,
        title: "La reforma",
        text: "Los líderes informan que muchos de los que volvieron, también sacerdotes y levitas, se han casado con mujeres de pueblos que seguían sus propias abominaciones. Esdras se queda abatido hasta el sacrificio de la tarde y entonces ora, haciéndose uno con la culpa del pueblo. El pueblo se reúne bajo una lluvia torrencial y confiesa, y una comisión trata los casos uno por uno. El libro termina con una lista de nombres.",
      },
    ],
    themes: [
      {
        title: "La mano de Dios en la historia",
        text: "El libro empieza con que el SEÑOR excitó el espíritu de Ciro (1:1), y Esdras anota una y otra vez que la buena mano de su Dios estaba sobre él (7:9; 8:18). Reyes paganos, archivos y cartas se vuelven instrumentos en la mano de Dios para restaurar a su pueblo y su casa.",
      },
      {
        title: "La Palabra en el centro",
        text: "Esdras había preparado su corazón para inquirir la ley del SEÑOR, para hacerla y para enseñarla a Israel (7:10). Ese orden es característico: primero leer uno mismo, luego obedecer y después enseñar a otros. La restauración de Israel no es al final un proyecto de construcción, sino un regreso a la Palabra de Dios.",
      },
      {
        title: "Santidad y fidelidad",
        text: "La cuestión de los matrimonios mixtos (capítulos 9-10) gira en el propio texto en torno a la fidelidad al SEÑOR: la preocupación era que el pueblo volviera a vivir según las abominaciones de los pueblos de alrededor (9:1, 14). Un pueblo pequeño tenía que aprender lo que significa estar apartado para Dios.",
      },
    ],
    passages: [
      {
        ref: "Esdras 1",
        chapter: 1,
        title: "La orden de Ciro",
        text: "Un rey pagano declara que el Dios de los cielos le ha mandado edificar una casa en Jerusalén.",
      },
      {
        ref: "Esdras 3",
        chapter: 3,
        title: "Júbilo y llanto",
        text: "Al echar los cimientos, la alabanza y el llanto se mezclan tanto que nadie puede distinguirlos.",
      },
      {
        ref: "Esdras 6",
        chapter: 6,
        title: "La dedicación del segundo templo",
        text: "Tras años de paralización, la casa está en pie, y el pueblo celebra la Pascua con gozo.",
      },
      {
        ref: "Esdras 7",
        chapter: 7,
        title: "El propósito de Esdras",
        text: "El escriba que preparó su corazón para estudiar la ley, cumplirla y enseñarla.",
      },
      {
        ref: "Esdras 8",
        chapter: 8,
        title: "Ayuno junto al Ahava",
        text: "Mejor ayunar y orar por un viaje seguro que pedir soldados al rey.",
      },
      {
        ref: "Esdras 9",
        chapter: 9,
        title: "La confesión de Esdras",
        text: "Una oración en la que un líder no dice ellos, sino nosotros, y hace suya la culpa del pueblo.",
      },
    ],
    inScripture: [
      "Esdras enlaza con el final de 2 Crónicas, que termina con la misma orden de Ciro. El libro muestra cómo se cumple lo que había anunciado Jeremías: pasados setenta años, Dios haría volver a su pueblo (Jeremías 29:10; Esdras 1:1). Los profetas Hageo y Zacarías pertenecen a esos mismos años, y Nehemías continúa la historia.",
      "El segundo templo, ante el cual los ancianos lloraron por lo modesto que era, es el mismo templo que, embellecido más tarde por Herodes, fue el lugar donde enseñó el Señor Jesús. Hageo había prometido que la gloria de esta última casa sería mayor que la de la primera (Hageo 2). Los cristianos han visto ahí desde antiguo una señal de la venida de Cristo a ese templo.",
    ],
    readingTip:
      "Al leer, fíjate en los saltos de tiempo: entre los capítulos 6 y 7 hay casi una vida entera, y el capítulo 4 se adelanta a una oposición posterior antes de que el relato vuelva atrás. Lee Hageo junto a los capítulos 5 y 6, y después lee enseguida Nehemías. La oración del capítulo 9 es el corazón del libro; léela despacio y en voz alta.",
    related: [
      { slug: "nehemia", reason: "La segunda parte de la misma historia: el muro de Jerusalén y la lectura de la ley." },
      { slug: "haggai", reason: "El profeta que con su predicación puso de nuevo en marcha la obra detenida del templo." },
      { slug: "esther", reason: "Lo que pasó en el mismo período con los judíos que se quedaron en Persia." },
    ],
  },
  {
    slug: "nehemia",
    aboutAnswer:
      "Nehemías trata de la reconstrucción del muro de Jerusalén bajo la dirección de Nehemías, un funcionario judío de la corte persa, y de la renovación espiritual que vino después. Muestra cómo van juntas la oración y la acción, y qué pronto vuelve a caer un pueblo.",
    author: {
      answer:
        "La mayor parte del libro la escribió el propio Nehemías, en primera persona. Un redactor final, según la tradición judía Esdras, unió sus apuntes con listas e informes.",
      detail:
        "El relato personal de Nehemías se reconoce por las breves oraciones que intercala, como su ruego de que Dios se acuerde de él para bien (5:19; 13:31). La parte central sobre la lectura de la ley (capítulos 8-10) está en tercera persona y gira en torno a Esdras. En la Biblia hebrea, Esdras y Nehemías formaban un solo libro; la división surgió después. Intérpretes de distintas corrientes aceptan que el relato del propio Nehemías forma el núcleo.",
    },
    date: {
      answer:
        "Nehemías llegó a Jerusalén en 445 a.C., en el año veinte del rey persa Artajerjes I. El libro probablemente se terminó no mucho después, a finales del siglo V o en el IV a.C.",
      detail:
        "Casi cien años después del primer regreso el templo estaba en pie, pero Jerusalén seguía siendo una ciudad abierta y vulnerable con pocos habitantes. Alrededor había territorios con sus propios gobernantes, como Sanbalat en Samaria, que no querían una Jerusalén fuerte. Nehemías llegó como gobernador, con la autoridad del rey detrás. Los lectores aprendieron de él que la fe y el liderazgo práctico no se excluyen, y que la renovación hay que cuidarla.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "La noticia y el plan",
        text: "De Judá llega la noticia de que los judíos que quedaron allí están en gran afrenta y el muro está derribado. Nehemías hace duelo, ayuna y ora, y confiesa los pecados de su pueblo y de su propia familia. Meses después el rey le pregunta por qué está tan triste. Tras una breve oración, Nehemías presenta su plan, y en Jerusalén inspecciona de noche los daños, sin avisar a nadie.",
      },
      {
        range: "3-7",
        chapter: 3,
        title: "La construcción",
        text: "El capítulo 3 nombra decenas de grupos que reparan cada uno un tramo del muro o una puerta, desde el sumo sacerdote hasta los plateros. Sanbalat y Tobías se burlan, amenazan e intentan tender una trampa a Nehemías, pero él sigue edificando, con una guardia al lado. Mientras tanto pide cuentas a los judíos ricos que explotan a sus hermanos pobres. Terminada la obra viene la lista de las familias que regresaron en su día.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "La ley",
        text: "El pueblo se reúne en la plaza junto a la puerta de las Aguas y pide a Esdras que traiga el libro de la ley. Los levitas explican lo que se lee, para que todos lo entiendan. El pueblo redescubre la fiesta de las Cabañas y la celebra con gran alegría. En el capítulo 9 sigue una larga oración que recorre toda la historia de Israel, y en el capítulo 10 los líderes firman un pacto.",
      },
      {
        range: "11-13",
        chapter: 11,
        title: "Repoblación y recaída",
        text: "Uno de cada diez habitantes de Judá es designado por suertes para ir a vivir a Jerusalén. El muro se dedica con dos coros de alabanza que caminan sobre él en direcciones opuestas y se encuentran junto al templo. Pero cuando Nehemías vuelve tras una estancia en la corte, Tobías vive en una cámara del templo, se ignora el sábado y hay otra vez matrimonios mixtos. Él interviene con firmeza.",
      },
    ],
    themes: [
      {
        title: "Orar y trabajar",
        text: "Nehemías ora largo cuando puede (1:4-11) y breve cuando hace falta (2:4). Al mismo tiempo pone guardias, reparte tareas y mantiene el ritmo de la obra. Para él la oración no sustituye al esfuerzo, ni el esfuerzo a la oración: en el capítulo 4 hace las dos cosas a la vez.",
      },
      {
        title: "Justicia para los pobres",
        text: "En plena obra, Nehemías la detiene para atender una injusticia social: los judíos pobres tenían que entregar a sus hijos como siervos para pagar deudas (capítulo 5). Él mismo da ejemplo renunciando al pan que le correspondía como gobernador.",
      },
      {
        title: "Renovación por la Palabra",
        text: "El muro protege la ciudad, pero la Palabra renueva al pueblo. En el capítulo 8 la ley no solo se lee, sino que también se explica. Eso lleva primero a las lágrimas, luego a la fiesta (8:9-12) y después a la confesión y a un nuevo pacto. El final muestra con franqueza que esa renovación exige una vigilancia constante.",
      },
    ],
    passages: [
      {
        ref: "Nehemías 1",
        chapter: 1,
        title: "La oración de Nehemías",
        text: "Un funcionario en Susa hace duelo por la ciudad de sus padres y presenta a Dios sus propias promesas.",
      },
      {
        ref: "Nehemías 2",
        chapter: 2,
        title: "Una oración relámpago ante el rey",
        text: "Entre la pregunta del rey y su respuesta, Nehemías ora al Dios de los cielos.",
      },
      {
        ref: "Nehemías 4",
        chapter: 4,
        title: "Edificar con una mano",
        text: "Constructores que trabajan con una mano y con la otra sostienen un arma.",
      },
      {
        ref: "Nehemías 6",
        chapter: 6,
        title: "Una gran obra",
        text: "Nehemías se niega a ir a conversar: hace una gran obra y no puede ir.",
      },
      {
        ref: "Nehemías 8",
        chapter: 8,
        title: "La lectura de la ley junto a la puerta de las Aguas",
        text: "Todo un pueblo de pie escuchando desde el alba hasta el mediodía, con explicación incluida.",
      },
      {
        ref: "Nehemías 9",
        chapter: 9,
        title: "La gran oración de confesión",
        text: "Una oración que recorre la historia de Israel y que vuelve una y otra vez a la fidelidad de Dios frente a la infidelidad del pueblo.",
      },
    ],
    inScripture: [
      "Nehemías contiene, en orden de tiempo, el último relato de la historia del Antiguo Testamento; después la historia guarda silencio hasta los evangelios. Malaquías, que señala los mismos males que Nehemías 13, pertenece probablemente al mismo período. Con el muro, Jerusalén vuelve a ser una ciudad, la ciudad donde más tarde el Mesías padecería, moriría y resucitaría.",
      "La oración del capítulo 9 resume la historia desde Abraham, como lo hace más tarde Esteban en Hechos 7. Y un pueblo que aprende de la Palabra y vuelve a perder el primer gozo muestra cuánto hace falta un pacto mejor: no en tablas de piedra, sino escrito en el corazón (Jeremías 31:33; Hebreos 8:10).",
    ],
    readingTip:
      "Lee Nehemías como el diario de un líder y subraya cada vez que ora. Notarás cuántas veces ocurre y lo breves que a veces son esas oraciones. Las listas de los capítulos 3, 7, 10, 11 y 12 puedes leerlas rápido, pero fíjate en a quiénes se nombra: sacerdotes, comerciantes, hijas, gente de fuera de Jerusalén. Lee el capítulo 13 junto a Malaquías.",
    related: [
      { slug: "ezra", reason: "La primera parte de la misma historia: el regreso y la reconstrucción del templo." },
      { slug: "maleachi", reason: "El profeta que en la misma época señala la misma tibieza y los mismos males." },
      { slug: "esther", reason: "Otra vida judía en la misma corte persa, una generación antes." },
    ],
  },
  {
    slug: "esther",
    aboutAnswer:
      "Ester trata de una mujer judía que llega a ser reina de Persia y salva a su pueblo de un plan para exterminar a todos los judíos. El libro explica el origen de la fiesta de Purim y muestra cómo Dios guarda a su pueblo, aunque no se mencione su nombre.",
    author: {
      answer:
        "El libro de Ester es anónimo. La tradición judía nombra como autores a Mardoqueo o a los hombres de la Gran Sinagoga; lo único seguro es que el autor conocía bien la corte persa.",
      detail:
        "Según 9:20, Mardoqueo escribió estos sucesos y envió cartas a los judíos de todas las provincias, pero eso se refiere a la institución de Purim y no necesariamente a todo el libro. El autor conoce títulos, costumbres y detalles del palacio persa, y remite al libro de las crónicas de los reyes de Media y de Persia (10:2). Escribe con mucho sentido de la ironía y, llamativamente, no nombra a Dios.",
    },
    date: {
      answer:
        "Los hechos ocurren bajo el rey Asuero, que suele identificarse con Jerjes I (486-465 a.C.). El libro se escribió después de su reinado, probablemente a finales del siglo V o en el IV a.C.; otros piensan en el siglo III.",
      detail:
        "No todos los judíos habían regresado tras la orden de Ciro. Muchos vivían dispersos por las ciento veintisiete provincias del imperio persa, desde la India hasta Etiopía (1:1), como minoría bajo un soberano extranjero. El relato transcurre en la capital, Susa, entre el regreso con Zorobabel y el de Esdras. Para los judíos de la dispersión, Ester era un aliento: tampoco lejos de Jerusalén su suerte queda fuera de la mano de Dios.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "En la corte",
        text: "Asuero celebra una fiesta de medio año y después un banquete de siete días. La reina Vasti se niega a mostrarse ante los invitados por orden suya y es destituida. En la búsqueda de una nueva reina es elegida Ester, que por consejo de Mardoqueo calla sobre su origen. De paso, Mardoqueo descubre un atentado contra el rey; queda escrito, y olvidado.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "El plan de Amán",
        text: "Amán es elevado por encima de todos los príncipes, pero Mardoqueo se niega a inclinarse ante él. Herido en su orgullo, Amán decide acabar no solo con Mardoqueo, sino con todo su pueblo, y la suerte, el pur, fija la fecha. Mardoqueo hace duelo en saco y ceniza e insta a Ester a presentarse ante el rey. Tras tres días de ayuno, ella arriesga su vida e invita al rey y a Amán a un banquete.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "El vuelco",
        text: "El rey no puede dormir, manda que le lean las crónicas y oye cómo Mardoqueo le salvó una vez la vida. Justo entonces llega Amán a pedir que cuelguen a Mardoqueo. En lugar de eso, tiene que honrar a Mardoqueo por toda la ciudad. En el segundo banquete, Ester señala a Amán como el enemigo, y lo cuelgan en la horca que había hecho preparar para Mardoqueo.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "Salvación y Purim",
        text: "Una ley persa no se puede revocar, así que sale un segundo decreto: los judíos pueden defenderse. El día trece del mes de Adar la suerte se vuelve contra quienes querían destruirlos. Mardoqueo y Ester instituyen Purim como fiesta anual de alegría, con regalos mutuos y dádivas a los pobres. El final presenta a Mardoqueo como segundo después del rey, que procuraba el bien de su pueblo.",
      },
    ],
    themes: [
      {
        title: "Providencia escondida",
        text: "A Dios no se le nombra nunca, pero las coincidencias se acumulan: la elección de una reina, una conspiración descubierta, una noche sin sueño (6:1), una visita justo en el peor momento. El lector aprende a mirar como mira el libro: detrás del curso normal de las cosas obra Alguien que no suelta a su pueblo.",
      },
      {
        title: "Vuelcos",
        text: "El libro está construido sobre vuelcos. Amán imagina honores para sí y tiene que dárselos a Mardoqueo; levanta una horca y termina colgado en ella; un día de destrucción se convierte en día de alegría (9:1, 22). Así el relato muestra que los poderosos no tienen la última palabra.",
      },
      {
        title: "Valor y llamado",
        text: "Ester no buscó su posición, pero tiene que decidir qué hacer con ella. La pregunta de Mardoqueo de si no ha llegado a ser reina precisamente para esta hora (4:14), y su decisión de ayunar y presentarse aun así ante el rey (4:16), la convierten en un ejemplo de valor que nace de la fe.",
      },
    ],
    passages: [
      {
        ref: "Ester 3",
        chapter: 3,
        title: "El decreto de Amán",
        text: "Un hombre ofendido, una suerte echada y una ley que condena a muerte a todo un pueblo.",
      },
      {
        ref: "Ester 4",
        chapter: 4,
        title: "Para esta hora",
        text: "El llamado de Mardoqueo a Ester y su decisión de arriesgar la vida tras tres días de ayuno.",
      },
      {
        ref: "Ester 6",
        chapter: 6,
        title: "La noche sin sueño",
        text: "El rey manda leer las crónicas, y toda la historia da un giro en una sola noche sin dormir.",
      },
      {
        ref: "Ester 7",
        chapter: 7,
        title: "Ester desenmascara a Amán",
        text: "En el segundo banquete, la reina nombra a su enemigo, delante mismo del rey.",
      },
      {
        ref: "Ester 9",
        chapter: 9,
        title: "La institución de Purim",
        text: "Cómo un día de amenaza se convierte en una fiesta anual, con regalos entre unos y otros y para los pobres.",
      },
    ],
    inScripture: [
      "A Amán se le llama agageo (3:1), y Mardoqueo es un benjamita del linaje de Cis (2:5). Muchos intérpretes ven ahí una alusión a la lucha entre el rey Saúl, hijo de Cis, y el rey amalecita Agag (1 Samuel 15), y a la palabra de Dios de que Amalec no prevalecería (Éxodo 17:14-16).",
      "El Nuevo Testamento no cita Ester, pero el tema del libro resuena en él: Dios guarda a su pueblo, para que de Israel pudiera salir el Redentor. Los intérpretes cristianos señalan que, si el plan de Amán hubiera triunfado, habría estado amenazado el pueblo del que iba a nacer Cristo. La disposición de Ester a arriesgar la vida por su pueblo es una sombra débil de Cristo, que dio de verdad su vida.",
    ],
    readingTip:
      "Lee Ester de una vez, como los judíos lo leen en voz alta en Purim: es un relato lleno de tensión y muy bien construido. En una segunda lectura fíjate en los banquetes, que dan al libro su estructura, y en cada momento en que algo parece ocurrir por casualidad. Pregúntate en esos momentos: ¿quién está dirigiendo aquí en realidad?",
    related: [
      { slug: "ruth", reason: "Otro libro sobre una mujer en una situación ajena y la guía escondida de Dios." },
      { slug: "ezra", reason: "Lo que pasó en el mismo siglo con los judíos que sí regresaron." },
      { slug: "daniel", reason: "Fidelidad a Dios como minoría judía en la corte de un rey pagano." },
    ],
  },
];
