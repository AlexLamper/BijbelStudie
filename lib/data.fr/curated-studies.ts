import { studyPhotoFor } from '../studyPhotos'

export type StudyType = 'Gedeelte' | 'Persoon' | 'Onderwerp' | 'Boek'

/** Which commentary the "type uitleg" setting resolves to. */
export type StudyDepth = 'kort' | 'diep'

/** Cadence the enrollment schedules reminders on. */
export type StudyRhythm =
  | 'dagelijks'
  | 'drie-per-week'
  | 'wekelijks'
  /** Specific weekdays, listed in StudyEnrollment.reminderDays. */
  | 'eigen'
  /** No rhythm and no reminders. */
  | 'vrij'

export interface Lesson {
  day: number
  title: string
  book: string
  chapter: number
  verseRange?: string
  /**
   * The lesson's open question.
   *
   * LEGACY and PERMANENT. `/api/v1/studies` returns `curatedStudies` verbatim
   * and the shipped Flutter binary renders this field, so it can never be
   * renamed or removed - only added to. The study flow uses it as the fallback
   * reflection question when no authored one exists.
   */
  focus: string
  /** Shown as "±12 min" on the detail page. Defaults to 12. */
  estimatedMinutes?: number
}

export interface CuratedStudy {
  id: string
  type: StudyType
  title: string
  description: string
  durationLabel: string
  startBook: string
  startChapter: number
  startVersion: string
  /**
   * Card banner: the study's cover photo from `lib/studyPhotos.ts`
   * (`/images/study-photos/p-<id>.webp`), or '' when it has none.
   *
   * LEGACY and PERMANENT field: `/api/v1/studies` returns it absolutised to
   * the shipped Flutter binary, which renders rasters via `Image.network` and
   * paints its own banner when the value is empty or the request fails.
   */
  image: string
  lessons: Lesson[]

  // --- Study detail / onboarding page. Optional in the type, but every
  // authored study carries `about` and `outcomes`: they are most of the text a
  // search engine sees on /studies/[id]. Generated book studies
  // (lib/bookStudies.ts) go without - their pages are noindex.
  /** "Waar gaat deze studie over?" - one paragraph per entry. */
  about?: string[]
  /** "Wat ga je leren?" - 3 to 5 bullets. */
  outcomes?: string[]
  /** Preselected on the onboarding form; the user can still change it. */
  suggestedRhythm?: StudyRhythm
  suggestedDepth?: StudyDepth
}

/** A study's cover photo path, or '' so the client paints its own banner. */
const photo = (id: string): string => studyPhotoFor(id)?.src ?? ''

