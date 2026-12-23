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
import UserPhoto from "../kit/UserPhoto"
import { AVATAR_ACCEPT, deleteAvatar, uploadAvatar } from "../../lib/avatarClient"

/**
 * The profile header's large round photo with the teal camera button over its
 * bottom-right corner, like the app's `ProfileAvatarEditor`: without a photo a
 * click opens the file picker, with one it offers replace or remove.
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
      className="relative flex h-24 w-24 cursor-pointer rounded-full disabled:cursor-default sm:h-32 sm:w-32 lg:h-[168px] lg:w-[168px]"
    >
      <UserPhoto
        name={session?.user?.name}
        image={session?.user?.image}
        size={168}
        className="!h-full !w-full !text-[40px] lg:!text-[68px]"
      />
      {busy && (
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/35">
          <Loader2 size={28} className="animate-spin text-white" aria-hidden />
        </span>
      )}
      <span className="absolute -bottom-[2px] -right-[2px] flex h-[31px] w-[31px] items-center justify-center rounded-full border-2 border-line-soft bg-teal-dark text-white dark:border-background sm:h-10 sm:w-10 lg:bottom-0 lg:right-0 lg:h-[52px] lg:w-[52px] lg:border-[3px]">
        <Camera className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" aria-hidden />
      </span>
    </button>
  )

  return (
    <div className="flex w-24 flex-none flex-col gap-2 sm:w-32 lg:w-[168px]">
      {hasPhoto ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="rounded-[12px] border-line bg-surface">
            <DropdownMenuItem className="min-h-10 cursor-pointer" onSelect={() => input.current?.click()}>
              <Camera size={16} aria-hidden /> Nieuwe foto
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => run(deleteAvatar)} className="min-h-10 cursor-pointer text-danger focus:text-danger dark:text-red-400 dark:focus:text-red-400">
              <Trash2 size={16} aria-hidden /> Foto verwijderen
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
        <p role="alert" className="text-[12px] font-semibold leading-[1.4] text-danger dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
