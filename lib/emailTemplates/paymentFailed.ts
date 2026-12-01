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

import { button, escapeHtml, paragraph, render, type RenderedEmail } from './layout';

export function renderPaymentFailedEmail(params: {
  name: string;
  /** Stripe's hosted invoice page, or the subscription page as a fallback. */
  payUrl: string;
  /** "EUR 9,99" or null when unknown. */
  amount: string | null;
}): RenderedEmail {
  const first = params.name.trim().split(/\s+/)[0] || 'daar';
  const what = params.amount ? `de betaling van ${params.amount}` : 'de betaling';

  const bodyHtml = [
    paragraph(`Hallo ${escapeHtml(first)},`),
    paragraph(
      `We konden ${escapeHtml(what)} voor je BijbelStudie Pro-abonnement niet afschrijven. Dat gebeurt vaak als een kaart verlopen is of er even te weinig saldo was.`,
    ),
    paragraph('Je Pro blijft voorlopig gewoon werken. Probeer het opnieuw, dan kun je zonder onderbreking verder met lezen en studeren.'),
    button('Betaling opnieuw proberen', params.payUrl),
    paragraph('Wil je een andere kaart of betaalmethode gebruiken? Dat kan via dezelfde knop.'),
    paragraph('Vragen? Beantwoord gerust deze mail, dan helpen we je verder.'),
  ].join('\n');

  const text = [
    `Hallo ${first},`,
    '',
    `We konden ${what} voor je BijbelStudie Pro-abonnement niet afschrijven. Dat gebeurt vaak als een kaart verlopen is of er even te weinig saldo was.`,
    '',
    'Je Pro blijft voorlopig gewoon werken. Probeer het opnieuw, dan kun je zonder onderbreking verder met lezen en studeren:',
    '',
    params.payUrl,
    '',
    'Wil je een andere kaart of betaalmethode gebruiken? Dat kan via dezelfde link.',
    '',
    'Vragen? Beantwoord gerust deze mail, dan helpen we je verder.',
    '',
    'BijbelStudie',
  ].join('\n');

  return render({
    subject: 'Je betaling voor BijbelStudie Pro is niet gelukt',
    preheader: 'Probeer het opnieuw, dan blijft je Pro gewoon doorlopen.',
    heading: 'Je betaling is niet gelukt',
    bodyHtml,
    text,
    footerLinks: null,
  });
}
