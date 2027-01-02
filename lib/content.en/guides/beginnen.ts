import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/beginnen in English: the reading route for beginners. Quotes follow the Berean Standard Bible. */
export const GUIDE_START: Guide = {
  slug: "beginnen",
  path: "/bijbelstudie/beginnen",
  metadataKey: "guideStart",
  h1: "Bible study for beginners: how to start",
  intro:
    "Never studied the Bible before? This is a route, not a theory: how the Bible is put together, which book fits your question, and a thirty-day plan with a chapter for each day and one question to take with you.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 18,
  sections: [
    {
      id: "zo-zit-de-bijbel-in-elkaar",
      heading: "First: how the Bible is put together",
      body: [
        "The Bible isn't one book but a library: 66 books, written over a period of more than a thousand years, in Hebrew, Aramaic and Greek. Protestant Bibles have 39 books in the Old Testament and 27 in the New; Catholic editions have a few more books in the Old Testament.",
        "If you know which part of that library you're in, you read differently. You don't read a law like a poem, or a letter like a story. In a Protestant Bible the books are arranged in these six sections, in this order.",
        "Chapters and verses weren't part of the original text. The chapter divisions were added in the thirteenth century, and the verse numbers of the New Testament in 1551. So a chapter break sometimes falls in the middle of a thought: when in doubt, read the last verses of the previous chapter too.",
      ],
      list: [
        {
          title: "The Law: Genesis to Deuteronomy",
          text: "The five books of Moses. The beginning of the world, the patriarchs, the exodus from Egypt and the laws for Israel.",
        },
        {
          title: "History: Joshua to Esther",
          text: "Israel in the promised land: the judges, the kings, the exile in Babylon and the return.",
        },
        {
          title: "Poetry and wisdom: Job to Song of Solomon",
          text: "Prayers, songs and wisdom for life. This is where you find Psalms and Proverbs.",
        },
        {
          title: "The Prophets: Isaiah to Malachi",
          text: "Messages to Israel and the nations, often in vivid language and in poetry.",
        },
        {
          title: "Gospels and Acts: Matthew to Acts",
          text: "The life of Jesus, told four times, each from its own angle, and the beginning of the first churches.",
        },
        {
          title: "Letters and Revelation: Romans to Revelation",
          text: "Twenty-one letters to churches and individuals, and finally the prophetic book of Revelation.",
        },
      ],
      callout:
        "A reference such as Mark 4:35-41 means: the book of Mark, chapter 4, verses 35 through 41. All references in this guide are written this way.",
    },
    {
      id: "waar-beginnen",
      heading: "Where to start? Choose by your question",
      body: [
        "Not on page one. If you start at Genesis and read straight through, after a few weeks you land in Leviticus: sacrificial laws and purity rules that need a lot of background. That's where most beginners drop out, and it says nothing about their perseverance.",
        "So pick an entry point that fits what you want to know. The thirty-day plan below starts with Mark, but if one of the other questions suits you better, you can start there too.",
      ],
      list: [
        {
          title: "Who is Jesus, really?",
          text: "Mark. Sixteen chapters, short and told at a fast pace. It's also the book the plan below begins with.",
        },
        {
          title: "How does the story begin?",
          text: "Genesis 1 to 12: creation, the fall, the flood, the tower of Babel and the call of Abraham. The rest of the Bible keeps reaching back to these chapters.",
        },
        {
          title: "I need words for prayer, doubt or grief",
          text: "The Psalms. Start with Psalm 23, 42 and 139, and read one at a time. A psalm is a poem: read it slowly, preferably aloud.",
        },
        {
          title: "How do you live out faith day to day?",
          text: "James, five short chapters, or Proverbs: 31 chapters, one for each day of the month.",
        },
        {
          title: "How did the church begin?",
          text: "Acts, the sequel to the Gospel of Luke. Twenty-eight chapters about the first churches and the journeys of Paul.",
        },
        {
          title: "I don't have much time",
          text: "Ruth or Jonah, four chapters each. Finished in one evening, and still enough to think about for weeks.",
        },
      ],
      callout:
        "Save Leviticus, Ezekiel, Daniel and Revelation for later. They're worth no less, but they lean heavily on the rest of the Bible. After a few months they read very differently.",
    },
    {
      id: "een-dag",
      heading: "What a day looks like: fifteen minutes",
      body: [
        "The plan below doesn't ask for an hour a day. One chapter, one question, two sentences. You might begin with a short prayer for attention; beyond that, all you need is a Bible and a notebook.",
        "This is deliberately lighter than a full study. The first month is about building the habit and learning to observe what's there. Really digging into a chapter, with comparisons and commentaries, comes later: the complete guide to Bible study has a fuller plan for that.",
      ],
      steps: [
        {
          title: "Read the chapter once (5 minutes)",
          text: "Without stopping, the way you read a story. Skip what you don't understand for now.",
        },
        {
          title: "Answer the question of the day (5 minutes)",
          text: "Look back through the chapter. The questions are chosen so that the answer is in the text itself, not in a commentary.",
        },
        {
          title: "Write down two sentences (5 minutes)",
          text: "One sentence: what happens, or what is said? One sentence: which question remains? In a month those open questions will be your best study material.",
        },
      ],
    },
    {
      id: "dertig-dagen",
      heading: "The plan: thirty days, day by day",
      body: [
        "Four weeks, each with a catch-up day. You first read the Gospel of Mark, switch to the Psalms in week three and end with the letter to the Philippians: story, poetry and letter, the three kinds of writing you'll meet most often in the rest of the Bible.",
        "If you miss a day, carry on where you were and use the catch-up day. Starting over at day 1 is the fastest way to quit.",
      ],
      steps: [
        { title: "Day 1 - Mark 1", text: "What does the first verse say about Jesus, and what does the rest of the chapter show about him?" },
        { title: "Day 2 - Mark 2", text: "What do people take offense at in this chapter, and how does Jesus answer each time?" },
        { title: "Day 3 - Mark 3", text: "Who belongs with Jesus, and who doesn't? Notice what his family does in verse 21 and in verses 31-35." },
        { title: "Day 4 - Mark 4", text: "What question do the disciples ask at the end (verse 41), and why are they still afraid when the storm is already over?" },
        { title: "Day 5 - Mark 5", text: "Three people in desperate need. What do they have in common, and why is the story of Jairus interrupted halfway?" },
        { title: "Day 6 - Mark 6", text: "The account of the death of John the Baptist stands between the sending out and the return of the twelve disciples. Why might Mark have put it there?" },
        { title: "Day 7 - Catch-up day", text: "Catch up on a missed day, or read back over this week's notes. Which question came up more than once?" },
        { title: "Day 8 - Mark 7", text: "What makes a person unclean according to Jesus, and what doesn't (verses 14-23)?" },
        { title: "Day 9 - Mark 8", text: "Peter says who Jesus is (verse 29). Why do things go wrong between them right afterward (verses 31-33)?" },
        { title: "Day 10 - Mark 9", text: "Jesus speaks about his suffering again (verse 31). What are the disciples talking about on the way (verses 33-34)?" },
        { title: "Day 11 - Mark 10", text: "Set the request of James and John (verses 35-37) next to what Jesus says about himself in verse 45." },
        { title: "Day 12 - Mark 11", text: "The story of the fig tree is split in two, with the temple in between. What does one say about the other?" },
        { title: "Day 13 - Mark 12", text: "Which questions is Jesus asked in this chapter, by whom, and with what intention?" },
        { title: "Day 14 - Catch-up day", text: "Catch up on a missed day, or look up the three times Jesus foretells his suffering: Mark 8:31, 9:31 and 10:33-34. What do the disciples do right after each one?" },
        { title: "Day 15 - Mark 13", text: "The hardest chapter in Mark. Write down what you don't understand, and notice which call keeps returning at the end." },
        { title: "Day 16 - Mark 14", text: "Set Peter's promise (verses 29-31) next to what he does at the end of the chapter (verses 66-72)." },
        { title: "Day 17 - Mark 15", text: "Who says who Jesus is in this chapter? Read verse 39 and then turn back to the first verse of Mark." },
        { title: "Day 18 - Mark 16", text: "How do the women react to what they hear at the tomb (verse 8)? Some editions note at verses 9-20 that the earliest manuscripts end at verse 8." },
        { title: "Day 19 - Psalm 1", text: "Which two ways does this psalm describe, and with which images?" },
        { title: "Day 20 - Psalm 23", text: "Halfway through, the picture changes: from shepherd to host. At which verse does that happen?" },
        { title: "Day 21 - Catch-up day", text: "Catch up on a missed day, or look back: poetry reads differently from a story. What did you do differently with the psalms than with Mark?" },
        { title: "Day 22 - Psalm 51", text: "First read the heading of the psalm and then 2 Samuel 12:1-13. What are all the things David asks of God in this psalm?" },
        { title: "Day 23 - Psalm 139", text: "Where does the writer's wonder turn into a prayer at the end (verses 23-24)?" },
        { title: "Day 24 - Philippians 1", text: "Paul is in chains (verse 13). What is he still glad about?" },
        { title: "Day 25 - Philippians 2", text: "Which examples does Paul hold up to his readers? Besides Christ (verses 5-11), also look at Timothy and Epaphroditus." },
        { title: "Day 26 - Philippians 3", text: "What did Paul once count as gain (verses 4-6), and why does he now write it off as loss (verses 7-8)?" },
        { title: "Day 27 - Philippians 4", text: "Paul says he has learned to be content (verses 11-13). Where did he learn that?" },
        { title: "Day 28 - Catch-up day", text: "The last catch-up day. Finish what's still open, so you start the final two days with a complete notebook." },
        { title: "Day 29 - Read back over your notes", text: "Everything from the past four weeks. Underline the three questions that are still open." },
        { title: "Day 30 - Choose your next book", text: "Choose based on one of those three questions. After Mark, Acts is a natural next step, or an entry point from the list above." },
      ],
    },
    {
      id: "eerste-vragen",
      heading: "Questions you'll run into in the first weeks",
      body: [
        "While reading Mark and the Psalms, almost every beginner runs into the same questions. Here are short answers, so they don't hold you up for a whole evening.",
      ],
      list: [
        {
          title: "Why is LORD sometimes in capital letters?",
          text: "That's how many English Bibles, including the Berean Standard Bible and the King James Version, render God's personal name in Hebrew, which appears thousands of times in the Old Testament. When you see “Lord” in regular letters, it usually translates a different word that means “lord”.",
        },
        {
          title: "Who are the Pharisees and the scribes?",
          text: "The Pharisees were a movement of devout Jews who wanted to keep the law down to the smallest detail; the scribes were experts in that law and its interpretation. In Mark they are often Jesus' opponents, but not all of them: in Mark 12:28-34 Jesus tells a scribe that he is not far from the kingdom of God.",
        },
        {
          title: "Why does Jesus so often tell people not to say anything?",
          text: "You notice it right away in Mark, for example in 1:44 and 8:30. Scholars call it the “messianic secret”. A common explanation is that Jesus doesn't want to be known as a miracle worker or political liberator before it's clear what kind of Messiah he is. Hold on to it as a question: from chapter 8 on it becomes clearer.",
        },
        {
          title: "What does “Son of Man” mean?",
          text: "It's what Jesus calls himself most often. The phrase goes back to Daniel 7:13-14, where “One like the Son of Man” comes with the clouds of heaven and receives dominion from God. At the same time you can hear the plain sense of “human being” in it. In Mark 8:31 and 10:45 you see both sides.",
        },
        {
          title: "Why don't Psalm verse numbers match in every Bible?",
          text: "Hebrew Bibles, and Bibles in some other languages, count the heading above a psalm as a verse, sometimes as two. Most English translations start counting at the first line of the song, so the numbers can differ by one or two. If you look up a psalm verse, use the numbering of your own translation.",
        },
        {
          title: "What do I do with a text that shocks me or that I can't believe?",
          text: "Write it down and keep reading. Many beginners get stuck on a harsh story or a sharp saying. That's no reason to stop, but a good question for later: for a commentary, a Bible study group or someone who has been at it longer.",
        },
      ],
    },
    {
      id: "valkuilen-eerste-maand",
      heading: "Pitfalls in the first month",
      body: [
        "The mistakes beginners make are rarely in the interpretation. They're in the approach: too much, too fast, too expensive. Here are six you can avoid once you know them.",
      ],
      list: [
        {
          title: "Starting with a one-year plan",
          text: "A schedule to read the whole Bible in a year asks for three or four chapters a day and brings you to Leviticus around February. For a first month, one chapter a day is enough.",
        },
        {
          title: "Starting over after a missed day",
          text: "If you go back to day 1 after a missed week, you'll read Mark 1 five times and Mark 16 never. Carry on where you were.",
        },
        {
          title: "Looking up every unfamiliar word right away",
          text: "Then you never reach the end of a chapter. Underline the word and look up one at most when you're done.",
        },
        {
          title: "Reading only the well-known verses",
          text: "Familiar verses give you something to hold on to, but no overview. Reading a whole book straight through shows where those verses belong and what surrounds them.",
        },
        {
          title: "Wanting to buy everything first",
          text: "A study Bible, three commentaries and a new app, before you've read a single chapter. Start with a Bible and a notebook, and look for a tool only when you have a question that calls for it.",
        },
        {
          title: "Comparing yourself with others",
          text: "In a group or a church it can seem as if everyone already knows everything. They too once started at chapter one, and most of them have questions they don't ask out loud.",
        },
      ],
    },
    {
      id: "na-dertig-dagen",
      heading: "After the thirty days",
      body: [
        "After a month you have a habit, a notebook full of questions and a first feel for three kinds of Bible writing. The next step is choosing where to go: keep reading, or go deeper.",
      ],
      list: [
        {
          title: "Keep reading",
          text: "Acts follows on from the Gospels and tells what happened next. Or read Luke, a longer Gospel, while Mark is still fresh in your mind: you'll see right away what Luke adds.",
        },
        {
          title: "Choose a method",
          text: "If you want to study one passage thoroughly, pick the method that fits your question: inductive, topical, character or word study. The page about Bible study methods works out each one with an example.",
        },
        {
          title: "Follow a guided study",
          text: "In BibleLeap you can study any chapter in six steps: introduction, Bible background, reading, going deeper, quiz and application. It's free, and your progress is saved.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Which book of the Bible should a beginner read first?",
      a: "Mark: sixteen short chapters, from the baptism of Jesus to his resurrection, finished in a little over two weeks. If you're looking for something else, choose by your question: Genesis 1 to 12 for the beginning of the story, the Psalms for prayer and doubt, James for daily life, or Ruth and Jonah if you have little time.",
    },
    {
      q: "How much time does the thirty-day plan take each day?",
      a: "About fifteen minutes: read one chapter, answer the question of the day and write down two sentences. Every seventh day is a catch-up day, so a busy day doesn't have to break the plan.",
    },
    {
      q: "What do I do if I miss a day of the plan?",
      a: "Carry on where you left off and use the catch-up day at the end of the week. Don't go back to day 1: if you keep starting over, you never get past the first chapter.",
    },
    {
      q: "Which translation should I use for this plan?",
      a: "Any translation works; the verse references follow the numbering used in most English Bibles. In BibleLeap you can read the Berean Standard Bible, which reads clearly, and now and then set the King James Version or the World English Bible next to it. Where they differ, there's often a good question.",
    },
    {
      q: "Can I do the plan with someone else?",
      a: "Yes, and it helps you stick with it. Read the same chapter on the same day and send each other your two sentences. Talking through the open questions once a week is enough.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Bible study: the complete guide",
      description: "What Bible study is, and a plan for really digging into one chapter.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Bible study methods",
      description: "Six methods for after the first month, each with an example.",
    },
    {
      href: "/bijbelboeken/markus",
      label: "The book of Mark",
      description: "Background and outline of the book the plan begins with.",
    },
    {
      href: "/bijbelboeken/psalmen",
      label: "The book of Psalms",
      description: "Background on the psalms in weeks three and four.",
    },
    {
      href: "/bijbelboeken/filippenzen",
      label: "The letter to the Philippians",
      description: "Background on the letter the plan ends with.",
    },
    {
      href: "/studies",
      label: "Guided studies",
      description: "Study any chapter step by step, free.",
    },
  ],
};
