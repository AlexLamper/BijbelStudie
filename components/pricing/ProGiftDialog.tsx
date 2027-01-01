"use client"

import { INTL_LOCALE, SITE_TIME_ZONE } from "../../lib/i18n/locale";
import { tr, rich } from "../../lib/i18n";
import * as Dialog from "@radix-ui/react-dialog"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { Languages, MessageSquareText, NotebookPen, X, Zap } from "lucide-react"

import { proGiftTitle, type ProGift } from "../../lib/proGift"
import UserPhoto from "../kit/UserPhoto"
import { PathArt } from "../learn/art/PathArt"

const OPEN = [
  { icon: Zap, label: tr("components.pricing.ProGiftDialog.onbeperkte-energie") },
  { icon: MessageSquareText, label: tr("components.pricing.ProGiftDialog.alle-commentaren") },
  { icon: Languages, label: tr("components.pricing.ProGiftDialog.grondtekst") },
  { icon: NotebookPen, label: tr("components.pricing.ProGiftDialog.onbeperkt-notities") },
]

/** Where the confetti lands, from the middle of the chest: x, y, turn, colour, shape. Fixed, so it was looked at. */
const CONFETTI: [number, number, number, string, number][] = [
  [-162, -8, 20, "#F4C95D", 0], [-150, -52, 70, "#0D9488", 1], [-138, 44, 10, "#2DD4BF", 2], [-128, -92, 40, "#EA580C", 0],
  [-112, 78, 95, "#0D9488", 0], [-104, -66, 15, "#5EEAD4", 1], [-86, -118, 60, "#2DD4BF", 2], [-58, -100, 120, "#F4C95D", 0],
  [-34, -132, 30, "#0D9488", 1], [6, -122, 75, "#EA580C", 2], [34, -138, 10, "#5EEAD4", 0], [62, -104, 50, "#2DD4BF", 1],
  [92, -122, 100, "#F4C95D", 2], [108, -72, 25, "#0D9488", 0], [130, -96, 80, "#5EEAD4", 1], [146, -40, 45, "#EA580C", 0],
  [160, 4, 110, "#2DD4BF", 2], [140, 40, 15, "#0D9488", 1], [118, 80, 65, "#F4C95D", 0], [-152, 20, 35, "#5EEAD4", 0],
]
const SHAPE = ["h-2 w-2 rounded-full", "h-3 w-1.5 rounded-[2px]", "h-[5px] w-[9px] rounded-[2px]"]

const CSS = `
.pg{--pg-ray:rgba(244,201,93,.3);--pg-glow:rgba(244,201,93,.55)}
.dark .pg{--pg-ray:rgba(244,201,93,.13);--pg-glow:rgba(244,201,93,.34)}
.pg.pg-friend{--pg-ray:rgba(45,212,191,.24);--pg-glow:rgba(94,234,212,.55)}
.dark .pg.pg-friend{--pg-ray:rgba(45,212,191,.13);--pg-glow:rgba(45,212,191,.28)}
.pg-rays{position:absolute;left:50%;top:50%;width:620px;height:620px;margin:-310px 0 0 -310px;border-radius:50%;background:repeating-conic-gradient(var(--pg-ray) 0deg 11deg,transparent 11deg 30deg);-webkit-mask-image:radial-gradient(circle,#000 18%,transparent 68%);mask-image:radial-gradient(circle,#000 18%,transparent 68%);animation:pg-turn 26s linear infinite}
.pg-glow{position:absolute;left:50%;top:50%;width:360px;height:360px;margin:-180px 0 0 -180px;border-radius:50%;background:radial-gradient(circle,var(--pg-glow) 0%,transparent 66%);animation:pg-in .6s ease-out both}
.pg-chest{position:relative;transform-origin:50% 88%}
.pg-wait{animation:pg-wait 2.6s ease-in-out infinite}
.pg-shake{animation:pg-shake .85s linear both}
.pg-pop{animation:pg-pop .75s ease both}
.pg-bit{position:absolute;left:50%;top:50%;animation:pg-bit .9s cubic-bezier(.2,.8,.3,1) both}
.pg-rise{animation:pg-rise .5s cubic-bezier(.2,.8,.3,1) .4s both}
.pg-tile{animation:pg-rise .46s cubic-bezier(.3,1.5,.5,1) both}
@keyframes pg-turn{to{transform:rotate(360deg)}}
@keyframes pg-in{from{opacity:0;transform:scale(.4)}}
@keyframes pg-wait{0%,72%,100%{transform:none}78%{transform:rotate(-3deg)}84%{transform:rotate(3deg)}90%{transform:rotate(-2deg)}95%{transform:rotate(1deg)}}
@keyframes pg-shake{0%{transform:none}24%{transform:rotate(2deg) scale(1.03,.96)}48%{transform:rotate(3.5deg) scale(1.04,.95)}60%{transform:rotate(-4.5deg) scale(1.05,.93)}84%{transform:rotate(-4deg) scale(1.07,.88)}100%{transform:scale(1.14,.76)}}
@keyframes pg-pop{0%{transform:scale(1.14,.76)}30%{transform:translateY(-34px) scale(.93,1.14)}56%{transform:scale(1.12,.86)}74%{transform:translateY(-5px) scale(.98,1.04)}100%{transform:none}}
@keyframes pg-bit{from{opacity:0;transform:translate(0,0) scale(.2)}}
@keyframes pg-rise{from{opacity:0;transform:translateY(12px) scale(.94)}}
@media (max-height:760px){.pg-stage{zoom:.72;margin-top:8px}}
@media (max-height:660px){.pg-stage{zoom:.56;margin-top:0}}
@media (prefers-reduced-motion:reduce){.pg *{animation:none!important}}
`

