import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, PRO_AI_DAILY_CAP } from "../../entitlements";

/**
 * /bijbelstudie/ai-assistent - target: "bijbel assistent", "bijbelassistent",
 * "bijbel ai". Those searches used to land on /help and the homepage (position
 * 5, 171 impressions in three months, no clicks), neither of which answers
 * them.
 *
 * What the assistant does is checked against lib/content/helpFaq.ts; the
 * limits come from lib/entitlements.ts. The section on /bijbelstudie/online is
 * the short version; this page carries the example questions and the check.
 */
export const GUIDE_ASSISTANT: Guide = {
  slug: "ai-assistent",
  path: "/bijbelstudie/ai-assistent",
  metadataKey: "guideAssistant",
  h1: "Assistant IA biblique : poser des questions sur la Bible",
  intro:
    "Un assistant IA biblique répond à tes questions sur un passage pendant que tu lis. Voici ce qu’il fait bien, les questions qui marchent et comment vérifier une réponse.",
  datePublished: "2026-12-30",
  dateModified: "2026-12-30",
  readingMinutes: 5,
  sections: [
    {
      id: "wat-is-het",
      heading: "Qu’est-ce qu’un assistant IA biblique ?",
      body: [
        "Un assistant IA biblique est un programme de discussion qui répond en langage simple à des questions sur la Bible. Tu tapes une question, comme « qui étaient les pharisiens ? », et tu reçois en quelques secondes une explication avec des références bibliques.",
        "L’assistant de BibleLeap sait quel chapitre tu as ouvert. Tu n’as donc pas à expliquer où tu en es : demande « que veut-il dire dans ce verset ? » et la réponse porte sur le texte devant toi. Il appuie ses réponses sur des versets et ne répond qu’aux questions sur la Bible, l’histoire biblique, la théologie et la vie de foi.",
      ],
    },
    {
      id: "welke-vragen",
      heading: "Quelles questions poser ?",
      body: [
        "Un assistant est surtout fort pour le contexte : ce que les premiers lecteurs savaient et pas toi. Ce sont ces questions qui apportent le plus.",
      ],
      list: [
        {
          title: "Mots et notions",
          text: "« Qu’est-ce qu’un publicain ? » ou « Que veut dire la réconciliation en Romains 5 ? » Pas besoin d’interrompre ta lecture pour chercher.",
        },
        {
          title: "Personnes et lieux",
          text: "« Qui était Nicodème ? » ou « Où se trouvait Éphèse, et pourquoi cette ville comptait-elle ? »",
        },
        {
          title: "Liens dans le texte",
          text: "« Que s’est-il passé juste avant ce chapitre ? » ou « Où ce thème apparaît-il plus tôt dans la Bible ? »",
        },
        {
          title: "Différentes lectures",
          text: "« Comment les chrétiens expliquent-ils différemment ce verset ? » Tu demandes ainsi les options, plutôt qu’une seule réponse qui semble plus sûre qu’elle ne l’est.",
        },
      ],
      callout:
        "Plus ta question est précise, plus la réponse est utile. Cite le verset et dis ce que tu veux savoir : le sens d’un mot, le contexte ou le lien.",
    },
    {
      id: "controleren",
      heading: "Comment vérifier une réponse",
      body: [
        "Une IA paraît aussi sûre d’elle quand elle se trompe que quand elle a raison. Elle peut donner une mauvaise référence ou présenter une interprétation discutée comme acquise. Trois étapes repèrent la plupart des erreurs.",
      ],
      steps: [
        {
          title: "Cherche les versets cités",
          text: "Disent-ils vraiment ce que dit l’assistant, et le chapitre autour parle-t-il aussi de cela ?",
        },
        {
          title: "Compare avec un commentaire",
          text: "Un commentateur arrive-t-il au même résultat pour ce passage ? Sinon, c’est là qu’il faut creuser.",
        },
        {
          title: "Parle de l’essentiel avec des personnes",
          text: "Les questions sur ta foi, un choix difficile ou un chagrin ont leur place dans une conversation avec quelqu’un qui te connaît : un pasteur, un ancien ou un ami.",
        },
      ],
    },
    {
      id: "beginnen",
      heading: "Combien ça coûte, et comment commencer ?",
      body: [
        `Avec un compte gratuit, tu poses ${FREE_AI_DAILY_CAP} questions par jour. Avec Pro, ${PRO_AI_DAILY_CAP} par jour. L’assistant se trouve sur le site et dans l’application pour iPhone, iPad et Android.`,
        "Commence par un chapitre que tu connais, par exemple Luc 15. Lis-le d’abord seul, note une question qui te reste après la lecture et pose-la. Tu verras tout de suite ce que l’assistant apporte et là où tu étais déjà plus loin.",
      ],
    },
  ],
  faqs: [
    {
      q: "Existe-t-il une IA biblique gratuite en français ?",
      a: `Oui. Sur BibleLeap, un compte gratuit permet de poser ${FREE_AI_DAILY_CAP} questions par jour en français, sur le site et dans l’application.`,
    },
    {
      q: "Peut-on se fier aux réponses d’une IA biblique ?",
      a: "Sers-t’en comme d’une aide à l’étude, pas comme d’une autorité. Une IA peut se tromper sans que le ton le laisse voir. Vérifie les versets cités dans la Bible elle-même et, pour les questions importantes, compare avec un commentaire.",
    },
    {
      q: "Quelle différence avec un commentaire biblique ?",
      a: "Un commentaire est écrit par un auteur connu, avec son parcours, et suit le texte dans l’ordre. Un assistant répond exactement à ta question, mais tu sais moins d’où vient la réponse. Les deux se complètent : l’assistant pour une question rapide, le commentaire pour l’explication.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie/online",
      label: "Étude biblique en ligne",
      description: "Ce que le numérique fait mieux que le papier, et ce qu’il ne fait pas.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "La Bible avec explications en ligne",
      description: "Les commentaires qui existent et comment bien les utiliser.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Étude biblique : questions et réponses",
      description: "Les questions à poser à un texte, appliquées à trois passages.",
    },
    {
      href: "/abonnement",
      label: "Gratuit et Pro comparés",
      description: "Ce qui est gratuit et ce que coûte Pro.",
    },
  ],
};
