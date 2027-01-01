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
    title: 'Die Auferstehung Jesu',
    description: 'Wie das leere Grab die Welt für immer verändert hat - von der Verzweiflung zur Hoffnung.',
    durationLabel: '3 Lektionen',
    startBook: 'Johannes',
    startChapter: 20,
    startVersion: 'statenvertaling',
    image: photo('opstanding'),
    about: [
      'Am ersten Tag der Woche geht Maria Magdalena im Dunkeln zum Grab und findet es leer. Johannes erzählt, was dann geschieht, ohne etwas zu glätten: Verwirrung, Tränen, eine verschlossene Tür und ein Jünger, der nicht glauben will, was er nicht selbst gesehen hat.',
      'Diese Studie folgt drei Momenten: dem Morgen am Grab, den Abenden, an denen Jesus mitten unter seine Jünger tritt, und der Predigt von Petrus an Pfingsten, in der die Auferstehung zum Fundament dessen wird, was die Gemeinde glaubt. So siehst du, wie ein Ereignis in einem Garten bei Jerusalem zum Herzstück des christlichen Glaubens wurde.',
    ],
    outcomes: [
      'Du kennst die Berichte vom leeren Grab und von den Erscheinungen in Johannes 20',
      'Du verstehst, warum das Bekenntnis von Thomas, „Mein HERR und mein Gott!“, ein Höhepunkt des Evangeliums ist',
      'Du siehst, wie Petrus die Auferstehung mit Psalm 16 und der Verheißung an David verbindet',
      'Du kannst erklären, was die Auferstehung für Zweifel, Hoffnung und Zeugnis bedeutet',
    ],
    lessons: [
      { day: 1, title: 'Das leere Grab', book: 'Johannes', chapter: 20, verseRange: '1-18', focus: 'Was fanden die Frauen, als sie zum Grab kamen?' },
      { day: 2, title: '„Mein HERR und mein Gott“', book: 'Johannes', chapter: 20, verseRange: '19-31', focus: 'Wo erkennst du dich in Thomas wieder?' },
      { day: 3, title: 'Was sie für die Gemeinde bedeutet', book: 'Handelingen', chapter: 2, verseRange: '22-36', focus: 'Welche Worte von David verwendet Petrus in seiner Rede?' },
    ],
  },
  {
    id: 'abraham',
    type: 'Persoon',
    title: 'Der Glaube Abrahams',
    description: 'Von Ur ins verheißene Land - Gottes Wort vertrauen, mitten im Unmöglichen.',
    durationLabel: '8 Lektionen',
    startBook: 'Genesis',
    startChapter: 12,
    startVersion: 'statenvertaling',
    image: photo('abraham'),
    about: [
      'Gott ruft Abram aus seinem Land und aus seiner Familie heraus, in ein Land, das er ihm zeigen will. Abram geht, ohne zu wissen, wohin. Es folgt ein Leben des Wartens auf eine Verheißung, die mit jedem Jahr unmöglicher scheint: ein Sohn, ein Volk, ein Land - für einen Mann ohne Kinder und eine Frau, die über das Alter dafür hinaus ist.',
      'Du folgst Abraham durch 1. Mose 12 bis 22: der Bund in der Nacht, der neue Name, der Besuch bei Mamre, die Geburt Isaaks und die schwerste Prüfung auf dem Berg Morija. Danach liest du, wie der Hebräerbrief und Jakobus auf seinen Glauben zurückschauen und wie bei ihm Glaube und Taten zusammengehören.',
    ],
    outcomes: [
      'Du kennst die wichtigsten Momente im Leben Abrahams, von seiner Berufung bis Morija',
      'Du verstehst, was ein Bund ist und wie Gott ihn mit Abraham geschlossen hat',
      'Du siehst, wie das Opfer Isaaks auf Christus vorausweist',
      'Du kannst erklären, wie Hebräer 11 und Jakobus 2 den Glauben Abrahams beschreiben',
    ],
    lessons: [
      { day: 1, title: 'Die Berufung aus Ur', book: 'Genesis', chapter: 12, verseRange: '1-9', focus: 'Was musste Abram zurücklassen, als Gott ihn rief?' },
      { day: 2, title: 'Der Bund in der Nacht', book: 'Genesis', chapter: 15, verseRange: '1-21', focus: 'Was verheißt Gott Abram in diesem Kapitel?' },
      { day: 3, title: 'Abram wird Abraham', book: 'Genesis', chapter: 17, verseRange: '1-22', focus: 'Welchen neuen Namen gibt Gott Abram?' },
      { day: 4, title: 'Die Verheißung eines Sohnes', book: 'Genesis', chapter: 18, verseRange: '1-15', focus: 'Wie reagiert Sara, als sie hört, dass sie einen Sohn bekommen soll?' },
      { day: 5, title: 'Die Geburt Isaaks', book: 'Genesis', chapter: 21, verseRange: '1-21', focus: 'Wann hast du gemerkt, dass Gott tut, was er verspricht?' },
      { day: 6, title: 'Die Prüfung auf Morija', book: 'Genesis', chapter: 22, verseRange: '1-19', focus: 'Was tut Abraham, als Gott etwas sehr Schweres von ihm verlangt?' },
      { day: 7, title: "Abrahams Glaube im NT", book: 'Hebreeën', chapter: 11, verseRange: '8-19', focus: 'Was tat Abraham nach diesem Abschnitt, weil er Gott glaubte?' },
      { day: 8, title: 'Glaube und Werke', book: 'Jakobus', chapter: 2, verseRange: '20-26', focus: 'Wo ist in deinem Leben zu sehen, dass du glaubst?' },
    ],
  },
  {
    id: 'mozes',
    type: 'Persoon',
    title: 'Das Leben von Mose',
    description: 'Von der Sklaverei zur Befreiung - Gottes Plan durch einen gebrochenen, aber gehorsamen Menschen.',
    durationLabel: '10 Lektionen',
    startBook: 'Exodus',
    startChapter: 2,
    startVersion: 'statenvertaling',
    image: photo('mozes'),
    about: [
      'Mose beginnt sein Leben in einem Kästlein aus Rohr auf dem Nil und beendet es auf dem Berg Nebo, mit Blick auf ein Land, das er nicht betreten wird. Dazwischen liegt ein Leben voller Gegensätze: ein Prinz von Ägypten, der fliehen muss, ein Hirte, der Gott in einem brennenden Busch begegnet, ein Anführer, der ein murrendes Volk vierzig Jahre durch die Wüste führt.',
      'In zehn Lektionen folgst du ihm von seiner Geburt bis zu seinem Tod: der Durchzug durch das Schilfmeer, das Manna, die Zehn Gebote, die Kundschafter, das Wasser aus dem Felsen und das große Gebot aus 5. Mose 6. Die letzte Lektion zeigt, wie Hebräer 11 auf seine Entscheidungen zurückschaut.',
    ],
    outcomes: [
      'Du kennst den großen Bogen im Leben von Mose, von Ägypten bis zum Berg Nebo',
      'Du verstehst, was der Name, den Gott in 2. Mose 3 offenbart, über ihn sagt',
      'Du siehst, wie die Zehn Gebote und das große Gebot zusammenhängen',
      'Du kannst erklären, warum Mose nicht in das verheißene Land durfte',
    ],
    lessons: [
      { day: 1, title: 'Geburt und Flucht', book: 'Exodus', chapter: 2, verseRange: '1-25', focus: 'Wie wird das Baby Mose gerettet?' },
      { day: 2, title: 'Der brennende Busch', book: 'Exodus', chapter: 3, verseRange: '1-22', focus: 'Welchen Namen nennt Gott Mose für sich selbst?' },
      { day: 3, title: 'Durch das Schilfmeer', book: 'Exodus', chapter: 14, verseRange: '1-31', focus: 'Was tut Gott am Schilfmeer für sein Volk?' },
      { day: 4, title: 'Manna in der Wüste', book: 'Exodus', chapter: 16, verseRange: '1-35', focus: 'Wie sorgt Gott in der Wüste für sein Volk?' },
      { day: 5, title: 'Die Zehn Gebote', book: 'Exodus', chapter: 20, verseRange: '1-17', focus: 'Welches Gebot findest du am schwersten zu halten?' },
      { day: 6, title: 'Die Kundschafter', book: 'Numeri', chapter: 13, verseRange: '25-33', focus: 'Was sehen Kaleb und Josua anders als die anderen Kundschafter?' },
      { day: 7, title: 'Wasser aus dem Felsen', book: 'Numeri', chapter: 20, verseRange: '1-13', focus: 'Was macht Mose anders, als Gott es ihm gesagt hatte?' },
      { day: 8, title: 'Das große Gebot', book: 'Deuteronomium', chapter: 6, verseRange: '1-25', focus: 'Was bedeutet es für dich, Gott von ganzem Herzen zu lieben?' },
      { day: 9, title: 'Der Tod von Mose', book: 'Deuteronomium', chapter: 34, verseRange: '1-12', focus: 'Was lässt Gott Mose sehen, bevor er stirbt?' },
      { day: 10, title: "Moses Glaube im NT", book: 'Hebreeën', chapter: 11, verseRange: '23-29', focus: 'Welche Entscheidung von Mose findest du am mutigsten?' },
    ],
  },
  {
    id: 'geloof-in-storm',
    type: 'Gedeelte',
    title: 'Glaube im Sturm',
    description: 'Petrus auf dem Wasser: Was lehrt das über Vertrauen auf Jesus, wenn alles wankt?',
    durationLabel: '4 Lektionen',
    startBook: 'Mattheüs',
    startChapter: 14,
    startVersion: 'statenvertaling',
    image: photo('geloof-in-storm'),
    about: [
      'Mitten in der Nacht, bei Gegenwind, sieht Petrus Jesus über das Wasser auf das Boot zukommen. Er steigt aus, geht ein paar Schritte - und beginnt zu sinken, sobald er auf den Wind sieht statt auf Jesus. Es ist eine der ehrlichsten Geschichten über den Glauben in der Bibel: mutig und wacklig zugleich.',
      'Diese Studie legt die Geschichte neben drei andere Abschnitte: den Sturm, den Jesus mit einem Wort stillt, Psalm 46 über Gott als Zuflucht, wenn die Erde bebt, und den Brief, in dem Paulus aus der Gefangenschaft über den Frieden schreibt, der höher ist als alle Vernunft. Vier Lektionen über Vertrauen, wenn um dich herum alles wankt.',
    ],
    outcomes: [
      'Du kennst die Geschichten von Petrus auf dem Wasser und vom gestillten Sturm',
      'Du verstehst, was diese Geschichten darüber zeigen, wer Jesus ist',
      'Du lernst, Psalm 46 als Gebet für unsichere Zeiten zu lesen',
      'Du kannst das, was Paulus in Philipper 4 schreibt, auf deine eigenen Sorgen anwenden',
    ],
    lessons: [
      { day: 1, title: 'Petrus auf dem Wasser', book: 'Mattheüs', chapter: 14, verseRange: '22-36', focus: 'Wann beginnt Petrus zu sinken?' },
      { day: 2, title: 'Jesus stillt den Sturm', book: 'Markus', chapter: 4, verseRange: '35-41', focus: 'Welchen Sturm in deinem Leben möchtest du Jesus übergeben?' },
      { day: 3, title: 'Gott, unsere Zuflucht', book: 'Psalmen', chapter: 46, verseRange: '1-11', focus: 'Welches Bild für Gott in diesem Psalm spricht dich am meisten an?' },
      { day: 4, title: 'Frieden in allen Umständen', book: 'Filippenzen', chapter: 4, verseRange: '4-13', focus: 'Welche Sorge möchtest du Gott heute erzählen?' },
    ],
  },
  {
    id: 'noach',
    type: 'Persoon',
    title: 'Noah - Glaube und Gehorsam',
    description: 'Ein Mann, der Gott glaubte und gehorchte, als sonst niemand es tat.',
    durationLabel: '5 Lektionen',
    startBook: 'Genesis',
    startChapter: 6,
    startVersion: 'statenvertaling',
    image: photo('noach'),
    about: [
      'Die Erde ist voll Gewalt, schreibt das 1. Buch Mose, und es reut Gott, dass er die Menschen gemacht hat. Aber Noah findet Gnade vor dem HERRN. Er bekommt einen Auftrag, den alle um ihn herum unbegreiflich gefunden haben müssen: Bau eine Arche, für eine Flut, die noch niemand gesehen hat.',
      'Du liest 1. Mose 6 bis 9 in vier Lektionen: den Auftrag, die Flut, die Rückkehr aufs Trockene und den Bund mit dem Regenbogen als Zeichen. Die fünfte Lektion folgt Petrus, der die Arche mit der Taufe und mit der Rettung durch Christus verbindet.',
    ],
    outcomes: [
      'Du kennst die Geschichte von Noah und der Flut aus 1. Mose 6 bis 9',
      'Du verstehst, was Gnade in einer Geschichte über das Gericht bedeutet',
      'Du weißt, was der Bund mit Noah umfasst und warum der Regenbogen sein Zeichen ist',
      'Du kannst erklären, wie Petrus die Arche mit der Taufe verbindet',
    ],
    lessons: [
      { day: 1, title: "Gottes Auftrag an Noah", book: 'Genesis', chapter: 6, verseRange: '1-22', focus: 'Was sollte Noah für Gott bauen?' },
      { day: 2, title: 'Die Flut kommt', book: 'Genesis', chapter: 7, verseRange: '1-24', focus: 'Wer ging mit Noah in die Arche?' },
      { day: 3, title: 'Zurück aufs Trockene', book: 'Genesis', chapter: 8, verseRange: '1-22', focus: 'Was tut Noah, als er aus der Arche kommt?' },
      { day: 4, title: 'Gottes Bund mit Noah', book: 'Genesis', chapter: 9, verseRange: '1-17', focus: 'Was ist das Zeichen für das Versprechen, das Gott Noah gibt?' },
      { day: 5, title: 'Noah als Vorbild', book: '1 Petrus', chapter: 3, verseRange: '18-22', focus: 'Wo siehst du in deinem eigenen Leben, dass Gott rettet?' },
    ],
  },
  {
    id: 'intocht',
    type: 'Gedeelte',
    title: 'Die letzte Woche Jesu',
    description: 'Vom jubelnden Einzug in Jerusalem bis zur Auferstehung - die Woche, die alles veränderte.',
    durationLabel: '6 Lektionen',
    startBook: 'Mattheüs',
    startChapter: 21,
    startVersion: 'statenvertaling',
    image: photo('intocht'),
    about: [
      'Am Sonntag ruft eine Menge „Hosianna“, als Jesus auf einem Esel in Jerusalem einreitet. Fünf Tage später fordert eine Menge seine Kreuzigung. Matthäus erzählt diese Woche ausführlicher als jeden anderen Teil im Leben Jesu: Fast ein Drittel seines Evangeliums handelt von diesen wenigen Tagen.',
      'In sechs Lektionen gehst du durch diese Woche: der Einzug, die Tempelreinigung, das letzte Abendmahl, die Nacht in Gethsemane, die Kreuzigung und der Morgen der Auferstehung, die mit dem Auftrag endet, alle Völker zu Jüngern zu machen.',
    ],
    outcomes: [
      'Du kennst die Ereignisse der letzten Woche Jesu in der Reihenfolge von Matthäus',
      'Du siehst, welche Prophezeiungen sich in dieser Woche erfüllen',
      'Du verstehst, was Jesus beim Abendmahl über das Brot und den Kelch gesagt hat',
      'Du kannst erklären, was der große Auftrag am Ende von Matthäus verlangt',
    ],
    lessons: [
      { day: 1, title: 'Der Einzug in Jerusalem', book: 'Mattheüs', chapter: 21, verseRange: '1-11', focus: 'Was rufen die Menschen, als Jesus nach Jerusalem kommt?' },
      { day: 2, title: 'Die Tempelreinigung', book: 'Mattheüs', chapter: 21, verseRange: '12-22', focus: 'Warum wird Jesus im Tempel zornig?' },
      { day: 3, title: 'Das letzte Abendmahl', book: 'Mattheüs', chapter: 26, verseRange: '17-30', focus: 'Was sagt Jesus über das Brot und den Kelch?' },
      { day: 4, title: 'Gethsemane und Verrat', book: 'Mattheüs', chapter: 26, verseRange: '36-56', focus: 'Was betet Jesus kurz bevor er gefangen genommen wird?' },
      { day: 5, title: 'Die Kreuzigung', book: 'Mattheüs', chapter: 27, verseRange: '27-56', focus: 'Was geschieht in dem Moment, in dem Jesus stirbt?' },
      { day: 6, title: 'Auferstehung und Sendung', book: 'Mattheüs', chapter: 28, verseRange: '1-20', focus: 'Welchen Auftrag gibt Jesus seinen Jüngern?' },
    ],
  },
  {
    id: 'david',
    type: 'Persoon',
    title: 'David - nach Gottes Herzen',
    description: 'Vom Hirten zum König - ein Mann, der tief fiel, aber immer zu Gott zurückkehrte.',
    durationLabel: '7 Lektionen',
    startBook: '1 Samuël',
    startChapter: 16,
    startVersion: 'statenvertaling',
    image: photo('david'),
    about: [
      'Samuel kommt nach Bethlehem, um einen neuen König zu salben, und schaut auf den ältesten und stärksten Sohn Isais. Aber Gott sieht das Herz an, und die Wahl fällt auf den Jüngsten, der bei den Schafen ist. So beginnt das Leben Davids: Hirte, Dichter, Kämpfer, König - und ein Mann, der tief fiel.',
      'Du liest seine Geschichte und seine Psalmen im Wechsel: die Salbung, Goliath, Psalm 23, Gottes Verheißung eines bleibenden Königshauses, das Schuldbekenntnis in Psalm 51 und seine letzten Worte. Die letzte Lektion folgt Paulus, der in Antiochia zeigt, wie sich die Verheißung an David in Jesus erfüllt.',
    ],
    outcomes: [
      'Du kennst die wichtigsten Momente im Leben Davids',
      'Du verstehst die Verheißung aus 2. Samuel 7 und warum sie auf Jesus weist',
      'Du lernst von Psalm 51, wie man ehrlich Schuld bekennt',
      'Du kannst erklären, warum David ein Mann nach Gottes Herzen genannt wird',
    ],
    lessons: [
      { day: 1, title: 'Die Salbung Davids', book: '1 Samuël', chapter: 16, verseRange: '1-13', focus: 'Worauf schaut Gott, wenn er jemanden auswählt?' },
      { day: 2, title: 'David und Goliath', book: '1 Samuël', chapter: 17, verseRange: '32-58', focus: 'Warum wagt David den Kampf gegen Goliath?' },
      { day: 3, title: 'Der HERR ist mein Hirte', book: 'Psalmen', chapter: 23, verseRange: '1-6', focus: 'Welchen Vers aus diesem Psalm möchtest du dir diese Woche merken?' },
      { day: 4, title: 'Gottes Bund mit David', book: '2 Samuël', chapter: 7, verseRange: '1-17', focus: 'Was verheißt Gott David?' },
      { day: 5, title: 'Bekenntnis nach der Sünde', book: 'Psalmen', chapter: 51, verseRange: '1-19', focus: 'Worum bittet David Gott in diesem Psalm?' },
      { day: 6, title: "Davids letzte Worte", book: '2 Samuël', chapter: 23, verseRange: '1-7', focus: 'Wie spricht David am Ende seines Lebens über Gott?' },
      { day: 7, title: 'David und Jesus', book: 'Handelingen', chapter: 13, verseRange: '22-39', focus: 'Wer ist nach Paulus der verheißene Nachkomme Davids?' },
    ],
  },
  {
    id: 'bergrede',
    type: 'Onderwerp',
    title: 'Die Bergpredigt',
    description: 'Jesus erklärt in drei Kapiteln, wie Gottes Reich im Alltag aussieht.',
    durationLabel: '6 Lektionen',
    startBook: 'Mattheüs',
    startChapter: 5,
    startVersion: 'statenvertaling',
    image: photo('bergrede'),
    about: [
      'Jesus geht auf den Berg, setzt sich und beginnt, seine Jünger zu lehren. Was in Matthäus 5 bis 7 folgt, ist seine bekannteste Rede: die Seligpreisungen, Salz und Licht, das Vaterunser, die Vögel unter dem Himmel und das Haus auf dem Felsen.',
      'In sechs Lektionen liest du die ganze Bergpredigt: wen Jesus selig nennt, wie er das Gesetz erfüllt, Beten und Fasten im Verborgenen, Sorgen um morgen, Urteilen über andere und der Unterschied zwischen einem Haus auf Sand und einem auf Fels. Das ist keine Liste von Regeln zum Abhaken, sondern eine Beschreibung davon, wie das Leben in Gottes Reich aussieht.',
    ],
    outcomes: [
      "Du kennst den Aufbau und die Hauptthemen von Matthäus 5 bis 7",
      'Du verstehst, was Jesus meint, wenn er sagt, dass er das Gesetz erfüllt',
      'Du lernst, das Vaterunser als Vorbild für dein eigenes Gebet zu lesen',
      'Du kannst anwenden, was Jesus über Sorgen, Urteilen und das Fundament deines Lebens sagt',
    ],
    lessons: [
      { day: 1, title: 'Die Seligpreisungen', book: 'Mattheüs', chapter: 5, verseRange: '1-12', focus: 'Welche Seligpreisung berührt dich am meisten?' },
      { day: 2, title: 'Salz, Licht und das Gesetz', book: 'Mattheüs', chapter: 5, verseRange: '13-48', focus: 'Wie kannst du diese Woche Salz und Licht sein?' },
      { day: 3, title: 'Beten, Fasten und Almosen', book: 'Mattheüs', chapter: 6, verseRange: '1-18', focus: 'Was sagt Jesus in diesem Abschnitt über das Beten?' },
      { day: 4, title: 'Sorge nicht um morgen', book: 'Mattheüs', chapter: 6, verseRange: '19-34', focus: 'Worum machst du dir gerade die meisten Sorgen?' },
      { day: 5, title: 'Nicht richten - aber bitten', book: 'Mattheüs', chapter: 7, verseRange: '1-20', focus: 'Was sagt Jesus über den Splitter und den Balken?' },
      { day: 6, title: 'Auf Fels gebaut', book: 'Mattheüs', chapter: 7, verseRange: '21-29', focus: 'Was macht der kluge Mann anders als der törichte?' },
    ],
  },
  {
    id: 'paulus',
    type: 'Persoon',
    title: 'Paulus - Apostel der Völker',
    description: 'Vom eifernden Verfolger zum unermüdlichen Apostel - wie Gottes Gnade ein Leben völlig wenden kann.',
    durationLabel: '6 Lektionen',
    startBook: 'Handelingen',
    startChapter: 9,
    startVersion: 'statenvertaling',
    image: photo('paulus'),
    about: [
      'Saulus von Tarsus reist mit Briefen nach Damaskus, um Anhänger Jesu gefangen zu nehmen. Unterwegs umleuchtet ihn ein Licht vom Himmel, und er hört eine Stimme: „Saul, Saul, was verfolgst du mich?“ Der Verfolger wird zu dem Apostel, der das Evangelium weit über Israel hinaus trägt.',
      'Du folgst ihm in sechs Lektionen: seine Bekehrung, seine Rede auf dem Areopag in Athen, zwei Kapitel aus dem Brief, den er aus der Gefangenschaft an die Philipper schrieb, der Schluss von Römer 8 und sein letzter Brief an Timotheus, geschrieben mit dem Ende vor Augen.',
    ],
    outcomes: [
      'Du kennst die Geschichte von der Bekehrung des Paulus',
      'Du siehst, wie Paulus Griechen das Evangelium erklärte, die die Schrift nicht kannten',
      'Du verstehst, wie Paulus in der Gefangenschaft von Freude schreiben konnte',
      'Du kannst erklären, was Römer 8 über die Liebe Gottes sagt, von der uns nichts scheiden kann',
    ],
    lessons: [
      { day: 1, title: 'Die Bekehrung vor Damaskus', book: 'Handelingen', chapter: 9, verseRange: '1-22', focus: 'Was geschieht mit Paulus auf dem Weg nach Damaskus?' },
      { day: 2, title: 'Predigt auf dem Areopag', book: 'Handelingen', chapter: 17, verseRange: '16-34', focus: 'Mit welchem Altar beginnt Paulus seine Rede in Athen?' },
      { day: 3, title: 'Christus ist mein Leben', book: 'Filippenzen', chapter: 1, verseRange: '1-30', focus: 'Warum freut sich Paulus, obwohl er gefangen ist?' },
      { day: 4, title: 'Alles für Schaden geachtet', book: 'Filippenzen', chapter: 3, verseRange: '1-21', focus: 'Was ist Paulus wichtiger als alles, was er hatte?' },
      { day: 5, title: 'Weit überwinden', book: 'Romeinen', chapter: 8, verseRange: '28-39', focus: 'Was kann uns nach Paulus nicht von der Liebe Gottes scheiden?' },
      { day: 6, title: "Abschiedsworte des Paulus", book: '2 Timotheüs', chapter: 4, verseRange: '1-22', focus: 'Was sagt Paulus beim Rückblick über sein eigenes Leben?' },
    ],
  },
  {
    id: 'psalmen',
    type: 'Onderwerp',
    title: 'Psalmen - mit Gottes Worten beten',
    description: 'Fünf Psalmen, die dich von der Klage zum Lob mitnehmen - das Gebetbuch der Bibel.',
    durationLabel: '5 Lektionen',
    startBook: 'Psalmen',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('psalmen'),
    about: [
      'Die Psalmen sind hundertfünfzig Gebete und Lieder, geschrieben von David und anderen über Jahrhunderte. Sie danken und klagen, jubeln und fragen warum, und zeigen, dass du mit allem zu Gott kommen kannst - auch mit deinem Zweifel und deiner Trauer.',
      'Diese Studie liest fünf Psalmen, die zusammen das ganze Buch zeigen: Psalm 1 als Tor, Psalm 22 als Klage, die im Lob endet, Psalm 119 über Gottes Wort, Psalm 139 über einen Gott, der dich ganz kennt, und Psalm 150 als Schlussakkord. Jesus hat am Kreuz mit den Worten von Psalm 22 gebetet.',
    ],
    outcomes: [
      'Du erkennst verschiedene Arten von Psalmen, von der Klage bis zum Lob',
      'Du verstehst, warum Psalm 22 im Leiden Jesu wiederkehrt',
      'Du lernst, die Psalmen als Worte für dein eigenes Gebet zu nutzen',
      'Du siehst, wie das Buch der Psalmen beginnt und endet',
    ],
    lessons: [
      { day: 1, title: 'Der Weg der Gerechten', book: 'Psalmen', chapter: 1, verseRange: '1-6', focus: 'Womit vergleicht der Dichter einen Menschen, der gern in Gottes Wort liest?' },
      { day: 2, title: 'Mein Gott, warum?', book: 'Psalmen', chapter: 22, verseRange: '1-31', focus: 'Was verändert sich zwischen dem Anfang und dem Ende dieses Psalms?' },
      { day: 3, title: 'Das Wort als Leuchte', book: 'Psalmen', chapter: 119, verseRange: '1-40', focus: 'Welcher Vers über Gottes Wort spricht dich am meisten an?' },
      { day: 4, title: 'Gott kennt mich ganz', book: 'Psalmen', chapter: 139, verseRange: '1-24', focus: 'Wie geht es dir bei dem Gedanken, dass Gott alles über dich weiß?' },
      { day: 5, title: 'Lobe den HERRN', book: 'Psalmen', chapter: 150, verseRange: '1-6', focus: 'Wofür möchtest du Gott heute loben?' },
    ],
  },
  {
    id: 'daniel',
    type: 'Boek',
    title: 'Daniel - das ganze Buch',
    description: 'Zwölf Kapitel, zwölf Lektionen: treu bleiben in der Verbannung und sehen, was kommt.',
    durationLabel: '12 Lektionen',
    startBook: 'Daniël',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('daniel'),
    suggestedRhythm: 'drie-per-week',
    suggestedDepth: 'diep',
    about: [
      'Daniel wird als junger Mann nach Babel verschleppt, in die Weltstadt seiner Zeit. Dort muss er am Hof des Königs leben, der sein eigenes Land verwüstet hat - und gerade dort zeigt sich, wie weit Treue zu Gott reicht.',
      'Die ersten sechs Kapitel erzählen, was geschah: eine Speiseordnung, ein Traum, ein Bild, ein Ofen, eine Schrift an der Wand, eine Löwengrube. Die letzten sechs Kapitel zeigen, was Daniel sah: Visionen von Königreichen, die kommen und gehen, und von einem Königreich, das bleibt.',
      'Du liest das Buch Kapitel für Kapitel, der Reihe nach. Jede Lektion endet mit den Fragen aus dem Daniel-Quiz zu genau diesem Kapitel.',
    ],
    outcomes: [
      'Du kennst die Handlung von Daniel, von der Verbannung bis zur Vision der Endzeit',
      'Du verstehst, warum die erste Hälfte erzählt und die zweite zeigt',
      'Du erkennst die vier Königreiche und was das Buch über sie sagt',
      'Du weißt, wie Daniel betete, fastete und bekannte - und warum das das Herz des Buches ist',
      'Du kannst die Bilder aus Daniel mit dem Neuen Testament verbinden',
    ],
    lessons: [
      { day: 1,  title: 'Am Hof von Babel',        book: 'Daniël', chapter: 1,  verseRange: '1-21', focus: 'Was will Daniel am Hof des Königs nicht essen?', estimatedMinutes: 14 },
      { day: 2,  title: 'Der Traum vom Standbild',        book: 'Daniël', chapter: 2,  verseRange: '1-49', focus: 'Was geschieht mit dem Bild im Traum des Königs?', estimatedMinutes: 18 },
      { day: 3,  title: 'Der glühende Ofen',                book: 'Daniël', chapter: 3,  verseRange: '1-30', focus: 'Was sagen die drei Freunde dem König, bevor sie in den Ofen kommen?', estimatedMinutes: 15 },
      { day: 4,  title: 'Nebukadnezar wird gedemütigt', book: 'Daniël', chapter: 4, verseRange: '1-37', focus: 'Was musste König Nebukadnezar lernen?', estimatedMinutes: 15 },
      { day: 5,  title: 'Die Schrift an der Wand',       book: 'Daniël', chapter: 5,  verseRange: '1-31', focus: 'Welche Worte erscheinen an der Wand?', estimatedMinutes: 14 },
      { day: 6,  title: 'In der Löwengrube',             book: 'Daniël', chapter: 6,  verseRange: '1-28', focus: 'Was tut Daniel, als das Beten verboten wird?', estimatedMinutes: 14 },
      { day: 7,  title: 'Die vier Tiere',                book: 'Daniël', chapter: 7,  verseRange: '1-28', focus: 'Wer bekommt in dieser Vision ein Reich, das immer bleibt?', estimatedMinutes: 18 },
      { day: 8,  title: 'Widder und Ziegenbock',              book: 'Daniël', chapter: 8,  verseRange: '1-27', focus: 'Welche Tiere sieht Daniel in dieser Vision?', estimatedMinutes: 16 },
      { day: 9,  title: 'Das Gebet Daniels',          book: 'Daniël', chapter: 9,  verseRange: '1-27', focus: 'Warum sagt Daniel beim Beten immer wieder „wir“?', estimatedMinutes: 18 },
      { day: 10, title: 'Der Mann am Fluss',          book: 'Daniël', chapter: 10, verseRange: '1-21', focus: 'Warum kam die Antwort auf Daniels Gebet erst nach drei Wochen?', estimatedMinutes: 14 },
      { day: 11, title: 'Könige aus Nord und Süd',    book: 'Daniël', chapter: 11, verseRange: '1-45', focus: 'Was sagt Vers 32 über Menschen, die ihren Gott kennen?', estimatedMinutes: 20 },
      { day: 12, title: 'Das Ende und die Auferstehung',    book: 'Daniël', chapter: 12, verseRange: '1-13', focus: 'Was wird denen verheißen, die aufwachen?', estimatedMinutes: 14 },
    ],
  },
]
