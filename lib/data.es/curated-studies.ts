import { studyPhotoFor } from '../studyPhotos'

export type StudyType = 'Gedeelte' | 'Persoon' | 'Onderwerp' | 'Boek'

/** Which commentary the "type uitleg" setting resolves to. */
export type StudyDepth = 'kort' | 'diep'

/** Cadence the enrollment schedules reminders on. */
export type StudyRhythm =
  | 'dagelijks'
  | 'drie-per-week'
  | 'wekelijks'
  /** Specific weekdays, listed in StudyEnrollment.reminderDays. */
  | 'eigen'
  /** No rhythm and no reminders. */
  | 'vrij'

export interface Lesson {
  day: number
  title: string
  book: string
  chapter: number
  verseRange?: string
  /**
   * The lesson's open question.
   *
   * LEGACY and PERMANENT. `/api/v1/studies` returns `curatedStudies` verbatim
   * and the shipped Flutter binary renders this field, so it can never be
   * renamed or removed - only added to. The study flow uses it as the fallback
   * reflection question when no authored one exists.
   */
  focus: string
  /** Shown as "±12 min" on the detail page. Defaults to 12. */
  estimatedMinutes?: number
}

export interface CuratedStudy {
  id: string
  type: StudyType
  title: string
  description: string
  durationLabel: string
  startBook: string
  startChapter: number
  startVersion: string
  /**
   * Card banner: the study's cover photo from `lib/studyPhotos.ts`
   * (`/images/study-photos/p-<id>.webp`), or '' when it has none.
   *
   * LEGACY and PERMANENT field: `/api/v1/studies` returns it absolutised to
   * the shipped Flutter binary, which renders rasters via `Image.network` and
   * paints its own banner when the value is empty or the request fails.
   */
  image: string
  lessons: Lesson[]

  // --- Study detail / onboarding page. Optional in the type, but every
  // authored study carries `about` and `outcomes`: they are most of the text a
  // search engine sees on /studies/[id]. Generated book studies
  // (lib/bookStudies.ts) go without - their pages are noindex.
  /** "Waar gaat deze studie over?" - one paragraph per entry. */
  about?: string[]
  /** "Wat ga je leren?" - 3 to 5 bullets. */
  outcomes?: string[]
  /** Preselected on the onboarding form; the user can still change it. */
  suggestedRhythm?: StudyRhythm
  suggestedDepth?: StudyDepth
}

/** A study's cover photo path, or '' so the client paints its own banner. */
const photo = (id: string): string => studyPhotoFor(id)?.src ?? ''

