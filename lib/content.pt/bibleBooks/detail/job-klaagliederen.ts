import type { BookDetail } from "../../../content/bibleBooks/types";

/** Job t/m Klaagliederen. Page-only content, see BookDetail in ../types. */
export const DETAIL_JOB_KLAAGLIEDEREN: BookDetail[] = [
  {
    slug: "job",
    aboutAnswer:
      "Jó trata de um homem piedoso que perde tudo sem saber por quê, e da pergunta se é possível continuar confiando em Deus quando o sofrimento não tem explicação. Depois de longas conversas com os amigos, o próprio Deus fala, e Jó passa a conhecê-lo em vez de entendê-lo.",
    author: {
      answer:
        "O livro de Jó não cita o seu autor. Não se sabe quem o escreveu.",
      detail:
        "Uma antiga tradição judaica no Talmude aponta Moisés como autor. Outros pensam no tempo de Salomão, quando a literatura de sabedoria floresceu em Israel, e outros ainda no período depois do exílio. O que fica claro é que o poeta era um mestre do hebraico: Jó tem mais palavras raras do que qualquer outro livro da Bíblia. Os intérpretes ortodoxos costumam deixar a pergunta sobre o autor em aberto e leem o livro como inspirado, seja quem for que tenha segurado a pena.",
    },
    date: {
      answer:
        "Não há certeza. Os acontecimentos se passam no tempo dos patriarcas, mas as estimativas sobre quando o livro foi escrito vão do tempo de Moisés até depois do exílio.",
      detail:
        "Jó mora na terra de Uz, a leste de Israel, e o seu mundo se parece com o de Abraão: a riqueza é contada em rebanhos, e o próprio Jó oferece sacrifícios pelos filhos, sem sacerdote nem templo. Não há referência à lei, ao êxodo ou aos reis. Justamente por isso o livro fala, acima das fronteiras de povo e de época, a todos os que lutam com um sofrimento sem explicação. Ezequiel já cita Jó como um justo conhecido, ao lado de Noé e Daniel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Prólogo",
        text: "Em prosa, o leitor conhece Jó, rico e temente a Deus. Duas vezes olhamos para dentro do conselho celestial, onde Satanás afirma que Jó só serve a Deus porque tudo vai bem. Jó perde o gado, os servos, os dez filhos e a saúde, e mesmo assim diz: “O SENHOR deu, e o SENHOR tomou; bendito seja o nome do SENHOR.” Três amigos chegam e ficam sete dias calados.",
      },
      {
        range: "3-31",
        chapter: 3,
        title: "Os diálogos",
        text: "Jó começa amaldiçoando o dia do seu nascimento. Seguem três rodadas em que Elifaz, Bildade e Zofar sustentam, cada vez com mais dureza, que Jó deve ter pecado. Jó resiste, deseja um árbitro entre Deus e ele (9:33) e, no meio da escuridão, confessa que o seu Redentor vive (19:25). O poema sobre a sabedoria (capítulo 28) e a última defesa de Jó (29-31) encerram esta parte.",
      },
      {
        range: "32-37",
        chapter: 32,
        title: "Eliú",
        text: "Um ouvinte jovem se conteve por muito tempo e então explode, irado com Jó e com os amigos ao mesmo tempo. Ele defende que Deus fala ao ser humano por meio da dor e da adversidade para trazê-lo de volta do caminho errado. Suas últimas palavras descrevem uma tempestade que se aproxima, e assim ele introduz o momento em que o próprio Deus fala do redemoinho.",
      },
      {
        range: "38-41",
        chapter: 38,
        title: "Deus fala",
        text: "Deus começa com uma pergunta: “Onde estavas tu quando eu fundava a terra?” O que vem depois é um passeio pelo mar e pelas estrelas, pela chuva e pelos animais selvagens, da corça à águia. Jó põe a mão sobre a boca. Num segundo discurso, Deus mostra o beemote e o leviatã, forças que ninguém consegue dominar, mas que não são problema para ele.",
      },
      {
        range: "42",
        chapter: 42,
        title: "Epílogo",
        text: "Jó reconhece que falou de coisas maravilhosas demais para ele e diz: “Com os ouvidos eu ouvira falar de ti; mas agora meus olhos te veem.” Deus repreende os amigos e faz Jó orar por eles. Depois restaura a vida de Jó e lhe dá o dobro do que tinha, e novamente filhos e filhas.",
      },
    ],
    themes: [
      {
        title: "Sofrimento sem explicação",
        text: "O leitor conhece a cena celestial dos capítulos 1 e 2, Jó não. Nem no final ele recebe uma explicação. O livro ensina que há sofrimento que não se explica pela culpa da própria pessoa, e que Deus fica com a última palavra mesmo quando não revela as suas razões (38-42).",
      },
      {
        title: "A falha de uma teoria fechada",
        text: "Os amigos raciocinam assim: quem sofre, pecou (4:7-8; 8:4-6). Muito do que dizem soa piedoso, mas, aplicado a Jó, é cruel. Deus julga que eles não falaram dele o que era correto (42:7). Com isso o livro alerta todo consolador que tem uma explicação depressa demais.",
      },
      {
        title: "Queixar-se com sinceridade diante de Deus",
        text: "Jó não fala sobre Deus, mas com ele, às vezes de modo amargo e cru (capítulos 3, 7 e 10). Mesmo assim se apega a Deus e é justamente a ele que procura. Deus leva isso mais a sério do que a teologia bem-arrumada dos amigos: no final, Jó é chamado quatro vezes de meu servo (42:7-8).",
      },
    ],
    passages: [
      {
        ref: "Jó 1-2",
        chapter: 1,
        title: "O conselho celestial",
        text: "Satanás desafia Deus quanto à fidelidade de Jó, e em pouco tempo Jó perde tudo o que tinha.",
      },
      {
        ref: "Jó 3",
        chapter: 3,
        title: "Jó amaldiçoa o dia em que nasceu",
        text: "Uma das queixas mais sombrias da Bíblia, dita por um homem que não larga Deus.",
      },
      {
        ref: "Jó 19",
        chapter: 19,
        title: "Meu Redentor vive",
        text: "Abandonado por amigos e parentes, Jó confessa: “Pois eu sei que meu Redentor vive” (19:25).",
      },
      {
        ref: "Jó 28",
        chapter: 28,
        title: "Onde se encontra a sabedoria?",
        text: "Um poema sobre mineiros que extraem metais preciosos, enquanto a sabedoria só se encontra no temor ao Senhor.",
      },
      {
        ref: "Jó 38",
        chapter: 38,
        title: "Deus responde do redemoinho",
        text: "Uma torrente de perguntas sobre a criação, que faz Jó se sentir pequeno e ao mesmo tempo o aquieta.",
      },
      {
        ref: "Jó 42",
        chapter: 42,
        title: "Agora meus olhos te veem",
        text: "Jó se encontra com Deus, ora pelos amigos que o feriram e é restaurado.",
      },
    ],
    inScripture: [
      "Jó faz parte dos livros de sabedoria, ao lado de Provérbios e Eclesiastes, e serve de contrapeso para quem transforma Provérbios numa fórmula. Ezequiel cita Jó como exemplo de justiça (Ezequiel 14:14), Tiago aponta para a sua paciência e para o resultado dado pelo Senhor (Tiago 5:11), e Paulo cita Jó 5:13 em 1 Coríntios 3:19.",
      "O desejo de Jó por um árbitro que ponha a mão sobre Deus e o homem ao mesmo tempo (9:33), por uma Testemunha no céu (16:19) e por um Redentor vivo (19:25) soa para os leitores cristãos como uma pergunta respondida em Cristo, o único Mediador entre Deus e a humanidade (1 Timóteo 2:5). E em Cristo vemos um Justo que sofreu sendo de fato inocente.",
    ],
    readingTip:
      "Leia primeiro os capítulos 1-2 e 38-42 em sequência, para conhecer a moldura. Depois avance pelos diálogos em porções pequenas e anote, em uma frase, o que cada um que fala defende. Repare onde Jó se queixa de Deus e onde fala com Deus. Não julgue os amigos depressa demais: o erro deles muitas vezes está na aplicação, e não em cada frase.",
    related: [
      { slug: "psalmen", reason: "Salmos de lamento como o 22 e o 88 dão palavras ao mesmo tipo de sofrimento." },
      { slug: "prediker", reason: "Outro livro de sabedoria que é sincero sobre os limites da compreensão humana." },
      { slug: "jakobus", reason: "Tiago aponta a perseverança de Jó como exemplo para quem é provado." },
    ],
  },
  {
    slug: "psalmen",
    aboutAnswer:
      "Salmos é uma coleção de 150 cânticos e orações com que Israel, e depois a igreja, adora a Deus, clama a ele e se queixa. Eles dão palavras a tudo o que uma pessoa de fé pode atravessar: alegria, medo, culpa, gratidão, dúvida e confiança.",
    author: {
      answer:
        "Os Salmos têm muitos poetas. Os títulos citam Davi em mais de setenta salmos e, além dele, Asafe, os filhos de Coré, Salomão, Hemã, Etã e Moisés, entre outros; parte deles é anônima.",
      detail:
        "No texto hebraico e em algumas traduções, como a Bíblia Livre, o título muitas vezes faz parte do primeiro versículo. O Novo Testamento supõe a autoria de Davi, por exemplo no Salmo 16 (Atos 2:25) e no Salmo 110 (Marcos 12:36). Pesquisadores críticos consideram os títulos acréscimos posteriores e são mais cautelosos com as atribuições. Os intérpretes ortodoxos geralmente os levam a sério como tradição antiga e confiável.",
    },
    date: {
      answer:
        "Os Salmos surgiram ao longo de quase mil anos: de Moisés (Salmo 90), passando por Davi por volta de 1000 a.C., até depois do exílio (Salmos 126 e 137). Como coletânea de cinco livros, o conjunto tomou forma nos séculos depois da volta da Babilônia.",
      detail:
        "Muitos salmos eram cantados no serviço do templo em Jerusalém, com coros e instrumentos, como 1 Crônicas descreve para o tempo de Davi. Outros são orações pessoais que depois entraram no culto. Os cânticos de romagem eram cantados por peregrinos a caminho das festas em Jerusalém. Depois da destruição do templo, a coleção se tornou o livro de oração de um povo no exílio, e depois da sinagoga e dos primeiros cristãos.",
    },
    structure: [
      {
        range: "1-41",
        chapter: 1,
        title: "Livro I",
        text: "Quase todos os salmos deste primeiro livro levam o nome de Davi, e muitos são orações pessoais em momentos de aflição: fugindo de Absalão (Salmo 3), cercado de inimigos, doente ou envergonhado. Aqui também estão lado a lado os Salmos 22 e 23, do abandono até o Pastor. O livro se encerra com um louvor e um duplo amém no fim do Salmo 41.",
      },
      {
        range: "42-72",
        chapter: 42,
        title: "Livro II",
        text: "O segundo livro começa com a saudade dos filhos de Coré: “Assim como a corça geme de desejo pelas correntes de águas”. É notável que aqui aparece mais vezes o nome Deus do que o nome SENHOR. O Salmo 51, a confissão de Davi depois do pecado com Bate-Seba, está nesta parte. O Salmo 72 pede um rei que faça justiça aos pobres e termina com a observação de que ali acabam as orações de Davi.",
      },
      {
        range: "73-89",
        chapter: 73,
        title: "Livro III",
        text: "Asafe começa com uma luta sincera: por que os ímpios se dão bem? Só no santuário de Deus ele entende (Salmo 73). Seguem lamentos por um santuário destruído (Salmos 74 e 79) e o Salmo 88, que termina sem um ponto de luz. O Salmo 89 canta o pacto com Davi e no final pergunta onde estão as antigas bondades de Deus.",
      },
      {
        range: "90-106",
        chapter: 90,
        title: "Livro IV",
        text: "Depois da crise do livro III, o olhar volta para Moisés, o tempo antes dos reis: o Salmo 90 é a oração dele sobre a brevidade da vida humana. Então se ouve repetidas vezes que o SENHOR reina (Salmos 93 e 96-99). Os Salmos 103 e 104 louvam a Deus como Perdoador e como Criador, e os Salmos 105-106 contam a história da fidelidade de Deus e da infidelidade de Israel.",
      },
      {
        range: "107-150",
        chapter: 107,
        title: "Livro V",
        text: "O último livro começa com a gratidão por gente que Deus reuniu de todos os cantos da terra. O Salmo 110 fala de um Rei que também é Sacerdote, o Salmo 119 celebra a palavra de Deus em 22 estrofes que seguem o alfabeto hebraico, e os cânticos de romagem (120-134) acompanham os peregrinos a Jerusalém. A coleção termina com cinco salmos que começam e terminam com Aleluia.",
      },
    ],
    themes: [
      {
        title: "O SENHOR é Rei",
        text: "Por trás de todos os lamentos está a convicção de que Deus reina sobre os povos, a natureza e a história. O Salmo 2 coloca o rei ungido diante de povos rebeldes, e os Salmos 93 e 96-99 proclamam que o SENHOR é Rei. Por isso o salmista, mesmo no caos, pode continuar pedindo justiça.",
      },
      {
        title: "Lamento que deságua em confiança",
        text: "Cerca de um terço dos salmos são lamentos. O padrão se repete: invocação, queixa, pedido e uma virada para a confiança ou o louvor, como nos Salmos 13 e 22. O Salmo 88 mostra que essa virada nem sempre vem, e que uma oração assim também está na Bíblia.",
      },
      {
        title: "A palavra de Deus como alegria",
        text: "A coleção começa com alguém que tem prazer na lei do SENHOR (Salmo 1). O Salmo 19 canta a lei ao lado do céu estrelado, e o Salmo 119 diz: “Tua palavra é lâmpada para meus pés e luz para meu caminho.” Lei aqui significa ensino: direção para a vida, e não um peso.",
      },
    ],
    passages: [
      {
        ref: "Salmo 1",
        chapter: 1,
        title: "Os dois caminhos",
        text: "A porta de entrada da coleção: o justo como árvore junto a ribeiros de águas, o ímpio como palha.",
      },
      {
        ref: "Salmo 22",
        chapter: 22,
        title: "Deus meu, Deus meu",
        text: "O lamento que Jesus clama na cruz e que termina em louvor até os confins da terra.",
      },
      {
        ref: "Salmo 23",
        chapter: 23,
        title: "O SENHOR é meu pastor",
        text: "O salmo mais conhecido: pastos verdes, o vale da sombra da morte e uma mesa posta.",
      },
      {
        ref: "Salmo 51",
        chapter: 51,
        title: "Cria em mim um coração puro",
        text: "A confissão de Davi depois de Bate-Seba, o exemplo de arrependimento sincero para toda a igreja.",
      },
      {
        ref: "Salmo 90",
        chapter: 90,
        title: "A oração de Moisés",
        text: "Sobre o Deus eterno e o ser humano passageiro, com o pedido de aprender a contar os nossos dias.",
      },
      {
        ref: "Salmo 139",
        chapter: 139,
        title: "SENHOR, tu me examinas e me conheces",
        text: "Deus conhece o salmista por inteiro, dos pensamentos até a formação no ventre materno.",
      },
    ],
    inScripture: [
      "Junto com Isaías, Salmos é o livro que o Novo Testamento mais cita. Jesus menciona os salmos, ao lado da lei e dos profetas, como escritos que falam dele (Lucas 24:44). Na cruz ele ora os Salmos 22 e 31, e Hebreus constrói grande parte do seu argumento sobre os Salmos 2, 95 e 110.",
      "Os salmos reais apontam para além de Davi e seus filhos: nenhum rei em Jerusalém correspondeu aos Salmos 72 ou 110. Por isso os apóstolos os leem como profecia sobre Cristo, o Filho de Davi (Atos 2:25-36). Paulo exorta a igreja a ensinar uns aos outros com salmos e hinos (Colossenses 3:16), e na tradição reformada os salmos são cantados em versão rimada até hoje.",
    ],
    readingTip:
      "Não leia os Salmos como um livro do começo ao fim em poucos dias, mas um ou alguns por dia, em voz alta ou orando. Leia também o título e pergunte primeiro que tipo de salmo é: louvor, lamento, gratidão ou sabedoria. Faça uma pequena lista de salmos para momentos diferentes e leia o Salmo 119 em porções de uma ou duas letras por vez.",
    related: [
      { slug: "2-samuel", reason: "A história de Davi por trás de muitos salmos, como o 51 e o 3." },
      { slug: "hebreeen", reason: "Hebreus lê os Salmos 2, 95 e 110 como palavras sobre Cristo." },
      { slug: "klaagliederen", reason: "A mesma linguagem de lamento dos Salmos 74 e 79, voltada para a Jerusalém destruída." },
    ],
  },
  {
    slug: "spreuken",
    aboutAnswer:
      "Provérbios trata de viver com sabedoria diante de Deus no dia a dia: trabalho, dinheiro, fala, amizade, casamento e criação dos filhos. Ensina que a verdadeira sabedoria começa com o temor ao SENHOR e aparece nas escolhas do cotidiano.",
    author: {
      answer:
        "A maior parte é do rei Salomão (1:1; 10:1; 25:1). Além disso, o livro traz palavras dos sábios, de Agur, filho de Jaque, e do rei Lemuel, que transmite as lições da sua mãe.",
      detail:
        "Segundo 1 Reis 4, Salomão pronunciou três mil provérbios; o livro de Provérbios contém uma seleção deles. O capítulo 25 informa que os homens do rei Ezequias copiaram provérbios de Salomão, de modo que a coletânea cresceu em fases. Muitos intérpretes apontam um parentesco entre 22:17-24:22 e o texto egípcio de sabedoria de Amenemope. Pesquisadores críticos são reservados quanto à atribuição a Salomão, e os intérpretes ortodoxos não veem motivo para duvidar dos títulos.",
    },
    date: {
      answer:
        "O núcleo remonta a Salomão, no século 10 a.C. Outra coleção foi reunida por volta de 700 a.C. sob Ezequias, e depois o livro recebeu a forma final; não há certeza sobre quando exatamente.",
      detail:
        "No antigo Oriente Próximo, o ensino de sabedoria fazia parte da corte: rapazes eram preparados para responsabilidades no governo, nos tribunais e no comércio. Provérbios se dirige muitas vezes a um filho, o que combina com essa situação de formação, mas também com a família. O livro não se volta para o templo ou os sacrifícios, mas para a rua, a porta da cidade, o mercado e a casa, onde o povo de Deus precisava mostrar todo dia quem era o seu Deus.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "O elogio da sabedoria",
        text: "Depois do lema de 1:7 vêm longos discursos de um pai ao filho: escolha bem os amigos, não se deixe seduzir, confie no SENHOR de todo o coração (3:5). A Sabedoria aparece como uma mulher que clama nas ruas e, no capítulo 8, conta que já estava presente quando Deus fundou o mundo. O capítulo 9 termina com dois convites: para o banquete da sabedoria ou o da loucura.",
      },
      {
        range: "10-22",
        chapter: 10,
        title: "Provérbios de Salomão",
        text: "A partir daqui a forma muda: provérbios curtos e soltos, de duas linhas, muitas vezes em contraste. O justo e o ímpio, o diligente e o preguiçoso, o sábio e o tolo estão sempre frente a frente. Os assuntos mudam a cada versículo: agir com honestidade (11:1), uma resposta suave (15:1), o poder da língua (18:21), o trato com pobres e ricos.",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Palavras dos sábios",
        text: "A partir de 22:17, um mestre volta a falar pessoalmente ao aluno. Ele adverte contra roubar os pobres, contra ser fiador, contra a embriaguez e contra a inveja dos maus. Um pequeno acréscimo (24:23-34) termina com uma cena cheia de humor: o campo do preguiçoso, tomado de espinhos, como lição para quem enxerga.",
      },
      {
        range: "25-29",
        chapter: 25,
        title: "Reunidos pelos homens de Ezequias",
        text: "Esta série usa muitas comparações tiradas do cotidiano: água fria para quem tem sede, uma cidade sem muros, um cão que volta ao seu vômito. Aqui está também o chamado a dar pão ao inimigo quando ele tem fome (25:21-22). O capítulo 26 põe lado a lado dois provérbios sobre responder ao tolo, que parecem se contradizer.",
      },
      {
        range: "30-31",
        chapter: 30,
        title: "Agur e Lemuel",
        text: "Agur começa com modéstia: diz que não aprendeu a sabedoria e pergunta quem subiu ao céu. Pede para não ter nem pobreza nem riqueza e enumera coisas em séries de três e de quatro. O rei Lemuel transmite o ensino da sua mãe sobre a bebida e a justiça para os pobres. O livro se encerra com um poema alfabético sobre uma mulher forte e sábia que teme ao SENHOR.",
      },
    ],
    themes: [
      {
        title: "O temor ao SENHOR",
        text: "“O temor ao SENHOR é o princípio do conhecimento” (1:7) e “o princípio da sabedoria” (9:10). Em Provérbios, portanto, sabedoria nunca é só esperteza ou experiência de vida: ela começa com reverência por Deus e confiança nele (3:5-7). Por isso o tolo não é alguém burro, mas alguém que vive como se Deus não existisse.",
      },
      {
        title: "O poder das palavras",
        text: "Nenhum assunto volta tantas vezes quanto a fala. Morte e vida estão no poder da língua (18:21), quem fala muito não escapa da transgressão (10:19) e uma resposta suave desvia o furor (15:1). A fofoca, a bajulação, a mentira e a briga são desmascaradas repetidamente.",
      },
      {
        title: "Trabalho, dinheiro e honestidade",
        text: "Provérbios manda o preguiçoso aprender com a formiga (6:6) e elogia a diligência, mas também adverte contra a pressa de enriquecer e contra a balança enganosa (11:1). Quem oprime o pobre insulta o seu Criador (14:31). Neste livro, a economia é uma questão moral.",
      },
    ],
    passages: [
      {
        ref: "Provérbios 3",
        chapter: 3,
        title: "Confia no SENHOR",
        text: "“Confia no SENHOR com todo o teu coração; e não te apoies em teu próprio entendimento” (3:5).",
      },
      {
        ref: "Provérbios 6",
        chapter: 6,
        title: "Vai até a formiga",
        text: "Uma lição para o preguiçoso, seguida de seis coisas que o SENHOR odeia, e até sete.",
      },
      {
        ref: "Provérbios 8",
        chapter: 8,
        title: "A Sabedoria na criação",
        text: "A Sabedoria conta que estava com Deus quando ele preparava os céus, como sua companheira e alegria.",
      },
      {
        ref: "Provérbios 26",
        chapter: 26,
        title: "Responder ao tolo",
        text: "Dois provérbios que parecem se contradizer e que juntos ensinam que a sabedoria precisa avaliar cada situação.",
      },
      {
        ref: "Provérbios 31",
        chapter: 31,
        title: "A mulher virtuosa",
        text: "Um poema alfabético final sobre uma mulher que trabalha, cuida, negocia e teme ao SENHOR.",
      },
    ],
    inScripture: [
      "Provérbios é um dos três livros de sabedoria, e Jó e Eclesiastes guardam as suas bordas: o que costuma acontecer de um jeito nem sempre acontece assim. O Novo Testamento cita o livro várias vezes: Hebreus 12:5-6 sobre a disciplina do Senhor (3:11-12), Romanos 12:20 sobre dar pão ao inimigo (25:21-22), e Tiago e Pedro sobre Deus que dá graça aos humildes (3:34). Em muitos aspectos, a carta de Tiago é um Provérbios para a igreja.",
      "Jesus diz que é maior que Salomão (Mateus 12:42), e Paulo chama Cristo de sabedoria de Deus (1 Coríntios 1:24), em quem estão escondidos todos os tesouros da sabedoria (Colossenses 2:3). Por isso muitos pais da igreja e reformadores leram a Sabedoria de Provérbios 8 à luz de Cristo.",
    ],
    readingTip:
      "Leia os capítulos 1 a 9 como um texto contínuo. Depois leia por dia um capítulo dos provérbios soltos; são 31 ao todo, tantos quantos os dias de um mês longo. Leia devagar, escolha um provérbio que tocar você e leve-o consigo o dia inteiro. Lembre que provérbios são regras gerais, e não garantias.",
    related: [
      { slug: "prediker", reason: "Outro livro de sabedoria, que mostra onde as regras gerais deixam de funcionar." },
      { slug: "jakobus", reason: "A carta que aplica à igreja a sabedoria prática de Provérbios." },
      { slug: "1-koningen", reason: "A história de Salomão, sua oração por sabedoria e sua queda posterior." },
    ],
  },
  {
    slug: "prediker",
    aboutAnswer:
      "Eclesiastes trata da busca por um sentido duradouro numa vida passageira como um sopro. O autor examina a sabedoria, o prazer, o trabalho e os bens, e chega a uma alegria sóbria nos dons de Deus e à reverência por Deus.",
    author: {
      answer:
        "O autor se apresenta como o Pregador, filho de Davi e rei em Jerusalém (1:1). A tradição judaica e a cristã leram isso como referência a Salomão.",
      detail:
        "A palavra hebraica Qohelet significa algo como aquele que reúne uma assembleia. O nome de Salomão não aparece em lugar nenhum, e o final (12:9-14) fala do Pregador em terceira pessoa. Por isso muitos intérpretes, inclusive conservadores, pensam num sábio posterior que escreve no papel de Salomão. Segundo eles, a linguagem se parece com o hebraico tardio. Outros continuam defendendo Salomão como autor, possivelmente no fim da vida.",
    },
    date: {
      answer:
        "Se Salomão é o autor, é do século 10 a.C. Quem lê a linguagem como hebraico tardio data o livro depois do exílio, por volta do século 4 ou 3 a.C. Não há uma resposta definitiva.",
      detail:
        "O livro não traz marcas de uma crise política específica. Ele olha para coisas que acontecem em todos os séculos: injustiça no tribunal, um rei que é melhor não contrariar, ricos que não conseguem dormir, herdeiros que desperdiçam o que outro construiu. Os primeiros leitores eram pessoas de fé que conheciam a sabedoria de Provérbios e esbarravam nos limites dela. Na sinagoga, Eclesiastes é lido na festa das Cabanas, a festa da colheita e das moradias temporárias.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "O grande experimento",
        text: "O livro começa com “Futilidade das futilidades” e um poema sobre o sol, o vento e os rios que giram sem parar sem que surja nada novo. Depois o Pregador descreve como, sendo rei, experimentou de tudo: estudo, riso, vinho, construções, jardins, cantores e tesouros. O sábio e o tolo morrem do mesmo jeito. Mesmo assim, o capítulo 2 termina com um primeiro raio de luz: comer, beber e ver o bem no trabalho vem da mão de Deus.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "Tempo e injustiça",
        text: "Tudo tem o seu tempo: nascer e morrer, chorar e rir. Deus pôs no coração do ser humano a sensação de eternidade (3:11), mas ninguém alcança a obra dele por inteiro. O Pregador vê as lágrimas dos oprimidos que não têm consolador, o trabalho solitário e o valor da companhia: melhor dois do que um. Ele adverte contra promessas apressadas a Deus e contra o amor ao dinheiro, que nunca se satisfaz.",
      },
      {
        range: "7-10",
        chapter: 7,
        title: "Sabedoria debaixo do sol",
        text: "Em provérbios curtos, o Pregador pesa o que é melhor: um bom nome, a casa em luto, a paciência. Reconhece que não há na terra um justo que nunca peque (7:20) e que ninguém consegue desvendar a obra de Deus. Como o mesmo destino espera a todos, ele convida a comer o pão com alegria e a fazer o que estiver ao alcance das mãos. O capítulo 10 mostra como é pequena a tolice que estraga muita sabedoria.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Conclusão",
        text: "Lance o seu pão sobre as águas: tenha coragem de dar e de empreender sem enxergar tudo. Aproveite a juventude, mas saiba que Deus julga. “Lembra-te de teu Criador nos dias de tua juventude” (12:1), antes que chegue a velhice, descrita em imagens como uma casa que desmorona. O pó volta à terra, o espírito a Deus. O final resume: tema a Deus e guarde os seus mandamentos.",
      },
    ],
    themes: [
      {
        title: "Tudo é passageiro",
        text: "A palavra que a Bíblia Livre traduz por futilidade emoldura o livro (1:2; 12:8). Ela não quer dizer que tudo é sem valor, mas que nada permanece e nada se pode segurar. Quem faz do trabalho, do prazer ou do conhecimento a base da vida está tentando agarrar fumaça.",
      },
      {
        title: "A vida como dom da mão de Deus",
        text: "Sete vezes o Pregador volta ao comer, ao beber e à alegria no trabalho (entre outros, 2:24; 3:13; 9:7). Não é um viver para o prazer por desespero, mas receber o que Deus dá, dentro dos limites que ele põe. Quem não pode controlar tudo pode, mesmo assim, ser grato.",
      },
      {
        title: "Morte, eternidade e juízo",
        text: "A morte relativiza toda conquista (2:16; 9:5). Ao mesmo tempo, Deus pôs a eternidade no coração (3:11) e trará toda obra a juízo (12:14). Essa tensão entre o passageiro e o eterno dá ao livro a sua seriedade.",
      },
    ],
    passages: [
      {
        ref: "Eclesiastes 1",
        chapter: 1,
        title: "Nada de novo debaixo do sol",
        text: "A abertura sobre o ciclo sem fim do sol, do vento e da água, e o ser humano que não tira disso proveito duradouro.",
      },
      {
        ref: "Eclesiastes 3",
        chapter: 3,
        title: "Um tempo para tudo",
        text: "O conhecido poema sobre nascer e morrer, plantar e arrancar, calar e falar.",
      },
      {
        ref: "Eclesiastes 4",
        chapter: 4,
        title: "Melhor dois do que um",
        text: "Sobre amizade e cooperação, com a imagem do cordão de três dobras que não se rompe depressa.",
      },
      {
        ref: "Eclesiastes 9",
        chapter: 9,
        title: "Coma o seu pão com alegria",
        text: "Como a vida é curta, um convite a desfrutar o que Deus dá e a trabalhar com vigor.",
      },
      {
        ref: "Eclesiastes 12",
        chapter: 12,
        title: "Lembre-se do Criador",
        text: "A velhice em imagens, o cordão de prata que se solta e a conclusão: tema a Deus e guarde os seus mandamentos.",
      },
    ],
    inScripture: [
      "Eclesiastes se lê como uma longa meditação sobre Gênesis 3: o ser humano foi tirado do pó e volta ao pó (Eclesiastes 3:20; 12:7), e o seu trabalho é feito com fadiga e suor. Ao lado de Provérbios, o livro lembra que a sabedoria não é garantia de sucesso. Paulo escreve que a criação ficou sujeita à futilidade, com esperança (Romanos 8:20), e assim usa a linguagem de Eclesiastes.",
      "A parábola de Jesus sobre o rico insensato (Lucas 12:16-21) soa como um eco de Eclesiastes 2. E onde o Pregador vê que todo o trabalho debaixo do sol acaba na morte, Paulo anuncia, depois da ressurreição de Cristo, que o trabalho dos que creem não é vão no Senhor (1 Coríntios 15:58).",
    ],
    readingTip:
      "Leia Eclesiastes em uma ou duas vezes, para sentir o movimento, e sublinhe cada vez que aparecer debaixo do sol e cada convite a desfrutar. Diante de afirmações difíceis, pergunte se o Pregador está constatando, investigando ou recomendando algo. Leia o final (12:9-14) como os óculos com que o todo deve ser visto, e não como um acréscimo solto.",
    related: [
      { slug: "spreuken", reason: "As regras gerais da sabedoria cujos limites Eclesiastes mostra com sinceridade." },
      { slug: "job", reason: "Outro livro de sabedoria que não disfarça o sofrimento nem o mistério de Deus." },
      { slug: "1-corinthiers", reason: "Capítulo 15: pela ressurreição, o trabalho para o Senhor não é vão." },
    ],
  },
  {
    slug: "hooglied",
    aboutAnswer:
      "Cânticos trata do amor entre uma noiva e seu noivo: desejo, busca, encontro e fidelidade. Além disso, a igreja desde cedo viu nele uma imagem do amor entre Deus e o seu povo, ou entre Cristo e a igreja.",
    author: {
      answer:
        "O título diz “Cântico dos cânticos, que é de Salomão” (1:1). A tradição vê Salomão como o poeta; o hebraico também pode significar que o cântico é dedicado a ele ou fala dele.",
      detail:
        "Segundo 1 Reis 4, Salomão escreveu mais de mil cânticos, e o nome dele aparece várias vezes no livro. Muitos estudiosos veem Cânticos como uma coletânea de canções de amor de vários poetas, reunida mais tarde sob o nome de Salomão. Se é uma única história com uma linha contínua ou uma coleção de canções soltas, é algo que nem os intérpretes ortodoxos decidiram. O certo é que foi escrito com grande arte.",
    },
    date: {
      answer:
        "Se Salomão é o poeta, é do século 10 a.C. Por causa de palavras que podem indicar um hebraico mais tardio ou influência persa, outros pensam numa época posterior. A data continua incerta.",
      detail:
        "As canções respiram a terra de Israel: vinhas e romãs, o Líbano e En-Gedi, Sarom e os montes de Gileade. A comparação da noiva com Tirza e Jerusalém (6:4) cita duas capitais lado a lado, o que alguns veem como sinal de uma data antiga. Na tradição judaica, Cânticos é lido na Páscoa, a festa da libertação do Egito, como canção sobre o amor de Deus por Israel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Desejo",
        text: "O cântico começa no meio do desejo: a noiva quer ser beijada e procura saber onde o amado apascenta o rebanho. Ela está queimada de sol e se sente insegura; ele a chama de bela. No capítulo 2, ele a convida a sair para a primavera, porque o inverno passou. Pela primeira vez se ouve o apelo às filhas de Jerusalém para não despertar o amor até que ele queira.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Procurar e encontrar",
        text: "De noite, a noiva procura o amado pelas ruas até achá-lo. Então se aproxima um cortejo vindo do deserto: a liteira de Salomão no dia do seu casamento. No capítulo 4, o noivo descreve a noiva de alto a baixo e a chama de jardim fechado. Depois de uma segunda cena noturna, em que ela demora a abrir, ela o descreve às filhas de Jerusalém.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "Reencontro",
        text: "A noiva sabe onde está o amado: no jardim dele, e ela é dele, e ele é dela (6:3). O noivo volta a elogiá-la, impressionante como um exército com bandeiras. O capítulo 7 traz uma nova descrição da beleza dela, agora dos pés para cima, e termina com o convite dela para irem juntos aos campos e às vinhas.",
      },
      {
        range: "8",
        chapter: 8,
        title: "A força do amor",
        text: "O último capítulo traz o ponto alto do livro: “Põe-me como selo sobre o teu coração”, pois o amor é forte como a morte e muitas águas não conseguem apagá-lo. Quem quisesse dar todos os seus bens por um amor assim seria desprezado. Seguem trechos curtos sobre uma irmã pequena e uma vinha, e o cântico termina com um chamado pelo amado.",
      },
    ],
    themes: [
      {
        title: "O amor como dom do Criador",
        text: "Cânticos celebra o amor físico sem vergonha e sem grosseria, como um eco de Gênesis 2, onde o homem e a mulher estavam nus e não se envergonhavam. O fato de este livro estar na Bíblia diz que o desejo, a beleza e a ternura dentro do casamento são bons dons de Deus.",
      },
      {
        title: "Esperar o momento certo",
        text: "Três vezes a noiva pede às filhas de Jerusalém que não despertem o amor até que ele queira (2:7; 3:5; 8:4). O amor é poderoso e por isso não deve ser forçado nem atiçado cedo demais. O livro une paixão e paciência.",
      },
      {
        title: "Amor exclusivo e fiel",
        text: "“Eu sou do meu amado, e meu amado é meu” (6:3; compare 2:16). O amor de Cânticos não se divide e não se compra (8:7). É forte como a morte, uma imagem de dedicação sem condições que permanece até o fim (8:6).",
      },
    ],
    passages: [
      {
        ref: "Cânticos 2",
        chapter: 2,
        title: "Levanta-te e vem",
        text: "A rosa de Sarom, a bandeira do amor e o convite para entrar na primavera.",
      },
      {
        ref: "Cânticos 3",
        chapter: 3,
        title: "Busca na noite",
        text: "A noiva procura aquele a quem a sua alma ama, e o cortejo de casamento de Salomão passa.",
      },
      {
        ref: "Cânticos 4",
        chapter: 4,
        title: "Tu és bela",
        text: "O noivo admira a noiva e a chama de jardim fechado e fonte selada.",
      },
      {
        ref: "Cânticos 5",
        chapter: 5,
        title: "Meu amado é radiante e rosado",
        text: "Depois de um desencontro, a noiva descreve com admiração quem é o seu amado.",
      },
      {
        ref: "Cânticos 8",
        chapter: 8,
        title: "Forte como a morte",
        text: "O selo sobre o coração e um amor que nenhuma água apaga e nenhum dinheiro compra.",
      },
    ],
    inScripture: [
      "Cânticos está numa longa linha bíblica em que o casamento ocupa o centro, de Gênesis 2 até os profetas. Oseias, Isaías e Ezequiel descrevem o pacto de Deus com Israel como um casamento, e a dor de Deus pela idolatria como a dor diante da infidelidade. Assim surgiu a leitura de Cânticos como canção sobre Deus e o seu povo.",
      "No Novo Testamento, Jesus se chama de Noivo (Marcos 2:19), Paulo compara o amor entre marido e mulher com o de Cristo e a igreja (Efésios 5:25-32), e Apocalipse termina com as bodas do Cordeiro (Apocalipse 19:7-9). Bernardo de Claraval escreveu dezenas de sermões sobre Cânticos, e também na Segunda Reforma holandesa o livro foi lido de modo espiritual. A leitura literal e a espiritual não precisam excluir uma à outra.",
    ],
    readingTip:
      "Leia Cânticos primeiro no sentido literal e de uma vez, como poesia. Repare em quem está falando: a noiva, o noivo ou o coro; muitas Bíblias indicam isso na margem. Leve as imagens a sério como imagens da terra e da cultura daquele tempo. Só depois pergunte o que o livro diz sobre o casamento e sobre o amor de Deus.",
    related: [
      { slug: "genesis", reason: "Capítulo 2: a criação do homem e da mulher e o começo do casamento." },
      { slug: "hosea", reason: "A fidelidade de Deus ao seu povo infiel, retratada num casamento." },
      { slug: "efeziers", reason: "Capítulo 5: o casamento como imagem de Cristo e a igreja." },
    ],
  },
  {
    slug: "jesaja",
    aboutAnswer:
      "Isaías trata do Deus santo que julga o seu povo infiel e depois o consola e salva. O livro anuncia um Rei da casa de Davi e um Servo sofredor, e termina com um novo céu e uma nova terra.",
    author: {
      answer:
        "O livro apresenta como autor o profeta Isaías, filho de Amoz, que atuou em Jerusalém no século 8 a.C. (1:1). Se o livro inteiro é dele, é uma questão debatida desde o século 18.",
      detail:
        "Muitos estudiosos atribuem os capítulos 40-66 a profetas posteriores da escola de Isaías, sobretudo porque esses capítulos falam a exilados na Babilônia e citam Ciro pelo nome (44:28; 45:1). Os intérpretes ortodoxos geralmente mantêm a unidade do livro. Eles observam que o Novo Testamento atribui as duas partes a Isaías: João 12:38-41 cita Isaías 53 e Isaías 6 e nas duas vezes menciona Isaías. O rolo de Isaías de Qumran contém os 66 capítulos como um só conjunto.",
    },
    date: {
      answer:
        "Isaías atuou de cerca de 740 a.C., o ano da morte do rei Uzias, até depois de 701 a.C. Quem atribui a segunda parte a profetas posteriores a data no século 6 a.C., durante e depois do exílio.",
      detail:
        "Isaías viveu sob quatro reis de Judá: Uzias, Jotão, Acaz e Ezequias. A Assíria era a grande potência que em 722 a.C. deportou o reino do norte, Israel, e em 701 a.C. sitiou também Jerusalém. Acaz buscou apoio na Assíria, Ezequias foi tentado a fazer aliança com o Egito, e Isaías chamou os dois a confiar somente no SENHOR. Uma antiga tradição judaica diz que ele morreu como mártir no reinado de Manassés.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Juízo sobre Judá",
        text: "Deus chama o céu e a terra como testemunhas contra os filhos rebeldes, mas oferece purificação, ainda que os pecados deles sejam como a escarlate (1:18). O cântico da vinha (5) mostra a decepção de Deus. No ano em que Uzias morre, Isaías vê o Senhor no trono e ouve os serafins clamarem: “Santo! Santo! Santo” (6:3). Diante do rei Acaz soa a promessa do Emanuel, que desemboca num menino que nasce (9:6) e num ramo do tronco de Jessé (11).",
      },
      {
        range: "13-27",
        chapter: 13,
        title: "Sobre as nações",
        text: "Uma série de oráculos mostra que o SENHOR não é só o Deus de Israel, mas Juiz de todas as nações: Babilônia, Assíria, Filístia, Moabe, Damasco, Egito e Tiro. Chama a atenção a promessa de que o Egito e a Assíria um dia serão, junto com Israel, uma bênção (19:24-25). Os capítulos 24-27 estendem o juízo à terra inteira, mas falam também de um banquete no monte de Deus, onde ele tragará a morte para sempre.",
      },
      {
        range: "28-39",
        chapter: 28,
        title: "Ais e confiança",
        text: "Seis vezes se ouve um ai contra líderes que confiam no Egito em vez do SENHOR. Depois do juízo sobre Edom vem a imagem do deserto que floresce como a rosa (35). Os capítulos 36-39 contam em prosa como o rei assírio Senaqueribe sitia Jerusalém, como Ezequias ora e a cidade é salva de modo admirável, e como depois Ezequias mostra os seus tesouros aos enviados da Babilônia.",
      },
      {
        range: "40-55",
        chapter: 40,
        title: "Consolo",
        text: "“Consolai, consolai a meu povo” dá o tom: o castigo passou, uma voz chama para abrir um caminho no deserto. Deus, para quem as nações são como uma gota num balde, zomba dos ídolos feitos por mãos humanas. Ele cita Ciro como o seu instrumento para a volta. Por esses capítulos passam quatro cânticos sobre o Servo do SENHOR, com o capítulo 53 mostrando o Servo que sofre pelos pecados dos outros.",
      },
      {
        range: "56-66",
        chapter: 56,
        title: "Restauração",
        text: "Estrangeiros e eunucos recebem um lugar na casa de Deus, que será casa de oração para todos os povos (56:7). Deus desmascara o jejum que anda junto com a exploração (58). Jerusalém é chamada a se levantar e resplandecer (60), e o Ungido anuncia boas novas aos pobres (61). O livro termina com um novo céu e uma nova terra e com uma séria advertência.",
      },
    ],
    themes: [
      {
        title: "O Santo de Israel",
        text: "O nome preferido de Isaías para Deus é o Santo de Israel, e ele aparece nas duas metades do livro. Desde a visão do capítulo 6, Isaías sabe que a santidade de Deus é ao mesmo tempo mortal e purificadora: a brasa viva tira a sua culpa. Essa santidade julga o povo e o salva.",
      },
      {
        title: "O remanescente",
        text: "O juízo é real, mas não é o fim. O filho de Isaías se chama Sear-Jasube, que significa um resto voltará (7:3), e o toco que sobra de uma árvore derrubada é uma semente santa (6:13). Desse pequeno começo Deus faz crescer um novo povo (10:20-22; 11:1).",
      },
      {
        title: "O Rei e o Servo",
        text: "A primeira parte promete um Rei da casa de Davi, Maravilhoso, Conselheiro, Deus Forte (9:6-7; 11:1-10). A segunda parte fala de um Servo desprezado, por cujas feridas vem a cura (53:5). Só no Novo Testamento se revela que o Rei e o Servo são uma única Pessoa.",
      },
    ],
    passages: [
      {
        ref: "Isaías 6",
        chapter: 6,
        title: "A visão do chamado",
        text: "O Senhor num trono alto e elevado, os serafins, a brasa viva e “Eis-me aqui! Envia-me!” (6:8).",
      },
      {
        ref: "Isaías 7 e 9",
        chapter: 7,
        title: "Emanuel",
        text: "O sinal da virgem que dá à luz um Filho, e o menino que nos nasce, com o governo sobre os ombros.",
      },
      {
        ref: "Isaías 40",
        chapter: 40,
        title: "Consolai o meu povo",
        text: "O consolo de Deus para os exilados, que desemboca na promessa de novas forças para os que esperam no SENHOR.",
      },
      {
        ref: "Isaías 53",
        chapter: 53,
        title: "O Servo sofredor",
        text: "“Ele foi ferido por nossas transgressões … e por suas feridas fomos curados” (53:5).",
      },
      {
        ref: "Isaías 55",
        chapter: 55,
        title: "Vinde às águas",
        text: "Um convite aos sedentos que não têm dinheiro e a garantia de que a palavra de Deus não volta vazia.",
      },
      {
        ref: "Isaías 65",
        chapter: 65,
        title: "Um novo céu e uma nova terra",
        text: "A promessa de Deus de um mundo recriado, sem choro, em que o lobo e o cordeiro se alimentam juntos.",
      },
    ],
    inScripture: [
      "No Novo Testamento, Isaías é citado pelo nome mais vezes que qualquer outro profeta. Mateus vê no nascimento de Jesus o cumprimento da promessa do Emanuel (Mateus 1:23), João Batista é a voz que clama no deserto (Isaías 40:3), e Jesus lê Isaías 61 em Nazaré e diz que se cumpriu naquele dia (Lucas 4:16-21).",
      "Filipe explica Isaías 53 ao eunuco etíope e lhe anuncia Jesus (Atos 8:32-35). Paulo cita Isaías para mostrar que também os gentios são chamados à salvação (Romanos 10 e 15), e Apocalipse 21 retoma o novo céu e a nova terra de Isaías 65. Não é à toa que Isaías é chamado o evangelista do Antigo Testamento.",
    ],
    readingTip:
      "Não leia Isaías de uma vez, mas por blocos, tendo em mente os reis de Judá; 2 Reis 15-20 dá o pano de fundo da primeira parte. Marque os nomes de Deus e cada lugar em que aparece um futuro Rei ou Servo. Nos oráculos sobre as nações, um mapa ajuda. Quem tem pouco tempo pode começar com os capítulos 6, 40 e 52-53.",
    related: [
      { slug: "2-koningen", reason: "A história de Acaz e Ezequias, com o mesmo cerco de Isaías 36-39." },
      { slug: "micha", reason: "Um contemporâneo de Isaías com mensagem parecida sobre justiça e o Governante que virá." },
      { slug: "mattheus", reason: "O evangelho que vê as promessas de Isaías sobre o Emanuel e o Servo cumpridas em Jesus." },
    ],
  },
  {
    slug: "jeremia",
    aboutAnswer:
      "Jeremias trata dos últimos anos do reino de Judá e do profeta que teve de anunciar a ruína de Jerusalém. O livro mostra o juízo de Deus sobre um povo infiel, mas também a sua promessa de retorno e de um novo pacto, escrito no coração.",
    author: {
      answer:
        "O livro contém as palavras do profeta Jeremias, filho de Hilquias, de uma família de sacerdotes de Anatote (1:1). Seu secretário Baruque escreveu grande parte delas, como o próprio livro conta (36:4).",
      detail:
        "Jeremias ditou suas profecias a Baruque, e quando o rei Jeoaquim queimou o rolo, Baruque escreveu tudo de novo, com o acréscimo de mais palavras (36:32). Existem duas formas do livro: a tradução grega é cerca de um oitavo mais curta e tem uma ordem diferente do texto hebraico. Pesquisadores críticos contam com uma edição posterior; os intérpretes ortodoxos veem o livro como obra de Jeremias e Baruque.",
    },
    date: {
      answer:
        "Jeremias profetizou desde o décimo terceiro ano do rei Josias, 627 a.C., até depois da queda de Jerusalém em 586 a.C. O último capítulo menciona um acontecimento de cerca de 560 a.C., portanto o livro recebeu a forma final depois disso.",
      detail:
        "Foram anos dramáticos. Josias reformou o culto, mas morreu em batalha em 609 a.C. Depois disso Judá virou joguete entre o Egito e a Babilônia. Nabucodonosor venceu o Egito em Carquêmis (605 a.C.), deportou o rei Joaquim em 597 a.C. e destruiu Jerusalém e o templo em 586 a.C. Jeremias viveu tudo isso: foi ridicularizado, preso e por fim levado para o Egito, contra a vontade, por compatriotas em fuga.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Chamado e acusação",
        text: "Deus conhecia Jeremias antes de ele nascer e lhe dá palavras para arrancar e derrubar, edificar e plantar. Duas imagens confirmam o chamado: um ramo de amendoeira e uma panela fervendo vinda do norte. O povo abandonou a fonte de água viva em troca de cisternas rachadas (2:13). Na porta do templo, Jeremias avisa que o edifício não é esconderijo para quem pratica a injustiça (7).",
      },
      {
        range: "11-20",
        chapter: 11,
        title: "As confissões",
        text: "Até os homens da sua cidade natal querem matar Jeremias. Em seus lamentos ele fala diretamente com Deus, às vezes desesperado. Gestos simbólicos tornam a mensagem visível: um cinto de linho apodrecido, o oleiro que refaz um vaso que não deu certo, um jarro despedaçado. Depois de uma noite no tronco, Jeremias diz que quer se calar, mas que a palavra arde como fogo em seus ossos (20:9).",
      },
      {
        range: "21-33",
        chapter: 21,
        title: "Reis e restauração",
        text: "Jeremias julga os reis de Judá, mas promete um Renovo justo de Davi, chamado “O SENHOR é nossa justiça” (23:6). Desmascara falsos profetas, prediz setenta anos sob a Babilônia e escreve aos exilados que construam casas e busquem a paz da cidade (29:7). Os capítulos 30-33 são chamados o livro da consolação: retorno, o novo pacto e um campo que Jeremias compra enquanto o inimigo está às portas.",
      },
      {
        range: "34-45",
        chapter: 34,
        title: "Cerco e queda",
        text: "Em prosa, o livro conta como o rei Jeoaquim queima o rolo pedaço por pedaço e como Jeremias é jogado numa cisterna cheia de lama, de onde o etíope Ebede-Meleque o salva. Jerusalém cai (39). Os que ficaram assassinam o governador Gedalias e fogem para o Egito, contra a palavra de Deus, e lá Jeremias continua advertindo. Um capítulo curto anima Baruque.",
      },
      {
        range: "46-52",
        chapter: 46,
        title: "Sobre as nações",
        text: "Jeremias foi chamado para ser profeta às nações (1:5), e aqui se ouvem seus oráculos contra o Egito, a Filístia, Moabe, Amom, Edom, Damasco e Elão. O mais longo é o oráculo sobre a própria Babilônia (50-51): também a potência mundial que destruiu Jerusalém cai. O livro termina com um relato da queda de Jerusalém e da libertação do rei Joaquim na Babilônia.",
      },
    ],
    themes: [
      {
        title: "Um coração doente e um coração novo",
        text: "O coração é enganoso, mais que qualquer outra coisa (17:9). Jeremias vê que o problema do povo é mais profundo que pecados isolados: o próprio coração está corrompido, como um leopardo que não consegue mudar as suas manchas (13:23). Por isso Deus promete, em 31:33, escrever a sua lei no coração.",
      },
      {
        title: "Profecia verdadeira e falsa",
        text: "Muitas vezes Jeremias está sozinho diante de profetas que prometem paz onde não há paz (6:14; 23). O confronto com Hananias, que quebra o jugo de madeira do pescoço de Jeremias (28), mostra como pode ser difícil distinguir. O critério, no fim, é se a palavra vem do próprio Deus e se cumpre.",
      },
      {
        title: "Esperança no meio do juízo",
        text: "A mensagem de Jeremias é em geral sombria, mas nunca sem esperança. Ele escreve aos exilados que Deus tem para eles pensamentos de paz (29:11), promete o retorno (30-31) e compra um campo durante o cerco, como sinal de que campos voltarão a ser comprados (32).",
      },
    ],
    passages: [
      {
        ref: "Jeremias 1",
        chapter: 1,
        title: "O chamado",
        text: "Um jovem que diz não saber falar e um Deus que põe as suas palavras na boca dele.",
      },
      {
        ref: "Jeremias 7",
        chapter: 7,
        title: "O sermão do templo",
        text: "Uma advertência contra confiar no templo sem praticar a justiça, citada por Jesus na purificação do templo.",
      },
      {
        ref: "Jeremias 18",
        chapter: 18,
        title: "Na casa do oleiro",
        text: "Deus como o Oleiro que molda o povo e pode remodelá-lo, se ele se converter.",
      },
      {
        ref: "Jeremias 29",
        chapter: 29,
        title: "A carta aos exilados",
        text: "Construam casas, plantem pomares, busquem a paz da cidade e saibam que depois de setenta anos Deus olha por vocês.",
      },
      {
        ref: "Jeremias 31",
        chapter: 31,
        title: "O novo pacto",
        text: "“Darei minha lei em seu interior, e a escreverei em seus corações” (31:33).",
      },
      {
        ref: "Jeremias 36",
        chapter: 36,
        title: "O rolo queimado",
        text: "O rei Jeoaquim corta a palavra de Deus em pedaços e a queima, mas a palavra é escrita de novo.",
      },
    ],
    inScripture: [
      "Jeremias viveu no período descrito em 2 Reis 22-25 e 2 Crônicas 34-36, e a sua predição de setenta anos de exílio é mais tarde lida por Daniel (Daniel 9:2) e lembrada na volta sob Ciro (Esdras 1:1). Lamentações é o canto de luto que segue a sua mensagem.",
      "O Novo Testamento recorre sobretudo ao novo pacto. Na ceia, Jesus fala do novo pacto no seu sangue (Lucas 22:20), e Hebreus 8 cita Jeremias 31:31-34 por inteiro. Mateus vê no choro de Raquel por seus filhos (31:15) uma imagem da matança dos meninos em Belém. Alguns pensavam que Jesus era Jeremias (Mateus 16:14), e de fato ele também chorou por Jerusalém.",
    ],
    readingTip:
      "Jeremias não está em ordem cronológica, por isso tenha à mão uma lista dos reis: Josias, Jeoaquim, Joaquim e Zedequias. Leia os capítulos narrativos 26-29 e 34-45 se perder o fio. Marque as confissões (entre outros, 11-12, 15, 20) e o livro da consolação (30-33), porque ali se ouve o coração do profeta e o de Deus.",
    related: [
      { slug: "klaagliederen", reason: "O lamento sobre a Jerusalém destruída, desde cedo ligado a Jeremias." },
      { slug: "2-koningen", reason: "Os últimos reis de Judá e a queda de Jerusalém, como moldura histórica." },
      { slug: "hebreeen", reason: "Hebreus 8 cita por inteiro a promessa de Jeremias sobre o novo pacto." },
    ],
  },
  {
    slug: "klaagliederen",
    aboutAnswer:
      "Lamentações trata do luto por Jerusalém depois da destruição pela Babilônia em 586 a.C. Em cinco poemas, o povo se queixa do seu sofrimento, reconhece a sua culpa e, no meio das ruínas, se apega à fidelidade de Deus.",
    author: {
      answer:
        "O livro não cita um autor. A tradição judaica e cristã o atribui ao profeta Jeremias, que presenciou a queda de Jerusalém.",
      detail:
        "Essa atribuição é antiga: a tradução grega abre o livro com uma frase sobre Jeremias chorando, e em nossas Bíblias ele vem logo depois das profecias dele. 2 Crônicas 35:25 também conta que Jeremias compôs lamentações, embora ali se trate da morte de Josias. Muitos estudiosos pensam em uma ou mais testemunhas oculares, porque alguns versos soam diferentes de Jeremias. O próprio livro deixa a questão em aberto.",
    },
    date: {
      answer:
        "Pouco depois da destruição de Jerusalém em 586 a.C., provavelmente antes da volta do exílio em 538 a.C. Os detalhes vívidos indicam uma testemunha ocular.",
      detail:
        "Depois de um cerco de um ano e meio, os babilônios tomaram a cidade, queimaram o templo, derrubaram os muros e levaram grande parte da população. Quem ficou vivia entre as ruínas, com fome, humilhação e a pergunta se Deus tinha abandonado o seu povo para sempre. Estes poemas lhes deram palavras. Na tradição judaica, ainda são lidos no dia nove do mês de av, o dia de luto pela destruição do templo.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "A cidade abandonada",
        text: "Jerusalém está sentada sozinha como uma viúva e chora de noite, e várias vezes se ouve que não há consolador. Na metade, a própria cidade começa a falar e pergunta aos que passam se há dor como a dela (1:12). Ela reconhece que o SENHOR é justo, pois foi rebelde (1:18). O poema segue o alfabeto hebraico em 22 versículos.",
      },
      {
        range: "2",
        chapter: 2,
        title: "O dia da ira de Deus",
        text: "O segundo poema diz em voz alta o que incomoda: o próprio Senhor se tornou como um inimigo. Rejeitou o seu altar, entregou o seu santuário e deixou derrubar os muros. Os profetas tiveram visões falsas e tolas e não expuseram a culpa do povo (2:14). O poema termina com imagens de fome quase impossíveis de ler.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Eu sou o homem",
        text: "Agora fala um homem que sentiu a vara de Deus: cercado, posto na escuridão, com a oração barrada. Então, no meio, ele cai em si e decide esperar. As misericórdias de Deus são novas a cada manhã; “grande é a tua fidelidade” (3:23). É bom esperar em silêncio pela salvação do SENHOR, porque o Senhor não rejeita para sempre. O poema tem 66 versículos, três por letra.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Antes e agora",
        text: "O ouro escureceu: os nobres que antes brilhavam como leite estão negros, irreconhecíveis. As crianças pedem pão e ninguém o reparte para elas. O castigo é chamado maior que o de Sodoma, e sacerdotes e profetas têm culpa nisso. O povo esperava a ajuda de um aliado que não veio, e o rei ungido foi capturado.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Oração",
        text: "O final já não é um acróstico, mas ainda tem 22 versículos. O povo ora junto, pedindo que o SENHOR se lembre, e enumera a sua aflição, da herança nas mãos de estranhos aos jovens obrigados a moer. Confessa: ai de nós, porque pecamos (5:16). Pede que Deus converta o povo a si e termina perguntando se ele o rejeitou de vez.",
      },
    ],
    themes: [
      {
        title: "Um luto que se dirige a Deus",
        text: "Lamentações ensina que o luto tem lugar na fé. O livro não passa por cima do sofrimento, mas o leva a Deus, até nos detalhes mais pesados. A rígida forma alfabética (1-4) ajuda a dizer o insuportável, letra por letra.",
      },
      {
        title: "A ira e a fidelidade de Deus",
        text: "O livro diz com franqueza que a destruição é juízo de Deus (2:1-8). Mesmo assim, esse mesmo Deus é a única esperança: as suas misericórdias não têm fim (3:22), e não é de bom grado que ele causa tristeza às pessoas (3:33). O livro segura as duas coisas sem desfazer a tensão.",
      },
      {
        title: "Confessar a culpa sem bode expiatório",
        text: "Ninguém mais leva a culpa. A cidade, os profetas, os sacerdotes e o povo reconhecem o seu pecado (1:18; 4:13; 5:16). É justamente essa sinceridade que abre caminho para a oração por restauração e para o chamado a examinar os próprios caminhos e voltar ao SENHOR (3:40).",
      },
    ],
    passages: [
      {
        ref: "Lamentações 1:12",
        chapter: 1,
        title: "Se há dor como a minha dor",
        text: "Jerusalém pede aos que passam que olhem. A igreja também ouviu nessas palavras o sofrimento de Cristo.",
      },
      {
        ref: "Lamentações 2",
        chapter: 2,
        title: "O Senhor como inimigo",
        text: "Um lamento de sinceridade chocante sobre Deus que rejeitou o próprio santuário e a própria cidade.",
      },
      {
        ref: "Lamentações 3:21-26",
        chapter: 3,
        title: "Novas a cada manhã",
        text: "O ponto de virada do livro: esperança nas misericórdias do SENHOR, no meio da escuridão.",
      },
      {
        ref: "Lamentações 3:31-33",
        chapter: 3,
        title: "Não rejeitado para sempre",
        text: "O Senhor não rejeita para sempre, e não é de bom grado que aflige e entristece as pessoas.",
      },
      {
        ref: "Lamentações 5",
        chapter: 5,
        title: "Converte-nos, SENHOR, a ti",
        text: "Uma oração final coletiva que termina com uma pergunta em aberto a Deus.",
      },
    ],
    inScripture: [
      "Lamentações mostra como as advertências de Levítico 26 e Deuteronômio 28 se cumpriram, até mesmo a fome. A história da queda está em 2 Reis 25 e em Jeremias 39 e 52, e o livro compartilha a sua linguagem com salmos de lamento como o 74, o 79 e o 137. O hino “Tu és fiel, Senhor” se baseia em 3:22-23.",
      "Jesus chorou por Jerusalém quando viu o juízo que atingiria a cidade outra vez (Lucas 19:41-44) e, a caminho da cruz, disse às filhas de Jerusalém que não chorassem por ele, mas por si mesmas (Lucas 23:28). Nele o próprio Deus carregou a ira que Lamentações descreve, para que a fidelidade de 3:23 tivesse a última palavra para o seu povo.",
    ],
    readingTip:
      "Leia um poema de cada vez e deixe-o agir em você; a pressa não combina com um canto de luto. Em cada capítulo, repare em quem fala: um narrador, a cidade, um homem ou o povo inteiro. Leia 3:21-33 bem devagar e pergunte por que o ponto alto da esperança está justamente no meio. Por fim, leia Jeremias 39 ou 52 como pano de fundo.",
    related: [
      { slug: "jeremia", reason: "O profeta que anunciou a queda de Jerusalém e a presenciou." },
      { slug: "psalmen", reason: "Salmos de lamento como o 74, o 79 e o 137 choram a mesma destruição." },
      { slug: "nehemia", reason: "A restauração dos muros de Jerusalém, gerações depois deste luto." },
    ],
  },
];
