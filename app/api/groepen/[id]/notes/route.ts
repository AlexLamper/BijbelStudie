import { tr } from "../../../../../lib/i18n";
import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../../../../../lib/authOptions"
import connectMongoDB from "../../../../../lib/mongodb"
import StudyGroup from "../../../../../models/StudyGroup"
import Note from "../../../../../models/Note"
import User from "../../../../../models/User"

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: tr("app.api.groepen.id.notes.route.niet-ingelogd") }, { status: 401 })

  await connectMongoDB()
  const user = await User.findOne({ email: session.user.email }).lean()
  if (!user) return NextResponse.json({ error: tr("app.api.groepen.id.notes.route.gebruiker-niet-gevonden") }, { status: 404 })

  const userId  = (user as { _id: { toString(): string } })._id.toString()
  const group   = await StudyGroup.findById(id).lean()
  if (!group) return NextResponse.json({ error: tr("app.api.groepen.id.notes.route.groep-niet-gevonden") }, { status: 404 })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isMember = (group as any).members?.some(
    (m: { userId: { toString(): string } }) => m.userId.toString() === userId
  )
  if (!isMember) return NextResponse.json({ error: tr("app.api.groepen.id.notes.route.geen-toegang") }, { status: 403 })

  // Notes shared with this group - stored with groupId field
  const notes = await Note.find({ groupId: id })
    .populate("userId", "name image")
    .sort({ createdAt: -1 })
    .limit(50)
    .lean()

  return NextResponse.json({ notes })
}
