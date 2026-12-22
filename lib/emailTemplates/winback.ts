/**
 * The win-back mails: after 3, 7 and 14 days without reading (lib/winback.ts).
 *
 * Engagement mail, so it carries the unsubscribe footer and the cron adds the
 * one-click `List-Unsubscribe` header. Every mail is about this reader: where
 * they left off, their streak or level, and the verse of the day.
 *
 * Copy rules, as in lib/notificationCopy.ts and the push copy: Dutch, warm, no
 * guilt and no deadline, no exclamation marks, plain hyphens only. A level is
 * never at stake. The mails never mention the progress tree: the copy stays
 * about the Bible and the reader's own place in it. The third mail says it is
 * the last one.
 */

import { button, escapeHtml, paragraph, render, type FooterLinks, type RenderedEmail } from './layout';

export type WinbackStage = 3 | 7 | 14;

export type WinbackResume =
  | { kind: 'study'; title: string; lessonDay: number }
  /** `book`/`chapter` is what to read next, `lastRead` where the reader was. */
  | { kind: 'chapter'; book: string; chapter: number; lastRead: { book: string; chapter: number } | null };

export type WinbackEmailInput = {
  stage: WinbackStage;
  firstName: string | null;
  resume: WinbackResume | null;
  /** Null when the reader switched the tree off. Not used in the copy. */
  tree: { thirsty: boolean } | null;
  level: number;
  /** The run that ended while they were away, when it was worth naming (3+ days). */
  lostStreak: number | null;
  goalMinutes: number;
  verse: { text: string; reference: string } | null;
  /** The button's (tracked) link. */
  ctaUrl: string;
  footer: FooterLinks;
};

const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/** "Psalm 7", not "Psalmen 7": one psalm is singular. */
function chapterName(at: { book: string; chapter: number }): string {
  return `${at.book === 'Psalmen' ? 'Psalm' : at.book} ${at.chapter}`;
}

/** "Johannes 4" or "les 3 van Wie is Jezus?". */
export function resumePlace(resume: WinbackResume): string {
  return resume.kind === 'chapter'
    ? chapterName(resume)
    : `les ${resume.lessonDay} van ${resume.title}`;
}

function verseBlock(verse: { text: string; reference: string }): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:4px 0 20px;">
  <tr>
    <td style="border-left:3px solid #0D9488;padding:4px 0 4px 16px;">
      <p style="margin:0 0 6px;font-family:Georgia, 'Times New Roman', serif;font-size:16px;line-height:1.6;color:#0F172A;">“${escapeHtml(verse.text)}”</p>
      <p style="margin:0;font-family:${FONT};font-size:13px;font-weight:600;color:#475569;">${escapeHtml(verse.reference)}</p>
    </td>
  </tr>
