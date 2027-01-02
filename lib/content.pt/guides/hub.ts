import type { Guide } from "../../content/guides/types";

/** /bijbelstudie in Portuguese - the main page on Bible study. */
export const GUIDE_HUB: Guide = {
  slug: "",
  path: "/bijbelstudie",
  metadataKey: "guideHub",
  h1: "Estudo bíblico: o guia completo",
  intro:
    "O que é estudo bíblico, em que ele difere da leitura, que métodos existem e como começar hoje, sem conhecimento prévio nem diploma de teologia.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 12,
  sections: [
    {
      id: "wat-is-bijbelstudie",
      heading: "O que é estudo bíblico?",
      body: [
        "Estudar a Bíblia é olhar de perto uma passagem para entender o que ela diz, o que significou para quem a ouviu primeiro e o que significa hoje. O que o diferencia da leitura é o ritmo e as perguntas. Na leitura, você avança pelo texto; no estudo, você para, volta, compara e anota o que encontra.",
        "Parece mais difícil do que é. O estudo bíblico não exige diploma de teologia nem saber hebraico ou grego. O que ele pede sobretudo é tempo, um método constante e disposição para deixar que o que o texto realmente diz corrija a sua primeira impressão.",
        "Quase todos os métodos usam os mesmos três passos: primeiro observar (o que diz?), depois interpretar (o que significa?) e então aplicar (o que vou fazer com isso?). A ordem importa. Se você começa pelo terceiro passo, coloca a sua própria situação dentro do texto e acaba ouvindo exatamente o que já pensava.",
      ],
      callout:
        "Ler a Bíblia leva você através da Bíblia. Estudá-la deixa a Bíblia discordar de você.",
    },
    {
      id: "verschil-lezen-studeren",
      heading: "Ler ou estudar: o que escolher?",
      body: [
        "Você precisa dos dois, e eles fazem coisas diferentes. Ler direto dá a visão do conjunto: você vê como a história corre de Gênesis a Apocalipse e como uns livros respondem a outros. Estudar dá profundidade: você vê por que um autor escolheu justamente essa palavra e o que já vinha sendo preparado três capítulos antes.",
        "Uma combinação que funciona para a maioria é ler direto para ter o panorama, mais uma passagem por semana que você realmente trabalha a fundo. Assim você não perde o conjunto de vista e ainda chega ao fundo de alguma coisa.",
      ],
      list: [
        {
          title: "Leia direto se",
          text: "ainda falta a visão do conjunto, você nunca leu certo livro da Bíblia ou percebe que sempre volta aos mesmos capítulos conhecidos.",
        },
        {
          title: "Estude se",
          text: "você esbarra em uma passagem que não entende, uma pergunta não sai da cabeça ou conhece um texto tão bem que já não o escuta.",
        },
      ],
    },
    {
      id: "methoden",
      heading: "Seis métodos em resumo",
      body: [
        "Não existe um único jeito certo. Existem métodos que mostraram o seu valor por gerações, e cada um responde a um tipo diferente de pergunta. Qual escolher depende do que você quer saber.",
      ],
      list: [
        {
          title: "Estudo indutivo",
          text: "Observar, interpretar e aplicar, nessa ordem, sobre uma passagem. O método mais seguro se você não quer que o texto apenas confirme a sua opinião.",
        },
        {
          title: "Análise versículo por versículo",
          text: "Percorrer um versículo ou uma passagem curta palavra por palavra. É lento, e justamente por isso funciona com textos densos como as cartas de Paulo.",
        },
        {
          title: "Estudo temático",
          text: "Seguir um tema (oração, perdão, justiça) por toda a Bíblia. O caminho mais rápido para um panorama amplo, com o maior risco de escolher só o que convém.",
        },
        {
          title: "Estudo de personagens",
          text: "Acompanhar a vida de uma pessoa: Abraão, Rute, Davi, Pedro. Concreto, contado como história e fácil de manter.",
        },
        {
          title: "Estudo de um livro",
          text: "Um livro da Bíblia do começo ao fim, prestando atenção à estrutura e ao propósito. O método mais completo e o que mais pede tempo.",
        },
        {
          title: "Estudo de palavras",
          text: "Seguir uma palavra hebraica ou grega pela Escritura. Exige algumas ferramentas, mas muitas vezes é o que mais ilumina por hora de trabalho.",
        },
      ],
      callout:
        "Cada método está desenvolvido com um exemplo na página sobre métodos de estudo bíblico.",
    },
    {
      id: "hulpmiddelen",
      heading: "De que ferramentas você precisa?",
      body: [
        "No fundo, o estudo bíblico só precisa de três coisas: uma boa tradução, algo onde escrever e tempo. Todo o resto é extra, não requisito.",
        "Mesmo assim, cada uma das ferramentas a seguir ajuda a responder certo tipo de pergunta. Muitas estão hoje de graça na internet, o que não acontecia não faz muito tempo.",
      ],
      list: [
        {
          title: "Várias traduções",
          text: "Duas traduções lado a lado mostram logo onde os tradutores precisaram escolher. É aí que costuma estar a pergunta interessante.",
        },
        {
          title: "Um comentário bíblico",
          text: "Alguém que estudou a passagem durante anos conta o que você não teria como saber: contexto histórico, paralelos, tradições de interpretação.",
        },
        {
          title: "O texto original",
          text: "A palavra hebraica ou grega que está por trás da tradução. Não é preciso saber a língua para ver que a mesma palavra em português pode corresponder a duas originais diferentes.",
        },
        {
          title: "Uma concordância ou um buscador",
          text: "Indispensável para estudos temáticos e de palavras: onde mais essa palavra aparece?",
        },
        {
          title: "Anotações",
          text: "O que você não escreve se perde em duas semanas. Anotações por capítulo que possam ser pesquisadas transformam o seu próprio estudo, depois de um ano, em mais uma ferramenta.",
        },
      ],
    },
    {
      id: "bijbelstudie-app",
      heading: "Estudo bíblico com o BibleLeap",
      body: [
        "O BibleLeap reúne muito disso em um só lugar: a Bíblia Livre, a King James Version e a World English Bible, referências cruzadas dos versículos, o texto original hebraico e grego palavra por palavra e anotações que ficam junto do capítulo. O BibleLeap ainda não traz comentários bíblicos.",
        "Se você prefere não escolher a passagem por conta própria, siga um estudo guiado. Cada lição tem seis passos fixos: da introdução e do contexto bíblico, passando pela leitura, até aprofundar, quiz e aplicação. A leitura da Bíblia e os estudos guiados são gratuitos; o texto original completo e todas as referências cruzadas fazem parte do Pro.",
      ],
    },
    {
      id: "stappenplan",
      heading: "Seu primeiro estudo bíblico, passo a passo",
      body: [
        "Se você quer começar hoje e não sabe por onde: pegue Marcos 1. Curto, ágil, e em meia hora você já terá algo nas mãos.",
      ],
      steps: [
        {
          title: "Leia o capítulo inteiro de uma vez",
          text: "Sem caneta nem comentário. Só para ouvir o que diz e como flui.",
        },
        {
          title: "Leia de novo e anote o que chama a atenção",
          text: "Repetições, contrastes, nomes, lugares, indicações de tempo, palavras que você não entende. Sem conclusões por enquanto.",
        },
        {
          title: "Faça perguntas às suas anotações",
          text: "Por que isso está aqui? O que vem antes? Para quem foi escrito? Anote as perguntas, também as que você não sabe responder.",
        },
        {
          title: "Procure respostas",
          text: "Compare uma segunda tradução, leia um comentário sobre os versículos em que você travou e veja onde mais a mesma palavra aparece.",
        },
        {
          title: "Resuma em uma frase",
          text: "De que trata esta passagem? Se não cabe em uma frase, você ainda não está com isso claro.",
        },
        {
          title: "Escreva uma aplicação concreta",
          text: "Não “preciso confiar mais”, mas algo que você possa conferir daqui a uma semana: aconteceu ou não?",
        },
      ],
    },
    {
      id: "valkuilen",
      heading: "Cinco tropeços",
      body: [
        "A maioria dos erros no estudo da Bíblia não tem nada de estranho. Quase todos nós os cometemos, e com um pouco de atenção dá para evitá-los.",
      ],
      list: [
        {
          title: "Tirar um versículo do contexto",
          text: "Um texto nunca significa algo que não possa significar no seu contexto. Leia sempre pelo menos o parágrafo em volta.",
        },
        {
          title: "Começar pela aplicação",
          text: "Se você decide primeiro qual deve ser a lição, com certeza vai encontrá-la. A observação vem antes.",
        },
        {
          title: "Ler uma descrição como promessa",
          text: "A Bíblia descreve muitas coisas que não ordena. Davi ter feito algo não significa que isso seja aprovado.",
        },
        {
          title: "Ler só o que confirma a sua posição",
          text: "Em um estudo temático é tentador pular os textos que não se encaixam. Justamente esses são os interessantes.",
        },
        {
          title: "Nunca consultar ninguém",
          text: "É pouco provável que em dois mil anos você seja o primeiro a notar alguma coisa. Um comentário ou um grupo de estudo não são sinal de fraqueza.",
        },
      ],
    },
    {
      id: "alleen-of-samen",
      heading: "Sozinho ou em grupo?",
      body: [
        "O estudo pessoal e o em grupo se corrigem mutuamente. Sozinho você vai mais fundo e no seu ritmo. Em grupo você descobre o que tinha passado despercebido e precisa colocar em palavras o que pensa, e muitas vezes é aí que aparece pela primeira vez se você entendeu mesmo.",
        "Um grupo costuma funcionar melhor quando todos preparam a mesma passagem em casa e o encontro gira em torno das perguntas que surgiram. Um encontro em que uma pessoa explica e as outras ouvem é um sermão com as cadeiras em círculo.",
      ],
    },
  ],
  faqs: [
    {
      q: "Qual é a diferença entre ler e estudar a Bíblia?",
      a: "Ler avança pelo texto para ter a visão do conjunto; estudar para em uma passagem para entender o que diz, o que significou e o que significa hoje. Os dois se completam: leia direto para o panorama e, além disso, pegue toda semana uma passagem para trabalhar a fundo.",
    },
    {
      q: "Preciso saber teologia para estudar a Bíblia?",
      a: "Não. Uma boa tradução, algo onde escrever e um método constante bastam para começar. Ferramentas como comentários e o texto original ajudam a responder certas perguntas, mas você não precisa delas para dar a partida.",
    },
    {
      q: "Qual é a melhor tradução da Bíblia para estudar?",
      a: "Para estudar, é mais útil colocar duas traduções lado a lado do que escolher uma só como a melhor. Uma tradução próxima do original deixa ver a estrutura; uma mais livre ajuda a seguir o fio. Onde elas diferem costuma estar a pergunta interessante.",
    },
    {
      q: "Quanto tempo leva um estudo bíblico?",
      a: "Um estudo proveitoso de um capítulo leva entre trinta e sessenta minutos. Vinte minutos, três vezes por semana, levam você mais longe em um ano do que uma sessão longa que não se sustenta depois de três semanas.",
    },
    {
      q: "Por onde começo se nunca estudei a Bíblia?",
      a: "Por um Evangelho, por exemplo Marcos: o mais curto e de leitura rápida. Não comece por Levítico nem por Apocalipse. O guia de estudo bíblico para iniciantes desenvolve isso em um plano de leitura de trinta dias, com um capítulo e uma pergunta por dia.",
    },
  ],
  related: [
    {
      href: "/",
      label: "BibleLeap: na internet e no aplicativo",
      description: "Leitura, texto original, referências cruzadas e estudos guiados em um só lugar.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Métodos de estudo bíblico",
      description: "Seis métodos desenvolvidos, cada um com um exemplo concreto.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Estudo bíblico para iniciantes",
      description: "Por onde começar e um plano de leitura de trinta dias com uma pergunta por dia.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Estudo bíblico online",
      description: "O que funciona melhor no digital do que no papel, e o que não.",
    },
    {
      href: "/bijbelstudie/gratis",
      label: "Estudo bíblico grátis",
      description: "Os recursos gratuitos em resumo.",
    },
    {
      href: "/bijbelstudie/ai-assistent",
      label: "Assistente bíblico com IA",
      description: "Que perguntas fazer e com o que ter cuidado.",
    },
    {
      href: "/bijbelboeken",
      label: "Os 66 livros da Bíblia em ordem",
      description: "Autor, data, tema e estrutura de cada livro.",
    },
    {
      href: "/studies",
      label: "Estudos guiados",
      description: "Estudos prontos sobre personagens, temas e livros da Bíblia.",
    },
    {
      href: "/studies/paulus",
      label: "Estudo: Paulo",
      description: "Um estudo de personagem em seis lições, de Damasco até a última carta.",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Estudo: Fé na tempestade",
      description: "Quatro passagens sobre confiança colocadas lado a lado: um estudo temático desenvolvido.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Bíblia com explicação",
      description: "Comentário, contexto e texto original ao lado da passagem, e como usá-los.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Perguntas e respostas de estudo bíblico",
      description: "Observar, interpretar e aplicar, desenvolvido com três passagens conhecidas.",
    },
    {
      href: "/bijbel-over",
      label: "O que a Bíblia diz sobre ...?",
      description: "Medo, perdão, oração, luto e mais: as passagens principais de cada tema.",
    },
  ],
};
