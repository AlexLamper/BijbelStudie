import { tr } from "../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/authOptions";
import connectMongoDB from "../../../lib/mongodb";
import Feedback from "../../../models/Feedback";
import { findUserByEmail, normaliseEmail } from "../../../lib/userLookup";
import { sendEmail } from "../../../lib/channels/email";
import { escapeHtml, paragraph, render } from "../../../lib/emailTemplates/layout";
import { hitLimits } from "../../../lib/sharedLimit";
import { LIMITS } from "../../../lib/limits";
import { clientIp } from "../../../lib/rateLimit";
import { BRAND } from "../../../lib/i18n/brand";
import { HAS_IMPRINT } from "../../../lib/i18n/content";
import { INTL_LOCALE, SITE_TIME_ZONE } from "../../../lib/i18n/locale";
import { POST as cancelSubscription } from "../subscription/cancel/route";

/**
 * Receives a cancellation (§ 312k BGB) or withdrawal (§ 356a BGB) from
 * /kuendigen and /widerruf, without a login.
 *
 * The declaration is kept in the feedback inbox (/beheer/feedback), mailed to
 * the owner and confirmed by mail to the address given. The answer is the same
 * whether or not an account exists.
 *
 * Only a signed-in reader cancelling their own address is processed at once,
 * and only an ordinary cancellation as soon as possible. Anyone can type
 * someone else's address here, so all other cases are handled by hand, as is
 * every withdrawal (there is money to pay back).
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: NextRequest) {
  if (!HAS_IMPRINT) return new NextResponse(null, { status: 404 });

  const body = (await request.json().catch(() => null)) ?? {};
  const withdrawal = body.kind === "widerruf";
  const name = clean(body.name, 120).replace(/\s+/g, " ");
  const email = clean(body.email, 200);
  const extraordinary = !withdrawal && body.type === "extraordinary";
  const reason = extraordinary ? clean(body.reason, 1000) : "";
  const onDate = !withdrawal && body.when === "date";
  const date = onDate ? clean(body.date, 10) : "";

  if (
    (!withdrawal && body.kind !== "kuendigung") || !name || !EMAIL_PATTERN.test(email) ||
    (extraordinary && !reason) || (onDate && !/^\d{4}-\d{2}-\d{2}$/.test(date))
  ) {
    return NextResponse.json({ error: tr("app.api.kuendigen.route.vul-alle-velden-in") }, { status: 400 });
  }

  const failed = tr("app.api.kuendigen.route.versturen-mislukt", { email: BRAND.email });

  const allowed = await hitLimits([
    [LIMITS.contractIp, clientIp(request)],
    [LIMITS.contractAddress, normaliseEmail(email)],
    [LIMITS.contractGlobalDay, "all"],
  ]);
  if (!allowed.allowed) return NextResponse.json({ error: failed }, { status: 429 });

  const received = new Date();
  const receivedText = new Intl.DateTimeFormat(INTL_LOCALE, {
    timeZone: SITE_TIME_ZONE, day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short",
  }).format(received);

  // The declaration in the reader's words: on screen, in both mails and in the inbox.
  const lines = [
    withdrawal ? tr("app.api.kuendigen.route.ik-herroep") : tr("app.api.kuendigen.route.ik-zeg-op"),
    tr("app.api.kuendigen.route.naam", { name }),
    tr("app.api.kuendigen.route.e-mail", { email }),
    ...(withdrawal ? [] : [
      extraordinary
        ? tr("app.api.kuendigen.route.om-een-belangrijke-reden", { reason })
        : tr("app.api.kuendigen.route.gewone-opzegging"),
      onDate
        // A calendar date, so no time zone may shift it.
        ? tr("app.api.kuendigen.route.per-datum", { date: date.split("-").reverse().join("-") })
        : tr("app.api.kuendigen.route.zo-snel-mogelijk"),
    ]),
  ];

  // Proven to be the owner: signed in with this very address.
  let userId: unknown;
  let cancelDate: string | null = null;
  try {
    const session = await getServerSession(authOptions);
    const own = session?.user?.email;
    if (own && normaliseEmail(own) === normaliseEmail(email)) {
      await connectMongoDB();
      userId = (await findUserByEmail(own))?._id;
      if (!withdrawal && !extraordinary && !onDate) {
        const response = await cancelSubscription(
          new NextRequest(request.url, { method: "POST", body: "{}" }),
        );
        if (response.ok) cancelDate = (await response.json()).cancelDate ?? null;
      }
    }
  } catch (err) {
    console.error("[kuendigen] Niet automatisch verwerkt:", err); // i18n-ignore
  }

  // For the owner, so Dutch like the rest of the admin.
  const subject = withdrawal ? "Herroeping (Widerruf)" : "Opzegging (Kündigung)"; // i18n-ignore
  const todo = cancelDate
    ? "Automatisch opgezegd aan het eind van de periode (ingelogde eigenaar)." // i18n-ignore
    : "HANDMATIG VERWERKEN. Controleer eerst of de afzender de eigenaar van het account is."; // i18n-ignore
  const record = [`Ontvangen: ${received.toISOString()}`, ...lines, todo].join("\n"); // i18n-ignore

  let stored = false;
  try {
    await connectMongoDB();
    await Feedback.create({
      userId,
      contactName: name,
      contactEmail: email,
      category: "other",
      subject,
      message: record,
      page: withdrawal ? "/widerruf" : "/kuendigen",
      context: { platform: "web" },
    });
    stored = true;
  } catch (err) {
    console.error("[kuendigen] Niet opgeslagen:", err); // i18n-ignore
  }

  const notice = await sendEmail({
    to: BRAND.email,
    replyTo: email,
    subject: `${subject} - ${BRAND.name}`,
    html: `<pre style="white-space:pre-wrap">${escapeHtml(record)}</pre>`,
    text: record,
  });
  if (notice.status === "failed") console.error(`[kuendigen] Melding niet verzonden: ${notice.error}`); // i18n-ignore

  // Nothing kept and nothing sent: say so, never confirm what is lost.
  if (!stored && notice.status !== "sent") return NextResponse.json({ error: failed }, { status: 500 });

  const title = withdrawal
    ? tr("app.api.kuendigen.route.ontvangst-herroeping")
    : tr("app.api.kuendigen.route.ontvangst-opzegging");
  const confirmation = [tr("app.api.kuendigen.route.ontvangen-op", { time: receivedText }), ...lines];
  const mail = render({
    subject: title,
    preheader: title,
    heading: title,
    bodyHtml: confirmation.map((line) => paragraph(escapeHtml(line))).join("\n"),
    text: [...confirmation, "", BRAND.name].join("\n"),
  });
  const sent = await sendEmail({ to: email, replyTo: BRAND.email, ...mail });
  if (sent.status === "failed") console.error(`[kuendigen] Bevestiging niet verzonden: ${sent.error}`); // i18n-ignore

  return NextResponse.json({
    receivedAt: received.toISOString(),
    mailed: sent.status === "sent",
    cancelDate,
    lines,
  });
}
