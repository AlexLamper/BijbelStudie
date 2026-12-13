import connectMongoDB from '../mongodb';
import LearnDay from '../../models/LearnDay.js';
import { dayKey } from '../streak';
import { ENERGY_PER_DAY } from './rules';

/** Today in Amsterdam, the day every learning counter runs on. */
export function learnToday(now: Date = new Date()): string {
  return dayKey(now);
}

const KEEP_MS = 60 * 24 * 60 * 60 * 1000;

async function ensureDay(userId: string, day: string) {
  try {
    await LearnDay.updateOne(
      { userId, day },
      { $setOnInsert: { userId, day, expireAt: new Date(Date.now() + KEEP_MS) } },
      { upsert: true },
    );
  } catch (error) {
    if ((error as { code?: number }).code !== 11000) throw error;
  }
}

export interface EnergyView {
  left: number;
  max: number;
  unlimited: boolean;
}

export async function readDay(userId: string, isPro: boolean, day = learnToday()) {
  await connectMongoDB();
  const row = await LearnDay.findOne({ userId, day })
    .select('energyUsed xp')
    .lean<{ energyUsed?: number; xp?: number } | null>();
  const energy: EnergyView = {
    left: Math.max(0, ENERGY_PER_DAY - (row?.energyUsed ?? 0)),
    max: ENERGY_PER_DAY,
    unlimited: isPro,
  };
  return { energy, xpToday: row?.xp ?? 0 };
}

/**
 * Pays one energy per key, once per day per key. Never refuses: whether a
 * reader may START is checked up front (`hasEnergy`), and what was started can
 * always be finished.
 */
export async function spendEnergy(userId: string, isPro: boolean, keys: string[], day = learnToday()) {
  if (isPro || keys.length === 0) return;
  await connectMongoDB();
  await ensureDay(userId, day);
  for (const key of keys) {
    await LearnDay.updateOne({ userId, day, keys: { $ne: key } }, { $push: { keys: key }, $inc: { energyUsed: 1 } });
  }
}

export async function hasEnergy(userId: string, isPro: boolean): Promise<boolean> {
  if (isPro) return true;
  const { energy } = await readDay(userId, false);
  return energy.left > 0;
}

/** XP earned on the path today, for the daily goal ring. */
export async function addDayXp(userId: string, amount: number) {
  if (amount <= 0) return;
  await connectMongoDB();
  const day = learnToday();
  await ensureDay(userId, day);
  await LearnDay.updateOne({ userId, day }, { $inc: { xp: amount } });
}
