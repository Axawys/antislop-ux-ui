import { useState } from 'react'
import { Droplet, BookOpen, Footprints, Sun, Check, CalendarDays, ChartPie } from 'lucide-react'
import { useSwipe } from './shared'
const items = [
  ['Вода', Droplet],
  ['Чтение', BookOpen],
  ['Прогулка', Footprints],
  ['Утренняя зарядка', Sun],
] as const
const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
export default function Habits() {
  const [day, set] = useState(2)
  const [week, mark] = useState([[0, 1, 2], [0, 2, 3], [0, 3], [], [], [], []] as number[][])
  const [stats, show] = useState(false)
  const checked = week[day]
  const percent = checked.length * 25
  const swipe = useSwipe((d) => set((day + d + 7) % 7))
  return (
    <main className="phone" {...swipe}>
      <h1>{stats ? 'Моя неделя' : 'Привычки'}</h1>
      <nav className="row between" style={{ gap: 0 }}>
        {days.map((v, i) => (
          <button
            className={day === i ? 'selected' : ''}
            key={v}
            style={{ flexDirection: 'column', outline: day === i ? 'var(--edge)' : '' }}
            onClick={() => {
              set(i)
              show(false)
            }}
          >
            <small>{v}</small>
            {i + 8}
          </button>
        ))}
      </nav>
      {stats ? (
        week.map((list, i) => (
          <div key={i} className="row panel">
            {days[i]}
            <div className="grow" style={{ background: 'var(--secondary)' }}>
              <div style={{ width: list.length * 25 + '%', background: 'var(--success)', height: 16 }} />
            </div>
            {list.length}/4
          </div>
        ))
      ) : (
        <>
          <div
            style={{
              margin: 'var(--g) auto',
              borderRadius: '50%',
              width: 170,
              height: 170,
              display: 'grid',
              placeItems: 'center',
              background: 'conic-gradient(var(--accent) ' + percent + '%,var(--secondary) 0)',
            }}
          >
            <div
              style={{
                background: 'var(--bg)',
                borderRadius: '50%',
                width: 142,
                height: 142,
                display: 'grid',
                placeContent: 'center',
                textAlign: 'center',
              }}
            >
              <h1>{percent}%</h1>
              <small>За день</small>
            </div>
          </div>
          {items.map(([v, Icon], i) => (
            <button
              key={v}
              className="item panel"
              aria-pressed={checked.includes(i)}
              onClick={() =>
                mark(
                  week.map((a, n) =>
                    n !== day ? a : a.includes(i) ? a.filter((x) => x !== i) : [...a, i],
                  ),
                )
              }
            >
              <Icon className="accent" />
              <span className="grow">{v}</span>
              <span
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  border: 'var(--edge)',
                  borderRadius: '50%',
                  width: 30,
                  height: 30,
                  background: checked.includes(i) ? 'var(--success)' : 'var(--secondary)',
                  color: 'white',
                }}
              >
                {checked.includes(i) && <Check size={18} />}
              </span>
            </button>
          ))}
        </>
      )}
      <footer>
        <button className={!stats ? 'accent' : ''} onClick={() => show(false)}>
          <CalendarDays />
          День
        </button>
        <button className={stats ? 'accent' : ''} onClick={() => show(true)}>
          <ChartPie />
          Неделя
        </button>
      </footer>
    </main>
  )
}
