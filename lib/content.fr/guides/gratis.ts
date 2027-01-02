import type { Guide } from "../../content/guides/types";
import {
  FREE_AI_DAILY_CAP,
  FREE_NOTE_LIMIT,
  ENERGY_NOTE,
} from "../../entitlements";
import { PLANS, euro } from "../../pricing";

/** /bijbelstudie/gratis - target: "gratis bijbelstudie", "gratis bijbelstudie materiaal". */
export const GUIDE_FREE: Guide = {
  slug: "gratis",
  path: "/bijbelstudie/gratis",
  metadataKey: "guideFree",
  h1: "Étude biblique gratuite : tout ce qu’on peut faire sans payer",
  intro:
    "Un aperçu honnête de ce que tu peux utiliser sans payer pour étudier la Bible : traductions, commentaires, texte original, études guidées et bibliothèques du domaine public.",
  datePublished: "2026-08-21",
  dateModified: "2026-12-08",
  readingMinutes: 9,
  sections: [
    {
      id: "waarom-gratis-kan",
      heading: "Pourquoi tant de ressources bibliques sont gratuites",
      body: [
        "Cette abondance tient au droit d’auteur. En France, en Belgique et en Suisse, les droits s’éteignent en général soixante-dix ans après la mort de l’auteur ; l’œuvre passe alors dans le domaine public : chacun peut la lire, la copier et la publier. Les règles précises varient d’un pays à l’autre.",
        "C’est une très bonne nouvelle pour l’étude de la Bible, car une grande partie des classiques est dans ce cas : la Bible Louis Segond de 1910, les commentaires de Calvin ou de Matthew Henry, les anciens cantiques. Attention : une traduction moderne d’une œuvre ancienne peut avoir ses propres droits.",
        "Ce qui n’est pas gratuit, ce sont la plupart des traductions modernes et des commentaires récents. Ils restent protégés, et quand on les trouve en ligne, c’est sous licence.",
      ],
    },
    {
      id: "gratis-vertalingen",
      heading: "Des traductions de la Bible gratuites",
      body: [
        "Pour étudier, il est utile de mettre plusieurs traductions côte à côte. Celles-ci sont librement disponibles.",
      ],
      list: [
        {
          title: "Louis Segond 1910",
          text: "Domaine public. La traduction protestante de référence en français, fidèle et lisible. C’est la traduction par défaut sur BibleLeap.",
        },
        {
          title: "Darby",
          text: "Domaine public dans ses anciennes éditions. Une traduction très littérale, utile pour suivre la construction des phrases ; la langue demande de l’habitude.",
        },
        {
          title: "Martin et Ostervald",
          text: "Des Bibles protestantes françaises anciennes, dont les vieilles éditions sont libres. Intéressantes à comparer, avec un français d’un autre âge.",
        },
        {
          title: "Traductions anglaises",
          text: "La King James Version et la World English Bible sont libres. Si tu lis l’anglais, elles élargissent beaucoup les possibilités de comparaison.",
        },
      ],
      callout:
        "Sur BibleLeap, tu lis gratuitement la Louis Segond 1910, la King James Version et la World English Bible, et tu changes de traduction quand tu veux.",
    },
    {
      id: "gratis-commentaren",
      heading: "Des commentaires bibliques gratuits",
      body: [
        "Un commentaire dit ce que tu ne pouvais pas savoir seul : contexte historique, parallèles, et la manière dont d’autres ont compris le passage au fil des siècles. Ces œuvres sont assez anciennes pour être dans le domaine public dans leur langue d’origine ; on les trouve dans des bibliothèques et des archives en ligne. BibleLeap ne propose pas encore de commentaires.",
      ],
      list: [
        {
          title: "Les notes de la Bible de Genève",
          text: "De courtes notes en marge, datant de la Réforme, souvent sur un seul mot ou une seule phrase. Pas un exposé suivi, mais une fenêtre sur la façon dont les premiers lecteurs de cette Bible étaient instruits.",
        },
        {
          title: "Matthew Henry (1662-1714)",
          text: "Le commentaire de toute la Bible le plus connu. Accessible, chaleureux et très tourné vers l’application. Moins adapté à une étude technique du texte.",
        },
        {
          title: "Jean Calvin (1509-1564)",
          text: "Proche du texte et attentif au lecteur, en partie écrit directement en français. Calvin n’a pas commenté tous les livres de la Bible.",
        },
        {
          title: "Jamieson, Fausset et Brown (1871)",
          text: "Un commentaire concis de toute la Bible, en anglais, attentif aux mots de l’original. Pratique quand tu veux une note courte et précise.",
        },
      ],
    },
    {
      id: "grondtekst",
      heading: "Le texte original, gratuitement",
      body: [
        "Que les textes hébreu et grec soient aujourd’hui disponibles gratuitement, avec l’analyse des mots, est l’un des plus grands changements de l’étude biblique des vingt dernières années. Des projets comme STEPBible proposent des textes entièrement annotés sous licence ouverte.",
        "Concrètement, pour chaque verset tu peux voir quel mot hébreu ou grec se trouve derrière la traduction, quelle est sa forme de base et où ce même mot apparaît ailleurs. Il fallait naguère une formation en théologie et une étagère d’ouvrages de référence.",
      ],
    },
    {
      id: "gratis-op-bijbelstudie",
      heading: "Ce qui est gratuit sur BibleLeap",
      body: [
        "Pour être clair sur la limite : voici exactement ce qu’offre le compte gratuit et ce qu’il n’offre pas.",
        "Il n’y a pas d’essai gratuit : le compte gratuit n’a pas de limite de temps, et tu prends Pro quand tu veux.",
      ],
      list: [
        {
          title: "Gratuit : lire la Bible",
          text: "La Louis Segond 1910, la King James Version et la World English Bible, et tu changes quand tu veux.",
        },
        {
          title: "Gratuit : notes et surlignages",
          text: `Surlignages illimités et ${FREE_NOTE_LIMIT} notes par compte, sur le site et l’application réunis. Tes réponses dans les études ne comptent pas. Tu peux y faire des recherches et les retrouver sur tous tes appareils.`,
        },
        {
          title: "Gratuit : les études guidées",
          text: `Des études prêtes sur des personnages, des passages et des thèmes, et une étude pour chaque livre de la Bible. ${ENERGY_NOTE}`,
        },
        {
          title: `Gratuit : ${FREE_AI_DAILY_CAP} questions à l’IA par jour`,
          text: `L’assistant IA répond chaque jour à ${FREE_AI_DAILY_CAP} questions sans abonnement.`,
        },
        {
          title: "Gratuit : introductions et références croisées",
          text: "Une introduction à chaque livre de la Bible et les références croisées les plus fortes de chaque verset.",
        },
        {
          title: "Pro : texte original, toutes les références croisées et plus d’IA",
          text: `${euro(PLANS.weekly.amountCents)} par semaine ou ${euro(PLANS.annual.amountCents)} par an. Utile seulement si tu veux ces fonctions ; tout ce qui précède reste gratuit.`,
        },
      ],
    },
    {
      id: "externe-bronnen",
      heading: "Des ressources gratuites hors de ce site",
      body: [
        "Un aperçu honnête mentionne aussi ce qu’on trouve ailleurs. Ces fonds sont gratuits, fiables et méritent une visite.",
      ],
      list: [
        {
          title: "Gallica",
          text: "La bibliothèque numérique de la Bibliothèque nationale de France, avec de nombreux livres anciens, dont des Bibles et de la théologie en français.",
        },
        {
          title: "Christian Classics Ethereal Library",
          text: "Une grande bibliothèque en ligne d’écrits chrétiens classiques, surtout en anglais, avec de nombreux commentaires et sermons.",
        },
        {
          title: "Project Gutenberg et Archive.org",
          text: "Des archives internationales avec une large collection de théologie du domaine public.",
        },
        {
          title: "STEPBible",
          text: "Des données bibliques ouvertes avec texte original, analyse des mots et concordance sous licence Creative Commons.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "L’étude biblique en ligne est-elle vraiment gratuite ?",
      a: `En grande partie, oui. Lire la Bible dans plusieurs traductions, prendre des notes et suivre des études guidées ne coûte rien. Sur BibleLeap, tu peux en plus interroger l’assistant IA ${FREE_AI_DAILY_CAP} fois par jour et écrire ${FREE_NOTE_LIMIT} notes. La limite d’IA plus large, les notes illimitées, toutes les références croisées et le texte original complet font partie de l’abonnement payant Pro.`,
    },
    {
      q: "Quelles traductions de la Bible sont gratuites ?",
      a: "En français, entre autres la Louis Segond 1910 et les anciennes éditions de Darby, Martin et Ostervald. En anglais, la King James Version (avec des droits de la Couronne au Royaume-Uni), la World English Bible et l’American Standard Version. La plupart des traductions modernes restent protégées et ne sont disponibles que sous licence.",
    },
    {
      q: "Les commentaires bibliques gratuits sont-ils fiables ?",
      a: "Ils sont gratuits parce que les droits ont expiré ou que l’auteur les a libérés, pas parce qu’ils seraient de moindre qualité. Calvin, Matthew Henry et Jamieson, Fausset et Brown sont encore consultés aujourd’hui. Mais ce sont des œuvres de leur temps : elles ignorent les découvertes archéologiques et textuelles ultérieures. Lis-les comme un interlocuteur bien informé, pas comme le dernier mot.",
    },
    {
      q: "Faut-il un compte pour commencer gratuitement ?",
      a: "Oui. La lecture, les études, les notes et la progression fonctionnent avec un compte gratuit, parce que ta progression est liée à ton compte. Créer un compte prend moins d’une minute.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie",
      label: "Étude biblique : le guide complet",
      description: "Le guide principal, avec méthodes, outils et pièges.",
    },
    {
      href: "/bijbelstudie/beginnen",
      label: "Étude biblique pour débutants",
      description: "Un plan de trente jours.",
    },
    {
      href: "/bijbelstudie/online",
      label: "Étude biblique en ligne",
      description: "Ce que le numérique fait mieux que le papier, et ce qu’il ne fait pas.",
    },
    {
      href: "/abonnement",
      label: "Combien coûte Pro ?",
      description: "Ce que comprend l’abonnement payant et ce qui reste gratuit.",
    },
    {
      href: "/bijbelstudie/methoden",
      label: "Méthodes d’étude biblique",
      description: "Six méthodes détaillées, chacune avec un exemple concret.",
    },
    {
      href: "/bijbelboeken",
      label: "Les 66 livres de la Bible",
      description: "Une introduction gratuite à chaque livre : auteur, époque, thème et structure.",
    },
    {
      href: "/studies",
      label: "Études guidées",
      description: "Gratuites, leçon par leçon.",
    },
  ],
};
