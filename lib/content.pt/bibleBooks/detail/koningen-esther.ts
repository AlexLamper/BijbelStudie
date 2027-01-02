import type { BookDetail } from "../../../content/bibleBooks/types";

/** 1 Koningen t/m Esther. Page-only content, see BookDetail in ../types. */
export const DETAIL_KONINGEN_ESTHER: BookDetail[] = [
  {
    slug: "1-koningen",
    aboutAnswer:
      "1 Reis trata do auge de Salomão e da construção do templo em Jerusalém, e da divisão do reino que vem depois. Na segunda metade, o profeta Elias enfrenta o rei Acabe e o culto a Baal.",
    author: {
      answer:
        "1 Reis não cita o seu autor. A tradição judaica (o Talmude) atribui os livros dos Reis ao profeta Jeremias; muitos intérpretes falam, com mais cautela, de um historiador profético desconhecido do tempo do exílio.",
      detail:
        "O autor trabalhou com fontes que ele mesmo cita, como o livro dos feitos de Salomão (11:41) e as crônicas dos reis de Israel e de Judá (14:19, 29). Sua medida é sempre a mesma: o rei serviu somente ao SENHOR, ou deixou de pé os ídolos e os altares nos lugares altos? Como essa medida se aproxima tanto de Deuteronômio, os estudiosos costumam falar de uma historiografia deuteronomista. Quem quer que tenha sido, escreveu como profeta, e não como cronista da corte.",
    },
    date: {
      answer:
        "1 e 2 Reis receberam a forma final durante o exílio na Babilônia, depois de 561 a.C., o ano em que o rei Joaquim foi solto. Os acontecimentos de 1 Reis cobrem aproximadamente os anos de 970 a 850 a.C.",
      detail:
        "Os primeiros leitores estavam na Babilônia, sem templo e sem rei. Para eles, o livro não era saudade do passado, mas uma explicação: como o reino de Salomão pôde cair tanto? A resposta não está no poder da Assíria ou da Babilônia, mas na infidelidade dos reis e do povo. Mesmo assim, o livro mantém a esperança. A oração de Salomão na dedicação já conta com exilados que, numa terra distante, caem em si e oram voltados para este lugar (8:46-50).",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "Salomão",
        text: "Salomão chega ao trono depois de uma disputa de poder com o irmão Adonias e, em Gibeom, pede sabedoria para julgar o povo. Essa sabedoria aparece no caso das duas mulheres e um só menino, e a riqueza, na visita da rainha de Sabá. O coração do bloco é o templo: sete anos de obra, a arca no Santo dos Santos e uma oração que inclui até o estrangeiro. Mas, na velhice, suas muitas mulheres inclinam o seu coração para outros deuses.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "A divisão",
        text: "Roboão se recusa a aliviar as cargas pesadas do pai e ouve os conselheiros jovens. Dez tribos seguem seu próprio caminho com Jeroboão, que constrói altares em Dã e Betel para manter o povo longe de Jerusalém. No norte se sucedem reinados curtos, com conspirações e assassinatos, até que Onri funda a cidade de Samaria e seu filho Acabe se torna rei.",
      },
      {
        range: "17-19",
        chapter: 17,
        title: "Elias",
        text: "Sem aviso, Elias se apresenta a Acabe e anuncia uma seca. Deus cuida dele por meio de corvos junto ao ribeiro de Querite e de uma viúva estrangeira em Sarepta, cujo filho ele recebe de volta da morte. No Carmelo cai o fogo do SENHOR, mas pouco depois Elias foge de Jezabel. No Horebe ele não recebe repreensão, mas pão, descanso, uma voz suave e uma nova missão.",
      },
      {
        range: "20-22",
        chapter: 20,
        title: "Acabe",
        text: "Acabe vence duas batalhas contra Ben-Hadade, da Síria, mas o deixa partir em suas próprias condições. Por causa da vinha de Nabote, Jezabel faz apedrejar um homem inocente, e Elias anuncia o juízo; como Acabe se humilha, o juízo é adiado. No último capítulo, Micaías, filho de Inlá, é o único profeta que fala a verdade. Acabe se disfarça na batalha e mesmo assim é atingido por uma flecha atirada ao acaso.",
      },
    ],
    themes: [
      {
        title: "Sabedoria como dom de Deus",
        text: "A sabedoria de Salomão é um dom, pedido em oração (3:9-12), que aparece no julgamento, no governo e no conhecimento de plantas e animais (capítulo 4). O trágico é que o mesmo rei sábio deixa o coração ser desviado (11:4). A sabedoria só guarda quem continua temendo ao SENHOR.",
      },
      {
        title: "Deus que mora junto do seu povo",
        text: "O templo é o centro do livro. Salomão sabe que o céu dos céus não pode conter Deus (8:27), e mesmo assim Deus promete que seu nome, seus olhos e seu coração estarão nesta casa (9:3). Essa proximidade é graça, mas não é garantia: quem serve a outros deuses perde também o templo (9:6-9).",
      },
      {
        title: "Somente o SENHOR",
        text: "No Carmelo, Elias pergunta até quando o povo hesitará entre dois pensamentos (18:21). Essa pergunta atravessa o livro todo: os bezerros de Jeroboão, o Baal de Jezabel, os lugares altos em Judá. Deus não se deixa dividir, e preserva em Israel sete mil que não dobraram os joelhos diante de Baal (19:18).",
      },
    ],
    passages: [
      {
        ref: "1 Reis 3",
        chapter: 3,
        title: "Salomão pede sabedoria",
        text: "Um sonho em Gibeom, uma oração humilde e logo depois o julgamento sobre o menino de duas mulheres.",
      },
      {
        ref: "1 Reis 8",
        chapter: 8,
        title: "A dedicação do templo",
        text: "A nuvem enche a casa, e Salomão ora pelo pecado, pela seca, pela guerra, pelo exílio e até pelo estrangeiro.",
      },
      {
        ref: "1 Reis 12",
        chapter: 12,
        title: "O reino se divide",
        text: "Um rei que não quer ouvir e um novo rei que coloca bezerros de ouro em Dã e Betel.",
      },
      {
        ref: "1 Reis 17",
        chapter: 17,
        title: "A viúva de Sarepta",
        text: "Uma vasilha de farinha que não se esvazia e um jarro de azeite que não acaba, na casa de uma mulher de fora de Israel.",
      },
      {
        ref: "1 Reis 18",
        chapter: 18,
        title: "Elias no Carmelo",
        text: "Quatrocentos e cinquenta profetas de Baal contra um profeta do SENHOR, e fogo do céu sobre um altar encharcado.",
      },
      {
        ref: "1 Reis 19",
        chapter: 19,
        title: "A voz suave",
        text: "Depois da ventania, do terremoto e do fogo, Deus vem no silêncio a um Elias exausto no Horebe.",
      },
    ],
    inScripture: [
      "1 Reis continua 2 Samuel e mostra o que acontece com a promessa de Deus a Davi (2 Samuel 7). O templo de Salomão completa uma linha que começou no tabernáculo em Êxodo. Crônicas conta mais tarde o mesmo período outra vez, para os que voltaram da Babilônia.",
      "O Novo Testamento também volta muitas vezes a este livro. Jesus diz que alguém maior que Salomão chegou (Mateus 12:42) e fala do seu corpo como o templo (João 2:19-21). Aponta para a viúva de Sarepta para mostrar que a graça de Deus vai além de Israel (Lucas 4:25-26). Tiago diz que Elias era um ser humano sujeito às mesmas paixões que nós, cuja oração foi ouvida (Tiago 5:17-18), e no monte da transfiguração Elias está ao lado do Senhor Jesus.",
    ],
    readingTip:
      "Leia 1 Reis com uma caneta na mão e anote de cada rei duas coisas: quanto tempo reinou e que juízo o autor faz dele. Assim o padrão do livro aparece sozinho. Já os capítulos 17 a 19, leia de uma vez: as histórias de Elias formam um único relato contínuo e assim ficam muito melhores.",
    related: [
      { slug: "2-samuel", reason: "A história anterior: Davi e a promessa de uma casa que durará para sempre." },
      { slug: "2-koningen", reason: "A continuação: Eliseu, a queda de Samaria e por fim a de Jerusalém." },
      { slug: "2-kronieken", reason: "Salomão e os reis de Judá, recontados para os exilados que voltaram." },
    ],
  },
  {
    slug: "2-koningen",
    aboutAnswer:
      "2 Reis trata dos últimos séculos dos reinos de Israel e Judá: os milagres de Eliseu, a queda de Samaria em 722 a.C., as reformas de Ezequias e Josias e a destruição de Jerusalém pela Babilônia.",
    author: {
      answer:
        "2 Reis também não cita um autor; no começo formava um só livro com 1 Reis. A tradição judaica indica Jeremias; outros pensam num historiador profético desconhecido do exílio.",
      detail:
        "A grande semelhança entre 2 Reis 24-25 e Jeremias 52 mostra como o livro está próximo do círculo de Jeremias. Ao mesmo tempo, o autor se refere várias vezes a fontes mais antigas, como as crônicas dos reis de Judá, e inclui longos relatos sobre profetas. O resultado é história escrita com olhar profético: o que decide o desfecho não é quem venceu militarmente, mas como os reis trataram a palavra de Deus.",
    },
    date: {
      answer:
        "2 Reis foi concluído durante o exílio: o último acontecimento citado é a libertação de Joaquim, por volta de 561 a.C. O livro cobre aproximadamente o período de 850 a 561 a.C.",
      detail:
        "Os leitores estavam na Babilônia ou entre as ruínas de Judá. Perguntavam-se se Deus os tinha abandonado ou se era impotente diante dos deuses da Babilônia. 2 Reis dá outra resposta: o juízo veio do próprio SENHOR, depois de séculos de avisos por meio dos seus servos, os profetas (17:13). Quem reconhece isso também vê o raio de luz do final: a linhagem de Davi continua viva, à mesa do rei da Babilônia.",
    },
    structure: [
      {
        range: "1-8",
        chapter: 1,
        title: "Eliseu",
        text: "Elias é levado num redemoinho, e Eliseu apanha o manto dele. Segue-se uma série de milagres, muitas vezes pequenos e domésticos: água que se torna sã, um jarro de azeite que continua correndo, um filho para uma mulher de Suném, um cozido venenoso que fica bom. O mais conhecido é Naamã, o general sírio que precisa mergulhar sete vezes no Jordão. Nos capítulos 6 e 7, Deus salva a Samaria sitiada de um modo que ninguém julgava possível.",
      },
      {
        range: "9-17",
        chapter: 9,
        title: "O fim de Israel",
        text: "Por ordem de Eliseu, Jeú é ungido rei. Ele extermina com sangue a casa de Acabe e o culto a Baal, mas deixa os bezerros de Jeroboão. Em Judá, Atalia toma o poder; o pequeno Joás é escondido no templo e mais tarde coroado. Depois os últimos reis do norte se sucedem depressa, até que a Assíria toma Samaria. O capítulo 17 explica em detalhes por que isso aconteceu.",
      },
      {
        range: "18-20",
        chapter: 18,
        title: "Ezequias",
        text: "Ezequias confia no SENHOR como nenhum rei de Judá antes ou depois dele (18:5). Despedaça até a serpente de bronze de Moisés, que tinha virado objeto de adoração. Quando Senaqueribe ameaça Jerusalém, Ezequias abre a carta de ameaça diante do SENHOR, e Isaías traz a resposta: o assírio não entrará na cidade. O bloco termina com a cura de Ezequias e uma visita imprudente de enviados da Babilônia.",
      },
      {
        range: "21-25",
        chapter: 21,
        title: "O fim de Judá",
        text: "Manassés reina cinquenta e cinco anos e torna Judá pior que os povos expulsos de diante de Israel. Seu neto Josias, durante a restauração do templo, faz com que o livro da lei seja reencontrado, rasga as vestes e realiza a reforma mais profunda que Judá conheceu. Mesmo assim o juízo vem. Nabucodonosor sitia Jerusalém, leva reis e povo embora e queima o templo. O final menciona a graça que Joaquim recebe na Babilônia.",
      },
    ],
    themes: [
      {
        title: "A palavra do SENHOR se cumpre",
        text: "Vez após vez o autor anota que algo aconteceu conforme a palavra do SENHOR, dita por um profeta. Os anúncios de Eliseu se cumprem, e também as palavras de juízo sobre a casa de Acabe e sobre Jerusalém (10:10; 24:2). A palavra de Deus se mostra a verdadeira força motriz por trás da história.",
      },
      {
        title: "A paciência e o juízo de Deus",
        text: "O juízo não chega de repente. Durante séculos Deus envia profetas, e reis que se humilham recebem um adiamento, como Josias (22:18-20). Mas paciência não é indiferença. A explicação de 17:7-23 mostra que o exílio foi consequência de uma escolha longa e consciente contra o SENHOR.",
      },
      {
        title: "Graça para os de fora",
        text: "É notável quantos milagres alcançam gente à margem: a viúva pobre de um profeta, uma mulher de Suném, um inimigo sírio com lepra e quatro leprosos que são os primeiros a descobrir a boa notícia (capítulo 7). A confissão de Naamã, de que não há Deus em toda a terra a não ser em Israel (5:15), é um ponto alto do livro.",
      },
    ],
    passages: [
      {
        ref: "2 Reis 2",
        chapter: 2,
        title: "Elias sobe ao céu",
        text: "Um carro de fogo, um redemoinho e Eliseu que pede uma porção dobrada do espírito do mestre.",
      },
      {
        ref: "2 Reis 5",
        chapter: 5,
        title: "Naamã, o sírio",
        text: "Um general poderoso aprende que a cura não se compra e não vem nas condições que ele impõe.",
      },
      {
        ref: "2 Reis 6",
        chapter: 6,
        title: "Cavalos de fogo ao redor de Eliseu",
        text: "Um servo com medo só vê o exército inimigo, até que seus olhos são abertos para quem está com eles.",
      },
      {
        ref: "2 Reis 17",
        chapter: 17,
        title: "A queda de Samaria",
        text: "O reino do norte é levado para a Assíria, e segue uma longa explicação do motivo.",
      },
      {
        ref: "2 Reis 19",
        chapter: 19,
        title: "A oração de Ezequias",
        text: "Uma carta de ameaça de Senaqueribe, aberta diante do SENHOR no templo, e uma noite em que o exército assírio é derrotado.",
      },
      {
        ref: "2 Reis 22-23",
        chapter: 22,
        title: "Josias e o livro da lei",
        text: "Um livro esquecido é reencontrado e põe em movimento um rei jovem e um povo inteiro.",
      },
    ],
    inScripture: [
      "2 Reis é a linha do tempo por baixo de muitos livros proféticos. Amós e Oseias pregam nos anos antes da queda de Samaria, Isaías está ao lado de Ezequias e Jeremias vive o tempo dos últimos reis de Judá. O final do livro é retomado em Crônicas, Esdras e Neemias.",
      "No Novo Testamento, Jesus aponta para Naamã como prova de que a graça de Deus alcança também os gentios (Lucas 4:27). João Batista vem no espírito e no poder de Elias (Lucas 1:17). E a linhagem fina de Davi com que o livro termina continua na genealogia de Mateus 1, onde Jeconias, isto é, Joaquim, aparece entre o exílio na Babilônia e o nascimento de Cristo.",
    ],
    readingTip:
      "Leia os capítulos 1 a 8 como uma coletânea de histórias sobre Eliseu e, a partir do capítulo 9, mantenha um esquema simples com duas colunas: reis de Israel e reis de Judá. Assim você não se perde nos nomes, ainda mais quando nos dois reinos há um Jorão e um Acazias. Nos capítulos 18 a 20, leia também Isaías 36 a 39.",
    related: [
      { slug: "1-koningen", reason: "O começo da história: Salomão, a divisão e o profeta Elias." },
      { slug: "jesaja", reason: "O profeta ao lado do rei Ezequias, com o mesmo relato do cerco de Senaqueribe." },
      { slug: "klaagliederen", reason: "O luto por Jerusalém depois da destruição com que 2 Reis termina." },
    ],
  },
  {
    slug: "1-kronieken",
    aboutAnswer:
      "1 Crônicas trata das raízes e do culto de Israel, contados para quem voltou do exílio. Depois de nove capítulos de genealogias vem o reinado de Davi, com destaque para a arca, o pacto de Deus com Davi e os preparativos do templo.",
    author: {
      answer:
        "O autor não diz o nome e costuma ser chamado de o Cronista. A tradição judaica atribui Crônicas a Esdras, sacerdote e escriba; é bem possível, mas não se pode provar.",
      detail:
        "O próprio livro revela muito sobre o autor. Ele conhece bem o serviço do templo, cita levitas, cantores e porteiros pelo nome e aproveita longos trechos de Samuel e Reis. Além disso, refere-se a fontes proféticas, como as crônicas de Samuel, o vidente, do profeta Natã e de Gade, o vidente (29:29). Por isso muitos intérpretes pensam num levita ou sacerdote do círculo do segundo templo. A sobreposição entre o fim de Crônicas e o começo de Esdras combina com a tradição que liga os dois.",
    },
    date: {
      answer:
        "Crônicas foi escrito depois da volta da Babilônia, provavelmente no século 5 ou 4 a.C. As genealogias chegam a algumas gerações depois de Zorobabel (3:19-24).",
      detail:
        "Os leitores viviam na pequena província persa de Judá. O templo estava de pé outra vez, mas não havia rei da casa de Davi, e o território era uma fração do reino de Salomão. Eles já conheciam a história por Samuel e Reis; o que precisavam era de uma nova leitura dela. O Cronista mostra que eles são os herdeiros das promessas de Deus e que um culto puro é o seu primeiro chamado.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Genealogias",
        text: "De Adão, passando por Noé e Abraão, até os doze filhos de Israel. Judá e Levi ganham mais espaço, porque a realeza e o culto vêm dessas tribos. Entre os nomes há pequenas histórias, como um pedido de bênção em 4:9-10 e uma vitória depois de um clamor a Deus em 5:20. O bloco termina com as pessoas que voltaram a morar em Jerusalém depois do exílio.",
      },
      {
        range: "10-12",
        chapter: 10,
        title: "De Saul a Davi",
        text: "Saul recebe só um capítulo: sua morte no monte Gilboa, com a explicação de que tinha transgredido contra o SENHOR (10:13-14). Depois Davi é ungido rei em Hebrom por todo o Israel e toma Jerusalém. Longas listas de valentes e de gente que passou para o seu lado mostram como era amplo o apoio a Davi, em todas as tribos.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "A arca e a promessa",
        text: "A primeira tentativa de levar a arca para Jerusalém termina com a morte de Uzá. Na segunda, os levitas carregam a arca como a lei manda, e Davi institui cantores com um salmo de louvor (16:8-36). Então Davi quer construir uma casa para Deus, mas Deus promete a Davi uma casa: um reino que durará para sempre.",
      },
      {
        range: "18-29",
        chapter: 18,
        title: "Preparativos para o templo",
        text: "As guerras de Davi são contadas em poucas palavras; ele não pode construir o templo porque derramou muito sangue (22:8). O censo traz uma praga, e a eira de Ornã se torna o lugar do altar. Depois Davi organiza tudo para Salomão: material de construção, divisões de sacerdotes, cantores, porteiros e administradores. O livro termina com as ofertas voluntárias do povo e a oração de louvor de Davi.",
      },
    ],
    themes: [
      {
        title: "Um povo com um passado",
        text: "As genealogias dizem a um povo pequeno e inseguro: vocês fazem parte. De Adão (1:1) até os que voltaram (capítulo 9) corre uma só linha. A obra de Deus com Israel não foi interrompida pelo exílio, e os nomes são a prova de que ele conhece o seu povo pessoalmente.",
      },
      {
        title: "O louvor como ofício",
        text: "Enquanto Samuel conta sobretudo a vida política de Davi, Crônicas mostra como ele organiza o culto: a arca em Jerusalém, levitas com címbalos, liras e harpas, louvor em turnos fixos (capítulos 15-16 e 23-26). Louvar aqui não é detalhe, mas uma tarefa para a qual pessoas são designadas.",
      },
      {
        title: "O reino eterno de Davi",
        text: "A promessa de 17:11-14 é a dobradiça do livro: Deus levantará um filho de Davi e confirmará o seu trono para sempre. Crônicas fala aí em minha casa e meu reino (17:14), e mais tarde Salomão se assenta no trono do SENHOR (29:23). O reinado de Davi é um reflexo do próprio reinado de Deus.",
      },
    ],
    passages: [
      {
        ref: "1 Crônicas 4",
        chapter: 4,
        title: "Um pedido de bênção",
        text: "Entre os nomes de Judá há uma oração curta por bênção, ampliação e proteção, que Deus atende (4:9-10).",
      },
      {
        ref: "1 Crônicas 13 e 15",
        chapter: 13,
        title: "A arca vai para Jerusalém",
        text: "Uma primeira tentativa fracassada com um carro novo e uma segunda viagem em que os levitas carregam a arca.",
      },
      {
        ref: "1 Crônicas 16",
        chapter: 16,
        title: "O salmo de gratidão de Davi",
        text: "Um cântico junto à arca que reúne trechos dos Salmos 105, 96 e 106.",
      },
      {
        ref: "1 Crônicas 17",
        chapter: 17,
        title: "O pacto de Deus com Davi",
        text: "Deus promete a Davi uma casa e um reino eterno, e Davi responde com uma oração cheia de espanto.",
      },
      {
        ref: "1 Crônicas 21",
        chapter: 21,
        title: "A eira de Ornã",
        text: "Depois do pecado do censo, Davi compra o lugar onde mais tarde estará o templo.",
      },
      {
        ref: "1 Crônicas 29",
        chapter: 29,
        title: "Ofertar do que vem de Deus",
        text: "A oração de Davi diante das ofertas para o templo: tudo vem de Deus, e o que o povo dá, devolve da mão dele.",
      },
    ],
    inScripture: [
      "Nas edições impressas da Bíblia Hebraica, Crônicas fica bem no final, como resumo da história de Adão até Ciro. Ele relê Samuel e Reis e supõe que o leitor conhece esses livros. Muitos salmos de Asafe, Hemã e Etã ganham aqui o seu contexto: eles são os mestres de canto que Davi institui (15:17-19).",
      "O Novo Testamento começa do mesmo modo, com uma genealogia (Mateus 1). A promessa do capítulo 17 ecoa no anúncio a Maria de que seu Filho receberá o trono de seu pai Davi e que o seu reino não terá fim (Lucas 1:32-33). Hebreus 1:5 aplica a Cristo a palavra de que Deus será um Pai para esse filho.",
    ],
    readingTip:
      "Não se assuste com os nove primeiros capítulos. Leia-os como um mapa e repare nos pontos em que o autor interrompe a lista para uma pequena história, porque ali está a sua mensagem. Depois leia os capítulos sobre Davi ao lado de 2 Samuel e anote o que Crônicas deixa de fora e o que acrescenta. É justamente nas diferenças que se ouve o que o autor quer apontar aos leitores.",
    related: [
      { slug: "2-samuel", reason: "O mesmo Davi, mas com o pecado, a família e as crises." },
      { slug: "2-kronieken", reason: "A continuação: o templo de Salomão e os reis de Judá até Ciro." },
      { slug: "psalmen", reason: "Os cânticos de Davi, Asafe e Hemã, que aqui ganham lugar no culto." },
    ],
  },
  {
    slug: "2-kronieken",
    aboutAnswer:
      "2 Crônicas trata do templo de Salomão e dos reis de Judá, da construção do templo até a destruição pela Babilônia. O livro mostra sempre como Deus reage à fidelidade, à infidelidade e ao arrependimento, e termina com o decreto para voltar.",
    author: {
      answer:
        "O autor é o mesmo Cronista anônimo de 1 Crônicas; no começo os dois formavam um só livro. A tradição judaica indica Esdras como autor, mas o próprio livro não diz isso.",
      detail:
        "A divisão em dois livros vem da tradução grega, a Septuaginta. O autor usa Reis como fonte principal, mas cita também outros escritos, como a profecia de Aías, o silonita (9:29), e o livro dos reis de Judá e de Israel. A voz dele se ouve sobretudo no que acrescenta: orações, discursos de profetas e longos relatos de reformas que em Reis são apenas mencionadas.",
    },
    date: {
      answer:
        "Como 1 Crônicas, este livro foi escrito depois do exílio, provavelmente no século 5 ou 4 a.C. Termina com o decreto de Ciro, de 538 a.C.",
      detail:
        "Os exilados que voltaram viviam em torno de um templo reconstruído, porém modesto, e se perguntavam se as promessas de Deus ainda valiam. 2 Crônicas mostra como Deus lidou com Judá ao longo dos séculos: quem o buscava o encontrava, e quem o deixava era deixado (15:2). O livro não termina nas ruínas, mas no chamado a subir para Jerusalém. Esse chamado valia também para os primeiros leitores.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Salomão",
        text: "Em Gibeom, Salomão pede sabedoria e conhecimento e recebe também riqueza e honra. A maior parte do bloco trata do templo: material e artesãos de Tiro, a construção no monte Moriá, a arca levada para dentro e fogo do céu na dedicação. À noite Deus aparece a Salomão com a promessa de 7:14. A queda de Salomão, contada em detalhes em Reis, fica aqui fora de cena.",
      },
      {
        range: "10-20",
        chapter: 10,
        title: "Os primeiros reis",
        text: "Depois da divisão, o livro acompanha somente Judá. Roboão se humilha quando o faraó Sisaque invade. Asa busca o SENHOR e tem paz, mas no fim confia num aliado e em médicos, e não em Deus. Josafá envia levitas com o livro da lei por todo o país e vence uma guerra com cantores à frente, em vez de soldados.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "Decadência",
        text: "Jorão se casa com uma mulher da casa de Acabe, e depois de sua morte Atalia extermina quase toda a família real. O sacerdote Joiada salva o pequeno Joás, mas, depois da morte de Joiada, Joás manda apedrejar Zacarias, filho dele. Uzias se torna poderoso e depois orgulhoso, e fica leproso quando tenta queimar incenso ele mesmo no templo. Por fim, Acaz fecha as portas da casa de Deus.",
      },
      {
        range: "29-36",
        chapter: 29,
        title: "De Ezequias ao exílio",
        text: "No primeiro mês do reinado, Ezequias abre as portas do templo e celebra uma grande Páscoa, convidando também o que restou das tribos do norte. Manassés se converte no cativeiro. Josias manda ler o livro da lei reencontrado e celebra uma Páscoa como não havia desde Samuel. Depois vem o fim: o templo queimado, a terra em descanso por setenta anos e o decreto de Ciro.",
      },
    ],
    themes: [
      {
        title: "Buscar e ser achado",
        text: "O verbo buscar corre como um fio pelo livro. Quem busca o SENHOR o encontra (15:2), e os olhos do SENHOR percorrem toda a terra para fortalecer os que têm o coração íntegro com ele (16:9). Os reis não são avaliados pelo poder, mas pelo rumo do coração.",
      },
      {
        title: "Arrependimento e restauração",
        text: "Onde Reis muitas vezes só registra o juízo, Crônicas conta como Deus reage à humilhação. Roboão (12:6-7), Ezequias (32:26) e até Manassés (33:12-13) experimentam que Deus atende a quem suplica. Assim a promessa de 7:14 é desenvolvida no livro inteiro, rei após rei.",
      },
      {
        title: "O templo como lugar de encontro",
        text: "Da dedicação (capítulos 5-7) à Páscoa de Ezequias (capítulo 30) e de Josias (capítulo 35): o templo é o lugar onde Deus e o seu povo se encontram. Por isso o destino de Judá está ligado à pergunta se as portas do templo estão abertas e o culto é puro.",
      },
    ],
    passages: [
      {
        ref: "2 Crônicas 6",
        chapter: 6,
        title: "A oração de dedicação de Salomão",
        text: "De joelhos sobre uma plataforma, diante de todo o Israel, Salomão ora por toda aflição em que o povo clamar a Deus.",
      },
      {
        ref: "2 Crônicas 7",
        chapter: 7,
        title: "Se o povo de Deus se humilhar",
        text: "A resposta de Deus à noite, com a conhecida promessa de que sarará a terra (7:14).",
      },
      {
        ref: "2 Crônicas 20",
        chapter: 20,
        title: "Josafá diante de um exército maior",
        text: "Um rei que confessa não saber o que fazer e um exército que vai para a batalha cantando.",
      },
      {
        ref: "2 Crônicas 30",
        chapter: 30,
        title: "A Páscoa de Ezequias",
        text: "Um convite a todo o Israel, também às tribos do norte devastado, e uma festa prolongada por sete dias.",
      },
      {
        ref: "2 Crônicas 33",
        chapter: 33,
        title: "Manassés se converte",
        text: "O pior rei de Judá é levado preso para a Babilônia, ali ora a Deus e é atendido.",
      },
      {
        ref: "2 Crônicas 36",
        chapter: 36,
        title: "O decreto de Ciro",
        text: "Um rei pagão chama o povo de Deus a voltar a Jerusalém e reconstruir a casa do SENHOR.",
      },
    ],
    inScripture: [
      "2 Crônicas corre em paralelo a 1 e 2 Reis, mas com mensagem própria. O final, o decreto de Ciro, volta quase palavra por palavra no começo de Esdras, para que a história siga dali. Profetas como Isaías e Jeremias são citados no próprio livro (26:22; 32:20; 36:12, 21).",
      "Jesus cita o sangue de Zacarias como o último na fila dos justos assassinados, a começar por Abel (Lucas 11:51). Muitos intérpretes veem aí o Zacarias apedrejado no pátio do templo (24:20-22), e um indício de que Crônicas já então fechava a Escritura. O templo em torno do qual gira o livro inteiro aponta para Cristo, em quem Deus de fato veio morar entre as pessoas (João 1:14).",
    ],
    readingTip:
      "Leia 2 Crônicas rei por rei e faça três perguntas sobre cada um: ele buscou o SENHOR, como reagiu a um profeta e como terminou? Você vai ver que muitos reis começam bem e terminam mal. Quem quiser comparar com Reis deve usar uma Bíblia com referências paralelas; os capítulos 29 a 32, sobre Ezequias, são um bom começo.",
    related: [
      { slug: "1-kronieken", reason: "A primeira parte da mesma obra: as genealogias e Davi." },
      { slug: "2-koningen", reason: "O mesmo período, contado a partir de Israel e Judá e com mais peso no juízo." },
      { slug: "ezra", reason: "A continuação: o decreto de Ciro se cumpre e os exilados voltam." },
    ],
  },
  {
    slug: "ezra",
    aboutAnswer:
      "Esdras trata da volta dos judeus do exílio na Babilônia e da reconstrução do templo em Jerusalém. Na segunda metade, o escriba Esdras volta com um novo grupo para levar o povo a viver outra vez segundo a lei de Deus.",
    author: {
      answer:
        "O livro não cita um autor, mas os capítulos 7 a 9 estão em grande parte escritos em primeira pessoa, na voz de Esdras. A tradição judaica considera Esdras o autor do livro e também de Crônicas.",
      detail:
        "Esdras era sacerdote, descendente de Arão, e um escriba hábil na lei de Moisés (7:6). O livro usa muitos documentos: listas dos que voltaram, cartas para os reis persas e deles, e uma autorização real. Parte do texto está em aramaico (4:8-6:18 e 7:12-26), a língua diplomática do império persa. Na Bíblia Hebraica, Esdras e Neemias formavam no começo um só livro.",
    },
    date: {
      answer:
        "Esdras foi provavelmente escrito no século 5 ou 4 a.C. Os acontecimentos vão do decreto de Ciro, em 538 a.C., até a chegada do próprio Esdras a Jerusalém, datada tradicionalmente em 458 a.C.",
      detail:
        "A Babilônia tinha caído diante dos persas em 539 a.C., e Ciro permitiu que os povos voltassem para sua terra e seus santuários. Um pequeno grupo de judeus fez a viagem, mas o país estava devastado e os vizinhos desconfiavam. Entre os capítulos 6 e 7 há quase sessenta anos, período em que se passa também a história de Ester. Os primeiros leitores eram descendentes dos que voltaram e precisavam saber por que o seu povo devia continuar sendo uma comunidade própria em torno da lei de Deus.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "A volta",
        text: "Ciro manda reconstruir a casa do SENHOR, e quem quiser pode voltar. Os vizinhos dão prata, ouro e gado, e Ciro devolve os utensílios do templo que Nabucodonosor tinha levado. O capítulo 2 enumera os que voltaram por família e cidade. Uma lista assim diz: essas pessoas deram o passo, e são chamadas pelo nome.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "O templo",
        text: "Primeiro o altar, depois a festa das Cabanas e então o alicerce, com gritos de alegria e choro misturados. Quando os que voltaram recusam a ajuda dos vizinhos, estes colocam os governantes persas contra a obra, e a construção fica parada por anos. Pela pregação de Ageu e Zacarias ela é retomada, e uma busca nos arquivos confirma o antigo decreto de Ciro. O templo é dedicado e o povo celebra a Páscoa.",
      },
      {
        range: "7-8",
        chapter: 7,
        title: "Esdras chega",
        text: "Esdras recebe do rei persa autorização para ensinar o povo e nomear juízes. Reúne um grupo, procura levitas para o serviço do templo e proclama um jejum junto ao rio Aava. Tem vergonha de pedir uma escolta ao rei, porque tinha dito que a mão de Deus está sobre todos os que o buscam. A viagem de quatro meses transcorre em segurança.",
      },
      {
        range: "9-10",
        chapter: 9,
        title: "A reforma",
        text: "Os líderes informam que muitos dos que voltaram, inclusive sacerdotes e levitas, se casaram com mulheres de povos que serviam às próprias abominações. Esdras fica sentado, arrasado, até a oferta da tarde e então ora, unindo-se à culpa do povo. O povo se reúne debaixo de chuva forte e confessa, e uma comissão trata os casos um por um. O livro termina com uma lista de nomes.",
      },
    ],
    themes: [
      {
        title: "A mão de Deus na história",
        text: "O livro começa dizendo que o SENHOR despertou o espírito de Ciro (1:1), e Esdras anota várias vezes que a boa mão do seu Deus estava sobre ele (7:9; 8:18). Reis pagãos, arquivos e cartas viram instrumentos na mão de Deus para restaurar o seu povo e a sua casa.",
      },
      {
        title: "A palavra no centro",
        text: "Esdras tinha decidido em seu coração buscar a lei do SENHOR, praticá-la e ensiná-la a Israel (7:10). Essa ordem é característica: primeiro ler, depois obedecer, depois ensinar outros. A restauração de Israel, no fim, não é uma obra de construção, mas uma volta à palavra de Deus.",
      },
      {
        title: "Santidade e fidelidade",
        text: "A questão dos casamentos mistos (capítulos 9-10) gira, no próprio texto, em torno da fidelidade ao SENHOR: o receio era que o povo voltasse a viver segundo as abominações dos povos ao redor (9:1, 14). Um povo pequeno precisava aprender o que significa ser separado para Deus.",
      },
    ],
    passages: [
      {
        ref: "Esdras 1",
        chapter: 1,
        title: "O decreto de Ciro",
        text: "Um rei pagão declara que o Deus dos céus o encarregou de construir uma casa em Jerusalém.",
      },
      {
        ref: "Esdras 3",
        chapter: 3,
        title: "Alegria e choro",
        text: "Quando se lança o alicerce, o louvor e o choro se misturam tanto que ninguém consegue distingui-los.",
      },
      {
        ref: "Esdras 6",
        chapter: 6,
        title: "A dedicação do segundo templo",
        text: "Depois de anos de paralisação, a casa está de pé, e o povo celebra a Páscoa com alegria.",
      },
      {
        ref: "Esdras 7",
        chapter: 7,
        title: "A decisão de Esdras",
        text: "O escriba que decidiu em seu coração buscar a lei, praticá-la e ensiná-la.",
      },
      {
        ref: "Esdras 8",
        chapter: 8,
        title: "Jejum junto ao Aava",
        text: "Antes jejuar e orar por uma viagem segura do que pedir soldados ao rei.",
      },
      {
        ref: "Esdras 9",
        chapter: 9,
        title: "A confissão de Esdras",
        text: "Uma oração em que um líder não fala de eles, mas de nós, e assume como sua a culpa do povo.",
      },
    ],
    inScripture: [
      "Esdras se liga ao final de 2 Crônicas, que termina com o mesmo decreto de Ciro. O livro mostra o cumprimento do que Jeremias tinha anunciado: depois de setenta anos, Deus traria o seu povo de volta (Jeremias 29:10; Esdras 1:1). Os profetas Ageu e Zacarias pertencem a esses mesmos anos, e Neemias continua a história.",
      "O segundo templo, diante do qual os idosos choraram por ser tão modesto, é o mesmo templo que, mais tarde embelezado por Herodes, se tornou o lugar onde o Senhor Jesus ensinou. Ageu tinha prometido que a glória desta última casa seria maior que a da primeira (Ageu 2). Desde cedo os cristãos viram nisso uma referência à vinda de Cristo a esse templo.",
    ],
    readingTip:
      "Ao ler, repare nos saltos de tempo: entre os capítulos 6 e 7 há quase uma vida inteira, e o capítulo 4 salta para uma oposição posterior antes de a história voltar. Leia Ageu ao lado dos capítulos 5 e 6 e, depois, leia logo Neemias. A oração do capítulo 9 é o coração do livro; leia devagar e em voz alta.",
    related: [
      { slug: "nehemia", reason: "A segunda parte da mesma história: o muro de Jerusalém e a leitura da lei." },
      { slug: "haggai", reason: "O profeta que, pregando, pôs a obra parada do templo em andamento de novo." },
      { slug: "esther", reason: "O que aconteceu no mesmo período com os judeus que ficaram na Pérsia." },
    ],
  },
  {
    slug: "nehemia",
    aboutAnswer:
      "Neemias trata da reconstrução do muro de Jerusalém sob a liderança de Neemias, um funcionário judeu da corte persa, e da renovação espiritual que vem depois. Mostra como oração e ação andam juntas e como um povo recai depressa.",
    author: {
      answer:
        "A maior parte do livro foi escrita pelo próprio Neemias, em primeira pessoa. Um redator final, segundo a tradição judaica Esdras, juntou suas anotações a listas e relatos.",
      detail:
        "O relato pessoal de Neemias se reconhece pelas orações curtas que anota no meio, como o pedido de que Deus se lembre dele para o bem (5:19; 13:31). A parte central, sobre a leitura da lei (capítulos 8-10), está em terceira pessoa e gira em torno de Esdras. Na Bíblia Hebraica, Esdras e Neemias formavam um só livro; a divisão surgiu depois. Intérpretes de linhas diversas aceitam que o relato do próprio Neemias é o núcleo.",
    },
    date: {
      answer:
        "Neemias chegou a Jerusalém em 445 a.C., no vigésimo ano do rei persa Artaxerxes I. O livro provavelmente foi concluído não muito depois, no fim do século 5 ou no século 4 a.C.",
      detail:
        "Quase cem anos depois da primeira volta, o templo existia, mas Jerusalém ainda era uma cidade aberta, vulnerável e com poucos moradores. Ao redor havia territórios com seus próprios poderosos, como Sambalate em Samaria, que não queriam uma Jerusalém forte. Neemias chegou como governador, com a autoridade do rei por trás. Os leitores aprendiam com ele que fé e liderança prática não se excluem e que a renovação precisa de manutenção.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "A notícia e o plano",
        text: "De Judá chega a notícia de que os judeus que ficaram estão em grande aflição e o muro está em ruínas. Neemias lamenta, jejua e ora, confessando os pecados do seu povo e da própria família. Meses depois, o rei pergunta por que ele está tão abatido. Depois de uma oração curta, Neemias apresenta o plano, e em Jerusalém examina os estragos à noite, sem avisar ninguém.",
      },
      {
        range: "3-7",
        chapter: 3,
        title: "A obra",
        text: "O capítulo 3 cita dezenas de grupos que reparam cada um um trecho do muro ou uma porta, do sumo sacerdote aos ourives. Sambalate e Tobias zombam, ameaçam e tentam atrair Neemias para uma armadilha, mas ele continua construindo, com guardas ao lado. Enquanto isso, chama a prestar contas os judeus ricos que exploram os compatriotas pobres. Terminada a obra, vem a lista das famílias que um dia voltaram.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "A lei",
        text: "O povo se reúne na praça junto à Porta das Águas e pede a Esdras que traga o livro da lei. Os levitas explicam o que é lido, para que todos entendam. O povo redescobre a festa das Cabanas e a celebra com grande alegria. No capítulo 9 há uma longa oração que percorre toda a história de Israel, e no capítulo 10 os líderes assinam um pacto.",
      },
      {
        range: "11-13",
        chapter: 11,
        title: "Povoamento e recaída",
        text: "Um de cada dez moradores de Judá é sorteado para ir morar em Jerusalém. O muro é dedicado com dois coros de gratidão que andam sobre o muro em direções opostas e se encontram no templo. Mas quando Neemias volta de uma temporada na corte, Tobias está morando num salão do templo, o sábado é ignorado e há de novo casamentos mistos. Ele intervém com firmeza.",
      },
    ],
    themes: [
      {
        title: "Orar e trabalhar",
        text: "Neemias ora longamente quando pode (1:4-11) e brevemente quando precisa (2:4). Ao mesmo tempo, coloca guardas, distribui tarefas e mantém o ritmo da obra. Para ele, a oração não substitui o empenho, nem o empenho substitui a oração: no capítulo 4 ele faz os dois ao mesmo tempo.",
      },
      {
        title: "Justiça para os pobres",
        text: "No meio da construção, Neemias para tudo para enfrentar uma injustiça social: judeus pobres tinham de entregar os filhos como escravos para pagar dívidas (capítulo 5). Ele mesmo dá o exemplo, abrindo mão do sustento que lhe cabia como governador.",
      },
      {
        title: "Renovação pela palavra",
        text: "O muro protege a cidade, mas a palavra renova o povo. No capítulo 8 a lei não é só lida, mas também explicada. Isso leva primeiro às lágrimas, depois à festa (8:9-12) e então à confissão e a um novo pacto. O final mostra com honestidade que essa renovação exige vigilância constante.",
      },
    ],
    passages: [
      {
        ref: "Neemias 1",
        chapter: 1,
        title: "A oração de Neemias",
        text: "Um funcionário em Susã lamenta a cidade dos antepassados e apresenta a Deus as promessas do próprio Deus.",
      },
      {
        ref: "Neemias 2",
        chapter: 2,
        title: "Uma oração relâmpago diante do rei",
        text: "Entre a pergunta do rei e a própria resposta, Neemias ora ao Deus dos céus.",
      },
      {
        ref: "Neemias 4",
        chapter: 4,
        title: "Construir com uma só mão",
        text: "Construtores que com uma mão fazem a obra e com a outra seguram uma arma.",
      },
      {
        ref: "Neemias 6",
        chapter: 6,
        title: "Uma grande obra",
        text: "Neemias se recusa a ir conversar: está fazendo uma grande obra e não pode descer.",
      },
      {
        ref: "Neemias 8",
        chapter: 8,
        title: "A leitura da lei junto à Porta das Águas",
        text: "Um povo inteiro ouvindo em pé desde cedo até o meio-dia, com explicação.",
      },
      {
        ref: "Neemias 9",
        chapter: 9,
        title: "A grande oração de confissão",
        text: "Uma oração que percorre a história de Israel e sempre volta à fidelidade de Deus diante da infidelidade do povo.",
      },
    ],
    inScripture: [
      "No tempo, Neemias traz o último relato da história do Antigo Testamento; depois a historiografia se cala até os evangelhos. Malaquias, que aponta os mesmos abusos de Neemias 13, provavelmente pertence ao mesmo período. Com o muro, Jerusalém volta a ser uma cidade, a cidade onde o Messias mais tarde sofreria, morreria e ressuscitaria.",
      "A oração do capítulo 9 resume a história desde Abraão, como Estêvão fará depois em Atos 7. E um povo que aprende com a palavra e torna a perder a primeira alegria mostra como é necessário um pacto melhor: não em tábuas de pedra, mas escrito no coração (Jeremias 31:33; Hebreus 8:10).",
    ],
    readingTip:
      "Leia Neemias como o diário de um líder e sublinhe cada vez que ele ora. Você vai notar quantas vezes isso acontece e como às vezes as orações são curtas. As listas dos capítulos 3, 7, 10, 11 e 12 podem ser lidas depressa, mas repare em quem é citado: sacerdotes, comerciantes, filhas, gente de fora de Jerusalém. Leia o capítulo 13 ao lado de Malaquias.",
    related: [
      { slug: "ezra", reason: "A primeira parte da mesma história: a volta e a reconstrução do templo." },
      { slug: "maleachi", reason: "O profeta que, na mesma época, aponta a mesma frieza e os mesmos abusos." },
      { slug: "esther", reason: "Outra vida judaica na mesma corte persa, uma geração antes." },
    ],
  },
  {
    slug: "esther",
    aboutAnswer:
      "Ester trata de uma mulher judia que se torna rainha da Pérsia e salva o seu povo de um plano para exterminar todos os judeus. O livro explica a origem da festa de Purim e mostra como Deus preserva o seu povo, mesmo quando o nome dele não é citado.",
    author: {
      answer:
        "O livro de Ester é anônimo. A tradição judaica indica Mardoqueu ou os homens da Grande Sinagoga como autores; certo é apenas que o autor conhecia bem a corte persa.",
      detail:
        "Segundo 9:20, Mardoqueu registrou esses acontecimentos e enviou cartas aos judeus de todas as províncias, mas isso se refere à instituição de Purim, não necessariamente ao livro inteiro. O autor conhece títulos, costumes e detalhes do palácio persa e remete ao livro das crônicas dos reis da Média e da Pérsia (10:2). Escreve com fino senso de ironia e, de modo notável, não menciona Deus.",
    },
    date: {
      answer:
        "Os acontecimentos se passam no reinado de Assuero, geralmente identificado com Xerxes I (486-465 a.C.). O livro foi escrito depois desse reinado, provavelmente no fim do século 5 ou no século 4 a.C.; outros pensam no século 3.",
      detail:
        "Nem todos os judeus voltaram depois do decreto de Ciro. Muitos viviam espalhados pelas cento e vinte e sete províncias do império persa, da Índia à Etiópia (1:1), como minoria sob um rei estrangeiro. A história se passa na capital, Susã, entre a volta com Zorobabel e a volta com Esdras. Para os judeus da dispersão, Ester era um encorajamento: mesmo longe de Jerusalém, o destino deles não está fora da mão de Deus.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Na corte",
        text: "Assuero dá uma festa de meio ano e depois um banquete de sete dias. A rainha Vasti se recusa a se mostrar aos convidados por ordem dele e é deposta. Na busca de uma nova rainha, Ester é escolhida e, a conselho de Mardoqueu, não revela sua origem. De passagem, Mardoqueu descobre um atentado contra o rei; o fato é registrado e esquecido.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "O plano de Hamã",
        text: "Hamã é elevado acima de todos os príncipes, mas Mardoqueu se recusa a se curvar diante dele. Ofendido, Hamã decide exterminar não só Mardoqueu, mas todo o seu povo, e a sorte, o pur, define a data. Mardoqueu se cobre de pano de saco e cinza e insiste que Ester vá ao rei. Depois de três dias de jejum, ela arrisca a vida e convida o rei e Hamã para um banquete.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "A reviravolta",
        text: "O rei não consegue dormir, manda ler as crônicas e ouve que Mardoqueu um dia lhe salvou a vida. Justamente então Hamã chega para pedir que Mardoqueu seja enforcado. Em vez disso, precisa prestar honras a Mardoqueu pela cidade toda. No segundo banquete, Ester aponta Hamã como o inimigo, e ele é enforcado na forca que tinha mandado fazer para Mardoqueu.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "Livramento e Purim",
        text: "Uma lei persa não pode ser revogada, por isso sai um segundo decreto: os judeus podem se defender. No dia treze do mês de adar, a sorte se volta contra os que queriam destruí-los. Mardoqueu e Ester instituem Purim como festa anual de alegria, com presentes uns aos outros e ofertas aos pobres. O final apresenta Mardoqueu como o segundo depois do rei, buscando o bem do seu povo.",
      },
    ],
    themes: [
      {
        title: "Providência escondida",
        text: "Deus não é citado em lugar nenhum, mas as coincidências se acumulam: a escolha de uma rainha, uma conspiração descoberta, uma noite sem sono (6:1), uma visita no pior momento possível. O leitor aprende a olhar como o livro olha: por trás do curso comum das coisas, age Alguém que não larga o seu povo.",
      },
      {
        title: "Inversão",
        text: "O livro é construído de reviravoltas. Hamã imagina honras para si e precisa dá-las a Mardoqueu; manda fazer uma forca e acaba pendurado nela; um dia de destruição vira um dia de alegria (9:1, 22). Assim a história mostra que os poderosos não ficam com a última palavra.",
      },
      {
        title: "Coragem e chamado",
        text: "Ester não buscou sua posição, mas precisa decidir o que fazer com ela. A pergunta de Mardoqueu, se não foi para um tempo como este que ela se tornou rainha (4:14), e a decisão de jejuar e mesmo assim ir ao rei (4:16) fazem dela um exemplo de coragem que nasce da fé.",
      },
    ],
    passages: [
      {
        ref: "Ester 3",
        chapter: 3,
        title: "O decreto de Hamã",
        text: "Um homem ofendido, uma sorte lançada e uma lei que condena um povo inteiro à morte.",
      },
      {
        ref: "Ester 4",
        chapter: 4,
        title: "Para um tempo como este",
        text: "O apelo de Mardoqueu a Ester e a decisão dela de arriscar a vida depois de três dias de jejum.",
      },
      {
        ref: "Ester 6",
        chapter: 6,
        title: "A noite sem sono",
        text: "O rei manda ler as crônicas, e a história inteira vira em uma noite sem sono.",
      },
      {
        ref: "Ester 7",
        chapter: 7,
        title: "Ester desmascara Hamã",
        text: "No segundo banquete, a rainha aponta o inimigo pelo nome, diante do rei.",
      },
      {
        ref: "Ester 9",
        chapter: 9,
        title: "A instituição de Purim",
        text: "Como um dia de ameaça se torna uma festa anual, com presentes uns aos outros e aos pobres.",
      },
    ],
    inScripture: [
      "Hamã é chamado de agagita (3:1), e Mardoqueu é um benjamita da família de Quis (2:5). Muitos intérpretes veem aí uma referência à luta entre o rei Saul, filho de Quis, e o rei amalequita Agague (1 Samuel 15), e à palavra de Deus de que Amaleque não prevaleceria (Êxodo 17:14-16).",
      "O Novo Testamento não cita Ester, mas o tema do livro ecoa nele: Deus preserva o seu povo, para que de Israel pudesse vir o Redentor. Intérpretes cristãos observam que, se o plano de Hamã tivesse dado certo, o povo do qual Cristo nasceria teria sido ameaçado. A disposição de Ester de arriscar a vida pelo povo é uma sombra pálida de Cristo, que de fato deu a vida.",
    ],
    readingTip:
      "Leia Ester de uma vez, como os judeus o leem em voz alta em Purim: é uma história cheia de suspense e muito bem construída. Numa segunda leitura, repare nos banquetes, porque eles estruturam o livro, e em cada momento em que algo parece acontecer por acaso. Pergunte-se nesses momentos: quem é que está conduzindo aqui?",
    related: [
      { slug: "ruth", reason: "Mais um livro sobre uma mulher em situação estrangeira e a condução escondida de Deus." },
      { slug: "ezra", reason: "O que aconteceu no mesmo século com os judeus que voltaram." },
      { slug: "daniel", reason: "Fidelidade a Deus como minoria judaica numa corte pagã." },
    ],
  },
];
