import type { LessonContent } from '../../data/study-lessons/types';

/**
 * Daniël, hoofdstuk voor hoofdstuk.
 *
 * Elke les koppelt zijn quiz EXPLICIET via `quizSlugs`. Dat is de enige
 * deterministische route: het alternatief laat de vragenkeuze afhangen van het
 * ontleden van vrije tekst in `bibleReference`, en dan levert één hoofdstuk met
 * een afwijkend geschreven verwijzing stil nul vragen op.
 *
 * De slugs komen letterlijk uit bijbelquiz: `daniel-bijbelquiz-deel-<hoofdstuk>`.
 */
function quizFor(chapter: number, questionCount = 8) {
  return { quizSlugs: [`daniel-bijbelquiz-deel-${chapter}`], questionCount };
}

export const danielLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: "Llevado lejos, pero no abandonado",
      body: [
        "Jerusalén ha caído. El rey de Babilonia se lleva lo mejor que puede ofrecer un país: sus jóvenes. Daniel y sus amigos reciben un nuevo idioma, un nuevo nombre y un nuevo menú.",
        "Todo en ellos se transforma en babilónico. Casi todo. Este capítulo trata del único punto en que Daniel dice que no, y de por qué pone el límite justo allí.",
      ],
      watchFor: [
        "Cuántas veces dice que Dios “dio” o “entregó” algo",
        "La diferencia entre lo que Daniel acepta y lo que no",
        "La manera en que Daniel plantea su objeción: nunca como rebelión",
      ],
    },
    word: { readingCue: "Fíjate en quién toma de verdad las decisiones en este capítulo." },
    depth: {
      body: [
        "Los nombres no son un detalle. Daniel (“Dios es mi juez”) pasa a llamarse Beltsasar, por Bel. Ananías, Misael y Azarías pierden los tres el nombre de Dios en su nombre. Se espera que quien es rebautizado así olvide de dónde viene.",
        "Sin embargo, Daniel no rechaza el nombre, ni el idioma ni la formación, pero sí la comida. El límite está en aquello que lo haría parte del culto de los templos de Babilonia, no en todo lo que es extraño.",
      ],
      terms: [
        { term: "Sinar", meaning: "El nombre antiguo de Babilonia, la misma llanura de Génesis 11. El libro empieza a propósito donde terminó la torre." },
        { term: "Príncipe de los eunucos", meaning: "El funcionario principal de la corte, responsable de la formación de los jóvenes nobles." },
      ],
    },
    reflection: {
      question: "¿Dónde pones tú un límite, como Daniel?",
      practices: [
        "Fija para esta semana un límite que sabes que quienes te rodean no entenderán, y mantenlo.",
        "Escribe en qué te adaptas y en qué no, y si lo elegiste conscientemente.",
        "Esta semana, pide algo de la manera en que lo pidió Daniel: con calma y sin exigir.",
      ],
      memoryVerse: "Daniel 1:8",
      prompts: [
        "¿En qué se adapta Daniel en Babilonia?",
        "¿Cómo pide Daniel otra comida?",
        "¿Qué límite quieres cuidar esta semana?",
      ],
    },
    quiz: quizFor(1),
  },

  2: {
    intro: {
      headline: "Un sueño que nadie puede oír",
      body: [
        "Nabucodonosor exige lo imposible: dime mi sueño y luego explícalo. El que falle, muere. Los sabios de Babilonia dicen con honestidad que ningún ser humano puede hacerlo.",
        "Justo ahí empieza este capítulo. No en la habilidad de Daniel, sino en un Dios que revela lo escondido.",
      ],
      watchFor: [
        "Lo que hace Daniel antes de presentarse ante el rey",
        "El cántico de los versículos 20-23: ¿por qué da gracias exactamente?",
        "De qué material está cortada la piedra",
      ],
    },
    word: { readingCue: "Es un capítulo largo. Léelo de una vez: la tensión es parte de él." },
    depth: {
      body: [
        "La imagen va del oro a la plata, el metal, el hierro y por último el hierro con barro. Cada reino es más fuerte y a la vez menos unido que el anterior. Ese es el primer mensaje: el poder humano no se vuelve mejor, sino más frágil.",
        "La piedra es cortada “no con mano”. El reino que permanece no surge de la historia: irrumpe en ella.",
      ],
      terms: [
        { term: "Misterio", meaning: "En arameo “raz”: un secreto que solo se conoce si es revelado. La palabra clave de este capítulo." },
        { term: "Caldeos", meaning: "Aquí no es un pueblo, sino un grupo profesional: la clase sacerdotal culta de Babilonia." },
      ],
    },
    reflection: {
      question: "¿Qué significa para ti que Dios tiene la última palabra?",
      practices: [
        "Nombra un reino en tu propia vida que parece inamovible, y escribe qué queda de él según este capítulo.",
        "Esta semana, da gracias una vez por una respuesta antes de haberla recibido, como hace Daniel.",
        "Busca dónde retoma el Nuevo Testamento este reino, y lee ese pasaje.",
      ],
      memoryVerse: "Daniel 2:44",
      prompts: [
        "¿Qué parece tan fuerte en tu vida que nada puede quebrarlo?",
        "¿Por qué da gracias Daniel a Dios antes incluso de presentarse ante el rey?",
      ],
    },
    quiz: quizFor(2),
  },

  3: {
    intro: {
      headline: "Y si no",
      body: [
        "El rey ha oído que él es la cabeza de oro. Levanta una estatua toda de oro: sin plata, sin hierro, sin final. Y todos deben inclinarse.",
        "Tres hombres se quedan de pie. Su respuesta al rey es una de las confesiones de fe más breves y fuertes de la Biblia.",
      ],
      watchFor: [
        "Cuántas veces se repite la lista de funcionarios e instrumentos, y por qué es una burla",
        "Las palabras “y si no” del versículo 18",
        "Quién es el cuarto que camina en el horno",
      ],
    },
    word: { readingCue: "Fíjate en lo que dicen los tres antes de saber cómo termina." },
    depth: {
      body: [
        "La repetición de la lista de funcionarios y de la orquesta no es un descuido del escritor. Es burla: toda la maquinaria de Babilonia se pone en marcha, y no logra que tres hombres se inclinen.",
        "Los versículos 17-18 son la bisagra. Creen que Dios puede salvarlos. Y añaden que, aunque no los salve, no se inclinarán. La fe aquí no depende del resultado.",
      ],
      terms: [
        { term: "Dura", meaning: "La llanura cerca de Babilonia donde estaba la estatua; el lugar exacto no se ha identificado con certeza." },
        { term: "Un hijo de los dioses", meaning: "Lo que Nabucodonosor vio en el horno. El texto no dice más de lo que él vio: el libro deja la pregunta abierta a propósito." },
      ],
    },
    reflection: {
      question: "¿Puedes confiar en Dios, incluso cuando las cosas no salen bien?",
      practices: [
        "Escribe tu propio y si no: ¿qué seguirás haciendo si las cosas no salen bien?",
        "Busca esta semana una decisión en la que tu obediencia no dependa del resultado.",
        "Cuéntale este capítulo a alguien más joven que tú.",
      ],
      memoryVerse: "Daniel 3:17-18",
      prompts: [
        "¿Cuándo te cuesta confiar en Dios?",
        "¿Qué le dicen los tres amigos al rey en los versículos 17 y 18?",
      ],
    },
    quiz: quizFor(3),
  },

  4: {
    intro: {
      headline: "El rey escribe en persona",
      body: [
        "Este capítulo es especial: está escrito en gran parte en primera persona, por Nabucodonosor. Un soberano del mundo cuenta él mismo cómo perdió la razón.",
        "Hay un árbol, hay una advertencia, y hay un año de plazo que pasa sin aprovecharse.",
      ],
      watchFor: [
        "La frase que el rey pronuncia en la azotea, justo antes del juicio",
        "Lo que Daniel le aconseja hacer",
        "Cómo empieza y cómo termina el capítulo",
      ],
    },
    word: { readingCue: "Lee este capítulo como el testimonio que es: el rey tiene la palabra." },
    depth: {
      body: [
        "El árbol que llega hasta el cielo y alimenta a toda la tierra es una imagen conocida de un imperio. Que el árbol sea cortado pero quede la cepa es la gracia en el juicio: es una corrección, no una destrucción.",
        "El consejo de Daniel en el versículo 27 es muy práctico: redime tus pecados con justicia, y tus iniquidades con misericordias para con los pobres. El juicio se podía evitar.",
      ],
      terms: [
        { term: "Vigilante y santo", meaning: "Un mensajero celestial. En el Antiguo Testamento el término solo aparece en Daniel." },
        { term: "Siete tiempos", meaning: "Normalmente se entiende como siete años; el texto no lo precisa." },
      ],
    },
    reflection: {
      question: "¿Qué has recibido por lo que puedes dar gracias a Dios?",
      practices: [
        "Nombra tres cosas que tienes y escribe junto a cada una de quién la recibiste.",
        "Esta semana, fíjate en la palabra yo en tus frases sobre tu trabajo.",
        "Lee el final del capítulo junto a la frase con la que empezó el rey, y escribe qué pasó entre las dos.",
      ],
      prompts: [
        "¿De qué se enorgullece el rey en el versículo 30?",
        "¿Qué dice el rey sobre Dios al final del capítulo?",
      ],
    },
    quiz: quizFor(4),
  },

  5: {
    intro: {
      headline: "Pesado y hallado falto",
      body: [
        "Años después, otro rey, el mismo palacio. Belsasar da un banquete y manda traer los vasos del templo de Jerusalén para beber vino en ellos.",
        "Entonces aparece una mano. Solo una mano.",
      ],
      watchFor: [
        "Lo que la reina todavía recuerda de Daniel",
        "Por qué Daniel rechaza los regalos del rey",
        "La última frase del capítulo",
      ],
    },
    word: { readingCue: "Fíjate en la diferencia entre este rey y su antecesor del capítulo 4." },
    depth: {
      body: [
        "Mene, mene, tekel, upharsin son indicaciones de peso: contado, pesado, dividido. Son monedas y medidas: el lenguaje del comercio se vuelve el lenguaje del juicio.",
        "Daniel empieza su explicación con una lección de historia sobre Nabucodonosor. Belsasar lo sabía, dice en el versículo 22, y aun así no humilló su corazón. Ese es el reproche: no la ignorancia, sino pasar por alto lo que se sabe.",
      ],
      terms: [
        { term: "Peres / Upharsin", meaning: "La misma raíz: “dividido”. Resuena en ella un juego de palabras con “persas”." },
        { term: "El tercero en el reino", meaning: "Belsasar reinaba junto a su padre Nabonido; como mucho podía ofrecer el tercer lugar." },
      ],
    },
    reflection: {
      question: "¿Qué sabes ya, pero todavía no haces?",
      practices: [
        "Escribe lo que sabes pero aún no haces, y ponle un día para empezar.",
        "Esta semana, rechaza una vez algo que podrías aceptar pero no quieres ganar de esa forma.",
        "Compara a Belsasar con su padre del capítulo 4, y escribe la diferencia.",
      ],
      prompts: [
        "¿Qué sabía ya Belsasar según el versículo 22?",
        "¿Qué dice Daniel sobre la recompensa del rey?",
      ],
    },
    quiz: quizFor(5),
  },

  6: {
    intro: {
      headline: "Tres veces al día, con las ventanas abiertas",
      body: [
        "Daniel ya es anciano y sirve bajo su tercer imperio. Los otros funcionarios buscan una acusación y no encuentran ninguna, salvo en “la ley de su Dios”.",
        "Ese es el elogio escondido en este capítulo: la única manera de atrapar a Daniel era castigarlo por orar.",
      ],
      watchFor: [
        "Cómo se formula exactamente la ley, y por qué es irrevocable",
        "Lo que hace Daniel en cuanto se entera del decreto",
        "La noche que pasa el rey",
      ],
    },
    word: { readingCue: "Fíjate en lo que Daniel no hace: no cambia nada de su costumbre." },
    depth: {
      body: [
        "Orar hacia Jerusalén, tres veces al día, ya era la costumbre de Daniel: el texto dice expresamente “como lo solía hacer antes”. No hay una demostración; solo la negativa a cambiar.",
        "Los capítulos 3 y 6 se reflejan como en un espejo: allí un horno, aquí un foso; allí tres jóvenes, aquí un anciano; las dos veces un rey pagano que después reconoce al Dios de Israel.",
      ],
      terms: [
        { term: "Ley de Media y de Persia", meaning: "Un decreto real que según el derecho persa no se podía revocar, ni siquiera por el propio rey." },
        { term: "Darío el medo", meaning: "Fuera de Daniel no se lo ha identificado con certeza; hay varias propuestas, ninguna concluyente." },
      ],
    },
    reflection: {
      question: "¿En qué costumbre pueden ver otros que crees?",
      practices: [
        "Mantén esta semana un momento fijo de oración, a la misma hora, aunque no te venga bien.",
        "Escribe lo que te costaría que todos en tu trabajo o en tu escuela supieran de tu fe.",
        "Mira lo que hace el rey por la noche, y escribe qué dice eso sobre su conciencia.",
      ],
      prompts: [
        "¿Cuándo apartas cada día un tiempo para Dios?",
        "¿Qué hace Daniel cuando oye que está prohibido orar?",
      ],
    },
    quiz: quizFor(6),
  },

  7: {
    intro: {
      headline: "Cuatro bestias y un trono",
      body: [
        "Desde aquí el libro cambia. Ya no hay historias sobre Daniel, sino visiones que el propio Daniel ve, y que lo asustan.",
        "Cuatro bestias suben del mar. Luego se coloca un trono, y viene alguien con las nubes.",
      ],
      watchFor: [
        "De dónde vienen las bestias, y de dónde viene el Hijo del hombre",
        "Quién recibe finalmente el reino",
        "La reacción de Daniel en el último versículo",
      ],
    },
    word: { readingCue: "Esta visión corre paralela al sueño del capítulo 2, pero ahora vista desde dentro." },
    depth: {
      body: [
        "El capítulo 2 muestra los imperios como una estatua imponente: así ven el poder las personas. El capítulo 7 muestra los mismos imperios como fieras que salen de un mar agitado: así los ve Dios.",
        "El “hijo de hombre” del versículo 13 viene con las nubes hasta el Anciano de grande edad. Jesús usa precisamente este título para sí mismo, y cita este versículo en su juicio: el sumo sacerdote entiende de inmediato lo que está diciendo.",
      ],
      terms: [
        { term: "Anciano de grande edad", meaning: "Imagen de Dios como el juez eterno; el vestido blanco y el cabello representan pureza y autoridad." },
        { term: "Un tiempo, tiempos y el medio de un tiempo", meaning: "Un período limitado de tribulación. La expresión vuelve en el capítulo 12 y en Apocalipsis." },
      ],
    },
    reflection: {
      question: "¿Qué significa para ti que el reino de Dios nunca pasará?",
      practices: [
        "Escribe en dos columnas lo que les ocurre a las cuatro bestias y lo que le ocurre al Hijo del hombre.",
        "Busca un pasaje donde Jesús se llame a sí mismo Hijo del hombre, y léelo.",
        "Nombra una preocupación por el futuro que se hace más pequeña si el versículo 14 es verdad.",
      ],
      memoryVerse: "Daniel 7:14",
      prompts: [
        "¿Qué animales ve Daniel en su sueño?",
        "¿Qué recibe el pueblo de Dios según el versículo 27?",
      ],
    },
    quiz: quizFor(7),
  },

  8: {
    intro: {
      headline: "El carnero, el macho cabrío y el cuerno pequeño",
      body: [
        "Esta visión es más precisa que la anterior: el ángel nombra los imperios. Media y Persia, y Grecia.",
        "Luego viene un cuerno que se levanta contra el servicio del santuario. Daniel cae enfermo.",
      ],
      watchFor: [
        "Qué dos imperios se nombran expresamente",
        "Lo que ocurre con el sacrificio diario",
        "Cómo termina Daniel este capítulo",
      ],
    },
    word: { readingCue: "Desde el versículo 15, Gabriel explica la visión: lee esa explicación junto a la imagen." },
    depth: {
      body: [
        "El gran cuerno del macho cabrío, que se quiebra y es reemplazado por cuatro, se interpreta casi unánimemente como Alejandro Magno y los cuatro generales que se repartieron su imperio.",
        "El “cuerno pequeño” de aquí no es el mismo del capítulo 7: aquel salía del cuarto imperio, este del tercero. El libro muestra dos figuras que hacen lo mismo: levantarse contra Dios y su santuario.",
      ],
      terms: [
        { term: "El continuo sacrificio", meaning: "El sacrificio diario de la mañana y de la tarde en el templo; quitarlo significa detener el culto." },
        { term: "2300 días de tarde y mañana", meaning: "El tiempo hasta que el santuario sea “purificado”. Sobre el cálculo exacto hay distintas interpretaciones." },
      ],
    },
    reflection: {
      question: "¿Qué haces con una parte de la Biblia que no entiendes?",
      practices: [
        "Busca qué imperios se nombran aquí y dónde se sitúan en la historia.",
        "Escribe lo que la visión provoca en Daniel al final del capítulo, y cuándo has sentido algo así.",
        "Vuelve a leer el capítulo fijándote solo en lo que se dice sobre el tiempo.",
      ],
      prompts: [
        "¿Qué hace Daniel después de estar enfermo (versículo 27)?",
        "¿Puedes confiar en Dios sin entenderlo todo?",
      ],
    },
    quiz: quizFor(8),
  },

  9: {
    intro: {
      headline: "Leyó, y oró",
      body: [
        "Daniel lee a Jeremías y cuenta: setenta años. El cautiverio está por terminar. Su reacción ante esa buena promesa es notable: no se sienta a esperar, se pone a orar.",
        "La oración que sigue es una de las confesiones de pecado más profundas de la Biblia. Y fíjate en la palabra que se repite: nosotros.",
      ],
      watchFor: [
        "Cuántas veces Daniel dice “nosotros”, aunque él mismo había sido fiel",
        "En qué basa su súplica: no en méritos",
        "Cuándo llega Gabriel: a la hora del sacrificio de la tarde",
      ],
    },
    word: { readingCue: "Lee la oración despacio. Este capítulo es el corazón del libro." },
    depth: {
      body: [
        "Daniel no ora “ellos han pecado”, sino “hemos pecado”. Se cuenta dentro del pueblo cuya injusticia no compartió. Eso es interceder: ponerte en la brecha, no al lado.",
        "Las setenta semanas de los versículos 24-27 son el pasaje más discutido de todo el libro. Lo que las interpretaciones comparten: viene un Ungido, se le quitará la vida, y eso no es un accidente sino el medio para “expiar la iniquidad”.",
      ],
      terms: [
        { term: "Setenta semanas", meaning: "Literalmente “setenta sietes”. Las interpretaciones difieren sobre cómo calcularlo; el propósito del versículo 24 no se discute." },
        { term: "Por amor de ti mismo", meaning: "El único fundamento de Daniel para su petición. Apela al nombre de Dios, no al historial de su pueblo." },
      ],
    },
    reflection: {
      question: "¿Por qué grupo de personas quieres orar, como Daniel?",
      practices: [
        "Escribe una confesión en primera persona del plural sobre algo de tu iglesia o de tu familia.",
        "Esta semana, lee en voz alta la oración de Daniel como tu propia oración.",
        "Subraya cuántas veces Daniel dice nosotros, y escribe qué consigue con ello.",
      ],
      prompts: [
        "¿Qué hace Daniel cuando lee en Jeremías lo que Dios ha prometido?",
        "¿Por qué pide Daniel perdón a Dios, según el versículo 18?",
      ],
    },
    quiz: quizFor(9),
  },

  10: {
    intro: {
      headline: "Tres semanas de silencio",
      body: [
        "Daniel hace duelo y ayuna durante tres semanas. No pasa nada. Luego aparece alguien junto al río Hiddekel y le dice algo sorprendente: tu oración fue oída desde el primer día.",
        "Este capítulo corre por un momento la cortina y muestra lo que ocurría en ese silencio.",
      ],
      watchFor: [
        "Cuándo fue oída la oración, y cuándo llegó la respuesta",
        "Lo que le ocurre físicamente a Daniel al ver esta figura",
        "Cuántas veces es tocado y fortalecido",
      ],
    },
    word: { readingCue: "Este capítulo es la introducción a la larga visión de los capítulos 11 y 12." },
    depth: {
      body: [
        "El “príncipe del reino de Persia” que resiste veintiún días muestra que detrás de la política de las naciones se libra una lucha que Daniel no podía ver mientras oraba.",
        "Daniel es tocado tres veces: para ponerse en pie, para poder hablar y para recibir fuerzas. El mensajero primero le da lo que necesita para soportar el mensaje.",
      ],
      terms: [
        { term: "Hiddekel", meaning: "El Tigris, uno de los ríos de Génesis 2." },
        { term: "Miguel", meaning: "Se lo llama “uno de los principales príncipes” y, en el capítulo 12, el príncipe que está por el pueblo de Daniel." },
      ],
    },
    reflection: {
      question: "¿Qué haces mientras esperas una respuesta de Dios?",
      practices: [
        "Ora esta semana tres días seguidos por algo de lo que no ves respuesta.",
        "Escribe lo que según este capítulo ocurría mientras Daniel no notaba nada.",
        "Elige a alguien por quien orar esta semana sin decírselo.",
      ],
      prompts: [
        "¿Desde cuándo había sido oída la oración de Daniel, según el versículo 12?",
        "¿Qué hace el ángel cuando a Daniel no le quedan fuerzas?",
      ],
    },
    quiz: quizFor(10),
  },

  11: {
    intro: {
      headline: "Reyes que vienen y van",
      body: [
        "El capítulo profético más largo y detallado del libro. Rey tras rey, campaña tras campaña, boda tras traición.",
        "No te desanimes por la densidad. El mensaje no está en cada detalle, sino en el hecho de que el detalle esté ahí.",
      ],
      watchFor: [
        "Cuántas veces un rey hace “su voluntad”, y qué poco dura",
        "Lo que dice el versículo 32 sobre quienes conocen a su Dios",
        "Dónde el texto pasa de la historia al final",
      ],
    },
    word: { readingCue: "Lee este capítulo de una sentada; la repetición es parte del mensaje." },
    depth: {
      body: [
        "Los reyes del norte y del sur son los seléucidas y los ptolomeos, los reinos sucesores de Alejandro, con Israel atrapado en medio. La descripción es tan precisa que ya en la antigüedad hubo críticos que sostenían que tuvo que escribirse después.",
        "El versículo 32 es el que conviene retener: “el pueblo que conoce á su Dios, se esforzará, y hará.” En medio de la enumeración de potencias hay una frase sobre creyentes corrientes.",
      ],
      terms: [
        { term: "Rey del norte / del sur", meaning: "Los gobernantes seléucidas desde Siria y los ptolemaicos desde Egipto." },
        { term: "La tierra deseable", meaning: "Israel, que geográficamente quedaba justo entre los dos bloques de poder." },
      ],
    },
    reflection: {
      question: "¿Dónde necesitas fuerzas de Dios esta semana?",
      practices: [
        "Lee el capítulo con una línea de tiempo al lado y anota tres nombres que encuentres en ella.",
        "Escribe qué significa para ti que Dios conozca la historia con tanta precisión.",
        "Nombra una situación en la que no ves el panorama completo, y ponla junto a lo que aquí se dice sobre conocer a Dios.",
      ],
      prompts: [
        "¿Cuánto tiempo se mantienen en el poder los reyes de este capítulo?",
        "¿Qué dice el versículo 32 sobre las personas que conocen a Dios?",
      ],
    },
    quiz: quizFor(11),
  },

  12: {
    intro: {
      headline: "Los que duermen serán despertados",
      body: [
        "El final del libro. Miguel se levanta, viene un tiempo de angustia como nunca lo hubo, y luego sigue la palabra más clara sobre la resurrección de todo el Antiguo Testamento.",
        "Daniel pregunta cuál será el final. La respuesta que recibe no es la explicación que busca.",
      ],
      watchFor: [
        "Lo que ocurre con quienes “duermen en el polvo de la tierra”",
        "Lo que Daniel debe hacer con el libro",
        "La última frase que se le dirige personalmente",
      ],
    },
    word: { readingCue: "Lee el versículo 13 como la respuesta a todo lo que Daniel vivió en este libro." },
    depth: {
      body: [
        "El versículo 2 habla sin rodeos de resurrección para vida y para juicio. En el Antiguo Testamento esta esperanza rara vez aparece tan descubierta; aquí es la conclusión de todo el libro.",
        "Daniel no recibe su explicación. En su lugar recibe un encargo y una promesa: irás al fin, reposarás y te levantarás en tu suerte al fin de los días. El libro termina con una promesa personal, no con un esquema.",
      ],
      terms: [
        { term: "Sella el libro", meaning: "Conservar y guardar hasta el tiempo del fin: no esconder, sino poner a salvo." },
        { term: "Tu suerte al fin de los días", meaning: "Literalmente su herencia; el mismo término que se usa para la posesión de tierras en la tierra prometida." },
      ],
    },
    reflection: {
      question: "¿Qué te llevas del libro de Daniel?",
      practices: [
        "Escribe con tus propias palabras lo que se promete a quienes despierten.",
        "Nombra a alguien que haya sido para ti lo que describe el versículo 3, y házselo saber.",
        "Pon el final de Daniel junto al final de Apocalipsis y escribe en qué coinciden.",
      ],
      memoryVerse: "Daniel 12:3",
      prompts: [
        "¿Qué historia de Daniel se te queda más grabada?",
        "¿Qué promesa recibe Daniel en el último versículo?",
        "¿Qué costumbre de Daniel quieres adoptar?",
      ],
      noteTags: ["daniel", "estudio"],
    },
    quiz: quizFor(12),
  },
};
