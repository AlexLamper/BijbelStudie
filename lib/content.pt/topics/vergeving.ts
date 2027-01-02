import type { Topic } from "./types";

/** /bijbel-over/vergeving - "o que a bíblia diz sobre perdão", "perdoar segundo a bíblia". */
export const TOPIC_VERGEVING: Topic = {
  slug: "vergeving",
  subject: "o perdão",
  label: "Perdão",
  group: "god-en-geloof",
  description:
    "O que a Bíblia diz sobre perdão? Como Deus perdoa, por que perdoar os outros e por que perdoar não é o mesmo que esquecer ou justificar.",
  summary: "Como Deus perdoa, e o que significa e o que não significa perdoar entre pessoas.",
  answer:
    "Segundo a Bíblia, o perdão é antes de tudo algo que Deus faz: ele tira a culpa de quem a confessa, por causa do que Jesus fez na cruz. Quem é perdoado assim é chamado a perdoar também os outros. Isso não quer dizer que o mal não importe nem que você precise esquecer tudo, mas que você abre mão da vingança e deixa o julgamento com Deus.",
  keywords: [
    "o que a bíblia diz sobre perdão",
    "o perdão na bíblia",
    "versículos sobre perdão",
    "perdoar o próximo bíblia",
    "setenta vezes sete",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "god-vergeeft",
      heading: "O Deus que perdoa: o Antigo Testamento",
      body: [
        "O Antigo Testamento usa muitas imagens para o perdão: a culpa é levada embora, coberta, apagada, lançada para trás das costas de Deus. A palavra hebraica nasa significa literalmente “levantar, levar embora”. E os sacrifícios mostram que o perdão tem um custo: o pecado não se resolve com um gesto, ele é expiado (Levítico 16).",
      ],
      passages: [
        {
          book: "psalmen",
          chapter: 32,
          verses: "1-5",
          text: "Davi descreve o que a culpa escondida fez com ele: “Enquanto fiquei calado, meus ossos ficaram cada vez mais fracos” (versículo 3). O alívio só veio quando ele confessou o pecado. O perdão começa com sinceridade diante de Deus.",
        },
        {
          book: "psalmen",
          chapter: 103,
          verses: "10-12",
          quote: "Assim como o oriente está longe do ocidente, assim também ele tira para longe de nós nossas transgressões.",
          text: "O oriente e o ocidente nunca se encontram. O salmista quer dizer que, depois de perdoar algo, Deus não volta a usar aquilo contra você.",
        },
        {
          book: "psalmen",
          chapter: 130,
          verses: "3-4",
          quote: "Mas contigo está o perdão, para que tu sejas temido.",
          text: "O perdão não torna Deus menor nem menos sério, e sim maior. Quando você sabe quanto lhe foi perdoado, fica maravilhado diante de Deus.",
        },
        {
          book: "genesis",
          chapter: 50,
          verses: "15-21",
          quote: "Vós pensastes mal sobre mim, mas Deus o encaminhou para o bem",
          text: "José perdoa os irmãos que o venderam como escravo. Ele chama o mal de mal, mas se recusa a ocupar o lugar de Deus: “estou eu em lugar de Deus?” (versículo 19). Esse é o perdão entre pessoas em poucas palavras: dar nome ao dano e soltar a vingança.",
        },
      ],
    },
    {
      id: "vergeving-door-jezus",
      heading: "O perdão por meio de Jesus: o Novo Testamento",
      body: [
        "No Novo Testamento, o perdão ganha um rosto. Jesus perdoa pecados, algo que segundo os seus adversários só Deus pode fazer (Marcos 2:7), e dá o seu sangue “para o perdão de pecados” (Mateus 26:28). A palavra grega aphiēmi significa “soltar” ou “cancelar”, como se cancela uma dívida.",
      ],
      passages: [
        {
          book: "lukas",
          chapter: 15,
          verses: "11-32",
          text: "O filho perdido leva um discurso pronto, mas o pai corre ao seu encontro e não o deixa terminar. É assim que Deus perdoa: com generosidade e sem período de experiência. O final, sobre o irmão mais velho, mostra como isso pode ser difícil para alguns.",
        },
        {
          book: "mattheus",
          chapter: 18,
          verses: "21-35",
          quote: "Eu não te digo até sete, mas sim até setenta vezes sete.",
          text: "Pedro acha que sete vezes já é ser generoso. (Algumas traduções dizem “setenta e sete”.) Jesus responde com a história de um servo que tem uma dívida impagável perdoada e depois manda prender um colega por uma dívida pequena. Quem sabe quanto lhe foi perdoado não pode continuar fazendo as contas.",
        },
        {
          book: "lukas",
          chapter: 23,
          verses: "34",
          quote: "Pai, perdoa-lhes, porque não sabem o que fazem.",
          text: "Na cruz, Jesus ora por aqueles que o crucificam, e mais tarde Estêvão faz o mesmo (Atos 7:60). Aqui o perdão começa como oração, antes de os culpados se arrependerem.",
        },
        {
          book: "1-johannes",
          chapter: 1,
          verses: "9",
          quote: "Se confessarmos nossos pecados, ele é fiel e justo para nos perdoar os pecados",
          text: "João chama Deus não só de “fiel”, mas também de “justo” quando perdoa. Isso é possível porque Jesus é “o sacrifício para perdão dos nossos pecados” (1 João 2:2). Para Deus, perdoar não é fazer vista grossa, é um ato justo.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Perdoar é esquecer",
      text: "Quando Deus diz que nunca mais vai se lembrar dos pecados do seu povo (Jeremias 31:34), quer dizer que não vai mais cobrá-los. Nas pessoas, a lembrança normalmente não desaparece. Perdoar significa deixar de usar essa lembrança como arma.",
    },
    {
      title: "Perdoar significa que não foi tão grave",
      text: "José e Jesus chamam o mal de mal. O perdão reconhece que algo sério aconteceu; do contrário, não haveria nada a perdoar.",
    },
    {
      title: "Perdoar significa que tudo volta a ser como antes",
      text: "Perdão e reconciliação não são a mesma coisa. Você pode perdoar sozinho; para haver reconciliação, a outra pessoa precisa reconhecer o que fez. Recuperar a confiança leva tempo, e quem sofreu abuso não precisa voltar a uma situação insegura. Denunciar um crime também não vai contra o perdão: segundo Romanos 13:4, as autoridades existem justamente para fazer justiça.",
    },
  ],
  practiceHeading: "Como perdoar alguém?",
  practice: [
    {
      title: "Comece pelo perdão de Deus",
      text: "Leia o Salmo 32 ou 51 e leve a sua própria culpa a Deus. Ter sido perdoado abre espaço para perdoar os outros.",
    },
    {
      title: "Dê nome ao que aconteceu",
      text: "Escreva com sinceridade o que a outra pessoa fez e o que isso está custando a você. O perdão não começa diminuindo o que houve.",
    },
    {
      title: "Transforme em oração",
      text: "Diga a Deus que você deixa a vingança com ele (Romanos 12:19). Às vezes é preciso repetir isso todos os dias; perdoar de novo e de novo dá lugar a um processo.",
    },
    {
      title: "Dê um passo se for seguro",
      text: "Quando for prudente, tente conversar. Às vezes é melhor uma carta ou um mediador. Não dá para forçar a reconciliação, só torná-la possível.",
    },
  ],
  faqs: [
    {
      q: "Preciso perdoar quem não se arrepende?",
      a: "Jesus orou pelos que o executavam quando eles ainda não tinham se arrependido, e Romanos 12 nos pede para deixar a vingança com Deus. Nesse sentido você pode perdoar sem que a outra pessoa faça nada: você abre mão do direito de revidar. A reconciliação completa, em que a relação é restaurada, exige que ela reconheça o erro (Lucas 17:3-4).",
    },
    {
      q: "Deus perdoa todos os pecados?",
      a: "Sim, a todo aquele que se volta para ele: “ainda que vossos pecados sejam como a escarlate, eles ficarão brancos como a neve” (Isaías 1:18). Em Mateus 12:31-32, Jesus fala de uma blasfêmia contra o Espírito Santo que não será perdoada; os intérpretes costumam entendê-la como rejeitar a obra de Deus de forma consciente e persistente. Se você teme ter cometido esse pecado, a própria preocupação mostra que você não está rejeitando Deus.",
    },
    {
      q: "O que significa “perdoa-nos nossas dívidas, assim como nós também perdoamos aos nossos devedores”?",
      a: "No Pai-Nosso (Mateus 6:12) e logo depois (6:14-15), Jesus liga o perdão que Deus nos dá ao que damos aos outros. Não é uma troca com a qual você conquista o perdão, mas um alerta: quem recebe perdão e insiste em não perdoar não entendeu o que lhe foi dado.",
    },
    {
      q: "Quantas vezes é preciso perdoar segundo a Bíblia?",
      a: "A resposta de Jesus a Pedro, setenta vezes sete (ou setenta e sete em algumas traduções), significa: pare de contar. Isso não quer dizer que você precise continuar aguentando um tratamento que faz mal, mas que continua disposto a abrir mão da vingança.",
    },
  ],
  relatedTopics: ["genade", "liefde", "vriendschap"],
  related: [
    {
      href: "/studies/david",
      label: "Estudo: Davi - segundo o coração de Deus",
      description: "Com o Salmo 51, a oração de Davi depois do pecado com Bate-Seba.",
    },
    {
      href: "/bijbelboeken/filemon",
      label: "Filemom",
      description: "Uma carta curta sobre perdão e reconciliação entre um senhor e um escravo fugitivo.",
    },
    {
      href: "/bijbelboeken/genesis",
      label: "Gênesis",
      description: "Com a história de José, que perdoa os irmãos.",
    },
  ],
};
