import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/beginnen in Portuguese: the reading route for beginners. Quotes follow the Bíblia Livre. */
export const GUIDE_START: Guide = {
  slug: "beginnen",
  path: "/bijbelstudie/beginnen",
  metadataKey: "guideStart",
  h1: "Estudo bíblico para iniciantes: como começar",
  intro:
    "Nunca estudou a Bíblia? Isto é um roteiro, não uma teoria: como a Bíblia está organizada, que livro combina com a sua pergunta e um plano de trinta dias com um capítulo para cada dia e uma pergunta para levar com você.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 18,
  sections: [
    {
      id: "zo-zit-de-bijbel-in-elkaar",
      heading: "Primeiro: como a Bíblia está organizada",
      body: [
        "A Bíblia não é um livro, é uma biblioteca: 66 livros escritos ao longo de mais de mil anos, em hebraico, aramaico e grego. As Bíblias protestantes têm 39 livros no Antigo Testamento e 27 no Novo; as edições católicas têm alguns livros a mais no Antigo Testamento.",
        "Se você sabe em que parte dessa biblioteca está, a leitura muda. Ninguém lê uma lei como um poema, nem uma carta como uma narrativa. Em uma Bíblia protestante, os livros estão organizados nestas seis partes, nesta ordem.",
        "Os capítulos e versículos não faziam parte do texto original. A divisão em capítulos foi acrescentada no século XIII, e a numeração dos versículos do Novo Testamento em 1551. Por isso às vezes a quebra de capítulo cai no meio de uma ideia: na dúvida, leia também os últimos versículos do capítulo anterior.",
      ],
      list: [
        {
          title: "A Lei: de Gênesis a Deuteronômio",
          text: "Os cinco livros de Moisés. O começo do mundo, os patriarcas, a saída do Egito e as leis para Israel.",
        },
        {
          title: "História: de Josué a Ester",
          text: "Israel na terra prometida: os juízes, os reis, o exílio na Babilônia e a volta.",
        },
        {
          title: "Poesia e sabedoria: de Jó a Cânticos",
          text: "Orações, canções e sabedoria para a vida. Aqui estão os Salmos e Provérbios.",
        },
        {
          title: "Os Profetas: de Isaías a Malaquias",
          text: "Mensagens para Israel e as nações, muitas vezes em linguagem cheia de imagens e em poesia.",
        },
        {
          title: "Evangelhos e Atos: de Mateus a Atos",
          text: "A vida de Jesus, contada quatro vezes, cada uma do seu ângulo, e o começo das primeiras igrejas.",
        },
        {
          title: "Cartas e Apocalipse: de Romanos a Apocalipse",
          text: "Vinte e uma cartas a igrejas e a pessoas, e por fim o livro profético do Apocalipse.",
        },
      ],
      callout:
        "Uma referência como Marcos 4:35-41 significa: o livro de Marcos, capítulo 4, versículos 35 a 41. Neste guia todas as referências são escritas assim.",
    },
    {
      id: "waar-beginnen",
      heading: "Por onde começar? Escolha pela sua pergunta",
      body: [
        "Não pela primeira página. Se você começa em Gênesis e segue direto, em poucas semanas chega a Levítico: leis de sacrifícios e regras de pureza que pedem muito contexto. É ali que a maioria dos iniciantes desiste, e isso não diz nada sobre a sua constância.",
        "Então escolha uma porta de entrada que combine com o que você quer saber. O plano de trinta dias abaixo começa com Marcos, mas se outra das perguntas combina mais com você, também pode começar por ela.",
      ],
      list: [
        {
          title: "Quem é Jesus, afinal?",
          text: "Marcos. Dezesseis capítulos, curto e contado em bom ritmo. É também o livro com que começa o plano abaixo.",
        },
        {
          title: "Como a história começa?",
          text: "Gênesis 1 a 12: a criação, a queda, o dilúvio, a torre de Babel e o chamado de Abraão. O resto da Bíblia volta várias vezes a esses capítulos.",
        },
        {
          title: "Preciso de palavras para orar, duvidar ou chorar uma perda",
          text: "Os Salmos. Comece pelos Salmos 23, 42 e 139, e leia um de cada vez. Um salmo é um poema: leia devagar, se puder em voz alta.",
        },
        {
          title: "Como se vive a fé no dia a dia?",
          text: "Tiago, cinco capítulos curtos, ou Provérbios: 31 capítulos, um para cada dia do mês.",
        },
        {
          title: "Como a igreja começou?",
          text: "Atos, a continuação do Evangelho de Lucas. Vinte e oito capítulos sobre as primeiras igrejas e as viagens de Paulo.",
        },
        {
          title: "Não tenho muito tempo",
          text: "Rute ou Jonas, quatro capítulos cada um. Dá para ler em uma noite e pensar neles por semanas.",
        },
      ],
      callout:
        "Deixe Levítico, Ezequiel, Daniel e Apocalipse para mais tarde. Eles não valem menos, mas se apoiam muito no resto da Bíblia. Depois de alguns meses você os lê de outro jeito.",
    },
    {
      id: "een-dag",
      heading: "Como é um dia: quinze minutos",
      body: [
        "O plano abaixo não pede uma hora por dia. Um capítulo, uma pergunta, duas frases. Você pode começar com uma oração curta pedindo atenção; fora isso, só precisa de uma Bíblia e um caderno.",
        "Ele é de propósito mais leve que um estudo completo. O primeiro mês serve para criar o hábito e aprender a observar o que está no texto. Aprofundar de verdade um capítulo, com comparações e comentários, vem depois: o guia completo de estudo bíblico tem um plano mais amplo para isso.",
      ],
      steps: [
        {
          title: "Leia o capítulo uma vez (5 minutos)",
          text: "Sem parar, como se lê uma história. Pule por enquanto o que não entender.",
        },
        {
          title: "Responda à pergunta do dia (5 minutos)",
          text: "Repasse o capítulo. As perguntas foram escolhidas para que a resposta esteja no próprio texto, não em um comentário.",
        },
        {
          title: "Escreva duas frases (5 minutos)",
          text: "Uma frase: o que acontece ou o que é dito? Outra: que pergunta ficou? Daqui a um mês, essas perguntas em aberto serão o seu melhor material de estudo.",
        },
      ],
    },
    {
      id: "dertig-dagen",
      heading: "O plano: trinta dias, dia por dia",
      body: [
        "Quatro semanas, cada uma com um dia para colocar em dia. Primeiro vem o Evangelho de Marcos, na terceira semana você passa aos Salmos e no fim chega a carta aos Filipenses: narrativa, poesia e carta, os três tipos de texto que você mais vai encontrar no resto da Bíblia.",
        "Se pular um dia, continue de onde estava e use o dia de recuperação. Voltar ao dia 1 é o jeito mais rápido de desistir.",
      ],
      steps: [
        { title: "Dia 1 - Marcos 1", text: "O que o primeiro versículo diz sobre Jesus e o que o resto do capítulo mostra sobre ele?" },
        { title: "Dia 2 - Marcos 2", text: "Com o que as pessoas se escandalizam neste capítulo e como Jesus responde cada vez?" },
        { title: "Dia 3 - Marcos 3", text: "Quem está com Jesus e quem não está? Repare no que a família dele faz no versículo 21 e nos versículos 31-35." },
        { title: "Dia 4 - Marcos 4", text: "Que pergunta os discípulos fazem no final (versículo 41) e por que continuam com medo quando a tempestade já passou?" },
        { title: "Dia 5 - Marcos 5", text: "Três pessoas em uma necessidade desesperada. O que elas têm em comum e por que a história de Jairo é interrompida no meio?" },
        { title: "Dia 6 - Marcos 6", text: "O relato da morte de João Batista está entre o envio e a volta dos doze discípulos. Por que Marcos o teria colocado ali?" },
        { title: "Dia 7 - Dia de recuperação", text: "Recupere um dia perdido ou repasse as anotações da semana. Que pergunta apareceu mais de uma vez?" },
        { title: "Dia 8 - Marcos 7", text: "O que contamina uma pessoa segundo Jesus e o que não (versículos 14-23)?" },
        { title: "Dia 9 - Marcos 8", text: "Pedro diz quem é Jesus (versículo 29). Por que logo depois os dois se chocam (versículos 31-33)?" },
        { title: "Dia 10 - Marcos 9", text: "Jesus volta a falar do seu sofrimento (versículo 31). Sobre o que os discípulos conversam pelo caminho (versículos 33-34)?" },
        { title: "Dia 11 - Marcos 10", text: "Compare o pedido de Tiago e João (versículos 35-37) com o que Jesus diz sobre si mesmo no versículo 45." },
        { title: "Dia 12 - Marcos 11", text: "A história da figueira está dividida em duas partes, com o templo no meio. O que uma coisa diz sobre a outra?" },
        { title: "Dia 13 - Marcos 12", text: "Que perguntas fazem a Jesus neste capítulo, quem as faz e com que intenção?" },
        { title: "Dia 14 - Dia de recuperação", text: "Recupere um dia perdido ou procure as três vezes em que Jesus anuncia o seu sofrimento: Marcos 8:31, 9:31 e 10:33-34. O que os discípulos fazem logo depois de cada uma?" },
        { title: "Dia 15 - Marcos 13", text: "O capítulo mais difícil de Marcos. Anote o que não entender e repare que chamado volta várias vezes no final." },
        { title: "Dia 16 - Marcos 14", text: "Compare a promessa de Pedro (versículos 29-31) com o que ele faz no final do capítulo (versículos 66-72)." },
        { title: "Dia 17 - Marcos 15", text: "Quem diz quem é Jesus neste capítulo? Leia o versículo 39 e depois volte ao primeiro versículo de Marcos." },
        { title: "Dia 18 - Marcos 16", text: "Como as mulheres reagem ao que ouvem no túmulo (versículo 8)? Algumas edições indicam, junto aos versículos 9-20, que os manuscritos mais antigos terminam no versículo 8." },
        { title: "Dia 19 - Salmo 1", text: "Que dois caminhos este salmo descreve e com que imagens?" },
        { title: "Dia 20 - Salmo 23", text: "No meio do salmo a imagem muda: de pastor para anfitrião. Em que versículo isso acontece?" },
        { title: "Dia 21 - Dia de recuperação", text: "Recupere um dia perdido ou olhe para trás: a poesia se lê de um jeito diferente de uma narrativa. O que você fez de outro modo com os salmos em comparação com Marcos?" },
        { title: "Dia 22 - Salmo 51", text: "Leia primeiro o título do salmo e depois 2 Samuel 12:1-13. Que coisas Davi pede a Deus neste salmo?" },
        { title: "Dia 23 - Salmo 139", text: "Onde o espanto do salmista vira oração, no final (versículos 23-24)?" },
        { title: "Dia 24 - Filipenses 1", text: "Paulo está preso (versículo 13). Por que ele se alegra apesar de tudo?" },
        { title: "Dia 25 - Filipenses 2", text: "Que exemplos Paulo coloca diante dos leitores? Além de Cristo (versículos 5-11), veja também Timóteo e Epafrodito." },
        { title: "Dia 26 - Filipenses 3", text: "O que Paulo antes considerava um ganho (versículos 4-6) e por que agora o considera perda (versículos 7-8)?" },
        { title: "Dia 27 - Filipenses 4", text: "Paulo diz que aprendeu a se contentar (versículos 11-13). Onde ele aprendeu isso?" },
        { title: "Dia 28 - Dia de recuperação", text: "O último dia de recuperação. Termine o que estiver pendente, para começar os dois últimos dias com o caderno completo." },
        { title: "Dia 29 - Repasse as anotações", text: "Tudo das últimas quatro semanas. Sublinhe as três perguntas que continuam abertas." },
        { title: "Dia 30 - Escolha o próximo livro", text: "Escolha a partir de uma dessas três perguntas. Depois de Marcos, Atos é um passo natural, ou uma das portas de entrada da lista acima." },
      ],
    },
    {
      id: "eerste-vragen",
      heading: "Perguntas que vão surgir nas primeiras semanas",
      body: [
        "Ao ler Marcos e os Salmos, quase todo iniciante esbarra nas mesmas perguntas. Aqui vão respostas curtas, para que elas não parem você por uma noite inteira.",
      ],
      list: [
        {
          title: "Por que algumas Bíblias dizem “Jeová” e outras “o SENHOR”?",
          text: "As duas formas traduzem o nome próprio de Deus em hebraico, que aparece milhares de vezes no Antigo Testamento. A Bíblia Livre escreve “o SENHOR”, em maiúsculas, como muitas traduções; outras escrevem “Jeová”. Quando aparece “Senhor” em letras normais, costuma traduzir outra palavra, que significa “senhor”.",
        },
        {
          title: "Quem são os fariseus e os escribas?",
          text: "Os fariseus eram um movimento de judeus devotos que queriam cumprir a lei nos mínimos detalhes; os escribas eram especialistas nessa lei e na sua interpretação. Em Marcos eles costumam ser adversários de Jesus, mas nem todos: em Marcos 12:28-34, Jesus diz a um escriba que ele não está longe do reino de Deus.",
        },
        {
          title: "Por que Jesus pede tantas vezes que não contem nada?",
          text: "Em Marcos isso se nota logo, por exemplo em 1:44 e 8:30. Os estudiosos chamam de “segredo messiânico”. Uma explicação comum é que Jesus não quer ser conhecido como fazedor de milagres ou libertador político antes de ficar claro que tipo de Messias ele é. Guarde a pergunta: a partir do capítulo 8 fica mais claro.",
        },
        {
          title: "O que significa “Filho do homem”?",
          text: "É o modo como Jesus mais se refere a si mesmo. A expressão remete a Daniel 7:13-14, onde “um filho de homem” vem com as nuvens do céu e recebe de Deus o domínio. Ao mesmo tempo se ouve nela o sentido simples de “ser humano”. Em Marcos 8:31 e 10:45 aparecem os dois lados.",
        },
        {
          title: "Por que os números dos Salmos não batem em todas as Bíblias?",
          text: "Muitas Bíblias católicas seguem a numeração grega e latina, e por isso a maioria dos salmos tem um número a menos: o Salmo 23 é ali o 22. Além disso, a Bíblia hebraica conta o título de um salmo como versículo, às vezes como dois. Ao procurar um versículo de um salmo, use a numeração da sua própria tradução.",
        },
        {
          title: "O que faço com um texto que me choca ou em que não consigo crer?",
          text: "Anote e continue lendo. Muitos iniciantes empacam em uma história dura ou em uma frase forte. Não é motivo para parar, é uma boa pergunta para depois: para um comentário, um grupo de estudo bíblico ou alguém com mais caminhada.",
        },
      ],
    },
    {
      id: "valkuilen-eerste-maand",
      heading: "Tropeços do primeiro mês",
      body: [
        "Os erros de quem começa raramente estão na interpretação. Estão no planejamento: demais, rápido demais, caro demais. Estes são seis que dá para evitar quando você os conhece.",
      ],
      list: [
        {
          title: "Começar com um plano de um ano",
          text: "Um calendário para ler a Bíblia toda em um ano pede três ou quatro capítulos por dia e deixa você em Levítico lá por fevereiro. No primeiro mês, um capítulo por dia basta.",
        },
        {
          title: "Recomeçar depois de perder um dia",
          text: "Se você volta ao dia 1 depois de uma semana perdida, vai ler Marcos 1 cinco vezes e Marcos 16 nenhuma. Continue de onde estava.",
        },
        {
          title: "Procurar na hora cada palavra desconhecida",
          text: "Assim você nunca chega ao fim de um capítulo. Sublinhe a palavra e procure no máximo uma quando terminar.",
        },
        {
          title: "Ler só os versículos famosos",
          text: "Os versículos conhecidos dão algo em que se segurar, mas não uma visão do conjunto. Ler um livro inteiro mostra onde eles se encaixam e o que há em volta.",
        },
        {
          title: "Querer comprar tudo antes",
          text: "Uma Bíblia de estudo, três comentários e um aplicativo novo, antes de ter lido um único capítulo. Comece com uma Bíblia e um caderno, e procure uma ferramenta só quando tiver uma pergunta que peça por ela.",
        },
        {
          title: "Comparar-se com os outros",
          text: "Em um grupo ou em uma igreja pode parecer que todo mundo sabe tudo. Eles também começaram um dia pelo capítulo um, e a maioria tem perguntas que não faz em voz alta.",
        },
      ],
    },
    {
      id: "na-dertig-dagen",
      heading: "Depois dos trinta dias",
      body: [
        "Depois de um mês você tem um hábito, um caderno cheio de perguntas e uma primeira noção de três tipos de texto bíblico. O próximo passo é escolher para onde ir: continuar lendo ou aprofundar.",
      ],
      list: [
        {
          title: "Continuar lendo",
          text: "Atos continua onde os Evangelhos terminam e conta o que aconteceu depois. Ou leia Lucas, um Evangelho mais longo, enquanto Marcos está fresco: você vai ver logo o que Lucas acrescenta.",
        },
        {
          title: "Escolher um método",
          text: "Se quiser estudar uma passagem a fundo, escolha o método que combina com a sua pergunta: indutivo, temático, de personagens ou de palavras. A página sobre métodos de estudo bíblico desenvolve cada um com um exemplo.",
        },
        {
          title: "Seguir um estudo guiado",
          text: "No BibleLeap você pode estudar qualquer capítulo em seis passos: introdução, contexto bíblico, leitura, aprofundar, quiz e aplicação. É grátis e o seu progresso fica salvo.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Que livro da Bíblia um iniciante deveria ler primeiro?",
      a: "Marcos: dezesseis capítulos curtos, do batismo de Jesus até a ressurreição, que você termina em pouco mais de duas semanas. Se procura outra coisa, escolha pela sua pergunta: Gênesis 1 a 12 para o começo da história, os Salmos para oração e dúvida, Tiago para a vida diária, ou Rute e Jonas se tiver pouco tempo.",
    },
    {
      q: "Quanto tempo por dia o plano de trinta dias pede?",
      a: "Cerca de quinze minutos: ler um capítulo, responder à pergunta do dia e escrever duas frases. Cada sétimo dia é de recuperação, então um dia corrido não precisa quebrar o plano.",
    },
    {
      q: "O que faço se pular um dia do plano?",
      a: "Continue de onde parou e use o dia de recuperação no fim da semana. Não volte ao dia 1: quem sempre recomeça nunca passa do primeiro capítulo.",
    },
    {
      q: "Que tradução uso neste plano?",
      a: "Qualquer uma serve; as referências dos versículos seguem a numeração da Bíblia Livre. No BibleLeap você pode ler a Bíblia Livre e, se souber inglês, comparar de vez em quando com a King James Version ou a World English Bible. Onde elas diferem costuma haver uma boa pergunta.",
    },
    {
      q: "Posso fazer o plano com outra pessoa?",
      a: "Sim, e isso ajuda a manter o ritmo. Leiam o mesmo capítulo no mesmo dia e mandem um ao outro as duas frases. Conversar sobre as perguntas em aberto uma vez por semana já basta.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Estudo bíblico: o guia completo",
      description: "O que é estudo bíblico e um plano para aprofundar de verdade um capítulo.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Métodos de estudo bíblico",
      description: "Seis métodos para depois do primeiro mês, cada um com um exemplo.",
    },
    {
      href: "/bijbelboeken/markus",
      label: "O livro de Marcos",
      description: "Contexto e estrutura do livro com que começa o plano.",
    },
    {
      href: "/bijbelboeken/psalmen",
      label: "O livro dos Salmos",
      description: "Contexto dos salmos das semanas três e quatro.",
    },
    {
      href: "/bijbelboeken/filippenzen",
      label: "A carta aos Filipenses",
      description: "Contexto da carta com que o plano termina.",
    },
    {
      href: "/studies",
      label: "Estudos guiados",
      description: "Estude qualquer capítulo passo a passo, de graça.",
    },
  ],
};
