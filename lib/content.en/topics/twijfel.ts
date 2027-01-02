import type { Topic } from "./types";

/** /bijbel-over/twijfel - "what does the bible say about doubt", "is it ok to doubt as a christian". */
export const TOPIC_TWIJFEL: Topic = {
  slug: "twijfel",
  subject: "doubt",
  label: "Doubt",
  group: "god-en-geloof",
  description:
    "What does the Bible say about doubt? From Asaph and John the Baptist to Thomas: why doubt isn't the same as unbelief and how to face it as a Christian.",
  summary: "From Asaph to Thomas: why doubt isn't the same as unbelief.",
  answer:
    "The Bible is remarkably honest about doubt. Psalm writers, prophets, John the Baptist and the disciples all had doubts, and God didn't push them away but engaged with their questions. In the Bible, doubt isn't the same as unbelief: it's a struggle within faith, and the way through usually runs through honest prayer, Scripture and other believers.",
  keywords: [
    "what does the bible say about doubt",
    "doubting god",
    "is it ok to doubt as a christian",
    "doubt and faith",
    "doubting thomas",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "twijfel-oude-testament",
      heading: "Doubt in the Old Testament",
      body: [
        "Large parts of the Old Testament were written by people who didn't understand what God was doing. Habakkuk opens his book asking how long he must cry out without God listening. Job challenges God to answer him. Their questions weren't polished away, but kept as part of the Bible.",
      ],
      passages: [
        {
          book: "psalmen",
          chapter: 73,
          verses: "1-17",
          quote: "But as for me, my feet had almost stumbled",
          text: "Asaph sees the wicked doing well and wonders whether staying faithful to God was worth it. The turning point comes “until I entered God’s sanctuary” (verse 17). Close to God he gets a new perspective, not a quick explanation.",
        },
        {
          book: "psalmen",
          chapter: 13,
          quote: "How long, O LORD? Will You forget me forever?",
          text: "Four times “how long” in two verses. And yet the psalm ends with “But I have trusted in Your loving devotion” (verse 5). Doubt and trust stand in one and the same prayer.",
        },
      ],
    },
    {
      id: "twijfel-nieuwe-testament",
      heading: "Doubt in the New Testament",
      body: [
        "In the New Testament too, it's the people closest to Jesus who doubt. Even when the risen Lord appears: “When they saw Him, they worshiped Him, but some doubted” (Matthew 28:17). Right after that, Jesus sends them out with his mission.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 11,
          verses: "2-11",
          quote: "Are You the One who was to come, or should we look for someone else?",
          text: "John the Baptist, who had earlier pointed to Jesus as “the Lamb of God,” is in prison and starts to doubt. Jesus doesn't send back a rebuke, but evidence: the blind see, the deaf hear. And right afterward he praises John in front of the crowd (verse 11).",
        },
        {
          book: "markus",
          chapter: 9,
          verses: "14-29",
          quote: "I do believe; help my unbelief!",
          text: "A desperate father asks Jesus for help, “if You can do anything.” He admits honestly that his faith is mixed, and Jesus heals his son. It may be the most relatable prayer in the Bible.",
        },
        {
          book: "johannes",
          chapter: 20,
          verses: "24-29",
          quote: "My Lord and my God!",
          text: "Thomas wants to see and touch first. Jesus meets him with exactly what he asked for, and Thomas' doubt ends in the deepest confession in the Gospel. Jesus adds: “blessed are those who have not seen and yet have believed.”",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Doubting is a sin",
      text: "Jesus didn't turn doubters away. Jude 22 tells us to have mercy on those who doubt. Doubt becomes a problem when you let it push you away from God, not when you bring it to him.",
    },
    {
      title: "James 1:6 says doubters get nothing from God",
      text: "James is talking about “a double-minded man” (verse 8), literally someone with two souls. He means someone who asks God for wisdom but is really of two minds - divided loyalty, not someone who wrestles with questions and still keeps knocking on God's door.",
    },
    {
      title: "If you doubt, you never really believed",
      text: "Thomas had spent three years with Jesus, and John the Baptist had baptized Jesus himself. Doubt also happens to people with a deep and genuine faith.",
    },
  ],
  practiceHeading: "How do you deal with doubt?",
  practice: [
    {
      title: "Make your question specific",
      text: "Doubt is often a cloud. Write down what exactly you doubt: whether God exists, whether he is good, whether he sees you, or whether a certain teaching is right. Each question needs its own path.",
    },
    {
      title: "Bring it to God in prayer",
      text: "Pray like the father in Mark 9 or the writer of Psalm 13. God can handle your questions.",
    },
    {
      title: "Read the witnesses",
      text: "John wrote his Gospel “so that you may believe” (John 20:31). Read it, or 1 Corinthians 15 on the resurrection, with your questions beside you.",
    },
    {
      title: "Talk about it",
      text: "Doubt grows when you're alone with it. Find someone who takes your questions seriously: a pastor, an older Christian, a Bible study group.",
    },
  ],
  faqs: [
    {
      q: "Is it okay to doubt as a Christian?",
      a: "Yes. The Bible shows believers who doubted and weren't rejected by God: Asaph, John the Baptist, Thomas. Doubt is a struggle within faith, not something that shuts you out. What matters is what you do with it: take it to God instead of walking away from him.",
    },
    {
      q: "What's the difference between doubt and unbelief?",
      a: "Doubt is uncertainty within a relationship: you want to believe, but you're struggling. Unbelief is choosing not to trust God, or rejecting him. The father in Mark 9:24 shows the difference: he doubts, but he turns to Jesus.",
    },
    {
      q: "How do you deal with doubts about your faith?",
      a: "Take your questions seriously and don't push them away. Read the Bible, especially the Gospels, with those questions in mind. Pray honestly, talk with others and read good books on your question. And keep doing what feeds faith - meeting together, praying, reading - even when your feelings lag behind.",
    },
    {
      q: "What did Jesus mean by “You of little faith”?",
      a: "Jesus says this to Peter, who walked on the water and began to sink when he noticed the wind (Matthew 14:31). But first Jesus immediately reaches out and takes hold of him. The question only comes once Peter is safe.",
    },
  ],
  relatedTopics: ["geloof", "gebed", "angst"],
  related: [
    {
      href: "/studies/opstanding",
      label: "Study: The resurrection of Jesus",
      description: "With Thomas and his confession “My Lord and my God.”",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Study: Faith in the storm",
      description: "Peter on the water: brave and wavering at the same time.",
    },
    {
      href: "/bijbelboeken/job",
      label: "Job",
      description: "A righteous man who calls God to account - and gets an answer.",
    },
    {
      href: "/bijbelboeken/habakuk",
      label: "Habakkuk",
      description: "A prophet who argues with God and ends in trust.",
    },
  ],
};