export const curatedStudies: CuratedStudy[] = [
  {
    id: 'opstanding',
    type: 'Gedeelte',
    title: "La résurrection de Jésus",
    description: "Comment le tombeau vide a changé le monde pour toujours : du désespoir à l’espérance.",
    durationLabel: "3 leçons",
    startBook: 'Johannes',
    startChapter: 20,
    startVersion: 'statenvertaling',
    image: photo('opstanding'),
    about: [
      "Le premier jour de la semaine, Marie de Magdala se rend au tombeau alors qu’il fait encore obscur, et le trouve vide. Jean raconte la suite sans rien lisser : la confusion, les larmes, une porte fermée et un disciple qui refuse de croire ce qu’il n’a pas vu.",
      "Cette étude suit trois moments : le matin près du tombeau, les soirs où Jésus se tient au milieu de ses disciples et le discours de Pierre à la Pentecôte, où la résurrection devient le fondement de la foi de l’Église. Tu verras comment un événement dans un jardin près de Jérusalem est devenu le cœur de la foi chrétienne.",
    ],
    outcomes: [
      "Tu connais les récits du tombeau vide et des apparitions en Jean 20",
      "Tu comprends pourquoi la confession de Thomas, « Mon Seigneur et mon Dieu ! », est un sommet de l’évangile",
      "Tu vois comment Pierre relie la résurrection au Psaume 16 et à la promesse faite à David",
      "Tu peux expliquer ce que la résurrection signifie pour le doute, l’espérance et le témoignage",
    ],
    lessons: [
      { day: 1, title: "Le tombeau vide", book: 'Johannes', chapter: 20, verseRange: '1-18', focus: "Qu’ont trouvé les femmes en arrivant au tombeau ?" },
      { day: 2, title: "« Mon Seigneur et mon Dieu »", book: 'Johannes', chapter: 20, verseRange: '19-31', focus: "Où te reconnais-tu dans Thomas ?" },
      { day: 3, title: "Le sens pour l’Église", book: 'Handelingen', chapter: 2, verseRange: '22-36', focus: "Quelles paroles de David Pierre reprend-il dans son discours ?" },
    ],
  },
  {
    id: 'abraham',
    type: 'Persoon',
    title: "La foi d’Abraham",
    description: "D’Ur au pays promis : se fier à la parole de Dieu au cœur de l’impossible.",
    durationLabel: "8 leçons",
    startBook: 'Genesis',
    startChapter: 12,
    startVersion: 'statenvertaling',
    image: photo('abraham'),
    about: [
      "Dieu appelle Abram à quitter son pays et sa famille pour un pays qu’il lui montrera. Abram part sans savoir où il va. Suit une vie à attendre une promesse qui paraît chaque année plus impossible : un fils, un peuple, un pays, pour un homme sans enfants et une femme qui a passé l’âge d’en avoir.",
      "Tu suis Abraham de Genèse 12 à 22 : l’alliance dans la nuit, le nouveau nom, la visite à Mamré, la naissance d’Isaac et la plus rude épreuve, sur le mont Morija. Puis tu lis comment Hébreux et Jacques reviennent sur sa foi, et comment chez lui la foi et les actes vont ensemble.",
    ],
    outcomes: [
      "Tu connais les grands moments de la vie d’Abraham, de son appel à Morija",
      "Tu comprends ce qu’est une alliance et comment Dieu l’a conclue avec Abraham",
      "Tu vois comment le sacrifice d’Isaac annonce Christ",
      "Tu peux expliquer comment Hébreux 11 et Jacques 2 décrivent la foi d’Abraham",
    ],
    lessons: [
      { day: 1, title: "L’appel à quitter Ur", book: 'Genesis', chapter: 12, verseRange: '1-9', focus: "Qu’est-ce qu’Abram a dû laisser quand Dieu l’a appelé ?" },
      { day: 2, title: "L’alliance dans la nuit", book: 'Genesis', chapter: 15, verseRange: '1-21', focus: "Que promet Dieu à Abram dans ce chapitre ?" },
      { day: 3, title: "Abram devient Abraham", book: 'Genesis', chapter: 17, verseRange: '1-22', focus: "Quel nouveau nom Dieu donne-t-il à Abram ?" },
      { day: 4, title: "La promesse d’un fils", book: 'Genesis', chapter: 18, verseRange: '1-15', focus: "Comment réagit Sara en apprenant qu’elle aura un fils ?" },
      { day: 5, title: "La naissance d’Isaac", book: 'Genesis', chapter: 21, verseRange: '1-21', focus: "Quand as-tu constaté que Dieu fait ce qu’il promet ?" },
      { day: 6, title: "L’épreuve de Morija", book: 'Genesis', chapter: 22, verseRange: '1-19', focus: "Que fait Abraham quand Dieu lui demande quelque chose de très difficile ?" },
      { day: 7, title: "La foi d’Abraham dans le Nouveau Testament", book: 'Hebreeën', chapter: 11, verseRange: '8-19', focus: "Selon ce passage, qu’a fait Abraham parce qu’il croyait Dieu ?" },
      { day: 8, title: "La foi et les œuvres", book: 'Jakobus', chapter: 2, verseRange: '20-26', focus: "Où voit-on dans ta vie que tu crois ?" },
    ],
  },
  {
    id: 'mozes',
    type: 'Persoon',
    title: "La vie de Moïse",
    description: "De l’esclavage à la liberté : le plan de Dieu à travers un homme brisé mais obéissant.",
    durationLabel: "10 leçons",
    startBook: 'Exodus',
    startChapter: 2,
    startVersion: 'statenvertaling',
    image: photo('mozes'),
    about: [
      "Moïse commence sa vie dans une caisse de jonc sur le Nil et la termine sur le mont Nebo, face à un pays où il n’entrera pas. Entre les deux, une vie pleine de contrastes : un prince d’Égypte qui doit fuir, un berger qui rencontre Dieu dans un buisson en feu, un chef qui conduit quarante ans dans le désert un peuple qui murmure.",
      "En dix leçons, tu le suis de sa naissance à sa mort : le passage de la mer Rouge, la manne, les dix commandements, les espions, l’eau du rocher et le grand commandement du Deutéronome 6. La dernière leçon montre comment Hébreux 11 revient sur ses choix.",
    ],
    outcomes: [
      "Tu connais les grandes lignes de la vie de Moïse, de l’Égypte au mont Nebo",
      "Tu comprends ce que dit de Dieu le nom qu’il révèle en Exode 3",
      "Tu vois comment les dix commandements et le grand commandement sont liés",
      "Tu peux expliquer pourquoi Moïse n’a pas pu entrer dans le pays promis",
    ],
    lessons: [
      { day: 1, title: "Naissance et fuite", book: 'Exodus', chapter: 2, verseRange: '1-25', focus: "Comment le bébé Moïse est-il sauvé ?" },
      { day: 2, title: "Le buisson ardent", book: 'Exodus', chapter: 3, verseRange: '1-22', focus: "Quel nom Dieu se donne-t-il devant Moïse ?" },
      { day: 3, title: "La mer Rouge", book: 'Exodus', chapter: 14, verseRange: '1-31', focus: "Que fait Dieu pour son peuple à la mer Rouge ?" },
      { day: 4, title: "La manne au désert", book: 'Exodus', chapter: 16, verseRange: '1-35', focus: "Comment Dieu prend-il soin de son peuple au désert ?" },
      { day: 5, title: "Les dix commandements", book: 'Exodus', chapter: 20, verseRange: '1-17', focus: "Quel commandement trouves-tu le plus difficile à garder ?" },
      { day: 6, title: "Les espions", book: 'Numeri', chapter: 13, verseRange: '25-33', focus: "Que voient Caleb et Josué autrement que les autres espions ?" },
      { day: 7, title: "L’eau du rocher", book: 'Numeri', chapter: 20, verseRange: '1-13', focus: "Qu’est-ce que Moïse fait autrement que Dieu ne le lui avait dit ?" },
      { day: 8, title: "Le grand commandement", book: 'Deuteronomium', chapter: 6, verseRange: '1-25', focus: "Que signifie pour toi aimer Dieu de tout ton cœur ?" },
      { day: 9, title: "La mort de Moïse", book: 'Deuteronomium', chapter: 34, verseRange: '1-12', focus: "Que Dieu fait-il voir à Moïse avant sa mort ?" },
      { day: 10, title: "La foi de Moïse dans le Nouveau Testament", book: 'Hebreeën', chapter: 11, verseRange: '23-29', focus: "Quel choix de Moïse trouves-tu le plus courageux ?" },
    ],
  },
  {
    id: 'geloof-in-storm',
    type: 'Gedeelte',
    title: "La foi dans la tempête",
    description: "Pierre sur l’eau : qu’apprend-on sur la confiance en Jésus quand tout vacille ?",
    durationLabel: "4 leçons",
    startBook: 'Mattheüs',
    startChapter: 14,
    startVersion: 'statenvertaling',
    image: photo('geloof-in-storm'),
    about: [
      "En pleine nuit, le vent contraire, Pierre voit Jésus venir vers la barque en marchant sur l’eau. Il sort, fait quelques pas, et commence à enfoncer dès qu’il voit le vent au lieu de Jésus. C’est l’un des récits les plus sincères sur la foi dans la Bible : courageuse et chancelante à la fois.",
      "Cette étude place ce récit à côté de trois autres passages : la tempête que Jésus apaise d’un mot, le Psaume 46 sur Dieu, notre refuge quand la terre tremble, et la lettre où Paul, prisonnier, parle de la paix qui surpasse toute intelligence. Quatre leçons sur la confiance quand tout vacille autour de toi.",
    ],
    outcomes: [
      "Tu connais les récits de Pierre sur l’eau et de la tempête apaisée",
      "Tu comprends ce que ces récits montrent de qui est Jésus",
      "Tu apprends à lire le Psaume 46 comme une prière pour les temps incertains",
      "Tu peux appliquer à tes soucis ce que Paul écrit en Philippiens 4",
    ],
    lessons: [
      { day: 1, title: "Pierre sur l’eau", book: 'Mattheüs', chapter: 14, verseRange: '22-36', focus: "Quand Pierre commence-t-il à enfoncer ?" },
      { day: 2, title: "Jésus apaise la tempête", book: 'Markus', chapter: 4, verseRange: '35-41', focus: "Quelle tempête de ta vie voudrais-tu remettre à Jésus ?" },
      { day: 3, title: "Dieu, notre refuge", book: 'Psalmen', chapter: 46, verseRange: '1-11', focus: "Quelle image de Dieu dans ce psaume te parle le plus ?" },
      { day: 4, title: "La paix en toutes circonstances", book: 'Filippenzen', chapter: 4, verseRange: '4-13', focus: "Quel souci veux-tu dire à Dieu aujourd’hui ?" },
    ],
  },
  {
    id: 'noach',
    type: 'Persoon',
    title: "Noé, foi et obéissance",
    description: "Un homme qui a cru Dieu et obéi quand personne d’autre ne le faisait.",
    durationLabel: "5 leçons",
    startBook: 'Genesis',
    startChapter: 6,
    startVersion: 'statenvertaling',
    image: photo('noach'),
    about: [
      "La terre est pleine de violence, dit la Genèse, et Dieu se repent d’avoir fait l’homme. Mais Noé trouve grâce à ses yeux. Il reçoit un ordre qui a dû paraître incompréhensible à tous : construire une arche, pour un déluge que personne n’a encore vu.",
      "Tu lis Genèse 6 à 9 en quatre leçons : l’ordre, le déluge, le retour sur la terre ferme et l’alliance avec l’arc-en-ciel pour signe. La cinquième leçon suit Pierre, qui relie l’arche au baptême et au salut par Christ.",
    ],
    outcomes: [
      "Tu connais le récit de Noé et du déluge en Genèse 6 à 9",
      "Tu comprends ce que veut dire la grâce dans un récit de jugement",
      "Tu sais en quoi consiste l’alliance avec Noé et pourquoi l’arc en est le signe",
      "Tu peux expliquer comment Pierre relie l’arche au baptême",
    ],
    lessons: [
      { day: 1, title: "L’ordre de Dieu à Noé", book: 'Genesis', chapter: 6, verseRange: '1-22', focus: "Que Noé devait-il construire ?" },
      { day: 2, title: "Le déluge arrive", book: 'Genesis', chapter: 7, verseRange: '1-24', focus: "Qui est entré dans l’arche avec Noé ?" },
      { day: 3, title: "Le retour sur la terre ferme", book: 'Genesis', chapter: 8, verseRange: '1-22', focus: "Que fait Noé en sortant de l’arche ?" },
      { day: 4, title: "L’alliance de Dieu avec Noé", book: 'Genesis', chapter: 9, verseRange: '1-17', focus: "Quel est le signe de la promesse que Dieu fait à Noé ?" },
      { day: 5, title: "Noé en exemple", book: '1 Petrus', chapter: 3, verseRange: '18-22', focus: "Où vois-tu dans ta vie que Dieu sauve ?" },
    ],
  },
  {
    id: 'intocht',
    type: 'Gedeelte',
    title: "La dernière semaine de Jésus",
    description: "De l’entrée triomphale à Jérusalem jusqu’à la résurrection : la semaine qui a tout changé.",
    durationLabel: "6 leçons",
    startBook: 'Mattheüs',
    startChapter: 21,
    startVersion: 'statenvertaling',
    image: photo('intocht'),
    about: [
      "Le dimanche, une foule crie « Hosanna » quand Jésus entre à Jérusalem sur un ânon. Cinq jours plus tard, une foule réclame sa crucifixion. Matthieu raconte cette semaine plus longuement que tout autre moment de la vie de Jésus : près d’un tiers de son évangile porte sur ces quelques jours.",
      "En six leçons, tu parcours cette semaine : l’entrée, la purification du temple, le dernier repas, la nuit à Gethsémané, la crucifixion et le matin de la résurrection, qui s’achève sur l’ordre de faire de toutes les nations des disciples.",
    ],
    outcomes: [
      "Tu connais les événements de la dernière semaine de Jésus dans l’ordre de Matthieu",
      "Tu vois quelles prophéties s’accomplissent cette semaine-là",
      "Tu comprends ce que Jésus dit du pain et de la coupe lors du repas",
      "Tu peux expliquer ce que demande l’ordre final de Matthieu",
    ],
    lessons: [
      { day: 1, title: "L’entrée triomphale", book: 'Mattheüs', chapter: 21, verseRange: '1-11', focus: "Que crient les gens quand Jésus entre à Jérusalem ?" },
      { day: 2, title: "La purification du temple", book: 'Mattheüs', chapter: 21, verseRange: '12-22', focus: "Pourquoi Jésus se met-il en colère dans le temple ?" },
      { day: 3, title: "Le dernier repas", book: 'Mattheüs', chapter: 26, verseRange: '17-30', focus: "Que dit Jésus du pain et de la coupe ?" },
      { day: 4, title: "Gethsémané et la trahison", book: 'Mattheüs', chapter: 26, verseRange: '36-56', focus: "Que prie Jésus juste avant son arrestation ?" },
      { day: 5, title: "La crucifixion", book: 'Mattheüs', chapter: 27, verseRange: '27-56', focus: "Que se passe-t-il au moment où Jésus meurt ?" },
      { day: 6, title: "La résurrection et l’envoi", book: 'Mattheüs', chapter: 28, verseRange: '1-20', focus: "Quelle mission Jésus confie-t-il à ses disciples ?" },
    ],
  },
  {
    id: 'david',
    type: 'Persoon',
    title: "David, selon le cœur de Dieu",
    description: "De berger à roi : un homme tombé très bas, mais toujours revenu à Dieu.",
    durationLabel: "7 leçons",
    startBook: '1 Samuël',
    startChapter: 16,
    startVersion: 'statenvertaling',
    image: photo('david'),
    about: [
      "Samuel vient à Bethléhem oindre un nouveau roi et regarde le fils aîné d’Isaï, le plus fort. Mais l’Éternel regarde au cœur, et le choix tombe sur le plus jeune, qui garde les brebis. Ainsi commence la vie de David : berger, poète, guerrier, roi, et un homme tombé très bas.",
      "Tu lis son histoire et ses psaumes ensemble : l’onction, Goliath, le Psaume 23, la promesse d’une royauté durable, la confession du Psaume 51 et ses dernières paroles. La dernière leçon suit Paul qui, à Antioche, montre comment la promesse faite à David s’accomplit en Jésus.",
    ],
    outcomes: [
      "Tu connais les grands moments de la vie de David",
      "Tu comprends la promesse de 2 Samuel 7 et pourquoi elle désigne Jésus",
      "Tu apprends du Psaume 51 à confesser ta faute avec sincérité",
      "Tu peux expliquer pourquoi David est appelé un homme selon le cœur de Dieu",
    ],
    lessons: [
      { day: 1, title: "L’onction de David", book: '1 Samuël', chapter: 16, verseRange: '1-13', focus: "Que regarde Dieu quand il choisit quelqu’un ?" },
      { day: 2, title: "David et Goliath", book: '1 Samuël', chapter: 17, verseRange: '32-58', focus: "Pourquoi David ose-t-il combattre Goliath ?" },
      { day: 3, title: "L’Éternel est mon berger", book: 'Psalmen', chapter: 23, verseRange: '1-6', focus: "Quel verset de ce psaume veux-tu retenir cette semaine ?" },
      { day: 4, title: "L’alliance de Dieu avec David", book: '2 Samuël', chapter: 7, verseRange: '1-17', focus: "Que promet Dieu à David ?" },
      { day: 5, title: "La confession après la faute", book: 'Psalmen', chapter: 51, verseRange: '1-19', focus: "Que demande David à Dieu dans ce psaume ?" },
      { day: 6, title: "Les dernières paroles de David", book: '2 Samuël', chapter: 23, verseRange: '1-7', focus: "Comment David parle-t-il de Dieu à la fin de sa vie ?" },
      { day: 7, title: "David et Jésus", book: 'Handelingen', chapter: 13, verseRange: '22-39', focus: "Selon Paul, qui est le descendant promis à David ?" },
    ],
  },
  {
    id: 'bergrede',
    type: 'Onderwerp',
    title: "Le Sermon sur la montagne",
    description: "En trois chapitres, Jésus montre à quoi ressemble le royaume de Dieu dans la vie quotidienne.",
    durationLabel: "6 leçons",
    startBook: 'Mattheüs',
    startChapter: 5,
    startVersion: 'statenvertaling',
    image: photo('bergrede'),
    about: [
      "Jésus monte sur la montagne, s’assied et se met à enseigner ses disciples. Ce qui suit, en Matthieu 5 à 7, est son discours le plus connu : les béatitudes, le sel et la lumière, le Notre Père, les oiseaux du ciel et la maison sur le roc.",
      "En six leçons, tu lis le Sermon sur la montagne en entier : ceux que Jésus dit heureux, comment il accomplit la loi, la prière et le jeûne dans le secret, les soucis du lendemain, le jugement des autres et la différence entre bâtir sur le sable et sur le roc. Ce n’est pas une liste de règles à cocher, mais le portrait de la vie dans le royaume de Dieu.",
    ],
    outcomes: [
      "Tu connais le plan et les grands thèmes de Matthieu 5 à 7",
      "Tu comprends ce que Jésus veut dire quand il vient accomplir la loi",
      "Tu apprends à lire le Notre Père comme un modèle pour ta prière",
      "Tu peux appliquer ce que Jésus dit des soucis, du jugement et du fondement de ta vie",
    ],
    lessons: [
      { day: 1, title: "Les béatitudes", book: 'Mattheüs', chapter: 5, verseRange: '1-12', focus: "Quelle béatitude te touche le plus ?" },
      { day: 2, title: "Le sel, la lumière et la loi", book: 'Mattheüs', chapter: 5, verseRange: '13-48', focus: "Comment peux-tu être sel et lumière cette semaine ?" },
      { day: 3, title: "Prière, jeûne et aumône", book: 'Mattheüs', chapter: 6, verseRange: '1-18', focus: "Que dit Jésus de la prière dans ce passage ?" },
      { day: 4, title: "Pas de soucis pour demain", book: 'Mattheüs', chapter: 6, verseRange: '19-34', focus: "Qu’est-ce qui te préoccupe le plus en ce moment ?" },
      { day: 5, title: "Ne pas juger, mais prier", book: 'Mattheüs', chapter: 7, verseRange: '1-20', focus: "Que dit Jésus de la paille et de la poutre ?" },
      { day: 6, title: "Bâtie sur le roc", book: 'Mattheüs', chapter: 7, verseRange: '21-29', focus: "Que fait l’homme prudent que ne fait pas l’insensé ?" },
    ],
  },
  {
    id: 'paulus',
    type: 'Persoon',
    title: "Paul, apôtre des nations",
    description: "De persécuteur acharné à apôtre infatigable : la grâce de Dieu peut retourner une vie entière.",
    durationLabel: "6 leçons",
    startBook: 'Handelingen',
    startChapter: 9,
    startVersion: 'statenvertaling',
    image: photo('paulus'),
    about: [
      "Saul de Tarse part pour Damas avec des lettres afin d’arrêter les disciples de Jésus. En chemin, une lumière venant du ciel l’entoure et il entend une voix : « Saul, Saul, pourquoi me persécutes-tu ? » Le persécuteur devient l’apôtre qui porte l’Évangile bien au-delà d’Israël.",
      "Tu le suis en six leçons : sa conversion, son discours à l’Aréopage d’Athènes, deux chapitres de la lettre écrite en prison aux Philippiens, la fin de Romains 8 et sa dernière lettre à Timothée, alors que la fin approche.",
    ],
    outcomes: [
      "Tu connais le récit de la conversion de Paul",
      "Tu vois comment Paul a expliqué l’Évangile à des Grecs qui ne connaissaient pas les Écritures",
      "Tu comprends comment Paul a pu parler de joie en prison",
      "Tu peux expliquer ce que dit Romains 8 de l’amour de Dieu dont rien ne peut nous séparer",
    ],
    lessons: [
      { day: 1, title: "La conversion sur le chemin de Damas", book: 'Handelingen', chapter: 9, verseRange: '1-22', focus: "Qu’arrive-t-il à Paul sur le chemin de Damas ?" },
      { day: 2, title: "Le discours à l’Aréopage", book: 'Handelingen', chapter: 17, verseRange: '16-34', focus: "De quel autel Paul parle-t-il d’abord à Athènes ?" },
      { day: 3, title: "Christ est ma vie", book: 'Filippenzen', chapter: 1, verseRange: '1-30', focus: "Pourquoi Paul se réjouit-il, même en prison ?" },
      { day: 4, title: "Tout regardé comme une perte", book: 'Filippenzen', chapter: 3, verseRange: '1-21', focus: "Qu’est-ce qui compte pour Paul plus que tout ce qu’il avait ?" },
      { day: 5, title: "Plus que vainqueurs", book: 'Romeinen', chapter: 8, verseRange: '28-39', focus: "Selon Paul, qu’est-ce qui ne peut nous séparer de l’amour de Dieu ?" },
      { day: 6, title: "Les adieux de Paul", book: '2 Timotheüs', chapter: 4, verseRange: '1-22', focus: "Que dit Paul de sa propre vie en regardant en arrière ?" },
    ],
  },
  {
    id: 'psalmen',
    type: 'Onderwerp',
    title: "Psaumes, prier avec les mots de Dieu",
    description: "Cinq psaumes qui te mènent de la plainte à la louange : le livre de prières de la Bible.",
    durationLabel: "5 leçons",
    startBook: 'Psalmen',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('psalmen'),
    about: [
      "Les Psaumes sont cent cinquante prières et chants, écrits par David et d’autres au fil des siècles. Ils remercient et se plaignent, éclatent de joie et demandent pourquoi, et montrent que tu peux tout apporter à Dieu, même ton doute et ton chagrin.",
      "Cette étude lit cinq psaumes qui donnent à voir tout le livre : le Psaume 1 comme porte d’entrée, le Psaume 22, une plainte qui finit en louange, le Psaume 119 sur la Parole de Dieu, le Psaume 139 sur un Dieu qui te connaît entièrement et le Psaume 150 comme accord final. Sur la croix, Jésus a prié avec les mots du Psaume 22.",
    ],
    outcomes: [
      "Tu reconnais différentes sortes de psaumes, de la plainte à la louange",
      "Tu comprends pourquoi le Psaume 22 revient dans les souffrances de Jésus",
      "Tu apprends à faire des Psaumes les mots de ta prière",
      "Tu vois comment le livre des Psaumes commence et finit",
    ],
    lessons: [
      { day: 1, title: "La voie du juste", book: 'Psalmen', chapter: 1, verseRange: '1-6', focus: "À quoi le poète compare-t-il celui qui aime lire la loi de Dieu ?" },
      { day: 2, title: "Mon Dieu, pourquoi ?", book: 'Psalmen', chapter: 22, verseRange: '1-31', focus: "Qu’est-ce qui change entre le début et la fin de ce psaume ?" },
      { day: 3, title: "La Parole, une lampe", book: 'Psalmen', chapter: 119, verseRange: '1-40', focus: "Quel verset sur la parole de Dieu te parle le plus ?" },
      { day: 4, title: "Dieu me connaît entièrement", book: 'Psalmen', chapter: 139, verseRange: '1-24', focus: "Que ressens-tu à l’idée que Dieu sait tout de toi ?" },
      { day: 5, title: "Louez l’Éternel", book: 'Psalmen', chapter: 150, verseRange: '1-6', focus: "Pour quoi veux-tu louer Dieu aujourd’hui ?" },
    ],
  },
  {
    id: 'daniel',
    type: 'Boek',
    title: "Daniel, le livre entier",
    description: "Douze chapitres, douze leçons : rester fidèle en exil et entrevoir ce qui vient.",
    durationLabel: "12 leçons",
    startBook: 'Daniël',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('daniel'),
    suggestedRhythm: 'drie-per-week',
    suggestedDepth: 'diep',
    about: [
      "Encore jeune, Daniel est emmené à Babylone, la grande métropole de son temps. Il doit y vivre à la cour du roi qui a ravagé son pays, et c’est là justement qu’on voit jusqu’où va la fidélité à Dieu.",
      "Les six premiers chapitres racontent les faits : un régime, un rêve, une statue, une fournaise, une écriture sur le mur, une fosse aux lions. Les six derniers montrent ce que Daniel a vu : des visions de royaumes qui passent et d’un royaume qui demeure.",
      "Tu lis le livre chapitre par chapitre, dans l’ordre. Chaque leçon se termine par les questions du quiz sur Daniel portant sur ce chapitre précis.",
    ],
    outcomes: [
      "Tu connais le fil du livre de Daniel, de l’exil à la vision de la fin des temps",
      "Tu comprends pourquoi la première moitié raconte et la seconde fait voir",
      "Tu reconnais les quatre royaumes et ce que le livre en dit",
      "Tu sais comment Daniel priait, jeûnait et confessait, et pourquoi c’est le cœur du livre",
      "Tu peux relier les images de Daniel au Nouveau Testament",
    ],
    lessons: [
      { day: 1,  title: "À la cour de Babylone",        book: 'Daniël', chapter: 1,  verseRange: '1-21', focus: "Qu’est-ce que Daniel refuse de manger à la cour du roi ?", estimatedMinutes: 14 },
      { day: 2,  title: "Le rêve de la statue",        book: 'Daniël', chapter: 2,  verseRange: '1-49', focus: "Qu’arrive-t-il à la statue dans le rêve du roi ?", estimatedMinutes: 18 },
      { day: 3,  title: "La fournaise ardente",                book: 'Daniël', chapter: 3,  verseRange: '1-30', focus: "Que disent les trois amis au roi avant d’entrer dans la fournaise ?", estimatedMinutes: 15 },
      { day: 4,  title: "L’humiliation de Nebucadnetsar", book: 'Daniël', chapter: 4, verseRange: '1-37', focus: "Qu’est-ce que le roi Nebucadnetsar a dû apprendre ?", estimatedMinutes: 15 },
      { day: 5,  title: "L’écriture sur le mur",       book: 'Daniël', chapter: 5,  verseRange: '1-31', focus: "Quels mots apparaissent sur la muraille ?", estimatedMinutes: 14 },
      { day: 6,  title: "Dans la fosse aux lions",             book: 'Daniël', chapter: 6,  verseRange: '1-28', focus: "Que fait Daniel quand la prière est interdite ?", estimatedMinutes: 14 },
      { day: 7,  title: "Les quatre animaux",                book: 'Daniël', chapter: 7,  verseRange: '1-28', focus: "Dans cette vision, qui reçoit un royaume qui ne passera jamais ?", estimatedMinutes: 18 },
      { day: 8,  title: "Le bélier et le bouc",              book: 'Daniël', chapter: 8,  verseRange: '1-27', focus: "Quels animaux Daniel voit-il dans cette vision ?", estimatedMinutes: 16 },
      { day: 9,  title: "La prière de Daniel",          book: 'Daniël', chapter: 9,  verseRange: '1-27', focus: "Pourquoi Daniel dit-il sans cesse « nous » en priant ?", estimatedMinutes: 18 },
      { day: 10, title: "L’homme au bord du fleuve",          book: 'Daniël', chapter: 10, verseRange: '1-21', focus: "Pourquoi la réponse à la prière de Daniel n’est-elle venue qu’au bout de trois semaines ?", estimatedMinutes: 14 },
      { day: 11, title: "Les rois du nord et du midi",    book: 'Daniël', chapter: 11, verseRange: '1-45', focus: "Que dit le verset 32 de ceux qui connaissent leur Dieu ?", estimatedMinutes: 20 },
      { day: 12, title: "La fin et la résurrection",    book: 'Daniël', chapter: 12, verseRange: '1-13', focus: "Qu’est-il promis à ceux qui se réveilleront ?", estimatedMinutes: 14 },
    ],
  },
]
