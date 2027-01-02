import type { Topic } from "./types";

/** /bijbel-over/liefde - "wat zegt de bijbel over liefde", "bijbelteksten over liefde". */
export const TOPIC_LIEFDE: Topic = {
  slug: "liefde",
  subject: "l’amour",
  label: "Amour",
  group: "leven-uit-geloof",
  description:
    "Que dit la Bible sur l’amour ? L’amour fidèle de Dieu, le double commandement, 1 Corinthiens 13 dans son contexte et ce que l’amour n’est pas.",
  summary: "L’amour fidèle de Dieu, le grand commandement, et ce que dit vraiment 1 Corinthiens 13.",
  answer:
    "La Bible dit que l’amour commence en Dieu : « Dieu est amour » (1 Jean 4.8), et cet amour se voit le plus clairement en Jésus, qui a donné sa vie pour des gens qui ne le cherchaient pas. Dans la Bible, l’amour est moins un sentiment qu’un choix et un acte : aimer Dieu de tout ce que tu as et ton prochain comme toi-même, jusqu’à ton ennemi.",
  keywords: [
    "que dit la bible sur l’amour",
    "versets sur l’amour",
    "l’amour dans la bible",
    "dieu est amour",
    "1 corinthiens 13",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "trouwe-liefde",
      heading: "L’amour fidèle de Dieu dans l’Ancien Testament",
      body: [
        "L’Ancien Testament a un mot très riche pour l’amour de Dieu : hésèd, souvent traduit par « bonté » ou « miséricorde ». C’est un amour fidèle à son alliance, même quand l’autre est infidèle. Le livre d’Osée le montre de façon poignante : le prophète doit reprendre sa femme infidèle, image de Dieu qui ne lâche pas son peuple.",
      ],
      passages: [
        {
          book: "deuteronomium",
          chapter: 6,
          verses: "4-5",
          quote: "Tu aimeras l’Eternel, ton Dieu, de tout ton coeur, de toute ton âme et de toute ta force.",
          text: "Les Israélites récitaient chaque jour ces mots, le Shema. L’amour pour Dieu n’est pas ici un vague sentiment, mais le don de toute l’existence. Jésus l’appellera « le premier et le plus grand commandement » (Matthieu 22.38).",
        },
        {
          book: "leviticus",
          chapter: 19,
          verses: "9-18",
          quote: "Tu aimeras ton prochain comme toi-même. Je suis l’Eternel.",
          text: "Le deuxième grand commandement se trouve au milieu d’un chapitre plein de règles concrètes : laisser le coin de son champ aux pauvres, ne pas retenir le salaire, ne pas garder rancune. Le verset 34 l’étend à l’étranger. Dans la Bible, l’amour du prochain est très concret.",
        },
        {
          book: "hosea",
          chapter: 11,
          verses: "1-9",
          text: "Dieu décrit Israël comme un enfant à qui il a appris à marcher. Malgré l’infidélité du peuple, il s’écrie : « Que ferai-je de toi, Éphraïm ? » L’amour de Dieu n’est pas une molle indulgence, mais un amour qui continue de lutter pour l’autre.",
        },
      ],
    },
    {
      id: "liefde-nieuwe-testament",
      heading: "L’amour dans le Nouveau Testament",
      body: [
        "Le Nouveau Testament emploie surtout le grec agapè pour l’amour de Dieu et pour l’amour que les chrétiens se doivent. Le point de départ est toujours le même : Dieu a aimé le premier.",
      ],
      passages: [
        {
          book: "johannes",
          chapter: 3,
          verses: "16",
          quote: "Car Dieu a tant aimé le monde qu’il a donné son Fils unique",
          text: "« Tant » ne dit pas seulement la grandeur, mais aussi la manière : l’amour de Dieu se voit dans ce qu’il a donné. Chez Jean, le « monde » désigne l’humanité qui s’est détournée de Dieu, et c’est elle justement qu’il aime.",
        },
        {
          book: "romeinen",
          chapter: 5,
          verses: "6-8",
          quote: "Mais Dieu prouve son amour envers nous, en ce que, lorsque nous étions encore des pécheurs, Christ est mort pour nous.",
          text: "L’amour de Dieu n’est pas une récompense pour qui a une vie bien rangée. Il a pris les devants, quand il n’y avait encore rien à récompenser.",
        },
        {
          book: "mattheus",
          chapter: 5,
          verses: "43-48",
          quote: "Aimez vos ennemis, bénissez ceux qui vous maudissent",
          text: "Jésus va jusqu’au bout : pas seulement ton prochain, ton ennemi aussi. Aimer veut dire ici prier pour quelqu’un et lui faire du bien, comme Dieu fait lever son soleil sur les méchants et sur les bons.",
        },
        {
          book: "1-corinthiers",
          chapter: 13,
          verses: "1-7",
          quote: "La charité est patiente, elle est pleine de bonté ; la charité n’est point envieuse",
          text: "On lit souvent ce chapitre aux mariages, mais Paul l’a écrit à une Église pleine de disputes, de jalousie et de vantardise autour des dons spirituels. Ce n’est pas un poème romantique, mais une correction : sans amour, la piété la plus impressionnante n’est « rien ».",
        },
        {
          book: "1-johannes",
          chapter: 4,
          verses: "7-21",
          quote: "Pour nous, nous l’aimons, parce qu’il nous a aimés le premier.",
          text: "Jean dit aussi qu’on ne peut pas prétendre aimer Dieu tout en haïssant son frère (verset 20). L’amour pour Dieu se voit dans la manière dont on traite les gens.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "L’amour est surtout un sentiment",
      text: "L’amour biblique est une attitude qui se montre par des actes : patience, fidélité, pardon, attention. Les sentiments peuvent suivre, mais un commandement comme « aimez vos ennemis » serait impossible si l’amour n’était qu’un sentiment.",
    },
    {
      title: "Aimer, c’est tout approuver",
      text: "L’amour et la sainteté de Dieu vont ensemble. La charité « ne se réjouit point de l’injustice, mais elle se réjouit de la vérité » (1 Corinthiens 13.6). Un amour vrai peut aussi contredire ou poser une limite.",
    },
    {
      title: "Agapè est l’amour divin, philia seulement l’amitié humaine",
      text: "Cette distinction est populaire dans les prédications, mais elle ne tient pas entièrement. En Jean 21, les deux verbes alternent, et en Jean 5.20 Jean emploie phileō pour l’amour du Père envers le Fils. Ce qui rend un amour biblique n’est pas le mot, mais le contenu : une fidélité qui se donne, à l’exemple de Dieu.",
    },
  ],
  practiceHeading: "Comment montrer de l’amour ?",
  practice: [
    {
      title: "Lis 1 Corinthiens 13 avec ton prénom",
      text: "Dans les versets 4 à 7, remplace « la charité » par ton prénom. Où est-ce que cela sonne faux ? Là se trouve ton prochain pas, et une raison de demander l’aide de Dieu.",
    },
    {
      title: "Rends-le concret",
      text: "Choisis cette semaine une personne et un geste : une visite, un message, une aide pratique. Lévitique 19 montre que l’amour commence par des choses ordinaires.",
    },
    {
      title: "Prie pour quelqu’un qui t’est difficile",
      text: "Jésus relie l’amour des ennemis à la prière pour eux. Il est difficile de continuer à haïr quelqu’un pour qui on prie sincèrement.",
    },
    {
      title: "Commence à la source",
      text: "Lis Romains 5.1-11 ou 1 Jean 4. Aimer n’est pas un exploit qu’on tire de soi-même, mais une réponse à l’amour reçu.",
    },
  ],
  faqs: [
    {
      q: "Quel est le verset le plus connu sur l’amour ?",
      a: "Jean 3.16 sur l’amour de Dieu pour le monde et 1 Corinthiens 13 sur ce qu’est l’amour sont sans doute les plus connus. Puis 1 Jean 4.8, « Dieu est amour », et le double commandement de Matthieu 22.37-40.",
    },
    {
      q: "Que veut dire « Dieu est amour » ?",
      a: "Jean ne dit pas seulement que Dieu aime, mais que l’amour appartient à son être (1 Jean 4.8 et 16). Le Père a aimé le Fils « avant la fondation du monde » (Jean 17.24). L’inverse, « l’amour est Dieu », n’est pas écrit : toute forme d’amour n’est pas divine, mais l’amour de Dieu définit ce qu’est l’amour.",
    },
    {
      q: "Que dit la Bible sur l’amour entre un homme et une femme ?",
      a: "Le Cantique des cantiques chante l’amour entre deux amoureux dans toute sa dimension charnelle, et Genèse 2 et Éphésiens 5 décrivent le mariage comme une alliance de fidélité. Paul demande aux maris d’aimer leur femme comme Christ a aimé l’Église : en se donnant (Éphésiens 5.25).",
    },
  ],
  relatedTopics: ["vergeving", "vriendschap", "genade"],
  related: [
    {
      href: "/bijbelboeken/1-johannes",
      label: "1 Jean",
      description: "La lettre sur l’amour, la vérité et l’assurance de la vie éternelle.",
    },
    {
      href: "/bijbelboeken/1-corinthiers",
      label: "1 Corinthiens",
      description: "Paul à une Église divisée, avec le chapitre sur l’amour.",
    },
    {
      href: "/bijbelboeken/hosea",
      label: "Osée",
      description: "L’amour fidèle de Dieu pour un peuple infidèle.",
    },
    {
      href: "/studies/bergrede",
      label: "Étude : Le Sermon sur la montagne",
      description: "Avec les paroles de Jésus sur l’amour des ennemis.",
    },
  ],
};
