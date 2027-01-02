import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/online - target: "online bijbelstudie", "bijbel studie online". */
export const GUIDE_ONLINE: Guide = {
  slug: "online",
  path: "/bijbelstudie/online",
  metadataKey: "guideOnline",
  h1: "Étude biblique en ligne : ce que le numérique fait mieux",
  intro:
    "Ce qu’apporte l’étude en ligne par rapport à une Bible papier, où le papier reste meilleur, et comment mettre en place une façon de faire numérique qui tient un an.",
  datePublished: "2026-08-21",
  dateModified: "2026-12-30",
  readingMinutes: 11,
  sections: [
    {
      id: "wat-verandert",
      heading: "Qu’est-ce qui change quand on étudie en ligne ?",
      body: [
        "Il y a vingt ans, une étude sérieuse demandait une étagère de livres : plusieurs traductions, une concordance, un atlas biblique, un dictionnaire et quelques commentaires. Une grande partie de cette étagère tient maintenant dans une recherche.",
        "Cela change surtout les questions que tu oses poser. Avec une concordance papier, retrouver toutes les occurrences d’un mot prend une demi-heure, alors on ne demande pas. En ligne, cela prend vingt secondes, alors on demande, et c’est souvent là que l’étude devient intéressante.",
        "Le revers est tout aussi réel. Un écran sait faire mille autres choses, et l’attention que demande l’étude biblique est précisément ce qu’un écran protège le moins.",
      ],
    },
    {
      id: "vijf-voordelen",
      heading: "Cinq choses que le numérique fait nettement mieux",
      body: [
        "Tout n’est pas meilleur en ligne. Ces cinq points le sont, et expliquent que presque tous ceux qui étudient sérieusement mélangent aujourd’hui les deux.",
      ],
      list: [
        {
          title: "Des traductions côte à côte",
          text: "Deux ou trois traductions en colonnes montrent d’un coup d’œil où les traducteurs ont dû choisir. Sur papier, il faut trois livres ouverts ; à l’écran, un clic. C’est justement là où les traductions divergent que se trouve la question qui fait avancer ton étude.",
        },
        {
          title: "Le commentaire à côté du verset",
          text: "Un commentaire papier t’oblige à chercher le passage et à perdre ta place dans la Bible. En numérique, l’explication se tient à côté du verset que tu lis : la différence entre un commentaire qu’on ouvre parfois et un commentaire qu’on utilise vraiment.",
        },
        {
          title: "Le texte original sans étudier les langues",
          text: "Un affichage interlinéaire aligne le mot hébreu ou grec avec la traduction française. Pas besoin de maîtriser la langue pour voir qu’un même mot français traduit deux originaux différents : l’intuition dont vit l’étude de mot, sans les années d’étude d’autrefois.",
        },
        {
          title: "Chercher au lieu de feuilleter",
          text: "Avec une recherche, une étude thématique prend des minutes au lieu de soirées. Surtout, tu peux chercher plusieurs mots à la fois, ce qui corrige bien le regard sélectif d’une telle étude.",
        },
        {
          title: "Des notes consultables",
          text: "Après un an, les annotations en marge d’une Bible papier sont introuvables. Des notes numériques par chapitre ne le sont pas, et ton étude de l’an dernier devient elle-même un outil.",
        },
      ],
    },
    {
      id: "waar-papier-wint",
      heading: "Là où le papier gagne encore",
      body: [
        "Il serait malhonnête de faire comme si le numérique était meilleur sur tout. Trois choses vont mieux sur papier, et il est sage d’en tenir compte.",
      ],
      list: [
        {
          title: "La vue d’un livre entier",
          text: "Feuilleter donne un sens de l’espace, de l’endroit où se trouve chaque chose, que le défilement n’apporte pas. Pour étudier un livre, mieux vaut faire la première lecture sur papier.",
        },
        {
          title: "Garder son attention",
          text: "Une Bible papier n’affiche pas de notification. Pour de longues séances concentrées, c’est un vrai avantage, sauf si tu coupes les notifications, la solution la plus simple.",
        },
        {
          title: "Se souvenir de l’endroit",
          text: "Les recherches sur la compréhension en lecture montrent régulièrement que l’on retient mieux sur papier où se trouvait une chose. Pour apprendre des textes par cœur, le papier reste le meilleur support.",
        },
      ],
      callout:
        "La conclusion pratique pour la plupart : lis sur papier, étudie sur écran, et garde tes notes en numérique.",
    },
    {
      id: "werkwijze",
      heading: "Une façon de faire numérique qui tient",
      body: [
        "L’étude en ligne échoue rarement à cause de la technique. Elle échoue à cause de l’organisation : trop d’onglets, pas de place fixe pour les notes et un écran qui part ailleurs à mi-chemin. L’organisation qui suit convient à la plupart des gens.",
      ],
      steps: [
        {
          title: "Coupe les notifications avant de commencer",
          text: "Pas en cours de route. L’interruption coûte plus que ce que vaut la notification.",
        },
        {
          title: "Travaille avec deux panneaux, pas dix onglets",
          text: "À gauche le texte, à droite l’outil dont tu as besoin à ce moment : explication, texte original ou notes. Au-delà de deux, on s’y perd.",
        },
        {
          title: "Choisis une seule place pour tes notes",
          text: "De préférence liée au chapitre, pour les retrouver sans chercher.",
        },
        {
          title: "Suis une étude guidée comme colonne vertébrale",
          text: "Ainsi la question « par où commencer ? » n’est jamais la raison de ne pas commencer.",
        },
        {
          title: "Termine par une phrase",
          text: "Chaque séance se conclut par un résumé écrit. C’est lui qui permet de la retrouver ensuite.",
        },
      ],
    },
    {
      id: "ai-assistent",
      heading: "Et un assistant IA ?",
      body: [
        "Un assistant IA est devenu l’un des outils les plus utiles pour étudier la Bible, et en même temps le plus facile à mal employer.",
        "Il est bon pour expliquer un terme, donner le contexte historique, signaler des passages parallèles et répondre à la question pour laquelle il aurait fallu vingt minutes dans un commentaire. Son grand avantage : pas besoin d’arrêter ton étude pour chercher.",
        "Il faut en revanche savoir qu’une IA paraît aussi sûre d’elle quand elle se trompe que quand elle a raison. Traite chaque réponse comme l’avis d’un interlocuteur cultivé, pas comme une autorité : confronte-la au texte et à un commentaire. Et ne le laisse pas conclure à ta place : la valeur de l’étude est de voir par toi-même, pas de recevoir un résumé.",
      ],
      callout:
        "Règle pratique : utilise l’assistant pour « que dois-je savoir pour comprendre ceci ? », pas pour « qu’est-ce que cela veut dire pour moi ? ».",
    },
    {
      id: "samen-online",
      heading: "Étudier ensemble à distance",
      body: [
        "Un avantage moins souvent cité : un groupe d’étude n’a plus besoin d’habiter au même endroit. Cela ouvre un groupe à ceux pour qui une rencontre sur place n’est pas possible : horaires irréguliers, mobilité réduite, ou simplement aucun groupe qui convienne près de chez eux.",
        "Ce qui fait vivre un groupe en ligne est ce qui fait vivre un groupe sur place : chacun prépare le même passage chez soi, et la rencontre porte sur les questions soulevées. Les notes partagées aident : tu vois où les autres ont bloqué avant de vous retrouver.",
      ],
    },
  ],
  faqs: [
    {
      q: "L’étude en ligne vaut-elle l’étude avec une Bible papier ?",
      a: "Pour étudier, le numérique l’emporte sur la plupart des points : traductions côte à côte, aide à côté du verset, texte original sans connaître la langue, recherche au lieu de feuilletage et notes consultables. Le papier gagne pour la vue d’un livre entier, les longues séances et la mémorisation. Beaucoup combinent : lire sur papier, étudier sur écran.",
    },
    {
      q: "De quoi ai-je besoin pour étudier en ligne ?",
      a: "Un appareil connecté et un endroit pour garder tes notes. Plusieurs traductions, des commentaires, le texte original et des études guidées sont aujourd’hui disponibles en ligne, en grande partie gratuitement.",
    },
    {
      q: "Puis-je utiliser le texte original sans connaître l’hébreu ni le grec ?",
      a: "Oui. Un affichage interlinéaire place le mot d’origine sous ou à côté de la traduction, pour voir quel mot se trouve où et où il revient ailleurs. Connaître la langue enrichit, mais n’est pas nécessaire pour en tirer profit.",
    },
    {
      q: "Peut-on faire confiance à un assistant IA pour étudier la Bible ?",
      a: "Utilise-le comme un interlocuteur cultivé, pas comme une autorité. Une IA est forte pour le contexte, le vocabulaire et les passages parallèles, mais paraît aussi sûre quand elle se trompe. Vérifie toujours avec le texte et un commentaire, et ne remplace pas ta propre observation par un résumé.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie/ai-assistent",
      label: "Assistant IA biblique",
      description: "Les questions à poser, et à quoi faire attention.",
    },
    {
      href: "/bijbelstudie",
      label: "Étude biblique : le guide complet",
      description: "Le guide principal, avec méthodes, outils et pièges.",
    },
    {
      href: "/bijbelstudie/gratis",
      label: "Étude biblique gratuite",
      description: "Les ressources en ligne utilisables gratuitement.",
    },
    {
      href: "/studies",
      label: "Études guidées",
      description: "Des études détaillées sur des personnes et des livres de la Bible.",
    },
    {
      href: "/bijbelboeken",
      label: "Les 66 livres de la Bible",
      description: "Contexte et ligne directrice de chaque livre.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Méthodes d’étude biblique",
      description: "Six méthodes détaillées, chacune avec un exemple concret.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Étude biblique pour débutants",
      description: "Un plan de trente jours pour prendre une habitude stable.",
    },
    {
      href: "/studies/opstanding",
      label: "Exemple : une étude en ligne",
      description: "La résurrection de Jésus en trois leçons, avec contexte biblique, texte original et questions.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "La Bible avec explications",
      description: "Commentaire, contexte et texte original à côté du texte, et comment les utiliser.",
    },
  ],
};
