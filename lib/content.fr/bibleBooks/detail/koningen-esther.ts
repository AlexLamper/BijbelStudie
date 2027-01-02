import type { BookDetail } from "../../../content/bibleBooks/types";

/** Contenu propre aux pages des livres, voir BookDetail dans les types. */
export const DETAIL_KONINGEN_ESTHER: BookDetail[] = [
  {
    slug: "1-koningen",
    aboutAnswer:
      "1 Rois raconte l’époque florissante de Salomon et la construction du temple à Jérusalem, puis la division du royaume qui suit. Dans la seconde moitié, le prophète Élie fait face au roi Achab et au culte de Baal.",
    author: {
      answer:
        "1 Rois ne nomme pas son auteur. La tradition juive (le Talmud) attribue les livres des Rois au prophète Jérémie ; beaucoup de commentateurs parlent avec plus de prudence d’un historien prophétique inconnu du temps de l’exil.",
      detail:
        "L’auteur a travaillé avec des sources qu’il nomme lui-même, comme le livre des actes de Salomon (11.41) et les chroniques des rois d’Israël et de Juda (14.19, 29). Son critère est toujours le même : le roi a-t-il servi l’Éternel seul, ou a-t-il laissé les idoles et les hauts lieux ? Comme ce critère rejoint de très près le Deutéronome, les spécialistes parlent souvent d’une historiographie deutéronomiste. Quel qu’il soit, l’auteur a écrit en prophète et non en chroniqueur de cour.",
    },
    date: {
      answer:
        "1 et 2 Rois ont reçu leur forme définitive pendant l’exil à Babylone, après 561 avant Jésus-Christ, l’année où le roi Jojakin fut libéré. Les événements de 1 Rois couvrent à peu près les années 970 à 850.",
      detail:
        "Les premiers lecteurs étaient à Babylone, sans temple et sans roi. Pour eux, ce livre n’était pas une nostalgie du passé, mais une explication : comment le royaume de Salomon a-t-il pu tomber si bas ? La réponse n’est pas dans la puissance de l’Assyrie ou de Babylone, mais dans l’infidélité des rois et du peuple. Pourtant le livre laisse une espérance. La prière de Salomon à la dédicace envisage déjà des exilés qui, dans un pays lointain, rentrent en eux-mêmes et prient vers ce lieu (8.46-50).",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "Salomon",
        text: "Salomon monte sur le trône après une lutte de pouvoir avec son frère Adonija et demande à Gabaon la sagesse pour juger le peuple. Cette sagesse se montre avec deux femmes et un enfant, sa richesse avec la visite de la reine de Séba. Le coeur de cette partie est le temple : sept ans de travaux, l’arche dans le lieu très saint et une prière qui inclut aussi l’étranger. Mais dans sa vieillesse, ses nombreuses femmes inclinent son coeur vers d’autres dieux.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "La division",
        text: "Roboam refuse d’alléger le lourd joug de son père et écoute ses jeunes conseillers. Dix tribus suivent leur propre chemin avec Jéroboam, qui dresse des autels à Dan et à Béthel pour tenir son peuple loin de Jérusalem. Dans le nord se succèdent ensuite des règnes courts, avec conspirations et meurtres, jusqu’à ce qu’Omri fonde la ville de Samarie et que son fils Achab devienne roi.",
      },
      {
        range: "17-19",
        chapter: 17,
        title: "Élie",
        text: "Sans être annoncé, Élie se présente devant Achab et annonce la sécheresse. Dieu le nourrit par des corbeaux au torrent de Kerith, puis par une veuve païenne à Sarepta, dont il reçoit le fils revenu de la mort. Au Carmel tombe le feu de l’Éternel, mais peu après Élie fuit devant Jézabel. À Horeb, il ne reçoit pas de reproche, mais du pain, du repos, un murmure doux et léger et une mission nouvelle.",
      },
      {
        range: "20-22",
        chapter: 20,
        title: "Achab",
        text: "Achab remporte deux batailles contre Ben-Hadad de Syrie, mais le laisse partir à ses propres conditions. Pour la vigne de Naboth, Jézabel fait lapider un innocent, et Élie annonce le jugement ; parce qu’Achab s’humilie, il obtient un délai. Au dernier chapitre, Michée, fils de Jimla, est le seul prophète à dire la vérité. Achab se déguise pour le combat et est pourtant atteint par une flèche tirée au hasard.",
      },
    ],
    themes: [
      {
        title: "La sagesse, don de Dieu",
        text: "La sagesse de Salomon est un don, demandé dans la prière (3.9-12), qui se manifeste dans la justice, le gouvernement et la connaissance des plantes et des animaux (chapitre 4). Le tragique est que ce même roi sage laisse détourner son coeur (11.4). La sagesse ne garde que celui qui continue à craindre l’Éternel.",
      },
      {
        title: "Un Dieu qui habite chez son peuple",
        text: "Le temple est le centre du livre. Salomon sait que les cieux des cieux ne peuvent contenir Dieu (8.27), et pourtant Dieu promet que son nom, ses yeux et son coeur seront sur cette maison (9.3). Cette proximité est une grâce, mais non une garantie : qui sert d’autres dieux perd aussi le temple (9.6-9).",
      },
      {
        title: "L’Éternel seul",
        text: "Au Carmel, Élie demande au peuple jusqu’à quand il clochera des deux côtés (18.21). Cette question traverse tout le livre : les veaux de Jéroboam, le Baal de Jézabel, les hauts lieux en Juda. Dieu ne se laisse pas partager, et il garde en Israël sept mille hommes qui n’ont pas fléchi le genou devant Baal (19.18).",
      },
    ],
    passages: [
      {
        ref: "1 Rois 3",
        chapter: 3,
        title: "Salomon demande la sagesse",
        text: "Un songe à Gabaon, une prière modeste et, aussitôt après, le jugement sur l’enfant de deux femmes.",
      },
      {
        ref: "1 Rois 8",
        chapter: 8,
        title: "La dédicace du temple",
        text: "La nuée remplit la maison, et Salomon prie pour le péché, la sécheresse, la guerre, l’exil et même pour l’étranger.",
      },
      {
        ref: "1 Rois 12",
        chapter: 12,
        title: "Le royaume se déchire",
        text: "Un roi qui ne veut pas écouter, et un nouveau roi qui dresse des veaux d’or à Dan et à Béthel.",
      },
      {
        ref: "1 Rois 17",
        chapter: 17,
        title: "La veuve de Sarepta",
        text: "Un pot de farine qui ne se vide pas et une cruche d’huile qui ne s’épuise pas, chez une femme païenne hors d’Israël.",
      },
      {
        ref: "1 Rois 18",
        chapter: 18,
        title: "Élie au Carmel",
        text: "Quatre cent cinquante prophètes de Baal face à un seul prophète de l’Éternel, et le feu du ciel sur un autel trempé d’eau.",
      },
      {
        ref: "1 Rois 19",
        chapter: 19,
        title: "Le murmure doux et léger",
        text: "Après la tempête, le tremblement de terre et le feu, Dieu vient dans le calme vers un Élie épuisé à Horeb.",
      },
    ],
    inScripture: [
      "1 Rois est la suite de 2 Samuel et montre ce que devient la promesse faite à David (2 Samuel 7). Le temple de Salomon accomplit une ligne commencée avec le tabernacle dans l’Exode. Les Chroniques racontent plus tard la même période pour ceux qui sont revenus de Babylone.",
      "Le Nouveau Testament aussi revient souvent à ce livre. Jésus dit qu’il y a ici plus que Salomon (Matthieu 12.42) et parle de son corps comme d’un temple (Jean 2.19-21). Il désigne la veuve de Sarepta pour montrer que la grâce de Dieu va aussi hors d’Israël (Luc 4.25-26). Jacques dit qu’Élie était un homme de la même nature que nous, dont la prière fut exaucée (Jacques 5.17-18), et sur la montagne de la transfiguration Élie se tient près du Seigneur Jésus.",
    ],
    readingTip:
      "Lis 1 Rois un stylo à la main et note pour chaque roi deux choses : la durée de son règne et le jugement que l’auteur porte sur lui. Le schéma du livre apparaîtra de lui-même. Lis en revanche les chapitres 17 à 19 d’un trait : les récits sur Élie forment une seule narration et se savourent mieux ainsi.",
    related: [
      { slug: "2-samuel", reason: "Ce qui précède : David et la promesse d’une maison qui subsistera toujours." },
      { slug: "2-koningen", reason: "La suite : Élisée, la chute de Samarie et finalement celle de Jérusalem." },
      { slug: "2-kronieken", reason: "Salomon et les rois de Juda, racontés à nouveau pour les exilés revenus." },
    ],
  },
  {
    slug: "2-koningen",
    aboutAnswer:
      "2 Rois parle des derniers siècles des royaumes d’Israël et de Juda : les miracles d’Élisée, la chute de Samarie en 722 avant Jésus-Christ, les réformes d’Ézéchias et de Josias, et la destruction de Jérusalem par Babylone.",
    author: {
      answer:
        "2 Rois non plus ne nomme pas d’auteur ; il formait à l’origine un seul livre avec 1 Rois. La tradition juive désigne Jérémie, d’autres pensent à un historien prophétique inconnu de l’exil.",
      detail:
        "La grande ressemblance entre 2 Rois 24-25 et Jérémie 52 montre combien le livre est proche du milieu de Jérémie. En même temps, l’auteur renvoie sans cesse à des sources plus anciennes, comme les chroniques des rois de Juda, et reprend de longs récits sur les prophètes. Le résultat est une histoire écrite avec un regard de prophète : ce n’est pas la victoire militaire qui décide de l’issue, mais la manière dont les rois traitent la parole de Dieu.",
    },
    date: {
      answer:
        "2 Rois a été achevé pendant l’exil : le dernier événement qu’il mentionne est la libération de Jojakin vers 561 avant Jésus-Christ. Le livre couvre à peu près la période de 850 à 561.",
      detail:
        "Les lecteurs étaient à Babylone ou parmi les ruines de Juda. Ils se demandaient si Dieu les avait abandonnés, ou s’il était impuissant face aux dieux de Babylone. 2 Rois donne une autre réponse : le jugement est venu de l’Éternel lui-même, après des siècles d’avertissements par ses serviteurs les prophètes (17.13). Qui le reconnaît voit aussi la lueur de la fin : la lignée de David vit encore, à la table du roi de Babylone.",
    },
    structure: [
      {
        range: "1-8",
        chapter: 1,
        title: "Élisée",
        text: "Élie est enlevé dans un tourbillon et Élisée ramasse son manteau. Suit une série de miracles, souvent petits et domestiques : une eau assainie, une huile qui continue de couler, un fils pour une femme de Sunem, un potage empoisonné devenu mangeable. Le plus connu est celui de Naaman, le chef d’armée syrien qui doit se plonger sept fois dans le Jourdain. Aux chapitres 6 et 7, Dieu sauve Samarie assiégée d’une manière que personne ne croyait possible.",
      },
      {
        range: "9-17",
        chapter: 9,
        title: "La fin d’Israël",
        text: "Sur l’ordre d’Élisée, Jéhu est oint roi. Il extermine dans le sang la maison d’Achab et le culte de Baal, mais laisse debout les veaux de Jéroboam. En Juda, Athalie s’empare du pouvoir ; le petit Joas est caché dans le temple puis couronné. Ensuite les derniers rois du nord se succèdent rapidement, jusqu’à ce que l’Assyrie prenne Samarie. Le chapitre 17 explique longuement pourquoi.",
      },
      {
        range: "18-20",
        chapter: 18,
        title: "Ézéchias",
        text: "Ézéchias met sa confiance en l’Éternel comme aucun roi de Juda avant ou après lui (18.5). Il met même en pièces le serpent d’airain de Moïse, devenu un objet de culte. Quand Sanchérib menace Jérusalem, Ézéchias déploie la lettre de menace devant l’Éternel, et Ésaïe apporte la réponse : l’Assyrien n’entrera pas dans la ville. Cette partie s’achève sur la guérison d’Ézéchias et une visite imprudente d’envoyés de Babylone.",
      },
      {
        range: "21-25",
        chapter: 21,
        title: "La fin de Juda",
        text: "Manassé règne cinquante-cinq ans et rend Juda pire que les nations chassées devant Israël. Son petit-fils Josias, lors de la réparation du temple, fait retrouver le livre de la loi, déchire ses vêtements et mène la réforme la plus profonde que Juda ait connue. Le jugement vient pourtant. Nebucadnetsar assiège Jérusalem, déporte les rois et le peuple et brûle le temple. La fin mentionne la grâce que Jojakin reçoit à Babylone.",
      },
    ],
    themes: [
      {
        title: "La parole de l’Éternel s’accomplit",
        text: "L’auteur note sans cesse que quelque chose est arrivé selon la parole de l’Éternel, dite par un prophète. Les annonces d’Élisée se réalisent, comme les paroles de jugement sur la maison d’Achab et sur Jérusalem (10.10 ; 24.2). La parole de Dieu apparaît comme la véritable force motrice de l’histoire.",
      },
      {
        title: "La patience de Dieu et son jugement",
        text: "Le jugement ne vient pas à l’improviste. Pendant des siècles Dieu envoie des prophètes, et les rois qui s’humilient obtiennent un délai, comme Josias (22.18-20). Mais la patience n’est pas l’indifférence. L’explication de 17.7-23 montre que l’exil a été la conséquence d’un choix long et délibéré contre l’Éternel.",
      },
      {
        title: "La grâce pour ceux du dehors",
        text: "Beaucoup de miracles, de façon frappante, vont à des personnes en marge : la veuve pauvre d’un prophète, une femme de Sunem, un ennemi syrien atteint de la lèpre et quatre lépreux qui découvrent les premiers la bonne nouvelle (chapitre 7). La confession de Naaman, qu’il n’y a point de Dieu sur toute la terre si ce n’est en Israël (5.15), est un sommet du livre.",
      },
    ],
    passages: [
      {
        ref: "2 Rois 2",
        chapter: 2,
        title: "L’enlèvement d’Élie",
        text: "Un char de feu, un tourbillon et Élisée qui demande une double portion de l’esprit de son maître.",
      },
      {
        ref: "2 Rois 5",
        chapter: 5,
        title: "Naaman le Syrien",
        text: "Un puissant chef d’armée apprend que la guérison ne s’achète pas et ne vient pas à ses propres conditions.",
      },
      {
        ref: "2 Rois 6",
        chapter: 6,
        title: "Des chevaux de feu autour d’Élisée",
        text: "Un serviteur effrayé ne voit que l’armée ennemie, jusqu’à ce que ses yeux s’ouvrent sur ceux qui sont avec eux.",
      },
      {
        ref: "2 Rois 17",
        chapter: 17,
        title: "La chute de Samarie",
        text: "Le royaume du nord est emmené en Assyrie, et une longue explication en donne la raison.",
      },
      {
        ref: "2 Rois 19",
        chapter: 19,
        title: "La prière d’Ézéchias",
        text: "Une lettre de menace de Sanchérib, déployée devant l’Éternel dans le temple, et une nuit où l’armée assyrienne est frappée.",
      },
      {
        ref: "2 Rois 22-23",
        chapter: 22,
        title: "Josias et le livre de la loi",
        text: "Un livre oublié est retrouvé et met en mouvement un jeune roi et tout un peuple.",
      },
    ],
    inScripture: [
      "2 Rois est la ligne du temps qui se trouve sous beaucoup de livres prophétiques. Amos et Osée prêchent dans les années avant la chute de Samarie, Ésaïe se tient aux côtés d’Ézéchias et Jérémie vit les derniers rois de Juda. La fin du livre est reprise par les Chroniques, Esdras et Néhémie.",
      "Dans le Nouveau Testament, Jésus désigne Naaman comme la preuve que la grâce de Dieu atteint aussi les païens (Luc 4.27). Jean-Baptiste vient avec l’esprit et la puissance d’Élie (Luc 1.17). Et la mince lignée de David sur laquelle le livre se termine se poursuit dans la généalogie de Matthieu 1, où Jéchonias, c’est-à-dire Jojakin, se trouve entre la déportation à Babylone et la naissance de Christ.",
    ],
    readingTip:
      "Lis les chapitres 1 à 8 comme un recueil de récits sur Élisée, et tiens à partir du chapitre 9 un schéma simple à deux colonnes : les rois d’Israël et les rois de Juda. Tu ne te perdras pas dans les noms, surtout quand un Joram et un Achazia règnent dans les deux royaumes. Avec les chapitres 18 à 20, lis aussi Ésaïe 36 à 39.",
    related: [
      { slug: "1-koningen", reason: "Le début de l’histoire : Salomon, la division et le prophète Élie." },
      { slug: "jesaja", reason: "Le prophète aux côtés du roi Ézéchias, avec le même récit du siège de Sanchérib." },
      { slug: "klaagliederen", reason: "Le deuil de Jérusalem après la destruction sur laquelle se termine 2 Rois." },
    ],
  },
  {
    slug: "1-kronieken",
    aboutAnswer:
      "1 Chroniques traite des racines et du culte d’Israël, racontés à ceux qui sont revenus de l’exil. Après neuf chapitres de généalogies vient la royauté de David, avec l’accent sur l’arche, l’alliance de Dieu avec David et la préparation du temple.",
    author: {
      answer:
        "L’auteur ne dit pas son nom et on l’appelle généralement le chroniqueur. La tradition juive attribue les Chroniques à Esdras, sacrificateur et scribe ; c’est tout à fait possible, mais non démontrable.",
      detail:
        "Le livre lui-même en dit long sur son auteur. Il est chez lui dans le service du temple, nomme par leur nom des Lévites, des chantres et des portiers, et reprend de longs passages de Samuel et des Rois. Il renvoie en outre à des sources prophétiques, comme les actes de Samuel le voyant, de Nathan le prophète et de Gad le prophète (29.29). Beaucoup de commentateurs pensent donc à un Lévite ou à un sacrificateur de l’entourage du second temple. Le recouvrement entre la fin des Chroniques et le début d’Esdras s’accorde avec la tradition qui relie les deux.",
    },
    date: {
      answer:
        "Les Chroniques ont été écrites après le retour de Babylone, probablement au 5e ou au 4e siècle avant Jésus-Christ. Les généalogies vont jusqu’à quelques générations après Zorobabel (3.19-24).",
      detail:
        "Les lecteurs habitaient la petite province perse de Juda. Le temple était de nouveau debout, mais il n’y avait pas de roi de la maison de David, et le pays n’était qu’une fraction du royaume de Salomon. Ils connaissaient déjà l’histoire par Samuel et les Rois ; il leur en fallait une nouvelle lecture. Le chroniqueur montre qu’ils sont les héritiers des promesses de Dieu et qu’un culte pur est leur première vocation.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Les généalogies",
        text: "D’Adam, par Noé et Abraham, jusqu’aux douze fils d’Israël. Juda et Lévi reçoivent le plus de place, parce que la royauté et le culte viennent de ces tribus. Entre les noms se trouvent de courts récits, comme une prière pour être béni en 4.9-10 et une victoire après un cri vers Dieu en 5.20. Cette partie se termine avec ceux qui habitaient de nouveau Jérusalem après l’exil.",
      },
      {
        range: "10-12",
        chapter: 10,
        title: "De Saül à David",
        text: "Saül n’a qu’un chapitre : sa mort sur la montagne de Guilboa, avec l’explication qu’il avait été infidèle à l’Éternel (10.13-14). Ensuite David est oint roi à Hébron par tout Israël et prend Jérusalem. De longues listes de vaillants hommes et de ralliés montrent combien le soutien à David était large, dans toutes les tribus.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "L’arche et la promesse",
        text: "La première tentative pour faire venir l’arche à Jérusalem se termine par la mort d’Uzza. La seconde fois, les Lévites portent l’arche comme la loi le prescrit, et David établit des chantres avec un psaume de louange (16.8-36). Puis David veut bâtir une maison à Dieu, mais Dieu promet à David une maison : une royauté qui subsistera toujours.",
      },
      {
        range: "18-29",
        chapter: 18,
        title: "La préparation du temple",
        text: "Les guerres de David sont racontées brièvement ; il ne peut bâtir le temple, car il a versé beaucoup de sang (22.8). Le dénombrement amène une plaie, et l’aire d’Ornan devient le lieu de l’autel. Ensuite David règle tout pour Salomon : les matériaux, les classes de sacrificateurs, les chantres, les portiers et les chefs. Le livre se termine sur les offrandes volontaires du peuple et la louange de David.",
      },
    ],
    themes: [
      {
        title: "Un peuple avec un passé",
        text: "Les généalogies disent à un peuple petit et incertain : vous en faites partie. D’Adam (1.1) à ceux qui sont revenus (chapitre 9) court une seule ligne. L’oeuvre de Dieu avec Israël n’a pas été rompue par l’exil, et les noms prouvent qu’il connaît son peuple personnellement.",
      },
      {
        title: "La louange comme service",
        text: "Là où Samuel raconte surtout la vie politique de David, les Chroniques montrent comment il organise le culte : l’arche à Jérusalem, des Lévites avec des cymbales, des luths et des harpes, une louange aux services réguliers (chapitres 15-16 et 23-26). Louer n’est pas ici un détail, mais une tâche pour laquelle des hommes sont établis.",
      },
      {
        title: "La royauté éternelle de David",
        text: "La promesse de 17.11-14 est la charnière du livre : Dieu élèvera un fils de David et affermira son trône pour toujours. Les Chroniques parlent ici de ma maison et de mon royaume (17.14), et plus tard Salomon s’assied sur le trône de l’Éternel (29.23). La royauté de David est un reflet de la royauté de Dieu lui-même.",
      },
    ],
    passages: [
      {
        ref: "1 Chroniques 4",
        chapter: 4,
        title: "Une prière pour être béni",
        text: "Parmi les noms de Juda se trouve une courte prière pour la bénédiction, l’élargissement et la protection, que Dieu exauce (4.9-10).",
      },
      {
        ref: "1 Chroniques 13 et 15",
        chapter: 13,
        title: "L’arche vers Jérusalem",
        text: "Une première tentative manquée avec un char neuf, et un second voyage où les Lévites portent l’arche.",
      },
      {
        ref: "1 Chroniques 16",
        chapter: 16,
        title: "Le psaume de reconnaissance de David",
        text: "Un chant près de l’arche qui réunit des parties des Psaumes 105, 96 et 106.",
      },
      {
        ref: "1 Chroniques 17",
        chapter: 17,
        title: "L’alliance de Dieu avec David",
        text: "Dieu promet à David une maison et une royauté éternelle, et David répond par une prière pleine d’émerveillement.",
      },
      {
        ref: "1 Chroniques 21",
        chapter: 21,
        title: "L’aire d’Ornan",
        text: "Après le péché du dénombrement, David achète le lieu où s’élèvera plus tard le temple.",
      },
      {
        ref: "1 Chroniques 29",
        chapter: 29,
        title: "Donner ce qui vient de Dieu",
        text: "La louange de David lors des offrandes pour le temple : tout vient de Dieu, et ce que le peuple donne, il le rend de sa main.",
      },
    ],
    inScripture: [
      "Dans les éditions imprimées de la Bible hébraïque, les Chroniques se trouvent tout à la fin, comme un résumé de l’histoire d’Adam à Cyrus. Elles relisent Samuel et les Rois et supposent que le lecteur connaît ces livres. Beaucoup de psaumes d’Asaph, d’Héman et d’Éthan trouvent ici leur arrière-plan : ce sont les maîtres de chant que David établit (15.17-19).",
      "Le Nouveau Testament s’ouvre de la même manière, par une généalogie (Matthieu 1). La promesse du chapitre 17 résonne dans l’annonce faite à Marie : son Fils recevra le trône de David, son père, et son règne n’aura point de fin (Luc 1.32-33). Hébreux 1.5 applique à Christ la parole selon laquelle Dieu sera un père pour ce Fils.",
    ],
    readingTip:
      "Ne te laisse pas effrayer par les neuf premiers chapitres. Lis-les comme une carte et remarque les endroits où l’auteur interrompt la liste par un court récit, car c’est là que se trouve son message. Lis ensuite les chapitres sur David à côté de 2 Samuel et note ce que les Chroniques omettent et ce qu’elles ajoutent. C’est dans ces différences qu’on entend ce que l’auteur veut montrer à ses lecteurs.",
    related: [
      { slug: "2-samuel", reason: "Le même David, mais avec son péché, sa famille et ses crises." },
      { slug: "2-kronieken", reason: "La suite : le temple de Salomon et les rois de Juda jusqu’à Cyrus." },
      { slug: "psalmen", reason: "Les chants de David, d’Asaph et d’Héman, qui trouvent ici leur place dans le culte." },
    ],
  },
  {
    slug: "2-kronieken",
    aboutAnswer:
      "2 Chroniques parle du temple de Salomon et des rois de Juda, de la construction du temple à sa destruction par Babylone. Le livre montre sans cesse comment Dieu répond à la fidélité, à l’infidélité et au repentir, et se termine par l’édit du retour.",
    author: {
      answer:
        "L’auteur est le même chroniqueur anonyme que celui de 1 Chroniques ; les deux formaient à l’origine un seul livre. La tradition juive nomme Esdras, mais le livre lui-même ne le dit pas.",
      detail:
        "La division en deux livres vient de la traduction grecque, la Septante. L’auteur prend les Rois pour source principale, mais nomme aussi d’autres écrits, comme la prophétie d’Achija de Silo (9.29) et le livre des rois de Juda et d’Israël. Sa voix propre s’entend surtout dans ce qu’il ajoute : des prières, des discours de prophètes et de longs récits de réformes que les Rois mentionnent à peine.",
    },
    date: {
      answer:
        "Comme 1 Chroniques, ce livre a été écrit après l’exil, probablement au 5e ou au 4e siècle avant Jésus-Christ. Il se termine par l’édit de Cyrus de 538.",
      detail:
        "Les exilés revenus vivaient autour d’un temple rebâti mais modeste et se demandaient si les promesses de Dieu tenaient encore. 2 Chroniques leur montre comment Dieu a agi envers Juda au fil des siècles : qui le cherchait le trouvait, et qui l’abandonnait était abandonné (15.2). Le livre ne se termine pas sur les ruines, mais sur l’appel à monter à Jérusalem. Cet appel valait aussi pour les premiers lecteurs.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Salomon",
        text: "Salomon demande à Gabaon la sagesse et l’intelligence, et reçoit en plus la richesse et la gloire. La plus grande partie traite du temple : les matériaux et les artisans venus de Tyr, la construction sur la montagne de Morija, l’arche portée à l’intérieur et le feu du ciel à la dédicace. Dieu apparaît à Salomon pendant la nuit avec la promesse de 7.14. La chute de Salomon, longuement racontée dans les Rois, reste ici hors champ.",
      },
      {
        range: "10-20",
        chapter: 10,
        title: "Les premiers rois",
        text: "Après la division, le livre ne suit plus que Juda. Roboam s’humilie quand le pharaon Schischak envahit le pays. Asa cherche l’Éternel et obtient le repos, mais à la fin il s’appuie sur un allié et sur les médecins plutôt que sur Dieu. Josaphat envoie des Lévites avec le livre de la loi à travers le pays, et remporte une guerre avec des chantres en tête au lieu de soldats.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "Le déclin",
        text: "Joram épouse une femme de la maison d’Achab, et après sa mort Athalie extermine presque toute la famille royale. Le sacrificateur Jehojada sauve le petit Joas, mais après la mort de Jehojada, Joas fait lapider son fils Zacharie. Ozias devient puissant puis orgueilleux, et il est frappé de lèpre alors qu’il veut lui-même offrir le parfum dans le temple. Achaz finit par fermer les portes de la maison de Dieu.",
      },
      {
        range: "29-36",
        chapter: 29,
        title: "D’Ézéchias à l’exil",
        text: "Ézéchias ouvre les portes du temple le premier mois de son règne et célèbre une grande Pâque, à laquelle il invite aussi ceux qui restent des tribus du nord. Manassé se repent en captivité. Josias fait lire le livre de la loi retrouvé et célèbre une Pâque comme il n’y en avait pas eu depuis Samuel. Vient ensuite la fin : le temple brûlé, le pays en repos pendant soixante-dix ans et l’édit de Cyrus.",
      },
    ],
    themes: [
      {
        title: "Chercher et être trouvé",
        text: "Le verbe chercher traverse le livre comme un fil. Qui cherche l’Éternel le trouve (15.2), et l’Éternel étend ses regards sur toute la terre pour soutenir ceux dont le coeur est tout entier à lui (16.9). Les rois ne sont pas jugés sur leur puissance, mais sur ce vers quoi allait leur coeur.",
      },
      {
        title: "Repentir et restauration",
        text: "Là où les Rois ne notent souvent que le jugement, les Chroniques racontent comment Dieu répond à l’humiliation. Roboam (12.6-7), Ézéchias (32.26) et même Manassé (33.12-13) découvrent que Dieu se laisse fléchir. La promesse de 7.14 est ainsi développée tout au long du livre, roi après roi.",
      },
      {
        title: "Le temple, lieu de la rencontre",
        text: "De la dédicace (chapitres 5-7) à la Pâque d’Ézéchias (chapitre 30) et de Josias (chapitre 35), le temple est le lieu où Dieu et son peuple se rencontrent. C’est pourquoi le sort de Juda dépend de la question de savoir si les portes du temple sont ouvertes et le service pur.",
      },
    ],
    passages: [
      {
        ref: "2 Chroniques 6",
        chapter: 6,
        title: "La prière de dédicace de Salomon",
        text: "À genoux sur une estrade devant tout Israël, Salomon prie pour toute détresse dans laquelle le peuple criera à Dieu.",
      },
      {
        ref: "2 Chroniques 7",
        chapter: 7,
        title: "Si le peuple de Dieu s’humilie",
        text: "La réponse de Dieu pendant la nuit, avec la promesse bien connue qu’il guérira le pays (7.14).",
      },
      {
        ref: "2 Chroniques 20",
        chapter: 20,
        title: "Josaphat face au nombre",
        text: "Un roi qui avoue ne pas savoir que faire, et une armée qui marche au combat en chantant.",
      },
      {
        ref: "2 Chroniques 30",
        chapter: 30,
        title: "La Pâque d’Ézéchias",
        text: "Une invitation à tout Israël, même aux tribus du nord dévasté, et une fête prolongée de sept jours.",
      },
      {
        ref: "2 Chroniques 33",
        chapter: 33,
        title: "Le repentir de Manassé",
        text: "Le pire roi de Juda est emmené enchaîné à Babylone, y prie Dieu et est exaucé.",
      },
      {
        ref: "2 Chroniques 36",
        chapter: 36,
        title: "L’édit de Cyrus",
        text: "Un roi païen appelle le peuple de Dieu à retourner à Jérusalem et à rebâtir la maison de l’Éternel.",
      },
    ],
    inScripture: [
      "2 Chroniques est parallèle à 1 et 2 Rois, mais avec son propre message. La fin, l’édit de Cyrus, revient presque mot pour mot au début d’Esdras, pour que l’histoire puisse y reprendre. Des prophètes comme Ésaïe et Jérémie sont nommés dans le livre lui-même (26.22 ; 32.20 ; 36.12, 21).",
      "Jésus nomme le sang de Zacharie en dernier dans la série des justes assassinés, à partir d’Abel (Luc 11.51). Beaucoup de commentateurs y reconnaissent le Zacharie lapidé dans le parvis du temple (24.20-22), et un indice que les Chroniques formaient déjà alors la fin de l’Écriture. Le temple autour duquel tourne tout le livre annonce Christ, en qui Dieu est vraiment venu habiter parmi les hommes (Jean 1.14).",
    ],
    readingTip:
      "Lis 2 Chroniques roi par roi en posant trois questions à chacun : a-t-il cherché l’Éternel, comment a-t-il réagi à un prophète, et comment a-t-il fini ? Tu verras que beaucoup de rois commencent bien et finissent mal. Pour comparer avec les Rois, prends une bible avec des références parallèles ; les chapitres 29 à 32 sur Ézéchias sont un bon début.",
    related: [
      { slug: "1-kronieken", reason: "La première partie du même ouvrage : les généalogies et David." },
      { slug: "2-koningen", reason: "La même période, racontée du côté d’Israël et de Juda et avec plus d’accent sur le jugement." },
      { slug: "ezra", reason: "La suite : l’édit de Cyrus devient réalité et les exilés reviennent." },
    ],
  },
  {
    slug: "ezra",
    aboutAnswer:
      "Esdras raconte le retour des Juifs de l’exil à Babylone et la reconstruction du temple à Jérusalem. Dans la seconde moitié, le scribe Esdras revient avec un nouveau groupe pour que le peuple vive de nouveau selon la loi de Dieu.",
    author: {
      answer:
        "Le livre ne nomme pas d’auteur, mais les chapitres 7 à 9 sont en grande partie écrits à la première personne, au nom d’Esdras. La tradition juive tient Esdras pour l’auteur du livre, et aussi des Chroniques.",
      detail:
        "Esdras était sacrificateur, descendant d’Aaron, et un scribe versé dans la loi de Moïse (7.6). Le livre utilise beaucoup de documents : des listes de rapatriés, des lettres adressées aux rois de Perse ou venant d’eux, et un plein pouvoir royal. Une partie du texte est en araméen (4.8-6.18 et 7.12-26), la langue diplomatique de l’empire perse. Dans la Bible hébraïque, Esdras et Néhémie formaient à l’origine un seul livre.",
    },
    date: {
      answer:
        "Esdras a probablement été écrit au 5e ou au 4e siècle avant Jésus-Christ. Les événements vont de l’édit de Cyrus en 538 à la venue d’Esdras lui-même à Jérusalem, datée traditionnellement de 458.",
      detail:
        "Babylone était tombée devant les Perses en 539, et Cyrus laissa les peuples retourner dans leur pays et à leurs sanctuaires. Un petit groupe de Juifs fit le voyage, mais le pays était dévasté et les voisins méfiants. Entre les chapitres 6 et 7 s’écoulent près de soixante ans, pendant lesquels se déroule aussi l’histoire d’Esther. Les premiers lecteurs étaient les descendants de ces rapatriés, qui devaient savoir pourquoi leur peuple devait rester une communauté à part autour de la loi de Dieu.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Le retour",
        text: "Cyrus ordonne de rebâtir la maison de l’Éternel, et qui veut peut repartir. Les voisins donnent de l’argent, de l’or et du bétail, et Cyrus rend les ustensiles du temple que Nebucadnetsar avait emportés. Le chapitre 2 énumère les rapatriés par famille et par lieu. Une telle liste dit : ces gens ont fait le pas, et ils sont nommés par leur nom.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "Le temple",
        text: "D’abord l’autel, puis la fête des tabernacles et ensuite les fondements, au milieu des cris de joie et des pleurs mêlés. Quand les rapatriés refusent l’aide de leurs voisins, ceux-ci montent les gouverneurs perses contre les travaux, et le chantier s’arrête des années. Il reprend par la prédication d’Aggée et de Zacharie, et une recherche dans les archives confirme l’ancien ordre de Cyrus. Le temple est dédié et le peuple célèbre la Pâque.",
      },
      {
        range: "7-8",
        chapter: 7,
        title: "L’arrivée d’Esdras",
        text: "Esdras reçoit du roi de Perse le pouvoir d’enseigner le peuple et d’établir des juges. Il rassemble un groupe, cherche des Lévites pour le service du temple et publie un jeûne près du fleuve Ahava. Il a honte de demander au roi une escorte, parce qu’il avait dit que la main de Dieu est sur tous ceux qui le cherchent. Le voyage de quatre mois se passe sans danger.",
      },
      {
        range: "9-10",
        chapter: 9,
        title: "La réforme",
        text: "Des chefs rapportent que beaucoup de rapatriés, même des sacrificateurs et des Lévites, ont épousé des femmes de peuples qui servaient leurs abominations. Esdras reste assis, accablé, jusqu’à l’offrande du soir, puis prononce une prière où il prend sur lui la faute du peuple. Le peuple se rassemble sous une pluie battante et confesse son péché, et une commission traite les cas un par un. Le livre se termine sur une liste de noms.",
      },
    ],
    themes: [
      {
        title: "La main de Dieu dans l’histoire",
        text: "Le livre commence avec l’Éternel qui réveille l’esprit de Cyrus (1.1), et Esdras note chaque fois que la bonne main de son Dieu était sur lui (7.9 ; 8.18). Des rois païens, des archives et des lettres deviennent dans la main de Dieu des instruments pour relever son peuple et sa maison.",
      },
      {
        title: "La Parole au centre",
        text: "Esdras avait appliqué son coeur à étudier et à mettre en pratique la loi de l’Éternel, et à l’enseigner en Israël (7.10). Cet ordre est caractéristique : d’abord lire soi-même, puis obéir, puis enseigner les autres. Le relèvement d’Israël n’est finalement pas un chantier, mais un retour à la Parole de Dieu.",
      },
      {
        title: "Sainteté et fidélité",
        text: "La question des mariages étrangers (chapitres 9-10) porte, dans le texte même, sur la fidélité à l’Éternel : on craignait que le peuple se remette à vivre selon les abominations des peuples voisins (9.1, 14). Un petit peuple devait apprendre ce que signifie être mis à part pour Dieu.",
      },
    ],
    passages: [
      {
        ref: "Esdras 1",
        chapter: 1,
        title: "L’édit de Cyrus",
        text: "Un roi païen déclare que le Dieu des cieux l’a chargé de lui bâtir une maison à Jérusalem.",
      },
      {
        ref: "Esdras 3",
        chapter: 3,
        title: "Cris de joie et pleurs",
        text: "Quand on pose les fondements, la louange et les pleurs se mêlent au point que personne ne peut les distinguer.",
      },
      {
        ref: "Esdras 6",
        chapter: 6,
        title: "La dédicace du second temple",
        text: "Après des années d’arrêt, la maison est debout, et le peuple célèbre la Pâque avec joie.",
      },
      {
        ref: "Esdras 7",
        chapter: 7,
        title: "La résolution d’Esdras",
        text: "Le scribe qui avait appliqué son coeur à étudier la loi, à la pratiquer et à l’enseigner.",
      },
      {
        ref: "Esdras 8",
        chapter: 8,
        title: "Un jeûne près de l’Ahava",
        text: "Plutôt jeûner et prier pour un heureux voyage que demander des soldats au roi.",
      },
      {
        ref: "Esdras 9",
        chapter: 9,
        title: "La confession d’Esdras",
        text: "Une prière où un chef ne dit pas eux mais nous, et fait sienne la faute du peuple.",
      },
    ],
    inScripture: [
      "Esdras s’enchaîne à la fin de 2 Chroniques, qui se termine par le même édit de Cyrus. Le livre montre l’accomplissement de ce que Jérémie avait annoncé : après soixante-dix ans, Dieu ramènerait son peuple (Jérémie 29.10 ; Esdras 1.1). Les prophètes Aggée et Zacharie appartiennent à ces mêmes années, et Néhémie poursuit le récit.",
      "Le second temple, devant lequel les anciens pleuraient tant il était modeste, est ce même temple qui, embelli plus tard par Hérode, devint le lieu où le Seigneur Jésus enseigna. Aggée avait promis que la gloire de cette dernière maison serait plus grande que celle de la première (Aggée 2). Les chrétiens y ont vu depuis toujours une annonce de la venue de Christ dans ce temple.",
    ],
    readingTip:
      "En lisant, fais attention aux sauts dans le temps : entre les chapitres 6 et 7, il y a presque une vie d’homme, et le chapitre 4 saute en avant à une opposition plus tardive avant de revenir au récit. Lis Aggée à côté des chapitres 5 et 6, puis enchaîne directement avec Néhémie. La prière du chapitre 9 est le coeur du livre ; lis-la lentement et à voix haute.",
    related: [
      { slug: "nehemia", reason: "La seconde partie de la même histoire : la muraille de Jérusalem et la lecture de la loi." },
      { slug: "haggai", reason: "Le prophète dont la prédication a relancé les travaux arrêtés." },
      { slug: "esther", reason: "Ce qui arriva à la même époque aux Juifs restés en Perse." },
    ],
  },
  {
    slug: "nehemia",
    aboutAnswer:
      "Néhémie raconte la reconstruction de la muraille de Jérusalem sous la conduite de Néhémie, un fonctionnaire juif à la cour de Perse, et le renouveau spirituel qui suit. Il montre comment la prière et l’action vont ensemble, et comme un peuple retombe vite.",
    author: {
      answer:
        "La plus grande partie du livre est écrite par Néhémie lui-même, à la première personne. Un rédacteur final, Esdras selon la tradition juive, a réuni ses notes avec des listes et des comptes rendus.",
      detail:
        "Le récit personnel de Néhémie se reconnaît aux courtes prières qu’il note en passant, comme sa demande que Dieu se souvienne favorablement de lui (5.19 ; 13.31). La partie centrale sur la lecture de la loi (chapitres 8-10) est écrite à la troisième personne et tourne autour d’Esdras. Dans la Bible hébraïque, Esdras et Néhémie formaient un seul livre ; la division est plus tardive. Des commentateurs de tendances très diverses admettent que le récit de Néhémie en forme le noyau.",
    },
    date: {
      answer:
        "Néhémie arriva à Jérusalem en 445 avant Jésus-Christ, la vingtième année du roi de Perse Artaxerxès I. Le livre a probablement été achevé peu après, à la fin du 5e ou au 4e siècle.",
      detail:
        "Près de cent ans après le premier retour, le temple était debout, mais Jérusalem restait une ville ouverte et vulnérable, peu peuplée. Tout autour, des régions avaient leurs propres maîtres, comme Sanballat à Samarie, qui ne voulaient pas d’une Jérusalem forte. Néhémie vint comme gouverneur, avec l’autorité du roi derrière lui. Les lecteurs apprenaient de lui que la foi et la conduite pratique ne s’excluent pas, et qu’un renouveau doit être entretenu.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "La nouvelle et le projet",
        text: "De Juda vient la nouvelle que les Juifs restés là sont dans une grande détresse et que la muraille est en ruine. Néhémie mène deuil, jeûne et prie, et confesse les péchés de son peuple et de sa propre famille. Des mois plus tard, le roi lui demande pourquoi il a si mauvaise mine. Après une brève prière, Néhémie expose son projet, et à Jérusalem il examine de nuit les dégâts, sans en informer personne.",
      },
      {
        range: "3-7",
        chapter: 3,
        title: "La construction",
        text: "Le chapitre 3 nomme des dizaines de groupes qui réparent chacun un tronçon de muraille ou une porte, du souverain sacrificateur aux orfèvres. Sanballat et Tobija se moquent, menacent et tentent d’attirer Néhémie dans un piège, mais il continue à bâtir, avec une garde à côté. Entre-temps il demande des comptes aux Juifs riches qui exploitent leurs compatriotes pauvres. Après l’achèvement vient la liste des familles revenues autrefois.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "La loi",
        text: "Le peuple s’assemble sur la place devant la porte des eaux et demande lui-même à Esdras d’apporter le livre de la loi. Des Lévites expliquent ce qu’on lit, pour que chacun comprenne. Le peuple redécouvre la fête des tabernacles et la célèbre avec une grande joie. Au chapitre 9 vient une longue prière qui parcourt toute l’histoire d’Israël, et au chapitre 10 les chefs signent une alliance.",
      },
      {
        range: "11-13",
        chapter: 11,
        title: "Repeuplement et rechute",
        text: "Un habitant de Juda sur dix est désigné par le sort pour aller habiter Jérusalem. La muraille est dédiée avec deux grands choeurs qui marchent sur la muraille en sens opposés et se rejoignent près du temple. Mais quand Néhémie revient après un séjour à la cour, Tobija loge dans une chambre du temple, le sabbat est ignoré et il y a de nouveau des mariages étrangers. Il intervient avec vigueur.",
      },
    ],
    themes: [
      {
        title: "Prier et travailler",
        text: "Néhémie prie longuement quand il le peut (1.4-11) et brièvement quand il le faut (2.4). En même temps, il poste des gardes, répartit les tâches et maintient le rythme. La prière ne remplace pas pour lui l’engagement, ni l’engagement la prière : au chapitre 4, il fait les deux à la fois.",
      },
      {
        title: "La justice pour les pauvres",
        text: "Au milieu du chantier, Néhémie arrête le travail pour s’attaquer à une injustice : des Juifs pauvres devaient livrer leurs enfants comme esclaves pour payer leurs dettes (chapitre 5). Il donne lui-même l’exemple en renonçant aux vivres qui lui revenaient comme gouverneur.",
      },
      {
        title: "Le renouveau par la Parole",
        text: "La muraille protège la ville, mais la Parole renouvelle le peuple. Au chapitre 8, la loi n’est pas seulement lue, elle est aussi expliquée. Cela mène d’abord aux larmes, puis à la fête (8.9-12), ensuite à la confession et à une nouvelle alliance. La fin montre avec franchise que ce renouveau demande une vigilance durable.",
      },
    ],
    passages: [
      {
        ref: "Néhémie 1",
        chapter: 1,
        title: "La prière de Néhémie",
        text: "Un fonctionnaire à Suse pleure la ville de ses pères et rappelle à Dieu ses propres promesses.",
      },
      {
        ref: "Néhémie 2",
        chapter: 2,
        title: "Une prière éclair devant le roi",
        text: "Entre la question du roi et sa propre réponse, Néhémie prie le Dieu des cieux.",
      },
      {
        ref: "Néhémie 4",
        chapter: 4,
        title: "Bâtir d’une main",
        text: "Des bâtisseurs qui travaillent d’une main et tiennent une arme de l’autre.",
      },
      {
        ref: "Néhémie 6",
        chapter: 6,
        title: "Un grand ouvrage",
        text: "Néhémie refuse de venir discuter : il a un grand ouvrage à exécuter et ne peut pas descendre.",
      },
      {
        ref: "Néhémie 8",
        chapter: 8,
        title: "La lecture de la loi à la porte des eaux",
        text: "Un peuple entier qui écoute debout depuis le matin jusqu’à midi, avec des explications.",
      },
      {
        ref: "Néhémie 9",
        chapter: 9,
        title: "La grande prière de confession",
        text: "Une prière qui parcourt l’histoire d’Israël et aboutit chaque fois à la fidélité de Dieu face à l’infidélité du peuple.",
      },
    ],
    inScripture: [
      "Néhémie contient, dans le temps, le dernier récit de l’histoire de l’Ancien Testament ; ensuite l’historiographie se tait jusqu’aux évangiles. Malachie, qui dénonce les mêmes abus que Néhémie 13, appartient probablement à la même période. Par sa muraille, Jérusalem redevient une ville, la ville où le Messie devait plus tard souffrir, mourir et ressusciter.",
      "La prière du chapitre 9 résume l’histoire depuis Abraham, comme Étienne le fera plus tard en Actes 7. Et un peuple qui apprend de la Parole puis perd de nouveau sa première joie montre combien une meilleure alliance est nécessaire : non sur des tables de pierre, mais écrite dans le coeur (Jérémie 31.33 ; Hébreux 8.10).",
    ],
    readingTip:
      "Lis Néhémie comme le journal d’un dirigeant et souligne chaque fois qu’il prie. Tu verras combien cela arrive souvent, et comme ces prières sont parfois courtes. Les listes des chapitres 3, 7, 10, 11 et 12 peuvent se lire vite, mais regarde qui y est nommé : des sacrificateurs, des marchands, des filles, des gens de l’extérieur de Jérusalem. Lis le chapitre 13 à côté de Malachie.",
    related: [
      { slug: "ezra", reason: "La première partie de la même histoire : le retour et la reconstruction du temple." },
      { slug: "maleachi", reason: "Le prophète qui, à la même époque, dénonce la même tiédeur et les mêmes abus." },
      { slug: "esther", reason: "Une autre vie juive à la même cour de Perse, une génération plus tôt." },
    ],
  },
  {
    slug: "esther",
    aboutAnswer:
      "Esther raconte l’histoire d’une femme juive qui devient reine de Perse et sauve son peuple d’un projet visant à exterminer tous les Juifs. Le livre explique l’origine de la fête de Purim et montre comment Dieu préserve son peuple, même quand son nom n’est pas prononcé.",
    author: {
      answer:
        "Le livre d’Esther est anonyme. La tradition juive nomme comme auteurs Mardochée ou les hommes de la Grande Synagogue ; il est seulement certain que l’auteur connaissait bien la cour de Perse.",
      detail:
        "D’après 9.20, Mardochée écrivit ces choses et envoya des lettres aux Juifs de toutes les provinces, mais il s’agit de l’institution de Purim et pas forcément du livre entier. L’auteur connaît les titres, les usages et les détails du palais perse, et renvoie au livre des chroniques des rois des Mèdes et des Perses (10.2). Il écrit avec un sens aigu de l’ironie et laisse Dieu, de façon frappante, sans le nommer.",
    },
    date: {
      answer:
        "Les événements se situent sous le roi Assuérus, généralement identifié à Xerxès I (486-465 avant Jésus-Christ). Le livre a été écrit après son règne, sans doute à la fin du 5e ou au 4e siècle ; d’autres pensent au 3e.",
      detail:
        "Tous les Juifs n’étaient pas revenus après l’édit de Cyrus. Beaucoup vivaient dispersés dans les cent vingt-sept provinces de l’empire perse, de l’Inde à l’Éthiopie (1.1), en minorité sous un souverain étranger. Le récit se déroule dans la capitale, Suse, entre le retour sous Zorobabel et celui sous Esdras. Pour les Juifs de la dispersion, Esther était un encouragement : même loin de Jérusalem, leur sort n’échappe pas à la main de Dieu.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "À la cour",
        text: "Assuérus donne une fête de six mois, puis un festin de sept jours. La reine Vasthi refuse de se montrer aux invités sur son ordre et elle est destituée. Dans la recherche d’une nouvelle reine, Esther est choisie ; sur le conseil de Mardochée, elle tait son origine. En passant, Mardochée découvre un complot contre le roi ; le fait est consigné, et oublié.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Le projet d’Haman",
        text: "Haman est élevé au-dessus de tous les chefs, mais Mardochée refuse de se prosterner devant lui. Blessé, Haman décide d’exterminer non seulement Mardochée mais tout son peuple, et le sort, le pur, fixe la date. Mardochée mène deuil dans le sac et la cendre et presse Esther d’aller vers le roi. Après trois jours de jeûne, elle risque sa vie, et elle invite le roi et Haman à un festin.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "Le renversement",
        text: "Le roi ne peut dormir, se fait lire les chroniques et apprend que Mardochée lui a un jour sauvé la vie. C’est justement alors qu’Haman vient demander de pendre Mardochée. Au lieu de cela, il doit lui rendre honneur à travers la ville. Au second festin, Esther désigne Haman comme l’ennemi, et il est pendu au bois qu’il avait préparé pour Mardochée.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "Délivrance et Purim",
        text: "Une loi perse ne peut être révoquée ; un second décret paraît donc : les Juifs peuvent se défendre. Le treizième jour du mois d’Adar, le sort se retourne contre ceux qui voulaient les détruire. Mardochée et Esther instituent Purim comme fête annuelle de joie, avec des cadeaux les uns aux autres et des dons aux pauvres. La fin présente Mardochée comme le premier après le roi, qui recherche le bien de son peuple.",
      },
    ],
    themes: [
      {
        title: "Une providence cachée",
        text: "Dieu n’est nommé nulle part, mais les coïncidences s’accumulent : le choix d’une reine, un complot découvert, une nuit sans sommeil (6.1), une visite exactement au mauvais moment. Le lecteur apprend à regarder comme le livre regarde : derrière le cours ordinaire des choses agit Quelqu’un qui n’abandonne pas son peuple.",
      },
      {
        title: "Le renversement",
        text: "Le livre est construit sur des renversements. Haman imagine des honneurs pour lui-même et doit les rendre à Mardochée ; il dresse un bois et y est lui-même pendu ; un jour de destruction devient un jour de joie (9.1, 22). Le récit montre ainsi que les puissants n’ont pas le dernier mot.",
      },
      {
        title: "Courage et vocation",
        text: "Esther n’a pas cherché sa position, mais elle doit décider ce qu’elle en fera. La question de Mardochée, si ce n’est pas pour un temps comme celui-ci qu’elle est devenue reine (4.14), et sa décision de jeûner et d’aller tout de même vers le roi (4.16), font d’elle un exemple de courage né de la foi.",
      },
    ],
    passages: [
      {
        ref: "Esther 3",
        chapter: 3,
        title: "Le décret d’Haman",
        text: "Un homme blessé, un sort jeté et une loi qui condamne à mort tout un peuple.",
      },
      {
        ref: "Esther 4",
        chapter: 4,
        title: "Pour un temps comme celui-ci",
        text: "L’appel de Mardochée à Esther et sa décision de risquer sa vie après trois jours de jeûne.",
      },
      {
        ref: "Esther 6",
        chapter: 6,
        title: "La nuit sans sommeil",
        text: "Le roi se fait lire les chroniques, et toute l’histoire bascule en une nuit sans sommeil.",
      },
      {
        ref: "Esther 7",
        chapter: 7,
        title: "Esther démasque Haman",
        text: "Au second festin, la reine nomme son ennemi, en face du roi.",
      },
      {
        ref: "Esther 9",
        chapter: 9,
        title: "L’institution de Purim",
        text: "Comment un jour de menace devient une fête annuelle, avec des cadeaux les uns aux autres et des dons aux pauvres.",
      },
    ],
    inScripture: [
      "Haman est appelé l’Agaguite (3.1), et Mardochée est un Benjamite de la famille de Kis (2.5). Beaucoup de commentateurs y voient un renvoi à la lutte entre le roi Saül, fils de Kis, et Agag, roi d’Amalek (1 Samuel 15), et à la parole de Dieu selon laquelle Amalek ne l’emporterait pas (Exode 17.14-16).",
      "Le Nouveau Testament ne cite pas Esther, mais le thème du livre y résonne : Dieu préserve son peuple, pour que d’Israël puisse sortir le Sauveur. Des commentateurs chrétiens font remarquer que, si le projet d’Haman avait réussi, le peuple d’où Christ devait naître aurait été menacé. La volonté d’Esther de risquer sa vie pour son peuple est une faible ombre de Christ, qui a réellement donné la sienne.",
    ],
    readingTip:
      "Lis Esther d’un trait, comme les Juifs le lisent à voix haute à Purim : c’est un récit palpitant à la construction serrée. À la seconde lecture, observe les festins, qui donnent au livre sa structure, et chaque moment où quelque chose semble arriver par hasard. Demande-toi alors : qui conduit vraiment les choses ?",
    related: [
      { slug: "ruth", reason: "Encore un livre sur une femme dans une situation étrangère et sur la conduite cachée de Dieu." },
      { slug: "ezra", reason: "Ce qui arriva au même siècle aux Juifs qui étaient revenus." },
      { slug: "daniel", reason: "La fidélité à Dieu d’une minorité juive à la cour d’un roi païen." },
    ],
  },
];
