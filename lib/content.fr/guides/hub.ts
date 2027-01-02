import type { Guide } from "../../content/guides/types";

/** /bijbelstudie - the pillar page for the head term. */
export const GUIDE_HUB: Guide = {
  slug: "",
  path: "/bijbelstudie",
  metadataKey: "guideHub",
  h1: "Étude biblique : le guide complet",
  intro:
    "Ce qu’est l’étude biblique, en quoi elle diffère de la lecture, quelles méthodes existent et comment commencer aujourd’hui, sans prérequis ni formation en théologie.",
  datePublished: "2026-08-21",
  dateModified: "2026-12-30",
  readingMinutes: 12,
  sections: [
    {
      id: "wat-is-bijbelstudie",
      heading: "Qu’est-ce que l’étude biblique ?",
      body: [
        "Étudier la Bible, c’est examiner attentivement un passage pour comprendre ce qui est écrit, ce que cela voulait dire pour ses premiers auditeurs et ce que cela signifie aujourd’hui. La différence avec la lecture tient au rythme et aux questions. En lisant, tu parcours le texte ; en étudiant, tu t’arrêtes, tu reviens en arrière, tu compares et tu notes ce que tu trouves.",
        "Cela paraît plus lourd que ça ne l’est. L’étude biblique ne demande ni formation en théologie ni connaissance de l’hébreu ou du grec. Elle demande surtout du temps, une méthode stable et la disposition à laisser le texte corriger ta première impression.",
        "Les trois temps classiques, repris par presque toutes les méthodes : d’abord observer (qu’est-ce qui est écrit ?), puis interpréter (qu’est-ce que cela veut dire ?), enfin appliquer (qu’est-ce que j’en fais ?). L’ordre compte. Qui commence par la troisième étape lit sa propre situation dans le texte et n’entend que ce qu’il pensait déjà.",
      ],
      callout:
        "Lire la Bible te la fait parcourir. L’étudier lui permet de te contredire.",
    },
    {
      id: "verschil-lezen-studeren",
      heading: "Lecture ou étude : que choisir ?",
      body: [
        "Les deux sont nécessaires et ne font pas la même chose. La lecture suivie donne la vue d’ensemble : tu vois le fil qui va de la Genèse à l’Apocalypse et les livres qui se répondent. L’étude donne la profondeur : tu vois pourquoi un auteur choisit ce mot-là et ce que le contexte préparait déjà trois chapitres plus tôt.",
        "Pour la plupart des gens, un bon équilibre consiste à lire en continu pour la vue d’ensemble et à creuser vraiment un passage par semaine. Tu ne perds pas le tout de vue, et tu touches tout de même le fond quelque part.",
      ],
      list: [
        {
          title: "Choisis la lecture suivie si",
          text: "la grande ligne te manque encore, tu n’as jamais lu tel livre, ou tu remarques que tu reviens toujours aux mêmes chapitres familiers.",
        },
        {
          title: "Choisis l’étude si",
          text: "tu tombes sur un passage que tu ne comprends pas, une question te travaille, ou tu connais un texte si bien que tu ne l’entends plus.",
        },
      ],
    },
    {
      id: "methoden",
      heading: "Les six méthodes en un coup d’œil",
      body: [
        "Il n’y a pas une seule bonne façon. Il existe des méthodes éprouvées depuis des générations, qui répondent chacune à un autre type de question. Ton choix dépend de ce que tu veux savoir.",
      ],
      list: [
        {
          title: "Étude inductive",
          text: "Observer, interpréter, appliquer, dans cet ordre, sur un passage. La méthode la plus sûre pour qui craint de faire dire au texte son propre avis.",
        },
        {
          title: "Analyse verset par verset",
          text: "Éplucher un verset ou un court passage mot à mot. Lent, et donc efficace pour les textes denses comme les lettres de Paul.",
        },
        {
          title: "Étude thématique",
          text: "Suivre un sujet (la prière, le pardon, la justice) à travers toute la Bible. Donne vite une image large, avec le plus grand risque de ne retenir que ce qui arrange.",
        },
        {
          title: "Étude biographique",
          text: "Suivre la vie d’une personne : Abraham, Ruth, David, Pierre. Concret, narratif et facile à tenir.",
        },
        {
          title: "Étude d’un livre",
          text: "Un livre de la Bible du début à la fin, en suivant sa structure et son but. La méthode la plus complète et la plus longue.",
        },
        {
          title: "Étude de mot",
          text: "Suivre un mot hébreu ou grec à travers les Écritures. Demande des outils, mais apporte souvent le plus par heure investie.",
        },
      ],
      callout:
        "Chaque méthode est détaillée avec un exemple sur la page consacrée aux méthodes d’étude biblique.",
    },
    {
      id: "hulpmiddelen",
      heading: "De quels outils as-tu besoin ?",
      body: [
        "Au fond, il faut trois choses : une bonne traduction, de quoi écrire et du temps. Tout le reste est un plus, pas une condition.",
        "Chacun des outils suivants permet toutefois de répondre à un type précis de question. Presque tous sont aujourd’hui disponibles gratuitement en ligne, ce qui n’était pas le cas il y a quinze ans.",
      ],
      list: [
        {
          title: "Plusieurs traductions",
          text: "Deux traductions côte à côte montrent aussitôt où les traducteurs ont dû choisir. C’est souvent là que se trouve la question intéressante.",
        },
        {
          title: "Un commentaire biblique",
          text: "Quelqu’un qui étudie le passage depuis des années te dit ce que tu ne pouvais pas savoir seul : contexte historique, parallèles, traditions d’interprétation.",
        },
        {
          title: "Le texte original",
          text: "Le mot hébreu ou grec sous la traduction, aligné avec le texte français. Inutile de connaître la langue pour voir qu’un même mot français peut traduire deux originaux différents.",
        },
        {
          title: "Une concordance ou une recherche",
          text: "Indispensable pour l’étude thématique et l’étude de mot : où ce mot revient-il ?",
        },
        {
          title: "Des notes",
          text: "Ce que tu n’écris pas est perdu au bout de deux semaines. Des notes consultables par chapitre font de ta propre étude, après un an, un outil à part entière.",
        },
      ],
    },
    {
      id: "bijbelstudie-app",
      heading: "Étudier la Bible avec l’application BibleLeap",
      body: [
        "BibleLeap réunit ces outils : plusieurs traductions, les références croisées pour chaque verset, le texte original hébreu et grec mot à mot sous le texte, et des notes qui restent attachées au chapitre. Tu l’utilises dans le navigateur sur bibleleap.app ou dans l’application pour iPhone, iPad et Android, avec la même progression sur chaque appareil.",
        "Si tu préfères ne pas choisir toi-même un passage, suis une étude guidée. Chaque leçon compte six étapes fixes : introduction et contexte biblique, lecture, pour aller plus loin, quiz et mise en pratique. La formule gratuite comprend la lecture de la Bible et les études guidées ; le texte original complet et toutes les références croisées font partie de Pro.",
      ],
    },
    {
      id: "stappenplan",
      heading: "Une marche à suivre pour ta première étude",
      body: [
        "Si tu veux commencer aujourd’hui sans savoir par où : prends Marc 1. Court, rapide, et en une demi-heure tu as quelque chose entre les mains.",
      ],
      steps: [
        {
          title: "Lis tout le chapitre d’une traite",
          text: "Sans stylo, sans commentaire. Juste pour entendre ce qui est dit et comment cela avance.",
        },
        {
          title: "Relis et note ce qui frappe",
          text: "Répétitions, contrastes, noms, lieux, indications de temps, mots que tu ne comprends pas. Pas encore de conclusions.",
        },
        {
          title: "Pose des questions sur tes notes",
          text: "Pourquoi est-ce écrit ici ? Qu’est-ce qui précède ? Pour qui était-ce écrit ? Note les questions, même celles auxquelles tu ne sais pas répondre.",
        },
        {
          title: "Cherche des réponses",
          text: "Compare une deuxième traduction, lis un commentaire sur les versets où tu bloques et regarde où le même mot revient.",
        },
        {
          title: "Résume en une phrase",
          text: "De quoi parle ce passage ? Si tu n’arrives pas à le dire en une phrase, ce n’est pas encore net.",
        },
        {
          title: "Note une application concrète",
          text: "Pas « je dois faire plus confiance », mais quelque chose dont tu pourras vérifier dans une semaine si c’est fait.",
        },
      ],
    },
    {
      id: "valkuilen",
      heading: "Cinq pièges",
      body: [
        "La plupart des erreurs dans l’étude biblique n’ont rien d’exotique. Presque tout le monde les commet, et un peu d’attention permet de les éviter.",
      ],
      list: [
        {
          title: "Sortir un verset de son contexte",
          text: "Un texte ne signifie jamais ce qu’il ne peut pas signifier dans son contexte. Lis toujours au moins le paragraphe qui l’entoure.",
        },
        {
          title: "Commencer par l’application",
          text: "Qui décide d’abord de la leçon à tirer la trouve à coup sûr. L’observation vient en premier.",
        },
        {
          title: "Lire une promesse là où il y a un récit",
          text: "La Bible décrit beaucoup de choses qu’elle ne prescrit pas. Que David ait fait quelque chose ne veut pas dire que c’est approuvé.",
        },
        {
          title: "Ne lire que ce qui te confirme",
          text: "Dans une étude thématique, il est tentant de sauter les textes qui ne cadrent pas. Ce sont justement les plus intéressants.",
        },
        {
          title: "Ne jamais consulter personne",
          text: "Il est peu probable que tu sois la première personne en deux mille ans à voir quelque chose. Consulter un commentaire ou un groupe n’est pas un aveu de faiblesse.",
        },
      ],
    },
    {
      id: "alleen-of-samen",
      heading: "Seul ou en groupe ?",
      body: [
        "L’étude personnelle et l’étude en groupe se corrigent l’une l’autre. Seul, tu vas plus profond et à ton rythme. En groupe, tu découvres ce que tu avais manqué et tu dois formuler à voix haute ce que tu penses, ce qui montre souvent si tu as vraiment compris.",
        "Pour un groupe, le mieux est généralement que chacun prépare le même passage chez soi et que la rencontre porte sur les questions soulevées. Une rencontre où une personne explique et les autres écoutent, c’est un sermon avec des chaises en cercle.",
      ],
    },
  ],
  faqs: [
    {
      q: "Quelle différence entre lire et étudier la Bible ?",
      a: "Lire, c’est parcourir pour avoir la vue d’ensemble ; étudier, c’est s’arrêter sur un passage pour comprendre ce qui est écrit, ce que cela voulait dire et ce que cela signifie aujourd’hui. Les deux se complètent : la lecture suivie pour la grande ligne, et un passage par semaine que l’on creuse vraiment.",
    },
    {
      q: "Faut-il des connaissances en théologie ?",
      a: "Non. Une bonne traduction, de quoi écrire et une méthode stable suffisent pour commencer. Des outils comme les commentaires et le texte original permettent de répondre à certaines questions, mais ne sont pas nécessaires au départ.",
    },
    {
      q: "Quelle traduction choisir pour étudier la Bible ?",
      a: "Pour étudier, mieux vaut comparer deux traductions que d’en désigner une seule « meilleure ». Une traduction proche du texte, comme la Louis Segond 1910 ou la Darby, laisse voir la structure de l’original ; une traduction plus fluide aide à suivre le mouvement. C’est là où elles diffèrent que se trouve souvent la question intéressante.",
    },
    {
      q: "Combien de temps prend une étude biblique ?",
      a: "Une étude utile d’un chapitre prend environ trente à soixante minutes. Vingt minutes, trois fois par semaine, rapportent plus sur un an qu’une longue séance abandonnée au bout de trois semaines.",
    },
    {
      q: "Par où commencer si je n’ai jamais étudié la Bible ?",
      a: "Par un évangile, Marc par exemple : le plus court, qui se lit vite. Ne commence pas par le Lévitique ou l’Apocalypse. Le guide pour débutants en fait un plan de lecture de trente jours, avec un chapitre et une question par jour.",
    },
  ],
  related: [
    {
      href: "/",
      label: "BibleLeap : en ligne et dans l’application",
      description: "La plateforme et l’application d’étude biblique, avec texte original et études guidées.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Méthodes d’étude biblique",
      description: "Six méthodes détaillées, chacune avec un exemple concret.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Étude biblique pour débutants",
      description: "Par où commencer, et un plan de trente jours avec une question par jour.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Étude biblique en ligne",
      description: "Ce que le numérique fait mieux que le papier, et ce qu’il ne fait pas.",
    },
    {
      href: "/bijbelstudie/gratis",
      label: "Étude biblique gratuite",
      description: "Les ressources gratuites en un coup d’œil.",
    },
    {
      href: "/bijbelstudie/ai-assistent",
      label: "Assistant IA biblique",
      description: "Les questions à poser, et à quoi faire attention.",
    },
    {
      href: "/bijbelboeken",
      label: "Les 66 livres de la Bible dans l’ordre",
      description: "Auteur, époque, thème et structure de chaque livre.",
    },
    {
      href: "/studies",
      label: "Études guidées",
      description: "Des études détaillées sur des personnes, des thèmes et des livres de la Bible.",
    },
    {
      href: "/studies/paulus",
      label: "Étude : Paul",
      description: "Une étude biographique complète : six leçons, de Damas à sa dernière lettre.",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Étude : La foi dans la tempête",
      description: "Quatre passages sur la confiance mis côte à côte : une étude thématique complète.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "La Bible avec explications",
      description: "Commentaire, contexte et texte original à côté du texte, et comment les utiliser.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Étude biblique : questions et réponses",
      description: "Observer, interpréter et appliquer, sur trois passages connus.",
    },
    {
      href: "/bijbel-over",
      label: "Que dit la Bible sur… ?",
      description: "La peur, le pardon, la prière, le deuil et plus : les textes clés par thème.",
    },
  ],
};
