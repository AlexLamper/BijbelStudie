import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/methoden in Portuguese. */
export const GUIDE_METHODS: Guide = {
  slug: "methoden",
  path: "/bijbelstudie/methoden",
  metadataKey: "guideMethods",
  h1: "Métodos de estudo bíblico: 6 formas testadas",
  intro:
    "Seis maneiras de estudar uma passagem da Bíblia, cada uma com quando usar, como fazer e um exemplo concreto para começar hoje.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 14,
  sections: [
    {
      id: "welke-methode",
      heading: "Que método combina com a sua pergunta?",
      body: [
        "Um método não é um ritual, é uma ferramenta. Você o escolhe pela pergunta que tem, assim como não usaria uma chave de fenda para pregar um prego. Juntos, os seis abaixo cobrem quase tudo o que você vai encontrar ao estudar a Bíblia.",
        "Na prática, a maioria combina dois: o estudo de um livro como espinha dorsal, mais um estudo de palavras ou temático quando surge uma pergunta.",
      ],
      list: [
        { title: "Não entendo esta passagem", text: "Estudo indutivo ou análise versículo por versículo." },
        { title: "O que a Bíblia diz sobre tal assunto?", text: "Estudo temático." },
        { title: "Quem foi essa pessoa, afinal?", text: "Estudo de personagens." },
        { title: "De que trata este livro como um todo?", text: "Estudo de um livro." },
        { title: "O que exatamente significa esta palavra?", text: "Estudo de palavras." },
      ],
    },
    {
      id: "inductief",
      heading: "1. Estudo bíblico indutivo",
      body: [
        "O método indutivo é o mais conhecido e o mais seguro. Ele obriga você a dar os três passos em ordem: observar, interpretar e aplicar. A ideia é tirar as conclusões do texto (indutivo) em vez de colocá-las nele (dedutivo).",
        "A observação é a fase que quase todo mundo faz com pressa. Você anota o que está literalmente ali: quem, o quê, onde, quando, repetições, contrastes, conectivos de causa e efeito como “portanto” e “porque”, e tudo o que chamar a sua atenção, mesmo sem saber por quê. Só quando já não vê nada novo é que passa a interpretar.",
        "Interpretar é perguntar: o que isso significou para quem ouviu primeiro? Entram aí o contexto, o pano de fundo e os comentários. A aplicação vem mesmo no fim, e brota da interpretação em vez de desviar dela.",
      ],
      steps: [
        { title: "Leia três vezes", text: "Primeiro para seguir o fio, depois com um lápis e então em voz alta. Lendo em voz alta, você ouve coisas que na página passam batidas." },
        { title: "Marque com um sistema", text: "Use sinais fixos: circule as palavras repetidas, sublinhe os contrastes e anote na margem as indicações de tempo." },
        { title: "Escreva cinco perguntas", text: "De preferência perguntas que você ainda não sabe responder." },
        { title: "Olhe o contexto", text: "O que vem antes, o que vem depois e que lugar essa passagem ocupa no livro todo?" },
        { title: "Formule o central", text: "Uma frase. Se precisa de duas, ainda não chegou lá." },
        { title: "Uma aplicação", text: "Concreta o bastante para conferir daqui a uma semana se aconteceu." },
      ],
      callout:
        "Um exemplo para praticar: Filipenses 2:1-11. Na observação, repare em cada palavra que aponta um resultado e no movimento de descida e de subida do hino.",
    },
    {
      id: "verzenanalyse",
      heading: "2. Análise versículo por versículo",
      body: [
        "A análise de versículos desce uma camada a mais que o método indutivo: você pega um versículo ou uma passagem curta e percorre palavra por palavra. Funciona muito bem com textos densos (as cartas de Paulo, o prólogo de João, as bem-aventuranças), onde pode haver três ideias empilhadas em uma única frase.",
        "A chave é desmontar a frase. Qual é a oração principal? Que orações se penduram nela e o que fazem: razão, propósito, resultado, condição, tempo? Abra a gramática de Romanos 8:1 e você vê logo onde cai o peso.",
      ],
      steps: [
        { title: "Copie o versículo", text: "À mão. Isso obriga você a ler devagar, e você nota palavras que tinha pulado na leitura." },
        { title: "Divida em partes", text: "Coloque cada oração em uma linha própria, com recuo abaixo da principal a que pertence." },
        { title: "Identifique os conectivos", text: "“Porque”, “para que”, “de modo que”, “ainda que”, “pois”: cada um conduz o sentido do que vem depois." },
        { title: "Defina as palavras-chave", text: "O que essa palavra significa aqui, pelo modo como o mesmo autor a usa em outros lugares?" },
        { title: "Parafraseie", text: "Escreva o versículo com as suas palavras, mais longo que o original. Onde você empaca há algo que ainda não entendeu." },
      ],
      callout:
        "Exemplo: Efésios 2:8-10. Separe as expressões que dizem de onde a salvação não vem e observe para onde o versículo 10 leva o argumento, numa direção que talvez você não esperasse.",
    },
    {
      id: "thematisch",
      heading: "3. Estudo bíblico temático",
      body: [
        "Em um estudo temático você segue um assunto pela Escritura: oração, perdão, justiça, dinheiro, sofrimento, hospitalidade. É o caminho mais rápido para um panorama amplo e o método com mais risco. Quem procura sempre acha alguma coisa, e é tentador pular os textos que não se encaixam no quadro.",
        "A proteção é simples: reúna primeiro todas as passagens pertinentes antes de tirar conclusões, e anote de propósito os textos que vão contra a sua teoria. São os mais interessantes.",
        "Preste atenção também ao desenvolvimento. Um tema pode parecer diferente no Antigo e no Novo Testamento. Normalmente não é contradição, é uma linha que vai para algum lugar.",
      ],
      steps: [
        { title: "Delimite o tema", text: "“Oração” é amplo demais. “O que o Novo Testamento ensina sobre orar com perseverança” é viável." },
        { title: "Reúna os textos", text: "Busque várias palavras, não só a mais óbvia. Para oração, também: clamar, invocar, suplicar, pedir." },
        { title: "Agrupe", text: "Junte as passagens que dizem a mesma coisa e separe as exceções." },
        { title: "Leia cada uma no contexto", text: "Não um versículo solto, mas o parágrafo em volta. Aqui cai metade dos supostos textos-prova." },
        { title: "Escreva a conclusão e a tensão", text: "O que está claro e o que fica como pergunta?" },
      ],
      callout:
        "Exemplo: o tema do estrangeiro, de Levítico 19:34, passando por Rute e Jonas, até Efésios 2. Observe o que cada passo acrescenta.",
    },
    {
      id: "biografisch",
      heading: "4. Estudo de personagens",
      body: [
        "Em um estudo de personagens você acompanha uma pessoa: Abraão, José, Rute, Davi, Pedro, Paulo. É o método mais acessível, porque histórias se guardam melhor que argumentos e trazem uma cronologia embutida.",
        "O risco é o moralismo: reduzir a história a “seja como Daniel” ou “não seja como Saul”. A maioria das pessoas na Bíblia é complexa demais para isso. Davi é ao mesmo tempo o homem segundo o coração de Deus e o que mandou matar Urias, e o relato não os apresenta como capítulos separados.",
        "Uma pergunta mais forte que “o que posso aprender com essa pessoa” é: o que Deus está fazendo nesta vida e onde ela se desvia? Assim a pessoa continua humana e a história não fica rasa.",
      ],
      steps: [
        { title: "Reúna todas as passagens", text: "Também as referências posteriores em outros lugares: Hebreus 11 e as cartas muitas vezes acrescentam algo." },
        { title: "Desenhe uma linha do tempo", text: "Os fatos em ordem, com idade e lugar quando se souber." },
        { title: "Procure os pontos de virada", text: "Onde essa vida muda de rumo e o que leva a isso?" },
        { title: "Anote as relações", text: "Quem influencia essa pessoa e quem ela influencia?" },
        { title: "Pergunte o que Deus faz", text: "Não só o que a pessoa faz. Muitas vezes esse é o verdadeiro fio da história." },
      ],
      callout:
        "Exemplo: Pedro, de Lucas 5, passando por Mateus 16 e a negação, até João 21 e Atos 10. Cinco momentos, uma linha.",
    },
    {
      id: "boekstudie",
      heading: "5. Estudo de um livro",
      body: [
        "O estudo de um livro é o método mais completo e o que mais pede tempo. Você pega um livro da Bíblia e o trabalha do começo ao fim, prestando atenção à estrutura, ao propósito e ao lugar de cada passagem no todo.",
        "Comece sempre lendo o livro de uma vez, por mais longo que seja. Sem essa visão do conjunto, no capítulo 4 você não vai saber onde está. Com livros curtos (Filipenses, Rute, Jonas, Malaquias) é rápido; para Isaías será preciso reservar uma tarde.",
        "Depois procure a estrutura. Onde estão as dobradiças? Quase todo livro da Bíblia tem uma ou duas, e quando você as encontra entende o desenho. Marcos vira no capítulo 8; Efésios em 4:1; Romanos na passagem para o capítulo 12.",
      ],
      steps: [
        { title: "Leia o livro de uma vez", text: "De uma sentada, sem anotações. Só para ver o conjunto." },
        { title: "Busque o pano de fundo", text: "Quem escreve, para quem, por quê e qual é a situação? Muitas vezes o próprio livro diz." },
        { title: "Faça o seu próprio esquema", text: "Divida o livro em blocos e dê a cada um um título com as suas palavras." },
        { title: "Trabalhe bloco por bloco", text: "Só agora os detalhes, com a estrutura toda na cabeça." },
        { title: "Formule o propósito", text: "Em uma frase: para que este livro foi escrito?" },
      ],
      callout:
        "Um exemplo para começar pequeno: Filipenses. Quatro capítulos, uma sentada e um propósito claro que você pode descobrir por conta própria.",
    },
    {
      id: "woordstudie",
      heading: "6. Estudo de palavras",
      body: [
        "Em um estudo de palavras você segue uma palavra hebraica ou grega pela Escritura. Muitas vezes é o que mais ilumina por minuto, porque você vê logo que uma só palavra em português às vezes traduz duas originais diferentes, e vice-versa.",
        "Não é preciso saber as línguas. Uma visão interlinear que alinha o texto original palavra por palavra basta para ver qual palavra está em cada lugar. A partir dali você procura onde mais a mesma aparece.",
        "O erro clássico é deduzir o significado de uma palavra da sua origem ou das suas partes. As palavras significam o que significam no uso, não o que a etimologia sugere. O segundo erro é enfiar todos os sentidos de uma palavra em uma só passagem; também em grego, uma palavra significa uma coisa só em cada lugar.",
      ],
      steps: [
        { title: "Escolha uma palavra de um versículo", text: "De preferência uma que sustente a frase, não um artigo ou uma preposição." },
        { title: "Procure a palavra original", text: "Com uma visão interlinear ou a função de texto original do versículo." },
        { title: "Reúna as ocorrências", text: "Primeiro no mesmo livro, depois no mesmo autor e então mais além." },
        { title: "Agrupe pelo uso", text: "Que sentidos você vê? Junte as passagens conforme o sentido." },
        { title: "Escolha o sentido que cabe no seu versículo", text: "Pelo contexto imediato, não pelo que soa mais bonito." },
      ],
      callout:
        "Exemplo: as palavras gregas por trás de “amar” em João 21:15-17. Duas palavras diferentes na mesma conversa, e o debate sobre se isso importa já é um estudo instrutivo.",
    },
    {
      id: "combineren",
      heading: "Combinar métodos",
      body: [
        "Na prática quase todo mundo usa mais de um método, e é assim que deve ser. Uma combinação viável para um ano de estudo bíblico seria esta: o estudo de um livro como base constante, uma análise de versículos quando topar com uma passagem densa, um estudo de palavras quando um termo não largar você e, uma vez por trimestre, um estudo temático sobre algo que esteja vivendo.",
        "Seja qual for a escolha, fique com uma coisa: anote o que encontrar. Estudar a Bíblia sem anotações é só ler se achando importante.",
      ],
    },
  ],
  faqs: [
    {
      q: "O que é o método indutivo de estudo bíblico?",
      a: "O método indutivo trabalha em três passos fixos: observar (o que diz literalmente?), interpretar (o que significou para os primeiros leitores?) e aplicar (o que significa agora?). A ordem é essencial: quem começa pela aplicação coloca a própria situação dentro do texto.",
    },
    {
      q: "Qual é o melhor método de estudo bíblico para iniciantes?",
      a: "O indutivo sobre uma passagem narrativa curta. Marcos é um bom ponto de partida: curto, ágil e concreto. O estudo de personagens também funciona bem, porque uma história se guarda melhor que um argumento.",
    },
    {
      q: "Posso fazer um estudo de palavras sem saber grego nem hebraico?",
      a: "Sim. Uma visão interlinear alinha o texto original palavra por palavra, e assim você vê qual palavra original está em cada lugar. A partir dali procura onde mais ela aparece. Saber o idioma enriquece, mas não é indispensável.",
    },
    {
      q: "Como evito colocar a minha opinião no texto?",
      a: "Termine por completo a fase de observação antes de interpretar, anote de propósito em um estudo temático os textos que vão contra a sua conclusão e consulte pelo menos um comentário ou outra pessoa. Quem nunca dá chance de ser contrariado sempre vai achar o que já pensava.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Estudo bíblico: o guia completo",
      description: "Volte ao guia principal sobre estudo bíblico.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Estudo bíblico para iniciantes",
      description: "Um plano de trinta dias.",
    },
    {
      href: "/bijbelboeken",
      label: "Os 66 livros da Bíblia",
      description: "Escolha um livro para o seu primeiro estudo de um livro.",
    },
    {
      href: "/studies",
      label: "Estudos guiados",
      description: "Estudos em que esses métodos já estão aplicados.",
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
    // The books this guide uses as its worked examples, so a reader who wants
    // to try one lands on the book's own introduction.
    {
      href: "/bijbelboeken/filippenzen",
      label: "Filipenses",
      description: "O exemplo para o método indutivo e o estudo de um livro: quatro capítulos, uma sentada.",
    },
    {
      href: "/bijbelboeken/efeziers",
      label: "Efésios",
      description: "O exemplo para a análise de versículos, com a dobradiça em 4:1.",
    },
    {
      href: "/bijbelboeken/ruth",
      label: "Rute",
      description: "Curto o bastante para um primeiro estudo de um livro, e com uma pessoa para acompanhar em um estudo de personagens.",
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
