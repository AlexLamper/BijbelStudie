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
    title: "A ressurreição de Jesus",
    description: "Como o túmulo vazio mudou o mundo para sempre: do desespero à esperança.",
    durationLabel: "3 lições",
    startBook: 'Johannes',
    startChapter: 20,
    startVersion: 'statenvertaling',
    image: photo('opstanding'),
    about: [
      "No primeiro dia da semana, Maria Madalena vai ao túmulo quando ainda está escuro, e o encontra vazio. João conta o que acontece depois sem suavizar nada: confusão, lágrimas, uma porta trancada e um discípulo que se recusa a crer no que não viu com os próprios olhos.",
      "Este estudo acompanha três momentos: a manhã junto ao túmulo, as noites em que Jesus se apresenta no meio dos discípulos e a pregação de Pedro no dia de Pentecostes, em que a ressurreição se torna o fundamento do que a igreja crê. Assim você vê como um acontecimento num jardim perto de Jerusalém se tornou o coração da fé cristã.",
    ],
    outcomes: [
      "Conhecer os relatos do túmulo vazio e das aparições em João 20",
      "Entender por que a confissão de Tomé, “Senhor meu, e Deus meu!”, é um ponto alto do Evangelho",
      "Ver como Pedro liga a ressurreição ao Salmo 16 e à promessa feita a Davi",
      "Explicar o que a ressurreição significa para a dúvida, a esperança e o testemunho",
    ],
    lessons: [
      { day: 1, title: "O túmulo vazio", book: 'Johannes', chapter: 20, verseRange: '1-18', focus: "O que as mulheres encontraram quando chegaram ao túmulo?" },
      { day: 2, title: "“Senhor meu, e Deus meu”", book: 'Johannes', chapter: 20, verseRange: '19-31', focus: "Em que você se reconhece em Tomé?" },
      { day: 3, title: "O que isso significa para a igreja", book: 'Handelingen', chapter: 2, verseRange: '22-36', focus: "Que palavras de Davi Pedro usa no seu discurso?" },
    ],
  },
  {
    id: 'abraham',
    type: 'Persoon',
    title: "A fé de Abraão",
    description: "De Ur à terra prometida: confiar na palavra de Deus em meio ao impossível.",
    durationLabel: "8 lições",
    startBook: 'Genesis',
    startChapter: 12,
    startVersion: 'statenvertaling',
    image: photo('abraham'),
    about: [
      "Deus chama Abrão para sair da sua terra e da sua família, rumo a uma terra que vai lhe mostrar. Abrão vai, sem saber para onde. O que vem depois é uma vida à espera de uma promessa que a cada ano parece mais impossível: um filho, um povo, uma terra, para um homem sem filhos e uma mulher que já passou da idade de tê-los.",
      "Você acompanha Abraão por Gênesis 12 a 22: a aliança na noite, o novo nome, a visita em Manre, o nascimento de Isaque e a prova mais dura, no monte Moriá. Depois vê como Hebreus e Tiago olham para a sua fé, e como nele a fé e as obras andam juntas.",
    ],
    outcomes: [
      "Conhecer os momentos mais importantes da vida de Abraão, do chamado até Moriá",
      "Entender o que é uma aliança e como Deus a fez com Abraão",
      "Ver como o sacrifício de Isaque aponta para Cristo",
      "Explicar como Hebreus 11 e Tiago 2 descrevem a fé de Abraão",
    ],
    lessons: [
      { day: 1, title: "O chamado de Ur", book: 'Genesis', chapter: 12, verseRange: '1-9', focus: "O que Abrão precisou deixar para trás quando Deus o chamou?" },
      { day: 2, title: "A aliança na noite", book: 'Genesis', chapter: 15, verseRange: '1-21', focus: "O que Deus promete a Abrão neste capítulo?" },
      { day: 3, title: "Abrão passa a ser Abraão", book: 'Genesis', chapter: 17, verseRange: '1-22', focus: "Que novo nome Deus dá a Abrão?" },
      { day: 4, title: "A promessa de um filho", book: 'Genesis', chapter: 18, verseRange: '1-15', focus: "Como Sara reage quando ouve que vai ter um filho?" },
      { day: 5, title: "O nascimento de Isaque", book: 'Genesis', chapter: 21, verseRange: '1-21', focus: "Quando você já viu Deus fazer o que promete?" },
      { day: 6, title: "A prova em Moriá", book: 'Genesis', chapter: 22, verseRange: '1-19', focus: "O que Abraão faz quando Deus lhe pede algo muito difícil?" },
      { day: 7, title: "A fé de Abraão no Novo Testamento", book: 'Hebreeën', chapter: 11, verseRange: '8-19', focus: "Segundo esta passagem, o que Abraão fez porque creu em Deus?" },
      { day: 8, title: "Fé e obras", book: 'Jakobus', chapter: 2, verseRange: '20-26', focus: "Onde se vê na sua vida que você crê?" },
    ],
  },
  {
    id: 'mozes',
    type: 'Persoon',
    title: "A vida de Moisés",
    description: "Da escravidão à libertação: o plano de Deus por meio de uma pessoa quebrantada, mas obediente.",
    durationLabel: "10 lições",
    startBook: 'Exodus',
    startChapter: 2,
    startVersion: 'statenvertaling',
    image: photo('mozes'),
    about: [
      "Moisés começa a vida em um cesto de juncos no Nilo e a termina no monte Nebo, olhando para uma terra em que não vai entrar. Entre um momento e outro há uma vida cheia de contrastes: um príncipe do Egito que precisa fugir, um pastor que encontra Deus em uma sarça que arde, um líder que conduz por quarenta anos no deserto um povo que murmura.",
      "Em dez lições você o acompanha do nascimento à morte: a passagem pelo mar Vermelho, o maná, os Dez Mandamentos, os espias, a água da rocha e o grande mandamento de Deuteronômio 6. A última lição mostra como Hebreus 11 olha para as suas escolhas.",
    ],
    outcomes: [
      "Conhecer as grandes linhas da vida de Moisés, do Egito ao monte Nebo",
      "Entender o que o nome revelado em Êxodo 3 diz sobre Deus",
      "Ver como se relacionam os Dez Mandamentos e o grande mandamento",
      "Explicar por que Moisés não pôde entrar na terra prometida",
    ],
    lessons: [
      { day: 1, title: "Nascimento e fuga", book: 'Exodus', chapter: 2, verseRange: '1-25', focus: "Como o bebê Moisés é salvo?" },
      { day: 2, title: "A sarça que arde", book: 'Exodus', chapter: 3, verseRange: '1-22', focus: "Que nome Deus dá a si mesmo diante de Moisés?" },
      { day: 3, title: "Pelo mar Vermelho", book: 'Exodus', chapter: 14, verseRange: '1-31', focus: "O que Deus faz pelo seu povo no mar Vermelho?" },
      { day: 4, title: "Maná no deserto", book: 'Exodus', chapter: 16, verseRange: '1-35', focus: "Como Deus cuida do seu povo no deserto?" },
      { day: 5, title: "Os Dez Mandamentos", book: 'Exodus', chapter: 20, verseRange: '1-17', focus: "Que mandamento é mais difícil para você cumprir?" },
      { day: 6, title: "Os espias", book: 'Numeri', chapter: 13, verseRange: '25-33', focus: "O que Calebe e Josué veem de um jeito diferente dos outros espias?" },
      { day: 7, title: "Água da rocha", book: 'Numeri', chapter: 20, verseRange: '1-13', focus: "O que Moisés faz de diferente do que Deus tinha dito?" },
      { day: 8, title: "O grande mandamento", book: 'Deuteronomium', chapter: 6, verseRange: '1-25', focus: "O que significa para você amar a Deus de todo o coração?" },
      { day: 9, title: "A morte de Moisés", book: 'Deuteronomium', chapter: 34, verseRange: '1-12', focus: "O que Deus mostra a Moisés antes de ele morrer?" },
      { day: 10, title: "A fé de Moisés no Novo Testamento", book: 'Hebreeën', chapter: 11, verseRange: '23-29', focus: "Que decisão de Moisés parece a mais corajosa para você?" },
    ],
  },
  {
    id: 'geloof-in-storm',
    type: 'Gedeelte',
    title: "Fé na tempestade",
    description: "Pedro sobre a água: o que isso ensina sobre confiar em Jesus quando tudo balança?",
    durationLabel: "4 lições",
    startBook: 'Mattheüs',
    startChapter: 14,
    startVersion: 'statenvertaling',
    image: photo('geloof-in-storm'),
    about: [
      "No meio da noite, com o vento contra, Pedro vê Jesus vindo sobre a água em direção ao barco. Ele sai, dá alguns passos e começa a afundar assim que olha para o vento em vez de olhar para Jesus. É uma das histórias mais sinceras sobre a fé na Bíblia: corajoso e vacilante ao mesmo tempo.",
      "Este estudo coloca essa história ao lado de outras três passagens: a tempestade que Jesus acalma com uma palavra, o Salmo 46 sobre Deus como refúgio quando a terra treme, e a carta em que Paulo escreve da prisão sobre a paz que excede todo entendimento. Quatro lições sobre confiar quando tudo ao redor balança.",
    ],
    outcomes: [
      "Conhecer as histórias de Pedro sobre a água e da tempestade acalmada",
      "Entender o que essas histórias mostram sobre quem é Jesus",
      "Aprender a ler o Salmo 46 como uma oração para tempos incertos",
      "Aplicar às suas próprias preocupações o que Paulo escreve em Filipenses 4",
    ],
    lessons: [
      { day: 1, title: "Pedro sobre a água", book: 'Mattheüs', chapter: 14, verseRange: '22-36', focus: "Quando Pedro começa a afundar?" },
      { day: 2, title: "Jesus acalma a tempestade", book: 'Markus', chapter: 4, verseRange: '35-41', focus: "Que tempestade da sua vida você gostaria de entregar a Jesus?" },
      { day: 3, title: "Deus, nosso refúgio", book: 'Psalmen', chapter: 46, verseRange: '1-11', focus: "Que imagem de Deus neste salmo mais fala com você?" },
      { day: 4, title: "Paz em qualquer circunstância", book: 'Filippenzen', chapter: 4, verseRange: '4-13', focus: "Que preocupação você quer contar a Deus hoje?" },
    ],
  },
  {
    id: 'noach',
    type: 'Persoon',
    title: "Noé - fé e obediência",
    description: "Um homem que creu e obedeceu a Deus quando ninguém mais o fazia.",
    durationLabel: "5 lições",
    startBook: 'Genesis',
    startChapter: 6,
    startVersion: 'statenvertaling',
    image: photo('noach'),
    about: [
      "A terra está cheia de violência, diz Gênesis, e Deus se arrepende de ter feito o ser humano. Mas Noé acha favor aos seus olhos. Ele recebe uma tarefa que todos à sua volta devem ter achado incompreensível: construir uma arca para um dilúvio que ninguém ainda tinha visto.",
      "Você percorre Gênesis 6 a 9 em quatro lições: a ordem, o dilúvio, a volta à terra seca e a aliança com o arco-íris como sinal. A quinta lição acompanha Pedro, que liga a arca ao batismo e à salvação por meio de Cristo.",
    ],
    outcomes: [
      "Conhecer a história de Noé e do dilúvio em Gênesis 6 a 9",
      "Entender o que a graça significa em uma história sobre juízo",
      "Saber em que consiste a aliança com Noé e por que o arco-íris é o sinal",
      "Explicar como Pedro liga a arca ao batismo",
    ],
    lessons: [
      { day: 1, title: "A ordem de Deus a Noé", book: 'Genesis', chapter: 6, verseRange: '1-22', focus: "O que Noé devia construir por ordem de Deus?" },
      { day: 2, title: "Chega o dilúvio", book: 'Genesis', chapter: 7, verseRange: '1-24', focus: "Quem entrou com Noé na arca?" },
      { day: 3, title: "A volta à terra seca", book: 'Genesis', chapter: 8, verseRange: '1-22', focus: "O que Noé faz quando sai da arca?" },
      { day: 4, title: "A aliança de Deus com Noé", book: 'Genesis', chapter: 9, verseRange: '1-17', focus: "Qual é o sinal da promessa que Deus faz a Noé?" },
      { day: 5, title: "Noé como exemplo", book: '1 Petrus', chapter: 3, verseRange: '18-22', focus: "Onde você vê na sua própria vida que Deus salva?" },
    ],
  },
  {
    id: 'intocht',
    type: 'Gedeelte',
    title: "A última semana de Jesus",
    description: "Da entrada triunfal em Jerusalém até a ressurreição: a semana que mudou tudo.",
    durationLabel: "6 lições",
    startBook: 'Mattheüs',
    startChapter: 21,
    startVersion: 'statenvertaling',
    image: photo('intocht'),
    about: [
      "No domingo, uma multidão grita “Hosana” quando Jesus entra em Jerusalém montado em um jumento. Cinco dias depois, uma multidão exige que ele seja crucificado. Mateus conta essa semana com mais detalhes do que qualquer outra parte da vida de Jesus: quase um terço do seu Evangelho trata desses poucos dias.",
      "Em seis lições você percorre essa semana: a entrada, a purificação do templo, a última ceia, a noite no Getsêmani, a crucificação e a manhã da ressurreição, que termina com a ordem de fazer discípulos em todas as nações.",
    ],
    outcomes: [
      "Conhecer os acontecimentos da última semana de Jesus na ordem de Mateus",
      "Ver que profecias se cumprem nessa semana",
      "Entender o que Jesus disse na ceia sobre o pão e o cálice",
      "Explicar o que a grande comissão no final de Mateus pede",
    ],
    lessons: [
      { day: 1, title: "A entrada triunfal", book: 'Mattheüs', chapter: 21, verseRange: '1-11', focus: "O que o povo grita quando Jesus entra em Jerusalém?" },
      { day: 2, title: "A purificação do templo", book: 'Mattheüs', chapter: 21, verseRange: '12-22', focus: "Por que Jesus se indigna no templo?" },
      { day: 3, title: "A Última Ceia", book: 'Mattheüs', chapter: 26, verseRange: '17-30', focus: "O que Jesus diz sobre o pão e o cálice?" },
      { day: 4, title: "Getsêmani e a traição", book: 'Mattheüs', chapter: 26, verseRange: '36-56', focus: "O que Jesus ora pouco antes de ser preso?" },
      { day: 5, title: "A crucificação", book: 'Mattheüs', chapter: 27, verseRange: '27-56', focus: "O que acontece no momento em que Jesus morre?" },
      { day: 6, title: "A ressurreição e o envio", book: 'Mattheüs', chapter: 28, verseRange: '1-20', focus: "Que tarefa Jesus dá aos discípulos?" },
    ],
  },
  {
    id: 'david',
    type: 'Persoon',
    title: "Davi - segundo o coração de Deus",
    description: "De pastor a rei: um homem que caiu muito fundo, mas sempre voltou para Deus.",
    durationLabel: "7 lições",
    startBook: '1 Samuël',
    startChapter: 16,
    startVersion: 'statenvertaling',
    image: photo('david'),
    about: [
      "Samuel chega a Belém para ungir um novo rei e olha para o filho mais velho e mais forte de Jessé. Mas Deus olha o coração, e a escolha cai sobre o caçula, que está com as ovelhas. Assim começa a vida de Davi: pastor, poeta, guerreiro, rei, e um homem que caiu muito fundo.",
      "Você percorre a história dele intercalada com os seus salmos: a unção, Golias, o Salmo 23, a promessa de Deus de uma casa real duradoura, a confissão do Salmo 51 e as suas últimas palavras. A última lição acompanha Paulo, que em Antioquia mostra como a promessa feita a Davi se cumpre em Jesus.",
    ],
    outcomes: [
      "Conhecer os momentos mais importantes da vida de Davi",
      "Entender a promessa de 2 Samuel 7 e por que ela aponta para Jesus",
      "Aprender com o Salmo 51 a confessar o pecado com sinceridade",
      "Explicar por que Davi é chamado de homem segundo o coração de Deus",
    ],
    lessons: [
      { day: 1, title: "A unção de Davi", book: '1 Samuël', chapter: 16, verseRange: '1-13', focus: "Para o que Deus olha quando escolhe alguém?" },
      { day: 2, title: "Davi e Golias", book: '1 Samuël', chapter: 17, verseRange: '32-58', focus: "Por que Davi se atreve a lutar contra Golias?" },
      { day: 3, title: "O SENHOR é meu pastor", book: 'Psalmen', chapter: 23, verseRange: '1-6', focus: "Que versículo deste salmo você quer guardar nesta semana?" },
      { day: 4, title: "A aliança de Deus com Davi", book: '2 Samuël', chapter: 7, verseRange: '1-17', focus: "O que Deus promete a Davi?" },
      { day: 5, title: "Confissão depois do pecado", book: 'Psalmen', chapter: 51, verseRange: '1-19', focus: "O que Davi pede a Deus neste salmo?" },
      { day: 6, title: "As últimas palavras de Davi", book: '2 Samuël', chapter: 23, verseRange: '1-7', focus: "Como Davi fala de Deus no fim da vida?" },
      { day: 7, title: "Davi e Jesus", book: 'Handelingen', chapter: 13, verseRange: '22-39', focus: "Segundo Paulo, quem é o descendente prometido de Davi?" },
    ],
  },
  {
    id: 'bergrede',
    type: 'Onderwerp',
    title: "O Sermão do Monte",
    description: "Jesus explica em três capítulos como é o reino de Deus na vida diária.",
    durationLabel: "6 lições",
    startBook: 'Mattheüs',
    startChapter: 5,
    startVersion: 'statenvertaling',
    image: photo('bergrede'),
    about: [
      "Jesus sobe ao monte, senta-se e começa a ensinar os discípulos. O que vem em Mateus 5 a 7 é o seu discurso mais conhecido: as bem-aventuranças, o sal e a luz, o Pai-Nosso, as aves do céu e a casa sobre a rocha.",
      "Em seis lições você percorre o Sermão do Monte inteiro: quem Jesus chama de bem-aventurado, como ele cumpre a lei, a oração e o jejum em segredo, a preocupação com o amanhã, julgar os outros e a diferença entre construir sobre a areia e sobre a rocha. Não é uma lista de regras para marcar, mas uma descrição de como é a vida no reino de Deus.",
    ],
    outcomes: [
      "Conhecer a estrutura e os temas principais de Mateus 5 a 7",
      "Entender o que Jesus quer dizer quando afirma que veio cumprir a lei",
      "Aprender a ler o Pai-Nosso como modelo para a sua própria oração",
      "Aplicar o que Jesus diz sobre preocupação, julgamento e o fundamento da sua vida",
    ],
    lessons: [
      { day: 1, title: "As bem-aventuranças", book: 'Mattheüs', chapter: 5, verseRange: '1-12', focus: "Que bem-aventurança mais toca você?" },
      { day: 2, title: "Sal, luz e a lei", book: 'Mattheüs', chapter: 5, verseRange: '13-48', focus: "Como você pode ser sal e luz nesta semana?" },
      { day: 3, title: "Oração, jejum e esmola", book: 'Mattheüs', chapter: 6, verseRange: '1-18', focus: "O que Jesus diz sobre a oração nesta passagem?" },
      { day: 4, title: "Sem ansiedade pelo amanhã", book: 'Mattheüs', chapter: 6, verseRange: '19-34', focus: "O que mais preocupa você agora?" },
      { day: 5, title: "Não julgar, mas orar", book: 'Mattheüs', chapter: 7, verseRange: '1-20', focus: "O que Jesus diz sobre o cisco e a trave?" },
      { day: 6, title: "Construído sobre a rocha", book: 'Mattheüs', chapter: 7, verseRange: '21-29', focus: "O que o homem prudente faz que o insensato não faz?" },
    ],
  },
  {
    id: 'paulus',
    type: 'Persoon',
    title: "Paulo - apóstolo das nações",
    description: "De perseguidor fanático a apóstolo incansável: como a graça de Deus pode mudar uma vida por completo.",
    durationLabel: "6 lições",
    startBook: 'Handelingen',
    startChapter: 9,
    startVersion: 'statenvertaling',
    image: photo('paulus'),
    about: [
      "Saulo de Tarso viaja para Damasco com cartas para prender os seguidores de Jesus. No caminho, uma luz do céu o envolve e ele ouve uma voz: “Saulo, Saulo, por que me persegues?” O perseguidor se torna o apóstolo que leva o evangelho muito além de Israel.",
      "Você o acompanha em seis lições: a conversão, o discurso no Areópago de Atenas, dois capítulos da carta que ele escreveu da prisão aos filipenses, o final de Romanos 8 e a última carta a Timóteo, escrita com o fim à vista.",
    ],
    outcomes: [
      "Conhecer a história da conversão de Paulo",
      "Ver como Paulo explicou o evangelho a gregos que não conheciam as Escrituras",
      "Entender como Paulo pôde escrever sobre alegria estando preso",
      "Explicar o que Romanos 8 diz sobre o amor de Deus, do qual nada pode nos separar",
    ],
    lessons: [
      { day: 1, title: "A conversão no caminho de Damasco", book: 'Handelingen', chapter: 9, verseRange: '1-22', focus: "O que acontece com Paulo no caminho de Damasco?" },
      { day: 2, title: "Pregação no Areópago", book: 'Handelingen', chapter: 17, verseRange: '16-34', focus: "De que altar Paulo começa a falar em Atenas?" },
      { day: 3, title: "Para mim o viver é Cristo", book: 'Filippenzen', chapter: 1, verseRange: '1-30', focus: "Por que Paulo está alegre, mesmo preso?" },
      { day: 4, title: "Tudo considerado perda", book: 'Filippenzen', chapter: 3, verseRange: '1-21', focus: "O que é para Paulo mais importante do que tudo o que ele tinha?" },
      { day: 5, title: "Mais que vencedores", book: 'Romeinen', chapter: 8, verseRange: '28-39', focus: "Segundo Paulo, o que não pode nos separar do amor de Deus?" },
      { day: 6, title: "As palavras de despedida de Paulo", book: '2 Timotheüs', chapter: 4, verseRange: '1-22', focus: "O que Paulo diz sobre a própria vida ao olhar para trás?" },
    ],
  },
  {
    id: 'psalmen',
    type: 'Onderwerp',
    title: "Salmos - orar com as palavras de Deus",
    description: "Cinco salmos que levam você do lamento ao louvor: o livro de orações completo da Bíblia.",
    durationLabel: "5 lições",
    startBook: 'Psalmen',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('psalmen'),
    about: [
      "Os Salmos são cento e cinquenta orações e cânticos, escritos por Davi e outros ao longo de séculos. Eles agradecem e se queixam, se alegram e perguntam por quê, e mostram que você pode ir a Deus com tudo, também com as dúvidas e a tristeza.",
      "Este estudo lê cinco salmos que juntos mostram o livro inteiro: o Salmo 1 como porta, o Salmo 22 como lamento que termina em louvor, o Salmo 119 sobre a palavra de Deus, o Salmo 139 sobre um Deus que conhece você por completo e o Salmo 150 como acorde final. Na cruz, Jesus orou com as palavras do Salmo 22.",
    ],
    outcomes: [
      "Reconhecer diferentes tipos de salmos, do lamento ao louvor",
      "Entender por que o Salmo 22 reaparece no sofrimento de Jesus",
      "Aprender a usar os Salmos como palavras para a sua própria oração",
      "Ver como começa e como termina o livro dos Salmos",
    ],
    lessons: [
      { day: 1, title: "O caminho do justo", book: 'Psalmen', chapter: 1, verseRange: '1-6', focus: "Com o que o salmista compara quem tem prazer na palavra de Deus?" },
      { day: 2, title: "Deus meu, por quê?", book: 'Psalmen', chapter: 22, verseRange: '1-31', focus: "O que muda entre o começo e o fim deste salmo?" },
      { day: 3, title: "A palavra como lâmpada", book: 'Psalmen', chapter: 119, verseRange: '1-40', focus: "Que versículo sobre a palavra de Deus mais fala com você?" },
      { day: 4, title: "Deus me conhece por completo", book: 'Psalmen', chapter: 139, verseRange: '1-24', focus: "Como você se sente ao pensar que Deus sabe tudo sobre você?" },
      { day: 5, title: "Louvai ao SENHOR", book: 'Psalmen', chapter: 150, verseRange: '1-6', focus: "Por que você quer louvar a Deus hoje?" },
    ],
  },
  {
    id: 'daniel',
    type: 'Boek',
    title: "Daniel - o livro completo",
    description: "Doze capítulos, doze lições: ser fiel no cativeiro e vislumbrar o que vem.",
    durationLabel: "12 lições",
    startBook: 'Daniël',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('daniel'),
    suggestedRhythm: 'drie-per-week',
    suggestedDepth: 'diep',
    about: [
      "Ainda jovem, Daniel é levado para a Babilônia, a grande cidade do seu tempo. Ali precisa viver na corte do rei que destruiu o seu próprio país, e é justamente ali que se vê até onde vai a fidelidade a Deus.",
      "Os seis primeiros capítulos contam o que aconteceu: uma dieta, um sonho, uma estátua, uma fornalha, uma escrita na parede, uma cova de leões. Os seis últimos mostram o que Daniel viu: visões de reinos que vêm e vão, e de um reino que permanece.",
      "Você percorre o livro capítulo por capítulo, em ordem. Cada lição termina com as perguntas do quiz de Daniel sobre aquele mesmo capítulo.",
    ],
    outcomes: [
      "Conhecer o fio da história de Daniel, do cativeiro até a visão do fim",
      "Entender por que a primeira metade narra e a segunda mostra",
      "Reconhecer os quatro reinos e o que o livro diz sobre eles",
      "Saber como Daniel orava, jejuava e confessava, e por que isso é o coração do livro",
      "Relacionar as imagens de Daniel com o Novo Testamento",
    ],
    lessons: [
      { day: 1,  title: "Na corte da Babilônia",        book: 'Daniël', chapter: 1,  verseRange: '1-21', focus: "O que Daniel se recusa a comer na corte do rei?", estimatedMinutes: 14 },
      { day: 2,  title: "O sonho da estátua",        book: 'Daniël', chapter: 2,  verseRange: '1-49', focus: "O que acontece com a estátua no sonho do rei?", estimatedMinutes: 18 },
      { day: 3,  title: "A fornalha de fogo",                book: 'Daniël', chapter: 3,  verseRange: '1-30', focus: "O que os três amigos dizem ao rei antes de entrar na fornalha?", estimatedMinutes: 15 },
      { day: 4,  title: "A humilhação de Nabucodonosor", book: 'Daniël', chapter: 4, verseRange: '1-37', focus: "O que o rei Nabucodonosor precisou aprender?", estimatedMinutes: 15 },
      { day: 5,  title: "A escrita na parede",       book: 'Daniël', chapter: 5,  verseRange: '1-31', focus: "Que palavras aparecem na parede?", estimatedMinutes: 14 },
      { day: 6,  title: "Na cova dos leões",             book: 'Daniël', chapter: 6,  verseRange: '1-28', focus: "O que Daniel faz quando orar é proibido?", estimatedMinutes: 14 },
      { day: 7,  title: "Os quatro animais",                book: 'Daniël', chapter: 7,  verseRange: '1-28', focus: "Quem recebe nesta visão um reino que permanece para sempre?", estimatedMinutes: 18 },
      { day: 8,  title: "O carneiro e o bode",              book: 'Daniël', chapter: 8,  verseRange: '1-27', focus: "Que animais Daniel vê nesta visão?", estimatedMinutes: 16 },
      { day: 9,  title: "A oração de Daniel",          book: 'Daniël', chapter: 9,  verseRange: '1-27', focus: "Por que Daniel diz “nós” várias vezes quando ora?", estimatedMinutes: 18 },
      { day: 10, title: "O homem junto ao rio",          book: 'Daniël', chapter: 10, verseRange: '1-21', focus: "Por que a resposta à oração de Daniel só chegou depois de três semanas?", estimatedMinutes: 14 },
      { day: 11, title: "Reis do norte e do sul",    book: 'Daniël', chapter: 11, verseRange: '1-45', focus: "O que o versículo 32 diz sobre as pessoas que conhecem a Deus?", estimatedMinutes: 20 },
      { day: 12, title: "O fim e a ressurreição",    book: 'Daniël', chapter: 12, verseRange: '1-13', focus: "O que é prometido aos que despertarem?", estimatedMinutes: 14 },
    ],
  },
]
