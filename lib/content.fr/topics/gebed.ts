import type { Topic } from "./types";

/** /bijbel-over/gebed - "wat zegt de bijbel over bidden", "hoe moet je bidden volgens de bijbel". */
export const TOPIC_GEBED: Topic = {
  slug: "gebed",
  subject: "la prière",
  label: "Prière",
  group: "god-en-geloof",
  description:
    "Que dit la Bible sur la prière ? Comment Jésus a appris à prier, ce que les Psaumes enseignent, si Dieu exauce toute prière et comment commencer.",
  summary: "Comment Jésus a appris à prier, et pourquoi tu peux tout apporter à Dieu.",
  answer:
    "La Bible présente la prière comme un dialogue avec Dieu, que tu peux appeler Père parce que Jésus en a ouvert le chemin. Tu peux tout lui apporter : louange, reconnaissance, faute, questions et plaintes. Prier n’est pas une technique pour faire plier Dieu, mais la confiance qu’il entend et qu’il sait mieux que toi.",
  keywords: [
    "que dit la bible sur la prière",
    "que dit la bible sur prier",
    "comment prier selon la bible",
    "versets sur la prière",
    "signification du notre père",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "bidden-oude-testament",
      heading: "Prier dans l’Ancien Testament",
      body: [
        "L’Ancien Testament montre des prières très variées. Abraham intercède pour Sodome (Genèse 18), Moïse pour le peuple qui a adoré le veau d’or, Néhémie lance une courte prière avant de répondre au roi (Néhémie 2.4). Les Psaumes sont tout un livre de prières, où la louange côtoie la plainte, jusqu’au Psaume 88 qui se termine sans lueur.",
      ],
      passages: [
        {
          book: "1-samuel",
          chapter: 1,
          verses: "9-18",
          quote: "mais je répandais mon âme devant l’Eternel",
          text: "Anne prie avec une telle détresse que le prêtre Éli la croit ivre. Sa prière n’est pas une formule soignée, mais une âme qui se répand. Dieu la prend au sérieux et l’exauce.",
        },
        {
          book: "psalmen",
          chapter: 62,
          verses: "8",
          quote: "Répandez vos coeurs en sa présence ! Dieu est notre refuge",
          text: "Presque les mêmes mots qu’Anne. Les Psaumes apprennent qu’il n’est pas nécessaire de faire bonne figure devant Dieu. Des plaintes comme les Psaumes 13 et 22 commencent par « jusques à quand ? » et « pourquoi ? », et elles sont bien dans la Bible.",
        },
        {
          book: "daniel",
          chapter: 6,
          verses: "11",
          text: "Quand la prière est interdite, Daniel rentre chez lui et se met à genoux, les fenêtres ouvertes vers Jérusalem, trois fois par jour, « comme il le faisait auparavant ». Dans la crise, sa prière repose sur une habitude ancienne.",
        },
      ],
    },
    {
      id: "jezus-leert-bidden",
      heading: "Jésus apprend à prier : le Nouveau Testament",
      body: [
        "Jésus prie beaucoup lui-même, souvent seul, parfois toute une nuit (Luc 6.12). Quand ses disciples lui disent « Seigneur, enseigne-nous à prier » (Luc 11.1), il ne donne pas une théorie, mais un modèle de prière.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 6,
          verses: "5-13",
          quote: "Notre Père qui es aux cieux ! Que ton nom soit sanctifié",
          text: "Le Notre Père commence par Dieu : son nom, son règne, sa volonté. Viennent ensuite le pain quotidien, le pardon et la protection. Juste avant, Jésus met en garde contre la prière faite pour être vu et contre les « vaines paroles » (verset 7). Ce qui compte, ce sont des mots vrais, pas beaucoup de mots.",
        },
        {
          book: "lukas",
          chapter: 18,
          verses: "1-8",
          quote: "qu’il faut toujours prier, et ne point se relâcher",
          text: "Une veuve insiste auprès d’un juge injuste jusqu’à ce qu’il lui rende justice. Jésus raisonne du plus petit au plus grand : si même ce juge écoute, combien plus Dieu. « Se relâcher » veut dire ici perdre courage.",
        },
        {
          book: "mattheus",
          chapter: 26,
          verses: "36-46",
          quote: "Toutefois, non pas ce que je veux, mais ce que tu veux.",
          text: "À Gethsémané, Jésus demande avec franchise que la coupe s’éloigne de lui, et s’en remet en même temps à la volonté de son Père. Voilà la prière : demander librement et confier à Dieu ce qu’il fera.",
        },
        {
          book: "romeinen",
          chapter: 8,
          verses: "26-27",
          quote: "car nous ne savons pas ce qu’il nous convient de demander dans nos prières. Mais l’Esprit lui-même intercède par des soupirs inexprimables",
          text: "Paul reconnaît que lui non plus ne sait pas toujours que demander. C’est une grande consolation pour qui n’a pas les mots : ta prière ne dépend pas de ton éloquence.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Prier, c’est faire changer Dieu d’avis",
      text: "Dieu n’est pas un adversaire à convaincre : « votre Père sait de quoi vous avez besoin, avant que vous le lui demandiez » (Matthieu 6.8). Tu ne pries pas pour informer Dieu, mais parce qu’il veut que tu vives avec lui et que tu lui fasses confiance.",
    },
    {
      title: "Avec assez de foi, tu obtiens ce que tu demandes",
      text: "Prier « au nom de Jésus » (Jean 14.13) n’est pas une formule à la fin d’une prière, mais prier en accord avec ce qu’il est. Paul a demandé trois fois à être délivré de son « écharde dans la chair » et a reçu une autre réponse : « Ma grâce te suffit » (2 Corinthiens 12.9). Un « non » ne veut pas dire que tu as manqué de foi.",
    },
    {
      title: "Il faut prier d’une certaine façon",
      text: "La Bible connaît la prière debout, à genoux ou prosternée, à voix haute ou en silence, longue ou d’une seule phrase. La posture, le moment et le lieu sont libres ; ce qui compte, c’est un cœur sincère.",
    },
  ],
  practiceHeading: "Comment commencer à prier ?",
  practice: [
    {
      title: "Prends le Notre Père comme fil conducteur",
      text: "Fais de chaque phrase un thème : le nom de Dieu, son règne et sa volonté, ce qu’il te faut aujourd’hui, le pardon, la protection. Complète avec tes propres mots.",
    },
    {
      title: "Prie les Psaumes",
      text: "Lis un psaume et fais-en ta prière. Il te donne des mots pour ce que tu ne sais pas dire toi-même, même la plainte et le doute.",
    },
    {
      title: "Choisis un moment fixe",
      text: "Daniel priait à heures fixes. Un moment régulier, au petit-déjeuner ou avant de dormir, fait de la prière une habitude plutôt qu’un dernier recours.",
    },
    {
      title: "Note ce pour quoi tu pries",
      text: "Écris ce pour quoi tu pries et quand. Après coup, tu vois souvent comment Dieu a répondu, parfois autrement que tu le demandais.",
    },
  ],
  faqs: [
    {
      q: "Comment faut-il prier selon la Bible ?",
      a: "Il n’y a pas de formule obligatoire. Jésus a donné le Notre Père en modèle : commence par Dieu, puis apporte-lui tes besoins, ta faute et tes soucis. Paul ajoute : « avec des actions de grâces » (Philippiens 4.6). La sincérité compte plus que les belles phrases.",
    },
    {
      q: "Pourquoi prier si Dieu sait déjà tout ?",
      a: "Parce que la prière n’est pas un transfert d’informations, mais une relation. Jésus dit justement que le Père sait ce dont tu as besoin, puis il donne le Notre Père (Matthieu 6.8-9). Dieu choisit d’agir par la prière : « La prière fervente du juste a une grande efficace » (Jacques 5.16).",
    },
    {
      q: "Dieu exauce-t-il toutes les prières ?",
      a: "Dieu entend toute prière de ceux qui crient à lui, mais il ne répond pas toujours comme on le demande. La réponse est parfois oui, parfois non, parfois attends. Jésus lui-même, à Gethsémané, n’a pas reçu l’issue qu’il demandait. La Bible promet que Dieu donne de bonnes choses (Matthieu 7.11), pas qu’il comble chaque désir.",
    },
    {
      q: "Peut-on se plaindre à Dieu ou être en colère dans la prière ?",
      a: "Oui. Une grande partie des psaumes sont des plaintes, et Job et Jérémie disent aussi à Dieu leur colère et leur peine. La différence avec râler au sujet de Dieu, c’est que tu le lui dis à lui : se plaindre dans la prière est une forme de confiance.",
    },
  ],
  relatedTopics: ["dankbaarheid", "twijfel", "zorgen"],
  related: [
    {
      href: "/studies/bergrede",
      label: "Étude : Le Sermon sur la montagne",
      description: "Six leçons sur Matthieu 5 à 7, avec le Notre Père.",
    },
    {
      href: "/studies/psalmen",
      label: "Étude : Psaumes, prier avec les mots de Dieu",
      description: "Cinq psaumes, de la plainte à la louange.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Étude biblique pour débutants",
      description: "Comment la lecture de la Bible et la prière deviennent une habitude quotidienne.",
    },
  ],
};