</table>`;
}

type Copy = {
  subject: string;
  preheader: string;
  heading: string;
  lines: string[];
  cta: string;
};

function copyFor(input: WinbackEmailInput): Copy {
  const place = input.resume ? resumePlace(input.resume) : null;
  const goal = input.goalMinutes;
  const level = input.level;
  // Where the reader was, only when it differs from what comes next (past
  // Openbaring 22 there is no next chapter).
  const readBefore =
    input.resume?.kind === 'chapter' && input.resume.lastRead && chapterName(input.resume.lastRead) !== place
      ? chapterName(input.resume.lastRead)
      : null;

  if (input.stage === 3) {
    const lines = [
      place
        ? input.resume!.kind === 'chapter'
          ? readBefore
            ? `Je was gebleven bij ${readBefore}. ${place} ligt voor je klaar.`
            : `${place} ligt voor je klaar.`
          : `Je was gebleven bij ${place}. Je gaat verder precies waar je stopte.`
        : 'Je hebt een paar dagen niet gelezen. Geen probleem: je pakt het op wanneer het jou uitkomt.',
    ];
    lines.push(`Een paar minuten in de Bijbel is genoeg. Je dagdoel is ${goal} minuten, meer hoeft niet.`);
    return {
      subject: place ? `Verder met ${place}?` : 'Even tijd voor het Woord?',
      preheader: place ? `${place} ligt voor je klaar. ${goal} minuten is genoeg.` : `${goal} minuten is genoeg om weer te beginnen.`,
      heading: place ? `Verder met ${place}?` : 'Zin in een korte lezing?',
      lines,
      cta: place ? 'Verder lezen' : 'Begin met lezen',
    };
  }

  if (input.stage === 7) {
    const lines = [
      input.lostStreak && input.lostStreak >= 3
        ? `Het is een week geleden dat je las. Je reeks van ${input.lostStreak} dagen is gestopt, maar alles wat je hebt opgebouwd blijft staan: je bent nog steeds niveau ${level}.`
        : `Het is een week geleden dat je las. Je bent nog steeds niveau ${level}, en dat blijft zo.`,
    ];
    lines.push(`Gods Woord ligt voor je klaar. ${goal} minuten lezen is genoeg om de draad weer op te pakken.`);
    if (place) lines.push(`Je kunt gewoon verder met ${place}.`);
    return {
      subject: place ? `Even terug naar ${place}?` : 'Gods Woord ligt voor je klaar',
      preheader: place ? `Verder met ${place}, ${goal} minuten is genoeg.` : `${goal} minuten is genoeg.`,
      heading: 'Even terug naar de Bijbel?',
      lines,
      cta: place ? 'Verder lezen' : 'Open BijbelStudie',
    };
  }

  const lines = [
    place
      ? `Twee weken is lang, maar er is geen achterstand om in te halen. Je kunt verder met ${place}, of je leest alleen de tekst van vandaag.`
      : 'Twee weken is lang, maar er is geen achterstand om in te halen. Lees gewoon de tekst van vandaag, en kijk dan verder.',
    goal > 5
      ? 'Tip: zet je dagdoel een tijdje op 5 minuten. Klein beginnen werkt het best.'
      : 'Vijf minuten per dag is genoeg.',
    `Je staat nog op niveau ${level}, dat blijft van jou.`,
    'Dit is de laatste mail hierover. Daarna laten we je met rust tot je zelf weer langskomt.',
  ];
  return {
    subject: 'Nog steeds welkom bij BijbelStudie',
    preheader: 'Geen achterstand, gewoon opnieuw beginnen.',
    heading: 'Begin gewoon opnieuw, op je eigen tempo',
    lines,
    cta: 'Terug naar BijbelStudie',
  };
}

export function winbackSubject(input: WinbackEmailInput): string {
  return copyFor(input).subject;
}

export function renderWinbackEmail(input: WinbackEmailInput): RenderedEmail {
  const copy = copyFor(input);
  const hello = input.firstName ? `Hoi ${input.firstName},` : 'Hoi,';

  // The verse sits after the first line: it is the reason to open the app,
  // not a closing ornament.
  const [first, ...rest] = copy.lines;
  const bodyHtml = [
    paragraph(escapeHtml(hello)),
    paragraph(escapeHtml(first)),
    input.verse ? verseBlock(input.verse) : '',
    ...rest.map((line) => paragraph(escapeHtml(line))),
    button(copy.cta, input.ctaUrl),
  ]
    .filter(Boolean)
    .join('\n');

  const text = [
    hello,
    '',
    first,
    '',
    ...(input.verse ? [`"${input.verse.text}" ${input.verse.reference}`, ''] : []),
    ...rest.flatMap((line) => [line, '']),
    `${copy.cta}: ${input.ctaUrl}`,
    '',
    'BijbelStudie',
    '',
    `Deze mails uitzetten: ${input.footer.unsubscribeTypeUrl}`,
    `Alle e-mails uitzetten: ${input.footer.unsubscribeAllUrl}`,
  ].join('\n');

  return render({
    subject: copy.subject,
    preheader: copy.preheader,
    heading: copy.heading,
    bodyHtml,
    text,
    footerLinks: input.footer,
  });
}
