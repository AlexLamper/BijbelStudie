"use client"

import { tr } from "../../lib/i18n";
import { useEffect, useRef, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Check, Share } from "lucide-react"
import { Btn } from "../kit/Btn"
import { PathArt } from "../learn/art/PathArt"
import { badgeDescription, badgeLabel } from "../../lib/badgeCatalog"
import { BADGES } from "./badges"
import { BRAND } from "../../lib/i18n/brand";

/**
 * "Beloning behaald": the medal drops in, turns, its ribbons roll out, with
 * rays behind it and confetti around it. Only transform and opacity move and
 * the resting style is always the end picture, so reduced motion shows that.
 */

const CSS = `
.bl-was{position:absolute;inset:0;animation:bl-op .45s ease both}
.bl-doek{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#bl-voor{z-index:2}
.bl-podium{position:relative;flex:none;width:291.6px;height:340.2px}
.bl-mid{position:absolute;left:145.8px;top:136.08px;width:0;height:0;pointer-events:none}
.bl-straal,.bl-gloed,.bl-ring,.bl-flits{position:absolute;border-radius:999px}
.bl-s1{left:-490px;top:-490px;width:980px;height:980px;background:repeating-conic-gradient(from 0deg,var(--st1) 0 7deg,transparent 7deg 22.500deg);-webkit-mask-image:radial-gradient(closest-side,#000 10%,transparent 78%);mask-image:radial-gradient(closest-side,#000 10%,transparent 78%);animation:bl-draaiend 48s linear infinite}
.bl-s2{left:-380px;top:-380px;width:760px;height:760px;background:repeating-conic-gradient(from 11deg,var(--st2) 0 4deg,transparent 4deg 30deg);-webkit-mask-image:radial-gradient(closest-side,#000 10%,transparent 78%);mask-image:radial-gradient(closest-side,#000 10%,transparent 78%);animation:bl-draaiend 80s linear infinite reverse}
.bl-open{animation:bl-open 1s cubic-bezier(.215,.61,.355,1) .568s both}
.bl-gloed{left:-243px;top:-243px;width:486px;height:486px;background:radial-gradient(circle,var(--gl1) 0,var(--gl2) 42%,transparent 70%);animation:bl-adem 4.5s ease-in-out 1.6s infinite}
.bl-ring{left:-226.8px;top:-226.8px;width:453.6px;height:453.6px;border:3px solid var(--teal);opacity:0;animation:bl-ring .78s cubic-bezier(.215,.61,.355,1) .568s both}
.bl-ring.twee{border:2px solid var(--straw-dark);animation-duration:1s;animation-delay:.66s}
.bl-flits{left:-178.2px;top:-178.2px;width:356.4px;height:356.4px;background:radial-gradient(circle,var(--fl1) 0,var(--fl2) 40%,transparent 70%);opacity:0;animation:bl-flits .5s ease-out .54s both}
.bl-medaille{position:absolute;inset:0;display:block;width:100%;height:100%;-webkit-tap-highlight-color:transparent;border-radius:28px}
.bl-medaille span{display:block}.bl-vol{position:absolute;inset:0}
.bl-zweef{animation:bl-zweef 3.6s ease-in-out 2.6s infinite}
.bl-val{animation:bl-val .95s .15s both}
.bl-plof{transform-origin:145.8px 243px;animation:bl-plof .46s ease-out .568s both}
.bl-diep{perspective:1000px;perspective-origin:145.8px 134.46px}
.bl-as{transform-style:preserve-3d;transform-origin:145.8px 134.46px -6px}
.bl-draai{animation:bl-spin 1.2s .62s both}
.bl-as.tik0{animation:bl-tik0 1.05s both}.bl-as.tik1{animation:bl-tik1 1.05s both}
.bl-voor{backface-visibility:hidden;-webkit-backface-visibility:hidden}
.bl-achter{backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:translateZ(-12px) rotateY(180deg)}
.bl-kant{position:absolute;left:46.01px;top:34.67px;width:199.58px;height:210.92px;border-radius:100.44px;background:#B07C1B}
.bl-lint{position:absolute;inset:0;transform:translateZ(-6px)}.bl-zwaai,.bl-wieg{position:absolute;inset:0}
.bl-baan,.bl-rol,.bl-knip,.bl-tegen,.bl-klos{position:absolute}.bl-rol,.bl-knip,.bl-tegen{inset:0}.bl-knip{overflow:hidden}
.bl-rol{animation:bl-rol .6s cubic-bezier(.3,.75,.35,1) both}.bl-tegen{animation:bl-tegen .6s cubic-bezier(.3,.75,.35,1) both}
.bl-klos{opacity:0;filter:brightness(.82);animation:bl-klos .6s linear both}
.bl-ra,.bl-tegen.bl-ra{animation-delay:.8s}.bl-rb,.bl-tegen.bl-rb{animation-delay:.89s}
.bl-zwaai{animation:bl-zwaai 2.3s ease-in-out .8s both}.bl-zb{--k:-1;animation-delay:.89s}.bl-za{--k:1}
.bl-wieg{animation:bl-wieg 3.6s ease-in-out 3.1s infinite}.bl-wa{--k:1}.bl-wb{--k:-1;animation-delay:3.3s}
.bl-munt{position:absolute;left:45.36px;top:34.02px;width:200.88px;height:200.88px;border-radius:999px;overflow:hidden}
.bl-glans{position:absolute;left:0;top:-15%;width:46%;height:130%;transform:translateX(-170%) skewX(-18deg);background:linear-gradient(90deg,rgba(255,255,255,0) 0,rgba(255,255,255,.75) 42%,rgba(255,255,255,.75) 52%,rgba(255,255,255,0) 78%,rgba(255,255,255,.4) 86%,rgba(255,255,255,0) 96%);animation:bl-glans 5.2s cubic-bezier(.4,.1,.4,1) 1.5s infinite}
.bl-ster{position:absolute;display:block;pointer-events:none;animation:bl-ster .5s cubic-bezier(.3,1.4,.5,1) both}.bl-tw{animation:bl-tw 2.8s ease-in-out infinite}
.bl-regel{position:relative;z-index:3;animation:bl-regel .5s cubic-bezier(.2,.7,.3,1) both}
.bl{--st1:rgba(13,148,136,.13);--st2:rgba(223,170,56,.17);--gl1:rgba(255,255,255,1);--gl2:rgba(255,250,235,.75);--fl1:#fff;--fl2:rgba(255,244,222,.7)}
.dark.bl{--st1:rgba(153,246,228,.11);--st2:rgba(255,244,222,.09);--gl1:rgba(255,244,222,.24);--gl2:rgba(45,180,166,.16);--fl1:rgba(153,246,228,.75);--fl2:rgba(45,180,166,.35)}
@keyframes bl-op{from{opacity:0}}@keyframes bl-draaiend{to{transform:rotate(360deg)}}
@keyframes bl-open{from{opacity:0;transform:scale(.35)}}@keyframes bl-adem{50%{transform:scale(1.1);opacity:.75}}
@keyframes bl-ring{0%{transform:scale(.42);opacity:0}4%{opacity:.8}100%{transform:none;opacity:0}}
@keyframes bl-flits{0%{transform:scale(.5);opacity:0}22%{opacity:1}100%{transform:scale(1.35);opacity:0}}
@keyframes bl-val{0%{transform:translateY(-640px) rotate(-16deg) scale(1.3);animation-timing-function:cubic-bezier(.45,.05,.85,.6)}44%{transform:none;animation-timing-function:cubic-bezier(.2,.7,.4,1)}64%{transform:translateY(-38px) rotate(3deg);animation-timing-function:cubic-bezier(.6,0,.8,.4)}84%{transform:none;animation-timing-function:ease-out}92%{transform:translateY(-7px);animation-timing-function:ease-in}100%{transform:none}}
@keyframes bl-plof{0%{transform:none}18%{transform:scale(1.12,.86)}46%{transform:scale(.95,1.06)}74%{transform:scale(1.02,.985)}100%{transform:none}}
@keyframes bl-spin{0%{transform:none;animation-timing-function:cubic-bezier(.35,.1,.3,1)}76%{transform:rotateY(378deg);animation-timing-function:ease-in-out}89%{transform:rotateY(355deg);animation-timing-function:ease-in-out}100%{transform:rotateY(360deg)}}
@keyframes bl-tik0{0%{transform:none;animation-timing-function:cubic-bezier(.25,.4,.3,1)}78%{transform:rotateY(374deg);animation-timing-function:ease-in-out}100%{transform:rotateY(360deg)}}
@keyframes bl-tik1{0%{transform:none;animation-timing-function:cubic-bezier(.25,.4,.3,1)}78%{transform:rotateY(374deg);animation-timing-function:ease-in-out}100%{transform:rotateY(360deg)}}
@keyframes bl-rol{from{transform:translateY(-100%)}}@keyframes bl-tegen{from{transform:translateY(100%)}}
@keyframes bl-klos{0%{opacity:1;transform:scale(1.1,1.5)}80%{opacity:1;transform:scale(1,.8)}100%{opacity:0;transform:scale(1,.2)}}
@keyframes bl-zwaai{0%{transform:rotate(calc(var(--k)*24deg))}16%{transform:rotate(calc(var(--k)*13deg))}32%{transform:rotate(calc(var(--k)*-9deg))}48%{transform:rotate(calc(var(--k)*6deg))}64%{transform:rotate(calc(var(--k)*-3.500deg))}80%{transform:rotate(calc(var(--k)*1.500deg))}100%{transform:none}}
@keyframes bl-wieg{50%{transform:rotate(calc(var(--k)*2.200deg))}}@keyframes bl-zweef{50%{transform:translateY(-6px)}}
@keyframes bl-glans{0%{transform:translateX(-170%) skewX(-18deg)}17%,100%{transform:translateX(300%) skewX(-18deg)}}
@keyframes bl-ster{from{opacity:0;transform:scale(0) rotate(-60deg)}}@keyframes bl-tw{50%{transform:scale(.55);opacity:.45}}
@keyframes bl-regel{from{opacity:0;transform:translateY(12px)}}
.bl-was{background:radial-gradient(ellipse 62% 70% at 50% 50%,rgba(236,249,245,.985) 0%,rgba(230,245,241,.97) 55%,rgba(219,239,234,.84) 100%)}
.dark .bl-was{background:radial-gradient(ellipse 62% 70% at 50% 50%,rgba(15,29,27,.985) 0%,rgba(17,28,27,.97) 55%,rgba(18,24,23,.86) 100%)}
@media (max-height:700px){.bl-schaal{zoom:.75}}
@media (max-width:420px){.bl-schaal{zoom:.82}}
@media (prefers-reduced-motion:reduce){.bl,.bl *{animation:none!important}.bl-doek{display:none}}
`

