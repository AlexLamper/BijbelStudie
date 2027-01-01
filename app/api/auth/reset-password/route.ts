import { tr } from "../../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectMongoDB from "../../../../lib/mongodb";
import User from "../../../../models/User";
import { hashResetToken, isWellFormedResetToken } from "../../../../lib/resetToken";
import { revokeAllForUser } from "../../../../lib/mobileTokens";
import { hitLimit } from "../../../../lib/sharedLimit";
import { LIMITS } from "../../../../lib/limits";
import { clientIp } from "../../../../lib/rateLimit";

/**
 * Finishes a password reset.
 *
 * The counterpart to `/api/auth/forgot-password`; `/wachtwoord-herstellen` has
 * been POSTing here to a route that did not exist.
 *
 * Unlike the request step, this one does report failure - the person is
 * holding a link and needs to know whether it still works. That leaks nothing:
 * the answer is about a 32-byte random token, not about an address.
 *
 * The token is looked up by hash and cleared in the same conditional update,
 * so it is single-use even if the link is opened twice at once.
 */

/** Matches the register route, which is the other place a password is set. */
const MIN_PASSWORD_LENGTH = 8;
const BCRYPT_ROUNDS = 12;

export async function POST(request: NextRequest) {
  try {
    let token: unknown;
    let password: unknown;
    try {
      ({ token, password } = await request.json());
    } catch {
      return NextResponse.json({ error: tr("app.api.auth.reset-password.route.ongeldig-verzoek") }, { status: 400 });
    }

    if (!isWellFormedResetToken(token)) {
      return NextResponse.json(
        { error: tr("app.api.auth.reset-password.route.deze-link-is-niet-geldig-vraag") },
        { status: 400 },
      );
    }

    if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
      return NextResponse.json(
        { error: tr("app.api.auth.reset-password.route.kies-een-wachtwoord-van-minstens-tekens", { mIN_PASSWORD_LENGTH: MIN_PASSWORD_LENGTH }) },
        { status: 400 },
      );
    }

    // Before the (deliberately slow) hash, so this cannot be used to burn CPU.
    if (!(await hitLimit(LIMITS.resetSubmitIp, clientIp(request))).allowed) {
      return NextResponse.json({ error: tr("app.api.auth.reset-password.route.te-veel-pogingen-probeer-het-later") }, { status: 429 });
    }

    await connectMongoDB();

    const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);

    // One atomic step: match an unexpired token and swap the password in the
    // same operation. Reading first and writing second would let two
    // simultaneous submissions of the same link both succeed.
    //
    // `updateOne` on explicit paths, not `save()` - see the note in
    // `models/User.js` about full-document saves on this collection.
    const updated = await User.findOneAndUpdate(
      {
        resetToken: hashResetToken(token),
        resetTokenExpires: { $gt: new Date() },
      },
      {
        $set: { password: hashedPassword },
        $unset: { resetToken: "", resetTokenExpires: "" },
      },
      { projection: { _id: 1 } },
    ).lean<{ _id: unknown } | null>();

    if (!updated) {
      // Expired, already used, or never real - all the same answer, because
      // the only useful next step is identical for each.
      return NextResponse.json(
        { error: tr("app.api.auth.reset-password.route.deze-link-is-verlopen-of-al") },
        { status: 400 },
      );
    }

    // A new password signs every app session out: whoever made the reset
    // necessary may be holding one. Best-effort - the password is changed.
    await revokeAllForUser(String(updated._id)).catch((error) => {
      console.error("[reset-password] revoking app sessions failed:", error);
    });

    return NextResponse.json(
      { message: tr("app.api.auth.reset-password.route.je-wachtwoord-is-aangepast-je-kunt") },
      { status: 200 },
    );
  } catch (err) {
    console.error("[reset-password]", err);
    return NextResponse.json(
      { error: tr("app.api.auth.reset-password.route.er-ging-iets-mis-probeer-het") },
      { status: 500 },
    );
  }
}
