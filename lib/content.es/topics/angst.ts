import type { Topic } from "./types";

/** /bijbel-over/angst - "qué dice la biblia sobre el miedo", "versículos sobre el temor". */
export const TOPIC_ANGST: Topic = {
  slug: "angst",
  subject: "el miedo",
  label: "Miedo",
  group: "moeilijke-tijden",
  description:
    "¿Qué dice la Biblia sobre el miedo y la ansiedad? Por qué “no temas” no es un reproche, los pasajes clave en su contexto y cómo afrontar el miedo.",
  summary: "Por qué “no temas” no es un reproche, y qué dice Dios a quienes tienen miedo.",
  answer:
    "La Biblia se toma en serio el miedo y no condena a quien lo siente. Cuando Dios dice una y otra vez “no temas”, no es una reprimenda. Es una promesa con un motivo: “que yo soy contigo”. Los creyentes de la Biblia también tienen miedo, incluso Jesús en Getsemaní, y ese mismo miedo es algo que puedes llevar a Dios.",
  keywords: [
    "qué dice la biblia sobre el miedo",
    "versículos sobre el miedo",
    "versículos para la ansiedad",
    "no temas biblia",
    "cómo vencer el miedo como cristiano",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "vrees-niet",
      heading: "“No temas”: el miedo en el Antiguo Testamento",
      body: [
        "El Antiguo Testamento está lleno de personas con miedo. Abraham teme por el futuro, Moisés por su tarea, Elías a la reina Jezabel, los salmistas a los enemigos y a la enfermedad. Fíjate en cómo responde Dios: no los regaña, sino que se hace presente. Las palabras “no temas” aparecen decenas de veces, y casi siempre vienen con un motivo. No “no pasa nada”, sino “yo soy contigo”.",
      ],
      passages: [
        {
          book: "genesis",
          chapter: 15,
          verses: "1",
          quote: "No temas, Abram; yo soy tu escudo, y tu galardón sobremanera grande.",
          text: "Abram es anciano, no tiene hijos y vive como extranjero en una tierra que no es suya. Dios no le quita importancia a esas preocupaciones. Se pone a sí mismo frente a ellas: él es la protección y el futuro que Abram teme perder.",
        },
        {
          book: "1-koningen",
          chapter: 19,
          verses: "1-8",
          text: "Justo después de la victoria en el monte Carmelo, Elías huye al desierto, aterrado, y desea morir. Dios primero le da sueño, pan y agua, dos veces, y solo después conversa con él. El miedo también vive en el cuerpo.",
        },
        {
          book: "psalmen",
          chapter: 23,
          verses: "4",
          quote: "Aunque ande en valle de sombra de muerte, no temeré mal alguno; porque tú estarás conmigo",
          text: "David no promete que el valle oscuro nunca llegará. Dice que no lo cruzará solo. Observa el cambio: en los primeros versículos habla de Dios (“él”), aquí habla con Dios (“tú”).",
        },
        {
          book: "jesaja",
          chapter: 41,
          verses: "10",
          quote: "No temas, que yo soy contigo; no desmayes, que yo soy tu Dios",
          text: "Dicho a Israel en el exilio, un pueblo con todos los motivos para tener miedo. Dios continúa prometiendo que lo fortalecerá, lo ayudará y lo sostendrá.",
        },
      ],
    },
    {
      id: "jezus-en-angst",
      heading: "Jesús y el miedo en el Nuevo Testamento",
      body: [
        "En los Evangelios, Jesús dice muchas veces “no temáis”: a los discípulos en una tormenta, a las mujeres junto a la tumba vacía. Pero el Nuevo Testamento también muestra que el propio Jesús pasó por la angustia más profunda. Por eso no es solo un ejemplo. Él sabe lo que estás viviendo (Hebreos 4:15).",
      ],
      passages: [
        {
          book: "markus",
          chapter: 4,
          verses: "35-41",
          quote: "¿Por qué estáis así amedrentados? ¿Cómo no tenéis fe?",
          text: "Pescadores con experiencia creen que van a ahogarse. Jesús calma la tormenta y luego hace esta pregunta. No señala el sentimiento en sí, sino lo que habían olvidado: quién iba con ellos en la barca.",
        },
        {
          book: "markus",
          chapter: 14,
          verses: "32-36",
          quote: "Está muy triste mi alma, hasta la muerte: esperad aquí y velad.",
          text: "En Getsemaní, Jesús está profundamente angustiado y pide a sus amigos que se queden cerca. Ora con sinceridad pidiendo una salida y a la vez se entrega a la voluntad de su Padre. Aquí el miedo y la confianza están uno al lado del otro.",
        },
        {
          book: "1-johannes",
          chapter: 4,
          verses: "18",
          quote: "En amor no hay temor; mas el perfecto amor echa fuera el temor",
          text: "Juan habla del temor al juicio de Dios. Si sabes que Dios te ama, no tienes que huir de él; no eres un esclavo, sino un hijo que puede clamar “Abba, Padre” (Romanos 8:15). Este versículo no es un reproche para quien vive con un trastorno de ansiedad. Es consuelo para quien teme que Dios lo rechace.",
        },
      ],
    },
    {
      id: "vreze-des-heeren",
      heading: "El “temor del SEÑOR” es otra cosa",
      body: [
        "La Biblia dice “no temas”, pero también “teme a Dios”. Son dos cosas distintas. El “temor del SEÑOR” significa reverencia: tomar a Dios en serio como Dios. Proverbios dice que es “el principio de la sabiduría” (Proverbios 1:7): el comienzo de la sabiduría, no el pánico.",
        "Y es justamente esa reverencia la que nos libera de otros miedos. En un mismo discurso Jesús dice que hay que temer a Dios, que tu Padre se fija hasta en los pajarillos y que tiene contados los cabellos de tu cabeza: “Así que, no temáis” (Mateo 10:28-31).",
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Tener miedo significa que te falta fe",
      text: "David, Elías y Pablo (“de fuera, cuestiones; de dentro, temores”, 2 Corintios 7:5) tuvieron miedo, y Jesús también. La fe no significa no sentir nunca miedo. Significa llevar tu miedo a Dios.",
    },
    {
      title: "2 Timoteo 1:7 significa que un cristiano nunca debería sentir ansiedad",
      text: "Pablo escribe que Dios no nos ha dado “el espíritu de temor”. Está animando a Timoteo a no echarse atrás en su llamado ni avergonzarse del evangelio. Se refiere a la timidez al servir a Dios, no a los ataques de pánico ni a un trastorno de ansiedad.",
    },
    {
      title: "Pedir ayuda demuestra falta de fe",
      text: "Dios le dio a Elías primero comida y descanso. Acudir a un médico, a un terapeuta o a un pastor no va en contra de confiar en Dios; muchas veces él se vale de personas para ayudar.",
    },
  ],
  practiceHeading: "¿Cómo afrontar el miedo como cristiano?",
  practice: [
    {
      title: "Ponle nombre a lo que te asusta",
      text: "Escribe qué es exactamente lo que temes. Lo que puedes nombrar, también puedes llevarlo a Dios.",
    },
    {
      title: "Ora con palabras de la Biblia",
      text: "Los Salmos 23, 27, 46 y 91 fueron escritos para momentos de miedo. Lee uno despacio y en voz alta, y haz tuyo el “yo” del salmista.",
    },
    {
      title: "Cuida también tu cuerpo",
      text: "Dormir, comer, moverte y descansar no son lujos. La conversación de Elías con Dios llegó después de que descansó.",
    },
    {
      title: "Acércate a otras personas",
      text: "En Getsemaní, Jesús pidió a sus amigos que velaran con él. Cuéntale a alguien de confianza lo que te está costando.",
    },
  ],
  careNote:
    "¿Llevas semanas luchando con el miedo o el pánico, o te está afectando en tu vida diaria? Habla con tu médico. Si estás pensando en suicidarte, llama a tu número de emergencias local o busca una línea de ayuda cercana en findahelpline.com.",
  faqs: [
    {
      q: "¿La Biblia dice “no temas” 365 veces?",
      a: "Se oye a menudo que aparece 365 veces, una para cada día del año, pero la cifra no se sostiene. Cuántas veces la encuentres depende de la traducción y de qué variantes cuentes. Desde luego aparece muchas decenas de veces, y casi siempre con un motivo: Dios está contigo.",
    },
    {
      q: "¿El miedo es pecado según la Biblia?",
      a: "No. El miedo es una reacción humana ante el peligro y la incertidumbre, y Jesús también lo conoció. La Biblia sí advierte contra el miedo que te aleja de Dios o te impide hacer lo correcto. La respuesta a eso no es la culpa, sino una confianza que crece.",
    },
    {
      q: "¿Qué versículo de la Biblia ayuda con el miedo?",
      a: "Muchas personas encuentran fuerza en el Salmo 23, el Salmo 46, Isaías 41:10, Juan 14:27 y Filipenses 4:6-7. Intenta leer el pasaje completo, para ver la situación en la que se escribió: por lo general en medio de un peligro real, no después.",
    },
  ],
  relatedTopics: ["zorgen", "vrede", "gebed"],
  related: [
    {
      href: "/studies/geloof-in-storm",
      label: "Estudio: Fe en la tormenta",
      description: "Cuatro lecciones sobre la confianza cuando todo tiembla, con Marcos 4 y el Salmo 46.",
    },
    {
      href: "/bijbelboeken/psalmen",
      label: "Salmos",
      description: "El libro de oración de la Biblia, lleno de palabras sinceras para momentos de miedo.",
    },
    {
      href: "/bijbelboeken/jesaja",
      label: "Isaías",
      description: "Consuelo para un pueblo en el exilio, con Isaías 40 a 43.",
    },
  ],
};
