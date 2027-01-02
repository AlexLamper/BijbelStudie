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
    title: "The resurrection of Jesus",
    description: "How the empty tomb changed the world forever - from despair to hope.",
    durationLabel: "3 lessons",
    startBook: 'Johannes',
    startChapter: 20,
    startVersion: 'statenvertaling',
    image: photo('opstanding'),
    about: [
      "On the first day of the week Mary Magdalene goes to the tomb while it is still dark and finds it empty. John tells what happens next without smoothing anything over: confusion, tears, a locked door and a disciple who refuses to believe what he has not seen for himself.",
      "This study follows three moments: the morning at the tomb, the evenings when Jesus stands among his disciples, and Peter's sermon on the day of Pentecost, where the resurrection becomes the foundation of what the church believes. You'll see how an event in a garden near Jerusalem became the heart of the Christian faith.",
    ],
    outcomes: [
      "You know the accounts of the empty tomb and the appearances in John 20",
      "You understand why Thomas's confession, “My Lord and my God!”, is a high point of the Gospel",
      "You see how Peter connects the resurrection with Psalm 16 and the promise to David",
      "You can explain what the resurrection means for doubt, hope and witness",
    ],
    lessons: [
      { day: 1, title: "The empty tomb", book: 'Johannes', chapter: 20, verseRange: '1-18', focus: "What did the women find when they came to the tomb?" },
      { day: 2, title: "“My Lord and my God”", book: 'Johannes', chapter: 20, verseRange: '19-31', focus: "Where do you see yourself in Thomas?" },
      { day: 3, title: "What it means for the church", book: 'Handelingen', chapter: 2, verseRange: '22-36', focus: "Which words of David does Peter use in his speech?" },
    ],
  },
  {
    id: 'abraham',
    type: 'Persoon',
    title: "The faith of Abraham",
    description: "From Ur to the promised land - trusting God's word in the middle of the impossible.",
    durationLabel: "8 lessons",
    startBook: 'Genesis',
    startChapter: 12,
    startVersion: 'statenvertaling',
    image: photo('abraham'),
    about: [
      "God calls Abram away from his country and his family, to a land that he will show him. Abram goes, without knowing where. What follows is a life of waiting for a promise that seems more impossible every year: a son, a nation, a land - for a man without children and a woman who is past the age for it.",
      "You follow Abraham through Genesis 12 to 22: the covenant in the night, the new name, the visit at Mamre, the birth of Isaac and the hardest test, on the mountain in Moriah. Then you read how Hebrews and James look back on his faith, and how faith and deeds go together in him.",
    ],
    outcomes: [
      "You know the key moments in Abraham's life, from his calling to Moriah",
      "You understand what a covenant is and how God made one with Abraham",
      "You see how the offering of Isaac points ahead to Christ",
      "You can explain how Hebrews 11 and James 2 describe Abraham's faith",
    ],
    lessons: [
      { day: 1, title: "The call from Ur", book: 'Genesis', chapter: 12, verseRange: '1-9', focus: "What did Abram have to leave behind when God called him?" },
      { day: 2, title: "The covenant in the night", book: 'Genesis', chapter: 15, verseRange: '1-21', focus: "What does God promise Abram in this chapter?" },
      { day: 3, title: "Abram becomes Abraham", book: 'Genesis', chapter: 17, verseRange: '1-22', focus: "What new name does God give Abram?" },
      { day: 4, title: "The promise of a son", book: 'Genesis', chapter: 18, verseRange: '1-15', focus: "How does Sarah react when she hears she will have a son?" },
      { day: 5, title: "The birth of Isaac", book: 'Genesis', chapter: 21, verseRange: '1-21', focus: "When have you noticed that God does what he promises?" },
      { day: 6, title: "The test on Moriah", book: 'Genesis', chapter: 22, verseRange: '1-19', focus: "What does Abraham do when God asks him something very hard?" },
      { day: 7, title: "Abraham's faith in the New Testament", book: 'Hebreeën', chapter: 11, verseRange: '8-19', focus: "According to this passage, what did Abraham do because he believed God?" },
      { day: 8, title: "Faith and deeds", book: 'Jakobus', chapter: 2, verseRange: '20-26', focus: "Where in your life can it be seen that you believe?" },
    ],
  },
  {
    id: 'mozes',
    type: 'Persoon',
    title: "The life of Moses",
    description: "From slavery to freedom - God's plan through a broken but obedient person.",
    durationLabel: "10 lessons",
    startBook: 'Exodus',
    startChapter: 2,
    startVersion: 'statenvertaling',
    image: photo('mozes'),
    about: [
      "Moses begins his life in a papyrus basket on the Nile and ends it on Mount Nebo, looking out over a land he will not enter. In between lies a life full of contrasts: a prince of Egypt who has to flee, a shepherd who meets God in a burning bush, a leader who takes a grumbling people through the wilderness for forty years.",
      "In ten lessons you follow him from his birth to his death: the crossing of the Red Sea, the manna, the Ten Commandments, the spies, the water from the rock and the great commandment in Deuteronomy 6. The last lesson shows how Hebrews 11 looks back on his choices.",
    ],
    outcomes: [
      "You know the main line of Moses' life, from Egypt to Mount Nebo",
      "You understand what the name God reveals in Exodus 3 says about him",
      "You see how the Ten Commandments and the great commandment belong together",
      "You can explain why Moses was not allowed to enter the promised land",
    ],
    lessons: [
      { day: 1, title: "Birth and flight", book: 'Exodus', chapter: 2, verseRange: '1-25', focus: "How is baby Moses saved?" },
      { day: 2, title: "The burning bush", book: 'Exodus', chapter: 3, verseRange: '1-22', focus: "What name does God give for himself to Moses?" },
      { day: 3, title: "Through the Red Sea", book: 'Exodus', chapter: 14, verseRange: '1-31', focus: "What does God do for his people at the Red Sea?" },
      { day: 4, title: "Manna in the wilderness", book: 'Exodus', chapter: 16, verseRange: '1-35', focus: "How does God care for his people in the wilderness?" },
      { day: 5, title: "The Ten Commandments", book: 'Exodus', chapter: 20, verseRange: '1-17', focus: "Which commandment do you find hardest to keep?" },
      { day: 6, title: "The spies", book: 'Numeri', chapter: 13, verseRange: '25-33', focus: "What do Caleb and Joshua see differently from the other spies?" },
      { day: 7, title: "Water from the rock", book: 'Numeri', chapter: 20, verseRange: '1-13', focus: "What does Moses do differently from what God told him?" },
      { day: 8, title: "The great commandment", book: 'Deuteronomium', chapter: 6, verseRange: '1-25', focus: "What does it mean for you to love God with all your heart?" },
      { day: 9, title: "The death of Moses", book: 'Deuteronomium', chapter: 34, verseRange: '1-12', focus: "What does God show Moses before he dies?" },
      { day: 10, title: "Moses' faith in the New Testament", book: 'Hebreeën', chapter: 11, verseRange: '23-29', focus: "Which of Moses' choices do you find the bravest?" },
    ],
  },
  {
    id: 'geloof-in-storm',
    type: 'Gedeelte',
    title: "Faith in the storm",
    description: "Peter on the water: what does this teach about trusting Jesus when everything is shaking?",
    durationLabel: "4 lessons",
    startBook: 'Mattheüs',
    startChapter: 14,
    startVersion: 'statenvertaling',
    image: photo('geloof-in-storm'),
    about: [
      "In the middle of the night, with the wind against them, Peter sees Jesus coming to the boat across the water. He gets out, walks a few steps - and starts to sink as soon as he sees the wind instead of Jesus. It is one of the most honest stories about faith in the Bible: brave and shaky at the same time.",
      "This study places that story next to three other passages: the storm that Jesus stills with a word, Psalm 46 about God as a refuge when the earth shakes, and the letter in which Paul writes from prison about the peace that surpasses all understanding. Four lessons about trust when everything around you is shaking.",
    ],
    outcomes: [
      "You know the stories of Peter on the water and the calming of the storm",
      "You understand what these stories show about who Jesus is",
      "You learn to read Psalm 46 as a prayer for uncertain times",
      "You can apply what Paul writes in Philippians 4 to your own worries",
    ],
    lessons: [
      { day: 1, title: "Peter on the water", book: 'Mattheüs', chapter: 14, verseRange: '22-36', focus: "When does Peter start to sink?" },
      { day: 2, title: "Jesus calms the storm", book: 'Markus', chapter: 4, verseRange: '35-41', focus: "Which storm in your life would you like to hand to Jesus?" },
      { day: 3, title: "God, our refuge", book: 'Psalmen', chapter: 46, verseRange: '1-11', focus: "Which picture of God in this psalm speaks to you most?" },
      { day: 4, title: "Peace in every circumstance", book: 'Filippenzen', chapter: 4, verseRange: '4-13', focus: "Which worry do you want to tell God about today?" },
    ],
  },
  {
    id: 'noach',
    type: 'Persoon',
    title: "Noah - faith and obedience",
    description: "A man who believed and obeyed God when no one else did.",
    durationLabel: "5 lessons",
    startBook: 'Genesis',
    startChapter: 6,
    startVersion: 'statenvertaling',
    image: photo('noach'),
    about: [
      "The earth is full of violence, Genesis says, and God regrets that he made man. But Noah finds favor in his eyes. He is given a task that must have made no sense to everyone around him: build an ark, for a flood that no one has ever seen.",
      "You read Genesis 6 to 9 in four lessons: the assignment, the flood, the return to dry ground and the covenant with the rainbow as its sign. The fifth lesson follows Peter, who connects the ark with baptism and with being saved through Christ.",
    ],
    outcomes: [
      "You know the story of Noah and the flood from Genesis 6 to 9",
      "You understand what grace means in a story about judgment",
      "You know what the covenant with Noah involves and why the rainbow is its sign",
      "You can explain how Peter connects the ark with baptism",
    ],
    lessons: [
      { day: 1, title: "God's instructions to Noah", book: 'Genesis', chapter: 6, verseRange: '1-22', focus: "What did God tell Noah to build?" },
      { day: 2, title: "The flood comes", book: 'Genesis', chapter: 7, verseRange: '1-24', focus: "Who went into the ark with Noah?" },
      { day: 3, title: "Back on dry ground", book: 'Genesis', chapter: 8, verseRange: '1-22', focus: "What does Noah do when he comes out of the ark?" },
      { day: 4, title: "God's covenant with Noah", book: 'Genesis', chapter: 9, verseRange: '1-17', focus: "What is the sign of the promise God makes to Noah?" },
      { day: 5, title: "Noah as an example", book: '1 Petrus', chapter: 3, verseRange: '18-22', focus: "Where in your own life do you see that God saves?" },
    ],
  },
  {
    id: 'intocht',
    type: 'Gedeelte',
    title: "The last week of Jesus",
    description: "From the triumphal entry into Jerusalem to the resurrection - the week that changed everything.",
    durationLabel: "6 lessons",
    startBook: 'Mattheüs',
    startChapter: 21,
    startVersion: 'statenvertaling',
    image: photo('intocht'),
    about: [
      "On Sunday a crowd shouts “Hosanna” as Jesus rides into Jerusalem on a donkey. Five days later a crowd demands his crucifixion. Matthew tells this week in more detail than any other part of Jesus' life: almost a third of his Gospel is about these few days.",
      "In six lessons you walk through that week: the entry, the clearing of the temple, the Last Supper, the night in Gethsemane, the crucifixion and the morning of the resurrection, which ends with the command to make disciples of all nations.",
    ],
    outcomes: [
      "You know the events of Jesus' last week in the order Matthew tells them",
      "You see which prophecies are fulfilled during this week",
      "You understand what Jesus said at the supper about the bread and the cup",
      "You can explain what the Great Commission at the end of Matthew asks",
    ],
    lessons: [
      { day: 1, title: "The triumphal entry", book: 'Mattheüs', chapter: 21, verseRange: '1-11', focus: "What do the people shout when Jesus enters Jerusalem?" },
      { day: 2, title: "Clearing the temple", book: 'Mattheüs', chapter: 21, verseRange: '12-22', focus: "Why does Jesus become angry in the temple?" },
      { day: 3, title: "The Last Supper", book: 'Mattheüs', chapter: 26, verseRange: '17-30', focus: "What does Jesus say about the bread and the cup?" },
      { day: 4, title: "Gethsemane and betrayal", book: 'Mattheüs', chapter: 26, verseRange: '36-56', focus: "What does Jesus pray just before he is arrested?" },
      { day: 5, title: "The crucifixion", book: 'Mattheüs', chapter: 27, verseRange: '27-56', focus: "What happens at the moment Jesus dies?" },
      { day: 6, title: "The resurrection and the sending", book: 'Mattheüs', chapter: 28, verseRange: '1-20', focus: "What task does Jesus give his disciples?" },
    ],
  },
  {
    id: 'david',
    type: 'Persoon',
    title: "David - after God's own heart",
    description: "From shepherd to king - a man who fell hard, but always came back to God.",
    durationLabel: "7 lessons",
    startBook: '1 Samuël',
    startChapter: 16,
    startVersion: 'statenvertaling',
    image: photo('david'),
    about: [
      "Samuel comes to Bethlehem to anoint a new king and looks at Jesse's oldest and strongest son. But God looks at the heart, and the choice falls on the youngest, who is out with the sheep. So begins the life of David: shepherd, poet, warrior, king - and a man who fell hard.",
      "You read his story and his psalms side by side: the anointing, Goliath, Psalm 23, God's promise of a lasting royal house, the confession of Psalm 51 and his last words. The last lesson follows Paul, who shows in Antioch how the promise to David is fulfilled in Jesus.",
    ],
    outcomes: [
      "You know the key moments in David's life",
      "You understand the promise in 2 Samuel 7 and why it points to Jesus",
      "You learn from Psalm 51 how to confess guilt honestly",
      "You can explain why David is called a man after God's own heart",
    ],
    lessons: [
      { day: 1, title: "The anointing of David", book: '1 Samuël', chapter: 16, verseRange: '1-13', focus: "What does God look at when he chooses someone?" },
      { day: 2, title: "David and Goliath", book: '1 Samuël', chapter: 17, verseRange: '32-58', focus: "Why does David dare to fight Goliath?" },
      { day: 3, title: "The LORD is my shepherd", book: 'Psalmen', chapter: 23, verseRange: '1-6', focus: "Which verse from this psalm do you want to remember this week?" },
      { day: 4, title: "God's covenant with David", book: '2 Samuël', chapter: 7, verseRange: '1-17', focus: "What does God promise David?" },
      { day: 5, title: "Confession after sin", book: 'Psalmen', chapter: 51, verseRange: '1-19', focus: "What does David ask God for in this psalm?" },
      { day: 6, title: "David's last words", book: '2 Samuël', chapter: 23, verseRange: '1-7', focus: "How does David speak about God at the end of his life?" },
      { day: 7, title: "David and Jesus", book: 'Handelingen', chapter: 13, verseRange: '22-39', focus: "According to Paul, who is the promised descendant of David?" },
    ],
  },
  {
    id: 'bergrede',
    type: 'Onderwerp',
    title: "The Sermon on the Mount",
    description: "In three chapters Jesus explains what the kingdom of God looks like in everyday life.",
    durationLabel: "6 lessons",
    startBook: 'Mattheüs',
    startChapter: 5,
    startVersion: 'statenvertaling',
    image: photo('bergrede'),
    about: [
      "Jesus goes up the mountain, sits down and begins to teach his disciples. What follows, in Matthew 5 to 7, is his best-known speech: the Beatitudes, salt and light, the Lord's Prayer, the birds of the air and the house on the rock.",
      "In six lessons you read the whole Sermon on the Mount: whom Jesus calls blessed, how he fulfills the law, praying and fasting in secret, worries about tomorrow, judging others and the difference between building on sand and on rock. It is not a list of rules to tick off, but a description of what life in God's kingdom looks like.",
    ],
    outcomes: [
      "You know the structure and main themes of Matthew 5 to 7",
      "You understand what Jesus means when he says he has come to fulfill the law",
      "You learn to read the Lord's Prayer as a model for your own prayer",
      "You can apply what Jesus says about worry, judging and the foundation of your life",
    ],
    lessons: [
      { day: 1, title: "The Beatitudes", book: 'Mattheüs', chapter: 5, verseRange: '1-12', focus: "Which beatitude touches you most?" },
      { day: 2, title: "Salt, light and the law", book: 'Mattheüs', chapter: 5, verseRange: '13-48', focus: "How can you be salt and light this week?" },
      { day: 3, title: "Prayer, fasting and giving to the poor", book: 'Mattheüs', chapter: 6, verseRange: '1-18', focus: "What does Jesus say about prayer in this passage?" },
      { day: 4, title: "No worries about tomorrow", book: 'Mattheüs', chapter: 6, verseRange: '19-34', focus: "What are you worrying about most right now?" },
      { day: 5, title: "Do not judge - but do pray", book: 'Mattheüs', chapter: 7, verseRange: '1-20', focus: "What does Jesus say about the speck and the beam?" },
      { day: 6, title: "Built on the rock", book: 'Mattheüs', chapter: 7, verseRange: '21-29', focus: "What does the wise man do differently from the foolish man?" },
    ],
  },
  {
    id: 'paulus',
    type: 'Persoon',
    title: "Paul - apostle to the nations",
    description: "From fanatical persecutor to tireless apostle - how God's grace can turn a life completely around.",
    durationLabel: "6 lessons",
    startBook: 'Handelingen',
    startChapter: 9,
    startVersion: 'statenvertaling',
    image: photo('paulus'),
    about: [
      "Saul of Tarsus travels to Damascus with letters to arrest followers of Jesus. On the way a light from heaven flashes around him and he hears a voice: “Saul, Saul, why do you persecute Me?” The persecutor becomes the apostle who carries the gospel far beyond Israel.",
      "You follow him in six lessons: his conversion, his speech at the Areopagus in Athens, two chapters from the letter he wrote to the Philippians from prison, the end of Romans 8 and his last letter to Timothy, written with the end in sight.",
    ],
    outcomes: [
      "You know the story of Paul's conversion",
      "You see how Paul explained the gospel to Greeks who did not know the Scriptures",
      "You understand how Paul could write about joy while in prison",
      "You can explain what Romans 8 says about the love of God from which nothing can separate us",
    ],
    lessons: [
      { day: 1, title: "Conversion on the road to Damascus", book: 'Handelingen', chapter: 9, verseRange: '1-22', focus: "What happens to Paul on the way to Damascus?" },
      { day: 2, title: "Speaking at the Areopagus", book: 'Handelingen', chapter: 17, verseRange: '16-34', focus: "Which altar does Paul start talking about in Athens?" },
      { day: 3, title: "Christ is my life", book: 'Filippenzen', chapter: 1, verseRange: '1-30', focus: "Why is Paul glad, even though he is in prison?" },
      { day: 4, title: "Counting everything as loss", book: 'Filippenzen', chapter: 3, verseRange: '1-21', focus: "What matters more to Paul than everything he had?" },
      { day: 5, title: "More than conquerors", book: 'Romeinen', chapter: 8, verseRange: '28-39', focus: "According to Paul, what cannot separate us from the love of God?" },
      { day: 6, title: "Paul's farewell words", book: '2 Timotheüs', chapter: 4, verseRange: '1-22', focus: "What does Paul say about his own life as he looks back?" },
    ],
  },
  {
    id: 'psalmen',
    type: 'Onderwerp',
    title: "Psalms - praying with God's words",
    description: "Five psalms that take you from lament to praise - the Bible's full prayer book.",
    durationLabel: "5 lessons",
    startBook: 'Psalmen',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('psalmen'),
    about: [
      "The Psalms are a hundred and fifty prayers and songs, written by David and others over a span of centuries. They give thanks and complain, shout for joy and ask why, and show that you can come to God with everything - your doubt and your sorrow too.",
      "This study reads five psalms that together show the whole book: Psalm 1 as the gateway, Psalm 22 as a lament that ends in praise, Psalm 119 about God's Word, Psalm 139 about a God who knows you completely, and Psalm 150 as the final chord. On the cross Jesus prayed with the words of Psalm 22.",
    ],
    outcomes: [
      "You recognize different kinds of psalms, from lament to praise",
      "You understand why Psalm 22 comes back in the suffering of Jesus",
      "You learn to use the Psalms as words for your own prayer",
      "You see how the book of Psalms begins and ends",
    ],
    lessons: [
      { day: 1, title: "The way of the righteous", book: 'Psalmen', chapter: 1, verseRange: '1-6', focus: "What does the poet compare someone to who delights in reading God's word?" },
      { day: 2, title: "My God, why?", book: 'Psalmen', chapter: 22, verseRange: '1-31', focus: "What changes between the beginning and the end of this psalm?" },
      { day: 3, title: "The Word as a lamp", book: 'Psalmen', chapter: 119, verseRange: '1-40', focus: "Which verse about God's word speaks to you most?" },
      { day: 4, title: "God knows me completely", book: 'Psalmen', chapter: 139, verseRange: '1-24', focus: "How do you feel about the thought that God knows everything about you?" },
      { day: 5, title: "Praise the LORD", book: 'Psalmen', chapter: 150, verseRange: '1-6', focus: "What do you want to praise God for today?" },
    ],
  },
  {
    id: 'daniel',
    type: 'Boek',
    title: "Daniel - the whole book",
    description: "Twelve chapters, twelve lessons: staying faithful in exile and getting a view of what is coming.",
    durationLabel: "12 lessons",
    startBook: 'Daniël',
    startChapter: 1,
    startVersion: 'statenvertaling',
    image: photo('daniel'),
    suggestedRhythm: 'drie-per-week',
    suggestedDepth: 'diep',
    about: [
      "As a boy Daniel is carried off to Babylon, the great city of his day. There he has to live at the court of the king who destroyed his own country - and right there it becomes clear how far faithfulness to God reaches.",
      "The first six chapters tell what happened: a diet, a dream, a statue, a furnace, writing on a wall, a lions' den. The last six chapters show what Daniel saw: visions of kingdoms that come and go, and of a kingdom that remains.",
      "You read the book chapter by chapter, in order. Each lesson ends with the questions from the Daniel quiz about that very chapter.",
    ],
    outcomes: [
      "You know the storyline of Daniel from exile to the vision of the end times",
      "You understand why the first half tells stories and the second half shows visions",
      "You recognize the four kingdoms and what the book says about them",
      "You know how Daniel prayed, fasted and confessed - and why that is the heart of the book",
      "You can connect the pictures in Daniel with the New Testament",
    ],
    lessons: [
      { day: 1,  title: "At the court of Babylon",        book: 'Daniël', chapter: 1,  verseRange: '1-21', focus: "What does Daniel refuse to eat at the king's court?", estimatedMinutes: 14 },
      { day: 2,  title: "The dream of the statue",        book: 'Daniël', chapter: 2,  verseRange: '1-49', focus: "What happens to the statue in the king's dream?", estimatedMinutes: 18 },
      { day: 3,  title: "The fiery furnace",                book: 'Daniël', chapter: 3,  verseRange: '1-30', focus: "What do the three friends say to the king before they go into the furnace?", estimatedMinutes: 15 },
      { day: 4,  title: "Nebuchadnezzar is humbled", book: 'Daniël', chapter: 4, verseRange: '1-37', focus: "What did King Nebuchadnezzar have to learn?", estimatedMinutes: 15 },
      { day: 5,  title: "The writing on the wall",       book: 'Daniël', chapter: 5,  verseRange: '1-31', focus: "Which words appear on the wall?", estimatedMinutes: 14 },
      { day: 6,  title: "In the lions' den",             book: 'Daniël', chapter: 6,  verseRange: '1-28', focus: "What does Daniel do when praying is forbidden?", estimatedMinutes: 14 },
      { day: 7,  title: "The four beasts",                book: 'Daniël', chapter: 7,  verseRange: '1-28', focus: "Who receives a kingdom in this vision that lasts forever?", estimatedMinutes: 18 },
      { day: 8,  title: "The ram and the goat",              book: 'Daniël', chapter: 8,  verseRange: '1-27', focus: "Which animals does Daniel see in this vision?", estimatedMinutes: 16 },
      { day: 9,  title: "Daniel's prayer",          book: 'Daniël', chapter: 9,  verseRange: '1-27', focus: "Why does Daniel keep saying “we” when he prays?", estimatedMinutes: 18 },
      { day: 10, title: "The man by the river",          book: 'Daniël', chapter: 10, verseRange: '1-21', focus: "Why did the answer to Daniel's prayer come only after three weeks?", estimatedMinutes: 14 },
      { day: 11, title: "Kings of the North and the South",    book: 'Daniël', chapter: 11, verseRange: '1-45', focus: "What does verse 32 say about people who know God?", estimatedMinutes: 20 },
      { day: 12, title: "The end and the resurrection",    book: 'Daniël', chapter: 12, verseRange: '1-13', focus: "What is promised to those who awake?", estimatedMinutes: 14 },
    ],
  },
]
