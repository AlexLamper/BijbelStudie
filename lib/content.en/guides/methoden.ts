import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/methoden in English. */
export const GUIDE_METHODS: Guide = {
  slug: "methoden",
  path: "/bijbelstudie/methoden",
  metadataKey: "guideMethods",
  h1: "Bible study methods: 6 proven approaches",
  intro:
    "Six ways to study a passage of the Bible, each with when to use it, how to do it and a concrete example you can start with today.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 14,
  sections: [
    {
      id: "welke-methode",
      heading: "Which method fits your question?",
      body: [
        "A method isn't a ritual but a tool. You choose it based on the question you have, just as you wouldn't reach for a screwdriver to drive a nail. Together, the six below cover almost everything you'll run into in Bible study.",
        "In practice most people combine two: a book study as the steady backbone, plus a word study or topical study as soon as a question comes up.",
      ],
      list: [
        { title: "I don't understand this passage", text: "Inductive study or verse-by-verse analysis." },
        { title: "What does the Bible say about X?", text: "Topical study." },
        { title: "Who was this person, really?", text: "Character study." },
        { title: "What is this book about as a whole?", text: "Book study." },
        { title: "What exactly does this word mean?", text: "Word study." },
      ],
    },
    {
      id: "inductief",
      heading: "1. Inductive Bible study",
      body: [
        "The inductive method is the best known and the safest. It makes you take the three steps in order: observe, interpret, apply. The idea is that you draw conclusions out of the text (inductive) instead of putting conclusions into it (deductive).",
        "Observation is the stage most people rush through. You note what is literally there: who, what, where, when, repetitions, contrasts, cause-and-effect words such as “therefore” and “for”, and anything that strikes you even if you don't know why. Only when you see nothing new do you move on to interpreting.",
        "Interpreting means asking: what did this mean to those who first heard it? That's where context, background and commentaries come in. Application really does come last, and it follows from the interpretation instead of going around it.",
      ],
      steps: [
        { title: "Read it three times", text: "First for the flow, then with a pen, then aloud. Reading aloud makes you hear things you skip over on the page." },
        { title: "Mark systematically", text: "Use fixed signs: circle repeated words, underline contrasts, note time markers in the margin." },
        { title: "Write down five questions", text: "Preferably questions you can't answer yet." },
        { title: "Look at the context", text: "What comes before, what follows, and where does this passage sit in the book as a whole?" },
        { title: "State the core", text: "One sentence. If it takes two, you're not there yet." },
        { title: "One application", text: "Concrete enough that you can check a week from now whether it happened." },
      ],
      callout:
        "An example to practice on: Philippians 2:1-11. As you observe, watch for every word that signals a result, and for the movement down and up again in the hymn.",
    },
    {
      id: "verzenanalyse",
      heading: "2. Verse-by-verse analysis",
      body: [
        "Verse analysis goes one layer deeper than the inductive method: you take one verse or a short passage and work through it word by word. It works very well with dense texts - the letters of Paul, the prologue of John, the Beatitudes - where three thoughts can be stacked in a single sentence.",
        "The heart of it is taking the sentence apart. What is the main clause? Which clauses hang from it, and what do they do: reason, purpose, result, condition, time? Lay out the grammar of Romans 8:1 and you see right away where the weight lies.",
      ],
      steps: [
        { title: "Copy out the verse", text: "By hand. That forces you to read slowly, and you notice words you skipped while reading." },
        { title: "Split it into parts", text: "Put each clause on its own line, indented under the main clause it belongs to." },
        { title: "Name the connecting words", text: "“For”, “in order that”, “so that”, “although”, “because” - each of these steers the meaning of what follows." },
        { title: "Define the key words", text: "What does this word mean here, given how the same writer uses it elsewhere?" },
        { title: "Paraphrase", text: "Write the verse in your own words, longer than the original. Where you get stuck, there's something you haven't understood yet." },
      ],
      callout:
        "Example: Ephesians 2:8-10. Pull apart the phrases that say what salvation is not from, and notice where verse 10 turns the argument in a direction you might not expect.",
    },
    {
      id: "thematisch",
      heading: "3. Topical Bible study",
      body: [
        "In a topical study you follow one subject through Scripture: prayer, forgiveness, justice, money, suffering, hospitality. It's the quickest way to get a broad picture, and the method with the greatest risk. Whoever searches will always find something, and it's tempting to skip the texts that don't fit the picture.",
        "The safeguard is simple: first gather all the relevant passages before you draw conclusions, and deliberately note the texts that go against your theory. Those are the most interesting.",
        "Also watch for development. A theme can look different in the Old Testament than in the New. Usually that isn't a contradiction but a line that is heading somewhere.",
      ],
      steps: [
        { title: "Narrow the topic", text: "“Prayer” is too big. “What does the New Testament teach about persistent prayer” is workable." },
        { title: "Gather the texts", text: "Search for several words, not just the most obvious one. For prayer also: call, cry out, plead, ask." },
        { title: "Group them", text: "Put together the passages that say the same thing, and set the exceptions apart." },
        { title: "Read each in its context", text: "Not one verse on its own, but the paragraph around it. This is where half of the supposed proof texts fall away." },
        { title: "Write down the conclusion and the tension", text: "What is clear, and what remains as a question?" },
      ],
      callout:
        "Example: the theme of the foreigner, from Leviticus 19:34 through Ruth and Jonah to Ephesians 2. Notice what each step adds.",
    },
    {
      id: "biografisch",
      heading: "4. Character study",
      body: [
        "In a character study you follow one person: Abraham, Joseph, Ruth, David, Peter, Paul. It's the most approachable method, because stories are easier to hold on to than arguments, and there's a timeline built in.",
        "The risk is moralism: reducing the story to “be like Daniel” or “don't be like Saul”. Most people in the Bible are too complex for that. David is both the man after God's own heart and the man who had Uriah killed, and the story doesn't present those as separate chapters.",
        "A stronger question than “what can I learn from this person” is: what is God doing in this life, and where does it go wrong? Then the person stays human and the story doesn't go flat.",
      ],
      steps: [
        { title: "Gather all the passages", text: "Including later references elsewhere - Hebrews 11 and the letters often add something." },
        { title: "Draw a timeline", text: "Events in order, with age and place where known." },
        { title: "Watch for turning points", text: "Where does this life change direction, and what leads up to it?" },
        { title: "Note relationships", text: "Who influences this person, and whom does this person influence?" },
        { title: "Ask what God is doing", text: "Not only what the person does. Often that is the real storyline." },
      ],
      callout:
        "Example: Peter, from Luke 5 through Matthew 16 and the denial to John 21 and Acts 10. Five moments, one line.",
    },
    {
      id: "boekstudie",
      heading: "5. Book study",
      body: [
        "A book study is the most complete method and takes the most time. You take one book of the Bible and work through it from beginning to end, paying attention to structure, purpose and the place of each passage within the whole.",
        "Always begin by reading the book in one go, however long it is. Without that overview you won't know where you are by chapter 4. With short books - Philippians, Ruth, Jonah, Malachi - that's quickly done; for Isaiah you'll need to set aside an afternoon.",
        "Then look for the structure. Where are the hinges? Almost every book of the Bible has one or two, and once you find them you understand the design. Mark turns on chapter 8; Ephesians on 4:1; Romans on the shift at chapter 12.",
      ],
      steps: [
        { title: "Read the book in one go", text: "In one sitting, without notes. Just for the whole." },
        { title: "Find the background", text: "Who is writing, to whom, why, and what is the situation? The book itself often tells you." },
        { title: "Make your own outline", text: "Divide the book into blocks and give each a title in your own words." },
        { title: "Work block by block", text: "Only now the details, with the whole structure in your head." },
        { title: "State the purpose", text: "In one sentence: why was this book written?" },
      ],
      callout:
        "An example to start small: Philippians. Four chapters, one sitting, and a clear purpose you can find for yourself.",
    },
    {
      id: "woordstudie",
      heading: "6. Word study",
      body: [
        "In a word study you follow one Hebrew or Greek word through Scripture. It often gives the most insight per minute, because you see right away that one English word sometimes translates two different originals - and the other way around.",
        "You don't need to know the languages. An interlinear view that lines up the original text word for word is enough to see which word stands where. From there you look up where the same word appears elsewhere.",
        "The classic mistake is to derive a word's meaning from its origin or from its parts. Words mean what they mean in use, not what their etymology suggests. The second mistake is to cram every meaning of a word into one passage; in Greek too, a word means only one thing in any given place.",
      ],
      steps: [
        { title: "Choose one word in one verse", text: "Preferably a word that carries the sentence, not an article or preposition." },
        { title: "Look up the original word", text: "Using an interlinear view or the original text feature at the verse." },
        { title: "Gather the occurrences", text: "First within the same book, then by the same writer, then more widely." },
        { title: "Group them by use", text: "Which meanings do you see? Put the passages together by meaning." },
        { title: "Choose the meaning that fits your verse", text: "Based on the immediate context, not on which meaning sounds most beautiful." },
      ],
      callout:
        "Example: the Greek words behind “love” in John 21:15-17. Two different words in one conversation - and the debate over whether that matters is an instructive study in itself.",
    },
    {
      id: "combineren",
      heading: "Combining methods",
      body: [
        "In practice almost everyone uses more than one method, and that's exactly how it should be. A workable mix for a year of Bible study looks something like this: a book study as the steady base, a verse analysis whenever you hit a dense passage, a word study when a term won't let you go, and once a quarter a topical study on something you're facing in your own life.",
        "Whatever you choose, hold on to one thing: write down what you find. Bible study without notes is Bible reading that thinks too much of itself.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the inductive Bible study method?",
      a: "The inductive method works in three fixed steps: observe (what does it literally say?), interpret (what did it mean to the first readers?) and apply (what does it mean now?). The order is essential - if you start with application, you read your own situation into the text.",
    },
    {
      q: "Which Bible study method is best for beginners?",
      a: "The inductive method on a short narrative passage. Mark is a good starting point: short, fast-moving and concrete. A character study also works well, because a story is easier to hold on to than an argument.",
    },
    {
      q: "Can I do a word study without knowing Greek or Hebrew?",
      a: "Yes. An interlinear view lines up the original text word for word, so you can see which original word stands where. From there you look up where the same word appears elsewhere. Knowing the language makes it richer, but it isn't required.",
    },
    {
      q: "How do I avoid reading my own opinion into the text?",
      a: "Finish the observation stage completely before you start interpreting, deliberately note the texts that go against your conclusion in a topical study, and consult at least one commentary or another person. If you never invite disagreement, you'll always find what you already thought.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Bible study: the complete guide",
      description: "Back to the main guide on Bible study.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bible study for beginners",
      description: "A thirty-day plan.",
    },
    {
      href: "/bijbelboeken",
      label: "The 66 books of the Bible",
      description: "Pick a book for your first book study.",
    },
    {
      href: "/studies",
      label: "Guided studies",
      description: "Studies where these methods are already worked out.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Online Bible study",
      description: "What works better digitally than on paper - and what doesn't.",
    },
    {
      href: "/bijbelstudie/gratis",
      label: "Free Bible study",
      description: "Free resources at a glance.",
    },
    // The books this guide uses as its worked examples, so a reader who wants
    // to try one lands on the book's own introduction.
    {
      href: "/bijbelboeken/filippenzen",
      label: "Philippians",
      description: "The example for the inductive method and the book study: four chapters, one sitting.",
    },
    {
      href: "/bijbelboeken/efeziers",
      label: "Ephesians",
      description: "The example for verse analysis, with the hinge at 4:1.",
    },
    {
      href: "/bijbelboeken/ruth",
      label: "Ruth",
      description: "Short enough for a first book study, and a person to follow in a character study.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Bible study questions and answers",
      description: "Observing, interpreting and applying, worked out on three well-known passages.",
    },
    {
      href: "/bijbel-over",
      label: "What does the Bible say about ...?",
      description: "Fear, forgiveness, prayer, grief and more: the key passages on each topic.",
    },
  ],
};
