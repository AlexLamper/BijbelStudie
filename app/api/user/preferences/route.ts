import { tr } from "../../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import connectMongoDB from "../../../../lib/mongodb";
import User from "../../../../models/User";
import { authOptions } from "../../../../lib/authOptions";
import { emailMatchFilters } from "../../../../lib/userLookup";
import { TEXT_LIMITS, clampText } from '../../../../lib/textLimits';

/**
 * Accepted values for `preferences.studyStyle`, checked here rather than passed
 * through like the other strings.
 *
 * This one drives the order of the sidebar's navigation, and an unrecognised
 * value degrades silently to the guided order everywhere it is read. Rejecting
 * it at the door is what keeps a typo from becoming an invisible bug that only
 * shows up as a menu that never reorders.
 */
const STUDY_STYLES: readonly string[] = ["guided", "self"];

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectMongoDB();
    
    const {
      language,
      translation,
      commentary,
      intent,
      studyStyle,
      onboardingCompleted,
      fontSize,
      fontFamily,
      lineHeight,
      letterSpacing,
      highContrast,
      showVerseNumbers,
      ttsVoice,
    } = await request.json();

    const updateData: Record<string, string | boolean | Date> = {
      "preferences.updatedAt": new Date()
    };
    // Anything longer than a setting can be is dropped to a setting's length.
    const cut = <T>(value: T): T => clampText(typeof value === "object" ? (undefined as T) : value, TEXT_LIMITS.preference);

    if (language) updateData["preferences.language"] = cut(language);
    if (translation) updateData["preferences.translation"] = cut(translation);
    if (commentary) updateData["preferences.commentary"] = cut(commentary);
    if (intent) updateData["preferences.intent"] = cut(intent);
    if (STUDY_STYLES.includes(studyStyle)) updateData["preferences.studyStyle"] = studyStyle;
    if (onboardingCompleted !== undefined) updateData["preferences.onboardingCompleted"] = cut(onboardingCompleted);

    // Reading preferences
    if (fontSize) updateData["preferences.fontSize"] = cut(fontSize);
    if (fontFamily) updateData["preferences.fontFamily"] = cut(fontFamily);
    if (lineHeight) updateData["preferences.lineHeight"] = cut(lineHeight);
    if (letterSpacing) updateData["preferences.letterSpacing"] = cut(letterSpacing);
    if (highContrast !== undefined) updateData["preferences.highContrast"] = cut(highContrast);
    if (showVerseNumbers !== undefined) updateData["preferences.showVerseNumbers"] = cut(showVerseNumbers);
    if (ttsVoice) updateData["preferences.ttsVoice"] = cut(ttsVoice);

    // Case-insensitive, like every other read of an account by address: a
    // plain `{ email: session.user.email }` matches nothing for an account
    // whose stored address was written before emails were normalised, and
    // `findOneAndUpdate` then returns null rather than erroring. Reading
    // `.preferences` off that null threw a 500, which meant
    // `onboardingCompleted: true` was never written - so the first-run flow
    // asked the same account again on every single page load.
    const [exactFilter, insensitiveFilter] = emailMatchFilters(session.user.email);
    const updatedUser =
      (await User.findOneAndUpdate(exactFilter, { $set: updateData }, { new: true })) ??
      (await User.findOneAndUpdate(insensitiveFilter, { $set: updateData }, { new: true }));

    if (!updatedUser) {
      // The session names an account that is not there. Say so, rather than
      // reporting a save that did not happen.
      return NextResponse.json({ error: tr("app.api.user.preferences.route.account-niet-gevonden") }, { status: 404 });
    }

    return NextResponse.json({
      message: tr("app.api.user.preferences.route.preferences-saved-successfully"),
      preferences: updatedUser.preferences
    });

  } catch (error) {
    console.error("Error saving user preferences:", error);
    return NextResponse.json(
      { error: "Failed to save preferences" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectMongoDB();
    
    const [exactFilter, insensitiveFilter] = emailMatchFilters(session.user.email);
    const user =
      (await User.findOne(exactFilter)) ?? (await User.findOne(insensitiveFilter));

    // "No such account" and "this account has answered nothing yet" are
    // different answers, and the onboarding gate acts on the difference: it
    // only asks the questions on a definite `onboardingCompleted: false`.
    // Collapsing the two into `false` here would re-open the flow for an
    // account this route simply failed to find.
    if (!user) {
      return NextResponse.json({ error: tr("app.api.user.preferences.route.account-niet-gevonden") }, { status: 404 });
    }

    if (!user.preferences) {
      return NextResponse.json({
        preferences: null,
        onboardingCompleted: false
      });
    }

    return NextResponse.json({
      preferences: user.preferences,
      onboardingCompleted: user.preferences.onboardingCompleted || false
    });

  } catch (error) {
    console.error("Error fetching user preferences:", error);
    return NextResponse.json(
      { error: "Failed to fetch preferences" },
      { status: 500 }
    );
  }
}
