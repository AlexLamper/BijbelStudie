import type { Topic } from "./types";

/** /bijbel-over/genade - "o que a bíblia diz sobre a graça", "o que é a graça". */
export const TOPIC_GENADE: Topic = {
  slug: "genade",
  subject: "a graça",
  label: "Graça",
  group: "god-en-geloof",
  description:
    "O que a Bíblia diz sobre a graça? O que ela é, como começa já no Antigo Testamento e por que a graça não é licença para continuar pecando.",
  summary: "O favor imerecido de Deus, de Noé a Paulo, e por que não é carta branca.",
  answer:
    "Na Bíblia, a graça é o favor imerecido de Deus: ele dá o que as pessoas não merecem e nunca poderiam conquistar. No centro está que Deus salva pecadores por meio de Jesus Cristo: “pela graça sois salvos, por meio da fé” (Efésios 2:8). A graça não é licença para continuar pecando, é uma força que transforma.",
  keywords: [
    "o que a bíblia diz sobre a graça",
    "o que é a graça",
    "a graça na bíblia",
    "salvos pela graça",
    "versículos sobre a graça",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "genade-oude-testament",
      heading: "A graça no Antigo Testamento",
      body: [
        "A graça não é uma invenção do Novo Testamento. O Antigo usa repetidamente duas palavras hebraicas: chen, graça ou favor, e chesed, o amor fiel da aliança. Logo fica claro que Deus não escolhe as pessoas por mérito.",
      ],
      passages: [
        {
          book: "genesis",
          chapter: 6,
          verses: "5-8",
          quote: "Porém Noé achou favor aos olhos do SENHOR.",
          text: "Este versículo vem logo depois da descrição de um mundo corrompido. Não diz que Noé conquistou o favor, mas que o achou. O que ele faz depois, construir a arca, é uma resposta à graça, não a condição dela.",
        },
        {
          book: "deuteronomium",
          chapter: 7,
          verses: "6-8",
          quote: "porque o SENHOR vos amou",
          text: "Israel não é escolhido por ser maior ou melhor que outras nações; na verdade, eram “os menores de todos os povos”. O motivo da escolha de Deus está nele, não no povo.",
        },
        {
          book: "exodus",
          chapter: 34,
          verses: "6-7",
          quote: "SENHOR, SENHOR, forte, misericordioso, e piedoso; tardio para a ira, e grande em benignidade e verdade",
          text: "Depois do pecado do bezerro de ouro, Deus se dá a conhecer a Moisés. Essas palavras são citadas muitas vezes (por exemplo, no Salmo 103:8, em Joel 2:13 e Jonas 4:2) como um resumo de quem Deus é.",
        },
      ],
    },
    {
      id: "genade-nieuwe-testament",
      heading: "A graça no Novo Testamento",
      body: [
        "A palavra grega charis significa favor, presente. Paulo a usa mais do que qualquer outro, e começa e termina quase todas as suas cartas com ela. João resume a vinda de Jesus como “graça por graça” (João 1:16). E o ladrão na cruz, sem nada para oferecer, ouve: “hoje estarás comigo no paraíso” (Lucas 23:43).",
      ],
      passages: [
        {
          book: "efeziers",
          chapter: 2,
          verses: "1-10",
          quote: "Porque pela graça sois salvos, por meio da fé; e isto não vem de vós; é dom de Deus",
          text: "Paulo começa pela vida sem graça: os seus leitores estavam mortos “em ofensas e pecados” (versículo 1). Mortos não conseguem se levantar sozinhos. Então a graça não é um empurrãozinho na direção certa, é uma vida nova que Deus dá, e ninguém pode se gabar disso.",
        },
        {
          book: "romeinen",
          chapter: 3,
          verses: "23-26",
          quote: "são justificados gratuitamente pela sua graça, por meio da redenção que há em Cristo Jesus.",
          text: "“Gratuitamente” significa sem custo, como um presente. Mas não foi barato: a redenção tem um preço, e Cristo o pagou. Assim Deus é ao mesmo tempo justo e aquele que justifica (versículo 26).",
        },
        {
          book: "romeinen",
          chapter: 6,
          verses: "1-4",
          quote: "Continuaremos no pecado, para que a graça aumente? De maneira nenhuma!",
          text: "Paulo já prevê o mal-entendido. Se você recebeu graça, morreu e ressuscitou com Cristo para uma vida nova. A graça não só perdoa, ela também muda.",
        },
        {
          book: "2-corinthiers",
          chapter: 12,
          verses: "7-10",
          quote: "Minha graça te basta, porque meu poder se aperfeiçoa na fraqueza",
          text: "A graça não é só o começo da vida cristã, é também a força para seguir. Paulo não fica livre do “espinho na carne”, mas recebe a promessa de que a graça de Deus basta.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Graça significa que o pecado não importa mais",
      text: "Tito 2:11-12 diz que a graça nos ensina justamente a renunciar à irreverência e a viver “de maneira sóbria, justa e devota”. Quem usa a graça como desculpa não a entendeu.",
    },
    {
      title: "O Antigo Testamento é lei, o Novo é graça",
      text: "Até os Dez Mandamentos começam com graça: “Eu sou o SENHOR teu Deus, que te tirei da terra do Egito, de casa de servos” (Êxodo 20:2). Primeiro Deus libertou Israel, depois deu os mandamentos. E Jesus diz que não veio abolir a lei, mas cumpri-la (Mateus 5:17).",
    },
    {
      title: "Graça é para grandes pecadores, não para gente de bem",
      text: "“Todos pecaram” (Romanos 3:23). A graça não é um extra para quem caiu muito fundo, é o que todos precisam. Perceber isso também torna você mais brando com os outros.",
    },
  ],
  practiceHeading: "Viver pela graça: como é isso?",
  practice: [
    {
      title: "Solte os seus méritos",
      text: "Repare onde você está tentando merecer algo de Deus (ou das pessoas). Diga em voz alta, em oração, que você vive do que ele dá.",
    },
    {
      title: "Leia uma história de graça",
      text: "Lucas 15 (o filho perdido), Lucas 19 (Zaqueu) ou Atos 9 (Paulo). Observe quem sempre dá o primeiro passo.",
    },
    {
      title: "Passe a graça adiante",
      text: "Quem recebeu um favor imerecido pode oferecê-lo a outros: uma segunda chance, uma dívida perdoada, paciência com alguém que não fez por merecer.",
    },
    {
      title: "Leve a sua fraqueza a Deus",
      text: "Paulo aprendeu a não esconder a fraqueza. Leve a Deus aquilo em que você fica devendo e peça graça para hoje.",
    },
  ],
  faqs: [
    {
      q: "Qual é a diferença entre graça e misericórdia?",
      a: "Uma regra prática muito usada: misericórdia é Deus não dar a você o que merece (castigo), graça é ele dar o que você não merece (perdão, vida). Na Bíblia as palavras são muito próximas e muitas vezes aparecem juntas, como em Êxodo 34:6.",
    },
    {
      q: "Graça significa que Deus simplesmente ignora o mal?",
      a: "Às vezes pensamos na graça como deixar passar. A Bíblia diz mais: Deus não abandona a justiça, porque Cristo levou o castigo (Isaías 53:5). Assim Deus é ao mesmo tempo justo e cheio de graça (Romanos 3:26).",
    },
    {
      q: "A graça de Deus é para todos?",
      a: "Tito 2:11 diz que “a graça salvadora de Deus se manifestou a todos os homens”. A oferta é para todas as pessoas, qualquer que seja o seu passado. Essa graça é recebida pela fé: aceitando-a como um presente.",
    },
  ],
  relatedTopics: ["vergeving", "geloof", "dankbaarheid"],
  related: [
    {
      href: "/studies/paulus",
      label: "Estudo: Paulo - apóstolo das nações",
      description: "Como a graça de Deus transformou um perseguidor em apóstolo.",
    },
    {
      href: "/studies/noach",
      label: "Estudo: Noé - fé e obediência",
      description: "Cinco lições sobre o homem que “achou favor aos olhos do SENHOR”.",
    },
    {
      href: "/bijbelboeken/efeziers",
      label: "Efésios",
      description: "Sobre a graça, a vida nova e uma só igreja de judeus e não judeus.",
    },
    {
      href: "/bijbelboeken/romeinen",
      label: "Romanos",
      description: "A explicação mais completa de Paulo sobre pecado, graça e como estar em paz com Deus.",
    },
  ],
};
