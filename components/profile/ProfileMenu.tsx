"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { signOut } from "next-auth/react"
import {
  BookMarked, Check, Crown, FileText, GraduationCap, HelpCircle, LibraryBig, LogOut, Menu,
  MessageSquare, NotebookPen, Settings, Share, ShieldCheck, type LucideIcon,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"

/**
 * The profile's top bar: the section label, then share the app, settings and
 * the rest of the menu - the app's `_HeaderBar` and `showProfileMenuSheet`.
 */

const ICON_BUTTON =
  "flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full text-ink transition-colors hover:bg-line lg:h-11 lg:w-11"

const ITEM = "min-h-10 cursor-pointer gap-3 rounded-[8px] px-3 text-[14px] font-medium text-ink no-underline"

type Entry = { label: string; href: string; icon: LucideIcon }

const PLACES: Entry[] = [
  { label: "Bijbelstudies", href: "/studies", icon: GraduationCap },
  { label: "Notities en markeringen", href: "/notities", icon: NotebookPen },
  { label: "Je boekenkast", href: "/profiel/bijbel", icon: BookMarked },
  { label: "Bibliotheek", href: "/bronnen", icon: LibraryBig },
  { label: "BijbelStudie Pro", href: "/abonnement", icon: Crown },
]

const SUPPORT: Entry[] = [
  { label: "Help", href: "/help", icon: HelpCircle },
  { label: "Feedback", href: "/feedback", icon: MessageSquare },
  { label: "Privacybeleid", href: "/privacybeleid", icon: ShieldCheck },
  { label: "Gebruiksvoorwaarden", href: "/algemene-voorwaarden", icon: FileText },
]

function Entries({ items }: { items: Entry[] }) {
  return items.map(({ label, href, icon: Icon }) => (
    <DropdownMenuItem key={href} asChild className={ITEM}>
      <Link href={href}>
        <Icon className="text-ink-muted" aria-hidden /> {label}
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
    const text = "Met BijbelStudie lees je de Bijbel met uitleg erbij, maak je aantekeningen en volg je begeleide studies. Kijk zelf even:"
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: "BijbelStudie", text, url })
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`)
        setCopied(true)
      }
    } catch {
      // Dismissed or blocked: nothing to report.
    }
  }

  return (
    <div className="flex h-11 items-center gap-1 pl-1">
      <p className="flex-1 text-[12px] font-semibold uppercase tracking-[1.2px] text-ink-faint lg:text-[13px] lg:tracking-[1.6px]">
        Profiel
      </p>
      <span role="status" className="text-[13px] font-semibold text-teal-dark dark:text-teal-400">
        {copied ? "Link gekopieerd" : ""}
      </span>
      <button type="button" onClick={shareApp} aria-label="Deel de app" title="Deel de app" className={ICON_BUTTON}>
        {copied ? <Check size={22} aria-hidden /> : <Share size={22} aria-hidden />}
      </button>
      <Link href="/instellingen" aria-label="Instellingen" title="Instellingen" className={ICON_BUTTON}>
        <Settings size={22} aria-hidden />
      </Link>
      <DropdownMenu>
        <DropdownMenuTrigger aria-label="Menu" title="Menu" className={ICON_BUTTON}>
          <Menu size={24} aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[264px] rounded-card border-line bg-surface p-[6px]">
          <Entries items={PLACES} />
          <DropdownMenuSeparator className="bg-line" />
          <Entries items={SUPPORT} />
          <DropdownMenuSeparator className="bg-line" />
          <DropdownMenuItem
            onSelect={() => void signOut({ callbackUrl: "/" })}
            className={`${ITEM} text-danger focus:text-danger dark:text-red-400 dark:focus:text-red-400`}
          >
            <LogOut aria-hidden /> Uitloggen
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
