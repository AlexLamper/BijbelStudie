import type { BookDetail } from "../../../content/bibleBooks/types";

/** 1 Kings through Esther. Page-only content, see BookDetail in ../types. */
export const DETAIL_KONINGEN_ESTHER: BookDetail[] = [
  {
    slug: "1-koningen",
    aboutAnswer:
      "1 Kings is about the golden age of Solomon and the building of the temple in Jerusalem, and about the splitting of the kingdom that follows. In the second half the prophet Elijah stands up to King Ahab and the worship of Baal.",
    author: {
      answer:
        "1 Kings doesn't name its author. Jewish tradition (the Talmud) credits the books of Kings to the prophet Jeremiah; many interpreters speak more cautiously of an unknown prophetic historian from the time of the exile.",
      detail:
        "The author worked with sources he names himself, such as the book of the acts of Solomon (11:41) and the chronicles of the kings of Israel and of Judah (14:19, 29). His standard is always the same: Did the king serve the LORD alone, or did he leave the idols and high places standing? Because that standard matches Deuteronomy so closely, scholars often speak of a Deuteronomistic history. Whoever the author was, he wrote as a prophet and not as a court record keeper.",
    },
    date: {
      answer:
        "1 and 2 Kings received their final form during the Babylonian exile, after 561 BC, the year King Jehoiachin was released. The events in 1 Kings cover roughly the years 970 to 850 BC.",
      detail:
        "The first readers were in Babylon, without a temple and without a king. For them this book wasn't nostalgia for the past but an explanation: How could Solomon's kingdom fall so far? The answer lies not in the power of Assyria or Babylon, but in the unfaithfulness of kings and people. Still, the book holds hope open. Solomon's prayer at the dedication already has in view exiles who come to their senses in a distant land and pray toward this place (8:46-50).",
    },
    structure: [
      {
        range: "1-11",
        chapter: 1,
        title: "Solomon",
        text: "Solomon takes the throne after a power struggle with his brother Adonijah and asks at Gibeon for wisdom to govern the people. That wisdom shows with two women and one child, his wealth at the visit of the queen of Sheba. The heart of this section is the temple: seven years of building, the ark in the Most Holy Place, and a prayer that includes even the foreigner. But in his old age his many wives turn his heart to other gods.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "The split",
        text: "Rehoboam refuses to lighten the heavy load his father imposed and listens to his young advisers. Ten tribes go their own way with Jeroboam, who sets up altars in Dan and Bethel to keep his people away from Jerusalem. After that, short reigns follow one another in the north, with plots and murders, until Omri founds the city of Samaria and his son Ahab becomes king.",
      },
      {
        range: "17-19",
        chapter: 17,
        title: "Elijah",
        text: "Without any introduction Elijah stands before Ahab and announces a drought. God provides for him through ravens at the brook of Cherith and through a pagan widow in Zarephath, whose son he receives back from death. On Mount Carmel the fire of the LORD falls, but soon afterward Elijah flees from Jezebel. At Horeb he gets no rebuke, but bread, rest, a still, small voice, and a new assignment.",
      },
      {
        range: "20-22",
        chapter: 20,
        title: "Ahab",
        text: "Ahab wins two battles against Ben-hadad of Aram, but lets him go on his own terms. For the sake of Naboth's vineyard Jezebel has an innocent man stoned, and Elijah announces judgment; because Ahab humbles himself, it is postponed. In the last chapter Micaiah son of Imlah is the only prophet who speaks the truth. Ahab disguises himself in battle and is still hit by an arrow shot at random.",
      },
    ],
    themes: [
      {
        title: "Wisdom as a gift from God",
        text: "Solomon's wisdom is a gift, asked for in prayer (3:9-12), which shows in judging, governing, and knowledge of plants and animals (chapter 4). The tragedy is that the same wise king lets his heart be led astray (11:4). Wisdom protects only those who go on fearing the LORD.",
      },
      {
        title: "God who lives among his people",
        text: "The temple is the center of the book. Solomon knows that the highest heaven can't contain God (8:27), and yet God promises that his Name, his eyes, and his heart will be at this house (9:3). That nearness is grace, but no guarantee: those who serve other gods lose the temple too (9:6-9).",
      },
      {
        title: "The LORD alone",
        text: "On Carmel Elijah asks how long the people will waver between two opinions (18:21). That question runs through the whole book: Jeroboam's calves, Jezebel's Baal, the high places in Judah. God will not be divided, and he keeps seven thousand in Israel whose knees have not bowed to Baal (19:18).",
      },
    ],
    passages: [
      {
        ref: "1 Kings 3",
        chapter: 3,
        title: "Solomon asks for wisdom",
        text: "A dream at Gibeon, a humble prayer, and right after it the ruling over the child claimed by two women.",
      },
      {
        ref: "1 Kings 8",
        chapter: 8,
        title: "The dedication of the temple",
        text: "The cloud fills the house, and Solomon prays about sin, drought, war, exile, and even for the foreigner.",
      },
      {
        ref: "1 Kings 12",
        chapter: 12,
        title: "The kingdom splits",
        text: "A king who won't listen, and a new king who sets up golden calves in Dan and Bethel.",
      },
      {
        ref: "1 Kings 17",
        chapter: 17,
        title: "The widow of Zarephath",
        text: "A jar of flour that doesn't run out and a jug of oil that doesn't run dry, with a pagan woman outside Israel.",
      },
      {
        ref: "1 Kings 18",
        chapter: 18,
        title: "Elijah on Carmel",
        text: "Four hundred and fifty prophets of Baal against one prophet of the LORD, and fire from heaven on a soaked altar.",
      },
      {
        ref: "1 Kings 19",
        chapter: 19,
        title: "The still, small voice",
        text: "After wind, earthquake, and fire, God comes in the quiet to an exhausted Elijah at Horeb.",
      },
    ],
    inScripture: [
      "1 Kings is the sequel to 2 Samuel and shows what becomes of God's promise to David (2 Samuel 7). Solomon's temple completes a line that began with the tabernacle in Exodus. Chronicles later retells the same period for those who returned from Babylon.",
      "The New Testament often reaches back to this book too. Jesus says that one greater than Solomon has come (Matthew 12:42) and speaks of his body as the temple (John 2:19-21). He points to the widow of Zarephath to show that God's grace reaches beyond Israel (Luke 4:25-26). James calls Elijah a man just like us, whose prayer was answered (James 5:17-18), and on the mount of transfiguration Elijah stands beside Jesus.",
    ],
    readingTip:
      "Read 1 Kings with a pen in hand and note two things for each king: how long he reigned and what verdict the author gives him. That way you'll see the pattern of the book take shape. Read chapters 17 through 19, on the other hand, in one sitting: the Elijah stories form one continuous narrative and work best that way.",
    related: [
      { slug: "2-samuel", reason: "The backstory: David, and the promise of a house that will last forever." },
      { slug: "2-koningen", reason: "The sequel: Elisha, the fall of Samaria, and finally that of Jerusalem." },
      { slug: "2-kronieken", reason: "Solomon and the kings of Judah, retold for the returned exiles." },
    ],
  },
  {
    slug: "2-koningen",
    aboutAnswer:
      "2 Kings is about the last centuries of the kingdoms of Israel and Judah: the miracles of Elisha, the fall of Samaria in 722 BC, the reforms of Hezekiah and Josiah, and the destruction of Jerusalem by Babylon.",
    author: {
      answer:
        "2 Kings names no author either; it was originally one book with 1 Kings. Jewish tradition points to Jeremiah, while others think of an unknown prophetic historian from the exile.",
      detail:
        "The strong similarity between 2 Kings 24-25 and Jeremiah 52 shows how close the book stands to Jeremiah's circle. At the same time the author keeps referring to older sources, such as the chronicles of the kings of Judah, and includes long stories about prophets. The result is history with a prophetic eye: the outcome is decided not by who won on the battlefield, but by how kings treated the word of God.",
    },
    date: {
      answer:
        "2 Kings was completed during the exile: the last event it mentions is the release of Jehoiachin around 561 BC. The book covers roughly the period from 850 to 561 BC.",
      detail:
        "The readers were in Babylon or among the ruins of Judah. They wondered whether God had abandoned them, or whether he was powerless against the gods of Babylon. 2 Kings gives a different answer: the judgment came from the LORD himself, after centuries of warnings through his servants the prophets (17:13). Those who admit this also see the ray of light at the end: David's line is still alive, at the table of the king of Babylon.",
    },
    structure: [
      {
        range: "1-8",
        chapter: 1,
        title: "Elisha",
        text: "Elijah is taken up in a whirlwind and Elisha picks up his cloak. What follows is a series of miracles, often small and homely: bad water made wholesome, a jar of oil that keeps flowing, a son for a woman from Shunem, poisonous stew made fit to eat. The best known is Naaman, the Aramean army commander who has to dip himself seven times in the Jordan. In chapters 6 and 7 God rescues besieged Samaria in a way no one thought possible.",
      },
      {
        range: "9-17",
        chapter: 9,
        title: "The end of Israel",
        text: "At Elisha's command Jehu is anointed king. He wipes out the house of Ahab and Baal worship in bloodshed, but leaves Jeroboam's calves standing. In Judah Athaliah seizes power; little Joash is hidden in the temple and later crowned. Then the last kings of the north follow in quick succession, until Assyria takes Samaria. Chapter 17 explains at length why that happened.",
      },
      {
        range: "18-20",
        chapter: 18,
        title: "Hezekiah",
        text: "Hezekiah trusts in the LORD like no king of Judah before or after him (18:5). He even smashes Moses' bronze snake, which had become an object of worship. When Sennacherib threatens Jerusalem, Hezekiah spreads the threatening letter out before the LORD, and Isaiah brings the answer: the king of Assyria will not enter the city. The section ends with Hezekiah's healing and an unwise visit from envoys of Babylon.",
      },
      {
        range: "21-25",
        chapter: 21,
        title: "The end of Judah",
        text: "Manasseh reigns fifty-five years and makes Judah worse than the nations driven out before Israel. During temple repairs under his grandson Josiah the Book of the Law is found again; Josiah tears his clothes and carries out the most thorough reform Judah has known. Still, judgment comes. Nebuchadnezzar besieges Jerusalem, carries off kings and people, and burns the temple. The closing verses record the favor Jehoiachin receives in Babylon.",
      },
    ],
    themes: [
      {
        title: "The word of the LORD comes true",
        text: "Again and again the author notes that something happened according to the word of the LORD, spoken through a prophet. Elisha's announcements come true, and so do the words of judgment on the house of Ahab and on Jerusalem (10:10; 24:2). God's word turns out to be the real driving force behind history.",
      },
      {
        title: "God's patience and his judgment",
        text: "Judgment doesn't come suddenly. For centuries God sends prophets, and kings who humble themselves get a delay, like Josiah (22:18-20). But patience isn't indifference. The explanation in 17:7-23 shows that exile was the result of a long, deliberate choice against the LORD.",
      },
      {
        title: "Grace for outsiders",
        text: "A striking number of miracles go to people on the margins: the poor widow of a prophet, a woman from Shunem, an Aramean enemy with leprosy, and four lepers who are the first to discover the good news (chapter 7). Naaman's confession that there is no God in all the earth except in Israel (5:15) is a high point of the book.",
      },
    ],
    passages: [
      {
        ref: "2 Kings 2",
        chapter: 2,
        title: "Elijah taken up to heaven",
        text: "A chariot of fire, a whirlwind, and Elisha asking for a double portion of his master's spirit.",
      },
      {
        ref: "2 Kings 5",
        chapter: 5,
        title: "Naaman the Aramean",
        text: "A powerful commander learns that healing can't be bought and doesn't come on his own terms.",
      },
      {
        ref: "2 Kings 6",
        chapter: 6,
        title: "Horses of fire around Elisha",
        text: "A frightened servant sees only the enemy army, until his eyes are opened to those who are with them.",
      },
      {
        ref: "2 Kings 17",
        chapter: 17,
        title: "The fall of Samaria",
        text: "The northern kingdom is deported to Assyria, followed by a long account of the reason.",
      },
      {
        ref: "2 Kings 19",
        chapter: 19,
        title: "Hezekiah's prayer",
        text: "A threatening letter from Sennacherib, spread out before the LORD in the temple, and a night in which the Assyrian army is struck down.",
      },
      {
        ref: "2 Kings 22-23",
        chapter: 22,
        title: "Josiah and the Book of the Law",
        text: "A forgotten book is found again and sets a young king and a whole people in motion.",
      },
    ],
    inScripture: [
      "2 Kings is the timeline underneath many of the prophetic books. Amos and Hosea preach in the years before the fall of Samaria, Isaiah stands beside Hezekiah, and Jeremiah lives through the reigns of Judah's last kings. The end of the book is picked up again in Chronicles, Ezra, and Nehemiah.",
      "In the New Testament Jesus points to Naaman as proof that God's grace reaches Gentiles too (Luke 4:27). John the Baptist comes in the spirit and power of Elijah (Luke 1:17). And the thin line of David with which the book ends runs on into the genealogy of Matthew 1, where Jeconiah, that is Jehoiachin, stands between the exile to Babylon and the birth of Christ.",
    ],
    readingTip:
      "Read chapters 1 through 8 as a collection of stories about Elisha, and from chapter 9 on keep a simple chart with two columns: kings of Israel and kings of Judah. That way you won't get lost in the names, especially when both kingdoms have a Joram and an Ahaziah on the throne. With chapters 18 through 20, also read Isaiah 36 through 39.",
    related: [
      { slug: "1-koningen", reason: "The start of the story: Solomon, the split, and the prophet Elijah." },
      { slug: "jesaja", reason: "The prophet beside King Hezekiah, with the same account of Sennacherib's siege." },
      { slug: "klaagliederen", reason: "The mourning over Jerusalem after the destruction with which 2 Kings ends." },
    ],
  },
  {
    slug: "1-kronieken",
    aboutAnswer:
      "1 Chronicles is about the roots and the worship of Israel, told for the people who returned from exile. After nine chapters of genealogies comes David's reign, with the focus on the ark, God's covenant with David, and the preparations for the temple.",
    author: {
      answer:
        "The author doesn't give his name and is usually called the Chronicler. Jewish tradition credits Chronicles to Ezra, the priest and scribe; that is quite possible, but can't be proven.",
      detail:
        "The book itself tells us a lot about the author. He is at home in the temple service, names Levites, singers, and gatekeepers, and takes over long passages from Samuel and Kings. He also refers to prophetic sources, such as the Chronicles of Samuel the Seer, Nathan the Prophet, and Gad the Seer (29:29). Many interpreters therefore think of a Levite or priest from the circle around the second temple. The overlap between the end of Chronicles and the beginning of Ezra fits the tradition that links the two.",
    },
    date: {
      answer:
        "Chronicles was written after the return from Babylon, probably in the 5th or 4th century BC. The genealogies continue a few generations past Zerubbabel (3:19-24).",
      detail:
        "The readers lived in the small Persian province of Judah. The temple was standing again, but there was no king from David's house, and the land was a fraction of Solomon's kingdom. They already knew the history from Samuel and Kings; what they needed was a fresh reading of it. The Chronicler shows that they are the heirs of God's promises, and that pure worship is their first calling.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Genealogies",
        text: "From Adam through Noah and Abraham to the twelve sons of Israel. Judah and Levi get the most space, because the monarchy and the worship come from those tribes. Between the names are short stories, such as a prayer for blessing in 4:9-10 and a victory after a cry to God in 5:20. The section ends with the people who lived in Jerusalem again after the exile.",
      },
      {
        range: "10-12",
        chapter: 10,
        title: "From Saul to David",
        text: "Saul gets only one chapter: his death on Mount Gilboa, with the explanation that he had been unfaithful to the LORD (10:13-14). Then all Israel anoints David king at Hebron, and he takes Jerusalem. Long lists of mighty men and those who came over to his side show how broad the support for David was, from all the tribes.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "The ark and the promise",
        text: "The first attempt to bring the ark to Jerusalem ends with the death of Uzzah. On the second attempt the Levites carry the ark the way the law prescribes, and David appoints singers with a psalm of praise (16:8-36). Then David wants to build a house for God, but God promises David a house: a kingdom that will last forever.",
      },
      {
        range: "18-29",
        chapter: 18,
        title: "Preparing for the temple",
        text: "David's wars are told briefly; he may not build the temple because he has shed much blood (22:8). The census brings a plague, and the threshing floor of Ornan becomes the place of the altar. Then David arranges everything for Solomon: building materials, divisions of priests, singers, gatekeepers, and officials. The book ends with the people's freewill gifts and David's prayer of praise.",
      },
    ],
    themes: [
      {
        title: "A people with a past",
        text: "The genealogies tell a small and unsure people: you belong. One line runs from Adam (1:1) to those who returned (chapter 9). The exile didn't break off God's work with Israel, and the names are the proof that he knows his people personally.",
      },
      {
        title: "Praise as an office",
        text: "Where Samuel mostly tells of David's political life, Chronicles shows how he organizes worship: the ark in Jerusalem, Levites with cymbals, lyres, and harps, praise on a fixed schedule (chapters 15-16 and 23-26). Praise here isn't an extra but a task people are appointed to.",
      },
      {
        title: "David's everlasting kingdom",
        text: "The promise of 17:11-14 is the hinge of the book: God will raise up a son of David and establish his throne forever. Chronicles speaks there of My house and My kingdom (17:14), and later Solomon sits on the throne of the LORD (29:23). David's kingship mirrors God's own kingship.",
      },
    ],
    passages: [
      {
        ref: "1 Chronicles 4",
        chapter: 4,
        title: "A prayer for blessing",
        text: "Among the names of Judah stands a short prayer for blessing, more territory, and protection, and God answers it (4:9-10).",
      },
      {
        ref: "1 Chronicles 13 and 15",
        chapter: 13,
        title: "The ark to Jerusalem",
        text: "A failed first attempt with a new cart, and a second journey in which the Levites carry the ark.",
      },
      {
        ref: "1 Chronicles 16",
        chapter: 16,
        title: "David's psalm of thanks",
        text: "A song at the ark that brings together parts of Psalms 105, 96, and 106.",
      },
      {
        ref: "1 Chronicles 17",
        chapter: 17,
        title: "God's covenant with David",
        text: "God promises David a house and an everlasting kingdom, and David answers with a prayer full of wonder.",
      },
      {
        ref: "1 Chronicles 21",
        chapter: 21,
        title: "The threshing floor of Ornan",
        text: "After the sin of the census David buys the spot where the temple will later stand.",
      },
      {
        ref: "1 Chronicles 29",
        chapter: 29,
        title: "Giving from God's hand",
        text: "David's prayer of praise over the gifts for the temple: everything comes from God, and what the people give, they give back from his hand.",
      },
    ],
    inScripture: [
      "In printed editions of the Hebrew Bible, Chronicles stands at the very end, as a summary of history from Adam to Cyrus. It rereads Samuel and Kings and assumes the reader knows those books. Many psalms of Asaph, Heman, and Ethan get their background here: they are the music leaders David appoints (15:17-19).",
      "The New Testament opens the same way, with a genealogy (Matthew 1). The promise of chapter 17 echoes in the announcement to Mary that her Son will receive the throne of his father David and that his kingdom will never end (Luke 1:32-33). Hebrews 1:5 applies to Christ the word that God will be a Father to this Son.",
    ],
    readingTip:
      "Don't be put off by the first nine chapters. Read them like a map and notice where the author interrupts the list for a short story, because that's where his message is. Then read the chapters about David alongside 2 Samuel and note what Chronicles leaves out and what it adds. Those differences are exactly where you hear what the author wants his readers to see.",
    related: [
      { slug: "2-samuel", reason: "The same David, but with his sin, his family, and his crises included." },
      { slug: "2-kronieken", reason: "The sequel: Solomon's temple and the kings of Judah up to Cyrus." },
      { slug: "psalmen", reason: "The songs of David, Asaph, and Heman, which get their place in worship here." },
    ],
  },
  {
    slug: "2-kronieken",
    aboutAnswer:
      "2 Chronicles is about Solomon's temple and the kings of Judah, from the building of the temple to its destruction by Babylon. The book keeps showing how God responds to faithfulness, unfaithfulness, and repentance, and ends with the decree to return.",
    author: {
      answer:
        "The author is the same anonymous Chronicler as in 1 Chronicles; the two were originally one book. Jewish tradition names Ezra as the author, but the book itself doesn't say so.",
      detail:
        "The division into two books comes from the Greek translation, the Septuagint. The author uses Kings as his main source, but also names other writings, such as the Prophecy of Ahijah the Shilonite (9:29) and the Book of the Kings of Judah and Israel. You hear his own voice mostly in what he adds: prayers, speeches by prophets, and detailed accounts of reforms that Kings only mentions briefly.",
    },
    date: {
      answer:
        "Like 1 Chronicles, this book was written after the exile, probably in the 5th or 4th century BC. It ends with the decree of Cyrus from 538 BC.",
      detail:
        "The returned exiles lived around a rebuilt but modest temple and wondered whether God's promises still held. 2 Chronicles shows them how God dealt with Judah through the centuries: those who sought him found him, and those who forsook him were forsaken (15:2). The book ends not among the ruins but with the call to go up to Jerusalem. That call applied to the first readers too.",
    },
    structure: [
      {
        range: "1-9",
        chapter: 1,
        title: "Solomon",
        text: "Solomon asks at Gibeon for wisdom and knowledge, and receives riches and honor as well. Most of this section is about the temple: materials and craftsmen from Tyre, the building on Mount Moriah, the ark being carried in, and fire from heaven at the dedication. God appears to Solomon at night with the promise of 7:14. Solomon's falling away, told at length in Kings, stays out of view here.",
      },
      {
        range: "10-20",
        chapter: 10,
        title: "The first kings",
        text: "After the split the book follows only Judah. Rehoboam humbles himself when Pharaoh Shishak invades. Asa seeks the LORD and is given rest, but at the end he relies on an ally and on physicians instead of on God. Jehoshaphat sends Levites through the land with the Book of the Law, and wins a war with singers in front instead of soldiers.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "Decline",
        text: "Jehoram marries a woman from the house of Ahab, and after his son dies Athaliah nearly wipes out the whole royal family. The priest Jehoiada saves little Joash, but after Jehoiada's death Joash has his son Zechariah stoned. Uzziah becomes powerful and then proud, and is struck with leprosy when he tries to burn incense in the temple himself. Finally Ahaz shuts the doors of the house of God.",
      },
      {
        range: "29-36",
        chapter: 29,
        title: "Hezekiah to the exile",
        text: "In the first month of his reign Hezekiah opens the temple doors and celebrates a great Passover, to which he also invites the remaining northern tribes. Manasseh repents in captivity. Josiah has the rediscovered Book of the Law read aloud and celebrates a Passover unlike any since Samuel. Then comes the end: the temple burned, the land resting for seventy years, and the decree of Cyrus.",
      },
    ],
    themes: [
      {
        title: "Seeking and finding",
        text: "The word seek runs through the book like a thread. Whoever seeks the LORD finds him (15:2), and the eyes of the LORD roam over all the earth to show himself strong for those whose hearts are fully devoted to him (16:9). Kings are judged not by their power but by where their hearts went.",
      },
      {
        title: "Repentance and restoration",
        text: "Where Kings often records only the judgment, Chronicles tells how God responds when people humble themselves. Rehoboam (12:6-7), Hezekiah (32:26), and even Manasseh (33:12-13) find that God lets himself be moved by prayer. In this way the promise of 7:14 is worked out through the whole book, king after king.",
      },
      {
        title: "The temple as meeting place",
        text: "From the dedication (chapters 5-7) to the Passover of Hezekiah (chapter 30) and of Josiah (chapter 35): the temple is where God and his people meet. That is why Judah's fate is tied to whether the temple doors stand open and the worship is pure.",
      },
    ],
    passages: [
      {
        ref: "2 Chronicles 6",
        chapter: 6,
        title: "Solomon's prayer of dedication",
        text: "Kneeling on a platform before all Israel, Solomon prays for every kind of trouble in which the people will call on God.",
      },
      {
        ref: "2 Chronicles 7",
        chapter: 7,
        title: "If God's people humble themselves",
        text: "God's answer in the night, with the well-known promise that he will heal their land (7:14).",
      },
      {
        ref: "2 Chronicles 20",
        chapter: 20,
        title: "Jehoshaphat against a vast army",
        text: "A king who admits he doesn't know what to do, and an army that goes into battle singing.",
      },
      {
        ref: "2 Chronicles 30",
        chapter: 30,
        title: "Hezekiah's Passover",
        text: "An invitation to all Israel, including the tribes of the devastated north, and a feast extended by seven days.",
      },
      {
        ref: "2 Chronicles 33",
        chapter: 33,
        title: "Manasseh repents",
        text: "Judah's worst king is led to Babylon in chains, prays to God there, and is heard.",
      },
      {
        ref: "2 Chronicles 36",
        chapter: 36,
        title: "The decree of Cyrus",
        text: "A pagan king calls God's people to go back to Jerusalem and rebuild the house of the LORD.",
      },
    ],
    inScripture: [
      "2 Chronicles runs parallel to 1 and 2 Kings, but with its own message. Its ending, the decree of Cyrus, returns almost word for word at the beginning of Ezra, so the history can continue there. Prophets such as Isaiah and Jeremiah are named in the book itself (26:22; 32:20; 36:12, 21).",
      "Jesus names the blood of Zechariah as the last in the line of murdered righteous people, starting with Abel (Luke 11:51). Many interpreters take this to be the Zechariah who was stoned in the temple courtyard (24:20-22), and a sign that Chronicles already formed the end of the Scriptures at that time. The temple around which the whole book turns points ahead to Christ, in whom God truly came to live among people (John 1:14).",
    ],
    readingTip:
      "Read 2 Chronicles king by king and ask three questions about each one: Did he seek the LORD, how did he respond to a prophet, and how did he end? You'll see that many kings start well and end badly. If you want to compare with Kings, use a Bible with parallel references; chapters 29 through 32 on Hezekiah are a good place to start.",
    related: [
      { slug: "1-kronieken", reason: "The first part of the same work: the genealogies and David." },
      { slug: "2-koningen", reason: "The same period, told from both Israel and Judah and with more stress on judgment." },
      { slug: "ezra", reason: "The sequel: the decree of Cyrus takes effect and the exiles return." },
    ],
  },
  {
    slug: "ezra",
    aboutAnswer:
      "Ezra is about the return of the Jews from the Babylonian exile and the rebuilding of the temple in Jerusalem. In the second half Ezra the scribe comes back with a new group to lead the people to live by God's law again.",
    author: {
      answer:
        "The book names no author, but chapters 7 through 9 are largely written in Ezra's own voice, using “I”. Jewish tradition regards Ezra as the author of the book, and of Chronicles too.",
      detail:
        "Ezra was a priest, a descendant of Aaron, and a scribe skilled in the Law of Moses (7:6). The book uses many documents: lists of returnees, letters to and from Persian kings, and a royal commission. Part of the text is in Aramaic (4:8-6:18 and 7:12-26), the diplomatic language of the Persian Empire. In the Hebrew Bible, Ezra and Nehemiah were originally one book.",
    },
    date: {
      answer:
        "Ezra was probably written in the 5th or 4th century BC. The events run from the decree of Cyrus in 538 BC to Ezra's own arrival in Jerusalem, traditionally dated to 458 BC.",
      detail:
        "Babylon had fallen to the Persians in 539 BC, and Cyrus let peoples return to their lands and sanctuaries. A small group of Jews made the journey, but the land was devastated and the neighbors were suspicious. Nearly sixty years lie between chapters 6 and 7, during which the story of Esther also takes place. The first readers were the descendants of those returnees, who needed to know why their people had to remain a distinct community centered on God's law.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "The return",
        text: "Cyrus orders the house of the LORD to be rebuilt, and anyone who wishes may go back. Their neighbors give silver, gold, and livestock, and Cyrus returns the temple articles Nebuchadnezzar had taken. Chapter 2 lists the returnees by family and town. A list like that says: these people took the step, and they are mentioned by name.",
      },
      {
        range: "3-6",
        chapter: 3,
        title: "The temple",
        text: "First the altar, then the Feast of Tabernacles, and after that the foundation, with shouts of joy and weeping mixed together. When the returnees turn down their neighbors' help, the neighbors stir up the Persian officials against the work, and building stops for years. Through the preaching of Haggai and Zechariah it resumes, and a search of the archives confirms the old decree of Cyrus. The temple is dedicated and the people celebrate the Passover.",
      },
      {
        range: "7-8",
        chapter: 7,
        title: "Ezra arrives",
        text: "The Persian king authorizes Ezra to teach the people and appoint judges. He gathers a group, looks for Levites for the temple service, and proclaims a fast at the Ahava River. He is ashamed to ask the king for an escort, because he had said that God's hand is gracious to all who seek him. The four-month journey passes safely.",
      },
      {
        range: "9-10",
        chapter: 9,
        title: "Reform",
        text: "Leaders report that many returnees, including priests and Levites, have married women from peoples who practiced their own detestable customs. Ezra sits appalled until the evening offering and then prays a prayer in which he takes the people's guilt as his own. The people gather in pouring rain and confess, and a commission deals with the cases one by one. The book ends with a list of names.",
      },
    ],
    themes: [
      {
        title: "God's hand in history",
        text: "The book begins with the LORD stirring the spirit of Cyrus (1:1), and Ezra keeps noting that the gracious hand of his God was upon him (7:9; 8:18). Pagan kings, archives, and letters become tools in God's hand to restore his people and his house.",
      },
      {
        title: "The Word at the center",
        text: "Ezra had set his heart to study the Law of the LORD, to practice it, and to teach it in Israel (7:10). The order is telling: first read it yourself, then obey it, then teach others. In the end, restoring Israel isn't a building project but a return to God's Word.",
      },
      {
        title: "Holiness and faithfulness",
        text: "In the text itself, the matter of the mixed marriages (chapters 9-10) turns on faithfulness to the LORD: the worry was that the people would again live by the detestable practices of the surrounding peoples (9:1, 14). A small people had to learn what it meant to be set apart for God.",
      },
    ],
    passages: [
      {
        ref: "Ezra 1",
        chapter: 1,
        title: "The decree of Cyrus",
        text: "A pagan king declares that the God of heaven has appointed him to build a house in Jerusalem.",
      },
      {
        ref: "Ezra 3",
        chapter: 3,
        title: "Shouts of joy and weeping",
        text: "As the foundation is laid, praise and crying mix so much that no one can tell them apart.",
      },
      {
        ref: "Ezra 6",
        chapter: 6,
        title: "The dedication of the second temple",
        text: "After years of standstill the house is finished, and the people celebrate the Passover with joy.",
      },
      {
        ref: "Ezra 7",
        chapter: 7,
        title: "Ezra's resolve",
        text: "The scribe who set his heart to study the law, to practice it, and to teach it.",
      },
      {
        ref: "Ezra 8",
        chapter: 8,
        title: "Fasting at the Ahava",
        text: "Better to fast and pray for a safe journey than to ask the king for soldiers.",
      },
      {
        ref: "Ezra 9",
        chapter: 9,
        title: "Ezra's confession",
        text: "A prayer in which a leader doesn't say they but we, and takes the people's guilt as his own.",
      },
    ],
    inScripture: [
      "Ezra picks up where 2 Chronicles ends, with the same decree of Cyrus. The book shows how Jeremiah's announcement comes true: after seventy years God would bring his people back (Jeremiah 29:10; Ezra 1:1). The prophets Haggai and Zechariah belong to the same years, and Nehemiah continues the story.",
      "The second temple, over which the older people wept because it was so modest, is the same temple that, later made splendid by Herod, became the place where Jesus taught. Haggai had promised that the glory of this latter house would be greater than that of the former (Haggai 2). Christians have long seen in this a pointer to the coming of Christ to that temple.",
    ],
    readingTip:
      "As you read, watch for the jumps in time: between chapters 6 and 7 lies almost a lifetime, and chapter 4 leaps ahead to later opposition before the story returns. Read Haggai alongside chapters 5 and 6, and go straight on to Nehemiah afterward. The prayer in chapter 9 is the heart of the book; read it slowly and aloud.",
    related: [
      { slug: "nehemia", reason: "The second part of the same story: the wall of Jerusalem and the reading of the law." },
      { slug: "haggai", reason: "The prophet whose preaching got the stalled temple work going again." },
      { slug: "esther", reason: "What happened in the same period to the Jews who stayed in Persia." },
    ],
  },
  {
    slug: "nehemia",
    aboutAnswer:
      "Nehemiah is about the rebuilding of Jerusalem's wall under Nehemiah, a Jewish official at the Persian court, and about the spiritual renewal that follows. It shows how prayer and action go together, and how quickly a people slips back.",
    author: {
      answer:
        "Most of the book was written by Nehemiah himself, in the first person. A final editor, according to Jewish tradition Ezra, combined his notes with lists and reports.",
      detail:
        "You can recognize Nehemiah's personal account by the short prayers he jots down along the way, such as his request that God would remember him for good (5:19; 13:31). The middle section about the reading of the law (chapters 8-10) is written in the third person and centers on Ezra. In the Hebrew Bible, Ezra and Nehemiah were one book; the division came later. Interpreters of many kinds agree that Nehemiah's own account forms the core.",
    },
    date: {
      answer:
        "Nehemiah came to Jerusalem in 445 BC, in the twentieth year of the Persian king Artaxerxes I. The book was probably completed not long after, in the late 5th or the 4th century BC.",
      detail:
        "Almost a hundred years after the first return the temple was standing, but Jerusalem was still an open, vulnerable city with few residents. Around it lay regions with their own rulers, such as Sanballat in Samaria, who did not want a strong Jerusalem. Nehemiah came as governor, with the king's authority behind him. From him readers learned that faith and practical leadership don't rule each other out, and that renewal has to be kept up.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "The news and the plan",
        text: "News comes from Judah that the Jews who remain there are in great trouble and the wall is broken down. Nehemiah mourns, fasts, and prays, confessing the sins of his people and of his own family. Months later the king asks why he looks so sad. After a quick prayer Nehemiah presents his plan, and in Jerusalem he inspects the damage at night without telling anyone.",
      },
      {
        range: "3-7",
        chapter: 3,
        title: "Building",
        text: "Chapter 3 names dozens of groups who each repair a stretch of wall or a gate, from the high priest to the goldsmiths. Sanballat and Tobiah mock, threaten, and try to lure Nehemiah into a trap, but he keeps building, with a guard posted. Meanwhile he calls to account wealthy Jews who are exploiting their poor countrymen. After the work is finished comes the list of the families who first returned.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "The law",
        text: "The people gather in the square at the Water Gate and ask Ezra to bring out the Book of the Law. Levites explain what is read, so that everyone understands it. The people rediscover the Feast of Tabernacles and celebrate it with great joy. Chapter 9 brings a long prayer that walks through the whole history of Israel, and in chapter 10 the leaders sign a covenant.",
      },
      {
        range: "11-13",
        chapter: 11,
        title: "Settling and slipping back",
        text: "One out of every ten people of Judah is chosen by lot to move to Jerusalem. The wall is dedicated with two thanksgiving choirs that walk along it in opposite directions and meet at the temple. But when Nehemiah returns after a stay at court, Tobiah is living in a temple room, the Sabbath is ignored, and there are mixed marriages again. He acts forcefully.",
      },
    ],
    themes: [
      {
        title: "Praying and working",
        text: "Nehemiah prays long when he can (1:4-11) and short when he must (2:4). At the same time he posts guards, assigns tasks, and keeps up the pace. For him prayer is no substitute for effort, and effort no substitute for prayer: in chapter 4 he does both at once.",
      },
      {
        title: "Justice for the poor",
        text: "In the middle of the building project Nehemiah stops to deal with a social wrong: poor Jews had to give up their children as servants to pay off debts (chapter 5). He sets the example himself by giving up the food allowance he was entitled to as governor.",
      },
      {
        title: "Renewal through the Word",
        text: "The wall protects the city, but the Word renews the people. In chapter 8 the law is not only read aloud but also explained. That leads first to tears, then to celebration (8:9-12), and then to confession and a new covenant. The ending shows honestly that such renewal calls for lasting watchfulness.",
      },
    ],
    passages: [
      {
        ref: "Nehemiah 1",
        chapter: 1,
        title: "Nehemiah's prayer",
        text: "An official in Susa mourns over the city of his fathers and holds God to his own promises.",
      },
      {
        ref: "Nehemiah 2",
        chapter: 2,
        title: "A quick prayer before the king",
        text: "Between the king's question and his own answer, Nehemiah prays to the God of heaven.",
      },
      {
        ref: "Nehemiah 4",
        chapter: 4,
        title: "Building with one hand",
        text: "Workers who labor with one hand and hold a weapon with the other.",
      },
      {
        ref: "Nehemiah 6",
        chapter: 6,
        title: "A great work",
        text: "Nehemiah refuses to come and talk: he is doing a great work and cannot come down.",
      },
      {
        ref: "Nehemiah 8",
        chapter: 8,
        title: "Reading the law at the Water Gate",
        text: "A whole people standing and listening from early morning until noon, with explanation.",
      },
      {
        ref: "Nehemiah 9",
        chapter: 9,
        title: "The great prayer of confession",
        text: "A prayer that walks through Israel's history and keeps arriving at God's faithfulness in the face of the people's unfaithfulness.",
      },
    ],
    inScripture: [
      "Chronologically, Nehemiah contains the last story of Old Testament history; after it the historical record falls silent until the Gospels. Malachi, who points out the same abuses as Nehemiah 13, probably belongs to the same period. Through the wall Jerusalem becomes a city again, the city where the Messiah would later suffer, die, and rise.",
      "The prayer of chapter 9 sums up the history from Abraham on, as Stephen later does in Acts 7. And a people that learns from the Word and then loses its first joy shows how much a better covenant is needed: not on stone tablets, but written on the heart (Jeremiah 31:33; Hebrews 8:10).",
    ],
    readingTip:
      "Read Nehemiah as a leader's diary and underline every time he prays. You'll notice how often it happens, and how short some of those prayers are. You can read the lists in chapters 3, 7, 10, 11, and 12 quickly, but do look at who is named: priests, merchants, daughters, people from outside Jerusalem. Read chapter 13 alongside Malachi.",
    related: [
      { slug: "ezra", reason: "The first part of the same story: the return and the rebuilding of the temple." },
      { slug: "maleachi", reason: "The prophet who points out the same apathy and abuses at the same time." },
      { slug: "esther", reason: "Another Jewish life at the same Persian court, a generation earlier." },
    ],
  },
  {
    slug: "esther",
    aboutAnswer:
      "Esther is about a Jewish woman who becomes queen of Persia and saves her people from a plot to wipe out all the Jews. The book explains the origin of the feast of Purim and shows how God preserves his people, even when his name isn't mentioned.",
    author: {
      answer:
        "The book of Esther is anonymous. Jewish tradition names Mordecai or the men of the Great Assembly as authors; all that is certain is that the author knew the Persian court well.",
      detail:
        "According to 9:20, Mordecai recorded these events and sent letters to the Jews in all the provinces, but that concerns the establishing of Purim and not necessarily the whole book. The author knows Persian titles, customs, and palace details, and refers to the Book of the Chronicles of the Kings of Media and Persia (10:2). He writes with a fine sense of irony and conspicuously leaves God unnamed.",
    },
    date: {
      answer:
        "The events take place under King Xerxes, usually identified as Xerxes I (486-465 BC). The book was written after his reign, probably in the late 5th or the 4th century BC; others think of the 3rd century.",
      detail:
        "Not all Jews had returned after the decree of Cyrus. Many lived scattered across the 127 provinces of the Persian Empire, from India to Cush (1:1), as a minority under a foreign ruler. The story takes place in the capital, Susa, between the return under Zerubbabel and the one under Ezra. For Jews living abroad, Esther was an encouragement: even far from Jerusalem their fate is not outside God's hand.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "At court",
        text: "Xerxes holds a celebration lasting half a year and then a seven-day banquet. Queen Vashti refuses his order to show herself to the guests and is removed. In the search for a new queen Esther is chosen, and on Mordecai's advice she says nothing about her background. Along the way Mordecai uncovers a plot against the king; it is written down, and forgotten.",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Haman's plot",
        text: "Haman is raised above all the officials, but Mordecai refuses to bow to him. Offended, Haman decides to destroy not only Mordecai but his whole people, and the lot, the pur, fixes the date. Mordecai mourns in sackcloth and ashes and urges Esther to go to the king. After three days of fasting she risks her life, and she invites the king and Haman to a banquet.",
      },
      {
        range: "6-7",
        chapter: 6,
        title: "The turnaround",
        text: "The king can't sleep, has the chronicles read to him, and hears how Mordecai once saved his life. Just then Haman arrives to ask to have Mordecai hanged. Instead he has to honor Mordecai, right through the city. At the second banquet Esther names Haman as the enemy, and he is hanged on the gallows he had built for Mordecai.",
      },
      {
        range: "8-10",
        chapter: 8,
        title: "Deliverance and Purim",
        text: "A Persian law can't be revoked, so a second decree is issued: the Jews may defend themselves. On the thirteenth day of the month of Adar the tables turn against those who wanted to destroy them. Mordecai and Esther establish Purim as a yearly feast of joy, with gifts to one another and to the poor. The ending names Mordecai as second only to the king, a man who sought the good of his people.",
      },
    ],
    themes: [
      {
        title: "Hidden providence",
        text: "God is never mentioned, but the coincidences pile up: the choice of a queen, a plot discovered, a sleepless night (6:1), a visit at exactly the wrong moment. The reader learns to look the way the book looks: behind the ordinary course of things Someone is at work who does not let go of his people.",
      },
      {
        title: "Reversal",
        text: "The book is built out of reversals. Haman dreams up honor for himself and has to give it to Mordecai; he builds a gallows and hangs on it himself; a day of destruction becomes a day of joy (9:1, 22). In this way the story shows that the powerful don't have the last word.",
      },
      {
        title: "Courage and calling",
        text: "Esther didn't seek her position, but she has to decide what to do with it. Mordecai's question whether she has come to the kingdom for just such a time (4:14), and her decision to fast and go to the king anyway (4:16), make her an example of courage that grows out of faith.",
      },
    ],
    passages: [
      {
        ref: "Esther 3",
        chapter: 3,
        title: "Haman's decree",
        text: "An offended man, a lot that is cast, and a law that condemns a whole people to death.",
      },
      {
        ref: "Esther 4",
        chapter: 4,
        title: "For such a time as this",
        text: "Mordecai's appeal to Esther and her decision to risk her life after three days of fasting.",
      },
      {
        ref: "Esther 6",
        chapter: 6,
        title: "The sleepless night",
        text: "The king has the chronicles read to him, and the whole story turns in one night without sleep.",
      },
      {
        ref: "Esther 7",
        chapter: 7,
        title: "Esther exposes Haman",
        text: "At the second banquet the queen names her enemy, right there before the king.",
      },
      {
        ref: "Esther 9",
        chapter: 9,
        title: "The establishing of Purim",
        text: "How a day of threat becomes a yearly feast, with gifts to one another and to the poor.",
      },
    ],
    inScripture: [
      "Haman is called the Agagite (3:1), and Mordecai is a Benjamite descended from Kish (2:5). Many interpreters see in this a link to the struggle between King Saul, the son of Kish, and the Amalekite king Agag (1 Samuel 15), and to God's word that Amalek would not prevail (Exodus 17:14-16).",
      "The New Testament doesn't quote Esther, but the book's theme echoes there: God preserves his people, so that the Savior could come from Israel. Christian interpreters point out that if Haman's plan had succeeded, the people from whom Christ would be born would have been in danger. Esther's willingness to risk her life for her people is a faint shadow of Christ, who actually gave his life.",
    ],
    readingTip:
      "Read Esther in one sitting, the way Jews read it aloud at Purim: it is a gripping story with a tight structure. On a second reading, watch the banquets, since they give the book its shape, and every moment where something seems to happen by chance. At those moments ask yourself: Who is really in charge here?",
    related: [
      { slug: "ruth", reason: "Another book about a woman in unfamiliar circumstances and God's hidden guidance." },
      { slug: "ezra", reason: "What happened in the same century to the Jews who did return." },
      { slug: "daniel", reason: "Faithfulness to God as a Jewish minority at a pagan royal court." },
    ],
  },
];
