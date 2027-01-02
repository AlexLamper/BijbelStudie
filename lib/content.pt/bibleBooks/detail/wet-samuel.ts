import type { BookDetail } from "../../../content/bibleBooks/types";

/** Genesis t/m 2 Samuël. Page-only content, see BookDetail in ../types. */
export const DETAIL_WET_SAMUEL: BookDetail[] = [
  {
    slug: "genesis",
    aboutAnswer:
      "Gênesis trata do começo: a criação dos céus e da terra, a queda, o dilúvio e o chamado de Abraão. Mostra como Deus, depois que a humanidade se afasta dele, recomeça com uma única família para, por meio dela, abençoar todas as nações.",
    author: {
      answer:
        "Gênesis não cita o seu autor. A tradição judaica e cristã atribui o livro a Moisés, junto com os outros quatro livros de Moisés.",
      detail:
        "Essa atribuição é antiga e amplamente aceita; Jesus fala do que Moisés escreveu (João 5:46). Para histórias que se passam séculos antes do seu nascimento, Moisés pode ter usado tradições e genealogias já existentes: o próprio livro organiza o material em torno da fórmula que se repete, “estas são as gerações de...”. Desde o século 19, muitos estudiosos pensam em várias fontes e numa redação final posterior. Intérpretes protestantes ortodoxos em geral mantêm Moisés como autor, admitindo pequenos acréscimos posteriores.",
    },
    date: {
      answer:
        "Se Moisés é o autor, Gênesis surgiu em torno da saída do Egito, no século 15 ou 13 a.C. Quem supõe uma redação final posterior pensa numa forma definitiva entre os séculos 10 e 5 a.C.",
      detail:
        "Seja como for, os primeiros leitores eram israelitas que saíam do Egito ou seguiam para Canaã. Para eles, Gênesis respondia às perguntas que importavam: quem é o Deus que nos libertou, por que o mundo está tão quebrado e por que ele prometeu justamente esta terra a justamente esta família? As próprias histórias se passam no antigo Oriente Médio, de Ur e Harã, na Mesopotâmia, passando por Canaã, até o Egito.",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "As origens",
        text: "Em seis dias Deus cria um mundo bom e o ser humano como sua imagem. No capítulo 3 o ser humano rompe com Deus, e depois o pecado se espalha: fratricídio, violência, o dilúvio e o orgulho de Babel. Mesmo assim, já em 3:15 soa a promessa de que a descendência da mulher ferirá a cabeça da serpente, e depois do dilúvio Deus faz um pacto com Noé e com tudo o que vive.",
      },
      {
        range: "12-25",
        chapter: 12,
        title: "Abraão",
        text: "Deus chama Abrão para fora de sua família e lhe promete terra, descendência e bênção. O resto da vida é uma escola de confiança: ele anda como forasteiro por Canaã, espera vinte e cinco anos por um filho, tenta no meio do caminho por meio de Agar e por fim recebe Isaque. A história culmina no capítulo 22, onde Deus pede que esse filho seja oferecido e ele mesmo provê.",
      },
      {
        range: "25-36",
        chapter: 25,
        title: "Isaque e Jacó",
        text: "Isaque é o elo silencioso, Jacó o personagem principal. Ele compra o direito de primogenitura, engana o pai para ficar com a bênção, foge para Harã e lá é ele mesmo enganado por Labão. Em Betel e junto ao Jaboque, Deus o encontra, e ele recebe um novo nome: Israel. Seus doze filhos se tornam os pais das doze tribos.",
      },
      {
        range: "37-50",
        chapter: 37,
        title: "José",
        text: "O filho preferido é vendido pelos irmãos e vai parar como escravo no Egito. Passando pela casa de Potifar e pela prisão, torna-se o segundo homem do país, bem a tempo de salvar a família de uma grande fome. No reencontro com os irmãos, tudo gira em torno de culpa, arrependimento e perdão. O livro termina com um caixão no Egito, à espera da volta para a terra prometida.",
      },
    ],
    themes: [
      {
        title: "A criação e a imagem de Deus",
        text: "Gênesis não começa com Israel, mas com o mundo inteiro. Deus cria falando, chama de bom o que faz e cria o ser humano, homem e mulher, à sua imagem (1:27). Com isso, toda pessoa recebe dignidade, e o ser humano recebe uma tarefa: lavrar e guardar o jardim (2:15).",
      },
      {
        title: "Pecado e graça",
        text: "A partir do capítulo 3, duas linhas correm lado a lado. O pecado cresce, de um único fruto proibido até uma terra cheia de violência (6:5). Mas a graça de Deus acompanha cada passo: roupas para Adão e Eva, um sinal para Caim, uma arca para Noé e sua família.",
      },
      {
        title: "Promessa e pacto",
        text: "O pacto com Abraão (12:1-3; capítulos 15 e 17) é a espinha dorsal do livro e do restante da Bíblia. Deus promete terra, descendência e bênção para todas as famílias da terra, e se compromete ele mesmo, enquanto os portadores da promessa quase a põem a perder vez após vez.",
      },
    ],
    passages: [
      {
        ref: "Gênesis 1-2",
        chapter: 1,
        title: "A criação",
        text: "Seis dias de separar e encher e um sétimo dia de descanso. O capítulo 2 aproxima o foco no ser humano no jardim do Éden.",
      },
      {
        ref: "Gênesis 3",
        chapter: 3,
        title: "A queda",
        text: "A serpente, o fruto e o esconderijo entre as árvores, com a primeira promessa de redenção no versículo 15.",
      },
      {
        ref: "Gênesis 6-9",
        chapter: 6,
        title: "O dilúvio",
        text: "Juízo sobre um mundo corrompido, salvação na arca e o pacto com o arco-íris como sinal.",
      },
      {
        ref: "Gênesis 22",
        chapter: 22,
        title: "O sacrifício de Isaque",
        text: "Abraão no monte Moriá: “Deus se proverá de cordeiro para o holocausto, filho meu” (22:8, Bíblia Livre).",
      },
      {
        ref: "Gênesis 32",
        chapter: 32,
        title: "Jacó em Peniel",
        text: "Uma luta à noite junto ao Jaboque, um novo nome e um quadril que dali em diante o faz lembrar desse encontro.",
      },
      {
        ref: "Gênesis 45 e 50",
        chapter: 45,
        title: "José e seus irmãos",
        text: "A reconciliação e a frase que resume o livro: “Vós pensastes mal sobre mim, mas Deus o encaminhou para o bem” (50:20).",
      },
    ],
    inScripture: [
      "Gênesis é o chão debaixo do restante da Escritura. A saída em Êxodo cumpre o que Deus predisse a Abraão (Gênesis 15:13-14), as doze tribos são os filhos de Jacó, e salmos e profetas voltam sempre ao Deus de Abraão, Isaque e Jacó. Quem pula Gênesis perde a razão de Israel existir.",
      "O Novo Testamento também começa aqui. Paulo põe Cristo diante de Adão (Romanos 5:12-21; 1 Coríntios 15:45) e vê em Abraão, que creu em Deus e a quem isso foi creditado como justiça (Gênesis 15:6), o exemplo da justificação pela fé (Romanos 4). A promessa de 3:15 é lida desde cedo na interpretação cristã como o primeiro anúncio de Cristo. E Apocalipse fecha o círculo com a árvore da vida (Apocalipse 22:2).",
    ],
    readingTip:
      "Leia Gênesis nos quatro blocos acima e observe em cada um as promessas: quem as recebe, o que as ameaça e como Deus as mantém de pé? As histórias de família são fáceis de ler; as genealogias dos capítulos 5, 10, 11 e 36 podem ser percorridas depressa numa primeira leitura. Quem tem pouco tempo começa pelos capítulos 1 a 3 e depois o 12.",
    related: [
      { slug: "exodus", reason: "A continuação: os descendentes de Jacó se tornam um povo no Egito, e Deus os liberta." },
      { slug: "romeinen", reason: "Paulo sobre Adão, sobre Abraão e sobre a fé que é creditada como justiça." },
      { slug: "hebreeen", reason: "O capítulo 11 traça a linha de Abel a José como exemplos de fé." },
    ],
  },
  {
    slug: "exodus",
    aboutAnswer:
      "Êxodo trata da libertação de Israel da escravidão no Egito e do que vem depois: o pacto no Sinai, os Dez Mandamentos e a construção do tabernáculo, onde Deus vem morar no meio do seu povo.",
    author: {
      answer:
        "Êxodo não cita um autor para o conjunto, mas informa que Moisés registrou coisas por ordem de Deus. A tradição judaica e cristã considera Moisés o autor do livro.",
      detail:
        "Em três lugares se diz expressamente que Moisés escreveu: o relato da luta contra Amaleque (17:14), as palavras do pacto (24:4) e os mandamentos na renovação do pacto (34:27). Jesus cita palavras de Êxodo como palavras de Moisés (Marcos 7:10; 12:26). Muitos pesquisadores modernos veem o livro como uma junção de tradições diferentes que só mais tarde recebeu a forma final. Quem aceita Moisés como autor costuma admitir uma revisão editorial posterior.",
    },
    date: {
      answer:
        "Quem vê Moisés como autor situa o livro nos quarenta anos de deserto depois da saída, no século 15 ou 13 a.C. Quem supõe uma redação posterior pensa numa forma final entre os séculos 10 e 5 a.C.",
      detail:
        "Sobre a data da própria saída as opiniões divergem. 1 Reis 6:1 conta 480 anos da saída até a construção do templo, o que dá por volta de 1446 a.C.; a cidade-armazém de Ramessés, em Êxodo 1:11, leva outros a pensar no século 13. O faraó não é chamado pelo nome em lugar nenhum. Os primeiros leitores eram um povo a caminho: recém-livre, ainda sem terra e aprendendo com um Deus que só então começava a conhecer.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Escravidão e libertação",
        text: "Um faraó que não conhece José põe Israel em trabalhos forçados e manda jogar os meninos no Nilo. Moisés sobrevive num cesto, cresce na corte, foge para Midiã depois de matar um homem e é chamado junto à sarça ardente. Dez pragas quebram a resistência do faraó e mostram que os deuses do Egito são impotentes (12:12). Na noite da Páscoa, o sangue do cordeiro protege as casas de Israel.",
      },
      {
        range: "13-18",
        chapter: 13,
        title: "Do Egito ao Sinai",
        text: "O povo parte, fica encurralado entre o mar e o exército do faraó e atravessa a pé enxuto. Moisés e Miriã cantam um cântico de vitória ao SENHOR (capítulo 15). Então começa a escola do deserto: água amarga em Mara, maná e codornizes, água da rocha em Massá e Meribá e a luta contra Amaleque. Jetro ensina Moisés a dividir a liderança.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "O pacto no Sinai",
        text: "Ao pé do monte, Deus oferece ao povo um pacto: eles serão para ele um reino de sacerdotes e gente santa (19:6). Entre trovões e o som de trombetas, ele pronuncia as Dez Palavras, seguidas do livro do pacto, com regras sobre escravos, danos, justiça e festas. No capítulo 24 o pacto é confirmado com sangue, e os anciãos comem e bebem diante de Deus.",
      },
      {
        range: "25-40",
        chapter: 25,
        title: "O tabernáculo",
        text: "Durante quarenta dias Moisés recebe no monte o projeto do tabernáculo: a arca, o propiciatório, o candelabro, a mesa, os altares e as roupas dos sacerdotes. Enquanto isso, embaixo, o povo faz um bezerro de ouro. Moisés intercede pelo povo, pede para ver a glória de Deus e ouve o nome do SENHOR ser proclamado como misericordioso e piedoso (34:6). Depois tudo é construído exatamente conforme o modelo, e a nuvem enche a tenda.",
      },
    ],
    themes: [
      {
        title: "Libertação pelo SENHOR",
        text: "Israel não se liberta sozinho. Deus ouve o gemido do seu povo (2:24), desce para salvá-lo (3:8) e o tira do Egito com mão forte. O sangue do cordeiro pascal (capítulo 12) e a travessia do mar (capítulo 14) se tornam os moldes com que o restante da Bíblia fala de redenção.",
      },
      {
        title: "A lei como resposta à graça",
        text: "Os Dez Mandamentos não começam com uma exigência, mas com uma lembrança: “Eu sou o SENHOR teu Deus, que te tirei da terra do Egito, de casa de servos” (20:2). A lei é a ordem da casa de um povo libertado, e não uma condição para ser libertado. Quem foi salvo aprende a viver como propriedade do seu Salvador.",
      },
      {
        title: "Deus que quer morar com o seu povo",
        text: "O objetivo da saída está em 29:45-46: Deus quer habitar no meio de Israel. Por isso o tabernáculo ocupa quase metade do livro. Depois do bezerro de ouro, essa morada está em risco, e Moisés se recusa a seguir viagem se a presença de Deus não for junto (33:15).",
      },
    ],
    passages: [
      {
        ref: "Êxodo 3",
        chapter: 3,
        title: "A sarça ardente",
        text: "Moisés é chamado e ouve o nome de Deus: “EU SOU O QUE SOU” (3:14, Bíblia Livre).",
      },
      {
        ref: "Êxodo 12",
        chapter: 12,
        title: "A Páscoa",
        text: "O cordeiro, o sangue nos batentes e a refeição apressada que Israel passará a celebrar todos os anos.",
      },
      {
        ref: "Êxodo 14",
        chapter: 14,
        title: "A travessia do mar Vermelho",
        text: "Encurralados entre a água e os carros de guerra, os israelitas ouvem que o SENHOR lutará por eles, e o mar recua.",
      },
      {
        ref: "Êxodo 16",
        chapter: 16,
        title: "O maná no deserto",
        text: "Cada dia pão do céu, com porção dobrada para o sábado: uma lição de dependência.",
      },
      {
        ref: "Êxodo 20:1-17",
        chapter: 20,
        title: "Os Dez Mandamentos",
        text: "Dez palavras do Deus que libertou, primeiro sobre a relação com ele e depois sobre a relação com o próximo.",
      },
      {
        ref: "Êxodo 32",
        chapter: 32,
        title: "O bezerro de ouro",
        text: "Idolatria ao pé do monte, tábuas de pedra quebradas e Moisés que se põe na brecha pelo povo.",
      },
    ],
    inScripture: [
      "Êxodo é a história a que Israel sempre volta. Os salmos cantam a saída (Salmos 78, 105, 106 e 114), profetas como Isaías prometem um novo êxodo da Babilônia, e a festa da Páscoa mantinha a memória viva a cada ano.",
      "O Novo Testamento descreve a obra de Cristo com a mesma linguagem. No monte da transfiguração, Moisés e Elias falam da partida que ele iria cumprir em Jerusalém (Lucas 9:31). Paulo chama Cristo de nossa Páscoa (1 Coríntios 5:7), João escreve que a Palavra habitou entre nós, literalmente: armou sua tenda (João 1:14), e Jesus chama a si mesmo de o verdadeiro pão do céu (João 6:32-35). Hebreus explica o tabernáculo como sombra do que em Cristo se tornou realidade (Hebreus 8-10).",
    ],
    readingTip:
      "Leia os primeiros dezoito capítulos como uma história contínua, em duas ou três vezes. Nos capítulos sobre o tabernáculo (25-31 e 35-40), tenha ao lado uma planta simples e acompanhe o movimento da arca, no interior, até o pátio, do lado de fora. Depois compare o que Deus ordena em 25-31 com o que o povo constrói em 35-40: as descrições se encaixam quase palavra por palavra.",
    related: [
      { slug: "genesis", reason: "O prelúdio: como a família de Jacó foi parar no Egito." },
      { slug: "leviticus", reason: "A continuação do tabernáculo: como Israel pode se aproximar do Deus santo." },
      { slug: "hebreeen", reason: "O tabernáculo, o pacto e o sumo sacerdote explicados à luz de Cristo." },
    ],
  },
  {
    slug: "leviticus",
    aboutAnswer:
      "Levítico trata da pergunta sobre como um povo pecador pode viver com um Deus santo no meio dele. O livro descreve ofertas, sacerdotes, leis de pureza e o Dia da Expiação, e chama Israel a ser santo também na vida diária.",
    author: {
      answer:
        "Levítico não cita um autor, mas repete vez após vez que o SENHOR falou a Moisés. Por isso a tradição judaica e cristã vê Moisés como autor.",
      detail:
        "O livro se apresenta como palavras que Deus deu a Moisés junto ao tabernáculo e no Sinai (1:1; 27:34). Jesus envia um leproso curado ao sacerdote com a oferta que Moisés ordenou (Marcos 1:44), uma prescrição de Levítico 14. Muitos pesquisadores modernos atribuem o livro a uma tradição sacerdotal e veem os capítulos 17-26 como uma coletânea à parte, o Código de Santidade. Intérpretes protestantes ortodoxos o leem como legislação dada por Moisés, ainda que a forma tenha sido revisada depois.",
    },
    date: {
      answer:
        "O livro se passa em um mês ao pé do Sinai, no segundo ano depois da saída. Quem vê Moisés como autor o data no século 15 ou 13 a.C.; os críticos pensam numa forma final em torno do exílio.",
      detail:
        "Entre a montagem do tabernáculo (Êxodo 40:17) e a partida do deserto do Sinai (Números 1:1) há exatamente um mês, e nele cabe todo o Levítico. O povo acabara de construir a tenda; agora precisava aprender a se aproximar dali sem morrer. Os primeiros leitores eram sacerdotes que deviam realizar os rituais e israelitas comuns que precisavam saber o que era puro e impuro, quando celebrar as festas e como tratar a terra e o próximo.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "As ofertas",
        text: "São descritos cinco tipos de oferta, primeiro do ponto de vista de quem oferece e depois do sacerdote. O holocausto sobe inteiro em fumaça, a oferta de cereais é um presente de farinha e azeite, e a oferta pacífica é comida em comunhão. A oferta pelo pecado e a oferta pela culpa reparam o pecado, mesmo o cometido sem saber. Chama a atenção o espaço para os pobres: quem não pode pagar um cordeiro pode levar pombos ou farinha (5:7-11).",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "O sacerdócio",
        text: "Durante sete dias Moisés consagra Arão e seus filhos com sangue, óleo e ofertas. No oitavo dia começa o serviço, e fogo do SENHOR consome a oferta no altar (9:24). Mas pouco depois Nadabe e Abiú apresentam fogo estranho e morrem. A proximidade de Deus é um privilégio que ninguém pode preencher como bem entende.",
      },
      {
        range: "11-15",
        chapter: 11,
        title: "Puro e impuro",
        text: "Estes capítulos fazem das coisas comuns uma lição: o que se come, um parto, uma doença de pele, a praga em roupas e paredes, os fluxos do corpo. Estar impuro não é o mesmo que pecar, mas deixa a pessoa temporariamente sem condições de se aproximar do santuário. Há sempre um caminho de volta, por meio de espera, lavagem e oferta. Assim o povo aprende a distinguir entre santo e profano, impuro e puro (10:10).",
      },
      {
        range: "16",
        chapter: 16,
        title: "O Dia da Expiação",
        text: "Uma vez por ano o sumo sacerdote entra no Santo dos Santos, primeiro com sangue pelos próprios pecados e depois pelos do povo. O propiciatório sobre a arca é aspergido com sangue. Um segundo bode leva as iniquidades de Israel para o deserto. O povo se humilha e descansa, pois neste dia é purificado diante do SENHOR.",
      },
      {
        range: "17-27",
        chapter: 17,
        title: "O Código de Santidade",
        text: "A santidade agora abrange a vida toda. O capítulo 17 explica por que o sangue é sagrado, os capítulos 18 e 20 protegem o casamento e a família, e o capítulo 19 une o amor ao próximo a balanças honestas e ao cuidado com o estrangeiro. Depois vêm os tempos sagrados: as festas anuais, da Páscoa à festa das Cabanas (capítulo 23), o ano sabático e o jubileu (capítulo 25). O livro encerra com bênção e maldição e com regras sobre votos.",
      },
    ],
    themes: [
      {
        title: "Santidade",
        text: "A frase central do livro soa várias vezes: Israel deve ser santo porque Deus é santo (11:44-45; 19:2; 20:26). Ser santo significa ser separado para Deus. Em Levítico isso vai do altar até a beirada da lavoura, onde parte da colheita fica para o pobre e o estrangeiro (19:9-10).",
      },
      {
        title: "Expiação pelo sangue",
        text: "Em Levítico, o pecado não é algo para esquecer, mas algo que precisa ser coberto. “A vida da carne no sangue está”, e Deus deu esse sangue sobre o altar para fazer expiação (17:11). Cada oferta mostra que o perdão custa algo: uma vida no lugar de outra.",
      },
      {
        title: "Amor ao próximo",
        text: "Levítico também é o livro do segundo grande mandamento: “amarás a teu próximo como a ti mesmo” (19:18). O mesmo capítulo estende esse amor ao estrangeiro (19:33-34). O jubileu do capítulo 25 impede que a pobreza se torne hereditária: a terra volta à família e os escravos israelitas ficam livres.",
      },
    ],
    passages: [
      {
        ref: "Levítico 1",
        chapter: 1,
        title: "O holocausto",
        text: "Uma entrega completa que sobe inteira em fumaça, como aroma agradável ao SENHOR.",
      },
      {
        ref: "Levítico 10:1-3",
        chapter: 10,
        title: "Nadabe e Abiú",
        text: "Fogo estranho logo após a consagração, e a palavra de Deus de que quer ser santificado naqueles que se aproximam dele.",
      },
      {
        ref: "Levítico 16",
        chapter: 16,
        title: "O Dia da Expiação",
        text: "O sumo sacerdote atrás do véu e o bode que leva os pecados do povo para o deserto.",
      },
      {
        ref: "Levítico 19",
        chapter: 19,
        title: "Santo na vida comum",
        text: "Das bordas da colheita e do salário que não se retém até o respeito pelos idosos: santidade em mandamentos concretos.",
      },
      {
        ref: "Levítico 23",
        chapter: 23,
        title: "As festas do SENHOR",
        text: "O calendário anual de Israel: sábado, Páscoa, primícias, festa das Semanas, trombetas, Dia da Expiação e festa das Cabanas.",
      },
      {
        ref: "Levítico 25",
        chapter: 25,
        title: "O ano do jubileu",
        text: "A cada cinquenta anos, liberdade: a terra volta à família de origem e os escravos ficam livres.",
      },
    ],
    inScripture: [
      "Sem Levítico, muita coisa no resto da Bíblia fica incompreensível: por que Jesus manda os leprosos curados aos sacerdotes (Lucas 17:14), por que Maria, depois do nascimento de Jesus, leva uma oferta de pombos (Lucas 2:22-24; Levítico 12:8) e o que João Batista quer dizer com Cordeiro de Deus (João 1:29).",
      "É sobretudo a carta aos Hebreus que lê Levítico como prefiguração. Cristo é o Sumo Sacerdote que entrou no santuário de uma vez por todas, não com sangue de bodes e bezerros, mas com o próprio sangue (Hebreus 9:11-12). O que as ofertas repetiam sem parar, ele consumou. O chamado à santidade permanece: Pedro cita Levítico literalmente para os cristãos (1 Pedro 1:15-16).",
    ],
    readingTip:
      "Não comece pelo capítulo 1, mas pelos capítulos 16 e 19: o coração e a aplicação do livro. Depois leia as ofertas com três perguntas para cada uma: o que a pessoa traz, o que acontece com aquilo e o que ela recebe de volta? Tenha ao lado Hebreus 9 e 10. Então os detalhes deixam de ser regras secas e se mostram uma escola de graça.",
    related: [
      { slug: "exodus", reason: "O livro anterior: a construção do tabernáculo cujo serviço Levítico descreve." },
      { slug: "hebreeen", reason: "As ofertas e o Dia da Expiação explicados a partir da obra de Cristo." },
      { slug: "numeri", reason: "A continuação: o povo entra no deserto com o tabernáculo no meio dele." },
    ],
  },
  {
    slug: "numeri",
    aboutAnswer:
      "Números trata dos quase quarenta anos que Israel passou no deserto, entre o Sinai e a fronteira de Canaã. Conta como uma geração incrédula perde a terra prometida e como Deus, mesmo assim, cumpre sua promessa com uma nova geração.",
    author: {
      answer:
        "O livro informa que Moisés registrou o roteiro da viagem de Israel por ordem do SENHOR (33:2). Tradicionalmente, Números inteiro é atribuído a Moisés.",
      detail:
        "Números contém materiais de vários tipos: censos e listas, leis, relatos de viagem e até uma citação de um antigo livro de cânticos, o livro das batalhas do SENHOR (21:14). Isso combina com um autor que trabalhava com fontes. Muitos pesquisadores modernos veem o livro como uma reunião posterior de tradições sacerdotais e mais antigas. Quem mantém Moisés como autor costuma explicar uma observação como a sobre a sua grande mansidão (12:3) como acréscimo posterior ou como descrição honesta de si mesmo.",
    },
    date: {
      answer:
        "Números cobre um período de quase quarenta anos, do segundo ao quadragésimo ano depois da saída. Pela tradição, foi escrito no fim desse tempo; quem supõe uma redação posterior pensa nos séculos 7 a 5 a.C.",
      detail:
        "O livro começa no primeiro dia do segundo mês do segundo ano (1:1) e termina nas planícies de Moabe, junto ao Jordão, em frente a Jericó (36:13). Entre um ponto e outro, uma geração inteira morre no deserto, inclusive Miriã e Arão (capítulo 20). Os primeiros leitores eram os filhos deles: a geração que de fato entraria na terra e precisava aprender com o que tinha acontecido aos pais.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Junto ao Sinai",
        text: "O povo é contado e acampa em volta do tabernáculo, três tribos de cada lado, com os levitas mais perto. Deus está literalmente no centro. Seguem regras para o nazireu e a bênção sacerdotal (6:24-26). Os líderes trazem suas ofertas, a Páscoa é celebrada no deserto, e então a nuvem se levanta do tabernáculo: a partida (10:11).",
      },
      {
        range: "11-19",
        chapter: 11,
        title: "Rebelião no deserto",
        text: "Mal se põem a caminho, começam as queixas: sobre o maná, sobre a liderança de Moisés, sobre os gigantes de Canaã. Depois do relatório dos espias, o povo quer nomear um novo chefe e voltar para o Egito, e Deus decide que essa geração morrerá no deserto. Corá e seu grupo reivindicam o sacerdócio; a vara de Arão que floresce mostra quem Deus escolheu.",
      },
      {
        range: "20-25",
        chapter: 20,
        title: "Rumo às planícies de Moabe",
        text: "Depois de quase quarenta anos o povo está outra vez em Cades. Miriã e Arão morrem, e Moisés perde a entrada na terra ao bater na rocha com ira. Uma praga de serpentes venenosas termina numa serpente de bronze sobre uma haste. O rei Balaque contrata Balaão para amaldiçoar Israel, mas o que o vidente pronuncia vira bênção. Mesmo assim, o povo cai depois na idolatria e na imoralidade em Baal-Peor.",
      },
      {
        range: "26-36",
        chapter: 26,
        title: "A nova geração",
        text: "Um segundo censo mostra que da geração antiga só restam Calebe e Josué (26:64-65). As filhas de Zelofeade têm razão em seu pedido de uma herança. Josué é designado sucessor de Moisés. Vêm ainda as ofertas das festas, a luta contra Midiã, as tribos do leste que já recebem herança, o roteiro da viagem, as fronteiras da terra e as cidades de refúgio.",
      },
    ],
    themes: [
      {
        title: "A incredulidade e suas consequências",
        text: "O ponto de virada está nos capítulos 13 e 14. Todos os espias veem que a terra é boa, mas dez dos doze veem principalmente os gigantes. A incredulidade do povo custa a uma geração inteira o acesso à terra. Autores posteriores usam essa história como alerta (Salmo 95:8-11; Hebreus 3:7-19).",
      },
      {
        title: "A fidelidade de Deus apesar do povo",
        text: "Justamente neste livro escuro Deus continua abençoando. Ele dá maná e água, protege o povo de uma maldição que o próprio povo nem percebe e repete a promessa pela boca de um vidente pagão: “Deus não é homem, para que minta” (23:19).",
      },
      {
        title: "Liderança sob pressão",
        text: "Números é também um livro sobre autoridade. Moisés se queixa de que não consegue carregar o povo sozinho (11:14), o irmão e a irmã se voltam contra ele, e Corá desafia o sacerdócio. Em cada caso Deus confirma os líderes escolhidos, mas o próprio Moisés é medido pela régua da obediência.",
      },
    ],
    passages: [
      {
        ref: "Números 6:22-27",
        chapter: 6,
        title: "A bênção sacerdotal",
        text: "“O SENHOR te abençoe, e te guarde”: a bênção que Arão devia pôr sobre o povo e que até hoje se ouve nas igrejas.",
      },
      {
        ref: "Números 13-14",
        chapter: 13,
        title: "Os doze espias",
        text: "Uma terra que mana leite e mel, dez relatórios amedrontados e uma geração que perde a terra.",
      },
      {
        ref: "Números 20:1-13",
        chapter: 20,
        title: "Água da rocha em Meribá",
        text: "Moisés bate na rocha em vez de falar com ela e por isso não pode entrar na terra.",
      },
      {
        ref: "Números 21:4-9",
        chapter: 21,
        title: "A serpente de bronze",
        text: "Quem era mordido e olhava para a serpente na haste continuava vivo.",
      },
      {
        ref: "Números 22-24",
        chapter: 22,
        title: "Balaão e sua jumenta",
        text: "Uma jumenta que fala, um anjo de espada desembainhada e um vidente que só consegue abençoar o que Deus abençoou.",
      },
      {
        ref: "Números 27:1-11",
        chapter: 27,
        title: "As filhas de Zelofeade",
        text: "Cinco irmãs pedem uma herança para a família, e Deus lhes dá razão.",
      },
    ],
    inScripture: [
      "No restante da Escritura, Números é muitas vezes usado como espelho. Os Salmos 78 e 106 recontam os anos no deserto como alerta, e Paulo escreve que essas coisas aconteceram como exemplos para nós (1 Coríntios 10:1-11). Judas cita Balaão e Corá juntos como exemplos de sedução e rebeldia (Judas 11).",
      "O próprio Jesus usa a serpente de bronze para explicar a crucificação: assim como Moisés levantou a serpente no deserto, o Filho do homem precisa ser levantado, para que quem crê nele não se perca (João 3:14-15). E a estrela de Jacó de que Balaão fala (24:17) é lida na interpretação judaica e cristã como anúncio do Messias.",
    ],
    readingTip:
      "Leia Números com um mapa: do Sinai a Cades e dali às planícies de Moabe. Não é preciso estudar as listas dos capítulos 1-4 e 26, mas compare os totais dos dois censos. As histórias dos capítulos 11-25 são fáceis de ler e cabem em uma ou duas vezes. Repare sempre em quem reclama e em como Deus responde.",
    related: [
      { slug: "exodus", reason: "A primeira etapa da viagem: do Egito ao Sinai." },
      { slug: "deuteronomium", reason: "Os discursos de despedida de Moisés à nova geração nas planícies de Moabe." },
      { slug: "hebreeen", reason: "Os capítulos 3 e 4 usam a caminhada no deserto como alerta para os cristãos." },
    ],
  },
  {
    slug: "deuteronomium",
    aboutAnswer:
      "Deuteronômio traz os discursos de despedida de Moisés a Israel, pouco antes de o povo atravessar o Jordão. Moisés repete e explica a lei para uma nova geração e chama todos a amar o SENHOR e permanecer fiéis a ele na terra prometida.",
    author: {
      answer:
        "O próprio livro diz que Moisés escreveu esta lei e a entregou aos sacerdotes (31:9, 24). O último capítulo, sobre a sua morte, foi acrescentado por outra pessoa; a tradição judaica indica Josué.",
      detail:
        "A maior parte está formulada como discursos de Moisés em primeira pessoa, introduzidos por um narrador (1:1-5). Jesus e os apóstolos o citam como palavra de Deus por meio de Moisés (Mateus 19:7-8; Atos 3:22). Muitos críticos ligam o livro ao livro da lei encontrado no templo no tempo do rei Josias (2 Reis 22) e o veem como desenvolvimento posterior de tradições mais antigas. Intérpretes conservadores lembram que a estrutura se parece com tratados entre reis e súditos do segundo milênio a.C.",
    },
    date: {
      answer:
        "Segundo o próprio livro, Moisés pronunciou estas palavras no quadragésimo ano depois da saída, nas planícies de Moabe. Quem supõe origem posterior data o núcleo no século 7 a.C., com tradições mais antigas incorporadas.",
      detail:
        "O livro dá uma data exata: o primeiro dia do décimo primeiro mês do quadragésimo ano (1:3). Seom e Ogue tinham sido derrotados, a geração antiga tinha morrido, e Moisés sabia que ele mesmo não entraria. Os primeiros ouvintes estavam numa soleira. Conheciam o milagre da saída sobretudo pelas histórias dos pais, e em Canaã teriam de lidar com a prosperidade, os deuses da fertilidade e a tentação de esquecer Deus.",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Retrospectiva",
        text: "Moisés não começa por regras, mas pela história. Conta como o povo, em Cades, se recusou a entrar na terra, como Deus mesmo assim o carregou pelo deserto como um pai carrega o filho (1:31) e como Seom e Ogue foram vencidos. O capítulo 4 tira a conclusão: em Horebe, Israel não viu figura nenhuma, só ouviu uma voz. Por isso não pode fazer imagem de Deus.",
      },
      {
        range: "5-11",
        chapter: 5,
        title: "O grande mandamento",
        text: "Os Dez Mandamentos soam outra vez, agora para quem era criança no Sinai. Depois vem o Shemá: o SENHOR é um só; ame-o com todo o coração, alma e força (6:4-5). Moisés avisa que a prosperidade na terra pode ser mais perigosa que a fome no deserto e lembra ao povo que Deus não o escolheu por ser grande ou justo (7:7-8; 9:4-6).",
      },
      {
        range: "12-26",
        chapter: 12,
        title: "As leis",
        text: "A parte central, de leis, organiza a vida na terra. Haverá um único lugar, que Deus escolherá, para ofertas e festas. Há leis sobre juízes, reis, sacerdotes e profetas (capítulos 16-18), sobre guerra, herança e casamento, e vez após vez sobre os vulneráveis: o órfão, a viúva, o estrangeiro e o levita. No capítulo 26, o lavrador, ao apresentar as primícias, confessa a história inteira do seu povo.",
      },
      {
        range: "27-34",
        chapter: 27,
        title: "Bênção, maldição e despedida",
        text: "Nos montes Ebal e Gerizim, o povo deverá depois proclamar bênção e maldição. O capítulo 28 pinta os dois desfechos em detalhes, e no capítulo 30 Moisés põe diante do povo a vida e a morte. Josué é empossado, Moisés canta o seu cântico e abençoa as tribos. Então sobe ao Nebo, vê a terra e morre. Ninguém sabe onde foi sepultado (34:6).",
      },
    ],
    themes: [
      {
        title: "O amor como coração da lei",
        text: "Deuteronômio fala de amor com frequência notável. O SENHOR amou Israel (7:8), e Israel deve amá-lo de todo o coração (6:5; 10:12). A obediência aqui não é um dever frio, mas a resposta de um povo que sabe que é amado. Até esse amor é, no fim, um presente de Deus: ele circuncidará o coração (30:6).",
      },
      {
        title: "Lembrar e não esquecer",
        text: "O verbo lembrar atravessa o livro como um fio vermelho. Israel precisa lembrar que foi escravo no Egito (5:15; 15:15) e que Deus o conduziu por quarenta anos (8:2). Essa história deve ser passada aos filhos, em casa e pelo caminho (6:6-9, 20-25). Esquecer é o começo do afastamento.",
      },
      {
        title: "Escolher a vida",
        text: "O livro termina com um apelo urgente. Bênção e maldição, vida e morte são postas diante do povo, com o chamado a escolher a vida (30:19). Ao mesmo tempo, Moisés olha com honestidade para a frente: espera infidelidade e exílio, mas também que Deus trará o povo de volta e o renovará (30:1-6).",
      },
    ],
    passages: [
      {
        ref: "Deuteronômio 5",
        chapter: 5,
        title: "Os Dez Mandamentos outra vez",
        text: "As mesmas dez palavras de Êxodo 20, mas agora com o sábado ligado à libertação do Egito.",
      },
      {
        ref: "Deuteronômio 6:4-9",
        chapter: 6,
        title: "O Shemá",
        text: "Ouve, Israel: a confissão do único Deus e o mandamento de amá-lo com tudo, em casa e pelo caminho.",
      },
      {
        ref: "Deuteronômio 8",
        chapter: 8,
        title: "Não só de pão",
        text: "O maná ensinou a Israel que o ser humano vive de tudo o que sai da boca do SENHOR (8:3).",
      },
      {
        ref: "Deuteronômio 18:15-22",
        chapter: 18,
        title: "Um profeta como Moisés",
        text: "Deus promete um profeta do meio do povo, a quem Israel deve ouvir.",
      },
      {
        ref: "Deuteronômio 30:11-20",
        chapter: 30,
        title: "Vida ou morte",
        text: "O mandamento não está longe, mas perto, na boca e no coração. Por isso: escolha a vida.",
      },
      {
        ref: "Deuteronômio 34",
        chapter: 34,
        title: "A morte de Moisés",
        text: "Moisés vê a terra do alto do Nebo e morre; nunca mais se levantou em Israel um profeta como ele.",
      },
    ],
    inScripture: [
      "Deuteronômio está entre os livros mais citados no Novo Testamento. Quando Jesus é tentado pelo diabo no deserto, responde três vezes com uma palavra deste livro (Mateus 4:1-11). O maior mandamento que ele cita é o Shemá (Mateus 22:37). E o profeta como Moisés (18:15) é identificado com Jesus por Pedro e Estêvão (Atos 3:22; 7:37).",
      "Também dentro do Antigo Testamento o livro continua agindo. De Josué a Reis, povo e reis são sempre avaliados pela medida de Deuteronômio, e os profetas chamam de volta ao pacto renovado nas planícies de Moabe. Paulo usa 30:12-14 para mostrar que a palavra da fé está perto, em Cristo (Romanos 10:6-8).",
    ],
    readingTip:
      "Leia Deuteronômio como um sermão, e não como um código de leis: de preferência em voz alta, no tom de um líder idoso que se despede. Leia primeiro os capítulos 1-11 e 27-34 para acompanhar a linha e depois as leis dos capítulos 12-26, perguntando o que elas mostram do coração de Deus pelos vulneráveis. Tenha ao lado Mateus 4 para ver como Jesus usou este livro.",
    related: [
      { slug: "numeri", reason: "Os anos no deserto que Moisés revê no primeiro discurso." },
      { slug: "jozua", reason: "A continuação: Josué leva o povo para a terra que Moisés só pôde ver." },
      { slug: "mattheus", reason: "Jesus resiste à tentação no deserto com três palavras de Deuteronômio." },
    ],
  },
  {
    slug: "jozua",
    aboutAnswer:
      "Josué trata da entrada de Israel em Canaã sob a liderança de Josué, sucessor de Moisés. O livro conta a conquista da terra, sua divisão entre as doze tribos e o chamado ao povo para servir somente ao SENHOR.",
    author: {
      answer:
        "O livro não cita um autor para o conjunto. A tradição judaica atribui a maior parte ao próprio Josué, que, segundo 24:26, escreveu palavras no livro da lei de Deus.",
      detail:
        "O relato da morte e do sepultamento de Josué (24:29-33) deve ter sido acrescentado por outra pessoa. Expressões como “até hoje” indicam certa distância dos acontecimentos, embora o livro também diga que Raabe ainda morava em Israel (6:25). Muitos pesquisadores modernos veem Josué como parte de uma obra histórica maior, de Josué a Reis, que tomou forma em torno do exílio.",
    },
    date: {
      answer:
        "Os acontecimentos vêm logo depois da morte de Moisés: pela datação tradicional, por volta de 1400 a.C.; segundo outros, no século 13 a.C. A tradição situa a escrita pouco depois; os críticos pensam nos séculos 7 ou 6 a.C.",
      detail:
        "Naquele tempo Canaã era uma colcha de retalhos de cidades-estado, cada uma com seu rei, como mostra a lista dos trinta e um reis derrotados (capítulo 12). Como a conquista se deu exatamente, e o que a arqueologia diz sobre isso, é discutido entre os pesquisadores. O próprio livro reconhece que ainda restava muita terra por ocupar (13:1). Os primeiros leitores precisavam saber o que haviam recebido de Deus e o que ele pedia deles.",
    },
    structure: [
      {
        range: "1-5",
        chapter: 1,
        title: "A entrada",
        text: "Deus anima Josué: assim como esteve com Moisés, estará com ele (1:5). Dois espias são escondidos em Jericó por Raabe, que confessa que o SENHOR é Deus em cima nos céus e embaixo na terra (2:11). O Jordão se abre assim que os sacerdotes entram nele com a arca, e doze pedras ficam como memorial. Em Gilgal os homens são circuncidados, a Páscoa é celebrada e o maná cessa.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "As conquistas",
        text: "Jericó cai depois de sete dias de voltas em silêncio e do toque das trombetas de chifre de carneiro. Em Ai as coisas dão errado porque Acã escondeu despojos, e a vitória só vem depois que ele é descoberto. Os gibeonitas, com roupas velhas e pão mofado, conseguem arrancar um pacto. Num longo dia de batalha, o sol e a lua param, e depois vêm campanhas para o sul e para o norte.",
      },
      {
        range: "13-21",
        chapter: 13,
        title: "A divisão",
        text: "A terra é dividida por sorteio entre as tribos, com fronteiras e cidades em detalhes. Calebe, já com oitenta e cinco anos, pede a região montanhosa de Hebrom e a recebe. Seis cidades de refúgio protegem quem matou alguém sem intenção, e os levitas recebem cidades espalhadas por toda a terra. A parte encerra constatando que nenhuma boa palavra de Deus ficou sem cumprimento (21:45).",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Despedida e escolha",
        text: "As tribos a leste do Jordão constroem um altar que quase leva a uma guerra civil, até ficar claro que ele é um testemunho, e não um concorrente. Josué faz dois discursos de despedida. Em Siquém põe diante do povo a escolha de a quem servir e faz um pacto. O livro termina com três sepulturas: a de Josué, a de José e a do sacerdote Eleazar.",
      },
    ],
    themes: [
      {
        title: "Deus dá a terra",
        text: "Em Josué, a terra não é um despojo que Israel conquista por si, mas um presente: Deus diz que a deu a eles (1:3; 6:2). As vitórias vêm do SENHOR, que luta por Israel (10:14; 23:3). O final confirma que Deus cumpriu todas as suas promessas (21:43-45; 23:14).",
      },
      {
        title: "Obediência e fidelidade",
        text: "Neste livro o sucesso não depende da força do exército, mas da fidelidade à palavra de Deus. Josué deve meditar no livro da lei de dia e de noite (1:8). Em Ai se vê como a desobediência de um só homem atinge o povo inteiro (capítulo 7), e em Siquém o povo precisa escolher a quem vai servir (24:15).",
      },
      {
        title: "Gente de fora que passa a fazer parte",
        text: "Raabe, de Jericó, e os gibeonitas pertencem aos povos que seriam expulsos, mas são poupados e acolhidos. Ao mesmo tempo, Acã, um israelita da tribo de Judá, é ele mesmo atingido pelo juízo. O livro mostra que pertencer ao povo de Deus, no fim, não depende da origem, mas da atitude para com o SENHOR.",
      },
    ],
    passages: [
      {
        ref: "Josué 1:1-9",
        chapter: 1,
        title: "Esforça-te e sê valente",
        text: "A missão de Deus a Josué depois da morte de Moisés, com a promessa de que não o deixará nem o desamparará.",
      },
      {
        ref: "Josué 2",
        chapter: 2,
        title: "Raabe e os espias",
        text: "Uma mulher de Jericó escolhe o Deus de Israel e pendura na janela um cordão escarlate.",
      },
      {
        ref: "Josué 3-4",
        chapter: 3,
        title: "Através do Jordão",
        text: "O rio se abre diante da arca, e doze pedras viram memorial para os filhos que depois perguntarão o que significam.",
      },
      {
        ref: "Josué 6",
        chapter: 6,
        title: "A queda de Jericó",
        text: "Sete dias de voltas, trombetas de chifre de carneiro e um muro que desaba no sétimo dia.",
      },
      {
        ref: "Josué 10:1-15",
        chapter: 10,
        title: "O sol e a lua param",
        text: "Durante a batalha de Gibeom, Josué ora, e o dia se prolonga até a vitória estar decidida.",
      },
      {
        ref: "Josué 24",
        chapter: 24,
        title: "A escolha em Siquém",
        text: "“Escolhei hoje a quem sirvais”: Josué escolhe, para si e para sua casa, o SENHOR (24:15).",
      },
    ],
    inScripture: [
      "Josué é a ponte entre os livros de Moisés e a história de Israel na terra. Mostra como a promessa a Abraão (Gênesis 15:18-21) se torna realidade e, ao mesmo tempo, que a obra não terminou: Juízes começa com o que ainda não tinha sido conquistado.",
      "Josué tem o mesmo nome de Jesus. Em grego é um só nome, que significa que o SENHOR salva; por isso, em Hebreus 4:8, o texto grego traz o nome Jesus onde se trata de Josué. Essa passagem observa que Josué não pôde dar ao povo o descanso definitivo: esse descanso ainda está aberto para quem crê. Raabe está na genealogia de Jesus (Mateus 1:5) e é elogiada pela fé (Hebreus 11:31) e pelas obras (Tiago 2:25).",
    ],
    readingTip:
      "Leia primeiro os capítulos 1-11 e 22-24 de uma vez; é ali que está a história. Depois folheie os capítulos 13-21 com um mapa bíblico e procure lugares que voltam mais tarde, como Hebrom, Siló e Siquém. Se a violência do livro o incomoda, leia também Gênesis 15:16 e Deuteronômio 9:4-5, onde o juízo sobre os cananeus é ligado à maldade deles mesmos.",
    related: [
      { slug: "deuteronomium", reason: "O livro anterior: Moisés prepara o povo para a terra em que Josué entra." },
      { slug: "richteren", reason: "A continuação: o que acontece quando a geração de Josué morre." },
      { slug: "hebreeen", reason: "Os capítulos 4 e 11, sobre o descanso que Josué não pôde dar e sobre Raabe." },
    ],
  },
  {
    slug: "richteren",
    aboutAnswer:
      "Juízes trata do tempo entre a morte de Josué e a chegada dos reis, quando Israel se afastava de Deus repetidas vezes. A cada vez Deus envia um juiz que salva o povo, mas depois de cada livramento ele afunda ainda mais.",
    author: {
      answer:
        "Juízes é anônimo. A tradição judaica indica Samuel como autor, mas o próprio livro não diz nada sobre isso.",
      detail:
        "A observação repetida de que naqueles dias não havia rei em Israel (17:6; 18:1; 19:1; 21:25) aponta para um autor que já conhecia a monarquia e olhava para o tempo anterior. Isso combina com o começo da monarquia e, portanto, com a tradição em torno de Samuel. Muitos pesquisadores modernos veem o livro como parte da grande obra histórica de Josué a Reis, composto de histórias e cânticos mais antigos, como o cântico de Débora no capítulo 5.",
    },
    date: {
      answer:
        "As histórias cobrem os séculos entre a entrada em Canaã e o começo da monarquia com Saul, por volta de 1050 a.C. A tradição situa a escrita no início da monarquia; os críticos pensam numa forma final nos séculos 7 ou 6 a.C.",
      detail:
        "Nesse período Israel não tinha uma autoridade central. As tribos viviam espalhadas entre cananeus que não tinham sido expulsos e eram ameaçadas por vizinhos como Moabe, Midiã, Amom e os filisteus em ascensão. Os juízes, em geral, não eram juízes no sentido atual, mas libertadores chamados por Deus para uma ou algumas tribos. Alguns podem ter atuado ao mesmo tempo em regiões diferentes, de modo que não se podem simplesmente somar os anos do livro.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Conquista incompleta",
        text: "Depois da morte de Josué as tribos seguem adiante, mas se repete cada vez mais que não expulsaram os moradores. Em Boquim, o Anjo do SENHOR repreende o povo por não ter obedecido ao seu pacto, e o povo chora. O capítulo 2 dá então o roteiro do resto do livro: idolatria, opressão, livramento por um juiz e, depois da morte dele, nova queda.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Os primeiros juízes",
        text: "Otniel livra o povo de um rei da Mesopotâmia. Eúde, o canhoto, mata o rei Eglom, de Moabe, com uma espada escondida, e Sangar derrota filisteus com uma aguilhada de bois. Depois a profetisa Débora convoca Baraque para lutar contra Sísera, mas a honra fica com outra mulher: Jael. O cântico de Débora celebra a vitória em poesia antiga e poderosa.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "Gideão, Abimeleque, Jefté",
        text: "Gideão é chamado enquanto malha trigo num lagar, com medo de Midiã. Com trezentos homens, trombetas e jarros, vence uma força muito maior. Recusa a realeza, mas seu filho Abimeleque a toma à força e morre por causa de uma pedra de moinho. Jefté, um filho rejeitado, derrota Amom, mas o voto impensado atinge sua filha; se ela foi sacrificada ou consagrada a Deus por toda a vida, é discutido entre os intérpretes.",
      },
      {
        range: "13-16",
        chapter: 13,
        title: "Sansão",
        text: "Um anjo anuncia a uma mulher estéril que ela terá um filho que desde o ventre será nazireu, consagrado a Deus. Sansão recebe uma força enorme quando o Espírito do SENHOR vem sobre ele, mas segue sobretudo os próprios olhos: uma noiva filisteia, um enigma, raposas com tochas, uma queixada de jumento. Dalila lhe arranca o segredo. Cego e acorrentado, ele ora pedindo força uma última vez e morre com os filisteus no templo de Dagom.",
      },
      {
        range: "17-21",
        chapter: 17,
        title: "Duas histórias de horror",
        text: "Um homem de Efraim faz o seu próprio ídolo e contrata um levita como sacerdote da casa; a tribo de Dã rouba os dois e ataca uma cidade que vivia tranquila e despreocupada. Depois a concubina de um levita é violentada e morta em Gibeá, o que resulta numa guerra em que a tribo de Benjamim é quase exterminada. Esses capítulos mostram quão longe Israel se afastou de Deus.",
      },
    ],
    themes: [
      {
        title: "Uma espiral para baixo",
        text: "O padrão de 2:11-19 se repete, mas cada volta vai mais fundo. Otniel ainda é um juiz exemplar; o livro termina com Sansão e com histórias em que nenhum juiz atua. Em Juízes, o pecado não é uma parada, mas um caminho ladeira abaixo que arrasta o povo inteiro.",
      },
      {
        title: "A paciência e a compaixão de Deus",
        text: "Chama a atenção quantas vezes Deus salva de novo. Ele se compadece por causa do gemido do seu povo (2:18) e já não suporta a aflição de Israel (10:16). Os juízes não são heróis por si mesmos, mas pessoas sobre quem vem o Espírito do SENHOR (3:10; 6:34; 14:6).",
      },
      {
        title: "O anseio por um bom rei",
        text: "A frase final, de que cada um fazia o que era correto diante dos próprios olhos (21:25), é ao mesmo tempo um diagnóstico e uma pergunta. Gideão recusa a realeza porque o SENHOR é rei (8:23), mas o povo precisa de uma liderança que tema a Deus. Assim o livro prepara o caminho para Davi.",
      },
    ],
    passages: [
      {
        ref: "Juízes 2:11-23",
        chapter: 2,
        title: "O padrão",
        text: "O roteiro do livro inteiro em poucos versículos: afastamento, opressão, livramento e nova queda.",
      },
      {
        ref: "Juízes 4-5",
        chapter: 4,
        title: "Débora e Jael",
        text: "Uma profetisa que lidera, um comandante hesitante e um cântico que celebra a vitória.",
      },
      {
        ref: "Juízes 6-7",
        chapter: 6,
        title: "Gideão e os trezentos",
        text: "Um velo de lã, um exército reduzido e uma vitória que ninguém pode dizer que Israel conquistou sozinho.",
      },
      {
        ref: "Juízes 11",
        chapter: 11,
        title: "Jefté e seu voto",
        text: "Um filho rejeitado se torna comandante, mas um voto precipitado termina em tristeza.",
      },
      {
        ref: "Juízes 16",
        chapter: 16,
        title: "Sansão e Dalila",
        text: "O homem mais forte de Israel perde a força, os olhos e a liberdade, e na morte reencontra uma última vez o seu chamado.",
      },
    ],
    inScripture: [
      "Juízes fica entre o descanso de Josué e o surgimento da monarquia em Samuel. Mostra o que acontece quando surge uma geração que não conhece o SENHOR (2:10). Rute se passa no mesmo período e mostra o outro lado: a fidelidade nas coisas pequenas, em Belém.",
      "Hebreus 11:32-34 cita Gideão, Baraque, Sansão e Jefté entre as testemunhas da fé, não porque viveram de modo exemplar, mas porque confiaram em Deus. A fragilidade deles deixa claro que Israel precisava de um Redentor melhor. Por isso a interpretação cristã vê nos juízes uma sombra de Cristo: um Salvador ungido pelo Espírito, mas que, diferente deles, permanece inteiramente fiel.",
    ],
    readingTip:
      "Leia Juízes com papel e caneta. Em cada juiz, anote o pecado, o inimigo, a duração da opressão, o modo do livramento e os anos de paz. Assim você mesmo vê onde o padrão começa a falhar. Os últimos cinco capítulos são crus; não os leia para se assustar, mas para ver aonde chega uma sociedade que larga Deus.",
    related: [
      { slug: "jozua", reason: "A história anterior: como a terra foi tomada e dividida." },
      { slug: "ruth", reason: "Uma história do mesmo tempo, sobre fidelidade em vez de afastamento." },
      { slug: "1-samuel", reason: "A continuação: Samuel, o último juiz, e o começo da monarquia." },
    ],
  },
  {
    slug: "ruth",
    aboutAnswer:
      "Rute trata de uma viúva moabita que permanece fiel à sogra, Noemi, e vai com ela para Belém. Lá ela se casa com Boaz, que cuida das duas como resgatador, e se torna bisavó do rei Davi.",
    author: {
      answer:
        "O livro de Rute é anônimo. A tradição judaica (o Talmude) indica Samuel como autor, mas isso não pode ser provado.",
      detail:
        "A genealogia do final vai até Davi (4:17-22), portanto o autor já conhecia Davi como figura importante. Como Samuel morreu antes de Davi se tornar rei, muitos duvidam da atribuição tradicional. O narrador também explica um costume antigo, o de tirar a sandália numa transferência de direito (4:7), o que indica certa distância dos acontecimentos. Quem quer que tenha escrito o livro, fez isso com grande arte narrativa: cada capítulo é uma cena cuidadosamente construída.",
    },
    date: {
      answer:
        "A história se passa no tempo dos juízes, por volta do século 12 ou 11 a.C. Não sabemos ao certo quando o livro foi escrito; as estimativas vão do reinado de Davi até depois do exílio.",
      detail:
        "A primeira frase situa Rute nos dias em que os juízes governavam, um tempo de afastamento e violência. Contra esse pano de fundo, o livro é um alívio. A história se passa no tempo da colheita, do começo da colheita da cevada até o fim da do trigo (1:22; 2:23), e por isso é lida na tradição judaica na festa das Semanas. Alguns críticos a leem como um protesto contra a proibição de casamentos mistos no tempo de Esdras, mas o próprio texto não diz nada sobre isso.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Perda",
        text: "Uma fome leva Elimeleque, com Noemi e os dois filhos, para Moabe. Lá morrem o pai e os dois filhos, que tinham se casado com mulheres moabitas. Noemi decide voltar para Belém. Orfa se despede, mas Rute se apega a ela e jura fidelidade até a morte. Em Belém, Noemi já não quer ser chamada por esse nome: partiu cheia, e o SENHOR a fez voltar vazia (1:21).",
      },
      {
        range: "2",
        chapter: 2,
        title: "O campo de Boaz",
        text: "Rute vai recolher espigas atrás dos ceifeiros, como a lei permitia a pobres e estrangeiros. Por acaso, diz o narrador com uma piscadela, ela chega ao campo de Boaz, parente de Elimeleque. Boaz soube o que ela fez por Noemi, protege-a e manda os ceifeiros deixarem cair espigas extras para ela. Noemi reconhece a mão de Deus: esse homem é um dos seus resgatadores.",
      },
      {
        range: "3",
        chapter: 3,
        title: "A eira",
        text: "Noemi bola um plano ousado. Rute vai à noite à eira, deita-se aos pés de Boaz e pede que ele estenda a borda da capa sobre ela, porque é parente próximo. Boaz elogia sua fidelidade e a chama de mulher virtuosa, mas há um parente mais próximo que tem o direito primeiro. Ele promete resolver logo o assunto.",
      },
      {
        range: "4",
        chapter: 4,
        title: "O resgatador",
        text: "Na porta de Belém, Boaz expõe o caso ao resgatador mais próximo, na presença de dez anciãos. Este quer a terra, mas não o dever de se casar com Rute e manter vivo o nome do falecido. Boaz assume os dois. Rute tem um filho, Obede, e as mulheres de Belém dizem que nasceu um filho para Noemi.",
      },
    ],
    themes: [
      {
        title: "Amor fiel",
        text: "A palavra hebraica chesed, que a Bíblia Livre traduz por misericórdia ou bondade, é a chave do livro. Noemi pede que Deus use de misericórdia com as noras (1:8), e Boaz elogia Rute porque sua última bondade é ainda maior que a primeira (3:10). A fidelidade de Deus age na fidelidade de gente comum.",
      },
      {
        title: "O resgatador",
        text: "O resgatador era um parente que socorria um familiar empobrecido, comprando de volta a terra ou preservando o nome da família (Levítico 25:25; compare Deuteronômio 25:5-10). Boaz faz de livre vontade mais do que é obrigado. Ele paga o preço, para que duas viúvas voltem a ter futuro.",
      },
      {
        title: "A condução escondida de Deus",
        text: "Em Rute, Deus não intervém de modo espetacular em momento algum. Não há milagres nem visões, só uma colheita, um campo e uma conversa na porta da cidade. Mesmo assim o livro diz que o SENHOR visitou o seu povo (1:6) e deu a Rute um filho (4:13). Por trás do comum aparece um plano que desemboca em Davi.",
      },
    ],
    passages: [
      {
        ref: "Rute 1:16-17",
        chapter: 1,
        title: "Teu povo será meu povo",
        text: "A promessa de Rute a Noemi, uma das mais conhecidas juras de fidelidade da Bíblia.",
      },
      {
        ref: "Rute 2",
        chapter: 2,
        title: "Recolhendo espigas no campo",
        text: "Rute conhece Boaz, que lhe oferece proteção e deixa grão extra para ela.",
      },
      {
        ref: "Rute 3:9",
        chapter: 3,
        title: "Estende a borda de tua capa",
        text: "O pedido de Rute a Boaz na eira, com uma imagem que lembra as asas da bênção de Boaz em 2:12.",
      },
      {
        ref: "Rute 4:1-12",
        chapter: 4,
        title: "O caso na porta da cidade",
        text: "Boaz acerta o resgate diante de testemunhas, e os anciãos abençoam o casamento.",
      },
      {
        ref: "Rute 4:17-22",
        chapter: 4,
        title: "A linhagem de Davi",
        text: "O livro termina com uma genealogia de Perez até Davi.",
      },
    ],
    inScripture: [
      "Na nossa Bíblia, Rute fica entre Juízes e Samuel, e é ali também que pertence pelo conteúdo: liga o tempo sombrio dos juízes à chegada do rei Davi. Em muitas edições da Bíblia Hebraica, está entre os Escritos, logo depois de Provérbios, que termina com um poema em louvor da mulher virtuosa. Boaz chama Rute justamente de mulher virtuosa (3:11).",
      "Mateus cita Rute pelo nome na genealogia de Jesus (Mateus 1:5), ao lado de outras mulheres de fora de Israel. Assim fica visível desde cedo que o Messias vem também para as nações. Boaz, que paga o preço para resgatar o que estava perdido, é uma das mais belas prefigurações do Redentor que aparece plenamente em Cristo.",
    ],
    readingTip:
      "Leia Rute de uma vez; leva quinze minutos. Depois leia de novo, capítulo por capítulo, reparando nos lugares onde tudo acontece: Moabe, o caminho, o campo, a eira, a porta da cidade. Observe também os votos de bênção, que voltam em quase todo encontro. Por fim, leia Juízes 19, que também começa em Belém: então se percebe como as coisas aqui são diferentes.",
    related: [
      { slug: "richteren", reason: "O mesmo tempo, visto pelo lado sombrio." },
      { slug: "1-samuel", reason: "A linha que começa em Obede segue até Davi, ungido em Belém." },
      { slug: "mattheus", reason: "A genealogia de Jesus, em que aparecem Boaz e Rute." },
    ],
  },
  {
    slug: "1-samuel",
    aboutAnswer:
      "1 Samuel trata da passagem do tempo dos juízes para a monarquia em Israel. Fala do profeta Samuel, de Saul, o primeiro rei, rejeitado por desobediência, e do jovem Davi, que é ungido e precisa fugir.",
    author: {
      answer:
        "1 Samuel é anônimo. A tradição judaica diz que Samuel escreveu o começo e que os profetas Natã e Gade completaram a obra, apoiando-se em 1 Crônicas 29:29.",
      detail:
        "Samuel não pode ter escrito o livro inteiro: sua morte já é mencionada em 25:1. A observação de que Ziclague pertence aos reis de Judá até hoje (27:6) supõe que Judá já tinha reis próprios, portanto depois da divisão do reino. Na Bíblia Hebraica, 1 e 2 Samuel formam um só livro; a divisão vem da tradução grega. Pesquisadores modernos veem nele uma composição de relatos mais antigos, como um sobre a arca e outro sobre a ascensão de Davi.",
    },
    date: {
      answer:
        "Os acontecimentos se passam aproximadamente entre 1100 e 1010 a.C. Intérpretes conservadores pensam que o livro tomou forma pouco depois da divisão do reino (por volta de 930 a.C.); muitos críticos pensam numa redação final nos séculos 7 ou 6 a.C.",
      detail:
        "Naquele tempo Israel era ameaçado pelos filisteus, que dominavam a planície costeira e controlavam o trabalho com o ferro (13:19-22). O santuário ficava em Siló, junto à arca, até ela ser perdida na batalha. O clamor por um rei, portanto, não surgiu do nada: o povo queria um líder que saísse à frente na guerra (8:20). A pergunta do livro é se esse rei reconheceria o reinado de Deus ou o substituiria.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Samuel",
        text: "Ana, estéril e humilhada, ora em Siló por um filho e promete entregá-lo ao SENHOR. Seu cântico louva o Deus que exalta os humildes. O jovem Samuel ouve a voz de Deus à noite, enquanto a casa de Eli desmorona por causa dos pecados dos filhos. A arca é capturada pelos filisteus, mas só lhes traz desgraças. Em Ebenézer, Samuel confessa: “Até aqui nos ajudou o SENHOR” (7:12).",
      },
      {
        range: "8-15",
        chapter: 8,
        title: "Saul",
        text: "Os anciãos pedem um rei, e Deus diz a Samuel que o povo não o rejeitou, mas rejeitou a Deus como Rei (8:7). Mesmo assim lhes dá um rei. Saul, alto e bonito, é ungido em segredo e liberta Jabes-Gileade. Mas em Gilgal ele mesmo oferece o sacrifício, porque Samuel demora, e depois da luta contra Amaleque poupa o que devia ser destruído. Deus o rejeita como rei.",
      },
      {
        range: "16-20",
        chapter: 16,
        title: "Davi ungido",
        text: "Em Belém, Samuel unge o filho mais novo de Jessé, o pastor que ninguém tinha contado. Davi chega à corte como harpista para o atormentado Saul e vence Golias em nome do SENHOR dos exércitos. O povo o aclama, Saul fica com inveja e tenta matá-lo. Jônatas, o príncipe herdeiro, faz um pacto de amizade com Davi e, com flechas no campo, avisa que ele precisa fugir.",
      },
      {
        range: "21-31",
        chapter: 21,
        title: "Davi em fuga",
        text: "Por anos Davi vive como fugitivo, primeiro na caverna de Adulão com um grupo de marginalizados, depois até entre os filisteus. Duas vezes tem Saul nas mãos e o poupa, porque não quer tocar no ungido do SENHOR. Abigail o impede de derramar sangue. Saul, no desespero, consulta uma médium em En-Dor e morre com os filhos no monte Gilboa.",
      },
    ],
    themes: [
      {
        title: "Deus vê o coração",
        text: "Neste livro, a realeza não gira em torno de aparência ou força. Saul é dos ombros para cima mais alto que todos (9:2), mas na unção de Davi Deus diz que o homem olha o que está diante dos olhos, mas o SENHOR olha o coração (16:7). Por isso pessoas pequenas e inesperadas viram os protagonistas: Ana, Samuel, Davi.",
      },
      {
        title: "Obedecer é melhor que sacrificar",
        text: "Saul não perde o reino por falta de religião, mas por obediência seletiva. Ele oferece sacrifícios, mas não faz o que Deus disse. A resposta de Samuel é cortante: “o obedecer é melhor que os sacrifícios” (15:22). A piedade externa não substitui um coração que ouve.",
      },
      {
        title: "O Rei de Deus e o rei de Israel",
        text: "Pedir um rei é rejeitar Deus como Rei (8:7), e mesmo assim Deus usa a monarquia em seu plano. Ana já profetiza sobre o Ungido de Deus (2:10), antes de Israel ter um rei. Neste livro, um rei só governa bem quando ele mesmo se curva diante de Deus.",
      },
    ],
    passages: [
      {
        ref: "1 Samuel 1-2",
        chapter: 1,
        title: "A oração e o cântico de Ana",
        text: "Uma mulher sem filhos derrama o coração diante de Deus e depois canta ao Deus que levanta o pobre do pó.",
      },
      {
        ref: "1 Samuel 3",
        chapter: 3,
        title: "O chamado de Samuel",
        text: "“Fala, SENHOR, que teu servo ouve”: um menino aprende, de noite, a reconhecer a voz de Deus.",
      },
      {
        ref: "1 Samuel 8",
        chapter: 8,
        title: "O povo quer um rei",
        text: "O pedido de um rei como o de todas as nações e o aviso de Samuel sobre quanto isso vai custar.",
      },
      {
        ref: "1 Samuel 16",
        chapter: 16,
        title: "A unção de Davi",
        text: "O filho mais novo é chamado do meio das ovelhas, e Deus escolhe justamente ele.",
      },
      {
        ref: "1 Samuel 17",
        chapter: 17,
        title: "Davi e Golias",
        text: "Um jovem pastor com uma funda diante de um gigante de armadura, em nome do Deus que Golias tinha afrontado.",
      },
      {
        ref: "1 Samuel 24",
        chapter: 24,
        title: "Davi poupa Saul",
        text: "Numa caverna em En-Gedi, Davi corta apenas a ponta do manto de Saul, e até isso pesa em sua consciência.",
      },
    ],
    inScripture: [
      "1 Samuel liga o tempo dos juízes ao dos reis. Samuel é o último juiz e o primeiro de uma longa fila de profetas que confrontam reis. Vários salmos, segundo seus títulos, pertencem a esse período, como os Salmos 34, 52, 54, 56, 57 e 59, do tempo em que Davi fugia.",
      "No Novo Testamento, o cântico de Ana ecoa no de Maria (Lucas 1:46-55): as duas louvam o Deus que derruba os poderosos e exalta os humildes. Jesus se refere a Davi, que na necessidade comeu os pães da proposição (Marcos 2:25-26). Paulo resume a história com a palavra de Deus de que achou em Davi um homem segundo o seu coração (Atos 13:22). Davi, o ungido de Belém, aponta para o grande Filho de Davi.",
    ],
    readingTip:
      "Leia 1 Samuel como três biografias que se entrelaçam: Samuel, Saul e Davi. Em cada personagem, acompanhe como ele lida com a palavra de Deus. O livro se lê como um romance, então leia trechos maiores de uma vez, por exemplo os capítulos 16 a 20. Leia os salmos do tempo da fuga de Davi junto com os capítulos a que pertencem.",
    related: [
      { slug: "richteren", reason: "O caos sem rei do qual o povo quer sair em 1 Samuel." },
      { slug: "2-samuel", reason: "A continuação: Davi se torna rei sobre Judá e depois sobre todo o Israel." },
      { slug: "psalmen", reason: "Cânticos que, segundo os títulos, Davi escreveu enquanto fugia." },
    ],
  },
  {
    slug: "2-samuel",
    aboutAnswer:
      "2 Samuel trata do reinado de Davi: como ele se torna rei sobre todo o Israel, como Deus promete que a sua casa durará para sempre e como o pecado com Bate-Seba traz desgraça sobre a família e o reino.",
    author: {
      answer:
        "2 Samuel é anônimo e, na Bíblia Hebraica, forma um só livro com 1 Samuel. A tradição judaica indica os profetas Natã e Gade como autores desta parte, porque Samuel já tinha morrido.",
      detail:
        "Segundo 1 Crônicas 29:29, a história de Davi foi registrada nas palavras de Samuel, Natã e Gade. Natã também tem papel central nos capítulos 7 e 12. O relato sobre a família de Davi e a sucessão ao trono (capítulos 9-20, continuando em 1 Reis 1-2) se destaca pela honestidade e pelos detalhes; muitos pesquisadores o consideram muito antigo, talvez do tempo de Salomão. A forma final do livro muitas vezes é datada mais tarde pelos críticos.",
    },
    date: {
      answer:
        "O livro descreve o reinado de Davi, aproximadamente de 1010 a 970 a.C. Segundo muitos, foi composto pouco depois a partir de fontes do próprio tempo de Davi; os críticos pensam numa forma final nos séculos 7 ou 6 a.C.",
      detail:
        "Davi reinou quarenta anos: sete anos e seis meses em Hebrom, sobre Judá, e trinta e três em Jerusalém, sobre todo o Israel (5:4-5). Nesse tempo, Israel passou de uma ligação frouxa de tribos a um reino com capital, exército permanente e corte. Os grandes impérios do Egito e da Mesopotâmia estavam então fracos, o que abria espaço para Estados menores. Os primeiros leitores aprendiam neste livro quem foi Davi e por que a promessa de Deus à sua casa pesava tanto.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Ascensão",
        text: "Davi lamenta Saul e Jônatas num comovente cântico de luto. Primeiro se torna rei de Judá em Hebrom, enquanto a casa de Saul ainda luta por anos. Depois da morte de Abner e Isbosete, todas as tribos o ungem rei. Ele toma Jerusalém dos jebuseus e leva a arca para lá, dançando com todas as forças. Quando quer construir uma casa para Deus, Deus promete a Davi uma casa: um reino sem fim.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Bate-Seba",
        text: "No auge do poder, Davi fica em Jerusalém enquanto o exército vai para a guerra. Toma Bate-Seba, mulher de Urias, e, quando ela aparece grávida, faz com que Urias morra na batalha. Natã conta a parábola de um homem rico que toma a única cordeirinha de um pobre. Davi se enfurece e então ouve que esse homem é ele. Confessa e recebe perdão, mas a criança morre.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "Consequências",
        text: "A espada não se afastará da casa de Davi (12:10). Amnom violenta a meia-irmã Tamar, e Absalão se vinga dois anos depois. Após um exílio e uma meia reconciliação, Absalão conquista o coração do povo e se faz proclamar rei. Davi foge descalço pelo monte das Oliveiras. Na batalha, Absalão fica preso pela cabeça num carvalho e é morto. Davi volta, mas estoura outra revolta.",
      },
      {
        range: "21-24",
        chapter: 21,
        title: "Apêndice",
        text: "Os últimos capítulos não são uma continuação, mas uma coletânea: uma fome por causa da dívida de sangue de Saul com os gibeonitas, guerras com os filisteus, um cântico de Davi quase igual ao Salmo 18, suas últimas palavras e uma lista dos seus valentes. O livro termina com um censo, uma praga e um altar na eira de Araúna, o lugar onde depois se ergueria o templo.",
      },
    ],
    themes: [
      {
        title: "O pacto de Deus com Davi",
        text: "O capítulo 7 é o coração teológico dos livros de Samuel. Deus promete a Davi um descendente para quem será Pai e um trono firme para sempre (7:12-16). A promessa permanece mesmo quando Davi e seus filhos falham, e se torna a âncora da esperança no Messias.",
      },
      {
        title: "Pecado, confissão e consequências",
        text: "Davi peca gravemente, mas também confessa a fundo: “Pequei contra o SENHOR” (12:13). Deus perdoa, mas não retira as consequências. O livro mostra com dolorosa honestidade como o pecado se propaga numa família, de pai para filhos. Segundo o título, o Salmo 51 é a oração de Davi nesse episódio.",
      },
      {
        title: "Graça na corte",
        text: "Entre as guerras há cenas de bondade inesperada. Davi procura alguém da casa de Saul para usar de bondade por amor a Jônatas e faz Mefibosete, que é aleijado, comer sempre à sua mesa (capítulo 9). Poupa Simei, que o amaldiçoou. Assim o rei mostra algo da própria graça de Deus.",
      },
    ],
    passages: [
      {
        ref: "2 Samuel 1:17-27",
        chapter: 1,
        title: "Como caíram os valentes",
        text: "O lamento de Davi por Saul e Jônatas, um dos poemas mais antigos e comoventes da Bíblia.",
      },
      {
        ref: "2 Samuel 6",
        chapter: 6,
        title: "A arca vai para Jerusalém",
        text: "Uzá morre ao tocar na arca, e depois Davi dança com todas as forças diante do SENHOR.",
      },
      {
        ref: "2 Samuel 7",
        chapter: 7,
        title: "O pacto com Davi",
        text: "Deus promete a Davi uma casa e um reino sem fim; Davi responde com uma oração cheia de espanto.",
      },
      {
        ref: "2 Samuel 11-12",
        chapter: 11,
        title: "Davi, Bate-Seba e Natã",
        text: "Adultério, um assassinato encoberto e o profeta que olha o rei nos olhos: “Tu és aquele homem” (12:7).",
      },
      {
        ref: "2 Samuel 18",
        chapter: 18,
        title: "A morte de Absalão",
        text: "Uma vitória com gosto de derrota: Davi chora pelo filho rebelde.",
      },
      {
        ref: "2 Samuel 24",
        chapter: 24,
        title: "A eira de Araúna",
        text: "Depois da praga, Davi compra o terreno para um altar, porque não quer oferecer ao SENHOR um sacrifício que não lhe custe nada.",
      },
    ],
    inScripture: [
      "A promessa do capítulo 7 corre como uma linha pelo resto da Bíblia. Os livros de Reis e Crônicas medem cada rei de Judá por seu pai Davi. Os Salmos 89 e 132 cantam o pacto, e profetas como Isaías e Jeremias prometem um novo ramo da casa de Davi (Isaías 11:1; Jeremias 23:5).",
      "O Novo Testamento começa com Jesus como Filho de Davi (Mateus 1:1), e o anjo promete a Maria que o filho dela receberá o trono de seu pai Davi (Lucas 1:32-33). Hebreus 1:5 aplica a Cristo as palavras de 7:14. Assim a igreja vê em Davi tanto um exemplo quanto um alerta: um rei segundo o coração de Deus, que precisava ele mesmo de um Rei melhor.",
    ],
    readingTip:
      "Leia 2 Samuel em duas partes: os capítulos 1-10, sobre a ascensão de Davi, e os capítulos 11-20, sobre as consequências do pecado. Repare como a desgraça na família espelha o que ele mesmo fez. Junto com o capítulo 12, leia o Salmo 51, e com o capítulo 15, o Salmo 3, que segundo o título trata da fuga de Davi de Absalão. Não pule os capítulos 21-24: ali está a grande oração de gratidão do capítulo 22.",
    related: [
      { slug: "1-samuel", reason: "O começo da história de Davi: a unção, Golias e os anos em fuga." },
      { slug: "1-kronieken", reason: "O mesmo reinado de Davi, contado com os olhos no templo e no culto." },
      { slug: "psalmen", reason: "Os Salmos 51 e 3, segundo seus títulos, pertencem a estes capítulos." },
    ],
  },
];
