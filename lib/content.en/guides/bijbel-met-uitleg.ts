import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, FREE_CROSS_REFS, PRO_AI_DAILY_CAP } from "../../entitlements";

/**
 * /bijbelstudie/bijbel-met-uitleg in English.
 *
 * The English build has no Bible commentary yet (lib/i18n/content.ts). When one
 * is added, this page has to say so. Scripture is quoted from the Berean
 * Standard Bible only.
 */
export const GUIDE_EXPLAINED: Guide = {
  slug: "bijbel-met-uitleg",
  path: "/bijbelstudie/bijbel-met-uitleg",
  metadataKey: "guideExplained",
  h1: "Bible with explanation: commentary, context and original text",
  intro:
    "Which kinds of explanation there are for the Bible, what each is good for, how to use a commentary without letting it replace your own reading - and what you'll find in BibleLeap for free and with Pro.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 9,
  sections: [
    {
      id: "wat-is-een-bijbel-met-uitleg",
      heading: "What is a Bible with explanation?",
      body: [
        "It's the Bible text with something alongside that helps you understand it. In print there are two kinds of books: the study Bible, with short notes at the bottom of the page, and the Bible commentary, a separate book that discusses the text chapter by chapter and often verse by verse.",
        "Online the two can come together: the text on one side, help for the same chapter on the other. That's why people look for a Bible with explanation online: not to read something other than the Bible, but to keep from getting stuck while reading it.",
        "One distinction is worth holding on to. A translation tries to convey what is there; an explanation tells you what someone thinks it means. Translators make choices too, but a commentary is the work of someone who has studied the text for a long time - with their knowledge, their era and their convictions. That doesn't make it less valuable, but it does make it something to use with care.",
      ],
    },
    {
      id: "soorten-uitleg",
      heading: "Five kinds of explanation, and what each is good for",
      body: [
        "“A Bible with explanation” can mean five different things. Each answers a different kind of question, and if you know which one you need, you'll find it sooner.",
      ],
      list: [
        {
          title: "Study Bible notes",
          text: "Short notes on a verse: what a term means, how much a talent was, where a place was, which other text is being quoted. Ideal for clearing a hurdle without breaking your reading rhythm. The limit is space: in two lines there's no room to weigh interpretations, so you usually get one.",
        },
        {
          title: "Verse-by-verse commentaries",
          text: "A running discussion of a whole book of the Bible. Here you find what a study Bible has to skip: why a sentence is built the way it is, how the passage has been read through the centuries and what it means for readers today. The best tool for a passage you really want to dig into.",
        },
        {
          title: "Introductions to each book",
          text: "Who wrote the book, when, to whom and why, and how is it put together? The most underrated kind of explanation. Many misunderstandings come not from a difficult verse but from not knowing where in the book you are.",
        },
        {
          title: "Cross-references",
          text: "The oldest form of explanation: comparing Scripture with Scripture. A cross-reference shows where the same word, image or promise appears elsewhere. Often the Bible explains a difficult passage itself, if you know where to look.",
        },
        {
          title: "The original text",
          text: "The Hebrew or Greek word behind the translation, with a number that lets you follow the same word through the whole Bible. You don't need to know the language to see that two different English words translate the same original, or the other way around.",
        },
      ],
    },
    {
      id: "soorten-commentaren",
      heading: "Not every commentary does the same thing",
      body: [
        "Among commentaries there's another distinction that decides whether one helps or frustrates you. Broadly, there are devotional commentaries, which explain the text with faith and life in view, and exegetical ones, which mainly ask what the text says and why: grammar, background, coherence.",
        "Matthew Henry is the best-known example of the first kind: warm, narrative and always aimed at application. John Calvin combines both: precise with the text, yet always with the reader in mind. Jamieson, Fausset and Brown write briefly and pay close attention to wording. The notes of the Geneva Bible are the shortest of all: a line or two in the margin.",
        "Keep two things in mind with any commentary. It is a product of its time: someone writing centuries ago didn't know about later discoveries. And every interpreter stands in a tradition. That's no objection, as long as you know which one.",
      ],
      callout:
        "For a passage that matters, read two commentaries of different kinds. Where they agree, you're on firm ground. Where they differ is usually the question that moves your study forward.",
    },
    {
      id: "eerst-zelf-lezen",
      heading: "Using explanations without skipping your own reading",
      body: [
        "The biggest risk isn't that an explanation is wrong, but that you read it too soon. If you open the commentary first, you read the text through the interpreter's glasses and see only what they already saw. Your own questions never come up.",
        "The Bereans in Acts 17 are praised because they didn't simply take over Paul's teaching, but “examined the Scriptures every day to see if these teachings were true” (Acts 17:11, Berean Standard Bible). Read every explanation with that attitude, even a good one. These six steps help.",
      ],
      steps: [
        {
          title: "Read the passage twice without explanation",
          text: "Once for the flow of the whole, once slowly. Note what stands out, even if you don't know why.",
        },
        {
          title: "Write down your questions",
          text: "Which word is strange, which transition doesn't follow, what don't you understand? Three questions are enough. This is the step that makes the difference: now you read the commentary with a goal.",
        },
        {
          title: "Read the introduction to the book",
          text: "Once per book, not with every chapter. If you know whom Paul is writing to and why, you already have half the explanation.",
        },
        {
          title: "Open one commentary, with a purpose",
          text: "Look for answers to your questions. Read the rest too, but keep your questions beside it: what does the commentary answer, and what does it skip?",
        },
        {
          title: "Test the explanation against the text",
          text: "With every claim, ask: where does it say that? An explanation you can't find back in the passage itself is an opinion, not an explanation.",
        },
        {
          title: "Write down one sentence",
          text: "What do you see now that you didn't see before? That's what the explanation gave you, and what you'll still remember next week.",
        },
      ],
      callout:
        "Rule of thumb: first the text, then your questions, the explanation last. Reverse that order and you learn what the interpreter thinks, not what the text says.",
    },
    {
      id: "voorbeeld-johannes-1",
      heading: "Example: John 1:1 in five layers",
      body: [
        "You can see how the kinds of explanation complement one another in a single verse. The Berean Standard Bible renders John 1:1 like this: “In the beginning was the Word, and the Word was with God, and the Word was God.”",
      ],
      list: [
        {
          title: "Reading for yourself",
          text: "“The Word” comes back three times, and the sentence climbs like a staircase: the Word was there, it was with God, it was God. Your question: why does John call Jesus “the Word”, and why doesn't he begin with the birth, as Matthew and Luke do?",
        },
        {
          title: "Cross-references",
          text: "The first words are those of Genesis 1:1: John begins his Gospel where the Bible begins. In Genesis 1 God creates by speaking, which Psalm 33:6 sums up: “By the word of the LORD the heavens were made” (Berean Standard Bible).",
        },
        {
          title: "Original text",
          text: "“Word” is the Greek logos: the ordinary word for something spoken or written, but also for reason. A Jewish reader would think of God's creative speech, a Greek reader of the order behind the world. John chooses a word that said something to both.",
        },
        {
          title: "Introduction to the book",
          text: "At the end John himself says why he wrote: so that the reader may believe that Jesus is the Christ, the Son of God, and by believing have life (John 20:31). Verse 1 is the first step: before the story begins, John says who Jesus is.",
        },
        {
          title: "Commentary",
          text: "A commentary pulls these threads together and points out what you might easily miss: the verse distinguishes the Word from God (“with God”) and at the same time says that the Word is God. From the beginning the church has confessed here the deity of Christ, of whom verse 14 says: “The Word became flesh”.",
        },
      ],
      callout:
        "None of these five layers gives the whole picture on its own. Together, and in this order, they do.",
    },
    {
      id: "uitleg-op-bijbelstudie",
      heading: "What BibleLeap gives you alongside the text",
      body: [
        "In BibleLeap the text and the help sit side by side: the chapter on one side, on the other cross-references, original text, information about the book, your own notes and an AI assistant. On a phone you switch between the two. Here is what's free and what belongs to Pro.",
      ],
      list: [
        {
          title: "Free: the translations",
          text: "The Berean Standard Bible, the King James Version and the World English Bible.",
        },
        {
          title: "Free: introductions to every book",
          text: "For each of the 66 books a page with author, date, theme, outline, key verses and study questions. You don't need an account for it.",
        },
        {
          title: "Free: the strongest cross-references",
          text: `For each verse, the ${FREE_CROSS_REFS} strongest references to related Bible passages. With Pro you see them all.`,
        },
        {
          title: "Free: guided studies",
          text: "Lessons where text, background and questions are already laid out for you.",
        },
        {
          title: "Pro: all cross-references",
          text: "The complete list for every verse, not just the strongest passages.",
        },
        {
          title: "Pro: the full original text",
          text: "Hebrew or Greek for every verse, with transliteration, a brief meaning and the Strong's number. Without a subscription you see the first verse of each chapter.",
        },
        {
          title: `AI assistant: ${FREE_AI_DAILY_CAP} questions a day free, ${PRO_AI_DAILY_CAP} with Pro`,
          text: "Handy for “what does this word mean” or “where else does this come up”. Treat the answer like that of a well-read conversation partner and check it against the text.",
        },
      ],
      callout:
        "What BibleLeap doesn't have yet: Bible commentaries and the notes of modern study Bibles. Use a printed study Bible or a commentary alongside for those.",
    },
  ],
  faqs: [
    {
      q: "Where can I read the Bible with explanation online?",
      a: "In BibleLeap you'll find cross-references, original text, information about the book and an AI assistant next to the Bible text, and each of the 66 books has its own introduction with study questions. Running Bible commentaries aren't included yet; for those you'll need a study Bible or a commentary.",
    },
    {
      q: "What is the difference between a study Bible and a commentary?",
      a: "A study Bible is a Bible with short notes on the text: terms, places, measures and references. A commentary discusses a book of the Bible continuously, often verse by verse, with room for background, weighing views and application. The first helps you keep reading, the second helps you linger.",
    },
    {
      q: "Which commentary suits someone who is just starting?",
      a: "One that follows the text in plain language and doesn't skip application, such as Matthew Henry. An exegetical commentary comes into its own once you already have questions about structure or the original text. Read the introduction to the book before the commentary.",
    },
    {
      q: "Can you simply trust explanations of the Bible?",
      a: "Explanation is human work; the text itself is what matters. A good commentary is a reliable guide, but not the end point. Test every explanation against the text, read two commentaries of different kinds for important passages, and be extra critical of an explanation you can't find back in the passage itself.",
    },
  ],
  related: [
    {
      href: "/bijbelboeken",
      label: "The 66 books of the Bible",
      description: "An introduction to each book: author, date, outline and study questions.",
    },
    {
      href: "/bijbelboeken/johannes",
      label: "The Gospel of John",
      description: "Outline, key verses and study questions for the example in this guide.",
    },
    {
      href: "/bijbelboeken/romeinen",
      label: "The letter to the Romans",
      description: "A dense argument where an introduction and a commentary make a big difference.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Bible study questions and answers",
      description: "Which questions to ask before you open a commentary, worked out on three texts.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Bible study methods",
      description: "Six methods worked out, each with a concrete example.",
    },
    {
      href: "/studies",
      label: "Guided studies",
      description: "Lessons where text and context are already laid out for you.",
    },
    {
      href: "/abonnement",
      label: "What's in Pro?",
      description: "Which features belong to the subscription, and what it costs.",
    },
  ],
};
