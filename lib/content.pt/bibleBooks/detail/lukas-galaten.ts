import type { BookDetail } from "../../../content/bibleBooks/types";

/** Lukas t/m Galaten. Page-only content, see BookDetail in ../types. */
export const DETAIL_LUKAS_GALATEN: BookDetail[] = [
  {
    slug: "lukas",
    aboutAnswer:
      "Lucas trata da vida, morte e ressurreição de Jesus, descritas como um relato cuidadosamente investigado para Teófilo. Mostra como Jesus veio para buscar e salvar o que estava perdido (19:10) e como a sua salvação chega justamente aos que estão de fora.",
    author: {
      answer:
        "O evangelho não cita o nome do autor. A igreja primitiva o atribui de forma unânime a Lucas, o médico e companheiro de viagem de Paulo, que escreveu também Atos.",
      detail:
        "Paulo chama Lucas de médico amado (Colossenses 4:14) e companheiro fiel durante a sua prisão (2 Timóteo 4:11). Os dois livros são dedicados ao mesmo Teófilo (Lucas 1:3; Atos 1:1). O próprio Lucas não foi testemunha ocular da vida de Jesus: no prefácio diz que investigou tudo com cuidado desde o começo, junto a quem tinha visto desde o princípio. Costuma-se deduzir de Colossenses 4:10-14 que ele não era judeu, mas a Bíblia não diz isso com todas as letras.",
    },
    date: {
      answer:
        "Provavelmente entre 60 e 90 d.C. Quem data Atos cedo, por volta de 62 d.C., coloca Lucas pouco antes; muitos outros pensam nos anos depois da destruição de Jerusalém em 70 d.C.",
      detail:
        "Lucas escreveu para Teófilo, que, pelo tratamento, era um homem de posição, e com isso para um público mais amplo de cristãos não judeus no mundo greco-romano. Ele explica costumes judaicos, liga os acontecimentos a imperadores e governadores (2:1-2; 3:1) e mostra que a fé cristã não é uma seita obscura, mas está enraizada numa história que se pode verificar. Para pessoas de fé sob pressão, isso dava chão firme ao que tinham aprendido (1:4).",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Anúncio e nascimento",
        text: "Lucas começa no templo, com o sacerdote Zacarias, e faz dois nascimentos andarem lado a lado: o de João Batista e o de Jesus. Maria e Zacarias cantam seus louvores, anjos aparecem a pastores no campo, e o velho Simeão toma o menino nos braços como luz para os gentios. O bloco termina com Jesus aos doze anos, que precisa estar nas coisas do seu Pai.",
      },
      {
        range: "3-9",
        chapter: 3,
        title: "Ministério na Galileia",
        text: "Depois do batismo no Jordão e da tentação no deserto, Jesus começa a sua obra na sinagoga de Nazaré com uma palavra de Isaías 61. Seguem curas, o chamado de Pedro numa pesca milagrosa, o sermão na planície com bem-aventuranças e ais, e a ressurreição do jovem de Naim. O bloco termina com a confissão de Pedro e a transfiguração no monte.",
      },
      {
        range: "9-19",
        chapter: 9,
        title: "A viagem a Jerusalém",
        text: "A partir de 9:51, Jesus se dirige decidido a Jerusalém, e durante quase dez capítulos está a caminho. Na viagem conta as parábolas que só Lucas preservou, ensina os discípulos a orar e adverte contra a ganância. Cobradores de impostos e pecadores procuram estar perto dele, e em Jericó ele se hospeda com Zaqueu, que tinha subido numa árvore para conseguir vê-lo.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "Jerusalém",
        text: "Jesus entra em Jerusalém, chora sobre a cidade e purifica o templo. Na Páscoa institui a ceia, ora no monte das Oliveiras e é traído, interrogado e crucificado. Na cruz ora por quem o crucifica e promete o paraíso a um criminoso. Depois da ressurreição, abre as Escrituras para dois discípulos e, perto de Betânia, sobe ao céu.",
      },
    ],
    themes: [
      {
        title: "Salvação para os perdidos",
        text: "A frase-chave está em 19:10: “o Filho do homem veio para buscar, e para salvar o que tinha se perdido”. O capítulo 15 desenvolve isso em três parábolas sobre algo que se perdeu e é encontrado de novo, e cada história termina em alegria, no céu e em quem encontrou.",
      },
      {
        title: "Oração e o Espírito Santo",
        text: "Lucas mostra Jesus orando mais vezes que os outros evangelistas: no batismo (3:21), antes de escolher os doze (6:12), no monte da transfiguração (9:29) e no monte das Oliveiras (22:41-44). Ele promete que o Pai dará o Espírito Santo aos que pedirem (11:13), uma linha que continua em Atos.",
      },
      {
        title: "Dinheiro, bens e generosidade",
        text: "Nenhum evangelista fala tanto de dinheiro quanto Lucas. O rico insensato constrói celeiros maiores (12:13-21), o rico ignora Lázaro à sua porta (16:19-31) e o homem de posição vai embora triste (18:18-25). Em contraste estão Zaqueu, que dá metade dos seus bens (19:8), e a viúva pobre com as suas duas moedinhas (21:1-4).",
      },
    ],
    passages: [
      {
        ref: "Lucas 1-2",
        chapter: 1,
        title: "O evangelho do Natal",
        text: "O anúncio a Maria, o seu cântico, o nascimento em Belém e os anjos com os pastores: a história de Natal mais conhecida vem de Lucas.",
      },
      {
        ref: "Lucas 10",
        chapter: 10,
        title: "O bom samaritano",
        text: "Um especialista na lei pergunta quem é o seu próximo e recebe uma história em que justamente um samaritano mostra misericórdia.",
      },
      {
        ref: "Lucas 15",
        chapter: 15,
        title: "O filho perdido",
        text: "A ovelha perdida, a moeda perdida e o filho perdido, com um pai que corre ao encontro do filho e um irmão mais velho que fica do lado de fora.",
      },
      {
        ref: "Lucas 18",
        chapter: 18,
        title: "O fariseu e o cobrador de impostos",
        text: "Dois homens oram no templo. Um enumera as próprias virtudes, o outro bate no peito e só pede misericórdia.",
      },
      {
        ref: "Lucas 19",
        chapter: 19,
        title: "Zaqueu",
        text: "O chefe dos cobradores de impostos de Jericó sobe numa figueira brava, recebe Jesus em casa, e naquele dia a salvação chega à sua casa.",
      },
      {
        ref: "Lucas 24",
        chapter: 24,
        title: "O caminho de Emaús",
        text: "Dois discípulos decepcionados, um Desconhecido que lhes explica as Escrituras e uma refeição em que os seus olhos se abrem.",
      },
    ],
    inScripture: [
      "Lucas une o Antigo e o Novo Testamento com muito cuidado. O livro começa no templo, com pessoas como Zacarias, Simeão e Ana, que esperavam a consolação de Israel, e Jesus inicia o seu ministério com as palavras de Isaías 61. No final, o Senhor ressuscitado explica que precisava se cumprir tudo o que está escrito sobre ele na lei de Moisés, nos profetas e nos salmos (24:44).",
      "O evangelho é a primeira parte de uma obra em dois volumes: Atos continua contando o que Jesus começou a fazer e a ensinar (Atos 1:1). Em Lucas, a genealogia volta até Adão (3:38), um sinal de que este Salvador é para toda a humanidade.",
    ],
    readingTip:
      "Leia Lucas tendo em mente o prefácio (1:1-4): este é um relato que quer dar certeza. Trate a parte central, a viagem a Jerusalém a partir de 9:51, como um bloco à parte e anote quais parábolas só aparecem ali. Quem terminar Lucas faz bem em seguir logo com Atos, porque os dois livros foram pensados como uma só obra.",
    related: [
      { slug: "handelingen", reason: "A segunda parte da mesma obra, dedicada ao mesmo Teófilo." },
      { slug: "mattheus", reason: "Muito material em comum, mas escrito pensando em leitores judeus e no cumprimento dos profetas." },
      { slug: "jesaja", reason: "Jesus começa a sua obra em Nazaré com uma palavra de Isaías 61." },
    ],
  },
  {
    slug: "johannes",
    aboutAnswer:
      "João trata de Jesus como a Palavra eterna que se fez carne, o Filho de Deus que dá a vida. O evangelho conta sinais, conversas e o caminho até a cruz e a ressurreição, para que o leitor creia e tenha vida em seu nome (20:31).",
    author: {
      answer:
        "O evangelho não cita o nome do autor, mas diz que o testemunho vem do discípulo a quem Jesus amava (21:20-24). A tradição da igreja vê nele o apóstolo João, filho de Zebedeu.",
      detail:
        "Ireneu, que quando menino ainda tinha ouvido o idoso Policarpo, escreve no fim do século 2 que João, o discípulo do Senhor, publicou o evangelho em Éfeso. No livro, o discípulo amado está sempre por perto: na última ceia, junto à cruz e no túmulo vazio. Muitos intérpretes modernos pensam num círculo de discípulos em torno de João que registrou o seu testemunho, ou em outro João. O próprio final diz que outros confirmam a verdade das palavras dele (21:24).",
    },
    date: {
      answer:
        "Provavelmente no fim do século 1, por volta de 90-100 d.C., como o último dos quatro evangelhos. Uma minoria de intérpretes o data antes da destruição de Jerusalém em 70 d.C.",
      detail:
        "Segundo a antiga tradição, João escreveu em Éfeso, para igrejas que provavelmente já conheciam os outros evangelhos. Isso pode explicar por que ele deixa de lado muitas histórias conhecidas e traz material que falta em outros, como o casamento em Caná e a ressurreição de Lázaro. Seus leitores viviam num tempo em que a ruptura com a sinagoga era dolorosa (9:22) e em que a pergunta sobre quem Jesus é de fato se colocava com força também dentro da igreja.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Prólogo",
        text: "O evangelho começa antes da criação: a Palavra estava junto de Deus e era Deus, e todas as coisas foram feitas por ela. Essa Palavra vem como luz na escuridão, não é recebida pelos seus, mas dá aos que a recebem o direito de se tornarem filhos de Deus. Depois João Batista aponta para o Cordeiro de Deus, e vêm os primeiros discípulos: André, Pedro, Filipe e Natanael.",
      },
      {
        range: "2-12",
        chapter: 2,
        title: "O livro dos sinais",
        text: "Jesus transforma água em vinho em Caná, purifica o templo e fala de noite com Nicodemos sobre o novo nascimento. Depois se alternam sinais e longas conversas, muitas vezes em torno das festas judaicas em Jerusalém, enquanto a oposição cresce sem parar. Depois da ressurreição de Lázaro, os chefes dos sacerdotes decidem matar Jesus. O capítulo 12 termina com a unção em Betânia e a entrada na cidade.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "O discurso de despedida",
        text: "Na noite antes da sua paixão, Jesus lava os pés dos discípulos e lhes dá um novo mandamento: “que vos ameis uns aos outros; tal como eu vos amei” (13:34). Ele os prepara para a sua partida, promete o Espírito Santo como outro Consolador e fala sobre permanecer nele. O bloco termina com a sua oração por si mesmo, pelos discípulos e por todos os que ainda vão crer pela palavra deles.",
      },
      {
        range: "18-21",
        chapter: 18,
        title: "Paixão e ressurreição",
        text: "Jesus é preso num jardim, interrogado por Anás e Caifás e levado a Pilatos, que não vê culpa nele e mesmo assim o entrega. Na cruz ele cuida da sua mãe e exclama: Está consumado. Depois da ressurreição, aparece a Maria Madalena, aos discípulos atrás de portas fechadas, a Tomé e, por fim, junto ao mar de Tiberíades.",
      },
    ],
    themes: [
      {
        title: "A Palavra se fez carne",
        text: "Desde o primeiro versículo João mostra quem é Jesus: a Palavra que era Deus e se fez carne (1:1, 14). Ao mesmo tempo ele é de fato humano, senta-se cansado junto a um poço (4:6) e chora no túmulo de Lázaro (11:35). A confissão de Tomé, “Senhor meu, e Deus meu!” (20:28), é o ponto mais alto do livro.",
      },
      {
        title: "Crer e viver",
        text: "O verbo grego para crer aparece quase cem vezes em João, e o seu alvo é a vida: a vida eterna que começa já agora (3:16; 5:24; 17:3). Quem crê no Filho passou da morte para a vida. O livro termina com um convite ao leitor para fazer o mesmo (20:31).",
      },
      {
        title: "Luz e trevas",
        text: "O evangelho trabalha com contrastes fortes: luz e trevas, verdade e mentira, o que é de cima e o que é de baixo. Nicodemos vem de noite (3:2), Judas sai para a noite (13:30), e Jesus se chama de a luz do mundo (8:12). Quem o segue não andará nas trevas, mas terá a luz da vida.",
      },
    ],
    passages: [
      {
        ref: "João 1",
        chapter: 1,
        title: "A Palavra se fez carne",
        text: "O prólogo: desde o princípio até o Filho único que nos fez conhecer o Pai.",
      },
      {
        ref: "João 3",
        chapter: 3,
        title: "Jesus e Nicodemos",
        text: "Uma conversa à noite sobre nascer de novo, que traz o versículo mais conhecido da Bíblia, João 3:16.",
      },
      {
        ref: "João 4",
        chapter: 4,
        title: "A mulher samaritana",
        text: "Junto ao poço de Jacó, Jesus fala com uma samaritana sobre água viva e sobre adorar em espírito e em verdade.",
      },
      {
        ref: "João 11",
        chapter: 11,
        title: "A ressurreição de Lázaro",
        text: "Eu sou a ressurreição e a vida: Jesus chora no túmulo e chama Lázaro para fora depois de quatro dias.",
      },
      {
        ref: "João 15",
        chapter: 15,
        title: "A videira e os ramos",
        text: "Permanecer em Cristo como fonte de todo fruto, porque sem ele os discípulos nada podem fazer (15:5).",
      },
      {
        ref: "João 21",
        chapter: 21,
        title: "Pedro restaurado",
        text: "Junto ao mar, Jesus pergunta três vezes se Pedro o ama, depois das três negações, e lhe confia as suas ovelhas.",
      },
    ],
    inScripture: [
      "João começa com as mesmas palavras de Gênesis, no princípio, e mostra que o Deus que criou o mundo agora vem morar entre nós em Jesus. Esse morar, como numa tenda (1:14), lembra o tabernáculo de Êxodo, e as declarações eu sou soam como o nome que Deus revelou a Moisés (Êxodo 3:14). Jesus é o Cordeiro que tira o pecado do mundo e o verdadeiro pão do céu, maior que o maná no deserto (6:31-35).",
      "Dentro do Novo Testamento, João completa os outros três evangelhos com longos discursos e com acontecimentos na Judeia. As cartas de João falam a mesma linguagem de luz, amor e permanência, e Apocalipse também chama Cristo de a Palavra de Deus (Apocalipse 19:13).",
    ],
    readingTip:
      "Leia João com uma caneta ao lado e marque os sinais e as declarações eu sou; juntos eles formam o esqueleto do livro. Reserve mais tempo para o discurso de despedida (13-17), de preferência de uma sentada, porque é uma só conversa contínua. Se você procura um evangelho para ler com alguém que tem perguntas sobre a fé, este é uma boa escolha, justamente por causa de 20:31.",
    related: [
      { slug: "1-johannes", reason: "A mesma linguagem de luz, amor e permanência, agora aplicada à vida da igreja." },
      { slug: "genesis", reason: "João 1 começa com as mesmas palavras de Gênesis 1: no princípio." },
      { slug: "exodus", reason: "A Páscoa, o maná e o tabernáculo voltam em João na pessoa de Jesus." },
    ],
  },
  {
    slug: "handelingen",
    aboutAnswer:
      "Atos trata de como o Cristo ressuscitado constrói a sua igreja pelo Espírito Santo: de um pequeno grupo em Jerusalém a comunidades em todo o império romano. Pedro e Paulo são os personagens principais, mas o livro mostra sobretudo como a Palavra se espalha.",
    author: {
      answer:
        "Atos não cita o nome do autor, mas, como o evangelho de Lucas, é dirigido a Teófilo. A igreja primitiva atribui os dois livros a Lucas, médico e companheiro de viagem de Paulo.",
      detail:
        "Em alguns pontos a narrativa passa de repente de eles para nós, por exemplo a partir de 16:10 e durante a viagem a Roma (27-28). Tradicionalmente essas partes são lidas como os momentos em que o próprio autor viajava com Paulo, o que combina bem com Lucas. Alguns críticos veem nelas um recurso literário ou um diário de viagem aproveitado. Que o autor era um historiador cuidadoso se vê nos muitos detalhes corretos sobre lugares, títulos e governantes.",
    },
    date: {
      answer:
        "Provavelmente entre 62 e 90 d.C. Como o livro termina com Paulo preso em Roma há dois anos, muitos intérpretes o datam por volta de 62 d.C.; outros pensam nos anos 80.",
      detail:
        "A história abrange cerca de trinta anos, da ascensão de Jesus até a prisão de Paulo em Roma no começo dos anos 60. Passa-se no império romano, com suas estradas, portos, governadores e direito imperial, que ora abriam espaço ao Evangelho, ora o atrapalhavam. Lucas mostra várias vezes que os governantes romanos não veem culpa nos cristãos, de Gálio em Corinto até Festo e o rei Agripa. Para leitores que enfrentavam desconfiança, esse era um testemunho importante.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Jerusalém",
        text: "Depois de quarenta dias, Jesus sobe ao céu e promete o poder do Espírito Santo. Em Pentecostes o Espírito é derramado, Pedro prega e num só dia se juntam cerca de três mil pessoas. A jovem igreja reparte os seus bens, mas conhece também a fraude, com Ananias e Safira, e o desentendimento sobre o cuidado das viúvas. O bloco termina com o discurso e o apedrejamento de Estêvão.",
      },
      {
        range: "8-12",
        chapter: 8,
        title: "Judeia e Samaria",
        text: "A perseguição depois da morte de Estêvão espalha os fiéis, e é justamente assim que a Palavra avança. Filipe prega em Samaria e batiza um eunuco etíope. Saulo, o perseguidor, é detido pelo próprio Senhor ressuscitado no caminho de Damasco. Pedro aprende em Jope e Cesareia que Deus aceita também os gentios, e em Antioquia os discípulos são chamados de cristãos pela primeira vez.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "As viagens missionárias",
        text: "De Antioquia, Barnabé e Saulo são enviados, e Paulo percorre várias vezes a Ásia Menor e a Grécia. Em toda parte se vê um padrão parecido: primeiro a sinagoga, depois os gentios, e então conversões, oposição e uma nova igreja. No meio disso, os apóstolos e anciãos decidem em Jerusalém sobre a circuncisão. Em Atenas, Paulo fala no Areópago, e em Éfeso fica cerca de três anos.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "Rumo a Roma",
        text: "Em Jerusalém, Paulo é quase linchado no templo e salvo por soldados romanos. Seguem anos de prisão em Cesareia, discursos de defesa diante de Félix, Festo e o rei Agripa e, por fim, o apelo ao imperador. A viagem de navio a Roma termina num naufrágio junto à ilha de Malta, em que ninguém morre. Em Roma, Paulo recebe em sua própria casa alugada todos os que querem ouvi-lo.",
      },
    ],
    themes: [
      {
        title: "O Espírito Santo como força motriz",
        text: "O livro também poderia se chamar os atos do Espírito Santo. O Espírito desce em Pentecostes (2), mas também em Samaria (8), na casa de Cornélio (10) e em Éfeso (19). Ele separa Barnabé e Saulo para a obra (13:2) e às vezes justamente impede Paulo de ir a algum lugar (16:6-7).",
      },
      {
        title: "A Palavra cresce",
        text: "Lucas resume a narrativa várias vezes com frases curtas: a palavra de Deus crescia e se multiplicava (6:7; 12:24; 19:20). No centro não estão os apóstolos, mas o Evangelho, que abre caminho em meio a prisões, perseguição e naufrágio.",
      },
      {
        title: "Testemunhas do Senhor ressuscitado",
        text: "Repetidas vezes os apóstolos se chamam testemunhas da ressurreição (2:32; 3:15; 10:39-41). Suas pregações não giram em primeiro lugar em torno de moral, mas de um acontecimento: Deus ressuscitou Jesus, o crucificado, e o fez Senhor e Cristo (2:36).",
      },
    ],
    passages: [
      {
        ref: "Atos 2",
        chapter: 2,
        title: "Pentecostes",
        text: "O Espírito é derramado, os apóstolos falam em outras línguas e Pedro prega sobre Jesus crucificado e ressuscitado.",
      },
      {
        ref: "Atos 7",
        chapter: 7,
        title: "O discurso de Estêvão",
        text: "Uma visão geral da história de Israel que desemboca no primeiro martírio, com Saulo como espectador.",
      },
      {
        ref: "Atos 9",
        chapter: 9,
        title: "A conversão de Saulo",
        text: "Uma luz do céu no caminho de Damasco faz do perseguidor um vaso escolhido.",
      },
      {
        ref: "Atos 10",
        chapter: 10,
        title: "Pedro e Cornélio",
        text: "Uma visão de um lençol com animais impuros e um centurião romano que recebe o Espírito Santo com a sua casa.",
      },
      {
        ref: "Atos 17",
        chapter: 17,
        title: "Paulo em Atenas",
        text: "Junto ao altar ao deus desconhecido, Paulo anuncia o Criador, que não está longe de cada um de nós.",
      },
      {
        ref: "Atos 27",
        chapter: 27,
        title: "O naufrágio",
        text: "Uma tempestade de catorze dias, um prisioneiro que anima a tripulação e o salvamento de todos a bordo.",
      },
    ],
    inScripture: [
      "Atos é a ponte entre os evangelhos e as cartas. Mostra como surgiram as igrejas a que Paulo mais tarde escreveu, em Filipos, Tessalônica, Corinto e Éfeso, e assim dá o pano de fundo para ler de Romanos a Filemom. Ao mesmo tempo se liga ao Antigo Testamento: Pedro lê Pentecostes como o cumprimento de Joel 2, e Tiago vê na entrada dos gentios a restauração da tenda caída de Davi de Amós 9.",
      "O livro não termina com a morte de Paulo, mas com uma porta aberta: o Reino de Deus é anunciado livremente. Assim ele aponta para além da última página, para uma igreja que leva adiante o testemunho de Cristo até os confins da terra.",
    ],
    readingTip:
      "Ao ler, tenha à mão um mapa do Mediterrâneo oriental; Atos é uma história de viagens, e muita coisa só fica clara quando se veem as distâncias. Leia lado a lado as pregações dos capítulos 2, 13 e 17 e compare como o Evangelho é apresentado a judeus e a gentios. A cada nova cidade, leia também a carta que Paulo mais tarde escreveu àquela igreja.",
    related: [
      { slug: "lukas", reason: "A primeira parte da mesma obra, sobre a vida de Jesus." },
      { slug: "romeinen", reason: "A carta à igreja da cidade onde Atos termina." },
      { slug: "galaten", reason: "O relato do próprio Paulo sobre o seu chamado e a disputa sobre a circuncisão." },
    ],
  },
  {
    slug: "romeinen",
    aboutAnswer:
      "Romanos trata do Evangelho de Jesus Cristo como poder de Deus para salvação: todos são culpados, mas quem crê é justificado pela graça. Paulo desenvolve o que isso significa para a nova vida, para Israel e para a convivência na igreja.",
    author: {
      answer:
        "Paulo. Ele se apresenta como remetente no primeiro versículo, e praticamente ninguém duvida de que escreveu a carta.",
      detail:
        "Paulo era um fariseu de Tarso que primeiro perseguiu a igreja e, depois do encontro com Cristo, tornou-se apóstolo dos gentios. No final, Tércio, que pôs a carta por escrito, manda saudações (16:22), e Paulo cita o seu anfitrião Gaio. Quase não há discussão sobre a autenticidade da carta. Discute-se, sim, se o capítulo 16, com sua longa lista de saudações, fazia parte da carta original; a maioria dos intérpretes entende que sim.",
    },
    date: {
      answer:
        "Provavelmente no inverno de 56-57 d.C., em Corinto, no fim da terceira viagem missionária de Paulo e pouco antes de ele ir a Jerusalém com a coleta.",
      detail:
        "Paulo tinha anunciado o Evangelho desde Jerusalém até o Ilírico e queria seguir, passando por Roma, até a Espanha (15:19-24). Antes, levava aos pobres de Jerusalém as ofertas da Macedônia e da Acaia (15:25-26). A igreja de Roma era formada por fiéis judeus e gentios. Por volta de 49 d.C., o imperador Cláudio tinha expulsado os judeus de Roma (Atos 18:2), e depois da volta deles os dois grupos precisaram conviver de novo. Isso ajuda a explicar por que a carta dá tanta atenção a judeu e grego.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Todos culpados",
        text: "Paulo se apresenta como servo de Jesus Cristo e fala do Evangelho do qual não se envergonha. Depois mostra que os gentios conhecem a Deus pela criação, mas não o honram, e que os judeus têm a lei, mas não a cumprem. Conclui com uma série de citações dos Salmos e de Isaías: “Não há justo, nem um sequer” (3:10).",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Justificação",
        text: "A partir de 3:21 soa o mas agora: uma justiça de Deus independente da lei, dada pela fé em Jesus Cristo, que Deus apresentou como propiciação. O capítulo 4 mostra, com Abraão e Davi, que isso não é uma doutrina nova. O capítulo 5 descreve os frutos: paz com Deus, uma esperança que não decepciona e Cristo como o novo cabeça em contraste com Adão.",
      },
      {
        range: "6-8",
        chapter: 6,
        title: "Viver pelo Espírito",
        text: "Devemos então continuar no pecado, para que a graça aumente? Paulo responde com o batismo: quem morreu com Cristo vive para Deus. O capítulo 7 descreve a luta dolorosa de quem quer o bem, mas faz o mal. O capítulo 8 começa com a certeza de que não há condenação para os que estão em Cristo Jesus e termina num louvor ao amor indestrutível de Deus.",
      },
      {
        range: "9-11",
        chapter: 9,
        title: "Israel",
        text: "Paulo sente grande tristeza pelos seus compatriotas que rejeitam Cristo. Mostra que a palavra de Deus não falhou, porque Deus escolhe livremente, mas também que o próprio Israel é responsável por sua incredulidade. Deus não rejeitou o seu povo: há um remanescente, e Paulo diz que todo o Israel será salvo (11:26), um texto que os intérpretes entendem de modos diferentes. O bloco termina em adoração.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "A fé vivida",
        text: "Por causa das misericórdias de Deus, Paulo pede aos fiéis que ofereçam o corpo como sacrifício vivo. Fala da diversidade de dons, do amor que vence o mal com o bem, da submissão às autoridades e da paciência com quem é fraco na fé. Depois dos planos de viagem vem uma longa lista de nomes, entre os quais chama a atenção o número de mulheres que serviam na igreja.",
      },
    ],
    themes: [
      {
        title: "Justificação pela fé",
        text: "O coração da carta é que ninguém se torna justo pelas obras da lei, mas pela fé em Cristo, por graça (3:24-28). Deus atribui a justiça, como fez com Abraão (4:3). Essa doutrina foi redescoberta na Reforma e desde então está no centro das igrejas protestantes.",
      },
      {
        title: "Certeza em Cristo",
        text: "O capítulo 8 está entre os mais consoladores da Bíblia. O Espírito testemunha com o nosso espírito que somos filhos de Deus (8:16), todas as coisas cooperam para o bem dos que amam a Deus (8:28), e nada pode nos separar do seu amor em Cristo Jesus (8:38-39).",
      },
      {
        title: "Uma só igreja de judeus e gentios",
        text: "Paulo escreve várias vezes primeiro o judeu, e também o grego (1:16; 2:9-10). Adverte os fiéis gentios a não se gloriarem contra os ramos naturais da oliveira (11:18) e chama os dois grupos a acolherem uns aos outros, como Cristo os acolheu (15:7).",
      },
    ],
    passages: [
      {
        ref: "Romanos 1",
        chapter: 1,
        title: "Não me envergonho",
        text: "Paulo não se envergonha do Evangelho, porque nele se revela a justiça de Deus, de fé em fé (1:16-17).",
      },
      {
        ref: "Romanos 3",
        chapter: 3,
        title: "Todos pecaram",
        text: "O diagnóstico e o remédio num só capítulo: ninguém é justo, mas Deus justifica de graça, pela redenção em Cristo Jesus.",
      },
      {
        ref: "Romanos 5",
        chapter: 5,
        title: "Adão e Cristo",
        text: "Por um só homem o pecado entrou no mundo, e por um só Homem vêm a graça e a vida.",
      },
      {
        ref: "Romanos 8",
        chapter: 8,
        title: "Nada pode nos separar",
        text: "Da vida pelo Espírito ao louvor de que nem a morte nem a vida podem nos separar do amor de Deus.",
      },
      {
        ref: "Romanos 12",
        chapter: 12,
        title: "Um sacrifício vivo",
        text: "“Não vos conformeis com a presente era; mas transformai-vos pela renovação da vossa mentalidade” (12:2).",
      },
    ],
    inScripture: [
      "Romanos está cheio do Antigo Testamento; Paulo o cita dezenas de vezes. O seu texto central vem de Habacuque 2:4, o justo viverá pela fé (1:17), e a sua principal testemunha é Abraão, de Gênesis 15. Assim mostra que o Evangelho não é uma ruptura com a Escritura, mas o seu cumprimento.",
      "Na história da igreja, nenhuma carta teve mais influência. Agostinho se converteu com Romanos 13, Lutero encontrou em 1:17 a chave do Evangelho, e o Catecismo de Heidelberg segue, na sua divisão em miséria, redenção e gratidão, a mesma linha desta carta. Gálatas trata dos mesmos temas de modo mais curto e intenso.",
    ],
    readingTip:
      "Não leia Romanos de uma vez, mas em cinco etapas, segundo a estrutura acima, e depois de cada uma resuma o argumento em poucas frases. Repare nas perguntas que Paulo faz a si mesmo, como que diremos, pois; ali o raciocínio toma sempre um novo rumo. Quem achar pesado pode começar pelos capítulos 5 a 8.",
    related: [
      { slug: "galaten", reason: "A mesma mensagem de justificação pela fé, mais curta e combativa." },
      { slug: "genesis", reason: "Abraão, sobre quem Paulo constrói no capítulo 4, e Adão, do capítulo 5." },
      { slug: "habakuk", reason: "A fonte do texto central de Paulo: o justo viverá por sua fé." },
    ],
  },
  {
    slug: "1-corinthiers",
    aboutAnswer:
      "1 Coríntios trata de uma igreja dotada, mas dividida, que luta com o orgulho, a sexualidade, o culto e dúvidas sobre a ressurreição. Paulo responde às perguntas uma a uma, a partir da cruz de Cristo e do amor que deve sustentar a igreja.",
    author: {
      answer:
        "Paulo, que tinha fundado a igreja de Corinto. Ele escreve junto com Sóstenes, mas fala na carta quase sempre em primeira pessoa. Praticamente não há dúvida sobre a sua autoria.",
      detail:
        "Paulo tinha trabalhado um ano e meio em Corinto durante a segunda viagem missionária (Atos 18:11). Sóstenes talvez seja o chefe da sinagoga que é espancado em Atos 18:17, mas isso não é certo. A carta se refere a uma carta anterior de Paulo (5:9) e a perguntas que os coríntios tinham feito por escrito (7:1). No final, Paulo escreve a saudação de próprio punho (16:21).",
    },
    date: {
      answer:
        "Provavelmente por volta de 54-55 d.C., de Éfeso, durante a terceira viagem missionária de Paulo. Ele pretendia ficar ali até Pentecostes (16:8).",
      detail:
        "Corinto era uma colônia romana, reconstruída em 44 a.C., com dois portos e gente de todos os cantos. Comércio, riqueza, filosofia e uma variada coleção de templos marcavam a paisagem. Paulo soube das brigas pelas pessoas da casa de Cloé (1:11) e recebeu a visita de Estéfanas, Fortunato e Acaico (16:17). A igreja era formada sobretudo por gente sem prestígio (1:26), com alguns de boa condição, como Crispo e Gaio (1:14).",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Divisão",
        text: "A igreja se parte em grupinhos que se dizem de Paulo, de Apolo, de Cefas ou de Cristo. Paulo põe diante disso a cruz, que aos olhos do mundo é loucura e fraqueza, mas se mostra poder e sabedoria de Deus. Os mestres são apenas servos: um planta, outro rega, mas Deus dá o crescimento. Quem constrói precisa construir sobre o único fundamento, Jesus Cristo.",
      },
      {
        range: "5-7",
        chapter: 5,
        title: "Moral e casamento",
        text: "Um homem vive com a mulher do seu pai, e a igreja não intervém; Paulo exige disciplina. Irmãos levam uns aos outros a juízes pagãos. Paulo lembra que o corpo deles é templo do Espírito Santo e que foram comprados por alto preço. No capítulo 7 responde a perguntas sobre casamento, divórcio e ficar solteiro, com espaço para o dom de cada um.",
      },
      {
        range: "8-11",
        chapter: 8,
        title: "Liberdade e reunião",
        text: "Um cristão pode comer carne oferecida a ídolos? Paulo responde que o conhecimento incha, mas o amor edifica, e que a liberdade deve ceder diante da consciência de um irmão mais fraco. Ele mesmo dá o exemplo, abrindo mão do direito ao sustento. Depois trata da ordem nas reuniões e da celebração da ceia, com as palavras de instituição que recebeu do Senhor.",
      },
      {
        range: "12-14",
        chapter: 12,
        title: "Os dons",
        text: "Há diversidade de dons, mas o Espírito é o mesmo. Assim como o corpo tem muitos membros que precisam uns dos outros, assim é a igreja de Cristo. Depois Paulo mostra um caminho ainda mais excelente: o amor, sem o qual até os maiores dons não são nada. O capítulo 14 aplica isso à reunião: profecia e línguas devem servir à edificação de todos.",
      },
      {
        range: "15-16",
        chapter: 15,
        title: "A ressurreição",
        text: "Paulo dá uma das listas mais antigas de testemunhas do Senhor ressuscitado: Cefas, os doze, mais de quinhentos irmãos, Tiago e, por último, ele próprio. Se Cristo não ressuscitou, a fé é inútil. Mas ele ressuscitou como primícias, e os que são dele receberão um corpo incorruptível. A carta termina com a coleta para Jerusalém, planos de viagem e saudações.",
      },
    ],
    themes: [
      {
        title: "A palavra da cruz",
        text: "Paulo mede tudo pelo Cristo crucificado. Os judeus pedem sinais e os gregos buscam sabedoria, mas ele prega a Cristo crucificado (1:22-23). Com isso cai toda forma de orgulho na própria sabedoria, origem ou eloquência. Quem se orgulha deve se orgulhar no Senhor (1:31).",
      },
      {
        title: "Um corpo, muitos membros",
        text: "A igreja é o corpo de Cristo (12:27). Nenhum membro pode dizer que não precisa dos outros, e os membros que parecem mais fracos são justamente indispensáveis (12:22). Isso toca tudo na carta: os partidos, os processos, a ceia e o uso dos dons.",
      },
      {
        title: "A ressurreição do corpo",
        text: "Muitos gregos consideravam o corpo menos importante que a alma. Paulo ensina de outro modo: o corpo é para o Senhor (6:13), e a ressurreição de Cristo é as primícias da ressurreição corporal de todos os que são dele (15:20-23). Por isso o trabalho no Senhor nunca é em vão (15:58).",
      },
    ],
    passages: [
      {
        ref: "1 Coríntios 1",
        chapter: 1,
        title: "A loucura da cruz",
        text: "A palavra da cruz é loucura para os que se perdem, mas poder de Deus para os que são salvos.",
      },
      {
        ref: "1 Coríntios 11",
        chapter: 11,
        title: "A instituição da ceia",
        text: "Paulo transmite o que recebeu do Senhor: o pão e o cálice em memória dele e um chamado ao autoexame.",
      },
      {
        ref: "1 Coríntios 12",
        chapter: 12,
        title: "O corpo de Cristo",
        text: "Muitos membros e um só corpo: pé, mão, olho e ouvido precisam todos uns dos outros.",
      },
      {
        ref: "1 Coríntios 13",
        chapter: 13,
        title: "O hino ao amor",
        text: "“O amor é paciente, é bondoso”; fé, esperança e amor continuam, “porém o maior destes é o amor”.",
      },
      {
        ref: "1 Coríntios 15",
        chapter: 15,
        title: "Cristo ressuscitou",
        text: "O mais longo argumento sobre a ressurreição, que termina com a pergunta triunfante: onde está, ó morte, o teu aguilhão?",
      },
    ],
    inScripture: [
      "1 Coríntios recorre muitas vezes ao Antigo Testamento. A caminhada de Israel no deserto serve de alerta à igreja (10:1-11), Cristo é chamado nossa Páscoa (5:7), e que Deus destrói a sabedoria dos sábios é uma palavra de Isaías 29:14 (1:19). Adão e Cristo também aparecem aqui frente a frente (15:22, 45).",
      "A carta se liga a Atos 18, onde se descreve a fundação da igreja, e tem continuação em 2 Coríntios. O trecho sobre a ceia no capítulo 11 é uma das descrições mais antigas da celebração, e o capítulo 15 traz uma das mais antigas confissões de fé: Cristo morreu por nossos pecados, foi sepultado e ressuscitou segundo as Escrituras.",
    ],
    readingTip:
      "Leia 1 Coríntios como a resposta a uma carta que você não tem: em cada novo assunto, procure a pergunta ou o problema por trás, muitas vezes introduzido por sobre (7:1; 8:1; 12:1; 16:1). Leia o capítulo 13 no seu contexto, entre o 12 e o 14. E guarde o capítulo 15 para um momento tranquilo: é um dos maiores fundamentos de consolo do Novo Testamento.",
    related: [
      { slug: "2-corinthiers", reason: "A continuação: a mesma igreja, uma relação ferida e força na fraqueza." },
      { slug: "handelingen", reason: "O capítulo 18 conta como Paulo fundou a igreja de Corinto." },
      { slug: "romeinen", reason: "Escrita em Corinto, com a mesma imagem de um corpo e muitos membros." },
    ],
  },
  {
    slug: "2-corinthiers",
    aboutAnswer:
      "2 Coríntios trata do serviço de Paulo num tempo de tensão com a igreja de Corinto. Ele defende o seu apostolado não com feitos impressionantes, mas com os seus sofrimentos, fala da reconciliação em Cristo e chama à generosidade para com os pobres de Jerusalém.",
    author: {
      answer:
        "Paulo, com Timóteo como coautor da saudação. Quase ninguém duvida de que Paulo é o autor; a carta está, aliás, entre as suas mais pessoais.",
      detail:
        "A carta revela uma história anterior movimentada. Depois de 1 Coríntios, Paulo fez uma visita intermediária dolorosa (2:1) e escreveu uma carta com muitas lágrimas (2:4). Mais tarde Tito trouxe boas notícias sobre a igreja (7:6-7). Como o tom muda muito depois do capítulo 9, alguns intérpretes pensam que os capítulos 10-13 eram originalmente uma carta separada. Outros explicam a mudança por notícias novas ou pelos diferentes grupos na igreja.",
    },
    date: {
      answer:
        "Provavelmente em 55-56 d.C., da Macedônia, alguns meses depois de 1 Coríntios e pouco antes da última visita de Paulo a Corinto.",
      detail:
        "Paulo tinha passado na Ásia por um tempo duro, em que chegou a desesperar da vida (1:8). Em Trôade não teve descanso porque Tito não estava lá, e só na Macedônia soube que a igreja tinha voltado a ficar do seu lado (2:12-13; 7:5-7). Enquanto isso, tinham chegado a Corinto mestres itinerantes que se apoiavam na origem judaica, na eloquência e em cartas de recomendação (3:1; 11:22). Diante desse pano de fundo, Paulo escreve esta carta.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Ministério e reconciliação",
        text: "Paulo explica por que mudou os planos de viagem e pede que perdoem o homem que antes causou tristeza. Depois descreve o ministério do novo pacto, mais glorioso que o de Moisés. Fala do desejo pela morada celestial, do amor de Cristo que o constrange e de Deus que reconciliou o mundo consigo. O capítulo 7 termina em alegria pelo arrependimento da igreja.",
      },
      {
        range: "8-9",
        chapter: 8,
        title: "A coleta",
        text: "As igrejas da Macedônia deram com generosidade em meio a profunda pobreza, até além das suas posses. Paulo as apresenta como exemplo e aponta para Cristo, que, sendo rico, se fez pobre por nossa causa. Envia à frente Tito e dois irmãos para organizar a oferta, para que tudo seja feito com honestidade. Quem semeia pouco colherá pouco, e Deus ama ao que dá com alegria.",
      },
      {
        range: "10-13",
        chapter: 10,
        title: "Defesa",
        text: "O tom fica duro. Diante de mestres que se gabam da origem e da eloquência, Paulo enumera o que sofreu por Cristo. Conta também que foi arrebatado até o terceiro céu, mas prefere se orgulhar das fraquezas. A carta termina com uma advertência sobre a terceira visita que se aproxima e com a bênção da graça, do amor e da comunhão do Deus triúno.",
      },
    ],
    themes: [
      {
        title: "Força na fraqueza",
        text: "Os adversários de Paulo procuram impressionar; Paulo aponta para a sua fraqueza. O poder de Deus se aperfeiçoa na fraqueza (12:9), e por isso ele pode dizer que, quando está fraco, então é forte (12:10). O tesouro do Evangelho está em vasos de barro, para que o poder seja de Deus, e não de nós (4:7).",
      },
      {
        title: "Reconciliação",
        text: "“Deus estava em Cristo reconciliando consigo ao mundo” (5:19). Quem está em Cristo é uma nova criatura (5:17), e os apóstolos são embaixadores que suplicam: “Reconciliai-vos com Deus” (5:20). O fundamento disso está em 5:21: aquele que não conheceu pecado, Deus fez com que se tornasse pecado por nós.",
      },
      {
        title: "Consolo no sofrimento",
        text: "A carta começa com Deus como o Pai das misericórdias e o Deus de toda consolação, que nos consola em toda a nossa aflição (1:3-4). Quem foi consolado pode consolar outros. O sofrimento que Paulo descreve não é vergonha, mas parte do seu serviço, e a esperança da glória torna leve a tribulação (4:17).",
      },
    ],
    passages: [
      {
        ref: "2 Coríntios 4",
        chapter: 4,
        title: "Tesouro em vasos de barro",
        text: "Em tudo afligidos, mas não esmagados; perplexos, mas não desesperados: o poder é de Deus.",
      },
      {
        ref: "2 Coríntios 5",
        chapter: 5,
        title: "Uma nova criatura",
        text: "As coisas velhas passaram: o coração da mensagem de Paulo sobre a reconciliação com Deus.",
      },
      {
        ref: "2 Coríntios 8-9",
        chapter: 8,
        title: "Quem dá com alegria",
        text: "O exemplo de Cristo que se fez pobre e a promessa de que Deus é poderoso para fazer transbordar toda graça.",
      },
      {
        ref: "2 Coríntios 11",
        chapter: 11,
        title: "A lista de sofrimentos de Paulo",
        text: "Prisões, açoites, um apedrejamento e naufrágios: o orgulho de um apóstolo que enumera as próprias fraquezas.",
      },
      {
        ref: "2 Coríntios 12",
        chapter: 12,
        title: "O espinho na carne",
        text: "Três vezes Paulo ora por livramento, e a resposta é que a graça de Deus basta.",
      },
    ],
    inScripture: [
      "No capítulo 3, Paulo põe o novo pacto ao lado do pacto no Sinai. Pensa em Moisés, cujo rosto brilhava e que usava um véu (Êxodo 34:29-35), e na promessa de Jeremias 31 e Ezequiel 36 de que Deus escreveria a sua lei no coração. Na coleta, cita o maná de Êxodo 16: quem recolheu muito não teve sobra (8:15).",
      "A carta mostra o que significa seguir o Cristo crucificado para um servo do Evangelho. Quem lê Atos 18-20 vê o roteiro externo; aqui se lê o que se passava por dentro. A bênção final é um dos textos mais claros em que Pai, Filho e Espírito Santo são citados juntos.",
    ],
    readingTip:
      "Leia primeiro 1 Coríntios e Atos 18-20; assim você entende a tensão que ecoa nesta carta. Depois leia 2 Coríntios como uma carta pessoal, atento às emoções: alegria, preocupação, ironia e ternura se alternam. Leia os capítulos 10-13 à parte e repare como Paulo se vê obrigado a se gloriar contra a vontade.",
    related: [
      { slug: "1-corinthiers", reason: "A carta anterior à mesma igreja, com os problemas sobre os quais esta se apoia." },
      { slug: "exodus", reason: "Moisés com o rosto brilhante e o véu, que o capítulo 3 recorda." },
      { slug: "filippenzen", reason: "Outra carta pessoal sobre alegria e força no meio do sofrimento." },
    ],
  },
  {
    slug: "galaten",
    aboutAnswer:
      "Gálatas trata da pergunta se os cristãos gentios precisam guardar a lei de Moisés para fazer parte do povo de Deus. Paulo responde com veemência que a pessoa é justificada somente pela fé em Cristo e que essa liberdade se expressa em amor e numa vida pelo Espírito.",
    author: {
      answer:
        "Paulo. Ele se apresenta como remetente e conta com detalhes o próprio chamado; sua autoria é aceita quase universalmente.",
      detail:
        "A carta vem de Paulo e de todos os irmãos que estavam com ele (1:2) e se dirige às igrejas da Galácia. No final, o próprio Paulo pega a pena (6:11). Lembra aos leitores como chegou até eles doente e como o receberam com carinho, como um anjo de Deus (4:13-14). Esse laço pessoal torna ainda maior a sua decepção com a reviravolta deles.",
    },
    date: {
      answer:
        "Provavelmente entre 48 e 55 d.C. Quem pensa nas igrejas do sul da Galácia costuma datar a carta por volta de 48-49 d.C., antes da reunião em Jerusalém; quem pensa no norte da Galácia chega a meados dos anos 50.",
      detail:
        "A Galácia era uma província romana na atual Turquia. Na hipótese do sul, trata-se das cidades de Antioquia da Pisídia, Icônio, Listra e Derbe, onde Paulo e Barnabé fundaram igrejas na primeira viagem missionária (Atos 13-14). Pouco depois da partida de Paulo, chegaram mestres dizendo que os fiéis gentios precisavam ser circuncidados e guardar a lei. Com isso se pôs a pergunta: quem faz parte do povo de Deus, e com que base?",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Não há outro evangelho",
        text: "Paulo pronuncia maldição sobre quem anunciar outro evangelho, mesmo que fosse um anjo do céu. Mostra que não recebeu o seu Evangelho de homens, mas por revelação de Jesus Cristo. Os apóstolos em Jerusalém reconheceram o seu chamado, e quando Pedro, em Antioquia, mesmo assim recuou de comer com os gentios, Paulo o repreendeu abertamente.",
      },
      {
        range: "3-4",
        chapter: 3,
        title: "Fé e lei",
        text: "Os gálatas receberam o Espírito pelas obras da lei ou pela pregação da fé? Paulo aponta para Abraão, cuja fé lhe foi contada como justiça, e para Cristo, que levou a maldição da lei ao ser pendurado no madeiro. A lei veio quatrocentos e trinta anos depois e não pode anular a promessa. Quem crê já não é escravo, mas filho e herdeiro.",
      },
      {
        range: "5-6",
        chapter: 5,
        title: "Liberdade",
        text: "Cristo nos libertou, e por isso os gálatas não devem voltar a se prender a um jugo de escravidão. Mas liberdade não é licença para a carne: quem vive pelo Espírito também deve andar pelo Espírito. Paulo chama a restaurar com mansidão quem tropeça e a fazer o bem a todos, principalmente aos da família da fé. Termina gloriando-se somente na cruz.",
      },
    ],
    themes: [
      {
        title: "Justificação somente pela fé",
        text: "Em 2:16 está o centro: ninguém é justificado por fazer o que a lei pede, mas por crer em Jesus Cristo. Paulo considera isso tão essencial que chega a repreender Pedro. Quem acrescenta algo a Cristo como condição anula, segundo ele, a graça (2:21; 5:4).",
      },
      {
        title: "Filhos e herdeiros",
        text: "Quando chegou a plenitude do tempo, Deus enviou o seu Filho, nascido de mulher, para nos dar a adoção de filhos (4:4-5). O Espírito clama em nosso coração: Aba, Pai. Assim, todo o que crê pertence à descendência de Abraão, sem distinção entre judeu e grego, escravo e livre, homem e mulher (3:28-29).",
      },
      {
        title: "O fruto do Espírito",
        text: "A liberdade em Cristo não leva à devassidão, mas a uma vida nova. Paulo contrasta as obras da carne, como brigas, inveja e bebedeiras, com o fruto do Espírito em nove partes: amor, alegria, paz, paciência, benignidade, bondade, fé, mansidão e domínio próprio (5:22-23). Toda a lei se cumpre no mandamento de amar o próximo como a si mesmo (5:14).",
      },
    ],
    passages: [
      {
        ref: "Gálatas 1",
        chapter: 1,
        title: "Não há outro evangelho",
        text: "Um começo incomumente duro: quem anuncia um evangelho diferente do Evangelho de Cristo cai sob maldição.",
      },
      {
        ref: "Gálatas 2",
        chapter: 2,
        title: "Crucificado com Cristo",
        text: "Paulo repreende Pedro em Antioquia e escreve: “Estou vivendo não mais eu, mas Cristo vive em mim” (2:20).",
      },
      {
        ref: "Gálatas 3",
        chapter: 3,
        title: "Abraão e a promessa",
        text: "O justo viverá pela fé, e a lei foi tutor em condução a Cristo.",
      },
      {
        ref: "Gálatas 4",
        chapter: 4,
        title: "Agar e Sara",
        text: "Uma alegoria sobre duas mulheres e dois pactos: a escrava e a livre, o Sinai e a Jerusalém que é de cima.",
      },
      {
        ref: "Gálatas 5",
        chapter: 5,
        title: "Firmes na liberdade",
        text: "Andai pelo Espírito: o fruto contra o qual não há lei, em contraste com as obras da carne.",
      },
      {
        ref: "Gálatas 6",
        chapter: 6,
        title: "Levar as cargas uns dos outros",
        text: "Assim se cumpre a lei de Cristo; e o que a pessoa semear, isso também colherá.",
      },
    ],
    inScripture: [
      "Gálatas se apoia muito em Gênesis. Paulo cita a promessa a Abraão de que nele todas as nações seriam abençoadas (3:8), aponta para a sua fé de Gênesis 15:6 e usa a história de Agar e Sara de Gênesis 16 e 21. De Habacuque 2:4 tira que o justo viverá pela fé, e de Deuteronômio 21:23, a maldição sobre quem é pendurado no madeiro.",
      "Romanos desenvolve mais tarde o mesmo assunto com mais calma e detalhe, e Atos 15 mostra como a igreja como um todo respondeu à questão da circuncisão. Na Reforma, Gálatas era uma das cartas preferidas de Lutero, que escreveu sobre ela um comentário famoso.",
    ],
    readingTip:
      "Leia Gálatas de uma vez; a carta parece escrita num só fôlego. Repare nas emoções de Paulo: espanto, ira, preocupação e ternura, como a de uma mãe em dores de parto (4:19). Depois leia Atos 15 e compare como ali se discute a questão da circuncisão. Avance devagar pelo capítulo 3, com Gênesis 12 e 15 ao lado.",
    related: [
      { slug: "romeinen", reason: "O mesmo Evangelho da justificação pela fé, desenvolvido com mais calma e amplitude." },
      { slug: "handelingen", reason: "Capítulos 13-15: as igrejas da Galácia e a reunião sobre a circuncisão." },
      { slug: "genesis", reason: "Abraão, a promessa, Agar e Sara: o material do argumento de Paulo." },
    ],
  },
];
