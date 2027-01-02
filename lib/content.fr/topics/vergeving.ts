import type { Topic } from "./types";

/** /bijbel-over/vergeving - "wat zegt de bijbel over vergeving", "vergeven in de bijbel". */
export const TOPIC_VERGEVING: Topic = {
  slug: "vergeving",
  subject: "le pardon",
  label: "Pardon",
  group: "god-en-geloof",
  description:
    "Que dit la Bible sur le pardon ? Comment Dieu pardonne, pourquoi pardonner aux autres, et pourquoi ce n’est ni oublier ni excuser le mal.",
  summary: "Comment Dieu pardonne, et ce que pardonner veut dire ou non entre les humains.",
  answer:
    "Selon la Bible, le pardon est d’abord une œuvre de Dieu : il ôte la faute de celui qui la confesse, à cause de ce que Jésus a fait sur la croix. Celui qui est ainsi pardonné est appelé à pardonner à son tour. Cela ne veut pas dire que l’injustice ne compte pas ou qu’il faut tout oublier, mais qu’on renonce à la vengeance et qu’on laisse le jugement à Dieu.",
  keywords: [
    "que dit la bible sur le pardon",
    "le pardon dans la bible",
    "versets sur le pardon",
    "pardonner selon la bible",
    "septante fois sept fois",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "god-vergeeft",
      heading: "Dieu qui pardonne : l’Ancien Testament",
      body: [
        "L’Ancien Testament emploie de nombreuses images pour le pardon : la faute est emportée, couverte, effacée, jetée derrière le dos de Dieu. Le verbe hébreu nasa signifie littéralement « soulever, emporter ». Et les sacrifices montrent que le pardon a un prix : le péché n’est pas balayé d’un geste, il est expié (Lévitique 16).",
      ],
      passages: [
        {
          book: "psalmen",
          chapter: 32,
          verses: "1-5",
          text: "David décrit ce que sa faute cachée a fait de lui : « Tant que je me suis tu, mes os se consumaient » (verset 3). La délivrance est venue quand il a avoué son péché. Le pardon commence par la vérité devant Dieu.",
        },
        {
          book: "psalmen",
          chapter: 103,
          verses: "10-12",
          quote: "Autant l’orient est éloigné de l’occident, Autant il éloigne de nous nos transgressions.",
          text: "L’est et l’ouest ne se touchent jamais. Le poète veut dire que ce que Dieu a pardonné, il ne le ressort pas pour l’utiliser contre toi.",
        },
        {
          book: "psalmen",
          chapter: 130,
          verses: "3-4",
          quote: "Mais le pardon se trouve auprès de toi, Afin qu’on te craigne.",
          text: "Le pardon ne rend pas Dieu plus petit ou moins sérieux, mais plus grand. Qui sait combien il lui a été pardonné apprend à respecter profondément Dieu.",
        },
        {
          book: "genesis",
          chapter: 50,
          verses: "15-21",
          quote: "Vous aviez médité de me faire du mal : Dieu l’a changé en bien",
          text: "Joseph pardonne à ses frères qui l’ont vendu comme esclave. Il appelle le mal par son nom, mais refuse de prendre la place de Dieu : « suis-je à la place de Dieu ? » (verset 19). Voilà le pardon entre humains en quelques mots : reconnaître le tort et renoncer à la vengeance.",
        },
      ],
    },
    {
      id: "vergeving-door-jezus",
      heading: "Le pardon par Jésus : le Nouveau Testament",
      body: [
        "Dans le Nouveau Testament, le pardon prend un visage. Jésus pardonne les péchés, ce que Dieu seul peut faire selon ses adversaires (Marc 2.7), et il donne son sang « pour la rémission des péchés » (Matthieu 26.28). Le mot grec aphiēmi signifie « laisser aller » ou « remettre », comme on remet une dette.",
      ],
      passages: [
        {
          book: "lukas",
          chapter: 15,
          verses: "11-32",
          text: "Le fils prodigue a préparé son discours, mais son père court à sa rencontre et ne le laisse pas finir. Dieu pardonne ainsi : largement, sans période d’essai. La fin, avec le frère aîné, montre combien cela peut être difficile pour les humains.",
        },
        {
          book: "mattheus",
          chapter: 18,
          verses: "21-35",
          quote: "Je ne te dis pas jusqu’à sept fois, mais jusqu’à septante fois sept fois.",
          text: "Pierre trouve déjà que sept fois, c’est beaucoup. Jésus répond par la parabole d’un serviteur à qui on remet une dette impossible à payer et qui fait ensuite emprisonner un compagnon pour une petite somme. Qui sait combien il lui a été pardonné ne peut plus tenir les comptes.",
        },
        {
          book: "lukas",
          chapter: 23,
          verses: "34",
          quote: "Père, pardonne-leur, car ils ne savent ce qu’ils font.",
          text: "Sur la croix, Jésus prie pour ceux qui le crucifient, et Étienne fera de même plus tard (Actes 7.60). Le pardon commence ici par une prière, avant même que les coupables regrettent.",
        },
        {
          book: "1-johannes",
          chapter: 1,
          verses: "9",
          quote: "Si nous confessons nos péchés, il est fidèle et juste pour nous les pardonner",
          text: "Jean dit que Dieu, en pardonnant, est non seulement « fidèle » mais aussi « juste ». C’est possible parce que Jésus est « une victime expiatoire pour nos péchés » (1 Jean 2.2). Pour Dieu, pardonner n’est pas fermer les yeux, c’est un acte juste.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Pardonner, c’est oublier",
      text: "Quand Dieu dit qu’il ne se souviendra plus des péchés (Jérémie 31.34), cela veut dire qu’il ne les impute plus. Chez les humains, le souvenir ne disparaît généralement pas. Pardonner, c’est ne plus s’en servir comme d’une arme.",
    },
    {
      title: "Pardonner veut dire que ce n’était pas si grave",
      text: "Joseph et Jésus appellent le mal par son nom. Le pardon reconnaît justement qu’il s’est passé quelque chose de grave ; sinon il n’y aurait rien à pardonner.",
    },
    {
      title: "Pardonner veut dire que tout redevient comme avant",
      text: "Pardon et réconciliation sont deux choses différentes. On peut pardonner seul ; la réconciliation demande que l’autre reconnaisse sa faute. Rétablir la confiance prend du temps, et une personne maltraitée n’a pas à retourner dans une situation dangereuse. Porter plainte ne s’oppose pas non plus au pardon : selon Romains 13.4, l’autorité est justement là pour rendre la justice.",
    },
  ],
  practiceHeading: "Comment pardonner à quelqu’un ?",
  practice: [
    {
      title: "Commence par le pardon de Dieu",
      text: "Lis le Psaume 32 ou 51 et présente ta propre faute à Dieu. Qui a reçu le pardon trouve plus de place pour pardonner.",
    },
    {
      title: "Nomme ce qui s’est passé",
      text: "Écris honnêtement ce que l’autre t’a fait et ce que cela te coûte. Le pardon ne commence pas par minimiser.",
    },
    {
      title: "Fais-en une prière",
      text: "Dis à Dieu que tu lui laisses la vengeance (Romains 12.19). Il faut parfois le redire chaque jour ; « septante fois sept fois » laisse de la place à un cheminement.",
    },
    {
      title: "Fais un pas si c’est sans danger",
      text: "Quand c’est raisonnable, cherche le dialogue. Une lettre ou un intermédiaire est parfois plus sage. On ne peut pas forcer la réconciliation, seulement la rendre possible.",
    },
  ],
  faqs: [
    {
      q: "Dois-je pardonner à quelqu’un qui ne regrette rien ?",
      a: "Jésus a prié pour ses bourreaux alors qu’ils ne regrettaient rien, et Romains 12 appelle à laisser la vengeance à Dieu. En ce sens, tu peux pardonner sans que l’autre fasse quoi que ce soit : tu renonces à rendre le mal. La réconciliation complète, où la relation est rétablie, demande que l’autre reconnaisse sa faute (Luc 17.3-4).",
    },
    {
      q: "Dieu pardonne-t-il tous les péchés ?",
      a: "Oui, à qui se tourne vers lui : « Si vos péchés sont comme le cramoisi, ils deviendront blancs comme la neige » (Ésaïe 1.18). En Matthieu 12.31-32, Jésus parle d’un blasphème contre l’Esprit qui ne sera pas pardonné ; on y voit le plus souvent un rejet durable et volontaire de l’œuvre de Dieu. Celui qui craint d’avoir commis ce péché montre justement par cette inquiétude qu’il ne rejette pas Dieu.",
    },
    {
      q: "Que veut dire « pardonne-nous nos offenses, comme nous aussi nous pardonnons à ceux qui nous ont offensés » ?",
      a: "Dans le Notre Père (Matthieu 6.12) et juste après (6.14-15), Jésus lie le pardon de Dieu à notre pardon envers les autres. Ce n’est pas un échange par lequel on mérite le pardon, mais un avertissement : celui qui reçoit le pardon et refuse durablement de pardonner n’a pas compris ce qui lui a été donné.",
    },
    {
      q: "Combien de fois faut-il pardonner selon la Bible ?",
      a: "La réponse de Jésus à Pierre, « septante fois sept fois », signifie : sans compter. Cela ne veut pas dire qu’il faut laisser continuer un comportement qui fait du mal, mais rester prêt à renoncer à la vengeance.",
    },
  ],
  relatedTopics: ["genade", "liefde", "vriendschap"],
  related: [
    {
      href: "/studies/david",
      label: "Étude : David, selon le cœur de Dieu",
      description: "Avec le Psaume 51, la prière de David après son péché avec Bath-Schéba.",
    },
    {
      href: "/bijbelboeken/filemon",
      label: "Philémon",
      description: "Une courte lettre sur le pardon et la réconciliation entre un maître et un esclave en fuite.",
    },
    {
      href: "/bijbelboeken/genesis",
      label: "Genèse",
      description: "Avec l’histoire de Joseph, qui pardonne à ses frères.",
    },
  ],
};
