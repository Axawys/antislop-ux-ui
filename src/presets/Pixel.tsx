import { useState } from 'react'
import { Heart, Coins, Pause } from 'lucide-react'
import land from '../assets/art-1.webp'
export default function Pixel() {
  const [menu, set] = useState('pause')
  const [x, move] = useState(0)
  return (
    <main
      className="game pixel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Escape') set(menu ? '' : 'pause')
        if (!menu && ['ArrowLeft', 'ArrowRight'].includes(e.key))
          move(Math.min(9, Math.max(0, x + (e.key === 'ArrowRight' ? 1 : -1))))
      }}
    >
      <style>{`
.pixel{background:var(--bg) url(${land}) center/cover no-repeat;image-rendering:pixelated;position:relative}
.pixel header{padding:var(--g);background:var(--panel);border:var(--edge);border-radius:var(--radius)}
.pixel section{margin:auto;min-width:40%;text-align:center;box-shadow:var(--shadow) var(--shadow) var(--bg);color:var(--text)}.pixel p{color:var(--muted)}
.pixel h1{font-size:2em;color:var(--accent);line-height:1.5}
.pixel button:hover{color:var(--accent)}
.pixel .hero{position:absolute;bottom:15%;width:48px;height:60px;transition:left var(--duration)}
.pixel footer{margin-top:auto;z-index:1}
`}</style>
      <header className="row">
        <div className="row grow">
          {[1, 2, 3].map((i) => (
            <Heart key={i} style={{ color: 'var(--danger)' }} fill="currentColor" />
          ))}
        </div>
        <Coins className="accent" />
        <span className="mono">{x * 3}</span>
        <button aria-label="Пауза" onClick={() => set('pause')}>
          <Pause size={18} />
        </button>
      </header>
      {menu ? (
        <section className="stack panel">
          <h1>{menu === 'map' ? 'Карта' : 'Пауза'}</h1>
          {menu === 'map' ? (
            <>
              <p>Лес · {x + 1} / 10</p>
              <button onClick={() => set('pause')}>Назад</button>
            </>
          ) : (
            <>
              <button onClick={() => set('')}>Продолжить</button>
              <button onClick={() => set('map')}>Карта</button>
              <button
                onClick={() => {
                  move(0)
                  set('')
                }}
              >
                Сначала
              </button>
            </>
          )}
        </section>
      ) : (
        <>
          <svg className="hero" style={{ left: 8 + x * 9 + '%' }} viewBox="0 0 8 10">
            <path fill="var(--bg)" d="M1 0h6v1h1v5H7v4H5V8H3v2H1V6H0V2H1Z" />
            <path fill="var(--accent)" d="M2 1h4v1h1v3H2zM1 6h6v1H1Z" />
            <path d="M3 3h1v1H3ZM5 3h1v1H5Z" />
          </svg>
          <footer className="row between">
            <button onClick={() => move(Math.max(0, x - 1))}>Влево</button>
            <button onClick={() => move(Math.min(9, x + 1))}>Вправо</button>
          </footer>
        </>
      )}
    </main>
  )
}
