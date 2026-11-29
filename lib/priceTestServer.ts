// Server only: reads and writes the account.
import { randomUUID } from "crypto"
import mongoose from "mongoose"

import connectMongoDB from "./mongodb"
import User from "../models/User"
import {
  assignPriceArm,
  CONTROL_ARM,
  effectivePriceArm,
  PRICE_ARM_IDS,
  PRICE_TEST_ID,
  priceTestRunning,
  readPriceArm,
  readPriceArmCookie,
  readPriceTestConfig,
  type PriceArmId,
  type PriceTestSurface,
} from "./priceTest"
import { armSellableOnWeb } from "./priceTestStripe"

/**
 * Which price arm a reader is in (lib/priceTest.ts). Order: the arm stored on
 * the account, then the guest cookie, then a fresh assignment. The first arm
 * an account gets is written once and kept (the write only lands while the
 * account has none), so website and app agree and the price never jumps.
 */

export interface ResolvedPriceArm {
  /** The arm whose prices this reader is shown and charged. */
  arm: PriceArmId
  /** The arm the reader was put in (differs from `arm` while the test is off). */
  assigned: PriceArmId | null
  /** Whether the test is splitting readers on this surface right now. */
  running: boolean
  /** Value to (re)write into the guest cookie, when it should be. */
  cookie: PriceArmId | null
}

type AccountRef = { userId?: string | null; email?: string | null }

function accountFilter(ref: AccountRef): Record<string, unknown> | null {
  if (ref.userId && mongoose.Types.ObjectId.isValid(ref.userId)) return { _id: ref.userId }
  if (ref.email) return { email: ref.email }
  return null
}

async function readStored(filter: Record<string, unknown>): Promise<{ id: string; arm: PriceArmId | null } | null> {
  const user = await User.findOne(filter)
    .select("_id priceTests")
    .lean<{ _id: unknown; priceTests?: Record<string, string> | null }>()
  if (!user) return null
  return { id: String(user._id), arm: readPriceArm(user.priceTests?.[PRICE_TEST_ID]) }
}

export async function resolvePriceArm(input: AccountRef & {
  cookie?: string | null
  /** Stable id to assign by (the app's install id), so a guest keeps the arm after signing up. */
  subject?: string | null
  surface?: PriceTestSurface
  /** False for reads that must never assign (event stamping). */
  assign?: boolean
}): Promise<ResolvedPriceArm> {
  const surface = input.surface ?? "web"
  const config = readPriceTestConfig()
  const running = priceTestRunning(config, surface)
  const fromCookie = readPriceArmCookie(input.cookie)
  const mayAssign = running && input.assign !== false
  // On the website only arms whose Stripe prices exist (or could be created)
  // are handed out; only looked up when assigning is possible at all.
  const sellable =
    surface === "web" && mayAssign
      ? await Promise.all(PRICE_ARM_IDS.map(async (arm) => [arm, await armSellableOnWeb(arm)] as const))
      : PRICE_ARM_IDS.map((arm) => [arm, true] as const)
  const allowed = sellable.filter(([, ok]) => ok).map(([arm]) => arm)

  let assigned: PriceArmId | null = null
  const filter = accountFilter(input)

  try {
    if (filter) {
      await connectMongoDB()
      const stored = await readStored(filter)
      if (stored) {
        assigned = stored.arm
        if (!assigned && mayAssign) {
          const candidate =
            fromCookie && allowed.includes(fromCookie)
              ? fromCookie
              : assignPriceArm(input.subject || stored.id, config.weights, allowed)
          const path = `priceTests.${PRICE_TEST_ID}`
          // `updateOne` on the one field, never `save()` (see app/api/checkout).
          await User.updateOne({ _id: stored.id, [path]: { $exists: false } }, { $set: { [path]: candidate } })
          assigned = (await readStored({ _id: stored.id }))?.arm ?? candidate
        }
      }
    }
  } catch (error) {
    // A price page must not go down with the database: control is a safe answer.
    console.error("[priceTest] Could not read or store the arm", error)
  }

  if (!assigned) {
    assigned = fromCookie
    if (!assigned && mayAssign) {
      assigned = assignPriceArm(input.subject || randomUUID(), config.weights, allowed)
    }
  }

  let arm = effectivePriceArm(assigned, config, surface)
  // A test arm whose Stripe price cannot be read right now: control, never a
  // price checkout could not charge.
  if (surface === "web" && arm !== CONTROL_ARM && input.assign !== false && !(await armSellableOnWeb(arm))) arm = CONTROL_ARM

  return { arm, assigned, running, cookie: assigned && assigned !== fromCookie ? assigned : null }
}
