import type { Topic } from "./types";

/** /bijbel-over/zorgen - "wat zegt de bijbel over zorgen", "wees niet bezorgd bijbel", "piekeren". */
export const TOPIC_ZORGEN: Topic = {
  slug: "zorgen",
  subject: "les soucis",
  label: "Soucis",
  group: "moeilijke-tijden",
  description:
    "Que dit la Bible sur les soucis ? Ce que Jésus dit du lendemain, pourquoi tu peux te décharger sur Dieu et pourquoi prévoir reste permis.",
  summary: "Ce que Jésus dit du lendemain, et pourquoi tu peux te décharger sur Dieu de tes soucis.",
  answer:
    "La Bible prend les soucis au sérieux, mais invite à les déposer devant Dieu : « déchargez-vous sur lui de tous vos soucis, car lui-même prend soin de vous » (1 Pierre 5.7). Jésus dit que s’inquiéter du lendemain n’allonge pas la vie et que ton Père sait ce dont tu as besoin. Ce n’est pas un appel à l’indifférence, mais à la confiance : faire ce qu’aujourd’hui demande et laisser le reste à Dieu.",
  keywords: [
    "que dit la bible sur les soucis",
    "ne vous inquiétez pas bible",
    "s’inquiéter selon la bible",
    "versets contre les soucis",
    "matthieu 6 34",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "zorgen-oude-testament",
      heading: "Les soucis dans l’Ancien Testament",
      body: [
        "L’Ancien Testament connaît toutes sortes de soucis : le pain, les enfants, les ennemis, l’avenir. La leçon qui revient sans cesse, c’est que Dieu pourvoit jour après jour, pas toujours par des réserves, mais avec ce qu’il faut.",
      ],
      passages: [
        {
          book: "exodus",
          chapter: 16,
          verses: "13-21",
          text: "Au désert, Dieu donne chaque matin la manne, assez pour un jour. Ceux qui en gardaient davantage la trouvaient gâtée le lendemain (verset 20). Israël devait apprendre que le soin de Dieu n’est pas dans le garde-manger, mais en lui. Jésus le reprend avec « donne-nous aujourd’hui notre pain quotidien ».",
        },
        {
          book: "psalmen",
          chapter: 55,
          verses: "22",
          quote: "Remets ton sort à l’Eternel, et il te soutiendra",
          text: "David écrit cela alors qu’un ami de confiance l’a trahi (versets 12-14). Ce n’est pas le conseil facile de quelqu’un sans soucis, mais un choix en pleine douleur. (Dans certaines éditions, c’est le verset 23.)",
        },
        {
          book: "psalmen",
          chapter: 127,
          verses: "1-2",
          quote: "Si l’Eternel ne bâtit la maison, Ceux qui la bâtissent travaillent en vain",
          text: "Travailler dur n’est pas un mal, mais se lever tôt et se coucher tard à cause des soucis, le verset 2 dit que c’est « en vain » : Dieu en donne autant à ses bien-aimés « pendant leur sommeil ».",
        },
        {
          book: "spreuken",
          chapter: 12,
          verses: "25",
          quote: "L’inquiétude dans le coeur de l’homme l’abat, Mais une bonne parole le réjouit.",
          text: "Une observation lucide : l’inquiétude t’écrase, la bonne parole de quelqu’un peut te relever. C’est aussi pourquoi il est bon de partager ses soucis.",
        },
      ],
    },
    {
      id: "jezus-over-zorgen",
      heading: "Jésus et les apôtres face aux soucis",
      body: [
        "Dans le Sermon sur la montagne, Jésus parle longuement des soucis (Matthieu 6.25-34). Le verbe grec qu’il emploie revient au sujet de Marthe, qui s’inquiète et s’agite pour beaucoup de choses. Il décrit un esprit tiré de tous les côtés.",
      ],
      passages: [
        {
          book: "mattheus",
          chapter: 6,
          verses: "25-34",
          quote: "Ne vous inquiétez donc pas du lendemain ; car le lendemain aura soin de lui-même. A chaque jour suffit sa peine.",
          text: "Jésus montre les oiseaux et les lis : Dieu prend soin d’eux, et tu vaux davantage. Son argument n’est pas « ce n’est pas si grave », mais « tu as un Père ». Le cœur est au verset 33 : cherche d’abord le royaume de Dieu, « et toutes ces choses vous seront données par-dessus ».",
        },
        {
          book: "lukas",
          chapter: 10,
          verses: "38-42",
          quote: "Marthe, Marthe, tu t’inquiètes et tu t’agites pour beaucoup de choses. Une seule chose est nécessaire.",
          text: "Marthe fait une bonne chose, accueillir, mais cela la rend fébrile et fâchée contre sa sœur. Jésus ne lui reproche pas de servir, mais son agitation. Marie, qui écoute à ses pieds, a choisi « la bonne part ».",
        },
        {
          book: "filippenzen",
          chapter: 4,
          verses: "6-7",
          quote: "Ne vous inquiétez de rien ; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces.",
          text: "Paul est en prison et ne sait pas s’il s’en sortira. Il transforme pourtant les soucis en prière, et y ajoute la reconnaissance. La promesse n’est pas que la situation change aussitôt, mais que « la paix de Dieu » gardera ton cœur.",
        },
        {
          book: "1-petrus",
          chapter: 5,
          verses: "6-7",
          quote: "déchargez-vous sur lui de tous vos soucis, car lui-même prend soin de vous.",
          text: "Se décharger est un geste actif : tu fais quelque chose de ton souci. Pierre le relie à l’humilité (verset 6) : reconnaître que tu n’as pas à tout porter seul.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "On ne devrait se soucier de rien",
      text: "Paul écrit qu’il est assiégé chaque jour par « les soucis que me donnent toutes les Eglises » (2 Corinthiens 11.28), et il loue Timothée de se soucier sincèrement des autres (Philippiens 2.20). Prendre soin des gens est bon. Jésus met en garde contre l’inquiétude qui paralyse et fait perdre Dieu de vue.",
    },
    {
      title: "Ne pas s’inquiéter, c’est ne rien prévoir",
      text: "En Égypte, Joseph a fait des réserves pour sept années maigres (Genèse 41), et les Proverbes louent la fourmi qui amasse sa nourriture en été (Proverbes 6.6-8). Prévoir est sage ; ce que Jésus refuse, c’est de vivre comme si tout dépendait de tes plans.",
    },
    {
      title: "Qui a encore des soucis ne fait pas assez confiance à Dieu",
      text: "Les soucis viennent tout seuls ; la confiance, c’est ce que tu en fais. L’appel à se décharger sur Dieu suppose que tu en as. C’est un exercice à reprendre chaque jour.",
    },
  ],
  practiceHeading: "Comment lâcher ses soucis ?",
  practice: [
    {
      title: "Écris tes soucis",
      text: "Fais deux colonnes : ce que tu peux faire aujourd’hui, et ce qui ne dépend pas de toi. Fais la première, et transforme la seconde en prière.",
    },
    {
      title: "Prie avec reconnaissance",
      text: "Suis Philippiens 4.6 à la lettre : pour chaque souci, nomme aussi une raison de remercier Dieu. Cela ne change pas la situation, mais ton regard.",
    },
    {
      title: "Vis un jour à la fois",
      text: "« A chaque jour suffit sa peine. » Ne te demande pas comment tu tiendras l’an prochain, mais ce qu’aujourd’hui demande de toi.",
    },
    {
      title: "Partage ton souci",
      text: "Proverbes 12.25 dit qu’une bonne parole réjouit. Confie à quelqu’un ce qui te tracasse, et laisse-toi aider.",
    },
  ],
  careNote:
    "Les soucis t’empêchent de dormir ou envahissent tes journées ? Parles-en à un médecin. Pour des soucis d’argent, les services sociaux de ta commune peuvent t’orienter, et beaucoup d’Églises ont un service d’entraide.",
  faqs: [
    {
      q: "Que dit Jésus sur les soucis ?",
      a: "En Matthieu 6.25-34, Jésus dit de ne pas s’inquiéter de la nourriture, de la boisson et du vêtement, parce que ton Père céleste sait ce dont tu as besoin. Il montre les oiseaux et les lis et dit : cherche d’abord le royaume de Dieu. Son dernier mot : « A chaque jour suffit sa peine. »",
    },
    {
      q: "S’inquiéter est-il un péché ?",
      a: "La Bible ne traite pas simplement les soucis de péché, mais comme quelque chose à déposer. Les paroles de Jésus sont une invitation, pas un reproche : ton Père prend soin de toi. Le problème commence quand le souci prend la place de Dieu et gouverne ta vie.",
    },
    {
      q: "Quel verset aide contre les ruminations ?",
      a: "On lit surtout Matthieu 6.34, Philippiens 4.6-7, 1 Pierre 5.7 et le Psaume 55.22. Le Psaume 94.19 est fort aussi : « Quand les pensées s’agitent en foule au dedans de moi, Tes consolations réjouissent mon âme. »",
    },
  ],
  relatedTopics: ["angst", "gebed", "vrede"],
  related: [
    {
      href: "/studies/bergrede",
      label: "Étude : Le Sermon sur la montagne",
      description: "Avec une leçon sur Matthieu 6 : « Pas de soucis pour demain ».",
    },
    {
      href: "/studies/geloof-in-storm",
      label: "Étude : La foi dans la tempête",
      description: "Avec Philippiens 4, sur la paix qui surpasse toute intelligence.",
    },
    {
      href: "/bijbelboeken/filippenzen",
      label: "Philippiens",
      description: "La lettre de Paul en prison sur la joie et la paix.",
    },
  ],
};
