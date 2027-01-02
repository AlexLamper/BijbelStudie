import type { Topic } from "./types";

/** /bijbel-over/geloof - "what does the bible say about faith", "what is faith according to the bible". */
export const TOPIC_GELOOF: Topic = {
  slug: "geloof",
  subject: "faith",
  label: "Faith",
  group: "god-en-geloof",
  description:
    "What does the Bible say about faith? What faith is according to Hebrews 11, how Abraham and Habakkuk believed, and how faith and good works fit together.",
  summary: "What faith is, how you get it, and how faith and works fit together.",
  answer:
    "In the Bible, faith means trusting God: taking him at his word and building your life on him. It isn't a leap in the dark, but trust in a God who has shown he can be relied on, above all in Jesus Christ. According to the New Testament you are made right with God through that faith - not through good works - and a living faith shows in the way you live.",
  keywords: [
    "what does the bible say about faith",
    "what is faith according to the bible",
    "hebrews 11 1",
    "faith and works",
    "bible verses about faith",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "wat-is-geloof",
      heading: "What does the Bible mean by faith?",
      body: [
        "The Hebrew word for believing is related to “amen”: firmness, reliability. To believe is to lean on something solid. The Greek word pistis in the New Testament means “faith” as well as “trust” and “faithfulness.”",
        "So faith always has content (what you believe about God) and a relationship (whom you trust). One without the other falls short. You can know the right things about God without trusting him - “even the demons believe,” James writes (2:19) - and you can “trust” without knowing whom.",
      ],
    },
    {
      id: "geloof-oude-testament",
      heading: "Faith in the Old Testament",
      body: [
        "If you think faith only begins in the New Testament, think again. Paul builds his teaching on faith on two Old Testament texts.",
      ],
      passages: [
        {
          book: "genesis",
          chapter: 15,
          verses: "1-6",
          quote: "Abram believed the LORD, and it was credited to him as righteousness.",
          text: "Abram gets a promise that is humanly impossible: as many descendants as there are stars. All he has is God's word, and he trusts it. Paul quotes this verse as the prime example (Romans 4:3).",
        },
        {
          book: "habakuk",
          chapter: 2,
          verses: "1-4",
          quote: "the righteous will live by faith",
          text: "Habakkuk sees injustice and an invasion on the way. He gets no explanation, just this promise. Faith here means holding on to God while you don't yet understand what he's doing. The New Testament quotes this verse three times.",
        },
        {
          book: "daniel",
          chapter: 3,
          verses: "16-18",
          text: "Shadrach, Meshach and Abednego trust that God can rescue them from the fiery furnace - “but even if He does not” (verse 18), they will stay true to him. Faith isn't being sure things will turn out well, but being sure whom you belong to.",
        },
      ],
    },
    {
      id: "geloof-nieuwe-testament",
      heading: "Faith in the New Testament",
      body: [
        "In the New Testament, faith centers on Jesus. The Gospels show how different it can look: the Roman centurion who knows one word is enough (Matthew 8:5-13), and the father who cries out, “I do believe; help my unbelief!” (Mark 9:24). Both get help.",
      ],
      passages: [
        {
          book: "hebreeen",
          chapter: 11,
          verses: "1-6",
          quote: "Now faith is the assurance of what we hope for and the certainty of what we do not see.",
          text: "This doesn't describe blind faith, but a trust that gives you solid footing about what God has promised. The rest of the chapter shows what that looks like: people who got moving on God's word.",
        },
        {
          book: "romeinen",
          chapter: 3,
          verses: "21-28",
          quote: "For we maintain that a man is justified by faith apart from works of the law.",
          text: "This is the heart of the Reformation. No one can make themselves right with God through achievements. God declares people righteous because of what Christ did, and faith is the empty hand that receives it.",
        },
        {
          book: "jakobus",
          chapter: 2,
          verses: "14-26",
          quote: "faith by itself, if it does not result in action, is dead.",
          text: "James isn't contradicting Paul. He's addressing people who say they believe but send a hungry brother away without food. Paul says you aren't saved by works. James says real faith never stays without them.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Faith is believing something without evidence",
      text: "Biblical faith is not a leap in the dark. Luke wrote his Gospel after careful investigation (Luke 1:1-4), and Paul points to hundreds of witnesses to Jesus' resurrection (1 Corinthians 15:3-8). Faith reaches further than what you can prove, but it doesn't go against reason.",
    },
    {
      title: "Strong faith means fewer problems",
      text: "Alongside victories, Hebrews 11 mentions believers who were tortured and wandered in poverty (verses 35-38). Faith is no insurance against hardship.",
    },
    {
      title: "You need enough faith first",
      text: "Jesus says faith the size of a mustard seed is already enough (Luke 17:6). What matters isn't how big your faith is, but how great the God is that it rests on.",
    },
  ],
  practiceHeading: "How does faith grow?",
  practice: [
    {
      title: "Read the witnesses",
      text: "Start with a Gospel, such as Mark or John. John wrote his book with a goal: “so that you may believe” (John 20:31).",
    },
    {
      title: "Tell God honestly",
      text: "The father's prayer in Mark 9 can be yours too: I believe, help my unbelief.",
    },
    {
      title: "Do what you already know",
      text: "Faith grows by doing. Pick one thing you know God asks of you, and do it this week.",
    },
    {
      title: "Find company",
      text: "In the Bible, faith is rarely a solo effort. A church, a Bible study group or a friend to read with will keep you going (Hebrews 10:24-25).",
    },
  ],
  faqs: [
    {
      q: "Are you saved by faith or by works?",
      a: "According to the New Testament: “by grace you have been saved through faith” (Ephesians 2:8-9). Good works aren't a condition but a result: when God has accepted you, you start to live differently (Ephesians 2:10). Paul and James each stress one side of the same thing.",
    },
    {
      q: "Can you believe and still have doubts?",
      a: "Yes. The Bible is full of believers who doubted, from the psalm writers to Thomas and John the Baptist. Doubt isn't the opposite of faith; deliberately rejecting God is.",
    },
    {
      q: "How do you get faith?",
      a: "“Faith comes by hearing, and hearing by the word of Christ” (Romans 10:17). Faith is born and grows as you listen to God's word. It's a gift from God (Ephesians 2:8), so you can ask him for it.",
    },
  ],
  relatedTopics: ["twijfel", "genade", "hoop"],
  related: [
    {
      href: "/studies/abraham",
      label: "Study: The faith of Abraham",
      description: "From Ur to the promised land, with Genesis 15 and Hebrews 11.",
    },
    {
      href: "/bijbelboeken/hebreeen",
      label: "Hebrews",
      description: "With chapter 11, the line of witnesses to faith from Abel to the prophets.",
    },
    {
      href: "/bijbelboeken/jakobus",
      label: "James",
      description: "About faith that shows in what you do.",
    },
    {
      href: "/studies/daniel",
      label: "Study: Daniel - the whole book",
      description: "Staying faithful in exile, with the fiery furnace and the lions' den.",
    },
  ],
};
