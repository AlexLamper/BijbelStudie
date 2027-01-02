import type { BookDetail } from "../../../content/bibleBooks/types";

/** Contenu propre aux pages des livres, voir BookDetail dans les types. */
export const DETAIL_LUKAS_GALATEN: BookDetail[] = [
  {
    slug: "lukas",
    aboutAnswer:
      "Luc parle de la vie, de la mort et de la résurrection de Jésus, dans un récit adressé à Théophile après des recherches exactes. Il montre que Jésus est venu chercher et sauver ce qui était perdu (19.10), et que son salut parvient justement à ceux du dehors.",
    author: {
      answer:
        "L’évangile ne nomme pas son auteur. L’Église ancienne l’attribue unanimement à Luc, le médecin et compagnon de voyage de Paul, qui a aussi écrit les Actes.",
      detail:
        "Paul appelle Luc le médecin bien-aimé (Colossiens 4.14) et un compagnon fidèle pendant sa captivité (2 Timothée 4.11). Les deux livres sont dédiés au même Théophile (Luc 1.3 ; Actes 1.1). Luc n’a pas été lui-même témoin oculaire de la vie de Jésus : dans sa préface, il dit avoir fait des recherches exactes sur toutes ces choses depuis leur origine, d’après ceux qui les avaient vues dès le commencement. Qu’il ait été d’origine païenne est souvent déduit de Colossiens 4.10-14, mais la Bible ne le dit pas en toutes lettres.",
    },
    date: {
      answer:
        "Probablement entre 60 et 90 après Jésus-Christ. Qui date les Actes tôt, vers 62, place Luc peu avant ; beaucoup d’autres pensent aux années qui ont suivi la destruction de Jérusalem en 70.",
      detail:
        "Luc a écrit pour Théophile, un homme de rang à en juger par son titre, et par là pour un public plus large de chrétiens non juifs dans le monde gréco-romain. Il explique les usages juifs, rattache les événements aux empereurs et aux gouverneurs (2.1-2 ; 3.1) et montre que la foi chrétienne n’est pas une secte obscure, mais qu’elle s’enracine dans une histoire vérifiable. Pour des croyants sous pression, cela donnait un fondement solide aux enseignements reçus (1.4).",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Annonce et naissance",
        text: "Luc commence dans le temple, auprès du sacrificateur Zacharie, et fait marcher de front deux naissances : celle de Jean-Baptiste et celle de Jésus. Marie et Zacharie chantent leurs cantiques, des anges apparaissent à des bergers dans les champs, et le vieux Siméon prend dans ses bras l’enfant, lumière pour les nations. Le bloc se clôt avec Jésus à douze ans, qui doit s’occuper des affaires de son Père.",
      },
      {
        range: "3-9",
        chapter: 3,
        title: "Ministère en Galilée",
        text: "Après le baptême dans le Jourdain et la tentation au désert, Jésus inaugure son oeuvre à la synagogue de Nazareth avec une parole d’Ésaïe 61. Viennent ensuite des guérisons, l’appel de Pierre lors d’une pêche miraculeuse, le discours dans la plaine avec ses béatitudes et ses « malheur », et la résurrection du jeune homme de Naïn. Le bloc s’achève avec la confession de Pierre et la transfiguration sur la montagne.",
      },
      {
        range: "9-19",
        chapter: 9,
        title: "Le voyage vers Jérusalem",
        text: "À partir de 9.51, Jésus prend résolument le chemin de Jérusalem, et il est en route pendant près de dix chapitres. Chemin faisant, il raconte les paraboles que Luc seul a conservées, enseigne à ses disciples à prier et met en garde contre l’avarice. Publicains et pécheurs cherchent sa compagnie, et à Jéricho il loge chez Zachée, qui était monté sur un arbre pour pouvoir le voir.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "Jérusalem",
        text: "Jésus entre à Jérusalem, pleure sur la ville et purifie le temple. À la Pâque, il institue la Cène, prie sur la montagne des oliviers, puis il est trahi, interrogé et crucifié. Sur la croix, il prie pour ceux qui le crucifient et promet le paradis à un malfaiteur. Après la résurrection, il ouvre les Écritures à deux disciples et, près de Béthanie, il est enlevé au ciel.",
      },
    ],
    themes: [
      {
        title: "Le salut pour les perdus",
        text: "La phrase clé est en 19.10 : « Car le Fils de l’homme est venu chercher et sauver ce qui était perdu. » Le chapitre 15 la développe en trois paraboles sur quelque chose de perdu et retrouvé, et chaque fois le récit se termine dans la joie, au ciel et chez celui qui retrouve.",
      },
      {
        title: "La prière et le Saint-Esprit",
        text: "Luc montre Jésus en prière plus souvent que les autres évangélistes : à son baptême (3.21), avant le choix des douze (6.12), sur la montagne de la transfiguration (9.29) et sur la montagne des oliviers (22.41-44). Il promet que le Père donne le Saint-Esprit à ceux qui le lui demandent (11.13), une ligne qui se poursuit dans les Actes.",
      },
      {
        title: "Argent, biens et générosité",
        text: "Aucun évangéliste ne parle aussi souvent d’argent que Luc. Le riche insensé bâtit de plus grands greniers (12.13-21), le riche ignore Lazare à sa porte (16.19-31), et le chef riche s’en va tout triste (18.18-25). En face se tiennent Zachée, qui donne la moitié de ses biens (19.8), et la pauvre veuve avec ses deux petites pièces (21.1-4).",
      },
    ],
    passages: [
      {
        ref: "Luc 1-2",
        chapter: 1,
        title: "L’évangile de Noël",
        text: "L’annonce à Marie, son cantique, la naissance à Bethléhem et les anges auprès des bergers : le récit de Noël le plus connu vient de Luc.",
      },
      {
        ref: "Luc 10",
        chapter: 10,
        title: "Le bon Samaritain",
        text: "Un docteur de la loi demande qui est son prochain et reçoit un récit où c’est justement un Samaritain qui exerce la miséricorde.",
      },
      {
        ref: "Luc 15",
        chapter: 15,
        title: "Le fils prodigue",
        text: "La brebis perdue, la drachme perdue et le fils perdu, avec un père qui court à la rencontre de son fils et un fils aîné qui reste dehors.",
      },
      {
        ref: "Luc 18",
        chapter: 18,
        title: "Le pharisien et le publicain",
        text: "Deux hommes prient dans le temple. L’un énumère ses vertus, l’autre se frappe la poitrine et ne demande que la grâce.",
      },
      {
        ref: "Luc 19",
        chapter: 19,
        title: "Zachée",
        text: "Le chef des publicains de Jéricho monte sur un sycomore, reçoit Jésus comme hôte, et ce jour-là le salut entre dans sa maison.",
      },
      {
        ref: "Luc 24",
        chapter: 24,
        title: "Les disciples d’Emmaüs",
        text: "Deux disciples déçus, un inconnu qui leur explique les Écritures, et un repas au cours duquel leurs yeux s’ouvrent.",
      },
    ],
    inScripture: [
      "Luc relie avec grand soin l’Ancien et le Nouveau Testament. Le livre commence dans le temple, chez des gens comme Zacharie, Siméon et Anne qui attendent la consolation d’Israël, et Jésus inaugure son ministère avec les paroles d’Ésaïe 61. À la fin, le Seigneur ressuscité explique qu’il fallait que s’accomplît tout ce qui est écrit de lui dans la loi de Moïse, dans les prophètes et dans les psaumes (24.44).",
      "L’évangile est le premier volet d’un diptyque : les Actes poursuivent le récit de tout ce que Jésus a commencé de faire et d’enseigner (Actes 1.1). Chez Luc, la généalogie remonte jusqu’à Adam (3.38), signe que ce Sauveur est là pour toute l’humanité.",
    ],
    readingTip:
      "Lis Luc en gardant à l’esprit la préface (1.1-4) : c’est un récit qui veut donner une certitude. Prends la partie centrale, le voyage vers Jérusalem à partir de 9.51, comme un bloc à part et note les paraboles qui ne se trouvent que là. Quand tu as fini Luc, enchaîne de préférence avec les Actes, car les deux livres sont conçus comme une seule oeuvre.",
    related: [
      { slug: "handelingen", reason: "La seconde partie de la même oeuvre, dédiée au même Théophile." },
      { slug: "mattheus", reason: "Beaucoup de matière commune, mais écrite en vue de lecteurs juifs et de l’accomplissement des prophètes." },
      { slug: "jesaja", reason: "Jésus inaugure son oeuvre à Nazareth avec une parole d’Ésaïe 61." },
    ],
  },
  {
    slug: "johannes",
    aboutAnswer:
      "Jean parle de Jésus comme de la Parole éternelle faite chair, le Fils de Dieu qui donne la vie. L’évangile raconte des miracles, des entretiens et le chemin vers la croix et la résurrection, afin que le lecteur croie et qu’en croyant il ait la vie en son nom (20.31).",
    author: {
      answer:
        "L’évangile ne nomme pas son auteur, mais dit que le témoignage vient du disciple que Jésus aimait (21.20-24). La tradition de l’Église voit en lui l’apôtre Jean, fils de Zébédée.",
      detail:
        "Irénée, qui dans son enfance avait encore entendu le vieux Polycarpe, écrit à la fin du deuxième siècle que Jean, le disciple du Seigneur, publia l’évangile à Éphèse. Le disciple bien-aimé est toujours tout proche dans le livre : au dernier repas, à la croix et au tombeau vide. Beaucoup de commentateurs modernes pensent à un cercle de disciples autour de Jean qui a consigné son témoignage, ou à un autre Jean. La fin dit elle-même que d’autres se portent garants de la vérité de ses paroles (21.24).",
    },
    date: {
      answer:
        "Probablement à la fin du premier siècle, vers 90-100 après Jésus-Christ, le dernier des quatre évangiles. Une minorité de commentateurs le date d’avant la destruction de Jérusalem en 70.",
      detail:
        "D’après l’ancienne tradition, Jean écrivit à Éphèse, pour des Églises qui connaissaient sans doute déjà les autres évangiles. Cela peut expliquer pourquoi il omet beaucoup de récits connus et donne une matière absente ailleurs, comme les noces de Cana et la résurrection de Lazare. Ses lecteurs vivaient à une époque où la rupture avec la synagogue était douloureusement sensible (9.22), et où la question de savoir qui est vraiment Jésus se posait avec acuité, jusque dans l’Église.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Prologue",
        text: "L’évangile s’ouvre avant la création : la Parole était avec Dieu et elle était Dieu, et toutes choses ont été faites par elle. Cette Parole vient comme une lumière dans les ténèbres, les siens ne la reçoivent pas, mais à ceux qui la reçoivent elle donne le pouvoir de devenir enfants de Dieu. Puis Jean-Baptiste désigne l’Agneau de Dieu, et viennent les premiers disciples : André, Pierre, Philippe et Nathanaël.",
      },
      {
        range: "2-12",
        chapter: 2,
        title: "Le livre des miracles",
        text: "Jésus change l’eau en vin à Cana, purifie le temple et s’entretient de nuit avec Nicodème sur la nouvelle naissance. Puis alternent des miracles et de longs entretiens, souvent autour des fêtes juives à Jérusalem, tandis que l’opposition ne cesse de grandir. Après la résurrection de Lazare, les principaux sacrificateurs décident de faire mourir Jésus. Le chapitre 12 se termine par l’onction à Béthanie et l’entrée dans la ville.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "Le discours d’adieu",
        text: "La nuit qui précède sa passion, Jésus lave les pieds de ses disciples et leur donne un commandement nouveau : « Aimez-vous les uns les autres ; comme je vous ai aimés » (13.34). Il les prépare à son départ, promet le Saint-Esprit, un autre consolateur, et parle de demeurer en lui. Le bloc s’achève avec sa prière pour lui-même, pour ses disciples et pour tous ceux qui croiront plus tard par leur parole.",
      },
      {
        range: "18-21",
        chapter: 18,
        title: "Passion et résurrection",
        text: "Jésus est arrêté dans un jardin, interrogé par Anne et Caïphe, et conduit devant Pilate, qui ne trouve aucun crime en lui et le livre pourtant. Sur la croix, il prend soin de sa mère et s’écrie : « Tout est accompli. » Après la résurrection, il apparaît à Marie de Magdala, aux disciples derrière des portes fermées, à Thomas, et enfin près de la mer de Tibériade.",
      },
    ],
    themes: [
      {
        title: "La Parole a été faite chair",
        text: "Dès le premier verset, Jean montre qui est Jésus : la Parole qui était Dieu et qui a été faite chair (1.1, 14). En même temps il est vraiment homme : fatigué, il s’assied près d’un puits (4.6), et il pleure au tombeau de Lazare (11.35). La confession de Thomas, « Mon Seigneur et mon Dieu ! » (20.28), est le sommet du livre.",
      },
      {
        title: "Croire et vivre",
        text: "Le verbe grec traduit par croire revient près de cent fois chez Jean, et le but en est la vie : la vie éternelle qui commence dès maintenant (3.16 ; 5.24 ; 17.3). Qui croit au Fils est passé de la mort à la vie. Le livre se termine par une invitation au lecteur à faire de même (20.31).",
      },
      {
        title: "Lumière et ténèbres",
        text: "L’évangile travaille avec des contrastes nets : lumière et ténèbres, vérité et mensonge, en haut et en bas. Nicodème vient de nuit (3.2), Judas sort dans la nuit (13.30), et Jésus se dit la lumière du monde (8.12). Qui le suit ne marchera pas dans les ténèbres, mais aura la lumière de la vie.",
      },
    ],
    passages: [
      {
        ref: "Jean 1",
        chapter: 1,
        title: "La Parole faite chair",
        text: "Le prologue : depuis « au commencement » jusqu’au Fils unique qui nous a fait connaître le Père.",
      },
      {
        ref: "Jean 3",
        chapter: 3,
        title: "Jésus et Nicodème",
        text: "Un entretien de nuit sur la nouvelle naissance, qui contient le verset le plus connu de la Bible, Jean 3.16.",
      },
      {
        ref: "Jean 4",
        chapter: 4,
        title: "La femme samaritaine",
        text: "Près du puits de Jacob, Jésus parle à une femme de Samarie d’eau vive et d’adoration en esprit et en vérité.",
      },
      {
        ref: "Jean 11",
        chapter: 11,
        title: "La résurrection de Lazare",
        text: "Je suis la résurrection et la vie : Jésus pleure au tombeau et fait sortir Lazare après quatre jours.",
      },
      {
        ref: "Jean 15",
        chapter: 15,
        title: "Le cep et les sarments",
        text: "Demeurer en Christ, source de tout fruit, car sans lui les disciples ne peuvent rien faire (15.5).",
      },
      {
        ref: "Jean 21",
        chapter: 21,
        title: "Pierre rétabli",
        text: "Au bord du lac, Jésus demande trois fois à Pierre s’il l’aime, après trois reniements, et lui confie ses brebis.",
      },
    ],
    inScripture: [
      "Jean commence par les mêmes mots que la Genèse, au commencement, et montre que le Dieu qui a créé le monde vient maintenant habiter parmi nous en Jésus. Cette habitation, comme sous une tente (1.14), rappelle le tabernacle de l’Exode, et les paroles « Je suis » résonnent comme le nom que Dieu a fait connaître à Moïse (Exode 3.14). Jésus est l’Agneau qui ôte le péché du monde, et le vrai pain venu du ciel, plus grand que la manne du désert (6.31-35).",
      "À l’intérieur du Nouveau Testament, Jean complète les trois autres évangiles par de longs discours et par des événements survenus en Judée. Les épîtres de Jean parlent le même langage de lumière, d’amour et de demeurer, et l’Apocalypse appelle aussi Christ la Parole de Dieu (Apocalypse 19.13).",
    ],
    readingTip:
      "Lis Jean un stylo à la main et marque les miracles et les paroles « Je suis » ; ensemble ils forment l’ossature du livre. Prends plus de temps pour le discours d’adieu (13-17), de préférence en une seule fois, parce que c’est un entretien continu. Si tu cherches un évangile à lire avec quelqu’un qui se pose des questions sur la foi, c’est un bon choix, justement à cause de 20.31.",
    related: [
      { slug: "1-johannes", reason: "Le même langage de lumière, d’amour et de demeurer, appliqué à la vie dans l’Église." },
      { slug: "genesis", reason: "Jean 1 commence par les mêmes mots que Genèse 1 : au commencement." },
      { slug: "exodus", reason: "La Pâque, la manne et le tabernacle reviennent chez Jean dans la personne de Jésus." },
    ],
  },
  {
    slug: "handelingen",
    aboutAnswer:
      "Les Actes racontent comment Christ ressuscité bâtit son Église par le Saint-Esprit : d’un petit groupe à Jérusalem jusqu’à des Églises dans tout l’Empire romain. Pierre et Paul en sont les personnages principaux, mais le livre montre surtout comment la parole se répand.",
    author: {
      answer:
        "Les Actes ne nomment pas leur auteur, mais sont adressés, comme l’évangile selon Luc, à Théophile. L’Église ancienne attribue les deux livres à Luc, le médecin et compagnon de voyage de Paul.",
      detail:
        "En quelques endroits, le récit passe soudain de « ils » à « nous », par exemple à partir de 16.10 et pendant le voyage vers Rome (27-28). La tradition lit ces passages comme les moments où l’auteur accompagnait lui-même Paul, ce qui convient bien à Luc. Certains critiques y voient un procédé littéraire ou un journal de voyage repris. Que l’auteur ait été un historien scrupuleux ressort des nombreux détails exacts sur les lieux, les titres et les magistrats.",
    },
    date: {
      answer:
        "Probablement entre 62 et 90 après Jésus-Christ. Comme le livre se termine sur Paul prisonnier à Rome depuis deux ans, beaucoup de commentateurs le datent d’environ 62 ; d’autres pensent aux années quatre-vingt.",
      detail:
        "Le récit couvre une trentaine d’années, de l’ascension de Jésus à la captivité de Paul à Rome au début des années soixante. Il se déroule dans l’Empire romain, avec ses routes, ses ports, ses gouverneurs et son droit impérial, qui tantôt donnait de l’espace à l’Évangile, tantôt le combattait. Luc montre à plusieurs reprises que les magistrats romains ne trouvent aucun crime chez les chrétiens, depuis Gallion à Corinthe jusqu’à Festus et au roi Agrippa. Pour des lecteurs en butte à la méfiance, c’était un témoignage important.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Jérusalem",
        text: "Après quarante jours, Jésus est enlevé au ciel et promet la puissance du Saint-Esprit. À la Pentecôte, l’Esprit est répandu, Pierre prêche, et environ trois mille personnes s’ajoutent en un seul jour. La jeune Église met ses biens en commun, mais connaît aussi la fraude, avec Ananias et Saphira, et des murmures au sujet du soin des veuves. Le bloc s’achève avec le discours et la lapidation d’Étienne.",
      },
      {
        range: "8-12",
        chapter: 8,
        title: "Judée et Samarie",
        text: "La persécution qui suit la mort d’Étienne disperse les croyants, et c’est justement ainsi que la parole avance. Philippe prêche en Samarie et baptise un eunuque éthiopien. Saul, le persécuteur, est arrêté sur le chemin de Damas par le Seigneur ressuscité lui-même. À Joppé et à Césarée, Pierre apprend que Dieu reçoit aussi les païens, et à Antioche les disciples sont pour la première fois appelés chrétiens.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "Les voyages missionnaires",
        text: "D’Antioche, Barnabas et Saul sont envoyés, et Paul parcourt à plusieurs reprises l’Asie Mineure et la Grèce. Partout se voit un même schéma : d’abord la synagogue, puis les païens, ensuite des conversions, de l’opposition et une nouvelle Église. Entre-temps, à Jérusalem, les apôtres et les anciens tranchent la question de la circoncision. À Athènes, Paul parle à l’Aréopage, et à Éphèse il reste environ trois ans.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "Vers Rome",
        text: "À Jérusalem, Paul manque d’être lynché dans le temple et il est arraché à la foule par des soldats romains. Suivent des années de captivité à Césarée, des plaidoyers devant Félix, Festus et le roi Agrippa, et enfin l’appel à César. La traversée vers Rome s’achève par un naufrage près de l’île de Malte, où personne ne périt. À Rome, Paul reçoit dans le logis qu’il a loué tous ceux qui veulent l’entendre.",
      },
    ],
    themes: [
      {
        title: "Le Saint-Esprit, force motrice",
        text: "Le livre pourrait aussi s’appeler les Actes du Saint-Esprit. L’Esprit descend à la Pentecôte (2), mais aussi en Samarie (8), chez Corneille (10) et à Éphèse (19). Il met à part Barnabas et Saul pour l’oeuvre (13.2) et empêche parfois Paul d’aller quelque part (16.6-7).",
      },
      {
        title: "La parole croît",
        text: "Luc résume à chaque étape le récit par de courtes phrases disant que la parole de Dieu se répandait et se multipliait (6.7 ; 12.24 ; 19.20). Ce ne sont pas les apôtres qui sont au centre, mais l’Évangile qui se fraie un chemin, à travers prisons, persécutions et naufrage.",
      },
      {
        title: "Témoins du Seigneur ressuscité",
        text: "Les apôtres se disent sans cesse témoins de la résurrection (2.32 ; 3.15 ; 10.39-41). Leurs prédications ne tournent pas d’abord autour de la morale, mais d’un événement : Dieu a ressuscité Jésus le crucifié et l’a fait Seigneur et Christ (2.36).",
      },
    ],
    passages: [
      {
        ref: "Actes 2",
        chapter: 2,
        title: "La Pentecôte",
        text: "L’Esprit est répandu, les apôtres parlent en d’autres langues, et Pierre prêche Jésus crucifié et ressuscité.",
      },
      {
        ref: "Actes 7",
        chapter: 7,
        title: "Le discours d’Étienne",
        text: "Un survol de l’histoire d’Israël qui aboutit à la première mort de martyr, avec Saul pour spectateur.",
      },
      {
        ref: "Actes 9",
        chapter: 9,
        title: "La conversion de Saul",
        text: "Une lumière venue du ciel sur le chemin de Damas fait du persécuteur un instrument choisi.",
      },
      {
        ref: "Actes 10",
        chapter: 10,
        title: "Pierre et Corneille",
        text: "La vision d’une nappe remplie d’animaux impurs, et un centenier romain qui reçoit avec les siens le Saint-Esprit.",
      },
      {
        ref: "Actes 17",
        chapter: 17,
        title: "Paul à Athènes",
        text: "Devant l’autel au dieu inconnu, Paul annonce le Créateur, qui n’est pas loin de chacun de nous.",
      },
      {
        ref: "Actes 27",
        chapter: 27,
        title: "Le naufrage",
        text: "Une tempête de quatorze jours, un prisonnier qui rend courage à l’équipage, et le salut de tous ceux qui étaient à bord.",
      },
    ],
    inScripture: [
      "Les Actes sont le pont entre les évangiles et les épîtres. Ils montrent comment sont nées les Églises auxquelles Paul écrivit plus tard, à Philippes, Thessalonique, Corinthe et Éphèse, et donnent ainsi l’arrière-plan sur lequel lire des Romains à Philémon. En même temps, ils se rattachent à l’Ancien Testament : Pierre lit la Pentecôte comme l’accomplissement de Joël 2, et Jacques voit dans l’entrée des païens le relèvement de la tente de David dont parle Amos 9.",
      "Le livre ne se termine pas par la mort de Paul, mais sur une porte ouverte : le royaume de Dieu est annoncé librement. Il désigne ainsi, au-delà de sa dernière page, une Église qui transmet le témoignage de Christ jusqu’aux extrémités de la terre.",
    ],
    readingTip:
      "Pendant la lecture, garde sous la main une carte de la Méditerranée orientale ; les Actes sont un récit de voyage, et beaucoup ne s’éclaire qu’en voyant les distances. Lis côte à côte les prédications des chapitres 2, 13 et 17 et compare la manière dont l’Évangile est présenté aux Juifs et aux païens. À chaque nouvelle ville, lis aussi l’épître que Paul a écrite plus tard à cette Église.",
    related: [
      { slug: "lukas", reason: "La première partie de la même oeuvre, sur la vie de Jésus." },
      { slug: "romeinen", reason: "L’épître à l’Église de la ville où se terminent les Actes." },
      { slug: "galaten", reason: "Le récit par Paul lui-même de son appel et du conflit sur la circoncision." },
    ],
  },
  {
    slug: "romeinen",
    aboutAnswer:
      "L’épître aux Romains traite de l’Évangile de Jésus-Christ comme puissance de Dieu pour le salut : tous sont coupables, mais qui croit est justifié par grâce. Paul développe ce que cela signifie pour la vie nouvelle, pour Israël et pour les relations dans l’Église.",
    author: {
      answer:
        "Paul. Il se nomme au premier verset comme expéditeur, et presque personne ne doute qu’il ait écrit l’épître.",
      detail:
        "Paul était un pharisien de Tarse qui persécuta d’abord l’Église et qui, après sa rencontre avec Christ, devint l’apôtre des païens. À la fin, Tertius, qui a écrit la lettre, envoie ses salutations (16.22), et Paul nomme son hôte Gaïus. L’authenticité de l’épître n’est guère discutée. On s’est demandé en revanche si le chapitre 16, avec sa longue liste de salutations, faisait partie de la lettre à l’origine ; la plupart des commentateurs pensent que oui.",
    },
    date: {
      answer:
        "Probablement pendant l’hiver 56-57 après Jésus-Christ, à Corinthe, à la fin du troisième voyage missionnaire de Paul et peu avant son départ pour Jérusalem avec la collecte.",
      detail:
        "Paul avait annoncé l’Évangile depuis Jérusalem jusqu’en Illyrie et voulait passer par Rome pour aller en Espagne (15.19-24). Il porta d’abord les dons de la Macédoine et de l’Achaïe aux pauvres de Jérusalem (15.25-26). L’Église de Rome se composait de croyants d’origine juive et païenne. L’empereur Claude avait chassé les Juifs de Rome vers 49 après Jésus-Christ (Actes 18.2), et après leur retour les deux groupes durent de nouveau vivre ensemble. Cela aide à comprendre pourquoi l’épître accorde tant d’attention au Juif et au Grec.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Tous coupables",
        text: "Paul se présente comme serviteur de Jésus-Christ et nomme l’Évangile dont il n’a point honte. Puis il montre que les païens connaissent Dieu par la création mais ne l’honorent pas, et que les Juifs ont la loi mais ne la gardent pas. Il conclut par une série de citations des Psaumes et d’Ésaïe : « Il n’y a point de juste, pas même un seul » (3.10).",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "La justification",
        text: "À partir de 3.21 retentit le « mais maintenant » : une justice de Dieu sans la loi, donnée par la foi en Jésus-Christ, que Dieu a destiné à être victime propitiatoire. Le chapitre 4 montre par Abraham et David que ce n’est pas une doctrine nouvelle. Le chapitre 5 en décrit les fruits : la paix avec Dieu, une espérance qui ne trompe point, et Christ, le nouveau chef en face d’Adam.",
      },
      {
        range: "6-8",
        chapter: 6,
        title: "Vivre par l’Esprit",
        text: "Faut-il alors demeurer dans le péché pour que la grâce abonde ? Paul répond par le baptême : qui est mort avec Christ vit pour Dieu. Le chapitre 7 décrit le combat douloureux de qui veut le bien mais fait le mal. Le chapitre 8 s’ouvre sur la certitude qu’il n’y a aucune condamnation pour ceux qui sont en Jésus-Christ, et se termine par un hymne à l’amour indéfectible de Dieu.",
      },
      {
        range: "9-11",
        chapter: 9,
        title: "Israël",
        text: "Paul éprouve une grande tristesse pour ceux de sa nation qui rejettent Christ. Il montre que la parole de Dieu n’est pas restée sans effet, parce que Dieu choisit librement, mais aussi qu’Israël est responsable de son incrédulité. Dieu n’a pas rejeté son peuple : il y a un reste, et Paul dit que tout Israël sera sauvé (11.26), un texte que les commentateurs comprennent diversement. Le bloc se termine en adoration.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "La foi vécue",
        text: "À cause des compassions de Dieu, Paul demande aux croyants d’offrir leur corps comme un sacrifice vivant. Il parle de la diversité des dons, de l’amour qui surmonte le mal par le bien, de la soumission aux autorités et de la patience envers qui est faible dans la foi. Après ses projets de voyage vient une longue liste de noms, parmi lesquels on remarque beaucoup de femmes qui servaient dans l’Église.",
      },
    ],
    themes: [
      {
        title: "La justification par la foi",
        text: "Le coeur de l’épître est que l’homme n’est pas justifié par les oeuvres de la loi, mais par la foi en Christ, par grâce (3.24-28). Dieu impute la justice, comme il l’a fait pour Abraham (4.3). Cette doctrine a été redécouverte à la Réforme et se trouve depuis lors au centre des Églises protestantes.",
      },
      {
        title: "L’assurance en Christ",
        text: "Le chapitre 8 compte parmi les plus consolants de la Bible. L’Esprit rend témoignage à notre esprit que nous sommes enfants de Dieu (8.16), toutes choses concourent au bien de ceux qui aiment Dieu (8.28), et rien ne peut nous séparer de son amour en Jésus-Christ (8.38-39).",
      },
      {
        title: "Une seule Église de Juifs et de païens",
        text: "Paul écrit sans cesse : du Juif premièrement, puis du Grec (1.16 ; 2.9-10). Il avertit les croyants venus du paganisme de ne pas se glorifier aux dépens des branches naturelles de l’olivier (11.18), et appelle les deux groupes à s’accueillir, comme Christ les a accueillis (15.7).",
      },
    ],
    passages: [
      {
        ref: "Romains 1",
        chapter: 1,
        title: "Point de honte",
        text: "Paul n’a pas honte de l’Évangile, car en lui est révélée la justice de Dieu, par la foi et pour la foi (1.16-17).",
      },
      {
        ref: "Romains 3",
        chapter: 3,
        title: "Tous ont péché",
        text: "Le diagnostic et le remède en un seul chapitre : personne n’est juste, mais Dieu justifie gratuitement, par la rédemption qui est en Jésus-Christ.",
      },
      {
        ref: "Romains 5",
        chapter: 5,
        title: "Adam et Christ",
        text: "Par un seul homme le péché est entré dans le monde, et par un seul homme viennent la grâce et la vie.",
      },
      {
        ref: "Romains 8",
        chapter: 8,
        title: "Rien ne peut nous séparer",
        text: "De la vie par l’Esprit à l’hymne selon lequel ni la mort ni la vie ne peuvent nous séparer de l’amour de Dieu.",
      },
      {
        ref: "Romains 12",
        chapter: 12,
        title: "Un sacrifice vivant",
        text: "« Ne vous conformez pas au siècle présent, mais soyez transformés par le renouvellement de l’intelligence » (12.2).",
      },
    ],
    inScripture: [
      "L’épître aux Romains est remplie de l’Ancien Testament ; Paul le cite des dizaines de fois. Son texte central vient d’Habakuk 2.4, le juste vivra par la foi (1.17), et son témoin principal est l’Abraham de Genèse 15. Il montre ainsi que l’Évangile n’est pas une rupture avec l’Écriture, mais son accomplissement.",
      "Aucune épître n’a eu plus d’influence dans l’histoire de l’Église. Augustin s’est converti à partir de Romains 13, Luther a trouvé en 1.17 la clé de l’Évangile, et le Catéchisme de Heidelberg suit, avec ses trois temps de la misère, de la délivrance et de la reconnaissance, la même ligne que cette épître. L’épître aux Galates traite les mêmes thèmes de façon plus brève et plus vive.",
    ],
    readingTip:
      "Ne lis pas les Romains d’une traite, mais en cinq étapes selon le plan ci-dessus, et après chaque étape résume l’argument en quelques phrases. Sois attentif aux questions que Paul se pose à lui-même, comme « que dirons-nous donc ? » ; c’est là que son raisonnement prend chaque fois un nouveau tournant. Si tu trouves le livre difficile, commence par les chapitres 5 à 8.",
    related: [
      { slug: "galaten", reason: "Le même message de la justification par la foi, plus bref et plus combatif." },
      { slug: "genesis", reason: "Abraham, sur qui Paul s’appuie au chapitre 4, et Adam du chapitre 5." },
      { slug: "habakuk", reason: "La source du texte central de Paul : le juste vivra par sa foi." },
    ],
  },
  {
    slug: "1-corinthiers",
    aboutAnswer:
      "La première épître aux Corinthiens s’adresse à une Église douée mais divisée, aux prises avec l’orgueil, la sexualité, le culte et le doute sur la résurrection. Paul répond à leurs questions une à une à partir de la croix de Christ et de l’amour qui doit porter l’Église.",
    author: {
      answer:
        "Paul, qui avait fondé lui-même l’Église de Corinthe. Il écrit avec Sosthène, mais parle dans l’épître le plus souvent à la première personne. Sa qualité d’auteur n’est pratiquement pas mise en doute.",
      detail:
        "Paul avait travaillé un an et demi à Corinthe lors de son deuxième voyage missionnaire (Actes 18.11). Sosthène est peut-être le chef de la synagogue qui est battu en Actes 18.17, mais ce n’est pas certain. L’épître renvoie à une lettre antérieure de Paul (5.9) et à des questions que les Corinthiens lui avaient posées par écrit (7.1). À la fin, Paul écrit la salutation de sa propre main (16.21).",
    },
    date: {
      answer:
        "Probablement vers 54-55 après Jésus-Christ, d’Éphèse, pendant le troisième voyage missionnaire de Paul. Il comptait y rester jusqu’à la Pentecôte (16.8).",
      detail:
        "Corinthe était une colonie romaine, rebâtie en 44 avant Jésus-Christ, avec deux ports et une population venue de tous les horizons. Le commerce, la richesse, la philosophie et une foule bigarrée de temples marquaient la ville. Paul apprit par les gens de Chloé qu’il y avait des disputes (1.11) et reçut la visite de Stéphanas, Fortunatus et Achaïcus (16.17). L’Église se composait surtout de gens sans prestige (1.26), avec quelques personnes aisées, comme Crispus et Gaïus (1.14).",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Les divisions",
        text: "L’Église se fragmente en petits groupes qui se réclament de Paul, d’Apollos, de Céphas ou de Christ. Paul leur oppose la croix, folle et faible aux yeux du monde, mais qui se révèle puissance et sagesse de Dieu. Les docteurs ne sont que des serviteurs : l’un plante, l’autre arrose, mais c’est Dieu qui fait croître. Qui bâtit doit bâtir sur le seul fondement, Jésus-Christ.",
      },
      {
        range: "5-7",
        chapter: 5,
        title: "Morale et mariage",
        text: "Un homme vit avec la femme de son père, et l’Église n’intervient pas ; Paul exige la discipline. Des frères se traînent les uns les autres devant des juges païens. Paul rappelle que leur corps est le temple du Saint-Esprit et qu’ils ont été rachetés à un grand prix. Au chapitre 7, il répond à des questions sur le mariage, le divorce et le célibat, en laissant place au don que chacun tient de Dieu.",
      },
      {
        range: "8-11",
        chapter: 8,
        title: "Liberté et assemblée",
        text: "Un chrétien peut-il manger de la viande sacrifiée aux idoles ? Paul répond que la connaissance enfle mais que l’amour édifie, et que la liberté doit céder devant la conscience d’un frère plus faible. Il donne lui-même l’exemple en renonçant à son droit d’être entretenu. Puis il traite de l’ordre dans l’assemblée et de la célébration de la Cène, avec les paroles d’institution qu’il avait reçues du Seigneur.",
      },
      {
        range: "12-14",
        chapter: 12,
        title: "Les dons",
        text: "Il y a diversité de dons, mais le même Esprit. Comme un corps a plusieurs membres qui ont besoin les uns des autres, il en va de même de l’Église de Christ. Puis Paul montre une voie par excellence : la charité, sans laquelle même les plus grands dons ne sont rien. Le chapitre 14 l’applique à l’assemblée : la prophétie et le parler en langues doivent servir à l’édification de tous.",
      },
      {
        range: "15-16",
        chapter: 15,
        title: "La résurrection",
        text: "Paul donne l’un des plus anciens relevés des témoins du Seigneur ressuscité : Céphas, les douze, plus de cinq cents frères, Jacques, et en dernier lieu lui-même. Si Christ n’est pas ressuscité, la foi est vaine. Mais il est ressuscité comme prémices, et ceux qui lui appartiennent recevront un corps incorruptible. L’épître se clôt sur la collecte pour Jérusalem, des projets de voyage et des salutations.",
      },
    ],
    themes: [
      {
        title: "La prédication de la croix",
        text: "Paul mesure tout à Christ crucifié. Les Juifs demandent des miracles et les Grecs cherchent la sagesse, mais lui prêche Christ crucifié (1.22-23). Ainsi tombe toute fierté tirée de sa propre sagesse, de sa naissance ou de son éloquence. Que celui qui se glorifie se glorifie dans le Seigneur (1.31).",
      },
      {
        title: "Un seul corps, plusieurs membres",
        text: "L’Église est le corps de Christ (12.27). Aucun membre ne peut dire qu’il n’a pas besoin de l’autre, et les membres qui paraissent les plus faibles sont précisément nécessaires (12.22). Cela touche à tout dans l’épître : les partis, les procès, la Cène et l’usage des dons.",
      },
      {
        title: "La résurrection du corps",
        text: "Beaucoup de Grecs tenaient le corps pour moins important que l’âme. Paul enseigne autre chose : le corps est pour le Seigneur (6.13), et la résurrection de Christ est les prémices de la résurrection corporelle de tous ceux qui sont à lui (15.20-23). C’est pourquoi le travail dans le Seigneur n’est jamais vain (15.58).",
      },
    ],
    passages: [
      {
        ref: "1 Corinthiens 1",
        chapter: 1,
        title: "La folie de la croix",
        text: "La prédication de la croix est une folie pour ceux qui périssent, mais une puissance de Dieu pour ceux qui sont sauvés.",
      },
      {
        ref: "1 Corinthiens 11",
        chapter: 11,
        title: "L’institution de la Cène",
        text: "Paul transmet ce qu’il a reçu du Seigneur : le pain et la coupe en mémoire de lui, et un appel à s’éprouver soi-même.",
      },
      {
        ref: "1 Corinthiens 12",
        chapter: 12,
        title: "Le corps de Christ",
        text: "Plusieurs membres et un seul corps : le pied, la main, l’oeil et l’oreille ont tous besoin les uns des autres.",
      },
      {
        ref: "1 Corinthiens 13",
        chapter: 13,
        title: "L’hymne à la charité",
        text: "« La charité est patiente, elle est pleine de bonté » ; la foi, l’espérance et la charité demeurent, « mais la plus grande de ces choses, c’est la charité ».",
      },
      {
        ref: "1 Corinthiens 15",
        chapter: 15,
        title: "Christ est ressuscité",
        text: "L’exposé le plus complet sur la résurrection, qui se termine par la question triomphante : ô mort, où est ton aiguillon ?",
      },
    ],
    inScripture: [
      "La première épître aux Corinthiens revient souvent à l’Ancien Testament. La marche d’Israël au désert sert d’avertissement à l’Église (10.1-11), Christ est appelé notre Pâque (5.7), et la parole selon laquelle Dieu détruit la sagesse des sages vient d’Ésaïe 29.14 (1.19). Adam et Christ sont ici aussi face à face (15.22, 45).",
      "L’épître se rattache à Actes 18, où est racontée la fondation de l’Église, et trouve une suite dans 2 Corinthiens. Le passage sur la Cène au chapitre 11 est l’une des plus anciennes descriptions de sa célébration, et le chapitre 15 contient l’une des plus anciennes confessions de foi : Christ est mort pour nos péchés, a été enseveli et est ressuscité selon les Écritures.",
    ],
    readingTip:
      "Lis 1 Corinthiens comme la réponse à une lettre que tu n’as pas toi-même : à chaque nouveau sujet, cherche la question ou le problème qui se cache derrière, souvent introduit par « pour ce qui concerne » (7.1 ; 8.1 ; 12.1 ; 16.1). Lis le chapitre 13 en tenant compte de son contexte, entre le 12 et le 14. Et garde le chapitre 15 pour un moment tranquille : c’est l’un des plus solides motifs de consolation du Nouveau Testament.",
    related: [
      { slug: "2-corinthiers", reason: "La suite : la même Église, une relation abîmée et la force dans la faiblesse." },
      { slug: "handelingen", reason: "Le chapitre 18 raconte comment Paul a fondé l’Église de Corinthe." },
      { slug: "romeinen", reason: "Écrite de Corinthe, avec la même image d’un seul corps et de plusieurs membres." },
    ],
  },
  {
    slug: "2-corinthiers",
    aboutAnswer:
      "La deuxième épître aux Corinthiens traite du ministère de Paul à un moment de tension avec l’Église de Corinthe. Il défend son apostolat non par des exploits impressionnants, mais par ses souffrances, parle de la réconciliation en Christ et appelle à la générosité envers les pauvres de Jérusalem.",
    author: {
      answer:
        "Paul, avec Timothée comme coexpéditeur. Que Paul en soit l’auteur n’est guère mis en doute ; l’épître compte justement parmi ses plus personnelles.",
      detail:
        "L’épître laisse voir un passé mouvementé. Après 1 Corinthiens, Paul fit entre-temps une visite pénible (2.1) et écrivit une lettre avec beaucoup de larmes (2.4). Tite apporta plus tard de bonnes nouvelles de l’Église (7.6-7). Comme le ton change fortement après le chapitre 9, certains commentateurs pensent que les chapitres 10-13 formaient à l’origine une lettre à part. D’autres expliquent ce changement par de nouvelles informations ou par les différents groupes dans l’Église.",
    },
    date: {
      answer:
        "Probablement en 55-56 après Jésus-Christ, de Macédoine, quelques mois après 1 Corinthiens et peu avant la dernière visite de Paul à Corinthe.",
      detail:
        "Paul venait de traverser en Asie une épreuve si rude qu’il désespérait même de conserver la vie (1.8). À Troas, il n’eut pas de repos parce que Tite n’y était pas, et ce n’est qu’en Macédoine qu’il apprit que l’Église revenait à lui (2.12-13 ; 7.5-7). Entre-temps, des docteurs itinérants étaient arrivés à Corinthe, qui se prévalaient de leur origine juive, de leur éloquence et de leurs lettres de recommandation (3.1 ; 11.22). C’est sur cet arrière-plan que Paul écrit cette épître.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Ministère et réconciliation",
        text: "Paul explique pourquoi il a changé ses projets de voyage et appelle à pardonner à l’homme qui avait causé du chagrin. Puis il décrit le ministère de la nouvelle alliance, plus glorieux que celui de Moïse. Il parle du désir de la demeure céleste, de l’amour de Christ qui le presse, et de Dieu qui a réconcilié le monde avec lui-même. Le chapitre 7 se termine par la joie devant la repentance de l’Église.",
      },
      {
        range: "8-9",
        chapter: 8,
        title: "La collecte",
        text: "Les Églises de Macédoine ont donné généreusement au sein d’une pauvreté profonde, et même au-delà de leurs moyens. Paul les donne en exemple et rappelle Christ, qui pour nous s’est fait pauvre, de riche qu’il était. Il envoie Tite et deux frères en avant pour préparer le don, afin que tout se passe honnêtement. Qui sème peu moissonnera peu, et Dieu aime celui qui donne avec joie.",
      },
      {
        range: "10-13",
        chapter: 10,
        title: "Défense",
        text: "Le ton devient vif. Face à des docteurs qui se prévalent de leur origine et de leur éloquence, Paul énumère ce qu’il a souffert pour Christ. Il raconte aussi avoir été ravi jusqu’au troisième ciel, mais préfère se glorifier de ses faiblesses. L’épître se termine par un avertissement en vue de sa troisième visite et par la bénédiction de la grâce, de l’amour et de la communion du Dieu trinitaire.",
      },
    ],
    themes: [
      {
        title: "La force dans la faiblesse",
        text: "Les adversaires de Paul cherchent à impressionner ; Paul, lui, montre sa faiblesse. La puissance de Dieu s’accomplit dans la faiblesse (12.9), et c’est pourquoi il peut dire qu’il est fort quand il est faible (12.10). Le trésor de l’Évangile est porté dans des vases de terre, afin que la puissance soit attribuée à Dieu et non à nous (4.7).",
      },
      {
        title: "La réconciliation",
        text: "« Car Dieu était en Christ, réconciliant le monde avec lui-même » (5.19). Qui est en Christ est une nouvelle créature (5.17), et les apôtres sont des ambassadeurs qui supplient : « Soyez réconciliés avec Dieu ! » (5.20). Le fondement en est donné en 5.21 : « Celui qui n’a point connu le péché, il l’a fait devenir péché pour nous ».",
      },
      {
        title: "La consolation dans la souffrance",
        text: "L’épître s’ouvre sur Dieu, le Père des miséricordes et le Dieu de toute consolation, qui nous console dans toutes nos afflictions (1.3-4). Qui a été consolé peut consoler les autres. La souffrance que Paul décrit n’est pas une honte, mais fait partie de son ministère, et la perspective de la gloire rend l’affliction légère (4.17).",
      },
    ],
    passages: [
      {
        ref: "2 Corinthiens 4",
        chapter: 4,
        title: "Un trésor dans des vases de terre",
        text: "Pressés de toute manière, mais non réduits à l’extrémité ; dans la détresse, mais non dans le désespoir : la puissance vient de Dieu.",
      },
      {
        ref: "2 Corinthiens 5",
        chapter: 5,
        title: "Une nouvelle créature",
        text: "Les choses anciennes sont passées : le coeur du message de Paul sur la réconciliation avec Dieu.",
      },
      {
        ref: "2 Corinthiens 8-9",
        chapter: 8,
        title: "Celui qui donne avec joie",
        text: "L’exemple de Christ qui s’est fait pauvre, et la promesse que Dieu peut répandre en abondance toutes ses grâces.",
      },
      {
        ref: "2 Corinthiens 11",
        chapter: 11,
        title: "La liste des souffrances de Paul",
        text: "Prisons, coups, lapidation et naufrages : la gloire d’un apôtre qui énumère ses faiblesses.",
      },
      {
        ref: "2 Corinthiens 12",
        chapter: 12,
        title: "L’écharde dans la chair",
        text: "Trois fois Paul prie d’en être délivré, et la réponse est que la grâce de Dieu suffit.",
      },
    ],
    inScripture: [
      "Au chapitre 3, Paul place la nouvelle alliance à côté de l’alliance du Sinaï. Il pense à Moïse, dont le visage rayonnait et qui portait un voile (Exode 34.29-35), et à la promesse de Jérémie 31 et d’Ézéchiel 36 selon laquelle Dieu écrirait sa loi dans le coeur. À propos de la collecte, il rappelle la manne d’Exode 16 : celui qui avait ramassé beaucoup n’avait rien de trop (8.15).",
      "L’épître montre ce que suivre Christ crucifié signifie pour un serviteur de l’Évangile. En lisant Actes 18-20, on voit l’itinéraire extérieur ; ici on lit ce qui se passait au-dedans. La bénédiction finale est l’un des passages les plus clairs où le Père, le Fils et le Saint-Esprit sont nommés ensemble.",
    ],
    readingTip:
      "Lis d’abord 1 Corinthiens et Actes 18-20 ; tu comprendras alors la tension qui résonne dans cette épître. Lis ensuite 2 Corinthiens comme une lettre personnelle, attentif aux émotions : la joie, le souci, l’ironie et la tendresse se succèdent. Prends à part les chapitres 10-13 et observe comment Paul doit se glorifier à contrecoeur.",
    related: [
      { slug: "1-corinthiers", reason: "La première épître à la même Église, avec les problèmes sur lesquels s’appuie celle-ci." },
      { slug: "exodus", reason: "Moïse au visage rayonnant et le voile, auxquels le chapitre 3 fait retour." },
      { slug: "filippenzen", reason: "Encore une épître personnelle sur la joie et la force au milieu de la souffrance." },
    ],
  },
  {
    slug: "galaten",
    aboutAnswer:
      "L’épître aux Galates traite de la question de savoir si les chrétiens venus du paganisme doivent observer la loi de Moïse pour appartenir au peuple de Dieu. Paul répond avec vigueur que l’homme n’est justifié que par la foi en Christ, et que cette liberté s’exprime dans l’amour et une vie selon l’Esprit.",
    author: {
      answer:
        "Paul. Il se nomme comme expéditeur et raconte en détail son propre appel ; sa qualité d’auteur est presque universellement admise.",
      detail:
        "L’épître vient de Paul et de tous les frères qui étaient avec lui (1.2), et s’adresse aux Églises de la Galatie. À la fin, Paul prend lui-même la plume (6.11). Il rappelle à ses lecteurs qu’il est arrivé chez eux malade, et avec quelle chaleur ils l’ont alors reçu, comme un ange de Dieu (4.13-14). Ce lien personnel rend d’autant plus grande sa déception devant leur volte-face.",
    },
    date: {
      answer:
        "Probablement entre 48 et 55 après Jésus-Christ. Qui pense aux Églises du sud de la Galatie date souvent l’épître d’environ 48-49, avant l’assemblée de Jérusalem ; qui pense à la Galatie du nord arrive au milieu des années cinquante.",
      detail:
        "La Galatie était une province romaine située dans l’actuelle Turquie. Selon l’hypothèse du sud, il s’agit des villes d’Antioche de Pisidie, Iconium, Lystre et Derbe, où Paul et Barnabas fondèrent des Églises lors du premier voyage missionnaire (Actes 13-14). Peu après le départ de Paul vinrent des docteurs qui disaient que les croyants d’origine païenne devaient être circoncis et observer la loi. La question était ainsi posée : qui fait partie du peuple de Dieu, et sur quel fondement ?",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Pas d’autre évangile",
        text: "Paul prononce l’anathème sur quiconque annonce un autre évangile, fût-ce un ange du ciel. Il montre qu’il n’a pas reçu son Évangile des hommes, mais par une révélation de Jésus-Christ. Les apôtres de Jérusalem ont reconnu son appel, et quand Pierre, à Antioche, recula pourtant devant la table des païens, Paul le reprit ouvertement.",
      },
      {
        range: "3-4",
        chapter: 3,
        title: "La foi et la loi",
        text: "Les Galates ont-ils reçu l’Esprit par les oeuvres de la loi ou par la prédication de la foi ? Paul renvoie à Abraham, dont la foi lui fut imputée à justice, et à Christ, qui a porté la malédiction de la loi en étant pendu au bois. La loi est venue quatre cent trente ans plus tard et ne peut annuler la promesse. Qui croit n’est plus esclave, mais fils et héritier.",
      },
      {
        range: "5-6",
        chapter: 5,
        title: "La liberté",
        text: "Christ nous a affranchis, et les Galates ne doivent donc pas se laisser remettre sous le joug de la servitude. Mais la liberté n’est pas un passe-droit pour la chair : qui vit par l’Esprit doit aussi marcher selon l’Esprit. Paul appelle à redresser avec douceur celui qui est tombé et à faire le bien envers tous, surtout envers les frères en la foi. Il conclut en ne se glorifiant que de la croix.",
      },
    ],
    themes: [
      {
        title: "La justification par la foi seule",
        text: "Le verset 2.16 en donne le coeur : l’homme n’est pas justifié en faisant ce que demande la loi, mais par la foi en Jésus-Christ. Paul tient cela pour si essentiel qu’il va jusqu’à reprendre Pierre. Qui ajoute une condition à Christ rejette, selon lui, la grâce (2.21 ; 5.4).",
      },
      {
        title: "Fils et héritiers",
        text: "Lorsque les temps ont été accomplis, Dieu a envoyé son Fils, né d’une femme, afin que nous recevions l’adoption (4.4-5). L’Esprit crie dans nos coeurs : Abba, Père. Ainsi tout croyant fait partie de la postérité d’Abraham, sans distinction de Juif et de Grec, d’esclave et de libre, d’homme et de femme (3.28-29).",
      },
      {
        title: "Le fruit de l’Esprit",
        text: "La liberté en Christ ne mène pas au dérèglement, mais à une vie nouvelle. Paul oppose aux oeuvres de la chair, comme les querelles, la jalousie et l’ivrognerie, le fruit de l’Esprit en neuf traits : l’amour, la joie, la paix, la patience, la bonté, la bénignité, la fidélité, la douceur et la tempérance (5.22-23). Toute la loi est accomplie dans le commandement d’aimer son prochain comme soi-même (5.14).",
      },
    ],
    passages: [
      {
        ref: "Galates 1",
        chapter: 1,
        title: "Pas d’autre évangile",
        text: "Une ouverture d’une vivacité inhabituelle : qui annonce un autre évangile que celui de Christ tombe sous l’anathème.",
      },
      {
        ref: "Galates 2",
        chapter: 2,
        title: "Crucifié avec Christ",
        text: "Paul reprend Pierre à Antioche et écrit : « si je vis, ce n’est plus moi qui vis, c’est Christ qui vit en moi » (2.20).",
      },
      {
        ref: "Galates 3",
        chapter: 3,
        title: "Abraham et la promesse",
        text: "Le juste vivra par la foi, et la loi a été un pédagogue pour conduire à Christ.",
      },
      {
        ref: "Galates 4",
        chapter: 4,
        title: "Agar et Sara",
        text: "Une allégorie sur deux femmes et deux alliances : l’esclave et la femme libre, le Sinaï et la Jérusalem d’en haut.",
      },
      {
        ref: "Galates 5",
        chapter: 5,
        title: "Demeurez fermes dans la liberté",
        text: "Marchez selon l’Esprit : le fruit contre lequel il n’y a point de loi, face aux oeuvres de la chair.",
      },
      {
        ref: "Galates 6",
        chapter: 6,
        title: "Porter les fardeaux les uns des autres",
        text: "Vous accomplirez ainsi la loi de Christ ; et ce qu’un homme aura semé, il le moissonnera aussi.",
      },
    ],
    inScripture: [
      "L’épître aux Galates s’appuie fortement sur la Genèse. Paul cite la promesse faite à Abraham que toutes les nations seront bénies en lui (3.8), renvoie à sa foi d’après Genèse 15.6, et utilise l’histoire d’Agar et de Sara en Genèse 16 et 21. D’Habakuk 2.4 il tire que le juste vivra par la foi, et de Deutéronome 21.23 la malédiction de celui qui est pendu au bois.",
      "L’épître aux Romains reprend plus tard le même sujet avec plus de calme et d’ampleur, et Actes 15 montre comment l’Église tout entière a répondu à la question de la circoncision. À la Réforme, les Galates furent l’une des épîtres préférées de Luther ; il en a écrit un commentaire célèbre.",
    ],
    readingTip:
      "Lis les Galates d’une traite ; l’épître semble écrite d’un seul souffle. Sois attentif aux émotions de Paul : étonnement, colère, inquiétude et tendresse, comme celle d’une mère dans les douleurs de l’enfantement (4.19). Lis ensuite Actes 15 et compare la manière dont la question de la circoncision y est débattue. Parcours lentement le chapitre 3, avec Genèse 12 et 15 à côté.",
    related: [
      { slug: "romeinen", reason: "Le même Évangile de la justification par la foi, développé avec plus de calme et d’ampleur." },
      { slug: "handelingen", reason: "Chapitres 13-15 : les Églises de Galatie et l’assemblée sur la circoncision." },
      { slug: "genesis", reason: "Abraham, la promesse, Agar et Sara : la matière de l’argumentation de Paul." },
    ],
  },
];
