import {
  Award,
  BadgeCheck,
  BookOpen,
  Camera,
  FlaskConical,
  Flame,
  GraduationCap,
  HeartHandshake,
  MessageSquare,
  PartyPopper,
  Trophy,
  UserPlus,
  Zap,
  type LucideIcon,
} from "lucide-react"
import type { FriendPost } from "../../lib/friends/types"

/** The colour of an achievement, light and dark. */
export const TONE = {
  flame: "text-[#EA580C]",
  teal: "text-teal dark:text-teal-400",
  ai: "text-[#7C3AED] dark:text-[#A78BFA]",
  positive: "text-[#16A34A] dark:text-[#4ADE80]",
} as const

export type Milestone = { icon: LucideIcon; tone: keyof typeof TONE; label: string; description: string }

const make = (label: string, description: string, icon: LucideIcon, tone: keyof typeof TONE): Milestone => ({
  label,
  description,
  icon,
  tone,
})

/** The copy of the app's friend_milestone_tile.dart, keyed by badge id. */
const BADGES: Record<string, Milestone> = {
  streak30: make("30-dagenreeks", "30 dagen op rij gelezen", Flame, "flame"),
  streak60: make("60-dagenreeks", "60 dagen op rij gelezen", Flame, "flame"),
  streak90: make("90-dagenreeks", "90 dagen op rij gelezen", Flame, "flame"),
  streak120: make("120-dagenreeks", "120 dagen op rij gelezen", Flame, "flame"),
  verified: make("Geverifieerd", "Geverifieerd account", BadgeCheck, "teal"),
  contributor: make("Bijdrager", "Schreef mee aan een studie", HeartHandshake, "teal"),
  completed1: make("Studie af", "Een bijbelstudie voltooid", Award, "ai"),
  completed5: make("Vijf studies af", "5 studies voltooid", GraduationCap, "ai"),
  completed10: make("Tien studies af", "10 studies voltooid", GraduationCap, "ai"),
  bibleyear: make("Hele Bijbel gelezen", "In een jaar de Bijbel door", BookOpen, "teal"),
  points100: make("100 XP", "100 XP verdiend", Zap, "positive"),
  points500: make("500 XP", "500 XP verdiend", Zap, "positive"),
  points1000: make("1000 XP", "1000 XP verdiend", Zap, "positive"),
  premium: make("BijbelStudie Pro", "Leest en studeert nu met Pro", Award, "teal"),
  invite: make("Uitnodiger", "Nodigde een vriend uit", UserPlus, "teal"),
  commenter: make("Deelnemer", "Plaatste een bericht", MessageSquare, "ai"),
  profilepic: make("Profielfoto", "Stelde een profielfoto in", Camera, "teal"),
  firstlesson: make("Eerste les", "Eerste les gedaan", GraduationCap, "ai"),
  tester: make("Bètatester", "Test BijbelStudie mee", FlaskConical, "ai"),
  anniversary: make("Eén jaar lid", "Al een jaar bij BijbelStudie", PartyPopper, "positive"),
}

/** The id in `study:<id>`, or null for any other post. */
export function studyIdOf(post: FriendPost): string | null {
  const source = post.sourceId ?? ""
  if (post.kind !== "milestone" || !source.startsWith("study:")) return null
  return source.slice("study:".length).trim() || null
}

/** What a milestone post is about. Never shows an id. */
export function milestoneOf(post: FriendPost): Milestone {
  const source = post.sourceId ?? ""
  const reference = post.reference?.trim() ?? ""
  const body = post.body.trim()
  if (source.startsWith("badge:")) {
    return BADGES[source.slice("badge:".length)] ?? make(reference || "Nieuwe badge", "", Award, "ai")
  }
  const days = source.startsWith("streak:")
    ? Number.parseInt(source.slice("streak:".length), 10)
    : Number.parseInt(/^(\d+) dagen op rij/.exec(body)?.[1] ?? "", 10)
  if (Number.isFinite(days)) return make(`${days} dagen op rij`, "Elke dag in de Bijbel gelezen", Flame, "flame")
  if (source.startsWith("study:")) {
    return make(reference || "Studie afgerond", reference ? "Studie afgerond" : "", GraduationCap, "ai")
  }
  return make(body || "Een mijlpaal", "", Trophy, "teal")
}

/** What the line says after the name, word for word the app's. */
export function sentenceOf(post: FriendPost): string {
  const source = post.sourceId ?? ""
  if (post.kind === "verse") return "deelde een tekst"
  if (post.kind === "note") return post.reference ? `deelde een notitie bij ${post.reference}` : "deelde een notitie"
  if (post.kind === "milestone") {
    if (source === "badge:premium") return "is nu Pro-lid"
    if (source.startsWith("badge:")) return "verdiende een badge"
    if (source.startsWith("streak:")) return "houdt de leesreeks vol"
    if (source.startsWith("study:")) return "rondde een studie af"
    return "bereikte een mijlpaal"
  }
  return "deelde iets"
}
