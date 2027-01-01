import { tr } from "../../../../lib/i18n";
import type { NextRequest } from 'next/server';
import connectMongoDB from '../../../../lib/mongodb';
import { corsPreflight, errorV1, handleV1Error, jsonV1 } from '../../../../lib/apiV1';
import { requireUser } from '../../../../lib/apiAuth';
import { noteCreationGuard, recordNoteUsage } from '../../../../lib/noteXp';
import {
  SYNC_KINDS,
  assertClientId,
  deleteRecord,
  isSyncKind,
  listRecords,
  listTombstones,
  upsertRecord,
  type SyncRecord,
} from '../../../../lib/mobileUserData';
import { tooManyV1 } from '../../../../lib/writeGuard';
import { LIMITS } from '../../../../lib/limits';

export const runtime = 'nodejs';

export async function OPTIONS() {
  return corsPreflight();
}

const MAX_CHANGES = 500;

/**
 * Why a change was not applied. NOTE_LIMIT_REACHED is the free note limit
 * (lib/entitlements.ts): the note stays on the device and is not stored here
 * until the reader has room again or has Pro.
 */
const SKIP_REASON = {
  stale: 'STALE',
  deleted: 'DELETED',
  limit: 'NOTE_LIMIT_REACHED',
} as const;

/**
 * POST /api/v1/sync
 *
 * Body: { since?: ISO string, changes?: Change[] }
 *   Change = { id, kind, updatedAt, deletedAt?, data? }
 *
 * Returns: { serverChanges: SyncRecord[], serverTime, applied, rejected }
 *
 * CONFLICT RULE - last write wins by `updatedAt`; a tie goes to the server.
 * The client's change is applied only when its `updatedAt` is strictly newer
 * than the stored row's. Anything older comes back in `serverChanges` so the
 * device can overwrite its stale copy rather than retrying forever.
 *
 * Deletes are tombstones, never hard deletes from the sync protocol's point of
 * view: a device that has been offline cannot resurrect a deleted row by
 * pushing the copy it still holds, because the tombstone outranks it.
 */
export async function POST(req: NextRequest) {
  try {
    const user = await requireUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      since?: unknown;
      changes?: unknown;
    };

    const since = typeof body.since === 'string' ? new Date(body.since) : null;
    if (since && Number.isNaN(since.getTime())) {
      return errorV1('INVALID_SINCE', 400, tr("app.api.v1.sync.route.since-moet-een-iso-8601-tijdstip"));
    }

    const changes = Array.isArray(body.changes) ? body.changes : [];
    if (changes.length > MAX_CHANGES) {
      return errorV1('TOO_MANY_CHANGES', 413, tr("app.api.v1.sync.route.maximaal-wijzigingen-per-verzoek", { mAX_CHANGES: MAX_CHANGES }));
    }

    await connectMongoDB();

    if (changes.length > 0) {
      const limited = await tooManyV1([[LIMITS.syncAccountDay, user.id, changes.length]]);
      if (limited) return limited;
    }

    // One guard for the whole batch; it counts lazily, and only for creates.
    const canCreateNote = noteCreationGuard(user.id, user.isPro, user.limits.notes);

    let applied = 0;
    const rejected: Array<{ id: string; reason: string }> = [];

    for (const raw of changes) {
      const change = raw as Record<string, unknown>;
      try {
        if (!isSyncKind(change.kind)) {
          rejected.push({ id: String(change.id ?? ''), reason: 'UNKNOWN_KIND' });
          continue;
        }
        const id = assertClientId(change.id);
        const kind = change.kind;

        if (change.deletedAt) {
          const when = new Date(String(change.deletedAt));
          await deleteRecord(user.id, kind, id, Number.isNaN(when.getTime()) ? null : when);
          applied += 1;
          continue;
        }

        const clientUpdatedAt =
          typeof change.updatedAt === 'string' ? new Date(change.updatedAt) : null;
        const outcome = await upsertRecord(
          user.id,
          kind,
          id,
          (change.data ?? {}) as Record<string, unknown>,
          clientUpdatedAt && !Number.isNaN(clientUpdatedAt.getTime()) ? clientUpdatedAt : null,
          { canCreateNote },
        );

        if (outcome.skipped) {
          rejected.push({ id, reason: SKIP_REASON[outcome.skipped] });
        } else {
          applied += 1;
          if (kind === 'note' || kind === 'highlight') {
            const data = (change.data ?? {}) as Record<string, unknown>;
            recordNoteUsage(user.id, user.reverseTrial, kind === 'highlight' ? 'highlight' : data.type, outcome.created);
          }
        }
      } catch (e) {
        rejected.push({
          id: String(change.id ?? ''),
          reason: e instanceof Error ? e.message.slice(0, 120) : 'INVALID',
        });
      }
    }

    // Pull happens after push so a client sees the result of its own writes in
    // the same round trip.
    const serverChanges: SyncRecord[] = [];
    for (const kind of SYNC_KINDS) {
      serverChanges.push(...(await listRecords(user.id, kind, since)));
    }
    serverChanges.push(...(await listTombstones(user.id, since)));

    return jsonV1({
      serverChanges,
      serverTime: new Date().toISOString(),
      applied,
      rejected,
    });
  } catch (error) {
    return handleV1Error(error);
  }
}
