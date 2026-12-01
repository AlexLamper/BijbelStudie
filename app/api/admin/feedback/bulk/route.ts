import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../../lib/adminGuard";
import { buildTriageUpdate } from "../../../../../lib/adminFeedback";
import connectMongoDB from "../../../../../lib/mongodb";
import Feedback from "../../../../../models/Feedback";

/** One bulk action never touches more than this many documents. */
const BULK_MAX = 500;

/**
 * Bulk triage from the inbox: `{ ids, status }` sets one status on many
 * submissions at once. Status only - notes, themes and publishing stay
 * per-item decisions. Validation is the same `buildTriageUpdate` the
 * single-item PATCH uses, and like that route it writes only `$set: { status }`.
 */
export async function PATCH(req: Request) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ongeldige JSON" }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Ongeldige JSON" }, { status: 400 });
  }

  if (!Array.isArray(body.ids) || body.ids.length === 0) {
    return NextResponse.json({ error: "Geen meldingen geselecteerd" }, { status: 400 });
  }
  const ids = [...new Set(body.ids.filter((id): id is string => typeof id === "string" && mongoose.isValidObjectId(id)))];
  if (ids.length === 0) {
    return NextResponse.json({ error: "Geen geldige meldingen geselecteerd" }, { status: 400 });
  }
  if (ids.length > BULK_MAX) {
    return NextResponse.json({ error: `Maximaal ${BULK_MAX} meldingen tegelijk` }, { status: 400 });
  }

  if (body.status === undefined) {
    return NextResponse.json({ error: "Ongeldige status" }, { status: 400 });
  }
  const built = buildTriageUpdate({ status: body.status });
  if (built.ok === false) {
    return NextResponse.json({ error: built.error }, { status: 400 });
  }

  await connectMongoDB();
  const result = await Feedback.updateMany(
    { _id: { $in: ids.map((id) => new mongoose.Types.ObjectId(id)) } },
    { $set: built.set },
  );

  return NextResponse.json({ ok: true, matched: result.matchedCount, modified: result.modifiedCount });
}
