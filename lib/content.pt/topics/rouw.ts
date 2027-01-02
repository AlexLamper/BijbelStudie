import type { Topic } from "./types";

/** /bijbel-over/rouw - "o que a bíblia diz sobre o luto", "versículos de consolo para a perda". */
export const TOPIC_ROUW: Topic = {
  slug: "rouw",
  subject: "o luto e a perda",
  label: "Luto e perda",
  group: "moeilijke-tijden",
  description:
    "O que a Bíblia diz sobre o luto? Por que Jesus chorou, como os Salmos dão lugar ao lamento e que esperança os cristãos têm diante da morte.",
  summary: "Por que Jesus chorou e como viver o luto com esperança.",
  answer:
    "A Bíblia dá lugar à tristeza e ao luto: as pessoas choram, se lamentam e sofrem abertamente, e o próprio Jesus chorou diante do túmulo do amigo Lázaro. Os cristãos não se entristecem “como os outros que não têm esperança” (1 Tessalonicenses 4:13): com dor, sim, mas esperando que Deus vença a morte e enxugue toda lágrima.",
  keywords: [
    "o que a bíblia diz sobre o luto",
    "o que a bíblia diz sobre a tristeza",
    "versículos para a perda de um ente querido",
    "versículos de consolo",
    "luto com esperança",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "rouw-oude-testament",
      heading: "O luto no Antigo Testamento",
      body: [
        "No Antigo Testamento, o luto não se esconde. Jacó chora José por “muitos dias” e não quer ser consolado (Gênesis 37:34-35). Israel chora Moisés por trinta dias (Deuteronômio 34:8). Há cantos fúnebres, roupas de luto e tempos fixos de pranto: a tristeza recebe tempo e forma.",
      ],
      passages: [
        {
          book: "job",
          chapter: 1,
          ref: "Jó 1:20-2:13",
          text: "Jó perde os filhos e tudo o que tem, rasga o manto e diz: “O SENHOR deu, e o SENHOR tomou” (1:21). No começo os amigos acertam: sentam-se com ele em silêncio por sete dias (2:13). Tudo desanda quando começam a explicar o sofrimento dele.",
        },
        {
          book: "psalmen",
          chapter: 34,
          verses: "18",
          quote: "O SENHOR está perto daqueles que estão com o coração partido, e salva os aflitos de espírito.",
          text: "Deus não fica longe da dor: quando você está em pedaços, é aí que ele está perto.",
        },
        {
          book: "psalmen",
          chapter: 88,
          text: "A oração mais sombria da Bíblia termina sem um raio de luz, ainda na escuridão. O fato de esse salmo estar na Bíblia diz algo: Deus também ouve uma oração que ainda não tem final feliz.",
        },
        {
          book: "prediker",
          chapter: 3,
          verses: "1-8",
          quote: "Para todas as coisas há um tempo determinado",
          text: "“Tempo de chorar e tempo de rir”, diz o versículo 4. O luto faz parte da vida debaixo do sol e pode levar o seu tempo.",
        },
      ],
    },
    {
      id: "jezus-en-rouw",
      heading: "Jesus e o luto no Novo Testamento",
      body: [
        "O Novo Testamento acrescenta algo essencial: a morte não tem a última palavra. Mas isso não tira a tristeza. Jesus sabe que vai ressuscitar Lázaro, e mesmo assim chora.",
      ],
      passages: [
        {
          book: "johannes",
          chapter: 11,
          verses: "17-44",
          quote: "Jesus chorou.",
          text: "Este versículo tão curto está no meio do relato em que Jesus diz: “Eu sou a ressurreição, e a vida” (versículo 25). As duas coisas são verdade. Quem crê na ressurreição ainda pode chorar, como Jesus chorou.",
        },
        {
          book: "mattheus",
          chapter: 5,
          verses: "4",
          quote: "Benditos são os que choram, porque eles serão consolados.",
          text: "Jesus chama de “benditos” os que choram, não porque a tristeza seja boa, mas porque Deus promete consolo. O luto não é sinal de que você está longe de Deus.",
        },
        {
          book: "1-thessalonicenzen",
          chapter: 4,
          verses: "13-18",
          quote: "para que não vos entristeçais como os outros que não têm esperança.",
          text: "Paulo não proíbe o luto; ele distingue entre chorar com esperança e sem ela. O consolo é concreto: os que morreram em Jesus vão ressuscitar com ele, “e assim estaremos com o Senhor para sempre” (versículo 17).",
        },
        {
          book: "openbaring",
          chapter: 21,
          verses: "1-5",
          quote: "não haverá mais morte, nem pranto, nem clamor, nem mais haverá dor",
          text: "O final da Bíblia não promete um céu onde as lágrimas são esquecidas, mas um Deus que as enxuga pessoalmente. O luto é temporário, porque a própria morte é temporária.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Um cristão não deveria ficar tão triste",
      text: "Paulo não escreve que os cristãos não se entristecem, mas que não se entristecem como quem não tem esperança. Jesus chorou, e quando o amigo Epafrodito quase morreu, Paulo agradeceu por não precisar passar por “tristeza após tristeza” (Filipenses 2:27).",
    },
    {
      title: "Tudo tem um motivo, então aceite e pronto",
      text: "A Bíblia ensina que Deus reina, mas não pede que quem está de luto explique a sua perda. Deus disse aos amigos de Jó que as explicações deles estavam erradas (Jó 42:7). Às vezes estar presente em silêncio é a melhor resposta.",
    },
    {
      title: "Depois de um ano você já deveria ter superado",
      text: "Israel tinha tempos fixos de luto, mas não uma data em que a tristeza precisasse terminar. O luto muda de forma, e a saudade de alguém pode durar a vida inteira.",
    },
  ],
  practiceHeading: "Como viver com o luto e a perda?",
  practice: [
    {
      title: "Dê palavras à sua tristeza",
      text: "Leia o Salmo 13, 42 ou 88, ou Lamentações 3. Pegue essas palavras emprestadas quando não encontrar as suas.",
    },
    {
      title: "Acompanhe outra pessoa",
      text: "“Chorai com os que choram” (Romanos 12:15). Para ajudar alguém de luto: faça uma visita, diga o nome de quem morreu e resista à vontade de explicar.",
    },
    {
      title: "Não perca de vista o futuro",
      text: "Leia 1 Coríntios 15 ou Apocalipse 21 quando a tristeza ficar grande demais. Não para argumentar até ela sumir, mas para saber que não é o fim.",
    },
    {
      title: "Busque apoio",
      text: "Um pastor, um grupo de apoio ao luto ou um médico podem ajudar se a tristeza continuar tomando conta do seu dia a dia.",
    },
  ],
  careNote:
    "Você não vê saída para o seu luto, ou está pensando em suicídio? Fale com um médico ou ligue para o CVV no 188, gratuito e 24 horas; em uma emergência, ligue para o SAMU no 192. Você não precisa carregar isso sozinho.",
  faqs: [
    {
      q: "Que versículo consola quando alguém morre?",
      a: "Muitas pessoas de luto encontram consolo no Salmo 23, no Salmo 34:18, em Isaías 25:8, João 11:25, João 14:1-3, 1 Tessalonicenses 4:13-18 e Apocalipse 21:4. Em velórios e sepultamentos costumam ser lidos o Salmo 23, o Salmo 121 e João 14.",
    },
    {
      q: "Pode ficar com raiva de Deus quando alguém morre?",
      a: "A Bíblia mostra pessoas que levaram a Deus a sua raiva e a sua perplexidade: Jó, os salmistas, Marta (“Senhor, se tu estivesses aqui, meu irmão não teria morrido”, João 11:21). Deus aguenta as suas perguntas. O perigo não está em se queixar a Deus, mas em dar as costas a ele.",
    },
    {
      q: "O que a Bíblia diz sobre a morte de um cristão?",
      a: "O Novo Testamento muitas vezes diz que os que morreram na fé “dormem”, uma palavra que olha para o despertar. Paulo escreve que “ser desligado, e estar com Cristo” é muito melhor (Filipenses 1:23). A esperança final é a ressurreição do corpo quando Cristo voltar.",
    },
  ],
  relatedTopics: ["hoop", "eeuwig-leven", "gebed"],
  related: [
    {
      href: "/bijbelboeken/klaagliederen",
      label: "Lamentações",
      description: "Cinco poemas de luto depois da queda de Jerusalém.",
    },
    {
      href: "/bijbelboeken/job",
      label: "Jó",
      description: "Sobre o sofrimento, amigos que explicam mal e um Deus que responde.",
    },
    {
      href: "/studies/opstanding",
      label: "Estudo: A ressurreição de Jesus",
      description: "Do túmulo vazio a “Meu Senhor, e meu Deus!”.",
    },
    {
      href: "/bijbelboeken/1-thessalonicenzen",
      label: "1 Tessalonicenses",
      description: "Com o consolo de Paulo sobre os que morreram no Senhor.",
    },
  ],
};
