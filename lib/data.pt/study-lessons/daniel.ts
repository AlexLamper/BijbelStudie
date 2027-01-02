import type { LessonContent } from '../../data/study-lessons/types';

/**
 * Daniël, hoofdstuk voor hoofdstuk.
 *
 * Elke les koppelt zijn quiz EXPLICIET via `quizSlugs`. Dat is de enige
 * deterministische route: het alternatief laat de vragenkeuze afhangen van het
 * ontleden van vrije tekst in `bibleReference`, en dan levert één hoofdstuk met
 * een afwijkend geschreven verwijzing stil nul vragen op.
 *
 * De slugs komen letterlijk uit bijbelquiz: `daniel-bijbelquiz-deel-<hoofdstuk>`.
 */
function quizFor(chapter: number, questionCount = 8) {
  return { quizSlugs: [`daniel-bijbelquiz-deel-${chapter}`], questionCount };
}

export const danielLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: "Levado para longe, mas não abandonado",
      body: [
        "Jerusalém caiu. O rei da Babilônia leva o melhor que um país pode oferecer: os seus jovens. Daniel e os amigos recebem um novo idioma, um novo nome e um novo cardápio.",
        "Tudo neles vai sendo transformado em babilônico. Quase tudo. Este capítulo trata do único ponto em que Daniel diz não, e de por que ele coloca o limite justamente ali.",
      ],
      watchFor: [
        "Quantas vezes se diz que Deus “deu” ou “entregou” algo",
        "A diferença entre o que Daniel aceita e o que não aceita",
        "O modo como Daniel apresenta a objeção: nunca como rebeldia",
      ],
    },
    word: { readingCue: "Repare em quem realmente toma as decisões neste capítulo." },
    depth: {
      body: [
        "Os nomes não são um detalhe. Daniel (“Deus é meu juiz”) passa a se chamar Beltessazar, por causa de Bel. Ananias, Misael e Azarias perdem os três o nome de Deus no seu nome. Espera-se que quem é renomeado assim esqueça de onde veio.",
        "No entanto, Daniel não recusa o nome, nem o idioma, nem a formação, mas recusa a comida. O limite está naquilo que o tornaria parte do culto dos templos da Babilônia, não em tudo o que é estrangeiro.",
      ],
      terms: [
        { term: "Sinar", meaning: "O nome antigo da Babilônia, a mesma planície de Gênesis 11. O livro começa de propósito onde a torre terminou." },
        { term: "Chefe dos eunucos", meaning: "O principal funcionário da corte, responsável pela formação dos jovens nobres." },
      ],
    },
    reflection: {
      question: "Onde você coloca um limite, como Daniel?",
      practices: [
        "Estabeleça para esta semana um limite que você sabe que as pessoas à sua volta não vão entender, e mantenha-o.",
        "Escreva em que você se adapta e em que não, e se isso foi uma escolha consciente.",
        "Nesta semana, peça algo do jeito que Daniel pediu: com calma e sem exigir.",
      ],
      memoryVerse: "Daniel 1:8",
      prompts: [
        "Em que Daniel se adapta na Babilônia?",
        "Como Daniel pede outra comida?",
        "Que limite você quer guardar nesta semana?",
      ],
    },
    quiz: quizFor(1),
  },

  2: {
    intro: {
      headline: "Um sonho que ninguém pode ouvir",
      body: [
        "Nabucodonosor exige o impossível: conte o meu sonho e depois explique. Quem falhar, morre. Os sábios da Babilônia dizem com honestidade que nenhum ser humano consegue fazer isso.",
        "É justamente aí que este capítulo começa. Não na habilidade de Daniel, mas em um Deus que revela o que está escondido.",
      ],
      watchFor: [
        "O que Daniel faz antes de se apresentar ao rei",
        "O cântico dos versículos 20-23: pelo que exatamente ele agradece?",
        "De que forma a pedra é cortada",
      ],
    },
    word: { readingCue: "É um capítulo longo. Leia de uma vez: a tensão faz parte dele." },
    depth: {
      body: [
        "A estátua vai do ouro à prata, ao bronze, ao ferro e por fim ao ferro com barro. Cada reino é mais forte e ao mesmo tempo menos unido que o anterior. Essa é a primeira mensagem: o poder humano não fica melhor, fica mais frágil.",
        "A pedra é cortada “sem auxílio de mãos”. O reino que permanece não surge da história: ele irrompe nela.",
      ],
      terms: [
        { term: "Mistério", meaning: "Em aramaico “raz”: um segredo que só se conhece se for revelado. A palavra-chave deste capítulo." },
        { term: "Caldeus", meaning: "Aqui não é um povo, mas um grupo profissional: a classe sacerdotal instruída da Babilônia." },
      ],
    },
    reflection: {
      question: "O que significa para você que Deus tem a última palavra?",
      practices: [
        "Dê nome a um reino na sua própria vida que parece inabalável, e escreva o que sobra dele segundo este capítulo.",
        "Nesta semana, agradeça uma vez por uma resposta antes de recebê-la, como faz Daniel.",
        "Procure onde o Novo Testamento retoma este reino, e leia a passagem.",
      ],
      memoryVerse: "Daniel 2:44",
      prompts: [
        "O que parece tão forte na sua vida que nada consegue quebrar?",
        "Por que Daniel agradece a Deus antes mesmo de se apresentar ao rei?",
      ],
    },
    quiz: quizFor(2),
  },

  3: {
    intro: {
      headline: "E se não",
      body: [
        "O rei ouviu que ele é a cabeça de ouro. Então levanta uma estátua toda de ouro: sem prata, sem ferro, sem fim. E todos precisam se curvar.",
        "Três homens ficam de pé. A resposta deles ao rei é uma das confissões de fé mais curtas e fortes da Bíblia.",
      ],
      watchFor: [
        "Quantas vezes se repete a lista de autoridades e instrumentos, e por que isso é uma zombaria",
        "As palavras “e se não” do versículo 18",
        "Quem é o quarto que anda na fornalha",
      ],
    },
    word: { readingCue: "Repare no que os três dizem antes de saber como termina." },
    depth: {
      body: [
        "A repetição da lista de autoridades e da orquestra não é descuido do escritor. É ironia: toda a máquina da Babilônia é posta em movimento, e não consegue fazer três homens se curvarem.",
        "Os versículos 17-18 são a dobradiça. Eles creem que Deus pode salvá-los. E acrescentam que, mesmo que não salve, não vão se curvar. A fé aqui não depende do resultado.",
      ],
      terms: [
        { term: "Dura", meaning: "A planície perto da Babilônia onde estava a estátua; o lugar exato não foi identificado com certeza." },
        { term: "Semelhante a um filho de deuses", meaning: "O que Nabucodonosor viu na fornalha. O texto não diz mais do que aquilo que ele viu: o livro deixa a pergunta aberta de propósito." },
      ],
    },
    reflection: {
      question: "Você consegue confiar em Deus, mesmo quando as coisas não dão certo?",
      practices: [
        "Escreva o seu próprio “e se não”: o que você vai continuar fazendo se as coisas não derem certo?",
        "Procure nesta semana uma decisão em que a sua obediência não dependa do resultado.",
        "Conte este capítulo a alguém mais novo que você.",
      ],
      memoryVerse: "Daniel 3:17-18",
      prompts: [
        "Quando é difícil para você confiar em Deus?",
        "O que os três amigos dizem ao rei nos versículos 17 e 18?",
      ],
    },
    quiz: quizFor(3),
  },

  4: {
    intro: {
      headline: "O próprio rei escreve",
      body: [
        "Este capítulo é especial: boa parte dele está escrita em primeira pessoa, por Nabucodonosor. Um soberano do mundo conta ele mesmo como perdeu a razão.",
        "Há uma árvore, há um aviso, e há um ano de prazo que passa sem ser aproveitado.",
      ],
      watchFor: [
        "A frase que o rei diz no palácio, pouco antes do juízo",
        "O que Daniel aconselha que ele faça",
        "Como o capítulo começa e como termina",
      ],
    },
    word: { readingCue: "Leia este capítulo como o testemunho que ele é: o rei está com a palavra." },
    depth: {
      body: [
        "A árvore que chega até o céu e alimenta a terra toda é uma imagem conhecida de um império. A árvore ser cortada, mas o toco ficar, é a graça no juízo: é uma correção, não uma destruição.",
        "O conselho de Daniel no versículo 27 é muito prático: desfaz os teus pecados por meio da justiça, e as tuas maldades por meio da misericórdia para com os pobres. O juízo podia ser evitado.",
      ],
      terms: [
        { term: "Vigilante e santo", meaning: "Um mensageiro celestial. No Antigo Testamento a expressão só aparece em Daniel." },
        { term: "Sete tempos", meaning: "Normalmente se entende como sete anos; o texto não especifica." },
      ],
    },
    reflection: {
      question: "O que você recebeu pelo qual pode agradecer a Deus?",
      practices: [
        "Cite três coisas que você tem e escreva ao lado de cada uma de quem a recebeu.",
        "Nesta semana, repare na palavra eu nas suas frases sobre o seu trabalho.",
        "Leia o final do capítulo ao lado da frase com que o rei começou, e escreva o que aconteceu entre as duas.",
      ],
      prompts: [
        "De que o rei se orgulha no versículo 30?",
        "O que o rei diz sobre Deus no final do capítulo?",
      ],
    },
    quiz: quizFor(4),
  },

  5: {
    intro: {
      headline: "Pesado e achado em falta",
      body: [
        "Anos depois, outro rei, o mesmo palácio. Belsazar dá um banquete e manda trazer os vasos do templo de Jerusalém para beber vinho neles.",
        "Então aparece uma mão. Só uma mão.",
      ],
      watchFor: [
        "O que a rainha ainda lembra de Daniel",
        "Por que Daniel recusa os presentes do rei",
        "A última frase do capítulo",
      ],
    },
    word: { readingCue: "Repare na diferença entre este rei e o antecessor dele no capítulo 4." },
    depth: {
      body: [
        "Mene, mene, tequel, parsim são termos de peso: contado, pesado, dividido. São moedas e medidas: a linguagem do comércio vira a linguagem do juízo.",
        "Daniel começa a explicação com uma aula de história sobre Nabucodonosor. Belsazar sabia disso, diz o versículo 22, e mesmo assim não humilhou o coração. Essa é a acusação: não a ignorância, mas passar por cima do que se sabe.",
      ],
      terms: [
        { term: "Peres / Parsim", meaning: "A mesma raiz: “dividido”. Nela ressoa um jogo de palavras com “persas”." },
        { term: "O terceiro no reino", meaning: "Belsazar reinava ao lado do pai, Nabonido; no máximo podia oferecer o terceiro lugar." },
      ],
    },
    reflection: {
      question: "O que você já sabe, mas ainda não faz?",
      practices: [
        "Escreva o que você sabe mas ainda não faz, e marque um dia para começar.",
        "Nesta semana, recuse uma vez algo que você poderia aceitar, mas não quer ganhar desse jeito.",
        "Compare Belsazar com o pai dele no capítulo 4, e escreva a diferença.",
      ],
      prompts: [
        "O que Belsazar já sabia segundo o versículo 22?",
        "O que Daniel diz sobre a recompensa do rei?",
      ],
    },
    quiz: quizFor(5),
  },

  6: {
    intro: {
      headline: "Três vezes ao dia, com as janelas abertas",
      body: [
        "Daniel já é idoso e serve sob o terceiro império. Os outros funcionários procuram uma acusação e não acham nenhuma, a não ser “na lei de seu Deus”.",
        "Esse é o elogio escondido neste capítulo: o único jeito de pegar Daniel era puni-lo por orar.",
      ],
      watchFor: [
        "Como exatamente a lei é formulada, e por que não pode ser revogada",
        "O que Daniel faz assim que fica sabendo do decreto",
        "A noite que o rei passa",
      ],
    },
    word: { readingCue: "Repare no que Daniel não faz: ele não muda nada no seu costume." },
    depth: {
      body: [
        "Orar voltado para Jerusalém, três vezes ao dia, já era o costume de Daniel: o texto diz expressamente “assim como costumava fazer antes”. Não há demonstração; só a recusa em mudar.",
        "Os capítulos 3 e 6 se refletem como em um espelho: lá uma fornalha, aqui uma cova; lá três jovens, aqui um idoso; nas duas vezes um rei pagão que depois reconhece o Deus de Israel.",
      ],
      terms: [
        { term: "Lei dos medos e dos persas", meaning: "Um decreto real que, segundo o direito persa, não podia ser revogado, nem pelo próprio rei." },
        { term: "Dario, o medo", meaning: "Fora de Daniel ele não foi identificado com certeza; há várias propostas, nenhuma conclusiva." },
      ],
    },
    reflection: {
      question: "Em que costume os outros podem ver que você crê?",
      practices: [
        "Mantenha nesta semana um momento fixo de oração, no mesmo horário, mesmo que não seja conveniente.",
        "Escreva o que custaria para você se todos no trabalho ou na escola soubessem da sua fé.",
        "Veja o que o rei faz durante a noite, e escreva o que isso diz sobre a consciência dele.",
      ],
      prompts: [
        "Quando você separa um tempo para Deus cada dia?",
        "O que Daniel faz quando ouve que orar está proibido?",
      ],
    },
    quiz: quizFor(6),
  },

  7: {
    intro: {
      headline: "Quatro animais e um trono",
      body: [
        "A partir daqui o livro muda. Já não há histórias sobre Daniel, mas visões que o próprio Daniel vê, e que o assustam.",
        "Quatro animais sobem do mar. Depois é colocado um trono, e vem alguém com as nuvens.",
      ],
      watchFor: [
        "De onde vêm os animais, e de onde vem o Filho do homem",
        "Quem finalmente recebe o reino",
        "A reação de Daniel no último versículo",
      ],
    },
    word: { readingCue: "Esta visão corre paralela ao sonho do capítulo 2, mas agora vista por dentro." },
    depth: {
      body: [
        "O capítulo 2 mostra os impérios como uma estátua imponente: é assim que as pessoas veem o poder. O capítulo 7 mostra os mesmos impérios como feras que saem de um mar agitado: é assim que Deus os vê.",
        "O “filho do homem” do versículo 13 vem nas nuvens até o Ancião de dias. Jesus usa justamente esse título para si mesmo, e cita esse versículo no seu julgamento: o sumo sacerdote entende na hora o que ele está dizendo.",
      ],
      terms: [
        { term: "Ancião de dias", meaning: "Imagem de Deus como o juiz eterno; a veste branca e o cabelo representam pureza e autoridade." },
        { term: "Um tempo, e tempos, e metade de um tempo", meaning: "Um período limitado de tribulação. A expressão volta no capítulo 12 e no Apocalipse." },
      ],
    },
    reflection: {
      question: "O que significa para você que o reino de Deus nunca vai passar?",
      practices: [
        "Escreva em duas colunas o que acontece com os quatro animais e o que acontece com o Filho do homem.",
        "Procure uma passagem em que Jesus se chama de Filho do homem, e leia.",
        "Cite uma preocupação com o futuro que fica menor se o versículo 14 for verdade.",
      ],
      memoryVerse: "Daniel 7:14",
      prompts: [
        "Que animais Daniel vê no sonho?",
        "O que o povo de Deus recebe segundo o versículo 27?",
      ],
    },
    quiz: quizFor(7),
  },

  8: {
    intro: {
      headline: "O carneiro, o bode e o chifre pequeno",
      body: [
        "Esta visão é mais precisa que a anterior: o anjo dá nome aos impérios. Média e Pérsia, e Grécia.",
        "Depois vem um chifre que se levanta contra o culto do santuário. Daniel fica doente.",
      ],
      watchFor: [
        "Quais são os dois impérios citados expressamente",
        "O que acontece com o sacrifício diário",
        "Como Daniel termina este capítulo",
      ],
    },
    word: { readingCue: "A partir do versículo 15, Gabriel explica a visão: leia a explicação ao lado da imagem." },
    depth: {
      body: [
        "O grande chifre do bode, que se quebra e é substituído por quatro, é interpretado quase unanimemente como Alexandre, o Grande, e os quatro generais que dividiram o seu império.",
        "O “chifre pequeno” daqui não é o mesmo do capítulo 7: aquele saía do quarto império, este do terceiro. O livro mostra duas figuras que fazem a mesma coisa: levantar-se contra Deus e o seu santuário.",
      ],
      terms: [
        { term: "O contínuo sacrifício", meaning: "O sacrifício diário da manhã e da tarde no templo; tirá-lo significa parar o culto." },
        { term: "2300 tardes e manhãs", meaning: "O tempo até que o santuário seja “purificado”. Sobre o cálculo exato há diferentes interpretações." },
      ],
    },
    reflection: {
      question: "O que você faz com uma parte da Bíblia que não entende?",
      practices: [
        "Pesquise que impérios são citados aqui e onde eles se situam na história.",
        "Escreva o que a visão provoca em Daniel no final do capítulo, e quando você já sentiu algo parecido.",
        "Releia o capítulo prestando atenção só no que se diz sobre o tempo.",
      ],
      prompts: [
        "O que Daniel faz depois de ficar doente (versículo 27)?",
        "Você consegue confiar em Deus sem entender tudo?",
      ],
    },
    quiz: quizFor(8),
  },

  9: {
    intro: {
      headline: "Ele leu, e orou",
      body: [
        "Daniel lê Jeremias e faz as contas: setenta anos. O cativeiro está para acabar. A reação dele a essa boa promessa é notável: ele não senta para esperar, ele começa a orar.",
        "A oração que vem a seguir é uma das confissões de pecado mais profundas da Bíblia. E repare na palavra que se repete: nós.",
      ],
      watchFor: [
        "Quantas vezes Daniel diz “nós”, embora ele mesmo tivesse sido fiel",
        "Em que ele baseia a súplica: não em méritos",
        "Quando Gabriel chega: na hora do sacrifício da tarde",
      ],
    },
    word: { readingCue: "Leia a oração devagar. Este capítulo é o coração do livro." },
    depth: {
      body: [
        "Daniel não ora “eles pecaram”, mas “pecamos”. Ele se inclui no povo de cuja injustiça não participou. Isso é interceder: colocar-se na brecha, não ao lado.",
        "As setenta semanas dos versículos 24-27 são a passagem mais debatida de todo o livro. O que as interpretações têm em comum: vem um Ungido, ele será morto, e isso não é um acidente, mas o meio para “expiar a maldade”.",
      ],
      terms: [
        { term: "Setenta semanas", meaning: "Literalmente “setenta setes”. As interpretações divergem sobre como calcular; o propósito do versículo 24 não está em discussão." },
        { term: "Por causa de ti mesmo", meaning: "O único fundamento do pedido de Daniel. Ele apela ao nome de Deus, não ao histórico do seu povo." },
      ],
    },
    reflection: {
      question: "Por que grupo de pessoas você quer orar, como Daniel?",
      practices: [
        "Escreva uma confissão na primeira pessoa do plural sobre algo da sua igreja ou da sua família.",
        "Nesta semana, leia em voz alta a oração de Daniel como a sua própria oração.",
        "Sublinhe quantas vezes Daniel diz nós, e escreva o que ele alcança com isso.",
      ],
      prompts: [
        "O que Daniel faz quando lê em Jeremias o que Deus prometeu?",
        "Por que Daniel pede perdão a Deus, segundo o versículo 18?",
      ],
    },
    quiz: quizFor(9),
  },

  10: {
    intro: {
      headline: "Três semanas de silêncio",
      body: [
        "Daniel fica de luto e jejua por três semanas. Nada acontece. Então aparece alguém junto ao rio Tigre e diz algo surpreendente: a tua oração foi ouvida desde o primeiro dia.",
        "Este capítulo abre por um instante a cortina e mostra o que acontecia naquele silêncio.",
      ],
      watchFor: [
        "Quando a oração foi ouvida, e quando chegou a resposta",
        "O que acontece fisicamente com Daniel ao ver essa figura",
        "Quantas vezes ele é tocado e fortalecido",
      ],
    },
    word: { readingCue: "Este capítulo é a introdução à longa visão dos capítulos 11 e 12." },
    depth: {
      body: [
        "O “príncipe do reino da Pérsia” que resiste por vinte e um dias mostra que por trás da política das nações há uma luta que Daniel não podia ver enquanto orava.",
        "Daniel é tocado três vezes: para ficar de pé, para conseguir falar e para receber forças. O mensageiro primeiro dá o que ele precisa para suportar a mensagem.",
      ],
      terms: [
        { term: "Tigre", meaning: "Um dos rios de Gênesis 2, que em hebraico se chama Hidéquel." },
        { term: "Miguel", meaning: "Ele é chamado de “um dos principais chefes” e, no capítulo 12, o príncipe que está ao lado do povo de Daniel." },
      ],
    },
    reflection: {
      question: "O que você faz enquanto espera uma resposta de Deus?",
      practices: [
        "Ore nesta semana três dias seguidos por algo para o qual você não vê resposta.",
        "Escreva o que, segundo este capítulo, estava acontecendo enquanto Daniel não percebia nada.",
        "Escolha alguém por quem orar nesta semana sem contar a essa pessoa.",
      ],
      prompts: [
        "Desde quando a oração de Daniel tinha sido ouvida, segundo o versículo 12?",
        "O que o anjo faz quando Daniel fica sem forças?",
      ],
    },
    quiz: quizFor(10),
  },

  11: {
    intro: {
      headline: "Reis que vêm e vão",
      body: [
        "O capítulo profético mais longo e detalhado do livro. Rei após rei, campanha após campanha, casamento após traição.",
        "Não desanime com a densidade. A mensagem não está em cada detalhe, mas no fato de o detalhe estar ali.",
      ],
      watchFor: [
        "Quantas vezes um rei faz “sua própria vontade”, e como isso dura pouco",
        "O que o versículo 32 diz sobre quem conhece o seu Deus",
        "Onde o texto passa da história para o fim",
      ],
    },
    word: { readingCue: "Leia este capítulo de uma sentada; a repetição faz parte da mensagem." },
    depth: {
      body: [
        "Os reis do norte e do sul são os selêucidas e os ptolomeus, os reinos que sucederam Alexandre, com Israel preso no meio. A descrição é tão precisa que já na antiguidade havia críticos que diziam que só podia ter sido escrita depois.",
        "O versículo 32 é o que vale guardar: “o povo que conhece a seu Deus com força resistirá.” No meio da lista de potências há uma frase sobre pessoas de fé comuns.",
      ],
      terms: [
        { term: "Rei do norte / do sul", meaning: "Os governantes selêucidas a partir da Síria e os ptolomaicos a partir do Egito." },
        { term: "A terra gloriosa", meaning: "Israel, que geograficamente ficava bem entre os dois blocos de poder." },
      ],
    },
    reflection: {
      question: "Onde você precisa de forças de Deus nesta semana?",
      practices: [
        "Leia o capítulo com uma linha do tempo ao lado e anote três nomes que você encontrar nela.",
        "Escreva o que significa para você que Deus conhece a história com tanta precisão.",
        "Cite uma situação em que você não vê o quadro completo, e coloque-a ao lado do que aqui se diz sobre conhecer a Deus.",
      ],
      prompts: [
        "Quanto tempo os reis deste capítulo se mantêm no poder?",
        "O que o versículo 32 diz sobre as pessoas que conhecem a Deus?",
      ],
    },
    quiz: quizFor(11),
  },

  12: {
    intro: {
      headline: "Os que dormem vão despertar",
      body: [
        "O final do livro. Miguel se levanta, vem um tempo de angústia como nunca houve, e depois segue a palavra mais clara sobre a ressurreição em todo o Antigo Testamento.",
        "Daniel pergunta qual será o fim. A resposta que ele recebe não é a explicação que procura.",
      ],
      watchFor: [
        "O que acontece com os que “dormem no pó da terra”",
        "O que Daniel deve fazer com o livro",
        "A última frase dita a ele pessoalmente",
      ],
    },
    word: { readingCue: "Leia o versículo 13 como a resposta a tudo o que Daniel viveu neste livro." },
    depth: {
      body: [
        "O versículo 2 fala sem rodeios de ressurreição para a vida e para o juízo. No Antigo Testamento essa esperança raramente aparece tão às claras; aqui ela é a conclusão de todo o livro.",
        "Daniel não recebe a explicação. Em vez disso, recebe uma tarefa e uma promessa: caminha até o fim, repousarás e ressuscitarás em tua herança no fim dos dias. O livro termina com uma promessa pessoal, não com um esquema.",
      ],
      terms: [
        { term: "Sela o livro", meaning: "Conservar e guardar até o tempo do fim: não esconder, mas colocar em segurança." },
        { term: "Tua herança no fim dos dias", meaning: "Literalmente a sua porção; o mesmo termo usado para a posse de terras na terra prometida." },
      ],
    },
    reflection: {
      question: "O que você leva do livro de Daniel?",
      practices: [
        "Escreva com as suas próprias palavras o que é prometido aos que despertarem.",
        "Cite alguém que tenha sido para você o que o versículo 3 descreve, e conte isso a essa pessoa.",
        "Coloque o final de Daniel ao lado do final do Apocalipse e escreva em que eles coincidem.",
      ],
      memoryVerse: "Daniel 12:3",
      prompts: [
        "Que história de Daniel fica mais gravada em você?",
        "Que promessa Daniel recebe no último versículo?",
        "Que costume de Daniel você quer adotar?",
      ],
      noteTags: ["daniel", "estudo"],
    },
    quiz: quizFor(12),
  },
};
