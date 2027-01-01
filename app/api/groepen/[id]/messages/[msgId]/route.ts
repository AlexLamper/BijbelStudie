import { tr } from "../../../../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../../../../../../lib/authOptions"
import connectMongoDB from "../../../../../../lib/mongodb"
import StudyGroup from "../../../../../../models/StudyGroup"
import GroupMessage from "../../../../../../models/GroupMessage"
import User from "../../../../../../models/User"

// DELETE - soft-delete a message (own message or leader)
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string; msgId: string }> }
) {
  const { id, msgId } = await params
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: tr("app.api.groepen.id.messages.msgId.route.niet-ingelogd") }, { status: 401 })

  await connectMongoDB()
  const user = await User.findOne({ email: session.user.email }).lean() as unknown as { _id: { toString(): string } } | null
  if (!user) return NextResponse.json({ error: tr("app.api.groepen.id.messages.msgId.route.gebruiker-niet-gevonden") }, { status: 404 })

  const userId = user._id.toString()

  const [group, msg] = await Promise.all([
    StudyGroup.findById(id).lean() as unknown as Promise<{ members: Array<{ userId: { toString(): string }; role: string }> } | null>,
    GroupMessage.findById(msgId).lean() as unknown as Promise<{ userId: { toString(): string }; deletedAt: Date | null } | null>,
  ])

  if (!group) return NextResponse.json({ error: tr("app.api.groepen.id.messages.msgId.route.groep-niet-gevonden") }, { status: 404 })
  if (!msg)   return NextResponse.json({ error: tr("app.api.groepen.id.messages.msgId.route.bericht-niet-gevonden") }, { status: 404 })
  if (msg.deletedAt) return NextResponse.json({ error: tr("app.api.groepen.id.messages.msgId.route.al-verwijderd") }, { status: 400 })

  const member = group.members.find(m => m.userId.toString() === userId)
  if (!member) return NextResponse.json({ error: tr("app.api.groepen.id.messages.msgId.route.geen-toegang") }, { status: 403 })

  const isOwner = msg.userId.toString() === userId
  const isLeader = member.role === "leader"

  if (!isOwner && !isLeader) {
    return NextResponse.json({ error: tr("app.api.groepen.id.messages.msgId.route.geen-toestemming-om-dit-bericht-te") }, { status: 403 })
  }

  await GroupMessage.findByIdAndUpdate(msgId, { $set: { deletedAt: new Date() } })

  return NextResponse.json({ message: tr("app.api.groepen.id.messages.msgId.route.bericht-verwijderd") })
}
