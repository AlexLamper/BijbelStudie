import type { Guide } from "../../content/guides/types";

/**
 * /bijbelstudie/beginnen - target: "bijbelstudie voor beginners", "hoe begin ik met bijbelstudie".
 *
 * Rewritten 2026-09-23 after Search Console reported it "Gecrawld - momenteel
 * niet geïndexeerd". Four of its six sections restated the hub (/bijbelstudie):
 * the same three things you need, the same six-step first session on Markus 1,
 * the same pitfalls and two of the same FAQs. Google had no reason to index a
 * second page answering the hub's questions.
 *
 * The page now owns what the hub does not do: the reading route. How the Bible
 * is put together, which book fits which question, and a day-by-day plan with a
 * question per day whose answer is in the chapter itself. The study method
 * stays on the hub and /bijbelstudie/methoden; this page links there instead
 * of repeating it. Keep it that way when editing either page.
 */
export const GUIDE_START: Guide = {
  slug: "beginnen",
  path: "/bijbelstudie/beginnen",
  metadataKey: "guideStart",
  h1: "Étude biblique pour débutants : comment commencer",
  intro:
    "Tu n’as jamais étudié la Bible ? Voici un itinéraire, pas de théorie : comment la Bible est faite, quel livre répond à ta question et un plan de trente jours, avec chaque jour un chapitre et une question.",
  datePublished: "2026-08-21",
  dateModified: "2026-09-23",
  readingMinutes: 18,
  sections: [
    {
      id: "zo-zit-de-bijbel-in-elkaar",
      heading: "D’abord : comment la Bible est faite",
      body: [
        "La Bible n’est pas un livre, mais une bibliothèque : 66 livres, écrits sur plus de mille ans, en hébreu, en araméen et en grec. Les Bibles protestantes comptent 39 livres dans l’Ancien Testament et 27 dans le Nouveau ; les éditions catholiques en ont quelques-uns de plus dans l’Ancien.",
        "Savoir dans quel rayon de cette bibliothèque on se trouve change la lecture. On ne lit pas une loi comme un poème, ni une lettre comme un récit. Dans une Bible protestante, les livres sont rangés en six parties, dans cet ordre.",
        "Les chapitres et les versets ne figuraient pas dans le texte d’origine. La division en chapitres date du XIIIe siècle, la numérotation des versets du Nouveau Testament de 1551. Une limite de chapitre tombe donc parfois au milieu d’une idée : en cas de doute, relis les derniers versets du chapitre précédent.",
      ],
      list: [
        {
          title: "La loi : de la Genèse au Deutéronome",
          text: "Les cinq livres de Moïse. Le commencement du monde, les patriarches, la sortie d’Égypte et les lois pour Israël.",
        },
        {
          title: "L’histoire : de Josué à Esther",
          text: "Israël dans le pays promis : les juges, les rois, l’exil à Babylone et le retour.",
        },
        {
          title: "Poésie et sagesse : de Job au Cantique des cantiques",
          text: "Prières, chants et sagesse de vie. C’est ici que se trouvent les Psaumes et les Proverbes.",
        },
        {
          title: "Les prophètes : d’Ésaïe à Malachie",
          text: "Des messages à Israël et aux nations, souvent imagés et en vers.",
        },
        {
          title: "Évangiles et Actes : de Matthieu aux Actes",
          text: "La vie de Jésus, racontée quatre fois sous des angles différents, et la naissance des premières Églises.",
        },
        {
          title: "Lettres et Apocalypse : des Romains à l’Apocalypse",
          text: "Vingt et une lettres à des Églises et à des personnes, puis le livre prophétique de l’Apocalypse.",
        },
      ],
      callout:
        "Une référence comme Marc 4.35-41 signifie : le livre de Marc, chapitre 4, versets 35 à 41. Toutes les références de ce guide sont écrites ainsi.",
    },
    {
      id: "waar-beginnen",
      heading: "Par où commencer ? Choisis selon ta question",
      body: [
        "Pas à la page une. Qui commence à la Genèse et lit à la suite arrive au bout de quelques semaines au Lévitique : des lois sur les sacrifices et la pureté qui demandent beaucoup de contexte. C’est là que la plupart des débutants abandonnent, et cela ne dit rien de leur persévérance.",
        "Choisis donc une entrée qui correspond à ce que tu veux savoir. Le plan de trente jours plus bas commence par Marc, mais si une autre question te parle davantage, tu peux aussi commencer là.",
      ],
      list: [
        {
          title: "Qui est vraiment Jésus ?",
          text: "Marc. Seize chapitres, courts et racontés à vive allure. C’est aussi le livre par lequel commence le plan ci-dessous.",
        },
        {
          title: "Comment commence l’histoire ?",
          text: "Genèse 1 à 12 : la création, la chute, le déluge, la tour de Babel et l’appel d’Abraham. Le reste de la Bible revient sans cesse à ces chapitres.",
        },
        {
          title: "Je cherche des mots pour la prière, le doute ou le chagrin",
          text: "Les Psaumes. Commence par les Psaumes 23, 42 et 139, un à la fois. Un psaume est un poème : lis lentement, de préférence à voix haute.",
        },
        {
          title: "Comment croire dans la vie ordinaire ?",
          text: "Jacques, cinq courts chapitres, ou les Proverbes : 31 chapitres, un pour chaque jour du mois.",
        },
        {
          title: "Comment l’Église a-t-elle commencé ?",
          text: "Les Actes, la suite de l’évangile de Luc. Vingt-huit chapitres sur les premières Églises et les voyages de Paul.",
        },
        {
          title: "J’ai très peu de temps",
          text: "Ruth ou Jonas, quatre chapitres chacun. Lus en une soirée, et de quoi réfléchir pendant des semaines.",
        },
      ],
      callout:
        "Garde le Lévitique, Ézéchiel, Daniel et l’Apocalypse pour plus tard. Ils n’ont pas moins de valeur, mais s’appuient beaucoup sur le reste de la Bible. Après quelques mois, ils se lisent tout autrement.",
    },
    {
      id: "een-dag",
      heading: "Une journée type : un quart d’heure",
      body: [
        "Le plan ci-dessous ne demande pas une heure par jour. Un chapitre, une question, deux phrases. Tu peux commencer par une courte prière pour être attentif ; il te faut seulement une Bible et un cahier.",
        "C’est volontairement plus léger qu’une étude complète. Le premier mois sert à prendre l’habitude et à apprendre à observer ce qui est écrit. Creuser vraiment un chapitre, avec comparaisons et commentaires, vient ensuite : le guide complet de l’étude biblique propose pour cela une démarche plus détaillée.",
      ],
      steps: [
        {
          title: "Lis le chapitre une fois (5 minutes)",
          text: "Sans t’arrêter, comme on lit un récit. Laisse pour l’instant ce que tu ne comprends pas.",
        },
        {
          title: "Réponds à la question du jour (5 minutes)",
          text: "Reviens en arrière dans le chapitre. Les questions sont choisies pour que la réponse soit dans le texte lui-même, pas dans un commentaire.",
        },
        {
          title: "Écris deux phrases (5 minutes)",
          text: "Une phrase : que se passe-t-il, ou qu’est-ce qui est dit ? Une phrase : quelle question reste ? Dans un mois, ces questions ouvertes seront ta meilleure matière d’étude.",
        },
      ],
    },
    {
      id: "dertig-dagen",
      heading: "Le plan : trente jours, jour après jour",
      body: [
        "Quatre semaines avec chacune un jour de rattrapage. Tu lis d’abord l’évangile de Marc, tu passes aux Psaumes la troisième semaine et tu termines par la lettre aux Philippiens : un récit, de la poésie et une lettre, les trois genres que tu rencontreras le plus dans la suite de la Bible.",
        "Si tu manques un jour, reprends où tu en étais et sers-toi du jour de rattrapage. Recommencer au jour 1 est le plus sûr moyen d’arrêter.",
      ],
      steps: [
        {
          title: "Jour 1 - Marc 1",
          text: "Que dit le premier verset sur Jésus, et que montre de lui le reste du chapitre ?",
        },
        {
          title: "Jour 2 - Marc 2",
          text: "De quoi des gens se scandalisent-ils dans ce chapitre, et que répond Jésus à chaque fois ?",
        },
        {
          title: "Jour 3 - Marc 3",
          text: "Qui appartient à Jésus, et qui non ? Regarde ce que fait sa famille au verset 21 et aux versets 31-35.",
        },
        {
          title: "Jour 4 - Marc 4",
          text: "Quelle question les disciples posent-ils à la fin (verset 41), et pourquoi ont-ils encore peur alors que la tempête est passée ?",
        },
        {
          title: "Jour 5 - Marc 5",
          text: "Trois personnes en détresse. Qu’ont-elles en commun, et pourquoi le récit de Jaïrus est-il interrompu à mi-chemin ?",
        },
        {
          title: "Jour 6 - Marc 6",
          text: "Le récit de la mort de Jean-Baptiste se place entre l’envoi et le retour des douze. Pourquoi Marc le mettrait-il là ?",
        },
        {
          title: "Jour 7 - Rattrapage",
          text: "Rattrape un jour manqué ou relis tes notes de la semaine. Quelle question est revenue plus d’une fois ?",
        },
        {
          title: "Jour 8 - Marc 7",
          text: "Selon Jésus, qu’est-ce qui rend l’être humain impur, et qu’est-ce qui ne le rend pas impur (versets 14-23) ?",
        },
        {
          title: "Jour 9 - Marc 8",
          text: "Pierre dit qui est Jésus (verset 29). Pourquoi cela tourne-t-il mal entre eux aussitôt après (versets 31-33) ?",
        },
        {
          title: "Jour 10 - Marc 9",
          text: "Jésus parle de nouveau de ses souffrances (verset 31). De quoi les disciples parlent-ils en chemin (versets 33-34) ?",
        },
        {
          title: "Jour 11 - Marc 10",
          text: "Mets la demande de Jacques et Jean (versets 35-37) à côté de ce que Jésus dit de lui-même au verset 45.",
        },
        {
          title: "Jour 12 - Marc 11",
          text: "Le récit du figuier est coupé en deux, avec le temple au milieu. Que dit l’un sur l’autre ?",
        },
        {
          title: "Jour 13 - Marc 12",
          text: "Quelles questions pose-t-on à Jésus dans ce chapitre, qui les pose et dans quel but ?",
        },
        {
          title: "Jour 14 - Rattrapage",
          text: "Rattrape un jour manqué, ou relis les trois annonces des souffrances : Marc 8.31, 9.31 et 10.33-34. Que font les disciples juste après, à chaque fois ?",
        },
        {
          title: "Jour 15 - Marc 13",
          text: "Le chapitre le plus difficile de Marc. Note ce que tu ne comprends pas, et repère l’appel qui revient à la fin.",
        },
        {
          title: "Jour 16 - Marc 14",
          text: "Mets la promesse de Pierre (versets 29-31) à côté de ce qu’il fait à la fin du chapitre (versets 66-72).",
        },
        {
          title: "Jour 17 - Marc 15",
          text: "Qui dit, dans ce chapitre, qui est Jésus ? Lis le verset 39, puis reviens au premier verset de Marc.",
        },
        {
          title: "Jour 18 - Marc 16",
          text: "Comment les femmes réagissent-elles à ce qu’elles entendent au tombeau (verset 8) ? Certaines éditions signalent aux versets 9-20 que les plus anciens manuscrits s’arrêtent au verset 8.",
        },
        {
          title: "Jour 19 - Psaume 1",
          text: "Quelles sont les deux voies que décrit ce psaume, et avec quelles images ?",
        },
        {
          title: "Jour 20 - Psaume 23",
          text: "À mi-chemin, l’image change : du berger à l’hôte. À quel verset ?",
        },
        {
          title: "Jour 21 - Rattrapage",
          text: "Rattrape un jour manqué, ou regarde en arrière : la poésie ne se lit pas comme un récit. Qu’as-tu fait autrement avec les psaumes qu’avec Marc ?",
        },
        {
          title: "Jour 22 - Psaume 51",
          text: "Lis d’abord le titre du psaume, puis 2 Samuel 12.1-13. Qu’est-ce que David demande à Dieu dans ce psaume ?",
        },
        {
          title: "Jour 23 - Psaume 139",
          text: "Où l’émerveillement du poète devient-il à la fin une prière (versets 23-24) ?",
        },
        {
          title: "Jour 24 - Philippiens 1",
          text: "Paul est prisonnier (verset 13). De quoi se réjouit-il pourtant ?",
        },
        {
          title: "Jour 25 - Philippiens 2",
          text: "Quels exemples Paul propose-t-il à ses lecteurs ? Outre Christ (versets 5-11), regarde aussi Timothée et Épaphrodite.",
        },
        {
          title: "Jour 26 - Philippiens 3",
          text: "Qu’est-ce que Paul comptait autrefois comme un gain (versets 4-6), et pourquoi le regarde-t-il maintenant comme une perte (versets 7-8) ?",
        },
        {
          title: "Jour 27 - Philippiens 4",
          text: "Paul dit qu’il a appris à être content (versets 11-13). Où l’a-t-il appris ?",
        },
        {
          title: "Jour 28 - Rattrapage",
          text: "Dernier rattrapage. Termine ce qui reste, pour commencer les deux derniers jours avec un cahier complet.",
        },
        {
          title: "Jour 29 - Relis tes notes",
          text: "Tout des quatre dernières semaines. Souligne les trois questions qui restent ouvertes.",
        },
        {
          title: "Jour 30 - Choisis ton prochain livre",
          text: "Choisis à partir d’une de ces trois questions. Après Marc, les Actes vont de soi, ou une des entrées de la liste ci-dessus.",
        },
      ],
    },
    {
      id: "eerste-vragen",
      heading: "Les questions que tu rencontreras les premières semaines",
      body: [
        "En lisant Marc et les Psaumes, presque tous les débutants butent sur les mêmes questions. Voici de courtes réponses, pour qu’elles ne te retiennent pas toute une soirée.",
      ],
      list: [
        {
          title: "Pourquoi lit-on « l’Eternel » pour désigner Dieu ?",
          text: "C’est ainsi que la Louis Segond rend le nom propre de Dieu en hébreu, qui revient des milliers de fois dans l’Ancien Testament. Quand elle écrit « Seigneur », il s’agit le plus souvent d’un autre mot hébreu, qui signifie « seigneur ».",
        },
        {
          title: "Qui sont les pharisiens et les scribes ?",
          text: "Les pharisiens étaient un mouvement de Juifs pieux qui voulaient observer la loi jusque dans le détail ; les scribes étaient les spécialistes et interprètes de cette loi. Chez Marc, ils s’opposent souvent à Jésus, mais pas tous : en Marc 12.28-34, Jésus dit à un scribe qu’il n’est pas loin du royaume de Dieu.",
        },
        {
          title: "Pourquoi Jésus demande-t-il si souvent de ne rien dire ?",
          text: "Cela saute aux yeux chez Marc, par exemple en 1.44 et 8.30. Les commentateurs parlent du « secret messianique ». Une explication fréquente : Jésus ne veut pas être connu comme faiseur de miracles ou libérateur politique avant qu’on voie quel Messie il est. Garde la question : à partir du chapitre 8, cela s’éclaire.",
        },
        {
          title: "Que veut dire « le Fils de l’homme » ?",
          text: "C’est le nom que Jésus se donne le plus souvent. L’expression remonte à Daniel 7.13-14, où quelqu’un « de semblable à un fils de l’homme » arrive sur les nuées des cieux et reçoit de Dieu la domination. On y entend aussi simplement « être humain ». Marc 8.31 et 10.45 montrent les deux côtés.",
        },
        {
          title: "Pourquoi les numéros des versets des Psaumes diffèrent-ils parfois d’une Bible à l’autre ?",
          text: "Beaucoup de psaumes ont un titre. Certaines éditions le comptent comme un verset, parfois deux, d’autres commencent à la première ligne du chant ; les numéros diffèrent alors d’un ou deux versets. Quand tu cherches un verset, suis la numérotation de la traduction que tu lis.",
        },
        {
          title: "Que faire d’un texte qui me choque ou que je n’arrive pas à croire ?",
          text: "Note-le et continue. Beaucoup de débutants butent sur un récit dur ou une parole tranchante. Ce n’est pas une raison d’arrêter, mais une bonne question pour plus tard : pour un commentaire, un groupe biblique ou quelqu’un qui a plus d’expérience.",
        },
      ],
    },
    {
      id: "valkuilen-eerste-maand",
      heading: "Les pièges du premier mois",
      body: [
        "Les erreurs des débutants sont rarement dans l’interprétation. Elles sont dans la démarche : trop, trop vite, trop cher. En voici six, faciles à éviter une fois connues.",
      ],
      list: [
        {
          title: "Commencer par un plan d’un an",
          text: "Lire la Bible en un an demande trois à quatre chapitres par jour et t’amène au Lévitique vers février. Pour un premier mois, un chapitre par jour suffit.",
        },
        {
          title: "Recommencer après un jour manqué",
          text: "Qui repart au jour 1 après une semaine manquée lit Marc 1 cinq fois et Marc 16 jamais. Reprends où tu en étais.",
        },
        {
          title: "Chercher aussitôt chaque mot inconnu",
          text: "On n’arrive alors jamais au bout d’un chapitre. Souligne le mot et cherche-en un seul après la lecture.",
        },
        {
          title: "Ne lire que les versets connus",
          text: "Des versets isolés et connus donnent un appui, mais pas de vue d’ensemble. Lire un livre entier montre où ces versets ont leur place et ce qui les entoure.",
        },
        {
          title: "Vouloir tout acheter d’abord",
          text: "Une Bible d’étude, trois commentaires et une nouvelle application, avant d’avoir lu un chapitre. Commence avec une Bible et un cahier, et cherche un outil quand une question le demande.",
        },
        {
          title: "Te comparer aux autres",
          text: "Dans un groupe ou une Église, on dirait que tout le monde sait déjà tout. Ces gens aussi ont commencé par le premier chapitre, et la plupart ont des questions qu’ils ne posent pas à voix haute.",
        },
      ],
    },
    {
      id: "na-dertig-dagen",
      heading: "Après les trente jours",
      body: [
        "Au bout d’un mois, tu as une habitude, un cahier plein de questions et un premier aperçu de trois genres de textes bibliques. Il reste à choisir : continuer à lire, ou creuser.",
      ],
      list: [
        {
          title: "Continuer à lire",
          text: "Les Actes prolongent les évangiles et racontent la suite. Ou lis Luc, un évangile plus développé, pendant que Marc est encore frais : tu verras aussitôt ce que Luc ajoute.",
        },
        {
          title: "Choisir une méthode",
          text: "Pour étudier un passage à fond, choisis une méthode qui convient à ta question : inductive, thématique, biographique ou étude de mot. La page des méthodes d’étude biblique les détaille avec des exemples.",
        },
        {
          title: "Suivre une étude guidée",
          text: "Sur BibleLeap, tu peux étudier chaque chapitre en six étapes : introduction, contexte biblique, lecture, pour aller plus loin, quiz et mise en pratique. C’est gratuit, et ta progression est enregistrée.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Quel livre lire en premier quand on débute ?",
      a: "Marc : seize courts chapitres, du baptême de Jésus à sa résurrection, terminés en un peu plus de deux semaines. Si tu cherches autre chose, choisis selon ta question : Genèse 1 à 12 pour le début de l’histoire, les Psaumes pour la prière et le doute, Jacques pour la vie quotidienne, ou Ruth et Jonas si tu as peu de temps.",
    },
    {
      q: "Combien de temps par jour demande le plan de trente jours ?",
      a: "Environ un quart d’heure : lire un chapitre, répondre à la question du jour et écrire deux phrases. Chaque septième jour sert au rattrapage, une journée chargée ne casse donc pas le plan.",
    },
    {
      q: "Que faire si je manque un jour ?",
      a: "Reprends où tu en étais et sers-toi du jour de rattrapage de la semaine. Ne recommence pas au jour 1 : qui recommence sans cesse ne dépasse jamais le premier chapitre.",
    },
    {
      q: "Quelle traduction utiliser pour ce plan ?",
      a: "Toutes conviennent ; les références suivent la numérotation de la Louis Segond 1910 telle qu’elle s’affiche sur BibleLeap. Si tu lis aussi l’anglais, compare de temps en temps avec la King James Version ou la World English Bible. Les différences cachent souvent une bonne question.",
    },
    {
      q: "Puis-je suivre le plan avec quelqu’un ?",
      a: "Oui, et cela aide à tenir. Lisez le même chapitre le même jour et envoyez-vous vos deux phrases. Discuter ensemble des questions ouvertes une fois par semaine suffit.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Étude biblique : le guide complet",
      description: "Ce qu’est l’étude biblique, et une démarche pour creuser vraiment un chapitre.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Méthodes d’étude biblique",
      description: "Six méthodes pour après le premier mois, chacune avec un exemple.",
    },
    {
      href: "/bijbelboeken/markus",
      label: "Le livre de Marc",
      description: "Contexte et ligne directrice du livre par lequel commence le plan.",
    },
    {
      href: "/bijbelboeken/psalmen",
      label: "Le livre des Psaumes",
      description: "Le contexte des psaumes des semaines trois et quatre.",
    },
    {
      href: "/bijbelboeken/filippenzen",
      label: "La lettre aux Philippiens",
      description: "Le contexte de la lettre par laquelle se termine le plan.",
    },
    {
      href: "/studies",
      label: "Études guidées",
      description: "Étudier chaque chapitre pas à pas, gratuitement.",
    },
  ],
};
