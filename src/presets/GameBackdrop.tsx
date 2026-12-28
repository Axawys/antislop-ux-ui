import { memo, type ReactNode } from 'react'

function MapScene() {
  const road = 'M-10 370L130 322 211 335 271 312 359 325 465 260 500 260 578 186 677 186 720 143 861 109'
  return (
    <>
      <defs>
        <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M56 0H0V56" stroke="currentColor" strokeWidth="1" opacity=".26" fill="none" />
          <path d="M0 5V0H5" stroke="currentColor" fill="none" />
        </pattern>
        <g id="terrain" fill="none" stroke="currentColor" strokeWidth="1" opacity=".38">
          {Array.from({ length: 20 }, (_, i) => (
            <path
              key={i}
              vectorEffect="non-scaling-stroke"
              transform={'scale(' + (1 - i * 0.045) + ') rotate(' + i * 2 + ')'}
              d="M-231 -22Q-198 -79 -167 -81C-118 -81 -72 -189 -21 -176C64 -153 103 -80 169 -57Q236 -36 195 25C143 98 72 69 57 118C45 169 -27 137 -43 105C-66 59 -167 107 -180 65Q-190 24 -231 -22Z"
            />
          ))}
        </g>
      </defs>
      <rect width="840" height="510" fill="var(--bg)" />
      <g color="var(--muted)">
        <use href="#terrain" transform="translate(561 29) rotate(23)" />
        <use href="#terrain" transform="translate(392 441) rotate(-21)" />
        <use href="#terrain" transform="translate(817 361) scale(.93 1.3)" />
        <use href="#terrain" transform="translate(90 187)" />
        <path
          d="M316 -12C304 98 517 108 495 216S649 271 598 372S696 441 633 533"
          fill="none"
          stroke="var(--line)"
          strokeWidth="30"
          opacity=".52"
        />
        <path d={road} fill="none" stroke="currentColor" strokeWidth="7" opacity=".45" />
        <path d={road} fill="none" stroke="var(--bg)" strokeWidth="3" />
        <rect width="840" height="510" fill="url(#grid)" />
      </g>
      <g stroke="var(--accent)" fill="none" strokeWidth="2">
        <path d="M308 446L450 357 577 357 696 240 650 133" strokeDasharray="9 6" />
        <circle cx="650" cy="133" r="52" strokeDasharray="3 5" />
        <circle cx="650" cy="133" r="30" />
        <path d="M650 70V109M650 157V196M587 133H626M674 133H713" />
        <path d="M650 124L659 133 650 142 641 133Z" fill="var(--accent)" />
        {[
          [450, 357],
          [577, 357],
          [696, 240],
        ].map(([x, y]) => (
          <rect key={x} x={x - 6} y={y - 6} width="12" height="12" fill="var(--bg)" />
        ))}
        <path d="M386 60V33H413M777 33H804V60M386 450V477H413M777 477H804V450" />
      </g>
      <g fill="var(--text)" fontFamily="var(--mono)" fontSize="14">
        <text x="715" y="115">
          ЦЕЛЬ
        </text>
        <text x="682" y="276">
          МОСТ
        </text>
        <text x="418" y="384">
          ЛАГЕРЬ
        </text>
        <text x="651" y="461">
          56°12′N 37°05′E
        </text>
      </g>
    </>
  )
}

