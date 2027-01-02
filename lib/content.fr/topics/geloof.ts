import type { Topic } from "./types";

/** /bijbel-over/geloof - "wat zegt de bijbel over geloof", "wat is geloof volgens de bijbel". */
export const TOPIC_GELOOF: Topic = {
  slug: "geloof",
  subject: "la foi",
  label: "Foi",
  group: "god-en-geloof",
  description:
    "Que dit la Bible sur la foi ? Ce qu’est la foi selon Hébreux 11, comment Abraham et Habakuk ont cru, et le lien entre la foi et les œuvres.",
  summary: "Ce qu’est la foi, comment on la reçoit, et comment foi et œuvres vont ensemble.",
  answer:
    "Dans la Bible, la foi est une confiance en Dieu : recevoir ce qu’il dit et bâtir sa vie sur lui. Ce n’est pas un saut dans le noir, mais la confiance en un Dieu qui s’est montré digne de foi, surtout en Jésus-Christ. Selon le Nouveau Testament, c’est par cette foi, et non par les bonnes œuvres, qu’on est rendu juste devant Dieu, et une foi vivante se voit dans la manière de vivre.",
  keywords: [
    "que dit la bible sur la foi",
    "qu’est-ce que la foi selon la bible",
    "hébreux 11 1",
    "la foi et les œuvres",
    "versets sur la foi",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "wat-is-geloof",
      heading: "Qu’entend la Bible par la foi ?",
      body: [
        "Le verbe hébreu pour croire est apparenté à « amen » : solidité, fiabilité. Croire, c’est s’appuyer sur ce qui tient. Dans le Nouveau Testament, le grec pistis veut dire à la fois « foi », « confiance » et « fidélité ».",
        "La foi a donc toujours un contenu (ce que tu crois au sujet de Dieu) et une relation (celui en qui tu as confiance). L’un sans l’autre ne suffit pas. On peut savoir des choses justes sur Dieu sans lui faire confiance, « les démons le croient aussi », écrit Jacques (2.19), et on peut « avoir confiance » sans savoir en qui.",
      ],
    },
    {
      id: "geloof-oude-testament",
      heading: "La foi dans l’Ancien Testament",
      body: [
        "Croire que la foi ne commence qu’avec le Nouveau Testament est une erreur. Paul construit son enseignement sur la foi à partir de deux textes de l’Ancien Testament.",
      ],
      passages: [
        {
          book: "genesis",
          chapter: 15,
          verses: "1-6",
          quote: "Abram eut confiance en l’Eternel, qui le lui imputa à justice.",
          text: "Abram reçoit une promesse humainement impossible : une descendance aussi nombreuse que les étoiles. Il n’a rien d’autre que la parole de Dieu, et il s’y fie. Paul cite ce verset comme l’exemple par excellence (Romains 4.3).",
        },
        {
          book: "habakuk",
          chapter: 2,
          verses: "1-4",
          quote: "le juste vivra par sa foi.",
          text: "Habakuk voit l’injustice et une invasion qui approche, et ne reçoit pas d’explication, mais cette promesse. La foi signifie ici rester fidèle à Dieu alors qu’on ne comprend pas encore ce qu’il fait. Le verset est cité trois fois dans le Nouveau Testament.",
        },
        {
          book: "daniel",
          chapter: 3,
          verses: "16-18",
          text: "Schadrac, Méschac et Abed-Nego croient que Dieu peut les sauver de la fournaise ardente, mais « sinon » (verset 18), ils lui resteront fidèles. La foi n’est pas la certitude que tout finira bien, mais la certitude d’appartenir à quelqu’un.",
        },
      ],
    },
    {
      id: "geloof-nieuwe-testament",
      heading: "La foi dans le Nouveau Testament",
      body: [
        "Dans le Nouveau Testament, la foi se tourne vers Jésus. Les Évangiles montrent à quel point cela peut prendre des formes différentes : le centenier romain qui sait qu’un mot suffit (Matthieu 8.5-13), et le père qui s’écrie : « Je crois ! viens au secours de mon incrédulité ! » (Marc 9.24). Les deux sont exaucés.",
      ],
      passages: [
        {
          book: "hebreeen",
          chapter: 11,
          verses: "1-6",
          quote: "Or la foi est une ferme assurance des choses qu’on espère, une démonstration de celles qu’on ne voit pas.",
          text: "Il ne s’agit pas d’une foi aveugle, mais d’une confiance qui rend sûr de ce que Dieu a promis. La suite du chapitre montre à quoi cela ressemble : des gens qui se sont mis en route sur la parole de Dieu.",
        },
        {
          book: "romeinen",
          chapter: 3,
          verses: "21-28",
          quote: "Car nous pensons que l’homme est justifié par la foi, sans les oeuvres de la loi.",
          text: "C’est le cœur de la Réforme. Personne ne peut se rendre juste devant Dieu par ses performances. Dieu déclare justes des personnes à cause de ce que Christ a fait, et la foi est la main vide qui le reçoit.",
        },
        {
          book: "jakobus",
          chapter: 2,
          verses: "14-26",
          quote: "Il en est ainsi de la foi : si elle n’a pas les oeuvres, elle est morte en elle-même.",
          text: "Jacques ne contredit pas Paul. Il vise des gens qui disent croire, mais renvoient un frère sans nourriture. Paul dit : on n’est pas sauvé par les œuvres. Jacques dit : une vraie foi ne reste pas sans œuvres.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Croire, c’est accepter sans preuve",
      text: "La foi biblique n’est pas un saut dans le noir. Luc écrit son évangile après des recherches soigneuses (Luc 1.1-4), et Paul cite des centaines de témoins de la résurrection (1 Corinthiens 15.3-8). La foi va plus loin que ce qu’on peut prouver, mais elle ne va pas contre la raison.",
    },
    {
      title: "Avec une foi forte, on a moins de problèmes",
      text: "À côté des victoires, Hébreux 11 cite aussi des croyants torturés et errant dans le dénuement (versets 35-38). La foi n’est pas une assurance contre les épreuves.",
    },
    {
      title: "Il faut d’abord avoir assez de foi",
      text: "Jésus dit qu’une foi comme un grain de sénevé suffit (Luc 17.6). Ce qui compte n’est pas la taille de ta foi, mais la grandeur de celui vers qui elle se tourne.",
    },
  ],
  practiceHeading: "Comment la foi grandit-elle ?",
  practice: [
    {
      title: "Lis les témoins",
      text: "Commence par un évangile, Marc ou Jean par exemple. Jean a écrit le sien dans un but : « afin que vous croyiez » (Jean 20.31).",
    },
    {
      title: "Dis-le franchement à Dieu",
      text: "La prière du père en Marc 9 peut aussi être la tienne : je crois, aide mon incrédulité.",
    },
    {
      title: "Fais ce que tu sais déjà",
      text: "La foi grandit en agissant. Choisis une chose que Dieu demande, tu le sais, et fais-la cette semaine.",
    },
    {
      title: "Cherche de la compagnie",
      text: "Dans la Bible, la foi se vit rarement en solitaire. Une Église, un groupe biblique ou un ami avec qui lire t’aident à continuer (Hébreux 10.24-25).",
    },
  ],
  faqs: [
    {
      q: "Est-on sauvé par la foi ou par les œuvres ?",
      a: "Selon le Nouveau Testament : « c’est par la grâce que vous êtes sauvés, par le moyen de la foi » (Éphésiens 2.8-9). Les bonnes œuvres ne sont pas une condition, mais une conséquence : qui est accueilli par Dieu se met à vivre autrement (Éphésiens 2.10). Paul et Jacques soulignent chacun un côté de la même chose.",
    },
    {
      q: "Peut-on croire et douter quand même ?",
      a: "Oui. La Bible est pleine de croyants qui ont douté, des auteurs des psaumes à Thomas et Jean-Baptiste. Le doute n’est pas le contraire de la foi ; le rejet volontaire de Dieu, si.",
    },
    {
      q: "Comment reçoit-on la foi ?",
      a: "« Ainsi la foi vient de ce qu’on entend, et ce qu’on entend vient de la parole de Christ » (Romains 10.17). La foi naît et grandit à l’écoute de la parole de Dieu. Elle est un don de Dieu (Éphésiens 2.8), tu peux donc la lui demander.",
    },
  ],
  relatedTopics: ["twijfel", "genade", "hoop"],
  related: [
    {
      href: "/studies/abraham",
      label: "Étude : La foi d’Abraham",
      description: "D’Ur au pays promis, avec Genèse 15 et Hébreux 11.",
    },
    {
      href: "/bijbelboeken/hebreeen",
      label: "Hébreux",
      description: "Avec le chapitre 11, la série des témoins de la foi, d’Abel aux prophètes.",
    },
    {
      href: "/bijbelboeken/jakobus",
      label: "Jacques",
      description: "Sur une foi qui se voit dans les actes.",
    },
    {
      href: "/studies/daniel",
      label: "Étude : Daniel, le livre entier",
      description: "Rester fidèle en exil, avec la fournaise ardente et la fosse aux lions.",
    },
  ],
};
