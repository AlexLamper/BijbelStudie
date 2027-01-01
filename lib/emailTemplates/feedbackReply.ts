/**
 * The maker's answer to one piece of feedback.
 *
 * Transactional in the sense that matters here: the reader asked something
 * and this is the answer, so there is no unsubscribe footer. It is sent from a
 * sender a person can reply to (`FEEDBACK_REPLY_FROM`, `FEEDBACK_REPLY_TO`),
 * which is the whole point - a conversation, not a notification.
 *
 * The reply body is the admin's plain text. It is escaped and its line breaks
 * kept, never interpreted as HTML. The reader's own words are quoted back
 * (shortened) so the answer makes sense weeks later in an inbox.
 */

import { tr } from "../i18n";
import { SITE_ORIGIN } from '../channels/email';
import { button, escapeHtml, paragraph, render, type RenderedEmail } from './layout';
import { BRAND } from "../i18n/brand";

const QUOTE_MAX = 300;

function toHtmlLines(text: string): string {
  return escapeHtml(text).replace(/\r?\n/g, '<br />');
}

export function renderFeedbackReplyEmail(params: {
  name: string;
  reply: string;
  originalMessage: string;
  subject?: string;
}): RenderedEmail {
  const first = params.name.trim().split(/\s+/)[0] || '';
  const greeting = first ? tr("lib.emailTemplates.feedbackReply.hallo", { first: first }) : tr("lib.emailTemplates.feedbackReply.hallo-2");
  const original = params.originalMessage.trim();
  const quote = original.length > QUOTE_MAX ? `${original.slice(0, QUOTE_MAX).trimEnd()}...` : original;
  const mineUrl = `${SITE_ORIGIN}/feedback?tab=mijn`;

  const bodyHtml = [
    paragraph(escapeHtml(greeting)),
    paragraph(toHtmlLines(params.reply.trim())),
    quote
      ? tr("lib.emailTemplates.feedbackReply.p-style-margin-0-0-16px", { quote: toHtmlLines(quote) })
      : '',
    button(tr("lib.emailTemplates.feedbackReply.bekijk-je-feedback"), mineUrl),
    paragraph(tr("lib.emailTemplates.feedbackReply.je-kunt-gewoon-op-deze-mail")),
  ]
    .filter(Boolean)
    .join('\n');

  const text = [
    greeting,
    '',
    params.reply.trim(),
    '',
    ...(quote ? [tr("lib.emailTemplates.feedbackReply.je-schreef", { quote: quote }), ''] : []),
    tr("lib.emailTemplates.feedbackReply.bekijk-je-feedback-2", { mineUrl: mineUrl }),
    '',
    tr("lib.emailTemplates.feedbackReply.je-kunt-gewoon-op-deze-mail"),
    '',
    BRAND.name,
  ].join('\n');

  const topic = params.subject?.trim();
  return render({
    subject: topic ? tr("lib.emailTemplates.feedbackReply.antwoord-op-je-feedback", { slice: topic.slice(0, 80) }) : tr("lib.emailTemplates.feedbackReply.antwoord-op-je-feedback-2"),
    preheader: params.reply.trim().slice(0, 90),
    heading: tr("lib.emailTemplates.feedbackReply.antwoord-op-je-feedback-2"),
    bodyHtml,
    text,
    footerLinks: null,
  });
}
