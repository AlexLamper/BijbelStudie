"use client"

import { useRef, useState } from "react"
import { useSession } from "next-auth/react"
import { Camera, Loader2, Trash2 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import AccountAvatar from "../kit/AccountAvatar"
import { AVATAR_ACCEPT, deleteAvatar, uploadAvatar } from "../../lib/avatarClient"

const SIZE = 96

/**
 * The profile header's avatar with a camera badge, like the app's
 * `ProfileAvatarEditor`: without a photo a click opens the file picker, with
 * one it offers replace or remove. The badge sits bottom-left, because the
 * streak and the PRO mark own the right-hand corners.
 */
export default function AvatarEditor() {
  const { data: session, update } = useSession()
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const hasPhoto = Boolean(session?.user?.image?.trim())

  async function run(action: () => Promise<unknown>) {
    setBusy(true)
    setError(null)
    try {
      await action()
      // Re-reads the session, so the top bar shows the new photo at once.
      await update()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Dat is niet gelukt. Probeer het opnieuw.")
    } finally {
      setBusy(false)
    }
  }

  const trigger = (
    <button
      type="button"
      disabled={busy || !session?.user}
      onClick={hasPhoto ? undefined : () => input.current?.click()}
      aria-label={hasPhoto ? "Profielfoto wijzigen" : "Profielfoto toevoegen"}
      className="relative flex cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-default"
    >
      <AccountAvatar size={SIZE} />
      {busy && (
        <span className="absolute inset-[6px] flex items-center justify-center rounded-full bg-black/35">
          <Loader2 size={26} className="animate-spin text-white" aria-hidden />
        </span>
      )}
      <span
        className="absolute -bottom-[2px] -left-[2px] flex h-[30px] w-[30px] items-center justify-center rounded-full bg-teal text-white"
        style={{ border: "2px solid var(--surface)" }}
      >
        <Camera size={15} aria-hidden />
      </span>
    </button>
  )

  return (
    <div className="flex w-[96px] flex-none flex-col gap-2">
      {hasPhoto ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onSelect={() => input.current?.click()}>
              <Camera size={16} className="mr-2" aria-hidden /> Nieuwe foto
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => run(deleteAvatar)} className="text-danger focus:text-danger">
              <Trash2 size={16} className="mr-2" aria-hidden /> Foto verwijderen
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        trigger
      )}
      <input
        ref={input}
        type="file"
        accept={AVATAR_ACCEPT}
        className="hidden"
        onChange={event => {
          const file = event.target.files?.[0]
          // Cleared, so picking the same file again fires another change.
          event.target.value = ""
          if (file) void run(() => uploadAvatar(file))
        }}
      />
      {error && (
        <p role="alert" className="text-[11.5px] font-semibold leading-[1.4] text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
