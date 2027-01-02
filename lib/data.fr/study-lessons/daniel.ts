import type { LessonContent } from '../../data/study-lessons/types';

/**
 * Daniël, hoofdstuk voor hoofdstuk.
 *
 * Elke les koppelt zijn quiz EXPLICIET via `quizSlugs`. Dat is de enige
 * deterministische route: het alternatief laat de vragenkeuze afhangen van het
 * ontleden van vrije tekst in `bibleReference`, en dan levert één hoofdstuk met
 * een afwijkend geschreven verwijzing stil nul vragen op.
 *
 * De slugs komen letterlijk uit bijbelquiz: `daniel-bijbelquiz-deel-<hoofdstuk>`.
 */
function quizFor(chapter: number, questionCount = 8) {
  return { quizSlugs: [`daniel-bijbelquiz-deel-${chapter}`], questionCount };
}

export const danielLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: "Emmenés, mais pas abandonnés",
      body: [
        "Jérusalem est tombée. Le roi de Babylone emporte ce qu’un pays a de plus beau à offrir : ses jeunes gens. Daniel et ses amis reçoivent une nouvelle langue, un nouveau nom et un nouveau menu.",
        "Tout en eux doit être refaçonné à la mode babylonienne. Presque tout. Ce chapitre parle du seul endroit où Daniel dit non, et de la raison pour laquelle il trace la limite précisément là.",
      ],
      watchFor: [
        "Combien de fois il est dit que Dieu « accorda » ou « livra » quelque chose",
        "La différence entre ce que Daniel accepte et ce qu’il n’accepte pas",
        "La manière dont Daniel présente son objection : jamais comme une révolte",
      ],
    },
    word: { readingCue: "Observe qui, dans ce chapitre, prend réellement les décisions." },
    depth: {
      body: [
        "Les noms ne sont pas un détail. Daniel (« Dieu est mon juge ») devient Beltschatsar, d’après Bel. Hanania, Mischaël et Azaria perdent tous les trois le nom de Dieu contenu dans le leur. Celui qu’on rebaptise ainsi est censé oublier d’où il vient.",
        "Pourtant, Daniel ne refuse ni le nom, ni la langue, ni la formation, mais bien la nourriture. La limite passe là où il serait intégré au culte des temples de Babylone, et non autour de tout ce qui est étranger.",
      ],
      terms: [
        { term: "Schinear", meaning: "L’ancien nom de la Babylonie, la même plaine qu’en Genèse 11. Le livre commence délibérément là où s’était arrêtée la construction de la tour." },
        { term: "Chef des eunuques", meaning: "Le haut fonctionnaire de la cour, responsable de la formation des jeunes nobles." },
      ],
    },
    reflection: {
      question: "Où traces-tu une limite, comme Daniel ?",
      practices: [
        "Fixe pour cette semaine une limite dont tu sais que ton entourage ne la comprendra pas, et tiens-la.",
        "Écris en quoi tu t’adaptes et en quoi tu ne t’adaptes pas, et si tu l’as choisi consciemment.",
        "Demande quelque chose cette semaine comme Daniel l’a demandé : calmement et sans exiger.",
      ],
      memoryVerse: "Daniel 1.8",
      prompts: [
        "En quoi Daniel s’adapte-t-il à Babylone ?",
        "Comment Daniel demande-t-il une autre nourriture ?",
        "Quelle limite veux-tu garder cette semaine ?",
      ],
    },
    quiz: quizFor(1),
  },

  2: {
    intro: {
      headline: "Un songe que personne ne peut entendre",
      body: [
        "Nebucadnetsar exige l’impossible : dites-moi mon songe, puis expliquez-le. Celui qui échoue mourra. Les sages de Babylone disent honnêtement qu’aucun homme ne peut le faire.",
        "C’est précisément là que commence ce chapitre. Non pas avec l’habileté de Daniel, mais avec un Dieu qui révèle ce qui est caché.",
      ],
      watchFor: [
        "Ce que Daniel fait avant d’aller chez le roi",
        "Le chant des versets 20 à 23 : de quoi remercie-t-il exactement ?",
        "Dans quelle matière la pierre est taillée",
      ],
    },
    word: { readingCue: "C’est un long chapitre. Lis-le d’une traite : le suspense en fait partie." },
    depth: {
      body: [
        "La statue va de l’or à l’argent, à l’airain, au fer et enfin au fer mêlé d’argile. Chaque royaume est à la fois plus fort et moins cohérent que le précédent. Voilà le premier message : le pouvoir humain ne devient pas meilleur, mais plus fragile.",
        "La pierre se détache « sans le secours d’aucune main ». Le royaume qui demeure ne sort pas de l’histoire : il y fait irruption.",
      ],
      terms: [
        { term: "Secret", meaning: "En araméen « raz » : un mystère qui n’est connu que s’il est révélé. Le mot clé de ce chapitre." },
        { term: "Chaldéens", meaning: "Ici, non pas un peuple mais une profession : la classe des prêtres savants de Babylone." },
      ],
    },
    reflection: {
      question: "Qu’est-ce que cela signifie pour toi que Dieu a le dernier mot ?",
      practices: [
        "Nomme un royaume dans ta propre vie qui semble inébranlable, et écris ce qu’il en reste d’après ce chapitre.",
        "Remercie une fois cette semaine pour une réponse avant de l’avoir reçue, comme le fait Daniel.",
        "Cherche où le Nouveau Testament reprend ce royaume, et lis ce passage.",
      ],
      memoryVerse: "Daniel 2.44",
      prompts: [
        "Qu’est-ce qui, dans ta vie, paraît si fort que rien ne peut le briser ?",
        "De quoi Daniel remercie-t-il Dieu avant même d’aller chez le roi ?",
      ],
    },
    quiz: quizFor(2),
  },

  3: {
    intro: {
      headline: "Et sinon",
      body: [
        "Le roi a entendu qu’il était la tête d’or. Il fait faire une statue entièrement en or : pas d’argent, pas de fer, pas de fin. Puis tout le monde doit se prosterner.",
        "Trois hommes restent debout. Leur réponse au roi est l’une des confessions de foi les plus courtes et les plus fortes de la Bible.",
      ],
      watchFor: [
        "Combien de fois la liste des fonctionnaires et des instruments est répétée, et pourquoi c’est de l’ironie",
        "Le mot « Sinon » au verset 18",
        "Qui marche en quatrième dans la fournaise",
      ],
    },
    word: { readingCue: "Observe ce que disent les trois avant de savoir comment cela finira." },
    depth: {
      body: [
        "La répétition de la liste des fonctionnaires et de l’orchestre n’est pas une négligence de l’auteur. C’est de l’ironie : toute la machine de Babylone se met en mouvement, et elle ne parvient pas à faire plier trois hommes.",
        "Les versets 17 et 18 sont la charnière. Ils croient que Dieu peut les sauver. Et ils ajoutent que, même sans délivrance, ils ne se prosterneront pas. La foi ne dépend pas ici du résultat.",
      ],
      terms: [
        { term: "Dura", meaning: "La plaine près de Babylone où se dressait la statue ; son emplacement exact n’a pas été retrouvé avec certitude." },
        { term: "Un fils des dieux", meaning: "Ce que Nebucadnetsar voit dans la fournaise. Le texte n’en dit pas plus que ce qu’il a vu : le livre laisse volontairement la question ouverte." },
      ],
    },
    reflection: {
      question: "Peux-tu faire confiance à Dieu, même quand cela finit mal ?",
      practices: [
        "Écris ton propre « et sinon » : que continues-tu de faire si cela finit mal ?",
        "Cherche cette semaine un choix pour lequel ton obéissance ne dépend pas du résultat.",
        "Raconte ce chapitre à quelqu’un de plus jeune que toi.",
      ],
      memoryVerse: "Daniel 3.17-18",
      prompts: [
        "Quand trouves-tu difficile de faire confiance à Dieu ?",
        "Que disent les trois amis au roi aux versets 17 et 18 ?",
      ],
    },
    quiz: quizFor(3),
  },

  4: {
    intro: {
      headline: "Le roi écrit lui-même",
      body: [
        "Ce chapitre est particulier : il est en grande partie écrit à la première personne, par Nebucadnetsar. Un maître du monde raconte lui-même comment il a perdu la raison.",
        "Il y a un arbre, il y a un avertissement, et il y a une année de réflexion qui passe sans être mise à profit.",
      ],
      watchFor: [
        "La phrase que le roi prononce sur le toit, juste avant le jugement",
        "Ce que Daniel lui conseille de faire",
        "Comment le chapitre commence et se termine",
      ],
    },
    word: { readingCue: "Lis ce chapitre comme le témoignage qu’il est : c’est le roi qui parle." },
    depth: {
      body: [
        "L’arbre qui s’élève jusqu’au ciel et nourrit toute la terre est une image connue pour un empire. Que l’arbre soit abattu mais que la souche avec les racines reste, c’est la grâce dans le jugement : il s’agit d’une correction, pas d’une destruction.",
        "Le conseil de Daniel au verset 27 est étonnamment concret : mets un terme à tes péchés en pratiquant la justice, et à tes iniquités en usant de compassion envers les malheureux. Le jugement pouvait être évité.",
      ],
      terms: [
        { term: "Ceux qui veillent, les saints", meaning: "Des messagers célestes. Dans l’Ancien Testament, le terme n’apparaît que dans Daniel." },
        { term: "Sept temps", meaning: "On comprend généralement sept années ; le texte lui-même ne le précise pas." },
      ],
    },
    reflection: {
      question: "Qu’as-tu reçu pour quoi tu peux remercier Dieu ?",
      practices: [
        "Nomme trois choses que tu possèdes et écris à côté de qui tu les as reçues.",
        "Fais attention cette semaine au mot « je » dans tes propres phrases sur ton travail.",
        "Lis la fin du chapitre à côté de la phrase par laquelle le roi avait commencé, et écris ce qui s’est passé entre les deux.",
      ],
      prompts: [
        "De quoi le roi est-il fier au verset 30 ?",
        "Que dit le roi au sujet de Dieu à la fin du chapitre ?",
      ],
    },
    quiz: quizFor(4),
  },

  5: {
    intro: {
      headline: "Pesé et trouvé léger",
      body: [
        "Des années plus tard, un autre roi, le même palais. Belschatsar donne un festin et fait apporter les ustensiles du temple de Jérusalem pour y boire du vin.",
        "Puis apparaît une main. Seulement une main.",
      ],
      watchFor: [
        "Ce dont la reine se souvient encore au sujet de Daniel",
        "Pourquoi Daniel refuse les cadeaux du roi",
        "La dernière phrase du chapitre",
      ],
    },
    word: { readingCue: "Observe la différence entre ce roi et son prédécesseur du chapitre 4." },
    depth: {
      body: [
        "Les mots araméens mené, mené, thekel, oupharsin désignent des poids : compté, compté, pesé, divisé. Ce sont des monnaies et des mesures : le langage du commerce devient celui du jugement.",
        "Daniel commence son explication par une leçon d’histoire sur Nebucadnetsar. Belschatsar savait tout cela, dit-il au verset 22, et il n’a pourtant pas humilié son coeur. Voilà le reproche : non pas l’ignorance, mais le mépris de ce que l’on sait.",
      ],
      terms: [
        { term: "Pérès / Oupharsin", meaning: "La même racine : « divisé ». On y entend aussi un jeu de mots avec « Perses »." },
        { term: "La troisième place dans le royaume", meaning: "Belschatsar régnait aux côtés de son père Nabonide ; il ne pouvait accorder au mieux que la troisième place, la deuxième étant la sienne." },
      ],
    },
    reflection: {
      question: "Qu’est-ce que tu sais déjà, mais que tu ne fais pas encore ?",
      practices: [
        "Écris ce que tu sais mais ne fais pas encore, et ajoute le jour où tu commenceras.",
        "Refuse une fois cette semaine quelque chose que tu pourrais accepter mais que tu ne veux pas devoir.",
        "Compare Belschatsar à son père du chapitre 4, et écris la différence.",
      ],
      prompts: [
        "Que savait déjà Belschatsar d’après le verset 22 ?",
        "Que dit Daniel au sujet de la récompense du roi ?",
      ],
    },
    quiz: quizFor(5),
  },

  6: {
    intro: {
      headline: "Trois fois par jour, fenêtres ouvertes",
      body: [
        "Daniel est désormais âgé et sert sous son troisième empire. Ses collègues cherchent une accusation et n’en trouvent aucune, sauf dans « la loi de son Dieu ».",
        "Voilà le compliment caché dans ce chapitre : la seule façon de faire tomber Daniel était de le punir pour sa prière.",
      ],
      watchFor: [
        "Comment la loi est exactement formulée, et pourquoi elle est irrévocable",
        "Ce que Daniel fait dès qu’il apprend le décret",
        "La nuit que passe le roi",
      ],
    },
    word: { readingCue: "Observe ce que Daniel ne fait pas : il ne change rien à son habitude." },
    depth: {
      body: [
        "La prière en direction de Jérusalem, trois fois par jour, était déjà l’habitude de Daniel : le texte dit expressément « comme il le faisait auparavant ». Il n’y a pas de manifestation ; il y a seulement le refus de changer.",
        "Les chapitres 3 et 6 se répondent comme en miroir : là une fournaise, ici une fosse ; là trois jeunes gens, ici un seul homme âgé ; les deux fois un roi païen qui reconnaît ensuite le Dieu d’Israël.",
      ],
      terms: [
        { term: "Loi des Mèdes et des Perses", meaning: "Un décret royal qui, selon le droit perse, ne pouvait pas être révoqué, pas même par le roi." },
        { term: "Darius le Mède", meaning: "Il n’est pas identifié avec certitude en dehors du livre de Daniel ; il existe plusieurs propositions, aucune n’est concluante." },
      ],
    },
    reflection: {
      question: "À quelle habitude les autres peuvent-ils voir que tu crois ?",
      practices: [
        "Garde cette semaine un moment fixe de prière, à la même heure, même quand cela ne t’arrange pas.",
        "Écris ce que cela te coûterait si ta foi était connue de tous à ton travail ou à l’école.",
        "Regarde ce que fait le roi pendant la nuit, et écris ce que cela dit de sa conscience.",
      ],
      prompts: [
        "Quand prends-tu chaque jour du temps pour Dieu ?",
        "Que fait Daniel quand il apprend qu’il est interdit de prier ?",
      ],
    },
    quiz: quizFor(6),
  },

  7: {
    intro: {
      headline: "Quatre animaux et un trône",
      body: [
        "À partir d’ici, le livre change. Plus de récits sur Daniel, mais des visions que Daniel voit lui-même, et qui l’effraient.",
        "Quatre animaux sortent de la mer. Puis un trône est placé, et quelqu’un vient avec les nuées.",
      ],
      watchFor: [
        "D’où viennent les animaux, et d’où vient le fils de l’homme",
        "Qui reçoit finalement le royaume",
        "La réaction de Daniel lui-même au dernier verset",
      ],
    },
    word: { readingCue: "Cette vision est parallèle au songe du chapitre 2, mais vue cette fois de l’intérieur." },
    depth: {
      body: [
        "Le chapitre 2 montre les empires comme une statue impressionnante : c’est ainsi que les hommes voient le pouvoir. Le chapitre 7 montre les mêmes empires comme des bêtes féroces sorties d’une mer agitée : c’est ainsi que Dieu les voit.",
        "Le « fils de l’homme » du verset 13 vient avec les nuées vers l’ancien des jours. Jésus emploie précisément ce titre pour lui-même, et il cite ce verset lors de son interrogatoire : le souverain sacrificateur comprend immédiatement ce qu’il veut dire.",
      ],
      terms: [
        { term: "L’ancien des jours", meaning: "Image de Dieu comme juge éternel ; le vêtement blanc et les cheveux évoquent la pureté et l’autorité." },
        { term: "Un temps, des temps, et la moitié d’un temps", meaning: "Une période limitée d’oppression. L’expression revient au chapitre 12 et dans l’Apocalypse." },
      ],
    },
    reflection: {
      question: "Qu’est-ce que cela signifie pour toi que le royaume de Dieu ne passera jamais ?",
      practices: [
        "Écris côte à côte ce qui arrive aux quatre animaux et ce qui arrive au fils de l’homme.",
        "Cherche un passage où Jésus se nomme le Fils de l’homme, et lis-le.",
        "Nomme un souci concernant l’avenir qui devient plus petit si le verset 14 est vrai.",
      ],
      memoryVerse: "Daniel 7.14",
      prompts: [
        "Quels animaux Daniel voit-il dans son songe ?",
        "Que reçoit le peuple de Dieu d’après le verset 27 ?",
      ],
    },
    quiz: quizFor(7),
  },

  8: {
    intro: {
      headline: "Le bélier, le bouc et la petite corne",
      body: [
        "Cette vision est plus nette que la précédente : l’ange nomme les empires. La Médie et la Perse, et la Grèce.",
        "Puis vient une corne qui s’élève contre le service du sanctuaire. Daniel en tombe malade.",
      ],
      watchFor: [
        "Quels deux empires sont explicitement nommés",
        "Ce qui arrive au sacrifice perpétuel",
        "Comment Daniel conclut ce chapitre",
      ],
    },
    word: { readingCue: "À partir du verset 15, Gabriel explique lui-même la vision : lis cette explication à côté de l’image." },
    depth: {
      body: [
        "La grande corne du bouc, qui se brise et est remplacée par quatre autres, est presque unanimement comprise comme Alexandre le Grand et les quatre généraux qui se partagèrent son empire.",
        "La « petite corne » n’est pas ici la même qu’au chapitre 7 : celle-là sortait du quatrième empire, celle-ci du troisième. Le livre montre deux figures qui font la même chose : s’élever contre Dieu et son sanctuaire.",
      ],
      terms: [
        { term: "Le sacrifice perpétuel", meaning: "Le sacrifice quotidien du matin et du soir dans le temple ; le supprimer signifie mettre fin au culte." },
        { term: "2300 soirs et matins", meaning: "Le temps qui s’écoule jusqu’à ce que le sanctuaire soit purifié. Il existe différentes interprétations sur le décompte exact." },
      ],
    },
    reflection: {
      question: "Que fais-tu d’un passage de la Bible que tu ne comprends pas ?",
      practices: [
        "Cherche quels empires sont nommés ici, et où ils se situent dans l’histoire.",
        "Écris ce que la vision provoque chez Daniel à la fin du chapitre, et quand tu as ressenti quelque chose de semblable.",
        "Relis le chapitre en faisant attention uniquement à ce qui est dit du temps.",
      ],
      prompts: [
        "Que fait Daniel après avoir été malade (verset 27) ?",
        "Peux-tu faire confiance à Dieu sans tout comprendre ?",
      ],
    },
    quiz: quizFor(8),
  },

  9: {
    intro: {
      headline: "Il lut, et il pria",
      body: [
        "Daniel lit Jérémie et compte : soixante-dix ans. L’exil touche à sa fin. Sa réaction à cette bonne promesse est remarquable : il ne se repose pas, il se met à prier.",
        "La prière qui suit est l’une des plus profondes confessions de péché de la Bible. Et observe le mot qui revient sans cesse : nous.",
      ],
      watchFor: [
        "Combien de fois Daniel dit « nous », alors que lui-même était resté fidèle",
        "Sur quoi il fonde sa supplication : pas sur le mérite",
        "Quand Gabriel vient : au moment de l’offrande du soir",
      ],
    },
    word: { readingCue: "Lis la prière lentement. Ce chapitre est le coeur du livre." },
    depth: {
      body: [
        "Daniel ne prie pas « ils ont péché » mais « nous avons péché ». Il se compte parmi un peuple dont il n’avait pas partagé l’injustice. C’est cela, l’intercession : on se tient sur la brèche, pas à côté.",
        "Les soixante-dix semaines des versets 24 à 27 sont le passage le plus discuté de tout le livre. Ce que les interprétations ont en commun : un Oint vient, il est retranché, et ce n’est pas un accident mais le moyen par lequel l’iniquité est expiée.",
      ],
      terms: [
        { term: "Soixante-dix semaines", meaning: "Littéralement « soixante-dix septaines ». Les interprétations divergent sur la manière de compter ; le but énoncé au verset 24 n’est pas contesté." },
        { term: "Pour l’amour de toi", meaning: "Le seul fondement de la demande de Daniel. Il en appelle au nom de Dieu, et non aux états de service de son peuple." },
      ],
    },
    reflection: {
      question: "Pour quel groupe de personnes veux-tu prier, comme Daniel ?",
      practices: [
        "Écris une confession de péché à la première personne du pluriel, sur quelque chose dans ton Église ou ta famille.",
        "Lis une fois cette semaine la prière de Daniel à voix haute comme ta propre prière.",
        "Souligne combien de fois Daniel dit « nous », et écris ce qu’il fait par là.",
      ],
      prompts: [
        "Que fait Daniel quand il lit dans Jérémie ce que Dieu a promis ?",
        "Pourquoi Daniel demande-t-il pardon à Dieu, d’après le verset 18 ?",
      ],
    },
    quiz: quizFor(9),
  },

  10: {
    intro: {
      headline: "Trois semaines de silence",
      body: [
        "Daniel est en deuil et jeûne pendant trois semaines. Il ne se passe rien. Puis quelqu’un apparaît près du fleuve Hiddékel et dit une chose surprenante : ta prière a été entendue dès le premier jour.",
        "Ce chapitre entrouvre un instant le rideau et montre ce qui se passait pendant ce silence.",
      ],
      watchFor: [
        "Quand la prière a été exaucée, et quand la réponse est arrivée",
        "Ce qui arrive à Daniel dans son corps à la vue de cette figure",
        "Combien de fois il est touché et fortifié",
      ],
    },
    word: { readingCue: "Ce chapitre introduit la longue vision des chapitres 11 et 12." },
    depth: {
      body: [
        "Le « chef du royaume de Perse », qui résiste vingt et un jours, montre que derrière la politique des peuples se livre un combat que Daniel ne pouvait pas voir pendant qu’il priait.",
        "Daniel est touché trois fois : pour se relever, pour pouvoir parler, pour recevoir de la force. Le messager lui donne d’abord ce dont il a besoin pour porter le message.",
      ],
      terms: [
        { term: "Hiddékel", meaning: "Le Tigre, l’un des fleuves de Genèse 2." },
        { term: "Micaël", meaning: "Appelé « l’un des principaux chefs », et au chapitre 12 le grand chef qui défend le peuple de Daniel." },
      ],
    },
    reflection: {
      question: "Que fais-tu quand tu attends une réponse de Dieu ?",
      practices: [
        "Prie cette semaine trois jours de suite pour quelque chose dont tu ne vois pas la réponse.",
        "Écris ce qui, d’après ce chapitre, se passait pendant que Daniel ne remarquait rien.",
        "Choisis quelqu’un pour qui tu prieras cette semaine sans le lui dire.",
      ],
      prompts: [
        "Quand la prière de Daniel a-t-elle été entendue, d’après le verset 12 ?",
        "Que fait l’ange quand Daniel n’a plus de force ?",
      ],
    },
    quiz: quizFor(10),
  },

  11: {
    intro: {
      headline: "Des rois qui viennent et s’en vont",
      body: [
        "Le chapitre prophétique le plus long et le plus détaillé du livre. Roi après roi, campagne après campagne, mariage après trahison.",
        "Ne te laisse pas décourager par la densité. Le message n’est pas dans chaque détail, mais dans le fait même que le détail soit là.",
      ],
      watchFor: [
        "Combien de fois un roi fait « ce qu’il veut », et combien cela dure peu",
        "Ce qui est dit au verset 32 de ceux qui connaissent leur Dieu",
        "Où le texte passe de l’histoire à la fin",
      ],
    },
    word: { readingCue: "Lis ce chapitre d’une traite ; la répétition fait partie du message." },
    depth: {
      body: [
        "Les rois du septentrion et du midi sont les Séleucides et les Ptolémées, les dynasties issues de l’empire d’Alexandre, avec Israël pris en étau entre les deux. La description est si précise que des critiques de l’Antiquité soutenaient déjà qu’elle avait dû être écrite après coup.",
        "Le verset 32 est celui à retenir : « ceux du peuple qui connaîtront leur Dieu agiront avec fermeté ». Au milieu de l’énumération des puissances se trouve une phrase sur les simples croyants.",
      ],
      terms: [
        { term: "Roi du septentrion / du midi", meaning: "Les souverains séleucides établis en Syrie et les Ptolémées d’Égypte." },
        { term: "Le plus beau des pays", meaning: "Israël, situé géographiquement juste entre les deux blocs." },
      ],
    },
    reflection: {
      question: "Où as-tu besoin de la force de Dieu cette semaine ?",
      practices: [
        "Lis le chapitre avec une chronologie à côté et note trois noms que tu y retrouves.",
        "Écris ce que cela signifie pour toi que Dieu connaît l’histoire avec une telle précision.",
        "Nomme une situation où tu n’as pas la vue d’ensemble, et compare-la avec ce qui est dit ici sur le fait de connaître Dieu.",
      ],
      prompts: [
        "Combien de temps les rois de ce chapitre restent-ils au pouvoir ?",
        "Que dit le verset 32 de ceux qui connaissent leur Dieu ?",
      ],
    },
    quiz: quizFor(11),
  },

  12: {
    intro: {
      headline: "Ceux qui dorment se réveilleront",
      body: [
        "La fin du livre. Micaël se lève, vient une détresse comme il n’y en a jamais eu, puis suit la parole la plus claire sur la résurrection de tout l’Ancien Testament.",
        "Daniel demande quelle sera la fin. La réponse qu’il reçoit n’est pas l’explication qu’il cherche.",
      ],
      watchFor: [
        "Ce qui arrive à ceux « qui dorment dans la poussière de la terre »",
        "Ce que Daniel doit faire du livre",
        "La toute dernière phrase qui lui est adressée personnellement",
      ],
    },
    word: { readingCue: "Lis le verset 13 comme la réponse à tout ce que Daniel a vécu dans ce livre." },
    depth: {
      body: [
        "Le verset 2 parle sans détour d’une résurrection pour la vie et pour le jugement. Dans l’Ancien Testament, cette espérance est rarement exprimée aussi clairement ; elle est ici la conclusion de tout le livre.",
        "Daniel n’obtient pas son explication. Il reçoit à la place une mission et une promesse : marche vers ta fin, repose-toi, et tu seras debout pour ton héritage à la fin des jours. Le livre se termine par un engagement personnel, pas par un schéma.",
      ],
      terms: [
        { term: "Scelle le livre", meaning: "Le préserver et le garder jusqu’au temps de la fin : non pas le cacher, mais le mettre en sûreté." },
        { term: "Ton héritage à la fin des jours", meaning: "Littéralement sa part d’héritage ; le même terme que celui employé pour la possession des terres dans le pays promis." },
      ],
    },
    reflection: {
      question: "Que retiens-tu du livre de Daniel ?",
      practices: [
        "Écris avec tes propres mots ce qui est promis à ceux qui se réveilleront.",
        "Nomme quelqu’un qui a été pour toi ce que décrit le verset 3, et fais-le-lui savoir.",
        "Mets la fin de Daniel à côté de la fin de l’Apocalypse et écris ce qui concorde.",
      ],
      memoryVerse: "Daniel 12.3",
      prompts: [
        "Quel récit de Daniel te reste le plus en mémoire ?",
        "Quelle promesse Daniel reçoit-il au dernier verset ?",
        "Quelle habitude de Daniel veux-tu adopter ?",
      ],
      noteTags: ["daniel", "studie"],
    },
    quiz: quizFor(12),
  },
};
