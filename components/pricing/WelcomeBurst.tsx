"use client"

/**
 * The celebration behind the lamp on /succes: the drawing pops in, a ring and a
 * soft halo widen, and the confetti flies out and falls. Values literal from the
 * design (AppProWelkom). Nothing moves with prefers-reduced-motion.
 */

import { PathArt } from "../learn/art/PathArt"

/** x, y, size, turn, colour, round, duration (ms), delay (ms). */
type Piece = [number, number, number, number, string, number, number, number]

const PIECES: Piece[] = [[159,-150,9.7,993,"var(--teal)",0,2525,75],[176,-46,7.9,2,"#059669",0,2524,76],[-156,11,8.2,799,"#99F6E4",0,2345,255],[196,117,5.2,776,"#2DD4BF",0,2506,94],[33,-221,5.9,965,"var(--teal)",0,2335,265],[118,146,7.0,289,"var(--teal)",0,2417,183],[177,-110,5.3,205,"#5EEAD4",1,2446,154],[-191,58,5.4,718,"#99F6E4",1,2548,52],[180,-165,9.2,1329,"var(--teal)",0,2308,292],[-139,-179,9.7,-168,"#2DD4BF",0,2396,204],[112,-147,7.4,-860,"var(--teal)",0,2405,195],[-177,68,9.4,-630,"#5EEAD4",0,2306,294],[179,136,5.9,-1029,"#2DD4BF",0,2558,42],[-46,-188,6.5,939,"#2DD4BF",0,2438,162],[-137,79,7.4,-1334,"#059669",0,2305,295],[-172,145,6.8,-159,"#5EEAD4",0,2451,149],[125,-53,9.1,-1080,"#5EEAD4",1,2439,161],[-98,-193,5.2,756,"#EA580C",0,2357,243],[109,46,5.5,342,"#2DD4BF",0,2451,149],[90,-128,5.0,733,"#5EEAD4",0,2406,194],[214,-147,5.1,-85,"#EA580C",0,2558,42],[-162,-194,7.0,-1011,"#99F6E4",1,2392,208],[93,86,7.4,1208,"#059669",0,2383,217],[-164,199,9.8,1000,"#2DD4BF",1,2397,203],[145,115,6.6,1,"#5EEAD4",0,2365,235],[211,-56,5.1,74,"var(--teal)",0,2519,81],[-13,-147,9.8,-341,"#99F6E4",0,2385,215],[118,134,9.5,-1069,"#5EEAD4",1,2365,235],[102,130,7.4,1012,"#2DD4BF",1,2571,29],[110,-213,8.0,902,"#059669",0,2476,124],[190,167,8.0,-729,"#2DD4BF",0,2458,142],[-59,-243,6.0,-1212,"#EA580C",0,2494,106],[177,51,6.7,120,"#059669",0,2328,272],[-156,-109,5.6,-447,"var(--teal)",0,2530,70],[132,95,6.2,601,"#5EEAD4",1,2489,111],[233,-8,8.2,728,"#2DD4BF",0,2446,154],[-169,171,9.8,469,"var(--teal)",0,2588,12],[-70,-187,8.0,-1191,"#2DD4BF",0,2548,52],[149,45,7.2,333,"var(--teal)",0,2524,76],[122,-86,9.1,-255,"#5EEAD4",0,2390,210],[-218,-102,9.0,-656,"#99F6E4",1,2317,283],[-69,-136,9.5,109,"var(--teal)",0,2315,285],[130,-25,5.6,-1039,"#5EEAD4",0,2345,255],[-170,5,6.5,25,"var(--teal)",0,2344,256],[187,-122,9.3,-179,"#2DD4BF",0,2322,278],[143,42,5.8,1184,"#99F6E4",1,2460,140],[229,37,5.1,-30,"#EA580C",0,2594,6],[-118,-118,5.5,898,"var(--teal)",0,2472,128],[169,143,9.2,220,"#059669",0,2416,184],[134,-155,6.0,-1161,"#2DD4BF",0,2553,47],[149,-133,9.4,381,"#059669",0,2563,37],[-189,-168,6.9,253,"#5EEAD4",0,2440,160],[134,40,5.0,407,"#059669",0,2583,17],[254,24,6.6,902,"#99F6E4",0,2540,60],[-170,51,6.3,-57,"var(--teal)",0,2479,121],[-122,43,8.7,648,"#EA580C",0,2378,222],[-228,56,9.4,-1068,"#5EEAD4",1,2508,92],[41,-256,8.4,583,"#99F6E4",1,2526,74],[88,-209,9.6,-744,"var(--teal)",0,2588,12],[-114,122,8.5,-1074,"#2DD4BF",0,2475,125],[120,110,5.7,1065,"#99F6E4",1,2587,13],[169,-64,9.7,714,"#99F6E4",1,2480,120],[133,90,5.2,128,"#EA580C",1,2508,92],[214,55,7.0,-516,"#EA580C",0,2435,165]]

