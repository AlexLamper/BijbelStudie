/**
 * One-off: make existing FriendProfile rows findable (`discoverable: true`).
 *
 *   node scripts/backfill-friend-discoverable.mjs --dry-run      # counts only, writes nothing
 *   node scripts/backfill-friend-discoverable.mjs                # also a dry run: the default is safe
 *   node scripts/backfill-friend-discoverable.mjs --apply        # writes the SAFE subset
 *   node scripts/backfill-friend-discoverable.mjs --apply --include-opt-outs
 *   node scripts/backfill-friend-discoverable.mjs --revert <file>
 *   ... --db scriptura                                           # production; default is the URI's own
 *
 * WHY. `discoverable` used to default to false and is now true by default
 * (models/FriendProfile.js), so everyone can be found by name
 * (GET /api/v1/friends/people). The schema default only reaches NEW rows;
 * rows written before it keep `false`.
 *
 * WHY THE DEFAULT IS A SUBSET. `discoverable: false` does not mean the reader
 * chose it. `profileFor()` (lib/friends/service.ts) upserts a row on any call
 * to `getFeed()`, i.e. on merely OPENING the Vriendenkring, and mongoose wrote
 * the then-current default into it. So most `false` rows are an accident of
 * visiting a screen, not a decision.
 *
 * The two cases are told apart by contact hashes. `phoneHashes`/`emailHashes`
 * are only ever written by `saveOwnHashes`, which a reader reaches by actively
 * turning findability ON. So a `false` row WITH hashes means "switched it on,
 * then switched it off" - a real opt-out. A `false` row WITHOUT hashes was
 * never a choice.
 *
 *   default            -> flips only rows with NO hashes (never a choice)
 *   --include-opt-outs -> also flips rows WITH hashes (overrides real opt-outs)
 *
 * REVERSIBLE. --apply writes the ids it touched to
 * backfill-discoverable-<timestamp>.json before changing anything. Feed that
 * file back with --revert to set those same rows to false again.
 *
 * Users with NO FriendProfile row are not touched and need no row: the lookup
 * code treats a missing row as findable (lib/friends/service.ts hiddenUserIds -
 * only an explicit `false` hides anyone).
 *
 * ENVIRONMENT. Ambient MONGODB_URI wins; `.env.local` is the fallback for local
 * runs. Idempotent - a second run finds nothing to change.
 */

import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';

const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
    }
  }
}

const DRY_RUN = process.argv.includes('--dry-run') || !process.argv.includes('--apply');
const INCLUDE_OPT_OUTS = process.argv.includes('--include-opt-outs');
const dbFlag = process.argv.indexOf('--db');
const DB_NAME = dbFlag > -1 ? process.argv[dbFlag + 1] : undefined;
const revertFlag = process.argv.indexOf('--revert');
const REVERT_FILE = revertFlag > -1 ? process.argv[revertFlag + 1] : undefined;

/** A row whose hashes exist means the reader once turned findability ON. */
const HAS_HASHES = {
  $or: [{ phoneHashes: { $exists: true, $ne: [] } }, { emailHashes: { $exists: true, $ne: [] } }],
};
const NO_HASHES = {
  phoneHashes: { $not: { $elemMatch: { $exists: true } } },
  emailHashes: { $not: { $elemMatch: { $exists: true } } },
};

async function main() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set');
  await mongoose.connect(process.env.MONGODB_URI, DB_NAME ? { dbName: DB_NAME } : {});
  const db = mongoose.connection.db;
  const profiles = db.collection('friendprofiles');

  if (REVERT_FILE) {
    const ids = JSON.parse(fs.readFileSync(REVERT_FILE, 'utf8')).userIds;
    console.log(`Database: ${db.databaseName} - reverting ${ids.length} rows from ${REVERT_FILE}`);
    const result = await profiles.updateMany(
      { userId: { $in: ids.map((id) => new mongoose.Types.ObjectId(id)) } },
      { $set: { discoverable: false } },
    );
    console.log(`matched ${result.matchedCount}, modified ${result.modifiedCount}`);
    return;
  }

  console.log(`Database: ${db.databaseName}${DRY_RUN ? ' (dry run)' : ''}`);

  const stale = { $or: [{ discoverable: false }, { discoverable: { $exists: false } }] };
  // Default: leave real opt-outs (a false row that still carries hashes) alone.
  const target = INCLUDE_OPT_OUTS ? stale : { $and: [stale, NO_HASHES] };

  const total = await profiles.countDocuments({});
  const explicitFalse = await profiles.countDocuments({ discoverable: false });
  const missing = await profiles.countDocuments({ discoverable: { $exists: false } });
  const alreadyTrue = await profiles.countDocuments({ discoverable: true });
  const optOuts = await profiles.countDocuments({ $and: [{ discoverable: false }, HAS_HASHES] });
  const users = await db.collection('users').countDocuments({});
  const willUpdate = await profiles.countDocuments(target);

  console.log(`users:                      ${users}`);
  console.log(`friendprofiles:             ${total}`);
  console.log(`  discoverable true:        ${alreadyTrue}`);
  console.log(`  discoverable false:       ${explicitFalse}`);
  console.log(`    - never a choice:       ${explicitFalse - optOuts}  (no contact hashes)`);
  console.log(`    - real opt-outs:        ${optOuts}  (has hashes: once switched ON, then OFF)`);
  console.log(`  field missing:            ${missing}`);
  console.log(`  users without a profile:  ${Math.max(0, users - total)} (findable as is, nothing to write)`);
  console.log('');
  console.log(`mode:                       ${INCLUDE_OPT_OUTS ? 'ALL (overrides real opt-outs)' : 'safe subset (opt-outs kept)'}`);
  console.log(`would update:               ${willUpdate}`);

  if (DRY_RUN) {
    console.log('Dry run - nothing written. Re-run with --apply to write.');
    return;
  }

  // Write down what we are about to touch, so --revert can put it back.
  const rows = await profiles.find(target).project({ userId: 1 }).toArray();
  const userIds = rows.map((row) => String(row.userId));
  const backup = path.join(process.cwd(), `backfill-discoverable-${Date.now()}.json`);
  fs.writeFileSync(backup, JSON.stringify({ db: db.databaseName, includeOptOuts: INCLUDE_OPT_OUTS, userIds }, null, 2));
  console.log(`wrote ${backup} (${userIds.length} ids) - revert with --revert ${backup}`);

  const result = await profiles.updateMany(target, { $set: { discoverable: true } });
  console.log(`matched ${result.matchedCount}, modified ${result.modifiedCount}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