export const curatedStudies: CuratedStudy[] = [
  {
    id: 'opstanding',
    type: 'Gedeelte',
    title: "La resurrección de Jesús",
    description: "Cómo la tumba vacía cambió el mundo para siempre: de la desesperación a la esperanza.",
    durationLabel: "3 lecciones",
    startBook: 'Johannes',
    startChapter: 20,
    startVersion: 'statenvertaling',
    image: photo('opstanding'),
    about: [
      "El primer día de la semana, María Magdalena va a la tumba cuando todavía está oscuro, y la encuentra vacía. Juan cuenta lo que sucede después sin suavizar nada: confusión, lágrimas, una puerta cerrada y un discípulo que se niega a creer lo que no ha visto con sus propios ojos.",
      "Este estudio sigue tres momentos: la mañana junto a la tumba, las tardes en que Jesús se presenta en medio de sus discípulos y la predicación de Pedro el día de Pentecostés, en la que la resurrección se convierte en el fundamento de lo que cree la iglesia. Así ves cómo un acontecimiento en un huerto cerca de Jerusalén llegó a ser el corazón de la fe cristiana.",
    ],
    outcomes: [
      "Conoces los relatos de la tumba vacía y de las apariciones en Juan 20",
      "Entiendes por qué la confesión de Tomás, “¡Señor mío, y Dios mío!”, es un punto culminante del evangelio",
      "Ves cómo Pedro relaciona la resurrección con el Salmo 16 y la promesa a David",
      "Puedes explicar qué significa la resurrección para la duda, la esperanza y el testimonio",
    ],
    lessons: [
      { day: 1, title: "La tumba vacía", book: 'Johannes', chapter: 20, verseRange: '1-18', focus: "¿Qué encontraron las mujeres cuando llegaron a la tumba?" },
      { day: 2, title: "“Señor mío y Dios mío”", book: 'Johannes', chapter: 20, verseRange: '19-31', focus: "¿En qué te reconoces en Tomás?" },
      { day: 3, title: "Lo que significa para la iglesia", book: 'Handelingen', chapter: 2, verseRange: '22-36', focus: "¿Qué palabras de David usa Pedro en su discurso?" },
    ],
  },
  {
    id: 'abraham',
    type: 'Persoon',
    title: "La fe de Abraham",
    description: "De Ur a la tierra prometida: confiar en la palabra de Dios en medio de lo imposible.",
    durationLabel: "8 lecciones",
    startBook: 'Genesis',
    startChapter: 12,
    startVersion: 'statenvertaling',
    image: photo('abraham'),
    about: [
      "Dios llama a Abram a salir de su tierra y de su familia, hacia una tierra que le mostrará. Abram va, sin saber adónde. Lo que sigue es una vida esperando una promesa que cada año parece más imposible: un hijo, un pueblo, una tierra, para un hombre sin hijos y una mujer que ya pasó la edad de tenerlos.",
      "Sigues a Abraham por Génesis 12 a 22: el pacto en la noche, el nuevo nombre, la visita en Mamre, el nacimiento de Isaac y la prueba más dura, en el monte Moriah. Después ves cómo Hebreos y Santiago miran su fe, y cómo en él van juntas la fe y las obras.",
    ],
    outcomes: [
      "Conoces los momentos más importantes de la vida de Abraham, desde su llamado hasta Moriah",
      "Entiendes qué es un pacto y cómo Dios lo hizo con Abraham",
      "Ves cómo el sacrificio de Isaac apunta hacia Cristo",
      "Puedes explicar cómo Hebreos 11 y Santiago 2 describen la fe de Abraham",
    ],
    lessons: [
      { day: 1, title: "El llamado desde Ur", book: 'Genesis', chapter: 12, verseRange: '1-9', focus: "¿Qué tuvo que dejar atrás Abram cuando Dios lo llamó?" },
      { day: 2, title: "El pacto en la noche", book: 'Genesis', chapter: 15, verseRange: '1-21', focus: "¿Qué promete Dios a Abram en este capítulo?" },
      { day: 3, title: "Abram pasa a ser Abraham", book: 'Genesis', chapter: 17, verseRange: '1-22', focus: "¿Qué nombre nuevo le da Dios a Abram?" },
      { day: 4, title: "La promesa de un hijo", book: 'Genesis', chapter: 18, verseRange: '1-15', focus: "¿Cómo reacciona Sara cuando oye que tendrá un hijo?" },
      { day: 5, title: "El nacimiento de Isaac", book: 'Genesis', chapter: 21, verseRange: '1-21', focus: "¿Cuándo has visto que Dios hace lo que promete?" },
      { day: 6, title: "La prueba en Moriah", book: 'Genesis', chapter: 22, verseRange: '1-19', focus: "¿Qué hace Abraham cuando Dios le pide algo muy difícil?" },
      { day: 7, title: "La fe de Abraham en el Nuevo Testamento", book: 'Hebreeën', chapter: 11, verseRange: '8-19', focus: "Según este pasaje, ¿qué hizo Abraham porque creyó a Dios?" },
      { day: 8, title: "Fe y obras", book: 'Jakobus', chapter: 2, verseRange: '20-26', focus: "¿Dónde se ve en tu vida que crees?" },
    ],
  },
  {
    id: 'mozes',
    type: 'Persoon',
    title: "La vida de Moisés",
    description: "De la esclavitud a la liberación: el plan de Dios por medio de una persona quebrantada pero obediente.",
    durationLabel: "10 lecciones",
    startBook: 'Exodus',
    startChapter: 2,
    startVersion: 'statenvertaling',
    image: photo('mozes'),
    about: [
      "Moisés empieza su vida en una arquilla de juncos en el Nilo y la termina en el monte Nebo, contemplando una tierra en la que no entrará. Entre un momento y otro hay una vida llena de contrastes: un príncipe de Egipto que tiene que huir, un pastor que se encuentra con Dios en una zarza que arde, un líder que guía durante cuarenta años por el desierto a un pueblo que murmura.",
      "En diez lecciones lo sigues desde su nacimiento hasta su muerte: el paso por el mar Rojo, el maná, los Diez Mandamientos, los espías, el agua de la roca y el gran mandamiento de Deuteronomio 6. La última lección muestra cómo Hebreos 11 mira sus decisiones.",
    ],
    outcomes: [
      "Conoces las grandes líneas de la vida de Moisés, desde Egipto hasta el monte Nebo",
      "Entiendes qué dice sobre Dios el nombre que él revela en Éxodo 3",
      "Ves cómo se relacionan los Diez Mandamientos y el gran mandamiento",
      "Puedes explicar por qué Moisés no pudo entrar en la tierra prometida",
    ],
    lessons: [
      { day: 1, title: "Nacimiento y huida", book: 'Exodus', chapter: 2, verseRange: '1-25', focus: "¿Cómo se salva el bebé Moisés?" },
      { day: 2, title: "La zarza que arde", book: 'Exodus', chapter: 3, verseRange: '1-22', focus: "¿Qué nombre se da Dios a sí mismo ante Moisés?" },
      { day: 3, title: "Por el mar Rojo", book: 'Exodus', chapter: 14, verseRange: '1-31', focus: "¿Qué hace Dios por su pueblo en el mar Rojo?" },
      { day: 4, title: "Maná en el desierto", book: 'Exodus', chapter: 16, verseRange: '1-35', focus: "¿Cómo cuida Dios a su pueblo en el desierto?" },
      { day: 5, title: "Los Diez Mandamientos", book: 'Exodus', chapter: 20, verseRange: '1-17', focus: "¿Qué mandamiento te cuesta más cumplir?" },
      { day: 6, title: "Los espías", book: 'Numeri', chapter: 13, verseRange: '25-33', focus: "¿Qué ven Caleb y Josué de otra manera que los demás espías?" },
      { day: 7, title: "Agua de la roca", book: 'Numeri', chapter: 20, verseRange: '1-13', focus: "¿Qué hace Moisés distinto de lo que Dios le había dicho?" },
      { day: 8, title: "El gran mandamiento", book: 'Deuteronomium', chapter: 6, verseRange: '1-25', focus: "¿Qué significa para ti amar a Dios con todo tu corazón?" },
      { day: 9, title: "La muerte de Moisés", book: 'Deuteronomium', chapter: 34, verseRange: '1-12', focus: "¿Qué le muestra Dios a Moisés antes de morir?" },
      { day: 10, title: "La fe de Moisés en el Nuevo Testamento", book: 'Hebreeën', chapter: 11, verseRange: '23-29', focus: "¿Qué decisión de Moisés te parece la más valiente?" },
    ],
  },
  {
    id: 'geloof-in-storm',
    type: 'Gedeelte',
    title: "Fe en la tormenta",
    description: "Pedro sobre el agua: ¿qué enseña esto sobre confiar en Jesús cuando todo se tambalea?",
    durationLabel: "4 lecciones",
    startBook: 'Mattheüs',
    startChapter: 14,
    startVersion: 'statenvertaling',
    image: photo('geloof-in-storm'),
    about: [
      "En plena noche, con el viento en contra, Pedro ve a Jesús venir sobre el agua hacia la barca. Sale, da unos pasos y empieza a hundirse en cuanto mira el viento en lugar de mirar a Jesús. Es una de las historias más sinceras sobre la fe en la Biblia: valiente y vacilante a la vez.",
      "Este estudio pone esa historia junto a otros tres pasajes: la tormenta que Jesús calma con una palabra, el Salmo 46 sobre Dios como refugio cuando la tierra tiembla, y la carta en la que Pablo escribe desde la prisión sobre la paz que sobrepuja todo entendimiento. Cuatro lecciones sobre confiar cuando todo a tu alrededor se tambalea.",
    ],
    outcomes: [
      "Conoces las historias de Pedro sobre el agua y de la tormenta calmada",
      "Entiendes lo que estas historias muestran sobre quién es Jesús",
      "Aprendes a leer el Salmo 46 como una oración para tiempos inciertos",
      "Puedes aplicar a tus propias preocupaciones lo que Pablo escribe en Filipenses 4",
    ],
    lessons: [
      { day: 1, title: "Pedro sobre el agua", book: 'Mattheüs', chapter: 14, verseRange: '22-36', focus: "¿Cuándo empieza a hundirse Pedro?" },
      { day: 2, title: "Jesús calma la tormenta", book: 'Markus', chapter: 4, verseRange: '35-41', focus: "¿Qué tormenta de tu vida quisieras entregar a Jesús?" },
      { day: 3, title: "Dios, nuestro refugio", book: 'Psalmen', chapter: 46, verseRange: '1-11', focus: "¿Qué imagen de Dios en este salmo te habla más?" },
      { day: 4, title: "Paz en toda circunstancia", book: 'Filippenzen', chapter: 4, verseRange: '4-13', focus: "¿Qué preocupación quieres contarle hoy a Dios?" },
    ],
  },
  {
    id: 'noach',
    type: 'Persoon',
    title: "Noé - fe y obediencia",
    description: "Un hombre que creyó y obedeció a Dios cuando nadie más lo hacía.",
    durationLabel: "5 lecciones",
    startBook: 'Genesis',
    startChapter: 6,
    startVersion: 'statenvertaling',
    image: photo('noach'),
    about: [
      "La tierra está llena de violencia, dice Génesis, y Dios se arrepiente de haber hecho al ser humano. Pero Noé halla gracia en sus ojos. Recibe un encargo que todos a su alrededor debieron ver como incomprensible: construir un arca para un diluvio que nadie había visto todavía.",
      "Recorres Génesis 6 a 9 en cuatro lecciones: el encargo, el diluvio, el regreso a tierra seca y el pacto con el arco iris como señal. La quinta lección sigue a Pedro, que relaciona el arca con el bautismo y con la salvación por medio de Cristo.",
    ],
    outcomes: [
      "Conoces la historia de Noé y el diluvio en Génesis 6 a 9",
      "Entiendes qué significa la gracia en una historia sobre juicio",
      "Sabes en qué consiste el pacto con Noé y por qué el arco iris es la señal",
      "Puedes explicar cómo Pedro relaciona el arca con el bautismo",
    ],
    lessons: [
      { day: 1, title: "El encargo de Dios a Noé", book: 'Genesis', chapter: 6, verseRange: '1-22', focus: "¿Qué tenía que construir Noé por orden de Dios?" },
      { day: 2, title: "Llega el diluvio", book: 'Genesis', chapter: 7, verseRange: '1-24', focus: "¿Quiénes entraron con Noé en el arca?" },
      { day: 3, title: "Regreso a tierra seca", book: 'Genesis', chapter: 8, verseRange: '1-22', focus: "¿Qué hace Noé cuando sale del arca?" },
      { day: 4, title: "El pacto de Dios con Noé", book: 'Genesis', chapter: 9, verseRange: '1-17', focus: "¿Cuál es la señal de la promesa que Dios hace a Noé?" },
      { day: 5, title: "Noé como ejemplo", book: '1 Petrus', chapter: 3, verseRange: '18-22', focus: "¿Dónde ves en tu propia vida que Dios salva?" },
    ],
  },
  {
    id: 'intocht',
    type: 'Gedeelte',
    title: "La última semana de Jesús",
    description: "Desde la entrada triunfal en Jerusalén hasta la resurrección: la semana que lo cambió todo.",
    durationLabel: "6 lecciones",
    startBook: 'Mattheüs',
    startChapter: 21,
    startVersion: 'statenvertaling',
    image: photo('intocht'),
    about: [
      "El domingo, una multitud grita “Hosanna” cuando Jesús entra en Jerusalén montado en un asno. Cinco días después, una multitud exige que lo crucifiquen. Mateo cuenta esa semana con más detalle que cualquier otra parte de la vida de Jesús: casi un tercio de su evangelio trata de estos pocos días.",
      "En seis lecciones recorres esa semana: la entrada, la purificación del templo, la última cena, la noche en Getsemaní, la crucifixión y la mañana de la resurrección, que termina con el encargo de hacer discípulos a todas las naciones.",
    ],
    outcomes: [
      "Conoces los acontecimientos de la última semana de Jesús en el orden de Mateo",
      "Ves qué profecías se cumplen en esta semana",
      "Entiendes lo que Jesús dijo en la cena sobre el pan y la copa",
      "Puedes explicar lo que pide la gran comisión al final de Mateo",
    ],
    lessons: [
      { day: 1, title: "La entrada triunfal", book: 'Mattheüs', chapter: 21, verseRange: '1-11', focus: "¿Qué grita la gente cuando Jesús entra en Jerusalén?" },
      { day: 2, title: "La purificación del templo", book: 'Mattheüs', chapter: 21, verseRange: '12-22', focus: "¿Por qué se indigna Jesús en el templo?" },
      { day: 3, title: "La Última Cena", book: 'Mattheüs', chapter: 26, verseRange: '17-30', focus: "¿Qué dice Jesús sobre el pan y la copa?" },
      { day: 4, title: "Getsemaní y la traición", book: 'Mattheüs', chapter: 26, verseRange: '36-56', focus: "¿Qué ora Jesús justo antes de ser arrestado?" },
      { day: 5, title: "La crucifixión", book: 'Mattheüs', chapter: 27, verseRange: '27-56', focus: "¿Qué sucede en el momento en que Jesús muere?" },
      { day: 6, title: "La resurrección y el envío", book: 'Mattheüs', chapter: 28, verseRange: '1-20', focus: "¿Qué encargo da Jesús a sus discípulos?" },
    ],
  },
  {
    id: 'david',
    type: 'Persoon',
    title: "David - conforme al corazón de Dios",
    description: "De pastor a rey: un hombre que cayó muy hondo, pero siempre volvió a Dios.",
    durationLabel: "7 lecciones",
    startBook: '1 Samuël',
    startChapter: 16,
    startVersion: 'statenvertaling',
    image: photo('david'),
    about: [
      "Samuel llega a Belén para ungir a un nuevo rey y se fija en el hijo mayor y más fuerte de Isaí. Pero Dios mira el corazón, y la elección recae en el menor, que está con las ovejas. Así empieza la vida de David: pastor, poeta, guerrero, rey, y un hombre que cayó muy hondo.",
      "Recorres su historia intercalada con sus salmos: la unción, Goliat, el Salmo 23, la promesa de Dios de una casa real duradera, la confesión del Salmo 51 y sus últimas palabras. La última lección sigue a Pablo, que en Antioquía muestra cómo la promesa hecha a David se cumple en Jesús.",
    ],
    outcomes: [
      "Conoces los momentos más importantes de la vida de David",
      "Entiendes la promesa de 2 Samuel 7 y por qué apunta a Jesús",
      "Aprendes del Salmo 51 cómo confesar tu pecado con sinceridad",
      "Puedes explicar por qué se llama a David un hombre conforme al corazón de Dios",
    ],
    lessons: [
      { day: 1, title: "La unción de David", book: '1 Samuël', chapter: 16, verseRange: '1-13', focus: "¿En qué se fija Dios cuando elige a alguien?" },
      { day: 2, title: "David y Goliat", book: '1 Samuël', chapter: 17, verseRange: '32-58', focus: "¿Por qué se atreve David a pelear contra Goliat?" },
      { day: 3, title: "El SEÑOR es mi pastor", book: 'Psalmen', chapter: 23, verseRange: '1-6', focus: "¿Qué versículo de este salmo quieres recordar esta semana?" },
      { day: 4, title: "El pacto de Dios con David", book: '2 Samuël', chapter: 7, verseRange: '1-17', focus: "¿Qué promete Dios a David?" },
      { day: 5, title: "Confesión después del pecado", book: 'Psalmen', chapter: 51, verseRange: '1-19', focus: "¿Qué le pide David a Dios en este salmo?" },
      { day: 6, title: "Las últimas palabras de David", book: '2 Samuël', chapter: 23, verseRange: '1-7', focus: "¿Cómo habla David de Dios al final de su vida?" },
      { day: 7, title: "David y Jesús", book: 'Handelingen', chapter: 13, verseRange: '22-39', focus: "Según Pablo, ¿quién es el descendiente prometido de David?" },
    ],
  },
  {
    id: 'bergrede',
    type: 'Onderwerp',
    title: "El Sermón del monte",
    description: "Jesús explica en tres capítulos cómo se ve el reino de Dios en la vida diaria.",
    durationLabel: "6 lecciones",
    startBook: 'Mattheüs',
    startChapter: 5,
    startVersion: 'statenvertaling',
    image: photo('bergrede'),
    about: [
      "Jesús sube al monte, se sienta y empieza a enseñar a sus discípulos. Lo que sigue, en Mateo 5 a 7, es su discurso más conocido: las bienaventuranzas, la sal y la luz, el Padre nuestro, las aves del cielo y la casa sobre la roca.",
      "En seis lecciones recorres el Sermón del monte completo: a quiénes llama Jesús bienaventurados, cómo cumple la ley, la oración y el ayuno en secreto, la preocupación por el mañana, juzgar a los demás y la diferencia entre construir sobre arena y sobre roca. No es una lista de reglas para marcar, sino una descripción de cómo es la vida en el reino de Dios.",
    ],
    outcomes: [
      "Conoces la estructura y los temas principales de Mateo 5 a 7",
      "Entiendes lo que quiere decir Jesús cuando afirma que vino a cumplir la ley",
      "Aprendes a leer el Padre nuestro como modelo para tu propia oración",
      "Puedes aplicar lo que Jesús dice sobre las preocupaciones, el juzgar y el fundamento de tu vida",
    ],
    lessons: [
      { day: 1, title: "Las bienaventuranzas", book: 'Mattheüs', chapter: 5, verseRange: '1-12', focus: "¿Qué bienaventuranza te toca más?" },
      { day: 2, title: "Sal, luz y la ley", book: 'Mattheüs', chapter: 5, verseRange: '13-48', focus: "¿Cómo puedes ser sal y luz esta semana?" },
      { day: 3, title: "Oración, ayuno y limosna", book: 'Mattheüs', chapter: 6, verseRange: '1-18', focus: "¿Qué dice Jesús en este pasaje sobre la oración?" },
      { day: 4, title: "Sin preocuparse por el mañana", book: 'Mattheüs', chapter: 6, verseRange: '19-34', focus: "¿Qué es lo que más te preocupa ahora?" },
      { day: 5, title: "No juzgar, sino orar", book: 'Mattheüs', chapter: 7, verseRange: '1-20', focus: "¿Qué dice Jesús sobre la paja y la viga?" },
      { day: 6, title: "Edificado sobre la roca", book: 'Mattheüs', chapter: 7, verseRange: '21-29', focus: "¿Qué hace el hombre prudente que no hace el insensato?" },
    ],
  },
  {
    id: 'paulus',
    type: 'Persoon',
    title: "Pablo - apóstol de las naciones",
    description: "De perseguidor fanático a apóstol incansable: cómo la gracia de Dios puede cambiar una vida por completo.",
    durationLabel: "6 lecciones",
    startBook: 'Handelingen',
    startChapter: 9,
    startVersion: 'statenvertaling',
    image: photo('paulus'),
    about: [
      "Saulo de Tarso viaja a Damasco con cartas para arrestar a los seguidores de Jesús. En el camino lo rodea una luz del cielo y oye una voz: “Saulo, Saulo, ¿por qué me persigues?” El perseguidor se convierte en el apóstol que lleva el evangelio mucho más allá de Israel.",
      "Lo sigues en seis lecciones: su conversión, su discurso en el Areópago de Atenas, dos capítulos de la carta que escribió a los filipenses desde la prisión, el final de Romanos 8 y su última carta a Timoteo, escrita con el final a la vista.",
    ],
    outcomes: [
      "Conoces la historia de la conversión de Pablo",
      "Ves cómo Pablo explicó el evangelio a griegos que no conocían las Escrituras",
      "Entiendes cómo Pablo pudo escribir sobre el gozo estando preso",
      "Puedes explicar lo que dice Romanos 8 sobre el amor de Dios, del que nada puede separarnos",
    ],
    lessons: [
      { day: 1, title: "La conversión en el camino a Damasco", book: 'Handelingen', chapter: 9, verseRange: '1-22', focus: "¿Qué le sucede a Pablo camino de Damasco?" },
      { day: 2, title: "Predicación en el Areópago", book: 'Handelingen', chapter: 17, verseRange: '16-34', focus: "¿De qué altar empieza a hablar Pablo en Atenas?" },
      { day: 3, title: "Para mí el vivir es Cristo", book: 'Filippenzen', chapter: 1, verseRange: '1-30', focus: "¿Por qué está gozoso Pablo, aunque está preso?" },
      { day: 4, title: "Todo tenido por pérdida", book: 'Filippenzen', chapter: 3, verseRange: '1-21', focus: "¿Qué es para Pablo más importante que todo lo que tenía?" },
      { day: 5, title: "Más que vencedores", book: 'Romeinen', chapter: 8, verseRange: '28-39', focus: "Según Pablo, ¿qué no puede separarnos del amor de Dios?" },
      { day: 6, title: "Las palabras de despedida de Pablo", book: '2 Timotheüs', chapter: 4, verseRange: '1-22', focus: "¿Qué dice Pablo sobre su propia vida al mirar atrás?" },
    ],
  },
  {
    id: 'psalmen',
    type: 'Onderwerp',
    title: "Salmos - orar con palabras de Dios",
    description: "Cinco salmos que te llevan del lamento a la alabanza: el libro de oración completo de la Biblia.",
    durationLabel: "5 lecciones",
    startBook: 'Psalmen',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('psalmen'),
    about: [
      "Los Salmos son ciento cincuenta oraciones y cantos, escritos por David y otros a lo largo de siglos. Dan gracias y se quejan, se alegran y preguntan por qué, y muestran que puedes acudir a Dios con todo, también con tus dudas y tu tristeza.",
      "Este estudio lee cinco salmos que juntos muestran todo el libro: el Salmo 1 como puerta, el Salmo 22 como lamento que termina en alabanza, el Salmo 119 sobre la palabra de Dios, el Salmo 139 sobre un Dios que te conoce por completo y el Salmo 150 como acorde final. Jesús oró en la cruz con las palabras del Salmo 22.",
    ],
    outcomes: [
      "Reconoces distintos tipos de salmos, del lamento a la alabanza",
      "Entiendes por qué el Salmo 22 reaparece en el sufrimiento de Jesús",
      "Aprendes a usar los Salmos como palabras para tu propia oración",
      "Ves cómo empieza y cómo termina el libro de los Salmos",
    ],
    lessons: [
      { day: 1, title: "El camino del justo", book: 'Psalmen', chapter: 1, verseRange: '1-6', focus: "¿Con qué compara el salmista a quien lee con gusto la palabra de Dios?" },
      { day: 2, title: "Dios mío, ¿por qué?", book: 'Psalmen', chapter: 22, verseRange: '1-31', focus: "¿Qué cambia entre el principio y el final de este salmo?" },
      { day: 3, title: "La palabra como lámpara", book: 'Psalmen', chapter: 119, verseRange: '1-40', focus: "¿Qué versículo sobre la palabra de Dios te habla más?" },
      { day: 4, title: "Dios me conoce por completo", book: 'Psalmen', chapter: 139, verseRange: '1-24', focus: "¿Cómo te sientes al pensar que Dios sabe todo de ti?" },
      { day: 5, title: "Alaba al SEÑOR", book: 'Psalmen', chapter: 150, verseRange: '1-6', focus: "¿Por qué quieres alabar hoy a Dios?" },
    ],
  },
  {
    id: 'daniel',
    type: 'Boek',
    title: "Daniel - el libro completo",
    description: "Doce capítulos, doce lecciones: ser fiel en el cautiverio y vislumbrar lo que viene.",
    durationLabel: "12 lecciones",
    startBook: 'Daniël',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('daniel'),
    suggestedRhythm: 'drie-per-week',
    suggestedDepth: 'diep',
    about: [
      "Siendo joven, Daniel es llevado a Babilonia, la gran ciudad de su tiempo. Allí tiene que vivir en la corte del rey que destruyó su propio país, y justo allí se ve hasta dónde llega la fidelidad a Dios.",
      "Los primeros seis capítulos cuentan lo que pasó: una dieta, un sueño, una estatua, un horno, una escritura en la pared, un foso de leones. Los últimos seis muestran lo que Daniel vio: visiones de reinos que vienen y van, y de un reino que permanece.",
      "Recorres el libro capítulo por capítulo, en orden. Cada lección termina con las preguntas del quiz de Daniel sobre ese mismo capítulo.",
    ],
    outcomes: [
      "Conoces el hilo de la historia de Daniel, desde el cautiverio hasta la visión del fin",
      "Entiendes por qué la primera mitad cuenta y la segunda muestra",
      "Reconoces los cuatro reinos y lo que el libro dice sobre ellos",
      "Sabes cómo Daniel oraba, ayunaba y confesaba, y por qué eso es el corazón del libro",
      "Puedes relacionar las imágenes de Daniel con el Nuevo Testamento",
    ],
    lessons: [
      { day: 1,  title: "En la corte de Babilonia",        book: 'Daniël', chapter: 1,  verseRange: '1-21', focus: "¿Qué se niega a comer Daniel en la corte del rey?", estimatedMinutes: 14 },
      { day: 2,  title: "El sueño de la estatua",        book: 'Daniël', chapter: 2,  verseRange: '1-49', focus: "¿Qué ocurre con la estatua en el sueño del rey?", estimatedMinutes: 18 },
      { day: 3,  title: "El horno de fuego",                book: 'Daniël', chapter: 3,  verseRange: '1-30', focus: "¿Qué le dicen los tres amigos al rey antes de entrar en el horno?", estimatedMinutes: 15 },
      { day: 4,  title: "La humillación de Nabucodonosor", book: 'Daniël', chapter: 4, verseRange: '1-37', focus: "¿Qué tuvo que aprender el rey Nabucodonosor?", estimatedMinutes: 15 },
      { day: 5,  title: "La escritura en la pared",       book: 'Daniël', chapter: 5,  verseRange: '1-31', focus: "¿Qué palabras aparecen en la pared?", estimatedMinutes: 14 },
      { day: 6,  title: "En el foso de los leones",             book: 'Daniël', chapter: 6,  verseRange: '1-28', focus: "¿Qué hace Daniel cuando se prohíbe orar?", estimatedMinutes: 14 },
      { day: 7,  title: "Las cuatro bestias",                book: 'Daniël', chapter: 7,  verseRange: '1-28', focus: "¿Quién recibe en esta visión un reino que permanece para siempre?", estimatedMinutes: 18 },
      { day: 8,  title: "El carnero y el macho cabrío",              book: 'Daniël', chapter: 8,  verseRange: '1-27', focus: "¿Qué animales ve Daniel en esta visión?", estimatedMinutes: 16 },
      { day: 9,  title: "La oración de Daniel",          book: 'Daniël', chapter: 9,  verseRange: '1-27', focus: "¿Por qué dice Daniel una y otra vez “nosotros” cuando ora?", estimatedMinutes: 18 },
      { day: 10, title: "El hombre junto al río",          book: 'Daniël', chapter: 10, verseRange: '1-21', focus: "¿Por qué la respuesta a la oración de Daniel llegó recién después de tres semanas?", estimatedMinutes: 14 },
      { day: 11, title: "Reyes del norte y del sur",    book: 'Daniël', chapter: 11, verseRange: '1-45', focus: "¿Qué dice el versículo 32 sobre las personas que conocen a Dios?", estimatedMinutes: 20 },
      { day: 12, title: "El final y la resurrección",    book: 'Daniël', chapter: 12, verseRange: '1-13', focus: "¿Qué se promete a quienes despierten?", estimatedMinutes: 14 },
    ],
  },
]
