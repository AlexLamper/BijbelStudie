import type { Topic } from "./types";

/** /bijbel-over/zorgen - "o que a bíblia diz sobre preocupação", "não andeis ansiosos". */
export const TOPIC_ZORGEN: Topic = {
  slug: "zorgen",
  subject: "as preocupações",
  label: "Preocupações",
  group: "moeilijke-tijden",
  description:
    "O que a Bíblia diz sobre preocupações? O que Jesus diz do amanhã, por que você pode lançar a sua ansiedade sobre Deus e por que planejar é bom.",
  summary: "O que Jesus diz sobre o amanhã e por que você pode lançar seus fardos sobre Deus.",
  answer:
    "A Bíblia leva as preocupações a sério, mas convida você a deixá-las nas mãos de Deus: “lançando sobre ele toda a vossa ansiedade; porque ele tem cuidado de vós” (1 Pedro 5:7). Jesus diz que se preocupar com o amanhã não prolonga a vida e que o Pai sabe do que você precisa. Não é um convite ao desleixo, e sim à confiança: faça o que hoje pede e deixe o resto com Deus.",
  keywords: [
    "o que a bíblia diz sobre preocupação",
    "não se preocupe bíblia",
    "pensar demais bíblia",
    "versículos para preocupação",
    "mateus 6 34",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "zorgen-oude-testament",
      heading: "As preocupações no Antigo Testamento",
      body: [
        "O Antigo Testamento conhece todo tipo de preocupação: o pão, os filhos, os inimigos, o futuro. A lição que volta sempre é que Deus provê dia a dia, nem sempre como reserva, mas o necessário.",
      ],
      passages: [
        {
          book: "exodus",
          chapter: 16,
          verses: "13-21",
          text: "No deserto, Deus dá o maná a cada manhã, o suficiente para um dia. Quem guardava mais o encontrava estragado na manhã seguinte (versículo 20). Israel precisava aprender que o cuidado de Deus não está na despensa, mas nele. Jesus retoma isso em “O pão nosso de cada dia nos dá hoje”.",
        },
        {
          book: "psalmen",
          chapter: 55,
          verses: "22",
          quote: "Entrega tuas preocupações ao SENHOR, e ele te sustentará",
          text: "Davi escreve isso depois de ser traído por um amigo de confiança (versículos 12-14). Não é um conselho fácil de quem não tem preocupações, é uma decisão tomada em plena dor.",
        },
        {
          book: "psalmen",
          chapter: 127,
          verses: "1-2",
          quote: "Se o SENHOR não estiver edificando a casa, em vão trabalham nela seus construtores",
          text: "Trabalhar duro não é errado, mas o versículo 2 diz que é inútil levantar de madrugada e descansar tarde por preocupação: Deus dá sono a quem ele ama.",
        },
        {
          book: "spreuken",
          chapter: 12,
          verses: "25",
          quote: "A ansiedade no coração do homem o abate; mas uma boa palavra o alegra.",
          text: "Uma observação muito realista: a preocupação puxa você para baixo, e uma palavra gentil de alguém pode levantar. Mais um motivo para dividir as preocupações com alguém.",
        },
      ],
    },
    {
      id: "jezus-over-zorgen",
      heading: "Jesus e os apóstolos sobre as preocupações",
      body: [
        "No Sermão do Monte, Jesus fala bastante sobre preocupações (Mateus 6:25-34). A palavra grega que ele usa aparece também com Marta, que está preocupada e perturbada “com muitas coisas”. Ela descreve uma mente puxada para todos os lados.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 6,
          verses: "25-34",
          quote: "Não andeis, pois, ansiosos pelo dia de amanhã, porque o amanhã cuidará de si mesmo. Basta a cada dia o seu mal.",
          text: "Jesus aponta para as aves e os lírios: Deus cuida deles, e você vale mais. O argumento não é “não é para tanto”, é “você tem um Pai”. O centro está no versículo 33: busque primeiro o reino de Deus, e “todas estas coisas vos serão acrescentadas”.",
        },
        {
          book: "lukas",
          chapter: 10,
          verses: "38-42",
          quote: "Marta, Marta, tu és preocupada com muitas coisas, e perturbada por elas; Mas somente uma coisa é necessária.",
          text: "Marta está fazendo algo bom, sendo hospitaleira, mas acaba sobrecarregada e irritada com a irmã. Jesus não a corrige por servir, e sim pela inquietação. Maria, que ouve aos seus pés, escolheu “a parte boa”.",
        },
        {
          book: "filippenzen",
          chapter: 4,
          verses: "6-7",
          quote: "Não estejais ansiosos por coisa alguma; mas em tudo, por meio de orações e súplicas com ações de gratidão, sejam os vossos pedidos conhecidos por Deus",
          text: "Paulo está preso e não sabe se vai sobreviver. Mesmo assim, transforma a preocupação em oração e acrescenta a gratidão. A promessa não é que a situação mude logo, mas que “a paz de Deus” vai guardar o seu coração.",
        },
        {
          book: "1-petrus",
          chapter: 5,
          verses: "6-7",
          quote: "lançando sobre ele toda a vossa ansiedade; porque ele tem cuidado de vós.",
          text: "Lançar é um verbo ativo: você faz algo com a sua preocupação. Pedro liga isso à humildade (versículo 6): reconhecer que não precisa carregar tudo sozinho.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Não se deve preocupar com nada",
      text: "Paulo escreve que a cada dia lhe vêm “preocupações de todas as igrejas” (2 Coríntios 11:28), e elogia Timóteo por se importar sinceramente com os outros (Filipenses 2:20). Cuidar das pessoas é bom. Jesus alerta contra a preocupação que paralisa e deixa Deus fora do quadro.",
    },
    {
      title: "Não se preocupar significa não planejar",
      text: "No Egito, José armazenou mantimentos para sete anos de fome (Gênesis 41), e Provérbios elogia a formiga que junta o seu alimento no verão (Provérbios 6:6-8). Planejar é sábio; o que Jesus rejeita é viver como se tudo dependesse dos seus planos.",
    },
    {
      title: "Se você ainda se preocupa, não confia o bastante em Deus",
      text: "As preocupações vêm sozinhas; confiança é o que você faz com elas. O convite para “lançar” os fardos sobre Deus já pressupõe que você os tem. É algo que se pratica de novo a cada dia.",
    },
  ],
  practiceHeading: "Como soltar as preocupações?",
  practice: [
    {
      title: "Escreva as preocupações",
      text: "Faça duas colunas: o que você pode fazer hoje e o que não está nas suas mãos. Faça o primeiro e transforme o segundo em oração.",
    },
    {
      title: "Ore com gratidão",
      text: "Leve Filipenses 4:6 a sério: a cada preocupação, mencione também algo pelo qual você agradece a Deus. Não muda a situação, mas muda o seu olhar.",
    },
    {
      title: "Viva um dia de cada vez",
      text: "“Basta a cada dia o seu mal.” Não pergunte como vai atravessar o próximo ano, e sim o que o dia de hoje pede de você.",
    },
    {
      title: "Divida a preocupação",
      text: "Provérbios 12:25 diz que uma boa palavra alegra o coração. Conte a alguém o que inquieta você e deixe que ajude.",
    },
  ],
  careNote:
    "As preocupações não deixam você dormir ou tomam conta dos seus dias? Fale com um médico. Se são problemas de dinheiro, há serviços gratuitos de orientação sobre dívidas, como o Procon, e em muitas igrejas há pessoas que podem ajudar você a pensar.",
  faqs: [
    {
      q: "O que Jesus diz sobre preocupação?",
      a: "Em Mateus 6:25-34, Jesus diz que não é preciso se preocupar com comida, bebida e roupa, porque o Pai celestial sabe do que você precisa. Ele aponta para as aves e os lírios e diz: busque primeiro o reino de Deus. E conclui: “Basta a cada dia o seu mal”.",
    },
    {
      q: "Preocupar-se é pecado?",
      a: "A Bíblia não chama a preocupação de pecado sem mais, mas nos chama a soltá-la. As palavras de Jesus são um convite, não uma bronca: o seu Pai cuida de você. Vira um problema quando a preocupação ocupa o lugar de Deus e passa a dirigir a sua vida.",
    },
    {
      q: "Que versículo ajuda quando se pensa demais?",
      a: "Os mais lidos são Mateus 6:34, Filipenses 4:6-7, 1 Pedro 5:7 e o Salmo 55:22. O Salmo 94:19 também é muito forte: “Quando minhas preocupações se multiplicavam dentro de mim, teus consolos confortaram a minha alma.”",
    },
  ],
  relatedTopics: ["angst", "gebed", "vrede"],
  related: [
    {
      href: "/studies/bergrede",
      label: "Estudo: O Sermão do Monte",
      description: "Com uma lição sobre Mateus 6: “não andeis ansiosos pelo dia de amanhã”.",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Estudo: Fé na tempestade",
      description: "Com Filipenses 4 sobre a paz que excede todo entendimento.",
    },
    {
      href: "/bijbelboeken/filippenzen",
      label: "Filipenses",
      description: "A carta de Paulo na prisão sobre alegria e paz.",
    },
  ],
};
