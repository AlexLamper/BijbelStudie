import type { Guide } from "../../content/guides/types";

/** /bijbelstudie in English - the main page on Bible study. */
export const GUIDE_HUB: Guide = {
  slug: "",
  path: "/bijbelstudie",
  metadataKey: "guideHub",
  h1: "Bible study: the complete guide",
  intro:
    "What Bible study is, how it differs from Bible reading, which methods there are and how to start today - no prior knowledge and no theology degree needed.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 12,
  sections: [
    {
      id: "wat-is-bijbelstudie",
      heading: "What is Bible study?",
      body: [
        "Bible study means looking closely at a passage of the Bible to understand what it says, what it meant to those who first heard it, and what it means today. What sets it apart from Bible reading is the pace and the questions. When you read, you move through the text; when you study, you stop, look back, compare and write down what you find.",
        "That sounds harder than it is. Bible study doesn't require a theology degree or any knowledge of Hebrew or Greek. What it mostly takes is time, a steady method and the willingness to let what the text actually says correct your first impression.",
        "Almost every method uses the same three steps: first observe (what does it say?), then interpret (what does it mean?), then apply (what will I do with it?). The order matters. If you start with step three, you read your own situation into the text and then hear exactly what you already thought.",
      ],
      callout:
        "Bible reading takes you through the Bible. Bible study lets the Bible disagree with you.",
    },
    {
      id: "verschil-lezen-studeren",
      heading: "Reading or studying: which should you choose?",
      body: [
        "You need both, and they do different things. Reading straight through gives you the overview: you see how the story runs from Genesis to Revelation and how the books respond to one another. Studying gives you depth: you see why a writer chose this particular word and what was already being prepared three chapters earlier.",
        "A workable mix for most people is reading through for the big picture, plus one passage a week that you really dig into. That way you don't lose sight of the whole, and you still get to the bottom of something.",
      ],
      list: [
        {
          title: "Read through if",
          text: "you're still missing the big picture, you've never read a certain book of the Bible, or you notice you keep returning to the same familiar chapters.",
        },
        {
          title: "Study if",
          text: "you come across a passage you don't understand, a question keeps nagging you, or you know a text so well that you no longer hear it.",
        },
      ],
    },
    {
      id: "methoden",
      heading: "Six methods at a glance",
      body: [
        "There is no single right way. There are methods that have proved themselves over generations, and each answers a different kind of question. Which one you choose depends on what you want to know.",
      ],
      list: [
        {
          title: "Inductive study",
          text: "Observe, interpret, apply - in that order, on one passage. The safest method if you don't want the text to simply confirm your own opinion.",
        },
        {
          title: "Verse-by-verse analysis",
          text: "Working through one verse or a short passage word by word. Slow, and for that very reason effective with dense texts such as the letters of Paul.",
        },
        {
          title: "Topical study",
          text: "Following one subject - prayer, forgiveness, justice - through the whole Bible. The quickest way to a broad picture, with the greatest risk of picking only what suits you.",
        },
        {
          title: "Character study",
          text: "Following the life of one person: Abraham, Ruth, David, Peter. Concrete, told as a story and easy to stick with.",
        },
        {
          title: "Book study",
          text: "One book of the Bible from beginning to end, paying attention to structure and purpose. The most complete method and the most time-consuming.",
        },
        {
          title: "Word study",
          text: "Following one Hebrew or Greek word through Scripture. It takes some tools, but often gives the most insight per hour.",
        },
      ],
      callout:
        "Each method is worked out with an example on the page about Bible study methods.",
    },
    {
      id: "hulpmiddelen",
      heading: "Which tools do you need?",
      body: [
        "At its core, Bible study needs only three things: a good translation, something to write in and time. Everything beyond that is a bonus, not a requirement.",
        "Still, each of the following tools helps you answer a particular kind of question. Many of them are now free online, which wasn't the case not so long ago.",
      ],
      list: [
        {
          title: "Several translations",
          text: "Two translations side by side show right away where translators had to make a choice. That's usually where the interesting question is.",
        },
        {
          title: "A Bible commentary",
          text: "Someone who has studied the passage for years tells you what you couldn't have known: historical background, parallels, traditions of interpretation.",
        },
        {
          title: "The original text",
          text: "The Hebrew or Greek word behind the translation. You don't need to know the language to see that one English word can stand for two different originals.",
        },
        {
          title: "A concordance or search",
          text: "Essential for topical and word studies: where else does this word appear?",
        },
        {
          title: "Notes",
          text: "What you don't write down is gone in two weeks. Searchable notes on each chapter turn your own study into a tool of its own after a year.",
        },
      ],
    },
    {
      id: "bijbelstudie-app",
      heading: "Bible study with BibleLeap",
      body: [
        "BibleLeap brings much of this together in one place: the Berean Standard Bible, the King James Version and the World English Bible, cross-references for the verses, the original Hebrew and Greek text word for word, and notes that stay with the chapter. BibleLeap doesn't include Bible commentaries yet.",
        "If you'd rather not pick a passage yourself, follow a guided study. Every lesson has six fixed steps: from introduction and Bible background through reading to going deeper, a quiz and application. Bible reading and guided studies are free; the full original text and all cross-references are part of Pro.",
      ],
    },
    {
      id: "stappenplan",
      heading: "Your first Bible study, step by step",
      body: [
        "If you want to start today and don't know where: take Mark 1. Short, fast-moving, and within half an hour you'll have something in hand.",
      ],
      steps: [
        {
          title: "Read the whole chapter in one go",
          text: "No pen, no commentary. Just to hear what it says and how it flows.",
        },
        {
          title: "Read it again and note what stands out",
          text: "Repetitions, contrasts, names, places, time markers, words you don't understand. No conclusions yet.",
        },
        {
          title: "Ask questions about your notes",
          text: "Why is this here? What comes before it? Who was it written for? Write the questions down, including the ones you can't answer.",
        },
        {
          title: "Look for answers",
          text: "Compare a second translation, read a commentary on the verses where you got stuck, and see where the same word appears elsewhere.",
        },
        {
          title: "Sum it up in one sentence",
          text: "What is this passage about? If you can't get it into one sentence, it isn't clear to you yet.",
        },
        {
          title: "Write down one concrete application",
          text: "Not “I need to trust more”, but something you can check a week from now: did it happen or not?",
        },
      ],
    },
    {
      id: "valkuilen",
      heading: "Five pitfalls",
      body: [
        "Most mistakes in Bible study are nothing unusual. Nearly everyone makes them, and with a little attention you can avoid them.",
      ],
      list: [
        {
          title: "Pulling a verse out of context",
          text: "A text never means something it can't mean in its context. Always read at least the paragraph around it.",
        },
        {
          title: "Starting with the application",
          text: "If you first decide what the lesson should be, you're sure to find it. Observation comes first.",
        },
        {
          title: "Reading a description as a promise",
          text: "The Bible describes many things it doesn't command. That David did something doesn't mean it is approved.",
        },
        {
          title: "Reading only what confirms your view",
          text: "In a topical study it's tempting to skip the texts that don't fit. Those are exactly the interesting ones.",
        },
        {
          title: "Never consulting anyone else",
          text: "It's unlikely that you're the first in two thousand years to notice something. A commentary or a study group is no sign of weakness.",
        },
      ],
    },
    {
      id: "alleen-of-samen",
      heading: "Alone or in a group?",
      body: [
        "Personal study and group study correct each other. Alone you go deeper and work at your own pace. In a group you notice what you overlooked and have to put your thoughts into words - which often shows for the first time whether you've really understood.",
        "A group usually works best when everyone prepares the same passage at home and the meeting is about the questions that came up. A meeting where one person explains and the rest listen is a sermon with the chairs in a circle.",
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between Bible reading and Bible study?",
      a: "Bible reading moves through the text to get the overview; Bible study stops at a passage to understand what it says, what it meant and what it means today. The two complement each other: read through for the big picture, and alongside that take one passage a week that you really dig into.",
    },
    {
      q: "Do I need theological knowledge to study the Bible?",
      a: "No. A good translation, something to write in and a steady method are enough to begin. Tools such as commentaries and the original text help answer certain questions, but you don't need them to get started.",
    },
    {
      q: "Which Bible translation is best for Bible study?",
      a: "For study it's more useful to put two translations side by side than to pick a single best one. A translation that stays close to the original, such as the King James Version or the Berean Standard Bible, lets you see the structure; a freer translation helps you follow the flow. Where they differ is usually where the interesting question is.",
    },
    {
      q: "How much time does Bible study take?",
      a: "A useful study of one chapter takes about thirty to sixty minutes. Twenty minutes, three times a week, gets you further over a year than one long session you can't keep up after three weeks.",
    },
    {
      q: "Where do I start if I've never studied the Bible?",
      a: "With a Gospel, for example Mark: the shortest one, and a quick read. Don't start with Leviticus or Revelation. The guide Bible study for beginners works this out in a thirty-day reading plan, with one chapter and one question a day.",
    },
  ],
  related: [
    {
      href: "/",
      label: "BibleLeap: online and in the app",
      description: "Bible reading, original text, cross-references and guided studies in one place.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Bible study methods",
      description: "Six methods worked out, each with a concrete example.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bible study for beginners",
      description: "Where to start, and a thirty-day reading plan with a question a day.",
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
    {
      href: "/bijbelstudie/ai-assistent",
      label: "Bible AI assistant",
      description: "Which questions you can ask, and what to watch out for.",
    },
    {
      href: "/bijbelboeken",
      label: "The 66 books of the Bible in order",
      description: "Author, date, theme and outline for each book.",
    },
    {
      href: "/studies",
      label: "Guided studies",
      description: "Worked-out studies on people, themes and books of the Bible.",
    },
    {
      href: "/studies/paulus",
      label: "Study: Paul",
      description: "A character study in six lessons, from Damascus to his last letter.",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Study: Faith in the storm",
      description: "Four passages about trust laid side by side - a worked-out topical study.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Bible with explanation",
      description: "Commentary, context and original text alongside the passage - and how to use them.",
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
