/**
 * The password-reset email.
 *
 * Transactional, so no unsubscribe footer: nobody opts out of being able to
 * get back into their own account.
 *
 * The copy states the validity window and says plainly what to do if the
 * request was not theirs. That second line is the one that stops a reset mail
 * reading like a phishing attempt, which is the main reason people ignore them
 * and then mail support instead.
 */

import { tr } from "../i18n";
import { button, escapeHtml, paragraph, render, type RenderedEmail } from './layout';
import { BRAND } from "../i18n/brand";

/** Kept in step with `RESET_TOKEN_TTL_MS` in the forgot-password route. */
export const RESET_VALIDITY_TEXT = tr("lib.emailTemplates.passwordReset.een-uur");

export function renderPasswordResetEmail(params: {
  name: string;
  resetUrl: string;
}): RenderedEmail {
  const first = params.name.trim().split(/\s+/)[0] || '';

  const bodyHtml = [
    // `paragraph` takes HTML, so anything interpolated into it is escaped here.
    // The display name is user-supplied and reaches an inbox unfiltered
    // otherwise.
    paragraph(first ? tr("lib.emailTemplates.passwordReset.hallo", { first: escapeHtml(first) }) : tr("lib.emailTemplates.passwordReset.hallo-zonder-naam")),
    paragraph(
      tr("lib.emailTemplates.passwordReset.je-hebt-gevraagd-om-je-wachtwoord"),
    ),
    button(tr("lib.emailTemplates.passwordReset.nieuw-wachtwoord-instellen"), params.resetUrl),
    paragraph(tr("lib.emailTemplates.passwordReset.deze-link-werkt-en-kan-een", { rESET_VALIDITY_TEXT: RESET_VALIDITY_TEXT })),
    paragraph(
      tr("lib.emailTemplates.passwordReset.heb-je-dit-niet-zelf-aangevraagd"),
    ),
  ].join('\n');

  const text = [
    first ? tr("lib.emailTemplates.passwordReset.hallo", { first: first }) : tr("lib.emailTemplates.passwordReset.hallo-zonder-naam"),
    '',
    tr("lib.emailTemplates.passwordReset.je-hebt-gevraagd-om-je-wachtwoord-2"),
    '',
    params.resetUrl,
    '',
    tr("lib.emailTemplates.passwordReset.deze-link-werkt-en-kan-een", { rESET_VALIDITY_TEXT: RESET_VALIDITY_TEXT }),
    '',
    tr("lib.emailTemplates.passwordReset.heb-je-dit-niet-zelf-aangevraagd"),
    '',
    BRAND.name,
  ].join('\n');

  return render({
    subject: tr("lib.emailTemplates.passwordReset.je-wachtwoord-opnieuw-instellen"),
    preheader: tr("lib.emailTemplates.passwordReset.de-link-werkt", { rESET_VALIDITY_TEXT: RESET_VALIDITY_TEXT }),
    heading: tr("lib.emailTemplates.passwordReset.stel-een-nieuw-wachtwoord-in"),
    bodyHtml,
    text,
    footerLinks: null,
  });
}
