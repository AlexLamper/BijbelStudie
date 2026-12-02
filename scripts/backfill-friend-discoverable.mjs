/**
 * One-off: make every existing FriendProfile findable (`discoverable: true`).
 *
 *   node scripts/backfill-friend-discoverable.mjs --dry-run   # counts only, writes nothing
 *   node scripts/backfill-friend-discoverable.mjs             # also a dry run: the default is safe
 *   node scripts/backfill-friend-discoverable.mjs --apply     # writes the change
 *   ... --db scriptura                                         # production; default is the URI's own
 *
 * WHY. `discoverable` used to default to false and is now true by default
 * (models/FriendProfile.js), so everyone can be found by name
 * (GET /api/v1/friends/people). The schema default only reaches NEW rows;
 * rows written before it keep `false`, and legacy rows may lack the field.
 *
 * WARNING - this cannot tell "never touched" from "switched off on purpose".
 * Both are stored as `discoverable: false` (PATCH /friends/settings, the
 * "Contacten vergeten" scope `own`, and the old default all write the same
 * value). Running with --apply therefore also re-enables readers who opted out.
 * The dry run prints how many rows hold hashes (a sign somebody once chose
 * to be findable) so the owner can judge the size of that group first.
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
const dbFlag = process.argv.indexOf('--db');
const DB_NAME = dbFlag > -1 ? process.argv[dbFlag + 1] : undefined;

async function main() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set');
  await mongoose.connect(process.env.MONGODB_URI, DB_NAME ? { dbName: DB_NAME } : {});
  const db = mongoose.connection.db;
  console.log(`Database: ${db.databaseName}${DRY_RUN ? ' (dry run)' : ''}`);

  const profiles = db.collection('friendprofiles');
  const stale = { $or: [{ discoverable: false }, { discoverable: { $exists: false } }] };

  const total = await profiles.countDocuments({});
  const explicitFalse = await profiles.countDocuments({ discoverable: false });
  const missing = await profiles.countDocuments({ discoverable: { $exists: false } });
  const alreadyTrue = await profiles.countDocuments({ discoverable: true });
  const withHashes = await profiles.countDocuments({
    discoverable: false,
    $or: [{ phoneHashes: { $exists: true, $ne: [] } }, { emailHashes: { $exists: true, $ne: [] } }],
  });
  const users = await db.collection('users').countDocuments({});

  console.log(`users:                     ${users}`);
  console.log(`friendprofiles:            ${total}`);
  console.log(`  discoverable true:       ${alreadyTrue}`);
  console.log(`  discoverable false:      ${explicitFalse}  (of which with contact hashes: ${withHashes})`);
  console.log(`  field missing:           ${missing}`);
  console.log(`  users without a profile: ${Math.max(0, users - total)} (findable as is, nothing to write)`);
  console.log(`would update:              ${explicitFalse + missing}`);

  if (DRY_RUN) {
    console.log('Dry run - nothing written. Re-run with --apply to write.');
    return;
  }
  const result = await profiles.updateMany(stale, { $set: { discoverable: true } });
  console.log(`matched ${result.matchedCount}, modified ${result.modifiedCount}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
