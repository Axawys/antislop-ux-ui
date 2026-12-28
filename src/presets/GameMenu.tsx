import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, Play, Settings, Gamepad2 } from 'lucide-react'
import Pixel from './Pixel'
import Cozy from './Cozy'

export default function GameMenu({ styleId }: { styleId: string }) {
  const [page, setPage] = useState<'main' | 'play' | 'controls' | 'settings'>('main')
  const [large, resize] = useState(false)
  const [opaque, fill] = useState(false)
  const Game = styleId === 'pixel' ? Pixel : Cozy
  const back = () => setPage('main')
  const root = useRef<HTMLDivElement>(null)
  const previous = useRef(page)
  useLayoutEffect(() => {
    if (previous.current !== page) root.current?.querySelector('button')?.focus({ preventScroll: true })
    previous.current = page
  }, [page])
  return (
    <div
      ref={root}
      className={'adventure' + (large ? ' large' : '') + (opaque ? ' solid' : '')}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && page !== 'main' && page !== 'play') {
          e.stopPropagation()
          back()
        }
        if (page === 'play' || !['ArrowUp', 'ArrowDown'].includes(e.key)) return
        e.preventDefault()
        const buttons = Array.from(e.currentTarget.querySelectorAll('button'))
        const current = buttons.findIndex((b) => b === e.target)
        buttons[(current + (e.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length]?.focus()
      }}
    >
      <style>{`
.adventure {height:100%}
.adventure.large {font-size:1.13em}
.adventure.solid {--panel:var(--surface)}
.titleMenu section {margin:auto;min-width:42%;max-width:90%;text-align:center}
.titleMenu h1 {font-size:2em;line-height:1.4;color:var(--accent)}
.titleMenu button {padding:.75em}
.titleMenu button:first-of-type:not([aria-pressed]) {background:var(--accent);color:var(--on-accent)}
.titleMenu p {max-width:36em;line-height:1.65}
[data-style=cozy] .titleMenu section {margin-left:5%;min-width:39%;padding:calc(var(--space)*1.6)}
[data-style=cozy] .titleMenu h1 {font-size:2.55em}
[data-style=pixel] .titleMenu section {box-shadow:var(--shadow) var(--shadow) var(--bg)}
[data-style=pixel] .titleMenu button:focus-visible::before {content:'';border-block:6px solid transparent;border-left:8px solid currentColor}
`}</style>
      {page === 'play' ? (
        <Game onMenu={back} />
      ) : (
        <main className="game titleMenu">
          <section className="panel stack" aria-label="Главное меню" key={page}>
            {page === 'main' ? (
              <>
                <h1>Лесные тропы</h1>
                <button onClick={() => setPage('play')}>
                  <Play size={18} />
                  Начать игру
                </button>
                <button onClick={() => setPage('settings')}>
                  <Settings size={18} />
                  Настройки
                </button>
                <button onClick={() => setPage('controls')}>
                  <Gamepad2 size={18} />
                  Управление
                </button>
              </>
            ) : (
              <>
                {page === 'settings' ? (
                  <>
                    <h1>Настройки</h1>
                    <button aria-pressed={large} onClick={() => resize(!large)}>
                      Крупный текст · {large ? 'Вкл' : 'Выкл'}
                    </button>
                    <button aria-pressed={opaque} onClick={() => fill(!opaque)}>
                      Плотный фон · {opaque ? 'Вкл' : 'Выкл'}
                    </button>
                  </>
                ) : (
                  <>
                    <h1>Управление</h1>
                    <p>
                      Выбирай действия мышью, клавишей Tab или крестовиной геймпада. Подтверждай выбор
                      клавишей Enter или кнопкой A.
                    </p>
                  </>
                )}
                <button onClick={back}>
                  <ArrowLeft size={18} />
                  Назад
                </button>
              </>
            )}
          </section>
        </main>
      )}
    </div>
  )
}
