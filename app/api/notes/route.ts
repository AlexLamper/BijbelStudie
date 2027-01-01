import { tr } from "../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/authOptions";
import connectMongoDB from "../../../lib/mongodb";
import Note from "../../../models/Note";
import User from "../../../models/User";
import { grantNoteXp, canCreateAnotherNote, limitedNotesFilter, noteLimitMessage, clientTags, recordNoteUsage } from "../../../lib/noteXp";
import { accountLimits } from "../../../lib/reverseTrialRules";
import { resolveIsPro } from "../../../lib/mobilePremium";
import { isAdminEmail } from "../../../lib/adminEmails";
import { randomUUID } from "crypto";
import { tooMany } from '../../../lib/writeGuard';
import { LIMITS } from '../../../lib/limits';
import { clampNoteBody } from '../../../lib/textLimits';

interface NotesQuery {
  userId: string;
  book?: string;
  chapter?: number;
  tags?: { $in: string[] };
  type?: string;
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectMongoDB();
    
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { searchParams } = new URL(request.url);
    const book = searchParams.get("book");
    const chapter = searchParams.get("chapter");
    const tag = searchParams.get("tag");
    const type = searchParams.get("type");
    const limit = parseInt(searchParams.get("limit") || "50");
    const page = parseInt(searchParams.get("page") || "1");

    // Build query
    const query: NotesQuery = { userId: user._id.toString() };
    
    if (book) query.book = book;
    if (chapter) query.chapter = parseInt(chapter);
    if (tag) query.tags = { $in: [tag] };
    if (type) query.type = type;

    // Get notes with pagination
    const skip = (page - 1) * limit;
    const notes = await Note.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .lean();

    // Get total count for pagination
    const totalCount = await Note.countDocuments(query);

    return NextResponse.json({
      notes,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
        hasNextPage: page < Math.ceil(totalCount / limit),
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    console.error("Error fetching notes:", error);
    return NextResponse.json(
      { error: "Failed to fetch notes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectMongoDB();
    
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const limited = await tooMany([[LIMITS.writeAccountDay, String(user._id)]]);
    if (limited) return limited;

    const body = clampNoteBody(await request.json());

    // The free limit is on written notes only - a highlight is never blocked
    // and never counted. See limitedNotesFilter.
    const isPro = resolveIsPro(user, isAdminEmail(session.user.email));
    // `limits.notes` is FREE_NOTE_LIMIT, or 0 when notes are this account's
    // personal limit after the reverse trial (lib/entitlements.ts).
    const trial = user.reverseTrial?.startedAt ? user.toObject().reverseTrial : null;
    const limits = accountLimits(trial, isPro, new Date());
    if (!isPro && body?.type !== "highlight") {
      const noteCount = limits.notes === 0 ? 0 : await Note.countDocuments(limitedNotesFilter(user._id));
      if (!canCreateAnotherNote(noteCount, isPro, limits.notes)) {
        return NextResponse.json(
          { error: noteLimitMessage(limits), code: "NOTE_LIMIT_REACHED", personal: limits.limitedFeature === "notes" },
          { status: 403 }
        );
      }
    }

    const {
      verseReference,
      book,
      chapter,
      verse,
      verseText,
      translation,
      noteText,
      highlightColor,
      tags,
      isPrivate,
      type,
      language,
      groupId,
      clientId,
    } = body;

    // Validate required fields
    // A highlight carries no text; a note (or a note+highlight) must have some.
    const textRequired = type !== "highlight";
    if (!verseReference || !book || !chapter || !verseText || (textRequired && !noteText)) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newNote = new Note({
      userId: user._id,
      verseReference,
      book,
      chapter,
      verse,
      verseText,
      translation: translation || "ASV",
      noteText,
      highlightColor: highlightColor || "yellow",
      tags: clientTags(tags || []),
      isPrivate: isPrivate !== undefined ? isPrivate : true,
      type: type || "note",
      language: language || tr("app.api.notes.route.en"),
      groupId: groupId || null,
      // Backward-compatibility guard: some databases still carry the old unique
      // index on { userId, clientId } that indexed null for web notes. A stable
      // generated id avoids duplicate-key crashes while keeping mobile idempotency.
      clientId: typeof clientId === "string" && clientId.trim() ? clientId.trim() : `web-${randomUUID()}`,
    });

    const savedNote = await newNote.save();
    recordNoteUsage(user._id, trial, type || "note", true);

    // Feeds the ProgressTree the same way reading and studying do. The guardrails
    // (creates only, 15 characters, three a day) live in lib/noteXp.ts so this
    // route and the app's /api/v1/notes cannot pay different amounts.
    const xp = await grantNoteXp(user._id.toString(), {
      isPro,
      noteText,
      type: type || "note",
      created: true,
    });

    return NextResponse.json({ ...savedNote.toObject(), xp }, { status: 201 });

  } catch (error) {
    console.error("Error creating note:", error);
    if ((error as { code?: number }).code === 11000) {
      return NextResponse.json(
        { error: tr("app.api.notes.route.notitie-kon-niet-worden-opgeslagen-door") },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}