/** The two lines and the text under the shut chest. */
function shutCopy(from: ProGift["from"]): [string, string, string] {
  if (from?.role === "inviter") return [tr("components.pricing.ProGiftDialog.heeft-een-cadeau", { name: from.name }), tr("components.pricing.ProGiftDialog.voor-je"), tr("components.pricing.ProGiftDialog.omdat-je-de-uitnodiging-hebt-aangenomen")]
  if (from?.role === "friend") return [tr("components.pricing.ProGiftDialog.doet-mee", { name: from.name }), tr("components.pricing.ProGiftDialog.dankzij-jou"), tr("components.pricing.ProGiftDialog.daar-hoort-een-cadeau-bij")]
  return [tr("components.pricing.ProGiftDialog.er-ligt-een-cadeau"), tr("components.pricing.ProGiftDialog.voor-je-klaar"), tr("components.pricing.ProGiftDialog.van-bijbelstudie-speciaal-voor-jou")]
}

/** The last day that is still Pro, in Dutch time: "24 januari". */
function until(iso: string): string {
  return new Intl.DateTimeFormat(INTL_LOCALE, { day: "numeric", month: "long", timeZone: SITE_TIME_ZONE }).format(new Date(iso))
}

/**
 * "Er ligt een cadeau voor je klaar": Pro given from /beheer for a week or a
 * month (lib/proGift.ts), in the chest the study path uses for its rewards.
 *
 * The week of an invite link is the same screen with the other person on it:
 * their picture on the chest, green light, and both faces once it is open.
 *
 * Shown once. It is marked seen when the chest is opened or the screen is
 * closed, on the account, so the app does not show it again. Not during a
 * lesson: it waits until the reader is out of it.
 */
