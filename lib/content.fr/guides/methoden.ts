import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/methoden - target: "bijbelstudie methoden", "bijbelstudie methode". */
export const GUIDE_METHODS: Guide = {
  slug: "methoden",
  path: "/bijbelstudie/methoden",
  metadataKey: "guideMethods",
  h1: "Méthodes d’étude biblique : 6 façons éprouvées",
  intro:
    "Six façons d’étudier un passage, chacune avec le moment où l’employer, la marche à suivre et un exemple concret pour commencer dès aujourd’hui.",
  datePublished: "2026-08-21",
  dateModified: "2026-09-23",
  readingMinutes: 14,
  sections: [
    {
      id: "welke-methode",
      heading: "Quelle méthode convient à ta question ?",
      body: [
        "Une méthode n’est pas un rituel, mais un outil. Tu la choisis selon ta question, comme on ne prend pas un tournevis pour un clou. Les six qui suivent couvrent presque tout ce qu’on rencontre dans l’étude de la Bible.",
        "En pratique, la plupart des gens en combinent deux : l’étude d’un livre comme colonne vertébrale, et une étude de mot ou thématique quand une question surgit.",
      ],
      list: [
        { title: "Je ne comprends pas ce passage", text: "Étude inductive ou analyse verset par verset." },
        { title: "Que dit la Bible sur tel sujet ?", text: "Étude thématique." },
        { title: "Qui était vraiment cette personne ?", text: "Étude biographique." },
        { title: "De quoi parle ce livre dans son ensemble ?", text: "Étude d’un livre." },
        { title: "Que veut dire exactement ce mot ?", text: "Étude de mot." },
      ],
    },
    {
      id: "inductief",
      heading: "1. L’étude biblique inductive",
      body: [
        "La méthode inductive est la plus connue et la plus sûre. Elle t’oblige à suivre les trois étapes dans l’ordre : observer, interpréter, appliquer. L’idée est de tirer les conclusions du texte (induction) plutôt que de les y mettre (déduction).",
        "L’observation est l’étape que l’on expédie le plus. Tu notes ce qui est écrit littéralement : qui, quoi, où, quand, les répétitions, les contrastes, les mots de cause et de conséquence comme « c’est pourquoi » et « car », et tout ce qui te frappe sans que tu saches pourquoi. Tu n’interprètes que lorsque tu ne vois plus rien de neuf.",
        "Interpréter, c’est se demander : qu’est-ce que cela voulait dire pour les premiers auditeurs ? C’est là qu’interviennent le contexte et les commentaires. L’application vient vraiment en dernier, et découle de l’interprétation au lieu de la contourner.",
      ],
      steps: [
        { title: "Lis trois fois", text: "Une fois pour le mouvement, une fois avec un stylo, une fois à voix haute. Lire à voix haute fait entendre ce que l’œil saute." },
        { title: "Marque avec méthode", text: "Garde des signes fixes : entourer les mots répétés, souligner les contrastes, noter en marge les indications de temps." },
        { title: "Écris cinq questions", text: "De préférence des questions auxquelles tu ne sais pas encore répondre." },
        { title: "Cherche le contexte", text: "Qu’est-ce qui précède, qu’est-ce qui suit, et où ce passage se situe-t-il dans le livre ?" },
        { title: "Formule l’essentiel", text: "Une phrase. S’il en faut deux, tu n’y es pas encore." },
        { title: "Une application", text: "Assez concrète pour que tu puisses vérifier dans une semaine si c’est fait." },
      ],
      callout:
        "Un exemple pour t’exercer : Philippiens 2.1-11. En observant, relève chaque mot qui indique une conséquence, ainsi que le mouvement vers le bas puis vers le haut dans l’hymne.",
    },
    {
      id: "verzenanalyse",
      heading: "2. L’analyse verset par verset",
      body: [
        "Elle va une couche plus loin que la méthode inductive : tu prends un verset ou un court passage et tu l’épluches mot à mot. Elle convient très bien aux textes denses, comme les lettres de Paul, le prologue de Jean ou les béatitudes, où trois idées s’empilent dans une phrase.",
        "Le cœur, c’est de démonter la phrase. Quelle est la proposition principale ? Quelles subordonnées s’y rattachent, et que font-elles : cause, but, conséquence, condition, temps ? Qui dessine la structure de Romains 8.1 voit aussitôt où porte le poids.",
      ],
      steps: [
        { title: "Recopie le verset", text: "À la main. Cela force à lire lentement et tu remarques des mots que tu avais sautés." },
        { title: "Découpe en propositions", text: "Mets chaque subordonnée sur une ligne, en retrait sous la principale à laquelle elle se rattache." },
        { title: "Nomme les mots de liaison", text: "« Car », « afin que », « de sorte que », « bien que », « parce que » : chacun oriente le sens de ce qui suit." },
        { title: "Définis les mots clés", text: "Que veut dire ce mot ici, vu la façon dont le même auteur l’emploie ailleurs ?" },
        { title: "Reformule", text: "Écris le verset avec tes propres mots, plus longuement que l’original. Là où tu bloques, quelque chose n’est pas encore compris." },
      ],
      callout:
        "Exemple : Éphésiens 2.8-10. Sépare les précisions introduites par une négation et regarde où le verset 10 emmène le raisonnement ailleurs que là où tu l’attendais.",
    },
    {
      id: "thematisch",
      heading: "3. L’étude thématique",
      body: [
        "Dans une étude thématique, tu suis un sujet à travers les Écritures : la prière, le pardon, la justice, l’argent, la souffrance, l’hospitalité. C’est la manière la plus rapide d’obtenir une vue large, et la plus risquée. Qui cherche trouve toujours, et il est tentant de sauter les textes qui ne cadrent pas.",
        "La protection est simple : rassemble d’abord tous les passages pertinents avant de conclure, et note expressément ceux qui contredisent ton idée. Ce sont les plus intéressants.",
        "Observe aussi l’évolution. Un thème peut se présenter autrement dans l’Ancien Testament que dans le Nouveau. Ce n’est généralement pas une contradiction, mais une ligne qui va quelque part.",
      ],
      steps: [
        { title: "Délimite le thème", text: "« La prière », c’est trop vaste. « Ce que le Nouveau Testament enseigne sur la persévérance dans la prière » est faisable." },
        { title: "Rassemble les textes", text: "Cherche plusieurs mots, pas seulement le plus évident. Pour la prière aussi : crier, supplier, invoquer, intercéder." },
        { title: "Regroupe", text: "Mets ensemble les passages qui disent la même chose, et à part les exceptions." },
        { title: "Lis chacun dans son contexte", text: "Pas un verset isolé, mais le paragraphe qui l’entoure. C’est ici que tombe la moitié des prétendus textes à l’appui." },
        { title: "Écris la conclusion et la tension", text: "Qu’est-ce qui est clair, et qu’est-ce qui reste une question ?" },
      ],
      callout:
        "Exemple : le thème de l’étranger, de Lévitique 19.34 à Éphésiens 2 en passant par Ruth et Jonas. Observe ce qu’ajoute chaque étape.",
    },
    {
      id: "biografisch",
      heading: "4. L’étude biographique",
      body: [
        "Dans une étude biographique, tu suis une personne : Abraham, Joseph, Ruth, David, Pierre, Paul. C’est la méthode la plus accessible, parce qu’un récit se retient mieux qu’un raisonnement, et la chronologie est déjà là.",
        "Le risque est le moralisme : réduire le récit à « sois comme Daniel » ou « ne sois pas comme Saül ». La plupart des personnages bibliques sont trop complexes pour cela. David est à la fois l’homme selon le cœur de Dieu et celui qui a fait tuer Urie, et le récit ne présente pas les deux comme des chapitres séparés.",
        "Une meilleure question que « que puis-je apprendre de lui ? » : que fait Dieu dans cette vie, et où cela coince-t-il ? La personne reste alors humaine et le récit ne s’aplatit pas.",
      ],
      steps: [
        { title: "Rassemble tous les passages", text: "Aussi les rappels ailleurs : Hébreux 11 et les lettres ajoutent souvent quelque chose." },
        { title: "Trace une chronologie", text: "Les événements dans l’ordre, avec l’âge et le lieu quand on les connaît." },
        { title: "Repère les tournants", text: "Où cette vie change-t-elle de direction, et qu’est-ce qui précède ?" },
        { title: "Note les relations", text: "Qui influence cette personne, et qui influence-t-elle ?" },
        { title: "Demande ce que Dieu fait", text: "Pas seulement ce que fait la personne. C’est souvent là le vrai fil du récit." },
      ],
      callout:
        "Exemple : Pierre, de Luc 5 à Jean 21 et Actes 10, en passant par Matthieu 16 et le reniement. Cinq moments, une ligne.",
    },
    {
      id: "boekstudie",
      heading: "5. L’étude d’un livre",
      body: [
        "C’est la méthode la plus complète et la plus longue. Tu prends un livre de la Bible et tu le travailles du début à la fin, en suivant sa structure, son but et la place de chaque passage dans l’ensemble.",
        "Commence toujours par lire le livre d’une traite, quelle que soit sa longueur. Sans cette vue d’ensemble, au chapitre 4 tu ne sais pas où tu es. Pour les livres courts, comme Philippiens, Ruth, Jonas ou Malachie, c’est vite fait ; pour Ésaïe, prévois un après-midi.",
        "Cherche ensuite la structure. Où sont les charnières ? Presque chaque livre en a une ou deux, et qui les trouve comprend le plan. Marc pivote au chapitre 8, Éphésiens en 4.1, Romains au passage du chapitre 12.",
      ],
      steps: [
        { title: "Lis le livre d’une traite", text: "En une fois, sans notes. Seulement pour l’ensemble." },
        { title: "Cherche le contexte", text: "Qui écrit, à qui, pourquoi, et dans quelle situation ? Le livre le dit souvent lui-même." },
        { title: "Fais ton propre plan", text: "Divise le livre en blocs et donne à chacun un titre avec tes mots." },
        { title: "Travaille bloc par bloc", text: "Seulement maintenant les détails, avec toute la structure en tête." },
        { title: "Formule le but", text: "En une phrase : pourquoi ce livre a-t-il été écrit ?" },
      ],
      callout:
        "Un exemple pour commencer petit : Philippiens. Quatre chapitres, une séance et un but clair que tu peux trouver seul.",
    },
    {
      id: "woordstudie",
      heading: "6. L’étude de mot",
      body: [
        "Tu suis un mot hébreu ou grec à travers les Écritures. C’est souvent ce qui apporte le plus par minute, parce qu’on voit aussitôt qu’un même mot français traduit parfois deux originaux différents, et inversement.",
        "Pas besoin de connaître les langues. Un affichage interlinéaire qui aligne le texte original avec la traduction suffit pour voir quel mot se trouve où. À partir de là, tu cherches où le même mot revient.",
        "L’erreur classique est de déduire le sens d’un mot de son origine ou de ses parties. Les mots veulent dire ce qu’ils veulent dire à l’usage, pas ce que suggère leur étymologie. La deuxième erreur est d’entasser tous les sens d’un mot dans un seul passage : en grec aussi, un mot n’a qu’un sens à un endroit donné.",
      ],
      steps: [
        { title: "Choisis un mot dans un verset", text: "De préférence un mot qui porte la phrase, pas un article ou une préposition." },
        { title: "Cherche le mot d’origine", text: "Avec un affichage interlinéaire ou la fonction texte original du verset." },
        { title: "Rassemble les passages", text: "D’abord dans le même livre, puis chez le même auteur, puis plus largement." },
        { title: "Regroupe selon l’usage", text: "Quels sens vois-tu ? Classe les passages par sens." },
        { title: "Choisis le sens qui convient à ton verset", text: "D’après le contexte, pas d’après le plus beau sens." },
      ],
      callout:
        "Exemple : le mot grec derrière « aimer » en Jean 21.15-17. Deux mots différents dans une même conversation, et le débat pour savoir si cela compte est à lui seul une étude instructive.",
    },
    {
      id: "combineren",
      heading: "Combiner les méthodes",
      body: [
        "En pratique, presque tout le monde utilise plus d’une méthode, et c’est bien le but. Une combinaison réaliste pour un an : l’étude d’un livre comme base, une analyse de verset devant un passage dense, une étude de mot quand un terme ne te lâche pas, et une fois par trimestre une étude thématique sur une question de ta propre vie.",
        "Quoi que tu choisisses, garde une chose : écris ce que tu trouves. Une étude biblique sans notes est une lecture qui se surestime.",
      ],
    },
  ],
  faqs: [
    {
      q: "Qu’est-ce que la méthode d’étude biblique inductive ?",
      a: "Elle suit trois étapes : observer (qu’est-ce qui est écrit ?), interpréter (qu’est-ce que cela voulait dire pour les premiers lecteurs ?) et appliquer (qu’est-ce que cela veut dire maintenant ?). L’ordre est essentiel : qui commence par l’application lit sa propre situation dans le texte.",
    },
    {
      q: "Quelle méthode pour débuter ?",
      a: "La méthode inductive sur un court passage narratif. Marc est un bon point de départ : court, rapide et concret. L’étude biographique marche bien aussi, car un récit se retient mieux qu’un raisonnement.",
    },
    {
      q: "Puis-je faire une étude de mot sans connaître le grec ni l’hébreu ?",
      a: "Oui. Un affichage interlinéaire aligne le texte original avec la traduction française, pour voir quel mot d’origine se trouve où. De là, tu cherches où le même mot revient. Connaître la langue enrichit, mais n’est pas une condition.",
    },
    {
      q: "Comment éviter de lire mon propre avis dans le texte ?",
      a: "Termine entièrement l’observation avant d’interpréter, note dans une étude thématique les textes qui contredisent ta conclusion et consulte au moins un commentaire ou une autre personne. Qui n’organise jamais la contradiction trouve toujours ce qu’il pensait déjà.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Étude biblique : le guide complet",
      description: "Retour au guide principal sur l’étude biblique.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Étude biblique pour débutants",
      description: "Un plan de trente jours.",
    },
    {
      href: "/bijbelboeken",
      label: "Les 66 livres de la Bible",
      description: "Choisis un livre pour ta première étude.",
    },
    {
      href: "/studies",
      label: "Études guidées",
      description: "Des études où ces méthodes sont déjà appliquées.",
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
    // The books this guide uses as its worked examples, so a reader who wants
    // to try one lands on the book's own introduction.
    {
      href: "/bijbelboeken/filippenzen",
      label: "Philippiens",
      description: "L’exemple de la méthode inductive et de l’étude d’un livre : quatre chapitres, une séance.",
    },
    {
      href: "/bijbelboeken/efeziers",
      label: "Éphésiens",
      description: "L’exemple de l’analyse verset par verset, avec la charnière en 4.1.",
    },
    {
      href: "/bijbelboeken/ruth",
      label: "Ruth",
      description: "Assez court pour une première étude de livre, et une personne à suivre en biographie.",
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
