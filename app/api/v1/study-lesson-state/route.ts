import { tr } from "../../../../lib/i18n";
import { touchStreakQuietly } from '../../../../lib/streakWrite';
import User from '../../../../models/User';
import { requireUser } from '../../../../lib/apiAuth';
import { corsPreflight, errorV1, handleV1Error, jsonV1 } from '../../../../lib/apiV1';
import connectMongoDB from '../../../../lib/mongodb';
import StudyLessonState from '../../../../models/StudyLessonState.js';
import { siteBible } from '../../../../lib/i18n/content';
import { getLessonContent } from '../../../../lib/data/study-lessons';
import {
  findLesson,
  isStepKey,
  nextLessonDay,
  resolvePassage,
  resolveReflectionQuestion,
} from '../../../../lib/studyFlow';
import {
  findStudy,
  getEnrollment,
  isCursorStep,
  moveCursor,
  syncEnrollmentAfterLesson,
} from '../../../../lib/studyEnrollmentService';
import { promoteReflectionToNote, recordLessonCompletion } from '../../../../lib/studyCompletion';
import { resolveLessonSteps } from '../../../../lib/lessonPayload';
import { upsertLessonState } from '../../../../lib/lessonStateWrite';
import { lessonAccess, lessonRefusal } from '../../../../lib/lessonAllowance';
import { recordTrialUsage } from '../../../../lib/reverseTrial';
import { nextPrompt } from '../../../../lib/feedbackService';
import type { SerialisedPrompt } from '../../../../lib/feedbackPrompts';
import {
  adjacentChapter,
  chapterRefPayload,
  findBook,
  type ChapterRefPayload,
} from '../../../../lib/chapterStudyRef';

export const dynamic = 'force-dynamic';

const MAX_REFLECTION_CHARS = 8000;
/** The Toepassing step offers three; the cap is for a body, not for the UI. */
const MAX_PRACTICES = 8;
const MAX_PRACTICE_CHARS = 240;

export async function OPTIONS() {
  return corsPreflight();
}

interface LessonStateDoc {
  _id: unknown;
  stepsCompleted: string[];
  currentStep: string;
  viewTranslation: string | null;
  depthPanel: string | null;
  reflection: { text: string; updatedAt: Date | null; noteId: unknown };
  application?: { practicesDone?: string[] };
  quiz: {
    quizIds: string[];
    questionIds: string[];
    answers: { questionId: string; answerId: string }[];
    score: number | null;
    total: number | null;
    attempts: number;
    lastAttemptAt: Date | null;
  };
  startedAt: Date;
  completedAt: Date | null;
}

/**
 * True for the Flutter app, which authenticates with `Authorization: Bearer`
 * (see lib/apiAuth resolveUser); the website sends its cookie session instead.
 */
function isBearerRequest(req: Request): boolean {
  const header = req.headers.get('authorization') ?? '';
  return header.toLowerCase().startsWith('bearer ') && header.slice(7).trim().length > 0;
}

function serialise(studyId: string, lessonDay: number, doc: LessonStateDoc | null) {
  return {
    studyId,
    lessonDay,
    stepsCompleted: doc?.stepsCompleted ?? [],
    currentStep: doc?.currentStep ?? 'intro',
    viewTranslation: doc?.viewTranslation ?? null,
    depthPanel: doc?.depthPanel ?? null,
    reflection: {
      text: doc?.reflection?.text ?? '',
      updatedAt: doc?.reflection?.updatedAt ?? null,
      noteId: doc?.reflection?.noteId ? String(doc.reflection.noteId) : null,
    },
    application: { practicesDone: doc?.application?.practicesDone ?? [] },
    quiz: {
      answers: (doc?.quiz?.answers ?? []).map((entry) => ({
        questionId: entry.questionId,
        answerId: entry.answerId,
      })),
      score: doc?.quiz?.score ?? null,
      total: doc?.quiz?.total ?? null,
      attempts: doc?.quiz?.attempts ?? 0,
      lastAttemptAt: doc?.quiz?.lastAttemptAt ?? null,
    },
    completedAt: doc?.completedAt ?? null,
  };
}

