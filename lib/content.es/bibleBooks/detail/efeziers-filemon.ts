import type { BookDetail } from "../../../content/bibleBooks/types";

/** Efeziërs t/m Filémon. Page-only content, see BookDetail in ../types. */
export const DETAIL_EFEZIERS_FILEMON: BookDetail[] = [
  {
    slug: "efeziers",
    aboutAnswer:
      "Efesios trata de lo que Dios ha hecho en Cristo por su iglesia y de cómo se vive a partir de ello. La carta describe la gracia, la elección y la unidad de judíos y gentiles en un solo cuerpo, y lo desarrolla en la iglesia, el matrimonio, la familia y el trabajo.",
    author: {
      answer:
        "La carta nombra a Pablo como autor (1:1; 3:1). La iglesia lo ha aceptado desde el siglo II, pero desde el siglo XIX muchos estudiosos piensan en un discípulo que escribió en nombre de Pablo.",
      detail:
        "Quien duda de Pablo señala las frases largas y solemnes y el estrecho parentesco con Colosenses. Quien mantiene la autoría de Pablo, como suelen hacer los intérpretes protestantes ortodoxos, señala que la carta se presenta con claridad como carta del apóstol preso y que menciona a Tíchico como portador (6:21-22), igual que Colosenses 4:7. Según ellos, otro tema y otra situación explican las diferencias de estilo.",
    },
    date: {
      answer:
        "Si Pablo es el autor, escribió Efesios durante una prisión, probablemente en Roma hacia 60-62 d. C., en la misma época que Colosenses y Filemón.",
      detail:
        "Pablo había trabajado unos tres años en Éfeso (Hechos 20:31), la gran ciudad portuaria de Asia con el famoso templo de Diana. En varios manuscritos antiguos faltan en 1:1 las palabras “en Efeso”, y la carta casi no tiene saludos personales. Por eso muchos intérpretes piensan en una carta circular para varias iglesias de la provincia. Los lectores eran en su mayoría gentiles convertidos, que debían aprender que pertenecían plenamente al pueblo de Dios.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Lo que Dios ha hecho",
        text: "Tras el saludo viene en 1:3-14 una sola y larga alabanza: el Padre elige, el Hijo redime, el Espíritu sella. Pablo pide que los lectores vean cuán grande es su esperanza. El capítulo 2 describe el paso de la muerte a la vida, y cómo los gentiles, que antes eran extranjeros, son ahora conciudadanos. En el capítulo 3 Pablo explica su propio llamado y pide que conozcan el amor de Cristo.",
      },
      {
        range: "4-5",
        chapter: 4,
        title: "Cómo vivir entonces",
        text: "Un cuerpo, un Espíritu, un Señor, una fe: los dones que dio el Cristo ascendido sirven para edificar a la iglesia hasta la madurez. Luego se trata de despojarse del viejo hombre y vestirse del nuevo, muy en concreto: no mentir, no robar, ninguna palabra amarga. El capítulo 5 llama a andar como hijos de luz y presenta el matrimonio como figura de Cristo y su iglesia.",
      },
      {
        range: "6",
        chapter: 6,
        title: "La lucha",
        text: "Las normas del hogar continúan: hijos y padres, siervos y amos, siempre mirando al Señor que está sobre ambos. Después Pablo amplía la mirada. La verdadera lucha no es contra sangre y carne, sino contra poderes espirituales. Para ella hace falta toda la armadura de Dios, desde el cinturón de la verdad hasta la espada del Espíritu, y orar en todo momento.",
      },
    ],
    themes: [
      {
        title: "Solo por gracia",
        text: "El capítulo 2 es uno de los resúmenes más claros del evangelio: muertos en pecados, vivificados con Cristo, salvos por gracia por medio de la fe y no por obras (2:1-9). Las buenas obras no son una condición, sino la meta para la que Dios nos creó en Cristo (2:10).",
      },
      {
        title: "La iglesia como un solo cuerpo",
        text: "Cristo es la cabeza, la iglesia es su cuerpo (1:22-23). Judíos y gentiles han llegado a ser juntos un solo hombre nuevo y son edificados como un templo en el que Dios habita por el Espíritu (2:19-22). Esa unidad es un regalo, pero también hay que guardarla con empeño (4:3).",
      },
      {
        title: "El andar del nuevo hombre",
        text: "La palabra “andar” vuelve una y otra vez: antes conforme a la condición de este mundo (2:2), ahora como es digno del llamado (4:1), en amor (5:2) y como hijos de luz (5:8). La fe se hace visible en el hablar, el trabajo, el matrimonio y la familia.",
      },
    ],
    passages: [
      {
        ref: "Efesios 1:3-14",
        chapter: 1,
        title: "La gran alabanza",
        text: "En griego, una sola frase continua sobre la elección, la redención y el sello del Espíritu Santo, para alabanza de la gloria de Dios.",
      },
      {
        ref: "Efesios 2:8-10",
        chapter: 2,
        title: "Salvos por gracia",
        text: "Salvados por medio de la fe, como don de Dios, y creados para buenas obras que Dios preparó de antemano.",
      },
      {
        ref: "Efesios 2:11-22",
        chapter: 2,
        title: "La pared derribada",
        text: "Cristo es nuestra paz: judíos y gentiles tienen juntos, por un mismo Espíritu, entrada al Padre.",
      },
      {
        ref: "Efesios 3:14-21",
        chapter: 3,
        title: "Oración por el amor de Cristo",
        text: "Pablo dobla las rodillas y pide que los lectores comprendan la anchura, la longitud, la profundidad y la altura del amor de Cristo.",
      },
      {
        ref: "Efesios 5:22-33",
        chapter: 5,
        title: "Marido y mujer",
        text: "El matrimonio como figura de Cristo y la iglesia, con el amor que se entrega como medida.",
      },
      {
        ref: "Efesios 6:10-20",
        chapter: 6,
        title: "La armadura de Dios",
        text: "Mantenerse firme en la lucha espiritual, con verdad, justicia, fe, salvación, la Palabra y oración.",
      },
    ],
    inScripture: [
      "Hechos 19 y 20 cuentan cómo nació la iglesia de Éfeso y cómo Pablo se despidió en Mileto de sus ancianos. Efesios está muy cerca de Colosenses: muchos temas e incluso expresiones aparecen en las dos cartas. Pablo lee con ellos el Antiguo Testamento: el Salmo 68 sobre el Rey que sube y da dones (4:8), el matrimonio de Génesis 2:24 (5:31) y el mandamiento de honrar a padre y madre (6:2).",
      "Cristo está en el centro. Dios lo resucitó de los muertos y lo puso sobre todo principado y potestad (1:20-21), en él todas las cosas se reúnen (1:10), y por la cruz hizo la paz entre Dios y las personas y entre las personas mismas (2:14-16). La carta convierte esa confesión en un canto de alabanza.",
    ],
    readingTip:
      "Lee primero Efesios de una sola vez; lleva unos veinte minutos. Después marca las dos oraciones (1:15-23 y 3:14-21) y el punto de giro en 4:1. En la segunda parte fíjate en la palabra “andar”, y lee la armadura del capítulo 6 como cierre de toda la carta: es un llamado a la iglesia entera, no a un luchador solitario.",
    related: [
      { slug: "colossenzen", reason: "La carta hermana de la misma prisión, con muchos de los mismos temas en forma más breve." },
      { slug: "romeinen", reason: "La gracia, la fe y judíos y gentiles juntos, argumentados con detalle." },
      { slug: "handelingen", reason: "Los capítulos 19 y 20 cuentan cómo nació la iglesia de Éfeso." },
    ],
  },
  {
    slug: "filippenzen",
    aboutAnswer:
      "Filipenses es una carta de agradecimiento que Pablo escribe desde la cárcel a la iglesia de Filipos. Trata del gozo en Cristo, de la unidad según el ejemplo de la humillación de Cristo y del contentamiento en cualquier circunstancia.",
    author: {
      answer:
        "Pablo, junto con Timoteo, a quien se nombra en el encabezado (1:1). Que Pablo escribió esta carta se acepta de forma casi general, también entre los estudiosos críticos.",
      detail:
        "La carta está llena de detalles personales: sus prisiones, que se hicieron célebres en todo el pretorio (1:13), la ofrenda que llevó Epafrodito y su grave enfermedad (2:25-30), los saludos de “los que son de casa de César” (4:22). Algunos intérpretes se preguntan si Filipenses reúne varias cartas cortas, por el cambio brusco de tono en 3:2. Otros ven ahí simplemente a un escritor de cartas muy vivo. Para la interpretación importa poco.",
    },
    date: {
      answer:
        "Probablemente durante la prisión de Pablo en Roma, hacia 60-62 d. C. Algunos intérpretes piensan en una prisión anterior en Éfeso, a mediados de los años cincuenta.",
      detail:
        "Filipos era una colonia romana de Macedonia, habitada por veteranos y sus descendientes y orgullosa de la ciudadanía romana. Fue la primera iglesia que Pablo fundó en Europa (Hechos 16). Desde el principio lo apoyó con ofrendas, la única iglesia que lo hizo en ese tiempo (4:15-16). Cuando supo que estaba preso, le envió a Epafrodito con ayuda. Esta carta volvió a casa con él.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Preso y alegre",
        text: "Pablo da gracias a Dios cada vez que recuerda a los filipenses y pide que su amor abunde en conocimiento y discernimiento. Luego cuenta cómo su prisión ha servido para el adelanto del evangelio: sus guardias oyen hablar de él y otros hermanos predican con más valor. Viva o muera, Cristo será engrandecido. Mientras tanto la iglesia debe estar unida, sin dejarse intimidar por los adversarios.",
      },
      {
        range: "2",
        chapter: 2,
        title: "El mismo sentir",
        text: "La unidad pide humildad: estimar al otro superior a uno mismo. Para ello Pablo señala a Cristo, que se humilló hasta la muerte de cruz y a quien Dios ensalzó a lo sumo. Después viene el mandato de ocuparse en la propia salvación con temor y temblor, porque Dios da el querer y el hacer. Timoteo y Epafrodito aparecen como ejemplos vivos de quienes no buscan lo suyo.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Todo por pérdida",
        text: "Con una dura advertencia contra quienes quieren imponer la circuncisión, Pablo enumera su propio pasado: linaje, tribu, celo por la ley y conducta irreprensible. Todo es pérdida comparado con conocer a Cristo y la justicia que es de Dios por la fe. Todavía no ha alcanzado la meta, pero prosigue. Quien es ciudadano del cielo espera al Salvador, que también transformará el cuerpo.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Paz y contentamiento",
        text: "A dos mujeres que combatieron junto a Pablo en el evangelio se les pide que sean de un mismo sentir. Siguen encargos breves: gócense en el Señor, por nada estén afanosos, presenten sus peticiones a Dios con acción de gracias. Pablo agradece la ofrenda, pero muestra que no depende de ella: puede sobrellevar la escasez y la abundancia por Cristo, que lo fortalece.",
      },
    ],
    themes: [
      {
        title: "Gozo en el Señor",
        text: "En esta carta el gozo no es un estado de ánimo que dependa de las circunstancias. Pablo se alegra en la cárcel porque Cristo es anunciado (1:18), y llama a la iglesia a gozarse siempre en el Señor (4:4). La fuente no está en ellos, sino en Cristo.",
      },
      {
        title: "El ejemplo de Cristo",
        text: "La humillación y exaltación de Cristo en 2:5-11 es el corazón de la carta. Pablo la usa como medida para la convivencia: no buscar la propia honra, sino el bien del otro. Timoteo, Epafrodito y Pablo mismo se presentan como seguidores de ese modelo (3:17).",
      },
      {
        title: "La justicia que viene por la fe",
        text: "En el capítulo 3 está el testimonio personal de Pablo sobre la justificación: no su propia justicia basada en la ley, sino la que viene de Dios por la fe en Cristo (3:9). Quien conoce esto lo cuenta todo de otra manera: lo que antes parecía ganancia resulta ser pérdida (3:7-8).",
      },
    ],
    passages: [
      {
        ref: "Filipenses 1:21",
        chapter: 1,
        title: "El vivir es Cristo",
        text: "“Porque para mí el vivir es Cristo, y el morir es ganancia.” Pablo sopesa la vida y la muerte.",
      },
      {
        ref: "Filipenses 2:5-11",
        chapter: 2,
        title: "El himno a Cristo",
        text: "Cristo se humilla hasta la muerte de cruz, y Dios le da el nombre que es sobre todo nombre.",
      },
      {
        ref: "Filipenses 3:7-14",
        chapter: 3,
        title: "Proseguir a la meta",
        text: "Todo por pérdida para conocer a Cristo, olvidando lo que queda atrás y extendiéndose a lo que está delante.",
      },
      {
        ref: "Filipenses 4:4-7",
        chapter: 4,
        title: "Gócense en el Señor",
        text: "Nada de afán, sino oración con acción de gracias, y la paz de Dios que sobrepuja todo entendimiento.",
      },
      {
        ref: "Filipenses 4:11-13",
        chapter: 4,
        title: "El secreto del contentamiento",
        text: "Contentarse en la escasez y en la abundancia: todo lo puede en Cristo, que da la fuerza.",
      },
    ],
    inScripture: [
      "Hechos 16 cuenta cómo empezó la iglesia de Filipos: en un lugar de oración junto al río, con una vendedora de púrpura de Tiatira y un carcelero que en plena noche preguntó qué debía hacer para ser salvo. Que Pablo y Silas estuvieran allí con los pies en el cepo y aun así cantaran a Dios da color al gozo de esta carta posterior.",
      "El himno del capítulo 2 remite a Isaías 45:23, donde el SEÑOR dice que ante él se doblará toda rodilla. Pablo lo aplica a Jesús y así lo confiesa como el Señor que es Dios mismo. Compara también 2 Corintios 8:9, sobre Cristo, que se hizo pobre para enriquecernos.",
    ],
    readingTip:
      "Filipenses se lee en un cuarto de hora. En una segunda lectura anota cada vez que aparece el gozo o el gozarse, y escribe de qué se alegra Pablo. Después lee 2:5-11 en su contexto, con 2:1-4 delante: así verás que el himno busca cambiar la forma en que tratas a otros creyentes.",
    related: [
      { slug: "handelingen", reason: "El capítulo 16 cuenta cómo nació la iglesia de Filipos, con Lidia y el carcelero." },
      { slug: "colossenzen", reason: "También una carta desde la prisión, con un canto a la grandeza de Cristo." },
      { slug: "2-corinthiers", reason: "Pablo sobre el dar, la debilidad y la fuerza, y las iglesias generosas de Macedonia." },
    ],
  },
  {
    slug: "colossenzen",
    aboutAnswer:
      "Colosenses trata de la plenitud de Cristo. Pablo escribe contra una enseñanza que quería completar la fe con reglas, días de fiesta y culto a los ángeles, y muestra que quien tiene a Cristo no carece de nada. Después describe cómo vive el nuevo hombre.",
    author: {
      answer:
        "La carta nombra a Pablo y a Timoteo como remitentes (1:1). La iglesia ha reconocido desde antiguo a Pablo como autor; parte de la investigación moderna piensa en un discípulo que escribió después de su muerte.",
      detail:
        "La duda surge sobre todo por el estilo y por la enseñanza muy desarrollada sobre Cristo y la iglesia. A la vez la carta está muy unida a Filemón: se saluda a las mismas personas, entre ellas Onésimo, Arquipo, Epafras, Marcos, Lucas y Demas (4:9-17; Filemón 1:2, 23-24). Muchos intérpretes, y en particular los protestantes ortodoxos, ven en ello un fuerte indicio de que Pablo escribió las dos cartas en la misma situación. Al final pone el saludo de su propia mano (4:18).",
    },
    date: {
      answer:
        "Si Pablo es el autor, la carta nació durante su prisión, probablemente en Roma hacia 60-62 d. C. Quien piensa en un discípulo suele situarla en los años setenta u ochenta.",
      detail:
        "Colosas era una pequeña ciudad del valle del Lico, en la actual Turquía, cerca de Laodicea y Hierápolis. Pablo no había estado allí (2:1). La iglesia había oído el evangelio por medio de Epafras (1:7), probablemente en la época en que Pablo trabajó largo tiempo en Éfeso. Epafras informó a Pablo, también sobre una enseñanza que impresionaba con visiones, reglas estrictas y veneración de ángeles. Tíchico y Onésimo llevaron la carta (4:7-9).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "La grandeza de Cristo",
        text: "Pablo da gracias por la fe, el amor y la esperanza de la iglesia, y pide para ella el conocimiento de la voluntad de Dios y fuerza para toda paciencia. Luego viene el canto a Cristo como Creador, Sustentador y Cabeza de la iglesia, que hizo la paz por la sangre de su cruz. Pablo termina con su propia tarea: dar a conocer el misterio, Cristo en ustedes, la esperanza de gloria.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Contra la falsa enseñanza",
        text: "Pablo advierte contra filosofías y vanas sutilezas según las tradiciones de los hombres. En Cristo habita corporalmente la plenitud de la divinidad, y en él los creyentes están completos: circuncidados, sepultados y resucitados. El acta que había contra ellos fue clavada en la cruz. Por eso nadie tiene que dejarse juzgar en comida, bebida o días de fiesta; tales preceptos tienen apariencia de sabiduría, pero no sirven contra la carne.",
      },
      {
        range: "3",
        chapter: 3,
        title: "El nuevo hombre",
        text: "Quien ha resucitado con Cristo busca las cosas de arriba. Eso tiene consecuencias: dar muerte a los deseos terrenales, dejar la ira y la mentira, y vestirse de misericordia, benignidad, humildad y disposición a perdonar. En la iglesia ya no cuenta la diferencia entre griego y judío, siervo y libre. El capítulo termina en la familia y el trabajo, donde todo puede hacerse en el nombre del Señor Jesús.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Conclusión",
        text: "Pablo pide oración para que se abra una puerta a la Palabra, y un trato sabio con los de fuera: que la palabra sea siempre con gracia, sazonada con sal. Sigue una larga serie de nombres, desde Tíchico y Onésimo hasta Epafras, que siempre lucha en sus oraciones por la iglesia. La carta debe leerse también en Laodicea.",
      },
    ],
    themes: [
      {
        title: "Cristo es suficiente",
        text: "El núcleo de la carta está en 2:9-10: en Cristo habita toda la plenitud de la divinidad corporalmente, y en él los creyentes están completos. Quien busca más en reglas añadidas, experiencias o intermediarios, según Pablo no se ase a la Cabeza (2:19).",
      },
      {
        title: "Cristo sobre todos los poderes",
        text: "El canto de 1:15-20 dice que por Cristo fueron creadas todas las cosas, también tronos, dominios, principados y potestades. Así, los poderes espirituales sobre los que se especulaba en Colosas están también por debajo de él. En la cruz los despojó y los sacó a la vergüenza en público (2:15).",
      },
      {
        title: "Vivir desde la resurrección",
        text: "El capítulo 3 empieza con una condición: “si habéis pues resucitado con Cristo”. La vida nueva no es superación personal, sino el despliegue de lo que ya es verdad. La vida del creyente está escondida con Cristo en Dios (3:3), y eso determina cómo habla, perdona y trabaja.",
      },
    ],
    passages: [
      {
        ref: "Colosenses 1:15-20",
        chapter: 1,
        title: "El canto a Cristo",
        text: "Cristo como imagen de Dios, Creador y Cabeza de la iglesia, que hizo la paz por la sangre de su cruz.",
      },
      {
        ref: "Colosenses 1:27",
        chapter: 1,
        title: "Cristo en ustedes",
        text: "El misterio escondido durante siglos y ahora dado a conocer entre los gentiles: Cristo en ustedes, la esperanza de gloria.",
      },
      {
        ref: "Colosenses 2:13-15",
        chapter: 2,
        title: "El acta clavada en la cruz",
        text: "La deuda fue borrada y clavada en la cruz, y los poderes fueron expuestos en público.",
      },
      {
        ref: "Colosenses 3:1-4",
        chapter: 3,
        title: "Busca lo de arriba",
        text: "Resucitados con Cristo, con la vida escondida en Dios, esperando el día en que él se manifieste.",
      },
      {
        ref: "Colosenses 3:12-17",
        chapter: 3,
        title: "La ropa nueva",
        text: "Vestirse de misericordia, humildad y perdón, con el amor como vínculo de la perfección y gratitud en todo.",
      },
    ],
    inScripture: [
      "Colosenses pertenece a las cartas de la prisión, junto con Efesios, Filipenses y Filemón. Con Efesios comparte muchos temas y las normas del hogar para marido y mujer, hijos y padres, siervos y amos; con Filemón, los nombres de los saludos. Laodicea, la ciudad vecina que se menciona en 4:16, recibe más tarde su propio mensaje en Apocalipsis 3:14-22.",
      "El canto de 1:15-20 está junto a Juan 1:1-3 y Hebreos 1:2-3 como testimonio de que el Hijo por quien todo fue creado es también aquel por quien todo es reconciliado. La lucha contra preceptos sobre comida y sábados recuerda a Gálatas; según 2:17, esas cosas eran sombra de lo que había de venir, mas el cuerpo es de Cristo.",
    ],
    readingTip:
      "Lee despacio el canto de 1:15-20 y anota todo lo que se dice de Cristo; llegarás a más de diez afirmaciones. Después lee el capítulo 2 con esa lista al lado y pregunta ante cada regla de la falsa enseñanza qué dice ya el canto sobre ella. Los capítulos 3 y 4 se leen entonces como respuesta a cómo se ve esa fe en casa y en el trabajo.",
    related: [
      { slug: "efeziers", reason: "La carta hermana: muchos de los mismos temas, desarrollados en torno a la iglesia como cuerpo." },
      { slug: "filemon", reason: "La breve carta personal que fue a la misma ciudad con los mismos mensajeros." },
      { slug: "hebreeen", reason: "Otra carta que muestra que Cristo está sobre los ángeles y las sombras." },
    ],
  },
  {
    slug: "1-thessalonicenzen",
    aboutAnswer:
      "1 Tesalonicenses es una carta de Pablo a una iglesia joven bajo presión. Da gracias a Dios por su fe, explica su propia conducta, los llama a una vida santa y los consuela con la venida de Cristo, también pensando en los que ya han muerto.",
    author: {
      answer:
        "Pablo, junto con Silvano y Timoteo, a quienes se nombra en el encabezado (1:1). Casi todos los intérpretes, también los críticos, la consideran una carta auténtica de Pablo.",
      detail:
        "Silvano es el Silas de Hechos, que viajó con Pablo por Macedonia. El plural “nosotros” recorre toda la carta, aunque en algunos lugares Pablo habla claramente por sí mismo (2:18; 3:5). Al final conjura a los lectores a que la carta se lea a todos los hermanos (5:27): una señal temprana de que tales cartas se leían en las reuniones, junto a las Escrituras del Antiguo Testamento.",
    },
    date: {
      answer:
        "Hacia 50-51 d. C., desde Corinto, durante el segundo viaje misionero de Pablo. Es por tanto uno de los escritos más antiguos del Nuevo Testamento.",
      detail:
        "Tesalónica era la capital de la provincia de Macedonia, un activo puerto en la Vía Egnacia. Según Hechos 17, Pablo habló allí tres sábados en la sinagoga; después se produjo un alboroto y tuvo que irse de noche. Los nuevos creyentes, en gran parte gentiles convertidos (1:9), quedaron frente a la oposición de sus paisanos. Desde Atenas Pablo envió de vuelta a Timoteo para ver cómo estaban (3:1-2). Sus buenas noticias son el motivo directo de esta carta.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Mirada atrás",
        text: "Pablo da gracias a Dios por la obra de su fe, el trabajo de su amor y la constancia de su esperanza. Su conversión se ha hecho conocida en toda Macedonia y Acaya. Les recuerda cómo se comportó: sin palabras lisonjeras ni avaricia, tierno como una madre que cuida a sus hijos. Como no pudo ir él mismo, envió a Timoteo, y las noticias sobre su fe y su amor le dieron nuevo ánimo.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Vida santa y los muertos",
        text: "Ahora viene la enseñanza. La voluntad de Dios es su santificación: pureza sexual, no agraviar a nadie y un amor fraternal que se ve en una vida tranquila y en trabajar con las propias manos. Después, la pregunta que preocupaba a la iglesia. Los que durmieron en Jesús no son olvidados: cuando venga el Señor resucitarán primero, y junto con los vivos serán arrebatados para estar siempre con el Señor.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Velar",
        text: "Sobre los tiempos y las sazones Pablo no necesita escribir: el día del Señor llega sin aviso. Pero los creyentes son hijos de luz y no los sorprende. Son sobrios, con la coraza de fe y amor y el yelmo de la esperanza de salvación. El final es una serie rápida de exhortaciones sobre los líderes, los débiles, la oración y la profecía, cerrada con el ruego de una santificación completa.",
      },
    ],
    themes: [
      {
        title: "Fe, amor y esperanza",
        text: "El trío de 1:3 vuelve en 5:8 y sostiene la carta. La fe mueve a obrar, el amor a esforzarse, y la esperanza hace perseverar. Pablo no alaba a la iglesia por su éxito, sino por estas tres cosas en un tiempo de tribulación.",
      },
      {
        title: "La venida de Cristo como consuelo",
        text: "Cada capítulo termina con una referencia a la venida de Cristo (1:10; 2:19; 3:13; 4:17; 5:23). Esa esperanza no es materia para especular, sino para consolar y santificar: “Por tanto, consolaos los unos á los otros en estas palabras” (4:18).",
      },
      {
        title: "Un ejemplo sincero",
        text: "Pablo señala su propia conducta: trabajó de noche y de día para no ser carga a nadie (2:9) y no buscó gloria de los hombres. El evangelio y la manera de vivir van juntos. La iglesia, a su vez, llegó a ser ejemplo para todos los creyentes de Macedonia y Acaya (1:7).",
      },
    ],
    passages: [
      {
        ref: "1 Tesalonicenses 1:9-10",
        chapter: 1,
        title: "De los ídolos a Dios",
        text: "Un breve resumen de la conversión: dejar los ídolos, servir al Dios vivo y esperar a su Hijo de los cielos.",
      },
      {
        ref: "1 Tesalonicenses 2:1-12",
        chapter: 2,
        title: "Como una madre, como un padre",
        text: "Pablo describe su servicio con imágenes de cuidado materno y exhortación paterna.",
      },
      {
        ref: "1 Tesalonicenses 4:13-18",
        chapter: 4,
        title: "Los que duermen",
        text: "No entristecerse como los que no tienen esperanza: los muertos en Cristo resucitarán primero.",
      },
      {
        ref: "1 Tesalonicenses 5:1-11",
        chapter: 5,
        title: "Hijos de luz",
        text: "El día vendrá como ladrón en la noche, pero quien es del día vela y es sobrio.",
      },
      {
        ref: "1 Tesalonicenses 5:16-18",
        chapter: 5,
        title: "Tres encargos breves",
        text: "Estar siempre gozosos, orar sin cesar y dar gracias en todo: esa es la voluntad de Dios en Cristo Jesús.",
      },
    ],
    inScripture: [
      "Hechos 17:1-10 cuenta lo que había pasado antes: la predicación en la sinagoga, la conversión de muchos griegos piadosos y de mujeres principales, y el alboroto en torno a la casa de Jasón. El interés constante de Pablo se ve también en Hechos 20, donde vuelve a pasar por Macedonia. La segunda carta a la misma iglesia sigue poco después de esta y corrige un malentendido sobre el día del Señor.",
      "La esperanza de la resurrección enlaza con 1 Corintios 15, donde Pablo desarrolla el mismo tema con más amplitud, y con las palabras de Jesús sobre el día que llega como un ladrón (Mateo 24:43-44). A lo largo de toda la carta, Jesús es el Hijo a quien se espera de los cielos y que nos libra de la ira que ha de venir (1:10).",
    ],
    readingTip:
      "Lee primero Hechos 17:1-10, para saber lo poco que estuvo Pablo en Tesalónica. Después lee la carta y marca con dos colores lo que es mirada atrás y lo que es enseñanza. Al final de cada capítulo fíjate en la referencia a la venida de Cristo, y lee 4:13-18 en voz alta como palabra de consuelo, como Pablo la pensó junto a una tumba.",
    related: [
      { slug: "2-thessalonicenzen", reason: "La segunda carta a la misma iglesia, con una corrección sobre el día del Señor." },
      { slug: "1-corinthiers", reason: "El capítulo 15 desarrolla a fondo la resurrección de los muertos." },
      { slug: "handelingen", reason: "El capítulo 17 describe la breve y agitada estancia de Pablo en Tesalónica." },
    ],
  },
  {
    slug: "2-thessalonicenzen",
    aboutAnswer:
      "2 Tesalonicenses es una carta breve de Pablo que anima a una iglesia perseguida y aclara un malentendido. El día del Señor todavía no ha llegado; antes viene la apostasía. Mientras tanto, cada uno debe seguir trabajando con sosiego.",
    author: {
      answer:
        "La carta nombra a Pablo, Silvano y Timoteo como remitentes y termina con el saludo de puño y letra de Pablo (3:17). La iglesia siempre la ha leído como carta de Pablo; parte de la investigación moderna lo duda.",
      detail:
        "La duda viene sobre todo del gran parecido con la primera carta, unido a un tono más frío y a otro acento sobre el fin de los tiempos: en la primera carta el día llega sin aviso, en la segunda lo preceden señales. Quien mantiene la autoría de Pablo señala la nueva pregunta que había surgido y el énfasis en su firma, precisamente porque quizá circulaba una carta en su nombre (2:2). Los dos acentos aparecen también juntos en el discurso de Jesús sobre el fin.",
    },
    date: {
      answer:
        "Si Pablo es el autor, poco después de la primera carta, hacia 51 d. C., todavía desde Corinto. Quien piensa en un autor posterior sitúa la carta hacia el final del siglo I.",
      detail:
        "La situación en Tesalónica no había mejorado. La iglesia soportaba persecuciones y tribulaciones (1:4), y a la vez la inquietaba la noticia de que el día de Cristo ya habría llegado. Pablo menciona tres posibles fuentes: un espíritu, una palabra o una carta que se le atribuía (2:2). Las consecuencias eran prácticas: algunos andaban desordenadamente y se dejaban mantener. Pablo escribe para consolar, corregir y restablecer el orden.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Perseverar en la persecución",
        text: "Pablo da gracias a Dios porque su fe va creciendo y su amor abunda, a pesar de toda tribulación; incluso se gloría de ellos en otras iglesias. El sufrimiento no es señal de que Dios los haya olvidado. Él hará justicia cuando el Señor Jesús se manifieste desde el cielo: tribulación a los que atribulan, reposo a los atribulados. El capítulo se cierra con una oración para que el nombre de Cristo sea glorificado en ellos.",
      },
      {
        range: "2",
        chapter: 2,
        title: "El día del Señor",
        text: "No se dejen mover fácilmente, escribe Pablo. Antes debe venir la apostasía y manifestarse el hombre de pecado, que se levanta contra todo lo que se llama Dios. Algo lo detiene ahora. Cuando Cristo aparezca, lo matará con el espíritu de su boca. Frente a ello están la gratitud por la elección de Dios y el llamado a estar firmes y guardar la doctrina recibida.",
      },
      {
        range: "3",
        chapter: 3,
        title: "A trabajar",
        text: "Pablo pide oración para que la Palabra corra y expresa confianza: fiel es el Señor. Luego va a lo concreto. Algunos andan desordenadamente, no trabajan y se meten en lo ajeno. Deben trabajar con sosiego y comer su propio pan. La iglesia no debe tratarlos como enemigos, sino amonestarlos como a hermanos. La carta termina con un saludo de paz y la firma de Pablo.",
      },
    ],
    themes: [
      {
        title: "El justo juicio de Dios",
        text: "El capítulo 1 pone el sufrimiento de la iglesia a la luz de la justicia de Dios. Dios ve lo que pasa y dará la retribución (1:6-7). Eso no hace vengativos a los creyentes, sino firmes: pueden dejar el juicio en sus manos y mientras tanto seguir fieles.",
      },
      {
        title: "Sobriedad sobre el fin",
        text: "Pablo toma en serio el futuro, pero rechaza el pánico. Hay cosas que suceden antes, Dios tiene los tiempos en su mano y el mal tiene un límite: el hombre de pecado es destruido con la venida de Cristo (2:8). Quien sabe esto no se deja arrastrar por rumores (2:2).",
      },
      {
        title: "Trabajar como vocación",
        text: "El trabajo corriente no distrae de la espera de Cristo, sino que forma parte de ella. Pablo mismo trabajó con fatiga, de noche y de día (3:8), como ejemplo. La regla de 3:10 se dirige a quien no quiere trabajar, y la sigue una exhortación a todos: “no os canséis de hacer bien” (3:13).",
      },
    ],
    passages: [
      {
        ref: "2 Tesalonicenses 1:6-10",
        chapter: 1,
        title: "La manifestación del Señor Jesús",
        text: "Cristo aparece desde el cielo con los ángeles de su potencia, para hacer justicia y ser glorificado en sus santos.",
      },
      {
        ref: "2 Tesalonicenses 2:1-12",
        chapter: 2,
        title: "El hombre de pecado",
        text: "La parte más difícil de la carta, sobre la apostasía y el adversario que Cristo destruirá en su venida.",
      },
      {
        ref: "2 Tesalonicenses 2:13-17",
        chapter: 2,
        title: "Escogidos desde el principio",
        text: "Gratitud porque Dios los escogió para salvación, por la santificación del Espíritu y la fe de la verdad, y una oración por consuelo.",
      },
      {
        ref: "2 Tesalonicenses 3:6-13",
        chapter: 3,
        title: "Quien no quiere trabajar",
        text: "El ejemplo del propio Pablo y la conocida regla: quien no quiere trabajar, tampoco coma.",
      },
      {
        ref: "2 Tesalonicenses 3:16",
        chapter: 3,
        title: "El Señor de paz",
        text: "Un deseo final para toda circunstancia: que el mismo Señor de paz dé paz siempre y de toda manera.",
      },
    ],
    inScripture: [
      "La carta se apoya en el Antiguo Testamento. El hombre de pecado, que se levanta contra todo lo que se llama Dios, recuerda al rey de Daniel 11:36, y el Señor que lo mata con el espíritu de su boca, a Isaías 11:4. También la manifestación en llama de fuego (1:8) usa lenguaje del Antiguo Testamento sobre el día del SEÑOR.",
      "En el Nuevo Testamento, la carta está junto al discurso de Jesús en el monte de los Olivos (Mateo 24) y a lo que dice 1 Juan 2:18 sobre el anticristo. El centro sigue siendo Cristo mismo: el Señor fiel, que confirmará a los creyentes y los guardará del mal (3:3).",
    ],
    readingTip:
      "Lee primero 1 Tesalonicenses 4 y 5 y después esta carta, para ver qué malentendido corrige Pablo. En el capítulo 2 quédate con lo que está claro: el día aún no ha llegado y Cristo vence. Lo que sigue oscuro, como qué detiene ahora al adversario, puedes dejarlo con humildad. Lee el capítulo 3 como la conclusión práctica.",
    related: [
      { slug: "1-thessalonicenzen", reason: "La primera carta a la misma iglesia, con la enseñanza que aquí se aclara." },
      { slug: "daniel", reason: "Las visiones sobre un rey que se levanta contra Dios, a las que Pablo recurre." },
      { slug: "openbaring", reason: "La gran profecía del fin en el Nuevo Testamento, con el mismo desenlace: Cristo vence." },
    ],
  },
  {
    slug: "1-timotheus",
    aboutAnswer:
      "1 Timoteo es una carta de Pablo a su colaborador Timoteo en Éfeso. Da instrucciones contra la falsa enseñanza y sobre la vida en la iglesia: la oración, los cargos, las viudas, el dinero y la piedad personal de un joven pastor.",
    author: {
      answer:
        "Según la propia carta, Pablo (1:1). La iglesia lo aceptó durante siglos; sin embargo, muchos estudiosos modernos opinan que las tres cartas pastorales las escribió más tarde un discípulo de Pablo.",
      detail:
        "La duda se basa en el vocabulario, en la organización desarrollada de la iglesia, con obispos y diáconos, y en viajes que no encajan en Hechos. Quienes defienden la autoría de Pablo, entre ellos la mayoría de los intérpretes protestantes ortodoxos, señalan que la carta es personal, que otro tema pide otras palabras y que Pablo quizá quedó libre tras su primera prisión en Roma y volvió a viajar. También un secretario pudo influir en el estilo.",
    },
    date: {
      answer:
        "Si Pablo es el autor, probablemente entre 62 y 65 d. C., tras una primera liberación en Roma. Quien parte de un discípulo fecha la carta a finales del siglo I o más tarde.",
      detail:
        "Pablo había dejado a Timoteo en Éfeso cuando él partió a Macedonia (1:3). Timoteo era de Listra, hijo de madre judía y padre griego (Hechos 16:1), y llevaba años viajando con Pablo. Ahora tenía que actuar por sí mismo en una iglesia con miembros mayores y maestros obstinados. Pablo ya había advertido a los ancianos de Éfeso que de entre ellos mismos se levantarían hombres que hablarían cosas perversas (Hechos 20:30).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Contra la falsa enseñanza",
        text: "Timoteo debe requerir a algunos que no enseñen otra doctrina. El fin del mandamiento es el amor nacido de un corazón limpio, una buena conciencia y una fe no fingida. Pablo cuenta además su propia historia: fue blasfemo y perseguidor, pero fue recibido a misericordia, como ejemplo de la paciencia de Cristo para los que habían de creer después. El capítulo termina con el encargo de pelear la buena milicia.",
      },
      {
        range: "2-3",
        chapter: 2,
        title: "En la iglesia",
        text: "Primero, la oración: por todos los hombres, también por los reyes y autoridades, porque Dios quiere que todos sean salvos. Siguen indicaciones para hombres y mujeres en la reunión, sobre las que los intérpretes piensan hasta hoy de distintas maneras. El capítulo 3 enumera los requisitos de obispos y diáconos, y termina con la iglesia como columna y apoyo de la verdad y una breve confesión sobre Cristo.",
      },
      {
        range: "4-5",
        chapter: 4,
        title: "Timoteo mismo",
        text: "Pablo advierte contra una enseñanza que prohíbe el matrimonio y ciertos alimentos, cuando todo lo que Dios creó es bueno si se recibe con acción de gracias. Timoteo debe ejercitarse para la piedad, ser ejemplo y ocuparse en leer, exhortar y enseñar. El capítulo 5 orienta sobre el trato con mayores y jóvenes, el cuidado de las viudas, y el honor y la disciplina de los ancianos.",
      },
      {
        range: "6",
        chapter: 6,
        title: "Dinero y piedad",
        text: "Se llama a los siervos a honrar a sus amos, para que no se blasfeme la doctrina. Luego Pablo desenmascara a quien ve la religión como fuente de ganancia. El contentamiento es la verdadera ganancia, porque nada hemos traído a este mundo y nada podremos sacar. Timoteo debe huir del amor al dinero, echar mano de la vida eterna y guardar el depósito que se le ha confiado.",
      },
    ],
    themes: [
      {
        title: "La sana doctrina",
        text: "La expresión “sana doctrina” (1:10) es típica de las cartas pastorales. La doctrina no es indiferente: lo que crees te hace espiritualmente sano o enfermo. Por eso Timoteo debe contradecir a los falsos maestros y tener cuidado de sí mismo y de la doctrina, porque así se salvará a sí mismo y a sus oyentes (4:16).",
      },
      {
        title: "La casa de Dios",
        text: "Pablo escribe para que Timoteo sepa cómo conviene conducirse en la iglesia del Dios vivo (3:15). La oración, los cargos, el cuidado de las viudas y el respeto a los mayores forman parte del orden de esa comunidad. Aquí el orden sirve a la verdad y a los débiles, no al poder de unos pocos.",
      },
      {
        title: "Un solo Mediador",
        text: "En medio de indicaciones prácticas está una frase central del Nuevo Testamento: “hay un Dios, asimismo un mediador entre Dios y los hombres, Jesucristo hombre; el cual se dió á sí mismo en precio del rescate por todos” (2:5-6). Junto con 1:15, muestra que el orden de la iglesia descansa en el evangelio.",
      },
    ],
    passages: [
      {
        ref: "1 Timoteo 1:15",
        chapter: 1,
        title: "Palabra fiel",
        text: "Pablo escribe que Cristo Jesús vino al mundo “para salvar á los pecadores, de los cuales yo soy el primero” (1:15).",
      },
      {
        ref: "1 Timoteo 2:1-6",
        chapter: 2,
        title: "Oración por todos",
        text: "Intercesión por las autoridades, porque Dios quiere que todos sean salvos, y hay un solo Mediador.",
      },
      {
        ref: "1 Timoteo 3:1-13",
        chapter: 3,
        title: "Obispos y diáconos",
        text: "Una lista de requisitos que habla sobre todo de carácter, familia y fiabilidad, y poco de talento.",
      },
      {
        ref: "1 Timoteo 3:16",
        chapter: 3,
        title: "El misterio de la piedad",
        text: "Una breve confesión en seis líneas: manifestado en carne, justificado con el Espíritu, recibido en gloria.",
      },
      {
        ref: "1 Timoteo 4:12",
        chapter: 4,
        title: "Ninguno tenga en poco tu juventud",
        text: "Timoteo debe ser ejemplo en palabra, conducta, amor, espíritu, fe y pureza.",
      },
      {
        ref: "1 Timoteo 6:6-12",
        chapter: 6,
        title: "Piedad con contentamiento",
        text: "El contentamiento como ganancia, la advertencia contra el amor al dinero y el llamado a pelear la buena batalla de la fe.",
      },
    ],
    inScripture: [
      "Timoteo aparece a menudo en el Nuevo Testamento. Hechos 16 cuenta cómo Pablo lo tomó consigo en Listra, y figura como remitente junto a Pablo en seis de sus cartas. Pablo lo envió a Corinto, Tesalónica y Filipos. Esta carta muestra cómo la obra pasa del apóstol a una nueva generación.",
      "Pablo usa también el Antiguo Testamento. Que no se ponga bozal al buey que trilla (5:18) viene de Deuteronomio 25:4, y la regla de dos o tres testigos (5:19), de Deuteronomio 19:15. En el mismo versículo cita además como Escritura unas palabras que están en Lucas 10:7: “Digno es el obrero de su jornal”. El centro sigue siendo Cristo, que vino al mundo para salvar a los pecadores.",
    ],
    readingTip:
      "Lee la carta con la pregunta de 3:15 en mente: ¿cómo vive una iglesia como casa de Dios? Marca las breves confesiones (1:15; 2:5-6; 3:16) y mira cómo sostienen las indicaciones prácticas. Lee los pasajes discutidos sobre hombres y mujeres en su contexto y junto a otros textos, y compara los requisitos de los cargos con Tito 1.",
    related: [
      { slug: "2-timotheus", reason: "La última carta de Pablo al mismo Timoteo, escrita poco antes de su muerte." },
      { slug: "titus", reason: "Una carta afín con las mismas preguntas sobre ancianos y sana doctrina, para Creta." },
      { slug: "handelingen", reason: "Los capítulos 16 y 20 hablan de Timoteo y de los ancianos de Éfeso." },
    ],
  },
  {
    slug: "2-timotheus",
    aboutAnswer:
      "2 Timoteo es la última carta de Pablo, escrita en prisión poco antes de su muerte. Anima a Timoteo a no avergonzarse, a permanecer fiel al evangelio, a perseverar en el sufrimiento y a predicar la Palabra.",
    author: {
      answer:
        "La carta se presenta como la despedida de Pablo (1:1; 4:6-8). La iglesia la ha leído así; como con las otras cartas pastorales, muchos estudiosos modernos dudan de la autoría de Pablo.",
      detail:
        "Precisamente esta carta está llena de detalles personales difíciles de leer como inventados: el capote que quedó en Troas en casa de Carpo, los libros y pergaminos, Alejandro el calderero y los nombres de quienes lo dejaron y quienes se quedaron (4:9-21). Por eso incluso algunos intérpretes que dudan de 1 Timoteo y Tito la consideran auténtica. Los intérpretes protestantes ortodoxos leen las tres cartas como escritos de Pablo.",
    },
    date: {
      answer:
        "Probablemente hacia 64-67 d. C., durante la segunda prisión de Pablo en Roma, poco antes de su muerte, según la tradición bajo el emperador Nerón. Quien piensa en un discípulo fecha la carta más tarde.",
      detail:
        "Las circunstancias son más duras que en la prisión del final de Hechos, cuando Pablo podía recibir visitas en una casa alquilada (Hechos 28:30). Ahora está en prisiones a modo de malhechor (2:9), en su primera defensa nadie estuvo a su lado (4:16) y espera que el fin esté cerca (4:6). Desde el incendio de Roma en el año 64 se perseguía allí a los cristianos. Timoteo probablemente seguía en Éfeso (compara 1:18 y 4:19).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "No te avergüences",
        text: "Pablo recuerda con gratitud la fe que habitó primero en la abuela de Timoteo, Loida, y en su madre Eunice. Le recuerda el don que recibió y el espíritu de fortaleza, amor y templanza. No hay que avergonzarse del testimonio, porque Cristo quitó la muerte. Frente a Figelo y Hermógenes, que se apartaron, está Onesíforo, que buscó a Pablo en Roma con solicitud.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Perseverar",
        text: "Lo que Timoteo ha oído de Pablo debe encargarlo a hombres fieles que sean capaces de enseñar a otros. Debe sufrir como un soldado, luchar según las reglas como un atleta y trabajar con paciencia como un labrador, y acordarse de que Jesucristo resucitó de los muertos. El capítulo contiene una palabra fiel sobre morir y vivir con Cristo, y advierte contra las contiendas de palabras y las vanas parlerías.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Tiempos difíciles",
        text: "En los postreros días habrá hombres amadores de sí mismos, con apariencia de piedad, pero sin su poder. Frente a ellos Pablo pone su propio camino: doctrina, conducta, paciencia y persecuciones en Antioquía, Iconio y Listra. Timoteo debe persistir en lo que conoce desde niño: las Sagradas Escrituras, que pueden hacerlo sabio para la salvación por la fe en Cristo Jesús.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Testamento",
        text: "Con un encargo solemne Pablo llama a Timoteo a predicar la Palabra, a tiempo y fuera de tiempo, también cuando la gente ya no soporte la sana doctrina. Pablo mismo ya está para ser ofrecido, pero le está guardada la corona de justicia. La carta termina con planes de viaje, advertencias y saludos, y con la certeza de que el Señor lo preservará para su reino celestial.",
      },
    ],
    themes: [
      {
        title: "Guardar el depósito",
        text: "Pablo habla del buen depósito que Timoteo debe guardar por el Espíritu Santo (1:14): el evangelio tal como lo recibió. Ese depósito debe pasar a hombres fieles (2:2). Así nace una cadena de generaciones, de Pablo a Timoteo y de él a otros, hasta hoy.",
      },
      {
        title: "Sufrir por el evangelio",
        text: "El sufrimiento resuena en toda la carta. Pablo mismo sufre (1:12; 2:9) y pide a Timoteo que participe en los trabajos (2:3). “Todos los que quieren vivir píamente en Cristo Jesús, padecerán persecución” (3:12). Aquí sufrir no es señal de fracaso, sino el camino normal de quien sigue a Cristo.",
      },
      {
        title: "La Escritura inspirada por Dios",
        text: "En 3:15-17 Pablo pone el fundamento de todo. La Escritura viene de Dios y hace sabio para la salvación por la fe en Cristo. Sirve para enseñar y corregir, a fin de que el hombre de Dios esté enteramente instruido para toda buena obra. Por eso lo que Timoteo debe predicar no es su propia opinión.",
      },
    ],
    passages: [
      {
        ref: "2 Timoteo 1:7",
        chapter: 1,
        title: "No un espíritu de temor",
        text: "Dios no dio un espíritu de temor, sino de fortaleza, amor y templanza: ánimo para un colaborador tímido.",
      },
      {
        ref: "2 Timoteo 2:1-7",
        chapter: 2,
        title: "Tres imágenes de perseverancia",
        text: "El soldado que quiere agradar a su capitán, el atleta que lucha según las reglas y el labrador que primero trabaja y luego cosecha.",
      },
      {
        ref: "2 Timoteo 2:15",
        chapter: 2,
        title: "Trazar bien la palabra",
        text: "Un obrero que no tiene de qué avergonzarse y que explica la palabra de verdad con limpieza y cuidado.",
      },
      {
        ref: "2 Timoteo 3:14-17",
        chapter: 3,
        title: "Las Escrituras desde la niñez",
        text: "Lo que Timoteo aprendió desde pequeño es palabra de Dios y hace sabio para la salvación por la fe en Cristo.",
      },
      {
        ref: "2 Timoteo 4:6-8",
        chapter: 4,
        title: "He peleado la buena batalla",
        text: "Pablo mira atrás a su vida y adelante a la corona que el Señor le dará, a él y a todos los que aman su venida.",
      },
      {
        ref: "2 Timoteo 4:16-18",
        chapter: 4,
        title: "Abandonado, pero no solo",
        text: "Todos dejaron a Pablo en su defensa, pero el Señor estuvo a su lado y lo fortaleció.",
      },
    ],
    inScripture: [
      "Quien lee 2 Timoteo oye el eco del discurso de despedida de Pablo a los ancianos de Éfeso (Hechos 20:17-38): también allí mira atrás a su carrera, advierte contra los lobos y encomienda la iglesia. Es la última voz de Pablo en el Nuevo Testamento, y muchas personas de Hechos y de las cartas pasan una vez más, como Lucas, Marcos, Tíchico y Erasto.",
      "Este testamento enlaza con otras palabras de despedida de la Escritura, como las de Moisés a Josué y las de David a Salomón: esfuérzate y aférrate a la palabra de Dios. El fundamento es Jesucristo, de la simiente de David, resucitado de los muertos (2:8), que quitó la muerte y sacó a la luz la vida y la inmortalidad (1:10).",
    ],
    readingTip:
      "Lee esta carta como la carta personal de un maestro anciano a su discípulo, no como un manual. Empieza por 4:6-22, para saber en qué situación se escribió todo, y luego lee desde el principio. Fíjate en cada vez que Pablo dice “acuérdate” o “persiste”, y en los nombres: ¿quién lo dejó y quién se mantuvo fiel?",
    related: [
      { slug: "1-timotheus", reason: "La carta anterior a Timoteo, sobre el orden en la iglesia de Éfeso." },
      { slug: "handelingen", reason: "El capítulo 20 recoge la despedida de Pablo de los ancianos de Éfeso." },
      { slug: "filippenzen", reason: "También desde la prisión, con Pablo sopesando entre vivir y morir." },
    ],
  },
  {
    slug: "titus",
    aboutAnswer:
      "Tito es una carta breve de Pablo a su colaborador en Creta. Trata de nombrar ancianos, resistir a los falsos maestros y llevar una vida acorde con la sana doctrina, fundada en la gracia de Dios que se manifestó en Cristo.",
    author: {
      answer:
        "Según la carta, Pablo, que se llama “siervo de Dios, y apóstol de Jesucristo” (1:1). Como con 1 y 2 Timoteo, muchos estudiosos modernos lo dudan y piensan en un discípulo posterior.",
      detail:
        "Los argumentos son en buena parte los mismos que para las otras cartas pastorales: vocabulario, organización de la iglesia y viajes que quedan fuera de Hechos. Hechos no menciona la fundación de iglesias en Creta; Pablo solo navegó junto a la isla como preso camino de Roma (Hechos 27:7-13). Quien mantiene la autoría de Pablo supone un viaje misionero tras su liberación. A Tito lo conocemos por Gálatas 2 y 2 Corintios como un colaborador fiable y un griego incircunciso.",
    },
    date: {
      answer:
        "Si Pablo es el autor, probablemente entre 62 y 66 d. C., después de su primera prisión en Roma y más o menos en la misma época que 1 Timoteo. Un autor posterior supone también una fecha posterior.",
      detail:
        "Creta era una isla grande con muchas ciudades y una comunidad judía; en el día de Pentecostés había también cretenses en Jerusalén (Hechos 2:11). Las iglesias eran jóvenes y aún sin una dirección estable. Había maestros, sobre todo de la circuncisión, que difundían fábulas judaicas y mandamientos de hombres y buscaban con ello torpe ganancia (1:10-14). Al final Pablo pide a Tito que vaya a Nicópolis, donde quería pasar el invierno (3:12).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Ancianos y falsos maestros",
        text: "Tras un saludo amplio sobre la esperanza de la vida eterna, Pablo explica por qué Tito está en Creta: para establecer ancianos en cada ciudad. El obispo debe ser irreprensible en su matrimonio y familia, hospedador, templado y retenedor de la fiel palabra. Hace falta, porque hay muchos habladores de vanidades y engañadores. Profesan conocer a Dios, pero con los hechos lo niegan.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Sana doctrina para cada grupo",
        text: "Tito debe hablar lo que conviene a la sana doctrina y concretarlo para hombres y mujeres mayores, mujeres jóvenes, hombres jóvenes y siervos. Él mismo debe ser ejemplo de buenas obras. La razón está en 2:11-14: se ha manifestado la gracia de Dios que salva, y nos enseña a vivir templada, justa y píamente, esperando la manifestación del gran Dios y Salvador Jesucristo.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Buenas obras",
        text: "Los creyentes deben obedecer a las autoridades y ser amables con todos, porque también ellos eran antes insensatos y rebeldes. Entonces se manifestó la bondad de Dios y su amor para con los hombres. Nos salvó por el lavacro de la regeneración y la renovación del Espíritu Santo. Quien cree en Dios debe procurar gobernarse en buenas obras, y a quien sigue contendiendo tras una y otra amonestación hay que evitarlo.",
      },
    ],
    themes: [
      {
        title: "Adornar la doctrina",
        text: "Tito quiere que la doctrina de Dios sea “adornada” (2:10): lo que la iglesia cree debe verse en cómo vive la gente en casa, en el trabajo y en la sociedad. Al revés, quien vive mal niega a Dios con sus obras (1:16). Aquí confesar y hacer no se pueden separar.",
      },
      {
        title: "La gracia que enseña",
        text: "En 2:11-14 la gracia no es solo perdón, sino también maestra. Enseña a decir no a la impiedad y a los deseos mundanos, y sí a una vida templada, justa y piadosa. Cristo se dio a sí mismo para limpiar un pueblo propio, celoso de buenas obras (2:14).",
      },
      {
        title: "Salvados por misericordia",
        text: "Tito 3:4-7 resume el evangelio en una sola frase larga. Dios no nos salvó por nuestras obras de justicia, sino por su misericordia: por la regeneración y la renovación del Espíritu Santo. Justificados por su gracia, somos hechos herederos de la vida eterna (3:7).",
      },
    ],
    passages: [
      {
        ref: "Tito 1:5-9",
        chapter: 1,
        title: "Ancianos en cada ciudad",
        text: "Los requisitos para ancianos y obispos, con énfasis en el carácter, la familia y la fidelidad a la palabra.",
      },
      {
        ref: "Tito 1:12-13",
        chapter: 1,
        title: "Un poeta de Creta",
        text: "Pablo cita a un profeta de los propios cretenses acerca de su pueblo, y llama verdadero a ese testimonio.",
      },
      {
        ref: "Tito 2:11-14",
        chapter: 2,
        title: "La gracia se ha manifestado",
        text: "Una gracia que enseña a vivir, esperando la manifestación del gran Dios y Salvador Jesucristo.",
      },
      {
        ref: "Tito 3:3-7",
        chapter: 3,
        title: "El lavacro de la regeneración",
        text: "De la insensatez y el odio a la salvación por el amor de Dios, el nuevo nacimiento y el Espíritu derramado en abundancia.",
      },
    ],
    inScripture: [
      "Puestos junto a 1 Timoteo, los requisitos para los ancianos resultan muy parecidos (1 Timoteo 3), pero la situación es distinta: en Creta todo estaba por empezar. A Tito lo conocemos por Gálatas 2:1-3, donde va con Pablo a Jerusalén como griego incircunciso, y por 2 Corintios 7 y 8, donde media entre Pablo y la iglesia de Corinto y acompaña la colecta.",
      "En 2:13, tal como muchos intérpretes leen la frase, se llama a Jesucristo el gran Dios y Salvador. Junto con 3:4-7, donde se nombra de un tirón a Dios Padre, a Jesucristo y al Espíritu Santo, eso hace que la carta, pese a su carácter práctico, sea un testimonio importante sobre Cristo y sobre la salvación por gracia, como Pablo la explica también en Romanos y Efesios 2.",
    ],
    readingTip:
      "Tito se lee en diez minutos. Léela dos veces: primero para ver los encargos para cada grupo, y luego para fijarte en las razones, a menudo introducidas con “para que” o “porque”. Por último lee seguidos 2:11-14 y 3:4-7; estos dos breves resúmenes del evangelio sostienen toda la carta.",
    related: [
      { slug: "1-timotheus", reason: "Las mismas preguntas sobre ancianos y falsa enseñanza, para la iglesia de Éfeso." },
      { slug: "galaten", reason: "Tito, griego incircunciso en Jerusalén, y la gracia frente a las obras de la ley." },
      { slug: "efeziers", reason: "El capítulo 2 sobre la salvación por gracia y las buenas obras como meta." },
    ],
  },
  {
    slug: "filemon",
    aboutAnswer:
      "Filemón es una carta personal de Pablo a Filemón, un cristiano que probablemente vivía en Colosas. Pablo le pide que vuelva a recibir a Onésimo, su esclavo fugado que ha llegado a la fe, ya no solo como siervo, sino como hermano amado.",
    author: {
      answer:
        "Pablo, que aquí se llama “prisionero de Jesucristo”, junto con Timoteo (1:1). Que Pablo escribió esta carta lo acepta casi todo el mundo.",
      detail:
        "La carta es tan personal y tiene tan poca doctrina que nadie ve motivo para atribuirla a otro. Pablo escribe al menos una parte de su propia mano, como se ve en su reconocimiento de deuda del versículo 19. La carta va dirigida a Filemón, pero también a Apia, a Arquipo y a la iglesia que se reúne en su casa. Así un asunto privado se vuelve también asunto de la iglesia.",
    },
    date: {
      answer:
        "Probablemente hacia 60-62 d. C., durante la prisión de Pablo en Roma y en la misma época que Colosenses. Algunos intérpretes piensan en una prisión anterior en Éfeso, mucho más cercana a Colosas.",
      detail:
        "La esclavitud estaba presente en todo el imperio romano, y un esclavo fugado se arriesgaba a duros castigos. La carta no cuenta cómo llegó Onésimo hasta Pablo en la prisión; quizá lo buscó a propósito como mediador. Filemón había llegado a la fe por medio de Pablo (versículo 19) y abría su casa a la iglesia. La carta probablemente viajó con Tíchico y Onésimo, junto con la carta a los Colosenses (Colosenses 4:7-9).",
    },
    structure: [
      {
        range: "versículos 1-7",
        chapter: 1,
        title: "Saludo y gratitud",
        text: "Pablo no se llama aquí apóstol, sino preso de Jesucristo. Saluda a Filemón, a Apia, a Arquipo y a la iglesia en casa de Filemón. Luego da gracias a Dios por el amor y la fe de Filemón, y pide que la comunicación de su fe sea eficaz. Por él han sido recreadas las entrañas de los santos, escribe, y esa idea de recrear vuelve más adelante en la carta.",
      },
      {
        range: "versículos 8-16",
        chapter: 1,
        title: "La defensa de Onésimo",
        text: "Pablo podría mandar, pero prefiere rogar. Llama a Onésimo su hijo, engendrado en sus prisiones, y juega con su nombre: en otro tiempo inútil, ahora muy útil. Le habría gustado retenerlo, pero no quiere hacer nada sin el consentimiento de Filemón. Quizá, dice con cautela, Onésimo se apartó por algún tiempo para volver para siempre, como hermano.",
      },
      {
        range: "versículos 17-22",
        chapter: 1,
        title: "Ponlo a mi cuenta",
        text: "Si Filemón tiene a Pablo por compañero, debe recibir a Onésimo como a Pablo mismo. Si Onésimo le ha hecho algún daño o le debe algo, Filemón debe ponerlo a cuenta de Pablo. Pablo firma la deuda de su propia mano, y recuerda con delicadeza lo que Filemón le debe a él. Le pide además que le vaya preparando alojamiento.",
      },
      {
        range: "versículos 23-25",
        chapter: 1,
        title: "Saludos",
        text: "Saluda Epafras, compañero de prisión de Pablo, junto con Marcos, Aristarco, Demas y Lucas. Son en gran parte los mismos nombres que al final de Colosenses. La carta termina con el deseo de que la gracia del Señor Jesucristo sea con su espíritu.",
      },
    ],
    themes: [
      {
        title: "Una hermandad que cambia las relaciones",
        text: "Pablo no suprime la esclavitud de un plumazo, pero pone frente a ella algo que la socava desde dentro: Onésimo vuelve como hermano amado, tanto en la carne como en el Señor (versículo 16). Quienes se reciben así no pueden seguir la antigua relación sin cambios.",
      },
      {
        title: "Rogar en vez de mandar",
        text: "Pablo tiene autoridad para mandar, pero elige apelar al amor (versículos 8-9). Quiere que el bien se haga voluntariamente y no por necesidad (versículo 14). Así muestra cómo actúa la autoridad espiritual en la iglesia: convencer y confiar, no imponer.",
      },
      {
        title: "Responder por otro",
        text: "“Ponlo á mi cuenta” (versículo 18): Pablo carga con la deuda de otro para que pueda ser recibido. Los reformadores vieron aquí una imagen de lo que hace Cristo. Lutero escribió que todos somos Onésimos: Cristo intercede por nosotros ante el Padre y carga con nuestra culpa.",
      },
    ],
    passages: [
      {
        ref: "Filemón 1:4-7",
        chapter: 1,
        title: "Gracias por Filemón",
        text: "Pablo da gracias por el amor y la fe de Filemón, por quien han sido recreadas las entrañas de los santos.",
      },
      {
        ref: "Filemón 1:10-11",
        chapter: 1,
        title: "Antes inútil, ahora útil",
        text: "Un juego de palabras con el nombre Onésimo: quien antes era una carga se ha vuelto, por el evangelio, verdaderamente útil.",
      },
      {
        ref: "Filemón 1:15-16",
        chapter: 1,
        title: "Más que un siervo",
        text: "Quizá por eso se apartó un tiempo, para volver desde ahora para siempre, como hermano amado.",
      },
      {
        ref: "Filemón 1:18-19",
        chapter: 1,
        title: "Ponlo a mi cuenta",
        text: "Pablo pone su nombre de su propia mano bajo la deuda de Onésimo y promete pagarla.",
      },
    ],
    inScripture: [
      "Filemón va con Colosenses: los mismos remitentes, los mismos saludos, y Onésimo, a quien Colosenses 4:9 llama amado y fiel hermano. Lo que Pablo dice en general en Colosenses 3:11 y Gálatas 3:28, que en Cristo no hay siervo ni libre, se lleva aquí a la práctica en un hogar. Las normas para siervos y amos de Colosenses 3:22-4:1 reciben en esta carta un rostro.",
      "El Antiguo Testamento ya protegía al esclavo huido: Deuteronomio 23 prohíbe entregarlo a su amo. Pero la imagen más honda de esta carta es la de Cristo, que responde por los culpables. Onésimo es recibido a cuenta de otro, como los pecadores son aceptados por causa de Cristo.",
    ],
    readingTip:
      "Lee Filemón en voz alta, como si oyeras la carta en la iglesia de la casa, con Filemón y Onésimo presentes los dos. Así se siente la delicadeza con que escribe Pablo. Después lee Colosenses 4:7-18 para conocer a las personas en torno a la carta, y fíjate en cuántas veces Pablo deja a Filemón libertad para elegir.",
    related: [
      { slug: "colossenzen", reason: "La carta a la iglesia de la misma ciudad, con los mismos mensajeros y saludos." },
      { slug: "galaten", reason: "En Cristo no hay siervo ni libre: el principio que está detrás de esta carta." },
      { slug: "3-johannes", reason: "Otra breve carta personal sobre la hospitalidad y el ser recibido." },
    ],
  },
];
