import { tr } from "../../../../../../../lib/i18n";
import type { NextRequest } from 'next/server';
import {
  cachedJsonV1,
  corsPreflight,
  errorV1,
  handleV1Error,
} from '../../../../../../../lib/apiV1';
import { getMobileBibleChapter } from '../../../../../../../lib/mobileContent';
import {
  COPY_GUARD_REFUSAL,
  isCopyRestricted,
  mayServeToClient,
  requestCapabilities,
} from '../../../../../../../lib/bibleCopyPolicy';
import {
  applyRestrictedTextHeaders,
  restrictedChapterThrottle,
} from '../../../../../../../lib/restrictedText';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return corsPreflight();
}

/**
 * GET /api/v1/bibles/:versionId/:book/:chapter
 *
 * One chapter is the unit of transfer. There is deliberately no endpoint that
 * returns a whole version: 355 MB of corpus must never leave in one response,
 * and per-chapter delivery is what lets a licence be revoked by flipping one
 * entry in lib/mobileLicensing.ts.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ versionId: string; book: string; chapter: string }> },
) {
  try {
    const { versionId, book, chapter } = await params;
    const chapterNumber = Number(chapter);
    if (!Number.isInteger(chapterNumber) || chapterNumber < 1) {
      return errorV1('INVALID_CHAPTER', 400, tr("app.api.v1.bibles.versionId.book.chapter.route.chapter-moet-een-positief-geheel-getal"));
    }

    // A restricted translation is only served to a client that says it can
    // honour the copy limit (lib/bibleCopyPolicy.ts). Unrestricted ones never
    // reach this branch, so no existing client is affected.
    if (!mayServeToClient(versionId, requestCapabilities(req))) {
      return errorV1(COPY_GUARD_REFUSAL.code, COPY_GUARD_REFUSAL.status, COPY_GUARD_REFUSAL.message);
    }

    // Licensed text: a reader's pace, and never a shared CDN copy (which would
    // answer the next caller without this throttle ever running).
    const wait = restrictedChapterThrottle(req, versionId);
    if (wait !== null) {
      return errorV1('RATE_LIMITED', 429, tr("app.api.v1.bibles.versionId.book.chapter.route.probeer-het-over-s-opnieuw", { wait: wait }));
    }

    const decodedBook = decodeURIComponent(book);
    const payload = await getMobileBibleChapter(versionId, decodedBook, chapterNumber);
    if (!payload) return errorV1('NOT_FOUND', 404, tr("app.api.v1.bibles.versionId.book.chapter.route.hoofdstuk-niet-gevonden"));

    if (isCopyRestricted(versionId)) {
      return applyRestrictedTextHeaders(
        cachedJsonV1(req, payload, {
          private: true,
          maxAge: 60 * 60,
          varyHeaders: [tr("app.api.v1.bibles.versionId.book.chapter.route.x-bs-capabilities")],
        }),
      );
    }
    // NOT `immutable`. The default says a scripture URL's body never changes,
    // and that was true until the corpus itself had to be corrected: the
    // Statenvertaling import had 80 verses with another verse merged into them
    // ("[ (Psalms 55:24) ... ]"), and under a year of `immutable` every reader
    // who had already opened one of those chapters would have kept the broken
    // text for a year - the app revalidates with its stored ETag, but a client
    // that was told `immutable` never asks. A day, then revalidate: the ETag
    // makes the common answer a 304, and the shared cache still holds it for a
    // year because a deployment clears that one.
    return cachedJsonV1(req, payload, {
      maxAge: 60 * 60 * 24,
      immutable: false,
      cdnMaxAge: 60 * 60 * 24 * 365,
    });
  } catch (error) {
    return handleV1Error(error);
  }
}
