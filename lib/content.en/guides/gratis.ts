import type { Guide } from "../../content/guides/types";
import {
  FREE_AI_DAILY_CAP,
  FREE_NOTE_LIMIT,
  ENERGY_NOTE,
} from "../../entitlements";
import { PLANS, euro } from "../../pricing";

/** /bijbelstudie/gratis in English: free Bible study. */
export const GUIDE_FREE: Guide = {
  slug: "gratis",
  path: "/bijbelstudie/gratis",
  metadataKey: "guideFree",
  h1: "Free Bible study: everything you can do without paying",
  intro:
    "An honest overview of what you can use for Bible study without paying: translations, commentaries, the original text, guided studies and public-domain libraries.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 9,
  sections: [
    {
      id: "waarom-gratis-kan",
      heading: "Why so much Bible study material is free",
      body: [
        "So much is freely available because of copyright law. In many countries, copyright ends seventy years after the author's death, and in the United States older published works are in the public domain too. Anyone may read, copy and publish them. The exact rules differ from country to country.",
        "That's very good news for Bible study, because a great deal of classic material falls into that category: the King James Version of 1611 (in the United Kingdom it is still subject to Crown rights), Matthew Henry's commentary, the sermons of the Puritans, the old hymns.",
        "What isn't free are most modern translations and recent commentaries. They're still under copyright, and where they appear online, it's under a license. Some modern works, such as the Berean Standard Bible, have been released into the public domain.",
      ],
    },
    {
      id: "gratis-vertalingen",
      heading: "Free Bible translations in English",
      body: [
        "For study it helps to put several translations side by side. These are freely available.",
      ],
      list: [
        {
          title: "Berean Standard Bible",
          text: "Public domain. A modern translation that reads clearly while staying close to the original. The default translation in BibleLeap.",
        },
        {
          title: "King James Version (1611)",
          text: "The classic English Bible: formal, memorable and familiar from hymns and worship. The older language takes some getting used to.",
        },
        {
          title: "World English Bible",
          text: "Public domain. A modern-language revision based on the American Standard Version, handy for comparing.",
        },
        {
          title: "Other historic translations",
          text: "The American Standard Version, the Geneva Bible and the Coverdale Bible are also free to use and easy to find online. They widen your material for comparison considerably.",
        },
      ],
      callout:
        "In BibleLeap you can read the Berean Standard Bible, the King James Version and the World English Bible for free, and switch at any time.",
    },
    {
      id: "gratis-commentaren",
      heading: "Free Bible commentaries",
      body: [
        "A commentary tells you what you couldn't have known yourself: historical background, parallels, and how others have understood the passage through the centuries. These works are old enough to be in the public domain; you'll find them in online libraries and archives. BibleLeap doesn't include commentaries yet.",
      ],
      list: [
        {
          title: "The notes of the Geneva Bible",
          text: "Short notes in the margin from the Reformation era, often on a single word or phrase. Not a running argument, but a window into how the first readers of that Bible were taught.",
        },
        {
          title: "Matthew Henry (1662-1714)",
          text: "The best-known commentary on the whole Bible. Accessible, warm and strongly focused on application. Less suited to technical study of the text.",
        },
        {
          title: "John Calvin (1509-1564)",
          text: "Close to the text and at the same time mindful of the reader, available in older English translations. Calvin didn't write on every book of the Bible.",
        },
        {
          title: "Jamieson, Fausset and Brown (1871)",
          text: "A concise commentary on the whole Bible with attention to the wording of the original. Handy when you want a short, focused note.",
        },
      ],
    },
    {
      id: "grondtekst",
      heading: "The original text, free",
      body: [
        "That the Hebrew and Greek text is now freely available with word analysis is one of the biggest changes in Bible study in the past two decades. Projects such as STEPBible offer fully annotated texts under an open license.",
        "In practice it means you can see for any verse which Hebrew or Greek word lies behind the translation, what its root form is and where the same word appears elsewhere. That used to require theological training and a shelf full of reference works.",
      ],
    },
    {
      id: "gratis-op-bijbelstudie",
      heading: "What's free in BibleLeap",
      body: [
        "To be clear about where the line is: here is exactly what the free account offers and what it doesn't.",
        "There's no free trial: the free account has no time limit, and you get Pro whenever you want.",
      ],
      list: [
        {
          title: "Free: reading the Bible",
          text: "The Berean Standard Bible, the King James Version and the World English Bible, and you can switch at any time.",
        },
        {
          title: "Free: notes and highlights",
          text: `Unlimited highlights, and ${FREE_NOTE_LIMIT} notes per account, on the website and in the app combined. Your answers in the studies don't count. Searchable and available on every device.`,
        },
        {
          title: "Free: guided studies",
          text: `Worked-out studies on people, passages and topics, and a study for every book of the Bible. ${ENERGY_NOTE}`,
        },
        {
          title: `Free: ${FREE_AI_DAILY_CAP} AI questions a day`,
          text: `The AI assistant answers ${FREE_AI_DAILY_CAP} questions every day without a subscription.`,
        },
        {
          title: "Free: introductions and cross-references",
          text: "An introduction to every book of the Bible, and the strongest cross-references for each verse.",
        },
        {
          title: "Pro: original text, all cross-references and more AI",
          text: `${euro(PLANS.weekly.amountCents)} per week or ${euro(PLANS.annual.amountCents)} per year. Only needed if you want to use those features - everything above stays free.`,
        },
      ],
    },
    {
      id: "externe-bronnen",
      heading: "Free resources beyond this site",
      body: [
        "An honest overview also mentions what you can find elsewhere. These archives are free, reliable and worth a visit.",
      ],
      list: [
        {
          title: "Christian Classics Ethereal Library",
          text: "A large online library of classic Christian writings, including many commentaries and sermons.",
        },
        {
          title: "HathiTrust",
          text: "Digitized books from research libraries. Public-domain works can often be read in full, which is useful for church history.",
        },
        {
          title: "Project Gutenberg and Archive.org",
          text: "International archives with a large collection of public-domain theology.",
        },
        {
          title: "STEPBible",
          text: "Open Bible data with the original text, word analysis and concordance data under a Creative Commons license.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is online Bible study really free?",
      a: `Much of it, yes. Reading the Bible in several translations, taking notes and going through guided studies costs nothing. In BibleLeap you can also ask the AI assistant ${FREE_AI_DAILY_CAP} times a day and write ${FREE_NOTE_LIMIT} notes. The higher AI limit, unlimited notes, all cross-references and the full original text are part of the paid Pro subscription.`,
    },
    {
      q: "Which Bible translations are free to use?",
      a: "In English, among others, the Berean Standard Bible, the World English Bible, the American Standard Version, the King James Version (with Crown rights in the United Kingdom), the Geneva Bible and the Coverdale Bible. Most modern translations are still under copyright and available only under license.",
    },
    {
      q: "Are free Bible commentaries reliable?",
      a: "They're free because the copyright has expired or because the author released them, not because they're of lower quality. Calvin, Matthew Henry, and Jamieson, Fausset and Brown are still consulted today. They are works of their own time, though: they don't know about archaeological and textual discoveries made after their deaths. Read them as a well-informed conversation partner, not as the last word.",
    },
    {
      q: "Do I need an account to start for free?",
      a: "Yes. Reading, studies, notes and progress work with a free account, because your progress is linked to your account. Signing up takes less than a minute.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Bible study: the complete guide",
      description: "The main guide with methods, tools and pitfalls.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Bible study for beginners",
      description: "A thirty-day plan.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Online Bible study",
      description: "What works better digitally than on paper - and what doesn't.",
    },
    {
      href: "/abonnement",
      label: "What does Pro cost?",
      description: "What's in the paid subscription and what stays free.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Bible study methods",
      description: "Six methods worked out, each with a concrete example.",
    },
    {
      href: "/bijbelboeken",
      label: "The 66 books of the Bible",
      description: "A free introduction to each book: author, date, theme and outline.",
    },
    {
      href: "/studies",
      label: "Guided studies",
      description: "Free to follow, lesson by lesson.",
    },
  ],
};
