import type { Topic } from "./types";

/** /bijbel-over/gebed - "o que a bíblia diz sobre oração", "como orar segundo a bíblia". */
export const TOPIC_GEBED: Topic = {
  slug: "gebed",
  subject: "a oração",
  label: "Oração",
  group: "god-en-geloof",
  description:
    "O que a Bíblia diz sobre oração? Como Jesus ensinou a orar, o que os Salmos ensinam, se Deus responde toda oração e como começar.",
  summary: "Como Jesus nos ensinou a orar e por que você pode levar tudo a Deus.",
  answer:
    "A Bíblia descreve a oração como falar com Deus, a quem você pode chamar de Pai porque Jesus abriu o caminho. Você pode levar tudo a ele: louvor, gratidão, culpa, perguntas e queixas. Orar não é uma técnica para convencer Deus de alguma coisa. É confiar que ele ouve e sabe melhor do que você.",
  keywords: [
    "o que a bíblia diz sobre oração",
    "o que a bíblia diz sobre orar",
    "como orar segundo a bíblia",
    "versículos sobre oração",
    "significado do pai-nosso",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "bidden-oude-testament",
      heading: "A oração no Antigo Testamento",
      body: [
        "O Antigo Testamento mostra todo tipo de oração. Abraão intercede por Sodoma (Gênesis 18), Moisés pelo povo que adorou o bezerro de ouro, e Neemias faz uma oração rápida antes de responder ao rei (Neemias 2:4). O livro dos Salmos é um livro inteiro de oração, com cânticos de louvor ao lado de lamentos, e com o Salmo 88, que termina sem um raio de luz.",
      ],
      passages: [
        {
          book: "1-samuel",
          chapter: 1,
          verses: "9-18",
          quote: "tenho derramado minha alma diante do SENHOR.",
          text: "Ana ora com tanta angústia que o sacerdote Eli pensa que ela está bêbada. A oração dela não é uma fórmula arrumada, é uma alma que se derrama. Deus a leva a sério e responde.",
        },
        {
          book: "psalmen",
          chapter: 62,
          verses: "8",
          quote: "derramai vosso coração diante dele; Deus é nosso refúgio.",
          text: "Quase as mesmas palavras de Ana. Os Salmos ensinam que com Deus você não precisa ser formal e contido. Lamentos como os Salmos 13 e 22 começam com “até quando?” e “por quê?”, e estão ali, na Bíblia.",
        },
        {
          book: "daniel",
          chapter: 6,
          verses: "10",
          text: "Quando orar é proibido, Daniel vai para casa e se ajoelha, com as janelas abertas voltadas para Jerusalém, três vezes ao dia, “assim como costumava fazer antes”. A oração dele na crise se apoia em um hábito antigo.",
        },
      ],
    },
    {
      id: "jezus-leert-bidden",
      heading: "Jesus nos ensina a orar: o Novo Testamento",
      body: [
        "O próprio Jesus ora muito, muitas vezes sozinho e às vezes a noite toda (Lucas 6:12). Quando os discípulos pedem: “Senhor, ensina-nos a orar” (Lucas 11:1), ele não dá uma teoria, e sim uma oração de exemplo.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 6,
          verses: "5-13",
          quote: "Pai nosso, que estás nos céus, santificado seja o teu nome.",
          text: "O Pai-Nosso começa por Deus: seu nome, seu reino, sua vontade. Só depois vêm o pão de cada dia, o perdão e a proteção. Pouco antes, Jesus alerta contra orar para ser visto e contra repetir palavras sem medida (versículo 7). O que importa são palavras verdadeiras, não muitas palavras.",
        },
        {
          book: "lukas",
          chapter: 18,
          verses: "1-8",
          quote: "o dever de sempre orar, e nunca se cansar.",
          text: "Uma viúva insiste com um juiz injusto até que ele lhe faz justiça. Jesus raciocina do menor para o maior: se até esse juiz ouve, quanto mais Deus.",
        },
        {
          book: "mattheus",
          chapter: 26,
          verses: "36-46",
          quote: "porém, não seja como eu quero, mas sim como tu queres.",
          text: "No Getsêmani, Jesus pergunta com sinceridade se o cálice pode passar dele, e ao mesmo tempo se rende à vontade do Pai. Oração é assim: pedir com franqueza e confiar a Deus o que ele vai fazer.",
        },
        {
          book: "romeinen",
          chapter: 8,
          verses: "26-27",
          quote: "Pois não sabemos orar como se deve, mas o próprio Espírito intercede por nós com gemidos inexprimíveis.",
          text: "Paulo reconhece que nem ele sabe sempre o que pedir. Se faltam palavras a você, isso é um grande consolo: a sua oração não depende de quão bem você consegue se expressar.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Orar é um jeito de convencer Deus",
      text: "Deus não é um adversário que você precisa dobrar: “vosso Pai sabe o que necessitais, antes que vós peçais a ele” (Mateus 6:8). Você não ora para informar Deus, mas porque ele quer que você viva com ele e confie nele.",
    },
    {
      title: "Com fé suficiente, você recebe o que pede",
      text: "Orar “em meu nome”, como diz Jesus (João 14:13), não é uma fórmula para o fim da oração. Significa orar em sintonia com quem ele é. Paulo pediu três vezes para ser livre do “espinho na carne” e recebeu outra resposta: “Minha graça te basta” (2 Coríntios 12:9). Um “não” não quer dizer que você não creu o bastante.",
    },
    {
      title: "Existe um jeito certo de orar",
      text: "Na Bíblia se ora em pé, de joelhos e deitado, em voz alta e em silêncio, por muito tempo e em uma única frase. A posição, a hora e o lugar são livres; o que conta é um coração sincero.",
    },
  ],
  practiceHeading: "Como começar a orar?",
  practice: [
    {
      title: "Use o Pai-Nosso como guia",
      text: "Tome cada frase como um assunto: o nome de Deus, seu reino e sua vontade, o que você precisa hoje, o perdão, a proteção. Complete com as suas próprias palavras.",
    },
    {
      title: "Ore os Salmos",
      text: "Leia um salmo e faça dele a sua oração. Ele dá palavras para o que você não consegue dizer, inclusive a queixa e a dúvida.",
    },
    {
      title: "Escolha um horário fixo",
      text: "Daniel orava em horários fixos. Um momento certo, no café da manhã ou antes de dormir, faz da oração um hábito em vez de um último recurso.",
    },
    {
      title: "Anote seus motivos",
      text: "Escreva pelo que você ora e quando. Olhando para trás, muitas vezes você vai ver como Deus respondeu, às vezes de um jeito diferente do que pediu.",
    },
  ],
  faqs: [
    {
      q: "Como se deve orar segundo a Bíblia?",
      a: "Não há uma fórmula fixa. Jesus deu o Pai-Nosso como exemplo: comece por Deus e depois leve a ele suas necessidades, sua culpa e suas preocupações. Paulo acrescenta: “com ações de gratidão” (Filipenses 4:6). A sinceridade importa mais que palavras bonitas.",
    },
    {
      q: "Para que orar se Deus já sabe tudo?",
      a: "Porque orar não é passar informação, é relacionamento. Jesus diz justamente que o Pai sabe do que você precisa, e em seguida ensina o Pai-Nosso (Mateus 6:8-9). Deus escolhe agir por meio da oração: “A oração de um justo muito pode efetuar” (Tiago 5:16).",
    },
    {
      q: "Deus responde todas as orações?",
      a: "Deus ouve toda oração de quem o invoca, mas nem sempre responde como a pessoa pede. Às vezes a resposta é sim, às vezes não, às vezes espere. O próprio Jesus não recebeu a saída que pediu no Getsêmani. A Bíblia promete que Deus dá coisas boas (Mateus 7:11), não que realize todos os desejos.",
    },
    {
      q: "Pode reclamar ou ficar com raiva ao orar?",
      a: "Sim. Muitos salmos são lamentos, e Jó e Jeremias também derramam diante de Deus a sua raiva e a sua dor. A diferença em relação a murmurar sobre Deus é que você diz isso a ele: queixar-se em oração é uma forma de confiança.",
    },
  ],
  relatedTopics: ["dankbaarheid", "twijfel", "zorgen"],
  related: [
    {
      href: "/studies/bergrede",
      label: "Estudo: O Sermão do Monte",
      description: "Seis lições sobre Mateus 5 a 7, incluindo o Pai-Nosso.",
    },
    {
      href: "/studies/psalmen",
      label: "Estudo: Salmos - orar com as palavras de Deus",
      description: "Cinco salmos, do lamento ao louvor.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Estudo bíblico para iniciantes",
      description: "Como ler a Bíblia e orar pode virar um hábito diário.",
    },
  ],
};
