import { refLabel } from "../../lib/i18n/books";
import { tr } from "../../lib/i18n";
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
import { BRAND } from "../../lib/i18n/brand";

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
  streak30: make("30-dagenreeks", tr("components.friends.milestone.30-dagen-op-rij-gelezen"), Flame, "flame"),
  streak60: make("60-dagenreeks", tr("components.friends.milestone.60-dagen-op-rij-gelezen"), Flame, "flame"),
  streak90: make("90-dagenreeks", tr("components.friends.milestone.90-dagen-op-rij-gelezen"), Flame, "flame"),
  streak120: make("120-dagenreeks", tr("components.friends.milestone.120-dagen-op-rij-gelezen"), Flame, "flame"),
  verified: make(tr("components.friends.milestone.geverifieerd"), tr("components.friends.milestone.geverifieerd-account"), BadgeCheck, "teal"),
  contributor: make(tr("components.friends.milestone.bijdrager"), tr("components.friends.milestone.schreef-mee-aan-een-studie"), HeartHandshake, "teal"),
  completed1: make(tr("components.friends.milestone.studie-af"), tr("components.friends.milestone.een-bijbelstudie-voltooid"), Award, "ai"),
  completed5: make(tr("components.friends.milestone.vijf-studies-af"), "5 studies voltooid", GraduationCap, "ai"),
  completed10: make(tr("components.friends.milestone.tien-studies-af"), "10 studies voltooid", GraduationCap, "ai"),
  bibleyear: make(tr("components.friends.milestone.hele-bijbel-gelezen"), tr("components.friends.milestone.in-een-jaar-de-bijbel-door"), BookOpen, "teal"),
  points100: make("100 XP", "100 XP verdiend", Zap, "positive"),
  points500: make("500 XP", "500 XP verdiend", Zap, "positive"),
  points1000: make("1000 XP", "1000 XP verdiend", Zap, "positive"),
  premium: make(`${BRAND.name} Pro`, tr("components.friends.milestone.leest-en-studeert-nu-met-pro"), Award, "teal"),
  invite: make(tr("components.friends.milestone.uitnodiger"), tr("components.friends.milestone.nodigde-een-vriend-uit"), UserPlus, "teal"),
  commenter: make(tr("components.friends.milestone.deelnemer"), tr("components.friends.milestone.plaatste-een-bericht"), MessageSquare, "ai"),
  profilepic: make(tr("components.friends.milestone.profielfoto"), tr("components.friends.milestone.stelde-een-profielfoto-in"), Camera, "teal"),
  firstlesson: make(tr("components.friends.milestone.eerste-les"), tr("components.friends.milestone.eerste-les-gedaan"), GraduationCap, "ai"),
  tester: make(tr("components.friends.milestone.betatester"), tr("components.friends.milestone.test-bijbelstudie-mee"), FlaskConical, "ai"),
  anniversary: make(tr("components.friends.milestone.een-jaar-lid"), tr("components.friends.milestone.al-een-jaar-bij-bijbelstudie"), PartyPopper, "positive"),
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
  const reference = refLabel(post.reference?.trim() ?? "")
  const body = post.body.trim()
  if (source.startsWith("badge:")) {
    return BADGES[source.slice("badge:".length)] ?? make(reference || tr("components.friends.milestone.nieuwe-badge"), "", Award, "ai")
  }
  const days = source.startsWith("streak:")
    ? Number.parseInt(source.slice("streak:".length), 10)
    : Number.parseInt(/^(\d+) dagen op rij/.exec(body)?.[1] ?? "", 10)
  if (Number.isFinite(days)) return make(tr("components.friends.milestone.dagen-op-rij", { days: days }), tr("components.friends.milestone.elke-dag-in-de-bijbel-gelezen"), Flame, "flame")
  if (source.startsWith("study:")) {
    return make(reference || tr("components.friends.milestone.studie-afgerond"), reference ? tr("components.friends.milestone.studie-afgerond") : "", GraduationCap, "ai")
  }
  return make(body || tr("components.friends.milestone.een-mijlpaal"), "", Trophy, "teal")
}

/** What the line says after the name, word for word the app's. */
export function sentenceOf(post: FriendPost): string {
  const source = post.sourceId ?? ""
  if (post.kind === "verse") return tr("components.friends.milestone.deelde-een-tekst")
  if (post.kind === "note") return post.reference ? tr("components.friends.milestone.deelde-een-notitie-bij", { reference: post.reference }) : tr("components.friends.milestone.deelde-een-notitie")
  if (post.kind === "milestone") {
    if (source === "badge:premium") return tr("components.friends.milestone.is-nu-pro-lid")
    if (source.startsWith("badge:")) return tr("components.friends.milestone.verdiende-een-badge")
    if (source.startsWith("streak:")) return tr("components.friends.milestone.houdt-de-leesreeks-vol")
    if (source.startsWith("study:")) return tr("components.friends.milestone.rondde-een-studie-af")
    return tr("components.friends.milestone.bereikte-een-mijlpaal")
  }
  return tr("components.friends.milestone.deelde-iets")
}