/** `?studyId=opstanding&day=2` */
export async function GET(req: Request) {
  try {
    const auth = await requireUser(req);
    const url = new URL(req.url);
    const studyId = url.searchParams.get('studyId') ?? '';
    const lessonDay = Number(url.searchParams.get('day'));

    if (!studyId || !Number.isInteger(lessonDay)) {
      return errorV1('MISSING_FIELDS', 400, tr("app.api.v1.study-lesson-state.route.studyid-en-day-zijn-verplicht"));
    }

    await connectMongoDB();
    const doc = await StudyLessonState.findOne({
      userId: auth.id,
      studyId,
      lessonDay,
    }).lean<LessonStateDoc>();

    return jsonV1({ state: serialise(studyId, lessonDay, doc) });
  } catch (error) {
    return handleV1Error(error);
  }
}

/**
 * The note tag a reflection written in a single-chapter study carries, so those
 * notes can be found apart from the ones written inside a followed study.
 */
const CHAPTER_NOTE_TAG = 'hoofdstuk';

/**
 * The chapter after the one this lesson reads, for "Volgend hoofdstuk
 * bestuderen". Null after Openbaring 22 or for a passage outside the canon.
 */
function nextChapterFor(book: string, chapter: number): ChapterRefPayload | null {
  const found = findBook(book);
  if (!found) return null;
  const next = adjacentChapter(found.slug, chapter, 1);
  return next ? chapterRefPayload(next) : null;
}

/**
 * `{ studyId, lessonDay, currentStep?, completeStep?, reflectionText?,
 * practicesDone?, complete?, entry? }`
 *
 * One endpoint for every write the flow makes, because they all happen on the
 * same document and separating them would mean two round trips per step
 * transition. `complete: true` is the only branch that touches the XP ledger,
 * and it does so through lib/studyCompletion like every other caller.
 *
 * `entry: 'chapter'` marks a single-chapter study (/studie/hoofdstuk/...): the
 * same lesson of the book study, opened WITHOUT an enrollment. The ledger and
 * the lesson state are written exactly as for any lesson, so the chapter counts
 * toward the book study and never pays twice. What changes: the resume cursor
 * is never moved (there may be no enrollment, and studying Romeinen 8 on its
 * own must not drag a followed study's "verder met les" there), nothing ever
 * creates an enrollment, the promoted note is tagged `hoofdstuk`, the response
 * carries `chapterNext`, and no feedback prompt is asked (its lesson 2/7 rule
 * means nothing for a chapter picked out of a book). Absent `entry` is the old
 * behaviour, byte for byte, so shipped clients are unaffected.
 */
