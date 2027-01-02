"use client"

import { tr } from "../../lib/i18n";
import { useEffect, useState } from "react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import {
  BookMarked, Check, Crown, FileText, GraduationCap, HelpCircle, Info, LibraryBig, LogOut, Menu,
  MessageSquare, NotebookPen, Settings, Share, ShieldCheck, type LucideIcon,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { BRAND } from "../../lib/i18n/brand";
import { HAS_IMPRINT, HAS_LIBRARY } from "../../lib/i18n/content";

/**
 * The three buttons in the corner of the profile card: share the app, settings
 * and the rest of the menu.
 */

const ITEM = "bs-nav-row cursor-pointer no-underline"

type Entry = { label: string; href: string; icon: LucideIcon }

const PLACES: Entry[] = [
  { label: tr("components.profile.ProfileMenu.bijbelstudies"), href: "/studies", icon: GraduationCap },
  { label: tr("components.profile.ProfileMenu.notities-en-markeringen"), href: "/notities", icon: NotebookPen },
  { label: tr("components.profile.ProfileMenu.je-boekenkast"), href: "/profiel/bijbel", icon: BookMarked },
  ...(HAS_LIBRARY ? [{ label: tr("components.profile.ProfileMenu.bibliotheek"), href: "/bronnen", icon: LibraryBig }] : []),
  { label: `${BRAND.name} Pro`, href: "/abonnement", icon: Crown },
]

const SUPPORT: Entry[] = [
  { label: tr("components.profile.ProfileMenu.help"), href: "/help", icon: HelpCircle },
  { label: tr("components.profile.ProfileMenu.feedback"), href: "/feedback", icon: MessageSquare },
  { label: tr("components.profile.ProfileMenu.privacybeleid"), href: "/privacybeleid", icon: ShieldCheck },
  { label: tr("components.profile.ProfileMenu.gebruiksvoorwaarden"), href: "/algemene-voorwaarden", icon: FileText },
  ...(HAS_IMPRINT ? [{ label: tr("components.profile.ProfileMenu.impressum"), href: "/impressum", icon: Info }] : []),
]

function Entries({ items }: { items: Entry[] }) {
  return items.map(({ label, href, icon: Icon }) => (
    <DropdownMenuItem key={href} asChild className={ITEM}>
      <Link href={href}>
        <Icon size={18} className="text-ink-muted" aria-hidden /> {label}
      </Link>
    </DropdownMenuItem>
  ))
}

export default function ProfileMenu() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2500)
    return () => clearTimeout(t)
  }, [copied])

  // The product, not the reader: the personal invite link has its own card.
  async function shareApp() {
    const url = `${window.location.origin}/app`
    const text = tr("components.profile.ProfileMenu.met-bijbelstudie-lees-je-de-bijbel")
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: BRAND.name, text, url })
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`)
        setCopied(true)
      }
    } catch {
      // Dismissed or blocked: nothing to report.
    }
  }

  return (
    <div className="flex items-center gap-0.5">
      <span role="status" className={copied ? "bs-tag bs-teal bs-a-rise absolute right-1 top-11 whitespace-nowrap" : "sr-only"}>
        {copied ? tr("components.profile.ProfileMenu.link-gekopieerd") : ""}
      </span>
      <button type="button" onClick={shareApp} aria-label={tr("components.profile.ProfileMenu.deel-de-app")} title={tr("components.profile.ProfileMenu.deel-de-app")} className="bs-icon-btn">
        {copied ? <Check size={20} className="text-link" aria-hidden /> : <Share size={20} aria-hidden />}
      </button>
      <Link href="/instellingen" aria-label={tr("components.profile.ProfileMenu.instellingen")} title={tr("components.profile.ProfileMenu.instellingen")} className="bs-icon-btn">
        <Settings size={20} aria-hidden />
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label={tr("components.profile.ProfileMenu.menu")} title={tr("components.profile.ProfileMenu.menu")} className="bs-icon-btn">
          <Menu size={21} aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[264px] rounded-[16px] border-line bg-surface p-2">
          <Entries items={PLACES} />
          <DropdownMenuSeparator className="bg-line" />
          <Entries items={SUPPORT} />
          <DropdownMenuSeparator className="bg-line" />
          <DropdownMenuItem onSelect={() => void signOut({ callbackUrl: "/" })} className={`${ITEM} !text-danger`}>
            <LogOut size={18} aria-hidden />{tr("components.profile.ProfileMenu.uitloggen")}</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
