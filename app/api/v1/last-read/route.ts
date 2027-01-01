import { tr } from "../../../../lib/i18n";
import { after } from 'next/server';
import { requireUser } from '../../../../lib/apiAuth';
import { isSafeBookKey, isSafeChapter } from '../../../../lib/readingProgress';
import {
  canonicaliseReadChapters,
  readChaptersFrom,
  toCanonicalDutchBook,
} from '../../../../lib/readChaptersCanon';
import { corsPreflight, errorV1, handleV1Error, jsonV1 } from '../../../../lib/apiV1';
import connectMongoDB from '../../../../lib/mongodb';
import User from '../../../../models/User';
import ReadingSession from '../../../../models/ReadingSession';
import { grantXp } from '../../../../lib/gamification';
import { recordBibleYearChapter } from '../../../../lib/bibleYear/service';
import { startOfDay, streakView } from '../../../../lib/streak';
import { touchStreak } from '../../../../lib/streakWrite';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return corsPreflight();
}

export async function GET(req: Request) {
  try {
    const auth = await requireUser(req);
    await connectMongoDB();
    // `.lean()`: hydrating drops `readChapters` wholesale when a single key in
    // it will not cast. See lib/readChaptersCanon `readChaptersFrom`.
    const user = await User.findById(auth.id)
      .select('lastReadChapter readChapters')
      .lean<{ lastReadChapter?: unknown; readChapters?: unknown } | null>();
    if (!user) return errorV1('NOT_FOUND', 404);

    return jsonV1({
      lastReadChapter: user.lastReadChapter ?? null,
      readChapters: canonicaliseReadChapters(readChaptersFrom(user.readChapters)),
    });
  } catch (error) {
    return handleV1Error(error);
  }
}

/**
 * Records the chapter the reader is on and marks it read.
 *
 * The website splits this across `/api/user/last-read` and
 * `/api/user/log-reading`; the app opens a chapter in one gesture, so both
 * happen here. The reading-session write keeps the same 30-minute debounce so
 * the weekly strip counts sittings, not scroll events.
 */
export async function POST(req: Request) {
  try {
    const auth = await requireUser(req);
    const body = await req.json();
    const { book, chapter, version, commentary, awardXp, planTick } = body ?? {};

    if (!book || !chapter || !version) {
      return errorV1('MISSING_FIELDS', 400, 'book, chapter and version are required');
    }

    // Same guard as the web route: `book` becomes part of a Mongo update path,
    // so an unchecked value writes an arbitrary key into readChapters and can
    // break every subsequent save of that user document. See lib/readingProgress.
    if (!isSafeBookKey(book) || !isSafeChapter(chapter)) {
      return errorV1('INVALID_FIELDS', 400, tr("app.api.v1.last-read.route.book-or-chapter-is-not-valid"));
    }

    await connectMongoDB();

    // `lastReadChapter.book` stays the translation's own spelling - the reader
    // reopens the chapter by it. Only the `readChapters` map key is folded onto
    // the canonical Dutch name, so progress lands under one key per book no
    // matter which translation it was read in. See lib/readChaptersCanon.
    const progressKey = toCanonicalDutchBook(book) ?? book;

    const updateData: Record<string, string | number | Date> = {
      'lastReadChapter.book': book,
      'lastReadChapter.chapter': chapter,
      'lastReadChapter.version': version,
      'lastReadChapter.updatedAt': new Date(),
    };
    if (commentary) updateData['lastReadChapter.commentary'] = commentary;

    // Checked before the write so XP is awarded once per chapter, not once per
    // time the reader scrolls back to it.
    const alreadyRead = await User.exists({
      _id: auth.id,
      [`readChapters.${progressKey}`]: chapter,
    });

    const user = await User.findByIdAndUpdate(
      auth.id,
      { $set: updateData, $addToSet: { [`readChapters.${progressKey}`]: chapter } },
      { new: true },
    );
    if (!user) return errorV1('NOT_FOUND', 404);

    // Bijbel in een jaar auto-tick: one indexed update, a no-op without a
    // running plan. After the response (`after`), so it never delays the read;
    // it catches and logs its own errors - never fails the read. Apps from
    // 1.1.4 send `planTick: false`: they tick a plan chapter only once it is
    // read to the end (POST /bible-year/mark), not when it is opened.
    // LEGACY: the feature is removed; this stays only for installed app builds
    // older than 1.1.4 and goes together with lib/bibleYear/.
    if (planTick !== false) {
      after(() => recordBibleYearChapter(auth.id, progressKey, chapter, { isPro: auth.isPro }));
    }

    const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
    const recent = await ReadingSession.findOne({
      userId: user._id,
      createdAt: { $gte: thirtyMinutesAgo },
    });
    if (!recent) await ReadingSession.create({ userId: user._id });

    // A guided lesson opens the same chapter it is about, and completing that
    // lesson already pays 25 XP. `awardXp: false` lets the study flow record the
    // reading position without also paying chapter XP for the same passage.
    // Absent means true, so every existing caller keeps its XP.
    const xp =
      alreadyRead || awardXp === false
        ? null
        : await grantXp(auth.id, 'chapter_read', { isPro: auth.isPro });

    // Reading a chapter IS showing up today, so it advances the streak - the
    // thing this route used not to do. Only finishing a guided lesson bumped it
    // (app: lesson_screen.dart), so a reader who only read chapters saw the week
    // strip tick days while the pill stayed at "1 dag op rij", and the next
    // lesson they finished broke the run. The website has always bumped on a
    // read (hooks/useBibleData.ts); the app's own read path now matches it.
    //
    // Already bumped today - the common case - costs no extra query: the day is
    // read off the document this route already fetched.
    const stored = {
      streak: user.streak,
      freezeCount: user.freezeCount,
      freezesUsedInRun: user.freezesUsedInRun,
      lastStreakDate: user.lastStreakDate,
    };
    const bumpedToday =
      !!user.lastStreakDate &&
      startOfDay(new Date(user.lastStreakDate)).getTime() === startOfDay(new Date()).getTime();
    const moved = bumpedToday ? null : await touchStreak(auth.id, { isPro: auth.isPro });

    const view = streakView(stored);
    return jsonV1({
      lastReadChapter: user.lastReadChapter,
      xp,
      // What the header should show right after this read, so the app does not
      // have to wait for the next `GET /dashboard` to stop lying. Same numbers
      // as every other endpoint (lib/streak `streakView`).
      streak: moved ? moved.streak : view.streak,
      freezes: moved ? moved.freezes : view.freezes,
      // Never true straight after a bump: today's read is in.
      freezeHolding: moved ? false : view.freezeHolding,
    });
  } catch (error) {
    return handleV1Error(error);
  }
}
