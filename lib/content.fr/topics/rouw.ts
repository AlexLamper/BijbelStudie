import type { Topic } from "./types";

/** /bijbel-over/rouw - "wat zegt de bijbel over rouw", "bijbeltekst bij overlijden", "verdriet in de bijbel". */
export const TOPIC_ROUW: Topic = {
  slug: "rouw",
  subject: "le deuil et le chagrin",
  label: "Deuil et chagrin",
  group: "moeilijke-tijden",
  description:
    "Que dit la Bible sur le deuil et le chagrin ? Pourquoi Jésus a pleuré, la place de la plainte dans les Psaumes et l’espérance face à la mort.",
  summary: "Pourquoi Jésus a pleuré, et comment vivre un deuil avec espérance.",
  answer:
    "La Bible laisse de la place au chagrin et au deuil : on y pleure, on se plaint, on porte le deuil ouvertement, et Jésus a pleuré près du tombeau de son ami Lazare. Les chrétiens ne s’affligent pas « comme les autres qui n’ont point d’espérance » (1 Thessaloniciens 4.13) : avec du chagrin, oui, mais dans l’attente que Dieu vaincra la mort et essuiera toute larme.",
  keywords: [
    "que dit la bible sur le deuil",
    "que dit la bible sur le chagrin",
    "verset pour un décès",
    "versets de consolation",
    "vivre un deuil avec espérance",
  ],
  datePublished: "2026-09-23",
  dateModified: "2026-09-23",
  sections: [
    {
      id: "rouw-oude-testament",
      heading: "Le deuil dans l’Ancien Testament",
      body: [
        "Dans l’Ancien Testament, on ne cache pas le deuil. Jacob pleure longtemps Joseph et refuse d’être consolé (Genèse 37.34-35). Israël pleure Moïse pendant trente jours (Deutéronome 34.8). Il y a des complaintes, des vêtements de deuil et des temps fixés : le chagrin reçoit du temps et une forme.",
      ],
      passages: [
        {
          book: "job",
          chapter: 1,
          ref: "Job 1.20-2.13",
          text: "Job perd ses enfants et ses biens, déchire son manteau et dit : « L’Eternel a donné, et l’Eternel a ôté » (1.21). Ses amis font d’abord bien : pendant sept jours, ils restent assis près de lui en silence (2.13). Tout se gâte quand ils se mettent à expliquer sa souffrance.",
        },
        {
          book: "psalmen",
          chapter: 34,
          verses: "18",
          quote: "L’Eternel est près de ceux qui ont le coeur brisé, Et il sauve ceux qui ont l’esprit dans l’abattement.",
          text: "Dieu ne garde pas ses distances avec le chagrin : celui qui est brisé est justement proche de lui. (Dans certaines éditions, c’est le verset 19, parce que le titre du psaume y compte comme un verset.)",
        },
        {
          book: "psalmen",
          chapter: 88,
          text: "La prière la plus sombre de la Bible se termine sans lueur ; elle finit dans les « ténèbres ». La présence de ce psaume dans la Bible dit quelque chose : même une prière sans dénouement est entendue par Dieu.",
        },
        {
          book: "prediker",
          chapter: 3,
          verses: "1-8",
          quote: "Il y a un temps pour tout",
          text: "« Un temps pour pleurer, et un temps pour rire », lit-on au verset 4. Le deuil fait partie de la vie sous le soleil et a droit à son temps.",
        },
      ],
    },
    {
      id: "jezus-en-rouw",
      heading: "Jésus et le deuil dans le Nouveau Testament",
      body: [
        "Le Nouveau Testament ajoute quelque chose d’essentiel : la mort n’a pas le dernier mot. Mais cela ne supprime pas le chagrin. Jésus sait qu’il va ressusciter Lazare, et il pleure quand même.",
      ],
      passages: [
        {
          book: "johannes",
          chapter: 11,
          verses: "17-44",
          quote: "Jésus pleura.",
          text: "L’un des versets les plus courts de la Bible se trouve au milieu du récit où Jésus dit : « Je suis la résurrection et la vie » (verset 25). Les deux sont vrais. Croire à la résurrection n’empêche pas de pleurer : Jésus l’a fait aussi.",
        },
        {
          book: "mattheus",
          chapter: 5,
          verses: "4",
          quote: "Heureux les affligés, car ils seront consolés !",
          text: "Jésus déclare « heureux » les affligés, non parce que le chagrin serait bon, mais parce que Dieu promet la consolation. Le deuil n’est pas le signe que tu es loin de Dieu.",
        },
        {
          book: "1-thessalonicenzen",
          chapter: 4,
          verses: "13-18",
          quote: "afin que vous ne vous affligiez pas comme les autres qui n’ont point d’espérance.",
          text: "Paul n’interdit pas le chagrin, il distingue le deuil avec et sans espérance. Sa consolation est concrète : ceux qui sont morts en Jésus ressusciteront avec lui, « et ainsi nous serons toujours avec le Seigneur » (verset 17).",
        },
        {
          book: "openbaring",
          chapter: 21,
          verses: "1-5",
          quote: "Il essuiera toute larme de leurs yeux, et la mort ne sera plus",
          text: "La fin de la Bible ne promet pas un ciel où les larmes sont oubliées, mais un Dieu qui les essuie lui-même. Le deuil est provisoire, parce que la mort elle-même est provisoire.",
        },
      ],
    },
  ],
  misunderstandings: [
    {
      title: "Un chrétien ne devrait pas être si triste",
      text: "Paul n’écrit pas que les chrétiens ne portent pas le deuil, mais qu’ils ne s’affligent pas « comme les autres ». Jésus a pleuré, et Paul redoutait d’avoir « tristesse sur tristesse » quand son ami Épaphrodite a failli mourir (Philippiens 2.27).",
    },
    {
      title: "Tout arrive pour une raison, alors il faut accepter",
      text: "La Bible enseigne que Dieu règne, mais ne demande pas aux endeuillés de justifier leur perte. Dieu a donné tort aux amis de Job et à leurs explications (Job 42.7). Parfois, se taire et être là est la meilleure réponse.",
    },
    {
      title: "Au bout d’un an, ça devrait être passé",
      text: "Israël avait des temps de deuil fixés, mais pas de délai au bout duquel le chagrin devait être « terminé ». Le deuil change de forme, et le manque peut durer toute une vie.",
    },
  ],
  practiceHeading: "Comment vivre le chagrin et le deuil ?",
  practice: [
    {
      title: "Mets des mots sur ton chagrin",
      text: "Lis le Psaume 13, 42 ou 88, ou Lamentations 3. Emprunte ces mots quand les tiens te manquent.",
    },
    {
      title: "Sois là pour quelqu’un",
      text: "« Pleurez avec ceux qui pleurent » (Romains 12.15). Pour aider une personne en deuil : passe la voir, prononce le nom de la personne disparue et résiste à l’envie de tout expliquer.",
    },
    {
      title: "Garde l’avenir en vue",
      text: "Lis 1 Corinthiens 15 ou Apocalypse 21 quand la peine devient trop lourde. Non pour la raisonner, mais pour savoir qu’elle n’est pas la fin.",
    },
    {
      title: "Cherche du soutien",
      text: "Un pasteur, un groupe de parole sur le deuil ou un médecin peut aider si le chagrin continue à envahir ton quotidien.",
    },
  ],
  careNote:
    "Tu n’arrives plus à sortir de ta peine, ou tu penses au suicide ? Parles-en à un médecin, ou appelle le 3114 en France, le 0800 32 123 en Belgique ou le 143 en Suisse ; en cas d’urgence, appelle le 112. Tu n’as pas à porter cela seul.",
  faqs: [
    {
      q: "Quel verset de la Bible console lors d’un décès ?",
      a: "Beaucoup de personnes en deuil trouvent du réconfort dans le Psaume 23, le Psaume 34.18, Ésaïe 25.8, Jean 11.25, Jean 14.1-3, 1 Thessaloniciens 4.13-18 et Apocalypse 21.4. Lors des obsèques, on lit souvent le Psaume 23, le Psaume 121 et Jean 14.",
    },
    {
      q: "Peut-on être en colère contre Dieu quand quelqu’un meurt ?",
      a: "La Bible montre des gens qui ont apporté à Dieu leur colère et leur incompréhension : Job, les auteurs des psaumes, Marthe (« Seigneur, si tu eusses été ici, mon frère ne serait pas mort », Jean 11.21). Dieu peut recevoir tes questions. Le danger n’est pas de te plaindre à Dieu, mais de te détourner de lui.",
    },
    {
      q: "Que dit la Bible sur la mort d’un chrétien ?",
      a: "Le Nouveau Testament dit souvent des croyants morts qu’ils « dorment », un mot qui annonce un réveil. Paul écrit que « m’en aller et être avec Christ » est de beaucoup le meilleur (Philippiens 1.23). L’espérance ultime est la résurrection du corps au retour de Christ.",
    },
  ],
  relatedTopics: ["hoop", "eeuwig-leven", "gebed"],
  related: [
    {
      href: "/bijbelboeken/klaagliederen",
      label: "Lamentations",
      description: "Cinq poèmes de deuil après la chute de Jérusalem.",
    },
    {
      href: "/bijbelboeken/job",
      label: "Job",
      description: "Sur la souffrance, des amis qui l’expliquent mal et un Dieu qui répond.",
    },
    {
      href: "/studies/opstanding",
      label: "Étude : La résurrection de Jésus",
      description: "Du tombeau vide à « Mon Seigneur et mon Dieu ».",
    },
    {
      href: "/bijbelboeken/1-thessalonicenzen",
      label: "1 Thessaloniciens",
      description: "Avec la consolation de Paul au sujet de ceux qui sont morts dans le Seigneur.",
    },
  ],
};
