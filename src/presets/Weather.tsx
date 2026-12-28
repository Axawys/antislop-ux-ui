import { useState } from 'react'
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  CloudDrizzle,
  CloudSun,
  List,
  Sun,
  X,
} from 'lucide-react'
import { lake } from './photos'
import { useSwipe } from './shared'
import css from '../styles/weather.css?inline'

const cities = [
  { name: 'Цюрих', temp: 21, condition: 1, breeze: 'Северный ветер, 3 м/с' },
  { name: 'Женева', temp: 17, condition: 3, breeze: 'Западный ветер, 5 м/с' },
  { name: 'Лугано', temp: 26, condition: 0, breeze: 'Южный ветер, 2 м/с' },
]
const conditions = [
  ['Ясно', Sun],
  ['Малооблачно', CloudSun],
  ['Облачно', Cloud],
  ['Морось', CloudDrizzle],
] as const
const days = ['Сегодня', 'Завтра', 'Ср', 'Чт', 'Пт']
const offsets = [0, 2, 1, -1, -3]

function SkyIcon({ index }: { index: number }) {
  const [name, Icon] = conditions[index]
  return (
    <Icon
      size={24}
      aria-label={name}
      role="img"
      fill={index === 0 ? '#ffc834' : 'currentColor'}
      strokeWidth={1.6}
    />
  )
}

export default function Weather() {
  const [index, set] = useState(0)
  const [list, show] = useState(false)
  const [fahrenheit, convert] = useState(false)
  const city = cities[index]
  function move(step: number) {
    set((index + step + cities.length) % cities.length)
  }
  const swipe = useSwipe(move)
  const format = (t: number) => (fahrenheit ? Math.round(t * 1.8 + 32) : t) + '°'
  return (
    <main className="phone weather" {...(list ? {} : swipe)} data-city={index}>
      <style>{css}</style>
      <div className="horizon" aria-hidden="true">
        <img src={lake} alt="" />
      </div>
      <div className="row between">
        <button
          className="lens capsule"
          aria-label="Сменить единицы температуры"
          onClick={() => convert(!fahrenheit)}
        >
          {fahrenheit ? '°F' : '°C'}
        </button>
        <button
          className="lens capsule"
          aria-label={list ? 'Закрыть список' : 'Список городов'}
          onClick={() => show(!list)}
        >
          {list ? <X /> : <List />}
        </button>
      </div>
      {list ? (
        <section className="city-list stack">
          <h1>Города</h1>
          {cities.map((c, i) => (
            <button
              className="panel"
              key={c.name}
              aria-pressed={i === index}
              onClick={() => {
                set(i)
                show(false)
              }}
            >
              <SkyIcon index={c.condition} />
              <b className="grow">{c.name}</b>
              {format(c.temp)}
            </button>
          ))}
        </section>
      ) : (
        <>
          <div className="forecast" aria-live="polite">
            <h1>{city.name}</h1>
            <strong>{format(city.temp)}</strong>
            <b>{conditions[city.condition][0]}</b>
            <span>
              Макс. {format(city.temp + 2)} Мин. {format(city.temp - 6)}
            </span>
          </div>
          <section className="panel">
            <h2>
              <Clock size={16} />
              По часам
            </h2>
            <div className="hourly row between">
              {offsets.map((diff, i) => (
                <div key={i}>
                  <small>{i === 0 ? 'Сейчас' : 14 + i + ':00'}</small>
                  <SkyIcon index={[city.condition, city.condition, 0, 1, 2][i]} />
                  <b>{format(city.temp + diff)}</b>
                </div>
              ))}
            </div>
          </section>
          <section className="panel">
            <h2>
              <CalendarDays size={16} />
              На пять дней
            </h2>
            {days.map((day, i) => (
              <div key={day} className="daily">
                <span>{day}</span>
                <SkyIcon index={[city.condition, 0, 2, 3, 1][i]} />
                <small>{format(city.temp - 6 + offsets[i])}</small>
                <i
                  style={{
                    paddingLeft: (offsets[i] + 3) * 7 + '%',
                    paddingRight: (2 - offsets[i]) * 7 + '%',
                  }}
                />
                <b>{format(city.temp + 2 + offsets[i])}</b>
              </div>
            ))}
          </section>
          <p className="wind">{city.breeze}</p>
          <footer>
            <button aria-label="Предыдущий город" onClick={() => move(-1)}>
              <ChevronLeft />
            </button>
            {cities.map((c, i) => (
              <button key={c.name} aria-label={c.name} aria-pressed={i === index} onClick={() => set(i)}>
                <span />
              </button>
            ))}
            <button aria-label="Следующий город" onClick={() => move(1)}>
              <ChevronRight />
            </button>
          </footer>
        </>
      )}
    </main>
  )
}
