"use client"

import { tr } from "../../lib/i18n";
import { useRef, useState } from "react"
import { useSession } from "next-auth/react"
import { Camera, Loader2, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu"
import UserPhoto from "../kit/UserPhoto"
import { AVATAR_ACCEPT, deleteAvatar, uploadAvatar } from "../../lib/avatarClient"

/**
 * The round photo of the profile card with the camera over its corner: without a
 * photo a click opens the file picker, with one it offers replace or remove.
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
      setError(err instanceof Error ? err.message : tr("components.profile.AvatarEditor.dat-is-niet-gelukt-probeer-het"))
    } finally {
      setBusy(false)
    }
  }

  const trigger = (
    <button
      type="button"
      disabled={busy || !session?.user}
      onClick={hasPhoto ? undefined : () => input.current?.click()}
      aria-label={hasPhoto ? tr("components.profile.AvatarEditor.profielfoto-wijzigen") : tr("components.profile.AvatarEditor.profielfoto-toevoegen")}
      className="relative block h-24 w-24 rounded-full max-sm:h-[72px] max-sm:w-[72px]"
    >
      <UserPhoto
        name={session?.user?.name}
        image={session?.user?.image}
        size={96}
        fill="#0F766E"
        className="!h-full !w-full !text-[38px]"
      />
      {busy && (
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/35">
          <Loader2 size={24} className="animate-spin text-white" aria-hidden />
        </span>
      )}
      <span className="absolute -bottom-[2px] -right-[2px] flex h-[34px] w-[34px] items-center justify-center rounded-full border-[3px] border-surface bg-teal text-white">
        <Camera size={16} aria-hidden />
      </span>
    </button>
  )

  return (
    <div className="flex w-24 flex-none flex-col gap-2 max-sm:w-[72px]">
      {hasPhoto ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-[200px] rounded-[16px] border-line bg-surface p-2">
            <DropdownMenuItem className="bs-nav-row cursor-pointer" onSelect={() => input.current?.click()}>
              <Camera size={18} aria-hidden />{tr("components.profile.AvatarEditor.nieuwe-foto")}</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => run(deleteAvatar)} className="bs-nav-row cursor-pointer !text-danger">
              <Trash2 size={18} aria-hidden />{tr("components.profile.AvatarEditor.foto-verwijderen")}</DropdownMenuItem>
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
      {error && <p role="alert" className="bs-small font-semibold !text-danger">{error}</p>}
    </div>
  )
}
