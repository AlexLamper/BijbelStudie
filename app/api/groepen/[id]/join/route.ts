import { tr } from "../../../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../../../../../lib/authOptions"
import connectMongoDB from "../../../../../lib/mongodb"
import StudyGroup from "../../../../../models/StudyGroup"
import User from "../../../../../models/User"
import { tooMany } from '../../../../../lib/writeGuard';
import { LIMITS } from '../../../../../lib/limits';

// POST /api/groepen/[id]/join
// Body: { inviteCode? } - required only if group is private
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: tr("app.api.groepen.id.join.route.niet-ingelogd") }, { status: 401 })

  await connectMongoDB()
  const user = await User.findOne({ email: session.user.email }).lean()
  if (!user) return NextResponse.json({ error: tr("app.api.groepen.id.join.route.gebruiker-niet-gevonden") }, { status: 404 })

  const userId = (user as { _id: unknown })._id
  const limited = await tooMany([[LIMITS.joinCode, String(userId)]])
  if (limited) return limited
  const group  = await StudyGroup.findById(id)
  if (!group) return NextResponse.json({ error: tr("app.api.groepen.id.join.route.groep-niet-gevonden") }, { status: 404 })

  // Check already a member
  const alreadyMember = group.members.some(
    (m: { userId: { toString(): string } }) => m.userId.toString() === userId.toString()
  )
  if (alreadyMember) return NextResponse.json({ error: tr("app.api.groepen.id.join.route.u-bent-al-lid-van-deze") }, { status: 409 })

  // Private group requires invite code
  if (!group.isPublic) {
    const { inviteCode } = await req.json().catch(() => ({}))
    if (!inviteCode || inviteCode.toUpperCase() !== group.inviteCode) {
      return NextResponse.json({ error: tr("app.api.groepen.id.join.route.ongeldige-uitnodigingscode") }, { status: 403 })
    }
  }

  group.members.push({ userId, role: "member", joinedAt: new Date() })
  await group.save()

  return NextResponse.json({ message: tr("app.api.groepen.id.join.route.succesvol-lid-geworden") })
}