/** The two ribbon colours. */
function ribbons(id: string): [string, string] {
  if (id.startsWith("streak")) return ["#C2410C", "#EA580C"]
  if (id === "bibleyear" || id === "invite") return ["#0F766E", "#2BB5A5"]
  return ["#7C64BE", "#9A83D8"]
}

const STAR = "M12 0C12.900 7.600 16.400 11.100 24 12C16.400 12.900 12.900 16.400 12 24C11.100 16.400 7.600 12.900 0 12C7.600 11.100 11.100 7.600 12 0Z"
/** left, top, size, delay, colour */
const STARS: [number, number, number, number, string][] = [
  [272.16, 35.64, 26, 1.35, "#F4C95D"], [6.48, 64.8, 20, 1.5, "#2DB4A6"], [301.32, 168.48, 16, 1.65, "#2DB4A6"],
  [-16.2, 191.16, 24, 1.75, "#F4C95D"], [35.64, 6.48, 13, 1.6, "#F4C95D"], [252.72, 246.24, 13, 1.85, "#99D9CF"],
]

/** Sparks and confetti on two canvases, behind and in front of the medal. */
function confetti(A: HTMLCanvasElement, V: HTMLCanvasElement, M: HTMLElement): () => void {
  const W = A.clientWidth, H = A.clientHeight
  const behind = A.getContext("2d"), front = V.getContext("2d")
  if (!W || !behind || !front || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const a = A.getBoundingClientRect(), m = M.getBoundingClientRect()
  const zoom = m.width / 291.6 || 1
  const X = m.left - a.left + 145.8 * zoom, Y = m.top - a.top + 136.08 * zoom, R = 100.44 * zoom
  const doeken = [behind, front]
  for (const canvas of [A, V]) { canvas.width = W * dpr; canvas.height = H * dpr }

  const rnd = (i: number, k: number) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v) }
  const C = ["#2DB4A6", "#0D9488", "#F4C95D", "#FBDF93", "#EE7B62", "#99E0D6", "#DFAA38"]
  const L = Array.from({ length: 204 }, (_, i) => {
    const regen = i >= 150, hoek = -Math.PI / 2 + (rnd(i, 1) - 0.5) * Math.PI * 1.75, v = 520 + rnd(i, 2) * 1230
    return {
      t0: regen ? 1000 + rnd(i, 3) * 1500 : 556 + rnd(i, 3) * 60,
      x: regen ? rnd(i, 4) * W : X + Math.cos(hoek) * R * 0.7,
      y: regen ? -24 : Y + Math.sin(hoek) * R * 0.7,
      vx: regen ? (rnd(i, 5) - 0.5) * 60 : Math.cos(hoek) * v,
      vy: regen ? 60 : Math.sin(hoek) * v,
      k: 2.5 + rnd(i, 6) * 0.9, g: regen ? 520 : 700 + rnd(i, 7) * 260, leven: regen ? 3000 : 2300 + rnd(i, 8) * 900,
      b: 8.5 + rnd(i, 9) * 5, h: 13 + rnd(i, 10) * 8, vorm: i % 7 === 0 ? "slinger" : i % 5 === 0 ? "rond" : "snipper",
      kleur: C[i % C.length], draai: (rnd(i, 11) - 0.5) * 9, kantel: 5 + rnd(i, 12) * 8, fase: rnd(i, 13) * 6.28,
      zwier: 8 + rnd(i, 14) * 16, voor: i % 4 === 1,
    }
  })

  let raf = 0
  const start = performance.now()
  V.style.display = ""
  const teken = () => {
    const nu = performance.now() - start
    doeken.forEach(c => { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H) })
    const s = (nu - 556) / 480
    if (s > 0 && s < 1) {
      const c = doeken[0], e = 1 - Math.pow(1 - s, 3)
      c.lineCap = "round"
      for (let i = 0; i < 18; i++) {
        const h = (i / 18) * 2 * Math.PI + 0.1, van = R * (1.02 + 0.85 * e), tot = van + R * (i % 2 ? 0.2 : 0.36) * (1 - s)
        c.globalAlpha = 1 - s * s
        c.strokeStyle = i % 2 ? "#F4C95D" : "#2DB4A6"
        c.lineWidth = i % 2 ? 4 : 3
        c.beginPath()
        c.moveTo(X + Math.cos(h) * van, Y + Math.sin(h) * van)
        c.lineTo(X + Math.cos(h) * tot, Y + Math.sin(h) * tot)
        c.stroke()
      }
    }
    for (const p of L) {
      const ms = nu - p.t0
      if (ms <= 0 || ms >= p.leven) continue
      const t = ms / 1000, e = (1 - Math.exp(-p.k * t)) / p.k, c = doeken[p.voor ? 1 : 0]
      const x = p.x + p.vx * e + Math.sin(t * 2.6 + p.fase) * p.zwier * Math.min(1, t)
      const y = p.y + p.vy * e + (p.g / p.k) * (t - e)
      if (y > H + 30) continue
      c.save()
      c.globalAlpha = Math.min(1, (p.leven - ms) / 600)
      c.translate(x, y)
      c.rotate(p.fase + p.draai * e * 2 + Math.sin(t * 2.6 + p.fase) * 0.4)
      c.fillStyle = c.strokeStyle = p.kleur
      if (p.vorm === "slinger") {
        c.lineWidth = 3.2
        c.lineCap = "round"
        c.lineJoin = "round"
        c.beginPath()
        for (let j = 0; j <= 24; j++) {
          const q = j - 12, z = Math.sin(j * 0.5 + t * p.kantel) * 3.6
          if (j) c.lineTo(q, z)
          else c.moveTo(q, z)
        }
        c.stroke()
      } else {
        const kant = Math.cos(t * p.kantel + p.fase)
        c.scale(1, Math.max(0.12, Math.abs(kant)))
        if (kant < 0) c.globalAlpha *= 0.78
        if (p.vorm === "rond") { c.beginPath(); c.arc(0, 0, p.b * 0.5, 0, 6.3); c.fill() }
        else c.fillRect(-p.b / 2, -p.h / 2, p.b, p.h)
      }
      c.restore()
    }
    if (nu < 6000) raf = requestAnimationFrame(teken)
    else V.style.display = "none"
  }
  teken()
  return () => cancelAnimationFrame(raf)
}

