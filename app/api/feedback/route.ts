import { tr } from "../../../lib/i18n"
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../../../lib/authOptions"
import connectMongoDB from "../../../lib/mongodb"
import User from "../../../models/User"
import Feedback from "../../../models/Feedback"
import { clientIp, consume } from "../../../lib/rateLimit"
import { signalRateKey } from "../../../lib/feedbackSignal"
import { toRouteKey } from "../../../lib/analyticsRoutes"
import { tooMany } from '../../../lib/writeGuard';
import { LIMITS } from '../../../lib/limits';

const ALLOWED_CATEGORIES = new Set(["bug", "feature", "praise", "other"])

/**
 * The quiz per-question micro-signal (`StepQuiz`'s review view). The only
 * client-chosen `touchpoint` this route accepts today - every other value in
 * `models/Feedback.js`'s enum is reserved for a server-computed prompt that
 * does not exist yet, so anything else silently falls back to "unprompted".
 */
const QUIZ_TOUCHPOINT = "quiz_question_review"

const REASON_LABELS: Record<string, string> = {
  too_hard: "Te moeilijk",
  unclear: "Onduidelijk",
  multiple_correct: "Meerdere goede antwoorden",
  not_related: "Niet gerelateerd aan de tekst",
  wrong_answer: "Fout antwoord",
}

/**
 * The unprompted feedback form (`/feedback`).
 *
 * This route used to accept `name` and `email` straight from the request body
 * for an unauthenticated caller, with no rate limit - an open write path into
 * the owner's admin inbox that could also attribute a submission to any name
 * and address the sender chose. Both are fixed here:
 *
 * - identity comes from the session or not at all. An anonymous submission may
 *   still leave a reply address, but it is stored as `contactName` /
 *   `contactEmail`, which the admin view is expected to present as
 *   self-reported rather than as the author's account.
 * - budgets per IP and per account, plus a body cap and a honeypot.
 *
 * The limits are in-memory and per instance (see `lib/rateLimit.ts`). That is
 * deliberate for this route: the cost of a false negative is one extra row in
 * a table the owner reads by hand, and the alternative is a Redis dependency
 * for a contact form.
 */

/** 5 per IP per hour. Generous enough for someone reporting two bugs in a row. */
const PER_IP = { scope: "feedback:ip", limit: 5, windowMs: 60 * 60 * 1000 }
/** 20 per account per day, so a signed-in enthusiast is never the problem. */
const PER_USER = { scope: "feedback:user", limit: 20, windowMs: 24 * 60 * 60 * 1000 }
/**
 * The one-tap quiz signal has its own bucket. `StepQuiz` sends one request per
 * question, so sharing the form's 5-per-IP budget meant a single quiz review
 * exhausted it - further taps were refused and the reader's feedback form from
 * that address was blocked for the rest of the hour. Keyed per account when
 * signed in, per IP otherwise, and never charged against the form's budgets.
 */
const PER_QUIZ_SIGNAL = { scope: "feedback:quiz-signal", limit: 60, windowMs: 60 * 60 * 1000 }

const MAX_BODY_BYTES = 16 * 1024
const MAX_MESSAGE_LENGTH = 4000
const MIN_MESSAGE_LENGTH = 4

/**
 * Strips control characters while keeping tab, newline and carriage return -
 * the message is a textarea and its line breaks are meaningful.
 */
function stripControlChars(value: string): string {
  let out = ""
  for (const ch of value) {
    const code = ch.codePointAt(0) ?? 0
    const isTabOrNewline = code === 9 || code === 10 || code === 13
    if (isTabOrNewline || (code >= 32 && code !== 127)) out += ch
  }
  return out
}

