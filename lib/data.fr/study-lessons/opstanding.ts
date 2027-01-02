import type { LessonContent } from '../../data/study-lessons/types';

/**
 * "De opstanding van Jezus" - 3 lessen. Johannes 20 en Handelingen 2.
 *
 * Reference implementation for authored lesson content: every optional field is
 * filled in here so the shape is visible at a glance. Other studies may fill in
 * as much or as little as they like; lib/studyFlow.ts falls back for the rest.
 */
export const opstandingLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: "Le tombeau est ouvert, et personne ne comprend",
      body: [
        "Jean ne raconte pas la résurrection comme un cortège triomphal. Il commence dans l’obscurité, avec une femme qui pleure et une pierre qui n’est plus à sa place. La première réaction devant le tombeau vide n’est pas la foi, mais la confusion.",
        "C’est remarquable. Celui qui veut inventer un récit convaincant ne choisit pas des femmes comme premiers témoins : à l’époque, leur témoignage ne comptait guère devant un tribunal. Ce choix précisément rend le récit plus crédible, et non moins.",
      ],
      watchFor: [
        "Combien de fois revient le verbe « voir », et ce qui est vu à chaque fois",
        "La différence entre ce que fait Pierre et ce que fait « l’autre disciple »",
        "Pourquoi Marie se retourne - deux fois",
      ],
    },
    word: {
      readingCue: "Lis le texte attentivement et prends le temps. Observe ce que les témoins voient, et comment ils y réagissent.",
    },
    depth: {
      body: [
        "Les bandes restées là ne sont pas un détail. Quand on vole un corps, on l’emporte avec les bandes ; on ne le déshabille pas d’abord. Le linge roulé à part évoque l’ordre, pas la précipitation.",
      ],
      terms: [
        { term: "le premier jour de la semaine", meaning: "Le dimanche. Pour des lecteurs juifs, la semaine commençait ce jour-là : un nouveau début, et non la fin d’une ancienne semaine." },
        { term: "Rabbouni", meaning: "Araméen pour « mon Maître ». Une manière de s’adresser à quelqu’un plus intime et plus personnelle que le simple « rabbi »." },
      ],
    },
    reflection: {
      question: "Où remarques-tu que Jésus te connaît ?",
      practices: [
        "Écris à quoi tu reconnais Jésus quand tu ne le vois pas : quelles paroles, quels moments.",
        "Relis ce passage à voix haute cette semaine, en faisant attention uniquement à ce qui est vu.",
        "Explique à quelqu’un pourquoi les premiers témoins étaient des femmes, et ce que cela dit du récit.",
      ],
      memoryVerse: "Jean 20.16",
      prompts: [
        "Qu’est-ce qui te frappe dans ce récit ?",
        "À quoi Marie reconnaît-elle Jésus ?",
        "Que veux-tu faire de ce récit cette semaine ?",
      ],
      placeholder: "Écris ce qui t’a frappé...",
      noteTags: ["opstanding", "Jean 20"],
    },
  },

  2: {
    intro: {
      headline: "Le doute reçoit un nom",
      body: [
        "Thomas est souvent présenté comme l’incrédule. Pourtant, il ne demande que ce que les autres disciples avaient déjà reçu : voir Jésus, avec ses blessures. Son exigence ne dépasse pas leur expérience.",
        "Et la réponse qu’il reçoit n’est pas un reproche mais une invitation. Jésus revient, spécialement pour lui, et lui offre littéralement ce qu’il demandait.",
      ],
      watchFor: [
        "Que Jésus dit deux fois la même chose : « La paix soit avec vous ! »",
        "Ce que Jésus fait de ses blessures : il ne les cache pas",
        "La confession de Thomas, et jusqu’où elle va",
      ],
    },
    word: {
      readingCue: "Observe la différence entre ce que Thomas exige et ce qu’il dit finalement.",
    },
    depth: {
      body: [
        "La confession « Mon Seigneur et mon Dieu » est la plus forte que l’on trouve dans l’évangile de Jean. Jean ouvre son livre avec « la Parole était Dieu » et boucle ici la boucle : un disciple le dit maintenant à voix haute, à Jésus lui-même.",
      ],
      terms: [
        { term: "Didyme", meaning: "Mot grec pour « jumeau », le surnom de Thomas." },
      ],
    },
    reflection: {
      question: "Qu’est-ce qui te rend difficile de croire sans voir ?",
      practices: [
        "Écris la question que tu poserais à Jésus si tu pouvais le voir une fois.",
        "Va cette semaine vers quelqu’un qui doute, et écoute sans vouloir tout résoudre aussitôt.",
        "Lis le verset 29 une fois par jour et demande-toi ce que « heureux » veut dire ici.",
      ],
      memoryVerse: "Jean 20.29",
      prompts: [
        "En quoi ressembles-tu à Thomas ?",
        "Que dit Thomas quand il voit Jésus ?",
        "Qu’est-ce qui t’aide à continuer à croire ?",
      ],
      noteTags: ["opstanding", "le doute", "Jean 20"],
    },
  },

  3: {
    intro: {
      headline: "Du tombeau vide au message public",
      body: [
        "Sept semaines après Pâques, Pierre - celui-là même qui avait renié Jésus - prêche à Jérusalem, à deux pas du tombeau. Il ne fonde pas son argumentation sur sa propre expérience, mais sur l’Écriture.",
        "Ce qui était encore confusion en Jean 20 est devenu ici un argumentaire que l’on peut transmettre. C’est le pont entre la foi personnelle et l’Église.",
      ],
      watchFor: [
        "Combien de fois Pierre cite l’Ancien Testament",
        "Qu’il parle de David comme de quelqu’un qui est mort et enseveli",
        "Vers quoi tend la prédication",
      ],
    },
    word: {
      readingCue: "Suis le raisonnement. Pierre construit quelque chose pas à pas.",
    },
    depth: {
      body: [
        "Pierre cite le Psaume 16. Son argument est simple : David a écrit que Dieu n’abandonnerait pas son âme dans le séjour des morts, mais le tombeau de David pouvait encore être montré à Jérusalem. Le psaume devait donc parler de quelqu’un d’autre.",
      ],
      terms: [
        { term: "le séjour des morts", meaning: "En grec, l’Hadès : la demeure des morts, et non le lieu du châtiment." },
      ],
      showMedia: true,
    },
    reflection: {
      question: "Qu’est-ce que cela signifie pour toi que Jésus est réellement ressuscité ?",
      practices: [
        "Explique cette semaine la résurrection à quelqu’un en trois phrases, Écriture à l’appui, comme le fait Pierre.",
        "Lis le Psaume 16 en entier et souligne ce que Pierre en cite.",
        "Écris quelle partie de son argumentation te convainc le plus, et pourquoi précisément celle-là.",
      ],
      memoryVerse: "Actes 2.32",
      prompts: [
        "Quelles paroles de David Pierre reprend-il ?",
        "Comment dirais-tu avec tes propres mots que Jésus est vivant ?",
      ],
      noteTags: ["opstanding", "Actes 2", "Pentecôte"],
    },
  },
};
