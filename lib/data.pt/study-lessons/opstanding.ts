import type { LessonContent } from '../../data/study-lessons/types';

/**
 * "De opstanding van Jezus" - 3 lessen. Johannes 20 en Handelingen 2.
 *
 * Reference implementation for authored lesson content: every optional field is
 * filled in here so the shape is visible at a glance. Other studies may fill in
 * as much or as little as they like; lib/studyFlow.ts falls back for the rest.
 */
export const opstandingLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: "O túmulo está aberto, e ninguém entende",
      body: [
        "João não conta a ressurreição como um desfile de vitória. Ele começa no escuro, com uma mulher que chora e uma pedra que já não está lá. A primeira reação diante do túmulo vazio não é fé, é confusão.",
        "Isso é notável. Quem quer inventar uma história convincente não escolhe mulheres como primeiras testemunhas: naquela época o testemunho delas quase não contava em um tribunal. Justamente essa escolha torna o relato mais confiável, não menos.",
      ],
      watchFor: [
        "Quantas vezes aparece o verbo “ver”, e o que exatamente é visto cada vez",
        "A diferença entre o que Pedro faz e o que faz “o outro discípulo”",
        "Por que Maria se vira - duas vezes",
      ],
    },
    word: {
      readingCue: "Leia o texto com atenção e sem pressa. Repare no que as testemunhas veem e em como reagem.",
    },
    depth: {
      body: [
        "Os panos que ficam ali não são um detalhe. Quem rouba um corpo leva tudo junto; não o desenrola primeiro. O lenço dobrado à parte indica ordem, não pressa.",
      ],
      terms: [
        { term: "o primeiro dia da semana", meaning: "O domingo. Para os leitores judeus a semana começava nesse dia: um novo começo, não o fim de uma semana velha." },
        { term: "Rabôni", meaning: "Aramaico para “meu Mestre”. Um tratamento mais íntimo e pessoal que o habitual “rabi”." },
      ],
    },
    reflection: {
      question: "Em que você percebe que Jesus conhece você?",
      practices: [
        "Escreva em que você reconhece Jesus quando não o vê: que palavras, que momentos.",
        "Releia esta passagem em voz alta nesta semana, prestando atenção só no que se vê.",
        "Conte a alguém por que as primeiras testemunhas foram mulheres, e o que isso diz sobre o relato.",
      ],
      memoryVerse: "João 20:16",
      prompts: [
        "O que chama a sua atenção nesta história?",
        "Em que Maria reconhece Jesus?",
        "O que você quer fazer nesta semana com esta história?",
      ],
      placeholder: "Escreva o que chamou a sua atenção...",
      noteTags: ["ressurreição", "João 20"],
    },
  },

  2: {
    intro: {
      headline: "A dúvida ganha um nome",
      body: [
        "Tomé costuma ser apresentado como o incrédulo. Mas ele só pede exatamente o que os outros discípulos já tinham recebido: ver Jesus, com as feridas. A exigência dele não é maior que a experiência deles.",
        "E a resposta que recebe não é uma bronca, é um convite. Jesus volta, especialmente por ele, e oferece literalmente o que ele pediu.",
      ],
      watchFor: [
        "Que Jesus diz duas vezes a mesma coisa: “Tenhais paz”",
        "O que Jesus faz com as feridas - ele não as esconde",
        "A confissão de Tomé, e até onde ela vai",
      ],
    },
    word: {
      readingCue: "Repare na diferença entre o que Tomé exige e o que ele diz no fim.",
    },
    depth: {
      body: [
        "A confissão “Senhor meu, e Deus meu!” é a mais forte de todo o Evangelho de João. João abre o livro com “a Palavra era Deus” e aqui fecha o círculo: agora um discípulo diz isso em voz alta, ao próprio Jesus.",
      ],
      terms: [
        { term: "Dídimo", meaning: "Grego para “gêmeo”, o apelido de Tomé." },
      ],
    },
    reflection: {
      question: "O que torna difícil para você crer sem ver?",
      practices: [
        "Escreva a pergunta que você faria a Jesus se pudesse vê-lo uma vez.",
        "Procure nesta semana alguém que tenha dúvidas, e escute sem querer resolver logo.",
        "Leia o versículo 29 uma vez por dia e pergunte a si mesmo o que significa ali ser bem-aventurado.",
      ],
      memoryVerse: "João 20:29",
      prompts: [
        "Em que você se parece com Tomé?",
        "O que Tomé diz quando vê Jesus?",
        "O que ajuda você a continuar crendo?",
      ],
      noteTags: ["ressurreição", "dúvida", "João 20"],
    },
  },

  3: {
    intro: {
      headline: "Do túmulo vazio à mensagem pública",
      body: [
        "Sete semanas depois da Páscoa, Pedro - o mesmo que negou Jesus - prega em Jerusalém, a poucos passos do túmulo. Ele não constrói o argumento sobre a própria experiência, mas sobre as Escrituras.",
        "O que em João 20 ainda era confusão, aqui é um argumento que você consegue recontar. Essa é a ponte entre a fé pessoal e a igreja.",
      ],
      watchFor: [
        "Quantas vezes Pedro cita o Antigo Testamento",
        "Que ele menciona Davi como alguém que morreu e foi sepultado",
        "Para onde a pregação avança",
      ],
    },
    word: {
      readingCue: "Acompanhe o raciocínio. Pedro constrói algo passo a passo.",
    },
    depth: {
      body: [
        "Pedro cita o Salmo 16. O argumento é simples: Davi escreveu que Deus não abandonaria a sua alma no mundo dos mortos, mas o túmulo de Davi ainda podia ser apontado em Jerusalém. Então o salmo tinha de falar de outra pessoa.",
      ],
      terms: [
        { term: "Xeol", meaning: "A palavra hebraica para o mundo dos mortos, usada aqui pela Bíblia Livre; o texto grego diz Hades. É a morada dos mortos, não o lugar de castigo." },
      ],
      showMedia: true,
    },
    reflection: {
      question: "O que significa para você que Jesus realmente ressuscitou?",
      practices: [
        "Nesta semana, explique a alguém a ressurreição em três frases, com as Escrituras, como faz Pedro.",
        "Leia o Salmo 16 inteiro e sublinhe o que Pedro cita dele.",
        "Escreva que parte do argumento dele mais convence você, e por que justamente essa.",
      ],
      memoryVerse: "Atos 2:32",
      prompts: [
        "Que palavras de Davi Pedro cita?",
        "Como você contaria com as suas próprias palavras que Jesus vive?",
      ],
      noteTags: ["ressurreição", "Atos 2", "Pentecostes"],
    },
  },
};
