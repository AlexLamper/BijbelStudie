/**
 * The win-back mails: after 3, 7 and 14 days without reading (lib/winback.ts).
 *
 * Engagement mail, so it carries the unsubscribe footer and the cron adds the
 * one-click `List-Unsubscribe` header. Every mail is about this reader: where
 * they left off, their streak, and the verse of the day.
 *
 * Copy rules, as in lib/notificationCopy.ts and the push copy: Dutch, warm, no
 * guilt and no deadline, no exclamation marks, plain hyphens only. The mails
 * never mention the reader's level: the copy stays about the Bible and the
 * reader's own place in it. The third mail says it is the last one.
 */

import { refLabel } from "../i18n/books";
import { tr } from "../i18n";
import { button, escapeHtml, paragraph, render, type FooterLinks, type RenderedEmail } from './layout';
import { BRAND } from "../i18n/brand";

export type WinbackStage = 3 | 7 | 14;

export type WinbackResume =
  | { kind: 'study'; title: string; lessonDay: number }
  /** `book`/`chapter` is what to read next, `lastRead` where the reader was. */
  | { kind: 'chapter'; book: string; chapter: number; lastRead: { book: string; chapter: number } | null };

export type WinbackEmailInput = {
  stage: WinbackStage;
  firstName: string | null;
  resume: WinbackResume | null;
  /** Not used in the copy. */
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
  return refLabel(`${at.book === 'Psalmen' ? 'Psalm' : at.book} ${at.chapter}`);
}

/** "Johannes 4" or "les 3 van Wie is Jezus?". */
export function resumePlace(resume: WinbackResume): string {
  return resume.kind === 'chapter'
    ? chapterName(resume)
    : tr("lib.emailTemplates.winback.les-van", { lessonDay: resume.lessonDay, title: refLabel(resume.title) });
}

function verseBlock(verse: { text: string; reference: string }): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:4px 0 20px;">
  <tr>
    <td style="border-left:3px solid #0D9488;padding:4px 0 4px 16px;">
      <p style="margin:0 0 6px;font-family:Georgia, 'Times New Roman', serif;font-size:16px;line-height:1.6;color:#0F172A;">“${escapeHtml(verse.text)}”</p>
      <p style="margin:0;font-family:${FONT};font-size:13px;font-weight:600;color:#475569;">${escapeHtml(refLabel(verse.reference))}</p>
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
            ? tr("lib.emailTemplates.winback.je-was-gebleven-bij-ligt-voor", { readBefore: readBefore, place: place })
            : tr("lib.emailTemplates.winback.ligt-voor-je-klaar", { place: place })
          : tr("lib.emailTemplates.winback.je-was-gebleven-bij-je-gaat", { place: place })
        : tr("lib.emailTemplates.winback.je-hebt-een-paar-dagen-niet"),
    ];
    lines.push(tr("lib.emailTemplates.winback.een-paar-minuten-in-de-bijbel", { goal: goal }));
    return {
      subject: place ? tr("lib.emailTemplates.winback.verder-met", { place: place }) : tr("lib.emailTemplates.winback.even-tijd-voor-het-woord"),
      preheader: place ? tr("lib.emailTemplates.winback.ligt-voor-je-klaar-minuten-is", { place: place, goal: goal }) : tr("lib.emailTemplates.winback.minuten-is-genoeg-om-weer-te", { goal: goal }),
      heading: place ? tr("lib.emailTemplates.winback.verder-met", { place: place }) : tr("lib.emailTemplates.winback.zin-in-een-korte-lezing"),
      lines,
      cta: place ? tr("lib.emailTemplates.winback.verder-lezen") : tr("lib.emailTemplates.winback.begin-met-lezen"),
    };
  }

  if (input.stage === 7) {
    const lines = [
      input.lostStreak && input.lostStreak >= 3
        ? tr("lib.emailTemplates.winback.het-is-een-week-geleden-dat", { lostStreak: input.lostStreak })
        : tr("lib.emailTemplates.winback.het-is-een-week-geleden-dat-2"),
    ];
    lines.push(tr("lib.emailTemplates.winback.gods-woord-ligt-voor-je-klaar-2", { goal: goal }));
    if (place) lines.push(tr("lib.emailTemplates.winback.je-kunt-gewoon-verder-met", { place: place }));
    return {
      subject: place ? tr("lib.emailTemplates.winback.even-terug-naar", { place: place }) : tr("lib.emailTemplates.winback.gods-woord-ligt-voor-je-klaar"),
      preheader: place ? tr("lib.emailTemplates.winback.verder-met-minuten-is-genoeg", { place: place, goal: goal }) : tr("lib.emailTemplates.winback.minuten-is-genoeg", { goal: goal }),
      heading: tr("lib.emailTemplates.winback.even-terug-naar-de-bijbel"),
      lines,
      cta: place ? tr("lib.emailTemplates.winback.verder-lezen") : tr("lib.emailTemplates.winback.open-bijbelstudie"),
    };
  }

  const lines = [
    place
      ? tr("lib.emailTemplates.winback.twee-weken-is-lang-maar-er", { place: place })
      : tr("lib.emailTemplates.winback.twee-weken-is-lang-maar-er-2"),
    goal > 5
      ? tr("lib.emailTemplates.winback.tip-zet-je-dagdoel-een-tijdje")
      : tr("lib.emailTemplates.winback.vijf-minuten-per-dag-is-genoeg"),
    tr("lib.emailTemplates.winback.dit-is-de-laatste-mail-hierover"),
  ];
  return {
    subject: tr("lib.emailTemplates.winback.zullen-we-weer-een-stukje-lezen"),
    preheader: tr("lib.emailTemplates.winback.geen-achterstand-gewoon-opnieuw-beginnen"),
    heading: tr("lib.emailTemplates.winback.begin-gewoon-opnieuw-op-je-eigen"),
    lines,
    cta: tr("lib.emailTemplates.winback.terug-naar-bijbelstudie"),
  };
}

export function winbackSubject(input: WinbackEmailInput): string {
  return copyFor(input).subject;
}

export function renderWinbackEmail(input: WinbackEmailInput): RenderedEmail {
  const copy = copyFor(input);
  const hello = input.firstName ? tr("lib.emailTemplates.winback.hoi", { firstName: input.firstName }) : tr("lib.emailTemplates.winback.hoi-2");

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
    ...(input.verse ? [`"${input.verse.text}" ${refLabel(input.verse.reference)}`, ''] : []),
    ...rest.flatMap((line) => [line, '']),
    `${copy.cta}: ${input.ctaUrl}`,
    '',
    BRAND.name,
    '',
    tr("lib.emailTemplates.winback.deze-mails-uitzetten", { unsubscribeTypeUrl: input.footer.unsubscribeTypeUrl }),
    tr("lib.emailTemplates.winback.alle-e-mails-uitzetten", { unsubscribeAllUrl: input.footer.unsubscribeAllUrl }),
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