export async function PATCH(req: Request) {
  try {
    const auth = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) ?? {};

    const studyId = typeof body.studyId === 'string' ? body.studyId.trim() : '';
    const lessonDay = Number(body.lessonDay);
    const chapterEntry = body.entry === 'chapter';

    if (!studyId || !Number.isInteger(lessonDay)) {
      return errorV1('MISSING_FIELDS', 400, tr("app.api.v1.study-lesson-state.route.studyid-en-lessonday-zijn-verplicht"));
    }

    const study = findStudy(studyId);
    if (!study) return errorV1('NOT_FOUND', 404, tr("app.api.v1.study-lesson-state.route.onbekende-studie"));

    const lesson = findLesson(study, lessonDay);
    if (!lesson) return errorV1('NOT_FOUND', 404, tr("app.api.v1.study-lesson-state.route.onbekende-les"));

    await connectMongoDB();

    // A write to a lesson that was never opened is starting it: the personal
    // studies limit applies here too, not only where the lesson is served.
    const access = await lessonAccess(auth, studyId, lessonDay);
    if (!access.allowed) return jsonV1(lessonRefusal(access), { status: 403 });

    // During the reverse trial a step worked through for the first time
    // counts toward "studies"; read before the write so a repeat does not.
    const counting = auth.trial?.state === 'active';
    const before =
      counting && typeof body.completeStep === 'string'
        ? await StudyLessonState.findOne({ userId: auth.id, studyId, lessonDay })
            .select('stepsCompleted')
            .lean<{ stepsCompleted?: string[] }>()
        : null;

    const set: Record<string, unknown> = {};
    const addToSet: Record<string, unknown> = {};

    if (body.currentStep !== undefined) {
      if (!isCursorStep(body.currentStep)) {
        return errorV1('INVALID_FIELDS', 400, tr("app.api.v1.study-lesson-state.route.onbekende-stap"));
      }
      set.currentStep = body.currentStep;
    }

    if (body.completeStep !== undefined) {
      if (!isStepKey(body.completeStep)) {
        return errorV1('INVALID_FIELDS', 400, tr("app.api.v1.study-lesson-state.route.onbekende-stap"));
      }
      addToSet.stepsCompleted = body.completeStep;
    }

    // View state, not study settings. Both are bounded strings written straight
    // to the document; neither feeds a query, a mail or the XP ledger, so the
    // only thing worth validating is that they cannot grow unbounded.
    if (body.viewTranslation !== undefined) {
      if (body.viewTranslation !== null && typeof body.viewTranslation !== 'string') {
        return errorV1('INVALID_FIELDS', 400, tr("app.api.v1.study-lesson-state.route.viewtranslation-moet-tekst-zijn"));
      }
      set.viewTranslation = body.viewTranslation
        ? String(body.viewTranslation).slice(0, 80)
        : null;
    }

    if (body.depthPanel !== undefined) {
      if (body.depthPanel !== null && typeof body.depthPanel !== 'string') {
        return errorV1('INVALID_FIELDS', 400, tr("app.api.v1.study-lesson-state.route.depthpanel-moet-tekst-zijn"));
      }
      set.depthPanel = body.depthPanel ? String(body.depthPanel).slice(0, 40) : null;
    }

    if (body.reflectionText !== undefined) {
      if (typeof body.reflectionText !== 'string') {
        return errorV1('INVALID_FIELDS', 400, tr("app.api.v1.study-lesson-state.route.reflectiontext-moet-tekst-zijn"));
      }
      set['reflection.text'] = body.reflectionText.slice(0, MAX_REFLECTION_CHARS);
      set['reflection.updatedAt'] = new Date();
    }

    // The ticked practices, sent as the whole list rather than as a toggle:
    // unticking is as ordinary as ticking, and a $set of the full set is the
    // only shape where the last write wins cleanly.
    if (body.practicesDone !== undefined) {
      if (!Array.isArray(body.practicesDone)) {
        return errorV1('INVALID_FIELDS', 400, tr("app.api.v1.study-lesson-state.route.practicesdone-moet-een-lijst-zijn"));
      }
      set['application.practicesDone'] = [
        ...new Set(
          body.practicesDone
            .filter((entry: unknown): entry is string => typeof entry === 'string')
            .map((entry: string) => entry.trim().slice(0, MAX_PRACTICE_CHARS))
            .filter((entry: string) => entry.length > 0),
        ),
      ].slice(0, MAX_PRACTICES);
    }

    const update: Record<string, unknown> = {
      $setOnInsert: { userId: auth.id, studyId, lessonDay, startedAt: new Date() },
    };
    if (Object.keys(set).length > 0) update.$set = set;
    if (Object.keys(addToSet).length > 0) update.$addToSet = addToSet;

    // Not a bare upsert: /api/v1/study-quiz upserts this same document, and the
    // flow fires both at once on the quiz step. See lib/lessonStateWrite.
    await upsertLessonState({ userId: auth.id, studyId, lessonDay }, update);

    if (counting && typeof body.completeStep === 'string' && !before?.stepsCompleted?.includes(body.completeStep)) {
      void recordTrialUsage(auth.id, 'lessonSteps', auth.reverseTrial);
    }

    let completion: Awaited<ReturnType<typeof recordLessonCompletion>> | null = null;
    let noteId: string | null = null;
    let feedbackPrompt: SerialisedPrompt | null = null;
    let minutesSpent: number | null = null;

    if (body.complete === true) {
      const content = getLessonContent(studyId, lessonDay);
      const passage = resolvePassage(lesson, content);
      const enrollment = await getEnrollment(auth.id, studyId);

      completion = await recordLessonCompletion({
        userId: auth.id,
        isPro: auth.isPro,
        source: 'curated',
        studyId,
        lessonDay,
        book: passage.book,
        chapter: passage.chapter,
        verseStart: passage.verseStart,
        verseEnd: passage.verseEnd,
      });
      if (counting && completion.recorded) void recordTrialUsage(auth.id, 'lessons', auth.reverseTrial);

      const current = await StudyLessonState.findOne({
        userId: auth.id,
        studyId,
        lessonDay,
      }).lean<LessonStateDoc>();

      // Minutes from opening to finishing, for "gelezen in 9 minuten". Left out
      // when the lesson was spread over a longer while: that says nothing.
      if (!current?.completedAt && current?.startedAt) {
        const spent = Math.round((Date.now() - new Date(current.startedAt).getTime()) / 60000);
        if (spent >= 1 && spent <= 60) minutesSpent = spent;
      }

      // Mark the lesson finished BEFORE anything optional runs.
      //
      // Order matters more here than anywhere else in this file, because
      // `recordLessonCompletion` above has already claimed the ledger row and
      // that claim is deliberately not repeatable: a second attempt answers
      // ALREADY_RECORDED and grants no XP. So every step that follows it is
      // running with the reader's completion half-written. If one of them
      // throws, the request 500s, `completedAt` stays null, and the retry -
      // which the app does make - reruns the same failing step against a ledger
      // row that is already claimed. The lesson is then stuck forever, and the
      // reader is told "Je voortgang kon niet worden opgeslagen." for a lesson
      // the server has in fact counted.
      //
      // Writing the completion first inverts that: whatever happens afterwards,
      // the reader keeps what they earned, and a lesson left in the broken
      // state by an older deploy heals on its next attempt.
      // `hasContext` the same way the payload resolved it, so finishing a
      // lesson never ticks a step the reader was never shown.
      const steps = resolveLessonSteps(study, lesson);
      await StudyLessonState.updateOne(
        { userId: auth.id, studyId, lessonDay },
        {
          $set: {
            // Re-finishing keeps the original instant; only the first pass
            // decides when this lesson was done.
            completedAt: current?.completedAt ?? new Date(),
            currentStep: 'done',
          },
          $addToSet: { stepsCompleted: { $each: steps } },
        },
      );

      // Finishing a lesson keeps the reeks going, on every client. Once a day,
      // so the website's own call to /api/streak changes nothing after this.
      await touchStreakQuietly(auth.id, { isPro: auth.isPro });
      // The study being worked on is the one "Mijn pad" shows.
      if (!chapterEntry) {
        await User.updateOne({ _id: auth.id }, { $set: { 'preferences.learnStudyId': studyId } }).catch(
          (error) => console.error('[study-lesson-state] learnStudyId failed:', error),
        );
      }

      // Promote the draft only now. Doing it on every autosave would put every
      // abandoned half-sentence in /notities.
      //
      // A note is a nice-to-have side effect of finishing, not part of
      // finishing: it reads scripture off disk (or, on a cold serverless
      // instance, over HTTP) and writes a second collection, so it has failure
      // modes the completion itself does not have. Those must degrade, never
      // propagate. `noteId` stays null when it fails, which is the honest
      // answer for the client rather than a silent success.
      // No written answer, no note: ticked practices alone are not one. They
      // stay on the lesson state either way.
      const practicesDone = current?.application?.practicesDone ?? [];
      if (current?.reflection?.text?.trim()) {
        try {
          noteId = await promoteReflectionToNote({
            practices: practicesDone,
            userId: auth.id,
            studyId,
            studyTitle: study.title,
            lessonTitle: lesson.title,
            question: resolveReflectionQuestion(lesson, content),
            reflection: current?.reflection?.text ?? '',
            translation: siteBible(enrollment?.translation ?? study.startVersion),
            book: passage.book,
            chapter: passage.chapter,
            verseStart: passage.verseStart,
            verseEnd: passage.verseEnd,
            tags: chapterEntry
              ? [...(content?.reflection?.noteTags ?? []), CHAPTER_NOTE_TAG]
              : content?.reflection?.noteTags,
            existingNoteId: current.reflection.noteId ? String(current.reflection.noteId) : null,
          });

          if (noteId) {
            await StudyLessonState.updateOne(
              { userId: auth.id, studyId, lessonDay },
              { $set: { 'reflection.noteId': noteId } },
            );
          }
        } catch (error) {
          // The draft is still on the lesson state, so re-finishing the lesson
          // promotes it again rather than losing the reader's words.
          console.error('[study-lesson-state] reflection promotion failed:', error);
          noteId = null;
        }
      }

      /**
       * One short question, on the screen best placed to ask it.
       *
       * It rides along on this response rather than costing the reward screen
       * a round trip of its own. Conditions,
       * narrowest first:
       *
       * - the completion was actually recorded, so a repeat finish never asks
       * - lesson 2 or lesson 7, never lesson 1 (the honeymoon answer is
       *   worthless and the first reward screen must be clean) and never the
       *   last lesson (that screen is a celebration)
       * - the reader is inside the fatigue budget and the sampling bucket,
       *   which is what `nextPrompt` decides
       *
       * It never throws outward: a question is the most optional thing on this
       * screen, and the reader keeps what they earned regardless.
       *
       * Website only. The app never renders `feedbackPrompt`, and `nextPrompt`
       * records the prompt as shown - asking on its behalf would burn the
       * reader's cooldown and budget on a question nobody saw.
       */
      const askable =
        completion.recorded &&
        !completion.studyCompleted &&
        !isBearerRequest(req) &&
        !chapterEntry;
      if (askable && (lessonDay === 2 || lessonDay === 7)) {
        try {
          feedbackPrompt = await nextPrompt({
            userId: auth.id,
            touchpoint: 'study_lesson_complete',
            context: { studyId, lessonDay },
          });
        } catch (error) {
          console.error('[study-lesson-state] feedback prompt failed:', error);
        }
      }

      // Same reasoning: the enrollment cursor is derived state. It recounts the
      // ledger every time it runs, so a skipped sync is repaired by the next
      // lesson - whereas a throw here would hand the reader an error for a
      // lesson that is already recorded and already marked complete.
      //
      // Also in chapter mode: it only ever updates an EXISTING enrollment (the
      // count, and a cursor that only moves forward) and creates none, so a
      // chapter studied on its own is counted in the book study it belongs to.
      try {
        await syncEnrollmentAfterLesson(auth.id, studyId, lessonDay);
      } catch (error) {
        console.error('[study-lesson-state] enrollment sync failed:', error);
      }
    } else if (chapterEntry) {
      // A single-chapter study never moves a resume cursor. See the header.
    } else if (set.currentStep !== undefined) {
      await moveCursor(auth.id, studyId, lessonDay, set.currentStep as never);
    } else if (set['reflection.text'] !== undefined) {
      // Writing counts as studying. Without this a reader who spends fifteen
      // minutes on the reflection question leaves `lastActivityAt` at whenever
      // they last changed step, and the reminder cron nudges someone who is
      // mid-sentence. The cursor itself does not move - they are still here.
      const current = await StudyLessonState.findOne({ userId: auth.id, studyId, lessonDay })
        .select('currentStep')
        .lean<{ currentStep?: string }>();
      if (isCursorStep(current?.currentStep)) {
        await moveCursor(auth.id, studyId, lessonDay, current!.currentStep as never);
      }
    }

    const doc = await StudyLessonState.findOne({
      userId: auth.id,
      studyId,
      lessonDay,
    }).lean<LessonStateDoc>();

    return jsonV1({
      state: serialise(studyId, lessonDay, doc),
      completion: completion
        ? {
            recorded: completion.recorded,
            reason: completion.reason ?? null,
            studyCompleted: completion.studyCompleted,
            xp: completion.xp,
            noteId,
            minutesSpent,
            nextLessonDay: nextLessonDay(study, lessonDay),
            ...(chapterEntry
              ? { chapterNext: nextChapterFor(lesson.book, lesson.chapter) }
              : {}),
          }
        : null,
      feedbackPrompt,
    });
  } catch (error) {
    return handleV1Error(error);
  }
}
