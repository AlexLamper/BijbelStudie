import type { Topic } from "./types";

/** /bijbel-over/geloof - "o que a bíblia diz sobre fé", "o que é fé segundo a bíblia". */
export const TOPIC_GELOOF: Topic = {
  slug: "geloof",
  subject: "a fé",
  label: "Fé",
  group: "god-en-geloof",
  description:
    "O que a Bíblia diz sobre fé? O que é fé segundo Hebreus 11, como creram Abraão e Habacuque, e como se relacionam a fé e as boas obras.",
  summary: "O que é a fé, como se recebe e como se relacionam a fé e as obras.",
  answer:
    "Na Bíblia, ter fé é confiar em Deus: acreditar no que ele diz e construir a vida sobre ele. Não é um salto no escuro, é confiança em um Deus que mostrou que se pode contar com ele, sobretudo em Jesus Cristo. Segundo o Novo Testamento, você fica em paz com Deus por essa fé, não pelas boas obras, e uma fé viva aparece no modo de viver.",
  keywords: [
    "o que a bíblia diz sobre fé",
    "o que é fé segundo a bíblia",
    "hebreus 11 1",
    "fé e obras",
    "versículos sobre fé",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "wat-is-geloof",
      heading: "O que a Bíblia entende por fé?",
      body: [
        "A palavra hebraica para crer é parente de “amém”: firmeza, confiabilidade. Crer é apoiar-se em algo sólido. A palavra grega pistis, do Novo Testamento, significa “fé”, e também “confiança” e “fidelidade”.",
        "Por isso a fé sempre tem um conteúdo (o que você crê sobre Deus) e uma relação (em quem você confia). Um sem o outro fica incompleto. Dá para saber as coisas certas sobre Deus sem confiar nele, pois “os demônios também creem”, escreve Tiago (2:19), e dá para “confiar” sem saber em quem.",
      ],
    },
    {
      id: "geloof-oude-testament",
      heading: "A fé no Antigo Testamento",
      body: [
        "Se você acha que a fé começa no Novo Testamento, pense de novo. Paulo constrói o seu ensino sobre a fé a partir de dois textos do Antigo Testamento.",
      ],
      passages: [
        {
          book: "genesis",
          chapter: 15,
          verses: "1-6",
          quote: "E creu ao SENHOR, e contou-lhe por justiça.",
          text: "Abrão recebe uma promessa humanamente impossível: tantos descendentes quanto as estrelas. A única coisa que ele tem é a palavra de Deus, e confia nela. Paulo cita este versículo como o grande exemplo (Romanos 4:3).",
        },
        {
          book: "habakuk",
          chapter: 2,
          verses: "1-4",
          quote: "mas o justo viverá por sua fé.",
          text: "Habacuque vê a injustiça e uma invasão que se aproxima. Ele não recebe uma explicação, só esta promessa. Aqui a fé é agarrar-se a Deus quando você ainda não entende o que ele está fazendo. O Novo Testamento cita este versículo três vezes.",
        },
        {
          book: "daniel",
          chapter: 3,
          verses: "16-18",
          text: "Sadraque, Mesaque e Abede-Nego confiam que Deus pode livrá-los da fornalha de fogo, “e se não” (versículo 18), continuarão fiéis a ele. Fé não é ter certeza de que tudo vai dar certo, é ter certeza de a quem você pertence.",
        },
      ],
    },
    {
      id: "geloof-nieuwe-testament",
      heading: "A fé no Novo Testamento",
      body: [
        "No Novo Testamento, a fé se concentra em Jesus. Os Evangelhos mostram como ela pode ter rostos diferentes: o centurião romano que sabe que basta uma palavra (Mateus 8:5-13), e o pai que clama: “Creio, Senhor! Ajuda-me na minha incredulidade” (Marcos 9:24). Os dois recebem ajuda.",
      ],
      passages: [
        {
          book: "hebreeen",
          chapter: 11,
          verses: "1-6",
          quote: "Ora, a fé é a certeza das coisas que se esperam, e a prova das coisas que não se veem.",
          text: "Isso não descreve uma fé cega, mas uma confiança que dá a você um chão firme sobre aquilo que Deus prometeu. O resto do capítulo mostra como isso se parece: pessoas que se puseram a caminho por causa da palavra de Deus.",
        },
        {
          book: "romeinen",
          chapter: 3,
          verses: "21-28",
          quote: "Concluímos, portanto, que o ser humano é justificado pela fé, independentemente das obras da Lei.",
          text: "Este é o coração da Reforma. Ninguém consegue ficar em paz com Deus à base de méritos. Deus declara as pessoas justas por causa do que Cristo fez, e a fé é a mão vazia que recebe isso.",
        },
        {
          book: "jakobus",
          chapter: 2,
          verses: "14-26",
          quote: "a fé, se não tiver obras, é morta em si mesma.",
          text: "Tiago não contradiz Paulo. Ele fala a pessoas que dizem crer, mas mandam embora um irmão com fome sem lhe dar comida. Paulo diz que você não é salvo pelas obras. Tiago diz que a fé verdadeira nunca fica sem elas.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Ter fé é acreditar em algo sem provas",
      text: "A fé bíblica não é um salto no escuro. Lucas escreveu o seu Evangelho depois de investigar com cuidado (Lucas 1:1-4), e Paulo menciona centenas de testemunhas da ressurreição de Jesus (1 Coríntios 15:3-8). A fé vai além do que você pode provar, mas não vai contra a razão.",
    },
    {
      title: "Uma fé forte significa menos problemas",
      text: "Junto com as vitórias, Hebreus 11 menciona pessoas de fé que foram torturadas e viveram na pobreza (versículos 35-38). A fé não é um seguro contra dificuldades.",
    },
    {
      title: "Primeiro é preciso ter fé suficiente",
      text: "Jesus diz que uma fé como um grão de mostarda já basta (Lucas 17:6). O que importa não é o tamanho da sua fé, mas o tamanho do Deus em quem ela se apoia.",
    },
  ],
  practiceHeading: "Como a fé cresce?",
  practice: [
    {
      title: "Leia as testemunhas",
      text: "Comece por um Evangelho, como Marcos ou João. João escreveu o seu livro com um objetivo: “para que creiais” (João 20:31).",
    },
    {
      title: "Diga isso a Deus com sinceridade",
      text: "A oração do pai em Marcos 9 também pode ser a sua: creio, ajuda-me na minha incredulidade.",
    },
    {
      title: "Faça o que você já sabe",
      text: "A fé cresce quando é praticada. Escolha uma coisa que você sabe que Deus pede e faça nesta semana.",
    },
    {
      title: "Procure companhia",
      text: "Na Bíblia, a fé raramente é vivida sozinha. Uma igreja, um grupo de estudo bíblico ou um amigo com quem ler vão ajudar você a seguir (Hebreus 10:24-25).",
    },
  ],
  faqs: [
    {
      q: "A salvação é pela fé ou pelas obras?",
      a: "Segundo o Novo Testamento: “pela graça sois salvos, por meio da fé” (Efésios 2:8-9). As boas obras não são uma condição, são um resultado: quando Deus aceita você, você começa a viver de outro jeito (Efésios 2:10). Paulo e Tiago destacam cada um um lado da mesma coisa.",
    },
    {
      q: "É possível crer e ainda assim ter dúvidas?",
      a: "Sim. A Bíblia está cheia de pessoas de fé que duvidaram, dos salmistas a Tomé e João Batista. A dúvida não é o contrário da fé; rejeitar Deus de propósito, sim.",
    },
    {
      q: "Como se recebe a fé?",
      a: "“A fé vem pelo ouvir, e o ouvir pela palavra de Deus” (Romanos 10:17). A fé nasce e cresce ao ouvir a palavra de Deus. Ela é um presente de Deus (Efésios 2:8), por isso você pode pedi-la a ele.",
    },
  ],
  relatedTopics: ["twijfel", "genade", "hoop"],
  related: [
    {
      href: "/studies/abraham",
      label: "Estudo: A fé de Abraão",
      description: "De Ur à terra prometida, com Gênesis 15 e Hebreus 11.",
    },
    {
      href: "/bijbelboeken/hebreeen",
      label: "Hebreus",
      description: "Com o capítulo 11, a corrente de testemunhas da fé de Abel até os profetas.",
    },
    {
      href: "/bijbelboeken/jakobus",
      label: "Tiago",
      description: "Sobre uma fé que aparece no que você faz.",
    },
    {
      href: "/studies/daniel",
      label: "Estudo: Daniel - o livro completo",
      description: "Fiéis no exílio, com a fornalha de fogo e a cova dos leões.",
    },
  ],
};
