import { tr } from "../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/authOptions";
import { CLOUD_VOICES, getCloudVoice, VOICE_LANG } from "../../../lib/cloudVoices";
import connectMongoDB from "../../../lib/mongodb";
import TtsUsage from "../../../models/TtsUsage";
import User from "../../../models/User";
import { resolveIsPro, type PremiumUserFields } from "../../../lib/mobilePremium";
import { isAdminEmail } from "../../../lib/adminEmails";
import { personalLimitReason, type Limits } from "../../../lib/entitlements";
import { accountLimits, type ReverseTrialFields } from "../../../lib/reverseTrialRules";
import { claimAllowance, recordTrialUsage, spendTtsChars } from "../../../lib/reverseTrial";
import { hitLimits } from "../../../lib/sharedLimit";
import { LIMITS } from "../../../lib/limits";

const MAX_CHARS_PER_REQUEST = 4500;
const MONTHLY_CAP = 800_000; // hard cap (Google free tier = 1,000,000 chars/maand Wavenet)
const DEFAULT_VOICE = "diana";

/**
 * Google’s `error.details[0].reason` → a Dutch line the reader can act on.
 *
 * These are all beheerder-side configuration faults, not something the reader
 * did wrong, so each one says plainly that voorlezen is off right now rather
 * than pretending it was a hiccup. BILLING_DISABLED is the common one: Cloud
 * Text-to-Speech has a free monthly tier but still refuses every call until a
 * billing account is attached to the project.
 */
const GOOGLE_ERROR_HINTS: Record<string, string> = {
  BILLING_DISABLED:
    tr("app.api.tts.route.voorlezen-staat-uit-er-is-nog") +
    tr("app.api.tts.route.cloud-text-to-speech-weigert-elke") +
    tr("app.api.tts.route.gebruik-zolang-een-browser-stem"),
  API_KEY_HTTP_REFERRER_BLOCKED:
    tr("app.api.tts.route.de-api-key-heeft-http-referrer") +
    tr("app.api.tts.route.zet-application-restrictions-op-none-in"),
  API_KEY_SERVICE_BLOCKED:
    tr("app.api.tts.route.de-api-key-is-niet-toegestaan"),
  SERVICE_DISABLED:
    tr("app.api.tts.route.de-cloud-text-to-speech-api"),
  RATE_LIMIT_EXCEEDED:
    tr("app.api.tts.route.de-limiet-van-google-is-even"),
};

const GENERIC_GOOGLE_HINT =
  tr("app.api.tts.route.de-voorleesdienst-weigerde-de-aanvraag-probeer");

/**
 * The cloud voices are billed per character, so they are a Pro feature. A free
 * reader still has voorlezen through the browser's own voice (hooks/useTTS.ts),
 * which costs nothing - only this route is gated. Resolved from the account
 * through `resolveIsPro` (Stripe, App Store or admin), like every other gate.
 *
 * One exception: an account whose personal limit after the reverse trial is
 * audio keeps one natural-voice reading a day (TINY_AUDIO_PER_DAY, counted per
 * reading the browser names, with TINY_TTS_DAILY_CHARS behind it).
 */
type TtsAccount = { userId: unknown; isPro: boolean; limits: Limits; trial: ReverseTrialFields | null };

async function ttsAccount(email: string): Promise<TtsAccount | null> {
  await connectMongoDB();
  const user = await User.findOne({ email })
    .select("subscribed storePremium isAdmin reverseTrial")
    .lean<PremiumUserFields & { _id: unknown; reverseTrial?: ReverseTrialFields }>();
  if (!user) return null;
  const isPro = resolveIsPro(user, isAdminEmail(email));
  const trial = user.reverseTrial?.startedAt ? user.reverseTrial : null;
  return { userId: user._id, isPro, limits: accountLimits(trial, isPro, new Date()), trial };
}

