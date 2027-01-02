/**
 * The shell every email in this project is rendered into.
 *
 * Email HTML is not web HTML. Mail clients strip `<style>` blocks, ignore
 * flexbox and grid, refuse web fonts, and Outlook still lays out with Word's
 * engine - so this is a table, inline CSS, 600px wide, with a system font
 * stack and one image, the logo in the header. That is not conservatism for its own sake; it is the
 * only layout that renders the same in Gmail, Apple Mail and Outlook.
 *
 * Deliberately plain template strings: no MJML, no React Email. Two email
 * types do not justify a build step, and the day they do, `render()` is the
 * only function that changes.
 */

import { tr } from "../i18n";
import { SITE_ORIGIN } from '../channels/email';
import { BRAND } from '../i18n/brand';
import { HAS_IMPRINT } from '../i18n/content';

const TEAL = '#0D9488';
const SLATE_900 = '#0F172A';
const SLATE_600 = '#475569';
const SLATE_400 = '#94A3B8';
const BORDER = '#E2E8F0';
const CANVAS = '#F8FAFC';

const FONT =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export type RenderedEmail = {
  subject: string;
  preheader: string;
  html: string;
  text: string;
};

export type FooterLinks = {
  /** Turns off only the notification type this email belongs to. */
  unsubscribeTypeUrl: string;
  /** Turns off every engagement email. */
  unsubscribeAllUrl: string;
  /** Why this mail came, in one sentence. Defaults to the notifications line. */
  reason?: string;
};

/** `&`, `<`, `>` and quotes, so an interpolated book title cannot break out. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * A teal call-to-action. Built as a bordered table cell rather than a styled
 * `<a>`, because Outlook drops padding on inline elements and the button
 * collapses to bare text.
 */
export function button(label: string, href: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0;">
  <tr>
    <td align="center" bgcolor="${TEAL}" style="border-radius:10px;">
      <a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 26px;font-family:${FONT};font-size:15px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:10px;">${escapeHtml(label)}</a>
    </td>
  </tr>
</table>`;
}

export function paragraph(html: string): string {
  return `<p style="margin:0 0 16px;font-family:${FONT};font-size:15px;line-height:1.6;color:${SLATE_600};">${html}</p>`;
}

/**
 * The footer for engagement email. Transactional mail (password reset,
 * billing) passes no links and gets no unsubscribe block: offering to opt out
 * of a password reset is nonsense, and it invites people to switch off the
 * mail that tells them their payment failed.
 */
function footer(links: FooterLinks | null): string {
  const legal = `<p style="margin:0;font-family:${FONT};font-size:12px;line-height:1.6;color:${SLATE_400};">
  ${BRAND.name} · <a href="${SITE_ORIGIN}/privacybeleid" style="color:${SLATE_400};">${tr("app.instellingen.page.privacybeleid")}</a>${HAS_IMPRINT ? ` · <a href="${SITE_ORIGIN}/impressum" style="color:${SLATE_400};">${tr("components.landing.footer.impressum")}</a>` : ''}
</p>`;

  if (!links) {
    return `<tr><td style="padding:8px 32px 32px;border-top:1px solid ${BORDER};">${legal}</td></tr>`;
  }

  return tr("lib.emailTemplates.layout.tr-td-style-padding-20px-32px", { bORDER: BORDER, fONT: FONT, sLATE_400: SLATE_400, account: escapeHtml(links.reason ?? tr("lib.emailTemplates.layout.je-krijgt-deze-mail-omdat-je")), fONT2: FONT, sLATE_4002: SLATE_400, unsubscribeTypeUrl: escapeHtml(links.unsubscribeTypeUrl), tEAL: TEAL, unsubscribeAllUrl: escapeHtml(links.unsubscribeAllUrl), tEAL2: TEAL, sITE_ORIGIN: SITE_ORIGIN, tEAL3: TEAL, legal: legal });
}

/** logo-pad-full.png has the Dutch name drawn in it; other brands get the mark with the name as text. */
function header(): string {
  const [first, second] = BRAND.mark;
  const logo = first === 'Bijbel'
    ? `<img src="${SITE_ORIGIN}/images/logo-pad-full.png" width="163" height="36" alt="${BRAND.name}" style="display:block;border:0;width:163px;height:36px;font-family:${FONT};font-size:15px;font-weight:700;color:${TEAL};" />`
    : `<img src="${SITE_ORIGIN}/images/icon-192.png" width="36" height="36" alt="" style="display:inline-block;vertical-align:middle;border:0;border-radius:8px;width:36px;height:36px;" /><span style="display:inline-block;vertical-align:middle;margin-left:10px;font-family:${FONT};font-size:22px;font-weight:700;color:${SLATE_900};">${first}<span style="color:${TEAL};">${second}</span></span>`;
  return `<a href="${SITE_ORIGIN}" style="display:inline-block;margin:0 0 24px;text-decoration:none;">${logo}</a>`;
}

/**
 * Wraps body HTML in the shell.
 *
 * `preheader` is the line a client previews next to the subject. It is hidden
 * in the body with zero dimensions - without it the client picks the first
 * visible words instead, which is usually the greeting.
 */
export function render(params: {
  subject: string;
  preheader: string;
  heading: string;
  bodyHtml: string;
  text: string;
  footerLinks?: FooterLinks | null;
}): RenderedEmail {
  const html = `<div style="background-color:${CANVAS};padding:24px 12px;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${escapeHtml(params.preheader)}</div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid ${BORDER};border-radius:14px;">
    <tr>
      <td style="padding:32px 32px 0;">
        ${header()}
        <h1 style="margin:0 0 16px;font-family:${FONT};font-size:21px;line-height:1.35;font-weight:700;color:${SLATE_900};">${escapeHtml(params.heading)}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:0 32px 24px;">${params.bodyHtml}</td>
    </tr>
    ${footer(params.footerLinks ?? null)}
  </table>
</div>`;

  return {
    subject: params.subject,
    preheader: params.preheader,
    html,
    text: HAS_IMPRINT ? `${params.text}\n\n${tr("components.landing.footer.impressum")}: ${SITE_ORIGIN}/impressum` : params.text,
  };
}
