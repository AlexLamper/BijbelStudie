import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, FREE_CROSS_REFS, PRO_AI_DAILY_CAP } from "../../entitlements";

/**
 * /bijbelstudie/bijbel-met-uitleg - target: "bijbel met uitleg online (lezen)",
 * "bijbelverklaring online", "bijbel met commentaar".
 *
 * Every claim about what the site offers is checked against the code:
 * translations in hooks/useBibleData.ts, the free/Pro line in lib/proContent.ts
 * and lib/pricing.ts (PRO_FEATURES), commentary sources in
 * lib/mobileAttribution.ts, the reader tabs in
 * components/study/StudyMaterialsSection.tsx and the grondtekst fields in
 * components/study/OriginalText.tsx. Change those and this copy has to follow.
 *
 * Scripture is quoted from the Statenvertaling only (public domain), sparingly
 * and with a reference. Every other passage is named by reference.
 */
export const GUIDE_EXPLAINED: Guide = {
  slug: "bijbel-met-uitleg",
  path: "/bijbelstudie/bijbel-met-uitleg",
  metadataKey: "guideExplained",
  h1: "La Bible avec explications en ligne : commentaires, contexte, texte original",
  intro:
    "Les sortes d’explications de la Bible, à quoi sert chacune, comment les utiliser sans qu’elles remplacent ta lecture, et ce que tu peux lire ici gratuitement et avec Pro.",
  datePublished: "2026-09-23",
  dateModified: "2026-12-08",
  readingMinutes: 9,
  sections: [
    {
      id: "wat-is-een-bijbel-met-uitleg",
      heading: "Qu’est-ce qu’une Bible avec explications ?",
      body: [
        "C’est le texte biblique accompagné d’une aide pour le comprendre. Sur papier, ce sont deux sortes de livres : la Bible d’étude, avec de courtes notes en bas de page, et le commentaire, un livre à part qui suit le texte chapitre par chapitre et souvent verset par verset.",
        "En ligne, les deux se rejoignent. Le texte est dans un panneau, l’aide sur le même chapitre dans l’autre, et il n’y a plus à passer d’un livre à l’autre. C’est pour cela qu’on cherche une Bible avec explications en ligne : non pour lire autre chose que la Bible, mais pour ne pas rester bloqué en la lisant.",
        "Une distinction mérite d’être gardée. Une traduction essaie de rendre ce qui est écrit ; une explication dit ce que quelqu’un pense que cela signifie. Un traducteur fait aussi des choix, mais un commentaire est d’un autre ordre : c’est le travail d’une personne qui a longuement étudié le texte, avec son savoir, son époque et ses convictions. Cela ne le rend pas moins précieux, mais demande de l’utiliser avec discernement.",
      ],
    },
    {
      id: "soorten-uitleg",
      heading: "Cinq sortes d’explications, et à quoi sert chacune",
      body: [
        "« Une Bible avec explications » peut désigner cinq choses différentes. Chacune répond à un autre type de question, et savoir laquelle il te faut fait gagner du temps.",
      ],
      list: [
        {
          title: "Les notes d’une Bible d’étude",
          text: "De courtes notes sur un verset : le sens d’un terme, la valeur d’un talent, la situation d’un lieu, le texte cité. Idéales pour lever un obstacle sans casser le rythme. La limite, c’est la place : en deux lignes, on ne peut pas peser plusieurs interprétations, on en reçoit donc souvent une seule.",
        },
        {
          title: "Les commentaires verset par verset",
          text: "Une explication suivie d’un livre entier. On y trouve ce qu’une Bible d’étude doit sauter : pourquoi une phrase est construite ainsi, comment le passage a été lu au fil des siècles et ce qu’il signifie pour qui le lit aujourd’hui. Le meilleur outil pour creuser un passage.",
        },
        {
          title: "Les introductions à chaque livre",
          text: "Qui a écrit le livre, quand, à qui, pourquoi, et comment est-il construit ? La forme d’explication la plus sous-estimée. Bien des malentendus ne viennent pas d’un verset difficile, mais de ce que le lecteur ne sait pas où il en est dans le livre.",
        },
        {
          title: "Les références à d’autres passages",
          text: "La plus ancienne forme d’explication : comparer l’Écriture avec l’Écriture. Une référence montre où le même mot, la même image ou la même promesse revient. Souvent la Bible éclaire elle-même un passage difficile, si tu sais où regarder.",
        },
        {
          title: "Le texte original",
          text: "Le mot hébreu ou grec sous la traduction, avec un numéro qui permet de suivre le même mot dans toute la Bible. Sans connaître la langue, tu vois que deux mots français différents traduisent le même original, ou l’inverse.",
        },
      ],
    },
    {
      id: "soorten-commentaren",
      heading: "Tous les commentaires ne font pas la même chose",
      body: [
        "Parmi les commentaires, une autre distinction décide s’ils t’aident ou t’agacent. En gros, il y a les commentaires d’édification, qui expliquent le texte en vue de la foi et de la vie, et les commentaires exégétiques, qui demandent surtout ce qui est écrit et pourquoi : grammaire, contexte, cohérence.",
        "Matthew Henry est l’exemple le plus connu de la première sorte : chaleureux, narratif et toujours tourné vers l’application. Les commentaires exégétiques modernes appartiennent à la seconde, avec beaucoup d’attention au texte original. Jean Calvin combine les deux : précis avec le texte, et sans jamais perdre de vue le lecteur.",
        "Garde deux choses en tête avec tout commentaire. Il est de son temps : qui écrivait au XVIIe ou au XIXe siècle ignorait les découvertes archéologiques ultérieures. Et chaque commentateur se situe dans une tradition. Ce n’est pas un problème, tant que tu sais laquelle.",
      ],
      callout:
        "Pour un passage important, lis deux commentaires de sortes différentes. Là où ils s’accordent, tu es en terrain solide. Là où ils divergent se trouve souvent la question qui fait avancer ton étude.",
    },
    {
      id: "eerst-zelf-lezen",
      heading: "Lire avec une aide sans sauter ta propre lecture",
      body: [
        "Le plus grand risque d’une Bible avec explications n’est pas que l’explication soit fausse, mais que tu la lises trop tôt. Qui ouvre d’abord le commentaire lit ensuite le texte avec les lunettes de son auteur et ne voit plus que ce qu’il a vu. Tes propres questions ne remontent jamais.",
        "Les Béréens, en Actes 17, sont loués parce qu’ils ne reprenaient pas sans examen l’enseignement de Paul : « ils examinaient chaque jour les Ecritures, pour voir si ce qu’on leur disait était exact » (Actes 17.11, Louis Segond 1910). Lis toute explication avec cette attitude, même une bonne. Ces six étapes y aident.",
      ],
      steps: [
        {
          title: "Lis le passage deux fois sans aide",
          text: "Une fois pour le mouvement d’ensemble, une fois lentement. Note ce qui te frappe, même sans savoir pourquoi.",
        },
        {
          title: "Écris tes questions",
          text: "Quel mot est étrange, quel enchaînement surprend, qu’est-ce que tu ne comprends pas ? Trois questions suffisent. C’est l’étape qui fait la différence : tu liras ensuite le commentaire avec un but.",
        },
        {
          title: "Lis l’introduction du livre",
          text: "Une fois par livre, pas à chaque chapitre. Savoir à qui Paul écrit et pourquoi, c’est déjà la moitié de l’explication.",
        },
        {
          title: "Ouvre un commentaire, avec un but",
          text: "Cherche la réponse à tes questions. Lis aussi le reste, mais garde tes questions à côté : à quoi répond le commentaire, et qu’est-ce qu’il saute ?",
        },
        {
          title: "Vérifie l’explication dans le texte",
          text: "Pour chaque affirmation, demande : où est-ce écrit ? Une explication que tu ne retrouves pas dans le passage est un avis, pas une explication.",
        },
        {
          title: "Écris une phrase",
          text: "Qu’est-ce que tu vois maintenant que tu ne voyais pas ? Voilà ce que l’explication t’a apporté, et ce dont tu te souviendras la semaine prochaine.",
        },
      ],
      callout:
        "Règle simple : d’abord le texte, puis tes questions, l’explication en dernier. Qui inverse l’ordre apprend ce que pense le commentateur, pas ce qui est écrit.",
    },
    {
      id: "voorbeeld-johannes-1",
      heading: "Un exemple : Jean 1.1 en cinq couches",
      body: [
        "La façon dont les aides se complètent se voit le mieux sur un verset. La Louis Segond 1910 traduit ainsi Jean 1.1 : « Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu. »",
      ],
      list: [
        {
          title: "Lire soi-même",
          text: "« La Parole » revient trois fois, et la phrase monte comme un escalier : la Parole était là, elle était avec Dieu, elle était Dieu. Ta question : pourquoi Jean appelle-t-il Jésus « la Parole », et pourquoi ne commence-t-il pas par la naissance, comme Matthieu et Luc ?",
        },
        {
          title: "Les références",
          text: "Les premiers mots sont ceux de Genèse 1.1 : Jean commence son évangile là où commence la Bible. En Genèse 1, Dieu crée en parlant, ce que le Psaume 33.6 résume : « Les cieux ont été faits par la parole de l’Eternel ».",
        },
        {
          title: "Le texte original",
          text: "« Parole » traduit le grec logos : le mot ordinaire pour une parole dite ou écrite, mais aussi pour la raison. Un lecteur juif y entendait la parole créatrice de Dieu, un lecteur grec l’ordre derrière le monde. Jean choisit un mot qui parlait aux deux.",
        },
        {
          title: "L’introduction au livre",
          text: "Jean dit lui-même à la fin pourquoi il écrit : pour que le lecteur croie que Jésus est le Christ, le Fils de Dieu, et qu’en croyant il ait la vie (Jean 20.31). Le verset 1 en est le premier pas : avant que le récit commence, Jean dit qui est Jésus.",
        },
        {
          title: "Le commentaire",
          text: "Un commentaire rassemble ces fils et relève ce qu’on ne voit pas vite seul : le verset distingue la Parole de Dieu (« avec Dieu ») et dit en même temps que la Parole est Dieu. L’Église y a confessé dès le début la divinité du Christ, qui au verset 14 est « faite chair ».",
        },
      ],
      callout:
        "Aucune de ces cinq couches ne donne à elle seule l’image entière. Ensemble, et dans cet ordre, oui.",
    },
    {
      id: "uitleg-op-bijbelstudie",
      heading: "La Bible avec explications sur BibleLeap : ce qu’il y a",
      body: [
        "Sur BibleLeap, le texte et les aides sont côte à côte : d’un côté le chapitre, de l’autre les références croisées, le texte original, des informations sur le livre, tes notes et un assistant IA. Sur téléphone, tu passes de l’un à l’autre. Voici ce qui est gratuit et ce qui relève de Pro.",
      ],
      list: [
        {
          title: "Gratuit : les traductions",
          text: "La Louis Segond 1910, la King James Version et la World English Bible.",
        },
        {
          title: "Gratuit : notes et surlignages",
          text: "Tu surlignes des versets et tu écris des notes attachées au chapitre, pour les retrouver plus tard.",
        },
        {
          title: "Gratuit : contexte et références les plus fortes",
          text: `Des informations sur le livre, quand elles existent des images des lieux cités dans le chapitre, et pour chaque verset les ${FREE_CROSS_REFS} références les plus fortes vers des passages apparentés. Avec Pro, tu les vois toutes.`,
        },
        {
          title: "Gratuit : une introduction à chaque livre",
          text: "Pour chacun des 66 livres, une page avec l’auteur, l’époque, le thème, la structure, les versets clés et des questions d’étude. Sans compte.",
        },
        {
          title: "Pro : toutes les références croisées",
          text: "Pour chaque verset, la liste complète des passages apparentés, et pas seulement les plus forts.",
        },
        {
          title: "Pro : le texte original complet",
          text: "L’hébreu ou le grec de chaque verset, avec translittération, un sens court et le numéro Strong. Sans abonnement, tu vois le premier verset de chaque chapitre.",
        },
        {
          title: `Assistant IA : ${FREE_AI_DAILY_CAP} questions par jour gratuites, ${PRO_AI_DAILY_CAP} avec Pro`,
          text: "Pratique pour « que veut dire ce mot ? » ou « où cela revient-il ? ». Traite la réponse comme celle d’un interlocuteur cultivé et vérifie-la dans le texte.",
        },
      ],
      callout:
        "Ce qu’il n’y a pas : des commentaires bibliques et les notes des Bibles d’étude modernes. BibleLeap ne propose pas encore de commentaires ; l’aide vient ici des références, des introductions, du texte original et de l’assistant.",
    },
  ],
  faqs: [
    {
      q: "Où lire la Bible avec explications en ligne ?",
      a: "Sur BibleLeap, le texte biblique et les aides sont côte à côte : références croisées, texte original, informations sur le livre et assistant IA. Chacun des 66 livres a en outre sa propre introduction, avec la ligne directrice et des questions d’étude, lisible sans compte. BibleLeap ne propose pas encore de commentaires.",
    },
    {
      q: "Quelle différence entre une Bible d’étude et un commentaire ?",
      a: "Une Bible d’étude est une Bible avec de courtes notes : termes, lieux, mesures et références. Un commentaire traite un livre biblique de façon suivie, souvent verset par verset, avec de la place pour le contexte, la réflexion et l’application. La première aide à avancer, le second à s’arrêter.",
    },
    {
      q: "Quel commentaire pour quelqu’un qui débute ?",
      a: "Un commentaire qui suit le texte en langage simple et n’oublie pas l’application. Matthew Henry se lit bien sans connaissances en théologie. Un commentaire exégétique sert mieux quand tu as déjà des questions sur la structure ou le texte original. Avant le commentaire, lis l’introduction du livre.",
    },
    {
      q: "Peut-on se fier aux explications de la Bible ?",
      a: "Une explication est une œuvre humaine ; c’est le texte qui compte. Un bon commentaire est un guide fiable, pas un point d’arrivée. Vérifie chaque explication dans le texte, lis deux commentaires de sortes différentes pour les passages importants et sois d’autant plus critique quand tu ne retrouves pas l’explication dans le passage.",
    },
  ],
  related: [
    {
      href: "/bijbelboeken",
      label: "Les 66 livres de la Bible",
      description: "Une introduction par livre : auteur, époque, ligne directrice et questions d’étude.",
    },
    {
      href: "/bijbelboeken/johannes",
      label: "L’évangile selon Jean",
      description: "Ligne directrice, versets clés et questions d’étude pour l’exemple de ce guide.",
    },
    {
      href: "/bijbelboeken/romeinen",
      label: "La lettre aux Romains",
      description: "Un raisonnement dense où une introduction et un commentaire changent beaucoup.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Étude biblique : questions et réponses",
      description: "Les questions à poser avant d’ouvrir un commentaire, appliquées à trois textes.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Méthodes d’étude biblique",
      description: "Six méthodes détaillées, chacune avec un exemple concret.",
    },
    {
      href: "/studies",
      label: "Études guidées",
      description: "Des leçons où le texte, le contexte et l’explication sont déjà prêts.",
    },
    {
      href: "/abonnement",
      label: "Qu’y a-t-il dans Pro ?",
      description: "Ce que comprend l’abonnement, et ce qu’il coûte.",
    },
  ],
};
