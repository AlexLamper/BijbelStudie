import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, PRO_AI_DAILY_CAP } from "../../entitlements";

/** /bijbelstudie/ai-assistent in English. */
export const GUIDE_ASSISTANT: Guide = {
  slug: "ai-assistent",
  path: "/bijbelstudie/ai-assistent",
  metadataKey: "guideAssistant",
  h1: "Bible AI assistant: ask questions about the Bible",
  intro:
    "A Bible AI assistant answers your questions about a passage while you read. Here you'll learn what it does well, which questions work and how to check an answer.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 5,
  sections: [
    {
      id: "wat-is-het",
      heading: "What is a Bible AI assistant?",
      body: [
        "A Bible AI assistant is a chat program that answers questions about the Bible in plain language. You type a question, such as “who were the Pharisees?”, and within a few seconds you get an explanation with references to Bible verses.",
        "The BibleLeap assistant knows which chapter you have open. So you don't have to explain where you are first: ask “what does he mean by this verse?” and the answer is about the text in front of you. It supports answers with Bible verses and only answers questions about the Bible, Bible history, theology and the life of faith.",
      ],
    },
    {
      id: "welke-vragen",
      heading: "Which questions can you ask?",
      body: [
        "An assistant is strongest on background: things the first readers knew and you don't. These kinds of questions give you the most.",
      ],
      list: [
        {
          title: "Words and terms",
          text: "“What is a tax collector?” or “What does reconciliation mean in Romans 5?” You don't have to interrupt your reading to look it up.",
        },
        {
          title: "People and places",
          text: "“Who was Nicodemus?” or “Where was Ephesus, and why was that city important?”",
        },
        {
          title: "Connections in the text",
          text: "“What happened just before this chapter?” or “Where does this theme come up earlier in the Bible?”",
        },
        {
          title: "Different interpretations",
          text: "“How do Christians explain this verse differently?” That way you ask for the options, instead of a single answer that sounds more certain than it is.",
        },
      ],
      callout:
        "The more precise your question, the more useful the answer. Name the verse and say what you want to know: the meaning of a word, the background or the connection.",
    },
    {
      id: "controleren",
      heading: "How to check an answer",
      body: [
        "An AI sounds just as sure when an answer is wrong as when it's right. It can get a reference wrong or present a disputed interpretation as settled. Three steps catch most mistakes.",
      ],
      steps: [
        {
          title: "Look up the verses it mentions",
          text: "Does it really say what the assistant says, and is the surrounding chapter about that too?",
        },
        {
          title: "Set a commentary next to it",
          text: "Does an interpreter reach the same conclusion on the same passage? If not, that's the point to look further.",
        },
        {
          title: "Talk over what matters with people",
          text: "Questions about your faith, a hard decision or grief belong in a conversation with someone you know, such as a pastor, an elder or a friend.",
        },
      ],
    },
    {
      id: "beginnen",
      heading: "What does it cost, and how do you start?",
      body: [
        `With a free account you can ask ${FREE_AI_DAILY_CAP} questions a day. With Pro it's ${PRO_AI_DAILY_CAP} a day. You'll find the assistant next to the Bible text in the reader.`,
        "Start with a chapter you already know, such as Luke 15. Read it yourself first, write down one question you still have afterward and ask it. That way you see right away what the assistant adds and where you were already further along.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is there a free Bible AI?",
      a: `Yes. In BibleLeap you can ask ${FREE_AI_DAILY_CAP} questions a day with a free account.`,
    },
    {
      q: "Can you trust the answers of a Bible AI?",
      a: "Use them as a study aid, not as an authority. An AI can be wrong without you noticing it from the tone. Check the verses it mentions in the Bible itself, and set a commentary next to it for important questions.",
    },
    {
      q: "How is it different from a Bible commentary?",
      a: "A commentary is written by an interpreter with a name and a background, and goes through the text in order. An assistant answers exactly your question, but you're less sure where the answer comes from. They complement each other: the assistant for a quick question, the commentary for the explanation.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie/online",
      label: "Online Bible study",
      description: "What works better digitally than on paper - and what doesn't.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Bible with explanation",
      description: "Which kinds of explanation there are and how to use them well.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Bible study questions and answers",
      description: "Which questions to ask of a text, worked out on three passages.",
    },
    {
      href: "/abonnement",
      label: "Free and Pro compared",
      description: "What's free and what Pro costs.",
    },
  ],
};