function Forest({ y, color, step }: { y: number; color: string; step: number }) {
  return (
    <g fill={color} transform={'translate(0 ' + y + ')'}>
      {Array.from({ length: Math.ceil(860 / step) }, (_, i) => {
        const height = step * (1.9 + Math.sin(i * 15) * 0.64 + Math.sin(i * 0.22) * 0.88)
        return (
          <path
            key={i}
            transform={'translate(' + i * step + ' 0) scale(' + step / 12 + ' ' + height / 28 + ')'}
            d="M0 -28L-5 -15 -3 -16 -7 -8 -4 -9 -9 0H9L4 -9 7 -8 3 -16 5 -15Z"
          />
        )
      })}
      <rect width="840" height="510" />
    </g>
  )
}
function Citadel() {
  return (
    <>
      <defs>
        <g id="tower">
          <path fill="#342939" d="M-15 0V-64H-19L0 -110 19 -64H15V0Z" />
          <path d="M-15 0V-64H-5V0ZM-19 -64L0 -110 -7 -64Z" fill="#74505a" />
          <path d="M-2 -51V-39M6 -51V-39M-2 -24V-13" stroke="#ffcd84" strokeWidth="3" />
          <path d="M0 -104V-129" stroke="#352736" strokeWidth="2" />
          <path d="M0 -129Q10 -132 25 -124L0 -119Z" fill="#93332a" />
        </g>
      </defs>
      <rect width="840" height="510" fill="#8d5961" />
      <path d="M0 93L203 78 252 58 287 54 351 72 655 69 840 34V380H0Z" fill="#dc8564" />
      <circle cx="200" cy="178" r="110" fill="#ffdd97" />
      <path d="M0 157H150L52 171H0ZM156 118L380 111 340 129ZM89 212L425 187V217Z" fill="#ffc47d" />
      <path
        d="M0 249L116 199 180 238 285 227 357 147 375 163 427 103 548 222 662 138 840 213V510H0Z"
        fill="#985961"
      />
      <path
        d="M0 290L108 207 174 266 366 280 406 198 482 238 552 168 738 260 840 228V510H0Z"
        fill="#704359"
      />
      <path d="M0 315L132 283 186 279 330 286 420 340H620V510H0Z" fill="#4a3348" />
      <g transform="translate(235 268)">
        <use href="#tower" transform="translate(-65 18) scale(.8)" />
        <use href="#tower" transform="translate(9 -6) scale(1.34)" />
        <use href="#tower" transform="translate(41 10) scale(.95)" />
        <path d="M-64 25V-47L-51 -58H49V22Z" fill="#342939" />
        <path d="M-51 -37H43" stroke="#ffd088" strokeDasharray="4 10" strokeWidth="11" />
        <use href="#tower" transform="translate(-29) scale(1.08)" />
        <use href="#tower" transform="translate(70 20) scale(.72)" />
      </g>
      <path
        d="M0 338L151 289 161 276 205 261 213 268 250 242 301 276 313 273 350 318 440 380 0 510Z"
        fill="#322b40"
      />
      <g fill="none" stroke="#3b2932" strokeWidth="3">
        <path d="M63 125Q75 123 82 132Q87 121 102 121M124 108Q131 108 135 113Q138 106 147 105M85 149Q95 149 98 156Q106 147 116 147" />
      </g>
      <Forest y={393} step={15} color="#28253b" />
      <path d="M0 375H840V510H0Z" fill="#965564" />
      <path
        d="M115 375H348L212 381 301 387 174 392 290 396 95 404 310 412 172 421 273 424 145 432 211 443 76 447 120 430 35 419 183 409 103 407 154 397 72 385 218 383Z"
        fill="#ffb571"
      />
      <Forest y={527} step={32} color="#19182a" />
      <path
        d="M0 510V68L34 188 23 173 65 261 40 256 96 367 54 341 122 447 56 422 150 510Z"
        fill="#19182a"
      />
    </>
  )
}
function Rally() {
  return (
    <>
      <rect width="840" height="510" fill="#54327d" />
      <path fill="#b84883" d="M0 82L840 33V312H0Z" />
      <path fill="#ed6271" d="M0 148L840 115V312H0Z" />
      <path fill="#ff9352" d="M0 206L840 190V324H0Z" />
      <circle cx="418" cy="232" r="105" fill="#ffdc72" />
      <path d="M300 190H530M300 218H530M300 242H530" stroke="#ff9352" strokeWidth="7" />
      <path
        fill="#ac497e"
        d="M0 188L184 134 306 232 351 218 404 244 523 182 572 206 671 131 840 195V356H0Z"
      />
      <path
        fill="#673480"
        d="M0 132L123 215 160 185 209 233 289 226 396 277 578 226 647 179 677 202 840 156V374H0Z"
      />
      <Forest y={310} step={14} color="#3f2762" />
      <path fill="#271c4b" d="M0 245L270 292 530 308 840 231V510H0Z" />
      <path
        fill="#fff1ce"
        d="M416 287H450Q624 314 474 333Q294 356 784 510H34Q-37 384 420 324Q554 306 416 287Z"
      />
      <path
        fill="#cb315d"
        d="M326 345L391 353 324 368 245 365ZM128 402L256 398 238 435 62 450ZM503 332L488 325 450 331 463 337Z"
      />
      <path
        fill="#604676"
        d="M421 287H444Q593 311 454 331Q235 362 721 510H131Q84 385 428 325Q557 306 421 287Z"
      />
      <path
        fill="#ffe5ab"
        d="M433 287Q569 307 448 327L439 327Q553 307 433 287ZM368 342L397 337 406 337 378 342ZM307 367L327 357 343 356 328 365ZM280 412L264 392 296 388 326 404Z"
      />
      {[0, 840].map((x) => (
        <g key={x} transform={'translate(' + x + ' 0) scale(' + (x ? -1 : 1) + ' 1)'} fill="#251942">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              transform={
                'translate(' + (i * 45 + 14) + ' ' + (290 - i * 2) + ') scale(' + (1 - i * 0.19) + ')'
              }
              d="M0 -260L-36 -161H-20L-62 -72H-30L-95 34H83L35 -72H52L16 -161H33Z"
            />
          ))}
        </g>
      ))}
    </>
  )
}
function GameBackdrop({ styleId }: { styleId: string }) {
  let scene: ReactNode
  switch (styleId) {
    case 'command':
      scene = <MapScene />
      break
    case 'heraldry':
      scene = <Citadel />
      break
    case 'rally':
      scene = <Rally />
      break
    default:
      return null
  }
  return (
    <svg
      className="scenery"
      aria-hidden="true"
      viewBox="0 0 840 510"
      preserveAspectRatio={styleId === 'heraldry' ? 'xMinYMid slice' : 'xMidYMid slice'}
    >
      {scene}
    </svg>
  )
}

export default memo(GameBackdrop)
