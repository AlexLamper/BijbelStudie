import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/methoden in Spanish. */
export const GUIDE_METHODS: Guide = {
  slug: "methoden",
  path: "/bijbelstudie/methoden",
  metadataKey: "guideMethods",
  h1: "Métodos de estudio bíblico: 6 formas probadas",
  intro:
    "Seis maneras de estudiar un pasaje de la Biblia, cada una con cuándo usarla, cómo hacerlo y un ejemplo concreto para empezar hoy.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 14,
  sections: [
    {
      id: "welke-methode",
      heading: "¿Qué método encaja con tu pregunta?",
      body: [
        "Un método no es un ritual, sino una herramienta. Lo eliges según la pregunta que tienes, igual que no usarías un destornillador para clavar un clavo. Entre los seis de abajo cubren casi todo lo que encontrarás al estudiar la Biblia.",
        "En la práctica, la mayoría combina dos: el estudio de un libro como columna vertebral, más un estudio de palabras o temático cuando surge una pregunta.",
      ],
      list: [
        { title: "No entiendo este pasaje", text: "Estudio inductivo o análisis versículo por versículo." },
        { title: "¿Qué dice la Biblia sobre tal tema?", text: "Estudio temático." },
        { title: "¿Quién fue en realidad esta persona?", text: "Estudio de personajes." },
        { title: "¿De qué trata este libro en su conjunto?", text: "Estudio de un libro." },
        { title: "¿Qué significa exactamente esta palabra?", text: "Estudio de palabras." },
      ],
    },
    {
      id: "inductief",
      heading: "1. Estudio bíblico inductivo",
      body: [
        "El método inductivo es el más conocido y el más seguro. Te obliga a dar los tres pasos en orden: observar, interpretar y aplicar. La idea es sacar las conclusiones del texto (inductivo) en vez de meterlas en él (deductivo).",
        "La observación es la fase que casi todos despachan deprisa. Anotas lo que está literalmente ahí: quién, qué, dónde, cuándo, repeticiones, contrastes, conectores de causa y efecto como “por tanto” y “porque”, y todo lo que te llame la atención aunque no sepas por qué. Solo cuando ya no ves nada nuevo pasas a interpretar.",
        "Interpretar es preguntar: ¿qué significó esto para quienes lo oyeron primero? Ahí entran el contexto, el trasfondo y los comentarios. La aplicación viene de verdad al final, y brota de la interpretación en lugar de esquivarla.",
      ],
      steps: [
        { title: "Léelo tres veces", text: "Primero para seguir el hilo, luego con un lápiz y después en voz alta. Al leer en voz alta oyes cosas que en la página pasas por alto." },
        { title: "Marca con un sistema", text: "Usa señales fijas: rodea las palabras repetidas, subraya los contrastes y anota al margen las indicaciones de tiempo." },
        { title: "Escribe cinco preguntas", text: "Mejor preguntas que todavía no sepas responder." },
        { title: "Mira el contexto", text: "¿Qué viene antes, qué sigue y qué lugar ocupa este pasaje en todo el libro?" },
        { title: "Formula lo central", text: "Una frase. Si necesitas dos, todavía no has llegado." },
        { title: "Una aplicación", text: "Lo bastante concreta para comprobar dentro de una semana si ocurrió." },
      ],
      callout:
        "Un ejemplo para practicar: Filipenses 2:1-11. Al observar, fíjate en cada palabra que señala un resultado y en el movimiento de bajada y de subida del himno.",
    },
    {
      id: "verzenanalyse",
      heading: "2. Análisis versículo por versículo",
      body: [
        "El análisis de versículos baja una capa más que el método inductivo: tomas un versículo o un pasaje corto y lo recorres palabra por palabra. Funciona muy bien con textos densos (las cartas de Pablo, el prólogo de Juan, las bienaventuranzas), donde puede haber tres ideas apiladas en una sola frase.",
        "La clave es desmontar la frase. ¿Cuál es la oración principal? ¿Qué oraciones cuelgan de ella y qué hacen: razón, propósito, resultado, condición, tiempo? Despliega la gramática de Romanos 8:1 y verás enseguida dónde cae el peso.",
      ],
      steps: [
        { title: "Copia el versículo", text: "A mano. Eso te obliga a leer despacio y notas palabras que al leer te saltaste." },
        { title: "Divídelo en partes", text: "Pon cada oración en su propia línea, con sangría bajo la principal a la que pertenece." },
        { title: "Identifica los conectores", text: "“Porque”, “para que”, “de manera que”, “aunque”, “pues”: cada uno dirige el sentido de lo que sigue." },
        { title: "Define las palabras clave", text: "¿Qué significa aquí esta palabra, según cómo la usa el mismo autor en otros lugares?" },
        { title: "Parafrasea", text: "Escribe el versículo con tus palabras, más largo que el original. Donde te atascas hay algo que todavía no has entendido." },
      ],
      callout:
        "Ejemplo: Efesios 2:8-10. Separa las expresiones que dicen de qué no viene la salvación y observa dónde el versículo 10 lleva el argumento en una dirección que quizá no esperabas.",
    },
    {
      id: "thematisch",
      heading: "3. Estudio bíblico temático",
      body: [
        "En un estudio temático sigues un asunto por la Escritura: la oración, el perdón, la justicia, el dinero, el sufrimiento, la hospitalidad. Es la vía más rápida a un panorama amplio y el método con más riesgo. Quien busca siempre encuentra algo, y es tentador saltarse los textos que no encajan en el cuadro.",
        "La protección es sencilla: reúne primero todos los pasajes pertinentes antes de sacar conclusiones, y anota a propósito los textos que van contra tu teoría. Esos son los más interesantes.",
        "Atiende también al desarrollo. Un tema puede verse distinto en el Antiguo Testamento y en el Nuevo. Normalmente no es una contradicción, sino una línea que va hacia algún lugar.",
      ],
      steps: [
        { title: "Acota el tema", text: "“La oración” es demasiado amplio. “Qué enseña el Nuevo Testamento sobre orar con perseverancia” es manejable." },
        { title: "Reúne los textos", text: "Busca varias palabras, no solo la más evidente. Para la oración también: clamar, invocar, rogar, pedir." },
        { title: "Agrúpalos", text: "Junta los pasajes que dicen lo mismo y aparta las excepciones." },
        { title: "Lee cada uno en su contexto", text: "No un versículo suelto, sino el párrafo que lo rodea. Aquí se cae la mitad de los supuestos textos de prueba." },
        { title: "Escribe la conclusión y la tensión", text: "¿Qué está claro y qué queda como pregunta?" },
      ],
      callout:
        "Ejemplo: el tema del extranjero, desde Levítico 19:34, pasando por Rut y Jonás, hasta Efesios 2. Observa qué añade cada paso.",
    },
    {
      id: "biografisch",
      heading: "4. Estudio de personajes",
      body: [
        "En un estudio de personajes sigues a una persona: Abraham, José, Rut, David, Pedro, Pablo. Es el método más accesible, porque los relatos se retienen mejor que los razonamientos y traen una cronología incorporada.",
        "El riesgo es el moralismo: reducir la historia a “sé como Daniel” o “no seas como Saúl”. La mayoría de las personas de la Biblia son demasiado complejas para eso. David es a la vez el hombre conforme al corazón de Dios y el que hizo matar a Urías, y el relato no los presenta como capítulos separados.",
        "Una pregunta más fuerte que “qué puedo aprender de esta persona” es: ¿qué está haciendo Dios en esta vida y dónde se tuerce? Así la persona sigue siendo humana y el relato no se vuelve plano.",
      ],
      steps: [
        { title: "Reúne todos los pasajes", text: "También las referencias posteriores en otros lugares: Hebreos 11 y las cartas a menudo añaden algo." },
        { title: "Dibuja una línea del tiempo", text: "Los hechos en orden, con la edad y el lugar cuando se sepan." },
        { title: "Busca los puntos de inflexión", text: "¿Dónde cambia de rumbo esta vida y qué lleva a ello?" },
        { title: "Anota las relaciones", text: "¿Quién influye en esta persona y en quién influye ella?" },
        { title: "Pregunta qué hace Dios", text: "No solo qué hace la persona. Muchas veces ese es el verdadero hilo del relato." },
      ],
      callout:
        "Ejemplo: Pedro, desde Lucas 5, pasando por Mateo 16 y la negación, hasta Juan 21 y Hechos 10. Cinco momentos, una línea.",
    },
    {
      id: "boekstudie",
      heading: "5. Estudio de un libro",
      body: [
        "El estudio de un libro es el método más completo y el que más tiempo pide. Tomas un libro de la Biblia y lo trabajas de principio a fin, atendiendo a la estructura, el propósito y el lugar de cada pasaje dentro del conjunto.",
        "Empieza siempre leyendo el libro de una vez, por largo que sea. Sin esa visión de conjunto, en el capítulo 4 no sabrás dónde estás. Con libros cortos (Filipenses, Rut, Jonás, Malaquías) se hace rápido; para Isaías tendrás que reservar una tarde.",
        "Después busca la estructura. ¿Dónde están las bisagras? Casi todos los libros de la Biblia tienen una o dos, y cuando las encuentras entiendes el diseño. Marcos gira en el capítulo 8; Efesios en 4:1; Romanos en el cambio del capítulo 12.",
      ],
      steps: [
        { title: "Lee el libro de una vez", text: "De una sentada, sin notas. Solo para ver el conjunto." },
        { title: "Busca el trasfondo", text: "¿Quién escribe, a quién, por qué y cuál es la situación? Muchas veces el propio libro lo dice." },
        { title: "Haz tu propio esquema", text: "Divide el libro en bloques y ponle a cada uno un título con tus palabras." },
        { title: "Trabaja bloque por bloque", text: "Solo ahora los detalles, con toda la estructura en la cabeza." },
        { title: "Formula el propósito", text: "En una frase: ¿para qué se escribió este libro?" },
      ],
      callout:
        "Un ejemplo para empezar con algo pequeño: Filipenses. Cuatro capítulos, una sentada y un propósito claro que puedes descubrir por ti mismo.",
    },
    {
      id: "woordstudie",
      heading: "6. Estudio de palabras",
      body: [
        "En un estudio de palabras sigues una palabra hebrea o griega por la Escritura. Muchas veces es lo que más luz da por minuto, porque ves enseguida que una sola palabra en español a veces traduce dos originales distintos, y al revés.",
        "No hace falta saber los idiomas. Una vista interlineal que alinea el texto original palabra por palabra basta para ver qué palabra está en cada lugar. Desde ahí buscas dónde más aparece la misma.",
        "El error clásico es deducir el significado de una palabra de su origen o de sus partes. Las palabras significan lo que significan en el uso, no lo que sugiere su etimología. El segundo error es meter todos los significados de una palabra en un solo pasaje; también en griego, una palabra significa una sola cosa en cada lugar.",
      ],
      steps: [
        { title: "Elige una palabra de un versículo", text: "Mejor una que sostenga la frase, no un artículo ni una preposición." },
        { title: "Busca la palabra original", text: "Con una vista interlineal o la función de texto original del versículo." },
        { title: "Reúne las apariciones", text: "Primero en el mismo libro, luego en el mismo autor y después más allá." },
        { title: "Agrúpalas por uso", text: "¿Qué significados ves? Junta los pasajes según el sentido." },
        { title: "Elige el significado que encaja en tu versículo", text: "Según el contexto inmediato, no según cuál suena más bonito." },
      ],
      callout:
        "Ejemplo: las palabras griegas que hay detrás de “amar” en Juan 21:15-17. Dos palabras distintas en una misma conversación, y el debate sobre si eso importa es de por sí un estudio instructivo.",
    },
    {
      id: "combineren",
      heading: "Combinar métodos",
      body: [
        "En la práctica casi todos usan más de un método, y así debe ser. Una combinación viable para un año de estudio bíblico sería algo así: el estudio de un libro como base constante, un análisis de versículos cuando te topes con un pasaje denso, un estudio de palabras cuando un término no te suelte y, una vez por trimestre, un estudio temático sobre algo que estés viviendo.",
        "Elijas lo que elijas, quédate con una cosa: anota lo que encuentres. Estudiar la Biblia sin notas es leerla dándose demasiada importancia.",
      ],
    },
  ],
  faqs: [
    {
      q: "¿Qué es el método inductivo de estudio bíblico?",
      a: "El método inductivo trabaja en tres pasos fijos: observar (¿qué dice literalmente?), interpretar (¿qué significó para los primeros lectores?) y aplicar (¿qué significa ahora?). El orden es esencial: si empiezas por la aplicación, metes tu propia situación en el texto.",
    },
    {
      q: "¿Qué método de estudio bíblico es mejor para principiantes?",
      a: "El inductivo sobre un pasaje narrativo corto. Marcos es un buen punto de partida: breve, ágil y concreto. El estudio de personajes también funciona bien, porque un relato se retiene mejor que un razonamiento.",
    },
    {
      q: "¿Puedo hacer un estudio de palabras sin saber griego ni hebreo?",
      a: "Sí. Una vista interlineal alinea el texto original palabra por palabra, así ves qué palabra original está en cada lugar. Desde ahí buscas dónde más aparece. Saber el idioma lo enriquece, pero no es imprescindible.",
    },
    {
      q: "¿Cómo evito meter mi opinión en el texto?",
      a: "Termina del todo la fase de observación antes de interpretar, anota a propósito en un estudio temático los textos que van contra tu conclusión y consulta al menos un comentario o a otra persona. Si nunca das pie a que te contradigan, siempre encontrarás lo que ya pensabas.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Estudio bíblico: la guía completa",
      description: "Vuelve a la guía principal sobre el estudio bíblico.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Estudio bíblico para principiantes",
      description: "Un plan de treinta días.",
    },
    {
      href: "/bijbelboeken",
      label: "Los 66 libros de la Biblia",
      description: "Elige un libro para tu primer estudio de un libro.",
    },
    {
      href: "/studies",
      label: "Estudios guiados",
      description: "Estudios en los que estos métodos ya están aplicados.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Estudio bíblico en línea",
      description: "Qué funciona mejor en digital que en papel, y qué no.",
    },
    {
      href: "/bijbelstudie/gratis",
      label: "Estudio bíblico gratis",
      description: "Los recursos gratuitos de un vistazo.",
    },
    // The books this guide uses as its worked examples, so a reader who wants
    // to try one lands on the book's own introduction.
    {
      href: "/bijbelboeken/filippenzen",
      label: "Filipenses",
      description: "El ejemplo para el método inductivo y el estudio de un libro: cuatro capítulos, una sentada.",
    },
    {
      href: "/bijbelboeken/efeziers",
      label: "Efesios",
      description: "El ejemplo para el análisis de versículos, con la bisagra en 4:1.",
    },
    {
      href: "/bijbelboeken/ruth",
      label: "Rut",
      description: "Lo bastante corto para un primer estudio de un libro, y con una persona que seguir en un estudio de personajes.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Preguntas y respuestas de estudio bíblico",
      description: "Observar, interpretar y aplicar, desarrollado con tres pasajes conocidos.",
    },
    {
      href: "/bijbel-over",
      label: "¿Qué dice la Biblia sobre ...?",
      description: "El miedo, el perdón, la oración, el duelo y más: los pasajes clave de cada tema.",
    },
  ],
};
