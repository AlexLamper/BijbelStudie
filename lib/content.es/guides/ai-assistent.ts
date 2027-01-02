import type { Guide } from "../../content/guides/types";
import { FREE_AI_DAILY_CAP, PRO_AI_DAILY_CAP } from "../../entitlements";

/** /bijbelstudie/ai-assistent in Spanish. */
export const GUIDE_ASSISTANT: Guide = {
  slug: "ai-assistent",
  path: "/bijbelstudie/ai-assistent",
  metadataKey: "guideAssistant",
  h1: "Asistente bíblico con IA: haz preguntas sobre la Biblia",
  intro:
    "Un asistente bíblico con IA responde tus preguntas sobre un pasaje durante la lectura. Aquí verás qué hace bien, qué preguntas funcionan y cómo comprobar una respuesta.",
  datePublished: "2027-01-02",
  dateModified: "2027-01-02",
  readingMinutes: 5,
  sections: [
    {
      id: "wat-is-het",
      heading: "¿Qué es un asistente bíblico con IA?",
      body: [
        "Un asistente bíblico con IA es un programa de chat que responde preguntas sobre la Biblia en lenguaje sencillo. Escribes una pregunta, como “¿quiénes eran los fariseos?”, y en pocos segundos recibes una explicación con referencias a versículos de la Biblia.",
        "El asistente de BibleLeap sabe qué capítulo tienes abierto. Así no tienes que explicar primero dónde estás: pregunta “¿qué quiere decir con este versículo?” y la respuesta trata del texto que tienes delante. Apoya sus respuestas con versículos y solo responde preguntas sobre la Biblia, la historia bíblica, la teología y la vida de fe.",
      ],
    },
    {
      id: "welke-vragen",
      heading: "¿Qué preguntas puedes hacer?",
      body: [
        "Un asistente es más fuerte en el trasfondo: cosas que los primeros lectores sabían y tú no. Estas son las preguntas que más te aportan.",
      ],
      list: [
        {
          title: "Palabras y términos",
          text: "“¿Qué es un publicano?” o “¿Qué significa reconciliación en Romanos 5?” No tienes que interrumpir la lectura para buscarlo.",
        },
        {
          title: "Personas y lugares",
          text: "“¿Quién era Nicodemo?” o “¿Dónde estaba Éfeso y por qué era importante esa ciudad?”",
        },
        {
          title: "Conexiones en el texto",
          text: "“¿Qué pasó justo antes de este capítulo?” o “¿Dónde aparece antes este tema en la Biblia?”",
        },
        {
          title: "Distintas interpretaciones",
          text: "“¿Cómo explican los cristianos este versículo de maneras distintas?” Así pides las opciones, en vez de una sola respuesta que suena más segura de lo que es.",
        },
      ],
      callout:
        "Cuanto más precisa sea tu pregunta, más útil será la respuesta. Menciona el versículo y di qué quieres saber: el significado de una palabra, el trasfondo o la conexión.",
    },
    {
      id: "controleren",
      heading: "Cómo comprobar una respuesta",
      body: [
        "Una IA suena igual de segura cuando se equivoca que cuando acierta. Puede errar una referencia o presentar como cerrada una interpretación discutida. Tres pasos detectan la mayoría de los errores.",
      ],
      steps: [
        {
          title: "Busca los versículos que menciona",
          text: "¿Dicen de verdad lo que afirma el asistente, y el capítulo que los rodea trata también de eso?",
        },
        {
          title: "Pon un comentario al lado",
          text: "¿Llega un intérprete a la misma conclusión sobre el mismo pasaje? Si no, ahí conviene seguir mirando.",
        },
        {
          title: "Habla de lo importante con personas",
          text: "Las preguntas sobre tu fe, una decisión difícil o un duelo son para conversar con alguien que conoces, como un pastor, un anciano de la iglesia o un amigo.",
        },
      ],
    },
    {
      id: "beginnen",
      heading: "¿Cuánto cuesta y cómo empezar?",
      body: [
        `Con una cuenta gratuita puedes hacer ${FREE_AI_DAILY_CAP} preguntas al día. Con Pro son ${PRO_AI_DAILY_CAP} al día. El asistente está junto al texto bíblico en el lector.`,
        "Empieza con un capítulo que ya conozcas, como Lucas 15. Léelo primero por tu cuenta, anota una pregunta que todavía te quede y hazla. Así ves enseguida qué añade el asistente y dónde tú ya ibas por delante.",
      ],
    },
  ],
  faqs: [
    {
      q: "¿Hay una IA bíblica gratis?",
      a: `Sí. En BibleLeap puedes hacer ${FREE_AI_DAILY_CAP} preguntas al día con una cuenta gratuita.`,
    },
    {
      q: "¿Se puede confiar en las respuestas de una IA bíblica?",
      a: "Úsalas como ayuda para el estudio, no como autoridad. Una IA puede equivocarse sin que se note en el tono. Comprueba en la propia Biblia los versículos que menciona y, en las preguntas importantes, pon un comentario al lado.",
    },
    {
      q: "¿En qué se diferencia de un comentario bíblico?",
      a: "Un comentario lo escribe un intérprete con nombre y trayectoria, y recorre el texto en orden. Un asistente responde justo tu pregunta, pero tienes menos certeza de dónde sale la respuesta. Se complementan: el asistente para una duda rápida, el comentario para la explicación.",
    },
  ],
  related: [
    {
      href: "/bijbelstudie/online",
      label: "Estudio bíblico en línea",
      description: "Qué funciona mejor en digital que en papel, y qué no.",
    },
    {
      href: "/bijbelstudie/bijbel-met-uitleg",
      label: "Biblia con explicación",
      description: "Qué clases de explicación hay y cómo usarlas bien.",
    },
    {
      href: "/bijbelstudie/vragen-en-antwoorden",
      label: "Preguntas y respuestas de estudio bíblico",
      description: "Qué preguntar a un texto, desarrollado con tres pasajes.",
    },
    {
      href: "/abonnement",
      label: "Gratis y Pro en comparación",
      description: "Qué es gratis y cuánto cuesta Pro.",
    },
  ],
};
