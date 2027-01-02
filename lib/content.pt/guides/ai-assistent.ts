import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, PRO_AI_DAILY_CAP } from "../../entitlements";

/** /bijbelstudie/ai-assistent in Portuguese. */
export const GUIDE_ASSISTANT: Guide = {
  slug: "ai-assistent",
  path: "/bijbelstudie/ai-assistent",
  metadataKey: "guideAssistant",
  h1: "Assistente bíblico com IA: faça perguntas sobre a Bíblia",
  intro:
    "Um assistente bíblico com IA responde às suas perguntas sobre uma passagem durante a leitura. Veja o que ele faz bem, que perguntas funcionam e como conferir uma resposta.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 5,
  sections: [
    {
      id: "wat-is-het",
      heading: "O que é um assistente bíblico com IA?",
      body: [
        "Um assistente bíblico com IA é um programa de conversa que responde a perguntas sobre a Bíblia em linguagem simples. Você digita uma pergunta, como “quem eram os fariseus?”, e em poucos segundos recebe uma explicação com referências a versículos.",
        "O assistente do BibleLeap sabe qual capítulo está aberto. Assim você não precisa explicar antes onde está: pergunte “o que ele quer dizer com este versículo?” e a resposta trata do texto que está na sua frente. Ele apoia as respostas em versículos e só responde a perguntas sobre a Bíblia, a história bíblica, a teologia e a vida de fé.",
      ],
    },
    {
      id: "welke-vragen",
      heading: "Que perguntas dá para fazer?",
      body: [
        "Um assistente é mais forte no pano de fundo: coisas que os primeiros leitores sabiam e você não. Estas são as perguntas que mais ajudam.",
      ],
      list: [
        {
          title: "Palavras e termos",
          text: "“O que é um publicano?” ou “O que significa reconciliação em Romanos 5?” Você não precisa interromper a leitura para procurar.",
        },
        {
          title: "Pessoas e lugares",
          text: "“Quem era Nicodemos?” ou “Onde ficava Éfeso e por que essa cidade era importante?”",
        },
        {
          title: "Ligações no texto",
          text: "“O que aconteceu logo antes deste capítulo?” ou “Onde esse tema já aparece antes na Bíblia?”",
        },
        {
          title: "Interpretações diferentes",
          text: "“Quais são os diferentes modos como os cristãos explicam este versículo?” Assim você pede as opções, em vez de uma única resposta que parece mais certa do que é.",
        },
      ],
      callout:
        "Quanto mais precisa a pergunta, mais útil a resposta. Cite o versículo e diga o que quer saber: o sentido de uma palavra, o contexto ou a ligação.",
    },
    {
      id: "controleren",
      heading: "Como conferir uma resposta",
      body: [
        "Uma IA soa igualmente segura quando erra e quando acerta. Ela pode errar uma referência ou apresentar como resolvida uma interpretação debatida. Três passos pegam a maioria dos erros.",
      ],
      steps: [
        {
          title: "Procure os versículos citados",
          text: "Eles dizem mesmo o que o assistente afirma, e o capítulo em volta também trata disso?",
        },
        {
          title: "Coloque um comentário ao lado",
          text: "Um intérprete chega à mesma conclusão sobre a mesma passagem? Se não, vale a pena olhar melhor.",
        },
        {
          title: "Converse sobre o importante com pessoas",
          text: "Perguntas sobre a sua fé, uma escolha difícil ou um luto pedem uma conversa com alguém que você conhece, como um pastor, um presbítero ou um amigo.",
        },
      ],
    },
    {
      id: "beginnen",
      heading: "Quanto custa e como começar?",
      body: [
        `Com uma conta gratuita você pode fazer ${FREE_AI_DAILY_CAP} perguntas por dia. Com o Pro são ${PRO_AI_DAILY_CAP} por dia. O assistente fica ao lado do texto bíblico no leitor.`,
        "Comece com um capítulo que você já conhece, como Lucas 15. Leia primeiro sozinho, anote uma pergunta que ainda ficou e faça-a. Assim você vê logo o que o assistente acrescenta e onde você já estava na frente.",
      ],
    },
  ],
  faqs: [
    {
      q: "Existe IA bíblica grátis?",
      a: `Sim. No BibleLeap você pode fazer ${FREE_AI_DAILY_CAP} perguntas por dia com uma conta gratuita.`,
    },
    {
      q: "Dá para confiar nas respostas de uma IA bíblica?",
      a: "Use como ajuda de estudo, não como autoridade. Uma IA pode errar sem que o tom mostre isso. Confira na própria Bíblia os versículos citados e, nas perguntas importantes, coloque um comentário ao lado.",
    },
    {
      q: "Qual é a diferença para um comentário bíblico?",
      a: "Um comentário é escrito por um intérprete com nome e trajetória, e percorre o texto em ordem. Um assistente responde exatamente à sua pergunta, mas você tem menos certeza de onde vem a resposta. Eles se completam: o assistente para uma dúvida rápida, o comentário para a explicação.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie/online",
      label: "Estudo bíblico online",
      description: "O que funciona melhor no digital do que no papel, e o que não.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Bíblia com explicação",
      description: "Que tipos de explicação existem e como usá-los bem.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Perguntas e respostas de estudo bíblico",
      description: "O que perguntar a um texto, desenvolvido com três passagens.",
    },
    {
      href: "/abonnement",
      label: "Grátis e Pro lado a lado",
      description: "O que é gratuito e quanto custa o Pro.",
    },
  ],
};
