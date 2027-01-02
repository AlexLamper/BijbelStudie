import type { Guide } from "../../content/guides/types";

/** /bijbelstudie/online in English. */
export const GUIDE_ONLINE: Guide = {
  slug: "online",
  path: "/bijbelstudie/online",
  metadataKey: "guideOnline",
  h1: "Online Bible study: what works better digitally",
  intro:
    "What online Bible study gives you compared with a paper Bible, where paper is still better, and how to set up a digital routine you can keep up for a year.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 11,
  sections: [
    {
      id: "wat-verandert",
      heading: "What changes when you study online?",
      body: [
        "Not so long ago, serious Bible study meant a shelf full of books: several translations, a concordance, a Bible atlas, a dictionary and a few commentaries. Much of what stood on that shelf is now one search away.",
        "That mostly changes what you dare to ask. With a printed concordance, looking up every place where one word occurs takes half an hour, so you don't ask. Online it takes twenty seconds, so you do - and that's usually where the interesting part of Bible study begins.",
        "The downside is just as real. A screen is a device that can do a thousand other things, and the attention Bible study asks for is exactly what a screen protects worst.",
      ],
    },
    {
      id: "vijf-voordelen",
      heading: "Five things that are clearly better digitally",
      body: [
        "Not everything is better online. These five are, and they're why many serious Bible students now use a mix of both.",
      ],
      list: [
        {
          title: "Translations side by side",
          text: "Two or three translations in columns show at a glance where translators had to make a choice. On paper that means three books open and flipping back and forth; on a screen it's one click. The places where translations differ are exactly where the question that moves your study forward is.",
        },
        {
          title: "Commentary next to the verse",
          text: "A printed commentary makes you look up the passage and lose your place in your Bible. Digitally the explanation sits next to the verse you're reading, which makes the difference between a commentary you pick up now and then and one you actually use.",
        },
        {
          title: "The original text without language study",
          text: "An interlinear view lines up the Hebrew or Greek words one by one. You don't need to master the language to see that one English word translates two different originals - the insight word study turns on, without the years of study it used to take.",
        },
        {
          title: "Searching instead of leafing",
          text: "With a search function a topical study takes minutes instead of evenings. More importantly, you can search for several words at once, which does a lot to correct the selective eye of a topical study.",
        },
        {
          title: "Searchable notes",
          text: "After a year, notes in the margin of a paper Bible are hard to find again. Digital notes per chapter aren't, and your own study from last year becomes a tool in itself.",
        },
      ],
    },
    {
      id: "waar-papier-wint",
      heading: "Where paper still wins",
      body: [
        "It would be unfair to pretend that digital is better on every point. Three things are consistently better on paper, and it's wise to take that into account.",
      ],
      list: [
        {
          title: "An overview of a whole book",
          text: "Turning pages gives you a spatial sense of where something is that scrolling doesn't. If you're doing a book study, it's a good idea to do the first read-through on paper.",
        },
        {
          title: "Holding your attention",
          text: "A paper Bible can't show a notification. For long, focused sessions that's a real advantage - unless you turn notifications off, which is the simplest fix.",
        },
        {
          title: "Remembering where you read it",
          text: "Research on reading comprehension consistently shows that people remember better on paper where something was. If you want to memorize texts, paper is still the better ground.",
        },
      ],
      callout:
        "The practical conclusion for most people: read on paper, study on a screen, and keep your notes digital.",
    },
    {
      id: "werkwijze",
      heading: "A digital routine you can keep up",
      body: [
        "Online Bible study rarely fails because of the technology. It fails because of the setup: too many tabs, no fixed place for notes, and a screen that starts doing something else halfway through. The setup below works for most people.",
      ],
      steps: [
        {
          title: "Turn off notifications before you start",
          text: "Not halfway through. The interruption costs more than the notification is worth.",
        },
        {
          title: "Work with two panels, not ten tabs",
          text: "The text on the left, on the right the tool you need at that moment - commentary, original text or notes. More than two gets messy.",
        },
        {
          title: "Choose one fixed place for notes",
          text: "Preferably linked to the chapter itself, so you find them without searching.",
        },
        {
          title: "Follow a guided study as your backbone",
          text: "So that the question “where should I start” is never the reason you don't.",
        },
        {
          title: "Finish with one sentence",
          text: "Every session ends with a written summary. That's what makes the session findable later.",
        },
      ],
    },
    {
      id: "ai-assistent",
      heading: "What about an AI assistant?",
      body: [
        "An AI assistant has become one of the most useful tools for Bible study, and at the same time the easiest one to misuse.",
        "What it's good at: explaining what a term means, giving historical context, pointing to parallel passages, and answering the question you'd otherwise find in a commentary only after twenty minutes of searching. Being able to ask right in the moment is a real gain: you don't have to stop your study to look something up.",
        "What to watch out for: an AI sounds just as sure when an answer is wrong as when it's right. Treat every answer as the opinion of a well-read conversation partner, not as an authoritative ruling - check it against the text itself and against a commentary. And don't let it draw your conclusion for you: the value of Bible study lies in seeing for yourself, not in being handed a summary.",
      ],
      callout:
        "A practical rule: use an AI assistant for the question “what do I need to know to understand this”, not for the question “what does this mean for me”.",
    },
    {
      id: "samen-online",
      heading: "Studying together from a distance",
      body: [
        "One of the less discussed benefits of online Bible study is that a study group no longer has to live in the same place. That makes a group possible for people who can't join one in person: irregular shifts, limited mobility, or simply no suitable group nearby.",
        "What keeps online groups working is the same as for groups that meet in person: everyone prepares the same passage at home, and the meeting is about the questions that came up. Shared notes help - you see where others got stuck before you meet.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is online Bible study as good as with a paper Bible?",
      a: "For study, digital has the advantage on most points: translations side by side, commentary next to the verse, the original text without knowing the language, searching instead of leafing and searchable notes. Paper wins for an overview of a whole book, for long focused sessions and for memorizing. Many people combine them: reading on paper, studying on a screen.",
    },
    {
      q: "What do I need for online Bible study?",
      a: "A device with internet access and a place to keep notes. Several translations, Bible commentaries, the original text and guided studies are all available online today, much of it for free.",
    },
    {
      q: "Can I use the original text without knowing Hebrew or Greek?",
      a: "Yes. An interlinear view shows the original word with its English meaning, so you can see which word stands where and where the same word appears elsewhere. Knowing the language makes it richer, but you don't need it to get something out of it.",
    },
    {
      q: "Can you trust an AI assistant for Bible study?",
      a: "Use it as a well-read conversation partner, not as an authority. An AI is strong on background, terminology and parallel passages, but sounds just as sure when it's wrong as when it's right. Always check answers against the text itself and against a commentary, and don't let a summary replace your own observation.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie/ai-assistent",
      label: "Bible AI assistant",
      description: "Which questions you can ask, and what to watch out for.",
    },
    {
      href: "/bijbelstudie",
      label: "Bible study: the complete guide",
      description: "The main guide with methods, tools and pitfalls.",
    },
    {
      href: "/bijbelstudie/gratis",
      label: "Free Bible study",
      description: "Which online resources are free to use.",
    },
    {
      href: "/studies",
      label: "Guided studies",
      description: "Worked-out studies on people and books of the Bible.",
    },
    {
      href: "/bijbelboeken",
      label: "The 66 books of the Bible",
      description: "Background and outline for each book.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Bible study methods",
      description: "Six methods worked out, each with a concrete example.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bible study for beginners",
      description: "A thirty-day plan toward a steady habit.",
    },
    {
      href: "/studies/opstanding",
      label: "Example: an online study",
      description: "The resurrection of Jesus in three lessons, with Bible background, original text and questions.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Bible with explanation",
      description: "Commentary, context and original text alongside the passage - and how to use them.",
    },
  ],
};