export default function BadgeReward({ id, onClose }: { id: string; onClose: () => void }) {
  const achter = useRef<HTMLCanvasElement>(null)
  const voor = useRef<HTMLCanvasElement>(null)
  const medal = useRef<HTMLButtonElement>(null)
  const [stage, setStage] = useState<HTMLDivElement | null>(null)
  const [tik, setTik] = useState(0)
  const [copied, setCopied] = useState(false)

  const label = badgeLabel(id)
  const description = badgeDescription(id)
  const art = BADGES.find(b => b.id === id)?.art ?? "chestOpen"
  const [t1, t2] = ribbons(id)

  useEffect(() => {
    if (!stage || !achter.current || !voor.current || !medal.current) return
    return confetti(achter.current, voor.current, medal.current)
  }, [stage, id])

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  async function share() {
    const text = tr("components.profile.BadgeReward.ik-heb-de-beloning-behaald-in", { label: label, lowerCase: description.charAt(0).toLowerCase(), slice: description.slice(1) })
    try {
      if (typeof navigator.share === "function") await navigator.share({ title: BRAND.name, text })
      else {
        await navigator.clipboard.writeText(text)
        setCopied(true)
      }
    } catch {
      // Dismissed or blocked: nothing to report.
    }
  }

  return (
    <Dialog.Root open onOpenChange={open => { if (!open) onClose() }}>
      <Dialog.Portal>
        <Dialog.Content ref={setStage} aria-describedby={undefined} className="bs bl fixed inset-0 z-[130] overflow-hidden outline-none">
          <style dangerouslySetInnerHTML={{ __html: CSS }} />
          <div className="bl-was" />
          <canvas ref={achter} className="bl-doek" aria-hidden />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-2.5 pt-6">
            <div className="bl-schaal">
              <div className="bl-podium">
<div className="bl-mid" aria-hidden="true"><div className="bl-open"><div className="bl-straal bl-s1"></div><div className="bl-straal bl-s2"></div><div className="bl-gloed"></div></div><div className="bl-ring"></div><div className="bl-ring twee"></div><div className="bl-flits"></div></div>
<button type="button" className="bl-medaille" ref={medal} onClick={() => setTik(t => t + 1)} aria-label={tr("components.profile.BadgeReward.medaille-tik-om-hem-te-draaien", { label: label })}><span className="bl-vol bl-zweef"><span className="bl-vol bl-val"><span className="bl-vol bl-plof"><span className="bl-vol bl-diep"><span className={`bl-vol bl-as${tik ? ` bl-as tik${tik % 2}` : ""}`}><span className="bl-vol bl-as bl-draai">
<span className="bl-lint"><span className="bl-zwaai bl-za" style={{ transformOrigin: "126.36px 187.92px" }}><span className="bl-wieg bl-wa" style={{ transformOrigin: "126.36px 187.92px" }}><span className="bl-baan" style={{ left: "85.86px", top: "197.64px", width: "71.28px", height: "136.08px", transformOrigin: "35.64px 12.96px", transform: "rotate(9.19deg)" }}><span className="bl-rol bl-ra"><span className="bl-knip"><span className="bl-tegen bl-ra"><svg width="291.6" height="340.2" viewBox="0 0 180 210" style={{ position: "absolute", left: "-85.86px", top: "-197.64px", transformOrigin: "121.5px 210.6px", transform: "rotate(-9.19deg)" }}><path d="M64 126L86 134L76 200L64 189L52 197Z" fill={t1}></path></svg></span></span><span className="bl-klos bl-ra" style={{ left: "13.77px", bottom: "-6.48px", width: "43.74px", height: "16.2px", borderRadius: "8.1px", background: t1 }}></span></span></span></span></span></span>
<span className="bl-lint"><span className="bl-zwaai bl-zb" style={{ transformOrigin: "165.24px 187.92px" }}><span className="bl-wieg bl-wb" style={{ transformOrigin: "165.24px 187.92px" }}><span className="bl-baan" style={{ left: "134.46px", top: "197.64px", width: "71.28px", height: "136.08px", transformOrigin: "35.64px 12.96px", transform: "rotate(-9.19deg)" }}><span className="bl-rol bl-rb"><span className="bl-knip"><span className="bl-tegen bl-rb"><svg width="291.6" height="340.2" viewBox="0 0 180 210" style={{ position: "absolute", left: "-134.46px", top: "-197.64px", transformOrigin: "170.1px 210.6px", transform: "rotate(9.19deg)" }}><path d="M116 126L94 134L104 200L116 189L128 197Z" fill={t2}></path></svg></span></span><span className="bl-klos bl-rb" style={{ left: "13.77px", bottom: "-6.48px", width: "43.74px", height: "16.2px", borderRadius: "8.1px", background: t2 }}></span></span></span></span></span></span>
<span className="bl-kant" style={{ transform: "translateZ(-2px)" }}></span><span className="bl-kant" style={{ transform: "translateZ(-4px)" }}></span><span className="bl-kant" style={{ transform: "translateZ(-6px)" }}></span><span className="bl-kant" style={{ transform: "translateZ(-8px)" }}></span><span className="bl-kant" style={{ transform: "translateZ(-10px)" }}></span>
<span className="bl-vol bl-achter"><svg width="291.6" height="340.2" viewBox="0 0 180 210"><circle cx="90" cy="90" r="62" fill="#B07C1B"></circle><circle cx="90" cy="83" r="62" fill="#F4C95D"></circle><circle cx="90" cy="83" r="49" fill="#EDBB48" stroke="#DFAA38" strokeWidth="2.500"></circle></svg></span>
<span className="bl-vol bl-voor"><svg width="291.6" height="340.2" viewBox="0 0 180 210"><circle cx="90" cy="90" r="62" fill="#B07C1B"></circle><circle cx="90" cy="83" r="62" fill="#F4C95D"></circle><circle cx="90" cy="83" r="49" fill="#FBF3E4" stroke="#DFAA38" strokeWidth="2.500"></circle></svg><span style={{ position: "absolute", left: "79.38px", top: "68.04px" }}><PathArt name={art} size={133} ground={false} /></span><span className="bl-munt"><span className="bl-glans"></span></span></span>
</span></span></span></span></span></span></button>
<div aria-hidden="true">
  {STARS.map(([left, top, size, delay, colour]) => (
    <span key={left} className="bl-ster" style={{ left, top, animationDelay: `${delay}s` }}>
      <svg width={size} height={size} viewBox="0 0 24 24" className="bl-tw" style={{ animationDelay: `${delay + 1}s` }}>
        <path d={STAR} fill={colour} />
      </svg>
    </span>
  ))}
</div>
</div>
            </div>
            <div role="status" className="mt-3.5 text-center">
              <p className="bs-h3 bl-regel !text-link" style={{ animationDelay: "1.45s" }}>{tr("components.profile.BadgeReward.gefeliciteerd")}</p>
              <Dialog.Title className="bs-h1 bl-regel mt-1 text-ink" style={{ animationDelay: "1.53s" }}>{label}</Dialog.Title>
              <p className="bs-body bl-regel mt-1" style={{ animationDelay: "1.61s" }}>{description}</p>
            </div>
            <div className="bl-regel mt-[26px] flex gap-3" style={{ animationDelay: "1.9s" }}>
              <Btn kind="s" size="lg" className="w-[152px]" onClick={share}>
                {copied ? <Check size={18} strokeWidth={2.6} className="text-link" aria-hidden /> : <Share size={18} aria-hidden />}
                {copied ? tr("components.profile.BadgeReward.gekopieerd") : tr("components.profile.BadgeReward.delen")}
              </Btn>
              <Btn size="lg" className="w-[208px] max-[420px]:!w-[150px]" onClick={onClose}>{tr("components.profile.BadgeReward.verder")}</Btn>
            </div>
          </div>
          <canvas ref={voor} className="bl-doek" aria-hidden />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