const CSS = `
.pw-pop{animation:pw-pop .765s linear(0, 0.2231, 0.5, 0.7725, 1, 1.1609, 1.25, 1.2747, 1.25, 1.1942, 1.125, 1.0569, 1, 0.9598, 0.9375, 0.9313, 0.9375, 0.9514, 0.9688, 0.9858, 1, 1.0101, 1.0156, 1.0172, 1.0156, 1.0121, 1.0078, 1.0036, 1, 0.9975, 0.9961, 0.9957, 0.9961, 0.997, 0.998, 0.9991, 1, 1.0006, 1.001, 1.0011, 1) backwards}
@keyframes pw-pop{from{transform:scale(0)}}
.pw-halo{animation:pw-halo .8s cubic-bezier(.215,.61,.355,1) .136s backwards}
@keyframes pw-halo{from{transform:scale(.67);opacity:0}}
.pw-ring{position:absolute;left:-196px;top:-196px;width:392px;height:392px;border-radius:999px;border:1.5px solid var(--teal);opacity:0;animation:pw-ring .78s cubic-bezier(.215,.61,.355,1)}
@keyframes pw-ring{from{transform:scale(.29);opacity:.6;border-width:9px}to{transform:scale(1);opacity:0;border-width:1px}}
.pw-in{animation:pw-in .476s cubic-bezier(.215,.61,.355,1) backwards}
@keyframes pw-in{from{opacity:0;transform:translateY(18px)}}
.pw-a,.pw-b,.pw-c{position:absolute;left:0;top:0;display:block}
.pw-a{animation:pw-a 2.6s linear(0, 0.2294, 0.4063, 0.5427, 0.6478, 0.7289, 0.7914, 0.8396, 0.8768, 0.9054, 0.9275, 0.9446, 0.9577, 0.9678, 0.9757, 0.9817, 0.9863, 0.9899, 0.9927, 0.9948, 0.9964, 0.9977, 0.9987, 0.9994, 1) both}
@keyframes pw-a{to{transform:translate(var(--x),var(--y))}}
.pw-b{animation:pw-b 2.6s cubic-bezier(.3333,0,.6667,.3333) both}
@keyframes pw-b{to{transform:translateY(743px)}}
.pw-c{opacity:0;animation:pw-c 2.6s linear}
@keyframes pw-c{0%{opacity:1;transform:rotate(0)}60%{opacity:1}100%{opacity:0;transform:rotate(var(--r))}}
@media (prefers-reduced-motion: reduce){.pw-pop,.pw-halo,.pw-in{animation:none!important}.pw-ring,.pw-confetti{display:none}}
`

export default function WelcomeBurst() {
  return (
    <div className="relative mx-auto mb-2.5 mt-1.5 h-[160px] w-[156px]">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="pw-pop absolute -left-3 -top-3 h-[180px] w-[180px]">
        <PathArt name="proLamp" size={180} />
      </div>
      <span aria-hidden className="pw-confetti pointer-events-none absolute left-[78px] top-[74px] z-20">
        <span className="pw-ring" />
        {PIECES.map(([x, y, size, turn, colour, round, duration, delay], i) => {
          const time = { animationDuration: `${duration}ms`, animationDelay: `${delay}ms` }
          return (
            <span key={i} className="pw-a" style={{ "--x": `${x}px`, "--y": `${y}px`, ...time } as React.CSSProperties}>
              <span className="pw-b" style={time}>
                <span
                  className="pw-c"
                  style={{
                    "--r": `${turn}deg`,
                    width: size,
                    height: round ? size : size * 0.45,
                    margin: -size / 2,
                    borderRadius: round ? 99 : 1,
                    background: colour,
                    ...time,
                  } as React.CSSProperties}
                />
              </span>
            </span>
          )
        })}
      </span>
    </div>
  )
}
