/**
 * "Je betaling is niet gelukt" - sent once, on the first failed Stripe invoice
 * of a billing problem (lib/subscriptionSync.ts `markBillingIssue`). Alex, Dec
 * 2026: a subscriber was lost on 1 Nov after a failed payment nobody told them
 * about.
 *
 * Transactional, so no unsubscribe footer. The tone is calm on purpose: most
 * failures are an expired card or a full balance, not someone leaving, and Pro
 * keeps working while Stripe retries.
 */

import { tr } from "../i18n";
import { button, escapeHtml, paragraph, render, type RenderedEmail } from './layout';
import { BRAND } from "../i18n/brand";

export function renderPaymentFailedEmail(params: {
  name: string;
  /** Stripe's hosted invoice page, or the subscription page as a fallback. */
  payUrl: string;
  /** "EUR 9,99" or null when unknown. */
  amount: string | null;
}): RenderedEmail {
  const first = params.name.trim().split(/\s+/)[0] || '';
  const what = params.amount ? tr("lib.emailTemplates.paymentFailed.de-betaling-van", { amount: params.amount }) : tr("lib.emailTemplates.paymentFailed.de-betaling");

  const bodyHtml = [
    paragraph(first ? tr("lib.emailTemplates.paymentFailed.hallo", { first: escapeHtml(first) }) : tr("lib.emailTemplates.paymentFailed.hallo-zonder-naam")),
    paragraph(
      tr("lib.emailTemplates.paymentFailed.we-konden-voor-je-bijbelstudie-pro", { what: escapeHtml(what) }),
    ),
    paragraph(tr("lib.emailTemplates.paymentFailed.je-pro-blijft-voorlopig-gewoon-werken")),
    button(tr("lib.emailTemplates.paymentFailed.betaling-opnieuw-proberen"), params.payUrl),
    paragraph(tr("lib.emailTemplates.paymentFailed.wil-je-een-andere-kaart-of")),
    paragraph(tr("lib.emailTemplates.paymentFailed.vragen-beantwoord-gerust-deze-mail-dan")),
  ].join('\n');

  const text = [
    first ? tr("lib.emailTemplates.paymentFailed.hallo", { first: first }) : tr("lib.emailTemplates.paymentFailed.hallo-zonder-naam"),
    '',
    tr("lib.emailTemplates.paymentFailed.we-konden-voor-je-bijbelstudie-pro", { what: what }),
    '',
    tr("lib.emailTemplates.paymentFailed.je-pro-blijft-voorlopig-gewoon-werken-2"),
    '',
    params.payUrl,
    '',
    tr("lib.emailTemplates.paymentFailed.wil-je-een-andere-kaart-of-2"),
    '',
    tr("lib.emailTemplates.paymentFailed.vragen-beantwoord-gerust-deze-mail-dan"),
    '',
    BRAND.name,
  ].join('\n');

  return render({
    subject: tr("lib.emailTemplates.paymentFailed.je-betaling-voor-bijbelstudie-pro-is"),
    preheader: tr("lib.emailTemplates.paymentFailed.probeer-het-opnieuw-dan-blijft-je"),
    heading: tr("lib.emailTemplates.paymentFailed.je-betaling-is-niet-gelukt"),
    bodyHtml,
    text,
    footerLinks: null,
  });
}
