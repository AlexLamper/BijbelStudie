import type { Guide } from "../../content/guides/types";
import {
  FREE_AI_DAILY_CAP,
  FREE_NOTE_LIMIT,
  ENERGY_NOTE,
} from "../../entitlements";
import { PLANS, euro } from "../../pricing";

/** /bijbelstudie/gratis in Portuguese: free Bible study. */
export const GUIDE_FREE: Guide = {
  slug: "gratis",
  path: "/bijbelstudie/gratis",
  metadataKey: "guideFree",
  h1: "Estudo bíblico grátis: tudo o que você pode fazer sem pagar",
  intro:
    "Um panorama sincero do que você pode usar para estudar a Bíblia sem pagar: traduções, comentários, texto original, estudos guiados e bibliotecas de domínio público.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 9,
  sections: [
    {
      id: "waarom-gratis-kan",
      heading: "Por que tanto material de estudo bíblico é gratuito",
      body: [
        "Há tanta coisa livre por causa do direito autoral. Em muitos países, os direitos terminam setenta anos depois da morte do autor (em alguns o prazo é maior), e então a obra passa para o domínio público: qualquer pessoa pode ler, copiar e publicar. As regras exatas variam de um país para outro.",
        "É uma ótima notícia para o estudo bíblico, porque muito material clássico está nessa situação: o comentário de Matthew Henry, os sermões dos puritanos, os hinos antigos. Atenção: uma tradução moderna de uma obra antiga pode ter direitos próprios.",
        "O que não é gratuito é a maioria das traduções modernas e dos comentários recentes. Eles continuam protegidos, e quando aparecem na internet é com licença. Algumas obras modernas foram liberadas pelos autores, como a Bíblia Livre em português (licença CC BY) e a World English Bible em inglês (domínio público).",
      ],
    },
    {
      id: "gratis-vertalingen",
      heading: "Traduções da Bíblia gratuitas",
      body: [
        "Para estudar, ajuda colocar várias traduções lado a lado. Estas estão disponíveis livremente.",
      ],
      list: [
        {
          title: "Bíblia Livre",
          text: "Tradução em português com licença Creative Commons (CC BY), de uso livre com a devida atribuição. É a tradução padrão no BibleLeap.",
        },
        {
          title: "King James Version (1611)",
          text: "A Bíblia clássica em inglês: formal, marcante e conhecida dos hinos e do culto. Útil para comparar se você sabe inglês.",
        },
        {
          title: "World English Bible",
          text: "De domínio público. Uma revisão em inglês atual baseada na American Standard Version, prática para comparar.",
        },
        {
          title: "Outras traduções históricas",
          text: "Edições antigas de Almeida, a tradução católica do padre Antônio Pereira de Figueiredo e a Tradução Brasileira de 1917 também são antigas o bastante para serem encontradas de graça na internet. Elas ampliam muito o seu material de comparação.",
        },
      ],
      callout:
        "No BibleLeap você pode ler de graça a Bíblia Livre, a King James Version e a World English Bible, e trocar quando quiser.",
    },
    {
      id: "gratis-commentaren",
      heading: "Comentários bíblicos gratuitos",
      body: [
        "Um comentário conta o que você não teria como saber: pano de fundo histórico, paralelos e como outros entenderam a passagem ao longo dos séculos. Estas obras são antigas o bastante para estar em domínio público no idioma original; você as encontra em bibliotecas e arquivos online, sobretudo em inglês. O BibleLeap ainda não traz comentários.",
      ],
      list: [
        {
          title: "As notas da Bíblia de Genebra",
          text: "Notas curtas na margem, da época da Reforma, muitas vezes sobre uma única palavra ou frase. Não são um raciocínio contínuo, mas uma janela para o modo como os primeiros leitores dessa Bíblia eram ensinados.",
        },
        {
          title: "Matthew Henry (1662-1714)",
          text: "O comentário de toda a Bíblia mais conhecido. Acessível, caloroso e muito voltado para a aplicação. Menos indicado para um estudo técnico do texto.",
        },
        {
          title: "João Calvino (1509-1564)",
          text: "Próximo do texto e ao mesmo tempo atento ao leitor, disponível em traduções antigas. Calvino não escreveu sobre todos os livros da Bíblia.",
        },
        {
          title: "Jamieson, Fausset e Brown (1871)",
          text: "Um comentário conciso de toda a Bíblia que presta atenção às palavras do original. Prático quando você quer uma nota curta e precisa.",
        },
      ],
    },
    {
      id: "grondtekst",
      heading: "O texto original, de graça",
      body: [
        "O texto hebraico e grego estar hoje disponível de graça, com análise das palavras, é uma das maiores mudanças no estudo bíblico nas últimas duas décadas. Projetos como o STEPBible oferecem textos totalmente anotados com licença aberta.",
        "Na prática, isso significa que em qualquer versículo você pode ver qual palavra hebraica ou grega está por trás da tradução, qual é a sua forma básica e onde mais ela aparece. Antes isso exigia formação teológica e uma estante cheia de obras de consulta.",
      ],
    },
    {
      id: "gratis-op-bijbelstudie",
      heading: "O que é gratuito no BibleLeap",
      body: [
        "Para ficar claro onde está o limite: isto é exatamente o que a conta gratuita oferece e o que não oferece.",
        "Não há teste grátis: a conta gratuita não tem limite de tempo, e você assina o Pro quando quiser.",
      ],
      list: [
        {
          title: "Grátis: ler a Bíblia",
          text: "A Bíblia Livre, a King James Version e a World English Bible, e você pode trocar quando quiser.",
        },
        {
          title: "Grátis: anotações e destaques",
          text: `Destaques sem limite e ${FREE_NOTE_LIMIT} anotações por conta, somando o site e o aplicativo. Suas respostas nos estudos não contam. Dá para pesquisar nelas e elas estão em todos os seus aparelhos.`,
        },
        {
          title: "Grátis: estudos guiados",
          text: `Estudos prontos sobre personagens, passagens e temas, e um estudo para cada livro da Bíblia. ${ENERGY_NOTE}`,
        },
        {
          title: `Grátis: ${FREE_AI_DAILY_CAP} perguntas de IA por dia`,
          text: `O assistente de IA responde a ${FREE_AI_DAILY_CAP} perguntas por dia sem assinatura.`,
        },
        {
          title: "Grátis: introduções e referências cruzadas",
          text: "Uma introdução a cada livro da Bíblia e as referências cruzadas mais fortes de cada versículo.",
        },
        {
          title: "Pro: texto original, todas as referências cruzadas e mais IA",
          text: `${euro(PLANS.weekly.amountCents)} por semana ou ${euro(PLANS.annual.amountCents)} por ano. Só é preciso se você quiser usar esses recursos; tudo o que está acima continua gratuito.`,
        },
      ],
    },
    {
      id: "externe-bronnen",
      heading: "Recursos gratuitos fora deste site",
      body: [
        "Um panorama sincero também menciona o que você encontra em outros lugares. Estes acervos são gratuitos, confiáveis e valem a visita; boa parte do conteúdo está em inglês.",
      ],
      list: [
        {
          title: "Christian Classics Ethereal Library",
          text: "Uma grande biblioteca online de escritos cristãos clássicos, com muitos comentários e sermões.",
        },
        {
          title: "HathiTrust",
          text: "Livros digitalizados de bibliotecas de pesquisa. As obras em domínio público muitas vezes podem ser lidas por inteiro, o que é útil para a história da igreja.",
        },
        {
          title: "Project Gutenberg e Archive.org",
          text: "Acervos internacionais com uma ampla coleção de teologia em domínio público.",
        },
        {
          title: "STEPBible",
          text: "Dados bíblicos abertos com texto original, análise de palavras e concordância sob uma licença Creative Commons.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Estudo bíblico online é mesmo de graça?",
      a: `Boa parte, sim. Ler a Bíblia em várias traduções, fazer anotações e seguir estudos guiados não custa nada. No BibleLeap você ainda pode perguntar ao assistente de IA ${FREE_AI_DAILY_CAP} vezes por dia e escrever ${FREE_NOTE_LIMIT} anotações. O limite maior de IA, as anotações sem limite, todas as referências cruzadas e o texto original completo fazem parte da assinatura paga Pro.`,
    },
    {
      q: "Que traduções da Bíblia podem ser usadas de graça?",
      a: "Em português, entre outras, a Bíblia Livre (com atribuição), edições antigas de Almeida e a Tradução Brasileira de 1917. Em inglês, a King James Version (com direitos da Coroa no Reino Unido), a World English Bible e a American Standard Version. A maioria das traduções modernas continua protegida e só está disponível com licença.",
    },
    {
      q: "Comentários bíblicos gratuitos são confiáveis?",
      a: "Eles são gratuitos porque os direitos expiraram ou porque o autor os liberou, não porque tenham menos qualidade. Calvino, Matthew Henry e Jamieson, Fausset e Brown são consultados até hoje. Mas são obras do seu tempo: não conhecem as descobertas arqueológicas e textuais posteriores. Leia como um interlocutor bem informado, não como a última palavra.",
    },
    {
      q: "Preciso de uma conta para começar de graça?",
      a: "Sim. A leitura, os estudos, as anotações e o progresso funcionam com uma conta gratuita, porque o seu progresso fica ligado à sua conta. Criar conta leva menos de um minuto.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Estudo bíblico: o guia completo",
      description: "O guia principal com métodos, ferramentas e tropeços.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Estudo bíblico para iniciantes",
      description: "Um plano de trinta dias.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Estudo bíblico online",
      description: "O que funciona melhor no digital do que no papel, e o que não.",
    },
    {
      href: "/abonnement",
      label: "Quanto custa o Pro?",
      description: "O que a assinatura paga inclui e o que continua gratuito.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Métodos de estudo bíblico",
      description: "Seis métodos desenvolvidos, cada um com um exemplo concreto.",
    },
    {
      href: "/bijbelboeken",
      label: "Os 66 livros da Bíblia",
      description: "Uma introdução gratuita a cada livro: autor, data, tema e estrutura.",
    },
    {
      href: "/studies",
      label: "Estudos guiados",
      description: "De graça, lição por lição.",
    },
  ],
};
