import { tr } from "../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../../../lib/authOptions"
import connectMongoDB from "../../../lib/mongodb"
import StudyGroup from "../../../models/StudyGroup"
import User from "../../../models/User"
import { isAdminEmail } from "../../../lib/adminEmails"
import { resolveIsPro, type PremiumUserFields } from "../../../lib/mobilePremium"
import { canCreateGroup, GROUP_LIMIT_MESSAGE } from "../../../lib/entitlements"
import { tooMany } from '../../../lib/writeGuard';
import { LIMITS } from '../../../lib/limits';
import { TEXT_LIMITS, clampText } from '../../../lib/textLimits';

function generateCode(length = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("")
}

// GET - list public groups + caller's groups
// ?mine=true returns only the caller's groups (minimal fields for dropdowns)
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: tr("app.api.groepen.route.niet-ingelogd") }, { status: 401 })

  await connectMongoDB()
  const user = await User.findOne({ email: session.user.email }).lean()
  if (!user) return NextResponse.json({ error: tr("app.api.groepen.route.gebruiker-niet-gevonden") }, { status: 404 })

  const userId = (user as { _id: { toString(): string } })._id.toString()

  const myGroups = await StudyGroup.find({ "members.userId": userId })
    .sort({ updatedAt: -1 })
    .populate("createdBy", "name image")
    .lean()

  // Minimal response for note-modal dropdowns
  if (req.nextUrl.searchParams.get("mine") === "true") {
    return NextResponse.json({
      groups: myGroups.map((g: Record<string, unknown>) => ({ _id: g._id, name: g.name })),
    })
  }

  // `-inviteCode`: the discover list is readable by every signed-in user, and an
  // invite code is a credential. Members get the code from the group page.
  const publicGroups = await StudyGroup.find({ isPublic: true })
    .select("-inviteCode")
    .sort({ createdAt: -1 })
    .limit(50)
    .populate("createdBy", "name image")
    .lean()

  return NextResponse.json({ publicGroups, myGroups })
}

// POST - create a group
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: tr("app.api.groepen.route.niet-ingelogd") }, { status: 401 })

  const body = await req.json()
  const { name, description, isPublic, planId } = body

  if (!name?.trim()) return NextResponse.json({ error: tr("app.api.groepen.route.naam-is-verplicht") }, { status: 400 })

  await connectMongoDB()
  const user = await User.findOne({ email: session.user.email }).lean()
  if (!user) return NextResponse.json({ error: tr("app.api.groepen.route.gebruiker-niet-gevonden") }, { status: 404 })

  const proUser = user as PremiumUserFields & { _id: unknown }
  const userId = proUser._id
  const limited = await tooMany([[LIMITS.groupCreateDay, String(userId)]])
  if (limited) return limited

  // Leading one group is free; leading more is Pro (lib/entitlements.ts).
  // Joining is never limited. Pro is resolved through `resolveIsPro` - the
  // Stripe-only `subscribed` flag sent App Store subscribers and admins to the
  // paywall for something they already had. The app's /api/v1/groups applies
  // the same rule, so a limit cannot be walked around by switching clients.
  const isPro = resolveIsPro(proUser, isAdminEmail(session.user.email))
  if (!isPro) {
    const led = await StudyGroup.countDocuments({ createdBy: userId })
    if (!canCreateGroup(led, isPro)) {
      return NextResponse.json(
        { error: GROUP_LIMIT_MESSAGE, code: "GROUP_LIMIT_REACHED" },
        { status: 403 }
      )
    }
  }

  // Generate unique invite code
  let inviteCode = generateCode()
  let exists = await StudyGroup.findOne({ inviteCode })
  while (exists) { inviteCode = generateCode(); exists = await StudyGroup.findOne({ inviteCode }) }

  const group = await StudyGroup.create({
    name: clampText(name.trim(), TEXT_LIMITS.groupName),
    description: clampText(description?.trim() || "", TEXT_LIMITS.groupDescription),
    isPublic:   isPublic !== false,
    inviteCode,
    createdBy:  userId,
    members:    [{ userId, role: "leader" }],
    planId:     planId || null,
  })

  return NextResponse.json({ group }, { status: 201 })
}
