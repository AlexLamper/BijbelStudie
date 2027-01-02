import type { LessonContent } from '../../data/study-lessons/types';

/**
 * Daniël, hoofdstuk voor hoofdstuk.
 *
 * Elke les koppelt zijn quiz EXPLICIET via `quizSlugs`. Dat is de enige
 * deterministische route: het alternatief laat de vragenkeuze afhangen van het
 * ontleden van vrije tekst in `bibleReference`, en dan levert één hoofdstuk met
 * een afwijkend geschreven verwijzing stil nul vragen op.
 *
 * De slugs komen letterlijk uit bijbelquiz: `daniel-bijbelquiz-deel-<hoofdstuk>`.
 */
function quizFor(chapter: number, questionCount = 8) {
  return { quizSlugs: [`daniel-bijbelquiz-deel-${chapter}`], questionCount };
}

export const danielLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: "Carried off, but not let go",
      body: [
        "Jerusalem has fallen. The king of Babylon takes away the best a country has to offer: its young people. Daniel and his friends get a new language, a new name and a new menu.",
        "Everything about them is remade to be Babylonian. Almost everything. This chapter is about the one place where Daniel says no, and why he draws the line right there.",
      ],
      watchFor: [
        "How often it says that God gave, granted or delivered something",
        "The difference between what Daniel does and does not accept",
        "The way Daniel raises his objection: never as a revolt",
      ],
    },
    word: { readingCue: "Notice who really makes the decisions in this chapter." },
    depth: {
      body: [
        "The names are no minor detail. Daniel (“God is my judge”) becomes Belteshazzar, a Babylonian name that asks a god to protect the king. Hananiah, Mishael and Azariah all get new names too, and their old ones spoke of God. Anyone renamed like this is expected to forget where he comes from.",
        "Yet Daniel does not refuse the name, the language or the training - he does refuse the food. The line lies at what would draw him into the temple worship of Babylon, not at everything that is foreign.",
      ],
      terms: [
        { term: "Shinar", meaning: "The old name for Babylonia, the same plain as in Genesis 11. The book deliberately begins where the tower building stopped." },
        { term: "Chief official", meaning: "The head of the court officials, responsible for training young noblemen." },
      ],
    },
    reflection: {
      question: "Where do you draw a line, like Daniel?",
      practices: [
        "Set one line for this week that you know the people around you won't understand, and hold it.",
        "Write down where you do adapt and where you don't, and whether you chose that deliberately.",
        "This week, ask for something the way Daniel asked: calmly and without demanding.",
      ],
      memoryVerse: "Daniel 1:8",
      prompts: [
        "In what ways does Daniel adapt in Babylon?",
        "How does Daniel ask for different food?",
        "Which line do you want to guard this week?",
      ],
    },
    quiz: quizFor(1),
  },

  2: {
    intro: {
      headline: "A dream no one is allowed to hear",
      body: [
        "Nebuchadnezzar demands the impossible: tell me my dream, and then explain it. Whoever fails will die. The wise men of Babylon say honestly that no one on earth can do this.",
        "That is exactly where this chapter begins. Not with Daniel's skill, but with a God who reveals what is hidden.",
      ],
      watchFor: [
        "What Daniel does before he goes to the king",
        "The song in verses 20-23: what exactly is he thankful for?",
        "What the stone is cut without",
      ],
    },
    word: { readingCue: "This is a long chapter. Read it in one go - the suspense is part of it." },
    depth: {
      body: [
        "The statue runs from gold to silver, bronze, iron and finally iron mixed with clay. The metals get harder toward the bottom while their value drops, and the last kingdom does not hold together. That is the first message: human power does not get better, but more brittle.",
        "The stone is cut out “not by human hands.” The kingdom that lasts does not grow out of history - it breaks into it.",
      ],
      terms: [
        { term: "Mystery", meaning: "In Aramaic “raz”: a secret that only becomes known when it is revealed. The key word of this chapter." },
        { term: "Astrologers", meaning: "In Aramaic “Chaldeans”: here not a people but a professional group, the learned priestly class of Babylon." },
      ],
    },
    reflection: {
      question: "What does it mean to you that God has the last word?",
      practices: [
        "Name an empire in your own life that seems unshakable, and write down what will be left of it according to this chapter.",
        "This week, thank God once for an answer before you have received it, as Daniel does.",
        "Find where the New Testament picks up this kingdom, and read that passage.",
      ],
      memoryVerse: "Daniel 2:44",
      prompts: [
        "What in your life seems so strong that nothing can break it?",
        "What does Daniel thank God for before he even goes to the king?",
      ],
    },
    quiz: quizFor(2),
  },

  3: {
    intro: {
      headline: "But even if he does not",
      body: [
        "The king has heard that he is the head of gold. He builds a statue that is gold all over - no silver, no iron, no end. Then everyone has to bow.",
        "Three men remain standing. Their answer to the king is one of the shortest and strongest confessions of faith in the Bible.",
      ],
      watchFor: [
        "How often the list of officials and instruments is repeated - and why that is mockery",
        "The words “But even if He does not” in verse 18",
        "Who is walking in the furnace as the fourth",
      ],
    },
    word: { readingCue: "Notice what the three say before they know how it will turn out." },
    depth: {
      body: [
        "The repeating of the list of officials and the orchestra is not sloppiness on the writer's part. It is mockery: the whole machine of Babylon swings into motion, and it cannot get three men to bow.",
        "Verses 17-18 are the hinge. They believe that God can rescue. And they add that even without rescue they will not bow. Faith here does not depend on the outcome.",
      ],
      terms: [
        { term: 'Dura', meaning: "The plain near Babylon where the statue stood; the exact spot has not been identified with certainty." },
        { term: "A son of the gods", meaning: "What Nebuchadnezzar saw in the furnace. The text says no more than what he saw - the book deliberately leaves the question open." },
      ],
    },
    reflection: {
      question: "Can you trust God, even if things don't turn out well?",
      practices: [
        "Write down your own “But even if He does not”: what will you keep doing if things don't turn out well?",
        "This week, look for a choice where you don't let your obedience depend on the outcome.",
        "Retell this chapter to someone younger than you.",
      ],
      memoryVerse: "Daniel 3:17-18",
      prompts: [
        "When do you find it hard to trust God?",
        "What do the three friends say to the king in verses 17 and 18?",
      ],
    },
    quiz: quizFor(3),
  },

  4: {
    intro: {
      headline: "The king writes it himself",
      body: [
        "This chapter is unusual: much of it is written in the first person, by Nebuchadnezzar. A world ruler tells in his own words how he lost his mind.",
        "There is a tree, there is a warning, and there is a year to think it over that goes by unused.",
      ],
      watchFor: [
        "The sentence the king speaks on the roof, just before the judgment",
        "What Daniel advises him to do",
        "How the chapter begins and ends",
      ],
    },
    word: { readingCue: "Read this chapter as the testimony it is: the king is speaking." },
    depth: {
      body: [
        "The tree that reaches to the sky and feeds the whole earth is a familiar picture for an empire. That the tree is cut down but the stump with its roots remains is the grace inside the judgment: it is a correction, not destruction.",
        "Daniel's advice in verse 27 is strikingly practical: break away from your sins by doing what is right, and from your iniquities by showing mercy to the oppressed. The judgment could have been averted.",
      ],
      terms: [
        { term: "A watcher, a holy one", meaning: "A messenger from heaven. In the Old Testament the term “watcher” in this sense appears only in Daniel." },
        { term: "Seven times", meaning: "Usually understood as seven years; the text itself does not spell it out." },
      ],
    },
    reflection: {
      question: "What have you received that you can thank God for?",
      practices: [
        "Name three things you have and write next to each one who you got it from.",
        "This week, notice the word “I” in your own sentences about your work.",
        "Read the end of the chapter next to the sentence the king began with, and write down what happened in between.",
      ],
      prompts: [
        "What is the king proud of in verse 30?",
        "What does the king say about God at the end of the chapter?",
      ],
    },
    quiz: quizFor(4),
  },

  5: {
    intro: {
      headline: "Weighed and found wanting",
      body: [
        "Years later, another king, the same palace. Belshazzar throws a feast and has the vessels from the temple in Jerusalem brought out so he can drink wine from them.",
        "Then a hand appears. Just a hand.",
      ],
      watchFor: [
        "What the queen still remembers about Daniel",
        "Why Daniel turns down the king's gifts",
        "The last sentence of the chapter",
      ],
    },
    word: { readingCue: "Notice the difference between this king and his predecessor in chapter 4." },
    depth: {
      body: [
        "Mene, mene, tekel, parsin are terms of weight: numbered, weighed, divided. They are coins and measures - the language of trade becomes the language of judgment.",
        "Daniel begins his explanation with a history lesson about Nebuchadnezzar. Belshazzar knew all this, he says in verse 22, and still did not humble his heart. That is the charge: not ignorance, but ignoring what you know.",
      ],
      terms: [
        { term: "Peres / Parsin", meaning: "The same root: “divided.” There is also a play on the word for “Persians.”" },
        { term: "The third highest in the kingdom", meaning: "Belshazzar ruled alongside his father Nabonidus; the most he could give away was the third place." },
      ],
    },
    reflection: {
      question: "What do you already know, but not yet do?",
      practices: [
        "Write down what you know but don't yet do, and add a day when you will start.",
        "This week, turn down something once that you could accept but don't want to earn.",
        "Compare Belshazzar with his predecessor in chapter 4, and write down the difference.",
      ],
      prompts: [
        "According to verse 22, what did Belshazzar already know?",
        "What does Daniel say about the king's reward?",
      ],
    },
    quiz: quizFor(5),
  },

  6: {
    intro: {
      headline: "Three times a day, with the windows open",
      body: [
        "By now Daniel is old and serves under his third kingdom. His fellow officials look for a charge against him and find none - except in “the law of his God.”",
        "That is the compliment hidden in this chapter: the only way to get Daniel was to punish him for his prayer.",
      ],
      watchFor: [
        "How exactly the law is worded, and why it cannot be repealed",
        "What Daniel does as soon as he hears of the decree",
        "The night the king goes through",
      ],
    },
    word: { readingCue: "Notice what Daniel does not do: he changes nothing about his habit." },
    depth: {
      body: [
        "Praying toward Jerusalem three times a day was already Daniel's habit - the text says clearly “just as he had done before.” There is no demonstration; there is only a refusal to change.",
        "Chapter 3 and chapter 6 mirror each other: there a furnace, here a den; there three young men, here one old man; both times a pagan king who afterward acknowledges the God of Israel.",
      ],
      terms: [
        { term: "Law of the Medes and Persians", meaning: "A royal decree that under Persian law could not be withdrawn, not even by the king himself." },
        { term: "Darius the Mede", meaning: "Not identified with certainty outside Daniel; there are several proposals, none of them conclusive." },
      ],
    },
    reflection: {
      question: "Which habit shows others that you believe?",
      practices: [
        "Keep a fixed moment of prayer this week, at the same time, even when it is not convenient.",
        "Write down what it would cost you if everyone at your work or school knew about your faith.",
        "Look at what the king does during the night, and write down what that says about his conscience.",
      ],
      prompts: [
        "When do you take time for God each day?",
        "What does Daniel do when he hears that praying is forbidden?",
      ],
    },
    quiz: quizFor(6),
  },

  7: {
    intro: {
      headline: "Four beasts and a throne",
      body: [
        "From here on the book changes. No more stories about Daniel, but visions that Daniel himself sees - and they frighten him.",
        "Four beasts come up out of the sea. Then a throne is set in place, and someone comes with the clouds.",
      ],
      watchFor: [
        "Where the beasts come from, and where the Son of Man comes from",
        "Who receives the kingdom in the end",
        "Daniel's own reaction in the last verse",
      ],
    },
    word: { readingCue: "This vision runs parallel to the dream in chapter 2 - but now seen from the inside." },
    depth: {
      body: [
        "Chapter 2 shows the world empires as an impressive statue: that is how people see power. Chapter 7 shows the same empires as beasts of prey from a churning sea: that is how God sees them.",
        "The “Son of Man” in verse 13 comes with the clouds to the Ancient of Days. Jesus uses exactly this title for himself, and quotes this verse at his trial - the high priest understands at once what he is saying by it.",
      ],
      terms: [
        { term: "Ancient of Days", meaning: "A picture of God as the eternal judge; the white clothing and hair stand for purity and authority." },
        { term: "A time, and times, and half a time", meaning: "A limited period of oppression. The expression returns in chapter 12 and in Revelation." },
      ],
    },
    reflection: {
      question: "What does it mean to you that God's kingdom will never pass away?",
      practices: [
        "Write side by side what happens to the four beasts and what happens to the Son of Man.",
        "Find a passage where Jesus calls himself the Son of Man, and read it.",
        "Name a worry about the future that gets smaller if verse 14 is true.",
      ],
      memoryVerse: "Daniel 7:14",
      prompts: [
        "Which beasts does Daniel see in his dream?",
        "What do God's people receive according to verse 27?",
      ],
    },
    quiz: quizFor(7),
  },

  8: {
    intro: {
      headline: "The ram, the goat and the little horn",
      body: [
        "This vision is sharper than the previous one: the angel names the kingdoms. Media and Persia, and Greece.",
        "Then comes a horn that rises up against the worship in the sanctuary. It makes Daniel ill.",
      ],
      watchFor: [
        "Which two kingdoms are named outright",
        "What happens to the daily sacrifice",
        "How Daniel ends this chapter",
      ],
    },
    word: { readingCue: "From verse 15 on Gabriel explains the vision himself - read that explanation next to the picture." },
    depth: {
      body: [
        "The great horn of the goat that breaks off and is replaced by four is almost unanimously read as Alexander the Great and the four generals who divided his empire.",
        "The “little horn” here is not the same as the one in chapter 7: that one came out of the fourth kingdom, this one out of the third. The book shows two figures who do the same thing - exalt themselves against God and his sanctuary.",
      ],
      terms: [
        { term: "The daily sacrifice", meaning: "The morning and evening offering made every day in the temple; taking it away means bringing worship to a halt." },
        { term: "2,300 evenings and mornings", meaning: "The time until the sanctuary is “properly restored.” There are different explanations of exactly how to count it." },
      ],
    },
    reflection: {
      question: "What do you do with a part of the Bible that you don't understand?",
      practices: [
        "Look up which kingdoms are named here, and where they stand in history.",
        "Write down what the vision does to Daniel at the end of the chapter, and when you have felt something like that.",
        "Read the chapter again and pay attention only to what is said about time.",
      ],
      prompts: [
        "What does Daniel do after he has been ill (verse 27)?",
        "Can you trust God without understanding everything?",
      ],
    },
    quiz: quizFor(8),
  },

  9: {
    intro: {
      headline: "He read, and he prayed",
      body: [
        "Daniel reads Jeremiah and counts: seventy years. The exile is coming to an end. His response to that good promise is remarkable - he does not sit back, he starts to pray.",
        "The prayer that follows is one of the deepest confessions of sin in the Bible. And notice the word that keeps coming back: we.",
      ],
      watchFor: [
        "How often Daniel says “we,” though he himself was faithful",
        "What he bases his plea on: not on merit",
        "When Gabriel comes: at the time of the evening sacrifice",
      ],
    },
    word: { readingCue: "Read the prayer slowly. This chapter is the heart of the book." },
    depth: {
      body: [
        "Daniel does not pray “they have sinned” but “we have sinned.” He counts himself among the people whose wrongdoing he did not share. That is intercession: you stand in the gap, not beside it.",
        "The seventy weeks in verses 24-27 are the most discussed passage in the whole book. What the explanations share: an Anointed One comes, he is cut off, and that is no accident but belongs to God's plan to “make atonement for iniquity.”",
      ],
      terms: [
        { term: "Seventy weeks", meaning: "Literally “seventy sevens.” Explanations differ on how to count them; the goal in verse 24 is not in dispute." },
        { term: "For Your sake", meaning: "A key ground of Daniel's request. He appeals to God's name and mercy, not to his people's record." },
      ],
    },
    reflection: {
      question: "Which group of people do you want to pray for, like Daniel?",
      practices: [
        "Write a confession of sin using “we,” about something in your church or your family.",
        "Read Daniel's prayer aloud once this week as your own prayer.",
        "Underline how often Daniel says “we,” and write down what he is doing by saying it.",
      ],
      prompts: [
        "What does Daniel do when he reads in Jeremiah what God has promised?",
        "Why does Daniel ask God for forgiveness, according to verse 18?",
      ],
    },
    quiz: quizFor(9),
  },

  10: {
    intro: {
      headline: "Three weeks of silence",
      body: [
        "Daniel mourns and fasts for three weeks. Nothing happens. Then someone appears by the river Tigris and says something surprising: your prayer was heard from the first day.",
        "This chapter pulls back the curtain for a moment and shows what was happening in that silence.",
      ],
      watchFor: [
        "When the prayer was heard, and when the answer arrived",
        "What happens to Daniel's body when he sees this figure",
        "How often he is touched and strengthened",
      ],
    },
    word: { readingCue: "This chapter is the introduction to the long vision of chapters 11 and 12." },
    depth: {
      body: [
        "The “prince of the kingdom of Persia” who resists for twenty-one days shows that behind the politics of nations a battle is being fought that Daniel could not see while he was praying.",
        "Daniel is touched again and again: he is raised up, enabled to speak and given strength. The messenger first gives him what he needs to be able to bear the message.",
      ],
      terms: [
        { term: "The Tigris", meaning: "Called Hiddekel in Hebrew; one of the rivers in Genesis 2." },
        { term: "Michael", meaning: "Called “one of the chief princes,” and in chapter 12 the great prince who stands watch over Daniel's people." },
      ],
    },
    reflection: {
      question: "What do you do while you wait for an answer from God?",
      practices: [
        "This week, pray three days in a row for something you see no answer to.",
        "Write down what was happening, according to this chapter, while Daniel noticed nothing.",
        "Choose someone to pray for this week without telling them.",
      ],
      prompts: [
        "According to verse 12, when was Daniel's prayer already heard?",
        "What does the angel do when Daniel has no strength left?",
      ],
    },
    quiz: quizFor(10),
  },

  11: {
    intro: {
      headline: "Kings who come and go",
      body: [
        "The longest and most detailed prophetic chapter of the book. King after king, campaign after campaign, marriage after betrayal.",
        "Don't let the density discourage you. The message is not in every detail, but in the fact that the detail is there.",
      ],
      watchFor: [
        "How often a king does “as he pleases” - and how briefly that lasts",
        "What verse 32 says about those who know their God",
        "Where the text moves from history to the end",
      ],
    },
    word: { readingCue: "Read this chapter straight through; the repetition is part of the message." },
    depth: {
      body: [
        "The kings of the North and the South are the Seleucids and the Ptolemies, the kingdoms that followed Alexander, with Israel squeezed in between. The description is so precise that critics in ancient times already argued it must have been written after the fact.",
        "Verse 32 is the verse to hold on to: “the people who know their God will firmly resist him.” In the middle of the list of powers stands one sentence about ordinary believers.",
      ],
      terms: [
        { term: "King of the North / South", meaning: "The Seleucid rulers from Syria and the Ptolemaic rulers from Egypt." },
        { term: "The Beautiful Land", meaning: "Israel, which lay geographically right between the two power blocs." },
      ],
    },
    reflection: {
      question: "Where do you need strength from God this week?",
      practices: [
        "Read the chapter with a timeline beside it and write down three names you can find there.",
        "Write down what it means to you that God knows history so precisely.",
        "Name a situation where you can't see the big picture, and set it next to what this chapter says about knowing God.",
      ],
      prompts: [
        "How long do the kings in this chapter stay in power?",
        "What does verse 32 say about people who know God?",
      ],
    },
    quiz: quizFor(11),
  },

  12: {
    intro: {
      headline: "Those who sleep will awake",
      body: [
        "The end of the book. Michael rises up, there comes a time of distress like never before, and then follows the clearest word about the resurrection in the whole Old Testament.",
        "Daniel asks what the outcome will be. The answer he gets is not the explanation he is looking for.",
      ],
      watchFor: [
        "What happens to those who “sleep in the dust of the earth”",
        "What Daniel has to do with the book",
        "The very last sentence spoken to him personally",
      ],
    },
    word: { readingCue: "Read verse 13 as the answer to everything Daniel has been through in this book." },
    depth: {
      body: [
        "Verse 2 speaks plainly about resurrection to life and to judgment. In the Old Testament this hope is rarely stated so openly; here it is the conclusion of the whole book.",
        "Daniel does not get his explanation. Instead he gets an instruction and a promise: go on your way until the end, rest, and arise to your inheritance at the end of the days. The book ends with a personal pledge, not with a chart.",
      ],
      terms: [
        { term: "Seal the book", meaning: "To keep and guard it until the time of the end - not to hide it, but to keep it safe." },
        { term: "Your inheritance at the end of the days", meaning: "Literally his allotted portion; the same word used for a share of land in the promised land." },
      ],
    },
    reflection: {
      question: "What are you taking with you from the book of Daniel?",
      practices: [
        "Write down in your own words what is promised to those who awake.",
        "Name someone who has been for you what verse 3 describes, and let that person know.",
        "Set the end of Daniel next to the end of Revelation and write down what matches.",
      ],
      memoryVerse: "Daniel 12:3",
      prompts: [
        "Which story from Daniel stays with you most?",
        "What promise does Daniel receive in the last verse?",
        "Which habit of Daniel's do you want to take over?",
      ],
      noteTags: ['daniel', "study"],
    },
    quiz: quizFor(12),
  },
};
