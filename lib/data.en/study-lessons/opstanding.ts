import type { LessonContent } from '../../data/study-lessons/types';

/**
 * "De opstanding van Jezus" - 3 lessen. Johannes 20 en Handelingen 2.
 *
 * Reference implementation for authored lesson content: every optional field is
 * filled in here so the shape is visible at a glance. Other studies may fill in
 * as much or as little as they like; lib/studyFlow.ts falls back for the rest.
 */
export const opstandingLessons: Record<number, LessonContent> = {
  1: {
    intro: {
      headline: "The tomb is open, and no one understands it",
      body: [
        "John does not tell the resurrection as a victory parade. He begins in the dark, with a woman who is crying and a stone that is gone. The first response to the empty tomb is not faith but confusion.",
        "That is remarkable. Anyone making up a story to convince people would not choose women as the first witnesses - at that time their testimony hardly counted in court. That very choice makes the account more believable, not less.",
      ],
      watchFor: [
        "How often the words “see” and “saw” come back, and what exactly is seen each time",
        "The difference between what Peter does and what “the other disciple” does",
        "Why Mary turns around - and what happens when she does",
      ],
    },
    word: {
      readingCue: "Read the text carefully and take your time. Notice what the witnesses see, and how they respond.",
    },
    depth: {
      body: [
        "The linen cloths left lying there are no minor detail. If you steal a body, you take it cloths and all; you don't unwrap it first. The face cloth rolled up by itself points to order, not haste.",
      ],
      terms: [
        { term: "the first day of the week", meaning: "Sunday. For Jewish readers the week began with this day - a new beginning, not the end of an old week." },
        { term: "Rabboni", meaning: "“Teacher” in the language the Jews spoke, literally “my master.” A closer, more personal form of address than the ordinary “rabbi.”" },
      ],
    },
    reflection: {
      question: "Where do you notice that Jesus knows you?",
      practices: [
        "Write down how you recognize Jesus when you can't see him: which words, which moments.",
        "Read this passage aloud once more this week, and pay attention only to what is seen.",
        "Tell someone why it matters that the first witness was a woman, and what that says about the account.",
      ],
      memoryVerse: "John 20:16",
      prompts: [
        "What stands out to you in this story?",
        "How does Mary recognize Jesus?",
        "What do you want to do with this story this week?",
      ],
      placeholder: "Write down what stood out to you...",
      noteTags: ["resurrection", "John 20"],
    },
  },

  2: {
    intro: {
      headline: "Doubt gets a name",
      body: [
        "Thomas is often painted as the unbeliever. But he only asks for exactly what the other disciples had already received: to see Jesus, wounds and all. His demand is no bigger than their experience.",
        "And the answer he gets is not a rebuke but an invitation. Jesus comes back, especially for him, and offers him exactly what he asked for.",
      ],
      watchFor: [
        "That Jesus says the same thing more than once: “Peace be with you”",
        "What Jesus does with the wounds - he does not hide them",
        "Thomas's confession, and how far it goes",
      ],
    },
    word: {
      readingCue: "Notice the difference between what Thomas demands and what he finally says.",
    },
    depth: {
      body: [
        "The confession “My Lord and my God!” is the strongest in John's Gospel. John opens his book with “the Word was God” and closes the circle here: a disciple now says it out loud, to Jesus himself.",
      ],
      terms: [
        { term: 'Didymus', meaning: "Greek for “twin,” Thomas's nickname." },
      ],
    },
    reflection: {
      question: "What makes it hard for you to believe without seeing?",
      practices: [
        "Write down the question you would ask Jesus if you could see him once.",
        "Seek out someone who has doubts this week, and listen without trying to fix it right away.",
        "Read verse 29 once every day, and ask yourself what “blessed” means there.",
      ],
      memoryVerse: "John 20:29",
      prompts: [
        "Where are you like Thomas?",
        "What does Thomas say when he sees Jesus?",
        "What helps you keep believing?",
      ],
      noteTags: ["resurrection", "doubt", "John 20"],
    },
  },

  3: {
    intro: {
      headline: "From empty tomb to public message",
      body: [
        "Seven weeks after Passover, Peter - the same man who denied Jesus - stands preaching in Jerusalem, a stone's throw from the tomb. He builds his case not on his own experience but on Scripture.",
        "What was still confusion in John 20 has become here an argument you can pass on. That is the bridge between personal faith and the church.",
      ],
      watchFor: [
        "How often Peter quotes the Old Testament",
        "That he mentions David as someone who died and was buried",
        "What the sermon is building toward",
      ],
    },
    word: {
      readingCue: "Follow the reasoning. Peter builds something up step by step.",
    },
    depth: {
      body: [
        "Peter quotes Psalm 16. His argument is simple: David wrote that God would not abandon his soul to the realm of the dead - but David's tomb could still be pointed out in Jerusalem. So the psalm had to be about someone else.",
      ],
      terms: [
        { term: "Hades", meaning: "The Greek word for the realm of the dead - not the place of punishment. Psalm 16 calls it Sheol." },
      ],
      showMedia: true,
    },
    reflection: {
      question: "What does it mean to you that Jesus really rose?",
      practices: [
        "This week, explain the resurrection to someone in three sentences, with Scripture, the way Peter does.",
        "Read all of Psalm 16 and underline what Peter quotes from it.",
        "Write down which part of his argument convinces you most, and why that one.",
      ],
      memoryVerse: "Acts 2:32",
      prompts: [
        "Which words of David does Peter quote?",
        "How would you tell someone in your own words that Jesus is alive?",
      ],
      noteTags: ["resurrection", "Acts 2", "Pentecost"],
    },
  },
};
