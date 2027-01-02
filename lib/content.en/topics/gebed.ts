import type { Topic } from "./types";

/** /bijbel-over/gebed - "what does the bible say about prayer", "how to pray according to the bible". */
export const TOPIC_GEBED: Topic = {
  slug: "gebed",
  subject: "prayer",
  label: "Prayer",
  group: "god-en-geloof",
  description:
    "What does the Bible say about prayer? How Jesus taught us to pray, what the Psalms teach, whether God answers every prayer and how to get started.",
  summary: "How Jesus taught us to pray, and why you can bring anything to God.",
  answer:
    "The Bible describes prayer as talking with God, whom you can call Father because Jesus opened the way. You can bring him everything: praise, thanks, guilt, questions and complaints. Prayer isn't a technique for talking God into something. It's trusting that he hears and knows better than you do.",
  keywords: [
    "what does the bible say about prayer",
    "what does the bible say about praying",
    "how to pray according to the bible",
    "bible verses about prayer",
    "lord's prayer meaning",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "bidden-oude-testament",
      heading: "Prayer in the Old Testament",
      body: [
        "The Old Testament shows all kinds of prayer. Abraham pleads for Sodom (Genesis 18), Moses for the people who worshiped the golden calf, and Nehemiah shoots up a quick prayer before answering the king (Nehemiah 2:4). The book of Psalms is a whole prayer book, with songs of praise next to laments - and with Psalm 88, which ends without a ray of light.",
      ],
      passages: [
        {
          book: "1-samuel",
          chapter: 1,
          verses: "9-18",
          quote: "I have poured out my soul before the LORD.",
          text: "Hannah prays with such distress that Eli the priest thinks she's drunk. Her prayer is no tidy formula but a soul being poured out. God takes it seriously and answers her.",
        },
        {
          book: "psalmen",
          chapter: 62,
          verses: "8",
          quote: "pour out your hearts before Him. God is our refuge.",
          text: "Almost the same words as Hannah's. The Psalms teach that you don't have to be polite and proper with God. Laments like Psalms 13 and 22 start with “how long?” and “why?” and they're right there in the Bible.",
        },
        {
          book: "daniel",
          chapter: 6,
          verses: "10",
          text: "When prayer is banned, Daniel goes home and kneels, with his windows open toward Jerusalem, three times a day, “just as he had done before.” His prayer in the crisis rests on a habit he'd had for a long time.",
        },
      ],
    },
    {
      id: "jezus-leert-bidden",
      heading: "Jesus teaches us to pray: the New Testament",
      body: [
        "Jesus prays a lot himself, often alone and sometimes all night (Luke 6:12). When his disciples ask, “Lord, teach us to pray” (Luke 11:1), he doesn't give them a theory but a sample prayer.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 6,
          verses: "5-13",
          quote: "Our Father in heaven, hallowed be Your name.",
          text: "The Lord's Prayer starts with God: his name, his kingdom, his will. Only then come daily bread, forgiveness and protection. Just before it, Jesus warns against praying to be noticed and against babbling on with many words (verse 7). What matters is real words, not lots of words.",
        },
        {
          book: "lukas",
          chapter: 18,
          verses: "1-8",
          quote: "to pray at all times and not lose heart",
          text: "A widow keeps pressing an unjust judge until he gives her justice. Jesus argues from the lesser to the greater: if even this judge listens, how much more will God.",
        },
        {
          book: "mattheus",
          chapter: 26,
          verses: "36-46",
          quote: "Yet not as I will, but as You will.",
          text: "In Gethsemane Jesus asks honestly whether the cup can pass from him, and at the same time surrenders to his Father's will. That's what prayer looks like: asking boldly and trusting God with what he does.",
        },
        {
          book: "romeinen",
          chapter: 8,
          verses: "26-27",
          quote: "For we do not know how we ought to pray, but the Spirit Himself intercedes for us with groans too deep for words.",
          text: "Paul admits that he doesn't always know what to pray either. If you have no words, this is a great comfort: your prayer doesn't depend on how well you can put it.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Prayer is a way to talk God into things",
      text: "God isn't an opponent you have to win over: “your Father knows what you need before you ask Him” (Matthew 6:8). You don't pray to inform God, but because he wants you to live with him and trust him.",
    },
    {
      title: "If you have enough faith, you'll get what you ask",
      text: "Praying “in Jesus' name” (John 14:13) isn't a formula at the end of a prayer. It means praying in line with who he is. Paul asked three times to be freed from the “thorn in my flesh” and got a different answer: “My grace is sufficient for you” (2 Corinthians 12:9). A “no” doesn't mean you didn't believe enough.",
    },
    {
      title: "There's a right way to pray",
      text: "In the Bible people pray standing, kneeling and lying down, out loud and silently, at length and in one sentence. Posture, time and place are free; what counts is a sincere heart.",
    },
  ],
  practiceHeading: "How do you start praying?",
  practice: [
    {
      title: "Use the Lord's Prayer as a guide",
      text: "Take each line as a topic: God's name, his kingdom and will, what you need today, forgiveness, protection. Fill it in with your own words.",
    },
    {
      title: "Pray the Psalms",
      text: "Read a psalm and turn it into your own prayer. It gives you words for what you can't say yourself, including complaint and doubt.",
    },
    {
      title: "Pick a set time",
      text: "Daniel prayed at set times. A regular moment - at breakfast, before bed - makes prayer a habit instead of a last resort.",
    },
    {
      title: "Keep track of what you pray for",
      text: "Write down what you pray for and when. Looking back, you'll often see how God answered, sometimes differently from what you asked.",
    },
  ],
  faqs: [
    {
      q: "How should you pray according to the Bible?",
      a: "There's no fixed formula. Jesus gave the Lord's Prayer as an example: start with God, then bring him your needs, your guilt and your worries. Paul adds: “with thanksgiving” (Philippians 4:6). Honesty matters more than beautiful words.",
    },
    {
      q: "Why pray if God already knows everything?",
      a: "Because prayer isn't about passing on information but about relationship. Jesus says precisely that the Father knows what you need, and follows it with the Lord's Prayer (Matthew 6:8-9). God chooses to work through prayer: “The prayer of a righteous man has great power to prevail” (James 5:16).",
    },
    {
      q: "Does God answer every prayer?",
      a: "God hears every prayer of those who call on him, but he doesn't always answer the way they ask. Sometimes the answer is yes, sometimes no, sometimes wait. Jesus himself wasn't given the way out he asked for in Gethsemane. The Bible promises that God gives good gifts (Matthew 7:11), not that he grants every wish.",
    },
    {
      q: "Is it okay to complain to God or be angry in prayer?",
      a: "Yes. Many of the psalms are laments, and Job and Jeremiah pour out their anger and grief to God too. The difference from grumbling about God is that you say it to him: complaining in prayer is a form of trust.",
    },
  ],
  relatedTopics: ["dankbaarheid", "twijfel", "zorgen"],
  related: [
    {
      href: "/studies/bergrede",
      label: "Study: The Sermon on the Mount",
      description: "Six lessons on Matthew 5 to 7, including the Lord's Prayer.",
    },
    {
      href: "/studies/psalmen",
      label: "Study: Psalms - praying with God's words",
      description: "Five psalms, from lament to praise.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bible study for beginners",
      description: "How reading the Bible and praying can become a daily habit.",
    },
  ],
};
