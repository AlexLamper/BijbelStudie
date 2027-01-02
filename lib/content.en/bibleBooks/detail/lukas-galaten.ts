import type { BookDetail } from "../../../content/bibleBooks/types";

/** Lukas t/m Galaten. Page-only content, see BookDetail in ../types. */
export const DETAIL_LUKAS_GALATEN: BookDetail[] = [
  {
    slug: "lukas",
    aboutAnswer:
      "Luke is about the life, death, and resurrection of Jesus, written as a carefully investigated account for Theophilus. It shows how Jesus came to seek and to save the lost (19:10), and how his salvation reaches outsiders in particular.",
    author: {
      answer:
        "The Gospel doesn't name its author. The early church unanimously attributes it to Luke, the physician and traveling companion of Paul, who also wrote Acts.",
      detail:
        "Paul calls Luke the beloved physician (Colossians 4:14) and a faithful companion during his imprisonment (2 Timothy 4:11). Both books are dedicated to the same Theophilus (Luke 1:3; Acts 1:1). Luke himself was not an eyewitness of Jesus' life: in his preface he says he carefully investigated everything from the beginning with those who had seen it from the first. That he was of Gentile background is often inferred from Colossians 4:10-14, but the Bible doesn't say so in as many words.",
    },
    date: {
      answer:
        "Probably between AD 60 and 90. Those who date Acts early, around AD 62, place Luke shortly before that; many others think of the years after the destruction of Jerusalem in AD 70.",
      detail:
        "Luke wrote for Theophilus, a man of standing judging by the title used for him, and through him for a wider audience of non-Jewish Christians in the Greco-Roman world. He explains Jewish customs, ties events to emperors and governors (2:1-2; 3:1), and shows that the Christian faith is no obscure sect but is rooted in history that can be checked. For believers under pressure, that gave firm ground under what they had been taught (1:4).",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "Announcement and birth",
        text: "Luke begins in the temple, with the priest Zechariah, and lets two births unfold side by side: that of John the Baptist and that of Jesus. Mary and Zechariah sing their songs of praise, angels appear to shepherds in the field, and old Simeon takes the child in his arms as a light for the Gentiles. The section closes with the twelve-year-old Jesus, who has to be in his Father's house.",
      },
      {
        range: "3-9",
        chapter: 3,
        title: "Ministry in Galilee",
        text: "After the baptism in the Jordan and the temptation in the wilderness, Jesus opens his work in the synagogue of Nazareth with a passage from Isaiah 61. Then come healings, the calling of Peter at a miraculous catch of fish, the Sermon on the Plain with its blessings and woes, and the raising of the young man at Nain. The section ends with Peter's confession and the transfiguration on the mountain.",
      },
      {
        range: "9-19",
        chapter: 9,
        title: "The journey to Jerusalem",
        text: "From 9:51 on Jesus resolutely sets out for Jerusalem, and for almost ten chapters he is on the way. Along the road he tells the parables that only Luke has preserved, teaches his disciples to pray, and warns against greed. Tax collectors and sinners seek to be near him, and in Jericho he stays with Zacchaeus, who had climbed a tree to be able to see him.",
      },
      {
        range: "19-24",
        chapter: 19,
        title: "Jerusalem",
        text: "Jesus enters Jerusalem, weeps over the city, and cleanses the temple. At the Passover he institutes the Lord's Supper, prays on the Mount of Olives, and is betrayed, questioned, and crucified. On the cross he prays for those who crucify him and promises a criminal paradise. After the resurrection he opens the Scriptures to two followers and ascends into heaven near Bethany.",
      },
    ],
    themes: [
      {
        title: "Salvation for the lost",
        text: "The key sentence is in 19:10: “the Son of Man came to seek and to save the lost.” Chapter 15 works this out in three parables about something that is lost and found again, and each time the story ends in joy, in heaven and with the one who found it.",
      },
      {
        title: "Prayer and the Holy Spirit",
        text: "Luke shows Jesus praying more often than the other Gospel writers do: at his baptism (3:21), before choosing the twelve (6:12), on the mountain of transfiguration (9:29), and on the Mount of Olives (22:41-44). He promises that the Father gives the Holy Spirit to those who ask him (11:13), a thread that runs on into Acts.",
      },
      {
        title: "Money, possessions, and generosity",
        text: "No Gospel writer speaks about money as often as Luke. The rich fool builds bigger barns (12:13-21), the rich man ignores Lazarus at his gate (16:19-31), and the rich ruler goes away sad (18:18-25). Over against them stand Zacchaeus, who gives away half of his possessions (19:8), and the poor widow with her two small coins (21:1-4).",
      },
    ],
    passages: [
      {
        ref: "Luke 1-2",
        chapter: 1,
        title: "The Christmas story",
        text: "The announcement to Mary, her song of praise, the birth in Bethlehem, and the angels with the shepherds: the best-known Christmas story comes from Luke.",
      },
      {
        ref: "Luke 10",
        chapter: 10,
        title: "The good Samaritan",
        text: "An expert in the law asks who his neighbor is and gets a story in which it is a Samaritan who shows mercy.",
      },
      {
        ref: "Luke 15",
        chapter: 15,
        title: "The prodigal son",
        text: "The lost sheep, the lost coin, and the lost son, with a father who runs to meet his son and an older brother who stays outside.",
      },
      {
        ref: "Luke 18",
        chapter: 18,
        title: "The Pharisee and the tax collector",
        text: "Two men pray in the temple. One lists his virtues, the other beats his chest and asks only for mercy.",
      },
      {
        ref: "Luke 19",
        chapter: 19,
        title: "Zacchaeus",
        text: "The chief tax collector of Jericho climbs a sycamore tree, receives Jesus as his guest, and that day salvation comes to his house.",
      },
      {
        ref: "Luke 24",
        chapter: 24,
        title: "The road to Emmaus",
        text: "Two disappointed followers, a Stranger who explains the Scriptures to them, and a meal at which their eyes are opened.",
      },
    ],
    inScripture: [
      "Luke connects the Old and New Testaments with great care. The book begins in the temple, among people like Zechariah, Simeon, and Anna who are waiting for the consolation of Israel, and Jesus opens his ministry with the words of Isaiah 61. At the end the risen Lord explains that everything written about him in the Law of Moses, the Prophets, and the Psalms had to be fulfilled (24:44).",
      "The Gospel is the first part of a two-part work: Acts goes on to tell about all that Jesus began to do and to teach (Acts 1:1). In Luke the genealogy runs back to Adam (3:38), a sign that this Savior is there for all humanity.",
    ],
    readingTip:
      "Read Luke with the preface (1:1-4) in mind: this is an account meant to give certainty. Take the middle part, the journey to Jerusalem from 9:51, as a separate section and note which parables appear only here. When you've finished Luke, it's best to read Acts right after it, because the two books are meant as one work.",
    related: [
      { slug: "handelingen", reason: "Part two of the same work, dedicated to the same Theophilus." },
      { slug: "mattheus", reason: "Much of the same material, but written with Jewish readers and the fulfillment of the prophets in view." },
      { slug: "jesaja", reason: "Jesus opens his work in Nazareth with a passage from Isaiah 61." },
    ],
  },
  {
    slug: "johannes",
    aboutAnswer:
      "John is about Jesus as the eternal Word who became flesh, the Son of God who gives life. The Gospel tells of signs, conversations, and the road to the cross and resurrection, so that the reader may believe and have life in his name (20:31).",
    author: {
      answer:
        "The Gospel doesn't name its author, but says that its testimony comes from the disciple whom Jesus loved (21:20-24). Church tradition sees in him the apostle John, the son of Zebedee.",
      detail:
        "Irenaeus, who as a boy had heard the aged Polycarp, writes at the end of the second century that John, the disciple of the Lord, published the Gospel in Ephesus. The beloved disciple is always close by in the book: at the Last Supper, at the cross, and at the empty tomb. Many modern interpreters think of a circle of disciples around John who wrote down his testimony, or of a different John. The ending itself says that others vouch for the truth of his words (21:24).",
    },
    date: {
      answer:
        "Probably at the end of the first century, around AD 90-100, as the last of the four Gospels. A minority of interpreters date it before the destruction of Jerusalem in AD 70.",
      detail:
        "According to old tradition John wrote in Ephesus, for churches that presumably already knew the other Gospels. That may explain why he skips many familiar stories and gives material missing elsewhere, such as the wedding at Cana and the raising of Lazarus. His readers lived at a time when the break with the synagogue was painfully felt (9:22), and when the question of who Jesus really is was being sharply raised within the church too.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Prologue",
        text: "The Gospel opens before creation: the Word was with God and was God, and all things were made through him. That Word comes as light into the darkness and is not received by his own, but gives those who do receive him the right to become children of God. Then John the Baptist points to the Lamb of God, and the first disciples follow: Andrew, Peter, Philip, and Nathanael.",
      },
      {
        range: "2-12",
        chapter: 2,
        title: "The book of signs",
        text: "Jesus turns water into wine at Cana, cleanses the temple, and speaks with Nicodemus at night about being born again. After that, signs and long conversations alternate, often around the Jewish festivals in Jerusalem, while opposition steadily grows. After the raising of Lazarus the chief priests decide to kill Jesus. Chapter 12 closes with the anointing in Bethany and the entry into the city.",
      },
      {
        range: "13-17",
        chapter: 13,
        title: "The farewell discourse",
        text: "On the night before his suffering Jesus washes his disciples' feet and gives them a new commandment: “As I have loved you, so you also must love one another” (13:34). He prepares them for his departure, promises the Holy Spirit as another Advocate, and speaks about remaining in him. The section ends with his prayer for himself, for his disciples, and for all who will later believe through their word.",
      },
      {
        range: "18-21",
        chapter: 18,
        title: "Suffering and resurrection",
        text: "Jesus is arrested in a garden, questioned by Annas and Caiaphas, and brought before Pilate, who finds no guilt in him and hands him over anyway. On the cross he provides for his mother and cries out: It is finished. After the resurrection he appears to Mary Magdalene, to the disciples behind locked doors, to Thomas, and finally by the Sea of Tiberias.",
      },
    ],
    themes: [
      {
        title: "The Word became flesh",
        text: "From the first verse John shows who Jesus is: the Word who was God and became flesh (1:1, 14). At the same time he is truly human, sitting tired by a well (4:6) and weeping at Lazarus's tomb (11:35). Thomas's confession, “My Lord and my God!” (20:28), is the high point of the book.",
      },
      {
        title: "Believing and life",
        text: "The Greek verb for believe appears almost a hundred times in John, and its goal is life: eternal life that begins now (3:16; 5:24; 17:3). Whoever believes in the Son has crossed over from death to life. The book ends with an invitation to the reader to do the same (20:31).",
      },
      {
        title: "Light and darkness",
        text: "The Gospel works with sharp contrasts: light and darkness, truth and lies, above and below. Nicodemus comes at night (3:2), Judas goes out into the night (13:30), and Jesus calls himself the light of the world (8:12). Whoever follows him will not walk in darkness but will have the light of life.",
      },
    ],
    passages: [
      {
        ref: "John 1",
        chapter: 1,
        title: "The Word became flesh",
        text: "The prologue: from the beginning to the one and only Son who has made the Father known to us.",
      },
      {
        ref: "John 3",
        chapter: 3,
        title: "Jesus and Nicodemus",
        text: "A nighttime conversation about being born again, containing the best-known verse in the Bible, John 3:16.",
      },
      {
        ref: "John 4",
        chapter: 4,
        title: "The Samaritan woman",
        text: "At Jacob's well Jesus speaks with a Samaritan woman about living water and about worship in spirit and truth.",
      },
      {
        ref: "John 11",
        chapter: 11,
        title: "The raising of Lazarus",
        text: "I am the resurrection and the life: Jesus weeps at the tomb and calls Lazarus out after four days.",
      },
      {
        ref: "John 15",
        chapter: 15,
        title: "The vine and the branches",
        text: "Remaining in Christ as the source of all fruit, for apart from him the disciples can do nothing (15:5).",
      },
      {
        ref: "John 21",
        chapter: 21,
        title: "Peter restored",
        text: "By the lake Jesus asks three times whether Peter loves him, after three denials, and entrusts his sheep to him.",
      },
    ],
    inScripture: [
      "John opens with the same words as Genesis, in the beginning, and shows that the God who created the world now comes to live among us in Jesus. That dwelling, as in a tent (1:14), recalls the tabernacle of Exodus, and the I am sayings sound like the name God made known to Moses (Exodus 3:14). Jesus is the Lamb who takes away the sin of the world, and the true bread from heaven, greater than the manna in the wilderness (6:31-35).",
      "Within the New Testament John complements the other three Gospels with long discourses and with events in Judea. The letters of John speak the same language of light, love, and remaining, and Revelation likewise calls Christ the Word of God (Revelation 19:13).",
    ],
    readingTip:
      "Read John with a pen in hand and mark the signs and the I am sayings; together they form the skeleton of the book. Take extra time for the farewell discourse (13-17), preferably in one sitting, because it is one continuous conversation. If you're looking for a Gospel to read with someone who has questions about faith, this is a good choice, precisely because of 20:31.",
    related: [
      { slug: "1-johannes", reason: "The same language of light, love, and remaining, now applied to life in the church." },
      { slug: "genesis", reason: "John 1 begins with the same words as Genesis 1: in the beginning." },
      { slug: "exodus", reason: "Passover, manna, and tabernacle return in John in the person of Jesus." },
    ],
  },
  {
    slug: "handelingen",
    aboutAnswer:
      "Acts is about how the risen Christ builds his church through the Holy Spirit: from a small group in Jerusalem to churches all over the Roman Empire. Peter and Paul are the main characters, but above all the book shows how the Word spreads.",
    author: {
      answer:
        "Acts doesn't name its author, but like the Gospel of Luke it is addressed to Theophilus. The early church attributes both books to Luke, the doctor and traveling companion of Paul.",
      detail:
        "In a few places the story suddenly switches from they to we, for example from 16:10 and during the voyage to Rome (27-28). Traditionally these we passages are read as the moments when the writer himself traveled with Paul, which fits Luke well. Some critics see in them a literary device or a borrowed travel report. That the writer was a careful historian is clear from the many accurate details about places, titles, and officials.",
    },
    date: {
      answer:
        "Probably between AD 62 and 90. Because the book ends with Paul two years a prisoner in Rome, many interpreters date it around AD 62; others think of the eighties.",
      detail:
        "The story covers about thirty years, from Jesus' ascension to Paul's imprisonment in Rome in the early sixties. It takes place in the Roman Empire, with its roads, harbors, governors, and imperial law, which both gave the gospel room and worked against it. Luke shows more than once that Roman officials find no guilt in the Christians, from Gallio in Corinth to Festus and King Agrippa. For readers who faced suspicion, that was an important testimony.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Jerusalem",
        text: "After forty days Jesus ascends and promises the power of the Holy Spirit. At Pentecost that Spirit is poured out, Peter preaches, and about three thousand people are added in a single day. The young church shares its possessions, but also knows deceit, with Ananias and Sapphira, and disagreement over the care of widows. The section ends with the speech and stoning of Stephen.",
      },
      {
        range: "8-12",
        chapter: 8,
        title: "Judea and Samaria",
        text: "The persecution after Stephen's death scatters the believers, and that is exactly how the Word moves on. Philip preaches in Samaria and baptizes an Ethiopian official. Saul, the persecutor, is stopped by the risen Lord himself on the road to Damascus. In Joppa and Caesarea Peter learns that God accepts Gentiles too, and in Antioch the disciples are first called Christians.",
      },
      {
        range: "13-20",
        chapter: 13,
        title: "The missionary journeys",
        text: "Barnabas and Saul are sent out from Antioch, and Paul travels through Asia Minor and Greece again and again. Everywhere you see a similar pattern: first the synagogue, then the Gentiles, and then conversion, opposition, and a new church. In between, the apostles and elders in Jerusalem decide about circumcision. In Athens Paul speaks at the Areopagus, and in Ephesus he stays about three years.",
      },
      {
        range: "21-28",
        chapter: 21,
        title: "To Rome",
        text: "In Jerusalem Paul is nearly lynched in the temple and rescued by Roman soldiers. Then come years of imprisonment in Caesarea, speeches of defense before Felix, Festus, and King Agrippa, and finally the appeal to Caesar. The voyage to Rome ends in a shipwreck off the island of Malta, in which no one dies. In Rome Paul welcomes in his own rented house everyone who wants to hear him.",
      },
    ],
    themes: [
      {
        title: "The Holy Spirit as the driving force",
        text: "The book could also be called the acts of the Holy Spirit. The Spirit comes down at Pentecost (2), but also in Samaria (8), on Cornelius (10), and in Ephesus (19). He sets Barnabas and Saul apart for the work (13:2) and at times actually keeps Paul from going somewhere (16:6-7).",
      },
      {
        title: "The Word grows",
        text: "Again and again Luke sums up the story with short sentences saying that the word of God continued to spread (6:7; 12:24; 19:20). It is not the apostles who stand at the center but the gospel that finds its way, right through prisons, persecution, and shipwreck.",
      },
      {
        title: "Witnesses of the risen Lord",
        text: "Time and again the apostles call themselves witnesses of the resurrection (2:32; 3:15; 10:39-41). Their sermons are not primarily about morals but about an event: God has raised Jesus, who was crucified, and made him both Lord and Christ (2:36).",
      },
    ],
    passages: [
      {
        ref: "Acts 2",
        chapter: 2,
        title: "Pentecost",
        text: "The Spirit is poured out, the apostles speak in other tongues, and Peter preaches about the crucified and risen Jesus.",
      },
      {
        ref: "Acts 7",
        chapter: 7,
        title: "Stephen's speech",
        text: "A survey of Israel's history that ends in the first martyr's death, with Saul looking on.",
      },
      {
        ref: "Acts 9",
        chapter: 9,
        title: "The conversion of Saul",
        text: "A light from heaven on the road to Damascus turns the persecutor into a chosen instrument.",
      },
      {
        ref: "Acts 10",
        chapter: 10,
        title: "Peter and Cornelius",
        text: "A vision of a sheet with unclean animals, and a Roman centurion who receives the Holy Spirit along with his household.",
      },
      {
        ref: "Acts 17",
        chapter: 17,
        title: "Paul in Athens",
        text: "At the altar to the unknown God, Paul proclaims the Creator, who is not far from each one of us.",
      },
      {
        ref: "Acts 27",
        chapter: 27,
        title: "The shipwreck",
        text: "A fourteen-day storm, a prisoner who gives the crew courage, and the rescue of everyone on board.",
      },
    ],
    inScripture: [
      "Acts is the bridge between the Gospels and the letters. It shows how the churches came into being that Paul later wrote to, in Philippi, Thessalonica, Corinth, and Ephesus, and so gives the background against which you read Romans through Philemon. At the same time it connects with the Old Testament: Peter reads Pentecost as the fulfillment of Joel 2, and James sees in the coming in of Gentiles the restoring of David's fallen tent from Amos 9.",
      "The book ends not with Paul's death but with an open door: the kingdom of God is proclaimed freely. In this way it points beyond its last page, to a church that passes on the witness of Christ to the ends of the earth.",
    ],
    readingTip:
      "Keep a map of the eastern Mediterranean handy as you read; Acts is a travel story, and much only becomes clear when you see the distances. Read the sermons in chapters 2, 13, and 17 side by side and compare how the gospel is brought to Jews and to Gentiles. With each new city, also read the letter Paul later wrote to that church.",
    related: [
      { slug: "lukas", reason: "The first part of the same work, about the life of Jesus." },
      { slug: "romeinen", reason: "The letter to the church in the city where Acts ends." },
      { slug: "galaten", reason: "Paul's own account of his calling and of the conflict over circumcision." },
    ],
  },
  {
    slug: "romeinen",
    aboutAnswer:
      "Romans is about the gospel of Jesus Christ as God's power to save: everyone is guilty, but whoever believes is justified by grace. Paul works out what that means for the new life, for Israel, and for how people treat each other in the church.",
    author: {
      answer:
        "Paul. He names himself as sender in the first verse, and almost no one doubts that he wrote the letter.",
      detail:
        "Paul was a Pharisee from Tarsus who first persecuted the church and after his encounter with Christ became apostle to the Gentiles. At the end Tertius, who wrote the letter down, sends greetings (16:22), and Paul names his host Gaius. There is hardly any debate about the letter's authenticity. What has been discussed is whether chapter 16, with its long list of greetings, originally belonged to the letter; most interpreters assume it did.",
    },
    date: {
      answer:
        "Probably in the winter of AD 56-57, in Corinth, at the end of Paul's third missionary journey and shortly before he traveled to Jerusalem with the collection.",
      detail:
        "Paul had proclaimed the gospel from Jerusalem to Illyricum and wanted to go on through Rome to Spain (15:19-24). First he was taking the gifts of Macedonia and Achaia to the poor in Jerusalem (15:25-26). The church in Rome was made up of Jewish and Gentile believers. Around AD 49 Emperor Claudius had expelled the Jews from Rome (Acts 18:2), and after their return the two groups had to learn to live together again. That helps explain why the letter gives so much attention to Jew and Greek.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "All are guilty",
        text: "Paul introduces himself as a servant of Christ Jesus and names the gospel of which he is not ashamed. Then he shows that Gentiles know God from creation but do not honor him, and that Jews have the law but do not keep it. He closes with a string of quotations from the Psalms and Isaiah: “There is no one righteous, not even one” (3:10).",
      },
      {
        range: "3-5",
        chapter: 3,
        title: "Justification",
        text: "From 3:21 the “but now” rings out: a righteousness from God apart from the law, given through faith in Jesus Christ, whom God presented as an atoning sacrifice. Chapter 4 uses Abraham and David to show that this is no new teaching. Chapter 5 describes the fruits: peace with God, a hope that does not disappoint, and Christ as the new head over against Adam.",
      },
      {
        range: "6-8",
        chapter: 6,
        title: "Life through the Spirit",
        text: "Should we then go on sinning so that grace may increase? Paul answers with baptism: whoever has died with Christ lives to God. Chapter 7 describes the painful struggle of someone who wants to do good but does evil. Chapter 8 opens with the certainty that there is no condemnation for those who are in Christ Jesus, and ends in a song of praise to God's unbreakable love.",
      },
      {
        range: "9-11",
        chapter: 9,
        title: "Israel",
        text: "Paul has great sorrow over his fellow countrymen who reject Christ. He shows that God's word has not failed, because God chooses freely, but also that Israel is itself responsible for its unbelief. God has not rejected his people: there is a remnant, and Paul says that all Israel will be saved (11:26), a text on which interpreters differ. The section ends in worship.",
      },
      {
        range: "12-16",
        chapter: 12,
        title: "Faith lived out",
        text: "In view of God's mercy Paul asks the believers to offer their bodies as living sacrifices. He speaks about the variety of gifts, about love that overcomes evil with good, about submitting to the authorities, and about patience with those who are weak in faith. After his travel plans comes a long list of names, including a striking number of women who served in the church.",
      },
    ],
    themes: [
      {
        title: "Justification by faith",
        text: "The heart of the letter is that a person is not made righteous by works of the law but through faith in Christ, by grace (3:24-28). God credits righteousness, as he did with Abraham (4:3). This teaching was rediscovered in the Reformation and has been central in Protestant churches ever since.",
      },
      {
        title: "Assurance in Christ",
        text: "Chapter 8 is one of the most comforting chapters in the Bible. The Spirit testifies with our spirit that we are God's children (8:16), God works all things together for the good of those who love him (8:28), and nothing can separate us from his love in Christ Jesus (8:38-39).",
      },
      {
        title: "One church of Jews and Gentiles",
        text: "Paul keeps writing about the Jew first and also the Greek (1:16; 2:9-10). He warns Gentile believers not to boast over the natural branches of the olive tree (11:18), and calls both groups to accept one another, just as Christ accepted them (15:7).",
      },
    ],
    passages: [
      {
        ref: "Romans 1",
        chapter: 1,
        title: "Not ashamed",
        text: "Paul is not ashamed of the gospel, because in it the righteousness of God is revealed, by faith from start to finish (1:16-17).",
      },
      {
        ref: "Romans 3",
        chapter: 3,
        title: "All have sinned",
        text: "The diagnosis and the cure in one chapter: no one is righteous, but God justifies freely through the redemption in Christ Jesus.",
      },
      {
        ref: "Romans 5",
        chapter: 5,
        title: "Adam and Christ",
        text: "Through one man sin entered the world, and through one Man come grace and life.",
      },
      {
        ref: "Romans 8",
        chapter: 8,
        title: "Nothing can separate us",
        text: "From life through the Spirit to the song of praise that neither death nor life can separate us from the love of God.",
      },
      {
        ref: "Romans 12",
        chapter: 12,
        title: "A living sacrifice",
        text: "“Do not be conformed to this world, but be transformed by the renewing of your mind” (12:2).",
      },
    ],
    inScripture: [
      "Romans is full of the Old Testament; Paul quotes it dozens of times. His key text comes from Habakkuk 2:4, the righteous will live by faith (1:17), and his chief witness is Abraham from Genesis 15. In this way he shows that the gospel is no break with Scripture but its fulfillment.",
      "No letter has had more influence in church history. Augustine came to conversion through Romans 13, Luther found in 1:17 the key to the gospel, and the Heidelberg Catechism follows in its threefold pattern of misery, deliverance, and gratitude the same line as this letter. Galatians treats the same themes more briefly and fiercely.",
    ],
    readingTip:
      "Don't read Romans all at once, but in five stages following the structure above, and after each stage sum up the argument in a few sentences. Watch for the questions Paul asks himself, such as what then shall we say; each time his reasoning takes a new turn there. If you find it hard going, start with chapters 5 through 8.",
    related: [
      { slug: "galaten", reason: "The same message of justification by faith, shorter and more combative." },
      { slug: "genesis", reason: "Abraham, on whom Paul builds in chapter 4, and Adam from chapter 5." },
      { slug: "habakuk", reason: "The source of Paul's key text: the righteous will live by faith." },
    ],
  },
  {
    slug: "1-corinthiers",
    aboutAnswer:
      "1 Corinthians is about a gifted but divided church struggling with pride, sexuality, worship, and doubt about the resurrection. Paul answers their questions one by one from the cross of Christ and the love that is to sustain the church.",
    author: {
      answer:
        "Paul, who had founded the church in Corinth himself. He writes together with Sosthenes, but mostly speaks in the first person in the letter. There is almost no doubt about his authorship.",
      detail:
        "Paul had worked in Corinth for a year and a half during his second missionary journey (Acts 18:11). Sosthenes may be the same man as the synagogue leader who is beaten in Acts 18:17, but that isn't certain. The letter refers to an earlier letter from Paul (5:9) and to questions the Corinthians had put to him in writing (7:1). At the end Paul writes the greeting in his own hand (16:21).",
    },
    date: {
      answer:
        "Probably around AD 54-55, from Ephesus, during Paul's third missionary journey. He planned to stay there until Pentecost (16:8).",
      detail:
        "Corinth was a Roman colony, rebuilt in 44 BC, with two harbors and a population from all directions. Trade, wealth, philosophy, and a colorful array of temples shaped the streets. Paul heard about quarrels through members of Chloe's household (1:11) and had a visit from Stephanas, Fortunatus, and Achaicus (16:17). The church was made up mostly of people without status (1:26), along with a few well-off members, such as Crispus and Gaius (1:14).",
    },
    structure: [
      {
        range: "1-4",
        chapter: 1,
        title: "Division",
        text: "The church falls apart into little groups that name themselves after Paul, Apollos, Cephas, or Christ. Paul sets the cross against this, which in the eyes of the world is foolish and weak but turns out to be God's power and wisdom. Teachers are only servants: one plants, another waters, but God gives the growth. Whoever builds must build on the one foundation, Jesus Christ.",
      },
      {
        range: "5-7",
        chapter: 5,
        title: "Morals and marriage",
        text: "A man is living with his father's wife, and the church does nothing; Paul demands discipline. Brothers drag one another before pagan judges. Paul reminds them that their body is a temple of the Holy Spirit and that they were bought at a price. In chapter 7 he answers questions about marriage, divorce, and staying single, with room for each person's own gift.",
      },
      {
        range: "8-11",
        chapter: 8,
        title: "Freedom and gathering",
        text: "May a Christian eat meat that has been sacrificed to idols? Paul answers that knowledge puffs up but love builds up, and that freedom must give way to the conscience of a weaker brother. He sets the example himself by giving up his right to be supported. Then he deals with order in the gathering and the celebration of the Lord's Supper, with the words of institution he had received from the Lord.",
      },
      {
        range: "12-14",
        chapter: 12,
        title: "The gifts",
        text: "There are different gifts, but the same Spirit. Just as a body has many parts that need one another, so it is with the church of Christ. Then Paul points out a still more excellent way: love, without which even the greatest gifts are nothing. Chapter 14 applies this to the gathering: prophecy and tongues must serve to build up everyone.",
      },
      {
        range: "15-16",
        chapter: 15,
        title: "The resurrection",
        text: "Paul gives one of the oldest lists of witnesses of the risen Lord: Cephas, the twelve, more than five hundred brothers, James, and last of all Paul himself. If Christ has not been raised, faith is worthless. But he has been raised as the firstfruits, and those who belong to him will receive an imperishable body. The letter closes with the collection for Jerusalem, travel plans, and greetings.",
      },
    ],
    themes: [
      {
        title: "The message of the cross",
        text: "Paul measures everything by the crucified Christ. Jews ask for signs and Greeks look for wisdom, but he preaches Christ crucified (1:22-23). With that, every kind of boasting in one's own wisdom, background, or eloquence falls away. Let the one who boasts boast in the Lord (1:31).",
      },
      {
        title: "One body, many parts",
        text: "The church is the body of Christ (12:27). No part can say it doesn't need the others, and the parts that seem weakest are in fact indispensable (12:22). This touches everything in the letter: the factions, the lawsuits, the Lord's Supper, and the use of the gifts.",
      },
      {
        title: "Resurrection of the body",
        text: "Many Greeks saw the body as less important than the soul. Paul teaches otherwise: the body is for the Lord (6:13), and Christ's resurrection is the firstfruits of the bodily resurrection of all who belong to him (15:20-23). That's why labor in the Lord is never in vain (15:58).",
      },
    ],
    passages: [
      {
        ref: "1 Corinthians 1",
        chapter: 1,
        title: "The foolishness of the cross",
        text: "The message of the cross is foolishness to those who are perishing, but the power of God to those who are being saved.",
      },
      {
        ref: "1 Corinthians 11",
        chapter: 11,
        title: "The institution of the Lord's Supper",
        text: "Paul passes on what he received from the Lord: bread and cup in remembrance of him, and a call to self-examination.",
      },
      {
        ref: "1 Corinthians 12",
        chapter: 12,
        title: "The body of Christ",
        text: "Many parts and one body: foot, hand, eye, and ear all need one another.",
      },
      {
        ref: "1 Corinthians 13",
        chapter: 13,
        title: "The chapter on love",
        text: "“Love is patient, love is kind”; faith, hope, and love remain, “but the greatest of these is love.”",
      },
      {
        ref: "1 Corinthians 15",
        chapter: 15,
        title: "Christ has been raised",
        text: "The most extensive argument about the resurrection, ending with the triumphant question: Death, where is your sting?",
      },
    ],
    inScripture: [
      "1 Corinthians often reaches back to the Old Testament. Israel's journey through the wilderness serves as a warning to the church (10:1-11), Christ is called our Passover (5:7), and the saying that God will destroy the wisdom of the wise comes from Isaiah 29:14 (1:19). Adam and Christ stand over against each other here too (15:22, 45).",
      "The letter connects with Acts 18, which describes the founding of the church, and gets a sequel in 2 Corinthians. The passage on the Lord's Supper in chapter 11 is one of the earliest descriptions of the celebration, and chapter 15 contains one of the oldest confessions of faith: Christ died for our sins, was buried, and was raised according to the Scriptures.",
    ],
    readingTip:
      "Read 1 Corinthians as a reply to a letter you don't have: with each new topic, look for the question or problem behind it, often introduced with now about (7:1; 8:1; 12:1; 16:1). Read chapter 13 deliberately in its context, between 12 and 14. And save chapter 15 for a quiet moment: it is one of the strongest sources of comfort in the New Testament.",
    related: [
      { slug: "2-corinthiers", reason: "The sequel: the same church, a damaged relationship, and power in weakness." },
      { slug: "handelingen", reason: "Chapter 18 tells how Paul founded the church in Corinth." },
      { slug: "romeinen", reason: "Written from Corinth, with the same picture of one body and many parts." },
    ],
  },
  {
    slug: "2-corinthiers",
    aboutAnswer:
      "2 Corinthians is about Paul's ministry at a time of tension with the church in Corinth. He defends his apostleship not with impressive achievements but with his sufferings, speaks about reconciliation in Christ, and calls for generosity toward the poor in Jerusalem.",
    author: {
      answer:
        "Paul, with Timothy as co-sender. That Paul is the writer is hardly doubted; this letter is in fact among his most personal.",
      detail:
        "The letter reveals a turbulent backstory. After 1 Corinthians Paul made a painful interim visit (2:1) and wrote a letter with many tears (2:4). Titus later brought good news about the church (7:6-7). Because the tone changes sharply after chapter 9, some interpreters think chapters 10-13 were originally a separate letter. Others explain the shift by fresh news or by the different groups in the church.",
    },
    date: {
      answer:
        "Probably in AD 55-56, from Macedonia, a few months after 1 Corinthians and shortly before Paul's last visit to Corinth.",
      detail:
        "Paul had been through a hard time in Asia, in which he despaired even of life (1:8). In Troas he found no rest because Titus wasn't there, and only in Macedonia did he hear that the church was turning back to him (2:12-13; 7:5-7). Meanwhile traveling teachers had arrived in Corinth who appealed to their Jewish background, their eloquence, and their letters of recommendation (3:1; 11:22). Against that background Paul writes this letter.",
    },
    structure: [
      {
        range: "1-7",
        chapter: 1,
        title: "Ministry and reconciliation",
        text: "Paul explains why he changed his travel plans and calls them to forgive the man who had earlier caused grief. Then he describes the ministry of the new covenant, more glorious than that of Moses. He speaks about longing for the heavenly dwelling, about the love of Christ that compels him, and about God who reconciled the world to himself. Chapter 7 ends with joy over the church's repentance.",
      },
      {
        range: "8-9",
        chapter: 8,
        title: "The collection",
        text: "The churches in Macedonia gave generously out of deep poverty, even beyond their means. Paul holds them up as an example and points to Christ, who for our sake became poor, though he was rich. He sends Titus and two brothers ahead to get the gift ready, so that everything is done honorably. Whoever sows sparingly will also reap sparingly, and God loves a cheerful giver.",
      },
      {
        range: "10-13",
        chapter: 10,
        title: "Defense",
        text: "The tone turns sharp. Over against teachers who pride themselves on their background and eloquence, Paul lists what he has suffered for Christ. He also tells of being caught up to the third heaven, but prefers to boast in his weaknesses. The letter ends with a warning ahead of his coming third visit and with the blessing of the grace, love, and fellowship of the triune God.",
      },
    ],
    themes: [
      {
        title: "Power in weakness",
        text: "Paul's opponents try to impress; Paul points to his weakness. God's power is perfected in weakness (12:9), and that's why he can say that when he is weak, then he is strong (12:10). The treasure of the gospel is kept in jars of clay, to show that the power is from God and not from us (4:7).",
      },
      {
        title: "Reconciliation",
        text: "“God was reconciling the world to Himself in Christ” (5:19). Anyone who is in Christ is a new creation (5:17), and the apostles are ambassadors who implore: “Be reconciled to God” (5:20). The ground for this is in 5:21: “God made Him who knew no sin to be sin on our behalf.”",
      },
      {
        title: "Comfort in suffering",
        text: "The letter opens with God as the Father of compassion and the God of all comfort, who comforts us in all our troubles (1:3-4). Those who have been comforted can comfort others. The suffering Paul describes is no disgrace but part of his ministry, and the prospect of glory makes the affliction light (4:17).",
      },
    ],
    passages: [
      {
        ref: "2 Corinthians 4",
        chapter: 4,
        title: "Treasure in jars of clay",
        text: "Hard pressed on all sides, but not crushed; perplexed, but not in despair: the power is from God.",
      },
      {
        ref: "2 Corinthians 5",
        chapter: 5,
        title: "A new creation",
        text: "The old has passed away: the heart of Paul's message about reconciliation with God.",
      },
      {
        ref: "2 Corinthians 8-9",
        chapter: 8,
        title: "The cheerful giver",
        text: "The example of Christ who became poor, and the promise that God is able to make all grace overflow.",
      },
      {
        ref: "2 Corinthians 11",
        chapter: 11,
        title: "Paul's list of sufferings",
        text: "Imprisonments, floggings, a stoning, and shipwrecks: the boast of an apostle who lists his weaknesses.",
      },
      {
        ref: "2 Corinthians 12",
        chapter: 12,
        title: "The thorn in the flesh",
        text: "Three times Paul prays to be delivered, and the answer is that God's grace is sufficient.",
      },
    ],
    inScripture: [
      "In chapter 3 Paul sets the new covenant beside the covenant at Sinai. He has in mind Moses, whose face shone and who wore a veil (Exodus 34:29-35), and the promise of Jeremiah 31 and Ezekiel 36 that God would write his law on the heart. For the collection he quotes the manna from Exodus 16: whoever gathered much did not have too much (8:15).",
      "The letter shows what following the crucified Christ means for a servant of the gospel. Reading Acts 18-20 shows you the outward travel route; here you read what was going on inside. The blessing at the end is one of the clearest places where Father, Son, and Holy Spirit are named together.",
    ],
    readingTip:
      "First read 1 Corinthians and Acts 18-20; then you'll understand the tension that comes through in this letter. Then read 2 Corinthians as a personal letter, paying attention to the emotions: joy, concern, irony, and tenderness alternate. Take chapters 10-13 separately and notice how Paul has to boast against his will.",
    related: [
      { slug: "1-corinthiers", reason: "The earlier letter to the same church, with the problems this letter builds on." },
      { slug: "exodus", reason: "Moses with the shining face and the veil, which chapter 3 looks back on." },
      { slug: "filippenzen", reason: "Another personal letter about joy and strength in the middle of suffering." },
    ],
  },
  {
    slug: "galaten",
    aboutAnswer:
      "Galatians is about the question of whether Gentile Christians must keep the law of Moses to belong to God's people. Paul answers fiercely that a person is justified only through faith in Christ, and that this freedom shows itself in love and a life led by the Spirit.",
    author: {
      answer:
        "Paul. He names himself as sender and tells at length about his own calling; his authorship is almost universally accepted.",
      detail:
        "The letter comes from Paul and all the brothers who were with him (1:2), and is addressed to the churches in Galatia. At the end Paul takes up the pen himself (6:11). He reminds his readers how he came to them while he was ill, and how warmly they received him then, as an angel of God (4:13-14). That personal bond makes his disappointment over their turnaround all the greater.",
    },
    date: {
      answer:
        "Probably between AD 48 and 55. Those who think of the churches in southern Galatia often date the letter around AD 48-49, before the council in Jerusalem; those who think of northern Galatia arrive at the mid-fifties.",
      detail:
        "Galatia was a Roman province in present-day Turkey. On the southern view the cities are Pisidian Antioch, Iconium, Lystra, and Derbe, where Paul and Barnabas founded churches on the first missionary journey (Acts 13-14). Soon after Paul left, teachers arrived who said that Gentile believers had to be circumcised and keep the law. That put on the table the question of who actually belongs to God's people, and on what basis.",
    },
    structure: [
      {
        range: "1-2",
        chapter: 1,
        title: "No other gospel",
        text: "Paul pronounces a curse on anyone who brings a different gospel, even if it were an angel from heaven. He shows that he did not receive his gospel from people but by revelation of Jesus Christ. The apostles in Jerusalem recognized his calling, and when Peter in Antioch nevertheless drew back from eating with Gentiles, Paul openly confronted him about it.",
      },
      {
        range: "3-4",
        chapter: 3,
        title: "Faith and law",
        text: "Did the Galatians receive the Spirit by works of the law or by hearing with faith? Paul points to Abraham, whose faith was credited to him as righteousness, and to Christ, who bore the curse of the law by hanging on a tree. The law came four hundred thirty years later and cannot cancel the promise. Whoever believes is no longer a slave but a son and heir.",
      },
      {
        range: "5-6",
        chapter: 5,
        title: "Freedom",
        text: "Christ has set us free, and so the Galatians must not let themselves be put under a yoke of slavery again. Freedom, however, is no license for the flesh: those who live by the Spirit must also walk by the Spirit. Paul calls them to gently restore anyone who stumbles and to do good to all, especially to the family of faith. He closes by boasting in the cross alone.",
      },
    ],
    themes: [
      {
        title: "Justification by faith alone",
        text: "The core is in 2:16: a person is not justified by doing what the law asks, but by believing in Jesus Christ. Paul considers this so essential that he confronts even Peter about it. Whoever adds something to Christ as a condition, he says, sets aside grace (2:21; 5:4).",
      },
      {
        title: "Sons and heirs",
        text: "When the fullness of time had come, God sent his Son, born of a woman, to give us adoption as sons (4:4-5). The Spirit cries out in our hearts: Abba, Father. So everyone who believes belongs to Abraham's offspring, with no distinction between Jew and Greek, slave and free, male and female (3:28-29).",
      },
      {
        title: "The fruit of the Spirit",
        text: "Freedom in Christ leads not to loose living but to a new life. Paul sets the works of the flesh, such as discord, envy, and drunkenness, over against the ninefold fruit of the Spirit: love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control (5:22-23). The whole law is fulfilled in the command to love your neighbor as yourself (5:14).",
      },
    ],
    passages: [
      {
        ref: "Galatians 1",
        chapter: 1,
        title: "No other gospel",
        text: "An unusually sharp opening: whoever preaches a gospel other than the gospel of Christ is under a curse.",
      },
      {
        ref: "Galatians 2",
        chapter: 2,
        title: "Crucified with Christ",
        text: "Paul confronts Peter in Antioch and writes: “I no longer live, but Christ lives in me” (2:20).",
      },
      {
        ref: "Galatians 3",
        chapter: 3,
        title: "Abraham and the promise",
        text: "The righteous will live by faith, and the law was a guardian to lead us to Christ.",
      },
      {
        ref: "Galatians 4",
        chapter: 4,
        title: "Hagar and Sarah",
        text: "A figurative picture of two women and two covenants: the slave woman and the free woman, Sinai and the Jerusalem above.",
      },
      {
        ref: "Galatians 5",
        chapter: 5,
        title: "Stand firm in freedom",
        text: "Walk by the Spirit: the fruit against which there is no law, over against the works of the flesh.",
      },
      {
        ref: "Galatians 6",
        chapter: 6,
        title: "Carrying each other's burdens",
        text: "In this way you will fulfill the law of Christ; and whatever a person sows, that they will reap.",
      },
    ],
    inScripture: [
      "Galatians leans heavily on Genesis. Paul quotes the promise to Abraham that all nations would be blessed through him (3:8), points to his faith from Genesis 15:6, and uses the story of Hagar and Sarah from Genesis 16 and 21. From Habakkuk 2:4 he takes that the righteous will live by faith, and from Deuteronomy 21:23 the curse on whoever hangs on a tree.",
      "Romans later works out the same subject more calmly and at greater length, and Acts 15 shows how the church as a whole answered the question of circumcision. In the Reformation Galatians was one of Luther's favorite letters; he wrote a famous commentary on it.",
    ],
    readingTip:
      "Read Galatians in one sitting; the letter seems written in a single breath. Notice Paul's emotions: astonishment, anger, concern, and tenderness, like that of a mother in the pains of childbirth (4:19). Then read Acts 15 and compare how the question of circumcision is discussed there. Go through chapter 3 slowly, with Genesis 12 and 15 beside it.",
    related: [
      { slug: "romeinen", reason: "The same gospel of justification by faith, worked out more calmly and broadly." },
      { slug: "handelingen", reason: "Chapters 13-15: the churches in Galatia and the council about circumcision." },
      { slug: "genesis", reason: "Abraham, the promise, Hagar and Sarah: the material of Paul's argument." },
    ],
  },
];
