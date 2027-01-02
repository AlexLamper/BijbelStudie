import type { BookDetail } from "../../../content/bibleBooks/types";

/** Efeziërs t/m Filémon. Page-only content, see BookDetail in ../types. */
export const DETAIL_EFEZIERS_FILEMON: BookDetail[] = [
  {
    slug: "efeziers",
    aboutAnswer:
      "Ephesians is about what God has done in Christ for his church and how to live from that. The letter describes grace, election, and the unity of Jews and Gentiles in one body, and works this out in church, marriage, family, and work.",
    author: {
      answer:
        "The letter names Paul as its writer (1:1; 3:1). The church accepted this from the second century on, but since the nineteenth century many scholars have held that a disciple wrote it in Paul's name.",
      detail:
        "Those who doubt Paul point to the long, solemn sentences and the close kinship with Colossians. Those who hold to Paul, as orthodox Protestant interpreters generally do, point out that the letter emphatically presents itself as a letter from the imprisoned apostle and that Tychicus is named as its bearer (6:21-22), just as in Colossians 4:7. A different subject and a different situation, they say, explain the differences in style.",
    },
    date: {
      answer:
        "If Paul is the writer, he wrote Ephesians during an imprisonment, probably in Rome around AD 60-62, in the same period as Colossians and Philemon.",
      detail:
        "Paul had worked in Ephesus for about three years (Acts 20:31), the great port city in Asia with the famous temple of Artemis. A number of ancient manuscripts lack the words “in Ephesus” in 1:1, and the letter has almost no personal greetings. So many interpreters think of a circular letter for several churches in the province. The readers were largely converted Gentiles, who had to learn that they belonged fully to God's people.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "What God has done",
        text: "After the greeting, 1:3-14 is one long song of praise: the Father chooses, the Son redeems, the Spirit seals. Paul prays that the readers may see how great their hope is. Chapter 2 describes the passage from death to life, and how Gentiles who were once strangers are now fellow citizens. In chapter 3 Paul explains his own calling and prays that they may know the love of Christ.",
      },
      {
        range: "4-5",
        chapter: 4,
        title: "How you then live",
        text: "One body, one Spirit, one Lord, one faith: the gifts the ascended Christ gave serve to build up the church to maturity. Then comes putting off the old self and putting on the new, very concretely: no lying, no stealing, no bitter word. Chapter 5 calls them to walk as children of light and portrays marriage as a picture of Christ and his church.",
      },
      {
        range: "6",
        chapter: 6,
        title: "The struggle",
        text: "The household rules continue: children and parents, slaves and masters, each time with an eye to the Lord who stands above both. Then Paul widens the view. The real struggle is not against flesh and blood but against spiritual powers. For that the full armor of God is needed, from the belt of truth to the sword of the Spirit, and prayer at every moment.",
      },
    ],
    themes: [
      {
        title: "Grace alone",
        text: "Chapter 2 is one of the clearest summaries of the gospel: dead in sins, made alive with Christ, saved by grace through faith and not by works (2:1-9). Good works are not a condition but the goal for which God created us in Christ (2:10).",
      },
      {
        title: "The church as one body",
        text: "Christ is the head, the church his body (1:22-23). Jews and Gentiles together have become one new man and are being built into a temple where God lives by his Spirit (2:19-22). That unity is given, but must also be preserved with diligence (4:3).",
      },
      {
        title: "The walk of the new self",
        text: "The word “walk” keeps coming back: once following the ways of this world (2:2), now worthy of the calling (4:1), in love (5:2), and as children of light (5:8). Faith becomes visible in speaking, working, marriage, and family.",
      },
    ],
    passages: [
      {
        ref: "Ephesians 1:3-14",
        chapter: 1,
        title: "The great song of praise",
        text: "In Greek one continuous sentence about election, redemption, and sealing with the Holy Spirit, to the praise of God's glory.",
      },
      {
        ref: "Ephesians 2:8-10",
        chapter: 2,
        title: "Saved by grace",
        text: "Saved through faith, as a gift of God, and created for good works that God prepared in advance.",
      },
      {
        ref: "Ephesians 2:11-22",
        chapter: 2,
        title: "The dividing wall torn down",
        text: "Christ is our peace: Jews and Gentiles together have access to the Father by one Spirit.",
      },
      {
        ref: "Ephesians 3:14-21",
        chapter: 3,
        title: "Prayer for Christ's love",
        text: "Paul bows his knees and prays that the readers may grasp the breadth, length, height, and depth of Christ's love.",
      },
      {
        ref: "Ephesians 5:22-33",
        chapter: 5,
        title: "Husband and wife",
        text: "Marriage as a picture of Christ and the church, with self-giving love as the measure.",
      },
      {
        ref: "Ephesians 6:10-20",
        chapter: 6,
        title: "The armor of God",
        text: "Standing firm in the spiritual struggle, with truth, righteousness, faith, salvation, the Word, and prayer.",
      },
    ],
    inScripture: [
      "Acts 19 and 20 tell how the church in Ephesus came into being and how Paul said farewell to its elders at Miletus. Ephesians stands very close to Colossians: many subjects and even phrases appear in both letters. Paul reads the Old Testament along the way: Psalm 68 about the ascended King who gives gifts (4:8), marriage from Genesis 2:24 (5:31), and the command to honor father and mother (6:2).",
      "Christ stands at the center. God raised him from the dead and set him above all rule and authority (1:20-21), in him all things are brought together (1:10), and through the cross he has made peace between God and people and among people themselves (2:14-16). The letter turns that confession into a song of praise.",
    ],
    readingTip:
      "Read Ephesians through in one sitting first; that takes about twenty minutes. Then mark the two prayers (1:15-23 and 3:14-21) and the hinge at 4:1. In the second half, watch for the word “walk,” and read the armor of chapter 6 as the close of the whole letter: it is a call to the church as a whole, not to a lone fighter.",
    related: [
      { slug: "colossenzen", reason: "The sister letter from the same imprisonment, with many of the same subjects worked out more briefly." },
      { slug: "romeinen", reason: "Grace, faith, and Jews and Gentiles together, argued in detail." },
      { slug: "handelingen", reason: "Chapters 19 and 20 tell how the church in Ephesus came into being." },
    ],
  },
  {
    slug: "filippenzen",
    aboutAnswer:
      "Philippians is a thank-you letter from Paul in prison to the church in Philippi. It is about joy in Christ, about unity after the example of Christ's humbling of himself, and about contentment in every circumstance.",
    author: {
      answer:
        "Paul, together with Timothy, who is named in the greeting (1:1). That Paul wrote this letter is almost universally accepted, by critical scholars too.",
      detail:
        "The letter is full of personal details: his chains, which became known throughout the whole palace guard (1:13), the gift Epaphroditus brought and his serious illness (2:25-30), the greetings from those “from the household of Caesar” (4:22). Some interpreters wonder whether Philippians was put together from several short letters, because of the sudden change of tone at 3:2. Others simply see in it a lively letter writer. It makes little difference for interpreting it.",
    },
    date: {
      answer:
        "Probably during Paul's imprisonment in Rome, around AD 60-62. Some interpreters think of an earlier imprisonment in Ephesus, in the mid-fifties.",
      detail:
        "Philippi was a Roman colony in Macedonia, inhabited by veterans and their descendants and proud of its Roman citizenship. It was the first church Paul founded in Europe (Acts 16). From the beginning it supported him with gifts, the only church to do so at that time (4:15-16). When they heard that he was in prison, they sent Epaphroditus with help. This letter went back home with him.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Imprisoned and joyful",
        text: "Paul thanks God at every thought of the Philippians and prays that their love may abound in knowledge and depth of insight. Then he tells how his imprisonment has actually advanced the gospel: his guards hear about it and other brothers preach more boldly. Whether he lives or dies, Christ will be honored. Meanwhile the church is to stand united, without being frightened by opponents.",
      },
      {
        range: "2",
        chapter: 2,
        title: "The same mindset",
        text: "Unity calls for humility: considering others more important than yourself. For this Paul points to Christ, who humbled himself to death on a cross and was highly exalted by God. Then comes the charge to work out their own salvation with fear and trembling, because it is God who works in them to will and to act. Timothy and Epaphroditus come forward as living examples of people who don't seek their own interests.",
      },
      {
        range: "3",
        chapter: 3,
        title: "All things loss",
        text: "With a sharp warning against those who want to impose circumcision, Paul lines up his own past: birth, tribe, zeal for the law, and blamelessness. It is all loss compared with knowing Christ and the righteousness that comes from God through faith. He has not yet reached the goal, but presses on toward it. Those who are citizens of heaven await the Savior, who will also transform the body.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Peace and contentment",
        text: "Two women who labored with Paul in the gospel are urged to agree with each other. Then come short instructions: rejoice in the Lord, be anxious for nothing, present your requests to God with thanksgiving. Paul thanks them for the gift but shows that he doesn't depend on it: he can handle want and plenty through Christ, who gives him strength.",
      },
    ],
    themes: [
      {
        title: "Joy in the Lord",
        text: "Joy in this letter is not a mood that depends on circumstances. Paul is joyful in prison because Christ is being proclaimed (1:18), and calls the church to rejoice in the Lord always (4:4). The source lies not in themselves but in Christ.",
      },
      {
        title: "The example of Christ",
        text: "The humbling and exaltation of Christ in 2:5-11 is the heart of the letter. Paul uses it as the standard for life together: not seeking your own honor but the interests of others. Timothy, Epaphroditus, and Paul himself are portrayed as followers of that pattern (3:17).",
      },
      {
        title: "Righteousness by faith",
        text: "Chapter 3 holds Paul's personal testimony about justification: not his own righteousness from the law, but the righteousness from God through faith in Christ (3:9). Whoever knows that reckons everything differently: what first seemed gain turns out to be loss (3:7-8).",
      },
    ],
    passages: [
      {
        ref: "Philippians 1:21",
        chapter: 1,
        title: "To live is Christ",
        text: "“For to me, to live is Christ, and to die is gain.” Paul weighs living and dying against each other.",
      },
      {
        ref: "Philippians 2:5-11",
        chapter: 2,
        title: "The Christ hymn",
        text: "Christ humbles himself to death on a cross, and God gives him the name above every name.",
      },
      {
        ref: "Philippians 3:7-14",
        chapter: 3,
        title: "Pressing on toward the goal",
        text: "Counting all things loss to know Christ, forgetting what is behind and reaching for what is ahead.",
      },
      {
        ref: "Philippians 4:4-7",
        chapter: 4,
        title: "Rejoice in the Lord",
        text: "No anxiety, but prayer with thanksgiving, and the peace of God that surpasses all understanding.",
      },
      {
        ref: "Philippians 4:11-13",
        chapter: 4,
        title: "The secret of contentment",
        text: "Being content in want and in plenty: able to do all things through Christ, who gives strength.",
      },
    ],
    inScripture: [
      "Acts 16 tells how the church in Philippi began: at a place of prayer by the river, with a seller of purple from Thyatira and a jailer who asked in the middle of the night what he must do to be saved. That Paul and Silas sat there with their feet in the stocks and still sang hymns to God colors the joy of this later letter.",
      "The hymn of chapter 2 reaches back to Isaiah 45:23, where the LORD says that every knee will bow before him. Paul applies this to Jesus and so confesses him as the Lord who is God himself. Compare also 2 Corinthians 8:9 about Christ, who became poor to make us rich.",
    ],
    readingTip:
      "You can read Philippians in fifteen minutes. On a second reading, note every time joy or rejoicing appears, and write down next to it what Paul is glad about. Then read 2:5-11 in its context, with 2:1-4 before it: you'll see that the hymn is meant to change how you treat fellow believers.",
    related: [
      { slug: "handelingen", reason: "Chapter 16 tells how the church in Philippi came into being, with Lydia and the jailer." },
      { slug: "colossenzen", reason: "Also a prison letter, with a song of praise to the greatness of Christ." },
      { slug: "2-corinthiers", reason: "Paul on giving, weakness and strength, and the generous churches in Macedonia." },
    ],
  },
  {
    slug: "colossenzen",
    aboutAnswer:
      "Colossians is about the fullness of Christ. Paul writes against a teaching that wanted to supplement faith with rules, festivals, and angel worship, and shows that whoever has Christ lacks nothing. Then he describes how the new self lives.",
    author: {
      answer:
        "The letter names Paul and Timothy as senders (1:1). The church has always recognized Paul as the writer; some modern scholarship thinks of a disciple who wrote after his death.",
      detail:
        "Doubt arises mainly from the style and from the highly developed teaching about Christ and the church. At the same time the letter is closely connected with Philemon: the same people send greetings, among them Onesimus, Archippus, Epaphras, Mark, Luke, and Demas (4:9-17; Philemon 1:2, 23-24). Many interpreters, orthodox Protestants in particular, see in this a strong indication that Paul wrote both letters in the same situation. At the end he adds the greeting in his own hand (4:18).",
    },
    date: {
      answer:
        "If Paul is the writer, the letter was written during his imprisonment, probably in Rome around AD 60-62. Those who think of a disciple usually place it in the seventies or eighties.",
      detail:
        "Colossae was a small town in the Lycus valley, in present-day Turkey, close to Laodicea and Hierapolis. Paul had not been there himself (2:1). The church had heard the gospel from Epaphras (1:7), presumably at the time Paul was working for a long period in Ephesus. Epaphras reported to Paul, including about a teaching that impressed people with visions, strict rules, and reverence for angels. Tychicus and Onesimus delivered the letter (4:7-9).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "The greatness of Christ",
        text: "Paul gives thanks for the faith, love, and hope of the church, and prays for knowledge of God's will and for strength to endure all things. Then comes the song of praise to Christ as Creator, Sustainer, and Head of the church, who made peace through the blood of his cross. Paul ends with his own task: making known the mystery, Christ in you, the hope of glory.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Against the false teaching",
        text: "Paul warns against philosophy and empty deception based on human tradition. In Christ all the fullness of the Deity dwells in bodily form, and in him believers are made complete: circumcised, buried, and raised. The record of debt that stood against them has been nailed to the cross. So no one needs to let themselves be judged over food, drink, or festivals; such rules have an appearance of wisdom but don't help against the flesh.",
      },
      {
        range: "3",
        chapter: 3,
        title: "The new self",
        text: "Whoever has been raised with Christ seeks the things above. That has consequences: putting to death earthly desires, putting off anger and lying, and putting on compassion, kindness, humility, and a forgiving spirit. In the church the distinction between Greek and Jew, slave and free, no longer counts. The chapter ends with family and work, where everything may be done in the name of the Lord Jesus.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Conclusion",
        text: "Paul asks for prayer for an open door for the Word, and for wise dealings with outsiders: speech that is always gracious, seasoned with salt. Then follows a long line of names, from Tychicus and Onesimus to Epaphras, who is always wrestling in his prayers for the church. The letter is also to be read in Laodicea.",
      },
    ],
    themes: [
      {
        title: "Christ is enough",
        text: "The core of the letter is in 2:9-10: in Christ all the fullness of the Deity dwells in bodily form, and in him believers are made complete. Whoever looks for more in extra rules, experiences, or go-betweens has, according to Paul, lost connection to the head (2:19).",
      },
      {
        title: "Christ above all powers",
        text: "The song of praise in 1:15-20 says that all things were created through Christ, including thrones, dominions, rulers, and authorities. So the spiritual powers people in Colossae speculated about also stand under him. On the cross he disarmed them and made a public spectacle of them (2:15).",
      },
      {
        title: "Living from the resurrection",
        text: "Chapter 3 begins with a condition: since you have been raised with Christ. The new life is not self-improvement but the working out of what is already true. The believer's life is hidden with Christ in God (3:3), and that shapes how they speak, forgive, and work.",
      },
    ],
    passages: [
      {
        ref: "Colossians 1:15-20",
        chapter: 1,
        title: "The song of praise to Christ",
        text: "Christ as the image of God, Creator, and Head of the church, who made peace through the blood of his cross.",
      },
      {
        ref: "Colossians 1:27",
        chapter: 1,
        title: "Christ in you",
        text: "The mystery that was hidden for ages and is now made known among the Gentiles: Christ in you, the hope of glory.",
      },
      {
        ref: "Colossians 2:13-15",
        chapter: 2,
        title: "The debt nailed to the cross",
        text: "The debt has been canceled and nailed to the cross, and the powers have been publicly put to shame.",
      },
      {
        ref: "Colossians 3:1-4",
        chapter: 3,
        title: "Seek the things above",
        text: "Raised with Christ, life hidden in God, waiting for the day he appears.",
      },
      {
        ref: "Colossians 3:12-17",
        chapter: 3,
        title: "The new clothes",
        text: "Putting on compassion, humility, and forgiveness, with love as the bond that completes it all and thankfulness in everything.",
      },
    ],
    inScripture: [
      "Colossians belongs to the prison letters, together with Ephesians, Philippians, and Philemon. With Ephesians it shares many subjects and the household rules for husband and wife, children and parents, slaves and masters; with Philemon the names in the greetings. Laodicea, the neighboring city named in 4:16, later gets its own message in Revelation 3:14-22.",
      "The song of praise in 1:15-20 stands beside John 1:1-3 and Hebrews 1:2-3 as testimony that the Son through whom all things were created is also the one through whom all things are reconciled. The battle against rules about food and Sabbaths recalls Galatians; according to 2:17 those things were a shadow of what was to come, but the substance belongs to Christ.",
    ],
    readingTip:
      "Read the song of praise in 1:15-20 slowly and write down everything it says about Christ; you'll end up with more than ten statements. Then read chapter 2 with that list beside it, and ask of every rule of the false teaching what the song already says about it. Then read chapters 3 and 4 as the answer to how that faith becomes visible at home and at work.",
    related: [
      { slug: "efeziers", reason: "The sister letter: many of the same subjects, worked out more broadly around the church as a body." },
      { slug: "filemon", reason: "The personal note that went to the same city with the same messengers." },
      { slug: "hebreeen", reason: "Also a letter showing that Christ stands above angels and shadows." },
    ],
  },
  {
    slug: "1-thessalonicenzen",
    aboutAnswer:
      "1 Thessalonians is a letter from Paul to a young church under pressure. He thanks God for their faith, accounts for his own conduct, calls them to a holy life, and comforts them with the return of Christ, also with a view to those who have already died.",
    author: {
      answer:
        "Paul, together with Silvanus and Timothy, who are named in the greeting (1:1). Almost all interpreters, critical ones too, regard this as a genuine letter of Paul.",
      detail:
        "Silvanus is the Silas of Acts, who traveled with Paul through Macedonia. The plural “we” runs through the whole letter, though in a few places Paul clearly speaks for himself (2:18; 3:5). At the end he solemnly charges the readers to have the letter read to all the brothers (5:27): an early sign that such letters were read aloud in the gathering, alongside the Scriptures of the Old Testament.",
    },
    date: {
      answer:
        "Around AD 50-51, from Corinth, during Paul's second missionary journey. That makes it one of the oldest writings in the New Testament.",
      detail:
        "Thessalonica was the capital of the province of Macedonia, a busy port city on the Via Egnatia. According to Acts 17 Paul spoke in the synagogue there on three Sabbaths; then unrest broke out and he had to leave by night. The new believers, largely converted Gentiles (1:9), were left behind facing opposition from their fellow citizens. From Athens Paul sent Timothy back to see how they were doing (3:1-2). Timothy's good report is the direct reason for this letter.",
    },
    structure: [
      {
        range: "1-3",
        chapter: 1,
        title: "Looking back",
        text: "Paul thanks God for their work of faith, their labor of love, and the endurance of their hope. Their conversion has become known all over Macedonia and Achaia. He reminds them of how he behaved: without flattery or greed, caring like a nursing mother for her children. When he couldn't come himself, he sent Timothy, whose news about their faith and love gave him fresh courage.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Holy living and the dead",
        text: "Now comes instruction. God's will is their sanctification: sexual purity, not wronging anyone, and brotherly love that shows itself in a quiet life and working with their own hands. Then the question that troubled the church. Those who have fallen asleep in Jesus are not forgotten: when the Lord comes they will rise first, and together with the living they will be caught up to be with the Lord forever.",
      },
      {
        range: "5",
        chapter: 5,
        title: "Stay watchful",
        text: "About times and seasons Paul doesn't need to write: the day of the Lord comes unexpectedly. But the believers are children of light and won't be taken by surprise. They are sober, with the breastplate of faith and love and the helmet of the hope of salvation. The ending is a quick series of exhortations about leaders, the weak, prayer, and prophecy, closed with the prayer for complete sanctification.",
      },
    ],
    themes: [
      {
        title: "Faith, love, and hope",
        text: "The trio from 1:3 returns in 5:8 and carries the letter. Faith sets people to work, love to labor, and hope makes them patient. Paul praises the church not for its success but for these three in a time of affliction.",
      },
      {
        title: "The return as comfort",
        text: "Every chapter ends with a reference to the coming of Christ (1:10; 2:19; 3:13; 4:17; 5:23). That expectation is not material for speculation but for comfort and holiness: “Therefore encourage one another with these words” (4:18).",
      },
      {
        title: "An honest example",
        text: "Paul points to his own conduct: he worked night and day so as not to be a burden to anyone (2:9) and sought no praise from people. Gospel and way of life belong together. The church in turn became an example to all the believers in Macedonia and Achaia (1:7).",
      },
    ],
    passages: [
      {
        ref: "1 Thessalonians 1:9-10",
        chapter: 1,
        title: "From idols to God",
        text: "A short summary of conversion: leaving idols, serving the living God, and waiting for his Son from heaven.",
      },
      {
        ref: "1 Thessalonians 2:1-12",
        chapter: 2,
        title: "Like a nursing mother, like a father",
        text: "Paul describes his ministry in pictures of a mother's care and a father's encouragement.",
      },
      {
        ref: "1 Thessalonians 4:13-18",
        chapter: 4,
        title: "Those who have fallen asleep",
        text: "Not grieving like those who have no hope: the dead in Christ will rise first.",
      },
      {
        ref: "1 Thessalonians 5:1-11",
        chapter: 5,
        title: "Children of light",
        text: "The day comes like a thief in the night, but those who belong to the day stay awake and sober.",
      },
      {
        ref: "1 Thessalonians 5:16-18",
        chapter: 5,
        title: "Three short instructions",
        text: "Rejoice at all times, pray without ceasing, and give thanks in every circumstance: that is God's will in Christ Jesus.",
      },
    ],
    inScripture: [
      "Acts 17:1-10 tells the backstory: the preaching in the synagogue, the conversion of many God-fearing Greeks and leading women, and the riot around Jason's house. Paul's lasting concern also shows in Acts 20, where he travels through Macedonia again. The second letter to the same church follows shortly after this first one and corrects a misunderstanding about the day of the Lord.",
      "The hope of the resurrection connects with 1 Corinthians 15, where Paul works out the same subject more broadly, and with Jesus' own words about the day that comes like a thief (Matthew 24:43-44). Throughout the letter Jesus is the Son who is awaited from heaven and who delivers us from the coming wrath (1:10).",
    ],
    readingTip:
      "First read Acts 17:1-10, so that you know how briefly Paul was in Thessalonica. Then read the letter and mark in two colors what is looking back and what is instruction. At the end of each chapter, notice the reference to Christ's coming, and read 4:13-18 aloud as words of comfort, the way Paul meant them at a graveside.",
    related: [
      { slug: "2-thessalonicenzen", reason: "The second letter to the same church, with a correction about the day of the Lord." },
      { slug: "1-corinthiers", reason: "Chapter 15 works out the resurrection of the dead in detail." },
      { slug: "handelingen", reason: "Chapter 17 describes Paul's short and turbulent stay in Thessalonica." },
    ],
  },
  {
    slug: "2-thessalonicenzen",
    aboutAnswer:
      "2 Thessalonians is a short letter from Paul that encourages a persecuted church and clears up a misunderstanding. The day of the Lord has not yet arrived; first comes the rebellion. Meanwhile everyone should keep working quietly.",
    author: {
      answer:
        "The letter names Paul, Silvanus, and Timothy as senders and ends with a greeting in Paul's own hand (3:17). The church has always read it as a letter from Paul; some modern scholarship doubts this.",
      detail:
        "That doubt comes mainly from the strong similarity to the first letter, combined with a cooler tone and a different emphasis about the end times: in the first letter the day comes unexpectedly, in the second signs come before it. Those who hold to Paul point to the new question that had arisen in the meantime and to the stress on his signature, precisely because a letter in his name may have been going around (2:2). Both emphases also stand side by side in Jesus' own discourse about the end times.",
    },
    date: {
      answer:
        "If Paul is the writer, shortly after the first letter, around AD 51, still from Corinth. Those who think of a later writer place the letter toward the end of the first century.",
      detail:
        "The situation in Thessalonica had not improved. The church was enduring persecutions and afflictions (1:4), and at the same time it was being unsettled by a message that the day of the Lord had already come. Paul names three possible sources: a spirit, a spoken word, or a letter attributed to him (2:2). The results were practical: some were living idly and letting others support them. Paul writes to comfort, to correct, and to restore order.",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Endurance under persecution",
        text: "Paul thanks God that their faith is growing more and more and their love is increasing, despite all their affliction; he even boasts about it in other churches. The suffering is no sign that God has forgotten them. He will do justice when the Lord Jesus is revealed from heaven: trouble for those who trouble them, rest for those who are troubled. The chapter closes with a prayer that the name of Christ may be glorified in them.",
      },
      {
        range: "2",
        chapter: 2,
        title: "The day of the Lord",
        text: "Don't be easily unsettled, Paul writes. First the rebellion must come and the man of lawlessness be revealed, who exalts himself above everything that is called God. Something is still holding him back for now. When Christ appears, he will slay him with the breath of his mouth. Over against this stands thankfulness for God's choosing, and the call to stand firm and hold to the traditions.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Get to work",
        text: "Paul asks for prayer that the Word may spread and expresses confidence: the Lord is faithful. Then he gets specific. Some are living idly, not working, and meddling in other people's business. They are to work quietly and eat their own bread. The church must not treat them as enemies but warn them as brothers. The letter ends with a blessing of peace and Paul's own signature.",
      },
    ],
    themes: [
      {
        title: "God's righteous judgment",
        text: "Chapter 1 places the church's suffering in the light of God's justice. God sees what is happening and will repay it (1:6-7). That doesn't make the believers vengeful but steadfast: they may leave judgment to him and meanwhile remain faithful.",
      },
      {
        title: "Sober about the end times",
        text: "Paul takes the future seriously but refuses to panic. Certain things come first, God holds the timing in his hands, and evil has a limit: the man of lawlessness is destroyed by the appearing of Christ (2:8). Those who know this don't get carried away by rumors (2:2).",
      },
      {
        title: "Work as a calling",
        text: "Ordinary work is no distraction from waiting for Christ, but part of it. Paul himself worked with labor and toil, night and day (3:8), as an example. The rule of 3:10 is aimed at those who are unwilling to work, and is followed by an encouragement to everyone: “do not grow weary in well-doing” (3:13).",
      },
    ],
    passages: [
      {
        ref: "2 Thessalonians 1:6-10",
        chapter: 1,
        title: "The revelation of the Lord Jesus",
        text: "Christ appears from heaven with his powerful angels, to do justice and to be glorified in his saints.",
      },
      {
        ref: "2 Thessalonians 2:1-12",
        chapter: 2,
        title: "The man of lawlessness",
        text: "The hardest passage in the letter, about the rebellion and the adversary whom Christ will destroy at his coming.",
      },
      {
        ref: "2 Thessalonians 2:13-17",
        chapter: 2,
        title: "Chosen from the beginning",
        text: "Thanks for God's choosing them for salvation, through sanctification by the Spirit and belief in the truth, and a prayer for comfort.",
      },
      {
        ref: "2 Thessalonians 3:6-13",
        chapter: 3,
        title: "Whoever will not work",
        text: "Paul's own example and the well-known rule that anyone unwilling to work should not eat.",
      },
      {
        ref: "2 Thessalonians 3:16",
        chapter: 3,
        title: "The Lord of peace",
        text: "A closing wish for every circumstance: that the Lord of peace himself will give peace at all times and in every way.",
      },
    ],
    inScripture: [
      "The letter leans on the Old Testament. The man of lawlessness, who exalts himself above everything that is called God, recalls the king in Daniel 11:36, and the Lord who slays him with the breath of his mouth recalls Isaiah 11:4. The appearing in blazing fire (1:8) also uses Old Testament language about the day of the LORD.",
      "In the New Testament the letter stands beside Jesus' discourse on the Mount of Olives (Matthew 24) and beside what 1 John 2:18 says about the antichrist. The center remains Christ himself: the Lord who is faithful, who will strengthen the believers and guard them from the evil one (3:3).",
    ],
    readingTip:
      "First read 1 Thessalonians 4 and 5 and then this letter, so you can see which misunderstanding Paul is correcting. In chapter 2, hold on to what is clear: the day has not yet come and Christ wins. What remains obscure, such as what is still holding the adversary back, you may leave alone with humility. Read chapter 3 as the practical conclusion.",
    related: [
      { slug: "1-thessalonicenzen", reason: "The first letter to the same church, with the teaching that is clarified here." },
      { slug: "daniel", reason: "The visions of a king who exalts himself against God, which Paul reaches back to." },
      { slug: "openbaring", reason: "The great end-times prophecy of the New Testament, with the same end point: Christ wins." },
    ],
  },
  {
    slug: "1-timotheus",
    aboutAnswer:
      "1 Timothy is a letter from Paul to his coworker Timothy in Ephesus. He gives directions against false teaching and about life in the church: prayer, church officers, widows, money, and the personal godliness of a young pastor.",
    author: {
      answer:
        "According to the letter itself, Paul (1:1). The church accepted this for centuries; many modern scholars, however, think that the three pastoral letters were written later by a disciple of Paul.",
      detail:
        "The doubt rests on vocabulary, on the developed church order with overseers and deacons, and on journeys that don't fit into Acts. Defenders of Paul's authorship, including most orthodox Protestant interpreters, point out that the letter is personal, that a different subject calls for different words, and that Paul may have been released after his first imprisonment in Rome and traveled again. A secretary may also have influenced the style.",
    },
    date: {
      answer:
        "If Paul is the writer, probably between AD 62 and 65, after a first release in Rome. Those who assume a disciple date the letter to the end of the first century or later.",
      detail:
        "Paul had left Timothy in Ephesus when he himself traveled to Macedonia (1:3). Timothy came from Lystra, was the son of a Jewish mother and a Greek father (Acts 16:1), and had been traveling with Paul for years. Now he had to act on his own in a church with older members and headstrong teachers. Paul had already warned the elders of Ephesus that men would rise up from their own number and distort the truth (Acts 20:30).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Against the false teaching",
        text: "Timothy is to command certain people not to teach different doctrine. The goal of the command is love from a pure heart, a clear conscience, and a sincere faith. Paul tells his own story along with it: he was a blasphemer and persecutor but received mercy, as an example of Christ's patience for those who would believe after him. The chapter ends with the charge to fight the good fight.",
      },
      {
        range: "2-3",
        chapter: 2,
        title: "In the church",
        text: "First prayer: for all people, including kings and authorities, because God wants all people to be saved. Then come guidelines for men and women in the gathering, on which interpreters differ to this day. Chapter 3 lists the requirements for overseers and deacons, and ends with the church as the pillar and foundation of the truth and a short confession about Christ.",
      },
      {
        range: "4-5",
        chapter: 4,
        title: "Timothy himself",
        text: "Paul warns against a teaching that forbids marriage and certain foods, while everything God created is good if received with thanksgiving. Timothy is to train himself in godliness, be an example, and keep on with reading, exhorting, and teaching. Chapter 5 gives guidelines for dealing with older and younger people, the care of widows, and the honor and discipline of elders.",
      },
      {
        range: "6",
        chapter: 6,
        title: "Money and godliness",
        text: "Slaves are urged to honor their masters, so that the teaching is not slandered. Then Paul exposes those who see religion as a source of profit. Contentment is the real gain, for we brought nothing into the world and can take nothing out of it. Timothy must flee the love of money, take hold of eternal life, and guard what has been entrusted to him.",
      },
    ],
    themes: [
      {
        title: "Sound teaching",
        text: "The expression “sound teaching” (1:10) is typical of the pastoral letters. Teaching is not optional: what you believe makes you spiritually healthy or sick. That's why Timothy must contradict false teachers and watch himself and the teaching closely, for in this way he saves both himself and his hearers (4:16).",
      },
      {
        title: "God's household",
        text: "Paul writes so that Timothy will know how people should conduct themselves in the church of the living God (3:15). Prayer, office, care for widows, and respect for older people belong to the ordering of that community. Order here serves the truth and the weak, not the power of a few.",
      },
      {
        title: "One mediator",
        text: "In the middle of practical directions stands a key sentence of the New Testament: “there is one God, and there is one mediator between God and men, the man Christ Jesus, who gave Himself as a ransom for all” (2:5-6). Together with 1:15 this shows that church order rests on the gospel.",
      },
    ],
    passages: [
      {
        ref: "1 Timothy 1:15",
        chapter: 1,
        title: "A trustworthy saying",
        text: "Paul writes that Christ Jesus came into the world “to save sinners, of whom I am the worst” (1:15).",
      },
      {
        ref: "1 Timothy 2:1-6",
        chapter: 2,
        title: "Prayer for all people",
        text: "Intercession for those in authority, because God wants all people to be saved, and there is one mediator.",
      },
      {
        ref: "1 Timothy 3:1-13",
        chapter: 3,
        title: "Overseers and deacons",
        text: "A list of requirements that is mainly about character, family, and reliability, and little about talent.",
      },
      {
        ref: "1 Timothy 3:16",
        chapter: 3,
        title: "The mystery of godliness",
        text: "A short confession in six lines: he appeared in the flesh, was vindicated by the Spirit, was taken up in glory.",
      },
      {
        ref: "1 Timothy 4:12",
        chapter: 4,
        title: "Let no one despise your youth",
        text: "Timothy is to be an example in speech, conduct, love, faith, and purity.",
      },
      {
        ref: "1 Timothy 6:6-12",
        chapter: 6,
        title: "Godliness with contentment",
        text: "Contentment as gain, the warning against love of money, and the call to fight the good fight of the faith.",
      },
    ],
    inScripture: [
      "Timothy appears often in the New Testament. Acts 16 tells how Paul took him along from Lystra, and he is named as co-sender at the head of six of Paul's letters. Paul sent him to Corinth, Thessalonica, and Philippi. This letter shows how the work passes from the apostle to a next generation.",
      "Paul also uses the Old Testament. That an ox must not be muzzled while treading out grain (5:18) comes from Deuteronomy 25:4, and the rule of two or three witnesses (5:19) from Deuteronomy 19:15. In 5:18 he also cites as Scripture a saying found in Luke 10:7: “The worker is worthy of his wages.” The center remains the Christ who came into the world to save sinners.",
    ],
    readingTip:
      "Read the letter with the question of 3:15 in mind: how does a church live as God's household? Mark the short confessions (1:15; 2:5-6; 3:16) and see how they carry the practical directions. Read the debated passages about men and women in their context and alongside other texts, and compare the requirements for church officers with Titus 1.",
    related: [
      { slug: "2-timotheus", reason: "Paul's last letter to the same Timothy, written shortly before his death." },
      { slug: "titus", reason: "A related letter with the same questions about elders and sound teaching, for Crete." },
      { slug: "handelingen", reason: "Chapters 16 and 20 tell about Timothy and about the elders of Ephesus." },
    ],
  },
  {
    slug: "2-timotheus",
    aboutAnswer:
      "2 Timothy is Paul's last letter, written in prison shortly before his death. He urges Timothy not to be ashamed, to stay faithful to the gospel, to persevere in suffering, and to preach the Word.",
    author: {
      answer:
        "The letter presents itself as Paul's farewell letter (1:1; 4:6-8). The church has read it that way; as with the other pastoral letters, many modern scholars doubt that Paul wrote it.",
      detail:
        "This letter in particular is full of personal details that are hard to read as invented: the cloak left with Carpus in Troas, the books and parchments, Alexander the coppersmith, and the names of those who deserted him and those who stayed (4:9-21). That's why even some interpreters who doubt 1 Timothy and Titus consider this letter genuine. Orthodox Protestant interpreters read all three letters as writings of Paul.",
    },
    date: {
      answer:
        "Probably around AD 64-67, during Paul's second imprisonment in Rome, shortly before his death, according to tradition under Emperor Nero. Those who think of a disciple date the letter later.",
      detail:
        "The circumstances are harsher than during the imprisonment at the end of Acts, when Paul could receive visitors in a rented house (Acts 28:30). Now he is chained like a criminal (2:9), no one stood by him at his first defense (4:16), and he expects that the end is near (4:6). Since the fire of Rome in 64, Christians there had been persecuted. Timothy was presumably still in Ephesus (compare 1:18 and 4:19).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Do not be ashamed",
        text: "Paul thankfully remembers the faith that first lived in Timothy's grandmother Lois and mother Eunice. He reminds him of the gift he received and of the spirit of power, love, and self-control. No shame about the testimony, for Christ has abolished death. Over against Phygelus and Hermogenes, who turned away, stands Onesiphorus, who diligently searched for Paul in Rome.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Persevere",
        text: "What Timothy has heard from Paul he must entrust to faithful men who can also teach others. He must suffer like a soldier, compete according to the rules like an athlete, and work patiently like a farmer, and remember that Jesus Christ was raised from the dead. The chapter contains a trustworthy saying about dying and living with Christ, and warns against quarreling about words and godless chatter.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Hard times",
        text: "In the last days people will be lovers of themselves, having a form of godliness but denying its power. Over against them Paul sets his own way: teaching, conduct, patience, and persecutions in Antioch, Iconium, and Lystra. Timothy must continue in what he has known since childhood: the sacred writings, which can make one wise for salvation through faith in Christ Jesus.",
      },
      {
        range: "4",
        chapter: 4,
        title: "Last charge",
        text: "With a solemn charge Paul calls Timothy to preach the Word, in season and out of season, even when people will no longer put up with sound teaching. Paul himself is already being poured out like a drink offering, but the crown of righteousness is waiting for him. The letter ends with travel plans, warnings, and greetings, and with the certainty that the Lord will bring him safely into his heavenly kingdom.",
      },
    ],
    themes: [
      {
        title: "Guarding the treasure",
        text: "Paul speaks about the good treasure that Timothy must guard with the help of the Holy Spirit (1:14): the gospel as it was handed down to him. That treasure must be passed on to faithful people (2:2). So a chain of generations comes into being, from Paul through Timothy to others, down to today.",
      },
      {
        title: "Suffering for the gospel",
        text: "Suffering sounds through the whole letter. Paul suffers himself (1:12; 2:9) and asks Timothy to share in the hardship (2:3). “All who desire to live godly lives in Christ Jesus will be persecuted” (3:12). Here suffering is no sign of failure but the ordinary road of those who follow Christ.",
      },
      {
        title: "God-breathed Scripture",
        text: "In 3:15-17 Paul lays the foundation under everything. Scripture comes from God and makes one wise for salvation through faith in Christ. It serves to teach and to correct, so that the man of God is equipped for every good work. What Timothy is to preach, then, is not his own opinion.",
      },
    ],
    passages: [
      {
        ref: "2 Timothy 1:7",
        chapter: 1,
        title: "Not a spirit of fear",
        text: "God did not give a spirit of fear, but of power, love, and self-control: encouragement for a timid coworker.",
      },
      {
        ref: "2 Timothy 2:1-7",
        chapter: 2,
        title: "Three pictures of endurance",
        text: "The soldier who wants to please his commanding officer, the athlete who competes according to the rules, the farmer who works first and then harvests.",
      },
      {
        ref: "2 Timothy 2:15",
        chapter: 2,
        title: "Handling the word accurately",
        text: "A workman with no reason to be ashamed, who explains the word of truth purely and carefully.",
      },
      {
        ref: "2 Timothy 3:14-17",
        chapter: 3,
        title: "The Scriptures from childhood",
        text: "What Timothy learned from an early age is God's own word and makes one wise for salvation through faith in Christ.",
      },
      {
        ref: "2 Timothy 4:6-8",
        chapter: 4,
        title: "The good fight fought",
        text: "Paul looks back on his life and ahead to the crown that the Lord will give him, and all who love his appearing.",
      },
      {
        ref: "2 Timothy 4:16-18",
        chapter: 4,
        title: "Deserted but not alone",
        text: "Everyone left Paul in the lurch at his defense, but the Lord stood by him and strengthened him.",
      },
    ],
    inScripture: [
      "Whoever reads 2 Timothy hears the echo of Paul's farewell speech to the elders of Ephesus (Acts 20:17-38): there too he looks back on his course, warns against wolves, and hands over the church. It is Paul's last voice in the New Testament, and many people from Acts and the letters pass by one more time, such as Luke, Mark, Tychicus, and Erastus.",
      "This last testament connects with other farewell words in Scripture, such as those of Moses to Joshua and of David to Solomon: be strong and hold fast to the word of God. The foundation is Jesus Christ, descended from David, raised from the dead (2:8), who has abolished death and brought life and immortality to light (1:10).",
    ],
    readingTip:
      "Read this letter as a personal letter from an old teacher to his pupil, not as a handbook. Start with 4:6-22, so you know the situation in which everything was written, and then read from the beginning. Watch for every time Paul says “remember” or “continue,” and for the names: who left him, and who stayed faithful?",
    related: [
      { slug: "1-timotheus", reason: "The earlier letter to Timothy, about order in the church of Ephesus." },
      { slug: "handelingen", reason: "Chapter 20 contains Paul's farewell to the elders of Ephesus." },
      { slug: "filippenzen", reason: "Also from prison, with Paul weighing living against dying." },
    ],
  },
  {
    slug: "titus",
    aboutAnswer:
      "Titus is a short letter from Paul to his coworker on Crete. It is about appointing elders, resisting false teachers, and a life that fits sound teaching, grounded in the grace of God that has appeared in Christ.",
    author: {
      answer:
        "According to the letter, Paul, who calls himself “a servant of God and an apostle of Jesus Christ” (1:1). As with 1 and 2 Timothy, many modern scholars doubt this and think of a later disciple.",
      detail:
        "The arguments are largely the same as for the other pastoral letters: vocabulary, church order, and journeys that fall outside Acts. Acts mentions no church planting on Crete; Paul only sailed past it as a prisoner on the way to Rome (Acts 27:7-13). Those who hold to Paul assume a missionary journey after his release. We know Titus himself from Galatians 2 and 2 Corinthians as a reliable coworker and an uncircumcised Greek.",
    },
    date: {
      answer:
        "If Paul is the writer, probably between AD 62 and 66, after his first imprisonment in Rome and around the same time as 1 Timothy. A later writer also means a later date.",
      detail:
        "Crete was a large island with many towns and a Jewish community; on the day of Pentecost there were Cretans in Jerusalem too (Acts 2:11). The churches were young and still without settled leadership. There were teachers, especially from the circumcision group, who spread Jewish myths and human commands and sought dishonest gain with them (1:10-14). At the end Paul asks Titus to come to Nicopolis, where he planned to spend the winter (3:12).",
    },
    structure: [
      {
        range: "1",
        chapter: 1,
        title: "Elders and false teachers",
        text: "After a full greeting about the hope of eternal life, Paul explains why Titus is on Crete: to appoint elders in every town. An overseer must be blameless in marriage and family, hospitable, self-controlled, and hold firmly to the faithful word. That is necessary, because there are many empty talkers and deceivers. They profess to know God but deny him by their actions.",
      },
      {
        range: "2",
        chapter: 2,
        title: "Sound teaching for each group",
        text: "Titus is to speak what is consistent with sound teaching, and make it concrete for older men and women, young women, young men, and slaves. He himself must be an example of good works. The reason is given in 2:11-14: the saving grace of God has appeared and teaches us to live sensible, upright, and godly lives, as we await the appearing of our great God and Savior Jesus Christ.",
      },
      {
        range: "3",
        chapter: 3,
        title: "Good works",
        text: "Believers are to obey the authorities and be gentle toward everyone, because they too were once foolish and disobedient. Then the kindness of God and his love for humanity appeared. He saved us through the washing of new birth and renewal by the Holy Spirit. Those who believe God must devote themselves to good works, and anyone who keeps on quarreling after a first and second warning is to be avoided.",
      },
    ],
    themes: [
      {
        title: "Adorning the teaching",
        text: "Titus wants God's teaching to be “adorned” (2:10): what the church believes must become visible in how people live at home, at work, and in society. Conversely, whoever lives badly denies God by their actions (1:16). Here confessing and doing cannot be separated.",
      },
      {
        title: "Grace that teaches",
        text: "In 2:11-14 grace is not only forgiveness but also a teacher. It teaches us to say no to ungodliness and worldly passions, and yes to a sensible, upright, and godly life. Christ gave himself to purify a people of his own, eager to do good works (2:14).",
      },
      {
        title: "Saved by mercy",
        text: "Titus 3:4-7 sums up the gospel in one long sentence. God saved us not on the basis of our own righteous deeds, but out of mercy: through new birth and renewal by the Holy Spirit. Justified by his grace, we become heirs of eternal life (3:7).",
      },
    ],
    passages: [
      {
        ref: "Titus 1:5-9",
        chapter: 1,
        title: "Elders in every town",
        text: "The requirements for elders and overseers, with the emphasis on character, family, and faithfulness to the word.",
      },
      {
        ref: "Titus 1:12-13",
        chapter: 1,
        title: "A poet from Crete",
        text: "Paul quotes one of the Cretans' own prophets about his people, and calls that testimony true.",
      },
      {
        ref: "Titus 2:11-14",
        chapter: 2,
        title: "Grace has appeared",
        text: "Grace that teaches how to live, as we await the appearing of our great God and Savior Jesus Christ.",
      },
      {
        ref: "Titus 3:3-7",
        chapter: 3,
        title: "The washing of new birth",
        text: "From foolishness and hatred to rescue through God's love for humanity, new birth, and the Spirit poured out generously.",
      },
    ],
    inScripture: [
      "Set beside 1 Timothy, the requirements for elders turn out to be closely related (1 Timothy 3), but the situation is different: on Crete everything still had to get started. We know the man Titus from Galatians 2:1-3, where he goes to Jerusalem with Paul as an uncircumcised Greek, and from 2 Corinthians 7 and 8, where he mediates between Paul and the church in Corinth and oversees the collection.",
      "In 2:13, as many interpreters read the sentence, Jesus Christ is called our great God and Savior. Together with 3:4-7, where God the Father, Jesus Christ, and the Holy Spirit are named in one breath, this makes the letter, for all its practical character, an important testimony about Christ and about salvation by grace, as Paul also explains it in Romans and Ephesians 2.",
    ],
    readingTip:
      "You can read Titus in ten minutes. Read the letter twice: first to see the instructions for each group, then to notice the reasons behind them, often introduced with “so that” or “for.” Finally, read 2:11-14 and 3:4-7 back to back; these two short summaries of the gospel carry the whole letter.",
    related: [
      { slug: "1-timotheus", reason: "The same questions about elders and false teaching, worked out for the church in Ephesus." },
      { slug: "galaten", reason: "Titus as an uncircumcised Greek in Jerusalem, and grace over against works of the law." },
      { slug: "efeziers", reason: "Chapter 2 on salvation by grace and good works as the goal." },
    ],
  },
  {
    slug: "filemon",
    aboutAnswer:
      "Philemon is a personal letter from Paul to Philemon, a Christian who probably lived in Colossae. Paul asks him to take back his runaway slave Onesimus, who has come to faith, no longer only as a slave but as a beloved brother.",
    author: {
      answer:
        "Paul, who here calls himself “a prisoner of Christ Jesus,” together with Timothy (1:1). That Paul wrote this letter is accepted by almost everyone.",
      detail:
        "The letter is so personal and so little doctrinal that no one sees a reason to attribute it to anyone else. Paul writes at least part of it in his own hand, as his promise to repay in verse 19 shows. The note is addressed to Philemon, but also to Apphia, Archippus, and the church that meets in his house. In this way a private matter also becomes a matter for the church.",
    },
    date: {
      answer:
        "Probably around AD 60-62, during Paul's imprisonment in Rome and at the same time as Colossians. Some interpreters think of an earlier imprisonment in Ephesus, which was much closer to Colossae.",
      detail:
        "Slavery was everywhere in the Roman Empire, and a runaway slave risked severe punishment. The letter doesn't say how Onesimus ended up with the imprisoned Paul; perhaps he sought him out deliberately as a mediator. Philemon had come to faith through Paul (verse 19) and opened his house to the church. The letter presumably traveled with Tychicus and Onesimus, together with the letter to the Colossians (Colossians 4:7-9).",
    },
    structure: [
      {
        range: "verses 1-7",
        chapter: 1,
        title: "Greeting and thanksgiving",
        text: "Paul does not call himself an apostle here, but a prisoner of Christ Jesus. He greets Philemon, Apphia, Archippus, and the church in Philemon's house. Then he thanks God for Philemon's love and faith, and prays that the fellowship of his faith may become effective. The hearts of the saints have been refreshed through Philemon, he writes, and that word “refresh” comes back later in the letter.",
      },
      {
        range: "verses 8-16",
        chapter: 1,
        title: "The appeal for Onesimus",
        text: "Paul could give orders, but prefers to ask. He calls Onesimus his child, whom he has become a father to while in chains, and plays on his name: formerly useless, now very useful. He would gladly have kept him with him, but doesn't want to do anything without Philemon's consent. Perhaps, he says cautiously, Onesimus was away for a short time so that he might come back for good, as a brother.",
      },
      {
        range: "verses 17-22",
        chapter: 1,
        title: "Charge it to me",
        text: "If Philemon considers Paul a partner, he must receive Onesimus as he would Paul himself. If Onesimus has done anything wrong or owes anything, Philemon is to charge it to Paul's account. Paul signs for the debt in his own hand, and gently reminds him what Philemon himself owes him. He also asks him to have a guest room ready.",
      },
      {
        range: "verses 23-25",
        chapter: 1,
        title: "Greetings",
        text: "Epaphras, Paul's fellow prisoner, sends greetings, along with Mark, Aristarchus, Demas, and Luke. These are largely the same names as at the end of Colossians. The letter ends with the wish that the grace of the Lord Jesus Christ may be with their spirit.",
      },
    ],
    themes: [
      {
        title: "Brotherhood that changes relationships",
        text: "Paul does not abolish slavery with a stroke of the pen, but sets against it something that undermines it from within: Onesimus comes back as a beloved brother, both in person and in the Lord (verse 16). People who receive each other like that cannot carry on the old relationship unchanged.",
      },
      {
        title: "Asking instead of commanding",
        text: "Paul has the authority to command, but chooses to appeal on the basis of love (verses 8-9). He wants the good to happen willingly and not under compulsion (verse 14). In this way he shows how spiritual authority works in the church: persuading and trusting, not imposing.",
      },
      {
        title: "Standing in for another",
        text: "“Charge it to my account” (verse 18): Paul takes another's debt on himself, so that he can be received. The Reformers saw in this a picture of what Christ does. Luther wrote that we are all Onesimuses: Christ pleads for us with the Father and takes our debt on himself.",
      },
    ],
    passages: [
      {
        ref: "Philemon 1:4-7",
        chapter: 1,
        title: "Thanks for Philemon",
        text: "Paul gives thanks for Philemon's love and faith, by which the hearts of the saints have been refreshed.",
      },
      {
        ref: "Philemon 1:10-11",
        chapter: 1,
        title: "Once useless, now useful",
        text: "A play on the name Onesimus: the one who was first a burden has become truly useful through the gospel.",
      },
      {
        ref: "Philemon 1:15-16",
        chapter: 1,
        title: "More than a slave",
        text: "Perhaps that is why he was away for a while, so as to be back for good from now on, as a beloved brother.",
      },
      {
        ref: "Philemon 1:18-19",
        chapter: 1,
        title: "Charge it to me",
        text: "Paul puts his name in his own hand under Onesimus's debt and promises to pay it.",
      },
    ],
    inScripture: [
      "Philemon belongs with Colossians: the same senders, the same greetings, and Onesimus, who is called a faithful and beloved brother in Colossians 4:9. What Paul says in general in Colossians 3:11 and Galatians 3:28, that in Christ there is no slave or free, is worked out here in one household. The household rules for slaves and masters in Colossians 3:22-4:1 get a face in this letter.",
      "The Old Testament already had protection for an escaped slave: Deuteronomy 23 forbids handing him over to his master. But the deepest picture in this letter is that of Christ, who stands in for the guilty. Onesimus is received on another's account, just as sinners are accepted for Christ's sake.",
    ],
    readingTip:
      "Read Philemon aloud, as if you were hearing the letter read in the house church, with Philemon and Onesimus both in the room. Then you feel how tactfully Paul writes. Then read Colossians 4:7-18 to get to know the people around the letter, and notice how often Paul leaves Philemon room to choose for himself.",
    related: [
      { slug: "colossenzen", reason: "The letter to the church in the same city, with the same messengers and greetings." },
      { slug: "galaten", reason: "In Christ there is no slave or free: the principle behind this letter." },
      { slug: "3-johannes", reason: "Another short personal note about hospitality and being welcomed." },
    ],
  },
];
