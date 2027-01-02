import type { BookDetail } from "../../../content/bibleBooks/types";

/** Genesis through 2 Samuel. Page-only content, see BookDetail in ../types. */
export const DETAIL_WET_SAMUEL: BookDetail[] = [
  {
    slug: "genesis",
    aboutAnswer:
      "Genesis is about beginnings: the creation of the heavens and the earth, the fall, the flood, and the call of Abraham. It shows how God, after humanity turns away from him, starts again with one family in order to bless all nations through them.",
    author: {
      answer:
        "Genesis doesn't name its author. Jewish and Christian tradition credits the book, along with the other four books of Moses, to Moses.",
      detail:
        "This view is old and widely held; Jesus speaks of what Moses wrote (John 5:46). For stories that take place centuries before his birth, Moses may have used existing traditions and family records: the book itself arranges its material around the repeated phrase “this is the account of...”. Since the nineteenth century, many scholars have thought in terms of several sources and a later final editing. Evangelical interpreters usually hold to Moses as the author, with room for small later additions.",
    },
    date: {
      answer:
        "If Moses is the author, Genesis was written around the time of the exodus from Egypt, in the 15th or 13th century BC. Those who assume a later final editing date its finished form between the 10th and 5th century BC.",
      detail:
        "Either way, the first readers were Israelites who had come out of Egypt or were on their way to Canaan. For them, Genesis answered the questions that mattered: Who is the God who set us free, why is the world so broken, and why did he promise this land to this family? The stories themselves take place in the ancient Near East, from Ur and Haran in Mesopotamia through Canaan to Egypt.",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "The earliest history",
        text: "God creates a good world in six days and makes humans in his image. In chapter 3 they break with God, and from there sin spreads: a brother murdered, violence, the flood, and the pride of Babel. Yet already in 3:15 comes the promise that the woman's seed will crush the serpent's head, and after the flood God makes a covenant with Noah and with every living thing.",
      },
      {
        range: "12-25",
        chapter: 12,
        title: "Abraham",
        text: "God calls Abram away from his family and promises him land, descendants, and blessing. The rest of his life is a school of trust: he travels through Canaan as a foreigner, waits twenty-five years for a son, tries a shortcut through Hagar, and finally receives Isaac. The story builds to chapter 22, where God asks him to offer that son and then provides the sacrifice himself.",
      },
      {
        range: "25-36",
        chapter: 25,
        title: "Isaac and Jacob",
        text: "Isaac is the quiet link; Jacob is the main character. He buys the birthright, deceives his father to get the blessing, flees to Haran, and there is deceived by Laban. At Bethel and at the Jabbok God meets him, and he receives a new name: Israel. His twelve sons become the fathers of the twelve tribes.",
      },
      {
        range: "37-50",
        chapter: 37,
        title: "Joseph",
        text: "The favorite son is sold by his brothers and ends up a slave in Egypt. By way of Potiphar's house and prison, he becomes second in command of the country, just in time to save his family from a famine. When he faces his brothers, everything turns on guilt, repentance, and forgiveness. The book ends with a coffin in Egypt, waiting for the return to the promised land.",
      },
    ],
    themes: [
      {
        title: "Creation and the image of God",
        text: "Genesis doesn't begin with Israel but with the whole world. God creates by speaking, calls what he makes good, and creates man and woman in his image (1:27). That gives every person dignity, and it gives humanity a task: to cultivate and keep the garden (2:15).",
      },
      {
        title: "Sin and grace",
        text: "From chapter 3 on, two lines run side by side. Sin grows, from one forbidden fruit to an earth full of violence (6:5). But God's grace keeps pace: clothing for Adam and Eve, a mark for Cain, an ark for Noah and his family.",
      },
      {
        title: "Promise and covenant",
        text: "The covenant with Abraham (12:1-3; chapters 15 and 17) is the backbone of the book and of the rest of the Bible. God promises land, descendants, and blessing for all the families of the earth, and he binds himself to it, even as those who carry the promise nearly throw it away again and again.",
      },
    ],
    passages: [
      {
        ref: "Genesis 1-2",
        chapter: 1,
        title: "The creation",
        text: "Six days of separating and filling, and a seventh day of rest. Chapter 2 zooms in on the man in the Garden of Eden.",
      },
      {
        ref: "Genesis 3",
        chapter: 3,
        title: "The fall",
        text: "The serpent, the fruit, and the hiding among the trees, with the first promise of rescue in verse 15.",
      },
      {
        ref: "Genesis 6-9",
        chapter: 6,
        title: "The flood",
        text: "Judgment on a corrupt world, rescue in the ark, and the covenant with the rainbow as its sign.",
      },
      {
        ref: "Genesis 22",
        chapter: 22,
        title: "The offering of Isaac",
        text: "Abraham on the mountain in Moriah: “God Himself will provide the lamb for the burnt offering” (22:8, BSB).",
      },
      {
        ref: "Genesis 32",
        chapter: 32,
        title: "Jacob at Peniel",
        text: "A night of wrestling by the Jabbok, a new name, and a hip that would remind him of that meeting from then on.",
      },
      {
        ref: "Genesis 45 and 50",
        chapter: 45,
        title: "Joseph and his brothers",
        text: "The reconciliation, and the line that sums up the book: “what you intended against me for evil, God intended for good” (50:20).",
      },
    ],
    inScripture: [
      "Genesis is the ground under the rest of Scripture. The exodus fulfills what God told Abraham ahead of time (Genesis 15:13-14), the twelve tribes are the sons of Jacob, and the psalms and prophets keep returning to the God of Abraham, Isaac, and Jacob. Skip Genesis and you miss why Israel exists.",
      "The New Testament begins here too. Paul sets Christ over against Adam (Romans 5:12-21; 1 Corinthians 15:45) and sees Abraham, who believed God and had it credited to him as righteousness (Genesis 15:6), as the example of being made right with God through faith (Romans 4). Christians have long read the promise of 3:15 as the first announcement of Christ, sometimes called the first gospel. And Revelation closes the circle with the tree of life (Revelation 22:2).",
    ],
    readingTip:
      "Read Genesis in the four blocks above and watch the promises in each one: Who receives them, what threatens them, and how does God keep them alive? The family stories read quickly; on a first reading you can skim the genealogies in chapters 5, 10, 11, and 36. If you're short on time, start with chapters 1 through 3 and then chapter 12.",
    related: [
      { slug: "exodus", reason: "The sequel: Jacob's descendants become a nation in Egypt, and God sets them free." },
      { slug: "romeinen", reason: "Paul on Adam, on Abraham, and on faith that is credited as righteousness." },
      { slug: "hebreeen", reason: "Chapter 11 draws the line from Abel to Joseph as examples of faith." },
    ],
  },
  {
    slug: "exodus",
    aboutAnswer:
      "Exodus is about Israel's rescue from slavery in Egypt and what followed: the covenant at Sinai, the Ten Commandments, and the building of the tabernacle, where God comes to live in the middle of his people.",
    author: {
      answer:
        "Exodus names no author for the whole book, but it does say that Moses wrote things down at God's command. Jewish and Christian tradition regard Moses as its author.",
      detail:
        "Three places state clearly that Moses wrote: the account of the battle against Amalek (17:14), the words of the covenant (24:4), and the commands given when the covenant was renewed (34:27). Jesus quotes words from Exodus as words of Moses (Mark 7:10; 12:26). Many modern scholars see the book as a combination of several traditions that reached its final form only later. Those who accept Moses as the author usually allow for some later editing.",
    },
    date: {
      answer:
        "Those who see Moses as the author place the book in the forty wilderness years after the exodus, in the 15th or 13th century BC. Those who assume a later final editing date its finished form between the 10th and 5th century BC.",
      detail:
        "Opinions differ about the date of the exodus itself. 1 Kings 6:1 counts 480 years from the exodus to the building of the temple, which comes out around 1446 BC; the store city of Rameses in Exodus 1:11 leads others to think of the 13th century. Pharaoh is never named. The first readers were a people on the move: newly free, still without a land, and learning from a God they were only just getting to know.",
    },
    structure: [
      {
        range: "1-12",
        chapter: 1,
        title: "Slavery and rescue",
        text: "A pharaoh who knows nothing of Joseph puts Israel to forced labor and has the baby boys thrown into the Nile. Moses survives in a basket of reeds, grows up at court, flees to Midian after killing a man, and is called at the burning bush. Ten plagues break Pharaoh's resistance and show that the gods of Egypt are powerless (12:12). On the night of the Passover, the blood of the lamb protects the homes of Israel.",
      },
      {
        range: "13-18",
        chapter: 13,
        title: "From Egypt to Sinai",
        text: "The people set out, get trapped between the sea and Pharaoh's army, and cross on dry ground. Moses and Miriam sing a victory song to the LORD (chapter 15). Then the school of the wilderness begins: bitter water at Marah, manna and quail, water from the rock at Massah and Meribah, and the battle against Amalek. Jethro teaches Moses to share the work of leading.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "The covenant at Sinai",
        text: "At the foot of the mountain God offers the people a covenant: they will be to him a kingdom of priests and a holy nation (19:6). Amid thunder and the blast of a ram's horn he speaks the Ten Commandments, followed by the Book of the Covenant with rules about servants, damages, justice, and festivals. In chapter 24 the covenant is sealed with blood, and the elders eat and drink in God's presence.",
      },
      {
        range: "25-40",
        chapter: 25,
        title: "The tabernacle",
        text: "For forty days on the mountain Moses receives the design of the tabernacle: the ark, its cover, the lampstand, the table, the altars, and the priestly garments. Meanwhile the people below make a golden calf. Moses pleads for them, asks to see God's glory, and hears the LORD proclaim his name as compassionate and gracious (34:6). Then everything is built exactly as shown, and the cloud fills the tent.",
      },
    ],
    themes: [
      {
        title: "Rescued by the LORD",
        text: "Israel doesn't free itself. God hears his people's groaning (2:24), comes down to rescue them (3:8), and leads them out of Egypt with a mighty hand. The blood of the Passover lamb (chapter 12) and the crossing of the sea (chapter 14) become the basic patterns the rest of the Bible uses to talk about salvation.",
      },
      {
        title: "The law as a response to grace",
        text: "The Ten Commandments don't begin with a demand but with a reminder: “I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery” (20:2). The law is the house rules of a people already set free, not a condition for getting free. Those who are saved learn to live as people who belong to their Savior.",
      },
      {
        title: "God who wants to live with his people",
        text: "The goal of the exodus is stated in 29:45-46: God wants to dwell among the Israelites. That's why the tabernacle takes up almost half the book. After the golden calf, that dwelling is at stake, and Moses refuses to go on unless God's presence goes with them (33:15).",
      },
    ],
    passages: [
      {
        ref: "Exodus 3",
        chapter: 3,
        title: "The burning bush",
        text: "Moses is called and hears God's name: “I AM WHO I AM” (3:14, BSB).",
      },
      {
        ref: "Exodus 12",
        chapter: 12,
        title: "The Passover",
        text: "The lamb, the blood on the doorframes, and the hurried meal Israel would celebrate every year from then on.",
      },
      {
        ref: "Exodus 14",
        chapter: 14,
        title: "Crossing the Red Sea",
        text: "Trapped between water and chariots, the Israelites hear that the LORD will fight for them, and the sea gives way.",
      },
      {
        ref: "Exodus 16",
        chapter: 16,
        title: "Manna in the wilderness",
        text: "Bread from heaven every day, with a double portion for the Sabbath: a lesson in depending on God.",
      },
      {
        ref: "Exodus 20:1-17",
        chapter: 20,
        title: "The Ten Commandments",
        text: "Ten words from the God who set them free, first about life with him and then about life with your neighbor.",
      },
      {
        ref: "Exodus 32",
        chapter: 32,
        title: "The golden calf",
        text: "Idolatry at the foot of the mountain, broken stone tablets, and Moses stepping into the gap for the people.",
      },
    ],
    inScripture: [
      "Exodus is the story Israel keeps going back to. The psalms sing about the exodus (Psalms 78, 105, 106, and 114), prophets like Isaiah promise a new exodus out of Babylon, and the Passover kept the memory alive every year.",
      "The New Testament describes the work of Christ in the same language. On the mount of transfiguration, Moses and Elijah speak with him about his departure, which he was about to accomplish at Jerusalem (Luke 9:31). Paul calls Christ our Passover lamb (1 Corinthians 5:7), John writes that the Word made his dwelling among us, literally: pitched his tent (John 1:14), and Jesus calls himself the true bread from heaven (John 6:32-35). Hebrews explains the tabernacle as a shadow of what became reality in Christ (Hebrews 8-10).",
    ],
    readingTip:
      "Read the first eighteen chapters as one continuous story, in two or three sittings. For the tabernacle chapters (25-31 and 35-40), keep a simple floor plan handy and follow the movement from the ark in the innermost room out to the courtyard. Then compare what God commands in 25-31 with what the people build in 35-40: the descriptions match almost word for word.",
    related: [
      { slug: "genesis", reason: "The prequel: how Jacob's family ended up in Egypt." },
      { slug: "leviticus", reason: "What comes after the tabernacle: how Israel may approach the holy God." },
      { slug: "hebreeen", reason: "The tabernacle, the covenant, and the high priest explained in the light of Christ." },
    ],
  },
  {
    slug: "leviticus",
    aboutAnswer:
      "Leviticus is about how a sinful people can live with a holy God in their midst. The book describes offerings, priests, purity laws, and the Day of Atonement, and calls Israel to be holy in everyday life too.",
    author: {
      answer:
        "Leviticus names no author, but it says again and again that the LORD spoke to Moses. Jewish and Christian tradition therefore see Moses as the author.",
      detail:
        "The book presents itself as words God gave Moses at the tabernacle and on Mount Sinai (1:1; 27:34). Jesus sends a healed leper to the priest with the offering Moses commanded (Mark 1:44), a rule found in Leviticus 14. Many modern scholars assign the book to a priestly tradition and see chapters 17-26 as a separate collection, the Holiness Code. Evangelical interpreters read it as law given through Moses, even if its form was touched up later.",
    },
    date: {
      answer:
        "The book takes place during one month at the foot of Mount Sinai, in the second year after the exodus. Those who see Moses as the author date it to the 15th or 13th century BC; critical scholars think its final form dates from around the exile.",
      detail:
        "Between the setting up of the tabernacle (Exodus 40:17) and the departure from the Desert of Sinai (Numbers 1:1) lies exactly one month, and all of Leviticus falls within it. The people had just built the tent; now they had to learn how to come near without dying. The first readers were priests who had to carry out the rituals, and ordinary Israelites who needed to know what was clean and unclean, when to celebrate, and how to treat their land and their neighbor.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "The offerings",
        text: "Five kinds of offerings are described, first from the giver's side and then from the priest's. The burnt offering goes up entirely in smoke, the grain offering is a gift of flour and oil, and the peace offering is shared in a meal. The sin offering and guilt offering make things right after sin, even unintentional sin. Notice the room made for the poor: someone who can't afford a lamb may bring birds or flour (5:7-11).",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "The priesthood",
        text: "Moses ordains Aaron and his sons over seven days with blood, oil, and offerings. On the eighth day the service begins, and fire from the LORD consumes the offering on the altar (9:24). But soon after, Nadab and Abihu offer unauthorized fire and die. Being near God is a privilege no one can shape as they see fit.",
      },
      {
        range: "11-15",
        chapter: 11,
        title: "Clean and unclean",
        text: "These chapters turn ordinary things into a lesson: what you eat, childbirth, skin diseases, mildew in clothing and walls, bodily discharges. Being unclean isn't the same as sinning, but it makes a person temporarily unfit to approach the sanctuary. There is always a way back, through waiting, washing, and offering. This is how the people learn to distinguish between the holy and the common, the clean and the unclean (10:10).",
      },
      {
        range: "16",
        chapter: 16,
        title: "The Day of Atonement",
        text: "Once a year the high priest enters the Most Holy Place, first with blood for his own sins and then for the people's. Blood is sprinkled on the cover of the ark. A second goat carries Israel's wrongs away into the wilderness. The people humble themselves and rest, because on this day they are cleansed before the LORD.",
      },
      {
        range: "17-27",
        chapter: 17,
        title: "The Holiness Code",
        text: "Holiness now covers all of life. Chapter 17 explains why blood is sacred, chapters 18 and 20 protect marriage and family, and chapter 19 ties love for your neighbor to honest scales and care for the foreigner. Then come the sacred times: the yearly festivals from Passover to the Feast of Tabernacles (chapter 23), the sabbath year, and the Year of Jubilee (chapter 25). The book closes with blessings and curses and with rules about vows.",
      },
    ],
    themes: [
      {
        title: "Holiness",
        text: "The book's key sentence is heard several times: Israel must be holy because God is holy (11:44-45; 19:2; 20:26). To be holy means to be set apart for God. In Leviticus that reaches from the altar to the edge of the field, where part of the harvest is left for the poor and the foreigner (19:9-10).",
      },
      {
        title: "Atonement through blood",
        text: "In Leviticus, sin isn't something to forget but something that has to be covered. “The life of the flesh is in the blood,” and God has given that blood on the altar to make atonement (17:11). Every offering shows that forgiveness costs something: one life in place of another.",
      },
      {
        title: "Love for your neighbor",
        text: "Leviticus is also the book of the second great commandment: “love your neighbor as yourself” (19:18). The same chapter extends that love to the foreigner (19:33-34). The Year of Jubilee in chapter 25 keeps poverty from being passed down: land returns to the family and Israelite servants go free.",
      },
    ],
    passages: [
      {
        ref: "Leviticus 1",
        chapter: 1,
        title: "The burnt offering",
        text: "A complete gift that goes up entirely in smoke, a pleasing aroma to the LORD.",
      },
      {
        ref: "Leviticus 10:1-3",
        chapter: 10,
        title: "Nadab and Abihu",
        text: "Unauthorized fire just after the ordination, and God's word that he will show his holiness among those who come near him.",
      },
      {
        ref: "Leviticus 16",
        chapter: 16,
        title: "The Day of Atonement",
        text: "The high priest behind the veil, and the goat that carries the people's sins into the wilderness.",
      },
      {
        ref: "Leviticus 19",
        chapter: 19,
        title: "Holy in everyday life",
        text: "From the edges of the harvest field and wages paid on time to respect for the elderly: holiness in concrete commands.",
      },
      {
        ref: "Leviticus 23",
        chapter: 23,
        title: "The festivals of the LORD",
        text: "Israel's yearly calendar: Sabbath, Passover, Firstfruits, the Feast of Weeks, trumpets, the Day of Atonement, and the Feast of Tabernacles.",
      },
      {
        ref: "Leviticus 25",
        chapter: 25,
        title: "The Year of Jubilee",
        text: "Freedom every fiftieth year: land returns to the original family and servants go free.",
      },
    ],
    inScripture: [
      "Without Leviticus, much of the rest of the Bible is hard to understand: why Jesus sends healed lepers to the priests (Luke 17:14), why Mary brings an offering of birds after Jesus is born (Luke 2:22-24; Leviticus 12:8), and what John the Baptist means by the Lamb of God (John 1:29).",
      "The letter to the Hebrews in particular reads Leviticus as a preview. Christ is the High Priest who entered the Most Holy Place once for all, not with the blood of goats and calves but with his own blood (Hebrews 9:11-12). What the offerings kept repeating, he has finished. The call to holiness remains: Peter quotes Leviticus directly to Christians (1 Peter 1:15-16).",
    ],
    readingTip:
      "Don't start with chapter 1 but with chapters 16 and 19: the heart of the book and how it applies. Then read about the offerings with three questions for each: What does the giver bring, what happens to it, and what does the giver get back? Keep Hebrews 9 and 10 alongside. The details then turn out to be not dry rules but a school of grace.",
    related: [
      { slug: "exodus", reason: "The book before: the building of the tabernacle, whose service Leviticus describes." },
      { slug: "hebreeen", reason: "The offerings and the Day of Atonement explained through the work of Christ." },
      { slug: "numeri", reason: "The sequel: the people set out into the wilderness with the tabernacle in their midst." },
    ],
  },
  {
    slug: "numeri",
    aboutAnswer:
      "Numbers is about the nearly forty years Israel spent in the wilderness, between Sinai and the border of Canaan. It tells how an unbelieving generation misses out on the promised land and how God still keeps his promise with a new generation.",
    author: {
      answer:
        "The book says that Moses recorded the stages of Israel's journey at the LORD's command (33:2). Traditionally all of Numbers is credited to Moses.",
      detail:
        "Numbers contains different kinds of material: censuses and lists, laws, travel records, and even a quotation from an old collection, the Book of the Wars of the LORD (21:14). That fits a writer who worked with sources. Many modern scholars see the book as a later collection of priestly and older traditions. Those who hold to Moses usually explain a remark like the one about his great humility (12:3) as a later addition or as honest self-description.",
    },
    date: {
      answer:
        "Numbers covers a period of nearly forty years, from the second to the fortieth year after the exodus. Traditionally it was written down at the end of that time; those who assume a later final editing think of the 7th to 5th century BC.",
      detail:
        "The book begins on the first day of the second month of the second year (1:1) and ends on the plains of Moab, by the Jordan across from Jericho (36:13). In between, a whole generation dies in the wilderness, including Miriam and Aaron (chapter 20). The first readers were their children: the generation that would enter the land and needed to learn from what had happened to their parents.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "At Sinai",
        text: "The people are counted and camped around the tabernacle, three tribes on each side, with the Levites closest in. God is literally at the center. Rules follow for Nazirites, along with the priestly blessing (6:24-26). The leaders bring their gifts, the Passover is celebrated in the wilderness, and then the cloud lifts from the tabernacle: departure (10:11).",
      },
      {
        range: "11-19",
        chapter: 11,
        title: "Rebellion in the wilderness",
        text: "They're barely on their way when the complaining starts: about the manna, about Moses' leadership, about the giants in Canaan. After the spies' report the people want to appoint a new leader and go back to Egypt, and God decides that this generation will die in the wilderness. Korah and his followers demand the priesthood; Aaron's budding staff shows whom God has chosen.",
      },
      {
        range: "20-25",
        chapter: 20,
        title: "To the plains of Moab",
        text: "After nearly forty years the people are at Kadesh again. Miriam and Aaron die, and Moses forfeits his entry into the land by striking the rock in anger. A plague of venomous snakes ends at a bronze snake on a pole. King Balak hires Balaam to curse Israel, but what the seer speaks turns out to be blessing. Still, the people then fall into idolatry and sexual immorality at Baal of Peor.",
      },
      {
        range: "26-36",
        chapter: 26,
        title: "The new generation",
        text: "A second census shows that of the old generation only Caleb and Joshua are left (26:64-65). The daughters of Zelophehad win their plea for an inheritance. Joshua is appointed to succeed Moses. There follow the offerings for the festivals, the war against Midian, the eastern tribes who already receive their land, the record of the journey, the borders of the land, and the cities of refuge.",
      },
    ],
    themes: [
      {
        title: "Unbelief and its consequences",
        text: "The turning point is in chapters 13 and 14. All the spies see that the land is good, but ten of the twelve mostly see the giants. The people's unbelief costs a whole generation its entry into the land. Later writers use this story as a warning (Psalm 95:8-11; Hebrews 3:7-19).",
      },
      {
        title: "God's faithfulness despite the people",
        text: "In this dark book especially, God keeps blessing. He gives manna and water, protects the people from a curse they don't even know about, and repeats his promise through the mouth of a pagan seer: “God is not a man, that He should lie” (23:19).",
      },
      {
        title: "Leadership under pressure",
        text: "Numbers is also a book about authority. Moses complains that he can't carry the people alone (11:14), his brother and sister turn against him, and Korah challenges the priesthood. Each time God confirms his chosen leaders, but Moses too is held to the standard of obedience.",
      },
    ],
    passages: [
      {
        ref: "Numbers 6:22-27",
        chapter: 6,
        title: "The priestly blessing",
        text: "“May the LORD bless you and keep you”: the blessing Aaron was to speak over the people, still heard in churches today.",
      },
      {
        ref: "Numbers 13-14",
        chapter: 13,
        title: "The twelve spies",
        text: "A land flowing with milk and honey, ten fearful reports, and a generation that misses out.",
      },
      {
        ref: "Numbers 20:1-13",
        chapter: 20,
        title: "Water from the rock at Meribah",
        text: "Moses strikes the rock instead of speaking to it, and so he may not enter the land.",
      },
      {
        ref: "Numbers 21:4-9",
        chapter: 21,
        title: "The bronze snake",
        text: "Anyone who was bitten and looked at the snake on the pole lived.",
      },
      {
        ref: "Numbers 22-24",
        chapter: 22,
        title: "Balaam and his donkey",
        text: "A donkey that talks, an angel with a drawn sword, and a seer who can only bless what God has blessed.",
      },
      {
        ref: "Numbers 27:1-11",
        chapter: 27,
        title: "The daughters of Zelophehad",
        text: "Five sisters ask for an inheritance for their family, and God says they are right.",
      },
    ],
    inScripture: [
      "The rest of Scripture often holds up Numbers as a mirror. Psalms 78 and 106 retell the wilderness years as a warning, and Paul writes that these things happened to them as examples for us (1 Corinthians 10:1-11). Jude names Balaam and Korah in the same breath as examples of error and rebellion (Jude 11).",
      "Jesus himself uses the bronze snake to explain his crucifixion: just as Moses lifted up the snake in the wilderness, so the Son of Man must be lifted up, so that everyone who believes in him may have eternal life (John 3:14-15). And the star from Jacob that Balaam speaks of (24:17) is read in Jewish and Christian interpretation as an announcement of the Messiah.",
    ],
    readingTip:
      "Read Numbers with a map beside you: from Sinai to Kadesh and from there to the plains of Moab. You don't need to study the lists in chapters 1-4 and 26, but do compare the totals of the two censuses. The stories in chapters 11-25 read quickly and work well in one or two sittings. As you read, keep noticing who complains and how God responds.",
    related: [
      { slug: "exodus", reason: "The first leg of the journey: from Egypt to Sinai." },
      { slug: "deuteronomium", reason: "Moses' farewell speeches to the new generation on the plains of Moab." },
      { slug: "hebreeen", reason: "Chapters 3 and 4 use the wilderness journey as a warning for Christians." },
    ],
  },
  {
    slug: "deuteronomium",
    aboutAnswer:
      "Deuteronomy contains Moses' farewell speeches to Israel, just before the people cross the Jordan. Moses repeats and explains the law for a new generation and calls them to love the LORD and stay faithful to him in the promised land.",
    author: {
      answer:
        "The book itself says that Moses wrote down this law and gave it to the priests (31:9, 24). The last chapter, about his death, was added by someone else; Jewish tradition names Joshua for that.",
      detail:
        "Most of the book is framed as speeches by Moses in the first person, introduced by a narrator (1:1-5). Jesus and the apostles quote it as God's word through Moses (Matthew 19:7-8; Acts 3:22). Many critical scholars connect the book with the Book of the Law found in the temple under King Josiah (2 Kings 22) and see it as a later development of older traditions. Conservative interpreters point out that its structure resembles treaties between rulers and their subjects from the second millennium BC.",
    },
    date: {
      answer:
        "According to the book itself, Moses spoke these words in the fortieth year after the exodus, on the plains of Moab. Those who assume a later origin date its core to the 7th century BC, with older traditions worked into it.",
      detail:
        "The book gives an exact date: the first day of the eleventh month in the fortieth year (1:3). Sihon and Og had been defeated, the old generation had died, and Moses knew he would not be going in himself. The first hearers stood on a threshold. They knew the wonder of the exodus mostly from their parents' stories, and in Canaan they would face prosperity, fertility gods, and the temptation to forget God.",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Looking back",
        text: "Moses starts not with rules but with history. He tells how the people refused to enter the land at Kadesh, how God still carried them through the wilderness as a man carries his son (1:31), and how Sihon and Og were defeated. Chapter 4 draws the conclusion: at Horeb Israel saw no form, only heard a voice. So they must not make an image of God.",
      },
      {
        range: "5-11",
        chapter: 5,
        title: "The great commandment",
        text: "The Ten Commandments are heard again, now for those who were still children at Sinai. Then comes the Shema: the LORD is one, love him with all your heart, soul, and strength (6:4-5). Moses warns that prosperity in the land can be more dangerous than hunger in the wilderness, and reminds the people that God didn't choose them because they were great or righteous (7:7-8; 9:4-6).",
      },
      {
        range: "12-26",
        chapter: 12,
        title: "The laws",
        text: "The central block of law arranges life in the land. There will be one place God will choose for offerings and festivals. There are laws about judges, kings, priests, and prophets (chapters 16-18), about war, inheritance, and marriage, and again and again about the vulnerable: the fatherless, the widow, the foreigner, and the Levite. In chapter 26 the farmer confesses the whole history of his people as he brings his firstfruits.",
      },
      {
        range: "27-34",
        chapter: 27,
        title: "Blessing, curse, and farewell",
        text: "On Mount Ebal and Mount Gerizim the people are later to proclaim blessing and curse. Chapter 28 paints both outcomes in broad strokes, and in chapter 30 Moses sets life and death before the people. Joshua is appointed, Moses sings his song and blesses the tribes. Then he climbs Mount Nebo, sees the land, and dies. No one knows where he is buried (34:6).",
      },
    ],
    themes: [
      {
        title: "Love as the heart of the law",
        text: "Deuteronomy speaks about love remarkably often. The LORD has loved Israel (7:8), and Israel is to love him with all their heart (6:5; 10:12). Obedience here isn't a cold duty but the response of a people who know they are loved. Even that love is ultimately God's gift: he will circumcise their hearts (30:6).",
      },
      {
        title: "Remember and don't forget",
        text: "The word remember runs through the book like a thread. Israel must remember that it was a slave in Egypt (5:15; 15:15) and that God led it for forty years (8:2). That history has to be passed on to the children, at home and on the road (6:6-9, 20-25). Forgetting is where falling away begins.",
      },
      {
        title: "Choosing life",
        text: "The book ends with an urgent appeal. Blessing and curse, life and death are set before the people, with the call to choose life (30:19). At the same time Moses looks ahead honestly: he expects unfaithfulness and exile, but also that God will bring his people back and renew them (30:1-6).",
      },
    ],
    passages: [
      {
        ref: "Deuteronomy 5",
        chapter: 5,
        title: "The Ten Commandments again",
        text: "The same ten words as in Exodus 20, but with the Sabbath now tied to the rescue from Egypt.",
      },
      {
        ref: "Deuteronomy 6:4-9",
        chapter: 6,
        title: "The Shema",
        text: "Hear, O Israel: the confession of the one God and the command to love him with everything, at home and on the road.",
      },
      {
        ref: "Deuteronomy 8",
        chapter: 8,
        title: "Not on bread alone",
        text: "The manna taught Israel that people live on every word that comes from the mouth of the LORD (8:3).",
      },
      {
        ref: "Deuteronomy 18:15-22",
        chapter: 18,
        title: "A prophet like Moses",
        text: "God promises a prophet from among the people, and Israel must listen to him.",
      },
      {
        ref: "Deuteronomy 30:11-20",
        chapter: 30,
        title: "Life or death",
        text: "The command isn't far off but very near, in your mouth and in your heart. So: choose life.",
      },
      {
        ref: "Deuteronomy 34",
        chapter: 34,
        title: "The death of Moses",
        text: "Moses sees the land from Mount Nebo and dies; no prophet like him has risen in Israel since.",
      },
    ],
    inScripture: [
      "Deuteronomy is one of the books the New Testament quotes most often. When Jesus is tempted by the devil in the wilderness, he answers three times with words from this book (Matthew 4:1-11). The greatest commandment he names is the Shema (Matthew 22:37). And Peter and Stephen apply the prophet like Moses (18:15) to Jesus (Acts 3:22; 7:37).",
      "The book also carries on within the Old Testament. Joshua through Kings keep judging the people and their kings by the standard of Deuteronomy, and the prophets call them back to the covenant renewed on the plains of Moab. Paul uses 30:12-14 to show that the word of faith is near, in Christ (Romans 10:6-8).",
    ],
    readingTip:
      "Read Deuteronomy as a sermon, not a law book: aloud if you can, in the voice of an old leader saying goodbye. Read chapters 1-11 and 27-34 first to follow the line, and then the laws in 12-26, asking what they show about God's heart for the vulnerable. Keep Matthew 4 alongside to see how Jesus used this book.",
    related: [
      { slug: "numeri", reason: "The wilderness years Moses looks back on in his first speech." },
      { slug: "jozua", reason: "The sequel: Joshua leads the people into the land Moses was only allowed to see." },
      { slug: "mattheus", reason: "Jesus resists temptation in the wilderness with three sayings from Deuteronomy." },
    ],
  },
  {
    slug: "jozua",
    aboutAnswer:
      "Joshua is about Israel's entry into Canaan led by Joshua, Moses' successor. The book tells of the conquest of the land, how it was divided among the twelve tribes, and the call to the people to serve the LORD alone.",
    author: {
      answer:
        "The book names no author for the whole. Jewish tradition credits most of it to Joshua himself, who according to 24:26 wrote words in the Book of the Law of God.",
      detail:
        "The account of Joshua's death and burial (24:29-33) must have been added by someone else. Expressions like “to this day” suggest some distance from the events, though the book also says that Rahab was still living among the Israelites (6:25). Many modern scholars see Joshua as part of a larger history running from Joshua through Kings, which took shape around the exile.",
    },
    date: {
      answer:
        "The events follow right after Moses' death: around 1400 BC by the traditional dating, in the 13th century BC according to others. Tradition says the book arose soon after; critical scholars think of the 7th or 6th century BC.",
      detail:
        "Canaan at that time was a patchwork of city-states, each with its own king, as the list of thirty-one defeated kings shows (chapter 12). How exactly the conquest went, and what archaeology says about it, is debated among scholars. The book itself also admits that much land remained to be taken (13:1). The first readers needed to know what God had given them, and what he asked of them.",
    },
    structure: [
      {
        range: "1-5",
        chapter: 1,
        title: "Entering the land",
        text: "God encourages Joshua: as he was with Moses, so he will be with him (1:5). Two spies are hidden in Jericho by Rahab, who confesses that the LORD is God in the heavens above and on the earth below (2:11). The Jordan gives way as soon as the priests carrying the ark step into it, and twelve stones are left as a memorial. At Gilgal the men are circumcised, the Passover is celebrated, and the manna stops.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "The conquests",
        text: "Jericho falls after seven days of marching around it and the blast of rams' horns. At Ai things go wrong because Achan has hidden plunder, and victory comes only after he is exposed. With worn-out clothes and moldy bread the Gibeonites manage to get a treaty. In one long day of battle sun and moon stand still, and campaigns to the south and north follow.",
      },
      {
        range: "13-21",
        chapter: 13,
        title: "Dividing the land",
        text: "The land is divided among the tribes by lot, with borders and towns in detail. Caleb, now eighty-five, asks for the hill country of Hebron and gets it. Six cities of refuge offer protection to anyone who has killed someone accidentally, and the Levites receive towns spread across the whole land. The section ends with the statement that not one of God's good promises failed (21:45).",
      },
      {
        range: "22-24",
        chapter: 22,
        title: "Farewell and choice",
        text: "The tribes east of the Jordan build an altar that almost leads to civil war, until it turns out to be meant as a witness, not a rival. Joshua gives two farewell speeches. At Shechem he puts before the people the choice of whom they will serve and makes a covenant. The book ends with three graves: those of Joshua, Joseph, and the priest Eleazar.",
      },
    ],
    themes: [
      {
        title: "God gives the land",
        text: "In Joshua the land isn't loot Israel takes for itself but a gift: God says he has given it to them (1:3; 6:2). The victories come from the LORD, who fights for Israel (10:14; 23:3). The closing chapters confirm that God has kept all his promises (21:43-45; 23:14).",
      },
      {
        title: "Obedience and faithfulness",
        text: "Success in this book depends not on military strength but on loyalty to God's word. Joshua is to meditate on the Book of the Law day and night (1:8). At Ai we see how one man's disobedience affects the whole people (chapter 7), and at Shechem the people must choose for themselves whom they will serve (24:15).",
      },
      {
        title: "Outsiders who come to belong",
        text: "Rahab of Jericho and the Gibeonites belong to the peoples who were to be driven out, yet they are spared and taken in. Meanwhile Achan, an Israelite from the tribe of Judah, is struck by judgment himself. The book shows that belonging to God's people ultimately depends not on ancestry but on your stance toward the LORD.",
      },
    ],
    passages: [
      {
        ref: "Joshua 1:1-9",
        chapter: 1,
        title: "Be strong and courageous",
        text: "God's charge to Joshua after Moses' death, with the promise that he will never leave him or forsake him.",
      },
      {
        ref: "Joshua 2",
        chapter: 2,
        title: "Rahab and the spies",
        text: "A woman in Jericho chooses the God of Israel and ties a scarlet cord in her window.",
      },
      {
        ref: "Joshua 3-4",
        chapter: 3,
        title: "Through the Jordan",
        text: "The river gives way before the ark, and twelve stones become a memorial for children who will later ask what they mean.",
      },
      {
        ref: "Joshua 6",
        chapter: 6,
        title: "The fall of Jericho",
        text: "Seven days of marching, trumpets of rams' horns, and a wall that collapses on the seventh day.",
      },
      {
        ref: "Joshua 10:1-15",
        chapter: 10,
        title: "Sun and moon stand still",
        text: "During the battle at Gibeon Joshua prays, and the day is lengthened until victory is decided.",
      },
      {
        ref: "Joshua 24",
        chapter: 24,
        title: "The choice at Shechem",
        text: "“Choose for yourselves this day whom you will serve”: Joshua chooses the LORD for himself and his house (24:15).",
      },
    ],
    inScripture: [
      "Joshua is the bridge between the books of Moses and Israel's history in the land. It shows how the promise to Abraham (Genesis 15:18-21) becomes reality, and at the same time that the work isn't finished: Judges begins with what had not yet been conquered.",
      "Joshua has the same name as Jesus. In Greek it is one name, meaning that the LORD saves; in Hebrews 4:8 the Greek text actually has the name Jesus where Joshua is meant. That verse notes that Joshua could not give the people the final rest: that rest is still open to those who believe. Rahab appears in the genealogy of Jesus (Matthew 1:5) and is praised for her faith (Hebrews 11:31) and her deeds (James 2:25).",
    ],
    readingTip:
      "First read chapters 1-11 and 22-24 in one sitting; that's where the story is. Then leaf through chapters 13-21 with a Bible map and find places that come up again later, such as Hebron, Shiloh, and Shechem. If you struggle with the violence in the book, also read Genesis 15:16 and Deuteronomy 9:4-5, where the judgment on the Canaanites is linked to their own wickedness.",
    related: [
      { slug: "deuteronomium", reason: "The book before: Moses prepares the people for the land Joshua enters." },
      { slug: "richteren", reason: "The sequel: what happens once Joshua's generation has died." },
      { slug: "hebreeen", reason: "Chapters 4 and 11 on the rest Joshua couldn't give, and on Rahab." },
    ],
  },
  {
    slug: "richteren",
    aboutAnswer:
      "Judges is about the time between Joshua's death and the arrival of the kings, when Israel kept drifting away from God. Again and again God sends a judge to save the people, but after each rescue they sink further.",
    author: {
      answer:
        "Judges is anonymous. Jewish tradition names Samuel as the author, but the book itself says nothing about it.",
      detail:
        "The repeated remark that there was no king in Israel in those days (17:6; 18:1; 19:1; 21:25) points to a writer who already knew the monarchy and was looking back on the time before it. That fits the early days of the kings, and so the tradition about Samuel. Many modern scholars see the book as part of the large history from Joshua through Kings, put together from older stories and songs, such as the song of Deborah in chapter 5.",
    },
    date: {
      answer:
        "The stories cover the centuries between the entry into Canaan and the start of the monarchy under Saul, around 1050 BC. Tradition says the book arose early in the time of the kings; critical scholars think its final form dates from the 7th or 6th century BC.",
      detail:
        "In this period Israel had no central authority. The tribes lived scattered among Canaanites who had not been driven out, and were threatened by neighbors such as Moab, Midian, Ammon, and the rising Philistines. The judges were mostly not judges in the modern sense but deliverers called by God for one or a few tribes. Some may have been active at the same time in different regions, so the numbers of years in the book can't simply be added up.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "An unfinished conquest",
        text: "After Joshua's death the tribes move on, but more and more often we read that they did not drive out the inhabitants. At Bochim the Angel of the LORD rebukes the people for not obeying his covenant, and the people weep. Chapter 2 then gives the script for the rest of the book: idolatry, oppression, rescue by a judge, and after the judge dies, falling away again.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "The first judges",
        text: "Othniel frees the people from a king of Mesopotamia. Left-handed Ehud kills King Eglon of Moab with a hidden sword, and Shamgar strikes down Philistines with an oxgoad. Then the prophetess Deborah summons Barak to go to war against Sisera, but the honor goes to another woman: Jael. The song of Deborah celebrates the victory in old, powerful poetry.",
      },
      {
        range: "6-12",
        chapter: 6,
        title: "Gideon, Abimelech, Jephthah",
        text: "Gideon is called while threshing wheat in a winepress for fear of Midian. With three hundred men, horns, and jars he defeats a far larger force. He refuses to be king, but his son Abimelech seizes the throne by violence and dies by a millstone. Jephthah, a rejected son, defeats Ammon, but his rash vow strikes his daughter; whether she was sacrificed or devoted to God for life is debated among interpreters.",
      },
      {
        range: "13-16",
        chapter: 13,
        title: "Samson",
        text: "An angel tells a barren woman that she will have a son who will be a Nazirite from the womb, dedicated to God. Samson receives enormous strength when the Spirit of the LORD comes on him, but mostly follows his own eyes: a Philistine bride, a riddle, foxes with torches, a donkey's jawbone. Delilah coaxes his secret out of him. Blind and chained, he prays for strength one more time and dies with the Philistines in the temple of Dagon.",
      },
      {
        range: "17-21",
        chapter: 17,
        title: "Two horror stories",
        text: "A man in Ephraim makes his own idol and hires a Levite as his household priest; the tribe of Dan steals both and attacks a city that was living quietly and without fear. Then a Levite's concubine is abused and killed in Gibeah, which leads to a war in which the tribe of Benjamin is nearly wiped out. These chapters show how far Israel has drifted from God.",
      },
    ],
    themes: [
      {
        title: "A downward spiral",
        text: "The pattern of 2:11-19 repeats, but each round goes deeper. Othniel is still a model judge; the book ends with Samson and with stories in which no judge steps in at all. In Judges sin doesn't stand still; it is a road downhill that drags the whole people along.",
      },
      {
        title: "God's patience and compassion",
        text: "It's striking how often God rescues again. He is moved to pity by his people's groaning (2:18), and he can no longer bear Israel's misery (10:16). The judges aren't heroes in their own right but people on whom the Spirit of the LORD comes (3:10; 6:34; 14:6).",
      },
      {
        title: "Longing for a good king",
        text: "The closing line, that everyone did what was right in his own eyes (21:25), is both a diagnosis and a question. Gideon turns down the throne because the LORD is to rule (8:23), but the people need leaders who fear God. In this way the book prepares the way for David.",
      },
    ],
    passages: [
      {
        ref: "Judges 2:11-23",
        chapter: 2,
        title: "The pattern",
        text: "The script of the whole book in a few verses: falling away, oppression, rescue, and falling away again.",
      },
      {
        ref: "Judges 4-5",
        chapter: 4,
        title: "Deborah and Jael",
        text: "A prophetess who leads, a hesitant army commander, and a song that celebrates the victory.",
      },
      {
        ref: "Judges 6-7",
        chapter: 6,
        title: "Gideon and the three hundred",
        text: "A fleece, a thinned-out army, and a victory no one can say Israel won on its own.",
      },
      {
        ref: "Judges 11",
        chapter: 11,
        title: "Jephthah and his vow",
        text: "A rejected son becomes commander, but a hasty vow ends in grief.",
      },
      {
        ref: "Judges 16",
        chapter: 16,
        title: "Samson and Delilah",
        text: "The strongest man in Israel loses his strength, his eyes, and his freedom, and in his death finds his calling one more time.",
      },
    ],
    inScripture: [
      "Judges stands between the rest under Joshua and the rise of the monarchy in Samuel. It shows what happens when a generation grows up that doesn't know the LORD (2:10). Ruth takes place in the same period and shows the other side: faithfulness in small things, in Bethlehem.",
      "Hebrews 11:32-34 names Gideon, Barak, Samson, and Jephthah among the witnesses of faith, not because they lived exemplary lives but because they trusted God. Their brokenness makes clear that Israel needed a better Deliverer. Christian interpretation therefore sees in the judges a shadow of Christ: a Savior anointed by the Spirit who, unlike them, stays completely faithful.",
    ],
    readingTip:
      "Read Judges with pen and paper. For each judge, note the sin, the enemy, how long the oppression lasted, how rescue came, and the years of rest. Then you'll see for yourself where the pattern starts to break down. The last five chapters are raw; read them not for the shock but to see where a society ends up when it lets go of God.",
    related: [
      { slug: "jozua", reason: "The backstory: how the land was taken and divided." },
      { slug: "ruth", reason: "A story from the same period, about faithfulness instead of falling away." },
      { slug: "1-samuel", reason: "The sequel: Samuel, the last judge, and the start of the monarchy." },
    ],
  },
  {
    slug: "ruth",
    aboutAnswer:
      "Ruth is about a Moabite widow who stays loyal to her mother-in-law Naomi and goes with her to Bethlehem. There she marries Boaz, who cares for them as a kinsman-redeemer, and she becomes the great-grandmother of King David.",
    author: {
      answer:
        "The book of Ruth is anonymous. Jewish tradition (the Talmud) names Samuel as the author, but that can't be proven.",
      detail:
        "The genealogy at the end runs to David (4:17-22), so the writer already knew David as an important figure. Because Samuel died before David became king, many doubt the traditional view. The narrator also explains an old custom, taking off a sandal to confirm a transaction (4:7), which suggests some distance from the events. Whoever wrote the book did so with great storytelling skill: each chapter is a carefully built scene.",
    },
    date: {
      answer:
        "The story takes place in the time of the judges, around the 12th or 11th century BC. When the book was written down isn't certain; estimates range from David's reign to the time after the exile.",
      detail:
        "The first sentence places Ruth in the days when the judges ruled, a time of falling away and violence. Against that background the book is a breath of fresh air. The story takes place at harvest time, from the beginning of the barley harvest to the end of the wheat harvest (1:22; 2:23), which is why Jewish tradition reads it at the Feast of Weeks. Some critical scholars read it as a protest against the ban on mixed marriages in Ezra's day, but the text itself says nothing about that.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Loss",
        text: "A famine drives Elimelech to Moab with Naomi and their two sons. There the father and both sons die, the sons having married Moabite women. Naomi decides to return to Bethlehem. Orpah says goodbye, but Ruth clings to her and pledges loyalty until death. In Bethlehem Naomi no longer wants to be called by her name: she went away full, and the LORD has brought her back empty (1:21).",
      },
      {
        range: "2",
        chapter: 2,
        title: "The field of Boaz",
        text: "Ruth goes to glean behind the harvesters, as the law allowed for the poor and for foreigners. She happens, the narrator says with a wink, to come to the field of Boaz, a relative of Elimelech. Boaz has heard what she did for Naomi, protects her, and has the harvesters drop extra stalks for her. Naomi recognizes God's hand: this man is one of their kinsman-redeemers.",
      },
      {
        range: "3",
        chapter: 3,
        title: "The threshing floor",
        text: "Naomi comes up with a daring plan. Ruth goes to the threshing floor at night, lies down at Boaz's feet, and asks him to spread the corner of his garment over her, for he is a kinsman-redeemer. Boaz praises her loyalty and calls her a woman of noble character, but there is a closer relative who has the first right. He promises to settle the matter quickly.",
      },
      {
        range: "4",
        chapter: 4,
        title: "The redeemer",
        text: "At the gate of Bethlehem Boaz puts the matter before the closer relative, with ten elders present. The man is willing to take the land, but not the duty to marry Ruth and keep up the name of the dead. Boaz takes on both. Ruth has a son, Obed, and the women of Bethlehem say that a son has been born to Naomi.",
      },
    ],
    themes: [
      {
        title: "Loyal love",
        text: "The Hebrew word chesed, often translated as kindness, is the key to the book. Naomi prays for God's kindness to her daughters-in-law (1:8), and Boaz praises Ruth because her latest kindness is even greater than the first (3:10). God's faithfulness works through the faithfulness of ordinary people.",
      },
      {
        title: "The kinsman-redeemer",
        text: "A kinsman-redeemer was a family member who came to the aid of a relative who had fallen into poverty, by buying back land or preserving the family name (Leviticus 25:25; compare Deuteronomy 25:5-10). Boaz freely does more than he has to. He pays the price, so that two widows have a future again.",
      },
      {
        title: "God's hidden guidance",
        text: "God never steps into Ruth in a spectacular way. There are no miracles or visions, just a harvest, a field, and a conversation at the gate. Yet the book says that the LORD attended to his people (1:6) and gave Ruth a son (4:13). Behind the ordinary a plan appears that leads to David.",
      },
    ],
    passages: [
      {
        ref: "Ruth 1:16-17",
        chapter: 1,
        title: "Your people will be my people",
        text: "Ruth's promise to Naomi, one of the best-known pledges of loyalty in the Bible.",
      },
      {
        ref: "Ruth 2",
        chapter: 2,
        title: "Gleaning in the field",
        text: "Ruth meets Boaz, who offers her protection and has extra grain left for her.",
      },
      {
        ref: "Ruth 3:9",
        chapter: 3,
        title: "Spread your garment over me",
        text: "Ruth's request to Boaz on the threshing floor. The Hebrew uses the same word as for the wings in Boaz's blessing in 2:12.",
      },
      {
        ref: "Ruth 4:1-12",
        chapter: 4,
        title: "The matter at the gate",
        text: "Boaz settles the redemption before witnesses, and the elders bless the marriage.",
      },
      {
        ref: "Ruth 4:17-22",
        chapter: 4,
        title: "The family line of David",
        text: "The book ends with a genealogy from Perez to David.",
      },
    ],
    inScripture: [
      "In our Bibles Ruth comes between Judges and Samuel, and its content belongs there too: it links the dark time of the judges with the arrival of King David. Many editions of the Hebrew Bible place it among the Writings, right after Proverbs, which ends with a poem praising the wife of noble character. Boaz calls Ruth a woman of noble character with that same Hebrew phrase (3:11).",
      "Matthew names Ruth in the genealogy of Jesus (Matthew 1:5), along with other women from outside Israel. So we see early on that the Messiah comes for the nations too. Boaz, who pays the price to redeem what was lost, is one of the most beautiful previews of the Redeemer who appears in full in Christ.",
    ],
    readingTip:
      "Read Ruth in one sitting; it takes fifteen minutes. Then read it again chapter by chapter and notice the places where it happens: Moab, the road, the field, the threshing floor, the gate. Notice the blessings too, which come up in almost every encounter. Finally, read Judges 19, which also involves Bethlehem: you'll see how differently things go here.",
    related: [
      { slug: "richteren", reason: "The same period, seen from its dark side." },
      { slug: "1-samuel", reason: "The line that starts with Obed runs on to David, who is anointed in Bethlehem." },
      { slug: "mattheus", reason: "The genealogy of Jesus, which names Boaz and Ruth." },
    ],
  },
  {
    slug: "1-samuel",
    aboutAnswer:
      "1 Samuel is about the transition from the time of the judges to the monarchy in Israel. It tells of the prophet Samuel, of Saul, the first king, who is rejected for disobedience, and of young David, who is anointed and has to flee.",
    author: {
      answer:
        "1 Samuel is anonymous. Jewish tradition says that Samuel wrote the beginning and that the prophets Nathan and Gad completed the work, appealing to 1 Chronicles 29:29.",
      detail:
        "Samuel can't have written the whole book himself: his death is already reported in 25:1. The remark that Ziklag has belonged to the kings of Judah to this day (27:6) assumes that Judah already had its own kings, so after the kingdom split. In the Hebrew Bible, 1 and 2 Samuel are one book; the division comes from the Greek translation. Modern scholars see it as a compilation of older stories, such as a story about the ark and one about David's rise.",
    },
    date: {
      answer:
        "The events take place roughly between 1100 and 1010 BC. Conservative interpreters say the book took shape soon after the kingdom split (around 930 BC); many critical scholars think of a final editing in the 7th or 6th century BC.",
      detail:
        "In this period Israel was threatened by the Philistines, who controlled the coastal plain and kept ironworking in their own hands (13:19-22). The sanctuary stood at Shiloh, with the ark, until the ark was lost in battle. So the call for a king didn't come out of nowhere: the people wanted a leader who would go out ahead of them to fight (8:20). The book's question is whether that king would acknowledge God's rule or replace it.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Samuel",
        text: "Hannah, childless and hurt, prays at Shiloh for a son and vows to give him to the LORD. Her song celebrates the God who lifts up the lowly. At night the young Samuel hears God's voice, while the house of Eli goes down because of the sins of his sons. The Philistines capture the ark, but it brings them nothing but disaster. At Ebenezer Samuel declares: “Thus far the LORD has helped us” (7:12).",
      },
      {
        range: "8-15",
        chapter: 8,
        title: "Saul",
        text: "The elders ask for a king, and God tells Samuel that it is not Samuel the people are rejecting, but God as their King (8:7). Still, he gives them a king. Saul, tall and handsome, is anointed in private and rescues Jabesh-gilead. But at Gilgal he offers the sacrifice himself because Samuel is slow to arrive, and after the battle against Amalek he spares what was to be destroyed. God rejects him as king.",
      },
      {
        range: "16-20",
        chapter: 16,
        title: "David anointed",
        text: "In Bethlehem Samuel anoints Jesse's youngest son, the shepherd no one had counted. David comes to court to play the harp for the troubled Saul and defeats Goliath in the name of the LORD of Hosts. The people cheer him, Saul grows jealous and tries to kill him. Jonathan, the crown prince, makes a covenant of friendship with David and warns him with arrows in the field that he must flee.",
      },
      {
        range: "21-31",
        chapter: 21,
        title: "David on the run",
        text: "For years David lives as a fugitive, first in the cave of Adullam with a band of outcasts, later even among the Philistines. Twice he has Saul in his power and spares him, because he will not lay a hand on the LORD's anointed. Abigail keeps him from shedding blood. At his wits' end, Saul consults a medium at Endor, and he dies with his sons on Mount Gilboa.",
      },
    ],
    themes: [
      {
        title: "God sees the heart",
        text: "In this book kingship isn't about looks or strength. Saul stands head and shoulders above everyone (9:2), but when David is anointed God says that man sees the outward appearance, but the LORD sees the heart (16:7). That is why small and unexpected people become the main characters: Hannah, Samuel, David.",
      },
      {
        title: "To obey is better than sacrifice",
        text: "Saul doesn't lose his kingship for lack of religion but through selective obedience. He does offer sacrifices, but doesn't do what God said. Samuel's answer is sharp: “obedience is better than sacrifice” (15:22). Outward devotion can't replace a heart that listens.",
      },
      {
        title: "God as King and the king of Israel",
        text: "Asking for a king is a rejection of God as King (8:7), and yet God uses the monarchy for his plan. Hannah already speaks of God's anointed one (2:10) before Israel has a king. In this book a king rules well only when he himself bows to God.",
      },
    ],
    passages: [
      {
        ref: "1 Samuel 1-2",
        chapter: 1,
        title: "Hannah's prayer and song",
        text: "A childless woman pours out her heart to God and later sings of the God who raises the poor from the dust.",
      },
      {
        ref: "1 Samuel 3",
        chapter: 3,
        title: "The call of Samuel",
        text: "“Speak, for Your servant is listening”: a boy learns in the night to recognize God's voice.",
      },
      {
        ref: "1 Samuel 8",
        chapter: 8,
        title: "The people want a king",
        text: "The request for a king like all the other nations have, and Samuel's warning about what it will cost.",
      },
      {
        ref: "1 Samuel 16",
        chapter: 16,
        title: "The anointing of David",
        text: "The youngest son is fetched from the sheep, and he is the very one God chooses.",
      },
      {
        ref: "1 Samuel 17",
        chapter: 17,
        title: "David and Goliath",
        text: "A shepherd boy with a sling against an armored giant, in the name of the God Goliath had defied.",
      },
      {
        ref: "1 Samuel 24",
        chapter: 24,
        title: "David spares Saul",
        text: "In a cave near En-gedi David cuts off only a corner of Saul's robe, and even that troubles his conscience.",
      },
    ],
    inScripture: [
      "1 Samuel links the time of the judges with that of the kings. Samuel is the last judge and the first in a long line of prophets who confront kings. According to their headings, several psalms belong to this period, such as Psalms 34, 52, 54, 56, 57, and 59, from the time David was on the run.",
      "In the New Testament, Hannah's song echoes in Mary's (Luke 1:46-55): both celebrate the God who brings down the mighty and lifts up the humble. Jesus points to David, who ate the consecrated bread when in need (Mark 2:25-26). Paul sums up the story with God's word that he found in David a man after his own heart (Acts 13:22). David, the anointed one from Bethlehem, points ahead to the great Son of David.",
    ],
    readingTip:
      "Read 1 Samuel as three interlocking life stories: Samuel, Saul, and David. For each of them, keep track of how they treat God's word. The book reads like a novel, so take larger sections at a time, for example chapters 16 through 20 in one go. Read the psalms from David's years on the run next to the chapters they belong to.",
    related: [
      { slug: "richteren", reason: "The chaos without a king that the people want out of in 1 Samuel." },
      { slug: "2-samuel", reason: "The sequel: David becomes king over Judah and then over all Israel." },
      { slug: "psalmen", reason: "Songs that, according to their headings, David wrote while on the run." },
    ],
  },
  {
    slug: "2-samuel",
    aboutAnswer:
      "2 Samuel is about David's reign: how he becomes king over all Israel, how God promises that his house will last forever, and how his sin with Bathsheba brings misery on his family and his kingdom.",
    author: {
      answer:
        "2 Samuel is anonymous and forms one whole with 1 Samuel in the Hebrew Bible. Jewish tradition names the prophets Nathan and Gad as the authors of this part, since Samuel had already died.",
      detail:
        "According to 1 Chronicles 29:29, David's history was recorded in the writings of Samuel, Nathan, and Gad. Nathan also plays a leading role himself in chapters 7 and 12. The story of David's family and the succession to the throne (chapters 9-20, continuing in 1 Kings 1-2) stands out for its honesty and detail; many scholars consider it very old, possibly from Solomon's time. Critical scholars often date the book's final form later.",
    },
    date: {
      answer:
        "The book describes David's reign, roughly from 1010 to 970 BC. Many believe it was compiled soon after from sources of David's own time; critical scholars think its final form dates from the 7th or 6th century BC.",
      detail:
        "David reigned forty years: seven years and six months in Hebron over Judah, and thirty-three years in Jerusalem over all Israel (5:4-5). In that time Israel grew from a loose group of tribes into a kingdom with a capital, a standing army, and a royal court. The great empires of Egypt and Mesopotamia were weak then, which left room for smaller states. The first readers learned from this book who David was and why God's promise to his house carried so much weight.",
    },
    structure: [
      {
        range: "1-10",
        chapter: 1,
        title: "Rise",
        text: "David mourns Saul and Jonathan with a moving lament. He first becomes king over Judah in Hebron, while the house of Saul keeps fighting for years. After the deaths of Abner and Ish-bosheth all the tribes anoint him king. He takes Jerusalem from the Jebusites and brings the ark there, dancing with all his might. When he wants to build God a house, God promises David a house: a dynasty without end.",
      },
      {
        range: "11-12",
        chapter: 11,
        title: "Bathsheba",
        text: "At the height of his power David stays in Jerusalem while the army goes to war. He takes Bathsheba, the wife of Uriah, and when she turns out to be pregnant, he arranges for Uriah to die in battle. Nathan tells a parable about a rich man who takes a poor man's only ewe lamb. David burns with anger and then hears that he is that man. He confesses and receives forgiveness, but the child dies.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "Consequences",
        text: "The sword will never depart from David's house (12:10). Amnon rapes his half-sister Tamar, and two years later Absalom takes revenge. After exile and a half-hearted reconciliation, Absalom steals the hearts of the people and has himself proclaimed king. David flees barefoot up the Mount of Olives. In the battle Absalom is caught by his head in an oak and is killed. David returns, but another revolt breaks out.",
      },
      {
        range: "21-24",
        chapter: 21,
        title: "Appendix",
        text: "The last chapters aren't a continuation but a collection: a famine because of Saul's bloodguilt toward the Gibeonites, wars with the Philistines, a song of David that is almost the same as Psalm 18, his last words, and a list of his mighty men. The book ends with a census, a plague, and an altar on the threshing floor of Araunah, the spot where the temple would later rise.",
      },
    ],
    themes: [
      {
        title: "God's covenant with David",
        text: "Chapter 7 is the theological heart of the books of Samuel. God promises David a descendant to whom he will be a Father, and a throne that will be established forever (7:12-16). That promise stands even when David and his sons fail, and it becomes the anchor of hope for the Messiah.",
      },
      {
        title: "Sin, confession, and consequences",
        text: "David sins badly, but also confesses deeply: “I have sinned against the LORD” (12:13). God forgives but doesn't remove the consequences. With painful honesty the book shows how sin works its way through a family, from father to sons. According to its heading, Psalm 51 gives David's prayer in connection with this story.",
      },
      {
        title: "Grace at court",
        text: "Between the wars come scenes of unexpected goodness. David looks for someone from Saul's house to show kindness to for Jonathan's sake, and has the crippled Mephibosheth eat at his table from then on (chapter 9). He spares Shimei, who had cursed him. In this way the king shows something of God's own grace.",
      },
    ],
    passages: [
      {
        ref: "2 Samuel 1:17-27",
        chapter: 1,
        title: "How the mighty have fallen",
        text: "David's lament for Saul and Jonathan, one of the oldest and most moving poems in the Bible.",
      },
      {
        ref: "2 Samuel 6",
        chapter: 6,
        title: "The ark comes to Jerusalem",
        text: "Uzzah dies when he touches the ark, and later David dances before the LORD with all his might.",
      },
      {
        ref: "2 Samuel 7",
        chapter: 7,
        title: "The covenant with David",
        text: "God promises David a house and a kingdom without end; David answers with a prayer full of wonder.",
      },
      {
        ref: "2 Samuel 11-12",
        chapter: 11,
        title: "David, Bathsheba, and Nathan",
        text: "Adultery, a covered-up murder, and the prophet who looks the king in the eye: “You are that man!” (12:7).",
      },
      {
        ref: "2 Samuel 18",
        chapter: 18,
        title: "The death of Absalom",
        text: "A victory that feels like a defeat: David mourns his rebellious son.",
      },
      {
        ref: "2 Samuel 24",
        chapter: 24,
        title: "The threshing floor of Araunah",
        text: "After the plague David buys land for an altar, because he will not offer the LORD a sacrifice that costs him nothing.",
      },
    ],
    inScripture: [
      "The promise of chapter 7 runs like a line through the rest of the Bible. The books of Kings and Chronicles measure every king of Judah against his father David. Psalms 89 and 132 sing of the covenant, and prophets like Isaiah and Jeremiah promise a new branch from David's house (Isaiah 11:1; Jeremiah 23:5).",
      "The New Testament opens with Jesus as the son of David (Matthew 1:1), and the angel promises Mary that her Son will receive the throne of his father David (Luke 1:32-33). Hebrews 1:5 applies the words of 7:14 to Christ. So the church sees in David both an example and a warning: a king after God's own heart who himself needed a better King.",
    ],
    readingTip:
      "Read 2 Samuel in two parts: chapters 1-10 on David's rise and chapters 11-20 on the consequences of his sin. Notice how the misery in his family mirrors what he did himself. With chapter 12 read Psalm 51, and with chapter 15 read Psalm 3, which according to its heading is about David's flight from Absalom. Don't skip chapters 21-24: the great song of thanks in chapter 22 is there.",
    related: [
      { slug: "1-samuel", reason: "The start of David's story: anointing, Goliath, and years on the run." },
      { slug: "1-kronieken", reason: "The same reign of David, told with an eye on temple and worship." },
      { slug: "psalmen", reason: "According to their headings, Psalm 51 and Psalm 3 belong to these chapters." },
    ],
  },
];
