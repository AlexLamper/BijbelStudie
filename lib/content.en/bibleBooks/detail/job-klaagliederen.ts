import type { BookDetail } from "../../../content/bibleBooks/types";

/** Job through Lamentations. Page-only content, see BookDetail in ../types. */
export const DETAIL_JOB_KLAAGLIEDEREN: BookDetail[] = [
  {
    slug: "job",
    aboutAnswer:
      "Job is about a devout man who loses everything without knowing why, and about whether you can keep trusting God when suffering can't be explained. After long talks with his friends, God himself speaks, and Job comes to know him instead of understanding him.",
    author: {
      answer:
        "The book of Job doesn't name its author. Who wrote it is unknown.",
      detail:
        "An old Jewish tradition in the Talmud names Moses as the author. Others think of the time of Solomon, when wisdom literature flourished in Israel, and still others of the period after the exile. What is clear is that the poet was a master of Hebrew: Job contains more rare words than any other book of the Bible. Evangelical interpreters usually leave the question of authorship open and read the book as inspired, whoever held the pen.",
    },
    date: {
      answer:
        "That is uncertain. The events take place in the time of the patriarchs, but estimates of when the book was written down range from the time of Moses to after the exile.",
      detail:
        "Job lives in the land of Uz, east of Israel, and his world resembles Abraham's: wealth is counted in herds, and Job himself offers sacrifices for his children, without priest or temple. There is no reference to the law, the exodus, or the kings. That is exactly why the book speaks across the boundaries of nation and time to anyone struggling with suffering they can't explain. Ezekiel already mentions Job as a well-known righteous man, along with Noah and Daniel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Prologue",
        text: "In prose the reader meets Job, wealthy and God-fearing. Twice we look in on the heavenly council, where Satan claims that Job serves God only because things go well for him. Job loses his livestock, his servants, his ten children, and his health, and still says: “The LORD gave, and the LORD has taken away. Blessed be the name of the LORD.” Three friends arrive and sit silent for seven days.",
      },
      {
        range: "3-31",
        chapter: 3,
        title: "The conversations",
        text: "Job begins by cursing the day he was born. Then come three rounds in which Eliphaz, Bildad, and Zophar argue more and more sharply that Job must have sinned. Job pushes back, wishes for a mediator between God and himself (9:33), and confesses in the middle of the darkness that his Redeemer lives (19:25). The poem on wisdom (chapter 28) and Job's last defense (29-31) close this part.",
      },
      {
        range: "32-37",
        chapter: 32,
        title: "Elihu",
        text: "A young listener has held back for a long time and then bursts out, angry at Job and the friends alike. He argues that God speaks to people through pain and hardship to bring them back from the wrong path. His last words describe an approaching thunderstorm, and so he leads into the moment when God himself speaks out of the storm.",
      },
      {
        range: "38-41",
        chapter: 38,
        title: "God speaks",
        text: "God begins with a question: “Where were you when I laid the foundations of the earth?” What follows is a tour past sea and stars, rain and wild animals, from the deer to the eagle. Job puts his hand over his mouth. In a second speech God shows Behemoth and Leviathan, forces no human can get a grip on, but which are no problem for him.",
      },
      {
        range: "42",
        chapter: 42,
        title: "Epilogue",
        text: "Job admits that he spoke about things too wonderful for him, and says: “My ears had heard of You, but now my eyes have seen You.” God rebukes the friends and has Job pray for them. Then he restores Job's life and gives him twice what he had before, and sons and daughters again.",
      },
    ],
    themes: [
      {
        title: "Suffering without explanation",
        text: "The reader knows the heavenly scene from chapters 1 and 2; Job doesn't. Even at the end he gets no explanation. The book teaches that there is suffering that can't be traced back to one's own guilt, and that God has the last word even where he doesn't reveal his reasons (38-42).",
      },
      {
        title: "Where neat theories fall short",
        text: "The friends reason: whoever suffers has sinned (4:7-8; 8:4-6). Much of what they say sounds devout, but applied to Job it is cruel. God rules that they have not spoken about him accurately (42:7). In this way the book warns every comforter who has an explanation too quickly.",
      },
      {
        title: "Honest complaint to God",
        text: "Job doesn't talk about God but to him, sometimes bitterly and raw (chapters 3, 7, and 10). Yet he holds on to God and seeks him out. God takes that more seriously than the friends' tidy theology: at the end he calls Job “My servant” four times (42:7-8).",
      },
    ],
    passages: [
      {
        ref: "Job 1-2",
        chapter: 1,
        title: "The heavenly council",
        text: "Satan challenges God over Job's loyalty, and in a short time Job loses everything he had.",
      },
      {
        ref: "Job 3",
        chapter: 3,
        title: "Job curses the day of his birth",
        text: "One of the darkest laments in the Bible, spoken by a man who doesn't let go of God.",
      },
      {
        ref: "Job 19",
        chapter: 19,
        title: "My Redeemer lives",
        text: "Abandoned by friends and family, Job confesses: “I know that my Redeemer lives” (19:25).",
      },
      {
        ref: "Job 28",
        chapter: 28,
        title: "Where can wisdom be found?",
        text: "A poem about miners who dig up precious metal, while wisdom is found only in the fear of the Lord.",
      },
      {
        ref: "Job 38",
        chapter: 38,
        title: "God answers out of the storm",
        text: "A flood of questions about creation that makes Job small and at the same time brings him to rest.",
      },
      {
        ref: "Job 42",
        chapter: 42,
        title: "Now my eyes have seen you",
        text: "Job meets God, prays for the friends who hurt him, and is restored.",
      },
    ],
    inScripture: [
      "Job belongs to the wisdom books, along with Proverbs and Ecclesiastes, and is a counterweight for anyone who turns Proverbs into a formula. Ezekiel names Job as an example of righteousness (Ezekiel 14:14), James points to his perseverance and to the outcome from the Lord (James 5:11), and Paul quotes Job 5:13 in 1 Corinthians 3:19.",
      "Job's longing for a mediator who can lay his hand on both God and man (9:33), for a witness in heaven (16:19), and for a living Redeemer (19:25) sounds to Christian readers like a question answered in Christ, the one mediator between God and men (1 Timothy 2:5). And in Christ we see a Righteous One who truly suffered though innocent.",
    ],
    readingTip:
      "First read chapters 1-2 and 38-42 back to back, so you know the frame. Then take the conversations in small portions, and note for each speaker in one sentence what he claims. Watch where Job complains about God and where he speaks to God. Don't judge the friends too quickly: their mistake is often in how they apply things, not in every sentence.",
    related: [
      { slug: "psalmen", reason: "Lament psalms such as Psalms 22 and 88 give words to the same kind of suffering." },
      { slug: "prediker", reason: "Another wisdom book that is honest about the limits of human understanding." },
      { slug: "jakobus", reason: "James points to Job's perseverance as an example for those who are tested." },
    ],
  },
  {
    slug: "psalmen",
    aboutAnswer:
      "Psalms is a collection of 150 songs and prayers with which Israel, and later the church, worships God, calls on him, and brings complaints to him. They give words to everything a believer can go through: joy, fear, guilt, thankfulness, doubt, and trust.",
    author: {
      answer:
        "The Psalms have many poets. The headings name David for more than seventy psalms, and also Asaph, the sons of Korah, Solomon, Heman, Ethan, and Moses, among others; some are anonymous.",
      detail:
        "The headings are part of the Hebrew text, where they are often counted as the first verse. The New Testament assumes David's authorship, for example with Psalm 16 (Acts 2:25) and Psalm 110 (Mark 12:36). Critical scholars regard the headings as later additions and are more cautious about attributions. Evangelical interpreters usually take them seriously as old and reliable tradition.",
    },
    date: {
      answer:
        "The Psalms arose over nearly a thousand years: from Moses (Psalm 90) through David around 1000 BC to after the exile (Psalms 126 and 137). As a collection of five books, the whole took shape in the centuries after the return from Babylon.",
      detail:
        "Many psalms were sung in the temple service in Jerusalem, with choirs and instruments, as 1 Chronicles describes for David's time. Others are personal prayers that were later taken up into worship. The Songs of Ascents were sung by pilgrims on their way to the festivals in Jerusalem. After the temple was destroyed, the collection became the prayer book of a people in exile, and after that of the synagogue and the early Christians.",
    },
    structure: [
      {
        range: "1-41",
        chapter: 1,
        title: "Book I",
        text: "Almost all the psalms in this first book carry David's name, and many of them are personal prayers in distress: on the run from Absalom (Psalm 3), attacked by enemies, sick, or ashamed. Here Psalms 22 and 23 also stand side by side, from being forsaken to the Shepherd. The book closes with a doxology and a double amen at the end of Psalm 41.",
      },
      {
        range: "42-72",
        chapter: 42,
        title: "Book II",
        text: "The second book opens with the longing of the sons of Korah: “As the deer pants for streams of water.” Strikingly, “God” appears here more often than the name the LORD. Psalm 51, David's confession after his sin with Bathsheba, is in this section. Psalm 72 prays for a king who gives justice to the poor and ends with the note that the prayers of David are concluded.",
      },
      {
        range: "73-89",
        chapter: 73,
        title: "Book III",
        text: "Asaph opens with an honest struggle: Why do the wicked prosper? Only in God's sanctuary does he understand (Psalm 73). Then come laments over a ruined sanctuary (Psalms 74 and 79) and Psalm 88, which ends without a ray of light. Psalm 89 sings of the covenant with David and asks at the end where God's former loving devotion has gone.",
      },
      {
        range: "90-106",
        chapter: 90,
        title: "Book IV",
        text: "After the crisis of Book III the view turns back to Moses, the time before the kings: Psalm 90 is his prayer about the shortness of human life. Then we hear repeatedly that the LORD reigns (Psalms 93 and 96-99). Psalms 103 and 104 praise God as the one who forgives and as Creator, and 105-106 tell the story of God's faithfulness and Israel's unfaithfulness.",
      },
      {
        range: "107-150",
        chapter: 107,
        title: "Book V",
        text: "The last book begins with thanks for people God gathered from every direction. Psalm 110 speaks of a King who is also a Priest, Psalm 119 celebrates God's word in 22 stanzas following the Hebrew alphabet, and the Songs of Ascents (120-134) accompany pilgrims to Jerusalem. The collection ends with five psalms that begin and end with Hallelujah.",
      },
    ],
    themes: [
      {
        title: "The LORD is King",
        text: "Behind all the laments stands the conviction that God rules over nations, nature, and history. Psalm 2 sets the anointed king over against rebellious nations, and Psalms 93 and 96-99 proclaim that the LORD reigns. That is why the poet can keep asking for justice even in chaos.",
      },
      {
        title: "Lament that turns to trust",
        text: "About a third of the psalms are laments. The pattern keeps returning: a cry to God, complaint, request, and a turn to trust or praise, as in Psalms 13 and 22. Psalm 88 shows that the turn doesn't always come, and that a prayer like that is in the Bible too.",
      },
      {
        title: "God's word as a joy",
        text: "The collection opens with someone whose delight is in the Law of the LORD (Psalm 1). Psalm 19 sings of the law alongside the starry sky, and Psalm 119 says to God: “Your word is a lamp to my feet and a light to my path.” Law here means instruction: direction for life, not a burden.",
      },
    ],
    passages: [
      {
        ref: "Psalm 1",
        chapter: 1,
        title: "The two ways",
        text: "The gateway to the collection: the righteous like a tree by streams of water, the wicked like chaff.",
      },
      {
        ref: "Psalm 22",
        chapter: 22,
        title: "My God, my God",
        text: "The lament Jesus cries out on the cross, which ends in praise to the ends of the earth.",
      },
      {
        ref: "Psalm 23",
        chapter: 23,
        title: "The LORD is my shepherd",
        text: "The best-known psalm: green pastures, the valley of the shadow of death, and a table prepared.",
      },
      {
        ref: "Psalm 51",
        chapter: 51,
        title: "Create in me a clean heart",
        text: "David's confession after Bathsheba, the model of sincere repentance for the whole church.",
      },
      {
        ref: "Psalm 90",
        chapter: 90,
        title: "The prayer of Moses",
        text: "About the eternal God and passing humanity, with the request that we learn to number our days.",
      },
      {
        ref: "Psalm 139",
        chapter: 139,
        title: "LORD, you have searched me",
        text: "God knows the poet completely, from his thoughts to how he was formed in the womb.",
      },
    ],
    inScripture: [
      "Along with Isaiah, Psalms is the book the New Testament quotes most often. Jesus names the psalms alongside the Law and the Prophets as writings that speak about him (Luke 24:44). On the cross he prays Psalm 22 and Psalm 31, and Hebrews builds much of its argument on Psalms 2, 95, and 110.",
      "The royal psalms point beyond David and his sons: no king in Jerusalem lived up to Psalm 72 or 110. So the apostles read them as prophecy about Christ, the Son of David (Acts 2:25-36). Paul urges the church to teach one another with psalms and hymns (Colossians 3:16), and in the Reformed tradition the psalms are still sung in metrical form today.",
    ],
    readingTip:
      "Don't read Psalms from front to back in a few days like an ordinary book, but one or a few a day, aloud or as a prayer. Read the heading too, and first ask what kind of psalm it is: praise, lament, thanks, or wisdom. Keep a list of psalms for different moments, and take Psalm 119 one or two stanzas at a time.",
    related: [
      { slug: "2-samuel", reason: "The history of David behind many psalms, such as Psalm 51 and Psalm 3." },
      { slug: "hebreeen", reason: "Hebrews reads Psalms 2, 95, and 110 as words about Christ." },
      { slug: "klaagliederen", reason: "The same language of lament as in Psalms 74 and 79, focused on ruined Jerusalem." },
    ],
  },
  {
    slug: "spreuken",
    aboutAnswer:
      "Proverbs is about living wisely before God in ordinary life: work, money, speech, friendship, marriage, and raising children. It teaches that real wisdom begins with the fear of the LORD and shows itself in everyday choices.",
    author: {
      answer:
        "Most of it comes from King Solomon (1:1; 10:1; 25:1). The book also contains sayings of the wise, of Agur son of Jakeh, and of King Lemuel, who passes on his mother's lessons.",
      detail:
        "According to 1 Kings 4, Solomon spoke three thousand proverbs; Proverbs contains a selection of them. Chapter 25 notes that the men of King Hezekiah copied proverbs of Solomon, so the collection grew in stages. Many interpreters point to similarities between 22:17-24:22 and the Egyptian wisdom text of Amenemope. Critical scholars are cautious about crediting Solomon, while evangelical interpreters see no reason to doubt the headings.",
    },
    date: {
      answer:
        "The core goes back to Solomon in the 10th century BC. A further collection was made around 700 BC under Hezekiah, and the book received its final form after that; exactly how late is uncertain.",
      detail:
        "In the ancient Near East, wisdom teaching belonged to the royal court: young men were prepared for responsibility in government, law, and trade. Proverbs often addresses a son, which fits such a training setting, but also the family. The book focuses not on temple or sacrifices but on the street, the city gate, the market, and the home, where God's people had to show every day who their God was.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "In praise of wisdom",
        text: "After the motto in 1:7 come long speeches from a father to his son: choose your friends well, don't let yourself be seduced, trust in the LORD with all your heart (3:5). Wisdom appears as a woman calling out in the streets, and in chapter 8 she tells that she was already there when God founded the world. Chapter 9 ends with two invitations: to the feast of wisdom or of folly.",
      },
      {
        range: "10-22",
        chapter: 10,
        title: "Proverbs of Solomon",
        text: "From here the form changes: short, separate sayings of two lines, often built as a contrast. The righteous and the wicked, the diligent and the slacker, the wise and the fool keep facing each other. Topics change from verse to verse: honest dealing (11:1), a gentle answer (15:1), the power of the tongue (18:21), how to treat rich and poor.",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Sayings of the wise",
        text: "From 22:17 a teacher again speaks personally to his student. He warns against robbing the poor, against putting up security, against drunkenness, and against envying bad people. A small addition (24:23-34) ends with a scene full of humor: the slacker's field, overgrown with thorns, a lesson for anyone who will see it.",
      },
      {
        range: "25-29",
        chapter: 25,
        title: "Collected by Hezekiah's men",
        text: "This series uses many comparisons from daily life: cold water to a thirsty soul, a city without walls, a dog that returns to its vomit. Here too is the call to give your enemy food when he is hungry (25:21-22). Chapter 26 places two sayings about answering a fool right next to each other, and they seem to contradict each other.",
      },
      {
        range: "30-31",
        chapter: 30,
        title: "Agur and Lemuel",
        text: "Agur begins modestly: he has not learned wisdom and asks who has gone up to heaven. He prays for neither poverty nor riches, and lists things in series of three and four. King Lemuel passes on his mother's teaching about strong drink and justice for the poor. The book closes with an alphabetical poem about a strong, wise woman who fears the LORD.",
      },
    ],
    themes: [
      {
        title: "The fear of the LORD",
        text: "“The fear of the LORD is the beginning of knowledge” (1:7), and “the beginning of wisdom” (9:10). So wisdom in Proverbs is never just cleverness or life experience: it begins with reverence for God and trust in him (3:5-7). That is why the fool isn't stupid but someone who lives as if God weren't there.",
      },
      {
        title: "The power of words",
        text: "No topic comes back as often as speech. Life and death are in the power of the tongue (18:21), where words are many, sin is not absent (10:19), and a gentle answer turns away wrath (15:1). Gossip, flattery, lies, and quarrels are exposed again and again.",
      },
      {
        title: "Work, money, and honesty",
        text: "Proverbs sends the slacker to the ant (6:6) and praises hard work, but also warns against rushing to get rich and against dishonest scales (11:1). Whoever oppresses the poor insults their Maker (14:31). In this book economics is a moral matter.",
      },
    ],
    passages: [
      {
        ref: "Proverbs 3",
        chapter: 3,
        title: "Trust in the LORD",
        text: "“Trust in the LORD with all your heart, and lean not on your own understanding” (3:5).",
      },
      {
        ref: "Proverbs 6",
        chapter: 6,
        title: "Go to the ant",
        text: "A lesson for the slacker, followed by six things the LORD hates, seven in fact.",
      },
      {
        ref: "Proverbs 8",
        chapter: 8,
        title: "Wisdom at creation",
        text: "Wisdom tells that she was with God when he established the heavens, as a skilled craftsman and his delight.",
      },
      {
        ref: "Proverbs 26",
        chapter: 26,
        title: "Answering a fool",
        text: "Two sayings that seem to contradict each other and together teach that wisdom has to weigh the situation.",
      },
      {
        ref: "Proverbs 31",
        chapter: 31,
        title: "The wife of noble character",
        text: "An alphabetical closing poem about a woman who works, cares, trades, and fears the LORD.",
      },
    ],
    inScripture: [
      "Proverbs is one of the three wisdom books, and Job and Ecclesiastes guard its edges: what usually goes a certain way doesn't always go that way. The New Testament quotes the book several times: Hebrews 12:5-6 on the Lord's discipline (3:11-12), Romans 12:20 on food for your enemy (25:21-22), and James and Peter on God giving grace to the humble (3:34). The letter of James is in many ways Proverbs for the church.",
      "Jesus calls himself greater than Solomon (Matthew 12:42), and Paul calls Christ “the wisdom of God” (1 Corinthians 1:24), in whom are hidden all the treasures of wisdom (Colossians 2:3). Many church fathers and Reformers therefore read Wisdom in Proverbs 8 in the light of Christ.",
    ],
    readingTip:
      "Read chapters 1 through 9 as continuous text. Then take one chapter of the separate sayings each day; there are 31, as many as the days in a long month. Read slowly, choose one proverb that strikes you, and carry it with you all day. Keep in mind that proverbs are rules of thumb, not guarantees.",
    related: [
      { slug: "prediker", reason: "Another wisdom book that shows where rules of thumb stop working." },
      { slug: "jakobus", reason: "The letter that applies the practical wisdom of Proverbs to the church." },
      { slug: "1-koningen", reason: "The story of Solomon, his prayer for wisdom, and his later fall." },
    ],
  },
  {
    slug: "prediker",
    aboutAnswer:
      "Ecclesiastes is about the search for lasting meaning in a life as fleeting as a breath. The writer examines wisdom, pleasure, work, and possessions, and arrives at a sober joy in God's gifts and at reverence for God.",
    author: {
      answer:
        "The writer calls himself the Teacher, son of David and king in Jerusalem (1:1). Jewish and Christian tradition have read this as Solomon.",
      detail:
        "The Hebrew word Qohelet means something like “one who calls an assembly together.” The name Solomon appears nowhere, and the ending (12:9-14) speaks of the Teacher in the third person. So many interpreters, conservative ones too, think of a later sage writing in the role of Solomon. In their view the language resembles late Hebrew. Others hold to Solomon as the author, possibly at the end of his life.",
    },
    date: {
      answer:
        "If Solomon is the author, then in the 10th century BC. Those who read the language as late Hebrew date the book after the exile, around the 4th or 3rd century BC. There is no final answer.",
      detail:
        "The book bears no traces of any specific political crisis. It looks at things that happen in every century: injustice in court, a king you'd better be careful with, rich people who can't sleep, heirs who squander what someone else built up. Its first readers were believers who knew the wisdom of Proverbs and were running into its limits. In the synagogue Ecclesiastes is read at the Feast of Tabernacles, the festival of harvest and of temporary shelters.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "The great experiment",
        text: "The book opens with “Futility of futilities” and a poem about sun, wind, and rivers that go round endlessly without anything new happening. Then the Teacher describes how as king he tried everything: study, laughter, wine, building projects, gardens, singers, and treasures. The wise and the fool both die. Still, chapter 2 ends with a first ray of light: to eat and drink and find good in your work comes from God's hand.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "Time and injustice",
        text: "There is a time for everything: to be born and to die, to weep and to laugh. God has set eternity in the human heart (3:11), but people can't take in his work. The Teacher sees the tears of the oppressed with no comforter, lonely toil, and the value of being together: two are better than one. He warns against hasty promises to God and against a love of money that is never satisfied.",
      },
      {
        range: "7-10",
        chapter: 7,
        title: "Wisdom under the sun",
        text: "In short sayings the Teacher weighs what is better: a good name, the house of mourning, patience. He admits that there is no righteous person on earth who never sins (7:20), and that no one can figure out God's work. Because the same fate awaits all, he calls on you to eat your bread with joy and to do what your hand finds to do. Chapter 10 shows how small the folly is that can spoil much wisdom.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Conclusion",
        text: "Cast your bread upon the waters: dare to give and to venture without seeing everything ahead. Enjoy your youth, but know that God judges. “Remember your Creator in the days of your youth” (12:1), before old age comes, pictured as a house falling into decay. The dust returns to the earth, the spirit to God. The ending sums it up: fear God and keep his commandments.",
      },
    ],
    themes: [
      {
        title: "Everything is fleeting",
        text: "The word the BSB translates as “futility” frames the book (1:2; 12:8). It doesn't mean that everything is worthless, but that nothing lasts and nothing can be held. Whoever makes work, pleasure, or knowledge the foundation of life is grasping at vapor.",
      },
      {
        title: "Life as a gift from God's hand",
        text: "Seven times the Teacher comes back to eating, drinking, and enjoying your work (among others 2:24; 3:13; 9:7). This isn't living it up out of despair, but receiving what God gives, within the limits he sets. Those who can't control everything can still be thankful.",
      },
      {
        title: "Death, eternity, and judgment",
        text: "Death puts every achievement in perspective (2:16; 9:5). At the same time God has set eternity in the heart (3:11), and he will bring every deed into judgment (12:14). That tension between passing things and eternity gives the book its seriousness.",
      },
    ],
    passages: [
      {
        ref: "Ecclesiastes 1",
        chapter: 1,
        title: "Nothing new under the sun",
        text: "The opening about the endless cycle of sun, wind, and water, and a person who gains nothing lasting from it.",
      },
      {
        ref: "Ecclesiastes 3",
        chapter: 3,
        title: "A time for everything",
        text: "The well-known poem about being born and dying, planting and uprooting, keeping silent and speaking.",
      },
      {
        ref: "Ecclesiastes 4",
        chapter: 4,
        title: "Two are better than one",
        text: "On friendship and working together, with the picture of a cord of three strands that is not quickly broken.",
      },
      {
        ref: "Ecclesiastes 9",
        chapter: 9,
        title: "Eat your bread with joy",
        text: "Because life is short, a call to enjoy what God gives and to do your work with all your might.",
      },
      {
        ref: "Ecclesiastes 12",
        chapter: 12,
        title: "Remember your Creator",
        text: "Old age in pictures, the silver cord that snaps, and the conclusion: fear God and keep his commandments.",
      },
    ],
    inScripture: [
      "Ecclesiastes reads like a long reflection on Genesis 3: people are taken from dust and return to dust (Ecclesiastes 3:20; 12:7), and their work comes with toil and sweat. Alongside Proverbs, the book guards the truth that wisdom is no guarantee of success. Paul writes that the creation was subjected to “futility,” in hope (Romans 8:20), and so uses the language of Ecclesiastes.",
      "Jesus' parable of the rich fool (Luke 12:16-21) sounds like an echo of Ecclesiastes 2. And where the Teacher sees all labor under the sun ending in death, Paul proclaims after Christ's resurrection that the labor of believers “in the Lord is not in vain” (1 Corinthians 15:58).",
    ],
    readingTip:
      "Read Ecclesiastes in one or two sittings, so you feel its movement, and underline every “under the sun” and every call to enjoy. With hard statements, ask whether the Teacher is observing, investigating, or recommending something. Read the ending (12:9-14) as the lens through which the whole is meant to be seen, not as a loose add-on.",
    related: [
      { slug: "spreuken", reason: "The rules of thumb of wisdom whose limits Ecclesiastes honestly shows." },
      { slug: "job", reason: "Another wisdom book that doesn't explain away suffering or the mystery of God." },
      { slug: "1-corinthiers", reason: "Chapter 15: because of the resurrection, work for the Lord is not in vain." },
    ],
  },
  {
    slug: "hooglied",
    aboutAnswer:
      "Song of Solomon is about the love between a bride and her bridegroom: longing, searching, finding, and faithfulness. The church has also long seen in it a picture of the love between God and his people, or between Christ and the church.",
    author: {
      answer:
        "The heading reads “Solomon's Song of Songs” (1:1); Song of Songs means the finest of songs. Tradition sees Solomon as the poet; the Hebrew can also mean that it is dedicated to him or is about him.",
      detail:
        "According to 1 Kings 4, Solomon wrote more than a thousand songs, and his name appears several times in the book. Many scholars see Song of Solomon as a collection of love songs by different poets, later brought together under Solomon's name. Whether it is one story with a continuous line or a collection of separate songs isn't settled even among evangelical interpreters. What is clear is that it was written with great artistry.",
    },
    date: {
      answer:
        "If Solomon is the poet, then in the 10th century BC. Because of words that may point to later Hebrew or Persian influence, others think of a later time. The date remains uncertain.",
      detail:
        "The songs breathe the land of Israel: vineyards and pomegranates, Lebanon and En-gedi, Sharon and the mountains of Gilead. The comparison of the bride with Tirzah and Jerusalem (6:4) names two capital cities side by side, which some see as a sign of an early date. In Jewish tradition Song of Solomon is read at Passover, the feast of freedom from Egypt, as a song about God's love for Israel.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Longing",
        text: "The song begins in the middle of longing: the bride wants to be kissed and asks where her beloved grazes his flock. The sun has darkened her and she feels unsure of herself; he calls her beautiful. In chapter 2 he calls her out into the spring, for the winter is past. For the first time we hear the charge to the daughters of Jerusalem not to awaken love until the time is right.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Searching and finding",
        text: "At night the bride searches the streets for her beloved until she finds him. Then a procession approaches from the wilderness: Solomon's carriage on his wedding day. In chapter 4 the bridegroom describes his bride from head to toe and calls her a locked garden. After a second night scene, in which she opens the door too late, she describes him to the daughters of Jerusalem.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "Finding again",
        text: "The bride knows where her beloved is: in his garden, and she belongs to him and he to her (6:3). The bridegroom praises her again, as awesome as an army with banners. Chapter 7 holds a new description of her beauty, now from the feet upward, and ends with her invitation to go out together to the fields and vineyards.",
      },
      {
        range: "8",
        chapter: 8,
        title: "The power of love",
        text: "The last chapter holds the high point of the book: “Set me as a seal over your heart,” for love is as strong as death, and many waters cannot quench it. Anyone who offered all their wealth for such love would be scorned. Then come short pieces about a little sister and a vineyard, and the song ends with a call to the beloved.",
      },
    ],
    themes: [
      {
        title: "Love as the Creator's gift",
        text: "Song of Solomon celebrates physical love without shame and without crudeness, like an echo of Genesis 2, where man and woman were naked and not ashamed. That this book is in the Bible says that desire, beauty, and tenderness within marriage are good gifts from God.",
      },
      {
        title: "Wait for the right time",
        text: "Three times the bride charges the daughters of Jerusalem not to awaken love until the time is right (2:7; 3:5; 8:4). Love is powerful and so should not be forced or stirred up too early. The book combines passion with patience.",
      },
      {
        title: "Exclusive and faithful love",
        text: "“I belong to my beloved and he belongs to me” (6:3; compare 2:16). The love in Song of Solomon isn't shared and can't be bought (8:7). It is as strong as death, a picture of unconditional devotion that holds to the end (8:6).",
      },
    ],
    passages: [
      {
        ref: "Song of Solomon 2",
        chapter: 2,
        title: "Arise, come away",
        text: "The rose of Sharon, the banner of love, and the invitation to go out into the spring.",
      },
      {
        ref: "Song of Solomon 3",
        chapter: 3,
        title: "Searching in the night",
        text: "The bride searches for the one her soul loves, and Solomon's wedding procession passes by.",
      },
      {
        ref: "Song of Solomon 4",
        chapter: 4,
        title: "You are altogether beautiful",
        text: "The bridegroom admires his bride and calls her a locked garden and a sealed fountain.",
      },
      {
        ref: "Song of Solomon 5",
        chapter: 5,
        title: "My beloved is dazzling and ruddy",
        text: "After a missed meeting the bride describes, full of admiration, who her beloved is.",
      },
      {
        ref: "Song of Solomon 8",
        chapter: 8,
        title: "As strong as death",
        text: "The seal on the heart and a love that no water can quench and no money can buy.",
      },
    ],
    inScripture: [
      "Song of Solomon stands in a long biblical line in which marriage is central, from Genesis 2 to the prophets. Hosea, Isaiah, and Ezekiel describe God's covenant with Israel as a marriage, and God's grief over idolatry as grief over unfaithfulness. That is how the reading of Song of Solomon as a song about God and his people arose.",
      "In the New Testament Jesus calls himself the bridegroom (Mark 2:19), Paul compares the love of husband and wife with that of Christ and the church (Ephesians 5:25-32), and Revelation ends with the wedding of the Lamb (Revelation 19:7-9). Bernard of Clairvaux wrote dozens of sermons on the Song, and in Dutch Reformed piety too the book was read spiritually. The literal and the spiritual readings don't have to rule each other out.",
    ],
    readingTip:
      "Read Song of Solomon literally first and in one sitting, as poetry. Notice who is speaking: the bride, the bridegroom, or the chorus; many Bibles mark this. Take the images seriously as images from the land and culture of that time. Only then ask what the book says about marriage and about the love of God.",
    related: [
      { slug: "genesis", reason: "Chapter 2: the creation of man and woman and the beginning of marriage." },
      { slug: "hosea", reason: "God's faithfulness to his unfaithful people, pictured in a marriage." },
      { slug: "efeziers", reason: "Chapter 5: marriage as a picture of Christ and the church." },
    ],
  },
  {
    slug: "jesaja",
    aboutAnswer:
      "Isaiah is about the holy God who judges his unfaithful people and then comforts and saves them. The book announces a King from the house of David and a suffering Servant, and ends with new heavens and a new earth.",
    author: {
      answer:
        "The book names the prophet Isaiah son of Amoz as its author, who was active in Jerusalem in the 8th century BC (1:1). Whether the whole book is his has been debated since the 18th century.",
      detail:
        "Many scholars attribute chapters 40-66 to later prophets from Isaiah's school, mainly because those chapters speak to exiles in Babylon and mention Cyrus by name (44:28; 45:1). Evangelical interpreters usually hold to the unity of the book. They point out that the New Testament attributes both parts to Isaiah: John 12:38-41 quotes Isaiah 53 and Isaiah 6 and names Isaiah both times. The Isaiah scroll from Qumran contains all 66 chapters as one whole.",
    },
    date: {
      answer:
        "Isaiah was active from about 740 BC, the year King Uzziah died, until after 701 BC. Those who attribute the second part to later prophets date it to the 6th century BC, during and after the exile.",
      detail:
        "Isaiah lived under four kings of Judah: Uzziah, Jotham, Ahaz, and Hezekiah. Assyria was the great power that deported the northern kingdom of Israel in 722 BC and also besieged Jerusalem in 701 BC. Ahaz sought support from Assyria, Hezekiah was tempted into an alliance with Egypt, and Isaiah called on both to trust in the LORD alone. An old Jewish tradition says that he died a martyr under King Manasseh.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Judgment on Judah",
        text: "God calls heaven and earth as witnesses against his rebellious children, but offers cleansing: though their sins are like scarlet, they can become as white as snow (1:18). The song of the vineyard (5) shows God's disappointment. In the year that Uzziah dies, Isaiah sees the Lord on his throne and hears the seraphim calling: “Holy, holy, holy” (6:3). To King Ahaz comes the promise of Immanuel, leading to a child who is born (9:6) and a shoot from the stump of Jesse (11).",
      },
      {
        range: "13-27",
        chapter: 13,
        title: "About the nations",
        text: "A series of prophecies shows that the LORD is not only Israel's God but Judge over all nations: Babylon, Assyria, Philistia, Moab, Damascus, Egypt, and Tyre. Strikingly, there is the promise that Egypt and Assyria will one day be a blessing together with Israel (19:24-25). Chapters 24-27 widen the judgment to the whole earth, but also speak of a feast on God's mountain where he swallows up death forever.",
      },
      {
        range: "28-39",
        chapter: 28,
        title: "Woe and trust",
        text: "Six times “woe” sounds over leaders who trust in Egypt instead of in the LORD. After the judgment on Edom comes a picture of the desert blossoming like a rose (35). Chapters 36-39 tell in prose how the Assyrian king Sennacherib besieges Jerusalem, how Hezekiah prays and the city is wonderfully saved, and how Hezekiah then shows his treasures to envoys from Babylon.",
      },
      {
        range: "40-55",
        chapter: 40,
        title: "Comfort",
        text: "“Comfort, comfort My people” sets the tone: the punishment is over, a voice calls to prepare a way in the wilderness. God, to whom the nations are like a drop in a bucket, mocks idols made by human hands. He names Cyrus as his instrument for the return. Through these chapters run four songs about the Servant of the LORD, with in 53 the Servant who suffers for the sins of others.",
      },
      {
        range: "56-66",
        chapter: 56,
        title: "Restoration",
        text: "Foreigners and eunuchs get a place in God's house, which will be a house of prayer for all nations (56:7). God exposes fasting that goes hand in hand with exploitation (58). Jerusalem is called to arise and shine (60), and the Anointed One proclaims good news to the poor (61). The book ends with new heavens and a new earth, and with a solemn warning.",
      },
    ],
    themes: [
      {
        title: "The Holy One of Israel",
        text: "Isaiah's favorite name for God is “the Holy One of Israel,” and it appears in both halves of the book. Ever since the vision in chapter 6 Isaiah knows that God's holiness is both deadly and cleansing: the glowing coal takes away his guilt. That holiness judges the people and saves them.",
      },
      {
        title: "The remnant",
        text: "The judgment is real, but not the end. Isaiah's son is named Shear-jashub, which means that a remnant will return (7:3), and the stump left from a felled tree is a holy seed (6:13). From that small beginning God makes a new people grow (10:20-22; 11:1).",
      },
      {
        title: "The King and the Servant",
        text: "The first part promises a King from the house of David, Wonderful Counselor, Mighty God (9:6-7; 11:1-10). The second part speaks of a Servant who is despised and by whose stripes healing comes (53:5). Only in the New Testament do King and Servant turn out to be one Person.",
      },
    ],
    passages: [
      {
        ref: "Isaiah 6",
        chapter: 6,
        title: "The call vision",
        text: "The Lord on a high and exalted throne, the seraphim, the glowing coal, and “Here am I. Send me!” (6:8).",
      },
      {
        ref: "Isaiah 7 and 9",
        chapter: 7,
        title: "Immanuel",
        text: "The sign of the virgin who gives birth to a son, and the child born to us, with the government on his shoulders.",
      },
      {
        ref: "Isaiah 40",
        chapter: 40,
        title: "Comfort my people",
        text: "God's comfort for exiles, leading to the promise that those who wait upon the LORD will renew their strength.",
      },
      {
        ref: "Isaiah 53",
        chapter: 53,
        title: "The suffering Servant",
        text: "“He was pierced for our transgressions … and by His stripes we are healed” (53:5).",
      },
      {
        ref: "Isaiah 55",
        chapter: 55,
        title: "Come to the waters",
        text: "An invitation to the thirsty who have no money, and the assurance that God's word will not return empty.",
      },
      {
        ref: "Isaiah 65",
        chapter: 65,
        title: "New heavens and a new earth",
        text: "God's promise of a re-created world where there is no more weeping and the wolf feeds with the lamb.",
      },
    ],
    inScripture: [
      "The New Testament mentions Isaiah by name more often than any other prophet. Matthew sees the birth of Jesus as the fulfillment of the Immanuel promise (Matthew 1:23), John the Baptist is the voice of one calling in the wilderness (Isaiah 40:3), and in Nazareth Jesus reads Isaiah 61 aloud and says that it is fulfilled today (Luke 4:16-21).",
      "Philip explains Isaiah 53 to the Ethiopian eunuch and tells him the good news about Jesus (Acts 8:32-35). Paul quotes Isaiah to show that Gentiles too are called to salvation (Romans 10 and 15), and Revelation 21 takes up the new heaven and earth of Isaiah 65. It's no wonder Isaiah is sometimes called the evangelist of the Old Testament.",
    ],
    readingTip:
      "Don't read Isaiah in one sitting but block by block, keeping the kings of Judah in mind; 2 Kings 15-20 gives the background for the first part. Mark the names for God and every place where a future King or Servant appears. A map helps with the prophecies about the nations. If you're short on time, start with 6, 40, and 52-53.",
    related: [
      { slug: "2-koningen", reason: "The history of Ahaz and Hezekiah, with the same siege as Isaiah 36-39." },
      { slug: "micha", reason: "A contemporary of Isaiah with a related message about justice and the coming Ruler." },
      { slug: "mattheus", reason: "The Gospel that sees Isaiah's promises about Immanuel and the Servant fulfilled in Jesus." },
    ],
  },
  {
    slug: "jeremia",
    aboutAnswer:
      "Jeremiah is about the last years of the kingdom of Judah and the prophet who had to announce the fall of Jerusalem. The book shows God's judgment on an unfaithful people, but also his promise of return and a new covenant, written on the heart.",
    author: {
      answer:
        "The book contains the words of the prophet Jeremiah son of Hilkiah, from a family of priests in Anathoth (1:1). His scribe Baruch wrote much of it down, as the book itself tells (36:4).",
      detail:
        "Jeremiah dictated his prophecies to Baruch, and when King Jehoiakim burned that scroll, Baruch wrote it all again, with more words added (36:32). The book exists in two forms: the Greek translation is about an eighth shorter and is arranged differently from the Hebrew text. Critical scholars assume later editing; evangelical interpreters see the book as the work of Jeremiah and Baruch.",
    },
    date: {
      answer:
        "Jeremiah prophesied from the thirteenth year of King Josiah, 627 BC, until after the fall of Jerusalem in 586 BC. The last chapter mentions an event around 560 BC, so the book received its final form after that.",
      detail:
        "These were dramatic years. Josiah reformed the worship, but died in battle in 609 BC. After that Judah was tossed back and forth between Egypt and Babylon. Nebuchadnezzar defeated Egypt at Carchemish (605 BC), carried off King Jehoiachin in 597 BC, and destroyed Jerusalem and the temple in 586 BC. Jeremiah lived through it all: he was mocked, imprisoned, and finally taken to Egypt against his will by countrymen who were fleeing.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Call and accusation",
        text: "God knew Jeremiah before he was born, and gives him words to uproot and tear down, to build and to plant. Two images confirm the call: a branch of an almond tree and a boiling pot from the north. The people have forsaken the fountain of living water for broken cisterns (2:13). At the temple gate Jeremiah warns that the building is no hiding place for those who do wrong (7).",
      },
      {
        range: "11-20",
        chapter: 11,
        title: "The confessions",
        text: "Even the men from his hometown want to kill Jeremiah. In his complaints he addresses God directly, sometimes in despair. Symbolic actions make the message visible: a ruined linen loincloth, the potter who reshapes a spoiled pot, a jar that is smashed. After a night in the stocks Jeremiah says he wants to keep silent, but the word burns like a fire shut up in his bones (20:9).",
      },
      {
        range: "21-33",
        chapter: 21,
        title: "Kings and restoration",
        text: "Jeremiah passes judgment on the kings of Judah, but promises a righteous Branch from David, “The LORD Our Righteousness” (23:6). He exposes false prophets, foretells seventy years under Babylon, and writes to the exiles that they should build houses and seek the prosperity of the city (29:7). Chapters 30-33 are called the book of comfort: return, the new covenant, and a field Jeremiah buys while the enemy is at the gate.",
      },
      {
        range: "34-45",
        chapter: 34,
        title: "Siege and fall",
        text: "In prose the book tells how King Jehoiakim burns the scroll piece by piece and how Jeremiah is thrown into a muddy cistern, from which Ebed-melech the Cushite rescues him. Jerusalem falls (39). Those left behind see the governor Gedaliah murdered and flee to Egypt against God's word, where Jeremiah keeps warning them. A short chapter encourages Baruch.",
      },
      {
        range: "46-52",
        chapter: 46,
        title: "About the nations",
        text: "Jeremiah was called to be a prophet to the nations (1:5), and here are his prophecies against Egypt, Philistia, Moab, Ammon, Edom, Damascus, and Elam. The longest is the one about Babylon itself (50-51): the world power that destroyed Jerusalem falls too. The book closes with an account of the fall of Jerusalem and the release of King Jehoiachin in Babylon.",
      },
    ],
    themes: [
      {
        title: "A sick heart and a new heart",
        text: "“The heart is deceitful above all things” (17:9). Jeremiah sees that the people's problem goes deeper than individual sins: the heart itself is corrupt, just as a leopard can't change its spots (13:23). That is why God promises in 31:33 to write his law on their hearts.",
      },
      {
        title: "True and false prophecy",
        text: "Jeremiah often stands alone against prophets who promise peace where there is no peace (6:14; 23). The clash with Hananiah, who breaks the wooden yoke from Jeremiah's neck (28), shows how hard it can be to tell them apart. In the end the test is whether the word comes from God himself and comes true.",
      },
      {
        title: "Hope in the middle of judgment",
        text: "Jeremiah's message is mostly grim, but never without hope. He writes to the exiles that God has plans to give them a future and a hope (29:11), promises their return (30-31), and buys a field during the siege as a sign that fields will be bought again (32).",
      },
    ],
    passages: [
      {
        ref: "Jeremiah 1",
        chapter: 1,
        title: "The call",
        text: "A young man who says he doesn't know how to speak, and a God who puts his words in his mouth.",
      },
      {
        ref: "Jeremiah 7",
        chapter: 7,
        title: "The temple sermon",
        text: "A warning against trusting in the temple without doing what is right, quoted by Jesus when he cleared the temple.",
      },
      {
        ref: "Jeremiah 18",
        chapter: 18,
        title: "At the potter's house",
        text: "God as the Potter who shapes the people and can reshape them if they repent.",
      },
      {
        ref: "Jeremiah 29",
        chapter: 29,
        title: "The letter to the exiles",
        text: "Build houses, plant gardens, seek the prosperity of the city, and know that after seventy years God will attend to you.",
      },
      {
        ref: "Jeremiah 31",
        chapter: 31,
        title: "The new covenant",
        text: "“I will put My law in their minds and inscribe it on their hearts” (31:33).",
      },
      {
        ref: "Jeremiah 36",
        chapter: 36,
        title: "The burned scroll",
        text: "King Jehoiakim cuts God's word to pieces and burns it, but the word is written again.",
      },
    ],
    inScripture: [
      "Jeremiah lived in the period described in 2 Kings 22-25 and 2 Chronicles 34-36, and his prediction of seventy years of exile is later read by Daniel (Daniel 9:2) and mentioned at the return under Cyrus (Ezra 1:1). Lamentations is the funeral song that follows his message.",
      "The New Testament reaches back above all to the new covenant. At the Last Supper Jesus speaks of the new covenant in his blood (Luke 22:20), and Hebrews 8 quotes Jeremiah 31:31-34 in full. Matthew sees in Rachel weeping for her children (31:15) a picture of the killing of the boys in Bethlehem. Some thought Jesus was Jeremiah (Matthew 16:14), and indeed he too wept over Jerusalem.",
    ],
    readingTip:
      "Jeremiah isn't arranged in order of time, so keep an overview of the kings handy: Josiah, Jehoiakim, Jehoiachin, and Zedekiah. Read the narrative chapters 26-29 and 34-45 if you lose the thread. Mark the confessions (among others 11-12, 15, 20) and the book of comfort (30-33), because that is where you hear the heart of the prophet and of God.",
    related: [
      { slug: "klaagliederen", reason: "The lament over ruined Jerusalem, long linked with Jeremiah." },
      { slug: "2-koningen", reason: "The last kings of Judah and the fall of Jerusalem, as the historical setting." },
      { slug: "hebreeen", reason: "Hebrews 8 quotes Jeremiah's promise of the new covenant in full." },
    ],
  },
  {
    slug: "klaagliederen",
    aboutAnswer:
      "Lamentations is about the mourning over Jerusalem after its destruction by Babylon in 586 BC. In five poems the people cry out over their suffering, admit their guilt, and hold on to God's faithfulness amid the ruins.",
    author: {
      answer:
        "The book names no author. Jewish and Christian tradition credits it to the prophet Jeremiah, who lived through the fall of Jerusalem himself.",
      detail:
        "That attribution is old: the Greek translation opens the book with a sentence about Jeremiah weeping, and in our Bibles it comes right after his prophecies. 2 Chronicles 35:25 also says that Jeremiah composed laments, though there it concerns the death of Josiah. Many scholars think of one or more other eyewitnesses, because some verses sound unlike Jeremiah. The book itself leaves the question open.",
    },
    date: {
      answer:
        "Shortly after the destruction of Jerusalem in 586 BC, probably before the return from exile in 538 BC. The vivid details point to an eyewitness.",
      detail:
        "After a siege of a year and a half, the Babylonians had taken the city, burned the temple, broken down the walls, and deported much of the population. Those left behind lived among the ruins, with hunger, humiliation, and the question of whether God had abandoned his people for good. These poems gave them words. In Jewish tradition they are still read on the ninth of Av, the day of mourning for the destruction of the temple.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "The deserted city",
        text: "Jerusalem sits alone like a widow and weeps in the night, and again and again we hear that there is no one to comfort her. Halfway through, the city itself begins to speak and asks those passing by whether there is any sorrow like hers (1:12). She admits: “The LORD is righteous,” for she rebelled (1:18). The poem follows the Hebrew alphabet in 22 verses.",
      },
      {
        range: "2",
        chapter: 2,
        title: "The day of God's anger",
        text: "The second poem says the uncomfortable thing out loud: the Lord himself has become like an enemy. He has rejected his altar, abandoned his sanctuary, and had the walls torn down. The prophets had seen false and worthless visions and had not exposed the people's guilt (2:14). The poem ends with pictures of hunger that are almost unbearable to read.",
      },
      {
        range: "3",
        chapter: 3,
        title: "I am the man",
        text: "Now one man speaks who has felt God's rod: walled in, put in darkness, his prayer shut out. Then, halfway, he turns inward and decides to hope. God's mercies are new every morning; “great is Your faithfulness” (3:23). It is good to wait quietly for the salvation of the LORD, for the Lord will not cast us off forever. The poem has 66 verses, three for each letter.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Then and now",
        text: "The gold has grown dull: the nobles who once shone like milk are now black beyond recognition. Children beg for bread and no one breaks it for them. The punishment is called greater than that of Sodom, and priests and prophets share the blame. The people watched for help from an ally that never came, and the anointed king was captured.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Prayer",
        text: "The ending is no longer an acrostic, though it still has 22 verses. The people pray together: “Remember, O LORD,” and lay out their troubles, from their inheritance in the hands of strangers to young men forced to grind grain. They confess: “Woe to us, for we have sinned!” (5:16). They ask God to restore the people to himself, and end with the question whether he has utterly rejected them.",
      },
    ],
    themes: [
      {
        title: "Grief that speaks to God",
        text: "Lamentations teaches that grief has a place in faith. The book doesn't talk past the suffering but brings it before God, down to the hardest details. The strict alphabetical form (1-4) helps to put the unbearable into words, letter by letter.",
      },
      {
        title: "God's anger and God's faithfulness",
        text: "The book says honestly that the destruction is God's judgment (2:1-8). Yet the same God is the only hope: his compassions never fail (3:22), and he does not willingly grieve people (3:33). The book holds on to both without resolving the tension.",
      },
      {
        title: "Confessing guilt without a scapegoat",
        text: "No one else is blamed. City, prophets, priests, and people admit their sin (1:18; 4:13; 5:16). That very honesty opens the way to the prayer for restoration and the call to examine their own ways and return to the LORD (3:40).",
      },
    ],
    passages: [
      {
        ref: "Lamentations 1:12",
        chapter: 1,
        title: "Is there any sorrow like mine?",
        text: "Jerusalem asks those passing by to look and see. The church has also heard these words in connection with the suffering of Christ.",
      },
      {
        ref: "Lamentations 2",
        chapter: 2,
        title: "The Lord as an enemy",
        text: "A shockingly honest complaint about God, who has rejected his own sanctuary and city.",
      },
      {
        ref: "Lamentations 3:21-26",
        chapter: 3,
        title: "New every morning",
        text: "The turning point of the book: hope in the mercies of the LORD, in the middle of the darkness.",
      },
      {
        ref: "Lamentations 3:31-33",
        chapter: 3,
        title: "Not cast off forever",
        text: "The Lord will not cast us off forever, and he does not willingly afflict or grieve people.",
      },
      {
        ref: "Lamentations 5",
        chapter: 5,
        title: "Restore us to yourself, O LORD",
        text: "A closing prayer of the whole people that ends with an open question to God.",
      },
    ],
    inScripture: [
      "Lamentations shows how the warnings of Leviticus 26 and Deuteronomy 28 came true, down to the famine. The story of the fall is told in 2 Kings 25 and Jeremiah 39 and 52, and the book shares its language with lament psalms such as Psalms 74, 79, and 137. The hymn “Great Is Thy Faithfulness” is based on 3:22-23.",
      "Jesus wept over Jerusalem when he saw what judgment would strike the city again (Luke 19:41-44), and on the way to the cross he told the daughters of Jerusalem not to weep for him but for themselves (Luke 23:28). In him God himself bore the anger that Lamentations describes, so that the faithfulness of 3:23 had the last word for his people.",
    ],
    readingTip:
      "Read one poem at a time and let it sink in; you can't rush a funeral song. In each chapter, notice who is speaking: a narrator, the city, one man, or the whole people. Read 3:21-33 extra slowly and ask why the high point of hope stands right in the middle. Finally, read Jeremiah 39 or 52 as background.",
    related: [
      { slug: "jeremia", reason: "The prophet who announced the fall of Jerusalem and lived through it." },
      { slug: "psalmen", reason: "Lament psalms such as 74, 79, and 137 mourn the same destruction." },
      { slug: "nehemia", reason: "The rebuilding of Jerusalem's walls, generations after this mourning." },
    ],
  },
];