export async function POST(request: Request) {
  // Reject an oversized body before parsing it, so a large payload costs
  // nothing to refuse.
  const declaredLength = Number(request.headers.get("content-length") ?? "0")
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: tr("app.api.feedback.route.bericht-is-te-lang") }, { status: 413 })
  }

  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: tr("app.api.feedback.route.bericht-is-te-lang") }, { status: 413 })
    }
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: tr("app.api.feedback.route.ongeldige-json") }, { status: 400 })
    }
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: tr("app.api.feedback.route.ongeldige-json") }, { status: 400 })
  }

  // Honeypot. A bot fills every field it finds; a person never sees this one.
  // Answer 200 and write nothing - a 400 here just teaches the bot which field
  // to leave alone next time.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true })
  }

  const touchpointRaw = typeof body.touchpoint === "string" ? body.touchpoint : null
  const isQuizSignal = touchpointRaw === QUIZ_TOUCHPOINT
  const ip = clientIp(request)

  // The form's per-IP budget is charged only for a form submission, and before
  // any database work.
  if (!isQuizSignal && consume(PER_IP, ip).limited) {
    return NextResponse.json(
      { error: tr("app.api.feedback.route.net-al-feedback") },
      { status: 429 },
    )
  }

  await connectMongoDB()

  // A new IP address per request gets past the limit above, not past this one.
  if (!isQuizSignal) {
    const full = await tooMany([[LIMITS.feedbackGlobalDay, "all"]])
    if (full) return full
  }

  let userId: unknown = undefined
  let name = ""
  let email = ""
  let contactName = ""
  let contactEmail = ""

  try {
    const session = await getServerSession(authOptions)
    if (session?.user?.email) {
      const u = await User.findOne({ email: session.user.email }).select("_id name email")
      if (u) {
        userId = u._id
        // Identity from the database, never from the body.
        name = u.name || ""
        email = u.email || ""
        if (!isQuizSignal && consume(PER_USER, String(u._id)).limited) {
          return NextResponse.json(
            { error: tr("app.api.feedback.route.vandaag-al-veel-feedback") },
            { status: 429 },
          )
        }
      }
    }
  } catch {
    // An anonymous submission is still worth having.
  }

  // The per-question quiz signal is a one-tap answer, not a form: it has its
  // own shape, its own (short) synthesised message, and - because it is tied
  // to a specific answer the reader just gave - it requires a signed-in
  // caller. There is no anonymous path for a prompted response.
  if (isQuizSignal) {
    const quizKey = signalRateKey(userId ? String(userId) : null, ip)
    if (consume(PER_QUIZ_SIGNAL, quizKey).limited) {
      return NextResponse.json(
        { error: tr("app.api.feedback.route.te-veel-reacties") },
        { status: 429 },
      )
    }
    if (!userId) {
      return NextResponse.json({ error: tr("app.api.feedback.route.niet-ingelogd") }, { status: 401 })
    }

    const clear = body.clear === true
    const reasonKeyRaw = typeof body.reasonTag === "string" ? body.reasonTag : null
    const reasonTag = reasonKeyRaw && REASON_LABELS[reasonKeyRaw] ? reasonKeyRaw : null

    const quizQuestionId =
      typeof body.quizQuestionId === "string" ? body.quizQuestionId.slice(0, 200) : null
    const quizId = typeof body.quizId === "string" ? body.quizId.slice(0, 200) : null
    const studyId = typeof body.studyId === "string" ? body.studyId.slice(0, 200) : null
    const lessonDay =
      typeof body.lessonDay === "number" && Number.isFinite(body.lessonDay)
        ? Math.trunc(body.lessonDay)
        : null
    const answeredCorrectly = typeof body.answeredCorrectly === "boolean" ? body.answeredCorrectly : null

    if (!quizQuestionId) {
      return NextResponse.json({ error: tr("app.api.feedback.route.quizquestionid-is-verplicht") }, { status: 400 })
    }

    const message = clear
      ? "Quizvraag duidelijk"
      : `Quizvraag niet duidelijk${reasonTag ? ` (${REASON_LABELS[reasonTag]})` : ""}`

    const answers: { key: string; value: string }[] = [{ key: "clear", value: clear ? "ja" : "nee" }]
    if (!clear && reasonTag) answers.push({ key: "reasonTag", value: reasonTag })

    await Feedback.create({
      userId,
      name,
      email,
      category: "other",
      message,
      page: "",
      touchpoint: QUIZ_TOUCHPOINT,
      answers,
      context: {
        quizId,
        quizQuestionId,
        studyId,
        lessonDay,
        answeredCorrectly,
        platform: "web",
      },
    })

    return NextResponse.json({ ok: true })
  }

  const message = stripControlChars(
    typeof body.message === "string" ? body.message.trim() : "",
  )
  if (!message || message.length < MIN_MESSAGE_LENGTH) {
    return NextResponse.json({ error: tr("app.api.feedback.route.bericht-is-te-kort") }, { status: 400 })
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { error: tr("app.api.feedback.route.bericht-is-te-lang-max", { max: MAX_MESSAGE_LENGTH }) },
      { status: 400 },
    )
  }

  const categoryRaw = typeof body.category === "string" ? body.category : "other"
  const category = ALLOWED_CATEGORIES.has(categoryRaw) ? categoryRaw : "other"
  const rating =
    typeof body.rating === "number" && body.rating >= 1 && body.rating <= 5
      ? Math.round(body.rating)
      : undefined
  const page = typeof body.page === "string" ? body.page.slice(0, 200) : ""
  const subject = stripControlChars(typeof body.subject === "string" ? body.subject.trim() : "").slice(0, 120)
  // `context.platform` is enum-validated; the route key is folded from a path
  // (`lib/analyticsRoutes.ts`), never stored raw.
  const rawContext =
    body.context && typeof body.context === "object" && !Array.isArray(body.context)
      ? (body.context as Record<string, unknown>)
      : {}
  const platform = rawContext.platform === "ios" || rawContext.platform === "android" ? rawContext.platform : "web"
  const routeKey = toRouteKey(typeof rawContext.path === "string" ? rawContext.path : page)

  // Only when there is no account behind the submission does a self-reported
  // reply address get stored, and then under names that say what it is.
  if (!userId) {
    contactName = typeof body.name === "string" ? stripControlChars(body.name).slice(0, 120) : ""
    contactEmail =
      typeof body.email === "string" ? stripControlChars(body.email).trim().slice(0, 200) : ""
  }

  const userAgent = request.headers.get("user-agent")?.slice(0, 500) || ""

  await Feedback.create({
    userId,
    name,
    email,
    contactName,
    contactEmail,
    category,
    rating,
    subject,
    message,
    page,
    userAgent,
    touchpoint: "unprompted",
    context: { platform, routeKey },
  })

  return NextResponse.json({ ok: true })
}
