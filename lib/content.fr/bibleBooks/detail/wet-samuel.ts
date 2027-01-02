import type { BookDetail } from "../../../content/bibleBooks/types";

/** Contenu propre aux pages des livres, voir BookDetail dans les types. */
export const DETAIL_WET_SAMUEL: BookDetail[] = [
  {
    slug: "genesis",
    aboutAnswer:
      "La Genèse parle du commencement : la création du ciel et de la terre, la chute, le déluge et l’appel d’Abraham. Elle montre comment Dieu, après que l’humanité s’est détournée de lui, recommence avec une seule famille pour bénir par elle toutes les nations.",
    author: {
      answer:
        "La Genèse ne nomme pas son auteur. La tradition juive et chrétienne attribue à Moïse ce livre, avec les quatre autres livres de Moïse.",
      detail:
        "Cette attribution est ancienne et largement partagée ; Jésus parle de ce que « Moïse » a écrit (Jean 5.46). Pour des récits qui se situent des siècles avant sa naissance, Moïse a pu utiliser des traditions et des généalogies existantes : le livre ordonne lui-même sa matière autour de la formule qui revient, « voici les origines de... ». Depuis le dix-neuvième siècle, beaucoup de spécialistes pensent à plusieurs sources et à une rédaction finale plus tardive. Les commentateurs protestants orthodoxes tiennent en général à Moïse comme auteur, en laissant place à de petits ajouts ultérieurs.",
    },
    date: {
      answer:
        "Si Moïse est l’auteur, la Genèse a vu le jour vers la sortie d’Égypte, au 15e ou au 13e siècle avant Jésus-Christ. Qui suppose une rédaction finale plus tardive pense à une forme définitive entre le 10e et le 5e siècle.",
      detail:
        "Quoi qu’il en soit, les premiers lecteurs étaient des Israélites sortis d’Égypte ou en route vers Canaan. La Genèse répondait pour eux aux questions qui comptaient : qui est le Dieu qui nous a délivrés, pourquoi le monde est-il si brisé, et pourquoi a-t-il promis justement ce pays à justement cette famille ? Les récits eux-mêmes se déroulent dans l’ancien Proche-Orient, d’Ur et de Charan en Mésopotamie jusqu’en Égypte, en passant par Canaan.",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "Les origines",
        text: "Dieu crée en six jours un monde bon, et l’homme à son image. Au chapitre 3, l’homme rompt avec Dieu, et ensuite le péché prolifère : le meurtre du frère, la violence, le déluge et l’orgueil de Babel. Pourtant, dès 3.15, retentit la promesse que la postérité de la femme écrasera la tête du serpent, et après le déluge Dieu conclut une alliance avec Noé et avec tout ce qui vit.",
      },
      {
        range: "12-25",
        chapter: 12,
        title: "Abraham",
        text: "Dieu appelle Abram à quitter sa famille et lui promet un pays, une postérité et une bénédiction. Le reste de sa vie est une école de confiance : il parcourt Canaan en étranger, attend un fils pendant vingt-cinq ans, essaie entre-temps par Agar et reçoit enfin Isaac. Le récit culmine au chapitre 22, où Dieu demande ce fils en sacrifice et pourvoit lui-même.",
      },
      {
        range: "25-36",
        chapter: 25,
        title: "Isaac et Jacob",
        text: "Isaac est le maillon discret, Jacob le personnage principal. Il achète le droit d’aînesse, trompe son père pour obtenir la bénédiction, fuit à Charan et y est trompé à son tour par Laban. À Béthel et au torrent de Jabbok, Dieu vient à sa rencontre, et il reçoit un nom nouveau : Israël. Ses douze fils deviennent les pères des douze tribus.",
      },
      {
        range: "37-50",
        chapter: 37,
        title: "Joseph",
        text: "Le fils préféré est vendu par ses frères et se retrouve esclave en Égypte. En passant par la maison de Potiphar et par la prison, il devient le second personnage du pays, juste à temps pour sauver sa famille de la famine. Dans la rencontre avec ses frères, tout tourne autour de la faute, du repentir et du pardon. Le livre se termine sur un cercueil en Égypte, qui attend le retour au pays promis.",
      },
    ],
    themes: [
      {
        title: "La création et l’image de Dieu",
        text: "La Genèse ne commence pas avec Israël, mais avec le monde entier. Dieu crée en parlant, déclare bon ce qu’il fait, et crée l’homme et la femme à son image (1.27). Tout être humain reçoit par là une dignité, et l’homme reçoit une tâche : cultiver et garder le jardin (2.15).",
      },
      {
        title: "Péché et grâce",
        text: "À partir du chapitre 3, deux lignes avancent côte à côte. Le péché grandit, d’un seul fruit défendu à une terre pleine de violence (6.5). Mais la grâce de Dieu l’accompagne chaque fois : des habits pour Adam et Ève, un signe pour Caïn, une arche pour Noé et sa famille.",
      },
      {
        title: "Promesse et alliance",
        text: "L’alliance avec Abraham (12.1-3 ; chapitres 15 et 17) est la colonne vertébrale du livre et du reste de la Bible. Dieu promet un pays, une postérité et une bénédiction pour toutes les familles de la terre, et il s’y engage lui-même, alors que les porteurs de la promesse manquent sans cesse de la gaspiller.",
      },
    ],
    passages: [
      {
        ref: "Genèse 1-2",
        chapter: 1,
        title: "La création",
        text: "Six jours où Dieu sépare et remplit, et un septième jour de repos. Le chapitre 2 resserre le regard sur l’homme dans le jardin d’Éden.",
      },
      {
        ref: "Genèse 3",
        chapter: 3,
        title: "La chute",
        text: "Le serpent, le fruit et la cachette parmi les arbres, avec au verset 15 la première promesse de délivrance.",
      },
      {
        ref: "Genèse 6-9",
        chapter: 6,
        title: "Le déluge",
        text: "Le jugement d’un monde corrompu, le salut dans l’arche et l’alliance avec l’arc-en-ciel pour signe.",
      },
      {
        ref: "Genèse 22",
        chapter: 22,
        title: "Le sacrifice d’Isaac",
        text: "Abraham sur la montagne de Morija : « Dieu se pourvoira lui-même de l’agneau pour l’holocauste » (22.8, Segond 1910).",
      },
      {
        ref: "Genèse 32",
        chapter: 32,
        title: "Jacob à Peniel",
        text: "Une lutte de nuit au torrent de Jabbok, un nom nouveau et une hanche qui lui rappellera désormais cette rencontre.",
      },
      {
        ref: "Genèse 45 et 50",
        chapter: 45,
        title: "Joseph et ses frères",
        text: "La réconciliation, et la phrase qui résume le livre : « Vous aviez médité de me faire du mal : Dieu l’a changé en bien » (50.20).",
      },
    ],
    inScripture: [
      "La Genèse est le sol sur lequel repose le reste de l’Écriture. La sortie racontée dans l’Exode accomplit ce que Dieu avait annoncé à Abraham (Genèse 15.13-14), les douze tribus sont les fils de Jacob, et les psaumes et les prophètes reviennent sans cesse au Dieu d’Abraham, d’Isaac et de Jacob. Qui saute la Genèse manque la raison d’être d’Israël.",
      "Le Nouveau Testament aussi commence ici. Paul met Christ en face d’Adam (Romains 5.12-21 ; 1 Corinthiens 15.45) et voit en Abraham, qui crut à Dieu et à qui cela fut imputé à justice (Genèse 15.6), le modèle de la justification par la foi (Romains 4). La promesse de 3.15 est lue depuis toujours par les chrétiens comme la première annonce de Christ. Et l’Apocalypse referme le cercle avec l’arbre de vie (Apocalypse 22.2).",
    ],
    readingTip:
      "Lis la Genèse selon les quatre blocs ci-dessus et relève dans chacun les promesses : qui les reçoit, qu’est-ce qui les menace, et comment Dieu les maintient-il ? Les histoires de famille se lisent facilement ; les généalogies des chapitres 5, 10, 11 et 36 peuvent être parcourues rapidement à la première lecture. Si tu as peu de temps, commence par les chapitres 1 à 3, puis le chapitre 12.",
    related: [
      { slug: "exodus", reason: "La suite : les descendants de Jacob deviennent un peuple en Égypte, et Dieu les délivre." },
      { slug: "romeinen", reason: "Paul sur Adam, sur Abraham et sur la foi imputée à justice." },
      { slug: "hebreeen", reason: "Le chapitre 11 tire la ligne d’Abel à Joseph, en exemples de foi." },
    ],
  },
  {
    slug: "exodus",
    aboutAnswer:
      "L’Exode raconte la délivrance d’Israël de l’esclavage en Égypte et ce qui la suit : l’alliance au Sinaï, les dix commandements et la construction du tabernacle, où Dieu vient habiter au milieu de son peuple.",
    author: {
      answer:
        "L’Exode ne nomme pas d’auteur pour l’ensemble, mais signale que Moïse a mis des choses par écrit sur l’ordre de Dieu. La tradition juive et chrétienne tient Moïse pour l’auteur du livre.",
      detail:
        "Trois passages disent expressément que Moïse a écrit : le récit du combat contre Amalek (17.14), les paroles de l’alliance (24.4) et les commandements lors du renouvellement de l’alliance (34.27). Jésus cite des paroles de l’Exode comme des paroles de Moïse (Marc 7.10 ; 12.26). Beaucoup de chercheurs modernes voient dans le livre un assemblage de traditions diverses qui n’a reçu sa forme finale que plus tard. Qui accepte Moïse comme auteur tient généralement compte de retouches rédactionnelles ultérieures.",
    },
    date: {
      answer:
        "Qui voit en Moïse l’auteur place le livre dans les quarante ans au désert après la sortie d’Égypte, au 15e ou au 13e siècle avant Jésus-Christ. Qui admet une rédaction finale plus tardive pense à une forme définitive entre le 10e et le 5e siècle.",
      detail:
        "Les avis divergent sur la date de la sortie elle-même. 1 Rois 6.1 compte 480 ans entre la sortie d’Égypte et la construction du temple, ce qui mène vers 1446 avant Jésus-Christ ; la ville de Ramsès en Exode 1.11 fait penser à d’autres au 13e siècle. Le pharaon n’est jamais nommé. Les premiers lecteurs étaient un peuple en chemin : tout juste libre, encore sans pays, et à l’école d’un Dieu qu’ils commençaient seulement à connaître.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Esclavage et délivrance",
        text: "Un pharaon qui ne connaît plus Joseph soumet Israël aux travaux forcés et fait jeter les garçons dans le fleuve. Moïse survit dans une caisse de jonc, grandit à la cour, fuit à Madian après avoir tué un homme et reçoit son appel au buisson en feu. Dix plaies brisent la résistance de Pharaon et montrent que les dieux de l’Égypte sont impuissants (12.12). La nuit de la Pâque, le sang de l’agneau protège les maisons d’Israël.",
      },
      {
        range: "13-18",
        chapter: 13,
        title: "D’Égypte au Sinaï",
        text: "Le peuple part, se trouve coincé entre la mer et l’armée de Pharaon, et traverse à pied sec. Moïse et Marie chantent un cantique de victoire à l’Éternel (chapitre 15). Puis commence l’école du désert : l’eau amère de Mara, la manne et les cailles, l’eau du rocher à Massa et Meriba, et le combat contre Amalek. Jéthro apprend à Moïse à partager la direction du peuple.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "L’alliance au Sinaï",
        text: "Au pied de la montagne, Dieu propose une alliance au peuple : ils seront pour lui un royaume de sacrificateurs et une nation sainte (19.6). Au milieu du tonnerre et du son de la trompette, il prononce les dix paroles, suivies du livre de l’alliance avec des règles sur les esclaves, les dommages, la justice et les fêtes. Au chapitre 24, l’alliance est scellée par le sang, et les anciens mangent et boivent devant Dieu.",
      },
      {
        range: "25-40",
        chapter: 25,
        title: "Le tabernacle",
        text: "Pendant quarante jours, Moïse reçoit sur la montagne le modèle du tabernacle : l’arche, le propitiatoire, le chandelier, la table, les autels et les vêtements des sacrificateurs. Pendant ce temps, en bas, le peuple fabrique un veau d’or. Moïse plaide pour le peuple, demande à voir la gloire de Dieu et entend proclamer le nom de l’Éternel, miséricordieux et compatissant (34.6). Ensuite tout est construit exactement selon le modèle, et la nuée couvre la tente.",
      },
    ],
    themes: [
      {
        title: "La délivrance par l’Éternel",
        text: "Israël ne se délivre pas lui-même. Dieu entend les gémissements de son peuple (2.24), descend pour le délivrer (3.8) et le fait sortir d’Égypte d’une main puissante. Le sang de l’agneau pascal (chapitre 12) et la traversée de la mer (chapitre 14) deviennent les images fondamentales par lesquelles le reste de la Bible parle du salut.",
      },
      {
        title: "La loi comme réponse à la grâce",
        text: "Les dix commandements ne commencent pas par une exigence mais par un rappel : « Je suis l’Éternel, ton Dieu, qui t’ai fait sortir du pays d’Égypte, de la maison de servitude » (20.2). La loi est la règle de maison d’un peuple délivré, non une condition pour l’être. Celui qui est sauvé apprend à vivre comme appartenant à son Sauveur.",
      },
      {
        title: "Un Dieu qui veut habiter chez son peuple",
        text: "Le but de la sortie se trouve en 29.45-46 : Dieu veut habiter au milieu d’Israël. C’est pourquoi le tabernacle occupe près de la moitié du livre. Après le veau d’or, cette présence est en jeu, et Moïse refuse d’aller plus loin si Dieu ne marche pas avec eux (33.15).",
      },
    ],
    passages: [
      {
        ref: "Exode 3",
        chapter: 3,
        title: "Le buisson en feu",
        text: "Moïse est appelé et entend le nom de Dieu : « Je suis celui qui suis » (3.14, Segond 1910).",
      },
      {
        ref: "Exode 12",
        chapter: 12,
        title: "La Pâque",
        text: "L’agneau, le sang sur les montants des portes et le repas pris à la hâte qu’Israël célébrera désormais chaque année.",
      },
      {
        ref: "Exode 14",
        chapter: 14,
        title: "La traversée de la mer Rouge",
        text: "Pris entre l’eau et les chars, les Israélites apprennent que l’Éternel combattra pour eux, et la mer recule.",
      },
      {
        ref: "Exode 16",
        chapter: 16,
        title: "La manne au désert",
        text: "Chaque jour un pain venu du ciel, avec une double portion pour le sabbat : une leçon de dépendance.",
      },
      {
        ref: "Exode 20:1-17",
        chapter: 20,
        title: "Les dix commandements",
        text: "Dix paroles du Dieu qui a délivré, d’abord sur la relation avec lui, puis sur la relation avec le prochain.",
      },
      {
        ref: "Exode 32",
        chapter: 32,
        title: "Le veau d’or",
        text: "L’idolâtrie au pied de la montagne, des tables de pierre brisées, et Moïse qui se tient sur la brèche pour le peuple.",
      },
    ],
    inScripture: [
      "L’Exode est le récit auquel Israël revient sans cesse. Les psaumes chantent la sortie d’Égypte (Psaumes 78, 105, 106 et 114), des prophètes comme Ésaïe promettent un nouvel exode hors de Babylone, et la fête de Pâque en gardait chaque année le souvenir vivant.",
      "Le Nouveau Testament décrit l’oeuvre de Christ avec le même langage. Sur la montagne de la transfiguration, Moïse et Élie parlent de son départ qu’il allait accomplir à Jérusalem (Luc 9.31). Paul appelle Christ notre Pâque (1 Corinthiens 5.7), Jean écrit que la Parole a habité parmi nous, littéralement : a dressé sa tente (Jean 1.14), et Jésus se présente comme le vrai pain venu du ciel (Jean 6.32-35). Les Hébreux expliquent le tabernacle comme l’ombre de ce qui est devenu réalité en Christ (Hébreux 8-10).",
    ],
    readingTip:
      "Lis les dix-huit premiers chapitres comme un seul récit, en deux ou trois fois. Pour les chapitres sur le tabernacle (25-31 et 35-40), prends un plan simple à côté et suis le mouvement depuis l’arche, au plus profond, jusqu’au parvis, à l’extérieur. Compare ensuite ce que Dieu ordonne en 25-31 avec ce que le peuple construit en 35-40 : les descriptions se répondent presque mot pour mot.",
    related: [
      { slug: "genesis", reason: "Le prélude : comment la famille de Jacob est arrivée en Égypte." },
      { slug: "leviticus", reason: "La suite du tabernacle : comment Israël peut s’approcher du Dieu saint." },
      { slug: "hebreeen", reason: "Le tabernacle, l’alliance et le souverain sacrificateur expliqués à la lumière de Christ." },
    ],
  },
  {
    slug: "leviticus",
    aboutAnswer:
      "Le Lévitique répond à la question de savoir comment un peuple pécheur peut vivre avec un Dieu saint en son milieu. Le livre décrit les sacrifices, les sacrificateurs, les lois de pureté et le jour des expiations, et appelle Israël à être saint jusque dans la vie de tous les jours.",
    author: {
      answer:
        "Le Lévitique ne nomme pas d’auteur, mais répète sans cesse que l’Éternel parla à Moïse. La tradition juive et chrétienne voit donc en Moïse l’auteur.",
      detail:
        "Le livre se présente comme les paroles que Dieu a données à Moïse près du tabernacle et au Sinaï (1.1 ; 27.34). Jésus envoie un lépreux guéri vers le sacrificateur avec l’offrande que Moïse a prescrite (Marc 1.44), une règle de Lévitique 14. Beaucoup de chercheurs modernes rattachent le livre à une tradition sacerdotale et voient dans les chapitres 17-26 un recueil à part, la loi de sainteté. Les commentateurs protestants orthodoxes le lisent comme une législation donnée par Moïse, même si la forme a été retouchée ensuite.",
    },
    date: {
      answer:
        "Le livre se déroule en un mois au pied du Sinaï, la deuxième année après la sortie d’Égypte. Qui voit en Moïse l’auteur le date du 15e ou du 13e siècle avant Jésus-Christ ; les critiques pensent à une forme finale vers l’exil.",
      detail:
        "Entre l’érection du tabernacle (Exode 40.17) et le départ du désert de Sinaï (Nombres 1.1), il y a exactement un mois, et tout le Lévitique y prend place. Le peuple venait de construire la tente ; il devait maintenant apprendre comment s’en approcher sans périr. Les premiers lecteurs étaient des sacrificateurs chargés d’accomplir les rites, et de simples Israélites qui devaient savoir ce qui était pur et impur, quand célébrer les fêtes et comment traiter leur terre et leur prochain.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Les sacrifices",
        text: "Cinq sortes d’offrandes sont décrites, d’abord du point de vue de celui qui offre, puis du point de vue du sacrificateur. L’holocauste monte entièrement en fumée, l’offrande est un don de farine et d’huile, et le sacrifice d’actions de grâces se mange ensemble. Les sacrifices d’expiation et de culpabilité réparent le péché, même commis sans le savoir. La place laissée aux pauvres frappe : qui ne peut payer un agneau peut apporter des colombes ou de la farine (5.7-11).",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "Le sacerdoce",
        text: "Pendant sept jours, Moïse consacre Aaron et ses fils avec du sang, de l’huile et des sacrifices. Le huitième jour le service commence, et un feu venu de l’Éternel consume l’offrande sur l’autel (9.24). Mais peu après, Nadab et Abihu apportent un feu étranger et meurent. La proximité de Dieu est un privilège qu’un homme ne peut arranger à sa guise.",
      },
      {
        range: "11-15",
        chapter: 11,
        title: "Pur et impur",
        text: "Ces chapitres font des choses ordinaires une leçon : ce qu’on mange, une naissance, une maladie de peau, la lèpre dans les vêtements et les murs, les écoulements du corps. Être impur n’est pas la même chose que pécher, mais cela rend pour un temps incapable de s’approcher du sanctuaire. Il y a toujours un chemin de retour : attendre, se laver, offrir. Le peuple apprend ainsi à distinguer ce qui est saint de ce qui est profane, le pur de l’impur (10.10).",
      },
      {
        range: "16",
        chapter: 16,
        title: "Le jour des expiations",
        text: "Une fois par an, le souverain sacrificateur entre dans le lieu très saint, d’abord avec du sang pour ses propres péchés, puis pour ceux du peuple. Le propitiatoire sur l’arche est aspergé de sang. Un second bouc emporte au désert les iniquités d’Israël. Le peuple s’humilie et se repose, car en ce jour il est purifié devant l’Éternel.",
      },
      {
        range: "17-27",
        chapter: 17,
        title: "La loi de sainteté",
        text: "La sainteté concerne maintenant toute la vie. Le chapitre 17 explique pourquoi le sang est sacré, les chapitres 18 et 20 protègent le mariage et la famille, et le chapitre 19 lie l’amour du prochain à des balances justes et au soin de l’étranger. Viennent ensuite les temps saints : les fêtes annuelles, de la Pâque aux tabernacles (chapitre 23), l’année sabbatique et le jubilé (chapitre 25). Le livre se clôt sur la bénédiction et la malédiction et sur des règles concernant les voeux.",
      },
    ],
    themes: [
      {
        title: "La sainteté",
        text: "La phrase centrale du livre revient plusieurs fois : Israël doit être saint parce que Dieu est saint (11.44-45 ; 19.2 ; 20.26). Être saint, c’est être mis à part pour Dieu. Dans le Lévitique, cela va de l’autel jusqu’au bord du champ, où une part de la moisson reste pour le pauvre et l’étranger (19.9-10).",
      },
      {
        title: "L’expiation par le sang",
        text: "Dans le Lévitique, le péché n’est pas une chose à oublier, mais une chose qui doit être couverte. « L’âme de la chair est dans le sang », et Dieu a donné ce sang sur l’autel pour faire l’expiation (17.11). Chaque sacrifice montre que le pardon coûte quelque chose : une vie à la place d’une autre.",
      },
      {
        title: "L’amour du prochain",
        text: "Le Lévitique est aussi le livre du second grand commandement : « Tu aimeras ton prochain comme toi-même » (19.18). Le même chapitre étend cet amour à l’étranger (19.33-34). Le jubilé du chapitre 25 empêche la pauvreté de devenir héréditaire : la terre revient à la famille et les esclaves israélites sont libérés.",
      },
    ],
    passages: [
      {
        ref: "Lévitique 1",
        chapter: 1,
        title: "L’holocauste",
        text: "Un don entier qui monte tout en fumée, d’une agréable odeur à l’Éternel.",
      },
      {
        ref: "Lévitique 10:1-3",
        chapter: 10,
        title: "Nadab et Abihu",
        text: "Un feu étranger peu après la consécration, et la parole de Dieu qu’il veut être sanctifié par ceux qui s’approchent de lui.",
      },
      {
        ref: "Lévitique 16",
        chapter: 16,
        title: "Le jour des expiations",
        text: "Le souverain sacrificateur derrière le voile et le bouc qui emporte au désert les péchés du peuple.",
      },
      {
        ref: "Lévitique 19",
        chapter: 19,
        title: "Saint dans la vie ordinaire",
        text: "Des bords du champ et du salaire qu’on ne retient pas jusqu’au respect des vieillards : la sainteté en commandements concrets.",
      },
      {
        ref: "Lévitique 23",
        chapter: 23,
        title: "Les fêtes de l’Éternel",
        text: "Le calendrier d’Israël : le sabbat, la Pâque, les prémices, la fête des semaines, les trompettes, le jour des expiations et la fête des tabernacles.",
      },
      {
        ref: "Lévitique 25",
        chapter: 25,
        title: "Le jubilé",
        text: "Tous les cinquante ans, la liberté : la terre retourne à la famille d’origine et les esclaves sont affranchis.",
      },
    ],
    inScripture: [
      "Sans le Lévitique, bien des choses dans le reste de la Bible restent incompréhensibles : pourquoi Jésus envoie des lépreux guéris vers les sacrificateurs (Luc 17.14), pourquoi Marie, après la naissance de Jésus, apporte une offrande de colombes (Luc 2.22-24 ; Lévitique 12.8), et ce que Jean-Baptiste veut dire avec l’Agneau de Dieu (Jean 1.29).",
      "La lettre aux Hébreux surtout lit le Lévitique comme une préfiguration. Christ est le souverain sacrificateur qui est entré une fois pour toutes dans le lieu très saint, non avec le sang des boucs et des veaux, mais avec son propre sang (Hébreux 9.11-12). Ce que les sacrifices répétaient sans cesse, il l’a accompli. L’appel à la sainteté demeure : Pierre cite le Lévitique mot pour mot à des chrétiens (1 Pierre 1.15-16).",
    ],
    readingTip:
      "Ne commence pas par le chapitre 1, mais par les chapitres 16 et 19 : le coeur et l’application du livre. Lis ensuite les sacrifices en posant trois questions pour chacun : qu’apporte celui qui offre, qu’en fait-on, et que reçoit-il en retour ? Garde Hébreux 9 et 10 à côté. Les détails se révèlent alors non des règles arides, mais une école de la grâce.",
    related: [
      { slug: "exodus", reason: "Le livre précédent : la construction du tabernacle dont le Lévitique décrit le service." },
      { slug: "hebreeen", reason: "Les sacrifices et le jour des expiations expliqués à partir de l’oeuvre de Christ." },
      { slug: "numeri", reason: "La suite : le peuple s’enfonce dans le désert avec le tabernacle en son milieu." },
    ],
  },
  {
    slug: "numeri",
    aboutAnswer:
      "Les Nombres racontent les quelque quarante ans qu’Israël a passés au désert, entre le Sinaï et la frontière de Canaan. Ils montrent comment une génération incrédule manque le pays promis et comment Dieu accomplit tout de même sa promesse avec une génération nouvelle.",
    author: {
      answer:
        "Le livre signale que Moïse a noté les étapes d’Israël sur l’ordre de l’Éternel (33.2). La tradition attribue à Moïse l’ensemble des Nombres.",
      detail:
        "Les Nombres contiennent des matériaux variés : recensements et listes, lois, récits de voyage et même une citation d’un vieux recueil, le livre des guerres de l’Éternel (21.14). Cela convient à un auteur qui travaillait avec des sources. Beaucoup de chercheurs modernes y voient un assemblage plus tardif de traditions sacerdotales et plus anciennes. Qui tient à Moïse explique une remarque comme celle sur sa grande patience (12.3) comme un ajout postérieur ou comme une description sincère de lui-même.",
    },
    date: {
      answer:
        "Les Nombres couvrent près de quarante ans, de la deuxième à la quarantième année après la sortie d’Égypte. Selon la tradition, le livre a été écrit à la fin de cette période ; qui admet une rédaction finale plus tardive pense à un temps entre le 7e et le 5e siècle avant Jésus-Christ.",
      detail:
        "Le livre commence le premier jour du deuxième mois de la deuxième année (1.1) et se termine dans les plaines de Moab, près du Jourdain, vis-à-vis de Jéricho (36.13). Entre les deux, toute une génération meurt au désert, Marie et Aaron aussi (chapitre 20). Les premiers lecteurs étaient leurs enfants : la génération qui allait entrer dans le pays et devait tirer les leçons de ce qui était arrivé à leurs parents.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Au Sinaï",
        text: "Le peuple est compté et campe autour du tabernacle, trois tribus de chaque côté, les Lévites au plus près. Dieu se tient littéralement au milieu. Suivent les règles du naziréat et la bénédiction des sacrificateurs (6.24-26). Les princes apportent leurs dons, la Pâque est célébrée au désert, puis la nuée s’élève du tabernacle : c’est le départ (10.11).",
      },
      {
        range: "11-19",
        chapter: 11,
        title: "La révolte au désert",
        text: "À peine en route, les plaintes commencent : contre la manne, contre la direction de Moïse, à cause des géants de Canaan. Après le rapport des espions, le peuple veut se donner un nouveau chef et retourner en Égypte, et Dieu décide que cette génération mourra au désert. Koré et ses partisans réclament le sacerdoce ; la verge d’Aaron qui fleurit montre qui Dieu a choisi.",
      },
      {
        range: "20-25",
        chapter: 20,
        title: "Vers les plaines de Moab",
        text: "Après près de quarante ans, le peuple est de nouveau à Kadès. Marie et Aaron meurent, et Moïse perd son entrée dans le pays en frappant le rocher avec colère. Une plaie de serpents venimeux s’arrête devant un serpent d’airain sur une perche. Le roi Balak paie Balaam pour maudire Israël, mais ce que le devin prononce devient bénédiction. Pourtant le peuple tombe ensuite dans l’idolâtrie et la débauche à Baal-Peor.",
      },
      {
        range: "26-36",
        chapter: 26,
        title: "La nouvelle génération",
        text: "Un second recensement montre que de l’ancienne génération il ne reste que Caleb et Josué (26.64-65). Les filles de Tselophchad obtiennent gain de cause dans leur demande d’héritage. Josué est désigné pour succéder à Moïse. Viennent encore les sacrifices des fêtes, la guerre contre Madian, les tribus de l’est qui reçoivent déjà leur part, les étapes du voyage, les frontières du pays et les villes de refuge.",
      },
    ],
    themes: [
      {
        title: "L’incrédulité et ses conséquences",
        text: "Le tournant se trouve aux chapitres 13 et 14. Tous les espions voient que le pays est bon, mais dix sur douze voient surtout les géants. L’incrédulité du peuple coûte à toute une génération l’entrée dans le pays. Des auteurs plus tardifs reprennent cette histoire en avertissement (Psaume 95.8-11 ; Hébreux 3.7-19).",
      },
      {
        title: "La fidélité de Dieu malgré le peuple",
        text: "C’est justement dans ce livre sombre que Dieu continue de bénir. Il donne la manne et l’eau, protège le peuple d’une malédiction dont celui-ci ne s’aperçoit même pas, et répète sa promesse par la bouche d’un devin païen : « Dieu n’est point un homme pour mentir » (23.19).",
      },
      {
        title: "Diriger sous la pression",
        text: "Les Nombres sont aussi un livre sur l’autorité. Moïse se plaint de ne pouvoir porter seul le peuple (11.14), son frère et sa soeur se dressent contre lui, et Koré conteste le sacerdoce. Chaque fois Dieu confirme les chefs qu’il a choisis, mais Moïse lui-même est aussi mesuré à la règle de l’obéissance.",
      },
    ],
    passages: [
      {
        ref: "Nombres 6:22-27",
        chapter: 6,
        title: "La bénédiction des sacrificateurs",
        text: "« Que l’Éternel te bénisse, et qu’il te garde » : la bénédiction qu’Aaron devait prononcer sur le peuple et qui résonne encore dans les Églises.",
      },
      {
        ref: "Nombres 13-14",
        chapter: 13,
        title: "Les douze espions",
        text: "Un pays où coulent le lait et le miel, dix rapports apeurés et une génération qui manque le pays.",
      },
      {
        ref: "Nombres 20:1-13",
        chapter: 20,
        title: "L’eau du rocher à Meriba",
        text: "Moïse frappe le rocher au lieu de lui parler, et ne peut donc pas entrer dans le pays.",
      },
      {
        ref: "Nombres 21:4-9",
        chapter: 21,
        title: "Le serpent d’airain",
        text: "Celui qui avait été mordu et regardait le serpent sur la perche restait en vie.",
      },
      {
        ref: "Nombres 22-24",
        chapter: 22,
        title: "Balaam et son ânesse",
        text: "Une ânesse qui parle, un ange à l’épée nue et un devin qui ne peut que bénir ce que Dieu a béni.",
      },
      {
        ref: "Nombres 27:1-11",
        chapter: 27,
        title: "Les filles de Tselophchad",
        text: "Cinq soeurs demandent un héritage pour leur famille, et Dieu leur donne raison.",
      },
    ],
    inScripture: [
      "Les Nombres servent souvent de miroir dans le reste de l’Écriture. Les Psaumes 78 et 106 racontent les années au désert en avertissement, et Paul écrit que ces choses sont arrivées pour nous servir d’exemples (1 Corinthiens 10.1-11). Jude nomme d’un même souffle Balaam et Koré comme exemples de séduction et de révolte (Jude 11).",
      "Jésus lui-même se sert du serpent d’airain pour expliquer sa crucifixion : comme Moïse éleva le serpent dans le désert, il faut que le Fils de l’homme soit élevé, afin que quiconque croit en lui ne périsse point (Jean 3.14-15). Et l’astre sorti de Jacob dont parle Balaam (24.17) est lu, dans l’explication juive comme chrétienne, comme l’annonce du Messie.",
    ],
    readingTip:
      "Lis les Nombres avec une carte : du Sinaï à Kadès, puis jusqu’aux plaines de Moab. Tu n’as pas besoin d’étudier les listes des chapitres 1-4 et 26, mais compare les totaux des deux recensements. Les récits des chapitres 11-25 se lisent facilement, en une ou deux fois. Observe à chaque fois qui se plaint et comment Dieu réagit.",
    related: [
      { slug: "exodus", reason: "La première étape du voyage : d’Égypte au Sinaï." },
      { slug: "deuteronomium", reason: "Les discours d’adieu de Moïse à la nouvelle génération dans les plaines de Moab." },
      { slug: "hebreeen", reason: "Les chapitres 3 et 4 font de la marche au désert un avertissement pour les chrétiens." },
    ],
  },
  {
    slug: "deuteronomium",
    aboutAnswer:
      "Le Deutéronome contient les discours d’adieu de Moïse à Israël, juste avant que le peuple traverse le Jourdain. Moïse répète et explique la loi pour une nouvelle génération et l’appelle à aimer l’Éternel et à lui rester fidèle dans le pays promis.",
    author: {
      answer:
        "Le livre dit lui-même que Moïse écrivit cette loi et la remit aux sacrificateurs (31.9, 24). Le dernier chapitre, sur sa mort, a été ajouté par un autre ; la tradition juive nomme ici Josué.",
      detail:
        "La plus grande partie est formulée comme des discours de Moïse à la première personne, introduits par un narrateur (1.1-5). Jésus et les apôtres le citent comme la parole de Dieu par Moïse (Matthieu 19.7-8 ; Actes 3.22). Beaucoup de critiques rattachent le livre au livre de la loi trouvé dans le temple sous le roi Josias (2 Rois 22) et le voient comme un développement tardif de traditions anciennes. Les commentateurs conservateurs font remarquer que sa structure ressemble aux traités entre souverains et sujets du deuxième millénaire avant Jésus-Christ.",
    },
    date: {
      answer:
        "Selon le livre lui-même, Moïse a prononcé ces paroles la quarantième année après la sortie d’Égypte, dans les plaines de Moab. Qui admet une origine plus tardive date le noyau du 7e siècle avant Jésus-Christ, avec des traditions plus anciennes intégrées.",
      detail:
        "Le livre donne une date précise : le premier jour du onzième mois de la quarantième année (1.3). Sihon et Og étaient vaincus, l’ancienne génération était morte, et Moïse savait qu’il n’irait pas avec eux. Les premiers auditeurs se tenaient sur un seuil. Ils connaissaient le miracle de la sortie surtout par les récits de leurs parents, et allaient rencontrer en Canaan la prospérité, les dieux de la fertilité et la tentation d’oublier Dieu.",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Regard en arrière",
        text: "Moïse ne commence pas par des règles, mais par l’histoire. Il raconte comment le peuple a refusé à Kadès d’entrer dans le pays, comment Dieu l’a pourtant porté à travers le désert comme un homme porte son fils (1.31), et comment Sihon et Og ont été vaincus. Le chapitre 4 tire la conclusion : à Horeb, Israël n’a vu aucune figure, il n’a entendu qu’une voix. Il ne doit donc se faire aucune image de Dieu.",
      },
      {
        range: "5-11",
        chapter: 5,
        title: "Le grand commandement",
        text: "Les dix commandements retentissent de nouveau, cette fois pour ceux qui étaient enfants au Sinaï. Vient ensuite le Shema : l’Éternel est le seul Éternel, aime-le de tout ton coeur, de toute ton âme et de toute ta force (6.4-5). Moïse avertit que la prospérité dans le pays peut être plus dangereuse que la faim au désert, et rappelle au peuple que Dieu ne l’a pas choisi parce qu’il était grand ou juste (7.7-8 ; 9.4-6).",
      },
      {
        range: "12-26",
        chapter: 12,
        title: "Les lois",
        text: "La partie législative, au centre, règle la vie dans le pays. Il y aura un seul lieu que Dieu choisira pour les sacrifices et les fêtes. Des lois concernent les juges, les rois, les sacrificateurs et les prophètes (chapitres 16-18), la guerre, l’héritage et le mariage, et sans cesse les plus fragiles : l’orphelin, la veuve, l’étranger et le Lévite. Au chapitre 26, le paysan qui apporte ses prémices confesse toute l’histoire de son peuple.",
      },
      {
        range: "27-34",
        chapter: 27,
        title: "Bénédiction, malédiction et adieu",
        text: "Sur les monts Ébal et Garizim, le peuple devra plus tard faire retentir la bénédiction et la malédiction. Le chapitre 28 dépeint largement les deux issues, et au chapitre 30 Moïse met devant le peuple la vie et la mort. Josué est établi, Moïse chante son cantique et bénit les tribus. Puis il monte au Nebo, voit le pays et meurt. Personne ne sait où il est enterré (34.6).",
      },
    ],
    themes: [
      {
        title: "L’amour au coeur de la loi",
        text: "Le Deutéronome parle d’amour avec une fréquence frappante. L’Éternel a aimé Israël (7.8), et Israël doit l’aimer de tout son coeur (6.5 ; 10.12). L’obéissance n’est pas ici un devoir froid, mais la réponse d’un peuple qui se sait aimé. Même cet amour est finalement un don de Dieu : il circoncira le coeur (30.6).",
      },
      {
        title: "Se souvenir et ne pas oublier",
        text: "Le verbe se souvenir traverse le livre comme un fil rouge. Israël doit se rappeler qu’il a été esclave en Égypte (5.15 ; 15.15) et que Dieu l’a conduit pendant quarante ans (8.2). Cette histoire doit être transmise aux enfants, à la maison et en chemin (6.6-9, 20-25). L’oubli est le début de l’infidélité.",
      },
      {
        title: "Choisir la vie",
        text: "Le livre se termine par un appel pressant. La bénédiction et la malédiction, la vie et la mort sont mises devant le peuple, avec l’invitation à choisir la vie (30.19). En même temps, Moïse regarde l’avenir avec lucidité : il s’attend à l’infidélité et à l’exil, mais aussi à ce que Dieu ramène et renouvelle son peuple (30.1-6).",
      },
    ],
    passages: [
      {
        ref: "Deutéronome 5",
        chapter: 5,
        title: "Les dix commandements à nouveau",
        text: "Les mêmes dix paroles qu’en Exode 20, mais avec le sabbat lié cette fois à la délivrance d’Égypte.",
      },
      {
        ref: "Deutéronome 6:4-9",
        chapter: 6,
        title: "Le Shema",
        text: "« Écoute, Israël » : la confession du Dieu unique et le commandement de l’aimer de tout son être, à la maison et en chemin.",
      },
      {
        ref: "Deutéronome 8",
        chapter: 8,
        title: "Pas de pain seulement",
        text: "La manne a appris à Israël que l’homme vit de tout ce qui sort de la bouche de l’Éternel (8.3).",
      },
      {
        ref: "Deutéronome 18:15-22",
        chapter: 18,
        title: "Un prophète comme Moïse",
        text: "Dieu promet un prophète du milieu du peuple, qu’Israël devra écouter.",
      },
      {
        ref: "Deutéronome 30:11-20",
        chapter: 30,
        title: "La vie ou la mort",
        text: "Le commandement n’est pas loin, mais tout près, dans la bouche et dans le coeur. Choisis donc la vie.",
      },
      {
        ref: "Deutéronome 34",
        chapter: 34,
        title: "La mort de Moïse",
        text: "Moïse voit le pays depuis le Nebo et meurt ; il n’a plus paru en Israël de prophète semblable à lui.",
      },
    ],
    inScripture: [
      "Le Deutéronome est parmi les livres les plus cités dans le Nouveau Testament. Quand le diable tente Jésus au désert, celui-ci répond trois fois par une parole de ce livre (Matthieu 4.1-11). Le plus grand commandement qu’il nomme est le Shema (Matthieu 22.37). Et Pierre et Étienne appliquent à Jésus le prophète semblable à Moïse (18.15 ; Actes 3.22 ; 7.37).",
      "Dans l’Ancien Testament aussi, le livre continue d’agir. De Josué aux Rois, le peuple et les rois sont toujours jugés d’après le critère du Deutéronome, et les prophètes rappellent à l’alliance renouvelée dans les plaines de Moab. Paul se sert de 30.12-14 pour montrer que la parole de la foi est proche, en Christ (Romains 10.6-8).",
    ],
    readingTip:
      "Lis le Deutéronome comme une prédication, non comme un code : de préférence à voix haute, sur le ton d’un vieux chef qui prend congé. Lis d’abord les chapitres 1-11 et 27-34 pour suivre la ligne, puis les lois des chapitres 12-26 en te demandant ce qu’elles montrent du coeur de Dieu pour les plus fragiles. Garde Matthieu 4 à côté pour voir comment Jésus s’est servi de ce livre.",
    related: [
      { slug: "numeri", reason: "Les années au désert sur lesquelles Moïse revient dans son premier discours." },
      { slug: "jozua", reason: "La suite : Josué fait entrer le peuple dans le pays que Moïse n’a pu que voir." },
      { slug: "mattheus", reason: "Jésus résiste à la tentation au désert avec trois paroles du Deutéronome." },
    ],
  },
  {
    slug: "jozua",
    aboutAnswer:
      "Josué raconte l’entrée d’Israël en Canaan sous la conduite de Josué, le successeur de Moïse. Le livre relate la conquête du pays, son partage entre les douze tribus et l’appel adressé au peuple à servir l’Éternel seul.",
    author: {
      answer:
        "Le livre ne nomme pas d’auteur pour l’ensemble. La tradition juive en attribue la plus grande partie à Josué lui-même, qui selon 24.26 écrivit des paroles dans le livre de la loi de Dieu.",
      detail:
        "Le récit de la mort et de l’enterrement de Josué (24.29-33) a dû être ajouté par un autre. Des expressions comme « jusqu’à ce jour » indiquent une certaine distance avec les événements, même si le livre dit aussi que Rahab habitait encore au milieu d’Israël (6.25). Beaucoup de chercheurs modernes voient Josué comme une partie d’un grand ouvrage historique allant de Josué aux Rois, qui a pris forme vers l’exil.",
    },
    date: {
      answer:
        "Les événements suivent directement la mort de Moïse : vers 1400 avant Jésus-Christ selon la datation traditionnelle, au 13e siècle selon d’autres. La tradition fait naître le livre peu après ; les critiques pensent au 7e ou au 6e siècle avant Jésus-Christ.",
      detail:
        "Canaan était alors une mosaïque de cités-États, chacune avec son roi, comme le montre la liste des trente et un rois vaincus (chapitre 12). Le déroulement exact de la conquête et ce qu’en dit l’archéologie sont débattus. Le livre lui-même reconnaît qu’il restait encore un grand pays à conquérir (13.1). Les premiers lecteurs devaient savoir ce qu’ils avaient reçu de Dieu et ce qu’il leur demandait.",
    },
    structure: [
      {
        range: "1-5",
        chapter: 1,
        title: "L’entrée dans le pays",
        text: "Dieu encourage Josué : comme il a été avec Moïse, il sera avec lui (1.5). Deux espions sont cachés à Jéricho par Rahab, qui confesse que l’Éternel est Dieu en haut dans les cieux et en bas sur la terre (2.11). Le Jourdain se retire dès que les sacrificateurs y entrent avec l’arche, et douze pierres restent en mémorial. À Guilgal, les hommes sont circoncis, la Pâque est célébrée et la manne cesse.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "La conquête",
        text: "Jéricho tombe après sept jours de marche en silence et au son des cors de bélier. À Aï, tout tourne mal parce qu’Acan a caché du butin, et ce n’est qu’après qu’il est démasqué que vient la victoire. Les Gabaonites, avec de vieux habits et du pain moisi, obtiennent une alliance. Au cours d’une longue journée de bataille, le soleil et la lune s’arrêtent, puis viennent les campagnes vers le sud et vers le nord.",
      },
      {
        range: "13-21",
        chapter: 13,
        title: "Le partage",
        text: "Le pays est réparti par le sort entre les tribus, avec frontières et villes en détail. Caleb, âgé maintenant de quatre-vingt-cinq ans, demande la montagne d’Hébron et l’obtient. Six villes de refuge protègent celui qui a tué sans le vouloir, et les Lévites reçoivent des villes dispersées dans tout le pays. Cette partie se clôt sur le constat qu’aucune des bonnes paroles de Dieu n’est restée sans effet (21.45).",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Adieu et choix",
        text: "Les tribus à l’est du Jourdain bâtissent un autel qui manque de provoquer une guerre civile, jusqu’à ce qu’on découvre qu’il doit servir de témoin et non de rival. Josué prononce deux discours d’adieu. À Sichem, il met le peuple devant le choix de celui qu’il veut servir et conclut une alliance. Le livre se termine sur trois tombes : celles de Josué, de Joseph et du sacrificateur Éléazar.",
      },
    ],
    themes: [
      {
        title: "Dieu donne le pays",
        text: "Dans Josué, le pays n’est pas un butin qu’Israël conquiert lui-même, mais un cadeau : Dieu dit qu’il le leur a donné (1.3 ; 6.2). Les victoires viennent de l’Éternel, qui combat pour Israël (10.14 ; 23.3). La fin confirme que Dieu a tenu toutes ses promesses (21.43-45 ; 23.14).",
      },
      {
        title: "Obéissance et fidélité",
        text: "Dans ce livre, la réussite ne dépend pas de la force de l’armée, mais de la fidélité à la parole de Dieu. Josué doit méditer le livre de la loi jour et nuit (1.8). À Aï, on voit comment la désobéissance d’un seul atteint tout le peuple (chapitre 7), et à Sichem le peuple doit choisir lui-même qui il servira (24.15).",
      },
      {
        title: "Des étrangers qui entrent dans le peuple",
        text: "Rahab de Jéricho et les Gabaonites font partie des peuples qui devaient être chassés, mais ils sont épargnés et accueillis. En même temps, Acan, un Israélite de la tribu de Juda, est lui-même frappé par le jugement. Le livre montre qu’appartenir au peuple de Dieu ne tient finalement pas à l’origine, mais à l’attitude envers l’Éternel.",
      },
    ],
    passages: [
      {
        ref: "Josué 1:1-9",
        chapter: 1,
        title: "Fortifie-toi et prends courage",
        text: "La mission donnée par Dieu à Josué après la mort de Moïse, avec la promesse qu’il ne le délaissera pas et ne l’abandonnera pas.",
      },
      {
        ref: "Josué 2",
        chapter: 2,
        title: "Rahab et les espions",
        text: "Une femme de Jéricho prend le parti du Dieu d’Israël et suspend un cordon de fil cramoisi à sa fenêtre.",
      },
      {
        ref: "Josué 3-4",
        chapter: 3,
        title: "À travers le Jourdain",
        text: "Le fleuve se retire devant l’arche, et douze pierres deviennent un mémorial pour les enfants qui demanderont plus tard ce qu’elles signifient.",
      },
      {
        ref: "Josué 6",
        chapter: 6,
        title: "La chute de Jéricho",
        text: "Sept jours de marche autour de la ville, des cors de bélier et une muraille qui s’écroule le septième jour.",
      },
      {
        ref: "Josué 10:1-15",
        chapter: 10,
        title: "Le soleil et la lune s’arrêtent",
        text: "Pendant la bataille de Gabaon, Josué prie, et le jour se prolonge jusqu’à ce que la victoire soit acquise.",
      },
      {
        ref: "Josué 24",
        chapter: 24,
        title: "Le choix à Sichem",
        text: "« Choisissez aujourd’hui qui vous voulez servir » : Josué choisit l’Éternel, pour lui et pour sa maison (24.15).",
      },
    ],
    inScripture: [
      "Josué est le pont entre les livres de Moïse et l’histoire d’Israël dans le pays. Il montre comment la promesse faite à Abraham (Genèse 15.18-21) devient réalité, et en même temps que l’oeuvre n’est pas achevée : les Juges commencent par ce qui n’était pas encore conquis.",
      "Josué porte le même nom que Jésus. En grec, c’est un seul nom, qui signifie que l’Éternel sauve ; c’est pourquoi, en Hébreux 4.8, le grec porte le nom de Jésus là où il s’agit de Josué. Ce texte remarque que Josué n’a pas pu donner au peuple le repos définitif : ce repos reste ouvert pour qui croit. Rahab figure dans la généalogie de Jésus (Matthieu 1.5) et elle est louée pour sa foi (Hébreux 11.31) et pour ses oeuvres (Jacques 2.25).",
    ],
    readingTip:
      "Lis d’abord d’un trait les chapitres 1-11 et 22-24 ; c’est là qu’est le récit. Feuillette ensuite les chapitres 13-21 avec une carte et repère les lieux qui reviendront, comme Hébron, Silo et Sichem. Si la violence du livre te pèse, lis aussi Genèse 15.16 et Deutéronome 9.4-5, où le jugement des Cananéens est mis en rapport avec leur propre méchanceté.",
    related: [
      { slug: "deuteronomium", reason: "Le livre précédent : Moïse prépare le peuple au pays où entre Josué." },
      { slug: "richteren", reason: "La suite : ce qui arrive quand la génération de Josué est morte." },
      { slug: "hebreeen", reason: "Les chapitres 4 et 11, sur le repos que Josué n’a pas pu donner, et sur Rahab." },
    ],
  },
  {
    slug: "richteren",
    aboutAnswer:
      "Les Juges parlent du temps entre la mort de Josué et la venue des rois, quand Israël s’éloignait sans cesse de Dieu. Chaque fois Dieu envoie un juge qui délivre le peuple, mais après chaque délivrance celui-ci s’enfonce davantage.",
    author: {
      answer:
        "Les Juges sont anonymes. La tradition juive nomme Samuel comme auteur, mais le livre lui-même n’en dit rien.",
      detail:
        "La remarque répétée qu’en ce temps-là il n’y avait point de roi en Israël (17.6 ; 18.1 ; 19.1 ; 21.25) indique un auteur qui connaissait déjà la royauté et regardait le temps d’avant. Cela convient au début de la royauté, et donc à la tradition autour de Samuel. Beaucoup de chercheurs modernes voient le livre comme une partie du grand ouvrage historique allant de Josué aux Rois, composé à partir de récits et de chants anciens, comme le cantique de Débora au chapitre 5.",
    },
    date: {
      answer:
        "Les récits couvrent les siècles entre l’entrée en Canaan et le début de la royauté sous Saül, vers 1050 avant Jésus-Christ. La tradition fait naître le livre au début de la royauté ; les critiques pensent à une forme finale au 7e ou au 6e siècle avant Jésus-Christ.",
      detail:
        "À cette époque, Israël n’avait pas de pouvoir central. Les tribus vivaient dispersées parmi des Cananéens qui n’avaient pas été chassés, menacées par des voisins comme Moab, Madian, Ammon et les Philistins montants. Les juges n’étaient généralement pas des magistrats au sens moderne, mais des libérateurs appelés par Dieu pour une ou quelques tribus. Certains ont pu agir en même temps dans des régions différentes, de sorte qu’on ne peut pas simplement additionner les années du livre.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Une conquête inachevée",
        text: "Après la mort de Josué, les tribus continuent, mais il est dit de plus en plus souvent qu’elles ne chassèrent pas les habitants. À Bokim, l’ange de l’Éternel reproche au peuple de n’avoir pas obéi à son alliance, et le peuple pleure. Le chapitre 2 donne ensuite le scénario du reste du livre : idolâtrie, oppression, délivrance par un juge et, après sa mort, nouvelle infidélité.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Les premiers juges",
        text: "Othniel délivre le peuple d’un roi de Mésopotamie. Éhud, le gaucher, tue Églon, roi de Moab, avec une épée cachée, et Schamgar bat des Philistins avec un aiguillon à boeufs. Puis la prophétesse Débora appelle Barak à marcher contre Sisera, mais la gloire revient à une autre femme : Jaël. Le cantique de Débora célèbre la victoire dans une poésie ancienne et puissante.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "Gédéon, Abimélec, Jephthé",
        text: "Gédéon reçoit son appel alors qu’il bat du froment dans un pressoir, par peur de Madian. Avec trois cents hommes, des trompettes et des cruches, il vainc une armée bien plus nombreuse. Il refuse la royauté, mais son fils Abimélec la prend par la violence et meurt sous une meule. Jephthé, un fils rejeté, bat Ammon, mais son voeu irréfléchi atteint sa fille ; a-t-elle été sacrifiée ou consacrée à Dieu pour la vie, les commentateurs en débattent.",
      },
      {
        range: "13-16",
        chapter: 13,
        title: "Samson",
        text: "Un ange annonce à une femme stérile qu’elle aura un fils qui sera naziréen dès le ventre de sa mère, consacré à Dieu. Samson reçoit une force immense quand l’Esprit de l’Éternel vient sur lui, mais il suit surtout ses propres yeux : une épouse philistine, une énigme, des renards avec des flambeaux, une mâchoire d’âne. Delila lui arrache son secret. Aveugle et enchaîné, il prie pour recevoir encore une fois la force et meurt avec les Philistins dans le temple de Dagon.",
      },
      {
        range: "17-21",
        chapter: 17,
        title: "Deux récits d’horreur",
        text: "Un homme d’Éphraïm se fait sa propre idole et engage un Lévite comme sacrificateur privé ; la tribu de Dan vole l’un et l’autre et attaque une ville qui vivait tranquille et en sécurité. Ensuite la concubine d’un Lévite est violentée et tuée à Guibea, ce qui mène à une guerre où la tribu de Benjamin est presque exterminée. Ces chapitres montrent jusqu’où Israël s’est éloigné de Dieu.",
      },
    ],
    themes: [
      {
        title: "Une spirale descendante",
        text: "Le schéma de 2.11-19 se répète, mais chaque tour va plus bas. Othniel est encore un juge exemplaire ; le livre se termine avec Samson et avec des récits où aucun juge n’intervient plus. Dans les Juges, le péché n’est pas un arrêt, mais une pente qui entraîne tout le peuple.",
      },
      {
        title: "La patience et la compassion de Dieu",
        text: "Il est frappant de voir combien de fois Dieu délivre à nouveau. Il a pitié de son peuple qui gémit (2.18), et il est touché des maux d’Israël (10.16). Les juges ne sont pas des héros par eux-mêmes, mais des hommes sur qui vient l’Esprit de l’Éternel (3.10 ; 6.34 ; 14.6).",
      },
      {
        title: "L’attente d’un bon roi",
        text: "La dernière phrase, que chacun faisait ce qui lui semblait bon (21.25), est à la fois un diagnostic et une question. Gédéon refuse la royauté parce que l’Éternel est roi (8.23), mais le peuple a besoin d’une direction qui craigne Dieu. Le livre prépare ainsi le chemin pour David.",
      },
    ],
    passages: [
      {
        ref: "Juges 2:11-23",
        chapter: 2,
        title: "Le schéma",
        text: "Le scénario de tout le livre en quelques versets : infidélité, oppression, délivrance et de nouveau infidélité.",
      },
      {
        ref: "Juges 4-5",
        chapter: 4,
        title: "Débora et Jaël",
        text: "Une prophétesse qui dirige, un chef d’armée hésitant et un cantique qui chante la victoire.",
      },
      {
        ref: "Juges 6-7",
        chapter: 6,
        title: "Gédéon et les trois cents",
        text: "Une toison, une armée réduite et une victoire dont personne ne peut dire qu’Israël l’a remportée seul.",
      },
      {
        ref: "Juges 11",
        chapter: 11,
        title: "Jephthé et son voeu",
        text: "Un fils rejeté devient chef, mais un voeu précipité se termine dans le chagrin.",
      },
      {
        ref: "Juges 16",
        chapter: 16,
        title: "Samson et Delila",
        text: "L’homme le plus fort d’Israël perd sa force, ses yeux et sa liberté, et retrouve une dernière fois sa vocation dans sa mort.",
      },
    ],
    inScripture: [
      "Les Juges se situent entre le repos de Josué et la montée de la royauté en Samuel. Ils montrent ce qui arrive quand se lève une génération qui ne connaît pas l’Éternel (2.10). Ruth se déroule à la même époque et montre l’autre face : la fidélité dans les petites choses, à Bethléhem.",
      "Hébreux 11.32-34 nomme Gédéon, Barak, Samson et Jephthé parmi les témoins de la foi, non parce qu’ils ont vécu de façon exemplaire, mais parce qu’ils se sont confiés en Dieu. Leurs brisures montrent qu’Israël avait besoin d’un meilleur Libérateur. L’explication chrétienne voit donc dans les juges une ombre de Christ : un Sauveur oint par l’Esprit, mais qui, à la différence d’eux, reste entièrement fidèle.",
    ],
    readingTip:
      "Lis les Juges avec un stylo et du papier. Note pour chaque juge le péché, l’ennemi, la durée de l’oppression, la manière de délivrer et les années de repos. Tu verras toi-même où le schéma commence à se dérégler. Les cinq derniers chapitres sont crus ; ne les lis pas pour t’effrayer, mais pour voir où aboutit une société qui abandonne Dieu.",
    related: [
      { slug: "jozua", reason: "Ce qui précède : comment le pays a été pris et partagé." },
      { slug: "ruth", reason: "Un récit de la même époque, sur la fidélité au lieu de l’abandon." },
      { slug: "1-samuel", reason: "La suite : Samuel, le dernier juge, et le début de la royauté." },
    ],
  },
  {
    slug: "ruth",
    aboutAnswer:
      "Ruth raconte l’histoire d’une veuve moabite qui reste fidèle à sa belle-mère Naomi et part avec elle à Bethléhem. Elle y épouse Boaz, qui use de son droit de rachat pour prendre soin d’elles, et devient l’arrière-grand-mère du roi David.",
    author: {
      answer:
        "Le livre de Ruth est anonyme. La tradition juive (le Talmud) nomme Samuel comme auteur, mais cela ne peut se prouver.",
      detail:
        "La généalogie finale va jusqu’à David (4.17-22) : l’auteur connaissait donc déjà David comme une figure importante. Comme Samuel est mort avant que David devienne roi, beaucoup doutent de l’attribution traditionnelle. Le narrateur explique aussi une coutume ancienne, ôter son soulier lors d’un transfert (4.7), ce qui indique une certaine distance avec les événements. Quel qu’il soit, l’auteur a écrit avec un grand art du récit : chaque chapitre est une scène soigneusement construite.",
    },
    date: {
      answer:
        "Le récit se déroule au temps des juges, vers le 12e ou le 11e siècle avant Jésus-Christ. Nous ne savons pas avec certitude quand le livre a été mis par écrit ; les estimations vont du règne de David à l’après-exil.",
      detail:
        "La première phrase situe Ruth du temps des juges, une époque d’infidélité et de violence. Sur cet arrière-plan, le livre est un soulagement. L’histoire se passe pendant la moisson, du début de la moisson des orges à la fin de celle du froment (1.22 ; 2.23), et c’est pourquoi la tradition juive le lit à la fête des semaines. Certains critiques y lisent une protestation contre l’interdiction des mariages étrangers au temps d’Esdras, mais le texte lui-même n’en dit rien.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "La perte",
        text: "Une famine pousse Élimélec, Naomi et leurs deux fils vers Moab. Le père y meurt, puis les deux fils, qui avaient épousé des femmes moabites. Naomi décide de retourner à Bethléhem. Orpa prend congé, mais Ruth s’attache à elle et jure fidélité jusqu’à la mort. À Bethléhem, Naomi ne veut plus qu’on l’appelle par son nom : elle est partie comblée, et l’Éternel la ramène les mains vides (1.21).",
      },
      {
        range: "2",
        chapter: 2,
        title: "Le champ de Boaz",
        text: "Ruth va glaner derrière les moissonneurs, comme la loi le permettait aux pauvres et aux étrangers. Il se trouva par hasard, dit le narrateur avec un clin d’oeil, qu’elle arrive dans le champ de Boaz, un parent d’Élimélec. Boaz a entendu ce qu’elle a fait pour Naomi, il la protège et fait tirer pour elle des épis des gerbes par les moissonneurs. Naomi reconnaît la main de Dieu : cet homme est de ceux qui ont sur elles droit de rachat.",
      },
      {
        range: "3",
        chapter: 3,
        title: "L’aire",
        text: "Naomi imagine un plan audacieux. De nuit, Ruth descend à l’aire, se couche aux pieds de Boaz et lui demande d’étendre son aile sur elle, car il a droit de rachat. Boaz loue sa fidélité et l’appelle une femme vertueuse, mais un parent plus proche a la priorité. Il promet de régler l’affaire sans tarder.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Le rachat",
        text: "À la porte de Bethléhem, Boaz expose l’affaire au parent plus proche, en présence de dix anciens. Celui-ci veut bien le champ, mais non le devoir d’épouser Ruth et de relever le nom du défunt. Boaz prend les deux sur lui. Ruth a un fils, Obed, et les femmes de Bethléhem disent qu’un fils est né à Naomi.",
      },
    ],
    themes: [
      {
        title: "Un amour fidèle",
        text: "Le mot hébreu hésed, souvent rendu par bonté, est la clé du livre. Naomi demande la bonté de Dieu pour ses belles-filles (1.8), et Boaz loue Ruth parce que son dernier trait de bonté surpasse encore le premier (3.10). La fidélité de Dieu agit à travers la fidélité de gens ordinaires.",
      },
      {
        title: "Le droit de rachat",
        text: "Celui qui avait droit de rachat était un parent qui venait au secours d’un proche appauvri, en rachetant une terre ou en conservant le nom de famille (Lévitique 25.25 ; compare Deutéronome 25.5-10). Boaz fait librement plus que ce qu’il doit. Il paie le prix, pour que deux veuves aient de nouveau un avenir.",
      },
      {
        title: "La conduite cachée de Dieu",
        text: "Dans Ruth, Dieu n’intervient nulle part de façon spectaculaire. Ni miracles ni visions, seulement une moisson, un champ et une conversation à la porte de la ville. Pourtant le livre dit que l’Éternel a visité son peuple (1.6) et donné un fils à Ruth (4.13). Derrière l’ordinaire apparaît un dessein qui aboutit à David.",
      },
    ],
    passages: [
      {
        ref: "Ruth 1:16-17",
        chapter: 1,
        title: "Ton peuple sera mon peuple",
        text: "La promesse de Ruth à Naomi, l’une des promesses de fidélité les plus connues de la Bible.",
      },
      {
        ref: "Ruth 2",
        chapter: 2,
        title: "Glaner dans le champ",
        text: "Ruth rencontre Boaz, qui la protège et fait laisser pour elle du grain supplémentaire.",
      },
      {
        ref: "Ruth 3:9",
        chapter: 3,
        title: "Étends ton aile",
        text: "La demande de Ruth à Boaz sur l’aire, avec la même image des ailes que dans la bénédiction de Boaz en 2.12.",
      },
      {
        ref: "Ruth 4:1-12",
        chapter: 4,
        title: "L’affaire à la porte",
        text: "Boaz règle le rachat devant témoins, et les anciens bénissent le mariage.",
      },
      {
        ref: "Ruth 4:17-22",
        chapter: 4,
        title: "La famille de David",
        text: "Le livre se termine par une généalogie de Pérets à David.",
      },
    ],
    inScripture: [
      "Dans nos Bibles, Ruth se place entre les Juges et Samuel, et c’est aussi sa place par le contenu : il relie le temps sombre des juges à la venue du roi David. Dans beaucoup d’éditions de la Bible hébraïque, il figure parmi les Écrits, juste après les Proverbes, qui se terminent par un poème à la louange de la femme vertueuse. Boaz appelle Ruth par ce même mot, une femme vertueuse (3.11).",
      "Matthieu nomme Ruth dans la généalogie de Jésus (Matthieu 1.5), à côté d’autres femmes étrangères à Israël. On voit ainsi très tôt que le Messie vient aussi pour les nations. Boaz, qui paie le prix pour racheter ce qui était perdu, est l’une des plus belles préfigurations du Rédempteur qui paraît pleinement en Christ.",
    ],
    readingTip:
      "Lis Ruth d’un trait ; il faut un quart d’heure. Relis-le ensuite chapitre par chapitre en notant les lieux : Moab, la route, le champ, l’aire, la porte. Remarque aussi les souhaits de bénédiction qui reviennent à presque chaque rencontre. Lis enfin Juges 19, qui commence aussi à Bethléhem : tu verras combien les choses se passent ici autrement.",
    related: [
      { slug: "richteren", reason: "La même époque, mais vue du côté sombre." },
      { slug: "1-samuel", reason: "La lignée qui commence avec Obed se poursuit jusqu’à David, oint à Bethléhem." },
      { slug: "mattheus", reason: "La généalogie de Jésus, où figurent Boaz et Ruth." },
    ],
  },
  {
    slug: "1-samuel",
    aboutAnswer:
      "1 Samuel raconte le passage du temps des juges à la royauté en Israël. Il parle du prophète Samuel, de Saül, le premier roi, rejeté pour sa désobéissance, et du jeune David qui reçoit l’onction et doit fuir.",
    author: {
      answer:
        "1 Samuel est anonyme. La tradition juive dit que Samuel en a écrit le début et que les prophètes Nathan et Gad ont achevé l’ouvrage, en s’appuyant sur 1 Chroniques 29.29.",
      detail:
        "Samuel ne peut avoir écrit tout le livre lui-même : sa mort est déjà signalée en 25.1. La remarque que Tsiklag appartient aux rois de Juda jusqu’à ce jour (27.6) suppose que Juda avait déjà ses propres rois, donc après la division du royaume. Dans la Bible hébraïque, 1 et 2 Samuel forment un seul livre ; la division vient de la traduction grecque. Les chercheurs modernes y voient une composition de récits plus anciens, comme un récit sur l’arche et un récit sur la montée de David.",
    },
    date: {
      answer:
        "Les événements se situent à peu près entre 1100 et 1010 avant Jésus-Christ. Les commentateurs conservateurs font prendre forme au livre peu après la division du royaume (vers 930) ; beaucoup de critiques pensent à une rédaction finale au 7e ou au 6e siècle.",
      detail:
        "Israël était alors menacé par les Philistins, qui dominaient la plaine côtière et gardaient pour eux le travail du fer (13.19-22). Le sanctuaire était à Silo, auprès de l’arche, jusqu’à ce qu’elle fût perdue au combat. La demande d’un roi ne tombait donc pas du ciel : le peuple voulait un chef qui marche à sa tête au combat (8.20). La question du livre est de savoir si ce roi reconnaîtra la royauté de Dieu ou la remplacera.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Samuel",
        text: "Anne, stérile et humiliée, prie à Silo pour avoir un fils et le consacre à l’Éternel. Son cantique célèbre le Dieu qui élève les humbles. Le jeune Samuel entend la nuit la voix de Dieu, tandis que la maison d’Éli périt à cause des péchés de ses fils. L’arche est prise par les Philistins, mais ne leur apporte que des malheurs. À Ében-Ézer, Samuel confesse : « Jusqu’ici l’Éternel nous a secourus » (7.12).",
      },
      {
        range: "8-15",
        chapter: 8,
        title: "Saül",
        text: "Les anciens demandent un roi, et Dieu dit à Samuel que ce n’est pas lui que le peuple rejette, mais Dieu comme roi (8.7). Il leur donne pourtant un roi. Saül, grand et beau, reçoit l’onction en secret et délivre Jabès en Galaad. Mais à Guilgal il offre lui-même le sacrifice parce que Samuel tarde, et après la bataille contre Amalek il épargne ce qui devait être détruit. Dieu le rejette comme roi.",
      },
      {
        range: "16-20",
        chapter: 16,
        title: "David reçoit l’onction",
        text: "À Bethléhem, Samuel oint le plus jeune fils d’Isaï, le berger que personne n’avait compté. David arrive à la cour comme joueur de harpe auprès de Saül tourmenté et abat Goliath au nom de l’Éternel des armées. Le peuple l’acclame, Saül devient jaloux et cherche à le tuer. Jonathan, l’héritier du trône, conclut avec David une alliance d’amitié et l’avertit par des flèches dans les champs qu’il doit fuir.",
      },
      {
        range: "21-31",
        chapter: 21,
        title: "David en fuite",
        text: "David vit des années en fugitif, d’abord dans la caverne d’Adullam avec une troupe de rejetés, plus tard même chez les Philistins. Deux fois il tient Saül en son pouvoir et l’épargne, parce qu’il ne veut pas porter la main sur l’oint de l’Éternel. Abigaïl le retient de verser le sang. Saül, à bout, consulte une femme qui évoque les morts à En-Dor, et tombe avec ses fils à Guilboa.",
      },
    ],
    themes: [
      {
        title: "Dieu regarde au coeur",
        text: "Dans ce livre, la royauté ne tient ni à l’apparence ni à la force. Saül dépasse tout le monde de la tête (9.2), mais lors de l’onction de David, Dieu dit que l’homme regarde à ce qui frappe les yeux, et que l’Éternel regarde au coeur (16.7). Des personnes petites et inattendues deviennent ainsi les personnages principaux : Anne, Samuel, David.",
      },
      {
        title: "Obéir vaut mieux que sacrifier",
        text: "Saül ne perd pas la royauté par manque de religion, mais par une obéissance à la carte. Il offre des sacrifices, mais ne fait pas ce que Dieu a dit. La réponse de Samuel est tranchante : « l’obéissance vaut mieux que les sacrifices » (15.22). La piété extérieure ne remplace pas un coeur qui écoute.",
      },
      {
        title: "Le Roi qui est Dieu et le roi d’Israël",
        text: "Demander un roi, c’est rejeter Dieu comme roi (8.7), et pourtant Dieu met la royauté au service de son dessein. Anne prophétise déjà au sujet de l’oint de Dieu (2.10), avant même qu’Israël ait un roi. Dans ce livre, un roi ne règne bien que s’il se courbe lui-même devant Dieu.",
      },
    ],
    passages: [
      {
        ref: "1 Samuel 1-2",
        chapter: 1,
        title: "La prière et le cantique d’Anne",
        text: "Une femme sans enfant répand son âme devant Dieu et chante plus tard le Dieu qui de la poussière retire le pauvre.",
      },
      {
        ref: "1 Samuel 3",
        chapter: 3,
        title: "L’appel de Samuel",
        text: "« Parle, car ton serviteur écoute » : un jeune garçon apprend dans la nuit à reconnaître la voix de Dieu.",
      },
      {
        ref: "1 Samuel 8",
        chapter: 8,
        title: "Le peuple veut un roi",
        text: "La demande d’un roi comme en ont toutes les nations, et l’avertissement de Samuel sur ce que cela coûtera.",
      },
      {
        ref: "1 Samuel 16",
        chapter: 16,
        title: "L’onction de David",
        text: "Le plus jeune fils est tiré d’auprès des brebis, et c’est justement lui que Dieu choisit.",
      },
      {
        ref: "1 Samuel 17",
        chapter: 17,
        title: "David et Goliath",
        text: "Un jeune berger avec une fronde face à un géant cuirassé, au nom du Dieu que Goliath avait insulté.",
      },
      {
        ref: "1 Samuel 24",
        chapter: 24,
        title: "David épargne Saül",
        text: "Dans une caverne près d’En-Guédi, David coupe seulement le pan du manteau de Saül, et même cela pèse sur sa conscience.",
      },
    ],
    inScripture: [
      "1 Samuel relie le temps des juges à celui des rois. Samuel est le dernier juge et le premier d’une longue lignée de prophètes qui interpellent les rois. Plusieurs psaumes se rattachent d’après leur titre à cette période, comme les Psaumes 34, 52, 54, 56, 57 et 59, du temps où David était en fuite.",
      "Dans le Nouveau Testament, le cantique d’Anne résonne dans celui de Marie (Luc 1.46-55) : toutes deux chantent le Dieu qui renverse les puissants et élève les humbles. Jésus s’appuie sur David, qui dans le besoin mangea les pains de proposition (Marc 2.25-26). Paul résume cette histoire avec la parole de Dieu qui a trouvé en David un homme selon son coeur (Actes 13.22). David, l’oint de Bethléhem, annonce le grand Fils de David.",
    ],
    readingTip:
      "Lis 1 Samuel comme trois vies qui s’entremêlent : Samuel, Saül et David. Note pour chacun comment il se comporte envers la parole de Dieu. Le livre se lit comme un roman, prends donc de grandes portions, par exemple les chapitres 16 à 20 d’un coup. Lis les psaumes du temps de la fuite de David à côté des chapitres correspondants.",
    related: [
      { slug: "richteren", reason: "Le chaos sans roi dont le peuple veut sortir en 1 Samuel." },
      { slug: "2-samuel", reason: "La suite : David devient roi de Juda, puis de tout Israël." },
      { slug: "psalmen", reason: "Des chants que David, d’après leurs titres, a écrits lorsqu’il était en fuite." },
    ],
  },
  {
    slug: "2-samuel",
    aboutAnswer:
      "2 Samuel traite de la royauté de David : comment il devient roi de tout Israël, comment Dieu promet que sa maison subsistera toujours, et comment son péché avec Bath-Schéba apporte le malheur sur sa famille et son royaume.",
    author: {
      answer:
        "2 Samuel est anonyme et forme dans la Bible hébraïque un seul ensemble avec 1 Samuel. La tradition juive nomme les prophètes Nathan et Gad comme auteurs de cette partie, Samuel étant alors déjà mort.",
      detail:
        "D’après 1 Chroniques 29.29, l’histoire de David a été écrite dans les livres de Samuel, de Nathan et de Gad. Nathan joue aussi un rôle de premier plan aux chapitres 7 et 12. Le récit sur la famille de David et la succession au trône (chapitres 9-20, qui continue en 1 Rois 1-2) frappe par sa franchise et ses détails ; beaucoup de chercheurs le tiennent pour très ancien, peut-être du temps de Salomon. Les critiques datent souvent plus tard la forme finale du livre.",
    },
    date: {
      answer:
        "Le livre décrit le règne de David, environ de 1010 à 970 avant Jésus-Christ. Selon beaucoup, il a été composé peu après à partir de sources du temps de David lui-même ; les critiques pensent à une forme finale au 7e ou au 6e siècle.",
      detail:
        "David régna quarante ans : sept ans et six mois à Hébron sur Juda, et trente-trois ans à Jérusalem sur tout Israël (5.4-5). Durant ce temps, Israël passa d’un lien lâche entre tribus à un royaume doté d’une capitale, d’une armée permanente et d’une cour. Les grands empires d’Égypte et de Mésopotamie étaient alors faibles, ce qui laissait de la place à de plus petits États. Les premiers lecteurs apprenaient par ce livre qui était David et pourquoi la promesse de Dieu à sa maison pesait si lourd.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "L’ascension",
        text: "David pleure Saül et Jonathan dans une complainte poignante. Il devient d’abord roi de Juda à Hébron, tandis que la maison de Saül lui résiste encore des années. Après la mort d’Abner et d’Isch-Boscheth, toutes les tribus l’oignent roi. Il prend Jérusalem aux Jébusiens et y fait monter l’arche, dansant de toute sa force. Alors qu’il veut bâtir une maison à Dieu, Dieu promet à David une maison : une royauté sans fin.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Bath-Schéba",
        text: "Au sommet de sa puissance, David reste à Jérusalem tandis que l’armée part au combat. Il prend Bath-Schéba, femme d’Urie, et quand elle se révèle enceinte, il fait en sorte qu’Urie tombe à la guerre. Nathan raconte la parabole d’un riche qui enlève l’unique petite brebis d’un pauvre. La colère de David s’enflamme, puis il apprend que cet homme, c’est lui. Il avoue et reçoit le pardon, mais l’enfant meurt.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "Les conséquences",
        text: "L’épée ne s’éloignera plus de la maison de David (12.10). Amnon viole sa demi-soeur Tamar, et Absalom se venge deux ans plus tard. Après l’exil et une demi-réconciliation, Absalom gagne le coeur du peuple et se fait proclamer roi. David fuit pieds nus par la montagne des Oliviers. Au combat, la tête d’Absalom se prend dans un chêne et il est tué. David revient, mais une nouvelle révolte éclate.",
      },
      {
        range: "21-24",
        chapter: 21,
        title: "Appendice",
        text: "Les derniers chapitres ne sont pas une suite mais un recueil : une famine à cause du sang versé par Saül chez les Gabaonites, des guerres contre les Philistins, un cantique de David presque identique au Psaume 18, ses dernières paroles et la liste de ses vaillants hommes. Le livre se termine par un dénombrement, une plaie et un autel sur l’aire d’Aravna, à l’endroit où s’élèvera plus tard le temple.",
      },
    ],
    themes: [
      {
        title: "L’alliance de Dieu avec David",
        text: "Le chapitre 7 est le coeur théologique des livres de Samuel. Dieu promet à David un descendant pour qui il sera un père, et un trône affermi pour toujours (7.12-16). Cette promesse demeure même quand David et ses fils échouent, et devient l’ancre de l’espérance du Messie.",
      },
      {
        title: "Péché, confession et conséquences",
        text: "David pèche gravement, mais confesse profondément : « J’ai péché contre l’Éternel » (12.13). Dieu pardonne, mais n’ôte pas les conséquences. Le livre montre avec une franchise douloureuse comment le péché se propage dans une famille, du père aux fils. Le Psaume 51, d’après son titre, donne la prière de David à propos de cette histoire.",
      },
      {
        title: "La grâce à la cour",
        text: "Entre les guerres se trouvent des scènes d’une bonté inattendue. David cherche quelqu’un de la maison de Saül pour lui témoigner de la bonté à cause de Jonathan, et fait désormais manger à sa table Mephiboscheth, le perclus (chapitre 9). Il épargne Schimeï, qui l’avait maudit. Le roi montre ainsi quelque chose de la grâce de Dieu lui-même.",
      },
    ],
    passages: [
      {
        ref: "2 Samuel 1:17-27",
        chapter: 1,
        title: "Comment des héros sont-ils tombés",
        text: "La complainte de David sur Saül et Jonathan, l’un des poèmes les plus anciens et les plus émouvants de la Bible.",
      },
      {
        ref: "2 Samuel 6",
        chapter: 6,
        title: "L’arche vers Jérusalem",
        text: "Uzza meurt pour avoir touché l’arche, et plus tard David danse de toute sa force devant l’Éternel.",
      },
      {
        ref: "2 Samuel 7",
        chapter: 7,
        title: "L’alliance avec David",
        text: "Dieu promet à David une maison et une royauté sans fin ; David répond par une prière émerveillée.",
      },
      {
        ref: "2 Samuel 11-12",
        chapter: 11,
        title: "David, Bath-Schéba et Nathan",
        text: "Un adultère, un meurtre caché et le prophète qui regarde le roi en face : « Tu es cet homme-là » (12.7).",
      },
      {
        ref: "2 Samuel 18",
        chapter: 18,
        title: "La mort d’Absalom",
        text: "Une victoire qui a le goût d’une défaite : David pleure son fils rebelle.",
      },
      {
        ref: "2 Samuel 24",
        chapter: 24,
        title: "L’aire d’Aravna",
        text: "Après la plaie, David achète un terrain pour un autel, car il ne veut pas offrir à l’Éternel un sacrifice qui ne lui coûte rien.",
      },
    ],
    inScripture: [
      "La promesse du chapitre 7 traverse le reste de la Bible comme un fil. Les livres des Rois et des Chroniques mesurent chaque roi de Juda à son père David. Les Psaumes 89 et 132 chantent l’alliance, et des prophètes comme Ésaïe et Jérémie promettent un nouveau rejeton de la maison de David (Ésaïe 11.1 ; Jérémie 23.5).",
      "Le Nouveau Testament s’ouvre sur Jésus, fils de David (Matthieu 1.1), et l’ange promet à Marie que son Fils recevra le trône de David, son père (Luc 1.32-33). Hébreux 1.5 applique à Christ les paroles de 7.14. L’Église voit ainsi en David à la fois un exemple et un avertissement : un roi selon le coeur de Dieu, qui avait lui-même besoin d’un meilleur Roi.",
    ],
    readingTip:
      "Lis 2 Samuel en deux parties : les chapitres 1-10 sur l’ascension de David et les chapitres 11-20 sur les conséquences de son péché. Remarque comment le malheur dans sa famille reflète ce qu’il a fait lui-même. Avec le chapitre 12, lis le Psaume 51, et avec le chapitre 15 le Psaume 3, qui d’après son titre concerne la fuite de David devant Absalom. Ne saute pas les chapitres 21-24 : on y trouve la grande prière de reconnaissance du chapitre 22.",
    related: [
      { slug: "1-samuel", reason: "Le début de l’histoire de David : l’onction, Goliath et des années de fuite." },
      { slug: "1-kronieken", reason: "Le même règne de David, raconté sous l’angle du temple et du culte." },
      { slug: "psalmen", reason: "Les Psaumes 51 et 3 se rattachent d’après leur titre à ces chapitres." },
    ],
  },
];