/** Whether this account may use a natural voice at all (Pro, or a daily audio allowance). */
function mayUseCloud(account: TtsAccount | null): boolean {
  return Boolean(account && (account.isPro || (account.limits.audioPerDay ?? 0) > 0));
}

function currentMonth(): string {
  const d = new Date();
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: tr("app.api.tts.route.niet-geauthenticeerd") }, { status: 401 });
    }

    const apiKey = process.env.GOOGLE_TTS_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: tr("app.api.tts.route.tts-niet-geconfigureerd") }, { status: 503 });
    }

    const account = await ttsAccount(session.user.email);
    if (!mayUseCloud(account) || !account) {
      return NextResponse.json(
        {
          error: tr("app.api.tts.route.de-natuurlijke-voorleesstemmen-horen-bij-pro"),
          hint: tr("app.api.tts.route.de-natuurlijke-voorleesstemmen-horen-bij-pro-2"),
          code: "PRO_REQUIRED",
        },
        { status: 403 },
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body.text !== "string") {
      return NextResponse.json({ error: tr("app.api.tts.route.tekst-ontbreekt") }, { status: 400 });
    }

    const text: string = body.text;
    if (text.length === 0) {
      return NextResponse.json({ error: tr("app.api.tts.route.lege-tekst") }, { status: 400 });
    }

    // Which reading this chunk belongs to, as the browser names it
    // (hooks/useTTS.ts): the first chunk of a reading counts once for the
    // reverse trial, and the personal audio allowance is one reading a day.
    const reading = typeof body.reading === "string" ? body.reading.slice(0, 64) : "";
    const firstPart = body.part === 0;
    if (account.isPro) {
      if (firstPart) void recordTrialUsage(account.userId, "audio", account.trial);
    } else {
      const refuse = () =>
        NextResponse.json(
          { error: personalLimitReason("audio"), code: "PERSONAL_LIMIT", feature: "audio" },
          { status: 403 },
        );
      if (!reading) return refuse();
      const claim = await claimAllowance(account.userId, "audio", `tts:${reading}`, account.limits.audioPerDay ?? 0);
      if (!claim.allowed) return refuse();
      if (!(await spendTtsChars(account.userId, text.length))) return refuse();
    }
    if (text.length > MAX_CHARS_PER_REQUEST) {
      return NextResponse.json(
        { error: tr("app.api.tts.route.tekst-te-lang-max-tekens-ontvangen", { mAX_CHARS_PER_REQUEST: MAX_CHARS_PER_REQUEST, text: text.length }) },
        { status: 413 },
      );
    }

    const voiceId: string = typeof body.voice === "string" ? body.voice : DEFAULT_VOICE;
    const voice = getCloudVoice(voiceId);
    if (!voice) {
      return NextResponse.json({ error: tr("app.api.tts.route.onbekende-stem") }, { status: 400 });
    }

    const rate = typeof body.rate === "number" && body.rate >= 0.5 && body.rate <= 2 ? body.rate : 1;

    // One account may not use up the month for everybody.
    const own = String(account.userId);
    const personalCap = await hitLimits([
      [LIMITS.ttsAccountDay, own, text.length],
      [LIMITS.ttsAccountMonth, own, text.length],
    ]);
    if (!personalCap.allowed) {
      return NextResponse.json(
        {
          error: tr("app.api.tts.route.voorleeslimiet-bereikt"),
          hint: tr("app.api.tts.route.je-hebt-voor-nu-het-maximum"),
        },
        { status: 429 },
      );
    }

    // ── Hard cap check ─────────────────────────────────────────────
    await connectMongoDB();
    const month = currentMonth();

    const updated = await TtsUsage.findOneAndUpdate(
      { month },
      { $inc: { charsUsed: text.length }, $set: { lastUpdated: new Date() } },
      { upsert: true, new: true },
    ).lean<{ charsUsed: number }>();

    const newTotal = updated?.charsUsed ?? text.length;
    if (newTotal > MONTHLY_CAP) {
      // Refund: we already incremented, but we won't call Google. Refund the increment.
      await TtsUsage.updateOne(
        { month },
        { $inc: { charsUsed: -text.length } },
      );
      const used = newTotal - text.length;
      return NextResponse.json(
        {
          error: tr("app.api.tts.route.maandelijkse-tts-limiet-bereikt"),
          hint: tr("app.api.tts.route.deze-maand-is-het-veilige-limiet", { mONTHLY_CAP: MONTHLY_CAP.toLocaleString(VOICE_LANG), used: used.toLocaleString(VOICE_LANG) }),
          monthlyCap: MONTHLY_CAP,
          used,
        },
        { status: 429 },
      );
    }

    // ── Google TTS call ─────────────────────────────────────────────
    let googleResponse: Response;
    try {
      googleResponse = await fetch(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            input: { text },
            voice: { languageCode: VOICE_LANG, name: voice.googleId },
            audioConfig: {
              audioEncoding: "MP3",
              speakingRate: rate,
              sampleRateHertz: 24000,
            },
          }),
        },
      );
    } catch (fetchErr) {
      // Network error - refund the increment.
      await TtsUsage.updateOne({ month }, { $inc: { charsUsed: -text.length } });
      throw fetchErr;
    }

    if (!googleResponse.ok) {
      // Google rejected - refund.
      await TtsUsage.updateOne({ month }, { $inc: { charsUsed: -text.length } });
      const errText = await googleResponse.text();
      console.error("[tts] Google TTS error:", googleResponse.status, errText);
      let reason: string | undefined;
      let message: string | undefined;
      try {
        const parsed = JSON.parse(errText);
        message = parsed?.error?.message;
        reason = parsed?.error?.details?.[0]?.reason;
      } catch { /* ignore */ }
      // The client shows `hint` verbatim to the reader, so every branch here has
      // to be Dutch and readable. Falling through to Google's own `message`
      // meant a wall of English ("This API method requires billing...") ended up
      // in the UI, which is why there is always a generic Dutch fallback now.
      const hint = GOOGLE_ERROR_HINTS[reason ?? ""] ?? GENERIC_GOOGLE_HINT;
      return NextResponse.json(
        { error: tr("app.api.tts.route.tts-aanroep-mislukt"), status: googleResponse.status, reason, message, hint },
        { status: 502 },
      );
    }

    const data = (await googleResponse.json()) as { audioContent?: string };
    if (!data.audioContent) {
      await TtsUsage.updateOne({ month }, { $inc: { charsUsed: -text.length } });
      return NextResponse.json({ error: tr("app.api.tts.route.geen-audio-teruggekregen") }, { status: 502 });
    }

    const audioBuffer = Buffer.from(data.audioContent, "base64");
    return new NextResponse(new Uint8Array(audioBuffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "private, max-age=3600",
        "Content-Length": String(audioBuffer.length),
      },
    });
  } catch (err) {
    console.error("[tts] Server error:", err);
    return NextResponse.json({ error: tr("app.api.tts.route.server-fout") }, { status: 500 });
  }
}

export async function GET() {
  const configured = !!process.env.GOOGLE_TTS_API_KEY;
  // Whether THIS reader may use the cloud voices. The voices are still listed
  // for everyone, so a free reader can see what Pro would give them.
  let allowed = false;
  if (configured) {
    try {
      const session = await getServerSession(authOptions);
      allowed = session?.user?.email ? mayUseCloud(await ttsAccount(session.user.email)) : false;
    } catch { /* treated as not allowed */ }
  }
  let used = 0;
  if (configured) {
    try {
      await connectMongoDB();
      const doc = await TtsUsage.findOne({ month: currentMonth() }).lean<{ charsUsed: number }>();
      used = doc?.charsUsed ?? 0;
    } catch { /* ignore */ }
  }
  return NextResponse.json({
    configured,
    allowed,
    voices: configured ? CLOUD_VOICES : [],
    usage: configured ? { used, cap: MONTHLY_CAP } : null,
  });
}
