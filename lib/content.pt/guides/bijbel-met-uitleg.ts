import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, FREE_CROSS_REFS, PRO_AI_DAILY_CAP } from "../../entitlements";

/**
 * /bijbelstudie/bijbel-met-uitleg in Portuguese.
 *
 * The Portuguese build has no Bible commentary yet (lib/i18n/content.ts). When one
 * is added, this page has to say so. Scripture is quoted from the Bíblia Livre
 * (CC BY) only.
 */
export const GUIDE_EXPLAINED: Guide = {
  slug: "bijbel-met-uitleg",
  path: "/bijbelstudie/bijbel-met-uitleg",
  metadataKey: "guideExplained",
  h1: "Bíblia com explicação: comentário, contexto e texto original",
  intro:
    "Que tipos de explicação existem para a Bíblia, para que serve cada um, como usar um comentário sem que ele substitua a sua própria leitura, e o que você encontra no BibleLeap de graça e com o Pro.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 9,
  sections: [
    {
      id: "wat-is-een-bijbel-met-uitleg",
      heading: "O que é uma Bíblia com explicação?",
      body: [
        "É o texto bíblico acompanhado de algo que ajuda você a entendê-lo. No papel há dois tipos de livro: a Bíblia de estudo, com notas curtas no pé da página, e o comentário bíblico, um livro à parte que trata o texto capítulo por capítulo e muitas vezes versículo por versículo.",
        "Na internet as duas coisas podem se juntar: o texto de um lado e, do outro, ajuda para o mesmo capítulo. Por isso as pessoas procuram uma Bíblia com explicação online: não para ler outra coisa que não seja a Bíblia, mas para não empacar na leitura.",
        "Vale não esquecer uma distinção. Uma tradução tenta transmitir o que está escrito; uma explicação diz o que alguém acha que aquilo significa. Os tradutores também tomam decisões, mas um comentário é obra de alguém que estudou o texto por muito tempo, com o seu conhecimento, a sua época e as suas convicções. Isso não tira o seu valor, mas pede cuidado no uso.",
      ],
    },
    {
      id: "soorten-uitleg",
      heading: "Cinco tipos de explicação e para que serve cada um",
      body: [
        "“Uma Bíblia com explicação” pode significar cinco coisas diferentes. Cada uma responde a um tipo de pergunta, e se você sabe de qual precisa, encontra mais depressa.",
      ],
      list: [
        {
          title: "Notas de uma Bíblia de estudo",
          text: "Notas curtas sobre um versículo: o que significa um termo, quanto valia um talento, onde ficava um lugar, que outro texto é citado. Ótimas para vencer um obstáculo sem quebrar o ritmo da leitura. O limite é o espaço: em duas linhas não cabem as várias interpretações, então normalmente você recebe uma só.",
        },
        {
          title: "Comentários versículo por versículo",
          text: "Uma explicação contínua de um livro inteiro da Bíblia. Aqui está o que uma Bíblia de estudo precisa pular: por que uma frase é construída assim, como a passagem foi lida ao longo dos séculos e o que significa para quem lê hoje. A melhor ferramenta para uma passagem que você quer realmente trabalhar.",
        },
        {
          title: "Introduções a cada livro",
          text: "Quem escreveu o livro, quando, para quem e por quê, e como ele está organizado? É o tipo de explicação mais subestimado. Muitos mal-entendidos não vêm de um versículo difícil, mas de não saber em que parte do livro você está.",
        },
        {
          title: "Referências cruzadas",
          text: "A forma mais antiga de explicação: comparar a Escritura com a Escritura. Uma referência cruzada mostra onde mais aparece a mesma palavra, imagem ou promessa. Muitas vezes a própria Bíblia explica uma passagem difícil, se você sabe onde olhar.",
        },
        {
          title: "O texto original",
          text: "A palavra hebraica ou grega por trás da tradução, com um número que permite seguir essa mesma palavra por toda a Bíblia. Não é preciso saber a língua para ver que duas palavras diferentes em português traduzem a mesma original, ou o contrário.",
        },
      ],
    },
    {
      id: "soorten-commentaren",
      heading: "Nem todo comentário faz a mesma coisa",
      body: [
        "Entre os comentários há outra distinção que decide se um deles ajuda ou frustra você. Em linhas gerais, há os devocionais, que explicam o texto pensando na fé e na vida, e os exegéticos, que perguntam sobretudo o que o texto diz e por quê: gramática, contexto, coerência.",
        "Matthew Henry é o exemplo mais conhecido do primeiro tipo: caloroso, narrativo e sempre voltado para a aplicação. João Calvino combina os dois: preciso com o texto, mas sempre pensando no leitor. Jamieson, Fausset e Brown escrevem de forma breve e prestam muita atenção às palavras. As notas da Bíblia de Genebra são as mais curtas de todas: uma ou duas linhas na margem.",
        "Tenha em mente duas coisas com qualquer comentário. Ele é filho do seu tempo: quem escreveu há séculos não conhecia as descobertas posteriores. E todo intérprete pertence a uma tradição. Isso não é problema, desde que você saiba qual.",
      ],
      callout:
        "Para uma passagem importante, leia dois comentários de tipos diferentes. Onde eles concordam, você pisa em terreno firme. Onde divergem costuma estar a pergunta que faz o seu estudo avançar.",
    },
    {
      id: "eerst-zelf-lezen",
      heading: "Usar explicações sem pular a sua própria leitura",
      body: [
        "O maior risco não é uma explicação estar errada, é você lê-la cedo demais. Se abre primeiro o comentário, olha o texto com os olhos do intérprete e só vê o que ele já viu. As suas próprias perguntas nem chegam a surgir.",
        "Os de Bereia, em Atos 17, são elogiados porque não aceitaram sem mais o ensino de Paulo: eles receberam a palavra “examinando a cada dia as escrituras, para ver se estas coisas eram assim” (Atos 17:11, Bíblia Livre). Leia toda explicação com essa atitude, também as boas. Estes seis passos ajudam.",
      ],
      steps: [
        {
          title: "Leia a passagem duas vezes sem explicação",
          text: "Uma para captar o todo e outra devagar. Anote o que chamar a sua atenção, mesmo sem saber por quê.",
        },
        {
          title: "Escreva as suas perguntas",
          text: "Que palavra é estranha, que transição não se encaixa, o que você não entende? Três perguntas bastam. Este é o passo que faz diferença: agora você vai ao comentário com um objetivo.",
        },
        {
          title: "Leia a introdução ao livro",
          text: "Uma vez por livro, não a cada capítulo. Se você sabe para quem Paulo escreve e por quê, já tem meia explicação.",
        },
        {
          title: "Abra um comentário com um propósito",
          text: "Procure respostas para as suas perguntas. Leia também o resto, mas com as perguntas ao lado: o que o comentário responde e o que ele deixa passar?",
        },
        {
          title: "Confronte a explicação com o texto",
          text: "Diante de cada afirmação, pergunte: onde diz isso? Uma explicação que você não encontra na própria passagem é uma opinião, não uma explicação.",
        },
        {
          title: "Escreva uma frase",
          text: "O que você enxerga agora que antes não enxergava? Isso é o que a explicação lhe deu e o que você ainda vai lembrar na semana que vem.",
        },
      ],
      callout:
        "Regra prática: primeiro o texto, depois as suas perguntas e a explicação por último. Se você inverte a ordem, aprende o que o intérprete pensa, não o que o texto diz.",
    },
    {
      id: "voorbeeld-johannes-1",
      heading: "Exemplo: João 1:1 em cinco camadas",
      body: [
        "Dá para ver em um único versículo como os tipos de explicação se completam. A Bíblia Livre traduz assim João 1:1: “No princípio era a Palavra, e a Palavra estava junto de Deus, e a Palavra era Deus.”",
      ],
      list: [
        {
          title: "Ler por conta própria",
          text: "“A Palavra” volta três vezes, e a frase sobe como uma escada: a Palavra era, estava junto de Deus, era Deus. A sua pergunta: por que João chama Jesus de “a Palavra” e por que não começa pelo nascimento, como Mateus e Lucas?",
        },
        {
          title: "Referências cruzadas",
          text: "As primeiras palavras são as de Gênesis 1:1: João começa o seu Evangelho onde a Bíblia começa. Em Gênesis 1 Deus cria falando, e o Salmo 33:6 resume: “Pela palavra do SENHOR foram feitos os céus” (Bíblia Livre).",
        },
        {
          title: "Texto original",
          text: "“Palavra” é o grego logos: o termo comum para algo dito ou escrito, mas também para a razão. Um leitor judeu pensaria na palavra criadora de Deus; um leitor grego, na ordem que está por trás do mundo. João escolhe uma palavra que dizia algo aos dois.",
        },
        {
          title: "Introdução ao livro",
          text: "No fim, o próprio João diz por que escreveu: para que o leitor creia que Jesus é o Cristo, o Filho de Deus, e crendo tenha vida (João 20:31). O versículo 1 é o primeiro passo: antes de a narrativa começar, João diz quem é Jesus.",
        },
        {
          title: "Comentário",
          text: "Um comentário reúne esses fios e aponta o que você poderia deixar passar: o versículo distingue a Palavra de Deus (“junto de Deus”) e ao mesmo tempo diz que a Palavra é Deus. Desde o começo a igreja confessa aqui a divindade de Cristo, de quem o versículo 14 diz: “E aquela Palavra se fez carne”.",
        },
      ],
      callout:
        "Nenhuma dessas cinco camadas dá sozinha o quadro completo. Juntas, e nesta ordem, sim.",
    },
    {
      id: "uitleg-op-bijbelstudie",
      heading: "O que o BibleLeap oferece ao lado do texto",
      body: [
        "No BibleLeap o texto e a ajuda ficam lado a lado: de um lado o capítulo; do outro, referências cruzadas, texto original, informações sobre o livro, as suas anotações e um assistente de IA. No celular você alterna entre os dois. Veja o que é gratuito e o que é do Pro.",
      ],
      list: [
        {
          title: "Grátis: as traduções",
          text: "A Bíblia Livre, a King James Version e a World English Bible.",
        },
        {
          title: "Grátis: introduções a todos os livros",
          text: "Para cada um dos 66 livros, uma página com autor, data, tema, estrutura, versículos-chave e perguntas de estudo. Não precisa de conta.",
        },
        {
          title: "Grátis: as referências cruzadas mais fortes",
          text: `Para cada versículo, as ${FREE_CROSS_REFS} referências mais fortes a passagens relacionadas. Com o Pro você vê todas.`,
        },
        {
          title: "Grátis: estudos guiados",
          text: "Lições em que o texto, o contexto e as perguntas já estão preparados.",
        },
        {
          title: "Pro: todas as referências cruzadas",
          text: "A lista completa de cada versículo, não só as passagens mais fortes.",
        },
        {
          title: "Pro: o texto original completo",
          text: "Hebraico ou grego de cada versículo, com transliteração, um significado breve e o número de Strong. Sem assinatura você vê o primeiro versículo de cada capítulo.",
        },
        {
          title: `Assistente de IA: ${FREE_AI_DAILY_CAP} perguntas por dia de graça, ${PRO_AI_DAILY_CAP} com o Pro`,
          text: "Prático para “o que significa esta palavra” ou “onde mais isso aparece”. Trate a resposta como a de um interlocutor instruído e confira com o texto.",
        },
      ],
      callout:
        "O que o BibleLeap ainda não tem: comentários bíblicos nem as notas das Bíblias de estudo modernas. Para isso, tenha por perto uma Bíblia de estudo impressa ou um comentário.",
    },
  ],
  faqs: [
    {
      q: "Onde posso ler a Bíblia com explicação online?",
      a: "No BibleLeap você encontra, ao lado do texto bíblico, referências cruzadas, texto original, informações sobre o livro e um assistente de IA, e cada um dos 66 livros tem a sua introdução com perguntas de estudo. Ele ainda não traz comentários bíblicos; para isso você precisa de uma Bíblia de estudo ou de um comentário.",
    },
    {
      q: "Qual é a diferença entre uma Bíblia de estudo e um comentário?",
      a: "Uma Bíblia de estudo é uma Bíblia com notas curtas: termos, lugares, medidas e referências. Um comentário trata um livro da Bíblia de forma contínua, muitas vezes versículo por versículo, com espaço para contexto, comparação de posições e aplicação. A primeira ajuda você a continuar lendo; o segundo, a parar.",
    },
    {
      q: "Que comentário é bom para quem está começando?",
      a: "Um que siga o texto em linguagem clara e não pule a aplicação, como o de Matthew Henry. Um comentário exegético rende mais quando você já tem perguntas sobre a estrutura ou o texto original. Leia a introdução ao livro antes do comentário.",
    },
    {
      q: "Dá para confiar sem mais nas explicações da Bíblia?",
      a: "Explicar é obra humana; o que importa é o texto. Um bom comentário é um guia confiável, mas não a meta final. Confronte cada explicação com o texto, leia dois comentários de tipos diferentes nas passagens importantes e seja especialmente crítico com o que você não encontrar na própria passagem.",
    },
  ],
  related: [
    {
      href: "/bijbelboeken",
      label: "Os 66 livros da Bíblia",
      description: "Uma introdução a cada livro: autor, data, estrutura e perguntas de estudo.",
    },
    {
      href: "/bijbelboeken/johannes",
      label: "O Evangelho de João",
      description: "Estrutura, versículos-chave e perguntas para o exemplo deste guia.",
    },
    {
      href: "/bijbelboeken/romeinen",
      label: "A carta aos Romanos",
      description: "Um raciocínio denso em que uma introdução e um comentário ajudam muito.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Perguntas e respostas de estudo bíblico",
      description: "O que perguntar antes de abrir um comentário, desenvolvido com três textos.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Métodos de estudo bíblico",
      description: "Seis métodos desenvolvidos, cada um com um exemplo concreto.",
    },
    {
      href: "/studies",
      label: "Estudos guiados",
      description: "Lições com o texto e o contexto já preparados.",
    },
    {
      href: "/abonnement",
      label: "O que o Pro inclui?",
      description: "Que recursos fazem parte da assinatura e quanto custa.",
    },
  ],
};
