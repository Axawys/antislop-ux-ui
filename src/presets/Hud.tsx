import { useState } from 'react'
import { Crosshair, Radio, TriangleAlert } from 'lucide-react'
const targets = ['Вега', 'Станция 7', 'Орион']
export default function Hud() {
  const [selected, set] = useState(0)
  const [speed, thrust] = useState(60)
  return (
    <main className="game flight">
      <style>{`
.flight header{border-bottom:var(--edge);padding-bottom:var(--g)}
.flight article{display:grid;grid-template-columns:24% 1fr 24%;align-items:center;gap:var(--g);flex:1}
.flight svg.radar{width:100%;height:auto;color:var(--accent);background:var(--secondary);border-radius:var(--radius)}
.flight input{width:100%;accent-color:var(--accent)}
.flight section{padding:var(--g)}.flight svg.radar{max-height:320px}
.flight h1{font-size:1.8em}
`}</style>
      <header className="row">
        <Radio className="accent" />
        <h1 className="grow">ORBIT / 09</h1>
        <span className="mono" style={{ color: speed > 85 ? 'var(--danger)' : 'var(--success)' }}>
          {speed > 85 ? (
            <>
              <TriangleAlert /> Перегрев
            </>
          ) : (
            '● Системы в норме'
          )}
        </span>
      </header>
      <article>
        <nav className="stack">
          <small>Цели</small>
          {targets.map((v, i) => (
            <button key={i} onClick={() => set(i)} aria-pressed={selected === i}>
              <Crosshair size={16} />
              {v}
            </button>
          ))}
        </nav>
        <svg className="radar" viewBox="0 0 340 340">
          <g fill="none" stroke="var(--line)">
            {[40, 80, 120, 160].map((r) => (
              <circle key={r} cx="170" cy="170" r={r} />
            ))}
            <path d="M10 170H330M170 10V330M60 60L280 280M60 280L280 60" />
          </g>
          <path d="M170 156L181 183 170 178 159 183Z" fill="currentColor" />
          {[
            [104, 84],
            [230, 226],
            [246, 115],
          ].map(([x, y], i) => (
            <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
              <circle r="5" fill="currentColor" />
              {selected === i && (
                <path
                  d="M-15 -15H15V15H-15Z M0 -22V-8M0 22V8M-22 0H-8M22 0H8"
                  stroke="currentColor"
                  fill="none"
                />
              )}
            </g>
          ))}
        </svg>
        <section className="panel stack">
          <small>Скорость</small>
          <h2 className="mono accent">{speed * 2} км/с</h2>
          <label>
            Тяга · {speed}%
            <input
              type="range"
              min="0"
              max="100"
              value={speed}
              onChange={(e) => thrust(+e.target.value)}
            />
          </label>
        </section>
      </article>
      <footer className="row between">
        <b>{targets[selected]}</b>
        <span className="mono">{[145, 85, 220][selected]} тыс. км</span>
      </footer>
    </main>
  )
}