export default function ProGiftDialog({
  gift,
  me,
}: {
  gift: ProGift | null
  /** The reader, for their own face beside the friend's. */
  me?: { name?: string | null; image?: string | null } | null
}) {
  const pathname = usePathname() ?? ""
  // The page's own copy: the session prop changes on the next render, and the
  // open screen must not disappear with it.
  const [shown, setShown] = useState<ProGift | null>(null)
  const [phase, setPhase] = useState<"shut" | "shaking" | "open">("shut")
  const mainButton = useRef<HTMLButtonElement>(null)
  const handled = useRef<string | null>(null)
  const seen = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!gift || pathname.startsWith("/studie/")) return
    if (handled.current === gift.until) return
    handled.current = gift.until
    seen.current = false
    setPhase("shut")
    setShown(gift)
  }, [gift, pathname])

  // The button that was focused is gone once the lid is up.
  useEffect(() => {
    if (phase === "open") mainButton.current?.focus({ preventScroll: true })
  }, [phase])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function markSeen() {
    if (seen.current) return
    seen.current = true
    void fetch("/api/v1/pro-gift", { method: "POST", keepalive: true }).catch(() => undefined)
  }

  function unpack() {
    if (phase !== "shut") return
    markSeen()
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (still) return setPhase("open")
    setPhase("shaking")
    timer.current = window.setTimeout(() => setPhase("open"), 850)
  }

  function close() {
    markSeen()
    window.clearTimeout(timer.current)
    setShown(null)
  }

  if (!shown) return null
  const open = phase === "open"
  const from = shown.from
  const title = shutCopy(from)
  return (
    <Dialog.Root open onOpenChange={(next) => !next && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="bs-scrim !fixed z-[130]">
          <Dialog.Content
            aria-describedby="pro-gift-text"
            onOpenAutoFocus={(event) => {
              event.preventDefault()
              mainButton.current?.focus({ preventScroll: true })
            }}
            // A stray click beside it must not throw the gift away unopened.
            onPointerDownOutside={(event) => event.preventDefault()}
            className={`bs bs-modal pg ${from ? "pg-friend" : ""} relative flex min-h-[min(620px,calc(100dvh-32px))] w-[440px] max-w-[calc(100%-32px)] flex-col overflow-y-auto overflow-x-hidden !p-6 outline-none max-h-[calc(100dvh-32px)] sm:!px-8`}
          >
            <style>{CSS}</style>
            <Dialog.Close aria-label={tr("components.pricing.ProGiftDialog.sluiten")} className="bs-icon-btn absolute right-3 top-3 z-[2]">
              <X size={22} />
            </Dialog.Close>

            {open ? (
              <>
                <div className="pg-stage relative mx-auto mt-5 h-[190px] w-[190px] flex-none" aria-hidden>
                  <div className="pg-rays" />
                  <div className="pg-glow" />
                  {CONFETTI.map(([x, y, turn, color, shape], i) => (
                    <span
                      key={i}
                      className={`pg-bit ${SHAPE[shape]}`}
                      style={{ background: color, transform: `translate(${x}px, ${y}px) rotate(${turn}deg)`, animationDelay: `${(i % 5) * 25}ms` }}
                    />
                  ))}
                  <div className="pg-chest pg-pop">
                    <PathArt name="chestOpen" size={190} ground={false} still />
                  </div>
                </div>
                <div className={`pg-rise relative text-center ${from ? "mt-3" : "mt-6"}`}>
                  {from && (
                    <div className="mb-2 flex justify-center" role="img" aria-label={tr("components.pricing.ProGiftDialog.en-jij", { name: from.name })}>
                      <UserPhoto name={from.name} image={from.image} size={56} className="border-4 border-surface" />
                      <UserPhoto name={me?.name} image={me?.image} size={56} fill="#0F766E" className="-ml-3.5 border-4 border-surface" />
                    </div>
                  )}
                  <p className="text-[14px] font-semibold text-ink-muted">
                    {from?.both ? tr("components.pricing.ProGiftDialog.jij-en-krijgen-allebei", { name: from.name }) : tr("components.pricing.ProGiftDialog.je-krijgt-cadeau")}
                  </p>
                  <Dialog.Title className="mt-1 text-[34px] font-extrabold leading-[40px] tracking-[-0.4px] text-ink [word-spacing:2px]">
                    {proGiftTitle(shown)}
                  </Dialog.Title>
                  <p id="pro-gift-text" className="mt-1.5 text-[15px] leading-[22px] text-ink-body">{rich(tr("components.pricing.ProGiftDialog.tot-staat-alles-voor-je-open"), { until: until(shown.until) })}</p>
                </div>
                <ul className="relative mt-5 grid grid-cols-2 gap-2.5">
                  {OPEN.map(({ icon: Icon, label }, i) => (
                    <li
                      key={label}
                      className="pg-tile flex min-w-0 items-center gap-2.5 max-[400px]:gap-2 rounded-[14px] border-[1.5px] border-b-[3.5px] border-line border-b-line-strong bg-surface p-3 max-[400px]:px-2 max-[400px]:text-[13px] text-[13.5px] font-semibold leading-[18px] text-ink"
                      style={{ animationDelay: `${750 + i * 120}ms` }}
                    >
                      <Icon size={21} strokeWidth={2} className="flex-none text-link" aria-hidden />
                      {label}
                    </li>
                  ))}
                </ul>
                <div className="flex-1" />
                <p className="relative mt-5 text-center text-[13px] leading-[18px] text-ink-muted">{tr("components.pricing.ProGiftDialog.stopt-vanzelf-je-hoeft-niets-te")}</p>
                <button ref={mainButton} type="button" onClick={close} className="bs-btn bs-btn-p bs-btn-lg bs-btn-full mt-3 flex-none">{tr("components.pricing.ProGiftDialog.aan-de-slag")}</button>
              </>
            ) : (
              <>
                <div className="flex flex-1 flex-col items-center justify-center text-center">
                  <button type="button" onClick={unpack} aria-label={tr("components.pricing.ProGiftDialog.open-je-cadeau")} tabIndex={-1} className="relative flex-none">
                    <span className={`pg-chest block ${phase === "shaking" ? "pg-shake" : "pg-wait"}`}>
                      <PathArt name="chestClosed" size={220} ground={false} still />
                    </span>
                    {from && (
                      <UserPhoto name={from.name} image={from.image} size={76} className="!absolute bottom-0 right-[-9px] border-4 border-surface" />
                    )}
                  </button>
                  <Dialog.Title className="mt-3 text-[26px] font-extrabold leading-[32px] tracking-[-0.5px] text-ink [overflow-wrap:anywhere]">
                    {title[0]}
                    <br />
                    {title[1]}
                  </Dialog.Title>
                  <p id="pro-gift-text" className="mt-2 text-[16px] leading-6 text-ink-body">{title[2]}</p>
                </div>
                <button ref={mainButton} type="button" onClick={unpack} className="bs-btn bs-btn-p bs-btn-lg bs-btn-full mt-5 flex-none">{tr("components.pricing.ProGiftDialog.open-je-cadeau")}</button>
              </>
            )}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
