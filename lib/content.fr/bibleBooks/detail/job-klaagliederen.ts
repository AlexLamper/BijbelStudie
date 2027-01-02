import type { BookDetail } from "../../../content/bibleBooks/types";

/** Contenu propre aux pages des livres, voir BookDetail dans les types. */
export const DETAIL_JOB_KLAAGLIEDEREN: BookDetail[] = [
  {
    slug: "job",
    aboutAnswer:
      "Job parle d’un homme pieux qui perd tout sans savoir pourquoi, et de la question de savoir si l’on peut continuer à se confier en Dieu quand la souffrance est inexplicable. Après de longs dialogues avec ses amis, Dieu parle lui-même, et Job apprend à le connaître plutôt qu’à le comprendre.",
    author: {
      answer:
        "Le livre de Job ne nomme pas son auteur. On ne sait pas qui l’a écrit.",
      detail:
        "Une ancienne tradition juive du Talmud nomme Moïse comme auteur. D’autres pensent au temps de Salomon, quand la littérature de sagesse florissait en Israël, d’autres encore à la période d’après l’exil. Il est clair en tout cas que le poète était un maître de l’hébreu : Job contient plus de mots rares qu’aucun autre livre biblique. Les commentateurs orthodoxes laissent généralement ouverte la question de l’auteur et lisent le livre comme inspiré, quelle que soit la main qui a tenu la plume.",
    },
    date: {
      answer:
        "C’est incertain. Les événements se situent au temps des patriarches, mais les estimations sur la mise par écrit vont du temps de Moïse à l’après-exil.",
      detail:
        "Job habite le pays d’Uts, à l’est d’Israël, et son monde ressemble à celui d’Abraham : la richesse se compte en troupeaux, et Job offre lui-même des sacrifices pour ses enfants, sans sacrificateur ni temple. Aucune allusion à la loi, à la sortie d’Égypte ou aux rois. C’est justement pourquoi le livre parle, par-delà les peuples et les époques, à quiconque se débat avec un malheur inexplicable. Ézéchiel nomme déjà Job comme un juste bien connu, à côté de Noé et de Daniel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Prologue",
        text: "En prose, le lecteur fait la connaissance de Job, riche et craignant Dieu. Deux fois nous assistons au conseil céleste, où Satan soutient que Job ne sert Dieu que parce que tout va bien pour lui. Job perd son bétail, ses serviteurs, ses dix enfants et sa santé, et dit pourtant : « L’Éternel a donné, et l’Éternel a ôté ; que le nom de l’Éternel soit béni. » Trois amis arrivent et se taisent sept jours.",
      },
      {
        range: "3-31",
        chapter: 3,
        title: "Les dialogues",
        text: "Job commence par maudire le jour de sa naissance. Suivent trois cycles où Éliphaz, Bildad et Tsophar soutiennent de plus en plus durement que Job a forcément péché. Job résiste, souhaite un arbitre entre Dieu et lui (9.33) et confesse, au milieu de la nuit, que son rédempteur est vivant (19.25). Le poème sur la sagesse (chapitre 28) et la dernière défense de Job (29-31) ferment cette partie.",
      },
      {
        range: "32-37",
        chapter: 32,
        title: "Élihu",
        text: "Un jeune auditeur s’est longtemps retenu, puis éclate, irrité à la fois contre Job et contre les amis. Il affirme que Dieu parle à l’homme par la douleur et l’adversité pour le ramener de la mauvaise voie. Ses dernières paroles décrivent un orage qui approche, et introduisent ainsi le moment où Dieu parle lui-même du milieu de la tempête.",
      },
      {
        range: "38-41",
        chapter: 38,
        title: "Dieu parle",
        text: "Dieu commence par une question : « Où étais-tu quand je fondais la terre ? » Suit un parcours à travers la mer et les étoiles, la pluie et les bêtes sauvages, de la biche à l’aigle. Job met la main sur sa bouche. Dans un second discours, Dieu montre le béhémoth et le léviathan, des forces sur lesquelles aucun homme n’a prise, mais qui ne sont pas un problème pour lui.",
      },
      {
        range: "42",
        chapter: 42,
        title: "Épilogue",
        text: "Job reconnaît qu’il a parlé de merveilles qui le dépassaient, et dit : « Mon oreille avait entendu parler de toi ; mais maintenant mon oeil t’a vu. » Dieu reprend les amis et fait prier Job pour eux. Ensuite il rétablit la vie de Job, lui rend le double de ce qu’il avait, et de nouveau des fils et des filles.",
      },
    ],
    themes: [
      {
        title: "Souffrir sans explication",
        text: "Le lecteur connaît la scène céleste des chapitres 1 et 2, Job non. Même à la fin, il ne reçoit pas d’explication. Le livre enseigne qu’il y a une souffrance qui ne se ramène pas à une faute personnelle, et que Dieu garde le dernier mot là même où il ne livre pas ses raisons (38-42).",
      },
      {
        title: "Les limites d’un système sans faille",
        text: "Les amis raisonnent ainsi : qui souffre a péché (4.7-8 ; 8.4-6). Beaucoup de ce qu’ils disent sonne pieux, mais appliqué à Job, c’est cruel. Dieu juge qu’ils n’ont pas parlé de lui avec droiture (42.7). Le livre met ainsi en garde tout consolateur trop prompt à expliquer.",
      },
      {
        title: "Se plaindre sincèrement à Dieu",
        text: "Job ne parle pas de Dieu mais à Dieu, parfois avec amertume et sans fard (chapitres 3, 7 et 10). Pourtant il s’attache à Dieu et c’est justement lui qu’il cherche. Dieu prend cela plus au sérieux que la théologie bien rangée des amis : à la fin, Job est appelé quatre fois « mon serviteur » (42.7-8).",
      },
    ],
    passages: [
      {
        ref: "Job 1-2",
        chapter: 1,
        title: "Le conseil céleste",
        text: "Satan met Dieu au défi sur la fidélité de Job, et Job perd en peu de temps tout ce qu’il avait.",
      },
      {
        ref: "Job 3",
        chapter: 3,
        title: "Job maudit le jour de sa naissance",
        text: "L’une des plaintes les plus sombres de la Bible, prononcée par un homme qui ne lâche pas Dieu.",
      },
      {
        ref: "Job 19",
        chapter: 19,
        title: "Mon rédempteur est vivant",
        text: "Abandonné par ses amis et sa famille, Job confesse : « Mais je sais que mon rédempteur est vivant » (19.25).",
      },
      {
        ref: "Job 28",
        chapter: 28,
        title: "Où se trouve la sagesse ?",
        text: "Un poème sur les mineurs qui extraient les métaux précieux, tandis que la sagesse ne se trouve que dans la crainte du Seigneur.",
      },
      {
        ref: "Job 38",
        chapter: 38,
        title: "Dieu répond du milieu de la tempête",
        text: "Un déluge de questions sur la création, qui rend Job petit et en même temps l’apaise.",
      },
      {
        ref: "Job 42",
        chapter: 42,
        title: "Maintenant mon oeil t’a vu",
        text: "Job rencontre Dieu, prie pour les amis qui l’ont blessé et est rétabli.",
      },
    ],
    inScripture: [
      "Job fait partie des livres de sagesse, avec les Proverbes et l’Ecclésiaste, et fait contrepoids à qui transforme les Proverbes en formule. Ézéchiel cite Job en exemple de justice (Ézéchiel 14.14), Jacques rappelle sa patience et « la fin que le Seigneur lui accorda » (Jacques 5.11), et Paul cite Job 5.13 en 1 Corinthiens 3.19.",
      "Le désir de Job d’un arbitre qui pose la main à la fois sur Dieu et sur l’homme (9.33), d’un témoin dans le ciel (16.19) et d’un rédempteur vivant (19.25) résonne pour les lecteurs chrétiens comme une question à laquelle Christ répond, lui le seul médiateur entre Dieu et les hommes (1 Timothée 2.5). Et en Christ nous voyons un Juste qui a souffert en étant réellement innocent.",
    ],
    readingTip:
      "Lis d’abord à la suite les chapitres 1-2 et 38-42, pour connaître le cadre. Prends ensuite les dialogues par petites portions et note en une phrase ce que soutient chaque orateur. Observe où Job se plaint de Dieu et où il parle à Dieu. Ne juge pas trop vite les amis : leur erreur est souvent dans l’application, non dans chaque phrase.",
    related: [
      { slug: "psalmen", reason: "Des complaintes comme les Psaumes 22 et 88 donnent des mots à la même souffrance." },
      { slug: "prediker", reason: "Un autre livre de sagesse qui parle franchement des limites de la compréhension humaine." },
      { slug: "jakobus", reason: "Jacques donne la persévérance de Job en exemple à ceux qui sont éprouvés." },
    ],
  },
  {
    slug: "psalmen",
    aboutAnswer:
      "Les Psaumes sont un recueil de 150 chants et prières par lesquels Israël, puis l’Église, adore Dieu, l’invoque et se plaint à lui. Ils donnent des mots à tout ce qu’un croyant peut traverser : la joie, la peur, la faute, la reconnaissance, le doute et la confiance.",
    author: {
      answer:
        "Les Psaumes ont de nombreux poètes. Les titres nomment David pour plus de soixante-dix psaumes, ainsi qu’Asaph, les fils de Koré, Salomon, Héman, Éthan et Moïse, entre autres ; une partie est anonyme.",
      detail:
        "Les titres figurent dans le texte hébreu et sont souvent comptés dans la Segond comme premier verset. Le Nouveau Testament tient David pour l’auteur, par exemple pour le Psaume 16 (Actes 2.25) et le Psaume 110 (Marc 12.36). Les chercheurs critiques voient dans les titres des ajouts postérieurs et sont plus prudents dans les attributions. Les commentateurs orthodoxes les prennent généralement au sérieux comme une tradition ancienne et fiable.",
    },
    date: {
      answer:
        "Les Psaumes sont nés sur près de mille ans : de Moïse (Psaume 90), en passant par David vers 1000 avant Jésus-Christ, jusqu’après l’exil (Psaumes 126 et 137). Comme recueil de cinq livres, l’ensemble a pris forme dans les siècles après le retour de Babylone.",
      detail:
        "Beaucoup de psaumes étaient chantés au service du temple à Jérusalem, avec des choeurs et des instruments, comme 1 Chroniques le décrit pour le temps de David. D’autres sont des prières personnelles intégrées plus tard au culte. Les cantiques des degrés étaient chantés par les pèlerins montant aux fêtes à Jérusalem. Après la destruction du temple, le recueil est devenu le livre de prière d’un peuple en exil, puis de la synagogue et des premiers chrétiens.",
    },
    structure: [
      {
        range: "1-41",
        chapter: 1,
        title: "Livre I",
        text: "Presque tous les psaumes de ce premier livre portent le nom de David, et beaucoup sont des prières personnelles dans la détresse : en fuyant Absalom (Psaume 3), assailli par des ennemis, malade ou couvert de honte. On y trouve aussi côte à côte les Psaumes 22 et 23, de l’abandon au Berger. Le livre se clôt sur une louange et un double amen à la fin du Psaume 41.",
      },
      {
        range: "42-72",
        chapter: 42,
        title: "Livre II",
        text: "Le deuxième livre s’ouvre sur la nostalgie des fils de Koré : « Comme une biche soupire après des courants d’eau ». On remarque qu’on y dit plus souvent « Dieu » que « l’Éternel ». Le Psaume 51, la confession de David après son péché avec Bath-Schéba, se trouve dans cette partie. Le Psaume 72 prie pour un roi qui fasse droit aux pauvres et se termine par la remarque que les prières de David finissent ici.",
      },
      {
        range: "73-89",
        chapter: 73,
        title: "Livre III",
        text: "Asaph commence par un combat sincère : pourquoi les méchants prospèrent-ils ? Ce n’est que dans le sanctuaire de Dieu qu’il comprend (Psaume 73). Viennent ensuite des plaintes sur un sanctuaire dévasté (Psaumes 74 et 79) et le Psaume 88, qui se termine sans lueur. Le Psaume 89 chante l’alliance avec David et demande à la fin où sont les bontés d’autrefois.",
      },
      {
        range: "90-106",
        chapter: 90,
        title: "Livre IV",
        text: "Après la crise du livre III, le regard revient à Moïse, au temps d’avant les rois : le Psaume 90 est sa prière sur la brièveté de la vie humaine. Puis retentit à plusieurs reprises que l’Éternel règne (Psaumes 93 et 96-99). Les Psaumes 103 et 104 louent Dieu qui pardonne et qui crée, et les Psaumes 105-106 racontent la fidélité de Dieu et l’infidélité d’Israël.",
      },
      {
        range: "107-150",
        chapter: 107,
        title: "Livre V",
        text: "Le dernier livre commence par la reconnaissance d’hommes que Dieu a rassemblés de toutes les directions. Le Psaume 110 parle d’un roi qui est aussi sacrificateur, le Psaume 119 célèbre la parole de Dieu en 22 strophes suivant l’alphabet hébreu, et les cantiques des degrés (120-134) accompagnent les pèlerins vers Jérusalem. Le recueil se termine par cinq psaumes qui commencent et finissent par Alléluia.",
      },
    ],
    themes: [
      {
        title: "L’Éternel règne",
        text: "Derrière toutes les plaintes se tient la conviction que Dieu règne sur les peuples, la nature et l’histoire. Le Psaume 2 oppose le roi oint aux nations révoltées, et les Psaumes 93 et 96-99 proclament que l’Éternel règne. C’est pourquoi le poète peut continuer à réclamer la justice même dans le chaos.",
      },
      {
        title: "Une plainte qui débouche sur la confiance",
        text: "Environ un tiers des psaumes sont des complaintes. Le même schéma revient : invocation, plainte, demande et retournement vers la confiance ou la louange, comme dans les Psaumes 13 et 22. Le Psaume 88 montre que ce retournement ne vient pas toujours, et qu’une telle prière a aussi sa place dans la Bible.",
      },
      {
        title: "La parole de Dieu, une joie",
        text: "Le recueil s’ouvre sur un homme qui trouve son plaisir dans la loi de l’Éternel (Psaume 1). Le Psaume 19 chante la loi à côté du ciel étoilé, et le Psaume 119 dit de la parole de Dieu : « Ta parole est une lampe à mes pieds, et une lumière sur mon sentier. » Loi signifie ici instruction : une direction pour la vie, non un fardeau.",
      },
    ],
    passages: [
      {
        ref: "Psaume 1",
        chapter: 1,
        title: "Les deux chemins",
        text: "La porte du recueil : le juste comme un arbre près d’un courant d’eau, le méchant comme la paille.",
      },
      {
        ref: "Psaume 22",
        chapter: 22,
        title: "Mon Dieu, mon Dieu",
        text: "La plainte que Jésus crie sur la croix, et qui se termine dans la louange jusqu’aux extrémités de la terre.",
      },
      {
        ref: "Psaume 23",
        chapter: 23,
        title: "L’Éternel est mon berger",
        text: "Le psaume le plus connu : de verts pâturages, la vallée de l’ombre de la mort et une table dressée.",
      },
      {
        ref: "Psaume 51",
        chapter: 51,
        title: "Crée en moi un coeur pur",
        text: "La confession de David après Bath-Schéba, modèle d’une repentance sincère pour toute l’Église.",
      },
      {
        ref: "Psaume 90",
        chapter: 90,
        title: "La prière de Moïse",
        text: "Sur le Dieu éternel et l’homme qui passe, avec la demande d’apprendre à compter nos jours.",
      },
      {
        ref: "Psaume 139",
        chapter: 139,
        title: "Éternel, tu me sondes et tu me connais",
        text: "Dieu connaît le poète tout entier, de ses pensées à sa formation dans le sein de sa mère.",
      },
    ],
    inScripture: [
      "Avec Ésaïe, les Psaumes sont le livre que le Nouveau Testament cite le plus. Jésus nomme les psaumes, à côté de la loi et des prophètes, parmi les Écritures qui parlent de lui (Luc 24.44). Sur la croix, il prie les Psaumes 22 et 31, et Hébreux bâtit une grande partie de son argumentation sur les Psaumes 2, 95 et 110.",
      "Les psaumes royaux visent plus loin que David et ses fils : aucun roi de Jérusalem n’a répondu aux Psaumes 72 ou 110. Les apôtres les lisent donc comme une prophétie sur Christ, le fils de David (Actes 2.25-36). Paul exhorte l’Église à s’instruire mutuellement par des psaumes et des hymnes (Colossiens 3.16), et dans la tradition réformée les psaumes sont chantés en vers jusqu’à aujourd’hui.",
    ],
    readingTip:
      "Ne lis pas les Psaumes comme un livre, du début à la fin en quelques jours, mais un ou quelques-uns par jour, à voix haute ou en priant. Lis aussi le titre et demande-toi d’abord de quel genre de psaume il s’agit : louange, plainte, reconnaissance ou sagesse. Tiens une petite liste de psaumes pour différents moments, et prends le Psaume 119 par portions d’une ou deux lettres à la fois.",
    related: [
      { slug: "2-samuel", reason: "L’histoire de David qui se trouve derrière beaucoup de psaumes, comme les Psaumes 51 et 3." },
      { slug: "hebreeen", reason: "Hébreux lit les Psaumes 2, 95 et 110 comme des paroles sur Christ." },
      { slug: "klaagliederen", reason: "La même langue de plainte que dans les Psaumes 74 et 79, appliquée à Jérusalem détruite." },
    ],
  },
  {
    slug: "spreuken",
    aboutAnswer:
      "Les Proverbes traitent de la vie sage devant Dieu dans l’existence ordinaire : le travail, l’argent, la parole, l’amitié, le mariage et l’éducation. Ils enseignent que la vraie sagesse commence par la crainte de l’Éternel et se montre dans les choix de tous les jours.",
    author: {
      answer:
        "La plus grande partie vient du roi Salomon (1.1 ; 10.1 ; 25.1). Le livre contient aussi des paroles des sages, d’Agur, fils de Jaké, et du roi Lemuel, qui transmet les leçons de sa mère.",
      detail:
        "D’après 1 Rois 4, Salomon a prononcé trois mille proverbes ; le livre des Proverbes en contient un choix. Le chapitre 25 signale que les gens du roi Ézéchias ont copié des proverbes de Salomon, de sorte que le recueil a grandi par étapes. Beaucoup de commentateurs signalent une parenté entre 22.17-24.22 et le texte de sagesse égyptien d’Aménémopé. Les chercheurs critiques hésitent à attribuer le livre à Salomon, les commentateurs orthodoxes ne voient pas de raison de douter des titres.",
    },
    date: {
      answer:
        "Le noyau remonte à Salomon au 10e siècle avant Jésus-Christ. Un autre recueil fut constitué vers 700 sous Ézéchias, et le livre a reçu ensuite sa forme définitive ; on ne sait pas au juste à quelle date.",
      detail:
        "Dans l’ancien Proche-Orient, l’enseignement de la sagesse appartenait à la cour : on préparait des jeunes gens à des responsabilités dans le gouvernement, la justice et le commerce. Les Proverbes s’adressent souvent à un fils, ce qui convient à un tel cadre d’éducation, mais aussi à la famille. Le livre ne se tourne pas vers le temple ou les sacrifices, mais vers la rue, la porte de la ville, le marché et la maison, où le peuple de Dieu devait montrer chaque jour qui était son Dieu.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "L’éloge de la sagesse",
        text: "Après la devise de 1.7 viennent de longs discours d’un père à son fils : choisis bien tes amis, ne te laisse pas séduire, confie-toi en l’Éternel de tout ton coeur (3.5). La Sagesse paraît comme une femme qui crie dans les rues, et au chapitre 8 elle raconte qu’elle était déjà là quand Dieu fonda le monde. Le chapitre 9 se termine par deux invitations : au repas de la sagesse ou à celui de la folie.",
      },
      {
        range: "10-22",
        chapter: 10,
        title: "Proverbes de Salomon",
        text: "À partir d’ici la forme change : de courts proverbes isolés de deux lignes, souvent construits en contraste. Le juste et le méchant, le diligent et le paresseux, le sage et l’insensé s’opposent sans cesse. Les sujets changent d’un verset à l’autre : agir honnêtement (11.1), une réponse douce (15.1), le pouvoir de la langue (18.21), la conduite envers les pauvres et les riches.",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Paroles des sages",
        text: "À partir de 22.17, un maître parle de nouveau personnellement à son élève. Il le met en garde contre le fait de dépouiller les pauvres, contre le cautionnement, contre l’ivresse et contre l’envie des méchants. Un petit complément (24.23-34) se termine par une scène pleine d’humour : le champ du paresseux, envahi de ronces, leçon pour qui sait voir.",
      },
      {
        range: "25-29",
        chapter: 25,
        title: "Recueillis par les gens d’Ézéchias",
        text: "Cette série travaille beaucoup avec des comparaisons tirées de la vie quotidienne : de l’eau fraîche pour une personne fatiguée, une ville sans murailles, un chien qui retourne à ce qu’il a vomi. On y trouve aussi l’appel à donner du pain à son ennemi s’il a faim (25.21-22). Le chapitre 26 place tout près l’un de l’autre deux proverbes sur la réponse à l’insensé, qui semblent se contredire.",
      },
      {
        range: "30-31",
        chapter: 30,
        title: "Agur et Lemuel",
        text: "Agur commence humblement : il n’a pas appris la sagesse et demande qui est monté aux cieux. Il prie pour n’avoir ni pauvreté ni richesse, et énumère des choses par séries de trois et de quatre. Le roi Lemuel transmet l’enseignement de sa mère sur la boisson et sur le droit des pauvres. Le livre se clôt sur un poème alphabétique consacré à une femme forte et sage qui craint l’Éternel.",
      },
    ],
    themes: [
      {
        title: "La crainte de l’Éternel",
        text: "« La crainte de l’Éternel est le commencement de la science » (1.7), et « le commencement de la sagesse » (9.10). Dans les Proverbes, la sagesse n’est donc jamais simple habileté ou expérience de la vie : elle commence par la crainte de Dieu et la confiance en lui (3.5-7). C’est pourquoi l’insensé n’est pas un sot, mais quelqu’un qui vit comme si Dieu n’existait pas.",
      },
      {
        title: "Le pouvoir des mots",
        text: "Aucun sujet ne revient aussi souvent que la parole. La mort et la vie sont au pouvoir de la langue (18.21), qui parle beaucoup ne manque pas de pécher (10.19), et une réponse douce calme la fureur (15.1). Le commérage, la flatterie, le mensonge et la querelle sont démasqués encore et encore.",
      },
      {
        title: "Travail, argent et honnêteté",
        text: "Les Proverbes envoient le paresseux vers la fourmi (6.6) et louent l’activité, mais mettent aussi en garde contre la hâte de s’enrichir et contre la balance fausse (11.1). Opprimer le pauvre, c’est outrager celui qui l’a fait (14.31). Dans ce livre, l’économie est une affaire morale.",
      },
    ],
    passages: [
      {
        ref: "Proverbes 3",
        chapter: 3,
        title: "Confie-toi en l’Éternel",
        text: "« Confie-toi en l’Éternel de tout ton coeur, et ne t’appuie pas sur ta sagesse » (3.5).",
      },
      {
        ref: "Proverbes 6",
        chapter: 6,
        title: "Va vers la fourmi",
        text: "Une leçon pour le paresseux, suivie de six choses que hait l’Éternel, et même sept.",
      },
      {
        ref: "Proverbes 8",
        chapter: 8,
        title: "La Sagesse à la création",
        text: "La Sagesse raconte qu’elle était auprès de Dieu quand il disposa les cieux, à l’oeuvre auprès de lui et faisant ses délices.",
      },
      {
        ref: "Proverbes 26",
        chapter: 26,
        title: "Réponds à l’insensé",
        text: "Deux proverbes qui semblent se contredire et enseignent ensemble que la sagesse doit peser les situations.",
      },
      {
        ref: "Proverbes 31",
        chapter: 31,
        title: "La femme vertueuse",
        text: "Un poème alphabétique final sur une femme qui travaille, prend soin, fait du commerce et craint l’Éternel.",
      },
    ],
    inScripture: [
      "Les Proverbes sont l’un des trois livres de sagesse, dont Job et l’Ecclésiaste gardent les limites : ce qui arrive d’ordinaire ainsi n’arrive pas toujours ainsi. Le Nouveau Testament cite le livre à plusieurs reprises : Hébreux 12.5-6 sur le châtiment du Seigneur (3.11-12), Romains 12.20 sur le pain donné à l’ennemi (25.21-22), et Jacques et Pierre sur Dieu qui fait grâce aux humbles (3.34). L’épître de Jacques est à bien des égards les Proverbes pour l’Église.",
      "Jésus se dit plus grand que Salomon (Matthieu 12.42), et Paul appelle Christ « sagesse de Dieu » (1 Corinthiens 1.24), en qui sont cachés tous les trésors de la sagesse (Colossiens 2.3). Beaucoup de Pères de l’Église et de réformateurs ont donc lu la Sagesse de Proverbes 8 à la lumière de Christ.",
    ],
    readingTip:
      "Lis les chapitres 1 à 9 comme un texte suivi. Prends ensuite chaque jour un chapitre des proverbes isolés ; il y en a 31, autant que de jours dans un long mois. Lis lentement, choisis un proverbe qui te touche et porte-le avec toi toute la journée. Garde en tête que les proverbes sont des règles de vie, non des garanties.",
    related: [
      { slug: "prediker", reason: "Un autre livre de sagesse qui montre où les règles de vie cessent de fonctionner." },
      { slug: "jakobus", reason: "L’épître qui applique à l’Église la sagesse pratique des Proverbes." },
      { slug: "1-koningen", reason: "L’histoire de Salomon, sa prière pour obtenir la sagesse et sa chute plus tard." },
    ],
  },
  {
    slug: "prediker",
    aboutAnswer:
      "L’Ecclésiaste traite de la recherche d’un sens durable dans une vie fugitive comme un souffle. L’auteur examine la sagesse, le plaisir, le travail et les biens, et aboutit à une joie sobre dans les dons de Dieu et à la crainte de Dieu.",
    author: {
      answer:
        "L’auteur se nomme l’Ecclésiaste, fils de David et roi de Jérusalem (1.1). La tradition juive et chrétienne y a lu Salomon.",
      detail:
        "Le mot hébreu Qohéleth signifie à peu près « celui qui convoque une assemblée ». Le nom de Salomon n’apparaît nulle part, et la conclusion (12.9-14) parle de l’Ecclésiaste à la troisième personne. C’est pourquoi beaucoup de commentateurs, même conservateurs, pensent à un sage plus tardif qui écrit dans le rôle de Salomon. La langue ressemble selon eux à un hébreu tardif. D’autres maintiennent que Salomon est l’auteur, peut-être à la fin de sa vie.",
    },
    date: {
      answer:
        "Si Salomon est l’auteur, c’est au 10e siècle avant Jésus-Christ. Qui lit la langue comme un hébreu tardif date le livre d’après l’exil, vers le 4e ou le 3e siècle avant Jésus-Christ. Il n’y a pas de réponse définitive.",
      detail:
        "Le livre ne porte les traces d’aucune crise politique précise. Il regarde des choses qui se voient à chaque siècle : l’injustice au tribunal, un roi qu’il vaut mieux ménager, des riches qui ne peuvent dormir, des héritiers qui gaspillent ce qu’un autre a bâti. Ses premiers lecteurs étaient des croyants qui connaissaient la sagesse des Proverbes et se heurtaient à ses limites. À la synagogue, l’Ecclésiaste est lu à la fête des Tabernacles, la fête de la récolte et des cabanes provisoires.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "La grande expérience",
        text: "Le livre s’ouvre sur « Vanité des vanités » et un poème sur le soleil, le vent et les fleuves qui tournent sans fin sans que rien de nouveau arrive. Puis l’Ecclésiaste raconte comment, étant roi, il a tout essayé : l’étude, le rire, le vin, les constructions, les jardins, les chanteurs et les trésors. Le sage et l’insensé meurent l’un et l’autre. Pourtant le chapitre 2 se termine sur une première lueur : manger, boire et jouir du bien dans son travail vient de la main de Dieu.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "Le temps et l’injustice",
        text: "Il y a un temps pour tout : naître et mourir, pleurer et rire. Dieu a mis l’éternité dans le coeur de l’homme (3.11), mais l’homme ne saisit pas son oeuvre. L’Ecclésiaste voit les larmes des opprimés sans consolateur, le labeur solitaire, et le prix de l’union : deux valent mieux qu’un. Il met en garde contre les voeux précipités faits à Dieu et contre l’amour de l’argent qui n’est jamais rassasié.",
      },
      {
        range: "7-10",
        chapter: 7,
        title: "La sagesse sous le soleil",
        text: "En de courts proverbes, l’Ecclésiaste pèse ce qui vaut mieux : une bonne réputation, la maison de deuil, la patience. Il reconnaît qu’il n’y a sur la terre point d’homme juste qui ne pèche jamais (7.20), et que personne ne peut découvrir l’oeuvre de Dieu. Puisqu’un même sort attend tous, il appelle à manger son pain avec joie et à faire ce que la main trouve à faire. Le chapitre 10 montre combien petite est la folie qui gâte beaucoup de sagesse.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Conclusion",
        text: "Jette ton pain sur la face des eaux : ose donner et entreprendre sans tout maîtriser. Réjouis-toi dans ta jeunesse, mais sache que Dieu juge. « Souviens-toi de ton créateur pendant les jours de ta jeunesse » (12.1), avant que vienne la vieillesse, décrite par l’image d’une maison qui tombe en ruine. La poussière retourne à la terre, l’esprit à Dieu. La conclusion résume : crains Dieu et observe ses commandements.",
      },
    ],
    themes: [
      {
        title: "Tout est fugitif",
        text: "Le mot que la Segond traduit par « vanité » encadre le livre (1.2 ; 12.8). Il ne veut pas dire que tout est sans valeur, mais que rien ne demeure et que rien ne se laisse retenir. Qui fait du travail, du plaisir ou du savoir le fondement de sa vie saisit de la buée.",
      },
      {
        title: "La vie, un don de la main de Dieu",
        text: "Sept fois l’Ecclésiaste revient au fait de manger, de boire et de jouir de son travail (entre autres 2.24 ; 3.13 ; 9.7). Ce n’est pas une jouissance née du désespoir, mais l’accueil de ce que Dieu donne, dans les limites qu’il fixe. Qui ne peut pas tout maîtriser peut pourtant être reconnaissant.",
      },
      {
        title: "Mort, éternité et jugement",
        text: "La mort relativise toute réussite (2.16 ; 9.5). En même temps, Dieu a mis l’éternité dans le coeur (3.11), et il amènera toute oeuvre en jugement (12.14). Cette tension entre le passager et l’éternel donne au livre sa gravité.",
      },
    ],
    passages: [
      {
        ref: "Ecclésiaste 1",
        chapter: 1,
        title: "Rien de nouveau sous le soleil",
        text: "L’ouverture sur le cycle sans fin du soleil, du vent et de l’eau, et un homme qui n’en retire aucun avantage durable.",
      },
      {
        ref: "Ecclésiaste 3",
        chapter: 3,
        title: "Un temps pour toutes choses",
        text: "Le célèbre poème : naître et mourir, planter et arracher, se taire et parler.",
      },
      {
        ref: "Ecclésiaste 4",
        chapter: 4,
        title: "Deux valent mieux qu’un",
        text: "Sur l’amitié et l’entraide, avec l’image de la corde à trois fils qui ne se rompt pas facilement.",
      },
      {
        ref: "Ecclésiaste 9",
        chapter: 9,
        title: "Mange avec joie ton pain",
        text: "Parce que la vie est courte, un appel à jouir de ce que Dieu donne et à faire son travail avec force.",
      },
      {
        ref: "Ecclésiaste 12",
        chapter: 12,
        title: "Souviens-toi de ton créateur",
        text: "La vieillesse en images, le cordon d’argent qui se détache, et la conclusion : crains Dieu et observe ses commandements.",
      },
    ],
    inScripture: [
      "L’Ecclésiaste se lit comme une longue méditation sur Genèse 3 : l’homme a été tiré de la poussière et y retourne (Ecclésiaste 3.20 ; 12.7), et son travail se fait avec peine et sueur. À côté des Proverbes, le livre veille à ce qu’on ne prenne pas la sagesse pour une garantie de succès. Paul écrit que la création a été soumise à la « vanité », avec une espérance (Romains 8.20), et reprend ainsi le langage de l’Ecclésiaste.",
      "La parabole de Jésus sur le riche insensé (Luc 12.16-21) sonne comme un écho d’Ecclésiaste 2. Et là où l’Ecclésiaste voit que tout travail sous le soleil finit dans la mort, Paul annonce, après la résurrection de Christ, que le travail des croyants « ne sera pas vain dans le Seigneur » (1 Corinthiens 15.58).",
    ],
    readingTip:
      "Lis l’Ecclésiaste en une ou deux fois, pour sentir le mouvement, et souligne chaque « sous le soleil » et chaque appel à se réjouir. Devant une parole difficile, demande-toi si l’Ecclésiaste constate, examine ou recommande quelque chose. Lis la conclusion (12.9-14) comme les lunettes prévues pour l’ensemble, non comme un ajout à part.",
    related: [
      { slug: "spreuken", reason: "Les règles de la sagesse dont l’Ecclésiaste montre franchement les limites." },
      { slug: "job", reason: "Encore un livre de sagesse qui ne fait pas disparaître par des mots la souffrance et le mystère de Dieu." },
      { slug: "1-corinthiers", reason: "Chapitre 15 : à cause de la résurrection, le travail pour le Seigneur n’est pas vain." },
    ],
  },
  {
    slug: "hooglied",
    aboutAnswer:
      "Le Cantique des cantiques chante l’amour entre une fiancée et son époux : le désir, la recherche, la rencontre et la fidélité. L’Église y a vu en outre, depuis toujours, une image de l’amour entre Dieu et son peuple, ou entre Christ et l’Église.",
    author: {
      answer:
        "La suscription est « Cantique des cantiques, de Salomon » (1.1) ; cette tournure signifie : le plus beau des chants. La tradition voit en Salomon le poète ; l’hébreu peut aussi vouloir dire que le chant lui est dédié ou qu’il parle de lui.",
      detail:
        "D’après 1 Rois 4, Salomon a composé plus de mille cantiques, et son nom revient plusieurs fois dans le livre. Beaucoup de spécialistes voient dans le Cantique un recueil de chants d’amour de divers poètes, réunis plus tard sous le nom de Salomon. La question de savoir s’il s’agit d’une seule histoire suivie ou d’une collection de chants séparés n’est pas tranchée, même chez les commentateurs orthodoxes. Il est clair en revanche qu’il est écrit avec un grand art.",
    },
    date: {
      answer:
        "Si Salomon est le poète, c’est au 10e siècle avant Jésus-Christ. À cause de mots qui peuvent indiquer un hébreu plus tardif ou une influence perse, d’autres pensent à une époque ultérieure. La datation reste incertaine.",
      detail:
        "Les chants respirent le pays d’Israël : vignes et grenadiers, le Liban et En-Guédi, le Saron et les montagnes de Galaad. La comparaison de la fiancée à Thirtsa et à Jérusalem (6.4) nomme côte à côte deux capitales, ce que certains voient comme un indice d’une date ancienne. Dans la tradition juive, le Cantique est lu à la Pâque, la fête de la sortie d’Égypte, comme un chant sur l’amour de Dieu pour Israël.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Le désir",
        text: "Le chant commence en plein désir : la fiancée veut des baisers et cherche où son bien-aimé fait paître son troupeau. Brûlée par le soleil, elle doute d’elle-même ; lui la dit belle. Au chapitre 2, il l’appelle à sortir dans le printemps, car l’hiver est passé. Pour la première fois retentit l’adjuration aux filles de Jérusalem de ne pas réveiller l’amour avant qu’elle le veuille.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Chercher et trouver",
        text: "La nuit, la fiancée cherche son bien-aimé dans les rues jusqu’à ce qu’elle le trouve. Puis un cortège monte du désert : la litière de Salomon au jour de ses noces. Au chapitre 4, l’époux décrit sa fiancée de la tête aux pieds et l’appelle un jardin fermé. Après une seconde scène de nuit, où elle ouvre trop tard, elle le décrit aux filles de Jérusalem.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "Les retrouvailles",
        text: "La fiancée sait où est son bien-aimé : dans son jardin, et elle est à lui et lui à elle (6.3). L’époux la loue de nouveau, imposante comme des troupes sous leurs bannières. Le chapitre 7 contient une nouvelle description de sa beauté, cette fois des pieds vers le haut, et se termine par son invitation à aller ensemble aux champs et aux vignes.",
      },
      {
        range: "8",
        chapter: 8,
        title: "La force de l’amour",
        text: "Le dernier chapitre contient le sommet du livre : « Mets-moi comme un sceau sur ton coeur », car l’amour est fort comme la mort et les grandes eaux ne peuvent l’éteindre. Qui offrirait tous ses biens pour un tel amour ne s’attirerait que le mépris. Suivent de courts morceaux sur une petite soeur et une vigne, et le chant s’achève sur un appel au bien-aimé.",
      },
    ],
    themes: [
      {
        title: "L’amour, don du Créateur",
        text: "Le Cantique célèbre l’amour des corps sans honte et sans grossièreté, comme un écho de Genèse 2, où l’homme et la femme étaient nus et n’en avaient point honte. La présence de ce livre dans la Bible dit que le désir, la beauté et la tendresse sont, dans le mariage, de bons dons de Dieu.",
      },
      {
        title: "Attendre le bon moment",
        text: "Trois fois la fiancée adjure les filles de Jérusalem de ne pas réveiller l’amour avant qu’elle le veuille (2.7 ; 3.5 ; 8.4). L’amour est puissant et ne doit donc pas être forcé ni attisé trop tôt. Le livre unit la passion et la patience.",
      },
      {
        title: "Un amour exclusif et fidèle",
        text: "« Je suis à mon bien-aimé, et mon bien-aimé est à moi » (6.3 ; comparer 2.16). L’amour du Cantique ne se partage pas et ne s’achète pas (8.7). Il est fort comme la mort, image d’un attachement sans condition qui tient jusqu’au bout (8.6).",
      },
    ],
    passages: [
      {
        ref: "Cantique des cantiques 2",
        chapter: 2,
        title: "Lève-toi, viens",
        text: "Le narcisse de Saron, la bannière de l’amour et l’invitation à sortir dans le printemps.",
      },
      {
        ref: "Cantique des cantiques 3",
        chapter: 3,
        title: "La recherche dans la nuit",
        text: "La fiancée cherche celui que son coeur aime, et le cortège nuptial de Salomon passe.",
      },
      {
        ref: "Cantique des cantiques 4",
        chapter: 4,
        title: "Tu es toute belle",
        text: "L’époux admire sa fiancée et l’appelle un jardin fermé et une fontaine scellée.",
      },
      {
        ref: "Cantique des cantiques 5",
        chapter: 5,
        title: "Mon bien-aimé est blanc et vermeil",
        text: "Après une rencontre manquée, la fiancée décrit avec admiration qui est son bien-aimé.",
      },
      {
        ref: "Cantique des cantiques 8",
        chapter: 8,
        title: "Fort comme la mort",
        text: "Le sceau sur le coeur et un amour qu’aucune eau ne peut éteindre et qu’aucun argent ne peut acheter.",
      },
    ],
    inScripture: [
      "Le Cantique se situe dans une longue ligne biblique où le mariage tient une place centrale, de Genèse 2 aux prophètes. Osée, Ésaïe et Ézéchiel décrivent l’alliance de Dieu avec Israël comme un mariage, et la peine de Dieu devant l’idolâtrie comme celle que cause l’infidélité. Ainsi est née la lecture du Cantique comme un chant sur Dieu et son peuple.",
      "Dans le Nouveau Testament, Jésus se désigne comme l’époux (Marc 2.19), Paul compare l’amour du mari et de la femme à celui de Christ et de l’Église (Éphésiens 5.25-32), et l’Apocalypse se termine par les noces de l’Agneau (Apocalypse 19.7-9). Bernard de Clairvaux a écrit des dizaines de sermons sur le Cantique, et la piété réformée néerlandaise du 17e siècle a elle aussi lu le livre dans un sens spirituel. La lecture littérale et la lecture spirituelle ne s’excluent pas forcément.",
    ],
    readingTip:
      "Lis d’abord le Cantique au sens littéral et d’un seul trait, comme une poésie. Observe qui parle : la fiancée, l’époux ou le choeur ; beaucoup de Bibles l’indiquent en marge. Prends les images au sérieux comme des images du pays et de la culture de l’époque. Demande-toi seulement ensuite ce que le livre dit du mariage et de l’amour de Dieu.",
    related: [
      { slug: "genesis", reason: "Chapitre 2 : la création de l’homme et de la femme et le commencement du mariage." },
      { slug: "hosea", reason: "La fidélité de Dieu envers son peuple infidèle, représentée par un mariage." },
      { slug: "efeziers", reason: "Chapitre 5 : le mariage, image de Christ et de l’Église." },
    ],
  },
  {
    slug: "jesaja",
    aboutAnswer:
      "Ésaïe parle du Dieu saint qui juge son peuple infidèle, puis le console et le sauve. Le livre annonce un roi de la maison de David et un serviteur souffrant, et se termine par de nouveaux cieux et une nouvelle terre.",
    author: {
      answer:
        "Le livre nomme comme auteur le prophète Ésaïe, fils d’Amots, qui exerça son ministère à Jérusalem au 8e siècle avant Jésus-Christ (1.1). La question de savoir si tout le livre est de lui est débattue depuis le 18e siècle.",
      detail:
        "Beaucoup de spécialistes attribuent les chapitres 40-66 à des prophètes plus tardifs de l’école d’Ésaïe, surtout parce que ces chapitres s’adressent aux exilés à Babylone et nomment Cyrus (44.28 ; 45.1). Les commentateurs orthodoxes maintiennent d’ordinaire l’unité du livre. Ils font remarquer que le Nouveau Testament attribue les deux parties à Ésaïe : Jean 12.38-41 cite Ésaïe 53 et Ésaïe 6 et nomme Ésaïe les deux fois. Le rouleau d’Ésaïe de Qumrân contient les 66 chapitres comme un seul ensemble.",
    },
    date: {
      answer:
        "Ésaïe a exercé son ministère d’environ 740 avant Jésus-Christ, année de la mort du roi Ozias, jusqu’après 701. Qui attribue la seconde partie à des prophètes plus tardifs la date du 6e siècle avant Jésus-Christ, pendant et après l’exil.",
      detail:
        "Ésaïe a vécu sous quatre rois de Juda : Ozias, Jotham, Achaz et Ézéchias. L’Assyrie était la grande puissance qui déporta le royaume d’Israël, au nord, en 722 avant Jésus-Christ, et qui assiégea aussi Jérusalem en 701. Achaz chercha l’appui de l’Assyrie, Ézéchias fut tenté par une alliance avec l’Égypte, et Ésaïe les appela l’un et l’autre à se confier en l’Éternel seul. Une ancienne tradition juive dit qu’il mourut martyr sous le roi Manassé.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Jugement sur Juda",
        text: "Dieu prend le ciel et la terre à témoin contre ses enfants rebelles, mais offre la purification, quand bien même leurs péchés seraient comme le cramoisi (1.18). Le chant de la vigne (5) montre la déception de Dieu. L’année de la mort d’Ozias, Ésaïe voit le Seigneur sur son trône et entend les séraphins crier : « Saint, saint, saint » (6.3). Face au roi Achaz retentit la promesse d’Emmanuel, qui débouche sur l’enfant qui naît (9.6) et le rameau sorti du tronc d’Isaï (11).",
      },
      {
        range: "13-27",
        chapter: 13,
        title: "Sur les nations",
        text: "Une série d’oracles montre que l’Éternel n’est pas seulement le Dieu d’Israël, mais le juge de toutes les nations : Babylone, l’Assyrie, les Philistins, Moab, Damas, l’Égypte et Tyr. Fait remarquable, il est promis que l’Égypte et l’Assyrie seront un jour, avec Israël, une bénédiction (19.24-25). Les chapitres 24-27 étendent le jugement à toute la terre, mais parlent aussi d’un festin sur la montagne de Dieu, où il anéantit la mort pour toujours.",
      },
      {
        range: "28-39",
        chapter: 28,
        title: "Malheur et confiance",
        text: "Six fois retentit « malheur » contre des chefs qui se fient à l’Égypte au lieu de l’Éternel. Après le jugement d’Édom vient l’image du désert qui fleurit (35). Les chapitres 36-39 racontent en prose comment le roi d’Assyrie Sanchérib assiège Jérusalem, comment Ézéchias prie et la ville est merveilleusement sauvée, et comment Ézéchias montre ensuite ses trésors aux envoyés de Babylone.",
      },
      {
        range: "40-55",
        chapter: 40,
        title: "Consolation",
        text: "« Consolez, consolez mon peuple » donne le ton : la peine est finie, une voix appelle à préparer un chemin dans le désert. Dieu, pour qui les nations sont comme une goutte d’un seau, se moque des idoles fabriquées de main d’homme. Il nomme Cyrus comme son instrument pour le retour. Ces chapitres sont traversés par quatre chants sur le serviteur de l’Éternel, avec au chapitre 53 le serviteur qui souffre pour les péchés des autres.",
      },
      {
        range: "56-66",
        chapter: 56,
        title: "Restauration",
        text: "Les étrangers et les eunuques reçoivent une place dans la maison de Dieu, qui sera une maison de prière pour tous les peuples (56.7). Dieu démasque le jeûne qui va de pair avec l’exploitation (58). Jérusalem est appelée à se lever et à resplendir (60), et l’oint porte de bonnes nouvelles aux malheureux (61). Le livre s’achève sur de nouveaux cieux et une nouvelle terre, et sur un avertissement solennel.",
      },
    ],
    themes: [
      {
        title: "Le Saint d’Israël",
        text: "Le nom qu’Ésaïe préfère pour Dieu est « le Saint d’Israël », et il revient dans les deux moitiés du livre. Depuis la vision du chapitre 6, Ésaïe sait que la sainteté de Dieu fait mourir et purifie à la fois : la pierre ardente ôte son iniquité. Cette sainteté juge le peuple et le sauve.",
      },
      {
        title: "Le reste",
        text: "Le jugement est réel, mais il n’est pas la fin. Le fils d’Ésaïe s’appelle Schear-Jaschub, ce qui signifie qu’un reste reviendra (7.3), et la souche qui demeure d’un arbre abattu est une postérité sainte (6.13). De ce petit commencement Dieu fait grandir un peuple nouveau (10.20-22 ; 11.1).",
      },
      {
        title: "Le Roi et le Serviteur",
        text: "La première partie promet un roi de la maison de David, Admirable, Conseiller, Dieu puissant (9.6-7 ; 11.1-10). La seconde parle d’un serviteur méprisé, dont les meurtrissures apportent la guérison (53.5). Ce n’est que dans le Nouveau Testament que le Roi et le Serviteur se révèlent être une seule personne.",
      },
    ],
    passages: [
      {
        ref: "Ésaïe 6",
        chapter: 6,
        title: "La vision de l’appel",
        text: "Le Seigneur sur un trône très élevé, les séraphins, la pierre ardente, et « Me voici, envoie-moi » (6.8).",
      },
      {
        ref: "Ésaïe 7 et 9",
        chapter: 7,
        title: "Emmanuel",
        text: "Le signe de la vierge qui enfante un fils, et l’enfant qui nous est né, avec la domination sur son épaule.",
      },
      {
        ref: "Ésaïe 40",
        chapter: 40,
        title: "Consolez mon peuple",
        text: "La consolation de Dieu pour des exilés, qui débouche sur la promesse que ceux qui se confient en l’Éternel renouvellent leur force.",
      },
      {
        ref: "Ésaïe 53",
        chapter: 53,
        title: "Le serviteur souffrant",
        text: "« Mais il était blessé pour nos péchés … et c’est par ses meurtrissures que nous sommes guéris » (53.5).",
      },
      {
        ref: "Ésaïe 55",
        chapter: 55,
        title: "Venez aux eaux",
        text: "Une invitation adressée à ceux qui ont soif et n’ont pas d’argent, et l’assurance que la parole de Dieu ne retourne pas à lui sans effet.",
      },
      {
        ref: "Ésaïe 65",
        chapter: 65,
        title: "De nouveaux cieux et une nouvelle terre",
        text: "La promesse d’un monde recréé où l’on n’entend plus de pleurs et où le loup paît avec l’agneau.",
      },
    ],
    inScripture: [
      "Le Nouveau Testament nomme Ésaïe plus souvent qu’aucun autre prophète. Matthieu voit dans la naissance de Jésus l’accomplissement de la promesse d’Emmanuel (Matthieu 1.23), Jean-Baptiste est la voix qui crie dans le désert (Ésaïe 40.3), et Jésus lit Ésaïe 61 à Nazareth en disant que cela s’accomplit aujourd’hui (Luc 4.16-21).",
      "Philippe explique Ésaïe 53 à l’eunuque éthiopien et lui annonce Jésus (Actes 8.32-35). Paul cite Ésaïe pour montrer que les païens aussi sont appelés au salut (Romains 10 et 15), et Apocalypse 21 reprend les nouveaux cieux et la nouvelle terre d’Ésaïe 65. Ce n’est pas pour rien qu’on appelle parfois Ésaïe l’évangéliste de l’Ancien Testament.",
    ],
    readingTip:
      "Ne lis pas Ésaïe d’une traite, mais par blocs, en gardant à l’esprit les rois de Juda ; 2 Rois 15-20 donne l’arrière-plan de la première partie. Marque les noms de Dieu et chaque endroit où paraît un roi ou un serviteur à venir. Pour les oracles sur les nations, une carte est utile. Si tu as peu de temps, commence par 6, 40 et 52-53.",
    related: [
      { slug: "2-koningen", reason: "L’histoire d’Achaz et d’Ézéchias, avec le même siège qu’en Ésaïe 36-39." },
      { slug: "micha", reason: "Un contemporain d’Ésaïe avec un message voisin sur la justice et le dominateur à venir." },
      { slug: "mattheus", reason: "L’Évangile qui voit accomplies en Jésus les promesses d’Ésaïe sur Emmanuel et le Serviteur." },
    ],
  },
  {
    slug: "jeremia",
    aboutAnswer:
      "Jérémie traite des dernières années du royaume de Juda et du prophète qui dut annoncer la ruine de Jérusalem. Le livre montre le jugement de Dieu sur un peuple infidèle, mais aussi sa promesse d’un retour et d’une alliance nouvelle, écrite dans le coeur.",
    author: {
      answer:
        "Le livre contient les paroles du prophète Jérémie, fils de Hilkija, d’une famille de sacrificateurs d’Anathoth (1.1). Son secrétaire Baruc en a écrit une grande partie, comme le livre le raconte lui-même (36.4).",
      detail:
        "Jérémie dicta ses prophéties à Baruc, et quand le roi Jojakim eut brûlé ce rouleau, Baruc écrivit tout de nouveau, avec encore d’autres paroles (36.32). Il existe deux formes du livre : la traduction grecque est plus courte d’environ un huitième et suit un autre ordre que le texte hébreu. Les chercheurs critiques comptent avec des remaniements ultérieurs ; les commentateurs orthodoxes voient dans le livre l’oeuvre de Jérémie et de Baruc.",
    },
    date: {
      answer:
        "Jérémie a prophétisé depuis la treizième année du roi Josias, en 627 avant Jésus-Christ, jusqu’après la chute de Jérusalem en 586. Le dernier chapitre mentionne un événement d’environ 560 avant Jésus-Christ ; le livre a donc reçu ensuite sa forme finale.",
      detail:
        "Ce furent des années dramatiques. Josias réforma le culte, mais tomba au combat en 609 avant Jésus-Christ. Juda devint ensuite le jouet de l’Égypte et de Babylone. Nebucadnetsar battit l’Égypte à Carkemisch (605), déporta le roi Jojakin en 597 et détruisit Jérusalem et le temple en 586. Jérémie vécut tout cela : il fut moqué, emprisonné, et finalement emmené contre son gré en Égypte par des compatriotes en fuite.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Appel et accusation",
        text: "Dieu connaissait Jérémie avant même sa naissance, et il lui donne des paroles pour arracher et abattre, bâtir et planter. Deux images confirment l’appel : une branche d’amandier et une chaudière bouillante venue du nord. Le peuple a abandonné la source d’eau vive pour des citernes crevassées (2.13). À la porte du temple, Jérémie avertit que l’édifice n’est pas un refuge pour qui pratique l’injustice (7).",
      },
      {
        range: "11-20",
        chapter: 11,
        title: "Les confessions",
        text: "Même les hommes de sa ville natale veulent tuer Jérémie. Dans ses plaintes, il s’adresse directement à Dieu, parfois avec désespoir. Des actes symboliques rendent le message visible : une ceinture de lin gâtée, le potier qui refait un vase manqué, une cruche que l’on brise. Après une nuit dans les entraves, Jérémie dit qu’il voudrait se taire, mais que la parole est comme un feu dévorant dans ses os (20.9).",
      },
      {
        range: "21-33",
        chapter: 21,
        title: "Rois et restauration",
        text: "Jérémie juge les rois de Juda, mais promet à David un germe juste, « l’Éternel notre justice » (23.6). Il démasque les faux prophètes, prédit soixante-dix ans sous Babylone et écrit aux exilés de bâtir des maisons et de rechercher le bien de la ville (29.7). On appelle les chapitres 30-33 le livre de la consolation : le retour, l’alliance nouvelle, et un champ que Jérémie achète alors que l’ennemi est aux portes.",
      },
      {
        range: "34-45",
        chapter: 34,
        title: "Siège et chute",
        text: "En prose, le livre raconte comment le roi Jojakim brûle le rouleau morceau par morceau et comment Jérémie est jeté dans une citerne boueuse, d’où l’Éthiopien Ébed-Mélec le tire. Jérusalem tombe (39). Ceux qui restent voient le gouverneur Guedalia assassiné et s’enfuient, contre la parole de Dieu, en Égypte, où Jérémie continue d’avertir. Un court chapitre encourage Baruc.",
      },
      {
        range: "46-52",
        chapter: 46,
        title: "Sur les nations",
        text: "Jérémie avait été appelé comme prophète des nations (1.5), et ici retentissent ses oracles contre l’Égypte, les Philistins, Moab, Ammon, Édom, Damas et Élam. Le plus long vise Babylone elle-même (50-51) : la puissance mondiale qui a détruit Jérusalem tombe elle aussi. Le livre se clôt sur un récit de la chute de Jérusalem et de la libération du roi Jojakin à Babylone.",
      },
    ],
    themes: [
      {
        title: "Un coeur malade et un coeur nouveau",
        text: "« Le coeur est tortueux par-dessus tout » (17.9). Jérémie voit que le mal du peuple est plus profond que des péchés isolés : le coeur même est corrompu, comme un léopard ne peut changer ses taches (13.23). C’est pourquoi Dieu promet en 31.33 d’écrire sa loi dans le coeur.",
      },
      {
        title: "Vraie et fausse prophétie",
        text: "Jérémie est souvent seul face à des prophètes qui annoncent la paix quand il n’y a point de paix (6.14 ; 23). Le heurt avec Hanania, qui brise le joug de bois porté par Jérémie (28), montre combien le discernement peut être difficile. Le critère est finalement de savoir si la parole vient de Dieu lui-même et si elle se réalise.",
      },
      {
        title: "L’espérance au milieu du jugement",
        text: "Le message de Jérémie est surtout sombre, mais jamais sans espérance. Il écrit aux exilés que Dieu a pour eux des projets de paix (29.11), promet le retour (30-31), et achète pendant le siège un champ, signe qu’on achètera encore des champs (32).",
      },
    ],
    passages: [
      {
        ref: "Jérémie 1",
        chapter: 1,
        title: "L’appel",
        text: "Un jeune homme qui dit ne pas savoir parler, et un Dieu qui met ses paroles dans sa bouche.",
      },
      {
        ref: "Jérémie 7",
        chapter: 7,
        title: "Le discours au temple",
        text: "Un avertissement contre la confiance dans le temple sans pratique de la justice, repris par Jésus quand il purifie le temple.",
      },
      {
        ref: "Jérémie 18",
        chapter: 18,
        title: "Dans la maison du potier",
        text: "Dieu, le potier qui façonne le peuple et peut le refaire s’il se repent.",
      },
      {
        ref: "Jérémie 29",
        chapter: 29,
        title: "La lettre aux exilés",
        text: "Bâtissez des maisons, plantez des jardins, recherchez le bien de la ville, et sachez que Dieu interviendra après soixante-dix ans.",
      },
      {
        ref: "Jérémie 31",
        chapter: 31,
        title: "L’alliance nouvelle",
        text: "« Je mettrai ma loi au dedans d’eux, je l’écrirai dans leur coeur » (31.33).",
      },
      {
        ref: "Jérémie 36",
        chapter: 36,
        title: "Le rouleau brûlé",
        text: "Le roi Jojakim découpe la parole de Dieu et la brûle, mais elle est écrite de nouveau.",
      },
    ],
    inScripture: [
      "Jérémie a vécu à l’époque que décrivent 2 Rois 22-25 et 2 Chroniques 34-36, et sa prédiction de soixante-dix ans d’exil est lue plus tard par Daniel (Daniel 9.2) et rappelée au retour sous Cyrus (Esdras 1.1). Les Lamentations sont le chant de deuil qui fait suite à son message.",
      "Le Nouveau Testament revient surtout à l’alliance nouvelle. À la Cène, Jésus parle de la nouvelle alliance en son sang (Luc 22.20), et Hébreux 8 cite Jérémie 31.31-34 en entier. Matthieu voit dans les pleurs de Rachel sur ses enfants (31.15) une image du massacre de Bethléhem. Certains pensaient que Jésus était Jérémie (Matthieu 16.14), et de fait lui aussi a pleuré sur Jérusalem.",
    ],
    readingTip:
      "Jérémie n’est pas rangé dans l’ordre chronologique ; garde donc sous la main une liste des rois : Josias, Jojakim, Jojakin et Sédécias. Lis les chapitres narratifs 26-29 et 34-45 si tu perds le fil. Marque les confessions (entre autres 11-12, 15, 20) et le livre de la consolation (30-33), car c’est là qu’on entend le coeur du prophète et celui de Dieu.",
    related: [
      { slug: "klaagliederen", reason: "La complainte sur Jérusalem détruite, liée depuis toujours à Jérémie." },
      { slug: "2-koningen", reason: "Les derniers rois de Juda et la chute de Jérusalem, comme cadre historique." },
      { slug: "hebreeen", reason: "Hébreux 8 cite en entier la promesse de Jérémie sur l’alliance nouvelle." },
    ],
  },
  {
    slug: "klaagliederen",
    aboutAnswer:
      "Les Lamentations disent le deuil de Jérusalem après sa destruction par Babylone en 586 avant Jésus-Christ. En cinq poèmes, le peuple se plaint de ses souffrances, reconnaît sa faute et, au milieu des ruines, s’attache à la fidélité de Dieu.",
    author: {
      answer:
        "Le livre ne nomme pas d’auteur. La tradition juive et chrétienne l’attribue au prophète Jérémie, qui a vécu lui-même la chute de Jérusalem.",
      detail:
        "Cette attribution est ancienne : la traduction grecque ouvre le livre par une phrase sur Jérémie qui pleure, et dans nos Bibles il suit directement ses prophéties. 2 Chroniques 35.25 raconte aussi que Jérémie composa des lamentations, mais il s’agit là de la mort de Josias. Beaucoup de spécialistes pensent à un ou plusieurs autres témoins oculaires, parce que certains versets sonnent autrement que Jérémie. Le livre lui-même laisse la question ouverte.",
    },
    date: {
      answer:
        "Peu après la destruction de Jérusalem en 586 avant Jésus-Christ, probablement avant le retour de l’exil en 538. Les détails saisissants indiquent un témoin oculaire.",
      detail:
        "Après un siège d’un an et demi, les Babyloniens avaient pris la ville, brûlé le temple, abattu les murailles et déporté une grande partie de la population. Ceux qui restaient vivaient parmi les ruines, dans la faim et l’humiliation, en se demandant si Dieu avait abandonné son peuple pour toujours. Ces poèmes leur ont donné des mots. Dans la tradition juive, on les lit encore le neuf du mois d’Av, jour de deuil pour la destruction du temple.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "La ville abandonnée",
        text: "Jérusalem est assise solitaire comme une veuve et pleure dans la nuit, et il revient sans cesse qu’elle n’a personne pour la consoler. À mi-chemin, la ville prend elle-même la parole et demande aux passants s’il est une douleur pareille à sa douleur (1.12). Elle reconnaît : « L’Éternel est juste », car elle a été rebelle (1.18). Le poème suit l’alphabet hébreu en 22 versets.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Le jour de la colère de Dieu",
        text: "Le deuxième poème dit tout haut ce qui dérange : le Seigneur lui-même est devenu comme un ennemi. Il a rejeté son autel, abandonné son sanctuaire et laissé abattre les murailles. Les prophètes avaient eu des visions fausses et creuses et n’avaient pas mis à nu la faute du peuple (2.14). Le poème s’achève sur des images de famine à peine lisibles.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Je suis l’homme",
        text: "C’est maintenant un homme qui parle, lui qui a senti la verge de Dieu : emmuré, plongé dans les ténèbres, sa prière repoussée. Puis, à mi-chemin, il rentre en lui-même et décide d’espérer. Les bontés de Dieu se renouvellent chaque matin : « que ta fidélité est grande ! » (3.23). Il est bon d’attendre en silence le secours de l’Éternel, car le Seigneur ne rejette pas à toujours. Le poème compte 66 versets, trois par lettre.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Alors et aujourd’hui",
        text: "L’or est terni : les princes qui brillaient jadis comme le lait sont devenus méconnaissables de noirceur. Des enfants demandent du pain et personne ne le leur rompt. Le châtiment est dit plus grand que celui de Sodome, et sacrificateurs et prophètes en portent la faute. Le peuple guettait le secours d’un allié qui n’est pas venu, et le roi oint a été pris.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Prière",
        text: "La fin n’est plus un acrostiche, mais compte encore 22 versets. Le peuple prie ensemble : « Souviens-toi, Éternel », et expose sa détresse point par point, de l’héritage passé à des étrangers aux jeunes hommes contraints à moudre. Il confesse : « Malheur à nous, parce que nous avons péché ! » (5.16). Il demande à Dieu de faire revenir le peuple vers lui, et termine en demandant s’il les a donc entièrement rejetés.",
      },
    ],
    themes: [
      {
        title: "Un deuil qui s’adresse à Dieu",
        text: "Les Lamentations enseignent que le deuil a sa place dans la foi. Le livre ne passe pas par-dessus la souffrance, mais la porte devant Dieu, jusque dans les détails les plus lourds. La stricte forme alphabétique (1-4) aide à dire malgré tout l’insupportable, lettre après lettre.",
      },
      {
        title: "La colère de Dieu et sa fidélité",
        text: "Le livre dit honnêtement que la destruction est le jugement de Dieu (2.1-8). Pourtant ce même Dieu est la seule espérance : ses compassions ne sont pas à leur terme (3.22), et ce n’est pas volontiers qu’il afflige les hommes (3.33). Le livre tient les deux sans résoudre la tension.",
      },
      {
        title: "Confesser sa faute sans bouc émissaire",
        text: "La faute n’est rejetée sur personne d’autre. La ville, les prophètes, les sacrificateurs et le peuple reconnaissent leur péché (1.18 ; 4.13 ; 5.16). C’est justement cette franchise qui ouvre la voie à la prière pour le relèvement et à l’appel à examiner ses voies et à revenir à l’Éternel (3.40).",
      },
    ],
    passages: [
      {
        ref: "Lamentations 1:12",
        chapter: 1,
        title: "S’il est une douleur pareille à ma douleur",
        text: "Jérusalem demande aux passants de regarder. L’Église a entendu aussi ces paroles à propos des souffrances de Christ.",
      },
      {
        ref: "Lamentations 2",
        chapter: 2,
        title: "Le Seigneur comme un ennemi",
        text: "Une plainte d’une franchise saisissante sur Dieu qui a rejeté son propre sanctuaire et sa ville.",
      },
      {
        ref: "Lamentations 3:21-26",
        chapter: 3,
        title: "Chaque matin",
        text: "Le tournant du livre : l’espérance dans les bontés de l’Éternel, au milieu des ténèbres.",
      },
      {
        ref: "Lamentations 3:31-33",
        chapter: 3,
        title: "Pas rejeté à toujours",
        text: "Le Seigneur ne rejette pas à toujours, et ce n’est pas volontiers qu’il humilie et qu’il afflige les hommes.",
      },
      {
        ref: "Lamentations 5",
        chapter: 5,
        title: "Éternel, fais-nous revenir vers toi",
        text: "Une prière finale en commun, qui se termine par une question ouverte adressée à Dieu.",
      },
    ],
    inScripture: [
      "Les Lamentations montrent comment les avertissements de Lévitique 26 et de Deutéronome 28 se sont accomplis, jusqu’à la famine. Le récit de la chute se trouve en 2 Rois 25 et en Jérémie 39 et 52, et le livre partage son langage avec des complaintes comme les Psaumes 74, 79 et 137. Un cantique bien connu, « Grande est ta fidélité », repose sur 3.22-23.",
      "Jésus a pleuré sur Jérusalem en voyant quel jugement frapperait de nouveau la ville (Luc 19.41-44), et sur le chemin de la croix il a dit aux filles de Jérusalem de ne pas pleurer sur lui, mais sur elles-mêmes (Luc 23.28). En lui, Dieu a porté lui-même la colère que décrivent les Lamentations, de sorte que la fidélité de 3.23 a eu le dernier mot pour son peuple.",
    ],
    readingTip:
      "Lis un poème à la fois et laisse-le agir en toi ; la hâte ne convient pas à un chant de deuil. À chaque chapitre, observe qui parle : un narrateur, la ville, un homme ou tout le peuple. Lis 3.21-33 avec une lenteur particulière et demande-toi pourquoi le sommet de l’espérance se trouve justement au milieu. Lis enfin Jérémie 39 ou 52 comme arrière-plan.",
    related: [
      { slug: "jeremia", reason: "Le prophète qui a annoncé et vécu la chute de Jérusalem." },
      { slug: "psalmen", reason: "Des complaintes comme les Psaumes 74, 79 et 137 pleurent la même destruction." },
      { slug: "nehemia", reason: "Le relèvement des murailles de Jérusalem, des générations après ce deuil." },
    ],
  },
];
