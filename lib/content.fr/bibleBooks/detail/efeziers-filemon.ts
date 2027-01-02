import type { BookDetail } from "../../../content/bibleBooks/types";

/** Contenu propre aux pages des livres, voir BookDetail dans les types. */
export const DETAIL_EFEZIERS_FILEMON: BookDetail[] = [
  {
    slug: "efeziers",
    aboutAnswer:
      "L’épître aux Éphésiens traite de ce que Dieu a fait en Christ pour son Église et de la vie qui en découle. Elle décrit la grâce, l’élection et l’unité des Juifs et des païens en un seul corps, et l’applique à l’Église, au mariage, à la famille et au travail.",
    author: {
      answer:
        "L’épître nomme Paul comme auteur (1.1 ; 3.1). L’Église l’a admis dès le deuxième siècle, mais depuis le dix-neuvième beaucoup de spécialistes optent pour un disciple écrivant au nom de Paul.",
      detail:
        "Qui doute de la paternité de Paul relève les longues phrases solennelles et l’étroite parenté avec les Colossiens. Qui la maintient, comme le font d’ordinaire les commentateurs protestants orthodoxes, fait remarquer que l’épître se présente expressément comme une lettre de l’apôtre prisonnier et que Tychique y est nommé comme porteur (6.21-22), comme en Colossiens 4.7. Selon eux, un autre sujet et une autre situation expliquent les différences de style.",
    },
    date: {
      answer:
        "Si Paul est l’auteur, il a écrit les Éphésiens pendant une captivité, probablement à Rome vers 60-62 après Jésus-Christ, dans la même période que les Colossiens et Philémon.",
      detail:
        "Paul avait travaillé environ trois ans à Éphèse (Actes 20.31), la grande ville portuaire d’Asie au célèbre temple de Diane. Dans un certain nombre de manuscrits anciens, les mots « à Éphèse » manquent en 1.1, et l’épître ne contient presque pas de salutations personnelles. Beaucoup de commentateurs pensent donc à une lettre circulaire pour plusieurs Églises de la province. Les lecteurs étaient en grande partie des païens convertis, qui devaient apprendre qu’ils appartenaient pleinement au peuple de Dieu.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Ce que Dieu a fait",
        text: "Après la salutation vient en 1.3-14 une seule longue louange : le Père élit, le Fils rachète, l’Esprit scelle. Paul prie que les lecteurs voient combien grande est leur espérance. Le chapitre 2 décrit le passage de la mort à la vie, et comment des païens d’abord étrangers sont maintenant concitoyens. Au chapitre 3, Paul expose son propre appel et demande pour eux la connaissance de l’amour de Christ.",
      },
      {
        range: "4-5",
        chapter: 4,
        title: "Comment vivre alors",
        text: "Un seul corps, un seul Esprit, un seul Seigneur, une seule foi : les dons que Christ monté au ciel a faits servent à édifier l’Église jusqu’à la maturité. Vient ensuite le dépouillement du vieil homme et le revêtement de l’homme nouveau, très concrètement : ne pas mentir, ne pas dérober, aucune parole amère. Le chapitre 5 appelle à marcher comme des enfants de lumière et peint le mariage comme une image de Christ et de son Église.",
      },
      {
        range: "6",
        chapter: 6,
        title: "Le combat",
        text: "Les règles de la maison se poursuivent : enfants et parents, serviteurs et maîtres, chaque fois en regardant au Seigneur qui est au-dessus des uns et des autres. Puis Paul élargit l’horizon. Le véritable combat n’est pas contre la chair et le sang, mais contre des puissances spirituelles. Il y faut toutes les armes de Dieu, depuis la ceinture de la vérité jusqu’à l’épée de l’Esprit, et la prière en tout temps.",
      },
    ],
    themes: [
      {
        title: "La grâce seule",
        text: "Le chapitre 2 est l’un des résumés les plus clairs de l’Évangile : morts par les offenses, rendus à la vie avec Christ, sauvés par grâce, par le moyen de la foi et non par les oeuvres (2.1-9). Les bonnes oeuvres ne sont pas une condition, mais le but pour lequel Dieu nous a créés en Christ (2.10).",
      },
      {
        title: "L’Église comme un seul corps",
        text: "Christ est le chef, l’Église est son corps (1.22-23). Juifs et païens sont devenus ensemble un seul homme nouveau et sont édifiés en un temple où Dieu habite par l’Esprit (2.19-22). Cette unité est donnée, mais doit aussi être conservée avec effort (4.3).",
      },
      {
        title: "La marche de l’homme nouveau",
        text: "Le mot « marcher » revient sans cesse : autrefois selon le train de ce monde (2.2), maintenant d’une manière digne de la vocation (4.1), dans la charité (5.2) et comme des enfants de lumière (5.8). La foi devient visible dans la parole, le travail, le mariage et la famille.",
      },
    ],
    passages: [
      {
        ref: "Éphésiens 1:3-14",
        chapter: 1,
        title: "La grande louange",
        text: "En grec, une seule phrase continue sur l’élection, la rédemption et le sceau du Saint-Esprit, à la louange de la gloire de Dieu.",
      },
      {
        ref: "Éphésiens 2:8-10",
        chapter: 2,
        title: "Sauvés par grâce",
        text: "Sauvés par le moyen de la foi, comme un don de Dieu, et créés pour de bonnes oeuvres que Dieu a préparées d’avance.",
      },
      {
        ref: "Éphésiens 2:11-22",
        chapter: 2,
        title: "Le mur de séparation renversé",
        text: "Christ est notre paix : Juifs et païens ont ensemble, par un même Esprit, accès auprès du Père.",
      },
      {
        ref: "Éphésiens 3:14-21",
        chapter: 3,
        title: "Prière pour connaître l’amour de Christ",
        text: "Paul fléchit les genoux et prie que les lecteurs puissent comprendre la largeur, la longueur, la profondeur et la hauteur de l’amour de Christ.",
      },
      {
        ref: "Éphésiens 5:22-33",
        chapter: 5,
        title: "Mari et femme",
        text: "Le mariage, image de Christ et de l’Église, avec pour mesure un amour qui va jusqu’au don de soi.",
      },
      {
        ref: "Éphésiens 6:10-20",
        chapter: 6,
        title: "Les armes de Dieu",
        text: "Tenir ferme dans le combat spirituel, avec la vérité, la justice, la foi, le salut, la parole et la prière.",
      },
    ],
    inScripture: [
      "Actes 19 et 20 racontent comment est née l’Église d’Éphèse et comment Paul, à Milet, a pris congé de ses anciens. Les Éphésiens sont tout proches des Colossiens : beaucoup de sujets et même de formules se retrouvent dans les deux épîtres. Paul lit aussi l’Ancien Testament : le Psaume 68 sur le roi monté dans les hauteurs qui fait des dons (4.8), le mariage d’après Genèse 2.24 (5.31) et le commandement d’honorer son père et sa mère (6.2).",
      "Christ est au centre. Dieu l’a ressuscité des morts et placé au-dessus de toute domination et de toute puissance (1.20-21), toutes choses sont réunies en lui (1.10), et par la croix il a fait la paix entre Dieu et les hommes et des hommes entre eux (2.14-16). L’épître fait de cette confession un chant de louange.",
    ],
    readingTip:
      "Lis d’abord les Éphésiens d’une traite ; cela prend environ vingt minutes. Marque ensuite les deux prières (1.15-23 et 3.14-21) et la charnière en 4.1. Dans la seconde partie, sois attentif au mot « marcher », et lis les armes du chapitre 6 comme la conclusion de toute l’épître : c’est un appel à l’Église dans son ensemble, non à un combattant solitaire.",
    related: [
      { slug: "colossenzen", reason: "L’épître soeur, de la même captivité, avec beaucoup des mêmes sujets développés plus brièvement." },
      { slug: "romeinen", reason: "La grâce, la foi et l’union des Juifs et des païens, longuement argumentées." },
      { slug: "handelingen", reason: "Les chapitres 19 et 20 racontent comment est née l’Église d’Éphèse." },
    ],
  },
  {
    slug: "filippenzen",
    aboutAnswer:
      "L’épître aux Philippiens est une lettre de remerciement que Paul, en prison, adresse à l’Église de Philippes. Elle parle de la joie en Christ, de l’unité à l’exemple de l’abaissement de Christ et du contentement en toute circonstance.",
    author: {
      answer:
        "Paul, avec Timothée, nommé dans l’en-tête (1.1). La paternité paulinienne de cette épître est presque universellement admise, même par les spécialistes critiques.",
      detail:
        "L’épître est pénétrée de détails personnels : ses liens connus dans tout le prétoire (1.13), le don apporté par Épaphrodite et la grave maladie de celui-ci (2.25-30), les salutations de « ceux de la maison de César » (4.22). Certains commentateurs se demandent si les Philippiens réunissent plusieurs courtes lettres, à cause du brusque changement de ton en 3.2. D’autres y voient simplement un épistolier plein de vie. Pour l’interprétation, cela importe peu.",
    },
    date: {
      answer:
        "Probablement pendant la captivité de Paul à Rome, vers 60-62 après Jésus-Christ. Certains commentateurs pensent à une captivité antérieure à Éphèse, au milieu des années cinquante.",
      detail:
        "Philippes était une colonie romaine de Macédoine, peuplée de vétérans et de leurs descendants, et fière de son droit de cité romain. C’est la première Église que Paul ait fondée en Europe (Actes 16). Dès le début, elle le soutint par des dons, seule Église à le faire en ce temps-là (4.15-16). Quand elle apprit qu’il était prisonnier, elle lui envoya Épaphrodite avec du secours. Cette lettre repartit chez elle avec lui.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Prisonnier et joyeux",
        text: "Paul rend grâces à Dieu chaque fois qu’il se souvient des Philippiens et prie que leur amour augmente en connaissance et en pleine intelligence. Puis il raconte que sa captivité a justement servi au progrès de l’Évangile : ses gardes en entendent parler et d’autres frères prêchent avec plus d’assurance. Qu’il vive ou qu’il meure, Christ sera glorifié. En attendant, l’Église doit tenir ferme d’un même coeur, sans se laisser effrayer par les adversaires.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Les mêmes sentiments",
        text: "L’unité demande l’humilité : regarder les autres comme supérieurs à soi-même. Paul renvoie pour cela à Christ, qui s’est humilié jusqu’à la mort de la croix et que Dieu a souverainement élevé. Vient ensuite l’ordre de travailler à son salut avec crainte et tremblement, car c’est Dieu qui produit le vouloir et le faire. Timothée et Épaphrodite apparaissent comme des exemples vivants de gens qui ne cherchent pas leurs propres intérêts.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Tout comme une perte",
        text: "Avec un avertissement sévère contre ceux qui veulent imposer la circoncision, Paul aligne son propre passé : origine, tribu, zèle pour la loi et conduite irréprochable. Tout cela est une perte au regard de la connaissance de Christ et de la justice qui vient de Dieu par la foi. Il n’a pas encore atteint le but, mais il court vers lui. Qui est citoyen des cieux attend le Sauveur qui transformera aussi le corps.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Paix et contentement",
        text: "Deux femmes qui ont combattu avec Paul pour l’Évangile sont exhortées à s’entendre. Viennent de courtes consignes : réjouissez-vous dans le Seigneur, ne vous inquiétez de rien, faites connaître vos besoins à Dieu avec des actions de grâces. Paul remercie pour le don, mais montre qu’il n’en dépend pas : il peut supporter la disette et l’abondance par Christ qui le fortifie.",
      },
    ],
    themes: [
      {
        title: "La joie dans le Seigneur",
        text: "Dans cette épître, la joie n’est pas une humeur qui dépend des circonstances. Paul se réjouit en prison parce que Christ est annoncé (1.18), et il appelle l’Église à se réjouir toujours dans le Seigneur (4.4). La source n’en est pas en eux-mêmes, mais en Christ.",
      },
      {
        title: "L’exemple de Christ",
        text: "L’abaissement et l’élévation de Christ en 2.5-11 sont le coeur de l’épître. Paul s’en sert comme mesure de la vie en commun : ne pas chercher son propre honneur, mais l’intérêt des autres. Timothée, Épaphrodite et Paul lui-même sont dépeints comme des imitateurs de ce modèle (3.17).",
      },
      {
        title: "La justice par la foi",
        text: "Au chapitre 3 se trouve le témoignage personnel de Paul sur la justification : non pas sa propre justice, celle qui vient de la loi, mais celle qui vient de Dieu par la foi en Christ (3.9). Qui la connaît compte tout autrement : ce qui paraissait d’abord un gain se révèle une perte (3.7-8).",
      },
    ],
    passages: [
      {
        ref: "Philippiens 1:21",
        chapter: 1,
        title: "Christ est ma vie",
        text: "« Car Christ est ma vie, et la mort m’est un gain. » Paul met en balance la vie et la mort.",
      },
      {
        ref: "Philippiens 2:5-11",
        chapter: 2,
        title: "L’hymne à Christ",
        text: "Christ s’abaisse jusqu’à la mort de la croix, et Dieu lui donne le nom qui est au-dessus de tout nom.",
      },
      {
        ref: "Philippiens 3:7-13",
        chapter: 3,
        title: "Courir vers le but",
        text: "Tout tenir pour une perte afin de connaître Christ, oublier ce qui est en arrière et se porter vers ce qui est en avant.",
      },
      {
        ref: "Philippiens 4:4-7",
        chapter: 4,
        title: "Réjouissez-vous dans le Seigneur",
        text: "Point d’inquiétude, mais la prière avec des actions de grâces, et la paix de Dieu qui surpasse toute intelligence.",
      },
      {
        ref: "Philippiens 4:11-13",
        chapter: 4,
        title: "Le secret du contentement",
        text: "Être content dans la disette comme dans l’abondance : tout pouvoir par Christ qui fortifie.",
      },
    ],
    inScripture: [
      "Actes 16 raconte les débuts de l’Église de Philippes : un lieu de prière près d’une rivière, une marchande de pourpre de Thyatire et un geôlier qui demanda en pleine nuit ce qu’il devait faire pour être sauvé. Que Paul et Silas aient été là les pieds dans les ceps et aient pourtant chanté les louanges de Dieu colore la joie de cette épître plus tardive.",
      "L’hymne du chapitre 2 reprend Ésaïe 45.23, où l’Éternel dit que tout genou fléchira devant lui. Paul l’applique à Jésus et le confesse ainsi comme le Seigneur qui est Dieu lui-même. Compare aussi 2 Corinthiens 8.9 sur Christ, qui s’est fait pauvre pour nous enrichir.",
    ],
    readingTip:
      "Les Philippiens se lisent en un quart d’heure. À une seconde lecture, note chaque apparition de la joie ou du verbe se réjouir, et écris à côté ce qui réjouit Paul. Lis ensuite 2.5-11 dans son contexte, précédé de 2.1-4 : tu vois alors que l’hymne est destiné à changer ta manière d’être avec les autres croyants.",
    related: [
      { slug: "handelingen", reason: "Le chapitre 16 raconte comment est née l’Église de Philippes, avec Lydie et le geôlier." },
      { slug: "colossenzen", reason: "Une épître de captivité également, avec un hymne à la grandeur de Christ." },
      { slug: "2-corinthiers", reason: "Paul sur le don, la faiblesse et la force, et les généreuses Églises de Macédoine." },
    ],
  },
  {
    slug: "colossenzen",
    aboutAnswer:
      "L’épître aux Colossiens traite de la plénitude de Christ. Paul écrit contre un enseignement qui voulait compléter la foi par des règles, des fêtes et un culte des anges, et montre que qui a Christ ne manque de rien. Puis il décrit la vie de l’homme nouveau.",
    author: {
      answer:
        "L’épître nomme Paul et Timothée comme expéditeurs (1.1). L’Église a toujours reconnu Paul pour auteur ; une partie de la science moderne pense à un disciple écrivant après sa mort.",
      detail:
        "Le doute vient surtout du style et de la doctrine très développée sur Christ et l’Église. En même temps, l’épître se rattache étroitement à Philémon : les mêmes personnes sont saluées, parmi lesquelles Onésime, Archippe, Épaphras, Marc, Luc et Démas (4.9-17 ; Philémon 1.2, 23-24). Beaucoup de commentateurs, surtout protestants orthodoxes, y voient un sérieux indice que Paul a écrit les deux lettres dans la même situation. À la fin, il trace la salutation de sa propre main (4.18).",
    },
    date: {
      answer:
        "Si Paul est l’auteur, l’épître date de sa captivité, probablement à Rome vers 60-62 après Jésus-Christ. Qui pense à un disciple la place le plus souvent dans les années soixante-dix ou quatre-vingt.",
      detail:
        "Colosses était une petite ville de la vallée du Lycus, dans l’actuelle Turquie, près de Laodicée et d’Hiérapolis. Paul n’y était pas allé lui-même (2.1). L’Église avait reçu l’Évangile d’Épaphras (1.7), sans doute à l’époque où Paul travaillait longuement à Éphèse. Épaphras fit rapport à Paul, y compris sur un enseignement qui impressionnait par des visions, des règles strictes et la vénération des anges. Tychique et Onésime portèrent la lettre (4.7-9).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "La grandeur de Christ",
        text: "Paul rend grâces pour la foi, la charité et l’espérance de l’Église, et demande pour elle la connaissance de la volonté de Dieu et la force d’une entière persévérance. Vient l’hymne à Christ, créateur, soutien et chef de l’Église, qui a fait la paix par le sang de sa croix. Paul termine par sa propre charge : faire connaître le mystère, Christ en vous, l’espérance de la gloire.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Contre la fausse doctrine",
        text: "Paul met en garde contre la philosophie et la vaine tromperie selon la tradition des hommes. En Christ habite corporellement toute la plénitude de la divinité, et en lui les croyants ont tout pleinement : circoncis, ensevelis et ressuscités. L’acte qui les condamnait a été cloué à la croix. Personne n’a donc à se laisser juger au sujet du manger, du boire ou des fêtes ; de telles prescriptions ont une apparence de sagesse, mais ne servent à rien contre la chair.",
      },
      {
        range: "3",
        chapter: 3,
        title: "L’homme nouveau",
        text: "Qui est ressuscité avec Christ cherche les choses d’en haut. Cela a des conséquences : faire mourir les désirs terrestres, rejeter la colère et le mensonge, et se revêtir de miséricorde, de bonté, d’humilité et de pardon. Dans l’Église, la distinction entre Grec et Juif, esclave et libre, ne compte plus. Le chapitre s’achève sur la famille et le travail, où tout peut se faire au nom du Seigneur Jésus.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Conclusion",
        text: "Paul demande la prière pour qu’une porte s’ouvre à la parole, et une sage conduite envers ceux du dehors : une parole toujours accompagnée de grâce, assaisonnée de sel. Suit une longue série de noms, depuis Tychique et Onésime jusqu’à Épaphras, qui combat toujours pour l’Église dans ses prières. La lettre doit aussi être lue à Laodicée.",
      },
    ],
    themes: [
      {
        title: "Christ suffit",
        text: "Le coeur de l’épître est en 2.9-10 : en Christ habite toute la plénitude de la divinité, et en lui les croyants ont tout pleinement. Qui cherche davantage dans des règles, des expériences ou des intermédiaires ne s’attache pas au chef, dit Paul (2.19).",
      },
      {
        title: "Christ au-dessus de toutes les puissances",
        text: "L’hymne de 1.15-20 dit que par Christ tout a été créé, trônes, dignités, dominations et autorités. Les puissances spirituelles sur lesquelles on spéculait à Colosses lui sont donc aussi soumises. À la croix, il les a dépouillées et les a livrées publiquement en spectacle (2.15).",
      },
      {
        title: "Vivre à partir de la résurrection",
        text: "Le chapitre 3 commence par une condition : si donc vous êtes ressuscités avec Christ. La vie nouvelle n’est pas un perfectionnement de soi, mais l’effet de ce qui est déjà vrai. La vie du croyant est cachée avec Christ en Dieu (3.3), et cela détermine sa façon de parler, de pardonner et de travailler.",
      },
    ],
    passages: [
      {
        ref: "Colossiens 1:15-20",
        chapter: 1,
        title: "L’hymne à Christ",
        text: "Christ, image de Dieu, créateur et chef de l’Église, qui a fait la paix par le sang de sa croix.",
      },
      {
        ref: "Colossiens 1:27",
        chapter: 1,
        title: "Christ en vous",
        text: "Le mystère caché durant des siècles et maintenant connu parmi les païens : Christ en vous, l’espérance de la gloire.",
      },
      {
        ref: "Colossiens 2:13-15",
        chapter: 2,
        title: "L’acte cloué à la croix",
        text: "La dette est effacée et clouée à la croix, et les puissances sont livrées publiquement en spectacle.",
      },
      {
        ref: "Colossiens 3:1-4",
        chapter: 3,
        title: "Cherchez les choses d’en haut",
        text: "Ressuscités avec Christ, la vie cachée en Dieu, dans l’attente du jour où il paraîtra.",
      },
      {
        ref: "Colossiens 3:12-17",
        chapter: 3,
        title: "Les vêtements neufs",
        text: "Se revêtir de miséricorde, d’humilité et de pardon, avec la charité comme lien de la perfection et la reconnaissance en tout.",
      },
    ],
    inScripture: [
      "Les Colossiens font partie des épîtres de la captivité, avec les Éphésiens, les Philippiens et Philémon. Ils partagent avec les Éphésiens beaucoup de sujets et les règles de la maison pour mari et femme, enfants et parents, esclaves et maîtres ; avec Philémon, les noms des salutations. Laodicée, la ville voisine nommée en 4.16, reçoit plus tard son propre message en Apocalypse 3.14-22.",
      "L’hymne de 1.15-20 se tient à côté de Jean 1.1-3 et d’Hébreux 1.2-3 pour témoigner que le Fils par qui tout a été créé est aussi celui par qui tout est réconcilié. La lutte contre les prescriptions sur les aliments et les sabbats fait penser aux Galates ; d’après 2.17, ces choses étaient l’ombre de ce qui devait venir, mais le corps est en Christ.",
    ],
    readingTip:
      "Lis lentement l’hymne de 1.15-20 et note tout ce qui y est dit de Christ ; tu arrives à plus de dix affirmations. Lis ensuite le chapitre 2 avec cette liste à côté et demande-toi, à chaque règle de la fausse doctrine, ce que l’hymne en dit déjà. Lis alors les chapitres 3 et 4 comme la réponse à la question de savoir comment cette foi se voit à la maison et au travail.",
    related: [
      { slug: "efeziers", reason: "L’épître soeur : beaucoup des mêmes sujets, développés plus largement autour de l’Église comme corps." },
      { slug: "filemon", reason: "Le billet personnel parti avec les mêmes messagers vers la même ville." },
      { slug: "hebreeen", reason: "Encore une épître qui montre que Christ est au-dessus des anges et des ombres." },
    ],
  },
  {
    slug: "1-thessalonicenzen",
    aboutAnswer:
      "La première épître aux Thessaloniciens est une lettre de Paul à une jeune Église sous pression. Il rend grâces à Dieu pour leur foi, justifie sa propre conduite, appelle à une vie sainte et les console par l’avènement de Christ, notamment au sujet de ceux qui sont déjà morts.",
    author: {
      answer:
        "Paul, avec Silvain et Timothée, nommés dans l’en-tête (1.1). Presque tous les commentateurs, même critiques, la tiennent pour une lettre authentique de Paul.",
      detail:
        "Silvain est le Silas des Actes, qui voyagea avec Paul à travers la Macédoine. Le pluriel « nous » court dans toute la lettre, bien qu’en quelques endroits Paul parle clairement pour lui-même (2.18 ; 3.5). À la fin, il conjure les lecteurs de faire lire la lettre à tous les frères (5.27) : signe ancien que de telles lettres étaient lues dans l’assemblée, à côté des Écritures de l’Ancien Testament.",
    },
    date: {
      answer:
        "Vers 50-51 après Jésus-Christ, de Corinthe, pendant le deuxième voyage missionnaire de Paul. C’est donc l’un des plus anciens écrits du Nouveau Testament.",
      detail:
        "Thessalonique était la capitale de la province de Macédoine, un port animé sur la Via Egnatia. D’après Actes 17, Paul y parla trois sabbats dans la synagogue ; puis des troubles éclatèrent et il dut partir de nuit. Les nouveaux croyants, en grande partie des païens convertis (1.9), restèrent exposés à l’opposition de leurs concitoyens. D’Athènes, Paul renvoya Timothée voir comment les choses allaient (3.1-2). Les bonnes nouvelles qu’il rapporta sont l’occasion directe de cette lettre.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Regard en arrière",
        text: "Paul rend grâces à Dieu pour l’oeuvre de leur foi, le travail de leur charité et la fermeté de leur espérance. Leur conversion est devenue célèbre dans toute la Macédoine et l’Achaïe. Il leur rappelle sa conduite parmi eux : sans paroles flatteuses ni cupidité, plein de soin comme une nourrice pour ses enfants. Comme il ne pouvait venir lui-même, il envoya Timothée, et les nouvelles de leur foi et de leur charité lui redonnèrent courage.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Une vie sainte et les morts",
        text: "Vient maintenant l’enseignement. La volonté de Dieu, c’est leur sanctification : la pureté sexuelle, ne faire tort à personne, et un amour fraternel qui se montre dans une vie paisible et le travail de ses mains. Puis la question qui occupait l’Église. Ceux qui dorment en Jésus ne sont pas oubliés : à l’avènement du Seigneur, ils ressusciteront les premiers, et avec les vivants ils seront enlevés pour être toujours avec le Seigneur.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Veiller",
        text: "Sur les temps et les moments, Paul n’a pas besoin d’écrire : le jour du Seigneur vient à l’improviste. Mais les croyants sont des enfants de la lumière et il ne les surprend pas. Ils sont sobres, revêtus de la cuirasse de la foi et de la charité et du casque de l’espérance du salut. La fin est une suite rapide d’exhortations sur les conducteurs, les faibles, la prière et la prophétie, close par le voeu d’une sanctification entière.",
      },
    ],
    themes: [
      {
        title: "Foi, charité et espérance",
        text: "La triade de 1.3 revient en 5.8 et porte l’épître. La foi pousse à des oeuvres, la charité à l’effort, et l’espérance rend patient. Paul ne loue pas l’Église pour ses succès, mais pour ces trois choses en un temps de tribulation.",
      },
      {
        title: "L’avènement, une consolation",
        text: "Chaque chapitre se termine par une mention de la venue de Christ (1.10 ; 2.19 ; 3.13 ; 4.17 ; 5.23). Cette attente n’est pas matière à spéculation, mais à consolation et à sanctification : « Consolez-vous donc les uns les autres par ces paroles » (4.18).",
      },
      {
        title: "Un exemple droit",
        text: "Paul renvoie à sa propre conduite : il a travaillé nuit et jour pour n’être à charge à personne (2.9) et n’a pas recherché la gloire des hommes. L’Évangile et la manière de vivre vont ensemble. L’Église est devenue à son tour un modèle pour tous les croyants de Macédoine et d’Achaïe (1.7).",
      },
    ],
    passages: [
      {
        ref: "1 Thessaloniciens 1:9-10",
        chapter: 1,
        title: "Des idoles vers Dieu",
        text: "Un court résumé de la conversion : abandonner les idoles, servir le Dieu vivant et attendre des cieux son Fils.",
      },
      {
        ref: "1 Thessaloniciens 2:1-12",
        chapter: 2,
        title: "Comme une nourrice, comme un père",
        text: "Paul décrit son service par les images du soin maternel et de l’exhortation paternelle.",
      },
      {
        ref: "1 Thessaloniciens 4:13-18",
        chapter: 4,
        title: "Ceux qui dorment",
        text: "Ne pas s’affliger comme ceux qui n’ont point d’espérance : les morts en Christ ressusciteront premièrement.",
      },
      {
        ref: "1 Thessaloniciens 5:1-11",
        chapter: 5,
        title: "Enfants de la lumière",
        text: "Le jour vient comme un voleur dans la nuit, mais qui est du jour veille et reste sobre.",
      },
      {
        ref: "1 Thessaloniciens 5:16-18",
        chapter: 5,
        title: "Trois brèves consignes",
        text: "Être toujours joyeux, prier sans cesse et rendre grâces en toutes choses : telle est la volonté de Dieu en Jésus-Christ.",
      },
    ],
    inScripture: [
      "Actes 17.1-10 raconte ce qui a précédé : la prédication à la synagogue, la conversion de beaucoup de Grecs craignant Dieu et de femmes de qualité, et l’émeute autour de la maison de Jason. L’attachement durable de Paul ressort aussi d’Actes 20, où il traverse de nouveau la Macédoine. La seconde épître à la même Église suit de près la première et corrige un malentendu sur le jour du Seigneur.",
      "L’espérance de la résurrection rejoint 1 Corinthiens 15, où Paul développe le même sujet plus largement, et les paroles de Jésus sur le jour qui vient comme un voleur (Matthieu 24.43-44). Dans toute la lettre, Jésus est le Fils qu’on attend des cieux et qui nous délivre de la colère à venir (1.10).",
    ],
    readingTip:
      "Lis d’abord Actes 17.1-10, pour savoir combien le séjour de Paul à Thessalonique fut court. Lis ensuite l’épître et marque de deux couleurs ce qui est regard en arrière et ce qui est enseignement. À la fin de chaque chapitre, remarque la mention de la venue de Christ, et lis 4.13-18 à voix haute comme une parole de consolation, telle que Paul la destinait à être dite près d’une tombe.",
    related: [
      { slug: "2-thessalonicenzen", reason: "La seconde épître à la même Église, avec une correction au sujet du jour du Seigneur." },
      { slug: "1-corinthiers", reason: "Le chapitre 15 traite en détail de la résurrection des morts." },
      { slug: "handelingen", reason: "Le chapitre 17 décrit le court et tumultueux séjour de Paul à Thessalonique." },
    ],
  },
  {
    slug: "2-thessalonicenzen",
    aboutAnswer:
      "La seconde épître aux Thessaloniciens est une courte lettre de Paul qui encourage une Église persécutée et redresse un malentendu. Le jour du Seigneur n’est pas encore là ; l’apostasie doit venir d’abord. En attendant, chacun doit continuer à travailler paisiblement.",
    author: {
      answer:
        "L’épître nomme Paul, Silvain et Timothée comme expéditeurs et se termine par la salutation de la propre main de Paul (3.17). L’Église l’a toujours lue comme une lettre de Paul ; une partie de la science moderne en doute.",
      detail:
        "Ce doute vient surtout de la forte ressemblance avec la première épître, jointe à un ton plus froid et à un autre accent sur la fin des temps : dans la première, le jour vient à l’improviste, dans la seconde des signes le précèdent. Qui maintient la paternité de Paul relève la question nouvelle qui se posait entre-temps et l’insistance sur sa signature, justement parce qu’une lettre circulait peut-être sous son nom (2.2). Les deux accents se trouvent aussi côte à côte dans le discours de Jésus sur la fin des temps.",
    },
    date: {
      answer:
        "Si Paul est l’auteur, peu après la première épître, vers 51 après Jésus-Christ, encore de Corinthe. Qui pense à un auteur plus tardif place la lettre vers la fin du premier siècle.",
      detail:
        "La situation à Thessalonique ne s’était pas améliorée. L’Église supportait des persécutions et des tribulations (1.4), et en même temps elle était troublée par la nouvelle que le jour de Christ serait déjà là. Paul nomme trois sources possibles : une inspiration, une parole ou une lettre qu’on lui attribuait (2.2). Les conséquences étaient pratiques : certains vivaient dans le désordre et se faisaient entretenir. Paul écrit pour consoler, redresser et rétablir l’ordre.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Persévérer sous la persécution",
        text: "Paul rend grâces à Dieu de ce que leur foi fait de grands progrès et que leur charité abonde, malgré toutes les tribulations ; il s’en glorifie même auprès d’autres Églises. La souffrance n’est pas le signe que Dieu les a oubliés. Il fera justice lorsque le Seigneur Jésus apparaîtra du ciel : l’affliction à ceux qui affligent, le repos aux affligés. Le chapitre se clôt par une prière pour que le nom de Christ soit glorifié en eux.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Le jour du Seigneur",
        text: "Ne vous laissez pas facilement ébranler, écrit Paul. Il faut d’abord que l’apostasie arrive et que paraisse l’homme du péché, qui s’élève au-dessus de tout ce qu’on appelle Dieu. Quelque chose le retient encore. À l’avènement de Christ, celui-ci le détruira par le souffle de sa bouche. En face de cela se placent la reconnaissance pour l’élection de Dieu et l’appel à demeurer fermes et à retenir les instructions reçues.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Au travail",
        text: "Paul demande la prière pour que la parole se répande et exprime sa confiance : le Seigneur est fidèle. Puis il devient concret. Quelques-uns vivent dans le désordre, ne travaillent pas et se mêlent des affaires d’autrui. Ils doivent travailler paisiblement et manger leur propre pain. L’Église ne doit pas les traiter en ennemis, mais les avertir comme des frères. La lettre se termine par un souhait de paix et la signature de Paul.",
      },
    ],
    themes: [
      {
        title: "Le juste jugement de Dieu",
        text: "Le chapitre 1 place la souffrance de l’Église à la lumière de la justice de Dieu. Dieu voit ce qui se passe et le rendra (1.6-7). Cela ne rend pas les croyants vindicatifs, mais fermes : ils peuvent lui laisser le jugement et rester fidèles en attendant.",
      },
      {
        title: "La sobriété sur la fin des temps",
        text: "Paul prend l’avenir au sérieux, mais refuse la panique. Certaines choses doivent précéder, Dieu tient le temps en sa main, et le mal a une limite : l’homme du péché est anéanti par l’avènement de Christ (2.8). Qui le sait ne se laisse pas emporter par les rumeurs (2.2).",
      },
      {
        title: "Le travail, une vocation",
        text: "Le travail ordinaire ne détourne pas de l’attente de Christ, il en fait partie. Paul lui-même a travaillé nuit et jour dans la peine et dans le labeur (3.8), pour donner l’exemple. La règle de 3.10 vise qui ne veut pas travailler, et elle est suivie d’une exhortation à tous : « ne vous lassez pas de faire le bien » (3.13).",
      },
    ],
    passages: [
      {
        ref: "2 Thessaloniciens 1:6-10",
        chapter: 1,
        title: "L’apparition du Seigneur Jésus",
        text: "Christ apparaît du ciel avec les anges de sa puissance, pour faire justice et être glorifié dans ses saints.",
      },
      {
        ref: "2 Thessaloniciens 2:1-12",
        chapter: 2,
        title: "L’homme du péché",
        text: "Le passage le plus difficile de l’épître, sur l’apostasie et l’adversaire que Christ détruira à sa venue.",
      },
      {
        ref: "2 Thessaloniciens 2:13-17",
        chapter: 2,
        title: "Choisis dès le commencement",
        text: "Actions de grâces pour le choix que Dieu a fait en vue du salut, par la sanctification de l’Esprit et la foi en la vérité, et prière pour être consolés.",
      },
      {
        ref: "2 Thessaloniciens 3:6-13",
        chapter: 3,
        title: "Qui ne veut pas travailler",
        text: "L’exemple de Paul lui-même et la règle bien connue : qui ne veut pas travailler ne doit pas non plus manger.",
      },
      {
        ref: "2 Thessaloniciens 3:16",
        chapter: 3,
        title: "Le Seigneur de la paix",
        text: "Un voeu final pour toute circonstance : que le Seigneur de la paix donne lui-même la paix, en tout temps et de toute manière.",
      },
    ],
    inScripture: [
      "L’épître s’appuie sur l’Ancien Testament. L’homme du péché, qui s’élève au-dessus de tout ce qu’on appelle Dieu, fait penser au roi de Daniel 11.36, et le Seigneur qui le détruit par le souffle de sa bouche, à Ésaïe 11.4. L’apparition au milieu d’une flamme de feu (1.8) emprunte elle aussi le langage de l’Ancien Testament sur le jour de l’Éternel.",
      "Dans le Nouveau Testament, l’épître se place à côté du discours de Jésus sur la montagne des oliviers (Matthieu 24) et de ce que 1 Jean 2.18 dit de l’antéchrist. Le centre reste Christ lui-même : le Seigneur qui est fidèle, qui affermira les croyants et les préservera du malin (3.3).",
    ],
    readingTip:
      "Lis d’abord 1 Thessaloniciens 4 et 5, puis cette épître, pour voir quel malentendu Paul redresse. Au chapitre 2, retiens ce qui est clair : le jour n’est pas encore venu et Christ est vainqueur. Ce qui reste obscur, comme ce qui retient encore l’adversaire, tu peux modestement le laisser en suspens. Lis le chapitre 3 comme la conclusion pratique.",
    related: [
      { slug: "1-thessalonicenzen", reason: "La première épître à la même Église, avec l’enseignement que celle-ci précise." },
      { slug: "daniel", reason: "Les visions d’un roi qui s’élève contre Dieu, auxquelles Paul se reporte." },
      { slug: "openbaring", reason: "La grande prophétie du Nouveau Testament sur la fin des temps, avec le même aboutissement : Christ est vainqueur." },
    ],
  },
  {
    slug: "1-timotheus",
    aboutAnswer:
      "La première épître à Timothée est une lettre de Paul à son collaborateur Timothée, à Éphèse. Il y donne des directives contre la fausse doctrine et sur la vie de l’Église : la prière, les charges, les veuves, l’argent et la piété personnelle d’un jeune responsable.",
    author: {
      answer:
        "D’après l’épître elle-même, Paul (1.1). L’Église l’a admis pendant des siècles ; beaucoup de spécialistes modernes estiment cependant que les trois épîtres pastorales ont été écrites plus tard par un disciple de Paul.",
      detail:
        "Le doute repose sur le vocabulaire, sur une organisation développée de l’Église avec évêques et diacres, et sur des voyages qui n’entrent pas dans les Actes. Les défenseurs de la paternité de Paul, parmi lesquels la plupart des commentateurs protestants orthodoxes, font remarquer que la lettre est personnelle, qu’un autre sujet demande d’autres mots, et que Paul, après sa première captivité à Rome, a pu être libéré et voyager de nouveau. Un secrétaire peut aussi avoir influencé le style.",
    },
    date: {
      answer:
        "Si Paul est l’auteur, probablement entre 62 et 65 après Jésus-Christ, après une première libération à Rome. Qui suppose un disciple date la lettre de la fin du premier siècle ou plus tard.",
      detail:
        "Paul avait laissé Timothée à Éphèse quand il partit lui-même pour la Macédoine (1.3). Timothée venait de Lystre, était fils d’une mère juive et d’un père grec (Actes 16.1) et voyageait avec Paul depuis des années. Il devait maintenant agir de lui-même dans une Église comptant des membres plus âgés et des docteurs obstinés. Paul avait déjà averti les anciens d’Éphèse que du milieu d’eux se lèveraient des hommes tenant des discours pernicieux (Actes 20.30).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Contre la fausse doctrine",
        text: "Timothée doit recommander à certaines personnes de ne pas enseigner d’autres doctrines. Le but du commandement, c’est la charité venant d’un coeur pur, d’une bonne conscience et d’une foi sincère. Paul raconte à ce propos sa propre histoire : il était blasphémateur et persécuteur, mais il a obtenu miséricorde, en exemple de la longanimité de Christ pour ceux qui croiraient après lui. Le chapitre se termine par l’ordre de combattre le bon combat.",
      },
      {
        range: "2-3",
        chapter: 2,
        title: "Dans l’Église",
        text: "D’abord la prière : pour tous les hommes, aussi pour les rois et les autorités, parce que Dieu veut que tous les hommes soient sauvés. Viennent ensuite des directives pour les hommes et les femmes dans l’assemblée, sur lesquelles les commentateurs sont encore partagés. Le chapitre 3 énumère les qualités requises des évêques et des diacres, et se termine par l’Église, colonne et appui de la vérité, et une courte confession sur Christ.",
      },
      {
        range: "4-5",
        chapter: 4,
        title: "Timothée lui-même",
        text: "Paul met en garde contre un enseignement qui interdit le mariage et des aliments, alors que tout ce que Dieu a créé est bon pourvu qu’on le prenne avec actions de grâces. Timothée doit s’exercer à la piété, être un modèle et s’appliquer à la lecture, à l’exhortation et à l’enseignement. Le chapitre 5 donne des directives sur la manière de se conduire envers les plus âgés et les plus jeunes, sur le soin des veuves, et sur l’honneur et la discipline des anciens.",
      },
      {
        range: "6",
        chapter: 6,
        title: "Argent et piété",
        text: "Les esclaves sont appelés à honorer leurs maîtres, pour que la doctrine ne soit pas calomniée. Puis Paul démasque ceux qui voient dans la piété une source de gain. Le contentement est le vrai profit, car nous n’avons rien apporté dans le monde et nous n’en pouvons rien emporter. Timothée doit fuir l’amour de l’argent, saisir la vie éternelle et garder le dépôt qui lui est confié.",
      },
    ],
    themes: [
      {
        title: "La saine doctrine",
        text: "L’expression « la saine doctrine » (1.10) est caractéristique des épîtres pastorales. La doctrine n’est pas sans conséquence : ce que l’on croit rend spirituellement sain ou malade. Timothée doit donc contredire les faux docteurs et veiller sur lui-même et sur son enseignement, car ainsi il se sauvera lui-même et sauvera ceux qui l’écoutent (4.16).",
      },
      {
        title: "La maison de Dieu",
        text: "Paul écrit pour que Timothée sache comment il faut se conduire dans l’Église du Dieu vivant (3.15). La prière, les charges, le soin des veuves et le respect des aînés font partie de l’ordre de cette communauté. L’ordre sert ici la vérité et les faibles, non le pouvoir de quelques-uns.",
      },
      {
        title: "Un seul médiateur",
        text: "Au milieu de directives pratiques se trouve une phrase capitale du Nouveau Testament : « il y a un seul Dieu, et aussi un seul médiateur entre Dieu et les hommes, Jésus-Christ homme, qui s’est donné lui-même en rançon pour tous » (2.5-6). Avec 1.15, elle montre que l’ordre de l’Église repose sur l’Évangile.",
      },
    ],
    passages: [
      {
        ref: "1 Timothée 1:15",
        chapter: 1,
        title: "Une parole certaine",
        text: "Paul écrit que Jésus-Christ est venu dans le monde « pour sauver les pécheurs, dont je suis le premier » (1.15).",
      },
      {
        ref: "1 Timothée 2:1-6",
        chapter: 2,
        title: "Prier pour tous les hommes",
        text: "L’intercession pour les autorités, parce que Dieu veut que tous les hommes soient sauvés, et qu’il y a un seul médiateur.",
      },
      {
        ref: "1 Timothée 3:1-13",
        chapter: 3,
        title: "Évêques et diacres",
        text: "Une liste de conditions qui porte surtout sur le caractère, la famille et la fiabilité, et peu sur le talent.",
      },
      {
        ref: "1 Timothée 3:16",
        chapter: 3,
        title: "Le mystère de la piété",
        text: "Une courte confession en six membres : manifesté en chair, justifié par l’Esprit, élevé dans la gloire.",
      },
      {
        ref: "1 Timothée 4:12",
        chapter: 4,
        title: "Que personne ne méprise ta jeunesse",
        text: "Timothée doit être un modèle en parole, en conduite, en charité, en esprit, en foi et en pureté.",
      },
      {
        ref: "1 Timothée 6:6-12",
        chapter: 6,
        title: "La piété avec le contentement",
        text: "Le contentement comme gain, la mise en garde contre l’amour de l’argent, et l’appel à combattre le bon combat de la foi.",
      },
    ],
    inScripture: [
      "Timothée paraît souvent dans le Nouveau Testament. Actes 16 raconte comment Paul l’emmena de Lystre, et il figure comme coexpéditeur en tête de six épîtres de Paul. Paul l’envoya à Corinthe, à Thessalonique et à Philippes. Cette lettre montre comment l’oeuvre passe de l’apôtre à une génération suivante.",
      "Paul se sert aussi de l’Ancien Testament. Qu’on ne doive pas emmuseler un boeuf qui foule le grain (5.18) vient de Deutéronome 25.4, et la règle des deux ou trois témoins (5.19), de Deutéronome 19.15. Au verset 18, il cite aussi comme Écriture une parole qui se trouve en Luc 10.7 : « l’ouvrier mérite son salaire ». Le centre reste le Christ venu dans le monde pour sauver les pécheurs.",
    ],
    readingTip:
      "Lis la lettre en pensant à la question de 3.15 : comment vit une Église qui est la maison de Dieu ? Marque les courtes confessions (1.15 ; 2.5-6 ; 3.16) et vois comment elles portent les directives pratiques. Lis les passages débattus sur les hommes et les femmes dans leur contexte et à côté d’autres textes, et compare les exigences pour les charges avec Tite 1.",
    related: [
      { slug: "2-timotheus", reason: "La dernière lettre de Paul au même Timothée, écrite peu avant sa mort." },
      { slug: "titus", reason: "Une épître parente, avec les mêmes questions sur les anciens et la saine doctrine, pour la Crète." },
      { slug: "handelingen", reason: "Les chapitres 16 et 20 parlent de Timothée et des anciens d’Éphèse." },
    ],
  },
  {
    slug: "2-timotheus",
    aboutAnswer:
      "La seconde épître à Timothée est la dernière lettre de Paul, écrite en captivité peu avant sa mort. Il presse Timothée de ne pas avoir honte, de rester fidèle à l’Évangile, d’endurer la souffrance et de prêcher la parole.",
    author: {
      answer:
        "L’épître se présente comme la lettre d’adieu de Paul (1.1 ; 4.6-8). L’Église l’a lue ainsi ; comme pour les autres épîtres pastorales, beaucoup de spécialistes modernes doutent que Paul en soit l’auteur.",
      detail:
        "Cette lettre justement est pleine de détails personnels qu’il est difficile de tenir pour inventés : le manteau de voyage laissé à Troas chez Carpus, les livres et les parchemins, Alexandre le forgeron, et les noms de ceux qui l’ont quitté et de celui qui est resté (4.9-21). C’est pourquoi même certains commentateurs qui doutent de 1 Timothée et de Tite la tiennent pour authentique. Les commentateurs protestants orthodoxes lisent les trois lettres comme des écrits de Paul.",
    },
    date: {
      answer:
        "Probablement vers 64-67 après Jésus-Christ, pendant la seconde captivité de Paul à Rome, peu avant sa mort, sous l’empereur Néron d’après la tradition. Qui pense à un disciple date la lettre plus tard.",
      detail:
        "Les conditions sont plus dures que pendant la captivité de la fin des Actes, quand Paul pouvait recevoir des visites dans un logis qu’il avait loué (Actes 28.30). Maintenant il est lié comme un malfaiteur (2.9), personne ne l’a assisté dans sa première défense (4.16) et il attend une fin proche (4.6). Depuis l’incendie de Rome en 64, les chrétiens y étaient persécutés. Timothée était sans doute encore à Éphèse (comparer 1.18 et 4.19).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "N’aie pas honte",
        text: "Paul se souvient avec reconnaissance de la foi qui habita d’abord dans Loïs, la grand-mère de Timothée, et dans Eunice, sa mère. Il lui rappelle le don qu’il a reçu et l’esprit de force, d’amour et de sagesse. Qu’il n’ait pas honte du témoignage, car Christ a détruit la mort. En face de Phygelle et d’Hermogène, qui se sont détournés, se tient Onésiphore, qui a cherché Paul à Rome avec beaucoup d’empressement.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Tenir bon",
        text: "Ce que Timothée a entendu de Paul, il doit le confier à des hommes fidèles, capables d’enseigner aussi les autres. Il doit souffrir comme un soldat, combattre suivant les règles comme un athlète et travailler avec patience comme un laboureur, en se souvenant que Jésus-Christ est ressuscité des morts. Le chapitre contient une parole certaine sur mourir et vivre avec Christ, et met en garde contre les disputes de mots et les discours vains et profanes.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Des temps difficiles",
        text: "Dans les derniers jours, les hommes seront égoïstes, ayant l’apparence de la piété, mais reniant ce qui en fait la force. Paul leur oppose son propre chemin : enseignement, conduite, patience et persécutions à Antioche, à Iconium et à Lystre. Timothée doit demeurer dans ce qu’il connaît depuis l’enfance : les saintes lettres, qui peuvent rendre sage à salut par la foi en Jésus-Christ.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Testament",
        text: "Par une adjuration solennelle, Paul appelle Timothée à prêcher la parole en toute occasion, favorable ou non, même quand les gens ne supportent plus la saine doctrine. Paul lui-même est déjà comme répandu en libation, mais la couronne de justice lui est réservée. La lettre se termine par des projets de voyage, des mises en garde et des salutations, et par la certitude que le Seigneur le sauvera pour le faire entrer dans son royaume céleste.",
      },
    ],
    themes: [
      {
        title: "Garder le dépôt",
        text: "Paul parle du bon dépôt que Timothée doit garder par le Saint-Esprit (1.14) : l’Évangile tel qu’il lui a été transmis. Ce dépôt doit être confié à des hommes fidèles (2.2). Ainsi se forme une chaîne de générations, de Paul à d’autres par Timothée, jusqu’à aujourd’hui.",
      },
      {
        title: "Souffrir pour l’Évangile",
        text: "La souffrance résonne dans toute la lettre. Paul souffre lui-même (1.12 ; 2.9) et demande à Timothée de prendre sa part des peines (2.3). « Or, tous ceux qui veulent vivre pieusement en Jésus-Christ seront persécutés » (3.12). La souffrance n’est pas ici un signe d’échec, mais le chemin ordinaire de qui suit Christ.",
      },
      {
        title: "L’Écriture inspirée de Dieu",
        text: "En 3.15-17, Paul pose le fondement sous tout le reste. L’Écriture vient de Dieu et rend sage à salut par la foi en Christ. Elle sert à enseigner et à corriger, afin que l’homme de Dieu soit propre à toute bonne oeuvre. Ce que Timothée doit prêcher n’est donc pas son opinion.",
      },
    ],
    passages: [
      {
        ref: "2 Timothée 1:7",
        chapter: 1,
        title: "Pas un esprit de timidité",
        text: "Dieu n’a pas donné un esprit de timidité, mais de force, d’amour et de sagesse : un encouragement pour un collaborateur réservé.",
      },
      {
        ref: "2 Timothée 2:1-7",
        chapter: 2,
        title: "Trois images de la persévérance",
        text: "Le soldat qui veut plaire à celui qui l’a enrôlé, l’athlète qui combat suivant les règles, le laboureur qui travaille d’abord et récolte ensuite.",
      },
      {
        ref: "2 Timothée 2:15",
        chapter: 2,
        title: "Dispenser droitement la parole",
        text: "Un ouvrier qui n’a point à rougir, qui expose avec fidélité et avec soin la parole de la vérité.",
      },
      {
        ref: "2 Timothée 3:14-17",
        chapter: 3,
        title: "Les Écritures dès l’enfance",
        text: "Ce que Timothée a appris dès son jeune âge est la parole même de Dieu et rend sage à salut par la foi en Christ.",
      },
      {
        ref: "2 Timothée 4:6-8",
        chapter: 4,
        title: "Le bon combat achevé",
        text: "Paul regarde en arrière sur sa vie et en avant vers la couronne que le Seigneur lui donnera, à lui et à tous ceux qui aiment son avènement.",
      },
      {
        ref: "2 Timothée 4:16-18",
        chapter: 4,
        title: "Abandonné, mais pas seul",
        text: "Tous ont abandonné Paul lors de sa défense, mais le Seigneur l’a assisté et fortifié.",
      },
    ],
    inScripture: [
      "Qui lit 2 Timothée entend l’écho du discours d’adieu de Paul aux anciens d’Éphèse (Actes 20.17-38) : là aussi il regarde la course accomplie, met en garde contre des loups et remet l’Église à d’autres. C’est la dernière voix de Paul dans le Nouveau Testament, et bien des personnes des Actes et des épîtres repassent une fois encore, comme Luc, Marc, Tychique et Éraste.",
      "Ce testament rejoint d’autres paroles d’adieu de l’Écriture, comme celles de Moïse à Josué et de David à Salomon : fortifie-toi et tiens ferme à la parole de Dieu. Le fondement est Jésus-Christ, issu de la postérité de David, ressuscité des morts (2.8), qui a détruit la mort et mis en évidence la vie et l’immortalité (1.10).",
    ],
    readingTip:
      "Lis cette épître comme la lettre personnelle d’un vieux maître à son disciple, non comme un manuel. Commence par 4.6-22, pour savoir dans quelle situation tout a été écrit, puis lis depuis le début. Remarque chaque fois que Paul dit « souviens-toi » ou « demeure », et les noms : qui l’a quitté, et qui est resté fidèle ?",
    related: [
      { slug: "1-timotheus", reason: "La première lettre à Timothée, sur l’ordre dans l’Église d’Éphèse." },
      { slug: "handelingen", reason: "Le chapitre 20 contient les adieux de Paul aux anciens d’Éphèse." },
      { slug: "filippenzen", reason: "Écrite aussi en captivité, avec Paul pesant la vie et la mort." },
    ],
  },
  {
    slug: "titus",
    aboutAnswer:
      "L’épître à Tite est une courte lettre de Paul à son collaborateur en Crète. Elle traite de l’établissement d’anciens, de la résistance aux faux docteurs et d’une vie qui convient à la saine doctrine, fondée sur la grâce de Dieu manifestée en Christ.",
    author: {
      answer:
        "D’après l’épître, Paul, qui se nomme « serviteur de Dieu, et apôtre de Jésus-Christ » (1.1). Comme pour 1 et 2 Timothée, beaucoup de spécialistes modernes en doutent et pensent à un disciple plus tardif.",
      detail:
        "Les arguments sont en grande partie les mêmes que pour les autres épîtres pastorales : le vocabulaire, l’organisation de l’Église et des voyages qui sortent du cadre des Actes. Les Actes ne mentionnent aucune fondation d’Église en Crète ; Paul n’a fait que la longer, prisonnier en route vers Rome (Actes 27.7-13). Qui maintient la paternité de Paul suppose un voyage missionnaire après sa libération. Quant à Tite, les Galates (chapitre 2) et 2 Corinthiens nous le font connaître comme un collaborateur sûr et un Grec incirconcis.",
    },
    date: {
      answer:
        "Si Paul est l’auteur, probablement entre 62 et 66 après Jésus-Christ, après sa première captivité à Rome et à peu près en même temps que 1 Timothée. À un auteur plus tardif correspond aussi une date plus tardive.",
      detail:
        "La Crète était une grande île aux nombreuses villes, avec une communauté juive ; le jour de la Pentecôte, il y avait aussi des Crétois à Jérusalem (Actes 2.11). Les Églises étaient jeunes et encore sans direction établie. Des docteurs, surtout parmi les circoncis, répandaient des fables judaïques et des commandements d’hommes et y cherchaient un gain honteux (1.10-14). À la fin, Paul demande à Tite de le rejoindre à Nicopolis, où il voulait passer l’hiver (3.12).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Anciens et faux docteurs",
        text: "Après une longue salutation sur l’espérance de la vie éternelle, Paul explique pourquoi Tite est en Crète : pour établir des anciens dans chaque ville. L’évêque doit être irréprochable dans son mariage et sa famille, hospitalier, maître de lui, et attaché à la vraie parole. C’est nécessaire, car il y a beaucoup de vains discoureurs et de séducteurs. Ils font profession de connaître Dieu, mais ils le renient par leurs oeuvres.",
      },
      {
        range: "2",
        chapter: 2,
        title: "La saine doctrine pour chaque groupe",
        text: "Tite doit dire les choses conformes à la saine doctrine, et l’appliquer concrètement aux hommes et aux femmes âgés, aux jeunes femmes, aux jeunes gens et aux esclaves. Il doit être lui-même un modèle de bonnes oeuvres. La raison est en 2.11-14 : la grâce de Dieu, source de salut, a été manifestée et nous enseigne à vivre avec sagesse, justice et piété, en attendant la manifestation de la gloire du grand Dieu et de notre Sauveur Jésus-Christ.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Les bonnes oeuvres",
        text: "Les croyants doivent obéir aux autorités et être pleins de douceur envers tous les hommes, car eux aussi étaient autrefois insensés et désobéissants. Alors la bonté de Dieu et son amour pour les hommes ont été manifestés. Il nous a sauvés par le baptême de la régénération et le renouvellement du Saint-Esprit. Qui croit en Dieu doit s’appliquer à pratiquer de bonnes oeuvres, et qui continue à provoquer des divisions après un premier et un second avertissement doit être évité.",
      },
    ],
    themes: [
      {
        title: "Faire honorer la doctrine",
        text: "Tite veut que la doctrine de Dieu soit honorée (2.10) : ce que l’Église croit doit se voir dans la manière dont on vit à la maison, au travail et dans la société. À l’inverse, qui vit mal renie Dieu par ses oeuvres (1.16). Confesser et agir sont ici inséparables.",
      },
      {
        title: "La grâce qui enseigne",
        text: "En 2.11-14, la grâce n’est pas seulement pardon, mais aussi maîtresse d’école. Elle apprend à dire non à l’impiété et aux convoitises mondaines, et oui à une vie sage, juste et pieuse. Christ s’est donné lui-même pour purifier un peuple qui lui appartienne et qui soit zélé pour les bonnes oeuvres (2.14).",
      },
      {
        title: "Sauvés par miséricorde",
        text: "Tite 3.4-7 résume l’Évangile en une longue phrase. Dieu nous a sauvés non à cause de nos actes justes, mais selon sa miséricorde : par la régénération et le renouvellement du Saint-Esprit. Justifiés par sa grâce, nous devenons héritiers de la vie éternelle (3.7).",
      },
    ],
    passages: [
      {
        ref: "Tite 1:5-9",
        chapter: 1,
        title: "Des anciens dans chaque ville",
        text: "Les qualités requises des anciens et des évêques, avec l’accent sur le caractère, la famille et la fidélité à la parole.",
      },
      {
        ref: "Tite 1:12-13",
        chapter: 1,
        title: "Un poète de Crète",
        text: "Paul cite l’un des propres prophètes des Crétois au sujet de son peuple, et déclare ce témoignage vrai.",
      },
      {
        ref: "Tite 2:11-14",
        chapter: 2,
        title: "La grâce a été manifestée",
        text: "Une grâce qui enseigne à vivre, dans l’attente de la manifestation de la gloire du grand Dieu et de notre Sauveur Jésus-Christ.",
      },
      {
        ref: "Tite 3:3-7",
        chapter: 3,
        title: "Le baptême de la régénération",
        text: "De la folie et de la haine au salut, par l’amour de Dieu pour les hommes, la régénération et l’Esprit répandu avec abondance.",
      },
    ],
    inScripture: [
      "Mises à côté de 1 Timothée, les qualités requises des anciens se révèlent très proches (1 Timothée 3), mais la situation diffère : en Crète, tout restait à commencer. La personne de Tite nous est connue par Galates 2.1-3, où ce Grec incirconcis monte à Jérusalem avec Paul, et par 2 Corinthiens 7 et 8, où il sert d’intermédiaire entre Paul et l’Église de Corinthe et accompagne la collecte.",
      "En 2.13, Jésus-Christ est appelé, tel que beaucoup de commentateurs lisent la phrase, le grand Dieu et Sauveur. Avec 3.4-7, où Dieu le Père, Jésus-Christ et le Saint-Esprit sont nommés d’un même souffle, cela fait de la lettre, malgré son caractère pratique, un témoignage important sur Christ et sur le salut par grâce, tel que Paul l’expose aussi dans les Romains et en Éphésiens 2.",
    ],
    readingTip:
      "Tite se lit en dix minutes. Lis l’épître deux fois : la première pour voir les consignes données à chaque groupe, la seconde pour remarquer les raisons qui les appuient, souvent introduites par « afin que » ou « car ». Lis enfin à la suite 2.11-14 et 3.4-7 ; ces deux courts résumés de l’Évangile portent toute la lettre.",
    related: [
      { slug: "1-timotheus", reason: "Les mêmes questions sur les anciens et la fausse doctrine, développées pour l’Église d’Éphèse." },
      { slug: "galaten", reason: "Tite, Grec incirconcis à Jérusalem, et la grâce face aux oeuvres de la loi." },
      { slug: "efeziers", reason: "Le chapitre 2 sur le salut par grâce et les bonnes oeuvres comme but." },
    ],
  },
  {
    slug: "filemon",
    aboutAnswer:
      "L’épître à Philémon est une lettre personnelle de Paul à Philémon, un chrétien qui habitait sans doute Colosses. Paul lui demande de recevoir de nouveau son esclave fugitif Onésime, devenu croyant, non plus seulement comme un esclave, mais comme un frère bien-aimé.",
    author: {
      answer:
        "Paul, qui se nomme ici « prisonnier de Jésus-Christ », avec Timothée (1.1). La paternité paulinienne de cette lettre est admise par presque tous.",
      detail:
        "La lettre est si personnelle et si peu doctrinale que personne ne voit de raison de l’attribuer à un autre. Paul en écrit au moins une partie de sa propre main, comme le montre sa reconnaissance de dette au verset 19. Le billet est adressé à Philémon, mais aussi à Appia, à Archippe et à l’Église qui se réunit dans sa maison. Une affaire privée devient ainsi aussi une affaire de l’Église.",
    },
    date: {
      answer:
        "Probablement vers 60-62 après Jésus-Christ, pendant la captivité de Paul à Rome et en même temps que les Colossiens. Certains commentateurs pensent à une captivité antérieure à Éphèse, beaucoup plus proche de Colosses.",
      detail:
        "L’esclavage était partout présent dans l’Empire romain, et un esclave en fuite risquait de lourdes peines. La lettre ne dit pas comment Onésime est arrivé auprès de Paul prisonnier ; peut-être l’a-t-il cherché exprès comme médiateur. Philémon devait sa foi à Paul (verset 19) et ouvrait sa maison à l’Église. La lettre est sans doute partie avec Tychique et Onésime, en même temps que l’épître aux Colossiens (Colossiens 4.7-9).",
    },
    structure: [
      {
        range: "versets 1-7",
        chapter: 1,
        title: "Salutation et action de grâces",
        text: "Paul ne se dit pas ici apôtre, mais prisonnier de Jésus-Christ. Il salue Philémon, Appia, Archippe et l’Église qui est dans la maison de Philémon. Puis il rend grâces à Dieu pour la charité et la foi de Philémon, et prie que la communion de sa foi devienne efficace. Les coeurs des saints ont été tranquillisés par lui, écrit-il, et ce verbe revient plus loin dans la lettre.",
      },
      {
        range: "versets 8-16",
        chapter: 1,
        title: "Le plaidoyer pour Onésime",
        text: "Paul pourrait ordonner, mais préfère demander. Il appelle Onésime son enfant, qu’il a engendré dans les liens, et joue sur son nom : autrefois inutile, maintenant très utile. Il aurait aimé le garder auprès de lui, mais ne veut rien faire sans l’avis de Philémon. Peut-être, dit-il avec prudence, Onésime a-t-il été séparé un temps pour revenir à jamais, comme un frère.",
      },
      {
        range: "versets 17-22",
        chapter: 1,
        title: "Mets-le sur mon compte",
        text: "Si Philémon tient Paul pour son associé, il doit recevoir Onésime comme Paul lui-même. Si Onésime lui a fait quelque tort ou lui doit quelque chose, que Philémon le mette sur le compte de Paul. Paul s’engage de sa propre main pour la dette, et rappelle finement ce que Philémon lui doit à lui. Il le prie déjà de lui préparer un logement.",
      },
      {
        range: "versets 23-25",
        chapter: 1,
        title: "Salutations",
        text: "Épaphras, compagnon de captivité de Paul, salue, ainsi que Marc, Aristarque, Démas et Luc. Ce sont en grande partie les mêmes noms qu’à la fin des Colossiens. La lettre se termine par le voeu que la grâce du Seigneur Jésus-Christ soit avec leur esprit.",
      },
    ],
    themes: [
      {
        title: "Une fraternité qui change les relations",
        text: "Paul n’abolit pas l’esclavage d’un trait de plume, mais il lui oppose ce qui le mine du dedans : Onésime revient comme un frère bien-aimé, dans la chair et dans le Seigneur (verset 16). Qui se reçoit ainsi ne peut pas laisser l’ancien rapport inchangé.",
      },
      {
        title: "Demander au lieu d’ordonner",
        text: "Paul a l’autorité de commander, mais choisit de faire appel à la charité (versets 8-9). Il veut que le bien se fasse de plein gré et non par contrainte (verset 14). Il montre ainsi comment s’exerce l’autorité spirituelle dans l’Église : convaincre et faire confiance, non imposer.",
      },
      {
        title: "Répondre pour un autre",
        text: "« Mets-le sur mon compte » (verset 18) : Paul prend sur lui la dette d’un autre pour que celui-ci puisse être reçu. Les réformateurs y ont vu une image de ce que fait Christ. Luther a écrit que nous sommes tous des Onésime : Christ plaide pour nous auprès du Père et prend notre dette sur lui.",
      },
    ],
    passages: [
      {
        ref: "Philémon 1:4-7",
        chapter: 1,
        title: "Action de grâces pour Philémon",
        text: "Paul rend grâces pour la charité et la foi de Philémon, par lesquelles les coeurs des saints ont été tranquillisés.",
      },
      {
        ref: "Philémon 1:10-11",
        chapter: 1,
        title: "Autrefois inutile, maintenant utile",
        text: "Un jeu sur le nom d’Onésime : celui qui était d’abord une charge est devenu, par l’Évangile, vraiment utile.",
      },
      {
        ref: "Philémon 1:15-16",
        chapter: 1,
        title: "Plus qu’un esclave",
        text: "Peut-être a-t-il été absent un temps pour être désormais de retour à jamais, comme un frère bien-aimé.",
      },
      {
        ref: "Philémon 1:18-19",
        chapter: 1,
        title: "Mets-le sur mon compte",
        text: "Paul signe de sa propre main pour la dette d’Onésime et promet de la payer.",
      },
    ],
    inScripture: [
      "Philémon va avec les Colossiens : mêmes expéditeurs, mêmes salutations, et Onésime, qui est appelé en Colossiens 4.9 un fidèle et bien-aimé frère. Ce que Paul dit en général en Colossiens 3.11 et Galates 3.28, qu’il n’y a en Christ ni esclave ni libre, est ici appliqué dans une maisonnée. Les règles pour esclaves et maîtres de Colossiens 3.22 à 4.1 reçoivent dans cette lettre un visage.",
      "L’Ancien Testament protégeait déjà l’esclave en fuite : Deutéronome 23 défend de le livrer à son maître. Mais l’image la plus profonde de cette lettre est celle de Christ, qui répond pour des coupables. Onésime est reçu au compte d’un autre, comme des pécheurs sont accueillis à cause de Christ.",
    ],
    readingTip:
      "Lis Philémon à voix haute, comme si tu entendais la lettre lue dans l’Église de la maison, Philémon et Onésime tous deux dans la pièce. Tu sens alors avec quelle délicatesse Paul écrit. Lis ensuite Colossiens 4.7-18 pour connaître les gens qui entourent la lettre, et remarque combien souvent Paul laisse à Philémon la place de choisir lui-même.",
    related: [
      { slug: "colossenzen", reason: "L’épître à l’Église de la même ville, avec les mêmes messagers et les mêmes salutations." },
      { slug: "galaten", reason: "En Christ il n’y a ni esclave ni libre : le principe qui se trouve derrière cette lettre." },
      { slug: "3-johannes", reason: "Encore un court billet personnel sur l’hospitalité et l’accueil." },
    ],
  },
];
