import { tr } from "../../../../lib/i18n";
import { NextResponse } from "next/server"
import { CANONICAL_NL } from "../../../../lib/book-mapping"
import { dayTextReference } from "../../../../lib/dailyVerseTranslation"
import { dayTextCacheControl } from "../../../../lib/httpCache"
import { dayTextInVersion, fetchUpstreamDayText, recordDayText } from "../../../../lib/mobileDayText"

/**
 * GET /api/bible/daytext[?version=<translation id>]
 *
 * Without `version` the answer is exactly what it always was: the
 * Statenvertaling. With it, the same verse comes back in that translation
 * (plus `versionId` and, for NBG51, its required `attribution`), or in the
 * Statenvertaling when the translation is not licensed for it or lacks the
 * verse. The query string is part of the URL, so each translation has its own
 * shared CDN copy.
 */
export async function GET(request: Request) {
  try {
    const requested = new URL(request.url).searchParams.get("version")

    // Same per-day upstream request (and Data Cache entry) as `/api/v1/daytext`.
    const upstream = await fetchUpstreamDayText()

    if (!upstream) {
      return NextResponse.json({ error: tr("app.api.bible.daytext.route.externe-api-niet-bereikbaar") }, { status: 502 })
    }

    // BijbelAPI returns English book names ("Ecclesiastes"); the app is Dutch-only,
    // and the Statenvertaling data is keyed on the canonical Dutch names.
    const book = CANONICAL_NL[upstream.book] ?? upstream.book
    const base = {
      ...upstream,
      book,
      reference: dayTextReference(book, upstream.chapter, upstream.verse, upstream.verseEnd),
    }

    // Files the day in the shared archive that backs "Voorgaande dagen". Best
    // effort inside its own helper, so a database hiccup cannot cost the
    // reader today's verse. The archive stays in the Statenvertaling.
    await recordDayText(base)

    return NextResponse.json(
      await dayTextInVersion(base, requested),
      // Everyone asking for the same translation gets the same verse today, so
      // one shared copy per translation serves them all.
      { headers: { "Cache-Control": dayTextCacheControl() } },
    )
  } catch {
    return NextResponse.json({ error: tr("app.api.bible.daytext.route.verbindingsfout") }, { status: 500 })
  }
}
