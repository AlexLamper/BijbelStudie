import type { Guide } from "../../content/guides/types";

/**
 * /bijbelstudie/vragen-en-antwoorden - target: "bijbelstudie met vragen en
 * antwoorden", "bijbelstudie vragen", "vragen bij bijbelstudie".
 *
 * The worked examples carry the page: questions with real answers, on three
 * passages people actually search for. The section on the guided studies is
 * checked against lib/studyFlow.ts (the six steps), components/study/flow/
 * StepQuiz.tsx (multiple choice, explanation after grading, answering required
 * but not answering correctly), lib/data/study-lessons/types.ts (the
 * Toepassing step and its practices) and lib/studyCompletion.ts (the answer
 * becomes a note).
 *
 * Scripture is quoted from the Statenvertaling only (public domain), sparingly
 * and with a reference. Every other passage is named by reference.
 */
export const GUIDE_QUESTIONS: Guide = {
  slug: "vragen-en-antwoorden",
  path: "/bijbelstudie/vragen-en-antwoorden",
  metadataKey: "guideQuestions",
  h1: "Étude biblique par questions et réponses : trois textes expliqués",
  intro:
    "Quelles questions poser à un passage, dans quel ordre, et à quoi ressemble une bonne réponse, avec Psaume 23, Luc 15 et Jean 3, seul ou en groupe.",
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  readingMinutes: 10,
  sections: [
    {
      id: "waarom-vragen",
      heading: "Pourquoi les questions sont au cœur de l’étude biblique",
      body: [
        "La différence entre lire un chapitre et l’étudier tient surtout aux questions. Qui lit sans question glisse sur le texte et retient ce qu’il savait déjà. Qui lit avec une question doit revenir au texte pour trouver la réponse, et voit alors ce qu’il avait manqué.",
        "Jésus enseignait ainsi. Un docteur de la loi demanda ce qu’il devait faire pour hériter la vie éternelle et reçut deux questions en retour : « Qu’est-il écrit dans la loi ? Qu’y lis-tu ? » (Luc 10.26, Louis Segond 1910). La première renvoie au texte, la seconde au lecteur.",
        "Une question d’étude a une réponse que l’on peut montrer dans le texte : non pas « qu’en penses-tu ? », mais « où David passe-t-il de il à tu ? ». Pour répondre, il faut regarder.",
      ],
    },
    {
      id: "drie-soorten-vragen",
      heading: "Trois sortes de questions : observer, interpréter, appliquer",
      body: [
        "Presque toutes les méthodes d’étude emploient ces trois sortes de questions, dans cet ordre. Qui commence par l’application trouve dans le texte exactement ce qu’il y a mis.",
      ],
      list: [
        {
          title: "Questions d’observation : qu’est-ce qui est écrit ?",
          text: "Qui parle, à qui, où et quand ? Quels mots reviennent, qu’est-ce qui est opposé, où le ton change-t-il ? La réponse se trouve littéralement dans le texte. La plupart des gens sautent cette étape, alors que les plus belles découvertes en viennent.",
        },
        {
          title: "Questions d’interprétation : qu’est-ce que cela veut dire ?",
          text: "Pourquoi est-ce écrit ici ? Qu’est-ce que cela voulait dire pour les premiers auditeurs ? Quel lien avec le contexte et d’autres passages ? Il faut souvent une aide : une introduction au livre, une référence, parfois un commentaire.",
        },
        {
          title: "Questions d’application : qu’est-ce que j’en fais ?",
          text: "Qu’est-ce que j’apprends ici sur Dieu ? Qu’est-ce que cela me demande, cette semaine ? Une bonne question d’application découle de l’interprétation et est assez concrète pour que tu puisses vérifier dans une semaine s’il s’est passé quelque chose.",
        },
      ],
      callout:
        "Une bonne question est ouverte, porte sur une chose à la fois et trouve sa réponse avec le texte ouvert. Évite les questions qui se règlent par oui ou non, et celles qui n’admettent qu’une seule réponse « permise ».",
    },
    {
      id: "psalm-23",
      heading: "Exemple : le Psaume 23",
      body: [
        "Le Psaume 23 est si connu qu’on croit l’entendre avant d’en avoir vu un mot. C’est justement pourquoi il est bon pour s’exercer. Il commence par : « L’Eternel est mon berger : je ne manquerai de rien » (Psaume 23.1, Louis Segond 1910). Lis-le en entier, puis prends ces questions, chacune avec un exemple de réponse.",
      ],
      list: [
        {
          title: "Observer : où change la manière dont David parle de Dieu ?",
          text: "Aux versets 1 à 3, David parle de Dieu : « Il me fait reposer […] Il restaure mon âme ». Au verset 4, au cœur de la vallée de l’ombre de la mort, il s’adresse à lui : « car tu es avec moi ». Au point le plus sombre, le psaume devient prière.",
        },
        {
          title: "Interpréter : qui suit Dieu obtient-il tout ce qu’il veut ?",
          text: "Non. Le verbe hébreu pour « manquer » se trouve aussi en Deutéronome 2.7, où Moïse regarde en arrière sur quarante ans de désert : le peuple n’a manqué de rien. Ces années n’étaient pas faciles, mais Dieu était là et donnait le nécessaire. Le verset 3 va dans le même sens : le berger conduit « à cause de son nom », non selon les désirs de la brebis.",
        },
        {
          title: "Interpréter : que signifie qu’un roi dise cela ?",
          text: "David a été berger avant d’être roi (1 Samuel 16.11), et dans l’Orient ancien les rois étaient appelés les bergers de leur peuple. Quand ce roi dit « L’Eternel est mon berger », il se range parmi les brebis. En Jean 10.11, Jésus reprend ce nom : il est le bon berger qui donne sa vie pour ses brebis, ce que le Psaume 23 ne dit pas encore.",
        },
        {
          title: "Appliquer : où est ta vallée en ce moment ?",
          text: "Le psaume ne promet pas qu’il n’y aura pas de vallée, mais que le berger la traverse avec toi. Une bonne réponse nomme donc quelque chose de concret, une maladie, un souci, une décision, et dit ce que signifie que Dieu est là « avec moi ». « Ça va s’arranger » manque le cœur du psaume : non pas l’issue, mais celui qui est là.",
        },
      ],
    },
    {
      id: "lukas-15",
      heading: "Exemple : Luc 15",
      body: [
        "Luc 15 contient trois paraboles : la brebis perdue, la drachme perdue et le fils prodigue. L’occasion est au verset 2, où les pharisiens et les scribes murmurent : « Cet homme accueille des gens de mauvaise vie, et mange avec eux » (Luc 15.2, Louis Segond 1910).",
      ],
      list: [
        {
          title: "Observer : à qui Jésus raconte-t-il ces paraboles, et qu’est-ce qui revient ?",
          text: "À ceux qui murmurent au verset 2 : « il leur dit cette parabole » (verset 3). Les trois suivent la même ligne : quelque chose se perd, est retrouvé, et il s’ensuit une joie à partager. Remarque les nombres : un sur cent, un sur dix, un sur deux. La perte grandit.",
        },
        {
          title: "Observer : que dit et ne dit pas le plus jeune fils à son père ?",
          text: "Il prépare un discours qui se termine par « traite-moi comme l’un de tes mercenaires » (verset 19). Arrivé chez lui, il ne va pas plus loin que « je ne suis plus digne d’être appelé ton fils » (verset 21). Le père fait alors apporter la plus belle robe, un anneau et des souliers. Le fils est reçu comme un fils avant d’avoir pu demander à être serviteur.",
        },
        {
          title: "Interpréter : pourquoi ne sait-on pas si le fils aîné entre ?",
          text: "Parce qu’il représente ceux qui murmurent au verset 2 : toujours resté auprès du père, et pourtant hors de la fête, fâché de l’accueil fait à un pécheur. Le père sort aussi vers lui (verset 28). La fin ouverte est une invitation aux auditeurs de Jésus. Luc 19.10 résume la raison : « le Fils de l’homme est venu chercher et sauver ce qui était perdu ».",
        },
        {
          title: "Appliquer : ressembles-tu davantage au cadet ou à l’aîné ?",
          text: "Qui va à l’église depuis des années, en lisant honnêtement, se reconnaît souvent plutôt dans l’aîné : fidèle, et un peu indigné quand Dieu est généreux envers quelqu’un qui ne semble pas l’avoir mérité. Une bonne réponse nomme concrètement où tu le vois chez toi, puis relit ce que le père dit à ce fils au verset 31.",
        },
      ],
    },
    {
      id: "johannes-3",
      heading: "Exemple : Jean 3.1-21",
      body: [
        "La conversation avec Nicodème contient le verset le plus connu de la Bible : « Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle » (Jean 3.16, Louis Segond 1910). Comme on le cite souvent seul, il vaut la peine de le replacer dans la conversation.",
      ],
      list: [
        {
          title: "Observer : qui est Nicodème, et quand vient-il ?",
          text: "Un pharisien, « un chef des Juifs » (verset 1), que Jésus appelle « le docteur d’Israël » (verset 10). Il vient de nuit. Plus tard, il prend prudemment la défense de Jésus (7.50-51) et aide à son ensevelissement (19.39). Venu dans l’obscurité, il est à la fin ouvertement près du tombeau.",
        },
        {
          title: "Observer : quel malentendu surgit ?",
          text: "Jésus dit que « si un homme ne naît de nouveau, il ne peut voir le royaume de Dieu » (verset 3) ; Nicodème pense à une seconde naissance naturelle. Le grec anôthen signifie à la fois « de nouveau » et « d’en haut », et Jean l’emploie dans ce second sens en 3.31 et 19.11. Jésus parle d’une naissance qui vient de Dieu.",
        },
        {
          title: "Interpréter : pourquoi Jésus cite-t-il le serpent d’airain (verset 14) ?",
          text: "En Nombres 21, celui qui avait été mordu et regardait le serpent d’airain sur la perche conservait la vie. De même le Fils de l’homme doit être « élevé », sur la croix selon Jean 12.32-33. La comparaison porte sur le regard : le salut ne vient pas de ce qu’on fait, mais du regard vers ce que Dieu a donné. Le verset 16 le redit ensuite sans image.",
        },
        {
          title: "Appliquer : qu’est-ce qui change si le verset 16 est une réponse à Nicodème ?",
          text: "Il est dit à un homme pieux et instruit qui pensait déjà en faire partie. La réponse n’est pas « fais plus d’efforts », mais : la vie est un don de l’amour de Dieu, reçu par la foi. Une application honnête demande sur quoi tu t’appuies : sur ce que tu fais et sais, ou sur ce que Dieu a donné.",
        },
      ],
    },
    {
      id: "alleen-of-in-een-groep",
      heading: "Utiliser les questions, seul ou en groupe",
      body: [
        "Si tu étudies seul, écris tes réponses. Une réponse seulement pensée paraît finie alors qu’elle est encore floue ; sur le papier, tu vois où cela accroche. Réponds aux questions d’observation avant d’ouvrir un commentaire, et pour l’interprétation ne cherche de l’aide qu’après avoir essayé. Cinq à huit questions par passage suffisent.",
        "En groupe, les questions ne servent pas à vérifier qui connaît la réponse, mais à faire entrer chacun dans le texte. Une soirée d’une heure à une heure et demie peut se dérouler ainsi.",
      ],
      steps: [
        {
          title: "Lisez le passage à voix haute",
          text: "Une seule personne, ou une par paragraphe. Chacun a le texte ouvert.",
        },
        {
          title: "Commencez par une question à laquelle tous peuvent répondre",
          text: "Une question d’observation, par exemple : qu’est-ce qui revient dans les trois paraboles ? Ainsi la personne la plus discrète parle aussi dans les dix premières minutes.",
        },
        {
          title: "Laissez du silence",
          text: "Attendre dix secondes après une question semble long, mais c’est le temps de la réflexion.",
        },
        {
          title: "Demandez toujours : où est-ce écrit ?",
          text: "Comme une habitude, pas comme une correction. La discussion reste près du texte, et la personne la plus sûre d’elle ne décide pas seule de l’interprétation.",
        },
        {
          title: "Gardez un quart du temps pour l’application",
          text: "Restez concrets : qu’est-ce que tu feras autrement cette semaine ? Terminez en priant sur ce que le passage a montré.",
        },
      ],
      callout:
        "Qui anime le groupe n’a pas besoin de toutes les réponses. Il faut avoir préparé les questions et oser dire : je ne sais pas, cherchons ensemble.",
    },
    {
      id: "vragen-in-de-studies",
      heading: "Les questions dans les études guidées",
      body: [
        "Sur BibleLeap, chaque leçon d’une étude guidée suit six étapes : introduction, contexte biblique, lecture, pour aller plus loin, quiz et mise en pratique. Les questions suivent l’ordre conseillé ci-dessus : d’abord si tu as compris le passage, ensuite ce que tu en fais.",
      ],
      list: [
        {
          title: "Une question centrale à chaque leçon",
          text: "Elle oriente la lecture. Dans l’étude sur Abraham, pour Genèse 22 : pourquoi Dieu a-t-il demandé cela, et comment cela annonce-t-il Jésus ?",
        },
        {
          title: "Quiz : jouer brièvement avec ce que tu as lu",
          text: "Des questions à choix multiple sur le passage, avec après ta réponse la bonne réponse et une courte explication. Il faut répondre pour terminer la leçon, pas tout réussir. Tous les passages n’ont pas encore de quiz.",
        },
        {
          title: "Mise en pratique : une question personnelle",
          text: "Avec quelques choses concrètes à faire dans la semaine. Ce que tu écris est gardé comme note après la leçon.",
        },
        {
          title: "Des questions d’étude pour chaque livre",
          text: "Sur la page de chacun des 66 livres, à côté de la ligne directrice et des versets clés.",
        },
      ],
      callout:
        "Le Psaume 23 revient dans l’étude sur David. Pour un groupe, le Sermon sur la montagne (six leçons) et les Psaumes (cinq leçons) sont de bonnes premières études : chaque leçon traite un passage complet.",
    },
  ],
  faqs: [
    {
      q: "Quelles sont de bonnes questions pour une étude biblique ?",
      a: "Des questions auxquelles on répond avec le texte ouvert et qui portent sur une chose à la fois. Commence par observer (qui, quoi, où, qu’est-ce qui revient), passe à l’interprétation (pourquoi est-ce écrit ici, qu’est-ce que cela voulait dire alors) et termine par une ou deux questions concrètes d’application.",
    },
    {
      q: "Combien de questions par passage ?",
      a: "Cinq à huit : environ la moitié d’observation, quelques-unes d’interprétation et une ou deux d’application. En groupe, mieux vaut moins de questions et plus de temps pour chacune.",
    },
    {
      q: "Où trouver des questions d’étude biblique avec réponses ?",
      a: "Ce guide développe questions et réponses sur le Psaume 23, Luc 15 et Jean 3. Les pages des 66 livres proposent des questions par livre, et les études guidées ont par leçon une question centrale, un quiz expliqué et une question de mise en pratique.",
    },
    {
      q: "Chaque question a-t-elle une seule bonne réponse ?",
      a: "Les questions d’observation, oui : la réponse est dans le texte. Pour l’interprétation, les commentateurs divergent parfois ; dis-le alors franchement et pèse les arguments. Les questions d’application ont une réponse différente pour chacun, mais une bonne application découle de ce que dit le texte, pas de ce qu’on aimerait y lire.",
    },
  ],
  related: [
    {
      href: "/studies",
      label: "Études guidées",
      description: "Des études avec par leçon une question centrale, un quiz et une question d’application.",
    },
    {
      href: "/studies/david",
      label: "David, selon le cœur de Dieu",
      description: "Sept leçons sur la vie de David, avec le Psaume 23.",
    },
    {
      href: "/studies/abraham",
      label: "La foi d’Abraham",
      description: "Huit leçons, de l’appel à quitter Ur jusqu’au mont Morija.",
    },
    {
      href: "/studies/bergrede",
      label: "Le Sermon sur la montagne",
      description: "Matthieu 5 à 7 en six leçons.",
    },
    {
      href: "/studies/psalmen",
      label: "Psaumes, prier avec les mots de Dieu",
      description: "Cinq psaumes, de la plainte à la louange.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Méthodes d’étude biblique",
      description: "Six méthodes détaillées, chacune avec un exemple concret.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "La Bible avec explications en ligne",
      description: "Comment utiliser un commentaire pour les questions d’interprétation.",
    },
  ],
};
