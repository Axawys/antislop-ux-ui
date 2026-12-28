import { memo, useEffect, useState } from 'react'
import { Flag, Pause, Play, RotateCcw } from 'lucide-react'
import css from '../styles/stopwatch.css?inline'

function digits(value: number) {
  return String(value).padStart(2, '0')
}

// Keep display and lap differences in whole hundredths of a second.
function format(value: number) {
  return (
    digits(Math.floor(value / 6000)) +
    ':' +
    digits(Math.floor(value / 100) % 60) +
    ',' +
    digits(value % 100)
  )
}

const Scale = memo(function Scale() {
  return (
    <g fill="currentColor">
      {Array.from({ length: 60 }, (_, i) => (
        <g key={i} transform={'rotate(' + i * 6 + ' 150 150)'}>
          <rect x={i % 5 ? 149.25 : 148} y="10" width={i % 5 ? 1.5 : 4} height={i % 5 ? 9 : 16} />
          {i % 5 === 0 && (
            <text x="150" y="46" transform={'rotate(' + -i * 6 + ' 150 40)'}>
              {i || 60}
            </text>
          )}
        </g>
      ))}
      <text className="engraving" x="150" y="90">
        ХРОНОГРАФ
      </text>
      <text className="units" x="150" y="108">
        1 / 100 С
      </text>
    </g>
  )
})

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(10826)
  const [laps, setLaps] = useState([3448, 6957, 10236])
  const [origin, setOrigin] = useState<number | null>(null)
  const running = origin !== null
  useEffect(() => {
    if (origin === null) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setInterval(
      () => {
        setElapsed(Math.floor((performance.now() - origin) / 10))
      },
      reduced ? 100 : 20,
    )
    return () => clearInterval(timer)
  }, [origin])
  function toggle() {
    const now = performance.now()
    if (origin === null) setOrigin(now - elapsed * 10)
    else {
      setElapsed(Math.floor((now - origin) / 10))
      setOrigin(null)
    }
  }
  function mark() {
    if (origin !== null) {
      const current = Math.floor((performance.now() - origin) / 10)
      if (current > (laps.at(-1) ?? 0)) setLaps([...laps, current])
    } else {
      setElapsed(0)
      setLaps([])
    }
  }

  return (
    <main className="chrono">
      <style>{css}</style>
      <section className="instrument" aria-label="Секундомер">
        <div className="rim">
          <div className="dial">
            <time className="mono" aria-label={'Общее время ' + format(elapsed)}>
              {format(elapsed)}
            </time>
            <svg viewBox="0 0 300 300" aria-hidden="true">
              <Scale />
              <g className="needle" transform={'rotate(' + (elapsed % 6000) * 0.06 + ' 150 150)'}>
                <path d="M149 6h2l2 167h-6Z" />
                <circle cx="150" cy="174" r="5" />
                <circle cx="150" cy="150" r="9" />
                <circle cx="150" cy="150" r="4" fill="var(--text)" />
              </g>
            </svg>
          </div>
        </div>
        <div className="keys">
          <button onClick={mark} disabled={!elapsed && !running}>
            {running ? (
              <>
                <Flag />
                Круг
              </>
            ) : (
              <>
                <RotateCcw />
                Сброс
              </>
            )}
          </button>
          <button className="action" onClick={toggle}>
            {running ? (
              <>
                <Pause />
                Пауза
              </>
            ) : (
              <>
                <Play />
                {elapsed ? 'Продолжить' : 'Старт'}
              </>
            )}
          </button>
        </div>
      </section>
      <Ledger laps={laps} running={running} started={elapsed > 0} />
    </main>
  )
}

const Ledger = memo(function Ledger({
  laps,
  running,
  started,
}: {
  laps: number[]
  running: boolean
  started: boolean
}) {
  const best = laps.reduce((min, end, i) => Math.min(min, end - (laps[i - 1] ?? 0)), laps[0] ?? 0)
  return (
    <section className="ledger panel">
      <header className="row between">
        <h1>Круги</h1>
        <small role="status">{running ? 'Идёт отсчёт' : started ? 'Пауза' : 'Готов к старту'}</small>
      </header>
      <div className="record" tabIndex={0} role="region" aria-label="Журнал кругов">
        <table>
          <thead>
            <tr>
              <th>№</th>
              <th>Круг</th>
              <th>Итого</th>
            </tr>
          </thead>
          <tbody className="mono">
            {laps
              .map((end, i) => (
                <tr key={end}>
                  <th scope="row">{digits(i + 1)}</th>
                  <td>{format(end - (laps[i - 1] ?? 0))}</td>
                  <td>{format(end)}</td>
                </tr>
              ))
              .reverse()}
          </tbody>
        </table>
        {!laps.length && (
          <p className="muted">Во время отсчёта нажмите «Круг», чтобы сохранить время.</p>
        )}
      </div>
      {best > 0 && (
        <div className="row between best">
          <b>Лучший круг</b>
          <span className="mono">{format(best)}</span>
        </div>
      )}
    </section>
  )
})
